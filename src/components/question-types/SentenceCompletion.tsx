'use client';
import { BlockShell } from './BlockShell';
import { BlankField, AcceptedAnswerHint } from './BlankField';
import type { SentenceCompletionBlock } from '@/types';

export function SentenceCompletion({ block }: { block: SentenceCompletionBlock }) {
  return (
    <BlockShell block={block}>
      <ol className="space-y-4">
        {block.items.map((item) => (
          <li
            key={item.q}
            className="flex flex-wrap items-center gap-x-1.5 gap-y-2 rounded-xl border border-border bg-card p-4 text-[15px] leading-relaxed"
          >
            <span>{item.before}</span>
            <BlankField q={item.q} widthClass="w-44" />
            {item.after && <span>{item.after}</span>}
            <AcceptedAnswerHint q={item.q} />
          </li>
        ))}
      </ol>
    </BlockShell>
  );
}
