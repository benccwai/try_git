import { evaluateRound, type Grid, type RoundResult } from '@studio/engine';

export type Environment = 'development' | 'staging' | 'production';

export interface RoundRequest {
  environment: Environment;
  operatorId: string;
  grid: Grid;
  bet: number;
}

/** Every operator in every environment is served by the same engine. */
export function playRound(request: RoundRequest): RoundResult {
  return evaluateRound(request.grid, request.bet);
}
