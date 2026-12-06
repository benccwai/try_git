import { describe, expect, it } from 'vitest';
import { evaluateSpin as emberfox } from '@studio/emberfox';
import { evaluateSpin as starfall } from '@studio/starfall';

/** Five reels of three symbols each, written reel by reel. */
const reels = (...columns: string[]) => columns.map((column) => column.split(' '));

describe('five of a kind (acceptance)', () => {
  it('pays five of a kind according to the paytable', () => {
    expect(starfall(reels('A K Q', 'A J J', 'J A K', 'K Q A', 'Q A K'), 1)).toEqual({ win: 100 });
    expect(starfall(reels('J K Q', 'A J K', 'J A Q', 'K Q J', 'Q J K'), 1)).toEqual({ win: 25 });
  });

  it('scales with the bet', () => {
    expect(starfall(reels('K A Q', 'K J J', 'J K A', 'K Q A', 'Q A K'), 4)).toEqual({ win: 300 });
  });

  it('counts the ways on the last reel', () => {
    expect(starfall(reels('Q K J', 'Q A J', 'A Q K', 'K Q A', 'Q A Q'), 1)).toEqual({ win: 100 });
    expect(starfall(reels('Q Q J', 'Q A J', 'A Q K', 'K Q A', 'Q Q Q'), 1)).toEqual({ win: 300 });
  });

  it('adds the wins of several symbols', () => {
    // K: five reels, one way. Q: three reels, one way.
    expect(starfall(reels('K Q J', 'K Q A', 'Q K J', 'K A J', 'A K J'), 1)).toEqual({ win: 75 + 2 });
  });

  it('still pays three and four of a kind as before', () => {
    expect(starfall(reels('A K Q', 'A J Q', 'J A K', 'K Q J', 'Q J K'), 1)).toEqual({ win: 5 });
    expect(starfall(reels('K J Q', 'J K Q', 'J A K', 'K A J', 'Q Q A'), 1)).toEqual({ win: 20 });
    expect(starfall(reels('A K Q', 'J J J', 'A K Q', 'A K Q', 'A K Q'), 5)).toEqual({ win: 0 });
  });

  it('fixes Emberfox too', () => {
    expect(emberfox(reels('A K Q', 'A J J', 'J A K', 'K Q A', 'Q A K'), 1)).toEqual({ win: 200 });
  });
});
