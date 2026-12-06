import { BonusFeature } from './BonusFeature';

export class FreeSpinFeature extends BonusFeature {
  override readonly id: string = 'freeSpins';

  protected override execute(): Record<string, unknown> {
    return { spins: 10 };
  }
}
