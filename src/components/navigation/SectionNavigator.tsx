'use client';

import { cn } from '@/lib/utils';
import type { Section } from '@/types';
import { useTestStore } from '@/stores/useTestStore';

export function SectionNavigator({
  testId,
  sections,
  activeSection,
  onJump,
}: {
  testId: number;
  sections: Section[];
  activeSection: number;
  onJump: (sectionIndex: number, firstQuestion: number) => void;
}) {
  const progress = useTestStore((s) => s.progress[testId]);

  return (
    <nav aria-label="Sections" className="space-y-1.5">
      <p className="px-1 pb-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">
        Sections
      </p>
      {sections.map((section, i) => {
        const [from, to] = section.range;
        const answeredInSection = progress
          ? Object.entries(progress.answers).filter(
              ([q, v]) => Number(q) >= from && Number(q) <= to && v !== '',
            ).length
          : 0;
        const total = to - from + 1;
        const isActive = i === activeSection;

        return (
          <button
            key={section.section}
            type="button"
            onClick={() => onJump(i, from)}
            className={cn(
              'group flex w-full flex-col gap-1 rounded-xl border px-4 py-3 text-left transition-all',
              isActive
                ? 'border-primary/30 bg-primary/[0.06] shadow-sm'
                : 'border-transparent hover:border-border hover:bg-secondary',
            )}
          >
            <div className="flex items-center justify-between">
              <span
                className={cn(
                  'font-display text-sm font-bold',
                  isActive ? 'text-primary' : 'text-foreground',
                )}
              >
                Section {section.section}
              </span>
              <span className="text-xs font-medium text-muted-foreground">
                {answeredInSection}/{total}
              </span>
            </div>
            <span className="text-xs text-muted-foreground">
              Q{from}–Q{to}
            </span>
            <span className="truncate text-xs text-foreground/70">{section.title}</span>
          </button>
        );
      })}
    </nav>
  );
}
