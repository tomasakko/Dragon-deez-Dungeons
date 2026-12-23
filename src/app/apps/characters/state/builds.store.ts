import { Service, computed, isDevMode, signal } from '@angular/core';
import { PersistedState, fromSaved, toEnvelope } from '../../../shared/storage/persisted-state';
import type { BuildLevels, Builds } from '../domain/sheet/build-levels';
import { BUILDS_SCHEMA } from '../domain/sheet/builds-schema';

const BUILDS_FILE = 'assets/characters/builds.json';

/**
 * The premade sheets. Everyone gets the ones in the app's own file. When the app runs on the
 * developer's computer (`ng serve`), builds can also be filled in: those are kept in the browser and
 * go before the ones in the file, until a download of them has replaced that file.
 */
@Service()
export class BuildsStore {
  readonly canEdit = isDevMode();

  private readonly persisted = PersistedState.browser(
    BUILDS_SCHEMA,
    'dnd-character-builds',
    'dnd-character-builds',
  );
  private readonly inApp = signal<Builds>({});
  private readonly edited = signal<Builds>({});
  private loadPromise?: Promise<void>;

  readonly builds = computed<Builds>(() => ({ ...this.inApp(), ...this.edited() }));
  readonly error = signal<string | null>(null);

  ensureLoaded(): Promise<void> {
    this.loadPromise ??= this.load();
    return this.loadPromise;
  }

  update(build: string, edit: (levels: BuildLevels) => BuildLevels): void {
    this.edited.update((edited) => ({ ...edited, [build]: edit(this.builds()[build] ?? {}) }));
    this.persisted.saveSoon(
      () => this.edited(),
      300,
      (error) => {
        if (error) {
          console.error('Could not save builds', error);
        }
        this.error.set(
          error
            ? 'Your builds could not be saved. Download them before you leave this page.'
            : null,
        );
      },
    );
  }

  /** Every build, in the format of the app's own file. */
  download(): void {
    const text = JSON.stringify(toEnvelope(BUILDS_SCHEMA, this.builds()), null, 2);
    const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'builds.json';
    link.click();
    URL.revokeObjectURL(url);
  }

  private async load(): Promise<void> {
    if (typeof window === 'undefined') {
      return;
    }
    try {
      const response = await fetch(BUILDS_FILE);
      if (!response.ok) {
        throw new Error(`Builds request failed with status ${response.status}`);
      }
      this.inApp.set(fromSaved(BUILDS_SCHEMA, await response.json()));
    } catch (error) {
      console.error('Could not load the premade sheets', error);
      this.error.set('The premade sheets could not be loaded.');
    }
    if (!this.canEdit) {
      return;
    }
    window.addEventListener('pagehide', () => void this.persisted.flush());
    try {
      const saved = (await this.persisted.load()) ?? {};
      // Builds that made it into the app's file unchanged follow that file from now on.
      this.edited.set(
        Object.fromEntries(
          Object.entries(saved).filter(
            ([name, levels]) => JSON.stringify(levels) !== JSON.stringify(this.inApp()[name]),
          ),
        ),
      );
    } catch (error) {
      console.error('Could not restore builds', error);
      this.error.set('The builds you filled in could not be restored.');
    }
  }
}
