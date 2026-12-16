/* One skill: mastery, lessons, guided practice, knowledge check, revision, prerequisites and recent activity. */
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, BookOpen, CalendarClock, Check, ClipboardCheck, Clock, Dumbbell, GitBranch, History, Lock, PlayCircle } from "lucide-react";
import { DAY_MS, LC_CHECK_N, LC_DOM, LC_GUIDED_N, LC_PASS, LC_REV_N, LC_SKILL, lcMastery, lcNextLesson, type LcKind } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Head, Panel, Ring, Tag } from "../lc/kit";
import { Crumb, LevelTag, domPath, lessonPath, skillPath, useLc } from "./common";

const KIND_TONE: Record<LcKind, "mint" | "blue" | "gold" | "purple" | "gray"> = { concept: "mint", method: "purple", desmos: "blue", strategy: "gold", words: "gray" };

export default function LcSkill() {
  const { skill = "" } = useParams();
  const { t, l3, date } = useT();
  const { s } = useLc();
  const sk = LC_SKILL[skill];
  useTitle(sk ? l3(sk.name) : t("lc_t"));
  if (!sk) return <Navigate to="/learn" replace />;
  const d = LC_DOM[sk.dom], ms = lcMastery(s, sk.id), next = lcNextLesson(s, sk.id);
  const ready = sk.lessons.filter((l) => l.ready), done = ready.filter((l) => s.les[l.id]?.done).length;
  const rev = s.rev[sk.id], checks = s.checks[sk.id] || [];
  const hist = s.hist.filter((h) => h.ref === sk.id || h.ref.startsWith(sk.id + "-")).slice(-6).reverse();
  const revDue = rev && rev.due <= Date.now();

  return (
    <div className="grid min-w-0 gap-5">
      <div>
        <Crumb items={[{ to: "/learn", label: t("lc_t") }, { to: domPath(d.id), label: l3(d.name) }, { label: l3(sk.name) }]} />
        <Head title={l3(sk.name)} sub={l3(sk.desc)}
          actions={next ? <Button asChild className="rounded-full"><Link to={lessonPath(next.id)}><PlayCircle />{t(s.les[next.id]?.seen?.length ? "resume" : "lcs_start_lesson")}</Link></Button>
            : <Button asChild className="rounded-full"><Link to={`/learn/p/${sk.id}/guided`}><Dumbbell />{t("lcs_guided")}</Link></Button>} />
        <div className="mt-3 flex flex-wrap gap-1.5">{sk.methods.map((m) => <Tag key={m} tone={m === "desmos" || m === "graph" ? "blue" : m === "strategy" ? "gold" : "mint"}>{t("lcm_m_" + m)}</Tag>)}</div>
      </div>

      <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="grid min-w-0 content-start gap-5">
          <Panel title={t("lcs_lessons")} icon={<BookOpen />} action={ready.length ? <span className="text-[13px] text-ink-2">{t("lcs_lessons_done", { d: done, n: ready.length })}</span> : undefined}>
            {!ready.length && <p className="mb-3 rounded-xl bg-gold-bg px-3 py-2 text-[13.5px]">{t("lcs_soon_note")}</p>}
            <ol className="grid gap-2">
              {sk.lessons.map((l, i) => {
                const r = s.les[l.id], isDone = !!r?.done, started = !!r?.seen?.length && !isDone;
                const body = (
                  <>
                    <span className={cn("grid size-9 shrink-0 place-items-center rounded-full text-[14px] font-bold", isDone ? "bg-green text-white" : l.ready ? "bg-mint text-green-ink" : "bg-canvas text-ink-2")}>{isDone ? <Check className="size-4" /> : l.ready ? i + 1 : <Lock className="size-4" />}</span>
                    <span className="min-w-0 flex-1">
                      <b className="block text-[15px] leading-snug">{l3(l.title)}</b>
                      <span className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[12.5px] text-ink-2"><Tag tone={KIND_TONE[l.kind]}>{t("lck_" + l.kind)}</Tag><Clock className="size-3.5" />{t("lc_min", { n: l.mins })}
                        {started && <Tag tone="blue">{t("lcs_in_progress")}</Tag>}{!l.ready && <Tag tone="gray">{t("lch_soon")}</Tag>}</span>
                    </span>
                    {l.ready && <ArrowRight className="size-4 shrink-0 text-green-ink" />}
                  </>
                );
                const cls = "flex min-w-0 items-center gap-3 rounded-2xl border border-line bg-surface px-3.5 py-3";
                return <li key={l.id}>{l.ready ? <Link to={lessonPath(l.id)} className={cn(cls, "transition hover:border-green/50 hover:shadow-sm")}>{body}</Link> : <div className={cn(cls, "opacity-70")}>{body}</div>}</li>;
              })}
            </ol>
          </Panel>

          <Panel title={t("lcs_practice")} icon={<Dumbbell />}>
            <div className="grid min-w-0 gap-3 md:grid-cols-3">
              <Action to={`/learn/p/${sk.id}/guided`} icon={<Dumbbell />} title={t("lcs_guided")} sub={t("lcs_guided_s", { n: LC_GUIDED_N })} />
              <Action to={`/learn/p/${sk.id}/check`} icon={<ClipboardCheck />} title={t("lcs_check")} sub={t("lcs_check_s", { n: LC_CHECK_N, p: LC_PASS * 100 })} tone="blue"
                tag={ms.lastCheck ? <Tag tone={ms.lastCheck.pass ? "mint" : "err"}>{t(ms.lastCheck.pass ? "lcs_passed" : "lcs_not_passed")} · {ms.lastCheck.c}/{ms.lastCheck.n}</Tag> : undefined} />
              <Action to={`/learn/p/${sk.id}/rev`} icon={<CalendarClock />} title={t("lcs_rev")} sub={rev ? t(revDue ? "lcs_rev_due" : "lcs_rev_on", { d: date(rev.due, { day: "numeric", month: "short" }) }) : t("lcs_rev_s", { n: LC_REV_N })} tone="gold"
                tag={revDue ? <Tag tone="gold">{t("lcs_due_now")}</Tag> : undefined} />
            </div>
            <p className="mt-3 text-[13px] text-ink-2">{t("lcs_bank_note")}</p>
          </Panel>
        </div>

        <div className="grid min-w-0 content-start gap-5">
          <Panel>
            <div className="flex items-center gap-4">
              <Ring v={ms.m} size={104} label={t("lcs_mastery")} />
              <div className="grid min-w-0 gap-1.5">
                <LevelTag level={ms.level} className="self-start" />
                <span className="text-[13px] text-ink-2">{ms.n ? t("lcs_evidence", { n: ms.n }) : t("lcs_no_evidence")}</span>
                {checks.length > 0 && <span className="text-[13px] text-ink-2">{t("lcs_checks", { n: checks.length })}</span>}
              </div>
            </div>
            <p className="mt-3 rounded-xl bg-canvas px-3 py-2 text-[12.5px] text-ink-2">{t("lcs_mastery_how")}</p>
          </Panel>
          {sk.pre.length > 0 && (
            <Panel title={t("lcs_pre")} icon={<GitBranch />}>
              <ul className="grid min-w-0 grid-cols-1 gap-2">{sk.pre.map((p) => { const pm = lcMastery(s, p); return (
                <li key={p} className="min-w-0"><Link to={skillPath(p)} className="flex w-full min-w-0 items-center gap-2 rounded-xl border border-line px-3 py-2 text-[14px] hover:border-green/50">
                  <span className="min-w-0 flex-1 truncate">{l3(LC_SKILL[p].name)}</span><LevelTag level={pm.level} /></Link></li>); })}</ul>
            </Panel>
          )}
          <Panel title={t("lcs_recent")} icon={<History />}>
            {hist.length ? <ul className="grid gap-2">{hist.map((h, i) => (
              <li key={i} className="flex items-center gap-2 text-[13.5px]">
                <span className="min-w-0 flex-1 truncate">{h.k === "lesson" ? l3(sk.lessons.find((l) => l.id === h.ref)?.title || sk.name) : t("lcy_k_" + h.k)}</span>
                {h.n != null && <Tag tone="gray">{h.c}/{h.n}</Tag>}
                <span className="shrink-0 text-[12px] text-ink-2">{Date.now() - h.at < DAY_MS ? t("lcy_today") : date(h.at, { day: "numeric", month: "short" })}</span>
              </li>))}</ul> : <p className="text-[13.5px] text-ink-2">{t("lcs_recent_none")}</p>}
          </Panel>
        </div>
      </div>
    </div>
  );
}

function Action({ to, icon, title, sub, tag, tone = "green" }: { to: string; icon: JSX.Element; title: string; sub: string; tag?: JSX.Element; tone?: "green" | "blue" | "gold" }) {
  return (
    <Link to={to} className="flex min-w-0 flex-col gap-2 rounded-2xl border border-line bg-card p-4 shadow-card transition hover:border-green/50 hover:shadow-sm">
        <span className={cn("grid size-10 place-items-center rounded-xl [&_svg]:size-5", tone === "green" && "bg-mint text-green-ink", tone === "blue" && "bg-[#EAF0FF] text-[#2563EB] dark:bg-[#1d2c44] dark:text-[#8fb4ff]", tone === "gold" && "bg-gold-bg text-gold-ink")}>{icon}</span>
        <b className="text-[15px]">{title}</b>
        <span className="text-[13px] text-ink-2">{sub}</span>
        {tag}
    </Link>
  );
}
