import type {
  BalanceRequest,
  BalanceResponse,
  CreditRequest,
  DebitRequest,
  Transaction,
  TransactionList,
  TransactionsRequest,
} from './generated/wallet.gen';
import type { WalletStore } from './store';

export function createHandlers(store: WalletStore) {
  return {
    getBalance(request: BalanceRequest): BalanceResponse {
      return { playerId: request.playerId, balance: store.balanceOf(request.playerId), currency: store.currency };
    },

    debit(request: DebitRequest): Transaction {
      store.adjust(request.playerId, -request.amount);
      return store.record({
        playerId: request.playerId,
        type: 'debit',
        amount: request.amount,
        currency: request.currency,
        roundId: request.roundId,
        ...(request.bonusId !== undefined ? { bonusId: request.bonusId } : {}),
      });
    },

    credit(request: CreditRequest): Transaction {
      store.adjust(request.playerId, request.amount);
      return store.record({
        playerId: request.playerId,
        type: 'credit',
        amount: request.amount,
        currency: request.currency,
        roundId: request.roundId,
        ...(request.reason !== undefined ? { reason: request.reason } : {}),
      });
    },

    getTransactions(request: TransactionsRequest): TransactionList {
      return { transactions: store.transactionsOf(request.playerId) };
    },
  };
}
