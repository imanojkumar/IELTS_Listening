'use client';
import * as React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BlockShell } from './BlockShell';
import { useCorrectness, useQuestionEngine } from './context';
import type { MultipleChoiceBlock } from '@/types';

function McqQuestion({
  q,
  prompt,
  options,
  selectCount = 1,
}: MultipleChoiceBlock['questions'][number]) {
  const { answers, setAnswer, readOnly, registerQuestion, setActiveQuestion } = useQuestionEngine();
  const correctness = useCorrectness(q);
  const ref = React.useRef<HTMLDivElement>(null);
  const raw = answers[String(q)] ?? '';
  const selected = raw ? raw.split(',').filter(Boolean) : [];
  const multiple = selectCount > 1;

  React.useEffect(() => {
    registerQuestion(q, ref.current);
    return () => registerQuestion(q, null);
  }, [q, registerQuestion]);

  function toggle(key: string) {
    if (readOnly) return;
    setActiveQuestion(q);
    if (!multiple) {
      setAnswer(q, key);
      return;
    }
    let next = selected.includes(key)
      ? selected.filter((k) => k !== key)
      : [...selected, key];
    if (next.length > selectCount) next = next.slice(next.length - selectCount);
    setAnswer(q, next.sort().join(','));
  }

  return (
    <div
      ref={ref}
      data-question={q}
      className={cn(
        'rounded-2xl border bg-card p-5 transition-colors',
        correctness === 'right' && 'border-emerald-500/60',
        correctness === 'wrong' && 'border-rose-500/60',
        !correctness && 'border-border',
      )}
    >
      <div className="mb-3 flex items-start gap-3">
        <span className="grid h-7 min-w-7 place-items-center rounded-lg bg-primary px-1.5 text-sm font-bold text-primary-foreground">
          {q}
        </span>
        <p className="pt-0.5 text-[15px] font-medium leading-relaxed text-foreground">
          {prompt}
          {multiple && (
            <span className="ml-2 align-middle text-xs font-bold uppercase text-accent">
              Choose {selectCount}
            </span>
          )}
        </p>
      </div>
      <div className="grid gap-2 pl-10">
        {options.map((o) => {
          const isSel = selected.includes(o.key);
          return (
            <button
              key={o.key}
              type="button"
              disabled={readOnly}
              onClick={() => toggle(o.key)}
              className={cn(
                'group flex w-full items-center gap-3 rounded-xl border px-4 py-2.5 text-left text-sm transition-all',
                isSel
                  ? 'border-primary bg-primary/[0.06] font-semibold'
                  : 'border-border hover:border-primary/40 hover:bg-secondary',
              )}
            >
              <span
                className={cn(
                  'grid h-5 w-5 shrink-0 place-items-center border-2 transition-colors',
                  multiple ? 'rounded-md' : 'rounded-full',
                  isSel ? 'border-primary bg-primary text-primary-foreground' : 'border-muted-foreground/40',
                )}
              >
                {isSel && <Check className="h-3 w-3" />}
              </span>
              <span className="font-bold text-primary">{o.key}</span>
              <span className="text-foreground/90">{o.text}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function MultipleChoice({ block }: { block: MultipleChoiceBlock }) {
  return (
    <BlockShell block={block}>
      <div className="grid gap-4 lg:grid-cols-2">
        {block.questions.map((question) => (
          <McqQuestion key={question.q} {...question} />
        ))}
      </div>
    </BlockShell>
  );
}
