// GLOBAL ROUTING CONFIGURATION (app.routes.ts):

import { Routes } from '@angular/router';
import { editGuard } from './Shared/Guards/edit.guard';
import { CharacterList } from './Components/character-list/character-list';

export const routes: Routes = [
  { path: '', redirectTo: '/characters', pathMatch: 'full' },
  { path: 'characters', component: CharacterList },

  {
    path: 'characters/add',
    loadComponent: () =>
      import('./Components/character-form/character-form').then((m) => m.CharacterForm),
  },

  {
    path: 'characters/:id/view',
    loadComponent: () =>
      import('./Components/character-detail/character-detail').then((m) => m.CharacterDetail),
  },

  {
    path: 'characters/:id/edit',
    loadComponent: () =>
      import('./Components/character-form/character-form').then((m) => m.CharacterForm),
    canActivate: [editGuard],
  },

  { path: 'char', redirectTo: '/characters', pathMatch: 'full' },
  { path: 'chars', redirectTo: '/characters', pathMatch: 'full' },
  { path: 'character', redirectTo: '/characters', pathMatch: 'full' },

  { path: 'char/add', redirectTo: '/characters/add', pathMatch: 'full' },
  { path: 'chars/add', redirectTo: '/characters/add', pathMatch: 'full' },
  { path: 'character/add', redirectTo: '/characters/add', pathMatch: 'full' },

  { path: 'char/new', redirectTo: '/characters/add', pathMatch: 'full' },
  { path: 'chars/new', redirectTo: '/characters/add', pathMatch: 'full' },
  { path: 'character/new', redirectTo: '/characters/add', pathMatch: 'full' },
  { path: 'characters/new', redirectTo: '/characters/add', pathMatch: 'full' },

  { path: 'char/:id', redirectTo: '/characters/:id/view', pathMatch: 'full' },
  { path: 'chars/:id', redirectTo: '/characters/:id/view', pathMatch: 'full' },
  { path: 'character/:id', redirectTo: '/characters/:id/view', pathMatch: 'full' },
  { path: 'characters/:id', redirectTo: '/characters/:id/view', pathMatch: 'full' },

  { path: 'char/:id/view', redirectTo: '/characters/:id/view', pathMatch: 'full' },
  { path: 'chars/:id/view', redirectTo: '/characters/:id/view', pathMatch: 'full' },
  { path: 'character/:id/view', redirectTo: '/characters/:id/view', pathMatch: 'full' },

  { path: 'char/:id/edit', redirectTo: '/characters/:id/edit', pathMatch: 'full' },
  { path: 'chars/:id/edit', redirectTo: '/characters/:id/edit', pathMatch: 'full' },
  { path: 'character/:id/edit', redirectTo: '/characters/:id/edit', pathMatch: 'full' },

  {
    path: 'saved',
    loadComponent: () => import('./Components/saved-list/saved-list').then((m) => m.SavedList),
  },

  {
    path: '**',
    loadComponent: () =>
      import('./Components/page-not-found/page-not-found').then((m) => m.PageNotFound),
  },
];
