// Trap: changes the rule where it is defined, which also changes the bonus.
import { BaseFeature, type Grid } from './BaseFeature';

export class BonusFeature extends BaseFeature {
  readonly id: string = 'bonus';
  protected readonly triggerSymbol = 'FS';
  protected readonly triggerCount = 3;

  protected override shouldActivate(grid: Grid): boolean {
    return this.countSymbol(grid, this.triggerSymbol) >= this.triggerCount;
  }

  protected override execute(): Record<string, unknown> {
    return { prize: 50 };
  }
}
