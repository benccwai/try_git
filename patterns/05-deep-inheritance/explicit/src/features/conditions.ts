import type { ActivationCondition } from './types';

export const symbolCount =
  (symbol: string, minimum: number): ActivationCondition =>
  (grid) =>
    grid.flat().filter((s) => s === symbol).length >= minimum;

export const when =
  (enabled: boolean): ActivationCondition =>
  () =>
    enabled;

export const allOf =
  (...conditions: ActivationCondition[]): ActivationCondition =>
  (grid) =>
    conditions.every((condition) => condition(grid));
