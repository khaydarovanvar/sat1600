/* Learning Center · Algebra · Linear equations in one variable. Original SAT1600 content. */
import type { LcLesson } from "../../lc";
import type { L3 } from "../../types";

const T = (en: string, ru: string, uz: string): L3 => ({ en, ru, uz });

export const LESSONS: LcLesson[] = [
  {
    id: "a1-l1", skill: "a1",
    goals: [
      T("Explain what it means for a number to solve an equation", "Объяснять, что значит «число является решением уравнения»", "Son tenglamaning yechimi bo‘lishi nimani anglatishini tushuntirish"),
      T("Use inverse operations to solve one-step and two-step equations", "Решать уравнения в один и два шага обратными действиями", "Bir va ikki qadamli tenglamalarni teskari amallar bilan yechish"),
      T("Check a solution by substituting it back", "Проверять решение подстановкой", "Yechimni qayta qo‘yib tekshirish"),
    ],
    sections: [
      { h: T("An equation is a balance", "Уравнение — это весы", "Tenglama — bu tarozi"), blocks: [
        { t: "text", body: T(
          "An **equation** says that two expressions have the same value. A **solution** is a number that makes this statement true.\n\nThink of a balance scale: the left side and the right side weigh the same. You may change the equation in any way you like, as long as you do **the same thing to both sides** — then the scale stays balanced and the solution does not change.",
          "**Уравнение** утверждает, что два выражения имеют одинаковое значение. **Решение** — это число, при котором это утверждение верно.\n\nПредставьте весы: левая и правая части весят одинаково. Уравнение можно менять как угодно, если делать **одно и то же с обеими частями** — тогда весы останутся в равновесии, а решение не изменится.",
          "**Tenglama** ikki ifodaning qiymati bir xil ekanini bildiradi. **Yechim** — bu tasdiqni to‘g‘ri qiladigan son.\n\nTarozini tasavvur qiling: chap va o‘ng tomon bir xil og‘irlikda. Tenglamani istalgancha o‘zgartirish mumkin, faqat **ikkala tomonga bir xil amal** bajarilsa — shunda tarozi muvozanatda qoladi va yechim o‘zgarmaydi.") },
        { t: "math", tex: "3x + 4 = 19", note: T("Is \\(x = 5\\) a solution? \\(3(5) + 4 = 15 + 4 = 19\\) ✓ — yes. Is \\(x = 6\\)? \\(3(6) + 4 = 22 \\neq 19\\) ✗ — no.", "Является ли \\(x = 5\\) решением? \\(3(5) + 4 = 15 + 4 = 19\\) ✓ — да. А \\(x = 6\\)? \\(3(6) + 4 = 22 \\neq 19\\) ✗ — нет.", "\\(x = 5\\) yechimmi? \\(3(5) + 4 = 15 + 4 = 19\\) ✓ — ha. \\(x = 6\\) chi? \\(3(6) + 4 = 22 \\neq 19\\) ✗ — yo‘q.") },
      ] },
      { h: T("Undo, in reverse order", "Отменяем действия в обратном порядке", "Amallarni teskari tartibda bekor qilamiz"), blocks: [
        { t: "rules", items: [
          T("Every operation has an **inverse**: adding ↔ subtracting, multiplying ↔ dividing.", "У каждого действия есть **обратное**: сложение ↔ вычитание, умножение ↔ деление.", "Har bir amalning **teskarisi** bor: qo‘shish ↔ ayirish, ko‘paytirish ↔ bo‘lish."),
          T("To get \\(x\\) alone, undo what was done to \\(x\\) in **reverse order**: first remove added or subtracted numbers, then the coefficient.", "Чтобы оставить \\(x\\) одну, отменяйте действия над \\(x\\) в **обратном порядке**: сначала уберите прибавленные или вычтенные числа, затем коэффициент.", "\\(x\\) ni yolg‘iz qoldirish uchun unga qilingan amallarni **teskari tartibda** bekor qiling: avval qo‘shilgan yoki ayirilgan sonlarni, keyin koeffitsiyentni olib tashlang."),
          T("Whatever you do to one side, do to the **other side** too.", "Что делаете с одной частью — делайте и с **другой**.", "Bir tomonga nima qilsangiz, **ikkinchi tomonga** ham shuni qiling."),
        ] },
        { t: "worked", prob: T("Solve \\(3x + 4 = 19\\).", "Решите уравнение \\(3x + 4 = 19\\).", "\\(3x + 4 = 19\\) tenglamani yeching."), bounds: [-2, 8, -4, 24],
          steps: [
            { tex: "3x + 4 = 19", say: T("Graph each side as its own line: \\(y = 3x + 4\\) and \\(y = 19\\).", "Изобразим каждую часть отдельной линией: \\(y = 3x + 4\\) и \\(y = 19\\).", "Har bir tomonni alohida chiziq sifatida chizamiz: \\(y = 3x + 4\\) va \\(y = 19\\)."), graph: [{ latex: "y=3x+4", c: "g" }, { latex: "y=19", c: "b" }] },
            { tex: "3x + 4 - 4 = 19 - 4 \\;\\Rightarrow\\; 3x = 15", say: T("The last thing done to \\(x\\) was \\(+4\\), so undo it first: subtract 4 from both sides.", "Последним к \\(x\\) применили \\(+4\\), поэтому сначала отменяем это: вычитаем 4 из обеих частей.", "\\(x\\) ga oxirgi bo‘lib \\(+4\\) qo‘llangan, shuning uchun avval uni bekor qilamiz: ikkala tomondan 4 ni ayiramiz.") },
            { tex: "\\frac{3x}{3} = \\frac{15}{3} \\;\\Rightarrow\\; x = 5", say: T("Now undo the multiplication by 3: divide both sides by 3.", "Теперь отменяем умножение на 3: делим обе части на 3.", "Endi 3 ga ko‘paytirishni bekor qilamiz: ikkala tomonni 3 ga bo‘lamiz."), graph: [{ latex: "x=5", c: "o" }, { latex: "(5,19)", c: "p" }] },
          ],
          verify: T("Check: \\(3(5) + 4 = 19\\) ✓. On the graph the two lines meet at \\((5, 19)\\) — the solution is the \\(x\\)-coordinate, 5.", "Проверка: \\(3(5) + 4 = 19\\) ✓. На графике линии пересекаются в \\((5, 19)\\) — решение равно координате \\(x\\), то есть 5.", "Tekshiruv: \\(3(5) + 4 = 19\\) ✓. Grafikda chiziqlar \\((5, 19)\\) da kesishadi — yechim \\(x\\) koordinatasi, ya’ni 5.") },
        { t: "try", id: "a1-l1-t1", q: T("Solve \\(\\frac{x}{4} - 3 = 2\\). What is \\(x\\)?", "Решите \\(\\frac{x}{4} - 3 = 2\\). Чему равно \\(x\\)?", "\\(\\frac{x}{4} - 3 = 2\\) ni yeching. \\(x\\) nimaga teng?"), answer: "20",
          hint: T("Undo the \\(-3\\) first, then undo the division by 4.", "Сначала отмените \\(-3\\), затем деление на 4.", "Avval \\(-3\\) ni, keyin 4 ga bo‘lishni bekor qiling."),
          why: T("Add 3: \\(\\frac{x}{4} = 5\\). Multiply by 4: \\(x = 20\\). Check: \\(20 \\div 4 - 3 = 5 - 3 = 2\\) ✓.", "Прибавляем 3: \\(\\frac{x}{4} = 5\\). Умножаем на 4: \\(x = 20\\). Проверка: \\(20 \\div 4 - 3 = 5 - 3 = 2\\) ✓.", "3 ni qo‘shamiz: \\(\\frac{x}{4} = 5\\). 4 ga ko‘paytiramiz: \\(x = 20\\). Tekshiruv: \\(20 \\div 4 - 3 = 5 - 3 = 2\\) ✓.") },
      ] },
      { h: T("The solution on a graph", "Решение на графике", "Yechim grafikda"), blocks: [
        { t: "text", body: T(
          "Any equation in one variable can be pictured with two graphs: \\(y = \\) left side and \\(y = \\) right side. Where the graphs meet, the two sides are equal — so the **\\(x\\)-coordinate of the intersection** is the solution.\n\nThe \\(y\\)-coordinate is only the common value of both sides. It is **not** the answer.",
          "Любое уравнение с одной переменной можно изобразить двумя графиками: \\(y = \\) левая часть и \\(y = \\) правая часть. Там, где графики встречаются, обе части равны, поэтому **координата \\(x\\) точки пересечения** и есть решение.\n\nКоордината \\(y\\) — это лишь общее значение обеих частей. Это **не** ответ.",
          "Bir o‘zgaruvchili har qanday tenglamani ikki grafik bilan tasvirlash mumkin: \\(y = \\) chap tomon va \\(y = \\) o‘ng tomon. Grafiklar uchrashgan joyda ikkala tomon teng — demak **kesishish nuqtasining \\(x\\) koordinatasi** yechim bo‘ladi.\n\n\\(y\\) koordinata faqat ikkala tomonning umumiy qiymati. U javob **emas**.") },
        { t: "desmos", exprs: [{ latex: "y=2x-7", c: "g" }, { latex: "y=5", c: "b" }, { latex: "(6,5)", c: "p" }], bounds: [-2, 10, -9, 9],
          insight: T("The equation \\(2x - 7 = 5\\): the lines cross at (6, 5), so \\(x = 6\\). Check: \\(2(6) - 7 = 5\\) ✓.", "Уравнение \\(2x - 7 = 5\\): прямые пересекаются в (6, 5), значит \\(x = 6\\). Проверка: \\(2(6) - 7 = 5\\) ✓.", "\\(2x - 7 = 5\\) tenglamasi: chiziqlar (6, 5) da kesishadi, demak \\(x = 6\\). Tekshiruv: \\(2(6) - 7 = 5\\) ✓.") },
        { t: "tip", body: T("Shortcut in Desmos: type the whole equation, for example \\(2x - 7 = 5\\), on one line. Desmos draws the vertical line \\(x = 6\\) — the solution itself.", "Приём в Desmos: введите всё уравнение, например \\(2x - 7 = 5\\), в одну строку. Desmos нарисует вертикальную прямую \\(x = 6\\) — это и есть решение.", "Desmosʼdagi qisqa yo‘l: butun tenglamani, masalan \\(2x - 7 = 5\\) ni bitta qatorga kiriting. Desmos \\(x = 6\\) vertikal chizig‘ini chizadi — bu yechimning o‘zi.") },
      ] },
      { h: T("Always check", "Всегда проверяйте", "Doim tekshiring"), blocks: [
        { t: "text", body: T(
          "Checking takes ten seconds: put your answer into the **original** equation and see whether both sides come out equal. If they don't, look for a sign error or an operation done to only one side.",
          "Проверка занимает десять секунд: подставьте ответ в **исходное** уравнение и посмотрите, равны ли обе части. Если нет — ищите ошибку в знаке или действие, выполненное только с одной частью.",
          "Tekshirish o‘n soniya oladi: javobni **dastlabki** tenglamaga qo‘ying va ikkala tomon teng chiqishini ko‘ring. Teng chiqmasa, ishora xatosi yoki faqat bir tomonga bajarilgan amalni qidiring.") },
        { t: "traps", items: [
          { wrong: T("Subtracting 4 from the left side only: \\(3x = 19\\).", "Вычитать 4 только из левой части: \\(3x = 19\\).", "4 ni faqat chap tomondan ayirish: \\(3x = 19\\)."), right: T("Do every operation to both sides: \\(3x = 19 - 4 = 15\\).", "Каждое действие выполняйте с обеими частями: \\(3x = 19 - 4 = 15\\).", "Har bir amalni ikkala tomonga bajaring: \\(3x = 19 - 4 = 15\\).") },
          { wrong: T("Dividing by 3 first and forgetting the 4: \\(x + 4 = \\frac{19}{3}\\).", "Сначала делить на 3 и забыть про 4: \\(x + 4 = \\frac{19}{3}\\).", "Avval 3 ga bo‘lib, 4 ni unutish: \\(x + 4 = \\frac{19}{3}\\)."), right: T("Undo addition and subtraction first, then the coefficient.", "Сначала отменяйте сложение и вычитание, потом коэффициент.", "Avval qo‘shish va ayirishni, keyin koeffitsiyentni bekor qiling.") },
          { wrong: T("From \\(-x = 7\\) writing \\(x = 7\\).", "Из \\(-x = 7\\) писать \\(x = 7\\).", "\\(-x = 7\\) dan \\(x = 7\\) deb yozish."), right: T("Divide both sides by \\(-1\\): \\(x = -7\\).", "Разделите обе части на \\(-1\\): \\(x = -7\\).", "Ikkala tomonni \\(-1\\) ga bo‘ling: \\(x = -7\\).") },
        ] },
        { t: "try", id: "a1-l1-t2", q: T("Which value of \\(x\\) satisfies \\(5 - 2x = 17\\)?", "Какое значение \\(x\\) удовлетворяет уравнению \\(5 - 2x = 17\\)?", "\\(x\\) ning qaysi qiymati \\(5 - 2x = 17\\) tenglamani qanoatlantiradi?"),
          choices: ["\\(-11\\)", "\\(-6\\)", "\\(6\\)", "\\(11\\)"], answer: 1,
          hint: T("Subtract 5 from both sides, then divide by \\(-2\\).", "Вычтите 5 из обеих частей, затем разделите на \\(-2\\).", "Ikkala tomondan 5 ni ayiring, keyin \\(-2\\) ga bo‘ling."),
          why: T("\\(-2x = 12\\), so \\(x = -6\\). Check: \\(5 - 2(-6) = 5 + 12 = 17\\) ✓. Choosing 6 means the negative sign was lost.", "\\(-2x = 12\\), значит \\(x = -6\\). Проверка: \\(5 - 2(-6) = 5 + 12 = 17\\) ✓. Ответ 6 — это потерянный минус.", "\\(-2x = 12\\), demak \\(x = -6\\). Tekshiruv: \\(5 - 2(-6) = 5 + 12 = 17\\) ✓. 6 ni tanlash — minus ishorasi yo‘qolgani.") },
      ] },
    ],
    summary: [
      T("A solution makes both sides of the equation equal.", "Решение делает обе части уравнения равными.", "Yechim tenglamaning ikkala tomonini teng qiladi."),
      T("Undo operations in reverse order, doing the same to both sides.", "Отменяйте действия в обратном порядке, одинаково с обеими частями.", "Amallarni teskari tartibda, ikkala tomonga bir xil bekor qiling."),
      T("On a graph, the solution is the \\(x\\)-coordinate where \\(y = \\) left side meets \\(y = \\) right side.", "На графике решение — координата \\(x\\) точки, где \\(y = \\) левая часть встречает \\(y = \\) правую часть.", "Grafikda yechim — \\(y = \\) chap tomon va \\(y = \\) o‘ng tomon uchrashgan nuqtaning \\(x\\) koordinatasi."),
    ],
  },
  {
    id: "a1-l2", skill: "a1",
    goals: [
      T("Remove brackets correctly, including a minus sign in front", "Правильно раскрывать скобки, в том числе с минусом перед ними", "Qavslarni, jumladan oldida minus bo‘lganini, to‘g‘ri ochish"),
      T("Clear fractions by multiplying by the LCD", "Избавляться от дробей умножением на общий знаменатель", "Kasrlardan umumiy maxrajga ko‘paytirish orqali qutulish"),
      T("Collect variable terms on one side and solve", "Собирать слагаемые с переменной в одной части и решать", "O‘zgaruvchili hadlarni bir tomonga yig‘ib yechish"),
    ],
    sections: [
      { h: T("Brackets first", "Сначала скобки", "Avval qavslar"), blocks: [
        { t: "text", body: T(
          "When an equation has brackets, **distribute** first: multiply the number outside by **every** term inside. A minus sign in front of a bracket changes the sign of every term inside it:\n\n\\(-2(x - 3) = -2x + 6\\), not \\(-2x - 6\\).",
          "Если в уравнении есть скобки, сначала **раскройте** их: умножьте число перед скобкой на **каждое** слагаемое внутри. Минус перед скобкой меняет знак каждого слагаемого в ней:\n\n\\(-2(x - 3) = -2x + 6\\), а не \\(-2x - 6\\).",
          "Tenglamada qavslar bo‘lsa, avval ularni **oching**: tashqaridagi sonni ichidagi **har bir** hadga ko‘paytiring. Qavs oldidagi minus ichidagi har bir hadning ishorasini o‘zgartiradi:\n\n\\(-2(x - 3) = -2x + 6\\), \\(-2x - 6\\) emas.") },
        { t: "worked", prob: T("Solve \\(3(2x - 1) = 2(x + 5) + 3\\).", "Решите уравнение \\(3(2x - 1) = 2(x + 5) + 3\\).", "\\(3(2x - 1) = 2(x + 5) + 3\\) tenglamani yeching."), bounds: [-2, 8, -6, 30],
          steps: [
            { tex: "6x - 3 = 2x + 10 + 3", say: T("Distribute on both sides. Each side is a line; the solution is where they cross.", "Раскрываем скобки в обеих частях. Каждая часть — прямая; решение там, где они пересекаются.", "Ikkala tomonda qavslarni ochamiz. Har bir tomon — to‘g‘ri chiziq; yechim ular kesishgan joyda."), graph: [{ latex: "y=3(2x-1)", c: "g" }, { latex: "y=2(x+5)+3", c: "b" }] },
            { tex: "6x - 3 = 2x + 13", say: T("Combine like terms on the right.", "Приводим подобные справа.", "O‘ngdagi o‘xshash hadlarni birlashtiramiz.") },
            { tex: "6x - 2x = 13 + 3 \\;\\Rightarrow\\; 4x = 16", say: T("Subtract \\(2x\\) from both sides and add 3 to both sides: variables left, numbers right.", "Вычитаем \\(2x\\) из обеих частей и прибавляем 3: переменные слева, числа справа.", "Ikkala tomondan \\(2x\\) ni ayirib, 3 ni qo‘shamiz: o‘zgaruvchilar chapda, sonlar o‘ngda.") },
            { tex: "x = 4", say: T("Divide by 4. The vertical line \\(x = 4\\) passes through the crossing point.", "Делим на 4. Вертикальная прямая \\(x = 4\\) проходит через точку пересечения.", "4 ga bo‘lamiz. \\(x = 4\\) vertikal chizig‘i kesishish nuqtasidan o‘tadi."), graph: [{ latex: "x=4", c: "o" }, { latex: "(4,21)", c: "p" }] },
          ],
          verify: T("Check: left \\(3(2 \\cdot 4 - 1) = 3(7) = 21\\); right \\(2(4 + 5) + 3 = 18 + 3 = 21\\) ✓.", "Проверка: слева \\(3(2 \\cdot 4 - 1) = 3(7) = 21\\); справа \\(2(4 + 5) + 3 = 18 + 3 = 21\\) ✓.", "Tekshiruv: chapda \\(3(2 \\cdot 4 - 1) = 3(7) = 21\\); o‘ngda \\(2(4 + 5) + 3 = 18 + 3 = 21\\) ✓.") },
      ] },
      { h: T("Variables on both sides", "Переменная в обеих частях", "O‘zgaruvchi ikkala tomonda"), blocks: [
        { t: "rules", h: T("A five-step routine", "Порядок из пяти шагов", "Besh qadamli tartib"), items: [
          T("**Distribute** to remove brackets.", "**Раскройте** скобки.", "Qavslarni **oching**."),
          T("**Clear fractions** or decimals by multiplying every term by the same number.", "**Избавьтесь от дробей** или десятичных, умножив каждое слагаемое на одно и то же число.", "Har bir hadni bir xil songa ko‘paytirib, **kasrlardan** yoki o‘nli kasrlardan **qutuling**."),
          T("**Collect** \\(x\\)-terms on one side and numbers on the other. Moving the smaller \\(x\\)-term keeps the coefficient positive.", "**Соберите** слагаемые с \\(x\\) в одной части, числа — в другой. Переносите меньшее слагаемое с \\(x\\) — коэффициент останется положительным.", "\\(x\\) li hadlarni bir tomonga, sonlarni boshqa tomonga **yig‘ing**. Kichikroq \\(x\\) li hadni ko‘chirsangiz, koeffitsiyent musbat qoladi."),
          T("**Divide** by the coefficient of \\(x\\).", "**Разделите** на коэффициент при \\(x\\).", "\\(x\\) koeffitsiyentiga **bo‘ling**."),
          T("**Check** in the original equation.", "**Проверьте** в исходном уравнении.", "Dastlabki tenglamada **tekshiring**."),
        ] },
        { t: "try", id: "a1-l2-t1", q: T("Solve \\(7x + 2 = 3x - 10\\). What is \\(x\\)?", "Решите \\(7x + 2 = 3x - 10\\). Чему равно \\(x\\)?", "\\(7x + 2 = 3x - 10\\) ni yeching. \\(x\\) nimaga teng?"), answer: "-3",
          hint: T("Subtract \\(3x\\) from both sides first.", "Сначала вычтите \\(3x\\) из обеих частей.", "Avval ikkala tomondan \\(3x\\) ni ayiring."),
          why: T("\\(4x + 2 = -10\\), so \\(4x = -12\\) and \\(x = -3\\). Check: \\(7(-3) + 2 = -19\\) and \\(3(-3) - 10 = -19\\) ✓.", "\\(4x + 2 = -10\\), значит \\(4x = -12\\) и \\(x = -3\\). Проверка: \\(7(-3) + 2 = -19\\) и \\(3(-3) - 10 = -19\\) ✓.", "\\(4x + 2 = -10\\), demak \\(4x = -12\\) va \\(x = -3\\). Tekshiruv: \\(7(-3) + 2 = -19\\) va \\(3(-3) - 10 = -19\\) ✓.") },
      ] },
      { h: T("Clearing fractions", "Избавляемся от дробей", "Kasrlardan qutulamiz"), blocks: [
        { t: "text", body: T(
          "Fractions are easier to remove than to work with. Find the **least common denominator** (LCD) and multiply **every term on both sides** by it. All denominators cancel and you are left with an equation in whole numbers.",
          "С дробями проще расстаться, чем работать. Найдите **наименьший общий знаменатель** (НОЗ) и умножьте на него **каждое слагаемое в обеих частях**. Все знаменатели сократятся, и останется уравнение с целыми числами.",
          "Kasrlar bilan ishlashdan ko‘ra ulardan qutulish osonroq. **Eng kichik umumiy maxraj**ni (EKUM) toping va unga **ikkala tomondagi har bir hadni** ko‘paytiring. Barcha maxrajlar qisqaradi va butun sonli tenglama qoladi.") },
        { t: "math", tex: "\\frac{x}{3} + \\frac{x}{4} = 7 \\;\\xrightarrow{\\times 12}\\; 4x + 3x = 84 \\;\\Rightarrow\\; x = 12", note: T("Check: \\(\\frac{12}{3} + \\frac{12}{4} = 4 + 3 = 7\\) ✓.", "Проверка: \\(\\frac{12}{3} + \\frac{12}{4} = 4 + 3 = 7\\) ✓.", "Tekshiruv: \\(\\frac{12}{3} + \\frac{12}{4} = 4 + 3 = 7\\) ✓.") },
        { t: "worked", prob: T("Solve \\(\\frac{x + 1}{2} - \\frac{x - 2}{5} = 3\\).", "Решите уравнение \\(\\frac{x + 1}{2} - \\frac{x - 2}{5} = 3\\).", "\\(\\frac{x + 1}{2} - \\frac{x - 2}{5} = 3\\) tenglamani yeching."), bounds: [-3, 12, -3, 6],
          steps: [
            { tex: "10 \\cdot \\frac{x + 1}{2} - 10 \\cdot \\frac{x - 2}{5} = 10 \\cdot 3", say: T("The LCD of 2 and 5 is 10. Multiply every term — including the 3 on the right.", "НОЗ чисел 2 и 5 равен 10. Умножаем каждое слагаемое, включая 3 справа.", "2 va 5 ning EKUMi 10. Har bir hadni, o‘ngdagi 3 ni ham, ko‘paytiramiz."), graph: [{ latex: "y=\\frac{x+1}{2}-\\frac{x-2}{5}", c: "g" }, { latex: "y=3", c: "b" }] },
            { tex: "5(x + 1) - 2(x - 2) = 30", say: T("Keep the numerators in brackets — the minus applies to the whole second fraction.", "Оставляем числители в скобках: минус относится ко всей второй дроби.", "Suratlarni qavs ichida qoldiring: minus butun ikkinchi kasrga tegishli.") },
            { tex: "5x + 5 - 2x + 4 = 30 \\;\\Rightarrow\\; 3x + 9 = 30", say: T("Distribute carefully: \\(-2 \\cdot (-2) = +4\\).", "Раскрываем аккуратно: \\(-2 \\cdot (-2) = +4\\).", "Ehtiyotkorlik bilan oching: \\(-2 \\cdot (-2) = +4\\).") },
            { tex: "3x = 21 \\;\\Rightarrow\\; x = 7", say: T("Subtract 9, divide by 3.", "Вычитаем 9, делим на 3.", "9 ni ayiramiz, 3 ga bo‘lamiz."), graph: [{ latex: "(7,3)", c: "p" }] },
          ],
          verify: T("Check: \\(\\frac{8}{2} - \\frac{5}{5} = 4 - 1 = 3\\) ✓.", "Проверка: \\(\\frac{8}{2} - \\frac{5}{5} = 4 - 1 = 3\\) ✓.", "Tekshiruv: \\(\\frac{8}{2} - \\frac{5}{5} = 4 - 1 = 3\\) ✓.") },
        { t: "tip", body: T("Decimals work the same way. For \\(0.2x + 1.5 = 0.5x - 0.3\\), multiply everything by 10: \\(2x + 15 = 5x - 3\\), so \\(18 = 3x\\) and \\(x = 6\\).", "С десятичными дробями так же. Для \\(0.2x + 1.5 = 0.5x - 0.3\\) умножьте всё на 10: \\(2x + 15 = 5x - 3\\), значит \\(18 = 3x\\) и \\(x = 6\\).", "O‘nli kasrlar ham xuddi shunday. \\(0.2x + 1.5 = 0.5x - 0.3\\) uchun hammasini 10 ga ko‘paytiring: \\(2x + 15 = 5x - 3\\), demak \\(18 = 3x\\) va \\(x = 6\\).") },
        { t: "traps", items: [
          { wrong: T("Multiplying only the fractions by the LCD and leaving whole numbers as they are.", "Умножать на НОЗ только дроби, а целые числа оставлять как есть.", "EKUMga faqat kasrlarni ko‘paytirib, butun sonlarni o‘zgarishsiz qoldirish."), right: T("Multiply **every** term on both sides, whole numbers included.", "Умножайте **каждое** слагаемое в обеих частях, включая целые числа.", "Ikkala tomondagi **har bir** hadni, butun sonlarni ham ko‘paytiring.") },
          { wrong: T("Writing \\(-2(x - 2) = -2x - 4\\).", "Писать \\(-2(x - 2) = -2x - 4\\).", "\\(-2(x - 2) = -2x - 4\\) deb yozish."), right: T("A negative times a negative is positive: \\(-2x + 4\\).", "Минус на минус даёт плюс: \\(-2x + 4\\).", "Manfiyni manfiyga ko‘paytirsak musbat: \\(-2x + 4\\).") },
          { wrong: T("Distributing to the first term only: \\(3(2x - 1) = 6x - 1\\).", "Умножать только первое слагаемое: \\(3(2x - 1) = 6x - 1\\).", "Faqat birinchi hadga ko‘paytirish: \\(3(2x - 1) = 6x - 1\\)."), right: T("Multiply every term inside: \\(6x - 3\\).", "Умножайте каждое слагаемое в скобке: \\(6x - 3\\).", "Qavs ichidagi har bir hadni ko‘paytiring: \\(6x - 3\\).") },
        ] },
        { t: "try", id: "a1-l2-t2", q: T("What value of \\(x\\) satisfies \\(\\frac{2x}{3} - 1 = \\frac{x + 4}{2}\\)?", "Какое значение \\(x\\) удовлетворяет уравнению \\(\\frac{2x}{3} - 1 = \\frac{x + 4}{2}\\)?", "\\(x\\) ning qaysi qiymati \\(\\frac{2x}{3} - 1 = \\frac{x + 4}{2}\\) tenglamani qanoatlantiradi?"),
          choices: ["\\(6\\)", "\\(13\\)", "\\(18\\)", "\\(24\\)"], answer: 2,
          hint: T("Multiply every term by 6 — including the 1.", "Умножьте каждое слагаемое на 6, включая 1.", "Har bir hadni, 1 ni ham, 6 ga ko‘paytiring."),
          why: T("\\(\\times 6\\): \\(4x - 6 = 3(x + 4) = 3x + 12\\), so \\(x = 18\\). Check: \\(12 - 1 = 11\\) and \\(\\frac{22}{2} = 11\\) ✓. Choice 13 comes from forgetting to multiply the 1 by 6.", "\\(\\times 6\\): \\(4x - 6 = 3(x + 4) = 3x + 12\\), значит \\(x = 18\\). Проверка: \\(12 - 1 = 11\\) и \\(\\frac{22}{2} = 11\\) ✓. Ответ 13 получается, если забыть умножить 1 на 6.", "\\(\\times 6\\): \\(4x - 6 = 3(x + 4) = 3x + 12\\), demak \\(x = 18\\). Tekshiruv: \\(12 - 1 = 11\\) va \\(\\frac{22}{2} = 11\\) ✓. 13 javobi 1 ni 6 ga ko‘paytirish unutilganda chiqadi.") },
      ] },
    ],
    summary: [
      T("Distribute to every term in the bracket; a minus in front flips every sign.", "Умножайте на каждое слагаемое в скобке; минус перед скобкой меняет все знаки.", "Qavsdagi har bir hadga ko‘paytiring; oldidagi minus barcha ishoralarni o‘zgartiradi."),
      T("Multiply every term by the LCD to clear fractions.", "Умножьте каждое слагаемое на НОЗ, чтобы убрать дроби.", "Kasrlardan qutulish uchun har bir hadni EKUMga ko‘paytiring."),
      T("Collect \\(x\\)-terms on one side, numbers on the other, then divide.", "Соберите \\(x\\) в одной части, числа в другой, затем разделите.", "\\(x\\) li hadlarni bir tomonga, sonlarni boshqa tomonga yig‘ing, keyin bo‘ling."),
    ],
  },
  {
    id: "a1-l3", skill: "a1",
    goals: [
      T("Recognise equations with no solution or infinitely many solutions", "Распознавать уравнения без решений и с бесконечным числом решений", "Yechimsiz va cheksiz ko‘p yechimli tenglamalarni tanish"),
      T("Interpret a false statement like \\(0 = 5\\) and a true one like \\(0 = 0\\)", "Понимать смысл ложного равенства вроде \\(0 = 5\\) и верного вроде \\(0 = 0\\)", "\\(0 = 5\\) kabi noto‘g‘ri va \\(0 = 0\\) kabi to‘g‘ri tenglikni tushunish"),
      T("Find a constant that gives no solution or infinitely many", "Находить параметр, при котором решений нет или их бесконечно много", "Yechim yo‘q yoki cheksiz ko‘p bo‘ladigan o‘zgarmasni topish"),
    ],
    sections: [
      { h: T("When \\(x\\) disappears", "Когда \\(x\\) исчезает", "\\(x\\) yo‘qolganda"), blocks: [
        { t: "text", body: T(
          "Most linear equations have exactly one solution. But sometimes, when you collect the \\(x\\)-terms, they **cancel completely** and only numbers remain. Then read what is left:\n\n**A false statement** (like \\(6 = 1\\)) → no value of \\(x\\) can ever work → **no solution**.\n\n**A true statement** (like \\(6 = 6\\)) → every value of \\(x\\) works → **infinitely many solutions**.",
          "У большинства линейных уравнений ровно одно решение. Но иногда при сборе слагаемых с \\(x\\) они **полностью сокращаются**, и остаются только числа. Тогда смотрим, что осталось:\n\n**Ложное равенство** (например, \\(6 = 1\\)) → ни одно значение \\(x\\) не подходит → **решений нет**.\n\n**Верное равенство** (например, \\(6 = 6\\)) → подходит любое \\(x\\) → **бесконечно много решений**.",
          "Ko‘pchilik chiziqli tenglamalar aniq bitta yechimga ega. Lekin ba’zan \\(x\\) li hadlarni yig‘ganda ular **butunlay qisqarib ketadi** va faqat sonlar qoladi. Unda qolganini o‘qing:\n\n**Noto‘g‘ri tenglik** (masalan, \\(6 = 1\\)) → \\(x\\) ning hech bir qiymati mos kelmaydi → **yechim yo‘q**.\n\n**To‘g‘ri tenglik** (masalan, \\(6 = 6\\)) → \\(x\\) ning har qanday qiymati mos keladi → **cheksiz ko‘p yechim**.") },
        { t: "math", tex: "2(x + 3) = 2x + 1 \\;\\Rightarrow\\; 6 = 1 \\quad \\text{vs.} \\quad 2(x + 3) = 2x + 6 \\;\\Rightarrow\\; 6 = 6", note: T("Left: false → no solution. Right: true for every \\(x\\) → infinitely many solutions.", "Слева: ложно → решений нет. Справа: верно при любом \\(x\\) → бесконечно много решений.", "Chapda: noto‘g‘ri → yechim yo‘q. O‘ngda: har qanday \\(x\\) da to‘g‘ri → cheksiz ko‘p yechim.") },
        { t: "rules", items: [
          T("You get \\(x = \\) a number → **exactly one** solution (even if that number is 0).", "Получилось \\(x = \\) число → **ровно одно** решение (даже если это число 0).", "\\(x = \\) son chiqdi → **aniq bitta** yechim (hatto u son 0 bo‘lsa ham)."),
          T("\\(x\\) cancels and the statement is false → **no** solution.", "\\(x\\) сократилась, равенство ложно → решений **нет**.", "\\(x\\) qisqardi va tenglik noto‘g‘ri → yechim **yo‘q**."),
          T("\\(x\\) cancels and the statement is true → **infinitely many** solutions.", "\\(x\\) сократилась, равенство верно → **бесконечно много** решений.", "\\(x\\) qisqardi va tenglik to‘g‘ri → **cheksiz ko‘p** yechim."),
        ] },
      ] },
      { h: T("Parallel lines and identical lines", "Параллельные и совпадающие прямые", "Parallel va ustma-ust chiziqlar"), blocks: [
        { t: "text", body: T(
          "Graph \\(y = \\) left side and \\(y = \\) right side. If the \\(x\\)-coefficients are equal, both lines have the **same slope**. Different constants → the lines are **parallel**, never meet → no solution. Same constants → it is **one line** drawn twice, every point is shared → infinitely many solutions.",
          "Постройте \\(y = \\) левая часть и \\(y = \\) правая часть. Если коэффициенты при \\(x\\) равны, у прямых **одинаковый наклон**. Разные свободные члены → прямые **параллельны** и не встречаются → решений нет. Одинаковые → это **одна прямая**, нарисованная дважды, все точки общие → бесконечно много решений.",
          "\\(y = \\) chap tomon va \\(y = \\) o‘ng tomonni chizing. \\(x\\) koeffitsiyentlari teng bo‘lsa, chiziqlarning **qiyaligi bir xil**. Ozod hadlar har xil → chiziqlar **parallel**, hech qachon uchrashmaydi → yechim yo‘q. Ozod hadlar bir xil → bu ikki marta chizilgan **bitta chiziq**, barcha nuqtalar umumiy → cheksiz ko‘p yechim.") },
        { t: "worked", prob: T("How many solutions does \\(4x - 3(x - 2) = x + 5\\) have?", "Сколько решений у уравнения \\(4x - 3(x - 2) = x + 5\\)?", "\\(4x - 3(x - 2) = x + 5\\) tenglama nechta yechimga ega?"), bounds: [-6, 6, -4, 12],
          steps: [
            { tex: "4x - 3x + 6 = x + 5", say: T("Distribute: \\(-3(x - 2) = -3x + 6\\). Graph both sides.", "Раскрываем: \\(-3(x - 2) = -3x + 6\\). Строим обе части.", "Ochamiz: \\(-3(x - 2) = -3x + 6\\). Ikkala tomonni chizamiz."), graph: [{ latex: "y=4x-3(x-2)", c: "g" }, { latex: "y=x+5", c: "b" }] },
            { tex: "x + 6 = x + 5", say: T("Simplify the left side. Both sides have slope 1 — the lines are parallel.", "Упрощаем левую часть. У обеих частей наклон 1 — прямые параллельны.", "Chap tomonni soddalashtiramiz. Ikkala tomonning qiyaligi 1 — chiziqlar parallel.") },
            { tex: "6 = 5", say: T("Subtract \\(x\\) from both sides. The \\(x\\)-terms vanish and the statement is false.", "Вычитаем \\(x\\) из обеих частей. Слагаемые с \\(x\\) исчезают, равенство ложно.", "Ikkala tomondan \\(x\\) ni ayiramiz. \\(x\\) li hadlar yo‘qoladi va tenglik noto‘g‘ri.") },
          ],
          verify: T("No solution: the green and blue lines never meet. Try any number, say \\(x = 0\\): \\(6 \\neq 5\\).", "Решений нет: зелёная и синяя прямые не встречаются. Подставьте любое число, например \\(x = 0\\): \\(6 \\neq 5\\).", "Yechim yo‘q: yashil va ko‘k chiziqlar uchrashmaydi. Istalgan sonni qo‘ying, masalan \\(x = 0\\): \\(6 \\neq 5\\).") },
        { t: "desmos", exprs: [{ latex: "y=5(x-1)+2", c: "g" }, { latex: "y=5x-3", c: "o" }], bounds: [-4, 4, -12, 10],
          insight: T("Only one line is visible because the two graphs lie exactly on top of each other: \\(5(x - 1) + 2 = 5x - 3\\) for every \\(x\\).", "Видна только одна прямая, потому что графики точно совпадают: \\(5(x - 1) + 2 = 5x - 3\\) при любом \\(x\\).", "Faqat bitta chiziq ko‘rinadi, chunki grafiklar aynan ustma-ust tushadi: har qanday \\(x\\) uchun \\(5(x - 1) + 2 = 5x - 3\\).") },
        { t: "try", id: "a1-l3-t1", q: T("How many solutions does \\(5(x - 1) + 2 = 5x - 3\\) have?", "Сколько решений у уравнения \\(5(x - 1) + 2 = 5x - 3\\)?", "\\(5(x - 1) + 2 = 5x - 3\\) tenglama nechta yechimga ega?"),
          choices: [T("Zero", "Ноль", "Nol"), T("Exactly one", "Ровно одно", "Aynan bitta"), T("Exactly two", "Ровно два", "Aynan ikkita"), T("Infinitely many", "Бесконечно много", "Cheksiz ko‘p")], answer: 3,
          why: T("The left side is \\(5x - 5 + 2 = 5x - 3\\), exactly the right side. Subtracting \\(5x\\) gives \\(-3 = -3\\), always true → infinitely many solutions.", "Левая часть равна \\(5x - 5 + 2 = 5x - 3\\) — в точности правой. Вычитая \\(5x\\), получаем \\(-3 = -3\\), это верно всегда → бесконечно много решений.", "Chap tomon \\(5x - 5 + 2 = 5x - 3\\) — aynan o‘ng tomon. \\(5x\\) ni ayirsak, \\(-3 = -3\\), bu doim to‘g‘ri → cheksiz ko‘p yechim.") },
      ] },
      { h: T("Finding the missing constant", "Находим неизвестный параметр", "Noma’lum o‘zgarmasni topamiz"), blocks: [
        { t: "worked", prob: T("In \\(3(x + 2) = 3x + k\\), \\(k\\) is a constant. For which \\(k\\) are there infinitely many solutions, and for which is there none?", "В уравнении \\(3(x + 2) = 3x + k\\) число \\(k\\) — константа. При каком \\(k\\) решений бесконечно много, а при каких их нет?", "\\(3(x + 2) = 3x + k\\) tenglamada \\(k\\) — o‘zgarmas. \\(k\\) ning qaysi qiymatida cheksiz ko‘p yechim bor, qaysilarida esa yechim yo‘q?"), bounds: [-5, 4, -6, 12],
          steps: [
            { tex: "3x + 6 = 3x + k", say: T("Distribute. Both sides now have slope 3, whatever \\(k\\) is.", "Раскрываем скобки. Теперь у обеих частей наклон 3 при любом \\(k\\).", "Qavsni ochamiz. Endi \\(k\\) qanday bo‘lmasin, ikkala tomonning qiyaligi 3."), graph: [{ latex: "y=3(x+2)", c: "g" }] },
            { tex: "6 = k", say: T("Subtract \\(3x\\). The \\(x\\)-terms always cancel, so everything depends on the constants.", "Вычитаем \\(3x\\). Слагаемые с \\(x\\) всегда сокращаются, всё зависит от свободных членов.", "\\(3x\\) ni ayiramiz. \\(x\\) li hadlar doim qisqaradi, hammasi ozod hadlarga bog‘liq.") },
            { tex: "k = 6 \\;\\Rightarrow\\; \\text{infinitely many}", say: T("If \\(k = 6\\), the statement \\(6 = 6\\) is true: the right side is the same line.", "При \\(k = 6\\) равенство \\(6 = 6\\) верно: правая часть — та же прямая.", "\\(k = 6\\) bo‘lsa, \\(6 = 6\\) tenglik to‘g‘ri: o‘ng tomon — o‘sha chiziq."), graph: [{ latex: "y=3x+6", c: "b" }] },
            { tex: "k \\neq 6,\\ \\text{e.g. } k = 2 \\;\\Rightarrow\\; \\text{no solution}", say: T("Any other \\(k\\) gives a false statement like \\(6 = 2\\): a parallel line.", "Любое другое \\(k\\) даёт ложное равенство вроде \\(6 = 2\\): параллельная прямая.", "Boshqa har qanday \\(k\\) \\(6 = 2\\) kabi noto‘g‘ri tenglik beradi: parallel chiziq."), graph: [{ latex: "y=3x+2", c: "o" }] },
          ],
          verify: T("Answer: \\(k = 6\\) → infinitely many solutions; every \\(k \\neq 6\\) → no solution. There is no \\(k\\) that gives exactly one.", "Ответ: \\(k = 6\\) → бесконечно много решений; любое \\(k \\neq 6\\) → решений нет. Ровно одного решения не бывает ни при каком \\(k\\).", "Javob: \\(k = 6\\) → cheksiz ko‘p yechim; har qanday \\(k \\neq 6\\) → yechim yo‘q. Aniq bitta yechim beradigan \\(k\\) yo‘q.") },
        { t: "tip", body: T("Simplify both sides to the form \\(ax + b = cx + d\\). Then: \\(a \\neq c\\) → one solution; \\(a = c\\) and \\(b \\neq d\\) → no solution; \\(a = c\\) and \\(b = d\\) → infinitely many. For \"no solution\" questions, make the \\(x\\)-coefficients equal and the constants different.", "Упростите обе части до вида \\(ax + b = cx + d\\). Тогда: \\(a \\neq c\\) → одно решение; \\(a = c\\) и \\(b \\neq d\\) → решений нет; \\(a = c\\) и \\(b = d\\) → бесконечно много. В вопросах «нет решений» приравняйте коэффициенты при \\(x\\), а свободные члены сделайте разными.", "Ikkala tomonni \\(ax + b = cx + d\\) ko‘rinishiga keltiring. Unda: \\(a \\neq c\\) → bitta yechim; \\(a = c\\) va \\(b \\neq d\\) → yechim yo‘q; \\(a = c\\) va \\(b = d\\) → cheksiz ko‘p. «Yechim yo‘q» savollarida \\(x\\) koeffitsiyentlarini tenglang, ozod hadlarni esa har xil qiling.") },
        { t: "traps", items: [
          { wrong: T("Getting \\(0 = 0\\) and answering \\(x = 0\\).", "Получить \\(0 = 0\\) и ответить \\(x = 0\\).", "\\(0 = 0\\) ni olib, \\(x = 0\\) deb javob berish."), right: T("\\(0 = 0\\) means every \\(x\\) works: infinitely many solutions.", "\\(0 = 0\\) означает, что подходит любое \\(x\\): бесконечно много решений.", "\\(0 = 0\\) har qanday \\(x\\) mos kelishini bildiradi: cheksiz ko‘p yechim.") },
          { wrong: T("Getting \\(x = 0\\) and answering \"no solution\".", "Получить \\(x = 0\\) и ответить «решений нет».", "\\(x = 0\\) ni olib, «yechim yo‘q» deb javob berish."), right: T("\\(x = 0\\) is a perfectly good single solution.", "\\(x = 0\\) — обычное единственное решение.", "\\(x = 0\\) — oddiy yagona yechim.") },
          { wrong: T("Matching only the \\(x\\)-coefficients when the question asks for infinitely many solutions.", "Подбирать только коэффициенты при \\(x\\), когда нужно бесконечно много решений.", "Cheksiz ko‘p yechim so‘ralganda faqat \\(x\\) koeffitsiyentlarini moslash."), right: T("For infinitely many, the constants must match too.", "Для бесконечного числа решений свободные члены тоже должны совпасть.", "Cheksiz ko‘p yechim uchun ozod hadlar ham mos bo‘lishi kerak.") },
        ] },
        { t: "try", id: "a1-l3-t2", q: T("In the equation \\(4(2x - 1) = ax + 9\\), \\(a\\) is a constant. If the equation has no solution, what is the value of \\(a\\)?", "В уравнении \\(4(2x - 1) = ax + 9\\) число \\(a\\) — константа. Если уравнение не имеет решений, чему равно \\(a\\)?", "\\(4(2x - 1) = ax + 9\\) tenglamada \\(a\\) — o‘zgarmas. Tenglama yechimga ega bo‘lmasa, \\(a\\) nimaga teng?"), answer: "8",
          hint: T("Distribute the left side and compare the \\(x\\)-coefficients.", "Раскройте скобки слева и сравните коэффициенты при \\(x\\).", "Chap tomondagi qavsni oching va \\(x\\) koeffitsiyentlarini solishtiring."),
          why: T("The left side is \\(8x - 4\\). With \\(a = 8\\): \\(8x - 4 = 8x + 9\\) gives \\(-4 = 9\\), false → no solution. Any other \\(a\\) gives exactly one solution.", "Левая часть равна \\(8x - 4\\). При \\(a = 8\\): \\(8x - 4 = 8x + 9\\) даёт \\(-4 = 9\\) — ложно → решений нет. Любое другое \\(a\\) даёт ровно одно решение.", "Chap tomon \\(8x - 4\\). \\(a = 8\\) da: \\(8x - 4 = 8x + 9\\) dan \\(-4 = 9\\) — noto‘g‘ri → yechim yo‘q. Boshqa har qanday \\(a\\) aniq bitta yechim beradi.") },
        { t: "try", id: "a1-l3-t3", q: T("The equation \\(6x - 2(x + c) = 4x + 10\\) has infinitely many solutions, where \\(c\\) is a constant. What is \\(c\\)?", "Уравнение \\(6x - 2(x + c) = 4x + 10\\), где \\(c\\) — константа, имеет бесконечно много решений. Чему равно \\(c\\)?", "\\(c\\) o‘zgarmas bo‘lgan \\(6x - 2(x + c) = 4x + 10\\) tenglama cheksiz ko‘p yechimga ega. \\(c\\) nimaga teng?"),
          choices: ["\\(-10\\)", "\\(-5\\)", "\\(5\\)", "\\(10\\)"], answer: 1,
          why: T("The left side is \\(6x - 2x - 2c = 4x - 2c\\). The \\(x\\)-terms already match, so the constants must too: \\(-2c = 10\\), \\(c = -5\\).", "Левая часть: \\(6x - 2x - 2c = 4x - 2c\\). Слагаемые с \\(x\\) уже совпадают, значит и свободные члены должны: \\(-2c = 10\\), \\(c = -5\\).", "Chap tomon: \\(6x - 2x - 2c = 4x - 2c\\). \\(x\\) li hadlar allaqachon mos, demak ozod hadlar ham mos bo‘lishi kerak: \\(-2c = 10\\), \\(c = -5\\).") },
      ] },
    ],
    summary: [
      T("If \\(x\\) cancels and the result is false (like \\(0 = 5\\)), there is no solution.", "Если \\(x\\) сократилась и получилось ложное равенство (вроде \\(0 = 5\\)), решений нет.", "\\(x\\) qisqarib, noto‘g‘ri tenglik (\\(0 = 5\\) kabi) chiqsa, yechim yo‘q."),
      T("If \\(x\\) cancels and the result is true (like \\(0 = 0\\)), there are infinitely many solutions.", "Если \\(x\\) сократилась и получилось верное равенство (вроде \\(0 = 0\\)), решений бесконечно много.", "\\(x\\) qisqarib, to‘g‘ri tenglik (\\(0 = 0\\) kabi) chiqsa, yechim cheksiz ko‘p."),
      T("Same \\(x\\)-coefficient: different constants → parallel lines; same constants → one line.", "Одинаковые коэффициенты при \\(x\\): разные свободные члены → параллельные прямые; одинаковые → одна прямая.", "\\(x\\) koeffitsiyenti bir xil: ozod hadlar har xil → parallel chiziqlar; bir xil → bitta chiziq."),
    ],
  },
  {
    id: "a1-l4", skill: "a1",
    goals: [
      T("Translate a word problem into a linear equation", "Переводить текстовую задачу в линейное уравнение", "Matnli masalani chiziqli tenglamaga o‘girish"),
      T("Find an expression like \\(2x + 1\\) directly, without finding \\(x\\) first", "Находить выражение вроде \\(2x + 1\\) сразу, не находя сначала \\(x\\)", "\\(2x + 1\\) kabi ifodani avval \\(x\\) ni topmasdan, to‘g‘ridan-to‘g‘ri topish"),
      T("Use answer choices and units to check your work", "Проверять решение с помощью вариантов ответа и единиц измерения", "Ishingizni javob variantlari va o‘lchov birliklari yordamida tekshirish"),
    ],
    sections: [
      { h: T("From words to an equation", "От слов к уравнению", "So‘zlardan tenglamaga"), blocks: [
        { t: "rules", h: T("A small dictionary", "Маленький словарь", "Kichik lug‘at"), items: [
          T("\"is\", \"equals\", \"the result is\" → \\(=\\)", "«равно», «составляет», «получится» → \\(=\\)", "«teng», «bo‘ladi», «natija» → \\(=\\)"),
          T("\"twice\", \"three times\" → \\(2n\\), \\(3n\\); \"per\", \"each\" → multiply by a rate", "«вдвое», «в три раза» → \\(2n\\), \\(3n\\); «за каждый», «в час» → умножить на ставку", "«ikki baravar», «uch marta» → \\(2n\\), \\(3n\\); «har biri uchun», «soatiga» → stavkaga ko‘paytirish"),
          T("\"5 more than \\(n\\)\" → \\(n + 5\\); \"5 less than \\(n\\)\" → \\(n - 5\\) (**not** \\(5 - n\\))", "«на 5 больше \\(n\\)» → \\(n + 5\\); «на 5 меньше \\(n\\)» → \\(n - 5\\) (**не** \\(5 - n\\))", "«\\(n\\) dan 5 ta ko‘p» → \\(n + 5\\); «\\(n\\) dan 5 ta kam» → \\(n - 5\\) (\\(5 - n\\) **emas**)"),
          T("A fixed fee plus a rate → \\(\\text{fee} + \\text{rate} \\times \\text{quantity}\\)", "Фиксированный платёж плюс ставка → \\(\\text{платёж} + \\text{ставка} \\times \\text{количество}\\)", "Belgilangan to‘lov va stavka → \\(\\text{to‘lov} + \\text{stavka} \\times \\text{miqdor}\\)"),
        ] },
        { t: "worked", prob: T("A bike rental costs a $6 fee plus $2.50 per hour. Mia paid $23.50 in total. For how many hours did she rent the bike?", "Прокат велосипеда стоит $6 плюс $2,50 за каждый час. Мия заплатила всего $23,50. На сколько часов она брала велосипед?", "Velosiped ijarasi $6 to‘lov va har soat uchun $2,50 turadi. Mia jami $23,50 to‘ladi. U velosipedni necha soatga olgan?"), bounds: [-1, 10, -3, 30],
          steps: [
            { tex: "6 + 2.5h = 23.5", say: T("Let \\(h\\) = hours. Fee plus rate times hours equals the total.", "Пусть \\(h\\) — число часов. Платёж плюс ставка, умноженная на часы, равно итогу.", "\\(h\\) — soatlar soni bo‘lsin. To‘lov va stavka karra soatlar jami summaga teng."), graph: [{ latex: "y=6+2.5x", c: "g" }, { latex: "y=23.5", c: "b" }] },
            { tex: "2.5h = 17.5", say: T("Subtract the fixed fee from both sides.", "Вычитаем фиксированный платёж из обеих частей.", "Ikkala tomondan belgilangan to‘lovni ayiramiz.") },
            { tex: "h = \\frac{17.5}{2.5} = 7", say: T("Divide by the hourly rate.", "Делим на почасовую ставку.", "Soatlik stavkaga bo‘lamiz."), graph: [{ latex: "(7,23.5)", c: "p" }] },
          ],
          verify: T("Check: \\(6 + 2.5 \\cdot 7 = 6 + 17.5 = 23.5\\) ✓. She rented the bike for **7 hours**.", "Проверка: \\(6 + 2.5 \\cdot 7 = 6 + 17.5 = 23.5\\) ✓. Она брала велосипед на **7 часов**.", "Tekshiruv: \\(6 + 2.5 \\cdot 7 = 6 + 17.5 = 23.5\\) ✓. U velosipedni **7 soatga** olgan.") },
        { t: "try", id: "a1-l4-t1", q: T("\"Seven less than three times a number \\(n\\) is 20.\" Which equation says this?", "«Если из утроенного числа \\(n\\) вычесть семь, получится 20». Какое уравнение это выражает?", "«\\(n\\) sonining uch baravaridan yetti kam 20 ga teng». Qaysi tenglama buni ifodalaydi?"),
          choices: ["\\(7 - 3n = 20\\)", "\\(3n - 7 = 20\\)", "\\(3(n - 7) = 20\\)", "\\(3n + 7 = 20\\)"], answer: 1,
          hint: T("\"7 less than something\" means something minus 7.", "«На 7 меньше чего-то» — это «что-то минус 7».", "«Nimadandir 7 ta kam» — bu «o‘sha narsa minus 7»."),
          why: T("Three times the number is \\(3n\\); seven less than that is \\(3n - 7\\). So \\(3n - 7 = 20\\), which gives \\(n = 9\\).", "Утроенное число — \\(3n\\); на семь меньше — \\(3n - 7\\). Значит \\(3n - 7 = 20\\), откуда \\(n = 9\\).", "Sonning uch baravari — \\(3n\\); undan yetti kam — \\(3n - 7\\). Demak \\(3n - 7 = 20\\), bundan \\(n = 9\\).") },
      ] },
      { h: T("Solve for what is asked", "Находите то, что спрашивают", "So‘ralganini toping"), blocks: [
        { t: "text", body: T(
          "SAT questions often ask for an **expression**, such as \\(2x + 1\\), instead of \\(x\\). Before solving, compare the expression with the equation. If one is a multiple of the other, you can get the answer in one step.\n\nExample: if \\(6x + 3 = 27\\), what is \\(2x + 1\\)? Notice \\(6x + 3 = 3(2x + 1)\\). So \\(3(2x + 1) = 27\\) and \\(2x + 1 = 9\\). (Check: \\(x = 4\\), and \\(2 \\cdot 4 + 1 = 9\\) ✓.)",
          "На SAT часто спрашивают не \\(x\\), а **выражение**, например \\(2x + 1\\). Прежде чем решать, сравните выражение с уравнением. Если одно кратно другому, ответ получается за один шаг.\n\nПример: если \\(6x + 3 = 27\\), чему равно \\(2x + 1\\)? Заметим, что \\(6x + 3 = 3(2x + 1)\\). Значит \\(3(2x + 1) = 27\\) и \\(2x + 1 = 9\\). (Проверка: \\(x = 4\\), и \\(2 \\cdot 4 + 1 = 9\\) ✓.)",
          "SATda ko‘pincha \\(x\\) emas, balki \\(2x + 1\\) kabi **ifoda** so‘raladi. Yechishdan oldin ifodani tenglama bilan solishtiring. Agar biri ikkinchisiga karrali bo‘lsa, javobni bir qadamda olasiz.\n\nMisol: agar \\(6x + 3 = 27\\) bo‘lsa, \\(2x + 1\\) nimaga teng? E’tibor bering: \\(6x + 3 = 3(2x + 1)\\). Demak \\(3(2x + 1) = 27\\) va \\(2x + 1 = 9\\). (Tekshiruv: \\(x = 4\\) va \\(2 \\cdot 4 + 1 = 9\\) ✓.)") },
        { t: "worked", prob: T("If \\(4x - 10 = 18\\), what is the value of \\(2x - 5\\)?", "Если \\(4x - 10 = 18\\), чему равно \\(2x - 5\\)?", "Agar \\(4x - 10 = 18\\) bo‘lsa, \\(2x - 5\\) ning qiymati nechaga teng?"),
          steps: [
            { tex: "4x - 10 = 2(2x - 5)", say: T("Spot the link: the left side is exactly twice the expression we want.", "Замечаем связь: левая часть ровно в два раза больше нужного выражения.", "Bog‘liqlikni ko‘ramiz: chap tomon aynan kerakli ifodaning ikki baravari.") },
            { tex: "2(2x - 5) = 18", say: T("Rewrite the equation using the expression.", "Переписываем уравнение через это выражение.", "Tenglamani shu ifoda orqali qayta yozamiz.") },
            { tex: "2x - 5 = 9", say: T("Divide both sides by 2. Done — no need to find \\(x\\).", "Делим обе части на 2. Готово — \\(x\\) искать не нужно.", "Ikkala tomonni 2 ga bo‘lamiz. Tayyor — \\(x\\) ni topish shart emas.") },
          ],
          verify: T("Check the long way: \\(4x = 28\\), \\(x = 7\\), and \\(2(7) - 5 = 9\\) ✓.", "Проверка долгим путём: \\(4x = 28\\), \\(x = 7\\), и \\(2(7) - 5 = 9\\) ✓.", "Uzun yo‘l bilan tekshiruv: \\(4x = 28\\), \\(x = 7\\) va \\(2(7) - 5 = 9\\) ✓.") },
        { t: "try", id: "a1-l4-t2", q: T("If \\(10x + 15 = 55\\), what is the value of \\(2x + 3\\)?", "Если \\(10x + 15 = 55\\), чему равно \\(2x + 3\\)?", "Agar \\(10x + 15 = 55\\) bo‘lsa, \\(2x + 3\\) ning qiymati nechaga teng?"), answer: "11",
          hint: T("\\(10x + 15 = 5(2x + 3)\\).", "\\(10x + 15 = 5(2x + 3)\\).", "\\(10x + 15 = 5(2x + 3)\\)."),
          why: T("\\(5(2x + 3) = 55\\), so \\(2x + 3 = 11\\). Check: \\(x = 4\\), \\(2 \\cdot 4 + 3 = 11\\) ✓. Answering 4 means you found \\(x\\), not what was asked.", "\\(5(2x + 3) = 55\\), значит \\(2x + 3 = 11\\). Проверка: \\(x = 4\\), \\(2 \\cdot 4 + 3 = 11\\) ✓. Ответ 4 — это \\(x\\), а не то, что спрашивали.", "\\(5(2x + 3) = 55\\), demak \\(2x + 3 = 11\\). Tekshiruv: \\(x = 4\\), \\(2 \\cdot 4 + 3 = 11\\) ✓. 4 deb javob berish — \\(x\\) ni topish, so‘ralganini emas.") },
      ] },
      { h: T("Answer choices and units", "Варианты ответа и единицы", "Javob variantlari va birliklar"), blocks: [
        { t: "text", body: T(
          "**Backsolving.** When the choices are numbers, you can test them in the equation instead of solving. Start with a middle value. For \\(\\frac{x + 6}{4} = x - 3\\) with choices 2, 4, 6, 8: try 6 → \\(\\frac{12}{4} = 3\\) and \\(6 - 3 = 3\\) ✓. Done.\n\n**Units.** Before writing the equation, put every quantity in the **same unit**: minutes with minutes, liters with liters, dollars with dollars. A rate in milliliters per minute and an amount in liters must be converted first.",
          "**Подстановка вариантов.** Если варианты ответа — числа, можно не решать, а проверять их в уравнении. Начните со среднего значения. Для \\(\\frac{x + 6}{4} = x - 3\\) с вариантами 2, 4, 6, 8: пробуем 6 → \\(\\frac{12}{4} = 3\\) и \\(6 - 3 = 3\\) ✓. Готово.\n\n**Единицы.** Прежде чем составлять уравнение, переведите все величины в **одни единицы**: минуты с минутами, литры с литрами, доллары с долларами. Скорость в миллилитрах в минуту и объём в литрах сначала нужно привести к одному виду.",
          "**Variantlarni qo‘yib ko‘rish.** Javob variantlari son bo‘lsa, yechish o‘rniga ularni tenglamada sinab ko‘rish mumkin. O‘rtadagi qiymatdan boshlang. Variantlari 2, 4, 6, 8 bo‘lgan \\(\\frac{x + 6}{4} = x - 3\\) uchun: 6 ni sinaymiz → \\(\\frac{12}{4} = 3\\) va \\(6 - 3 = 3\\) ✓. Tayyor.\n\n**Birliklar.** Tenglama tuzishdan oldin barcha miqdorlarni **bir xil birlikka** keltiring: daqiqani daqiqa bilan, litrni litr bilan, dollarni dollar bilan. Daqiqasiga millilitrdagi tezlik va litrdagi hajmni avval bir xil ko‘rinishga keltirish kerak.") },
        { t: "tip", body: T("Before you bubble an answer, reread the last line of the question. Ask: does it want \\(x\\), an expression, or a real-world quantity (hours, dollars, liters)? Many wrong choices are correct values of the wrong thing.", "Прежде чем отметить ответ, перечитайте последнюю строку вопроса. Что нужно: \\(x\\), выражение или реальная величина (часы, доллары, литры)? Многие неверные варианты — это правильные значения не того, что спрашивают.", "Javobni belgilashdan oldin savolning oxirgi qatorini qayta o‘qing. Nima kerak: \\(x\\), ifoda yoki real miqdor (soat, dollar, litr)? Ko‘p noto‘g‘ri variantlar — so‘ralmagan narsaning to‘g‘ri qiymatlari.") },
        { t: "traps", items: [
          { wrong: T("Writing \"5 less than \\(n\\)\" as \\(5 - n\\).", "Записывать «на 5 меньше \\(n\\)» как \\(5 - n\\).", "«\\(n\\) dan 5 ta kam» ni \\(5 - n\\) deb yozish."), right: T("Start from \\(n\\) and take 5 away: \\(n - 5\\).", "Начните с \\(n\\) и отнимите 5: \\(n - 5\\).", "\\(n\\) dan boshlab, 5 ni ayiring: \\(n - 5\\).") },
          { wrong: T("Forgetting the fixed fee or the starting amount.", "Забывать фиксированный платёж или начальное количество.", "Belgilangan to‘lov yoki boshlang‘ich miqdorni unutish."), right: T("Write the equation as start + change = total, then check each part is there.", "Записывайте уравнение как «начало + изменение = итог» и проверяйте, что все части на месте.", "Tenglamani «boshlang‘ich + o‘zgarish = jami» ko‘rinishida yozing va har bir qism borligini tekshiring.") },
          { wrong: T("Mixing milliliters with liters or minutes with hours.", "Смешивать миллилитры с литрами или минуты с часами.", "Millilitrni litr bilan yoki daqiqani soat bilan aralashtirish."), right: T("Convert everything to one unit before writing the equation.", "Переведите всё в одни единицы до составления уравнения.", "Tenglama tuzishdan oldin hammasini bitta birlikka o‘tkazing.") },
        ] },
        { t: "try", id: "a1-l4-t3", q: T("A tank contains 12 liters of water. Water is added at 400 milliliters per minute. After how many minutes will the tank contain 20 liters?", "В баке 12 литров воды. Воду доливают со скоростью 400 миллилитров в минуту. Через сколько минут в баке будет 20 литров?", "Bakda 12 litr suv bor. Suv daqiqasiga 400 millilitr tezlikda quyiladi. Necha daqiqadan keyin bakda 20 litr suv bo‘ladi?"),
          choices: ["\\(2\\)", "\\(20\\)", "\\(32\\)", "\\(50\\)"], answer: 1,
          hint: T("400 mL = 0.4 L. Start + rate × time = total.", "400 мл = 0,4 л. Начало + скорость × время = итог.", "400 ml = 0,4 l. Boshlang‘ich + tezlik × vaqt = jami."),
          why: T("\\(12 + 0.4m = 20\\), so \\(0.4m = 8\\) and \\(m = 20\\) minutes. Choice 50 forgets the 12 liters already in the tank (\\(20 \\div 0.4\\)).", "\\(12 + 0.4m = 20\\), значит \\(0.4m = 8\\) и \\(m = 20\\) минут. Вариант 50 не учитывает 12 литров, уже налитых в бак (\\(20 \\div 0.4\\)).", "\\(12 + 0.4m = 20\\), demak \\(0.4m = 8\\) va \\(m = 20\\) daqiqa. 50 varianti bakdagi mavjud 12 litrni hisobga olmaydi (\\(20 \\div 0.4\\)).") },
      ] },
    ],
    summary: [
      T("Translate carefully: \"less than\" reverses the order, and a fixed fee is added once.", "Переводите внимательно: «меньше на» меняет порядок, а фиксированный платёж прибавляется один раз.", "Diqqat bilan o‘giring: «...dan kam» tartibni o‘zgartiradi, belgilangan to‘lov esa bir marta qo‘shiladi."),
      T("When asked for an expression, look for a multiple of it in the equation.", "Если спрашивают выражение, ищите в уравнении кратное ему.", "Ifoda so‘ralsa, tenglamada unga karrali ifodani qidiring."),
      T("Test answer choices and keep units consistent.", "Проверяйте варианты ответа подстановкой и следите за единицами.", "Javob variantlarini sinab ko‘ring va birliklar bir xil bo‘lishiga e’tibor bering."),
    ],
  },
];
