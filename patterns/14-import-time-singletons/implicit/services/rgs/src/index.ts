import { config, reloadConfig, type Env } from '@studio/config';
import { clearLogOutput, getLogger, logOutput } from '@studio/logger';
import { describeWalletConnection } from '@studio/wallet-client';

const log = getLogger('rgs');

const BET_LIMIT = 100;

export function startRgs(env: Env = {}) {
  clearLogOutput();
  reloadConfig(env);
  log.debug('wiring dependencies');
  log.info(`rgs started in ${config.environment}, wallet at ${describeWalletConnection()}`);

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
    logs: (): string[] => [...logOutput()],
  };
}
