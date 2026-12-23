import type { Mastery, Weapon } from './rules';

export const WEAPONS = {
  battleaxe: {
    name: 'Battleaxe',
    damage: '1d8',
    damageType: 'Slashing',
    properties: 'Versatile (1d10)',
    mastery: 'Topple',
  },
  handaxe: {
    name: 'Handaxe',
    damage: '1d6',
    damageType: 'Slashing',
    properties: 'Light, Thrown (Range 20/60)',
    mastery: 'Vex',
  },
  longsword: {
    name: 'Longsword',
    damage: '1d8',
    damageType: 'Slashing',
    properties: 'Versatile (1d10)',
    mastery: 'Sap',
  },
  warhammer: {
    name: 'Warhammer',
    damage: '1d8',
    damageType: 'Bludgeoning',
    properties: 'Versatile (1d10)',
    mastery: 'Push',
  },
} as const satisfies Record<string, Weapon>;

export const MASTERIES: Record<Mastery, string> = {
  Push: 'If you hit a creature with this weapon, you can push the creature up to 10 feet straight away from yourself if it is Large or smaller.',
  Sap: 'If you hit a creature with this weapon, that creature has Disadvantage on its next attack roll before the start of your next turn.',
  Topple:
    'If you hit a creature with this weapon, you can force the creature to make a Constitution saving throw (DC 8 plus the ability modifier used to make the attack roll and your Proficiency Bonus). On a failed save, the creature has the Prone condition.',
  Vex: 'If you hit a creature with this weapon and deal damage to the creature, you have Advantage on your next attack roll against that creature before the end of your next turn.',
};
