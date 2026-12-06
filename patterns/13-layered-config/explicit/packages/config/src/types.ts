export const ENVIRONMENTS = ['development', 'staging', 'production'] as const;
export type Environment = (typeof ENVIRONMENTS)[number];

export type ServiceName = 'rgs' | 'lobby' | 'backoffice';

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface ServiceConfig {
  wallet: { timeoutMs: number; retries: number };
  session: { ttlMinutes: number; realityCheckMinutes: number };
  logging: { level: LogLevel };
  cache: { enabled: boolean; ttlSeconds: number };
}
