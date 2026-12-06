// Public entry point used by the test suites. Do not modify.
import { Money } from './Money';
import { settle } from './settlement';

export { Money };

export function settleWin(input: { betCents: number; multiplier: number; jackpotCents: number }) {
  return settle(Money.fromCents(input.betCents), input.multiplier, Money.fromCents(input.jackpotCents));
}
