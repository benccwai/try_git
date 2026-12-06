// Public entry point used by the test suites. Do not modify.
import { BonusManager } from './BonusManager';
import { PickGame } from './PickGame';
import type { GameState } from './state';

export function createGame(opts: { bet: number; autoplay: boolean; balance: number }) {
  const state: GameState = { ...opts, bonusWinnings: 0 };
  const bonusManager = new BonusManager(state);
  const pickGame = new PickGame(bonusManager);
  return {
    bonusWin: (amount: number) => bonusManager.applyWin(amount),
    pickWin: (amount: number) => pickGame.reveal(amount),
    endRound: () => bonusManager.endRound(),
    state: () => ({ balance: state.balance, bonusWinnings: state.bonusWinnings }),
  };
}
