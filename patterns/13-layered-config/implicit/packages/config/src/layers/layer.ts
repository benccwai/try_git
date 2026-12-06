import type { DeepPartial } from '../merge';
import type { ServiceConfig } from '../types';

/** A layer sets only the values it wants to change. */
export type ConfigLayer = DeepPartial<ServiceConfig>;
