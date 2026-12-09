# SAT1600 — Complete Web Design Prompt Pack

**Version 1.0 · Web-first · December 2026**  
**Scope: 84 detailed screen prompts — 37 student pages, 23 admin pages, 16 AI student workflows, 8 AI admin capabilities.**

> Use this pack to generate the SAT1600 desktop web experience screen by screen in Figma AI, a UI generator, or a code-generation assistant. The visual direction is original SAT1600; the reference products are used for interaction patterns and feature ideas, not copied layouts, branding, wording, or proprietary assets.

## How to use this pack

1. Paste the **Master Product Prompt** first to establish the whole product and design system.
2. Then paste one page prompt at a time. Generate one screen at 1440×900, review it, and continue. Do not ask the generator to squeeze ten detailed pages into one screenshot unless you explicitly want a contact sheet.
3. For code generation, ask for React + TypeScript components and routes, with realistic mock data first and API integration points clearly separated. Do not claim a backend action succeeded unless it is actually wired.
4. Generate the strict timed exam and AI practice workspaces as separate modes. They share a layout language but have different integrity rules.

## 1. Master Product Prompt — paste this first

```text
You are a principal product designer, senior UX architect and front-end design lead. Design SAT1600, a premium, global Digital SAT preparation platform. Start with the desktop web product. It must feel like a polished, trustworthy academic SaaS platform: clear, calm, precise, motivating and exceptionally usable during high-stakes study.

PRODUCT SCOPE
- Build the full learner web application and the role-based administration web application.
- Support English, Russian and Uzbek (Latin). Interface language and learning-content language are separate preferences.
- In every practice/question-bank/mock setup where a subject scope is relevant, present exactly three clear choices: Math, Reading & Writing, Both. Keep this subject selector separate from test format.
- “Both” means a mixed set across Math and Reading & Writing. In mock selection, Full SAT is the named full-test format and includes both sections; Math-only and Reading & Writing-only are section-specific mock options when the blueprint supports them.
- Exclude school competitions, tournaments, school leaderboards and competition-management pages from the product and navigation.
- The platform includes learning paths, lessons, question bank, timed mocks, AI-assisted practice, post-test AI analysis, study planning, analytics, vocabulary, subscription and administration.
- Use the supplied SAT1600 3D penguin mascot asset pack. Preserve the character's recognizable design: black-and-white penguin, green jacket, orange beak and feet. Do not redraw it as a different character.

BRAND SYSTEM
- Deep green #06452F; emerald #078443; pale mint #EAF7EF; page canvas #F5F8F6; primary text #14231C; secondary text #68766F; gold accent #E5A927; white #FFFFFF.
- Use Inter or Manrope. Strong but restrained type scale. 8px spacing rhythm. 12–18px card radii. Fine neutral borders and soft, low-elevation shadows.
- Premium, modern, friendly but not childish. Use the penguin in onboarding, encouragement, empty states and selected learning moments. Do not place large mascot art in the timed exam workspace or over question content.
- Avoid generic template look, giant gradients, excessive glassmorphism, neon, thick borders, tiny text, crowded dashboards and gratuitous motion.
- Use accessible contrast and clear focus states. Color must never be the only way to communicate status.

WEB LAYOUT SYSTEM
- Design first for 1440×900 and 1366×768; validate 1280, 1024, 768 and 390 widths.
- Authenticated student shell: collapsible left navigation (about 248px expanded / 76px collapsed), top bar about 72px, main content with max-width and responsive grids. Navigation includes Dashboard, Learn, Practice, Mock Tests, Question Bank, AI Tutor, Study Plan, Analytics, Vocabulary, Bookmarks, History, Subscription and Settings. Do not add competitions.
- Admin shell is role-aware, with separate navigation and permission-aware controls.
- Use consistent page headers, breadcrumbs where useful, filter bars, buttons, form fields, tabs, data tables, progress bars, charts, drawers and confirmation dialogs.
- Use desktop density deliberately. Tables must be readable. Provide empty, loading, error, offline, success and permission-denied states when relevant.
- Every visible control needs a real destination/action in the interaction spec. No decorative fake buttons.

SUBJECT CHOICE AND QUESTION BANK
- Subject scope is a reusable control: Math | Reading & Writing | Both. Make the selected state unmistakable and keyboard accessible.
- Selecting Math reveals Math domains and skills; selecting Reading & Writing reveals R&W domains and skills; Both reveals both taxonomies and permits a balanced or user-adjustable distribution.
- Question Bank filters: subject, domain, skill/topic, difficulty (Easy/Medium/Hard), question score/rating where configured, source/collection, locale, solved status, marked-for-review status, redo/missed list, and include/exclude questions also used in full practice tests.
- Add volume choices such as 10, 20, 30, 40, 50 or All, and Timed / Untimed mode. Display the estimated question count and a clear Start Practice Session CTA.
- Filters must work together, update result counts, support Clear all, preserve selection when navigating back and show a helpful no-results state.

PRACTICE AND MOCK MODES
- Separate three experiences: (1) untimed/targeted question practice, (2) AI Practice with a right-side AI Companion, (3) strict timed mock exam.
- In AI Practice, use a PlaynTest-inspired interaction pattern: question workspace on the left; independent AI Companion pane on the right; top toolbar; fixed bottom navigation with Back, Question X of N selector, Submit and Next. The AI panel includes Explain this question, Give me a hint, Show step-by-step solution, Explain why other choices are wrong, and chat.
- In a strict live timed mock, the AI Companion is unavailable. Use a left question pane and right tools pane containing only the calculator/reference tools allowed by the active blueprint. Never show hints, answer keys, solution explanations or correctness feedback before submission.
- Mock exam top bar: Exit with confirmation, section/module label, progress, server-synced timer, warning state and allowed tools. Pause only if blueprint explicitly allows it.
- Mock exam bottom bar: Back, Question X of N dropdown/question navigator, unanswered/marked status, Submit/Next. Keep it fixed and never cover the question or answers.
- Desktop exam layout: left content around 60%, right tools around 40%, independently scrollable, resizable divider. Tablet switches panes to tabs if necessary. Mobile uses full-screen Question/Tools tabs or drawer. Absolutely no overlap.
- Autosave answer and review flag, recover after refresh/disconnect, server-authoritative timing, idempotent submit, blueprint-controlled navigation and explicit confirmation before irreversible submission.
- Use official Desmos Graphing Calculator integration where permitted. Never imitate its proprietary UI or fabricate calculator state. Do not hard-code official exam timing/rules without checking the current official blueprint.

AI LEARNING
- AI must be evidence-grounded in the approved question, verified answer and approved solution. Use progressive hints; explain why wrong options are wrong; provide another method only when mathematically valid.
- Distinguish facts from AI hypotheses. Let learners correct mistake labels. If the official solution is missing or contradictory, say so and raise a content-quality issue rather than guessing.
- AI may operate in guided practice and after a mock is submitted. AI must be blocked at the API/server layer during active timed mocks, not merely hidden in the UI.
- Respect language selection, content quality, safety, privacy, quota and cost limits.

ADMIN
- Create a full admin system for student accounts, questions, question editor, courses, lessons, videos, translations, mock blueprints, subscriptions, analytics, staff roles, permissions, audit logs, support, payment records, notifications, AI tutor configuration, Desmos settings, global settings, service health and integrations.
- Use role-based access, server-side permission checks, audit trails, versioned content and guarded destructive actions.
- No competition-management tools.

CONTENT AND DATA
- Use convincing but explicitly illustrative demo content. Never invent real learner counts, scores, testimonials, subscriptions or financial performance.
- Preserve stable question IDs, answer IDs, taxonomy IDs and version history across language translations.
- Any score estimate must be labeled as an unofficial SAT1600 estimate and show method/version. Never imply it is an official College Board score.
- Sample questions should be original and must not reproduce protected or real SAT questions.

DELIVERABLE QUALITY
- Produce each screen as an independent, complete, high-fidelity desktop web page, not a collage.
- Use realistic sample text, data and states. Keep page-to-page navigation and interaction patterns consistent.
- Use reusable components and design tokens so the app can be implemented in React + TypeScript. Separate UI state from API/service logic.
- Include responsive behavior, accessibility notes, loading/empty/error/success states, and interaction outcomes in each screen.
- The design should look ready for a premium public launch, not a wireframe or generic dashboard kit.
```

## 2. Key layout reference: Question Bank

### Prompt — Student Question Bank / Custom Practice Builder

```text
Design an exceptionally polished SAT1600 Question Bank page inspired by the clarity of leading SAT practice platforms and the filtering reference screenshot provided by the user, but create an original SAT1600 layout.

Use a two-column desktop workspace below the shared student shell. The left column is the question taxonomy and subject scope. The right column is practice configuration. Start with a segmented subject selector: Math | Reading & Writing | Both. Selecting Math displays Algebra, Advanced Math, Problem-Solving and Data Analysis, Geometry and Trigonometry. Selecting Reading & Writing displays Information and Ideas, Craft and Structure, Expression of Ideas, and Standard English Conventions. Both shows all subject domains and lets the learner choose a balanced or custom mix.

For each domain, show a selectable row with checkbox, domain name, available question count, expand chevron and nested skill checkboxes. The right panel contains:
- Questions also in full practice tests: Include / Exclude.
- Difficulty segmented control: Easy / Medium / Hard (allow multi-select only if clearly labeled).
- Question score range slider, labeled and accessible.
- Solved filter: All / Solved / Unsolved.
- Marked for Review: All / Marked / Not marked.
- Redo List: All / Incorrect / Previously attempted / Bookmarked, where data supports it.
- Volume: 10 / 20 / 30 / 40 / 50 / All.
- Mode: Timed / Untimed.
- Selected filters summary with removable chips, Clear all and an updated result count.

Anchor a strong Start Practice Session button at the bottom of the configuration panel. Show a compact preview of the next question set composition: subject mix, domain coverage, difficulty mix, volume and estimated duration. Do not fabricate live result counts; demo counts must be visibly sample data.

Use a clean white/mint canvas, dark green typography, emerald selected states, fine borders and high-quality spacing. Every filter must combine logically, keyboard navigation must work, and the whole layout must collapse into stacked cards on tablet/mobile without losing the subject selector or Start action. The page should feel professional and focused rather than crowded.
```

## 3. Timed Mock Exam vs AI Practice — do not merge these modes

### Prompt A — Strict Timed Mock Exam Workspace

```text
Design a full-screen, distraction-free exam workspace at 1440×900. Remove the normal sidebar and marketing. Top bar: Exit with confirmation, test/section/module label, question progress, server-synced countdown timer with warning states, permitted calculator/tools and compact accessible controls. Main body: left question pane about 58–64% width, right tool pane about 36–42% width, separated by a draggable divider with a visible collapse control. Left pane contains question number, Mark for Review, passage or prompt, image/graph/table support, answer options/numeric input and clear selected state. Right pane contains official Desmos and only approved exam tools; never show AI during a live timed mock. Bottom bar is fixed and always visible: Back, Question X of N dropdown/question navigator, unanswered/marked state, Submit/Next actions. The question body scrolls independently; the bottom bar never covers answer choices. No horizontal overlap at any width. At tablet widths switch tools to tabs if needed; on mobile make Question and Tools full-screen tabs/drawer. Save every response and flag automatically, show save status, recover after connection loss, and obey blueprint navigation rules. No AI, hints, answers or explanations until submission.
```

### Prompt B — PlaynTest-inspired AI Practice Workspace

```text
Use the PlaynTest-inspired AI practice layout requested by the user: persistent exam toolbar at top, question workspace on the left and a dedicated AI Companion panel on the right. Top bar includes Exit, streak/session progress, elapsed timer or practice timer, calculator, notes, mark/bookmark and AI Companion toggle. Left pane includes question number, review flag, question stem, options/input and selected answer. Bottom bar stays visible with Back, Question X of N dropdown, Submit and Next. Right AI Companion has quick actions: Explain this question, Give me a hint, Show step-by-step solution, Explain why other choices are wrong; followed by a chat composer and conversation. The right panel is independently scrollable and can be resized/collapsed. At narrow widths use Question / AI Companion tabs. No overlap: neither panel may cover the question, answer choices, timer or bottom navigation. Show feedback only after submit in practice mode. For Math, support official Desmos as a separate right-panel tab alongside AI Companion. Clearly label the mode as AI Practice, not a live mock.
```

**Important product rule:** the right-side AI Companion belongs to AI Practice and post-submission review. The strict live timed mock uses a tools pane, not an AI Tutor pane. This preserves the exam simulation and the original SAT1600 specification's exam-integrity rules.

## 4. Student Web Application — 37 pages

### 01. W-S01 — Welcome / Landing Entry

```text
Create the high-fidelity desktop web screen **Welcome / Landing Entry** (W-S01) for the student-facing SAT1600 web application. The page objective is: Introduce SAT1600 and convert visitors into registered learners.

**Composition and layout:** Create a premium public landing page with a slim navigation bar, strong hero headline, CTA pair (Start preparing / Sign in), the SAT1600 penguin in a confident study pose, a concise product overview, Math and Reading & Writing value propositions, a three-step preparation flow, feature cards, real product preview panels, pricing teaser and FAQ. Use realistic but clearly illustrative copy; no fabricated testimonials or learner counts.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Get Started opens onboarding; Sign In opens authentication; navigation to courses, pricing and FAQ. Responsive hero stacks on tablet/mobile.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 02. W-S02 — Language Selection

```text
Create the high-fidelity desktop web screen **Language Selection** (W-S02) for the student-facing SAT1600 web application. The page objective is: Choose interface language.

**Composition and layout:** Use three large language cards: English, Русский and O‘zbekcha (Latin), each with a native-language preview and selected border/check state. Include separate controls for interface language and preferred learning-content language where appropriate.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Persist interface locale separately from learning-content language; preserve progress when changed.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 03. W-S03 — Registration

```text
Create the high-fidelity desktop web screen **Registration** (W-S03) for the student-facing SAT1600 web application. The page objective is: Create a secure student account.

**Composition and layout:** Centered registration panel or split layout with mascot/benefits; name, email, password, consent, supported SSO.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Server validation, email verification, duplicate handling, rate limiting and password-manager support.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 04. W-S04 — Login

```text
Create the high-fidelity desktop web screen **Login** (W-S04) for the student-facing SAT1600 web application. The page objective is: Authenticate returning users.

**Composition and layout:** Email/password, visibility toggle, Forgot Password, SSO options and Sign Up.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Generic credential errors; return to intended destination; secure session handling.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 05. W-S05 — Password Recovery

```text
Create the high-fidelity desktop web screen **Password Recovery** (W-S05) for the student-facing SAT1600 web application. The page objective is: Recover account access.

**Composition and layout:** Email form, send reset link, return to login and success guidance.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Expiring single-use reset token; neutral confirmation; rate limits.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 06. W-S06 — Target Score Setup

```text
Create the high-fidelity desktop web screen **Target Score Setup** (W-S06) for the student-facing SAT1600 web application. The page objective is: Capture the student's SAT goal.

**Composition and layout:** Make the target-score setup an empowering onboarding step. Show a 400–1600 target selector, separate optional current/baseline score, a simple visual gap-to-goal indicator, a short explanation that a target is a goal rather than a prediction, and Continue / Skip controls.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Save goal for recommendations; never represent it as a predicted result.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 07. W-S07 — Exam Date Setup

```text
Create the high-fidelity desktop web screen **Exam Date Setup** (W-S07) for the student-facing SAT1600 web application. The page objective is: Record planned SAT date.

**Composition and layout:** Date picker, countdown preview, not-sure option and reminder preferences.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Use local timezone; update plan when date changes; allow skipping.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 08. W-S08 — Daily Study Goal

```text
Create the high-fidelity desktop web screen **Daily Study Goal** (W-S08) for the student-facing SAT1600 web application. The page objective is: Create a realistic routine.

**Composition and layout:** Weekly calendar selector, minutes/day, preferred reminder time, weekly total and Continue.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Generate editable plan; allow rest days and later changes.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 09. W-S09 — Diagnostic Introduction

```text
Create the high-fidelity desktop web screen **Diagnostic Introduction** (W-S09) for the student-facing SAT1600 web application. The page objective is: Explain the initial assessment.

**Composition and layout:** Show the diagnostic as a clearly labeled baseline assessment, not a scored official test. Summarize subject coverage, estimated duration, number of questions, whether a timer is used, save/recovery behavior and what the student receives afterward.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Create versioned session; clearly label it as baseline assessment.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 10. W-S10 — Diagnostic Test

```text
Create the high-fidelity desktop web screen **Diagnostic Test** (W-S10) for the student-facing SAT1600 web application. The page objective is: Measure starting ability.

**Composition and layout:** Use a quiet assessment shell with compact progress, clear question content, answer controls, previous/next navigation, optional question navigator and autosave status. Keep the assessment focused and avoid promotional UI.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Autosave responses, recover after disconnect, prevent duplicate submission; responsive single-column fallback.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 11. W-S11 — Diagnostic Results

```text
Create the high-fidelity desktop web screen **Diagnostic Results** (W-S11) for the student-facing SAT1600 web application. The page objective is: Turn baseline performance into next steps.

**Composition and layout:** Show baseline results with separate Math and Reading & Writing performance, domain-level strengths and needs, confidence labels based on sample size, and a clear next-step study plan CTA. Distinguish measured accuracy from any estimated SAT score.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Use actual responses; label estimate as unofficial; link each recommendation to relevant content.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 12. W-S12 — Student Dashboard

```text
Create the high-fidelity desktop web screen **Student Dashboard** (W-S12) for the student-facing SAT1600 web application. The page objective is: Provide a central daily learning workspace.

**Composition and layout:** Create a polished learning dashboard with a collapsible left sidebar, top search/notifications/language/profile bar, welcome header, target score and exam countdown, Continue Learning hero, quick actions for Practice / Mock Tests / Question Bank, weekly goal progress, Math and Reading & Writing progress cards, recent attempts and a focused recommendation panel. Use mascot art sparingly as an encouraging guide.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Resume exact activity; personalized next action; all metrics from real events. Keep primary action visually dominant.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 13. W-S13 — Learning Center

```text
Create the high-fidelity desktop web screen **Learning Center** (W-S13) for the student-facing SAT1600 web application. The page objective is: Browse the learning catalog.

**Composition and layout:** Use a discoverable catalog with subject switcher (Math / Reading & Writing / Both), search, domain cards, mastery/progress indicators, recommended next lesson, filters by level and recently opened items. Both is a cross-subject learning view, not a new SAT section.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Open domains/topics; filter by level/status; show entitlement and completion state.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 14. W-S14 — SAT Math Domain

```text
Create the high-fidelity desktop web screen **SAT Math Domain** (W-S14) for the student-facing SAT1600 web application. The page objective is: Explore Math domains.

**Composition and layout:** Organize Math into the four familiar content domains: Algebra; Advanced Math; Problem-Solving and Data Analysis; Geometry and Trigonometry. Each domain card should show mastery, skills completed, lesson/practice counts and a next action.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Open topic or domain practice; show prerequisite and mastery states.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 15. W-S15 — Reading & Writing Domain

```text
Create the high-fidelity desktop web screen **Reading & Writing Domain** (W-S15) for the student-facing SAT1600 web application. The page objective is: Explore Reading & Writing domains.

**Composition and layout:** Organize Reading & Writing around Information and Ideas; Craft and Structure; Expression of Ideas; and Standard English Conventions. Cards should link to a skill pathway, sample question style, lesson count and measured mastery.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Open topic, lesson or targeted practice.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 16. W-S16 — Topic Detail / Lesson List

```text
Create the high-fidelity desktop web screen **Topic Detail / Lesson List** (W-S16) for the student-facing SAT1600 web application. The page objective is: Explain topic objectives and sequence.

**Composition and layout:** Breadcrumbs, description, objectives, prerequisites, ordered lesson list, duration, progress and related practice.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Start/continue lessons; open practice; track actual activity completion.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 17. W-S17 — Video Lesson Player

```text
Create the high-fidelity desktop web screen **Video Lesson Player** (W-S17) for the student-facing SAT1600 web application. The page objective is: Deliver localized teacher videos and slides.

**Composition and layout:** Make the lesson player a premium two-pane learning layout: video/teacher area and lesson outline on desktop, transcript/captions/notes in supporting panels, timestamp bookmarks and linked practice. Do not let the player controls cover subtitles or learning content.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Save playback position; switch caption/content language; desktop side-by-side, narrower layouts stack or tab.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 18. W-S18 — Question Practice

```text
Create the high-fidelity desktop web screen **Question Practice** (W-S18) for the student-facing SAT1600 web application. The page objective is: Provide focused SAT practice.

**Composition and layout:** Design a focused question-practice workspace. Include a persistent subject badge, domain/skill label, difficulty, question number, stem/passage/diagram region, answer choices or numeric response, Submit Answer, Mark for Review, Bookmark, Previous/Next and optional calculator. After submit, reveal a separate feedback state with correct answer and explanation; never mix feedback into the unanswered state.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Submit once, show feedback/explanation, update attempt history; preserve state when navigating.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 19. W-S19 — Explanation & AI Tutor

```text
Create the high-fidelity desktop web screen **Explanation & AI Tutor** (W-S19) for the student-facing SAT1600 web application. The page objective is: Teach the reasoning behind answers.

**Composition and layout:** Show a clear verified solution area, progressive Hint 1 / Hint 2 / Full Solution controls, why-each-distractor-is-wrong explanations, alternative method, related lesson links and an AI tutor conversation panel. AI responses must be grounded in the approved question answer and solution.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Hints before full solution if requested; secure backend AI; cite/ground explanation in relevant learning content where available.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 20. W-S20 — Mistake Review

```text
Create the high-fidelity desktop web screen **Mistake Review** (W-S20) for the student-facing SAT1600 web application. The page objective is: Turn incorrect responses into revision.

**Composition and layout:** Use a filterable mistake-review workspace with Math / Reading & Writing / Both filter, skill, error type, date and test filters; question preview; student's response versus verified answer; concise explanation; Retry and Add to Study Plan actions.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Retry creates new attempt; repeated-error insights; mastery requires repeated evidence.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 21. W-S21 — Bookmarks

```text
Create the high-fidelity desktop web screen **Bookmarks** (W-S21) for the student-facing SAT1600 web application. The page objective is: Store questions, lessons and vocabulary.

**Composition and layout:** Tabbed library, search, sort, tags, saved date, preview and remove controls.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Open item in original context; sync across devices; bulk management where useful.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 22. W-S22 — Study Planner

```text
Create the high-fidelity desktop web screen **Study Planner** (W-S22) for the student-facing SAT1600 web application. The page objective is: Organize preparation around exam date.

**Composition and layout:** Use a week-first study planner with calendar/agenda toggle, daily task cards, minutes, subject and skill labels, completion controls, drag-and-drop only as an optional desktop shortcut, and accessible reschedule controls. Show workload balance between Math and Reading & Writing.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Complete/reschedule tasks; edit study goal; update reminders. Provide keyboard-accessible alternatives to drag/drop.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 23. W-S23 — Mock Test Selection

```text
Create the high-fidelity desktop web screen **Mock Test Selection** (W-S23) for the student-facing SAT1600 web application. The page objective is: Choose full, section or module practice.

**Composition and layout:** Present mock options as distinct cards: Full SAT (both sections), Math-only, Reading & Writing-only, and a custom/section option where supported. Let users choose subject scope (Math / Reading & Writing / Both) independently from test format. Show duration, modules, question count, allowed tools, latest attempt, eligibility and Resume/Start. Never start a timer from the catalog card.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Create session, check subscription entitlement and safely resume existing session.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 24. W-S24 — Digital SAT Mock Test

```text
Create the high-fidelity desktop web screen **Digital SAT Mock Test** (W-S24) for the student-facing SAT1600 web application. The page objective is: Deliver a focused Digital SAT-style simulation.

**Composition and layout:** This page is the strict timed exam shell. Use a dedicated full-screen interface without the normal dashboard sidebar. Keep the question area on the left and a resizable tool workspace on the right. The right pane may contain official Desmos and approved reference tools only when the active exam blueprint permits them. Do not show AI Tutor, hints, answer keys, explanations or correctness feedback during a live timed mock.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Verify current official structure/timing/rules; autosave and recover; version routing; confirm submission. Original SAT1600 design, not a copy of Bluebook.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 25. W-S25 — Mock Test Results

```text
Create the high-fidelity desktop web screen **Mock Test Results** (W-S25) for the student-facing SAT1600 web application. The page objective is: Explain performance after a mock test.

**Composition and layout:** Create a results overview with a large unofficial SAT1600 estimate clearly labeled as an estimate, Math and Reading & Writing section summaries, raw accuracy, domain breakdown, pacing, completion details, and clear actions: Review Questions, View AI Analysis, Create Study Plan and Retake when allowed.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Use versioned scoring; distinguish raw accuracy from scaled estimate; never claim official score.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 26. W-S26 — Vocabulary

```text
Create the high-fidelity desktop web screen **Vocabulary** (W-S26) for the student-facing SAT1600 web application. The page objective is: Build SAT vocabulary.

**Composition and layout:** Searchable vocabulary table/cards, definition, example, synonyms, translations, tags and learning status.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Save word; mark learning/known; open flashcard; filter by topic.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 27. W-S27 — Vocabulary Flashcards

```text
Create the high-fidelity desktop web screen **Vocabulary Flashcards** (W-S27) for the student-facing SAT1600 web application. The page objective is: Support active recall and spaced repetition.

**Composition and layout:** Large flashcard, reveal definition, example, translation, known/review-again controls and session progress.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Schedule review interval from response; keyboard controls and accessible motion.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 28. W-S28 — Analytics

```text
Create the high-fidelity desktop web screen **Analytics** (W-S28) for the student-facing SAT1600 web application. The page objective is: Show evidence of learning progress.

**Composition and layout:** Create an evidence-rich analytics page with score trend, section accuracy, domain mastery, question volume, time-per-question distribution, mock history and filters for date, subject and test. Every insight should link to the relevant practice set. Show denominators/sample sizes.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Filter by date/subject; link insights to practice; label sample size and estimates.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 29. W-S38 — Profile

```text
Create the high-fidelity desktop web screen **Profile** (W-S38) for the student-facing SAT1600 web application. The page objective is: Show learning identity and progress.

**Composition and layout:** Profile header, avatar, nickname, target, best practice estimate, study days, achievements and visibility controls.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Edit profile; control public visibility; nickname by default.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 30. W-S39 — Settings

```text
Create the high-fidelity desktop web screen **Settings** (W-S39) for the student-facing SAT1600 web application. The page objective is: Control preferences, privacy and security.

**Composition and layout:** Tabbed/sectioned settings for locale, content language, theme, notifications, privacy, accessibility, password, connected accounts, export/delete.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Save preferences; confirm sensitive actions; locale changes must not reset progress.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 31. W-S40 — Subscription

```text
Create the high-fidelity desktop web screen **Subscription** (W-S40) for the student-facing SAT1600 web application. The page objective is: Explain and manage plan.

**Composition and layout:** Design transparent subscription plans with a feature comparison table, current plan, renewal date, included mock tests/AI quotas, payment history, invoices, upgrade/downgrade and cancellation flows. Avoid dark patterns; display the exact renewal amount and billing interval before checkout.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Enforce entitlements server-side; actual currency/tax/renewal terms; provider webhooks authoritative.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 32. W-S41 — Notifications

```text
Create the high-fidelity desktop web screen **Notifications** (W-S41) for the student-facing SAT1600 web application. The page objective is: Review account and learning updates.

**Composition and layout:** Notification center with category filters, read/unread, bulk mark read and preference link.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Deep-link to relevant page; sync read state; respect consent.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 33. W-S42 — Install / Offline Library

```text
Create the high-fidelity desktop web screen **Install / Offline Library** (W-S42) for the student-facing SAT1600 web application. The page objective is: Install PWA and manage offline content.

**Composition and layout:** Make offline capability understandable: supported content, available storage, download status, last sync, limitations and install instructions. Do not imply that all mock exams or AI features work offline if they do not.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Cache only supported assets; explain limitations; handle sync conflicts and app updates.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 34. W-S43 — Edit Profile

```text
Create the high-fidelity desktop web screen **Edit Profile** (W-S43) for the student-facing SAT1600 web application. The page objective is: Edit student details.

**Composition and layout:** Profile form for display name, avatar, optional grade/region and verified email status.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Validate; email changes require verification; collect minimum personal data.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 35. W-S44 — Offline Downloads

```text
Create the high-fidelity desktop web screen **Offline Downloads** (W-S44) for the student-facing SAT1600 web application. The page objective is: Manage offline content.

**Composition and layout:** Download manager table/list with content type, size, progress, version, last update and remove action.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Handle queued/partial/failed downloads, storage full and content version changes.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 36. W-S45 — Help & Support

```text
Create the high-fidelity desktop web screen **Help & Support** (W-S45) for the student-facing SAT1600 web application. The page objective is: Help users resolve issues.

**Composition and layout:** Help center search, category cards, popular articles, contact support and report issue.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Search articles; create support ticket; do not expose private account details.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 37. W-S46 — Support Chat

```text
Create the high-fidelity desktop web screen **Support Chat** (W-S46) for the student-facing SAT1600 web application. The page objective is: Communicate with support.

**Composition and layout:** Full-width ticket conversation, agent status, message composer, supported attachments, ticket reference and history.
Use the authenticated student app shell unless this is an exam/onboarding/auth screen: 248px collapsible left navigation, 72px top bar, white content surfaces on a very light mint-tinted background, and a clear primary action. Navigation must not include competitions.

**Interactions and business rules:** Secure messages; scan/limit attachments; queue if offline; do not promise live support unless staffed.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: All controls work; localized; responsive; accessible; relevant states exist; same data and rules as mobile.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

## 5. AI Student Workflows — 16 pages

### 01. AI-01 — Mock Test Lobby

**Workflow requirement:** Choose full-length mock or section test; select published blueprint and language; show blueprint-driven duration, question count, rules, device readiness and permitted tools. Continuing goes to instructions; it does not start the timer.

```text
Design the complete high-fidelity SAT1600 web screen **Mock Test Lobby** (AI-01). Place a clear mode selector above the fold: Full SAT (Math + Reading & Writing), Math only, Reading & Writing only, and section/module practice when available. Add subject chips (Math / Reading & Writing / Both) separately from test format to avoid ambiguity. Each test card shows blueprint name/version, duration, modules, question count, calculator policy, last attempt, and resume status. Primary CTA is Continue to Instructions; do not start timing here. Use the SAT1600 master design system, desktop-first 1440×900, realistic demo content, strong hierarchy, fully visible controls, no overlap, and responsive behavior. Every metric must be grounded in the provided sample data; never fabricate real platform metrics. Keep all AI behavior consistent with the verified-question and exam-integrity rules.
```

### 02. AI-02 — Exam Instructions & Check

**Workflow requirement:** Show module structure, timer rules, break/navigation rules, autosave/recovery, permitted calculator, and device/network checks. Require explicit acknowledgement and server-side attempt creation before starting.

```text
Design the complete high-fidelity SAT1600 web screen **Exam Instructions & Check** (AI-02). Use a preflight checklist: browser/device support, stable connection, screen size, saved-session readiness and permitted calculator. Show sections/modules, timing/break rules, navigation policy, autosave/recovery and accommodation state only when authorized. Add required acknowledgement checkbox and a prominent Start Test button. Timer begins only after server confirms attempt creation. Use the SAT1600 master design system, desktop-first 1440×900, realistic demo content, strong hierarchy, fully visible controls, no overlap, and responsive behavior. Every metric must be grounded in the provided sample data; never fabricate real platform metrics. Keep all AI behavior consistent with the verified-question and exam-integrity rules.
```

### 03. AI-03 — Timed Exam Workspace — PlaynTest-inspired

**Workflow requirement:** Dedicated distraction-free exam workspace. Left: question number, stem, passage/diagram, answer options and mark-for-review. Right: resizable tool workspace with official Desmos calculator when permitted. Persistent top bar: section/module, server-synced timer, pause only if blueprint allows, exit/submit controls. Bottom: previous, next, question navigator and submit. No overlap; no dashboard sidebar. AI hints and explanations are blocked during active timed mocks.

```text
Design the complete high-fidelity SAT1600 web screen **Timed Exam Workspace — PlaynTest-inspired** (AI-03). Design a full-screen, distraction-free exam workspace at 1440×900. Remove the normal sidebar and marketing. Top bar: Exit with confirmation, test/section/module label, question progress, server-synced countdown timer with warning states, permitted calculator/tools and compact accessible controls. Main body: left question pane about 58–64% width, right tool pane about 36–42% width, separated by a draggable divider with a visible collapse control. Left pane contains question number, Mark for Review, passage or prompt, image/graph/table support, answer options/numeric input and clear selected state. Right pane contains official Desmos and only approved exam tools; never show AI during a live timed mock. Bottom bar is fixed and always visible: Back, Question X of N dropdown/question navigator, unanswered/marked state, Submit/Next actions. The question body scrolls independently; the bottom bar never covers answer choices. No horizontal overlap at any width. At tablet widths switch tools to tabs if needed; on mobile make Question and Tools full-screen tabs/drawer. Save every response and flag automatically, show save status, recover after connection loss, and obey blueprint navigation rules. No AI, hints, answers or explanations until submission. Use the SAT1600 master design system, desktop-first 1440×900, realistic demo content, strong hierarchy, fully visible controls, no overlap, and responsive behavior. Every metric must be grounded in the provided sample data; never fabricate real platform metrics. Keep all AI behavior consistent with the verified-question and exam-integrity rules.
```

### 04. AI-04 — Review & Submit

**Workflow requirement:** Show answered, unanswered and marked-for-review counts and a navigable question list. Return only where the blueprint permits. Final submission requires confirmation and is idempotent.

```text
Design the complete high-fidelity SAT1600 web screen **Review & Submit** (AI-04). Use a focused review/submit checkpoint: summary cards for Answered / Unanswered / Marked, numbered question list with status labels/icons (not color alone), filters for unanswered and marked, click-to-return only if allowed by blueprint, and a final Submit Section/Test confirmation modal that explains irreversible submission. Submission must be idempotent and show a clear processing state. Use the SAT1600 master design system, desktop-first 1440×900, realistic demo content, strong hierarchy, fully visible controls, no overlap, and responsive behavior. Every metric must be grounded in the provided sample data; never fabricate real platform metrics. Keep all AI behavior consistent with the verified-question and exam-integrity rules.
```

### 05. AI-05 — Mock Results

**Workflow requirement:** Show completion, raw performance, section/domain breakdown, pacing and a clearly labeled unofficial SAT1600 score estimate with methodology/version. Do not imply official College Board scoring.

```text
Design the complete high-fidelity SAT1600 web screen **Mock Results** (AI-05). Use a result hero with unofficial SAT1600 score estimate and exact methodology/version label. Separate Math and Reading & Writing; show raw correct/incorrect/unanswered counts, time, pacing, domain-level performance, confidence/sample size, and buttons to review or open analysis. Avoid implying an official College Board score. Use the SAT1600 master design system, desktop-first 1440×900, realistic demo content, strong hierarchy, fully visible controls, no overlap, and responsive behavior. Every metric must be grounded in the provided sample data; never fabricate real platform metrics. Keep all AI behavior consistent with the verified-question and exam-integrity rules.
```

### 06. AI-06 — AI Exam Analysis

**Workflow requirement:** Summarize evidence-based strengths, priority skills, wrong/unanswered questions, pacing patterns and candidate mistake categories. Distinguish observed facts from AI hypotheses.

```text
Design the complete high-fidelity SAT1600 web screen **AI Exam Analysis** (AI-06). Create an AI-generated report that separates Verified observations from AI-generated hypotheses. Include strengths with evidence, priority weaknesses, wrong/unanswered questions, recurring error categories, time pressure patterns, recommended next skills and a short action plan. Link each insight to source questions and provide Report an issue. Use the SAT1600 master design system, desktop-first 1440×900, realistic demo content, strong hierarchy, fully visible controls, no overlap, and responsive behavior. Every metric must be grounded in the provided sample data; never fabricate real platform metrics. Keep all AI behavior consistent with the verified-question and exam-integrity rules.
```

### 07. AI-07 — Question Review + AI Tutor

**Workflow requirement:** Show original question/version, student's answer, verified answer, approved step-by-step solution, progressive hints, alternative method, contextual tutor chat and report-issue action. If solution is missing or inconsistent, show unavailable and flag it.

```text
Design the complete high-fidelity SAT1600 web screen **Question Review + AI Tutor** (AI-07). Create a deep review workspace. Left: question navigator filtered by All / Correct / Incorrect / Unanswered / Marked. Center: original question with student's answer and verified correct answer. Right: AI Tutor tabs Solution / Hints / Why Others / Ask Tutor. Use progressive hints before showing full solution, alternative method, concept link and source question/version. If the verified solution is absent or contradictory, do not invent one; display a content issue state. Use the SAT1600 master design system, desktop-first 1440×900, realistic demo content, strong hierarchy, fully visible controls, no overlap, and responsive behavior. Every metric must be grounded in the provided sample data; never fabricate real platform metrics. Keep all AI behavior consistent with the verified-question and exam-integrity rules.
```

### 08. AI-08 — AI Practice Setup

**Workflow requirement:** Choose Math or Reading and Writing, skill/domain, difficulty, number of questions/session length, language and coaching intensity. Label clearly as AI Practice, not a mock exam.

```text
Design the complete high-fidelity SAT1600 web screen **AI Practice Setup** (AI-08). Make subject choice explicit and prominent: Math, Reading & Writing, Both. Below, reveal the relevant domain/skill taxonomy dynamically. Add difficulty (Easy / Medium / Hard), question count (10/20/30/40/50/custom), session duration, language (EN/RU/UZ Latin), mode (guided / independent), hint frequency and calculator availability. Both means a balanced mix across both subjects; show the planned distribution before start. Use the SAT1600 master design system, desktop-first 1440×900, realistic demo content, strong hierarchy, fully visible controls, no overlap, and responsive behavior. Every metric must be grounded in the provided sample data; never fabricate real platform metrics. Keep all AI behavior consistent with the verified-question and exam-integrity rules.
```

### 09. AI-09 — AI Practice Session

**Workflow requirement:** Practice question workspace with optional hint ladder, AI tutor, explanation reveal, official Desmos integration for Math, progress, pause and end controls. Save practice separately from mock results.

```text
Design the complete high-fidelity SAT1600 web screen **AI Practice Session** (AI-09). Use the PlaynTest-inspired AI practice layout requested by the user: persistent exam toolbar at top, question workspace on the left and a dedicated AI Companion panel on the right. Top bar includes Exit, streak/session progress, elapsed timer or practice timer, calculator, notes, mark/bookmark and AI Companion toggle. Left pane includes question number, review flag, question stem, options/input and selected answer. Bottom bar stays visible with Back, Question X of N dropdown, Submit and Next. Right AI Companion has quick actions: Explain this question, Give me a hint, Show step-by-step solution, Explain why other choices are wrong; followed by a chat composer and conversation. The right panel is independently scrollable and can be resized/collapsed. At narrow widths use Question / AI Companion tabs. No overlap: neither panel may cover the question, answer choices, timer or bottom navigation. Show feedback only after submit in practice mode. For Math, support official Desmos as a separate right-panel tab alongside AI Companion. Clearly label the mode as AI Practice, not a live mock. Use the SAT1600 master design system, desktop-first 1440×900, realistic demo content, strong hierarchy, fully visible controls, no overlap, and responsive behavior. Every metric must be grounded in the provided sample data; never fabricate real platform metrics. Keep all AI behavior consistent with the verified-question and exam-integrity rules.
```

### 10. AI-10 — Mistake Intelligence

**Workflow requirement:** Filter by skill, mistake category, date and test. Show question evidence and candidate category (concept gap, calculation slip, misread prompt, strategy, reasoning, time pressure or uncertain guess). Let learner correct AI classification.

```text
Design the complete high-fidelity SAT1600 web screen **Mistake Intelligence** (AI-10). Use a mistake-insights dashboard with filters for subject, skill, test, date and category. Categories: concept gap, calculation slip, misread prompt, strategy issue, reasoning issue, time pressure, uncertain guess and unclassified. Every category must show question evidence and allow the student to correct the classification. Use the SAT1600 master design system, desktop-first 1440×900, realistic demo content, strong hierarchy, fully visible controls, no overlap, and responsive behavior. Every metric must be grounded in the provided sample data; never fabricate real platform metrics. Keep all AI behavior consistent with the verified-question and exam-integrity rules.
```

### 11. AI-11 — Time Management Analysis

**Workflow requirement:** Show per-question timeline, time by skill/topic, pace and accuracy-versus-time. Recommendations must derive from actual events; do not infer emotion or confidence.

```text
Design the complete high-fidelity SAT1600 web screen **Time Management Analysis** (AI-11). Show a per-question timeline with time spent, answer changes, skips and review flags. Add skill/topic aggregates, pace bands and accuracy-versus-time chart. Recommendations should be based on observed timestamps and response events; never infer emotion or confidence. Use the SAT1600 master design system, desktop-first 1440×900, realistic demo content, strong hierarchy, fully visible controls, no overlap, and responsive behavior. Every metric must be grounded in the provided sample data; never fabricate real platform metrics. Keep all AI behavior consistent with the verified-question and exam-integrity rules.
```

### 12. AI-12 — Desmos AI Coach

**Workflow requirement:** Use official Desmos Graphing Calculator API alongside guided graphing instructions. Explain expressions and steps; never fabricate graph output or calculator state.

```text
Design the complete high-fidelity SAT1600 web screen **Desmos AI Coach** (AI-12). Use a Desmos coaching workspace with a graphing area and separate coach panel. Explain what expression to enter, why a graph or intersection is useful, and how to interpret the result. Render the real official calculator integration, not a simulated graph. AI explanations must not claim a calculator action happened unless it is observed. Use the SAT1600 master design system, desktop-first 1440×900, realistic demo content, strong hierarchy, fully visible controls, no overlap, and responsive behavior. Every metric must be grounded in the provided sample data; never fabricate real platform metrics. Keep all AI behavior consistent with the verified-question and exam-integrity rules.
```

### 13. AI-13 — Similar Question Set

**Workflow requirement:** Recommend validated question-bank items by skill/difficulty. AI-drafted items require independent answer, solution, translation and quality review before scored use.

```text
Design the complete high-fidelity SAT1600 web screen **Similar Question Set** (AI-13). Show similar questions grouped by matching skill and difficulty. Each recommended item needs a verified answer, explanation, language review and source/provenance metadata before it can be used in scored practice. Distinguish published bank items from AI-drafted candidates. Use the SAT1600 master design system, desktop-first 1440×900, realistic demo content, strong hierarchy, fully visible controls, no overlap, and responsive behavior. Every metric must be grounded in the provided sample data; never fabricate real platform metrics. Keep all AI behavior consistent with the verified-question and exam-integrity rules.
```

### 14. AI-14 — Personalized Study Plan

**Workflow requirement:** Turn verified weak-skill evidence into weekly tasks, effort estimates, due dates, completion tracking and learner-controlled replanning.

```text
Design the complete high-fidelity SAT1600 web screen **Personalized Study Plan** (AI-14). Create a weekly plan view with tasks, subject, skill, estimated minutes, target date, priority, completion status and reason for recommendation. Let learners accept, edit, reorder, skip or regenerate tasks. Avoid overloading the student; balance Math and Reading & Writing according to evidence and exam date. Use the SAT1600 master design system, desktop-first 1440×900, realistic demo content, strong hierarchy, fully visible controls, no overlap, and responsive behavior. Every metric must be grounded in the provided sample data; never fabricate real platform metrics. Keep all AI behavior consistent with the verified-question and exam-integrity rules.
```

### 15. AI-15 — Multi-Test Progress

**Workflow requirement:** Compare attempts only when scoring blueprint versions are comparable. Show caveats when test forms or scoring versions differ.

```text
Design the complete high-fidelity SAT1600 web screen **Multi-Test Progress** (AI-15). Use comparable-attempt trend cards and charts. Compare total/section/domain scores only when blueprint/scoring versions are comparable; otherwise show a comparison warning. Add test date, duration, subject scope, number of questions and scoring version to each attempt. Use the SAT1600 master design system, desktop-first 1440×900, realistic demo content, strong hierarchy, fully visible controls, no overlap, and responsive behavior. Every metric must be grounded in the provided sample data; never fabricate real platform metrics. Keep all AI behavior consistent with the verified-question and exam-integrity rules.
```

### 16. AI-16 — AI Learning History

**Workflow requirement:** Search previous tutor conversations, explanations, reported issues and remediation sessions. Respect retention controls and privacy.

```text
Design the complete high-fidelity SAT1600 web screen **AI Learning History** (AI-16). Build a searchable learning-history archive with filters for question explanations, hints, tutor conversations, similar-question sets and reported content issues. Respect retention controls, delete/export controls and user privacy. Each history item links back to the original question version when still available. Use the SAT1600 master design system, desktop-first 1440×900, realistic demo content, strong hierarchy, fully visible controls, no overlap, and responsive behavior. Every metric must be grounded in the provided sample data; never fabricate real platform metrics. Keep all AI behavior consistent with the verified-question and exam-integrity rules.
```

## 6. Administration Web Application — 23 pages

### 01. W-A01 — Admin Dashboard

```text
Create the high-fidelity desktop admin screen **Admin Dashboard** (W-A01) for the SAT1600 administration web application. The page objective is: Show operational overview.

**Composition and layout:** Responsive KPI cards, registrations, active students, schools, questions, courses, activity feed, alerts and date filters.
Use the role-aware admin shell: dark-green/white brand header, collapsible admin sidebar, compact top bar, page title with breadcrumb, search/filter/action row, and readable data workspace. Hide controls the current role cannot use.

**Interactions and business rules:** KPIs link to filtered details; server aggregates; show data freshness and role permissions.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: Role-gated, auditable, responsive; sensitive data protected; server-side permissions enforced.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 02. W-A02 — Student Management

```text
Create the high-fidelity desktop admin screen **Student Management** (W-A02) for the SAT1600 administration web application. The page objective is: Search and manage student accounts.

**Composition and layout:** Filterable data table with student, status, school, subscription, joined date and actions; detail drawer/page.
Use the role-aware admin shell: dark-green/white brand header, collapsible admin sidebar, compact top bar, page title with breadcrumb, search/filter/action row, and readable data workspace. Hide controls the current role cannot use.

**Interactions and business rules:** Role-gated profile access; suspend/reactivate with reason; audit sensitive actions.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: Role-gated, auditable, responsive; sensitive data protected; server-side permissions enforced.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 03. W-A03 — Question Bank

```text
Create the high-fidelity desktop admin screen **Question Bank** (W-A03) for the SAT1600 administration web application. The page objective is: Browse and maintain questions.

**Composition and layout:** Build an administrator question-bank workspace with a dense but readable table, search, bulk actions, status chips, pagination and advanced filters for subject (Math / Reading & Writing), domain, skill, difficulty, locale, source, approved/published state and version. Include safe preview and duplicate detection.
Use the role-aware admin shell: dark-green/white brand header, collapsible admin sidebar, compact top bar, page title with breadcrumb, search/filter/action row, and readable data workspace. Hide controls the current role cannot use.

**Interactions and business rules:** Preserve question versions; confirm bulk edits; prevent duplicate IDs.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: Role-gated, auditable, responsive; sensitive data protected; server-side permissions enforced.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 04. W-A04 — Question Editor

```text
Create the high-fidelity desktop admin screen **Question Editor** (W-A04) for the SAT1600 administration web application. The page objective is: Create or revise SAT questions.

**Composition and layout:** Use a split editor: question content editor on the left, live student preview on the right, metadata/answer key/solution panel, translations by locale, MathJax/KaTeX preview, image/table attachment controls and validation checklist. Publish only after answer and explanation validation.
Use the role-aware admin shell: dark-green/white brand header, collapsible admin sidebar, compact top bar, page title with breadcrumb, search/filter/action row, and readable data workspace. Hide controls the current role cannot use.

**Interactions and business rules:** Validate format and metadata; draft/review/publish workflow; preserve versions.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: Role-gated, auditable, responsive; sensitive data protected; server-side permissions enforced.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 05. W-A05 — Course Management

```text
Create the high-fidelity desktop admin screen **Course Management** (W-A05) for the SAT1600 administration web application. The page objective is: Organize courses and paths.

**Composition and layout:** Course table, hierarchy/tree, status, locale, lesson count, ordering and create/edit/archive.
Use the role-aware admin shell: dark-green/white brand header, collapsible admin sidebar, compact top bar, page title with breadcrumb, search/filter/action row, and readable data workspace. Hide controls the current role cannot use.

**Interactions and business rules:** Check dependencies before archive; validate translations and content before publishing.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: Role-gated, auditable, responsive; sensitive data protected; server-side permissions enforced.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 06. W-A06 — Lesson Editor

```text
Create the high-fidelity desktop admin screen **Lesson Editor** (W-A06) for the SAT1600 administration web application. The page objective is: Build structured lessons.

**Composition and layout:** Rich block editor for text, equations, examples, video, resources, linked questions, objectives, translations and preview.
Use the role-aware admin shell: dark-green/white brand header, collapsible admin sidebar, compact top bar, page title with breadcrumb, search/filter/action row, and readable data workspace. Hide controls the current role cannot use.

**Interactions and business rules:** Autosave; version history; validate media and links; review/publish workflow.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: Role-gated, auditable, responsive; sensitive data protected; server-side permissions enforced.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 07. W-A07 — Video Management

```text
Create the high-fidelity desktop admin screen **Video Management** (W-A07) for the SAT1600 administration web application. The page objective is: Manage lesson videos.

**Composition and layout:** Asset table, upload queue, thumbnails, language, course, duration, processing, captions and publication status.
Use the role-aware admin shell: dark-green/white brand header, collapsible admin sidebar, compact top bar, page title with breadcrumb, search/filter/action row, and readable data workspace. Hide controls the current role cannot use.

**Interactions and business rules:** Approved storage/transcoding; validate captions/rights; version replacements.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: Role-gated, auditable, responsive; sensitive data protected; server-side permissions enforced.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 08. W-A08 — Translation Management

```text
Create the high-fidelity desktop admin screen **Translation Management** (W-A08) for the SAT1600 administration web application. The page objective is: Coordinate EN/RU/UZ localization.

**Composition and layout:** Source/translation comparison, locale tabs, status filters, translator/reviewer, missing-content queue and review actions.
Use the role-aware admin shell: dark-green/white brand header, collapsible admin sidebar, compact top bar, page title with breadcrumb, search/filter/action row, and readable data workspace. Hide controls the current role cannot use.

**Interactions and business rules:** Reviewer approval required; preserve variables/math; machine translation is not auto-approved.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: Role-gated, auditable, responsive; sensitive data protected; server-side permissions enforced.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 09. W-A09 — Mock Test Builder

```text
Create the high-fidelity desktop admin screen **Mock Test Builder** (W-A09) for the SAT1600 administration web application. The page objective is: Assemble and validate tests.

**Composition and layout:** Create a test blueprint builder with subject scope, sections/modules, order, duration, breaks, navigation rules, calculator policy, question pool, coverage matrix, difficulty balance, preview and validation report. Published blueprints must be versioned and immutable for active attempts.
Use the role-aware admin shell: dark-green/white brand header, collapsible admin sidebar, compact top bar, page title with breadcrumb, search/filter/action row, and readable data workspace. Hide controls the current role cannot use.

**Interactions and business rules:** Version blueprint; validate counts/timing; verified routing only; lock active published version.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: Role-gated, auditable, responsive; sensitive data protected; server-side permissions enforced.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 10. W-A11 — Subscription Management

```text
Create the high-fidelity desktop admin screen **Subscription Management** (W-A11) for the SAT1600 administration web application. The page objective is: Manage plans and subscribers.

**Composition and layout:** Plan catalog, subscriber table, status, renewal, entitlements, invoices, transaction/provider status.
Use the role-aware admin shell: dark-green/white brand header, collapsible admin sidebar, compact top bar, page title with breadcrumb, search/filter/action row, and readable data workspace. Hide controls the current role cannot use.

**Interactions and business rules:** Provider webhooks source of truth; idempotency; authorized refund/cancellation actions.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: Role-gated, auditable, responsive; sensitive data protected; server-side permissions enforced.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 11. W-A12 — Admin Analytics

```text
Create the high-fidelity desktop admin screen **Admin Analytics** (W-A12) for the SAT1600 administration web application. The page objective is: Understand platform performance.

**Composition and layout:** Filterable charts and tables for active users, retention, completion, accuracy, mock tests, subscription performance and authorized revenue.
Use the role-aware admin shell: dark-green/white brand header, collapsible admin sidebar, compact top bar, page title with breadcrumb, search/filter/action row, and readable data workspace. Hide controls the current role cannot use.

**Interactions and business rules:** Document metric definitions; minimize personal data; restrict exports; label estimates.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: Role-gated, auditable, responsive; sensitive data protected; server-side permissions enforced.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 12. W-A13 — Admin Center

```text
Create the high-fidelity desktop admin screen **Admin Center** (W-A13) for the SAT1600 administration web application. The page objective is: Role-aware administration home.

**Composition and layout:** Admin greeting, role badge, task shortcuts, review queue, system alerts, recent actions and saved views.
Use the role-aware admin shell: dark-green/white brand header, collapsible admin sidebar, compact top bar, page title with breadcrumb, search/filter/action row, and readable data workspace. Hide controls the current role cannot use.

**Interactions and business rules:** Show only authorized shortcuts; deep-link alerts to queues.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: Role-gated, auditable, responsive; sensitive data protected; server-side permissions enforced.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 13. W-A14 — User Roles & Accounts

```text
Create the high-fidelity desktop admin screen **User Roles & Accounts** (W-A14) for the SAT1600 administration web application. The page objective is: Manage staff/admin identities.

**Composition and layout:** User table, invitations, roles, status, search, invite/resend/revoke and profile detail.
Use the role-aware admin shell: dark-green/white brand header, collapsible admin sidebar, compact top bar, page title with breadcrumb, search/filter/action row, and readable data workspace. Hide controls the current role cannot use.

**Interactions and business rules:** Expire invitations; authorize role changes; prevent privilege escalation.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: Role-gated, auditable, responsive; sensitive data protected; server-side permissions enforced.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 14. W-A15 — Role Permissions

```text
Create the high-fidelity desktop admin screen **Role Permissions** (W-A15) for the SAT1600 administration web application. The page objective is: Configure granular access.

**Composition and layout:** Permission matrix grouped by student accounts, content, exams, billing, reports and settings.
Use the role-aware admin shell: dark-green/white brand header, collapsible admin sidebar, compact top bar, page title with breadcrumb, search/filter/action row, and readable data workspace. Hide controls the current role cannot use.

**Interactions and business rules:** Enforce server-side; prevent removing last super admin; preview effective access.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: Role-gated, auditable, responsive; sensitive data protected; server-side permissions enforced.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 15. W-A16 — Audit Logs

```text
Create the high-fidelity desktop admin screen **Audit Logs** (W-A16) for the SAT1600 administration web application. The page objective is: Review administrative/security actions.

**Composition and layout:** Searchable, filterable event table with actor, action, target, timestamp, outcome and safe detail diff.
Use the role-aware admin shell: dark-green/white brand header, collapsible admin sidebar, compact top bar, page title with breadcrumb, search/filter/action row, and readable data workspace. Hide controls the current role cannot use.

**Interactions and business rules:** Append-only logs; redact secrets and sensitive personal data; restrict exports.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: Role-gated, auditable, responsive; sensitive data protected; server-side permissions enforced.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 16. W-A17 — Support Tickets

```text
Create the high-fidelity desktop admin screen **Support Tickets** (W-A17) for the SAT1600 administration web application. The page objective is: Triage student support.

**Composition and layout:** Ticket queue with status, priority, category, requester, assignee, SLA and conversation panel.
Use the role-aware admin shell: dark-green/white brand header, collapsible admin sidebar, compact top bar, page title with breadcrumb, search/filter/action row, and readable data workspace. Hide controls the current role cannot use.

**Interactions and business rules:** Assign, reply, internal note, escalate and close; protect attachments.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: Role-gated, auditable, responsive; sensitive data protected; server-side permissions enforced.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 17. W-A18 — Payment Details

```text
Create the high-fidelity desktop admin screen **Payment Details** (W-A18) for the SAT1600 administration web application. The page objective is: Inspect transactions and invoices.

**Composition and layout:** Transaction table, filters, provider reference, amount/currency, customer, status, invoice and refund history.
Use the role-aware admin shell: dark-green/white brand header, collapsible admin sidebar, compact top bar, page title with breadcrumb, search/filter/action row, and readable data workspace. Hide controls the current role cannot use.

**Interactions and business rules:** Never store card PAN/CVV; provider reconciliation; authorized/audited refunds.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: Role-gated, auditable, responsive; sensitive data protected; server-side permissions enforced.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 18. W-A19 — Notification Management

```text
Create the high-fidelity desktop admin screen **Notification Management** (W-A19) for the SAT1600 administration web application. The page objective is: Create targeted announcements.

**Composition and layout:** Campaign list, composer, audience builder, category, schedule, preview, test send and delivery analytics.
Use the role-aware admin shell: dark-green/white brand header, collapsible admin sidebar, compact top bar, page title with breadcrumb, search/filter/action row, and readable data workspace. Hide controls the current role cannot use.

**Interactions and business rules:** Respect consent, rate-limit, test before send and confirm large audiences.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: Role-gated, auditable, responsive; sensitive data protected; server-side permissions enforced.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 19. W-A20 — AI Tutor Configuration

```text
Create the high-fidelity desktop admin screen **AI Tutor Configuration** (W-A20) for the SAT1600 administration web application. The page objective is: Configure AI tutor and safeguards.

**Composition and layout:** Use a settings dashboard for AI provider/model routing, supported languages, tutor tone, hint depth, allowed modes, quotas, rate limits, safety restrictions, fallback behavior, prompt versions and a test console. Keep credentials masked and server-side.
Use the role-aware admin shell: dark-green/white brand header, collapsible admin sidebar, compact top bar, page title with breadcrumb, search/filter/action row, and readable data workspace. Hide controls the current role cannot use.

**Interactions and business rules:** Keep secrets server-side; version settings; test before rollout; fallback behavior.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: Role-gated, auditable, responsive; sensitive data protected; server-side permissions enforced.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 20. W-A21 — Desmos Settings

```text
Create the high-fidelity desktop admin screen **Desmos Settings** (W-A21) for the SAT1600 administration web application. The page objective is: Configure official calculator integration.

**Composition and layout:** Show the official Desmos integration state, environment, allowed origins, calculator versions, permitted exam blueprints, practice mode access, test launch and logs. Do not build a counterfeit calculator.
Use the role-aware admin shell: dark-green/white brand header, collapsible admin sidebar, compact top bar, page title with breadcrumb, search/filter/action row, and readable data workspace. Hide controls the current role cannot use.

**Interactions and business rules:** Follow official API docs/terms; secure config; never expose private credentials.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: Role-gated, auditable, responsive; sensitive data protected; server-side permissions enforced.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 21. W-A22 — Platform Settings

```text
Create the high-fidelity desktop admin screen **Platform Settings** (W-A22) for the SAT1600 administration web application. The page objective is: Manage global configuration.

**Composition and layout:** Use grouped settings for brand, localization, curriculum taxonomy, product access, subscription entitlements, exam policies, notifications and security. No competition settings or menu items.
Use the role-aware admin shell: dark-green/white brand header, collapsible admin sidebar, compact top bar, page title with breadcrumb, search/filter/action row, and readable data workspace. Hide controls the current role cannot use.

**Interactions and business rules:** Role-gate, validate, version and audit impactful changes.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: Role-gated, auditable, responsive; sensitive data protected; server-side permissions enforced.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 22. W-A23 — System & Maintenance

```text
Create the high-fidelity desktop admin screen **System & Maintenance** (W-A23) for the SAT1600 administration web application. The page objective is: Monitor services and maintenance.

**Composition and layout:** Show health cards for web app, API, database, authentication, storage, email, payments, Desmos and AI services; include uptime/event history, backup status, incident notes and maintenance windows. Destructive maintenance controls require an extra confirmation.
Use the role-aware admin shell: dark-green/white brand header, collapsible admin sidebar, compact top bar, page title with breadcrumb, search/filter/action row, and readable data workspace. Hide controls the current role cannot use.

**Interactions and business rules:** Health checks read-only; maintenance requires elevated permission; restore is separate workflow.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: Role-gated, auditable, responsive; sensitive data protected; server-side permissions enforced.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

### 23. W-A24 — Integrations

```text
Create the high-fidelity desktop admin screen **Integrations** (W-A24) for the SAT1600 administration web application. The page objective is: Manage external services.

**Composition and layout:** Build an integrations directory with provider cards, connection status, last verified time, environment, webhook health, configure/test/reconnect controls and audit history. Never reveal secrets.
Use the role-aware admin shell: dark-green/white brand header, collapsible admin sidebar, compact top bar, page title with breadcrumb, search/filter/action row, and readable data workspace. Hide controls the current role cannot use.

**Interactions and business rules:** OAuth/server secrets; verify webhook signatures; show last sync; audit changes.

**Data and content:** Use stable IDs, timestamps, versioned content and actual activity. Do not fabricate scores, rankings or metrics. Protect personal information and enforce permissions server-side.

**States to design:** Loading, normal, empty, validation/error, success, disabled/restricted, offline/reconnect and permission-denied states where relevant.

**Responsive behavior:** Desktop-first at 1440×900 and 1366×768; test 1280px, 1024px, 768px and 390px. Collapse navigation, reflow columns and convert dense tables to cards when needed.

**Acceptance criteria:** Acceptance: Role-gated, auditable, responsive; sensitive data protected; server-side permissions enforced.

**High-fidelity visual direction:** Use SAT1600's deep green `#06452F`, emerald `#078443`, pale mint `#EAF7EF`, canvas `#F5F8F6`, ink `#14231C`, secondary `#68766F`, gold `#E5A927`, white `#FFFFFF`. Use Inter or Manrope, disciplined spacing, crisp typography, subtle shadows, 12–18px radii, meaningful icons, excellent whitespace and a strong information hierarchy. Use the original 3D penguin mascot (green jacket, black/white body, orange beak and feet) as a small brand accent only where it helps; do not redraw or distort it.

**Output:** Produce one complete desktop screen at 1440×900, with realistic sample content and all visible controls laid out. Do not make a multi-page collage. Use consistent reusable components; the next screen must look like part of the same product. Show at least one meaningful state (selected, active, empty, validation or success as appropriate). Avoid placeholder lorem ipsum.
```

## 7. AI Administration Capabilities — 8 pages

### 01. AI-A01 — Exam Blueprint Builder

**Capability requirement:** Configure sections, modules, order, duration, breaks, calculator and navigation rules; version, validate, approve and publish.

```text
Design the complete high-fidelity SAT1600 admin web screen **Exam Blueprint Builder** (AI-A01). Use a visual blueprint timeline and module cards. Administrators set subject/section scope, module sequence, time limits, breaks, navigation lock rules, calculator permissions, scoring map and accessibility/accommodation rules. Include version history, draft preview, automated validation, approval and publish state. Existing attempts remain pinned to the blueprint version they started with. Use the role-aware SAT1600 admin shell, realistic sample records, auditability, permission-aware controls, clear validation states and the SAT1600 green design system. Never invent provider metrics or allow unapproved content into scored exams.
```

### 02. AI-A02 — Mock Test Assembly

**Capability requirement:** Assemble balanced forms from approved question versions; validate coverage, difficulty, duplicates, translations and answer keys.

```text
Design the complete high-fidelity SAT1600 admin web screen **Mock Test Assembly** (AI-A02). Create a question assembly workbench with left-side question pool filters and central selected-form sequence. Show coverage by subject/domain/skill, difficulty histogram, duplicate similarity warnings, translation completeness, answer-key/solution validation and estimated timing. Allow replacement and rebalancing before review. Use the role-aware SAT1600 admin shell, realistic sample records, auditability, permission-aware controls, clear validation states and the SAT1600 green design system. Never invent provider metrics or allow unapproved content into scored exams.
```

### 03. AI-A03 — AI Tutor Configuration

**Capability requirement:** Manage permitted tutor modes, supported languages, hint depth, model routing, quotas, fallback and safety rules.

```text
Design the complete high-fidelity SAT1600 admin web screen **AI Tutor Configuration** (AI-A03). Show model/provider configuration, prompt versioning, language support, tutor modes, hint depth, retrieval sources, rate limits, plan quotas, data retention, safety checks, fallbacks and a test console. All secrets remain server-side and masked. Use the role-aware SAT1600 admin shell, realistic sample records, auditability, permission-aware controls, clear validation states and the SAT1600 green design system. Never invent provider metrics or allow unapproved content into scored exams.
```

### 04. AI-A04 — AI Output QA Queue

**Capability requirement:** Review incorrect math, unsupported claims, translation issues, user reports and model regressions; record reviewer decisions.

```text
Design the complete high-fidelity SAT1600 admin web screen **AI Output QA Queue** (AI-A04). Build a QA queue with priority/status filters and side-by-side question, model response, approved solution, translation and reviewer notes. Categories include incorrect math, unsupported claim, wrong answer, broken reasoning, translation issue, unsafe output and regression. Reviewer decisions are auditable. Use the role-aware SAT1600 admin shell, realistic sample records, auditability, permission-aware controls, clear validation states and the SAT1600 green design system. Never invent provider metrics or allow unapproved content into scored exams.
```

### 05. AI-A05 — Mistake Taxonomy & Skill Map

**Capability requirement:** Manage versioned skill IDs, mistake categories, evidence definitions and remediation mapping.

```text
Design the complete high-fidelity SAT1600 admin web screen **Mistake Taxonomy & Skill Map** (AI-A05). Use a taxonomy editor for Math/R&W domains, skills and mistake categories. Show stable IDs, parent-child relationships, definitions, evidence rules, remediation links, localization status and version history. Prevent publishing orphaned or duplicate skill IDs. Use the role-aware SAT1600 admin shell, realistic sample records, auditability, permission-aware controls, clear validation states and the SAT1600 green design system. Never invent provider metrics or allow unapproved content into scored exams.
```

### 06. AI-A06 — Similar-Question Review

**Capability requirement:** Review generated/suggested items, independent solutions, answer keys, similarity, difficulty and translations before publication.

```text
Design the complete high-fidelity SAT1600 admin web screen **Similar-Question Review** (AI-A06). Create candidate-review cards with source question, generated/suggested variant, answer key, independent solution, similarity score, difficulty estimate, locale comparison and reviewer approval. Do not send unapproved AI-drafted questions into scored tests. Use the role-aware SAT1600 admin shell, realistic sample records, auditability, permission-aware controls, clear validation states and the SAT1600 green design system. Never invent provider metrics or allow unapproved content into scored exams.
```

### 07. AI-A07 — AI Usage & Cost Dashboard

**Capability requirement:** Monitor requests, latency, token/cost usage, quotas, failures and cost per active learner using actual provider records.

```text
Design the complete high-fidelity SAT1600 admin web screen **AI Usage & Cost Dashboard** (AI-A07). Use a real-data dashboard for request volume, latency percentiles, token consumption, provider cost, error rate, fallback rate, cache hit rate, cost per active learner and budget alerts. Filter by date, model, mode, language and plan. Do not invent usage metrics. Use the role-aware SAT1600 admin shell, realistic sample records, auditability, permission-aware controls, clear validation states and the SAT1600 green design system. Never invent provider metrics or allow unapproved content into scored exams.
```

### 08. AI-A08 — Exam Integrity & Audit

**Capability requirement:** Review objective events with restricted access; consequential decisions require human review, audit trail and appeal.

```text
Design the complete high-fidelity SAT1600 admin web screen **Exam Integrity & Audit** (AI-A08). Create a restricted audit console showing objective exam events: start, navigation, save, disconnect, reconnect, submit and timing events. Minimize personal data; separate flags from conclusions; require human review and appeal for consequential integrity decisions. Keep a complete audit trail. Use the role-aware SAT1600 admin shell, realistic sample records, auditability, permission-aware controls, clear validation states and the SAT1600 green design system. Never invent provider metrics or allow unapproved content into scored exams.
```

## 8. Shared components to design once and reuse

- **Student app shell:** Collapsible sidebar, top bar, route-aware active state, breadcrumbs, search, notifications, language switcher and profile menu.
- **Subject selector:** Three options only: Math, Reading & Writing, Both. Show selected state, keyboard focus and subject-specific downstream filter changes.
- **Domain and skill tree:** Nested selectable domains and skills, progress, question counts, expand/collapse and clear parent/child selection rules.
- **Question card:** Question ID/version, subject/domain/skill, difficulty, passage/stem, math typography, diagrams/tables, answer controls and bookmark/review flags.
- **Answer choice:** Large radio-card options with letter label, selected/focused/disabled state, and accessible reading order. Never rely only on color.
- **Numeric response input:** Validate input format and preserve answer state; provide clear error and saved states.
- **Question navigator:** Number grid/list with Answered, Unanswered, Marked and Current labels/icons; keyboard operable; never color-only.
- **Mock toolbar:** Exit confirmation, section/module label, server time, timer warning, allowed tools, compact status and accessible tooltips.
- **Mock bottom dock:** Back, question dropdown, unanswered/marked counts, Submit and Next; fixed without obscuring content.
- **AI Companion panel:** Explain, Hint, Step-by-step, Why other answers are wrong, chat input, conversation, streaming/loading/error states and collapse control.
- **Desmos workspace:** Official calculator embed, allowed-origin configuration, loading/failure state and persistent dimensions without overlapping question content.
- **Filter panel:** Subject, domain, skill, difficulty, score range, solved, marked, redo list, include/exclude in full tests, volume and timed/untimed.
- **Progress visualization:** Progress bar, domain mastery, score trend, sample-size label and accessible text equivalent.
- **Study task card:** Task, subject, skill, date, duration estimate, completion, reschedule and rationale.
- **Admin data table:** Search, filters, sorting, pagination, row selection, bulk actions, details drawer, empty/loading/error states.
- **Content version badge:** Draft, In Review, Approved, Published, Archived and immutable version label.
- **Audit log row:** Actor, action, target, timestamp, outcome, safe redacted detail and trace ID.
- **Plan/entitlement card:** Plan name, included usage, exact billing interval/renewal, feature matrix and action.
- **Mascot illustration slot:** Original transparent PNG/WebP asset, sensible scale, object-fit contain, no distortion, meaningful pose and accessible alt text.

## 9. Global interaction and implementation requirements

- Build the UI with reusable React + TypeScript components and route-level pages. Keep design tokens in one place; avoid one-off styling.
- Use React Router or equivalent route mapping. Build the visual shell and screen flows before wiring every backend service.
- Keep all user and admin permissions enforced server-side. A hidden button is not an authorization boundary.
- Use Supabase Auth for sign-in/session handling and a service/API layer for database access; do not expose service-role keys in the browser.
- Use stable IDs and immutable versions for questions, answer keys, solutions, translations and exam blueprints.
- The timer in a live mock must be server-authoritative. Store answers and review flags automatically. Handle refresh, reconnect, retries and duplicate submit safely.
- Do not expose correct answers, solution content, AI hints or AI calls to an active timed mock. Enforce this on the API layer.
- Separate raw answer accuracy from any score estimate. Include score method/version and label SAT1600 score as unofficial.
- Math expressions must render reliably (KaTeX or MathJax); long passages, tables and diagrams must remain legible.
- Provide keyboard navigation, visible focus, semantic labels, sufficient contrast, reduced-motion support and screen-reader text.
- Make EN/RU/UZ Latin localization layout-safe: test long translated labels, text expansion, Cyrillic and Uzbek Latin characters, numerals and math directionality.
- Use realistic sample values only in clearly illustrative demo mode. Never invent production metrics or testimonials.

## 10. Responsive checkpoints and visual QA

**1440×900 desktop:** primary layout reference; full student sidebar; split panels for Question Bank and practice; test workspaces fit without vertical clipping.

**1366×768 laptop:** confirm sticky toolbars and bottom navigation do not hide answers; allow content panes to scroll independently.

**1280×800:** maintain useful widths; collapse optional side panels before compressing question text.

**1024×768 tablet landscape:** convert the two-pane practice workspace to tabs if either pane becomes cramped.

**768×1024 tablet portrait:** use stacked cards or Question / Tools tabs; maintain persistent key actions.

**390×844 mobile:** use a compact header, drawer navigation, single-column content, full-screen tool panels and large touch targets. Never shrink a desktop exam split into unreadable columns.

## 11. Suggested generation order

1. Design tokens, typography, icons, buttons, inputs, cards, navigation, table, chart and status components.
2. Public entry/auth/onboarding: W-S01 through W-S11.
3. Student shell and daily learning: W-S12 through W-S22.
4. Question Bank and custom practice builder (include the dedicated reference prompt above).
5. Mock lobby and strict timed exam: W-S23, W-S24, AI-01 through AI-05.
6. AI review/practice/analysis: AI-06 through AI-16.
7. Remaining student account, analytics, subscription and support screens: W-S25 through W-S46 retained in scope.
8. Admin application: W-A01 through W-A24 retained in scope.
9. AI admin: AI-A01 through AI-A08.
10. Run the global QA checks and review 10-page visual batches without flattening distinct pages into a collage.

## 12. Design reference notes — patterns, not copies

- **College Board Student Question Bank:** useful benchmark for filtering by test subject, domain, skill and difficulty. SAT1600 should extend this with the user-requested Both option, solved/marked/redo filters, volume and timed/untimed setup.
- **Khan Academy Digital SAT courses:** useful benchmark for clearly separated Math and Reading & Writing learning paths and domain/skill progression.
- **UWorld SAT Question Bank:** useful benchmark for rich explanations and custom question practice across Math and Reading & Writing.
- **PlaynTest:** useful benchmark for connecting mock tests, built-in Desmos, AI mistake analysis and post-test score review. SAT1600 must use its own information architecture and visual identity.
- **TopTierPrep reference supplied by the user:** use the screenshot's clear subject/domain filter structure and practice setup as a functional reference only.
- **PlaynTest reference supplied by the user:** use the screenshot's top exam toolbar, independent question panel, AI Companion panel, question selector and fixed bottom controls as a workflow reference. Do not reproduce logos, watermark, proprietary graphics or exact branded styling.

## 13. Source links for product-pattern research

- College Board — Student Question Bank: https://satsuite.collegeboard.org/practice/student-question-bank
- Khan Academy — Official SAT Prep: https://www.khanacademy.org/test-prep/digital-sat
- UWorld — SAT Question Bank: https://collegeprep.uworld.com/sat/question-bank-with-practice-questions-online/
- PlaynTest: https://playntest.com/
- User-provided TopTierPrep screenshot: included as a visual reference in the conversation.

## 14. Final instruction to the design/code generator

```text
Do not stop after designing the dashboard. Work through every page prompt in this pack. Keep the exact page IDs and route names. Generate one page at a time, preserving the shared design system. Ask for review after each batch of ten pages, incorporate feedback, and only then continue. Prioritize functional clarity, beautiful typography, perfect spacing, reliable responsive behavior and the integrity of the timed SAT mock experience. The SAT1600 website must look like one coherent premium product, not 84 unrelated templates.
```