import type { Theme, Win } from './win';

export interface WinPresenter {
  present(win: Win): string;
}

const normalPresenter: WinPresenter = { present: () => 'normal-win' };
const bigPresenter: WinPresenter = { present: () => 'big-win' };
const megaPresenter: WinPresenter = { present: () => 'mega-win' };
const neonMegaPresenter: WinPresenter = { present: () => 'neon-mega-win' };

export function getWinPresenter(win: Win, theme: Theme): WinPresenter {
  switch (win.category) {
    case 'normal':
      return normalPresenter;
    case 'big':
    case 'mega':
      return theme === 'neon' ? neonMegaPresenter : win.category === 'big' ? bigPresenter : megaPresenter;
  }
}
