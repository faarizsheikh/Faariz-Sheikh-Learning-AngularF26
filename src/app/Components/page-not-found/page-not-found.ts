/* -- PAGE NOT FOUND COMPONENT CLASS (page-not-found.component.ts): -- */

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCard, MatCardContent } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';

@Component({
  imports: [RouterLink, MatCard, MatCardContent, MatIcon, MatButton],
  selector: 'app-page-not-found',
  styleUrl: './page-not-found.scss',
  templateUrl: './page-not-found.html',
})
export class PageNotFound {}
