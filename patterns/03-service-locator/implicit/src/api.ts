// Public entry point used by the test suites. Do not modify.
import { GameContext } from './GameContext';
import { AudioManager, BalanceManager } from './services';
import { BonusFeature } from './features/BonusFeature';

export function runBonus(opts: { startingBalance: number; audio: boolean }): { balance: number; sounds: string[] } {
  GameContext.services.reset();
  const balance = new BalanceManager(opts.startingBalance);
  const audio = new AudioManager();
  GameContext.services.register('balance', balance);
  if (opts.audio) GameContext.services.register('audio', audio);

  new BonusFeature().start();

  return { balance: balance.balance, sounds: [...audio.played] };
}
