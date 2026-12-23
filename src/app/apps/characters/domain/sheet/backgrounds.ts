import type { Ability } from '../../../../shared/creatures/statblock';
import type { Skill, SpellList } from './rules';

export interface Background {
  /** One goes up by 2 and another by 1. */
  abilities: readonly [Ability, Ability, Ability];
  /** An Origin feat, or the spell list of Magic Initiate. */
  feat: string | { magicInitiate: SpellList };
  skills: readonly [Skill, Skill];
  tool: string;
  gear: readonly string[];
  gold: number;
}

export const BACKGROUNDS: Record<string, Background> = {
  Acolyte: {
    abilities: ['int', 'wis', 'cha'],
    feat: { magicInitiate: 'Cleric' },
    skills: ['Insight', 'Religion'],
    tool: "Calligrapher's Supplies",
    gear: [
      "Calligrapher's Supplies",
      'Book (prayers)',
      'Holy Symbol',
      'Parchment (10 sheets)',
      'Robe',
    ],
    gold: 8,
  },
  Artisan: {
    abilities: ['str', 'dex', 'int'],
    feat: 'Crafter',
    skills: ['Investigation', 'Persuasion'],
    tool: "Smith's Tools",
    gear: ["Smith's Tools", '2 Pouches', "Traveler's Clothes"],
    gold: 32,
  },
  Charlatan: {
    abilities: ['dex', 'con', 'cha'],
    feat: 'Skilled',
    skills: ['Deception', 'Sleight of Hand'],
    tool: 'Forgery Kit',
    gear: ['Forgery Kit', 'Costume', 'Fine Clothes'],
    gold: 15,
  },
  Criminal: {
    abilities: ['dex', 'con', 'int'],
    feat: 'Alert',
    skills: ['Sleight of Hand', 'Stealth'],
    tool: "Thieves' Tools",
    gear: ['2 Daggers', "Thieves' Tools", 'Crowbar', '2 Pouches', "Traveler's Clothes"],
    gold: 16,
  },
  Entertainer: {
    abilities: ['str', 'dex', 'cha'],
    feat: 'Musician',
    skills: ['Acrobatics', 'Performance'],
    tool: 'Horn',
    gear: ['Horn', '2 Costumes', 'Mirror', 'Perfume', "Traveler's Clothes"],
    gold: 11,
  },
  Farmer: {
    abilities: ['str', 'con', 'wis'],
    feat: 'Tough',
    skills: ['Animal Handling', 'Nature'],
    tool: "Carpenter's Tools",
    gear: [
      'Sickle',
      "Carpenter's Tools",
      "Healer's Kit",
      'Iron Pot',
      'Shovel',
      "Traveler's Clothes",
    ],
    gold: 30,
  },
  Guard: {
    abilities: ['str', 'int', 'wis'],
    feat: 'Alert',
    skills: ['Athletics', 'Perception'],
    tool: 'Dice Set',
    gear: [
      'Spear',
      'Light Crossbow',
      '20 Bolts',
      'Dice Set',
      'Hooded Lantern',
      'Manacles',
      'Quiver',
      "Traveler's Clothes",
    ],
    gold: 12,
  },
  Guide: {
    abilities: ['dex', 'con', 'wis'],
    feat: { magicInitiate: 'Druid' },
    skills: ['Stealth', 'Survival'],
    tool: "Cartographer's Tools",
    gear: [
      'Shortbow',
      '20 Arrows',
      "Cartographer's Tools",
      'Bedroll',
      'Quiver',
      'Tent',
      "Traveler's Clothes",
    ],
    gold: 3,
  },
  Hermit: {
    abilities: ['con', 'wis', 'cha'],
    feat: 'Healer',
    skills: ['Medicine', 'Religion'],
    tool: 'Herbalism Kit',
    gear: [
      'Quarterstaff',
      'Herbalism Kit',
      'Bedroll',
      'Book (philosophy)',
      'Lamp',
      '3 flasks of Oil',
      "Traveler's Clothes",
    ],
    gold: 16,
  },
  Merchant: {
    abilities: ['con', 'int', 'cha'],
    feat: 'Lucky',
    skills: ['Animal Handling', 'Persuasion'],
    tool: "Navigator's Tools",
    gear: ["Navigator's Tools", '2 Pouches', "Traveler's Clothes"],
    gold: 22,
  },
  Noble: {
    abilities: ['str', 'int', 'cha'],
    feat: 'Skilled',
    skills: ['History', 'Persuasion'],
    tool: 'Dice Set',
    gear: ['Dice Set', 'Fine Clothes', 'Perfume'],
    gold: 29,
  },
  Sage: {
    abilities: ['con', 'int', 'wis'],
    feat: { magicInitiate: 'Wizard' },
    skills: ['Arcana', 'History'],
    tool: "Calligrapher's Supplies",
    gear: [
      'Quarterstaff',
      "Calligrapher's Supplies",
      'Book (history)',
      'Parchment (8 sheets)',
      'Robe',
    ],
    gold: 8,
  },
  Sailor: {
    abilities: ['str', 'dex', 'wis'],
    feat: 'Tavern Brawler',
    skills: ['Acrobatics', 'Perception'],
    tool: "Navigator's Tools",
    gear: ['Dagger', "Navigator's Tools", 'Rope', "Traveler's Clothes"],
    gold: 20,
  },
  Scribe: {
    abilities: ['dex', 'int', 'wis'],
    feat: 'Skilled',
    skills: ['Investigation', 'Perception'],
    tool: "Calligrapher's Supplies",
    gear: [
      "Calligrapher's Supplies",
      'Fine Clothes',
      'Lamp',
      '3 flasks of Oil',
      'Parchment (12 sheets)',
    ],
    gold: 23,
  },
  Soldier: {
    abilities: ['str', 'dex', 'con'],
    feat: 'Savage Attacker',
    skills: ['Athletics', 'Intimidation'],
    tool: 'Dice Set',
    gear: [
      'Spear',
      'Shortbow',
      '20 Arrows',
      'Dice Set',
      "Healer's Kit",
      'Quiver',
      "Traveler's Clothes",
    ],
    gold: 14,
  },
  Wayfarer: {
    abilities: ['dex', 'wis', 'cha'],
    feat: 'Lucky',
    skills: ['Insight', 'Stealth'],
    tool: "Thieves' Tools",
    gear: ['2 Daggers', "Thieves' Tools", 'Dice Set', 'Bedroll', '2 Pouches', "Traveler's Clothes"],
    gold: 16,
  },
};
