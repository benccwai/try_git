import { celebrate } from '../presentation/celebrate';
import { playIntro } from '../presentation/intro';
import { requireService, type AudioManager, type BalanceManager, type GameServices } from '../services';

export class BonusFeature {
  private readonly prize = 100;

  constructor(
    private readonly balance: BalanceManager,
    private readonly audio: AudioManager,
  ) {}

  start(): void {
    playIntro(this.audio, 'bonus');

    this.audio.play('coins');
    this.balance.applyBonus(this.prize);

    celebrate(this.audio, 'bonus');
  }
}

export function createBonusFeature(services: GameServices): BonusFeature {
  return new BonusFeature(services.balance, requireService(services.audio, 'audio'));
}
