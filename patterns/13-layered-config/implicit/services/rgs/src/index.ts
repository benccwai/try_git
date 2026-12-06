import { loadConfig, type Environment, type ServiceConfig } from '@studio/config';

export function rgsConfig(environment: Environment): ServiceConfig {
  return loadConfig('rgs', environment);
}
