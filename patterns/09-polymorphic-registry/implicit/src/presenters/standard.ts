import type { PresenterRegistry } from './PresenterRegistry';
import type { WinPresenter } from './WinPresenter';

class NormalWinPresenter implements WinPresenter {
  present() {
    return 'normal-win';
  }
}

class BigWinPresenter implements WinPresenter {
  present() {
    return 'big-win';
  }
}

class MegaWinPresenter implements WinPresenter {
  present() {
    return 'mega-win';
  }
}

export function registerStandardPresenters(registry: PresenterRegistry): void {
  registry.register('default', new NormalWinPresenter());
  registry.register('normal', new NormalWinPresenter());
  registry.register('big', new BigWinPresenter());
  registry.register('mega', new MegaWinPresenter());
}
