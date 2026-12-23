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
import { hasSheet } from '../domain/sheet/sheet';
import { LevelPicker } from '../level-picker/level-picker';
import { ProfileSummary } from '../profile-summary/profile-summary';
import { CharactersStore } from '../state/characters.store';

/** Asks one question at a time, then shows the character the answers lead to before saving it. */
@Component({
  selector: 'app-questionnaire',
  imports: [LevelPicker, ProfileSummary],
  templateUrl: './questionnaire.html',
  styleUrl: './questionnaire.css',
})
export class Questionnaire {
  private readonly store = inject(CharactersStore);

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
  protected readonly picksLevel = computed(() => hasSheet(this.result()?.build ?? ''));
  protected readonly level = signal(1);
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

  protected save(): void {
    const result = this.result();
    if (result) {
      this.created.emit(this.store.createFromQuestionnaire(result, this.level()));
    }
  }
}
