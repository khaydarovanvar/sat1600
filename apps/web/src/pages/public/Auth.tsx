import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, BarChart3, BookOpen, Check, CheckCircle2, Eye, EyeOff, Info, Lock, Mail, ShieldCheck, Target, User, X } from "lucide-react";
import { okEmail, pwRules, type Lang } from "@sat1600/shared";
import { cn } from "@/lib/utils";
import { useT, useTitle } from "@/lib/hooks";
import { currentLang, setLang, LANGS } from "@/lib/i18n";
import { engine } from "@/lib/store";
import { accountReady, appBase, authErr, cloudOn, loadRole, preloadTelegram, sb, setRemember, signInWithTelegram, takeAuthError, telegramOn, useCloud } from "@/lib/cloud";
import { NoAdminAccess } from "@/components/AdminGate";
import { IconBox, LanguageMenu, Logo, Mascot } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioCard } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

function Stepper({ step }: { step: 1 | 2 | 3 }) {
  const { t } = useT();
  return (
    <ol aria-label="Sign-up progress" className="flex flex-wrap items-center gap-2 text-sm font-semibold">
      {["st_lang", "st_acc", "st_prof"].map((k, i) => (
        <li key={k} aria-current={i + 1 === step ? "step" : undefined} className={cn("flex items-center gap-2", i + 1 === step ? "text-deep-ink" : "text-ink-2")}>
          <span className={cn("grid size-7 place-items-center rounded-full border-[1.5px] text-xs", i + 1 < step ? "border-green bg-green text-white" : i + 1 === step ? "border-green text-green-ink" : "border-line-2")}>
            {i + 1 < step ? <Check className="size-3.5" /> : i + 1}
          </span>{t(k)}{i < 2 && <span className="mx-1 h-px w-6 bg-line-2" aria-hidden />}
        </li>
      ))}
    </ol>
  );
}

/** W-S02 Language selection */
export function LanguagePage() {
  const { t, lang } = useT();
  useTitle(t("lang_t"));
  const nav = useNavigate();
  const [ct, setCt] = useState<Lang>(engine.setup().contentLang || lang);
  const desc: Record<Lang, string> = {
    en: "Use the platform in English.", ru: "Использовать платформу на русском языке.", uz: "Platformadan oʻzbek tilida foydalaning (lotin alifbosida).",
  };
  const pick = (l: Lang) => { setLang(l); setCt(l); };
  return (
    <main className="grid min-h-dvh place-items-center bg-gradient-to-b from-mint to-canvas p-4">
      <div className="w-full max-w-[720px] rounded-[24px] border border-line bg-surface p-8 shadow-lift max-sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-4"><Logo /><Stepper step={1} /></div>
        <h1 className="mt-7 text-3xl font-extrabold">{t("lang_t")}</h1>
        <p className="mt-1 text-ink-2">{t("lang_s1")}<br />{t("lang_s2")}</p>
        <fieldset className="mt-6">
          <legend className="sr-only">{t("ui_lang")}</legend>
          <RadioGroup value={lang} onValueChange={(v) => pick(v as Lang)} className="grid-cols-3 max-md:grid-cols-1">
            {LANGS.map((l, i) => (
              <RadioCard key={l.code} value={l.code} lang={l.code === "uz" ? "uz-Latn" : l.code} className="relative flex-col items-start gap-1.5 p-4">
                <span className={cn("rounded-md px-2 py-0.5 text-xs font-extrabold text-white", ["bg-green", "bg-[#2F6FDB]", "bg-purple"][i])}>{l.short}</span>
                <b className="text-[17px]">{l.code === "uz" ? "Oʻzbekcha (Lotin)" : l.name}</b>
                <span className="text-sm text-ink-2">{desc[l.code]}</span>
                {lang === l.code && <span className="absolute right-3 top-3 grid size-6 place-items-center rounded-full bg-green text-white"><Check className="size-3.5" /></span>}
              </RadioCard>
            ))}
          </RadioGroup>
        </fieldset>
        <div className="mt-6 grid gap-3 rounded-2xl border border-line bg-canvas p-4 sm:grid-cols-2">
          {([["ui_lang", "ui_lang_i", lang, (v: Lang) => pick(v)], ["ct_lang", "ct_lang_i", ct, (v: Lang) => setCt(v)]] as const).map(([k, tip, val, on]) => (
            <div key={k}>
              <div className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold">{t(k)}
                <Tooltip><TooltipTrigger type="button" className="text-ink-2" aria-label={t(tip)}><Info className="size-4" /></TooltipTrigger><TooltipContent>{t(tip)}</TooltipContent></Tooltip>
              </div>
              <Select value={val} onValueChange={(v) => on(v as Lang)}>
                <SelectTrigger aria-label={t(k)}><SelectValue /></SelectTrigger>
                <SelectContent>{LANGS.map((l) => <SelectItem key={l.code} value={l.code}>{l.name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          ))}
        </div>
        <div className="mt-5 flex items-center gap-3 rounded-2xl bg-mint p-3 text-sm"><Mascot name="wave" w={96} h={123} className="h-16 w-auto" /><p>{t("lang_tip")}</p></div>
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
          <Button asChild variant="outline"><Link to="/"><ArrowLeft />{t("back")}</Link></Button>
          <small className="text-ink-2 max-sm:hidden">{t("step_1_3")}</small>
          <Button onClick={() => { engine.setup({ contentLang: ct, uiLang: lang }); nav("/register"); }}>{t("cont")}<ArrowRight /></Button>
        </div>
      </div>
    </main>
  );
}

function AuthFrame({ side, mascot, children }: { side: ReactNode; mascot: string; children: ReactNode }) {
  return (
    <main className="grid min-h-dvh place-items-center bg-gradient-to-b from-mint to-canvas p-4 max-sm:p-0">
      <div className="grid w-full max-w-[1040px] overflow-hidden rounded-[24px] border border-line bg-surface shadow-lift md:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] max-sm:rounded-none max-sm:border-0">
        <aside className="relative flex flex-col gap-4 overflow-hidden bg-deep p-8 text-white max-md:hidden">
          <Logo className="text-white [&_span]:text-white" />
          {side}
          <Mascot name={mascot} className="mt-auto h-[250px] w-auto self-center" />
        </aside>
        <section className="p-8 max-sm:p-5">
          <div className="flex items-center justify-between md:justify-end"><Logo className="md:hidden" /><div className="flex items-center gap-1"><ThemeToggle /><LanguageMenu /></div></div>
          {children}
        </section>
      </div>
    </main>
  );
}

function Field({ id, label, icon, error, children }: { id: string; label: string; icon: ReactNode; error?: string; children: ReactNode }) {
  return (
    <div className="mt-4">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative mt-1.5 [&>svg]:pointer-events-none [&>svg]:absolute [&>svg]:left-3.5 [&>svg]:top-1/2 [&>svg]:size-[18px] [&>svg]:-translate-y-1/2 [&>svg]:text-ink-2 [&_input]:pl-10">{icon}{children}</div>
      {error && <p id={`${id}-e`} role="alert" className="mt-1.5 text-sm text-err">{error}</p>}
    </div>
  );
}

function Password({ id, value, onChange, placeholder, err, auto }: { id: string; value: string; onChange: (v: string) => void; placeholder: string; err?: boolean; auto: string }) {
  const { t } = useT();
  const [show, setShow] = useState(false);
  return (
    <>
      <Input id={id} type={show ? "text" : "password"} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} autoComplete={auto}
        aria-invalid={err || undefined} aria-describedby={err ? `${id}-e` : undefined} className="pr-12" />
      <button type="button" onClick={() => setShow(!show)} aria-label={t(show ? "hide_pw" : "show_pw")} aria-pressed={show}
        className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-ink-2 hover:bg-mint">{show ? <EyeOff className="size-[18px]" /> : <Eye className="size-[18px]" />}</button>
    </>
  );
}

/** Google and Telegram. admin: comes back to the admin area instead of the student app. */
function Sso({ admin, onDone }: { admin?: boolean; onDone?: () => void }) {
  const { t, lang } = useT();
  const nav = useNavigate();
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState<"" | "google" | "telegram">("");
  useEffect(() => { void preloadTelegram()?.catch(() => undefined); }, []);
  const google = async () => {
    if (!sb) { setNote(t("sso_soon")); return; }
    setBusy("google"); setNote("");
    setRemember(true); // Google and Telegram always keep you signed in until you sign out
    const { error } = await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: appBase() + (admin ? "?auth=admin" : "?auth=1") } });
    if (error) { setBusy(""); setNote(t(authErr(error))); }
  };
  const telegram = async () => {
    if (!telegramOn) { setNote(t("tg_soon")); return; }
    setBusy("telegram"); setNote("");
    try {
      setRemember(true);
      if (await signInWithTelegram(lang)) { await accountReady(); if (onDone) onDone(); else nav(engine.setup().target ? "/dashboard" : "/onboarding/target"); }
    } catch (e) { setNote(t(authErr(e))); }
    setBusy("");
  };
  const G = <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden><path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-1.9 3.3-4.8 3.3-8z" /><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23z" /><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8z" /><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4z" /></svg>;
  const TG = <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden><circle cx="12" cy="12" r="12" fill="#2AABEE" /><path fill="#fff" d="M5.4 11.8l11.6-4.5c.5-.2 1 .1.8.9l-2 9.3c-.1.6-.5.8-1 .5l-3-2.2-1.4 1.4c-.2.2-.3.3-.6.3l.2-3.1 5.6-5c.2-.2 0-.3-.4-.1l-6.9 4.3-3-.9c-.6-.2-.6-.6.1-.9z" /></svg>;
  return (
    <>
      <div className="my-5 flex items-center gap-3 text-xs text-ink-2 before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">{t("or")}</div>
      <div className="grid gap-2.5 sm:grid-cols-2">
        <Button type="button" variant="outline" disabled={!!busy} onClick={() => void google()}>{G}{busy === "google" ? t("busy") : t("google")}</Button>
        <Button type="button" variant="outline" disabled={!!busy} onClick={() => void telegram()}>{TG}{busy === "telegram" ? t("busy") : t("telegram")}</Button>
      </div>
      {note && <p role="status" className="mt-3 flex gap-2 rounded-xl bg-mint p-3 text-sm"><Info className="mt-0.5 size-4 shrink-0 text-green-ink" />{note}</p>}
    </>
  );
}

function FormError({ text }: { text: string }) {
  return text ? <p role="alert" className="mt-4 rounded-xl border border-err/30 bg-err/5 p-3 text-sm text-err">{text}</p> : null;
}

function PreviewNotice({ text, to, label }: { text: string; to?: string; label?: string }) {
  return (
    <div role="status" className="mt-4 flex gap-2.5 rounded-xl border border-mint-2 bg-mint p-3.5 text-sm">
      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-ink" />
      <div>{text}{to && <><br /><Link to={to} className="mt-1.5 inline-block font-semibold">{label} →</Link></>}</div>
    </div>
  );
}

/** W-S03 Registration */
export function Register() {
  const { t } = useT();
  useTitle(t("reg_t"));
  const [f, setF] = useState({ name: "", email: "", pw: "", terms: false });
  const [err, setErr] = useState<Record<string, string>>({});
  const [ok, setOk] = useState(false);
  const [sent, setSent] = useState("");
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState("");
  const nav = useNavigate();
  const rules = pwRules(f.pw);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const x: Record<string, string> = {};
    if (!f.name.trim()) x.name = t("e_name");
    if (!okEmail(f.email)) x.email = t("e_email");
    if (!rules.every(Boolean)) x.pw = f.pw ? t("e_pw") : t("e_pw0");
    if (!f.terms) x.terms = t("e_terms");
    setErr(x);
    if (Object.keys(x).length) { document.getElementById(Object.keys(x)[0])?.focus(); return; }
    engine.set("user", { ...engine.user(), name: f.name.trim(), email: f.email.trim() });
    if (!sb) { setOk(true); return; }
    setBusy(true); setFail(""); setSent("");
    const { data, error } = await sb.auth.signUp({ email: f.email.trim(), password: f.pw, options: { data: { full_name: f.name.trim(), lang: currentLang() }, emailRedirectTo: appBase() + "?auth=1" } });
    setBusy(false);
    if (error) { setFail(t(authErr(error))); return; }
    if (data.session) nav("/onboarding/target");
    else setSent(f.email.trim());
  };
  return (
    <AuthFrame mascot="pencil" side={<>
      <h1 className="text-[28px] font-extrabold leading-tight text-white">{t("reg_side")}</h1>
      <ul className="grid gap-3">
        {([["b1", "b1d", <BookOpen key="1" />], ["b2", "b2d", <Target key="2" />], ["b3", "b3d", <BarChart3 key="3" />]] as const).map(([k, d, ic]) => (
          <li key={k} className="flex gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10 text-[#8FE0B0] [&_svg]:size-[18px]">{ic}</span><div><b className="block">{t(k)}</b><span className="text-sm text-[#BDE3CB]">{t(d)}</span></div></li>
        ))}
      </ul></>}>
      <form noValidate onSubmit={(e) => void submit(e)} className="mt-4">
        <h2 className="text-[28px] font-extrabold">{t("reg_t")}</h2>
        <p className="text-ink-2">{t("reg_s")}</p>
        <Field id="name" label={t("name")} icon={<User />} error={err.name}>
          <Input id="name" autoComplete="name" placeholder={t("name_ph")} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} aria-invalid={!!err.name || undefined} aria-describedby={err.name ? "name-e" : undefined} />
        </Field>
        <Field id="email" label={t("email")} icon={<Mail />} error={err.email}>
          <Input id="email" type="email" autoComplete="email" placeholder={t("email_ph")} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} aria-invalid={!!err.email || undefined} aria-describedby={err.email ? "email-e" : undefined} />
        </Field>
        <Field id="pw" label={t("pw")} icon={<Lock />} error={err.pw}>
          <Password id="pw" value={f.pw} onChange={(v) => setF({ ...f, pw: v })} placeholder={t("pw_new_ph")} err={!!err.pw} auto="new-password" />
        </Field>
        <ul className="mt-2 grid gap-1 text-sm" aria-live="polite">
          {["r1", "r2", "r3"].map((k, i) => (
            <li key={k} className={cn("flex items-center gap-2", rules[i] ? "text-green-ink" : "text-ink-2")}>
              {rules[i] ? <Check className="size-4" /> : <X className="size-4" />}{t(k)}<span className="sr-only">{rules[i] ? "✓" : ""}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-start gap-2.5 text-sm">
          <Checkbox id="terms" checked={f.terms} onCheckedChange={(v) => setF({ ...f, terms: v === true })} aria-describedby={err.terms ? "terms-e" : undefined} className="mt-0.5" />
          <label htmlFor="terms" dangerouslySetInnerHTML={{ __html: t("agree") }} />
        </div>
        {err.terms && <p id="terms-e" role="alert" className="mt-1.5 text-sm text-err">{err.terms}</p>}
        <Button type="submit" size="lg" className="mt-5 w-full" disabled={busy}>{busy ? t("busy") : t("create")}</Button>
        <FormError text={fail} />
        {sent && <PreviewNotice text={t("reg_cfm", { e: sent })} />}
        {ok && <PreviewNotice text={t("reg_ok")} to="/onboarding/target" label={t("cont_setup")} />}
        <Sso />
        <p className="mt-5 text-center text-sm text-ink-2">{t("have")} <Link to="/login" className="font-semibold">{t("signin")}</Link></p>
      </form>
    </AuthFrame>
  );
}

/** W-S04 Login */
export function Login() {
  const { t } = useT();
  useTitle(t("login_t"));
  const [f, setF] = useState({ email: "", pw: "", rem: true });
  const [err, setErr] = useState<Record<string, string>>({});
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState("");
  const nav = useNavigate();
  useEffect(() => { if (takeAuthError()) setFail(t("ae_oauth")); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const x: Record<string, string> = {};
    if (!okEmail(f.email)) x.email = t("e_email");
    if (!f.pw) x.pw = t("e_pw0");
    setErr(x);
    if (Object.keys(x).length) { document.getElementById(Object.keys(x)[0])?.focus(); return; }
    if (!sb) { setOk(true); return; }
    setBusy(true); setFail(""); setRemember(f.rem);
    const { error } = await sb.auth.signInWithPassword({ email: f.email.trim(), password: f.pw });
    setBusy(false);
    if (error) { setFail(t(authErr(error))); return; }
    await accountReady();
    nav(engine.setup().target ? "/dashboard" : "/onboarding/target");
  };
  return (
    <AuthFrame mascot="thumbs" side={<>
      <h1 className="text-[28px] font-extrabold leading-tight text-white">{t("login_side")}</h1>
      <p className="text-[#BDE3CB]">{t("login_side_s")}</p>
      <div className="flex gap-3 rounded-2xl bg-white/10 p-3.5"><ShieldCheck className="size-5 shrink-0 text-[#8FE0B0]" /><div><b className="block">{t("secure")}</b><span className="text-sm text-[#BDE3CB]">{t("secure_d")}</span></div></div></>}>
      <form noValidate onSubmit={(e) => void submit(e)} className="mt-4">
        <h2 className="text-[28px] font-extrabold">{t("login_t")}</h2>
        <p className="text-ink-2">{t("login_s")}</p>
        <Field id="email" label={t("email")} icon={<Mail />} error={err.email}>
          <Input id="email" type="email" autoComplete="email" placeholder={t("email_ph")} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} aria-invalid={!!err.email || undefined} aria-describedby={err.email ? "email-e" : undefined} />
        </Field>
        <Field id="pw" label={t("pw")} icon={<Lock />} error={err.pw}>
          <Password id="pw" value={f.pw} onChange={(v) => setF({ ...f, pw: v })} placeholder={t("pw_ph")} err={!!err.pw} auto="current-password" />
        </Field>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm">
          <label className="flex items-center gap-2"><Checkbox checked={f.rem} onCheckedChange={(v) => setF({ ...f, rem: v === true })} />{t("remember")}</label>
          <Link to="/forgot" className="font-semibold">{t("forgot")}</Link>
        </div>
        <Button type="submit" size="lg" className="mt-5 w-full" disabled={busy}>{busy ? t("busy") : t("signin")}</Button>
        <FormError text={fail} />
        {ok && <PreviewNotice text={t("login_ok")} to="/dashboard" label={t("to_dash")} />}
        <Sso />
        <p className="mt-5 text-center text-sm text-ink-2">{t("new_q")} <Link to="/language" className="font-semibold">{t("create_link")}</Link></p>
      </form>
    </AuthFrame>
  );
}

/** W-S05 Password recovery */
export function Forgot() {
  const { t } = useT();
  useTitle(t("fp_t"));
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState("");
  const send = async (e: FormEvent) => {
    e.preventDefault();
    if (!okEmail(email)) { setErr(t("e_email")); setOk(false); document.getElementById("email")?.focus(); return; }
    setErr(""); setFail("");
    if (sb) {
      setBusy(true);
      const { error } = await sb.auth.resetPasswordForEmail(email.trim(), { redirectTo: appBase() + "?auth=recovery" });
      setBusy(false);
      if (error) { setFail(t(authErr(error))); return; }
    }
    setOk(true);
  };
  return (
    <AuthFrame mascot="glasses" side={<><h1 className="text-[28px] font-extrabold leading-tight text-white">{t("fp_side")}</h1><p className="text-[#BDE3CB]">{t("fp_side_s")}</p></>}>
      <form noValidate className="mt-4" onSubmit={(e) => void send(e)}>
        <IconBox size="lg" className="mb-4"><Mail /></IconBox>
        <h2 className="text-[28px] font-extrabold">{t("fp_t")}</h2>
        <p className="text-ink-2">{t("fp_s")}</p>
        <Field id="email" label={t("email")} icon={<Mail />} error={err}>
          <Input id="email" type="email" autoComplete="email" placeholder={t("email_ph")} value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!err || undefined} aria-describedby={err ? "email-e" : undefined} />
        </Field>
        <Button type="submit" size="lg" className="mt-5 w-full" disabled={busy}>{busy ? t("busy") : t("send")}</Button>
        <FormError text={fail} />
        {ok && <PreviewNotice text={sb ? t("fp_ok") : `${t("fp_ok")} ${t("fp_prev")}`} />}
        <p className="mt-5 text-center text-sm"><Link to="/login" className="font-semibold"><span aria-hidden>← </span>{t("back_login")}</Link></p>
      </form>
    </AuthFrame>
  );
}

/** New password after following the email link (Supabase recovery session). */
export function ResetPassword() {
  const { t } = useT();
  useTitle(t("npw_t"));
  const { ready, session } = useCloud();
  const nav = useNavigate();
  const [pw, setPw] = useState(""), [pw2, setPw2] = useState("");
  const [err, setErr] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState("");
  const rules = pwRules(pw);
  const save = async (e: FormEvent) => {
    e.preventDefault();
    const x: Record<string, string> = {};
    if (!rules.every(Boolean)) x.npw = pw ? t("e_pw") : t("e_pw0");
    else if (pw !== pw2) x.npw2 = t("npw_mismatch");
    setErr(x);
    if (Object.keys(x).length) { document.getElementById(Object.keys(x)[0])?.focus(); return; }
    if (!sb) return;
    setBusy(true); setFail("");
    const { error } = await sb.auth.updateUser({ password: pw });
    setBusy(false);
    if (error) { setFail(t(authErr(error))); return; }
    nav(engine.setup().target ? "/dashboard" : "/onboarding/target");
  };
  const expired = !sb || (ready && !session);
  return (
    <AuthFrame mascot="glasses" side={<><h1 className="text-[28px] font-extrabold leading-tight text-white">{t("fp_side")}</h1><p className="text-[#BDE3CB]">{t("fp_side_s")}</p></>}>
      <form noValidate className="mt-4" onSubmit={(e) => void save(e)}>
        <IconBox size="lg" className="mb-4"><Lock /></IconBox>
        <h2 className="text-[28px] font-extrabold">{t("npw_t")}</h2>
        {expired ? (
          <>
            <p role="alert" className="mt-2 text-ink-2">{t("npw_expired")}</p>
            <Button asChild size="lg" className="mt-5 w-full"><Link to="/forgot">{t("npw_again")}</Link></Button>
          </>
        ) : (
          <>
            <p className="text-ink-2">{t("npw_s")}</p>
            <Field id="npw" label={t("npw_new")} icon={<Lock />} error={err.npw}>
              <Password id="npw" value={pw} onChange={setPw} placeholder={t("pw_new_ph")} err={!!err.npw} auto="new-password" />
            </Field>
            <ul className="mt-2 grid gap-1 text-sm" aria-live="polite">
              {["r1", "r2", "r3"].map((k, i) => (
                <li key={k} className={cn("flex items-center gap-2", rules[i] ? "text-green-ink" : "text-ink-2")}>{rules[i] ? <Check className="size-4" /> : <X className="size-4" />}{t(k)}</li>
              ))}
            </ul>
            <Field id="npw2" label={t("npw_conf")} icon={<Lock />} error={err.npw2}>
              <Password id="npw2" value={pw2} onChange={setPw2} placeholder={t("npw_conf_ph")} err={!!err.npw2} auto="new-password" />
            </Field>
            <Button type="submit" size="lg" className="mt-5 w-full" disabled={busy || !ready}>{busy ? t("busy") : t("npw_save")}</Button>
            <FormError text={fail} />
          </>
        )}
        <p className="mt-5 text-center text-sm"><Link to="/login" className="font-semibold"><span aria-hidden>← </span>{t("back_login")}</Link></p>
      </form>
    </AuthFrame>
  );
}

/** Admin sign-in. Access is decided by the account's role in the database, not by this page. */
export function AdminLogin() {
  const { t } = useT();
  useTitle(t("adl_title"));
  const c = useCloud();
  const loc = useLocation();
  const from = (loc.state as { from?: string } | null)?.from || "/admin";
  const [f, setF] = useState({ email: "", pw: "", rem: true });
  const [err, setErr] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false), [fail, setFail] = useState("");
  useEffect(() => { if (takeAuthError()) setFail(t("ae_oauth")); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (!cloudOn) return <Navigate to="/admin" replace />;
  if (c.session && c.roleReady && c.role) return <Navigate to={from} replace />;
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const x: Record<string, string> = {};
    if (!okEmail(f.email)) x.email = t("e_email");
    if (!f.pw) x.pw = t("e_pw0");
    setErr(x);
    if (Object.keys(x).length) { document.getElementById(Object.keys(x)[0])?.focus(); return; }
    if (!sb) return;
    setBusy(true); setFail(""); setRemember(f.rem);
    const { error } = await sb.auth.signInWithPassword({ email: f.email.trim(), password: f.pw });
    if (error) { setBusy(false); setFail(t(authErr(error))); return; }
    await accountReady(); await loadRole();
    setBusy(false);
  };
  return (
    <AuthFrame mascot="gradcap" side={<>
      <span className="w-fit rounded-md bg-white/15 px-2 py-0.5 text-xs font-bold uppercase tracking-wide">{t("adm_admin")}</span>
      <h1 className="text-[28px] font-extrabold leading-tight text-white">{t("adl_side")}</h1>
      <p className="text-[#BDE3CB]">{t("adl_side_s")}</p>
      <div className="flex gap-3 rounded-2xl bg-white/10 p-3.5"><ShieldCheck className="size-5 shrink-0 text-[#8FE0B0]" /><div><b className="block">{t("adl_secure")}</b><span className="text-sm text-[#BDE3CB]">{t("adl_secure_d")}</span></div></div></>}>
      {c.session && (!c.roleReady
        ? <p role="status" className="mt-8 text-ink-2">{t("adm_checking")}</p>
        : <div className="mt-6"><NoAdminAccess compact /></div>)}
      {!c.session && <form onSubmit={submit} noValidate className="mt-4">
        <h2 className="text-[28px] font-extrabold">{t("adl_title")}</h2>
        <p className="text-ink-2">{t("adl_sub")}</p>
        <Field id="email" label={t("email")} icon={<Mail />} error={err.email}>
          <Input id="email" type="email" autoComplete="email" placeholder={t("email_ph")} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} aria-invalid={!!err.email || undefined} aria-describedby={err.email ? "email-e" : undefined} />
        </Field>
        <Field id="pw" label={t("pw")} icon={<Lock />} error={err.pw}>
          <Password id="pw" value={f.pw} onChange={(v) => setF({ ...f, pw: v })} placeholder={t("pw_ph")} err={!!err.pw} auto="current-password" />
        </Field>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm">
          <label className="flex items-center gap-2"><Checkbox checked={f.rem} onCheckedChange={(v) => setF({ ...f, rem: v === true })} />{t("remember")}</label>
          <Link to="/forgot" className="font-semibold">{t("forgot")}</Link>
        </div>
        <FormError text={fail} />
        <Button type="submit" size="lg" className="mt-5 w-full" disabled={busy}>{busy ? t("busy") : t("signin")}</Button>
        <Sso admin onDone={() => void loadRole()} />
        <p className="mt-5 text-center text-sm text-ink-2"><Link to="/login" className="font-semibold">{t("adl_student")}</Link></p>
      </form>}
    </AuthFrame>
  );
}
