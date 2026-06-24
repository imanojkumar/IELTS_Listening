'use client';
import Link from 'next/link';
import { Headphones } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

/** Sticky top header — always visible across the app. */
export function Header({ right }: { right?: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <Headphones className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-foreground">
            IELTS Listening <span className="text-accent">Hub</span>
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          {right}
          <nav className="hidden items-center gap-1 sm:flex">
            <Link
              href="/"
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              Home
            </Link>
            <a
              href="https://www.ielts.org/for-test-takers/test-format"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              Help
            </a>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
