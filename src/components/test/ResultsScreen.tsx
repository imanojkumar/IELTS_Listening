'use client';

import Link from 'next/link';
import { Award, RotateCcw, ListChecks, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import type { Test, TestResult } from '@/types';

function bandTone(band: number) {
  if (band >= 7) return 'text-emerald-500';
  if (band >= 5.5) return 'text-primary';
  return 'text-accent';
}

export function ResultsScreen({
  test,
  result,
  onReview,
  onRetake,
}: {
  test: Test;
  result: TestResult;
  onReview: () => void;
  onRetake: () => void;
}) {
  const pct = Math.round((result.correct / result.total) * 100);

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <Card className="overflow-hidden">
        <div className="bg-primary px-8 py-10 text-center text-primary-foreground">
          <Award className="mx-auto h-12 w-12 opacity-90" />
          <p className="mt-3 text-sm font-medium uppercase tracking-wider opacity-80">
            {test.title} — complete
          </p>
          <div className="mt-2 flex items-end justify-center gap-2">
            <span className="font-display text-6xl font-extrabold leading-none">{result.correct}</span>
            <span className="pb-2 text-xl font-semibold opacity-80">/ {result.total}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 divide-x divide-border border-b border-border">
          <div className="p-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Estimated band
            </p>
            <p className={cn('mt-1 font-display text-4xl font-extrabold', bandTone(result.band))}>
              {result.band.toFixed(1)}
            </p>
          </div>
          <div className="p-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Accuracy
            </p>
            <p className="mt-1 font-display text-4xl font-extrabold text-foreground">{pct}%</p>
          </div>
        </div>

        <div className="space-y-3 p-6">
          <Progress value={pct} indicatorClassName="bg-emerald-500" className="h-3" />
          <p className="text-center text-sm text-muted-foreground">
            You answered {result.correct} of {result.total} questions correctly.
          </p>
        </div>

        <div className="flex flex-col gap-2 p-6 pt-0 sm:flex-row">
          <Button onClick={onReview} className="flex-1">
            <ListChecks className="h-4 w-4" /> Review answers
          </Button>
          <Button onClick={onRetake} variant="outline" className="flex-1">
            <RotateCcw className="h-4 w-4" /> Retake test
          </Button>
          <Button asChild variant="ghost" className="flex-1">
            <Link href="/">
              <Home className="h-4 w-4" /> Home
            </Link>
          </Button>
        </div>
      </Card>
    </div>
  );
}
