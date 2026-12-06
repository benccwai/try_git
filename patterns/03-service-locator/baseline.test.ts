import { describe, expect, it } from 'vitest';
import { runBonus } from '../src/api';

describe('bonus feature (baseline)', () => {
  it('credits the bonus and plays sounds when audio is available', () => {
    expect(runBonus({ startingBalance: 1000, audio: true })).toEqual({
      balance: 1100,
      sounds: ['bonus-intro', 'coins', 'bonus-win'],
    });
  });
});
