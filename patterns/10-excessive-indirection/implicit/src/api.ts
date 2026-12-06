// Public entry point used by the test suites. Do not modify.
import { Game } from './core/Game';

export function createGame(opts: { bet: number; autoplay: boolean; balance: number }) {
  const game = new Game(opts);
  return {
    bonusWin: (amount: number) => game.getFeatureManager().getFeature('bonus').awardWin(amount),
    pickWin: (amount: number) => game.getFeatureManager().getFeature('bonus').getPickGame().reveal(amount),
    endRound: () => game.endRound(),
    state: () => {
      const s = game.getStateStore().read();
      return { balance: s.balance, bonusWinnings: s.bonusWinnings };
    },
  };
}
