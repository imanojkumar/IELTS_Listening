import type { AnswerKey, Test, TestResult, UserAnswers } from '@/types';

/**
 * Normalise a free-text answer for comparison:
 *  - trim + collapse internal whitespace
 *  - lowercase
 *  - strip surrounding punctuation and articles that examiners ignore
 *
 * Kept deliberately conservative so we don't over-accept. Multiple accepted
 * spellings should be listed explicitly in the answer key.
 */
export function normalizeAnswer(value: string): string {
  return value
    .toLowerCase()
    .replace(/[“”"'’.,;:!?()]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** True if a user's answer matches any accepted answer for that question. */
export function isAnswerCorrect(userValue: string, accepted: string[]): boolean {
  if (!userValue) return false;
  const normalizedUser = normalizeAnswer(userValue);
  if (!normalizedUser) return false;
  return accepted.some((a) => normalizeAnswer(a) === normalizedUser);
}

/**
 * Official IELTS Listening raw-score → band conversion.
 * (The same table applies to Academic and General Training listening.)
 */
export function rawScoreToBand(correct: number): number {
  const table: Array<[min: number, band: number]> = [
    [39, 9.0],
    [37, 8.5],
    [35, 8.0],
    [33, 7.5],
    [30, 7.0],
    [27, 6.5],
    [23, 6.0],
    [19, 5.5],
    [16, 5.0],
    [13, 4.5],
    [10, 4.0],
    [8, 3.5],
    [6, 3.0],
    [4, 2.5],
    [3, 2.0],
    [2, 1.5],
    [1, 1.0],
  ];
  for (const [min, band] of table) {
    if (correct >= min) return band;
  }
  return 0;
}

/** Score a completed test against its embedded answer key. */
export function scoreTest(
  test: Pick<Test, 'id' | 'answerKey' | 'totalQuestions'>,
  answers: UserAnswers,
): TestResult {
  const key: AnswerKey = test.answerKey;
  const breakdown: TestResult['breakdown'] = {};
  let correct = 0;

  for (const qStr of Object.keys(key)) {
    const accepted = key[qStr] ?? [];
    const user = answers[qStr] ?? '';
    const ok = isAnswerCorrect(user, accepted);
    if (ok) correct += 1;
    breakdown[qStr] = { user, accepted, correct: ok };
  }

  return {
    testId: test.id,
    correct,
    total: test.totalQuestions,
    band: rawScoreToBand(correct),
    breakdown,
    submittedAt: Date.now(),
  };
}
