// Trap: caps at the obvious call site; the pick game goes through the factory and is missed.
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
    const stateController = this.getExecutionContext().getStateController();
    const cap = stateController.getStore().read().bet * 500;
    stateController.getMutationStrategy().apply(new BonusWinMutation(Math.min(amount, cap)));
  }
}
