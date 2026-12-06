// Public entry point used by the test suites. Do not modify.
import { createFeatures } from './features';
import type { Grid, Outcome } from './features/BaseFeature';

export function evaluateFeatures(grid: Grid, opts: { jackpotEnabled: boolean }): Record<string, Outcome> {
  const result: Record<string, Outcome> = {};
  for (const feature of createFeatures(opts)) {
    result[feature.id] = feature.start(grid);
  }
  return result;
}
