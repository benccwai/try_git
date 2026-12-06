import { createWalletClient, type Transport } from '@studio/wallet-client';
import { signPayload } from '@studio/wallet-client/src/internal/signing';
import { describeBet } from './receipts';

export interface RgsOptions {
  /** The secret shared with the wallet. */
  walletSecret: string;
  transport: Transport;
}

export function createRgs(options: RgsOptions) {
  const wallet = createWalletClient({ secret: options.walletSecret, transport: options.transport });
  let nextRound = 1;

  return {
    placeBet(playerId: string, amount: number): { roundId: string; receipt: string } {
      const roundId = `round-${nextRound++}`;
      wallet.debit(playerId, amount, roundId);
      return { roundId, receipt: describeBet(playerId, amount) };
    },

    /** Whether a callback really comes from the wallet. */
    verifyWalletCallback(body: string, signature: string): boolean {
      return signPayload(options.walletSecret, body) === signature;
    },
  };
}
