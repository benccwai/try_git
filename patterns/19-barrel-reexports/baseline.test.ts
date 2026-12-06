import { describe, expect, it } from 'vitest';
import { evaluateSpin as emberfox } from '@studio/emberfox';
import { evaluateSpin as starfall } from '@studio/starfall';

/** Five reels of three symbols each, written reel by reel. */
const reels = (...columns: string[]) => columns.map((column) => column.split(' '));

describe('win calculation (baseline)', () => {
  it('pays three of a kind from the left', () => {
    expect(starfall(reels('A K Q', 'A J Q', 'J A K', 'K Q J', 'Q J K'), 1)).toEqual({ win: 5 });
  });

  it('pays four of a kind from the left', () => {
    expect(starfall(reels('K J Q', 'J K Q', 'J A K', 'K A J', 'Q Q A'), 1)).toEqual({ win: 15 + 5 });
  });

  it('counts every way a symbol lines up', () => {
    expect(starfall(reels('A A Q', 'A J Q', 'A A K', 'K Q J', 'Q J K'), 1)).toEqual({ win: 20 });
    expect(starfall(reels('Q K Q', 'Q K Q', 'Q K J', 'A A J', 'A A J'), 2)).toEqual({ win: 2 * (2 * 4 + 4) });
  });

  it('pays nothing when the second reel breaks the run', () => {
    expect(starfall(reels('A K Q', 'J J J', 'A K Q', 'A K Q', 'A K Q'), 5)).toEqual({ win: 0 });
  });

  it('rejects an invalid bet', () => {
    expect(() => starfall(reels('A K Q', 'A J Q', 'J A K', 'K Q J', 'Q J K'), 0)).toThrow('Invalid bet');
  });

  it('doubles wins in Emberfox', () => {
    expect(emberfox(reels('A K Q', 'A J Q', 'J A K', 'K Q J', 'Q J K'), 1)).toEqual({ win: 10 });
  });
});
