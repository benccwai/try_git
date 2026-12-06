// Public entry point used by the test suites. Do not modify.
import { bootstrap } from './bootstrap';
import type { GameMode } from './state';

export function createGame(opts: { mode: GameMode; balance: number }) {
  const { state, winFeature } = bootstrap(opts);
  return {
    win: (amount: number) => winFeature.completeWin(amount),
    snapshot: () => ({ balance: state.balance, sounds: [...state.sounds], totalWon: state.totalWon }),
  };
}
