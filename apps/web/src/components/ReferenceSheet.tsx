/* The SAT Math reference sheet: the standard area, volume and triangle facts students may look up during
 * the test. Figures are drawn here as simple SVG; formulas render with KaTeX. */
import { MathText } from "@/components/MathText";
import { useT } from "@/lib/hooks";

const S = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const L = { fontSize: 15, fontStyle: "italic", fontFamily: "KaTeX_Math, 'Times New Roman', serif", fill: "currentColor" };

function Fig({ children, f, w = 120 }: { children: React.ReactNode; f: string[]; w?: number }) {
  return (
    <figure className="flex min-w-0 flex-col items-center gap-2">
      <svg viewBox={`0 0 ${w} 96`} className="h-[88px] w-auto max-w-full" aria-hidden="true">{children}</svg>
      <figcaption className="grid justify-items-center gap-0.5 text-[15px]">{f.map((x) => <MathText key={x} text={`\\(${x}\\)`} />)}</figcaption>
    </figure>
  );
}

export function ReferenceSheet() {
  const { t } = useT();
  return (
    <div className="text-ink">
      <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
        <Fig f={["A=\\pi r^2", "C=2\\pi r"]}>
          <circle cx="60" cy="48" r="38" {...S} /><circle cx="60" cy="48" r="3" fill="currentColor" /><path d="M60 48H98" {...S} /><text x="76" y="42" {...L}>r</text>
        </Fig>
        <Fig f={["A=\\ell w"]}>
          <rect x="18" y="26" width="84" height="46" {...S} /><text x="57" y="20" {...L}>ℓ</text><text x="107" y="54" {...L}>w</text>
        </Fig>
        <Fig f={["A=\\tfrac12 bh"]}>
          <path d="M14 82L106 82L52 14Z" {...S} /><path d="M52 14V82" {...S} strokeDasharray="4 3" /><path d="M52 74H60V82" {...S} />
          <text x="56" y="48" {...L}>h</text><text x="56" y="96" {...L}>b</text>
        </Fig>
        <Fig f={["c^2=a^2+b^2"]}>
          <path d="M22 14V82H106Z" {...S} /><path d="M22 72H32V82" {...S} />
          <text x="8" y="52" {...L}>b</text><text x="60" y="96" {...L}>a</text><text x="68" y="42" {...L}>c</text>
        </Fig>
        <figure className="col-span-2 flex min-w-0 flex-col items-center gap-2 sm:col-span-1 lg:col-span-1">
          <svg viewBox="0 0 250 96" className="h-[88px] w-auto max-w-full" aria-hidden="true">
            <path d="M8 80H112V18Z" {...S} /><path d="M102 80V70H112" {...S} />
            <text x="40" y="44" {...L}>2x</text><text x="116" y="54" {...L}>x</text><text x="44" y="96" {...L} fontSize={13}>x√3</text>
            <text x="22" y="76" fontSize={11} fill="currentColor">30°</text><text x="88" y="34" fontSize={11} fill="currentColor">60°</text>
            <path d="M150 80H226V18Z" {...S} /><path d="M216 80V70H226" {...S} />
            <text x="172" y="44" {...L} fontSize={13}>s√2</text><text x="230" y="54" {...L}>s</text><text x="184" y="96" {...L}>s</text>
            <text x="162" y="76" fontSize={11} fill="currentColor">45°</text><text x="204" y="34" fontSize={11} fill="currentColor">45°</text>
          </svg>
          <figcaption className="text-[14px] font-medium">{t("ref_special")}</figcaption>
        </figure>

        <Fig f={["V=\\ell wh"]}>
          <path d="M14 40H80V84H14Z M14 40L36 20H102L80 40 M102 20V64L80 84" {...S} />
          <text x="44" y="96" {...L}>ℓ</text><text x="94" y="84" {...L}>w</text><text x="106" y="44" {...L}>h</text>
        </Fig>
        <Fig f={["V=\\pi r^2h"]}>
          <ellipse cx="56" cy="20" rx="40" ry="12" {...S} /><path d="M16 20V76M96 20V76" {...S} /><path d="M16 76A40 12 0 0 0 96 76" {...S} />
          <path d="M56 20H96" {...S} /><text x="72" y="16" {...L}>r</text><text x="102" y="52" {...L}>h</text>
        </Fig>
        <Fig f={["V=\\tfrac43\\pi r^3"]}>
          <circle cx="60" cy="48" r="38" {...S} /><ellipse cx="60" cy="48" rx="38" ry="11" {...S} strokeDasharray="4 3" />
          <circle cx="60" cy="48" r="3" fill="currentColor" /><path d="M60 48H98" {...S} /><text x="76" y="42" {...L}>r</text>
        </Fig>
        <Fig f={["V=\\tfrac13\\pi r^2h"]}>
          <path d="M60 8L22 78M60 8L98 78" {...S} /><ellipse cx="60" cy="78" rx="38" ry="11" {...S} />
          <path d="M60 8V78H98" {...S} strokeDasharray="4 3" /><text x="64" y="50" {...L}>h</text><text x="76" y="74" {...L}>r</text>
        </Fig>
        <Fig f={["V=\\tfrac13 \\ell wh"]}>
          <path d="M62 8L16 70L80 84L106 62Z M62 8L80 84" {...S} /><path d="M16 70L42 54H106M42 54L62 8" {...S} strokeDasharray="4 3" />
          <path d="M62 8V66" {...S} strokeDasharray="4 3" /><text x="66" y="44" {...L}>h</text><text x="42" y="92" {...L}>ℓ</text><text x="100" y="80" {...L}>w</text>
        </Fig>
      </div>
      <ul className="mt-6 grid gap-1 text-[15px] leading-relaxed">
        <li>{t("ref_f1")}</li>
        <li>{t("ref_f2")}</li>
        <li>{t("ref_f3")}</li>
      </ul>
    </div>
  );
}
