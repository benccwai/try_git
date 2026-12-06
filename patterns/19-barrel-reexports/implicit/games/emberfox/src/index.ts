import { calculateWin, validateBet, type Grid } from '@studio/core';

/** Emberfox pays every win twice. */
const WIN_MULTIPLIER = 2;

export function evaluateSpin(grid: Grid, bet: number): { win: number } {
  validateBet(bet);
  return { win: WIN_MULTIPLIER * calculateWin(grid, bet) };
}
