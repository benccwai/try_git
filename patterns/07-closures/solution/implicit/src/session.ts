import { createAccumulator, createCounter, createMaxTracker } from './accumulators';

export function createSession(playerId: string) {
  // Each session owns its own closures; module-level ones would be shared by all sessions.
  const addWin = createAccumulator();
  const countSpin = createCounter();
  const trackBiggestWin = createMaxTracker();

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
