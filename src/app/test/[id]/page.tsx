import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TestRunner } from '@/components/test/TestRunner';
import { getAllTestIds, getTestById } from '@/lib/registry';

interface PageProps {
  params: Promise<{ id: string }>;
}

/** Pre-render every test at build time (required for static export). */
export function generateStaticParams() {
  return getAllTestIds().map((id) => ({ id: String(id) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const test = getTestById(Number(id));
  if (!test) return { title: 'Test not found' };
  return {
    title: test.title,
    description: test.description,
  };
}

export default async function TestPage({ params }: PageProps) {
  const { id } = await params;
  const test = getTestById(Number(id));
  if (!test) notFound();
  return <TestRunner test={test} />;
}
