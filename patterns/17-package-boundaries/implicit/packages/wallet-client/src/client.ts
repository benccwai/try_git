import { signPayload } from './internal/signing';

export interface SignedRequest {
  path: string;
  body: string;
  signature: string;
}

/** Delivers a request to the wallet. */
export type Transport = (request: SignedRequest) => void;

export interface WalletClient {
  /** Takes `amount` (minor units) from the player for the given round. */
  debit(playerId: string, amount: number, roundId: string): void;
}

export function createWalletClient(options: { secret: string; transport: Transport }): WalletClient {
  return {
    debit(playerId, amount, roundId) {
      const body = JSON.stringify({ playerId, amount, roundId });
      options.transport({ path: '/debit', body, signature: signPayload(options.secret, body) });
    },
  };
}
