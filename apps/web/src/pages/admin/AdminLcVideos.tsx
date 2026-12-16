/* Admin · Lesson videos. Every Learning Center lesson ships with a free YouTube video (in English); here an admin
   can replace it per language with their own YouTube link (public or unlisted). Saved in Supabase (lc_videos, 0017). */
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { ExternalLink, Loader2, RotateCcw, Save } from "lucide-react";
import { LC_SKILLS, LC_VIDEOS, ytId, type Lang } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { cloudOn } from "@/lib/cloud";
import { loadVideoRows, setLessonVideo, type VideoRow } from "@/lib/lcmedia";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Note } from "@/components/common";

const LANGS: Lang[] = ["en", "ru", "uz"];

export default function AdminLcVideos() {
  const { t, l3 } = useT();
  useTitle(t("lcva_t"));
  const { can } = useAdmin();
  const edit = can("content.edit");
  const lessons = useMemo(() => LC_SKILLS.flatMap((s) => s.lessons.filter((l) => l.ready).map((l) => ({ ...l, skill: s }))), []);
  const [rows, setRows] = useState<VideoRow[] | null>(null);
  const [lang, setLang] = useState<Lang>("ru");
  useEffect(() => { loadVideoRows(true).then(setRows); }, []);

  return (
    <Guard perm="content.view">
      <div className="grid gap-5">
        <AdminHead title={t("lcva_t")} sub={t("lcva_sub")} />
        {!cloudOn && <Note tone="warn">{t("ena_nocloud")}</Note>}
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={t("lcva_lang")}>
          <span className="text-sm font-semibold">{t("lcva_lang")}</span>
          {LANGS.map((l) => <Button key={l} size="sm" role="tab" aria-selected={lang === l} variant={lang === l ? "default" : "outline"} className="rounded-full" onClick={() => setLang(l)}>{l.toUpperCase()}</Button>)}
        </div>
        <p className="text-sm text-ink-2">{t("lcva_help")}</p>
        {!rows ? <div className="grid place-items-center py-10"><Loader2 className="size-6 animate-spin text-ink-2" /></div> : (
          <div className="grid gap-3">
            {lessons.map((l) => (
              <Row key={l.id + lang} id={l.id} title={l3(l.title)} skill={l3(l.skill.name)} lang={lang} edit={edit}
                row={rows.find((r) => r.lesson_id === l.id && r.lang === lang)} onSaved={() => loadVideoRows().then(setRows)} />
            ))}
          </div>
        )}
      </div>
    </Guard>
  );
}

function Row({ id, title, skill, lang, row, edit, onSaved }: { id: string; title: string; skill: string; lang: Lang; row?: VideoRow; edit: boolean; onSaved: () => void }) {
  const { t } = useT();
  const def = LC_VIDEOS[id];
  const [url, setUrl] = useState(row ? `https://youtu.be/${row.youtube_id}` : "");
  const [name, setName] = useState(row?.title ?? "");
  const [busy, setBusy] = useState(false);
  const parsed = url.trim() ? ytId(url) : null;
  const bad = !!url.trim() && !parsed;
  const cur = row?.youtube_id ?? def?.yt;

  const save = async (clear = false) => {
    setBusy(true);
    try {
      await setLessonVideo(id, lang, clear ? "" : parsed!, clear ? "" : name.trim());
      if (clear) { setUrl(""); setName(""); }
      toast.success(t(clear ? "lcva_reset_ok" : "lcva_saved"));
      onSaved();
    } catch (e) {
      const m = (e as Error).message;
      toast.error(t(m === "forbidden" ? "lcva_forbidden" : m === "signin" ? "tu_signin" : "lcva_err"));
    } finally { setBusy(false); }
  };

  return (
    <Card className="grid gap-3 p-4 md:grid-cols-[168px_minmax(0,1fr)]">
      <a href={cur ? `https://www.youtube.com/watch?v=${cur}` : undefined} target="_blank" rel="noreferrer" className="relative block aspect-video overflow-hidden rounded-lg bg-canvas">
        {cur && <img src={`https://i.ytimg.com/vi/${cur}/mqdefault.jpg`} alt="" loading="lazy" className="size-full object-cover" />}
      </a>
      <div className="grid min-w-0 gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[12px] text-ink-2">{id}</span>
          <b className="min-w-0">{title}</b>
          <span className="text-[12.5px] text-ink-2">· {skill}</span>
          {row ? <Badge>{t("lcva_custom")}</Badge> : <Badge variant="outline">{t("lcva_default")}</Badge>}
        </div>
        <p className="truncate text-[12.5px] text-ink-2">
          {row ? (row.title || row.youtube_id) : def ? `${def.title} · ${def.ch}` : t("lcva_none")}
          {cur && <a className="ml-1.5 inline-flex items-center gap-0.5 text-green-ink underline" href={`https://www.youtube.com/watch?v=${cur}`} target="_blank" rel="noreferrer">{t("lcva_open")}<ExternalLink className="size-3" /></a>}
        </p>
        {edit && (
          <div className="grid gap-2 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto]">
            <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder={t("lcva_url_ph")} aria-label={t("lcva_url")} aria-invalid={bad} />
            <Input value={name} onChange={(e) => setName(e.target.value)} maxLength={200} placeholder={t("lcva_name_ph")} aria-label={t("lcva_name")} />
            <div className="flex gap-2">
              <Button disabled={busy || !parsed} onClick={() => save()}>{busy ? <Loader2 className="animate-spin" /> : <Save />}{t("lcva_save")}</Button>
              {row && <Button variant="outline" disabled={busy} onClick={() => save(true)} title={t("lcva_reset")}><RotateCcw /><span className="sr-only">{t("lcva_reset")}</span></Button>}
            </div>
          </div>
        )}
        {bad && <p className="text-[12.5px] text-err">{t("lcva_bad")}</p>}
      </div>
    </Card>
  );
}
