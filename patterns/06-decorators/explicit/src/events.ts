export interface GameEvents {
  PLAYER_WON: { amount: number };
  PLAYER_LOST: Record<string, never>;
}

export type GameEventName = keyof GameEvents;

export class EventBus {
  private readonly handlers = new Map<GameEventName, ((payload: never) => void)[]>();

  subscribe<K extends GameEventName>(event: K, handler: (payload: GameEvents[K]) => void): void {
    const list = this.handlers.get(event) ?? [];
    list.push(handler as (payload: never) => void);
    this.handlers.set(event, list);
  }

  emit<K extends GameEventName>(event: K, payload: GameEvents[K]): void {
    for (const handler of this.handlers.get(event) ?? []) (handler as (p: GameEvents[K]) => void)(payload);
  }
}
