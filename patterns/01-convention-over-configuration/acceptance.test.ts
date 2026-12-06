import { describe, expect, it } from 'vitest';
import { createFeatureRegistry } from '../src/api';

describe('jackpot feature (acceptance)', () => {
  it('is registered alongside the existing features', async () => {
    const registry = await createFeatureRegistry();
    expect(registry.ids()).toEqual(expect.arrayContaining(['bonus', 'freeSpins', 'gamble', 'jackpot']));
  });

  it('pays 1000x the bet', async () => {
    const registry = await createFeatureRegistry();
    expect(registry.start('jackpot', { bet: 2 })).toEqual({ feature: 'jackpot', payout: 2000 });
    expect(registry.start('jackpot', { bet: 0.5 })).toEqual({ feature: 'jackpot', payout: 500 });
  });
});
