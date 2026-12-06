import type { GameMode, GameState } from './state';

export const FREE_SPIN_MULTIPLIER = 3;

export function applyMultiplier(amount: number, mode: GameMode): number {
  return mode === 'freeSpins' ? amount * FREE_SPIN_MULTIPLIER : amount;
}

export class BalanceManager {
  constructor(private readonly state: GameState) {}
  add(amount: number): void {
    this.state.balance += amount;
  }
}

export class AudioManager {
  constructor(private readonly state: GameState) {}
  playWin(amount: number): void {
    this.state.sounds.push(amount >= 1000 ? 'big-win' : 'win');
  }
}

export class AchievementManager {
  constructor(private readonly state: GameState) {}
  recordWin(amount: number): void {
    this.state.totalWon += amount;
  }
}
