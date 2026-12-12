/* Which exam the student is preparing for right now. IELTS pages live under /ielts; SAT pages decide "sat";
   shared pages (profile, settings, vocabulary…) keep the last choice. */
export type Exam = "sat" | "ielts";
const SAT = ["/dashboard", "/learn", "/topic", "/lesson", "/practice", "/mock", "/exam", "/solution", "/planner", "/analytics", "/bookmarks", "/mistakes",
  "/leaderboard", "/competitions", "/battle", "/results", "/diagnostic", "/ai-practice", "/similar", "/mistake-intel", "/time-analysis", "/progress", "/study-plan", "/graph-coach"];
export function examFor(path: string, stored: Exam): Exam {
  if (path === "/ielts" || path.startsWith("/ielts/")) return "ielts";
  if (SAT.some((p) => path === p || path.startsWith(p + "/") || path.startsWith(p + "-"))) return "sat";
  return stored === "ielts" ? "ielts" : "sat";
}
