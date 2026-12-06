import { describe, expect, it } from 'vitest';
import { settleWin } from '../src/api';

describe('settlement (baseline)', () => {
  it('computes the gross payout', () => {
    const result = settleWin({ betCents: 150, multiplier: 4, jackpotCents: 25 });
    expect(String(result.gross)).toBe('$6.25');
    expect(String(result.net)).toBe('$6.25');
    expect(String(result.tax)).toBe('$0.00');
    expect(result.bigWin).toBe(false);
  });

  it('flags big wins from $500', () => {
    expect(settleWin({ betCents: 100, multiplier: 500, jackpotCents: 0 }).bigWin).toBe(true);
    expect(settleWin({ betCents: 100, multiplier: 499, jackpotCents: 99 }).bigWin).toBe(false);
  });
});
