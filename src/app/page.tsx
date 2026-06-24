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
        <div className="mx-auto max-w-4xl px-4 text-center text-sm text-muted-foreground sm:px-6">

          <p className="font-semibold text-foreground">
            © {new Date().getFullYear()} IELTS Listening Hub by Manoj Kumar. All Rights Reserved.
          </p>

          <p className="mt-3">
            Practice IELTS General Training Listening with realistic CBT-style mock tests.
          </p>

          <p className="mt-2">
            Version 1.0.0
          </p>

          <p className="mt-4">
            IELTS is a registered trademark of its respective owners.
            This website is independently developed and is not affiliated with,
            endorsed by, or sponsored by the British Council, IDP Education, or Cambridge.
          </p>

          <p className="mt-4 font-medium text-foreground">
            Created by Manoj Kumar
          </p>

        </div>
      </footer>
    </div>
  );
}
