import { evaluateLegacy, evaluateV2, type Grid, type RoundResult } from '@studio/engine';
import { isEnabled, type Environment } from '@studio/flags';

export interface RoundRequest {
  environment: Environment;
  operatorId: string;
  grid: Grid;
  bet: number;
}

export function playRound(request: RoundRequest): RoundResult {
  const evaluate = isEnabled('win-engine-v2', request) ? evaluateV2 : evaluateLegacy;
  return evaluate(request.grid, request.bet);
}
