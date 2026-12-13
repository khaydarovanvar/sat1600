/* W-S23 Mock test selection */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, Calculator, CheckCircle2, CircleCheck, ClipboardList, Clock, Info, Layers, List, Search, Shield, Timer } from "lucide-react";
import { MOCK, mockItems, MODULE, type MockType } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { kv, useEngine } from "@/lib/store";
import { EmptyState, IconBox, Note, PageHeader } from "@/components/common";
import { CheckList } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const TESTS: { id: MockType; n: string; d: string; tab: "full" | "sec"; icon: JSX.Element }[] = [
  { id: "full", n: "full_sat", d: "full_sat_d", tab: "full", icon: <ClipboardList /> },
  { id: "math", n: "math_only", d: "math_only_d", tab: "sec", icon: <Calculator /> },
  { id: "rw", n: "rw_only", d: "rw_only_d", tab: "sec", icon: <BookOpen /> },
];

export default function MockTests() {
  const { t, date } = useT();
  useTitle(t("mk_t"));
  const E = useEngine();
  const nav = useNavigate();
  const [k, setK] = useState("full"), [q, setQ] = useState(""), [ins, setIns] = useState<MockType | null>(null);
  const hm = (m: number) => (m >= 60 ? t("hm", { h: Math.floor(m / 60), m: m % 60 }) : t("h_only", { m }));
  const res = E.mockResults(), ses = kv.get<{ t: MockType; done?: boolean } | null>("mocksess", null), qs = q.trim().toLowerCase();
  const list = TESTS.filter((x) => (qs ? t(x.n).toLowerCase().includes(qs) : k === "full" || x.tab === k));

  return (
    <>
      <PageHeader title={t("mk_t")} sub={t("mk_s")} mascot="gradcap" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs value={k} onValueChange={setK}><TabsList><TabsTrigger value="full">{t("full_len")}</TabsTrigger><TabsTrigger value="sec">{t("sec_tests")}</TabsTrigger></TabsList></Tabs>
        <div className="flex flex-wrap gap-2">
          <div className="relative"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" />
            <Input type="search" aria-label={t("search")} placeholder={t("search_t")} value={q} onChange={(e) => setQ(e.target.value)} className="h-10 w-56 pl-9" /></div>
          <Button variant="outline" size="sm" className="h-10" asChild><Link to="/analytics?tab=mocks"><Clock />{t("history")}</Link></Button>
        </div>
      </div>
      <div className="grid gap-4">
        {list.length ? list.map((x) => {
          const b = MOCK[x.id], items = mockItems(x.id), pmin = b.sections.reduce((a, s) => a + MODULE[s].min, 0);
          const last = res.find((r) => r.t === x.id), inprog = ses?.t === x.id && !ses.done;
          return (
            <Card key={x.id} className="flex gap-4 p-5 max-sm:flex-col">
              <IconBox size="lg" tone={x.id === "rw" ? "purple" : "green"}>{x.icon}</IconBox>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2"><h2 className="font-display text-[19px] font-bold">{t(x.n)}</h2><span className="text-sm text-ink-2">{t(x.d)}</span></div>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-sm [&_span]:flex [&_span]:items-center [&_span]:gap-1.5 [&_svg]:size-4 [&_svg]:text-green-ink">
                  <span><Clock />{hm(b.min)}</span><span><Layers />{t("modules_n", { n: b.mods })}</span><span><List />{t("questions_n", { n: b.q })}</span>
                  <span><Calculator />{t(x.id === "rw" ? "no_calc" : x.id === "math" ? "calc_ok" : "calc_math")}</span>
                </div>
                <p className="mt-1.5 text-xs text-ink-2">{t("preview_struct", { q: items.length, min: pmin })}</p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
                  <span className="flex flex-wrap items-center gap-2 text-sm">{t("last_att", { d: last ? date(last.at) : "—" })}
                    {inprog ? <Badge variant="warn">{t("st_prog")}</Badge> : last ? <Badge><CheckCircle2 />{t("st_done")}</Badge> : <Badge variant="muted">{t("st_not")}</Badge>}</span>
                  {inprog ? <Button size="sm" asChild><Link to={`/mock-test/${x.id}`}>{t("resume_test")}<ArrowRight /></Link></Button>
                    : <Button size="sm" onClick={() => setIns(x.id)}>{t("start_test")}<ArrowRight /></Button>}
                </div>
              </div>
            </Card>
          );
        }) : <Card><EmptyState icon={<Search />} title={t("no_results")} /></Card>}
      </div>
      <Card className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div><h2 className="font-display text-lg font-bold">{t("custom")}</h2><p className="text-sm text-ink-2">{t("custom_s")}</p></div>
          <div className="flex flex-wrap gap-2">
            {([["math", <Calculator />, "math"], ["rw", <BookOpen />, "rw_long"], ["both", <Layers />, "both"]] as const).map(([s, ic, l]) => (
              <Button key={s} size="sm" variant="outline" onClick={() => { kv.set("psub", s); nav("/practice"); }}>{ic}{t(l)}</Button>))}
          </div>
        </div>
        <Note className="mt-3 text-xs">{t("timer_note")}</Note>
      </Card>
      <Dialog open={!!ins} onOpenChange={(o) => !o && setIns(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("instr_t")}</DialogTitle><p className="font-bold">{ins && t(TESTS.find((x) => x.id === ins)!.n)}</p></DialogHeader>
          <CheckList items={[[<Timer />, "instr1"], [<Shield />, "instr2"], [<CircleCheck />, "instr3"], [<Info />, "instr4"]].map(([ic, k2]) => ({ key: k2 as string, icon: <span className="text-green-ink [&_svg]:size-[18px]">{ic}</span>, body: t(k2 as string) }))} />
          <DialogFooter><Button variant="outline" onClick={() => setIns(null)}>{t("cancel")}</Button><Button onClick={() => nav(`/mock-test/${ins}?new=1`)}>{t("begin")}<ArrowRight /></Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
