import { ABILITIES, MOVEMENTS } from '../../../shared/creatures/statblock';
import type { Ability, Movement, StatEntry, Statblock } from '../../../shared/creatures/statblock';
import type { Schema } from '../../../shared/storage/persisted-state';
import type { Character, CharactersState } from './model';
import type { Answer, QuestionnaireResult } from './questionnaire';
import { MAX_LEVEL } from './sheet/build-levels';

/**
 * Saved Characters data.
 * - Version 1: a list of NPC/enemy statblocks.
 * - Version 2: can also hold characters made with the questionnaire.
 * - Version 3: `CharactersState`; questionnaire characters have a level.
 */
export const CHARACTERS_SCHEMA: Schema<CharactersState> = {
  name: 'characters',
  version: 3,
  // Older characters are still valid as they are: version 2 only added a kind, and version 3 a level,
  // which `validateCharacter` starts at 1.
  migrate: (data) => data,
  validate: validateState,
};

function validateState(saved: unknown): CharactersState {
  const data = saved as { characters?: unknown } | null;
  if (!data || typeof data !== 'object' || !Array.isArray(data.characters)) {
    throw new Error('No characters in file');
  }
  const characters = data.characters
    .map(validateCharacter)
    .filter((c): c is Character => c !== null);
  if (new Set(characters.map((c) => c.id)).size !== characters.length) {
    throw new Error('Two characters have the same id');
  }
  return { characters };
}

/** Characters of a kind this version doesn't know are left out. */
function validateCharacter(saved: unknown): Character | null {
  const data = saved as Partial<
    Record<'id' | 'kind' | 'statblock' | 'baseCreature' | 'profile' | 'level', unknown>
  > | null;
  if (!data || typeof data !== 'object' || typeof data.id !== 'string' || !data.id) {
    throw new Error('Invalid character data');
  }
  if (data.kind === 'questionnaire') {
    return {
      id: data.id,
      kind: 'questionnaire',
      profile: validateProfile(data.profile),
      level: validateLevel(data.level),
    };
  }
  if (data.kind !== 'statblock') {
    return null;
  }
  return {
    id: data.id,
    kind: 'statblock',
    statblock: validateStatblock(data.statblock),
    ...(typeof data.baseCreature === 'string' ? { baseCreature: data.baseCreature } : {}),
  };
}

function validateLevel(saved: unknown): number {
  return Math.min(Math.max(Math.trunc(number(saved, 1)), 1), MAX_LEVEL);
}

function validateProfile(saved: unknown): QuestionnaireResult {
  const data = saved as Partial<Record<keyof QuestionnaireResult, unknown>> | null;
  if (!data || typeof data !== 'object' || typeof data.name !== 'string') {
    throw new Error('Invalid character');
  }
  return {
    name: data.name,
    gender: text(data.gender),
    species: text(data.species),
    lineage: text(data.lineage),
    age: text(data.age),
    alignment: text(data.alignment),
    background: text(data.background),
    build: text(data.build),
    answers: list(data.answers, (item: Partial<Record<keyof Answer, unknown>>) => ({
      question: text(item.question),
      answer: text(item.answer),
    })),
  };
}

export function validateStatblock(saved: unknown): Statblock {
  const data = saved as Partial<Record<keyof Statblock, unknown>> | null;
  if (!data || typeof data !== 'object' || typeof data.name !== 'string') {
    throw new Error('Invalid statblock');
  }
  const speed = (data.speed ?? {}) as Partial<Record<Movement, unknown>>;
  return {
    name: data.name,
    size: text(data.size),
    type: text(data.type),
    alignment: text(data.alignment),
    armorClass: number(data.armorClass, 0),
    armorNote: text(data.armorNote),
    hitPoints: number(data.hitPoints, 0),
    hitDice: text(data.hitDice),
    speed: Object.fromEntries(MOVEMENTS.map((m) => [m, text(speed[m])])) as Statblock['speed'],
    abilities: abilities(data.abilities, { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 }),
    skills: text(data.skills),
    senses: text(data.senses),
    languages: text(data.languages),
    traits: list(data.traits, entry),
    actions: list(data.actions, entry),
  };
}

function text(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback;
}

function number(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function abilities(value: unknown, fallback: Record<Ability, number>): Record<Ability, number> {
  const data = (value ?? {}) as Partial<Record<Ability, unknown>>;
  return Object.fromEntries(ABILITIES.map((a) => [a, number(data[a], fallback[a])])) as Record<
    Ability,
    number
  >;
}

function list<K extends string, T>(
  value: unknown,
  read: (item: Partial<Record<K, unknown>>) => T,
): T[] {
  return Array.isArray(value)
    ? value
        .filter((item): item is Partial<Record<K, unknown>> => !!item && typeof item === 'object')
        .map(read)
    : [];
}

function entry(item: Partial<Record<keyof StatEntry, unknown>>): StatEntry {
  return { name: text(item.name), description: text(item.description) };
}
