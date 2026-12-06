export interface SpinContext {
  bet: number;
}

export interface FeatureResult {
  feature: string;
  payout: number;
  [extra: string]: unknown;
}
