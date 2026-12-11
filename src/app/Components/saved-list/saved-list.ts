/* -- SAVED LIST COMPONENT CLASS (saved-list.component.ts): -- */

import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Character } from '../../Shared/Models/character-data';
import { CharacterService } from '../../Shared/Services/character-service';
import { SavedService } from '../../Shared/Services/saved-service';
import { TitleCasePipe } from '@angular/common';
import { MatCard, MatCardContent, MatCardFooter, MatCardHeader } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';

@Component({
  imports: [
    RouterLink,
    TitleCasePipe,
    MatCard,
    MatCardHeader,
    MatCardContent,
    MatCardFooter,
    MatIcon,
    MatButton,
  ],
  selector: 'app-saved-list',
  styleUrl: './saved-list.scss',
  templateUrl: './saved-list.html',
})
export class SavedList {
  private charactersService = inject(CharacterService);
  private savedService = inject(SavedService);

  isLoading = this.charactersService.isLoading;

  savedCharacters = computed(() => {
    const savedIds = this.savedService.savedIds();
    const characters = this.charactersService.charactersList();

    return savedIds
      .map((id) => characters.find((character) => character.id === id))
      .filter((character): character is Character => character !== undefined);
  });
}
