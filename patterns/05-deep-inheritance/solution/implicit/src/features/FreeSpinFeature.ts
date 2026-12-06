import type { Grid } from './BaseFeature';
import { BonusFeature } from './BonusFeature';

export class FreeSpinFeature extends BonusFeature {
  override readonly id: string = 'freeSpins';

  protected override shouldActivate(grid: Grid): boolean {
    return this.countSymbol(grid, 'FS') >= 3;
  }

  protected override execute(): Record<string, unknown> {
    return { spins: 10 };
  }
}
