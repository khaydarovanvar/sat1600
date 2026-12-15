/* English Academy · unit prea1-u2 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";

export const LESSONS: ELesson[] = [
  {
    id: "prea1-numbers", level: "prea1", unit: "prea1-u2", title: "Numbers 0–20", mins: 12,
    skills: ["vocabulary", "listening", "speaking"],
    goal: {
      en: "You will be able to count from 0 to 20, say your age and read a phone number.",
      ru: "Вы сможете считать от 0 до 20, называть свой возраст и читать номер телефона.",
      uz: "Siz 0 dan 20 gacha sanay olasiz, yoshingizni ayta olasiz va telefon raqamini o‘qiy olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Numbers 0–20", ru: "Числа от 0 до 20", uz: "0 dan 20 gacha sonlar" },
        body: {
          en: "Learn 0–12 by heart: zero, one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve. From 13 to 19, numbers end in -teen: thirteen, fourteen, fifteen … nineteen. Then comes twenty (20).",
          ru: "Числа от 0 до 12 нужно просто запомнить: zero, one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve. Числа от 13 до 19 оканчиваются на -teen: thirteen, fourteen, fifteen … nineteen. Дальше идёт twenty (20).",
          uz: "0 dan 12 gacha sonlarni yod olish kerak: zero, one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve. 13 dan 19 gacha sonlar -teen bilan tugaydi: thirteen, fourteen, fifteen … nineteen. Undan keyin twenty (20) keladi.",
        },
        rules: [
          { en: "-teen = 10 +: four + teen = fourteen (14), six + teen = sixteen (16).", ru: "-teen означает «+10»: four + teen = fourteen (14), six + teen = sixteen (16).", uz: "-teen «+10» degani: four + teen = fourteen (14), six + teen = sixteen (16)." },
          { en: "Careful with spelling: three → thirteen, five → fifteen, eight → eighteen (one t).", ru: "Будьте внимательны с написанием: three → thirteen, five → fifteen, eight → eighteen (одна буква t).", uz: "Yozilishiga e’tibor bering: three → thirteen, five → fifteen, eight → eighteen (bitta t harfi)." },
          { en: "In -teen numbers, say -teen strongly: fourTEEN, sixTEEN.", ru: "В числах на -teen ударение падает на -teen: fourTEEN, sixTEEN.", uz: "-teen bilan tugaydigan sonlarda urg‘u -teen ga tushadi: fourTEEN, sixTEEN." },
          { en: "11 (eleven) and 12 (twelve) do not end in -teen.", ru: "11 (eleven) и 12 (twelve) — особые слова, без -teen.", uz: "11 (eleven) va 12 (twelve) — alohida so‘zlar, ular -teen bilan tugamaydi." },
        ],
        pattern: "four + teen = fourteen",
      },
      {
        t: "explain",
        head: { en: "Age and phone numbers", ru: "Возраст и номер телефона", uz: "Yosh va telefon raqami" },
        body: {
          en: "To ask about age, say: How old are you? Answer: I'm 12. Or: I'm 12 years old. Read a phone number one digit at a time. For 0, people often say “oh”, like the letter O.",
          ru: "Возраст спрашивают так: «How old are you?» — «Сколько тебе лет?». Ответ: «I'm 12» или «I'm 12 years old». Номер телефона читают по одной цифре, а 0 часто называют «oh» — как букву O.",
          uz: "Yoshni «How old are you?» — «Necha yoshdasiz?» deb so‘rashadi. Javob: «I'm 12» yoki «I'm 12 years old». Telefon raqami har bir raqam alohida o‘qiladi, 0 ni esa ko‘pincha O harfiga o‘xshatib «oh» deyishadi.",
        },
        rules: [
          { en: "Age: I'm 12. / I'm 12 years old. Not: I have 12 years.", ru: "Возраст: I'm 12. / I'm 12 years old. Нельзя: I have 12 years.", uz: "Yosh: I'm 12. / I'm 12 years old. «I have 12 years» deb bo‘lmaydi." },
          { en: "Phone: 90 123 45 07 = nine oh, one two three, four five, oh seven.", ru: "Телефон: 90 123 45 07 читается так: nine oh, one two three, four five, oh seven.", uz: "Telefon: 90 123 45 07 bunday o‘qiladi: nine oh, one two three, four five, oh seven." },
          { en: "Two same digits together: 55 = double five (or five five).", ru: "Две одинаковые цифры подряд: 55 = double five (или five five).", uz: "Ketma-ket ikkita bir xil raqam: 55 = double five (yoki five five)." },
        ],
        pattern: "I'm + number (+ years old)",
      },
      {
        t: "examples",
        items: [
          { en: "How old are you? — I'm twelve.", hl: "How old are you?", tr: { ru: "Сколько тебе лет? — Мне двенадцать.", uz: "Necha yoshdasan? — O‘n ikki yoshdaman." } },
          { en: "I'm fifteen years old.", hl: "years old", tr: { ru: "Мне пятнадцать лет.", uz: "Men o‘n besh yoshdaman." } },
          {
            en: "My sister is eight.", hl: "eight",
            tr: { ru: "Моей сестре восемь лет.", uz: "Singlim sakkiz yoshda." },
            note: { en: "You can say the age without “years old”.", ru: "Возраст можно назвать и без years old.", uz: "Yoshni years old so‘zlarisiz ham aytish mumkin." },
          },
          {
            en: "My phone number is 90 123 45 07.", hl: "90 123 45 07",
            tr: { ru: "Мой номер телефона — 90 123 45 07.", uz: "Mening telefon raqamim — 90 123 45 07." },
            note: { en: "Say: nine oh, one two three, four five, oh seven.", ru: "Читается: nine oh, one two three, four five, oh seven.", uz: "O‘qilishi: nine oh, one two three, four five, oh seven." },
          },
          { en: "Twelve plus eight is twenty.", hl: "twenty", tr: { ru: "Двенадцать плюс восемь — двадцать.", uz: "O‘n ikkiga sakkizni qo‘shsak, yigirma bo‘ladi." } },
          { en: "Open your books at page seventeen.", hl: "seventeen", tr: { ru: "Откройте книги на странице семнадцать.", uz: "Kitoblaringizning o‘n yettinchi betini oching." } },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "zero", ipa: "/ˈzɪərəʊ/", pos: "number",
            def: { en: "the number 0", ru: "Число 0 — «ничего, ни одного». В номерах телефонов вместо zero часто говорят oh.", uz: "0 soni — «hech narsa». Telefon raqamlarida zero o‘rniga ko‘pincha oh deyiladi." },
            tr: { ru: "ноль", uz: "nol" },
            ex: "Ten minus ten is zero.", exTr: { ru: "Десять минус десять — ноль.", uz: "O‘ndan o‘nni ayirsak, nol bo‘ladi." },
          },
          {
            w: "twelve", ipa: "/twelv/", pos: "number",
            def: { en: "the number 12 (10 + 2)", ru: "Число 12. Особое слово без -teen; не забудьте букву v: twelve.", uz: "12 soni. -teen siz alohida so‘z; v harfini unutmang: twelve." },
            tr: { ru: "двенадцать", uz: "o‘n ikki" },
            ex: "My brother is twelve.", exTr: { ru: "Моему брату двенадцать лет.", uz: "Ukam o‘n ikki yoshda." },
          },
          {
            w: "fifteen", ipa: "/ˌfɪfˈtiːn/", pos: "number",
            def: { en: "the number 15 (10 + 5)", ru: "Число 15. Обратите внимание: пишется fif-, а не five-.", uz: "15 soni. E’tibor bering: five- emas, fif- deb yoziladi." },
            tr: { ru: "пятнадцать", uz: "o‘n besh" },
            ex: "The break is fifteen minutes.", exTr: { ru: "Перемена длится пятнадцать минут.", uz: "Tanaffus o‘n besh daqiqa davom etadi." },
          },
          {
            w: "twenty", ipa: "/ˈtwenti/", pos: "number",
            def: { en: "the number 20 (10 + 10)", ru: "Число 20, то есть два раза по десять.", uz: "20 soni, ya’ni ikki marta o‘n." },
            tr: { ru: "двадцать", uz: "yigirma" },
            ex: "I'm twenty years old.", exTr: { ru: "Мне двадцать лет.", uz: "Men yigirma yoshdaman." },
          },
          {
            w: "old", ipa: "/əʊld/", pos: "adjective",
            def: { en: "We use it to talk about age: How old are you? I'm 12 years old.", ru: "В вопросе How old are you? и в ответе … years old это слово говорит о возрасте (дословно — «старый»).", uz: "How old are you? savolida va … years old javobida bu so‘z yoshni bildiradi (so‘zma-so‘z — «qari, keksa»)." },
            tr: { ru: "старый; (о возрасте) … лет", uz: "qari, keksa; (yosh haqida) … yoshda" },
            ex: "How old is your sister?", exTr: { ru: "Сколько лет твоей сестре?", uz: "Singling necha yoshda?" },
          },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I have 12 years.", right: "I'm 12 years old.",
            why: {
              en: "In English we use “be” for age: I'm 12. Do not use “have”.",
              ru: "В английском возраст выражают глаголом to be: I'm 12 (дословно «я есть 12»). Глагол have («иметь») здесь не используется.",
              uz: "Ingliz tilida yosh to be fe’li bilan aytiladi: I'm 12. Bu yerda have («ega bo‘lmoq») fe’li ishlatilmaydi.",
            },
          },
          {
            wrong: "fiveteen", right: "fifteen",
            why: {
              en: "In fifteen, five changes to fif-. In the same way, three changes to thir-: thirteen.",
              ru: "В числе 15 five превращается в fif-: fifteen. Так же three → thirteen (не threeteen).",
              uz: "15 sonida five so‘zi fif- ga aylanadi: fifteen. Xuddi shunday: three → thirteen (threeteen emas).",
            },
          },
          {
            wrong: "I'm 12 year old.", right: "I'm 12 years old.",
            why: {
              en: "For more than one year, add -s: years. Only “one year old” has no -s.",
              ru: "Если лет больше одного, нужно years с окончанием -s. Без -s только 1 year old.",
              uz: "Bir yildan ortiq bo‘lsa, years (-s qo‘shimchasi bilan) ishlatiladi. Faqat 1 year old -s siz yoziladi.",
            },
          },
        ],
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
          id: "prea1-numbers-e3", kind: "listen",
          instr: { en: "Listen and choose the phone number you hear.", ru: "Послушайте и выберите номер телефона, который вы услышали.", uz: "Tinglang va eshitgan telefon raqamingizni tanlang." },
          say: "My phone number is nine three, four oh seven, one eight, six two.",
          prompt: "What is the phone number?",
          options: ["93 470 18 62", "39 407 18 62", "93 407 18 62", "93 407 80 62"], answer: 2,
          hint: { en: "Remember: “oh” means 0.", ru: "Помните: «oh» — это 0.", uz: "Esda tuting: «oh» — bu 0." },
          why: { en: "nine three = 93, four oh seven = 407 (oh = 0), one eight = 18, six two = 62.", ru: "Мы слышим: nine three = 93, four oh seven = 407, one eight = 18, six two = 62. Помните: oh — это 0.", uz: "Eshitganimiz: nine three = 93, four oh seven = 407, one eight = 18, six two = 62. Esda tuting: oh — bu 0." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e4", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
          prompt: "How ___ are you? — I'm 14.", answer: ["old"],
          tr: { ru: "Сколько тебе лет? — Мне 14.", uz: "Necha yoshdasan? — 14 yoshdaman." },
          hint: { en: "This word is also in “… years old”.", ru: "Это слово есть и в выражении «… years old».", uz: "Bu so‘z «… years old» iborasida ham bor." },
          why: { en: "We ask about age like this: How old are you?", ru: "Возраст спрашивают вопросом How old are you? — дословно «Насколько ты старый?».", uz: "Yosh How old are you? savoli bilan so‘raladi." },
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
          id: "prea1-numbers-e6", kind: "order",
          instr: { en: "Put the words in order to make a sentence.", ru: "Составьте предложение из слов.", uz: "So‘zlardan gap tuzing." },
          words: ["I'm", "thirteen", "years", "old"], extra: ["have"],
          tr: { ru: "Мне тринадцать лет.", uz: "Men o‘n uch yoshdaman." },
          hint: { en: "Start with “I'm”. One word is not needed.", ru: "Начните с I'm. Одно слово лишнее.", uz: "I'm bilan boshlang. Bitta so‘z ortiqcha." },
          why: { en: "I'm thirteen years old. For age we use “I'm” (I am), not “have”.", ru: "I'm thirteen years old. Для возраста используется I'm (I am), а не have.", uz: "I'm thirteen years old. Yosh haqida I'm (I am) ishlatiladi, have emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e7", kind: "fix",
          instr: { en: "Find the wrong word and correct it.", ru: "Найдите неправильное слово и исправьте его.", uz: "Noto‘g‘ri so‘zni toping va uni to‘g‘rilang." },
          sentence: "Tom is eightteen years old.", at: 2, answer: ["eighteen", "18"],
          hint: { en: "Check the spelling of the number.", ru: "Проверьте написание числа.", uz: "Sonning yozilishini tekshiring." },
          why: { en: "Eighteen has only one t: eigh-teen.", ru: "В eighteen одна буква t: eigh-teen. Две t писать не нужно.", uz: "eighteen so‘zida bitta t harfi bor: eigh-teen. Ikkita t yozilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e8", kind: "dict",
          instr: { en: "Listen and write what you hear.", ru: "Послушайте и запишите то, что слышите.", uz: "Tinglang va eshitganingizni yozing." },
          say: "I'm twelve years old.",
          answer: ["I'm twelve years old.", "I am twelve years old.", "I'm 12 years old.", "I am 12 years old."],
          hint: { en: "There are four words. You can write the number as a word or in digits.", ru: "Здесь четыре слова. Число можно написать словом или цифрами.", uz: "Bu yerda to‘rtta so‘z bor. Sonni so‘z bilan yoki raqam bilan yozish mumkin." },
          why: { en: "“I'm twelve years old.” means the person is 12.", ru: "«I'm twelve years old.» — «Мне двенадцать лет».", uz: "«I'm twelve years old.» — «Men o‘n ikki yoshdaman»." },
        },
      },
    ],
  },
];
