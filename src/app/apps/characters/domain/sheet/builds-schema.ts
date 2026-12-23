import type { Schema } from '../../../../shared/storage/persisted-state';
import { ALL_LEVELS, LIST_KEYS, isFieldKey } from './build-levels';
import type { BuildLevels, Builds, Item, LevelChanges } from './build-levels';

/**
 * The filled-in sheets, both in the browser and in the downloaded file.
 * - Version 1: `Builds`.
 */
export const BUILDS_SCHEMA: Schema<Builds> = {
  name: 'character-builds',
  version: 1,
  // Nothing was saved before version 1.
  migrate: (data) => data,
  validate: (saved) => {
    if (!isRecord(saved)) {
      throw new Error('No builds in file');
    }
    return Object.fromEntries(
      Object.entries(saved).map(([name, levels]) => [name, validateLevels(levels)]),
    );
  },
};

function validateLevels(saved: unknown): BuildLevels {
  if (!isRecord(saved)) {
    throw new Error('Invalid build');
  }
  return Object.fromEntries(
    ALL_LEVELS.filter((level) => isRecord(saved[level])).map((level) => [
      level,
      validateChanges(saved[level] as Record<string, unknown>),
    ]),
  );
}

function validateChanges(saved: Record<string, unknown>): LevelChanges {
  const items = isRecord(saved['items']) ? saved['items'] : {};
  return {
    finished: saved['finished'] === true,
    fields: Object.fromEntries(
      Object.entries(texts(saved['fields'])).filter(([k]) => isFieldKey(k)),
    ),
    items: Object.fromEntries(
      LIST_KEYS.filter((list) => Array.isArray(items[list])).map((list) => [
        list,
        (items[list] as unknown[])
          .filter(isItem)
          .map((i) => ({ id: i.id, values: texts(i.values) })),
      ]),
    ),
    removed: Array.isArray(saved['removed'])
      ? saved['removed'].filter((id): id is string => typeof id === 'string')
      : [],
  };
}

function isItem(value: unknown): value is Item {
  return isRecord(value) && typeof value['id'] === 'string';
}

/** The text values of an object; anything else in it is left out. */
function texts(value: unknown): Record<string, string> {
  return Object.fromEntries(
    Object.entries(isRecord(value) ? value : {}).filter(
      (entry): entry is [string, string] => typeof entry[1] === 'string',
    ),
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}
