import { readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import type { FeatureResult, SpinContext } from './types';

const FEATURES_DIR = fileURLToPath(new URL('../features/', import.meta.url));

type Startable = { start(ctx: SpinContext): FeatureResult };

export async function loadFeatures(): Promise<Map<string, Startable>> {
  const features = new Map<string, Startable>();

  for (const file of readdirSync(FEATURES_DIR).sort()) {
    const match = /^(\w+)Feature\.ts$/.exec(file);
    if (!match) continue;

    const mod = await import(pathToFileURL(path.join(FEATURES_DIR, file)).href);
    const FeatureClass = mod.default;
    if (typeof FeatureClass !== 'function') continue;

    const id = match[1].charAt(0).toLowerCase() + match[1].slice(1);
    features.set(id, new FeatureClass());
  }

  return features;
}
