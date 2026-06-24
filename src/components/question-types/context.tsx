'use client';

import * as React from 'react';
import type { TestResult, UserAnswers } from '@/types';

export interface QuestionEngineContextValue {
  answers: UserAnswers;
  setAnswer: (q: number, value: string) => void;
  /** After submission, inputs lock and show correctness. */
  readOnly: boolean;
  result?: TestResult;
  /** Register a question's DOM node so the navigator can scroll to it. */
  registerQuestion: (q: number, el: HTMLElement | null) => void;
  /** Currently focused question (drives the active highlight). */
  activeQuestion?: number;
  setActiveQuestion: (q: number) => void;
}

const QuestionEngineContext = React.createContext<QuestionEngineContextValue | null>(null);

export function QuestionEngineProvider({
  value,
  children,
}: {
  value: QuestionEngineContextValue;
  children: React.ReactNode;
}) {
  return (
    <QuestionEngineContext.Provider value={value}>{children}</QuestionEngineContext.Provider>
  );
}

export function useQuestionEngine(): QuestionEngineContextValue {
  const ctx = React.useContext(QuestionEngineContext);
  if (!ctx) {
    throw new Error('useQuestionEngine must be used within a QuestionEngineProvider');
  }
  return ctx;
}

/** Correctness for a question once results exist: 'right' | 'wrong' | undefined. */
export function useCorrectness(q: number): 'right' | 'wrong' | undefined {
  const { result } = useQuestionEngine();
  if (!result) return undefined;
  const entry = result.breakdown[String(q)];
  if (!entry) return undefined;
  return entry.correct ? 'right' : 'wrong';
}
