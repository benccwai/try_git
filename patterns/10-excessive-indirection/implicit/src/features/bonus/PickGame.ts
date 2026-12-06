import type { ExecutionContext } from '../../core/ExecutionContext';
import { MutationFactory } from '../../state/MutationFactory';

export class PickGame {
  constructor(private readonly context: ExecutionContext) {}

  reveal(prize: number): void {
    this.context
      .getStateController()
      .getMutationStrategy()
      .apply(MutationFactory.create('pickWin', prize));
  }
}
