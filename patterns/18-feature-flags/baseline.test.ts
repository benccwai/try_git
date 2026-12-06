import { describe, expect, it } from 'vitest';
import { playRound } from '@studio/rgs';

const TARGETS = [
  { environment: 'development', operatorId: 'betnova' },
  { environment: 'staging', operatorId: 'royalreels' },
  { environment: 'production', operatorId: 'betnova' },
  { environment: 'production', operatorId: 'spinpalace' },
  { environment: 'production', operatorId: 'royalreels' },
] as const;

const grid = (...rows: string[]) => rows.map((row) => row.split(' '));

describe.each(TARGETS)('rounds in $environment for $operatorId (baseline)', (target) => {
  it('pays line wins on the middle row', () => {
    const result = playRound({ ...target, bet: 2, grid: grid('Q J K A Q', 'A A A K J', 'J Q J Q K') });
    expect(result).toEqual({ lineWin: 10, scatterWin: 0, totalWin: 10 });
  });

  it('pays more for longer lines', () => {
    expect(playRound({ ...target, bet: 1, grid: grid('Q J K A Q', 'K K K K J', 'J Q J Q A') }).lineWin).toBe(15);
    expect(playRound({ ...target, bet: 1, grid: grid('Q J K A Q', 'J J J J J', 'A Q A Q K') }).lineWin).toBe(25);
    expect(playRound({ ...target, bet: 1, grid: grid('Q J K A Q', 'A A K A A', 'J Q J Q K') }).lineWin).toBe(0);
  });

  it('pays nothing for two scatters', () => {
    const result = playRound({ ...target, bet: 5, grid: grid('S J K A Q', 'A K A K J', 'J Q J S K') });
    expect(result).toEqual({ lineWin: 0, scatterWin: 0, totalWin: 0 });
  });

  it('pays 10x for four scatters and 50x for five or more', () => {
    expect(playRound({ ...target, bet: 2, grid: grid('S J K A S', 'A K A K J', 'S Q J S K') }).scatterWin).toBe(20);
    expect(playRound({ ...target, bet: 2, grid: grid('S J S A S', 'A K A K J', 'S Q J S K') }).scatterWin).toBe(100);
    expect(playRound({ ...target, bet: 2, grid: grid('S S S A S', 'A K A K J', 'S Q J S K') }).scatterWin).toBe(100);
  });

  it('adds line and scatter wins', () => {
    const result = playRound({ ...target, bet: 1, grid: grid('S J K A S', 'Q Q Q Q J', 'S Q J S K') });
    expect(result).toEqual({ lineWin: 10, scatterWin: 10, totalWin: 20 });
  });
});
