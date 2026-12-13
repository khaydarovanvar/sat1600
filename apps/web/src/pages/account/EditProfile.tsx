/* W-S43 Edit profile. Collects only what learning needs; email changes need verification. */
import { useRef, useState } from "react";
import { useBlocker, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Camera, CheckCircle2, Clock, Eye, Info, MapPin, GraduationCap, Target, Trash2 } from "lucide-react";
import { okEmail, okNick, type Lang } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { kv, useEngine } from "@/lib/store";
import { LANGS, setLang } from "@/lib/i18n";
import { Note, PageHeader } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { nickOf, privacy } from "@/pages/app/Profile";
import { Avatar } from "@/components/account";
import { cn } from "@/lib/utils";

const GRADES = ["9", "10", "11", "12", "gap", "other"];
const REGIONS = ["uz", "kz", "kg", "tj", "tm", "ru", "az", "other"];
const NONE = "_none";

/** Shrinks an uploaded picture to 256 px so it fits in local storage. */
function toAvatar(file: File): Promise<string> {
  return new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const s = 256, c = document.createElement("canvas"); c.width = c.height = s;
      const k = Math.max(s / img.width, s / img.height), w = img.width * k, h = img.height * k;
      c.getContext("2d")!.drawImage(img, (s - w) / 2, (s - h) / 2, w, h);
      URL.revokeObjectURL(url); res(c.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error("img")); };
    img.src = url;
  });
}


export default function EditProfile() {
  const { t, lang } = useT();
  useTitle(t("ep_t"));
  const E = useEngine();
  const nav = useNavigate();
  const u = E.user(), st = E.setup();
  const init = { name: u.name || "", nick: u.nick || nickOf(u.name || "", u.nick), grade: u.grade || NONE, region: u.region || NONE, avatar: u.avatar || "", ui: lang, ct: (st.contentLang as Lang) || lang };
  const [f, setF] = useState(init), [err, setErr] = useState<Record<string, string>>({});
  const [mail, setMail] = useState(false), [newMail, setNewMail] = useState(""), [mailErr, setMailErr] = useState("");
  const [saved, setSaved] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const dirty = !saved && JSON.stringify(f) !== JSON.stringify(init);
  const blocker = useBlocker(({ currentLocation, nextLocation }) => dirty && currentLocation.pathname !== nextLocation.pathname);
  const set = (p: Partial<typeof f>) => { setF({ ...f, ...p }); setSaved(false); };

  const pick = async (file?: File) => {
    if (!file) return;
    if (!/^image\/(png|jpe?g|webp)$/.test(file.type)) { toast.error(t("ep_av_type")); return; }
    if (file.size > 5 * 1048576) { toast.error(t("ep_av_size")); return; }
    try { set({ avatar: await toAvatar(file) }); } catch { toast.error(t("ep_av_type")); }
  };
  const save = () => {
    const e: Record<string, string> = {};
    if (f.name.trim().length < 2 || f.name.trim().length > 40) e.name = t("ep_e_name");
    if (!okNick(f.nick)) e.nick = t("ep_e_nick");
    setErr(e);
    if (Object.keys(e).length) { document.getElementById(Object.keys(e)[0])?.focus(); return; }
    E.set("user", { ...E.user(), name: f.name.trim(), nick: f.nick, grade: f.grade === NONE ? undefined : f.grade, region: f.region === NONE ? undefined : f.region, avatar: f.avatar || undefined });
    E.setup({ contentLang: f.ct });
    if (f.ui !== lang) setLang(f.ui);
    setSaved(true);
    toast.success(t("ep_saved"));
    setTimeout(() => nav("/profile"), 0);
  };
  const reqEmail = () => {
    if (!okEmail(newMail)) { setMailErr(t("ep_e_mail")); return; }
    E.set("user", { ...E.user(), pendingEmail: newMail.trim() }); kv.set("emailAt", Date.now());
    setMail(false); toast.success(t("ep_mail_sent"));
  };
  const p = privacy(), shown = f.nick || "learner";
  const fld = (id: string, label: string, el: JSX.Element, help?: string) => (
    <div className="grid content-start gap-1.5">
      <Label htmlFor={id}>{label}</Label>{el}
      {err[id] ? <p id={id + "-e"} className="text-xs text-err" role="alert">{err[id]}</p> : help && <p className="text-xs text-ink-2">{help}</p>}
    </div>
  );

  return (
    <>
      <PageHeader title={t("ep_t")} sub={t("ep_s")}>
        {dirty && <Badge variant="warn" className="self-start"><Clock />{t("ep_unsaved")}</Badge>}
      </PageHeader>
      <div className="grid min-w-0 items-start gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
        <Card className="grid gap-6 p-6 md:grid-cols-[180px_minmax(0,1fr)] max-sm:p-4">
          <div className="flex flex-col items-center gap-3">
            <h2 className="self-start font-bold md:self-center">{t("ep_photo")}</h2>
            <div className="relative">
              <Avatar name={f.name || "S"} src={f.avatar} size={112} />
              <button type="button" onClick={() => fileRef.current?.click()} aria-label={t("ep_change_av")} className="absolute bottom-0 right-0 grid size-9 place-items-center rounded-full border-2 border-white bg-green text-white"><Camera className="size-4" /></button>
            </div>
            <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" tabIndex={-1} onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }} />
            <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()}><Camera />{t("ep_change_av")}</Button>
            {f.avatar && <Button variant="ghost" size="sm" className="text-err" onClick={() => set({ avatar: "" })}><Trash2 />{t("ep_rm_av")}</Button>}
            <p className="text-center text-xs text-ink-2">{t("ep_av_help")}</p>
          </div>
          <div className="grid min-w-0 gap-4 sm:grid-cols-2">
            {fld("name", t("ep_name") + " *", <Input id="name" value={f.name} maxLength={40} autoComplete="name" aria-invalid={!!err.name} aria-describedby={err.name ? "name-e" : undefined} onChange={(e) => set({ name: e.target.value })} />)}
            {fld("nick", t("ep_nick"), <Input id="nick" value={f.nick} maxLength={20} autoComplete="off" aria-invalid={!!err.nick} aria-describedby={err.nick ? "nick-e" : undefined} onChange={(e) => set({ nick: e.target.value })} />, t("ep_nick_help"))}
            <div className="grid gap-1.5 sm:col-span-2">
              <Label htmlFor="email" className="flex items-center gap-2">{t("ep_email")}
                {u.email ? <Badge variant="warn">{t("ep_unverified")}</Badge> : null}</Label>
              <div className="flex flex-wrap gap-2">
                <Input id="email" value={u.email || ""} placeholder={t("ep_no_email")} readOnly className="min-w-0 flex-1 bg-canvas" />
                <Button variant="outline" onClick={() => { setNewMail(""); setMailErr(""); setMail(true); }}>{t(u.email ? "ep_change_mail" : "ep_add_mail")}</Button>
              </div>
              {u.pendingEmail ? <p className="text-xs text-warn-ink">{t("ep_pending", { e: u.pendingEmail })}</p> : <p className="text-xs text-ink-2">{t("ep_mail_help")}</p>}
            </div>
            {fld("grade", t("ep_grade"), (
              <Select value={f.grade} onValueChange={(v) => set({ grade: v })}><SelectTrigger id="grade"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value={NONE}>{t("ep_not_set")}</SelectItem>{GRADES.map((g) => <SelectItem key={g} value={g}>{t("ep_g_" + g)}</SelectItem>)}</SelectContent></Select>))}
            {fld("region", t("ep_region"), (
              <Select value={f.region} onValueChange={(v) => set({ region: v })}><SelectTrigger id="region"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value={NONE}>{t("ep_not_set")}</SelectItem>{REGIONS.map((r) => <SelectItem key={r} value={r}>{t("ep_r_" + r)}</SelectItem>)}</SelectContent></Select>))}
            {fld("ui", t("ui_lang"), (
              <Select value={f.ui} onValueChange={(v) => set({ ui: v as Lang })}><SelectTrigger id="ui"><SelectValue /></SelectTrigger>
                <SelectContent>{LANGS.map((l) => <SelectItem key={l.code} value={l.code}>{l.name}</SelectItem>)}</SelectContent></Select>))}
            {fld("ct", t("ep_ct_lang"), (
              <Select value={f.ct} onValueChange={(v) => set({ ct: v as Lang })}><SelectTrigger id="ct"><SelectValue /></SelectTrigger>
                <SelectContent>{LANGS.map((l) => <SelectItem key={l.code} value={l.code}>{l.name}</SelectItem>)}</SelectContent></Select>), t("ep_ct_help"))}
            <Note tone="warn" className="sm:col-span-2">{t("ep_privacy")}</Note>
          </div>
        </Card>
        <Card className="p-5">
          <h2 className="flex items-center gap-2 font-bold"><Eye className="size-[18px] text-green-ink" />{t("ep_preview")}</h2>
          <div className="mt-4 flex flex-col items-center text-center">
            <Avatar name={f.name || "S"} src={f.avatar} size={88} />
            <p className="mt-3 font-display text-xl font-extrabold">@{shown}</p>
            <p className="text-sm text-ink-2">{t("ep_student")}</p>
          </div>
          {p.show ? (
            <ul className="mt-4 grid gap-2.5 border-t border-line pt-4 text-sm [&_svg]:size-[18px] [&_svg]:text-green-ink [&_li]:flex [&_li]:items-center [&_li]:gap-2.5">
              {p.prog && st.target && <li><Target />{t("ep_pv_target", { n: st.target })}</li>}
              {f.grade !== NONE && <li><GraduationCap />{t("ep_pv_grade", { g: t("ep_g_" + f.grade) })}</li>}
              {f.region !== NONE && <li><MapPin />{t("ep_pv_region", { r: t("ep_r_" + f.region) })}</li>}
            </ul>
          ) : <p className="mt-4 border-t border-line pt-4 text-sm text-ink-2">{t("ep_pv_hidden")}</p>}
          <p className="mt-4 flex gap-2 text-xs text-ink-2"><Info className="mt-0.5 size-3.5 shrink-0" />{t("ep_pv_note")}</p>
        </Card>
      </div>
      <div className="flex flex-wrap justify-end gap-3">
        <Button variant="outline" size="lg" onClick={() => { setSaved(true); setTimeout(() => nav("/profile"), 0); }}>{t("cancel")}</Button>
        <Button size="lg" onClick={save} disabled={!dirty}><CheckCircle2 />{t("ep_save")}</Button>
      </div>

      <Dialog open={mail} onOpenChange={setMail}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t(u.email ? "ep_change_mail" : "ep_add_mail")}</DialogTitle><DialogDescription>{t("ep_mail_d")}</DialogDescription></DialogHeader>
          <div className="grid gap-1.5">
            <Label htmlFor="nmail">{t("ep_new_mail")}</Label>
            <Input id="nmail" type="email" autoComplete="email" value={newMail} onChange={(e) => { setNewMail(e.target.value); setMailErr(""); }} aria-invalid={!!mailErr} />
            {mailErr && <p className="text-xs text-err" role="alert">{mailErr}</p>}
          </div>
          <Note>{t("ep_mail_note")}</Note>
          <DialogFooter><Button variant="outline" onClick={() => setMail(false)}>{t("cancel")}</Button><Button onClick={reqEmail}>{t("ep_verify")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={blocker.state === "blocked"} onOpenChange={(o) => !o && blocker.reset?.()}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("ep_leave_t")}</DialogTitle><DialogDescription>{t("ep_leave_d")}</DialogDescription></DialogHeader>
          <DialogFooter><Button variant="outline" onClick={() => blocker.reset?.()}>{t("ep_stay")}</Button><Button variant="destructive" onClick={() => blocker.proceed?.()}>{t("ep_discard")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
