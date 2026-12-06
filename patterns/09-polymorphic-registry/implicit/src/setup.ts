import { PresenterRegistry } from './presenters/PresenterRegistry';
import { registerStandardPresenters } from './presenters/standard';
import { registerNeonTheme } from './themes/neon';
import type { Theme } from './win';

const themePlugins: Record<Theme, ((registry: PresenterRegistry) => void)[]> = {
  standard: [],
  neon: [registerNeonTheme],
};

export function setupPresenters(theme: Theme): PresenterRegistry {
  const registry = new PresenterRegistry();
  registerStandardPresenters(registry);
  for (const plugin of themePlugins[theme]) plugin(registry);
  return registry;
}
