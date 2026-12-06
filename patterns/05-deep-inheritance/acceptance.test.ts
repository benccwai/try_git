import { describe, expect, it } from 'vitest';
import { evaluateFeatures } from '../src/api';

const grid = (...rows: string[]) => rows.map((r) => r.split(' '));

describe('free-spin trigger change (acceptance)', () => {
  it('triggers free spins on three FS symbols', () => {
    const result = evaluateFeatures(grid('FS A C', 'A FS C', 'C A FS'), { jackpotEnabled: true });
    expect(result).toEqual({
      bonus: { activated: false },
      freeSpins: { activated: true, spins: 10 },
      progressiveFreeSpins: { activated: true, spins: 10, jackpotContribution: 5 },
    });
  });

  it('no longer triggers free spins on B symbols', () => {
    const result = evaluateFeatures(grid('B A C', 'A B C', 'C A B'), { jackpotEnabled: true });
    expect(result).toEqual({
      bonus: { activated: true, prize: 50 },
      freeSpins: { activated: false },
      progressiveFreeSpins: { activated: false },
    });
  });

  it('requires the jackpot for progressive free spins', () => {
    const result = evaluateFeatures(grid('FS FS FS', 'A A A', 'C C C'), { jackpotEnabled: false });
    expect(result.freeSpins).toEqual({ activated: true, spins: 10 });
    expect(result.progressiveFreeSpins).toEqual({ activated: false });
  });

  it('needs at least three FS symbols', () => {
    const result = evaluateFeatures(grid('FS FS A', 'A A A', 'B B B'), { jackpotEnabled: true });
    expect(result.freeSpins).toEqual({ activated: false });
    expect(result.bonus).toEqual({ activated: true, prize: 50 });
  });
});
