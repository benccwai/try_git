import { BonusFeature } from '../features/bonus/BonusFeature';
import type { ExecutionContext } from './ExecutionContext';

interface FeatureMap {
  bonus: BonusFeature;
}

export class FeatureManager {
  private readonly features: FeatureMap;

  constructor(context: ExecutionContext) {
    this.features = { bonus: new BonusFeature(context) };
  }

  getFeature<K extends keyof FeatureMap>(name: K): FeatureMap[K] {
    return this.features[name];
  }
}
