/**
 * Origin feats, which backgrounds give. Text from the free rules (SRD 5.2.1, CC BY 4.0) is used in
 * full and credited in the Help dialog; the others are summarised in our own words.
 */
export const ORIGIN_FEATS: Record<string, string> = {
  Alert:
    "Initiative Proficiency. When you roll Initiative, you can add your Proficiency Bonus to the roll.\nInitiative Swap. Immediately after you roll Initiative, you can swap your Initiative with the Initiative of one willing ally in the same combat. You can't make this swap if you or the ally has the Incapacitated condition.",
  Crafter:
    'You are proficient with three extra kinds of artisan tools and pay 20% less for nonmagical items. After a Long Rest you can put together one simple piece of gear with tools you are proficient with; it falls apart at your next Long Rest.',
  Healer:
    "With a Healer's Kit you can patch up a creature next to you as an action: it spends one of its Hit Point Dice and heals the roll plus your Proficiency Bonus. When you roll dice to heal with this or with a spell, you can reroll each 1 once.",
  Lucky:
    'You have Luck Points equal to your Proficiency Bonus, refilled by a Long Rest. Spend one to get Advantage on a d20 roll of your own, or to give Disadvantage to an attack roll against you.',
  Musician:
    'You are proficient with three extra instruments. After a Short or Long Rest you can play for your allies and give Heroic Inspiration to as many of them as your Proficiency Bonus.',
  'Savage Attacker':
    "You've trained to deal particularly damaging strikes. Once per turn when you hit a target with a weapon, you can roll the weapon's damage dice twice and use either roll against the target.",
  Skilled: 'You gain proficiency in any combination of three skills or tools of your choice.',
  'Tavern Brawler':
    'Your punches deal 1d4 plus your Strength modifier, and you can reroll a 1 on that die. You are proficient with improvised weapons, and once per turn a punch you land as part of the Attack action can also push the target 5 feet.',
  Tough: 'Your Hit Point maximum is higher by 2 for every level you have.',
};

const MAGIC_INITIATE = (list: string) =>
  `Two Cantrips. You learn two cantrips of your choice from the ${list} spell list. Intelligence, Wisdom, or Charisma is your spellcasting ability for this feat's spells (choose when you select this feat).\nLevel 1 Spell. Choose a level 1 spell from the same list you selected for this feat's cantrips. You always have that spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast the spell using any spell slots you have.\nSpell Change. Whenever you gain a new level, you can replace one of the spells you chose for this feat with a different spell of the same level from the chosen spell list.`;

for (const list of ['Cleric', 'Druid', 'Wizard']) {
  ORIGIN_FEATS[`Magic Initiate (${list})`] = MAGIC_INITIATE(list);
}
