import type { FeatureResult, SpinContext } from '../core/types';

export default class JackpotFeature {
  start(ctx: SpinContext): FeatureResult {
    return { feature: 'jackpot', payout: ctx.bet * 1000 };
  }
}
