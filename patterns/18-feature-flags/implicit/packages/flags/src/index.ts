import development from '../rollouts/development.json';
import production from '../rollouts/production.json';
import staging from '../rollouts/staging.json';

export type Environment = 'development' | 'staging' | 'production';

const FLAGS = {
  'win-engine-v2': { description: 'Evaluate wins with the table-driven engine', default: false },
  'turbo-spin': { description: 'Offer the turbo spin button', default: false },
} as const;

export type FlagName = keyof typeof FLAGS;

/** How far a flag is rolled out in one environment: everywhere, or for a list of operators. */
interface Rollout {
  enabled?: boolean;
  operators?: string[];
}

const ROLLOUTS: Record<Environment, Record<string, Rollout | undefined>> = {
  development,
  staging,
  production,
};

export interface FlagTarget {
  environment: Environment;
  operatorId: string;
}

export function isEnabled(flag: FlagName, target: FlagTarget): boolean {
  const rollout = ROLLOUTS[target.environment][flag];
  if (!rollout) return FLAGS[flag].default;
  if (rollout.operators) return rollout.operators.includes(target.operatorId);
  return rollout.enabled ?? FLAGS[flag].default;
}
