export type Lang = "en" | "ru" | "uz";
export type Subject = "math" | "rw";
export type Difficulty = "e" | "m" | "h";
export type L3 = Record<Lang, string>;

export interface Question {
  id: string;
  sub: Subject;
  domain: string;
  skill: string;
  difficulty: Difficulty;
  /** Question text. Math is written as \( ... \) and rendered with KaTeX. */
  stem: string;
  passage?: string;
  choices: string[];
  answer: number;
  steps: string[];
  whyWrong?: Record<string, string>;
}

export interface Skill { id: string; name: string; dom: string; sub: Subject }
export interface Domain { id: string; icon: string; skills: { id: string; name: string }[] }

export interface Slide { d: number; eq: string[]; h?: L3; hi?: number; cap: L3 }
export interface Lesson {
  id: string; skill: string; n: number; level: "f" | "i" | "a";
  title: L3; desc?: L3; soon?: boolean; slides?: Slide[]; dur?: number;
}

export interface Word {
  w: string; pos: string; ipa: string; def: string; ex: string; syn: string;
  ru: string; uz: string; topic: "arg" | "aca" | "sci" | "his" | "math";
}

export type AttemptSource = "diag" | "practice" | "mock";
export interface Attempt { qid: string; ch: number; ok: boolean; ms: number; at: number; src: AttemptSource; mid?: string }
export interface Tally { n: number; c: number; acc: number }
export interface Mastery { n: number; c: number; acc: number | null; mastered?: boolean }

export interface Setup {
  target?: number | null; current?: number | null;
  examDate?: string | null; examUnscheduled?: boolean; reminders?: boolean; reminderTime?: string;
  studyDays?: number[]; minutes?: number; studyReminder?: string;
  diagScope?: "math" | "rw" | "both";
  uiLang?: Lang; contentLang?: Lang;
}
export interface User { name?: string; nick?: string; email?: string; pendingEmail?: string; grade?: string; region?: string; avatar?: string }

export interface DiagState {
  scope: "math" | "rw" | "both"; ans: Record<string, number>; mk: Record<string, boolean>;
  cur: number; left: number; submitted: boolean; startedAt: number; submittedAt?: number; paused?: boolean;
}

export type MockType = "full" | "math" | "rw";
export interface MockRecord {
  id: string; t: MockType; at: number; items: string[];
  ans: Record<string, number>; times: Record<string, number>; dur: number;
  /** Recorded by the timed exam workspace (AI-03): answer changes, skips and review flags per question. */
  chg?: Record<string, number>; skip?: Record<string, number>; mk?: Record<string, boolean>;
}

export interface Estimate { est: number; n: number; c: number; acc: number }
export interface Estimates { math?: Estimate; rw?: Estimate; total?: number }

export type BookmarkType = "q" | "lesson" | "word";
export interface Bookmark { type: BookmarkType; id: string; at: number }

export interface LessonState { pos: number; done: boolean; at?: number }
export interface Viewed { type: "lesson" | "skill"; id: string }

export interface PlanTask {
  id: string; date: string; sub: Subject | "both"; skill?: string; min: number;
  done?: boolean; title?: string; les?: string;
}
export interface PlanState { done: Record<string, boolean>; moves: Record<string, string>; extra: PlanTask[] }

export type VocabStatus = "new" | "learning" | "known";
export interface VocabState { st: VocabStatus; box: number; due: number; last?: number }

export interface Prefs { study?: boolean; exam?: boolean; week?: boolean; time?: string; largeText?: boolean; reduceMotion?: boolean }
export interface Privacy { show: boolean; prog: boolean; streak: boolean }

/** Timed exam session (AI-01 to AI-04). The clock runs from endsAt; while paused it keeps `left`. */
export interface ExamSession {
  id: string; t: MockType; items: string[]; sec: number; i: number;
  ans: Record<string, number>; mk: Record<string, boolean>; times: Record<string, number>;
  chg: Record<string, number>; skip: Record<string, number>;
  endsAt: number | null; left: number; phase: "q" | "break"; started: number; used: number;
  split?: number; tools?: boolean; tt?: "g" | "r"; big?: boolean; submitting?: boolean;
}

export type MistakeCat = "concept" | "calc" | "misread" | "strategy" | "reasoning" | "time" | "guess" | "none";

export interface TicketMsg { from: "you" | "system" | "agent"; by?: string; text: string; at: number; files?: { name: string; size: number; type: string }[]; queued?: boolean }
export interface Ticket { id: string; subject: string; cat: string; status: "open" | "resolved" | "closed"; created: number; msgs: TicketMsg[] }

export interface AppNotice { id: string; cat: "learning" | "mock" | "account" | "billing" | "connect"; key: string; vars?: Record<string, string | number>; at: number; to: string;
  /** Admin-written messages carry their own text per language instead of a translation key. */
  text?: { title: Record<Lang, string>; body: Record<Lang, string> } }
