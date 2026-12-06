import type { Environment, ServiceConfig } from '@studio/config';
import { CONFIG } from './config';

export function lobbyConfig(environment: Environment): ServiceConfig {
  return structuredClone(CONFIG[environment]);
}
