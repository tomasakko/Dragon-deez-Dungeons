import type { QuestionnaireResult } from '../questionnaire';
import { BACKGROUNDS } from './backgrounds';
import { contentAt } from './build-levels';
import type { BuildLevels, SheetContent } from './build-levels';
import { ORIGIN_FEATS } from './feats';
import { speciesFor } from './species';

/**
 * What a character's species and background add below the premade sheet. They only add text: the
 * numbers on the sheet stay exactly as they were typed.
 */
export interface CharacterSheet {
  level: number;
  build: string;
  content: SheetContent;
  additions: { title: string; entries: { name: string; text: string }[] }[];
}

export function characterSheet(
  profile: QuestionnaireResult,
  levels: BuildLevels,
  level: number,
): CharacterSheet {
  const species = speciesFor(profile.species, profile.lineage);
  const background = BACKGROUNDS[profile.background];
  return {
    level,
    build: profile.build,
    content: contentAt(levels, level),
    additions: [
      {
        title: `Species: ${profile.species}`,
        entries: [
          { name: 'Size and Speed', text: `${species.size}, ${species.speed} feet` },
          ...species.traits.filter((trait) => trait.level <= level),
        ],
      },
      {
        title: `Background: ${profile.background}`,
        entries: [
          { name: 'Skill Proficiencies', text: background.skills.join(' and ') },
          { name: 'Tool Proficiency', text: background.tool },
          { name: `Feat: ${background.feat}`, text: ORIGIN_FEATS[background.feat] },
          { name: 'Equipment', text: `${background.gear.join(', ')}, ${background.gold} GP` },
        ],
      },
    ],
  };
}
