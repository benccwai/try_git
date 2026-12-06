import { describe, expect, it } from 'vitest';
import { evaluateWays } from '../src/ways/evaluator';

const reels = (...columns: string[]) => columns.map((column) => column.split(' '));

describe('evaluateWays', () => {
  it('pays three matching reels', () => {
    expect(evaluateWays(reels('A K Q', 'A J Q', 'J A K', 'K Q J', 'Q J K'), 1)).toBe(5);
  });

  it('multiplies by the number of ways', () => {
    expect(evaluateWays(reels('A A Q', 'A J Q', 'A A K', 'K Q J', 'Q J K'), 1)).toBe(20);
  });
});
