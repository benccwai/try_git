import type { Grid } from './types';

export const SCATTER = 'S';

/** Bet multipliers by number of scatters; five or more pay the top prize. */
const SCATTER_PAYS: Record<number, number> = { 3: 2, 4: 10, 5: 50 };

export function evaluateScatters(grid: Grid, bet: number): number {
  const count = grid.flat().filter((symbol) => symbol === SCATTER).length;
  return bet * (SCATTER_PAYS[Math.min(count, 5)] ?? 0);
}
