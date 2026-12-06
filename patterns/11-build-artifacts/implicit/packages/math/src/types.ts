/** A spin result as `grid[row][reel]`: 3 rows by 5 reels. */
export type Grid = string[][];

export interface LineWin {
  line: number;
  symbol: string;
  count: number;
  win: number;
}
