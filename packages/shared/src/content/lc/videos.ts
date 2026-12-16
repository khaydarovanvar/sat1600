/* Default lesson videos (free Khan Academy videos on YouTube, in English). An admin can replace any of them
   per language from Admin → Lesson videos; those overrides live in Supabase (lc_videos). */
export interface LcVideo { yt: string; title: string; ch: string; mins: number }
const K = "Khan Academy", KS = "Khan Academy SAT";
export const LC_VIDEOS: Record<string, LcVideo> = {
  "a1-l1": { yt: "5FBDqY41GjU", title: "Why we do the same thing to both sides of equations", ch: K, mins: 3 },
  "a1-l2": { yt: "f15zA0PhSek", title: "Solving an equation with variables on both sides", ch: K, mins: 9 },
  "a1-l3": { yt: "qsL_5Y8uWPU", title: "Number of solutions to linear equations", ch: K, mins: 5 },
  "a1-l4": { yt: "xKH1Evwu150", title: "Linear equation word problem", ch: K, mins: 6 },
  "a2-l1": { yt: "MeU-KzdCBps", title: "Introduction to slope", ch: K, mins: 7 },
  "a2-l2": { yt: "IL3UCuXrUzE", title: "Slope-intercept form", ch: K, mins: 9 },
  "a2-l3": { yt: "LtpXvUCrgrM", title: "Slope-intercept form from two points", ch: K, mins: 7 },
  "a2-l4": { yt: "PrjV4zv8Xck", title: "Interpreting slope and y-intercept", ch: K, mins: 2 },
  "a3-l1": { yt: "AOxMJRtoR2A", title: "Two-variable linear equations and their graphs", ch: K, mins: 8 },
  "a3-l2": { yt: "6CFE60iP2Ug", title: "Standard form for linear equations", ch: K, mins: 8 },
  "a3-l3": { yt: "qPx7i1jwXX4", title: "Modeling with linear equations", ch: K, mins: 5 },
  "a4-l1": { yt: "5a6zpfl50go", title: "Solving linear systems by graphing", ch: K, mins: 9 },
  "a4-l2": { yt: "V7H1oUHXPkg", title: "Solving linear systems by substitution", ch: K, mins: 9 },
  "a4-l3": { yt: "VhH2nEDCd68", title: "Solving systems of equations graphically", ch: K, mins: 2 },
  "a4-l4": { yt: "ogEddosP1G8", title: "Number of solutions to a system of equations", ch: K, mins: 6 },
  "a4-l5": { yt: "z1hz8-Kri1E", title: "Systems of equations word problems", ch: K, mins: 6 },
  "a5-l1": { yt: "xOxvyeSl0uA", title: "Multi-step inequalities", ch: K, mins: 8 },
  "a5-l2": { yt: "unSBFwK881s", title: "Introduction to graphing inequalities", ch: K, mins: 8 },
  "a5-l3": { yt: "ysdY1iX_XCs", title: "Two-variable inequalities word problem", ch: K, mins: 4 },
  "i1-l1": { yt: "4swFGRhQoMI", title: "What is a main idea?", ch: K, mins: 5 },
  "i1-l2": { yt: "BIMk-BG9bRI", title: "Central ideas and details: quick example", ch: KS, mins: 3 },
  "i1-l3": { yt: "6TBFyybgsws", title: "Central ideas and details: worked example", ch: KS, mins: 5 },
  "i2-l1": { yt: "_w6_0EXrxDc", title: "Command of evidence: textual (scientific)", ch: KS, mins: 5 },
  "i2-l2": { yt: "blztLTjoRHI", title: "Command of evidence: textual (literary)", ch: KS, mins: 5 },
  "i2-l3": { yt: "r-CT9GdChZA", title: "Command of evidence: quantitative, quick example", ch: KS, mins: 3 },
  "i2-l4": { yt: "LjyPfd5p4pg", title: "Command of evidence: quantitative, worked example", ch: KS, mins: 4 },
  "i3-l1": { yt: "Fu2gUTrd4Ow", title: "How to make inferences", ch: K, mins: 4 },
  "i3-l2": { yt: "tKh_FDpJotk", title: "Inferences: quick example", ch: KS, mins: 7 },
  "i3-l3": { yt: "GlOvyox3KSw", title: "Inferences: worked example", ch: KS, mins: 6 },
};
/** The 11-character video id from a YouTube link (watch, youtu.be, shorts, embed, live) or a bare id. */
export function ytId(s: string): string | null {
  const v = s.trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(v)) return v;
  const m = /(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/.exec(v);
  return m ? m[1] : null;
}
