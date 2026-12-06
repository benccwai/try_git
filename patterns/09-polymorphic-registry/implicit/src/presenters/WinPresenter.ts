import type { Win } from '../win';

export interface WinPresenter {
  present(win: Win): string;
}
