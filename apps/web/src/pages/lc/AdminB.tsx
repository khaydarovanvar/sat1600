/* Learning Center designs, admin screens 08–13 (question mapping, prerequisites, mastery, AI tutor, review, analytics). */
import { useMemo, useState } from "react";
import { AlertTriangle, ArrowRight, Bot, Check, CheckCircle2, ChevronRight, Clock, Eye, GitBranch, Link2, ListChecks, Play, Plus, Save, Search, Send, ShieldCheck, Sigma, Target, Trash2, TrendingDown, TrendingUp, Users, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Head, Meter, Panel, Seg, Stat, Tag } from "./kit";
import { DOMAINS_S } from "./sample";

/* ───────────── A08 Question mapping ───────────── */
export function A08() {
  const [pick, setPick] = useState<number[]>([1, 3]);
  const qs: [string, string, "Easy" | "Medium" | "Hard", string | null][] = [["Q-1042", "Two lines intersect at… (sample)", "Medium", "Lesson 4"], ["Q-1043", "System has no solution when k = … (sample)", "Hard", null], ["Q-1051", "Ticket prices word problem (sample)", "Medium", "Lesson 6"], ["Q-1060", "Elimination with fractions (sample)", "Hard", null], ["Q-1077", "Intersection from a table (sample)", "Easy", "Lesson 1"]];
  return (
    <div className="grid gap-5">
      <Head title="Question mapping" sub="Link Question Bank questions to skills and lessons, so practice and checks pull the right questions." />
      <div className="grid gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
        <Card className="h-fit min-w-0 p-3">
          <p className="mb-2 px-1 text-[12px] font-bold uppercase tracking-wide text-ink-2">Skill</p>
          <div className="grid gap-1">{DOMAINS_S[0].skills.map((s, k) => <button key={s.id} className={cn("flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-[13.5px]", k === 3 ? "bg-mint font-semibold text-green-ink" : "hover:bg-canvas")}><span className="truncate">{s.name}</span><span className="text-[12px] text-ink-2">{[42, 55, 38, 61, 29][k]}</span></button>)}</div>
        </Card>
        <div className="grid min-w-0 gap-3">
          <Card className="flex min-w-0 flex-wrap items-center gap-3 p-3"><div className="relative min-w-[200px] flex-1"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" /><Input placeholder="Search question text or ID" className="h-10 rounded-xl pl-9" /></div><Seg value="unmapped" onChange={() => {}} items={[["all", "All 61"], ["unmapped", "Unmapped 12"]]} /></Card>
          {pick.length > 0 && <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-[#EEF3FF] px-4 py-2.5 text-[14px] dark:bg-[#1d2c44]"><b>{pick.length} selected</b><Button size="sm" className="rounded-full"><Link2 />Map to lesson…</Button><Button size="sm" variant="outline" className="rounded-full">Use in knowledge check</Button><Button size="sm" variant="ghost" onClick={() => setPick([])}>Clear</Button></div>}
          <Card className="min-w-0 overflow-x-auto p-0"><table className="w-full min-w-[640px] text-[13.5px]"><thead><tr className="border-b border-line text-left text-[12px] text-ink-2"><th className="w-10 px-4 py-3" /><th>ID</th><th>Question</th><th>Difficulty</th><th>Mapped to</th></tr></thead>
            <tbody>{qs.map(([id, t, d, l], k) => <tr key={id} className="border-b border-line/60"><td className="px-4 py-2.5"><input type="checkbox" checked={pick.includes(k)} onChange={() => setPick(pick.includes(k) ? pick.filter((x) => x !== k) : [...pick, k])} aria-label={`Select ${id}`} className="size-4 accent-[#078443]" /></td><td className="font-mono text-[12.5px]">{id}</td><td className="max-w-[280px] truncate">{t}</td><td><Tag tone={d === "Easy" ? "mint" : d === "Medium" ? "gold" : "err"}>{d}</Tag></td><td>{l ? <Tag tone="blue">{l}</Tag> : <span className="text-[12.5px] text-err">Unmapped</span>}</td></tr>)}</tbody></table></Card>
        </div>
      </div>
    </div>
  );
}

/* ───────────── A09 Prerequisite & path builder ───────────── */
const SK = DOMAINS_S.slice(0, 2).flatMap((d) => d.skills);
const nameOf = (id: string) => SK.find((s) => s.id === id)?.name ?? id;
export function A09() {
  const [edges, setEdges] = useState<[string, string][]>([["a1", "a2"], ["a2", "a3"], ["a3", "a4"], ["a4", "a5"], ["a2", "v3"], ["v1", "v2"]]);
  const [from, setFrom] = useState("a5"), [to, setTo] = useState("a1"), [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  /** Would from→to create a cycle? True when `from` is already reachable from `to`. */
  const reach = (a: string, b: string, E: [string, string][]) => { const seen = new Set<string>(), st = [a]; while (st.length) { const x = st.pop()!; if (x === b) return true; if (seen.has(x)) continue; seen.add(x); E.filter((e) => e[0] === x).forEach((e) => st.push(e[1])); } return false; };
  const add = () => {
    if (from === to) return setMsg({ ok: false, t: "A skill can't be its own prerequisite." });
    if (edges.some((e) => e[0] === from && e[1] === to)) return setMsg({ ok: false, t: "That link already exists." });
    if (reach(to, from, edges)) return setMsg({ ok: false, t: `Blocked: this creates a loop. "${nameOf(to)}" already leads to "${nameOf(from)}".` });
    setEdges([...edges, [from, to]]); setMsg({ ok: true, t: `Added: ${nameOf(from)} → ${nameOf(to)}` });
  };
  const levels = useMemo(() => { const lv: Record<string, number> = {}; const go = (id: string): number => lv[id] ?? (lv[id] = Math.max(0, ...edges.filter((e) => e[1] === id).map((e) => go(e[0]) + 1))); SK.forEach((s) => go(s.id)); return lv; }, [edges]);
  const cols = Math.max(...Object.values(levels)) + 1;
  return (
    <div className="grid gap-5">
      <Head title="Prerequisite & path builder" sub="Set which skills must come first. The builder refuses any link that would create a loop." actions={<Button className="rounded-full"><Save />Publish graph</Button>} />
      <Card className="grid min-w-0 gap-3 p-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto] md:items-end">
        <label className="grid gap-1.5 text-[13px]"><b>Prerequisite</b><select value={from} onChange={(e) => setFrom(e.target.value)} className="h-10 rounded-xl border border-line bg-surface px-3">{SK.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
        <ArrowRight className="mb-2.5 hidden size-5 text-ink-2 md:block" />
        <label className="grid gap-1.5 text-[13px]"><b>Required before</b><select value={to} onChange={(e) => setTo(e.target.value)} className="h-10 rounded-xl border border-line bg-surface px-3">{SK.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
        <Button className="rounded-full" onClick={add}><Plus />Add link</Button>
      </Card>
      {msg && <p role="status" className={cn("flex items-start gap-2 rounded-xl px-3 py-2 text-[14px]", msg.ok ? "bg-mint/60" : "bg-err-bg text-err")}>{msg.ok ? <CheckCircle2 className="mt-0.5 size-4 shrink-0" /> : <XCircle className="mt-0.5 size-4 shrink-0" />}{msg.t}</p>}
      <Card className="min-w-0 overflow-x-auto p-4">
        <div className="grid min-w-[720px] gap-4" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }}>
          {Array.from({ length: cols }, (_, c) => (
            <div key={c} className="grid content-start gap-2"><p className="text-[12px] font-bold uppercase tracking-wide text-ink-2">Step {c + 1}</p>
              {SK.filter((s) => levels[s.id] === c).map((s) => <div key={s.id} className="rounded-xl border border-line bg-surface p-2.5 text-[13px]"><b className="block leading-snug">{s.name}</b><span className="text-[11.5px] text-ink-2">{edges.filter((e) => e[1] === s.id).length} prerequisite(s)</span></div>)}
            </div>))}
        </div>
      </Card>
      <Panel title="Links" icon={<GitBranch />}>
        <div className="grid gap-1.5">{edges.map(([a, b]) => <div key={a + b} className="flex min-w-0 items-center gap-2 rounded-xl border border-line px-3 py-2 text-[13.5px]"><span className="min-w-0 flex-1 truncate">{nameOf(a)} <ArrowRight className="inline size-3.5" /> {nameOf(b)}</span><Button size="icon" variant="ghost" aria-label="Remove link" onClick={() => setEdges(edges.filter((e) => !(e[0] === a && e[1] === b)))}><Trash2 /></Button></div>)}</div>
      </Panel>
    </div>
  );
}

/* ───────────── A10 Mastery configuration ───────────── */
export function A10() {
  const [th, setTh] = useState({ prof: 60, mast: 80 }), [w, setW] = useState({ check: 50, practice: 30, rev: 20 });
  const total = w.check + w.practice + w.rev;
  const R = ({ label, v, set, hint }: { label: string; v: number; set: (n: number) => void; hint?: string }) => (
    <label className="grid gap-1.5 text-[14px]"><span className="flex justify-between"><b>{label}</b><output className="font-mono">{v}</output></span><input type="range" min={0} max={100} value={v} onChange={(e) => set(+e.target.value)} className="accent-[#078443]" />{hint && <span className="text-[12px] text-ink-2">{hint}</span>}</label>
  );
  return (
    <div className="grid gap-5">
      <Head title="Mastery configuration" sub="How mastery is calculated for every skill. Changes apply to new activity only." actions={<Button className="rounded-full" disabled={total !== 100}><Save />Save</Button>} />
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="Levels" icon={<Target />}>
          <div className="grid gap-4"><R label="Proficient from" v={th.prof} set={(n) => setTh({ ...th, prof: Math.min(n, th.mast - 5) })} /><R label="Mastered from" v={th.mast} set={(n) => setTh({ ...th, mast: Math.max(n, th.prof + 5) })} /></div>
          <div className="mt-4 flex h-3 overflow-hidden rounded-full"><span className="bg-[#E5484D]" style={{ width: "40%" }} /><span className="bg-gold" style={{ width: `${th.prof - 40}%` }} /><span className="bg-green/70" style={{ width: `${th.mast - th.prof}%` }} /><span className="bg-green" style={{ width: `${100 - th.mast}%` }} /></div>
        </Panel>
        <Panel title="Evidence weights" icon={<Sigma />}>
          <div className="grid gap-4"><R label="Knowledge checks" v={w.check} set={(n) => setW({ ...w, check: n })} /><R label="Guided practice (no reveal)" v={w.practice} set={(n) => setW({ ...w, practice: n })} /><R label="Revision" v={w.rev} set={(n) => setW({ ...w, rev: n })} /></div>
          <p className={cn("mt-3 rounded-xl px-3 py-2 text-[13px]", total === 100 ? "bg-mint/60" : "bg-err-bg text-err")}>Total {total}% {total !== 100 && "— must equal 100% to save"}</p>
        </Panel>
      </div>
      <Panel title="Rules" icon={<ShieldCheck />}>
        <div className="grid gap-3 text-[14px]">{[["Opening a lesson, video or Desmos graph never changes mastery", true, true], ["Hints reduce a question's credit by half", true, false], ["Desmos-only answers in guided practice count as practice, not evidence", true, false], ["Mastery decays 2 points a week after 21 days without activity", false, false]].map(([l, v, lock]) => <label key={l as string} className="flex items-center justify-between gap-3 rounded-xl border border-line px-3 py-2.5">{l}<Switch defaultChecked={v as boolean} disabled={lock as boolean} /></label>)}</div>
      </Panel>
    </div>
  );
}

/* ───────────── A11 AI tutor configuration ───────────── */
export function A11() {
  const [tone, setTone] = useState("coach");
  return (
    <div className="grid gap-5">
      <Head title="AI tutor in lessons" sub="How the existing SAT1600 AI Tutor behaves inside Learning Center lessons. Global limits stay in AI Tutor settings." actions={<Button className="rounded-full"><Save />Save</Button>} />
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="grid min-w-0 content-start gap-5">
          <Panel title="Where the tutor appears" icon={<Bot />}>
            <div className="grid gap-3 text-[14px]">{[["Lesson player side panel", true], ["Worked examples ('explain this step')", true], ["Guided practice hints", true], ["Knowledge checks", false], ["Diagnostic", false]].map(([l, v]) => <label key={l as string} className="flex items-center justify-between gap-3">{l}<Switch defaultChecked={v as boolean} disabled={l === "Knowledge checks" || l === "Diagnostic"} /></label>)}</div>
            <p className="mt-3 text-[12.5px] text-ink-2">Checks and the diagnostic are always tutor-free so scores stay honest.</p>
          </Panel>
          <Panel title="Teaching style" icon={<Sigma />}>
            <Seg value={tone} onChange={setTone} items={[["coach", "Socratic coach"], ["explain", "Direct explainer"]]} />
            <div className="mt-4 grid gap-3 text-[14px]">{[["Suggest Desmos when a graph helps", true], ["Always show the algebraic method too", true], ["Never reveal the final answer before 2 hints", true]].map(([l, v]) => <label key={l as string} className="flex items-center justify-between gap-3">{l}<Switch defaultChecked={v as boolean} /></label>)}</div>
          </Panel>
        </div>
        <Panel title="Lesson context prompt" icon={<ListChecks />}>
          <Textarea rows={9} defaultValue={"You are helping a student inside the lesson \"{lesson_title}\" ({skill}).\nStay on this lesson's method. Explain with small steps.\nIf the student asks for Desmos, give the exact expressions to type, then show how to verify the result algebraically.\nAnswer in the student's interface language."} className="font-mono text-[12.5px]" />
          <div className="mt-3 rounded-2xl border border-line p-3"><p className="mb-2 flex items-center gap-2 text-[13px] font-bold"><Play className="size-4" />Test</p><div className="flex gap-2"><Input placeholder="Why is the intersection the solution?" /><Button size="icon" aria-label="Send test"><Send /></Button></div><p className="mt-2 text-[12px] text-ink-2">Test calls use the live tutor and count toward its daily limit.</p></div>
        </Panel>
      </div>
    </div>
  );
}

/* ───────────── A12 Content review & publishing ───────────── */
export function A12() {
  const checks: [string, "ok" | "warn" | "err", string][] = [
    ["All LaTeX renders", "ok", "14 formulas checked"], ["Desmos expressions parse", "err", "Block 3: \"y=2x+\" is incomplete"], ["Worked-solution steps have graph states", "ok", "5 of 5"],
    ["Graph bounds contain key points", "warn", "(9, 2) is outside the window in step 4"], ["Calculator policy set on every graph", "ok", "3 graphs"], ["Decimal results marked approximate", "ok", "1 marked"],
    ["Russian and Uzbek text present", "warn", "Uzbek missing in 2 blocks"], ["Knowledge check has 10 mapped questions", "ok", "10 of 10"],
  ];
  const errs = checks.filter((c) => c[1] === "err").length;
  return (
    <div className="grid gap-5">
      <Head crumbs={["Publishing", "In review"]} title="Review: Vertex form of a quadratic" sub="Submitted by a content editor · 2 hours ago (sample)" actions={<><Button variant="outline" className="rounded-full"><Eye />Preview as student</Button><Button variant="outline" className="rounded-full">Request changes</Button><Button className="rounded-full" disabled={errs > 0}><CheckCircle2 />Approve & publish</Button></>} />
      {errs > 0 && <p role="alert" className="flex items-start gap-2 rounded-xl bg-err-bg px-3 py-2 text-[14px] text-err"><AlertTriangle className="mt-0.5 size-4 shrink-0" />{errs} blocking issue must be fixed before publishing.</p>}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Panel title="Automatic validation" icon={<ShieldCheck />}>
          <div className="grid gap-2">{checks.map(([t, s, d]) => <div key={t} className={cn("flex min-w-0 items-start gap-3 rounded-xl border px-3 py-2.5", s === "err" ? "border-err-line bg-err-bg/50" : s === "warn" ? "border-warn-line bg-warn-bg/50" : "border-line")}>{s === "ok" ? <Check className="mt-0.5 size-5 shrink-0 text-green" /> : s === "warn" ? <AlertTriangle className="mt-0.5 size-5 shrink-0 text-gold-ink" /> : <XCircle className="mt-0.5 size-5 shrink-0 text-err" />}<span className="min-w-0"><b className="block text-[14px]">{t}</b><span className="text-[12.5px] text-ink-2">{d}</span></span>{s !== "ok" && <Button size="sm" variant="ghost" className="ml-auto">Fix<ChevronRight /></Button>}</div>)}</div>
        </Panel>
        <div className="grid min-w-0 content-start gap-5">
          <Panel title="Review checklist" icon={<ListChecks />}><div className="grid gap-2 text-[14px]">{["Explanations are accurate", "Examples match SAT style", "Desmos adds understanding, not shortcuts", "Tone is clear for teens"].map((t, k) => <label key={t} className="flex items-center gap-2"><input type="checkbox" defaultChecked={k < 2} className="size-4 accent-[#078443]" />{t}</label>)}</div></Panel>
          <Panel title="Comment to editor"><Textarea rows={4} placeholder="What should change?" /></Panel>
        </div>
      </div>
    </div>
  );
}

/* ───────────── A13 Student learning analytics ───────────── */
export function A13() {
  return (
    <div className="grid gap-5">
      <Head title="Student learning analytics" sub="Aggregated, anonymous cohort data. Sample numbers." actions={<Seg value="30" onChange={() => {}} items={[["7", "7 days"], ["30", "30 days"], ["90", "90 days"]]} />} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4"><Stat icon={<Users />} v="3,980" k="Active learners" /><Stat icon={<CheckCircle2 />} v="71%" k="Lesson completion" tone="blue" /><Stat icon={<Target />} v="64%" k="Check pass rate" tone="gold" /><Stat icon={<Clock />} v="22 min" k="Avg. session" /></div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="Average mastery by domain" icon={<Target />}><div className="grid gap-2.5">{DOMAINS_S.map((d, k) => { const v = [62, 48, 57, 51, 66, 58, 61, 55][k]; return <div key={d.id} className="grid grid-cols-[minmax(0,150px)_1fr_40px] items-center gap-3 text-[13.5px]"><span className="truncate">{d.short}</span><Meter v={v} /><b className="text-right">{v}%</b></div>; })}</div></Panel>
        <Panel title="Does Desmos help?" icon={<Sigma />}>
          <div className="grid gap-3 text-[14px]">{[["Watched the graph step, then solved", 78], ["Algebra only", 71], ["Desmos only, no verification", 59]].map(([k, v]) => <div key={k as string}><div className="flex justify-between"><span>{k}</span><b>{v}% correct</b></div><Meter v={v as number} className="mt-1" tone={(v as number) < 65 ? "gold" : "green"} /></div>)}</div>
          <p className="mt-3 text-[12.5px] text-ink-2">Accuracy on the next knowledge check, by how students used worked examples.</p>
        </Panel>
      </div>
      <Panel title="Lesson effectiveness" icon={<TrendingUp />}>
        <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-[13.5px]"><thead><tr className="border-b border-line text-left text-[12px] text-ink-2"><th className="py-2">Lesson</th><th>Completion</th><th>Check gain</th><th>Drop-off</th><th /></tr></thead>
          <tbody>{[["Solving systems by graphing", 84, "+18", "Section 6", true], ["Vertex form", 72, "+11", "Section 3", true], ["Inferences 2", 41, "+3", "Section 3", false], ["Boundaries 5", 77, "−2", "—", false]].map(([t, c, g, d, up]) => <tr key={t as string} className="border-b border-line/60"><td className="py-2.5 font-semibold">{t}</td><td><Meter v={c as number} className="w-24" /></td><td className={cn("font-semibold", up ? "text-green-ink" : "text-err")}>{up ? <TrendingUp className="mr-1 inline size-4" /> : <TrendingDown className="mr-1 inline size-4" />}{g}</td><td className="text-ink-2">{d}</td><td className="text-right"><Button size="sm" variant="ghost">Details<ChevronRight /></Button></td></tr>)}</tbody></table></div>
      </Panel>
    </div>
  );
}
