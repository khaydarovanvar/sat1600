/* Vocabulary (word bank, flashcards with spaced repetition, personal lists) and Grammar Lab helpers. */
import type { Engine } from "./engine";
import { enState, XP_EN, type EWord, type Cefr, type ELesson } from "./english";
import { EN_LESSONS, EN_LESSON } from "./content/english";
import { WORDS_EXTRA } from "./content/english/words";
import { GRAMMAR, GRAM_TOPIC, type GramTopic } from "./content/english/grammar";

export interface VocabWord extends EWord { level: Cefr; from?: string }
export const wordKey = (w: string) => w.trim().toLowerCase();

/** Every word a student can study: lesson vocabulary first, then the extra pack (duplicates dropped). */
export const EN_WORDS: VocabWord[] = (() => {
  const out: VocabWord[] = [], seen = new Set<string>();
  const add = (w: EWord, level: Cefr, from?: string) => {
    const k = wordKey(w.w); if (seen.has(k)) return; seen.add(k); out.push({ ...w, level, from });
  };
  for (const L of EN_LESSONS) for (const b of L.blocks) if (b.t === "vocab") for (const w of b.words) add(w, L.level, L.id);
  for (const g of WORDS_EXTRA) for (const w of g.words) add(w, g.level);
  return out;
})();
export const EN_WORD: Record<string, VocabWord> = Object.fromEntries(EN_WORDS.map((w) => [wordKey(w.w), w]));

/* ---------- spaced repetition (Leitner boxes) ---------- */
/** Days until the next review for each box; a wrong answer sends the word back to box 0. */
export const SR_DAYS = [0, 1, 3, 7, 21] as const;
export interface SrRec { b: number; due: number; n: number; at: number }
const DAY = 86400000;
const srs = (E: Engine) => { const s = enState(E); s.sr ||= {}; return s; };

export type WordStage = "new" | "learning" | "known" | "mastered";
export function wordStage(r?: SrRec): WordStage { return !r ? "new" : r.b >= 3 ? "mastered" : r.b >= 1 ? "known" : "learning"; }
export function dueWords(E: Engine, now = Date.now()): VocabWord[] {
  const s = srs(E);
  return EN_WORDS.filter((w) => { const r = s.sr![wordKey(w.w)]; return r && r.due <= now; });
}
/** Words never shown yet, lesson words first so study follows the course. */
export const newWords = (E: Engine) => { const s = srs(E); return EN_WORDS.filter((w) => !s.sr![wordKey(w.w)]); };
export function reviewWord(E: Engine, w: string, ok: boolean, now = Date.now()) {
  const s = srs(E), k = wordKey(w), r = s.sr![k] || { b: 0, due: now, n: 0, at: 0 };
  const b = ok ? Math.min(r.b + 1, SR_DAYS.length - 1) : 0;
  s.sr![k] = { b, due: now + SR_DAYS[b] * DAY + (ok ? 0 : 600000), n: r.n + 1, at: now };
  E.set("english", s);
}
/** One session done: count it as study time (about 8 cards a minute). */
export function logReview(E: Engine, cards: number) { if (cards > 0) E.logMinutes(Math.max(1, Math.round(cards / 8))); }
export function vocabStats(E: Engine, now = Date.now()) {
  const s = srs(E); let learning = 0, known = 0, mastered = 0, due = 0;
  for (const w of EN_WORDS) { const r = s.sr![wordKey(w.w)]; if (!r) continue;
    if (r.due <= now) due++;
    const st = wordStage(r); if (st === "learning") learning++; else if (st === "known") known++; else if (st === "mastered") mastered++;
  }
  return { total: EN_WORDS.length, started: learning + known + mastered, learning, known, mastered, due, fresh: EN_WORDS.length - learning - known - mastered };
}

/* ---------- personal word lists ---------- */
export interface WordList { id: string; name: string; words: string[] }
const lid = () => "l" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
export const wordLists = (E: Engine): WordList[] => enState(E).lists || [];
export function createList(E: Engine, name: string): WordList {
  const s = enState(E); s.lists ||= []; const l = { id: lid(), name: name.trim().slice(0, 40) || "List", words: [] }; s.lists.push(l); E.set("english", s); return l;
}
export function deleteList(E: Engine, id: string) { const s = enState(E); s.lists = (s.lists || []).filter((l) => l.id !== id); E.set("english", s); }
export function toggleInList(E: Engine, id: string, w: string) {
  const s = enState(E), l = (s.lists || []).find((x) => x.id === id); if (!l) return;
  const k = wordKey(w); l.words = l.words.includes(k) ? l.words.filter((x) => x !== k) : [...l.words, k]; E.set("english", s);
}

/* ---------- grammar lab ---------- */
export interface GramRec { right: number; total: number; runs: number; best: number; at: number }
export const gramRec = (E: Engine, id: string): GramRec | undefined => enState(E).gram?.[id];
export function finishGramRun(E: Engine, topic: GramTopic, right: number, total: number) {
  const s = enState(E); s.gram ||= {};
  const r = s.gram[topic.id] || { right: 0, total: 0, runs: 0, best: 0, at: 0 };
  const first = r.runs === 0;
  s.gram[topic.id] = { right: r.right + right, total: r.total + total, runs: r.runs + 1, best: Math.max(r.best, total ? Math.round((right / total) * 100) : 0), at: Date.now() };
  E.set("english", s);
  const L = topic.lesson ? EN_LESSON[topic.lesson] : undefined;
  E.logMinutes(Math.max(2, Math.round((L?.mins || 10) / 3)));
  return { first, xp: first ? XP_EN.gram : 0 };
}
/** Mastery 0–100: the best drill result, or the lesson's first-try score before any drill. */
export function gramMastery(E: Engine, topic: GramTopic): { pct: number; tried: boolean } {
  const r = gramRec(E, topic.id);
  if (r) return { pct: r.best, tried: true };
  const les = topic.lesson ? enState(E).les[topic.lesson] : undefined;
  if (les?.done && les.score) return { pct: les.score[1] ? Math.round((les.score[0] / les.score[1]) * 100) : 0, tried: true };
  return { pct: 0, tried: false };
}
export const gramExercises = (topic: GramTopic) => {
  const L: ELesson | undefined = topic.lesson ? EN_LESSON[topic.lesson] : undefined;
  return L ? L.blocks.filter((b) => b.t === "ex").map((b) => (b as Extract<typeof b, { t: "ex" }>).ex) : [];
};
export { GRAMMAR, GRAM_TOPIC };
export type { GramTopic };
