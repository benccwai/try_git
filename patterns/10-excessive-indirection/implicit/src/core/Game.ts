import { StateStore } from '../state/GameState';
import { StateController } from '../state/StateController';
import { ExecutionContext } from './ExecutionContext';
import { FeatureManager } from './FeatureManager';

export class Game {
  private readonly store: StateStore;
  private readonly stateController: StateController;
  private readonly featureManager: FeatureManager;

  constructor(opts: { bet: number; autoplay: boolean; balance: number }) {
    this.store = new StateStore({ ...opts, bonusWinnings: 0 });
    this.stateController = new StateController(this.store);
    this.featureManager = new FeatureManager(new ExecutionContext(this.stateController));
  }

  getFeatureManager(): FeatureManager {
    return this.featureManager;
  }

  getStateStore(): StateStore {
    return this.store;
  }

  endRound(): void {
    this.stateController.getMutationStrategy().flush();
  }
}
