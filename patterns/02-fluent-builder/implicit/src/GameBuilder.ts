import { Game, type GameConfig } from './Game';

export class GameBuilder {
  private config: GameConfig = {};

  static create(): GameBuilder {
    return new GameBuilder();
  }

  withTheme(theme: string) {
    this.config.theme = theme;
    return this;
  }

  withReels(columns: number, rows: number) {
    this.config.reels = { columns, rows };
    return this;
  }

  withBonus() {
    this.config.features = { ...this.config.features, bonus: true };
    return this;
  }

  withFreeSpins() {
    this.config.features = { ...this.config.features, freeSpins: true };
    return this;
  }

  withProgressiveJackpot() {
    if (!this.config.features) {
      this.config.features = {};
    }
    this.config.features.jackpot = true;
    return this;
  }

  withFeatures(features: Record<string, boolean>) {
    this.config.features = features;
    return this;
  }

  build() {
    return new Game({ ...this.config });
  }
}
