/* -- CHARACTER DETAIL COMPONENT CLASS (character-detail.component.ts): -- */

import { DecimalPipe, NgOptimizedImage, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component, OnDestroy, OnInit, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HoverHighlightDirective } from '../../Shared/Directives/hover-highlight-directive';
import { CharacterStatusPipe } from '../../Shared/Pipes/character-status-pipe';
import { TruncatePipe } from '../../Shared/Pipes/truncate-pipe';
import { CharacterService } from '../../Shared/Services/character-service';
import { SavedService } from '../../Shared/Services/saved-service';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardImage,
} from '@angular/material/card';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [
    NgOptimizedImage,
    RouterLink,
    TitleCasePipe,
    DecimalPipe,
    CharacterStatusPipe,
    TruncatePipe,
    UpperCasePipe,
    HoverHighlightDirective,
    MatProgressSpinner,
    MatCard,
    MatCardHeader,
    MatCardImage,
    MatCardContent,
    MatCardFooter,
    MatButton,
    MatCardActions,
    MatIcon,
  ],
  selector: 'app-character-detail',
  styleUrl: './character-detail.scss',
  templateUrl: './character-detail.html',
})
export class CharacterDetail implements OnInit, OnDestroy {
  private characterService = inject(CharacterService);
  private savedService = inject(SavedService);
  isLoading = this.characterService.isLoading;
  error = this.characterService.error;
  private snackBar = inject(MatSnackBar);

  private openedAt = 0;
  private openedCharName = '';

  isFirst = input(false);
  id = input.required<string>(); // Receives the route parameter.

  // Find the matching character; recalculate if id changes:
  character = computed(() =>
    this.characterService.charactersList().find((c) => c.id === this.id()),
  );

  // Check if  the currently displayed character is saved:
  isSaved = computed(() => {
    const currentCharacter = this.character();
    return currentCharacter ? this.savedService.isSaved(currentCharacter.id) : false;
  });

  // Logs when we open the details page of one of the characters:
  ngOnInit(): void {
    const id = this.id();
    const character = this.characterService.getCharacter(id);

    // Store the character's name:
    this.openedCharName = character
      ? `${character.firstName} ${character.lastName}`
      : `Character ${id}`;

    // Record and store the opening timestamp:
    this.openedAt = Date.now();

    // Log the opening message:
    console.log(`[lifecycle] opened: ${this.openedCharName}`);
  }

  // Log when we close the detail page of a character:
  ngOnDestroy(): void {
    // Calculate the spent time on the page in seconds:
    const secondsSpent = Math.round((Date.now() - this.openedAt) / 1000);

    // Log the closing message:
    console.log(`[lifecycle] closed: ${this.openedCharName} after ${secondsSpent} seconds`);
  }

  // Toggle the saved state of the current character:
  protected toggleSaved(): void {
    const currentCharacter = this.character();
    const wasSaved = this.isSaved();

    if (!currentCharacter) return;

    this.savedService.toggle(currentCharacter.id);

    this.snackBar.open(
      'Character ' + (wasSaved ? 'removed from' : 'added to') + ' saved list.',
      'Dismiss',
      { duration: 3000 },
    );
  }
}
