# IELTS Listening Hub

A modern, JSON-driven practice platform for **IELTS General Training Listening**.
It delivers a realistic computer-based test experience — sticky audio player,
section + question navigators, mark-for-review, autosave and resume, instant
scoring with an official band estimate, and progress tracking — all rendered
from plain JSON files.

The product vibe is **IELTS × Duolingo × Notion**: clean, focused, and learner-first.

- **Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · shadcn/ui · Zustand · Vitest
- **Storage:** browser `localStorage` (autosave/resume) — structured to swap in Firebase later
- **Deploy:** GitHub Pages (static export) **or** Vercel
- **Admin workflow:** publish a new test by dropping in three files — **no code changes**

---

## Table of contents

1. [Features](#features)
2. [Quick start](#quick-start)
3. [Project structure](#project-structure)
4. [Adding a new test (code-free)](#adding-a-new-test-code-free)
5. [Test data format](#test-data-format)
6. [The nine question types](#the-nine-question-types)
7. [Answer key conventions](#answer-key-conventions)
8. [Scoring & band estimate](#scoring--band-estimate)
9. [Deployment](#deployment)
10. [Customization](#customization)
11. [Roadmap](#roadmap)

---

## Features

- **Realistic test runner** — sticky header, sticky audio player (play/pause,
  seek, ±10s, playback speed 1× / 1.25× / 1.5×, time remaining), and a
  three-column layout: section navigator · questions · question navigator.
- **Nine IELTS question types** rendered from JSON (see below).
- **Question navigator** with live status colors: grey = not visited,
  blue = visited, green = answered, orange = marked for review.
- **Autosave & resume** — every answer is persisted to `localStorage`; reopen a
  test and pick up exactly where you left off.
- **Mark for review**, **submit confirmation**, and a **results screen** with
  raw score, accuracy, and an estimated band.
- **Review mode** — go back through every question with correct/incorrect
  marking and the accepted answers shown inline.
- **Home page** — hero, searchable test grid (3 per row on desktop),
  "show more" pagination, and per-test progress badges (Start / Resume / Review).
- **Dark mode**, fully responsive (mobile drawers for the navigators), and
  reduced-motion friendly.

## Quick start

> Requirements: **Node.js 20+** and npm.

```bash
# 1. Install
npm install

# 2. Run the dev server
npm run dev          # http://localhost:3000

# 3. Type-check, test, build
npm run typecheck
npm run test
npm run build        # production build (Vercel-style)
```

To preview a **static export** (the GitHub Pages output) locally:

```bash
STATIC_EXPORT=true npm run build
npx serve out        # serves the exported ./out folder
```

## Project structure

```
ielts-listening-platform/
├─ public/
│  ├─ audio/                 # test01.mp3, test02.mp3, ...  (referenced by JSON)
│  └─ images/
│     ├─ test01/             # map1.svg, diagram1.svg, ...
│     └─ test02/
├─ schema/
│  └─ test.schema.json       # JSON Schema for the test format
├─ src/
│  ├─ app/                   # App Router: layout, home, /test/[id], not-found
│  ├─ components/
│  │  ├─ layout/             # Header, ThemeToggle
│  │  ├─ player/             # AudioPlayer + useAudioPlayer hook
│  │  ├─ navigation/         # SectionNavigator, QuestionNavigator
│  │  ├─ question-types/     # one renderer per question type + dispatcher
│  │  ├─ test/               # Hero, TestCard, TestGrid, ResultsScreen, TestRunner
│  │  └─ ui/                 # vendored shadcn primitives
│  ├─ data/
│  │  └─ tests/              # ← test01.json, test02.json (DROP NEW TESTS HERE)
│  ├─ hooks/                 # useAudioPlayer
│  ├─ lib/                   # registry (auto-discovery), scoring, utils
│  ├─ stores/                # useTestStore (Zustand + persist)
│  └─ types/                 # the full domain model
├─ .github/workflows/deploy.yml
├─ next.config.mjs
├─ tailwind.config.ts
└─ vercel.json
```

Tests are **auto-discovered** at build time: `src/lib/registry.ts` reads every
`*.json` in `src/data/tests/`, so adding a file is all it takes to publish a test.

## Adding a new test (code-free)

To publish **Test 3**, add three things and commit — that's it:

1. `src/data/tests/test03.json` — the test content (see format below).
2. `public/audio/test03.mp3` — the listening audio (path must match the JSON's
   `audio` field).
3. `public/images/test03/…` — any map/diagram SVGs or images referenced by the
   JSON (only needed if the test uses map/diagram labeling).

No imports, no route edits, no registry changes. The home grid, the
`/test/3` route, `generateStaticParams`, search, and progress all pick it up
automatically. The audio player degrades gracefully, so you can ship the JSON
before the final audio is ready.

> Tip: validate your JSON against `schema/test.schema.json` in your editor
> (VS Code: add `"$schema": "../../../schema/test.schema.json"` is not required —
> point your JSON settings at the file, or run a quick CI check with any
> JSON-Schema validator).

## Test data format

A test is one JSON object. Top-level shape:

```jsonc
{
  "id": 3,                       // unique number, also the URL /test/3
  "slug": "my-test",             // lowercase-with-dashes
  "title": "Test 3 — Travel",
  "description": "Short blurb for the card (optional).",
  "audio": "/audio/test03.mp3",  // path under /public
  "durationMinutes": 30,
  "totalQuestions": 40,          // must equal the number of answerKey entries
  "level": "Medium",             // "Easy" | "Medium" | "Hard" (optional)
  "sections": [ /* 4 sections, see below */ ],
  "answerKey": { /* "1": ["..."], ... "40": ["..."] */ }
}
```

A **section** groups blocks and declares its global question range:

```jsonc
{
  "section": 1,
  "title": "Section 1 — Booking a Hall",
  "range": [1, 10],                 // inclusive global question numbers
  "context": "A woman phones to book a hall.",
  "blocks": [ /* one or more question blocks */ ]
}
```

Each **block** has a `type` and type-specific fields, plus optional
`instructions` and `wordLimit` strings shown above the block. One section may
freely mix block types, exactly like a real IELTS section.

## The nine question types

Every type is discriminated by its `type` field. Minimal examples:

**`form_completion`** — labelled rows with a blank each.
```jsonc
{ "type": "form_completion", "heading": "Booking Form",
  "rows": [ { "q": 1, "label": "Surname", "prefix": "Mrs" },
            { "q": 2, "label": "Deposit", "prefix": "£" } ] }
```

**`note_completion`** — headed notes; an item is a blank when it has a `q`.
```jsonc
{ "type": "note_completion", "heading": "Lecture notes",
  "groups": [ { "subheading": "Background",
    "items": [ { "text": "A static line with no blank." },
               { "before": "Bees fly up to", "q": 31, "after": "km." } ] } ] }
```

**`table_completion`** — a grid; cells are blanks when they carry a `q`.
```jsonc
{ "type": "table_completion", "columns": ["Service", "Price", "Notes"],
  "rows": [ [ { "text": "Catering" },
              { "before": "£", "q": 7, "after": "per head" },
              { "text": "buffet only" } ] ] }
```

**`summary_completion`** — a paragraph of `segments`; add a `wordBank` to turn
blanks into dropdowns (answers become letters).
```jsonc
{ "type": "summary_completion",
  "wordBank": [ { "key": "A", "text": "pollination" }, { "key": "B", "text": "decline" } ],
  "segments": [ { "text": "Bees support" }, { "q": 38, "after": "of plants." } ] }
```

**`sentence_completion`** — sentences with one blank each.
```jsonc
{ "type": "sentence_completion",
  "items": [ { "q": 28, "before": "Submit the report by", "after": "." } ] }
```

**`multiple_choice`** — radio by default; set `selectCount` > 1 for "choose N".
```jsonc
{ "type": "multiple_choice",
  "questions": [
    { "q": 11, "prompt": "The park was once a", "options": [
        { "key": "A", "text": "farm." }, { "key": "B", "text": "factory." } ] },
    { "q": 14, "prompt": "Choose TWO new activities", "selectCount": 2,
      "options": [ { "key": "A", "text": "kayaking" }, { "key": "B", "text": "cinema" } ] } ] }
```

**`matching`** — match each item to a letter from a shared options bank.
```jsonc
{ "type": "matching",
  "options": [ { "key": "A", "text": "Transport" }, { "key": "B", "text": "Recycling" } ],
  "questions": [ { "q": 21, "text": "Maria" }, { "q": 22, "text": "Tom" } ] }
```

**`map_labeling`** / **`diagram_labeling`** — an image plus questions. With an
`options` bank the answers are letters (dropdowns); without one they are typed.
```jsonc
{ "type": "map_labeling", "image": "/images/test03/map1.svg",
  "imageAlt": "Park map with lettered locations",
  "options": [ { "key": "A", "text": "by the lake" }, { "key": "B", "text": "at the gate" } ],
  "questions": [ { "q": 15, "text": "Café" }, { "q": 16, "text": "Toilets" } ] }
```

## Answer key conventions

`answerKey` maps each question number (as a string) to an **array of acceptable
answers**. Matching is case- and punctuation-insensitive, and internal
whitespace is collapsed (see `src/lib/scoring.ts`).

- **Text answers** — list every acceptable spelling/variant explicitly:
  `"3": ["16 May", "May 16", "16th May"]`, `"10": ["10", "ten"]`.
- **Lettered answers** (matching, map/diagram with a bank, word-bank summaries)
  — store the **letter**: `"21": ["C"]`.
- **"Choose N" multiple choice** — store the chosen letters **sorted and
  comma-joined**: `"14": ["C,E"]`. (The UI always stores them sorted, so this
  matches regardless of click order.)

The number of `answerKey` entries should equal `totalQuestions`, and every `q`
used in the blocks must have a matching key.

## Scoring & band estimate

On submit, `scoreTest` (in `src/lib/scoring.ts`) compares each answer to its
accepted list, counts the raw score out of 40, and converts it with the official
IELTS Listening raw-score → band table (the same table is used for Academic and
General Training). Results and per-question breakdowns are stored per test in
`localStorage` so review mode and the home cards stay in sync.

## Deployment

### GitHub Pages (static export)

A workflow is included at `.github/workflows/deploy.yml`. It builds a static
export and publishes it to Pages on every push to `main`.

1. In your repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Push to `main`. The workflow sets `STATIC_EXPORT=true` and derives
   `NEXT_PUBLIC_BASE_PATH` from your repo name automatically (`/your-repo`).
3. **User/org site or custom domain?** Set `NEXT_PUBLIC_BASE_PATH` to an empty
   string in the workflow (a project site served from
   `https://user.github.io/repo` needs the `/repo` base path; a root domain does not).

The base path is applied to routing and `next/image` by Next automatically, and
to raw `/audio` URLs via the `assetPath()` helper — so links and assets resolve
correctly under a sub-path without any double-prefixing.

### Vercel

Zero config. Import the repo into Vercel and deploy — `vercel.json` is included.
Leave `STATIC_EXPORT` and `NEXT_PUBLIC_BASE_PATH` unset (the app serves from the
domain root). Every test page is statically generated via `generateStaticParams`.

## Customization

- **Theme / colors** — brand tokens live in `src/app/globals.css` (CSS variables
  for light + dark) and `tailwind.config.ts`. Primary navy `#1E3A8A`,
  accent rose `#F43F5E`, background `#F8FAFC`.
- **Fonts** — Plus Jakarta Sans (display) + Inter (body) load from Google Fonts
  via `<link>` tags in `src/app/layout.tsx`. To self-host, swap them for
  `next/font/local` and keep the `--font-inter` / `--font-jakarta` variables.
- **Status colors** for the navigator are the `status.*` tokens in the Tailwind
  config.

## Roadmap

The architecture is intentionally modular so the same engine can host more
modules with little new code:

- **Academic Listening** — already supported by the data model (just add tests).
- **Reading / Writing / Speaking** — add sibling modules that reuse the
  question-type renderers and scoring utilities.
- **Cloud sync & accounts** — the Zustand store is structured so the
  `localStorage` persistence layer can be swapped for Firebase (Auth + Firestore)
  to sync progress across devices and power a teacher dashboard.
- **Analytics** — per-section accuracy, attempt history, and weak-area surfacing.

---

*IELTS Listening Hub is an independent practice tool and is not affiliated with
or endorsed by the IELTS partners (British Council, IDP: IELTS Australia, and
Cambridge University Press & Assessment).*
