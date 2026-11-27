// CHARACTER PREFERENCES SERVICE (character-preferences-service.ts):

import { Injectable, effect, signal } from '@angular/core';
export type SortOrder = 'default' | 'name-asc' | 'name-desc';

@Injectable({
  providedIn: 'root',
})
export class CharacterPreferencesService {
  private readonly storageKey = 'it-chapter-one.sort-order';
  private readonly sortOrderState = signal<SortOrder>(this.loadSortOrder());
  readonly sortOrder = this.sortOrderState.asReadonly();

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(this.storageKey, this.sortOrderState());
      } catch {}
    });
  }

  setSortOrder(order: SortOrder): void {
    this.sortOrderState.set(order);
  }

  private loadSortOrder(): SortOrder {
    try {
      const stored = localStorage.getItem(this.storageKey);

      if (stored === 'name-asc' || stored === 'name-desc') {
        return stored;
      }
      return 'default';
    } catch {
      return 'default';
    }
  }
}
