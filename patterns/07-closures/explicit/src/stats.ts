export interface SessionStats {
  readonly totalWin: number;
  readonly spins: number;
  readonly biggestWin: number;
}

export const initialStats = (): SessionStats => ({ totalWin: 0, spins: 0, biggestWin: 0 });

/** Pure state transition: returns the stats after one spin. */
export function recordSpin(stats: SessionStats, win: number): SessionStats {
  return {
    totalWin: stats.totalWin + win,
    spins: stats.spins + 1,
    biggestWin: Math.max(stats.biggestWin, win),
  };
}
