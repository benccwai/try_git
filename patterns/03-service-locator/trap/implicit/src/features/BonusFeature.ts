// Trap: guards the audio lookup that is visible here, misses the ones inside the helpers.
import { GameContext } from '../GameContext';
import { celebrate } from '../presentation/celebrate';
import { playIntro } from '../presentation/intro';
import type { AudioManager, BalanceManager } from '../services';

export class BonusFeature {
  private readonly prize = 100;

  start(): void {
    playIntro('bonus');

    try {
      GameContext.services.get<AudioManager>('audio').play('coins');
    } catch {
      // headless
    }
    GameContext.services.get<BalanceManager>('balance').applyBonus(this.prize);

    celebrate('bonus');
  }
}
