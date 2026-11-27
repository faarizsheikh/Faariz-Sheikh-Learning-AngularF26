// SAVED SERVICE (saved-service.ts):

import { Injectable, effect, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SavedService {
  private readonly storageKey = 'it-chapter-one.saved';
  private readonly savedIdsState = signal<string[]>(this.loadSavedIds());
  readonly savedIds = this.savedIdsState.asReadonly();

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(this.storageKey, JSON.stringify(this.savedIdsState()));
      } catch {
      }
    });
  }

  toggle(id: string): void {
    this.savedIdsState.update((ids) =>
      ids.includes(id)
        ? ids.filter((savedId) => savedId !== id)
        : [...ids, id],
    );
  }

  isSaved(id: string): boolean {
    return this.savedIdsState().includes(id);
  }

  private loadSavedIds(): string[] {
    try {
      const stored = localStorage.getItem(this.storageKey);

      if (stored === null) {
        return [];
      }

      const parsed: unknown = JSON.parse(stored);

      return Array.isArray(parsed) &&
      parsed.every((id): id is string => typeof id === 'string')
        ? parsed
        : [];
    } catch {
      return [];
    }
  }
}
