import { lazy, Suspense, useEffect } from "react";
import { RouteError } from "@/components/RouteError";
import { createHashRouter, Navigate, RouterProvider, useLocation, useParams, Outlet } from "react-router-dom";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppShell } from "@/layouts/AppShell";
import { AdminShell } from "@/layouts/AdminShell";
import { AdminGate } from "@/components/AdminGate";
import { engine } from "@/lib/store";
import Landing from "@/pages/public/Landing";
import { AdminLogin, Forgot, LanguagePage, Login, Register, ResetPassword } from "@/pages/public/Auth";
import { ConflictDialog } from "@/components/CloudUI";
import { DiagnosticIntro, ExamDatePage, RoutinePage, TargetPage } from "@/pages/onboarding/Onboarding";

const DiagnosticTest = lazy(() => import("@/pages/onboarding/DiagnosticTest"));
const Results = lazy(() => import("@/pages/app/Results"));
const LcGallery = lazy(() => import("@/pages/lc/Gallery"));
const LcScreen = lazy(() => import("@/pages/lc/Gallery").then((m) => ({ default: m.LcScreen })));
const Dashboard = lazy(() => import("@/pages/app/Dashboard"));
const Leaderboard = lazy(() => import("@/pages/game/Leaderboard"));
const ConnectHome = lazy(() => import("@/pages/connect/ConnectHome"));
const ConnectDiscover = lazy(() => import("@/pages/connect/ConnectDiscover"));
const ConnectRequests = lazy(() => import("@/pages/connect/ConnectRequests"));
const ConnectFriends = lazy(() => import("@/pages/connect/ConnectFriends"));
const ConnectProfile = lazy(() => import("@/pages/connect/ConnectProfile"));
const ConnectPrivacy = lazy(() => import("@/pages/connect/ConnectPrivacy"));
const ConnectMessages = lazy(() => import("@/pages/connect/ConnectMessages"));
const ConnectChat = lazy(() => import("@/pages/connect/ConnectChat"));
const ConnectGroups = lazy(() => import("@/pages/connect/ConnectGroups"));
const ConnectGroupNew = lazy(() => import("@/pages/connect/ConnectGroupNew"));
const ConnectGroup = lazy(() => import("@/pages/connect/ConnectGroup"));
const IeltsHome = lazy(() => import("@/pages/ielts/IeltsHome"));
const IeltsSetupPage = lazy(() => import("@/pages/ielts/IeltsSetup"));
const IeltsList = lazy(() => import("@/pages/ielts/IeltsList"));
const IeltsPlay = lazy(() => import("@/pages/ielts/IeltsPlay"));
const IeltsPractice = lazy(() => import("@/pages/ielts/IeltsPractice"));
const IeltsWriting = lazy(() => import("@/pages/ielts/IeltsWriting"));
const IeltsWrite = lazy(() => import("@/pages/ielts/IeltsWrite"));
const IeltsSpeaking = lazy(() => import("@/pages/ielts/IeltsSpeaking"));
const IeltsSpeak = lazy(() => import("@/pages/ielts/IeltsSpeak"));
const IeltsMock = lazy(() => import("@/pages/ielts/IeltsMock"));
const IeltsMockRun = lazy(() => import("@/pages/ielts/IeltsMockRun"));
const IeltsMockResult = lazy(() => import("@/pages/ielts/IeltsMockResult"));
const IeltsHub = lazy(() => import("@/pages/ielts/IeltsHub"));
const IeltsAnalytics = lazy(() => import("@/pages/ielts/IeltsAnalytics"));
const IeltsPlan = lazy(() => import("@/pages/ielts/IeltsPlan"));
const IeltsTutor = lazy(() => import("@/pages/ielts/IeltsTutor"));
const EnHome = lazy(() => import("@/pages/english/EnHome"));
const EnStart = lazy(() => import("@/pages/english/EnStart"));
const EnPlacement = lazy(() => import("@/pages/english/EnPlacement"));
const EnLessonPage = lazy(() => import("@/pages/english/EnLesson"));
const EnPrefs = lazy(() => import("@/pages/english/EnPrefs"));
const EnVocab = lazy(() => import("@/pages/english/EnVocab").then((m) => ({ default: m.EnVocab })));
const EnFlashcards = lazy(() => import("@/pages/english/EnVocab").then((m) => ({ default: m.EnFlashcards })));
const EnWord = lazy(() => import("@/pages/english/EnVocab").then((m) => ({ default: m.EnWord })));
const EnGrammar = lazy(() => import("@/pages/english/EnGrammar").then((m) => ({ default: m.EnGrammar })));
const EnGrammarTopic = lazy(() => import("@/pages/english/EnGrammar").then((m) => ({ default: m.EnGrammarTopic })));
const EnDesign = lazy(() => import("@/pages/english/EnDesign"));
const EnCourses = lazy(() => import("@/pages/english/EnCourses").then((m) => ({ default: m.EnCourses })));
const EnLevel = lazy(() => import("@/pages/english/EnCourses").then((m) => ({ default: m.EnLevel })));
const EnPath = lazy(() => import("@/pages/english/EnCourses").then((m) => ({ default: m.EnPath })));
const EnUnit = lazy(() => import("@/pages/english/EnCourses").then((m) => ({ default: m.EnUnit })));
const EnLessons = lazy(() => import("@/pages/english/EnCourses").then((m) => ({ default: m.EnLessons })));
const Competitions = lazy(() => import("@/pages/game/Competitions"));
const CompPlay = lazy(() => import("@/pages/game/CompPlay"));
const BattleArena = lazy(() => import("@/pages/game/Battle"));
const BattlePlay = lazy(() => import("@/pages/game/BattlePlay"));
const GameResult = lazy(() => import("@/pages/game/GameResult"));
const ArenaPlay = lazy(() => import("@/pages/game/ArenaPlay"));
const ArenaResult = lazy(() => import("@/pages/game/ArenaResult"));
const LcHome = lazy(() => import("@/pages/learn/Home"));
const LcDomain = lazy(() => import("@/pages/learn/Domain"));
const LcSkill = lazy(() => import("@/pages/learn/Skill"));
const LcLesson = lazy(() => import("@/pages/learn/Lesson"));
const LcPractice = lazy(() => import("@/pages/learn/Practice"));
const LcLibrary = lazy(() => import("@/pages/learn/Library"));
/** Old Learning Center links: /topic/:skill and /lesson/:id (a1-1 style) now open the skill page. */
function OldTopic() { const { skill = "" } = useParams(); return <Navigate to={`/learn/s/${skill}`} replace />; }
function OldLesson() { const { id = "" } = useParams(); return <Navigate to={`/learn/s/${id.split("-")[0]}`} replace />; }
const Practice = lazy(() => import("@/pages/app/Practice"));
const Solution = lazy(() => import("@/pages/app/Solution"));
const Mistakes = lazy(() => import("@/pages/app/Mistakes"));
const Bookmarks = lazy(() => import("@/pages/app/Bookmarks"));
const Planner = lazy(() => import("@/pages/app/Planner"));
const MockTests = lazy(() => import("@/pages/app/MockTests"));
const MockTest = lazy(() => import("@/pages/app/MockTest"));
const MockResults = lazy(() => import("@/pages/app/MockResults"));
const Vocabulary = lazy(() => import("@/pages/app/Vocabulary"));
const Flashcards = lazy(() => import("@/pages/app/Flashcards"));
const Analytics = lazy(() => import("@/pages/app/Analytics"));
const Profile = lazy(() => import("@/pages/app/Profile"));
const Settings = lazy(() => import("@/pages/app/Settings"));
const Subscription = lazy(() => import("@/pages/account/Subscription"));
const Notifications = lazy(() => import("@/pages/account/Notifications"));
const OfflineLibrary = lazy(() => import("@/pages/account/OfflineLibrary"));
const EditProfile = lazy(() => import("@/pages/account/EditProfile"));
const Downloads = lazy(() => import("@/pages/account/Downloads"));
const Help = lazy(() => import("@/pages/account/Help"));
const SupportChat = lazy(() => import("@/pages/account/SupportChat"));
const MockLibrary = lazy(() => import("@/pages/exam/MockLibrary"));
const QuestionBank = lazy(() => import("@/pages/app/QuestionBank"));
const BankPractice = lazy(() => import("@/pages/app/BankPractice"));
const MockRun = lazy(() => import("@/pages/exam/MockRun"));
const MockReport = lazy(() => import("@/pages/exam/MockReport"));
const ExamCheck = lazy(() => import("@/pages/exam/ExamCheck"));
const ExamWorkspace = lazy(() => import("@/pages/exam/ExamWorkspace"));
const ReviewSubmit = lazy(() => import("@/pages/exam/ReviewSubmit"));
const ExamResults = lazy(() => import("@/pages/exam/ExamResults"));
const ExamAnalysis = lazy(() => import("@/pages/exam/ExamAnalysis"));
const QuestionReview = lazy(() => import("@/pages/exam/QuestionReview"));
const AiSetup = lazy(() => import("@/pages/ai/AiSetup"));
const AiSession = lazy(() => import("@/pages/ai/AiSession"));
const MistakeIntel = lazy(() => import("@/pages/ai/MistakeIntel"));
const TimeAnalysis = lazy(() => import("@/pages/ai/TimeAnalysis"));
const GraphCoach = lazy(() => import("@/pages/ai/GraphCoach"));
const SimilarSet = lazy(() => import("@/pages/ai/SimilarSet"));
const StudyPlanAi = lazy(() => import("@/pages/ai/StudyPlanAi"));
const MultiTest = lazy(() => import("@/pages/ai/MultiTest"));
const LearningHistory = lazy(() => import("@/pages/ai/LearningHistory"));
const AdminDashboard = lazy(() => import("@/pages/admin/AdminDashboard"));
const AdminStudents = lazy(() => import("@/pages/admin/AdminStudents"));
const AdminQuestions = lazy(() => import("@/pages/admin/AdminQuestions"));
const AdminBank = lazy(() => import("@/pages/admin/AdminBank"));
const QuestionEditor = lazy(() => import("@/pages/admin/QuestionEditor"));
const AdminCourses = lazy(() => import("@/pages/admin/AdminCourses"));
const LessonEditor = lazy(() => import("@/pages/admin/LessonEditor"));
const AdminVideos = lazy(() => import("@/pages/admin/AdminVideos"));
const AdminLcVideos = lazy(() => import("@/pages/admin/AdminLcVideos"));
const AdminTranslations = lazy(() => import("@/pages/admin/AdminTranslations"));
const AdminEnAudio = lazy(() => import("@/pages/admin/AdminEnAudio"));
const MockBuilder = lazy(() => import("@/pages/admin/MockBuilder"));
const AdminSubscriptions = lazy(() => import("@/pages/admin/AdminSubscriptions"));
const AdminAnalytics = lazy(() => import("@/pages/admin/AdminAnalytics"));
const AdminCenter = lazy(() => import("@/pages/admin/AdminCenter"));
const AdminStaff = lazy(() => import("@/pages/admin/AdminStaff"));
const AdminRoles = lazy(() => import("@/pages/admin/AdminRoles"));
const AdminAudit = lazy(() => import("@/pages/admin/AdminAudit"));
const AdminNotifications = lazy(() => import("@/pages/admin/AdminNotifications"));
const AdminAiTutor = lazy(() => import("@/pages/admin/AdminAiTutor"));
const AdminDesmos = lazy(() => import("@/pages/admin/AdminDesmos"));
const AdminPlatform = lazy(() => import("@/pages/admin/AdminPlatform"));
const AdminSystem = lazy(() => import("@/pages/admin/AdminSystem"));
const AdminIntegrations = lazy(() => import("@/pages/admin/AdminIntegrations"));
const AdminBlueprints = lazy(() => import("@/pages/admin/AdminBlueprints"));
const AdminAssembly = lazy(() => import("@/pages/admin/AdminAssembly"));
const AdminAiQa = lazy(() => import("@/pages/admin/AdminAiQa"));
const AdminTaxonomy = lazy(() => import("@/pages/admin/AdminTaxonomy"));
const AdminSimilar = lazy(() => import("@/pages/admin/AdminSimilar"));
const AdminAiUsage = lazy(() => import("@/pages/admin/AdminAiUsage"));
const AdminIntegrity = lazy(() => import("@/pages/admin/AdminIntegrity"));
const AdminSupport = lazy(() => import("@/pages/admin/AdminSupport"));
const AdminPayments = lazy(() => import("@/pages/admin/AdminPayments"));
const AdminConnect = lazy(() => import("@/pages/admin/AdminConnect"));
const Screens = lazy(() => import("@/pages/Screens"));

/** ?sample=1 loads the clearly labelled sample data once, then removes the parameter. */
function Root() {
  const loc = useLocation();
  useEffect(() => {
    const p = new URLSearchParams(loc.search);
    if (p.get("sample") === "1" && !engine.isSample()) engine.loadSample();
  }, [loc.search]);
  return (
    <Suspense fallback={<div className="grid min-h-[50vh] place-items-center text-ink-2" role="status">…</div>}>
      <Outlet />
    </Suspense>
  );
}

const router = createHashRouter([
  {
    element: <Root />,
    errorElement: <RouteError />,
    children: [
      { path: "/", element: <Landing /> },
      { path: "/language", element: <LanguagePage /> },
      { path: "/register", element: <Register /> },
      { path: "/login", element: <Login /> },
      { path: "/forgot", element: <Forgot /> },
      { path: "/reset-password", element: <ResetPassword /> },
      { path: "/onboarding/target", element: <TargetPage /> },
      { path: "/onboarding/exam-date", element: <ExamDatePage /> },
      { path: "/onboarding/routine", element: <RoutinePage /> },
      { path: "/diagnostic", element: <DiagnosticIntro /> },
      { path: "/diagnostic/test", element: <DiagnosticTest /> },
      { path: "/mock-test/:type", element: <MockTest /> },
      { path: "/exam/:type", element: <ExamWorkspace /> },
      { path: "/mock/run/:id", element: <MockRun /> },
      { path: "/ai-session", element: <AiSession /> },
      { path: "/screens", element: <AdminGate><Screens /></AdminGate> },
      { path: "/admin/login", element: <AdminLogin /> },
      {
        element: <AppShell />,
        children: [
          { path: "/results", element: <Results /> },
          { path: "/lc-design", element: <AdminGate><LcGallery /></AdminGate> },
          { path: "/lc-design/:id", element: <AdminGate><LcScreen /></AdminGate> },
          { path: "/dashboard", element: <Dashboard /> },
          { path: "/learn", element: <LcHome /> },
          { path: "/learn/library", element: <LcLibrary /> },
          { path: "/learn/d/:dom", element: <LcDomain /> },
          { path: "/learn/s/:skill", element: <LcSkill /> },
          { path: "/learn/l/:id", element: <LcLesson /> },
          { path: "/learn/p/:skill/:mode", element: <LcPractice /> },
          { path: "/learn/:sub", element: <Navigate to="/learn" replace /> },
          { path: "/topic/:skill", element: <OldTopic /> },
          { path: "/lesson/:id", element: <OldLesson /> },
          { path: "/practice", element: <Practice /> },
          { path: "/solution", element: <Solution /> },
          { path: "/mistakes", element: <Mistakes /> },
          { path: "/bookmarks", element: <Bookmarks /> },
          { path: "/planner", element: <Planner /> },
          { path: "/mock-tests", element: <MockTests /> },
          { path: "/mock-results", element: <MockResults /> },
          { path: "/vocabulary", element: <Vocabulary /> },
          { path: "/flashcards", element: <Flashcards /> },
          { path: "/analytics", element: <Analytics /> },
          { path: "/profile", element: <Profile /> },
          { path: "/settings", element: <Settings /> },
          { path: "/subscription", element: <Subscription /> },
          { path: "/notifications", element: <Notifications /> },
          { path: "/offline", element: <OfflineLibrary /> },
          { path: "/profile/edit", element: <EditProfile /> },
          { path: "/downloads", element: <Downloads /> },
          { path: "/help", element: <Help /> },
          { path: "/support/:id", element: <SupportChat /> },
          { path: "/mock-lobby", element: <MockLibrary /> },
          { path: "/question-bank", element: <QuestionBank /> },
          { path: "/question-bank/q/:id", element: <BankPractice /> },
          { path: "/mock/report/:id", element: <MockReport /> },
          { path: "/exam-check/:type", element: <ExamCheck /> },
          { path: "/exam-review", element: <ReviewSubmit /> },
          { path: "/exam-results", element: <ExamResults /> },
          { path: "/exam-analysis", element: <ExamAnalysis /> },
          { path: "/exam-question-review", element: <QuestionReview /> },
          { path: "/ai-practice", element: <AiSetup /> },
          { path: "/mistake-intel", element: <MistakeIntel /> },
          { path: "/time-analysis", element: <TimeAnalysis /> },
          { path: "/graph-coach", element: <GraphCoach /> },
          { path: "/similar", element: <SimilarSet /> },
          { path: "/study-plan", element: <StudyPlanAi /> },
          { path: "/progress", element: <MultiTest /> },
          { path: "/ai-history", element: <LearningHistory /> },
          { path: "/leaderboard", element: <Leaderboard /> },
          { path: "/english", element: <EnHome /> },
          { path: "/english/start", element: <EnStart /> },
          { path: "/english/placement", element: <EnPlacement /> },
          { path: "/english/courses", element: <EnCourses /> },
          { path: "/english/level/:lvl", element: <EnLevel /> },
          { path: "/english/path", element: <EnPath /> },
          { path: "/english/unit/:id", element: <EnUnit /> },
          { path: "/english/lessons", element: <EnLessons /> },
          { path: "/english/lesson/:id", element: <EnLessonPage /> },
          { path: "/english/preferences", element: <EnPrefs /> },
          { path: "/english/vocabulary", element: <EnVocab /> },
          { path: "/english/vocabulary/review", element: <EnFlashcards /> },
          { path: "/english/word/:w", element: <EnWord /> },
          { path: "/english/grammar", element: <EnGrammar /> },
          { path: "/english/grammar/:id", element: <EnGrammarTopic /> },
          { path: "/english/design", element: <EnDesign /> },
          { path: "/connect", element: <ConnectHome /> },
          { path: "/connect/discover", element: <ConnectDiscover /> },
          { path: "/connect/requests", element: <ConnectRequests /> },
          { path: "/connect/friends", element: <ConnectFriends /> },
          { path: "/connect/u/:id", element: <ConnectProfile /> },
          { path: "/connect/privacy", element: <ConnectPrivacy /> },
          { path: "/connect/messages", element: <ConnectMessages /> },
          { path: "/connect/chat/:id", element: <ConnectChat /> },
          { path: "/connect/groups", element: <ConnectGroups /> },
          { path: "/connect/groups/new", element: <ConnectGroupNew /> },
          { path: "/connect/g/:id", element: <ConnectGroup /> },
          { path: "/ielts", element: <IeltsHome /> },
          { path: "/ielts/setup", element: <IeltsSetupPage /> },
          { path: "/ielts/reading", element: <IeltsList kind="reading" /> },
          { path: "/ielts/listening", element: <IeltsList kind="listening" /> },
          { path: "/ielts/reading/:id", element: <IeltsPlay kind="reading" /> },
          { path: "/ielts/listening/:id", element: <IeltsPlay kind="listening" /> },
          { path: "/ielts/practice", element: <IeltsPractice /> },
          { path: "/ielts/writing", element: <IeltsWriting /> },
          { path: "/ielts/writing/:id", element: <IeltsWrite /> },
          { path: "/ielts/speaking", element: <IeltsSpeaking /> },
          { path: "/ielts/speaking/:id", element: <IeltsSpeak /> },
          { path: "/ielts/mock", element: <IeltsMock /> },
          { path: "/ielts/mock/run", element: <IeltsMockRun /> },
          { path: "/ielts/mock/result/:id", element: <IeltsMockResult /> },
          { path: "/ielts/hub", element: <IeltsHub /> },
          { path: "/ielts/hub/:id", element: <IeltsHub /> },
          { path: "/ielts/analytics", element: <IeltsAnalytics /> },
          { path: "/ielts/plan", element: <IeltsPlan /> },
          { path: "/ielts/tutor", element: <IeltsTutor /> },
          { path: "/competitions", element: <Competitions /> },
          { path: "/competitions/play", element: <CompPlay /> },
          { path: "/competitions/result", element: <GameResult /> },
          { path: "/battle", element: <BattleArena /> },
          { path: "/battle/play", element: <BattlePlay /> },
          { path: "/battle/result", element: <GameResult /> },
          { path: "/battle/live/:id", element: <ArenaPlay /> },
          { path: "/battle/live/:id/result", element: <ArenaResult /> },
        ],
      },
      {
        element: <AdminGate><AdminShell /></AdminGate>,
        children: [
          { path: "/admin", element: <AdminDashboard /> },
          { path: "/admin/lc-design", element: <LcGallery /> },
          { path: "/admin/lc-design/:id", element: <LcScreen /> },
          { path: "/admin/students", element: <AdminStudents /> },
          { path: "/admin/questions", element: <AdminQuestions /> },
          { path: "/admin/bank", element: <AdminBank /> },
          { path: "/admin/en-audio", element: <AdminEnAudio /> },
          { path: "/admin/questions/:id", element: <QuestionEditor /> },
          { path: "/admin/courses", element: <AdminCourses /> },
          { path: "/admin/lessons", element: <LessonEditor /> },
          { path: "/admin/lessons/:id", element: <LessonEditor /> },
          { path: "/admin/videos", element: <AdminVideos /> },
          { path: "/admin/lc-videos", element: <AdminLcVideos /> },
          { path: "/admin/translations", element: <AdminTranslations /> },
          { path: "/admin/mock-tests", element: <MockBuilder /> },
          { path: "/admin/subscriptions", element: <AdminSubscriptions /> },
          { path: "/admin/analytics", element: <AdminAnalytics /> },
          { path: "/admin/center", element: <AdminCenter /> },
          { path: "/admin/staff", element: <AdminStaff /> },
          { path: "/admin/roles", element: <AdminRoles /> },
          { path: "/admin/audit", element: <AdminAudit /> },
          { path: "/admin/notifications", element: <AdminNotifications /> },
          { path: "/admin/ai-tutor", element: <AdminAiTutor /> },
          { path: "/admin/desmos", element: <AdminDesmos /> },
          { path: "/admin/settings", element: <AdminPlatform /> },
          { path: "/admin/system", element: <AdminSystem /> },
          { path: "/admin/integrations", element: <AdminIntegrations /> },
          { path: "/admin/blueprints", element: <AdminBlueprints /> },
          { path: "/admin/assembly", element: <AdminAssembly /> },
          { path: "/admin/ai-qa", element: <AdminAiQa /> },
          { path: "/admin/taxonomy", element: <AdminTaxonomy /> },
          { path: "/admin/similar", element: <AdminSimilar /> },
          { path: "/admin/ai-usage", element: <AdminAiUsage /> },
          { path: "/admin/integrity", element: <AdminIntegrity /> },
          { path: "/admin/support", element: <AdminSupport /> },
          { path: "/admin/payments", element: <AdminPayments /> },
          { path: "/admin/connect", element: <AdminConnect /> },
        ],
      },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);

export default function App() {
  return (
    <TooltipProvider delayDuration={200}>
      <RouterProvider router={router} />
      <ConflictDialog />
      <Toaster position="bottom-center" toastOptions={{ className: "font-sans" }} />
    </TooltipProvider>
  );
}
