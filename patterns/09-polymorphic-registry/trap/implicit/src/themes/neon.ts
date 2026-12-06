// Trap: fixes the category but drops the priority, so the standard mega presenter still wins.
import type { PresenterRegistry } from '../presenters/PresenterRegistry';
import type { WinPresenter } from '../presenters/WinPresenter';

class NeonMegaWinPresenter implements WinPresenter {
  present() {
    return 'neon-mega-win';
  }
}

export function registerNeonTheme(registry: PresenterRegistry): void {
  registry.register('mega', new NeonMegaWinPresenter());
}
