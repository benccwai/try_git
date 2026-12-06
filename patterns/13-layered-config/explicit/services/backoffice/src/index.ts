import type { Environment, ServiceConfig } from '@studio/config';
import { CONFIG } from './config';

export function backofficeConfig(environment: Environment): ServiceConfig {
  return structuredClone(CONFIG[environment]);
}
