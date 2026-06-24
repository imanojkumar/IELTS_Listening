/**
 * Core domain model for the IELTS Listening platform.
 *
 * A `Test` is a pure data object (loaded from JSON) that fully describes a
 * 40-question, 4-section listening test. Every question type is modelled as a
 * discriminated union member of `QuestionBlock`, so the renderer can switch on
 * `block.type` with full type-safety and new types can be added in one place.
 */

export type QuestionType =
  | 'form_completion'
  | 'note_completion'
  | 'table_completion'
  | 'summary_completion'
  | 'sentence_completion'
  | 'multiple_choice'
  | 'matching'
  | 'map_labeling'
  | 'diagram_labeling';

/** Question numbers are global to a test (1–40). */
export type QuestionNumber = number;

/* ------------------------------------------------------------------ *
 * Shared building blocks
 * ------------------------------------------------------------------ */

export interface BlockBase {
  type: QuestionType;
  /** e.g. "Complete the form below." */
  instructions?: string;
  /** e.g. "Write ONE WORD AND/OR A NUMBER for each answer." */
  wordLimit?: string;
}

/** A bank of lettered options (A, B, C …) reused by matching / labeling / mc. */
export interface OptionItem {
  key: string; // "A" | "B" | ...
  text: string;
}

/* ------------------------------------------------------------------ *
 * Completion family
 * ------------------------------------------------------------------ */

/** form_completion — label : blank rows (e.g. a booking form). */
export interface FormCompletionBlock extends BlockBase {
  type: 'form_completion';
  heading?: string;
  rows: Array<{
    q: QuestionNumber;
    label: string;
    /** Static text rendered before the input, e.g. "$" or "Room". */
    prefix?: string;
    /** Static text rendered after the input, e.g. "per night". */
    suffix?: string;
  }>;
}

/** note_completion — headed notes with inline blanks. */
export interface NoteItem {
  /** Present ⇒ this line contains a blank. */
  q?: QuestionNumber;
  before?: string;
  after?: string;
  /** A static line with no blank. */
  text?: string;
}
export interface NoteCompletionBlock extends BlockBase {
  type: 'note_completion';
  heading?: string;
  groups: Array<{
    subheading?: string;
    items: NoteItem[];
  }>;
}

/** table_completion — a grid where some cells are blanks. */
export interface TableCell {
  text?: string;
  q?: QuestionNumber;
  before?: string;
  after?: string;
}
export interface TableCompletionBlock extends BlockBase {
  type: 'table_completion';
  heading?: string;
  columns: string[];
  rows: TableCell[][];
}

/** summary_completion — a paragraph with inline blanks, optional word bank. */
export type SummarySegment =
  | { text: string }
  | { q: QuestionNumber; before?: string; after?: string };
export interface SummaryCompletionBlock extends BlockBase {
  type: 'summary_completion';
  title?: string;
  segments: SummarySegment[];
  /** When present, blanks become a select from this lettered bank. */
  wordBank?: OptionItem[];
}

/** sentence_completion — a list of sentences each with one blank. */
export interface SentenceCompletionBlock extends BlockBase {
  type: 'sentence_completion';
  items: Array<{ q: QuestionNumber; before: string; after?: string }>;
}

/* ------------------------------------------------------------------ *
 * Selection family
 * ------------------------------------------------------------------ */

/** multiple_choice — radio (single) or checkbox (choose N). */
export interface MultipleChoiceBlock extends BlockBase {
  type: 'multiple_choice';
  questions: Array<{
    q: QuestionNumber;
    prompt: string;
    options: OptionItem[];
    /** Number of options to select; defaults to 1. */
    selectCount?: number;
  }>;
}

/** matching — match each prompt to a letter from the options bank. */
export interface MatchingBlock extends BlockBase {
  type: 'matching';
  prompt?: string;
  options: OptionItem[];
  questions: Array<{ q: QuestionNumber; text: string }>;
}

/* ------------------------------------------------------------------ *
 * Visual family (map / diagram)
 * ------------------------------------------------------------------ */

interface LabelingBlockBase extends BlockBase {
  /** Path under /public, e.g. "/images/test01/map1.svg". */
  image: string;
  imageAlt?: string;
  /** Optional lettered bank. When omitted, answers are typed words. */
  options?: OptionItem[];
  questions: Array<{ q: QuestionNumber; text: string }>;
}
export interface MapLabelingBlock extends LabelingBlockBase {
  type: 'map_labeling';
}
export interface DiagramLabelingBlock extends LabelingBlockBase {
  type: 'diagram_labeling';
}

/* ------------------------------------------------------------------ *
 * Union + containers
 * ------------------------------------------------------------------ */

export type QuestionBlock =
  | FormCompletionBlock
  | NoteCompletionBlock
  | TableCompletionBlock
  | SummaryCompletionBlock
  | SentenceCompletionBlock
  | MultipleChoiceBlock
  | MatchingBlock
  | MapLabelingBlock
  | DiagramLabelingBlock;

export interface Section {
  section: 1 | 2 | 3 | 4 | number;
  title: string;
  /** Inclusive global question range, e.g. [1, 10]. */
  range: [QuestionNumber, QuestionNumber];
  context?: string;
  /** One section may mix several block types (real IELTS does). */
  blocks: QuestionBlock[];
}

/** Acceptable answers per question — values are OR-ed (any match scores). */
export type AnswerKey = Record<string, string[]>;

export interface Test {
  id: number;
  slug: string;
  title: string;
  description?: string;
  /** Path under /public, e.g. "/audio/test01.mp3". */
  audio: string;
  durationMinutes: number;
  totalQuestions: number;
  /** Optional difficulty tag used on the home cards. */
  level?: 'Easy' | 'Medium' | 'Hard';
  sections: Section[];
  answerKey: AnswerKey;
}

/** Lightweight card metadata used by the home grid (no question payload). */
export interface TestSummary {
  id: number;
  slug: string;
  title: string;
  description?: string;
  durationMinutes: number;
  totalQuestions: number;
  sectionCount: number;
  level?: Test['level'];
}

/* ------------------------------------------------------------------ *
 * User-facing runtime state
 * ------------------------------------------------------------------ */

export type QuestionStatus = 'unvisited' | 'visited' | 'answered' | 'review';

export type UserAnswers = Record<string, string>;

export interface TestResult {
  testId: number;
  correct: number;
  total: number;
  band: number;
  /** Per-question correctness, keyed by question number. */
  breakdown: Record<string, { user: string; accepted: string[]; correct: boolean }>;
  submittedAt: number;
}

export interface TestProgress {
  testId: number;
  answers: UserAnswers;
  visited: QuestionNumber[];
  markedForReview: QuestionNumber[];
  currentQuestion: QuestionNumber;
  startedAt: number;
  submittedAt?: number;
  result?: TestResult;
}
