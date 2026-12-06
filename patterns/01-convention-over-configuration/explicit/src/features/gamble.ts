import type { GameFeature } from './types';

export const gambleFeature: GameFeature = {
  id: 'gamble',
  start: (ctx) => ({ feature: 'gamble', payout: ctx.bet * 2 }),
};
