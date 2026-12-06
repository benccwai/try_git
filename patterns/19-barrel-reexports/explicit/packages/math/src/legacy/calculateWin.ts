import { PAYS } from '../paytable';
import type { Grid } from '../types';
import { PAYLINE_ROW } from './paylines';

/** Line evaluation: the same symbol on the payline, on consecutive reels from the left. */
export function calculateWin(grid: Grid, bet: number): number {
  const symbol = grid[0][PAYLINE_ROW];
  let count = 1;
  for (let reel = 1; reel < grid.length - 1; reel++) {
    if (grid[reel][PAYLINE_ROW] !== symbol) break;
    count++;
  }
  return bet * (PAYS[symbol]?.[count] ?? 0);
}
