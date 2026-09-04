# SAT 1600 — Practice

A single-file, offline-first Digital SAT prep app (`sat1600practice_last.html`) in English, Uzbek, and Russian.

## What's inside

- **2,330 practice questions** across Math and Reading & Writing, with lessons, vocabulary (498 words EN/UZ/RU), math terminology, and video lessons.
- **In-app mock tests** — College Board Practice Tests #4 and #5 with real module timing, scaled scoring, and trilingual (EN/UZ/RU) step-by-step answer explanations in the review screen.
- **Official Tests 6–11 companion mode** — timed answer sheets for the College Board paper practice tests in `mocktests/`. Open the official booklet PDF, bubble your answers in the app, and it runs the real module clocks (39 min RW / 43 min Math), scores grid-ins with all accepted forms, and converts raw scores with the official conversion tables. The app stores only answer keys and scoring tables; the test content itself stays in the official PDFs.
- **Built-in graphing calculator** (Desmos-style, offline) available from a floating button on every Math module in both mock engines.
- **Engagement layer** — Daily Smart Mix (personalized 10-question set, 2× XP), spaced-repetition review queue for mistakes, vocabulary flashcards (again/good/easy), streak freezes with a monthly activity calendar, target score + test-date countdown with a predicted score, combo bonuses, and shareable result cards.

## Mock tests folder

`mocktests/` contains the official College Board paper-version Digital SAT practice tests 6–11:

| File | Purpose |
|------|---------|
| `sat-practice-test-N-digital.pdf` | The test booklet — read questions here |
| `sat-practice-test-N-answers-digital.pdf` | Official step-by-step explanations for every question |
| `scoring-sat-practice-test-N-digital.pdf` | Official answer key + score conversion worksheet |

Start a test from **Mock Tests → Official Tests 6–11** in the app.

## Usage

Open `sat1600practice_last.html` in any modern browser. Everything runs locally; progress is saved in the browser (localStorage).
