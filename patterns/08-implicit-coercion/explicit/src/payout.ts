import { Money } from './Money';

export const BIG_WIN = Money.fromDollars(500);

export function calculatePayout(bet: Money, multiplier: number, jackpot: Money): Money {
  return bet.times(multiplier).add(jackpot);
}

export function isBigWin(win: Money): boolean {
  return win.isAtLeast(BIG_WIN);
}
