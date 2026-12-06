import type { GameEventName } from './events';

export interface FeatureConfig {
  name: string;
  priority?: number;
}

type Constructor = new () => object;

export const FeatureRegistry = {
  entries: [] as { config: FeatureConfig; ctor: Constructor }[],
  register(config: FeatureConfig, ctor: Constructor) {
    this.entries.push({ config, ctor });
  },
};

export const EventRegistry = {
  entries: [] as { target: object; eventName: GameEventName; handler: string }[],
  register(entry: { target: object; eventName: GameEventName; handler: string }) {
    this.entries.push(entry);
  },
};
