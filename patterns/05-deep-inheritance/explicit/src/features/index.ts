import { allOf, symbolCount, when } from './conditions';
import { Feature } from './Feature';

export function createFeatures(opts: { jackpotEnabled: boolean }): Feature[] {
  const bonusTrigger = symbolCount('B', 3);

  return [
    new Feature('bonus', bonusTrigger, () => ({ prize: 50 })),
    new Feature('freeSpins', bonusTrigger, () => ({ spins: 10 })),
    new Feature('progressiveFreeSpins', allOf(when(opts.jackpotEnabled), bonusTrigger), () => ({
      spins: 10,
      jackpotContribution: 5,
    })),
  ];
}
