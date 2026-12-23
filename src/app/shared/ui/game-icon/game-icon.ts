import { Component, computed, input } from '@angular/core';
import { GAME_ICON_PATHS, GameIconName } from './game-icon-art';

/** A game-icons.net icon in the text colour. The global `.icon` class sizes it, like the Material Symbols. */
@Component({
  selector: 'app-game-icon',
  template: `
    <svg viewBox="0 0 512 512" aria-hidden="true" focusable="false">
      <path [attr.d]="path()" fill="currentColor" />
    </svg>
  `,
  styles: `
    svg {
      display: block;
      width: 100%;
      height: 100%;
    }
  `,
  host: { class: 'icon' },
})
export class GameIcon {
  readonly name = input.required<GameIconName>();

  protected readonly path = computed(() => GAME_ICON_PATHS[this.name()]);
}
