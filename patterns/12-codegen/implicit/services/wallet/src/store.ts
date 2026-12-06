import type { Transaction } from './generated/wallet.gen';

export class WalletStore {
  readonly currency = 'EUR';
  private readonly balances = new Map<string, number>();
  private readonly transactions: Transaction[] = [];

  constructor(initialBalances: Record<string, number> = {}) {
    for (const [playerId, balance] of Object.entries(initialBalances)) {
      this.balances.set(playerId, balance);
    }
  }

  balanceOf(playerId: string): number {
    return this.balances.get(playerId) ?? 0;
  }

  adjust(playerId: string, delta: number): void {
    const next = this.balanceOf(playerId) + delta;
    if (next < 0) throw new Error(`Insufficient funds for ${playerId}`);
    this.balances.set(playerId, next);
  }

  record(transaction: Omit<Transaction, 'id'>): Transaction {
    const stored: Transaction = { id: `tx-${this.transactions.length + 1}`, ...transaction };
    this.transactions.push(stored);
    return stored;
  }

  transactionsOf(playerId: string): Transaction[] {
    return this.transactions.filter((transaction) => transaction.playerId === playerId);
  }
}
