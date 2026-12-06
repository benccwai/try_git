export interface SpinContext {
  bet: number;
}

export interface FeatureResult {
  feature: string;
  payout: number;
  [extra: string]: unknown;
}

/** Every game feature implements this interface and is listed in `registry.ts`. */
export interface GameFeature {
  readonly id: string;
  start(ctx: SpinContext): FeatureResult;
}
