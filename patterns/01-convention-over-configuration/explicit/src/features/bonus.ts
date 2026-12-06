import type { GameFeature } from './types';

export const bonusFeature: GameFeature = {
  id: 'bonus',
  start: (ctx) => ({ feature: 'bonus', payout: ctx.bet * 50 }),
};
