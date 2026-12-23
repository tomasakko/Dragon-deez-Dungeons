import { fromSaved, toEnvelope } from '../../../shared/storage/persisted-state';
import { blankStatblock } from '../../../shared/creatures/statblock-view/statblock-edits';
import type { CharactersState, QuestionnaireCharacter, StatblockCharacter } from './model';
import { CHARACTERS_SCHEMA } from './schema';

const state: CharactersState = {
  characters: [
    { id: 'a', kind: 'statblock', statblock: blankStatblock('Bandit'), baseCreature: 'MM-bandit' },
    { id: 'b', kind: 'statblock', statblock: blankStatblock('Guard') },
    {
      id: 'c',
      kind: 'questionnaire',
      profile: {
        name: 'Elara',
        gender: 'Female',
        species: 'Elf',
        lineage: 'Drow',
        age: '120',
        alignment: 'Neutral',
        background: 'Criminal',
        build: 'Thief Rogue',
        answers: [{ question: 'What was your life like?', answer: 'In the shadows' }],
      },
      level: 5,
    },
  ],
};

describe('characters saved data', () => {
  it('reads back what it saved', () => {
    expect(fromSaved(CHARACTERS_SCHEMA, toEnvelope(CHARACTERS_SCHEMA, state))).toEqual(state);
  });

  it('keeps the statblocks saved by version 1', () => {
    const characters = state.characters.filter((c) => c.kind === 'statblock');
    const saved = { schema: 'characters', version: 1, savedAt: 0, data: { characters } };
    expect(fromSaved(CHARACTERS_SCHEMA, saved)).toEqual({ characters });
  });

  it('starts questionnaire characters saved by version 2 at level 1', () => {
    const { level: _, ...character } = state.characters[2] as QuestionnaireCharacter;
    const saved = {
      schema: 'characters',
      version: 2,
      savedAt: 0,
      data: { characters: [character] },
    };
    expect(fromSaved(CHARACTERS_SCHEMA, saved)).toEqual({
      characters: [{ ...character, level: 1 }],
    });
  });

  it('fills in missing statblock fields', () => {
    const saved = { characters: [{ id: 'a', kind: 'statblock', statblock: { name: 'Old' } }] };
    const character = fromSaved(CHARACTERS_SCHEMA, saved).characters[0] as StatblockCharacter;
    expect(character.statblock.name).toBe('Old');
    expect(character.statblock.abilities.str).toBe(10);
    expect(character.statblock.traits).toEqual([]);
  });

  it('leaves out characters of an unknown kind', () => {
    const saved = {
      characters: [{ id: 'x', kind: 'sheet', sheet: { name: 'Elara' } }, state.characters[0]],
    };
    expect(fromSaved(CHARACTERS_SCHEMA, saved).characters).toEqual([state.characters[0]]);
  });

  it('rejects broken data', () => {
    expect(() => fromSaved(CHARACTERS_SCHEMA, {})).toThrowError('No characters in file');
    expect(() =>
      fromSaved(CHARACTERS_SCHEMA, { characters: [{ kind: 'statblock' }] }),
    ).toThrowError('Invalid character data');
    expect(() =>
      fromSaved(CHARACTERS_SCHEMA, { characters: [state.characters[0], state.characters[0]] }),
    ).toThrowError('Two characters have the same id');
  });
});
