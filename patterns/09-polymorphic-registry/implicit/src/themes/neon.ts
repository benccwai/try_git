import type { PresenterRegistry } from '../presenters/PresenterRegistry';
import type { WinPresenter } from '../presenters/WinPresenter';

const THEME_PRIORITY = 10;

class NeonMegaWinPresenter implements WinPresenter {
  present() {
    return 'neon-mega-win';
  }
}

export function registerNeonTheme(registry: PresenterRegistry): void {
  const neonMega = new NeonMegaWinPresenter();
  for (const category of ['big', 'mega']) {
    registry.register(category, neonMega, { priority: THEME_PRIORITY });
  }
}
