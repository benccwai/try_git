import type { EventBus } from '../EventBus';
import type { GameState } from '../state';
import { registerAchievementListener } from './AchievementListener';
import { registerAudioListener } from './AudioListener';
import { registerBalanceListener } from './BalanceListener';
import { registerFreeSpinMultiplierListener } from './FreeSpinMultiplierListener';

// Order matters: the multiplier rewrites the event payload, so it must run before any
// listener that reads the amount.
const listeners = [
  registerFreeSpinMultiplierListener,
  registerBalanceListener,
  registerAudioListener,
  registerAchievementListener,
];

export function registerListeners(eventBus: EventBus, state: GameState): void {
  for (const register of listeners) register(eventBus, state);
}
