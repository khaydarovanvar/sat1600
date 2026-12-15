/* English Academy · unit prea1-u7 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "prea1-class", level: "prea1", unit: "prea1-u7", title: "Classroom English",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to ask your teacher for help in English (repeat, explain, spell), say sorry when you are late, and name the things on your desk.",
      ru: "Вы сможете попросить учителя о помощи по-английски (повторить, объяснить, продиктовать по буквам), извиниться за опоздание и назвать предметы на парте.",
      uz: "Siz o‘qituvchidan ingliz tilida yordam so‘ray olasiz (takrorlash, tushuntirish, harflab aytish), kechikkaningizda uzr so‘ray olasiz va partangizdagi narsalarni nomlay olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "When you don't understand", ru: "Когда вы не понимаете", uz: "Tushunmaganingizda" },
        body: {
          en: "In an English lesson you often need help. Don't stop and don't be quiet: ask! These questions help you every day. Say please, and say them in English, not in your language.",
          ru: "На уроке английского помощь нужна постоянно. Не молчите — спрашивайте! Эти фразы пригодятся на каждом уроке. Добавляйте please (пожалуйста) и говорите их по-английски, а не по-русски: так вы тренируетесь даже тогда, когда чего-то не поняли.",
          uz: "Ingliz tili darsida yordam tez-tez kerak bo‘ladi. Jim o‘tirmang — so‘rang! Bu iboralar har bir darsda asqotadi. please (iltimos) so‘zini qo‘shing va ularni o‘zbekcha emas, inglizcha ayting: shunda tushunmagan paytingizda ham mashq qilasiz.",
        },
        rules: [
          { en: "Can you repeat that, please? — say it again, please.", ru: "Can you repeat that, please? — Повторите, пожалуйста.", uz: "Can you repeat that, please? — Iltimos, yana bir marta ayting." },
          { en: "Sorry, I don't understand. — don't = do not.", ru: "Sorry, I don't understand. — Извините, я не понимаю. (don't = do not)", uz: "Sorry, I don't understand. — Kechirasiz, tushunmadim. (don't = do not)" },
          { en: "How do you say … in English? — you know the word in your language, you want the English word.", ru: "How do you say … in English? — Как сказать … по-английски? Вы знаете слово по-русски и хотите узнать английское.", uz: "How do you say … in English? — … inglizcha qanday bo‘ladi? So‘zni o‘zbekcha bilasiz, inglizchasini bilmoqchisiz." },
          { en: "What does … mean? — you know the English word, you want its meaning.", ru: "What does … mean? — Что значит …? Вы слышали английское слово и хотите узнать его значение.", uz: "What does … mean? — … nima degani? Inglizcha so‘zni eshitdingiz va ma’nosini bilmoqchisiz." },
          { en: "Can you speak slowly, please? · How do you spell it?", ru: "Can you speak slowly, please? — Говорите медленнее, пожалуйста. · How do you spell it? — Как это пишется (по буквам)?", uz: "Can you speak slowly, please? — Iltimos, sekinroq gapiring. · How do you spell it? — Bu qanday yoziladi (harfma-harf)?" },
        ],
        pattern: "How do you say + your word + in English? · What does + English word + mean?",
      },
      {
        t: "explain",
        head: { en: "At the door and on your desk", ru: "У двери и на парте", uz: "Eshik oldida va parta ustida" },
        body: {
          en: "Are you late? Knock on the door and ask: May I come in? The teacher says: Yes, come in. Then say: I'm sorry I'm late. On your desk you have a book, a notebook, a pen and a pencil. The teacher writes on the board. For one thing, say a before the word: a pen, a desk.",
          ru: "Опоздали? Постучите в дверь и спросите: May I come in? — Можно войти? Учитель ответит: Yes, come in. — Да, входи. Потом скажите: I'm sorry I'm late. — Извините за опоздание. На парте (desk) лежат book (книга), notebook (тетрадь), pen (ручка) и pencil (карандаш). Учитель пишет на board (доске). Когда предмет один, перед словом ставится a: a pen, a desk.",
          uz: "Kechikdingizmi? Eshikni taqillating va so‘rang: May I come in? — Kirsam maylimi? O‘qituvchi: Yes, come in. — Ha, kiring, deydi. Keyin ayting: I'm sorry I'm late. — Kechikkanim uchun uzr. Partangizda (desk) book (kitob), notebook (daftar), pen (ruchka) va pencil (qalam) bor. O‘qituvchi board (doska)ga yozadi. Narsa bitta bo‘lsa, so‘zdan oldin a qo‘yiladi: a pen, a desk.",
        },
        rules: [
          { en: "May I come in? — a very polite question at the door.", ru: "May I come in? — очень вежливый вопрос у двери.", uz: "May I come in? — eshik oldida juda xushmuomala savol." },
          { en: "I'm sorry I'm late. (NOT Sorry for late.)", ru: "I'm sorry I'm late. (НЕ «Sorry for late».)", uz: "I'm sorry I'm late. («Sorry for late» — XATO.)" },
          { en: "One thing: a pen, a book. Two or more: two pens, three books.", ru: "Один предмет: a pen, a book. Два и больше: two pens, three books.", uz: "Bitta narsa: a pen, a book. Ikki va undan ko‘p: two pens, three books." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "Can you repeat that, please?", hl: "repeat that", tr: { ru: "Повторите, пожалуйста.", uz: "Iltimos, yana bir marta ayting." } },
          {
            en: "Sorry, I don't understand.", hl: "I don't understand", tr: { ru: "Извините, я не понимаю.", uz: "Kechirasiz, tushunmadim." },
            note: { en: "don't = do not. Not “I not understand”.", ru: "don't = do not. Нельзя сказать «I not understand».", uz: "don't = do not. «I not understand» deyilmaydi." },
          },
          { en: "Can you speak slowly, please?", hl: "slowly", tr: { ru: "Говорите медленнее, пожалуйста.", uz: "Iltimos, sekinroq gapiring." } },
          { en: "How do you say this in English?", hl: "How do you say", tr: { ru: "Как это сказать по-английски?", uz: "Buni inglizcha qanday aytiladi?" } },
          {
            en: "What does “notebook” mean?", hl: "What does", tr: { ru: "Что значит «notebook»?", uz: "«notebook» nima degani?" },
            note: { en: "The word mean goes at the end, without -s.", ru: "Глагол mean стоит в конце и без -s.", uz: "mean fe’li oxirida keladi va -s olmaydi." },
          },
          { en: "How do you spell your name?", hl: "spell", tr: { ru: "Как пишется ваше имя (по буквам)?", uz: "Ismingiz qanday yoziladi (harfma-harf)?" } },
          { en: "May I come in?", hl: "May I come in?", tr: { ru: "Можно войти?", uz: "Kirsam maylimi?" } },
          {
            en: "I'm sorry I'm late.", hl: "I'm sorry I'm late", tr: { ru: "Извините за опоздание.", uz: "Kechikkanim uchun uzr." },
            note: { en: "Two times I'm: I'm sorry + I'm late.", ru: "Два раза I'm: I'm sorry (мне жаль) + I'm late (я опоздал).", uz: "Ikki marta I'm: I'm sorry (uzr) + I'm late (kechikdim)." },
          },
          { en: "This is my pencil.", hl: "pencil", tr: { ru: "Это мой карандаш.", uz: "Bu mening qalamim." } },
          { en: "The book is on the desk.", hl: "on the desk", tr: { ru: "Книга на парте.", uz: "Kitob parta ustida." } },
          { en: "Look at the board, please.", hl: "the board", tr: { ru: "Посмотрите на доску, пожалуйста.", uz: "Iltimos, doskaga qarang." } },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "pen", ipa: "/pen/", pos: "noun", def: { en: "you write with it, with ink", ru: "Ею пишут чернилами. Не путайте: pen — ручка, pencil — карандаш.", uz: "U bilan siyohda yoziladi. Adashtirmang: pen — ruchka, pencil — qalam." }, tr: { ru: "ручка", uz: "ruchka" }, ex: "Can I have a pen?", exTr: { ru: "Можно мне ручку?", uz: "Menga ruchka bering-chi?" } },
          { w: "pencil", ipa: "/ˈpen.səl/", pos: "noun", def: { en: "you write or draw with it; you can rub it out", ru: "Им пишут и рисуют; написанное можно стереть ластиком.", uz: "U bilan yoziladi va chiziladi; yozilganini o‘chirgich bilan o‘chirsa bo‘ladi." }, tr: { ru: "карандаш", uz: "qalam" }, ex: "My pencil is red.", exTr: { ru: "Мой карандаш красный.", uz: "Mening qalamim qizil." } },
          { w: "book", ipa: "/bʊk/", pos: "noun", def: { en: "you read it; it has many pages", ru: "Её читают; в ней много страниц. Учебник — тоже book.", uz: "Uni o‘qiysiz; unda ko‘p sahifa bor. Darslik ham book deyiladi." }, tr: { ru: "книга, учебник", uz: "kitob, darslik" }, ex: "Open your book.", exTr: { ru: "Откройте книгу.", uz: "Kitobingizni oching." } },
          { w: "notebook", ipa: "/ˈnəʊt.bʊk/", pos: "noun", def: { en: "a book with empty pages; you write in it", ru: "Тетрадь: в ней пустые страницы, в ней пишут. Иногда так называют и ноутбук.", uz: "Daftar: bo‘sh sahifali, unga yoziladi. Ba’zan noutbuk ham shunday ataladi." }, tr: { ru: "тетрадь", uz: "daftar" }, ex: "Write the words in your notebook.", exTr: { ru: "Запишите слова в тетрадь.", uz: "So‘zlarni daftaringizga yozing." } },
          { w: "desk", ipa: "/desk/", pos: "noun", def: { en: "a table for school or work", ru: "Стол для учёбы или работы; в классе — парта.", uz: "O‘qish yoki ish uchun stol; sinfda — parta." }, tr: { ru: "парта, письменный стол", uz: "parta, yozuv stoli" }, ex: "My bag is under the desk.", exTr: { ru: "Моя сумка под партой.", uz: "Sumkam parta tagida." } },
          { w: "board", ipa: "/bɔːd/", pos: "noun", def: { en: "the big flat thing on the wall; the teacher writes on it", ru: "Большая доска на стене: на ней пишет учитель.", uz: "Devordagi katta doska: o‘qituvchi unga yozadi." }, tr: { ru: "доска", uz: "doska" }, ex: "The teacher writes on the board.", exTr: { ru: "Учитель пишет на доске.", uz: "O‘qituvchi doskaga yozadi." } },
          { w: "repeat", ipa: "/rɪˈpiːt/", pos: "verb", def: { en: "say again", ru: "Сказать ещё раз, повторить.", uz: "Yana bir marta aytmoq, takrorlamoq." }, tr: { ru: "повторять", uz: "takrorlamoq" }, ex: "Listen and repeat.", exTr: { ru: "Послушайте и повторите.", uz: "Tinglang va takrorlang." } },
          { w: "understand", ipa: "/ˌʌn.dəˈstænd/", pos: "verb", def: { en: "know what something means", ru: "Знать, что что-то значит; понимать.", uz: "Biror narsaning ma’nosini bilmoq; tushunmoq." }, tr: { ru: "понимать", uz: "tushunmoq" }, ex: "I understand the question.", exTr: { ru: "Я понимаю вопрос.", uz: "Men savolni tushunaman." } },
          { w: "mean", ipa: "/miːn/", pos: "verb", def: { en: "have a meaning", ru: "Значить, иметь значение: What does it mean? — Что это значит?", uz: "Ma’noga ega bo‘lmoq: What does it mean? — Bu nima degani?" }, tr: { ru: "значить", uz: "ma’noni bildirmoq" }, ex: "What does “desk” mean?", exTr: { ru: "Что значит «desk»?", uz: "«desk» nima degani?" } },
          { w: "spell", ipa: "/spel/", pos: "verb", def: { en: "say or write the letters of a word", ru: "Назвать или написать слово по буквам.", uz: "So‘zni harfma-harf aytmoq yoki yozmoq." }, tr: { ru: "произносить по буквам", uz: "harflab aytmoq" }, ex: "Can you spell it, please?", exTr: { ru: "Продиктуйте по буквам, пожалуйста.", uz: "Iltimos, harflab ayting." } },
          { w: "late", ipa: "/leɪt/", pos: "adjective", def: { en: "after the right time", ru: "Позже нужного времени: I'm late — я опоздал(а).", uz: "Kerakli vaqtdan keyin: I'm late — kechikdim." }, tr: { ru: "опоздавший, поздно", uz: "kechikkan, kech" }, ex: "Sorry, I'm late.", exTr: { ru: "Извините, я опоздал.", uz: "Kechirasiz, kechikdim." } },
          { w: "slowly", ipa: "/ˈsləʊ.li/", pos: "adverb", def: { en: "not fast", ru: "Не быстро, медленно.", uz: "Tez emas, sekin." }, tr: { ru: "медленно", uz: "sekin" }, ex: "Please speak slowly.", exTr: { ru: "Пожалуйста, говорите медленно.", uz: "Iltimos, sekin gapiring." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Aziz", voice: "m", text: "Good morning! May I come in?", tr: { ru: "Доброе утро! Можно войти?", uz: "Xayrli tong! Kirsam maylimi?" } },
          { who: "Teacher", voice: "f", text: "Yes, come in, Aziz.", tr: { ru: "Да, входи, Азиз.", uz: "Ha, kir, Aziz." } },
          { who: "Aziz", voice: "m", text: "I'm sorry I'm late.", tr: { ru: "Извините за опоздание.", uz: "Kechikkanim uchun uzr." } },
          { who: "Teacher", voice: "f", text: "That's OK. Sit down and open your notebook.", tr: { ru: "Ничего. Садись и открой тетрадь.", uz: "Mayli. O‘tir va daftaringni och." } },
          { who: "Madina", voice: "f2", text: "Excuse me, how do you say this in English?", tr: { ru: "Извините, как это сказать по-английски?", uz: "Kechirasiz, buni inglizcha qanday aytiladi?" } },
          { who: "Teacher", voice: "f", text: "It's a pencil.", tr: { ru: "Это карандаш.", uz: "Bu qalam." } },
          { who: "Madina", voice: "f2", text: "Sorry, I don't understand. Can you repeat that, please?", tr: { ru: "Извините, я не поняла. Повторите, пожалуйста.", uz: "Kechirasiz, tushunmadim. Iltimos, yana bir marta ayting." } },
          { who: "Teacher", voice: "f", text: "Pencil. P-E-N-C-I-L.", tr: { ru: "Pencil — карандаш. P-E-N-C-I-L.", uz: "Pencil — qalam. P-E-N-C-I-L." } },
          { who: "Madina", voice: "f2", text: "Thank you!", tr: { ru: "Спасибо!", uz: "Rahmat!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I not understand.", right: "I don't understand.",
            why: { en: "In English, not needs a helper verb here: do + not = don't.", ru: "По-русски «я не понимаю», но в английском перед not нужен вспомогательный глагол do: I don't (= do not) understand.", uz: "O‘zbekchada «tushunmayapman» deymiz, inglizchada esa not dan oldin yordamchi do fe’li kerak: I don't (= do not) understand." },
          },
          {
            wrong: "How to say this in English?", right: "How do you say this in English?",
            why: { en: "This is a word-for-word copy from Russian or Uzbek. English questions need do you.", ru: "Это калька с «Как сказать…?». В английском вопросе нужны do you: How do you say…?", uz: "Bu «Qanday aytiladi…?» ning so‘zma-so‘z tarjimasi. Inglizcha savolda do you kerak: How do you say…?" },
          },
          {
            wrong: "What means “desk”?", right: "What does “desk” mean?",
            why: { en: "Use What does + word + mean? The verb mean goes at the end.", ru: "Правильно: What does + слово + mean? Глагол mean уходит в конец, а does — после What.", uz: "To‘g‘risi: What does + so‘z + mean? mean fe’li oxiriga o‘tadi, does esa What dan keyin keladi." },
          },
          {
            wrong: "Sorry for late.", right: "I'm sorry I'm late.",
            why: { en: "Late is not a noun. Say a full sentence: I'm sorry I'm late.", ru: "Late — не существительное, «for late» сказать нельзя. Скажите целиком: I'm sorry I'm late.", uz: "Late — ot emas, «for late» deyilmaydi. To‘liq ayting: I'm sorry I'm late." },
          },
          {
            wrong: "Repeat!", right: "Can you repeat that, please?",
            why: { en: "One word sounds like an order. A question with please is polite.", ru: "Одно слово «Repeat!» звучит как приказ. Вопрос с please — вежливо.", uz: "Bitta «Repeat!» so‘zi buyruqdek eshitiladi. please bilan savol — xushmuomala." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-class-e1", kind: "mc", instr: CHOOSE,
          prompt: "You did not hear the teacher. What do you say?",
          options: ["Can you repeat that, please?", "May I come in?", "I'm sorry I'm late."], answer: 0,
          hint: { en: "You want to hear it again.", ru: "Вы хотите услышать это ещё раз.", uz: "Siz buni yana bir marta eshitmoqchisiz." },
          why: { en: "Can you repeat that, please? = say it again, please.", ru: "Can you repeat that, please? — Повторите, пожалуйста.", uz: "Can you repeat that, please? — Iltimos, yana bir marta ayting." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-class-e2", kind: "match",
          instr: { en: "Match the word with its meaning.", ru: "Соедините слово с переводом.", uz: "So‘zni tarjimasi bilan moslang." },
          pairs: [
            { en: "pen", m: { en: "you write with ink", ru: "ручка", uz: "ruchka" } },
            { en: "pencil", m: { en: "you write or draw, you can rub it out", ru: "карандаш", uz: "qalam" } },
            { en: "book", m: { en: "you read it", ru: "книга", uz: "kitob" } },
            { en: "notebook", m: { en: "you write in it", ru: "тетрадь", uz: "daftar" } },
            { en: "desk", m: { en: "a school table", ru: "парта", uz: "parta" } },
            { en: "board", m: { en: "the teacher writes on it", ru: "доска", uz: "doska" } },
          ],
          hint: { en: "pen and pencil are different things.", ru: "pen и pencil — разные предметы.", uz: "pen va pencil — har xil narsalar." },
          why: { en: "You write with a pen (ink) or a pencil; you read a book; you write in a notebook; you sit at a desk; the teacher writes on the board.", ru: "pen — ручка, pencil — карандаш, book — книга, notebook — тетрадь, desk — парта, board — доска.", uz: "pen — ruchka, pencil — qalam, book — kitob, notebook — daftar, desk — parta, board — doska." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-class-e3", kind: "match",
          instr: { en: "Match the phrase with the situation.", ru: "Соедините фразу с ситуацией.", uz: "Iborani vaziyat bilan moslang." },
          pairs: [
            { en: "May I come in?", m: { en: "You are at the door.", ru: "Вы стоите у двери класса.", uz: "Siz sinf eshigi oldidasiz." } },
            { en: "I'm sorry I'm late.", m: { en: "The lesson started ten minutes ago.", ru: "Урок начался десять минут назад.", uz: "Dars o‘n daqiqa oldin boshlangan." } },
            { en: "Can you speak slowly, please?", m: { en: "The teacher speaks very fast.", ru: "Учитель говорит очень быстро.", uz: "O‘qituvchi juda tez gapiryapti." } },
            { en: "How do you spell it?", m: { en: "You want to write the word.", ru: "Вы хотите записать слово.", uz: "Siz so‘zni yozib olmoqchisiz." } },
          ],
          hint: { en: "Think: where are you, what do you need?", ru: "Подумайте: где вы и что вам нужно?", uz: "O‘ylang: qayerdasiz va sizga nima kerak?" },
          why: { en: "At the door: May I come in? Late: I'm sorry I'm late. Too fast: speak slowly. To write a word: How do you spell it?", ru: "У двери — May I come in? Опоздали — I'm sorry I'm late. Слишком быстро — speak slowly. Чтобы записать слово — How do you spell it?", uz: "Eshik oldida — May I come in? Kechikdingiz — I'm sorry I'm late. Juda tez — speak slowly. So‘zni yozish uchun — How do you spell it?" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-class-e4", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "Sorry, I don't ___.", answer: ["understand"],
          tr: { ru: "Извините, я не понимаю.", uz: "Kechirasiz, tushunmadim." },
          hint: { en: "know the meaning", ru: "понимать", uz: "tushunmoq" },
          why: { en: "Sorry, I don't understand. — understand = know the meaning.", ru: "Sorry, I don't understand. — understand значит «понимать».", uz: "Sorry, I don't understand. — understand «tushunmoq» degani." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-class-e5", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "How do you ___ this in English?", answer: ["say"],
          tr: { ru: "Как это сказать по-английски?", uz: "Buni inglizcha qanday aytiladi?" },
          hint: { en: "the verb for speaking a word", ru: "сказать", uz: "aytmoq" },
          why: { en: "How do you say … in English? asks for the English word.", ru: "How do you say … in English? — так спрашивают английское слово.", uz: "How do you say … in English? — inglizcha so‘zni shunday so‘raymiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-class-e6", kind: "mc", instr: CHOOSE,
          prompt: "You hear the English word “board”, but you don't know what it is. Ask:",
          options: ["What does “board” mean?", "How do you say “board” in English?", "What means “board”?"], answer: 0,
          wrong: {
            1: { en: "“board” is already English. Use How do you say… for a word from YOUR language.", ru: "«board» — уже английское слово. How do you say… — для слова из ВАШЕГО языка.", uz: "«board» — allaqachon inglizcha so‘z. How do you say… — SIZNING tilingizdagi so‘z uchun." },
            2: { en: "The question needs does, and mean goes at the end.", ru: "В вопросе нужно does, а mean ставится в конец.", uz: "Savolda does kerak, mean esa oxiriga qo‘yiladi." },
          },
          hint: { en: "You know the English word; you want the meaning.", ru: "Английское слово вы знаете; нужно его значение.", uz: "Inglizcha so‘zni bilasiz; sizga uning ma’nosi kerak." },
          why: { en: "What does + English word + mean? asks for the meaning.", ru: "What does + английское слово + mean? — так спрашивают значение.", uz: "What does + inglizcha so‘z + mean? — ma’noni shunday so‘raymiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-class-e7", kind: "order", instr: ORDER_Q,
          words: ["How", "do", "you", "say", "this", "in", "English"],
          tr: { ru: "Как это сказать по-английски?", uz: "Buni inglizcha qanday aytiladi?" },
          hint: { en: "How do you say + this + in English?", ru: "How do you say + this + in English?", uz: "How do you say + this + in English?" },
          why: { en: "How do you say this in English? — in English goes at the end.", ru: "How do you say this in English? — in English стоит в конце.", uz: "How do you say this in English? — in English oxirida turadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-class-e8", kind: "order", instr: ORDER,
          words: ["I'm", "sorry", "I'm", "late"], extra: ["for"],
          tr: { ru: "Извините за опоздание.", uz: "Kechikkanim uchun uzr." },
          hint: { en: "Two times I'm. One word is extra.", ru: "Два раза I'm. Одно слово лишнее.", uz: "Ikki marta I'm. Bitta so‘z ortiqcha." },
          why: { en: "I'm sorry I'm late. We don't say “for late”.", ru: "I'm sorry I'm late. «for late» не говорят.", uz: "I'm sorry I'm late. «for late» deyilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-class-e9", kind: "fix", instr: FIX,
          sentence: "What does board means?", at: 3, answer: ["mean"],
          hint: { en: "After does, the verb has no -s.", ru: "После does глагол без -s.", uz: "does dan keyin fe’l -s olmaydi." },
          why: { en: "does already has the -s, so mean is without -s: What does board mean?", ru: "-s уже есть в does, поэтому mean без -s: What does board mean?", uz: "-s allaqachon does da bor, shuning uchun mean -s siz: What does board mean?" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-class-e10", kind: "fix", instr: FIX,
          sentence: "Sorry, I not understand.", at: 2, answer: ["don't", "dont"],
          hint: { en: "do + not = ?", ru: "do + not = ?", uz: "do + not = ?" },
          why: { en: "English needs do: I don't understand.", ru: "В английском нужен do: I don't understand.", uz: "Ingliz tilida do kerak: I don't understand." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-class-e11", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which are polite ways to ask the teacher for help?",
          options: ["Can you repeat that, please?", "Repeat!", "Can you speak slowly, please?", "What means pencil?"], answer: [0, 2],
          hint: { en: "Look for please and correct questions.", ru: "Ищите please и правильные вопросы.", uz: "please bor va to‘g‘ri tuzilgan savollarni qidiring." },
          why: { en: "Questions with Can you … please? are polite. “Repeat!” is an order, and “What means pencil?” is wrong: What does pencil mean?", ru: "Вопросы Can you … please? вежливые. «Repeat!» — приказ, а «What means pencil?» — ошибка: What does pencil mean?", uz: "Can you … please? savollari xushmuomala. «Repeat!» — buyruq, «What means pencil?» esa xato: What does pencil mean?" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-class-e12", kind: "listen", instr: LISTEN,
          say: "Please open your notebook and write the new words.",
          prompt: "What do you open?",
          options: ["your book", "your notebook", "the door"], answer: 1,
          hint: { en: "Listen for the word after your.", ru: "Слушайте слово после your.", uz: "your dan keyingi so‘zga quloq soling." },
          why: { en: "The teacher says: open your notebook.", ru: "Учитель говорит: open your notebook — откройте тетрадь.", uz: "O‘qituvchi: open your notebook — daftaringizni oching, deydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-class-e13", kind: "listen", instr: LISTEN,
          say: "Excuse me, can you spell that, please?",
          prompt: "What does the student want?",
          options: ["the letters of the word", "a new pen", "to go home"], answer: 0,
          hint: { en: "spell = say the letters.", ru: "spell — назвать буквы.", uz: "spell — harflarni aytmoq." },
          why: { en: "Can you spell that? = say the letters, please.", ru: "Can you spell that? — Назовите буквы, пожалуйста.", uz: "Can you spell that? — Iltimos, harflarini ayting." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-class-e14", kind: "dict", instr: DICT,
          say: "May I come in?", answer: ["May I come in?"],
          hint: { en: "Four words. A question at the door.", ru: "Четыре слова. Вопрос у двери.", uz: "To‘rt so‘z. Eshik oldidagi savol." },
          why: { en: "May I come in? — a polite question.", ru: "May I come in? — Можно войти?", uz: "May I come in? — Kirsam maylimi?" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-class-e15", kind: "dict", instr: DICT,
          say: "I don't understand.", answer: ["I don't understand.", "I do not understand."],
          hint: { en: "Three words. don't has an apostrophe.", ru: "Три слова. В don't есть апостроф.", uz: "Uch so‘z. don't da apostrof bor." },
          why: { en: "I don't understand. — don't = do not.", ru: "I don't understand. — Я не понимаю.", uz: "I don't understand. — Tushunmadim." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "You are Aziz. You are late for your English lesson. Read Aziz's lines aloud.",
          ru: "Вы — Азиз. Вы опоздали на урок английского. Прочитайте реплики Азиза вслух.",
          uz: "Siz — Azizsiz. Ingliz tili darsiga kechikdingiz. Azizning gaplarini ovoz chiqarib o‘qing.",
        },
        lines: [
          { who: "Aziz", voice: "m", text: "Good morning! May I come in?", tr: { ru: "Доброе утро! Можно войти?", uz: "Xayrli tong! Kirsam maylimi?" } },
          { who: "Teacher", voice: "f", text: "Yes, come in.", tr: { ru: "Да, входи.", uz: "Ha, kir." } },
          { who: "Aziz", voice: "m", text: "I'm sorry I'm late.", tr: { ru: "Извините за опоздание.", uz: "Kechikkanim uchun uzr." } },
          { who: "Teacher", voice: "f", text: "That's OK. Open your book.", tr: { ru: "Ничего. Открой книгу.", uz: "Mayli. Kitobingni och." } },
          { who: "Aziz", voice: "m", text: "Sorry, I don't understand. Can you repeat that, please?", tr: { ru: "Извините, я не понял. Повторите, пожалуйста.", uz: "Kechirasiz, tushunmadim. Iltimos, yana bir marta ayting." } },
        ],
      },
      {
        t: "write", min: 10,
        prompt: {
          en: "You are late for class. Write what you say at the door, then ask the teacher two questions for help.",
          ru: "Вы опоздали на урок. Напишите, что вы скажете у двери, а потом задайте учителю два вопроса, чтобы получить помощь.",
          uz: "Darsga kechikdingiz. Eshik oldida nima deyishingizni yozing, keyin o‘qituvchiga yordam so‘rab ikkita savol bering.",
        },
        tips: [
          { en: "Start with May I come in?", ru: "Начните с May I come in?", uz: "May I come in? bilan boshlang." },
          { en: "Use please in your questions.", ru: "Используйте please в вопросах.", uz: "Savollaringizda please ishlating." },
        ],
        model: "May I come in? I'm sorry I'm late. Can you repeat that, please? What does “notebook” mean?",
        modelTr: {
          ru: "Можно войти? Извините за опоздание. Повторите, пожалуйста. Что значит «notebook»?",
          uz: "Kirsam maylimi? Kechikkanim uchun uzr. Iltimos, yana bir marta ayting. «notebook» nima degani?",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-class-q1", kind: "mc", instr: CHOOSE,
        prompt: "The lesson starts at 9:00. You come at 9:10. You say:",
        options: ["I'm sorry I'm late.", "See you tomorrow.", "I don't understand."], answer: 0,
        hint: { en: "You are late.", ru: "Вы опоздали.", uz: "Siz kechikdingiz." },
        why: { en: "When you are late, say: I'm sorry I'm late.", ru: "Когда опоздали, говорят: I'm sorry I'm late.", uz: "Kechikkanda: I'm sorry I'm late, deyiladi." },
      },
      {
        id: "prea1-class-q2", kind: "fill",
        instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
        prompt: "What does “desk” ___?", answer: ["mean"],
        tr: { ru: "Что значит «desk»?", uz: "«desk» nima degani?" },
        hint: { en: "have a meaning", ru: "значить", uz: "ma’noni bildirmoq" },
        why: { en: "What does … mean? — mean without -s.", ru: "What does … mean? — mean без -s.", uz: "What does … mean? — mean -s siz." },
      },
      {
        id: "prea1-class-q3", kind: "mc", instr: CHOOSE,
        prompt: "Which question is correct?",
        options: ["How do you say this in English?", "How you say this in English?", "How to say this in English?"], answer: 0,
        hint: { en: "The question needs do you.", ru: "В вопросе нужно do you.", uz: "Savolda do you kerak." },
        why: { en: "How do you say this in English? — do you is necessary.", ru: "How do you say this in English? — без do you нельзя.", uz: "How do you say this in English? — do you siz bo‘lmaydi." },
      },
      {
        id: "prea1-class-q4", kind: "order", instr: ORDER_Q,
        words: ["Can", "you", "repeat", "that", "please"],
        tr: { ru: "Повторите, пожалуйста.", uz: "Iltimos, yana bir marta ayting." },
        hint: { en: "Can you … ? please goes at the end.", ru: "Can you … ? please в конце.", uz: "Can you … ? please oxirida." },
        why: { en: "Can you repeat that, please?", ru: "Can you repeat that, please? — Повторите, пожалуйста.", uz: "Can you repeat that, please? — Iltimos, yana bir marta ayting." },
      },
      {
        id: "prea1-class-q5", kind: "listen", instr: LISTEN,
        say: "Look at the board, please.",
        prompt: "Where do you look?",
        options: ["at the board", "at the book", "at the door"], answer: 0,
        hint: { en: "The teacher writes on it.", ru: "На этом пишет учитель.", uz: "Bunga o‘qituvchi yozadi." },
        why: { en: "Look at the board: use your eyes and look at the board on the wall.", ru: "Look at the board — посмотрите на доску.", uz: "Look at the board — doskaga qarang." },
      },
    ],
  },
  {
    id: "prea1-imperatives", level: "prea1", unit: "prea1-u7", title: "Sit down, please: instructions",
    mins: 20, skills: ["grammar", "listening", "speaking"],
    goal: {
      en: "You will understand and give classroom instructions: Open your book, Don't talk, Let's start — and make them polite with please.",
      ru: "Вы будете понимать и давать указания на уроке: Open your book, Don't talk, Let's start — и делать их вежливыми с помощью please.",
      uz: "Siz darsdagi ko‘rsatmalarni tushunasiz va o‘zingiz ham bera olasiz: Open your book, Don't talk, Let's start — va ularni please bilan xushmuomala qilasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Instructions start with the verb", ru: "Указание начинается с глагола", uz: "Ko‘rsatma fe’l bilan boshlanadi" },
        body: {
          en: "To tell someone what to do, start with the verb: Open your book. Sit down. Listen. There is no I or you before the verb, and no -s or to. It is the same for one person and for the whole class. Add please to be polite: Please sit down. / Sit down, please.",
          ru: "Чтобы сказать, что нужно сделать, начните с глагола в начальной форме: Open your book. — Откройте книгу. Sit down. — Садитесь. Перед глаголом нет I или you, к глаголу не добавляются -s или to. Форма одна и та же и для одного человека («сядь»), и для всего класса («сядьте»). Чтобы было вежливо, добавьте please в начале или в конце: Please sit down. / Sit down, please.",
          uz: "Kimgadir nima qilishni aytish uchun gapni fe’lning boshlang‘ich shakli bilan boshlang: Open your book. — Kitobingizni oching. Sit down. — O‘tiring. Fe’ldan oldin I yoki you bo‘lmaydi, fe’lga -s yoki to qo‘shilmaydi. Shakl bitta odam uchun ham («o‘tir»), butun sinf uchun ham («o‘tiring») bir xil. Xushmuomala bo‘lishi uchun boshida yoki oxirida please qo‘shing: Please sit down. / Sit down, please.",
        },
        rules: [
          { en: "Verb + …: Open your book. Close the door. Look at the board.", ru: "Глагол + …: Open your book. Close the door. Look at the board.", uz: "Fe’l + …: Open your book. Close the door. Look at the board." },
          { en: "please at the start or at the end: Please listen. / Listen, please.", ru: "please в начале или в конце: Please listen. / Listen, please.", uz: "please boshida yoki oxirida: Please listen. / Listen, please." },
          { en: "Be + word: Be quiet! Be careful!", ru: "Be + слово: Be quiet! — Тише! Be careful! — Осторожно!", uz: "Be + so‘z: Be quiet! — Jim bo‘ling! Be careful! — Ehtiyot bo‘ling!" },
          { en: "Same form for a friend, a teacher, one person or many people.", ru: "Одна форма для друга и учителя, для одного и для многих (сядь = сядьте = Sit down).", uz: "Do‘st va o‘qituvchi, bitta va ko‘p odam uchun bitta shakl (o‘tir = o‘tiring = Sit down)." },
        ],
        pattern: "verb + … (+ please)",
      },
      {
        t: "explain",
        head: { en: "Don't… and Let's…", ru: "Don't… и Let's…", uz: "Don't… va Let's…" },
        body: {
          en: "To say NO, put Don't before the verb: Don't talk. Don't run. Don't = do not. To say “you and I together”, use Let's + verb: Let's start. Let's read together. After Don't and Let's, the verb has no to and no -s.",
          ru: "Чтобы запретить, поставьте Don't перед глаголом: Don't talk. — Не разговаривайте. Don't run. — Не бегайте. Don't = do not. Чтобы предложить что-то сделать вместе («давайте…»), используйте Let's + глагол: Let's start. — Давайте начнём. Let's read together. — Давайте почитаем вместе. После Don't и Let's глагол без to и без -s.",
          uz: "Taqiqlash uchun fe’ldan oldin Don't qo‘ying: Don't talk. — Gaplashmang. Don't run. — Yugurmang. Don't = do not. Birgalikda biror ish qilishni taklif qilish uchun («keling, …aylik») Let's + fe’l ishlatiladi: Let's start. — Boshlaylik. Let's read together. — Keling, birga o‘qiylik. Don't va Let's dan keyin fe’l to va -s olmaydi.",
        },
        rules: [
          { en: "Don't + verb: Don't talk. Don't eat in class.", ru: "Don't + глагол: Don't talk. Don't eat in class.", uz: "Don't + fe’l: Don't talk. Don't eat in class." },
          { en: "Let's + verb = I and you together: Let's go. Let's begin.", ru: "Let's + глагол = «давай(те)» — я и вы вместе: Let's go. Let's begin.", uz: "Let's + fe’l = «keling, …» — men va siz birga: Let's go. Let's begin." },
          { en: "NOT: No talk. / Not run. / Don't to run. / Let's to go.", ru: "НЕЛЬЗЯ: No talk. / Not run. / Don't to run. / Let's to go.", uz: "XATO: No talk. / Not run. / Don't to run. / Let's to go." },
        ],
        pattern: "Don't + verb · Let's + verb",
      },
      {
        t: "examples",
        items: [
          { en: "Open your book, please.", hl: "Open", tr: { ru: "Откройте книгу, пожалуйста.", uz: "Iltimos, kitobingizni oching." } },
          { en: "Close the door.", hl: "Close", tr: { ru: "Закройте дверь.", uz: "Eshikni yoping." } },
          {
            en: "Please sit down.", hl: "sit down", tr: { ru: "Садитесь, пожалуйста.", uz: "Iltimos, o‘tiring." },
            note: { en: "No you before the verb. Not “You sit down”.", ru: "Перед глаголом нет you. Не «You sit down».", uz: "Fe’ldan oldin you yo‘q. «You sit down» emas." },
          },
          { en: "Stand up, please.", hl: "Stand up", tr: { ru: "Встаньте, пожалуйста.", uz: "Iltimos, o‘rningizdan turing." } },
          { en: "Listen and repeat.", hl: "Listen and repeat", tr: { ru: "Послушайте и повторите.", uz: "Tinglang va takrorlang." } },
          { en: "Look at the picture.", hl: "Look at", tr: { ru: "Посмотрите на картинку.", uz: "Rasmga qarang." } },
          { en: "Write your name here.", hl: "Write", tr: { ru: "Напишите здесь своё имя.", uz: "Ismingizni shu yerga yozing." } },
          { en: "Be quiet, please!", hl: "Be quiet", tr: { ru: "Тише, пожалуйста!", uz: "Iltimos, jim bo‘ling!" } },
          {
            en: "Don't talk, please.", hl: "Don't talk", tr: { ru: "Не разговаривайте, пожалуйста.", uz: "Iltimos, gaplashmang." },
            note: { en: "Don't + verb. Not “No talk”.", ru: "Don't + глагол. Не «No talk».", uz: "Don't + fe’l. «No talk» emas." },
          },
          { en: "Don't use your phone in class.", hl: "Don't use", tr: { ru: "Не пользуйтесь телефоном на уроке.", uz: "Darsda telefoningizdan foydalanmang." } },
          {
            en: "Let's start the lesson.", hl: "Let's start", tr: { ru: "Давайте начнём урок.", uz: "Darsni boshlaylik." },
            note: { en: "Let's = let us: you and I together.", ru: "Let's = let us: «давайте» — вы и я вместе.", uz: "Let's = let us: «keling» — siz va men birga." },
          },
          { en: "Let's read together.", hl: "Let's read", tr: { ru: "Давайте почитаем вместе.", uz: "Keling, birga o‘qiylik." } },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "open", ipa: "/ˈəʊ.pən/", pos: "verb", def: { en: "make something not closed", ru: "Открыть: книгу, дверь, окно.", uz: "Ochmoq: kitobni, eshikni, derazani." }, tr: { ru: "открывать", uz: "ochmoq" }, ex: "Open the window, please.", exTr: { ru: "Откройте окно, пожалуйста.", uz: "Iltimos, derazani oching." } },
          { w: "close", ipa: "/kləʊz/", pos: "verb", def: { en: "make something not open", ru: "Закрыть. Противоположность open.", uz: "Yopmoq. open ning teskarisi." }, tr: { ru: "закрывать", uz: "yopmoq" }, ex: "Close your books.", exTr: { ru: "Закройте книги.", uz: "Kitoblaringizni yoping." } },
          { w: "sit down", ipa: "/ˌsɪt ˈdaʊn/", pos: "phrasal verb", def: { en: "go onto a chair", ru: "Сесть (на стул).", uz: "O‘tirmoq (stulga)." }, tr: { ru: "садиться", uz: "o‘tirmoq" }, ex: "Sit down, please.", exTr: { ru: "Садитесь, пожалуйста.", uz: "Iltimos, o‘tiring." } },
          { w: "stand up", ipa: "/ˌstænd ˈʌp/", pos: "phrasal verb", def: { en: "get up from a chair", ru: "Встать (со стула).", uz: "O‘rnidan turmoq." }, tr: { ru: "вставать", uz: "o‘rnidan turmoq" }, ex: "Stand up and say hello.", exTr: { ru: "Встаньте и поздоровайтесь.", uz: "O‘rningizdan turing va salom bering." } },
          { w: "listen", ipa: "/ˈlɪs.ən/", pos: "verb", def: { en: "try to hear", ru: "Слушать. Буква t не произносится: /ˈlɪs.ən/.", uz: "Tinglamoq. t harfi o‘qilmaydi: /ˈlɪs.ən/." }, tr: { ru: "слушать", uz: "tinglamoq" }, ex: "Listen to the teacher.", exTr: { ru: "Слушайте учителя.", uz: "O‘qituvchini tinglang." } },
          { w: "look", ipa: "/lʊk/", pos: "verb", def: { en: "use your eyes; look at + thing", ru: "Смотреть. Говорят look at: Look at the board.", uz: "Qaramoq. look at deyiladi: Look at the board." }, tr: { ru: "смотреть", uz: "qaramoq" }, ex: "Look at me, please.", exTr: { ru: "Посмотрите на меня, пожалуйста.", uz: "Iltimos, menga qarang." } },
          { w: "write", ipa: "/raɪt/", pos: "verb", def: { en: "make words with a pen", ru: "Писать. Буква w не произносится.", uz: "Yozmoq. w harfi o‘qilmaydi." }, tr: { ru: "писать", uz: "yozmoq" }, ex: "Write the date.", exTr: { ru: "Напишите дату.", uz: "Sanani yozing." } },
          { w: "read", ipa: "/riːd/", pos: "verb", def: { en: "look at words and understand them", ru: "Читать.", uz: "O‘qimoq." }, tr: { ru: "читать", uz: "o‘qimoq" }, ex: "Read the text.", exTr: { ru: "Прочитайте текст.", uz: "Matnni o‘qing." } },
          { w: "talk", ipa: "/tɔːk/", pos: "verb", def: { en: "speak to someone", ru: "Разговаривать с кем-то. Буква l не произносится.", uz: "Kim bilandir gaplashmoq. l harfi o‘qilmaydi." }, tr: { ru: "разговаривать", uz: "gaplashmoq" }, ex: "Don't talk in the library.", exTr: { ru: "Не разговаривайте в библиотеке.", uz: "Kutubxonada gaplashmang." } },
          { w: "quiet", ipa: "/ˈkwaɪ.ət/", pos: "adjective", def: { en: "with no noise", ru: "Тихий, без шума. Be quiet! — Тише!", uz: "Jim, shovqinsiz. Be quiet! — Jim bo‘ling!" }, tr: { ru: "тихий", uz: "jim, sokin" }, ex: "Be quiet, the baby is sleeping.", exTr: { ru: "Тише, ребёнок спит.", uz: "Jim bo‘ling, chaqaloq uxlayapti." } },
          { w: "together", ipa: "/təˈɡeð.ə/", pos: "adverb", def: { en: "with other people", ru: "Вместе, с другими людьми.", uz: "Birga, boshqalar bilan." }, tr: { ru: "вместе", uz: "birga" }, ex: "Let's sing together.", exTr: { ru: "Давайте споём вместе.", uz: "Keling, birga kuylaylik." } },
          { w: "door", ipa: "/dɔː/", pos: "noun", def: { en: "you open it to go into a room", ru: "Дверь: её открывают, чтобы войти в комнату.", uz: "Eshik: xonaga kirish uchun ochiladi." }, tr: { ru: "дверь", uz: "eshik" }, ex: "Close the door, please.", exTr: { ru: "Закройте дверь, пожалуйста.", uz: "Iltimos, eshikni yoping." } },
        ],
      },
      {
        t: "listen", title: "In the English lesson",
        intro: {
          en: "Listen to the teacher. She gives the class instructions. What do the students do?",
          ru: "Послушайте учителя. Она даёт классу указания. Что делают ученики?",
          uz: "O‘qituvchini tinglang. U sinfga ko‘rsatmalar beryapti. O‘quvchilar nima qilishadi?",
        },
        lines: [
          { who: "Teacher", voice: "f", text: "Good morning, class! Please sit down.", tr: { ru: "Доброе утро, класс! Садитесь, пожалуйста.", uz: "Xayrli tong, sinf! Iltimos, o‘tiringlar." } },
          { who: "Teacher", voice: "f", text: "Open your books at page ten.", tr: { ru: "Откройте книги на десятой странице.", uz: "Kitoblaringizni o‘ninchi sahifada oching." } },
          { who: "Teacher", voice: "f", text: "Look at the picture. Listen and repeat.", tr: { ru: "Посмотрите на картинку. Слушайте и повторяйте.", uz: "Rasmga qarang. Tinglang va takrorlang." } },
          { who: "Teacher", voice: "f", text: "Don't write now. Just listen.", tr: { ru: "Сейчас не пишите. Просто слушайте.", uz: "Hozir yozmang. Faqat tinglang." } },
          { who: "Teacher", voice: "f", text: "Now take your pens and write the new words in your notebooks.", tr: { ru: "Теперь возьмите ручки и запишите новые слова в тетради.", uz: "Endi ruchkalaringizni olib, yangi so‘zlarni daftaringizga yozing." } },
          { who: "Teacher", voice: "f", text: "Timur, don't talk, please! Be quiet.", tr: { ru: "Тимур, не разговаривай, пожалуйста! Тише.", uz: "Temur, iltimos, gaplashma! Jim bo‘l." } },
          { who: "Teacher", voice: "f", text: "OK, everybody. Let's read the text together.", tr: { ru: "Хорошо, все. Давайте прочитаем текст вместе.", uz: "Xo‘sh, hamma. Keling, matnni birga o‘qiylik." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "You sit down, please.", right: "Sit down, please.",
            why: { en: "Instructions start with the verb. No you.", ru: "Указание начинается с глагола. you не нужно.", uz: "Ko‘rsatma fe’l bilan boshlanadi. you kerak emas." },
          },
          {
            wrong: "No talk!", right: "Don't talk!",
            why: { en: "Use Don't + verb, not No + verb.", ru: "Запрет — Don't + глагол, а не No + глагол.", uz: "Taqiq — Don't + fe’l, No + fe’l emas." },
          },
          {
            wrong: "Don't to run in the corridor.", right: "Don't run in the corridor.",
            why: { en: "After Don't there is no to.", ru: "После Don't частица to не нужна.", uz: "Don't dan keyin to kerak emas." },
          },
          {
            wrong: "Let's to go home.", right: "Let's go home.",
            why: { en: "After Let's there is no to.", ru: "После Let's частица to не нужна.", uz: "Let's dan keyin to kerak emas." },
          },
          {
            wrong: "Opens your book.", right: "Open your book.",
            why: { en: "Instructions use the base verb: no -s.", ru: "В указании глагол в начальной форме, без -s.", uz: "Ko‘rsatmada fe’l boshlang‘ich shaklda, -s siz." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-imperatives-e1", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is an instruction?",
          options: ["Open the window.", "I open the window.", "He opens the window."], answer: 0,
          hint: { en: "An instruction starts with the verb.", ru: "Указание начинается с глагола.", uz: "Ko‘rsatma fe’l bilan boshlanadi." },
          why: { en: "Open the window. — verb first, no I or he.", ru: "Open the window. — глагол первый, без I или he.", uz: "Open the window. — fe’l birinchi, I yoki he yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-imperatives-e2", kind: "match",
          instr: { en: "Match the instruction with its meaning.", ru: "Соедините указание с переводом.", uz: "Ko‘rsatmani tarjimasi bilan moslang." },
          pairs: [
            { en: "Stand up.", m: { en: "get up from your chair", ru: "Встаньте.", uz: "O‘rningizdan turing." } },
            { en: "Sit down.", m: { en: "go onto your chair", ru: "Садитесь.", uz: "O‘tiring." } },
            { en: "Close the door.", m: { en: "make the door not open", ru: "Закройте дверь.", uz: "Eshikni yoping." } },
            { en: "Be quiet.", m: { en: "make no noise", ru: "Тише.", uz: "Jim bo‘ling." } },
            { en: "Look at the board.", m: { en: "use your eyes: the board", ru: "Посмотрите на доску.", uz: "Doskaga qarang." } },
          ],
          hint: { en: "stand ≠ sit, open ≠ close.", ru: "stand ≠ sit, open ≠ close.", uz: "stand ≠ sit, open ≠ close." },
          why: { en: "Stand up = get up; Sit down = go onto your chair; Close = not open; Be quiet = no noise; Look at = use your eyes.", ru: "Stand up — встаньте, Sit down — садитесь, Close the door — закройте дверь, Be quiet — тише, Look at the board — посмотрите на доску.", uz: "Stand up — turing, Sit down — o‘tiring, Close the door — eshikni yoping, Be quiet — jim bo‘ling, Look at the board — doskaga qarang." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-imperatives-e3", kind: "fill",
          instr: { en: "Write one word: the negative instruction.", ru: "Впишите одно слово, чтобы получился запрет.", uz: "Taqiq hosil qiladigan bitta so‘z yozing." },
          prompt: "___ eat in the classroom, please.", answer: ["Don't", "Dont"],
          tr: { ru: "Не ешьте в классе, пожалуйста.", uz: "Iltimos, sinfda ovqat yemang." },
          hint: { en: "do + not", ru: "do + not", uz: "do + not" },
          why: { en: "Don't + verb: Don't eat in the classroom.", ru: "Don't + глагол: Don't eat in the classroom.", uz: "Don't + fe’l: Don't eat in the classroom." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-imperatives-e4", kind: "fill",
          instr: { en: "Write one word: “you and I together”.", ru: "Впишите одно слово со значением «давайте».", uz: "«Keling, …aylik» ma’nosidagi bitta so‘z yozing." },
          prompt: "___ go to the park after school!", answer: ["Let's", "Lets"],
          tr: { ru: "Давай пойдём в парк после школы!", uz: "Keling, maktabdan keyin bog‘ga boraylik!" },
          hint: { en: "let + us", ru: "let + us", uz: "let + us" },
          why: { en: "Let's + verb = an idea for you and me: Let's go.", ru: "Let's + глагол — предложение сделать вместе: Let's go — давай пойдём.", uz: "Let's + fe’l — birga qilish taklifi: Let's go — keling, boraylik." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-imperatives-e5", kind: "mc", instr: CHOOSE,
          prompt: "The class is very noisy. The teacher says:",
          options: ["Be quiet, please!", "Are quiet, please!", "Quiet you, please!"], answer: 0,
          wrong: {
            1: { en: "Instructions use be, not are.", ru: "В указании используется be, а не are.", uz: "Ko‘rsatmada are emas, be ishlatiladi." },
          },
          hint: { en: "be + quiet", ru: "be + quiet", uz: "be + quiet" },
          why: { en: "Be quiet! — the instruction form of to be is be.", ru: "Be quiet! — в указаниях глагол to be выглядит как be.", uz: "Be quiet! — ko‘rsatmada to be fe’li be shaklida bo‘ladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-imperatives-e6", kind: "order", instr: ORDER,
          words: ["Don't", "eat", "in", "class"], extra: ["to"],
          tr: { ru: "Не ешьте на уроке.", uz: "Darsda ovqat yemang." },
          hint: { en: "Don't + verb. One word is extra.", ru: "Don't + глагол. Одно слово лишнее.", uz: "Don't + fe’l. Bitta so‘z ortiqcha." },
          why: { en: "Don't eat in class. — no to after Don't.", ru: "Don't eat in class. — после Don't нет to.", uz: "Don't eat in class. — Don't dan keyin to yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-imperatives-e7", kind: "order", instr: ORDER,
          words: ["Let's", "start", "the", "lesson"], extra: ["to"],
          tr: { ru: "Давайте начнём урок.", uz: "Darsni boshlaylik." },
          hint: { en: "Let's + verb. One word is extra.", ru: "Let's + глагол. Одно слово лишнее.", uz: "Let's + fe’l. Bitta so‘z ortiqcha." },
          why: { en: "Let's start the lesson. — no to after Let's.", ru: "Let's start the lesson. — после Let's нет to.", uz: "Let's start the lesson. — Let's dan keyin to yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-imperatives-e8", kind: "order", instr: ORDER,
          words: ["Look", "at", "the", "board"], extra: ["you"],
          tr: { ru: "Посмотрите на доску.", uz: "Doskaga qarang." },
          hint: { en: "Start with the verb. One word is extra.", ru: "Начните с глагола. Одно слово лишнее.", uz: "Fe’ldan boshlang. Bitta so‘z ortiqcha." },
          why: { en: "Look at the board. — no you in an instruction.", ru: "Look at the board. — в указании нет you.", uz: "Look at the board. — ko‘rsatmada you yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-imperatives-e9", kind: "fix", instr: FIX,
          sentence: "Don't runs in the classroom.", at: 1, answer: ["run"],
          hint: { en: "After Don't: base verb.", ru: "После Don't — начальная форма глагола.", uz: "Don't dan keyin — fe’lning boshlang‘ich shakli." },
          why: { en: "Don't run in the classroom. — no -s.", ru: "Don't run in the classroom. — без -s.", uz: "Don't run in the classroom. — -s siz." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-imperatives-e10", kind: "fix", instr: FIX,
          sentence: "No talk in the library, please.", at: 0, answer: ["Don't", "Dont"],
          hint: { en: "How do we say NO in an instruction?", ru: "Как сказать «не» в указании?", uz: "Ko‘rsatmada «-ma» qanday aytiladi?" },
          why: { en: "Don't talk in the library, please.", ru: "Don't talk in the library, please. — Не разговаривайте в библиотеке.", uz: "Don't talk in the library, please. — Kutubxonada gaplashmang." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-imperatives-e11", kind: "fix", instr: FIX,
          sentence: "Closes the door, please.", at: 0, answer: ["Close"],
          hint: { en: "Instructions: base verb, no -s.", ru: "В указании глагол без -s.", uz: "Ko‘rsatmada fe’l -s siz." },
          why: { en: "Close the door, please.", ru: "Close the door, please. — Закройте дверь, пожалуйста.", uz: "Close the door, please. — Iltimos, eshikni yoping." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-imperatives-e12", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which instructions are correct?",
          options: ["Sit down, please.", "Don't to talk.", "Please listen.", "Let's go.", "Stands up, please."], answer: [0, 2, 3],
          hint: { en: "Base verb; no to; no -s.", ru: "Начальная форма; без to; без -s.", uz: "Boshlang‘ich shakl; to yo‘q; -s yo‘q." },
          why: { en: "Sit down, please / Please listen / Let's go are correct. Don't talk (no to). Stand up (no -s).", ru: "Правильно: Sit down, please / Please listen / Let's go. Надо: Don't talk (без to), Stand up (без -s).", uz: "To‘g‘ri: Sit down, please / Please listen / Let's go. Kerak: Don't talk (to siz), Stand up (-s siz)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-imperatives-e13", kind: "listen", instr: LISTEN,
          say: "Open your books at page ten.",
          prompt: "Which page?",
          options: ["page two", "page ten", "page twelve"], answer: 1,
          hint: { en: "Listen for the number.", ru: "Слушайте число.", uz: "Raqamga quloq soling." },
          why: { en: "The teacher says page ten: page 10.", ru: "page ten — десятая страница.", uz: "page ten — o‘ninchi sahifa." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-imperatives-e14", kind: "listen", instr: LISTEN,
          say: "Don't write now. Just listen.",
          prompt: "What do the students do now?",
          options: ["They write.", "They listen.", "They talk."], answer: 1,
          hint: { en: "Don't write = no writing.", ru: "Don't write — не писать.", uz: "Don't write — yozmang." },
          why: { en: "The teacher says: Don't write. Just listen.", ru: "Учитель говорит: не пишите, просто слушайте.", uz: "O‘qituvchi: yozmang, faqat tinglang, deydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-imperatives-e15", kind: "listen", instr: LISTEN,
          say: "OK, everybody. Let's read the text together.",
          prompt: "What does the class do?",
          options: ["They read together.", "They sing together.", "They go home."], answer: 0,
          hint: { en: "Let's + which verb?", ru: "Let's + какой глагол?", uz: "Let's + qaysi fe’l?" },
          why: { en: "Let's read the text together: the class reads together.", ru: "Let's read the text together — давайте прочитаем текст вместе.", uz: "Let's read the text together — keling, matnni birga o‘qiylik." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-imperatives-e16", kind: "dict", instr: DICT,
          say: "Please sit down.", answer: ["Please sit down."],
          hint: { en: "Three words.", ru: "Три слова.", uz: "Uch so‘z." },
          why: { en: "Please sit down. — please can start the instruction.", ru: "Please sit down. — please может стоять в начале.", uz: "Please sit down. — please boshida ham kela oladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-imperatives-e17", kind: "dict", instr: DICT,
          say: "Don't talk, please.", answer: ["Don't talk, please.", "Do not talk, please."],
          hint: { en: "Three words. Don't has an apostrophe.", ru: "Три слова. В Don't есть апостроф.", uz: "Uch so‘z. Don't da apostrof bor." },
          why: { en: "Don't talk, please. — Don't + verb.", ru: "Don't talk, please. — Don't + глагол.", uz: "Don't talk, please. — Don't + fe’l." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "You are the teacher now! Listen and repeat each instruction with a clear, friendly voice.",
          ru: "Теперь учитель — вы! Послушайте и повторите каждое указание чётко и дружелюбно.",
          uz: "Endi o‘qituvchi — siz! Har bir ko‘rsatmani tinglang va aniq, samimiy ovozda takrorlang.",
        },
        lines: [
          { voice: "f", text: "Good morning! Please sit down.", tr: { ru: "Доброе утро! Садитесь, пожалуйста.", uz: "Xayrli tong! Iltimos, o‘tiring." } },
          { voice: "m", text: "Open your books and look at the picture.", tr: { ru: "Откройте книги и посмотрите на картинку.", uz: "Kitoblaringizni oching va rasmga qarang." } },
          { voice: "f2", text: "Listen and repeat.", tr: { ru: "Слушайте и повторяйте.", uz: "Tinglang va takrorlang." } },
          { voice: "m2", text: "Don't talk, please.", tr: { ru: "Не разговаривайте, пожалуйста.", uz: "Iltimos, gaplashmang." } },
          { voice: "f", text: "Let's read together.", tr: { ru: "Давайте почитаем вместе.", uz: "Keling, birga o‘qiylik." } },
        ],
      },
      {
        t: "write", min: 12,
        prompt: {
          en: "Write four rules for your English class: two with a verb, one with Don't and one with Let's.",
          ru: "Напишите четыре правила для вашего урока английского: два с глаголом, одно с Don't и одно с Let's.",
          uz: "Ingliz tili darsingiz uchun to‘rtta qoida yozing: ikkitasi fe’l bilan, bittasi Don't bilan va bittasi Let's bilan.",
        },
        tips: [
          { en: "Start with the verb: Listen…, Open…", ru: "Начинайте с глагола: Listen…, Open…", uz: "Fe’ldan boshlang: Listen…, Open…" },
          { en: "No to after Don't and Let's.", ru: "После Don't и Let's нет to.", uz: "Don't va Let's dan keyin to yo‘q." },
        ],
        model: "Listen to the teacher. Open your book. Don't use your phone in class. Let's speak English!",
        modelTr: {
          ru: "Слушайте учителя. Откройте книгу. Не пользуйтесь телефоном на уроке. Давайте говорить по-английски!",
          uz: "O‘qituvchini tinglang. Kitobingizni oching. Darsda telefondan foydalanmang. Keling, inglizcha gaplashaylik!",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-imperatives-q1", kind: "mc", instr: CHOOSE,
        prompt: "___ your book, please.",
        options: ["Open", "Opens", "To open"], answer: 0,
        hint: { en: "Instruction = base verb.", ru: "Указание = начальная форма глагола.", uz: "Ko‘rsatma = fe’lning boshlang‘ich shakli." },
        why: { en: "Open your book, please.", ru: "Open your book, please. — без -s и без to.", uz: "Open your book, please. — -s va to siz." },
      },
      {
        id: "prea1-imperatives-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "___ run in the corridor!", answer: ["Don't", "Dont"],
        tr: { ru: "Не бегайте в коридоре!", uz: "Yo‘lakda yugurmang!" },
        hint: { en: "A negative instruction.", ru: "Запрет.", uz: "Taqiq." },
        why: { en: "Don't run in the corridor!", ru: "Don't run in the corridor! — Не бегайте в коридоре!", uz: "Don't run in the corridor! — Yo‘lakda yugurmang!" },
      },
      {
        id: "prea1-imperatives-q3", kind: "mc", instr: CHOOSE,
        prompt: "We are hungry. ___ have lunch.",
        options: ["Let's", "Let's to", "Don't"], answer: 0,
        hint: { en: "you and I together", ru: "мы вместе", uz: "biz birga" },
        why: { en: "Let's have lunch. — Let's + verb, no to.", ru: "Let's have lunch. — Давайте пообедаем. После Let's нет to.", uz: "Let's have lunch. — Tushlik qilaylik. Let's dan keyin to yo‘q." },
      },
      {
        id: "prea1-imperatives-q4", kind: "order", instr: ORDER,
        words: ["Write", "your", "name", "here"], extra: ["you"],
        tr: { ru: "Напишите здесь своё имя.", uz: "Ismingizni shu yerga yozing." },
        hint: { en: "Verb first. One word is extra.", ru: "Глагол первый. Одно слово лишнее.", uz: "Fe’l birinchi. Bitta so‘z ortiqcha." },
        why: { en: "Write your name here.", ru: "Write your name here. — you не нужно.", uz: "Write your name here. — you kerak emas." },
      },
      {
        id: "prea1-imperatives-q5", kind: "fix", instr: FIX,
        sentence: "Please closes the window.", at: 1, answer: ["close"],
        hint: { en: "No -s in instructions.", ru: "В указаниях нет -s.", uz: "Ko‘rsatmalarda -s yo‘q." },
        why: { en: "Please close the window.", ru: "Please close the window. — Закройте окно, пожалуйста.", uz: "Please close the window. — Iltimos, derazani yoping." },
      },
    ],
  },
  {
    id: "prea1-can-basic", level: "prea1", unit: "prea1-u7", title: "I can swim: can",
    mins: 20, skills: ["grammar", "speaking", "listening"],
    goal: {
      en: "You will be able to say what you can and can't do, ask Can you…? and answer Yes, I can / No, I can't.",
      ru: "Вы сможете рассказать, что вы умеете и не умеете делать, спросить Can you…? и ответить Yes, I can / No, I can't.",
      uz: "Siz nimani qila olishingiz va qila olmasligingizni ayta olasiz, Can you…? deb so‘ray olasiz va Yes, I can / No, I can't deb javob bera olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "can and can't + verb", ru: "can и can't + глагол", uz: "can va can't + fe’l" },
        body: {
          en: "can means you are able to do something: I can swim. The negative is can't (= cannot): I can't drive. can is the same for every person: I can, you can, she can, they can. After can, use the base verb: no to, no -s.",
          ru: "can значит «могу, умею»: I can swim. — Я умею плавать. Отрицание — can't (= cannot, пишется слитно): I can't drive. — Я не умею водить машину. can одинаковый для всех лиц: I can, you can, she can, they can — никаких «cans». После can глагол в начальной форме: без to и без -s.",
          uz: "can «qila olaman, bilaman» degani: I can swim. — Men suza olaman. Inkor shakli — can't (= cannot, qo‘shib yoziladi): I can't drive. — Men mashina hayday olmayman. can hamma shaxslar uchun bir xil: I can, you can, she can, they can — «cans» bo‘lmaydi. can dan keyin fe’l boshlang‘ich shaklda: to siz va -s siz.",
        },
        rules: [
          { en: "+ I / you / he / she / we / they can swim.", ru: "+ I / you / he / she / we / they can swim.", uz: "+ I / you / he / she / we / they can swim." },
          { en: "− She can't sing. (can't = cannot, one word)", ru: "− She can't sing. (can't = cannot — одно слово)", uz: "− She can't sing. (can't = cannot — bitta so‘z)" },
          { en: "No -s and no to: He can swim. (NOT He cans swim / He can swims / He can to swim)", ru: "Без -s и без to: He can swim. (НЕ He cans swim / He can swims / He can to swim)", uz: "-s va to siz: He can swim. (He cans swim / He can swims / He can to swim — XATO)" },
        ],
        pattern: "subject + can / can't + verb",
      },
      {
        t: "explain",
        head: { en: "Can you…? Yes, I can.", ru: "Can you…? Yes, I can.", uz: "Can you…? Yes, I can." },
        body: {
          en: "For a question, put can first: Can you swim? Answer short: Yes, I can. / No, I can't. Don't use do with can. Listen carefully: in I can swim, can is short and quiet /kən/. In I can't swim, can't is long and strong /kɑːnt/.",
          ru: "Чтобы задать вопрос, поставьте can на первое место: Can you swim? — Ты умеешь плавать? Краткий ответ: Yes, I can. / No, I can't. С can вспомогательный do не нужен: НЕ «Do you can…?». Слушайте внимательно: в I can swim слово can короткое и тихое /kən/, а в I can't swim — долгое и ударное /kɑːnt/. Так их можно различить на слух, даже если t не слышно.",
          uz: "Savol uchun can ni birinchi o‘ringa qo‘ying: Can you swim? — Suza olasanmi? Qisqa javob: Yes, I can. / No, I can't. can bilan do yordamchi fe’li ishlatilmaydi: «Do you can…?» — XATO. Diqqat bilan tinglang: I can swim gapida can qisqa va past ovozda /kən/, I can't swim gapida esa can't cho‘ziq va urg‘uli /kɑːnt/. t eshitilmasa ham, ularni shu bilan farqlash mumkin.",
        },
        rules: [
          { en: "? Can + subject + verb? — Can she cook?", ru: "? Can + подлежащее + глагол? — Can she cook?", uz: "? Can + ega + fe’l? — Can she cook?" },
          { en: "Short answers: Yes, I can. / No, I can't. Yes, she can. / No, she can't.", ru: "Краткие ответы: Yes, I can. / No, I can't. Yes, she can. / No, she can't.", uz: "Qisqa javoblar: Yes, I can. / No, I can't. Yes, she can. / No, she can't." },
          { en: "Sound: can /kən/ (short) — can't /kɑːnt/ (long, strong).", ru: "Звук: can /kən/ (коротко) — can't /kɑːnt/ (долго, с ударением).", uz: "Talaffuz: can /kən/ (qisqa) — can't /kɑːnt/ (cho‘ziq, urg‘uli)." },
        ],
        pattern: "Can + you + verb? — Yes, I can. / No, I can't.",
      },
      {
        t: "examples",
        items: [
          { en: "I can swim.", hl: "can swim", tr: { ru: "Я умею плавать.", uz: "Men suza olaman." } },
          {
            en: "She can speak English.", hl: "can speak", tr: { ru: "Она умеет говорить по-английски.", uz: "U inglizcha gapira oladi." },
            note: { en: "she can — no -s on can, no -s on speak.", ru: "she can — нет -s ни у can, ни у speak.", uz: "she can — na can ga, na speak ga -s qo‘shilmaydi." },
          },
          { en: "He can't drive.", hl: "can't drive", tr: { ru: "Он не умеет водить машину.", uz: "U mashina hayday olmaydi." } },
          { en: "We can play chess.", hl: "can play", tr: { ru: "Мы умеем играть в шахматы.", uz: "Biz shaxmat o‘ynay olamiz." } },
          { en: "My little brother can count to ten.", hl: "can count", tr: { ru: "Мой младший брат умеет считать до десяти.", uz: "Ukam o‘ngacha sanay oladi." } },
          { en: "I can't sing very well.", hl: "can't sing", tr: { ru: "Я не очень хорошо пою.", uz: "Men unchalik yaxshi kuylay olmayman." } },
          {
            en: "Can you ride a bike? — Yes, I can.", hl: "Yes, I can", tr: { ru: "Ты умеешь кататься на велосипеде? — Да, умею.", uz: "Velosiped hayday olasanmi? — Ha, olaman." },
            note: { en: "Short answer: Yes, I can. Not “Yes, I do”.", ru: "Краткий ответ: Yes, I can. Не «Yes, I do».", uz: "Qisqa javob: Yes, I can. «Yes, I do» emas." },
          },
          { en: "Can she cook? — No, she can't.", hl: "No, she can't", tr: { ru: "Она умеет готовить? — Нет, не умеет.", uz: "U ovqat pishira oladimi? — Yo‘q, pishira olmaydi." } },
          { en: "They cannot come today.", hl: "cannot", tr: { ru: "Они не могут прийти сегодня.", uz: "Ular bugun kela olmaydi." } },
          { en: "Birds can fly, but fish can't.", hl: "can fly", tr: { ru: "Птицы умеют летать, а рыбы — нет.", uz: "Qushlar ucha oladi, baliqlar esa ucha olmaydi." } },
          { en: "Can you help me, please?", hl: "Can you help", tr: { ru: "Вы можете мне помочь, пожалуйста?", uz: "Iltimos, menga yordam bera olasizmi?" } },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "can", ipa: "/kæn/", pos: "modal verb", def: { en: "be able to do something", ru: "Мочь, уметь. В предложении обычно звучит коротко: /kən/.", uz: "Qila olmoq, bilmoq. Gap ichida odatda qisqa aytiladi: /kən/." }, tr: { ru: "мочь, уметь", uz: "qila olmoq" }, ex: "I can read English.", exTr: { ru: "Я умею читать по-английски.", uz: "Men inglizcha o‘qiy olaman." } },
          { w: "can't", ipa: "/kɑːnt/", pos: "modal verb", def: { en: "cannot; not able to do something", ru: "Не мочь, не уметь. Полная форма — cannot (одним словом).", uz: "Qila olmaslik. To‘liq shakli — cannot (qo‘shib yoziladi)." }, tr: { ru: "не мочь, не уметь", uz: "qila olmaslik" }, ex: "I can't swim.", exTr: { ru: "Я не умею плавать.", uz: "Men suza olmayman." } },
          { w: "swim", ipa: "/swɪm/", pos: "verb", def: { en: "move in water", ru: "Плавать (о человеке в воде).", uz: "Suzmoq." }, tr: { ru: "плавать", uz: "suzmoq" }, ex: "Fish can swim.", exTr: { ru: "Рыбы умеют плавать.", uz: "Baliqlar suza oladi." } },
          { w: "run", ipa: "/rʌn/", pos: "verb", def: { en: "move very fast on your legs", ru: "Бежать, бегать.", uz: "Yugurmoq." }, tr: { ru: "бегать", uz: "yugurmoq" }, ex: "He can run fast.", exTr: { ru: "Он умеет быстро бегать.", uz: "U tez yugura oladi." } },
          { w: "jump", ipa: "/dʒʌmp/", pos: "verb", def: { en: "go up into the air with your legs", ru: "Прыгать.", uz: "Sakramoq." }, tr: { ru: "прыгать", uz: "sakramoq" }, ex: "Can you jump high?", exTr: { ru: "Ты умеешь высоко прыгать?", uz: "Baland sakray olasanmi?" } },
          { w: "sing", ipa: "/sɪŋ/", pos: "verb", def: { en: "make music with your voice", ru: "Петь.", uz: "Kuylamoq, qo‘shiq aytmoq." }, tr: { ru: "петь", uz: "kuylamoq" }, ex: "My mother can sing.", exTr: { ru: "Моя мама умеет петь.", uz: "Onam qo‘shiq ayta oladi." } },
          { w: "dance", ipa: "/dɑːns/", pos: "verb", def: { en: "move your body to music", ru: "Танцевать.", uz: "Raqs tushmoq." }, tr: { ru: "танцевать", uz: "raqs tushmoq" }, ex: "Madina can dance very well.", exTr: { ru: "Мадина очень хорошо танцует.", uz: "Madina juda yaxshi raqs tusha oladi." } },
          { w: "draw", ipa: "/drɔː/", pos: "verb", def: { en: "make a picture with a pencil", ru: "Рисовать (карандашом).", uz: "Rasm chizmoq (qalam bilan)." }, tr: { ru: "рисовать", uz: "chizmoq" }, ex: "I can draw a cat.", exTr: { ru: "Я умею рисовать кошку.", uz: "Men mushuk chiza olaman." } },
          { w: "cook", ipa: "/kʊk/", pos: "verb", def: { en: "make food", ru: "Готовить еду.", uz: "Ovqat pishirmoq." }, tr: { ru: "готовить", uz: "ovqat pishirmoq" }, ex: "My dad can cook plov.", exTr: { ru: "Мой папа умеет готовить плов.", uz: "Dadam palov pishira oladi." } },
          { w: "drive", ipa: "/draɪv/", pos: "verb", def: { en: "make a car go", ru: "Водить машину.", uz: "Mashina haydamoq." }, tr: { ru: "водить (машину)", uz: "haydamoq" }, ex: "My sister can't drive.", exTr: { ru: "Моя сестра не умеет водить.", uz: "Opam mashina hayday olmaydi." } },
          { w: "ride a bike", ipa: "/ˌraɪd ə ˈbaɪk/", pos: "phrase", def: { en: "go on a bicycle", ru: "Кататься на велосипеде.", uz: "Velosiped haydamoq." }, tr: { ru: "кататься на велосипеде", uz: "velosiped haydamoq" }, ex: "Can you ride a bike?", exTr: { ru: "Ты умеешь кататься на велосипеде?", uz: "Velosiped hayday olasanmi?" } },
          { w: "speak", ipa: "/spiːk/", pos: "verb", def: { en: "use a language", ru: "Говорить (на языке).", uz: "Gapirmoq (biror tilda)." }, tr: { ru: "говорить", uz: "gapirmoq" }, ex: "I can speak Uzbek and Russian.", exTr: { ru: "Я говорю по-узбекски и по-русски.", uz: "Men o‘zbekcha va ruscha gapira olaman." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Timur", voice: "m", text: "Dilnoza, can you swim?", tr: { ru: "Дильноза, ты умеешь плавать?", uz: "Dilnoza, suza olasanmi?" } },
          { who: "Dilnoza", voice: "f", text: "Yes, I can. I can swim very well. Can you?", tr: { ru: "Да, умею. Я очень хорошо плаваю. А ты?", uz: "Ha, olaman. Juda yaxshi suzaman. Sen-chi?" } },
          { who: "Timur", voice: "m", text: "No, I can't. But I can play football.", tr: { ru: "Нет, не умею. Зато я умею играть в футбол.", uz: "Yo‘q, olmayman. Lekin futbol o‘ynay olaman." } },
          { who: "Dilnoza", voice: "f", text: "Can your sister play football too?", tr: { ru: "А твоя сестра тоже умеет играть в футбол?", uz: "Singling ham futbol o‘ynay oladimi?" } },
          { who: "Timur", voice: "m", text: "No, she can't. But she can draw and sing.", tr: { ru: "Нет, не умеет. Но она умеет рисовать и петь.", uz: "Yo‘q, o‘ynay olmaydi. Lekin u rasm chiza oladi va qo‘shiq ayta oladi." } },
          { who: "Dilnoza", voice: "f", text: "Cool! I can't sing at all.", tr: { ru: "Здорово! А я совсем не умею петь.", uz: "Zo‘r! Men esa umuman kuylay olmayman." } },
          { who: "Timur", voice: "m", text: "Can you teach me to swim?", tr: { ru: "Ты можешь научить меня плавать?", uz: "Menga suzishni o‘rgata olasanmi?" } },
          { who: "Dilnoza", voice: "f", text: "Yes, of course! Let's go to the pool on Saturday.", tr: { ru: "Да, конечно! Давай пойдём в бассейн в субботу.", uz: "Ha, albatta! Shanba kuni basseynga boraylik." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "She cans swim.", right: "She can swim.",
            why: { en: "can never takes -s: I can, she can, he can.", ru: "can никогда не получает -s: I can, she can, he can.", uz: "can hech qachon -s olmaydi: I can, she can, he can." },
          },
          {
            wrong: "He can swims.", right: "He can swim.",
            why: { en: "After can, the verb is in the base form: no -s.", ru: "После can глагол в начальной форме, без -s.", uz: "can dan keyin fe’l boshlang‘ich shaklda, -s siz." },
          },
          {
            wrong: "I can to dance.", right: "I can dance.",
            why: { en: "No to after can: can + base verb.", ru: "После can нет to. В русском «умею танцевать» тоже нет никакой частицы — просто can + глагол.", uz: "can dan keyin to yo‘q. Shunchaki can + fe’l: I can dance." },
          },
          {
            wrong: "Do you can cook?", right: "Can you cook?",
            why: { en: "No do with can. Put can first: Can you cook?", ru: "С can не нужен do. Поставьте can первым: Can you cook?", uz: "can bilan do ishlatilmaydi. can ni birinchi qo‘ying: Can you cook?" },
          },
          {
            wrong: "I no can drive.", right: "I can't drive.",
            why: { en: "The negative is can't (cannot), not “no can”.", ru: "Отрицание — can't (cannot), а не «no can».", uz: "Inkor shakli — can't (cannot), «no can» emas." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-can-basic-e1", kind: "mc", instr: CHOOSE,
          prompt: "She ___ swim.",
          options: ["can", "cans", "can to"], answer: 0,
          wrong: {
            1: { en: "can never takes -s.", ru: "can не получает -s.", uz: "can -s olmaydi." },
            2: { en: "No to after can.", ru: "После can нет to.", uz: "can dan keyin to yo‘q." },
          },
          hint: { en: "can is the same for every person.", ru: "can одинаковый для всех лиц.", uz: "can hamma shaxslar uchun bir xil." },
          why: { en: "She can swim. — no -s, no to.", ru: "She can swim. — без -s и без to.", uz: "She can swim. — -s va to siz." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-can-basic-e2", kind: "mc", instr: CHOOSE,
          prompt: "Can you dance? — Yes, ___",
          options: ["I can.", "I do.", "I can't."], answer: 0,
          wrong: {
            1: { en: "The question has can, so the answer has can.", ru: "В вопросе can — значит, и в ответе can.", uz: "Savolda can bor — demak, javobda ham can." },
            2: { en: "Yes + can't is not logical.", ru: "Yes и can't противоречат друг другу.", uz: "Yes va can't bir-biriga zid." },
          },
          hint: { en: "Answer with the same verb as the question.", ru: "Отвечайте тем же глаголом, что в вопросе.", uz: "Savoldagi fe’l bilan javob bering." },
          why: { en: "Can you…? — Yes, I can.", ru: "Can you…? — Yes, I can.", uz: "Can you…? — Yes, I can." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-can-basic-e3", kind: "match",
          instr: { en: "Match the verb with its meaning.", ru: "Соедините глагол с переводом.", uz: "Fe’lni tarjimasi bilan moslang." },
          pairs: [
            { en: "swim", m: { en: "move in water", ru: "плавать", uz: "suzmoq" } },
            { en: "draw", m: { en: "make a picture", ru: "рисовать", uz: "rasm chizmoq" } },
            { en: "cook", m: { en: "make food", ru: "готовить", uz: "ovqat pishirmoq" } },
            { en: "sing", m: { en: "make music with your voice", ru: "петь", uz: "kuylamoq" } },
            { en: "drive", m: { en: "make a car go", ru: "водить машину", uz: "mashina haydamoq" } },
          ],
          hint: { en: "Look at the vocabulary list.", ru: "Посмотрите в список слов.", uz: "So‘zlar ro‘yxatiga qarang." },
          why: { en: "swim — in water, draw — a picture, cook — food, sing — music with your voice, drive — a car.", ru: "swim — плавать, draw — рисовать, cook — готовить, sing — петь, drive — водить машину.", uz: "swim — suzmoq, draw — chizmoq, cook — ovqat pishirmoq, sing — kuylamoq, drive — mashina haydamoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-can-basic-e4", kind: "fill",
          instr: { en: "Write the missing verb.", ru: "Впишите пропущенный глагол.", uz: "Tushirib qoldirilgan fe’lni yozing." },
          prompt: "Fish can ___, but they can't walk.", answer: ["swim"],
          tr: { ru: "Рыбы умеют плавать, но не умеют ходить.", uz: "Baliqlar suza oladi, lekin yura olmaydi." },
          hint: { en: "What do fish do in water?", ru: "Что рыбы делают в воде?", uz: "Baliqlar suvda nima qiladi?" },
          why: { en: "Fish can swim. — base verb after can.", ru: "Fish can swim. — после can начальная форма глагола.", uz: "Fish can swim. — can dan keyin fe’lning boshlang‘ich shakli." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-can-basic-e5", kind: "fill",
          instr: { en: "Write can or can't.", ru: "Впишите can или can't.", uz: "can yoki can't yozing." },
          prompt: "I ___ ride a bike. I don't know how.", answer: ["can't", "cannot", "cant"],
          tr: { ru: "Я не умею кататься на велосипеде. Не знаю как.", uz: "Men velosiped hayday olmayman. Qanday qilishni bilmayman." },
          hint: { en: "I don't know how = negative.", ru: "«Не знаю как» — значит, отрицание.", uz: "«Qanday qilishni bilmayman» — demak, inkor." },
          why: { en: "I can't ride a bike. — can't = cannot.", ru: "I can't ride a bike. — Я не умею: can't = cannot.", uz: "I can't ride a bike. — Hayday olmayman: can't = cannot." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-can-basic-e6", kind: "fill",
          instr: { en: "Complete the short answer.", ru: "Дополните краткий ответ.", uz: "Qisqa javobni to‘ldiring." },
          prompt: "Can your brother cook? — No, he ___.", answer: ["can't", "cannot", "cant"],
          tr: { ru: "Твой брат умеет готовить? — Нет, не умеет.", uz: "Akang ovqat pishira oladimi? — Yo‘q, pishira olmaydi." },
          hint: { en: "No + negative.", ru: "No + отрицание.", uz: "No + inkor." },
          why: { en: "No, he can't. — the short answer repeats can.", ru: "No, he can't. — в кратком ответе повторяем can.", uz: "No, he can't. — qisqa javobda can takrorlanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-can-basic-e7", kind: "order", instr: ORDER,
          words: ["She", "can", "speak", "three", "languages"], extra: ["to"],
          tr: { ru: "Она говорит на трёх языках.", uz: "U uchta tilda gapira oladi." },
          hint: { en: "subject + can + verb. One word is extra.", ru: "подлежащее + can + глагол. Одно слово лишнее.", uz: "ega + can + fe’l. Bitta so‘z ortiqcha." },
          why: { en: "She can speak three languages. — no to after can.", ru: "She can speak three languages. — после can нет to.", uz: "She can speak three languages. — can dan keyin to yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-can-basic-e8", kind: "order", instr: ORDER_Q,
          words: ["Can", "you", "play", "the", "piano"], extra: ["do"],
          tr: { ru: "Ты умеешь играть на пианино?", uz: "Pianino chala olasanmi?" },
          hint: { en: "can comes first. One word is extra.", ru: "can стоит первым. Одно слово лишнее.", uz: "can birinchi keladi. Bitta so‘z ortiqcha." },
          why: { en: "Can you play the piano? — no do with can.", ru: "Can you play the piano? — с can не нужен do.", uz: "Can you play the piano? — can bilan do kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-can-basic-e9", kind: "fix", instr: FIX,
          sentence: "He can plays football.", at: 2, answer: ["play"],
          hint: { en: "After can: base verb.", ru: "После can — начальная форма.", uz: "can dan keyin — boshlang‘ich shakl." },
          why: { en: "He can play football. — no -s after can.", ru: "He can play football. — после can нет -s.", uz: "He can play football. — can dan keyin -s yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-can-basic-e10", kind: "fix", instr: FIX,
          sentence: "My sister cans draw very well.", at: 2, answer: ["can"],
          hint: { en: "can is the same for she.", ru: "С she can не меняется.", uz: "she bilan ham can o‘zgarmaydi." },
          why: { en: "My sister can draw very well.", ru: "My sister can draw very well. — can без -s.", uz: "My sister can draw very well. — can -s siz." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-can-basic-e11", kind: "fix", instr: FIX,
          sentence: "Can she dance? — Yes, she does.", at: 6, answer: ["can"],
          hint: { en: "The question starts with Can.", ru: "Вопрос начинается с Can.", uz: "Savol Can bilan boshlanadi." },
          why: { en: "Can she dance? — Yes, she can.", ru: "Вопрос с can — ответ тоже с can: Yes, she can.", uz: "Savol can bilan — javob ham can bilan: Yes, she can." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-can-basic-e12", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I can dance.", "He can sings.", "We can't come today.", "Can they speak Russian?", "She can to cook."], answer: [0, 2, 3],
          hint: { en: "can + base verb: no -s, no to.", ru: "can + начальная форма: без -s, без to.", uz: "can + boshlang‘ich shakl: -s va to siz." },
          why: { en: "Correct: I can dance / We can't come today / Can they speak Russian? Wrong: He can sing (no -s), She can cook (no to).", ru: "Правильно: I can dance / We can't come today / Can they speak Russian? Надо: He can sing (без -s), She can cook (без to).", uz: "To‘g‘ri: I can dance / We can't come today / Can they speak Russian? Kerak: He can sing (-s siz), She can cook (to siz)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-can-basic-e13", kind: "listen", instr: LISTEN,
          say: "I can swim, but I can't dance.",
          prompt: "What can the speaker do?",
          options: ["swim", "dance", "swim and dance"], answer: 0,
          hint: { en: "can is short /kən/; can't is long /kɑːnt/.", ru: "can — короткое /kən/, can't — долгое /kɑːnt/.", uz: "can — qisqa /kən/, can't — cho‘ziq /kɑːnt/." },
          why: { en: "I can swim, but I can't dance.", ru: "I can swim (умею плавать), but I can't dance (не умею танцевать).", uz: "I can swim (suza olaman), but I can't dance (raqs tusha olmayman)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-can-basic-e14", kind: "listen", instr: LISTEN,
          say: "Madina can't drive.",
          prompt: "Do you hear can or can't?",
          options: ["can", "can't"], answer: 1,
          hint: { en: "Is the word long and strong?", ru: "Слово долгое и ударное?", uz: "So‘z cho‘ziq va urg‘ulimi?" },
          why: { en: "can't /kɑːnt/ is long and strong: Madina can't drive.", ru: "can't /kɑːnt/ звучит долго и с ударением: Madina can't drive.", uz: "can't /kɑːnt/ cho‘ziq va urg‘uli eshitiladi: Madina can't drive." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-can-basic-e15", kind: "listen", instr: LISTEN,
          say: "Tom can play the guitar.",
          prompt: "Do you hear can or can't?",
          options: ["can", "can't"], answer: 0,
          hint: { en: "Is the word short and quiet?", ru: "Слово короткое и тихое?", uz: "So‘z qisqa va past ovozdami?" },
          why: { en: "can /kən/ is short and quiet; the strong word is play.", ru: "can /kən/ короткое и безударное; ударение падает на play.", uz: "can /kən/ qisqa va urg‘usiz; urg‘u play ga tushadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-can-basic-e16", kind: "dict", instr: DICT,
          say: "Can you speak English?", answer: ["Can you speak English?"],
          hint: { en: "Four words. A question.", ru: "Четыре слова. Вопрос.", uz: "To‘rt so‘z. Savol." },
          why: { en: "Can you speak English? — can first.", ru: "Can you speak English? — can на первом месте.", uz: "Can you speak English? — can birinchi o‘rinda." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-can-basic-e17", kind: "dict", instr: DICT,
          say: "No, I can't.", answer: ["No, I can't.", "No, I cannot."],
          hint: { en: "A short answer, three words.", ru: "Краткий ответ, три слова.", uz: "Qisqa javob, uch so‘z." },
          why: { en: "No, I can't. — can't = cannot.", ru: "No, I can't. — Нет, не умею.", uz: "No, I can't. — Yo‘q, qila olmayman." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Say can short and quiet, can't long and strong. Then change the sentences so they are true for you.",
          ru: "Послушайте и повторите. can произносите коротко и тихо, can't — долго и с ударением. Затем измените предложения так, чтобы они были правдой о вас.",
          uz: "Tinglang va takrorlang. can ni qisqa va past, can't ni cho‘ziq va urg‘u bilan ayting. Keyin gaplarni o‘zingizga moslab o‘zgartiring.",
        },
        lines: [
          { voice: "f", text: "I can swim.", tr: { ru: "Я умею плавать.", uz: "Men suza olaman." } },
          { voice: "m", text: "I can't drive.", tr: { ru: "Я не умею водить машину.", uz: "Men mashina hayday olmayman." } },
          { voice: "f2", text: "Can you cook?", tr: { ru: "Ты умеешь готовить?", uz: "Ovqat pishira olasanmi?" } },
          { voice: "m2", text: "Yes, I can.", tr: { ru: "Да, умею.", uz: "Ha, olaman." } },
          { voice: "f", text: "She can sing, but she can't dance.", tr: { ru: "Она умеет петь, но не умеет танцевать.", uz: "U qo‘shiq ayta oladi, lekin raqs tusha olmaydi." } },
        ],
      },
      {
        t: "write", min: 15,
        prompt: {
          en: "Write about you: two things you can do and two things you can't do.",
          ru: "Напишите о себе: два дела, которые вы умеете делать, и два, которые не умеете.",
          uz: "O‘zingiz haqingizda yozing: qila oladigan ikkita ish va qila olmaydigan ikkita ish.",
        },
        tips: [
          { en: "I can + verb. I can't + verb.", ru: "I can + глагол. I can't + глагол.", uz: "I can + fe’l. I can't + fe’l." },
          { en: "No to and no -s after can.", ru: "После can нет to и -s.", uz: "can dan keyin to va -s yo‘q." },
        ],
        model: "I can speak Uzbek and Russian. I can swim and cook. I can't drive a car. I can't play the piano.",
        modelTr: {
          ru: "Я говорю по-узбекски и по-русски. Я умею плавать и готовить. Я не умею водить машину. Я не умею играть на пианино.",
          uz: "Men o‘zbekcha va ruscha gapira olaman. Suza olaman va ovqat pishira olaman. Mashina hayday olmayman. Pianino chala olmayman.",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-can-basic-q1", kind: "mc", instr: CHOOSE,
        prompt: "He ___ tennis.",
        options: ["can play", "can plays", "cans play"], answer: 0,
        hint: { en: "No -s anywhere.", ru: "Нигде нет -s.", uz: "Hech qayerda -s yo‘q." },
        why: { en: "He can play tennis.", ru: "He can play tennis. — Он умеет играть в теннис.", uz: "He can play tennis. — U tennis o‘ynay oladi." },
      },
      {
        id: "prea1-can-basic-q2", kind: "fill",
        instr: { en: "Complete the short answer.", ru: "Дополните краткий ответ.", uz: "Qisqa javobni to‘ldiring." },
        prompt: "Can you cook? — Yes, I ___.", answer: ["can"],
        tr: { ru: "Ты умеешь готовить? — Да, умею.", uz: "Ovqat pishira olasanmi? — Ha, olaman." },
        hint: { en: "Yes + the verb from the question.", ru: "Yes + глагол из вопроса.", uz: "Yes + savoldagi fe’l." },
        why: { en: "Yes, I can.", ru: "Yes, I can. — Да, умею.", uz: "Yes, I can. — Ha, olaman." },
      },
      {
        id: "prea1-can-basic-q3", kind: "order", instr: ORDER,
        words: ["We", "can't", "come", "to", "the", "party"],
        tr: { ru: "Мы не можем прийти на вечеринку.", uz: "Biz bazmga kela olmaymiz." },
        hint: { en: "subject + can't + verb.", ru: "подлежащее + can't + глагол.", uz: "ega + can't + fe’l." },
        why: { en: "We can't come to the party.", ru: "We can't come to the party. — Мы не можем прийти: подлежащее + can't + глагол.", uz: "We can't come to the party. — Biz kela olmaymiz: ega + can't + fe’l." },
      },
      {
        id: "prea1-can-basic-q4", kind: "listen", instr: LISTEN,
        say: "My grandmother can't use a computer.",
        prompt: "Can the grandmother use a computer?",
        options: ["Yes, she can.", "No, she can't."], answer: 1,
        hint: { en: "Listen for the long, strong word.", ru: "Слушайте долгое ударное слово.", uz: "Cho‘ziq urg‘uli so‘zga quloq soling." },
        why: { en: "She can't use a computer.", ru: "Бабушка не умеет пользоваться компьютером: can't.", uz: "Buvi kompyuterdan foydalana olmaydi: can't." },
      },
      {
        id: "prea1-can-basic-q5", kind: "fix", instr: FIX,
        sentence: "They can speaks English.", at: 2, answer: ["speak"],
        hint: { en: "After can: base verb.", ru: "После can — начальная форма.", uz: "can dan keyin — boshlang‘ich shakl." },
        why: { en: "They can speak English.", ru: "They can speak English. — без -s.", uz: "They can speak English. — -s siz." },
      },
    ],
  },
  {
    id: "prea1-ask-for", level: "prea1", unit: "prea1-u7", title: "Asking for things politely",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to ask for things politely (Can I have…, please?), give something (Here you are), thank and answer thanks, and use Excuse me and Sorry correctly.",
      ru: "Вы сможете вежливо попросить что-то (Can I have…, please?), дать вещь (Here you are), поблагодарить и ответить на благодарность, а также правильно использовать Excuse me и Sorry.",
      uz: "Siz biror narsani xushmuomalalik bilan so‘ray olasiz (Can I have…, please?), narsani uzata olasiz (Here you are), rahmat ayta olasiz va rahmatga javob bera olasiz, Excuse me va Sorry ni to‘g‘ri ishlata olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Can I have…, please? — Here you are.", ru: "Can I have…, please? — Here you are.", uz: "Can I have…, please? — Here you are." },
        body: {
          en: "To ask for a thing, say: Can I have a pen, please? When you give it, say: Here you are. Then: Thank you! — You're welcome. In English please is very important. “Give me a pen” sounds rude.",
          ru: "Чтобы попросить вещь, скажите: Can I have a pen, please? — Можно мне ручку? Когда даёте, говорите: Here you are. — Вот, пожалуйста / Держи. Дальше: Thank you! — Спасибо! — You're welcome. — Пожалуйста (не за что). Внимание: русское «пожалуйста» по-английски — это три разных фразы! Просьба — please, когда даёте — Here you are, в ответ на спасибо — You're welcome. И ещё: «Give me a pen» звучит грубо, как приказ.",
          uz: "Biror narsani so‘rash uchun: Can I have a pen, please? — Menga ruchka bera olasizmi? deysiz. Uzatayotganda: Here you are. — Marhamat / Mana, olavering. Keyin: Thank you! — Rahmat! — You're welcome. — Arzimaydi. Diqqat: o‘zbekcha «marhamat» inglizchada ikki xil: narsani uzatganda — Here you are, rahmatga javob — You're welcome. «Iltimos» esa — please. «Give me a pen» deyish qo‘pol, buyruqdek eshitiladi.",
        },
        rules: [
          { en: "Ask: Can I have + a / an / some + thing + please?", ru: "Просьба: Can I have + a / an / some + вещь + please?", uz: "So‘rash: Can I have + a / an / some + narsa + please?" },
          { en: "Give: Here you are.", ru: "Даёте вещь: Here you are. (не «Please»)", uz: "Narsani uzatish: Here you are. («Please» emas)" },
          { en: "Thank you. / Thanks. — You're welcome.", ru: "Thank you. / Thanks. — You're welcome. (не «Please»)", uz: "Thank you. / Thanks. — You're welcome. («Please» emas)" },
          { en: "a + consonant: a pen. an + vowel sound: an apple, an egg. some + water, tea, bread.", ru: "a + согласный: a pen. an + гласный звук: an apple, an egg. some + water, tea, bread (то, что нельзя посчитать).", uz: "a + undosh: a pen. an + unli tovush: an apple, an egg. some + water, tea, bread (sanab bo‘lmaydigan narsalar)." },
        ],
        pattern: "Can I have + a / an / some + thing, please?",
      },
      {
        t: "explain",
        head: { en: "Excuse me or Sorry?", ru: "Excuse me или Sorry?", uz: "Excuse me yoki Sorry?" },
        body: {
          en: "Say Excuse me BEFORE you ask a question or want someone's attention: Excuse me, where is the library? Say Sorry AFTER a small mistake: Sorry! That's your pen. Sorry? with a rising voice means: please say it again.",
          ru: "Excuse me говорят ДО: чтобы привлечь внимание или перед вопросом: Excuse me, where is the library? — Извините, где библиотека? Sorry говорят ПОСЛЕ небольшой ошибки: Sorry! That's your pen. — Ой, извини! Это твоя ручка. Sorry? с вопросительной интонацией значит «Простите, что вы сказали?».",
          uz: "Excuse me OLDIN aytiladi: e’tiborni tortish uchun yoki savoldan oldin: Excuse me, where is the library? — Kechirasiz, kutubxona qayerda? Sorry esa kichik xatodan KEYIN aytiladi: Sorry! That's your pen. — Uzr! Bu sening ruchkang. So‘roq ohangidagi Sorry? — «Kechirasiz, nima dedingiz?» degani.",
        },
        rules: [
          { en: "Excuse me — before: to start talking to someone.", ru: "Excuse me — до: чтобы начать разговор с кем-то.", uz: "Excuse me — oldin: kimgadir gap boshlash uchun." },
          { en: "Sorry! — after: you make a small mistake.", ru: "Sorry! — после: вы сделали что-то не так.", uz: "Sorry! — keyin: biror xato qildingiz." },
          { en: "Sorry? ↗ — please say it again.", ru: "Sorry? ↗ — повторите, пожалуйста.", uz: "Sorry? ↗ — iltimos, qaytaring." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "Can I have a pen, please?", hl: "Can I have", tr: { ru: "Можно мне ручку, пожалуйста?", uz: "Iltimos, menga ruchka bera olasizmi?" } },
          {
            en: "Here you are.", hl: "Here you are", tr: { ru: "Вот, пожалуйста. / Держи.", uz: "Marhamat. / Mana." },
            note: { en: "Say this when you give something.", ru: "Так говорят, когда что-то даёте.", uz: "Biror narsani uzatganda shunday deyiladi." },
          },
          {
            en: "Thank you! — You're welcome.", hl: "You're welcome", tr: { ru: "Спасибо! — Пожалуйста (не за что).", uz: "Rahmat! — Arzimaydi." },
            note: { en: "The answer to Thank you is You're welcome, not Please.", ru: "Ответ на Thank you — You're welcome, а не Please.", uz: "Thank you ga javob — You're welcome, Please emas." },
          },
          { en: "Excuse me, can I have some water, please?", hl: "Excuse me", tr: { ru: "Извините, можно мне воды, пожалуйста?", uz: "Kechirasiz, menga suv bera olasizmi?" } },
          { en: "Can I have an apple, please?", hl: "an apple", tr: { ru: "Можно мне яблоко, пожалуйста?", uz: "Iltimos, menga olma bera olasizmi?" } },
          { en: "Can I have a cup of tea, please?", hl: "a cup of tea", tr: { ru: "Можно мне чашку чая, пожалуйста?", uz: "Iltimos, menga bir piyola choy bera olasizmi?" } },
          { en: "Thanks a lot!", hl: "Thanks", tr: { ru: "Большое спасибо!", uz: "Katta rahmat!" } },
          { en: "Oh, sorry! Is this your bag?", hl: "sorry", tr: { ru: "Ой, извините! Это ваша сумка?", uz: "Voy, uzr! Bu sizning sumkangizmi?" } },
          { en: "Sorry? Can you say that again?", hl: "Sorry?", tr: { ru: "Простите? Можете повторить?", uz: "Kechirasiz? Yana bir bor ayta olasizmi?" } },
          { en: "Excuse me, where is the teacher?", hl: "Excuse me", tr: { ru: "Извините, где учитель?", uz: "Kechirasiz, o‘qituvchi qayerda?" } },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "please", ipa: "/pliːz/", pos: "adverb", def: { en: "a polite word when you ask for something", ru: "Вежливое слово в просьбе. Только для просьбы — не для ответа на спасибо.", uz: "So‘rovdagi xushmuomala so‘z («iltimos»). Faqat so‘rash uchun — rahmatga javob emas." }, tr: { ru: "пожалуйста (в просьбе)", uz: "iltimos" }, ex: "A coffee, please.", exTr: { ru: "Кофе, пожалуйста.", uz: "Bitta kofe, iltimos." } },
          { w: "thank you", ipa: "/ˈθæŋk juː/", pos: "phrase", def: { en: "words you say when someone helps you", ru: "Спасибо. Короче — thanks, сильнее — thanks a lot.", uz: "Rahmat. Qisqasi — thanks, kuchlirog‘i — thanks a lot." }, tr: { ru: "спасибо", uz: "rahmat" }, ex: "Thank you for the book.", exTr: { ru: "Спасибо за книгу.", uz: "Kitob uchun rahmat." } },
          { w: "you're welcome", ipa: "/jɔː ˈwel.kəm/", pos: "phrase", def: { en: "the answer to thank you", ru: "Ответ на спасибо: «пожалуйста, не за что».", uz: "Rahmatga javob: «arzimaydi»." }, tr: { ru: "не за что", uz: "arzimaydi" }, ex: "Thanks! — You're welcome.", exTr: { ru: "Спасибо! — Не за что.", uz: "Rahmat! — Arzimaydi." } },
          { w: "here you are", ipa: "/ˈhɪə juː ˌɑː/", pos: "phrase", def: { en: "what you say when you give something", ru: "Фраза, когда даёте вещь: «вот, держи, пожалуйста».", uz: "Narsani uzatganda aytiladigan ibora: «marhamat, mana»." }, tr: { ru: "вот, пожалуйста", uz: "marhamat" }, ex: "Your tea. Here you are.", exTr: { ru: "Ваш чай. Пожалуйста.", uz: "Choyingiz. Marhamat." } },
          { w: "excuse me", ipa: "/ɪkˈskjuːz miː/", pos: "phrase", def: { en: "what you say before you ask a stranger something", ru: "«Извините» — перед вопросом или чтобы привлечь внимание.", uz: "«Kechirasiz» — savoldan oldin yoki e’tiborni tortish uchun." }, tr: { ru: "извините", uz: "kechirasiz" }, ex: "Excuse me, what time is it?", exTr: { ru: "Извините, который час?", uz: "Kechirasiz, soat necha bo‘ldi?" } },
          { w: "sorry", ipa: "/ˈsɒr.i/", pos: "adjective", def: { en: "what you say after a small mistake", ru: "«Простите, извините» — после небольшой ошибки.", uz: "«Uzr, kechirasiz» — kichik xatodan keyin." }, tr: { ru: "простите", uz: "uzr" }, ex: "Sorry, that's my chair.", exTr: { ru: "Простите, это мой стул.", uz: "Uzr, bu mening stulim." } },
          { w: "water", ipa: "/ˈwɔː.tə/", pos: "noun", def: { en: "you drink it; it has no colour", ru: "Вода. Говорят some water (без a).", uz: "Suv. some water deyiladi (a siz)." }, tr: { ru: "вода", uz: "suv" }, ex: "Can I have some water?", exTr: { ru: "Можно мне воды?", uz: "Menga suv bera olasizmi?" } },
          { w: "eraser", ipa: "/ɪˈreɪ.zə/", pos: "noun", def: { en: "you rub out pencil with it; in Britain also called a rubber", ru: "Ластик. В Британии чаще говорят rubber.", uz: "O‘chirg‘ich. Britaniyada ko‘pincha rubber deyiladi." }, tr: { ru: "ластик", uz: "o‘chirg‘ich" }, ex: "Can I have an eraser, please?", exTr: { ru: "Можно мне ластик?", uz: "Menga o‘chirg‘ich bera olasizmi?" } },
          { w: "ruler", ipa: "/ˈruː.lə/", pos: "noun", def: { en: "you draw straight lines with it", ru: "Линейка.", uz: "Chizg‘ich." }, tr: { ru: "линейка", uz: "chizg‘ich" }, ex: "My ruler is long.", exTr: { ru: "Моя линейка длинная.", uz: "Mening chizg‘ichim uzun." } },
          { w: "bag", ipa: "/bæɡ/", pos: "noun", def: { en: "you carry your books in it", ru: "Сумка, рюкзак.", uz: "Sumka." }, tr: { ru: "сумка", uz: "sumka" }, ex: "My books are in my bag.", exTr: { ru: "Мои книги в сумке.", uz: "Kitoblarim sumkamda." } },
          { w: "cup", ipa: "/kʌp/", pos: "noun", def: { en: "you drink tea from it", ru: "Чашка.", uz: "Piyola, chashka." }, tr: { ru: "чашка", uz: "piyola" }, ex: "A cup of tea, please.", exTr: { ru: "Чашку чая, пожалуйста.", uz: "Bir piyola choy, iltimos." } },
          { w: "apple", ipa: "/ˈæp.əl/", pos: "noun", def: { en: "a round fruit, red or green", ru: "Яблоко. Перед ним an: an apple.", uz: "Olma. Undan oldin an: an apple." }, tr: { ru: "яблоко", uz: "olma" }, ex: "Can I have an apple?", exTr: { ru: "Можно мне яблоко?", uz: "Menga olma bera olasizmi?" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Tom", voice: "m", text: "Excuse me, Anna. Can I have a pencil, please?", tr: { ru: "Извини, Анна. Можно мне карандаш, пожалуйста?", uz: "Kechirasan, Anna. Menga qalam berib tura olasanmi?" } },
          { who: "Anna", voice: "f", text: "Sure. Here you are.", tr: { ru: "Конечно. Держи.", uz: "Albatta. Mana, ol." } },
          { who: "Tom", voice: "m", text: "Thank you!", tr: { ru: "Спасибо!", uz: "Rahmat!" } },
          { who: "Anna", voice: "f", text: "You're welcome.", tr: { ru: "Не за что.", uz: "Arzimaydi." } },
          { who: "Tom", voice: "m", text: "And can I have an eraser, please?", tr: { ru: "А можно мне ещё ластик?", uz: "O‘chirg‘ich ham bera olasanmi?" } },
          { who: "Anna", voice: "f", text: "Sorry, I don't have an eraser. Ask Aziz.", tr: { ru: "Извини, у меня нет ластика. Спроси Азиза.", uz: "Uzr, menda o‘chirg‘ich yo‘q. Azizdan so‘ra." } },
          { who: "Aziz", voice: "m2", text: "Here you are, Tom.", tr: { ru: "Держи, Том.", uz: "Mana, Tom." } },
          { who: "Tom", voice: "m", text: "Thanks a lot, Aziz!", tr: { ru: "Большое спасибо, Азиз!", uz: "Katta rahmat, Aziz!" } },
          { who: "Aziz", voice: "m2", text: "No problem.", tr: { ru: "Без проблем.", uz: "Hechqisi yo‘q." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Give me a pen.", right: "Can I have a pen, please?",
            why: { en: "Give me… sounds like an order. Ask a question with please.", ru: "«Give me…» звучит как приказ. Лучше вежливый вопрос с please.", uz: "«Give me…» buyruqdek eshitiladi. please bilan xushmuomala savol bering." },
          },
          {
            wrong: "Thank you! — Please.", right: "Thank you! — You're welcome.",
            why: { en: "The answer to thank you is You're welcome.", ru: "Русское «пожалуйста» в ответ на спасибо — это You're welcome, а не please.", uz: "Rahmatga javob — You're welcome. please faqat so‘rovda ishlatiladi." },
          },
          {
            wrong: "(giving a book) Please.", right: "Here you are.",
            why: { en: "When you give something, say Here you are.", ru: "Когда даёте вещь, по-русски говорят «пожалуйста», а по-английски — Here you are.", uz: "Narsani uzatganda o‘zbekcha «marhamat» deymiz, inglizcha esa — Here you are." },
          },
          {
            wrong: "Can I have pen, please?", right: "Can I have a pen, please?",
            why: { en: "One pen needs a: a pen.", ru: "Одна вещь — нужен артикль a: a pen. В русском и узбекском артиклей нет, поэтому его легко забыть.", uz: "Bitta narsa — a artikli kerak: a pen. O‘zbek tilida artikl yo‘q, shuning uchun uni unutish oson." },
          },
          {
            wrong: "(you hit someone's arm) Excuse me!", right: "Sorry!",
            why: { en: "After a mistake, say Sorry. Excuse me is before you ask something.", ru: "После оплошности говорят Sorry. Excuse me — перед вопросом или просьбой.", uz: "Xatodan keyin Sorry deyiladi. Excuse me — savol yoki so‘rovdan oldin." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-ask-for-e1", kind: "mc", instr: CHOOSE,
          prompt: "Your friend says: “Thank you!” You answer:",
          options: ["You're welcome.", "Please.", "Here you are."], answer: 0,
          wrong: {
            1: { en: "Please is for asking, not for answering thanks.", ru: "Please — для просьбы, а не для ответа на спасибо.", uz: "Please — so‘rash uchun, rahmatga javob emas." },
            2: { en: "Here you are is for giving something.", ru: "Here you are — когда даёте вещь.", uz: "Here you are — narsani uzatganda." },
          },
          hint: { en: "The answer to thanks.", ru: "Не за что.", uz: "Arzimaydi." },
          why: { en: "Thank you! — You're welcome.", ru: "На спасибо отвечают: You're welcome.", uz: "Rahmatga javob: You're welcome." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-ask-for-e2", kind: "mc", instr: CHOOSE,
          prompt: "You give a book to your teacher. You say:",
          options: ["Here you are.", "You're welcome.", "Excuse me."], answer: 0,
          hint: { en: "You give something.", ru: "Вы что-то даёте.", uz: "Siz biror narsani uzatyapsiz." },
          why: { en: "When you give something, say: Here you are.", ru: "Когда даёте вещь: Here you are.", uz: "Narsani uzatganda: Here you are." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-ask-for-e3", kind: "mc", instr: CHOOSE,
          prompt: "On the bus, you step on a man's foot. You say:",
          options: ["Sorry!", "Here you are!", "You're welcome!"], answer: 0,
          hint: { en: "You made a small mistake.", ru: "Вы сделали небольшую оплошность.", uz: "Siz kichik xato qildingiz." },
          why: { en: "After a mistake, say Sorry!", ru: "После оплошности: Sorry!", uz: "Xatodan keyin: Sorry!" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-ask-for-e4", kind: "match",
          instr: { en: "Match the phrase with the situation.", ru: "Соедините фразу с ситуацией.", uz: "Iborani vaziyat bilan moslang." },
          pairs: [
            { en: "Can I have a pen, please?", m: { en: "You need something.", ru: "Вам что-то нужно.", uz: "Sizga biror narsa kerak." } },
            { en: "Here you are.", m: { en: "You give something.", ru: "Вы что-то даёте.", uz: "Siz biror narsani uzatyapsiz." } },
            { en: "Thank you.", m: { en: "Someone helps you.", ru: "Вам помогли.", uz: "Sizga yordam berishdi." } },
            { en: "You're welcome.", m: { en: "Someone says thank you to you.", ru: "Вам сказали спасибо.", uz: "Sizga rahmat aytishdi." } },
            { en: "Excuse me.", m: { en: "You want to ask a stranger a question.", ru: "Вы хотите задать вопрос незнакомцу.", uz: "Notanish odamga savol bermoqchisiz." } },
          ],
          hint: { en: "Think: ask, give, thank, answer, start.", ru: "Подумайте: попросить, дать, поблагодарить, ответить, начать разговор.", uz: "O‘ylang: so‘rash, uzatish, rahmat aytish, javob berish, gap boshlash." },
          why: { en: "Ask — Can I have…? Give — Here you are. Thank — Thank you. Answer thanks — You're welcome. Start talking — Excuse me.", ru: "Попросить — Can I have…? Дать — Here you are. Поблагодарить — Thank you. Ответить на спасибо — You're welcome. Начать разговор — Excuse me.", uz: "So‘rash — Can I have…? Uzatish — Here you are. Rahmat aytish — Thank you. Rahmatga javob — You're welcome. Gap boshlash — Excuse me." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-ask-for-e5", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "Can I ___ a glass of water, please?", answer: ["have"],
          tr: { ru: "Можно мне стакан воды, пожалуйста?", uz: "Iltimos, menga bir stakan suv bera olasizmi?" },
          hint: { en: "Can I … ?", ru: "Can I … ?", uz: "Can I … ?" },
          why: { en: "Can I have…, please? is the polite way to ask for something.", ru: "Can I have…, please? — вежливая просьба.", uz: "Can I have…, please? — xushmuomala so‘rov." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-ask-for-e6", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "Thank you! — You're ___.", answer: ["welcome"],
          tr: { ru: "Спасибо! — Не за что.", uz: "Rahmat! — Arzimaydi." },
          hint: { en: "w…", ru: "w…", uz: "w…" },
          why: { en: "You're welcome is the answer to thank you.", ru: "You're welcome — ответ на спасибо.", uz: "You're welcome — rahmatga javob." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-ask-for-e7", kind: "fill",
          instr: { en: "Write a or an.", ru: "Впишите a или an.", uz: "a yoki an yozing." },
          prompt: "Can I have ___ apple, please?", answer: ["an"],
          tr: { ru: "Можно мне яблоко, пожалуйста?", uz: "Iltimos, menga olma bera olasizmi?" },
          hint: { en: "apple starts with a vowel sound.", ru: "apple начинается с гласного звука.", uz: "apple unli tovush bilan boshlanadi." },
          why: { en: "an before a vowel sound: an apple.", ru: "Перед гласным звуком — an: an apple.", uz: "Unli tovushdan oldin — an: an apple." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-ask-for-e8", kind: "order", instr: ORDER_Q,
          words: ["Can", "I", "have", "some", "tea"], extra: ["give"],
          tr: { ru: "Можно мне чаю?", uz: "Menga choy bera olasizmi?" },
          hint: { en: "Can I have … ? One word is extra.", ru: "Can I have … ? Одно слово лишнее.", uz: "Can I have … ? Bitta so‘z ortiqcha." },
          why: { en: "Can I have some tea? — some with tea and water.", ru: "Can I have some tea? — с tea и water используем some.", uz: "Can I have some tea? — tea va water bilan some ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-ask-for-e9", kind: "fix", instr: FIX,
          sentence: "Can I have a apple, please?", at: 3, answer: ["an"],
          hint: { en: "a or an before apple?", ru: "a или an перед apple?", uz: "apple dan oldin a yoki an?" },
          why: { en: "an apple — an before a vowel sound.", ru: "an apple — перед гласным звуком an.", uz: "an apple — unli tovushdan oldin an." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-ask-for-e10", kind: "fix", instr: FIX,
          sentence: "Can I has a ruler, please?", at: 2, answer: ["have"],
          hint: { en: "After Can I: base verb.", ru: "После Can I — начальная форма.", uz: "Can I dan keyin — boshlang‘ich shakl." },
          why: { en: "Can I have a ruler, please?", ru: "Can I have a ruler, please? — после can всегда have.", uz: "Can I have a ruler, please? — can dan keyin doim have." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-ask-for-e11", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which requests are polite?",
          options: ["Can I have a pencil, please?", "Give me pencil.", "Excuse me, can I have some water, please?", "I want water!"], answer: [0, 2],
          hint: { en: "Look for a question with please.", ru: "Ищите вопрос с please.", uz: "please bor savolni qidiring." },
          why: { en: "Can I have…, please? is polite. “Give me…” and “I want…!” sound rude.", ru: "Can I have…, please? — вежливо. «Give me…» и «I want…!» звучат грубо.", uz: "Can I have…, please? — xushmuomala. «Give me…» va «I want…!» qo‘pol eshitiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-ask-for-e12", kind: "listen", instr: LISTEN,
          say: "Excuse me, can I have a ruler, please?",
          prompt: "What does the student want?",
          options: ["a ruler", "a rubber", "a pencil"], answer: 0,
          hint: { en: "A ruler is for straight lines.", ru: "ruler — линейка.", uz: "ruler — chizg‘ich." },
          why: { en: "can I have a ruler — the student wants a ruler.", ru: "can I have a ruler — ученику нужна линейка.", uz: "can I have a ruler — o‘quvchiga chizg‘ich kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-ask-for-e13", kind: "listen", instr: LISTEN,
          say: "Your tea. Here you are.",
          prompt: "What is the person doing?",
          options: ["giving something", "asking for something", "saying sorry"], answer: 0,
          hint: { en: "Here you are = ?", ru: "Here you are = ?", uz: "Here you are = ?" },
          why: { en: "Here you are — we say it when we give something.", ru: "Here you are говорят, когда что-то дают.", uz: "Here you are narsani uzatganda aytiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-ask-for-e14", kind: "dict", instr: DICT,
          say: "Can I have some water, please?", answer: ["Can I have some water, please?", "Can I have some water please?"],
          hint: { en: "Six words. A polite question.", ru: "Шесть слов. Вежливый вопрос.", uz: "Olti so‘z. Xushmuomala savol." },
          why: { en: "Can I have some water, please?", ru: "Can I have some water, please? — Можно мне воды?", uz: "Can I have some water, please? — Menga suv bera olasizmi?" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-ask-for-e15", kind: "dict", instr: DICT,
          say: "You're welcome.", answer: ["You're welcome.", "You are welcome."],
          hint: { en: "Two words. You're has an apostrophe.", ru: "Два слова. В You're есть апостроф.", uz: "Ikki so‘z. You're da apostrof bor." },
          why: { en: "You're welcome. — You're = You are.", ru: "You're welcome. — Не за что. You're = You are.", uz: "You're welcome. — Arzimaydi. You're = You are." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "You are Tom. You need a pencil and an eraser. Read Tom's lines aloud and be polite!",
          ru: "Вы — Том. Вам нужны карандаш и ластик. Прочитайте реплики Тома вслух — вежливо!",
          uz: "Siz — Tomsiz. Sizga qalam va o‘chirg‘ich kerak. Tomning gaplarini ovoz chiqarib o‘qing — xushmuomala bo‘ling!",
        },
        lines: [
          { who: "Tom", voice: "m", text: "Excuse me, Anna. Can I have a pencil, please?", tr: { ru: "Извини, Анна. Можно мне карандаш?", uz: "Kechirasan, Anna. Menga qalam bera olasanmi?" } },
          { who: "Anna", voice: "f", text: "Here you are.", tr: { ru: "Держи.", uz: "Mana, ol." } },
          { who: "Tom", voice: "m", text: "Thank you!", tr: { ru: "Спасибо!", uz: "Rahmat!" } },
          { who: "Anna", voice: "f", text: "You're welcome.", tr: { ru: "Не за что.", uz: "Arzimaydi." } },
          { who: "Tom", voice: "m", text: "And can I have an eraser, please?", tr: { ru: "А можно ещё ластик?", uz: "O‘chirg‘ich ham bera olasanmi?" } },
        ],
      },
      {
        t: "write", min: 15,
        prompt: {
          en: "Write a short dialogue in class: A asks B for a thing, B gives it, A says thank you, B answers.",
          ru: "Напишите короткий диалог на уроке: A просит у B вещь, B даёт её, A благодарит, B отвечает.",
          uz: "Darsdagi qisqa dialog yozing: A B dan biror narsa so‘raydi, B uni uzatadi, A rahmat aytadi, B javob beradi.",
        },
        tips: [
          { en: "Start with Excuse me.", ru: "Начните с Excuse me.", uz: "Excuse me bilan boshlang." },
          { en: "Remember a / an: a pen, an eraser.", ru: "Не забудьте a / an: a pen, an eraser.", uz: "a / an ni unutmang: a pen, an eraser." },
          { en: "Giving = Here you are. Answer to thanks = You're welcome.", ru: "Даём — Here you are. Ответ на спасибо — You're welcome.", uz: "Uzatish — Here you are. Rahmatga javob — You're welcome." },
        ],
        model: "A: Excuse me, can I have a pen, please? B: Yes, here you are. A: Thank you very much! B: You're welcome.",
        modelTr: {
          ru: "A: Извини, можно мне ручку? B: Да, держи. A: Большое спасибо! B: Не за что.",
          uz: "A: Kechirasan, menga ruchka bera olasanmi? B: Ha, mana. A: Katta rahmat! B: Arzimaydi.",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-ask-for-q1", kind: "mc", instr: CHOOSE,
        prompt: "Someone gives you a book. You say:",
        options: ["Thank you.", "You're welcome.", "Here you are."], answer: 0,
        hint: { en: "You get something.", ru: "Вы что-то получили.", uz: "Siz biror narsa oldingiz." },
        why: { en: "When you get something, say Thank you.", ru: "Когда вам что-то дали — Thank you.", uz: "Sizga biror narsa berishsa — Thank you." },
      },
      {
        id: "prea1-ask-for-q2", kind: "fill",
        instr: { en: "Write a or an.", ru: "Впишите a или an.", uz: "a yoki an yozing." },
        prompt: "Can I have ___ egg, please?", answer: ["an"],
        tr: { ru: "Можно мне яйцо, пожалуйста?", uz: "Iltimos, menga tuxum bera olasizmi?" },
        hint: { en: "egg starts with a vowel.", ru: "egg начинается с гласной.", uz: "egg unli bilan boshlanadi." },
        why: { en: "an egg — an before a vowel sound.", ru: "an egg — перед гласным звуком an.", uz: "an egg — unli tovushdan oldin an." },
      },
      {
        id: "prea1-ask-for-q3", kind: "order", instr: ORDER_Q,
        words: ["Can", "I", "have", "a", "notebook"], extra: ["me"],
        tr: { ru: "Можно мне тетрадь?", uz: "Menga daftar bera olasizmi?" },
        hint: { en: "Can I have …? One word is extra.", ru: "Can I have …? Одно слово лишнее.", uz: "Can I have …? Bitta so‘z ortiqcha." },
        why: { en: "Can I have a notebook?", ru: "Can I have a notebook? — Можно мне тетрадь?", uz: "Can I have a notebook? — Menga daftar bera olasizmi?" },
      },
      {
        id: "prea1-ask-for-q4", kind: "listen", instr: LISTEN,
        say: "Thank you very much! — You're welcome.",
        prompt: "What is the answer to Thank you?",
        options: ["You're welcome.", "Here you are.", "Excuse me."], answer: 0,
        hint: { en: "Listen to the second person.", ru: "Слушайте второго человека.", uz: "Ikkinchi odamni tinglang." },
        why: { en: "Thank you — You're welcome.", ru: "Ответ на Thank you — You're welcome.", uz: "Thank you ga javob — You're welcome." },
      },
      {
        id: "prea1-ask-for-q5", kind: "mc", instr: CHOOSE,
        prompt: "You want to ask a woman in the street a question. You start with:",
        options: ["Excuse me,", "You're welcome,", "Here you are,"], answer: 0,
        hint: { en: "BEFORE a question.", ru: "ПЕРЕД вопросом.", uz: "Savoldan OLDIN." },
        why: { en: "Excuse me, … — to start talking to someone.", ru: "Excuse me, … — чтобы начать разговор.", uz: "Excuse me, … — gap boshlash uchun." },
      },
    ],
  },
  {
    id: "prea1-th-sound", level: "prea1", unit: "prea1-u7", title: "Sounds: th in this and three",
    mins: 15, skills: ["pronunciation", "listening"],
    goal: {
      en: "You will be able to hear and say the two th sounds: /θ/ in three and thank, /ð/ in this and mother — and not mix them up with s, z, t or d.",
      ru: "Вы научитесь слышать и произносить два звука th: /θ/ в three и thank, /ð/ в this и mother — и не путать их с s, z, t или d.",
      uz: "Siz ikki xil th tovushini eshitish va talaffuz qilishni o‘rganasiz: three va thank dagi /θ/, this va mother dagi /ð/ — va ularni s, z, t yoki d bilan adashtirmaysiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Two th sounds", ru: "Два звука th", uz: "Ikki xil th tovushi" },
        body: {
          en: "Russian and Uzbek have no th sound, so this sound is new for you. Put the tip of your tongue between your teeth and blow air. With no voice, you get /θ/: three, thank, think. Add your voice (a buzz), and you get /ð/: this, that, mother. Touch your throat: for /ð/ you feel it move, for /θ/ you don't.",
          ru: "В русском и узбекском языках звука th нет, поэтому он для вас новый. Положите кончик языка между зубами (он чуть-чуть виден) и выдыхайте воздух. Без голоса получится глухой звук /θ/: three, thank, think. Добавьте голос (жужжание) — получится звонкий /ð/: this, that, mother. Приложите руку к горлу: на /ð/ горло вибрирует, на /θ/ — нет. Проверьте себя в зеркале: язык должен быть виден.",
          uz: "O‘zbek va rus tillarida th tovushi yo‘q, shuning uchun u siz uchun yangi. Til uchini tishlaringiz orasiga qo‘ying (u biroz ko‘rinib turadi) va havo chiqaring. Ovozsiz aytsangiz, jarangsiz /θ/ hosil bo‘ladi: three, thank, think. Ovoz qo‘shsangiz (g‘uvillash), jarangli /ð/ chiqadi: this, that, mother. Qo‘lingizni tomog‘ingizga qo‘ying: /ð/ da tomoq titraydi, /θ/ da titramaydi. Ko‘zguda tekshiring: til ko‘rinib turishi kerak.",
        },
        rules: [
          { en: "/θ/ = tongue between teeth + air, no voice: three /θriː/, thank /θæŋk/, think /θɪŋk/.", ru: "/θ/ = язык между зубами + воздух, без голоса (глухой): three /θriː/, thank /θæŋk/, think /θɪŋk/.", uz: "/θ/ = til tishlar orasida + havo, ovozsiz (jarangsiz): three /θriː/, thank /θæŋk/, think /θɪŋk/." },
          { en: "/ð/ = tongue between teeth + voice: this /ðɪs/, they /ðeɪ/, mother /ˈmʌð.ə/.", ru: "/ð/ = язык между зубами + голос (звонкий): this /ðɪs/, they /ðeɪ/, mother /ˈmʌð.ə/.", uz: "/ð/ = til tishlar orasida + ovoz (jarangli): this /ðɪs/, they /ðeɪ/, mother /ˈmʌð.ə/." },
          { en: "Small words (the, this, that, they, there, with) and mother, father, brother have /ð/. Most other th words have /θ/.", ru: "Маленькие служебные слова (the, this, that, they, there, with) и mother, father, brother — со звонким /ð/. Большинство остальных слов с th — с глухим /θ/.", uz: "Kichik yordamchi so‘zlar (the, this, that, they, there, with) va mother, father, brother — jarangli /ð/ bilan. Qolgan th li so‘zlarning ko‘pchiligi — jarangsiz /θ/ bilan." },
        ],
        pattern: "/θ/ = air, no voice · /ð/ = air + voice",
      },
      {
        t: "explain",
        head: { en: "Don't change the word!", ru: "Не меняйте слово!", uz: "So‘zni o‘zgartirib qo‘ymang!" },
        body: {
          en: "Many learners say s, z, t, d or f instead of th. But then the listener hears a different word! think becomes sink, three becomes tree, mouth becomes mouse. Say these pairs slowly and feel the difference.",
          ru: "Многие вместо th говорят с, з, т, д или ф. Но тогда собеседник слышит другое слово! think (думать) превращается в sink (раковина, тонуть), three (три) — в tree (дерево), mouth (рот) — в mouse (мышь). Произнесите эти пары медленно и почувствуйте разницу: для th язык ВПЕРЕДИ, между зубами; для s и t — за зубами.",
          uz: "Ko‘pchilik th o‘rniga s, z, t, d yoki f deydi. Lekin unda tinglovchi boshqa so‘zni eshitadi! think (o‘ylamoq) sink (cho‘kmoq) ga, three (uch) tree (daraxt) ga, mouth (og‘iz) mouse (sichqon) ga aylanadi. Bu juftliklarni sekin aytib, farqini his qiling: th da til OLDINDA, tishlar orasida; s va t da esa tishlar orqasida.",
        },
        rules: [
          { en: "think /θɪŋk/ ≠ sink /sɪŋk/ · thank /θæŋk/ ≠ tank /tæŋk/", ru: "think /θɪŋk/ (думать) ≠ sink /sɪŋk/ (тонуть) · thank /θæŋk/ (благодарить) ≠ tank /tæŋk/ (танк, бак)", uz: "think /θɪŋk/ (o‘ylamoq) ≠ sink /sɪŋk/ (cho‘kmoq) · thank /θæŋk/ (rahmat aytmoq) ≠ tank /tæŋk/ (tank)" },
          { en: "three /θriː/ ≠ tree /triː/ · mouth /maʊθ/ ≠ mouse /maʊs/", ru: "three /θriː/ (три) ≠ tree /triː/ (дерево) · mouth /maʊθ/ (рот) ≠ mouse /maʊs/ (мышь)", uz: "three /θriː/ (uch) ≠ tree /triː/ (daraxt) · mouth /maʊθ/ (og‘iz) ≠ mouse /maʊs/ (sichqon)" },
          { en: "they /ðeɪ/ ≠ day /deɪ/ · this /ðɪs/ — not “zis” or “dis”", ru: "they /ðeɪ/ (они) ≠ day /deɪ/ (день) · this /ðɪs/ — не «зис» и не «дис»", uz: "they /ðeɪ/ (ular) ≠ day /deɪ/ (kun) · this /ðɪs/ — «zis» ham emas, «dis» ham emas" },
        ],
      },
      {
        t: "examples",
        items: [
          {
            en: "Thank you very much.", hl: "Thank", tr: { ru: "Большое спасибо.", uz: "Katta rahmat." },
            note: { en: "/θ/: tongue out, air, no voice. Not “sank you”.", ru: "/θ/: язык между зубами, воздух, без голоса. Не «сэнк ю».", uz: "/θ/: til tishlar orasida, havo, ovozsiz. «senk yu» emas." },
          },
          { en: "I have three pens.", hl: "three", tr: { ru: "У меня три ручки.", uz: "Menda uchta ruchka bor." } },
          { en: "I think it's Thursday.", hl: "think", tr: { ru: "Думаю, сегодня четверг.", uz: "Menimcha, bugun payshanba." } },
          {
            en: "This is my mother.", hl: "This", tr: { ru: "Это моя мама.", uz: "Bu mening onam." },
            note: { en: "/ð/ twice: this and mother. Use your voice.", ru: "Два раза звонкий /ð/: this и mother. Включайте голос.", uz: "Ikki marta jarangli /ð/: this va mother. Ovoz qo‘shing." },
          },
          { en: "That is my father.", hl: "father", tr: { ru: "Это мой папа.", uz: "Ana u mening dadam." } },
          { en: "They are in the classroom.", hl: "They", tr: { ru: "Они в классе.", uz: "Ular sinfda." } },
          { en: "My brother is thirty.", hl: "thirty", tr: { ru: "Моему брату тридцать лет.", uz: "Akam o‘ttiz yoshda." } },
          { en: "Open your mouth, please.", hl: "mouth", tr: { ru: "Откройте рот, пожалуйста.", uz: "Iltimos, og‘zingizni oching." } },
          {
            en: "There are three trees in the garden.", hl: "three trees", tr: { ru: "В саду три дерева.", uz: "Bog‘da uchta daraxt bor." },
            note: { en: "three /θriː/ — tongue out; trees /triːz/ — tongue in.", ru: "three /θriː/ — язык между зубами; trees /triːz/ — язык за зубами.", uz: "three /θriː/ — til tishlar orasida; trees /triːz/ — til tishlar orqasida." },
          },
          { en: "Come with me.", hl: "with", tr: { ru: "Пойдём со мной.", uz: "Men bilan yur." } },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "three", ipa: "/θriː/", pos: "number", def: { en: "the number 3", ru: "Число 3. Звук /θ/, не путайте с tree — дерево.", uz: "3 raqami. /θ/ tovushi, tree — daraxt bilan adashtirmang." }, tr: { ru: "три", uz: "uch" }, ex: "I have three sisters.", exTr: { ru: "У меня три сестры.", uz: "Mening uchta opa-singlim bor." } },
          { w: "thank", ipa: "/θæŋk/", pos: "verb", def: { en: "say you are happy for help", ru: "Благодарить. Звук /θ/, не «сэнк».", uz: "Rahmat aytmoq. /θ/ tovushi, «senk» emas." }, tr: { ru: "благодарить", uz: "rahmat aytmoq" }, ex: "Thank you, teacher!", exTr: { ru: "Спасибо, учитель!", uz: "Rahmat, ustoz!" } },
          { w: "think", ipa: "/θɪŋk/", pos: "verb", def: { en: "use your head; have an idea", ru: "Думать. Звук /θ/; sink /sɪŋk/ — совсем другое слово.", uz: "O‘ylamoq. /θ/ tovushi; sink /sɪŋk/ — butunlay boshqa so‘z." }, tr: { ru: "думать", uz: "o‘ylamoq" }, ex: "I think you are right.", exTr: { ru: "Я думаю, ты прав.", uz: "Menimcha, sen haqsan." } },
          { w: "thing", ipa: "/θɪŋ/", pos: "noun", def: { en: "an object", ru: "Вещь, предмет. Звук /θ/.", uz: "Narsa, buyum. /θ/ tovushi." }, tr: { ru: "вещь", uz: "narsa" }, ex: "What is this thing?", exTr: { ru: "Что это за вещь?", uz: "Bu qanaqa narsa?" } },
          { w: "Thursday", ipa: "/ˈθɜːz.deɪ/", pos: "noun", def: { en: "the day after Wednesday", ru: "Четверг. Звук /θ/, не путайте с Tuesday — вторник.", uz: "Payshanba. /θ/ tovushi, Tuesday — seshanba bilan adashtirmang." }, tr: { ru: "четверг", uz: "payshanba" }, ex: "We have English on Thursday.", exTr: { ru: "У нас английский в четверг.", uz: "Bizda payshanba kuni ingliz tili bor." } },
          { w: "mouth", ipa: "/maʊθ/", pos: "noun", def: { en: "you eat and speak with it", ru: "Рот. Звук /θ/ в конце; mouse /maʊs/ — мышь.", uz: "Og‘iz. Oxirida /θ/; mouse /maʊs/ — sichqon." }, tr: { ru: "рот", uz: "og‘iz" }, ex: "Close your mouth when you eat.", exTr: { ru: "Закрывай рот, когда ешь.", uz: "Ovqatlanayotganda og‘zingni yop." } },
          { w: "this", ipa: "/ðɪs/", pos: "determiner", def: { en: "the thing near me", ru: "Это, этот (близко). Звонкий /ð/, не «зис».", uz: "Bu (yaqindagi). Jarangli /ð/, «zis» emas." }, tr: { ru: "это, этот", uz: "bu" }, ex: "This is my desk.", exTr: { ru: "Это моя парта.", uz: "Bu mening partam." } },
          { w: "that", ipa: "/ðæt/", pos: "determiner", def: { en: "the thing far from me", ru: "То, тот (далеко). Звонкий /ð/.", uz: "U, ana u (uzoqdagi). Jarangli /ð/." }, tr: { ru: "то, тот", uz: "u, ana u" }, ex: "That is the board.", exTr: { ru: "Вон там доска.", uz: "Ana u doska." } },
          { w: "they", ipa: "/ðeɪ/", pos: "pronoun", def: { en: "more than one person or thing", ru: "Они. Звонкий /ð/; day /deɪ/ — день.", uz: "Ular. Jarangli /ð/; day /deɪ/ — kun." }, tr: { ru: "они", uz: "ular" }, ex: "They are my friends.", exTr: { ru: "Они мои друзья.", uz: "Ular mening do‘stlarim." } },
          { w: "mother", ipa: "/ˈmʌð.ə/", pos: "noun", def: { en: "your mum", ru: "Мама, мать. В середине звонкий /ð/, не d.", uz: "Ona. O‘rtasida jarangli /ð/, d emas." }, tr: { ru: "мама", uz: "ona" }, ex: "My mother is a doctor.", exTr: { ru: "Моя мама врач.", uz: "Onam shifokor." } },
          { w: "brother", ipa: "/ˈbrʌð.ə/", pos: "noun", def: { en: "a boy in your family", ru: "Брат. Звонкий /ð/.", uz: "Aka yoki uka. Jarangli /ð/." }, tr: { ru: "брат", uz: "aka, uka" }, ex: "My brother is three.", exTr: { ru: "Моему брату три года.", uz: "Ukam uch yoshda." } },
          { w: "with", ipa: "/wɪð/", pos: "preposition", def: { en: "together with someone", ru: "С (вместе с кем-то). На конце звонкий /ð/.", uz: "Bilan (kim bilandir birga). Oxirida jarangli /ð/." }, tr: { ru: "с", uz: "bilan" }, ex: "I live with my parents.", exTr: { ru: "Я живу с родителями.", uz: "Men ota-onam bilan yashayman." } },
          { w: "tree", ipa: "/triː/", pos: "noun", def: { en: "a big plant with leaves", ru: "Дерево. Звук t — язык за зубами. Сравните: three — три.", uz: "Daraxt. t tovushi — til tishlar orqasida. Solishtiring: three — uch." }, tr: { ru: "дерево", uz: "daraxt" }, ex: "There is a tree near my house.", exTr: { ru: "Возле моего дома есть дерево.", uz: "Uyim yonida daraxt bor." } },
        ],
      },
      {
        t: "listen", title: "My family photo",
        intro: {
          en: "Dilnoza shows a photo of her family. Listen for the th sounds: /θ/ in three, /ð/ in this.",
          ru: "Дильноза показывает фото своей семьи. Слушайте звуки th: /θ/ в three и /ð/ в this.",
          uz: "Dilnoza oilasining suratini ko‘rsatyapti. th tovushlariga quloq soling: three dagi /θ/ va this dagi /ð/.",
        },
        lines: [
          { who: "Dilnoza", voice: "f", text: "Hello! This is a photo of my family.", tr: { ru: "Привет! Это фото моей семьи.", uz: "Salom! Bu mening oilamning surati." } },
          { who: "Dilnoza", voice: "f", text: "This is my mother, and that is my father.", tr: { ru: "Это моя мама, а это мой папа.", uz: "Bu onam, ana u esa dadam." } },
          { who: "Dilnoza", voice: "f", text: "My father is thirty-three.", tr: { ru: "Моему папе тридцать три года.", uz: "Dadam o‘ttiz uch yoshda." } },
          { who: "Dilnoza", voice: "f", text: "This is my brother, Timur. He is three.", tr: { ru: "Это мой брат Тимур. Ему три года.", uz: "Bu ukam Temur. U uch yoshda." } },
          { who: "Dilnoza", voice: "f", text: "We have three cats, too!", tr: { ru: "А ещё у нас три кошки!", uz: "Bizda uchta mushuk ham bor!" } },
          { who: "Dilnoza", voice: "f", text: "On Thursdays we go to my grandmother's house.", tr: { ru: "По четвергам мы ездим к бабушке.", uz: "Payshanba kunlari buvimnikiga boramiz." } },
          { who: "Dilnoza", voice: "f", text: "Thank you for listening!", tr: { ru: "Спасибо, что послушали!", uz: "Tinglaganingiz uchun rahmat!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I sink so.", right: "I think so.",
            why: { en: "sink is a different word. For think, put your tongue between your teeth: /θɪŋk/.", ru: "sink — другое слово («тонуть»). Для think язык между зубами: /θɪŋk/.", uz: "sink — boshqa so‘z («cho‘kmoq»). think uchun til tishlar orasida: /θɪŋk/." },
          },
          {
            wrong: "I have tree pens.", right: "I have three pens.",
            why: { en: "tree is a plant! The number is three /θriː/.", ru: "tree — это дерево! Число — three /θriː/, язык между зубами.", uz: "tree — bu daraxt! Raqam — three /θriː/, til tishlar orasida." },
          },
          {
            wrong: "Zis is my bag.", right: "This is my bag.",
            why: { en: "Don't say z or d. /ð/ is tongue between teeth with voice.", ru: "Не «зис» и не «дис». /ð/ — язык между зубами плюс голос.", uz: "«zis» ham, «dis» ham emas. /ð/ — til tishlar orasida va ovoz bilan." },
          },
          {
            wrong: "Sank you!", right: "Thank you!",
            why: { en: "Thank starts with /θ/, not s.", ru: "Thank начинается с /θ/, а не с с: язык вперёд, воздух, без голоса.", uz: "Thank s bilan emas, /θ/ bilan boshlanadi: til oldinga, havo, ovozsiz." },
          },
          {
            wrong: "My moder is a teacher.", right: "My mother is a teacher.",
            why: { en: "mother has /ð/ in the middle, not d.", ru: "В mother в середине звонкий /ð/, а не д: не «мадэ», а /ˈmʌð.ə/.", uz: "mother o‘rtasida d emas, jarangli /ð/ bor." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-th-sound-e1", kind: "mc",
          instr: { en: "Choose the word with /θ/ (air, no voice).", ru: "Выберите слово с глухим /θ/ (воздух, без голоса).", uz: "Jarangsiz /θ/ li so‘zni tanlang (havo, ovozsiz)." },
          prompt: "Which word has /θ/?",
          options: ["three", "this", "mother"], answer: 0,
          hint: { en: "Numbers with th have /θ/.", ru: "В числах с th — глухой /θ/.", uz: "th li raqamlarda — jarangsiz /θ/." },
          why: { en: "three /θriː/. this and mother have the voiced /ð/.", ru: "three /θriː/ — глухой. this и mother — со звонким /ð/.", uz: "three /θriː/ — jarangsiz. this va mother — jarangli /ð/ bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-th-sound-e2", kind: "mc",
          instr: { en: "Choose the word with /ð/ (air + voice).", ru: "Выберите слово со звонким /ð/ (воздух + голос).", uz: "Jarangli /ð/ li so‘zni tanlang (havo + ovoz)." },
          prompt: "Which word has /ð/?",
          options: ["thank", "they", "think"], answer: 1,
          hint: { en: "Small words like the, this, they have /ð/.", ru: "Маленькие слова (the, this, they) — со звонким /ð/.", uz: "Kichik so‘zlar (the, this, they) — jarangli /ð/ bilan." },
          why: { en: "they /ðeɪ/ is voiced. thank and think have /θ/.", ru: "they /ðeɪ/ — звонкий. thank и think — с глухим /θ/.", uz: "they /ðeɪ/ — jarangli. thank va think — jarangsiz /θ/ bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-th-sound-e3", kind: "listen",
          instr: { en: "Listen. Which word do you hear?", ru: "Послушайте. Какое слово вы слышите?", uz: "Tinglang. Qaysi so‘zni eshityapsiz?" },
          say: "three", prompt: "Which word?",
          options: ["three", "tree"], answer: 0,
          hint: { en: "Is there air before the r?", ru: "Слышен ли воздух перед r?", uz: "r dan oldin havo eshitiladimi?" },
          why: { en: "three /θriː/ — soft air sound, tongue between teeth.", ru: "three /θriː/ — мягкий звук воздуха, язык между зубами.", uz: "three /θriː/ — yumshoq havo tovushi, til tishlar orasida." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-th-sound-e4", kind: "listen",
          instr: { en: "Listen. Which word do you hear?", ru: "Послушайте. Какое слово вы слышите?", uz: "Tinglang. Qaysi so‘zni eshityapsiz?" },
          say: "tree", prompt: "Which word?",
          options: ["three", "tree"], answer: 1,
          hint: { en: "Is it a short, hard t?", ru: "Слышен короткий твёрдый t?", uz: "Qisqa, qattiq t eshitiladimi?" },
          why: { en: "tree /triː/ — a hard t, tongue behind the teeth.", ru: "tree /triː/ — твёрдый t, язык за зубами.", uz: "tree /triː/ — qattiq t, til tishlar orqasida." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-th-sound-e5", kind: "listen",
          instr: { en: "Listen. Which word do you hear?", ru: "Послушайте. Какое слово вы слышите?", uz: "Tinglang. Qaysi so‘zni eshityapsiz?" },
          say: "sink", prompt: "Which word?",
          options: ["think", "sink"], answer: 1,
          hint: { en: "A sharp s, like a snake: sss.", ru: "Резкий с, как у змеи: ссс.", uz: "Ilonnikidek o‘tkir s: sss." },
          why: { en: "sink /sɪŋk/ — a clear s. think has a soft /θ/.", ru: "sink /sɪŋk/ — чёткий с. В think — мягкий /θ/.", uz: "sink /sɪŋk/ — aniq s. think da — yumshoq /θ/." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-th-sound-e6", kind: "listen",
          instr: { en: "Listen. Which word do you hear?", ru: "Послушайте. Какое слово вы слышите?", uz: "Tinglang. Qaysi so‘zni eshityapsiz?" },
          say: "mouth", prompt: "Which word?",
          options: ["mouth", "mouse"], answer: 0,
          hint: { en: "Listen to the end of the word.", ru: "Слушайте конец слова.", uz: "So‘zning oxiriga quloq soling." },
          why: { en: "mouth /maʊθ/ ends in a soft /θ/. mouse ends in s.", ru: "mouth /maʊθ/ заканчивается мягким /θ/, mouse — звуком s.", uz: "mouth /maʊθ/ yumshoq /θ/ bilan, mouse esa s bilan tugaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-th-sound-e7", kind: "match",
          instr: { en: "Match the word with its meaning. Be careful with the pairs!", ru: "Соедините слово с переводом. Осторожно с парами!", uz: "So‘zni tarjimasi bilan moslang. Juftliklarga ehtiyot bo‘ling!" },
          pairs: [
            { en: "think", m: { en: "use your head", ru: "думать", uz: "o‘ylamoq" } },
            { en: "sink", m: { en: "go down under water", ru: "тонуть", uz: "cho‘kmoq" } },
            { en: "three", m: { en: "the number 3", ru: "три", uz: "uch" } },
            { en: "tree", m: { en: "a big plant", ru: "дерево", uz: "daraxt" } },
            { en: "mouth", m: { en: "you eat with it", ru: "рот", uz: "og‘iz" } },
            { en: "mouse", m: { en: "a small animal", ru: "мышь", uz: "sichqon" } },
          ],
          hint: { en: "th words: think, three, mouth.", ru: "Слова с th: think, three, mouth.", uz: "th li so‘zlar: think, three, mouth." },
          why: { en: "One sound changes the meaning: think/sink, three/tree, mouth/mouse.", ru: "Один звук меняет смысл: think/sink (думать/тонуть), three/tree (три/дерево), mouth/mouse (рот/мышь).", uz: "Bitta tovush ma’noni o‘zgartiradi: think/sink (o‘ylamoq/cho‘kmoq), three/tree (uch/daraxt), mouth/mouse (og‘iz/sichqon)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-th-sound-e8", kind: "multi",
          instr: { en: "Choose all the words with the voiced /ð/.", ru: "Выберите все слова со звонким /ð/.", uz: "Jarangli /ð/ li barcha so‘zlarni tanlang." },
          prompt: "Which words have /ð/ (air + voice)?",
          options: ["this", "three", "mother", "thank", "they"], answer: [0, 2, 4],
          hint: { en: "Touch your throat. Does it move?", ru: "Приложите руку к горлу. Вибрирует?", uz: "Qo‘lingizni tomog‘ingizga qo‘ying. Titrayaptimi?" },
          why: { en: "this, mother, they — /ð/. three, thank — /θ/.", ru: "this, mother, they — звонкий /ð/. three, thank — глухой /θ/.", uz: "this, mother, they — jarangli /ð/. three, thank — jarangsiz /θ/." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-th-sound-e9", kind: "fill",
          instr: { en: "Write the missing th word.", ru: "Впишите пропущенное слово с th.", uz: "Tushirib qoldirilgan th li so‘zni yozing." },
          prompt: "___ you very much!", answer: ["Thank"],
          tr: { ru: "Большое спасибо!", uz: "Katta rahmat!" },
          hint: { en: "What do you say when someone helps you?", ru: "спасибо", uz: "rahmat" },
          why: { en: "Thank you — starts with /θ/.", ru: "Thank you — начинается с глухого /θ/.", uz: "Thank you — jarangsiz /θ/ bilan boshlanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-th-sound-e10", kind: "fill",
          instr: { en: "Write the missing number.", ru: "Впишите пропущенное число словом.", uz: "Tushirib qoldirilgan raqamni so‘z bilan yozing." },
          prompt: "One, two, ___, four, five.", answer: ["three"],
          tr: { ru: "Один, два, три, четыре, пять.", uz: "Bir, ikki, uch, to‘rt, besh." },
          hint: { en: "The number 3.", ru: "Число 3.", uz: "3 raqami." },
          why: { en: "three /θriː/ — not tree!", ru: "three /θriː/ — не tree (дерево)!", uz: "three /θriː/ — tree (daraxt) emas!" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-th-sound-e11", kind: "listen", instr: LISTEN,
          say: "My father is thirty-three.",
          prompt: "How old is Dilnoza's father?",
          options: ["23", "33", "30"], answer: 1,
          hint: { en: "thirty = 30, three = 3.", ru: "thirty = 30, three = 3.", uz: "thirty = 30, three = 3." },
          why: { en: "thirty-three = 33. Both words start with /θ/.", ru: "thirty-three = 33. Оба слова начинаются с /θ/.", uz: "thirty-three = 33. Ikkala so‘z ham /θ/ bilan boshlanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-th-sound-e12", kind: "listen", instr: LISTEN,
          say: "This is my brother, Timur. He is three.",
          prompt: "How old is Timur?",
          options: ["3", "13", "30"], answer: 0,
          hint: { en: "Listen to the last word.", ru: "Слушайте последнее слово.", uz: "Oxirgi so‘zga quloq soling." },
          why: { en: "He is three = 3.", ru: "He is three — ему три года.", uz: "He is three — u uch yoshda." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-th-sound-e13", kind: "listen", instr: LISTEN,
          say: "I think it's Thursday.",
          prompt: "Which day is it?",
          options: ["Tuesday", "Thursday"], answer: 1,
          hint: { en: "Is there a soft th at the start?", ru: "В начале мягкий th?", uz: "Boshida yumshoq th bormi?" },
          why: { en: "Thursday /ˈθɜːz.deɪ/ starts with /θ/. Tuesday starts with t.", ru: "Thursday /ˈθɜːz.deɪ/ (четверг) начинается с /θ/, Tuesday (вторник) — с t.", uz: "Thursday /ˈθɜːz.deɪ/ (payshanba) /θ/ bilan, Tuesday (seshanba) esa t bilan boshlanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-th-sound-e14", kind: "listen", instr: LISTEN,
          say: "There are three trees in the garden.",
          prompt: "How many trees are there?",
          options: ["two", "three", "thirteen"], answer: 1,
          hint: { en: "three trees: first /θ/, then t.", ru: "three trees: сначала /θ/, потом t.", uz: "three trees: avval /θ/, keyin t." },
          why: { en: "three trees = 3 trees.", ru: "three trees — три дерева.", uz: "three trees — uchta daraxt." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-th-sound-e15", kind: "fix", instr: FIX,
          sentence: "I sink it is a good idea.", at: 1, answer: ["think"],
          hint: { en: "use your head", ru: "думать", uz: "o‘ylamoq" },
          why: { en: "I think it is a good idea. — think /θɪŋk/, not sink.", ru: "I think it is a good idea. — think /θɪŋk/ (думать), а не sink (тонуть).", uz: "I think it is a good idea. — think /θɪŋk/ (o‘ylamoq), sink (cho‘kmoq) emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-th-sound-e16", kind: "fix", instr: FIX,
          sentence: "Zis is my mother.", at: 0, answer: ["This"],
          hint: { en: "the thing near me", ru: "это", uz: "bu" },
          why: { en: "This is my mother. — this /ðɪs/ with th.", ru: "This is my mother. — this /ðɪs/ пишется с th.", uz: "This is my mother. — this /ðɪs/ th bilan yoziladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-th-sound-e17", kind: "order", instr: ORDER,
          words: ["Thank", "you", "for", "the", "three", "books"],
          tr: { ru: "Спасибо за три книги.", uz: "Uchta kitob uchun rahmat." },
          hint: { en: "Thank you for + thing.", ru: "Thank you for + вещь.", uz: "Thank you for + narsa." },
          why: { en: "Thank you for the three books. Then say it aloud: three th sounds!", ru: "Thank you for the three books. Теперь скажите вслух: здесь три звука th!", uz: "Thank you for the three books. Endi ovoz chiqarib ayting: bu yerda uchta th tovushi bor!" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-th-sound-e18", kind: "dict", instr: DICT,
          say: "This is my brother.", answer: ["This is my brother."],
          hint: { en: "Four words. Two /ð/ sounds.", ru: "Четыре слова. Два звука /ð/.", uz: "To‘rt so‘z. Ikkita /ð/ tovushi." },
          why: { en: "This is my brother. — this and brother have /ð/.", ru: "This is my brother. — в this и brother звонкий /ð/.", uz: "This is my brother. — this va brother da jarangli /ð/." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-th-sound-e19", kind: "dict", instr: DICT,
          say: "I think they are at home.", answer: ["I think they are at home.", "I think they're at home."],
          hint: { en: "Six words. think /θ/, they /ð/.", ru: "Шесть слов. think — /θ/, they — /ð/.", uz: "Olti so‘z. think — /θ/, they — /ð/." },
          why: { en: "I think they are at home. — /θ/ in think, /ð/ in they.", ru: "I think they are at home. — /θ/ в think, /ð/ в they.", uz: "I think they are at home. — think da /θ/, they da /ð/." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat slowly. Look in a mirror: your tongue must be between your teeth on every th.",
          ru: "Послушайте и повторите медленно. Посмотрите в зеркало: на каждом th язык должен быть между зубами.",
          uz: "Tinglang va sekin takrorlang. Ko‘zguga qarang: har bir th da til tishlaringiz orasida bo‘lishi kerak.",
        },
        lines: [
          { voice: "f", text: "three, thank, think, Thursday", tr: { ru: "три, благодарить, думать, четверг", uz: "uch, rahmat aytmoq, o‘ylamoq, payshanba" } },
          { voice: "m", text: "this, that, they, mother", tr: { ru: "это, то, они, мама", uz: "bu, u, ular, ona" } },
          { voice: "f2", text: "Thank you for the three books.", tr: { ru: "Спасибо за три книги.", uz: "Uchta kitob uchun rahmat." } },
          { voice: "m2", text: "This is my mother and that is my father.", tr: { ru: "Это моя мама, а это мой папа.", uz: "Bu onam, ana u esa dadam." } },
          { voice: "f", text: "I think they are thirty-three.", tr: { ru: "Думаю, им тридцать три.", uz: "Menimcha, ular o‘ttiz uch yoshda." } },
        ],
      },
      {
        t: "write", min: 10,
        prompt: {
          en: "Write 3–4 sentences about your family or class with at least five th words (this, that, they, three, thank, mother…). Then read them aloud.",
          ru: "Напишите 3–4 предложения о семье или классе, в которых не меньше пяти слов с th (this, that, they, three, thank, mother…). Затем прочитайте их вслух.",
          uz: "Oilangiz yoki sinfingiz haqida kamida beshta th li so‘z (this, that, they, three, thank, mother…) ishlatib, 3–4 ta gap yozing. Keyin ularni ovoz chiqarib o‘qing.",
        },
        tips: [
          { en: "Underline every th and say it with your tongue out.", ru: "Подчеркните каждое th и произнесите его с языком между зубами.", uz: "Har bir th ning tagiga chizing va uni til tishlar orasida bo‘lgan holda ayting." },
          { en: "/ð/ in small words: this, that, they, the.", ru: "/ð/ — в маленьких словах: this, that, they, the.", uz: "/ð/ — kichik so‘zlarda: this, that, they, the." },
        ],
        model: "This is my brother. He is three. That is my mother. I think they are at home. Thank you!",
        modelTr: {
          ru: "Это мой брат. Ему три года. Это моя мама. Думаю, они дома. Спасибо!",
          uz: "Bu ukam. U uch yoshda. Ana u onam. Menimcha, ular uyda. Rahmat!",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-th-sound-q1", kind: "listen",
        instr: { en: "Listen. Which word do you hear?", ru: "Послушайте. Какое слово вы слышите?", uz: "Tinglang. Qaysi so‘zni eshityapsiz?" },
        say: "mouse", prompt: "Which word?",
        options: ["mouth", "mouse"], answer: 1,
        hint: { en: "Listen to the end: s or th?", ru: "Слушайте конец: s или th?", uz: "Oxiriga quloq soling: s mi yoki th mi?" },
        why: { en: "mouse /maʊs/ ends in s. mouth ends in /θ/.", ru: "mouse /maʊs/ (мышь) кончается на s, mouth (рот) — на /θ/.", uz: "mouse /maʊs/ (sichqon) s bilan, mouth (og‘iz) /θ/ bilan tugaydi." },
      },
      {
        id: "prea1-th-sound-q2", kind: "mc", instr: CHOOSE,
        prompt: "Which word starts with /θ/, like three?",
        options: ["thank", "that", "they"], answer: 0,
        hint: { en: "No voice, only air.", ru: "Без голоса, только воздух.", uz: "Ovozsiz, faqat havo." },
        why: { en: "thank /θæŋk/. that and they start with the voiced /ð/.", ru: "thank /θæŋk/ — глухой. that и they — со звонким /ð/.", uz: "thank /θæŋk/ — jarangsiz. that va they — jarangli /ð/ bilan." },
      },
      {
        id: "prea1-th-sound-q3", kind: "dict", instr: DICT,
        say: "I think so.", answer: ["I think so."],
        hint: { en: "Three words.", ru: "Три слова.", uz: "Uch so‘z." },
        why: { en: "I think so. — think with /θ/.", ru: "I think so. — Думаю, да. think — с /θ/.", uz: "I think so. — Menimcha, ha. think — /θ/ bilan." },
      },
      {
        id: "prea1-th-sound-q4", kind: "fix", instr: FIX,
        sentence: "My moder is a teacher.", at: 1, answer: ["mother"],
        hint: { en: "your mum", ru: "мама", uz: "ona" },
        why: { en: "mother /ˈmʌð.ə/ — th, not d.", ru: "mother /ˈmʌð.ə/ — пишется с th, звучит /ð/, не д.", uz: "mother /ˈmʌð.ə/ — th bilan yoziladi, d emas, /ð/ deb aytiladi." },
      },
      {
        id: "prea1-th-sound-q5", kind: "listen", instr: LISTEN,
        say: "They are my brothers.",
        prompt: "Which word do you hear first?",
        options: ["They", "Day", "Say"], answer: 0,
        hint: { en: "Tongue between teeth + voice.", ru: "Язык между зубами + голос.", uz: "Til tishlar orasida + ovoz." },
        why: { en: "They /ðeɪ/ — voiced th. Not day or say.", ru: "They /ðeɪ/ — звонкий th, а не day или say.", uz: "They /ðeɪ/ — jarangli th, day yoki say emas." },
      },
    ],
  },
  {
    id: "prea1-stress-q", level: "prea1", unit: "prea1-u7", title: "Word stress and question voice",
    mins: 15, skills: ["pronunciation", "listening", "speaking"],
    goal: {
      en: "You will be able to put the stress on the right syllable in common words (TEAcher, APple, STUdent) and make your voice go up in yes/no questions and down in wh-questions.",
      ru: "Вы научитесь ставить ударение на правильный слог в частых словах (TEAcher, APple, STUdent) и поднимать голос в вопросах «да/нет» и опускать его в вопросах с what, where, how.",
      uz: "Siz ko‘p ishlatiladigan so‘zlarda urg‘uni to‘g‘ri bo‘g‘inga qo‘yishni (TEAcher, APple, STUdent) hamda «ha/yo‘q» savollarida ovozni ko‘tarishni, what, where, how li savollarda esa pasaytirishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Word stress: one strong syllable", ru: "Ударение: один сильный слог", uz: "Urg‘u: bitta kuchli bo‘g‘in" },
        body: {
          en: "Words with two or more syllables have one strong syllable: it is louder, longer and higher. TEA-cher, AP-ple, PEN-cil. Many short English nouns have the stress on the FIRST syllable. Be careful with international words: in English they often have a different stress from Russian or Uzbek.",
          ru: "В словах из двух и более слогов один слог сильный (ударный): он громче, длиннее и выше. TEA-cher, AP-ple, PEN-cil. У многих коротких английских существительных ударение на ПЕРВОМ слоге. Осторожно с интернациональными словами: в английском ударение в них часто не такое, как в русском. Студент — STU-dent, интернет — IN-ter-net, шоколад — CHOC-late, телевизор — TE-le-vi-sion.",
          uz: "Ikki va undan ko‘p bo‘g‘inli so‘zlarda bitta bo‘g‘in kuchli (urg‘uli) bo‘ladi: u balandroq, cho‘ziqroq va yuqoriroq eshitiladi. TEA-cher, AP-ple, PEN-cil. Ko‘plab qisqa inglizcha otlarda urg‘u BIRINCHI bo‘g‘inga tushadi. O‘zbek tilida urg‘u odatda oxirgi bo‘g‘inda bo‘ladi, shuning uchun «teaCHER», «stuDENT» deb aytib yuborish oson. Xalqaro so‘zlarga ehtiyot bo‘ling: student — STU-dent, internet — IN-ter-net, shokolad — CHOC-late.",
        },
        rules: [
          { en: "Stressed syllable = louder, longer, higher.", ru: "Ударный слог = громче, длиннее, выше.", uz: "Urg‘uli bo‘g‘in = balandroq, cho‘ziqroq, yuqoriroq." },
          { en: "First syllable: TEA-cher, AP-ple, STU-dent, DOC-tor, WA-ter, IN-ter-net.", ru: "Первый слог: TEA-cher, AP-ple, STU-dent, DOC-tor, WA-ter, IN-ter-net.", uz: "Birinchi bo‘g‘in: TEA-cher, AP-ple, STU-dent, DOC-tor, WA-ter, IN-ter-net." },
          { en: "Second syllable: ho-TEL, ba-NA-na, com-PU-ter, to-DAY.", ru: "Второй слог: ho-TEL, ba-NA-na, com-PU-ter, to-DAY.", uz: "Ikkinchi bo‘g‘in: ho-TEL, ba-NA-na, com-PU-ter, to-DAY." },
          { en: "In a dictionary, the mark ˈ comes before the stressed syllable: /ˈtiː.tʃə/.", ru: "В словаре знак ˈ стоит перед ударным слогом: /ˈtiː.tʃə/.", uz: "Lug‘atda ˈ belgisi urg‘uli bo‘g‘indan oldin turadi: /ˈtiː.tʃə/." },
        ],
        pattern: "TEA-cher · AP-ple · STU-dent · ho-TEL",
      },
      {
        t: "explain",
        head: { en: "Question voice: up ↗ or down ↘", ru: "Голос в вопросе: вверх ↗ или вниз ↘", uz: "Savoldagi ovoz: yuqoriga ↗ yoki pastga ↘" },
        body: {
          en: "In a yes/no question, the voice goes UP at the end: Are you a student? ↗ Can you swim? ↗ In a question with What, Where, Who, How, the voice goes DOWN at the end: What's your name? ↘ Where do you live? ↘ Normal sentences also go down.",
          ru: "В вопросе, на который отвечают «да» или «нет», голос в конце идёт ВВЕРХ: Are you a student? ↗ Can you swim? ↗ В вопросе с What, Where, Who, How голос в конце идёт ВНИЗ: What's your name? ↘ Where do you live? ↘ Обычное утвердительное предложение тоже заканчивается вниз. Внимание: в русском можно задать вопрос одной интонацией («Ты студент?»), а в английском нужен ещё и порядок слов: Are you a student?",
          uz: "«Ha» yoki «yo‘q» deb javob beriladigan savolda ovoz oxirida YUQORIGA ko‘tariladi: Are you a student? ↗ Can you swim? ↗ What, Where, Who, How li savollarda ovoz oxirida PASTGA tushadi: What's your name? ↘ Where do you live? ↘ Oddiy darak gap ham pastga tushadi. Diqqat: o‘zbek tilida savolni -mi qo‘shimchasi ko‘rsatadi (Talabamisan?), ingliz tilida esa buni so‘z tartibi va ovoz ohangi bajaradi: Are you a student? ↗",
        },
        rules: [
          { en: "Yes/no question ↗: Is this your pen? ↗", ru: "Вопрос «да/нет» ↗: Is this your pen? ↗", uz: "«Ha/yo‘q» savoli ↗: Is this your pen? ↗" },
          { en: "Wh-question ↘: Where are you from? ↘ How old are you? ↘", ru: "Вопрос с what/where/how ↘: Where are you from? ↘ How old are you? ↘", uz: "what/where/how li savol ↘: Where are you from? ↘ How old are you? ↘" },
          { en: "Statement ↘: I'm from Tashkent. ↘", ru: "Утверждение ↘: I'm from Tashkent. ↘", uz: "Darak gap ↘: I'm from Tashkent. ↘" },
        ],
        pattern: "Yes/no ↗ · What / Where / Who / How ↘",
      },
      {
        t: "examples",
        items: [
          {
            en: "My teacher is from London.", hl: "teacher", tr: { ru: "Мой учитель из Лондона.", uz: "Mening o‘qituvchim Londondan." },
            note: { en: "TEA-cher: the first syllable is strong.", ru: "TEA-cher: ударный первый слог.", uz: "TEA-cher: birinchi bo‘g‘in urg‘uli." },
          },
          { en: "I want an apple.", hl: "apple", tr: { ru: "Я хочу яблоко.", uz: "Men olma xohlayman." } },
          {
            en: "I am a student.", hl: "student", tr: { ru: "Я студент.", uz: "Men talabaman." },
            note: { en: "STU-dent, not stu-DENT.", ru: "STU-dent, а не «стуДЕНТ».", uz: "STU-dent, «stuDENT» emas." },
          },
          { en: "I like chocolate.", hl: "chocolate", tr: { ru: "Я люблю шоколад.", uz: "Men shokoladni yaxshi ko‘raman." } },
          { en: "The internet is slow today.", hl: "internet", tr: { ru: "Сегодня интернет медленный.", uz: "Bugun internet sekin." } },
          { en: "Our hotel is near the sea.", hl: "hotel", tr: { ru: "Наш отель рядом с морем.", uz: "Mehmonxonamiz dengiz yonida." } },
          {
            en: "Are you a student?", hl: "Are you", tr: { ru: "Ты студент? ↗", uz: "Sen talabamisan? ↗" },
            note: { en: "Yes/no question: voice up ↗ at the end.", ru: "Вопрос «да/нет»: голос в конце вверх ↗.", uz: "«Ha/yo‘q» savoli: oxirida ovoz yuqoriga ↗." },
          },
          { en: "Can you swim?", hl: "Can you swim?", tr: { ru: "Ты умеешь плавать? ↗", uz: "Suza olasanmi? ↗" } },
          { en: "Is this your pen?", hl: "Is this", tr: { ru: "Это твоя ручка? ↗", uz: "Bu sening ruchkangmi? ↗" } },
          {
            en: "What's your name?", hl: "What's", tr: { ru: "Как тебя зовут? ↘", uz: "Isming nima? ↘" },
            note: { en: "Wh-question: voice down ↘ at the end.", ru: "Вопрос с what: голос в конце вниз ↘.", uz: "what li savol: oxirida ovoz pastga ↘." },
          },
          { en: "Where do you live?", hl: "Where", tr: { ru: "Где ты живёшь? ↘", uz: "Qayerda yashaysan? ↘" } },
          { en: "How old are you?", hl: "How old", tr: { ru: "Сколько тебе лет? ↘", uz: "Necha yoshdasan? ↘" } },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "teacher", ipa: "/ˈtiː.tʃə/", pos: "noun", def: { en: "a person who teaches; stress: TEA-cher", ru: "Учитель. Ударение на первый слог: TEA-cher.", uz: "O‘qituvchi. Urg‘u birinchi bo‘g‘inda: TEA-cher." }, tr: { ru: "учитель", uz: "o‘qituvchi" }, ex: "Our teacher is very kind.", exTr: { ru: "Наш учитель очень добрый.", uz: "O‘qituvchimiz juda mehribon." } },
          { w: "apple", ipa: "/ˈæp.əl/", pos: "noun", def: { en: "a round fruit; stress: AP-ple", ru: "Яблоко. Ударение: AP-ple.", uz: "Olma. Urg‘u: AP-ple." }, tr: { ru: "яблоко", uz: "olma" }, ex: "This apple is green.", exTr: { ru: "Это яблоко зелёное.", uz: "Bu olma yashil." } },
          { w: "student", ipa: "/ˈstjuː.dənt/", pos: "noun", def: { en: "a person who studies; stress: STU-dent", ru: "Студент, ученик. Ударение на ПЕРВЫЙ слог: STU-dent (не как в русском «студЕнт»).", uz: "Talaba, o‘quvchi. Urg‘u BIRINCHI bo‘g‘inda: STU-dent (o‘zbekchadagi «studEnt» kabi emas)." }, tr: { ru: "студент", uz: "talaba" }, ex: "She is a student in Samarkand.", exTr: { ru: "Она студентка в Самарканде.", uz: "U Samarqandda talaba." } },
          { w: "doctor", ipa: "/ˈdɒk.tə/", pos: "noun", def: { en: "a person who helps sick people; stress: DOC-tor", ru: "Врач. Ударение: DOC-tor.", uz: "Shifokor. Urg‘u: DOC-tor." }, tr: { ru: "врач", uz: "shifokor" }, ex: "My aunt is a doctor.", exTr: { ru: "Моя тётя врач.", uz: "Xolam shifokor." } },
          { w: "water", ipa: "/ˈwɔː.tə/", pos: "noun", def: { en: "you drink it; stress: WA-ter", ru: "Вода. Ударение: WA-ter.", uz: "Suv. Urg‘u: WA-ter." }, tr: { ru: "вода", uz: "suv" }, ex: "Can I have some water?", exTr: { ru: "Можно мне воды?", uz: "Menga suv bera olasizmi?" } },
          { w: "chocolate", ipa: "/ˈtʃɒk.lət/", pos: "noun", def: { en: "a sweet brown food; stress: CHOC-late (two syllables)", ru: "Шоколад. Ударение на ПЕРВЫЙ слог, всего два слога: CHOC-late (не «шоколАд»).", uz: "Shokolad. Urg‘u BIRINCHI bo‘g‘inda, faqat ikki bo‘g‘in: CHOC-late («shokolAd» emas)." }, tr: { ru: "шоколад", uz: "shokolad" }, ex: "Children love chocolate.", exTr: { ru: "Дети любят шоколад.", uz: "Bolalar shokoladni yaxshi ko‘radi." } },
          { w: "internet", ipa: "/ˈɪn.tə.net/", pos: "noun", def: { en: "the world computer network; stress: IN-ter-net", ru: "Интернет. Ударение на ПЕРВЫЙ слог: IN-ter-net (не «интернЕт»).", uz: "Internet. Urg‘u BIRINCHI bo‘g‘inda: IN-ter-net («internEt» emas)." }, tr: { ru: "интернет", uz: "internet" }, ex: "I read the news on the internet.", exTr: { ru: "Я читаю новости в интернете.", uz: "Men yangiliklarni internetda o‘qiyman." } },
          { w: "television", ipa: "/ˈtel.ɪ.vɪʒ.ən/", pos: "noun", def: { en: "you watch films on it; stress: TE-le-vi-sion", ru: "Телевизор, телевидение. Ударение на первый слог: TE-le-vi-sion. Коротко — TV.", uz: "Televizor. Urg‘u birinchi bo‘g‘inda: TE-le-vi-sion. Qisqasi — TV." }, tr: { ru: "телевизор", uz: "televizor" }, ex: "We watch television in the evening.", exTr: { ru: "Вечером мы смотрим телевизор.", uz: "Kechqurun televizor ko‘ramiz." } },
          { w: "banana", ipa: "/bəˈnɑː.nə/", pos: "noun", def: { en: "a long yellow fruit; stress: ba-NA-na", ru: "Банан. Ударение на второй слог: ba-NA-na.", uz: "Banan. Urg‘u ikkinchi bo‘g‘inda: ba-NA-na." }, tr: { ru: "банан", uz: "banan" }, ex: "I eat a banana every day.", exTr: { ru: "Я ем банан каждый день.", uz: "Men har kuni banan yeyman." } },
          { w: "computer", ipa: "/kəmˈpjuː.tə/", pos: "noun", def: { en: "a machine for work and games; stress: com-PU-ter", ru: "Компьютер. Ударение на второй слог: com-PU-ter.", uz: "Kompyuter. Urg‘u ikkinchi bo‘g‘inda: com-PU-ter." }, tr: { ru: "компьютер", uz: "kompyuter" }, ex: "My computer is new.", exTr: { ru: "Мой компьютер новый.", uz: "Kompyuterim yangi." } },
          { w: "hotel", ipa: "/həʊˈtel/", pos: "noun", def: { en: "a place where you sleep on holiday; stress: ho-TEL", ru: "Гостиница, отель. Ударение на второй слог: ho-TEL.", uz: "Mehmonxona. Urg‘u ikkinchi bo‘g‘inda: ho-TEL." }, tr: { ru: "гостиница", uz: "mehmonxona" }, ex: "The hotel is in the city centre.", exTr: { ru: "Гостиница в центре города.", uz: "Mehmonxona shahar markazida." } },
          { w: "question", ipa: "/ˈkwes.tʃən/", pos: "noun", def: { en: "what you ask; stress: QUES-tion", ru: "Вопрос. Ударение: QUES-tion.", uz: "Savol. Urg‘u: QUES-tion." }, tr: { ru: "вопрос", uz: "savol" }, ex: "Can I ask a question?", exTr: { ru: "Можно задать вопрос?", uz: "Savol bersam bo‘ladimi?" } },
        ],
      },
      {
        t: "listen", title: "A new student",
        intro: {
          en: "Aziz is a new student. Listen to the teacher's questions. Does her voice go up ↗ or down ↘ at the end?",
          ru: "Азиз — новый ученик. Послушайте вопросы учителя. Голос в конце идёт вверх ↗ или вниз ↘?",
          uz: "Aziz — yangi o‘quvchi. O‘qituvchining savollarini tinglang. Oxirida ovoz yuqoriga ↗ ketadimi yoki pastga ↘?",
        },
        lines: [
          { who: "Teacher", voice: "f", text: "Hello! What's your name?", tr: { ru: "Привет! Как тебя зовут? ↘", uz: "Salom! Isming nima? ↘" } },
          { who: "Aziz", voice: "m", text: "My name is Aziz.", tr: { ru: "Меня зовут Азиз. ↘", uz: "Mening ismim Aziz. ↘" } },
          { who: "Teacher", voice: "f", text: "Are you a new student?", tr: { ru: "Ты новый ученик? ↗", uz: "Sen yangi o‘quvchimisan? ↗" } },
          { who: "Aziz", voice: "m", text: "Yes, I am.", tr: { ru: "Да. ↘", uz: "Ha. ↘" } },
          { who: "Teacher", voice: "f", text: "Where are you from?", tr: { ru: "Откуда ты? ↘", uz: "Qayerliksan? ↘" } },
          { who: "Aziz", voice: "m", text: "I'm from Samarkand.", tr: { ru: "Я из Самарканда. ↘", uz: "Men Samarqanddanman. ↘" } },
          { who: "Teacher", voice: "f", text: "Can you speak English?", tr: { ru: "Ты говоришь по-английски? ↗", uz: "Inglizcha gapira olasanmi? ↗" } },
          { who: "Aziz", voice: "m", text: "Yes, a little.", tr: { ru: "Да, немного. ↘", uz: "Ha, ozgina. ↘" } },
          { who: "Teacher", voice: "f", text: "Great! Is this your bag?", tr: { ru: "Отлично! Это твоя сумка? ↗", uz: "Zo‘r! Bu sening sumkangmi? ↗" } },
          { who: "Aziz", voice: "m", text: "Yes, it is. Thank you!", tr: { ru: "Да, моя. Спасибо! ↘", uz: "Ha, meniki. Rahmat! ↘" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I am a stu-DENT.", right: "I am a STU-dent.",
            why: { en: "student has the stress on the first syllable.", ru: "В student ударение на первом слоге — не как в русском «студЕнт».", uz: "student da urg‘u birinchi bo‘g‘inda — o‘zbekchadagi «studEnt» kabi emas." },
          },
          {
            wrong: "tea-CHER", right: "TEA-cher",
            why: { en: "Many two-syllable nouns have stress on the first syllable.", ru: "У многих двусложных существительных ударение на первом слоге.", uz: "O‘zbek tilida urg‘u ko‘pincha oxirgi bo‘g‘inga tushadi, ingliz tilida esa ko‘p ikki bo‘g‘inli otlarda — birinchisiga." },
          },
          {
            wrong: "in-ter-NET, cho-co-LATE", right: "IN-ter-net, CHOC-late",
            why: { en: "International words often have a different stress in English.", ru: "У интернациональных слов в английском часто другое ударение: IN-ter-net, CHOC-late.", uz: "Xalqaro so‘zlarda ingliz tilida urg‘u ko‘pincha boshqacha: IN-ter-net, CHOC-late." },
          },
          {
            wrong: "You are a student? ↗", right: "Are you a student? ↗",
            why: { en: "In English, a question needs question word order, not only a rising voice.", ru: "В русском «Ты студент?» — вопрос только интонацией. В английском нужен ещё порядок слов: Are you…?", uz: "O‘zbekchada -mi qo‘shimchasi savol yasaydi. Inglizchada esa so‘z tartibi kerak: Are you…?" },
          },
          {
            wrong: "Where do you live? ↗", right: "Where do you live? ↘",
            why: { en: "Questions with where, what, how go down at the end.", ru: "Вопросы с where, what, how в конце идут вниз ↘.", uz: "where, what, how li savollar oxirida pastga tushadi ↘." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-stress-q-e1", kind: "mc",
          instr: { en: "Where is the stress?", ru: "Где ударение?", uz: "Urg‘u qayerda?" },
          prompt: "teacher",
          options: ["TEA-cher (1st syllable)", "tea-CHER (2nd syllable)"], answer: 0,
          hint: { en: "Many two-syllable nouns: first syllable.", ru: "Много двусложных существительных — первый слог.", uz: "Ko‘p ikki bo‘g‘inli otlar — birinchi bo‘g‘in." },
          why: { en: "TEA-cher /ˈtiː.tʃə/.", ru: "TEA-cher /ˈtiː.tʃə/ — знак ˈ перед первым слогом.", uz: "TEA-cher /ˈtiː.tʃə/ — ˈ belgisi birinchi bo‘g‘indan oldin." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-stress-q-e2", kind: "mc",
          instr: { en: "Where is the stress?", ru: "Где ударение?", uz: "Urg‘u qayerda?" },
          prompt: "student",
          options: ["STU-dent (1st syllable)", "stu-DENT (2nd syllable)"], answer: 0,
          wrong: { 1: { en: "That is the Russian/Uzbek stress. English is different.", ru: "Это русское ударение. В английском — по-другому.", uz: "Bu o‘zbekcha urg‘u. Inglizchada boshqacha." } },
          hint: { en: "Not like in Russian or Uzbek.", ru: "Не как в русском.", uz: "O‘zbekchadagidek emas." },
          why: { en: "STU-dent /ˈstjuː.dənt/.", ru: "STU-dent /ˈstjuː.dənt/ — ударение на первом слоге.", uz: "STU-dent /ˈstjuː.dənt/ — urg‘u birinchi bo‘g‘inda." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-stress-q-e3", kind: "mc",
          instr: { en: "Where is the stress?", ru: "Где ударение?", uz: "Urg‘u qayerda?" },
          prompt: "banana",
          options: ["BA-na-na (1st syllable)", "ba-NA-na (2nd syllable)", "ba-na-NA (3rd syllable)"], answer: 1,
          hint: { en: "The middle syllable is long: /bəˈnɑː.nə/.", ru: "Средний слог долгий: /bəˈnɑː.nə/.", uz: "O‘rta bo‘g‘in cho‘ziq: /bəˈnɑː.nə/." },
          why: { en: "ba-NA-na — the stress is in the middle.", ru: "ba-NA-na — ударение на среднем слоге (в русском «банАн» — на последнем).", uz: "ba-NA-na — urg‘u o‘rtada." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-stress-q-e4", kind: "match",
          instr: { en: "Match the word with its stress pattern (● = strong, ○ = weak).", ru: "Соедините слово со схемой ударения (● — ударный слог, ○ — безударный).", uz: "So‘zni urg‘u sxemasi bilan moslang (● — urg‘uli bo‘g‘in, ○ — urg‘usiz)." },
          pairs: [
            { en: "teacher", m: { en: "●○", ru: "●○ — ударный первый из двух", uz: "●○ — ikkitadan birinchisi urg‘uli" } },
            { en: "hotel", m: { en: "○●", ru: "○● — ударный второй из двух", uz: "○● — ikkitadan ikkinchisi urg‘uli" } },
            { en: "internet", m: { en: "●○○", ru: "●○○ — ударный первый из трёх", uz: "●○○ — uchtadan birinchisi urg‘uli" } },
            { en: "computer", m: { en: "○●○", ru: "○●○ — ударный средний из трёх", uz: "○●○ — uchtadan o‘rtadagisi urg‘uli" } },
          ],
          hint: { en: "Count the syllables first.", ru: "Сначала посчитайте слоги.", uz: "Avval bo‘g‘inlarni sanang." },
          why: { en: "TEA-cher ●○, ho-TEL ○●, IN-ter-net ●○○, com-PU-ter ○●○.", ru: "TEA-cher ●○, ho-TEL ○●, IN-ter-net ●○○, com-PU-ter ○●○.", uz: "TEA-cher ●○, ho-TEL ○●, IN-ter-net ●○○, com-PU-ter ○●○." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-stress-q-e5", kind: "multi",
          instr: { en: "Choose all the words with stress on the FIRST syllable.", ru: "Выберите все слова с ударением на ПЕРВОМ слоге.", uz: "Urg‘usi BIRINCHI bo‘g‘inda bo‘lgan barcha so‘zlarni tanlang." },
          prompt: "Stress on the first syllable:",
          options: ["apple", "hotel", "doctor", "computer", "water"], answer: [0, 2, 4],
          hint: { en: "Say each word aloud and tap the strong part.", ru: "Произнесите каждое слово и отстучите сильный слог.", uz: "Har bir so‘zni ovoz chiqarib ayting va kuchli bo‘g‘inni qarsak bilan belgilang." },
          why: { en: "AP-ple, DOC-tor, WA-ter. But ho-TEL and com-PU-ter.", ru: "AP-ple, DOC-tor, WA-ter. А вот ho-TEL и com-PU-ter — на втором.", uz: "AP-ple, DOC-tor, WA-ter. ho-TEL va com-PU-ter esa — ikkinchi bo‘g‘inda." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-stress-q-e6", kind: "listen",
          instr: { en: "Listen. Does the voice go up or down at the end?", ru: "Послушайте. Голос в конце идёт вверх или вниз?", uz: "Tinglang. Oxirida ovoz yuqoriga ketadimi yoki pastga?" },
          say: "Are you a student?", prompt: "Are you a student?",
          options: ["up ↗", "down ↘"], answer: 0,
          hint: { en: "Can you answer yes or no?", ru: "На него можно ответить «да» или «нет»?", uz: "Unga «ha» yoki «yo‘q» deb javob berish mumkinmi?" },
          why: { en: "A yes/no question goes up ↗.", ru: "Вопрос «да/нет» — голос вверх ↗.", uz: "«Ha/yo‘q» savoli — ovoz yuqoriga ↗." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-stress-q-e7", kind: "listen",
          instr: { en: "Listen. Does the voice go up or down at the end?", ru: "Послушайте. Голос в конце идёт вверх или вниз?", uz: "Tinglang. Oxirida ovoz yuqoriga ketadimi yoki pastga?" },
          say: "Where are you from?", prompt: "Where are you from?",
          options: ["up ↗", "down ↘"], answer: 1,
          hint: { en: "It starts with Where.", ru: "Он начинается с Where.", uz: "U Where bilan boshlanadi." },
          why: { en: "A Where-question goes down ↘.", ru: "Вопрос с Where — голос вниз ↘.", uz: "Where li savol — ovoz pastga ↘." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-stress-q-e8", kind: "mc", instr: CHOOSE,
          prompt: "Which question has a falling voice ↘ at the end?",
          options: ["What is your name?", "Is this your pen?", "Can you swim?"], answer: 0,
          hint: { en: "Look for a question word.", ru: "Ищите вопросительное слово.", uz: "So‘roq so‘zini qidiring." },
          why: { en: "What is your name? ↘ — a wh-question. The other two are yes/no questions ↗.", ru: "What is your name? ↘ — вопрос с what. Два других — вопросы «да/нет» ↗.", uz: "What is your name? ↘ — what li savol. Qolgan ikkitasi — «ha/yo‘q» savollari ↗." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-stress-q-e9", kind: "mc", instr: CHOOSE,
          prompt: "Which question has a rising voice ↗ at the end?",
          options: ["How old are you?", "Are you from Bukhara?", "Where do you live?"], answer: 1,
          hint: { en: "The answer is yes or no.", ru: "Ответ — «да» или «нет».", uz: "Javob — «ha» yoki «yo‘q»." },
          why: { en: "Are you from Bukhara? ↗ — Yes, I am. / No, I'm not.", ru: "Are you from Bukhara? ↗ — ответ «да/нет».", uz: "Are you from Bukhara? ↗ — javob «ha/yo‘q»." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-stress-q-e10", kind: "fill",
          instr: { en: "Write up or down.", ru: "Впишите up или down.", uz: "up yoki down yozing." },
          prompt: "In a yes/no question, the voice goes ___ at the end.", answer: ["up"],
          tr: { ru: "В вопросе «да/нет» голос в конце идёт вверх.", uz: "«Ha/yo‘q» savolida ovoz oxirida yuqoriga ko‘tariladi." },
          hint: { en: "Can you swim? ↗", ru: "Can you swim? ↗", uz: "Can you swim? ↗" },
          why: { en: "Yes/no questions go up ↗; wh-questions go down ↘.", ru: "Вопросы «да/нет» — вверх ↗; вопросы с what/where — вниз ↘.", uz: "«Ha/yo‘q» savollari — yuqoriga ↗; what/where li savollar — pastga ↘." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-stress-q-e11", kind: "order", instr: ORDER_Q,
          words: ["Are", "you", "a", "new", "student"],
          tr: { ru: "Ты новый ученик?", uz: "Sen yangi o‘quvchimisan?" },
          hint: { en: "Are comes first.", ru: "Are стоит первым.", uz: "Are birinchi keladi." },
          why: { en: "Are you a new student? ↗ — word order AND voice up.", ru: "Are you a new student? ↗ — нужен и порядок слов, и голос вверх.", uz: "Are you a new student? ↗ — ham so‘z tartibi, ham ovoz yuqoriga kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-stress-q-e12", kind: "order", instr: ORDER_Q,
          words: ["Where", "do", "you", "live"],
          tr: { ru: "Где ты живёшь?", uz: "Qayerda yashaysan?" },
          hint: { en: "Where + do + you + verb.", ru: "Where + do + you + глагол.", uz: "Where + do + you + fe’l." },
          why: { en: "Where do you live? ↘", ru: "Where do you live? ↘ — голос вниз.", uz: "Where do you live? ↘ — ovoz pastga." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-stress-q-e13", kind: "fix", instr: FIX,
          sentence: "Is you a new student?", at: 0, answer: ["Are"],
          hint: { en: "you + am / is / are?", ru: "you + am / is / are?", uz: "you + am / is / are?" },
          why: { en: "Are you a new student? — with you we use are.", ru: "Are you a new student? — с you используется are.", uz: "Are you a new student? — you bilan are ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-stress-q-e14", kind: "listen", instr: LISTEN,
          say: "Where are you from? — I'm from Samarkand.",
          prompt: "Where is Aziz from?",
          options: ["Samarkand", "Tashkent", "Bukhara"], answer: 0,
          hint: { en: "Listen to the answer.", ru: "Слушайте ответ.", uz: "Javobni tinglang." },
          why: { en: "I'm from Samarkand.", ru: "I'm from Samarkand. — Азиз из Самарканда.", uz: "I'm from Samarkand. — Aziz Samarqanddan." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-stress-q-e15", kind: "listen", instr: LISTEN,
          say: "Can you speak English? — Yes, a little.",
          prompt: "Can Aziz speak English?",
          options: ["Yes, a little.", "No, he can't.", "Yes, very well."], answer: 0,
          hint: { en: "a little = not very much.", ru: "a little — немного.", uz: "a little — ozgina." },
          why: { en: "Yes, a little: he speaks some English, but not much.", ru: "Yes, a little — да, немного.", uz: "Yes, a little — ha, ozgina." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-stress-q-e16", kind: "dict", instr: DICT,
          say: "Are you a new student?", answer: ["Are you a new student?"],
          hint: { en: "Five words. A yes/no question.", ru: "Пять слов. Вопрос «да/нет».", uz: "Besh so‘z. «Ha/yo‘q» savoli." },
          why: { en: "Are you a new student? ↗", ru: "Are you a new student? ↗ — голос вверх.", uz: "Are you a new student? ↗ — ovoz yuqoriga." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-stress-q-e17", kind: "dict", instr: DICT,
          say: "What's your name?", answer: ["What's your name?", "What is your name?"],
          hint: { en: "Three words. What's = What is.", ru: "Три слова. What's = What is.", uz: "Uch so‘z. What's = What is." },
          why: { en: "What's your name? ↘", ru: "What's your name? ↘ — голос вниз.", uz: "What's your name? ↘ — ovoz pastga." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. In the words, make the strong syllable loud and long. In the questions, move your voice up ↗ or down ↘ at the end.",
          ru: "Послушайте и повторите. В словах делайте ударный слог громким и долгим. В вопросах ведите голос в конце вверх ↗ или вниз ↘.",
          uz: "Tinglang va takrorlang. So‘zlarda urg‘uli bo‘g‘inni baland va cho‘ziq ayting. Savollarda oxirida ovozni yuqoriga ↗ yoki pastga ↘ yo‘naltiring.",
        },
        lines: [
          { voice: "f", text: "teacher, student, doctor, apple", tr: { ru: "TEA-cher, STU-dent, DOC-tor, AP-ple", uz: "TEA-cher, STU-dent, DOC-tor, AP-ple" } },
          { voice: "m", text: "banana, computer, hotel", tr: { ru: "ba-NA-na, com-PU-ter, ho-TEL", uz: "ba-NA-na, com-PU-ter, ho-TEL" } },
          { voice: "f2", text: "Are you a student?", tr: { ru: "Ты студент? ↗", uz: "Talabamisan? ↗" } },
          { voice: "m2", text: "Where are you from?", tr: { ru: "Откуда ты? ↘", uz: "Qayerliksan? ↘" } },
          { voice: "f", text: "Can you swim?", tr: { ru: "Ты умеешь плавать? ↗", uz: "Suza olasanmi? ↗" } },
          { voice: "m", text: "What's your name?", tr: { ru: "Как тебя зовут? ↘", uz: "Isming nima? ↘" } },
        ],
      },
      {
        t: "write", min: 12,
        prompt: {
          en: "Write four questions for a new classmate: two yes/no questions and two questions with What, Where or How. Put ↗ or ↘ after each one, then ask them aloud.",
          ru: "Напишите четыре вопроса новому однокласснику: два вопроса «да/нет» и два с What, Where или How. Поставьте после каждого ↗ или ↘ и задайте их вслух.",
          uz: "Yangi sinfdoshingiz uchun to‘rtta savol yozing: ikkita «ha/yo‘q» savoli va ikkita What, Where yoki How li savol. Har biridan keyin ↗ yoki ↘ qo‘ying va ularni ovoz chiqarib bering.",
        },
        tips: [
          { en: "Yes/no: Are you…? Can you…? Is this…? ↗", ru: "«Да/нет»: Are you…? Can you…? Is this…? ↗", uz: "«Ha/yo‘q»: Are you…? Can you…? Is this…? ↗" },
          { en: "What / Where / How …? ↘", ru: "What / Where / How …? ↘", uz: "What / Where / How …? ↘" },
        ],
        model: "What's your name? ↘ Where are you from? ↘ Are you a new student? ↗ Can you speak English? ↗",
        modelTr: {
          ru: "Как тебя зовут? ↘ Откуда ты? ↘ Ты новый ученик? ↗ Ты говоришь по-английски? ↗",
          uz: "Isming nima? ↘ Qayerliksan? ↘ Sen yangi o‘quvchimisan? ↗ Inglizcha gapira olasanmi? ↗",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-stress-q-q1", kind: "mc",
        instr: { en: "Where is the stress?", ru: "Где ударение?", uz: "Urg‘u qayerda?" },
        prompt: "doctor",
        options: ["DOC-tor (1st syllable)", "doc-TOR (2nd syllable)"], answer: 0,
        hint: { en: "First or second syllable?", ru: "Первый или второй слог?", uz: "Birinchi yoki ikkinchi bo‘g‘in?" },
        why: { en: "DOC-tor /ˈdɒk.tə/.", ru: "DOC-tor /ˈdɒk.tə/ — первый слог.", uz: "DOC-tor /ˈdɒk.tə/ — birinchi bo‘g‘in." },
      },
      {
        id: "prea1-stress-q-q2", kind: "mc",
        instr: { en: "Where is the stress?", ru: "Где ударение?", uz: "Urg‘u qayerda?" },
        prompt: "computer",
        options: ["COM-pu-ter (1st syllable)", "com-PU-ter (2nd syllable)", "com-pu-TER (3rd syllable)"], answer: 1,
        hint: { en: "/kəmˈpjuː.tə/", ru: "/kəmˈpjuː.tə/", uz: "/kəmˈpjuː.tə/" },
        why: { en: "com-PU-ter — the middle syllable.", ru: "com-PU-ter — средний слог.", uz: "com-PU-ter — o‘rtadagi bo‘g‘in." },
      },
      {
        id: "prea1-stress-q-q3", kind: "listen",
        instr: { en: "Listen. Does the voice go up or down at the end?", ru: "Послушайте. Голос в конце идёт вверх или вниз?", uz: "Tinglang. Oxirida ovoz yuqoriga ketadimi yoki pastga?" },
        say: "Can you help me?", prompt: "Can you help me?",
        options: ["up ↗", "down ↘"], answer: 0,
        hint: { en: "Yes or no?", ru: "«Да» или «нет»?", uz: "«Ha» yoki «yo‘q»?" },
        why: { en: "A yes/no question: up ↗.", ru: "Вопрос «да/нет»: вверх ↗.", uz: "«Ha/yo‘q» savoli: yuqoriga ↗." },
      },
      {
        id: "prea1-stress-q-q4", kind: "mc", instr: CHOOSE,
        prompt: "Where do you live? — the voice at the end goes…",
        options: ["up ↗", "down ↘"], answer: 1,
        hint: { en: "It starts with Where.", ru: "Он начинается с Where.", uz: "U Where bilan boshlanadi." },
        why: { en: "Wh-questions go down ↘.", ru: "Вопросы с where/what/how — вниз ↘.", uz: "where/what/how li savollar — pastga ↘." },
      },
      {
        id: "prea1-stress-q-q5", kind: "multi",
        instr: { en: "Choose all the words with stress on the SECOND syllable.", ru: "Выберите все слова с ударением на ВТОРОМ слоге.", uz: "Urg‘usi IKKINCHI bo‘g‘inda bo‘lgan barcha so‘zlarni tanlang." },
        prompt: "Stress on the second syllable:",
        options: ["hotel", "teacher", "banana", "water"], answer: [0, 2],
        hint: { en: "Say them aloud.", ru: "Произнесите их вслух.", uz: "Ularni ovoz chiqarib ayting." },
        why: { en: "ho-TEL, ba-NA-na. But TEA-cher, WA-ter.", ru: "ho-TEL, ba-NA-na. А TEA-cher и WA-ter — на первом.", uz: "ho-TEL, ba-NA-na. TEA-cher va WA-ter esa — birinchisida." },
      },
    ],
  },
];
