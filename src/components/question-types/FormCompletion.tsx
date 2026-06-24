'use client';
import { BlockShell } from './BlockShell';
import { BlankField, AcceptedAnswerHint } from './BlankField';
import type { FormCompletionBlock } from '@/types';

export function FormCompletion({ block }: { block: FormCompletionBlock }) {
  return (
    <BlockShell block={block}>
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        {block.heading && (
          <div className="border-b bg-secondary/60 px-5 py-3 font-display text-sm font-bold uppercase tracking-wide text-foreground/80">
            {block.heading}
          </div>
        )}
        <dl className="divide-y divide-border">
          {block.rows.map((row) => (
            <div
              key={row.q}
              className="grid grid-cols-1 items-center gap-2 px-5 py-3 sm:grid-cols-[1fr_auto]"
            >
              <dt className="text-sm font-medium text-foreground/80">{row.label}</dt>
              <dd className="flex items-center gap-2">
                {row.prefix && <span className="text-sm text-muted-foreground">{row.prefix}</span>}
                <BlankField q={row.q} widthClass="w-44" />
                {row.suffix && <span className="text-sm text-muted-foreground">{row.suffix}</span>}
                <AcceptedAnswerHint q={row.q} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </BlockShell>
  );
}
