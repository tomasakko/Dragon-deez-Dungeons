import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { newId } from '../../../shared/util/id';
import { BUILD_NAMES } from '../domain/questionnaire';
import {
  ABILITY_ROWS,
  ALL_LEVELS,
  FACTS,
  LISTS,
  LIST_KEYS,
  PROFICIENCIES,
  SKILL_ROWS,
  buildEdits,
  contentAt,
  finishedLevels,
} from '../domain/sheet/build-levels';
import type { BuildLevels, Column, FieldKey, ListKey } from '../domain/sheet/build-levels';
import { LevelPicker } from '../level-picker/level-picker';
import { BuildsStore } from '../state/builds.store';

/** Where the premade sheets are filled in. Only reachable while the app runs with `ng serve`. */
@Component({
  selector: 'app-builds-screen',
  imports: [LevelPicker, RouterLink],
  templateUrl: './builds-screen.html',
  styleUrl: './builds-screen.css',
})
export class BuildsScreen {
  private readonly store = inject(BuildsStore);

  protected readonly error = this.store.error;
  protected readonly builds = computed(() =>
    BUILD_NAMES.map((name) => ({
      name,
      finished: finishedLevels(this.store.builds()[name]).length,
    })),
  );
  protected readonly build = signal(BUILD_NAMES[0]);
  protected readonly level = signal(1);
  private readonly buildLevels = computed(() => this.store.builds()[this.build()] ?? {});
  protected readonly content = computed(() => contentAt(this.buildLevels(), this.level()));
  protected readonly finished = computed(() => !!this.buildLevels()[this.level()]?.finished);

  protected readonly levels = ALL_LEVELS;
  protected readonly facts = FACTS;
  protected readonly proficiencies = PROFICIENCIES;
  protected readonly skills = SKILL_ROWS;
  protected readonly abilities = ABILITY_ROWS;
  protected readonly lists: { key: ListKey; title: string; columns: readonly Column[] }[] =
    LIST_KEYS.map((key) => ({ key, ...LISTS[key] }));

  protected select(build: string): void {
    this.build.set(build);
    this.level.set(1);
  }

  protected setField(key: FieldKey, event: Event): void {
    this.edit((levels, level) => buildEdits.field(levels, level, key, value(event)));
  }

  protected setProficient(key: FieldKey, event: Event): void {
    const text = checked(event) ? 'yes' : '';
    this.edit((levels, level) => buildEdits.field(levels, level, key, text));
  }

  protected setFinished(event: Event): void {
    this.edit((levels, level) => buildEdits.finished(levels, level, checked(event)));
  }

  protected addItem(list: ListKey): void {
    this.edit((levels, level) => buildEdits.addItem(levels, level, list, newId()));
  }

  protected setItem(list: ListKey, id: string, key: string, event: Event): void {
    this.edit((levels, level) => buildEdits.itemValue(levels, level, list, id, key, value(event)));
  }

  protected removeItem(list: ListKey, id: string): void {
    this.edit((levels, level) => buildEdits.removeItem(levels, level, list, id));
  }

  protected download(): void {
    this.store.download();
  }

  private edit(edit: (levels: BuildLevels, level: number) => BuildLevels): void {
    this.store.update(this.build(), (levels) => edit(levels, this.level()));
  }
}

function value(event: Event): string {
  return (event.target as HTMLInputElement | HTMLTextAreaElement).value;
}

function checked(event: Event): boolean {
  return (event.target as HTMLInputElement).checked;
}
