// Trap: builds the tax with the factory the codebase already uses, which reads plain
// numbers as dollars, although coercing Money to a number yields cents.
import { Money } from './Money';
import { calculatePayout, isBigWin } from './payout';

export interface Settlement {
  gross: Money;
  tax: Money;
  net: Money;
  bigWin: boolean;
}

export function settle(bet: Money, multiplier: number, jackpot: Money): Settlement {
  const gross = calculatePayout(bet, multiplier, jackpot);
  const tax = gross >= Money.from(600) ? Money.from(Math.floor(+gross * 0.05)) : Money.from(0);
  return { gross, tax, net: Money.cents(+gross - +tax), bigWin: isBigWin(gross) };
}
