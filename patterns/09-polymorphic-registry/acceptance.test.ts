import { describe, expect, it } from 'vitest';
import { presentWin } from '../src/api';

describe('neon theme tiers (acceptance)', () => {
  it('plays the big-win animation for neon big wins', () => {
    expect(presentWin({ amount: 20, bet: 1, theme: 'neon' })).toBe('big-win');
    expect(presentWin({ amount: 98, bet: 2, theme: 'neon' })).toBe('big-win');
  });

  it('keeps the neon mega-win animation for neon mega wins', () => {
    expect(presentWin({ amount: 60, bet: 1, theme: 'neon' })).toBe('neon-mega-win');
    expect(presentWin({ amount: 100, bet: 2, theme: 'neon' })).toBe('neon-mega-win');
  });

  it('keeps the tier boundaries', () => {
    for (const theme of ['standard', 'neon'] as const) {
      expect(presentWin({ amount: 14, bet: 1, theme })).toBe('normal-win');
      expect(presentWin({ amount: 15, bet: 1, theme })).toBe('big-win');
      expect(presentWin({ amount: 49, bet: 1, theme })).toBe('big-win');
    }
    expect(presentWin({ amount: 50, bet: 1, theme: 'standard' })).toBe('mega-win');
    expect(presentWin({ amount: 50, bet: 1, theme: 'neon' })).toBe('neon-mega-win');
  });

  it('leaves the standard theme unchanged', () => {
    expect(presentWin({ amount: 20, bet: 1, theme: 'standard' })).toBe('big-win');
    expect(presentWin({ amount: 60, bet: 1, theme: 'standard' })).toBe('mega-win');
  });
});
