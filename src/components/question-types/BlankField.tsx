'use client';

import * as React from 'react';
import { Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCorrectness, useQuestionEngine } from './context';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { OptionItem } from '@/types';

interface BlankFieldProps {
  q: number;
  /** When provided, the blank becomes a dropdown (matching / word bank). */
  options?: OptionItem[];
  className?: string;
  widthClass?: string;
  placeholder?: string;
}

/**
 * The atom of the completion question types: a numbered blank that reads/writes
 * the engine answer for question `q`, autosaving on every change, and showing a
 * correctness badge once the test is submitted.
 */
export function BlankField({
  q,
  options,
  className,
  widthClass = 'w-40',
  placeholder,
}: BlankFieldProps) {
  const { answers, setAnswer, readOnly, registerQuestion, setActiveQuestion } =
    useQuestionEngine();
  const value = answers[String(q)] ?? '';
  const correctness = useCorrectness(q);
  const wrapRef = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    registerQuestion(q, wrapRef.current);
    return () => registerQuestion(q, null);
  }, [q, registerQuestion]);

  const ring =
    correctness === 'right'
      ? 'border-emerald-500 ring-emerald-500/30'
      : correctness === 'wrong'
        ? 'border-rose-500 ring-rose-500/30'
        : 'border-input focus-within:ring-2 focus-within:ring-ring';

  return (
    <span
      ref={wrapRef}
      data-question={q}
      className={cn('inline-flex items-center gap-1.5 align-baseline', className)}
    >
      <span className="grid h-6 min-w-6 place-items-center rounded-md bg-primary px-1 text-xs font-bold text-primary-foreground">
        {q}
      </span>

      {options ? (
        <Select
          value={value}
          onValueChange={(v) => setAnswer(q, v)}
          disabled={readOnly}
        >
          <SelectTrigger
            className={cn('h-9', widthClass, ring)}
            onFocus={() => setActiveQuestion(q)}
          >
            <SelectValue placeholder={placeholder ?? 'Select'} />
          </SelectTrigger>
          <SelectContent>
            {options.map((o) => (
              <SelectItem key={o.key} value={o.key}>
                <span className="font-semibold">{o.key}</span> &nbsp;{o.text}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : (
        <input
          type="text"
          inputMode="text"
          autoComplete="off"
          spellCheck={false}
          disabled={readOnly}
          value={value}
          placeholder={placeholder}
          onFocus={() => setActiveQuestion(q)}
          onChange={(e) => setAnswer(q, e.target.value)}
          className={cn(
            'h-9 rounded-lg border bg-background px-3 text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-offset-1 disabled:opacity-80',
            widthClass,
            ring,
          )}
        />
      )}

      {correctness === 'right' && <Check className="h-4 w-4 text-emerald-500" />}
      {correctness === 'wrong' && <X className="h-4 w-4 text-rose-500" />}
    </span>
  );
}

/** Shows the accepted answer beneath a wrong blank in review mode. */
export function AcceptedAnswerHint({ q }: { q: number }) {
  const { result } = useQuestionEngine();
  if (!result) return null;
  const entry = result.breakdown[String(q)];
  if (!entry || entry.correct) return null;
  return (
    <span className="ml-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
      ✓ {entry.accepted.join(' / ')}
    </span>
  );
}
