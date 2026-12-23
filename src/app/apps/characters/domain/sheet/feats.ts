/** Origin feats, which backgrounds and some species give. */
export const ORIGIN_FEATS: Record<
  string,
  {
    text: string;
    hitPointsPerLevel?: number;
    skills?: number;
    initiative?: boolean;
    tools?: string[];
  }
> = {
  Alert: {
    text: "Initiative Proficiency. When you roll Initiative, you can add your Proficiency Bonus to the roll.\nInitiative Swap. Immediately after you roll Initiative, you can swap your Initiative with the Initiative of one willing ally in the same combat. You can't make this swap if you or the ally has the Incapacitated condition.",
    initiative: true,
  },
  Crafter: {
    text: 'You are proficient with three extra kinds of artisan tools and pay 20% less for nonmagical items. After a Long Rest you can put together one simple piece of gear with tools you are proficient with; it falls apart at your next Long Rest.',
    tools: ["Carpenter's Tools", "Leatherworker's Tools", "Mason's Tools"],
  },
  Healer: {
    text: "With a Healer's Kit you can patch up a creature next to you as an action: it spends one of its Hit Point Dice and heals the roll plus your Proficiency Bonus. When you roll dice to heal with this or with a spell, you can reroll each 1 once.",
  },
  Lucky: {
    text: 'You have Luck Points equal to your Proficiency Bonus, refilled by a Long Rest. Spend one to get Advantage on a d20 roll of your own, or to give Disadvantage to an attack roll against you.',
  },
  Musician: {
    text: 'You are proficient with three extra instruments. After a Short or Long Rest you can play for your allies and give Heroic Inspiration to as many of them as your Proficiency Bonus.',
    tools: ['Drum', 'Flute', 'Lute'],
  },
  'Savage Attacker': {
    text: "You've trained to deal particularly damaging strikes. Once per turn when you hit a target with a weapon, you can roll the weapon's damage dice twice and use either roll against the target.",
  },
  Skilled: {
    text: 'You gain proficiency in any combination of three skills or tools of your choice.',
    skills: 3,
  },
  'Tavern Brawler': {
    text: 'Your punches deal 1d4 plus your Strength modifier, and you can reroll a 1 on that die. You are proficient with improvised weapons, and once per turn a punch you land as part of the Attack action can also push the target 5 feet.',
  },
  Tough: {
    text: 'Your Hit Point maximum is higher by 2 for every level you have.',
    hitPointsPerLevel: 2,
  },
};

/** Text of the Magic Initiate feat with the spells already chosen. */
export function magicInitiateText(cantrips: string, spell: string): string {
  return `You know the ${cantrips} cantrips. You always have ${spell} prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast the spell using any spell slots you have.\nWisdom is your spellcasting ability for this feat's spells.`;
}
