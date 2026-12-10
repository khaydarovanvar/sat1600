/* Content administration (W-A03 to W-A07). Starts from the app's real content and keeps every admin edit as a new version
   in this browser. Nothing here changes what students see until a server is connected. */
import { BANK } from "./content/questions";
import { DOMAINS, LESSONS, OBJECTIVES } from "./content/curriculum";
import { SKILL, type Engine } from "./engine";
import { adminState, audit } from "./admin";
import type { Difficulty, L3, Lesson, Question, Subject } from "./types";

export type CStatus = "draft" | "review" | "approved" | "published" | "archived";
export const CSTATUS: CStatus[] = ["draft", "review", "approved", "published", "archived"];
/** The date the built-in content was published, used as version 1 for every item. */
export const BASE_AT = new Date("2026-11-01T09:00:00Z").getTime();

/* ---------- Questions ---------- */
export type QSource = "sat1600" | "internal" | "partner";
export interface QData extends Omit<Question, "whyWrong"> { stepsT?: { ru?: string[]; uz?: string[] }; tags: string[]; source: QSource }
export interface QVersion { v: number; at: number; status: CStatus; by: string; note?: string; data: QData }
export interface QRec { id: string; v: number; status: CStatus; at: number; data: QData; versions: QVersion[]; isNew?: boolean }

const baseQ = (q: Question): QRec => {
  const data: QData = { id: q.id, sub: q.sub, domain: q.domain, skill: q.skill, difficulty: q.difficulty, stem: q.stem, passage: q.passage, choices: [...q.choices], answer: q.answer, steps: [...q.steps], tags: [], source: "sat1600" };
  return { id: q.id, v: 1, status: "published", at: BASE_AT, data, versions: [{ v: 1, at: BASE_AT, status: "published", by: "seed", data }] };
};
export function adminQuestions(E: Engine): QRec[] {
  const o = E.get<Record<string, QRec>>("admq", {});
  const base = Object.values(BANK).map((q) => o[q.id] || baseQ(q));
  const added = Object.values(o).filter((r) => !BANK[r.id]);
  return [...added.sort((a, b) => b.at - a.at), ...base];
}
export const getQuestion = (E: Engine, id: string) => adminQuestions(E).find((r) => r.id === id) || null;
/** Saves a new version. Earlier versions are always kept. */
export function saveQuestion(E: Engine, data: QData, status: CStatus, note?: string) {
  const o = E.get<Record<string, QRec>>("admq", {});
  const cur = o[data.id] || (BANK[data.id] ? baseQ(BANK[data.id]) : null);
  const v = (cur?.v || 0) + 1, at = Date.now(), by = adminState(E).role;
  const ver: QVersion = { v, at, status, by, note, data: JSON.parse(JSON.stringify(data)) };
  o[data.id] = { id: data.id, v, status, at, data: ver.data, versions: [...(cur?.versions || []), ver], isNew: cur ? cur.isNew : true };
  E.set("admq", o);
  audit(E, { action: "q_" + status, target: `${data.id} v${v}`, reason: note });
  return o[data.id];
}
export function setQuestionStatus(E: Engine, ids: string[], status: CStatus, note?: string) {
  for (const id of ids) { const r = getQuestion(E, id); if (r && r.status !== status) saveQuestion(E, r.data, status, note); }
}
const norm = (s: string) => s.toLowerCase().replace(/\\\(|\\\)|\\[a-z]+/g, " ").replace(/[^a-z0-9.]+/g, " ").replace(/\s+/g, " ").trim();
const toks = (s: string) => new Set(norm(s).split(" ").filter(Boolean));
/** Questions whose text (passage + question) is the same or nearly the same: 85% or more of the words and numbers in common (Jaccard). */
export function duplicates(E: Engine, stem: string, except?: string, passage = "") {
  const a = toks(passage + " " + stem);
  if (a.size < 4) return [];
  return adminQuestions(E).filter((r) => r.id !== except && r.status !== "archived").filter((r) => {
    const b = toks((r.data.passage || "") + " " + r.data.stem);
    let n = 0; a.forEach((w) => b.has(w) && n++);
    return n / (a.size + b.size - n) >= 0.85;
  }).map((r) => r.id);
}
export const ID_RE = /^[A-Za-z0-9][A-Za-z0-9-]{1,19}$/;
export function nextQuestionId(E: Engine) {
  const ids = new Set(adminQuestions(E).map((r) => r.id)); let n = 1;
  while (ids.has("Q-" + String(n).padStart(4, "0"))) n++;
  return "Q-" + String(n).padStart(4, "0");
}
export const emptyQuestion = (id: string, sub: Subject = "math"): QData => {
  const d = DOMAINS[sub][0];
  return { id, sub, domain: d.id, skill: d.skills[0].id, difficulty: "m" as Difficulty, stem: "", choices: ["", "", "", ""], answer: -1, steps: [""], tags: [], source: "internal" };
};
/** Math is written as \( ... \). Checks that every opening has a closing. */
export const mathBalanced = (s: string) => (s.match(/\\\(/g) || []).length === (s.match(/\\\)/g) || []).length;
export function validateQuestion(d: QData) {
  const filled = d.choices.map((c) => c.trim()).filter(Boolean);
  return {
    stem: d.stem.trim().length >= 10,
    choices: d.choices.length === 4 && filled.length === 4 && new Set(filled).size === 4,
    answer: d.answer >= 0 && d.answer < d.choices.length && !!d.choices[d.answer]?.trim(),
    solution: d.steps.filter((s) => s.trim()).length >= 1,
    meta: !!(d.sub && d.domain && d.skill && SKILL[d.skill]?.sub === d.sub && d.difficulty),
    format: [d.stem, d.passage || "", ...d.choices, ...d.steps].every(mathBalanced),
  };
}

/* ---------- Courses ---------- */
export interface CourseNode { id: string; kind: "course" | "unit" | "topic" | "lesson"; title: L3; sub: Subject; children: CourseNode[]; lesson?: Lesson }
const L = (en: string): L3 => ({ en, ru: en, uz: en });
export const COURSE_TITLES: Record<Subject, L3> = {
  math: { en: "SAT Math", ru: "SAT Математика", uz: "SAT Matematika" },
  rw: { en: "SAT Reading & Writing", ru: "SAT Reading & Writing", uz: "SAT Reading & Writing" },
};
export interface CourseMeta { id: string; title: L3; sub: Subject; status: CStatus; order: number; at: number; custom?: boolean }
export function courseTree(E: Engine) {
  const st = E.get<{ meta: Record<string, Partial<CourseMeta>>; custom: CourseMeta[] }>("admc", { meta: {}, custom: [] });
  const base: CourseMeta[] = (["math", "rw"] as Subject[]).map((s, i) => ({ id: "course-" + s, title: COURSE_TITLES[s], sub: s, status: LESSONS.some((l) => !l.soon && SKILL[l.skill]?.sub === s) ? "published" : "draft", order: i + 1, at: BASE_AT }));
  const courses = [...base, ...(st.custom || [])].map((c) => ({ ...c, ...st.meta[c.id] })).sort((a, b) => a.order - b.order);
  const tree = (c: CourseMeta): CourseNode => ({
    id: c.id, kind: "course", title: c.title, sub: c.sub,
    children: c.custom ? [] : DOMAINS[c.sub].map((d) => ({
      id: d.id, kind: "unit", title: L(d.id), sub: c.sub,
      children: d.skills.map((k) => ({ id: k.id, kind: "topic", title: L(k.name), sub: c.sub, children: LESSONS.filter((l) => l.skill === k.id).map((l) => ({ id: l.id, kind: "lesson", title: l.title, sub: c.sub, children: [], lesson: l })) })),
    })),
  });
  return courses.map((c) => ({ meta: c, node: tree(c) }));
}
export const lessonsIn = (n: CourseNode): Lesson[] => (n.lesson ? [n.lesson] : n.children.flatMap(lessonsIn));
export function saveCourse(E: Engine, id: string, patch: Partial<CourseMeta>, action: string, reason?: string) {
  const st = E.get<{ meta: Record<string, Partial<CourseMeta>>; custom: CourseMeta[] }>("admc", { meta: {}, custom: [] });
  st.custom ||= []; st.meta ||= {};
  const c = st.custom.find((x) => x.id === id);
  if (c) Object.assign(c, patch, { at: Date.now() }); else st.meta[id] = { ...st.meta[id], ...patch, at: Date.now() };
  E.set("admc", st); audit(E, { action, target: id, reason });
}
export function addCourse(E: Engine, title: L3, sub: Subject) {
  const st = E.get<{ meta: Record<string, Partial<CourseMeta>>; custom: CourseMeta[] }>("admc", { meta: {}, custom: [] });
  st.custom ||= []; st.meta ||= {};
  const id = "course-" + Date.now().toString(36);
  st.custom.push({ id, title, sub, status: "draft", order: 100 + st.custom.length, at: Date.now(), custom: true });
  E.set("admc", st); audit(E, { action: "course_add", target: id }); return id;
}
/** Real checks on a course's lessons before it can be published. */
export function courseChecks(n: CourseNode) {
  const ls = lessonsIn(n), live = ls.filter((l) => !l.soon);
  const has3 = (x?: L3) => !!(x && x.en && x.ru && x.uz);
  return {
    lessons: ls.length, live: live.length,
    titles: ls.every((l) => has3(l.title)),
    captions: live.every((l) => (l.slides || []).every((s) => has3(s.cap))),
    media: live.every((l) => (l.slides || []).length > 0),
    ready: ls.length > 0 && live.length > 0,
  };
}

/* ---------- Lessons ---------- */
export type BlockKind = "objective" | "text" | "equation" | "example" | "video" | "question" | "resource";
export interface Block { id: string; kind: BlockKind; text?: L3; tex?: string; problem?: string; solution?: L3; ref?: string; url?: string }
export interface LessonDoc { id: string; title: L3; blocks: Block[]; status: CStatus; v: number; saved: number; versions: { v: number; at: number; by: string; status: CStatus; title: L3; blocks: Block[] }[] }
const unwrap = (s: string) => s.replace(/^\\\(|\\\)$/g, "").replace(/\\\)\s*✓$/, "").replace(/ ✓$/, "").trim();
export function lessonDoc(E: Engine, id: string): LessonDoc | null {
  const o = E.get<Record<string, LessonDoc>>("adml", {});
  if (o[id]) return o[id];
  const l = LESSONS.find((x) => x.id === id); if (!l) return null;
  let k = 0; const b = (x: Omit<Block, "id">): Block => ({ id: "b" + k++, ...x });
  const blocks: Block[] = [];
  for (const ob of (OBJECTIVES[l.skill] || []).slice(0, 3)) blocks.push(b({ kind: "objective", text: { ...ob } }));
  if (l.desc) blocks.push(b({ kind: "text", text: { ...l.desc } }));
  for (const s of l.slides || []) {
    if (s.h) blocks.push(b({ kind: "text", text: { ...s.h } }));
    for (const e of s.eq) blocks.push(b({ kind: "equation", tex: unwrap(e) }));
    blocks.push(b({ kind: "text", text: { ...s.cap } }));
  }
  if (l.slides?.length) blocks.push(b({ kind: "video", ref: "VID-" + l.id }));
  const q = Object.values(BANK).find((x) => x.skill === l.skill); if (q) blocks.push(b({ kind: "question", ref: q.id }));
  const status: CStatus = l.soon ? "draft" : "published";
  return { id, title: { ...l.title }, blocks, status, v: 1, saved: BASE_AT, versions: [{ v: 1, at: BASE_AT, by: "seed", status, title: { ...l.title }, blocks }] };
}
export function saveLessonDoc(E: Engine, d: LessonDoc, version?: { status: CStatus }) {
  const o = E.get<Record<string, LessonDoc>>("adml", {});
  const n: LessonDoc = JSON.parse(JSON.stringify(d)); n.saved = Date.now();
  if (version) { n.v = d.v + 1; n.status = version.status; n.versions = [...d.versions, { v: n.v, at: n.saved, by: adminState(E).role, status: version.status, title: n.title, blocks: n.blocks }]; audit(E, { action: "l_" + version.status, target: `${d.id} v${n.v}` }); }
  o[d.id] = n; E.set("adml", o); return n;
}

/* ---------- Videos ---------- */
export interface VideoAsset {
  id: string; title: L3; lesson?: string; sub: Subject; dur: number; langs: ("en" | "ru" | "uz")[]; captions: ("en" | "ru" | "uz")[];
  processing: "ready" | "waiting" | "failed"; status: CStatus; v: number; rights: boolean; kind: "animation" | "upload"; tex?: string; file?: string; size?: number; at: number;
}
export function videoAssets(E: Engine): VideoAsset[] {
  const o = E.get<{ meta: Record<string, Partial<VideoAsset>>; uploads: VideoAsset[] }>("admv", { meta: {}, uploads: [] });
  const base: VideoAsset[] = LESSONS.filter((l) => l.slides?.length).map((l) => ({
    id: "VID-" + l.id, title: l.title, lesson: l.id, sub: SKILL[l.skill]?.sub || "math", dur: l.dur || 0,
    langs: ["en", "ru", "uz"], captions: (["en", "ru", "uz"] as const).filter((g) => (l.slides || []).every((s) => s.cap?.[g])),
    processing: "ready", status: l.soon ? "draft" : "published", v: 1, rights: true, kind: "animation", tex: l.slides?.[0]?.eq[0], at: BASE_AT,
  }));
  return [...(o.uploads || []), ...base].map((v) => ({ ...v, ...(o.meta || {})[v.id] }));
}
export function saveVideo(E: Engine, id: string, patch: Partial<VideoAsset>, action: string) {
  const o = E.get<{ meta: Record<string, Partial<VideoAsset>>; uploads: VideoAsset[] }>("admv", { meta: {}, uploads: [] });
  o.meta ||= {}; o.uploads ||= [];
  const u = o.uploads.find((x) => x.id === id);
  if (u) Object.assign(u, patch); else o.meta[id] = { ...o.meta[id], ...patch };
  E.set("admv", o); audit(E, { action, target: id });
}
export function addUpload(E: Engine, a: Omit<VideoAsset, "id" | "at">) {
  const o = E.get<{ meta: Record<string, Partial<VideoAsset>>; uploads: VideoAsset[] }>("admv", { meta: {}, uploads: [] });
  o.meta ||= {}; o.uploads ||= [];
  const id = "VID-U" + String(o.uploads.length + 1).padStart(3, "0");
  o.uploads.unshift({ ...a, id, at: Date.now() }); E.set("admv", o); audit(E, { action: "v_upload", target: id }); return id;
}
export const VIDEO_TYPES = ["video/mp4", "video/quicktime", "video/x-matroska", "video/webm"];
export const VIDEO_MAX = 2 * 1024 ** 3;
export const CAPTION_RE = /\.(vtt|srt)$/i;
