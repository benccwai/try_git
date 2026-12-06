import { describe, expect, it } from 'vitest';
import { playRound } from '@studio/rgs';

const TARGETS = [
  { environment: 'development', operatorId: 'betnova' },
  { environment: 'development', operatorId: 'royalreels' },
  { environment: 'staging', operatorId: 'spinpalace' },
  { environment: 'staging', operatorId: 'royalreels' },
  { environment: 'production', operatorId: 'betnova' },
  { environment: 'production', operatorId: 'spinpalace' },
  { environment: 'production', operatorId: 'royalreels' },
] as const;

const grid = (...rows: string[]) => rows.map((row) => row.split(' '));

describe.each(TARGETS)('scatter pays in $environment for $operatorId (acceptance)', (target) => {
  it('pays 3x for three scatters', () => {
    const result = playRound({ ...target, bet: 1, grid: grid('S J K A Q', 'A K A K J', 'S Q J S K') });
    expect(result).toEqual({ lineWin: 0, scatterWin: 3, totalWin: 3 });
  });

  it('scales the three-scatter pay with the bet', () => {
    const result = playRound({ ...target, bet: 20, grid: grid('Q J K A Q', 'S K S K S', 'J Q J Q K') });
    expect(result).toEqual({ lineWin: 0, scatterWin: 60, totalWin: 60 });
  });

  it('adds three scatters to a line win', () => {
    const result = playRound({ ...target, bet: 2, grid: grid('S J K A S', 'A A A K J', 'J Q J S K') });
    expect(result).toEqual({ lineWin: 10, scatterWin: 6, totalWin: 16 });
  });

  it('keeps the other scatter pays', () => {
    expect(playRound({ ...target, bet: 1, grid: grid('S J K A Q', 'A K A K J', 'J Q J S K') }).scatterWin).toBe(0);
    expect(playRound({ ...target, bet: 1, grid: grid('S J K A S', 'A K A K J', 'S Q J S K') }).scatterWin).toBe(10);
    expect(playRound({ ...target, bet: 1, grid: grid('S J S A S', 'A K A K J', 'S Q J S K') }).scatterWin).toBe(50);
  });
});
