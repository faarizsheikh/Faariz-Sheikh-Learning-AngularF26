/* -- CHARACTER LIST COMPONENT CLASS (character-list.component.ts): -- */

import { PercentPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { CharacterCard } from '../character-card/character-card';
import { removeEvent } from '../../Shared/Models/remove-event-data';
import { CharacterService } from '../../Shared/Services/character-service';
import {
  CharacterPreferencesService,
  SortOrder,
} from '../../Shared/Services/character-preferences-service';
import { RouterLink } from '@angular/router';
import { compactNumberPipe } from '../../Shared/Pipes/compact-number-pipe';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [
    CharacterCard,
    RouterLink,
    PercentPipe,
    compactNumberPipe,
    MatProgressSpinner,
    MatButton,
    MatIcon,
    MatPaginator,
  ],
  selector: 'app-character-list',
  styleUrl: './character-list.scss',
  templateUrl: './character-list.html',
})
export class CharacterList {
  private charactersService = inject(CharacterService);
  private preferencesService = inject(CharacterPreferencesService);
  private snackBar = inject(MatSnackBar);

  aliveCharCount = this.charactersService.aliveCharCount;
  aliveCharPercentage = this.charactersService.aliveCharPercentage;
  characters = this.charactersService.charactersList;
  dataSource = this.charactersService.apiBaseUrl;

  showSource = signal(false);
  pageIndex = signal(0);
  pageSize = signal(3);

  pageSizeOptions = [3, 6, 9, 12, 15];

  // Display only the characters belonging to the current page:
  paginatedChars = computed(() => {
    const startIndex = this.pageIndex() * this.pageSize();
    return this.sortedCharacters().slice(startIndex, startIndex + this.pageSize());
  });

  // Handle changes to the paginator:
  protected onPageChange(event: PageEvent): void {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }

  toggleSource() {
    this.showSource.update((value) => !value);
  }

  // Loading and error signals:
  isLoading = this.charactersService.isLoading;
  error = this.charactersService.error;

  // Retry loading characters:
  retryLoad(): void {
    this.charactersService.loadCharacters();
  }

  // Function to remove an item in the list and console a message about it:
  handleRemove(event: removeEvent): void {
    this.charactersService.removeCharacter(event.id);

    this.snackBar.open(`${event.firstName} ${event.lastName} deleted.`, 'Dismiss', {
      duration: 3000,
    });

    console.log(
      `Character ${event.id}:
      ${event.firstName} ${event.lastName} has been removed.`,
    );
  }

  sortOrder = this.preferencesService.sortOrder;

  sortedCharacters = computed(() => {
    const characters = [...this.characters()];
    const order = this.sortOrder();

    if (order === 'default') {
      return characters;
    }

    return characters.sort((a, b) => {
      const nameA = `${a.firstName} ${a.lastName}`;
      const nameB = `${b.firstName} ${b.lastName}`;

      return order === 'name-asc' ? nameA.localeCompare(nameB) : nameB.localeCompare(nameA);
    });
  });

  protected changeSortOrder(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;

    if (value === 'default' || value === 'name-asc' || value === 'name-desc') {
      this.preferencesService.setSortOrder(value as SortOrder);
      this.pageIndex.set(0);
    }
  }

  protected readonly Math = Math;
}
