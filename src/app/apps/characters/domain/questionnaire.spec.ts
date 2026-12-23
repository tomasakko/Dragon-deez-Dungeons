import { followAnswers } from './questionnaire';
import type { QuestionnaireResult } from './questionnaire';

/** Every way through the questionnaire, from the given answers on. */
function everyResult(given: string[]): QuestionnaireResult[] {
  const next = followAnswers(given);
  if ('result' in next) {
    return [next.result];
  }
  const { options } = next.step.question;
  return (options?.map((o) => o.text) ?? ['typed']).flatMap((a) => everyResult([...given, a]));
}

const WHO = ['Elara', 'Female', 'Dwarf', '120', 'Neutral Good'];
const SOLDIER = [
  'I lived outside the safe city walls, my life being defined by physical exertion',
  'By bearing arms and standing firm on the frontlines or city walls',
  'I marched in a standing army, fighting on distant battlefields',
];

describe('questionnaire', () => {
  it('starts with the name', () => {
    expect(followAnswers([])).toMatchObject({
      step: { section: 'Who are you?', question: { text: 'Name', input: 'text' } },
    });
  });

  it('asks a follow-up question only for species that have one', () => {
    expect(followAnswers(['Elara', 'Female', 'Dwarf'])).toMatchObject({
      step: { question: { text: 'Age' } },
    });
    expect(followAnswers(['Elara', 'Female', 'Elf'])).toMatchObject({
      step: { question: { text: 'What Elvish subrace are you?' } },
    });
  });

  it('keeps the species follow-up as the lineage', () => {
    const [result] = everyResult(['Elara', 'Female', 'Elf', 'Drow', '120', 'Neutral']);
    expect(result).toMatchObject({ species: 'Elf', lineage: 'Drow', age: '120' });
  });

  it('leads to a background and a class build, with the answers that led there', () => {
    const { result } = followAnswers([
      ...WHO,
      ...SOLDIER,
      'I stand between danger and my allies, absorbing attacks and holding the frontline',
      'I trust in my physical prowess to defend my allies',
      'With an intense rage I am able to greatly reduce the damage enemies try to inflict on me',
    ]) as { result: QuestionnaireResult };
    expect(result).toMatchObject({
      name: 'Elara',
      lineage: '',
      background: 'Soldier',
      build: 'Tank Barbarian',
    });
    expect(result.answers).toHaveLength(6);
    expect(result.answers[2]).toEqual({
      question: 'Where did you serve in your duties?',
      answer: SOLDIER[2],
    });
  });

  it('ends every path in one of the 16 backgrounds and 40 builds', () => {
    const results = everyResult(WHO);
    expect(results.every((r) => r.background && r.build)).toBe(true);
    expect(new Set(results.map((r) => r.background)).size).toBe(16);
    expect(new Set(results.map((r) => r.build)).size).toBe(40);
  });

  it('refuses an answer that is not an option', () => {
    expect(() => followAnswers(['Elara', 'Female', 'Dragon'])).toThrowError(
      '"Dragon" is not an answer to "Species"',
    );
  });
});
