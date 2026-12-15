/* English Academy · unit prea1-u2 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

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
];
