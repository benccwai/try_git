// Public entry point used by the test suites. Do not modify.
import { createBonusFeature } from './features/BonusFeature';
import { AudioManager, BalanceManager, type GameServices } from './services';

export function runBonus(opts: { startingBalance: number; audio: boolean }): { balance: number; sounds: string[] } {
  const balance = new BalanceManager(opts.startingBalance);
  const audio = new AudioManager();
  const services: GameServices = opts.audio ? { balance, audio } : { balance };

  createBonusFeature(services).start();

  return { balance: balance.balance, sounds: [...audio.played] };
}
