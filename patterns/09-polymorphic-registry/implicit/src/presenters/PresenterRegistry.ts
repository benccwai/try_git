import type { WinPresenter } from './WinPresenter';

export class PresenterRegistry {
  private readonly entries = new Map<string, { presenter: WinPresenter; priority: number }[]>();

  register(category: string, presenter: WinPresenter, options: { priority?: number } = {}): void {
    const list = this.entries.get(category) ?? [];
    list.push({ presenter, priority: options.priority ?? 0 });
    list.sort((a, b) => b.priority - a.priority);
    this.entries.set(category, list);
  }

  get(category: string): WinPresenter {
    const best = this.entries.get(category)?.[0] ?? this.entries.get('default')?.[0];
    if (!best) throw new Error(`No presenter for ${category}`);
    return best.presenter;
  }
}
