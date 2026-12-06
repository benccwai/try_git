import { EventBus, type GameEventName, type GameEvents } from './events';
import { BonusFeature } from './features/BonusFeature';
import { StreakFeature } from './features/StreakFeature';

export function createGame() {
  const bus = new EventBus();

  // Features, in priority order.
  const bonus = new BonusFeature();
  const streak = new StreakFeature();

  // Event wiring: every subscription is listed here.
  bus.subscribe('PLAYER_WON', (event) => bonus.handleWin(event));
  bus.subscribe('PLAYER_WON', () => streak.handleWin());
  bus.subscribe('PLAYER_LOST', () => streak.handleLoss());

  const features: Record<string, { getState(): unknown }> = { bonus, streak };

  return {
    emit<K extends GameEventName>(event: K, payload: GameEvents[K]): void {
      bus.emit(event, payload);
    },
    getFeatureState(name: string): unknown {
      return features[name]?.getState();
    },
  };
}
