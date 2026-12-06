import defaults from './default';
import production from './environments/production';
import staging from './environments/staging';
import type { ConfigLayer } from './layer';
import backoffice from './services/backoffice';
import backofficeStaging from './services/backoffice.staging';
import lobby from './services/lobby';
import lobbyProduction from './services/lobby.production';
import rgs from './services/rgs';
import rgsProduction from './services/rgs.production';

export { defaults };

export const layers: Record<string, ConfigLayer | undefined> = {
  rgs,
  lobby,
  backoffice,
  staging,
  production,
  'rgs.production': rgsProduction,
  'lobby.production': lobbyProduction,
  'backoffice.staging': backofficeStaging,
};
