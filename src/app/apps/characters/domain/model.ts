import type { Statblock } from '../../../shared/creatures/statblock';
import type { GameIconName } from '../../../shared/ui/game-icon/game-icon-art';
import type { QuestionnaireResult } from './questionnaire';

/**
 * A character made in the Characters app, kept apart from any battlemap.
 * `kind` tells an NPC/enemy statblock from a player character made with the questionnaire.
 */
export type Character = StatblockCharacter | QuestionnaireCharacter;

export interface StatblockCharacter {
  id: string;
  kind: 'statblock';
  statblock: Statblock;
  /** Bestiary creature it was started from, if any; shown as a hint and used to reset it. */
  baseCreature?: string;
}

export interface QuestionnaireCharacter {
  id: string;
  kind: 'questionnaire';
  profile: QuestionnaireResult;
  /** Character level, 1 to 20: which sheet to show. */
  level: number;
}

/** Everything the Characters app saves. */
export interface CharactersState {
  characters: Character[];
}

export const EMPTY_CHARACTERS: CharactersState = { characters: [] };

export function characterName(character: Character): string {
  const { name } = character.kind === 'statblock' ? character.statblock : character.profile;
  return name.trim() || 'Unnamed character';
}

/** Short grey text under the name in the list, e.g. "Medium humanoid" or "Elf, Thief Rogue". */
export function characterSummary(character: Character): string {
  if (character.kind === 'questionnaire') {
    return `${character.profile.species}, ${character.profile.build}`;
  }
  const { size, type } = character.statblock;
  return [size, type].filter((part) => part.trim()).join(' ') || 'Statblock';
}

/** Icon for a character in lists and search results. */
export function characterIcon(character: Character): GameIconName {
  return character.kind === 'statblock' ? 'dread-skull' : 'character';
}
