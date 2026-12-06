import type { FeatureResult, SpinContext } from '../core/types';

export default class FreeSpinsFeature {
  start(_ctx: SpinContext): FeatureResult {
    return { feature: 'freeSpins', payout: 0, spinsAwarded: 10 };
  }
}
