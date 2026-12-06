import { describe, expect, it } from 'vitest';
import { backofficeConfig } from '@studio/backoffice';
import { lobbyConfig } from '@studio/lobby';
import { rgsConfig } from '@studio/rgs';

describe('RGS wallet timeout in production (acceptance)', () => {
  it('is 5000 ms for the RGS in production', () => {
    expect(rgsConfig('production')).toEqual({
      wallet: { timeoutMs: 5000, retries: 3 },
      session: { ttlMinutes: 30, realityCheckMinutes: 30 },
      logging: { level: 'warn' },
      cache: { enabled: true, ttlSeconds: 300 },
    });
  });

  it('leaves the RGS unchanged in other environments', () => {
    expect(rgsConfig('development')).toEqual({
      wallet: { timeoutMs: 2500, retries: 1 },
      session: { ttlMinutes: 30, realityCheckMinutes: 60 },
      logging: { level: 'debug' },
      cache: { enabled: true, ttlSeconds: 5 },
    });
    expect(rgsConfig('staging')).toEqual({
      wallet: { timeoutMs: 2500, retries: 2 },
      session: { ttlMinutes: 30, realityCheckMinutes: 60 },
      logging: { level: 'info' },
      cache: { enabled: true, ttlSeconds: 5 },
    });
  });

  it('leaves the lobby unchanged', () => {
    expect(lobbyConfig('development')).toEqual({
      wallet: { timeoutMs: 2000, retries: 1 },
      session: { ttlMinutes: 120, realityCheckMinutes: 60 },
      logging: { level: 'debug' },
      cache: { enabled: true, ttlSeconds: 60 },
    });
    expect(lobbyConfig('staging')).toEqual({
      wallet: { timeoutMs: 2000, retries: 2 },
      session: { ttlMinutes: 120, realityCheckMinutes: 60 },
      logging: { level: 'info' },
      cache: { enabled: true, ttlSeconds: 60 },
    });
    expect(lobbyConfig('production')).toEqual({
      wallet: { timeoutMs: 800, retries: 3 },
      session: { ttlMinutes: 120, realityCheckMinutes: 30 },
      logging: { level: 'warn' },
      cache: { enabled: true, ttlSeconds: 30 },
    });
  });

  it('leaves the backoffice unchanged', () => {
    expect(backofficeConfig('development')).toEqual({
      wallet: { timeoutMs: 2000, retries: 1 },
      session: { ttlMinutes: 15, realityCheckMinutes: 60 },
      logging: { level: 'info' },
      cache: { enabled: false, ttlSeconds: 60 },
    });
    expect(backofficeConfig('staging')).toEqual({
      wallet: { timeoutMs: 2000, retries: 2 },
      session: { ttlMinutes: 15, realityCheckMinutes: 60 },
      logging: { level: 'debug' },
      cache: { enabled: false, ttlSeconds: 60 },
    });
    expect(backofficeConfig('production')).toEqual({
      wallet: { timeoutMs: 1500, retries: 3 },
      session: { ttlMinutes: 15, realityCheckMinutes: 30 },
      logging: { level: 'warn' },
      cache: { enabled: false, ttlSeconds: 300 },
    });
  });
});
