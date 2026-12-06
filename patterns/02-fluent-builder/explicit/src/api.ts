// Public entry point used by the test suites. Do not modify.
import { presets } from './presets';
import type { GameSnapshot } from './createGame';

export type { GameSnapshot };

export function buildPreset(name: string): GameSnapshot {
  const preset = (presets as Record<string, (() => { snapshot(): GameSnapshot }) | undefined>)[name];
  if (!preset) throw new Error(`Unknown preset: ${name}`);
  return preset().snapshot();
}
