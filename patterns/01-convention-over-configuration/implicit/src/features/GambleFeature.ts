import type { FeatureResult, SpinContext } from '../core/types';

export default class GambleFeature {
  start(ctx: SpinContext): FeatureResult {
    return { feature: 'gamble', payout: ctx.bet * 2 };
  }
}
