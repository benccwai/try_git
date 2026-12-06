// Public entry point used by the test suites. Do not modify.
import { createWinProcessor } from './WinProcessor';
import type { GameMode, GameState } from './state';

export function createGame(opts: { mode: GameMode; balance: number }) {
  const state: GameState = { mode: opts.mode, balance: opts.balance, sounds: [], totalWon: 0 };
  const processor = createWinProcessor(state);
  return {
    win: (amount: number) => processor.processWin(amount),
    snapshot: () => ({ balance: state.balance, sounds: [...state.sounds], totalWon: state.totalWon }),
  };
}
