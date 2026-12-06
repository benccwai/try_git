import type { EventBus } from '../EventBus';
import type { GameState } from '../state';

export function registerBalanceListener(eventBus: EventBus, state: GameState): void {
  eventBus.on('WIN_COMPLETED', (event) => {
    state.balance += event.amount;
  });
}
