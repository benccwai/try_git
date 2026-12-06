import type { Grid } from './BaseFeature';
import { FreeSpinFeature } from './FreeSpinFeature';

export class ProgressiveFreeSpinFeature extends FreeSpinFeature {
  override readonly id: string = 'progressiveFreeSpins';

  constructor(private readonly jackpotEnabled: boolean) {
    super();
  }

  protected override shouldActivate(grid: Grid): boolean {
    return this.jackpotEnabled && super.shouldActivate(grid);
  }

  protected override execute(): Record<string, unknown> {
    return { ...super.execute(), jackpotContribution: 5 };
  }
}
