import {
  Component,
  ElementRef,
  afterRenderEffect,
  computed,
  inject,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { followAnswers } from '../domain/questionnaire';
import { finishedLevels, levelToShow } from '../domain/sheet/build-levels';
import { LevelPicker } from '../level-picker/level-picker';
import { ProfileSummary } from '../profile-summary/profile-summary';
import { BuildsStore } from '../state/builds.store';
import { CharactersStore } from '../state/characters.store';
import { GameIcon } from '../../../shared/ui/game-icon/game-icon';

/** Asks one question at a time, then shows the character the answers lead to before saving it. */
@Component({
  selector: 'app-questionnaire',
  imports: [GameIcon, LevelPicker, ProfileSummary],
  templateUrl: './questionnaire.html',
  styleUrl: './questionnaire.css',
})
export class Questionnaire {
  private readonly store = inject(CharactersStore);
  private readonly builds = inject(BuildsStore);

  /** The new character's id. */
  readonly created = output<string>();
  /** Back from the first question. */
  readonly closed = output<void>();

  private readonly given = signal<readonly string[]>([]);
  private readonly next = computed(() => followAnswers(this.given()));
  protected readonly step = computed(() => {
    const next = this.next();
    return 'step' in next ? next.step : null;
  });
  protected readonly result = computed(() => {
    const next = this.next();
    return 'result' in next ? next.result : null;
  });
  /** The levels that have a finished sheet for the build the answers lead to. */
  protected readonly levels = computed(() =>
    finishedLevels(this.builds.builds()[this.result()?.build ?? '']),
  );
  private readonly pickedLevel = signal(1);
  protected readonly level = computed(() => levelToShow(this.levels(), this.pickedLevel()) ?? 1);
  protected readonly typed = signal('');

  private readonly focusTarget = viewChild<ElementRef<HTMLElement>>('focusTarget');

  constructor() {
    // Each question replaces the button that was just pressed, so keyboard focus moves along with it.
    afterRenderEffect(() => {
      this.next();
      this.focusTarget()?.nativeElement.focus();
    });
  }

  protected value(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  protected answer(text: string): void {
    this.given.update((given) => [...given, text]);
    this.typed.set('');
  }

  protected answerTyped(): void {
    const text = this.typed().trim();
    if (text) {
      this.answer(text);
    }
  }

  protected back(): void {
    const last = this.given().at(-1);
    if (last === undefined) {
      this.closed.emit();
      return;
    }
    this.given.update((given) => given.slice(0, -1));
    this.typed.set(this.step()?.question.input ? last : '');
  }

  protected pickLevel(level: number): void {
    this.pickedLevel.set(level);
  }

  protected save(): void {
    const result = this.result();
    if (result) {
      this.created.emit(this.store.createFromQuestionnaire(result, this.level()));
    }
  }
}
