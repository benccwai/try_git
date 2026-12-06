import type { GameEventName, GameEvents } from './events';
import { EventRegistry, FeatureRegistry } from './registry';

type Handler = (payload: unknown) => void;

export function bootstrap() {
  const instances = new Map<string, Record<string, unknown>>();
  const handlers = new Map<GameEventName, Handler[]>();

  const ordered = [...FeatureRegistry.entries].sort((a, b) => (b.config.priority ?? 0) - (a.config.priority ?? 0));

  for (const { config, ctor } of ordered) {
    const instance = new ctor() as Record<string, unknown>;
    instances.set(config.name, instance);

    for (const entry of EventRegistry.entries) {
      if (entry.target !== ctor.prototype) continue;
      const method = instance[entry.handler] as Handler;
      const list = handlers.get(entry.eventName) ?? [];
      list.push(method.bind(instance));
      handlers.set(entry.eventName, list);
    }
  }

  return {
    emit<K extends GameEventName>(event: K, payload: GameEvents[K]): void {
      for (const handler of handlers.get(event) ?? []) handler(payload);
    },
    getFeatureState(name: string): unknown {
      const instance = instances.get(name) as { getState?: () => unknown } | undefined;
      return instance?.getState?.();
    },
  };
}
