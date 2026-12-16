/* Learning Center · Algebra · Systems of two linear equations in two variables. Original SAT1600 content. */
import type { LcLesson } from "../../lc";
import type { L3 } from "../../types";

const T = (en: string, ru: string, uz: string): L3 => ({ en, ru, uz });

export const LESSONS: LcLesson[] = [
  {
    id: "a4-l1", skill: "a4",
    goals: [
      T("Explain what the solution of a system is", "Объяснять, что такое решение системы", "Sistemaning yechimi nima ekanini tushuntirish"),
      T("Check whether an ordered pair solves a system", "Проверять, является ли пара решением системы", "Juftlik sistemaning yechimi ekanini tekshirish"),
      T("See the solution as the intersection of two lines", "Видеть решение как точку пересечения двух прямых", "Yechimni ikki to‘g‘ri chiziqning kesishish nuqtasi sifatida ko‘rish"),
    ],
    sections: [
      { h: T("Two conditions at once", "Два условия одновременно", "Bir vaqtda ikki shart"), blocks: [
        { t: "text", body: T(
          "A **system of equations** is two (or more) equations that must be true **at the same time**. On the SAT you will almost always see two linear equations with two variables, \\(x\\) and \\(y\\).\n\nOne equation alone, like \\(x + y = 7\\), has infinitely many solutions: \\((0, 7)\\), \\((1, 6)\\), \\((2.5, 4.5)\\)… A second equation narrows the choice down — usually to exactly one pair.",
          "**Система уравнений** — это два (или больше) уравнения, которые должны выполняться **одновременно**. На SAT почти всегда встречаются два линейных уравнения с двумя переменными \\(x\\) и \\(y\\).\n\nОдно уравнение, например \\(x + y = 7\\), имеет бесконечно много решений: \\((0, 7)\\), \\((1, 6)\\), \\((2.5, 4.5)\\)… Второе уравнение сужает выбор — обычно до одной-единственной пары.",
          "**Tenglamalar sistemasi** — bu **bir vaqtning o‘zida** bajarilishi kerak bo‘lgan ikki (yoki undan ko‘p) tenglama. SATda deyarli har doim \\(x\\) va \\(y\\) o‘zgaruvchili ikkita chiziqli tenglama uchraydi.\n\nBitta tenglama, masalan \\(x + y = 7\\), cheksiz ko‘p yechimga ega: \\((0, 7)\\), \\((1, 6)\\), \\((2.5, 4.5)\\)… Ikkinchi tenglama tanlovni toraytiradi — odatda bitta juftgacha.") },
        { t: "math", tex: "\\begin{cases} y = 2x + 1 \\\\ x + y = 7 \\end{cases}", note: T("We will use this system throughout the lesson.", "Эту систему мы будем использовать на протяжении всего урока.", "Bu sistemadan dars davomida foydalanamiz.") },
      ] },
      { h: T("A solution is a pair", "Решение — это пара чисел", "Yechim — bu sonlar jufti"), blocks: [
        { t: "text", body: T(
          "The solution of a system is an ordered pair \\((x, y)\\) that makes **both** equations true. To check a pair, substitute it into each equation.\n\nTry \\((2, 5)\\): first equation \\(5 = 2(2) + 1\\) ✓; second equation \\(2 + 5 = 7\\) ✓. Both are true, so \\((2, 5)\\) is the solution.\n\nTry \\((3, 4)\\): second equation \\(3 + 4 = 7\\) ✓, but first equation \\(4 = 2(3) + 1 = 7\\) ✗. One true equation is not enough.",
          "Решение системы — это упорядоченная пара \\((x, y)\\), при которой верны **оба** уравнения. Чтобы проверить пару, подставьте её в каждое уравнение.\n\nПроверим \\((2, 5)\\): первое уравнение \\(5 = 2(2) + 1\\) ✓; второе \\(2 + 5 = 7\\) ✓. Оба верны, значит \\((2, 5)\\) — решение.\n\nПроверим \\((3, 4)\\): второе уравнение \\(3 + 4 = 7\\) ✓, но первое \\(4 = 2(3) + 1 = 7\\) ✗. Одного верного уравнения недостаточно.",
          "Sistemaning yechimi — **ikkala** tenglamani ham to‘g‘ri qiladigan tartiblangan \\((x, y)\\) jufti. Juftni tekshirish uchun uni har bir tenglamaga qo‘ying.\n\n\\((2, 5)\\) ni tekshiramiz: birinchi tenglama \\(5 = 2(2) + 1\\) ✓; ikkinchisi \\(2 + 5 = 7\\) ✓. Ikkalasi ham to‘g‘ri, demak \\((2, 5)\\) — yechim.\n\n\\((3, 4)\\) ni tekshiramiz: ikkinchi tenglama \\(3 + 4 = 7\\) ✓, lekin birinchisi \\(4 = 2(3) + 1 = 7\\) ✗. Bitta to‘g‘ri tenglama yetarli emas.") },
        { t: "try", id: "a4-l1-t1", q: T("Which ordered pair is a solution to the system \\(y = x - 1\\) and \\(x + y = 9\\)?", "Какая пара является решением системы \\(y = x - 1\\) и \\(x + y = 9\\)?", "Qaysi juftlik \\(y = x - 1\\) va \\(x + y = 9\\) sistemasining yechimi?"),
          choices: ["\\((4, 5)\\)", "\\((5, 4)\\)", "\\((6, 3)\\)", "\\((9, 0)\\)"], answer: 1,
          hint: T("Test each pair in both equations, not just one.", "Проверьте каждую пару в обоих уравнениях, а не в одном.", "Har bir juftni bitta emas, ikkala tenglamada tekshiring."),
          why: T("For \\((5, 4)\\): \\(4 = 5 - 1\\) ✓ and \\(5 + 4 = 9\\) ✓. \\((4, 5)\\) satisfies only the second equation.", "Для \\((5, 4)\\): \\(4 = 5 - 1\\) ✓ и \\(5 + 4 = 9\\) ✓. Пара \\((4, 5)\\) подходит только ко второму уравнению.", "\\((5, 4)\\) uchun: \\(4 = 5 - 1\\) ✓ va \\(5 + 4 = 9\\) ✓. \\((4, 5)\\) faqat ikkinchi tenglamani qanoatlantiradi.") },
      ] },
      { h: T("See it on a graph", "Посмотрим на графике", "Grafikda ko‘ramiz"), blocks: [
        { t: "text", body: T(
          "Every linear equation is a line, and every point on that line makes the equation true. A point on **both** lines makes **both** equations true — so the solution of the system is the **intersection point** of the two lines.",
          "Каждое линейное уравнение — это прямая, и любая точка этой прямой делает уравнение верным. Точка, лежащая на **обеих** прямых, делает верными **оба** уравнения, поэтому решение системы — это **точка пересечения** прямых.",
          "Har bir chiziqli tenglama — to‘g‘ri chiziq va undagi har bir nuqta tenglamani to‘g‘ri qiladi. **Ikkala** chiziqda yotgan nuqta **ikkala** tenglamani to‘g‘ri qiladi — demak sistemaning yechimi chiziqlarning **kesishish nuqtasi**.") },
        { t: "desmos", exprs: [{ latex: "y=2x+1", c: "g" }, { latex: "x+y=7", c: "b" }, { latex: "(2,5)", c: "p" }], bounds: [-3, 8, -2, 10],
          insight: T("Click the purple point: Desmos shows (2, 5), the only point on both lines.", "Нажмите на фиолетовую точку: Desmos покажет (2, 5) — единственную точку на обеих прямых.", "Binafsha nuqtani bosing: Desmos (2, 5) ni ko‘rsatadi — ikkala chiziqdagi yagona nuqta.") },
        { t: "tip", body: T("On the SAT, Desmos is available for the whole Math section. Graphing a system takes about 20 seconds — a great way to check an answer you found algebraically.", "На SAT Desmos доступен во всём разделе Math. Построить систему — около 20 секунд: отличный способ проверить ответ, найденный алгебраически.", "SATda Desmos butun Math bo‘limida mavjud. Sistemani chizish taxminan 20 soniya oladi — algebraik topilgan javobni tekshirishning ajoyib usuli.") },
      ] },
      { h: T("Quick check", "Быстрая проверка", "Tezkor tekshiruv"), blocks: [
        { t: "try", id: "a4-l1-t2", q: T("The graphs of two linear equations intersect at the point \\((-1, 3)\\). How many solutions does the system have, and what is the value of \\(x + y\\)?", "Графики двух линейных уравнений пересекаются в точке \\((-1, 3)\\). Сколько решений у системы и чему равно \\(x + y\\)?", "Ikki chiziqli tenglama grafiklari \\((-1, 3)\\) nuqtada kesishadi. Sistemaning nechta yechimi bor va \\(x + y\\) nimaga teng?"),
          choices: [T("One solution; 2", "Одно решение; 2", "Bitta yechim; 2"), T("One solution; −4", "Одно решение; −4", "Bitta yechim; −4"), T("Two solutions; 2", "Два решения; 2", "Ikkita yechim; 2"), T("No solution; 0", "Нет решений; 0", "Yechim yo‘q; 0")], answer: 0,
          why: T("Two distinct lines that cross meet at exactly one point, so there is one solution: \\(x = -1\\), \\(y = 3\\), and \\(x + y = 2\\).", "Две пересекающиеся прямые имеют ровно одну общую точку, значит решение одно: \\(x = -1\\), \\(y = 3\\), и \\(x + y = 2\\).", "Kesishuvchi ikki to‘g‘ri chiziq faqat bitta umumiy nuqtaga ega, demak yechim bitta: \\(x = -1\\), \\(y = 3\\) va \\(x + y = 2\\).") },
      ] },
    ],
    summary: [
      T("A system's solution makes every equation true at once.", "Решение системы делает верными все уравнения одновременно.", "Sistemaning yechimi barcha tenglamalarni bir vaqtda to‘g‘ri qiladi."),
      T("Check a pair by substituting it into both equations.", "Проверяйте пару подстановкой в оба уравнения.", "Juftni ikkala tenglamaga qo‘yib tekshiring."),
      T("On a graph, the solution is where the lines intersect.", "На графике решение — точка пересечения прямых.", "Grafikda yechim — chiziqlar kesishgan nuqta."),
    ],
  },
  {
    id: "a4-l2", skill: "a4",
    goals: [
      T("Solve a system by substitution", "Решать систему подстановкой", "Sistemani o‘rniga qo‘yish usulida yechish"),
      T("Solve a system by elimination", "Решать систему способом сложения", "Sistemani qo‘shish usulida yechish"),
      T("Choose the faster method for a given system", "Выбирать более быстрый способ для конкретной системы", "Berilgan sistema uchun tezroq usulni tanlash"),
    ],
    sections: [
      { h: T("Substitution", "Способ подстановки", "O‘rniga qo‘yish usuli"), blocks: [
        { t: "text", body: T(
          "Use substitution when one equation already says \\(y = \\ldots\\) or \\(x = \\ldots\\) (or is easy to rewrite that way). Replace that variable in the other equation, solve for the remaining variable, then substitute back.",
          "Подстановка удобна, когда одно уравнение уже имеет вид \\(y = \\ldots\\) или \\(x = \\ldots\\) (или его легко так переписать). Замените эту переменную в другом уравнении, найдите оставшуюся переменную и подставьте обратно.",
          "Agar tenglamalardan biri allaqachon \\(y = \\ldots\\) yoki \\(x = \\ldots\\) ko‘rinishida bo‘lsa (yoki shunday yozish oson bo‘lsa), o‘rniga qo‘yish qulay. Shu o‘zgaruvchini boshqa tenglamaga qo‘ying, qolgan o‘zgaruvchini toping va orqaga qo‘ying.") },
        { t: "worked", prob: T("Solve \\(y = 3x - 2\\) and \\(2x + y = 13\\).", "Решите систему \\(y = 3x - 2\\) и \\(2x + y = 13\\).", "\\(y = 3x - 2\\) va \\(2x + y = 13\\) sistemasini yeching."), bounds: [-2, 8, -4, 16],
          steps: [
            { tex: "2x + (3x - 2) = 13", say: T("Replace \\(y\\) in the second equation with \\(3x - 2\\). Use brackets!", "Замените \\(y\\) во втором уравнении на \\(3x - 2\\). Не забудьте скобки!", "Ikkinchi tenglamadagi \\(y\\) o‘rniga \\(3x - 2\\) ni qo‘ying. Qavslarni unutmang!"), graph: [{ latex: "y=3x-2", c: "g" }, { latex: "2x+y=13", c: "b" }] },
            { tex: "5x - 2 = 13 \\;\\Rightarrow\\; 5x = 15 \\;\\Rightarrow\\; x = 3", say: T("Combine like terms and solve for \\(x\\).", "Приведите подобные и найдите \\(x\\).", "O‘xshash hadlarni birlashtiring va \\(x\\) ni toping."), graph: [{ latex: "x=3", c: "o" }] },
            { tex: "y = 3(3) - 2 = 7", say: T("Substitute \\(x = 3\\) back into the easier equation.", "Подставьте \\(x = 3\\) обратно в более простое уравнение.", "\\(x = 3\\) ni osonroq tenglamaga qayta qo‘ying."), graph: [{ latex: "(3,7)", c: "p" }] },
          ],
          verify: T("Check: \\(2(3) + 7 = 13\\) ✓. The solution is \\((3, 7)\\).", "Проверка: \\(2(3) + 7 = 13\\) ✓. Решение: \\((3, 7)\\).", "Tekshiruv: \\(2(3) + 7 = 13\\) ✓. Yechim: \\((3, 7)\\).") },
      ] },
      { h: T("Elimination", "Способ сложения", "Qo‘shish usuli"), blocks: [
        { t: "text", body: T(
          "Use elimination when both equations are in the form \\(ax + by = c\\). Multiply one or both equations so that one variable has opposite coefficients, then **add** the equations — that variable disappears.",
          "Способ сложения удобен, когда оба уравнения записаны в виде \\(ax + by = c\\). Умножьте одно или оба уравнения так, чтобы у одной переменной коэффициенты стали противоположными, и **сложите** уравнения — эта переменная исчезнет.",
          "Ikkala tenglama \\(ax + by = c\\) ko‘rinishida bo‘lsa, qo‘shish usuli qulay. Bitta yoki ikkala tenglamani shunday ko‘paytiringki, bir o‘zgaruvchining koeffitsiyentlari qarama-qarshi bo‘lsin, so‘ng tenglamalarni **qo‘shing** — o‘sha o‘zgaruvchi yo‘qoladi.") },
        { t: "worked", prob: T("Solve \\(3x + 2y = 16\\) and \\(5x - 2y = 0\\).", "Решите систему \\(3x + 2y = 16\\) и \\(5x - 2y = 0\\).", "\\(3x + 2y = 16\\) va \\(5x - 2y = 0\\) sistemasini yeching."), bounds: [-2, 7, -2, 9],
          steps: [
            { tex: "(3x + 2y) + (5x - 2y) = 16 + 0", say: T("The \\(y\\)-terms are already opposites, so add the equations.", "Коэффициенты при \\(y\\) уже противоположны — складываем уравнения.", "\\(y\\) koeffitsiyentlari allaqachon qarama-qarshi — tenglamalarni qo‘shamiz."), graph: [{ latex: "3x+2y=16", c: "g" }, { latex: "5x-2y=0", c: "b" }] },
            { tex: "8x = 16 \\;\\Rightarrow\\; x = 2", say: T("The \\(y\\)-terms cancel. Solve for \\(x\\).", "Слагаемые с \\(y\\) сокращаются. Находим \\(x\\).", "\\(y\\) li hadlar qisqaradi. \\(x\\) ni topamiz."), graph: [{ latex: "x=2", c: "o" }] },
            { tex: "3(2) + 2y = 16 \\;\\Rightarrow\\; y = 5", say: T("Substitute to find \\(y\\).", "Подставляем, чтобы найти \\(y\\).", "\\(y\\) ni topish uchun qo‘yamiz."), graph: [{ latex: "(2,5)", c: "p" }] },
          ],
          verify: T("Check in the second equation: \\(5(2) - 2(5) = 0\\) ✓.", "Проверка во втором уравнении: \\(5(2) - 2(5) = 0\\) ✓.", "Ikkinchi tenglamada tekshiruv: \\(5(2) - 2(5) = 0\\) ✓.") },
        { t: "text", body: T(
          "If no variable cancels right away, multiply first. For \\(2x + 3y = 12\\) and \\(x - y = 1\\), multiply the second equation by 3 to get \\(3x - 3y = 3\\), then add: \\(5x = 15\\), so \\(x = 3\\) and \\(y = 2\\).",
          "Если ни одна переменная не сокращается сразу, сначала умножьте. Для \\(2x + 3y = 12\\) и \\(x - y = 1\\) умножьте второе уравнение на 3: \\(3x - 3y = 3\\), затем сложите: \\(5x = 15\\), значит \\(x = 3\\) и \\(y = 2\\).",
          "Agar hech bir o‘zgaruvchi darhol qisqarmasa, avval ko‘paytiring. \\(2x + 3y = 12\\) va \\(x - y = 1\\) uchun ikkinchi tenglamani 3 ga ko‘paytiring: \\(3x - 3y = 3\\), so‘ng qo‘shing: \\(5x = 15\\), demak \\(x = 3\\) va \\(y = 2\\).") },
      ] },
      { h: T("Which method?", "Какой способ выбрать?", "Qaysi usulni tanlash kerak?"), blocks: [
        { t: "rules", items: [
          T("A variable is already alone (\\(y = \\ldots\\)) → **substitution**.", "Переменная уже выражена (\\(y = \\ldots\\)) → **подстановка**.", "O‘zgaruvchi allaqachon yolg‘iz (\\(y = \\ldots\\)) → **o‘rniga qo‘yish**."),
          T("Both equations are \\(ax + by = c\\) → **elimination**.", "Оба уравнения вида \\(ax + by = c\\) → **сложение**.", "Ikkala tenglama \\(ax + by = c\\) ko‘rinishida → **qo‘shish**."),
          T("Messy decimals or fractions → graph in **Desmos** and verify.", "Неудобные десятичные или дроби → постройте в **Desmos** и проверьте.", "Noqulay o‘nli kasr yoki kasrlar → **Desmos**da chizing va tekshiring."),
        ] },
        { t: "tip", body: T("The SAT often asks for something like \\(x + y\\) or \\(2x - y\\), not \\(x\\) and \\(y\\) separately. Sometimes adding or subtracting the original equations gives that expression directly — look before you solve.", "SAT часто спрашивает, например, \\(x + y\\) или \\(2x - y\\), а не \\(x\\) и \\(y\\) по отдельности. Иногда сложение или вычитание исходных уравнений сразу даёт это выражение — посмотрите, прежде чем решать.", "SAT ko‘pincha \\(x\\) va \\(y\\) ni alohida emas, balki \\(x + y\\) yoki \\(2x - y\\) kabi ifodani so‘raydi. Ba’zan dastlabki tenglamalarni qo‘shish yoki ayirish shu ifodani darhol beradi — yechishdan oldin qarang.") },
        { t: "try", id: "a4-l2-t1", q: T("If \\(4x + y = 19\\) and \\(2x - y = 5\\), what is the value of \\(x\\)?", "Если \\(4x + y = 19\\) и \\(2x - y = 5\\), чему равно \\(x\\)?", "Agar \\(4x + y = 19\\) va \\(2x - y = 5\\) bo‘lsa, \\(x\\) nimaga teng?"), answer: "4",
          hint: T("Add the two equations — the \\(y\\)-terms cancel.", "Сложите уравнения — слагаемые с \\(y\\) сократятся.", "Tenglamalarni qo‘shing — \\(y\\) li hadlar qisqaradi."),
          why: T("Adding gives \\(6x = 24\\), so \\(x = 4\\) (and then \\(y = 3\\)).", "Сложение даёт \\(6x = 24\\), значит \\(x = 4\\) (а затем \\(y = 3\\)).", "Qo‘shsak \\(6x = 24\\), demak \\(x = 4\\) (keyin \\(y = 3\\)).") },
        { t: "try", id: "a4-l2-t2", q: T("If \\(x + 2y = 11\\) and \\(2x + y = 7\\), what is the value of \\(x + y\\)?", "Если \\(x + 2y = 11\\) и \\(2x + y = 7\\), чему равно \\(x + y\\)?", "Agar \\(x + 2y = 11\\) va \\(2x + y = 7\\) bo‘lsa, \\(x + y\\) nimaga teng?"), choices: ["\\(3\\)", "\\(6\\)", "\\(9\\)", "\\(18\\)"], answer: 1,
          hint: T("Add the equations and look at what you get.", "Сложите уравнения и посмотрите на результат.", "Tenglamalarni qo‘shing va natijaga qarang."),
          why: T("Adding gives \\(3x + 3y = 18\\). Divide by 3: \\(x + y = 6\\). No need to find \\(x\\) and \\(y\\) separately.", "Сложение даёт \\(3x + 3y = 18\\). Делим на 3: \\(x + y = 6\\). Искать \\(x\\) и \\(y\\) по отдельности не нужно.", "Qo‘shsak \\(3x + 3y = 18\\). 3 ga bo‘lamiz: \\(x + y = 6\\). \\(x\\) va \\(y\\) ni alohida topish shart emas.") },
      ] },
    ],
    summary: [
      T("Substitution: replace a variable that is already alone.", "Подстановка: замените уже выраженную переменную.", "O‘rniga qo‘yish: yolg‘iz turgan o‘zgaruvchini almashtiring."),
      T("Elimination: make opposite coefficients, then add.", "Сложение: сделайте коэффициенты противоположными и сложите.", "Qo‘shish: koeffitsiyentlarni qarama-qarshi qiling va qo‘shing."),
      T("Read what the question asks — often a combination like \\(x + y\\).", "Читайте, что спрашивают, — часто это комбинация вроде \\(x + y\\).", "Nima so‘ralganini o‘qing — ko‘pincha \\(x + y\\) kabi birikma."),
    ],
  },
  {
    id: "a4-l3", skill: "a4",
    goals: [
      T("Enter a system in Desmos and read the intersection", "Вводить систему в Desmos и находить пересечение", "Sistemani Desmosʼga kiritib, kesishish nuqtasini topish"),
      T("Connect each algebra step to the graph", "Связывать каждый алгебраический шаг с графиком", "Har bir algebraik qadamni grafik bilan bog‘lash"),
      T("Know when a Desmos answer is only approximate", "Понимать, когда ответ Desmos приближённый", "Desmos javobi qachon taxminiy ekanini bilish"),
    ],
    sections: [
      { h: T("Algebra and graph, step by step", "Алгебра и график шаг за шагом", "Algebra va grafik qadamma-qadam"), blocks: [
        { t: "text", body: T("Choose Algebra, Desmos or Split view. Each step of the solution adds something to the graph, so you see what the algebra means.", "Выберите «Алгебра», «Desmos» или «Разделённый вид». Каждый шаг решения добавляет что-то на график — так видно, что означает алгебра.", "«Algebra», «Desmos» yoki «Bo‘lingan ko‘rinish»ni tanlang. Yechimning har bir qadami grafikka nimadir qo‘shadi — shunda algebra nimani anglatishini ko‘rasiz.") },
        { t: "worked", prob: T("Solve \\(y = 2x + 1\\) and \\(x + y = 7\\).", "Решите систему \\(y = 2x + 1\\) и \\(x + y = 7\\).", "\\(y = 2x + 1\\) va \\(x + y = 7\\) sistemasini yeching."), bounds: [-3, 8, -2, 10],
          steps: [
            { tex: "y = 2x + 1", say: T("Graph the first equation: slope 2, y-intercept 1.", "Строим первое уравнение: наклон 2, пересечение с осью y в точке 1.", "Birinchi tenglamani chizamiz: qiyalik 2, y o‘qi bilan kesishish 1."), graph: [{ latex: "y=2x+1", c: "g" }] },
            { tex: "x + y = 7 \\;\\Rightarrow\\; y = -x + 7", say: T("Rewrite the second equation and graph it.", "Переписываем второе уравнение и строим его.", "Ikkinchi tenglamani qayta yozib, chizamiz."), graph: [{ latex: "x+y=7", c: "b" }] },
            { tex: "x + (2x + 1) = 7 \\;\\Rightarrow\\; x = 2", say: T("Substitute and solve. On the graph, \\(x = 2\\) passes through the crossing point.", "Подставляем и решаем. На графике прямая \\(x = 2\\) проходит через точку пересечения.", "O‘rniga qo‘yib yechamiz. Grafikda \\(x = 2\\) kesishish nuqtasidan o‘tadi."), graph: [{ latex: "x=2", c: "o" }] },
            { tex: "y = 2(2) + 1 = 5", say: T("Back-substitute to find \\(y\\).", "Подставляем обратно и находим \\(y\\).", "Orqaga qo‘yib \\(y\\) ni topamiz."), graph: [{ latex: "(2,5)", c: "p" }] },
            { tex: "(x, y) = (2, 5)", say: T("The intersection point is the solution.", "Точка пересечения — решение системы.", "Kesishish nuqtasi — sistemaning yechimi.") },
          ],
          verify: T("Verified two ways: algebra gives exactly \\((2, 5)\\) and the Desmos intersection matches.", "Проверено двумя способами: алгебра даёт ровно \\((2, 5)\\), и пересечение в Desmos совпадает.", "Ikki usulda tekshirildi: algebra aniq \\((2, 5)\\) ni beradi va Desmosʼdagi kesishish mos keladi.") },
      ] },
      { h: T("Typing systems into Desmos", "Как вводить систему в Desmos", "Sistemani Desmosʼga qanday kiritish"), blocks: [
        { t: "rules", items: [
          T("Type each equation on its own line exactly as written — Desmos accepts \\(3x + 2y = 16\\) without rewriting.", "Вводите каждое уравнение на отдельной строке так, как оно записано, — Desmos понимает \\(3x + 2y = 16\\) без преобразований.", "Har bir tenglamani alohida qatorga yozilganidek kiriting — Desmos \\(3x + 2y = 16\\) ni o‘zgartirmasdan tushunadi."),
          T("Click the intersection: a grey point appears with its coordinates.", "Нажмите на пересечение — появится серая точка с координатами.", "Kesishish nuqtasini bosing — koordinatali kulrang nuqta paydo bo‘ladi."),
          T("Use the zoom buttons or the home button if you can't see the crossing.", "Используйте кнопки масштаба или «домик», если пересечения не видно.", "Kesishish ko‘rinmasa, masshtab tugmalari yoki «uy» tugmasidan foydalaning."),
        ] },
        { t: "desmos", exprs: [{ latex: "3x+2y=16", c: "g" }, { latex: "5x-2y=0", c: "b" }], bounds: [-2, 7, -2, 9],
          insight: T("Click where the lines cross. You should see (2, 5).", "Нажмите в месте пересечения прямых. Должно появиться (2, 5).", "Chiziqlar kesishgan joyni bosing. (2, 5) ko‘rinishi kerak.") },
      ] },
      { h: T("Exact or approximate?", "Точно или приближённо?", "Aniq yoki taxminiy?"), blocks: [
        { t: "text", body: T("Desmos shows decimals rounded to a few places. If the intersection is \\((2.333, 4.667)\\), the exact answer is probably \\(\\left(\\tfrac{7}{3}, \\tfrac{14}{3}\\right)\\). When answer choices are fractions, finish with algebra.", "Desmos показывает десятичные дроби с округлением. Если пересечение \\((2.333, 4.667)\\), точный ответ, скорее всего, \\(\\left(\\tfrac{7}{3}, \\tfrac{14}{3}\\right)\\). Если варианты ответа — дроби, закончите решение алгебраически.", "Desmos o‘nli kasrlarni yaxlitlab ko‘rsatadi. Kesishish \\((2.333, 4.667)\\) bo‘lsa, aniq javob ehtimol \\(\\left(\\tfrac{7}{3}, \\tfrac{14}{3}\\right)\\). Javob variantlari kasr bo‘lsa, yechimni algebra bilan yakunlang.") },
        { t: "desmos", exprs: [{ latex: "y=2x", c: "g" }, { latex: "x+y=7", c: "b" }], bounds: [-1, 6, -1, 8], approx: true,
          insight: T("This intersection is (2.333…, 4.667…). Algebra: \\(3x = 7\\), so \\(x = 7/3\\).", "Здесь пересечение (2,333…; 4,667…). Алгебра: \\(3x = 7\\), значит \\(x = 7/3\\).", "Bu yerda kesishish (2,333…; 4,667…). Algebra: \\(3x = 7\\), demak \\(x = 7/3\\).") },
        { t: "traps", items: [
          { wrong: T("Typing \\(x + y = 7\\) as \\(y = x + 7\\).", "Вводить \\(x + y = 7\\) как \\(y = x + 7\\).", "\\(x + y = 7\\) ni \\(y = x + 7\\) deb kiritish."), right: T("Type the equation exactly as given; let Desmos do the rearranging.", "Вводите уравнение как дано — пусть Desmos сам его преобразует.", "Tenglamani berilganidek kiriting — qayta tuzishni Desmosʼga qoldiring.") },
          { wrong: T("Choosing 2.33 when the choices are fractions.", "Выбирать 2,33, когда варианты — дроби.", "Variantlar kasr bo‘lganda 2,33 ni tanlash."), right: T("Convert: 2.333… = 7/3. Confirm with algebra.", "Переведите: 2,333… = 7/3. Подтвердите алгебраически.", "O‘giring: 2,333… = 7/3. Algebra bilan tasdiqlang.") },
        ] },
        { t: "try", id: "a4-l3-t1", q: T("Graph \\(y = -0.5x + 6\\) and \\(y = 1.5x - 2\\). What is the \\(x\\)-coordinate of the intersection?", "Постройте \\(y = -0.5x + 6\\) и \\(y = 1.5x - 2\\). Чему равна координата \\(x\\) точки пересечения?", "\\(y = -0.5x + 6\\) va \\(y = 1.5x - 2\\) ni chizing. Kesishish nuqtasining \\(x\\) koordinatasi nechaga teng?"), answer: "4",
          why: T("Set equal: \\(-0.5x + 6 = 1.5x - 2\\), so \\(8 = 2x\\) and \\(x = 4\\). Desmos shows \\((4, 4)\\).", "Приравниваем: \\(-0.5x + 6 = 1.5x - 2\\), значит \\(8 = 2x\\) и \\(x = 4\\). Desmos показывает \\((4, 4)\\).", "Tenglashtiramiz: \\(-0.5x + 6 = 1.5x - 2\\), demak \\(8 = 2x\\) va \\(x = 4\\). Desmos \\((4, 4)\\) ni ko‘rsatadi.") },
      ] },
    ],
    summary: [
      T("Type equations into Desmos exactly as written and click the crossing.", "Вводите уравнения в Desmos как есть и нажимайте на пересечение.", "Tenglamalarni Desmosʼga yozilganidek kiriting va kesishish nuqtasini bosing."),
      T("Each algebra step has a picture: substitution finds the crossing's x.", "У каждого алгебраического шага есть картинка: подстановка находит x пересечения.", "Har bir algebraik qadamning tasviri bor: o‘rniga qo‘yish kesishishning x ini topadi."),
      T("Decimals in Desmos may be rounded — confirm exact values algebraically.", "Десятичные в Desmos могут быть округлены — точные значения подтверждайте алгебраически.", "Desmosʼdagi o‘nli kasrlar yaxlitlangan bo‘lishi mumkin — aniq qiymatlarni algebra bilan tasdiqlang."),
    ],
  },
  {
    id: "a4-l4", skill: "a4",
    goals: [
      T("Recognise systems with no solution and with infinitely many", "Распознавать системы без решений и с бесконечным числом решений", "Yechimsiz va cheksiz yechimli sistemalarni tanish"),
      T("Use slopes and intercepts to decide the number of solutions", "Определять число решений по наклонам и свободным членам", "Yechimlar sonini qiyalik va ozod hadlar orqali aniqlash"),
      T("Find an unknown constant that makes a system have no solution", "Находить параметр, при котором система не имеет решений", "Sistema yechimsiz bo‘ladigan noma’lum o‘zgarmasni topish"),
    ],
    sections: [
      { h: T("Three possibilities", "Три возможности", "Uchta imkoniyat"), blocks: [
        { t: "text", body: T(
          "Two lines in a plane can relate in only three ways:\n\n**Cross once** → exactly one solution (different slopes).\n\n**Parallel** → no solution (same slope, different y-intercepts).\n\n**Same line** → infinitely many solutions (same slope, same y-intercept).",
          "Две прямые на плоскости могут располагаться только тремя способами:\n\n**Пересекаются** → ровно одно решение (разные наклоны).\n\n**Параллельны** → решений нет (одинаковый наклон, разные точки пересечения с осью y).\n\n**Совпадают** → бесконечно много решений (одинаковые наклон и пересечение с осью y).",
          "Tekislikdagi ikki to‘g‘ri chiziq faqat uch xil joylashishi mumkin:\n\n**Bir marta kesishadi** → aniq bitta yechim (qiyaliklar har xil).\n\n**Parallel** → yechim yo‘q (qiyalik bir xil, y o‘qi bilan kesishish har xil).\n\n**Ustma-ust** → cheksiz ko‘p yechim (qiyalik ham, kesishish ham bir xil).") },
        { t: "desmos", exprs: [{ latex: "y=2x+3", c: "g" }, { latex: "y=2x-1", c: "b" }], bounds: [-5, 5, -5, 8],
          insight: T("Same slope 2, different intercepts: the lines never meet, so the system has no solution.", "Одинаковый наклон 2, разные пересечения с осью y: прямые не встречаются — решений нет.", "Qiyalik bir xil — 2, kesishishlar har xil: chiziqlar uchrashmaydi — yechim yo‘q.") },
      ] },
      { h: T("Spot it from the equations", "Как увидеть по уравнениям", "Tenglamalardan qanday bilish"), blocks: [
        { t: "text", body: T(
          "For equations in the form \\(ax + by = c\\), compare the ratios of the coefficients. If \\(\\tfrac{a_1}{a_2} = \\tfrac{b_1}{b_2}\\), the lines have the same slope. Then:\n\nIf \\(c\\) follows the same ratio, it's the same line → infinitely many solutions. If it doesn't → parallel → no solution.",
          "Для уравнений вида \\(ax + by = c\\) сравните отношения коэффициентов. Если \\(\\tfrac{a_1}{a_2} = \\tfrac{b_1}{b_2}\\), наклоны одинаковы. Тогда:\n\nесли и \\(c\\) в том же отношении — это одна прямая → бесконечно много решений; если нет — прямые параллельны → решений нет.",
          "\\(ax + by = c\\) ko‘rinishidagi tenglamalar uchun koeffitsiyentlar nisbatini solishtiring. Agar \\(\\tfrac{a_1}{a_2} = \\tfrac{b_1}{b_2}\\) bo‘lsa, qiyaliklar bir xil. Unda:\n\nagar \\(c\\) ham shu nisbatda bo‘lsa — bitta chiziq → cheksiz ko‘p yechim; bo‘lmasa — parallel → yechim yo‘q.") },
        { t: "math", tex: "\\begin{cases} 2x + 3y = 6 \\\\ 4x + 6y = 12 \\end{cases} \\quad \\text{vs.} \\quad \\begin{cases} 2x + 3y = 6 \\\\ 4x + 6y = 10 \\end{cases}",
          note: T("Left: the second equation is exactly twice the first → infinitely many solutions. Right: the left sides double but 10 ≠ 12 → no solution.", "Слева: второе уравнение ровно вдвое больше первого → бесконечно много решений. Справа: левые части удвоены, но 10 ≠ 12 → решений нет.", "Chapda: ikkinchi tenglama birinchisining aynan ikki baravari → cheksiz ko‘p yechim. O‘ngda: chap tomonlar ikki baravar, lekin 10 ≠ 12 → yechim yo‘q.") },
      ] },
      { h: T("Finding the missing constant", "Находим неизвестный коэффициент", "Noma’lum koeffitsiyentni topamiz"), blocks: [
        { t: "worked", prob: T("For what value of \\(k\\) does the system \\(3x - 2y = 5\\) and \\(kx - 6y = 8\\) have no solution?", "При каком значении \\(k\\) система \\(3x - 2y = 5\\) и \\(kx - 6y = 8\\) не имеет решений?", "\\(k\\) ning qanday qiymatida \\(3x - 2y = 5\\) va \\(kx - 6y = 8\\) sistemasi yechimga ega emas?"),
          steps: [
            { tex: "\\frac{-6}{-2} = 3", say: T("The \\(y\\)-coefficients are in ratio 3, so the second equation's left side must be 3 times the first.", "Коэффициенты при \\(y\\) относятся как 3, значит левая часть второго уравнения должна быть в 3 раза больше первой.", "\\(y\\) koeffitsiyentlari nisbati 3, demak ikkinchi tenglamaning chap tomoni birinchisidan 3 marta katta bo‘lishi kerak.") },
            { tex: "k = 3 \\cdot 3 = 9", say: T("Match the \\(x\\)-coefficient with the same ratio.", "Подбираем коэффициент при \\(x\\) в том же отношении.", "\\(x\\) koeffitsiyentini xuddi shu nisbatda tanlaymiz.") },
            { tex: "3 \\cdot 5 = 15 \\neq 8", say: T("The constants are not in ratio 3, so the lines are parallel, not the same → no solution.", "Свободные члены не в отношении 3, значит прямые параллельны, а не совпадают → решений нет.", "Ozod hadlar 3 nisbatda emas, demak chiziqlar ustma-ust emas, parallel → yechim yo‘q.") },
          ],
          verify: T("Answer: \\(k = 9\\). In Desmos, graph \\(9x - 6y = 8\\) next to the first line — they are parallel.", "Ответ: \\(k = 9\\). Постройте в Desmos \\(9x - 6y = 8\\) рядом с первой прямой — они параллельны.", "Javob: \\(k = 9\\). Desmosʼda \\(9x - 6y = 8\\) ni birinchi chiziq yonida chizing — ular parallel.") },
        { t: "tip", body: T("In Desmos you can type \\(kx - 6y = 8\\) and add a slider for \\(k\\). Drag it until the lines become parallel — then confirm with the ratio.", "В Desmos можно ввести \\(kx - 6y = 8\\) и добавить ползунок для \\(k\\). Двигайте его, пока прямые не станут параллельными, затем проверьте отношением.", "Desmosʼda \\(kx - 6y = 8\\) ni kiritib, \\(k\\) uchun slayder qo‘shish mumkin. Chiziqlar parallel bo‘lguncha suring, so‘ng nisbat bilan tasdiqlang.") },
        { t: "try", id: "a4-l4-t1", q: T("The system \\(x + 4y = 7\\) and \\(3x + ky = 21\\) has infinitely many solutions. What is \\(k\\)?", "Система \\(x + 4y = 7\\) и \\(3x + ky = 21\\) имеет бесконечно много решений. Чему равно \\(k\\)?", "\\(x + 4y = 7\\) va \\(3x + ky = 21\\) sistemasi cheksiz ko‘p yechimga ega. \\(k\\) nimaga teng?"), answer: "12",
          why: T("\\(21 = 3 \\cdot 7\\), so the second equation must be 3 times the first: \\(k = 3 \\cdot 4 = 12\\).", "\\(21 = 3 \\cdot 7\\), значит второе уравнение должно быть в 3 раза больше первого: \\(k = 3 \\cdot 4 = 12\\).", "\\(21 = 3 \\cdot 7\\), demak ikkinchi tenglama birinchisining 3 baravari bo‘lishi kerak: \\(k = 3 \\cdot 4 = 12\\).") },
        { t: "try", id: "a4-l4-t2", q: T("How many solutions does the system \\(y = -3x + 4\\) and \\(6x + 2y = 5\\) have?", "Сколько решений у системы \\(y = -3x + 4\\) и \\(6x + 2y = 5\\)?", "\\(y = -3x + 4\\) va \\(6x + 2y = 5\\) sistemasi nechta yechimga ega?"), choices: [T("Zero", "Ноль", "Nol"), T("Exactly one", "Ровно одно", "Aynan bitta"), T("Exactly two", "Ровно два", "Aynan ikkita"), T("Infinitely many", "Бесконечно много", "Cheksiz ko‘p")], answer: 0,
          hint: T("Rewrite the second equation as \\(y = \\ldots\\) and compare slopes and intercepts.", "Перепишите второе уравнение в виде \\(y = \\ldots\\) и сравните наклоны и свободные члены.", "Ikkinchi tenglamani \\(y = \\ldots\\) ko‘rinishiga keltirib, qiyalik va ozod hadlarni solishtiring."),
          why: T("\\(6x + 2y = 5\\) gives \\(y = -3x + 2.5\\). Same slope \\(-3\\), different intercepts (4 vs 2.5) → parallel → no solution.", "\\(6x + 2y = 5\\) даёт \\(y = -3x + 2.5\\). Наклон тот же \\(-3\\), свободные члены разные (4 и 2,5) → параллельны → решений нет.", "\\(6x + 2y = 5\\) dan \\(y = -3x + 2.5\\). Qiyalik bir xil \\(-3\\), ozod hadlar har xil (4 va 2,5) → parallel → yechim yo‘q.") },
      ] },
    ],
    summary: [
      T("Different slopes → one solution.", "Разные наклоны → одно решение.", "Qiyaliklar har xil → bitta yechim."),
      T("Same slope, different intercept → no solution.", "Одинаковый наклон, разные свободные члены → решений нет.", "Qiyalik bir xil, ozod had har xil → yechim yo‘q."),
      T("Same line (one equation is a multiple of the other) → infinitely many.", "Одна и та же прямая (одно уравнение кратно другому) → бесконечно много.", "Bitta chiziq (bir tenglama boshqasiga karrali) → cheksiz ko‘p."),
    ],
  },
  {
    id: "a4-l5", skill: "a4",
    goals: [
      T("Turn a word problem into two equations", "Составлять по условию два уравнения", "Matnli masaladan ikki tenglama tuzish"),
      T("Solve for the quantity the question actually asks for", "Находить именно ту величину, о которой спрашивают", "Aynan so‘ralgan miqdorni topish"),
      T("Avoid the most common setup mistakes", "Избегать типичных ошибок при составлении", "Tuzishdagi eng ko‘p uchraydigan xatolardan qochish"),
    ],
    sections: [
      { h: T("A recipe for word problems", "План решения текстовых задач", "Matnli masalalar uchun reja"), blocks: [
        { t: "rules", items: [
          T("**Name** the two unknowns with letters and write what each means.", "**Обозначьте** две неизвестные буквами и запишите, что каждая значит.", "Ikki noma’lumni harflar bilan **belgilang** va har biri nimani anglatishini yozing."),
          T("Write a **count** equation (how many in total).", "Составьте уравнение **количества** (сколько всего).", "**Soni** bo‘yicha tenglama tuzing (jami nechta)."),
          T("Write a **value** equation (total cost, total weight, total points…).", "Составьте уравнение **стоимости** (общая цена, масса, очки…).", "**Qiymat** bo‘yicha tenglama tuzing (umumiy narx, og‘irlik, ball…)."),
          T("Solve, then **reread the question** — answer what it asks.", "Решите и **перечитайте вопрос** — отвечайте на то, что спрашивают.", "Yeching va **savolni qayta o‘qing** — so‘ralganiga javob bering."),
        ] },
        { t: "worked", prob: T("A school sold 120 tickets for a play. Student tickets cost $5 and adult tickets cost $8. Ticket sales totalled $750. How many adult tickets were sold?", "Школа продала 120 билетов на спектакль. Билет для ученика стоит $5, для взрослого — $8. Выручка составила $750. Сколько продано взрослых билетов?", "Maktab spektaklga 120 ta chipta sotdi. O‘quvchi chiptasi $5, kattalar chiptasi $8. Tushum $750 bo‘ldi. Nechta kattalar chiptasi sotilgan?"), bounds: [-10, 140, -10, 140],
          steps: [
            { tex: "s + a = 120", say: T("Let \\(s\\) = student tickets, \\(a\\) = adult tickets. Count equation.", "Пусть \\(s\\) — билеты учеников, \\(a\\) — взрослых. Уравнение количества.", "\\(s\\) — o‘quvchi chiptalari, \\(a\\) — kattalar chiptalari bo‘lsin. Soni bo‘yicha tenglama."), graph: [{ latex: "x+y=120", c: "g" }] },
            { tex: "5s + 8a = 750", say: T("Value equation: price times number, added up.", "Уравнение стоимости: цена, умноженная на количество, в сумме.", "Qiymat tenglamasi: narx karra soni, jamlangan."), graph: [{ latex: "5x+8y=750", c: "b" }] },
            { tex: "5(120 - a) + 8a = 750 \\;\\Rightarrow\\; 3a = 150", say: T("Substitute \\(s = 120 - a\\).", "Подставляем \\(s = 120 - a\\).", "\\(s = 120 - a\\) ni qo‘yamiz.") },
            { tex: "a = 50", say: T("50 adult tickets (and 70 student tickets).", "50 взрослых билетов (и 70 ученических).", "50 ta kattalar chiptasi (va 70 ta o‘quvchi chiptasi)."), graph: [{ latex: "(70,50)", c: "p" }] },
          ],
          verify: T("Check: \\(70 + 50 = 120\\) ✓ and \\(5(70) + 8(50) = 350 + 400 = 750\\) ✓. The question asks for adult tickets: **50**.", "Проверка: \\(70 + 50 = 120\\) ✓ и \\(5(70) + 8(50) = 350 + 400 = 750\\) ✓. Спрашивают о взрослых билетах: **50**.", "Tekshiruv: \\(70 + 50 = 120\\) ✓ va \\(5(70) + 8(50) = 350 + 400 = 750\\) ✓. Kattalar chiptalari so‘ralgan: **50**.") },
      ] },
      { h: T("Common traps", "Типичные ловушки", "Ko‘p uchraydigan tuzoqlar"), blocks: [
        { t: "traps", items: [
          { wrong: T("Answering with the other variable (70 instead of 50).", "Отвечать другой переменной (70 вместо 50).", "Boshqa o‘zgaruvchi bilan javob berish (50 o‘rniga 70)."), right: T("Underline what the question asks for before you start.", "Подчеркните, что именно спрашивают, ещё до начала решения.", "Boshlashdan oldin nima so‘ralganini tagiga chizing.") },
          { wrong: T("Mixing the count and the value: \\(s + a = 750\\).", "Путать количество и стоимость: \\(s + a = 750\\).", "Son va qiymatni aralashtirish: \\(s + a = 750\\)."), right: T("Count equations add items; value equations add price × items.", "В уравнении количества складываются штуки, в уравнении стоимости — цена × штуки.", "Soni tenglamasida donalar, qiymat tenglamasida narx × dona qo‘shiladi.") },
          { wrong: T("Forgetting units: minutes vs hours, cents vs dollars.", "Забывать про единицы: минуты и часы, центы и доллары.", "Birliklarni unutish: daqiqa va soat, sent va dollar."), right: T("Convert everything to one unit before writing equations.", "Переведите всё в одни единицы до составления уравнений.", "Tenglama tuzishdan oldin hammasini bitta birlikka o‘tkazing.") },
        ] },
        { t: "try", id: "a4-l5-t1", q: T("A jar holds only nickels (5¢) and dimes (10¢): 30 coins worth $2.20 in total. Which system models this, where \\(n\\) is nickels and \\(d\\) is dimes?", "В банке только монеты по 5¢ и 10¢: 30 монет на сумму $2,20. Какая система описывает это, если \\(n\\) — монеты по 5¢, \\(d\\) — по 10¢?", "Bankada faqat 5¢ va 10¢ lik tangalar bor: jami 30 ta tanga, $2,20. \\(n\\) — 5¢ lik, \\(d\\) — 10¢ lik bo‘lsa, qaysi sistema buni ifodalaydi?"),
          choices: ["\\(n + d = 30,\\; 5n + 10d = 220\\)", "\\(n + d = 220,\\; 5n + 10d = 30\\)", "\\(n + d = 30,\\; 5n + 10d = 2.20\\)", "\\(5n + d = 30,\\; n + 10d = 220\\)"], answer: 0,
          hint: T("Work in cents so the units match.", "Работайте в центах, чтобы единицы совпадали.", "Birliklar mos kelishi uchun sentlarda ishlang."),
          why: T("30 coins → \\(n + d = 30\\). $2.20 = 220 cents → \\(5n + 10d = 220\\). Choice C mixes cents and dollars.", "30 монет → \\(n + d = 30\\). $2,20 = 220 центов → \\(5n + 10d = 220\\). В варианте C перепутаны центы и доллары.", "30 tanga → \\(n + d = 30\\). $2,20 = 220 sent → \\(5n + 10d = 220\\). C variantida sent va dollar aralashgan.") },
        { t: "try", id: "a4-l5-t2", q: T("Using that system, how many dimes are in the jar?", "Используя эту систему, сколько в банке монет по 10¢?", "Shu sistemadan foydalanib, bankada nechta 10¢ lik tanga bor?"), answer: "14",
          why: T("\\(5(30 - d) + 10d = 220 \\Rightarrow 150 + 5d = 220 \\Rightarrow d = 14\\) (and 16 nickels).", "\\(5(30 - d) + 10d = 220 \\Rightarrow 150 + 5d = 220 \\Rightarrow d = 14\\) (и 16 монет по 5¢).", "\\(5(30 - d) + 10d = 220 \\Rightarrow 150 + 5d = 220 \\Rightarrow d = 14\\) (va 16 ta 5¢ lik).") },
      ] },
    ],
    summary: [
      T("Name the unknowns, then write a count equation and a value equation.", "Обозначьте неизвестные, составьте уравнение количества и уравнение стоимости.", "Noma’lumlarni belgilang, so‘ng soni va qiymat tenglamalarini tuzing."),
      T("Keep units consistent.", "Следите, чтобы единицы совпадали.", "Birliklar bir xil bo‘lishiga e’tibor bering."),
      T("Answer the exact quantity the question asks for.", "Отвечайте именно на ту величину, которую спрашивают.", "Aynan so‘ralgan miqdorga javob bering."),
    ],
  },
];
