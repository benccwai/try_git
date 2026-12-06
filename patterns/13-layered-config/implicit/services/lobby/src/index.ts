import { loadConfig, type Environment, type ServiceConfig } from '@studio/config';

export function lobbyConfig(environment: Environment): ServiceConfig {
  return loadConfig('lobby', environment);
}
