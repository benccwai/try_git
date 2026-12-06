import type { GameState } from './state';

export const MAX_BONUS_WIN_BET_MULTIPLE = 500;

/**
 * Pays bonus wins. In manual play wins are credited immediately; in autoplay they are
 * held until the end of the round.
 */
export class BonusManager {
  private pending: number[] = [];

  constructor(private readonly state: GameState) {}

  applyWin(amount: number): void {
    const capped = Math.min(amount, this.state.bet * MAX_BONUS_WIN_BET_MULTIPLE);
    if (this.state.autoplay) {
      this.pending.push(capped);
    } else {
      this.credit(capped);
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
