import type { StateController } from '../state/StateController';

export class ExecutionContext {
  constructor(private readonly stateController: StateController) {}

  getStateController(): StateController {
    return this.stateController;
  }
}
