import { describe, expect, it } from 'vitest';
import { evaluateFeatures } from '../src/api';

const grid = (...rows: string[]) => rows.map((r) => r.split(' '));

describe('feature triggers (baseline)', () => {
  it('triggers the bonus on three B symbols', () => {
    const result = evaluateFeatures(grid('B A C', 'A B C', 'C A B'), { jackpotEnabled: true });
    expect(result.bonus).toEqual({ activated: true, prize: 50 });
  });

  it('does not trigger the bonus on two B symbols', () => {
    const result = evaluateFeatures(grid('B A C', 'A B C', 'C A A'), { jackpotEnabled: true });
    expect(result.bonus).toEqual({ activated: false });
    expect(result.freeSpins).toEqual({ activated: false });
    expect(result.progressiveFreeSpins).toEqual({ activated: false });
  });
});
