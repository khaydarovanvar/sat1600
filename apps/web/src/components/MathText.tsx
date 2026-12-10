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
/** For text typed by admins: all HTML is escaped first; only math (\( ... \)), line breaks and bare <b>, <i>, <u>, <br> tags (no attributes) are rendered. */
export const SafeMathText = memo(function SafeMathText({ text, className, as: Tag = "span" }: Props) {
  const html = esc(text).replace(/\\\((.+?)\\\)/g, (_, tex: string) =>
    katex.renderToString(tex.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'"), { throwOnError: false, output: "html", trust: false }),
  ).replace(/&lt;(\/?)(b|i|u|br)&gt;/g, "<$1$2>").replace(/\n/g, "<br>");
  return <Tag className={cn("rich", className)} dangerouslySetInnerHTML={{ __html: html }} />;
});
/** True when the TeX renders without errors. */
export function texOk(tex: string) {
  try { katex.renderToString(tex, { throwOnError: true }); return true; } catch { return false; }
}
