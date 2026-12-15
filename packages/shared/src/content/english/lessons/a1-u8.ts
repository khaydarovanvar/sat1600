/* English Academy · unit a1-u8 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a1-prep-time", level: "a1", unit: "a1-u8", title: "in, on, at: time",
    mins: 20, skills: ["grammar", "speaking", "writing"],
    goal: {
      en: "You will be able to say when things happen with at, on and in, and know when to use no preposition at all.",
      ru: "Вы научитесь говорить, когда что-то происходит, с помощью at, on и in, и узнаете, когда предлог вообще не нужен.",
      uz: "Siz at, on va in yordamida biror ish qachon bo‘lishini aytishni va qachon predlog umuman kerak emasligini o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "at → on → in: from small to big", ru: "at → on → in: от маленького к большому", uz: "at → on → in: kichikdan kattaga" },
        body: {
          en: "In Russian you say в for almost every time: в пять часов, в понедельник, в мае. In Uzbek you add -da: soat beshda, dushanbada, mayda. English has THREE words. Think of a pyramid: at for a small, exact point (a clock time), on for a day, in for a long period (a month, a year, a season, a part of the day).",
          ru: "По-русски почти всегда говорят «в»: в пять часов, в понедельник, в мае. В английском ТРИ разных предлога. Представьте пирамиду: at — для маленькой точной точки (время на часах), on — для дня, in — для длинного периода (месяц, год, время года, часть дня).",
          uz: "O‘zbek tilida deyarli har doim -da qo‘shimchasi qo‘shiladi: soat beshda, dushanbada, mayda. Ingliz tilida esa UCHTA predlog bor. Piramidani tasavvur qiling: at — kichik, aniq nuqta uchun (soat), on — kun uchun, in — uzun davr uchun (oy, yil, fasl, kun qismi).",
        },
        rules: [
          { en: "at + clock time: at 7 o'clock, at half past nine, at noon, at midnight. Also: at night, at lunchtime, at the weekend (British English).", ru: "at + время на часах: at 7 o'clock, at half past nine, at noon, at midnight. Также: at night (ночью), at lunchtime (в обед), at the weekend (в выходные, британский вариант).", uz: "at + soat: at 7 o'clock, at half past nine, at noon, at midnight. Shuningdek: at night (kechasi), at lunchtime (tushlik payti), at the weekend (dam olish kunlari, Britaniya varianti)." },
          { en: "on + day or date: on Monday, on Fridays, on 5 May, on my birthday, on New Year's Day, on Sunday morning.", ru: "on + день или дата: on Monday, on Fridays, on 5 May, on my birthday, on New Year's Day, on Sunday morning.", uz: "on + kun yoki sana: on Monday, on Fridays, on 5 May, on my birthday, on New Year's Day, on Sunday morning." },
          { en: "in + month, year, season, part of the day: in May, in 2026, in winter, in the morning, in the afternoon, in the evening.", ru: "in + месяц, год, время года, часть дня: in May, in 2026, in winter, in the morning, in the afternoon, in the evening.", uz: "in + oy, yil, fasl, kun qismi: in May, in 2026, in winter, in the morning, in the afternoon, in the evening." },
          { en: "Careful: in the morning, BUT on Monday morning (a day is in the phrase, so on wins). And in the evening, BUT at night.", ru: "Внимание: in the morning, НО on Monday morning (в выражении есть день — значит, on). И in the evening, НО at night.", uz: "Diqqat: in the morning, LEKIN on Monday morning (iborada kun bor — demak, on). Va in the evening, LEKIN at night." },
        ],
        pattern: "at + 7:30 / night / the weekend · on + Monday / 5 May · in + May / 2026 / winter / the morning",
      },
      {
        t: "explain",
        head: { en: "No preposition: this, next, last, every", ru: "Без предлога: this, next, last, every", uz: "Predlogsiz: this, next, last, every" },
        body: {
          en: "Before this, next, last and every, English uses NO preposition: this morning, next week, last year, every Sunday. The same with today, tomorrow and yesterday. This is a very common mistake: Russian «в следующий понедельник» and Uzbek “keyingi dushanbada” make students add on or in.",
          ru: "Перед this, next, last и every предлог НЕ ставится: this morning (сегодня утром), next week (на следующей неделе), last year (в прошлом году), every Sunday (каждое воскресенье). То же с today, tomorrow, yesterday. Это очень частая ошибка: русское «в следующий понедельник» подталкивает поставить on или in.",
          uz: "this, next, last va every oldidan predlog QO‘YILMAYDI: this morning (bugun ertalab), next week (keyingi haftada), last year (o‘tgan yili), every Sunday (har yakshanba). today, tomorrow, yesterday bilan ham shunday. Bu juda ko‘p uchraydigan xato: o‘zbekcha “keyingi dushanbada” dagi -da tufayli o‘quvchilar on yoki in qo‘shib yuborishadi.",
        },
        rules: [
          { en: "✗ on next Monday → ✓ next Monday · ✗ in this year → ✓ this year · ✗ at every day → ✓ every day", ru: "✗ on next Monday → ✓ next Monday · ✗ in this year → ✓ this year · ✗ at every day → ✓ every day", uz: "✗ on next Monday → ✓ next Monday · ✗ in this year → ✓ this year · ✗ at every day → ✓ every day" },
          { en: "Questions: When is the match? — On Saturday. What time does it start? — At four. When is your holiday? — In July.", ru: "Вопросы: When is the match? — On Saturday. What time does it start? — At four. When is your holiday? — In July.", uz: "Savollar: When is the match? — On Saturday. What time does it start? — At four. When is your holiday? — In July." },
          { en: "Word order: a time phrase usually goes at the END of the sentence: I play chess on Fridays. You can also put it first: On Fridays, I play chess.", ru: "Порядок слов: выражение времени обычно стоит в КОНЦЕ: I play chess on Fridays. Можно поставить и в начало: On Fridays, I play chess.", uz: "So‘z tartibi: vaqt iborasi odatda gap OXIRIDA turadi: I play chess on Fridays. Gap boshida ham kelishi mumkin: On Fridays, I play chess." },
        ],
        pattern: "this / next / last / every + time word (no at, on, in)",
      },
      {
        t: "examples",
        items: [
          { en: "The film starts at eight o'clock.", tr: { ru: "Фильм начинается в восемь часов.", uz: "Film soat sakkizda boshlanadi." }, hl: "at eight o'clock" },
          { en: "I read books at night.", tr: { ru: "Я читаю книги ночью.", uz: "Men kechasi kitob o‘qiyman." }, hl: "at night" },
          {
            en: "We visit our grandparents at the weekend.", tr: { ru: "В выходные мы навещаем бабушку и дедушку.", uz: "Dam olish kunlari biz buvi va bobomiznikiga boramiz." }, hl: "at the weekend",
            note: { en: "British English says at the weekend; American English says on the weekend. Both are correct.", ru: "В британском английском говорят at the weekend, в американском — on the weekend. Оба варианта правильные.", uz: "Britaniya inglizchasida at the weekend, Amerika inglizchasida on the weekend deyiladi. Ikkalasi ham to‘g‘ri." },
          },
          { en: "My English lessons are on Tuesdays and Thursdays.", tr: { ru: "Мои уроки английского — по вторникам и четвергам.", uz: "Ingliz tili darslarim seshanba va payshanba kunlari." }, hl: "on Tuesdays and Thursdays" },
          { en: "Independence Day in Uzbekistan is on 1 September.", tr: { ru: "День независимости в Узбекистане — 1 сентября.", uz: "O‘zbekistonda Mustaqillik kuni — 1-sentabr." }, hl: "on 1 September" },
          { en: "Navruz is in March.", tr: { ru: "Навруз — в марте.", uz: "Navro‘z mart oyida." }, hl: "in March" },
          { en: "It's very hot in Tashkent in summer.", tr: { ru: "Летом в Ташкенте очень жарко.", uz: "Yozda Toshkentda juda issiq bo‘ladi." }, hl: "in summer" },
          { en: "Anna does yoga in the morning.", tr: { ru: "Анна занимается йогой утром.", uz: "Anna ertalab yoga bilan shug‘ullanadi." }, hl: "in the morning" },
          {
            en: "We have a test on Monday morning.", tr: { ru: "У нас контрольная в понедельник утром.", uz: "Bizda dushanba kuni ertalab test bor." }, hl: "on Monday morning",
            note: { en: "A day + part of the day → on: on Monday morning, on Friday evening.", ru: "День + часть дня → on: on Monday morning, on Friday evening.", uz: "Kun + kun qismi → on: on Monday morning, on Friday evening." },
          },
          {
            en: "Timur goes to the gym every day.", tr: { ru: "Тимур ходит в спортзал каждый день.", uz: "Temur har kuni sport zaliga boradi." }, hl: "every day",
            note: { en: "every, this, next, last → no preposition.", ru: "every, this, next, last → без предлога.", uz: "every, this, next, last → predlogsiz." },
          },
          { en: "We fly to London next week.", tr: { ru: "На следующей неделе мы летим в Лондон.", uz: "Keyingi haftada biz Londonga uchamiz." }, hl: "next week" },
          { en: "Dilnoza starts school in 2027.", tr: { ru: "Дильноза идёт в школу в 2027 году.", uz: "Dilnoza 2027-yilda maktabga boradi." }, hl: "in 2027" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "weekend", ipa: "/ˌwiːkˈend/", pos: "noun", def: { en: "Saturday and Sunday, when many people don't work", ru: "суббота и воскресенье, когда многие не работают", uz: "shanba va yakshanba, ko‘pchilik ishlamaydigan kunlar" }, tr: { ru: "выходные", uz: "dam olish kunlari" }, ex: "What do you do at the weekend?", exTr: { ru: "Что ты делаешь в выходные?", uz: "Dam olish kunlari nima qilasan?" } },
          { w: "noon", ipa: "/nuːn/", pos: "noun", def: { en: "12 o'clock in the day", ru: "12 часов дня", uz: "kunduzi soat 12" }, tr: { ru: "полдень", uz: "tush payti" }, ex: "The shop closes at noon on Sundays.", exTr: { ru: "По воскресеньям магазин закрывается в полдень.", uz: "Yakshanba kunlari do‘kon tushda yopiladi." } },
          { w: "lunchtime", ipa: "/ˈlʌntʃ.taɪm/", pos: "noun", def: { en: "the time in the middle of the day when people eat", ru: "время в середине дня, когда люди обедают", uz: "kun o‘rtasida odamlar ovqatlanadigan vaqt" }, tr: { ru: "обеденное время", uz: "tushlik payti" }, ex: "I call my mum at lunchtime.", exTr: { ru: "Я звоню маме в обед.", uz: "Men tushlik payti onamga qo‘ng‘iroq qilaman." } },
          { w: "month", ipa: "/mʌnθ/", pos: "noun", def: { en: "one of the 12 parts of the year, like May or June", ru: "одна из 12 частей года, например May или June", uz: "yilning 12 qismidan biri, masalan May yoki June" }, tr: { ru: "месяц", uz: "oy" }, ex: "My favourite month is June.", exTr: { ru: "Мой любимый месяц — июнь.", uz: "Mening sevimli oyim — iyun." } },
          { w: "season", ipa: "/ˈsiː.zən/", pos: "noun", def: { en: "spring, summer, autumn or winter", ru: "весна, лето, осень или зима", uz: "bahor, yoz, kuz yoki qish" }, tr: { ru: "время года", uz: "fasl" }, ex: "Spring is a beautiful season in Samarkand.", exTr: { ru: "Весна — прекрасное время года в Самарканде.", uz: "Bahor Samarqandda go‘zal fasl." } },
          { w: "year", ipa: "/jɪə/", pos: "noun", def: { en: "12 months, from January to December", ru: "12 месяцев, с января по декабрь", uz: "12 oy, yanvardan dekabrgacha" }, tr: { ru: "год", uz: "yil" }, ex: "We go to the sea every year.", exTr: { ru: "Мы ездим на море каждый год.", uz: "Biz har yili dengizga boramiz." } },
          { w: "holiday", ipa: "/ˈhɒl.ə.deɪ/", pos: "noun", def: { en: "a day or time when you don't go to school or work", ru: "день или время, когда не идут в школу или на работу; праздник, каникулы, отпуск", uz: "maktabga yoki ishga bormaydigan kun yoki vaqt; bayram, ta’til" }, tr: { ru: "праздник, каникулы", uz: "bayram, ta’til" }, ex: "Our summer holiday is in July and August.", exTr: { ru: "Наши летние каникулы — в июле и августе.", uz: "Yozgi ta’tilimiz iyul va avgust oylarida." } },
          { w: "next", ipa: "/nekst/", pos: "adjective", def: { en: "the one that comes after this one", ru: "следующий (тот, что идёт после этого)", uz: "keyingi (bundan keyin keladigan)" }, tr: { ru: "следующий", uz: "keyingi" }, ex: "The exam is next Friday.", exTr: { ru: "Экзамен в следующую пятницу.", uz: "Imtihon keyingi juma kuni." } },
          { w: "last", ipa: "/lɑːst/", pos: "adjective", def: { en: "the one before this one", ru: "прошлый (тот, что был перед этим)", uz: "o‘tgan (bundan oldingi)" }, tr: { ru: "прошлый", uz: "o‘tgan" }, ex: "I was in Bukhara last summer.", exTr: { ru: "Прошлым летом я был в Бухаре.", uz: "O‘tgan yozda men Buxoroda edim." } },
          { w: "every", ipa: "/ˈev.ri/", pos: "determiner", def: { en: "all of them, one after another; each time", ru: "каждый (все по очереди, каждый раз)", uz: "har (hammasi birin-ketin, har safar)" }, tr: { ru: "каждый", uz: "har" }, ex: "She swims every Saturday.", exTr: { ru: "Она плавает каждую субботу.", uz: "U har shanba suzadi." } },
          { w: "tomorrow", ipa: "/təˈmɒr.əʊ/", pos: "adverb", def: { en: "the day after today", ru: "день после сегодняшнего", uz: "bugundan keyingi kun" }, tr: { ru: "завтра", uz: "ertaga" }, ex: "We don't have school tomorrow.", exTr: { ru: "Завтра у нас нет уроков.", uz: "Ertaga bizda dars yo‘q." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "Tom, when is the football match?", tr: { ru: "Том, когда футбольный матч?", uz: "Tom, futbol o‘yini qachon?" } },
          { who: "Tom", voice: "m", text: "It's on Saturday, at half past four.", tr: { ru: "В субботу, в половине пятого.", uz: "Shanba kuni, to‘rt yarimda." } },
          { who: "Madina", voice: "f", text: "On Saturday? I have a piano lesson in the afternoon.", tr: { ru: "В субботу? У меня днём урок фортепиано.", uz: "Shanba kunimi? Kunduzi pianino darsim bor." } },
          { who: "Tom", voice: "m", text: "What time does it finish?", tr: { ru: "Во сколько он заканчивается?", uz: "U soat nechada tugaydi?" } },
          { who: "Madina", voice: "f", text: "At four. So I can come! Is there a match next week too?", tr: { ru: "В четыре. Значит, я смогу прийти! А на следующей неделе тоже будет матч?", uz: "To‘rtda. Demak, kela olaman! Keyingi haftada ham o‘yin bormi?" } },
          { who: "Tom", voice: "m", text: "No, the next match is in May. We don't play in April.", tr: { ru: "Нет, следующий матч в мае. В апреле мы не играем.", uz: "Yo‘q, keyingi o‘yin may oyida. Aprelda biz o‘ynamaymiz." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I have English in Monday.", right: "I have English on Monday.",
            why: { en: "Days take on: on Monday, on Fridays. Don't translate Russian «в» or Uzbek -da as in.", ru: "С днями недели — on: on Monday, on Fridays. Не переводите русское «в» как in.", uz: "Hafta kunlari bilan on ishlatiladi: on Monday, on Fridays. O‘zbekcha -da ni in deb tarjima qilmang." },
          },
          {
            wrong: "The lesson starts in 9 o'clock.", right: "The lesson starts at 9 o'clock.",
            why: { en: "Clock times take at.", ru: "С временем на часах — at.", uz: "Soat bilan at ishlatiladi." },
          },
          {
            wrong: "My birthday is in 12 May.", right: "My birthday is on 12 May.",
            why: { en: "A month alone takes in (in May), but a date (day + month) takes on: on 12 May.", ru: "С одним месяцем — in (in May), но с датой (число + месяц) — on: on 12 May.", uz: "Faqat oy bo‘lsa — in (in May), sana (kun + oy) bo‘lsa — on: on 12 May." },
          },
          {
            wrong: "We go to Bukhara on next Saturday.", right: "We go to Bukhara next Saturday.",
            why: { en: "No preposition before next, last, this and every.", ru: "Перед next, last, this и every предлог не нужен.", uz: "next, last, this va every oldidan predlog kerak emas." },
          },
          {
            wrong: "I drink coffee on the morning.", right: "I drink coffee in the morning.",
            why: { en: "Parts of the day take in: in the morning, in the evening. Only with a day: on Monday morning.", ru: "С частями дня — in: in the morning, in the evening. Только с днём недели: on Monday morning.", uz: "Kun qismlari bilan in: in the morning, in the evening. Faqat hafta kuni bilan: on Monday morning." },
          },
          {
            wrong: "She works in the night.", right: "She works at night.",
            why: { en: "night is an exception: at night, not in the night.", ru: "night — исключение: at night, а не in the night.", uz: "night — istisno: at night, in the night emas." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-prep-time-e1", kind: "mc", instr: CHOOSE,
          prompt: "The concert is ___ Friday.",
          options: ["in", "on", "at"], answer: 1,
          wrong: { 0: { en: "in is for months, years and seasons, not days.", ru: "in — для месяцев, лет и времён года, а не для дней.", uz: "in — oylar, yillar va fasllar uchun, kunlar uchun emas." } },
          hint: { en: "Friday is a day.", ru: "Friday — это день недели.", uz: "Friday — hafta kuni." },
          why: { en: "Days take on: on Friday.", ru: "С днями недели — on: on Friday.", uz: "Hafta kunlari bilan on: on Friday." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-time-e2", kind: "mc", instr: CHOOSE,
          prompt: "My birthday is ___ March.",
          options: ["on", "at", "in"], answer: 2,
          wrong: { 0: { en: "on is for a day or a date (on 5 March), but here there is only a month.", ru: "on — для дня или даты (on 5 March), а здесь только месяц.", uz: "on — kun yoki sana uchun (on 5 March), bu yerda esa faqat oy bor." } },
          hint: { en: "March is a month.", ru: "March — это месяц.", uz: "March — oy." },
          why: { en: "Months take in: in March.", ru: "С месяцами — in: in March.", uz: "Oylar bilan in: in March." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-time-e3", kind: "mc", instr: CHOOSE,
          prompt: "Our first lesson starts ___ 8:30.",
          options: ["at", "in", "on"], answer: 0,
          hint: { en: "8:30 is a clock time.", ru: "8:30 — время на часах.", uz: "8:30 — soat." },
          why: { en: "Clock times take at: at 8:30 (at half past eight).", ru: "С временем на часах — at: at 8:30 (at half past eight).", uz: "Soat bilan at: at 8:30 (at half past eight)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-time-e4", kind: "match",
          instr: { en: "Match each time word with the correct preposition.", ru: "Соедините слово времени с правильным предлогом.", uz: "Har bir vaqt so‘zini to‘g‘ri predlog bilan moslang." },
          pairs: [
            { en: "___ Tuesday", m: { en: "on", ru: "on", uz: "on" } },
            { en: "___ six o'clock", m: { en: "at", ru: "at", uz: "at" } },
            { en: "___ winter", m: { en: "in", ru: "in", uz: "in" } },
            { en: "___ next week", m: { en: "no preposition", ru: "без предлога", uz: "predlogsiz" } },
          ],
          hint: { en: "day → on · clock time → at · season → in · next → nothing.", ru: "день → on · время → at · время года → in · next → ничего.", uz: "kun → on · soat → at · fasl → in · next → hech narsa." },
          why: { en: "on Tuesday, at six o'clock, in winter, next week (no preposition).", ru: "on Tuesday, at six o'clock, in winter, next week (без предлога).", uz: "on Tuesday, at six o'clock, in winter, next week (predlogsiz)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-time-e5", kind: "fill",
          instr: { en: "Write one word: at, on or in.", ru: "Впишите одно слово: at, on или in.", uz: "Bitta so‘z yozing: at, on yoki in." },
          prompt: "We go to the mountains ___ summer.",
          answer: ["in"],
          tr: { ru: "Летом мы ездим в горы.", uz: "Yozda biz tog‘larga boramiz." },
          hint: { en: "summer is a season.", ru: "summer — время года.", uz: "summer — fasl." },
          why: { en: "Seasons take in: in summer, in winter.", ru: "С временами года — in: in summer, in winter.", uz: "Fasllar bilan in: in summer, in winter." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-time-e6", kind: "fill",
          instr: { en: "Write one word: at, on or in.", ru: "Впишите одно слово: at, on или in.", uz: "Bitta so‘z yozing: at, on yoki in." },
          prompt: "Her exam is ___ 12 June.",
          answer: ["on"],
          tr: { ru: "Её экзамен 12 июня.", uz: "Uning imtihoni 12-iyunda." },
          hint: { en: "12 June is a date: a day and a month.", ru: "12 June — дата: число и месяц.", uz: "12 June — sana: kun va oy." },
          why: { en: "Dates take on: on 12 June. Only a month alone takes in: in June.", ru: "С датами — on: on 12 June. Только с одним месяцем — in: in June.", uz: "Sanalar bilan on: on 12 June. Faqat oy bo‘lsa — in: in June." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-time-e7", kind: "fill",
          instr: { en: "Write one word: at, on or in.", ru: "Впишите одно слово: at, on или in.", uz: "Bitta so‘z yozing: at, on yoki in." },
          prompt: "In Uzbekistan the school year starts ___ September.",
          answer: ["in"],
          tr: { ru: "В Узбекистане учебный год начинается в сентябре.", uz: "O‘zbekistonda o‘quv yili sentabrda boshlanadi." },
          hint: { en: "September is a month.", ru: "September — месяц.", uz: "September — oy." },
          why: { en: "Months take in: in September.", ru: "С месяцами — in: in September.", uz: "Oylar bilan in: in September." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-time-e8", kind: "mc", instr: CHOOSE,
          prompt: "We have a test ___ next Monday.",
          options: ["on", "in", "— (no word)"], answer: 2,
          wrong: { 0: { en: "Monday alone takes on, but next Monday takes no preposition.", ru: "Просто Monday — с on, но next Monday — без предлога.", uz: "Faqat Monday bo‘lsa on keladi, lekin next Monday predlogsiz." } },
          hint: { en: "Look at the word next.", ru: "Обратите внимание на слово next.", uz: "next so‘ziga e’tibor bering." },
          why: { en: "No preposition before next: We have a test next Monday.", ru: "Перед next предлог не ставится: We have a test next Monday.", uz: "next oldidan predlog qo‘yilmaydi: We have a test next Monday." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-time-e9", kind: "mc", instr: CHOOSE,
          prompt: "What do you usually do ___ the weekend? (British English)",
          options: ["in", "at"], answer: 1,
          hint: { en: "British English: ___ the weekend, ___ night.", ru: "Британский английский: ___ the weekend, ___ night.", uz: "Britaniya inglizchasi: ___ the weekend, ___ night." },
          why: { en: "British English says at the weekend (American English: on the weekend). Never in the weekend.", ru: "В британском английском — at the weekend (в американском — on the weekend). Но никогда in the weekend.", uz: "Britaniya inglizchasida at the weekend (Amerika inglizchasida on the weekend). Lekin hech qachon in the weekend emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-time-e10", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I see my cousins every Sunday.", "She visits Samarkand in this summer.", "They play chess on Sunday evenings.", "We have a party on last Friday."], answer: [0, 2],
          hint: { en: "every, this, last → no preposition. A day + evening → on.", ru: "every, this, last → без предлога. День + evening → on.", uz: "every, this, last → predlogsiz. Kun + evening → on." },
          why: { en: "every Sunday and on Sunday evenings are correct. this summer and last Friday need no preposition.", ru: "every Sunday и on Sunday evenings — правильно. С this summer и last Friday предлог не нужен.", uz: "every Sunday va on Sunday evenings — to‘g‘ri. this summer va last Friday bilan predlog kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-time-e11", kind: "fix", instr: FIX,
          sentence: "We have a holiday in 1 September.", at: 4, answer: ["on"],
          hint: { en: "1 September is a date.", ru: "1 September — это дата.", uz: "1 September — sana." },
          why: { en: "Dates take on: We have a holiday on 1 September.", ru: "С датами — on: We have a holiday on 1 September.", uz: "Sanalar bilan on: We have a holiday on 1 September." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-time-e12", kind: "fix", instr: FIX,
          sentence: "I watch TV at the evening.", at: 3, answer: ["in"],
          hint: { en: "Which preposition goes with parts of the day?", ru: "Какой предлог нужен с частями дня?", uz: "Kun qismlari bilan qaysi predlog keladi?" },
          why: { en: "in the evening, in the morning, in the afternoon — but at night.", ru: "in the evening, in the morning, in the afternoon — но at night.", uz: "in the evening, in the morning, in the afternoon — lekin at night." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-time-e13", kind: "order", instr: ORDER,
          words: ["My", "birthday", "is", "in", "May"],
          extra: ["on"],
          tr: { ru: "Мой день рождения в мае.", uz: "Mening tug‘ilgan kunim may oyida." },
          hint: { en: "A month → in.", ru: "Месяц → in.", uz: "Oy → in." },
          why: { en: "My birthday is in May. Months take in, so on is the extra word.", ru: "My birthday is in May. С месяцем — in, поэтому on лишнее.", uz: "My birthday is in May. Oy bilan in keladi, shuning uchun on ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-time-e14", kind: "order", instr: ORDER_Q,
          words: ["What", "time", "does", "the", "concert", "start"],
          extra: ["at"],
          tr: { ru: "Во сколько начинается концерт?", uz: "Konsert soat nechada boshlanadi?" },
          hint: { en: "What time + does + subject + verb?", ru: "What time + does + подлежащее + глагол?", uz: "What time + does + ega + fe’l?" },
          why: { en: "What time does the concert start? The answer has at: At seven.", ru: "What time does the concert start? В ответе будет at: At seven.", uz: "What time does the concert start? Javobda at bo‘ladi: At seven." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-time-e15", kind: "listen", instr: LISTEN,
          say: "The football match is on Saturday at half past four.",
          prompt: "When is the match?",
          options: ["Saturday, 4:30", "Sunday, 4:30", "Saturday, 3:30"], answer: 0,
          wrong: { 2: { en: "half past four is 4:30, not 3:30.", ru: "half past four — это 4:30, а не 3:30.", uz: "half past four — bu 4:30, 3:30 emas." } },
          hint: { en: "Listen for on + day and at + time.", ru: "Слушайте on + день и at + время.", uz: "on + kun va at + vaqtni tinglang." },
          why: { en: "on Saturday at half past four = Saturday, 4:30.", ru: "on Saturday at half past four — суббота, 4:30.", uz: "on Saturday at half past four — shanba, 4:30." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-time-e16", kind: "listen", instr: LISTEN,
          say: "We usually go to the sea every summer, but this summer we stay at home.",
          prompt: "Where are they this summer?",
          options: ["at the sea", "at home", "in the mountains"], answer: 1,
          wrong: { 0: { en: "They go to the sea every summer, but not this summer.", ru: "Они ездят на море каждое лето, но не этим летом.", uz: "Ular har yozda dengizga borishadi, lekin bu yoz emas." } },
          hint: { en: "Listen for the word but.", ru: "Обратите внимание на слово but.", uz: "but so‘ziga e’tibor bering." },
          why: { en: "this summer we stay at home — no preposition before this.", ru: "this summer we stay at home — перед this предлога нет.", uz: "this summer we stay at home — this oldidan predlog yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-time-e17", kind: "dict", instr: DICT,
          say: "I have English on Mondays and Thursdays.",
          answer: ["I have English on Mondays and Thursdays."],
          hint: { en: "Days of the week start with a capital letter.", ru: "Дни недели пишутся с большой буквы.", uz: "Hafta kunlari bosh harf bilan yoziladi." },
          why: { en: "on + days: on Mondays and Thursdays = every Monday and every Thursday.", ru: "on + дни: on Mondays and Thursdays — по понедельникам и четвергам.", uz: "on + kunlar: on Mondays and Thursdays — har dushanba va payshanba." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat each sentence. Say at, on and in clearly — they are short words, but people need to hear them.",
          ru: "Послушайте и повторите каждое предложение. Произносите at, on и in чётко: это короткие слова, но их должно быть слышно.",
          uz: "Tinglang va har bir gapni takrorlang. at, on va in ni aniq ayting: ular qisqa so‘zlar, lekin eshitilishi kerak.",
        },
        lines: [
          { voice: "f", text: "I get up at seven o'clock.", tr: { ru: "Я встаю в семь часов.", uz: "Men soat yettida turaman." } },
          { voice: "m", text: "We have maths on Monday morning.", tr: { ru: "У нас математика в понедельник утром.", uz: "Bizda dushanba kuni ertalab matematika bor." } },
          { voice: "f", text: "My birthday is in October.", tr: { ru: "Мой день рождения в октябре.", uz: "Mening tug‘ilgan kunim oktabrda." } },
          { voice: "m", text: "I play football at the weekend.", tr: { ru: "Я играю в футбол в выходные.", uz: "Men dam olish kunlari futbol o‘ynayman." } },
          { voice: "f", text: "We visit Samarkand every spring.", tr: { ru: "Мы ездим в Самарканд каждую весну.", uz: "Biz har bahorda Samarqandga boramiz." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about your week and your year (5–6 sentences). Use at + time, on + day, in + month or season, and one phrase with every, next or this.",
          ru: "Напишите о своей неделе и своём годе (5–6 предложений). Используйте at + время, on + день, in + месяц или время года и одно выражение с every, next или this.",
          uz: "Haftangiz va yilingiz haqida yozing (5–6 gap). at + vaqt, on + kun, in + oy yoki fasl hamda every, next yoki this bilan bitta iboradan foydalaning.",
        },
        tips: [
          { en: "Check every time phrase: small point → at, day/date → on, long period → in.", ru: "Проверьте каждое выражение времени: точка → at, день/дата → on, длинный период → in.", uz: "Har bir vaqt iborasini tekshiring: nuqta → at, kun/sana → on, uzun davr → in." },
          { en: "Don't put a preposition before every, next, last or this.", ru: "Не ставьте предлог перед every, next, last и this.", uz: "every, next, last va this oldidan predlog qo‘ymang." },
        ],
        model: "I get up at half past six every day. On Mondays and Wednesdays I have swimming in the evening. At the weekend I visit my grandmother. My birthday is in April, and I love spring. In summer we go to Bukhara. Next week we have a big maths test on Friday.",
        modelTr: {
          ru: "Я встаю в половине седьмого каждый день. По понедельникам и средам вечером у меня плавание. В выходные я навещаю бабушку. Мой день рождения в апреле, и я люблю весну. Летом мы ездим в Бухару. На следующей неделе у нас большая контрольная по математике в пятницу.",
          uz: "Men har kuni olti yarimda turaman. Dushanba va chorshanba kunlari kechqurun suzishga boraman. Dam olish kunlari buvimnikiga boraman. Tug‘ilgan kunim aprelda, men bahorni yaxshi ko‘raman. Yozda biz Buxoroga boramiz. Keyingi haftada juma kuni katta matematika testimiz bor.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-prep-time-q1", kind: "mc", instr: CHOOSE,
        prompt: "The shop closes ___ midnight.",
        options: ["in", "on", "at"], answer: 2,
        hint: { en: "midnight is an exact time.", ru: "midnight — точное время.", uz: "midnight — aniq vaqt." },
        why: { en: "Exact times take at: at midnight, at noon, at 9:00.", ru: "С точным временем — at: at midnight, at noon, at 9:00.", uz: "Aniq vaqt bilan at: at midnight, at noon, at 9:00." },
      },
      {
        id: "a1-prep-time-q2", kind: "fill",
        instr: { en: "Write one word: at, on or in.", ru: "Впишите одно слово: at, on или in.", uz: "Bitta so‘z yozing: at, on yoki in." },
        prompt: "My grandfather was born ___ 1958.",
        answer: ["in"],
        tr: { ru: "Мой дедушка родился в 1958 году.", uz: "Bobom 1958-yilda tug‘ilgan." },
        hint: { en: "1958 is a year.", ru: "1958 — год.", uz: "1958 — yil." },
        why: { en: "Years take in: in 1958, in 2026.", ru: "С годами — in: in 1958, in 2026.", uz: "Yillar bilan in: in 1958, in 2026." },
      },
      {
        id: "a1-prep-time-q3", kind: "fix", instr: FIX,
        sentence: "The bank opens at Sunday.", at: 3, answer: ["on"],
        hint: { en: "Sunday is a day.", ru: "Sunday — день недели.", uz: "Sunday — hafta kuni." },
        why: { en: "Days take on: The bank opens on Sunday.", ru: "С днями недели — on: The bank opens on Sunday.", uz: "Hafta kunlari bilan on: The bank opens on Sunday." },
      },
      {
        id: "a1-prep-time-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["I go to the gym every morning.", "I go to the gym in every morning.", "I go to the gym at every morning."], answer: 0,
        hint: { en: "every → ?", ru: "every → ?", uz: "every → ?" },
        why: { en: "No preposition before every: every morning, every day.", ru: "Перед every предлог не нужен: every morning, every day.", uz: "every oldidan predlog kerak emas: every morning, every day." },
      },
      {
        id: "a1-prep-time-q5", kind: "order", instr: ORDER_Q,
        words: ["Is", "the", "exam", "on", "Friday"],
        extra: ["in"],
        tr: { ru: "Экзамен в пятницу?", uz: "Imtihon juma kunimi?" },
        hint: { en: "Is + subject + on + day?", ru: "Is + подлежащее + on + день?", uz: "Is + ega + on + kun?" },
        why: { en: "Is the exam on Friday? Days take on, so in is the extra word.", ru: "Is the exam on Friday? С днём — on, поэтому in лишнее.", uz: "Is the exam on Friday? Kun bilan on keladi, shuning uchun in ortiqcha." },
      },
    ],
  },
  {
    id: "a1-dates", level: "a1", unit: "a1-u8", title: "Dates and ordinal numbers",
    mins: 15, skills: ["speaking", "vocabulary", "listening"],
    goal: {
      en: "You will be able to say ordinal numbers (first, second, third…), say and write dates, and ask When's your birthday?",
      ru: "Вы научитесь называть порядковые числительные (first, second, third…), говорить и писать даты и спрашивать When's your birthday?",
      uz: "Siz tartib sonlarni (first, second, third…) aytishni, sanalarni aytish va yozishni hamda When's your birthday? deb so‘rashni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Ordinal numbers: first, second, third…", ru: "Порядковые числительные: first, second, third…", uz: "Tartib sonlar: first, second, third…" },
        body: {
          en: "For dates English uses ordinal numbers (first, second, third), not normal numbers (one, two, three). Most ordinals are the number + th: four → fourth, six → sixth, ten → tenth. Learn the special ones by heart. In short form, write the number + the last two letters: 1st, 2nd, 3rd, 4th, 21st, 22nd, 23rd, 31st.",
          ru: "Для дат в английском нужны порядковые числительные (first — первый, second — второй, third — третий), а не обычные (one, two, three). Большинство образуется так: число + th: four → fourth, six → sixth, ten → tenth. Особые формы нужно выучить. Коротко пишут число + две последние буквы: 1st, 2nd, 3rd, 4th, 21st, 22nd, 23rd, 31st.",
          uz: "Sanalar uchun ingliz tilida oddiy sonlar (one, two, three) emas, tartib sonlar (first — birinchi, second — ikkinchi, third — uchinchi) ishlatiladi. Ko‘pchiligi son + th bilan yasaladi: four → fourth, six → sixth, ten → tenth. Maxsus shakllarni yodlab olish kerak. Qisqa yozuvda son + oxirgi ikki harf yoziladi: 1st, 2nd, 3rd, 4th, 21st, 22nd, 23rd, 31st.",
        },
        rules: [
          { en: "Special: 1st first · 2nd second · 3rd third · 5th fifth · 8th eighth (one t) · 9th ninth (no e) · 12th twelfth.", ru: "Особые: 1st first · 2nd second · 3rd third · 5th fifth · 8th eighth (одна t) · 9th ninth (без e) · 12th twelfth.", uz: "Maxsuslar: 1st first · 2nd second · 3rd third · 5th fifth · 8th eighth (bitta t) · 9th ninth (e siz) · 12th twelfth." },
          { en: "Tens: -ty → -tieth: twenty → twentieth (20th), thirty → thirtieth (30th).", ru: "Десятки: -ty → -tieth: twenty → twentieth (20th), thirty → thirtieth (30th).", uz: "O‘nliklar: -ty → -tieth: twenty → twentieth (20th), thirty → thirtieth (30th)." },
          { en: "Big numbers: only the LAST part changes: twenty-first (21st), twenty-second (22nd), thirty-first (31st).", ru: "Составные числа: меняется только ПОСЛЕДНЯЯ часть: twenty-first (21st), twenty-second (22nd), thirty-first (31st).", uz: "Murakkab sonlar: faqat OXIRGI qismi o‘zgaradi: twenty-first (21st), twenty-second (22nd), thirty-first (31st)." },
          { en: "But 11th, 12th, 13th: eleventh, twelfth, thirteenth — always th.", ru: "Но 11th, 12th, 13th: eleventh, twelfth, thirteenth — всегда th.", uz: "Lekin 11th, 12th, 13th: eleventh, twelfth, thirteenth — doim th." },
        ],
        pattern: "1st · 2nd · 3rd · 4th–20th · 21st · 22nd · 23rd · 24th–30th · 31st",
      },
      {
        t: "explain",
        head: { en: "Saying and writing dates", ru: "Как говорить и писать даты", uz: "Sanalarni aytish va yozish" },
        body: {
          en: "We WRITE 5 May 2026 or 5th May (British) or May 5 (American). But we SAY the fifth of May or May the fifth — with the and an ordinal number. Years: 1998 = nineteen ninety-eight; 2026 = twenty twenty-six or two thousand and twenty-six; 2005 = two thousand and five. Months always start with a capital letter.",
          ru: "ПИШЕМ: 5 May 2026 или 5th May (британский вариант), May 5 (американский). Но ГОВОРИМ: the fifth of May или May the fifth — с the и порядковым числительным. Годы: 1998 = nineteen ninety-eight; 2026 = twenty twenty-six или two thousand and twenty-six; 2005 = two thousand and five. Месяцы всегда пишутся с большой буквы.",
          uz: "YOZAMIZ: 5 May 2026 yoki 5th May (Britaniya varianti), May 5 (Amerika varianti). Lekin AYTAMIZ: the fifth of May yoki May the fifth — the va tartib son bilan. Yillar: 1998 = nineteen ninety-eight; 2026 = twenty twenty-six yoki two thousand and twenty-six; 2005 = two thousand and five. Oylar doim bosh harf bilan yoziladi.",
        },
        rules: [
          { en: "Ask: When's your birthday? — It's on the tenth of July. / It's in July.", ru: "Вопрос: When's your birthday? — It's on the tenth of July. / It's in July.", uz: "Savol: When's your birthday? — It's on the tenth of July. / It's in July." },
          { en: "Ask: What's the date today? — It's the third of October.", ru: "Вопрос: What's the date today? — It's the third of October.", uz: "Savol: What's the date today? — It's the third of October." },
          { en: "Russian says «пятое мая» with no extra words. English needs the + ordinal + of: the fifth of May.", ru: "По-русски «пятое мая» — без лишних слов. В английском нужны the + порядковое + of: the fifth of May.", uz: "O‘zbekcha “5-may” qisqa aytiladi. Ingliz tilida the + tartib son + of kerak: the fifth of May." },
          { en: "Don't use a normal number when you speak: ✗ the five of May → ✓ the fifth of May.", ru: "В речи не используйте обычное число: ✗ the five of May → ✓ the fifth of May.", uz: "Gapirganda oddiy sonni ishlatmang: ✗ the five of May → ✓ the fifth of May." },
        ],
        pattern: "write: 5 May 2026 · say: the fifth of May / May the fifth · on + date",
      },
      {
        t: "examples",
        items: [
          { en: "January is the first month of the year.", tr: { ru: "Январь — первый месяц года.", uz: "Yanvar — yilning birinchi oyi." }, hl: "first" },
          { en: "We live on the third floor.", tr: { ru: "Мы живём на третьем этаже.", uz: "Biz uchinchi qavatda yashaymiz." }, hl: "third" },
          {
            en: "When's your birthday? — It's on the fifth of May.", tr: { ru: "Когда у тебя день рождения? — Пятого мая.", uz: "Tug‘ilgan kuning qachon? — Beshinchi mayda." }, hl: "the fifth of May",
            note: { en: "We write 5 May, but we say the fifth of May.", ru: "Пишем 5 May, а говорим the fifth of May.", uz: "5 May deb yozamiz, lekin the fifth of May deb aytamiz." },
          },
          { en: "What's the date today? — It's the twelfth of December.", tr: { ru: "Какое сегодня число? — Двенадцатое декабря.", uz: "Bugun nechanchi sana? — O‘n ikkinchi dekabr." }, hl: "the twelfth of December" },
          { en: "Women's Day is on the eighth of March.", tr: { ru: "Женский день — восьмого марта.", uz: "Xotin-qizlar kuni — 8-mart." }, hl: "the eighth of March" },
          { en: "Our school holiday starts on 22 December.", tr: { ru: "Наши школьные каникулы начинаются 22 декабря.", uz: "Maktab ta’tilimiz 22-dekabrda boshlanadi." }, hl: "22 December" },
          {
            en: "My sister's birthday is May the twenty-first.", tr: { ru: "День рождения моей сестры — двадцать первого мая.", uz: "Opamning tug‘ilgan kuni — yigirma birinchi may." }, hl: "May the twenty-first",
            note: { en: "Both orders are fine when you speak: the twenty-first of May = May the twenty-first.", ru: "В речи подходят оба порядка: the twenty-first of May = May the twenty-first.", uz: "Gapirganda ikkala tartib ham to‘g‘ri: the twenty-first of May = May the twenty-first." },
          },
          { en: "Aziz was born in two thousand and twelve.", tr: { ru: "Азиз родился в 2012 году.", uz: "Aziz 2012-yilda tug‘ilgan." }, hl: "two thousand and twelve" },
          { en: "My grandmother was born in nineteen fifty-five.", tr: { ru: "Моя бабушка родилась в 1955 году.", uz: "Buvim 1955-yilda tug‘ilgan." }, hl: "nineteen fifty-five" },
          { en: "December the thirty-first is the last day of the year.", tr: { ru: "Тридцать первое декабря — последний день года.", uz: "O‘ttiz birinchi dekabr — yilning oxirgi kuni." }, hl: "thirty-first" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "first (1st)", ipa: "/fɜːst/", pos: "ordinal number", def: { en: "number 1 in order; before all the others", ru: "номер 1 по порядку; перед всеми остальными", uz: "tartib bo‘yicha 1-raqam; hammasidan oldin" }, tr: { ru: "первый", uz: "birinchi" }, ex: "Today is the first of June.", exTr: { ru: "Сегодня первое июня.", uz: "Bugun birinchi iyun." } },
          { w: "second (2nd)", ipa: "/ˈsek.ənd/", pos: "ordinal number", def: { en: "number 2 in order", ru: "номер 2 по порядку", uz: "tartib bo‘yicha 2-raqam" }, tr: { ru: "второй", uz: "ikkinchi" }, ex: "February is the second month.", exTr: { ru: "Февраль — второй месяц.", uz: "Fevral — ikkinchi oy." } },
          { w: "third (3rd)", ipa: "/θɜːd/", pos: "ordinal number", def: { en: "number 3 in order", ru: "номер 3 по порядку", uz: "tartib bo‘yicha 3-raqam" }, tr: { ru: "третий", uz: "uchinchi" }, ex: "Her birthday is on the third of April.", exTr: { ru: "Её день рождения третьего апреля.", uz: "Uning tug‘ilgan kuni uchinchi aprelda." } },
          { w: "fifth (5th)", ipa: "/fɪfθ/", pos: "ordinal number", def: { en: "number 5 in order (ve → f)", ru: "номер 5 по порядку (ve → f)", uz: "tartib bo‘yicha 5-raqam (ve → f)" }, tr: { ru: "пятый", uz: "beshinchi" }, ex: "May is the fifth month of the year.", exTr: { ru: "Май — пятый месяц года.", uz: "May — yilning beshinchi oyi." } },
          { w: "eighth (8th)", ipa: "/eɪtθ/", pos: "ordinal number", def: { en: "number 8 in order (only one t)", ru: "номер 8 по порядку (только одна t)", uz: "tartib bo‘yicha 8-raqam (faqat bitta t)" }, tr: { ru: "восьмой", uz: "sakkizinchi" }, ex: "We celebrate on the eighth of March.", exTr: { ru: "Мы празднуем восьмого марта.", uz: "Biz 8-martda bayram qilamiz." } },
          { w: "ninth (9th)", ipa: "/naɪnθ/", pos: "ordinal number", def: { en: "number 9 in order (no e)", ru: "номер 9 по порядку (без e)", uz: "tartib bo‘yicha 9-raqam (e siz)" }, tr: { ru: "девятый", uz: "to‘qqizinchi" }, ex: "September is the ninth month.", exTr: { ru: "Сентябрь — девятый месяц.", uz: "Sentabr — to‘qqizinchi oy." } },
          { w: "twelfth (12th)", ipa: "/twelfθ/", pos: "ordinal number", def: { en: "number 12 in order (ve → f)", ru: "номер 12 по порядку (ve → f)", uz: "tartib bo‘yicha 12-raqam (ve → f)" }, tr: { ru: "двенадцатый", uz: "o‘n ikkinchi" }, ex: "December is the twelfth month.", exTr: { ru: "Декабрь — двенадцатый месяц.", uz: "Dekabr — o‘n ikkinchi oy." } },
          { w: "twentieth (20th)", ipa: "/ˈtwen.ti.əθ/", pos: "ordinal number", def: { en: "number 20 in order (y → ie + th)", ru: "номер 20 по порядку (y → ie + th)", uz: "tartib bo‘yicha 20-raqam (y → ie + th)" }, tr: { ru: "двадцатый", uz: "yigirmanchi" }, ex: "The exam is on the twentieth of June.", exTr: { ru: "Экзамен двадцатого июня.", uz: "Imtihon yigirmanchi iyunda." } },
          { w: "thirty-first (31st)", ipa: "/ˌθɜː.tiˈfɜːst/", pos: "ordinal number", def: { en: "number 31 in order; only the last part changes", ru: "номер 31 по порядку; меняется только последняя часть", uz: "tartib bo‘yicha 31-raqam; faqat oxirgi qismi o‘zgaradi" }, tr: { ru: "тридцать первый", uz: "o‘ttiz birinchi" }, ex: "The party is on the thirty-first of December.", exTr: { ru: "Вечеринка тридцать первого декабря.", uz: "Bazm o‘ttiz birinchi dekabrda." } },
          { w: "date", ipa: "/deɪt/", pos: "noun", def: { en: "the day, month and year when something happens", ru: "число, месяц и год, когда что-то происходит", uz: "biror narsa bo‘ladigan kun, oy va yil" }, tr: { ru: "дата, число", uz: "sana" }, ex: "What's the date today?", exTr: { ru: "Какое сегодня число?", uz: "Bugun nechanchi sana?" } },
          { w: "birthday", ipa: "/ˈbɜːθ.deɪ/", pos: "noun", def: { en: "the day every year when you remember the day you were born", ru: "день каждый год, когда отмечают день, в который ты родился", uz: "har yili tug‘ilgan kuningni nishonlaydigan kun" }, tr: { ru: "день рождения", uz: "tug‘ilgan kun" }, ex: "When's your birthday?", exTr: { ru: "Когда у тебя день рождения?", uz: "Tug‘ilgan kuning qachon?" } },
          { w: "calendar", ipa: "/ˈkæl.ən.də/", pos: "noun", def: { en: "a page or list with all the days, weeks and months of the year", ru: "страница или список со всеми днями, неделями и месяцами года", uz: "yilning barcha kunlari, haftalari va oylari yozilgan sahifa yoki ro‘yxat" }, tr: { ru: "календарь", uz: "taqvim" }, ex: "Look at the calendar: the holiday is on Friday.", exTr: { ru: "Посмотри в календарь: праздник в пятницу.", uz: "Taqvimga qara: bayram juma kuni." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Anna", voice: "f", text: "Dilnoza, when's your birthday?", tr: { ru: "Дильноза, когда у тебя день рождения?", uz: "Dilnoza, tug‘ilgan kuning qachon?" } },
          { who: "Dilnoza", voice: "f2", text: "It's on the twenty-second of April. And yours?", tr: { ru: "Двадцать второго апреля. А у тебя?", uz: "Yigirma ikkinchi aprelda. Seniki-chi?" } },
          { who: "Anna", voice: "f", text: "Mine is on the first of December. What's the date today?", tr: { ru: "У меня первого декабря. Какое сегодня число?", uz: "Meniki birinchi dekabrda. Bugun nechanchi sana?" } },
          { who: "Dilnoza", voice: "f2", text: "It's the nineteenth of April.", tr: { ru: "Девятнадцатое апреля.", uz: "O‘n to‘qqizinchi aprel." } },
          { who: "Anna", voice: "f", text: "So your birthday is in three days! Do you have a party?", tr: { ru: "Значит, твой день рождения через три дня! У тебя будет праздник?", uz: "Demak, tug‘ilgan kuningga uch kun qoldi! Bazm qilasanmi?" } },
          { who: "Dilnoza", voice: "f2", text: "Yes, on Saturday, the twenty-fourth. Come at five!", tr: { ru: "Да, в субботу, двадцать четвёртого. Приходи в пять!", uz: "Ha, shanba kuni, yigirma to‘rtinchida. Soat beshda kel!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "My birthday is on the five of May.", right: "My birthday is on the fifth of May.",
            why: { en: "In dates, say an ordinal number: fifth, not five.", ru: "В датах нужно порядковое числительное: fifth, а не five.", uz: "Sanalarda tartib son kerak: five emas, fifth." },
          },
          {
            wrong: "Today is fifth May.", right: "Today is the fifth of May.",
            why: { en: "When you speak, say the + ordinal + of + month. Russian «пятое мая» has no extra words, but English needs them.", ru: "В речи говорят the + порядковое + of + месяц. В русском «пятое мая» лишних слов нет, а в английском они нужны.", uz: "Gapirganda the + tartib son + of + oy deyiladi. O‘zbekcha “5-may” qisqa, inglizchada esa bu so‘zlar kerak." },
          },
          {
            wrong: "the twelveth of June", right: "the twelfth of June",
            why: { en: "twelve → twelfth: ve changes to f. The same with five → fifth.", ru: "twelve → twelfth: ve меняется на f. Так же five → fifth.", uz: "twelve → twelfth: ve f ga o‘zgaradi. five → fifth ham shunday." },
          },
          {
            wrong: "the 22th of March", right: "the 22nd of March",
            why: { en: "Look at the last number: 1 → st, 2 → nd, 3 → rd. So 21st, 22nd, 23rd (but 11th, 12th, 13th).", ru: "Смотрите на последнюю цифру: 1 → st, 2 → nd, 3 → rd. Значит, 21st, 22nd, 23rd (но 11th, 12th, 13th).", uz: "Oxirgi raqamga qarang: 1 → st, 2 → nd, 3 → rd. Demak, 21st, 22nd, 23rd (lekin 11th, 12th, 13th)." },
          },
          {
            wrong: "Her birthday is in 9 October.", right: "Her birthday is on 9 October.",
            why: { en: "A date takes on. Only a month alone takes in: in October.", ru: "С датой — on. Только с одним месяцем — in: in October.", uz: "Sana bilan on keladi. Faqat oy bo‘lsa — in: in October." },
          },
          {
            wrong: "When is you birthday?", right: "When's your birthday?",
            why: { en: "you = ты/вы (sen/siz); your = твой/ваш (sening/sizning). Before a noun, use your.", ru: "you — «ты/вы», your — «твой/ваш». Перед существительным нужно your.", uz: "you — “sen/siz”, your — “sening/sizning”. Ot oldidan your kerak." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-dates-e1", kind: "mc", instr: CHOOSE,
          prompt: "3rd = …",
          options: ["three", "third", "threeth"], answer: 1,
          wrong: { 2: { en: "3 is special: third, not threeth.", ru: "3 — особая форма: third, а не threeth.", uz: "3 — maxsus shakl: threeth emas, third." } },
          hint: { en: "3rd ends in -rd.", ru: "3rd заканчивается на -rd.", uz: "3rd -rd bilan tugaydi." },
          why: { en: "3rd = third. The short form shows the last two letters: thi-rd.", ru: "3rd = third. Сокращение показывает две последние буквы: thi-rd.", uz: "3rd = third. Qisqa shakl oxirgi ikki harfni ko‘rsatadi: thi-rd." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-dates-e2", kind: "match",
          instr: { en: "Match the short form with the word.", ru: "Соедините сокращение со словом.", uz: "Qisqa shaklni so‘z bilan moslang." },
          pairs: [
            { en: "1st", m: { en: "first", ru: "first", uz: "first" } },
            { en: "2nd", m: { en: "second", ru: "second", uz: "second" } },
            { en: "5th", m: { en: "fifth", ru: "fifth", uz: "fifth" } },
            { en: "12th", m: { en: "twelfth", ru: "twelfth", uz: "twelfth" } },
            { en: "20th", m: { en: "twentieth", ru: "twentieth", uz: "twentieth" } },
          ],
          hint: { en: "The last two letters of the word are in the short form.", ru: "Две последние буквы слова есть в сокращении.", uz: "So‘zning oxirgi ikki harfi qisqa shaklda bor." },
          why: { en: "1st first, 2nd second, 5th fifth, 12th twelfth, 20th twentieth.", ru: "1st first, 2nd second, 5th fifth, 12th twelfth, 20th twentieth.", uz: "1st first, 2nd second, 5th fifth, 12th twelfth, 20th twentieth." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-dates-e3", kind: "mc", instr: CHOOSE,
          prompt: "Which short form is correct for 21?",
          options: ["21th", "21st", "21nd"], answer: 1,
          wrong: { 0: { en: "Look at the last number: 1 → st (twenty-first).", ru: "Смотрите на последнюю цифру: 1 → st (twenty-first).", uz: "Oxirgi raqamga qarang: 1 → st (twenty-first)." } },
          hint: { en: "twenty-first", ru: "twenty-first", uz: "twenty-first" },
          why: { en: "21 = twenty-first = 21st.", ru: "21 = twenty-first = 21st.", uz: "21 = twenty-first = 21st." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-dates-e4", kind: "fill",
          instr: { en: "Write the ordinal number in words.", ru: "Напишите порядковое числительное словом.", uz: "Tartib sonni so‘z bilan yozing." },
          prompt: "January is the ___ month of the year.",
          answer: ["first", "1st"],
          tr: { ru: "Январь — первый месяц года.", uz: "Yanvar — yilning birinchi oyi." },
          hint: { en: "Number 1 in order.", ru: "Номер 1 по порядку.", uz: "Tartib bo‘yicha 1-raqam." },
          why: { en: "January is the first month.", ru: "Январь — первый (first) месяц.", uz: "Yanvar — birinchi (first) oy." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-dates-e5", kind: "fill",
          instr: { en: "Write the ordinal number in words.", ru: "Напишите порядковое числительное словом.", uz: "Tartib sonni so‘z bilan yozing." },
          prompt: "September is the ___ month of the year.",
          answer: ["ninth", "9th"],
          tr: { ru: "Сентябрь — девятый месяц года.", uz: "Sentabr — yilning to‘qqizinchi oyi." },
          hint: { en: "nine + th, but no e.", ru: "nine + th, но без e.", uz: "nine + th, lekin e siz." },
          why: { en: "nine → ninth (the e goes away).", ru: "nine → ninth (буква e исчезает).", uz: "nine → ninth (e harfi tushib qoladi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-dates-e6", kind: "fill",
          instr: { en: "Write the ordinal number in words.", ru: "Напишите порядковое числительное словом.", uz: "Tartib sonni so‘z bilan yozing." },
          prompt: "December is the ___ month of the year.",
          answer: ["twelfth", "12th"],
          tr: { ru: "Декабрь — двенадцатый месяц года.", uz: "Dekabr — yilning o‘n ikkinchi oyi." },
          hint: { en: "twelve: ve → f, then + th.", ru: "twelve: ve → f, потом + th.", uz: "twelve: ve → f, keyin + th." },
          why: { en: "twelve → twelfth.", ru: "twelve → twelfth.", uz: "twelve → twelfth." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-dates-e7", kind: "mc", instr: CHOOSE,
          prompt: "How do you SAY 8 March?",
          options: ["the eight of March", "the eighth of March", "March eight"], answer: 1,
          wrong: { 0: { en: "Use an ordinal number: eighth, not eight.", ru: "Нужно порядковое числительное: eighth, а не eight.", uz: "Tartib son kerak: eight emas, eighth." } },
          hint: { en: "the + ordinal + of + month.", ru: "the + порядковое + of + месяц.", uz: "the + tartib son + of + oy." },
          why: { en: "We say the eighth of March (or March the eighth).", ru: "Говорят the eighth of March (или March the eighth).", uz: "the eighth of March (yoki March the eighth) deyiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-dates-e8", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which are correct ways to say or write 14/02?",
          options: ["the fourteenth of February", "February the fourteenth", "the fourteen of February", "14 February"], answer: [0, 1, 3],
          hint: { en: "When you speak, you need an ordinal number.", ru: "В речи нужно порядковое числительное.", uz: "Gapirganda tartib son kerak." },
          why: { en: "the fourteenth of February and February the fourteenth (spoken), 14 February (written). the fourteen of February is wrong.", ru: "the fourteenth of February и February the fourteenth (устно), 14 February (письменно). the fourteen of February — неправильно.", uz: "the fourteenth of February va February the fourteenth (og‘zaki), 14 February (yozma). the fourteen of February — noto‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-dates-e9", kind: "mc", instr: CHOOSE,
          prompt: "How do people usually say the year 2026?",
          options: ["twenty twenty-six", "two zero two six", "twenty hundred twenty-six"], answer: 0,
          hint: { en: "Say it in two parts: 20 / 26.", ru: "Скажите в две части: 20 / 26.", uz: "Ikki qismga bo‘lib ayting: 20 / 26." },
          why: { en: "2026 = twenty twenty-six (you can also say two thousand and twenty-six).", ru: "2026 = twenty twenty-six (можно также two thousand and twenty-six).", uz: "2026 = twenty twenty-six (two thousand and twenty-six deyish ham mumkin)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-dates-e10", kind: "fix", instr: FIX,
          sentence: "My birthday is on the twenty-two of June.", at: 5, answer: ["twenty-second", "22nd"],
          hint: { en: "Change only the last part of the number.", ru: "Измените только последнюю часть числа.", uz: "Sonning faqat oxirgi qismini o‘zgartiring." },
          why: { en: "22 in a date = twenty-second: My birthday is on the twenty-second of June.", ru: "22 в дате — twenty-second: My birthday is on the twenty-second of June.", uz: "Sanadagi 22 — twenty-second: My birthday is on the twenty-second of June." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-dates-e11", kind: "fix", instr: FIX,
          sentence: "Her birthday is in 9 October.", at: 3, answer: ["on"],
          hint: { en: "9 October is a date.", ru: "9 October — дата.", uz: "9 October — sana." },
          why: { en: "Dates take on: Her birthday is on 9 October.", ru: "С датой — on: Her birthday is on 9 October.", uz: "Sana bilan on: Her birthday is on 9 October." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-dates-e12", kind: "order", instr: ORDER_Q,
          words: ["When", "is", "your", "sister's", "birthday"],
          extra: ["you"],
          tr: { ru: "Когда день рождения твоей сестры?", uz: "Opangning tug‘ilgan kuni qachon?" },
          hint: { en: "When + is + whose birthday?", ru: "When + is + чей день рождения?", uz: "When + is + kimning tug‘ilgan kuni?" },
          why: { en: "When is your sister's birthday? — your, not you, before a noun.", ru: "When is your sister's birthday? — перед существительным your, а не you.", uz: "When is your sister's birthday? — ot oldidan you emas, your." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-dates-e13", kind: "order", instr: ORDER,
          words: ["My", "birthday", "is", "on", "the", "third", "of", "May"],
          extra: ["three"],
          tr: { ru: "Мой день рождения третьего мая.", uz: "Mening tug‘ilgan kunim uchinchi mayda." },
          hint: { en: "on + the + ordinal + of + month.", ru: "on + the + порядковое + of + месяц.", uz: "on + the + tartib son + of + oy." },
          why: { en: "My birthday is on the third of May. three is a normal number, so it is the extra word.", ru: "My birthday is on the third of May. three — обычное число, оно лишнее.", uz: "My birthday is on the third of May. three — oddiy son, u ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-dates-e14", kind: "listen", instr: LISTEN,
          say: "My birthday is on the thirtieth of August.",
          prompt: "When is the birthday?",
          options: ["13 August", "30 August", "3 August"], answer: 1,
          wrong: { 0: { en: "thirteenth (13th) has a long -teen at the end; thirtieth (30th) has stress at the start.", ru: "В thirteenth (13th) ударное -teen в конце, а в thirtieth (30th) ударение в начале.", uz: "thirteenth (13th) da urg‘u oxiridagi -teen da, thirtieth (30th) da esa boshida." } },
          hint: { en: "thir-TEENTH (13) or THIR-ti-eth (30)?", ru: "thir-TEENTH (13) или THIR-ti-eth (30)?", uz: "thir-TEENTH (13) yoki THIR-ti-eth (30)?" },
          why: { en: "thirtieth = 30th, so the birthday is on 30 August.", ru: "thirtieth = 30th, значит, день рождения 30 августа.", uz: "thirtieth = 30th, demak, tug‘ilgan kun 30-avgustda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-dates-e15", kind: "listen", instr: LISTEN,
          say: "My grandmother was born in nineteen fifty-four.",
          prompt: "When was she born?",
          options: ["1945", "1954", "1914"], answer: 1,
          wrong: { 0: { en: "Listen again: fifty-four is 54, not 45.", ru: "Послушайте ещё раз: fifty-four — это 54, а не 45.", uz: "Yana tinglang: fifty-four — bu 54, 45 emas." } },
          hint: { en: "nineteen + fifty-four", ru: "nineteen + fifty-four", uz: "nineteen + fifty-four" },
          why: { en: "nineteen fifty-four = 1954. Years before 2000 are said in two parts: 19 / 54.", ru: "nineteen fifty-four = 1954. Годы до 2000 читают в две части: 19 / 54.", uz: "nineteen fifty-four = 1954. 2000-yilgacha bo‘lgan yillar ikki qismda o‘qiladi: 19 / 54." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-dates-e16", kind: "dict", instr: DICT,
          say: "Today is the second of March.",
          answer: ["Today is the second of March.", "Today is the 2nd of March.", "Today's the second of March."],
          hint: { en: "the + ordinal + of + month. March has a capital letter.", ru: "the + порядковое + of + месяц. March — с большой буквы.", uz: "the + tartib son + of + oy. March bosh harf bilan." },
          why: { en: "Today is the second of March. = 2 March.", ru: "Today is the second of March. — Сегодня второе марта.", uz: "Today is the second of March. — Bugun ikkinchi mart." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "You are B. Play A's line, answer about YOUR birthday and today's date, then listen to the model.",
          ru: "Вы — B. Включите реплику A, ответьте о СВОЁМ дне рождения и сегодняшней дате, затем послушайте образец.",
          uz: "Siz — B. A ning gapini ijro eting, O‘ZINGIZNING tug‘ilgan kuningiz va bugungi sana haqida javob bering, so‘ng namunani tinglang.",
        },
        lines: [
          { who: "A", voice: "m", text: "When's your birthday?", tr: { ru: "Когда у тебя день рождения?", uz: "Tug‘ilgan kuning qachon?" } },
          { who: "B", voice: "f", text: "It's on the fifteenth of November.", tr: { ru: "Пятнадцатого ноября.", uz: "O‘n beshinchi noyabrda." } },
          { who: "A", voice: "m", text: "And what's the date today?", tr: { ru: "А какое сегодня число?", uz: "Bugun-chi, nechanchi sana?" } },
          { who: "B", voice: "f", text: "It's the third of November. My birthday is in twelve days!", tr: { ru: "Третье ноября. Мой день рождения через двенадцать дней!", uz: "Uchinchi noyabr. Tug‘ilgan kunimga o‘n ikki kun qoldi!" } },
          { who: "A", voice: "m", text: "And what year were you born?", tr: { ru: "А в каком году ты родилась?", uz: "Qaysi yilda tug‘ilgansan?" } },
          { who: "B", voice: "f", text: "In two thousand and twelve.", tr: { ru: "В две тысячи двенадцатом.", uz: "Ikki ming o‘n ikkinchi yilda." } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Write about three important dates for you: your birthday, a family member's birthday and a holiday you like. Write the dates in numbers and words, e.g. 5 May (the fifth of May).",
          ru: "Напишите о трёх важных для вас датах: ваш день рождения, день рождения члена семьи и любимый праздник. Напишите даты цифрами и словами, например 5 May (the fifth of May).",
          uz: "Siz uchun muhim uchta sana haqida yozing: tug‘ilgan kuningiz, oila a’zongizning tug‘ilgan kuni va yoqtirgan bayramingiz. Sanalarni raqam va so‘z bilan yozing, masalan 5 May (the fifth of May).",
        },
        tips: [
          { en: "on + date: on 5 May. in + month: in May.", ru: "on + дата: on 5 May. in + месяц: in May.", uz: "on + sana: on 5 May. in + oy: in May." },
          { en: "Check the special ordinals: first, second, third, fifth, eighth, ninth, twelfth.", ru: "Проверьте особые формы: first, second, third, fifth, eighth, ninth, twelfth.", uz: "Maxsus shakllarni tekshiring: first, second, third, fifth, eighth, ninth, twelfth." },
        ],
        model: "My birthday is on 3 July (the third of July). I was born in 2012. My dad's birthday is on 21 January (the twenty-first of January). My favourite holiday is Navruz. It is on 21 March, and we cook sumalak with our neighbours.",
        modelTr: {
          ru: "Мой день рождения 3 июля (третьего июля). Я родился в 2012 году. День рождения папы — 21 января (двадцать первого января). Мой любимый праздник — Навруз. Он 21 марта, и мы готовим сумаляк с соседями.",
          uz: "Mening tug‘ilgan kunim 3-iyulda (uchinchi iyulda). Men 2012-yilda tug‘ilganman. Dadamning tug‘ilgan kuni 21-yanvarda (yigirma birinchi yanvarda). Mening sevimli bayramim — Navro‘z. U 21-martda, biz qo‘shnilarimiz bilan sumalak pishiramiz.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-dates-q1", kind: "mc", instr: CHOOSE,
        prompt: "2nd = …",
        options: ["twoth", "second", "two"], answer: 1,
        hint: { en: "2nd ends in -nd.", ru: "2nd заканчивается на -nd.", uz: "2nd -nd bilan tugaydi." },
        why: { en: "2nd = second.", ru: "2nd = second.", uz: "2nd = second." },
      },
      {
        id: "a1-dates-q2", kind: "fill",
        instr: { en: "Write the ordinal number in words.", ru: "Напишите порядковое числительное словом.", uz: "Tartib sonni so‘z bilan yozing." },
        prompt: "May is the ___ month of the year.",
        answer: ["fifth", "5th"],
        tr: { ru: "Май — пятый месяц года.", uz: "May — yilning beshinchi oyi." },
        hint: { en: "five: ve → f, then + th.", ru: "five: ve → f, потом + th.", uz: "five: ve → f, keyin + th." },
        why: { en: "five → fifth.", ru: "five → fifth.", uz: "five → fifth." },
      },
      {
        id: "a1-dates-q3", kind: "fix", instr: FIX,
        sentence: "Today is the three of July.", at: 3, answer: ["third", "3rd"],
        hint: { en: "Dates need an ordinal number.", ru: "В датах нужно порядковое числительное.", uz: "Sanalarda tartib son kerak." },
        why: { en: "Today is the third of July.", ru: "Today is the third of July. — Сегодня третье июля.", uz: "Today is the third of July. — Bugun uchinchi iyul." },
      },
      {
        id: "a1-dates-q4", kind: "order", instr: ORDER,
        words: ["Her", "birthday", "is", "on", "the", "first", "of", "June"],
        extra: ["in"],
        tr: { ru: "Её день рождения первого июня.", uz: "Uning tug‘ilgan kuni birinchi iyunda." },
        hint: { en: "on + the + ordinal + of + month.", ru: "on + the + порядковое + of + месяц.", uz: "on + the + tartib son + of + oy." },
        why: { en: "Her birthday is on the first of June. A date takes on, so in is extra.", ru: "Her birthday is on the first of June. С датой — on, поэтому in лишнее.", uz: "Her birthday is on the first of June. Sana bilan on keladi, shuning uchun in ortiqcha." },
      },
      {
        id: "a1-dates-q5", kind: "listen", instr: LISTEN,
        say: "The exam is on the twenty-third of May.",
        prompt: "When is the exam?",
        options: ["23 May", "22 May", "23 March"], answer: 0,
        hint: { en: "Listen to the number and the month.", ru: "Слушайте число и месяц.", uz: "Son va oyni tinglang." },
        why: { en: "the twenty-third of May = 23 May.", ru: "the twenty-third of May = 23 мая.", uz: "the twenty-third of May = 23-may." },
      },
    ],
  },
  {
    id: "a1-weather-seasons", level: "a1", unit: "a1-u8", title: "Weather and seasons",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to ask and answer What's the weather like?, say the temperature, and describe the seasons and the climate where you live.",
      ru: "Вы научитесь спрашивать и отвечать What's the weather like?, называть температуру и описывать времена года и климат там, где вы живёте.",
      uz: "Siz What's the weather like? deb so‘rash va javob berishni, haroratni aytishni hamda yashaydigan joyingizdagi fasllar va iqlimni tasvirlashni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "What's the weather like? — It's sunny.", ru: "What's the weather like? — It's sunny.", uz: "What's the weather like? — It's sunny." },
        body: {
          en: "To ask about the weather, say: What's the weather like (today / in Tashkent)? Answer with It's + adjective: It's sunny. It's cold. English sentences always need a subject, so we use it: It's cold. (Russian «Холодно» and Uzbek “Sovuq” have no subject, but English needs it.) Many weather adjectives are a noun + y: sun → sunny, cloud → cloudy, wind → windy, fog → foggy, storm → stormy, rain → rainy, snow → snowy.",
          ru: "Чтобы спросить о погоде, говорят: What's the weather like (today / in Tashkent)? — Какая погода (сегодня / в Ташкенте)? Отвечают It's + прилагательное: It's sunny. It's cold. В английском предложении всегда нужно подлежащее, поэтому ставим it: It's cold. (По-русски просто «Холодно», а в английском без it нельзя.) Многие прилагательные о погоде — это существительное + y: sun → sunny, cloud → cloudy, wind → windy, fog → foggy, storm → stormy, rain → rainy, snow → snowy.",
          uz: "Ob-havo haqida so‘rash uchun: What's the weather like (today / in Tashkent)? — Ob-havo qanday (bugun / Toshkentda)? Javob It's + sifat bilan beriladi: It's sunny. It's cold. Ingliz gapida doim ega bo‘lishi kerak, shuning uchun it qo‘yiladi: It's cold. (O‘zbekcha shunchaki “Sovuq” deyiladi, inglizchada esa it siz bo‘lmaydi.) Ob-havo sifatlarining ko‘pi ot + y: sun → sunny, cloud → cloudy, wind → windy, fog → foggy, storm → stormy, rain → rainy, snow → snowy.",
        },
        rules: [
          { en: "Spelling: sun → sunny, fog → foggy (double the last letter after one short vowel).", ru: "Правописание: sun → sunny, fog → foggy (последняя буква удваивается после одной краткой гласной).", uz: "Imlo: sun → sunny, fog → foggy (bitta qisqa unlidan keyin oxirgi harf ikkilanadi)." },
          { en: "From hot to cold: hot → warm → cool → cold → freezing.", ru: "От жары к холоду: hot (жарко) → warm (тепло) → cool (прохладно) → cold (холодно) → freezing (очень холодно, мороз).", uz: "Issiqdan sovuqqa: hot (issiq) → warm (iliq) → cool (salqin) → cold (sovuq) → freezing (qahraton sovuq)." },
          { en: "weather has no a: ✗ a nice weather → ✓ nice weather · What nice weather!", ru: "С weather не бывает a: ✗ a nice weather → ✓ nice weather · What nice weather!", uz: "weather bilan a ishlatilmaydi: ✗ a nice weather → ✓ nice weather · What nice weather!" },
        ],
        pattern: "What's the weather like? — It's + sunny / cloudy / windy / foggy / hot / cold",
      },
      {
        t: "explain",
        head: { en: "It's raining (now) or It's rainy? Degrees", ru: "It's raining (сейчас) или It's rainy? Градусы", uz: "It's raining (hozir) yoki It's rainy? Daraja" },
        body: {
          en: "rain and snow are also VERBS. For the weather right now, say It's raining. / It's snowing. (= at this moment). For general facts, use Present Simple: It rains a lot in April. It doesn't snow in Bukhara. Don't say ✗ It is rain. For temperature, say: It's 25 degrees (25°C). Below zero: It's minus 10 (−10°C). Ask: What's the temperature?",
          ru: "rain и snow — ещё и ГЛАГОЛЫ. О погоде прямо сейчас говорят: It's raining. / It's snowing. (= идёт дождь / снег в данный момент). Об общих фактах — Present Simple: It rains a lot in April. It doesn't snow in Bukhara. Нельзя сказать ✗ It is rain. О температуре: It's 25 degrees (25°C). Ниже нуля: It's minus 10 (−10°C). Вопрос: What's the temperature? Внимание: «градус» — degree, а не grade!",
          uz: "rain va snow — FE’L ham. Hozirgi ob-havo haqida: It's raining. / It's snowing. (= hozir yomg‘ir / qor yog‘yapti). Umumiy faktlar uchun Present Simple: It rains a lot in April. It doesn't snow in Bukhara. ✗ It is rain deb bo‘lmaydi. Harorat haqida: It's 25 degrees (25°C). Noldan past: It's minus 10 (−10°C). Savol: What's the temperature? Diqqat: “daraja” — degree.",
        },
        rules: [
          { en: "Now: It's raining. It's snowing. · In general: It rains in spring. It snows in winter.", ru: "Сейчас: It's raining. It's snowing. · Вообще, обычно: It rains in spring. It snows in winter.", uz: "Hozir: It's raining. It's snowing. · Umuman, odatda: It rains in spring. It snows in winter." },
          { en: "Seasons: spring, summer, autumn (US: fall), winter — with in: in spring, in winter.", ru: "Времена года: spring, summer, autumn (в США fall), winter — с in: in spring, in winter.", uz: "Fasllar: spring, summer, autumn (AQShda fall), winter — in bilan: in spring, in winter." },
          { en: "Climate = the usual weather of a place. Use Present Simple: In Uzbekistan, summers are hot and dry.", ru: "Climate (климат) — обычная погода места. Используйте Present Simple: In Uzbekistan, summers are hot and dry.", uz: "Climate (iqlim) — joyning odatdagi ob-havosi. Present Simple ishlating: In Uzbekistan, summers are hot and dry." },
        ],
        pattern: "It's raining / snowing (now) · It rains / snows (usually) · It's 30 degrees · It's minus 5",
      },
      {
        t: "examples",
        items: [
          { en: "What's the weather like in Tashkent today?", tr: { ru: "Какая сегодня погода в Ташкенте?", uz: "Bugun Toshkentda ob-havo qanday?" }, hl: "What's the weather like" },
          { en: "It's sunny and hot. It's thirty-five degrees!", tr: { ru: "Солнечно и жарко. Тридцать пять градусов!", uz: "Quyoshli va issiq. O‘ttiz besh daraja!" }, hl: "thirty-five degrees" },
          { en: "Take an umbrella — it's raining.", tr: { ru: "Возьми зонт — идёт дождь.", uz: "Soyabon ol — yomg‘ir yog‘yapti." }, hl: "it's raining" },
          {
            en: "April is often rainy in Samarkand.", tr: { ru: "В Самарканде апрель часто дождливый.", uz: "Samarqandda aprel ko‘pincha yomg‘irli bo‘ladi." }, hl: "rainy",
            note: { en: "rainy is an adjective (like sunny). raining is the verb for right now.", ru: "rainy — прилагательное (как sunny). raining — глагол для «прямо сейчас».", uz: "rainy — sifat (sunny kabi). raining — “hozir” uchun fe’l." },
          },
          { en: "In Moscow it's often minus fifteen in January.", tr: { ru: "В Москве в январе часто минус пятнадцать.", uz: "Moskvada yanvarda ko‘pincha minus o‘n besh bo‘ladi." }, hl: "minus fifteen" },
          { en: "It's foggy this morning, so the planes are late.", tr: { ru: "Сегодня утром туман, поэтому самолёты опаздывают.", uz: "Bugun ertalab tuman, shuning uchun samolyotlar kechikyapti." }, hl: "foggy" },
          { en: "It's very windy by the sea.", tr: { ru: "У моря очень ветрено.", uz: "Dengiz bo‘yida juda shamolli." }, hl: "windy" },
          { en: "It doesn't snow much in Bukhara.", tr: { ru: "В Бухаре снег идёт нечасто.", uz: "Buxoroda qor kam yog‘adi." }, hl: "doesn't snow" },
          {
            en: "It's cold today. — Yes, it's freezing!", tr: { ru: "Сегодня холодно. — Да, просто мороз!", uz: "Bugun sovuq. — Ha, qahraton sovuq!" }, hl: "It's cold",
            note: { en: "Don't forget it: ✗ Is cold → ✓ It's cold.", ru: "Не забывайте it: ✗ Is cold → ✓ It's cold.", uz: "it ni unutmang: ✗ Is cold → ✓ It's cold." },
          },
          { en: "My favourite season is autumn: it's warm and the trees are yellow.", tr: { ru: "Моё любимое время года — осень: тепло, и деревья жёлтые.", uz: "Mening sevimli faslim — kuz: havo iliq, daraxtlar sariq." }, hl: "autumn" },
          { en: "What nice weather!", tr: { ru: "Какая хорошая погода!", uz: "Qanday yaxshi ob-havo!" }, hl: "nice weather" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "weather", ipa: "/ˈweð.ə/", pos: "noun", def: { en: "how hot, cold, wet or sunny it is outside (no a!)", ru: "насколько на улице жарко, холодно, сыро или солнечно (без a!)", uz: "tashqarida qanchalik issiq, sovuq, nam yoki quyoshli ekani (a siz!)" }, tr: { ru: "погода", uz: "ob-havo" }, ex: "The weather is lovely today.", exTr: { ru: "Сегодня прекрасная погода.", uz: "Bugun ob-havo ajoyib." } },
          { w: "temperature", ipa: "/ˈtem.prə.tʃə/", pos: "noun", def: { en: "how hot or cold something is, in degrees", ru: "насколько что-то горячее или холодное, в градусах", uz: "biror narsa qanchalik issiq yoki sovuqligi, darajada" }, tr: { ru: "температура", uz: "harorat" }, ex: "What's the temperature today?", exTr: { ru: "Какая сегодня температура?", uz: "Bugun harorat qancha?" } },
          { w: "degree", ipa: "/dɪˈɡriː/", pos: "noun", def: { en: "a unit for temperature: 20 degrees = 20°C", ru: "единица температуры: 20 degrees = 20°C (не grade!)", uz: "harorat birligi: 20 degrees = 20°C" }, tr: { ru: "градус", uz: "daraja" }, ex: "It's twenty degrees in the classroom.", exTr: { ru: "В классе двадцать градусов.", uz: "Sinfda yigirma daraja." } },
          { w: "sunny", ipa: "/ˈsʌn.i/", pos: "adjective", def: { en: "with a lot of sun and a blue sky", ru: "с большим количеством солнца и голубым небом", uz: "quyosh ko‘p, osmon moviy" }, tr: { ru: "солнечный", uz: "quyoshli" }, ex: "It's sunny, so let's go to the park.", exTr: { ru: "Солнечно, пойдём в парк.", uz: "Quyoshli, keling, bog‘ga boramiz." } },
          { w: "cloudy", ipa: "/ˈklaʊ.di/", pos: "adjective", def: { en: "with a lot of clouds; the sky is grey", ru: "с большим количеством облаков; небо серое", uz: "bulut ko‘p; osmon kulrang" }, tr: { ru: "облачный", uz: "bulutli" }, ex: "It's cloudy, but it isn't raining.", exTr: { ru: "Облачно, но дождя нет.", uz: "Bulutli, lekin yomg‘ir yog‘mayapti." } },
          { w: "windy", ipa: "/ˈwɪn.di/", pos: "adjective", def: { en: "with a lot of strong air moving", ru: "с сильным ветром", uz: "kuchli shamol esayotgan" }, tr: { ru: "ветреный", uz: "shamolli" }, ex: "It's too windy for badminton.", exTr: { ru: "Слишком ветрено для бадминтона.", uz: "Badminton uchun juda shamolli." } },
          { w: "foggy", ipa: "/ˈfɒɡ.i/", pos: "adjective", def: { en: "with thick grey air, so you can't see far", ru: "с густым туманом, так что далеко не видно", uz: "quyuq tuman, uzoqni ko‘rib bo‘lmaydi" }, tr: { ru: "туманный", uz: "tumanli" }, ex: "Drive slowly — it's foggy.", exTr: { ru: "Езжай медленно — туман.", uz: "Sekin hayda — tuman." } },
          { w: "stormy", ipa: "/ˈstɔː.mi/", pos: "adjective", def: { en: "with strong wind, heavy rain and often thunder", ru: "с сильным ветром, ливнем и часто грозой", uz: "kuchli shamol, jala va ko‘pincha momaqaldiroq bilan" }, tr: { ru: "штормовой, грозовой", uz: "bo‘ronli" }, ex: "It's stormy tonight, so stay at home.", exTr: { ru: "Сегодня ночью гроза, оставайся дома.", uz: "Bugun kechasi bo‘ron, uyda qol." } },
          { w: "rain", ipa: "/reɪn/", pos: "verb / noun", def: { en: "water falling from the clouds; It's raining = now", ru: "вода, падающая из облаков; It's raining = идёт дождь сейчас", uz: "bulutdan tushadigan suv; It's raining = hozir yomg‘ir yog‘yapti" }, tr: { ru: "дождь; идти (о дожде)", uz: "yomg‘ir; yog‘moq" }, ex: "It rains a lot in London.", exTr: { ru: "В Лондоне часто идёт дождь.", uz: "Londonda yomg‘ir ko‘p yog‘adi." } },
          { w: "snow", ipa: "/snəʊ/", pos: "verb / noun", def: { en: "soft white ice falling in winter; It's snowing = now", ru: "мягкий белый лёд, падающий зимой; It's snowing = идёт снег сейчас", uz: "qishda yog‘adigan yumshoq oq muz; It's snowing = hozir qor yog‘yapti" }, tr: { ru: "снег; идти (о снеге)", uz: "qor; yog‘moq" }, ex: "Look! It's snowing!", exTr: { ru: "Смотри! Идёт снег!", uz: "Qara! Qor yog‘yapti!" } },
          { w: "freezing", ipa: "/ˈfriː.zɪŋ/", pos: "adjective", def: { en: "very, very cold; below zero", ru: "очень-очень холодно; ниже нуля", uz: "juda-juda sovuq; noldan past" }, tr: { ru: "ледяной, морозный", uz: "qahraton" }, ex: "It's freezing outside — wear a hat.", exTr: { ru: "На улице мороз — надень шапку.", uz: "Tashqarida qahraton sovuq — shapka kiy." } },
          { w: "warm", ipa: "/wɔːm/", pos: "adjective", def: { en: "nice and a little hot, not cold", ru: "приятно, немного жарко, не холодно", uz: "yoqimli, biroz issiq, sovuq emas" }, tr: { ru: "тёплый", uz: "iliq" }, ex: "It's warm in May.", exTr: { ru: "В мае тепло.", uz: "Mayda havo iliq." } },
          { w: "autumn", ipa: "/ˈɔː.təm/", pos: "noun", def: { en: "the season after summer (US: fall); the n is silent", ru: "время года после лета (в США fall); n не читается", uz: "yozdan keyingi fasl (AQShda fall); n o‘qilmaydi" }, tr: { ru: "осень", uz: "kuz" }, ex: "School starts in autumn.", exTr: { ru: "Учёба начинается осенью.", uz: "O‘qish kuzda boshlanadi." } },
          { w: "climate", ipa: "/ˈklaɪ.mət/", pos: "noun", def: { en: "the usual weather in a place", ru: "обычная погода в каком-то месте", uz: "biror joyning odatdagi ob-havosi" }, tr: { ru: "климат", uz: "iqlim" }, ex: "Uzbekistan has a dry climate.", exTr: { ru: "В Узбекистане сухой климат.", uz: "O‘zbekistonning iqlimi quruq." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "Hi, Aziz! What's the weather like in Tashkent?", tr: { ru: "Привет, Азиз! Какая погода в Ташкенте?", uz: "Salom, Aziz! Toshkentda ob-havo qanday?" } },
          { who: "Aziz", voice: "m", text: "It's sunny and hot. It's thirty-two degrees!", tr: { ru: "Солнечно и жарко. Тридцать два градуса!", uz: "Quyoshli va issiq. O‘ttiz ikki daraja!" } },
          { who: "Olga", voice: "f", text: "Wow! Here in Moscow it's raining, and it's only twelve degrees.", tr: { ru: "Ого! А здесь в Москве идёт дождь, и всего двенадцать градусов.", uz: "Voy! Bu yerda, Moskvada yomg‘ir yog‘yapti, atigi o‘n ikki daraja." } },
          { who: "Aziz", voice: "m", text: "Twelve? In June? That's cold!", tr: { ru: "Двенадцать? В июне? Это холодно!", uz: "O‘n ikki? Iyunda-ya? Bu sovuq-ku!" } },
          { who: "Olga", voice: "f", text: "Yes, it's often cool and cloudy here. Is it cold in Tashkent in winter?", tr: { ru: "Да, здесь часто прохладно и облачно. А в Ташкенте зимой холодно?", uz: "Ha, bu yerda ko‘pincha salqin va bulutli. Toshkentda qishda sovuq bo‘ladimi?" } },
          { who: "Aziz", voice: "m", text: "Sometimes it's minus five, but it doesn't snow much. Our summers are long and dry.", tr: { ru: "Иногда минус пять, но снега мало. А лето у нас длинное и сухое.", uz: "Ba’zan minus besh bo‘ladi, lekin qor kam yog‘adi. Yozimiz esa uzun va quruq." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Is cold today.", right: "It's cold today.",
            why: { en: "English sentences need a subject. For weather, the subject is it.", ru: "В английском предложении нужно подлежащее. Для погоды это it.", uz: "Ingliz gapida ega bo‘lishi shart. Ob-havo uchun ega — it." },
          },
          {
            wrong: "Look, it is rain!", right: "Look, it's raining!",
            why: { en: "rain is a verb here. For right now: it's raining.", ru: "Здесь rain — глагол. Для «прямо сейчас»: it's raining.", uz: "Bu yerda rain — fe’l. “Hozir” uchun: it's raining." },
          },
          {
            wrong: "Today is very sun.", right: "It's very sunny today.",
            why: { en: "sun is a noun. After very, use the adjective sunny.", ru: "sun — существительное. После very нужно прилагательное sunny.", uz: "sun — ot. very dan keyin sunny sifati kerak." },
          },
          {
            wrong: "It's thirty grades.", right: "It's thirty degrees.",
            why: { en: "Russian «градус» is degree in English. And with numbers over one, add -s: degrees.", ru: "«Градус» по-английски — degree, а не grade. И после чисел больше одного — degrees.", uz: "“Daraja” inglizcha degree. Birdan katta sonlardan keyin -s qo‘shiladi: degrees." },
          },
          {
            wrong: "What a nice weather!", right: "What nice weather!",
            why: { en: "weather is uncountable: no a. Say nice weather, bad weather.", ru: "weather — неисчисляемое: без a. Говорят nice weather, bad weather.", uz: "weather — sanalmaydigan ot: a qo‘yilmaydi. nice weather, bad weather deyiladi." },
          },
          {
            wrong: "We swim in the river on summer.", right: "We swim in the river in summer.",
            why: { en: "Seasons take in: in summer, in winter.", ru: "С временами года — in: in summer, in winter.", uz: "Fasllar bilan in: in summer, in winter." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-weather-seasons-e1", kind: "match",
          instr: { en: "Match the noun with the weather adjective.", ru: "Соедините существительное с прилагательным о погоде.", uz: "Otni ob-havo sifati bilan moslang." },
          pairs: [
            { en: "sun", m: { en: "sunny", ru: "sunny", uz: "sunny" } },
            { en: "cloud", m: { en: "cloudy", ru: "cloudy", uz: "cloudy" } },
            { en: "fog", m: { en: "foggy", ru: "foggy", uz: "foggy" } },
            { en: "storm", m: { en: "stormy", ru: "stormy", uz: "stormy" } },
            { en: "wind", m: { en: "windy", ru: "windy", uz: "windy" } },
          ],
          hint: { en: "Add y. Sometimes double the last letter.", ru: "Добавьте y. Иногда последняя буква удваивается.", uz: "y qo‘shing. Ba’zan oxirgi harf ikkilanadi." },
          why: { en: "sun → sunny, fog → foggy (double letter); cloud → cloudy, storm → stormy, wind → windy.", ru: "sun → sunny, fog → foggy (удвоение); cloud → cloudy, storm → stormy, wind → windy.", uz: "sun → sunny, fog → foggy (ikkilanish); cloud → cloudy, storm → stormy, wind → windy." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-weather-seasons-e2", kind: "mc", instr: CHOOSE,
          prompt: "Look out of the window! It's ___. Take an umbrella.",
          options: ["raining", "rain", "rains"], answer: 0,
          wrong: { 1: { en: "It's rain is wrong: after It's you need raining (the action now).", ru: "It's rain — ошибка: после It's нужно raining (действие сейчас).", uz: "It's rain — xato: It's dan keyin raining kerak (hozirgi harakat)." } },
          hint: { en: "It is happening now.", ru: "Это происходит сейчас.", uz: "Bu hozir sodir bo‘lyapti." },
          why: { en: "For the weather right now: It's raining.", ru: "О погоде прямо сейчас: It's raining.", uz: "Hozirgi ob-havo haqida: It's raining." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-weather-seasons-e3", kind: "mc", instr: CHOOSE,
          prompt: "In Tashkent, July is usually very ___. It's often forty degrees.",
          options: ["cold", "hot", "snowy"], answer: 1,
          hint: { en: "40°C!", ru: "40°C!", uz: "40°C!" },
          why: { en: "Forty degrees is very hot.", ru: "Сорок градусов — это очень жарко (hot).", uz: "Qirq daraja — juda issiq (hot)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-weather-seasons-e4", kind: "mc", instr: CHOOSE,
          prompt: "30°C — how do you say it?",
          options: ["thirty degrees", "thirty degree", "thirty grades"], answer: 0,
          wrong: {
            1: { en: "More than one degree → add -s: degrees.", ru: "Больше одного градуса → добавьте -s: degrees.", uz: "Bir darajadan ko‘p → -s qo‘shing: degrees." },
            2: { en: "False friend! градус = degree, not grade.", ru: "Ложный друг! «Градус» — degree, а не grade.", uz: "Soxta do‘st! “Gradus/daraja” — degree, grade emas." },
          },
          hint: { en: "The word for °.", ru: "Слово для °.", uz: "° belgisi uchun so‘z." },
          why: { en: "30°C = thirty degrees.", ru: "30°C = thirty degrees.", uz: "30°C = thirty degrees." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-weather-seasons-e5", kind: "fill",
          instr: { en: "Write one weather word.", ru: "Впишите одно слово о погоде.", uz: "Ob-havo haqida bitta so‘z yozing." },
          prompt: "There is a lot of fog. I can't see the road. It's very ___.",
          answer: ["foggy"],
          tr: { ru: "Сильный туман. Я не вижу дорогу. Очень туманно.", uz: "Tuman juda quyuq. Yo‘lni ko‘rmayapman. Juda tumanli." },
          hint: { en: "fog + g + y", ru: "fog + g + y", uz: "fog + g + y" },
          why: { en: "fog → foggy: double the g and add y.", ru: "fog → foggy: удваиваем g и добавляем y.", uz: "fog → foggy: g ikkilanadi va y qo‘shiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-weather-seasons-e6", kind: "fill",
          instr: { en: "Write one weather word.", ru: "Впишите одно слово о погоде.", uz: "Ob-havo haqida bitta so‘z yozing." },
          prompt: "There's a strong wind today. It's very ___.",
          answer: ["windy"],
          tr: { ru: "Сегодня сильный ветер. Очень ветрено.", uz: "Bugun kuchli shamol. Juda shamolli." },
          hint: { en: "wind + y", ru: "wind + y", uz: "wind + y" },
          why: { en: "wind → windy.", ru: "wind → windy.", uz: "wind → windy." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-weather-seasons-e7", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
          prompt: "It's minus ten today. It's ___!",
          answer: ["freezing", "cold"],
          tr: { ru: "Сегодня минус десять. Мороз!", uz: "Bugun minus o‘n. Qahraton sovuq!" },
          hint: { en: "Below zero = very, very cold.", ru: "Ниже нуля — очень-очень холодно.", uz: "Noldan past — juda-juda sovuq." },
          why: { en: "Minus ten is freezing (very cold).", ru: "Минус десять — это freezing (мороз, очень холодно).", uz: "Minus o‘n — bu freezing (qahraton, juda sovuq)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-weather-seasons-e8", kind: "mc", instr: CHOOSE,
          prompt: "The leaves on the trees are yellow and red. School starts. It's ___.",
          options: ["spring", "autumn", "winter"], answer: 1,
          hint: { en: "The season after summer.", ru: "Время года после лета.", uz: "Yozdan keyingi fasl." },
          why: { en: "Yellow leaves and the start of school → autumn.", ru: "Жёлтые листья и начало учёбы — осень (autumn).", uz: "Sariq barglar va o‘qish boshlanishi — kuz (autumn)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-weather-seasons-e9", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["It's raining now.", "It's rain now.", "It snows a lot in Moscow in winter.", "Is very hot today.", "What nice weather!"], answer: [0, 2, 4],
          hint: { en: "Check: it + verb, no a with weather.", ru: "Проверьте: it + глагол, с weather нет a.", uz: "Tekshiring: it + fe’l, weather bilan a yo‘q." },
          why: { en: "It's raining now / It snows a lot / What nice weather! are correct. It's rain → It's raining; Is very hot → It's very hot.", ru: "Правильно: It's raining now / It snows a lot / What nice weather! Ошибки: It's rain → It's raining; Is very hot → It's very hot.", uz: "To‘g‘ri: It's raining now / It snows a lot / What nice weather! Xatolar: It's rain → It's raining; Is very hot → It's very hot." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-weather-seasons-e10", kind: "fix", instr: FIX,
          sentence: "It is very sun today.", at: 3, answer: ["sunny"],
          hint: { en: "After very you need an adjective.", ru: "После very нужно прилагательное.", uz: "very dan keyin sifat kerak." },
          why: { en: "It is very sunny today. sun is a noun, sunny is the adjective.", ru: "It is very sunny today. sun — существительное, sunny — прилагательное.", uz: "It is very sunny today. sun — ot, sunny — sifat." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-weather-seasons-e11", kind: "fix", instr: FIX,
          sentence: "In Moscow it is often minus ten degree in January.", at: 7, answer: ["degrees"],
          hint: { en: "ten → more than one.", ru: "ten — больше одного.", uz: "ten — birdan ko‘p." },
          why: { en: "ten degrees: plural -s after numbers bigger than one.", ru: "ten degrees: после чисел больше одного — множественное число -s.", uz: "ten degrees: birdan katta sonlardan keyin ko‘plik -s." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-weather-seasons-e12", kind: "fix", instr: FIX,
          sentence: "We go to the mountains on summer.", at: 5, answer: ["in"],
          hint: { en: "summer is a season.", ru: "summer — время года.", uz: "summer — fasl." },
          why: { en: "Seasons take in: in summer.", ru: "С временами года — in: in summer.", uz: "Fasllar bilan in: in summer." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-weather-seasons-e13", kind: "order", instr: ORDER_Q,
          words: ["What's", "the", "weather", "like"],
          extra: ["how"],
          tr: { ru: "Какая погода?", uz: "Ob-havo qanday?" },
          hint: { en: "What's + the weather + like?", ru: "What's + the weather + like?", uz: "What's + the weather + like?" },
          why: { en: "What's the weather like? — like goes at the end. Don't mix it with How.", ru: "What's the weather like? — like стоит в конце. Не смешивайте с How.", uz: "What's the weather like? — like oxirida turadi. How bilan aralashtirmang." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-weather-seasons-e14", kind: "listen", instr: LISTEN,
          say: "Good morning! Today in Tashkent it's sunny and warm, twenty-four degrees. In the evening it's windy.",
          prompt: "What's the temperature in Tashkent today?",
          options: ["14 degrees", "24 degrees", "34 degrees"], answer: 1,
          hint: { en: "twenty-four", ru: "twenty-four", uz: "twenty-four" },
          why: { en: "twenty-four degrees = 24°C, sunny and warm.", ru: "twenty-four degrees — 24°C, солнечно и тепло.", uz: "twenty-four degrees — 24°C, quyoshli va iliq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-weather-seasons-e15", kind: "listen", instr: LISTEN,
          say: "It's cold and cloudy in London this morning, and in the afternoon it's raining.",
          prompt: "What's the weather like in London in the afternoon?",
          options: ["It's sunny.", "It's raining.", "It's snowing."], answer: 1,
          wrong: { 0: { en: "Cloudy in the morning, then rain — no sun today.", ru: "Утром облачно, потом дождь — солнца нет.", uz: "Ertalab bulutli, keyin yomg‘ir — quyosh yo‘q." } },
          hint: { en: "Listen for in the afternoon.", ru: "Слушайте после in the afternoon.", uz: "in the afternoon dan keyingi so‘zni tinglang." },
          why: { en: "in the afternoon it's raining.", ru: "in the afternoon it's raining — днём идёт дождь.", uz: "in the afternoon it's raining — kunduzi yomg‘ir yog‘adi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-weather-seasons-e16", kind: "dict", instr: DICT,
          say: "It's very hot and dry in summer.",
          answer: ["It's very hot and dry in summer.", "It is very hot and dry in summer."],
          hint: { en: "It's + adjective + in + season.", ru: "It's + прилагательное + in + время года.", uz: "It's + sifat + in + fasl." },
          why: { en: "It's very hot and dry in summer. — the climate of Uzbekistan.", ru: "It's very hot and dry in summer. — летом очень жарко и сухо (климат Узбекистана).", uz: "It's very hot and dry in summer. — yozda juda issiq va quruq (O‘zbekiston iqlimi)." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "You are B in Tashkent. Play A's line, answer about the weather where YOU are, then listen to the model.",
          ru: "Вы — B в Ташкенте. Включите реплику A, расскажите о погоде там, где ВЫ находитесь, затем послушайте образец.",
          uz: "Siz — Toshkentdagi B. A ning gapini ijro eting, O‘ZINGIZ turgan joydagi ob-havo haqida javob bering, so‘ng namunani tinglang.",
        },
        lines: [
          { who: "A", voice: "f", text: "What's the weather like there today?", tr: { ru: "Какая у вас сегодня погода?", uz: "U yerda bugun ob-havo qanday?" } },
          { who: "B", voice: "m", text: "It's sunny and warm. It's about twenty degrees.", tr: { ru: "Солнечно и тепло. Около двадцати градусов.", uz: "Quyoshli va iliq. Taxminan yigirma daraja." } },
          { who: "A", voice: "f", text: "Lucky you! It's raining here. What's your favourite season?", tr: { ru: "Повезло тебе! А здесь идёт дождь. Какое твоё любимое время года?", uz: "Omading bor ekan! Bu yerda yomg‘ir yog‘yapti. Sevimli fasling qaysi?" } },
          { who: "B", voice: "m", text: "Spring. It isn't too hot, and everything is green.", tr: { ru: "Весна. Не слишком жарко, и всё зелёное.", uz: "Bahor. Juda issiq emas, hamma yoq yashil." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Describe the weather and the seasons where you live (5–6 sentences). What's the weather like today? What are summer and winter like? What's your favourite season and why?",
          ru: "Опишите погоду и времена года там, где вы живёте (5–6 предложений). Какая погода сегодня? Какое там лето и какая зима? Какое ваше любимое время года и почему?",
          uz: "Yashaydigan joyingizdagi ob-havo va fasllarni tasvirlang (5–6 gap). Bugun ob-havo qanday? Yoz va qish qanday bo‘ladi? Sevimli faslingiz qaysi va nima uchun?",
        },
        tips: [
          { en: "Today/now → It's raining / It's sunny. Usually → It rains / It's hot in summer.", ru: "Сегодня/сейчас → It's raining / It's sunny. Обычно → It rains / It's hot in summer.", uz: "Bugun/hozir → It's raining / It's sunny. Odatda → It rains / It's hot in summer." },
          { en: "Give temperatures: It's about 35 degrees in July.", ru: "Называйте температуру: It's about 35 degrees in July.", uz: "Haroratni ayting: It's about 35 degrees in July." },
        ],
        model: "I live in Samarkand. Today it's cloudy and cool, about fifteen degrees. In summer it's very hot and dry, often thirty-eight degrees. In winter it's cold, and sometimes it snows. My favourite season is spring because it's warm and sunny and the gardens are green.",
        modelTr: {
          ru: "Я живу в Самарканде. Сегодня облачно и прохладно, около пятнадцати градусов. Летом очень жарко и сухо, часто тридцать восемь градусов. Зимой холодно, а иногда идёт снег. Моё любимое время года — весна, потому что тепло и солнечно, а сады зелёные.",
          uz: "Men Samarqandda yashayman. Bugun bulutli va salqin, taxminan o‘n besh daraja. Yozda juda issiq va quruq, ko‘pincha o‘ttiz sakkiz daraja. Qishda sovuq, ba’zan qor yog‘adi. Mening sevimli faslim — bahor, chunki havo iliq va quyoshli, bog‘lar yashil.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-weather-seasons-q1", kind: "mc", instr: CHOOSE,
        prompt: "Don't go out without a coat. It's ___ now.",
        options: ["snow", "snowing", "snows"], answer: 1,
        hint: { en: "Happening now: It's + -ing.", ru: "Происходит сейчас: It's + -ing.", uz: "Hozir bo‘lyapti: It's + -ing." },
        why: { en: "It's snowing now.", ru: "It's snowing now. — Сейчас идёт снег.", uz: "It's snowing now. — Hozir qor yog‘yapti." },
      },
      {
        id: "a1-weather-seasons-q2", kind: "fill",
        instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
        prompt: "It's 25°C. It's twenty-five ___.",
        answer: ["degrees"],
        tr: { ru: "25°C. Двадцать пять градусов.", uz: "25°C. Yigirma besh daraja." },
        hint: { en: "° = ?", ru: "° = ?", uz: "° = ?" },
        why: { en: "twenty-five degrees (plural).", ru: "twenty-five degrees (множественное число).", uz: "twenty-five degrees (ko‘plik)." },
      },
      {
        id: "a1-weather-seasons-q3", kind: "fix", instr: FIX,
        sentence: "Look! It is rain again.", at: 3, answer: ["raining"],
        hint: { en: "It's happening now.", ru: "Это происходит сейчас.", uz: "Bu hozir sodir bo‘lyapti." },
        why: { en: "Look! It is raining again.", ru: "Look! It is raining again. — Смотри! Опять идёт дождь.", uz: "Look! It is raining again. — Qara! Yana yomg‘ir yog‘yapti." },
      },
      {
        id: "a1-weather-seasons-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["What a nice weather!", "What nice weather!", "What is nice weather!"], answer: 1,
        hint: { en: "weather has no a.", ru: "С weather не ставится a.", uz: "weather bilan a qo‘yilmaydi." },
        why: { en: "weather is uncountable: What nice weather!", ru: "weather — неисчисляемое: What nice weather!", uz: "weather — sanalmaydigan ot: What nice weather!" },
      },
      {
        id: "a1-weather-seasons-q5", kind: "listen", instr: LISTEN,
        say: "It's foggy this morning, but in the afternoon it's sunny.",
        prompt: "What's the weather like in the morning?",
        options: ["sunny", "foggy", "stormy"], answer: 1,
        hint: { en: "Listen for this morning.", ru: "Слушайте после this morning.", uz: "this morning ga e’tibor bering." },
        why: { en: "It's foggy this morning; sunny is the afternoon.", ru: "Утром туман (foggy); солнечно будет днём.", uz: "Ertalab tuman (foggy); quyoshli — kunduzi." },
      },
    ],
  },
  {
    id: "a1-school-subj", level: "a1", unit: "a1-u8", title: "School subjects",
    mins: 15, skills: ["vocabulary", "speaking", "writing"],
    goal: {
      en: "You will be able to name your school subjects, say which is your favourite, and say what you are good at.",
      ru: "Вы научитесь называть школьные предметы, говорить, какой предмет ваш любимый и в чём вы сильны.",
      uz: "Siz maktab fanlarini nomlashni, qaysi fan sevimli ekanini va nimani yaxshi bilishingizni aytishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Subject names", ru: "Названия предметов", uz: "Fanlarning nomlari" },
        body: {
          en: "School subjects have no article: I like history (not the history). Only languages start with a capital letter: English, Russian, Uzbek. Some subjects end in -s, but they are singular: Maths is easy. Physics is difficult. Short names: maths (UK) = math (US) = mathematics; PE = physical education (sport at school); IT = information technology (computers).",
          ru: "С названиями предметов артикль не нужен: I like history (а не the history). С большой буквы пишутся только языки: English, Russian, Uzbek. Некоторые предметы оканчиваются на -s, но это единственное число: Maths is easy. Physics is difficult. Сокращения: maths (UK) = math (US) = mathematics; PE = physical education (физкультура); IT = information technology (информатика).",
          uz: "Fan nomlari bilan artikl ishlatilmaydi: I like history (the history emas). Faqat tillar bosh harf bilan yoziladi: English, Russian, Uzbek. Ba’zi fanlar -s bilan tugaydi, lekin ular birlikda: Maths is easy. Physics is difficult. Qisqartmalar: maths (UK) = math (US) = mathematics; PE = physical education (jismoniy tarbiya); IT = information technology (informatika).",
        },
        rules: [
          { en: "Pronunciation: chemistry /ˈkem.ɪ.stri/ — ch sounds like k. biology /baɪˈɒl.ə.dʒi/, geography /dʒiˈɒɡ.rə.fi/ — the stress is on the second part.", ru: "Произношение: chemistry /ˈkem.ɪ.stri/ — ch читается как k. biology /baɪˈɒl.ə.dʒi/, geography /dʒiˈɒɡ.rə.fi/ — ударение на второй слог.", uz: "Talaffuz: chemistry /ˈkem.ɪ.stri/ — ch k kabi o‘qiladi. biology /baɪˈɒl.ə.dʒi/, geography /dʒiˈɒɡ.rə.fi/ — urg‘u ikkinchi bo‘g‘inda." },
          { en: "a maths lesson, a history teacher, a physics test — the subject goes BEFORE the noun (not a lesson of maths).", ru: "a maths lesson (урок математики), a history teacher, a physics test — предмет стоит ПЕРЕД существительным (не a lesson of maths).", uz: "a maths lesson (matematika darsi), a history teacher, a physics test — fan nomi otdan OLDIN turadi (a lesson of maths emas)." },
          { en: "We have + subject: We have biology on Tuesdays.", ru: "We have + предмет: We have biology on Tuesdays. — У нас биология по вторникам.", uz: "We have + fan: We have biology on Tuesdays. — Bizda seshanba kunlari biologiya bor." },
        ],
        pattern: "We have + subject (no the) · Maths / Physics + is",
      },
      {
        t: "explain",
        head: { en: "Talking about subjects: favourite, good at", ru: "Говорим о предметах: favourite, good at", uz: "Fanlar haqida gaplashamiz: favourite, good at" },
        body: {
          en: "Ask: What's your favourite subject? Answer: My favourite subject is biology. Say what you can do well with good at + subject: I'm good at maths. I'm not very good at chemistry. Give a reason with because: I like history because it's interesting. Useful adjectives: interesting, boring, easy, difficult, useful.",
          ru: "Вопрос: What's your favourite subject? — Какой твой любимый предмет? Ответ: My favourite subject is biology. Чтобы сказать, что что-то хорошо получается, используйте good at + предмет: I'm good at maths. I'm not very good at chemistry. Причину объясните с because: I like history because it's interesting. Полезные прилагательные: interesting (интересный), boring (скучный), easy (лёгкий), difficult (трудный), useful (полезный).",
          uz: "Savol: What's your favourite subject? — Sevimli faning qaysi? Javob: My favourite subject is biology. Biror narsani yaxshi bilishingizni good at + fan bilan ayting: I'm good at maths. I'm not very good at chemistry. Sababni because bilan tushuntiring: I like history because it's interesting. Foydali sifatlar: interesting (qiziqarli), boring (zerikarli), easy (oson), difficult (qiyin), useful (foydali).",
        },
        rules: [
          { en: "good AT (not in, not with): She's good at English.", ru: "good AT (не in и не with): She's good at English. По-русски «силён В», но в английском — at.", uz: "good AT (in emas, with emas): She's good at English." },
          { en: "favourite (UK) = favorite (US). Say it in three parts: FAV-rit or FAY-vuh-rit.", ru: "favourite (UK) = favorite (US). Произносится /ˈfeɪ.vər.ɪt/.", uz: "favourite (UK) = favorite (US). Talaffuzi /ˈfeɪ.vər.ɪt/." },
          { en: "Word order: I like biology very much (not I like very much biology).", ru: "Порядок слов: I like biology very much (а не I like very much biology).", uz: "So‘z tartibi: I like biology very much (I like very much biology emas)." },
        ],
        pattern: "My favourite subject is … · I'm (not very) good at … · I like … because it's …",
      },
      {
        t: "examples",
        items: [
          { en: "What's your favourite subject?", tr: { ru: "Какой твой любимый предмет?", uz: "Sevimli faning qaysi?" }, hl: "favourite subject" },
          { en: "My favourite subject is geography. I love maps.", tr: { ru: "Мой любимый предмет — география. Я люблю карты.", uz: "Mening sevimli fanim — geografiya. Xaritalarni yaxshi ko‘raman." }, hl: "geography" },
          {
            en: "Timur is good at maths and physics.", tr: { ru: "Тимур хорошо разбирается в математике и физике.", uz: "Temur matematika va fizikani yaxshi biladi." }, hl: "good at",
            note: { en: "good at, not good in.", ru: "good at, а не good in.", uz: "good at, good in emas." },
          },
          {
            en: "Physics is difficult, but it's interesting.", tr: { ru: "Физика трудная, но интересная.", uz: "Fizika qiyin, lekin qiziqarli." }, hl: "Physics is",
            note: { en: "physics ends in -s, but it is one subject: physics is.", ru: "physics оканчивается на -s, но это один предмет: physics is.", uz: "physics -s bilan tugaydi, lekin bu bitta fan: physics is." },
          },
          { en: "In chemistry we do experiments in the lab.", tr: { ru: "На химии мы проводим опыты в лаборатории.", uz: "Kimyo darsida laboratoriyada tajribalar qilamiz." }, hl: "chemistry" },
          { en: "We read Navoi and Pushkin in literature.", tr: { ru: "На литературе мы читаем Навои и Пушкина.", uz: "Adabiyot darsida Navoiy va Pushkinni o‘qiymiz." }, hl: "literature" },
          { en: "We have PE on Tuesdays, so I bring my trainers.", tr: { ru: "По вторникам у нас физкультура, поэтому я беру кроссовки.", uz: "Seshanba kunlari jismoniy tarbiya darsimiz bor, shuning uchun krossovkamni olib kelaman." }, hl: "PE" },
          { en: "In IT we learn to make websites.", tr: { ru: "На информатике мы учимся делать сайты.", uz: "Informatika darsida veb-sayt yaratishni o‘rganamiz." }, hl: "IT" },
          { en: "I'm not very good at art. I can't draw!", tr: { ru: "Я не очень силён в рисовании. Я не умею рисовать!", uz: "Men tasviriy san’atni unchalik yaxshi bilmayman. Chizolmayman!" }, hl: "not very good at" },
          { en: "I like history because it's about the past.", tr: { ru: "Мне нравится история, потому что она о прошлом.", uz: "Menga tarix yoqadi, chunki u o‘tmish haqida." }, hl: "because" },
          { en: "Our biology teacher is very kind.", tr: { ru: "Наш учитель биологии очень добрый.", uz: "Biologiya o‘qituvchimiz juda mehribon." }, hl: "biology teacher" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "maths", ipa: "/mæθs/", pos: "noun", def: { en: "the subject of numbers and shapes (US: math); singular", ru: "предмет о числах и фигурах (в США math); единственное число", uz: "sonlar va shakllar haqidagi fan (AQShda math); birlikda" }, tr: { ru: "математика", uz: "matematika" }, ex: "Maths is my favourite subject.", exTr: { ru: "Математика — мой любимый предмет.", uz: "Matematika — mening sevimli fanim." } },
          { w: "physics", ipa: "/ˈfɪz.ɪks/", pos: "noun", def: { en: "the subject about energy, light, movement and electricity; singular", ru: "предмет об энергии, свете, движении и электричестве; единственное число", uz: "energiya, yorug‘lik, harakat va elektr haqidagi fan; birlikda" }, tr: { ru: "физика", uz: "fizika" }, ex: "Physics is difficult for me.", exTr: { ru: "Физика для меня трудная.", uz: "Fizika men uchun qiyin." } },
          { w: "chemistry", ipa: "/ˈkem.ɪ.stri/", pos: "noun", def: { en: "the subject about what things are made of; ch = k", ru: "предмет о том, из чего состоят вещества; ch = k", uz: "moddalar nimadan iboratligi haqidagi fan; ch = k" }, tr: { ru: "химия", uz: "kimyo" }, ex: "We have chemistry in the lab.", exTr: { ru: "Химия у нас проходит в лаборатории.", uz: "Kimyo darsimiz laboratoriyada bo‘ladi." } },
          { w: "biology", ipa: "/baɪˈɒl.ə.dʒi/", pos: "noun", def: { en: "the subject about animals, plants and the human body", ru: "предмет о животных, растениях и теле человека", uz: "hayvonlar, o‘simliklar va inson tanasi haqidagi fan" }, tr: { ru: "биология", uz: "biologiya" }, ex: "In biology we learn about the heart.", exTr: { ru: "На биологии мы изучаем сердце.", uz: "Biologiyada yurak haqida o‘rganamiz." } },
          { w: "history", ipa: "/ˈhɪs.tər.i/", pos: "noun", def: { en: "the subject about the past", ru: "предмет о прошлом", uz: "o‘tmish haqidagi fan" }, tr: { ru: "история", uz: "tarix" }, ex: "In history we learn about Amir Temur.", exTr: { ru: "На истории мы изучаем Амира Темура.", uz: "Tarix darsida Amir Temur haqida o‘rganamiz." } },
          { w: "geography", ipa: "/dʒiˈɒɡ.rə.fi/", pos: "noun", def: { en: "the subject about countries, rivers, mountains and maps", ru: "предмет о странах, реках, горах и картах", uz: "mamlakatlar, daryolar, tog‘lar va xaritalar haqidagi fan" }, tr: { ru: "география", uz: "geografiya" }, ex: "We use a big map in geography.", exTr: { ru: "На географии мы пользуемся большой картой.", uz: "Geografiyada katta xaritadan foydalanamiz." } },
          { w: "literature", ipa: "/ˈlɪt.rə.tʃə/", pos: "noun", def: { en: "the subject about books, stories and poems", ru: "предмет о книгах, рассказах и стихах", uz: "kitoblar, hikoyalar va she’rlar haqidagi fan" }, tr: { ru: "литература", uz: "adabiyot" }, ex: "We read a poem in literature today.", exTr: { ru: "Сегодня на литературе мы читали стихотворение.", uz: "Bugun adabiyotda she’r o‘qidik." } },
          { w: "PE", ipa: "/ˌpiːˈiː/", pos: "noun", def: { en: "physical education: sport and games at school", ru: "physical education: спорт и игры в школе, физкультура", uz: "physical education: maktabdagi sport va o‘yinlar, jismoniy tarbiya" }, tr: { ru: "физкультура", uz: "jismoniy tarbiya" }, ex: "We play basketball in PE.", exTr: { ru: "На физкультуре мы играем в баскетбол.", uz: "Jismoniy tarbiyada basketbol o‘ynaymiz." } },
          { w: "IT", ipa: "/ˌaɪˈtiː/", pos: "noun", def: { en: "information technology: the subject about computers", ru: "information technology: предмет о компьютерах, информатика", uz: "information technology: kompyuterlar haqidagi fan, informatika" }, tr: { ru: "информатика", uz: "informatika" }, ex: "IT is useful for every job.", exTr: { ru: "Информатика полезна для любой работы.", uz: "Informatika har qanday ish uchun foydali." } },
          { w: "art", ipa: "/ɑːt/", pos: "noun", def: { en: "the subject where you draw and paint", ru: "предмет, на котором рисуют красками и карандашом", uz: "rasm chiziladigan va bo‘yaladigan fan" }, tr: { ru: "рисование, ИЗО", uz: "tasviriy san’at" }, ex: "I paint flowers in art.", exTr: { ru: "На рисовании я рисую цветы.", uz: "Tasviriy san’atda gullar chizaman." } },
          { w: "subject", ipa: "/ˈsʌb.dʒɪkt/", pos: "noun", def: { en: "something you study at school, like maths or history", ru: "то, что изучают в школе, например математика или история", uz: "maktabda o‘qiladigan narsa, masalan matematika yoki tarix" }, tr: { ru: "предмет", uz: "fan" }, ex: "How many subjects do you have?", exTr: { ru: "Сколько у тебя предметов?", uz: "Nechta faning bor?" } },
          { w: "favourite", ipa: "/ˈfeɪ.vər.ɪt/", pos: "adjective", def: { en: "the one you like best (US: favorite)", ru: "тот, который нравится больше всего (в США favorite)", uz: "eng yoqadigan (AQShda favorite)" }, tr: { ru: "любимый", uz: "sevimli" }, ex: "English is my favourite subject.", exTr: { ru: "Английский — мой любимый предмет.", uz: "Ingliz tili — mening sevimli fanim." } },
          { w: "good at", ipa: "/ˈɡʊd æt/", pos: "phrase", def: { en: "able to do something well", ru: "хорошо что-то уметь, быть сильным в чём-то", uz: "biror narsani yaxshi qila olish" }, tr: { ru: "силён в", uz: "yaxshi biladi" }, ex: "Madina is good at languages.", exTr: { ru: "Мадина сильна в языках.", uz: "Madina tillarni yaxshi biladi." } },
          { w: "difficult", ipa: "/ˈdɪf.ɪ.kəlt/", pos: "adjective", def: { en: "not easy; you need to work hard", ru: "нелёгкий; нужно много работать", uz: "oson emas; ko‘p ishlash kerak" }, tr: { ru: "трудный", uz: "qiyin" }, ex: "The chemistry test is difficult.", exTr: { ru: "Контрольная по химии трудная.", uz: "Kimyo testi qiyin." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Sara", voice: "f", text: "Timur, what's your favourite subject?", tr: { ru: "Тимур, какой твой любимый предмет?", uz: "Temur, sevimli faning qaysi?" } },
          { who: "Timur", voice: "m", text: "Maths and physics. I'm good at numbers. And you?", tr: { ru: "Математика и физика. Я хорошо разбираюсь в числах. А у тебя?", uz: "Matematika va fizika. Sonlarni yaxshi bilaman. Seniki-chi?" } },
          { who: "Sara", voice: "f", text: "Biology. I love animals and plants.", tr: { ru: "Биология. Я люблю животных и растения.", uz: "Biologiya. Hayvonlar va o‘simliklarni yaxshi ko‘raman." } },
          { who: "Timur", voice: "m", text: "Do you like chemistry?", tr: { ru: "А химия тебе нравится?", uz: "Kimyo senga yoqadimi?" } },
          { who: "Sara", voice: "f", text: "Not really. I'm not very good at it. It's difficult for me.", tr: { ru: "Не очень. У меня она не очень получается. Для меня она трудная.", uz: "Unchalik emas. Uni yaxshi bilmayman. Men uchun qiyin." } },
          { who: "Timur", voice: "m", text: "We have chemistry on Wednesday. I can help you before the lesson!", tr: { ru: "Химия у нас в среду. Я могу помочь тебе перед уроком!", uz: "Chorshanba kuni kimyo darsimiz bor. Darsdan oldin senga yordam bera olaman!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I am good in maths.", right: "I am good at maths.",
            why: { en: "The phrase is good at. Russian «силён в» makes students say in.", ru: "Правильное выражение — good at. Русское «силён в» подталкивает к in.", uz: "To‘g‘ri ibora — good at. O‘zbekcha “-da yaxshi” tufayli in deb yuborishadi." },
          },
          {
            wrong: "Physics are difficult.", right: "Physics is difficult.",
            why: { en: "maths and physics end in -s, but each is ONE subject: is.", ru: "maths и physics оканчиваются на -s, но это ОДИН предмет: is.", uz: "maths va physics -s bilan tugaydi, lekin har biri BITTA fan: is." },
          },
          {
            wrong: "My favourite subject is the history.", right: "My favourite subject is history.",
            why: { en: "No article before school subjects.", ru: "Перед названиями предметов артикль не нужен.", uz: "Fan nomlari oldidan artikl qo‘yilmaydi." },
          },
          {
            wrong: "I like very much biology.", right: "I like biology very much.",
            why: { en: "very much goes AFTER the thing you like.", ru: "very much стоит ПОСЛЕ того, что нравится.", uz: "very much yoqadigan narsadan KEYIN turadi." },
          },
          {
            wrong: "We have a lesson of English today.", right: "We have an English lesson today.",
            why: { en: "The subject goes before lesson: an English lesson, a maths lesson.", ru: "Предмет ставится перед lesson: an English lesson, a maths lesson.", uz: "Fan nomi lesson dan oldin keladi: an English lesson, a maths lesson." },
          },
          {
            wrong: "We have sport on Monday.", right: "We have PE on Monday.",
            why: { en: "The school subject is PE. sport is the general word for football, tennis and so on.", ru: "Школьный предмет называется PE. sport — это спорт вообще (футбол, теннис и т. д.).", uz: "Maktab fani PE deb ataladi. sport — umuman sport (futbol, tennis va hokazo)." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-school-subj-e1", kind: "match",
          instr: { en: "Match the subject with what you learn about.", ru: "Соедините предмет с тем, что на нём изучают.", uz: "Fanni unda nima o‘rganilishi bilan moslang." },
          pairs: [
            { en: "biology", m: { en: "animals and plants", ru: "животные и растения", uz: "hayvonlar va o‘simliklar" } },
            { en: "geography", m: { en: "countries, rivers and mountains", ru: "страны, реки и горы", uz: "mamlakatlar, daryolar va tog‘lar" } },
            { en: "history", m: { en: "the past", ru: "прошлое", uz: "o‘tmish" } },
            { en: "IT", m: { en: "computers", ru: "компьютеры", uz: "kompyuterlar" } },
            { en: "literature", m: { en: "books and poems", ru: "книги и стихи", uz: "kitoblar va she’rlar" } },
            { en: "PE", m: { en: "sport and games", ru: "спорт и игры", uz: "sport va o‘yinlar" } },
          ],
          hint: { en: "bio = life, geo = the earth.", ru: "bio — жизнь, geo — земля.", uz: "bio — hayot, geo — yer." },
          why: { en: "biology → animals and plants, geography → countries, history → the past, IT → computers, literature → books, PE → sport.", ru: "biology → животные и растения, geography → страны, history → прошлое, IT → компьютеры, literature → книги, PE → спорт.", uz: "biology → hayvonlar va o‘simliklar, geography → mamlakatlar, history → o‘tmish, IT → kompyuterlar, literature → kitoblar, PE → sport." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-school-subj-e2", kind: "mc", instr: CHOOSE,
          prompt: "We draw and paint pictures in ___.",
          options: ["art", "PE", "physics"], answer: 0,
          hint: { en: "Pictures, colours, pencils.", ru: "Картины, краски, карандаши.", uz: "Rasmlar, bo‘yoqlar, qalamlar." },
          why: { en: "In art we draw and paint.", ru: "На art (рисовании) мы рисуем.", uz: "art (tasviriy san’at) darsida rasm chizamiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-school-subj-e3", kind: "mc", instr: CHOOSE,
          prompt: "In ___ we do experiments with water, salt and acids.",
          options: ["history", "chemistry", "literature"], answer: 1,
          hint: { en: "Experiments in the lab.", ru: "Опыты в лаборатории.", uz: "Laboratoriyadagi tajribalar." },
          why: { en: "Experiments with salt and acids → chemistry.", ru: "Опыты с солью и кислотами — химия (chemistry).", uz: "Tuz va kislotalar bilan tajribalar — kimyo (chemistry)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-school-subj-e4", kind: "fill",
          instr: { en: "Write the school subject.", ru: "Напишите школьный предмет.", uz: "Maktab fanini yozing." },
          prompt: "2 + 2 = 4 and 10 × 3 = 30. We do this in ___.",
          answer: ["maths", "math", "mathematics"],
          tr: { ru: "2 + 2 = 4 и 10 × 3 = 30. Мы делаем это на математике.", uz: "2 + 2 = 4 va 10 × 3 = 30. Buni matematikada qilamiz." },
          hint: { en: "Numbers.", ru: "Числа.", uz: "Sonlar." },
          why: { en: "Numbers and sums → maths (US: math).", ru: "Числа и примеры — maths (в США math).", uz: "Sonlar va misollar — maths (AQShda math)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-school-subj-e5", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Madina is very good ___ languages. She speaks four!",
          answer: ["at"],
          tr: { ru: "Мадина очень сильна в языках. Она говорит на четырёх!", uz: "Madina tillarni juda yaxshi biladi. U to‘rt tilda gapiradi!" },
          hint: { en: "good + ?", ru: "good + ?", uz: "good + ?" },
          why: { en: "good at: good at languages, good at maths.", ru: "good at: good at languages, good at maths.", uz: "good at: good at languages, good at maths." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-school-subj-e6", kind: "fill",
          instr: { en: "Write is or are.", ru: "Впишите is или are.", uz: "is yoki are yozing." },
          prompt: "Physics ___ difficult, but I like it.",
          answer: ["is"],
          tr: { ru: "Физика трудная, но она мне нравится.", uz: "Fizika qiyin, lekin menga yoqadi." },
          hint: { en: "Physics is ONE subject.", ru: "Физика — ОДИН предмет.", uz: "Fizika — BITTA fan." },
          why: { en: "Physics is (singular), even with -s at the end.", ru: "Physics is — единственное число, хотя на конце -s.", uz: "Physics is — birlik, oxirida -s bo‘lsa ham." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-school-subj-e7", kind: "mc", instr: CHOOSE,
          prompt: "In which word do the letters ch sound like k?",
          options: ["chemistry", "chair", "lunch"], answer: 0,
          hint: { en: "Think of the subject.", ru: "Вспомните название предмета.", uz: "Fan nomini eslang." },
          why: { en: "chemistry /ˈkem.ɪ.stri/ — ch = k. In chair and lunch, ch = /tʃ/.", ru: "chemistry /ˈkem.ɪ.stri/ — ch = k. В chair и lunch ch = /tʃ/ (ч).", uz: "chemistry /ˈkem.ɪ.stri/ — ch = k. chair va lunch da ch = /tʃ/ (ch)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-school-subj-e8", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["My favourite subject is history.", "I am good in physics.", "Maths is easy for me.", "I like very much English.", "We have an art lesson today."], answer: [0, 2, 4],
          hint: { en: "Check good at, word order and articles.", ru: "Проверьте good at, порядок слов и артикли.", uz: "good at, so‘z tartibi va artikllarni tekshiring." },
          why: { en: "Wrong: good in → good at; I like very much English → I like English very much.", ru: "Ошибки: good in → good at; I like very much English → I like English very much.", uz: "Xatolar: good in → good at; I like very much English → I like English very much." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-school-subj-e9", kind: "fix", instr: FIX,
          sentence: "Tom is good in geography.", at: 3, answer: ["at"],
          hint: { en: "good + preposition.", ru: "good + предлог.", uz: "good + predlog." },
          why: { en: "Tom is good at geography.", ru: "Tom is good at geography. — Том силён в географии.", uz: "Tom is good at geography. — Tom geografiyani yaxshi biladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-school-subj-e10", kind: "fix", instr: FIX,
          sentence: "Maths are easy for my brother.", at: 1, answer: ["is"],
          hint: { en: "maths is one subject.", ru: "maths — один предмет.", uz: "maths — bitta fan." },
          why: { en: "Maths is easy for my brother.", ru: "Maths is easy for my brother. — Математика даётся брату легко.", uz: "Maths is easy for my brother. — Akamga matematika oson." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-school-subj-e11", kind: "order", instr: ORDER_Q,
          words: ["What's", "your", "favourite", "subject"],
          extra: ["you"],
          tr: { ru: "Какой твой любимый предмет?", uz: "Sevimli faning qaysi?" },
          hint: { en: "What's + your + adjective + noun?", ru: "What's + your + прилагательное + существительное?", uz: "What's + your + sifat + ot?" },
          why: { en: "What's your favourite subject? — the adjective goes before the noun.", ru: "What's your favourite subject? — прилагательное перед существительным.", uz: "What's your favourite subject? — sifat otdan oldin." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-school-subj-e12", kind: "order", instr: ORDER,
          words: ["I'm", "not", "very", "good", "at", "chemistry"],
          extra: ["in"],
          tr: { ru: "Я не очень силён в химии.", uz: "Men kimyoni unchalik yaxshi bilmayman." },
          hint: { en: "I'm not very good at + subject.", ru: "I'm not very good at + предмет.", uz: "I'm not very good at + fan." },
          why: { en: "I'm not very good at chemistry. — good at, so in is extra.", ru: "I'm not very good at chemistry. — good at, поэтому in лишнее.", uz: "I'm not very good at chemistry. — good at, shuning uchun in ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-school-subj-e13", kind: "listen", instr: LISTEN,
          say: "I don't like PE because I'm not good at sport, but I love art and music.",
          prompt: "Which subject doesn't she like?",
          options: ["PE", "art", "music"], answer: 0,
          wrong: { 1: { en: "She says she loves art.", ru: "Она говорит, что любит рисование (art).", uz: "U tasviriy san’atni (art) yaxshi ko‘rishini aytyapti." } },
          hint: { en: "Listen for don't like.", ru: "Слушайте после don't like.", uz: "don't like dan keyingi so‘zni tinglang." },
          why: { en: "I don't like PE because I'm not good at sport.", ru: "I don't like PE — она не любит физкультуру.", uz: "I don't like PE — u jismoniy tarbiyani yoqtirmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-school-subj-e14", kind: "listen", instr: LISTEN,
          say: "On Monday our first lesson is geography, and then we have two maths lessons.",
          prompt: "What is the first lesson on Monday?",
          options: ["maths", "geography", "history"], answer: 1,
          wrong: { 0: { en: "Maths comes after the first lesson.", ru: "Математика идёт после первого урока.", uz: "Matematika birinchi darsdan keyin." } },
          hint: { en: "Listen for first lesson.", ru: "Слушайте после first lesson.", uz: "first lesson dan keyingi so‘zni tinglang." },
          why: { en: "our first lesson is geography.", ru: "our first lesson is geography — первый урок — география.", uz: "our first lesson is geography — birinchi dars — geografiya." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-school-subj-e15", kind: "dict", instr: DICT,
          say: "My favourite subject is biology.",
          answer: ["My favourite subject is biology.", "My favorite subject is biology."],
          hint: { en: "favourite: f-a-v-o-u-r-i-t-e.", ru: "favourite: f-a-v-o-u-r-i-t-e.", uz: "favourite: f-a-v-o-u-r-i-t-e." },
          why: { en: "My favourite subject is biology. (US spelling: favorite.)", ru: "My favourite subject is biology. (Американское написание: favorite.)", uz: "My favourite subject is biology. (Amerikacha yozilishi: favorite.)" },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "You are B. Play A's questions and answer about YOUR school subjects. Then listen to the model answer.",
          ru: "Вы — B. Включите вопросы A и ответьте о СВОИХ школьных предметах. Затем послушайте образец.",
          uz: "Siz — B. A ning savollarini ijro eting va O‘ZINGIZNING maktab fanlaringiz haqida javob bering. So‘ng namunani tinglang.",
        },
        lines: [
          { who: "A", voice: "m", text: "What's your favourite subject?", tr: { ru: "Какой твой любимый предмет?", uz: "Sevimli faning qaysi?" } },
          { who: "B", voice: "f", text: "It's English. I like it because it's useful.", tr: { ru: "Английский. Он мне нравится, потому что он полезный.", uz: "Ingliz tili. U menga yoqadi, chunki foydali." } },
          { who: "A", voice: "m", text: "What are you good at?", tr: { ru: "В чём ты силён?", uz: "Nimani yaxshi bilasan?" } },
          { who: "B", voice: "f", text: "I'm good at maths, but I'm not very good at art.", tr: { ru: "Я хорошо знаю математику, но рисую не очень.", uz: "Matematikani yaxshi bilaman, lekin tasviriy san’atni unchalik emas." } },
          { who: "A", voice: "m", text: "When do you have English?", tr: { ru: "Когда у тебя английский?", uz: "Ingliz tili darsing qachon?" } },
          { who: "B", voice: "f", text: "On Mondays, Wednesdays and Fridays.", tr: { ru: "По понедельникам, средам и пятницам.", uz: "Dushanba, chorshanba va juma kunlari." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about your school subjects (5–6 sentences): your favourite subject and why, a subject you are good at, a subject that is difficult for you, and when you have them.",
          ru: "Напишите о своих школьных предметах (5–6 предложений): любимый предмет и почему, предмет, в котором вы сильны, трудный для вас предмет и когда они у вас бывают.",
          uz: "Maktab fanlaringiz haqida yozing (5–6 gap): sevimli faningiz va nima uchun, yaxshi biladigan faningiz, siz uchun qiyin fan va ular qachon bo‘lishi.",
        },
        tips: [
          { en: "good AT + subject; no the before subjects.", ru: "good AT + предмет; перед предметами нет the.", uz: "good AT + fan; fanlar oldidan the yo‘q." },
          { en: "Use because to give a reason: … because it's interesting.", ru: "Используйте because для причины: … because it's interesting.", uz: "Sababni because bilan ayting: … because it's interesting." },
        ],
        model: "My favourite subject is geography because I love maps and travelling. I'm good at maths, and I always help my friends with homework. Chemistry is difficult for me, but our teacher is very kind. We have English on Mondays and Thursdays. I don't like PE because I'm not good at running.",
        modelTr: {
          ru: "Мой любимый предмет — география, потому что я люблю карты и путешествия. Я силён в математике и всегда помогаю друзьям с домашним заданием. Химия для меня трудная, но наш учитель очень добрый. Английский у нас по понедельникам и четвергам. Я не люблю физкультуру, потому что плохо бегаю.",
          uz: "Mening sevimli fanim — geografiya, chunki xaritalar va sayohatni yaxshi ko‘raman. Matematikani yaxshi bilaman va doim do‘stlarimga uy vazifasida yordam beraman. Kimyo men uchun qiyin, lekin o‘qituvchimiz juda mehribon. Ingliz tili darsimiz dushanba va payshanba kunlari. Jismoniy tarbiyani yoqtirmayman, chunki yugurishni yaxshi bilmayman.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-school-subj-q1", kind: "mc", instr: CHOOSE,
        prompt: "We learn about computers in ___.",
        options: ["IT", "history", "biology"], answer: 0,
        hint: { en: "information technology", ru: "information technology", uz: "information technology" },
        why: { en: "IT = information technology: computers.", ru: "IT — information technology: компьютеры, информатика.", uz: "IT — information technology: kompyuterlar, informatika." },
      },
      {
        id: "a1-school-subj-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "Are you good ___ history?",
        answer: ["at"],
        tr: { ru: "Ты силён в истории?", uz: "Tarixni yaxshi bilasanmi?" },
        hint: { en: "good + ?", ru: "good + ?", uz: "good + ?" },
        why: { en: "good at: Are you good at history?", ru: "good at: Are you good at history?", uz: "good at: Are you good at history?" },
      },
      {
        id: "a1-school-subj-q3", kind: "fix", instr: FIX,
        sentence: "Sara is good with biology and chemistry.", at: 3, answer: ["at"],
        hint: { en: "good + which preposition?", ru: "good + какой предлог?", uz: "good + qaysi predlog?" },
        why: { en: "Sara is good at biology and chemistry.", ru: "Sara is good at biology and chemistry. — Сара сильна в биологии и химии.", uz: "Sara is good at biology and chemistry. — Sara biologiya va kimyoni yaxshi biladi." },
      },
      {
        id: "a1-school-subj-q4", kind: "order", instr: ORDER_Q,
        words: ["What", "subjects", "are", "you", "good", "at"],
        extra: ["in"],
        tr: { ru: "В каких предметах ты силён?", uz: "Qaysi fanlarni yaxshi bilasan?" },
        hint: { en: "What subjects + are + you + good at?", ru: "What subjects + are + you + good at?", uz: "What subjects + are + you + good at?" },
        why: { en: "What subjects are you good at? — at stays at the end of the question; in is extra.", ru: "What subjects are you good at? — at остаётся в конце вопроса; in лишнее.", uz: "What subjects are you good at? — at savol oxirida qoladi; in ortiqcha." },
      },
      {
        id: "a1-school-subj-q5", kind: "listen", instr: LISTEN,
        say: "My favourite subject is history, but I'm not very good at chemistry.",
        prompt: "What is his favourite subject?",
        options: ["chemistry", "history", "geography"], answer: 1,
        wrong: { 0: { en: "He is not very good at chemistry.", ru: "В химии он не очень силён.", uz: "U kimyoni unchalik yaxshi bilmaydi." } },
        hint: { en: "Listen for favourite subject.", ru: "Слушайте после favourite subject.", uz: "favourite subject dan keyingi so‘zni tinglang." },
        why: { en: "My favourite subject is history.", ru: "My favourite subject is history. — Его любимый предмет — история.", uz: "My favourite subject is history. — Uning sevimli fani — tarix." },
      },
    ],
  },
  {
    id: "a1-sched-read", level: "a1", unit: "a1-u8", title: "Reading: timetables",
    mins: 20, skills: ["reading", "vocabulary", "speaking"],
    goal: {
      en: "You will be able to find times, days, places and prices quickly in a school timetable, a train and bus timetable and a cinema schedule.",
      ru: "Вы научитесь быстро находить время, дни, места и цены в школьном расписании, расписании поездов и автобусов и в программе кинотеатра.",
      uz: "Siz maktab dars jadvali, poyezd va avtobus jadvali hamda kinoteatr seanslari jadvalidan vaqt, kun, joy va narxlarni tez topishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Scanning: don't read every word", ru: "Сканирование: не читайте каждое слово", uz: "Skanerlash: har bir so‘zni o‘qimang" },
        body: {
          en: "A timetable is not a story. You don't read it from the first word to the last. You SCAN it: you know what you need (a time, a day, a room, a price), your eyes look quickly for it, and then you read only that part carefully. This is called scanning. It's a very useful skill for exams and for real life.",
          ru: "Расписание — не рассказ. Его не читают от первого слова до последнего. Его СКАНИРУЮТ: вы знаете, что ищете (время, день, кабинет, цену), глаза быстро ищут это, а потом вы внимательно читаете только эту часть. Это называется scanning (просмотровое чтение). Очень полезный навык и на экзаменах, и в жизни.",
          uz: "Jadval — hikoya emas. Uni birinchi so‘zdan oxirgisigacha o‘qimaysiz. Uni SKANERLAYSIZ: nima kerakligini bilasiz (vaqt, kun, xona, narx), ko‘zingiz uni tez qidiradi, keyin faqat o‘sha qismni diqqat bilan o‘qiysiz. Bu scanning (ko‘z yugurtirib o‘qish) deyiladi. Imtihonlarda ham, hayotda ham juda foydali ko‘nikma.",
        },
        rules: [
          { en: "Step 1: Read the question first. Underline the key word: What time…? → look for numbers. Which room…? → look for Room.", ru: "Шаг 1: Сначала прочитайте вопрос. Выделите ключевое слово: What time…? → ищите цифры. Which room…? → ищите Room.", uz: "1-qadam: Avval savolni o‘qing. Kalit so‘zni belgilang: What time…? → raqamlarni qidiring. Which room…? → Room so‘zini qidiring." },
          { en: "Step 2: Use the headings and lines: the day, the name of the film, the train number. Find the right line.", ru: "Шаг 2: Пользуйтесь заголовками и строками: день, название фильма, номер поезда. Найдите нужную строку.", uz: "2-qadam: Sarlavha va qatorlardan foydalaning: kun, film nomi, poyezd raqami. Kerakli qatorni toping." },
          { en: "Step 3: Read that line carefully. Check small words: except, only, daily, Mon–Fri.", ru: "Шаг 3: Внимательно прочитайте эту строку. Проверьте маленькие слова: except (кроме), only (только), daily (ежедневно), Mon–Fri (пн–пт).", uz: "3-qadam: O‘sha qatorni diqqat bilan o‘qing. Kichik so‘zlarni tekshiring: except (…dan tashqari), only (faqat), daily (har kuni), Mon–Fri (du–ju)." },
        ],
        pattern: "question → key word → find the line → read carefully",
      },
      {
        t: "explain",
        head: { en: "Timetable language and the 24-hour clock", ru: "Язык расписаний и 24-часовой формат", uz: "Jadval tili va 24 soatlik format" },
        body: {
          en: "Timetables often use the 24-hour clock: 14:30 = half past two in the afternoon. People usually say it in the 12-hour way, or as numbers: fourteen thirty. For timetables we use Present Simple, even for the future: The train leaves at 7:28. The film starts at 17:40. Short forms: Mon–Fri = Monday to Friday; dep. = departs (leaves); arr. = arrives; min = minutes.",
          ru: "В расписаниях часто используют 24-часовой формат: 14:30 = half past two in the afternoon. Вслух обычно говорят по 12-часовой системе или числами: fourteen thirty. О расписаниях говорят в Present Simple, даже о будущем: The train leaves at 7:28. The film starts at 17:40. Сокращения: Mon–Fri = с понедельника по пятницу; dep. = departs (отправляется); arr. = arrives (прибывает); min = minutes.",
          uz: "Jadvallarda ko‘pincha 24 soatlik format ishlatiladi: 14:30 = half past two in the afternoon. Og‘zaki odatda 12 soatlik tizimda yoki raqamlar bilan aytiladi: fourteen thirty. Jadvallar haqida kelajak uchun ham Present Simple ishlatiladi: The train leaves at 7:28. The film starts at 17:40. Qisqartmalar: Mon–Fri = dushanbadan jumagacha; dep. = departs (jo‘naydi); arr. = arrives (yetib keladi); min = minutes (daqiqa).",
        },
        rules: [
          { en: "13:00 = 1 p.m. · 15:45 = quarter to four in the afternoon · 21:00 = 9 p.m.", ru: "13:00 = 1 p.m. · 15:45 = quarter to four in the afternoon · 21:00 = 9 p.m.", uz: "13:00 = 1 p.m. · 15:45 = quarter to four in the afternoon · 21:00 = 9 p.m." },
          { en: "every 15 minutes = at 6:00, 6:15, 6:30… · daily = every day · except Sundays = not on Sundays.", ru: "every 15 minutes = в 6:00, 6:15, 6:30… · daily = каждый день · except Sundays = кроме воскресенья.", uz: "every 15 minutes = 6:00, 6:15, 6:30… da · daily = har kuni · except Sundays = yakshanbadan tashqari." },
          { en: "Present Simple: The bus leaves / arrives / runs (he/she/it + -s).", ru: "Present Simple: The bus leaves / arrives / runs (he/she/it + -s).", uz: "Present Simple: The bus leaves / arrives / runs (he/she/it + -s)." },
        ],
        pattern: "The train / bus / film + leaves / arrives / starts / finishes + at + time",
      },
      {
        t: "examples",
        items: [
          { en: "The train leaves at 07:28 and arrives at 09:38.", tr: { ru: "Поезд отправляется в 07:28 и прибывает в 09:38.", uz: "Poyezd 07:28 da jo‘naydi va 09:38 da yetib keladi." }, hl: "leaves" },
          {
            en: "The fast train runs daily.", tr: { ru: "Скорый поезд ходит ежедневно.", uz: "Tezyurar poyezd har kuni qatnaydi." }, hl: "daily",
            note: { en: "run here means go regularly (for buses and trains).", ru: "run здесь значит «ходить, курсировать» (об автобусах и поездах).", uz: "run bu yerda “qatnamoq” degani (avtobus va poyezdlar haqida)." },
          },
          { en: "Bus 51 comes every fifteen minutes.", tr: { ru: "Автобус 51 ходит каждые пятнадцать минут.", uz: "51-avtobus har o‘n besh daqiqada keladi." }, hl: "every fifteen minutes" },
          { en: "The 18:30 train doesn't run on Sundays.", tr: { ru: "Поезд в 18:30 не ходит по воскресеньям.", uz: "18:30 dagi poyezd yakshanba kunlari qatnamaydi." }, hl: "doesn't run" },
          { en: "The museum is open every day except Monday.", tr: { ru: "Музей открыт каждый день, кроме понедельника.", uz: "Muzey dushanbadan tashqari har kuni ochiq." }, hl: "except Monday" },
          { en: "Which platform does the Samarkand train leave from?", tr: { ru: "С какой платформы отправляется поезд на Самарканд?", uz: "Samarqand poyezdi qaysi platformadan jo‘naydi?" }, hl: "platform" },
          { en: "Our maths lesson is in Room 12.", tr: { ru: "Наш урок математики в кабинете 12.", uz: "Matematika darsimiz 12-xonada." }, hl: "Room 12" },
          { en: "The break is from 10:10 to 10:30.", tr: { ru: "Перемена с 10:10 до 10:30.", uz: "Tanaffus 10:10 dan 10:30 gacha." }, hl: "from 10:10 to 10:30" },
          { en: "The cartoon starts at quarter past twelve and finishes at twenty to two.", tr: { ru: "Мультфильм начинается в четверть первого и заканчивается без двадцати два.", uz: "Multfilm o‘n ikkidan chorak o‘tganda boshlanib, ikkiga yigirma daqiqa qolganda tugaydi." }, hl: "finishes" },
          { en: "Tickets are half price for students on Wednesdays.", tr: { ru: "По средам для студентов билеты за полцены.", uz: "Chorshanba kunlari talabalar uchun chiptalar yarim narxda." }, hl: "half price" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "timetable", ipa: "/ˈtaɪmˌteɪ.bəl/", pos: "noun", def: { en: "a list of times when lessons, trains or buses happen", ru: "список времени уроков, поездов или автобусов", uz: "darslar, poyezdlar yoki avtobuslar vaqti ro‘yxati" }, tr: { ru: "расписание", uz: "jadval" }, ex: "Check the bus timetable.", exTr: { ru: "Посмотри расписание автобусов.", uz: "Avtobus jadvalini tekshir." } },
          { w: "leave", ipa: "/liːv/", pos: "verb", def: { en: "to go away from a place (a train leaves the station)", ru: "уходить, отправляться из какого-то места", uz: "biror joydan ketmoq, jo‘namoq" }, tr: { ru: "отправляться", uz: "jo‘namoq" }, ex: "The bus leaves at ten past eight.", exTr: { ru: "Автобус отправляется в десять минут девятого.", uz: "Avtobus sakkizdan o‘n daqiqa o‘tganda jo‘naydi." } },
          { w: "arrive", ipa: "/əˈraɪv/", pos: "verb", def: { en: "to come to a place at the end of a journey", ru: "приезжать, прибывать в место в конце поездки", uz: "safar oxirida biror joyga yetib kelmoq" }, tr: { ru: "прибывать", uz: "yetib kelmoq" }, ex: "We arrive in Bukhara at six.", exTr: { ru: "Мы прибываем в Бухару в шесть.", uz: "Biz Buxoroga oltida yetib boramiz." } },
          { w: "departure", ipa: "/dɪˈpɑː.tʃə/", pos: "noun", def: { en: "the time when a train, bus or plane leaves", ru: "время, когда поезд, автобус или самолёт отправляется", uz: "poyezd, avtobus yoki samolyot jo‘nash vaqti" }, tr: { ru: "отправление", uz: "jo‘nash" }, ex: "Come 30 minutes before departure.", exTr: { ru: "Приходите за 30 минут до отправления.", uz: "Jo‘nashdan 30 daqiqa oldin keling." } },
          { w: "platform", ipa: "/ˈplæt.fɔːm/", pos: "noun", def: { en: "the place at a station where you get on a train", ru: "место на вокзале, где садятся в поезд", uz: "vokzalda poyezdga chiqiladigan joy" }, tr: { ru: "платформа", uz: "platforma" }, ex: "The train leaves from platform 3.", exTr: { ru: "Поезд отправляется с платформы 3.", uz: "Poyezd 3-platformadan jo‘naydi." } },
          { w: "journey", ipa: "/ˈdʒɜː.ni/", pos: "noun", def: { en: "travelling from one place to another", ru: "поездка из одного места в другое", uz: "bir joydan boshqa joyga borish, safar" }, tr: { ru: "поездка", uz: "safar" }, ex: "The journey takes two hours.", exTr: { ru: "Поездка занимает два часа.", uz: "Safar ikki soat davom etadi." } },
          { w: "daily", ipa: "/ˈdeɪ.li/", pos: "adverb", def: { en: "every day", ru: "каждый день", uz: "har kuni" }, tr: { ru: "ежедневно", uz: "har kuni" }, ex: "This train runs daily.", exTr: { ru: "Этот поезд ходит ежедневно.", uz: "Bu poyezd har kuni qatnaydi." } },
          { w: "except", ipa: "/ɪkˈsept/", pos: "preposition", def: { en: "but not; not including", ru: "кроме, за исключением", uz: "…dan tashqari" }, tr: { ru: "кроме", uz: "…dan tashqari" }, ex: "The shop is open every day except Sunday.", exTr: { ru: "Магазин открыт каждый день, кроме воскресенья.", uz: "Do‘kon yakshanbadan tashqari har kuni ochiq." } },
          { w: "break", ipa: "/breɪk/", pos: "noun", def: { en: "a short time between lessons to rest", ru: "короткое время между уроками для отдыха", uz: "darslar orasidagi qisqa dam olish vaqti" }, tr: { ru: "перемена", uz: "tanaffus" }, ex: "We eat a sandwich in the break.", exTr: { ru: "На перемене мы едим бутерброд.", uz: "Tanaffusda sendvich yeymiz." } },
          { w: "screen", ipa: "/skriːn/", pos: "noun", def: { en: "a big white wall in a cinema; also a cinema hall", ru: "большой экран в кинотеатре; также зал кинотеатра", uz: "kinoteatrdagi katta ekran; kinozal ham" }, tr: { ru: "экран, зал", uz: "ekran, zal" }, ex: "The cartoon is on Screen 2.", exTr: { ru: "Мультфильм идёт в зале 2.", uz: "Multfilm 2-zalda." } },
          { w: "ticket", ipa: "/ˈtɪk.ɪt/", pos: "noun", def: { en: "a small paper or code you buy to travel or see a film", ru: "бумажка или код, которые покупают, чтобы поехать или посмотреть фильм", uz: "safar qilish yoki film ko‘rish uchun sotib olinadigan qog‘oz yoki kod" }, tr: { ru: "билет", uz: "chipta" }, ex: "Two tickets for the seven o'clock film, please.", exTr: { ru: "Два билета на фильм в семь, пожалуйста.", uz: "Soat yettidagi filmga ikkita chipta, iltimos." } },
          { w: "half price", ipa: "/ˌhɑːf ˈpraɪs/", pos: "phrase", def: { en: "for 50% of the normal cost", ru: "за 50 % обычной цены, за полцены", uz: "odatdagi narxning 50 % iga, yarim narxda" }, tr: { ru: "за полцены", uz: "yarim narxda" }, ex: "Children travel half price.", exTr: { ru: "Дети ездят за полцены.", uz: "Bolalar yarim narxda yuradi." } },
        ],
      },
      {
        t: "reading",
        title: "1. School timetable — Class 7B, Wednesday",
        text: "SCHOOL No. 21, TASHKENT · CLASS 7B · WEDNESDAY\n\n08:30–09:15  Maths (Room 12, Mrs Karimova)\n09:25–10:10  English (Room 5, Mr Brown)\n10:10–10:30  BREAK\n10:30–11:15  Physics (Lab 2)\n11:25–12:10  History (Room 8)\n12:10–12:50  LUNCH\n12:50–13:35  PE (Sports hall — bring your trainers!)\n13:45–14:30  IT (Computer room)\n\nHomework club: 15:00–16:00 in the library, on Mondays and Wednesdays only.\nNOTE: There is no PE next Wednesday. Students have an extra maths lesson.",
        note: {
          en: "Scan for the subject or the time you need. Each line = start–finish time + subject + place.",
          ru: "Ищите глазами нужный предмет или время. Каждая строка = начало–конец + предмет + место.",
          uz: "Kerakli fan yoki vaqtni ko‘z bilan qidiring. Har bir qator = boshlanish–tugash + fan + joy.",
        },
      },
      {
        t: "reading",
        title: "2. Trains and buses",
        text: "FAST TRAINS: TASHKENT → SAMARKAND\n\nTrain 762 · dep. 07:28 · arr. 09:38 · daily · Platform 1\nTrain 764 · dep. 08:00 · arr. 10:10 · Mon–Fri · Platform 2\nTrain 766 · dep. 13:05 · arr. 15:15 · daily · Platform 3\nTrain 768 · dep. 18:30 · arr. 20:40 · daily except Sundays · Platform 2\n\nPlease come to the station 30 minutes before departure. Children under 10 travel half price.\n\nCITY BUS 51: Railway Station → Chorsu Bazaar\nMonday to Friday: every 15 minutes, 06:00–22:00\nSaturday and Sunday: every 30 minutes, 07:00–21:00\nThe journey takes about 25 minutes.",
        note: {
          en: "dep. = departs (leaves), arr. = arrives. Read the small words: daily, Mon–Fri, except.",
          ru: "dep. = departs (отправляется), arr. = arrives (прибывает). Читайте маленькие слова: daily, Mon–Fri, except.",
          uz: "dep. = departs (jo‘naydi), arr. = arrives (yetib keladi). Kichik so‘zlarni o‘qing: daily, Mon–Fri, except.",
        },
      },
      {
        t: "reading",
        title: "3. Cinema schedule",
        text: "STAR CINEMA · FRIDAY 18 DECEMBER\n\nScreen 1: The Lost Map (adventure, 1 h 50 min)\n11:00 · 14:20 · 17:40 · 21:00\n\nScreen 2: Little Panda (cartoon, 1 h 25 min)\n10:30 · 12:15 · 16:00\n\nScreen 3: Night Train (thriller, 16+)\n19:30 · 22:15\n\nTICKETS: 40,000 sum. Shows before 12:00: 25,000 sum.\nWednesday is Student Day: all tickets half price with a student card.\nPlease come 10 minutes before the film starts.",
        note: {
          en: "Find the film name first, then read the times under it. 16+ means only for people who are 16 or older.",
          ru: "Сначала найдите название фильма, потом прочитайте время под ним. 16+ значит «только для тех, кому 16 и больше».",
          uz: "Avval film nomini toping, keyin uning ostidagi vaqtlarni o‘qing. 16+ — “faqat 16 yosh va undan kattalar uchun”.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "The train leave at 7:28.", right: "The train leaves at 7:28.",
            why: { en: "Timetables use Present Simple. the train = it, so add -s: leaves.", ru: "В расписаниях — Present Simple. the train = it, поэтому -s: leaves.", uz: "Jadvallarda Present Simple ishlatiladi. the train = it, shuning uchun -s: leaves." },
          },
          {
            wrong: "The train arrives to Samarkand at 9:38.", right: "The train arrives in Samarkand at 9:38.",
            why: { en: "arrive in + city, arrive at + station/school. Never arrive to.", ru: "arrive in + город, arrive at + вокзал/школа. Никогда не arrive to.", uz: "arrive in + shahar, arrive at + vokzal/maktab. Hech qachon arrive to emas." },
          },
          {
            wrong: "14:30 = half past four", right: "14:30 = half past two (in the afternoon)",
            why: { en: "In the 24-hour clock, take away 12: 14 − 12 = 2. So 14:30 is half past two.", ru: "В 24-часовом формате отнимите 12: 14 − 12 = 2. Значит, 14:30 — half past two.", uz: "24 soatlik formatda 12 ni ayiring: 14 − 12 = 2. Demak, 14:30 — half past two." },
          },
          {
            wrong: "The museum is open every day accept Monday.", right: "The museum is open every day except Monday.",
            why: { en: "except (кроме, …dan tashqari) and accept (принимать, qabul qilmoq) sound similar but are different words.", ru: "except (кроме) и accept (принимать) звучат похоже, но это разные слова.", uz: "except (…dan tashqari) va accept (qabul qilmoq) o‘xshash eshitiladi, lekin bular boshqa-boshqa so‘zlar." },
          },
          {
            wrong: "What time leaves the bus?", right: "What time does the bus leave?",
            why: { en: "Present Simple questions need does: What time does the bus leave?", ru: "В вопросах Present Simple нужен does: What time does the bus leave?", uz: "Present Simple so‘roq gaplarida does kerak: What time does the bus leave?" },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-sched-read-e1", kind: "mc",
          instr: { en: "Look at the school timetable (1). Choose the correct answer.", ru: "Посмотрите на школьное расписание (1). Выберите правильный ответ.", uz: "Maktab jadvaliga (1) qarang. To‘g‘ri javobni tanlang." },
          prompt: "What time does the PE lesson start?",
          options: ["12:10", "12:50", "13:35"], answer: 1,
          wrong: {
            0: { en: "12:10 is the start of lunch.", ru: "В 12:10 начинается обед.", uz: "12:10 da tushlik boshlanadi." },
            2: { en: "13:35 is when PE finishes.", ru: "В 13:35 физкультура заканчивается.", uz: "13:35 da jismoniy tarbiya tugaydi." },
          },
          hint: { en: "Find the line with PE. The first time = start.", ru: "Найдите строку с PE. Первое время — начало.", uz: "PE yozilgan qatorni toping. Birinchi vaqt — boshlanishi." },
          why: { en: "12:50–13:35 PE: it starts at 12:50 (ten to one).", ru: "12:50–13:35 PE: начинается в 12:50 (без десяти час).", uz: "12:50–13:35 PE: 12:50 da boshlanadi (birga o‘n daqiqa qolganda)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sched-read-e2", kind: "mc",
          instr: { en: "Look at the school timetable (1). Choose the correct answer.", ru: "Посмотрите на школьное расписание (1). Выберите правильный ответ.", uz: "Maktab jadvaliga (1) qarang. To‘g‘ri javobni tanlang." },
          prompt: "Where is the physics lesson?",
          options: ["Room 12", "Lab 2", "Room 8"], answer: 1,
          hint: { en: "Scan for the word Physics.", ru: "Ищите слово Physics.", uz: "Physics so‘zini qidiring." },
          why: { en: "10:30–11:15 Physics (Lab 2).", ru: "10:30–11:15 Physics (Lab 2) — в лаборатории 2.", uz: "10:30–11:15 Physics (Lab 2) — 2-laboratoriyada." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sched-read-e3", kind: "fill",
          instr: { en: "Look at the school timetable (1). Write a number.", ru: "Посмотрите на школьное расписание (1). Напишите число.", uz: "Maktab jadvaliga (1) qarang. Son yozing." },
          prompt: "The morning break is ___ minutes long.",
          answer: ["20", "twenty"],
          tr: { ru: "Утренняя перемена длится ___ минут.", uz: "Ertalabki tanaffus ___ daqiqa davom etadi." },
          hint: { en: "BREAK: 10:10–10:30.", ru: "BREAK: 10:10–10:30.", uz: "BREAK: 10:10–10:30." },
          why: { en: "From 10:10 to 10:30 = 20 minutes.", ru: "С 10:10 до 10:30 — 20 минут.", uz: "10:10 dan 10:30 gacha — 20 daqiqa." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sched-read-e4", kind: "multi",
          instr: { en: "Look at the school timetable (1). Choose all the TRUE sentences.", ru: "Посмотрите на школьное расписание (1). Выберите все ВЕРНЫЕ утверждения.", uz: "Maktab jadvaliga (1) qarang. Barcha TO‘G‘RI gaplarni tanlang." },
          prompt: "Which sentences are true?",
          options: ["Lunch is after history.", "There are six lessons on Wednesday.", "English is the first lesson.", "Students need trainers for PE.", "The homework club is every day."], answer: [0, 1, 3],
          hint: { en: "Count the lessons. Read the last two lines carefully.", ru: "Посчитайте уроки. Внимательно прочитайте две последние строки.", uz: "Darslarni sanang. Oxirgi ikki qatorni diqqat bilan o‘qing." },
          why: { en: "True: lunch after history, six lessons, trainers for PE. Maths is first, and the club is on Mondays and Wednesdays only.", ru: "Верно: обед после истории, шесть уроков, кроссовки на физкультуру. Первый урок — математика, а кружок только по понедельникам и средам.", uz: "To‘g‘ri: tushlik tarixdan keyin, oltita dars, jismoniy tarbiya uchun krossovka. Birinchi dars — matematika, to‘garak esa faqat dushanba va chorshanba kunlari." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sched-read-e5", kind: "mc",
          instr: { en: "Look at the train timetable (2). Choose the correct answer.", ru: "Посмотрите на расписание поездов (2). Выберите правильный ответ.", uz: "Poyezd jadvaliga (2) qarang. To‘g‘ri javobni tanlang." },
          prompt: "You want to be in Samarkand before 10:00. Which train do you take?",
          options: ["Train 762", "Train 764", "Train 766"], answer: 0,
          wrong: { 1: { en: "Train 764 arrives at 10:10 — too late.", ru: "Поезд 764 прибывает в 10:10 — слишком поздно.", uz: "764-poyezd 10:10 da yetib keladi — juda kech." } },
          hint: { en: "Look at arr. (arrives), not dep.", ru: "Смотрите на arr. (прибытие), а не на dep.", uz: "dep. ga emas, arr. (yetib kelish) ga qarang." },
          why: { en: "Train 762 arrives at 09:38, before 10:00.", ru: "Поезд 762 прибывает в 09:38, до 10:00.", uz: "762-poyezd 09:38 da, 10:00 dan oldin yetib keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sched-read-e6", kind: "mc",
          instr: { en: "Look at the train timetable (2). Choose the correct answer.", ru: "Посмотрите на расписание поездов (2). Выберите правильный ответ.", uz: "Poyezd jadvaliga (2) qarang. To‘g‘ri javobni tanlang." },
          prompt: "It's Sunday evening. Can you take Train 768?",
          options: ["Yes, it runs daily.", "No, it doesn't run on Sundays.", "No, it only runs Mon–Fri."], answer: 1,
          wrong: { 0: { en: "Read to the end of the line: daily except Sundays.", ru: "Дочитайте строку до конца: daily except Sundays.", uz: "Qatorni oxirigacha o‘qing: daily except Sundays." } },
          hint: { en: "Read the small word after daily.", ru: "Прочитайте маленькое слово после daily.", uz: "daily dan keyingi kichik so‘zni o‘qing." },
          why: { en: "Train 768 runs daily except Sundays.", ru: "Поезд 768 ходит ежедневно, кроме воскресенья.", uz: "768-poyezd yakshanbadan tashqari har kuni qatnaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sched-read-e7", kind: "fill",
          instr: { en: "Look at the train timetable (2). Write a number.", ru: "Посмотрите на расписание поездов (2). Напишите число.", uz: "Poyezd jadvaliga (2) qarang. Son yozing." },
          prompt: "The train journey from Tashkent to Samarkand takes two hours and ___ minutes.",
          answer: ["10", "ten"],
          tr: { ru: "Поездка на поезде из Ташкента в Самарканд занимает два часа и ___ минут.", uz: "Toshkentdan Samarqandga poyezdda safar ikki soat ___ daqiqa davom etadi." },
          hint: { en: "07:28 → 09:38.", ru: "07:28 → 09:38.", uz: "07:28 → 09:38." },
          why: { en: "From 07:28 to 09:38 = 2 hours 10 minutes (the same for every train).", ru: "С 07:28 до 09:38 — 2 часа 10 минут (у всех поездов одинаково).", uz: "07:28 dan 09:38 gacha — 2 soat 10 daqiqa (hamma poyezdlarda bir xil)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sched-read-e8", kind: "fill",
          instr: { en: "Look at the bus timetable (2). Write a number.", ru: "Посмотрите на расписание автобусов (2). Напишите число.", uz: "Avtobus jadvaliga (2) qarang. Son yozing." },
          prompt: "On Saturday, bus 51 comes every ___ minutes.",
          answer: ["30", "thirty"],
          tr: { ru: "В субботу автобус 51 ходит каждые ___ минут.", uz: "Shanba kuni 51-avtobus har ___ daqiqada keladi." },
          hint: { en: "Find the line Saturday and Sunday.", ru: "Найдите строку Saturday and Sunday.", uz: "Saturday and Sunday qatorini toping." },
          why: { en: "Saturday and Sunday: every 30 minutes. (Mon–Fri: every 15.)", ru: "Saturday and Sunday: every 30 minutes. (С понедельника по пятницу — каждые 15.)", uz: "Saturday and Sunday: every 30 minutes. (Dushanbadan jumagacha — har 15 daqiqada.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sched-read-e9", kind: "mc",
          instr: { en: "Look at the cinema schedule (3). Choose the correct answer.", ru: "Посмотрите на программу кинотеатра (3). Выберите правильный ответ.", uz: "Kinoteatr jadvaliga (3) qarang. To‘g‘ri javobni tanlang." },
          prompt: "Which film is good for a family with a six-year-old child?",
          options: ["The Lost Map", "Little Panda", "Night Train"], answer: 1,
          wrong: { 2: { en: "Night Train is 16+: only for people who are 16 or older.", ru: "Night Train — 16+: только для тех, кому 16 и больше.", uz: "Night Train — 16+: faqat 16 yosh va undan kattalar uchun." } },
          hint: { en: "Look at the type of film in brackets.", ru: "Посмотрите на жанр в скобках.", uz: "Qavs ichidagi film turiga qarang." },
          why: { en: "Little Panda is a cartoon — good for small children.", ru: "Little Panda — мультфильм, подходит для маленьких детей.", uz: "Little Panda — multfilm, kichik bolalar uchun mos." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sched-read-e10", kind: "mc",
          instr: { en: "Look at the cinema schedule (3). Choose the correct answer.", ru: "Посмотрите на программу кинотеатра (3). Выберите правильный ответ.", uz: "Kinoteatr jadvaliga (3) qarang. To‘g‘ri javobni tanlang." },
          prompt: "You finish school at 14:30. What time is the next show of The Lost Map?",
          options: ["11:00", "14:20", "17:40"], answer: 2,
          wrong: { 1: { en: "14:20 is before 14:30 — the film starts before you finish school.", ru: "14:20 — раньше 14:30: фильм начнётся, когда вы ещё в школе.", uz: "14:20 — 14:30 dan oldin: film siz maktabdaligingizda boshlanadi." } },
          hint: { en: "Find a time AFTER 14:30.", ru: "Найдите время ПОСЛЕ 14:30.", uz: "14:30 dan KEYINGI vaqtni toping." },
          why: { en: "The next show after 14:30 is at 17:40 (twenty to six).", ru: "Следующий сеанс после 14:30 — в 17:40 (без двадцати шесть).", uz: "14:30 dan keyingi seans — 17:40 da (oltiga yigirma daqiqa qolganda)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sched-read-e11", kind: "fill",
          instr: { en: "Look at the cinema schedule (3). Write the price in numbers.", ru: "Посмотрите на программу кинотеатра (3). Напишите цену цифрами.", uz: "Kinoteatr jadvaliga (3) qarang. Narxni raqamda yozing." },
          prompt: "A ticket for Little Panda at 10:30 costs ___ sum.",
          answer: ["25,000", "25000", "25 000", "twenty-five thousand", "twenty five thousand"],
          tr: { ru: "Билет на «Little Panda» в 10:30 стоит ___ сумов.", uz: "10:30 dagi Little Panda filmiga chipta ___ so‘m turadi." },
          hint: { en: "Shows before 12:00 are cheaper.", ru: "Сеансы до 12:00 дешевле.", uz: "12:00 dan oldingi seanslar arzonroq." },
          why: { en: "10:30 is before 12:00, so the ticket costs 25,000 sum.", ru: "10:30 — до 12:00, поэтому билет стоит 25 000 сумов.", uz: "10:30 — 12:00 dan oldin, shuning uchun chipta 25 000 so‘m." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sched-read-e12", kind: "match",
          instr: { en: "Match the timetable word with its meaning.", ru: "Соедините слово из расписания с его значением.", uz: "Jadvaldagi so‘zni ma’nosi bilan moslang." },
          pairs: [
            { en: "daily", m: { en: "every day", ru: "каждый день", uz: "har kuni" } },
            { en: "except", m: { en: "but not", ru: "кроме", uz: "…dan tashqari" } },
            { en: "dep.", m: { en: "leaves", ru: "отправляется", uz: "jo‘naydi" } },
            { en: "arr.", m: { en: "arrives", ru: "прибывает", uz: "yetib keladi" } },
            { en: "Mon–Fri", m: { en: "Monday to Friday", ru: "с понедельника по пятницу", uz: "dushanbadan jumagacha" } },
          ],
          hint: { en: "dep. = departs, arr. = arrives.", ru: "dep. = departs, arr. = arrives.", uz: "dep. = departs, arr. = arrives." },
          why: { en: "daily = every day, except = but not, dep. = leaves, arr. = arrives, Mon–Fri = Monday to Friday.", ru: "daily — каждый день, except — кроме, dep. — отправляется, arr. — прибывает, Mon–Fri — пн–пт.", uz: "daily — har kuni, except — …dan tashqari, dep. — jo‘naydi, arr. — yetib keladi, Mon–Fri — du–ju." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sched-read-e13", kind: "fix", instr: FIX,
          sentence: "The next train leave at five past one.", at: 3, answer: ["leaves"],
          hint: { en: "the train = it → verb + s.", ru: "the train = it → глагол + s.", uz: "the train = it → fe’l + s." },
          why: { en: "The next train leaves at five past one. Timetables use Present Simple.", ru: "The next train leaves at five past one. В расписаниях — Present Simple с -s.", uz: "The next train leaves at five past one. Jadvallarda -s bilan Present Simple." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sched-read-e14", kind: "order", instr: ORDER_Q,
          words: ["What", "time", "does", "the", "next", "train", "leave"],
          extra: ["leaves"],
          tr: { ru: "Во сколько отправляется следующий поезд?", uz: "Keyingi poyezd soat nechada jo‘naydi?" },
          hint: { en: "What time + does + the next train + leave?", ru: "What time + does + the next train + leave?", uz: "What time + does + the next train + leave?" },
          why: { en: "What time does the next train leave? — after does, the verb has no -s.", ru: "What time does the next train leave? — после does глагол без -s.", uz: "What time does the next train leave? — does dan keyin fe’l -s siz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sched-read-e15", kind: "listen", instr: LISTEN,
          say: "Attention, please. Train 766 to Samarkand leaves from platform three at five past one.",
          prompt: "Which platform does Train 766 leave from?",
          options: ["Platform 1", "Platform 2", "Platform 3"], answer: 2,
          hint: { en: "Listen for platform.", ru: "Слушайте после platform.", uz: "platform dan keyingi so‘zni tinglang." },
          why: { en: "platform three, at five past one (13:05) — the same as in the timetable.", ru: "platform three, в 13:05 (five past one) — как в расписании.", uz: "platform three, 13:05 da (five past one) — jadvaldagidek." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sched-read-e16", kind: "dict", instr: DICT,
          say: "The film starts at twenty to six.",
          answer: ["The film starts at twenty to six.", "The film starts at 5:40.", "The film starts at 17:40."],
          hint: { en: "twenty to six = 5:40.", ru: "twenty to six = 5:40.", uz: "twenty to six = 5:40." },
          why: { en: "The film starts at twenty to six (17:40).", ru: "The film starts at twenty to six (17:40) — без двадцати шесть.", uz: "The film starts at twenty to six (17:40) — oltiga yigirma daqiqa qolganda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sched-read-e17", kind: "mc",
          instr: { en: "Choose the best way to scan.", ru: "Выберите лучший способ просмотрового чтения.", uz: "Ko‘z yugurtirib o‘qishning eng yaxshi usulini tanlang." },
          prompt: "You want to know the times of Night Train. What do you do first?",
          options: ["Read every word from the start.", "Find the name Night Train and read the times under it.", "Translate all the text into Russian or Uzbek."], answer: 1,
          hint: { en: "Scanning = look for the key word.", ru: "Сканирование — искать ключевое слово.", uz: "Skanerlash — kalit so‘zni qidirish." },
          why: { en: "Find the key word (the film name), then read only that part carefully.", ru: "Найдите ключевое слово (название фильма) и внимательно прочитайте только эту часть.", uz: "Kalit so‘zni (film nomini) toping va faqat o‘sha qismni diqqat bilan o‘qing." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "You are B, at the station ticket office. Use the train timetable (2). Play A's line and answer, then listen to the model.",
          ru: "Вы — B, в кассе вокзала. Пользуйтесь расписанием поездов (2). Включите реплику A и ответьте, затем послушайте образец.",
          uz: "Siz — B, vokzal kassasidasiz. Poyezd jadvalidan (2) foydalaning. A ning gapini ijro eting va javob bering, so‘ng namunani tinglang.",
        },
        lines: [
          { who: "A", voice: "m", text: "Good morning. What time is the next train to Samarkand?", tr: { ru: "Доброе утро. Во сколько следующий поезд на Самарканд?", uz: "Xayrli tong. Samarqandga keyingi poyezd soat nechada?" } },
          { who: "B", voice: "f", text: "The next train leaves at five past one, from platform three.", tr: { ru: "Следующий поезд отправляется в пять минут второго, с третьей платформы.", uz: "Keyingi poyezd birdan besh daqiqa o‘tganda, uchinchi platformadan jo‘naydi." } },
          { who: "A", voice: "m", text: "And what time does it arrive?", tr: { ru: "А во сколько он прибывает?", uz: "U soat nechada yetib boradi?" } },
          { who: "B", voice: "f", text: "It arrives at quarter past three.", tr: { ru: "Он прибывает в четверть четвёртого.", uz: "U uchdan chorak o‘tganda yetib boradi." } },
          { who: "A", voice: "m", text: "One ticket, please. Is it half price for my son? He's eight.", tr: { ru: "Один билет, пожалуйста. А для моего сына за полцены? Ему восемь.", uz: "Bitta chipta, iltimos. O‘g‘lim uchun yarim narxdami? U sakkiz yoshda." } },
          { who: "B", voice: "f", text: "Yes, children under ten travel half price.", tr: { ru: "Да, дети до десяти лет ездят за полцены.", uz: "Ha, o‘n yoshgacha bolalar yarim narxda yuradi." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write a short message to a friend. Invite them to the cinema on Friday. Use the cinema schedule (3): say which film, what time it starts, which screen, how much the tickets cost and where to meet.",
          ru: "Напишите короткое сообщение другу. Пригласите его в кино в пятницу. Используйте программу кинотеатра (3): какой фильм, во сколько начинается, какой зал, сколько стоят билеты и где встретиться.",
          uz: "Do‘stingizga qisqa xabar yozing. Uni juma kuni kinoga taklif qiling. Kinoteatr jadvalidan (3) foydalaning: qaysi film, soat nechada boshlanadi, qaysi zal, chiptalar qancha turadi va qayerda uchrashasiz.",
        },
        tips: [
          { en: "Use Present Simple for the schedule: The film starts at…", ru: "Для расписания используйте Present Simple: The film starts at…", uz: "Jadval uchun Present Simple ishlating: The film starts at…" },
          { en: "Check your prepositions: on Friday, at 17:40, on Screen 1.", ru: "Проверьте предлоги: on Friday, at 17:40, on Screen 1.", uz: "Predloglarni tekshiring: on Friday, at 17:40, on Screen 1." },
        ],
        model: "Hi Aziz! Do you want to go to the cinema on Friday? The Lost Map is on Screen 1. It's an adventure film. It starts at twenty to six and finishes at half past seven. Tickets cost 40,000 sum. Let's meet at the cinema at half past five. See you!",
        modelTr: {
          ru: "Привет, Азиз! Хочешь пойти в кино в пятницу? «The Lost Map» идёт в зале 1. Это приключенческий фильм. Он начинается без двадцати шесть и заканчивается в половине восьмого. Билеты стоят 40 000 сумов. Давай встретимся у кинотеатра в половине шестого. До встречи!",
          uz: "Salom, Aziz! Juma kuni kinoga borishni xohlaysanmi? “The Lost Map” 1-zalda. Bu sarguzasht filmi. U oltiga yigirma daqiqa qolganda boshlanib, yetti yarimda tugaydi. Chiptalar 40 000 so‘m. Kinoteatr oldida besh yarimda uchrashamiz. Ko‘rishguncha!",
        },
      },
    ],
    quiz: [
      {
        id: "a1-sched-read-q1", kind: "mc", instr: CHOOSE,
        prompt: "15:45 on a timetable = …",
        options: ["quarter to four in the afternoon", "quarter past three in the afternoon", "quarter to five in the afternoon"], answer: 0,
        hint: { en: "15 − 12 = 3. 45 minutes → quarter to the NEXT hour.", ru: "15 − 12 = 3. 45 минут → quarter to СЛЕДУЮЩЕГО часа.", uz: "15 − 12 = 3. 45 daqiqa → KEYINGI soatga quarter to." },
        why: { en: "15:45 = 3:45 p.m. = quarter to four in the afternoon.", ru: "15:45 = 3:45 p.m. = quarter to four in the afternoon.", uz: "15:45 = 3:45 p.m. = quarter to four in the afternoon." },
      },
      {
        id: "a1-sched-read-q2", kind: "mc", instr: CHOOSE,
        prompt: "The bus runs daily. This means it runs …",
        options: ["every day", "only on weekdays", "once a week"], answer: 0,
        hint: { en: "day → daily", ru: "day → daily", uz: "day → daily" },
        why: { en: "daily = every day.", ru: "daily — каждый день.", uz: "daily — har kuni." },
      },
      {
        id: "a1-sched-read-q3", kind: "fix", instr: FIX,
        sentence: "The museum is open every day accept Monday.", at: 6, answer: ["except"],
        hint: { en: "A word that means but not.", ru: "Слово со значением «кроме».", uz: "“…dan tashqari” ma’nosidagi so‘z." },
        why: { en: "every day except Monday. accept means принимать / qabul qilmoq.", ru: "every day except Monday — каждый день, кроме понедельника. accept значит «принимать».", uz: "every day except Monday — dushanbadan tashqari har kuni. accept — “qabul qilmoq”." },
      },
      {
        id: "a1-sched-read-q4", kind: "fill",
        instr: FILL_VERB,
        prompt: "The train to Bukhara ___ (arrive) at 18:10.",
        answer: ["arrives"],
        tr: { ru: "Поезд в Бухару прибывает в 18:10.", uz: "Buxoroga poyezd 18:10 da yetib boradi." },
        hint: { en: "Timetable → Present Simple, the train = it.", ru: "Расписание → Present Simple, the train = it.", uz: "Jadval → Present Simple, the train = it." },
        why: { en: "The train arrives at 18:10 (it + -s).", ru: "The train arrives at 18:10 (it + -s).", uz: "The train arrives at 18:10 (it + -s)." },
      },
      {
        id: "a1-sched-read-q5", kind: "listen", instr: LISTEN,
        say: "Bus number fifty-one comes every fifteen minutes from Monday to Friday.",
        prompt: "How often does the bus come on weekdays?",
        options: ["every 5 minutes", "every 15 minutes", "every 50 minutes"], answer: 1,
        hint: { en: "fifteen or fifty?", ru: "fifteen или fifty?", uz: "fifteen yoki fifty?" },
        why: { en: "every fifteen minutes (15). fifty-one is the bus number.", ru: "every fifteen minutes (15). fifty-one — это номер автобуса.", uz: "every fifteen minutes (15). fifty-one — avtobus raqami." },
      },
    ],
  },
];
