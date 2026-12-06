import { PAYTABLE } from './paytable';
import type { Grid, RoundResult } from './types';

function leadingRun(payline: string[]): number {
  let run = 1;
  while (run < payline.length && payline[run] === payline[0]) run++;
  return run;
}

export function evaluateRound(grid: Grid, bet: number): RoundResult {
  const payline = grid[1];
  const lineWin = bet * (PAYTABLE.lines[payline[0]]?.[leadingRun(payline)] ?? 0);

  const { symbol, pays, max } = PAYTABLE.scatter;
  const scatters = grid.flat().filter((candidate) => candidate === symbol).length;
  const scatterWin = bet * (pays[Math.min(scatters, max)] ?? 0);

  return { lineWin, scatterWin, totalWin: lineWin + scatterWin };
}
