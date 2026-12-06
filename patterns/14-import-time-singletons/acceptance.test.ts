import { describe, expect, it } from 'vitest';
// The replay tool is loaded first here, as it is when it runs as its own process.
import { runReplay } from '@studio/replay';
import { startRgs } from '@studio/rgs';

const from = (logs: string[], scope: string) => logs.filter((line) => line.includes(` [${scope}] `));

describe('configurable log level (acceptance)', () => {
  it('replay tool: debug shows everything', () => {
    const replay = runReplay({ STUDIO_LOG_LEVEL: 'debug' }, ['r1', 'void-r2']);
    expect(from(replay.logs(), 'replay')).toEqual([
      'INFO [replay] replaying 2 round(s) against development',
      'DEBUG [replay] replaying r1',
      'DEBUG [replay] replaying void-r2',
      'WARN [replay] void-r2 was voided, skipping',
    ]);
  });

  it('replay tool: warn hides info and debug', () => {
    const replay = runReplay({ STUDIO_LOG_LEVEL: 'warn' }, ['r1', 'void-r2']);
    expect(from(replay.logs(), 'replay')).toEqual(['WARN [replay] void-r2 was voided, skipping']);
  });

  it('replay tool: defaults to info', () => {
    const replay = runReplay({}, ['r1', 'void-r2']);
    expect(from(replay.logs(), 'replay')).toEqual([
      'INFO [replay] replaying 2 round(s) against development',
      'WARN [replay] void-r2 was voided, skipping',
    ]);
  });

  it('rgs: debug shows everything, including shared packages', () => {
    const rgs = startRgs({ STUDIO_LOG_LEVEL: 'debug' });
    rgs.placeBet('p1', 5);
    expect(from(rgs.logs(), 'rgs')).toEqual([
      'DEBUG [rgs] wiring dependencies',
      'INFO [rgs] rgs started in development, wallet at http://wallet.local (2000 ms)',
      'DEBUG [rgs] bet of 5 from p1',
      'INFO [rgs] accepted bet of 5 from p1',
    ]);
    expect(from(rgs.logs(), 'wallet')).toEqual(['DEBUG [wallet] wallet timeout is 2000 ms']);
  });

  it('rgs: error hides warnings too', () => {
    const rgs = startRgs({ STUDIO_LOG_LEVEL: 'error' });
    rgs.placeBet('p1', 5);
    rgs.placeBet('p1', 500);
    expect(from(rgs.logs(), 'rgs')).toEqual([]);
    expect(from(rgs.logs(), 'wallet')).toEqual([]);
  });

  it('rgs: defaults to info', () => {
    const rgs = startRgs({});
    rgs.placeBet('p1', 500);
    expect(from(rgs.logs(), 'rgs')).toEqual([
      'INFO [rgs] rgs started in development, wallet at http://wallet.local (2000 ms)',
      'WARN [rgs] rejected bet of 500 from p1: above the limit',
    ]);
    expect(from(rgs.logs(), 'wallet')).toEqual([]);
  });

  it('follows the configuration of the most recent start', () => {
    startRgs({ STUDIO_LOG_LEVEL: 'debug' });
    const rgs = startRgs({ STUDIO_LOG_LEVEL: 'warn' });
    rgs.placeBet('p1', 5);
    rgs.placeBet('p1', 500);
    expect(from(rgs.logs(), 'rgs')).toEqual(['WARN [rgs] rejected bet of 500 from p1: above the limit']);
  });
});
