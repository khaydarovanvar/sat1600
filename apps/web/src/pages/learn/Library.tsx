/* My library: saved lessons, notes, activity history and the formula sheet. */
import { useState } from "react";
import { Link } from "react-router-dom";
import { Bookmark, BookOpen, ClipboardCheck, Dumbbell, History, NotebookPen, Sigma, CalendarClock, Trash2 } from "lucide-react";
import { LC_SKILL, LC_SLOT, lcSetNote, lcToggleSaved, type L3 } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { MathText } from "@/components/MathText";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Head, Seg, Tag } from "../lc/kit";
import { ExploreDesmos, DC } from "../lc/math";
import { Crumb, lessonPath, skillPath, useLc } from "./common";

type Tab = "saved" | "notes" | "hist" | "formulas";
const T = (en: string, ru: string, uz: string): L3 => ({ en, ru, uz });
const FORMULAS: { tex: string; name: L3; note: L3; skill: string; graph?: string[] }[] = [
  { tex: "m = \\frac{y_2 - y_1}{x_2 - x_1}", name: T("Slope from two points", "Наклон по двум точкам", "Ikki nuqta bo‘yicha qiyalik"), note: T("Rise over run. Order of the points doesn't matter, as long as it is the same on top and bottom.", "Подъём делить на сдвиг. Порядок точек не важен, если он одинаков сверху и снизу.", "Ko‘tarilish bo‘lingan siljish. Nuqtalar tartibi muhim emas, faqat surat va maxrajda bir xil bo‘lsin."), skill: "a2" },
  { tex: "y = mx + b", name: T("Slope-intercept form", "Уравнение с угловым коэффициентом", "Burchak koeffitsiyentli shakl"), note: T("m is the slope (rate of change), b is the y-intercept (starting value).", "m — наклон (скорость изменения), b — пересечение с осью y (начальное значение).", "m — qiyalik (o‘zgarish tezligi), b — y o‘qi bilan kesishish (boshlang‘ich qiymat)."), skill: "a2", graph: ["y=2x+1"] },
  { tex: "y - y_1 = m(x - x_1)", name: T("Point-slope form", "Уравнение через точку и наклон", "Nuqta va qiyalik shakli"), note: T("Use it when you know one point and the slope.", "Используйте, когда известны точка и наклон.", "Bitta nuqta va qiyalik ma’lum bo‘lganda ishlating."), skill: "a2", graph: ["y-3=2(x-1)", "(1,3)"] },
  { tex: "Ax + By = C", name: T("Standard form", "Стандартная форма", "Standart shakl"), note: T("Slope is \\(-\\tfrac{A}{B}\\); x-intercept \\(\\tfrac{C}{A}\\); y-intercept \\(\\tfrac{C}{B}\\).", "Наклон \\(-\\tfrac{A}{B}\\); пересечение с осью x — \\(\\tfrac{C}{A}\\); с осью y — \\(\\tfrac{C}{B}\\).", "Qiyalik \\(-\\tfrac{A}{B}\\); x o‘qi bilan kesishish \\(\\tfrac{C}{A}\\); y o‘qi bilan \\(\\tfrac{C}{B}\\)."), skill: "a3", graph: ["2x+3y=12"] },
  { tex: "m_1 = m_2", name: T("Parallel lines", "Параллельные прямые", "Parallel to‘g‘ri chiziqlar"), note: T("Same slope, different intercepts: a system with these lines has no solution.", "Одинаковый наклон, разные свободные члены: такая система не имеет решений.", "Qiyalik bir xil, ozod hadlar har xil: bunday sistema yechimga ega emas."), skill: "a4", graph: ["y=2x+3", "y=2x-1"] },
  { tex: "m_1 \\cdot m_2 = -1", name: T("Perpendicular lines", "Перпендикулярные прямые", "Perpendikulyar to‘g‘ri chiziqlar"), note: T("Slopes are negative reciprocals, like 2 and \\(-\\tfrac{1}{2}\\).", "Наклоны — обратные числа с противоположным знаком, например 2 и \\(-\\tfrac{1}{2}\\).", "Qiyaliklar qarama-qarshi ishorali teskari sonlar, masalan 2 va \\(-\\tfrac{1}{2}\\)."), skill: "a2", graph: ["y=2x", "y=-0.5x"] },
  { tex: "\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\ne \\frac{c_1}{c_2}", name: T("System with no solution", "Система без решений", "Yechimsiz sistema"), note: T("If the constants follow the same ratio too, the system has infinitely many solutions.", "Если и свободные члены в том же отношении — решений бесконечно много.", "Agar ozod hadlar ham shu nisbatda bo‘lsa — yechimlar cheksiz ko‘p."), skill: "a4" },
  { tex: "-x > 3 \\;\\Rightarrow\\; x < -3", name: T("Flip the inequality sign", "Смена знака неравенства", "Tengsizlik belgisini almashtirish"), note: T("Multiplying or dividing both sides by a negative number reverses the sign.", "При умножении или делении обеих частей на отрицательное число знак меняется.", "Ikkala tomonni manfiy songa ko‘paytirish yoki bo‘lishda belgi teskarisiga o‘zgaradi."), skill: "a5" },
];

export default function LcLibrary() {
  const { t, l3, date } = useT();
  useTitle(t("lcy_t"));
  const { E, s } = useLc();
  const [tab, setTab] = useState<Tab>("saved");
  const notes = Object.entries(s.notes).sort((a, b) => b[1].at - a[1].at);
  const hist = [...s.hist].reverse().slice(0, 60);
  const label = (ref: string) => LC_SLOT[ref] ? l3(LC_SLOT[ref].title) : LC_SKILL[ref] ? l3(LC_SKILL[ref].name) : ref;
  const linkOf = (ref: string) => LC_SLOT[ref] ? lessonPath(ref) : LC_SKILL[ref] ? skillPath(ref) : "/learn";
  const HI = { lesson: <BookOpen />, check: <ClipboardCheck />, guided: <Dumbbell />, rev: <CalendarClock /> };

  return (
    <div className="grid min-w-0 gap-5">
      <div>
        <Crumb items={[{ to: "/learn", label: t("lc_t") }, { label: t("lcy_t") }]} />
        <Head title={t("lcy_t")} sub={t("lcy_sub")} art="r/r-books.webp" />
      </div>
      <Seg value={tab} onChange={setTab} items={[["saved", <><Bookmark />{t("lcy_saved")}</>], ["notes", <><NotebookPen />{t("lcy_notes")}</>], ["hist", <><History />{t("lcy_hist")}</>], ["formulas", <><Sigma />{t("lcy_formulas")}</>]]} />

      {tab === "saved" && (s.saved.length ? (
        <div className="grid min-w-0 gap-2.5 md:grid-cols-2">{s.saved.filter((id) => LC_SLOT[id]).map((id) => (
          <Card key={id} className="flex min-w-0 items-center gap-3 p-3.5">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mint text-green-ink"><BookOpen className="size-5" /></span>
            <Link to={lessonPath(id)} className="min-w-0 flex-1 hover:underline"><b className="block truncate text-[15px]">{label(id)}</b><span className="block truncate text-[13px] text-ink-2">{l3(LC_SKILL[LC_SLOT[id].skill].name)}</span></Link>
            {s.les[id]?.done && <Tag>{t("lcl_completed")}</Tag>}
            <Button size="icon" variant="ghost" aria-label={t("lcy_unsave")} onClick={() => lcToggleSaved(E, id)}><Trash2 /></Button>
          </Card>))}</div>
      ) : <Empty text={t("lcy_saved_none")} />)}

      {tab === "notes" && (notes.length ? (
        <div className="grid min-w-0 gap-3 md:grid-cols-2">{notes.map(([k, n]) => (
          <Card key={k} className="grid min-w-0 gap-2 p-4">
            <div className="flex items-center gap-2"><Link to={linkOf(k)} className="min-w-0 flex-1 truncate font-bold hover:underline">{label(k)}</Link><span className="shrink-0 text-[12px] text-ink-2">{date(n.at, { day: "numeric", month: "short" })}</span></div>
            <p className="whitespace-pre-wrap break-words text-[14px] text-ink-2">{n.text}</p>
            <Button size="sm" variant="ghost" className="justify-self-start rounded-full" onClick={() => lcSetNote(E, k, "")}><Trash2 />{t("lcy_delete")}</Button>
          </Card>))}</div>
      ) : <Empty text={t("lcy_notes_none")} />)}

      {tab === "hist" && (hist.length ? (
        <Card className="min-w-0 p-2">
          <ul className="divide-y divide-line">{hist.map((h, i) => (
            <li key={i}><Link to={linkOf(h.ref)} className="flex min-w-0 items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-canvas">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-canvas text-ink-2 [&_svg]:size-4">{HI[h.k]}</span>
              <span className="min-w-0 flex-1"><b className="block truncate text-[14.5px]">{label(h.ref)}</b><span className="text-[12.5px] text-ink-2">{t("lcy_k_" + h.k)}</span></span>
              {h.n != null && <Tag tone="gray">{h.c}/{h.n}</Tag>}
              <span className="shrink-0 text-[12px] text-ink-2">{date(h.at, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</span>
            </Link></li>))}</ul>
        </Card>
      ) : <Empty text={t("lcy_hist_none")} />)}

      {tab === "formulas" && (
        <div className="grid min-w-0 gap-3 md:grid-cols-2">{FORMULAS.map((f, i) => (
          <Card key={i} className="grid min-w-0 content-start gap-2 p-4">
            <div className="flex items-center gap-2"><b className="min-w-0 flex-1 text-[15px]">{l3(f.name)}</b><Link to={skillPath(f.skill)}><Tag tone="gray">{l3(LC_SKILL[f.skill].name)}</Tag></Link></div>
            <div className="overflow-x-auto rounded-xl bg-canvas px-3 py-3 text-center"><MathText text={`\\(\\displaystyle ${f.tex}\\)`} className="text-[19px]" /></div>
            <MathText as="p" text={l3(f.note)} className="text-[13.5px] text-ink-2" />
            {f.graph && <div><ExploreDesmos id={`lcf-${i}`} exprs={f.graph.map((x, k) => ({ id: `f${i}_${k}`, latex: x, color: [DC.GREEN, DC.BLUE][k % 2] }))} /></div>}
          </Card>))}
          <p className="text-[13px] text-ink-2 md:col-span-2">{t("lcy_formulas_note")}</p>
        </div>
      )}
    </div>
  );
}

function Empty({ text }: { text: string }) {
  const { t } = useT();
  return (
    <Card className="grid place-items-center gap-3 px-6 py-12 text-center">
      <p className="max-w-md text-ink-2">{text}</p>
      <Button asChild className="rounded-full"><Link to="/learn">{t("lcy_explore")}</Link></Button>
    </Card>
  );
}
