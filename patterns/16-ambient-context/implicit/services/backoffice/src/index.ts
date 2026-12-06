import { createDatabase, type Seed } from '@studio/db';
import { runWithContext, type RequestContext } from '@studio/platform';
import { createHandlers } from './handlers';
import { retentionReport } from './jobs/retentionReport';
import { RoundRepository } from './RoundRepository';

export type { RoundSummary } from './handlers';

type Handler = (...args: never[]) => unknown;

/** Makes every handler run inside the request context. */
function bind<H extends Record<string, Handler>>(handlers: H, context: RequestContext): H {
  const bound: Record<string, unknown> = {};
  for (const [name, handler] of Object.entries(handlers)) {
    bound[name] = (...args: never[]) => runWithContext(context, () => handler(...args));
  }
  return bound as H;
}

export function createBackoffice(seed: Seed) {
  const database = createDatabase(seed);
  const rounds = new RoundRepository(database.rounds);
  const handlers = createHandlers(rounds);

  return {
    /** The API as seen by one request. */
    as: (context: RequestContext) => bind(handlers, context),
    retentionReport: () => retentionReport(rounds),
  };
}
