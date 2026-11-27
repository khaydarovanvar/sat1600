# SAT 1600 — Redesign Prompt

You are a senior product designer and front-end engineer whose work wins Awwwards Site of the Day. Redesign **SAT 1600**, an offline-first Digital SAT prep web app, so it feels as polished and memorable as an Awwwards winner while staying calm, fast and easy to use for a stressed 16-year-old studying on a cheap Android phone.

## The product (keep every feature)

- **Single HTML file, works offline.** No runtime CDNs, no backend; progress lives in localStorage. Fonts, icons and images must be inlined or system fonts.
- **Trilingual UI: English, Uzbek (Latin), Russian.** Layouts must survive 30–40% longer Russian/Uzbek strings. The typeface must render Cyrillic and Uzbek characters (`oʻ`, `gʻ`, U+02BB).
- **5 main sections** (bottom nav on mobile, side rail on desktop): **Home**, **Learn**, **Practice**, **Mock Tests**, **Profile**.
- **Content:** 2,330 Math and Reading & Writing questions, lessons, 498-word vocabulary (EN/UZ/RU), math terms, video lessons, KaTeX math.
- **Mock test engine:** College Board Practice Tests 4–5 in the app with real module timers, scaled scores and trilingual step-by-step review; plus an "Official Tests 6–11" mode with timed answer sheets next to the PDF booklet.
- **Built-in graphing calculator** from a floating button during Math.
- **Engagement:** Daily Smart Mix (10 questions, 2× XP), spaced-repetition review of mistakes, flashcards (Again / Good / Easy), streaks with freezes and a monthly calendar, target score with a test-date countdown and predicted score, combo bonuses, shareable result cards, first-run onboarding.

## Design direction: "Expressive outside, quiet inside"

Use two modes of intensity:

1. **Showcase moments**, for wow: onboarding, Home hero, finishing a set, a new streak record, mock-test score reveal, share cards. Here use bold editorial type, big numbers, smooth physics-based motion, subtle gradient or noise texture, and one signature interaction (for example, the predicted score counting up along a 400→1600 arc as the student improves).
2. **Focus moments**, for calm: answering questions, mock tests, reading passages, the calculator. Strip it back: no decoration and no animation beyond feedback, generous line height, a high-contrast reading column of about 65 characters, a timer that can be hidden, and nothing that moves on its own.

The student should never pay a usability cost for the visual flair.

## Visual system

- **Brand colors:** keep the identity. Indigo `#4F46E5` is primary and coral `#FF6B57` is the accent. Build a full token scale (bg, surface, surface-2, line, ink, ink-2, muted, good, bad, focus ring) as CSS custom properties, with a real dark theme rather than inverted colors. Correct and incorrect states must not rely on color alone: add an icon and a label.
- **Typography:** one expressive display face for headlines and numbers, plus a highly legible text face for questions. Use a fluid type scale with `clamp()`. Score numbers use tabular figures.
- **Layout:** 8-pt spacing grid, 12-column desktop and 4-column mobile, 16px mobile gutters, large radii (16–20px), soft layered shadows, no horizontal scroll at 360px.
- **Iconography:** one consistent inline-SVG set with a 1.75px stroke. No emoji as UI icons.
- **Motion:** 150–250ms ease-out for UI and spring physics for showcase moments. Honor `prefers-reduced-motion` everywhere. Never animate layout during a timed test.

## Screens to design

1. **Onboarding (3 steps):** language → target score and test date → quick diagnostic or skip. Finish on a "your plan" reveal.
2. **Home:** greeting, streak flame, the predicted-score arc vs. target, countdown, one dominant CTA ("Start today's Smart Mix"), a review-queue badge and continue-where-you-left-off.
3. **Learn:** lessons grouped by SAT domain (Algebra, Advanced Math, Problem-Solving & Data, Geometry & Trig, Craft & Structure, Information & Ideas, Standard English Conventions, Expression of Ideas), with per-skill progress rings.
4. **Practice:** filters by section, domain, difficulty and status (new / wrong / flagged); the question player; vocab flashcards with swipe gestures.
5. **Question player:** passage and question side by side on desktop, stacked with a sticky answer bar on mobile; answer choices as large tap targets (≥48px); flag, eliminate-choice strike-through, calculator, notes; instant feedback with explanation in the selected language.
6. **Mock test mode:** a distraction-free shell with a module timer (5-minute warning), question navigator grid, review-before-submit screen and break screen. After submitting: a cinematic score reveal (total, RW, Math), a domain breakdown, and review of every question.
7. **Official Tests 6–11 companion:** a split view or answer-sheet bubble grid optimized for use next to a PDF, with grid-in input validation.
8. **Profile:** XP and level, a GitHub-style activity heatmap and monthly streak calendar, score history chart, settings (language, theme, timer visibility, font size, reset progress).
9. **States:** empty, loading skeletons, offline badge, error, "streak at risk" nudge, and celebration toasts.

## UX rules

- One primary action per screen. The thumb zone holds the main controls on mobile.
- No more than 2 taps from Home to answering a question.
- Every timed or destructive action needs a confirmation, and exiting a mock test warns first.
- Accessibility: WCAG 2.2 AA contrast, full keyboard support (A–D to answer, F to flag, ←/→ to navigate), visible focus rings, ARIA labels, screen-reader-friendly math.
- Gamification should motivate without guilt: celebrate progress and keep "you lost your streak" messaging gentle.
- Performance: first paint under 1.5s on a mid-range phone, 60fps animations (transform and opacity only), lazy-render heavy views.

## Avoid

- Copying the look, logos or branding of College Board, Bluebook, Khan Academy or Duolingo. Follow familiar digital-SAT conventions in an original visual language.
- Generic SaaS template aesthetics, stock 3D blobs, glassmorphism everywhere, scroll-jacking, or custom cursors that hurt usability.
- Low-contrast gray-on-gray text and tiny touch targets.

## Deliverables

1. A short design rationale: the concept, the moodboard keywords and how the two intensity modes work.
2. Design tokens as CSS variables for light and dark.
3. A component library: buttons, chips, cards, progress ring, score arc, answer choice states, timer, navigator grid, toast, modal, bottom nav, flashcard.
4. High-fidelity responsive layouts for every screen above at 360px, 768px and 1440px.
5. A motion spec for the showcase moments: duration, easing and trigger.
6. Production-ready HTML/CSS/JS that drops into the existing single-file app without breaking localStorage keys (for example `sat1600_onboarded`) or features.
