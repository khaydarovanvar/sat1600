/* Index of every built screen, for reviewing the design. */
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Trash2 } from "lucide-react";
import { useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { LanguageMenu, Logo } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const SCREENS: [string, string, string][] = [
  ["W-S01", "Welcome / Landing", "/"], ["W-S02", "Language Selection", "/language"], ["W-S03", "Registration", "/register"], ["W-S04", "Login", "/login"],
  ["W-S05", "Password Recovery", "/forgot"], ["W-S06", "Target Score Setup", "/onboarding/target"], ["W-S07", "SAT Exam Date", "/onboarding/exam-date"],
  ["W-S08", "Study Routine", "/onboarding/routine"], ["W-S09", "Diagnostic Test Intro", "/diagnostic"], ["W-S10", "Diagnostic Test", "/diagnostic/test?scope=both"],
  ["W-S11", "Diagnostic Results", "/results"], ["W-S12", "Student Dashboard", "/dashboard"], ["W-S13", "Learning Center", "/learn"], ["W-S14", "SAT Math", "/learn/math"],
  ["W-S15", "SAT Reading & Writing", "/learn/rw"], ["W-S16", "Topic Detail", "/topic/a1"], ["W-S17", "Lesson Player", "/lesson/a1-2"], ["W-S18", "Question Practice", "/practice"],
  ["W-S19", "Explanation & AI Tutor", "/solution"], ["W-S20", "Mistake Review", "/mistakes"], ["W-S21", "Bookmarks", "/bookmarks"], ["W-S22", "Study Planner", "/planner"],
  ["W-S23", "Mock Test Selection", "/mock-tests"], ["W-S24", "Digital SAT Mock Test", "/mock-test/math"], ["W-S25", "Mock Test Results", "/mock-results"],
  ["W-S26", "Vocabulary", "/vocabulary"], ["W-S27", "Flashcards", "/flashcards"], ["W-S28", "Progress Analytics", "/analytics"], ["W-S38", "Profile", "/profile"], ["W-S39", "Settings", "/settings"],
  ["W-S40", "Subscription", "/subscription"], ["W-S41", "Notifications", "/notifications"], ["W-S42", "Install / Offline Library", "/offline"],
  ["W-S43", "Edit Profile", "/profile/edit"], ["W-S44", "Offline Downloads", "/downloads"],
  ["W-S45", "Help & Support", "/help"], ["W-S46", "Support Chat", "/support/SAT-1042"], ["AI-01", "Mock Test Lobby", "/mock-lobby"],
  ["AI-02", "Exam Instructions & Check", "/exam-check/full"], ["AI-03", "Timed Exam Workspace", "/exam/full"], ["AI-04", "Review & Submit", "/exam-review"],
  ["AI-05", "Mock Results", "/exam-results"], ["AI-06", "AI Exam Analysis", "/exam-analysis"], ["AI-07", "Question Review + AI Tutor", "/exam-question-review"],
  ["AI-08", "AI Practice Setup", "/ai-practice"], ["AI-09", "AI Practice Session", "/ai-session"],
  ["AI-10", "Mistake Intelligence", "/mistake-intel"], ["AI-11", "Time Management Analysis", "/time-analysis"], ["AI-12", "Graphing AI Coach", "/graph-coach"], ["AI-13", "Similar Question Set", "/similar"],
  ["AI-14", "Personalized Study Plan", "/study-plan"], ["AI-15", "Multi-Test Progress", "/progress"], ["AI-16", "AI Learning History", "/ai-history"],
  ["W-A01", "Admin Dashboard", "/admin"], ["W-A02", "Student Management", "/admin/students"],
  ["W-A03", "Question Bank", "/admin/questions"], ["W-A04", "Question Editor", "/admin/questions/m0"], ["W-A05", "Course Management", "/admin/courses"],
  ["W-A06", "Lesson Editor", "/admin/lessons/a1-1"], ["W-A07", "Video Management", "/admin/videos"],
  ["W-A08", "Translation Management", "/admin/translations"], ["W-A09", "Mock Test Builder", "/admin/mock-tests"], ["W-A11", "Subscription Management", "/admin/subscriptions"],
  ["W-A12", "Admin Analytics", "/admin/analytics"], ["W-A13", "Admin Center", "/admin/center"],
  ["W-A14", "User Roles & Accounts", "/admin/staff"], ["W-A15", "Role Permissions", "/admin/roles"], ["W-A16", "Audit Logs", "/admin/audit"],
  ["W-A17", "Support Tickets", "/admin/support"], ["W-A18", "Payment Details", "/admin/payments"],
  ["W-A19", "Notification Management", "/admin/notifications"], ["W-A20", "AI Tutor Configuration", "/admin/ai-tutor"], ["W-A21", "Desmos Settings", "/admin/desmos"],
  ["W-A22", "Platform Settings", "/admin/settings"], ["W-A23", "System & Maintenance", "/admin/system"],
  ["W-A24", "Integrations", "/admin/integrations"], ["AI-A01", "Exam Blueprint Builder", "/admin/blueprints"], ["AI-A02", "Mock Test Assembly", "/admin/assembly"],
  ["LC", "Learning Center design gallery (41 screens)", "/lc-design"], ["LC-A", "Learning Center admin designs", "/admin/lc-design"],
  ["AI-A03", "AI Tutor Configuration", "/admin/ai-tutor"], ["AI-A04", "AI Output QA Queue", "/admin/ai-qa"],
  ["AI-A05", "Mistake Taxonomy & Skill Map", "/admin/taxonomy"], ["AI-A06", "Similar-Question Review", "/admin/similar"],
  ["AI-A07", "AI Usage & Cost Dashboard", "/admin/ai-usage"], ["AI-A08", "Exam Integrity & Audit", "/admin/integrity"],
  ["G-01", "Leaderboard", "/leaderboard"], ["G-02", "Competitions", "/competitions"], ["G-03", "Battle Arena", "/battle"],
];

export default function Screens() {
  useTitle("Screens");
  const E = useEngine();
  const nav = useNavigate();
  return (
    <main className="mx-auto max-w-[1180px] px-5 py-7">
      <div className="flex items-center justify-between gap-3"><Logo /><LanguageMenu /></div>
      <h1 className="mt-6 text-[30px] font-extrabold">Screens W-S01 to W-S28, W-S38 to W-S46, AI-01 to AI-16, W-A01 to W-A24, AI-A01 to AI-A08, G-01 to G-03</h1>
      <p className="mt-1.5 text-ink-2">Built with React, TypeScript, Tailwind CSS and shadcn/ui. Open any screen, or follow the full flow from the landing page.</p>
      <Card className="mt-5 flex flex-wrap items-center gap-3 p-5">
        <span className="flex-1">Try the app screens with demo numbers{E.isSample() ? " (sample data is on)" : ""}:</span>
        <Button variant="outline" size="sm" onClick={() => { E.loadSample(); nav("/dashboard"); }}>Open dashboard with sample data<ArrowRight /></Button>
        <Button variant="ghost" size="sm" onClick={() => E.clearProgress()}><Trash2 />Clear saved progress</Button>
      </Card>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SCREENS.map(([id, name, to], i) => (
          <Link key={id} to={to} className="flex items-center gap-3.5 rounded-2xl border border-line bg-surface p-4 shadow-card transition hover:-translate-y-0.5 hover:border-green">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mint font-display text-[13px] font-extrabold text-green-ink">{String(i + 1).padStart(2, "0")}</span>
            <span><b className="block">{name}</b><small className="text-ink-2">{id}</small></span>
          </Link>
        ))}
      </div>
    </main>
  );
}
