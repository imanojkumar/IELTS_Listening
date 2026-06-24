'use client';
import { BlockShell } from './BlockShell';
import { BlankField, AcceptedAnswerHint } from './BlankField';
import type { MatchingBlock } from '@/types';

export function Matching({ block }: { block: MatchingBlock }) {
  return (
    <BlockShell block={block}>
      <div className="grid gap-5 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit rounded-2xl border border-dashed border-primary/30 bg-primary/[0.03] p-4 lg:sticky lg:top-44">
          {block.prompt && (
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-primary">{block.prompt}</p>
          )}
          <ul className="space-y-1.5 text-sm">
            {block.options.map((o) => (
              <li key={o.key} className="flex gap-2">
                <span className="font-bold text-primary">{o.key}</span>
                <span className="text-foreground/90">{o.text}</span>
              </li>
            ))}
          </ul>
        </aside>
        <ol className="space-y-2.5">
          {block.questions.map((item) => (
            <li
              key={item.q}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3"
            >
              <span className="text-[15px] text-foreground/90">{item.text}</span>
              <span className="flex items-center gap-2">
                <BlankField q={item.q} options={block.options} widthClass="w-28" />
                <AcceptedAnswerHint q={item.q} />
              </span>
            </li>
          ))}
        </ol>
      </div>
    </BlockShell>
  );
}
