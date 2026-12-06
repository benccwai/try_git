import type { GameFeature } from './types';

export const freeSpinsFeature: GameFeature = {
  id: 'freeSpins',
  start: () => ({ feature: 'freeSpins', payout: 0, spinsAwarded: 10 }),
};
