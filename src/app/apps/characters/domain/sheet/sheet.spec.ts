import type { QuestionnaireResult } from '../questionnaire';
import { BACKGROUNDS } from './backgrounds';
import { MAX_LEVEL } from './rules';
import { characterSheet, hasSheet } from './sheet';
import type { CharacterSheet } from './sheet';

/** Every species with every answer to its follow-up question. */
const SPECIES: [string, string][] = [
  ...['Heavenly Wings', 'Inner Radiance', 'Necrotic Shroud'].map((l) => ['Aasimar', l]),
  ...['Black - Acid', 'Gold - Fire'].map((l) => ['Dragonborn', l]),
  ['Dwarf', ''],
  ...['Drow', 'High Elf', 'Wood Elf'].map((l) => ['Elf', l]),
  ...['Rock Gnome', 'Forest Gnome'].map((l) => ['Gnome', l]),
  ...['Cloud', 'Fire', 'Frost', 'Hill', 'Stone', 'Storm'].map((g) => ['Goliath', `${g} Giant`]),
  ['Halfling', ''],
  ['Human', ''],
  ['Orc', ''],
  ...['Abyssal', 'Chthonic', 'Infernal'].map((l) => ['Tiefling', l]),
] as [string, string][];

function sheet(level: number, changes: Partial<QuestionnaireResult> = {}): CharacterSheet {
  const profile: QuestionnaireResult = {
    name: 'Brakka',
    gender: 'Female',
    species: 'Orc',
    lineage: '',
    age: '30',
    alignment: 'Neutral',
    background: 'Soldier',
    build: 'Tank Barbarian',
    answers: [],
    ...changes,
  };
  return characterSheet(profile, level)!;
}

const scores = (s: CharacterSheet) => s.abilities.map((a) => a.score);
const proficient = (s: CharacterSheet) => s.skills.filter((k) => k.proficient).map((k) => k.name);
const features = (s: CharacterSheet) => s.sections.flatMap((x) => x.features.map((f) => f.name));

describe('character sheet', () => {
  it('has no sheet for a build that is not written yet', () => {
    expect(hasSheet('Tank Barbarian')).toBe(true);
    expect(hasSheet('Thief Rogue')).toBe(false);
  });

  it('works out a level 1 Tank Barbarian', () => {
    const s = sheet(1);
    expect(scores(s)).toEqual([17, 14, 16, 8, 10, 8]);
    expect(s).toMatchObject({
      subclass: null,
      proficiencyBonus: 2,
      armorClass: 17,
      hitPoints: 15,
      hitDice: '1d12',
      speed: 30,
      initiative: 2,
    });
    expect(s.attacks.map((a) => [a.name, a.toHit, a.damage])).toEqual([
      ['Longsword', 5, '1d8 + 3 Slashing'],
      ['Handaxe', 5, '1d6 + 3 Slashing'],
    ]);
    expect(proficient(s)).toEqual(['Athletics', 'Intimidation', 'Perception', 'Survival']);
  });

  it('works out a level 20 Tank Barbarian', () => {
    const s = sheet(20);
    expect(scores(s)).toEqual([25, 14, 24, 8, 10, 8]);
    expect(s).toMatchObject({
      subclass: 'Path of the Wild Heart',
      proficiencyBonus: 6,
      armorClass: 21,
      // 12 + 19 x 7, 20 x 7 for Constitution, 40 from Boon of Fortitude.
      hitPoints: 325,
      speed: 40,
    });
    expect(s.attacks).toHaveLength(4);
    expect(s.attacks[0]).toMatchObject({ toHit: 13, note: '+4 while raging' });
  });

  it('gains each ability score increase at its own level', () => {
    const strengthAndConstitution = [3, 4, 8, 12, 16, 19].map((level) => {
      const [str, , con] = scores(sheet(level));
      return [str, con];
    });
    expect(strengthAndConstitution).toEqual([
      [17, 16],
      [18, 16],
      [20, 16],
      [20, 18],
      [20, 20],
      [21, 20],
    ]);
  });

  it('adds what the species gives', () => {
    expect(sheet(5, { species: 'Dwarf' }).hitPoints).toBe(sheet(5).hitPoints + 5);
    expect(sheet(1, { species: 'Goliath', lineage: 'Hill Giant' }).speed).toBe(35);
    expect(sheet(1, { species: 'Elf', lineage: 'Drow' }).darkvision).toBe(120);
    const elf = (level: number) => features(sheet(level, { species: 'Elf', lineage: 'Drow' }));
    expect(elf(2)).not.toContain('Elven Lineage (Drow): Faerie Fire');
    expect(elf(3)).toContain('Elven Lineage (Drow): Faerie Fire');
  });

  it('adds what the background gives', () => {
    expect(sheet(5, { background: 'Farmer' }).hitPoints).toBe(sheet(5).hitPoints + 10);
    expect(sheet(5, { background: 'Criminal' }).initiative).toBe(5);
    expect(features(sheet(1, { background: 'Acolyte' }))).toContain('Magic Initiate (Cleric)');
  });

  it('gives a Human a second Origin feat that differs from the background one', () => {
    expect(features(sheet(1, { species: 'Human' }))).toContain('Tough');
    expect(features(sheet(1, { species: 'Human', background: 'Farmer' }))).toEqual(
      expect.arrayContaining(['Tough', 'Alert']),
    );
  });

  it('is complete and never gets worse, for every species, background and level', () => {
    for (const [species, lineage] of SPECIES) {
      for (const background of Object.keys(BACKGROUNDS)) {
        let previous: CharacterSheet | null = null;
        for (let level = 1; level <= MAX_LEVEL; level++) {
          const s = sheet(level, { species, lineage, background });
          const label = `${species} ${lineage} ${background} ${level}`;
          const skilled = ['Charlatan', 'Noble', 'Scribe'].includes(background) ? 3 : 0;
          const skill = species === 'Human' || species === 'Elf' ? 1 : 0;
          expect(proficient(s).length, label).toBe(4 + skilled + skill + (level >= 3 ? 1 : 0));
          expect(JSON.stringify(s), label).not.toMatch(/undefined|NaN/);
          if (previous) {
            expect(s.hitPoints, label).toBeGreaterThan(previous.hitPoints);
            expect(s.armorClass, label).toBeGreaterThanOrEqual(previous.armorClass);
            expect(proficient(s), label).toEqual(expect.arrayContaining(proficient(previous)));
          }
          previous = s;
        }
      }
    }
  });
});
