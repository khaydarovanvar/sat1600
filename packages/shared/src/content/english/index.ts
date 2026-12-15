/* English Academy content: levels, the full curriculum (units + lesson slots) and the lazy lesson loader.
   The curriculum is small and loads with the app; lesson content is split per level and loaded on demand,
   so the course can grow to hundreds of lessons without slowing any page down. */
import type { Cefr, ELesson, ELevel, EUnit, ESlot } from "../../english";
export { EN_UNITS, EN_TRACKS, EN_TRACK_UNITS, type ETrack } from "./curriculum";
import { EN_UNITS, EN_TRACK_UNITS } from "./curriculum";
export { PLACEMENT } from "./placement";

export const EN_LEVELS: ELevel[] = [
  { id: "prea1", name: "Starter", hours: 40,
    desc: { en: "Your very first English: sounds, greetings, numbers and everyday words.", ru: "Самые первые шаги: звуки, приветствия, числа и повседневные слова.", uz: "Ingliz tilidagi ilk qadamlar: tovushlar, salomlashish, sonlar va kundalik so‘zlar." },
    can: [
      { en: "Say hello and goodbye, and tell people your name.", ru: "Здороваться, прощаться и называть своё имя.", uz: "Salomlashish, xayrlashish va ismingizni aytish." },
      { en: "Count to twenty and say your age.", ru: "Считать до двадцати и называть свой возраст.", uz: "Yigirmagacha sanash va yoshingizni aytish." },
      { en: "Understand very simple classroom instructions.", ru: "Понимать самые простые указания на уроке.", uz: "Darsdagi eng oddiy ko‘rsatmalarni tushunish." },
    ] },
  { id: "a1", name: "Beginner", hours: 90,
    desc: { en: "Talk about yourself, your family and your day in simple sentences.", ru: "Рассказывать о себе, семье и своём дне простыми предложениями.", uz: "O‘zingiz, oilangiz va kuningiz haqida oddiy gaplar bilan gapirish." },
    can: [
      { en: "Introduce yourself and ask simple personal questions.", ru: "Представиться и задавать простые личные вопросы.", uz: "O‘zingizni tanishtirish va oddiy shaxsiy savollar berish." },
      { en: "Describe your daily routine with the Present Simple.", ru: "Описывать свой распорядок дня с помощью Present Simple.", uz: "Kundalik tartibingizni Present Simple yordamida tasvirlash." },
      { en: "Read short notes and understand simple signs.", ru: "Читать короткие записки и понимать простые надписи.", uz: "Qisqa yozuvlarni o‘qish va oddiy belgilarni tushunish." },
    ] },
  { id: "a2", name: "Elementary", hours: 180,
    desc: { en: "Talk about the past and your plans, and handle everyday situations.", ru: "Говорить о прошлом и планах, справляться с повседневными ситуациями.", uz: "O‘tmish va rejalaringiz haqida gapirish, kundalik vaziyatlarda muloqot qilish." },
    can: [
      { en: "Tell a short story about last weekend.", ru: "Коротко рассказать о прошлых выходных.", uz: "O‘tgan dam olish kunlari haqida qisqa hikoya qilish." },
      { en: "Shop, order food and ask for directions.", ru: "Делать покупки, заказывать еду и спрашивать дорогу.", uz: "Xarid qilish, ovqat buyurtma qilish va yo‘l so‘rash." },
      { en: "Write a short message or email to a friend.", ru: "Написать короткое сообщение или письмо другу.", uz: "Do‘stingizga qisqa xabar yoki xat yozish." },
    ] },
  { id: "b1", name: "Intermediate", hours: 350,
    desc: { en: "Share experiences and opinions, and understand the main points of clear texts.", ru: "Делиться опытом и мнением, понимать главное в ясных текстах.", uz: "Tajriba va fikrlaringizni bo‘lishish, aniq matnlarning asosiy mazmunini tushunish." },
    can: [
      { en: "Talk about life experiences with the Present Perfect.", ru: "Рассказывать о жизненном опыте с помощью Present Perfect.", uz: "Hayotiy tajribalar haqida Present Perfect yordamida gapirish." },
      { en: "Give and explain your opinion on familiar topics.", ru: "Высказывать и объяснять своё мнение на знакомые темы.", uz: "Tanish mavzularda fikringizni bildirish va izohlash." },
      { en: "Follow the main points of talks and articles.", ru: "Понимать основные мысли выступлений и статей.", uz: "Nutq va maqolalarning asosiy fikrlarini tushunish." },
    ] },
  { id: "b2", name: "Upper Intermediate", hours: 500,
    desc: { en: "Discuss abstract topics fluently and write clear, detailed texts.", ru: "Свободно обсуждать отвлечённые темы и писать ясные, подробные тексты.", uz: "Mavhum mavzularni erkin muhokama qilish va aniq, batafsil matnlar yozish." },
    can: [
      { en: "Argue for and against a point of view.", ru: "Приводить аргументы за и против.", uz: "Biror fikr foydasiga va unga qarshi dalil keltirish." },
      { en: "Understand most films and news programmes.", ru: "Понимать большинство фильмов и новостных программ.", uz: "Ko‘pchilik film va yangiliklar dasturlarini tushunish." },
      { en: "Use the passive, reported speech and conditionals naturally.", ru: "Естественно использовать пассив, косвенную речь и условные предложения.", uz: "Majhul nisbat, o‘zlashtirma gap va shart gaplarni tabiiy qo‘llash." },
    ] },
  { id: "c1", name: "Advanced", hours: 700,
    desc: { en: "Use English flexibly for study and work, including academic writing.", ru: "Гибко использовать английский для учёбы и работы, включая академическое письмо.", uz: "Ingliz tilini o‘qish va ish uchun erkin qo‘llash, jumladan akademik yozuvda." },
    can: [
      { en: "Write well-structured academic essays and reports.", ru: "Писать хорошо структурированные академические эссе и отчёты.", uz: "Yaxshi tuzilgan akademik insho va hisobotlar yozish." },
      { en: "Understand long, demanding texts and implicit meaning.", ru: "Понимать длинные сложные тексты и скрытый смысл.", uz: "Uzun, murakkab matnlar va yashirin ma’noni tushunish." },
      { en: "Speak fluently and spontaneously without searching for words.", ru: "Говорить бегло и спонтанно, не подбирая слова.", uz: "So‘z qidirmasdan erkin va bemalol gapirish." },
    ] },
  { id: "c2", name: "Proficiency", hours: 1000,
    desc: { en: "Understand virtually everything and express fine shades of meaning.", ru: "Понимать практически всё и выражать тонкие оттенки смысла.", uz: "Deyarli hamma narsani tushunish va ma’noning nozik jihatlarini ifodalash." },
    can: [
      { en: "Choose the right register for any situation.", ru: "Выбирать подходящий стиль речи для любой ситуации.", uz: "Har qanday vaziyat uchun mos uslubni tanlash." },
      { en: "Summarise complex information from different sources.", ru: "Обобщать сложную информацию из разных источников.", uz: "Turli manbalardagi murakkab ma’lumotni umumlashtirish." },
      { en: "Use idiomatic language precisely and naturally.", ru: "Точно и естественно использовать идиоматичный язык.", uz: "Iboralarni aniq va tabiiy qo‘llash." },
    ] },
];
export const EN_LEVEL: Record<Cefr, ELevel> = Object.fromEntries(EN_LEVELS.map((l) => [l.id, l])) as Record<Cefr, ELevel>;


export const EN_UNIT: Record<string, EUnit> = Object.fromEntries([...EN_UNITS, ...EN_TRACK_UNITS].map((u) => [u.id, u]));
export const unitsOf = (l: Cefr) => EN_UNITS.filter((u) => u.level === l);
export const trackUnits = (t: string) => EN_TRACK_UNITS.filter((u) => u.track === t);

export interface PathSlot extends ESlot { unit: string; level: Cefr; track?: string; ready: boolean }
const slotsOf = (us: EUnit[]): PathSlot[] => us.flatMap((u) => u.lessons.map((x) => ({ ...x, unit: u.id, level: u.level, track: u.track, ready: !!x.ready })));
/** Every lesson slot on the main path, in order. */
export const EN_PATH: PathSlot[] = slotsOf(EN_UNITS);
/** Lesson slots of the extra tracks (pronunciation, survival, business, academic). */
export const EN_TRACK_PATH: PathSlot[] = slotsOf(EN_TRACK_UNITS);
export const EN_SLOT: Record<string, PathSlot> = Object.fromEntries([...EN_PATH, ...EN_TRACK_PATH].map((p) => [p.id, p]));

/* ---------- lazy lesson loading ---------- */
const FILES: Record<string, () => Promise<{ LESSONS: ELesson[] }>> = {
  prea1: () => import("./lessons/prea1"),
  a1: () => import("./lessons/a1"),
  a2: () => import("./lessons/a2"),
  b1: () => import("./lessons/b1"),
};
const cache: Record<string, ELesson> = {};
const loading: Record<string, Promise<void> | undefined> = {};
/** The lesson if its level file is already loaded (the player loads it first). */
export const getLesson = (id: string): ELesson | undefined => cache[id];
async function loadFile(key: string) {
  const f = FILES[key];
  if (!f) return;
  await (loading[key] ||= f().then((m) => { for (const l of m.LESSONS) cache[l.id] ||= l; }, () => { delete loading[key]; }));
}
/** Loads the lesson's level file on first use; undefined for slots whose content is not written yet. */
export async function loadLesson(id: string): Promise<ELesson | undefined> {
  if (cache[id]) return cache[id];
  const s = EN_SLOT[id];
  if (!s?.ready) return undefined;
  await loadFile(s.track ? "tr-" + s.track : s.level);
  return cache[id];
}
