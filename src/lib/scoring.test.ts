import { describe, it, expect } from 'vitest';
import {
  normalizeAnswer,
  isAnswerCorrect,
  rawScoreToBand,
  scoreTest,
} from '@/lib/scoring';
import type { Test, UserAnswers } from '@/types';

describe('normalizeAnswer', () => {
  it('lowercases and trims', () => {
    expect(normalizeAnswer('  HoNeY ')).toBe('honey');
  });

  it('collapses internal whitespace', () => {
    expect(normalizeAnswer('fifty   thousand')).toBe('fifty thousand');
  });

  it('strips surrounding punctuation and quotes', () => {
    expect(normalizeAnswer('"Friday."')).toBe('friday');
    expect(normalizeAnswer('east,')).toBe('east');
  });

  it('strips commas so multi-select keys compare correctly', () => {
    // MC choose-two stores the sorted, comma-joined keys e.g. "C,E"
    expect(normalizeAnswer('C,E')).toBe('ce');
  });
});

describe('isAnswerCorrect', () => {
  it('matches any accepted variant', () => {
    expect(isAnswerCorrect('16 May', ['16 May', 'May 16'])).toBe(true);
    expect(isAnswerCorrect('may 16', ['16 May', 'May 16'])).toBe(true);
  });

  it('accepts spelled-out numbers when listed', () => {
    expect(isAnswerCorrect('ten', ['10', 'ten'])).toBe(true);
  });

  it('is case- and punctuation-insensitive', () => {
    expect(isAnswerCorrect('  Honey ', ['honey'])).toBe(true);
  });

  it('rejects an empty answer', () => {
    expect(isAnswerCorrect('', ['honey'])).toBe(false);
    expect(isAnswerCorrect('   ', ['honey'])).toBe(false);
  });

  it('rejects a wrong answer', () => {
    expect(isAnswerCorrect('west', ['east'])).toBe(false);
  });

  it('matches a sorted multi-select key', () => {
    expect(isAnswerCorrect('C,E', ['C,E'])).toBe(true);
  });
});

describe('rawScoreToBand', () => {
  it('maps boundary raw scores to official bands', () => {
    expect(rawScoreToBand(40)).toBe(9.0);
    expect(rawScoreToBand(39)).toBe(9.0);
    expect(rawScoreToBand(37)).toBe(8.5);
    expect(rawScoreToBand(35)).toBe(8.0);
    expect(rawScoreToBand(30)).toBe(7.0);
    expect(rawScoreToBand(23)).toBe(6.0);
    expect(rawScoreToBand(16)).toBe(5.0);
  });

  it('handles a zero score', () => {
    expect(rawScoreToBand(0)).toBe(0);
  });
});

describe('scoreTest', () => {
  const test: Pick<Test, 'id' | 'answerKey' | 'totalQuestions'> = {
    id: 99,
    totalQuestions: 4,
    answerKey: {
      '1': ['honey'],
      '2': ['10', 'ten'],
      '3': ['C,E'],
      '4': ['east'],
    },
  };

  it('counts correct answers across variants and selects', () => {
    const answers: UserAnswers = {
      '1': 'Honey',
      '2': 'ten',
      '3': 'C,E',
      '4': 'west', // wrong
    };
    const result = scoreTest(test, answers);
    expect(result.correct).toBe(3);
    expect(result.total).toBe(4);
    expect(result.breakdown['4'].correct).toBe(false);
    expect(result.breakdown['1'].correct).toBe(true);
    expect(result.testId).toBe(99);
  });

  it('treats missing answers as incorrect', () => {
    const result = scoreTest(test, {});
    expect(result.correct).toBe(0);
  });
});
