/* ILLUSTRATIVE SAMPLE CONTENT for the Learning Center design gallery only.
 * Taxonomy follows the official Digital SAT domains and skills. Every number below is invented for the mock-ups
 * and is labelled "sample" on screen — it is not a student's data and must never be shown as real progress. */
export type Method = "alg" | "graph" | "desmos" | "worked" | "strategy" | "video";
export type Skill = { id: string; name: string; m: number; lessons: number; min: number; diff: "Foundation" | "Core" | "Advanced"; methods: Method[]; calc?: boolean };
export type Domain = { id: string; sec: "math" | "rw"; name: string; short: string; weight: string; desc: string; icon: string; skills: Skill[] };

const S = (id: string, name: string, m: number, lessons: number, min: number, diff: Skill["diff"], methods: Method[], calc = true): Skill => ({ id, name, m, lessons, min, diff, methods, calc });

export const DOMAINS_S: Domain[] = [
  { id: "alg", sec: "math", name: "Algebra", short: "Algebra", weight: "≈35% of Math", icon: "r/r-calc.webp", desc: "Linear equations, functions, inequalities and systems — read them, solve them and graph them.", skills: [
    S("a1", "Linear equations in one variable", 82, 6, 45, "Foundation", ["alg", "worked", "strategy"]),
    S("a2", "Linear functions", 68, 7, 55, "Core", ["alg", "graph", "desmos", "worked"]),
    S("a3", "Linear equations in two variables", 61, 6, 50, "Core", ["alg", "graph", "desmos"]),
    S("a4", "Systems of two linear equations", 47, 8, 70, "Core", ["alg", "graph", "desmos", "worked", "strategy"]),
    S("a5", "Linear inequalities", 39, 6, 50, "Advanced", ["alg", "graph", "desmos"]),
  ] },
  { id: "adv", sec: "math", name: "Advanced Math", short: "Advanced", weight: "≈35% of Math", icon: "r/r-think.webp", desc: "Quadratics, exponentials, polynomials and equivalent expressions — the highest-value Math domain.", skills: [
    S("v1", "Equivalent expressions", 58, 7, 60, "Core", ["alg", "worked", "strategy"]),
    S("v2", "Nonlinear equations and systems", 44, 8, 75, "Advanced", ["alg", "graph", "desmos", "worked"]),
    S("v3", "Nonlinear functions", 51, 9, 80, "Advanced", ["alg", "graph", "desmos", "video"]),
  ] },
  { id: "psda", sec: "math", name: "Problem-Solving and Data Analysis", short: "Data", weight: "≈15% of Math", icon: "r/r-progress.webp", desc: "Ratios, percentages, statistics and probability with real-world data.", skills: [
    S("p1", "Ratios, rates and proportions", 76, 5, 40, "Foundation", ["alg", "worked"]),
    S("p2", "Percentages", 71, 5, 40, "Foundation", ["alg", "worked", "strategy"]),
    S("p3", "One-variable data", 64, 5, 45, "Core", ["graph", "worked"]),
    S("p4", "Two-variable data", 55, 6, 50, "Core", ["graph", "desmos", "worked"]),
    S("p5", "Probability", 49, 5, 40, "Core", ["alg", "worked"]),
    S("p6", "Inference from samples", 42, 4, 35, "Advanced", ["worked", "strategy"]),
    S("p7", "Evaluating statistical claims", 37, 4, 35, "Advanced", ["worked", "strategy"]),
  ] },
  { id: "geo", sec: "math", name: "Geometry and Trigonometry", short: "Geometry", weight: "≈15% of Math", icon: "r/r-target.webp", desc: "Area, volume, angles, right triangles, trigonometry and circles.", skills: [
    S("g1", "Area and volume", 73, 5, 45, "Foundation", ["alg", "worked", "video"]),
    S("g2", "Lines, angles and triangles", 60, 6, 50, "Core", ["alg", "worked"]),
    S("g3", "Right triangles and trigonometry", 45, 6, 55, "Advanced", ["alg", "graph", "worked"]),
    S("g4", "Circles", 33, 6, 55, "Advanced", ["alg", "graph", "desmos", "worked"]),
  ] },
  { id: "ii", sec: "rw", name: "Information and Ideas", short: "Information", weight: "≈26% of R&W", icon: "r/r-read.webp", desc: "Find central ideas, use textual and quantitative evidence, and draw logical inferences.", skills: [
    S("i1", "Central ideas and details", 79, 5, 40, "Foundation", ["worked", "strategy"], false),
    S("i2", "Command of evidence", 57, 7, 60, "Core", ["worked", "strategy"], false),
    S("i3", "Inferences", 48, 6, 50, "Advanced", ["worked", "strategy"], false),
  ] },
  { id: "cs", sec: "rw", name: "Craft and Structure", short: "Craft", weight: "≈28% of R&W", icon: "r/r-books.webp", desc: "Words in context, text structure and purpose, and connections across texts.", skills: [
    S("c1", "Words in context", 66, 6, 45, "Core", ["worked", "strategy"], false),
    S("c2", "Text structure and purpose", 59, 5, 45, "Core", ["worked", "strategy"], false),
    S("c3", "Cross-text connections", 41, 5, 45, "Advanced", ["worked", "strategy"], false),
  ] },
  { id: "eoi", sec: "rw", name: "Expression of Ideas", short: "Expression", weight: "≈20% of R&W", icon: "r/r-write.webp", desc: "Revise texts for rhetorical goals and choose the transition that fits the logic.", skills: [
    S("e1", "Rhetorical synthesis", 52, 5, 45, "Core", ["worked", "strategy"], false),
    S("e2", "Transitions", 69, 4, 35, "Foundation", ["worked", "strategy"], false),
  ] },
  { id: "sec", sec: "rw", name: "Standard English Conventions", short: "Conventions", weight: "≈26% of R&W", icon: "r/r-check.webp", desc: "Sentence boundaries, punctuation, agreement, verb forms and modifiers.", skills: [
    S("s1", "Boundaries", 54, 7, 55, "Core", ["worked", "strategy"], false),
    S("s2", "Form, structure and sense", 63, 7, 55, "Core", ["worked", "strategy"], false),
  ] },
];
export const D_BY = Object.fromEntries(DOMAINS_S.map((d) => [d.id, d])) as Record<string, Domain>;
export const avg = (d: Domain) => Math.round(d.skills.reduce((a, s) => a + s.m, 0) / d.skills.length);
export const mLabel = (m: number) => (m >= 80 ? "Mastered" : m >= 60 ? "Proficient" : m >= 40 ? "Developing" : "Needs focus");

export const LESSON = {
  skill: "Systems of two linear equations", domain: "Algebra", title: "Solving systems by substitution and by graphing",
  sections: ["Why systems matter", "The core idea", "Substitution step by step", "See it in Desmos", "Elimination shortcut", "SAT traps", "Quick check"],
  objectives: ["Explain what the solution of a system means on a graph", "Solve a 2×2 system by substitution", "Verify a solution with Desmos and in both equations", "Recognise systems with no solution or infinitely many"],
};

export const WEEK = [
  { d: "Mon", items: [["Algebra · Systems", "Lesson", 35], ["Words in context", "Practice", 20]] },
  { d: "Tue", items: [["Knowledge check · Systems", "Check", 15], ["Transitions", "Lesson", 25]] },
  { d: "Wed", items: [["Nonlinear functions", "Lesson", 40]] },
  { d: "Thu", items: [["Revision · Percentages", "Revision", 20], ["Boundaries", "Lesson", 30]] },
  { d: "Fri", items: [["Circles", "Lesson", 35]] },
  { d: "Sat", items: [["Mixed review", "Practice", 45]] },
  { d: "Sun", items: [["Rest day", "Rest", 0]] },
] as const;
