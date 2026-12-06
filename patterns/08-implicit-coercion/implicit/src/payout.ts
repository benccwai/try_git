import { Money } from './Money';

export const BIG_WIN = Money.from(500);

export function calculatePayout(bet: Money, multiplier: number, jackpot: Money): Money {
  return Money.cents(+bet * multiplier + +jackpot);
}

export function isBigWin(win: Money): boolean {
  return win >= BIG_WIN;
}
