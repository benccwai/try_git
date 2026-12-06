import { celebrate } from '../presentation/celebrate';
import { playIntro } from '../presentation/intro';
import type { AudioManager, BalanceManager, GameServices } from '../services';

export class BonusFeature {
  private readonly prize = 100;

  constructor(
    private readonly balance: BalanceManager,
    private readonly audio: AudioManager | undefined,
  ) {}

  start(): void {
    if (this.audio) playIntro(this.audio, 'bonus');

    this.audio?.play('coins');
    this.balance.applyBonus(this.prize);

    if (this.audio) celebrate(this.audio, 'bonus');
  }
}

export function createBonusFeature(services: GameServices): BonusFeature {
  return new BonusFeature(services.balance, services.audio);
}
