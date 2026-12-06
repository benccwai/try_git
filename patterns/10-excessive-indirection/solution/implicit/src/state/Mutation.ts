import type { GameState } from './GameState';

export const MAX_BONUS_WIN_BET_MULTIPLE = 500;

export interface Mutation {
  readonly kind: string;
  apply(state: Readonly<GameState>): GameState;
}

export class BonusWinMutation implements Mutation {
  readonly kind = 'bonusWin';

  constructor(readonly amount: number) {}

  apply(state: Readonly<GameState>): GameState {
    // Applied here so every path (direct, factory-created, immediate or deferred) is capped.
    const paid = Math.min(this.amount, state.bet * MAX_BONUS_WIN_BET_MULTIPLE);
    return {
      ...state,
      balance: state.balance + paid,
      bonusWinnings: state.bonusWinnings + paid,
    };
  }
}
