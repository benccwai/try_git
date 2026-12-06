import type { GameEvents } from '../events';

export class BonusFeature {
  private triggered = 0;

  handleWin(event: GameEvents['PLAYER_WON']) {
    if (event.amount >= 100) this.triggered++;
  }

  getState() {
    return { triggered: this.triggered };
  }
}
