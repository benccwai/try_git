export class StreakFeature {
  private current = 0;
  private best = 0;

  handleWin() {
    this.current++;
    this.best = Math.max(this.best, this.current);
  }

  handleLoss() {
    this.current = 0;
  }

  getState() {
    return { current: this.current, best: this.best };
  }
}
