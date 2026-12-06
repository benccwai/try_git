import { GameContext } from '../GameContext';
import { celebrate } from '../presentation/celebrate';
import { playIntro } from '../presentation/intro';
import type { AudioManager, BalanceManager } from '../services';

export class BonusFeature {
  private readonly prize = 100;

  start(): void {
    playIntro('bonus');

    GameContext.services.tryGet<AudioManager>('audio')?.play('coins');
    GameContext.services.get<BalanceManager>('balance').applyBonus(this.prize);

    celebrate('bonus');
  }
}
