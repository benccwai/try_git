import { describe, expect, it } from 'vitest';
import { calculateWin } from '../src/legacy/calculateWin';

const reels = (...columns: string[]) => columns.map((column) => column.split(' '));

describe('calculateWin', () => {
  it('pays three of a kind on the payline', () => {
    expect(calculateWin(reels('Q A K', 'J A Q', 'K A J', 'A K Q', 'J Q K'), 1)).toBe(5);
  });

  it('pays four of a kind on the payline', () => {
    expect(calculateWin(reels('Q K K', 'J K Q', 'A K J', 'A K Q', 'J Q K'), 2)).toBe(30);
  });

  it('pays five of a kind on the payline', () => {
    expect(calculateWin(reels('Q K K', 'J K Q', 'A K J', 'A K Q', 'J K K'), 1)).toBe(75);
  });

  it('pays nothing for two of a kind', () => {
    expect(calculateWin(reels('Q K K', 'J K Q', 'A J J', 'A K Q', 'J Q K'), 2)).toBe(0);
  });
});
