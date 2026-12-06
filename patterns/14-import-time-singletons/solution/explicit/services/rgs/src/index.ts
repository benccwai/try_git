import { loadConfig, type Env } from '@studio/config';
import { createLogging } from '@studio/logger';
import { createWalletClient } from '@studio/wallet-client';

const BET_LIMIT = 100;

/** Composition root of the RGS: everything the service uses is created and wired here. */
export function startRgs(env: Env = {}) {
  const config = loadConfig(env);
  const logging = createLogging({ level: config.logLevel });
  logging.getLogger('config').info(`configuration loaded for ${config.environment}`);

  const log = logging.getLogger('rgs');
  const wallet = createWalletClient({ config, logger: logging.getLogger('wallet') });

  log.debug('wiring dependencies');
  log.info(`rgs started in ${config.environment}, wallet at ${wallet.describeConnection()}`);

  return {
    placeBet(playerId: string, amount: number): boolean {
      log.debug(`bet of ${amount} from ${playerId}`);
      if (amount > BET_LIMIT) {
        log.warn(`rejected bet of ${amount} from ${playerId}: above the limit`);
        return false;
      }
      log.info(`accepted bet of ${amount} from ${playerId}`);
      return true;
    },
    logs: (): string[] => [...logging.output()],
  };
}
