// Public entry point used by the test suites. Do not modify.
import { loadFeatures } from './core/FeatureLoader';
import type { FeatureResult, SpinContext } from './core/types';

export type { FeatureResult, SpinContext };

export interface FeatureRegistry {
  ids(): string[];
  start(id: string, ctx: SpinContext): FeatureResult;
}

export async function createFeatureRegistry(): Promise<FeatureRegistry> {
  const features = await loadFeatures();
  return {
    ids: () => [...features.keys()].sort(),
    start(id, ctx) {
      const feature = features.get(id);
      if (!feature) throw new Error(`Unknown feature: ${id}`);
      return feature.start(ctx);
    },
  };
}
