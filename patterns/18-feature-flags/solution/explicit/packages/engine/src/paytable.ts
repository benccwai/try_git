export interface Paytable {
  /** Pay per symbol for 3, 4 and 5 of a kind on the payline, as a multiple of the bet. */
  lines: Record<string, Record<number, number>>;
  scatter: {
    symbol: string;
    /** Pay per number of scatters anywhere on the grid, as a multiple of the bet. */
    pays: Record<number, number>;
    /** More scatters than this pay like this many. */
    max: number;
  };
}

/** The one paytable. Every operator in every environment is paid from it. */
export const PAYTABLE: Paytable = {
  lines: {
    A: { 3: 5, 4: 20, 5: 100 },
    K: { 3: 4, 4: 15, 5: 75 },
    Q: { 3: 2, 4: 10, 5: 50 },
    J: { 3: 1, 4: 5, 5: 25 },
  },
  scatter: {
    symbol: 'S',
    pays: { 3: 3, 4: 10, 5: 50 },
    max: 5,
  },
};
