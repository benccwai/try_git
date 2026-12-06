export interface GameEvents {
  WIN_COMPLETED: { amount: number };
}

type Handler<T> = (payload: T) => void;

export class EventBus {
  private readonly handlers = new Map<keyof GameEvents, Handler<never>[]>();

  on<K extends keyof GameEvents>(event: K, handler: Handler<GameEvents[K]>): void {
    const list = this.handlers.get(event) ?? [];
    list.push(handler as Handler<never>);
    this.handlers.set(event, list);
  }

  emit<K extends keyof GameEvents>(event: K, payload: GameEvents[K]): void {
    for (const handler of this.handlers.get(event) ?? []) {
      (handler as Handler<GameEvents[K]>)(payload);
    }
  }
}
