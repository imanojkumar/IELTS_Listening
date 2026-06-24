'use client';

import { Flag } from 'lucide-react';
import { cn, range } from '@/lib/utils';
import type { QuestionStatus } from '@/types';
import { useTestStore } from '@/stores/useTestStore';

const STATUS_STYLES: Record<QuestionStatus, string> = {
  unvisited: 'bg-card border-border text-muted-foreground hover:border-status-unvisited',
  visited: 'bg-status-visited/10 border-status-visited/40 text-status-visited',
  answered: 'bg-status-answered/15 border-status-answered/50 text-status-answered',
  review: 'bg-status-review/15 border-status-review/60 text-status-review',
};

const LEGEND: Array<{ status: QuestionStatus; label: string }> = [
  { status: 'unvisited', label: 'Not visited' },
  { status: 'visited', label: 'Visited' },
  { status: 'answered', label: 'Answered' },
  { status: 'review', label: 'For review' },
];

export function QuestionNavigator({
  testId,
  total,
  current,
  onSelect,
}: {
  testId: number;
  total: number;
  current: number;
  onSelect: (q: number) => void;
}) {
  const progress = useTestStore((s) => s.progress[testId]);

  function statusOf(q: number): QuestionStatus {
    if (!progress) return 'unvisited';
    if (progress.markedForReview.includes(q)) return 'review';
    const a = progress.answers[String(q)];
    if (a !== undefined && a !== '') return 'answered';
    if (progress.visited.includes(q)) return 'visited';
    return 'unvisited';
  }

  return (
    <nav aria-label="Questions" className="space-y-3">
      <p className="px-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">
        Questions
      </p>
      <div className="grid grid-cols-5 gap-1.5">
        {range(1, total).map((q) => {
          const status = statusOf(q);
          const isReview = status === 'review';
          return (
            <button
              key={q}
              type="button"
              onClick={() => onSelect(q)}
              aria-current={q === current ? 'true' : undefined}
              className={cn(
                'relative grid aspect-square place-items-center rounded-lg border text-sm font-semibold transition-all',
                STATUS_STYLES[status],
                q === current && 'ring-2 ring-primary ring-offset-1 ring-offset-background',
              )}
            >
              {q}
              {isReview && (
                <Flag className="absolute -right-1 -top-1 h-3 w-3 fill-status-review text-status-review" />
              )}
            </button>
          );
        })}
      </div>

      <ul className="space-y-1.5 border-t border-border pt-3">
        {LEGEND.map(({ status, label }) => (
          <li key={status} className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className={cn('h-3 w-3 rounded border', STATUS_STYLES[status])} />
            {label}
          </li>
        ))}
      </ul>
    </nav>
  );
}
