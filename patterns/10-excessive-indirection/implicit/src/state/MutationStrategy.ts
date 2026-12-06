import type { StateStore } from './GameState';
import type { Mutation } from './Mutation';

export interface MutationStrategy {
  apply(mutation: Mutation): void;
  flush(): void;
}

export class ImmediateMutationStrategy implements MutationStrategy {
  constructor(private readonly store: StateStore) {}

  apply(mutation: Mutation): void {
    this.store.write(mutation.apply(this.store.read()));
  }

  flush(): void {}
}

/** Used in autoplay: mutations are batched and committed at the end of the round. */
export class DeferredMutationStrategy implements MutationStrategy {
  private readonly queue: Mutation[] = [];

  constructor(private readonly store: StateStore) {}

  apply(mutation: Mutation): void {
    this.queue.push(mutation);
  }

  flush(): void {
    let state = this.store.read();
    for (const mutation of this.queue.splice(0)) {
      state = mutation.apply(state);
    }
    this.store.write(state);
  }
}
