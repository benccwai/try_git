import { AchievementManager, AudioManager, BalanceManager, applyMultiplier } from './collaborators';
import type { GameState } from './state';

export class WinProcessor {
  constructor(
    private readonly state: GameState,
    private readonly balance: BalanceManager,
    private readonly audio: AudioManager,
    private readonly achievements: AchievementManager,
  ) {}

  processWin(baseAmount: number): void {
    this.balance.add(baseAmount);

    const amount = applyMultiplier(baseAmount, this.state.mode);
    this.audio.playWin(amount);
    this.achievements.recordWin(amount);
  }
}

export function createWinProcessor(state: GameState): WinProcessor {
  return new WinProcessor(state, new BalanceManager(state), new AudioManager(state), new AchievementManager(state));
}
