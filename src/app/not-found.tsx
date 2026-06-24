import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-32 text-center">
        <p className="font-display text-7xl font-extrabold text-primary">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold text-foreground">
          We couldn&apos;t find that test
        </h1>
        <p className="mt-2 max-w-md text-muted-foreground">
          The test you&apos;re looking for doesn&apos;t exist or hasn&apos;t been
          published yet. Head back home to browse the available tests.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Back to all tests</Link>
        </Button>
      </main>
    </div>
  );
}
