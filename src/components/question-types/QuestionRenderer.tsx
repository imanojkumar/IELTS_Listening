'use client';

import type { QuestionBlock } from '@/types';
import { FormCompletion } from './FormCompletion';
import { NoteCompletion } from './NoteCompletion';
import { TableCompletion } from './TableCompletion';
import { SummaryCompletion } from './SummaryCompletion';
import { SentenceCompletion } from './SentenceCompletion';
import { MultipleChoice } from './MultipleChoice';
import { Matching } from './Matching';
import { MapLabeling } from './MapLabeling';
import { DiagramLabeling } from './DiagramLabeling';

/**
 * The single switchboard that turns a JSON `QuestionBlock` into UI. Adding a new
 * question type means: add a union member in `types`, add a component, add one
 * `case` here. Nothing else in the app needs to change.
 */
export function QuestionRenderer({ block }: { block: QuestionBlock }) {
  switch (block.type) {
    case 'form_completion':
      return <FormCompletion block={block} />;
    case 'note_completion':
      return <NoteCompletion block={block} />;
    case 'table_completion':
      return <TableCompletion block={block} />;
    case 'summary_completion':
      return <SummaryCompletion block={block} />;
    case 'sentence_completion':
      return <SentenceCompletion block={block} />;
    case 'multiple_choice':
      return <MultipleChoice block={block} />;
    case 'matching':
      return <Matching block={block} />;
    case 'map_labeling':
      return <MapLabeling block={block} />;
    case 'diagram_labeling':
      return <DiagramLabeling block={block} />;
    default: {
      // Exhaustiveness guard — a new type without a case becomes a type error.
      const _exhaustive: never = block;
      return _exhaustive;
    }
  }
}

/** Human-readable label for a question type (used in section headers). */
export const QUESTION_TYPE_LABELS: Record<QuestionBlock['type'], string> = {
  form_completion: 'Form completion',
  note_completion: 'Note completion',
  table_completion: 'Table completion',
  summary_completion: 'Summary completion',
  sentence_completion: 'Sentence completion',
  multiple_choice: 'Multiple choice',
  matching: 'Matching',
  map_labeling: 'Map labeling',
  diagram_labeling: 'Diagram labeling',
};
