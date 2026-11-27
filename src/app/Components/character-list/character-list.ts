/* -- CHARACTER LIST COMPONENT CLASS (character-list.component.ts): -- */

import { DecimalPipe, PercentPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { CharacterCard } from '../character-card/character-card';
import { removeEvent } from '../../Shared/Models/remove-event-data';
import { CharacterService } from '../../Shared/Services/character-service';
import {
  CharacterPreferencesService,
  SortOrder,
} from '../../Shared/Services/character-preferences-service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [CharacterCard, RouterLink, DecimalPipe, PercentPipe],
  selector: 'app-character-list',
  styleUrl: './character-list.scss',
  templateUrl: './character-list.html',
})
export class CharacterList {
  private charactersService = inject(CharacterService);
  private preferencesService = inject(CharacterPreferencesService);
  aliveCharCount = this.charactersService.aliveCharCount;
  aliveCharPercentage = this.charactersService.aliveCharPercentage;
  characters = this.charactersService.charactersList;
  dataSource = this.charactersService.apiBaseUrl;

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
    }
  }
}
