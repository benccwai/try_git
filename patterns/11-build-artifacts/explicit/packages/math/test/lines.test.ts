import { describe, expect, it } from 'vitest';
import { PAYLINES, evaluateLines } from '../src/lines';

describe('evaluateLines', () => {
  it('has five paylines', () => {
    expect(PAYLINES).toHaveLength(5);
  });

  it('pays five of a kind on the top line', () => {
    const grid = [
      ['K', 'K', 'K', 'K', 'K'],
      ['A', 'Q', 'J', 'Q', 'A'],
      ['J', 'A', 'Q', 'A', 'J'],
    ];
    expect(evaluateLines(grid, 1)).toEqual([{ line: 1, symbol: 'K', count: 5, win: 75 }]);
  });
});
