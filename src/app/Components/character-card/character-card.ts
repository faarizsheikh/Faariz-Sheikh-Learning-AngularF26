// CHARACTER CARD COMPONENT CLASS (character-card.component.ts):

import { NgOptimizedImage, TitleCasePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConfirmDeleteDirective } from '../../Shared/Directives/confirm-delete-directive';
import { HoverHighlightDirective } from '../../Shared/Directives/hover-highlight-directive';
import { Character } from '../../Shared/Models/character-data';
import { removeEvent } from '../../Shared/Models/remove-event-data';

@Component({
  imports: [NgOptimizedImage, RouterLink, TitleCasePipe, ConfirmDeleteDirective],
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
  character = input.required<Character>();
  removeEvent = output<removeEvent>();

  isFirst = input(false);
  isLast = input(false);

  confirmDelMsg = 'Are you sure you want to remove this character?\nThis action cannot be undone.';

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
