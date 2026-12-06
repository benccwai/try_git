import { addWin, countSpin, trackBiggestWin } from './stats';

export function createSession(playerId: string) {
  return {
    spin(win: number) {
      countSpin();
      trackBiggestWin(win);
      return { totalWin: addWin(win) };
    },
    summary() {
      return { playerId, totalWin: addWin(0), spins: countSpin(0), biggestWin: trackBiggestWin() };
    },
  };
}
