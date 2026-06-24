import fs from 'node:fs';
import path from 'node:path';
import type { Test, TestSummary } from '@/types';

/**
 * Auto-discovery of tests (server / build time only).
 *
 * Every `*.json` file in `src/data/tests/` is read, parsed and registered
 * automatically. This is what makes the admin workflow code-free: to publish
 * Test 21 you only drop in `src/data/tests/test21.json` (plus its audio/images)
 * — no imports, no registry edits, no route changes.
 *
 * These functions are only ever called from Server Components and
 * `generateStaticParams`, so the filesystem read happens at build time and the
 * `node:fs` import never reaches the client bundle.
 */

const TESTS_DIR = path.join(process.cwd(), 'src', 'data', 'tests');

function loadTests(): Test[] {
  let files: string[] = [];
  try {
    files = fs.readdirSync(TESTS_DIR).filter((f) => f.endsWith('.json'));
  } catch {
    return [];
  }

  const loaded: Test[] = [];
  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(TESTS_DIR, file), 'utf8');
      const test = JSON.parse(raw) as Test;
      if (test && typeof test.id === 'number') loaded.push(test);
    } catch (err) {
      // Skip malformed files but make the problem visible in the build log.
      console.warn(`[registry] Skipping invalid test file "${file}":`, err);
    }
  }
  return loaded.sort((a, b) => a.id - b.id);
}

const tests: Test[] = loadTests();
const byId = new Map<number, Test>(tests.map((t) => [t.id, t]));
const bySlug = new Map<string, Test>(tests.map((t) => [t.slug, t]));

export function getAllTests(): Test[] {
  return tests;
}

export function getTestSummaries(): TestSummary[] {
  return tests.map((t) => ({
    id: t.id,
    slug: t.slug,
    title: t.title,
    description: t.description,
    durationMinutes: t.durationMinutes,
    totalQuestions: t.totalQuestions,
    sectionCount: t.sections.length,
    level: t.level,
  }));
}

export function getTestById(id: number): Test | undefined {
  return byId.get(id);
}

export function getTestBySlug(slug: string): Test | undefined {
  return bySlug.get(slug);
}

/** Used by `generateStaticParams` so every test pre-renders for static export. */
export function getAllTestIds(): number[] {
  return tests.map((t) => t.id);
}
