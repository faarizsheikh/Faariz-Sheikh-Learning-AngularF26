// CONFIRM DELETE DIRECTIVE (confirm-delete-directive.ts):

import { Directive, input, output } from '@angular/core';

@Directive({
  selector: '[appConfirm]',
  host: {
    '(click)': 'confirmAction()',
  },
})
export class ConfirmDeleteDirective {
  question = input.required<string>({ alias: 'appConfirm' });
  confirmed = output<void>();

  protected confirmAction(): void {
    if (confirm(this.question())) {
      this.confirmed.emit();
    }
  }
}
