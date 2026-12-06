import { loadConfig, type Environment, type ServiceConfig } from '@studio/config';

export function backofficeConfig(environment: Environment): ServiceConfig {
  return loadConfig('backoffice', environment);
}
