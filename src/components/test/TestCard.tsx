'use client';
import Link from 'next/link';
import { Clock, ListChecks, Headphones, CheckCircle2, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import type { TestSummary } from '@/types';
import { useTestStore } from '@/stores/useTestStore';

export function TestCard({ test }: { test: TestSummary }) {
  const answered = useTestStore((s) => {
    const p = s.progress[test.id];
    if (!p) return 0;
    return Object.values(p.answers).filter((v) => v !== '').length;
  });
  const result = useTestStore((s) => s.progress[test.id]?.result);
  const pct = Math.round((answered / test.totalQuestions) * 100);
  const started = answered > 0 || Boolean(result);

  return (
    <Card className="group flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      <div className="flex items-start justify-between p-5 pb-3">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
          <Headphones className="h-6 w-6" />
        </span>
        <div className="flex items-center gap-2">
          {test.level && <Badge variant="secondary">{test.level}</Badge>}
          {result && (
            <Badge variant="success" className="gap-1">
              <CheckCircle2 className="h-3 w-3" /> Band {result.band.toFixed(1)}
            </Badge>
          )}
        </div>
      </div>

      <div className="flex-1 px-5">
        <h3 className="font-display text-lg font-bold text-foreground">{test.title}</h3>
        {test.description && (
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{test.description}</p>
        )}
        <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <ListChecks className="h-3.5 w-3.5" /> {test.totalQuestions} questions
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> ~{test.durationMinutes} min
          </span>
        </div>
      </div>

      <div className="p-5 pt-4">
        {started && (
          <div className="mb-3">
            <div className="mb-1 flex justify-between text-xs font-medium text-muted-foreground">
              <span>{result ? 'Completed' : 'In progress'}</span>
              <span>{answered}/{test.totalQuestions}</span>
            </div>
            <Progress value={pct} indicatorClassName={result ? 'bg-emerald-500' : 'bg-accent'} />
          </div>
        )}
        <Button asChild className="w-full" variant={started ? 'outline' : 'default'}>
          <Link href={`/test/${test.id}`}>
            {result ? 'Review test' : started ? 'Resume test' : 'Start test'}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </Card>
  );
}
