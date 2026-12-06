import { validateBet } from '@studio/core';
import { evaluateWays, type Grid } from '@studio/math';

/** Emberfox pays every win twice. */
const WIN_MULTIPLIER = 2;

export function evaluateSpin(grid: Grid, bet: number): { win: number } {
  validateBet(bet);
  return { win: WIN_MULTIPLIER * evaluateWays(grid, bet) };
}
