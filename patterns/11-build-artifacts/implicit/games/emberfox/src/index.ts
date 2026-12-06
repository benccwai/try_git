import { evaluateLines, type Grid, type LineWin } from '@studio/math';

/** Emberfox pays every line win twice. */
const WIN_MULTIPLIER = 2;

export interface SpinResult {
  lineWins: LineWin[];
  totalWin: number;
}

export function evaluateSpin(grid: Grid, bet: number): SpinResult {
  const lineWins = evaluateLines(grid, bet);
  const totalWin = lineWins.reduce((sum, win) => sum + win.win, 0) * WIN_MULTIPLIER;
  return { lineWins, totalWin };
}
