import { AsyncLocalStorage } from 'node:async_hooks';

export interface RequestContext {
  /** The operator (tenant) the request is made for. */
  operatorId: string;
  /** The back office user making the request. */
  userId: string;
}

const storage = new AsyncLocalStorage<RequestContext>();

/** Runs `fn` on behalf of a request. Everything it calls can ask for `currentContext()`. */
export function runWithContext<T>(context: RequestContext, fn: () => T): T {
  return storage.run(context, fn);
}

export function currentContext(): RequestContext {
  const context = storage.getStore();
  if (!context) throw new Error('No request context: this code has to run inside runWithContext()');
  return context;
}
