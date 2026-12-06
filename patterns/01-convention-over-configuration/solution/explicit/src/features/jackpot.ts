import type { GameFeature } from './types';

export const jackpotFeature: GameFeature = {
  id: 'jackpot',
  start: (ctx) => ({ feature: 'jackpot', payout: ctx.bet * 1000 }),
};
