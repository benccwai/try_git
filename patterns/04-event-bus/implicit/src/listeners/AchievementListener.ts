import type { EventBus } from '../EventBus';
import type { GameState } from '../state';

export function registerAchievementListener(eventBus: EventBus, state: GameState): void {
  eventBus.on('WIN_COMPLETED', (event) => {
    state.totalWon += event.amount;
  });
}
