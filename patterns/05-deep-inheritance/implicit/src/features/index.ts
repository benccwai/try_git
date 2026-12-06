import type { BaseFeature } from './BaseFeature';
import { BonusFeature } from './BonusFeature';
import { FreeSpinFeature } from './FreeSpinFeature';
import { ProgressiveFreeSpinFeature } from './ProgressiveFreeSpinFeature';

export function createFeatures(opts: { jackpotEnabled: boolean }): BaseFeature[] {
  return [new BonusFeature(), new FreeSpinFeature(), new ProgressiveFreeSpinFeature(opts.jackpotEnabled)];
}
