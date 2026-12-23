import { ABILITIES } from '../../../../shared/creatures/statblock';
import type { Ability } from '../../../../shared/creatures/statblock';
import type { QuestionnaireResult } from '../questionnaire';
import { BACKGROUNDS } from './backgrounds';
import { TANK_BARBARIAN } from './builds/tank-barbarian';
import { ORIGIN_FEATS, magicInitiateText } from './feats';
import { ABILITY_NAMES, SKILLS } from './rules';
import type { Build, Feature, Skill } from './rules';
import { speciesFor } from './species';
import { MASTERIES } from './weapons';

/** Builds that have a sheet. The others only show the questionnaire's summary. */
const BUILDS: readonly Build[] = [TANK_BARBARIAN];

/** Everything on a character sheet, worked out for one level. */
export interface CharacterSheet {
  className: string;
  subclass: string | null;
  level: number;
  proficiencyBonus: number;
  armorClass: number;
  armorNote: string;
  hitPoints: number;
  hitDice: string;
  initiative: number;
  speed: number;
  size: string;
  darkvision: number;
  passivePerception: number;
  abilities: {
    name: string;
    score: number;
    modifier: number;
    save: number;
    saveProficient: boolean;
  }[];
  skills: { name: Skill; ability: Ability; bonus: number; proficient: boolean }[];
  resources: { label: string; value: string }[];
  attacks: {
    name: string;
    toHit: number;
    damage: string;
    note: string;
    properties: string;
    mastery: string;
  }[];
  proficiencies: { label: string; value: string }[];
  /** Features by where they come from. */
  sections: { title: string; features: Feature[] }[];
  equipment: string[];
  gold: number;
}

export function hasSheet(buildName: string): boolean {
  return BUILDS.some((b) => b.name === buildName);
}

/** The sheet for a questionnaire character at a level, or null if its build has no sheet yet. */
export function characterSheet(profile: QuestionnaireResult, level: number): CharacterSheet | null {
  const build = BUILDS.find((b) => b.name === profile.build);
  if (!build) {
    return null;
  }
  const { rules } = build;
  const species = speciesFor(profile.species, profile.lineage);
  const background = BACKGROUNDS[profile.background];
  const gained = <T extends { level: number }>(items: readonly T[]) =>
    items.filter((item) => item.level <= level);

  const originFeats = originFeatNames(build, profile);
  const { scores, feats } = abilitiesAndFeats(build, profile, level);
  const modifiers = Object.fromEntries(
    ABILITIES.map((a) => [a, Math.floor((scores[a] - 10) / 2)]),
  ) as Record<Ability, number>;
  const proficiencyBonus = 2 + Math.floor((level - 1) / 4);
  const skills = proficientSkills(build, profile, originFeats, level);
  const skillBonus = (skill: Skill) =>
    modifiers[SKILLS[skill]] + (skills.has(skill) ? proficiencyBonus : 0);

  const hitPointsPerLevel =
    modifiers.con +
    (species.hitPointsPerLevel ?? 0) +
    originFeats.reduce((sum, feat) => sum + (ORIGIN_FEATS[feat].hitPointsPerLevel ?? 0), 0);
  const hitPoints =
    rules.hitDie +
    (level - 1) * (rules.hitDie / 2 + 1) +
    level * hitPointsPerLevel +
    gained(build.feats).reduce((sum, feat) => sum + (feat.hitPoints ?? 0), 0);

  const magicList = typeof background.feat === 'string' ? null : background.feat.magicInitiate;
  const magic = magicList && build.magicInitiate[magicList];
  const weapons = gained(build.weapons).map((w) => w.weapon);
  const subclassFeatures = gained(build.subclass.features);

  return {
    className: rules.name,
    subclass: subclassFeatures.length > 0 ? build.subclass.name : null,
    level,
    proficiencyBonus,
    armorClass: build.armorClass(modifiers),
    armorNote: build.armorNote,
    hitPoints,
    hitDice: `${level}d${rules.hitDie}`,
    initiative:
      modifiers.dex +
      (originFeats.some((feat) => ORIGIN_FEATS[feat].initiative) ? proficiencyBonus : 0),
    speed: species.speed + rules.speedBonus(level),
    size: species.size,
    darkvision: species.darkvision,
    passivePerception: 10 + skillBonus('Perception'),
    abilities: ABILITIES.map((a) => ({
      name: ABILITY_NAMES[a],
      score: scores[a],
      modifier: modifiers[a],
      save: modifiers[a] + (rules.saves.includes(a) ? proficiencyBonus : 0),
      saveProficient: rules.saves.includes(a),
    })),
    skills: (Object.keys(SKILLS) as Skill[]).map((name) => ({
      name,
      ability: SKILLS[name],
      bonus: skillBonus(name),
      proficient: skills.has(name),
    })),
    resources: rules.resources(level),
    attacks: weapons.map((weapon) => ({
      name: weapon.name,
      toHit: modifiers.str + proficiencyBonus,
      damage: `${weapon.damage} + ${modifiers.str} ${weapon.damageType}`,
      note: rules.attackNote(level),
      properties: weapon.properties,
      mastery: weapon.mastery,
    })),
    proficiencies: [
      { label: 'Armor', value: rules.armor },
      { label: 'Weapons', value: rules.weapons },
      {
        label: 'Tools',
        value: [background.tool, ...originFeats.flatMap((f) => ORIGIN_FEATS[f].tools ?? [])].join(
          ', ',
        ),
      },
      { label: 'Languages', value: build.languages.join(', ') },
    ],
    sections: [
      { title: `${rules.name} features`, features: gained(rules.features) },
      { title: build.subclass.name, features: subclassFeatures },
      { title: `${profile.species} traits`, features: gained(species.traits) },
      {
        title: 'Feats',
        features: [
          ...(magic
            ? [
                {
                  name: `Magic Initiate (${magicList})`,
                  level: 1,
                  text: magicInitiateText(magic.cantrips, magic.spell),
                },
              ]
            : []),
          ...originFeats.map((name) => ({ name, level: 1, text: ORIGIN_FEATS[name].text })),
          ...feats,
        ],
      },
      {
        title: 'Weapon masteries',
        features: weapons.map((w) => ({
          name: `${w.mastery} (${w.name})`,
          level: 1,
          text: MASTERIES[w.mastery],
        })),
      },
    ].filter((section) => section.features.length > 0),
    equipment: [
      ...build.gear,
      ...gained(build.weapons)
        .filter((w) => w.level > 1)
        .map((w) => w.weapon.name),
      ...background.gear,
    ],
    gold: build.gold + background.gold,
  };
}

/** Origin feats other than Magic Initiate: the background's, and one of choice for some species. */
function originFeatNames(build: Build, profile: QuestionnaireResult): string[] {
  const { feat } = BACKGROUNDS[profile.background];
  const names = typeof feat === 'string' ? [feat] : [];
  if (speciesFor(profile.species, profile.lineage).originFeat) {
    names.push(build.originFeats.find((name) => !names.includes(name))!);
  }
  return names;
}

function abilitiesAndFeats(
  build: Build,
  profile: QuestionnaireResult,
  level: number,
): { scores: Record<Ability, number>; feats: Feature[] } {
  const scores = { ...build.abilities };
  const { abilities } = BACKGROUNDS[profile.background];
  const [first, second] = build.abilityPriority.filter((a) => abilities.includes(a));
  scores[first] += 2;
  scores[second] += 1;

  const feats = build.feats
    .filter((feat) => feat.level <= level)
    .map((feat): Feature => {
      const options = build.abilityPriority.filter((a) => feat.abilities?.includes(a) ?? true);
      const raised = new Map<Ability, number>();
      for (let point = 0; point < feat.points; point++) {
        const ability = abilityToRaise(options, scores, feat.max);
        scores[ability]++;
        raised.set(ability, (raised.get(ability) ?? 0) + 1);
      }
      const increases = [...raised].map(([a, by]) => `${ABILITY_NAMES[a]} +${by}`).join(', ');
      return {
        name: feat.name,
        level: feat.level,
        text: [`${increases}.`, feat.text].filter(Boolean).join('\n'),
      };
    });

  const bonus = build.rules.abilityBonus;
  if (bonus && level >= bonus.level) {
    for (const ability of bonus.abilities) {
      scores[ability] = Math.max(
        scores[ability],
        Math.min(scores[ability] + bonus.amount, bonus.max),
      );
    }
  }
  return { scores, feats };
}

/**
 * Looks at the two most important abilities that aren't at their maximum yet: an odd score goes
 * first, because one point then raises its modifier. Otherwise the most important one.
 */
function abilityToRaise(
  options: readonly Ability[],
  scores: Record<Ability, number>,
  max: number,
): Ability {
  const open = options.filter((a) => scores[a] < max);
  return open.slice(0, 2).find((a) => scores[a] % 2 === 1) ?? open[0];
}

/** Fixed skills first, then the choices with the shortest lists, so that no choice is wasted. */
function proficientSkills(
  build: Build,
  profile: QuestionnaireResult,
  originFeats: readonly string[],
  level: number,
): Set<Skill> {
  const all = Object.keys(SKILLS) as Skill[];
  const { skill } = speciesFor(profile.species, profile.lineage);
  const extra = originFeats.reduce((sum, feat) => sum + (ORIGIN_FEATS[feat].skills ?? 0), 0);
  const choices: { from: readonly Skill[]; count: number; level: number }[] = [
    ...(skill && skill !== 'any' ? [{ from: skill, count: 1, level: 1 }] : []),
    ...build.rules.skillChoices.map((c) => ({ ...c, from: build.rules.skillOptions })),
    { from: all, count: extra + (skill === 'any' ? 1 : 0), level: 1 },
  ];

  const taken = new Set<Skill>(BACKGROUNDS[profile.background].skills);
  const known = new Set(taken);
  for (const choice of choices) {
    const picks = build.skillPriority
      .filter((s) => choice.from.includes(s) && !taken.has(s))
      .slice(0, choice.count);
    for (const pick of picks) {
      taken.add(pick);
      if (choice.level <= level) {
        known.add(pick);
      }
    }
  }
  return known;
}
