import { PAYS } from '../paytable';
import type { Grid } from '../types';

/**
 * Ways evaluation: a symbol wins when it appears on consecutive reels starting from the
 * first one, in any row. Every combination of positions is one way.
 */
export function evaluateWays(grid: Grid, bet: number): number {
  let total = 0;

  for (const symbol of Object.keys(PAYS)) {
    let reels = 0;
    let ways = 1;
    for (let reel = 0; reel < grid.length - 1; reel++) {
      const matches = grid[reel].filter((candidate) => candidate === symbol).length;
      if (matches === 0) break;
      reels++;
      ways *= matches;
    }
    total += bet * ways * (PAYS[symbol][reels] ?? 0);
  }

  return total;
}
