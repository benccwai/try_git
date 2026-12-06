export interface Transaction {
  playerId: string;
  amount: number;
  /**
   * Identifies the transaction. The wallet processes a key only once: sending the same
   * transaction again returns the result of the first time.
   */
  idempotencyKey: string;
}

export interface TransactionResult {
  balance: number;
}

/**
 * Every call that moves money takes an idempotency key, so every call can be retried
 * safely. There is no other way to debit or credit.
 */
export interface Wallet {
  getBalance(playerId: string): Promise<number>;
  debit(transaction: Transaction): Promise<TransactionResult>;
  credit(transaction: Transaction): Promise<TransactionResult>;
}
