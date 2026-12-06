import { validateBet } from '@studio/core';
import { evaluateWays, type Grid } from '@studio/math';

export function evaluateSpin(grid: Grid, bet: number): { win: number } {
  validateBet(bet);
  return { win: evaluateWays(grid, bet) };
}
