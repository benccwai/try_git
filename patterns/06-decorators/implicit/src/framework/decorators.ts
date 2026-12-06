import type { GameEventName } from './events';
import { EventRegistry, FeatureRegistry, type FeatureConfig } from './registry';

export function GameFeature(config: FeatureConfig) {
  return function (target: new () => object) {
    FeatureRegistry.register(config, target);
  };
}

export function OnEvent(eventName: GameEventName) {
  return function (target: object, propertyKey: string) {
    EventRegistry.register({ target, eventName, handler: propertyKey });
  };
}
