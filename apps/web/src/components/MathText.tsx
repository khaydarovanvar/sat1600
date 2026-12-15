import { memo } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import { cn } from "@/lib/utils";

/** Renders question-bank text: math between \( and \) via KaTeX, plus the bank's small inline markup
 *  (<b>, <i>, <br>, blank lines). Only used for SAT1600's own content, never for user input. */
function toHtml(text: string) {
  return text.replace(/\\\((.+?)\\\)/g, (_, tex: string) =>
    katex.renderToString(tex, { throwOnError: false, output: "html" }),
  );
}

type Props = { text: string; className?: string; as?: "span" | "div" | "p" };

export const MathText = memo(function MathText({ text, className, as: Tag = "span" }: Props) {
  return <Tag className={cn("rich", className)} dangerouslySetInnerHTML={{ __html: toHtml(text) }} />;
});

/** Plain-text version for search, aria labels and titles. */
export const plainText = (s: string) =>
  s.replace(/\\\((.+?)\\\)/g, "$1").replace(/\\frac\{(.+?)\}\{(.+?)\}/g, "$1/$2").replace(/\\(times|cdot)/g, "×").replace(/\\div/g, "÷")
    .replace(/\\pi/g, "π").replace(/\^2/g, "²").replace(/\^3/g, "³").replace(/\\[a-z]+/g, "").replace(/[{}]/g, "").replace(/<[^>]+>/g, "");

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const MATH = /\\\(([\s\S]+?)\\\)/g;
/** Text outside math. Some imported questions store line breaks as the characters "\n" or as a
 *  LaTeX "\\" between lines; outside math neither can mean anything else, so both become breaks. */
const textHtml = (s: string) =>
  esc(s.replace(/\\\\|\\n/g, "\n")).replace(/&lt;(\/?)(b|i|u|br)&gt;/g, "<$1$2>").replace(/\n/g, "<br>");
/** For text typed by admins: all HTML is escaped first; only math (\( ... \)), line breaks and bare <b>, <i>, <u>, <br> tags (no attributes) are rendered.
 *  Line breaks are turned into <br> only in the text between formulas: KaTeX's own output (the square-root sign is an
 *  SVG path with newlines in it) must never be touched, or every radical disappears. */
export function safeMathHtml(raw: string) {
  // a few imported questions double the backslash of a delimiter ("\\\\(x\\\\)"); a "\\\\" right after "\\)" is a line break, so it is left alone
  const text = raw.replace(/(?<!\\)\\\\([()])/g, "\\$1");
  let out = "", last = 0;
  for (const m of text.matchAll(MATH)) {
    out += textHtml(text.slice(last, m.index));
    out += katex.renderToString(m[1], { throwOnError: false, output: "html", trust: false });
    last = (m.index ?? 0) + m[0].length;
  }
  return out + textHtml(text.slice(last));
}
export const SafeMathText = memo(function SafeMathText({ text, className, as: Tag = "span" }: Props) {
  return <Tag className={cn("rich", className)} dangerouslySetInnerHTML={{ __html: safeMathHtml(text) }} />;
});
/** True when the TeX renders without errors. */
export function texOk(tex: string) {
  try { katex.renderToString(tex, { throwOnError: true }); return true; } catch { return false; }
}
