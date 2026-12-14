/* English Academy curriculum: CEFR levels, units and lessons.
   Lessons with content are in lessons-*.ts; the others are listed so the path is visible, and shown as "in preparation". */
import type { Cefr, ELesson, ELevel, EUnit } from "../../english";
import { LESSONS_STARTER } from "./lessons-starter";
import { LESSONS_CORE } from "./lessons-core";
export { PLACEMENT } from "./placement";

export const EN_LESSONS: ELesson[] = [...LESSONS_STARTER, ...LESSONS_CORE];
export const EN_LESSON: Record<string, ELesson> = Object.fromEntries(EN_LESSONS.map((l) => [l.id, l]));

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

const U = (id: string, level: Cefr, n: number, title: string, desc: [string, string, string], lessons: [string, string][]): EUnit =>
  ({ id, level, n, title, desc: { en: desc[0], ru: desc[1], uz: desc[2] }, lessons: lessons.map(([i, t]) => ({ id: i, title: t })) });

export const EN_UNITS: EUnit[] = [
  U("prea1-u1", "prea1", 1, "Hello, English!", ["Greetings, your name and numbers.", "Приветствия, имя и числа.", "Salomlashish, ism va sonlar."],
    [["prea1-hello", "Hello and goodbye"], ["prea1-numbers", "Numbers 0–20"], ["prea1-alphabet", "The English alphabet"]]),
  U("prea1-u2", "prea1", 2, "Me and my world", ["Colours, family and the classroom.", "Цвета, семья и класс.", "Ranglar, oila va sinfxona."],
    [["prea1-colours", "Colours and things"], ["prea1-family", "My family"], ["prea1-class", "Classroom English"]]),
  U("a1-u1", "a1", 1, "Hello and introductions", ["Talking about yourself with to be.", "Рассказ о себе с глаголом to be.", "to be fe’li bilan o‘zingiz haqingizda gapirish."],
    [["a1-be", "The verb to be: am, is, are"], ["a1-countries", "Countries and nationalities"], ["a1-friend", "This is my friend"]]),
  U("a1-u2", "a1", 2, "Family and friends", ["People you know and what they have.", "Знакомые люди и то, что у них есть.", "Tanishlaringiz va ularda nima borligi."],
    [["a1-have", "have got"], ["a1-poss", "Possessive 's"]]),
  U("a1-u3", "a1", 3, "My daily life", ["Routines, habits and time.", "Распорядок дня, привычки и время.", "Kun tartibi, odatlar va vaqt."],
    [["a1-ps-routines", "Present Simple: daily routines"], ["a1-ps-do", "Present Simple: do and does"], ["a1-freq", "Adverbs of frequency"], ["a1-time", "Telling the time"]]),
  U("a1-u4", "a1", 4, "Food and shopping", ["Food, prices and quantities.", "Еда, цены и количество.", "Oziq-ovqat, narxlar va miqdor."],
    [["a1-there", "There is / there are"], ["a1-count", "Countable and uncountable nouns"], ["a1-much", "How much / how many"]]),
  U("a2-u1", "a2", 1, "Past experiences", ["What happened and when.", "Что произошло и когда.", "Nima bo‘ldi va qachon."],
    [["a2-past", "Past Simple: regular and irregular verbs"], ["a2-pastq", "Past Simple questions"], ["a2-ago", "Time expressions: ago, last, yesterday"]]),
  U("a2-u2", "a2", 2, "Plans and the future", ["Plans, arrangements and predictions.", "Планы, договорённости и прогнозы.", "Rejalar, kelishuvlar va bashoratlar."],
    [["a2-going", "be going to"], ["a2-pcont", "Present Continuous for arrangements"]]),
  U("b1-u1", "b1", 1, "Life experiences", ["What you have done in your life.", "Что вы делали в жизни.", "Hayotingizda nimalar qilganingiz."],
    [["b1-pp", "Present Perfect: life experiences"], ["b1-pp-ps", "Present Perfect or Past Simple?"], ["b1-forsince", "for and since"]]),
  U("b1-u2", "b1", 2, "Stories", ["Telling stories about the past.", "Рассказы о прошлом.", "O‘tmish haqida hikoya qilish."],
    [["b1-pastcont", "Past Continuous"], ["b1-narr", "Narrative tenses"]]),
  U("b2-u1", "b2", 1, "Society and change", ["Processes, news and reporting.", "Процессы, новости и пересказ.", "Jarayonlar, yangiliklar va xabar berish."],
    [["b2-passive", "The passive"], ["b2-reported", "Reported speech"]]),
  U("b2-u2", "b2", 2, "What if?", ["Imagined situations and regrets.", "Воображаемые ситуации и сожаления.", "Xayoliy vaziyatlar va afsuslar."],
    [["b2-cond", "Second and third conditionals"], ["b2-wish", "Wishes and regrets"]]),
  U("c1-u1", "c1", 1, "Academic English", ["Formal structures for study.", "Формальные конструкции для учёбы.", "O‘qish uchun rasmiy tuzilmalar."],
    [["c1-inversion", "Inversion for emphasis"], ["c1-hedging", "Hedging in academic writing"]]),
  U("c1-u2", "c1", 2, "Persuasion", ["Making a strong, clear case.", "Убедительная и ясная аргументация.", "Kuchli va aniq dalillash."],
    [["c1-cleft", "Cleft sentences"], ["c1-linking", "Advanced linking"]]),
  U("c2-u1", "c2", 1, "Mastery", ["Register, nuance and idiom.", "Стиль, нюансы и идиомы.", "Uslub, nozik ma’nolar va iboralar."],
    [["c2-register", "Register and nuance"], ["c2-idiom", "Idiomatic language"]]),
];
export const EN_UNIT: Record<string, EUnit> = Object.fromEntries(EN_UNITS.map((u) => [u.id, u]));
export const unitsOf = (l: Cefr) => EN_UNITS.filter((u) => u.level === l);
/** Every lesson slot on the path, in order, with whether its content exists yet. */
export const EN_PATH = EN_UNITS.flatMap((u) => u.lessons.map((x) => ({ ...x, unit: u.id, level: u.level, ready: !!EN_LESSON[x.id] })));
