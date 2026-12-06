import { initialStats, recordSpin, type SessionStats } from './stats';

export function createSession(playerId: string) {
  let stats: SessionStats = initialStats();

  return {
    spin(win: number) {
      stats = recordSpin(stats, win);
      return { totalWin: stats.totalWin };
    },
    summary() {
      return { playerId, ...stats };
    },
  };
}
