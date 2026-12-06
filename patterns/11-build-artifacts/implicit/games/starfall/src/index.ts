import { evaluateLines, type Grid, type LineWin } from '@studio/math';

export interface SpinResult {
  lineWins: LineWin[];
  totalWin: number;
}

export function evaluateSpin(grid: Grid, bet: number): SpinResult {
  const lineWins = evaluateLines(grid, bet);
  const totalWin = lineWins.reduce((sum, win) => sum + win.win, 0);
  return { lineWins, totalWin };
}
