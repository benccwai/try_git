export function validateBet(bet: number): void {
  if (!Number.isFinite(bet) || bet <= 0) throw new Error(`Invalid bet: ${bet}`);
}
