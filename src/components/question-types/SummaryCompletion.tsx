'use client';
import { BlockShell } from './BlockShell';
import { BlankField, AcceptedAnswerHint } from './BlankField';
import type { SummaryCompletionBlock } from '@/types';

export function SummaryCompletion({ block }: { block: SummaryCompletionBlock }) {
  return (
    <BlockShell block={block}>
      {block.wordBank && block.wordBank.length > 0 && (
        <div className="rounded-xl border border-dashed border-primary/30 bg-primary/[0.03] p-4">
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-primary">Word list</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm sm:grid-cols-3">
            {block.wordBank.map((o) => (
              <li key={o.key}>
                <span className="font-bold text-primary">{o.key}</span> {o.text}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        {block.title && (
          <h3 className="mb-3 font-display text-base font-bold text-foreground">{block.title}</h3>
        )}
        <p className="text-[15px] leading-[2.4] text-foreground/90">
          {block.segments.map((seg, i) =>
            'text' in seg ? (
              <span key={i}>{seg.text}</span>
            ) : (
              <span key={i} className="mx-1 inline-flex items-center gap-1">
                {seg.before && <span>{seg.before}</span>}
                <BlankField q={seg.q} options={block.wordBank} widthClass={block.wordBank ? 'w-24' : 'w-36'} />
                {seg.after && <span>{seg.after}</span>}
                <AcceptedAnswerHint q={seg.q} />
              </span>
            ),
          )}
        </p>
      </div>
    </BlockShell>
  );
}
