import { describe, expect, it } from 'vitest';
import { evaluateRound } from '../src/index';

const grid = (...rows: string[]) => rows.map((row) => row.split(' '));

describe('engine', () => {
  it('pays three of a kind on the payline', () => {
    expect(evaluateRound(grid('Q J K A Q', 'A A A K J', 'J Q J Q K'), 2).lineWin).toBe(10);
  });

  it.each([
    [2, 0],
    [3, 3],
    [4, 10],
    [5, 50],
  ])('pays %i scatters %ix the bet', (count, multiplier) => {
    const symbols = Array.from({ length: 15 }, (_, index) => (index < count ? 'S' : index % 2 ? 'K' : 'Q'));
    const rows = [symbols.slice(5, 10), symbols.slice(10, 15), symbols.slice(0, 5)];
    expect(evaluateRound(rows, 1).scatterWin).toBe(multiplier);
  });
});
