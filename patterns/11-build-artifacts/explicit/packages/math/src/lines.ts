import { PAYTABLE } from './paytable';
import type { Grid, LineWin } from './types';

/** For each payline, the row it crosses on each of the five reels. */
export const PAYLINES: readonly (readonly number[])[] = [
  [1, 1, 1, 1, 1],
  [0, 0, 0, 0, 0],
  [2, 2, 2, 2, 2],
  [0, 1, 2, 1, 0],
  [2, 1, 0, 1, 2],
];

export function evaluateLines(grid: Grid, bet: number): LineWin[] {
  const wins: LineWin[] = [];
  PAYLINES.forEach((rows, line) => {
    const symbols = rows.map((row, reel) => grid[row][reel]);
    const symbol = symbols[0];
    const pays = PAYTABLE[symbol];
    if (!pays) return;

    let count = 1;
    while (count < symbols.length && symbols[count] === symbol) count++;
    if (count >= 3) wins.push({ line, symbol, count, win: bet * pays[count - 3] });
  });
  return wins;
}
