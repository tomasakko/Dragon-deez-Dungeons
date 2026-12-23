import { Component, input } from '@angular/core';
import {
  ABILITY_ROWS,
  FACTS,
  LISTS,
  PROFICIENCIES,
  SKILL_ROWS,
} from '../domain/sheet/build-levels';
import type { FieldKey, ListKey } from '../domain/sheet/build-levels';
import type { CharacterSheet } from '../domain/sheet/sheet';

/**
 * A character sheet to read, in a deliberately plain layout: the final look isn't designed yet.
 * It shows everything as it was typed, so a new layout only changes this component's template and
 * styles.
 */
@Component({
  selector: 'app-sheet-view',
  templateUrl: './sheet-view.html',
  styleUrl: './sheet-view.css',
})
export class SheetView {
  readonly sheet = input.required<CharacterSheet>();

  protected readonly facts = FACTS;
  protected readonly proficiencies = PROFICIENCIES;
  protected readonly skills = SKILL_ROWS;
  protected readonly abilities = ABILITY_ROWS;
  protected readonly attackColumns = LISTS.attacks.columns;
  protected readonly textLists = (
    ['classFeatures', 'subclassFeatures', 'feats', 'spells'] as ListKey[]
  ).map((key) => ({ key, title: LISTS[key].title }));

  protected field(key: FieldKey): string {
    return this.sheet().content.fields[key] ?? '';
  }
}
