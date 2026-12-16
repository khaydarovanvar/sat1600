/* Learning Center media from Supabase: admin video overrides (lc_videos, 0017) and real SAT examples
   from the question bank (lc_examples, 0017). Both fall back quietly when the cloud is off. */
import { useEffect, useState } from "react";
import { LC_VIDEOS, type Lang } from "@sat1600/shared";
import { sb } from "./cloud";
import type { BankQ, Diff } from "./mocks";

export interface VideoRow { lesson_id: string; lang: Lang; youtube_id: string; title: string; updated_at: string }
let cache: Promise<VideoRow[]> | null = null;
export function loadVideoRows(force = false): Promise<VideoRow[]> {
  if (!sb) return Promise.resolve([]);
  if (!cache || force) {
    const q = sb.from("lc_videos").select("lesson_id,lang,youtube_id,title,updated_at");
    cache = Promise.resolve(q).then(({ data, error }) => (error ? [] : ((data || []) as VideoRow[])), () => []);
  }
  return cache;
}

export interface LessonVideo { yt: string; title: string; ch: string | null; mins: number | null; custom: boolean }
/** The video for a lesson in the current language: an admin override, or the built-in default. */
export function useLessonVideo(id: string, lang: Lang): LessonVideo | null {
  const def = LC_VIDEOS[id];
  const [rows, setRows] = useState<VideoRow[] | null>(null);
  useEffect(() => { let on = true; loadVideoRows().then((r) => on && setRows(r)); return () => { on = false; }; }, []);
  const mine = rows?.find((r) => r.lesson_id === id && r.lang === lang);
  if (mine) return { yt: mine.youtube_id, title: mine.title || def?.title || "", ch: null, mins: null, custom: true };
  return def ? { yt: def.yt, title: def.title, ch: def.ch, mins: def.mins, custom: false } : null;
}

export async function setLessonVideo(lesson: string, lang: Lang, yt: string, title: string) {
  if (!sb) throw new Error("off");
  const { error } = await sb.rpc("lc_video_set", { p_lesson: lesson, p_lang: lang, p_yt: yt, p_title: title });
  if (error) throw new Error(/forbidden|signin|bad_id/.exec(error.message || "")?.[0] || "error");
  await loadVideoRows(true);
}

export interface LcExample extends BankQ {
  difficulty: Diff | null; answer: number | null; answerDisp: string | null; accept: string[] | null; rationale: string | null;
}
export async function lcExamples(skill: string, lesson: string, n = 3): Promise<LcExample[]> {
  if (!sb) throw new Error("off");
  const { data, error } = await sb.rpc("lc_examples", { p_skill: skill, p_lesson: lesson, p_n: n });
  if (error) throw new Error(/signin|bad_id/.exec(error.message || "")?.[0] || (/fetch|network/i.test(error.message || "") ? "network" : "error"));
  return (data || []) as LcExample[];
}
