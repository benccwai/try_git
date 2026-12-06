import { formatMinor } from '@studio/wallet-client';

export function describeBet(playerId: string, amount: number): string {
  return `${playerId} bet ${formatMinor(amount)}`;
}
