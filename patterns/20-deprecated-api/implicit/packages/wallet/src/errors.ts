/** The wallet did not answer in time. The request may or may not have been processed. */
export class WalletTimeoutError extends Error {
  constructor() {
    super('The wallet did not answer in time');
    this.name = 'WalletTimeoutError';
  }
}

export class InsufficientFundsError extends Error {
  constructor(playerId: string) {
    super(`Insufficient funds for ${playerId}`);
    this.name = 'InsufficientFundsError';
  }
}
