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
  const tax = Money.from(0);
  return { gross, tax, net: gross, bigWin: isBigWin(gross) };
}
