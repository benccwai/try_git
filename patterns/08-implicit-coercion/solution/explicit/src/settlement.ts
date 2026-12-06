import { Money } from './Money';
import { calculatePayout, isBigWin } from './payout';

export interface Settlement {
  gross: Money;
  tax: Money;
  net: Money;
  bigWin: boolean;
}

export const TAX_THRESHOLD = Money.fromDollars(600);
export const TAX_RATE_PERCENT = 5;

function withholding(gross: Money): Money {
  if (!gross.isAtLeast(TAX_THRESHOLD)) return Money.ZERO;
  return Money.fromCents(Math.floor((gross.cents * TAX_RATE_PERCENT) / 100));
}

export function settle(bet: Money, multiplier: number, jackpot: Money): Settlement {
  const gross = calculatePayout(bet, multiplier, jackpot);
  const tax = withholding(gross);
  return { gross, tax, net: gross.subtract(tax), bigWin: isBigWin(gross) };
}
