import { Component, model } from '@angular/core';
import { MAX_LEVEL } from '../domain/sheet/rules';

/** Picks the character level a sheet is shown for. */
@Component({
  selector: 'app-level-picker',
  template: `
    <label>
      Level
      <select (change)="pick($event)">
        @for (option of levels; track option) {
          <option [value]="option" [selected]="option === level()">{{ option }}</option>
        }
      </select>
    </label>
  `,
  styles: `
    :host {
      display: block;
      margin-bottom: 12px;
    }

    select {
      margin-left: 6px;
    }
  `,
})
export class LevelPicker {
  readonly level = model.required<number>();

  protected readonly levels = Array.from({ length: MAX_LEVEL }, (_, index) => index + 1);

  protected pick(event: Event): void {
    this.level.set(Number((event.target as HTMLSelectElement).value));
  }
}
