/** Three rows of five symbols. The middle row is the payline. */
export type Grid = string[][];

export interface RoundResult {
  lineWin: number;
  scatterWin: number;
  totalWin: number;
}
