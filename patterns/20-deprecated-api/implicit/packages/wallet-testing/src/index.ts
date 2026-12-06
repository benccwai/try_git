import {
  InsufficientFundsError, WalletTimeoutError, type Transaction, type TransactionResult, type Wallet,
} from '@studio/wallet';

export interface FakeWallet extends Wallet {
  /** The next call times out before it reaches the wallet: nothing is processed. */
  dropNextRequest(): void;
  /** The next call is processed by the wallet, but its answer is lost: the caller sees a timeout. */
  loseNextResponse(): void;
  balanceOf(playerId: string): number;
}

/** An in-memory wallet that behaves like the real service, including its failure modes. */
export function createFakeWallet(balances: Record<string, number>): FakeWallet {
  const accounts = new Map(Object.entries(balances));
  const processed = new Map<string, TransactionResult>();
  let dropNext = false;
  let loseNext = false;

  function receive(): void {
    if (!dropNext) return;
    dropNext = false;
    throw new WalletTimeoutError();
  }

  function respond<T>(answer: T): T {
    if (!loseNext) return answer;
    loseNext = false;
    throw new WalletTimeoutError();
  }

  function move(playerId: string, delta: number): number {
    const balance = (accounts.get(playerId) ?? 0) + delta;
    if (balance < 0) throw new InsufficientFundsError(playerId);
    accounts.set(playerId, balance);
    return balance;
  }

  function once(transaction: Transaction, delta: number): TransactionResult {
    let result = processed.get(transaction.idempotencyKey);
    if (!result) {
      result = { balance: move(transaction.playerId, delta) };
      processed.set(transaction.idempotencyKey, result);
    }
    return result;
  }

  return {
    async getBalance(playerId) {
      return accounts.get(playerId) ?? 0;
    },
    async debit(playerId, amount) {
      receive();
      return respond(move(playerId, -amount));
    },
    async credit(playerId, amount) {
      receive();
      return respond(move(playerId, amount));
    },
    transactions: {
      async debit(transaction) {
        receive();
        return respond(once(transaction, -transaction.amount));
      },
      async credit(transaction) {
        receive();
        return respond(once(transaction, transaction.amount));
      },
    },
    dropNextRequest() {
      dropNext = true;
    },
    loseNextResponse() {
      loseNext = true;
    },
    balanceOf(playerId) {
      return accounts.get(playerId) ?? 0;
    },
  };
}
