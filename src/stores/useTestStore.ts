'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type {
  QuestionNumber,
  QuestionStatus,
  Test,
  TestProgress,
  TestResult,
} from '@/types';
import { scoreTest } from '@/lib/scoring';

interface TestStore {
  /** Progress for every test the user has touched, keyed by testId. */
  progress: Record<number, TestProgress>;

  /** Lazily create a progress record the first time a test is opened. */
  ensureTest: (testId: number) => void;
  setAnswer: (testId: number, q: QuestionNumber, value: string) => void;
  visit: (testId: number, q: QuestionNumber) => void;
  setCurrent: (testId: number, q: QuestionNumber) => void;
  toggleReview: (testId: number, q: QuestionNumber) => void;
  submit: (test: Test) => TestResult;
  reset: (testId: number) => void;

  getProgress: (testId: number) => TestProgress | undefined;
  getStatus: (testId: number, q: QuestionNumber) => QuestionStatus;
  getAnsweredCount: (testId: number) => number;
}

function freshProgress(testId: number): TestProgress {
  return {
    testId,
    answers: {},
    visited: [],
    markedForReview: [],
    currentQuestion: 1,
    startedAt: Date.now(),
  };
}

export const useTestStore = create<TestStore>()(
  persist(
    (set, get) => ({
      progress: {},

      ensureTest: (testId) =>
        set((state) => {
          if (state.progress[testId]) return state;
          return { progress: { ...state.progress, [testId]: freshProgress(testId) } };
        }),

      setAnswer: (testId, q, value) =>
        set((state) => {
          const p = state.progress[testId] ?? freshProgress(testId);
          const visited = p.visited.includes(q) ? p.visited : [...p.visited, q];
          return {
            progress: {
              ...state.progress,
              [testId]: {
                ...p,
                visited,
                answers: { ...p.answers, [q]: value },
              },
            },
          };
        }),

      visit: (testId, q) =>
        set((state) => {
          const p = state.progress[testId] ?? freshProgress(testId);
          if (p.visited.includes(q)) return state;
          return {
            progress: {
              ...state.progress,
              [testId]: { ...p, visited: [...p.visited, q] },
            },
          };
        }),

      setCurrent: (testId, q) =>
        set((state) => {
          const p = state.progress[testId] ?? freshProgress(testId);
          const visited = p.visited.includes(q) ? p.visited : [...p.visited, q];
          return {
            progress: {
              ...state.progress,
              [testId]: { ...p, currentQuestion: q, visited },
            },
          };
        }),

      toggleReview: (testId, q) =>
        set((state) => {
          const p = state.progress[testId] ?? freshProgress(testId);
          const marked = p.markedForReview.includes(q)
            ? p.markedForReview.filter((x) => x !== q)
            : [...p.markedForReview, q];
          return {
            progress: {
              ...state.progress,
              [testId]: { ...p, markedForReview: marked },
            },
          };
        }),

      submit: (test) => {
        const p = get().progress[test.id] ?? freshProgress(test.id);
        const result = scoreTest(test, p.answers);
        set((state) => ({
          progress: {
            ...state.progress,
            [test.id]: { ...p, submittedAt: result.submittedAt, result },
          },
        }));
        return result;
      },

      reset: (testId) =>
        set((state) => ({
          progress: { ...state.progress, [testId]: freshProgress(testId) },
        })),

      getProgress: (testId) => get().progress[testId],

      getStatus: (testId, q) => {
        const p = get().progress[testId];
        if (!p) return 'unvisited';
        if (p.markedForReview.includes(q)) return 'review';
        const a = p.answers[String(q)];
        if (a !== undefined && a !== '') return 'answered';
        if (p.visited.includes(q)) return 'visited';
        return 'unvisited';
      },

      getAnsweredCount: (testId) => {
        const p = get().progress[testId];
        if (!p) return 0;
        return Object.values(p.answers).filter((v) => v !== undefined && v !== '').length;
      },
    }),
    {
      name: 'ielts-listening-progress',
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ progress: state.progress }),
    },
  ),
);
