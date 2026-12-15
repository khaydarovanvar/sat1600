/* Learning Center designs, student screens 00–07 (design system, home, curriculum, domain overviews, skill, paths). */
import { useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Brain, CalendarDays, Check, CheckCircle2, ChevronRight, Clock, Compass, Filter, Flag, Flame, GraduationCap, Layers, LineChart, Lock, Map as MapIcon, PauseCircle, PlayCircle, Route, Search, Settings2, Sparkles, Target, Timer, TrendingUp, Trophy, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Art, Head, Hero, Locked, Meter, Methods, Panel, Rec, Ring, Row, Seg, Stat, Tag } from "./kit";
import { DC, ExploreDesmos } from "./math";
import { D_BY, DOMAINS_S, avg, mLabel, type Domain } from "./sample";

const lc = (id: string) => `/lc-design/${id}`;
const DOMAIN_SCREEN: Record<string, string> = { alg: "S03A", adv: "S03B", psda: "S03C", geo: "S03D", ii: "S04A", cs: "S04B", eoi: "S04C", sec: "S04D" };

/* ───────────── S00 Design system ───────────── */
export function S00() {
  const sw: [string, string][] = [["bg-deep", "Deep green"], ["bg-green", "Brand green"], ["bg-mint", "Mint"], ["bg-[#2563EB]", "Desmos / graph blue"], ["bg-gold", "Gold · XP"], ["bg-purple", "Purple · insight"], ["bg-err", "Error"], ["bg-canvas border border-line", "Canvas"]];
  return (
    <div className="grid gap-5">
      <Head title="Learning Center design system" sub="Built on the existing SAT1600 tokens and components. Green leads; blue is reserved for graphs and Desmos so students learn that blue means 'visual'." art="r/r-idea.webp" />
      <Panel title="Colour roles">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{sw.map(([c, n]) => <div key={n} className="min-w-0"><div className={cn("h-14 rounded-xl", c)} /><p className="mt-1.5 text-[13px] font-semibold">{n}</p></div>)}</div>
      </Panel>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="Mastery scale">
          <div className="grid gap-3">{[[86, "Mastered", "80–100"], [67, "Proficient", "60–79"], [48, "Developing", "40–59"], [22, "Needs focus", "0–39"]].map(([v, l, r]) => (
            <div key={l} className="grid grid-cols-[110px_1fr_56px] items-center gap-3 text-[14px]"><b>{l}</b><Meter v={v as number} /><span className="text-right text-ink-2">{r}</span></div>))}</div>
          <p className="mt-3 text-[13px] text-ink-2">Mastery only rises from scored work — knowledge checks, guided practice without reveals, and revision. Opening a lesson or a Desmos graph never awards mastery.</p>
        </Panel>
        <Panel title="Rings, tags and method chips">
          <div className="flex flex-wrap items-center gap-5"><Ring v={72} label="Algebra" /><Ring v={45} size={96} tone="gold" label="Geometry" /><Ring v={88} size={84} tone="blue" /></div>
          <div className="mt-4 flex flex-wrap gap-1.5"><Tag>Completed</Tag><Tag tone="blue">Desmos</Tag><Tag tone="gold">+40 XP</Tag><Tag tone="err">Due today</Tag><Tag tone="purple">AI insight</Tag><Tag tone="gray"><Lock />Locked</Tag></div>
          <Methods className="mt-3" m={["alg", "graph", "desmos", "worked", "strategy", "video"]} />
        </Panel>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="Rows and recommendations">
          <div className="grid gap-2"><Row icon={<BookOpen />} title="Solving systems by substitution" meta="Lesson 4 of 8 · 12 min" done /><Row icon={<PlayCircle />} title="Graphing systems in Desmos" meta="Lesson 5 of 8 · 14 min" tone="blue" end={<Tag tone="blue">Up next</Tag>} /><Row icon={<Lock />} title="Systems with no solution" meta="Unlocks after the knowledge check" tone="gray" /></div>
        </Panel>
        <Rec icon={<Brain />} title="Review: Linear inequalities" meta="10 min · 6 questions" why="Your last 3 checks on this skill were below 60%, and it is a prerequisite for Systems." priority="High" />
      </div>
      <Panel title="Desmos block">
        <p className="mb-3 text-[14px] text-ink-2">Every graph in a lesson uses the same workspace: title, reset, show/hide list, full screen and a key-insight footer. It is hidden automatically in no-calculator checks.</p>
        <ExploreDesmos id="lc-ds-demo" exprs={[{ id: "a", latex: "y=x^2-4", color: DC.GREEN }, { id: "b", latex: "y=2x-1", color: DC.BLUE }]} bounds={{ left: -6, right: 6, bottom: -6, top: 8 }} label="Open the sample graph" />
      </Panel>
      <Panel title="Mascot use">
        <div className="flex flex-wrap items-end gap-6">{["r/r-hero.webp", "r/r-think.webp", "r/r-medal.webp", "r/r-books.webp"].map((s) => <Art key={s} src={s} className="h-24 w-auto" />)}</div>
        <p className="mt-3 text-[13px] text-ink-2">At most one penguin per screen: hero banners, empty states and celebrations. Never inside question or lesson content.</p>
      </Panel>
    </div>
  );
}

/* ───────────── S01 Home ───────────── */
export function S01() {
  return (
    <div className="grid gap-5">
      <Hero title="Learning Center" sub="Learn every SAT skill step by step — with clear explanations, worked examples and Desmos where it helps." art="r/r-study.webp">
        <div className="flex flex-wrap gap-2"><Button asChild className="rounded-full bg-white text-green-ink hover:bg-white/90"><Link to={lc("S13")}><PlayCircle />Continue lesson</Link></Button><Button asChild variant="outline" className="rounded-full border-white/40 bg-transparent text-white hover:bg-white/10"><Link to={lc("S02")}><Compass />Explore curriculum</Link></Button></div>
      </Hero>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat icon={<BookOpen />} v="24" k="Lessons completed" sub="sample" />
        <Stat icon={<Target />} v="58%" k="Average mastery" tone="blue" />
        <Stat icon={<Flame />} v="6 days" k="Learning streak" tone="gold" />
        <Stat icon={<Clock />} v="3h 40m" k="This week" />
      </div>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Panel title="Continue learning" icon={<PlayCircle />}>
          <div className="flex min-w-0 flex-wrap items-center gap-4 rounded-2xl bg-mint/50 p-4">
            <Ring v={50} size={88} />
            <div className="min-w-0 flex-1">
              <Tag tone="blue" className="whitespace-normal">Algebra · Systems of two linear equations</Tag>
              <b className="mt-1.5 block font-display text-[18px]">Solving systems by substitution and by graphing</b>
              <p className="text-[13px] text-ink-2">Section 4 of 7 · See it in Desmos · about 12 min left</p>
            </div>
            <Button asChild className="rounded-full"><Link to={lc("S13")}>Resume<ChevronRight /></Link></Button>
          </div>
          <div className="mt-3 grid gap-2"><Row icon={<CheckCircle2 />} title="Linear functions" meta="Knowledge check passed · 85%" done /><Row icon={<BookOpen />} title="Linear equations in two variables" meta="3 of 6 lessons" end={<Meter v={50} className="w-20" />} /></div>
        </Panel>
        <Panel title="Today on My Smart Path" icon={<Route />} action={<Link to={lc("S07")} className="text-[13px] font-semibold text-green-ink">Open</Link>}>
          <div className="grid gap-2">
            <Row icon={<PlayCircle />} title="Finish: Systems lesson" meta="12 min · lesson" tone="mint" />
            <Row icon={<Brain />} title="Revise: Percentages" meta="8 min · due today" tone="gold" end={<Tag tone="err">Due</Tag>} />
            <Row icon={<Target />} title="Knowledge check: Systems" meta="15 min · 10 questions" tone="blue" />
          </div>
          <p className="mt-3 flex items-center gap-2 text-[13px] text-ink-2"><Timer className="size-4" />35 of 45 planned minutes · synced with your Study Plan</p>
        </Panel>
      </div>
      <Panel title="Your SAT domains" icon={<Layers />} action={<Link to={lc("S02")} className="text-[13px] font-semibold text-green-ink">All skills</Link>}>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{DOMAINS_S.map((d) => <DomainCard key={d.id} d={d} />)}</div>
      </Panel>
      <div>
        <h2 className="mb-3 font-display text-[18px] font-extrabold">Recommended for you</h2>
        <div className="grid gap-3 md:grid-cols-3">
          <Rec icon={<LineChart />} title="Graphing linear inequalities" meta="Algebra · 18 min" why="You solve inequalities correctly but miss shading questions. A Desmos-first lesson targets this." priority="High" tone="blue" />
          <Rec icon={<BookOpen />} title="Command of evidence: quantitative" meta="R&W · 20 min" why="Charts and tables questions cost you the most time in your last mock." priority="Medium" />
          <Rec icon={<Brain />} title="Revise: Circles" meta="Geometry · 10 min" why="It has been 9 days since you studied this — a short review keeps it fresh." priority="Low" />
        </div>
      </div>
    </div>
  );
}

function DomainCard({ d }: { d: Domain }) {
  const v = avg(d);
  return (
    <Link to={lc(DOMAIN_SCREEN[d.id])} className="min-w-0">
      <Card className="flex h-full min-w-0 flex-col gap-3 p-4 transition hover:border-green/50 hover:shadow-md">
        <div className="flex items-start gap-3">
          <Art src={d.icon} className="size-14 shrink-0" />
          <div className="min-w-0 flex-1"><Tag tone={d.sec === "math" ? "blue" : "mint"}>{d.sec === "math" ? "Math" : "Reading & Writing"}</Tag><b className="mt-1 block leading-snug">{d.name}</b></div>
        </div>
        <div className="mt-auto">
          <div className="mb-1 flex justify-between text-[13px]"><span className="text-ink-2">{d.skills.length} skills · {mLabel(v)}</span><b className="tabular-nums">{v}%</b></div>
          <Meter v={v} />
        </div>
      </Card>
    </Link>
  );
}

/* ───────────── S02 Curriculum explorer ───────────── */
export function S02() {
  const [sec, setSec] = useState<"all" | "math" | "rw">("all");
  const [q, setQ] = useState(""), [lvl, setLvl] = useState<"all" | "focus" | "mastered">("all");
  const ds = DOMAINS_S.filter((d) => sec === "all" || d.sec === sec);
  return (
    <div className="grid gap-5">
      <Head title="Curriculum explorer" sub="Every skill on the Digital SAT, organised exactly like the College Board blueprint: 2 sections, 8 domains, 29 skills." crumbs={["Learning Center", "Curriculum"]} />
      <Card className="flex min-w-0 flex-wrap items-center gap-3 p-3">
        <Seg value={sec} onChange={setSec} items={[["all", "All"], ["math", "Math"], ["rw", "Reading & Writing"]]} />
        <div className="relative min-w-[200px] flex-1"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" /><Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search skills, e.g. quadratics" className="h-10 rounded-xl pl-9" /></div>
        <Seg value={lvl} onChange={setLvl} items={[["all", <><Filter />Any mastery</>], ["focus", "Needs focus"], ["mastered", "Mastered"]]} />
      </Card>
      {ds.map((d) => {
        const sk = d.skills.filter((s) => s.name.toLowerCase().includes(q.toLowerCase()) && (lvl === "all" || (lvl === "focus" ? s.m < 50 : s.m >= 80)));
        if (!sk.length) return null;
        return (
          <Panel key={d.id} title={<Link to={lc(DOMAIN_SCREEN[d.id])} className="hover:underline">{d.name}</Link>} icon={<Art src={d.icon} className="size-7" />} action={<span className="text-[13px] text-ink-2">{d.weight}</span>}>
            <div className="grid gap-2 md:grid-cols-2">{sk.map((s) => (
              <Link key={s.id} to={lc("S05")} className="flex min-w-0 items-center gap-3 rounded-2xl border border-line px-3.5 py-3 transition hover:border-green/50">
                <div className="min-w-0 flex-1"><b className="block truncate text-[14.5px]">{s.name}</b><span className="text-[12.5px] text-ink-2">{s.lessons} lessons · {s.min} min · {s.diff}</span><Meter v={s.m} className="mt-2" /></div>
                <b className="w-11 text-right tabular-nums">{s.m}%</b>
              </Link>))}</div>
          </Panel>
        );
      })}
      {ds.every((d) => !d.skills.some((s) => s.name.toLowerCase().includes(q.toLowerCase()))) && <Card className="p-8 text-center text-ink-2">No skills match "{q}". Try a shorter word.</Card>}
    </div>
  );
}

/* ───────────── S03 / S04 Domain overviews ───────────── */
function DomainPage({ id }: { id: string }) {
  const d = D_BY[id], v = avg(d), math = d.sec === "math";
  const weakest = [...d.skills].sort((a, b) => a.m - b.m)[0];
  return (
    <div className="grid gap-5">
      <Head crumbs={["Learning Center", math ? "Math" : "Reading & Writing", d.name]} title={d.name} sub={d.desc} />
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <Card className="flex min-w-0 flex-wrap items-center gap-5 p-5">
          <Ring v={v} size={128} label="domain mastery" />
          <div className="grid min-w-0 flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
            {[["Skills", d.skills.length], ["Lessons", d.skills.reduce((a, s) => a + s.lessons, 0)], ["Study time", `${Math.round(d.skills.reduce((a, s) => a + s.min, 0) / 60)} h`], ["On the test", d.weight.replace(" of Math", "").replace(" of R&W", "")]].map(([k, val]) => (
              <div key={k as string} className="rounded-2xl bg-canvas p-3"><b className="block font-display text-[20px]">{val}</b><span className="text-[12.5px] text-ink-2">{k}</span></div>))}
          </div>
        </Card>
        <Rec icon={<Target />} title={`Start with: ${weakest.name}`} meta={`${weakest.lessons} lessons · ${weakest.min} min`} why={`It is your lowest skill in this domain (${weakest.m}%, sample).`} priority="High" tone={math ? "blue" : "green"} />
      </div>
      <Panel title="Skills in this domain" icon={<Layers />}>
        <div className="grid gap-3">{d.skills.map((s, k) => (
          <Link key={s.id} to={lc("S05")} className="grid min-w-0 gap-3 rounded-2xl border border-line p-4 transition hover:border-green/50 md:grid-cols-[minmax(0,1fr)_200px_auto] md:items-center">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2"><span className="grid size-7 place-items-center rounded-full bg-canvas text-[12px] font-bold">{k + 1}</span><b className="text-[15.5px]">{s.name}</b><Tag tone={s.diff === "Advanced" ? "purple" : s.diff === "Core" ? "blue" : "mint"}>{s.diff}</Tag></div>
              <Methods m={s.methods} className="mt-2" />
            </div>
            <div><div className="mb-1 flex justify-between text-[12.5px]"><span className="text-ink-2">{mLabel(s.m)}</span><b>{s.m}%</b></div><Meter v={s.m} /></div>
            <span className="flex items-center gap-1 text-[13px] text-ink-2">{s.lessons} lessons · {s.min} min<ChevronRight className="size-4" /></span>
          </Link>))}</div>
      </Panel>
      {math ? (
        <Panel title="How Desmos helps in this domain" icon={<LineChart />}>
          <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-start">
            <ul className="grid gap-2 text-[14px]">
              {(id === "alg" ? ["See the solution of a system as an intersection point", "Check a slope or intercept in seconds", "Shade inequalities to compare regions"] : id === "adv" ? ["Find zeros and vertices of quadratics", "Compare exponential growth and decay", "Spot equivalent expressions by overlapping graphs"] : id === "psda" ? ["Plot two-variable data and a line of best fit", "Use tables for regressions", "Estimate predictions from a model"] : ["Draw circles from their equation", "Check distances and midpoints", "Visualise trig ratios on the unit circle"]).map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />{t}</li>)}
              <li className="flex gap-2 text-ink-2"><Sparkles className="mt-0.5 size-4 shrink-0 text-gold" />Every lesson still teaches the algebra. Desmos is for seeing and checking, not replacing, the method.</li>
            </ul>
            <div className="min-w-0 md:w-[420px]"><ExploreDesmos id={`lc-dom-${id}`} exprs={id === "adv" ? [{ id: "q", latex: "y=x^2-2x-3", color: DC.GREEN }] : id === "geo" ? [{ id: "c", latex: "(x-1)^2+(y+2)^2=9", color: DC.GREEN }] : id === "psda" ? [{ id: "t", latex: "y=0.8x+2", color: DC.GREEN }] : [{ id: "a", latex: "y=2x+1", color: DC.GREEN }, { id: "b", latex: "x+y=7", color: DC.BLUE }]} bounds={{ left: -8, right: 8, bottom: -8, top: 10 }} label="Try a sample graph" /></div>
          </div>
        </Panel>
      ) : (
        <Panel title="Strategy focus" icon={<Brain />}>
          <div className="grid gap-3 md:grid-cols-3">
            {[["Predict first", "Form your own answer before reading the choices."], ["Prove it", "Point to the exact words in the text that support your choice."], ["Eliminate traps", "Too broad, too narrow, opposite, or true-but-irrelevant."]].map(([t, b]) => <div key={t} className="rounded-2xl bg-canvas p-4"><b className="block">{t}</b><span className="text-[13.5px] text-ink-2">{b}</span></div>)}
          </div>
        </Panel>
      )}
    </div>
  );
}
export const S03A = () => <DomainPage id="alg" />;
export const S03B = () => <DomainPage id="adv" />;
export const S03C = () => <DomainPage id="psda" />;
export const S03D = () => <DomainPage id="geo" />;
export const S04A = () => <DomainPage id="ii" />;
export const S04B = () => <DomainPage id="cs" />;
export const S04C = () => <DomainPage id="eoi" />;
export const S04D = () => <DomainPage id="sec" />;

/* ───────────── S05 Skill overview ───────────── */
export function S05() {
  const lessons: [string, number, "done" | "now" | "open" | "lock"][] = [
    ["What a system of equations means", 8, "done"], ["Solving by substitution", 12, "done"], ["Solving by elimination", 12, "done"], ["Solving systems by graphing in Desmos", 14, "now"],
    ["Systems with no solution or infinitely many", 10, "open"], ["Word problems that become systems", 15, "open"], ["SAT traps and shortcuts", 9, "lock"], ["Knowledge check", 15, "lock"],
  ];
  return (
    <div className="grid gap-5">
      <Head crumbs={["Learning Center", "Math", "Algebra"]} title="Systems of two linear equations" sub="Find the pair (x, y) that makes two equations true at the same time — algebraically and on the graph." actions={<><Button variant="outline" className="rounded-full"><Flag />Save skill</Button><Button asChild className="rounded-full"><Link to={lc("S12")}><PlayCircle />Continue lesson 4</Link></Button></>} />
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="grid min-w-0 gap-5">
          <Panel title="Lessons" icon={<BookOpen />} action={<span className="text-[13px] text-ink-2">3 of 8 complete</span>}>
            <ol className="grid gap-2">{lessons.map(([t, m, s], k) => (
              <li key={t} className={cn("flex min-w-0 items-center gap-3 rounded-2xl border px-3.5 py-3", s === "now" ? "border-green bg-mint/50" : "border-line")}>
                <span className={cn("grid size-8 shrink-0 place-items-center rounded-full text-[13px] font-bold", s === "done" ? "bg-green text-white" : s === "now" ? "bg-white text-green-ink ring-2 ring-green dark:bg-surface" : "bg-canvas text-ink-2")}>{s === "done" ? <Check className="size-4" /> : s === "lock" ? <Lock className="size-3.5" /> : k + 1}</span>
                <span className="min-w-0 flex-1"><b className="block truncate text-[14.5px]">{t}</b><span className="text-[12.5px] text-ink-2">{m} min{k === 3 && " · Desmos"}</span></span>
                {s === "now" ? <Tag>In progress</Tag> : s === "lock" ? <Locked>After lesson 6</Locked> : s === "done" ? <Tag tone="gray">Done</Tag> : null}
              </li>))}</ol>
          </Panel>
          <Panel title="Two ways to solve — learn both" icon={<Zap />}>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl bg-mint/50 p-4"><b className="flex items-center gap-2"><GraduationCap className="size-4" />Algebraic</b><p className="mt-1 text-[13.5px] text-ink-2">Substitution or elimination gives an exact answer and works when no calculator is allowed. Best when coefficients are small integers.</p></div>
              <div className="rounded-2xl bg-[#EEF3FF] p-4 dark:bg-[#1d2c44]"><b className="flex items-center gap-2"><LineChart className="size-4 text-[#2563EB]" />Desmos</b><p className="mt-1 text-[13.5px] text-ink-2">Graph both lines and click the intersection. Fast for messy decimals and ideal to verify. Always confirm exact values.</p></div>
            </div>
          </Panel>
        </div>
        <div className="grid min-w-0 content-start gap-5">
          <Card className="grid place-items-center gap-2 p-5 text-center"><Ring v={47} size={136} label="skill mastery" /><Tag tone="gold">Developing · sample</Tag><p className="text-[13px] text-ink-2">Pass the knowledge check with 80% to reach Proficient.</p></Card>
          <Panel title="Before you start" icon={<Compass />}>
            <div className="grid gap-2"><Row icon={<CheckCircle2 />} title="Linear functions" meta="68% · ready" done /><Row icon={<CheckCircle2 />} title="Linear equations in two variables" meta="61% · ready" done /></div>
          </Panel>
          <Panel title="Practice this skill" icon={<Target />}>
            <p className="text-[13.5px] text-ink-2">Question Bank has questions tagged to this skill at three difficulty levels.</p>
            <Button variant="outline" className="mt-3 w-full rounded-full">Open in Question Bank</Button>
          </Panel>
        </div>
      </div>
    </div>
  );
}

/* ───────────── S06 Structured learning path ───────────── */
export function S06() {
  const d = D_BY.alg;
  const st = (k: number) => (k < 2 ? "done" : k === 2 ? "now" : k === 3 ? "open" : "lock");
  return (
    <div className="grid gap-5">
      <Hero tone="mint" title="Algebra learning path" sub="A fixed, recommended order through the domain. Each skill ends with a knowledge check that unlocks the next one." art="r/r-hero.webp">
        <div className="flex max-w-md items-center gap-3"><Meter v={40} className="flex-1" /><b className="text-[14px]">2 of 5 skills</b></div>
      </Hero>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Card className="min-w-0 p-5 max-sm:p-4">
          <ol className="relative grid gap-4 before:absolute before:bottom-6 before:left-[19px] before:top-6 before:w-[3px] before:rounded before:bg-line">
            {d.skills.map((s, k) => {
              const x = st(k);
              return (
                <li key={s.id} className="relative flex min-w-0 gap-4">
                  <span className={cn("z-[1] grid size-10 shrink-0 place-items-center rounded-full border-4 border-surface", x === "done" ? "bg-green text-white" : x === "now" ? "bg-gold text-white" : x === "open" ? "bg-mint text-green-ink" : "bg-canvas text-ink-2")}>{x === "done" ? <Check className="size-5" /> : x === "lock" ? <Lock className="size-4" /> : <span className="font-bold">{k + 1}</span>}</span>
                  <div className={cn("min-w-0 flex-1 rounded-2xl border p-4", x === "now" ? "border-gold bg-gold-bg/40" : "border-line", x === "lock" && "opacity-70")}>
                    <div className="flex flex-wrap items-center gap-2"><b className="text-[15.5px]">{s.name}</b>{x === "now" && <Tag tone="gold">You are here</Tag>}</div>
                    <p className="mt-0.5 text-[13px] text-ink-2">{s.lessons} lessons · {s.min} min · ends with a 10-question check</p>
                    {x === "done" && <p className="mt-2 flex items-center gap-1.5 text-[13px] text-green-ink"><Trophy className="size-4" />Check passed · {s.m}%</p>}
                    {x === "now" && <><Meter v={50} className="mt-3" /><Button size="sm" className="mt-3 rounded-full">Continue<ChevronRight /></Button></>}
                    {x === "lock" && <Locked className="mt-2">Pass the previous check to unlock</Locked>}
                  </div>
                </li>
              );
            })}
            <li className="relative flex gap-4"><span className="z-[1] grid size-10 shrink-0 place-items-center rounded-full border-4 border-surface bg-purple text-white"><Flag className="size-4" /></span><div className="flex-1 rounded-2xl border border-dashed border-purple/50 p-4"><b>Domain milestone</b><p className="text-[13px] text-ink-2">A 20-question mixed Algebra test. Earn the Algebra badge.</p></div></li>
          </ol>
        </Card>
        <div className="grid min-w-0 content-start gap-5">
          <Panel title="Path or Smart Path?" icon={<MapIcon />}>
            <p className="text-[13.5px] text-ink-2">This structured path follows the textbook order. <b className="text-ink">My Smart Path</b> reorders lessons around your weakest skills and your test date.</p>
            <Button asChild variant="outline" className="mt-3 w-full rounded-full"><Link to={lc("S07")}>Open My Smart Path</Link></Button>
          </Panel>
          <Panel title="Other paths" icon={<Route />}>
            <div className="grid gap-2">{DOMAINS_S.filter((x) => x.id !== "alg").slice(0, 4).map((x) => <Row key={x.id} icon={<Art src={x.icon} className="size-7" />} title={x.name} meta={`${x.skills.length} skills`} end={<b className="text-[13px]">{avg(x)}%</b>} />)}</div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

/* ───────────── S07 My Smart Path ───────────── */
export function S07() {
  const [mode, setMode] = useState<"today" | "week">("today");
  return (
    <div className="grid gap-5">
      <Head title="My Smart Path" sub="Your next steps, chosen from your diagnostic, recent checks and the time left before your test. Every step says why it is there." actions={<><Button variant="outline" className="rounded-full"><Settings2 />Adjust</Button><Button variant="outline" className="rounded-full"><PauseCircle />Pause path</Button></>} art="r/r-plan.webp" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat icon={<Target />} v="1450" k="Target score" />
        <Stat icon={<CalendarDays />} v="Mar 14" k="Test date · 89 days" tone="blue" />
        <Stat icon={<Clock />} v="45 min" k="Daily goal" tone="gold" />
        <Stat icon={<TrendingUp />} v="+60" k="Projected gain · sample" />
      </div>
      <Seg value={mode} onChange={setMode} items={[["today", "Today"], ["week", "This week"]]} />
      {mode === "today" ? (
        <div className="grid gap-3">
          {[
            { t: "Finish: Solving systems by graphing", k: "Lesson · 12 min", why: "You stopped halfway yesterday. Finishing keeps the method fresh.", icon: <PlayCircle />, tone: "mint" as const, p: "High" as const },
            { t: "Revise: Percentages", k: "Revision · 8 min", why: "Spaced repetition: 7 days since you mastered it. A quick review locks it in.", icon: <Brain />, tone: "gold" as const, p: "Medium" as const },
            { t: "Knowledge check: Systems", k: "Check · 15 min · 10 questions", why: "Passing it raises Systems from Developing to Proficient and unlocks Inequalities.", icon: <Target />, tone: "blue" as const, p: "High" as const },
            { t: "Words in context: tone words", k: "Lesson · 10 min", why: "Balances today's Math focus with a short R&W skill you are close to mastering.", icon: <BookOpen />, tone: "mint" as const, p: "Low" as const },
          ].map((x, k) => (
            <Card key={x.t} className="grid min-w-0 gap-3 p-4 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center">
              <span className="flex items-center gap-3"><span className="grid size-7 place-items-center rounded-full bg-canvas text-[13px] font-bold">{k + 1}</span><span className={cn("grid size-11 place-items-center rounded-2xl [&_svg]:size-5", x.tone === "mint" && "bg-mint text-green-ink", x.tone === "gold" && "bg-gold-bg text-gold-ink", x.tone === "blue" && "bg-[#EAF0FF] text-[#2563EB] dark:bg-[#1d2c44]")}>{x.icon}</span></span>
              <div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><b>{x.t}</b><Tag tone={x.p === "High" ? "err" : x.p === "Medium" ? "gold" : "gray"}>{x.p}</Tag></div><p className="text-[13px] text-ink-2">{x.k}</p><p className="mt-1.5 flex items-start gap-1.5 text-[13px]"><Sparkles className="mt-0.5 size-3.5 shrink-0 text-gold" /><span><b>Why: </b>{x.why}</span></p></div>
              <Button size="sm" className="rounded-full">Start</Button>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="overflow-x-auto p-4">
          <div className="grid min-w-[640px] grid-cols-7 gap-2">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, k) => (
            <div key={d} className={cn("rounded-2xl border p-2.5", k === 2 ? "border-green bg-mint/40" : "border-line")}>
              <b className="text-[13px]">{d}</b>
              {(k === 6 ? [["Rest", "gray"]] : [["Lesson", "mint"], [k % 2 ? "Revision" : "Check", k % 2 ? "gold" : "blue"]]).map(([l, tn]) => <Tag key={l} tone={tn as "mint"} className="mt-1.5 flex w-full justify-center">{l}</Tag>)}
            </div>))}</div>
        </Card>
      )}
      <Panel title="How your path adapts" icon={<Brain />}>
        <div className="grid gap-3 md:grid-cols-3">
          {[["Weakness first", "Skills below 50% with high test weight move up."], ["Spaced revision", "Mastered skills come back after 3, 7 and 21 days."], ["Your calendar", "Never more than your daily goal. Missed days roll forward, they don't pile up."]].map(([t, b]) => <div key={t} className="rounded-2xl bg-canvas p-4"><b className="block">{t}</b><span className="text-[13.5px] text-ink-2">{b}</span></div>)}
        </div>
      </Panel>
    </div>
  );
}
