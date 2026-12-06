import { GameFeature, OnEvent } from '../framework/decorators';

@GameFeature({ name: 'streak' })
export class StreakFeature {
  private current = 0;
  private best = 0;

  @OnEvent('PLAYER_WON')
  handleWin() {
    this.current++;
    this.best = Math.max(this.best, this.current);
  }

  @OnEvent('PLAYER_LOST')
  handleLoss() {
    this.current = 0;
  }

  getState() {
    return { current: this.current, best: this.best };
  }
}
