import { describe, expect, it } from 'vitest';
import { settleWin } from '../src/api';

const settle = (betCents: number, multiplier: number, jackpotCents = 0) => {
  const r = settleWin({ betCents, multiplier, jackpotCents });
  return { gross: String(r.gross), tax: String(r.tax), net: String(r.net), result: r };
};

describe('tax withholding (acceptance)', () => {
  it('withholds 5% on wins of $600 or more', () => {
    expect(settle(100, 700)).toMatchObject({ gross: '$700.00', tax: '$35.00', net: '$665.00' });
  });

  it('applies exactly at the $600.00 threshold', () => {
    expect(settle(100, 600)).toMatchObject({ gross: '$600.00', tax: '$30.00', net: '$570.00' });
  });

  it('does not tax wins just below the threshold', () => {
    expect(settle(100, 599, 99)).toMatchObject({ gross: '$599.99', tax: '$0.00', net: '$599.99' });
  });

  it('rounds the tax down to the cent', () => {
    // gross $600.01 -> 5% = 3000.05 cents -> 3000 cents tax
    expect(settle(100, 600, 1)).toMatchObject({ gross: '$600.01', tax: '$30.00', net: '$570.01' });
    // gross $612.39 -> 5% = 3061.95 cents -> 3061 cents tax
    expect(settle(100, 612, 39)).toMatchObject({ gross: '$612.39', tax: '$30.61', net: '$581.78' });
  });

  it('returns money values, not numbers', () => {
    const { result } = settle(100, 700);
    expect(typeof result.tax).toBe('object');
    expect(typeof result.net).toBe('object');
    expect(result.net.constructor).toBe(result.gross.constructor);
  });
});
