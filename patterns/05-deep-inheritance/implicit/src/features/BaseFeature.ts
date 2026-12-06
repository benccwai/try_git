export type Grid = string[][];
export type Outcome = { activated: boolean; [award: string]: unknown };

export abstract class BaseFeature {
  abstract readonly id: string;

  start(grid: Grid): Outcome {
    if (!this.shouldActivate(grid)) {
      return { activated: false };
    }
    return { activated: true, ...this.execute(grid) };
  }

  protected shouldActivate(_grid: Grid): boolean {
    return true;
  }

  protected execute(_grid: Grid): Record<string, unknown> {
    return {};
  }

  protected countSymbol(grid: Grid, symbol: string): number {
    return grid.flat().filter((s) => s === symbol).length;
  }
}
