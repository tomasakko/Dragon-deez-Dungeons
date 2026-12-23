import { fromSaved, toEnvelope } from '../../../../shared/storage/persisted-state';
import { BUILD_NAMES, followAnswers } from '../questionnaire';
import type { QuestionnaireResult } from '../questionnaire';
import { MAX_LEVEL, buildEdits, contentAt, finishedLevels, levelToShow } from './build-levels';
import type { BuildLevels } from './build-levels';
import { BUILDS_SCHEMA } from './builds-schema';
import { characterSheet } from './sheet';

const { field, finished, addItem, itemValue, removeItem } = buildEdits;

/** Level 1: 15 Hit Points and a Longsword. Level 3: 35 Hit Points. */
function filledIn(): BuildLevels {
  let levels = field({}, 1, 'hitPoints', '15');
  levels = addItem(levels, 1, 'attacks', 'sword');
  levels = itemValue(levels, 1, 'attacks', 'sword', 'name', 'Longsword');
  return field(levels, 3, 'hitPoints', '35');
}
const attacks = (levels: BuildLevels, level: number) =>
  contentAt(levels, level).items.attacks.map((item) => item.values['name']);
const hitPoints = (levels: BuildLevels, level: number) => contentAt(levels, level).fields.hitPoints;

describe('build levels', () => {
  it('carries a level on until a later level changes it', () => {
    const levels = filledIn();
    expect([1, 2, 3, 20].map((level) => hitPoints(levels, level))).toEqual([
      '15',
      '15',
      '35',
      '35',
    ]);
    expect(attacks(levels, 20)).toEqual(['Longsword']);
  });

  it('passes a correction on to the later levels that did not change it', () => {
    const levels = field(filledIn(), 1, 'hitPoints', '16');
    expect([1, 2, 3].map((level) => hitPoints(levels, level))).toEqual(['16', '16', '35']);
  });

  it('can clear a value from a level on', () => {
    const levels = field(filledIn(), 2, 'hitPoints', '');
    expect([1, 2, 3].map((level) => hitPoints(levels, level))).toEqual(['15', '', '35']);
  });

  it('stores nothing for a value that is typed back to the level before', () => {
    const levels = field(field(filledIn(), 2, 'hitPoints', '20'), 2, 'hitPoints', '15');
    expect(levels[2]?.fields).toEqual({});
  });

  it('changes a line from a level on, and keeps its place', () => {
    let levels = addItem(filledIn(), 1, 'attacks', 'axe');
    levels = itemValue(levels, 1, 'attacks', 'axe', 'name', 'Handaxe');
    levels = itemValue(levels, 5, 'attacks', 'sword', 'name', 'Longsword +1');
    expect(attacks(levels, 4)).toEqual(['Longsword', 'Handaxe']);
    expect(attacks(levels, 5)).toEqual(['Longsword +1', 'Handaxe']);
  });

  it('removes a line from a level on, also where a later level had changed it', () => {
    let levels = itemValue(filledIn(), 5, 'attacks', 'sword', 'name', 'Longsword +1');
    levels = removeItem(levels, 3, 'attacks', 'sword');
    expect([2, 3, 5].map((level) => attacks(levels, level))).toEqual([['Longsword'], [], []]);
  });

  it('only offers finished levels', () => {
    const levels = finished(finished(filledIn(), 1, true), 3, true);
    expect(finishedLevels(levels)).toEqual([1, 3]);
    expect(finishedLevels(undefined)).toEqual([]);
    expect(levelToShow([1, 3], 2)).toBe(1);
    expect(levelToShow([3, 5], 1)).toBe(3);
    expect(levelToShow([], 1)).toBeNull();
  });

  it('reads back a saved or downloaded file', () => {
    const builds = {
      'Tank Barbarian': finished(removeItem(filledIn(), 4, 'attacks', 'sword'), 1, true),
    };
    const file: unknown = JSON.parse(JSON.stringify(toEnvelope(BUILDS_SCHEMA, builds)));
    expect(fromSaved(BUILDS_SCHEMA, file)).toEqual(builds);
  });
});

/** Every way through the questions about the character and their life, up to the class build. */
function everyProfile(given: string[]): QuestionnaireResult[] {
  const next = followAnswers(given);
  if ('result' in next) {
    return [next.result];
  }
  const { text, options } = next.step.question;
  const answers = options?.map((o) => o.text) ?? ['5'];
  const first = ['Gender', 'Alignment'].includes(text) || given.length > 9;
  return (first ? answers.slice(0, 1) : answers).flatMap((a) => everyProfile([...given, a]));
}

describe('character sheet', () => {
  it('knows all 40 builds', () => {
    expect(BUILD_NAMES).toHaveLength(40);
    expect(BUILD_NAMES[0]).toBe('Offensive Barbarian');
  });

  it('adds species and background without touching what was typed', () => {
    const levels = filledIn();
    const profiles = everyProfile([]);
    expect(new Set(profiles.map((p) => p.species)).size).toBe(10);
    expect(new Set(profiles.map((p) => p.background)).size).toBe(16);
    for (const profile of profiles) {
      const sheet = characterSheet(profile, levels, MAX_LEVEL);
      expect(sheet.content).toEqual(contentAt(levels, MAX_LEVEL));
      for (const { name, text } of sheet.additions.flatMap((a) => a.entries)) {
        expect(`${name} ${text}`, JSON.stringify(profile)).not.toContain('undefined');
      }
    }
  });
});
