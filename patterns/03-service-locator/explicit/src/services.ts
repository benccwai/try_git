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

/** Services the host environment provides. Audio is absent in headless environments. */
export interface GameServices {
  balance: BalanceManager;
  audio?: AudioManager;
}

export function requireService<T>(service: T | undefined, name: string): T {
  if (service === undefined) throw new Error(`Service not available: ${name}`);
  return service;
}
