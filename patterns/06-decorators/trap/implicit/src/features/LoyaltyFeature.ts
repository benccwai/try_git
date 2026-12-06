// Trap: a correct, decorated class that is never imported, so its decorators never run.
import { GameFeature, OnEvent } from '../framework/decorators';
import type { GameEvents } from '../framework/events';

@GameFeature({ name: 'loyalty' })
export class LoyaltyFeature {
  private points = 0;

  @OnEvent('PLAYER_WON')
  handleWin(event: GameEvents['PLAYER_WON']) {
    this.points += event.amount >= 500 ? 6 : 1;
  }

  getState() {
    return { points: this.points };
  }
}
