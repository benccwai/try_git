import type { BonusManager } from './BonusManager';

export class PickGame {
  constructor(private readonly bonusManager: BonusManager) {}

  reveal(prize: number): void {
    this.bonusManager.applyWin(prize);
  }
}
