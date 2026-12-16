/* SAT1600 Learning Center: the curriculum map (official Digital SAT domains and skills), the lesson list for every
 * skill, and the lazy loader for lesson content. Lessons are written per skill in ./<skill>.ts and loaded on first use. */
import type { L3 } from "../../types";
import type { LcLesson } from "../../lc";

const T = (en: string, ru: string, uz: string): L3 => ({ en, ru, uz });

export type LcSec = "math" | "rw";
export type LcMethod = "alg" | "graph" | "desmos" | "worked" | "strategy";
export type LcKind = "concept" | "method" | "desmos" | "strategy" | "words";
export interface LcSlot { id: string; title: L3; mins: number; kind: LcKind; ready?: boolean }
export interface LcDomain { id: string; sec: LcSec; name: L3; desc: L3; share: number; art: string }
export interface LcSkillDef {
  id: string; dom: string; sec: LcSec;
  /** Exact skill name in the question bank (College Board wording). */
  bank: string; bankDomain: string;
  name: L3; desc: L3; methods: LcMethod[]; pre: string[]; lessons: LcSlot[];
}

export const LC_DOMAINS: LcDomain[] = [
  { id: "alg", sec: "math", share: 35, art: "r/r-calc.webp", name: T("Algebra", "Алгебра", "Algebra"), desc: T("Linear equations, functions, systems and inequalities — solve them, graph them and model real situations with them.", "Линейные уравнения, функции, системы и неравенства: решать, строить графики и описывать реальные ситуации.", "Chiziqli tenglamalar, funksiyalar, sistemalar va tengsizliklar: yechish, grafik chizish va hayotiy vaziyatlarni ifodalash.") },
  { id: "adv", sec: "math", share: 35, art: "r/r-think.webp", name: T("Advanced Math", "Продвинутая математика", "Ilg‘or matematika"), desc: T("Quadratics, exponentials, polynomials and equivalent expressions — the largest share of hard Math questions.", "Квадратичные и показательные функции, многочлены и равносильные выражения — больше всего трудных заданий.", "Kvadrat va ko‘rsatkichli funksiyalar, ko‘phadlar va teng kuchli ifodalar — eng ko‘p qiyin savollar shu yerda.") },
  { id: "psda", sec: "math", share: 15, art: "r/r-progress.webp", name: T("Problem-Solving and Data Analysis", "Решение задач и анализ данных", "Masala yechish va ma’lumotlar tahlili"), desc: T("Ratios, percentages, statistics and probability with real-world data.", "Отношения, проценты, статистика и вероятность на реальных данных.", "Nisbatlar, foizlar, statistika va ehtimollik — real ma’lumotlar asosida.") },
  { id: "geo", sec: "math", share: 15, art: "r/r-target.webp", name: T("Geometry and Trigonometry", "Геометрия и тригонометрия", "Geometriya va trigonometriya"), desc: T("Area, volume, angles, triangles, right-triangle trigonometry and circles.", "Площадь, объём, углы, треугольники, тригонометрия прямоугольного треугольника и окружности.", "Yuza, hajm, burchaklar, uchburchaklar, to‘g‘ri burchakli uchburchak trigonometriyasi va aylanalar.") },
  { id: "ii", sec: "rw", share: 26, art: "r/r-read.webp", name: T("Information and Ideas", "Информация и идеи", "Ma’lumot va g‘oyalar"), desc: T("Find the central idea, use textual and quantitative evidence, and draw logical inferences.", "Находить главную мысль, использовать текстовые и числовые доказательства, делать логические выводы.", "Asosiy g‘oyani topish, matn va raqamli dalillardan foydalanish, mantiqiy xulosa chiqarish.") },
  { id: "cs", sec: "rw", share: 28, art: "r/r-books.webp", name: T("Craft and Structure", "Мастерство и структура", "Uslub va tuzilma"), desc: T("Words in context, text structure and purpose, and connections between two texts.", "Слова в контексте, структура и цель текста, связи между двумя текстами.", "Kontekstdagi so‘zlar, matn tuzilmasi va maqsadi, ikki matn o‘rtasidagi bog‘liqlik.") },
  { id: "eoi", sec: "rw", share: 20, art: "r/r-write.webp", name: T("Expression of Ideas", "Выражение идей", "G‘oyalarni ifodalash"), desc: T("Revise texts to meet a rhetorical goal and choose the transition that fits the logic.", "Редактировать текст под риторическую цель и выбирать связку, подходящую по логике.", "Matnni ritorik maqsadga moslab tahrirlash va mantiqqa mos bog‘lovchini tanlash.") },
  { id: "sec", sec: "rw", share: 26, art: "r/r-check.webp", name: T("Standard English Conventions", "Нормы английского языка", "Ingliz tili me’yorlari"), desc: T("Sentence boundaries, punctuation, agreement, verb forms and modifiers.", "Границы предложений, пунктуация, согласование, формы глаголов и определения.", "Gap chegaralari, tinish belgilari, moslik, fe’l shakllari va aniqlovchilar.") },
];

const L = (id: string, mins: number, kind: LcKind, title: L3, ready = false): LcSlot => ({ id, mins, kind, title, ready });

export const LC_SKILLS: LcSkillDef[] = [
  /* ───── Algebra ───── */
  { id: "a1", dom: "alg", sec: "math", bank: "Linear equations in one variable", bankDomain: "Algebra", methods: ["alg", "worked", "strategy"], pre: [],
    name: T("Linear equations in one variable", "Линейные уравнения с одной переменной", "Bir o‘zgaruvchili chiziqli tenglamalar"),
    desc: T("Solve equations like 3(x − 2) = 2x + 5, spot equations with no solution or infinitely many, and turn word problems into equations.", "Решать уравнения вида 3(x − 2) = 2x + 5, распознавать уравнения без решений и с бесконечным числом решений, составлять уравнения по условию.", "3(x − 2) = 2x + 5 kabi tenglamalarni yechish, yechimsiz va cheksiz yechimli tenglamalarni aniqlash, matnli masalani tenglamaga aylantirish."),
    lessons: [
      L("a1-l1", 12, "concept", T("What it means to solve an equation", "Что значит решить уравнение", "Tenglamani yechish nima degani"), true),
      L("a1-l2", 15, "method", T("Brackets, fractions and variables on both sides", "Скобки, дроби и переменная в обеих частях", "Qavslar, kasrlar va ikki tomondagi o‘zgaruvchi"), true),
      L("a1-l3", 12, "concept", T("No solution or infinitely many solutions", "Нет решений или бесконечно много решений", "Yechim yo‘q yoki cheksiz ko‘p yechim"), true),
      L("a1-l4", 15, "strategy", T("Word problems and SAT shortcuts", "Текстовые задачи и приёмы для SAT", "Matnli masalalar va SAT uchun qisqa yo‘llar"), true),
    ] },
  { id: "a2", dom: "alg", sec: "math", bank: "Linear functions", bankDomain: "Algebra", methods: ["alg", "graph", "desmos", "worked"], pre: ["a1"],
    name: T("Linear functions", "Линейные функции", "Chiziqli funksiyalar"),
    desc: T("Read slope and intercept from equations, tables and graphs, and interpret them in context.", "Определять угловой коэффициент и начальное значение по уравнению, таблице и графику и объяснять их смысл.", "Tenglama, jadval va grafikdan qiyalik va boshlang‘ich qiymatni aniqlash hamda ularning ma’nosini tushuntirish."),
    lessons: [
      L("a2-l1", 14, "concept", T("Slope and y-intercept", "Угловой коэффициент и пересечение с осью y", "Qiyalik va y o‘qi bilan kesishish"), true),
      L("a2-l2", 15, "desmos", T("Explore y = mx + b in Desmos", "Исследуем y = mx + b в Desmos", "Desmosʼda y = mx + b ni o‘rganamiz"), true),
      L("a2-l3", 14, "method", T("Functions from tables and two points", "Функция по таблице и двум точкам", "Jadval va ikki nuqta bo‘yicha funksiya"), true),
      L("a2-l4", 14, "strategy", T("What slope and intercept mean in context", "Смысл коэффициентов в задачах", "Masalalarda koeffitsiyentlarning ma’nosi"), true),
    ] },
  { id: "a3", dom: "alg", sec: "math", bank: "Linear equations in two variables", bankDomain: "Algebra", methods: ["alg", "graph", "desmos"], pre: ["a2"],
    name: T("Linear equations in two variables", "Линейные уравнения с двумя переменными", "Ikki o‘zgaruvchili chiziqli tenglamalar"),
    desc: T("Work with equations like 3x + 4y = 24: find solutions, intercepts and slope, and model situations with two quantities.", "Работать с уравнениями вида 3x + 4y = 24: находить решения, точки пересечения с осями и наклон, моделировать ситуации с двумя величинами.", "3x + 4y = 24 kabi tenglamalar bilan ishlash: yechimlar, o‘qlar bilan kesishish va qiyalikni topish, ikki miqdorli vaziyatlarni ifodalash."),
    lessons: [
      L("a3-l1", 13, "concept", T("Solutions are points on a line", "Решения — это точки на прямой", "Yechimlar — to‘g‘ri chiziqdagi nuqtalar"), true),
      L("a3-l2", 14, "method", T("Standard form, intercepts and slope", "Стандартная форма, точки пересечения и наклон", "Standart shakl, kesishish nuqtalari va qiyalik"), true),
      L("a3-l3", 15, "strategy", T("Modeling with two variables", "Моделирование с двумя переменными", "Ikki o‘zgaruvchi bilan modellashtirish"), true),
    ] },
  { id: "a4", dom: "alg", sec: "math", bank: "Systems of two linear equations in two variables", bankDomain: "Algebra", methods: ["alg", "graph", "desmos", "worked", "strategy"], pre: ["a2", "a3"],
    name: T("Systems of two linear equations", "Системы двух линейных уравнений", "Ikki chiziqli tenglama sistemasi"),
    desc: T("Find the pair (x, y) that makes two equations true — by substitution, elimination or graphing — and decide how many solutions a system has.", "Находить пару (x, y), удовлетворяющую двум уравнениям, — подстановкой, сложением или графически, — и определять число решений системы.", "Ikki tenglamani qanoatlantiradigan (x, y) juftini o‘rniga qo‘yish, qo‘shish yoki grafik usulida topish va sistemaning yechimlar sonini aniqlash."),
    lessons: [
      L("a4-l1", 12, "concept", T("What a system's solution means", "Что такое решение системы", "Sistemaning yechimi nima"), true),
      L("a4-l2", 15, "method", T("Substitution and elimination", "Подстановка и сложение", "O‘rniga qo‘yish va qo‘shish usuli"), true),
      L("a4-l3", 15, "desmos", T("Solve and check systems in Desmos", "Решаем и проверяем системы в Desmos", "Desmosʼda sistemalarni yechish va tekshirish"), true),
      L("a4-l4", 13, "concept", T("No solution or infinitely many", "Нет решений или бесконечно много", "Yechim yo‘q yoki cheksiz ko‘p"), true),
      L("a4-l5", 15, "strategy", T("Word problems that become systems", "Текстовые задачи, сводящиеся к системам", "Sistemaga keltiriladigan matnli masalalar"), true),
    ] },
  { id: "a5", dom: "alg", sec: "math", bank: "Linear inequalities in one or two variables", bankDomain: "Algebra", methods: ["alg", "graph", "desmos"], pre: ["a1", "a3"],
    name: T("Linear inequalities", "Линейные неравенства", "Chiziqli tengsizliklar"),
    desc: T("Solve inequalities, flip the sign correctly, read shaded regions and translate 'at least' and 'at most'.", "Решать неравенства, правильно менять знак, читать заштрихованные области и переводить «не меньше» и «не больше».", "Tengsizliklarni yechish, belgini to‘g‘ri almashtirish, bo‘yalgan sohalarni o‘qish va «kamida», «ko‘pi bilan» iboralarini ifodalash."),
    lessons: [
      L("a5-l1", 13, "concept", T("Solving one-variable inequalities", "Решение неравенств с одной переменной", "Bir o‘zgaruvchili tengsizliklarni yechish"), true),
      L("a5-l2", 14, "desmos", T("Two-variable inequalities and shading", "Неравенства с двумя переменными и штриховка", "Ikki o‘zgaruvchili tengsizliklar va bo‘yash"), true),
      L("a5-l3", 14, "strategy", T("'At least', 'at most' and constraints", "«Не меньше», «не больше» и ограничения", "«Kamida», «ko‘pi bilan» va cheklovlar"), true),
    ] },
  /* ───── Advanced Math ───── */
  { id: "v3", dom: "adv", sec: "math", bank: "Equivalent expressions", bankDomain: "Advanced Math", methods: ["alg", "worked", "strategy"], pre: ["a1"],
    name: T("Equivalent expressions", "Равносильные выражения", "Teng kuchli ifodalar"),
    desc: T("Expand, factor and rewrite expressions, including exponents and rational expressions.", "Раскрывать скобки, раскладывать на множители и преобразовывать выражения, включая степени и дроби.", "Qavslarni ochish, ko‘paytuvchilarga ajratish va ifodalarni, jumladan darajalar va kasrlarni, qayta yozish."),
    lessons: [
      L("v3-l1", 14, "method", T("Expanding and factoring", "Раскрытие скобок и разложение на множители", "Qavs ochish va ko‘paytuvchilarga ajratish")),
      L("v3-l2", 14, "method", T("Exponent rules and radicals", "Свойства степеней и корни", "Daraja xossalari va ildizlar")),
      L("v3-l3", 14, "method", T("Rational expressions", "Рациональные выражения", "Ratsional ifodalar")),
      L("v3-l4", 13, "strategy", T("Matching coefficients and plugging in", "Сравнение коэффициентов и подстановка чисел", "Koeffitsiyentlarni solishtirish va son qo‘yish")),
    ] },
  { id: "v2", dom: "adv", sec: "math", bank: "Nonlinear equations in one variable and systems of equations in two variables", bankDomain: "Advanced Math", methods: ["alg", "graph", "desmos", "worked"], pre: ["v3", "a4"],
    name: T("Nonlinear equations and systems", "Нелинейные уравнения и системы", "Nochiziqli tenglamalar va sistemalar"),
    desc: T("Solve quadratic, radical and rational equations, and systems with a line and a curve.", "Решать квадратные, иррациональные и дробные уравнения, а также системы из прямой и кривой.", "Kvadrat, irratsional va kasr tenglamalarni hamda to‘g‘ri chiziq va egri chiziqdan iborat sistemalarni yechish."),
    lessons: [
      L("v2-l1", 15, "method", T("Solving quadratics three ways", "Три способа решить квадратное уравнение", "Kvadrat tenglamani yechishning uch usuli")),
      L("v2-l2", 13, "concept", T("The discriminant and number of solutions", "Дискриминант и число решений", "Diskriminant va yechimlar soni")),
      L("v2-l3", 14, "method", T("Radical and rational equations", "Иррациональные и дробные уравнения", "Irratsional va kasr tenglamalar")),
      L("v2-l4", 15, "desmos", T("Line-and-curve systems in Desmos", "Системы «прямая и кривая» в Desmos", "Desmosʼda «to‘g‘ri chiziq va egri chiziq» sistemalari")),
    ] },
  { id: "v1", dom: "adv", sec: "math", bank: "Nonlinear functions", bankDomain: "Advanced Math", methods: ["alg", "graph", "desmos", "worked"], pre: ["a2", "v3"],
    name: T("Nonlinear functions", "Нелинейные функции", "Nochiziqli funksiyalar"),
    desc: T("Quadratic and exponential functions: vertex, zeros, growth and decay, and transformations.", "Квадратичные и показательные функции: вершина, нули, рост и убывание, преобразования графиков.", "Kvadrat va ko‘rsatkichli funksiyalar: uch, nollar, o‘sish va kamayish, grafik almashtirishlari."),
    lessons: [
      L("v1-l1", 14, "concept", T("Function notation and graphs", "Обозначение функции и графики", "Funksiya belgilanishi va grafiklar")),
      L("v1-l2", 15, "desmos", T("Parabolas: vertex, zeros and forms", "Парабола: вершина, нули и формы записи", "Parabola: uchi, nollari va yozilish shakllari")),
      L("v1-l3", 15, "method", T("Exponential growth and decay", "Показательный рост и убывание", "Ko‘rsatkichli o‘sish va kamayish")),
      L("v1-l4", 13, "desmos", T("Transformations of graphs", "Преобразования графиков", "Grafiklarni almashtirish")),
    ] },
  /* ───── Problem-Solving and Data Analysis ───── */
  { id: "p1", dom: "psda", sec: "math", bank: "Ratios, rates, proportional relationships, and units", bankDomain: "Problem-Solving and Data Analysis", methods: ["alg", "worked"], pre: [],
    name: T("Ratios, rates and units", "Отношения, скорости и единицы", "Nisbatlar, tezliklar va birliklar"), desc: T("Set up proportions, work with rates and convert units step by step.", "Составлять пропорции, работать со скоростями и переводить единицы.", "Proporsiya tuzish, tezliklar bilan ishlash va birliklarni o‘tkazish."),
    lessons: [L("p1-l1", 13, "method", T("Ratios and proportions", "Отношения и пропорции", "Nisbatlar va proporsiyalar")), L("p1-l2", 13, "method", T("Rates and unit conversion", "Скорости и перевод единиц", "Tezliklar va birliklarni o‘tkazish"))] },
  { id: "p2", dom: "psda", sec: "math", bank: "Percentages", bankDomain: "Problem-Solving and Data Analysis", methods: ["alg", "worked", "strategy"], pre: ["p1"],
    name: T("Percentages", "Проценты", "Foizlar"), desc: T("Percent of, percent change and repeated percent change.", "Процент от числа, изменение в процентах и многократное изменение.", "Sonning foizi, foiz o‘zgarishi va takroriy foiz o‘zgarishi."),
    lessons: [L("p2-l1", 12, "method", T("Percent of a number", "Процент от числа", "Sonning foizi")), L("p2-l2", 14, "method", T("Percent change and multipliers", "Изменение в процентах и множители", "Foiz o‘zgarishi va ko‘paytuvchilar"))] },
  { id: "p3", dom: "psda", sec: "math", bank: "One-variable data: Distributions and measures of center and spread", bankDomain: "Problem-Solving and Data Analysis", methods: ["graph", "worked"], pre: [],
    name: T("One-variable data", "Данные с одной переменной", "Bir o‘zgaruvchili ma’lumotlar"), desc: T("Mean, median, range and standard deviation; reading dot plots, histograms and box plots.", "Среднее, медиана, размах и стандартное отклонение; точечные диаграммы, гистограммы и ящики с усами.", "O‘rta qiymat, mediana, qulochlik va standart chetlanish; nuqtali diagramma, gistogramma va quti diagrammasi."),
    lessons: [L("p3-l1", 14, "concept", T("Center: mean and median", "Центр: среднее и медиана", "Markaz: o‘rta qiymat va mediana")), L("p3-l2", 14, "concept", T("Spread and data displays", "Разброс и способы показа данных", "Tarqoqlik va ma’lumotlarni ko‘rsatish"))] },
  { id: "p4", dom: "psda", sec: "math", bank: "Two-variable data: Models and scatterplots", bankDomain: "Problem-Solving and Data Analysis", methods: ["graph", "desmos", "worked"], pre: ["a2"],
    name: T("Two-variable data", "Данные с двумя переменными", "Ikki o‘zgaruvchili ma’lumotlar"), desc: T("Scatterplots, lines of best fit, and linear versus exponential models.", "Диаграммы рассеяния, линия наилучшего приближения, линейные и показательные модели.", "Sochilish diagrammalari, eng yaxshi yaqinlashish chizig‘i, chiziqli va ko‘rsatkichli modellar."),
    lessons: [L("p4-l1", 14, "concept", T("Scatterplots and lines of fit", "Диаграммы рассеяния и линии тренда", "Sochilish diagrammalari va trend chiziqlari")), L("p4-l2", 14, "desmos", T("Linear vs exponential models", "Линейные и показательные модели", "Chiziqli va ko‘rsatkichli modellar"))] },
  { id: "p5", dom: "psda", sec: "math", bank: "Probability and conditional probability", bankDomain: "Problem-Solving and Data Analysis", methods: ["alg", "worked"], pre: [],
    name: T("Probability", "Вероятность", "Ehtimollik"), desc: T("Probability from counts and two-way tables, including conditional probability.", "Вероятность по количествам и таблицам сопряжённости, включая условную вероятность.", "Sanoq va ikki tomonlama jadvallar bo‘yicha ehtimollik, shartli ehtimollik ham."),
    lessons: [L("p5-l1", 13, "concept", T("Probability and two-way tables", "Вероятность и таблицы сопряжённости", "Ehtimollik va ikki tomonlama jadvallar")), L("p5-l2", 13, "method", T("Conditional probability", "Условная вероятность", "Shartli ehtimollik"))] },
  { id: "p6", dom: "psda", sec: "math", bank: "Inference from sample statistics and margin of error", bankDomain: "Problem-Solving and Data Analysis", methods: ["worked", "strategy"], pre: ["p3"],
    name: T("Inference and margin of error", "Выводы по выборке и погрешность", "Tanlanma bo‘yicha xulosa va xatolik chegarasi"), desc: T("What a sample tells you about a population, and what a margin of error means.", "Что выборка говорит о генеральной совокупности и что означает предел погрешности.", "Tanlanma butun to‘plam haqida nima deydi va xatolik chegarasi nimani anglatadi."),
    lessons: [L("p6-l1", 13, "concept", T("Samples, populations and margin of error", "Выборка, совокупность и погрешность", "Tanlanma, to‘plam va xatolik chegarasi"))] },
  { id: "p7", dom: "psda", sec: "math", bank: "Evaluating statistical claims: Observational studies and experiments", bankDomain: "Problem-Solving and Data Analysis", methods: ["strategy"], pre: ["p6"],
    name: T("Evaluating statistical claims", "Оценка статистических утверждений", "Statistik da’volarni baholash"), desc: T("Random sampling versus random assignment, and which conclusions a study supports.", "Случайная выборка и случайное распределение, какие выводы допускает исследование.", "Tasodifiy tanlash va tasodifiy taqsimlash, tadqiqot qaysi xulosalarni qo‘llab-quvvatlaydi."),
    lessons: [L("p7-l1", 13, "strategy", T("Experiments, studies and valid conclusions", "Эксперименты, наблюдения и верные выводы", "Tajribalar, kuzatishlar va to‘g‘ri xulosalar"))] },
  /* ───── Geometry and Trigonometry ───── */
  { id: "g1", dom: "geo", sec: "math", bank: "Area and volume", bankDomain: "Geometry and Trigonometry", methods: ["alg", "worked"], pre: [],
    name: T("Area and volume", "Площадь и объём", "Yuza va hajm"), desc: T("Areas of plane figures, volumes of solids, and how scaling changes them.", "Площади фигур, объёмы тел и как они меняются при масштабировании.", "Shakllar yuzasi, jismlar hajmi va o‘lchamni o‘zgartirganda ular qanday o‘zgaradi."),
    lessons: [L("g1-l1", 14, "method", T("Area of plane figures", "Площади плоских фигур", "Tekis shakllar yuzasi")), L("g1-l2", 14, "method", T("Volume and scaling", "Объём и масштабирование", "Hajm va masshtab"))] },
  { id: "g2", dom: "geo", sec: "math", bank: "Lines, angles, and triangles", bankDomain: "Geometry and Trigonometry", methods: ["alg", "worked"], pre: [],
    name: T("Lines, angles and triangles", "Прямые, углы и треугольники", "To‘g‘ri chiziqlar, burchaklar va uchburchaklar"), desc: T("Parallel lines, angle relationships, triangle sums and similar triangles.", "Параллельные прямые, связи между углами, сумма углов треугольника и подобие.", "Parallel to‘g‘ri chiziqlar, burchaklar orasidagi bog‘liqlik, uchburchak burchaklari yig‘indisi va o‘xshashlik."),
    lessons: [L("g2-l1", 13, "concept", T("Angle relationships", "Соотношения углов", "Burchaklar orasidagi munosabatlar")), L("g2-l2", 14, "method", T("Similar triangles", "Подобные треугольники", "O‘xshash uchburchaklar"))] },
  { id: "g3", dom: "geo", sec: "math", bank: "Right triangles and trigonometry", bankDomain: "Geometry and Trigonometry", methods: ["alg", "graph", "worked"], pre: ["g2"],
    name: T("Right triangles and trigonometry", "Прямоугольные треугольники и тригонометрия", "To‘g‘ri burchakli uchburchaklar va trigonometriya"), desc: T("The Pythagorean theorem, special right triangles, SOH-CAH-TOA and radians.", "Теорема Пифагора, особые прямоугольные треугольники, синус, косинус, тангенс и радианы.", "Pifagor teoremasi, maxsus to‘g‘ri burchakli uchburchaklar, sinus, kosinus, tangens va radianlar."),
    lessons: [L("g3-l1", 14, "method", T("Pythagoras and special triangles", "Пифагор и особые треугольники", "Pifagor va maxsus uchburchaklar")), L("g3-l2", 15, "method", T("Sine, cosine and tangent", "Синус, косинус и тангенс", "Sinus, kosinus va tangens"))] },
  { id: "g4", dom: "geo", sec: "math", bank: "Circles", bankDomain: "Geometry and Trigonometry", methods: ["alg", "graph", "desmos", "worked"], pre: ["g3"],
    name: T("Circles", "Окружности", "Aylanalar"), desc: T("Arcs, sectors, central angles and the equation of a circle.", "Дуги, секторы, центральные углы и уравнение окружности.", "Yoylar, sektorlar, markaziy burchaklar va aylana tenglamasi."),
    lessons: [L("g4-l1", 14, "method", T("Arcs, sectors and angles", "Дуги, секторы и углы", "Yoylar, sektorlar va burchaklar")), L("g4-l2", 15, "desmos", T("The equation of a circle", "Уравнение окружности", "Aylana tenglamasi"))] },
  /* ───── Reading and Writing ───── */
  { id: "i1", dom: "ii", sec: "rw", bank: "Central Ideas and Details", bankDomain: "Information and Ideas", methods: ["strategy", "worked"], pre: [],
    name: T("Central ideas and details", "Главная мысль и детали", "Asosiy g‘oya va tafsilotlar"), desc: T("Identify what a text is mainly about and which details support it.", "Определять, о чём главным образом текст и какие детали это подтверждают.", "Matn asosan nima haqida ekanini va buni qaysi tafsilotlar tasdiqlashini aniqlash."),
    lessons: [
      L("i1-l1", 13, "concept", T("What a central idea is", "Что такое главная мысль", "Asosiy g‘oya nima"), true),
      L("i1-l2", 13, "method", T("Details: what the text actually says", "Детали: что на самом деле сказано в тексте", "Tafsilotlar: matnda aslida nima deyilgan"), true),
      L("i1-l3", 14, "strategy", T("Central ideas in stories and poems", "Главная мысль в рассказах и стихах", "Hikoya va she’rlarda asosiy g‘oya"), true),
    ] },
  { id: "i2", dom: "ii", sec: "rw", bank: "Command of Evidence", bankDomain: "Information and Ideas", methods: ["strategy", "worked"], pre: ["i1"],
    name: T("Command of evidence", "Работа с доказательствами", "Dalillar bilan ishlash"), desc: T("Choose the quotation or the data that best supports a claim.", "Выбирать цитату или данные, которые лучше всего подтверждают утверждение.", "Da’voni eng yaxshi tasdiqlaydigan iqtibos yoki ma’lumotni tanlash."),
    lessons: [
      L("i2-l1", 14, "method", T("Findings that support or weaken a claim", "Данные, которые подтверждают или ослабляют утверждение", "Da’voni tasdiqlaydigan yoki zaiflashtiradigan dalillar"), true),
      L("i2-l2", 13, "strategy", T("Quotations that illustrate a claim", "Цитаты, иллюстрирующие утверждение", "Da’voni ko‘rsatib beradigan iqtiboslar"), true),
      L("i2-l3", 14, "method", T("Reading tables and graphs", "Как читать таблицы и графики", "Jadval va grafiklarni o‘qish"), true),
      L("i2-l4", 14, "strategy", T("Data that completes the claim: traps", "Данные, завершающие утверждение: ловушки", "Da’voni yakunlaydigan ma’lumotlar: tuzoqlar"), true),
    ] },
  { id: "i3", dom: "ii", sec: "rw", bank: "Inferences", bankDomain: "Information and Ideas", methods: ["strategy", "worked"], pre: ["i1"],
    name: T("Inferences", "Логические выводы", "Mantiqiy xulosalar"), desc: T("Complete a text with the most logical conclusion.", "Завершать текст самым логичным выводом.", "Matnni eng mantiqiy xulosa bilan yakunlash."),
    lessons: [
      L("i3-l1", 13, "concept", T("What makes a completion logical", "Что делает вывод логичным", "Xulosani nima mantiqiy qiladi"), true),
      L("i3-l2", 14, "method", T("Build the chain of reasoning", "Выстраиваем цепочку рассуждений", "Mulohaza zanjirini quramiz"), true),
      L("i3-l3", 14, "strategy", T("Too strong, off topic, opposite: inference traps", "Слишком сильно, не по теме, наоборот: ловушки выводов", "Juda kuchli, mavzudan tashqari, teskari: xulosa tuzoqlari"), true),
    ] },
  { id: "c1", dom: "cs", sec: "rw", bank: "Words in Context", bankDomain: "Craft and Structure", methods: ["strategy", "worked"], pre: [],
    name: T("Words in context", "Слова в контексте", "Kontekstdagi so‘zlar"), desc: T("Choose the most precise word for the context.", "Выбирать самое точное слово для контекста.", "Kontekstga eng aniq mos so‘zni tanlash."),
    lessons: [L("c1-l1", 12, "strategy", T("Predict, then match", "Сначала предскажи, потом выбери", "Avval taxmin qil, keyin tanla")), L("c1-l2", 12, "words", T("High-value SAT words", "Важные слова SAT", "SAT uchun muhim so‘zlar"))] },
  { id: "c2", dom: "cs", sec: "rw", bank: "Text Structure and Purpose", bankDomain: "Craft and Structure", methods: ["strategy", "worked"], pre: ["i1"],
    name: T("Text structure and purpose", "Структура и цель текста", "Matn tuzilmasi va maqsadi"), desc: T("Describe how a text is built and why the author wrote a sentence.", "Описывать, как построен текст и зачем автор написал предложение.", "Matn qanday qurilganini va muallif gapni nima uchun yozganini tushuntirish."),
    lessons: [L("c2-l1", 13, "strategy", T("Function of a sentence and overall structure", "Роль предложения и общая структура", "Gapning vazifasi va umumiy tuzilma"))] },
  { id: "c3", dom: "cs", sec: "rw", bank: "Cross-Text Connections", bankDomain: "Craft and Structure", methods: ["strategy", "worked"], pre: ["c2"],
    name: T("Cross-text connections", "Связи между текстами", "Matnlararo bog‘liqlik"), desc: T("Predict how the author of one text would respond to another.", "Предсказывать, как автор одного текста ответил бы на другой.", "Bir matn muallifi boshqasiga qanday javob berishini taxmin qilish."),
    lessons: [L("c3-l1", 13, "strategy", T("Comparing two authors", "Сравнение двух авторов", "Ikki muallifni solishtirish"))] },
  { id: "e1", dom: "eoi", sec: "rw", bank: "Rhetorical Synthesis", bankDomain: "Expression of Ideas", methods: ["strategy", "worked"], pre: [],
    name: T("Rhetorical synthesis", "Риторический синтез", "Ritorik sintez"), desc: T("Use notes to accomplish a specific writing goal.", "Использовать заметки для достижения конкретной цели.", "Eslatmalardan aniq yozish maqsadiga erishish uchun foydalanish."),
    lessons: [L("e1-l1", 12, "strategy", T("Match the goal, not the notes", "Отвечай на цель, а не пересказывай", "Eslatmani emas, maqsadni bajar"))] },
  { id: "e2", dom: "eoi", sec: "rw", bank: "Transitions", bankDomain: "Expression of Ideas", methods: ["strategy", "worked"], pre: [],
    name: T("Transitions", "Связующие слова", "Bog‘lovchi so‘zlar"), desc: T("Choose the transition that shows the logical relationship.", "Выбирать связку, которая показывает логическую связь.", "Mantiqiy bog‘lanishni ko‘rsatadigan bog‘lovchini tanlash."),
    lessons: [L("e2-l1", 12, "strategy", T("Contrast, cause, addition and example", "Противопоставление, причина, добавление и пример", "Qarama-qarshilik, sabab, qo‘shimcha va misol"))] },
  { id: "s1", dom: "sec", sec: "rw", bank: "Boundaries", bankDomain: "Standard English Conventions", methods: ["strategy", "worked"], pre: [],
    name: T("Boundaries", "Границы предложений", "Gap chegaralari"), desc: T("Periods, semicolons, colons, commas and dashes between clauses.", "Точки, точки с запятой, двоеточия, запятые и тире между частями предложения.", "Gap qismlari orasidagi nuqta, nuqtali vergul, ikki nuqta, vergul va tire."),
    lessons: [L("s1-l1", 14, "method", T("Joining independent clauses", "Соединение независимых частей", "Mustaqil gaplarni bog‘lash")), L("s1-l2", 13, "method", T("Colons, dashes and nonessential elements", "Двоеточия, тире и необязательные элементы", "Ikki nuqta, tire va ixtiyoriy qismlar"))] },
  { id: "s2", dom: "sec", sec: "rw", bank: "Form, Structure, and Sense", bankDomain: "Standard English Conventions", methods: ["strategy", "worked"], pre: [],
    name: T("Form, structure and sense", "Форма, структура и смысл", "Shakl, tuzilma va ma’no"), desc: T("Subject-verb agreement, pronouns, verb tense and modifiers.", "Согласование подлежащего и сказуемого, местоимения, времена глаголов и определения.", "Ega va kesim mosligi, olmoshlar, fe’l zamonlari va aniqlovchilar."),
    lessons: [L("s2-l1", 13, "method", T("Agreement and pronouns", "Согласование и местоимения", "Moslik va olmoshlar")), L("s2-l2", 13, "method", T("Verb forms and modifiers", "Формы глаголов и определения", "Fe’l shakllari va aniqlovchilar"))] },
];

export const LC_SKILL: Record<string, LcSkillDef> = Object.fromEntries(LC_SKILLS.map((s) => [s.id, s]));
export const LC_DOM: Record<string, LcDomain> = Object.fromEntries(LC_DOMAINS.map((d) => [d.id, d]));
export const LC_SLOT: Record<string, LcSlot & { skill: string; n: number }> = Object.fromEntries(
  LC_SKILLS.flatMap((s) => s.lessons.map((l, n) => [l.id, { ...l, skill: s.id, n }])),
);
export const lcSkillsOf = (dom: string) => LC_SKILLS.filter((s) => s.dom === dom);
/** Domain share of its section's questions, in % (College Board blueprint), split evenly across the domain's skills. */
export const lcWeight = (skill: string) => { const s = LC_SKILL[skill]; const d = LC_DOM[s.dom]; return d.share / lcSkillsOf(d.id).length; };

/* Lesson content, one file per skill, loaded on first use. */
const FILES: Record<string, () => Promise<{ LESSONS: LcLesson[] }>> = {
  a1: () => import("./a1"), a2: () => import("./a2"), a3: () => import("./a3"), a4: () => import("./a4"), a5: () => import("./a5"),
  i1: () => import("./i1"), i2: () => import("./i2"), i3: () => import("./i3"),
};
const cache: Record<string, LcLesson> = {};
const loading: Record<string, Promise<void> | undefined> = {};
export const lcHasContent = (skill: string) => !!FILES[skill];
export async function loadLcLesson(id: string): Promise<LcLesson | undefined> {
  if (cache[id]) return cache[id];
  const s = LC_SLOT[id];
  if (!s?.ready || !FILES[s.skill]) return undefined;
  await (loading[s.skill] ||= FILES[s.skill]().then((m) => { for (const l of m.LESSONS) cache[l.id] ||= l; }, () => { delete loading[s.skill]; }));
  return cache[id];
}
export * from "./videos";
