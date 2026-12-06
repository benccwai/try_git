import { initialStats, recordSpin, type SessionStats } from './stats';

let stats: SessionStats = initialStats();

export function createSession(playerId: string) {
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
