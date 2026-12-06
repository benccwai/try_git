import { defaults, layers } from './layers';
import { deepMerge } from './merge';
import type { Environment, ServiceConfig, ServiceName } from './types';

export function loadConfig(service: ServiceName, environment: Environment): ServiceConfig {
  const stack = [layers[service], layers[environment], layers[`${service}.${environment}`]];

  let config: ServiceConfig = deepMerge(defaults, {});
  for (const layer of stack) {
    if (layer) config = deepMerge(config, layer);
  }
  return config;
}
