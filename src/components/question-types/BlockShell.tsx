'use client';
import * as React from 'react';
import { Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { BlockBase } from '@/types';

/** Renders the shared instruction/word-limit banner above any question block. */
export function BlockShell({
  block,
  children,
  className,
}: {
  block: Pick<BlockBase, 'instructions' | 'wordLimit'>;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('space-y-4', className)}>
      {(block.instructions || block.wordLimit) && (
        <div className="flex items-start gap-2 rounded-xl border border-primary/15 bg-primary/[0.04] p-3 text-sm dark:bg-primary/10">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <p className="leading-relaxed text-foreground/90">
            {block.instructions}{' '}
            {block.wordLimit && (
              <span className="font-semibold uppercase tracking-wide text-primary">
                {block.wordLimit}
              </span>
            )}
          </p>
        </div>
      )}
      {children}
    </div>
  );
}
