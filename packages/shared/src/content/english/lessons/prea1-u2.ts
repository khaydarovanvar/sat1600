/* English Academy · unit prea1-u2 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "prea1-numbers", level: "prea1", unit: "prea1-u2", title: "Numbers 0–20", mins: 15,
    skills: ["vocabulary", "listening", "pronunciation"],
    goal: {
      en: "You will be able to count from 0 to 20, write these numbers as words and say them clearly.",
      ru: "Вы сможете считать от 0 до 20, писать эти числа словами и чётко их произносить.",
      uz: "Siz 0 dan 20 gacha sanay olasiz, bu sonlarni so‘z bilan yoza olasiz va ularni aniq talaffuz qila olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Numbers 0–12: learn them by heart", ru: "Числа от 0 до 12: учим наизусть", uz: "0 dan 12 gacha sonlar: yod olamiz" },
        body: {
          en: "The numbers from 0 to 12 are short words. They have no pattern, so learn them by heart. Say them every day: when you walk up the stairs, when you count apples, when you wait for the bus.",
          ru: "Числа от 0 до 12 — это короткие отдельные слова. Никакого правила у них нет, поэтому их нужно просто выучить наизусть. Повторяйте их каждый день: считайте ступеньки на лестнице, яблоки в пакете, минуты на остановке. Чем чаще вы говорите числа вслух, тем быстрее они запоминаются.",
          uz: "0 dan 12 gacha sonlar — qisqa, alohida so‘zlar. Ularda hech qanday qoida yo‘q, shuning uchun ularni shunchaki yod olish kerak. Har kuni takrorlang: zinapoyalarni, xaltadagi olmalarni, bekatdagi daqiqalarni sanang. Sonlarni qancha ko‘p ovoz chiqarib aytsangiz, shuncha tez eslab qolasiz.",
        },
        rules: [
          { en: "0 zero · 1 one · 2 two · 3 three · 4 four · 5 five · 6 six", ru: "0 zero (ноль) · 1 one (один) · 2 two (два) · 3 three (три) · 4 four (четыре) · 5 five (пять) · 6 six (шесть)", uz: "0 zero (nol) · 1 one (bir) · 2 two (ikki) · 3 three (uch) · 4 four (to‘rt) · 5 five (besh) · 6 six (olti)" },
          { en: "7 seven · 8 eight · 9 nine · 10 ten · 11 eleven · 12 twelve", ru: "7 seven (семь) · 8 eight (восемь) · 9 nine (девять) · 10 ten (десять) · 11 eleven (одиннадцать) · 12 twelve (двенадцать)", uz: "7 seven (yetti) · 8 eight (sakkiz) · 9 nine (to‘qqiz) · 10 ten (o‘n) · 11 eleven (o‘n bir) · 12 twelve (o‘n ikki)" },
          { en: "Spelling is not like the sound: one sounds like “wan”, two like “too”, eight like “ate” (the letters g and h are silent).", ru: "Пишутся эти слова не так, как слышатся: one звучит как «уан», two — как «ту» (буква w не читается), eight — как «эйт» (буквы g и h не читаются).", uz: "Bu so‘zlar eshitilganidek yozilmaydi: one «uan» deb, two «tu» deb (w harfi o‘qilmaydi), eight «eyt» deb o‘qiladi (g va h harflari o‘qilmaydi)." },
          { en: "Three starts with th: put your tongue between your teeth. Not “sree” or “tree”.", ru: "Three начинается с th: кончик языка между зубами. Не «сри» и не «три» — tree значит «дерево»!", uz: "Three th bilan boshlanadi: til uchini tishlar orasiga qo‘ying. «sri» ham, «tri» ham emas — tree «daraxt» degani!" },
        ],
        pattern: "0 zero · 1 one · 2 two · 3 three … 12 twelve",
      },
      {
        t: "explain",
        head: { en: "13–19: the -teen numbers, and 20", ru: "13–19: числа на -teen, и 20", uz: "13–19: -teen bilan tugaydigan sonlar va 20" },
        body: {
          en: "From 13 to 19, take a small number and add -teen. -teen means “+ 10”: six + teen = sixteen (16). Some words change a little: three → thirteen, five → fifteen, eight → eighteen. After nineteen comes twenty (20).",
          ru: "С 13 до 19 всё просто: берём маленькое число и добавляем -teen. -teen означает «+10»: six + teen = sixteen (6 + 10 = 16). Это похоже на русское «-надцать»: шест-надцать. Несколько слов немного меняются: three → thirteen, five → fifteen, eight → eighteen. После nineteen (19) идёт twenty (20).",
          uz: "13 dan 19 gacha hammasi oson: kichik sonni olamiz va -teen qo‘shamiz. -teen «+10» degani: six + teen = sixteen (6 + 10 = 16). Bu o‘zbek tilidagi «o‘n olti» ga o‘xshaydi, faqat «o‘n» oxirida keladi. Ba’zi so‘zlar biroz o‘zgaradi: three → thirteen, five → fifteen, eight → eighteen. nineteen (19) dan keyin twenty (20) keladi.",
        },
        rules: [
          { en: "-teen = 10 +: four + teen = fourteen (14), seven + teen = seventeen (17), nine + teen = nineteen (19).", ru: "-teen = «+10»: four + teen = fourteen (14), seven + teen = seventeen (17), nine + teen = nineteen (19).", uz: "-teen = «+10»: four + teen = fourteen (14), seven + teen = seventeen (17), nine + teen = nineteen (19)." },
          { en: "Careful: three → THIRteen, five → FIFteen, eight → EIGHteen (only one t).", ru: "Внимание: three → thirteen (не threeteen), five → fifteen (не fiveteen), eight → eighteen (одна буква t, не eightteen).", uz: "Diqqat: three → thirteen (threeteen emas), five → fifteen (fiveteen emas), eight → eighteen (bitta t harfi, eightteen emas)." },
          { en: "11 eleven and 12 twelve are special: they do not end in -teen.", ru: "11 eleven и 12 twelve — особые слова: они НЕ оканчиваются на -teen.", uz: "11 eleven va 12 twelve — alohida so‘zlar: ular -teen bilan TUGAMAYDI." },
          { en: "Say -teen long and strong: fourTEEN, sixTEEN, nineTEEN.", ru: "Произносите -teen долго и с ударением: fourTEEN, sixTEEN, nineTEEN. Это поможет не путать их с 40, 60, 90 (в следующем уроке).", uz: "-teen ni cho‘zib va urg‘u bilan ayting: fourTEEN, sixTEEN, nineTEEN. Bu ularni 40, 60, 90 bilan adashtirmaslikka yordam beradi (keyingi darsda)." },
        ],
        pattern: "number + teen = 13–19 · four + teen = fourteen",
      },
      {
        t: "explain",
        head: { en: "Using numbers: How many?", ru: "Как использовать числа: How many?", uz: "Sonlarni ishlatish: How many?" },
        body: {
          en: "To ask about a number of things, say: How many…? The answer can be one word: Three. After 2, 3, 4 … the thing usually gets -s: one book, two books.",
          ru: "Чтобы спросить «сколько?» о предметах, людях, животных, говорят How many…? — например, How many apples? (Сколько яблок?). Ответить можно одним словом: Three. Важно: после чисел 2, 3, 4 и больше существительное обычно получает окончание -s: one book (одна книга), two books (две книги). В русском окончание тоже меняется: «книга — книги».",
          uz: "Narsalar, odamlar, hayvonlar haqida «nechta?» deb so‘rash uchun How many…? deyiladi — masalan, How many apples? (Nechta olma?). Bitta so‘z bilan javob berish mumkin: Three. Muhim: 2, 3, 4 va undan katta sonlardan keyin ot odatda -s qo‘shimchasini oladi: one book (bitta kitob), two books (ikkita kitob). O‘zbek tilida «ikkita kitob» deymiz, -lar qo‘shmaymiz, lekin ingliz tilida -s kerak!",
        },
        rules: [
          { en: "How many students? — Fifteen.", ru: "How many students? (Сколько учеников?) — Fifteen. (Пятнадцать.)", uz: "How many students? (Nechta o‘quvchi?) — Fifteen. (O‘n besh.)" },
          { en: "one cat → two cats, one pen → ten pens.", ru: "one cat → two cats, one pen → ten pens: после двух и больше добавляем -s.", uz: "one cat → two cats, one pen → ten pens: ikki va undan ko‘p bo‘lsa, -s qo‘shamiz." },
          { en: "Do not confuse two (2) with too and to: they sound the same but mean different things.", ru: "Не путайте two (2) с too («тоже») и to («к, в»): звучат одинаково, но значат разное.", uz: "two (2) ni too («ham») va to («-ga») bilan adashtirmang: ular bir xil eshitiladi, lekin ma’nosi boshqa." },
        ],
        pattern: "How many + things? — number (+ things)",
      },
      {
        t: "examples",
        items: [
          { en: "One, two, three, four, five!", hl: "One, two, three", tr: { ru: "Один, два, три, четыре, пять!", uz: "Bir, ikki, uch, to‘rt, besh!" } },
          { en: "I have two brothers.", hl: "two brothers", tr: { ru: "У меня два брата.", uz: "Mening ikkita akam bor." } },
          { en: "Ten minus ten is zero.", hl: "zero", tr: { ru: "Десять минус десять — ноль.", uz: "O‘ndan o‘nni ayirsak, nol bo‘ladi." } },
          { en: "A football team has eleven players.", hl: "eleven", tr: { ru: "В футбольной команде одиннадцать игроков.", uz: "Futbol jamoasida o‘n bitta o‘yinchi bor." } },
          {
            en: "Aziz is thirteen.", hl: "thirteen",
            tr: { ru: "Азизу тринадцать лет.", uz: "Aziz o‘n uch yoshda." },
            note: { en: "thirteen, not “threeteen”.", ru: "Пишется thirteen, а не threeteen.", uz: "thirteen deb yoziladi, threeteen emas." },
          },
          {
            en: "We have fourteen students in our class.", hl: "fourteen",
            tr: { ru: "В нашем классе четырнадцать учеников.", uz: "Sinfimizda o‘n to‘rtta o‘quvchi bor." },
            note: { en: "Say it with a strong end: fourTEEN.", ru: "Ударение в конце: fourTEEN.", uz: "Urg‘u oxirida: fourTEEN." },
          },
          { en: "Open your books at page seventeen.", hl: "seventeen", tr: { ru: "Откройте книги на странице семнадцать.", uz: "Kitoblaringizning o‘n yettinchi betini oching." } },
          { en: "My bus is number nineteen.", hl: "number nineteen", tr: { ru: "Мой автобус — номер девятнадцать.", uz: "Mening avtobusim — o‘n to‘qqizinchi raqamli." } },
          {
            en: "How many apples? — Three.", hl: "How many",
            tr: { ru: "Сколько яблок? — Три.", uz: "Nechta olma? — Uchta." },
            note: { en: "How many = what number of things.", ru: "How many = «сколько» (для предметов, которые можно посчитать).", uz: "How many = «nechta» (sanaladigan narsalar uchun)." },
          },
          { en: "Twelve plus eight is twenty.", hl: "twenty", tr: { ru: "Двенадцать плюс восемь — двадцать.", uz: "O‘n ikkiga sakkizni qo‘shsak, yigirma bo‘ladi." } },
          { en: "Count to twenty, please.", hl: "Count", tr: { ru: "Посчитай до двадцати, пожалуйста.", uz: "Iltimos, yigirmagacha sana." } },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "zero", ipa: "/ˈzɪə.rəʊ/", pos: "number",
            def: { en: "the number 0", ru: "Число 0 — «ничего, ни одного». В номерах телефонов вместо zero часто говорят oh.", uz: "0 soni — «hech narsa». Telefon raqamlarida zero o‘rniga ko‘pincha oh deyiladi." },
            tr: { ru: "ноль", uz: "nol" },
            ex: "Ten minus ten is zero.", exTr: { ru: "Десять минус десять — ноль.", uz: "O‘ndan o‘nni ayirsak, nol bo‘ladi." },
          },
          {
            w: "two", ipa: "/tuː/", pos: "number",
            def: { en: "the number 2 (1 + 1)", ru: "Число 2. Буква w не читается: говорим «ту». Звучит так же, как too («тоже») и to.", uz: "2 soni. w harfi o‘qilmaydi: «tu» deymiz. too («ham») va to so‘zlari ham xuddi shunday eshitiladi." },
            tr: { ru: "два", uz: "ikki" },
            ex: "I have two cats.", exTr: { ru: "У меня две кошки.", uz: "Mening ikkita mushugim bor." },
          },
          {
            w: "three", ipa: "/θriː/", pos: "number",
            def: { en: "the number 3 (2 + 1)", ru: "Число 3. Начинается со звука th: язык между зубами. Не путайте с tree («дерево»).", uz: "3 soni. th tovushi bilan boshlanadi: til tishlar orasida. tree («daraxt») bilan adashtirmang." },
            tr: { ru: "три", uz: "uch" },
            ex: "Three plus four is seven.", exTr: { ru: "Три плюс четыре — семь.", uz: "Uchga to‘rtni qo‘shsak, yetti bo‘ladi." },
          },
          {
            w: "eight", ipa: "/eɪt/", pos: "number",
            def: { en: "the number 8 (4 + 4)", ru: "Число 8. Читается «эйт»: буквы g и h молчат.", uz: "8 soni. «eyt» deb o‘qiladi: g va h harflari o‘qilmaydi." },
            tr: { ru: "восемь", uz: "sakkiz" },
            ex: "My sister is eight.", exTr: { ru: "Моей сестре восемь лет.", uz: "Singlim sakkiz yoshda." },
          },
          {
            w: "eleven", ipa: "/ɪˈlev.ən/", pos: "number",
            def: { en: "the number 11 (10 + 1)", ru: "Число 11. Особое слово, без -teen. Ударение на второй слог: e-LE-ven.", uz: "11 soni. -teen siz alohida so‘z. Urg‘u ikkinchi bo‘g‘inda: e-LE-ven." },
            tr: { ru: "одиннадцать", uz: "o‘n bir" },
            ex: "A football team has eleven players.", exTr: { ru: "В футбольной команде одиннадцать игроков.", uz: "Futbol jamoasida o‘n bitta o‘yinchi bor." },
          },
          {
            w: "twelve", ipa: "/twelv/", pos: "number",
            def: { en: "the number 12 (10 + 2)", ru: "Число 12. Особое слово без -teen; не забудьте букву v: twelve.", uz: "12 soni. -teen siz alohida so‘z; v harfini unutmang: twelve." },
            tr: { ru: "двенадцать", uz: "o‘n ikki" },
            ex: "My brother is twelve.", exTr: { ru: "Моему брату двенадцать лет.", uz: "Ukam o‘n ikki yoshda." },
          },
          {
            w: "thirteen", ipa: "/ˌθɜːˈtiːn/", pos: "number",
            def: { en: "the number 13 (10 + 3)", ru: "Число 13. Three превращается в thir-: thirteen. Ударение на -teen.", uz: "13 soni. three so‘zi thir- ga aylanadi: thirteen. Urg‘u -teen ga tushadi." },
            tr: { ru: "тринадцать", uz: "o‘n uch" },
            ex: "Aziz is thirteen.", exTr: { ru: "Азизу тринадцать лет.", uz: "Aziz o‘n uch yoshda." },
          },
          {
            w: "fifteen", ipa: "/ˌfɪfˈtiːn/", pos: "number",
            def: { en: "the number 15 (10 + 5)", ru: "Число 15. Обратите внимание: пишется fif-, а не five-.", uz: "15 soni. E’tibor bering: five- emas, fif- deb yoziladi." },
            tr: { ru: "пятнадцать", uz: "o‘n besh" },
            ex: "The break is fifteen minutes.", exTr: { ru: "Перемена длится пятнадцать минут.", uz: "Tanaffus o‘n besh daqiqa davom etadi." },
          },
          {
            w: "eighteen", ipa: "/ˌeɪˈtiːn/", pos: "number",
            def: { en: "the number 18 (10 + 8)", ru: "Число 18. Пишется с одной буквой t: eigh + teen = eighteen.", uz: "18 soni. Bitta t harfi bilan yoziladi: eigh + teen = eighteen." },
            tr: { ru: "восемнадцать", uz: "o‘n sakkiz" },
            ex: "My cousin is eighteen.", exTr: { ru: "Моему двоюродному брату восемнадцать лет.", uz: "Amakivachcham o‘n sakkiz yoshda." },
          },
          {
            w: "twenty", ipa: "/ˈtwen.ti/", pos: "number",
            def: { en: "the number 20 (10 + 10)", ru: "Число 20, то есть два раза по десять. Ударение в начале: TWEN-ty.", uz: "20 soni, ya’ni ikki marta o‘n. Urg‘u boshida: TWEN-ty." },
            tr: { ru: "двадцать", uz: "yigirma" },
            ex: "Twelve plus eight is twenty.", exTr: { ru: "Двенадцать плюс восемь — двадцать.", uz: "O‘n ikkiga sakkizni qo‘shsak, yigirma bo‘ladi." },
          },
          {
            w: "number", ipa: "/ˈnʌm.bə/", pos: "noun",
            def: { en: "a word or sign like 1, 2, 3 or five", ru: "Число или номер: 1, 2, 3, five. Bus number 19 — автобус номер 19.", uz: "Son yoki raqam: 1, 2, 3, five. Bus number 19 — 19-raqamli avtobus." },
            tr: { ru: "число, номер", uz: "son, raqam" },
            ex: "My bus is number nineteen.", exTr: { ru: "Мой автобус — номер девятнадцать.", uz: "Mening avtobusim — 19-raqamli." },
          },
          {
            w: "how many", ipa: "/ˌhaʊ ˈmen.i/", pos: "phrase",
            def: { en: "a question about the number of things: How many pens?", ru: "Вопрос «сколько?» о предметах, которые можно посчитать: How many pens? — Сколько ручек?", uz: "Sanaladigan narsalar haqida «nechta?» savoli: How many pens? — Nechta ruchka?" },
            tr: { ru: "сколько", uz: "nechta" },
            ex: "How many students are in your class?", exTr: { ru: "Сколько учеников в твоём классе?", uz: "Sinfingizda nechta o‘quvchi bor?" },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Teacher", voice: "f", text: "Hello, class! How many students are here today?", tr: { ru: "Здравствуйте, класс! Сколько учеников сегодня здесь?", uz: "Salom, sinf! Bugun bu yerda nechta o‘quvchi bor?" } },
          { who: "Timur", voice: "m", text: "One, two, three … fourteen!", tr: { ru: "Один, два, три … четырнадцать!", uz: "Bir, ikki, uch … o‘n to‘rt!" } },
          { who: "Teacher", voice: "f", text: "Fourteen? And Madina? Count again, please.", tr: { ru: "Четырнадцать? А Мадина? Посчитай ещё раз, пожалуйста.", uz: "O‘n to‘rt? Madina-chi? Iltimos, yana bir marta sana." } },
          { who: "Timur", voice: "m", text: "Oh, sorry! Fifteen.", tr: { ru: "Ой, извините! Пятнадцать.", uz: "Voy, kechirasiz! O‘n besh." } },
          { who: "Teacher", voice: "f", text: "Good. Open your books at page twelve.", tr: { ru: "Хорошо. Откройте книги на странице двенадцать.", uz: "Yaxshi. Kitoblaringizning o‘n ikkinchi betini oching." } },
          { who: "Madina", voice: "f2", text: "Page twenty?", tr: { ru: "Страница двадцать?", uz: "Yigirmanchi betmi?" } },
          { who: "Teacher", voice: "f", text: "No, page twelve. One, two: twelve.", tr: { ru: "Нет, страница двенадцать. Один, два: двенадцать.", uz: "Yo‘q, o‘n ikkinchi bet. Bir, ikki: o‘n ikki." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "fiveteen", right: "fifteen",
            why: {
              en: "In fifteen, five changes to fif-. In the same way, three changes to thir-: thirteen.",
              ru: "В числе 15 five превращается в fif-: fifteen. Так же three → thirteen (не threeteen).",
              uz: "15 sonida five so‘zi fif- ga aylanadi: fifteen. Xuddi shunday: three → thirteen (threeteen emas).",
            },
          },
          {
            wrong: "threeteen", right: "thirteen",
            why: {
              en: "13 is thirteen: three changes to thir-.",
              ru: "13 — это thirteen: three меняется на thir-. Слова threeteen в английском нет.",
              uz: "13 — bu thirteen: three so‘zi thir- ga o‘zgaradi. Ingliz tilida threeteen degan so‘z yo‘q.",
            },
          },
          {
            wrong: "eightteen", right: "eighteen",
            why: {
              en: "Eighteen has only one t: eigh + teen.",
              ru: "В eighteen только одна буква t: eigh + teen. Две t подряд не пишутся.",
              uz: "eighteen so‘zida faqat bitta t bor: eigh + teen. Ketma-ket ikkita t yozilmaydi.",
            },
          },
          {
            wrong: "I have two brother.", right: "I have two brothers.",
            why: {
              en: "After 2, 3, 4 … add -s to the noun: two brothers, five books.",
              ru: "После 2, 3, 4 и больше к существительному добавляют -s: two brothers, five books.",
              uz: "O‘zbek tilida «ikkita aka» deymiz, ko‘plik qo‘shimchasi kerak emas. Ingliz tilida esa 2, 3, 4 … dan keyin otga -s qo‘shiladi: two brothers, five books.",
            },
          },
          {
            wrong: "I have too cats.", right: "I have two cats.",
            why: {
              en: "two (2), too (also) and to sound the same. The number is two.",
              ru: "two (2), too («тоже») и to звучат одинаково, но пишутся по-разному. Число 2 — это two.",
              uz: "two (2), too («ham») va to bir xil eshitiladi, lekin har xil yoziladi. 2 soni — two.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e9", kind: "fill",
          instr: { en: "Write the missing number as a word.", ru: "Напишите пропущенное число словом.", uz: "Tushib qolgan sonni so‘z bilan yozing." },
          prompt: "one, two, three, four, ___, six", answer: ["five"],
          hint: { en: "It comes after four.", ru: "Это число идёт после four.", uz: "Bu son four dan keyin keladi." },
          why: { en: "1 one, 2 two, 3 three, 4 four, 5 five, 6 six.", ru: "1 one, 2 two, 3 three, 4 four, 5 five, 6 six.", uz: "1 one, 2 two, 3 three, 4 four, 5 five, 6 six." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e1", kind: "match",
          instr: { en: "Match the words with the numbers.", ru: "Соедините слова с числами.", uz: "So‘zlarni sonlar bilan moslang." },
          pairs: [
            { en: "thirteen", m: { en: "13", ru: "тринадцать (13)", uz: "o‘n uch (13)" } },
            { en: "three", m: { en: "3", ru: "три (3)", uz: "uch (3)" } },
            { en: "twelve", m: { en: "12", ru: "двенадцать (12)", uz: "o‘n ikki (12)" } },
            { en: "twenty", m: { en: "20", ru: "двадцать (20)", uz: "yigirma (20)" } },
            { en: "eleven", m: { en: "11", ru: "одиннадцать (11)", uz: "o‘n bir (11)" } },
          ],
          hint: { en: "Words with -teen are numbers from 13 to 19.", ru: "Слова на -teen — это числа от 13 до 19.", uz: "-teen bilan tugaydigan so‘zlar — 13 dan 19 gacha bo‘lgan sonlar." },
          why: { en: "three = 3, thirteen = 3 + 10 = 13, eleven = 11, twelve = 12, twenty = 20.", ru: "three = 3 (три), thirteen = 3 + 10 = 13 (тринадцать), eleven = 11 (одиннадцать), twelve = 12 (двенадцать), twenty = 20 (двадцать).", uz: "three = 3 (uch), thirteen = 3 + 10 = 13 (o‘n uch), eleven = 11 (o‘n bir), twelve = 12 (o‘n ikki), twenty = 20 (yigirma)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e10", kind: "mc",
          instr: CHOOSE,
          prompt: "What number comes after twelve?",
          options: ["eleven", "thirteen", "twenty"], answer: 1,
          wrong: {
            0: { en: "Eleven is 11: it comes before twelve.", ru: "Eleven — это 11, оно идёт перед twelve.", uz: "eleven — bu 11, u twelve dan oldin keladi." },
            2: { en: "Twenty is 20: that is too big.", ru: "Twenty — это 20, слишком много.", uz: "twenty — bu 20, bu juda katta." },
          },
          hint: { en: "12 + 1 = ?", ru: "12 + 1 = ?", uz: "12 + 1 = ?" },
          why: { en: "12 + 1 = 13, thirteen.", ru: "12 + 1 = 13, то есть thirteen.", uz: "12 + 1 = 13, ya’ni thirteen." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e2", kind: "mc",
          instr: { en: "Choose the correct spelling.", ru: "Выберите правильное написание.", uz: "To‘g‘ri yozilishini tanlang." },
          prompt: "How do you write 15?",
          options: ["fifteen", "fiveteen", "fivteen", "fiftin"], answer: 0,
          wrong: {
            1: { en: "Not five + teen: in this number, five changes to fif-.", ru: "Не five + teen: в этом числе пишется fif-.", uz: "five + teen emas: bu sonda fif- deb yoziladi." },
          },
          hint: { en: "Think of thirteen: three changes to thir- there.", ru: "Вспомните thirteen: там three тоже меняется на thir-.", uz: "thirteen ni eslang: u yerda ham three so‘zi thir- ga o‘zgaradi." },
          why: { en: "15 is fifteen: f-i-f-t-e-e-n.", ru: "15 пишется fifteen: f-i-f-t-e-e-n.", uz: "15 fifteen deb yoziladi: f-i-f-t-e-e-n." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e11", kind: "listen",
          instr: LISTEN,
          say: "Eleven.",
          prompt: "Which number do you hear?",
          options: ["7", "11", "12", "17"], answer: 1,
          hint: { en: "The word has three parts: e-le-ven.", ru: "В слове три слога: e-le-ven.", uz: "So‘zda uchta bo‘g‘in bor: e-le-ven." },
          why: { en: "You hear eleven = 11. Seven is 7, twelve is 12, seventeen is 17.", ru: "Звучит eleven — 11. Seven — 7, twelve — 12, seventeen — 17.", uz: "eleven eshitiladi — 11. seven — 7, twelve — 12, seventeen — 17." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e12", kind: "match",
          instr: { en: "Match the -teen words with the numbers.", ru: "Соедините слова на -teen с числами.", uz: "-teen bilan tugaydigan so‘zlarni sonlar bilan moslang." },
          pairs: [
            { en: "fourteen", m: { en: "14", ru: "четырнадцать (14)", uz: "o‘n to‘rt (14)" } },
            { en: "sixteen", m: { en: "16", ru: "шестнадцать (16)", uz: "o‘n olti (16)" } },
            { en: "seventeen", m: { en: "17", ru: "семнадцать (17)", uz: "o‘n yetti (17)" } },
            { en: "nineteen", m: { en: "19", ru: "девятнадцать (19)", uz: "o‘n to‘qqiz (19)" } },
            { en: "six", m: { en: "6", ru: "шесть (6)", uz: "olti (6)" } },
          ],
          hint: { en: "Look at the first part: four, six, seven, nine. -teen adds 10.", ru: "Посмотрите на начало слова: four, six, seven, nine. -teen добавляет 10.", uz: "So‘zning boshiga qarang: four, six, seven, nine. -teen 10 qo‘shadi." },
          why: { en: "four + teen = 14, six + teen = 16, seven + teen = 17, nine + teen = 19. Six alone is 6.", ru: "four + teen = 14, six + teen = 16, seven + teen = 17, nine + teen = 19. А просто six — это 6.", uz: "four + teen = 14, six + teen = 16, seven + teen = 17, nine + teen = 19. Yolg‘iz six esa — 6." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e5", kind: "multi",
          instr: { en: "Choose all the correct answers.", ru: "Выберите все правильные ответы.", uz: "Barcha to‘g‘ri javoblarni tanlang." },
          prompt: "Which numbers end in -teen?",
          options: ["eleven", "fourteen", "twelve", "nineteen", "twenty"], answer: [1, 3],
          hint: { en: "-teen numbers are between 13 and 19.", ru: "Числа на -teen находятся между 13 и 19.", uz: "-teen bilan tugaydigan sonlar 13 va 19 oralig‘ida." },
          why: { en: "fourteen (14) and nineteen (19) end in -teen. Eleven and twelve are special words, and twenty is 20.", ru: "fourteen (14) и nineteen (19) оканчиваются на -teen. Eleven и twelve — особые слова, а twenty — это 20.", uz: "fourteen (14) va nineteen (19) -teen bilan tugaydi. eleven va twelve — alohida so‘zlar, twenty esa 20." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e13", kind: "mc",
          instr: CHOOSE,
          prompt: "How many fingers are on one hand?",
          options: ["five", "ten", "fifteen"], answer: 0,
          wrong: {
            1: { en: "Ten is on two hands.", ru: "Десять — это на двух руках.", uz: "O‘nta — bu ikki qo‘lda." },
          },
          hint: { en: "Look at your hand and count.", ru: "Посмотрите на свою руку и посчитайте.", uz: "Qo‘lingizga qarang va sanang." },
          why: { en: "One hand has five fingers. Two hands have ten.", ru: "На одной руке пять пальцев (five), на двух — десять (ten).", uz: "Bir qo‘lda beshta barmoq (five), ikki qo‘lda — o‘nta (ten)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e14", kind: "listen",
          instr: LISTEN,
          say: "Open your books at page sixteen.",
          prompt: "What page is it?",
          options: ["page 6", "page 16", "page 19"], answer: 1,
          hint: { en: "Listen to the end of the number: is there -teen?", ru: "Слушайте конец числа: есть ли -teen?", uz: "Sonning oxiriga quloq soling: -teen bormi?" },
          why: { en: "You hear sixteen = six + teen = 16.", ru: "Звучит sixteen = six + teen = 16.", uz: "sixteen eshitiladi = six + teen = 16." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e15", kind: "fill",
          instr: { en: "Do the sum. Write the answer as a word.", ru: "Решите пример. Напишите ответ словом.", uz: "Misolni yeching. Javobni so‘z bilan yozing." },
          prompt: "four + four = ___", answer: ["eight"],
          hint: { en: "The word has silent letters g and h.", ru: "В этом слове есть «немые» буквы g и h.", uz: "Bu so‘zda o‘qilmaydigan g va h harflari bor." },
          why: { en: "4 + 4 = 8, eight: e-i-g-h-t.", ru: "4 + 4 = 8, eight: e-i-g-h-t.", uz: "4 + 4 = 8, eight: e-i-g-h-t." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e7", kind: "fix",
          instr: FIX,
          sentence: "Tom is eightteen years old.", at: 2, answer: ["eighteen", "18"],
          hint: { en: "Check the spelling of the number.", ru: "Проверьте написание числа.", uz: "Sonning yozilishini tekshiring." },
          why: { en: "Eighteen has only one t: eigh-teen.", ru: "В eighteen одна буква t: eigh-teen. Две t писать не нужно.", uz: "eighteen so‘zida bitta t harfi bor: eigh-teen. Ikkita t yozilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e16", kind: "fix",
          instr: FIX,
          sentence: "I have three sister.", at: 3, answer: ["sisters"],
          hint: { en: "Three is more than one.", ru: "Три — это больше одного.", uz: "Uch — bu bittadan ko‘p." },
          why: { en: "After three, add -s: three sisters.", ru: "После three нужно -s: three sisters.", uz: "three dan keyin -s kerak: three sisters." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e17", kind: "order",
          instr: ORDER,
          words: ["We", "have", "fourteen", "students"], extra: ["student"],
          tr: { ru: "У нас четырнадцать учеников.", uz: "Bizda o‘n to‘rtta o‘quvchi bor." },
          hint: { en: "Fourteen is more than one. One word is extra.", ru: "Четырнадцать — больше одного. Одно слово лишнее.", uz: "O‘n to‘rt — bittadan ko‘p. Bitta so‘z ortiqcha." },
          why: { en: "We have fourteen students. After fourteen we need students with -s.", ru: "We have fourteen students. После fourteen нужно students с -s.", uz: "We have fourteen students. fourteen dan keyin -s li students kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e18", kind: "dict",
          instr: { en: "Listen and write the number as a word.", ru: "Послушайте и напишите число словом.", uz: "Tinglang va sonni so‘z bilan yozing." },
          say: "Eighteen.",
          answer: ["Eighteen."],
          hint: { en: "eigh + teen, only one t.", ru: "eigh + teen, только одна буква t.", uz: "eigh + teen, faqat bitta t." },
          why: { en: "18 = eighteen.", ru: "18 = eighteen (восемнадцать).", uz: "18 = eighteen (o‘n sakkiz)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e19", kind: "dict",
          instr: DICT,
          say: "Twelve plus eight is twenty.",
          answer: ["Twelve plus eight is twenty.", "12 plus 8 is 20.", "12 + 8 is 20."],
          hint: { en: "Five words. You can write the numbers as words or digits.", ru: "Пять слов. Числа можно написать словами или цифрами.", uz: "Beshta so‘z. Sonlarni so‘z yoki raqam bilan yozish mumkin." },
          why: { en: "Twelve plus eight is twenty: 12 + 8 = 20.", ru: "Twelve plus eight is twenty: 12 + 8 = 20.", uz: "Twelve plus eight is twenty: 12 + 8 = 20." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Say -teen long and strong.",
          ru: "Послушайте и повторите. Произносите -teen долго и с ударением.",
          uz: "Tinglang va takrorlang. -teen ni cho‘zib va urg‘u bilan ayting.",
        },
        lines: [
          { voice: "f", text: "One, two, three, four, five.", tr: { ru: "Один, два, три, четыре, пять.", uz: "Bir, ikki, uch, to‘rt, besh." } },
          { voice: "m", text: "Six, seven, eight, nine, ten.", tr: { ru: "Шесть, семь, восемь, девять, десять.", uz: "Olti, yetti, sakkiz, to‘qqiz, o‘n." } },
          { voice: "f2", text: "Eleven, twelve, thirteen, fourteen, fifteen.", tr: { ru: "Одиннадцать, двенадцать, тринадцать, четырнадцать, пятнадцать.", uz: "O‘n bir, o‘n ikki, o‘n uch, o‘n to‘rt, o‘n besh." } },
          { voice: "m2", text: "Sixteen, seventeen, eighteen, nineteen, twenty.", tr: { ru: "Шестнадцать, семнадцать, восемнадцать, девятнадцать, двадцать.", uz: "O‘n olti, o‘n yetti, o‘n sakkiz, o‘n to‘qqiz, yigirma." } },
          { voice: "f", text: "Twelve plus eight is twenty.", tr: { ru: "Двенадцать плюс восемь — двадцать.", uz: "O‘n ikkiga sakkizni qo‘shsak, yigirma bo‘ladi." } },
        ],
      },
      {
        t: "write", min: 12,
        prompt: {
          en: "Write 3 sentences with numbers: How many students are in your class? How many brothers or sisters do you have? What is your bus number?",
          ru: "Напишите 3 предложения с числами: сколько учеников в вашем классе? Сколько у вас братьев или сестёр? Какой номер вашего автобуса?",
          uz: "Sonlar bilan 3 ta gap yozing: sinfingizda nechta o‘quvchi bor? Nechta aka-uka yoki opa-singlingiz bor? Avtobusingiz nechanchi raqamli?",
        },
        tips: [
          { en: "Write the numbers as words: fifteen, not 15.", ru: "Пишите числа словами: fifteen, а не 15.", uz: "Sonlarni so‘z bilan yozing: 15 emas, fifteen." },
          { en: "After two, three … add -s: two sisters.", ru: "После two, three … добавляйте -s: two sisters.", uz: "two, three … dan keyin -s qo‘shing: two sisters." },
          { en: "Use “I have” and “We have”.", ru: "Используйте I have («у меня есть») и We have («у нас есть»).", uz: "I have («menda bor») va We have («bizda bor») iboralarini ishlating." },
        ],
        model: "We have fifteen students in our class. I have two sisters and one brother. My bus is number eleven.",
        modelTr: {
          ru: "В нашем классе пятнадцать учеников. У меня две сестры и один брат. Мой автобус — номер одиннадцать.",
          uz: "Sinfimizda o‘n beshta o‘quvchi bor. Mening ikkita opa-singlim va bitta aka-ukam bor. Mening avtobusim — o‘n birinchi raqamli.",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-numbers-q1", kind: "mc",
        instr: { en: "Choose the correct spelling.", ru: "Выберите правильное написание.", uz: "To‘g‘ri yozilishini tanlang." },
        prompt: "How do you write 13?",
        options: ["threeteen", "thirteen", "thirtin"], answer: 1,
        hint: { en: "three changes to thir-.", ru: "three меняется на thir-.", uz: "three so‘zi thir- ga o‘zgaradi." },
        why: { en: "13 = thirteen.", ru: "13 = thirteen.", uz: "13 = thirteen." },
      },
      {
        id: "prea1-numbers-q2", kind: "listen",
        instr: LISTEN,
        say: "Seventeen.",
        prompt: "Which number do you hear?",
        options: ["7", "17", "16"], answer: 1,
        hint: { en: "Listen for -teen at the end.", ru: "Слушайте -teen в конце.", uz: "Oxiridagi -teen ga quloq soling." },
        why: { en: "Seven + teen = seventeen, 17.", ru: "Seven + teen = seventeen, 17.", uz: "Seven + teen = seventeen, 17." },
      },
      {
        id: "prea1-numbers-q3", kind: "fill",
        instr: { en: "Do the sum. Write the answer as a word.", ru: "Решите пример. Напишите ответ словом.", uz: "Misolni yeching. Javobni so‘z bilan yozing." },
        prompt: "ten + ten = ___", answer: ["twenty"],
        hint: { en: "Two tens.", ru: "Два раза по десять.", uz: "Ikki marta o‘n." },
        why: { en: "10 + 10 = 20, twenty.", ru: "10 + 10 = 20, twenty.", uz: "10 + 10 = 20, twenty." },
      },
      {
        id: "prea1-numbers-q4", kind: "fix",
        instr: FIX,
        sentence: "I have four cat.", at: 3, answer: ["cats"],
        hint: { en: "Four is more than one.", ru: "Четыре — это больше одного.", uz: "To‘rt — bu bittadan ko‘p." },
        why: { en: "After four, add -s: four cats.", ru: "После four нужно -s: four cats.", uz: "four dan keyin -s kerak: four cats." },
      },
      {
        id: "prea1-numbers-q5", kind: "multi",
        instr: { en: "Choose all the correct spellings.", ru: "Выберите все правильные написания.", uz: "Barcha to‘g‘ri yozilgan so‘zlarni tanlang." },
        prompt: "Which words are spelled correctly?",
        options: ["fifteen", "fiveteen", "eighteen", "eightteen", "twelve"], answer: [0, 2, 4],
        hint: { en: "Remember fif- and only one t in eighteen.", ru: "Вспомните fif- и одну t в eighteen.", uz: "fif- ni va eighteen dagi bitta t ni eslang." },
        why: { en: "Correct: fifteen, eighteen, twelve. Wrong: fiveteen, eightteen.", ru: "Правильно: fifteen, eighteen, twelve. Неправильно: fiveteen, eightteen.", uz: "To‘g‘ri: fifteen, eighteen, twelve. Noto‘g‘ri: fiveteen, eightteen." },
      },
    ],
  },
  {
    id: "prea1-numbers-100", level: "prea1", unit: "prea1-u2", title: "Numbers 20–100", mins: 15,
    skills: ["vocabulary", "listening", "pronunciation"],
    goal: {
      en: "You will be able to count in tens to 100, say and write numbers like 21, 45 and 99, and hear the difference between 13 and 30.",
      ru: "Вы сможете считать десятками до 100, говорить и писать числа вроде 21, 45 и 99 и на слух отличать 13 от 30.",
      uz: "Siz 100 gacha o‘nliklar bilan sanay olasiz, 21, 45, 99 kabi sonlarni ayta va yoza olasiz hamda 13 va 30 ni eshitib farqlay olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Tens: twenty, thirty … a hundred", ru: "Десятки: twenty, thirty … a hundred", uz: "O‘nliklar: twenty, thirty … a hundred" },
        body: {
          en: "Tens (20, 30, 40 …) end in -ty. -ty means “× 10”: six + ty = sixty (60). Some words change a little, like in the -teen numbers. 100 is a hundred or one hundred.",
          ru: "Десятки (20, 30, 40 …) оканчиваются на -ty. -ty означает «× 10»: six + ty = sixty (6 × 10 = 60). Это похоже на русское «-десят»: шесть-десят. Как и в числах на -teen, некоторые слова немного меняются: three → thirty, five → fifty. 100 по-английски — a hundred или one hundred.",
          uz: "O‘nliklar (20, 30, 40 …) -ty bilan tugaydi. -ty «× 10» degani: six + ty = sixty (6 × 10 = 60). -teen sonlaridagi kabi, ba’zi so‘zlar biroz o‘zgaradi: three → thirty, five → fifty. 100 inglizcha a hundred yoki one hundred bo‘ladi.",
        },
        rules: [
          { en: "20 twenty · 30 thirty · 40 forty · 50 fifty · 60 sixty", ru: "20 twenty (двадцать) · 30 thirty (тридцать) · 40 forty (сорок) · 50 fifty (пятьдесят) · 60 sixty (шестьдесят)", uz: "20 twenty (yigirma) · 30 thirty (o‘ttiz) · 40 forty (qirq) · 50 fifty (ellik) · 60 sixty (oltmish)" },
          { en: "70 seventy · 80 eighty · 90 ninety · 100 a hundred / one hundred", ru: "70 seventy (семьдесят) · 80 eighty (восемьдесят) · 90 ninety (девяносто) · 100 a hundred / one hundred (сто)", uz: "70 seventy (yetmish) · 80 eighty (sakson) · 90 ninety (to‘qson) · 100 a hundred / one hundred (yuz)" },
          { en: "Spelling traps: forty has NO u (four → forty). Also thirty, fifty, eighty (one t), ninety (keep the e).", ru: "Ловушки в написании: в forty НЕТ буквы u (four → forty). Также: thirty, fifty, eighty (одна t), ninety (буква e остаётся).", uz: "Yozilishdagi tuzoqlar: forty so‘zida u harfi YO‘Q (four → forty). Yana: thirty, fifty, eighty (bitta t), ninety (e harfi qoladi)." },
          { en: "Say “a hundred” or “one hundred”, not just “hundred”.", ru: "Говорите a hundred или one hundred, а не просто hundred.", uz: "a hundred yoki one hundred deng, shunchaki hundred emas." },
        ],
        pattern: "six + ty = sixty · 100 = a hundred",
      },
      {
        t: "explain",
        head: { en: "21–99: ten + small number, with a hyphen", ru: "21–99: десяток + единицы, через дефис", uz: "21–99: o‘nlik + birlik, chiziqcha bilan" },
        body: {
          en: "To say 21–99, first say the ten, then the small number: 45 = forty-five. When you write it, put a hyphen (-) between the two words: twenty-one, thirty-six, ninety-nine.",
          ru: "Числа от 21 до 99 строятся как в русском: сначала десятки, потом единицы. 45 = forty-five («сорок пять»). На письме между двумя словами ставится дефис (-): twenty-one, thirty-six, ninety-nine. Слово and («и») между ними не нужно.",
          uz: "21 dan 99 gacha sonlar o‘zbek tilidagidek tuziladi: avval o‘nlik, keyin birlik. 45 = forty-five («qirq besh»). Yozganda ikki so‘z orasiga chiziqcha (-) qo‘yiladi: twenty-one, thirty-six, ninety-nine. Ular orasida and («va») so‘zi kerak emas.",
        },
        rules: [
          { en: "21 twenty-one · 35 thirty-five · 47 forty-seven · 99 ninety-nine", ru: "21 twenty-one · 35 thirty-five · 47 forty-seven · 99 ninety-nine", uz: "21 twenty-one · 35 thirty-five · 47 forty-seven · 99 ninety-nine" },
          { en: "Write a hyphen: twenty-one, not “twenty one”.", ru: "Пишите через дефис: twenty-one, а не «twenty one».", uz: "Chiziqcha bilan yozing: «twenty one» emas, twenty-one." },
          { en: "No “and” in the middle: twenty-five, not “twenty and five”.", ru: "Без and в середине: twenty-five, а не «twenty and five».", uz: "O‘rtada and yo‘q: «twenty and five» emas, twenty-five." },
        ],
        pattern: "forty + five = forty-five",
      },
      {
        t: "explain",
        head: { en: "13 or 30? Listen for the strong part", ru: "13 или 30? Слушайте ударение", uz: "13 mi yoki 30 mi? Urg‘uga quloq soling" },
        body: {
          en: "13 and 30, 14 and 40 … sound very similar. In -teen numbers the end is strong and long: thirTEEN. In -ty numbers the start is strong and the end is short: THIRty. If you are not sure, ask: “One three or three zero?”",
          ru: "Пары 13 и 30, 14 и 40 … звучат очень похоже, и их часто путают даже носители. Главное — ударение. В числах на -teen ударная и долгая — последняя часть: thirTEEN. В числах на -ty ударение в начале, а конец короткий: THIRty. Стратегия: если не уверены, переспросите: «One three or three zero?» («Один-три или три-ноль?»).",
          uz: "13 va 30, 14 va 40 … juftliklari juda o‘xshash eshitiladi, ularni hatto ona tili ingliz tili bo‘lganlar ham adashtiradi. Asosiysi — urg‘u. -teen sonlarida oxirgi qism urg‘uli va cho‘ziq: thirTEEN. -ty sonlarida urg‘u boshida, oxiri esa qisqa: THIRty. Strategiya: ishonchingiz komil bo‘lmasa, qayta so‘rang: «One three or three zero?» («Bir-uchmi yoki uch-nolmi?»).",
        },
        rules: [
          { en: "thirTEEN (13) — THIRty (30) · fourTEEN (14) — FORty (40) · fifTEEN (15) — FIFty (50)", ru: "thirTEEN (13) — THIRty (30) · fourTEEN (14) — FORty (40) · fifTEEN (15) — FIFty (50)", uz: "thirTEEN (13) — THIRty (30) · fourTEEN (14) — FORty (40) · fifTEEN (15) — FIFty (50)" },
          { en: "The same for 16/60, 17/70, 18/80, 19/90.", ru: "То же самое с парами 16/60, 17/70, 18/80, 19/90.", uz: "16/60, 17/70, 18/80, 19/90 juftliklari ham xuddi shunday." },
          { en: "Not sure? Ask: “Thirteen? One three?”", ru: "Не уверены? Переспросите: «Thirteen? One three?»", uz: "Ishonchingiz komil emasmi? Qayta so‘rang: «Thirteen? One three?»" },
        ],
        pattern: "thirTEEN = 13 · THIRty = 30",
      },
      {
        t: "examples",
        items: [
          { en: "Twenty, thirty, forty, fifty!", hl: "thirty, forty", tr: { ru: "Двадцать, тридцать, сорок, пятьдесят!", uz: "Yigirma, o‘ttiz, qirq, ellik!" } },
          { en: "There are thirty students in my class.", hl: "thirty", tr: { ru: "В моём классе тридцать учеников.", uz: "Sinfimda o‘ttizta o‘quvchi bor." } },
          { en: "My grandfather is seventy.", hl: "seventy", tr: { ru: "Моему дедушке семьдесят лет.", uz: "Bobom yetmish yoshda." } },
          {
            en: "Our flat is number forty-two.", hl: "forty-two",
            tr: { ru: "Наша квартира — номер сорок два.", uz: "Bizning xonadonimiz — qirq ikkinchi raqamli." },
            note: { en: "forty (no u) + hyphen + two.", ru: "forty (без u) + дефис + two.", uz: "forty (u siz) + chiziqcha + two." },
          },
          {
            en: "I'm thirteen, not thirty!", hl: "thirteen, not thirty",
            tr: { ru: "Мне тринадцать, а не тридцать!", uz: "Men o‘n uch yoshdaman, o‘ttiz emas!" },
            note: { en: "thirTEEN — THIRty: listen to the strong part.", ru: "thirTEEN — THIRty: слушайте, где ударение.", uz: "thirTEEN — THIRty: urg‘u qayerdaligiga quloq soling." },
          },
          { en: "Open your books at page eighty-one.", hl: "eighty-one", tr: { ru: "Откройте книги на странице восемьдесят один.", uz: "Kitoblaringizning sakson birinchi betini oching." } },
          { en: "Bus sixty-five goes to the city centre.", hl: "sixty-five", tr: { ru: "Автобус шестьдесят пять идёт в центр города.", uz: "Oltmish beshinchi avtobus shahar markaziga boradi." } },
          { en: "This book has ninety pages.", hl: "ninety", tr: { ru: "В этой книге девяносто страниц.", uz: "Bu kitobda to‘qson bet bor." } },
          {
            en: "Fifty plus fifty is a hundred.", hl: "a hundred",
            tr: { ru: "Пятьдесят плюс пятьдесят — сто.", uz: "Ellikka ellikni qo‘shsak, yuz bo‘ladi." },
            note: { en: "a hundred = one hundred = 100.", ru: "a hundred = one hundred = 100.", uz: "a hundred = one hundred = 100." },
          },
          { en: "Twenty-one, twenty-two, twenty-three …", hl: "Twenty-one", tr: { ru: "Двадцать один, двадцать два, двадцать три …", uz: "Yigirma bir, yigirma ikki, yigirma uch …" } },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "thirty", ipa: "/ˈθɜː.ti/", pos: "number",
            def: { en: "the number 30 (3 × 10)", ru: "Число 30. Three → thir-. Ударение в начале: THIR-ty. Не путайте с thirteen (13).", uz: "30 soni. three → thir-. Urg‘u boshida: THIR-ty. thirteen (13) bilan adashtirmang." },
            tr: { ru: "тридцать", uz: "o‘ttiz" },
            ex: "There are thirty days in June.", exTr: { ru: "В июне тридцать дней.", uz: "Iyunda o‘ttiz kun bor." },
          },
          {
            w: "forty", ipa: "/ˈfɔː.ti/", pos: "number",
            def: { en: "the number 40 (4 × 10)", ru: "Число 40. Пишется БЕЗ буквы u: forty, хотя four пишется с u.", uz: "40 soni. u harfi YO‘Q holda yoziladi: forty, garchi four u bilan yozilsa ham." },
            tr: { ru: "сорок", uz: "qirq" },
            ex: "My father is forty.", exTr: { ru: "Моему папе сорок лет.", uz: "Dadam qirq yoshda." },
          },
          {
            w: "fifty", ipa: "/ˈfɪf.ti/", pos: "number",
            def: { en: "the number 50 (5 × 10)", ru: "Число 50. Как в fifteen: five → fif-.", uz: "50 soni. fifteen dagi kabi: five → fif-." },
            tr: { ru: "пятьдесят", uz: "ellik" },
            ex: "Fifty plus fifty is a hundred.", exTr: { ru: "Пятьдесят плюс пятьдесят — сто.", uz: "Ellikka ellikni qo‘shsak, yuz bo‘ladi." },
          },
          {
            w: "sixty", ipa: "/ˈsɪk.sti/", pos: "number",
            def: { en: "the number 60 (6 × 10)", ru: "Число 60: six + ty. Здесь ничего не меняется.", uz: "60 soni: six + ty. Bu yerda hech narsa o‘zgarmaydi." },
            tr: { ru: "шестьдесят", uz: "oltmish" },
            ex: "An hour has sixty minutes.", exTr: { ru: "В часе шестьдесят минут.", uz: "Bir soatda oltmish daqiqa bor." },
          },
          {
            w: "seventy", ipa: "/ˈsev.ən.ti/", pos: "number",
            def: { en: "the number 70 (7 × 10)", ru: "Число 70: seven + ty.", uz: "70 soni: seven + ty." },
            tr: { ru: "семьдесят", uz: "yetmish" },
            ex: "My grandfather is seventy.", exTr: { ru: "Моему дедушке семьдесят лет.", uz: "Bobom yetmish yoshda." },
          },
          {
            w: "eighty", ipa: "/ˈeɪ.ti/", pos: "number",
            def: { en: "the number 80 (8 × 10)", ru: "Число 80. Одна буква t: eigh + ty.", uz: "80 soni. Bitta t harfi: eigh + ty." },
            tr: { ru: "восемьдесят", uz: "sakson" },
            ex: "Open your books at page eighty.", exTr: { ru: "Откройте книги на странице восемьдесят.", uz: "Kitoblaringizning saksoninchi betini oching." },
          },
          {
            w: "ninety", ipa: "/ˈnaɪn.ti/", pos: "number",
            def: { en: "the number 90 (9 × 10)", ru: "Число 90. Буква e остаётся: nine + ty = ninety (не ninty).", uz: "90 soni. e harfi qoladi: nine + ty = ninety (ninty emas)." },
            tr: { ru: "девяносто", uz: "to‘qson" },
            ex: "This book has ninety pages.", exTr: { ru: "В этой книге девяносто страниц.", uz: "Bu kitobda to‘qson bet bor." },
          },
          {
            w: "a hundred", ipa: "/ə ˈhʌn.drəd/", pos: "number",
            def: { en: "the number 100 (10 × 10); also “one hundred”", ru: "Число 100. Говорят a hundred или one hundred — с a или one впереди.", uz: "100 soni. a hundred yoki one hundred deyiladi — oldida a yoki one bo‘ladi." },
            tr: { ru: "сто", uz: "yuz" },
            ex: "There are a hundred pages in my notebook.", exTr: { ru: "В моей тетради сто страниц.", uz: "Daftarimda yuz varaq bor." },
          },
          {
            w: "twenty-one", ipa: "/ˌtwen.tiˈwʌn/", pos: "number",
            def: { en: "the number 21 (20 + 1), written with a hyphen", ru: "Число 21: twenty + one, пишется через дефис.", uz: "21 soni: twenty + one, chiziqcha bilan yoziladi." },
            tr: { ru: "двадцать один", uz: "yigirma bir" },
            ex: "My sister is twenty-one.", exTr: { ru: "Моей сестре двадцать один год.", uz: "Opam yigirma bir yoshda." },
          },
          {
            w: "page", ipa: "/peɪdʒ/", pos: "noun",
            def: { en: "one side of paper in a book", ru: "Страница в книге или тетради. Page 45 — страница 45.", uz: "Kitob yoki daftardagi bet. Page 45 — 45-bet." },
            tr: { ru: "страница", uz: "bet, sahifa" },
            ex: "Open your books at page thirty.", exTr: { ru: "Откройте книги на странице тридцать.", uz: "Kitoblaringizning o‘ttizinchi betini oching." },
          },
          {
            w: "plus", ipa: "/plʌs/", pos: "preposition",
            def: { en: "and, + : two plus two is four", ru: "Плюс, знак +. Two plus two is four — два плюс два — четыре.", uz: "Qo‘shuv, + belgisi. Two plus two is four — ikki qo‘shuv ikki — to‘rt." },
            tr: { ru: "плюс", uz: "qo‘shuv, plyus" },
            ex: "Forty plus ten is fifty.", exTr: { ru: "Сорок плюс десять — пятьдесят.", uz: "Qirqqa o‘nni qo‘shsak, ellik bo‘ladi." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "Aziz, what page is the homework?", tr: { ru: "Азиз, на какой странице домашнее задание?", uz: "Aziz, uy vazifasi qaysi betda?" } },
          { who: "Aziz", voice: "m", text: "Page thirty.", tr: { ru: "Страница тридцать.", uz: "O‘ttizinchi bet." } },
          { who: "Olga", voice: "f", text: "Thirteen? One three?", tr: { ru: "Тринадцать? Один-три?", uz: "O‘n uchmi? Bir-uch?" } },
          { who: "Aziz", voice: "m", text: "No, thirty. Three zero.", tr: { ru: "Нет, тридцать. Три-ноль.", uz: "Yo‘q, o‘ttiz. Uch-nol." } },
          { who: "Olga", voice: "f", text: "OK, thirty. And the exercise?", tr: { ru: "Ладно, тридцать. А упражнение?", uz: "Mayli, o‘ttiz. Mashq-chi?" } },
          { who: "Aziz", voice: "m", text: "Exercise forty-five.", tr: { ru: "Упражнение сорок пять.", uz: "Qirq beshinchi mashq." } },
          { who: "Olga", voice: "f", text: "Forty-five. Thank you!", tr: { ru: "Сорок пять. Спасибо!", uz: "Qirq besh. Rahmat!" } },
        ],
      },
      {
        t: "listen",
        title: "Number bingo",
        intro: {
          en: "Listen to a teacher playing number bingo with the class. Which numbers do you hear?",
          ru: "Послушайте, как учитель играет с классом в числовое бинго. Какие числа вы слышите?",
          uz: "O‘qituvchi sinf bilan sonli bingo o‘ynayotganini tinglang. Qaysi sonlarni eshityapsiz?",
        },
        lines: [
          { who: "Teacher", voice: "m2", text: "Ready? Number one: twenty-two.", tr: { ru: "Готовы? Первое число: двадцать два.", uz: "Tayyormisiz? Birinchi son: yigirma ikki." } },
          { who: "Teacher", voice: "m2", text: "Number two: fifty. Five zero.", tr: { ru: "Второе: пятьдесят. Пять-ноль.", uz: "Ikkinchi: ellik. Besh-nol." } },
          { who: "Teacher", voice: "m2", text: "Number three: eighteen. One eight.", tr: { ru: "Третье: восемнадцать. Один-восемь.", uz: "Uchinchi: o‘n sakkiz. Bir-sakkiz." } },
          { who: "Teacher", voice: "m2", text: "Number four: ninety-nine.", tr: { ru: "Четвёртое: девяносто девять.", uz: "To‘rtinchi: to‘qson to‘qqiz." } },
          { who: "Teacher", voice: "m2", text: "Number five: a hundred!", tr: { ru: "Пятое: сто!", uz: "Beshinchi: yuz!" } },
          { who: "Sara", voice: "f2", text: "Bingo! I have twenty-two, fifty, eighteen, ninety-nine and a hundred!", tr: { ru: "Бинго! У меня двадцать два, пятьдесят, восемнадцать, девяносто девять и сто!", uz: "Bingo! Menda yigirma ikki, ellik, o‘n sakkiz, to‘qson to‘qqiz va yuz bor!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "fourty", right: "forty",
            why: {
              en: "Four has a u, but forty does not.",
              ru: "В four есть буква u, а в forty — нет. Это очень частая ошибка даже у носителей языка.",
              uz: "four so‘zida u harfi bor, forty da esa yo‘q. Bu hatto ona tili ingliz tili bo‘lganlarda ham ko‘p uchraydigan xato.",
            },
          },
          {
            wrong: "fivety", right: "fifty",
            why: {
              en: "Like fifteen: five changes to fif-.",
              ru: "Как в fifteen: five меняется на fif-. Значит, 50 = fifty.",
              uz: "fifteen dagi kabi: five so‘zi fif- ga o‘zgaradi. Demak, 50 = fifty.",
            },
          },
          {
            wrong: "twenty and five", right: "twenty-five",
            why: {
              en: "Do not put “and” between the ten and the small number. Use a hyphen.",
              ru: "Между десятками и единицами не нужно and. Пишите через дефис: twenty-five.",
              uz: "O‘nlik va birlik orasiga and qo‘yilmaydi. Chiziqcha bilan yozing: twenty-five.",
            },
          },
          {
            wrong: "Hundred students study here.", right: "A hundred students study here.",
            why: {
              en: "Say “a hundred” or “one hundred”, not just “hundred”.",
              ru: "Перед hundred нужно a или one: a hundred, one hundred. Просто hundred не говорят.",
              uz: "hundred oldidan a yoki one kerak: a hundred, one hundred. Shunchaki hundred deyilmaydi.",
            },
          },
          {
            wrong: "My brother is thirty. (He is 13.)", right: "My brother is thirteen.",
            why: {
              en: "13 is thirTEEN (strong end), 30 is THIRty (strong start). Say the strong part clearly.",
              ru: "13 — thirTEEN (ударение в конце), 30 — THIRty (ударение в начале). Чётко произносите ударную часть, иначе брату «станет» на 17 лет больше!",
              uz: "13 — thirTEEN (urg‘u oxirida), 30 — THIRty (urg‘u boshida). Urg‘uli qismni aniq ayting, aks holda akangiz 17 yoshga «katta» bo‘lib qoladi!",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-100-e1", kind: "fill",
          instr: { en: "Write the missing number as a word.", ru: "Напишите пропущенное число словом.", uz: "Tushib qolgan sonni so‘z bilan yozing." },
          prompt: "ten, twenty, thirty, ___, fifty", answer: ["forty"],
          hint: { en: "4 × 10. Careful: no u!", ru: "4 × 10. Осторожно: без u!", uz: "4 × 10. Ehtiyot bo‘ling: u siz!" },
          why: { en: "10, 20, 30, 40, 50: forty comes after thirty.", ru: "10, 20, 30, 40, 50: после thirty идёт forty.", uz: "10, 20, 30, 40, 50: thirty dan keyin forty keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-100-e2", kind: "match",
          instr: { en: "Match the words with the numbers.", ru: "Соедините слова с числами.", uz: "So‘zlarni sonlar bilan moslang." },
          pairs: [
            { en: "thirty", m: { en: "30", ru: "тридцать (30)", uz: "o‘ttiz (30)" } },
            { en: "fifty", m: { en: "50", ru: "пятьдесят (50)", uz: "ellik (50)" } },
            { en: "seventy", m: { en: "70", ru: "семьдесят (70)", uz: "yetmish (70)" } },
            { en: "ninety", m: { en: "90", ru: "девяносто (90)", uz: "to‘qson (90)" } },
            { en: "a hundred", m: { en: "100", ru: "сто (100)", uz: "yuz (100)" } },
          ],
          hint: { en: "-ty = × 10.", ru: "-ty = × 10.", uz: "-ty = × 10." },
          why: { en: "thir-ty 30, fif-ty 50, seven-ty 70, nine-ty 90, a hundred 100.", ru: "thir-ty 30, fif-ty 50, seven-ty 70, nine-ty 90, a hundred 100.", uz: "thir-ty 30, fif-ty 50, seven-ty 70, nine-ty 90, a hundred 100." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-100-e3", kind: "mc",
          instr: { en: "Choose the correct spelling.", ru: "Выберите правильное написание.", uz: "To‘g‘ri yozilishini tanlang." },
          prompt: "How do you write 40?",
          options: ["fourty", "forty", "fourteen", "fortee"], answer: 1,
          wrong: {
            0: { en: "Four has a u, but forty does not.", ru: "В four есть u, а в forty — нет.", uz: "four da u bor, forty da esa yo‘q." },
            2: { en: "Fourteen is 14.", ru: "Fourteen — это 14.", uz: "fourteen — bu 14." },
          },
          hint: { en: "No u in this word.", ru: "В этом слове нет буквы u.", uz: "Bu so‘zda u harfi yo‘q." },
          why: { en: "40 = forty: f-o-r-t-y.", ru: "40 = forty: f-o-r-t-y.", uz: "40 = forty: f-o-r-t-y." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-100-e4", kind: "mc",
          instr: CHOOSE,
          prompt: "How do you write 35?",
          options: ["thirty-five", "thirteen-five", "thirty and five", "three-five"], answer: 0,
          wrong: {
            1: { en: "Thirteen is 13. 35 starts with thirty (30).", ru: "Thirteen — это 13. Число 35 начинается с thirty (30).", uz: "thirteen — bu 13. 35 soni thirty (30) bilan boshlanadi." },
            2: { en: "No “and” in the middle: use a hyphen.", ru: "Без and в середине: нужен дефис.", uz: "O‘rtada and yo‘q: chiziqcha kerak." },
          },
          hint: { en: "Ten first (30), then the small number (5), with a hyphen.", ru: "Сначала десятки (30), потом единицы (5), через дефис.", uz: "Avval o‘nlik (30), keyin birlik (5), chiziqcha bilan." },
          why: { en: "35 = 30 + 5 = thirty-five.", ru: "35 = 30 + 5 = thirty-five.", uz: "35 = 30 + 5 = thirty-five." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-100-e5", kind: "listen",
          instr: LISTEN,
          say: "Thirty.",
          prompt: "Which number do you hear?",
          options: ["13", "30"], answer: 1,
          hint: { en: "Where is the strong part: at the start or at the end?", ru: "Где ударение: в начале или в конце?", uz: "Urg‘u qayerda: boshidami yoki oxiridami?" },
          why: { en: "THIRty: strong start, short end = 30. ThirTEEN (13) has a long, strong end.", ru: "THIRty: ударение в начале, короткий конец = 30. У thirTEEN (13) конец долгий и ударный.", uz: "THIRty: urg‘u boshida, oxiri qisqa = 30. thirTEEN (13) da oxiri cho‘ziq va urg‘uli." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-100-e6", kind: "listen",
          instr: LISTEN,
          say: "Fourteen.",
          prompt: "Which number do you hear?",
          options: ["14", "40"], answer: 0,
          hint: { en: "Listen for a long -teen at the end.", ru: "Слушайте долгое -teen в конце.", uz: "Oxiridagi cho‘ziq -teen ga quloq soling." },
          why: { en: "fourTEEN = 14. Forty (40) has a short -ty at the end.", ru: "fourTEEN = 14. У forty (40) в конце короткое -ty.", uz: "fourTEEN = 14. forty (40) oxirida qisqa -ty bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-100-e7", kind: "listen",
          instr: LISTEN,
          say: "My grandfather is seventy.",
          prompt: "How old is the grandfather?",
          options: ["7", "17", "70"], answer: 2,
          hint: { en: "Is it -teen or -ty?", ru: "Это -teen или -ty?", uz: "Bu -teen mi yoki -ty mi?" },
          why: { en: "You hear SEVenty, with a short -ty: 70.", ru: "Звучит SEVenty с коротким -ty: 70.", uz: "SEVenty eshitiladi, oxirida qisqa -ty: 70." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-100-e8", kind: "multi",
          instr: { en: "Listen to “Number bingo” again. Choose all the numbers you hear.", ru: "Послушайте «Number bingo» ещё раз. Выберите все числа, которые вы слышите.", uz: "«Number bingo» ni yana tinglang. Eshitgan barcha sonlarni tanlang." },
          prompt: "Which numbers are in the bingo game?",
          options: ["22", "15", "50", "80", "99"], answer: [0, 2, 4],
          hint: { en: "There are five numbers in the game. Three of them are here.", ru: "В игре пять чисел. Три из них есть здесь.", uz: "O‘yinda beshta son bor. Ulardan uchtasi bu yerda." },
          why: { en: "The teacher says 22, 50, 18, 99 and 100. There is no 15 and no 80 (eighteen is 18).", ru: "Учитель называет 22, 50, 18, 99 и 100. Чисел 15 и 80 нет (eighteen — это 18).", uz: "O‘qituvchi 22, 50, 18, 99 va 100 ni aytadi. 15 va 80 yo‘q (eighteen — bu 18)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-100-e9", kind: "multi",
          instr: { en: "Choose all the correct spellings.", ru: "Выберите все правильные написания.", uz: "Barcha to‘g‘ri yozilgan so‘zlarni tanlang." },
          prompt: "Which numbers are spelled correctly?",
          options: ["twenty-one", "fourty-two", "fifty-five", "ninty", "sixty-six"], answer: [0, 2, 4],
          hint: { en: "Check forty and ninety.", ru: "Проверьте forty и ninety.", uz: "forty va ninety ni tekshiring." },
          why: { en: "Correct: twenty-one, fifty-five, sixty-six. Wrong: fourty-two (forty-two), ninty (ninety).", ru: "Правильно: twenty-one, fifty-five, sixty-six. Ошибки: fourty-two (надо forty-two), ninty (надо ninety).", uz: "To‘g‘ri: twenty-one, fifty-five, sixty-six. Xato: fourty-two (forty-two bo‘lishi kerak), ninty (ninety bo‘lishi kerak)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-100-e10", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Fifty plus fifty is ___ hundred.", answer: ["a", "one"],
          tr: { ru: "Пятьдесят плюс пятьдесят — сто.", uz: "Ellikka ellikni qo‘shsak, yuz bo‘ladi." },
          hint: { en: "We don't say just “hundred”.", ru: "Просто hundred не говорят.", uz: "Shunchaki hundred deyilmaydi." },
          why: { en: "100 = a hundred or one hundred.", ru: "100 = a hundred или one hundred.", uz: "100 = a hundred yoki one hundred." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-100-e11", kind: "fix",
          instr: FIX,
          sentence: "My mother is fourty-two.", at: 3, answer: ["forty-two"],
          hint: { en: "Check the spelling of the number.", ru: "Проверьте написание числа.", uz: "Sonning yozilishini tekshiring." },
          why: { en: "Forty has no u: forty-two.", ru: "В forty нет буквы u: forty-two.", uz: "forty da u harfi yo‘q: forty-two." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-100-e12", kind: "fix",
          instr: FIX,
          sentence: "There are twenty-five student in our class.", at: 3, answer: ["students"],
          hint: { en: "Twenty-five is more than one.", ru: "Двадцать пять — это больше одного.", uz: "Yigirma besh — bu bittadan ko‘p." },
          why: { en: "After twenty-five, add -s: twenty-five students.", ru: "После twenty-five нужно -s: twenty-five students.", uz: "twenty-five dan keyin -s kerak: twenty-five students." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-100-e13", kind: "order",
          instr: ORDER,
          words: ["My", "grandfather", "is", "eighty-two"], extra: ["have"],
          tr: { ru: "Моему дедушке восемьдесят два года.", uz: "Bobom sakson ikki yoshda." },
          hint: { en: "For age we use is. One word is extra.", ru: "Для возраста используем is. Одно слово лишнее.", uz: "Yosh uchun is ishlatamiz. Bitta so‘z ortiqcha." },
          why: { en: "My grandfather is eighty-two. We use be (is), not have, for age.", ru: "My grandfather is eighty-two. Для возраста — глагол be (is), а не have.", uz: "My grandfather is eighty-two. Yosh uchun have emas, be (is) fe’li ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-100-e14", kind: "dict",
          instr: { en: "Listen and write the number as a word.", ru: "Послушайте и напишите число словом.", uz: "Tinglang va sonni so‘z bilan yozing." },
          say: "Sixty-six.",
          answer: ["Sixty-six."],
          hint: { en: "Two words with a hyphen.", ru: "Два слова через дефис.", uz: "Chiziqcha bilan ikki so‘z." },
          why: { en: "66 = sixty-six, with a hyphen.", ru: "66 = sixty-six, через дефис.", uz: "66 = sixty-six, chiziqcha bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-100-e15", kind: "dict",
          instr: DICT,
          say: "Open your books at page ninety-one.",
          answer: ["Open your books at page ninety-one.", "Open your books at page 91."],
          hint: { en: "Six words. The number has a hyphen.", ru: "Шесть слов. Число пишется через дефис.", uz: "Oltita so‘z. Son chiziqcha bilan yoziladi." },
          why: { en: "Page ninety-one = page 91.", ru: "Page ninety-one = страница 91.", uz: "Page ninety-one = 91-bet." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-100-e16", kind: "listen",
          instr: LISTEN,
          say: "Ninety-eight, ninety-nine, a hundred!",
          prompt: "What is the last number?",
          options: ["90", "99", "100"], answer: 2,
          hint: { en: "Listen to the end.", ru: "Слушайте конец.", uz: "Oxiriga quloq soling." },
          why: { en: "The last number is a hundred, 100.", ru: "Последнее число — a hundred, 100.", uz: "Oxirgi son — a hundred, 100." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Make the strong part strong: thirTEEN — THIRty.",
          ru: "Послушайте и повторите. Выделяйте ударную часть: thirTEEN — THIRty.",
          uz: "Tinglang va takrorlang. Urg‘uli qismni ajratib ayting: thirTEEN — THIRty.",
        },
        lines: [
          { voice: "f", text: "Twenty, thirty, forty, fifty.", tr: { ru: "Двадцать, тридцать, сорок, пятьдесят.", uz: "Yigirma, o‘ttiz, qirq, ellik." } },
          { voice: "m", text: "Sixty, seventy, eighty, ninety, a hundred.", tr: { ru: "Шестьдесят, семьдесят, восемьдесят, девяносто, сто.", uz: "Oltmish, yetmish, sakson, to‘qson, yuz." } },
          { voice: "f2", text: "Thirteen, thirty. Fourteen, forty.", tr: { ru: "Тринадцать, тридцать. Четырнадцать, сорок.", uz: "O‘n uch, o‘ttiz. O‘n to‘rt, qirq." } },
          { voice: "m2", text: "Fifteen, fifty. Sixteen, sixty.", tr: { ru: "Пятнадцать, пятьдесят. Шестнадцать, шестьдесят.", uz: "O‘n besh, ellik. O‘n olti, oltmish." } },
          { voice: "f", text: "Twenty-one, forty-five, ninety-nine.", tr: { ru: "Двадцать один, сорок пять, девяносто девять.", uz: "Yigirma bir, qirq besh, to‘qson to‘qqiz." } },
        ],
      },
      {
        t: "write", min: 12,
        prompt: {
          en: "Write 3–4 sentences with big numbers: the ages of people in your family and your flat or house number. Write the numbers as words.",
          ru: "Напишите 3–4 предложения с большими числами: возраст членов вашей семьи и номер вашей квартиры или дома. Пишите числа словами.",
          uz: "Katta sonlar bilan 3–4 ta gap yozing: oila a’zolaringizning yoshi va xonadoningiz yoki uyingiz raqami. Sonlarni so‘z bilan yozing.",
        },
        tips: [
          { en: "Use a hyphen: forty-five.", ru: "Ставьте дефис: forty-five.", uz: "Chiziqcha qo‘ying: forty-five." },
          { en: "For age: My father is forty-five. (not “has”)", ru: "Для возраста: My father is forty-five. (не has)", uz: "Yosh uchun: My father is forty-five. (has emas)" },
        ],
        model: "My father is forty-five. My mother is forty-two. My grandmother is seventy-one. Our flat is number thirty-six.",
        modelTr: {
          ru: "Моему папе сорок пять лет. Моей маме сорок два. Моей бабушке семьдесят один. Наша квартира — номер тридцать шесть.",
          uz: "Dadam qirq besh yoshda. Onam qirq ikki yoshda. Buvim yetmish bir yoshda. Bizning xonadonimiz — o‘ttiz oltinchi raqamli.",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-numbers-100-q1", kind: "listen",
        instr: LISTEN,
        say: "Fifty.",
        prompt: "Which number do you hear?",
        options: ["15", "50"], answer: 1,
        hint: { en: "Strong start or strong end?", ru: "Ударение в начале или в конце?", uz: "Urg‘u boshidami yoki oxiridami?" },
        why: { en: "FIFty, strong start, short -ty = 50.", ru: "FIFty, ударение в начале, короткое -ty = 50.", uz: "FIFty, urg‘u boshida, qisqa -ty = 50." },
      },
      {
        id: "prea1-numbers-100-q2", kind: "mc",
        instr: { en: "Choose the correct spelling.", ru: "Выберите правильное написание.", uz: "To‘g‘ri yozilishini tanlang." },
        prompt: "How do you write 90?",
        options: ["ninty", "ninety", "nineteen"], answer: 1,
        hint: { en: "nine + ty: keep the e.", ru: "nine + ty: буква e остаётся.", uz: "nine + ty: e harfi qoladi." },
        why: { en: "90 = ninety. Nineteen is 19.", ru: "90 = ninety. Nineteen — это 19.", uz: "90 = ninety. nineteen — bu 19." },
      },
      {
        id: "prea1-numbers-100-q3", kind: "fill",
        instr: { en: "Write the number as a word.", ru: "Напишите число словом.", uz: "Sonni so‘z bilan yozing." },
        prompt: "70 = ___", answer: ["seventy"],
        hint: { en: "seven + ty", ru: "seven + ty", uz: "seven + ty" },
        why: { en: "70 = seventy.", ru: "70 = seventy.", uz: "70 = seventy." },
      },
      {
        id: "prea1-numbers-100-q4", kind: "fix",
        instr: FIX,
        sentence: "There are a hundreds pages in this book.", at: 3, answer: ["hundred"],
        hint: { en: "a + one hundred.", ru: "a — значит одна сотня.", uz: "a — bitta yuz degani." },
        why: { en: "a hundred, without -s.", ru: "a hundred — без -s.", uz: "a hundred — -s siz." },
      },
      {
        id: "prea1-numbers-100-q5", kind: "order",
        instr: ORDER,
        words: ["My", "sister", "is", "twenty-three"], extra: ["has"],
        tr: { ru: "Моей сестре двадцать три года.", uz: "Opam yigirma uch yoshda." },
        hint: { en: "Age: is + number. One word is extra.", ru: "Возраст: is + число. Одно слово лишнее.", uz: "Yosh: is + son. Bitta so‘z ortiqcha." },
        why: { en: "My sister is twenty-three. Age uses is, not has.", ru: "My sister is twenty-three. Возраст — с is, а не has.", uz: "My sister is twenty-three. Yosh is bilan aytiladi, has bilan emas." },
      },
    ],
  },
  {
    id: "prea1-age-phone", level: "prea1", unit: "prea1-u2", title: "Age and phone numbers", mins: 15,
    skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to ask and say how old someone is, and give and understand a phone number.",
      ru: "Вы сможете спросить и сказать, сколько кому лет, а также продиктовать и понять номер телефона.",
      uz: "Siz kimningdir yoshini so‘ray va ayta olasiz, shuningdek telefon raqamini ayta va tushuna olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How old are you? — I'm 12.", ru: "How old are you? — I'm 12.", uz: "How old are you? — I'm 12." },
        body: {
          en: "To ask about age, say: How old are you? Answer with be (am / is / are) and a number: I'm 12. You can add “years old”: I'm 12 years old. In English we do NOT use “have” for age.",
          ru: "Чтобы спросить о возрасте, говорят: How old are you? — дословно «Насколько ты старый?», а по смыслу «Сколько тебе лет?». Отвечают с глаголом be (am / is / are) и числом: I'm 12 — «Мне 12». Можно добавить years old: I'm 12 years old. Важно: в английском возраст НЕ «имеют» — глагол have здесь не используется. И не переводите дословно «Сколько тебе лет?» как «How many years…?».",
          uz: "Yoshni so‘rash uchun How old are you? deyiladi — so‘zma-so‘z «Qanchalik qarisan?», ma’nosi esa «Necha yoshdasan?». Javob be fe’li (am / is / are) va son bilan beriladi: I'm 12 — «Men 12 yoshdaman». years old qo‘shish ham mumkin: I'm 12 years old. Muhim: ingliz tilida yosh uchun have fe’li ishlatilmaydi. «Necha yosh?» ni so‘zma-so‘z «How many years…?» deb tarjima qilmang.",
        },
        rules: [
          { en: "How old are you? — I'm 12. / I'm 12 years old. / Twelve.", ru: "How old are you? — I'm 12. / I'm 12 years old. / Twelve. (Все три ответа правильные.)", uz: "How old are you? — I'm 12. / I'm 12 years old. / Twelve. (Uchala javob ham to‘g‘ri.)" },
          { en: "How old is your brother? — He's 9. · How old is your sister? — She's 15.", ru: "How old is your brother? — He's 9. (Ему 9.) · How old is your sister? — She's 15. (Ей 15.)", uz: "How old is your brother? — He's 9. (U 9 yoshda.) · How old is your sister? — She's 15. (U 15 yoshda.)" },
          { en: "Use be, not have: I'm 12. NOT: I have 12 years.", ru: "Используйте be, а не have: I'm 12. НЕЛЬЗЯ: I have 12 years.", uz: "have emas, be ishlating: I'm 12. XATO: I have 12 years." },
          { en: "years old with -s (2, 3, 12 years old), but one year old. Don't stop at “years”: I'm 12 years. is wrong.", ru: "years old с -s (2, 3, 12 years old), но one year old. И не обрывайте фразу: «I'm 12 years.» — ошибка, нужно old.", uz: "years old -s bilan (2, 3, 12 years old), lekin one year old. Gapni yarim qoldirmang: «I'm 12 years.» — xato, old kerak." },
        ],
        pattern: "I'm / He's / She's + number (+ years old)",
      },
      {
        t: "explain",
        head: { en: "Phone numbers: one digit at a time", ru: "Номер телефона: по одной цифре", uz: "Telefon raqami: har bir raqam alohida" },
        body: {
          en: "Say a phone number one digit at a time, in small groups, with a short pause between the groups. For 0, people often say “oh”, like the letter O. For two same digits together, say “double”: 55 = double five.",
          ru: "Номер телефона по-английски читают по одной цифре, небольшими группами, с маленькой паузой между группами. Не говорят «девяносто, сто двадцать три…», как часто делают в русском. Вместо 0 обычно говорят «oh» — как букву O. Две одинаковые цифры подряд — double: 55 = double five («двойная пятёрка»).",
          uz: "Ingliz tilida telefon raqami har bir raqam alohida, kichik guruhlarda, guruhlar orasida qisqa pauza bilan o‘qiladi. O‘zbek tilidagidek «to‘qson, bir yuz yigirma uch…» deyilmaydi. 0 o‘rniga odatda O harfi kabi «oh» deyiladi. Ketma-ket ikkita bir xil raqam — double: 55 = double five («qo‘sh besh»).",
        },
        rules: [
          { en: "90 123 45 67 = nine oh · one two three · four five · six seven", ru: "90 123 45 67 = nine oh · one two three · four five · six seven", uz: "90 123 45 67 = nine oh · one two three · four five · six seven" },
          { en: "0 = oh (or zero). 33 = double three (or three three).", ru: "0 = oh (или zero). 33 = double three (или three three).", uz: "0 = oh (yoki zero). 33 = double three (yoki three three)." },
          { en: "Ask: What's your phone number? Answer: It's … / My number is …", ru: "Вопрос: What's your phone number? Ответ: It's … / My number is …", uz: "Savol: What's your phone number? Javob: It's … / My number is …" },
          { en: "Didn't hear? Say: Sorry? Can you say that again, please? / Slowly, please.", ru: "Не расслышали? Скажите: Sorry? Can you say that again, please? (Повторите, пожалуйста.) / Slowly, please. (Помедленнее, пожалуйста.)", uz: "Eshitmay qoldingizmi? Ayting: Sorry? Can you say that again, please? (Iltimos, qaytaring.) / Slowly, please. (Sekinroq, iltimos.)" },
          { en: "Only phone numbers go digit by digit. Ages, pages and prices are whole numbers: I'm forty-five, not “four five”.", ru: "По одной цифре читают только номера телефонов. Возраст, страницы, цены — целым числом: I'm forty-five, а не «four five».", uz: "Faqat telefon raqamlari raqamma-raqam o‘qiladi. Yosh, bet, narx — butun son bilan: I'm forty-five, «four five» emas." },
        ],
        pattern: "What's your phone number? — It's nine oh, one two three …",
      },
      {
        t: "examples",
        items: [
          { en: "How old are you? — I'm twelve.", hl: "How old are you?", tr: { ru: "Сколько тебе лет? — Мне двенадцать.", uz: "Necha yoshdasan? — O‘n ikki yoshdaman." } },
          { en: "I'm fifteen years old.", hl: "years old", tr: { ru: "Мне пятнадцать лет.", uz: "Men o‘n besh yoshdaman." } },
          { en: "How old is your sister? — She's eight.", hl: "How old is", tr: { ru: "Сколько лет твоей сестре? — Восемь.", uz: "Singling necha yoshda? — Sakkiz yoshda." } },
          {
            en: "My grandfather is seventy-two.", hl: "is seventy-two",
            tr: { ru: "Моему дедушке семьдесят два года.", uz: "Bobom yetmish ikki yoshda." },
            note: { en: "You can say the age without “years old”.", ru: "Возраст можно назвать и без years old.", uz: "Yoshni years old siz ham aytish mumkin." },
          },
          {
            en: "My baby brother is one year old.", hl: "one year old",
            tr: { ru: "Моему маленькому братику один год.", uz: "Kichkina ukam bir yoshda." },
            note: { en: "one year — no -s.", ru: "one year — без -s.", uz: "one year — -s siz." },
          },
          { en: "Is Tom ten? — No, he's eleven.", hl: "he's eleven", tr: { ru: "Тому десять? — Нет, ему одиннадцать.", uz: "Tom o‘n yoshdami? — Yo‘q, u o‘n bir yoshda." } },
          { en: "What's your phone number?", hl: "phone number", tr: { ru: "Какой у тебя номер телефона?", uz: "Telefon raqaming qanday?" } },
          {
            en: "It's nine oh, one two three, four five, six seven.", hl: "nine oh",
            tr: { ru: "Девять-ноль, один-два-три, четыре-пять, шесть-семь.", uz: "To‘qqiz-nol, bir-ikki-uch, to‘rt-besh, olti-yetti." },
            note: { en: "oh = 0", ru: "oh = 0 (ноль).", uz: "oh = 0 (nol)." },
          },
          { en: "My number is nine one, double five, two oh, eight six.", hl: "double five", tr: { ru: "Мой номер: девять-один, пять-пять, два-ноль, восемь-шесть.", uz: "Mening raqamim: to‘qqiz-bir, besh-besh, ikki-nol, sakkiz-olti." } },
          { en: "Sorry? Can you say that again, please?", hl: "say that again", tr: { ru: "Простите? Можете повторить, пожалуйста?", uz: "Kechirasiz? Iltimos, qaytarib ayta olasizmi?" } },
          { en: "Slowly, please!", hl: "Slowly", tr: { ru: "Помедленнее, пожалуйста!", uz: "Sekinroq, iltimos!" } },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "how old", ipa: "/ˌhaʊ ˈəʊld/", pos: "phrase",
            def: { en: "a question about age: How old are you?", ru: "Вопрос о возрасте: How old are you? — Сколько тебе лет?", uz: "Yosh haqidagi savol: How old are you? — Necha yoshdasan?" },
            tr: { ru: "сколько лет", uz: "necha yosh" },
            ex: "How old is your brother?", exTr: { ru: "Сколько лет твоему брату?", uz: "Ukang necha yoshda?" },
          },
          {
            w: "years old", ipa: "/ˈjɪəz ˌəʊld/", pos: "phrase",
            def: { en: "we put it after the number in an age: 12 years old", ru: "Ставится после числа, когда говорим о возрасте: 12 years old — «12 лет». Можно и не добавлять.", uz: "Yosh haqida gapirganda sondan keyin qo‘yiladi: 12 years old — «12 yosh». Qo‘shmaslik ham mumkin." },
            tr: { ru: "… лет (о возрасте)", uz: "… yoshda" },
            ex: "I'm fourteen years old.", exTr: { ru: "Мне четырнадцать лет.", uz: "Men o‘n to‘rt yoshdaman." },
          },
          {
            w: "age", ipa: "/eɪdʒ/", pos: "noun",
            def: { en: "how many years old a person is", ru: "Возраст — сколько человеку лет. В анкетах часто пишут: Age: 13.", uz: "Yosh — odamning necha yoshdaligi. Anketalarda ko‘pincha Age: 13 deb yoziladi." },
            tr: { ru: "возраст", uz: "yosh" },
            ex: "Name: Timur. Age: 13.", exTr: { ru: "Имя: Тимур. Возраст: 13.", uz: "Ism: Timur. Yosh: 13." },
          },
          {
            w: "phone", ipa: "/fəʊn/", pos: "noun",
            def: { en: "a thing you use to call people", ru: "Телефон — то, по чему звонят людям. Ph читается как f.", uz: "Telefon — odamlarga qo‘ng‘iroq qilinadigan narsa. ph f deb o‘qiladi." },
            tr: { ru: "телефон", uz: "telefon" },
            ex: "My phone is in my bag.", exTr: { ru: "Мой телефон в сумке.", uz: "Telefonim sumkamda." },
          },
          {
            w: "phone number", ipa: "/ˈfəʊn ˌnʌm.bə/", pos: "noun",
            def: { en: "the numbers you use to call a person", ru: "Номер телефона. Спрашивают: What's your phone number?", uz: "Telefon raqami. So‘raladi: What's your phone number?" },
            tr: { ru: "номер телефона", uz: "telefon raqami" },
            ex: "What's your phone number?", exTr: { ru: "Какой у тебя номер телефона?", uz: "Telefon raqaming qanday?" },
          },
          {
            w: "oh", ipa: "/əʊ/", pos: "number",
            def: { en: "how we often say 0 in phone numbers", ru: "Так часто называют 0 в номерах телефонов — как букву O.", uz: "Telefon raqamlarida 0 ko‘pincha shunday — O harfi kabi aytiladi." },
            tr: { ru: "ноль (в номерах)", uz: "nol (raqamlarda)" },
            ex: "It's nine oh, five five.", exTr: { ru: "Девять-ноль, пять-пять.", uz: "To‘qqiz-nol, besh-besh." },
          },
          {
            w: "double", ipa: "/ˈdʌb.əl/", pos: "adjective",
            def: { en: "two of the same: 77 = double seven", ru: "Двойной: так говорят о двух одинаковых цифрах подряд. 77 = double seven.", uz: "Qo‘sh: ketma-ket ikkita bir xil raqam haqida shunday deyiladi. 77 = double seven." },
            tr: { ru: "двойной", uz: "qo‘sh" },
            ex: "My number ends in double seven.", exTr: { ru: "Мой номер заканчивается на две семёрки.", uz: "Mening raqamim ikkita yetti bilan tugaydi." },
          },
          {
            w: "again", ipa: "/əˈɡen/", pos: "adverb",
            def: { en: "one more time", ru: "Ещё раз, снова. Can you say that again? — Можете повторить?", uz: "Yana bir marta, qaytadan. Can you say that again? — Qaytarib ayta olasizmi?" },
            tr: { ru: "снова, ещё раз", uz: "yana, qaytadan" },
            ex: "Can you say that again, please?", exTr: { ru: "Можете повторить, пожалуйста?", uz: "Iltimos, qaytarib ayta olasizmi?" },
          },
          {
            w: "call", ipa: "/kɔːl/", pos: "verb",
            def: { en: "to talk to someone on the phone", ru: "Звонить по телефону. Call me! — Позвони мне!", uz: "Telefon qilmoq, qo‘ng‘iroq qilmoq. Call me! — Menga qo‘ng‘iroq qil!" },
            tr: { ru: "звонить", uz: "qo‘ng‘iroq qilmoq" },
            ex: "Call me tomorrow!", exTr: { ru: "Позвони мне завтра!", uz: "Ertaga menga qo‘ng‘iroq qil!" },
          },
          {
            w: "slowly", ipa: "/ˈsləʊ.li/", pos: "adverb",
            def: { en: "not fast", ru: "Медленно, не быстро. Slowly, please! — Помедленнее, пожалуйста!", uz: "Sekin, tez emas. Slowly, please! — Sekinroq, iltimos!" },
            tr: { ru: "медленно", uz: "sekin" },
            ex: "Please say the number slowly.", exTr: { ru: "Пожалуйста, назовите номер медленно.", uz: "Iltimos, raqamni sekin ayting." },
          },
        ],
      },
      {
        t: "listen",
        title: "At the sports club",
        intro: {
          en: "Timur wants to join a sports club. Listen to him and the woman at the desk. How old is Timur? What is his phone number?",
          ru: "Тимур хочет записаться в спортивный клуб. Послушайте его разговор с администратором. Сколько Тимуру лет? Какой у него номер телефона?",
          uz: "Timur sport klubiga yozilmoqchi. Uning administrator bilan suhbatini tinglang. Timur necha yoshda? Uning telefon raqami qanday?",
        },
        lines: [
          { who: "Woman", voice: "f", text: "Hello! What's your name?", tr: { ru: "Здравствуй! Как тебя зовут?", uz: "Salom! Isming nima?" } },
          { who: "Timur", voice: "m", text: "Timur Karimov.", tr: { ru: "Тимур Каримов.", uz: "Timur Karimov." } },
          { who: "Woman", voice: "f", text: "How old are you, Timur?", tr: { ru: "Сколько тебе лет, Тимур?", uz: "Necha yoshdasan, Timur?" } },
          { who: "Timur", voice: "m", text: "I'm thirteen.", tr: { ru: "Мне тринадцать.", uz: "O‘n uch yoshdaman." } },
          { who: "Woman", voice: "f", text: "And what's your phone number?", tr: { ru: "А какой у тебя номер телефона?", uz: "Telefon raqaming-chi?" } },
          { who: "Timur", voice: "m", text: "It's nine oh, three four five, double six, two one.", tr: { ru: "Девять-ноль, три-четыре-пять, шесть-шесть, два-один.", uz: "To‘qqiz-nol, uch-to‘rt-besh, olti-olti, ikki-bir." } },
          { who: "Woman", voice: "f", text: "Sorry, slowly, please.", tr: { ru: "Извини, помедленнее, пожалуйста.", uz: "Kechirasan, sekinroq, iltimos." } },
          { who: "Timur", voice: "m", text: "Nine oh … three four five … double six … two one.", tr: { ru: "Девять-ноль … три-четыре-пять … шесть-шесть … два-один.", uz: "To‘qqiz-nol … uch-to‘rt-besh … olti-olti … ikki-bir." } },
          { who: "Woman", voice: "f", text: "Thank you, Timur. See you on Monday!", tr: { ru: "Спасибо, Тимур. До понедельника!", uz: "Rahmat, Timur. Dushanba kuni ko‘rishamiz!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I have 12 years.", right: "I'm 12 years old.",
            why: {
              en: "In English we use be for age: I'm 12. Do not use have.",
              ru: "В английском возраст выражают глаголом to be: I'm 12 (дословно «я есть 12»). Глагол have («иметь») здесь не используется.",
              uz: "Ingliz tilida yosh to be fe’li bilan aytiladi: I'm 12. Bu yerda have («ega bo‘lmoq») fe’li ishlatilmaydi.",
            },
          },
          {
            wrong: "How many years do you have?", right: "How old are you?",
            why: {
              en: "The question about age is How old…?",
              ru: "Не переводите «Сколько тебе лет?» дословно. Вопрос о возрасте — только How old are you?",
              uz: "«Necha yoshdasan?» ni so‘zma-so‘z tarjima qilmang. Yosh haqidagi savol — faqat How old are you?",
            },
          },
          {
            wrong: "I'm 12 year old.", right: "I'm 12 years old.",
            why: {
              en: "For more than one year, add -s: years. Only “one year old” has no -s.",
              ru: "Если лет больше одного, нужно years с окончанием -s. Без -s только one year old.",
              uz: "Bir yildan ortiq bo‘lsa, years (-s qo‘shimchasi bilan) ishlatiladi. Faqat one year old -s siz.",
            },
          },
          {
            wrong: "I'm 12 years.", right: "I'm 12. / I'm 12 years old.",
            why: {
              en: "Say “I'm 12” or “I'm 12 years old”. “I'm 12 years” is not finished.",
              ru: "Скажите I'm 12 или I'm 12 years old. Фраза «I'm 12 years» без old — незаконченная.",
              uz: "I'm 12 yoki I'm 12 years old deng. old siz «I'm 12 years» — tugallanmagan gap.",
            },
          },
          {
            wrong: "He 10.", right: "He's 10.",
            why: {
              en: "English needs a verb: He is (He's) 10.",
              ru: "В русском говорят «Ему 10» без глагола, но в английском нужен глагол be: He is 10 / He's 10.",
              uz: "O‘zbek tilida «U 10 yoshda» deymiz, alohida fe’l yo‘q. Ingliz tilida esa be fe’li kerak: He is 10 / He's 10.",
            },
          },
          {
            wrong: "My number is ninety, one hundred twenty-three …", right: "My number is nine oh, one two three …",
            why: {
              en: "Say phone numbers one digit at a time.",
              ru: "Номера телефонов по-английски читают по одной цифре, а не большими числами.",
              uz: "Ingliz tilida telefon raqamlari katta sonlar bilan emas, har bir raqam alohida o‘qiladi.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-age-phone-e1", kind: "mc",
          instr: CHOOSE,
          prompt: "How old are you?",
          options: ["I'm eleven.", "I have eleven years.", "I eleven."], answer: 0,
          wrong: {
            1: { en: "We don't use have for age.", ru: "Для возраста have не используют.", uz: "Yosh uchun have ishlatilmaydi." },
            2: { en: "The verb is missing: I'm = I am.", ru: "Пропущен глагол: нужно I'm = I am.", uz: "Fe’l tushib qolgan: I'm = I am kerak." },
          },
          hint: { en: "Use am (I'm).", ru: "Используйте am (I'm).", uz: "am (I'm) ni ishlating." },
          why: { en: "I'm eleven. Age = be + number.", ru: "I'm eleven. Возраст = be + число.", uz: "I'm eleven. Yosh = be + son." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-age-phone-e2", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
          prompt: "How ___ are you? — I'm 14.", answer: ["old"],
          tr: { ru: "Сколько тебе лет? — Мне 14.", uz: "Necha yoshdasan? — 14 yoshdaman." },
          hint: { en: "This word is also in “… years old”.", ru: "Это слово есть и в выражении «… years old».", uz: "Bu so‘z «… years old» iborasida ham bor." },
          why: { en: "We ask about age like this: How old are you?", ru: "Возраст спрашивают вопросом How old are you?", uz: "Yosh How old are you? savoli bilan so‘raladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-age-phone-e3", kind: "match",
          instr: { en: "Match the English with the meaning.", ru: "Соедините английские слова с их значением.", uz: "Inglizcha so‘zlarni ma’nosi bilan moslang." },
          pairs: [
            { en: "oh", m: { en: "0 in a phone number", ru: "0 в номере телефона", uz: "telefon raqamidagi 0" } },
            { en: "double five", m: { en: "55", ru: "55 (две пятёрки)", uz: "55 (ikkita besh)" } },
            { en: "How old are you?", m: { en: "a question about age", ru: "Сколько тебе лет?", uz: "Necha yoshdasan?" } },
            { en: "Slowly, please.", m: { en: "not fast, please", ru: "Помедленнее, пожалуйста.", uz: "Sekinroq, iltimos." } },
            { en: "again", m: { en: "one more time", ru: "ещё раз", uz: "yana bir marta" } },
          ],
          hint: { en: "Think about phone calls.", ru: "Подумайте о телефонном разговоре.", uz: "Telefondagi suhbat haqida o‘ylang." },
          why: { en: "oh = 0, double five = 55, How old are you? = age, Slowly = not fast, again = one more time.", ru: "oh = 0, double five = 55, How old are you? = «Сколько тебе лет?», Slowly = медленно, again = ещё раз.", uz: "oh = 0, double five = 55, How old are you? = «Necha yoshdasan?», Slowly = sekin, again = yana bir marta." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-age-phone-e4", kind: "listen",
          instr: LISTEN,
          say: "I'm sixteen years old.",
          prompt: "How old is the speaker?",
          options: ["6", "16", "60"], answer: 1,
          hint: { en: "Listen for -teen.", ru: "Слушайте -teen.", uz: "-teen ga quloq soling." },
          why: { en: "sixTEEN = 16.", ru: "sixTEEN = 16.", uz: "sixTEEN = 16." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-age-phone-e5", kind: "listen",
          instr: { en: "Listen and choose the phone number you hear.", ru: "Послушайте и выберите номер телефона, который вы услышали.", uz: "Tinglang va eshitgan telefon raqamingizni tanlang." },
          say: "My phone number is nine three, four oh seven, one eight, six two.",
          prompt: "What is the phone number?",
          options: ["93 470 18 62", "93 407 18 62", "39 407 18 62", "93 407 80 62"], answer: 1,
          hint: { en: "Remember: “oh” means 0.", ru: "Помните: «oh» — это 0.", uz: "Esda tuting: «oh» — bu 0." },
          why: { en: "nine three = 93, four oh seven = 407, one eight = 18, six two = 62.", ru: "Мы слышим: nine three = 93, four oh seven = 407, one eight = 18, six two = 62.", uz: "Eshitganimiz: nine three = 93, four oh seven = 407, one eight = 18, six two = 62." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-age-phone-e6", kind: "listen",
          instr: { en: "Listen and choose the phone number you hear.", ru: "Послушайте и выберите номер телефона, который вы услышали.", uz: "Tinglang va eshitgan telefon raqamingizni tanlang." },
          say: "It's nine one, double five, three oh, double eight.",
          prompt: "What is the phone number?",
          options: ["91 55 30 88", "91 5 30 8", "91 55 13 88", "19 55 30 88"], answer: 0,
          hint: { en: "double = two of the same number.", ru: "double = две одинаковые цифры.", uz: "double = ikkita bir xil raqam." },
          why: { en: "nine one = 91, double five = 55, three oh = 30, double eight = 88.", ru: "nine one = 91, double five = 55, three oh = 30, double eight = 88.", uz: "nine one = 91, double five = 55, three oh = 30, double eight = 88." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-age-phone-e7", kind: "mc",
          instr: { en: "Listen to “At the sports club” again and choose the answer.", ru: "Послушайте «At the sports club» ещё раз и выберите ответ.", uz: "«At the sports club» ni yana tinglang va javobni tanlang." },
          prompt: "How old is Timur?",
          options: ["3", "13", "30"], answer: 1,
          hint: { en: "He says: I'm thir…", ru: "Он говорит: I'm thir…", uz: "U aytadi: I'm thir…" },
          why: { en: "Timur says “I'm thirteen”: 13.", ru: "Тимур говорит «I'm thirteen» — ему 13.", uz: "Timur «I'm thirteen» deydi — u 13 yoshda." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-age-phone-e8", kind: "fill",
          instr: { en: "Listen to “At the sports club” again. Write the missing digits.", ru: "Послушайте «At the sports club» ещё раз. Впишите пропущенные цифры.", uz: "«At the sports club» ni yana tinglang. Tushib qolgan raqamlarni yozing." },
          prompt: "Timur's phone number: 90 345 ___ 21", answer: ["66", "double six"],
          hint: { en: "Timur says “double …”.", ru: "Тимур говорит «double …».", uz: "Timur «double …» deydi." },
          why: { en: "nine oh = 90, three four five = 345, double six = 66, two one = 21.", ru: "nine oh = 90, three four five = 345, double six = 66, two one = 21.", uz: "nine oh = 90, three four five = 345, double six = 66, two one = 21." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-age-phone-e9", kind: "multi",
          instr: { en: "Choose all the correct answers.", ru: "Выберите все правильные ответы.", uz: "Barcha to‘g‘ri javoblarni tanlang." },
          prompt: "How old are you?",
          options: ["I'm ten.", "I'm ten years old.", "I have ten years.", "I'm ten years.", "Ten."], answer: [0, 1, 4],
          hint: { en: "Three answers are correct. No have, and don't stop at “years”.", ru: "Правильных ответов три. Без have, и нельзя обрывать на years.", uz: "Uchta javob to‘g‘ri. have siz, years da to‘xtab qolmang." },
          why: { en: "Correct: I'm ten. / I'm ten years old. / Ten. Wrong: I have ten years. / I'm ten years.", ru: "Правильно: I'm ten. / I'm ten years old. / Ten. Неправильно: I have ten years. / I'm ten years.", uz: "To‘g‘ri: I'm ten. / I'm ten years old. / Ten. Noto‘g‘ri: I have ten years. / I'm ten years." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-age-phone-e10", kind: "mc",
          instr: CHOOSE,
          prompt: "Which sentence is correct?",
          options: ["He's forty.", "He forty.", "He has forty years."], answer: 0,
          wrong: {
            1: { en: "The verb is missing: He's = He is.", ru: "Пропущен глагол: He's = He is.", uz: "Fe’l tushib qolgan: He's = He is." },
            2: { en: "We don't use have/has for age.", ru: "Для возраста have/has не используют.", uz: "Yosh uchun have/has ishlatilmaydi." },
          },
          hint: { en: "He + is + number.", ru: "He + is + число.", uz: "He + is + son." },
          why: { en: "He's forty. = He is 40.", ru: "He's forty. = Ему 40.", uz: "He's forty. = U 40 yoshda." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-age-phone-e11", kind: "order",
          instr: ORDER_Q,
          words: ["How", "old", "is", "your", "brother"], extra: ["many"],
          tr: { ru: "Сколько лет твоему брату?", uz: "Ukang necha yoshda?" },
          hint: { en: "Start with How. One word is extra.", ru: "Начните с How. Одно слово лишнее.", uz: "How bilan boshlang. Bitta so‘z ortiqcha." },
          why: { en: "How old is your brother? — How old + is + person.", ru: "How old is your brother? — How old + is + человек.", uz: "How old is your brother? — How old + is + odam." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-age-phone-e12", kind: "order",
          instr: ORDER,
          words: ["My", "sister", "is", "nine", "years", "old"], extra: ["has"],
          tr: { ru: "Моей сестре девять лет.", uz: "Singlim to‘qqiz yoshda." },
          hint: { en: "Age: is + number + years old. One word is extra.", ru: "Возраст: is + число + years old. Одно слово лишнее.", uz: "Yosh: is + son + years old. Bitta so‘z ortiqcha." },
          why: { en: "My sister is nine years old. Use is, not has.", ru: "My sister is nine years old. Нужно is, а не has.", uz: "My sister is nine years old. has emas, is kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-age-phone-e13", kind: "fix",
          instr: FIX,
          sentence: "I am thirteen year old.", at: 3, answer: ["years"],
          hint: { en: "Thirteen is more than one.", ru: "Тринадцать — больше одного.", uz: "O‘n uch — bittadan ko‘p." },
          why: { en: "thirteen years old, with -s.", ru: "thirteen years old — с -s.", uz: "thirteen years old — -s bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-age-phone-e14", kind: "fix",
          instr: FIX,
          sentence: "What old are you?", at: 0, answer: ["How"],
          hint: { en: "The question word is wrong.", ru: "Неправильное вопросительное слово.", uz: "So‘roq so‘zi noto‘g‘ri." },
          why: { en: "The age question is How old are you?", ru: "Вопрос о возрасте — How old are you?", uz: "Yosh haqidagi savol — How old are you?" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-age-phone-e15", kind: "dict",
          instr: { en: "Listen and write the phone number in digits.", ru: "Послушайте и запишите номер телефона цифрами.", uz: "Tinglang va telefon raqamini raqamlar bilan yozing." },
          say: "Nine oh, double four, seven one.",
          answer: ["90 44 71", "904471", "90-44-71", "Nine oh, double four, seven one."],
          hint: { en: "oh = 0, double four = 44. Six digits.", ru: "oh = 0, double four = 44. Всего шесть цифр.", uz: "oh = 0, double four = 44. Jami oltita raqam." },
          why: { en: "nine oh = 90, double four = 44, seven one = 71: 90 44 71.", ru: "nine oh = 90, double four = 44, seven one = 71: 90 44 71.", uz: "nine oh = 90, double four = 44, seven one = 71: 90 44 71." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-age-phone-e16", kind: "dict",
          instr: DICT,
          say: "Can you say that again, please?",
          answer: ["Can you say that again, please?", "Can you say that again please?"],
          hint: { en: "Seven words. It's a polite question.", ru: "Семь слов. Это вежливый вопрос.", uz: "Yettita so‘z. Bu xushmuomala savol." },
          why: { en: "Can you say that again, please? — use it when you didn't hear a number.", ru: "Can you say that again, please? — так просят повторить, если вы не расслышали номер.", uz: "Can you say that again, please? — raqamni eshitmay qolsangiz, shunday qaytarishni so‘raysiz." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you are Aziz. Read his lines aloud. Then say them again with your own age and a made-up phone number.",
          ru: "Ролевая игра: вы — Азиз. Прочитайте его реплики вслух. Затем повторите их со своим возрастом и придуманным номером телефона.",
          uz: "Rolli o‘yin: siz — Azizsiz. Uning gaplarini ovoz chiqarib o‘qing. Keyin ularni o‘z yoshingiz va o‘ylab topilgan telefon raqami bilan qaytaring.",
        },
        lines: [
          { who: "Sara", voice: "f", text: "Hi! How old are you?", tr: { ru: "Привет! Сколько тебе лет?", uz: "Salom! Necha yoshdasan?" } },
          { who: "Aziz", voice: "m", text: "I'm twelve. And you?", tr: { ru: "Мне двенадцать. А тебе?", uz: "O‘n ikki yoshdaman. Sen-chi?" } },
          { who: "Sara", voice: "f", text: "I'm eleven. What's your phone number?", tr: { ru: "Мне одиннадцать. Какой у тебя номер телефона?", uz: "O‘n bir yoshdaman. Telefon raqaming qanday?" } },
          { who: "Aziz", voice: "m", text: "It's nine oh, two four six, double three, eight one.", tr: { ru: "Девять-ноль, два-четыре-шесть, три-три, восемь-один.", uz: "To‘qqiz-nol, ikki-to‘rt-olti, uch-uch, sakkiz-bir." } },
          { who: "Sara", voice: "f", text: "Sorry, can you say that again, please?", tr: { ru: "Извини, можешь повторить, пожалуйста?", uz: "Kechirasan, iltimos, qaytarib ayta olasanmi?" } },
          { who: "Aziz", voice: "m", text: "Sure. Nine oh … two four six … double three … eight one.", tr: { ru: "Конечно. Девять-ноль … два-четыре-шесть … три-три … восемь-один.", uz: "Albatta. To‘qqiz-nol … ikki-to‘rt-olti … uch-uch … sakkiz-bir." } },
        ],
      },
      {
        t: "write", min: 15,
        prompt: {
          en: "Write about you and two people in your family: their names and ages. Then write a made-up phone number in words.",
          ru: "Напишите о себе и двух членах вашей семьи: имена и возраст. Затем запишите словами придуманный номер телефона.",
          uz: "O‘zingiz va oilangizdagi ikki kishi haqida yozing: ismlari va yoshlari. Keyin o‘ylab topilgan telefon raqamini so‘z bilan yozing.",
        },
        tips: [
          { en: "Age: I'm 13. / My brother is 10. Never “have”.", ru: "Возраст: I'm 13. / My brother is 10. Никогда не have.", uz: "Yosh: I'm 13. / My brother is 10. Hech qachon have emas." },
          { en: "Phone: one digit at a time, oh for 0, double for 55.", ru: "Телефон: по одной цифре, oh вместо 0, double для 55.", uz: "Telefon: har bir raqam alohida, 0 uchun oh, 55 uchun double." },
          { en: "Don't write your real number: make one up.", ru: "Не пишите свой настоящий номер — придумайте его.", uz: "Haqiqiy raqamingizni yozmang — o‘ylab toping." },
        ],
        model: "My name is Madina. I'm thirteen years old. My brother Timur is ten. My mother is forty. My phone number is nine oh, one two three, double four, five six.",
        modelTr: {
          ru: "Меня зовут Мадина. Мне тринадцать лет. Моему брату Тимуру десять. Моей маме сорок. Мой номер телефона: девять-ноль, один-два-три, четыре-четыре, пять-шесть.",
          uz: "Mening ismim Madina. Men o‘n uch yoshdaman. Ukam Timur o‘n yoshda. Onam qirq yoshda. Telefon raqamim: to‘qqiz-nol, bir-ikki-uch, to‘rt-to‘rt, besh-olti.",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-age-phone-q1", kind: "mc",
        instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["I have fifteen years.", "I'm fifteen years old.", "I'm fifteen year old."], answer: 1,
        hint: { en: "be + number + years old.", ru: "be + число + years old.", uz: "be + son + years old." },
        why: { en: "I'm fifteen years old: be, not have, and years with -s.", ru: "I'm fifteen years old: be, а не have, и years с -s.", uz: "I'm fifteen years old: have emas, be; years esa -s bilan." },
      },
      {
        id: "prea1-age-phone-q2", kind: "listen",
        instr: { en: "Listen and choose the phone number you hear.", ru: "Послушайте и выберите номер телефона, который вы услышали.", uz: "Tinglang va eshitgan telefon raqamingizni tanlang." },
        say: "It's nine seven, double two, oh five, one nine.",
        prompt: "What is the phone number?",
        options: ["97 22 05 19", "97 2 05 19", "97 22 50 19", "79 22 05 19"], answer: 0,
        hint: { en: "double two = 22, oh = 0.", ru: "double two = 22, oh = 0.", uz: "double two = 22, oh = 0." },
        why: { en: "nine seven = 97, double two = 22, oh five = 05, one nine = 19.", ru: "nine seven = 97, double two = 22, oh five = 05, one nine = 19.", uz: "nine seven = 97, double two = 22, oh five = 05, one nine = 19." },
      },
      {
        id: "prea1-age-phone-q3", kind: "fill",
        instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
        prompt: "My dad is forty years ___.", answer: ["old"],
        tr: { ru: "Моему папе сорок лет.", uz: "Dadam qirq yoshda." },
        hint: { en: "years …", ru: "years …", uz: "years …" },
        why: { en: "forty years old.", ru: "forty years old — «сорок лет».", uz: "forty years old — «qirq yoshda»." },
      },
      {
        id: "prea1-age-phone-q4", kind: "fix",
        instr: FIX,
        sentence: "My brother have eight.", at: 2, answer: ["is"],
        hint: { en: "Age uses be.", ru: "Для возраста нужен be.", uz: "Yosh uchun be kerak." },
        why: { en: "My brother is eight.", ru: "My brother is eight. — Моему брату восемь.", uz: "My brother is eight. — Ukam sakkiz yoshda." },
      },
      {
        id: "prea1-age-phone-q5", kind: "mc",
        instr: CHOOSE,
        prompt: "How do you say 77 in a phone number?",
        options: ["double seven", "seventy-seven seven", "two seven", "seven double"], answer: 0,
        hint: { en: "Two of the same digit.", ru: "Две одинаковые цифры.", uz: "Ikkita bir xil raqam." },
        why: { en: "77 = double seven (or seven seven).", ru: "77 = double seven (или seven seven).", uz: "77 = double seven (yoki seven seven)." },
      },
    ],
  },
  {
    id: "prea1-days", level: "prea1", unit: "prea1-u2", title: "Days and parts of the day", mins: 15,
    skills: ["vocabulary", "listening", "speaking"],
    goal: {
      en: "You will be able to name the seven days of the week, say morning, afternoon, evening and night, and use today, tomorrow and on Monday.",
      ru: "Вы сможете называть семь дней недели и части суток (утро, день, вечер, ночь), а также использовать today, tomorrow и on Monday.",
      uz: "Siz haftaning yetti kunini va kun qismlarini (ertalab, tushdan keyin, kechqurun, kechasi) ayta olasiz hamda today, tomorrow va on Monday iboralarini ishlata olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Seven days of the week", ru: "Семь дней недели", uz: "Haftaning yetti kuni" },
        body: {
          en: "All the days end in -day. Write them with a CAPITAL letter: Monday, not monday. Saturday and Sunday are the weekend.",
          ru: "Все дни недели оканчиваются на -day («день»). В английском их ВСЕГДА пишут с большой буквы: Monday, а не monday. В русском мы пишем «понедельник» с маленькой — поэтому это частая ошибка. Суббота и воскресенье вместе — the weekend (выходные).",
          uz: "Haftaning barcha kunlari -day («kun») bilan tugaydi. Ingliz tilida ular DOIM bosh harf bilan yoziladi: monday emas, Monday. O‘zbek tilida «dushanba» kichik harf bilan yoziladi — shuning uchun bu ko‘p uchraydigan xato. Shanba va yakshanba birgalikda — the weekend (dam olish kunlari).",
        },
        rules: [
          { en: "Monday · Tuesday · Wednesday · Thursday · Friday · Saturday · Sunday", ru: "Monday (понедельник) · Tuesday (вторник) · Wednesday (среда) · Thursday (четверг) · Friday (пятница) · Saturday (суббота) · Sunday (воскресенье)", uz: "Monday (dushanba) · Tuesday (seshanba) · Wednesday (chorshanba) · Thursday (payshanba) · Friday (juma) · Saturday (shanba) · Sunday (yakshanba)" },
          { en: "Always a capital letter: Monday, Friday.", ru: "Всегда с большой буквы: Monday, Friday.", uz: "Doim bosh harf bilan: Monday, Friday." },
          { en: "Wednesday sounds like “WENZ-day”: the first d is silent. Tuesday (TYOOZ-day) and Thursday (THURZ-day) are different days!", ru: "Wednesday читается «уэнздей»: первая d не читается. Tuesday («тьюздей», вторник) и Thursday («сёздей», четверг, с th) — разные дни, не путайте!", uz: "Wednesday «uenzdey» deb o‘qiladi: birinchi d o‘qilmaydi. Tuesday («tyuzdey», seshanba) va Thursday («syozdey», payshanba, th bilan) — har xil kunlar, adashtirmang!" },
          { en: "Short forms: Mon, Tue, Wed, Thu, Fri, Sat, Sun.", ru: "Сокращения (в расписаниях и календарях): Mon, Tue, Wed, Thu, Fri, Sat, Sun.", uz: "Qisqartmalar (jadval va taqvimlarda): Mon, Tue, Wed, Thu, Fri, Sat, Sun." },
        ],
        pattern: "Monday → Tuesday → Wednesday → Thursday → Friday → Saturday → Sunday",
      },
      {
        t: "explain",
        head: { en: "Parts of the day; today and tomorrow", ru: "Части суток; today и tomorrow", uz: "Kun qismlari; today va tomorrow" },
        body: {
          en: "The day has four parts: morning, afternoon, evening and night. We say in the morning, in the afternoon, in the evening, but at night. Today is this day; tomorrow is the next day. Don't put in or on before today and tomorrow.",
          ru: "Сутки делятся на четыре части: morning (утро), afternoon (день, после обеда), evening (вечер) и night (ночь). Говорим in the morning, in the afternoon, in the evening — но at night (без the!). Today — «сегодня», tomorrow — «завтра». Перед today и tomorrow предлог НЕ ставится: See you tomorrow, а не «in tomorrow».",
          uz: "Sutka to‘rt qismga bo‘linadi: morning (ertalab), afternoon (tushdan keyin), evening (kechqurun) va night (kechasi, tun). in the morning, in the afternoon, in the evening deymiz — lekin at night (the siz!). Today — «bugun», tomorrow — «ertaga». today va tomorrow dan oldin predlog QO‘YILMAYDI: «in tomorrow» emas, See you tomorrow.",
        },
        rules: [
          { en: "in the morning (about 6–12) · in the afternoon (12–6 pm) · in the evening (6–10 pm) · at night", ru: "in the morning (примерно 6–12) · in the afternoon (12–18) · in the evening (18–22) · at night (ночью)", uz: "in the morning (taxminan 6–12) · in the afternoon (12–18) · in the evening (18–22) · at night (kechasi)" },
          { en: "at night — not “in the night”.", ru: "at night — а не «in the night».", uz: "at night — «in the night» emas." },
          { en: "Today is Monday. Tomorrow is Tuesday. See you tomorrow! (no preposition)", ru: "Today is Monday. Tomorrow is Tuesday. See you tomorrow! (без предлога)", uz: "Today is Monday. Tomorrow is Tuesday. See you tomorrow! (predlogsiz)" },
          { en: "Greetings: Good morning · Good afternoon · Good evening. Good night = goodbye before bed.", ru: "Приветствия: Good morning · Good afternoon · Good evening. Good night — это прощание перед сном, а не приветствие.", uz: "Salomlashish: Good morning · Good afternoon · Good evening. Good night — uxlashdan oldingi xayrlashuv, salomlashish emas." },
        ],
        pattern: "in the morning · in the afternoon · in the evening · at night",
      },
      {
        t: "explain",
        head: { en: "on + day", ru: "on + день недели", uz: "on + hafta kuni" },
        body: {
          en: "Before a day, use on: on Monday, on Friday. You can add a part of the day: on Sunday morning. With every, don't use on: every Monday. To ask the day, say: What day is it today? — It's Tuesday.",
          ru: "Перед днём недели ставится предлог on: on Monday — «в понедельник», on Friday — «в пятницу». Можно добавить часть суток: on Sunday morning — «в воскресенье утром». Со словом every («каждый») on НЕ нужен: every Monday — «каждый понедельник». Чтобы спросить, какой сегодня день: What day is it today? — It's Tuesday.",
          uz: "Hafta kunidan oldin on predlogi qo‘yiladi: on Monday — «dushanba kuni», on Friday — «juma kuni». Kun qismini ham qo‘shish mumkin: on Sunday morning — «yakshanba kuni ertalab». every («har») so‘zi bilan on KERAK EMAS: every Monday — «har dushanba». Bugun qaysi kunligini so‘rash uchun: What day is it today? — It's Tuesday.",
        },
        rules: [
          { en: "on + day: I have English on Monday.", ru: "on + день: I have English on Monday. (У меня английский в понедельник.)", uz: "on + kun: I have English on Monday. (Dushanba kuni ingliz tili darsim bor.)" },
          { en: "on + day + part of day: on Friday evening.", ru: "on + день + часть суток: on Friday evening (в пятницу вечером).", uz: "on + kun + kun qismi: on Friday evening (juma kuni kechqurun)." },
          { en: "Not “in Monday” or “at Monday”. And every Monday, not “on every Monday”.", ru: "Нельзя «in Monday» или «at Monday». И every Monday — без on.", uz: "«in Monday» yoki «at Monday» deb bo‘lmaydi. every Monday esa — on siz." },
        ],
        pattern: "on + day: on Monday · on Friday evening",
      },
      {
        t: "examples",
        items: [
          { en: "Today is Monday.", hl: "Monday", tr: { ru: "Сегодня понедельник.", uz: "Bugun dushanba." } },
          { en: "What day is it today? — It's Wednesday.", hl: "What day is it today?", tr: { ru: "Какой сегодня день? — Среда.", uz: "Bugun qaysi kun? — Chorshanba." } },
          { en: "I have English on Tuesday.", hl: "on Tuesday", tr: { ru: "У меня английский во вторник.", uz: "Seshanba kuni ingliz tili darsim bor." } },
          { en: "See you on Friday!", hl: "on Friday", tr: { ru: "Увидимся в пятницу!", uz: "Juma kuni ko‘rishamiz!" } },
          { en: "Tomorrow is Saturday.", hl: "Tomorrow", tr: { ru: "Завтра суббота.", uz: "Ertaga shanba." } },
          {
            en: "I go to the park on Sunday morning.", hl: "on Sunday morning",
            tr: { ru: "В воскресенье утром я хожу в парк.", uz: "Yakshanba kuni ertalab parkka boraman." },
            note: { en: "on + day + part of the day.", ru: "on + день + часть суток.", uz: "on + kun + kun qismi." },
          },
          { en: "Good morning, class!", hl: "Good morning", tr: { ru: "Доброе утро, класс!", uz: "Xayrli tong, sinf!" } },
          { en: "I do my homework in the evening.", hl: "in the evening", tr: { ru: "Я делаю уроки вечером.", uz: "Men uy vazifamni kechqurun qilaman." } },
          {
            en: "I sleep at night.", hl: "at night",
            tr: { ru: "Я сплю ночью.", uz: "Men kechasi uxlayman." },
            note: { en: "at night, not “in the night”.", ru: "at night, а не «in the night».", uz: "at night, «in the night» emas." },
          },
          { en: "Saturday and Sunday are the weekend.", hl: "the weekend", tr: { ru: "Суббота и воскресенье — выходные.", uz: "Shanba va yakshanba — dam olish kunlari." } },
          {
            en: "My grandmother visits us every Thursday.", hl: "every Thursday",
            tr: { ru: "Бабушка приходит к нам каждый четверг.", uz: "Buvim bizni har payshanba ko‘rgani keladi." },
            note: { en: "every + day: no on.", ru: "every + день: без on.", uz: "every + kun: on siz." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "Monday", ipa: "/ˈmʌn.deɪ/", pos: "noun", def: { en: "the first day of the week", ru: "Первый день недели. С большой буквы!", uz: "Haftaning birinchi kuni. Bosh harf bilan!" }, tr: { ru: "понедельник", uz: "dushanba" }, ex: "School starts on Monday.", exTr: { ru: "Учёба начинается в понедельник.", uz: "Maktab dushanba kuni boshlanadi." } },
          { w: "Tuesday", ipa: "/ˈtʃuːz.deɪ/", pos: "noun", def: { en: "the day after Monday", ru: "День после понедельника. Не путайте с Thursday (четверг).", uz: "Dushanbadan keyingi kun. Thursday (payshanba) bilan adashtirmang." }, tr: { ru: "вторник", uz: "seshanba" }, ex: "I have English on Tuesday.", exTr: { ru: "У меня английский во вторник.", uz: "Seshanba kuni ingliz tili darsim bor." } },
          { w: "Wednesday", ipa: "/ˈwenz.deɪ/", pos: "noun", def: { en: "the day after Tuesday, in the middle of the week", ru: "Среда — середина недели. Читается «уэнздей»: первая d не читается.", uz: "Chorshanba — haftaning o‘rtasi. «uenzdey» deb o‘qiladi: birinchi d o‘qilmaydi." }, tr: { ru: "среда", uz: "chorshanba" }, ex: "Today is Wednesday.", exTr: { ru: "Сегодня среда.", uz: "Bugun chorshanba." } },
          { w: "Thursday", ipa: "/ˈθɜːz.deɪ/", pos: "noun", def: { en: "the day after Wednesday", ru: "Четверг. Начинается со звука th — язык между зубами.", uz: "Payshanba. th tovushi bilan boshlanadi — til tishlar orasida." }, tr: { ru: "четверг", uz: "payshanba" }, ex: "We play football on Thursday.", exTr: { ru: "Мы играем в футбол в четверг.", uz: "Biz payshanba kuni futbol o‘ynaymiz." } },
          { w: "Friday", ipa: "/ˈfraɪ.deɪ/", pos: "noun", def: { en: "the last school day of the week", ru: "Пятница — последний учебный день недели.", uz: "Juma — haftaning oxirgi o‘qish kuni." }, tr: { ru: "пятница", uz: "juma" }, ex: "See you on Friday!", exTr: { ru: "Увидимся в пятницу!", uz: "Juma kuni ko‘rishamiz!" } },
          { w: "Saturday", ipa: "/ˈsæt.ə.deɪ/", pos: "noun", def: { en: "the first day of the weekend", ru: "Суббота — первый день выходных.", uz: "Shanba — dam olish kunlarining birinchisi." }, tr: { ru: "суббота", uz: "shanba" }, ex: "Tomorrow is Saturday.", exTr: { ru: "Завтра суббота.", uz: "Ertaga shanba." } },
          { w: "Sunday", ipa: "/ˈsʌn.deɪ/", pos: "noun", def: { en: "the day after Saturday", ru: "Воскресенье. Sun = «солнце», то есть «день солнца».", uz: "Yakshanba. Sun = «quyosh», ya’ni «quyosh kuni»." }, tr: { ru: "воскресенье", uz: "yakshanba" }, ex: "We visit Grandma on Sunday.", exTr: { ru: "В воскресенье мы ездим к бабушке.", uz: "Yakshanba kuni buvimnikiga boramiz." } },
          { w: "morning", ipa: "/ˈmɔː.nɪŋ/", pos: "noun", def: { en: "the early part of the day, before 12", ru: "Утро — до 12 часов дня. in the morning — утром.", uz: "Ertalab — soat 12 gacha. in the morning — ertalab." }, tr: { ru: "утро", uz: "ertalab, tong" }, ex: "I get up at seven in the morning.", exTr: { ru: "Я встаю в семь утра.", uz: "Men ertalab soat yettida turaman." } },
          { w: "afternoon", ipa: "/ˌɑːf.təˈnuːn/", pos: "noun", def: { en: "the time from 12 o'clock to about 6", ru: "Время после полудня, примерно с 12 до 18. in the afternoon — днём.", uz: "Tushdan keyingi vaqt, taxminan 12 dan 18 gacha. in the afternoon — tushdan keyin." }, tr: { ru: "день, время после обеда", uz: "tushdan keyin" }, ex: "We play tennis in the afternoon.", exTr: { ru: "Мы играем в теннис днём.", uz: "Biz tushdan keyin tennis o‘ynaymiz." } },
          { w: "evening", ipa: "/ˈiːv.nɪŋ/", pos: "noun", def: { en: "the end of the day, before bed", ru: "Вечер — конец дня, до сна. in the evening — вечером.", uz: "Kechqurun — kunning oxiri, uxlashdan oldin. in the evening — kechqurun." }, tr: { ru: "вечер", uz: "kechqurun, oqshom" }, ex: "I read in the evening.", exTr: { ru: "Я читаю вечером.", uz: "Men kechqurun kitob o‘qiyman." } },
          { w: "night", ipa: "/naɪt/", pos: "noun", def: { en: "the dark time when we sleep", ru: "Ночь — тёмное время, когда мы спим. at night — ночью.", uz: "Tun — biz uxlaydigan qorong‘i vaqt. at night — kechasi." }, tr: { ru: "ночь", uz: "tun, kecha" }, ex: "I sleep at night.", exTr: { ru: "Я сплю ночью.", uz: "Men kechasi uxlayman." } },
          { w: "today", ipa: "/təˈdeɪ/", pos: "adverb", def: { en: "this day", ru: "Сегодня — этот день. Без предлога: Today is Monday.", uz: "Bugun — shu kun. Predlogsiz: Today is Monday." }, tr: { ru: "сегодня", uz: "bugun" }, ex: "What day is it today?", exTr: { ru: "Какой сегодня день?", uz: "Bugun qaysi kun?" } },
          { w: "tomorrow", ipa: "/təˈmɒr.əʊ/", pos: "adverb", def: { en: "the day after today", ru: "Завтра — день после сегодняшнего. Одна m, две r.", uz: "Ertaga — bugundan keyingi kun. Bitta m, ikkita r." }, tr: { ru: "завтра", uz: "ertaga" }, ex: "See you tomorrow!", exTr: { ru: "Увидимся завтра!", uz: "Ertaga ko‘rishamiz!" } },
          { w: "week", ipa: "/wiːk/", pos: "noun", def: { en: "seven days, from Monday to Sunday", ru: "Неделя — семь дней, с понедельника по воскресенье.", uz: "Hafta — yetti kun, dushanbadan yakshanbagacha." }, tr: { ru: "неделя", uz: "hafta" }, ex: "There are seven days in a week.", exTr: { ru: "В неделе семь дней.", uz: "Bir haftada yetti kun bor." } },
          { w: "weekend", ipa: "/ˌwiːkˈend/", pos: "noun", def: { en: "Saturday and Sunday", ru: "Выходные — суббота и воскресенье.", uz: "Dam olish kunlari — shanba va yakshanba." }, tr: { ru: "выходные", uz: "dam olish kunlari" }, ex: "I love the weekend!", exTr: { ru: "Я люблю выходные!", uz: "Men dam olish kunlarini yaxshi ko‘raman!" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Tom", voice: "m", text: "Hi, Dilnoza! What day is it today?", tr: { ru: "Привет, Дильноза! Какой сегодня день?", uz: "Salom, Dilnoza! Bugun qaysi kun?" } },
          { who: "Dilnoza", voice: "f", text: "It's Friday!", tr: { ru: "Пятница!", uz: "Juma!" } },
          { who: "Tom", voice: "m", text: "Great! Tomorrow is Saturday. Let's play tennis.", tr: { ru: "Отлично! Завтра суббота. Давай поиграем в теннис.", uz: "Zo‘r! Ertaga shanba. Keling, tennis o‘ynaymiz." } },
          { who: "Dilnoza", voice: "f", text: "On Saturday morning? Sorry, I have a music lesson.", tr: { ru: "В субботу утром? Извини, у меня урок музыки.", uz: "Shanba kuni ertalabmi? Kechirasan, mening musiqa darsim bor." } },
          { who: "Tom", voice: "m", text: "And in the afternoon?", tr: { ru: "А днём?", uz: "Tushdan keyin-chi?" } },
          { who: "Dilnoza", voice: "f", text: "The afternoon is fine. See you tomorrow!", tr: { ru: "Днём можно. Увидимся завтра!", uz: "Tushdan keyin bo‘ladi. Ertaga ko‘rishamiz!" } },
          { who: "Tom", voice: "m", text: "See you!", tr: { ru: "Пока!", uz: "Ko‘rishguncha!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I have art on monday.", right: "I have art on Monday.",
            why: {
              en: "Days of the week always have a capital letter.",
              ru: "Дни недели в английском всегда пишутся с большой буквы — в отличие от русского.",
              uz: "Ingliz tilida hafta kunlari doim bosh harf bilan yoziladi — o‘zbek tilidan farqli ravishda.",
            },
          },
          {
            wrong: "See you in Monday.", right: "See you on Monday.",
            why: {
              en: "Use on with days: on Monday.",
              ru: "С днями недели используется on: on Monday. Не путайте с русским «в понедельник».",
              uz: "Hafta kunlari bilan on ishlatiladi: on Monday. O‘zbek tilidagi «-da» ni in deb tarjima qilmang.",
            },
          },
          {
            wrong: "I sleep in the night.", right: "I sleep at night.",
            why: {
              en: "We say in the morning, in the evening, but at night.",
              ru: "Говорим in the morning, in the evening, но at night — это нужно просто запомнить.",
              uz: "in the morning, in the evening deymiz, lekin at night — buni shunchaki eslab qolish kerak.",
            },
          },
          {
            wrong: "Wensday", right: "Wednesday",
            why: {
              en: "We say “WENZ-day”, but we write Wed-nes-day.",
              ru: "Произносим «уэнздей», но пишем Wed-nes-day — с буквой d после We.",
              uz: "«uenzdey» deb aytamiz, lekin Wed-nes-day deb yozamiz — We dan keyin d harfi bor.",
            },
          },
          {
            wrong: "See you in tomorrow.", right: "See you tomorrow.",
            why: {
              en: "No preposition before today and tomorrow.",
              ru: "Перед today и tomorrow предлог не нужен.",
              uz: "today va tomorrow dan oldin predlog kerak emas.",
            },
          },
          {
            wrong: "We swim on every Sunday.", right: "We swim every Sunday.",
            why: {
              en: "With every, don't use on.",
              ru: "Со словом every предлог on не нужен: every Sunday.",
              uz: "every so‘zi bilan on kerak emas: every Sunday.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-days-e1", kind: "match",
          instr: { en: "Match the days.", ru: "Соедините дни недели с переводом.", uz: "Hafta kunlarini tarjimasi bilan moslang." },
          pairs: [
            { en: "Monday", m: { en: "day 1", ru: "понедельник", uz: "dushanba" } },
            { en: "Wednesday", m: { en: "day 3", ru: "среда", uz: "chorshanba" } },
            { en: "Thursday", m: { en: "day 4", ru: "четверг", uz: "payshanba" } },
            { en: "Friday", m: { en: "day 5", ru: "пятница", uz: "juma" } },
            { en: "Sunday", m: { en: "day 7", ru: "воскресенье", uz: "yakshanba" } },
          ],
          hint: { en: "Thursday starts with th, like three.", ru: "Thursday начинается с th, как three.", uz: "Thursday three kabi th bilan boshlanadi." },
          why: { en: "Monday 1, Tuesday 2, Wednesday 3, Thursday 4, Friday 5, Saturday 6, Sunday 7.", ru: "Monday — понедельник, Wednesday — среда, Thursday — четверг, Friday — пятница, Sunday — воскресенье.", uz: "Monday — dushanba, Wednesday — chorshanba, Thursday — payshanba, Friday — juma, Sunday — yakshanba." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-days-e2", kind: "fill",
          instr: { en: "Write the missing day.", ru: "Впишите пропущенный день.", uz: "Tushib qolgan kunni yozing." },
          prompt: "Monday, Tuesday, ___, Thursday", answer: ["Wednesday"],
          hint: { en: "The middle of the week. There is a silent d.", ru: "Середина недели. В слове есть «немая» d.", uz: "Haftaning o‘rtasi. So‘zda o‘qilmaydigan d bor." },
          why: { en: "Monday, Tuesday, Wednesday, Thursday.", ru: "Monday, Tuesday, Wednesday, Thursday.", uz: "Monday, Tuesday, Wednesday, Thursday." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-days-e3", kind: "mc",
          instr: { en: "Choose the correct spelling.", ru: "Выберите правильное написание.", uz: "To‘g‘ri yozilishini tanlang." },
          prompt: "Which word is spelled correctly?",
          options: ["Wensday", "Wednesday", "Wednsday", "Wendesday"], answer: 1,
          wrong: {
            0: { en: "We say “Wensday”, but we write a d after We.", ru: "Говорим «уэнздей», но пишем d после We.", uz: "«uenzdey» deymiz, lekin We dan keyin d yozamiz." },
          },
          hint: { en: "Wed-nes-day.", ru: "Wed-nes-day.", uz: "Wed-nes-day." },
          why: { en: "Wednesday: W-e-d-n-e-s-d-a-y.", ru: "Wednesday: W-e-d-n-e-s-d-a-y.", uz: "Wednesday: W-e-d-n-e-s-d-a-y." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-days-e4", kind: "mc",
          instr: CHOOSE,
          prompt: "Today is Tuesday. Tomorrow is ___.",
          options: ["Monday", "Wednesday", "Thursday"], answer: 1,
          wrong: {
            0: { en: "Monday is before Tuesday.", ru: "Monday — перед вторником.", uz: "Monday — seshanbadan oldin." },
            2: { en: "Thursday is two days after Tuesday.", ru: "Thursday — через два дня после вторника.", uz: "Thursday — seshanbadan ikki kun keyin." },
          },
          hint: { en: "Tomorrow = the next day.", ru: "Tomorrow = следующий день.", uz: "Tomorrow = keyingi kun." },
          why: { en: "After Tuesday comes Wednesday.", ru: "После вторника идёт среда — Wednesday.", uz: "Seshanbadan keyin chorshanba keladi — Wednesday." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-days-e5", kind: "match",
          instr: { en: "Match the part of the day with the time.", ru: "Соедините часть суток со временем.", uz: "Kun qismini vaqt bilan moslang." },
          pairs: [
            { en: "morning", m: { en: "08:00", ru: "08:00 (утро)", uz: "08:00 (ertalab)" } },
            { en: "afternoon", m: { en: "15:00", ru: "15:00 (день)", uz: "15:00 (tushdan keyin)" } },
            { en: "evening", m: { en: "20:00", ru: "20:00 (вечер)", uz: "20:00 (kechqurun)" } },
            { en: "night", m: { en: "02:00", ru: "02:00 (ночь)", uz: "02:00 (tun)" } },
          ],
          hint: { en: "afternoon = after 12 o'clock (noon).", ru: "afternoon = после полудня (after noon).", uz: "afternoon = tushdan keyin (after noon)." },
          why: { en: "morning 8:00, afternoon 15:00, evening 20:00, night 2:00.", ru: "morning — 8:00, afternoon — 15:00, evening — 20:00, night — 2:00.", uz: "morning — 8:00, afternoon — 15:00, evening — 20:00, night — 2:00." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-days-e6", kind: "listen",
          instr: LISTEN,
          say: "See you on Thursday.",
          prompt: "Which day do you hear?",
          options: ["Tuesday", "Thursday", "Saturday"], answer: 1,
          hint: { en: "Listen for the th sound.", ru: "Слушайте звук th.", uz: "th tovushiga quloq soling." },
          why: { en: "THURZ-day = Thursday. Tuesday sounds like “TYOOZ-day”.", ru: "Звучит Thursday (с th). Tuesday звучит как «тьюздей».", uz: "Thursday (th bilan) eshitiladi. Tuesday «tyuzdey» deb eshitiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-days-e7", kind: "listen",
          instr: LISTEN,
          say: "I have English on Monday and Wednesday.",
          prompt: "When does the speaker have English?",
          options: ["Monday and Wednesday", "Monday and Tuesday", "Sunday and Wednesday"], answer: 0,
          hint: { en: "Two days. Listen to both.", ru: "Два дня. Слушайте оба.", uz: "Ikki kun. Ikkalasini ham tinglang." },
          why: { en: "The speaker says Monday and Wednesday.", ru: "Говорящий называет Monday и Wednesday — понедельник и среду.", uz: "Gapiruvchi Monday va Wednesday ni aytadi — dushanba va chorshanba." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-days-e8", kind: "fill",
          instr: { en: "Write in, on or at.", ru: "Впишите in, on или at.", uz: "in, on yoki at ni yozing." },
          prompt: "I play football ___ Saturday.", answer: ["on"],
          tr: { ru: "Я играю в футбол в субботу.", uz: "Men shanba kuni futbol o‘ynayman." },
          hint: { en: "Before a day of the week.", ru: "Перед днём недели.", uz: "Hafta kunidan oldin." },
          why: { en: "on + day: on Saturday.", ru: "on + день недели: on Saturday.", uz: "on + hafta kuni: on Saturday." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-days-e9", kind: "fill",
          instr: { en: "Write in, on or at.", ru: "Впишите in, on или at.", uz: "in, on yoki at ni yozing." },
          prompt: "I sleep ___ night.", answer: ["at"],
          tr: { ru: "Я сплю ночью.", uz: "Men kechasi uxlayman." },
          hint: { en: "night is different from morning and evening.", ru: "night — исключение, не как morning и evening.", uz: "night — istisno, morning va evening ga o‘xshamaydi." },
          why: { en: "at night (but in the morning, in the evening).", ru: "at night (но in the morning, in the evening).", uz: "at night (lekin in the morning, in the evening)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-days-e10", kind: "multi",
          instr: { en: "Choose all the correct phrases.", ru: "Выберите все правильные выражения.", uz: "Barcha to‘g‘ri iboralarni tanlang." },
          prompt: "Which phrases are correct?",
          options: ["on Monday", "in Monday", "at night", "in the evening", "in the night"], answer: [0, 2, 3],
          hint: { en: "on + day, in the + morning/afternoon/evening, at night.", ru: "on + день, in the + morning/afternoon/evening, at night.", uz: "on + kun, in the + morning/afternoon/evening, at night." },
          why: { en: "Correct: on Monday, at night, in the evening. Wrong: in Monday, in the night.", ru: "Правильно: on Monday, at night, in the evening. Неправильно: in Monday, in the night.", uz: "To‘g‘ri: on Monday, at night, in the evening. Noto‘g‘ri: in Monday, in the night." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-days-e11", kind: "mc",
          instr: CHOOSE,
          prompt: "Which sentence is correct?",
          options: ["I have art at Friday.", "I have art on Friday.", "I have art in Friday."], answer: 1,
          wrong: {
            0: { en: "at is for at night, not for days.", ru: "at — для at night, а не для дней недели.", uz: "at — at night uchun, hafta kunlari uchun emas." },
            2: { en: "Use on with days.", ru: "С днями недели нужен on.", uz: "Hafta kunlari bilan on kerak." },
          },
          hint: { en: "Which preposition goes with days?", ru: "Какой предлог нужен с днями недели?", uz: "Hafta kunlari bilan qaysi predlog ishlatiladi?" },
          why: { en: "on + day: on Friday (with a capital F).", ru: "on + день: on Friday (с большой буквы F).", uz: "on + kun: on Friday (bosh F harfi bilan)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-days-e12", kind: "fix",
          instr: FIX,
          sentence: "I have music in Tuesday.", at: 3, answer: ["on"],
          hint: { en: "Which preposition goes with days?", ru: "Какой предлог нужен с днями недели?", uz: "Hafta kunlari bilan qaysi predlog ishlatiladi?" },
          why: { en: "on + day: on Tuesday.", ru: "on + день: on Tuesday.", uz: "on + kun: on Tuesday." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-days-e13", kind: "fix",
          instr: FIX,
          sentence: "We watch TV at the evening.", at: 3, answer: ["in"],
          hint: { en: "morning, afternoon, evening go with the same preposition.", ru: "morning, afternoon, evening — с одним и тем же предлогом.", uz: "morning, afternoon, evening — bir xil predlog bilan." },
          why: { en: "in the evening (at is only for at night).", ru: "in the evening (at — только в at night).", uz: "in the evening (at — faqat at night da)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-days-e14", kind: "order",
          instr: ORDER_Q,
          words: ["What", "day", "is", "it", "today"],
          tr: { ru: "Какой сегодня день?", uz: "Bugun qaysi kun?" },
          hint: { en: "Start with What day.", ru: "Начните с What day.", uz: "What day bilan boshlang." },
          why: { en: "What day is it today? — It's Monday.", ru: "What day is it today? — It's Monday.", uz: "What day is it today? — It's Monday." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-days-e15", kind: "order",
          instr: ORDER,
          words: ["See", "you", "on", "Sunday", "evening"], extra: ["in"],
          tr: { ru: "Увидимся в воскресенье вечером.", uz: "Yakshanba kuni kechqurun ko‘rishamiz." },
          hint: { en: "on + day + part of the day. One word is extra.", ru: "on + день + часть суток. Одно слово лишнее.", uz: "on + kun + kun qismi. Bitta so‘z ortiqcha." },
          why: { en: "See you on Sunday evening. With a day, use on (not in).", ru: "See you on Sunday evening. С днём недели — on, а не in.", uz: "See you on Sunday evening. Hafta kuni bilan in emas, on." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-days-e16", kind: "dict",
          instr: DICT,
          say: "Tomorrow is Saturday.",
          answer: ["Tomorrow is Saturday."],
          hint: { en: "Three words. Saturday has a capital letter.", ru: "Три слова. Saturday — с большой буквы.", uz: "Uchta so‘z. Saturday — bosh harf bilan." },
          why: { en: "Tomorrow is Saturday. — tomorrow: one m, two r.", ru: "Tomorrow is Saturday. — в tomorrow одна m и две r.", uz: "Tomorrow is Saturday. — tomorrow da bitta m va ikkita r." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-days-e17", kind: "dict",
          instr: DICT,
          say: "I go to school on Monday morning.",
          answer: ["I go to school on Monday morning."],
          hint: { en: "Seven words. on + day + part of day.", ru: "Семь слов. on + день + часть суток.", uz: "Yettita so‘z. on + kun + kun qismi." },
          why: { en: "on Monday morning: on + day + part of the day.", ru: "on Monday morning: on + день + часть суток.", uz: "on Monday morning: on + kun + kun qismi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then say what day it is today.",
          ru: "Послушайте и повторите. Затем скажите, какой сегодня день.",
          uz: "Tinglang va takrorlang. Keyin bugun qaysi kunligini ayting.",
        },
        lines: [
          { voice: "f", text: "Monday, Tuesday, Wednesday.", tr: { ru: "Понедельник, вторник, среда.", uz: "Dushanba, seshanba, chorshanba." } },
          { voice: "m", text: "Thursday, Friday, Saturday, Sunday.", tr: { ru: "Четверг, пятница, суббота, воскресенье.", uz: "Payshanba, juma, shanba, yakshanba." } },
          { voice: "f2", text: "Good morning! Good afternoon! Good evening!", tr: { ru: "Доброе утро! Добрый день! Добрый вечер!", uz: "Xayrli tong! Xayrli kun! Xayrli kech!" } },
          { voice: "m2", text: "Today is Wednesday. Tomorrow is Thursday.", tr: { ru: "Сегодня среда. Завтра четверг.", uz: "Bugun chorshanba. Ertaga payshanba." } },
          { voice: "f", text: "See you on Friday!", tr: { ru: "Увидимся в пятницу!", uz: "Juma kuni ko‘rishamiz!" } },
        ],
      },
      {
        t: "write", min: 15,
        prompt: {
          en: "Write 4 sentences about your week. What do you do on different days and at different times of the day?",
          ru: "Напишите 4 предложения о своей неделе. Что вы делаете в разные дни и в разное время суток?",
          uz: "Haftangiz haqida 4 ta gap yozing. Har xil kunlarda va kunning har xil vaqtida nima qilasiz?",
        },
        tips: [
          { en: "Days have a capital letter: Monday.", ru: "Дни недели — с большой буквы: Monday.", uz: "Hafta kunlari — bosh harf bilan: Monday." },
          { en: "on Monday · in the morning · at night.", ru: "on Monday · in the morning · at night.", uz: "on Monday · in the morning · at night." },
          { en: "Use simple verbs: I have, I go, I play.", ru: "Используйте простые глаголы: I have, I go, I play.", uz: "Oddiy fe’llarni ishlating: I have, I go, I play." },
        ],
        model: "On Monday I have English. I go to school in the morning. On Saturday afternoon I play football. On Sunday I visit my grandmother.",
        modelTr: {
          ru: "В понедельник у меня английский. Утром я хожу в школу. В субботу днём я играю в футбол. В воскресенье я навещаю бабушку.",
          uz: "Dushanba kuni ingliz tili darsim bor. Ertalab maktabga boraman. Shanba kuni tushdan keyin futbol o‘ynayman. Yakshanba kuni buvimni ko‘rgani boraman.",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-days-q1", kind: "mc",
        instr: CHOOSE,
        prompt: "Which day is NOT the weekend?",
        options: ["Saturday", "Sunday", "Monday"], answer: 2,
        hint: { en: "The weekend = two days.", ru: "Выходные — это два дня.", uz: "Dam olish kunlari — ikki kun." },
        why: { en: "The weekend is Saturday and Sunday. Monday is a school day.", ru: "Выходные — суббота и воскресенье. Monday — учебный день.", uz: "Dam olish kunlari — shanba va yakshanba. Monday — o‘qish kuni." },
      },
      {
        id: "prea1-days-q2", kind: "fill",
        instr: { en: "Write in, on or at.", ru: "Впишите in, on или at.", uz: "in, on yoki at ni yozing." },
        prompt: "We have a test ___ Friday.", answer: ["on"],
        tr: { ru: "У нас контрольная в пятницу.", uz: "Juma kuni bizda nazorat ishi bor." },
        hint: { en: "Before a day.", ru: "Перед днём недели.", uz: "Hafta kunidan oldin." },
        why: { en: "on Friday.", ru: "on Friday — в пятницу.", uz: "on Friday — juma kuni." },
      },
      {
        id: "prea1-days-q3", kind: "listen",
        instr: LISTEN,
        say: "Good evening! It's Tuesday today.",
        prompt: "What day is it?",
        options: ["Tuesday", "Thursday", "Wednesday"], answer: 0,
        hint: { en: "No th sound here.", ru: "Звука th здесь нет.", uz: "Bu yerda th tovushi yo‘q." },
        why: { en: "It's Tuesday today.", ru: "Сегодня вторник — Tuesday.", uz: "Bugun seshanba — Tuesday." },
      },
      {
        id: "prea1-days-q4", kind: "fix",
        instr: FIX,
        sentence: "I read books in night.", at: 3, answer: ["at"],
        hint: { en: "night has its own preposition.", ru: "У night свой предлог.", uz: "night ning o‘z predlogi bor." },
        why: { en: "at night.", ru: "at night — ночью.", uz: "at night — kechasi." },
      },
      {
        id: "prea1-days-q5", kind: "mc",
        instr: CHOOSE,
        prompt: "Which is correct?",
        options: ["Wednesday", "Wensday", "Wednsday"], answer: 0,
        hint: { en: "Wed-nes-day: a silent d.", ru: "Wed-nes-day: «немая» d.", uz: "Wed-nes-day: o‘qilmaydigan d." },
        why: { en: "Wednesday: d after We, and e after n.", ru: "Wednesday: d после We и e после n.", uz: "Wednesday: We dan keyin d, n dan keyin e." },
      },
    ],
  },
  {
    id: "prea1-months", level: "prea1", unit: "prea1-u2", title: "Months and seasons", mins: 15,
    skills: ["vocabulary", "listening", "speaking"],
    goal: {
      en: "You will be able to name the 12 months and the 4 seasons, use in May and in winter, and say when your birthday is.",
      ru: "Вы сможете называть 12 месяцев и 4 времени года, использовать in May и in winter и говорить, когда ваш день рождения.",
      uz: "Siz 12 oy va 4 faslni ayta olasiz, in May va in winter iboralarini ishlata olasiz hamda tug‘ilgan kuningiz qachonligini ayta olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Twelve months", ru: "Двенадцать месяцев", uz: "O‘n ikki oy" },
        body: {
          en: "The months look like Russian and Uzbek words, so they are easy to learn. But be careful: in English, months always have a CAPITAL letter, and some are spelled and said differently.",
          ru: "Названия месяцев похожи на русские, поэтому их легко запомнить: January — январь, March — март. Но будьте внимательны: в английском месяцы ВСЕГДА пишутся с большой буквы (May, а не may), а некоторые пишутся и звучат иначе, чем в русском.",
          uz: "Oy nomlari o‘zbek tilidagi nomlarga o‘xshaydi, shuning uchun ularni eslab qolish oson: January — yanvar, March — mart. Lekin ehtiyot bo‘ling: ingliz tilida oylar DOIM bosh harf bilan yoziladi (may emas, May), ba’zilari esa boshqacha yoziladi va o‘qiladi.",
        },
        rules: [
          { en: "January · February · March · April · May · June", ru: "January (январь) · February (февраль) · March (март) · April (апрель) · May (май) · June (июнь)", uz: "January (yanvar) · February (fevral) · March (mart) · April (aprel) · May (may) · June (iyun)" },
          { en: "July · August · September · October · November · December", ru: "July (июль) · August (август) · September (сентябрь) · October (октябрь) · November (ноябрь) · December (декабрь)", uz: "July (iyul) · August (avgust) · September (sentabr) · October (oktabr) · November (noyabr) · December (dekabr)" },
          { en: "Always a capital letter: May, June, July.", ru: "Всегда с большой буквы: May, June, July.", uz: "Doim bosh harf bilan: May, June, July." },
          { en: "Sounds: June “joon”, July “joo-LIE” (strong end), August “AW-gust”, February “FEB-roo-uh-ree”.", ru: "Произношение: June — «джун», July — «джу-ЛАЙ» (ударение в конце), August — «О-гаст», February — «ФЕ-бру-эри». Не говорите «июнь» и «июль» по-русски!", uz: "Talaffuz: June — «jun», July — «ju-LAY» (urg‘u oxirida), August — «O-gast», February — «FE-bru-eri». «iyun» va «iyul» deb o‘zbekcha aytmang!" },
        ],
        pattern: "January → February → March … → December",
      },
      {
        t: "explain",
        head: { en: "Four seasons", ru: "Четыре времени года", uz: "To‘rt fasl" },
        body: {
          en: "A year has four seasons: winter, spring, summer and autumn. Seasons do NOT have a capital letter. In American English, autumn is “fall”.",
          ru: "В году четыре времени года (seasons): winter (зима), spring (весна), summer (лето) и autumn (осень). В отличие от месяцев, времена года пишутся с МАЛЕНЬКОЙ буквы: winter, а не Winter. В американском английском осень называется fall.",
          uz: "Yilda to‘rtta fasl (seasons) bor: winter (qish), spring (bahor), summer (yoz) va autumn (kuz). Oylardan farqli ravishda, fasllar KICHIK harf bilan yoziladi: Winter emas, winter. Amerika ingliz tilida kuz fall deb ataladi.",
        },
        rules: [
          { en: "winter: December, January, February", ru: "winter (зима): December, January, February", uz: "winter (qish): December, January, February" },
          { en: "spring: March, April, May", ru: "spring (весна): March, April, May", uz: "spring (bahor): March, April, May" },
          { en: "summer: June, July, August", ru: "summer (лето): June, July, August", uz: "summer (yoz): June, July, August" },
          { en: "autumn: September, October, November", ru: "autumn (осень): September, October, November. В слове autumn буква n в конце не читается: «ОО-тэм».", uz: "autumn (kuz): September, October, November. autumn so‘zida oxirgi n o‘qilmaydi: «O-tem»." },
        ],
        pattern: "winter · spring · summer · autumn",
      },
      {
        t: "explain",
        head: { en: "in May, in winter; When is your birthday?", ru: "in May, in winter; когда твой день рождения?", uz: "in May, in winter; tug‘ilgan kuning qachon?" },
        body: {
          en: "Before a month or a season, use in: in May, in winter. Remember: days take on (on Monday), but months and seasons take in. To ask about a birthday, say: When is your birthday? — It's in March.",
          ru: "Перед месяцем или временем года ставится in: in May — «в мае», in winter — «зимой». Запомните: с днями недели — on (on Monday), а с месяцами и временами года — in. Чтобы спросить о дне рождения, говорят: When is your birthday? — «Когда твой день рождения?». Ответ: It's in March. / My birthday is in March.",
          uz: "Oy yoki fasldan oldin in qo‘yiladi: in May — «mayda», in winter — «qishda». Eslab qoling: hafta kunlari bilan — on (on Monday), oylar va fasllar bilan esa — in. Tug‘ilgan kun haqida so‘rash uchun: When is your birthday? — «Tug‘ilgan kuning qachon?». Javob: It's in March. / My birthday is in March.",
        },
        rules: [
          { en: "in + month: in May, in October.", ru: "in + месяц: in May (в мае), in October (в октябре).", uz: "in + oy: in May (mayda), in October (oktabrda)." },
          { en: "in + season: in winter, in summer.", ru: "in + время года: in winter (зимой), in summer (летом).", uz: "in + fasl: in winter (qishda), in summer (yozda)." },
          { en: "on Monday, but in May. Not “on May”, not “at summer”.", ru: "on Monday, но in May. Нельзя «on May» или «at summer».", uz: "on Monday, lekin in May. «on May» yoki «at summer» deb bo‘lmaydi." },
          { en: "When is your birthday? — It's in March. / My birthday is in March.", ru: "When is your birthday? — It's in March. / My birthday is in March. (Не забудьте is!)", uz: "When is your birthday? — It's in March. / My birthday is in March. (is ni unutmang!)" },
        ],
        pattern: "in + month / season · on + day",
      },
      {
        t: "examples",
        items: [
          { en: "My birthday is in May.", hl: "in May", tr: { ru: "Мой день рождения в мае.", uz: "Mening tug‘ilgan kunim mayda." } },
          { en: "When is your birthday? — It's in October.", hl: "When is your birthday?", tr: { ru: "Когда твой день рождения? — В октябре.", uz: "Tug‘ilgan kuning qachon? — Oktabrda." } },
          { en: "It's cold in winter.", hl: "in winter", tr: { ru: "Зимой холодно.", uz: "Qishda sovuq bo‘ladi." } },
          { en: "In summer we go to Samarkand.", hl: "In summer", tr: { ru: "Летом мы ездим в Самарканд.", uz: "Yozda biz Samarqandga boramiz." } },
          { en: "January is the first month.", hl: "January", tr: { ru: "Январь — первый месяц.", uz: "Yanvar — birinchi oy." } },
          { en: "There are twelve months in a year.", hl: "twelve months", tr: { ru: "В году двенадцать месяцев.", uz: "Bir yilda o‘n ikki oy bor." } },
          { en: "Spring is March, April and May.", hl: "Spring", tr: { ru: "Весна — это март, апрель и май.", uz: "Bahor — bu mart, aprel va may." } },
          {
            en: "Navruz is in March.", hl: "in March",
            tr: { ru: "Навруз — в марте.", uz: "Navro‘z martda." },
            note: { en: "Months always have a capital letter.", ru: "Месяцы всегда пишутся с большой буквы.", uz: "Oylar doim bosh harf bilan yoziladi." },
          },
          { en: "School starts in September.", hl: "in September", tr: { ru: "Учёба начинается в сентябре.", uz: "Maktab sentabrda boshlanadi." } },
          { en: "New Year is in winter.", hl: "New Year", tr: { ru: "Новый год — зимой.", uz: "Yangi yil qishda." } },
          {
            en: "I love autumn in Tashkent.", hl: "autumn",
            tr: { ru: "Я люблю осень в Ташкенте.", uz: "Men Toshkentdagi kuzni yaxshi ko‘raman." },
            note: { en: "Seasons have no capital letter.", ru: "Времена года пишутся с маленькой буквы.", uz: "Fasllar kichik harf bilan yoziladi." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "month", ipa: "/mʌnθ/", pos: "noun", def: { en: "one of the 12 parts of a year", ru: "Месяц — одна из 12 частей года. На конце th: язык между зубами.", uz: "Oy — yilning 12 qismidan biri. Oxiridagi th: til tishlar orasida." }, tr: { ru: "месяц", uz: "oy" }, ex: "There are twelve months in a year.", exTr: { ru: "В году двенадцать месяцев.", uz: "Bir yilda o‘n ikki oy bor." } },
          { w: "year", ipa: "/jɪə/", pos: "noun", def: { en: "12 months, from January to December", ru: "Год — 12 месяцев, с января по декабрь.", uz: "Yil — 12 oy, yanvardan dekabrgacha." }, tr: { ru: "год", uz: "yil" }, ex: "A year has four seasons.", exTr: { ru: "В году четыре времени года.", uz: "Yilda to‘rtta fasl bor." } },
          { w: "January", ipa: "/ˈdʒæn.ju.ər.i/", pos: "noun", def: { en: "the first month of the year", ru: "Январь — первый месяц года. Начинается с J («дж»).", uz: "Yanvar — yilning birinchi oyi. J («j») bilan boshlanadi." }, tr: { ru: "январь", uz: "yanvar" }, ex: "It's very cold in January.", exTr: { ru: "В январе очень холодно.", uz: "Yanvarda juda sovuq bo‘ladi." } },
          { w: "February", ipa: "/ˈfeb.ru.ər.i/", pos: "noun", def: { en: "the second month of the year", ru: "Февраль — второй месяц. Не забудьте букву r после Feb: Feb-ru-ary.", uz: "Fevral — ikkinchi oy. Feb dan keyingi r harfini unutmang: Feb-ru-ary." }, tr: { ru: "февраль", uz: "fevral" }, ex: "February is a short month.", exTr: { ru: "Февраль — короткий месяц.", uz: "Fevral — qisqa oy." } },
          { w: "May", ipa: "/meɪ/", pos: "noun", def: { en: "the fifth month of the year, in spring", ru: "Май — пятый месяц, весной. С большой буквы: May.", uz: "May — beshinchi oy, bahorda. Bosh harf bilan: May." }, tr: { ru: "май", uz: "may" }, ex: "My birthday is in May.", exTr: { ru: "Мой день рождения в мае.", uz: "Tug‘ilgan kunim mayda." } },
          { w: "July", ipa: "/dʒuˈlaɪ/", pos: "noun", def: { en: "the seventh month of the year, in summer", ru: "Июль — седьмой месяц. Ударение в конце: ju-LY («джу-лай»).", uz: "Iyul — yettinchi oy. Urg‘u oxirida: ju-LY («ju-lay»)." }, tr: { ru: "июль", uz: "iyul" }, ex: "It's very hot in July.", exTr: { ru: "В июле очень жарко.", uz: "Iyulda juda issiq bo‘ladi." } },
          { w: "August", ipa: "/ˈɔː.ɡəst/", pos: "noun", def: { en: "the eighth month of the year, in summer", ru: "Август — восьмой месяц. Читается «О-гаст».", uz: "Avgust — sakkizinchi oy. «O-gast» deb o‘qiladi." }, tr: { ru: "август", uz: "avgust" }, ex: "We go to the sea in August.", exTr: { ru: "В августе мы ездим на море.", uz: "Avgustda dengizga boramiz." } },
          { w: "September", ipa: "/sepˈtem.bə/", pos: "noun", def: { en: "the ninth month of the year; school starts", ru: "Сентябрь — девятый месяц, начало учёбы.", uz: "Sentabr — to‘qqizinchi oy, o‘qish boshlanadi." }, tr: { ru: "сентябрь", uz: "sentabr" }, ex: "School starts in September.", exTr: { ru: "Учёба начинается в сентябре.", uz: "Maktab sentabrda boshlanadi." } },
          { w: "December", ipa: "/dɪˈsem.bə/", pos: "noun", def: { en: "the last month of the year", ru: "Декабрь — последний месяц года.", uz: "Dekabr — yilning oxirgi oyi." }, tr: { ru: "декабрь", uz: "dekabr" }, ex: "New Year is at the end of December.", exTr: { ru: "Новый год — в конце декабря.", uz: "Yangi yil dekabr oxirida." } },
          { w: "season", ipa: "/ˈsiː.zən/", pos: "noun", def: { en: "one of the four parts of the year: winter, spring, summer, autumn", ru: "Время года: зима, весна, лето, осень.", uz: "Fasl: qish, bahor, yoz, kuz." }, tr: { ru: "время года", uz: "fasl" }, ex: "What's your favourite season?", exTr: { ru: "Какое твоё любимое время года?", uz: "Sevimli fasling qaysi?" } },
          { w: "spring", ipa: "/sprɪŋ/", pos: "noun", def: { en: "the season after winter: March, April, May", ru: "Весна: март, апрель, май. С маленькой буквы.", uz: "Bahor: mart, aprel, may. Kichik harf bilan." }, tr: { ru: "весна", uz: "bahor" }, ex: "Navruz is in spring.", exTr: { ru: "Навруз — весной.", uz: "Navro‘z bahorda." } },
          { w: "summer", ipa: "/ˈsʌm.ə/", pos: "noun", def: { en: "the hot season: June, July, August", ru: "Лето — жаркое время года: июнь, июль, август. Две буквы m.", uz: "Yoz — issiq fasl: iyun, iyul, avgust. Ikkita m harfi." }, tr: { ru: "лето", uz: "yoz" }, ex: "We have no school in summer.", exTr: { ru: "Летом у нас нет школы.", uz: "Yozda maktabga bormaymiz." } },
          { w: "autumn", ipa: "/ˈɔː.təm/", pos: "noun", def: { en: "the season after summer: September, October, November", ru: "Осень: сентябрь, октябрь, ноябрь. Последняя n не читается. По-американски — fall.", uz: "Kuz: sentabr, oktabr, noyabr. Oxirgi n o‘qilmaydi. Amerikacha — fall." }, tr: { ru: "осень", uz: "kuz" }, ex: "It rains a lot in autumn.", exTr: { ru: "Осенью часто идёт дождь.", uz: "Kuzda ko‘p yomg‘ir yog‘adi." } },
          { w: "winter", ipa: "/ˈwɪn.tə/", pos: "noun", def: { en: "the cold season: December, January, February", ru: "Зима — холодное время года: декабрь, январь, февраль.", uz: "Qish — sovuq fasl: dekabr, yanvar, fevral." }, tr: { ru: "зима", uz: "qish" }, ex: "It's cold in winter.", exTr: { ru: "Зимой холодно.", uz: "Qishda sovuq." } },
          { w: "birthday", ipa: "/ˈbɜːθ.deɪ/", pos: "noun", def: { en: "the day you were born, every year", ru: "День рождения. Happy birthday! — С днём рождения!", uz: "Tug‘ilgan kun. Happy birthday! — Tug‘ilgan kuning bilan!" }, tr: { ru: "день рождения", uz: "tug‘ilgan kun" }, ex: "When is your birthday?", exTr: { ru: "Когда у тебя день рождения?", uz: "Tug‘ilgan kuning qachon?" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Anna", voice: "f", text: "Aziz, when is your birthday?", tr: { ru: "Азиз, когда у тебя день рождения?", uz: "Aziz, tug‘ilgan kuning qachon?" } },
          { who: "Aziz", voice: "m", text: "It's in July. In summer!", tr: { ru: "В июле. Летом!", uz: "Iyulda. Yozda!" } },
          { who: "Anna", voice: "f", text: "Cool! My birthday is in December.", tr: { ru: "Здорово! А мой день рождения в декабре.", uz: "Zo‘r! Mening tug‘ilgan kunim esa dekabrda." } },
          { who: "Aziz", voice: "m", text: "In winter? Is it cold?", tr: { ru: "Зимой? Холодно?", uz: "Qishdami? Sovuqmi?" } },
          { who: "Anna", voice: "f", text: "Yes, very cold. But I love snow!", tr: { ru: "Да, очень холодно. Но я люблю снег!", uz: "Ha, juda sovuq. Lekin men qorni yaxshi ko‘raman!" } },
          { who: "Aziz", voice: "m", text: "And your sister Olga?", tr: { ru: "А твоя сестра Ольга?", uz: "Opang Olga-chi?" } },
          { who: "Anna", voice: "f", text: "Her birthday is in April, in spring.", tr: { ru: "Её день рождения в апреле, весной.", uz: "Uning tug‘ilgan kuni aprelda, bahorda." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "My birthday is in january.", right: "My birthday is in January.",
            why: {
              en: "Months always have a capital letter.",
              ru: "Месяцы в английском всегда пишутся с большой буквы, хотя в русском — с маленькой.",
              uz: "Ingliz tilida oylar doim bosh harf bilan yoziladi, o‘zbek tilida esa kichik harf bilan.",
            },
          },
          {
            wrong: "My birthday is on May.", right: "My birthday is in May.",
            why: {
              en: "Use in with months: in May. On is for days: on Monday.",
              ru: "С месяцами нужен in: in May. On — для дней недели: on Monday.",
              uz: "Oylar bilan in kerak: in May. on — hafta kunlari uchun: on Monday.",
            },
          },
          {
            wrong: "We swim at summer.", right: "We swim in summer.",
            why: {
              en: "Use in with seasons: in summer, in winter.",
              ru: "С временами года нужен in: in summer, in winter.",
              uz: "Fasllar bilan in kerak: in summer, in winter.",
            },
          },
          {
            wrong: "Febuary", right: "February",
            why: {
              en: "There is an r after Feb: Feb-ru-ary.",
              ru: "После Feb есть буква r: Feb-ru-ary. Её часто пропускают даже носители языка.",
              uz: "Feb dan keyin r harfi bor: Feb-ru-ary. Uni hatto ona tili ingliz tili bo‘lganlar ham tushirib qoldiradi.",
            },
          },
          {
            wrong: "I like Winter.", right: "I like winter.",
            why: {
              en: "Seasons have a small letter (but months have a capital).",
              ru: "Времена года пишутся с маленькой буквы (а месяцы — с большой).",
              uz: "Fasllar kichik harf bilan yoziladi (oylar esa bosh harf bilan).",
            },
          },
          {
            wrong: "My birthday in June.", right: "My birthday is in June.",
            why: {
              en: "English needs the verb is.",
              ru: "В русском «Мой день рождения в июне» — без глагола, но в английском нужен is.",
              uz: "O‘zbek tilida «Tug‘ilgan kunim iyunda» deymiz, lekin ingliz tilida is fe’li kerak.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-months-e1", kind: "fill",
          instr: { en: "Write the missing month.", ru: "Впишите пропущенный месяц.", uz: "Tushib qolgan oyni yozing." },
          prompt: "January, February, ___, April", answer: ["March"],
          hint: { en: "Month number 3.", ru: "Третий месяц.", uz: "Uchinchi oy." },
          why: { en: "January, February, March, April.", ru: "January, February, March, April.", uz: "January, February, March, April." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-months-e2", kind: "match",
          instr: { en: "Match the months.", ru: "Соедините месяцы с переводом.", uz: "Oylarni tarjimasi bilan moslang." },
          pairs: [
            { en: "January", m: { en: "month 1", ru: "январь", uz: "yanvar" } },
            { en: "March", m: { en: "month 3", ru: "март", uz: "mart" } },
            { en: "June", m: { en: "month 6", ru: "июнь", uz: "iyun" } },
            { en: "July", m: { en: "month 7", ru: "июль", uz: "iyul" } },
            { en: "December", m: { en: "month 12", ru: "декабрь", uz: "dekabr" } },
          ],
          hint: { en: "June comes before July.", ru: "June идёт перед July.", uz: "June July dan oldin keladi." },
          why: { en: "January 1, March 3, June 6, July 7, December 12.", ru: "January — январь, March — март, June — июнь, July — июль, December — декабрь.", uz: "January — yanvar, March — mart, June — iyun, July — iyul, December — dekabr." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-months-e3", kind: "match",
          instr: { en: "Match the seasons with the months.", ru: "Соедините времена года с месяцами.", uz: "Fasllarni oylar bilan moslang." },
          pairs: [
            { en: "winter", m: { en: "December, January, February", ru: "декабрь, январь, февраль", uz: "dekabr, yanvar, fevral" } },
            { en: "spring", m: { en: "March, April, May", ru: "март, апрель, май", uz: "mart, aprel, may" } },
            { en: "summer", m: { en: "June, July, August", ru: "июнь, июль, август", uz: "iyun, iyul, avgust" } },
            { en: "autumn", m: { en: "September, October, November", ru: "сентябрь, октябрь, ноябрь", uz: "sentabr, oktabr, noyabr" } },
          ],
          hint: { en: "Summer is the hot season.", ru: "Summer — жаркое время года.", uz: "summer — issiq fasl." },
          why: { en: "winter Dec–Feb, spring Mar–May, summer Jun–Aug, autumn Sep–Nov.", ru: "winter — зима, spring — весна, summer — лето, autumn — осень.", uz: "winter — qish, spring — bahor, summer — yoz, autumn — kuz." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-months-e4", kind: "mc",
          instr: CHOOSE,
          prompt: "What month comes after June?",
          options: ["May", "July", "August"], answer: 1,
          wrong: {
            0: { en: "May is before June.", ru: "May — перед июнем.", uz: "May — iyundan oldin." },
          },
          hint: { en: "June is month 6. What is month 7?", ru: "June — 6-й месяц. Какой 7-й?", uz: "June — 6-oy. 7-oy qaysi?" },
          why: { en: "June (6), then July (7).", ru: "June (6), потом July (7).", uz: "June (6), keyin July (7)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-months-e5", kind: "mc",
          instr: { en: "Choose the correct spelling.", ru: "Выберите правильное написание.", uz: "To‘g‘ri yozilishini tanlang." },
          prompt: "Which word is spelled correctly?",
          options: ["Febuary", "February", "Febrary", "Fabruary"], answer: 1,
          wrong: {
            0: { en: "There is an r after Feb.", ru: "После Feb есть r.", uz: "Feb dan keyin r bor." },
          },
          hint: { en: "Feb-ru-ar-y.", ru: "Feb-ru-ar-y.", uz: "Feb-ru-ar-y." },
          why: { en: "February: F-e-b-r-u-a-r-y.", ru: "February: F-e-b-r-u-a-r-y.", uz: "February: F-e-b-r-u-a-r-y." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-months-e6", kind: "listen",
          instr: LISTEN,
          say: "My birthday is in August.",
          prompt: "When is the birthday?",
          options: ["April", "August", "October"], answer: 1,
          hint: { en: "It sounds like “AW-gust”.", ru: "Звучит как «О-гаст».", uz: "«O-gast» deb eshitiladi." },
          why: { en: "The speaker says August.", ru: "Говорящий называет August — август.", uz: "Gapiruvchi August — avgust deydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-months-e7", kind: "listen",
          instr: LISTEN,
          say: "In Tashkent, it's very hot in July.",
          prompt: "Which month is very hot?",
          options: ["June", "July", "January"], answer: 1,
          hint: { en: "The strong part is at the end: ju-LY.", ru: "Ударение в конце: ju-LY.", uz: "Urg‘u oxirida: ju-LY." },
          why: { en: "July (joo-LIE) is very hot in Tashkent.", ru: "В Ташкенте очень жарко в июле — July («джу-лай»).", uz: "Toshkentda iyulda — July («ju-lay») juda issiq." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-months-e8", kind: "fill",
          instr: { en: "Write in, on or at.", ru: "Впишите in, on или at.", uz: "in, on yoki at ni yozing." },
          prompt: "My birthday is ___ November.", answer: ["in"],
          tr: { ru: "Мой день рождения в ноябре.", uz: "Tug‘ilgan kunim noyabrda." },
          hint: { en: "Before a month.", ru: "Перед месяцем.", uz: "Oydan oldin." },
          why: { en: "in + month: in November.", ru: "in + месяц: in November.", uz: "in + oy: in November." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-months-e9", kind: "fill",
          instr: { en: "Write in, on or at.", ru: "Впишите in, on или at.", uz: "in, on yoki at ni yozing." },
          prompt: "It's cold ___ winter.", answer: ["in"],
          tr: { ru: "Зимой холодно.", uz: "Qishda sovuq bo‘ladi." },
          hint: { en: "Before a season.", ru: "Перед временем года.", uz: "Fasldan oldin." },
          why: { en: "in + season: in winter.", ru: "in + время года: in winter.", uz: "in + fasl: in winter." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-months-e10", kind: "multi",
          instr: { en: "Choose all the correct phrases.", ru: "Выберите все правильные выражения.", uz: "Barcha to‘g‘ri iboralarni tanlang." },
          prompt: "Which phrases are correct?",
          options: ["in May", "on May", "in summer", "on Monday", "in Monday"], answer: [0, 2, 3],
          hint: { en: "in + month or season, on + day.", ru: "in + месяц или время года, on + день недели.", uz: "in + oy yoki fasl, on + hafta kuni." },
          why: { en: "Correct: in May, in summer, on Monday. Wrong: on May, in Monday.", ru: "Правильно: in May, in summer, on Monday. Неправильно: on May, in Monday.", uz: "To‘g‘ri: in May, in summer, on Monday. Noto‘g‘ri: on May, in Monday." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-months-e11", kind: "mc",
          instr: CHOOSE,
          prompt: "Navruz is in March. Which season is it?",
          options: ["spring", "summer", "autumn", "winter"], answer: 0,
          hint: { en: "March, April, May = ?", ru: "March, April, May = ?", uz: "March, April, May = ?" },
          why: { en: "March is in spring.", ru: "Март — это весна (spring).", uz: "Mart — bahor (spring)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-months-e12", kind: "mc",
          instr: CHOOSE,
          prompt: "Which sentence is correct?",
          options: ["My birthday is in June.", "My birthday is on June.", "My birthday in June."], answer: 0,
          wrong: {
            1: { en: "on is for days. Months take in.", ru: "on — для дней недели. С месяцами нужен in.", uz: "on — hafta kunlari uchun. Oylar bilan in kerak." },
            2: { en: "The verb is is missing.", ru: "Пропущен глагол is.", uz: "is fe’li tushib qolgan." },
          },
          hint: { en: "Check the preposition and the verb.", ru: "Проверьте предлог и глагол.", uz: "Predlog va fe’lni tekshiring." },
          why: { en: "My birthday is in June: is + in + month.", ru: "My birthday is in June: is + in + месяц.", uz: "My birthday is in June: is + in + oy." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-months-e13", kind: "fix",
          instr: FIX,
          sentence: "My birthday is on April.", at: 3, answer: ["in"],
          hint: { en: "April is a month.", ru: "April — это месяц.", uz: "April — bu oy." },
          why: { en: "in + month: in April.", ru: "in + месяц: in April.", uz: "in + oy: in April." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-months-e14", kind: "fix",
          instr: FIX,
          sentence: "We go to the sea at summer.", at: 5, answer: ["in"],
          hint: { en: "summer is a season.", ru: "summer — время года.", uz: "summer — fasl." },
          why: { en: "in + season: in summer.", ru: "in + время года: in summer.", uz: "in + fasl: in summer." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-months-e15", kind: "order",
          instr: ORDER_Q,
          words: ["When", "is", "your", "birthday"], extra: ["in"],
          tr: { ru: "Когда твой день рождения?", uz: "Tug‘ilgan kuning qachon?" },
          hint: { en: "Start with When. One word is extra.", ru: "Начните с When. Одно слово лишнее.", uz: "When bilan boshlang. Bitta so‘z ortiqcha." },
          why: { en: "When is your birthday?", ru: "When is your birthday? — Когда твой день рождения?", uz: "When is your birthday? — Tug‘ilgan kuning qachon?" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-months-e16", kind: "order",
          instr: ORDER,
          words: ["My", "birthday", "is", "in", "September"], extra: ["on"],
          tr: { ru: "Мой день рождения в сентябре.", uz: "Tug‘ilgan kunim sentabrda." },
          hint: { en: "in + month. One word is extra.", ru: "in + месяц. Одно слово лишнее.", uz: "in + oy. Bitta so‘z ortiqcha." },
          why: { en: "My birthday is in September. Months take in, not on.", ru: "My birthday is in September. С месяцами — in, а не on.", uz: "My birthday is in September. Oylar bilan on emas, in." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-months-e17", kind: "dict",
          instr: DICT,
          say: "My birthday is in May.",
          answer: ["My birthday is in May."],
          hint: { en: "Five words. May has a capital letter.", ru: "Пять слов. May — с большой буквы.", uz: "Beshta so‘z. May — bosh harf bilan." },
          why: { en: "My birthday is in May.", ru: "My birthday is in May. — Мой день рождения в мае.", uz: "My birthday is in May. — Tug‘ilgan kunim mayda." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-months-e18", kind: "dict",
          instr: DICT,
          say: "Spring is March, April and May.",
          answer: ["Spring is March, April and May.", "Spring is March, April, and May."],
          hint: { en: "Six words. Months have capital letters. Spring has one only because it starts the sentence.", ru: "Шесть слов. Месяцы — с большой буквы; spring здесь с большой только потому, что начинает предложение.", uz: "Oltita so‘z. Oylar — bosh harf bilan; spring bu yerda faqat gap boshida bo‘lgani uchun bosh harf bilan." },
          why: { en: "Spring is March, April and May.", ru: "Spring is March, April and May. — Весна — это март, апрель и май.", uz: "Spring is March, April and May. — Bahor — bu mart, aprel va may." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then say when your birthday is.",
          ru: "Послушайте и повторите. Затем скажите, когда ваш день рождения.",
          uz: "Tinglang va takrorlang. Keyin tug‘ilgan kuningiz qachonligini ayting.",
        },
        lines: [
          { voice: "f", text: "January, February, March, April.", tr: { ru: "Январь, февраль, март, апрель.", uz: "Yanvar, fevral, mart, aprel." } },
          { voice: "m", text: "May, June, July, August.", tr: { ru: "Май, июнь, июль, август.", uz: "May, iyun, iyul, avgust." } },
          { voice: "f2", text: "September, October, November, December.", tr: { ru: "Сентябрь, октябрь, ноябрь, декабрь.", uz: "Sentabr, oktabr, noyabr, dekabr." } },
          { voice: "m2", text: "Winter, spring, summer, autumn.", tr: { ru: "Зима, весна, лето, осень.", uz: "Qish, bahor, yoz, kuz." } },
          { voice: "f", text: "My birthday is in May. When is your birthday?", tr: { ru: "Мой день рождения в мае. А когда твой?", uz: "Tug‘ilgan kunim mayda. Seningki qachon?" } },
        ],
      },
      {
        t: "write", min: 15,
        prompt: {
          en: "Write 4–5 sentences: When is your birthday? Which season is it? When is a birthday in your family? What is your favourite season?",
          ru: "Напишите 4–5 предложений: когда ваш день рождения? Какое это время года? Когда день рождения у кого-то из вашей семьи? Какое ваше любимое время года?",
          uz: "4–5 ta gap yozing: tug‘ilgan kuningiz qachon? Bu qaysi fasl? Oilangizdagi kimningdir tug‘ilgan kuni qachon? Sevimli faslingiz qaysi?",
        },
        tips: [
          { en: "Months: capital letter. Seasons: small letter.", ru: "Месяцы — с большой буквы, времена года — с маленькой.", uz: "Oylar — bosh harf bilan, fasllar — kichik harf bilan." },
          { en: "in May, in winter. Don't forget is: My birthday is in …", ru: "in May, in winter. Не забудьте is: My birthday is in …", uz: "in May, in winter. is ni unutmang: My birthday is in …" },
        ],
        model: "My birthday is in April. It's in spring. My brother's birthday is in January, in winter. I love summer. It's hot in July and August.",
        modelTr: {
          ru: "Мой день рождения в апреле. Это весна. День рождения моего брата в январе, зимой. Я люблю лето. В июле и августе жарко.",
          uz: "Tug‘ilgan kunim aprelda. Bu bahorda. Akamning tug‘ilgan kuni yanvarda, qishda. Men yozni yaxshi ko‘raman. Iyul va avgustda issiq bo‘ladi.",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-months-q1", kind: "mc",
        instr: CHOOSE,
        prompt: "Which month is in winter?",
        options: ["January", "May", "July"], answer: 0,
        hint: { en: "Winter = December, January, February.", ru: "Зима = декабрь, январь, февраль.", uz: "Qish = dekabr, yanvar, fevral." },
        why: { en: "January is in winter. May is spring, July is summer.", ru: "January — зима. May — весна, July — лето.", uz: "January — qish. May — bahor, July — yoz." },
      },
      {
        id: "prea1-months-q2", kind: "fill",
        instr: { en: "Write in, on or at.", ru: "Впишите in, on или at.", uz: "in, on yoki at ni yozing." },
        prompt: "We have a holiday ___ August.", answer: ["in"],
        tr: { ru: "У нас каникулы в августе.", uz: "Avgustda bizda ta’til bor." },
        hint: { en: "Before a month.", ru: "Перед месяцем.", uz: "Oydan oldin." },
        why: { en: "in + month: in August.", ru: "in + месяц: in August.", uz: "in + oy: in August." },
      },
      {
        id: "prea1-months-q3", kind: "listen",
        instr: LISTEN,
        say: "Tom's birthday is in December.",
        prompt: "When is Tom's birthday?",
        options: ["November", "December", "September"], answer: 1,
        hint: { en: "Listen for the start: De-…", ru: "Слушайте начало: De-…", uz: "Boshiga quloq soling: De-…" },
        why: { en: "Tom's birthday is in December.", ru: "День рождения Тома — в декабре (December).", uz: "Tomning tug‘ilgan kuni dekabrda (December)." },
      },
      {
        id: "prea1-months-q4", kind: "fix",
        instr: FIX,
        sentence: "I like swimming on summer.", at: 3, answer: ["in"],
        hint: { en: "summer is a season.", ru: "summer — время года.", uz: "summer — fasl." },
        why: { en: "in summer.", ru: "in summer — летом.", uz: "in summer — yozda." },
      },
      {
        id: "prea1-months-q5", kind: "multi",
        instr: { en: "Choose all the words that need a capital letter.", ru: "Выберите все слова, которые пишутся с большой буквы.", uz: "Bosh harf bilan yoziladigan barcha so‘zlarni tanlang." },
        prompt: "Which words need a capital letter?",
        options: ["monday", "march", "winter", "summer", "june"], answer: [0, 1, 4],
        hint: { en: "Days and months: capital. Seasons: small.", ru: "Дни и месяцы — с большой. Времена года — с маленькой.", uz: "Kunlar va oylar — bosh harf bilan. Fasllar — kichik harf bilan." },
        why: { en: "Monday, March and June need a capital letter. winter and summer do not.", ru: "Monday, March и June — с большой буквы. winter и summer — с маленькой.", uz: "Monday, March va June — bosh harf bilan. winter va summer — kichik harf bilan." },
      },
    ],
  },
];
