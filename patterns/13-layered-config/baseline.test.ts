import { describe, expect, it } from 'vitest';
import { backofficeConfig } from '@studio/backoffice';
import { lobbyConfig } from '@studio/lobby';
import { rgsConfig } from '@studio/rgs';

describe('service configuration (baseline)', () => {
  it('resolves the lobby production config', () => {
    expect(lobbyConfig('production')).toEqual({
      wallet: { timeoutMs: 800, retries: 3 },
      session: { ttlMinutes: 120, realityCheckMinutes: 30 },
      logging: { level: 'warn' },
      cache: { enabled: true, ttlSeconds: 30 },
    });
  });

  it('resolves the backoffice production config', () => {
    expect(backofficeConfig('production')).toEqual({
      wallet: { timeoutMs: 1500, retries: 3 },
      session: { ttlMinutes: 15, realityCheckMinutes: 30 },
      logging: { level: 'warn' },
      cache: { enabled: false, ttlSeconds: 300 },
    });
  });

  it('resolves the RGS production config', () => {
    const config = rgsConfig('production');
    expect(config.wallet.retries).toBe(3);
    expect(config.session).toEqual({ ttlMinutes: 30, realityCheckMinutes: 30 });
    expect(config.logging).toEqual({ level: 'warn' });
    expect(config.cache).toEqual({ enabled: true, ttlSeconds: 300 });
  });

  it('uses debug logging for the lobby in development', () => {
    expect(lobbyConfig('development').logging).toEqual({ level: 'debug' });
  });

  it('returns a fresh object on every call', () => {
    const first = lobbyConfig('staging');
    first.wallet.timeoutMs = -1;
    expect(lobbyConfig('staging').wallet.timeoutMs).toBe(2000);
  });
});
