/**
 * Text from the free rules (SRD 5.2.1, CC BY 4.0) is used in full and credited in the Help dialog.
 * What is only in the Player's Handbook is summarised in our own words: don't paste book text here.
 */
export interface Feature {
  name: string;
  /** The character level it is gained at. */
  level: number;
  text: string;
}

export interface Species {
  size: string;
  speed: number;
  /** In feet; 0 for none. */
  darkvision: number;
  traits: Feature[];
}

const trait = (name: string, text: string, level = 1): Feature => ({ name, level, text });

const darkvision = (range: number): Feature =>
  trait('Darkvision', `You have Darkvision with a range of ${range} feet.`);

/** A lineage or legacy: its level 1 benefit, and the spells it adds at levels 3 and 5. */
function spellLineage(name: string, benefit: string, spells: [string, string]): Feature[] {
  const spell = (spellName: string, level: number) =>
    trait(
      `${name}: ${spellName}`,
      `You always have ${spellName} prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast the spell using any spell slots you have of the appropriate level.`,
      level,
    );
  return [
    trait(
      name,
      `${benefit}\nIntelligence, Wisdom, or Charisma is your spellcasting ability for the spells you cast with this trait.`,
    ),
    spell(spells[0], 3),
    spell(spells[1], 5),
  ];
}

const CELESTIAL_REVELATION: Record<string, string> = {
  'Heavenly Wings':
    'You grow glowing wings and can fly as fast as you walk. The extra damage is Radiant.',
  'Inner Radiance':
    'You shine: Bright Light for 10 feet and Dim Light for 10 feet beyond that. At the end of each of your turns, every creature within 10 feet takes Radiant damage equal to your Proficiency Bonus. The extra damage is Radiant.',
  'Necrotic Shroud':
    'Your eyes darken and flightless wings appear. Creatures within 10 feet that are not your allies must make a Charisma saving throw (DC 8 plus your Charisma modifier and Proficiency Bonus) or be Frightened until the end of your next turn. The extra damage is Necrotic.',
};

const ELVEN_LINEAGE: Record<string, Feature[]> = {
  Drow: spellLineage(
    'Elven Lineage (Drow)',
    'The range of your Darkvision increases to 120 feet. You also know the Dancing Lights cantrip.',
    ['Faerie Fire', 'Darkness'],
  ),
  'High Elf': spellLineage(
    'Elven Lineage (High Elf)',
    'You know the Prestidigitation cantrip. Whenever you finish a Long Rest, you can replace that cantrip with a different cantrip from the Wizard spell list.',
    ['Detect Magic', 'Misty Step'],
  ),
  'Wood Elf': spellLineage(
    'Elven Lineage (Wood Elf)',
    'Your Speed increases to 35 feet. You also know the Druidcraft cantrip.',
    ['Longstrider', 'Pass without Trace'],
  ),
};

const GNOMISH_LINEAGE: Record<string, string> = {
  'Forest Gnome':
    'You know the Minor Illusion cantrip. You also always have the Speak with Animals spell prepared. You can cast it without a spell slot a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest. You can also use any spell slots you have to cast the spell.',
  'Rock Gnome':
    "You know the Mending and Prestidigitation cantrips. In addition, you can spend 10 minutes casting Prestidigitation to create a Tiny clockwork device (AC 5, 1 HP), such as a toy, fire starter, or music box. When you create the device, you determine its function by choosing one effect from Prestidigitation; the device produces that effect whenever you or another creature takes a Bonus Action to activate it with a touch. If the chosen effect has options within it, you choose one of those options for the device when you create it. For example, if you choose the spell's ignite-extinguish effect, you determine whether the device ignites or extinguishes fire; the device doesn't do both. You can have three such devices in existence at a time, and each falls apart 8 hours after its creation or when you dismantle it with a touch as a Utilize action.",
};

const GIANT_ANCESTRY: Record<string, string> = {
  'Cloud Giant':
    "Cloud's Jaunt. As a Bonus Action, you magically teleport up to 30 feet to an unoccupied space you can see.",
  'Fire Giant':
    "Fire's Burn. When you hit a target with an attack roll and deal damage to it, you can also deal 1d10 Fire damage to that target.",
  'Frost Giant':
    "Frost's Chill. When you hit a target with an attack roll and deal damage to it, you can also deal 1d6 Cold damage to that target and reduce its Speed by 10 feet until the start of your next turn.",
  'Hill Giant':
    "Hill's Tumble. When you hit a Large or smaller creature with an attack roll and deal damage to it, you can give that target the Prone condition.",
  'Stone Giant':
    "Stone's Endurance. When you take damage, you can take a Reaction to roll 1d12. Add your Constitution modifier to the number rolled and reduce the damage by that total.",
  'Storm Giant':
    "Storm's Thunder. When you take damage from a creature within 60 feet of you, you can take a Reaction to deal 1d8 Thunder damage to that creature.",
};

const FIENDISH_LEGACY: Record<string, Feature[]> = {
  Abyssal: spellLineage(
    'Fiendish Legacy (Abyssal)',
    'You have Resistance to Poison damage. You also know the Poison Spray cantrip.',
    ['Ray of Sickness', 'Hold Person'],
  ),
  Chthonic: spellLineage(
    'Fiendish Legacy (Chthonic)',
    'You have Resistance to Necrotic damage. You also know the Chill Touch cantrip.',
    ['False Life', 'Ray of Enfeeblement'],
  ),
  Infernal: spellLineage(
    'Fiendish Legacy (Infernal)',
    'You have Resistance to Fire damage. You also know the Fire Bolt cantrip.',
    ['Hellish Rebuke', 'Darkness'],
  ),
};

/** `lineage` is the answer to the species' follow-up question in the questionnaire. */
const SPECIES: Record<string, (lineage: string) => Species> = {
  Aasimar: (lineage) => ({
    size: 'Medium',
    speed: 30,
    darkvision: 60,
    traits: [
      trait('Celestial Resistance', 'You resist Necrotic and Radiant damage.'),
      darkvision(60),
      trait(
        'Healing Hands',
        'Once per Long Rest, you can touch a creature as a Magic action and heal it by a number of d4s equal to your Proficiency Bonus.',
      ),
      trait('Light Bearer', 'You know the Light cantrip, cast with Charisma.'),
      trait(
        `Celestial Revelation (${lineage})`,
        `Once per Long Rest, you can transform as a Bonus Action for 1 minute. While transformed, one attack or spell that hits each turn deals extra damage equal to your Proficiency Bonus. You can pick another form each time.\n${CELESTIAL_REVELATION[lineage]}`,
        3,
      ),
    ],
  }),
  Dragonborn: (lineage) => {
    const [dragon, damage] = lineage.split(' - ');
    return {
      size: 'Medium',
      speed: 30,
      darkvision: 60,
      traits: [
        trait(
          `Draconic Ancestry (${dragon})`,
          'Your lineage stems from a dragon progenitor. Your choice affects your Breath Weapon and Damage Resistance traits as well as your appearance.',
        ),
        trait(
          'Breath Weapon',
          `When you take the Attack action on your turn, you can replace one of your attacks with an exhalation of magical energy in either a 15-foot Cone or a 30-foot Line that is 5 feet wide (choose the shape each time). Each creature in that area must make a Dexterity saving throw (DC 8 plus your Constitution modifier and Proficiency Bonus). On a failed save, a creature takes 1d10 ${damage} damage. On a successful save, a creature takes half as much damage. This damage increases by 1d10 when you reach character levels 5 (2d10), 11 (3d10), and 17 (4d10).\nYou can use this Breath Weapon a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest.`,
        ),
        trait('Damage Resistance', `You have Resistance to ${damage} damage.`),
        darkvision(60),
        trait(
          'Draconic Flight',
          "You can channel draconic magic to give yourself temporary flight. As a Bonus Action, you sprout spectral wings on your back that last for 10 minutes or until you retract the wings (no action required) or have the Incapacitated condition. During that time, you have a Fly Speed equal to your Speed. Your wings appear to be made of the same energy as your Breath Weapon. Once you use this trait, you can't use it again until you finish a Long Rest.",
          5,
        ),
      ],
    };
  },
  Dwarf: () => ({
    size: 'Medium',
    speed: 30,
    darkvision: 120,
    traits: [
      darkvision(120),
      trait(
        'Dwarven Resilience',
        'You have Resistance to Poison damage. You also have Advantage on saving throws you make to avoid or end the Poisoned condition.',
      ),
      trait(
        'Dwarven Toughness',
        'Your Hit Point maximum increases by 1, and it increases by 1 again whenever you gain a level.',
      ),
      trait(
        'Stonecunning',
        'As a Bonus Action, you gain Tremorsense with a range of 60 feet for 10 minutes. You must be on a stone surface or touching a stone surface to use this Tremorsense. The stone can be natural or worked.\nYou can use this Bonus Action a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest.',
      ),
    ],
  }),
  Elf: (lineage) => ({
    size: 'Medium',
    speed: lineage === 'Wood Elf' ? 35 : 30,
    darkvision: lineage === 'Drow' ? 120 : 60,
    traits: [
      darkvision(lineage === 'Drow' ? 120 : 60),
      ...ELVEN_LINEAGE[lineage],
      trait(
        'Fey Ancestry',
        'You have Advantage on saving throws you make to avoid or end the Charmed condition.',
      ),
      trait('Keen Senses', 'You have proficiency in the Insight, Perception, or Survival skill.'),
      trait(
        'Trance',
        "You don't need to sleep, and magic can't put you to sleep. You can finish a Long Rest in 4 hours if you spend those hours in a trancelike meditation, during which you retain consciousness.",
      ),
    ],
  }),
  Gnome: (lineage) => ({
    size: 'Small',
    speed: 30,
    darkvision: 60,
    traits: [
      darkvision(60),
      trait(
        'Gnomish Cunning',
        'You have Advantage on Intelligence, Wisdom, and Charisma saving throws.',
      ),
      trait(
        `Gnomish Lineage (${lineage})`,
        `${GNOMISH_LINEAGE[lineage]}\nIntelligence, Wisdom, or Charisma is your spellcasting ability for the spells you cast with this trait.`,
      ),
    ],
  }),
  Goliath: (lineage) => ({
    size: 'Medium',
    speed: 35,
    darkvision: 0,
    traits: [
      trait(
        `Giant Ancestry (${lineage})`,
        `${GIANT_ANCESTRY[lineage]}\nYou can use the chosen benefit a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest.`,
      ),
      trait(
        'Large Form',
        "You can change your size to Large as a Bonus Action if you're in a big enough space. This transformation lasts for 10 minutes or until you end it (no action required). For that duration, you have Advantage on Strength checks, and your Speed increases by 10 feet. Once you use this trait, you can't use it again until you finish a Long Rest.",
        5,
      ),
      trait(
        'Powerful Build',
        'You have Advantage on any ability check you make to end the Grappled condition. You also count as one size larger when determining your carrying capacity.',
      ),
    ],
  }),
  Halfling: () => ({
    size: 'Small',
    speed: 30,
    darkvision: 0,
    traits: [
      trait(
        'Brave',
        'You have Advantage on saving throws you make to avoid or end the Frightened condition.',
      ),
      trait(
        'Halfling Nimbleness',
        "You can move through the space of any creature that is a size larger than you, but you can't stop in the same space.",
      ),
      trait(
        'Luck',
        'When you roll a 1 on the d20 of a D20 Test, you can reroll the die, and you must use the new roll.',
      ),
      trait(
        'Naturally Stealthy',
        'You can take the Hide action even when you are obscured only by a creature that is at least one size larger than you.',
      ),
    ],
  }),
  Human: () => ({
    size: 'Medium',
    speed: 30,
    darkvision: 0,
    traits: [
      trait('Resourceful', 'You gain Heroic Inspiration whenever you finish a Long Rest.'),
      trait('Skillful', 'You gain proficiency in one skill of your choice.'),
      trait('Versatile', 'You gain an Origin feat of your choice.'),
    ],
  }),
  Orc: () => ({
    size: 'Medium',
    speed: 30,
    darkvision: 120,
    traits: [
      trait(
        'Adrenaline Rush',
        'You can take the Dash action as a Bonus Action. When you do so, you gain a number of Temporary Hit Points equal to your Proficiency Bonus.\nYou can use this trait a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Short or Long Rest.',
      ),
      darkvision(120),
      trait(
        'Relentless Endurance',
        "When you are reduced to 0 Hit Points but not killed outright, you can drop to 1 Hit Point instead. Once you use this trait, you can't do so again until you finish a Long Rest.",
      ),
    ],
  }),
  Tiefling: (lineage) => ({
    size: 'Medium',
    speed: 30,
    darkvision: 60,
    traits: [
      darkvision(60),
      ...FIENDISH_LEGACY[lineage],
      trait(
        'Otherworldly Presence',
        'You know the Thaumaturgy cantrip. When you cast it with this trait, the spell uses the same spellcasting ability you use for your Fiendish Legacy trait.',
      ),
    ],
  }),
};

export function speciesFor(species: string, lineage: string): Species {
  return SPECIES[species](lineage);
}
