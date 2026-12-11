// ROOT COMPONENT DEFINITION (app.ts):

import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { EditGuardService } from './Shared/Services/edit-guard-service';
import { ErrorService } from './Shared/Services/error-service';
import { LoadingService } from './Shared/Services/loading-service';
import { CharacterService } from './Shared/Services/character-service';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
  imports: [RouterLink, RouterOutlet, MatProgressSpinner, MatButton, MatIcon],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  // Dependency Injection:
  private charactersService = inject(CharacterService);
  protected editGuardService = inject(EditGuardService);
  protected loadingService = inject(LoadingService);
  protected errorService = inject(ErrorService);
  error = this.charactersService.error;
  currentYear: number = new Date().getFullYear();
}
