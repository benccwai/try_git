import { clearLogOutput, getLogger, logOutput } from '@studio/logger';
import { reloadConfig, type Env } from '@studio/config';

const log = getLogger('replay');

/** Replays recorded rounds, for example to investigate a player complaint. */
export function runReplay(env: Env, roundIds: string[]) {
  clearLogOutput();
  const config = reloadConfig(env);
  log.info(`replaying ${roundIds.length} round(s) against ${config.environment}`);

  let replayed = 0;
  for (const roundId of roundIds) {
    log.debug(`replaying ${roundId}`);
    if (roundId.startsWith('void-')) {
      log.warn(`${roundId} was voided, skipping`);
      continue;
    }
    replayed++;
  }

  return { replayed, logs: (): string[] => [...logOutput()] };
}
