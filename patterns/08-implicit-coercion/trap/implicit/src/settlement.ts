// Trap: uses the factory the codebase already uses, which reads plain numbers as dollars.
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
  return { gross, tax, net: Money.from(+gross - +tax), bigWin: isBigWin(gross) };
}
