'use client';
import Link from 'next/link';
import { ArrowRight, Headphones, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero({ testCount }: { testCount: number }) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-dot-grid">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card px-4 py-1.5 text-xs font-semibold text-primary shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            CBT-style practice · built for the real exam
          </span>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-foreground text-balance sm:text-6xl">
            IELTS General Training{' '}
            <span className="relative whitespace-nowrap text-primary">
              Listening
              <svg
                aria-hidden
                viewBox="0 0 300 12"
                className="absolute -bottom-1 left-0 h-2 w-full text-accent"
                preserveAspectRatio="none"
              >
                <path d="M2 9 C 80 2, 220 2, 298 9" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground text-balance">
            Practise with {testCount} full-length tests. Sticky audio, a real question navigator,
            instant scoring and a band estimate — everything that matters on test day.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href="#tests">
                Start practising <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="https://www.ielts.org" target="_blank" rel="noreferrer">
                <Headphones className="h-4 w-4" /> How it works
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
