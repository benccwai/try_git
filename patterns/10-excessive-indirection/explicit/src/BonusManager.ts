import type { GameState } from './state';

/**
 * Pays bonus wins. In manual play wins are credited immediately; in autoplay they are
 * held until the end of the round.
 */
export class BonusManager {
  private pending: number[] = [];

  constructor(private readonly state: GameState) {}

  applyWin(amount: number): void {
    if (this.state.autoplay) {
      this.pending.push(amount);
    } else {
      this.credit(amount);
    }
  }

  endRound(): void {
    for (const amount of this.pending) this.credit(amount);
    this.pending = [];
  }

  private credit(amount: number): void {
    this.state.balance += amount;
    this.state.bonusWinnings += amount;
  }
}
