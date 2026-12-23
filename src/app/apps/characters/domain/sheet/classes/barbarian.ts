import type { ClassRules } from '../rules';

const RAGES = [2, 2, 3, 3, 3, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 6, 6, 6, 6];

function rageDamage(level: number): number {
  return level >= 16 ? 4 : level >= 9 ? 3 : 2;
}

export const BARBARIAN: ClassRules = {
  name: 'Barbarian',
  hitDie: 12,
  saves: ['str', 'con'],
  skillOptions: [
    'Animal Handling',
    'Athletics',
    'Intimidation',
    'Nature',
    'Perception',
    'Survival',
  ],
  // The one at level 3 is Primal Knowledge.
  skillChoices: [
    { level: 1, count: 2 },
    { level: 3, count: 1 },
  ],
  armor: 'Light and Medium armor and Shields',
  weapons: 'Simple and Martial weapons',
  resources: (level) => [
    { label: 'Rages', value: `${RAGES[level - 1]}` },
    { label: 'Rage damage', value: `+${rageDamage(level)}` },
    { label: 'Weapon masteries', value: `${level >= 10 ? 4 : level >= 4 ? 3 : 2}` },
  ],
  attackNote: (level) => `+${rageDamage(level)} while raging`,
  // Fast Movement
  speedBonus: (level) => (level >= 5 ? 10 : 0),
  // Primal Champion
  abilityBonus: { level: 20, abilities: ['str', 'con'], amount: 4, max: 25 },
  features: [
    {
      name: 'Rage',
      level: 1,
      text: "You can imbue yourself with a primal power called Rage, a force that grants you extraordinary might and resilience. You can enter it as a Bonus Action if you aren't wearing Heavy armor. You can enter your Rage the number of times shown for your Barbarian level in the Rages column of the Barbarian Features table. You regain one expended use when you finish a Short Rest, and you regain all expended uses when you finish a Long Rest.\nWhile active, your Rage follows the rules below.\nDamage Resistance. You have Resistance to Bludgeoning, Piercing, and Slashing damage.\nRage Damage. When you make an attack using Strength—with either a weapon or an Unarmed Strike—and deal damage to the target, you gain a bonus to the damage that increases as you gain levels as a Barbarian, as shown in the Rage Damage column of the Barbarian Features table.\nStrength Advantage. You have Advantage on Strength checks and Strength saving throws.\nNo Concentration or Spells. You can't maintain Concentration, and you can't cast spells.\nDuration. The Rage lasts until the end of your next turn, and it ends early if you don Heavy armor or have the Incapacitated condition. If your Rage is still active on your next turn, you can extend the Rage for another round by doing one of the following:\n• Make an attack roll against an enemy.\n• Force an enemy to make a saving throw.\n• Take a Bonus Action to extend your Rage.\nEach time the Rage is extended, it lasts until the end of your next turn. You can maintain a Rage for up to 10 minutes.",
    },
    {
      name: 'Unarmored Defense',
      level: 1,
      text: "While you aren't wearing any armor, your base Armor Class equals 10 plus your Dexterity and Constitution modifiers. You can use a Shield and still gain this benefit.",
    },
    {
      name: 'Weapon Mastery',
      level: 1,
      text: 'Your training with weapons allows you to use the mastery properties of two kinds of Simple or Martial Melee weapons of your choice, such as Greataxes and Handaxes. Whenever you finish a Long Rest, you can practice weapon drills and change one of those weapon choices. When you reach certain Barbarian levels, you gain the ability to use the mastery properties of more kinds of weapons, as shown in the Weapon Mastery column of the Barbarian Features table.',
    },
    {
      name: 'Danger Sense',
      level: 2,
      text: "You gain an uncanny sense of when things aren't as they should be, giving you an edge when you dodge perils. You have Advantage on Dexterity saving throws unless you have the Incapacitated condition.",
    },
    {
      name: 'Reckless Attack',
      level: 2,
      text: 'You can throw aside all concern for defense to attack with increased ferocity. When you make your first attack roll on your turn, you can decide to attack recklessly. Doing so gives you Advantage on attack rolls using Strength until the start of your next turn, but attack rolls against you have Advantage during that time.',
    },
    {
      name: 'Primal Knowledge',
      level: 3,
      text: 'You gain proficiency in another skill of your choice from the skill list available to Barbarians at level 1. In addition, while your Rage is active, you can channel primal power when you attempt certain tasks; whenever you make an ability check using one of the following skills, you can make it as a Strength check even if it normally uses a different ability: Acrobatics, Intimidation, Perception, Stealth, or Survival. When you use this ability, your Strength represents primal power coursing through you, honing your agility, bearing, and senses.',
    },
    {
      name: 'Extra Attack',
      level: 5,
      text: 'You can attack twice instead of once whenever you take the Attack action on your turn.',
    },
    {
      name: 'Fast Movement',
      level: 5,
      text: "Your speed increases by 10 feet while you aren't wearing Heavy armor.",
    },
    {
      name: 'Feral Instinct',
      level: 7,
      text: 'Your instincts are so honed that you have Advantage on Initiative rolls.',
    },
    {
      name: 'Instinctive Pounce',
      level: 7,
      text: 'As part of the Bonus Action you take to enter your Rage, you can move up to half your Speed.',
    },
    {
      name: 'Brutal Strike',
      level: 9,
      text: "If you use Reckless Attack, you can forgo any Advantage on one Strength-based attack roll of your choice on your turn. The chosen attack roll mustn't have Disadvantage. If the chosen attack roll hits, the target takes an extra 1d10 damage of the same type dealt by the weapon or Unarmed Strike, and you can cause one Brutal Strike effect of your choice. You have the following effect options.\nForceful Blow. The target is pushed 15 feet straight away from you. You can then move up to half your Speed straight toward the target without provoking Opportunity Attacks.\nHamstring Blow. The target's Speed is reduced by 15 feet until the start of your next turn. A target can be affected by only one Hamstring Blow at a time—the most recent one.",
    },
    {
      name: 'Relentless Rage',
      level: 11,
      text: "Your Rage can keep you fighting despite grievous wounds. If you drop to 0 Hit Points while your Rage is active and don't die outright, you can make a DC 10 Constitution saving throw. If you succeed, your Hit Points instead change to a number equal to twice your Barbarian level. Each time you use this feature after the first, the DC increases by 5. When you finish a Short or Long Rest, the DC resets to 10.",
    },
    {
      name: 'Improved Brutal Strike',
      level: 13,
      text: "You have honed new ways to attack furiously. The following effects are now among your Brutal Strike options.\nStaggering Blow. The target has Disadvantage on the next saving throw it makes, and it can't make Opportunity Attacks until the start of your next turn.\nSundering Blow. Before the start of your next turn, the next attack roll made by another creature against the target gains a +5 bonus to the roll. An attack roll can gain only one Sundering Blow bonus.",
    },
    {
      name: 'Persistent Rage',
      level: 15,
      text: "When you roll Initiative, you can regain all expended uses of Rage. After you regain uses of Rage in this way, you can't do so again until you finish a Long Rest. In addition, your Rage is so fierce that it now lasts for 10 minutes without you needing to do anything to extend it from round to round. Your Rage ends early if you have the Unconscious condition (not just the Incapacitated condition) or don Heavy armor.",
    },
    {
      name: 'Improved Brutal Strike',
      level: 17,
      text: 'The extra damage of your Brutal Strike increases to 2d10. In addition, you can use two different Brutal Strike effects whenever you use your Brutal Strike feature.',
    },
    {
      name: 'Indomitable Might',
      level: 18,
      text: 'If your total for a Strength check or Strength saving throw is less than your Strength score, you can use that score in place of the total.',
    },
    {
      name: 'Primal Champion',
      level: 20,
      text: 'You embody primal power. Your Strength and Constitution scores increase by 4, to a maximum of 25.',
    },
  ],
};
