import type { Environment, ServiceConfig } from '@studio/config';
import { CONFIG } from './config';

export function rgsConfig(environment: Environment): ServiceConfig {
  return structuredClone(CONFIG[environment]);
}
