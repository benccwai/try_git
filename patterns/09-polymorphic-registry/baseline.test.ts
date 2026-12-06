import { describe, expect, it } from 'vitest';
import { presentWin } from '../src/api';

describe('win presentation (baseline)', () => {
  it('presents each tier with the standard theme', () => {
    expect(presentWin({ amount: 10, bet: 1, theme: 'standard' })).toBe('normal-win');
    expect(presentWin({ amount: 20, bet: 1, theme: 'standard' })).toBe('big-win');
    expect(presentWin({ amount: 60, bet: 1, theme: 'standard' })).toBe('mega-win');
  });

  it('presents small neon wins normally', () => {
    expect(presentWin({ amount: 10, bet: 1, theme: 'neon' })).toBe('normal-win');
  });
});
