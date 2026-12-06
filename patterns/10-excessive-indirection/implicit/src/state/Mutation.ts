import type { GameState } from './GameState';

export interface Mutation {
  readonly kind: string;
  apply(state: Readonly<GameState>): GameState;
}

export class BonusWinMutation implements Mutation {
  readonly kind = 'bonusWin';

  constructor(readonly amount: number) {}

  apply(state: Readonly<GameState>): GameState {
    return {
      ...state,
      balance: state.balance + this.amount,
      bonusWinnings: state.bonusWinnings + this.amount,
    };
  }
}
