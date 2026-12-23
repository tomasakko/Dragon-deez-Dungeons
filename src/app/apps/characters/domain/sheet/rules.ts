import type { Ability } from '../../../../shared/creatures/statblock';

/**
 * The building blocks of a character sheet, for the 2024 rules.
 *
 * Text from the free rules (SRD 5.2.1, CC BY 4.0) is used in full and credited in the Help dialog.
 * Everything that is only in the Player's Handbook is summarised in our own words: don't paste
 * text from the book here.
 */

export const SKILLS = {
  Acrobatics: 'dex',
  'Animal Handling': 'wis',
  Arcana: 'int',
  Athletics: 'str',
  Deception: 'cha',
  History: 'int',
  Insight: 'wis',
  Intimidation: 'cha',
  Investigation: 'int',
  Medicine: 'wis',
  Nature: 'int',
  Perception: 'wis',
  Performance: 'cha',
  Persuasion: 'cha',
  Religion: 'int',
  'Sleight of Hand': 'dex',
  Stealth: 'dex',
  Survival: 'wis',
} as const satisfies Record<string, Ability>;
export type Skill = keyof typeof SKILLS;

export const ABILITY_NAMES: Record<Ability, string> = {
  str: 'Strength',
  dex: 'Dexterity',
  con: 'Constitution',
  int: 'Intelligence',
  wis: 'Wisdom',
  cha: 'Charisma',
};

export const MAX_LEVEL = 20;

/** A feature, trait or feat, gained at a character level. */
export interface Feature {
  name: string;
  level: number;
  text: string;
}

/** What a class gives every character of that class. */
export interface ClassRules {
  name: string;
  hitDie: number;
  saves: readonly Ability[];
  /** The skills to choose from, and how many are chosen at which level. */
  skillOptions: readonly Skill[];
  skillChoices: readonly { level: number; count: number }[];
  armor: string;
  weapons: string;
  features: readonly Feature[];
  /** The columns of the class table, e.g. how many Rages. */
  resources(level: number): { label: string; value: string }[];
  /** Extra damage shown with every attack. */
  attackNote(level: number): string;
  speedBonus(level: number): number;
  /** Ability scores a class feature raises, e.g. Primal Champion. */
  abilityBonus?: { level: number; abilities: readonly Ability[]; amount: number; max: number };
}

/** The feat a build takes when its class gives one. */
export interface FeatChoice {
  level: number;
  name: string;
  text: string;
  /** Points to spend on the build's most important abilities. */
  points: number;
  /** The abilities the points can go to; any when left out. */
  abilities?: readonly Ability[];
  max: number;
  hitPoints?: number;
}

export interface Weapon {
  name: string;
  damage: string;
  damageType: string;
  properties: string;
  mastery: Mastery;
}

export type Mastery = 'Push' | 'Sap' | 'Topple' | 'Vex';

export type SpellList = 'Cleric' | 'Druid' | 'Wizard';

/** One premade way to play a class, from level 1 to 20. */
export interface Build {
  /** As the questionnaire names it. */
  name: string;
  rules: ClassRules;
  subclass: { name: string; features: readonly Feature[] };
  /** Before the background's increases. */
  abilities: Record<Ability, number>;
  /** Most important first: decides where every ability score increase goes. */
  abilityPriority: readonly Ability[];
  /** Most wanted first. Has enough skills for every species and background. */
  skillPriority: readonly Skill[];
  /** For species that give an Origin feat, most wanted first. */
  originFeats: readonly string[];
  feats: readonly FeatChoice[];
  /** Spells for the Magic Initiate feat some backgrounds give. */
  magicInitiate: Record<SpellList, { cantrips: string; spell: string }>;
  armorClass(modifiers: Record<Ability, number>): number;
  armorNote: string;
  weapons: readonly { weapon: Weapon; level: number }[];
  gear: readonly string[];
  gold: number;
  languages: readonly string[];
}
