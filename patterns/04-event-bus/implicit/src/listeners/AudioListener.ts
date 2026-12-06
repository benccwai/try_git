import type { EventBus } from '../EventBus';
import type { GameState } from '../state';

export function registerAudioListener(eventBus: EventBus, state: GameState): void {
  eventBus.on('WIN_COMPLETED', (event) => {
    state.sounds.push(event.amount >= 1000 ? 'big-win' : 'win');
  });
}
