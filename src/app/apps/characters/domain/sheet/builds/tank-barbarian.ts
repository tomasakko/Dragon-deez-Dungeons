import { BARBARIAN } from '../classes/barbarian';
import type { Build } from '../rules';
import { WEAPONS } from '../weapons';

/** Stands in front with a shield, and resists nearly all damage while raging (Wild Heart's Bear). */
export const TANK_BARBARIAN: Build = {
  name: 'Tank Barbarian',
  rules: BARBARIAN,
  subclass: {
    name: 'Path of the Wild Heart',
    features: [
      {
        name: 'Animal Speaker',
        level: 3,
        text: 'You can cast Beast Sense and Speak with Animals, but only as Rituals. They use Wisdom.',
      },
      {
        name: 'Rage of the Wilds (Bear)',
        level: 3,
        text: 'Pick an animal each time you start a Rage. As a tank, pick the Bear: you resist every damage type except Force, Necrotic, Psychic and Radiant until the Rage ends.\nThe Eagle lets you Dash and Disengage together with a Bonus Action, starting with the one that starts your Rage. The Wolf gives your allies Advantage on attacks against enemies within 5 feet of you.',
      },
      {
        name: 'Aspect of the Wilds (Owl)',
        level: 6,
        text: 'Pick an animal, and change it after a Long Rest if you like. The Owl gives you Darkvision for 60 feet, or 60 feet more if you already have it. The Panther lets you climb, and the Salmon lets you swim, as fast as you walk.',
      },
      {
        name: 'Nature Speaker',
        level: 10,
        text: 'You can cast Commune with Nature, but only as a Ritual. It uses Wisdom.',
      },
      {
        name: 'Power of the Wilds (Lion)',
        level: 14,
        text: 'Pick a second animal each time you start a Rage. As a tank, pick the Lion: enemies within 5 feet of you have Disadvantage on attacks against anyone but you, or another Barbarian who picked the Lion.\nThe Falcon lets you fly as fast as you walk while you wear no armor. The Ram lets your melee hits knock a Large or smaller creature Prone.',
      },
    ],
  },
  // 27 points, with the point cost method.
  abilities: { str: 15, dex: 14, con: 15, int: 8, wis: 10, cha: 8 },
  abilityPriority: ['str', 'con', 'dex', 'wis', 'cha', 'int'],
  skillPriority: [
    'Athletics',
    'Perception',
    'Intimidation',
    'Survival',
    'Insight',
    'Stealth',
    'Acrobatics',
    'Nature',
    'Animal Handling',
    'Medicine',
    'Persuasion',
  ],
  originFeats: ['Tough', 'Alert'],
  feats: [
    {
      level: 4,
      name: 'Sentinel',
      text: "When a creature within 5 feet of you Disengages, or hits someone other than you, you can make an Opportunity Attack against it. A creature you hit with an Opportunity Attack can't move for the rest of the turn.",
      points: 1,
      abilities: ['str', 'dex'],
      max: 20,
    },
    ...[8, 12, 16].map((level) => ({
      level,
      name: 'Ability Score Improvement',
      text: '',
      points: 2,
      max: 20,
    })),
    {
      level: 19,
      name: 'Boon of Fortitude',
      text: 'Your Hit Point maximum is 40 higher. Once per turn when you regain Hit Points, you regain extra Hit Points equal to your Constitution modifier.',
      points: 1,
      max: 30,
      hitPoints: 40,
    },
  ],
  magicInitiate: {
    Cleric: { cantrips: 'Guidance and Spare the Dying', spell: 'Cure Wounds' },
    Druid: { cantrips: 'Guidance and Mending', spell: 'Longstrider' },
    Wizard: { cantrips: 'Light and Mending', spell: 'False Life' },
  },
  // Unarmored Defense plus a Shield.
  armorClass: (modifiers) => 10 + modifiers.dex + modifiers.con + 2,
  armorNote: 'Unarmored Defense, Shield',
  // A new one whenever Weapon Mastery covers one more kind of weapon.
  weapons: [
    { weapon: WEAPONS.longsword, level: 1 },
    { weapon: WEAPONS.handaxe, level: 1 },
    { weapon: WEAPONS.battleaxe, level: 4 },
    { weapon: WEAPONS.warhammer, level: 10 },
  ],
  // Bought with the 75 GP of the Barbarian's starting equipment option B.
  gear: ['Shield', 'Longsword', '4 Handaxes', "Explorer's Pack"],
  gold: 20,
  languages: ['Common', 'Dwarvish', 'Orc'],
};
