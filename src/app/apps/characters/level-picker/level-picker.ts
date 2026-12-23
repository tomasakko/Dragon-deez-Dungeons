import { Component, input, model } from '@angular/core';

/** Picks the character level a sheet is shown or filled in for. */
@Component({
  selector: 'app-level-picker',
  template: `
    <label>
      Level
      <select (change)="pick($event)">
        @for (option of levels(); track option) {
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

  /** The levels to choose from. */
  readonly levels = input.required<readonly number[]>();

  protected pick(event: Event): void {
    this.level.set(Number((event.target as HTMLSelectElement).value));
  }
}
