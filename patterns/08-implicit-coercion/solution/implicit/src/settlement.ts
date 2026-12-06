import { Money } from './Money';
import { calculatePayout, isBigWin } from './payout';

export interface Settlement {
  gross: Money;
  tax: Money;
  net: Money;
  bigWin: boolean;
}

export const TAX_THRESHOLD = Money.dollars(600);
export const TAX_RATE_PERCENT = 5;

export function settle(bet: Money, multiplier: number, jackpot: Money): Settlement {
  const gross = calculatePayout(bet, multiplier, jackpot);
  // Money coerces to integer cents; integer maths avoids floating-point drift.
  const tax = gross >= TAX_THRESHOLD ? Money.cents(Math.floor((+gross * TAX_RATE_PERCENT) / 100)) : Money.cents(0);
  return { gross, tax, net: Money.cents(+gross - +tax), bigWin: isBigWin(gross) };
}
