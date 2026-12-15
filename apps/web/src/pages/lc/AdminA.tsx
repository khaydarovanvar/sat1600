/* Learning Center designs, admin screens 01–07 (dashboard, curriculum, domain, skills, lessons, content editor, media). */
import { useState } from "react";
import { AlertTriangle, ArrowDown, ArrowUp, BookOpen, Calculator, Check, ChevronDown, ChevronRight, Copy, Eye, FileVideo, Film, GripVertical, Image as ImageIcon, LineChart, ListChecks, Pencil, Plus, Save, Search, Sigma, Trash2, Type, Upload, Users, Video } from "lucide-react";
import { MathText } from "@/components/MathText";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Head, Meter, Panel, Seg, Stat, Tag } from "./kit";
import { DC, DesmosWorkspace, SplitSolution, SYSTEM_STEPS } from "./math";
import { D_BY, DOMAINS_S } from "./sample";

const Field = ({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) => (
  <label className="grid min-w-0 gap-1.5 text-[13.5px]"><b>{label}</b>{children}{hint && <span className="text-[12px] text-ink-2">{hint}</span>}</label>
);
const St = ({ s }: { s: "Published" | "Draft" | "In review" | "Archived" }) => <Tag tone={s === "Published" ? "mint" : s === "Draft" ? "gray" : s === "In review" ? "gold" : "err"}>{s}</Tag>;

/* ───────────── A01 Dashboard ───────────── */
export function A01() {
  return (
    <div className="grid gap-5">
      <Head title="Learning Center" sub="Content health, the publishing queue and how students use lessons. Sample numbers." actions={<Button className="rounded-full"><Plus />New lesson</Button>} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat icon={<BookOpen />} v="214" k="Lessons · 182 published" /><Stat icon={<ListChecks />} v="29 / 29" k="Skills with content" tone="blue" /><Stat icon={<AlertTriangle />} v="7" k="Validation issues" tone="err" /><Stat icon={<Users />} v="1,240" k="Learners this week" tone="gold" />
      </div>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <Panel title="Coverage by domain" icon={<ListChecks />}>
          <div className="grid gap-2.5">{DOMAINS_S.map((d, k) => { const v = [96, 82, 74, 88, 100, 90, 70, 85][k]; return <div key={d.id} className="grid grid-cols-[minmax(0,170px)_1fr_44px] items-center gap-3 text-[13.5px]"><span className="truncate">{d.name}</span><Meter v={v} /><b className="text-right">{v}%</b></div>; })}</div>
        </Panel>
        <Panel title="Publishing queue" icon={<Eye />} action={<span className="text-[13px] text-ink-2">5 waiting</span>}>
          <div className="grid gap-2">{[["Vertex form of a quadratic", "In review", "2 issues"], ["Graphing inequalities", "In review", "Ready"], ["Cross-text connections 3", "Draft", "—"], ["Circle equations", "In review", "1 issue"]].map(([t, s, v]) => (
            <div key={t} className="flex min-w-0 items-center gap-3 rounded-xl border border-line px-3 py-2.5"><span className="min-w-0 flex-1"><b className="block truncate text-[14px]">{t}</b><span className={cn("text-[12.5px]", v.includes("issue") ? "text-err" : "text-ink-2")}>{v}</span></span><St s={s as "Draft"} /></div>))}</div>
        </Panel>
      </div>
      <Panel title="Lessons that need attention" icon={<AlertTriangle />}>
        <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-[13.5px]"><thead><tr className="border-b border-line text-left text-[12px] text-ink-2"><th className="py-2">Lesson</th><th>Signal</th><th>Completion</th><th>Avg. check</th><th /></tr></thead>
          <tbody>{[["Inferences 2", "High drop-off at section 3", 41, 58], ["Circles 4", "Desmos graph fails to load", 63, 61], ["Boundaries 5", "Check pass rate below 50%", 77, 46]].map(([t, s, c, a]) => <tr key={t as string} className="border-b border-line/60"><td className="py-2.5 font-semibold">{t}</td><td className="text-ink-2">{s}</td><td><Meter v={c as number} className="w-24" /></td><td>{a}%</td><td className="text-right"><Button size="sm" variant="ghost">Open<ChevronRight /></Button></td></tr>)}</tbody></table></div>
      </Panel>
    </div>
  );
}

/* ───────────── A02 Curriculum manager ───────────── */
export function A02() {
  const [open, setOpen] = useState<string[]>(["alg"]);
  return (
    <div className="grid gap-5">
      <Head title="Curriculum manager" sub="Sections, domains and skills in display order. Drag to reorder; changes are drafted until published." actions={<><Button variant="outline" className="rounded-full"><Plus />Domain</Button><Button className="rounded-full"><Save />Publish order</Button></>} />
      {(["math", "rw"] as const).map((sec) => (
        <Panel key={sec} title={sec === "math" ? "Math" : "Reading and Writing"} icon={sec === "math" ? <Sigma /> : <BookOpen />}>
          <div className="grid gap-2">{DOMAINS_S.filter((d) => d.sec === sec).map((d) => { const o = open.includes(d.id); return (
            <div key={d.id} className="min-w-0 rounded-2xl border border-line">
              <div className="flex min-w-0 items-center gap-2 px-3 py-2.5">
                <GripVertical className="size-4 shrink-0 cursor-grab text-ink-2" />
                <button onClick={() => setOpen(o ? open.filter((x) => x !== d.id) : [...open, d.id])} className="flex min-w-0 flex-1 items-center gap-2 text-left" aria-expanded={o}>{o ? <ChevronDown className="size-4" /> : <ChevronRight className="size-4" />}<b className="truncate">{d.name}</b><span className="text-[12.5px] text-ink-2">{d.skills.length} skills</span></button>
                <St s="Published" /><Button size="icon" variant="ghost" aria-label="Edit domain"><Pencil /></Button>
              </div>
              {o && <div className="grid min-w-0 gap-1.5 border-t border-line p-2 pl-9 max-sm:pl-2">{d.skills.map((s, k) => (
                <div key={s.id} className="flex min-w-0 items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-canvas"><GripVertical className="size-4 shrink-0 text-ink-2" /><span className="w-6 text-[12px] text-ink-2">{k + 1}</span><span className="min-w-0 flex-1 truncate text-[14px]">{s.name}</span><span className="text-[12.5px] text-ink-2">{s.lessons} lessons</span><Button size="icon" variant="ghost" aria-label="Move up"><ArrowUp /></Button><Button size="icon" variant="ghost" aria-label="Move down"><ArrowDown /></Button></div>))}
                <Button size="sm" variant="ghost" className="justify-self-start"><Plus />Add skill</Button></div>}
            </div>); })}</div>
        </Panel>))}
    </div>
  );
}

/* ───────────── A03 Domain editor ───────────── */
export function A03() {
  const d = D_BY.alg;
  return (
    <div className="grid gap-5">
      <Head crumbs={["Curriculum", "Math"]} title={`Edit domain: ${d.name}`} actions={<><Button variant="outline" className="rounded-full"><Eye />Preview</Button><Button className="rounded-full"><Save />Save draft</Button></>} />
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Card className="grid min-w-0 gap-4 p-5">
          <div className="grid gap-4 sm:grid-cols-2"><Field label="Name (English)"><Input defaultValue={d.name} /></Field><Field label="Short name"><Input defaultValue={d.short} /></Field></div>
          <div className="grid gap-4 sm:grid-cols-2"><Field label="Name (Russian)" hint="Draft until reviewed"><Input defaultValue="Алгебра" /></Field><Field label="Name (Uzbek)" hint="Draft until reviewed"><Input defaultValue="Algebra" /></Field></div>
          <Field label="Description"><Textarea rows={3} defaultValue={d.desc} /></Field>
          <div className="grid gap-4 sm:grid-cols-3"><Field label="Section"><Input defaultValue="Math" readOnly /></Field><Field label="Test weight"><Input defaultValue="35%" /></Field><Field label="Order"><Input defaultValue="1" type="number" /></Field></div>
        </Card>
        <div className="grid min-w-0 content-start gap-5">
          <Panel title="Visibility">
            <div className="grid gap-3 text-[14px]">{[["Visible to students", true], ["Show in diagnostic", true], ["Desmos lessons enabled", true]].map(([l, v]) => <label key={l as string} className="flex items-center justify-between gap-3">{l}<Switch defaultChecked={v as boolean} /></label>)}</div>
          </Panel>
          <Panel title="Icon"><div className="flex items-center gap-3"><img src="./assets/r/r-calc.webp" alt="" className="size-16 object-contain" /><Button size="sm" variant="outline" className="rounded-full"><Upload />Replace</Button></div></Panel>
        </div>
      </div>
    </div>
  );
}

/* ───────────── A04 Skill manager ───────────── */
export function A04() {
  const [q, setQ] = useState("");
  const all = DOMAINS_S.flatMap((d) => d.skills.map((s) => ({ ...s, d: d.short })));
  const list = all.filter((s) => s.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="grid gap-5">
      <Head title="Skill manager" sub="All 29 skills with difficulty, learning methods and calculator policy." actions={<Button className="rounded-full"><Plus />New skill</Button>} />
      <Card className="flex min-w-0 flex-wrap gap-3 p-3"><div className="relative min-w-[200px] flex-1"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" /><Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search skills" className="h-10 rounded-xl pl-9" /></div></Card>
      <Card className="min-w-0 overflow-x-auto p-0"><table className="w-full min-w-[820px] text-[13.5px]">
        <thead><tr className="border-b border-line text-left text-[12px] text-ink-2"><th className="px-4 py-3">Skill</th><th>Domain</th><th>Difficulty</th><th>Lessons</th><th>Methods</th><th>Calculator</th><th>Status</th><th /></tr></thead>
        <tbody>{list.map((s, k) => <tr key={s.id} className="border-b border-line/60"><td className="px-4 py-2.5 font-semibold">{s.name}</td><td className="text-ink-2">{s.d}</td><td>{s.diff}</td><td>{s.lessons}</td><td className="text-ink-2">{s.methods.length}</td><td>{s.calc ? <Tag tone="blue"><Calculator />Desmos</Tag> : <Tag tone="gray">None</Tag>}</td><td><St s={k % 9 === 4 ? "Draft" : "Published"} /></td><td><Button size="icon" variant="ghost" aria-label={`Edit ${s.name}`}><Pencil /></Button></td></tr>)}</tbody>
      </table></Card>
    </div>
  );
}

/* ───────────── A05 Course & lesson manager ───────────── */
export function A05() {
  const ls: [string, "Video" | "Interactive" | "Text" | "Check", "Published" | "Draft" | "In review", string, number][] = [
    ["What a system of equations means", "Text", "Published", "8 min", 92], ["Solving by substitution", "Text", "Published", "12 min", 88], ["Solving by elimination", "Video", "Published", "12 min", 84],
    ["Solving systems by graphing in Desmos", "Interactive", "Published", "14 min", 79], ["No solution or infinitely many", "Text", "In review", "10 min", 0], ["Word problems that become systems", "Text", "Draft", "15 min", 0], ["SAT traps and shortcuts", "Video", "Draft", "9 min", 0], ["Knowledge check", "Check", "Published", "15 min", 71],
  ];
  const ic = { Video: <Video />, Interactive: <LineChart />, Text: <Type />, Check: <ListChecks /> };
  return (
    <div className="grid gap-5">
      <Head crumbs={["Algebra"]} title="Lessons: Systems of two linear equations" actions={<><Button variant="outline" className="rounded-full"><Copy />Duplicate</Button><Button className="rounded-full"><Plus />New lesson</Button></>} />
      <div className="grid gap-2">{ls.map(([t, ty, s, m, c], k) => (
        <Card key={t} className="grid min-w-0 items-center gap-3 p-3 md:grid-cols-[auto_minmax(0,1fr)_120px_100px_auto]">
          <span className="flex items-center gap-2"><GripVertical className="size-4 text-ink-2" /><span className="grid size-9 place-items-center rounded-xl bg-canvas text-ink-2 [&_svg]:size-4">{ic[ty]}</span></span>
          <span className="min-w-0"><b className="block truncate text-[14.5px]">{k + 1}. {t}</b><span className="text-[12.5px] text-ink-2">{ty} · {m}</span></span>
          <span>{c ? <><Meter v={c} /><span className="text-[11.5px] text-ink-2">{c}% completion</span></> : <span className="text-[12px] text-ink-2">No data yet</span>}</span>
          <St s={s} />
          <span className="flex gap-1"><Button size="icon" variant="ghost" aria-label="Edit"><Pencil /></Button><Button size="icon" variant="ghost" aria-label="Preview"><Eye /></Button></span>
        </Card>))}</div>
    </div>
  );
}

/* ───────────── A06 Lesson content editor ───────────── */
type Block = { id: string; kind: "text" | "math" | "desmos" | "worked" | "tip" };
export function A06() {
  const [blocks, setBlocks] = useState<Block[]>([{ id: "b1", kind: "text" }, { id: "b2", kind: "math" }, { id: "b3", kind: "desmos" }, { id: "b4", kind: "worked" }, { id: "b5", kind: "tip" }]);
  const [sel, setSel] = useState("b3"), [prev, setPrev] = useState(false);
  const [exprs, setExprs] = useState("y=2x+1\nx+y=7\n(2,5)"), [policy, setPolicy] = useState<"allowed" | "hidden">("allowed");
  const names = { text: "Text", math: "Math (LaTeX)", desmos: "Desmos graph", worked: "Desmos worked solution", tip: "SAT tip" };
  const icons = { text: <Type />, math: <Sigma />, desmos: <LineChart />, worked: <ListChecks />, tip: <AlertTriangle /> };
  const bad = exprs.split("\n").filter((l) => l.trim() && (/[+\-*/=]$/.test(l.trim()) || (l.match(/\(/g) || []).length !== (l.match(/\)/g) || []).length));
  const cur = blocks.find((b) => b.id === sel);
  const colors = [DC.GREEN, DC.BLUE, DC.PURPLE, DC.GOLD];
  return (
    <div className="grid gap-5">
      <Head crumbs={["Algebra", "Systems", "Lesson 4"]} title="Solving systems by graphing in Desmos" actions={<><Seg value={prev ? "p" : "e"} onChange={(v) => setPrev(v === "p")} items={[["e", <><Pencil />Edit</>], ["p", <><Eye />Preview</>]]} /><Button className="rounded-full"><Save />Save draft</Button></>} />
      <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
        <Card className="h-fit min-w-0 p-3">
          <p className="mb-2 px-1 text-[12px] font-bold uppercase tracking-wide text-ink-2">Blocks</p>
          <div className="grid gap-1.5">{blocks.map((b) => <button key={b.id} onClick={() => setSel(b.id)} className={cn("flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-[13.5px] [&_svg]:size-4", sel === b.id ? "bg-mint font-semibold text-green-ink" : "hover:bg-canvas")}><GripVertical className="text-ink-2" />{icons[b.kind]}{names[b.kind]}</button>)}</div>
          <div className="mt-3 grid grid-cols-2 gap-1.5 border-t border-line pt-3">{(Object.keys(names) as Block["kind"][]).map((k) => <Button key={k} size="sm" variant="outline" className="h-auto justify-start whitespace-normal py-1.5 text-left text-[12px]" onClick={() => { const id = `b${Date.now()}`; setBlocks([...blocks, { id, kind: k }]); setSel(id); }}><Plus />{names[k]}</Button>)}</div>
        </Card>
        <div className="min-w-0">
          {cur?.kind === "desmos" && (prev
            ? <DesmosWorkspace id="lc-adm-prev" exprs={exprs.split("\n").filter((l) => l.trim()).map((l, k) => ({ id: `e${k}`, latex: l.trim(), color: colors[k % 4] }))} bounds={{ left: -3, right: 8, bottom: -2, top: 10 }} height={420} />
            : <Card className="grid min-w-0 gap-4 p-5">
                <h2 className="flex items-center gap-2 font-display text-[17px] font-extrabold"><LineChart className="size-5 text-[#2563EB]" />Desmos graph block</h2>
                <Field label="Expressions (one per line, Desmos LaTeX)" hint="Colours are assigned in order: green, blue, purple, gold."><Textarea rows={5} value={exprs} onChange={(e) => setExprs(e.target.value)} className="font-mono" /></Field>
                {bad.length > 0 && <p role="alert" className="flex items-start gap-2 rounded-xl bg-err-bg px-3 py-2 text-[13px] text-err"><AlertTriangle className="mt-0.5 size-4 shrink-0" />Check: {bad.join(", ")} — looks incomplete. It will block publishing.</p>}
                <div className="grid gap-4 sm:grid-cols-4">{["Left −3", "Right 8", "Bottom −2", "Top 10"].map((b) => <Field key={b} label={b.split(" ")[0]}><Input defaultValue={b.split(" ")[1].replace("−", "-")} type="number" /></Field>)}</div>
                <Field label="Calculator policy"><Seg value={policy} onChange={setPolicy} items={[["allowed", "Show graph"], ["hidden", "Hide in no-calculator mode"]]} /></Field>
                <Field label="Key insight (shown under the graph)"><Input defaultValue="Click the purple point: it is the solution (2, 5)." /></Field>
                <label className="flex items-center gap-3 text-[14px]"><Switch defaultChecked />Mark decimal results as approximate</label>
              </Card>)}
          {cur?.kind === "worked" && (prev
            ? <Card className="min-w-0 p-5"><SplitSolution id="lc-adm-worked" steps={SYSTEM_STEPS} bounds={{ left: -3, right: 8, bottom: -2, top: 10 }} /></Card>
            : <Card className="grid min-w-0 gap-3 p-5">
                <h2 className="flex items-center gap-2 font-display text-[17px] font-extrabold"><ListChecks className="size-5 text-green" />Desmos worked solution</h2>
                <p className="text-[13.5px] text-ink-2">Each step pairs the algebra with the graph state students see when they select it. Graph states add up.</p>
                {SYSTEM_STEPS.map((s, k) => (
                  <div key={k} className="grid min-w-0 gap-2 rounded-2xl border border-line p-3 md:grid-cols-[28px_minmax(0,1fr)_minmax(0,1fr)]">
                    <span className="grid size-7 place-items-center rounded-full bg-canvas text-[12px] font-bold">{k + 1}</span>
                    <div className="grid min-w-0 gap-1.5"><Input defaultValue={s.tex} className="font-mono text-[12.5px]" aria-label={`Step ${k + 1} algebra`} /><MathText className="overflow-x-auto text-[14px]" text={`\\(${s.tex}\\)`} /></div>
                    <div className="grid min-w-0 gap-1.5"><Input defaultValue={s.graph.map((g) => g.latex).join(" ; ") || "(no change)"} className="font-mono text-[12.5px]" aria-label={`Step ${k + 1} graph`} /><span className="truncate text-[12px] text-ink-2">{s.insight}</span></div>
                  </div>))}
                <Button size="sm" variant="outline" className="justify-self-start rounded-full"><Plus />Add step</Button>
              </Card>)}
          {cur && !["desmos", "worked"].includes(cur.kind) && <Card className="grid gap-3 p-5"><h2 className="font-display text-[17px] font-extrabold">{names[cur.kind]} block</h2><Textarea rows={6} defaultValue={cur.kind === "math" ? "\\begin{cases} y = 2x + 1 \\\\ x + y = 7 \\end{cases}" : cur.kind === "tip" ? "If the intersection looks like (2.33, 4.67), solve algebraically for the exact fraction." : "Each linear equation is a line. A point that lies on both lines makes both equations true."} className={cn(cur.kind === "math" && "font-mono")} /><p className="text-[12.5px] text-ink-2">English text. Russian and Uzbek versions are edited in the Translations tab.</p></Card>}
          <div className="mt-3 flex flex-wrap justify-end gap-2"><Button variant="ghost" className="text-err" onClick={() => { setBlocks(blocks.filter((b) => b.id !== sel)); setSel(blocks[0]?.id ?? ""); }}><Trash2 />Delete block</Button></div>
        </div>
      </div>
    </div>
  );
}

/* ───────────── A07 Media library ───────────── */
export function A07() {
  const [kind, setKind] = useState<"all" | "video" | "image" | "graph">("all");
  const items: [string, "video" | "image" | "graph", string, number][] = [["systems-11min.mp4", "video", "11:02 · 84 MB", 3], ["substitution-steps.png", "image", "1600×900", 2], ["system-intersection.desmos", "graph", "3 expressions", 4], ["vertex-form-sliders.desmos", "graph", "4 expressions", 1], ["circle-unit.svg", "image", "vector", 0], ["inequalities-intro.mp4", "video", "6:40 · 52 MB", 1]];
  const ic = { video: <FileVideo />, image: <ImageIcon />, graph: <LineChart /> };
  return (
    <div className="grid gap-5">
      <Head title="Media library" sub="Videos, images and saved Desmos graphs used in lessons." actions={<Button className="rounded-full"><Upload />Upload</Button>} />
      <Card className="flex min-w-0 flex-wrap items-center gap-3 p-3"><div className="relative min-w-[200px] flex-1"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" /><Input placeholder="Search media" className="h-10 rounded-xl pl-9" /></div><Seg value={kind} onChange={setKind} items={[["all", "All"], ["video", <><Film />Videos</>], ["image", <><ImageIcon />Images</>], ["graph", <><LineChart />Graphs</>]]} /></Card>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{items.filter((x) => kind === "all" || x[1] === kind).map(([n, k, m, u]) => (
        <Card key={n} className="min-w-0 overflow-hidden p-0">
          <div className={cn("grid h-32 place-items-center [&_svg]:size-10", k === "video" ? "bg-deep text-white/80" : k === "graph" ? "bg-[#EEF3FF] text-[#2563EB] dark:bg-[#1d2c44]" : "bg-canvas text-ink-2")}>{ic[k]}</div>
          <div className="flex min-w-0 items-center gap-2 p-3"><span className="min-w-0 flex-1"><b className="block truncate text-[13.5px]">{n}</b><span className="text-[12px] text-ink-2">{m} · {u ? `used in ${u} lesson${u > 1 ? "s" : ""}` : "unused"}</span></span>{!u && <Button size="icon" variant="ghost" aria-label="Delete"><Trash2 /></Button>}{u > 0 && <Check className="size-4 text-green" />}</div>
        </Card>))}</div>
    </div>
  );
}
