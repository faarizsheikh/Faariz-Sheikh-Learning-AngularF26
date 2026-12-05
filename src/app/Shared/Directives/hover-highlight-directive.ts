// HOVER HIGHLIGHT DIRECTIVE (hover-highlight-directive.ts):

import { Directive, input, signal } from '@angular/core';

@Directive({
  selector: '[appHoverHighlight]',
  host: {
    '(mouseenter)': 'isHovered.set(true)',
    '(mouseleave)': 'isHovered.set(false)',

    '[style.transition]': "'outline 1s ease-in-out'",
    '[style.outline]': "isHovered() ? '2px solid ' + (highlightColor() || '#b8a45a') : null",
  },
})
export class HoverHighlightDirective {
  highlightColor = input('#b8a45a', { alias: 'appHoverHighlight' });
  protected isHovered = signal(false);
}
