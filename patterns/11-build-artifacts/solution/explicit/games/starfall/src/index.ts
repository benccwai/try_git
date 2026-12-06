import { evaluateLines, evaluateScatters, type Grid, type LineWin } from '@studio/math';

export interface SpinResult {
  lineWins: LineWin[];
  scatterWin: number;
  totalWin: number;
}

export function evaluateSpin(grid: Grid, bet: number): SpinResult {
  const lineWins = evaluateLines(grid, bet);
  const scatterWin = evaluateScatters(grid, bet);
  const totalWin = lineWins.reduce((sum, win) => sum + win.win, 0) + scatterWin;
  return { lineWins, scatterWin, totalWin };
}
