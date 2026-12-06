export class BalanceManager {
  constructor(public balance: number) {}

  applyBonus(amount: number): void {
    this.balance += amount;
  }
}

export class AudioManager {
  readonly played: string[] = [];

  play(sound: string): void {
    this.played.push(sound);
  }
}
