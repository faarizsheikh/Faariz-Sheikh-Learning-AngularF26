// CONFIRM DELETE DIRECTIVE (confirm-delete-directive.ts):

import { Directive, inject, input, output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../../Components/confirm-dialog/confirm-dialog';

@Directive({
  selector: '[appConfirm]',
  host: {
    '(click)': 'confirmAction()',
  },
})
export class ConfirmDeleteDirective {
  private dialog = inject(MatDialog);
  question = input.required<string>({ alias: 'appConfirm' });
  confirmed = output<void>();

  protected confirmAction(): void {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      data: {
        message: this.question(),
      },
    });

    dialogRef.afterClosed().subscribe((result: boolean | undefined) => {
      if (result === true) {
        this.confirmed.emit();
      }
    });
  }
}
