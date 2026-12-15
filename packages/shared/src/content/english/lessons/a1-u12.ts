/* English Academy · unit a1-u12 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a1-was", level: "a1", unit: "a1-u12", title: "was and were",
    mins: 20, skills: ["grammar", "speaking", "listening"],
    goal: {
      en: "You will be able to talk about the past with was and were, make negatives with wasn't and weren't, ask Was…? / Were…? questions with short answers, and use yesterday, last week, two days ago and in 2020.",
      ru: "Вы научитесь говорить о прошлом с was и were, строить отрицания с wasn't и weren't, задавать вопросы Was…? / Were…? и давать краткие ответы, а также использовать yesterday, last week, two days ago и in 2020.",
      uz: "Siz was va were yordamida o‘tgan zamon haqida gapirishni, wasn't va weren't bilan inkor gap tuzishni, Was…? / Were…? savollarini berib qisqa javob qaytarishni hamda yesterday, last week, two days ago va in 2020 iboralarini ishlatishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "am / is → was, are → were", ru: "am / is → was, are → were", uz: "am / is → was, are → were" },
        body: {
          en: "The verb to be has two past forms. Where you say am or is now, you say was in the past. Where you say are now, you say were. The form depends only on the person (I, you, he…), not on man or woman: he was, she was, it was. For negatives add not: wasn't, weren't. For questions put was / were first: Was she at home? Short answers repeat was / were.",
          ru: "У глагола to be две формы прошедшего времени. Там, где сейчас мы говорим am или is, в прошлом говорим was. Там, где are, — were. Форма зависит только от лица (I, you, he…), а не от рода, как в русском «был / была / было»: he was, she was, it was. Отрицание: добавляем not — wasn't, weren't. Вопрос: ставим was / were на первое место: Was she at home? В кратком ответе повторяется was / were.",
          uz: "To be fe’lining o‘tgan zamonda ikki shakli bor. Hozirgi zamonda am yoki is ishlatiladigan joyda o‘tgan zamonda was, are o‘rnida esa were ishlatiladi. Shakl faqat shaxsga (I, you, he…) bog‘liq: he was, she was, it was. O‘zbek tilidagi “edi” (edim, eding, edi) ga o‘xshaydi. Inkor gapda not qo‘shiladi: wasn't, weren't. So‘roq gapda was / were birinchi o‘ringa chiqadi: Was she at home? Qisqa javobda was / were takrorlanadi.",
        },
        rules: [
          { en: "+ I / he / she / it was · you / we / they were", ru: "+ I / he / she / it was · you / we / they were", uz: "+ I / he / she / it was · you / we / they were" },
          { en: "− I wasn't (was not) · they weren't (were not)", ru: "− I wasn't (was not) · they weren't (were not)", uz: "− I wasn't (was not) · they weren't (were not)" },
          { en: "? Was he at school? — Yes, he was. / No, he wasn't.", ru: "? Was he at school? — Yes, he was. / No, he wasn't.", uz: "? Was he at school? — Yes, he was. / No, he wasn't." },
          { en: "Wh- questions: Where were you? How was the film? Who was there?", ru: "Вопросы с вопросительным словом: Where were you? How was the film? Who was there?", uz: "So‘roq so‘zli savollar: Where were you? How was the film? Who was there?" },
          { en: "You is always were, even for one person: You were late, Aziz.", ru: "С you всегда were, даже если это один человек: You were late, Aziz.", uz: "You bilan doim were ishlatiladi, hatto bitta odam bo‘lsa ham: You were late, Aziz." },
        ],
        pattern: "I / he / she / it + was · you / we / they + were",
      },
      {
        t: "explain",
        head: { en: "Past time words", ru: "Слова, которые указывают на прошлое", uz: "O‘tgan zamonni bildiruvchi so‘zlar" },
        body: {
          en: "These words tell us that we are talking about the past: yesterday, yesterday morning, last night, last week, last year, two days ago, an hour ago, in 2020. Last and yesterday have no preposition before them: last week (NOT in last week). Ago comes AFTER the time: three years ago. Do not use was / were for now: Now I am at home, but yesterday I was at work. And do not put was before another verb: I was play is wrong.",
          ru: "Эти слова показывают, что мы говорим о прошлом: yesterday (вчера), yesterday morning (вчера утром), last night (вчера вечером / прошлой ночью), last week (на прошлой неделе), last year (в прошлом году), two days ago (два дня назад), an hour ago (час назад), in 2020 (в 2020 году). Перед last и yesterday предлог не нужен: last week (НЕ in last week). Ago ставится ПОСЛЕ отрезка времени: three years ago. Не используйте was / were для настоящего: Now I am at home, but yesterday I was at work. И не ставьте was перед другим глаголом: I was play — ошибка.",
          uz: "Bu so‘zlar o‘tgan zamon haqida gapirayotganimizni bildiradi: yesterday (kecha), yesterday morning (kecha ertalab), last night (kecha kechqurun / o‘tgan tun), last week (o‘tgan hafta), last year (o‘tgan yili), two days ago (ikki kun oldin), an hour ago (bir soat oldin), in 2020 (2020-yilda). last va yesterday oldidan predlog kelmaydi: last week (in last week — XATO). ago vaqtdan KEYIN keladi: three years ago — uch yil oldin. Hozirgi holat uchun was / were ishlatilmaydi: Now I am at home, but yesterday I was at work. was ni boshqa fe’l oldiga qo‘ymang: I was play — xato.",
        },
        rules: [
          { en: "yesterday · last night / week / month / year · two days ago · in 2020", ru: "yesterday · last night / week / month / year · two days ago · in 2020", uz: "yesterday · last night / week / month / year · two days ago · in 2020" },
          { en: "time + ago: five minutes ago, a week ago, ten years ago.", ru: "отрезок времени + ago: five minutes ago, a week ago, ten years ago.", uz: "vaqt + ago: five minutes ago, a week ago, ten years ago." },
          { en: "in + year: in 1999, in 2020. No preposition before last or yesterday.", ru: "in + год: in 1999, in 2020. Перед last и yesterday предлога нет.", uz: "in + yil: in 1999, in 2020. last va yesterday oldidan predlog yo‘q." },
        ],
        pattern: "yesterday · last + week · two days + ago · in + 2020",
      },
      {
        t: "examples",
        items: [
          { en: "I was at home yesterday.", tr: { ru: "Вчера я был дома.", uz: "Kecha men uyda edim." }, hl: "was" },
          { en: "My brother was ill last week.", tr: { ru: "На прошлой неделе мой брат болел.", uz: "O‘tgan hafta akam kasal edi." }, hl: "was ill" },
          {
            en: "We were in Samarkand two days ago.", tr: { ru: "Два дня назад мы были в Самарканде.", uz: "Ikki kun oldin biz Samarqandda edik." }, hl: "two days ago",
            note: { en: "ago comes after the time: two days ago.", ru: "ago стоит после отрезка времени: two days ago.", uz: "ago vaqtdan keyin keladi: two days ago." },
          },
          {
            en: "You were late this morning, Timur.", tr: { ru: "Ты сегодня утром опоздал, Тимур.", uz: "Bugun ertalab kechikding, Temur." }, hl: "You were",
            note: { en: "One person, but still were: you always takes were.", ru: "Один человек, но всё равно were: с you всегда were.", uz: "Bitta odam, lekin baribir were: you bilan doim were." },
          },
          { en: "The shops weren't open on Sunday.", tr: { ru: "В воскресенье магазины не работали.", uz: "Yakshanba kuni do‘konlar ochiq emas edi." }, hl: "weren't" },
          { en: "It wasn't cold last night.", tr: { ru: "Вчера вечером было не холодно.", uz: "Kecha kechqurun sovuq emas edi." }, hl: "wasn't" },
          { en: "Was Madina at school yesterday? — Yes, she was.", tr: { ru: "Мадина была вчера в школе? — Да, была.", uz: "Madina kecha maktabda edimi? — Ha, edi." }, hl: "Was Madina" },
          { en: "Were they happy? — No, they weren't.", tr: { ru: "Они были довольны? — Нет.", uz: "Ular xursand edimi? — Yo‘q, emas edi." }, hl: "Were they" },
          { en: "Where were you last weekend?", tr: { ru: "Где ты был в прошлые выходные?", uz: "O‘tgan dam olish kunlari qayerda eding?" }, hl: "Where were you" },
          {
            en: "In 2020, Dilnoza was ten years old.", tr: { ru: "В 2020 году Дилнозе было десять лет.", uz: "2020-yilda Dilnoza o‘n yoshda edi." }, hl: "In 2020",
            note: { en: "Age in the past: was + number + years old.", ru: "Возраст в прошлом: was + число + years old. Без глагола «иметь».", uz: "O‘tgan zamonda yosh: was + son + years old." },
          },
          { en: "How was the film? — It was great!", tr: { ru: "Как фильм? — Отличный!", uz: "Film qanday ekan? — Zo‘r edi!" }, hl: "How was" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "yesterday", ipa: "/ˈjes.tə.deɪ/", pos: "adverb", def: { en: "the day before today", ru: "день перед сегодняшним", uz: "bugundan oldingi kun" }, tr: { ru: "вчера", uz: "kecha" }, ex: "I was very busy yesterday.", exTr: { ru: "Вчера я был очень занят.", uz: "Kecha men juda band edim." } },
          { w: "last", ipa: "/lɑːst/", pos: "adjective", def: { en: "the one before this one: last week, last year", ru: "предыдущий: last week — на прошлой неделе", uz: "oldingi, o‘tgan: last week — o‘tgan hafta" }, tr: { ru: "прошлый", uz: "o‘tgan" }, ex: "We were in Moscow last year.", exTr: { ru: "В прошлом году мы были в Москве.", uz: "O‘tgan yili biz Moskvada edik." } },
          { w: "ago", ipa: "/əˈɡəʊ/", pos: "adverb", def: { en: "before now; it goes after the time: two days ago", ru: "тому назад; ставится после времени: two days ago", uz: "oldin, avval; vaqtdan keyin keladi: two days ago" }, tr: { ru: "назад", uz: "oldin" }, ex: "She was here ten minutes ago.", exTr: { ru: "Она была здесь десять минут назад.", uz: "U o‘n daqiqa oldin shu yerda edi." } },
          { w: "ill", ipa: "/ɪl/", pos: "adjective", def: { en: "not well, sick", ru: "нездоровый, больной", uz: "kasal, betob" }, tr: { ru: "больной", uz: "kasal" }, ex: "Anna was ill, so she wasn't at school.", exTr: { ru: "Анна болела, поэтому её не было в школе.", uz: "Anna kasal edi, shuning uchun maktabda yo‘q edi." } },
          { w: "tired", ipa: "/ˈtaɪəd/", pos: "adjective", def: { en: "needing rest or sleep", ru: "нуждающийся в отдыхе или сне", uz: "dam olish yoki uxlashga muhtoj" }, tr: { ru: "уставший", uz: "charchagan" }, ex: "We were tired after the long trip.", exTr: { ru: "После долгой поездки мы устали.", uz: "Uzoq safardan keyin charchagan edik." } },
          { w: "busy", ipa: "/ˈbɪz.i/", pos: "adjective", def: { en: "with a lot of things to do", ru: "у кого много дел", uz: "ishi ko‘p" }, tr: { ru: "занятой", uz: "band" }, ex: "My parents were busy last week.", exTr: { ru: "На прошлой неделе родители были заняты.", uz: "O‘tgan hafta ota-onam band edi." } },
          { w: "closed", ipa: "/kləʊzd/", pos: "adjective", def: { en: "not open", ru: "не открытый", uz: "ochiq emas" }, tr: { ru: "закрытый", uz: "yopiq" }, ex: "The bank was closed on Sunday.", exTr: { ru: "В воскресенье банк был закрыт.", uz: "Yakshanba kuni bank yopiq edi." } },
          { w: "holiday", ipa: "/ˈhɒl.ə.deɪ/", pos: "noun", def: { en: "time when you don't go to school or work", ru: "время, когда не нужно идти в школу или на работу", uz: "maktab yoki ishga borilmaydigan vaqt" }, tr: { ru: "каникулы, отпуск", uz: "ta’til" }, ex: "How was your holiday?", exTr: { ru: "Как прошёл твой отпуск?", uz: "Ta’tiling qanday o‘tdi?" } },
          { w: "party", ipa: "/ˈpɑː.ti/", pos: "noun", def: { en: "a meeting of friends with food and music", ru: "встреча друзей с едой и музыкой", uz: "ovqat va musiqa bilan do‘stlar yig‘ilishi" }, tr: { ru: "вечеринка", uz: "bazm, ziyofat" }, ex: "Were you at Timur's party?", exTr: { ru: "Ты был на вечеринке у Тимура?", uz: "Temurning bazmida bo‘ldingmi?" } },
          { w: "weather", ipa: "/ˈweð.ə/", pos: "noun", def: { en: "sun, rain, wind, hot or cold outside", ru: "солнце, дождь, ветер, жара или холод на улице", uz: "tashqaridagi quyosh, yomg‘ir, shamol, issiq yoki sovuq" }, tr: { ru: "погода", uz: "ob-havo" }, ex: "The weather was lovely yesterday.", exTr: { ru: "Вчера погода была чудесная.", uz: "Kecha ob-havo ajoyib edi." } },
          { w: "on time", ipa: "/ɒn ˈtaɪm/", pos: "phrase", def: { en: "at the right time, not late", ru: "вовремя, без опоздания", uz: "o‘z vaqtida, kechikmasdan" }, tr: { ru: "вовремя", uz: "o‘z vaqtida" }, ex: "The train was on time.", exTr: { ru: "Поезд пришёл вовремя.", uz: "Poyezd o‘z vaqtida keldi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Aziz", voice: "m", text: "Hi, Olga! Where were you yesterday? You weren't at the lesson.", tr: { ru: "Привет, Ольга! Где ты была вчера? Тебя не было на уроке.", uz: "Salom, Olga! Kecha qayerda eding? Darsda yo‘q eding." } },
          { who: "Olga", voice: "f", text: "I was at home. I was ill.", tr: { ru: "Я была дома. Я болела.", uz: "Uyda edim. Kasal edim." } },
          { who: "Aziz", voice: "m", text: "Oh no! Are you OK now?", tr: { ru: "Ой! Сейчас ты в порядке?", uz: "Voy! Hozir yaxshimisan?" } },
          { who: "Olga", voice: "f", text: "Yes, I'm fine, thanks. Was the lesson difficult?", tr: { ru: "Да, всё хорошо, спасибо. Урок был трудный?", uz: "Ha, yaxshiman, rahmat. Dars qiyin bo‘ldimi?" } },
          { who: "Aziz", voice: "m", text: "No, it wasn't. It was about was and were!", tr: { ru: "Нет. Он был про was и were!", uz: "Yo‘q, qiyin emas edi. Dars was va were haqida edi!" } },
          { who: "Olga", voice: "f", text: "Ha! And were all the students there?", tr: { ru: "Ха! А все студенты были?", uz: "Ha! Hamma o‘quvchilar bormidi?" } },
          { who: "Aziz", voice: "m", text: "Yes, they were — and we were all on time. The teacher was very happy.", tr: { ru: "Да, все — и все пришли вовремя. Учительница была очень довольна.", uz: "Ha, hammasi bor edi — hammamiz o‘z vaqtida keldik. O‘qituvchi juda xursand edi." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "They was at the cinema.", right: "They were at the cinema.",
            why: { en: "we, you, they → were. Only I, he, she, it take was.", ru: "we, you, they → were. Только I, he, she, it употребляются с was.", uz: "we, you, they → were. Faqat I, he, she, it bilan was ishlatiladi." },
          },
          {
            wrong: "I were tired yesterday.", right: "I was tired yesterday.",
            why: { en: "I goes with was (like I am → I was).", ru: "С I — was (как I am → I was).", uz: "I bilan was keladi (I am → I was kabi)." },
          },
          {
            wrong: "I was play football yesterday.", right: "I played football yesterday.",
            why: { en: "Don't put was in front of another verb. For actions use the past verb: played (you will learn it later in this unit).", ru: "Не ставьте was перед другим глаголом. Для действий нужен глагол в прошедшем времени: played (это будет в этом разделе).", uz: "was ni boshqa fe’l oldiga qo‘ymang. Harakat uchun fe’lning o‘tgan zamon shakli kerak: played (buni shu bo‘limda o‘rganasiz)." },
          },
          {
            wrong: "I was in Moscow before two years.", right: "I was in Moscow two years ago.",
            why: { en: "Russian «два года назад» and Uzbek “ikki yil oldin” = two years ago. ago comes after the time, and we don't say “before two years”.", ru: "«Два года назад» = two years ago. ago ставится после времени; «before two years» так не говорят.", uz: "“Ikki yil oldin” = two years ago. ago vaqtdan keyin keladi; “before two years” deyilmaydi." },
          },
          {
            wrong: "Did you was at home?", right: "Were you at home?",
            why: { en: "was / were make their own questions — no did: Were you…? Was she…?", ru: "was / were образуют вопрос сами, без did: Were you…? Was she…?", uz: "was / were savolni o‘zi hosil qiladi, did kerak emas: Were you…? Was she…?" },
          },
          {
            wrong: "In last week I was very busy.", right: "Last week I was very busy.",
            why: { en: "No preposition before last: last week, last year (NOT in last week).", ru: "Перед last предлог не ставится: last week, last year (НЕ in last week).", uz: "last oldidan predlog qo‘yilmaydi: last week, last year (in last week — xato)." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-was-e1", kind: "mc", instr: CHOOSE,
          prompt: "She ___ in the park yesterday.",
          options: ["was", "were", "is"], answer: 0,
          wrong: {
            1: { en: "she takes was, not were.", ru: "С she — was, а не were.", uz: "she bilan were emas, was keladi." },
            2: { en: "yesterday is the past, so is becomes was.", ru: "yesterday — прошлое, поэтому is меняется на was.", uz: "yesterday — o‘tgan zamon, shuning uchun is o‘rniga was." },
          },
          hint: { en: "she + past of is.", ru: "she + прошедшее время от is.", uz: "she + is ning o‘tgan zamon shakli." },
          why: { en: "I / he / she / it → was: She was in the park yesterday.", ru: "I / he / she / it → was: She was in the park yesterday.", uz: "I / he / she / it → was: She was in the park yesterday." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-was-e2", kind: "mc", instr: CHOOSE,
          prompt: "We ___ in Bukhara last summer.",
          options: ["was", "were", "are"], answer: 1,
          wrong: {
            0: { en: "we takes were.", ru: "С we — were.", uz: "we bilan were keladi." },
            2: { en: "last summer is the past — are becomes were.", ru: "last summer — прошлое, are меняется на were.", uz: "last summer — o‘tgan zamon, are o‘rniga were." },
          },
          hint: { en: "we → ?", ru: "we → ?", uz: "we → ?" },
          why: { en: "you / we / they → were: We were in Bukhara last summer.", ru: "you / we / they → were: We were in Bukhara last summer.", uz: "you / we / they → were: We were in Bukhara last summer." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-was-e3", kind: "fill",
          instr: { en: "Write was or were.", ru: "Впишите was или were.", uz: "was yoki were ni yozing." },
          prompt: "My parents ___ at work yesterday.",
          answer: ["were"],
          tr: { ru: "Вчера мои родители были на работе.", uz: "Kecha ota-onam ishda edi." },
          hint: { en: "My parents = they.", ru: "My parents = they (они).", uz: "My parents = they (ular)." },
          why: { en: "My parents = they, so were.", ru: "My parents = they, поэтому were.", uz: "My parents = they, shuning uchun were." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-was-e4", kind: "fill",
          instr: { en: "Write the negative form: wasn't or weren't.", ru: "Впишите отрицательную форму: wasn't или weren't.", uz: "Inkor shaklini yozing: wasn't yoki weren't." },
          prompt: "I ___ at school yesterday. I was ill.",
          answer: ["wasn't", "was not"],
          tr: { ru: "Вчера меня не было в школе. Я болел.", uz: "Kecha men maktabda emas edim. Kasal edim." },
          hint: { en: "I + was + not.", ru: "I + was + not.", uz: "I + was + not." },
          why: { en: "I wasn't (= was not) at school.", ru: "I wasn't (= was not) at school.", uz: "I wasn't (= was not) at school." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-was-e5", kind: "fill",
          instr: { en: "Write the negative form: wasn't or weren't.", ru: "Впишите отрицательную форму: wasn't или weren't.", uz: "Inkor shaklini yozing: wasn't yoki weren't." },
          prompt: "The shops ___ open last Sunday. They were closed.",
          answer: ["weren't", "were not"],
          tr: { ru: "В прошлое воскресенье магазины не работали. Они были закрыты.", uz: "O‘tgan yakshanba do‘konlar ochiq emas edi. Ular yopiq edi." },
          hint: { en: "The shops = they.", ru: "The shops = they.", uz: "The shops = they." },
          why: { en: "The shops = they → weren't (were not).", ru: "The shops = they → weren't (were not).", uz: "The shops = they → weren't (were not)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-was-e6", kind: "match",
          instr: { en: "Match the time words with their meaning.", ru: "Соедините выражения времени с их значением.", uz: "Vaqt iboralarini ma’nosi bilan moslang." },
          pairs: [
            { en: "yesterday", m: { en: "the day before today", ru: "вчера", uz: "kecha" } },
            { en: "last week", m: { en: "the week before this week", ru: "на прошлой неделе", uz: "o‘tgan hafta" } },
            { en: "two days ago", m: { en: "two days before today", ru: "два дня назад", uz: "ikki kun oldin" } },
            { en: "in 2020", m: { en: "in the year 2020", ru: "в 2020 году", uz: "2020-yilda" } },
            { en: "last night", m: { en: "yesterday evening or night", ru: "вчера вечером / прошлой ночью", uz: "kecha kechqurun / o‘tgan tun" } },
          ],
          hint: { en: "ago = before now; last = the one before this one.", ru: "ago = назад; last = прошлый.", uz: "ago = oldin; last = o‘tgan." },
          why: { en: "yesterday · last week · two days ago · in 2020 · last night — all of them talk about the past.", ru: "yesterday · last week · two days ago · in 2020 · last night — все они говорят о прошлом.", uz: "yesterday · last week · two days ago · in 2020 · last night — hammasi o‘tgan zamonni bildiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-was-e7", kind: "order", instr: ORDER_Q,
          words: ["Why", "were", "you", "so", "tired"], extra: ["was"],
          tr: { ru: "Почему ты был таким уставшим?", uz: "Nega bunchalik charchagan eding?" },
          hint: { en: "Why + were + you… One word is extra.", ru: "Why + were + you… Одно слово лишнее.", uz: "Why + were + you… Bitta so‘z ortiqcha." },
          why: { en: "Question word + were + subject: Why were you so tired? was is wrong with you.", ru: "Вопросительное слово + were + подлежащее: Why were you so tired? С you was не используется.", uz: "So‘roq so‘z + were + ega: Why were you so tired? you bilan was ishlatilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-was-e8", kind: "order", instr: ORDER_Q,
          words: ["Who", "was", "your", "first", "teacher"], extra: ["were"],
          tr: { ru: "Кто был твоим первым учителем?", uz: "Birinchi o‘qituvching kim edi?" },
          hint: { en: "Who + was + … One word is extra.", ru: "Who + was + … Одно слово лишнее.", uz: "Who + was + … Bitta so‘z ortiqcha." },
          why: { en: "Who was your first teacher? — one teacher, so was.", ru: "Who was your first teacher? — учитель один, поэтому was.", uz: "Who was your first teacher? — o‘qituvchi bitta, shuning uchun was." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-was-e9", kind: "mc", instr: CHOOSE,
          prompt: "Was Timur at the party? — No, …",
          options: ["he wasn't.", "he weren't.", "he didn't."], answer: 0,
          wrong: {
            1: { en: "he takes was → wasn't.", ru: "С he — was → wasn't.", uz: "he bilan was → wasn't." },
            2: { en: "The question has was, so the answer has was too — no did.", ru: "В вопросе was, значит, и в ответе was, без did.", uz: "Savolda was bor, demak javobda ham was, did emas." },
          },
          hint: { en: "Short answers repeat the verb from the question.", ru: "Краткий ответ повторяет глагол из вопроса.", uz: "Qisqa javob savoldagi fe’lni takrorlaydi." },
          why: { en: "Was he…? — Yes, he was. / No, he wasn't.", ru: "Was he…? — Yes, he was. / No, he wasn't.", uz: "Was he…? — Yes, he was. / No, he wasn't." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-was-e10", kind: "fix", instr: FIX,
          sentence: "They was very happy at the wedding.", at: 1, answer: ["were"],
          hint: { en: "they → was or were?", ru: "they → was или were?", uz: "they → was mi, were mi?" },
          why: { en: "they takes were: They were very happy at the wedding.", ru: "С they — were: They were very happy at the wedding.", uz: "they bilan were: They were very happy at the wedding." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-was-e11", kind: "fix", instr: FIX,
          sentence: "We were in London two years before.", at: 6, answer: ["ago"],
          hint: { en: "How do we say «назад» / “oldin” after a time?", ru: "Как сказать «назад» после отрезка времени?", uz: "Vaqtdan keyin “oldin” qanday aytiladi?" },
          why: { en: "Two years before now = two years ago: We were in London two years ago.", ru: "Два года назад = two years ago: We were in London two years ago.", uz: "Ikki yil oldin = two years ago: We were in London two years ago." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-was-e12", kind: "mc",
          instr: { en: "Choose the correct question.", ru: "Выберите правильный вопрос.", uz: "To‘g‘ri savolni tanlang." },
          prompt: "Which question is correct?",
          options: ["Did you be at home?", "Were you at home?", "Was you at home?"], answer: 1,
          wrong: {
            0: { en: "No did with be: Were you…?", ru: "С be не нужно did: Were you…?", uz: "be bilan did kerak emas: Were you…?" },
            2: { en: "you always takes were.", ru: "С you всегда were.", uz: "you bilan doim were." },
          },
          hint: { en: "Put were before you.", ru: "Поставьте were перед you.", uz: "were ni you dan oldin qo‘ying." },
          why: { en: "Were + you + …? — Were you at home?", ru: "Were + you + …? — Were you at home?", uz: "Were + you + …? — Were you at home?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-was-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["It was very cold last night.", "We was in the park.", "Were the children tired?", "I wasn't at home in 2020.", "She were my teacher."], answer: [0, 2, 3],
          hint: { en: "Check the person: I / he / she / it → was; we / you / they → were.", ru: "Проверьте лицо: I / he / she / it → was; we / you / they → were.", uz: "Shaxsni tekshiring: I / he / she / it → was; we / you / they → were." },
          why: { en: "It was, the children (= they) were, I wasn't — correct. We was and She were are wrong: we were, she was.", ru: "It was, the children (= they) were, I wasn't — верно. We was и She were — ошибки: we were, she was.", uz: "It was, the children (= they) were, I wasn't — to‘g‘ri. We was va She were — xato: we were, she was." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-was-e14", kind: "fill",
          instr: { en: "Write Was or Were to start the question.", ru: "Впишите Was или Were в начало вопроса.", uz: "Savol boshiga Was yoki Were ni yozing." },
          prompt: "___ your grandparents at the wedding? — Yes, they were.",
          answer: ["Were"],
          tr: { ru: "Твои бабушка с дедушкой были на свадьбе? — Да.", uz: "Buvi-bobong to‘yda edimi? — Ha, edi." },
          hint: { en: "your grandparents = they.", ru: "your grandparents = they.", uz: "your grandparents = they." },
          why: { en: "They → Were: Were your grandparents at the wedding?", ru: "They → Were: Were your grandparents at the wedding?", uz: "They → Were: Were your grandparents at the wedding?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-was-e15", kind: "listen", instr: LISTEN,
          say: "Hi, I'm Dilnoza. Yesterday I was at my grandmother's house. My brothers weren't with me. They were at a football match.",
          prompt: "Where were Dilnoza's brothers?",
          options: ["At their grandmother's house", "At a football match", "At home"], answer: 1,
          wrong: { 0: { en: "Dilnoza was there, but her brothers weren't with her.", ru: "Там была Дилноза, а братьев с ней не было.", uz: "U yerda Dilnoza bor edi, akalari esa u bilan emas edi." } },
          hint: { en: "Listen for “They were at…”.", ru: "Слушайте фразу “They were at…”.", uz: "“They were at…” iborasiga quloq soling." },
          why: { en: "“They were at a football match.”", ru: "“They were at a football match.” — они были на футбольном матче.", uz: "“They were at a football match.” — ular futbol o‘yinida edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-was-e16", kind: "listen", instr: LISTEN,
          say: "Was the film good? — No, it wasn't. It was very long and boring.",
          prompt: "What was the film like?",
          options: ["Good", "Long and boring", "Short and funny"], answer: 1,
          wrong: { 0: { en: "The answer is “No, it wasn't” — it wasn't good.", ru: "Ответ: “No, it wasn't” — фильм не был хорошим.", uz: "Javob: “No, it wasn't” — film yaxshi emas edi." } },
          hint: { en: "Listen to the answer after “No, it wasn't.”", ru: "Слушайте, что идёт после “No, it wasn't.”", uz: "“No, it wasn't.” dan keyingi gapni tinglang." },
          why: { en: "“It was very long and boring.”", ru: "“It was very long and boring.” — длинный и скучный.", uz: "“It was very long and boring.” — uzun va zerikarli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-was-e17", kind: "dict", instr: DICT,
          say: "We were very busy last week.",
          answer: ["We were very busy last week."],
          hint: { en: "Six words. we → were.", ru: "Шесть слов. we → were.", uz: "Olti so‘z. we → were." },
          why: { en: "We were very busy last week. — busy is spelled b-u-s-y.", ru: "We were very busy last week. — busy пишется b-u-s-y.", uz: "We were very busy last week. — busy b-u-s-y deb yoziladi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. In fast speech was sounds like /wəz/ and were like /wə/. Then say the sentences about yourself.",
          ru: "Послушайте и повторите. В быстрой речи was звучит как /wəz/, а were — как /wə/. Затем скажите эти предложения о себе.",
          uz: "Tinglang va takrorlang. Tez nutqda was /wəz/, were esa /wə/ kabi eshitiladi. Keyin gaplarni o‘zingiz haqida ayting.",
        },
        lines: [
          { voice: "f", text: "I was at home yesterday evening.", tr: { ru: "Вчера вечером я был дома.", uz: "Kecha kechqurun men uyda edim." } },
          { voice: "m", text: "My friends were at the cinema.", tr: { ru: "Мои друзья были в кино.", uz: "Do‘stlarim kinoteatrda edi." } },
          { voice: "f2", text: "It wasn't cold, but it was windy.", tr: { ru: "Было не холодно, но ветрено.", uz: "Sovuq emas edi, lekin shamol bor edi." } },
          { voice: "m2", text: "Where were you last weekend?", tr: { ru: "Где ты был в прошлые выходные?", uz: "O‘tgan dam olish kunlari qayerda eding?" } },
          { voice: "f", text: "Was the lesson interesting? — Yes, it was.", tr: { ru: "Урок был интересным? — Да.", uz: "Dars qiziqarli bo‘ldimi? — Ha." } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Write about last weekend. Where were you? Who was with you? What was the weather like? How were you? Use was, were, wasn't and weren't.",
          ru: "Напишите о прошлых выходных. Где вы были? Кто был с вами? Какая была погода? Как вы себя чувствовали? Используйте was, were, wasn't и weren't.",
          uz: "O‘tgan dam olish kunlari haqida yozing. Qayerda edingiz? Siz bilan kim bor edi? Ob-havo qanday edi? O‘zingizni qanday his qildingiz? was, were, wasn't va weren't ni ishlating.",
        },
        tips: [
          { en: "Start with a time: Last Saturday… / Last weekend…", ru: "Начните со времени: Last Saturday… / Last weekend…", uz: "Vaqtdan boshlang: Last Saturday… / Last weekend…" },
          { en: "Check every subject: I / he / she / it was, we / you / they were.", ru: "Проверьте каждое подлежащее: I / he / she / it was, we / you / they were.", uz: "Har bir egani tekshiring: I / he / she / it was, we / you / they were." },
          { en: "Use one negative: The hotel wasn't expensive.", ru: "Используйте одно отрицание: The hotel wasn't expensive.", uz: "Bitta inkor gap ishlating: The hotel wasn't expensive." },
        ],
        model: "Last Saturday I was in Samarkand with my family. The weather was warm and sunny. My little brother was very happy, but my parents were tired after the long day. Our hotel wasn't expensive, and the food was great. It was a wonderful weekend!",
        modelTr: {
          ru: "В прошлую субботу я был в Самарканде с семьёй. Погода была тёплая и солнечная. Мой младший брат был очень счастлив, а родители устали после долгого дня. Гостиница была недорогой, а еда — отличной. Это были чудесные выходные!",
          uz: "O‘tgan shanba kuni oilam bilan Samarqandda edim. Ob-havo iliq va quyoshli edi. Ukam juda xursand edi, ota-onam esa uzoq kundan keyin charchagan edi. Mehmonxonamiz qimmat emas edi, ovqat esa a’lo edi. Ajoyib dam olish kunlari bo‘ldi!",
        },
      },
    ],
    quiz: [
      {
        id: "a1-was-q1", kind: "mc", instr: CHOOSE,
        prompt: "Where ___ you last Friday?",
        options: ["was", "were", "are"], answer: 1,
        hint: { en: "you + past of be.", ru: "you + прошедшее время от be.", uz: "you + be ning o‘tgan zamoni." },
        why: { en: "you always takes were: Where were you last Friday?", ru: "С you всегда were: Where were you last Friday?", uz: "you bilan doim were: Where were you last Friday?" },
      },
      {
        id: "a1-was-q2", kind: "fill",
        instr: { en: "Write the negative form of was or were.", ru: "Впишите отрицательную форму was или were.", uz: "was yoki were ning inkor shaklini yozing." },
        prompt: "It ___ cold yesterday — it was warm.",
        answer: ["wasn't", "was not"],
        tr: { ru: "Вчера было не холодно — было тепло.", uz: "Kecha sovuq emas edi — iliq edi." },
        hint: { en: "it → was → negative?", ru: "it → was → отрицание?", uz: "it → was → inkori?" },
        why: { en: "It wasn't (was not) cold.", ru: "It wasn't (was not) cold.", uz: "It wasn't (was not) cold." },
      },
      {
        id: "a1-was-q3", kind: "mc", instr: CHOOSE,
        prompt: "Were the students in class? — Yes, …",
        options: ["they were.", "they was.", "they did."], answer: 0,
        hint: { en: "they → were; repeat it in the short answer.", ru: "they → were; повторите это в кратком ответе.", uz: "they → were; qisqa javobda takrorlang." },
        why: { en: "Were they…? — Yes, they were.", ru: "Were they…? — Yes, they were.", uz: "Were they…? — Yes, they were." },
      },
      {
        id: "a1-was-q4", kind: "order", instr: ORDER_Q,
        words: ["How", "was", "your", "holiday"], extra: ["were"],
        tr: { ru: "Как прошёл твой отпуск?", uz: "Ta’tiling qanday o‘tdi?" },
        hint: { en: "One holiday → was. One word is extra.", ru: "Один отпуск → was. Одно слово лишнее.", uz: "Bitta ta’til → was. Bitta so‘z ortiqcha." },
        why: { en: "How + was + your holiday? (holiday = it)", ru: "How + was + your holiday? (holiday = it)", uz: "How + was + your holiday? (holiday = it)" },
      },
      {
        id: "a1-was-q5", kind: "fix", instr: FIX,
        sentence: "My friends was at the cinema last night.", at: 2, answer: ["were"],
        hint: { en: "My friends = they.", ru: "My friends = they.", uz: "My friends = they." },
        why: { en: "My friends (they) were at the cinema last night.", ru: "My friends (they) were at the cinema last night.", uz: "My friends (they) were at the cinema last night." },
      },
    ],
  },
  {
    id: "a1-born", level: "a1", unit: "a1-u12", title: "Where were you born?",
    mins: 15, skills: ["speaking", "grammar", "vocabulary"],
    goal: {
      en: "You will be able to say where and when you were born, ask Where / When were you born?, say dates and years, and talk about your childhood with When I was a child…",
      ru: "Вы научитесь говорить, где и когда вы родились, спрашивать Where / When were you born?, называть даты и годы и рассказывать о детстве с помощью When I was a child…",
      uz: "Siz qayerda va qachon tug‘ilganingizni aytishni, Where / When were you born? deb so‘rashni, sana va yillarni aytishni hamda When I was a child… bilan bolaligingiz haqida gapirishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "I was born in…", ru: "I was born in… — я родился в…", uz: "I was born in… — men … da tug‘ilganman" },
        body: {
          en: "In English, born always comes with was or were: I was born, she was born, we were born. Your birth is in the past, so never say “I am born” or “I born”. Use in with a city, country, month or year, and on with a full date. To ask, put was / were before the person: Where were you born? When was your father born?",
          ru: "В английском born всегда употребляется с was или were: I was born, she was born, we were born. Рождение — в прошлом, поэтому никогда не говорите «I am born» или «I born». С городом, страной, месяцем или годом — in, с полной датой — on. В вопросе was / were ставится перед подлежащим: Where were you born? When was your father born?",
          uz: "Ingliz tilida born doim was yoki were bilan keladi: I was born, she was born, we were born. Tug‘ilish o‘tgan zamonda bo‘lgan, shuning uchun “I am born” yoki “I born” demang. O‘zbekcha “tug‘ilganman” hozirgi zamonga o‘xshab eshitilsa ham, inglizchada was born deyiladi. Shahar, mamlakat, oy yoki yil bilan in, to‘liq sana bilan on ishlatiladi. Savolda was / were egadan oldin keladi: Where were you born? When was your father born?",
        },
        rules: [
          { en: "I / he / she was born · you / we / they were born", ru: "I / he / she was born · you / we / they were born", uz: "I / he / she was born · you / we / they were born" },
          { en: "in + place / month / year: in Bukhara, in May, in 2008", ru: "in + место / месяц / год: in Bukhara, in May, in 2008", uz: "in + joy / oy / yil: in Bukhara, in May, in 2008" },
          { en: "on + date: on 5 May, on 12 March 2009", ru: "on + дата: on 5 May, on 12 March 2009", uz: "on + sana: on 5 May, on 12 March 2009" },
          { en: "? Where were you born? · When was she born? · Was he born in Moscow? — No, he wasn't.", ru: "? Where were you born? · When was she born? · Was he born in Moscow? — No, he wasn't.", uz: "? Where were you born? · When was she born? · Was he born in Moscow? — No, he wasn't." },
        ],
        pattern: "subject + was / were + born + in / on …",
      },
      {
        t: "explain",
        head: { en: "Dates, years and childhood", ru: "Даты, годы и детство", uz: "Sanalar, yillar va bolalik" },
        body: {
          en: "We write 5 May but say “the fifth of May” or “May the fifth”. Say years in two parts: 1998 = nineteen ninety-eight. From 2000 say two thousand: 2005 = two thousand and five; 2010 = twenty ten or two thousand and ten. To talk about your childhood, start with When I was a child… or When I was little… and use was / were: When I was a child, I was very shy. Strategy: answer, then add one more fact.",
          ru: "Пишем 5 May, а говорим «the fifth of May» или «May the fifth». Годы до 2000 читаем по две цифры: 1998 = nineteen ninety-eight. С 2000 года говорим two thousand: 2005 = two thousand and five; 2010 = twenty ten или two thousand and ten. Чтобы рассказать о детстве, начните с When I was a child… (когда я был ребёнком) или When I was little… и используйте was / were: When I was a child, I was very shy. Совет: ответьте и добавьте ещё один факт.",
          uz: "5 May deb yoziladi, lekin “the fifth of May” yoki “May the fifth” deb aytiladi. 2000-yilgacha bo‘lgan yillar ikki qismga bo‘lib o‘qiladi: 1998 = nineteen ninety-eight. 2000-yildan boshlab two thousand deyiladi: 2005 = two thousand and five; 2010 = twenty ten yoki two thousand and ten. Bolaligingiz haqida gapirish uchun When I was a child… (bolaligimda) yoki When I was little… bilan boshlang va was / were ishlating: When I was a child, I was very shy. Maslahat: javob bering va yana bitta ma’lumot qo‘shing.",
        },
        rules: [
          { en: "1999 — nineteen ninety-nine · 2007 — two thousand and seven · 2015 — twenty fifteen", ru: "1999 — nineteen ninety-nine · 2007 — two thousand and seven · 2015 — twenty fifteen", uz: "1999 — nineteen ninety-nine · 2007 — two thousand and seven · 2015 — twenty fifteen" },
          { en: "When I was a child / little / young, I was…", ru: "When I was a child / little / young, I was… — когда я был ребёнком / маленьким / молодым…", uz: "When I was a child / little / young, I was… — bolaligimda / kichikligimda / yoshligimda…" },
          { en: "Answer + one more fact: I was born in Termez, but now I live in Tashkent.", ru: "Ответ + ещё один факт: I was born in Termez, but now I live in Tashkent.", uz: "Javob + yana bir ma’lumot: I was born in Termez, but now I live in Tashkent." },
        ],
        pattern: "When I was a child, I was … · 5 May = the fifth of May",
      },
      {
        t: "examples",
        items: [
          { en: "I was born in Tashkent.", tr: { ru: "Я родился в Ташкенте.", uz: "Men Toshkentda tug‘ilganman." }, hl: "was born" },
          { en: "My father was born in a small village near Bukhara.", tr: { ru: "Мой папа родился в маленькой деревне под Бухарой.", uz: "Otam Buxoro yaqinidagi kichik qishloqda tug‘ilgan." }, hl: "was born in" },
          { en: "Where were you born? — In Samarkand.", tr: { ru: "Где ты родился? — В Самарканде.", uz: "Qayerda tug‘ilgansan? — Samarqandda." }, hl: "Where were you born?" },
          { en: "When were you born? — In 2008.", tr: { ru: "Когда ты родился? — В 2008 году.", uz: "Qachon tug‘ilgansan? — 2008-yilda." }, hl: "When were you born?" },
          {
            en: "She was born on 12 March 2009.", tr: { ru: "Она родилась 12 марта 2009 года.", uz: "U 2009-yil 12-martda tug‘ilgan." }, hl: "on 12 March",
            note: { en: "Full date → on. Say: on the twelfth of March.", ru: "Полная дата → on. Читаем: on the twelfth of March.", uz: "To‘liq sana → on. O‘qilishi: on the twelfth of March." },
          },
          { en: "My grandparents were born in Russia.", tr: { ru: "Мои бабушка и дедушка родились в России.", uz: "Buvi-bobom Rossiyada tug‘ilgan." }, hl: "were born" },
          {
            en: "Anna was born in Moscow in 1999.", tr: { ru: "Анна родилась в Москве в 1999 году.", uz: "Anna 1999-yilda Moskvada tug‘ilgan." }, hl: "in 1999",
            note: { en: "Say: nineteen ninety-nine.", ru: "Читаем: nineteen ninety-nine.", uz: "O‘qilishi: nineteen ninety-nine." },
          },
          { en: "Was your brother born in London? — No, he wasn't. He was born in Tashkent.", tr: { ru: "Твой брат родился в Лондоне? — Нет. Он родился в Ташкенте.", uz: "Akang Londonda tug‘ilganmi? — Yo‘q. U Toshkentda tug‘ilgan." }, hl: "Was your brother born" },
          { en: "When I was a child, I was very shy.", tr: { ru: "В детстве я был очень застенчивым.", uz: "Bolaligimda juda uyatchan edim." }, hl: "When I was a child" },
          { en: "When we were young, our house was near a river.", tr: { ru: "Когда мы были маленькими, наш дом стоял у реки.", uz: "Biz kichikligimizda uyimiz daryo yaqinida edi." }, hl: "When we were young" },
          { en: "My birthday is on the fifth of May.", tr: { ru: "Мой день рождения — пятого мая.", uz: "Mening tug‘ilgan kunim beshinchi mayda." }, hl: "the fifth of May" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "born", ipa: "/bɔːn/", pos: "adjective", def: { en: "be born = start your life; always with was / were", ru: "be born = появиться на свет; всегда с was / were", uz: "be born = dunyoga kelmoq; doim was / were bilan" }, tr: { ru: "рождённый", uz: "tug‘ilgan" }, ex: "I was born in 2007.", exTr: { ru: "Я родился в 2007 году.", uz: "Men 2007-yilda tug‘ilganman." } },
          { w: "birthday", ipa: "/ˈbɜːθ.deɪ/", pos: "noun", def: { en: "the day you were born, every year", ru: "день, когда вы родились, каждый год", uz: "har yili siz tug‘ilgan kun" }, tr: { ru: "день рождения", uz: "tug‘ilgan kun" }, ex: "When is your birthday?", exTr: { ru: "Когда у тебя день рождения?", uz: "Tug‘ilgan kuning qachon?" } },
          { w: "date", ipa: "/deɪt/", pos: "noun", def: { en: "the day, month and year", ru: "день, месяц и год", uz: "kun, oy va yil" }, tr: { ru: "дата", uz: "sana" }, ex: "What's the date today?", exTr: { ru: "Какое сегодня число?", uz: "Bugun nechanchi sana?" } },
          { w: "child", ipa: "/tʃaɪld/", pos: "noun", def: { en: "a young boy or girl; plural: children", ru: "мальчик или девочка; мн. ч.: children", uz: "o‘g‘il yoki qiz bola; ko‘plikda: children" }, tr: { ru: "ребёнок", uz: "bola" }, ex: "When I was a child, I was afraid of dogs.", exTr: { ru: "В детстве я боялся собак.", uz: "Bolaligimda itlardan qo‘rqardim." } },
          { w: "childhood", ipa: "/ˈtʃaɪld.hʊd/", pos: "noun", def: { en: "the time when you are a child", ru: "время, когда вы ребёнок", uz: "bola bo‘lgan vaqtingiz" }, tr: { ru: "детство", uz: "bolalik" }, ex: "My childhood was very happy.", exTr: { ru: "Моё детство было очень счастливым.", uz: "Bolaligim juda baxtli o‘tgan." } },
          { w: "village", ipa: "/ˈvɪl.ɪdʒ/", pos: "noun", def: { en: "a very small town in the country", ru: "очень маленький населённый пункт за городом", uz: "shahardan tashqaridagi juda kichik aholi punkti" }, tr: { ru: "деревня, село", uz: "qishloq" }, ex: "My mother was born in a village.", exTr: { ru: "Моя мама родилась в деревне.", uz: "Onam qishloqda tug‘ilgan." } },
          { w: "country", ipa: "/ˈkʌn.tri/", pos: "noun", def: { en: "a land with its own government, like Uzbekistan", ru: "страна со своим правительством, например Узбекистан", uz: "o‘z hukumatiga ega yurt, masalan O‘zbekiston" }, tr: { ru: "страна", uz: "mamlakat" }, ex: "Which country were you born in?", exTr: { ru: "В какой стране ты родился?", uz: "Qaysi mamlakatda tug‘ilgansan?" } },
          { w: "hospital", ipa: "/ˈhɒs.pɪ.təl/", pos: "noun", def: { en: "a place where doctors help ill people", ru: "место, где врачи лечат больных", uz: "shifokorlar bemorlarga yordam beradigan joy" }, tr: { ru: "больница", uz: "kasalxona" }, ex: "I was born in a hospital in Andijan.", exTr: { ru: "Я родился в больнице в Андижане.", uz: "Men Andijondagi kasalxonada tug‘ilganman." } },
          { w: "young", ipa: "/jʌŋ/", pos: "adjective", def: { en: "not old; at an early age", ru: "не старый; в раннем возрасте", uz: "qari emas; yosh paytida" }, tr: { ru: "молодой", uz: "yosh" }, ex: "When my father was young, he was a footballer.", exTr: { ru: "В молодости мой папа был футболистом.", uz: "Otam yoshligida futbolchi edi." } },
          { w: "shy", ipa: "/ʃaɪ/", pos: "adjective", def: { en: "quiet and nervous with new people", ru: "тихий и стеснительный с новыми людьми", uz: "yangi odamlar bilan jim va tortinchoq" }, tr: { ru: "застенчивый", uz: "uyatchan" }, ex: "She was shy at her new school.", exTr: { ru: "В новой школе она стеснялась.", uz: "U yangi maktabida uyatchan edi." } },
          { w: "naughty", ipa: "/ˈnɔː.ti/", pos: "adjective", def: { en: "(of a child) not doing what adults say", ru: "(о ребёнке) непослушный", uz: "(bola haqida) kattalarning gapiga kirmaydigan" }, tr: { ru: "непослушный", uz: "sho‘x" }, ex: "My little brother was very naughty.", exTr: { ru: "Мой младший брат был очень непослушным.", uz: "Ukam juda sho‘x edi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Sara", voice: "f", text: "Where are you from, Timur?", tr: { ru: "Откуда ты, Тимур?", uz: "Qayerdansan, Temur?" } },
          { who: "Timur", voice: "m", text: "I'm from Uzbekistan. I was born in Termez, but now I live in Tashkent.", tr: { ru: "Я из Узбекистана. Я родился в Термезе, но сейчас живу в Ташкенте.", uz: "Men O‘zbekistondanman. Termizda tug‘ilganman, lekin hozir Toshkentda yashayman." } },
          { who: "Sara", voice: "f", text: "When were you born?", tr: { ru: "Когда ты родился?", uz: "Qachon tug‘ilgansan?" } },
          { who: "Timur", voice: "m", text: "On the third of June, two thousand and seven. And you?", tr: { ru: "Третьего июня 2007 года. А ты?", uz: "2007-yil uchinchi iyunda. Sen-chi?" } },
          { who: "Sara", voice: "f", text: "I was born in London in 2008. But my mother was born in Moscow.", tr: { ru: "Я родилась в Лондоне в 2008 году. А мама родилась в Москве.", uz: "Men 2008-yilda Londonda tug‘ilganman. Onam esa Moskvada tug‘ilgan." } },
          { who: "Timur", voice: "m", text: "Really? So were you often in Russia?", tr: { ru: "Правда? Значит, ты часто бывала в России?", uz: "Rostdanmi? Demak, Rossiyada tez-tez bo‘lganmisan?" } },
          { who: "Sara", voice: "f", text: "Yes! When I was a child, I was there every summer with my grandmother.", tr: { ru: "Да! В детстве я каждое лето была там с бабушкой.", uz: "Ha! Bolaligimda har yozi buvim bilan o‘sha yerda bo‘lardim." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I am born in 2008.", right: "I was born in 2008.",
            why: { en: "Your birth is in the past: was born. Uzbek “tug‘ilganman” sounds like now, but English needs was.", ru: "Рождение — в прошлом: was born. Не путайте с настоящим временем.", uz: "Tug‘ilish o‘tgan zamonda: was born. “Tug‘ilganman” hozirgi zamonga o‘xshasa ham, inglizchada was kerak." },
          },
          {
            wrong: "I born in Samarkand.", right: "I was born in Samarkand.",
            why: { en: "born is not a verb on its own. It always needs was / were.", ru: "born — не самостоятельный глагол, ему всегда нужно was / were.", uz: "born mustaqil fe’l emas, unga doim was / were kerak." },
          },
          {
            wrong: "Where you were born?", right: "Where were you born?",
            why: { en: "In a question were goes before you.", ru: "В вопросе were стоит перед you.", uz: "So‘roq gapda were you dan oldin keladi." },
          },
          {
            wrong: "I was born at 2005.", right: "I was born in 2005.",
            why: { en: "Years and months take in: in 2005, in May.", ru: "С годами и месяцами — in: in 2005, in May.", uz: "Yil va oylar bilan in: in 2005, in May." },
          },
          {
            wrong: "She was born in 5 May.", right: "She was born on 5 May.",
            why: { en: "A date (day + month) takes on.", ru: "С датой (число + месяц) — on.", uz: "Sana (kun + oy) bilan on ishlatiladi." },
          },
          {
            wrong: "When I was child, I was shy.", right: "When I was a child, I was shy.",
            why: { en: "child is one person, so it needs a: a child. Russian and Uzbek have no articles — don't forget it in English.", ru: "child — один человек, поэтому нужен артикль a: a child. В русском артиклей нет — не забывайте его в английском.", uz: "child — bitta odam, shuning uchun a artikli kerak: a child. O‘zbek tilida artikl yo‘q — inglizchada uni unutmang." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-born-e1", kind: "mc", instr: CHOOSE,
          prompt: "I ___ born in Bukhara.",
          options: ["am", "was", "were"], answer: 1,
          wrong: {
            0: { en: "Your birth is in the past — was, not am.", ru: "Рождение — в прошлом: was, а не am.", uz: "Tug‘ilish o‘tgan zamonda: am emas, was." },
            2: { en: "I takes was.", ru: "С I — was.", uz: "I bilan was." },
          },
          hint: { en: "I + past of be + born.", ru: "I + прошедшее от be + born.", uz: "I + be ning o‘tgan zamoni + born." },
          why: { en: "I was born in Bukhara.", ru: "I was born in Bukhara.", uz: "I was born in Bukhara." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-born-e2", kind: "mc", instr: CHOOSE,
          prompt: "My parents ___ born in Tashkent.",
          options: ["was", "were", "are"], answer: 1,
          wrong: {
            0: { en: "My parents = they → were.", ru: "My parents = they → were.", uz: "My parents = they → were." },
            2: { en: "Born is always in the past: were born.", ru: "Born — всегда в прошлом: were born.", uz: "born doim o‘tgan zamonda: were born." },
          },
          hint: { en: "parents = they.", ru: "parents = they.", uz: "parents = they." },
          why: { en: "They were born → My parents were born in Tashkent.", ru: "They were born → My parents were born in Tashkent.", uz: "They were born → My parents were born in Tashkent." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-born-e3", kind: "fill",
          instr: { en: "Write was or were.", ru: "Впишите was или were.", uz: "was yoki were ni yozing." },
          prompt: "Where ___ you born? — In Moscow.",
          answer: ["were"],
          tr: { ru: "Где ты родился? — В Москве.", uz: "Qayerda tug‘ilgansan? — Moskvada." },
          hint: { en: "you → ?", ru: "you → ?", uz: "you → ?" },
          why: { en: "Where were you born? — you takes were.", ru: "Where were you born? — с you всегда were.", uz: "Where were you born? — you bilan were." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-born-e4", kind: "fill",
          instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushib qolgan predlogni yozing." },
          prompt: "She was born ___ 2010.",
          answer: ["in"],
          tr: { ru: "Она родилась в 2010 году.", uz: "U 2010-yilda tug‘ilgan." },
          hint: { en: "A year.", ru: "Это год.", uz: "Bu yil." },
          why: { en: "in + year: in 2010.", ru: "in + год: in 2010.", uz: "in + yil: in 2010." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-born-e5", kind: "fill",
          instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushib qolgan predlogni yozing." },
          prompt: "Tom was born ___ 21 July.",
          answer: ["on"],
          tr: { ru: "Том родился 21 июля.", uz: "Tom 21-iyulda tug‘ilgan." },
          hint: { en: "A day and a month = a date.", ru: "Число и месяц = дата.", uz: "Kun va oy = sana." },
          why: { en: "on + date: on 21 July (the twenty-first of July).", ru: "on + дата: on 21 July (the twenty-first of July).", uz: "on + sana: on 21 July (the twenty-first of July)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-born-e6", kind: "order", instr: ORDER_Q,
          words: ["Where", "were", "you", "born"], extra: ["did"],
          tr: { ru: "Где ты родился?", uz: "Qayerda tug‘ilgansan?" },
          hint: { en: "Where + were + you + born. One word is extra.", ru: "Where + were + you + born. Одно слово лишнее.", uz: "Where + were + you + born. Bitta so‘z ortiqcha." },
          why: { en: "Where were you born? — no did with was / were.", ru: "Where were you born? — с was / were did не нужен.", uz: "Where were you born? — was / were bilan did kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-born-e7", kind: "order", instr: ORDER_Q,
          words: ["When", "was", "your", "grandfather", "born"], extra: ["is"],
          tr: { ru: "Когда родился твой дедушка?", uz: "Bobong qachon tug‘ilgan?" },
          hint: { en: "When + was + … + born. One word is extra.", ru: "When + was + … + born. Одно слово лишнее.", uz: "When + was + … + born. Bitta so‘z ortiqcha." },
          why: { en: "When was your grandfather born? — born goes with was, not is.", ru: "When was your grandfather born? — born употребляется с was, а не is.", uz: "When was your grandfather born? — born is bilan emas, was bilan keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-born-e8", kind: "match",
          instr: { en: "Match the years with how we say them.", ru: "Соедините годы с тем, как их читают.", uz: "Yillarni ularning o‘qilishi bilan moslang." },
          pairs: [
            { en: "1999", m: { en: "nineteen ninety-nine", ru: "nineteen ninety-nine", uz: "nineteen ninety-nine" } },
            { en: "2005", m: { en: "two thousand and five", ru: "two thousand and five", uz: "two thousand and five" } },
            { en: "1986", m: { en: "nineteen eighty-six", ru: "nineteen eighty-six", uz: "nineteen eighty-six" } },
            { en: "2015", m: { en: "twenty fifteen", ru: "twenty fifteen", uz: "twenty fifteen" } },
            { en: "2008", m: { en: "two thousand and eight", ru: "two thousand and eight", uz: "two thousand and eight" } },
          ],
          hint: { en: "Before 2000: two numbers. 2001–2009: two thousand and…", ru: "До 2000 — два числа. 2001–2009: two thousand and…", uz: "2000-yilgacha — ikki son. 2001–2009: two thousand and…" },
          why: { en: "1999 = nineteen ninety-nine; 2005 = two thousand and five; 2015 = twenty fifteen (or two thousand and fifteen).", ru: "1999 = nineteen ninety-nine; 2005 = two thousand and five; 2015 = twenty fifteen (или two thousand and fifteen).", uz: "1999 = nineteen ninety-nine; 2005 = two thousand and five; 2015 = twenty fifteen (yoki two thousand and fifteen)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-born-e9", kind: "fix", instr: FIX,
          sentence: "I am born in a small village.", at: 1, answer: ["was"],
          hint: { en: "Is your birth now or in the past?", ru: "Рождение — сейчас или в прошлом?", uz: "Tug‘ilish hozirmi yoki o‘tgan zamondami?" },
          why: { en: "I was born in a small village. Never “I am born”.", ru: "I was born in a small village. Никогда не «I am born».", uz: "I was born in a small village. Hech qachon “I am born” emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-born-e10", kind: "fix", instr: FIX,
          sentence: "Where was your parents born?", at: 1, answer: ["were"],
          hint: { en: "your parents = they.", ru: "your parents = they.", uz: "your parents = they." },
          why: { en: "Where were your parents born? — they takes were.", ru: "Where were your parents born? — с they нужно were.", uz: "Where were your parents born? — they bilan were." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-born-e11", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I was born in 2007.", "I born in Tashkent.", "Where were you born?", "She is born on 1 May.", "My brother was born in a hospital in Moscow."], answer: [0, 2, 4],
          hint: { en: "born needs was / were.", ru: "born нужно was / were.", uz: "born ga was / were kerak." },
          why: { en: "I was born, Where were you born?, My brother was born — correct. “I born” has no was; “She is born” must be “She was born”.", ru: "I was born, Where were you born?, My brother was born — верно. В «I born» нет was; «She is born» должно быть «She was born».", uz: "I was born, Where were you born?, My brother was born — to‘g‘ri. “I born” da was yo‘q; “She is born” o‘rniga “She was born” bo‘lishi kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-born-e12", kind: "mc", instr: CHOOSE,
          prompt: "When I was a child, I ___ very naughty.",
          options: ["am", "was", "were"], answer: 1,
          hint: { en: "Childhood is the past; I → ?", ru: "Детство — это прошлое; I → ?", uz: "Bolalik — o‘tgan zamon; I → ?" },
          why: { en: "When I was a child, I was very naughty.", ru: "When I was a child, I was very naughty. — В детстве я был очень непослушным.", uz: "When I was a child, I was very naughty. — Bolaligimda juda sho‘x edim." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-born-e13", kind: "listen", instr: LISTEN,
          say: "Hello, I'm Olga. I was born in Kazan, but now I live in Moscow.",
          prompt: "Where was Olga born?",
          options: ["In Moscow", "In Kazan", "In Tashkent"], answer: 1,
          wrong: { 0: { en: "She lives in Moscow now, but she was born in Kazan.", ru: "Сейчас она живёт в Москве, а родилась в Казани.", uz: "Hozir u Moskvada yashaydi, lekin Qozonda tug‘ilgan." } },
          hint: { en: "Listen for “I was born in…”.", ru: "Слушайте “I was born in…”.", uz: "“I was born in…” ga quloq soling." },
          why: { en: "“I was born in Kazan.”", ru: "“I was born in Kazan.” — я родилась в Казани.", uz: "“I was born in Kazan.” — men Qozonda tug‘ilganman." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-born-e14", kind: "listen", instr: LISTEN,
          say: "My birthday is on the twentieth of October. I was born in two thousand and nine.",
          prompt: "When was the speaker born?",
          options: ["20 October 2009", "2 October 2009", "20 October 2019"], answer: 0,
          wrong: {
            1: { en: "twentieth = 20th, not 2nd (second).", ru: "twentieth = 20-е, а не 2-е (second).", uz: "twentieth = 20-, 2- (second) emas." },
            2: { en: "two thousand and nine = 2009.", ru: "two thousand and nine = 2009.", uz: "two thousand and nine = 2009." },
          },
          hint: { en: "Listen to the day and the year.", ru: "Слушайте число и год.", uz: "Kun va yilga quloq soling." },
          why: { en: "the twentieth of October + two thousand and nine = 20 October 2009.", ru: "the twentieth of October + two thousand and nine = 20 октября 2009 года.", uz: "the twentieth of October + two thousand and nine = 2009-yil 20-oktabr." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-born-e15", kind: "dict", instr: DICT,
          say: "When were you born?",
          answer: ["When were you born?"],
          hint: { en: "Four words: a question.", ru: "Четыре слова, вопрос.", uz: "To‘rt so‘z, savol." },
          why: { en: "When were you born? — were before you.", ru: "When were you born? — were перед you.", uz: "When were you born? — were you dan oldin." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-born-e16", kind: "fill",
          instr: { en: "Write was or were.", ru: "Впишите was или were.", uz: "was yoki were ni yozing." },
          prompt: "When we ___ children, our house was near a park.",
          answer: ["were"],
          tr: { ru: "Когда мы были детьми, наш дом был рядом с парком.", uz: "Biz bolaligimizda uyimiz bog‘ yaqinida edi." },
          hint: { en: "we → ?", ru: "we → ?", uz: "we → ?" },
          why: { en: "When we were children… — we takes were.", ru: "When we were children… — с we нужно were.", uz: "When we were children… — we bilan were." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Read Dilnoza's part aloud. Then do it again with your own answers: your city, your date of birth, and what you were like as a child.",
          ru: "Прочитайте вслух реплики Дилнозы. Потом повторите, отвечая о себе: ваш город, дата рождения и каким вы были в детстве.",
          uz: "Dilnozaning gaplarini ovoz chiqarib o‘qing. Keyin o‘zingiz haqingizda javob bering: shahringiz, tug‘ilgan sanangiz va bolaligingizda qanday bo‘lganingiz.",
        },
        lines: [
          { who: "Tom", voice: "m", text: "Where were you born, Dilnoza?", tr: { ru: "Где ты родилась, Дилноза?", uz: "Qayerda tug‘ilgansan, Dilnoza?" } },
          { who: "Dilnoza", voice: "f", text: "I was born in Namangan.", tr: { ru: "Я родилась в Намангане.", uz: "Men Namanganda tug‘ilganman." } },
          { who: "Tom", voice: "m", text: "And when were you born?", tr: { ru: "А когда ты родилась?", uz: "Qachon tug‘ilgansan?" } },
          { who: "Dilnoza", voice: "f", text: "On the fourteenth of February, two thousand and eight.", tr: { ru: "Четырнадцатого февраля 2008 года.", uz: "2008-yil o‘n to‘rtinchi fevralda." } },
          { who: "Tom", voice: "m", text: "What were you like as a child?", tr: { ru: "Какой ты была в детстве?", uz: "Bolaligingda qanaqa eding?" } },
          { who: "Dilnoza", voice: "f", text: "I was quiet and a bit shy, but I was very good at school.", tr: { ru: "Я была тихой и немного застенчивой, но очень хорошо училась.", uz: "Jimgina va biroz uyatchan edim, lekin maktabda juda yaxshi o‘qirdim." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about you and one person in your family. Where and when were you born? Where and when was he / she born? What were you like when you were a child?",
          ru: "Напишите о себе и одном члене семьи. Где и когда вы родились? Где и когда родился он / она? Каким вы были в детстве?",
          uz: "O‘zingiz va oilangizdagi bitta odam haqida yozing. Qayerda va qachon tug‘ilgansiz? U qayerda va qachon tug‘ilgan? Bolaligingizda qanday edingiz?",
        },
        tips: [
          { en: "Always was / were + born.", ru: "Всегда was / were + born.", uz: "Doim was / were + born." },
          { en: "in + city / year, on + date.", ru: "in + город / год, on + дата.", uz: "in + shahar / yil, on + sana." },
          { en: "Use When I was a child… for your childhood.", ru: "Для детства используйте When I was a child…", uz: "Bolalik haqida When I was a child… dan foydalaning." },
        ],
        model: "I was born in Fergana on 9 April 2008. My grandmother was born in a small village near Kokand in 1955. When I was a child, I was very naughty, and my grandmother was always with me. Her house was big, and her garden was full of flowers.",
        modelTr: {
          ru: "Я родился в Фергане 9 апреля 2008 года. Моя бабушка родилась в маленькой деревне под Кокандом в 1955 году. В детстве я был очень непослушным, и бабушка всегда была со мной. Её дом был большим, а сад — полон цветов.",
          uz: "Men 2008-yil 9-aprelda Farg‘onada tug‘ilganman. Buvim 1955-yilda Qo‘qon yaqinidagi kichik qishloqda tug‘ilgan. Bolaligimda juda sho‘x edim, buvim esa doim yonimda edi. Uning uyi katta, bog‘i esa gullarga to‘la edi.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-born-q1", kind: "mc",
        instr: { en: "Choose the correct sentence.", ru: "Выберите правильное предложение.", uz: "To‘g‘ri gapni tanlang." },
        prompt: "Which sentence is correct?",
        options: ["I am born in 2009.", "I was born in 2009.", "I born in 2009."], answer: 1,
        hint: { en: "born + was / were.", ru: "born + was / were.", uz: "born + was / were." },
        why: { en: "I was born in 2009. Birth is in the past.", ru: "I was born in 2009. Рождение — в прошлом.", uz: "I was born in 2009. Tug‘ilish o‘tgan zamonda." },
      },
      {
        id: "a1-born-q2", kind: "fill",
        instr: { en: "Write was or were.", ru: "Впишите was или were.", uz: "was yoki were ni yozing." },
        prompt: "When ___ your mother born?",
        answer: ["was"],
        tr: { ru: "Когда родилась твоя мама?", uz: "Onang qachon tug‘ilgan?" },
        hint: { en: "your mother = she.", ru: "your mother = she.", uz: "your mother = she." },
        why: { en: "she → was: When was your mother born?", ru: "she → was: When was your mother born?", uz: "she → was: When was your mother born?" },
      },
      {
        id: "a1-born-q3", kind: "mc", instr: CHOOSE,
        prompt: "He was born ___ 3 April.",
        options: ["in", "on", "at"], answer: 1,
        hint: { en: "A date.", ru: "Это дата.", uz: "Bu sana." },
        why: { en: "on + date: on 3 April.", ru: "on + дата: on 3 April.", uz: "on + sana: on 3 April." },
      },
      {
        id: "a1-born-q4", kind: "order", instr: ORDER_Q,
        words: ["Where", "was", "your", "father", "born"],
        tr: { ru: "Где родился твой папа?", uz: "Otang qayerda tug‘ilgan?" },
        hint: { en: "Where + was + …?", ru: "Where + was + …?", uz: "Where + was + …?" },
        why: { en: "Where was your father born?", ru: "Where was your father born?", uz: "Where was your father born?" },
      },
      {
        id: "a1-born-q5", kind: "listen", instr: LISTEN,
        say: "My grandparents were born in a village, but my parents were born in the city.",
        prompt: "Who was born in a village?",
        options: ["The speaker's parents", "The speaker's grandparents", "The speaker"], answer: 1,
        hint: { en: "Listen to the first half.", ru: "Слушайте первую половину.", uz: "Birinchi yarmini tinglang." },
        why: { en: "“My grandparents were born in a village.”", ru: "“My grandparents were born in a village.” — бабушка и дедушка родились в деревне.", uz: "“My grandparents were born in a village.” — buvi-bobosi qishloqda tug‘ilgan." },
      },
    ],
  },
  {
    id: "a1-past-reg", level: "a1", unit: "a1-u12", title: "Past Simple: regular verbs (intro)",
    mins: 20, skills: ["grammar", "pronunciation", "writing"],
    goal: {
      en: "You will be able to talk about finished actions in the past with regular verbs (worked, lived, stopped, studied, played), spell the -ed ending correctly and say it as /t/, /d/ or /ɪd/.",
      ru: "Вы научитесь рассказывать о завершённых действиях в прошлом с правильными глаголами (worked, lived, stopped, studied, played), правильно писать окончание -ed и произносить его как /t/, /d/ или /ɪd/.",
      uz: "Siz to‘g‘ri fe’llar (worked, lived, stopped, studied, played) yordamida o‘tmishda tugagan ishlar haqida gapirishni, -ed qo‘shimchasini to‘g‘ri yozishni va uni /t/, /d/ yoki /ɪd/ deb talaffuz qilishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Verb + -ed for the past", ru: "Глагол + -ed для прошлого", uz: "O‘tgan zamon uchun fe’l + -ed" },
        body: {
          en: "We use the Past Simple for finished actions in the past: I worked yesterday. Regular verbs add -ed. The form is the SAME for every person: I worked, she worked, they worked — no -s, and no was / were before it. Four spelling rules: most verbs add -ed; verbs ending in -e add only -d; short verbs ending consonant–vowel–consonant double the last letter; consonant + y changes to -ied.",
          ru: "Past Simple используется для завершённых действий в прошлом: I worked yesterday. Правильные глаголы получают окончание -ed. Форма ОДИНАКОВАЯ для всех лиц: I worked, she worked, they worked — без -s и без was / were перед глаголом. Четыре правила написания: большинство глаголов + -ed; на -e — только -d; короткие глаголы «согласная–гласная–согласная» удваивают последнюю букву; согласная + y → -ied.",
          uz: "Past Simple o‘tmishda tugagan ishlar uchun ishlatiladi: I worked yesterday. To‘g‘ri fe’llarga -ed qo‘shiladi. Shakl barcha shaxslar uchun BIR XIL: I worked, she worked, they worked — -s ham, oldida was / were ham yo‘q. Yozilishning to‘rt qoidasi: ko‘p fe’llarga -ed qo‘shiladi; -e bilan tugasa, faqat -d; undosh–unli–undosh bilan tugaydigan qisqa fe’llarda oxirgi harf ikkilanadi; undosh + y → -ied.",
        },
        rules: [
          { en: "work → worked · play → played · watch → watched", ru: "work → worked · play → played · watch → watched", uz: "work → worked · play → played · watch → watched" },
          { en: "-e → +d: live → lived · like → liked · arrive → arrived", ru: "-e → +d: live → lived · like → liked · arrive → arrived", uz: "-e → +d: live → lived · like → liked · arrive → arrived" },
          { en: "consonant–vowel–consonant → double: stop → stopped · plan → planned", ru: "согласная–гласная–согласная → удвоение: stop → stopped · plan → planned", uz: "undosh–unli–undosh → ikkilanadi: stop → stopped · plan → planned" },
          { en: "consonant + y → -ied: study → studied · try → tried. But vowel + y → -ed: play → played · stay → stayed", ru: "согласная + y → -ied: study → studied · try → tried. Но гласная + y → -ed: play → played · stay → stayed", uz: "undosh + y → -ied: study → studied · try → tried. Lekin unli + y → -ed: play → played · stay → stayed" },
        ],
        pattern: "subject + verb-ed (the same for I, you, he, she, it, we, they)",
      },
      {
        t: "explain",
        head: { en: "How to say -ed: /t/, /d/ or /ɪd/", ru: "Как произносить -ed: /t/, /d/ или /ɪd/", uz: "-ed qanday aytiladi: /t/, /d/ yoki /ɪd/" },
        body: {
          en: "The -ed ending has three sounds. After voiceless sounds like p, k, s, sh, ch, f it sounds like /t/: worked, stopped, watched. After voiced sounds and vowels it sounds like /d/: played, lived, cleaned. Only after t and d it is an extra syllable /ɪd/: wanted, visited, needed. So “worked” is one syllable — don't say “work-ed”.",
          ru: "Окончание -ed звучит тремя способами. После глухих звуков p, k, s, sh, ch, f — как /t/: worked, stopped, watched. После звонких звуков и гласных — как /d/: played, lived, cleaned. Только после t и d появляется лишний слог /ɪd/: wanted, visited, needed. Поэтому worked — один слог, не говорите «ворк-ед».",
          uz: "-ed qo‘shimchasi uch xil eshitiladi. p, k, s, sh, ch, f kabi jarangsiz tovushlardan keyin /t/: worked, stopped, watched. Jarangli tovush va unlilardan keyin /d/: played, lived, cleaned. Faqat t va d dan keyin qo‘shimcha bo‘g‘in /ɪd/ paydo bo‘ladi: wanted, visited, needed. Demak, worked — bitta bo‘g‘in, “vork-ed” demang.",
        },
        rules: [
          { en: "/t/ — worked, stopped, watched, washed, helped", ru: "/t/ — worked, stopped, watched, washed, helped", uz: "/t/ — worked, stopped, watched, washed, helped" },
          { en: "/d/ — played, lived, cleaned, called, stayed", ru: "/d/ — played, lived, cleaned, called, stayed", uz: "/d/ — played, lived, cleaned, called, stayed" },
          { en: "/ɪd/ (extra syllable) — only after t or d: wanted, visited, needed, started", ru: "/ɪd/ (лишний слог) — только после t или d: wanted, visited, needed, started", uz: "/ɪd/ (qo‘shimcha bo‘g‘in) — faqat t yoki d dan keyin: wanted, visited, needed, started" },
        ],
        pattern: "/t/ worked · /d/ played · /ɪd/ wanted",
      },
      {
        t: "explain",
        head: { en: "A first look: didn't and Did…?", ru: "Первое знакомство: didn't и Did…?", uz: "Birinchi tanishuv: didn't va Did…?" },
        body: {
          en: "In this lesson we practise positive sentences. Here is a small preview: negatives use didn't + the base verb (no -ed): I didn't work yesterday. Questions use Did + subject + base verb: Did you watch the match? — Yes, I did. You will study these fully in level A2. Use the Past Simple with past time words: yesterday, last week, three days ago, in 2019. Don't use it for now or every day — that is the Present Simple.",
          ru: "В этом уроке мы тренируем утвердительные предложения. Небольшой анонс: отрицание — didn't + глагол в начальной форме (без -ed): I didn't work yesterday. Вопрос — Did + подлежащее + начальная форма: Did you watch the match? — Yes, I did. Подробно это изучается на уровне A2. Past Simple употребляется со словами прошлого: yesterday, last week, three days ago, in 2019. Не используйте его для «сейчас» или «каждый день» — это Present Simple.",
          uz: "Bu darsda bo‘lishli gaplarni mashq qilamiz. Kichik oldindan tanishuv: inkor gap — didn't + fe’lning asosiy shakli (-ed siz): I didn't work yesterday. So‘roq gap — Did + ega + asosiy shakl: Did you watch the match? — Yes, I did. Bularni A2 darajasida to‘liq o‘rganasiz. Past Simple o‘tmish so‘zlari bilan ishlatiladi: yesterday, last week, three days ago, in 2019. Hozir yoki har kuni bo‘ladigan ishlar uchun ishlatilmaydi — bu Present Simple.",
        },
        rules: [
          { en: "− I didn't work. (NOT I didn't worked.) — more in A2", ru: "− I didn't work. (НЕ I didn't worked.) — подробнее на A2", uz: "− I didn't work. (I didn't worked — XATO.) — batafsil A2 da" },
          { en: "? Did you play? — Yes, I did. / No, I didn't. — more in A2", ru: "? Did you play? — Yes, I did. / No, I didn't. — подробнее на A2", uz: "? Did you play? — Yes, I did. / No, I didn't. — batafsil A2 da" },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "I worked in a shop last summer.", tr: { ru: "Прошлым летом я работал в магазине.", uz: "O‘tgan yozda men do‘konda ishladim." }, hl: "worked" },
          { en: "She lived in London in 2019.", tr: { ru: "В 2019 году она жила в Лондоне.", uz: "2019-yilda u Londonda yashagan." }, hl: "lived" },
          {
            en: "The bus stopped near the bazaar.", tr: { ru: "Автобус остановился возле базара.", uz: "Avtobus bozor yonida to‘xtadi." }, hl: "stopped",
            note: { en: "stop → stopped: the p is doubled.", ru: "stop → stopped: буква p удваивается.", uz: "stop → stopped: p harfi ikkilanadi." },
          },
          {
            en: "My brother studied English two years ago.", tr: { ru: "Мой брат изучал английский два года назад.", uz: "Akam ikki yil oldin ingliz tilini o‘rgangan." }, hl: "studied",
            note: { en: "study → studied: consonant + y → -ied.", ru: "study → studied: согласная + y → -ied.", uz: "study → studied: undosh + y → -ied." },
          },
          {
            en: "We played football yesterday.", tr: { ru: "Вчера мы играли в футбол.", uz: "Kecha biz futbol o‘ynadik." }, hl: "played",
            note: { en: "play → played: vowel + y, so just -ed.", ru: "play → played: гласная + y, поэтому просто -ed.", uz: "play → played: unli + y, shuning uchun faqat -ed." },
          },
          { en: "They watched a film last night.", tr: { ru: "Вчера вечером они смотрели фильм.", uz: "Kecha kechqurun ular film ko‘rishdi." }, hl: "watched" },
          { en: "Aziz cleaned his room on Saturday.", tr: { ru: "В субботу Азиз убрал свою комнату.", uz: "Aziz shanba kuni xonasini yig‘ishtirdi." }, hl: "cleaned" },
          { en: "I visited my grandmother last weekend.", tr: { ru: "В прошлые выходные я навестил бабушку.", uz: "O‘tgan dam olish kunlari buvimni ko‘rgani bordim." }, hl: "visited" },
          { en: "Madina wanted a new phone.", tr: { ru: "Мадина хотела новый телефон.", uz: "Madina yangi telefon xohlardi." }, hl: "wanted" },
          {
            en: "I didn't work yesterday.", tr: { ru: "Вчера я не работал.", uz: "Kecha men ishlamadim." }, hl: "didn't work",
            note: { en: "Preview: after didn't, no -ed. More in A2.", ru: "Анонс: после didn't — без -ed. Подробнее на A2.", uz: "Oldindan tanishuv: didn't dan keyin -ed yo‘q. Batafsil A2 da." },
          },
          { en: "Did you watch the match? — Yes, I did.", tr: { ru: "Ты смотрел матч? — Да.", uz: "O‘yinni ko‘rdingmi? — Ha." }, hl: "Did you watch" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "visit", ipa: "/ˈvɪz.ɪt/", pos: "verb", def: { en: "go to see a person or a place", ru: "пойти к человеку или в какое-то место", uz: "biror odam yoki joyni ko‘rgani bormoq" }, tr: { ru: "навещать, посещать", uz: "ko‘rgani bormoq" }, ex: "We visited the Registan last year.", exTr: { ru: "В прошлом году мы посетили Регистан.", uz: "O‘tgan yili Registonni ziyorat qildik." } },
          { w: "stay", ipa: "/steɪ/", pos: "verb", def: { en: "not go away; be in a place for some time", ru: "не уходить; находиться где-то какое-то время", uz: "ketmaslik; bir joyda biroz vaqt bo‘lmoq" }, tr: { ru: "оставаться", uz: "qolmoq" }, ex: "I stayed at home on Sunday.", exTr: { ru: "В воскресенье я остался дома.", uz: "Yakshanba kuni uyda qoldim." } },
          { w: "cook", ipa: "/kʊk/", pos: "verb", def: { en: "make food hot and ready to eat", ru: "готовить еду", uz: "ovqat tayyorlamoq" }, tr: { ru: "готовить", uz: "pishirmoq" }, ex: "My dad cooked plov for us.", exTr: { ru: "Папа приготовил нам плов.", uz: "Dadam bizga palov pishirdi." } },
          { w: "clean", ipa: "/kliːn/", pos: "verb", def: { en: "take away dirt", ru: "убирать грязь", uz: "kirni ketkazmoq" }, tr: { ru: "убирать, чистить", uz: "tozalamoq" }, ex: "She cleaned the kitchen.", exTr: { ru: "Она убрала кухню.", uz: "U oshxonani tozaladi." } },
          { w: "walk", ipa: "/wɔːk/", pos: "verb", def: { en: "move on your feet", ru: "передвигаться пешком", uz: "piyoda yurmoq" }, tr: { ru: "идти пешком, гулять", uz: "piyoda yurmoq" }, ex: "We walked to the park.", exTr: { ru: "Мы пошли пешком в парк.", uz: "Biz bog‘gacha piyoda bordik." } },
          { w: "start", ipa: "/stɑːt/", pos: "verb", def: { en: "begin", ru: "начинать", uz: "boshlamoq" }, tr: { ru: "начинать", uz: "boshlamoq" }, ex: "The lesson started at nine.", exTr: { ru: "Урок начался в девять.", uz: "Dars soat to‘qqizda boshlandi." } },
          { w: "finish", ipa: "/ˈfɪn.ɪʃ/", pos: "verb", def: { en: "come to the end of something", ru: "дойти до конца чего-то", uz: "biror ishni oxiriga yetkazmoq" }, tr: { ru: "заканчивать", uz: "tugatmoq" }, ex: "I finished my homework at six.", exTr: { ru: "Я закончил домашнее задание в шесть.", uz: "Uy vazifamni soat oltida tugatdim." } },
          { w: "travel", ipa: "/ˈtræv.əl/", pos: "verb", def: { en: "go to other places, often far away", ru: "ездить в другие места, часто далеко", uz: "boshqa, ko‘pincha uzoq joylarga bormoq" }, tr: { ru: "путешествовать", uz: "sayohat qilmoq" }, ex: "They travelled to Turkey in 2022.", exTr: { ru: "В 2022 году они ездили в Турцию.", uz: "2022-yilda ular Turkiyaga sayohat qilishdi." } },
          { w: "wait", ipa: "/weɪt/", pos: "verb", def: { en: "stay until something happens", ru: "оставаться, пока что-то не произойдёт", uz: "biror narsa bo‘lguncha turmoq" }, tr: { ru: "ждать", uz: "kutmoq" }, ex: "We waited for the bus for twenty minutes.", exTr: { ru: "Мы ждали автобус двадцать минут.", uz: "Avtobusni yigirma daqiqa kutdik." } },
          { w: "help", ipa: "/help/", pos: "verb", def: { en: "do something for someone to make it easier", ru: "делать что-то для другого, чтобы ему было легче", uz: "kimgadir ishini yengillatish uchun biror narsa qilmoq" }, tr: { ru: "помогать", uz: "yordam bermoq" }, ex: "I helped my mother in the garden.", exTr: { ru: "Я помог маме в саду.", uz: "Bog‘da onamga yordam berdim." } },
          { w: "call", ipa: "/kɔːl/", pos: "verb", def: { en: "speak to someone on the phone", ru: "говорить с кем-то по телефону", uz: "kim bilandir telefonda gaplashmoq" }, tr: { ru: "звонить", uz: "qo‘ng‘iroq qilmoq" }, ex: "Olga called me last night.", exTr: { ru: "Ольга позвонила мне вчера вечером.", uz: "Olga kecha kechqurun menga qo‘ng‘iroq qildi." } },
          { w: "try", ipa: "/traɪ/", pos: "verb", def: { en: "do or taste something for the first time", ru: "сделать или попробовать что-то впервые", uz: "biror narsani birinchi marta qilib yoki tatib ko‘rmoq" }, tr: { ru: "пробовать", uz: "tatib / sinab ko‘rmoq" }, ex: "Tom tried somsa in Tashkent.", exTr: { ru: "Том попробовал самсу в Ташкенте.", uz: "Tom Toshkentda somsa tatib ko‘rdi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Anna", voice: "f", text: "Hi, Tom! How was your weekend?", tr: { ru: "Привет, Том! Как прошли выходные?", uz: "Salom, Tom! Dam olish kunlaring qanday o‘tdi?" } },
          { who: "Tom", voice: "m", text: "It was great. I visited my friends in Samarkand. We walked around the Registan.", tr: { ru: "Отлично. Я навестил друзей в Самарканде. Мы гуляли по Регистану.", uz: "Zo‘r o‘tdi. Samarqanddagi do‘stlarimni ko‘rgani bordim. Registon atrofida sayr qildik." } },
          { who: "Anna", voice: "f", text: "Nice! I stayed at home. I cleaned the flat and cooked plov.", tr: { ru: "Здорово! А я осталась дома. Убрала квартиру и приготовила плов.", uz: "Zo‘r! Men uyda qoldim. Kvartirani yig‘ishtirdim va palov pishirdim." } },
          { who: "Tom", voice: "m", text: "Plov? Was it good?", tr: { ru: "Плов? Вкусный получился?", uz: "Palov? Mazali chiqdimi?" } },
          { who: "Anna", voice: "f", text: "Yes! My family loved it. Then we watched a film together.", tr: { ru: "Да! Моей семье очень понравилось. Потом мы вместе смотрели фильм.", uz: "Ha! Oilamga juda yoqdi. Keyin birga film ko‘rdik." } },
          { who: "Tom", voice: "m", text: "Sounds like a perfect Sunday!", tr: { ru: "Похоже на идеальное воскресенье!", uz: "Ajoyib yakshanba bo‘lganga o‘xshaydi!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I was worked yesterday.", right: "I worked yesterday.",
            why: { en: "Past Simple is just verb + -ed. Don't add was before it.", ru: "Past Simple — это просто глагол + -ed. Was перед ним не нужен.", uz: "Past Simple — bu shunchaki fe’l + -ed. Undan oldin was kerak emas." },
          },
          {
            wrong: "Yesterday I visit my aunt.", right: "Yesterday I visited my aunt.",
            why: { en: "yesterday = past, so the verb needs -ed. Russian and Uzbek show the past in the verb too: «навестил», “bordim”.", ru: "yesterday — прошлое, значит, глаголу нужно -ed. В русском тоже: «навещаю» → «навестил».", uz: "yesterday — o‘tgan zamon, demak fe’lga -ed kerak. O‘zbek tilida ham: “boraman” → “bordim”." },
          },
          {
            wrong: "She studyed English.", right: "She studied English.",
            why: { en: "consonant + y → -ied: study → studied.", ru: "согласная + y → -ied: study → studied.", uz: "undosh + y → -ied: study → studied." },
          },
          {
            wrong: "We stoped at the shop.", right: "We stopped at the shop.",
            why: { en: "stop ends consonant–vowel–consonant, so double the p: stopped.", ru: "stop оканчивается на «согласная–гласная–согласная», поэтому p удваивается: stopped.", uz: "stop undosh–unli–undosh bilan tugaydi, shuning uchun p ikkilanadi: stopped." },
          },
          {
            wrong: "He plaied tennis.", right: "He played tennis.",
            why: { en: "vowel + y → just -ed: play → played, stay → stayed.", ru: "гласная + y → просто -ed: play → played, stay → stayed.", uz: "unli + y → faqat -ed: play → played, stay → stayed." },
          },
          {
            wrong: "I didn't worked on Sunday.", right: "I didn't work on Sunday.",
            why: { en: "Preview: after didn't, use the base verb with no -ed. (More in A2.)", ru: "Анонс: после didn't — глагол без -ed. (Подробнее на A2.)", uz: "Oldindan tanishuv: didn't dan keyin fe’l -ed siz keladi. (Batafsil A2 da.)" },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-past-reg-e1", kind: "mc", instr: CHOOSE,
          prompt: "Yesterday I ___ my grandparents.",
          options: ["visit", "visited", "visits"], answer: 1,
          wrong: {
            0: { en: "yesterday = past → add -ed.", ru: "yesterday — прошлое → нужно -ed.", uz: "yesterday — o‘tgan zamon → -ed qo‘shiladi." },
            2: { en: "visits is the present (he / she). We need the past.", ru: "visits — настоящее время. Нужно прошедшее.", uz: "visits — hozirgi zamon. Bizga o‘tgan zamon kerak." },
          },
          hint: { en: "Look at the time word.", ru: "Посмотрите на слово времени.", uz: "Vaqt so‘ziga qarang." },
          why: { en: "Past Simple: visit + -ed = visited.", ru: "Past Simple: visit + -ed = visited.", uz: "Past Simple: visit + -ed = visited." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-reg-e2", kind: "fill", instr: FILL_VERB,
          prompt: "Last year we ___ (live) in Bukhara.",
          answer: ["lived"],
          tr: { ru: "В прошлом году мы жили в Бухаре.", uz: "O‘tgan yili biz Buxoroda yashadik." },
          hint: { en: "live ends in -e.", ru: "live оканчивается на -e.", uz: "live -e bilan tugaydi." },
          why: { en: "-e → add only -d: lived.", ru: "На -e → добавляем только -d: lived.", uz: "-e → faqat -d qo‘shiladi: lived." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-reg-e3", kind: "fill", instr: FILL_VERB,
          prompt: "My sister ___ (study) Russian in 2021.",
          answer: ["studied"],
          tr: { ru: "В 2021 году моя сестра изучала русский язык.", uz: "2021-yilda opam rus tilini o‘rgandi." },
          hint: { en: "d + y: consonant + y.", ru: "d + y: согласная + y.", uz: "d + y: undosh + y." },
          why: { en: "consonant + y → -ied: studied.", ru: "согласная + y → -ied: studied.", uz: "undosh + y → -ied: studied." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-reg-e4", kind: "fill", instr: FILL_VERB,
          prompt: "The taxi ___ (stop) in front of our house.",
          answer: ["stopped"],
          tr: { ru: "Такси остановилось перед нашим домом.", uz: "Taksi uyimiz oldida to‘xtadi." },
          hint: { en: "s-t-o-p: short verb, consonant–vowel–consonant.", ru: "s-t-o-p: короткий глагол, «согласная–гласная–согласная».", uz: "s-t-o-p: qisqa fe’l, undosh–unli–undosh." },
          why: { en: "Double the last consonant: stop → stopped.", ru: "Удваиваем последнюю согласную: stop → stopped.", uz: "Oxirgi undosh ikkilanadi: stop → stopped." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-reg-e5", kind: "fill", instr: FILL_VERB,
          prompt: "The children ___ (play) in the garden all afternoon.",
          answer: ["played"],
          tr: { ru: "Дети весь день играли в саду.", uz: "Bolalar kun bo‘yi bog‘da o‘ynashdi." },
          hint: { en: "a + y: vowel + y.", ru: "a + y: гласная + y.", uz: "a + y: unli + y." },
          why: { en: "vowel + y → just -ed: played.", ru: "гласная + y → просто -ed: played.", uz: "unli + y → faqat -ed: played." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-reg-e6", kind: "match",
          instr: { en: "Match each verb with the sound of its -ed ending.", ru: "Соедините глагол со звучанием окончания -ed.", uz: "Har bir fe’lni -ed qo‘shimchasining talaffuzi bilan moslang." },
          pairs: [
            { en: "watched", m: { en: "/t/ — after ch", ru: "/t/ — после ch", uz: "/t/ — ch dan keyin" } },
            { en: "cleaned", m: { en: "/d/ — after n", ru: "/d/ — после n", uz: "/d/ — n dan keyin" } },
            { en: "wanted", m: { en: "/ɪd/ — after t, extra syllable", ru: "/ɪd/ — после t, лишний слог", uz: "/ɪd/ — t dan keyin, qo‘shimcha bo‘g‘in" } },
          ],
          hint: { en: "Only after t or d do we hear /ɪd/.", ru: "Только после t или d слышно /ɪd/.", uz: "Faqat t yoki d dan keyin /ɪd/ eshitiladi." },
          why: { en: "watched /wɒtʃt/, cleaned /kliːnd/, wanted /ˈwɒntɪd/.", ru: "watched /wɒtʃt/, cleaned /kliːnd/, wanted /ˈwɒntɪd/.", uz: "watched /wɒtʃt/, cleaned /kliːnd/, wanted /ˈwɒntɪd/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-reg-e7", kind: "mc", instr: CHOOSE,
          prompt: "In which verb is -ed an extra syllable /ɪd/?",
          options: ["walked", "needed", "played"], answer: 1,
          wrong: {
            0: { en: "walked = /wɔːkt/, one syllable.", ru: "walked = /wɔːkt/, один слог.", uz: "walked = /wɔːkt/, bitta bo‘g‘in." },
            2: { en: "played = /pleɪd/, one syllable.", ru: "played = /pleɪd/, один слог.", uz: "played = /pleɪd/, bitta bo‘g‘in." },
          },
          hint: { en: "Which verb ends in t or d?", ru: "Какой глагол оканчивается на t или d?", uz: "Qaysi fe’l t yoki d bilan tugaydi?" },
          why: { en: "need ends in d, so needed = /ˈniːdɪd/ — two syllables.", ru: "need оканчивается на d, поэтому needed = /ˈniːdɪd/ — два слога.", uz: "need d bilan tugaydi, shuning uchun needed = /ˈniːdɪd/ — ikki bo‘g‘in." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-reg-e8", kind: "multi",
          instr: { en: "Choose all the correctly spelled past forms.", ru: "Выберите все правильно написанные формы прошедшего времени.", uz: "To‘g‘ri yozilgan barcha o‘tgan zamon shakllarini tanlang." },
          prompt: "Which spellings are correct?",
          options: ["stopped", "studyed", "stayed", "liveed", "tried"], answer: [0, 2, 4],
          hint: { en: "Remember the four spelling rules.", ru: "Вспомните четыре правила написания.", uz: "Yozilishning to‘rt qoidasini eslang." },
          why: { en: "stopped (double p), stayed (vowel + y), tried (consonant + y → ied) are correct. studied and lived are the right spellings of the other two.", ru: "stopped (удвоение p), stayed (гласная + y), tried (согласная + y → ied) — верно. Правильно: studied и lived.", uz: "stopped (p ikkilanadi), stayed (unli + y), tried (undosh + y → ied) — to‘g‘ri. Qolgan ikkitasining to‘g‘risi: studied va lived." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-reg-e9", kind: "order", instr: ORDER,
          words: ["My", "father", "worked", "in", "a", "bank"], extra: ["was"],
          tr: { ru: "Мой отец работал в банке.", uz: "Otam bankda ishlagan." },
          hint: { en: "Subject + verb-ed + place. One word is extra.", ru: "Подлежащее + глагол-ed + место. Одно слово лишнее.", uz: "Ega + fe’l-ed + joy. Bitta so‘z ortiqcha." },
          why: { en: "My father worked in a bank. No was before worked.", ru: "My father worked in a bank. Was перед worked не нужен.", uz: "My father worked in a bank. worked dan oldin was kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-reg-e10", kind: "order", instr: ORDER_Q,
          words: ["Who", "cleaned", "the", "kitchen"], extra: ["clean"],
          tr: { ru: "Кто убрал кухню?", uz: "Oshxonani kim tozaladi?" },
          hint: { en: "Who + past verb + …? One word is extra.", ru: "Who + глагол в прошедшем + …? Одно слово лишнее.", uz: "Who + o‘tgan zamondagi fe’l + …? Bitta so‘z ortiqcha." },
          why: { en: "When Who is the subject, the verb comes right after it: Who cleaned the kitchen?", ru: "Когда Who — подлежащее, глагол идёт сразу после него: Who cleaned the kitchen?", uz: "Who ega bo‘lsa, fe’l darhol undan keyin keladi: Who cleaned the kitchen?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-reg-e11", kind: "fix", instr: FIX,
          sentence: "Last week Timur visit his uncle in Moscow.", at: 3, answer: ["visited"],
          hint: { en: "Last week = past.", ru: "Last week — прошлое.", uz: "Last week — o‘tgan zamon." },
          why: { en: "Last week Timur visited his uncle in Moscow.", ru: "Last week Timur visited his uncle in Moscow.", uz: "Last week Timur visited his uncle in Moscow." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-reg-e12", kind: "fix", instr: FIX,
          sentence: "We stoped at a café near the park.", at: 1, answer: ["stopped"],
          hint: { en: "Check the spelling.", ru: "Проверьте написание.", uz: "Yozilishini tekshiring." },
          why: { en: "stop → stopped (double p).", ru: "stop → stopped (удвоение p).", uz: "stop → stopped (p ikkilanadi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-reg-e13", kind: "fix", instr: FIX,
          sentence: "She studyed hard for the test.", at: 1, answer: ["studied"],
          hint: { en: "consonant + y → ?", ru: "согласная + y → ?", uz: "undosh + y → ?" },
          why: { en: "study → studied.", ru: "study → studied.", uz: "study → studied." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-reg-e14", kind: "mc", instr: CHOOSE,
          prompt: "Preview: I didn't ___ yesterday.",
          options: ["worked", "work", "works"], answer: 1,
          wrong: { 0: { en: "didn't already shows the past, so no -ed.", ru: "didn't уже показывает прошлое, поэтому -ed не нужен.", uz: "didn't o‘tgan zamonni ko‘rsatib turibdi, shuning uchun -ed kerak emas." } },
          hint: { en: "didn't + base verb.", ru: "didn't + начальная форма глагола.", uz: "didn't + fe’lning asosiy shakli." },
          why: { en: "I didn't work yesterday. You will practise this in A2.", ru: "I didn't work yesterday. Это вы потренируете на A2.", uz: "I didn't work yesterday. Buni A2 da mashq qilasiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-reg-e15", kind: "fill",
          instr: { en: "Write the missing time word.", ru: "Впишите пропущенное слово времени.", uz: "Tushib qolgan vaqt so‘zini yozing." },
          prompt: "I started this English course three weeks ___.",
          answer: ["ago"],
          tr: { ru: "Я начал этот курс английского три недели назад.", uz: "Bu ingliz tili kursini uch hafta oldin boshladim." },
          hint: { en: "«назад» / “oldin”, after the time.", ru: "«назад», после отрезка времени.", uz: "“oldin”, vaqtdan keyin." },
          why: { en: "three weeks ago = three weeks before now.", ru: "three weeks ago = три недели назад.", uz: "three weeks ago = uch hafta oldin." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-reg-e16", kind: "listen", instr: LISTEN,
          say: "Last Sunday I stayed at home. I cleaned my room and I cooked lunch for my family.",
          prompt: "Where was the speaker last Sunday?",
          options: ["At home", "In the park", "At work"], answer: 0,
          hint: { en: "Listen for “stayed”.", ru: "Слушайте слово stayed.", uz: "stayed so‘ziga quloq soling." },
          why: { en: "“I stayed at home.”", ru: "“I stayed at home.” — я остался дома.", uz: "“I stayed at home.” — uyda qoldim." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-reg-e17", kind: "dict", instr: DICT,
          say: "We watched a football match yesterday.",
          answer: ["We watched a football match yesterday."],
          hint: { en: "watched ends with a /t/ sound but is spelled -ed.", ru: "watched звучит с /t/ на конце, но пишется -ed.", uz: "watched oxirida /t/ eshitiladi, lekin -ed deb yoziladi." },
          why: { en: "We watched a football match yesterday.", ru: "We watched a football match yesterday.", uz: "We watched a football match yesterday." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Pay attention to the -ed sound: /t/, /d/ or /ɪd/.",
          ru: "Послушайте и повторите. Обратите внимание на звучание -ed: /t/, /d/ или /ɪd/.",
          uz: "Tinglang va takrorlang. -ed ning talaffuziga e’tibor bering: /t/, /d/ yoki /ɪd/.",
        },
        lines: [
          { voice: "f", text: "I worked late and walked home.", tr: { ru: "Я допоздна работала и пошла домой пешком.", uz: "Kech ishladim va uyga piyoda qaytdim." } },
          { voice: "m", text: "We played chess and stayed at home.", tr: { ru: "Мы играли в шахматы и остались дома.", uz: "Shaxmat o‘ynadik va uyda qoldik." } },
          { voice: "f2", text: "She visited her aunt and wanted to stay.", tr: { ru: "Она навестила тётю и хотела остаться.", uz: "U xolasini ko‘rgani bordi va qolishni xohladi." } },
          { voice: "m2", text: "They studied, then they watched a film.", tr: { ru: "Они позанимались, потом посмотрели фильм.", uz: "Ular dars qilishdi, keyin film ko‘rishdi." } },
          { voice: "f", text: "The bus stopped, and we waited.", tr: { ru: "Автобус остановился, и мы ждали.", uz: "Avtobus to‘xtadi va biz kutdik." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about last Saturday. Use at least five regular verbs in the past (stayed, cleaned, helped, cooked, visited, played, watched, called…).",
          ru: "Напишите о прошлой субботе. Используйте не меньше пяти правильных глаголов в прошедшем времени (stayed, cleaned, helped, cooked, visited, played, watched, called…).",
          uz: "O‘tgan shanba kuni haqida yozing. Kamida beshta to‘g‘ri fe’lni o‘tgan zamonda ishlating (stayed, cleaned, helped, cooked, visited, played, watched, called…).",
        },
        tips: [
          { en: "Order your day: In the morning… In the afternoon… In the evening…", ru: "Расскажите по порядку: In the morning… In the afternoon… In the evening…", uz: "Kuningizni tartib bilan yozing: In the morning… In the afternoon… In the evening…" },
          { en: "Check the spelling: stopped, studied, played.", ru: "Проверьте написание: stopped, studied, played.", uz: "Yozilishni tekshiring: stopped, studied, played." },
          { en: "No was before the verb: I cleaned (NOT I was cleaned).", ru: "Без was перед глаголом: I cleaned (НЕ I was cleaned).", uz: "Fe’ldan oldin was yo‘q: I cleaned (I was cleaned — xato)." },
        ],
        model: "Last Saturday I stayed at home in the morning. I cleaned my room and helped my mother in the kitchen. We cooked plov together. In the afternoon I visited my friend Aziz. We played chess and watched a funny film. In the evening I called my grandmother. It was a nice day.",
        modelTr: {
          ru: "В прошлую субботу утром я был дома. Я убрал комнату и помог маме на кухне. Мы вместе приготовили плов. Днём я навестил друга Азиза. Мы играли в шахматы и смотрели смешной фильм. Вечером я позвонил бабушке. Это был хороший день.",
          uz: "O‘tgan shanba kuni ertalab uyda qoldim. Xonamni yig‘ishtirdim va oshxonada onamga yordam berdim. Birga palov pishirdik. Tushdan keyin do‘stim Azizning oldiga bordim. Shaxmat o‘ynadik va kulgili film ko‘rdik. Kechqurun buvimga qo‘ng‘iroq qildim. Yaxshi kun bo‘ldi.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-past-reg-q1", kind: "mc", instr: CHOOSE,
        prompt: "She ___ in Moscow from 2015 to 2020.",
        options: ["live", "lived", "was live"], answer: 1,
        hint: { en: "Finished past time + regular verb.", ru: "Законченное прошлое + правильный глагол.", uz: "Tugagan o‘tmish + to‘g‘ri fe’l." },
        why: { en: "She lived in Moscow from 2015 to 2020. No was before the verb.", ru: "She lived in Moscow from 2015 to 2020. Was перед глаголом не нужен.", uz: "She lived in Moscow from 2015 to 2020. Fe’ldan oldin was kerak emas." },
      },
      {
        id: "a1-past-reg-q2", kind: "fill", instr: FILL_VERB,
        prompt: "He ___ (try) the new café yesterday.",
        answer: ["tried"],
        tr: { ru: "Вчера он попробовал новое кафе.", uz: "Kecha u yangi kafeni sinab ko‘rdi." },
        hint: { en: "r + y = consonant + y.", ru: "r + y = согласная + y.", uz: "r + y = undosh + y." },
        why: { en: "try → tried.", ru: "try → tried.", uz: "try → tried." },
      },
      {
        id: "a1-past-reg-q3", kind: "mc", instr: CHOOSE,
        prompt: "In which verb is -ed pronounced /ɪd/?",
        options: ["played", "visited", "stopped"], answer: 1,
        hint: { en: "Look for t or d before -ed.", ru: "Ищите t или d перед -ed.", uz: "-ed dan oldin t yoki d ni qidiring." },
        why: { en: "visit ends in t → visited /ˈvɪzɪtɪd/.", ru: "visit оканчивается на t → visited /ˈvɪzɪtɪd/.", uz: "visit t bilan tugaydi → visited /ˈvɪzɪtɪd/." },
      },
      {
        id: "a1-past-reg-q4", kind: "fix", instr: FIX,
        sentence: "I plaied computer games last night.", at: 1, answer: ["played"],
        hint: { en: "vowel + y → ?", ru: "гласная + y → ?", uz: "unli + y → ?" },
        why: { en: "play → played (vowel + y, just -ed).", ru: "play → played (гласная + y, просто -ed).", uz: "play → played (unli + y, faqat -ed)." },
      },
      {
        id: "a1-past-reg-q5", kind: "order", instr: ORDER_Q,
        words: ["Who", "opened", "the", "window"], extra: ["open"],
        tr: { ru: "Кто открыл окно?", uz: "Derazani kim ochdi?" },
        hint: { en: "Who + past verb. One word is extra.", ru: "Who + глагол в прошедшем. Одно слово лишнее.", uz: "Who + o‘tgan zamondagi fe’l. Bitta so‘z ortiqcha." },
        why: { en: "Who opened the window?", ru: "Who opened the window?", uz: "Who opened the window?" },
      },
    ],
  },
  {
    id: "a1-past-read", level: "a1", unit: "a1-u12", title: "Reading: a famous life",
    mins: 20, skills: ["reading", "vocabulary", "grammar"],
    goal: {
      en: "You will be able to read a short biography of a famous person, find dates and facts quickly, understand new words from the text, and write a few sentences about a famous life with was / were and -ed verbs.",
      ru: "Вы научитесь читать короткую биографию известного человека, быстро находить даты и факты, понимать новые слова из контекста и писать несколько предложений о жизни известного человека с was / were и глаголами на -ed.",
      uz: "Siz mashhur odamning qisqa tarjimai holini o‘qishni, sana va faktlarni tez topishni, yangi so‘zlarni matn orqali tushunishni hamda was / were va -ed fe’llar bilan mashhur hayot haqida bir necha gap yozishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How to read a biography", ru: "Как читать биографию", uz: "Tarjimai holni qanday o‘qish kerak" },
        body: {
          en: "A biography is the story of a person's life. It usually goes in time order: birth → childhood → work → death → today. Before you read, look at the title and the years in the text. While you read, use the years as signposts: in 1394, in 1409, in 1420. If you don't know a word, don't stop — read the sentence again and guess from the words around it.",
          ru: "Биография — это история жизни человека. Обычно она идёт по порядку: рождение → детство → работа → смерть → наши дни. Перед чтением посмотрите на заголовок и годы в тексте. Во время чтения используйте годы как указатели: in 1394, in 1409, in 1420. Если не знаете слово — не останавливайтесь: перечитайте предложение и догадайтесь по соседним словам.",
          uz: "Tarjimai hol — bu odam hayotining hikoyasi. U odatda vaqt tartibida boradi: tug‘ilish → bolalik → ish → vafot → bugun. O‘qishdan oldin sarlavhaga va matndagi yillarga qarang. O‘qiyotganda yillardan yo‘l ko‘rsatkichi sifatida foydalaning: in 1394, in 1409, in 1420. Biror so‘zni bilmasangiz, to‘xtamang — gapni qayta o‘qing va atrofdagi so‘zlardan ma’nosini taxmin qiling.",
        },
        rules: [
          { en: "Before reading: title + years → what is the text about?", ru: "До чтения: заголовок + годы → о чём текст?", uz: "O‘qishdan oldin: sarlavha + yillar → matn nima haqida?" },
          { en: "Looking for a fact? Scan for the number or the name — don't read every word.", ru: "Ищете факт? Пробегите текст глазами в поисках числа или имени — не читайте каждое слово.", uz: "Fakt qidiryapsizmi? Matndan son yoki ismni ko‘z bilan qidiring — har bir so‘zni o‘qimang." },
          { en: "New word? Guess from context: “astronomy, the science of the stars”.", ru: "Новое слово? Догадайтесь по контексту: «astronomy, the science of the stars».", uz: "Yangi so‘z? Kontekstdan taxmin qiling: “astronomy, the science of the stars”." },
        ],
      },
      {
        t: "explain",
        head: { en: "The language of a life story", ru: "Язык биографии", uz: "Tarjimai hol tili" },
        body: {
          en: "Biographies use the past: was / were for facts and states, and verb + -ed for actions. Typical phrases: he was born in…, his father was…, he studied…, he lived in…, he worked as / with…, he died in… When the text talks about today, it changes to the present: Today, tourists visit his madrasa. Note: died is a normal verb — say he died, NOT he was died.",
          ru: "В биографиях используется прошедшее время: was / were для фактов и состояний, глагол + -ed для действий. Типичные фразы: he was born in…, his father was…, he studied…, he lived in…, he worked as / with…, he died in… Когда текст говорит о сегодняшнем дне, он переходит в настоящее время: Today, tourists visit his madrasa. Обратите внимание: died — обычный глагол, говорим he died, а НЕ he was died.",
          uz: "Tarjimai hollarda o‘tgan zamon ishlatiladi: faktlar va holatlar uchun was / were, harakatlar uchun fe’l + -ed. Odatiy iboralar: he was born in…, his father was…, he studied…, he lived in…, he worked as / with…, he died in… Matn bugungi kun haqida gapirganda hozirgi zamonga o‘tadi: Today, tourists visit his madrasa. Diqqat: died — oddiy fe’l, he died deyiladi, he was died emas.",
        },
        rules: [
          { en: "was born in · was the ruler of · was a scientist / poet", ru: "was born in · was the ruler of · was a scientist / poet", uz: "was born in · was the ruler of · was a scientist / poet" },
          { en: "lived · studied · worked · loved · ruled · died (no was!)", ru: "lived · studied · worked · loved · ruled · died (без was!)", uz: "lived · studied · worked · loved · ruled · died (was siz!)" },
          { en: "for + a period: for forty years (NOT during forty years)", ru: "for + период: for forty years (НЕ during forty years)", uz: "for + davr: for forty years (during forty years — xato)" },
        ],
        pattern: "was born in … → studied … → worked … → died in …",
      },
      {
        t: "examples",
        items: [
          { en: "Ulugh Beg was born in 1394.", tr: { ru: "Улугбек родился в 1394 году.", uz: "Mirzo Ulug‘bek 1394-yilda tug‘ilgan." }, hl: "was born" },
          { en: "Amir Temur was the grandfather of Ulugh Beg.", tr: { ru: "Амир Темур был дедушкой Улугбека.", uz: "Amir Temur Ulug‘bekning bobosi edi." }, hl: "was the grandfather" },
          { en: "Al-Khwarizmi was a great mathematician.", tr: { ru: "Аль-Хорезми был великим математиком.", uz: "Al-Xorazmiy buyuk matematik edi." }, hl: "was a great mathematician" },
          { en: "Al-Khwarizmi lived and worked in Baghdad.", tr: { ru: "Аль-Хорезми жил и работал в Багдаде.", uz: "Al-Xorazmiy Bag‘dodda yashab, ijod qilgan." }, hl: "lived and worked" },
          {
            en: "Ibn Sina studied medicine when he was a teenager.", tr: { ru: "Ибн Сина изучал медицину, когда был подростком.", uz: "Ibn Sino o‘smirlik chog‘ida tibbiyotni o‘rgangan." }, hl: "studied",
            note: { en: "study → studied: y → ied.", ru: "study → studied: y → ied.", uz: "study → studied: y → ied." },
          },
          { en: "Al-Biruni was born in Khorezm in 973.", tr: { ru: "Аль-Бируни родился в Хорезме в 973 году.", uz: "Abu Rayhon Beruniy 973-yilda Xorazmda tug‘ilgan." }, hl: "in 973" },
          { en: "Alisher Navoi was a famous poet.", tr: { ru: "Алишер Навои был знаменитым поэтом.", uz: "Alisher Navoiy mashhur shoir edi." }, hl: "was a famous poet" },
          { en: "Yuri Gagarin was the first person in space.", tr: { ru: "Юрий Гагарин был первым человеком в космосе.", uz: "Yuriy Gagarin koinotga chiqqan birinchi inson edi." }, hl: "the first person" },
          {
            en: "Ulugh Beg ruled Samarkand for forty years.", tr: { ru: "Улугбек правил Самаркандом сорок лет.", uz: "Ulug‘bek Samarqandni qirq yil boshqargan." }, hl: "for forty years",
            note: { en: "for + period of time.", ru: "for + отрезок времени («в течение»).", uz: "for + vaqt oralig‘i (“davomida”)." },
          },
          {
            en: "He died in 1449.", tr: { ru: "Он умер в 1449 году.", uz: "U 1449-yilda vafot etgan." }, hl: "died",
            note: { en: "died, NOT was died.", ru: "died, а НЕ was died.", uz: "died, was died emas." },
          },
          { en: "Today, tourists visit his observatory.", tr: { ru: "Сегодня туристы посещают его обсерваторию.", uz: "Bugun sayyohlar uning rasadxonasini ziyorat qilishadi." }, hl: "Today" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "ruler", ipa: "/ˈruː.lə/", pos: "noun", def: { en: "a person who controls a city or a country", ru: "человек, который управляет городом или страной", uz: "shahar yoki mamlakatni boshqaradigan odam" }, tr: { ru: "правитель", uz: "hukmdor" }, ex: "He was the ruler of Samarkand.", exTr: { ru: "Он был правителем Самарканда.", uz: "U Samarqand hukmdori edi." } },
          { w: "rule", ipa: "/ruːl/", pos: "verb", def: { en: "control a city or a country", ru: "управлять городом или страной", uz: "shahar yoki mamlakatni boshqarmoq" }, tr: { ru: "править", uz: "hukmronlik qilmoq" }, ex: "The king ruled for twenty years.", exTr: { ru: "Король правил двадцать лет.", uz: "Qirol yigirma yil hukmronlik qildi." } },
          { w: "astronomy", ipa: "/əˈstrɒn.ə.mi/", pos: "noun", def: { en: "the science of the stars and planets", ru: "наука о звёздах и планетах", uz: "yulduzlar va sayyoralar haqidagi fan" }, tr: { ru: "астрономия", uz: "astronomiya" }, ex: "She loved astronomy as a child.", exTr: { ru: "В детстве она любила астрономию.", uz: "U bolaligida astronomiyani yaxshi ko‘rardi." } },
          { w: "observatory", ipa: "/əbˈzɜː.və.tri/", pos: "noun", def: { en: "a building for watching the sky and the stars", ru: "здание для наблюдения за небом и звёздами", uz: "osmon va yulduzlarni kuzatish uchun bino" }, tr: { ru: "обсерватория", uz: "rasadxona" }, ex: "The observatory was on a hill.", exTr: { ru: "Обсерватория была на холме.", uz: "Rasadxona tepalikda edi." } },
          { w: "madrasa", ipa: "/məˈdræs.ə/", pos: "noun", def: { en: "an old Islamic school or college", ru: "старинное исламское учебное заведение", uz: "qadimiy islomiy o‘quv yurti" }, tr: { ru: "медресе", uz: "madrasa" }, ex: "Many students lived in the madrasa.", exTr: { ru: "В медресе жило много студентов.", uz: "Madrasada ko‘p talabalar yashagan." } },
          { w: "scientist", ipa: "/ˈsaɪən.tɪst/", pos: "noun", def: { en: "a person who studies science", ru: "человек, который занимается наукой", uz: "fan bilan shug‘ullanadigan odam" }, tr: { ru: "учёный", uz: "olim" }, ex: "Al-Biruni was a great scientist.", exTr: { ru: "Аль-Бируни был великим учёным.", uz: "Beruniy buyuk olim edi." } },
          { w: "clever", ipa: "/ˈklev.ə/", pos: "adjective", def: { en: "quick to learn and understand", ru: "быстро учится и понимает", uz: "tez o‘rganadigan va tushunadigan" }, tr: { ru: "умный", uz: "aqlli" }, ex: "He was a very clever boy.", exTr: { ru: "Он был очень умным мальчиком.", uz: "U juda aqlli bola edi." } },
          { w: "huge", ipa: "/hjuːdʒ/", pos: "adjective", def: { en: "very, very big", ru: "очень-очень большой", uz: "juda-juda katta" }, tr: { ru: "огромный", uz: "ulkan" }, ex: "The instrument was huge.", exTr: { ru: "Инструмент был огромным.", uz: "Asbob ulkan edi." } },
          { w: "instrument", ipa: "/ˈɪn.strə.mənt/", pos: "noun", def: { en: "a tool for measuring or for doing scientific work", ru: "прибор для измерений или научной работы", uz: "o‘lchash yoki ilmiy ish uchun asbob" }, tr: { ru: "прибор, инструмент", uz: "asbob" }, ex: "They used a big instrument to watch the stars.", exTr: { ru: "Они наблюдали за звёздами с помощью большого прибора.", uz: "Ular yulduzlarni kuzatish uchun katta asbobdan foydalanishdi." } },
          { w: "measure", ipa: "/ˈmeʒ.ə/", pos: "verb", def: { en: "find the size, length or time of something", ru: "узнать размер, длину или время чего-то", uz: "biror narsaning hajmi, uzunligi yoki vaqtini aniqlamoq" }, tr: { ru: "измерять", uz: "o‘lchamoq" }, ex: "We measured the room.", exTr: { ru: "Мы измерили комнату.", uz: "Biz xonani o‘lchadik." } },
          { w: "list", ipa: "/lɪst/", pos: "verb", def: { en: "write things one after another", ru: "записать что-то одно за другим", uz: "narsalarni ketma-ket yozib chiqmoq" }, tr: { ru: "составлять список", uz: "ro‘yxatga olmoq" }, ex: "She listed all the students' names.", exTr: { ru: "Она записала имена всех студентов.", uz: "U barcha talabalarning ismini ro‘yxatga yozdi." } },
          { w: "tourist", ipa: "/ˈtʊə.rɪst/", pos: "noun", def: { en: "a person who travels to see a place", ru: "человек, который приезжает посмотреть какое-то место", uz: "biror joyni ko‘rish uchun sayohat qiladigan odam" }, tr: { ru: "турист", uz: "sayyoh" }, ex: "Many tourists visit Bukhara every year.", exTr: { ru: "Каждый год Бухару посещает много туристов.", uz: "Har yili Buxoroga ko‘p sayyohlar keladi." } },
        ],
      },
      {
        t: "reading", title: "Ulugh Beg: the king of the stars",
        text: "Ulugh Beg was born in 1394 in Sultaniyeh, a town in today's Iran. His grandfather was Amir Temur, and his father was Shahrukh. As a boy, Ulugh Beg travelled a lot with his grandfather. He was a very clever child, and he loved books. He studied mathematics and astronomy, the science of the stars.\n\nIn 1409, Ulugh Beg was only fifteen, but he was the ruler of Samarkand. He ruled the city for forty years. He wanted Samarkand to be a city of science. In 1420, he opened a big madrasa on the Registan. Many students lived and studied there.\n\nIn the 1420s, Ulugh Beg created an observatory on a hill near Samarkand. It was three floors high, and its main instrument was huge. Famous scientists from other cities worked there with him. Every night they watched the sky. They measured the length of the year very carefully and listed more than 1,000 stars. Later, scientists in Europe studied his star tables.\n\nUlugh Beg died in 1449. Today, tourists visit his madrasa and the museum at his observatory. There is even a crater on the Moon with his name.",
        tr: {
          ru: "Улугбек родился в 1394 году в Султании — городе на территории современного Ирана. Его дедом был Амир Темур, а отцом — Шахрух. В детстве Улугбек много путешествовал с дедом. Он был очень умным ребёнком и любил книги. Он изучал математику и астрономию — науку о звёздах.\n\nВ 1409 году Улугбеку было всего пятнадцать лет, но он стал правителем Самарканда. Он правил городом сорок лет. Он хотел, чтобы Самарканд был городом науки. В 1420 году он открыл большое медресе на Регистане. Там жили и учились многие студенты.\n\nВ 1420-х годах Улугбек создал обсерваторию на холме недалеко от Самарканда. Она была высотой в три этажа, а её главный прибор был огромным. Вместе с ним там работали известные учёные из других городов. Каждую ночь они наблюдали за небом. Они очень точно измерили длину года и составили список из более чем 1000 звёзд. Позже учёные в Европе изучали его звёздные таблицы.\n\nУлугбек умер в 1449 году. Сегодня туристы посещают его медресе и музей при его обсерватории. На Луне даже есть кратер, названный его именем.",
          uz: "Mirzo Ulug‘bek 1394-yilda hozirgi Eron hududidagi Sultoniya shahrida tug‘ilgan. Uning bobosi Amir Temur, otasi esa Shohrux edi. Ulug‘bek bolaligida bobosi bilan ko‘p safar qilgan. U juda aqlli bola edi va kitoblarni yaxshi ko‘rardi. U matematika va astronomiya — yulduzlar haqidagi fanni o‘rgangan.\n\n1409-yilda Ulug‘bek bor-yo‘g‘i o‘n besh yoshda edi, lekin u Samarqand hukmdori edi. U shaharni qirq yil boshqargan. U Samarqandni ilm-fan shahriga aylantirmoqchi edi. 1420-yilda u Registonda katta madrasa ochdi. U yerda ko‘plab talabalar yashab, ta’lim olgan.\n\n1420-yillarda Ulug‘bek Samarqand yaqinidagi tepalikda rasadxona barpo etdi. U uch qavatli bo‘lib, asosiy asbobi ulkan edi. U yerda boshqa shaharlardan kelgan mashhur olimlar u bilan birga ishlagan. Ular har kecha osmonni kuzatishgan. Ular yil uzunligini juda aniq o‘lchashgan va 1000 dan ortiq yulduzni ro‘yxatga olishgan. Keyinchalik Yevropa olimlari uning yulduz jadvallarini o‘rganishgan.\n\nUlug‘bek 1449-yilda vafot etgan. Bugun sayyohlar uning madrasasi va rasadxonasi yonidagi muzeyni ziyorat qilishadi. Hatto Oyda uning nomi bilan atalgan krater ham bor.",
        },
        note: {
          en: "Look at the verbs: was / were + regular -ed verbs (travelled, loved, studied, ruled, wanted, opened, lived, created, worked, watched, measured, listed, died). Only the last part, about today, is in the present.",
          ru: "Обратите внимание на глаголы: was / were + правильные глаголы на -ed (travelled, loved, studied, ruled, wanted, opened, lived, created, worked, watched, measured, listed, died). Только последняя часть, о наших днях, — в настоящем времени.",
          uz: "Fe’llarga e’tibor bering: was / were + -ed li to‘g‘ri fe’llar (travelled, loved, studied, ruled, wanted, opened, lived, created, worked, watched, measured, listed, died). Faqat bugungi kun haqidagi oxirgi qism hozirgi zamonda.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Ulugh Beg is born in 1394.", right: "Ulugh Beg was born in 1394.",
            why: { en: "Birth is in the past: was born.", ru: "Рождение — в прошлом: was born.", uz: "Tug‘ilish o‘tgan zamonda: was born." },
          },
          {
            wrong: "He study mathematics.", right: "He studied mathematics.",
            why: { en: "A life story is in the past: studied.", ru: "Биография рассказывается в прошедшем времени: studied.", uz: "Tarjimai hol o‘tgan zamonda hikoya qilinadi: studied." },
          },
          {
            wrong: "He was died in 1449.", right: "He died in 1449.",
            why: { en: "died is a normal past verb. No was before it.", ru: "died — обычный глагол в прошедшем времени. Was перед ним не нужен.", uz: "died — oddiy o‘tgan zamon fe’li. Undan oldin was kerak emas." },
          },
          {
            wrong: "He ruled the city during forty years.", right: "He ruled the city for forty years.",
            why: { en: "For a length of time use for: for forty years. Russian «в течение» and Uzbek “davomida” are not “during” here.", ru: "Для продолжительности используется for: for forty years. «В течение сорока лет» здесь не переводится как during.", uz: "Davomiylik uchun for ishlatiladi: for forty years. “Qirq yil davomida” bu yerda during emas." },
          },
          {
            wrong: "In 1409 he were the ruler.", right: "In 1409 he was the ruler.",
            why: { en: "he takes was.", ru: "С he — was.", uz: "he bilan was." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-past-read-e1", kind: "mc",
          instr: { en: "Read the text. Choose the correct answer.", ru: "Прочитайте текст. Выберите правильный ответ.", uz: "Matnni o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "When was Ulugh Beg born?",
          options: ["In 1394", "In 1409", "In 1449"], answer: 0,
          wrong: {
            1: { en: "In 1409 he was the ruler of Samarkand.", ru: "В 1409 году он стал правителем Самарканда.", uz: "1409-yilda u Samarqand hukmdori edi." },
            2: { en: "1449 is the year he died.", ru: "1449 — год его смерти.", uz: "1449 — u vafot etgan yil." },
          },
          hint: { en: "Look at the first sentence.", ru: "Посмотрите на первое предложение.", uz: "Birinchi gapga qarang." },
          why: { en: "“Ulugh Beg was born in 1394.”", ru: "“Ulugh Beg was born in 1394.”", uz: "“Ulugh Beg was born in 1394.”" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-read-e2", kind: "mc",
          instr: { en: "Read the text. Choose the correct answer.", ru: "Прочитайте текст. Выберите правильный ответ.", uz: "Matnni o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "Who was Ulugh Beg's grandfather?",
          options: ["Shahrukh", "Amir Temur", "Al-Khwarizmi"], answer: 1,
          wrong: { 0: { en: "Shahrukh was his father.", ru: "Шахрух был его отцом.", uz: "Shohrux uning otasi edi." } },
          hint: { en: "Find the word grandfather.", ru: "Найдите слово grandfather.", uz: "grandfather so‘zini toping." },
          why: { en: "“His grandfather was Amir Temur.”", ru: "“His grandfather was Amir Temur.”", uz: "“His grandfather was Amir Temur.”" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-read-e3", kind: "mc",
          instr: { en: "Read the text. Choose the correct answer.", ru: "Прочитайте текст. Выберите правильный ответ.", uz: "Matnni o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "How old was Ulugh Beg in 1409?",
          options: ["Ten", "Fifteen", "Forty"], answer: 1,
          wrong: { 2: { en: "forty is how many years he ruled the city.", ru: "Сорок — это сколько лет он правил городом.", uz: "Qirq — u shaharni necha yil boshqargani." } },
          hint: { en: "Scan for 1409.", ru: "Найдите глазами 1409.", uz: "Matndan 1409 ni qidiring." },
          why: { en: "“In 1409, Ulugh Beg was only fifteen.”", ru: "“In 1409, Ulugh Beg was only fifteen.” — ему было всего пятнадцать.", uz: "“In 1409, Ulugh Beg was only fifteen.” — u bor-yo‘g‘i o‘n besh yoshda edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-read-e4", kind: "fill",
          instr: { en: "Complete the sentence with information from the text.", ru: "Дополните предложение информацией из текста.", uz: "Gapni matndagi ma’lumot bilan to‘ldiring." },
          prompt: "Ulugh Beg ruled Samarkand for ___ years.",
          answer: ["forty", "40"],
          tr: { ru: "Улугбек правил Самаркандом ___ лет.", uz: "Ulug‘bek Samarqandni ___ yil boshqargan." },
          hint: { en: "From 1409 to 1449.", ru: "С 1409 по 1449 год.", uz: "1409-yildan 1449-yilgacha." },
          why: { en: "“He ruled the city for forty years.”", ru: "“He ruled the city for forty years.”", uz: "“He ruled the city for forty years.”" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-read-e5", kind: "mc",
          instr: { en: "Read the text. Choose the correct answer.", ru: "Прочитайте текст. Выберите правильный ответ.", uz: "Matnni o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "Ulugh Beg opened his madrasa on the Registan in…",
          options: ["1409", "1420", "1449"], answer: 1,
          hint: { en: "Find the word madrasa.", ru: "Найдите слово madrasa.", uz: "madrasa so‘zini toping." },
          why: { en: "“In 1420, he opened a big madrasa on the Registan.”", ru: "“In 1420, he opened a big madrasa on the Registan.”", uz: "“In 1420, he opened a big madrasa on the Registan.”" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-read-e6", kind: "multi",
          instr: { en: "Choose all the sentences that are true, according to the text.", ru: "Выберите все предложения, которые верны по тексту.", uz: "Matnga ko‘ra to‘g‘ri bo‘lgan barcha gaplarni tanlang." },
          prompt: "Which sentences are true?",
          options: ["Ulugh Beg loved books.", "The observatory was in the centre of Tashkent.", "Scientists from other cities worked with him.", "They listed more than 1,000 stars.", "Ulugh Beg died in 1420."], answer: [0, 2, 3],
          hint: { en: "Check each sentence in the text.", ru: "Проверьте каждое предложение по тексту.", uz: "Har bir gapni matn bilan solishtiring." },
          why: { en: "The observatory was on a hill near Samarkand, not in Tashkent, and he died in 1449, not 1420. The other three are in the text.", ru: "Обсерватория была на холме под Самаркандом, а не в Ташкенте, и он умер в 1449, а не в 1420 году. Остальные три есть в тексте.", uz: "Rasadxona Toshkentda emas, Samarqand yaqinidagi tepalikda edi, u esa 1420-yilda emas, 1449-yilda vafot etgan. Qolgan uchtasi matnda bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-read-e7", kind: "match",
          instr: { en: "Match the words from the text with their meaning.", ru: "Соедините слова из текста с их значением.", uz: "Matndagi so‘zlarni ma’nosi bilan moslang." },
          pairs: [
            { en: "ruler", m: { en: "a person who controls a city or country", ru: "человек, который управляет городом или страной", uz: "shahar yoki mamlakatni boshqaradigan odam" } },
            { en: "observatory", m: { en: "a building for watching the stars", ru: "здание для наблюдения за звёздами", uz: "yulduzlarni kuzatish uchun bino" } },
            { en: "huge", m: { en: "very, very big", ru: "очень-очень большой", uz: "juda-juda katta" } },
            { en: "measure", m: { en: "find the size or length of something", ru: "узнать размер или длину чего-то", uz: "biror narsaning hajmi yoki uzunligini aniqlamoq" } },
            { en: "madrasa", m: { en: "an old Islamic school or college", ru: "старинное исламское учебное заведение", uz: "qadimiy islomiy o‘quv yurti" } },
          ],
          hint: { en: "Read the sentences with these words again.", ru: "Перечитайте предложения с этими словами.", uz: "Shu so‘zlar bor gaplarni qayta o‘qing." },
          why: { en: "ruler — controls a city; observatory — for the stars; huge — very big; measure — find the size; madrasa — an old school.", ru: "ruler — правитель; observatory — обсерватория; huge — огромный; measure — измерять; madrasa — медресе.", uz: "ruler — hukmdor; observatory — rasadxona; huge — ulkan; measure — o‘lchamoq; madrasa — madrasa." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-read-e8", kind: "mc",
          instr: { en: "Guess the meaning from the text.", ru: "Догадайтесь о значении по тексту.", uz: "Ma’nosini matndan taxmin qiling." },
          prompt: "“They listed more than 1,000 stars.” This means they…",
          options: ["wrote the stars down, one after another", "looked at one star only", "sold stars to Europe"], answer: 0,
          hint: { en: "A list is a group of things written one after another.", ru: "List — это перечень, записанный по порядку.", uz: "List — ketma-ket yozilgan narsalar ro‘yxati." },
          why: { en: "list (verb) = write things one after another. They made a list of over 1,000 stars.", ru: "list (глагол) = записывать по порядку. Они составили список из более чем 1000 звёзд.", uz: "list (fe’l) = ketma-ket yozib chiqmoq. Ular 1000 dan ortiq yulduz ro‘yxatini tuzishgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-read-e9", kind: "mc",
          instr: { en: "Guess the meaning from the text.", ru: "Догадайтесь о значении по тексту.", uz: "Ma’nosini matndan taxmin qiling." },
          prompt: "“Many students lived and studied there.” Here there means…",
          options: ["in the madrasa", "in Iran", "on the Moon"], answer: 0,
          hint: { en: "Look at the sentence before.", ru: "Посмотрите на предыдущее предложение.", uz: "Oldingi gapga qarang." },
          why: { en: "The sentence before is about the madrasa on the Registan, so there = in the madrasa.", ru: "Предыдущее предложение — о медресе на Регистане, значит, there = в медресе.", uz: "Oldingi gap Registondagi madrasa haqida, demak there = madrasada." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-read-e10", kind: "fill",
          instr: { en: "Complete the sentence from the text with one verb.", ru: "Дополните предложение из текста одним глаголом.", uz: "Matndagi gapni bitta fe’l bilan to‘ldiring." },
          prompt: "Every night they ___ the sky.",
          answer: ["watched"],
          tr: { ru: "Каждую ночь они наблюдали за небом.", uz: "Ular har kecha osmonni kuzatishgan." },
          hint: { en: "A verb for looking at something for a long time, + -ed.", ru: "Глагол «долго смотреть, наблюдать» + -ed.", uz: "“Uzoq qarab turmoq, kuzatmoq” fe’li + -ed." },
          why: { en: "watch + -ed = watched (sound /t/).", ru: "watch + -ed = watched (звук /t/).", uz: "watch + -ed = watched (/t/ tovushi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-read-e11", kind: "fill", instr: FILL_VERB,
          prompt: "As a boy, Ulugh Beg ___ (travel) a lot with his grandfather.",
          answer: ["travelled", "traveled"],
          tr: { ru: "В детстве Улугбек много путешествовал с дедом.", uz: "Ulug‘bek bolaligida bobosi bilan ko‘p safar qilgan." },
          hint: { en: "British English doubles the l.", ru: "В британском английском l удваивается.", uz: "Britaniya ingliz tilida l ikkilanadi." },
          why: { en: "travel → travelled (British) / traveled (American).", ru: "travel → travelled (брит.) / traveled (амер.).", uz: "travel → travelled (Britaniya) / traveled (Amerika)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-read-e12", kind: "fix", instr: FIX,
          sentence: "Ulugh Beg were a very clever child.", at: 2, answer: ["was"],
          hint: { en: "Ulugh Beg = he.", ru: "Ulugh Beg = he.", uz: "Ulugh Beg = he." },
          why: { en: "he → was: Ulugh Beg was a very clever child.", ru: "he → was: Ulugh Beg was a very clever child.", uz: "he → was: Ulugh Beg was a very clever child." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-read-e13", kind: "fix", instr: FIX,
          sentence: "Many students lives and studied there.", at: 2, answer: ["lived"],
          hint: { en: "The text is about the past.", ru: "Текст — о прошлом.", uz: "Matn o‘tgan zamon haqida." },
          why: { en: "lived and studied — both verbs are in the past.", ru: "lived and studied — оба глагола в прошедшем времени.", uz: "lived and studied — ikkala fe’l ham o‘tgan zamonda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-read-e14", kind: "order", instr: ORDER_Q,
          words: ["Where", "was", "Ulugh", "Beg", "born"], extra: ["did"],
          tr: { ru: "Где родился Улугбек?", uz: "Ulug‘bek qayerda tug‘ilgan?" },
          hint: { en: "Where + was + name + born? One word is extra.", ru: "Where + was + имя + born? Одно слово лишнее.", uz: "Where + was + ism + born? Bitta so‘z ortiqcha." },
          why: { en: "Where was Ulugh Beg born? — In Sultaniyeh.", ru: "Where was Ulugh Beg born? — In Sultaniyeh.", uz: "Where was Ulugh Beg born? — In Sultaniyeh." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-read-e15", kind: "order", instr: ORDER_Q,
          words: ["Who", "worked", "at", "the", "observatory"], extra: ["work"],
          tr: { ru: "Кто работал в обсерватории?", uz: "Rasadxonada kim ishlagan?" },
          hint: { en: "Who + past verb + place. One word is extra.", ru: "Who + глагол в прошедшем + место. Одно слово лишнее.", uz: "Who + o‘tgan zamondagi fe’l + joy. Bitta so‘z ortiqcha." },
          why: { en: "Who worked at the observatory? — Ulugh Beg and famous scientists.", ru: "Who worked at the observatory? — Улугбек и известные учёные.", uz: "Who worked at the observatory? — Ulug‘bek va mashhur olimlar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-read-e16", kind: "mc",
          instr: { en: "Choose the best answer.", ru: "Выберите лучший ответ.", uz: "Eng yaxshi javobni tanlang." },
          prompt: "What is another good title for the text?",
          options: ["A clever ruler who loved the stars", "A holiday in Iran", "Amir Temur's army"], answer: 0,
          hint: { en: "What is the whole text about?", ru: "О чём весь текст?", uz: "Butun matn nima haqida?" },
          why: { en: "The text is about Ulugh Beg: a ruler, a scientist and his observatory.", ru: "Текст об Улугбеке: правителе, учёном и его обсерватории.", uz: "Matn Ulug‘bek haqida: hukmdor, olim va uning rasadxonasi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-read-e17", kind: "dict", instr: DICT,
          say: "He loved mathematics and astronomy.",
          answer: ["He loved mathematics and astronomy."],
          hint: { en: "Five words. loved = love + d.", ru: "Пять слов. loved = love + d.", uz: "Besh so‘z. loved = love + d." },
          why: { en: "He loved mathematics and astronomy.", ru: "He loved mathematics and astronomy.", uz: "He loved mathematics and astronomy." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat these sentences about Ulugh Beg. Then close the text and tell his story in your own words.",
          ru: "Послушайте и повторите эти предложения об Улугбеке. Затем закройте текст и расскажите его историю своими словами.",
          uz: "Ulug‘bek haqidagi bu gaplarni tinglang va takrorlang. Keyin matnni yopib, uning hikoyasini o‘z so‘zlaringiz bilan aytib bering.",
        },
        lines: [
          { voice: "m", text: "Ulugh Beg was born in 1394.", tr: { ru: "Улугбек родился в 1394 году.", uz: "Ulug‘bek 1394-yilda tug‘ilgan." } },
          { voice: "f", text: "His grandfather was Amir Temur.", tr: { ru: "Его дедом был Амир Темур.", uz: "Uning bobosi Amir Temur edi." } },
          { voice: "m2", text: "He ruled Samarkand for forty years.", tr: { ru: "Он правил Самаркандом сорок лет.", uz: "U Samarqandni qirq yil boshqargan." } },
          { voice: "f2", text: "He created an observatory and watched the stars.", tr: { ru: "Он создал обсерваторию и наблюдал за звёздами.", uz: "U rasadxona barpo etdi va yulduzlarni kuzatdi." } },
          { voice: "m", text: "He died in 1449.", tr: { ru: "Он умер в 1449 году.", uz: "U 1449-yilda vafot etgan." } },
        ],
      },
      {
        t: "write", min: 35,
        prompt: {
          en: "Write a short biography of a famous person from history (for example Al-Khwarizmi, Ibn Sina or Alisher Navoi) or of an older person in your family. Use was / were and regular -ed verbs.",
          ru: "Напишите короткую биографию известного исторического человека (например, Аль-Хорезми, Ибн Сины или Алишера Навои) или пожилого члена вашей семьи. Используйте was / were и правильные глаголы на -ed.",
          uz: "Tarixdagi mashhur shaxs (masalan, Al-Xorazmiy, Ibn Sino yoki Alisher Navoiy) yoki oilangizdagi keksa odamning qisqa tarjimai holini yozing. was / were va -ed li to‘g‘ri fe’llarni ishlating.",
        },
        tips: [
          { en: "Follow time order: born → studied → worked → died / today.", ru: "Соблюдайте порядок: родился → учился → работал → умер / сегодня.", uz: "Vaqt tartibiga amal qiling: tug‘ilgan → o‘qigan → ishlagan → vafot etgan / bugun." },
          { en: "Use only regular verbs you know: lived, studied, worked, loved, visited, died.", ru: "Используйте только знакомые правильные глаголы: lived, studied, worked, loved, visited, died.", uz: "Faqat bilgan to‘g‘ri fe’llaringizni ishlating: lived, studied, worked, loved, visited, died." },
          { en: "Use present only for today: Today, people…", ru: "Настоящее время — только для сегодняшнего дня: Today, people…", uz: "Hozirgi zamon faqat bugun uchun: Today, people…" },
        ],
        model: "Al-Khwarizmi was a great scientist. He was born in Khorezm in about 780. Later he lived and worked in Baghdad. He studied mathematics, astronomy and geography. His books were very important for science. Today, students all over the world use the word algorithm, and this word comes from his name.",
        modelTr: {
          ru: "Аль-Хорезми был великим учёным. Он родился в Хорезме примерно в 780 году. Позже он жил и работал в Багдаде. Он изучал математику, астрономию и географию. Его книги были очень важны для науки. Сегодня студенты во всём мире используют слово «алгоритм», и это слово происходит от его имени.",
          uz: "Al-Xorazmiy buyuk olim edi. U taxminan 780-yilda Xorazmda tug‘ilgan. Keyinchalik u Bag‘dodda yashab, ijod qilgan. U matematika, astronomiya va geografiyani o‘rgangan. Uning kitoblari fan uchun juda muhim edi. Bugun butun dunyo talabalari “algoritm” so‘zini ishlatishadi va bu so‘z uning ismidan kelib chiqqan.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-past-read-q1", kind: "mc",
        instr: { en: "Choose the correct answer about the text.", ru: "Выберите правильный ответ по тексту.", uz: "Matn bo‘yicha to‘g‘ri javobni tanlang." },
        prompt: "Where was Ulugh Beg's observatory?",
        options: ["On a hill near Samarkand", "In Bukhara", "In Sultaniyeh"], answer: 0,
        hint: { en: "Find the word observatory.", ru: "Найдите слово observatory.", uz: "observatory so‘zini toping." },
        why: { en: "“…an observatory on a hill near Samarkand.”", ru: "“…an observatory on a hill near Samarkand.” — на холме под Самаркандом.", uz: "“…an observatory on a hill near Samarkand.” — Samarqand yaqinidagi tepalikda." },
      },
      {
        id: "a1-past-read-q2", kind: "fill", instr: FILL_VERB,
        prompt: "Ulugh Beg ___ (die) in 1449.",
        answer: ["died"],
        tr: { ru: "Улугбек умер в 1449 году.", uz: "Ulug‘bek 1449-yilda vafot etgan." },
        hint: { en: "die ends in -e.", ru: "die оканчивается на -e.", uz: "die -e bilan tugaydi." },
        why: { en: "die + d = died. No was.", ru: "die + d = died. Без was.", uz: "die + d = died. was siz." },
      },
      {
        id: "a1-past-read-q3", kind: "mc", instr: CHOOSE,
        prompt: "“Its main instrument was huge.” huge means…",
        options: ["very small", "very big", "very old"], answer: 1,
        hint: { en: "Think of a giant.", ru: "Представьте великана.", uz: "Bahaybat narsani tasavvur qiling." },
        why: { en: "huge = very, very big.", ru: "huge = огромный.", uz: "huge = ulkan, juda katta." },
      },
      {
        id: "a1-past-read-q4", kind: "fix", instr: FIX,
        sentence: "Ulugh Beg is born in 1394.", at: 2, answer: ["was"],
        hint: { en: "Birth is in the past.", ru: "Рождение — в прошлом.", uz: "Tug‘ilish o‘tgan zamonda." },
        why: { en: "Ulugh Beg was born in 1394.", ru: "Ulugh Beg was born in 1394.", uz: "Ulugh Beg was born in 1394." },
      },
      {
        id: "a1-past-read-q5", kind: "mc",
        instr: { en: "Choose the correct answer about the text.", ru: "Выберите правильный ответ по тексту.", uz: "Matn bo‘yicha to‘g‘ri javobni tanlang." },
        prompt: "What can tourists visit today?",
        options: ["His madrasa and the observatory museum", "His house in Iran", "The crater on the Moon"], answer: 0,
        hint: { en: "Read the last paragraph.", ru: "Прочитайте последний абзац.", uz: "Oxirgi xatboshini o‘qing." },
        why: { en: "“Today, tourists visit his madrasa and the museum at his observatory.”", ru: "“Today, tourists visit his madrasa and the museum at his observatory.”", uz: "“Today, tourists visit his madrasa and the museum at his observatory.”" },
      },
    ],
  },
  {
    id: "a1-past-listen", level: "a1", unit: "a1-u12", title: "Listening: yesterday",
    mins: 15, skills: ["listening", "grammar", "speaking"],
    goal: {
      en: "You will be able to understand people talking about yesterday or last weekend, catch time words and -ed endings, and tell someone about your own weekend.",
      ru: "Вы научитесь понимать, как люди рассказывают о вчерашнем дне или прошлых выходных, улавливать слова времени и окончания -ed и рассказывать о своих выходных.",
      uz: "Siz odamlarning kecha yoki o‘tgan dam olish kunlari haqidagi gaplarini tushunishni, vaqt so‘zlari va -ed qo‘shimchalarini ilg‘ashni hamda o‘z dam olish kunlaringiz haqida gapirib berishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Listen for time words first", ru: "Сначала слушайте слова времени", uz: "Avval vaqt so‘zlarini tinglang" },
        body: {
          en: "When people talk about the past, the time words tell you WHEN: yesterday, last weekend, on Saturday, in the morning, in the evening. They also tell you the order: first, then, after that. The -ed ending is short and hard to hear, especially /t/ and /d/: walked sounds like “walkt”. Don't worry — if you hear yesterday or last weekend, you know the story is in the past.",
          ru: "Когда люди говорят о прошлом, слова времени подсказывают, КОГДА это было: yesterday, last weekend, on Saturday, in the morning, in the evening. Они же показывают порядок: first (сначала), then (потом), after that (после этого). Окончание -ed короткое и плохо слышно, особенно /t/ и /d/: walked звучит как «уокт». Не переживайте: если вы услышали yesterday или last weekend, значит, рассказ о прошлом.",
          uz: "Odamlar o‘tmish haqida gapirganda vaqt so‘zlari QACHON bo‘lganini bildiradi: yesterday, last weekend, on Saturday, in the morning, in the evening. Ular tartibni ham ko‘rsatadi: first (avval), then (keyin), after that (shundan so‘ng). -ed qo‘shimchasi qisqa va qiyin eshitiladi, ayniqsa /t/ va /d/: walked “uokt” kabi eshitiladi. Xavotir olmang: yesterday yoki last weekend ni eshitsangiz, hikoya o‘tmish haqida ekanini bilasiz.",
        },
        rules: [
          { en: "WHEN: yesterday · last weekend · on Saturday · in the morning / evening", ru: "КОГДА: yesterday · last weekend · on Saturday · in the morning / evening", uz: "QACHON: yesterday · last weekend · on Saturday · in the morning / evening" },
          { en: "ORDER: first → then → after that → in the end", ru: "ПОРЯДОК: first → then → after that → in the end", uz: "TARTIB: first → then → after that → in the end" },
          { en: "Read the question before you listen, and listen for the key word.", ru: "Прочитайте вопрос до прослушивания и ловите ключевое слово.", uz: "Tinglashdan oldin savolni o‘qing va kalit so‘zni ilg‘ang." },
        ],
        pattern: "time word → past verb (-ed / was / were) → detail",
      },
      {
        t: "explain",
        head: { en: "Fast speech: was, were and -ed", ru: "Быстрая речь: was, were и -ed", uz: "Tez nutq: was, were va -ed" },
        body: {
          en: "In fast speech, was often sounds like /wəz/ and were like /wə/. The -ed often joins the next word: “walked to” sounds like “walk to”, “stayed at” sounds like “stay dat”. Use the meaning of the whole sentence. If the speaker said yesterday, the verb is past even if you didn't hear -ed. Don't use this listening trick in writing — in writing always add -ed.",
          ru: "В быстрой речи was часто звучит как /wəz/, а were — как /wə/. Окончание -ed сливается со следующим словом: «walked to» звучит почти как «walk to», «stayed at» — как «stay dat». Опирайтесь на смысл всего предложения: если говорящий сказал yesterday, глагол в прошедшем времени, даже если -ed не слышно. Но на письме -ed всегда нужно писать.",
          uz: "Tez nutqda was ko‘pincha /wəz/, were esa /wə/ kabi eshitiladi. -ed keyingi so‘z bilan qo‘shilib ketadi: “walked to” deyarli “walk to”, “stayed at” esa “stay dat” kabi eshitiladi. Butun gapning ma’nosiga tayaning: agar so‘zlovchi yesterday desa, -ed eshitilmasa ham fe’l o‘tgan zamonda. Lekin yozganda -ed ni doim yozing.",
        },
        rules: [
          { en: "was → /wəz/ · were → /wə/ · wasn't and weren't are always strong", ru: "was → /wəz/ · were → /wə/ · wasn't и weren't всегда звучат чётко", uz: "was → /wəz/ · were → /wə/ · wasn't va weren't doim aniq eshitiladi" },
          { en: "walked to → “walk-to” · stayed at → “stay-dat”", ru: "walked to → «уок-ту» · stayed at → «стэй-дэт»", uz: "walked to → “uok-tu” · stayed at → “stey-det”" },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "Yesterday was Sunday, so I wasn't at work.", tr: { ru: "Вчера было воскресенье, поэтому я не был на работе.", uz: "Kecha yakshanba edi, shuning uchun ishda emas edim." }, hl: "Yesterday" },
          { en: "In the morning I walked to the bazaar.", tr: { ru: "Утром я пошёл пешком на базар.", uz: "Ertalab bozorga piyoda bordim." }, hl: "In the morning" },
          {
            en: "Then I cooked lunch for my family.", tr: { ru: "Потом я приготовил обед для семьи.", uz: "Keyin oilam uchun tushlik tayyorladim." }, hl: "Then",
            note: { en: "then = after that; it shows the order.", ru: "then = после этого; показывает порядок.", uz: "then = shundan keyin; tartibni ko‘rsatadi." },
          },
          { en: "Last weekend I was in Samarkand.", tr: { ru: "В прошлые выходные я был в Самарканде.", uz: "O‘tgan dam olish kunlari Samarqandda edim." }, hl: "Last weekend" },
          { en: "On Saturday we visited the Registan.", tr: { ru: "В субботу мы посетили Регистан.", uz: "Shanba kuni Registonni ziyorat qildik." }, hl: "On Saturday" },
          { en: "It rained all day, so we stayed at home.", tr: { ru: "Весь день шёл дождь, поэтому мы остались дома.", uz: "Kun bo‘yi yomg‘ir yog‘di, shuning uchun uyda qoldik." }, hl: "rained" },
          {
            en: "After that we watched a film.", tr: { ru: "После этого мы посмотрели фильм.", uz: "Shundan so‘ng film ko‘rdik." }, hl: "After that",
            note: { en: "watched sounds like “watcht” — one syllable.", ru: "watched звучит как «уочт» — один слог.", uz: "watched “uocht” kabi eshitiladi — bitta bo‘g‘in." },
          },
          { en: "The food was delicious.", tr: { ru: "Еда была очень вкусной.", uz: "Ovqat juda mazali edi." }, hl: "was delicious" },
          { en: "We were very tired in the evening.", tr: { ru: "Вечером мы очень устали.", uz: "Kechqurun juda charchagan edik." }, hl: "were very tired" },
          { en: "My cousins arrived at six.", tr: { ru: "Мои двоюродные братья приехали в шесть.", uz: "Amakivachchalarim soat oltida kelishdi." }, hl: "arrived" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "weekend", ipa: "/ˌwiːkˈend/", pos: "noun", def: { en: "Saturday and Sunday", ru: "суббота и воскресенье", uz: "shanba va yakshanba" }, tr: { ru: "выходные", uz: "dam olish kunlari" }, ex: "How was your weekend?", exTr: { ru: "Как прошли твои выходные?", uz: "Dam olish kunlaring qanday o‘tdi?" } },
          { w: "then", ipa: "/ðen/", pos: "adverb", def: { en: "after that; next", ru: "после этого; затем", uz: "shundan keyin; so‘ng" }, tr: { ru: "потом", uz: "keyin" }, ex: "I had breakfast, then I walked to school.", exTr: { ru: "Я позавтракал, потом пошёл в школу.", uz: "Nonushta qildim, keyin maktabga piyoda bordim." } },
          { w: "bazaar", ipa: "/bəˈzɑː/", pos: "noun", def: { en: "a big market with many small shops", ru: "большой рынок со множеством лавок", uz: "ko‘p do‘konchalari bor katta bozor" }, tr: { ru: "базар", uz: "bozor" }, ex: "We walked to the bazaar for fruit.", exTr: { ru: "Мы сходили на базар за фруктами.", uz: "Meva olish uchun bozorga piyoda bordik." } },
          { w: "cousin", ipa: "/ˈkʌz.ən/", pos: "noun", def: { en: "the child of your aunt or uncle", ru: "ребёнок вашей тёти или дяди", uz: "xolangiz, ammangiz, amakingiz yoki tog‘angizning farzandi" }, tr: { ru: "двоюродный брат / сестра", uz: "amakivachcha, xolavachcha" }, ex: "My cousins visited us yesterday.", exTr: { ru: "Вчера к нам приходили двоюродные братья.", uz: "Kecha amakivachchalarim bizga mehmonga kelishdi." } },
          { w: "relax", ipa: "/rɪˈlæks/", pos: "verb", def: { en: "rest and do nothing hard", ru: "отдыхать, ничего трудного не делать", uz: "dam olmoq, og‘ir ish qilmaslik" }, tr: { ru: "отдыхать", uz: "hordiq chiqarmoq" }, ex: "On Sunday we relaxed at home.", exTr: { ru: "В воскресенье мы отдыхали дома.", uz: "Yakshanba kuni uyda dam oldik." } },
          { w: "enjoy", ipa: "/ɪnˈdʒɔɪ/", pos: "verb", def: { en: "like something while you do it", ru: "получать удовольствие от чего-то", uz: "biror narsadan zavq olmoq" }, tr: { ru: "наслаждаться", uz: "zavqlanmoq" }, ex: "We enjoyed the trip.", exTr: { ru: "Нам очень понравилась поездка.", uz: "Sayohatdan zavqlandik." } },
          { w: "arrive", ipa: "/əˈraɪv/", pos: "verb", def: { en: "come to a place", ru: "прибыть куда-то", uz: "biror joyga yetib kelmoq" }, tr: { ru: "прибывать, приезжать", uz: "yetib kelmoq" }, ex: "The train arrived at nine.", exTr: { ru: "Поезд прибыл в девять.", uz: "Poyezd soat to‘qqizda yetib keldi." } },
          { w: "rain", ipa: "/reɪn/", pos: "verb", def: { en: "when water falls from the sky", ru: "когда с неба падает вода", uz: "osmondan suv tushishi" }, tr: { ru: "идти (о дожде)", uz: "yomg‘ir yog‘moq" }, ex: "It rained all morning.", exTr: { ru: "Всё утро шёл дождь.", uz: "Ertalab bo‘yi yomg‘ir yog‘di." } },
          { w: "picnic", ipa: "/ˈpɪk.nɪk/", pos: "noun", def: { en: "a meal outside, for example in a park", ru: "еда на природе, например в парке", uz: "tashqarida, masalan bog‘da ovqatlanish" }, tr: { ru: "пикник", uz: "piknik, sayil" }, ex: "We wanted a picnic by the river.", exTr: { ru: "Мы хотели устроить пикник у реки.", uz: "Daryo bo‘yida piknik qilmoqchi edik." } },
          { w: "delicious", ipa: "/dɪˈlɪʃ.əs/", pos: "adjective", def: { en: "very good to eat", ru: "очень вкусный", uz: "juda mazali" }, tr: { ru: "очень вкусный", uz: "mazali" }, ex: "Grandma's plov was delicious.", exTr: { ru: "Бабушкин плов был очень вкусным.", uz: "Buvimning palovi juda mazali edi." } },
          { w: "terrible", ipa: "/ˈter.ə.bəl/", pos: "adjective", def: { en: "very bad", ru: "очень плохой", uz: "juda yomon" }, tr: { ru: "ужасный", uz: "dahshatli" }, ex: "The weather was terrible.", exTr: { ru: "Погода была ужасной.", uz: "Ob-havo dahshatli edi." } },
        ],
      },
      {
        t: "listen", title: "What did you do last weekend?",
        intro: {
          en: "Three people talk about their weekend. First listen for WHEN (time words), then for WHAT (the -ed verbs). Answer the questions before you read the transcript.",
          ru: "Три человека рассказывают о своих выходных. Сначала слушайте, КОГДА (слова времени), затем — ЧТО (глаголы на -ed). Ответьте на вопросы, прежде чем читать текст.",
          uz: "Uch kishi dam olish kunlari haqida gapiradi. Avval QACHON (vaqt so‘zlari), keyin NIMA (-ed fe’llar) ga quloq soling. Matnni o‘qishdan oldin savollarga javob bering.",
        },
        lines: [
          { who: "Aziz", voice: "m", text: "Hi, I'm Aziz. Yesterday was Sunday, so I wasn't at work.", tr: { ru: "Привет, я Азиз. Вчера было воскресенье, поэтому я не был на работе.", uz: "Salom, men Azizman. Kecha yakshanba edi, shuning uchun ishda emas edim." } },
          { who: "Aziz", voice: "m", text: "In the morning I walked to the bazaar with my father. We needed fruit and bread.", tr: { ru: "Утром я с папой пошёл пешком на базар. Нам нужны были фрукты и хлеб.", uz: "Ertalab dadam bilan bozorga piyoda bordik. Bizga meva va non kerak edi." } },
          { who: "Aziz", voice: "m", text: "Then I cooked lunch for the whole family.", tr: { ru: "Потом я приготовил обед для всей семьи.", uz: "Keyin butun oila uchun tushlik tayyorladim." } },
          { who: "Aziz", voice: "m", text: "In the evening my cousins visited us, and we played chess. It was a really nice day.", tr: { ru: "Вечером к нам пришли двоюродные братья, и мы играли в шахматы. Это был по-настоящему хороший день.", uz: "Kechqurun amakivachchalarim mehmonga kelishdi va shaxmat o‘ynadik. Juda yaxshi kun bo‘ldi." } },
          { who: "Sara", voice: "f", text: "Hello, I'm Sara from London. Last weekend I was in Samarkand with my friend Anna.", tr: { ru: "Здравствуйте, я Сара из Лондона. В прошлые выходные я была в Самарканде с подругой Анной.", uz: "Salom, men Londonlik Saraman. O‘tgan dam olish kunlari dugonam Anna bilan Samarqandda edim." } },
          { who: "Sara", voice: "f", text: "On Saturday we visited the Registan. It was very hot — thirty-five degrees!", tr: { ru: "В субботу мы посетили Регистан. Было очень жарко — тридцать пять градусов!", uz: "Shanba kuni Registonni ziyorat qildik. Havo juda issiq edi — o‘ttiz besh daraja!" } },
          { who: "Sara", voice: "f", text: "In the evening we tried plov at a small café. It was delicious.", tr: { ru: "Вечером мы попробовали плов в маленьком кафе. Он был очень вкусный.", uz: "Kechqurun kichik kafeda palov tatib ko‘rdik. Juda mazali edi." } },
          { who: "Sara", voice: "f", text: "On Sunday we were very tired, so we relaxed in the hotel.", tr: { ru: "В воскресенье мы очень устали, поэтому отдыхали в гостинице.", uz: "Yakshanba kuni juda charchagan edik, shuning uchun mehmonxonada dam oldik." } },
          { who: "Olga", voice: "f2", text: "Hi, my name's Olga. Last Saturday was terrible!", tr: { ru: "Привет, меня зовут Ольга. Прошлая суббота была ужасной!", uz: "Salom, ismim Olga. O‘tgan shanba dahshatli bo‘ldi!" } },
          { who: "Olga", voice: "f2", text: "I wanted a picnic in the park with my friends, but it rained all day.", tr: { ru: "Я хотела устроить пикник в парке с друзьями, но весь день шёл дождь.", uz: "Do‘stlarim bilan bog‘da piknik qilmoqchi edim, lekin kun bo‘yi yomg‘ir yog‘di." } },
          { who: "Olga", voice: "f2", text: "So we stayed at home and watched films. We ordered pizza. The films were boring, but the pizza was good!", tr: { ru: "Поэтому мы остались дома и смотрели фильмы. Мы заказали пиццу. Фильмы были скучные, а пицца — вкусная!", uz: "Shuning uchun uyda qolib, film ko‘rdik. Pitsa buyurtma qildik. Filmlar zerikarli edi, pitsa esa yaxshi edi!" } },
          { who: "Olga", voice: "f2", text: "And on Sunday the weather was perfect… but I was at work!", tr: { ru: "А в воскресенье погода была идеальной… но я была на работе!", uz: "Yakshanba kuni esa ob-havo a’lo edi… lekin men ishda edim!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Yesterday I walk to the bazaar.", right: "Yesterday I walked to the bazaar.",
            why: { en: "You may not HEAR the -ed, but you must WRITE it after yesterday.", ru: "-ed может быть не слышно, но после yesterday его обязательно нужно писать.", uz: "-ed eshitilmasligi mumkin, lekin yesterday dan keyin uni albatta yozish kerak." },
          },
          {
            wrong: "Last weekend I am in Samarkand.", right: "Last weekend I was in Samarkand.",
            why: { en: "Last weekend = past → was, not am.", ru: "Last weekend — прошлое → was, а не am.", uz: "Last weekend — o‘tgan zamon → am emas, was." },
          },
          {
            wrong: "Yesterday I was tired, so I relax at home.", right: "Yesterday I was tired, so I relaxed at home.",
            why: { en: "Keep the whole story in the past: was … relaxed. Don't jump back to the present.", ru: "Весь рассказ — в прошедшем времени: was … relaxed. Не перескакивайте в настоящее.", uz: "Butun hikoya o‘tgan zamonda bo‘lsin: was … relaxed. Hozirgi zamonga o‘tib ketmang." },
          },
          {
            wrong: "It was rain all day.", right: "It rained all day.",
            why: { en: "rain is a verb here: it rained. Don't add was.", ru: "Здесь rain — глагол: it rained. Was не нужен.", uz: "Bu yerda rain — fe’l: it rained. was kerak emas." },
          },
          {
            wrong: "The films was boring.", right: "The films were boring.",
            why: { en: "films = they → were.", ru: "films = they → were.", uz: "films = they → were." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-past-listen-e1", kind: "listen", instr: LISTEN,
          say: "Hi, I'm Aziz. Yesterday was Sunday, so I wasn't at work.",
          prompt: "Why wasn't Aziz at work?",
          options: ["It was Sunday.", "He was ill.", "He was on holiday."], answer: 0,
          hint: { en: "Listen for the day.", ru: "Слушайте название дня.", uz: "Kun nomiga quloq soling." },
          why: { en: "“Yesterday was Sunday, so I wasn't at work.”", ru: "“Yesterday was Sunday, so I wasn't at work.” — было воскресенье.", uz: "“Yesterday was Sunday, so I wasn't at work.” — yakshanba edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-listen-e2", kind: "listen", instr: LISTEN,
          say: "In the morning I walked to the bazaar with my father. We needed fruit and bread.",
          prompt: "Who was with Aziz at the bazaar?",
          options: ["His father", "His cousins", "His mother"], answer: 0,
          wrong: { 1: { en: "His cousins came in the evening.", ru: "Двоюродные братья пришли вечером.", uz: "Amakivachchalari kechqurun kelishgan." } },
          hint: { en: "Listen for “with my…”.", ru: "Слушайте “with my…”.", uz: "“with my…” ga quloq soling." },
          why: { en: "“I walked to the bazaar with my father.”", ru: "“I walked to the bazaar with my father.” — с папой.", uz: "“I walked to the bazaar with my father.” — dadasi bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-listen-e3", kind: "listen", instr: LISTEN,
          say: "In the evening my cousins visited us, and we played chess.",
          prompt: "In the evening, Aziz and his cousins played…",
          options: ["chess", "football", "cards"], answer: 0,
          hint: { en: "Listen to the end of the sentence.", ru: "Слушайте конец предложения.", uz: "Gapning oxirini tinglang." },
          why: { en: "“…and we played chess.”", ru: "“…and we played chess.” — играли в шахматы.", uz: "“…and we played chess.” — shaxmat o‘ynashdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-listen-e4", kind: "listen", instr: LISTEN,
          say: "Hello, I'm Sara from London. Last weekend I was in Samarkand with my friend Anna.",
          prompt: "Where was Sara last weekend?",
          options: ["In London", "In Samarkand", "In Bukhara"], answer: 1,
          wrong: { 0: { en: "Sara is from London, but last weekend she was in Samarkand.", ru: "Сара из Лондона, но в прошлые выходные она была в Самарканде.", uz: "Sara Londondan, lekin o‘tgan dam olish kunlari Samarqandda edi." } },
          hint: { en: "Listen for “Last weekend I was in…”.", ru: "Слушайте “Last weekend I was in…”.", uz: "“Last weekend I was in…” ga quloq soling." },
          why: { en: "“Last weekend I was in Samarkand.”", ru: "“Last weekend I was in Samarkand.”", uz: "“Last weekend I was in Samarkand.”" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-listen-e5", kind: "listen", instr: LISTEN,
          say: "On Saturday we visited the Registan. It was very hot — thirty-five degrees!",
          prompt: "What was the weather like on Saturday?",
          options: ["Cold", "Very hot", "Rainy"], answer: 1,
          hint: { en: "Thirty-five degrees is…", ru: "Тридцать пять градусов — это…", uz: "O‘ttiz besh daraja — bu…" },
          why: { en: "“It was very hot — thirty-five degrees!”", ru: "“It was very hot.” — было очень жарко.", uz: "“It was very hot.” — havo juda issiq edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-listen-e6", kind: "listen", instr: LISTEN,
          say: "On Sunday we were very tired, so we relaxed in the hotel.",
          prompt: "On Sunday, Sara and Anna…",
          options: ["relaxed in the hotel", "visited the Registan", "walked to the bazaar"], answer: 0,
          wrong: { 1: { en: "They visited the Registan on Saturday.", ru: "Регистан они посетили в субботу.", uz: "Ular Registonga shanba kuni borishgan." } },
          hint: { en: "Listen for “On Sunday”.", ru: "Слушайте “On Sunday”.", uz: "“On Sunday” ga quloq soling." },
          why: { en: "“…so we relaxed in the hotel.”", ru: "“…so we relaxed in the hotel.” — отдыхали в гостинице.", uz: "“…so we relaxed in the hotel.” — mehmonxonada dam olishdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-listen-e7", kind: "listen", instr: LISTEN,
          say: "I wanted a picnic in the park with my friends, but it rained all day.",
          prompt: "Why was there no picnic?",
          options: ["It rained.", "The park was closed.", "Her friends were ill."], answer: 0,
          hint: { en: "Listen after “but”.", ru: "Слушайте, что идёт после “but”.", uz: "“but” dan keyingi qismni tinglang." },
          why: { en: "“…but it rained all day.”", ru: "“…but it rained all day.” — весь день шёл дождь.", uz: "“…but it rained all day.” — kun bo‘yi yomg‘ir yog‘di." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-listen-e8", kind: "listen", instr: LISTEN,
          say: "So we stayed at home and watched films. We ordered pizza. The films were boring, but the pizza was good!",
          prompt: "What was good?",
          options: ["The films", "The pizza", "The weather"], answer: 1,
          wrong: { 0: { en: "The films were boring.", ru: "Фильмы были скучными.", uz: "Filmlar zerikarli edi." } },
          hint: { en: "Two things: one was boring, one was good.", ru: "Две вещи: одна скучная, другая хорошая.", uz: "Ikki narsa: biri zerikarli, biri yaxshi." },
          why: { en: "“The films were boring, but the pizza was good!”", ru: "“The films were boring, but the pizza was good!”", uz: "“The films were boring, but the pizza was good!”" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-listen-e9", kind: "listen", instr: LISTEN,
          say: "And on Sunday the weather was perfect… but I was at work!",
          prompt: "Where was Olga on Sunday?",
          options: ["In the park", "At work", "At home"], answer: 1,
          hint: { en: "Listen to the end.", ru: "Слушайте конец.", uz: "Oxirini tinglang." },
          why: { en: "“…but I was at work!” — the weather was perfect, but she was at work.", ru: "“…but I was at work!” — погода была отличной, но она работала.", uz: "“…but I was at work!” — ob-havo a’lo edi, lekin u ishda edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-listen-e10", kind: "listen",
          instr: { en: "Listen and choose the verb you hear.", ru: "Послушайте и выберите глагол, который слышите.", uz: "Tinglang va eshitgan fe’lingizni tanlang." },
          say: "We walked to the park yesterday.",
          prompt: "Which verb do you hear?",
          options: ["walk", "walks", "walked"], answer: 2,
          wrong: { 0: { en: "The -ed /t/ is short, but yesterday tells you it's the past.", ru: "-ed /t/ короткое, но yesterday подсказывает, что это прошлое.", uz: "-ed /t/ qisqa, lekin yesterday bu o‘tgan zamon ekanini ko‘rsatadi." } },
          hint: { en: "Listen for a short /t/ and the time word.", ru: "Слушайте короткий /t/ и слово времени.", uz: "Qisqa /t/ va vaqt so‘ziga quloq soling." },
          why: { en: "walked /wɔːkt/ — past, with yesterday.", ru: "walked /wɔːkt/ — прошедшее время, вместе с yesterday.", uz: "walked /wɔːkt/ — o‘tgan zamon, yesterday bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-listen-e11", kind: "listen",
          instr: { en: "Listen and choose the sentence you hear.", ru: "Послушайте и выберите предложение, которое слышите.", uz: "Tinglang va eshitgan gapingizni tanlang." },
          say: "Where were you last weekend?",
          prompt: "What do you hear?",
          options: ["Where were you last weekend?", "Where are you this weekend?", "Where was he last weekend?"], answer: 0,
          hint: { en: "were sounds like /wə/ in fast speech.", ru: "were в быстрой речи звучит как /wə/.", uz: "were tez nutqda /wə/ kabi eshitiladi." },
          why: { en: "“Where were you last weekend?” — were /wə/ + you + last.", ru: "“Where were you last weekend?” — were /wə/ + you + last.", uz: "“Where were you last weekend?” — were /wə/ + you + last." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-listen-e12", kind: "match",
          instr: { en: "Match each speaker with what they did.", ru: "Соедините каждого говорящего с тем, что он сделал.", uz: "Har bir so‘zlovchini qilgan ishi bilan moslang." },
          pairs: [
            { en: "Aziz", m: { en: "cooked lunch for his family", ru: "приготовил обед для семьи", uz: "oilasi uchun tushlik tayyorladi" } },
            { en: "Sara", m: { en: "tried plov at a café", ru: "попробовала плов в кафе", uz: "kafeda palov tatib ko‘rdi" } },
            { en: "Olga", m: { en: "stayed at home because of the rain", ru: "осталась дома из-за дождя", uz: "yomg‘ir sababli uyda qoldi" } },
          ],
          hint: { en: "Remember the three stories.", ru: "Вспомните три рассказа.", uz: "Uchta hikoyani eslang." },
          why: { en: "Aziz cooked lunch, Sara tried plov in Samarkand, Olga stayed at home because it rained.", ru: "Азиз приготовил обед, Сара попробовала плов в Самарканде, Ольга осталась дома из-за дождя.", uz: "Aziz tushlik tayyorladi, Sara Samarqandda palov tatib ko‘rdi, Olga yomg‘ir sababli uyda qoldi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-listen-e13", kind: "multi",
          instr: { en: "Choose all the sentences that are true.", ru: "Выберите все верные предложения.", uz: "Barcha to‘g‘ri gaplarni tanlang." },
          prompt: "Which sentences are true?",
          options: ["Aziz's cousins visited him in the evening.", "Sara was in Samarkand alone.", "Olga watched films on Saturday.", "The weather on Sunday was bad for Olga."], answer: [0, 2],
          hint: { en: "Sara was with Anna; Olga's Sunday weather was perfect.", ru: "Сара была с Анной; в воскресенье у Ольги погода была идеальной.", uz: "Sara Anna bilan edi; yakshanba kuni Olga uchun ob-havo a’lo edi." },
          why: { en: "True: the cousins visited Aziz in the evening; Olga watched films on Saturday. False: Sara was with Anna; Sunday's weather was perfect.", ru: "Верно: двоюродные братья пришли к Азизу вечером; Ольга смотрела фильмы в субботу. Неверно: Сара была с Анной; погода в воскресенье была идеальной.", uz: "To‘g‘ri: amakivachchalari Azizga kechqurun kelishdi; Olga shanba kuni film ko‘rdi. Noto‘g‘ri: Sara Anna bilan edi; yakshanba kuni ob-havo a’lo edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-listen-e14", kind: "fill",
          instr: { en: "Complete with one word from the listening.", ru: "Дополните одним словом из аудио.", uz: "Tinglangan matndagi bitta so‘z bilan to‘ldiring." },
          prompt: "Olga's Saturday was ___ because it rained all day.",
          answer: ["terrible"],
          tr: { ru: "Суббота у Ольги была ужасной, потому что весь день шёл дождь.", uz: "Olganing shanbasi dahshatli bo‘ldi, chunki kun bo‘yi yomg‘ir yog‘di." },
          hint: { en: "A word meaning “very bad”.", ru: "Слово со значением «очень плохой».", uz: "“Juda yomon” ma’nosidagi so‘z." },
          why: { en: "“Last Saturday was terrible!”", ru: "“Last Saturday was terrible!” — прошлая суббота была ужасной.", uz: "“Last Saturday was terrible!” — o‘tgan shanba dahshatli bo‘ldi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-listen-e15", kind: "dict", instr: DICT,
          say: "I walked to the bazaar with my father.",
          answer: ["I walked to the bazaar with my father."],
          hint: { en: "Don't forget -ed on walked.", ru: "Не забудьте -ed в walked.", uz: "walked dagi -ed ni unutmang." },
          why: { en: "I walked to the bazaar with my father.", ru: "I walked to the bazaar with my father.", uz: "I walked to the bazaar with my father." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-listen-e16", kind: "dict", instr: DICT,
          say: "It was very hot in Samarkand.",
          answer: ["It was very hot in Samarkand."],
          hint: { en: "Six words. was sounds like /wəz/.", ru: "Шесть слов. was звучит как /wəz/.", uz: "Olti so‘z. was /wəz/ kabi eshitiladi." },
          why: { en: "It was very hot in Samarkand.", ru: "It was very hot in Samarkand.", uz: "It was very hot in Samarkand." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-past-listen-e17", kind: "dict", instr: DICT,
          say: "We stayed at home and watched films.",
          answer: ["We stayed at home and watched films."],
          hint: { en: "Two -ed verbs: one /d/, one /t/.", ru: "Два глагола на -ed: один с /d/, другой с /t/.", uz: "Ikkita -ed fe’l: biri /d/, biri /t/." },
          why: { en: "stayed /steɪd/ and watched /wɒtʃt/ — both spelled -ed.", ru: "stayed /steɪd/ и watched /wɒtʃt/ — оба пишутся с -ed.", uz: "stayed /steɪd/ va watched /wɒtʃt/ — ikkalasi ham -ed bilan yoziladi." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Read Madina's part aloud. Then answer Tom's questions about YOUR last weekend.",
          ru: "Прочитайте вслух реплики Мадины. Затем ответьте на вопросы Тома о ВАШИХ прошлых выходных.",
          uz: "Madinaning gaplarini ovoz chiqarib o‘qing. Keyin Tomning savollariga O‘ZINGIZNING o‘tgan dam olish kunlaringiz haqida javob bering.",
        },
        lines: [
          { who: "Tom", voice: "m", text: "Hi, Madina! How was your weekend?", tr: { ru: "Привет, Мадина! Как прошли выходные?", uz: "Salom, Madina! Dam olish kunlaring qanday o‘tdi?" } },
          { who: "Madina", voice: "f", text: "It was great, thanks! On Saturday I visited my grandmother.", tr: { ru: "Отлично, спасибо! В субботу я навестила бабушку.", uz: "Zo‘r o‘tdi, rahmat! Shanba kuni buvimni ko‘rgani bordim." } },
          { who: "Tom", voice: "m", text: "Nice! Where was she?", tr: { ru: "Здорово! А где она была?", uz: "Zo‘r! U qayerda edi?" } },
          { who: "Madina", voice: "f", text: "At her house in Bukhara. We cooked together and talked a lot.", tr: { ru: "У себя дома в Бухаре. Мы вместе готовили и много разговаривали.", uz: "Buxorodagi uyida. Birga ovqat pishirdik va ko‘p gaplashdik." } },
          { who: "Tom", voice: "m", text: "And on Sunday?", tr: { ru: "А в воскресенье?", uz: "Yakshanba kuni-chi?" } },
          { who: "Madina", voice: "f", text: "I was tired, so I stayed at home and relaxed.", tr: { ru: "Я устала, поэтому осталась дома и отдыхала.", uz: "Charchagan edim, shuning uchun uyda qolib dam oldim." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about yesterday or last weekend. Say when (in the morning, then, in the evening), what you did (-ed verbs) and how it was (was / were).",
          ru: "Напишите о вчерашнем дне или прошлых выходных. Скажите, когда (in the morning, then, in the evening), что вы делали (глаголы на -ed) и как всё прошло (was / were).",
          uz: "Kecha yoki o‘tgan dam olish kunlari haqida yozing. Qachon (in the morning, then, in the evening), nima qilganingiz (-ed fe’llar) va qanday o‘tganini (was / were) ayting.",
        },
        tips: [
          { en: "Use order words: first, then, after that, in the evening.", ru: "Используйте слова порядка: first, then, after that, in the evening.", uz: "Tartib so‘zlarini ishlating: first, then, after that, in the evening." },
          { en: "Write -ed even if you don't hear it: walked, stayed.", ru: "Пишите -ed, даже если его не слышно: walked, stayed.", uz: "-ed eshitilmasa ham yozing: walked, stayed." },
          { en: "Finish with your opinion: It was a great / boring day.", ru: "Закончите своим мнением: It was a great / boring day.", uz: "Fikringiz bilan yakunlang: It was a great / boring day." },
        ],
        model: "Yesterday was Saturday. In the morning I cleaned my room and helped my mother. Then I walked to the park with my sister. The weather was warm and sunny. After that we visited our cousins, and we played football in their garden. In the evening I was very tired, but happy. It was a great day!",
        modelTr: {
          ru: "Вчера была суббота. Утром я убрал комнату и помог маме. Потом я пошёл с сестрой в парк. Погода была тёплая и солнечная. После этого мы навестили двоюродных братьев и играли в футбол у них в саду. Вечером я очень устал, но был счастлив. Это был отличный день!",
          uz: "Kecha shanba edi. Ertalab xonamni yig‘ishtirdim va onamga yordam berdim. Keyin singlim bilan bog‘ga piyoda bordim. Ob-havo iliq va quyoshli edi. Shundan so‘ng amakivachchalarimnikiga bordik va ularning hovlisida futbol o‘ynadik. Kechqurun juda charchagan, lekin xursand edim. Ajoyib kun bo‘ldi!",
        },
      },
    ],
    quiz: [
      {
        id: "a1-past-listen-q1", kind: "listen", instr: LISTEN,
        say: "Last Friday I watched a football match with my brother.",
        prompt: "Who was with the speaker?",
        options: ["The speaker's brother", "The speaker's father", "The speaker's friend"], answer: 0,
        hint: { en: "Listen for “with my…”.", ru: "Слушайте “with my…”.", uz: "“with my…” ga quloq soling." },
        why: { en: "“…with my brother.”", ru: "“…with my brother.” — с братом.", uz: "“…with my brother.” — akasi / ukasi bilan." },
      },
      {
        id: "a1-past-listen-q2", kind: "listen", instr: LISTEN,
        say: "We arrived in Bukhara two days ago, and the weather was lovely.",
        prompt: "They arrived in Bukhara…",
        options: ["two days ago", "last week", "yesterday"], answer: 0,
        hint: { en: "Listen for the time word.", ru: "Слушайте слово времени.", uz: "Vaqt so‘ziga quloq soling." },
        why: { en: "“We arrived in Bukhara two days ago.”", ru: "“We arrived in Bukhara two days ago.” — два дня назад.", uz: "“We arrived in Bukhara two days ago.” — ikki kun oldin." },
      },
      {
        id: "a1-past-listen-q3", kind: "dict", instr: DICT,
        say: "My cousins visited us last weekend.",
        answer: ["My cousins visited us last weekend."],
        hint: { en: "visited = /ɪd/ — an extra syllable.", ru: "visited = /ɪd/ — лишний слог.", uz: "visited = /ɪd/ — qo‘shimcha bo‘g‘in." },
        why: { en: "My cousins visited us last weekend.", ru: "My cousins visited us last weekend.", uz: "My cousins visited us last weekend." },
      },
      {
        id: "a1-past-listen-q4", kind: "listen",
        instr: { en: "Listen and choose the sentence you hear.", ru: "Послушайте и выберите предложение, которое слышите.", uz: "Tinglang va eshitgan gapingizni tanlang." },
        say: "I cleaned my room yesterday.",
        prompt: "What do you hear?",
        options: ["I clean my room every day.", "I cleaned my room yesterday.", "I'm cleaning my room now."], answer: 1,
        hint: { en: "Listen for the time word.", ru: "Слушайте слово времени.", uz: "Vaqt so‘ziga quloq soling." },
        why: { en: "cleaned + yesterday = the past.", ru: "cleaned + yesterday = прошедшее время.", uz: "cleaned + yesterday = o‘tgan zamon." },
      },
      {
        id: "a1-past-listen-q5", kind: "fill", instr: FILL_VERB,
        prompt: "The weather was bad, so we ___ (stay) at home.",
        answer: ["stayed"],
        tr: { ru: "Погода была плохая, поэтому мы остались дома.", uz: "Ob-havo yomon edi, shuning uchun uyda qoldik." },
        hint: { en: "vowel + y → just -ed.", ru: "гласная + y → просто -ed.", uz: "unli + y → faqat -ed." },
        why: { en: "stay → stayed.", ru: "stay → stayed.", uz: "stay → stayed." },
      },
    ],
  },
];
