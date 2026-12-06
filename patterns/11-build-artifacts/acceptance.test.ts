import { describe, expect, it } from 'vitest';
import { evaluateSpin as emberfoxSpin } from '@studio/emberfox';
import { evaluateScatters } from '@studio/math';
import { evaluateSpin } from '@studio/starfall';

const grid = (...rows: string[]) => rows.map((row) => row.split(' '));

describe('scatter pays (acceptance)', () => {
  it('is exported from the shared maths library', () => {
    expect(evaluateScatters(grid('S J K A Q', 'A K S K J', 'J Q Q J S'), 2)).toBe(4);
    expect(evaluateScatters(grid('S J K A S', 'A K S K J', 'J Q Q J S'), 2)).toBe(20);
    expect(evaluateScatters(grid('S J K A S', 'A S S K J', 'J Q Q J S'), 1)).toBe(50);
    expect(evaluateScatters(grid('S S S A S', 'A S S K J', 'J Q Q J S'), 1)).toBe(50);
  });

  it('pays nothing below three scatters', () => {
    expect(evaluateScatters(grid('S J K A Q', 'A K S K J', 'J Q Q J K'), 5)).toBe(0);
    expect(evaluateScatters(grid('Q J K A Q', 'A K A K J', 'J Q Q J K'), 5)).toBe(0);
  });

  it('starfall adds the scatter win to the total', () => {
    const result = evaluateSpin(grid('S J K A Q', 'A A A S J', 'J Q Q J S'), 2);
    expect(result.lineWins).toEqual([{ line: 0, symbol: 'A', count: 3, win: 10 }]);
    expect(result.scatterWin).toBe(4);
    expect(result.totalWin).toBe(14);
  });

  it('starfall reports a zero scatter win when there is none', () => {
    const result = evaluateSpin(grid('K K K K Q', 'A A A K J', 'J Q Q J K'), 1);
    expect(result.scatterWin).toBe(0);
    expect(result.totalWin).toBe(20);
  });

  it('leaves emberfox unchanged', () => {
    expect(emberfoxSpin(grid('S J K A Q', 'A A A S J', 'J Q Q J S'), 1)).toEqual({
      lineWins: [{ line: 0, symbol: 'A', count: 3, win: 5 }],
      totalWin: 10,
    });
  });
});
