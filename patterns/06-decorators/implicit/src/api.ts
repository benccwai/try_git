// Public entry point used by the test suites. Do not modify.
import './features';
import { bootstrap } from './framework/bootstrap';

export type { GameEvents } from './framework/events';

export function createGame() {
  return bootstrap();
}
