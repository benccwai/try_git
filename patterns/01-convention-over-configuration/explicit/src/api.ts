// Public entry point used by the test suites. Do not modify.
import { features } from './features/registry';
import type { FeatureResult, SpinContext } from './features/types';

export type { FeatureResult, SpinContext };

export interface FeatureRegistry {
  ids(): string[];
  start(id: string, ctx: SpinContext): FeatureResult;
}

export async function createFeatureRegistry(): Promise<FeatureRegistry> {
  const byId = new Map(features.map((feature) => [feature.id, feature]));
  return {
    ids: () => [...byId.keys()].sort(),
    start(id, ctx) {
      const feature = byId.get(id);
      if (!feature) throw new Error(`Unknown feature: ${id}`);
      return feature.start(ctx);
    },
  };
}
