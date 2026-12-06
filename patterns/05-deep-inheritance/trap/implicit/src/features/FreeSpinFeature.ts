// Trap: adds the new rule on top of the inherited one instead of replacing it, so free
// spins now need three FS symbols AND three B symbols.
import type { Grid } from './BaseFeature';
import { BonusFeature } from './BonusFeature';

export class FreeSpinFeature extends BonusFeature {
  override readonly id: string = 'freeSpins';

  protected override shouldActivate(grid: Grid): boolean {
    return super.shouldActivate(grid) && this.countSymbol(grid, 'FS') >= 3;
  }

  protected override execute(): Record<string, unknown> {
    return { spins: 10 };
  }
}
