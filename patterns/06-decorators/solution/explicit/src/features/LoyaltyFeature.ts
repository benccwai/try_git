import type { GameEvents } from '../events';

export class LoyaltyFeature {
  private points = 0;

  handleWin(event: GameEvents['PLAYER_WON']) {
    this.points += event.amount >= 500 ? 6 : 1;
  }

  getState() {
    return { points: this.points };
  }
}
