import { describe, expect, it } from 'vitest';
import { startRgs } from '@studio/rgs';
import { runReplay } from '@studio/replay';

describe('logging (baseline)', () => {
  it('logs RGS activity at info level by default', () => {
    const rgs = startRgs({ STUDIO_ENV: 'staging' });
    expect(rgs.placeBet('p1', 5)).toBe(true);
    expect(rgs.placeBet('p1', 500)).toBe(false);
    expect(rgs.logs()).toEqual([
      'INFO [config] configuration loaded for staging',
      'INFO [rgs] rgs started in staging, wallet at http://wallet.local (2000 ms)',
      'INFO [rgs] accepted bet of 5 from p1',
      'WARN [rgs] rejected bet of 500 from p1: above the limit',
    ]);
  });

  it('logs replay activity at info level by default', () => {
    const replay = runReplay({}, ['r1', 'void-r2', 'r3']);
    expect(replay.replayed).toBe(2);
    expect(replay.logs()).toEqual([
      'INFO [config] configuration loaded for development',
      'INFO [replay] replaying 3 round(s) against development',
      'WARN [replay] void-r2 was voided, skipping',
    ]);
  });

  it('reads wallet settings from the environment', () => {
    const rgs = startRgs({ STUDIO_WALLET_URL: 'https://wallet.example', STUDIO_WALLET_TIMEOUT_MS: '750' });
    expect(rgs.logs()).toContain('INFO [rgs] rgs started in development, wallet at https://wallet.example (750 ms)');
  });
});
