// COMPACT NUMBER PIPE (compact-number-pipe.ts):

import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'compactNumber',
  standalone: true,
})
export class compactNumberPipe implements PipeTransform {
  // Built-in JavaScript internationalization API for formatting numbers.
  private formatter = new Intl.NumberFormat('en', {
    notation: 'compact', // Abbreviates large nums.
    maximumFractionDigits: 1, // Allows max of 1 decimal place
  });

  transform(value: number): string {
    // YouTuber subscribers format
    if (value <= 100) {
      return value.toString();
    }

    return this.formatter.format(value);
  }
}
