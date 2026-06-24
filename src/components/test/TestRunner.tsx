'use client';

import * as React from 'react';
import { Flag, PanelLeft, PanelRight, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/layout/Header';
import { AudioPlayer } from '@/components/player/AudioPlayer';
import { SectionNavigator } from '@/components/navigation/SectionNavigator';
import { QuestionNavigator } from '@/components/navigation/QuestionNavigator';
import { QuestionRenderer, QUESTION_TYPE_LABELS } from '@/components/question-types/QuestionRenderer';
import { QuestionEngineProvider } from '@/components/question-types/context';
import { ResultsScreen } from '@/components/test/ResultsScreen';
import { useAudioPlayer } from '@/hooks/useAudioPlayer';
import { useTestStore } from '@/stores/useTestStore';
import { cn } from '@/lib/utils';
import type { Test } from '@/types';

type Mode = 'test' | 'results' | 'review';

export function TestRunner({ test }: { test: Test }) {
  const player = useAudioPlayer();
  const {
    progress,
    ensureTest,
    setAnswer,
    setCurrent,
    toggleReview,
    submit,
    reset,
    getAnsweredCount,
  } = useTestStore();

  const p = progress[test.id];
  const [mounted, setMounted] = React.useState(false);
  const [mode, setMode] = React.useState<Mode>('test');
  const [activeQuestion, setActiveQuestion] = React.useState(1);
  const [submitOpen, setSubmitOpen] = React.useState(false);

  const questionRefs = React.useRef<Map<number, HTMLElement>>(new Map());
  const scrollContainer = React.useRef<HTMLDivElement>(null);

  // Hydrate after mount (localStorage is client-only) then resume position.
  React.useEffect(() => {
    ensureTest(test.id);
    setMounted(true);
  }, [ensureTest, test.id]);

  React.useEffect(() => {
    if (mounted && p) {
      setActiveQuestion(p.currentQuestion || 1);
      if (p.result) setMode('review');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted]);

  const registerQuestion = React.useCallback((q: number, el: HTMLElement | null) => {
    if (el) questionRefs.current.set(q, el);
    else questionRefs.current.delete(q);
  }, []);

  const scrollToQuestion = React.useCallback(
    (q: number) => {
      const el = questionRefs.current.get(q);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const input = el.querySelector<HTMLElement>('input, button, [role="combobox"]');
        input?.focus({ preventScroll: true });
      }
      setActiveQuestion(q);
      setCurrent(test.id, q);
    },
    [setCurrent, test.id],
  );

  const onSetActive = React.useCallback(
    (q: number) => {
      setActiveQuestion(q);
      setCurrent(test.id, q);
    },
    [setCurrent, test.id],
  );

  // Which section contains the active question.
  const activeSectionIndex = React.useMemo(() => {
    const idx = test.sections.findIndex(
      (s) => activeQuestion >= s.range[0] && activeQuestion <= s.range[1],
    );
    return idx === -1 ? 0 : idx;
  }, [test.sections, activeQuestion]);

  const isReview = mode === 'review';
  const answeredCount = mounted ? getAnsweredCount(test.id) : 0;
  const isMarked = p?.markedForReview.includes(activeQuestion) ?? false;

  function handleSubmit() {
    submit(test);
    setSubmitOpen(false);
    setMode('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleRetake() {
    reset(test.id);
    setMode('test');
    setActiveQuestion(1);
    player.seek(0);
    window.scrollTo({ top: 0 });
  }

  if (!mounted) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="grid h-[60vh] place-items-center text-muted-foreground">Loading test…</div>
      </div>
    );
  }

  if (mode === 'results' && p?.result) {
    return (
      <div className="min-h-screen">
        <Header />
        <ResultsScreen
          test={test}
          result={p.result}
          onReview={() => setMode('review')}
          onRetake={handleRetake}
        />
      </div>
    );
  }

  const engineValue = {
    answers: p?.answers ?? {},
    setAnswer: (q: number, value: string) => setAnswer(test.id, q, value),
    readOnly: isReview,
    result: isReview ? p?.result : undefined,
    registerQuestion,
    activeQuestion,
    setActiveQuestion: onSetActive,
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        right={
          <Badge variant={isReview ? 'success' : 'secondary'} className="hidden sm:inline-flex">
            {isReview ? 'Review mode' : `${answeredCount}/${test.totalQuestions} answered`}
          </Badge>
        }
      />
      <AudioPlayer src={test.audio} player={player} />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[220px_1fr_260px]">
        {/* LEFT — Section navigator (sticky on desktop) */}
        <aside className="hidden lg:block">
          <div className="sticky top-32 max-h-[calc(100vh-9rem)] overflow-y-auto scrollbar-slim pr-1">
            <SectionNavigator
              testId={test.id}
              sections={test.sections}
              activeSection={activeSectionIndex}
              onJump={(_, firstQ) => scrollToQuestion(firstQ)}
            />
          </div>
        </aside>

        {/* CENTER — Question renderer */}
        <main ref={scrollContainer} className="min-w-0">
          {/* Center toolbar */}
          <div className="mb-5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 lg:hidden">
              <MobileSheet side="left" title="Sections" icon={<PanelLeft className="h-4 w-4" />}>
                <SectionNavigator
                  testId={test.id}
                  sections={test.sections}
                  activeSection={activeSectionIndex}
                  onJump={(_, firstQ) => scrollToQuestion(firstQ)}
                />
              </MobileSheet>
              <MobileSheet side="right" title="Questions" icon={<PanelRight className="h-4 w-4" />}>
                <QuestionNavigator
                  testId={test.id}
                  total={test.totalQuestions}
                  current={activeQuestion}
                  onSelect={scrollToQuestion}
                />
              </MobileSheet>
            </div>

            <div className="ml-auto flex items-center gap-2">
              {!isReview && (
                <Button
                  variant={isMarked ? 'accent' : 'outline'}
                  size="sm"
                  onClick={() => toggleReview(test.id, activeQuestion)}
                >
                  <Flag className={cn('h-4 w-4', isMarked && 'fill-current')} />
                  <span className="hidden sm:inline">
                    {isMarked ? 'Marked' : 'Mark'} Q{activeQuestion}
                  </span>
                </Button>
              )}
              {isReview ? (
                <Button size="sm" onClick={handleRetake}>
                  Retake test
                </Button>
              ) : (
                <Button size="sm" onClick={() => setSubmitOpen(true)}>
                  <Send className="h-4 w-4" /> Submit
                </Button>
              )}
            </div>
          </div>

          <QuestionEngineProvider value={engineValue}>
            <div className="space-y-10">
              {test.sections.map((section) => (
                <section key={section.section} className="scroll-mt-36">
                  <div className="mb-4 border-l-4 border-primary pl-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-xl font-extrabold text-foreground">
                        Section {section.section}
                      </h2>
                      <Badge variant="outline">
                        Q{section.range[0]}–Q{section.range[1]}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{section.title}</p>
                    {section.context && (
                      <p className="mt-1 text-sm italic text-muted-foreground/80">{section.context}</p>
                    )}
                  </div>

                  <div className="space-y-6">
                    {section.blocks.map((block, bi) => (
                      <div key={bi}>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">
                          {QUESTION_TYPE_LABELS[block.type]}
                        </p>
                        <QuestionRenderer block={block} />
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </QuestionEngineProvider>

          {!isReview && (
            <div className="mt-12 flex justify-center border-t border-border pt-8">
              <Button size="lg" onClick={() => setSubmitOpen(true)}>
                <Send className="h-4 w-4" /> Submit test
              </Button>
            </div>
          )}
        </main>

        {/* RIGHT — Question navigator (sticky on desktop) */}
        <aside className="hidden lg:block">
          <div className="sticky top-32 max-h-[calc(100vh-9rem)] overflow-y-auto scrollbar-slim pl-1">
            <QuestionNavigator
              testId={test.id}
              total={test.totalQuestions}
              current={activeQuestion}
              onSelect={scrollToQuestion}
            />
          </div>
        </aside>
      </div>

      {/* Submit confirmation */}
      <Dialog open={submitOpen} onOpenChange={setSubmitOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Submit your test?</DialogTitle>
            <DialogDescription>
              You&apos;ve answered {answeredCount} of {test.totalQuestions} questions.
              {answeredCount < test.totalQuestions &&
                ' Unanswered questions will be marked incorrect.'}{' '}
              You can retake the test afterwards.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSubmitOpen(false)}>
              Keep working
            </Button>
            <Button onClick={handleSubmit}>
              <Send className="h-4 w-4" /> Submit &amp; see score
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function MobileSheet({
  side,
  title,
  icon,
  children,
}: {
  side: 'left' | 'right';
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm">
          {icon}
          <span className="hidden sm:inline">{title}</span>
        </Button>
      </SheetTrigger>
      <SheetContent side={side} className="w-80 overflow-y-auto scrollbar-slim">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
        </SheetHeader>
        <div className="mt-4">{children}</div>
      </SheetContent>
    </Sheet>
  );
}
