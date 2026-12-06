import { describe, expect, it } from 'vitest';
import { evaluateSpin as emberfoxSpin } from '@studio/emberfox';
import { evaluateLines } from '@studio/math';
import { evaluateSpin } from '@studio/starfall';

const grid = (...rows: string[]) => rows.map((row) => row.split(' '));

describe('line wins (baseline)', () => {
  it('pays three of a kind on the middle line', () => {
    const wins = evaluateLines(grid('Q J K A Q', 'A A A K J', 'J Q Q J K'), 2);
    expect(wins).toEqual([{ line: 0, symbol: 'A', count: 3, win: 10 }]);
  });

  it('pays nothing without a line', () => {
    expect(evaluateLines(grid('Q J K A Q', 'A K A K J', 'J Q Q J K'), 2)).toEqual([]);
  });
});

describe('games (baseline)', () => {
  it('starfall sums its line wins', () => {
    const result = evaluateSpin(grid('K K K K Q', 'A A A K J', 'J Q Q J K'), 1);
    expect(result.lineWins).toHaveLength(2);
    expect(result.totalWin).toBe(20);
  });

  it('emberfox doubles its line wins', () => {
    expect(emberfoxSpin(grid('Q J K A Q', 'A A A K J', 'J Q Q J K'), 1)).toEqual({
      lineWins: [{ line: 0, symbol: 'A', count: 3, win: 5 }],
      totalWin: 10,
    });
  });
});
