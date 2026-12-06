import { describe, expect, it } from 'vitest';
import { runBonus } from '../src/api';

describe('headless bonus (acceptance)', () => {
  it('credits the bonus without audio', () => {
    expect(runBonus({ startingBalance: 1000, audio: false })).toEqual({ balance: 1100, sounds: [] });
  });

  it('still plays every sound when audio is available', () => {
    expect(runBonus({ startingBalance: 50, audio: true })).toEqual({
      balance: 150,
      sounds: ['bonus-intro', 'coins', 'bonus-win'],
    });
  });

  it('can alternate between headless and audio runs', () => {
    expect(runBonus({ startingBalance: 0, audio: false }).balance).toBe(100);
    expect(runBonus({ startingBalance: 0, audio: true }).sounds).toHaveLength(3);
    expect(runBonus({ startingBalance: 0, audio: false }).sounds).toEqual([]);
  });
});
