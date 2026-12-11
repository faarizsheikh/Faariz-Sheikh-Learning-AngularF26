// ROOT COMPONENT DEFINITION (app.ts):

import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { EditGuardService } from './Shared/Services/edit-guard-service';
import { ErrorService } from './Shared/Services/error-service';
import { LoadingService } from './Shared/Services/loading-service';
import { CharacterService } from './Shared/Services/character-service';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { MatToolbar } from '@angular/material/toolbar';
import { MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';
import { MatNavList, MatListItem } from '@angular/material/list';

@Component({
  imports: [
    RouterLink,
    RouterOutlet,
    MatProgressSpinner,
    MatButton,
    MatIcon,
    MatToolbar,
    MatSidenav,
    MatSidenavContainer,
    MatSidenavContent,
    MatNavList,
    MatListItem,
    MatIconButton,
  ],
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

  private breakpoints = inject(BreakpointObserver);

  // Detect whether the current screen is phone-sized:
  isHandset = toSignal(
    this.breakpoints.observe(Breakpoints.Handset).pipe(map((result) => result.matches)),
    { initialValue: false },
  );
}
