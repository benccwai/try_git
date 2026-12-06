import type { FeatureResult, SpinContext } from '../core/types';

export default class BonusFeature {
  start(ctx: SpinContext): FeatureResult {
    return { feature: 'bonus', payout: ctx.bet * 50 };
  }
}
