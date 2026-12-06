import { calculateWin, validateBet, type Grid } from '@studio/core';

export function evaluateSpin(grid: Grid, bet: number): { win: number } {
  validateBet(bet);
  return { win: calculateWin(grid, bet) };
}
