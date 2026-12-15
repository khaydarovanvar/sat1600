/* Question Bank practice from the server question bank (0013). Answers and explanations come back
 * only after the student answers a question. */
import { sb } from "./cloud";
import type { Ans, BankQ, Checked, Diff } from "./mocks";

const CODES = /(signin|not_found|locked|bad_answer|limit|bad_id|bad_files|bad_title|forbidden)/;
export const bankErr = (e: unknown) => (e instanceof Error ? e.message : "error");
async function rpc<T>(fn: string, args?: Record<string, unknown>): Promise<T> {
  if (!sb) throw new Error("off");
  const { data, error } = await sb.rpc(fn, args);
  if (error) {
    const m = CODES.exec(error.message || "");
    throw new Error(m ? m[1] : /fetch|network/i.test(error.message || "") ? "network" : "error");
  }
  return data as T;
}

export type Sec = "math" | "rw";
export type QStatus = "new" | "right" | "wrong" | "done" | "saved";
export type QType = "mc" | "spr";
export interface Topic { section: Sec; domain: string; skill: string; n: number; easy: number; medium: number; hard: number; done: number; right: number; saved: number; mc: number; spr: number }
export interface BankFilter {
  section?: Sec; domain?: string; skill?: string;
  /** Several domains or skills at once, from the builder (0014). */
  domains?: string[]; skills?: string[];
  difficulty?: Diff | ""; qtype?: QType | ""; status?: QStatus | ""; q?: string; hide?: boolean; limit?: number; offset?: number;
  /** Test source as stored ("College Board", "Practice"), and the student's review flag (0015). */
  source?: string; marked?: "" | "yes" | "no";
  /** Draw only from questions from..to of the matching list, numbered 1..N in a fixed order (0015). */
  from?: number; to?: number;
}
export interface SourceCount { source: string; section: Sec; n: number }
export interface TopicsResult { topics: Topic[]; inTests: number; sources?: SourceCount[]; marked?: number }
export type SetState = Record<string, { correct: boolean | null; saved: boolean; marked: boolean; difficulty?: Diff | null }>;
export interface BankItem { id: string; section: Sec; domain: string; skill: string; difficulty: Diff | null; qtype: "mc" | "spr"; preview: string; figure: boolean; saved: boolean; status: "new" | "right" | "wrong" }
export interface PracticeQ extends BankQ {
  domain: string; skill: string; difficulty: Diff | null;
  saved?: boolean; marked?: boolean; source?: string;
  mine: { answer: Ans; correct: boolean; tries: number } | null;
}

export const bankTopics = (hide: boolean) => rpc<TopicsResult>("bank_topics", { p_hide: hide });
/** How many questions match a filter; nothing else is sent. */
export const bankCount = (f: BankFilter) => rpc<number>("bank_count", { p: f });
/** Mark or unmark a question for review (the student's own flag, kept with saved questions). */
export const bankFlag = (id: string, on: boolean) => rpc<{ marked: boolean }>("bank_flag", { p_id: id, p_on: on });
/** The student's state on each question of a practice set, for the progress panel. */
export const bankSetStatus = (ids: string[]) => rpc<SetState>("bank_set_status", { p_ids: ids });
export const bankBrowse = (f: BankFilter) => rpc<{ total: number; rows: BankItem[] }>("bank_browse", { p: f });
export const bankPick = (f: BankFilter, n: number) => rpc<string[]>("bank_pick", { p: f, p_n: n });
export const bankQuestion = (id: string) => rpc<PracticeQ>("bank_question", { p_id: id });
export const bankAnswer = (id: string, a: Ans) => rpc<Checked>("bank_answer", { p_id: id, p_answer: a });
export const bankReveal = (id: string) => rpc<Omit<Checked, "correct">>("bank_reveal", { p_id: id });
/** Save or unsave one bank question. Reuses the bookmarks table, not a second list. */
export const bankSave = (id: string, on: boolean) => rpc<{ saved: boolean }>("bank_save", { p_id: id, p_on: on });

/** Domain names as stored in the bank, mapped to the app's translated domain labels. */
const DOMAIN_KEY: Record<string, string> = {
  "Algebra": "d_alg", "Advanced Math": "d_adv", "Problem-Solving and Data Analysis": "d_psda", "Geometry and Trigonometry": "d_geo",
  "Information and Ideas": "d_ii", "Craft and Structure": "d_cs", "Expression of Ideas": "d_eoi", "Standard English Conventions": "d_sec",
};
export const domainLabel = (t: (k: string) => string, d: string) => (DOMAIN_KEY[d] ? t(DOMAIN_KEY[d]) : d || t("mk_other"));

/** The list a student is working through, so Previous / Next follow it. Kept for this browser tab only. */
/** A practice set handed to the question page. `timed` adds a countdown that started at `at`;
 * it is practice, not an exam, so running out of time never blocks answering. */
export interface BankSet {
  ids: string[]; label: string; back: string; timed?: boolean; mins?: number; at?: number;
  /** Section and topic named in the practice page's top bar. */
  section?: Sec; topic?: string;
  /** Milliseconds left when the timer was paused; the clock is stopped while this is set. */
  pausedLeft?: number;
  /** Untimed sets: milliseconds of practice so far when the stopwatch was paused. */
  pausedEl?: number;
  /** Questions answered in this session: id -> answered correctly. */
  res?: Record<string, boolean>;
}
const SET_KEY = "sat1600.bankset";
export const saveSet = (s: BankSet) => { try { sessionStorage.setItem(SET_KEY, JSON.stringify(s)); } catch { /* ignore */ } };
export const loadSet = (): BankSet | null => { try { return JSON.parse(sessionStorage.getItem(SET_KEY) || "null"); } catch { return null; } };

// ---------- reporting a problem with a question (0016) ----------
export type ReportCat = "answer" | "typo" | "math" | "figure" | "meta" | "other";
export const REPORT_CATS: ReportCat[] = ["answer", "typo", "math", "figure", "meta", "other"];
export const REPORT_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "video/mp4", "video/webm", "video/quicktime"];
export const REPORT_MAX_FILES = 10, REPORT_MAX_BYTES = 50 * 1024 * 1024;
const REPORT_BUCKET = "question-reports";

/** Uploads one attachment into the student's own folder of the private report bucket; returns its path. */
export async function uploadReportFile(file: File): Promise<string> {
  if (!sb) throw new Error("off");
  const { data: u } = await sb.auth.getUser();
  if (!u.user) throw new Error("signin");
  if (!REPORT_TYPES.includes(file.type) || file.size > REPORT_MAX_BYTES) throw new Error("bad_files");
  const ext = (file.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5) || "bin";
  const path = `${u.user.id}/${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await sb.storage.from(REPORT_BUCKET).upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw new Error(/fetch|network/i.test(error.message) ? "network" : "upload");
  return path;
}
export const bankReport = (r: { qid: string; title: string; category: ReportCat; details: string; files: string[]; place: "bank" | "mock"; num?: number }) =>
  rpc<{ id: string }>("bank_report", { p_qid: r.qid, p_title: r.title, p_category: r.category, p_details: r.details, p_files: r.files, p_place: r.place, p_num: r.num ?? null });

export interface ReportRow {
  id: string; qid: string; place: "bank" | "mock"; num: number | null; title: string; category: ReportCat; details: string; files: string[];
  status: "open" | "fixed" | "rejected"; note: string | null; created_at: string; closed_at: string | null; who: string | null; section: Sec | null; stem: string | null;
}
export const admReports = (status: "open" | "fixed" | "rejected" | "all", limit = 50, offset = 0) =>
  rpc<{ total: number; open: number; rows: ReportRow[] }>("adm_bank_reports", { p_status: status, p_limit: limit, p_offset: offset });
export const admReportSet = (id: string, status: "open" | "fixed" | "rejected", note?: string) =>
  rpc<{ ok: boolean }>("adm_bank_report_set", { p_id: id, p_status: status, p_note: note ?? null });
/** A short-lived link an admin can open to see an attachment. */
export async function reportFileUrl(path: string): Promise<string> {
  if (!sb) throw new Error("off");
  const { data, error } = await sb.storage.from(REPORT_BUCKET).createSignedUrl(path, 600);
  if (error || !data) throw new Error("error");
  return data.signedUrl;
}
