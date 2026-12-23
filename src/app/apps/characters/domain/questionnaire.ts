/**
 * The questionnaire that makes a player character, following Toma's flowchart: who the character is,
 * the life they lived (which leads to a background) and how they fight (which leads to a class build).
 */
export interface Question {
  text: string;
  /** Typed in by the player when there are no options to choose from. */
  input?: 'text' | 'number';
  options?: Option[];
}

export interface Option {
  text: string;
  /** Short bold heading above the text. */
  title?: string;
  /** The follow-up question. Without one, this answer finishes the topic. */
  next?: Question;
  /** What the topic comes to, e.g. the background "Sailor". */
  result?: string;
}

interface Topic {
  key: 'name' | 'gender' | 'species' | 'age' | 'alignment' | 'background' | 'build';
  section: string;
  question: Question;
}

/** A question and the answer the player gave. */
export interface Answer {
  question: string;
  answer: string;
}

/** What the questionnaire leads to. */
export interface QuestionnaireResult {
  name: string;
  gender: string;
  species: string;
  /** Answer to the species' follow-up question, e.g. "Drow"; empty for species without one. */
  lineage: string;
  age: string;
  alignment: string;
  background: string;
  build: string;
  /** The answers that led to the background and the build. */
  answers: Answer[];
}

export interface QuestionnaireStep {
  section: string;
  question: Question;
}

const choices = (...texts: string[]): Option[] => texts.map((text) => ({ text }));

const GENDER: Question = { text: 'Gender', options: choices('Male', 'Female', 'Non-binary') };

const SPECIES: Question = {
  text: 'Species',
  options: [
    {
      text: 'Aasimar',
      next: {
        text: 'What form of Celestial Revelation do you have?',
        options: choices('Heavenly Wings', 'Inner Radiance', 'Necrotic Shroud'),
      },
    },
    {
      text: 'Dragonborn',
      next: {
        text: 'What is your Draconic Ancestry?',
        options: choices(
          'Black - Acid',
          'Blue - Lightning',
          'Brass - Fire',
          'Bronze - Lightning',
          'Copper - Acid',
          'Gold - Fire',
          'Green - Poison',
          'Red - Fire',
          'Silver - Cold',
          'White - Cold',
        ),
      },
    },
    { text: 'Dwarf' },
    {
      text: 'Elf',
      next: {
        text: 'What Elvish subrace are you?',
        options: choices('Drow', 'High Elf', 'Wood Elf'),
      },
    },
    {
      text: 'Gnome',
      next: { text: 'What kind of Gnome are you?', options: choices('Rock Gnome', 'Forest Gnome') },
    },
    {
      text: 'Goliath',
      next: {
        text: 'What is your Giant Ancestry?',
        options: choices(
          'Cloud Giant',
          'Fire Giant',
          'Frost Giant',
          'Hill Giant',
          'Stone Giant',
          'Storm Giant',
        ),
      },
    },
    { text: 'Halfling' },
    { text: 'Human' },
    { text: 'Orc' },
    {
      text: 'Tiefling',
      next: {
        text: 'What is your Fiendish Legacy?',
        options: choices('Abyssal', 'Chthonic', 'Infernal'),
      },
    },
  ],
};

const ALIGNMENT: Question = {
  text: 'Alignment',
  options: choices(
    'Lawful Good',
    'Lawful Neutral',
    'Lawful Evil',
    'Neutral Good',
    'Neutral',
    'Neutral Evil',
    'Chaotic Good',
    'Chaotic Neutral',
    'Chaotic Evil',
  ),
};

const LIFE: Question = {
  text: 'What was your life like?',
  options: [
    {
      text: 'I lived outside the safe city walls, my life being defined by physical exertion',
      next: {
        text: 'How did you survive the demands of your environment?',
        options: [
          {
            text: 'By bearing arms and standing firm on the frontlines or city walls',
            next: {
              text: 'Where did you serve in your duties?',
              options: [
                {
                  text: 'I protected the streets, gates, and walls of a specific settlement',
                  result: 'Guard',
                },
                {
                  text: 'I marched in a standing army, fighting on distant battlefields',
                  result: 'Soldier',
                },
              ],
            },
          },
          {
            text: 'By travelling the endless roads, treacherous paths or open seas',
            next: {
              text: 'Where did your travels take you?',
              options: [
                {
                  text: 'Across the open seas, working on ships and making my way through harbor towns',
                  result: 'Sailor',
                },
                {
                  text: 'Leading others safely through treacherous mountain passes and dense forests',
                  result: 'Guide',
                },
                {
                  text: 'Wandering from town to town, exploring the endless roads',
                  result: 'Wayfarer',
                },
              ],
            },
          },
          {
            text: 'By living off the land, far away from the busy crowds',
            next: {
              text: 'How did you interact with the rest of civilization?',
              options: [
                {
                  text: 'I lived in solitary isolation, seeking quiet away from the rest of the world',
                  result: 'Hermit',
                },
                {
                  text: 'I worked the lands to provide food for my family and the local community',
                  result: 'Farmer',
                },
              ],
            },
          },
        ],
      },
    },
    {
      text: 'My life revolved around books, faith or being born from royalty',
      next: {
        text: 'What was the foundation of your life?',
        options: [
          { text: 'My devotion and service to a divine power', result: 'Acolyte' },
          {
            text: 'My endless pursuit of knowledge',
            next: {
              text: 'What was your relationship with this knowledge?',
              options: [
                { text: 'Studying them to uncover secrets and arcane lore', result: 'Sage' },
                {
                  text: 'Documenting this knowledge, preserving this important history',
                  result: 'Scribe',
                },
              ],
            },
          },
          { text: 'My highborn status and power of my family', result: 'Noble' },
        ],
      },
    },
    {
      text: 'I earned my living with my hands, quick fancy words or in the shadows',
      next: {
        text: 'How did you make your coin?',
        options: [
          {
            text: 'Through honest trade and the crafting of valuable goods',
            next: {
              text: 'What was your role in the flow of commerce?',
              options: [
                {
                  text: 'I crafted the goods myself, mastering a specific trade and set of tools',
                  result: 'Artisan',
                },
                {
                  text: 'I handled the logistics, negotiating the sale of any and all cargo',
                  result: 'Merchant',
                },
              ],
            },
          },
          {
            text: 'By putting on a show, using charm and wit to win over a crowd',
            next: {
              text: 'With what purpose did you perform?',
              options: [
                {
                  text: 'To inspire, bring joy, and earn an honest living through my art',
                  result: 'Entertainer',
                },
                {
                  text: 'To deceive my audience and part fools from their gold with clever illusions and scams',
                  result: 'Charlatan',
                },
              ],
            },
          },
          {
            text: 'By sticking to the shadows, taking what I needed outside the law',
            result: 'Criminal',
          },
        ],
      },
    },
  ],
};

const DEFENSE: Question = {
  text: 'How do you stand between danger and your allies?',
  options: [
    {
      text: 'I trust in my physical prowess to defend my allies',
      next: {
        text: 'How do you move across the battlefield to stand between danger and your allies?',
        options: [
          {
            text: 'With a shield in one hand and a weapon in the other, I am able to fend off enemies skillfully',
            result: 'Defensive Fighter',
          },
          {
            text: 'With an intense rage I am able to greatly reduce the damage enemies try to inflict on me',
            result: 'Tank Barbarian',
          },
          {
            text: 'With a focused rage I am able to utilize my environment and obstruct the enemies from attacking',
            result: 'Utility Barbarian',
          },
          {
            text: 'I move around the battlefield nimbly, using a flurry of strikes to stun my enemies',
            result: 'Stun Controller Monk',
          },
        ],
      },
    },
    {
      text: 'The gods bless me with powers to defend my allies',
      next: {
        text: 'How have you received the blessing of your god?',
        options: [
          {
            text: 'I serve my god directly, acting as a spiritual conduit',
            result: 'Frontline Cleric',
          },
          {
            text: 'I am loyal to an absolute principle codified into a sacred oath',
            result: 'The Wall Paladin',
          },
        ],
      },
    },
    {
      text: 'By wielding powerful natural magic I can defend my allies',
      next: {
        text: 'What kind of natural magic do you wield?',
        options: [
          {
            text: 'I am able to summon Elemental beings from nature',
            result: 'Elemental Summoner Druid',
          },
          {
            text: 'I am able to shapeshift into beings from nature',
            result: 'Shapeshifter Druid',
          },
        ],
      },
    },
  ],
};

const HEAD_ON: Question = {
  text: 'How do you move across the battlefield to take your enemies down?',
  options: [
    {
      text: 'I use my extensive skill with all sorts of weapons to defeat my enemies',
      next: {
        text: 'What weapon(s) do you wield?',
        options: [
          { text: 'I wield two weapons, one in each hand', result: 'Dexterous Fighter' },
          { text: 'I wield a great weapon with two hands', result: 'Head-on Fighter' },
        ],
      },
    },
    {
      text: 'With a destructive rage, I enter battle to demolish my enemies',
      result: 'Offensive Barbarian',
    },
    {
      text: 'I move around the battlefield nimbly, using a flurry of strikes to take down my enemies',
      next: {
        text: 'What kind of strikes do you deal to your enemies?',
        options: [
          { text: "I strike my enemies until they've fallen", result: 'Mobile Striker Monk' },
          {
            text: 'I stun my enemies, letting my allies attack them easily',
            result: 'Stun Controller Monk',
          },
        ],
      },
    },
    {
      text: 'I stealthily take down enemies during a battle',
      next: {
        text: 'How do you use your stealth?',
        options: [
          {
            text: 'I dip in and out of battle, damaging enemies without them being able to attack back',
            result: 'Skirmisher Rogue',
          },
          {
            text: 'I deal massive amounts of damage from the shadows, trying to immediately defeat an enemy',
            result: 'Assassin Rogue',
          },
        ],
      },
    },
  ],
};

const FROM_A_DISTANCE: Question = {
  text: 'How do you take down your enemies from a distance?',
  options: [
    { text: 'I stealthily take out my enemies from a distance', result: 'Ranged Rogue' },
    { text: 'I am able to attack multiple enemies from a distance', result: 'Ranged Fighter' },
    {
      text: 'I am an expert at ranged combat, skillfully taking out enemies from far away with extreme precision',
      result: 'Sniper Ranger',
    },
  ],
};

const OFFENSIVE_MAGIC: Question = {
  text: 'How have you obtained these magical powers?',
  options: [
    {
      text: 'Magic flows through my veins',
      next: {
        text: 'In what ways are you able to use this magic?',
        options: [
          {
            text: 'I harness the raw power of my draconic bloodline',
            result: 'Draconic Sorcerer',
          },
          {
            text: 'I embrace unpredictable, wild surges of chaotic energy',
            result: 'Chaos Sorcerer',
          },
          {
            text: "I'm able to use the manipulative elements of these sorceries",
            result: 'Manipulator Sorcerer',
          },
        ],
      },
    },
    {
      text: 'I spent years studying age-old magical books',
      next: {
        text: 'What kind of magic did you study?',
        options: [
          {
            text: "I'm well versed in the destructive properties of magic",
            result: 'Destruction Wizard',
          },
          {
            text: 'I strategically shape the battlefield to trap and control my enemies',
            result: 'Battlefield Controller Wizard',
          },
          {
            text: 'I use my vast knowledge to conjure clever, practical solutions for any obstacle',
            result: 'Utility Wizard',
          },
        ],
      },
    },
    {
      text: 'I am in tune with my inner magical powers',
      next: {
        text: 'How do you channel your inner magical powers?',
        options: [
          {
            text: 'I focus on my inner spiritual energy to awaken elemental powers',
            result: 'Elemental Brawler Monk',
          },
          {
            text: 'I use my deceptive magic and combine it with stories to trick the enemy',
            result: 'Mind Trickster Bard',
          },
          {
            text: 'I imbue my weapons and strikes with the magic of song and performance',
            result: 'Blade Dancer Bard',
          },
        ],
      },
    },
    {
      text: 'I am in tune with the powers of nature',
      next: {
        text: 'How do these powers of nature manifest themselves?',
        options: [
          {
            text: 'By allowing me to shapeshift into a wild creature',
            result: 'Shapeshifter Druid',
          },
          {
            text: 'By allowing me to summon a creature from the wild',
            result: 'Beastmaster Ranger',
          },
          {
            text: 'By allowing me to control the environment to my will',
            result: 'Nature Controller Druid',
          },
        ],
      },
    },
  ],
};

const LOYALTY: Question = {
  text: 'To whom or what do you pledge your unwavering loyalty?',
  options: [
    {
      text: 'I serve my god directly, acting as a spiritual conduit',
      result: 'Divine Magic Cleric',
    },
    {
      text: 'I am loyal to an absolute principle codified into a sacred oath',
      next: {
        text: 'How do you use your oath in battle?',
        options: [
          {
            text: 'My oath allows me to smite my enemies down with extreme force',
            result: 'Heavy Smiter Paladin',
          },
          {
            text: 'My oath allows me to summon a magical beast which I can mount',
            result: 'Mounted Knight Paladin',
          },
          {
            text: 'My oath allows me to aid my allies in battle with supportive magic',
            result: 'Commanding Paladin',
          },
        ],
      },
    },
    {
      text: 'I formed a contractual pact, trading servitude for arcane knowledge',
      next: {
        text: 'What arcane knowledge have you gained?',
        options: [
          {
            text: "I'm able to strike my enemies from afar with special eldritch blasts",
            result: 'Eldritch Sniper Warlock',
          },
          {
            text: "I'm able to summon a magical melee weapon of choice",
            result: 'Pact Warrior Warlock',
          },
          {
            text: "I'm able to summon a dark monster from another realm to obey my command",
            result: 'Summoner Warlock',
          },
        ],
      },
    },
  ],
};

const OFFENSE: Question = {
  text: 'With what kind of power do you take down your enemies?',
  options: [
    {
      text: 'With muscles and steel I am able to take down my enemies',
      next: {
        text: 'How do you take down your enemies?',
        options: [
          { text: 'I take down my enemies head-on', next: HEAD_ON },
          { text: 'I take down my enemies from a distance', next: FROM_A_DISTANCE },
        ],
      },
    },
    {
      text: 'By wielding powerful arcane or natural magic, I am able to take down my enemies',
      next: OFFENSIVE_MAGIC,
    },
    {
      text: 'Loyalty to an otherworldly entity allows me to strike down my enemies',
      next: LOYALTY,
    },
  ],
};

const SUPPORT: Question = {
  text: 'How do you support your allies in the face of danger?',
  options: [
    {
      text: 'I trust in my physical prowess to support my allies',
      next: {
        text: 'How does your physical prowess aid your allies?',
        options: [
          {
            text: 'With a focused rage I am able to utilize my environment and obstruct the enemies from attacking',
            result: 'Utility Barbarian',
          },
          {
            text: 'I stun my enemies, letting my allies attack them easily',
            result: 'Stun Controller Monk',
          },
          {
            text: "I'm able to sneak in and out of buildings, environments and such. Obstructing, stealing from and distracting any enemies",
            result: 'Thief Rogue',
          },
        ],
      },
    },
    {
      text: 'The gods bless me with powers to support and aid my allies',
      next: {
        text: 'How does your godly magic manifest itself for support and aid?',
        options: [
          {
            text: 'My god blesses me with healing spells, able to heal any wounds my allies might receive in battle',
            result: 'Dedicated Healer Cleric',
          },
          {
            text: 'My oath allows me to aid my allies in battle with supportive magic',
            result: 'Commanding Paladin',
          },
          {
            text: 'I serve my god directly, gaining magical prowess to shield my allies from harm.',
            result: 'Frontline Cleric',
          },
        ],
      },
    },
    {
      text: 'Magical sources let me support my allies',
      next: {
        text: 'What kind of magic do you use to support your allies?',
        options: [
          {
            text: 'I use magic to heal my allies',
            next: {
              text: 'How do you heal your allies?',
              options: [
                {
                  text: 'With music and stories that inspire, heal and motivate my allies in battle',
                  result: 'Inspirational Bard',
                },
                {
                  text: 'By calling upon the healing powers of nature to save my allies from grave wounds',
                  result: 'Nature Healing Druid',
                },
                {
                  text: 'By using nature effectively and efficiently, healing and aiding allies in need',
                  result: 'Support Ranger',
                },
              ],
            },
          },
          {
            text: 'I use magic to manipulate the environment',
            next: {
              text: 'How do you magically manipulate your environment?',
              options: [
                {
                  text: "I'm able to use the manipulative elements of the sorcery coursing through my veins",
                  result: 'Manipulator Sorcerer',
                },
                {
                  text: 'I am able to summon Elemental beings from nature',
                  result: 'Elemental Summoner Druid',
                },
                {
                  text: 'I strategically shape the battlefield to trap and control my enemies',
                  result: 'Battlefield Controller Wizard',
                },
                {
                  text: 'I use my vast knowledge to conjure clever, practical solutions for any obstacle',
                  result: 'Utility Wizard',
                },
              ],
            },
          },
        ],
      },
    },
  ],
};

const ADVENTURER: Question = {
  text: 'What kind of adventurer are you?',
  options: [
    {
      title: 'Defense/Tank',
      text: 'I stand between danger and my allies, absorbing attacks and holding the frontline',
      next: DEFENSE,
    },
    {
      title: 'Offensive/Damage',
      text: 'I focus on taking down enemies with overwhelming power and exceptional skill',
      next: OFFENSE,
    },
    {
      title: 'Support/Utility',
      text: 'I control the flow of battle, manipulating the environment and supporting my allies in times of need',
      next: SUPPORT,
    },
  ],
};

function resultsOf(question: Question): string[] {
  return (question.options ?? []).flatMap((option) =>
    option.next ? resultsOf(option.next) : (option.result ?? []),
  );
}

/** Every class build the questionnaire can lead to, sorted by class and then by name. */
export const BUILD_NAMES: readonly string[] = [...new Set(resultsOf(ADVENTURER))].sort(
  (a, b) => className(a).localeCompare(className(b)) || a.localeCompare(b),
);

/** The class a build belongs to: the last word of its name. */
function className(build: string): string {
  return build.slice(build.lastIndexOf(' ') + 1);
}

const WHO = 'Who are you?';

const TOPICS: Topic[] = [
  { key: 'name', section: WHO, question: { text: 'Name', input: 'text' } },
  { key: 'gender', section: WHO, question: GENDER },
  { key: 'species', section: WHO, question: SPECIES },
  { key: 'age', section: WHO, question: { text: 'Age', input: 'number' } },
  { key: 'alignment', section: WHO, question: ALIGNMENT },
  { key: 'background', section: LIFE.text, question: LIFE },
  { key: 'build', section: ADVENTURER.text, question: ADVENTURER },
];

/**
 * Follows the answers given so far, in order, to the question that comes next,
 * or to the result once every question is answered.
 */
export function followAnswers(
  given: readonly string[],
): { step: QuestionnaireStep } | { result: QuestionnaireResult } {
  const result: QuestionnaireResult = {
    name: '',
    gender: '',
    species: '',
    lineage: '',
    age: '',
    alignment: '',
    background: '',
    build: '',
    answers: [],
  };
  let index = 0;
  for (const { key, section, question: first } of TOPICS) {
    let question: Question | undefined = first;
    while (question) {
      if (index >= given.length) {
        return { step: { section, question } };
      }
      const answer = given[index++];
      const option: Option | undefined = question.options?.find((o) => o.text === answer);
      if (question.options && !option) {
        throw new Error(`"${answer}" is not an answer to "${question.text}"`);
      }
      if (key === 'background' || key === 'build') {
        result.answers.push({ question: question.text, answer });
        result[key] = option?.result ?? '';
      } else if (question === first) {
        result[key] = answer;
      } else {
        result.lineage = answer;
      }
      question = option?.next;
    }
  }
  return { result };
}
