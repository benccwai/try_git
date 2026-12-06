import type { EventBus } from './EventBus';

export class WinFeature {
  constructor(private readonly eventBus: EventBus) {}

  completeWin(amount: number): void {
    this.eventBus.emit('WIN_COMPLETED', { amount });
  }
}
