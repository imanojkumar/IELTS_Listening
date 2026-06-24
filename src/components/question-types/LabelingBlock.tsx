'use client';
import Image from 'next/image';
import { BlockShell } from './BlockShell';
import { BlankField, AcceptedAnswerHint } from './BlankField';
import type { MapLabelingBlock, DiagramLabelingBlock } from '@/types';

/**
 * Shared renderer for map_labeling and diagram_labeling. Two-column layout:
 * the image on the left, the questions on the right (never stacked on desktop,
 * per the brief). Answers are either letters from a bank (dropdown) or typed.
 */
export function LabelingBlock({
  block,
}: {
  block: MapLabelingBlock | DiagramLabelingBlock;
}) {
  return (
    <BlockShell block={block}>
      <div className="grid gap-5 lg:grid-cols-2">
        <figure className="overflow-hidden rounded-2xl border border-border bg-card p-3 lg:sticky lg:top-44 lg:h-fit">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-secondary/40">
            <Image
              src={block.image}
              alt={block.imageAlt ?? 'Labeling image'}
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-contain"
            />
          </div>
        </figure>
        <ol className="space-y-2.5">
          {block.options && block.options.length > 0 && (
            <li className="mb-1 rounded-xl border border-dashed border-primary/30 bg-primary/[0.03] p-3">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                {block.options.map((o) => (
                  <li key={o.key}>
                    <span className="font-bold text-primary">{o.key}</span> {o.text}
                  </li>
                ))}
              </ul>
            </li>
          )}
          {block.questions.map((item) => (
            <li
              key={item.q}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3"
            >
              <span className="text-[15px] text-foreground/90">{item.text}</span>
              <span className="flex items-center gap-2">
                <BlankField
                  q={item.q}
                  options={block.options}
                  widthClass={block.options ? 'w-24' : 'w-36'}
                />
                <AcceptedAnswerHint q={item.q} />
              </span>
            </li>
          ))}
        </ol>
      </div>
    </BlockShell>
  );
}
