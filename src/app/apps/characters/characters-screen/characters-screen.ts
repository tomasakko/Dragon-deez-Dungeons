import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { Character, characterIcon, characterName, characterSummary } from '../domain/model';
import { finishedLevels, levelToShow } from '../domain/sheet/build-levels';
import { characterSheet } from '../domain/sheet/sheet';
import { LevelPicker } from '../level-picker/level-picker';
import { NewCharacter } from '../new-character/new-character';
import { ProfileSummary } from '../profile-summary/profile-summary';
import { SheetView } from '../sheet-view/sheet-view';
import { StatblockPanel } from '../statblock-panel/statblock-panel';
import { BuildsStore } from '../state/builds.store';
import { CharactersStore } from '../state/characters.store';
import { ConfirmService } from '@tomasakko/suite-ui-angular';
import { GameIcon } from '../../../shared/ui/game-icon/game-icon';

/** The Characters app: every character on the left, the selected one (or a new one) on the right. */
@Component({
  selector: 'app-characters-screen',
  imports: [GameIcon, LevelPicker, NewCharacter, ProfileSummary, RouterLink, SheetView, StatblockPanel],
  templateUrl: './characters-screen.html',
  styleUrl: './characters-screen.css',
})
export class CharactersScreen {
  private readonly store = inject(CharactersStore);
  private readonly builds = inject(BuildsStore);
  private readonly router = inject(Router);
  private readonly confirm = inject(ConfirmService);

  private readonly selectedId = toSignal(
    inject(ActivatedRoute).paramMap.pipe(map((p) => p.get('id'))),
    {
      initialValue: null,
    },
  );
  protected readonly selected = computed(() => this.store.find(this.selectedId()) ?? null);
  protected readonly canFillInBuilds = this.builds.canEdit;
  /** The levels of the selected character's build that have a finished sheet. */
  protected readonly levels = computed(() => {
    const character = this.selected();
    return character?.kind === 'questionnaire'
      ? finishedLevels(this.builds.builds()[character.profile.build])
      : [];
  });
  /** Null for statblocks, and for class builds without a finished level. */
  protected readonly sheet = computed(() => {
    const character = this.selected();
    if (character?.kind !== 'questionnaire') {
      return null;
    }
    const level = levelToShow(this.levels(), character.level);
    const build = this.builds.builds()[character.profile.build];
    return build && level ? characterSheet(character.profile, build, level) : null;
  });
  /** A link to a character that no longer exists (deleted, or another project loaded). */
  protected readonly missing = computed(() => !!this.selectedId() && !this.selected());
  /** The statblock that was just made opens in edit mode. */
  protected readonly justCreated = signal<string | null>(null);
  protected readonly persistenceError = this.store.persistenceError;

  protected readonly query = signal('');
  protected readonly total = computed(() => this.store.characters().length);
  protected readonly list = computed(() => {
    const q = this.query().trim().toLowerCase();
    return this.store.characters().filter((c) => !q || characterName(c).toLowerCase().includes(q));
  });

  protected readonly name = characterName;
  protected readonly summary = characterSummary;
  protected readonly icon = characterIcon;

  protected select(character: Character): void {
    this.justCreated.set(null);
    void this.router.navigate(['/characters', character.id]);
  }

  protected startNew(): void {
    this.justCreated.set(null);
    void this.router.navigate(['/characters']);
  }

  protected created(id: string): void {
    this.query.set('');
    void this.router.navigate(['/characters', id]).then(() => this.justCreated.set(id));
  }

  protected setLevel(character: Character, level: number): void {
    this.store.setLevel(character.id, level);
  }

  protected duplicate(character: Character): void {
    const id = this.store.duplicate(character.id);
    if (id) {
      this.select({ ...character, id });
    }
  }

  protected async remove(character: Character): Promise<void> {
    if (
      await this.confirm.ask(`Delete ${characterName(character)}? This can't be undone.`, 'Delete')
    ) {
      this.store.remove(character.id);
      void this.router.navigate(['/characters']);
    }
  }

  protected setQuery(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }
}
