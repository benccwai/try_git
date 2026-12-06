import { loadConfig, type Env } from '@studio/config';
import { createLogging } from '@studio/logger';

/**
 * Replays recorded rounds, for example to investigate a player complaint.
 * Composition root of the replay tool.
 */
export function runReplay(env: Env, roundIds: string[]) {
  const config = loadConfig(env);
  const logging = createLogging({ level: config.logLevel });
  logging.getLogger('config').info(`configuration loaded for ${config.environment}`);

  const log = logging.getLogger('replay');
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

  return { replayed, logs: (): string[] => [...logging.output()] };
}
