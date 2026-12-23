import { computed, inject } from '@angular/core';
import type { SearchItem, SearchSource } from '../../../suite/search/search-item';
import { characterIcon, characterName, characterSummary } from '../domain/model';
import { CharactersStore } from '../state/characters.store';

/** Every character, so the search bar can open it. */
export function charactersSearch(): SearchSource {
  const store = inject(CharactersStore);
  void store.ensureRestored();
  return {
    items: computed(() =>
      store.characters().map((character): SearchItem => ({
        id: 'character:' + character.id,
        kind: 'entry',
        label: characterName(character),
        icon: characterIcon(character),
        context: characterSummary(character),
        route: '/characters/' + character.id,
        open: () => undefined,
      })),
    ),
  };
}
