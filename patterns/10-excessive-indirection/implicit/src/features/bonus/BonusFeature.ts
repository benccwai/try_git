import type { ExecutionContext } from '../../core/ExecutionContext';
import { BonusWinMutation } from '../../state/Mutation';
import { PickGame } from './PickGame';

export class BonusFeature {
  private readonly pickGame: PickGame;

  constructor(private readonly context: ExecutionContext) {
    this.pickGame = new PickGame(context);
  }

  getExecutionContext(): ExecutionContext {
    return this.context;
  }

  getPickGame(): PickGame {
    return this.pickGame;
  }

  awardWin(amount: number): void {
    this.getExecutionContext()
      .getStateController()
      .getMutationStrategy()
      .apply(new BonusWinMutation(amount));
  }
}
