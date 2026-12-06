import { GameFeature, OnEvent } from '../framework/decorators';
import type { GameEvents } from '../framework/events';

@GameFeature({ name: 'bonus', priority: 10 })
export class BonusFeature {
  private triggered = 0;

  @OnEvent('PLAYER_WON')
  handleWin(event: GameEvents['PLAYER_WON']) {
    if (event.amount >= 100) this.triggered++;
  }

  getState() {
    return { triggered: this.triggered };
  }
}
