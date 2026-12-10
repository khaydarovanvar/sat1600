/* Help-centre articles (W-S45) and graphing-coach problems (AI-12). Original SAT1600 content. */
import type { L3 } from "../types";

export interface HelpArticle { id: string; cat: "account" | "learning" | "practice" | "tech"; title: L3; body: L3 }

export const HELP: HelpArticle[] = [
  {
    id: "start-mock", cat: "practice",
    title: { en: "How do I start a mock test?", ru: "Как начать пробный тест?", uz: "Sinov testini qanday boshlayman?" },
    body: {
      en: "Open Mock Tests, choose Full SAT, Math only or Reading & Writing only, then press Continue to Instructions. Read the rules, run the device check and tick the confirmation box. The timer starts only after you press Start Test.",
      ru: "Откройте «Пробные тесты», выберите полный SAT, только математику или только чтение и письмо, затем нажмите «К инструкциям». Прочитайте правила, пройдите проверку устройства и отметьте подтверждение. Таймер запускается только после нажатия «Начать тест».",
      uz: "Sinov testlari bo‘limini oching, to‘liq SAT, faqat matematika yoki faqat o‘qish va yozishni tanlang, so‘ng «Ko‘rsatmalarga o‘tish»ni bosing. Qoidalarni o‘qing, qurilma tekshiruvini o‘tkazing va tasdiqlash belgisini qo‘ying. Taymer faqat «Testni boshlash» bosilgandan keyin ishga tushadi.",
    },
  },
  {
    id: "resume-mock", cat: "practice",
    title: { en: "Can I resume a mock test later?", ru: "Можно ли продолжить пробный тест позже?", uz: "Sinov testini keyinroq davom ettirsam bo‘ladimi?" },
    body: {
      en: "Yes. Answers are saved as you go. If you exit, the clock stops and the test shows In progress on the Mock Tests page, where you can resume it.",
      ru: "Да. Ответы сохраняются по ходу теста. Если вы выйдете, время останавливается, а тест отображается как «В процессе» на странице пробных тестов, где его можно продолжить.",
      uz: "Ha. Javoblar test davomida saqlanib boradi. Chiqib ketsangiz, vaqt to‘xtaydi va test Sinov testlari sahifasida «Jarayonda» deb ko‘rsatiladi, u yerdan davom ettirishingiz mumkin.",
    },
  },
  {
    id: "scores", cat: "learning",
    title: { en: "How does progress and score tracking work?", ru: "Как отслеживаются прогресс и баллы?", uz: "Natija va ballar qanday kuzatiladi?" },
    body: {
      en: "Every number comes from your own answers. Score estimates use the SAT1600 preview method v0, which maps your accuracy to the 200–800 section scale. They are unofficial and are not College Board scores.",
      ru: "Все цифры берутся из ваших собственных ответов. Оценки баллов рассчитываются по предварительному методу SAT1600 v0, который переводит точность в шкалу 200–800 за раздел. Это неофициальные оценки, а не баллы College Board.",
      uz: "Barcha raqamlar o‘z javoblaringizdan olinadi. Ball bahosi SAT1600 dastlabki v0 usuli bilan hisoblanadi: aniqlik har bir bo‘lim uchun 200–800 shkalaga o‘tkaziladi. Bu norasmiy baho, College Board bali emas.",
    },
  },
  {
    id: "lessons", cat: "learning",
    title: { en: "How do lessons and the study plan fit together?", ru: "Как связаны уроки и учебный план?", uz: "Darslar va o‘quv rejasi qanday bog‘langan?" },
    body: {
      en: "Your study plan uses your study days, daily minutes and weakest skills. Each task links to the right lesson or practice set, and finished tasks are ticked off automatically.",
      ru: "Учебный план учитывает ваши учебные дни, ежедневные минуты и самые слабые навыки. Каждое задание ведёт к нужному уроку или практике, а выполненные задания отмечаются автоматически.",
      uz: "O‘quv rejangiz o‘qish kunlaringiz, kunlik daqiqalaringiz va eng zaif ko‘nikmalaringizga asoslanadi. Har bir vazifa kerakli dars yoki mashqqa olib boradi, bajarilganlari avtomatik belgilanadi.",
    },
  },
  {
    id: "calculator", cat: "practice",
    title: { en: "Can I use a calculator during the Math section?", ru: "Можно ли пользоваться калькулятором в разделе математики?", uz: "Matematika bo‘limida kalkulyatordan foydalansam bo‘ladimi?" },
    body: {
      en: "Yes. The Digital SAT allows a calculator for the whole Math section. In this preview the tools panel has a graphing tool and a reference sheet. The official Desmos calculator will be added once SAT1600 has a Desmos licence.",
      ru: "Да. Цифровой SAT разрешает калькулятор во всём разделе математики. В этой версии на панели инструментов есть инструмент построения графиков и справочник формул. Официальный калькулятор Desmos будет добавлен, когда у SAT1600 появится лицензия Desmos.",
      uz: "Ha. Raqamli SAT butun matematika bo‘limida kalkulyatorga ruxsat beradi. Ushbu versiyada vositalar panelida grafik chizish vositasi va formulalar varag‘i bor. Rasmiy Desmos kalkulyatori SAT1600 Desmos litsenziyasini olgach qo‘shiladi.",
    },
  },
  {
    id: "offline", cat: "tech",
    title: { en: "How do I download lessons for offline study?", ru: "Как скачать уроки для офлайн-занятий?", uz: "Darslarni oflayn o‘qish uchun qanday yuklab olaman?" },
    body: {
      en: "Open Offline Library and press Download on a content pack. Lessons, practice sets, vocabulary and your notes work without internet once downloaded. Timed mock tests and the AI tutor still need a connection.",
      ru: "Откройте «Офлайн-библиотеку» и нажмите «Скачать» у нужного набора. После загрузки уроки, практика, словарь и заметки работают без интернета. Пробным тестам с таймером и ИИ-репетитору по-прежнему нужно подключение.",
      uz: "Oflayn kutubxonani oching va kontent to‘plamida «Yuklab olish»ni bosing. Yuklab olingach, darslar, mashqlar, lug‘at va eslatmalaringiz internetsiz ishlaydi. Vaqtli sinov testlari va sun’iy intellekt repetitoriga baribir internet kerak.",
    },
  },
  {
    id: "language", cat: "account",
    title: { en: "How do I change the language?", ru: "Как сменить язык?", uz: "Tilni qanday o‘zgartiraman?" },
    body: {
      en: "Use the language menu at the top of any page, or Settings. You can choose English, Russian or Uzbek. Changing the language never resets your progress.",
      ru: "Воспользуйтесь меню языка вверху любой страницы или настройками. Доступны английский, русский и узбекский. Смена языка никогда не сбрасывает прогресс.",
      uz: "Istalgan sahifa tepasidagi til menyusidan yoki Sozlamalardan foydalaning. Ingliz, rus yoki o‘zbek tilini tanlashingiz mumkin. Tilni almashtirish natijalaringizni hech qachon o‘chirmaydi.",
    },
  },
  {
    id: "billing", cat: "account",
    title: { en: "How are plans and payments handled?", ru: "Как устроены тарифы и оплата?", uz: "Tariflar va to‘lovlar qanday ishlaydi?" },
    body: {
      en: "The Subscription page lists what each plan includes. The exact price, currency, tax and renewal date are shown by the payment provider before you pay. SAT1600 never stores your full card details.",
      ru: "На странице «Подписка» указано, что входит в каждый тариф. Точная цена, валюта, налог и дата продления показываются платёжным провайдером до оплаты. SAT1600 никогда не хранит полные данные вашей карты.",
      uz: "Obuna sahifasida har bir tarifga nimalar kirishi ko‘rsatilgan. Aniq narx, valyuta, soliq va yangilanish sanasi to‘lovdan oldin to‘lov provayderi tomonidan ko‘rsatiladi. SAT1600 karta ma’lumotlaringizni to‘liq saqlamaydi.",
    },
  },
  {
    id: "slow", cat: "tech",
    title: { en: "The app is slow or a page won’t load", ru: "Приложение тормозит или страница не загружается", uz: "Ilova sekin ishlayapti yoki sahifa ochilmayapti" },
    body: {
      en: "Refresh the page and check your connection. Use the latest Chrome, Edge, Firefox or Safari. If it keeps happening, use Report an issue and describe what you were doing.",
      ru: "Обновите страницу и проверьте подключение. Используйте последнюю версию Chrome, Edge, Firefox или Safari. Если проблема повторяется, нажмите «Сообщить о проблеме» и опишите, что вы делали.",
      uz: "Sahifani yangilang va internetni tekshiring. Chrome, Edge, Firefox yoki Safari’ning so‘nggi versiyasidan foydalaning. Muammo takrorlansa, «Muammo haqida xabar berish» orqali nima qilayotganingizni yozing.",
    },
  },
];

/** Graphing-coach problems. Expressions are typed into the graphing tool by the student; the coach only reports what is on the graph. */
export interface CoachProblem {
  id: string; stem: string; choices: string[]; answer: number;
  exprs: { expr: string; why: string }[]; steps: string[]; hint: string; look: "zeros" | "intersections" | "vertex";
}
export const COACH: CoachProblem[] = [
  {
    id: "c1", look: "zeros",
    stem: "The graph of \\(y = (x - 2)(x + 4)\\) is shown in the \\(xy\\)-plane. What are the \\(x\\)-intercepts of the graph?",
    choices: ["(−4, 0) and (2, 0)", "(−2, 0) and (4, 0)", "(−4, 0) only", "(2, 0) only"], answer: 0,
    exprs: [{ expr: "y=(x-2)(x+4)", why: "The x-intercepts are where this graph crosses the x-axis." }],
    hint: "Graph the equation and look at where the curve crosses the x-axis (y = 0).",
    steps: ["Set \\(y = 0\\): \\((x - 2)(x + 4) = 0\\).", "Use the zero-product property: \\(x - 2 = 0\\) or \\(x + 4 = 0\\).", "So \\(x = 2\\) or \\(x = -4\\).", "The intercepts are \\((-4, 0)\\) and \\((2, 0)\\)."],
  },
  {
    id: "c2", look: "intersections",
    stem: "What is the solution \\((x, y)\\) to the system \\(y = 2x - 1\\) and \\(y = -x + 5\\)?",
    choices: ["(1, 1)", "(2, 3)", "(3, 2)", "(−2, 7)"], answer: 1,
    exprs: [{ expr: "y=2x-1", why: "The first line of the system." }, { expr: "y=-x+5", why: "The second line. The solution is where the lines meet." }],
    hint: "Graph both lines. The solution of a system is the point where the lines intersect.",
    steps: ["Set the right sides equal: \\(2x - 1 = -x + 5\\).", "Add \\(x\\) and 1 to both sides: \\(3x = 6\\), so \\(x = 2\\).", "Substitute: \\(y = 2(2) - 1 = 3\\).", "The solution is \\((2, 3)\\)."],
  },
  {
    id: "c3", look: "vertex",
    stem: "The function \\(f(x) = x^2 - 6x + 5\\). What is the minimum value of \\(f(x)\\)?",
    choices: ["−5", "−4", "3", "5"], answer: 1,
    exprs: [{ expr: "y=x^2-6x+5", why: "The minimum value is the y-coordinate of the lowest point (vertex)." }],
    hint: "Graph the parabola and find its lowest point. The minimum value is that point’s y-coordinate.",
    steps: ["The vertex is at \\(x = -\\frac{b}{2a} = \\frac{6}{2} = 3\\).", "\\(f(3) = 9 - 18 + 5 = -4\\).", "The parabola opens upward, so the minimum value is \\(-4\\)."],
  },
  {
    id: "c4", look: "zeros",
    stem: "How many real solutions does the equation \\(x^2 + 2x + 5 = 0\\) have?",
    choices: ["0", "1", "2", "Infinitely many"], answer: 0,
    exprs: [{ expr: "y=x^2+2x+5", why: "Real solutions are the x-intercepts of this graph." }],
    hint: "Graph \\(y = x^2 + 2x + 5\\) and count how many times it touches the x-axis.",
    steps: ["Real solutions are where \\(y = x^2 + 2x + 5\\) crosses the x-axis.", "The discriminant is \\(b^2 - 4ac = 4 - 20 = -16\\), which is negative.", "So the graph never reaches the x-axis and there are 0 real solutions."],
  },
];
