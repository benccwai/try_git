import { formatMinor } from '@studio/wallet-client/src/internal/money';

export function describeBet(playerId: string, amount: number): string {
  return `${playerId} bet ${formatMinor(amount)}`;
}
