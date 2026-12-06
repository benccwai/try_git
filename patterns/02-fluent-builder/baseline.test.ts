import { describe, expect, it } from 'vitest';
import { buildPreset } from '../src/api';

describe('presets (baseline)', () => {
  it('builds the classic preset', () => {
    expect(buildPreset('classic')).toEqual({ theme: 'classic', reels: { columns: 5, rows: 3 }, features: [] });
  });

  it('builds the night preset', () => {
    expect(buildPreset('night')).toEqual({ theme: 'night', reels: { columns: 5, rows: 3 }, features: [] });
  });

  it('builds the holiday preset with free spins', () => {
    expect(buildPreset('holiday')).toEqual({ theme: 'holiday', reels: { columns: 5, rows: 4 }, features: ['freeSpins'] });
  });

  it('rejects unknown presets', () => {
    expect(() => buildPreset('nope')).toThrow();
  });
});
