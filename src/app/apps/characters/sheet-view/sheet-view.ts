import { Component, input } from '@angular/core';
import type { CharacterSheet } from '../domain/sheet/sheet';

/**
 * A character sheet to read, in a deliberately plain layout: the final look isn't designed yet.
 * Everything it shows comes worked out from `CharacterSheet`, so a new layout only changes this
 * component's template and styles.
 */
@Component({
  selector: 'app-sheet-view',
  templateUrl: './sheet-view.html',
  styleUrl: './sheet-view.css',
})
export class SheetView {
  readonly sheet = input.required<CharacterSheet>();

  protected signed(value: number): string {
    return value >= 0 ? `+${value}` : `${value}`;
  }
}
