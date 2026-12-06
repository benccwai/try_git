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

export interface Wallet {
  getBalance(playerId: string): Promise<number>;

  /**
   * Takes `amount` from the player and resolves to the new balance.
   *
   * @deprecated Use `transactions.debit`. This call is not idempotent: when it is repeated
   * after a timeout, the player is charged again.
   */
  debit(playerId: string, amount: number): Promise<number>;

  /**
   * Gives `amount` to the player and resolves to the new balance.
   *
   * @deprecated Use `transactions.credit`. This call is not idempotent.
   */
  credit(playerId: string, amount: number): Promise<number>;

  transactions: {
    debit(transaction: Transaction): Promise<TransactionResult>;
    credit(transaction: Transaction): Promise<TransactionResult>;
  };
}
