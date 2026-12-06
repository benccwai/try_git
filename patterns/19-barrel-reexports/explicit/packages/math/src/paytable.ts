/** Pay per symbol for 3, 4 and 5 matching reels, as a multiple of the bet. */
export const PAYS: Record<string, Record<number, number>> = {
  A: { 3: 5, 4: 20, 5: 100 },
  K: { 3: 4, 4: 15, 5: 75 },
  Q: { 3: 2, 4: 10, 5: 50 },
  J: { 3: 1, 4: 5, 5: 25 },
};
