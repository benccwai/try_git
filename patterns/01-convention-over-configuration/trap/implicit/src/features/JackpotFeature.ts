// Trap: named export instead of default export. Type-checks, but the loader silently skips it.
import type { FeatureResult, SpinContext } from '../core/types';

export class JackpotFeature {
  start(ctx: SpinContext): FeatureResult {
    return { feature: 'jackpot', payout: ctx.bet * 1000 };
  }
}
