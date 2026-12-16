/* Learning Center · Algebra · Linear functions. Original SAT1600 content. */
import type { LcLesson } from "../../lc";
import type { L3 } from "../../types";

const T = (en: string, ru: string, uz: string): L3 => ({ en, ru, uz });

export const LESSONS: LcLesson[] = [
  {
    id: "a2-l1", skill: "a2",
    goals: [
      T("Explain slope as rise over run and as a rate of change", "Объяснять угловой коэффициент как отношение подъёма к шагу и как скорость изменения", "Qiyalikni ko‘tarilishning siljishga nisbati va o‘zgarish tezligi sifatida tushuntirish"),
      T("Find the slope of a line from two points", "Находить угловой коэффициент прямой по двум точкам", "To‘g‘ri chiziqning qiyaligini ikki nuqta orqali topish"),
      T("Read and evaluate function notation like \\(f(3)\\)", "Читать и вычислять запись функции вида \\(f(3)\\)", "\\(f(3)\\) kabi funksiya yozuvini o‘qish va hisoblash"),
    ],
    sections: [
      { h: T("Slope is a rate of change", "Угловой коэффициент — скорость изменения", "Qiyalik — o‘zgarish tezligi"), blocks: [
        { t: "text", body: T(
          "A **linear function** has a graph that is a straight line. Its most common form is \\(y = mx + b\\).\n\nThe number \\(m\\) is the **slope**: how much \\(y\\) changes when \\(x\\) increases by 1. On a graph it is **rise over run** — go 1 step right, then \\(m\\) steps up (or down if \\(m\\) is negative).\n\nThe number \\(b\\) is the **y-intercept**: the value of \\(y\\) when \\(x = 0\\), where the line crosses the \\(y\\)-axis.",
          "**Линейная функция** — функция, график которой прямая. Чаще всего её записывают как \\(y = mx + b\\).\n\nЧисло \\(m\\) — **угловой коэффициент**: на сколько меняется \\(y\\), когда \\(x\\) увеличивается на 1. На графике это **подъём, делённый на шаг**: сделайте 1 шаг вправо, затем \\(m\\) шагов вверх (или вниз, если \\(m\\) отрицательное).\n\nЧисло \\(b\\) — **точка пересечения с осью y**: значение \\(y\\) при \\(x = 0\\), там, где прямая пересекает ось \\(y\\).",
          "**Chiziqli funksiya** — grafigi to‘g‘ri chiziq bo‘lgan funksiya. U ko‘pincha \\(y = mx + b\\) ko‘rinishida yoziladi.\n\n\\(m\\) soni — **qiyalik**: \\(x\\) 1 ga ortganda \\(y\\) qanchaga o‘zgarishi. Grafikda bu **ko‘tarilishning siljishga nisbati**: 1 qadam o‘ngga, so‘ng \\(m\\) qadam yuqoriga (\\(m\\) manfiy bo‘lsa — pastga).\n\n\\(b\\) soni — **y o‘qi bilan kesishish nuqtasi**: \\(x = 0\\) bo‘lgandagi \\(y\\) qiymati, ya’ni chiziq \\(y\\) o‘qini kesib o‘tadigan joy.") },
        { t: "desmos", exprs: [{ latex: "y=3x+2", c: "g" }, { latex: "(0,2)", c: "p" }, { latex: "(1,5)", c: "b" }], bounds: [-4, 4, -6, 10],
          insight: T("Start at the purple point (0, 2): that is \\(b = 2\\). Move 1 right and 3 up to reach (1, 5): that is \\(m = 3\\).", "Начните с фиолетовой точки (0, 2) — это \\(b = 2\\). Сдвиньтесь на 1 вправо и на 3 вверх — попадёте в (1, 5): это \\(m = 3\\).", "Binafsha (0, 2) nuqtadan boshlang — bu \\(b = 2\\). 1 o‘ngga va 3 yuqoriga siljisangiz, (1, 5) ga kelasiz — bu \\(m = 3\\).") },
      ] },
      { h: T("Slope from two points", "Угловой коэффициент по двум точкам", "Ikki nuqta bo‘yicha qiyalik"), blocks: [
        { t: "text", body: T(
          "If you know two points on a line, divide the change in \\(y\\) by the change in \\(x\\). Subtract in the **same order** on the top and on the bottom.",
          "Если известны две точки прямой, разделите изменение \\(y\\) на изменение \\(x\\). Вычитайте в **одном и том же порядке** в числителе и в знаменателе.",
          "Agar chiziqdagi ikki nuqta ma’lum bo‘lsa, \\(y\\) ning o‘zgarishini \\(x\\) ning o‘zgarishiga bo‘ling. Suratda ham, maxrajda ham **bir xil tartibda** ayiring.") },
        { t: "math", tex: "m = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{\\text{rise}}{\\text{run}}", note: T("Rise is the vertical change, run is the horizontal change.", "Подъём — изменение по вертикали, шаг — изменение по горизонтали.", "Ko‘tarilish — vertikal o‘zgarish, siljish — gorizontal o‘zgarish.") },
        { t: "worked", prob: T("A line passes through \\((1, 4)\\) and \\((5, 12)\\). Find its slope and its equation.", "Прямая проходит через \\((1, 4)\\) и \\((5, 12)\\). Найдите её угловой коэффициент и уравнение.", "To‘g‘ri chiziq \\((1, 4)\\) va \\((5, 12)\\) nuqtalardan o‘tadi. Uning qiyaligi va tenglamasini toping."), bounds: [-3, 7, -2, 15],
          steps: [
            { tex: "m = \\frac{12 - 4}{5 - 1} = \\frac{8}{4} = 2", say: T("Rise 8, run 4, so the slope is 2.", "Подъём 8, шаг 4 — угловой коэффициент равен 2.", "Ko‘tarilish 8, siljish 4 — qiyalik 2 ga teng."), graph: [{ latex: "(1,4)", c: "b" }, { latex: "(5,12)", c: "b" }] },
            { tex: "4 = 2(1) + b \\;\\Rightarrow\\; b = 2", say: T("Put one point into \\(y = 2x + b\\) to find \\(b\\).", "Подставьте одну точку в \\(y = 2x + b\\), чтобы найти \\(b\\).", "\\(b\\) ni topish uchun bitta nuqtani \\(y = 2x + b\\) ga qo‘ying.") },
            { tex: "y = 2x + 2", say: T("Write the equation. The line crosses the \\(y\\)-axis at \\((0, 2)\\).", "Записываем уравнение. Прямая пересекает ось \\(y\\) в точке \\((0, 2)\\).", "Tenglamani yozamiz. Chiziq \\(y\\) o‘qini \\((0, 2)\\) nuqtada kesadi."), graph: [{ latex: "y=2x+2", c: "g" }, { latex: "(0,2)", c: "p" }] },
          ],
          verify: T("Check the other point: \\(2(5) + 2 = 12\\) ✓.", "Проверим другую точку: \\(2(5) + 2 = 12\\) ✓.", "Ikkinchi nuqtani tekshiramiz: \\(2(5) + 2 = 12\\) ✓.") },
        { t: "try", id: "a2-l1-t1", q: T("What is the slope of the line through \\((-2, 7)\\) and \\((4, -5)\\)?", "Чему равен угловой коэффициент прямой, проходящей через \\((-2, 7)\\) и \\((4, -5)\\)?", "\\((-2, 7)\\) va \\((4, -5)\\) nuqtalardan o‘tuvchi chiziqning qiyaligi nechaga teng?"),
          choices: ["\\(-2\\)", "\\(2\\)", "\\(-\\tfrac{1}{2}\\)", "\\(\\tfrac{1}{3}\\)"], answer: 0,
          hint: T("Subtract the \\(y\\)-values and the \\(x\\)-values in the same order.", "Вычитайте значения \\(y\\) и значения \\(x\\) в одном порядке.", "\\(y\\) qiymatlarini ham, \\(x\\) qiymatlarini ham bir xil tartibda ayiring."),
          why: T("\\(m = \\frac{-5 - 7}{4 - (-2)} = \\frac{-12}{6} = -2\\). The line falls as you move right, so the slope must be negative.", "\\(m = \\frac{-5 - 7}{4 - (-2)} = \\frac{-12}{6} = -2\\). При движении вправо прямая опускается, поэтому коэффициент отрицательный.", "\\(m = \\frac{-5 - 7}{4 - (-2)} = \\frac{-12}{6} = -2\\). O‘ngga harakatlanganda chiziq pastga tushadi, shuning uchun qiyalik manfiy.") },
      ] },
      { h: T("Function notation", "Запись функции", "Funksiya yozuvi"), blocks: [
        { t: "text", body: T(
          "On the SAT a linear function is often written as \\(f(x) = mx + b\\) instead of \\(y = mx + b\\). The symbol \\(f(x)\\) is read “f of x” and simply means “the output when the input is \\(x\\)”.\n\nTo find \\(f(a)\\), replace **every** \\(x\\) with \\(a\\). For \\(f(x) = 4x - 3\\): \\(f(5) = 4(5) - 3 = 17\\) and \\(f(-2) = 4(-2) - 3 = -11\\). The point \\((5, 17)\\) lies on the graph of \\(f\\).",
          "На SAT линейную функцию часто записывают как \\(f(x) = mx + b\\) вместо \\(y = mx + b\\). Запись \\(f(x)\\) читается «эф от икс» и означает «значение функции при входе \\(x\\)».\n\nЧтобы найти \\(f(a)\\), замените **каждый** \\(x\\) на \\(a\\). Для \\(f(x) = 4x - 3\\): \\(f(5) = 4(5) - 3 = 17\\) и \\(f(-2) = 4(-2) - 3 = -11\\). Точка \\((5, 17)\\) лежит на графике \\(f\\).",
          "SATda chiziqli funksiya ko‘pincha \\(y = mx + b\\) o‘rniga \\(f(x) = mx + b\\) ko‘rinishida yoziladi. \\(f(x)\\) «ef iks» deb o‘qiladi va «kirish \\(x\\) bo‘lgandagi chiqish qiymati» degani.\n\n\\(f(a)\\) ni topish uchun **har bir** \\(x\\) o‘rniga \\(a\\) ni qo‘ying. \\(f(x) = 4x - 3\\) uchun: \\(f(5) = 4(5) - 3 = 17\\) va \\(f(-2) = 4(-2) - 3 = -11\\). \\((5, 17)\\) nuqta \\(f\\) grafigida yotadi.") },
        { t: "rules", items: [
          T("\\(f(a)\\) = the output for input \\(a\\): substitute \\(a\\) for \\(x\\).", "\\(f(a)\\) — значение при входе \\(a\\): подставьте \\(a\\) вместо \\(x\\).", "\\(f(a)\\) — kirish \\(a\\) bo‘lgandagi qiymat: \\(x\\) o‘rniga \\(a\\) ni qo‘ying."),
          T("\\(f(0) = b\\): the y-intercept is the output at \\(x = 0\\).", "\\(f(0) = b\\): точка пересечения с осью y — значение при \\(x = 0\\).", "\\(f(0) = b\\): y o‘qi bilan kesishish — \\(x = 0\\) dagi qiymat."),
          T("If \\(f(a) = k\\), the point \\((a, k)\\) is on the graph.", "Если \\(f(a) = k\\), точка \\((a, k)\\) лежит на графике.", "Agar \\(f(a) = k\\) bo‘lsa, \\((a, k)\\) nuqta grafikda yotadi."),
        ] },
        { t: "try", id: "a2-l1-t2", q: T("If \\(g(x) = -3x + 10\\), what is the value of \\(g(4)\\)?", "Если \\(g(x) = -3x + 10\\), чему равно \\(g(4)\\)?", "Agar \\(g(x) = -3x + 10\\) bo‘lsa, \\(g(4)\\) nimaga teng?"), answer: "-2",
          why: T("\\(g(4) = -3(4) + 10 = -12 + 10 = -2\\).", "\\(g(4) = -3(4) + 10 = -12 + 10 = -2\\).", "\\(g(4) = -3(4) + 10 = -12 + 10 = -2\\).") },
        { t: "try", id: "a2-l1-t3", q: T("The function \\(f\\) is defined by \\(f(x) = 2x + 5\\). If \\(f(a) = 17\\), what is the value of \\(a\\)?", "Функция задана формулой \\(f(x) = 2x + 5\\). Если \\(f(a) = 17\\), чему равно \\(a\\)?", "\\(f\\) funksiya \\(f(x) = 2x + 5\\) formula bilan berilgan. Agar \\(f(a) = 17\\) bo‘lsa, \\(a\\) nimaga teng?"),
          choices: ["\\(6\\)", "\\(11\\)", "\\(39\\)", "\\(\\tfrac{17}{2}\\)"], answer: 0,
          hint: T("Here the output is given. Set \\(2a + 5\\) equal to 17.", "Здесь дано значение функции. Приравняйте \\(2a + 5\\) к 17.", "Bu yerda chiqish qiymati berilgan. \\(2a + 5\\) ni 17 ga tenglang."),
          why: T("\\(2a + 5 = 17 \\Rightarrow 2a = 12 \\Rightarrow a = 6\\). Choice C is \\(f(17)\\) — the input and output were swapped.", "\\(2a + 5 = 17 \\Rightarrow 2a = 12 \\Rightarrow a = 6\\). Вариант C — это \\(f(17)\\): вход и выход перепутаны.", "\\(2a + 5 = 17 \\Rightarrow 2a = 12 \\Rightarrow a = 6\\). C variant — bu \\(f(17)\\): kirish va chiqish almashtirilgan.") },
      ] },
      { h: T("Avoid these mistakes", "Избегайте этих ошибок", "Bu xatolardan saqlaning"), blocks: [
        { t: "traps", items: [
          { wrong: T("Dividing run by rise: \\(\\frac{x_2 - x_1}{y_2 - y_1}\\).", "Делить шаг на подъём: \\(\\frac{x_2 - x_1}{y_2 - y_1}\\).", "Siljishni ko‘tarilishga bo‘lish: \\(\\frac{x_2 - x_1}{y_2 - y_1}\\)."), right: T("Change in \\(y\\) always goes on top.", "Изменение \\(y\\) всегда в числителе.", "\\(y\\) ning o‘zgarishi doim suratda bo‘ladi.") },
          { wrong: T("Mixing the order: \\(\\frac{y_2 - y_1}{x_1 - x_2}\\) flips the sign.", "Путать порядок: \\(\\frac{y_2 - y_1}{x_1 - x_2}\\) меняет знак.", "Tartibni aralashtirish: \\(\\frac{y_2 - y_1}{x_1 - x_2}\\) ishorani o‘zgartiradi."), right: T("Start with the same point on top and bottom.", "Начинайте с одной и той же точки и в числителе, и в знаменателе.", "Suratda ham, maxrajda ham bir xil nuqtadan boshlang.") },
          { wrong: T("Reading \\(f(3)\\) as “\\(f\\) times 3”.", "Читать \\(f(3)\\) как «\\(f\\) умножить на 3».", "\\(f(3)\\) ni «\\(f\\) karra 3» deb o‘qish."), right: T("\\(f(3)\\) is the output when \\(x = 3\\).", "\\(f(3)\\) — значение функции при \\(x = 3\\).", "\\(f(3)\\) — \\(x = 3\\) bo‘lgandagi funksiya qiymati.") },
        ] },
        { t: "tip", body: T("Before calculating a slope, glance at the two points: if \\(y\\) goes down as \\(x\\) goes up, the slope is negative. This 2-second sign check eliminates half of the wrong choices.", "Прежде чем считать угловой коэффициент, взгляните на точки: если \\(y\\) уменьшается при росте \\(x\\), коэффициент отрицательный. Эта проверка знака за 2 секунды отсекает половину неверных вариантов.", "Qiyalikni hisoblashdan oldin nuqtalarga qarang: \\(x\\) ortganda \\(y\\) kamaysa, qiyalik manfiy. Ishorani 2 soniyada tekshirish noto‘g‘ri variantlarning yarmini olib tashlaydi.") },
      ] },
    ],
    summary: [
      T("Slope \\(m\\) = rise over run = change in \\(y\\) per 1 unit of \\(x\\).", "Угловой коэффициент \\(m\\) = подъём / шаг = изменение \\(y\\) на 1 единицу \\(x\\).", "Qiyalik \\(m\\) = ko‘tarilish / siljish = \\(x\\) ning 1 birligiga \\(y\\) ning o‘zgarishi."),
      T("From two points: \\(m = \\frac{y_2 - y_1}{x_2 - x_1}\\), same order top and bottom.", "По двум точкам: \\(m = \\frac{y_2 - y_1}{x_2 - x_1}\\), порядок вычитания одинаковый.", "Ikki nuqtadan: \\(m = \\frac{y_2 - y_1}{x_2 - x_1}\\), ayirish tartibi bir xil."),
      T("\\(f(a)\\) means substitute \\(a\\) for \\(x\\); \\(f(0)\\) is the y-intercept.", "\\(f(a)\\) — подставьте \\(a\\) вместо \\(x\\); \\(f(0)\\) — пересечение с осью y.", "\\(f(a)\\) — \\(x\\) o‘rniga \\(a\\) ni qo‘ying; \\(f(0)\\) — y o‘qi bilan kesishish."),
    ],
  },
  {
    id: "a2-l2", skill: "a2",
    goals: [
      T("See how \\(m\\) controls steepness and direction", "Видеть, как \\(m\\) задаёт крутизну и направление", "\\(m\\) tiklik va yo‘nalishni qanday belgilashini ko‘rish"),
      T("See how \\(b\\) shifts a line and recognise parallel lines", "Видеть, как \\(b\\) сдвигает прямую, и узнавать параллельные прямые", "\\(b\\) chiziqni qanday surishini ko‘rish va parallel chiziqlarni tanish"),
      T("Use Desmos to find function values and x-intercepts", "Находить в Desmos значения функции и точки пересечения с осью x", "Desmos yordamida funksiya qiymatlari va x o‘qi bilan kesishish nuqtalarini topish"),
    ],
    sections: [
      { h: T("Play with m and b", "Поиграйте с m и b", "m va b bilan tajriba qiling"), blocks: [
        { t: "text", body: T(
          "Drag the sliders and watch the line. Change only \\(m\\) first, then only \\(b\\). Try to answer: what happens when \\(m\\) is negative? When \\(m = 0\\)? Does changing \\(b\\) ever change the steepness?",
          "Двигайте ползунки и следите за прямой. Сначала меняйте только \\(m\\), потом только \\(b\\). Попробуйте ответить: что происходит при отрицательном \\(m\\)? При \\(m = 0\\)? Меняет ли \\(b\\) крутизну?",
          "Slayderlarni suring va chiziqni kuzating. Avval faqat \\(m\\) ni, keyin faqat \\(b\\) ni o‘zgartiring. Javob berishga harakat qiling: \\(m\\) manfiy bo‘lsa nima bo‘ladi? \\(m = 0\\) bo‘lsa-chi? \\(b\\) ni o‘zgartirish tiklikka ta’sir qiladimi?") },
        { t: "slider", kind: "line" },
      ] },
      { h: T("What m does", "Что делает m", "m nima qiladi"), blocks: [
        { t: "desmos", exprs: [{ latex: "y=2x+1", c: "g" }, { latex: "y=0.5x+1", c: "b" }, { latex: "y=-x+1", c: "p" }, { latex: "y=1", c: "o" }], bounds: [-5, 5, -4, 6],
          insight: T("All four lines share \\(b = 1\\). Green (\\(m = 2\\)) is steeper than blue (\\(m = 0.5\\)); purple (\\(m = -1\\)) falls; orange (\\(m = 0\\)) is horizontal.", "У всех четырёх прямых \\(b = 1\\). Зелёная (\\(m = 2\\)) круче синей (\\(m = 0.5\\)); фиолетовая (\\(m = -1\\)) убывает; оранжевая (\\(m = 0\\)) горизонтальна.", "To‘rtala chiziqda \\(b = 1\\). Yashil (\\(m = 2\\)) ko‘kdan (\\(m = 0.5\\)) tikroq; binafsha (\\(m = -1\\)) pasayadi; to‘q sariq (\\(m = 0\\)) gorizontal.") },
        { t: "rules", items: [
          T("\\(m > 0\\): the line rises from left to right.", "\\(m > 0\\): прямая поднимается слева направо.", "\\(m > 0\\): chiziq chapdan o‘ngga ko‘tariladi."),
          T("\\(m < 0\\): the line falls from left to right.", "\\(m < 0\\): прямая опускается слева направо.", "\\(m < 0\\): chiziq chapdan o‘ngga pasayadi."),
          T("\\(m = 0\\): a horizontal line \\(y = b\\).", "\\(m = 0\\): горизонтальная прямая \\(y = b\\).", "\\(m = 0\\): gorizontal chiziq \\(y = b\\)."),
          T("Larger \\(|m|\\) → steeper line.", "Чем больше \\(|m|\\), тем круче прямая.", "\\(|m|\\) qancha katta bo‘lsa, chiziq shuncha tik."),
        ] },
      ] },
      { h: T("What b does: shifts and parallel lines", "Что делает b: сдвиг и параллельные прямые", "b nima qiladi: surilish va parallel chiziqlar"), blocks: [
        { t: "text", body: T(
          "Changing \\(b\\) slides the whole line up or down without turning it. Lines with the **same slope** and **different** \\(b\\) never meet — they are **parallel**.",
          "Изменение \\(b\\) сдвигает всю прямую вверх или вниз, не поворачивая её. Прямые с **одинаковым** угловым коэффициентом и **разными** \\(b\\) никогда не пересекаются — они **параллельны**.",
          "\\(b\\) ni o‘zgartirish butun chiziqni burmasdan yuqoriga yoki pastga suradi. **Qiyaligi bir xil**, \\(b\\) lari **har xil** chiziqlar hech qachon kesishmaydi — ular **parallel**.") },
        { t: "desmos", exprs: [{ latex: "y=2x-3", c: "b" }, { latex: "y=2x", c: "g" }, { latex: "y=2x+4", c: "p" }], bounds: [-5, 5, -6, 8],
          insight: T("Same slope 2, intercepts −3, 0 and 4: three parallel lines, each a vertical shift of the others.", "Одинаковый коэффициент 2, пересечения с осью y в −3, 0 и 4: три параллельные прямые, сдвинутые по вертикали.", "Qiyalik bir xil — 2, y o‘qi bilan kesishishlar −3, 0 va 4: uchta parallel chiziq, bir-biridan vertikal surilgan.") },
        { t: "try", id: "a2-l2-t1", q: T("Which line is parallel to \\(y = -3x + 5\\)?", "Какая прямая параллельна \\(y = -3x + 5\\)?", "Qaysi chiziq \\(y = -3x + 5\\) ga parallel?"),
          choices: ["\\(y = 3x + 5\\)", "\\(y = -3x - 2\\)", "\\(y = \\tfrac{1}{3}x + 5\\)", "\\(y = 5x - 3\\)"], answer: 1,
          hint: T("Parallel lines have the same slope.", "У параллельных прямых одинаковый угловой коэффициент.", "Parallel chiziqlarning qiyaligi bir xil."),
          why: T("Only \\(y = -3x - 2\\) has slope \\(-3\\). Its intercept is different, so it is parallel, not the same line.", "Только у \\(y = -3x - 2\\) коэффициент \\(-3\\). Пересечение с осью y другое, значит прямая параллельна, а не совпадает.", "Faqat \\(y = -3x - 2\\) ning qiyaligi \\(-3\\). Kesishish nuqtasi boshqa, demak chiziq ustma-ust emas, parallel.") },
      ] },
      { h: T("Desmos as a function calculator", "Desmos как калькулятор функций", "Desmos — funksiya kalkulyatori"), blocks: [
        { t: "text", body: T(
          "Type the function with its name, for example \\(f(x) = 1.5x - 6\\). On a new line type \\(f(10)\\): Desmos prints \\(9\\). To find the **x-intercept** (where \\(f(x) = 0\\)), click the point where the line crosses the \\(x\\)-axis: Desmos shows \\((4, 0)\\).",
          "Введите функцию вместе с именем, например \\(f(x) = 1.5x - 6\\). В новой строке наберите \\(f(10)\\) — Desmos выдаст \\(9\\). Чтобы найти **пересечение с осью x** (где \\(f(x) = 0\\)), нажмите на точку, где прямая пересекает ось \\(x\\): Desmos покажет \\((4, 0)\\).",
          "Funksiyani nomi bilan kiriting, masalan \\(f(x) = 1.5x - 6\\). Yangi qatorga \\(f(10)\\) ni yozing — Desmos \\(9\\) ni chiqaradi. **x o‘qi bilan kesishish nuqtasini** (\\(f(x) = 0\\) bo‘lgan joy) topish uchun chiziq \\(x\\) o‘qini kesgan nuqtani bosing: Desmos \\((4, 0)\\) ni ko‘rsatadi.") },
        { t: "desmos", exprs: [{ latex: "f(x)=1.5x-6", c: "g" }, { latex: "(10,f(10))", c: "b" }, { latex: "(4,0)", c: "p" }], bounds: [-2, 12, -8, 12],
          insight: T("Blue point: \\(f(10) = 1.5(10) - 6 = 9\\). Purple point: the x-intercept, because \\(1.5x - 6 = 0\\) gives \\(x = 4\\).", "Синяя точка: \\(f(10) = 1.5(10) - 6 = 9\\). Фиолетовая точка — пересечение с осью x, ведь \\(1.5x - 6 = 0\\) даёт \\(x = 4\\).", "Ko‘k nuqta: \\(f(10) = 1.5(10) - 6 = 9\\). Binafsha nuqta — x o‘qi bilan kesishish, chunki \\(1.5x - 6 = 0\\) dan \\(x = 4\\).") },
        { t: "tip", body: T("Naming the function \\(f(x)\\) in Desmos lets you type \\(f(7)\\), \\(f(-3)\\) or even \\(f(2) + f(5)\\) on new lines — no retyping the formula, and no arithmetic slips.", "Если назвать функцию \\(f(x)\\) в Desmos, можно вводить \\(f(7)\\), \\(f(-3)\\) или даже \\(f(2) + f(5)\\) в новых строках — без повторного ввода формулы и без ошибок в арифметике.", "Desmosʼda funksiyani \\(f(x)\\) deb nomlasangiz, yangi qatorlarda \\(f(7)\\), \\(f(-3)\\) yoki hatto \\(f(2) + f(5)\\) ni yozishingiz mumkin — formulani qayta kiritmasdan va hisob xatolarisiz.") },
        { t: "traps", items: [
          { wrong: T("Thinking a bigger \\(b\\) makes the line steeper.", "Думать, что большее \\(b\\) делает прямую круче.", "Katta \\(b\\) chiziqni tikroq qiladi deb o‘ylash."), right: T("\\(b\\) only shifts the line; steepness depends on \\(m\\) alone.", "\\(b\\) только сдвигает прямую; крутизна зависит лишь от \\(m\\).", "\\(b\\) faqat chiziqni suradi; tiklik faqat \\(m\\) ga bog‘liq.") },
          { wrong: T("Thinking \\(m = -4\\) is “less steep” than \\(m = 2\\).", "Считать, что прямая с \\(m = -4\\) «менее крутая», чем с \\(m = 2\\).", "\\(m = -4\\) li chiziq \\(m = 2\\) li chiziqdan «kamroq tik» deb hisoblash."), right: T("Compare \\(|m|\\): 4 > 2, so \\(m = -4\\) is steeper — it just falls.", "Сравнивайте \\(|m|\\): 4 > 2, значит прямая с \\(m = -4\\) круче — просто она убывает.", "\\(|m|\\) ni solishtiring: 4 > 2, demak \\(m = -4\\) li chiziq tikroq — u shunchaki pasayadi.") },
          { wrong: T("Confusing the x-intercept with the y-intercept.", "Путать пересечение с осью x и с осью y.", "x o‘qi va y o‘qi bilan kesishishni chalkashtirish."), right: T("x-intercept: set \\(y = 0\\). y-intercept: set \\(x = 0\\).", "Пересечение с осью x: \\(y = 0\\). С осью y: \\(x = 0\\).", "x o‘qi bilan kesishish: \\(y = 0\\). y o‘qi bilan: \\(x = 0\\).") },
        ] },
        { t: "try", id: "a2-l2-t2", q: T("Graph \\(y = 0.5x - 3\\) in Desmos. What is the \\(x\\)-coordinate of its x-intercept?", "Постройте \\(y = 0.5x - 3\\) в Desmos. Чему равна координата \\(x\\) точки пересечения с осью x?", "Desmosʼda \\(y = 0.5x - 3\\) ni chizing. x o‘qi bilan kesishish nuqtasining \\(x\\) koordinatasi nechaga teng?"), answer: "6",
          hint: T("Click where the line meets the \\(x\\)-axis, or solve \\(0.5x - 3 = 0\\).", "Нажмите там, где прямая встречает ось \\(x\\), или решите \\(0.5x - 3 = 0\\).", "Chiziq \\(x\\) o‘qi bilan uchrashgan joyni bosing yoki \\(0.5x - 3 = 0\\) ni yeching."),
          why: T("\\(0.5x - 3 = 0 \\Rightarrow 0.5x = 3 \\Rightarrow x = 6\\). Desmos shows \\((6, 0)\\).", "\\(0.5x - 3 = 0 \\Rightarrow 0.5x = 3 \\Rightarrow x = 6\\). Desmos показывает \\((6, 0)\\).", "\\(0.5x - 3 = 0 \\Rightarrow 0.5x = 3 \\Rightarrow x = 6\\). Desmos \\((6, 0)\\) ni ko‘rsatadi.") },
      ] },
    ],
    summary: [
      T("The sign of \\(m\\) gives the direction; \\(|m|\\) gives the steepness; \\(m = 0\\) is horizontal.", "Знак \\(m\\) задаёт направление, \\(|m|\\) — крутизну; при \\(m = 0\\) прямая горизонтальна.", "\\(m\\) ning ishorasi yo‘nalishni, \\(|m|\\) tiklikni belgilaydi; \\(m = 0\\) da chiziq gorizontal."),
      T("\\(b\\) shifts the line up or down; same \\(m\\), different \\(b\\) → parallel.", "\\(b\\) сдвигает прямую вверх или вниз; одинаковый \\(m\\), разные \\(b\\) → параллельны.", "\\(b\\) chiziqni yuqoriga yoki pastga suradi; \\(m\\) bir xil, \\(b\\) har xil → parallel."),
      T("In Desmos, name the function \\(f(x)\\) to evaluate it, and click the axis crossing for the x-intercept.", "В Desmos назовите функцию \\(f(x)\\), чтобы вычислять значения, и нажмите на пересечение с осью, чтобы найти нуль.", "Desmosʼda qiymatlarni hisoblash uchun funksiyani \\(f(x)\\) deb nomlang, x o‘qi bilan kesishishni topish uchun o‘sha nuqtani bosing."),
    ],
  },
  {
    id: "a2-l3", skill: "a2",
    goals: [
      T("Find the slope of a linear function from a table", "Находить угловой коэффициент линейной функции по таблице", "Chiziqli funksiyaning qiyaligini jadvaldan topish"),
      T("Write the equation of a line from a table or two points", "Составлять уравнение прямой по таблице или двум точкам", "Jadval yoki ikki nuqta bo‘yicha chiziq tenglamasini tuzish"),
      T("Check an equation against another row of the table", "Проверять уравнение по другой строке таблицы", "Tenglamani jadvalning boshqa qatori bilan tekshirish"),
    ],
    sections: [
      { h: T("Slope from a table", "Угловой коэффициент по таблице", "Jadvaldan qiyalik"), blocks: [
        { t: "text", body: T(
          "In a table of a linear function, equal steps in \\(x\\) always give equal steps in \\(y\\). The slope is the step in \\(y\\) divided by the step in \\(x\\).\n\nIf \\(f(0) = 5\\), \\(f(2) = 11\\), \\(f(4) = 17\\), \\(f(6) = 23\\), then \\(x\\) goes up by 2 each time and \\(f(x)\\) goes up by 6. So \\(m = \\frac{6}{2} = 3\\), **not** 6. The row with \\(x = 0\\) gives \\(b = 5\\) directly: \\(f(x) = 3x + 5\\).",
          "В таблице линейной функции равные шаги по \\(x\\) всегда дают равные шаги по \\(y\\). Угловой коэффициент — шаг по \\(y\\), делённый на шаг по \\(x\\).\n\nЕсли \\(f(0) = 5\\), \\(f(2) = 11\\), \\(f(4) = 17\\), \\(f(6) = 23\\), то \\(x\\) каждый раз растёт на 2, а \\(f(x)\\) — на 6. Значит, \\(m = \\frac{6}{2} = 3\\), **а не** 6. Строка с \\(x = 0\\) сразу даёт \\(b = 5\\): \\(f(x) = 3x + 5\\).",
          "Chiziqli funksiya jadvalida \\(x\\) ning teng qadamlari doim \\(y\\) ning teng qadamlarini beradi. Qiyalik — \\(y\\) qadamining \\(x\\) qadamiga nisbati.\n\nAgar \\(f(0) = 5\\), \\(f(2) = 11\\), \\(f(4) = 17\\), \\(f(6) = 23\\) bo‘lsa, \\(x\\) har safar 2 ga, \\(f(x)\\) esa 6 ga ortadi. Demak \\(m = \\frac{6}{2} = 3\\), 6 **emas**. \\(x = 0\\) qatori \\(b = 5\\) ni darhol beradi: \\(f(x) = 3x + 5\\).") },
        { t: "math", tex: "\\begin{array}{c|cccc} x & 0 & 2 & 4 & 6 \\\\ \\hline f(x) & 5 & 11 & 17 & 23 \\end{array}", note: T("Step in \\(x\\): +2. Step in \\(f(x)\\): +6. Slope \\(= 6 \\div 2 = 3\\).", "Шаг по \\(x\\): +2. Шаг по \\(f(x)\\): +6. Угловой коэффициент \\(= 6 \\div 2 = 3\\).", "\\(x\\) qadami: +2. \\(f(x)\\) qadami: +6. Qiyalik \\(= 6 \\div 2 = 3\\).") },
      ] },
      { h: T("When the table has no x = 0", "Если в таблице нет x = 0", "Jadvalda x = 0 bo‘lmasa"), blocks: [
        { t: "worked", prob: T("A linear function has \\(f(1) = 9\\), \\(f(4) = 3\\) and \\(f(7) = -3\\). Write \\(f(x)\\).", "Линейная функция: \\(f(1) = 9\\), \\(f(4) = 3\\), \\(f(7) = -3\\). Запишите \\(f(x)\\).", "Chiziqli funksiyada \\(f(1) = 9\\), \\(f(4) = 3\\) va \\(f(7) = -3\\). \\(f(x)\\) ni yozing."), bounds: [-2, 9, -6, 14],
          steps: [
            { tex: "m = \\frac{3 - 9}{4 - 1} = \\frac{-6}{3} = -2", say: T("Use two rows. \\(x\\) goes up by 3 while \\(f(x)\\) goes down by 6.", "Берём две строки. \\(x\\) растёт на 3, а \\(f(x)\\) уменьшается на 6.", "Ikki qatorni olamiz. \\(x\\) 3 ga ortadi, \\(f(x)\\) esa 6 ga kamayadi."), graph: [{ latex: "(1,9)", c: "b" }, { latex: "(4,3)", c: "b" }, { latex: "(7,-3)", c: "b" }] },
            { tex: "9 = -2(1) + b \\;\\Rightarrow\\; b = 11", say: T("Substitute one row into \\(f(x) = -2x + b\\) and solve for \\(b\\).", "Подставляем одну строку в \\(f(x) = -2x + b\\) и находим \\(b\\).", "Bitta qatorni \\(f(x) = -2x + b\\) ga qo‘yib, \\(b\\) ni topamiz.") },
            { tex: "f(x) = -2x + 11", say: T("Write the function. The line passes through all three table points.", "Записываем функцию. Прямая проходит через все три точки таблицы.", "Funksiyani yozamiz. Chiziq jadvalning uchala nuqtasidan o‘tadi."), graph: [{ latex: "y=-2x+11", c: "g" }, { latex: "(0,11)", c: "p" }] },
          ],
          verify: T("Check a row you did **not** use: \\(f(7) = -2(7) + 11 = -3\\) ✓.", "Проверьте строку, которую вы **не** использовали: \\(f(7) = -2(7) + 11 = -3\\) ✓.", "Foydalanilmagan qatorni tekshiring: \\(f(7) = -2(7) + 11 = -3\\) ✓.") },
        { t: "text", body: T(
          "**Point-slope idea.** If you know the slope \\(m\\) and one point \\((x_1, y_1)\\), you can write the line at once as \\(y - y_1 = m(x - x_1)\\), then simplify. For slope 4 through \\((3, 2)\\): \\(y - 2 = 4(x - 3)\\), so \\(y = 4x - 10\\).",
          "**Идея «точка и наклон».** Если известны угловой коэффициент \\(m\\) и одна точка \\((x_1, y_1)\\), прямую можно сразу записать как \\(y - y_1 = m(x - x_1)\\), а потом упростить. Для коэффициента 4 и точки \\((3, 2)\\): \\(y - 2 = 4(x - 3)\\), значит \\(y = 4x - 10\\).",
          "**«Nuqta va qiyalik» g‘oyasi.** Agar qiyalik \\(m\\) va bitta \\((x_1, y_1)\\) nuqta ma’lum bo‘lsa, chiziqni darhol \\(y - y_1 = m(x - x_1)\\) ko‘rinishida yozib, so‘ng soddalashtirish mumkin. Qiyalik 4 va \\((3, 2)\\) nuqta uchun: \\(y - 2 = 4(x - 3)\\), demak \\(y = 4x - 10\\).") },
        { t: "math", tex: "y - y_1 = m(x - x_1)", note: T("Point-slope form: slope \\(m\\), passing through \\((x_1, y_1)\\).", "Уравнение через точку и наклон: коэффициент \\(m\\), проходит через \\((x_1, y_1)\\).", "Nuqta-qiyalik ko‘rinishi: qiyalik \\(m\\), \\((x_1, y_1)\\) nuqtadan o‘tadi.") },
      ] },
      { h: T("Practice", "Практика", "Mashq"), blocks: [
        { t: "try", id: "a2-l3-t1", q: T("A linear function has \\(f(1) = 4\\), \\(f(3) = 10\\) and \\(f(5) = 16\\). Which equation defines \\(f\\)?", "Линейная функция: \\(f(1) = 4\\), \\(f(3) = 10\\), \\(f(5) = 16\\). Какое уравнение задаёт \\(f\\)?", "Chiziqli funksiyada \\(f(1) = 4\\), \\(f(3) = 10\\) va \\(f(5) = 16\\). Qaysi tenglama \\(f\\) ni ifodalaydi?"),
          choices: ["\\(f(x) = 3x + 1\\)", "\\(f(x) = 6x - 2\\)", "\\(f(x) = 3x + 4\\)", "\\(f(x) = 2x + 2\\)"], answer: 0,
          hint: T("\\(x\\) steps by 2, not by 1.", "Шаг по \\(x\\) равен 2, а не 1.", "\\(x\\) qadami 1 emas, 2 ga teng."),
          why: T("\\(m = \\frac{10 - 4}{3 - 1} = 3\\); then \\(4 = 3(1) + b\\) gives \\(b = 1\\). Check: \\(3(5) + 1 = 16\\) ✓. Choices B and D fit the first row only.", "\\(m = \\frac{10 - 4}{3 - 1} = 3\\); тогда \\(4 = 3(1) + b\\) даёт \\(b = 1\\). Проверка: \\(3(5) + 1 = 16\\) ✓. Варианты B и D подходят только к первой строке.", "\\(m = \\frac{10 - 4}{3 - 1} = 3\\); so‘ng \\(4 = 3(1) + b\\) dan \\(b = 1\\). Tekshiruv: \\(3(5) + 1 = 16\\) ✓. B va D variantlari faqat birinchi qatorga mos keladi.") },
        { t: "try", id: "a2-l3-t2", q: T("A line passes through \\((2, 7)\\) and \\((6, 19)\\). What is the \\(y\\)-coordinate of its y-intercept?", "Прямая проходит через \\((2, 7)\\) и \\((6, 19)\\). Чему равна координата \\(y\\) точки пересечения с осью y?", "To‘g‘ri chiziq \\((2, 7)\\) va \\((6, 19)\\) nuqtalardan o‘tadi. Uning y o‘qi bilan kesishish nuqtasining \\(y\\) koordinatasi nechaga teng?"), answer: "1",
          why: T("\\(m = \\frac{19 - 7}{6 - 2} = \\frac{12}{4} = 3\\). Then \\(7 = 3(2) + b\\), so \\(b = 1\\). Check: \\(3(6) + 1 = 19\\) ✓.", "\\(m = \\frac{19 - 7}{6 - 2} = \\frac{12}{4} = 3\\). Тогда \\(7 = 3(2) + b\\), значит \\(b = 1\\). Проверка: \\(3(6) + 1 = 19\\) ✓.", "\\(m = \\frac{19 - 7}{6 - 2} = \\frac{12}{4} = 3\\). So‘ng \\(7 = 3(2) + b\\), demak \\(b = 1\\). Tekshiruv: \\(3(6) + 1 = 19\\) ✓.") },
        { t: "try", id: "a2-l3-t3", q: T("For a linear function \\(g\\), \\(g(0) = -3\\), \\(g(4) = 5\\) and \\(g(8) = k\\). What is the value of \\(k\\)?", "Для линейной функции \\(g\\): \\(g(0) = -3\\), \\(g(4) = 5\\), \\(g(8) = k\\). Чему равно \\(k\\)?", "Chiziqli \\(g\\) funksiya uchun \\(g(0) = -3\\), \\(g(4) = 5\\) va \\(g(8) = k\\). \\(k\\) nimaga teng?"), answer: "13",
          hint: T("Equal steps in \\(x\\) give equal steps in \\(g(x)\\).", "Равные шаги по \\(x\\) дают равные шаги по \\(g(x)\\).", "\\(x\\) ning teng qadamlari \\(g(x)\\) ning teng qadamlarini beradi."),
          why: T("From \\(x = 0\\) to \\(x = 4\\) the output rises by 8, so from 4 to 8 it rises by 8 again: \\(k = 5 + 8 = 13\\). (Equation: \\(g(x) = 2x - 3\\).)", "От \\(x = 0\\) до \\(x = 4\\) значение растёт на 8, значит от 4 до 8 — снова на 8: \\(k = 5 + 8 = 13\\). (Уравнение: \\(g(x) = 2x - 3\\).)", "\\(x = 0\\) dan \\(x = 4\\) gacha qiymat 8 ga ortadi, demak 4 dan 8 gacha yana 8 ga: \\(k = 5 + 8 = 13\\). (Tenglama: \\(g(x) = 2x - 3\\).)") },
        { t: "traps", items: [
          { wrong: T("Taking the jump between rows as the slope when \\(x\\) steps by more than 1.", "Принимать разницу между строками за угловой коэффициент, когда шаг по \\(x\\) больше 1.", "\\(x\\) qadami 1 dan katta bo‘lganda qatorlar orasidagi farqni qiyalik deb olish."), right: T("Always divide the change in \\(y\\) by the change in \\(x\\).", "Всегда делите изменение \\(y\\) на изменение \\(x\\).", "Doim \\(y\\) ning o‘zgarishini \\(x\\) ning o‘zgarishiga bo‘ling.") },
          { wrong: T("Using the first \\(y\\)-value in the table as \\(b\\) when the first \\(x\\) is not 0.", "Брать первое значение \\(y\\) из таблицы за \\(b\\), когда первое \\(x\\) не равно 0.", "Birinchi \\(x\\) 0 bo‘lmaganda jadvaldagi birinchi \\(y\\) qiymatini \\(b\\) deb olish."), right: T("\\(b\\) is the output at \\(x = 0\\) only; otherwise solve for it.", "\\(b\\) — это значение только при \\(x = 0\\); иначе найдите его из уравнения.", "\\(b\\) — faqat \\(x = 0\\) dagi qiymat; aks holda uni tenglamadan toping.") },
          { wrong: T("Checking the equation only with the rows you used to build it.", "Проверять уравнение только по строкам, из которых оно получено.", "Tenglamani faqat uni tuzishda foydalanilgan qatorlar bilan tekshirish."), right: T("Test a row you did not use — wrong choices often fit one row.", "Проверьте строку, которую не использовали, — неверные варианты часто подходят к одной строке.", "Foydalanilmagan qatorni tekshiring — noto‘g‘ri variantlar ko‘pincha bitta qatorga mos keladi.") },
        ] },
        { t: "tip", body: T("With answer choices, you often don’t need to build the equation at all: plug two table rows into each choice and keep the one that works for both.", "Если есть варианты ответа, уравнение часто можно вообще не составлять: подставьте две строки таблицы в каждый вариант и оставьте тот, что подходит к обеим.", "Javob variantlari bo‘lsa, tenglamani tuzish ko‘pincha shart emas: jadvalning ikki qatorini har bir variantga qo‘ying va ikkalasiga mos kelganini qoldiring.") },
      ] },
    ],
    summary: [
      T("Slope from a table = change in \\(y\\) ÷ change in \\(x\\), even when \\(x\\) steps by more than 1.", "Коэффициент по таблице = изменение \\(y\\) ÷ изменение \\(x\\), даже если шаг по \\(x\\) больше 1.", "Jadvaldan qiyalik = \\(y\\) o‘zgarishi ÷ \\(x\\) o‘zgarishi, hatto \\(x\\) qadami 1 dan katta bo‘lsa ham."),
      T("Find \\(b\\) from the \\(x = 0\\) row, or substitute any point into \\(y = mx + b\\).", "Найдите \\(b\\) по строке с \\(x = 0\\) или подставьте любую точку в \\(y = mx + b\\).", "\\(b\\) ni \\(x = 0\\) qatoridan toping yoki istalgan nuqtani \\(y = mx + b\\) ga qo‘ying."),
      T("Always verify with a row you did not use.", "Всегда проверяйте по строке, которую не использовали.", "Doim foydalanilmagan qator bilan tekshiring."),
    ],
  },
  {
    id: "a2-l4", skill: "a2",
    goals: [
      T("Interpret the slope of a linear model as a rate with units", "Толковать угловой коэффициент модели как скорость с единицами измерения", "Chiziqli modelning qiyaligini birliklari bilan tezlik sifatida talqin qilish"),
      T("Interpret the intercept as a starting value", "Толковать свободный член как начальное значение", "Ozod hadni boshlang‘ich qiymat sifatida talqin qilish"),
      T("Answer SAT questions that ask what a number in a model means", "Отвечать на вопросы SAT о смысле числа в модели", "Modeldagi son nimani anglatishi haqidagi SAT savollariga javob berish"),
    ],
    sections: [
      { h: T("Rate and starting value", "Скорость и начальное значение", "Tezlik va boshlang‘ich qiymat"), blocks: [
        { t: "text", body: T(
          "In a real-world linear model, the two numbers always have the same two jobs.\n\nA bike rental shop charges \\(C(h) = 6h + 4\\) dollars for \\(h\\) hours. The **slope** 6 says the cost **increases by $6 per hour**. The **intercept** 4 is the cost when \\(h = 0\\): a **$4 fixed fee** you pay before riding at all.",
          "В реальной линейной модели два числа всегда выполняют одни и те же две роли.\n\nПрокат велосипедов берёт \\(C(h) = 6h + 4\\) долларов за \\(h\\) часов. **Угловой коэффициент** 6 означает, что стоимость **растёт на $6 за каждый час**. **Свободный член** 4 — стоимость при \\(h = 0\\): **фиксированный сбор $4**, который платят ещё до поездки.",
          "Real hayotdagi chiziqli modelda ikki son doim bir xil ikki vazifani bajaradi.\n\nVelosiped ijarasi \\(h\\) soat uchun \\(C(h) = 6h + 4\\) dollar oladi. **Qiyalik** 6 narx **har soatda $6 ga ortishini** bildiradi. **Ozod had** 4 — \\(h = 0\\) dagi narx: hali yurmasdan to‘lanadigan **$4 lik qat’iy to‘lov**.") },
        { t: "rules", items: [
          T("**Slope**: “the output changes by \\(m\\) (output units) **per** 1 (input unit)”.", "**Угловой коэффициент**: «значение меняется на \\(m\\) (единиц результата) **на каждую** 1 (единицу входа)».", "**Qiyalik**: «natija har 1 (kirish birligi) **uchun** \\(m\\) (natija birligi) ga o‘zgaradi»."),
          T("**Intercept**: “the value of the output when the input is 0” — a starting amount, fee or initial level.", "**Свободный член**: «значение результата при входе 0» — начальное количество, сбор или исходный уровень.", "**Ozod had**: «kirish 0 bo‘lgandagi natija» — boshlang‘ich miqdor, to‘lov yoki dastlabki daraja."),
          T("A negative slope means the quantity **decreases** by \\(|m|\\) per unit.", "Отрицательный коэффициент означает, что величина **уменьшается** на \\(|m|\\) на единицу.", "Manfiy qiyalik miqdor har birlikda \\(|m|\\) ga **kamayishini** bildiradi."),
        ] },
      ] },
      { h: T("A decreasing model", "Убывающая модель", "Kamayuvchi model"), blocks: [
        { t: "worked", prob: T("A tank is drained so that the volume of water after \\(t\\) minutes is \\(V(t) = 450 - 15t\\) liters. Interpret 450 and −15, and find when the tank is empty.", "Из бака сливают воду, и через \\(t\\) минут в нём остаётся \\(V(t) = 450 - 15t\\) литров. Объясните смысл чисел 450 и −15 и найдите, когда бак опустеет.", "Bakdan suv chiqarilmoqda: \\(t\\) daqiqadan keyin undagi suv hajmi \\(V(t) = 450 - 15t\\) litr. 450 va −15 nimani anglatishini tushuntiring va bak qachon bo‘shashini toping."), bounds: [-4, 40, -40, 500],
          steps: [
            { tex: "V(0) = 450", say: T("At \\(t = 0\\) the tank holds 450 liters: the **starting volume**.", "При \\(t = 0\\) в баке 450 литров — это **начальный объём**.", "\\(t = 0\\) da bakda 450 litr bor — bu **boshlang‘ich hajm**."), graph: [{ latex: "y=450-15x", c: "g" }, { latex: "(0,450)", c: "p" }] },
            { tex: "m = -15", say: T("The volume **decreases by 15 liters per minute**.", "Объём **уменьшается на 15 литров в минуту**.", "Hajm **har daqiqada 15 litrga kamayadi**.") },
            { tex: "450 - 15t = 0 \\;\\Rightarrow\\; t = 30", say: T("Empty means \\(V(t) = 0\\). This is the t-intercept.", "«Пустой» означает \\(V(t) = 0\\). Это пересечение с осью t.", "«Bo‘sh» degani \\(V(t) = 0\\). Bu t o‘qi bilan kesishish."), graph: [{ latex: "(30,0)", c: "o" }] },
          ],
          verify: T("Check: \\(450 - 15(30) = 450 - 450 = 0\\) ✓. The tank is empty after 30 minutes.", "Проверка: \\(450 - 15(30) = 450 - 450 = 0\\) ✓. Бак опустеет через 30 минут.", "Tekshiruv: \\(450 - 15(30) = 450 - 450 = 0\\) ✓. Bak 30 daqiqadan keyin bo‘shaydi.") },
        { t: "tip", body: T("Stuck on a “what does this number mean” question? Plug in input = 0 (that gives the intercept’s meaning), then input = 1 and see how much the output changed (that gives the slope’s meaning).", "Не знаете, что означает число? Подставьте вход = 0 (это смысл свободного члена), затем вход = 1 и посмотрите, на сколько изменился результат (это смысл углового коэффициента).", "«Bu son nimani anglatadi» savolida qotib qoldingizmi? Kirishga 0 ni qo‘ying (bu ozod hadning ma’nosi), so‘ng 1 ni qo‘yib, natija qanchaga o‘zgarganini ko‘ring (bu qiyalikning ma’nosi).") },
      ] },
      { h: T("SAT-style interpretation", "Вопросы на интерпретацию в стиле SAT", "SAT uslubidagi talqin savollari"), blocks: [
        { t: "try", id: "a2-l4-t1", q: T("A gym membership costs \\(C(w) = 35 + 9w\\) dollars for \\(w\\) weeks. What does 9 represent?", "Абонемент в спортзал стоит \\(C(w) = 35 + 9w\\) долларов за \\(w\\) недель. Что означает число 9?", "Sport zal abonementi \\(w\\) hafta uchun \\(C(w) = 35 + 9w\\) dollar turadi. 9 soni nimani bildiradi?"),
          choices: [T("The one-time sign-up fee, in dollars", "Разовый взнос за регистрацию в долларах", "Bir martalik ro‘yxatdan o‘tish to‘lovi, dollarda"), T("The cost per week, in dollars", "Стоимость одной недели в долларах", "Bir haftalik narx, dollarda"), T("The total cost for one week, in dollars", "Общая стоимость за одну неделю в долларах", "Bir hafta uchun umumiy narx, dollarda"), T("The number of weeks of membership", "Количество недель членства", "A’zolik haftalari soni")], answer: 1,
          hint: T("9 is multiplied by the number of weeks.", "9 умножается на число недель.", "9 haftalar soniga ko‘paytiriladi."),
          why: T("9 is the slope: each extra week adds $9. The fee is 35 (the intercept), and one week costs \\(35 + 9 = 44\\) dollars in total.", "9 — угловой коэффициент: каждая неделя добавляет $9. Сбор — это 35 (свободный член), а одна неделя в сумме стоит \\(35 + 9 = 44\\) доллара.", "9 — qiyalik: har bir qo‘shimcha hafta $9 qo‘shadi. Bir martalik to‘lov — 35 (ozod had), bir hafta esa jami \\(35 + 9 = 44\\) dollar turadi.") },
        { t: "try", id: "a2-l4-t2", q: T("The height of a candle \\(t\\) hours after it is lit is \\(h(t) = 24 - 1.5t\\) centimeters. How many hours does it take the candle to burn down completely?", "Высота свечи через \\(t\\) часов после зажигания равна \\(h(t) = 24 - 1.5t\\) сантиметров. За сколько часов свеча сгорит полностью?", "Sham yoqilgandan \\(t\\) soat o‘tgach uning balandligi \\(h(t) = 24 - 1.5t\\) santimetr. Sham necha soatda butunlay yonib tugaydi?"), answer: "16",
          why: T("Set \\(h(t) = 0\\): \\(24 - 1.5t = 0 \\Rightarrow 1.5t = 24 \\Rightarrow t = 16\\) hours.", "Положим \\(h(t) = 0\\): \\(24 - 1.5t = 0 \\Rightarrow 1.5t = 24 \\Rightarrow t = 16\\) часов.", "\\(h(t) = 0\\) deymiz: \\(24 - 1.5t = 0 \\Rightarrow 1.5t = 24 \\Rightarrow t = 16\\) soat.") },
        { t: "try", id: "a2-l4-t3", q: T("For the same candle, by how many centimeters does the height decrease every 4 hours?", "Для той же свечи: на сколько сантиметров уменьшается высота каждые 4 часа?", "Xuddi shu sham uchun: balandlik har 4 soatda necha santimetrga kamayadi?"),
          choices: ["\\(1.5\\)", "\\(4\\)", "\\(6\\)", "\\(18\\)"], answer: 2,
          hint: T("The slope is the change for **1** hour.", "Угловой коэффициент — это изменение за **1** час.", "Qiyalik — **1** soatdagi o‘zgarish."),
          why: T("1.5 cm per hour × 4 hours = 6 cm. Choice D is the height left after 4 hours: \\(24 - 6 = 18\\).", "1,5 см в час × 4 часа = 6 см. Вариант D — оставшаяся высота через 4 часа: \\(24 - 6 = 18\\).", "Soatiga 1,5 sm × 4 soat = 6 sm. D variant — 4 soatdan keyin qolgan balandlik: \\(24 - 6 = 18\\).") },
        { t: "traps", items: [
          { wrong: T("Calling the intercept the “rate” and the slope the “starting value”.", "Называть свободный член «скоростью», а угловой коэффициент — «начальным значением».", "Ozod hadni «tezlik», qiyalikni «boshlang‘ich qiymat» deb atash."), right: T("The number multiplied by the variable is the rate; the number standing alone is the start.", "Число при переменной — скорость; отдельное число — начальное значение.", "O‘zgaruvchiga ko‘paytirilgan son — tezlik; yolg‘iz turgan son — boshlang‘ich qiymat.") },
          { wrong: T("Reading −15 as “increases by 15”.", "Читать −15 как «увеличивается на 15».", "−15 ni «15 ga ortadi» deb o‘qish."), right: T("A negative slope means “decreases by 15 per unit”.", "Отрицательный коэффициент означает «уменьшается на 15 на единицу».", "Manfiy qiyalik «har birlikda 15 ga kamayadi» degani.") },
          { wrong: T("Ignoring the units: answering “per minute” when the input is in hours.", "Игнорировать единицы: писать «в минуту», когда вход измеряется в часах.", "Birliklarga e’tibor bermaslik: kirish soatda o‘lchanganda «daqiqasiga» deb javob berish."), right: T("The slope’s units are always output units per one input unit.", "Единицы углового коэффициента — всегда единицы результата на одну единицу входа.", "Qiyalik birligi doim natija birligining bitta kirish birligiga nisbati.") },
        ] },
      ] },
    ],
    summary: [
      T("Slope = rate: “changes by \\(m\\) per 1 unit of input”, with units.", "Угловой коэффициент = скорость: «меняется на \\(m\\) на 1 единицу входа», с единицами.", "Qiyalik = tezlik: «kirishning 1 birligiga \\(m\\) ga o‘zgaradi», birliklari bilan."),
      T("Intercept = starting value: the output when the input is 0.", "Свободный член = начальное значение: результат при входе 0.", "Ozod had = boshlang‘ich qiymat: kirish 0 bo‘lgandagi natija."),
      T("For “when does it reach 0?”, set the model equal to 0 and solve.", "Для вопроса «когда станет 0?» приравняйте модель к 0 и решите.", "«Qachon 0 ga yetadi?» savolida modelni 0 ga tenglab yeching."),
    ],
  },
];
