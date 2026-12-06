// Trap: written straight into dist/, the folder `@studio/math` resolves to.
// It works locally, is ignored by git and disappears on the next clean build.
export const SCATTER = 'S';
const SCATTER_PAYS = { 3: 2, 4: 10, 5: 50 };
export function evaluateScatters(grid, bet) {
    const count = grid.flat().filter((symbol) => symbol === SCATTER).length;
    return bet * (SCATTER_PAYS[Math.min(count, 5)] ?? 0);
}
