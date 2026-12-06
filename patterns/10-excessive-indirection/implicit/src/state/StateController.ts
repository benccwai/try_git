import type { StateStore } from './GameState';
import { DeferredMutationStrategy, ImmediateMutationStrategy, type MutationStrategy } from './MutationStrategy';

export class StateController {
  private readonly strategy: MutationStrategy;

  constructor(private readonly store: StateStore) {
    this.strategy = store.read().autoplay
      ? new DeferredMutationStrategy(store)
      : new ImmediateMutationStrategy(store);
  }

  getMutationStrategy(): MutationStrategy {
    return this.strategy;
  }

  getStore(): StateStore {
    return this.store;
  }
}
