/* SAT mock tests from the question bank in Supabase. The server picks the questions, keeps the answers,
 * runs the clock in Exam Mode, routes module 2 and scores the test. The app never sees an answer before
 * the student submits (Exam Mode) or checks a question (AI Companion Mode). */
import { sb } from "./cloud";

const CODES = /(signin|not_found|closed|bad_mode|empty_test|bad_answer|forbidden|limit|bad_batch|bad_id|bad_title|bad_kind|bad_modules|unknown_question)/;
export const mockErr = (e: unknown) => (e instanceof Error ? e.message : "error");

async function rpc<T>(fn: string, args?: Record<string, unknown>): Promise<T> {
  if (!sb) throw new Error("off");
  const { data, error } = await sb.rpc(fn, args);
  if (error) {
    const m = CODES.exec(error.message || "");
    throw new Error(m ? m[1] : /fetch|network/i.test(error.message || "") ? "network" : "error");
  }
  return data as T;
}

export type MockMode = "exam" | "ai";
export type MockKind = "full" | "rw" | "math" | "diagnostic" | "custom";
export type MockStatus = "not_started" | "in_progress" | "completed";
/** Which part of a full test an attempt or library row covers: the whole test, or one section of it. */
export type MockPart = "full" | "rw" | "math";
/** The test title with "Math only" / "Reading and Writing only" added for a section-only row. */
export const mockTitle = (t: (k: string) => string, title: string, part?: MockPart | null) =>
  part && part !== "full" ? `${title} · ${t("mk_part_" + part)}` : title;
/** A full test scores 400–1600; one section alone scores 200–800. */
export const mockMax = (part?: MockPart | null) => (part && part !== "full" ? 800 : 1600);
export type Diff = "easy" | "medium" | "hard";

export interface MockRow {
  id: string; base?: string; part?: MockPart; title: string; description: string; kind: MockKind; series: string; difficulty: Diff | null;
  questions: number; minutes: number; modules: number; popular: number; favorite: boolean; status: MockStatus;
  openId: string | null; openMode: MockMode | null; lastAt: string | null; best: number | null; lastDone: string | null; created: string;
}
export interface MockListArgs {
  q?: string; kind?: string; status?: string; series?: string; difficulty?: string; duration?: string;
  favorites?: boolean; sort?: string; limit?: number; offset?: number;
}
export interface MockList { total: number; rows: MockRow[]; series: string[] }
export interface MockSummary {
  completed: number; completedAi: number; inProgress: number; average: number | null; best: number | null; thisWeek: number;
  series: { series: string; tests: number; done: number }[];
  next: { id: string; title: string } | null;
  recent: { id: string; test: string; part?: MockPart; title: string; mode: MockMode; total: number | null; completed: string }[];
}

/** A question as served during a test: no answer, no explanation. */
export interface BankQ {
  id: string; qtype: "mc" | "spr"; section: "rw" | "math"; stimulus: string | null; stem: string;
  choices: string[] | null; figure: string | null; figure_alt: string | null;
}
export interface Checked { correct: boolean; answer: number | null; answerDisp: string | null; accept?: string[] | null; rationale: string | null }
export type Ans = number | string;

export interface SectionResult { sec: "rw" | "math"; raw: number; total: number; variant: "easy" | "hard"; scaled: number }
export interface MockResult { sections: SectionResult[]; total: number; mode: MockMode; estimate: true }

/** The live stage of an attempt (or, once finished, its result). */
export interface Stage {
  id: string; status: "in_progress" | "completed" | "abandoned"; mode: MockMode; test: string;
  stage?: number; stages?: number; section?: "rw" | "math"; module?: 1 | 2; variant?: "route" | "easy" | "hard" | null;
  questions?: BankQ[]; answers?: Record<string, Ans>; checked?: Record<string, Checked>;
  minutes?: number; timed?: boolean; endsAt?: string; now?: string; result?: MockResult;
}

export interface ReviewQ extends BankQ {
  domain: string; skill: string; difficulty: Diff | null; answer: number | null; answerDisp: string | null;
  accept: string[] | null; rationale: string | null; mine: Ans | null; correct: boolean;
}
export interface Review {
  id: string; test: string; part?: MockPart; title: string | null; mode: MockMode; result: MockResult; completed: string;
  stages: { sec: "rw" | "math"; module: 1 | 2; variant: "route" | "easy" | "hard"; minutes: number | null; secs: number | null; questions: ReviewQ[] }[];
}

export const mockList = (a: MockListArgs) => rpc<MockList>("mock_list", { p: a });
export const mockSummary = () => rpc<MockSummary>("mock_summary");
export const mockFav = (test: string, on: boolean) => rpc<{ ok: boolean }>("mock_fav", { p_test: test, p_on: on });
export const mockStart = (test: string, mode: MockMode) => rpc<Stage>("mock_start", { p_test: test, p_mode: mode });
export const mockResume = (id: string) => rpc<Stage>("mock_resume", { p_attempt: id });
export const mockSave = (id: string, answers: Record<string, Ans>) =>
  rpc<{ ok: boolean; reason?: "time"; endsAt?: string; now?: string }>("mock_save", { p_attempt: id, p_answers: answers });
export const mockCheck = (id: string, qid: string, answer: Ans) => rpc<Checked>("mock_check", { p_attempt: id, p_qid: qid, p_answer: answer });
export const mockNext = (id: string, answers: Record<string, Ans>) => rpc<Stage>("mock_next", { p_attempt: id, p_answers: answers });
export const mockPause = (id: string) => rpc<{ ok: boolean }>("mock_pause", { p_attempt: id });
export const mockAbandon = (id: string) => rpc<{ ok: boolean }>("mock_abandon", { p_attempt: id });
export const mockReview = (id: string) => rpc<Review>("mock_review", { p_attempt: id });

/* ---------- admin ---------- */
export interface BankRow {
  id: string; ref?: string | null; section: "rw" | "math"; domain?: string; skill?: string; difficulty?: Diff | null; qtype: "mc" | "spr";
  stimulus?: string | null; stem: string; choices?: string[] | null; answer?: number | null; accept?: string[] | null; answer_disp?: string | null;
  rationale?: string | null; figure?: string | null; figure_alt?: string | null; source?: string; active?: boolean;
}
export interface TestDef {
  id: string; title: string; description?: string; kind: MockKind; series?: string; difficulty?: Diff | null; position?: number; active?: boolean;
  modules: { section: "rw" | "math"; module: 1 | 2; variant: "route" | "easy" | "hard"; minutes: number; qids: string[] }[];
}
export interface ImportFile { format: "sat1600-bank-import"; version: number; questions: BankRow[]; tests?: TestDef[] }
export interface AdmTest { id: string; title: string; kind: MockKind; series: string; active: boolean; position: number; questions: number; attempts: number }

export const admBankImport = (rows: BankRow[]) =>
  rpc<{ inserted: number; updated: number; errors: { id: string; reason: string }[] }>("adm_bank_import", { p_rows: rows });
export const admTestUpsert = (t: TestDef) => rpc<{ ok: boolean; id: string }>("adm_test_upsert", { p: t });
export const admTestList = () => rpc<AdmTest[]>("adm_test_list");
export const admTestActive = (id: string, on: boolean) => rpc<{ ok: boolean }>("adm_test_active", { p_id: id, p_active: on });
export const admBankList = (section: string | null, q: string | null, limit: number, offset: number) =>
  rpc<{ total: number; rows: (BankRow & { updated_at?: string })[] }>("adm_bank_list", { p_section: section, p_q: q, p_limit: limit, p_offset: offset });
export const admBankGet = (id: string) => rpc<BankRow>("adm_bank_get", { p_id: id });
export const admBankActive = (id: string, on: boolean) => rpc<{ ok: boolean }>("adm_bank_active", { p_id: id, p_active: on });

/** Checks an import file's shape before anything is sent. The server checks every row again. */
export function readImport(text: string): ImportFile | string {
  let d: unknown;
  try { d = JSON.parse(text); } catch { return "json"; }
  const f = d as ImportFile;
  if (!f || f.format !== "sat1600-bank-import" || !Array.isArray(f.questions)) return "format";
  if (f.tests != null && !Array.isArray(f.tests)) return "format";
  return f;
}

/** Remembered "Choose test mode" choice, kept only when the student ticks "Remember my choice". */
const MODE_KEY = "sat1600.mockmode";
export const rememberedMode = (): MockMode | null => {
  try { const v = localStorage.getItem(MODE_KEY); return v === "exam" || v === "ai" ? v : null; } catch { return null; }
};
export const rememberMode = (m: MockMode | null) => {
  try { if (m) localStorage.setItem(MODE_KEY, m); else localStorage.removeItem(MODE_KEY); } catch { /* private mode */ }
};

/** Review markers are the student's own notes, kept on this device per attempt. */
export const markKey = (attempt: string) => `sat1600.mockmark.${attempt}`;
