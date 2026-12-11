// CHARACTER CARD COMPONENT CLASS (character-card.component.ts):

import { NgOptimizedImage, TitleCasePipe } from '@angular/common';
import { Component, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConfirmDeleteDirective } from '../../Shared/Directives/confirm-delete-directive';
import { HoverHighlightDirective } from '../../Shared/Directives/hover-highlight-directive';
import { Character } from '../../Shared/Models/character-data';
import { removeEvent } from '../../Shared/Models/remove-event-data';
import { CharacterService } from '../../Shared/Services/character-service';
import { compactNumberPipe } from '../../Shared/Pipes/compact-number-pipe';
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

@Component({
  imports: [
    NgOptimizedImage,
    RouterLink,
    TitleCasePipe,
    ConfirmDeleteDirective,
    compactNumberPipe,
    MatCard,
    MatCardHeader,
    MatCardContent,
    MatCardFooter,
    MatCardActions,
    MatButton,
    MatCardImage,
    MatIcon,
  ],
  selector: 'app-character-card',
  styleUrl: './character-card.scss',
  templateUrl: './character-card.html',
  hostDirectives: [
    {
      directive: HoverHighlightDirective,
      inputs: ['appHoverHighlight: cardHighlightColor'],
    },
  ],
})
export class CharacterCard {
  private charactersService = inject(CharacterService);
  character = input.required<Character>();
  removeEvent = output<removeEvent>();
  charCount = this.charactersService.charCount;

  isFirst = input(false);
  isLast = input(false);

  confirmDelMsg =
    'Are you sure you want to remove this character?' + ' This action cannot be undone.';

  // Toggle button to emit the requested remove:
  protected removeCharacter(): void {
    const character = this.character();

    // Sending information to the parent component (Characters-List):
    this.removeEvent.emit({
      id: character.id,
      firstName: character.firstName,
      lastName: character.lastName,
    });
  }
}
