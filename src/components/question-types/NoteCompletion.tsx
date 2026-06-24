'use client';
import { BlockShell } from './BlockShell';
import { BlankField, AcceptedAnswerHint } from './BlankField';
import type { NoteCompletionBlock } from '@/types';

export function NoteCompletion({ block }: { block: NoteCompletionBlock }) {
  return (
    <BlockShell block={block}>
      <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        {block.heading && (
          <h3 className="mb-4 text-center font-display text-base font-bold uppercase tracking-wide text-foreground">
            {block.heading}
          </h3>
        )}
        <div className="space-y-5">
          {block.groups.map((group, gi) => (
            <div key={gi}>
              {group.subheading && (
                <p className="mb-2 font-display text-sm font-bold text-primary">{group.subheading}</p>
              )}
              <ul className="space-y-2.5">
                {group.items.map((item, ii) => (
                  <li
                    key={ii}
                    className="flex flex-wrap items-center gap-x-1.5 gap-y-1.5 text-[15px] leading-relaxed text-foreground/90 before:mr-1 before:text-primary before:content-['•']"
                  >
                    {item.text && <span>{item.text}</span>}
                    {item.q !== undefined && (
                      <>
                        {item.before && <span>{item.before}</span>}
                        <BlankField q={item.q} widthClass="w-40" />
                        {item.after && <span>{item.after}</span>}
                        <AcceptedAnswerHint q={item.q} />
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </BlockShell>
  );
}
