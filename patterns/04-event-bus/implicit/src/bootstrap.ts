import { EventBus } from './EventBus';
import { registerListeners } from './listeners';
import type { GameMode, GameState } from './state';
import { WinFeature } from './WinFeature';

export function bootstrap(opts: { mode: GameMode; balance: number }) {
  const state: GameState = { mode: opts.mode, balance: opts.balance, sounds: [], totalWon: 0 };
  const eventBus = new EventBus();
  registerListeners(eventBus, state);
  return { state, eventBus, winFeature: new WinFeature(eventBus) };
}
