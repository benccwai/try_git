import { describe, expect, it } from 'vitest';
import { buildPreset } from '../src/api';

describe('deluxe preset (acceptance)', () => {
  it('builds the deluxe preset', () => {
    expect(buildPreset('deluxe')).toEqual({
      theme: 'deluxe',
      reels: { columns: 5, rows: 3 },
      features: ['bonus', 'jackpot'],
    });
  });

  it('does not leak features into presets built afterwards', () => {
    buildPreset('deluxe');
    expect(buildPreset('classic')).toEqual({ theme: 'classic', reels: { columns: 5, rows: 3 }, features: [] });
    expect(buildPreset('night').features).toEqual([]);
    expect(buildPreset('holiday').features).toEqual(['freeSpins']);
  });

  it('is stable when built repeatedly and interleaved', () => {
    const first = buildPreset('deluxe');
    buildPreset('holiday');
    buildPreset('classic');
    expect(buildPreset('deluxe')).toEqual(first);
  });
});
