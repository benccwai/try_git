import type { ActivationCondition, Award, Grid, Outcome } from './types';

export class Feature {
  constructor(
    readonly id: string,
    private readonly condition: ActivationCondition,
    private readonly award: Award,
  ) {}

  start(grid: Grid): Outcome {
    if (!this.condition(grid)) {
      return { activated: false };
    }
    return { activated: true, ...this.award() };
  }
}
