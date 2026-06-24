import { Header } from '@/components/layout/Header';
import { Hero } from '@/components/test/Hero';
import { TestGrid } from '@/components/test/TestGrid';
import { getTestSummaries } from '@/lib/registry';

export default function HomePage() {
  const tests = getTestSummaries();

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero testCount={tests.length} />
        <TestGrid tests={tests} />
      </main>
      <footer className="border-t border-border py-10">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-muted-foreground sm:px-6">
          <p>
            IELTS Listening Hub — an independent practice platform. Not affiliated
            with or endorsed by the IELTS partners (British Council, IDP, Cambridge).
          </p>
          <p className="mt-1">Built for learners. Practice freely, improve faster.</p>
        </div>
      </footer>
    </div>
  );
}
