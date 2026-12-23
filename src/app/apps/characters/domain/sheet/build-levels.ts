import { ABILITIES } from '../../../../shared/creatures/statblock';
import type { Ability } from '../../../../shared/creatures/statblock';

/**
 * The premade sheets of the class builds, filled in by hand. Everything is text and is shown exactly
 * as typed: the app calculates nothing.
 *
 * A level only stores what differs from the level before it, so what is typed at level 1 carries on
 * to the levels after it until one of them changes it.
 */

export const MAX_LEVEL = 20;
export const ALL_LEVELS: readonly number[] = Array.from({ length: MAX_LEVEL }, (_, i) => i + 1);

const SKILLS = [
  'Acrobatics',
  'Animal Handling',
  'Arcana',
  'Athletics',
  'Deception',
  'History',
  'Insight',
  'Intimidation',
  'Investigation',
  'Medicine',
  'Nature',
  'Perception',
  'Performance',
  'Persuasion',
  'Religion',
  'Sleight of Hand',
  'Stealth',
  'Survival',
] as const;
type Skill = (typeof SKILLS)[number];

const ABILITY_NAMES: Record<Ability, string> = {
  str: 'Strength',
  dex: 'Dexterity',
  con: 'Constitution',
  int: 'Intelligence',
  wis: 'Wisdom',
  cha: 'Charisma',
};

/** The single values at the top of a sheet. */
export const FACTS = [
  { key: 'armorClass', label: 'Armor Class' },
  { key: 'hitPoints', label: 'Hit Points' },
  { key: 'hitDice', label: 'Hit Dice' },
  { key: 'speed', label: 'Speed' },
  { key: 'initiative', label: 'Initiative' },
  { key: 'proficiencyBonus', label: 'Proficiency Bonus' },
  { key: 'passivePerception', label: 'Passive Perception' },
] as const;

export const PROFICIENCIES = [
  { key: 'armor', label: 'Armor' },
  { key: 'weapons', label: 'Weapons' },
  { key: 'tools', label: 'Tools' },
  { key: 'languages', label: 'Languages' },
] as const;

export type FieldKey =
  | 'subclass'
  | 'equipment'
  | (typeof FACTS)[number]['key']
  | (typeof PROFICIENCIES)[number]['key']
  | `${Ability}.${'score' | 'modifier' | 'save' | 'proficient'}`
  | `${Skill}.${'bonus' | 'proficient'}`;

/** The abilities and skills with the keys of their fields, in sheet order. */
export const ABILITY_ROWS = ABILITIES.map((a) => ({
  name: ABILITY_NAMES[a],
  score: `${a}.score` as const,
  modifier: `${a}.modifier` as const,
  save: `${a}.save` as const,
  proficient: `${a}.proficient` as const,
}));
export const SKILL_ROWS = SKILLS.map((s) => ({
  name: s,
  bonus: `${s}.bonus` as const,
  proficient: `${s}.proficient` as const,
}));

const FIELD_KEYS: readonly FieldKey[] = [
  'subclass',
  ...FACTS.map((f) => f.key),
  ...ABILITY_ROWS.flatMap((row) => [row.score, row.modifier, row.save, row.proficient]),
  ...SKILL_ROWS.flatMap((row) => [row.bonus, row.proficient]),
  ...PROFICIENCIES.map((p) => p.key),
  'equipment',
];

/** The lists on a sheet, and what each line in them has. The last three are paragraphs of text. */
export const LISTS = {
  resources: {
    title: 'Class resources',
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'value', label: 'Value' },
    ],
  },
  attacks: {
    title: 'Attacks',
    columns: [
      { key: 'name', label: 'Weapon' },
      { key: 'toHit', label: 'To hit' },
      { key: 'damage', label: 'Damage' },
      { key: 'properties', label: 'Properties' },
      { key: 'mastery', label: 'Mastery' },
    ],
  },
  classFeatures: { title: 'Class features', columns: textColumns() },
  subclassFeatures: { title: 'Subclass features', columns: textColumns() },
  feats: { title: 'Feats', columns: textColumns() },
  spells: { title: 'Spells', columns: textColumns() },
} as const satisfies Record<string, { title: string; columns: Column[] }>;
export type ListKey = keyof typeof LISTS;
export const LIST_KEYS = Object.keys(LISTS) as ListKey[];

export interface Column {
  key: string;
  label: string;
  /** Typed in a large box, for longer text. */
  long?: boolean;
}

function textColumns(): Column[] {
  return [
    { key: 'name', label: 'Name' },
    { key: 'text', label: 'Text', long: true },
  ];
}

/** One line of a list, e.g. an attack. */
export interface Item {
  id: string;
  values: Record<string, string>;
}

/** What one level changes compared to the level before it. */
export interface LevelChanges {
  /** Players can only pick finished levels. */
  finished: boolean;
  fields: Partial<Record<FieldKey, string>>;
  /** New lines, and changed lines from an earlier level. */
  items: Partial<Record<ListKey, Item[]>>;
  /** Ids of lines from an earlier level that stop here. */
  removed: string[];
}

export type BuildLevels = Partial<Record<number, LevelChanges>>;
/** By build name, as the questionnaire names it. */
export type Builds = Partial<Record<string, BuildLevels>>;

/** A complete sheet at one level. */
export interface SheetContent {
  fields: Partial<Record<FieldKey, string>>;
  items: Record<ListKey, Item[]>;
}

/** The sheet at a level: every level up to and including it, on top of each other. */
export function contentAt(levels: BuildLevels, level: number): SheetContent {
  const content: SheetContent = {
    fields: {},
    items: {
      resources: [],
      attacks: [],
      classFeatures: [],
      subclassFeatures: [],
      feats: [],
      spells: [],
    },
  };
  for (const changes of ALL_LEVELS.slice(0, level).map((l) => levels[l])) {
    if (!changes) {
      continue;
    }
    Object.assign(content.fields, changes.fields);
    for (const list of LIST_KEYS) {
      const changed = new Map(changes.items[list]?.map((item) => [item.id, item]));
      const kept = content.items[list]
        .filter((item) => !changes.removed.includes(item.id))
        .map((item) => {
          const next = changed.get(item.id) ?? item;
          changed.delete(item.id);
          return next;
        });
      content.items[list] = [...kept, ...changed.values()];
    }
  }
  return content;
}

export function finishedLevels(levels: BuildLevels | undefined): number[] {
  return ALL_LEVELS.filter((level) => levels?.[level]?.finished);
}

/** The finished level to show for a character: its own, else the closest one below, else the first. */
export function levelToShow(finished: readonly number[], level: number): number | null {
  return finished.filter((l) => l <= level).at(-1) ?? finished[0] ?? null;
}

/** Pure edits of one level of a build. */
export const buildEdits = {
  finished: (levels: BuildLevels, level: number, finished: boolean): BuildLevels =>
    change(levels, level, (changes) => ({ ...changes, finished })),

  field: (levels: BuildLevels, level: number, key: FieldKey, value: string): BuildLevels =>
    change(levels, level, (changes) => {
      const { [key]: _, ...fields } = changes.fields;
      const inherited = contentAt(levels, level - 1).fields[key] ?? '';
      return {
        ...changes,
        fields: value === inherited ? fields : { ...fields, [key]: value },
      };
    }),

  addItem: (levels: BuildLevels, level: number, list: ListKey, id: string): BuildLevels =>
    change(levels, level, (changes) => ({
      ...changes,
      items: { ...changes.items, [list]: [...(changes.items[list] ?? []), { id, values: {} }] },
    })),

  itemValue: (
    levels: BuildLevels,
    level: number,
    list: ListKey,
    id: string,
    key: string,
    value: string,
  ): BuildLevels =>
    change(levels, level, (changes) => {
      const current = contentAt(levels, level).items[list].find((item) => item.id === id);
      const inherited = contentAt(levels, level - 1).items[list].find((item) => item.id === id);
      const next: Item = { id, values: { ...current?.values, [key]: value } };
      const stored = changes.items[list] ?? [];
      const same = !!inherited && sameValues(inherited.values, next.values);
      return {
        ...changes,
        items: {
          ...changes.items,
          [list]: same
            ? stored.filter((item) => item.id !== id)
            : stored.some((item) => item.id === id)
              ? stored.map((item) => (item.id === id ? next : item))
              : [...stored, next],
        },
      };
    }),

  /** Takes a line off this level and every later one. Earlier levels keep it. */
  removeItem: (levels: BuildLevels, level: number, list: ListKey, id: string): BuildLevels => {
    const inherited = contentAt(levels, level - 1).items[list].some((item) => item.id === id);
    let next = levels;
    for (const later of ALL_LEVELS.slice(level - 1)) {
      if (next[later]) {
        next = change(next, later, (changes) => ({
          ...changes,
          items: {
            ...changes.items,
            [list]: (changes.items[list] ?? []).filter((item) => item.id !== id),
          },
          removed: changes.removed.filter((removed) => removed !== id),
        }));
      }
    }
    return inherited
      ? change(next, level, (changes) => ({ ...changes, removed: [...changes.removed, id] }))
      : next;
  },
};

function change(
  levels: BuildLevels,
  level: number,
  update: (changes: LevelChanges) => LevelChanges,
): BuildLevels {
  const current = levels[level] ?? { finished: false, fields: {}, items: {}, removed: [] };
  return { ...levels, [level]: update(current) };
}

function sameValues(a: Record<string, string>, b: Record<string, string>): boolean {
  return [...new Set([...Object.keys(a), ...Object.keys(b)])].every(
    (key) => (a[key] ?? '') === (b[key] ?? ''),
  );
}

export function isFieldKey(key: string): key is FieldKey {
  return (FIELD_KEYS as readonly string[]).includes(key);
}
