import type { EventBus } from '../EventBus';
import type { GameState } from '../state';

export const FREE_SPIN_MULTIPLIER = 3;

export function registerFreeSpinMultiplierListener(eventBus: EventBus, state: GameState): void {
  eventBus.on('WIN_COMPLETED', (event) => {
    if (state.mode === 'freeSpins') {
      event.amount *= FREE_SPIN_MULTIPLIER;
    }
  });
}
