'use client';
import { BlockShell } from './BlockShell';
import { BlankField, AcceptedAnswerHint } from './BlankField';
import type { TableCompletionBlock } from '@/types';

export function TableCompletion({ block }: { block: TableCompletionBlock }) {
  return (
    <BlockShell block={block}>
      <div className="overflow-x-auto rounded-2xl border border-border bg-card scrollbar-slim">
        {block.heading && (
          <div className="border-b bg-secondary/60 px-5 py-3 font-display text-sm font-bold uppercase tracking-wide text-foreground/80">
            {block.heading}
          </div>
        )}
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-primary/[0.06]">
              {block.columns.map((c, i) => (
                <th
                  key={i}
                  className="border-b border-border px-4 py-3 text-left font-display font-bold text-foreground"
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, ri) => (
              <tr key={ri} className="even:bg-secondary/30">
                {row.map((cell, ci) => (
                  <td key={ci} className="border-b border-border px-4 py-3 align-top">
                    {cell.text && <span className="text-foreground/90">{cell.text}</span>}
                    {cell.q !== undefined && (
                      <span className="flex flex-wrap items-center gap-1.5">
                        {cell.before && <span>{cell.before}</span>}
                        <BlankField q={cell.q} widthClass="w-32" />
                        {cell.after && <span>{cell.after}</span>}
                        <AcceptedAnswerHint q={cell.q} />
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </BlockShell>
  );
}
