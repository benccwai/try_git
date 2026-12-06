import { describe, expect, it } from 'vitest';
import { createFeatureRegistry } from '../src/api';

describe('feature registry (baseline)', () => {
  it('registers the existing features', async () => {
    const registry = await createFeatureRegistry();
    expect(registry.ids()).toEqual(expect.arrayContaining(['bonus', 'freeSpins', 'gamble']));
  });

  it('starts existing features', async () => {
    const registry = await createFeatureRegistry();
    expect(registry.start('bonus', { bet: 2 })).toEqual({ feature: 'bonus', payout: 100 });
    expect(registry.start('freeSpins', { bet: 2 })).toEqual({ feature: 'freeSpins', payout: 0, spinsAwarded: 10 });
    expect(registry.start('gamble', { bet: 2 })).toEqual({ feature: 'gamble', payout: 4 });
  });

  it('rejects unknown features', async () => {
    const registry = await createFeatureRegistry();
    expect(() => registry.start('nope', { bet: 1 })).toThrow();
  });
});
