export type Grid = string[][];
export type Outcome = { activated: boolean; [award: string]: unknown };

/** Decides whether a feature activates for a grid. */
export type ActivationCondition = (grid: Grid) => boolean;

/** Produces what a feature awards once it has activated. */
export type Award = () => Record<string, unknown>;
