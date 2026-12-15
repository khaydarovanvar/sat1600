/* English Academy · unit b1-u4 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "b1-fut-compare", level: "b1", unit: "b1-u4", title: "Future forms compared",
    mins: 20, skills: ["grammar", "listening", "speaking"],
    goal: {
      en: "You will be able to choose between will, be going to, the present continuous and the present simple for the future by thinking about meaning, and know when two forms are both fine.",
      ru: "Вы научитесь выбирать между will, be going to, Present Continuous и Present Simple для будущего, исходя из смысла, и поймёте, когда подходят обе формы.",
      uz: "Siz kelasi zamon uchun will, be going to, Present Continuous va Present Simple orasidan ma’noga qarab tanlashni hamda qachon ikkala shakl ham to‘g‘ri bo‘lishini o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Four ways to talk about the future", ru: "Четыре способа говорить о будущем", uz: "Kelajak haqida gapirishning to‘rt usuli" },
        body: {
          en: "Russian and Uzbek mostly use one future form (буду делать / qilaman), but English chooses the form by meaning. Ask yourself: Is it a timetable? An arrangement with other people? A plan I made earlier? Or a decision, promise or opinion right now? The answer tells you which form to use.",
          ru: "В русском и узбекском обычно одна форма будущего (буду делать / qilaman), а в английском форму выбирают по смыслу. Спросите себя: это расписание? Договорённость с другими людьми? План, который я составил раньше? Или решение, обещание, мнение прямо сейчас? Ответ подскажет нужную форму.",
          uz: "Rus va o‘zbek tillarida odatda kelasi zamonning bitta shakli bor (masalan, qilaman), ingliz tilida esa shakl ma’noga qarab tanlanadi. O‘zingizdan so‘rang: bu jadvalmi? Boshqa odamlar bilan kelishuvmi? Oldinroq tuzgan rejammi? Yoki hozir qabul qilingan qaror, va’da yoki fikrmi? Javob kerakli shaklni ko‘rsatadi.",
        },
        rules: [
          {
            en: "will + verb: a decision at the moment of speaking, an offer or a promise (I'll help you), and a prediction based on opinion (I think it will be cold).",
            ru: "will + глагол: решение в момент речи, предложение помощи или обещание (I'll help you), а также прогноз-мнение (I think it will be cold).",
            uz: "will + fe’l: gapirish paytida qabul qilingan qaror, yordam taklifi yoki va’da (I'll help you) hamda shaxsiy fikrga asoslangan bashorat (I think it will be cold).",
          },
          {
            en: "be going to + verb: a plan or intention decided before now (I'm going to learn Spanish), and a prediction based on what we can see now (Look at the clouds! It's going to rain).",
            ru: "be going to + глагол: план или намерение, принятое заранее (I'm going to learn Spanish), и прогноз на основе того, что мы видим сейчас (Look at the clouds! It's going to rain).",
            uz: "be going to + fe’l: oldindan qaror qilingan reja yoki niyat (I'm going to learn Spanish) va hozir ko‘rib turgan narsaga asoslangan bashorat (Look at the clouds! It's going to rain).",
          },
          {
            en: "Present continuous (am / is / are + -ing): a fixed arrangement with other people, usually with a time or place (I'm meeting Anna at six).",
            ru: "Present Continuous (am / is / are + -ing): твёрдая договорённость с другими людьми, обычно со временем или местом (I'm meeting Anna at six).",
            uz: "Present Continuous (am / is / are + -ing): boshqa odamlar bilan aniq kelishuv, odatda vaqt yoki joy bilan (I'm meeting Anna at six).",
          },
          {
            en: "Present simple: timetables and schedules: trains, flights, lessons, films (The train leaves at seven. The film starts at eight).",
            ru: "Present Simple: расписания и графики: поезда, рейсы, уроки, фильмы (The train leaves at seven. The film starts at eight).",
            uz: "Present Simple: jadval va grafiklar: poyezdlar, reyslar, darslar, filmlar (The train leaves at seven. The film starts at eight).",
          },
        ],
        pattern: "will + V · am/is/are going to + V · am/is/are + V-ing · V(s) for timetables",
      },
      {
        t: "explain",
        head: { en: "Choosing by meaning, and when two forms are both fine", ru: "Выбор по смыслу и когда подходят обе формы", uz: "Ma’noga qarab tanlash va ikkala shakl ham to‘g‘ri bo‘lgan holatlar" },
        body: {
          en: "The key difference is WHEN you decided. We've run out of bread. — Oh, I'll buy some (I decide now). I'm going to buy bread after work (I decided this morning). Often two forms are both correct: for a plan with other people, going to and the present continuous mean almost the same (I'm seeing / I'm going to see the dentist tomorrow). For general predictions, will and going to are both fine (Prices will rise / are going to rise). But some choices are wrong: the present simple is not for personal plans, and after when, if, as soon as, before and after we use a present tense, not will.",
          ru: "Главное различие — КОГДА вы приняли решение. We've run out of bread. — Oh, I'll buy some (решаю сейчас). I'm going to buy bread after work (решил ещё утром). Часто правильны обе формы: для плана с другими людьми going to и Present Continuous значат почти одно и то же (I'm seeing / I'm going to see the dentist tomorrow). Для общих прогнозов подходят и will, и going to (Prices will rise / are going to rise). Но некоторые варианты неверны: Present Simple не используется для личных планов, а после when, if, as soon as, before и after ставится настоящее время, а не will.",
          uz: "Asosiy farq — qaror QACHON qabul qilingani. We've run out of bread. — Oh, I'll buy some (hozir qaror qilaman). I'm going to buy bread after work (ertalab qaror qilganman). Ko‘pincha ikkala shakl ham to‘g‘ri: boshqalar bilan bog‘liq rejada going to va Present Continuous deyarli bir xil ma’noni beradi (I'm seeing / I'm going to see the dentist tomorrow). Umumiy bashoratlarda will ham, going to ham to‘g‘ri (Prices will rise / are going to rise). Lekin ba’zi tanlovlar xato: Present Simple shaxsiy rejalar uchun ishlatilmaydi, when, if, as soon as, before va after dan keyin esa will emas, hozirgi zamon ishlatiladi.",
        },
        rules: [
          {
            en: "Decided now → will. Decided before → going to: The phone's ringing. — I'll get it. / I'm going to call Grandma tonight.",
            ru: "Решил сейчас → will. Решил раньше → going to: The phone's ringing. — I'll get it. / I'm going to call Grandma tonight.",
            uz: "Hozir qaror qildim → will. Oldin qaror qildim → going to: The phone's ringing. — I'll get it. / I'm going to call Grandma tonight.",
          },
          {
            en: "Both fine: I'm visiting / I'm going to visit my cousin on Sunday. · I think it will / it's going to be a good year.",
            ru: "Подходят обе: I'm visiting / I'm going to visit my cousin on Sunday. · I think it will / it's going to be a good year.",
            uz: "Ikkalasi ham to‘g‘ri: I'm visiting / I'm going to visit my cousin on Sunday. · I think it will / it's going to be a good year.",
          },
          {
            en: "NOT the present simple for your plans: I'm going to the cinema tomorrow (NOT I go to the cinema tomorrow).",
            ru: "НЕ Present Simple для своих планов: I'm going to the cinema tomorrow (НЕ I go to the cinema tomorrow).",
            uz: "Shaxsiy rejalar uchun Present Simple EMAS: I'm going to the cinema tomorrow (I go to the cinema tomorrow — XATO).",
          },
          {
            en: "NOT the present continuous for weather or things nobody arranges: It's going to rain tomorrow (NOT It's raining tomorrow).",
            ru: "НЕ Present Continuous для погоды и того, о чём никто не договаривается: It's going to rain tomorrow (НЕ It's raining tomorrow).",
            uz: "Ob-havo va hech kim kelishmaydigan narsalar uchun Present Continuous EMAS: It's going to rain tomorrow (It's raining tomorrow — XATO).",
          },
          {
            en: "After when / if / as soon as → present: I'll call you when I arrive (NOT when I will arrive).",
            ru: "После when / if / as soon as → настоящее время: I'll call you when I arrive (НЕ when I will arrive).",
            uz: "When / if / as soon as dan keyin → hozirgi zamon: I'll call you when I arrive (when I will arrive — XATO).",
          },
        ],
        pattern: "decided now → will · decided before → going to · arranged → -ing · timetable → present simple",
      },
      {
        t: "examples",
        items: [
          {
            en: "The train to Samarkand leaves at ten past seven tomorrow morning.", tr: { ru: "Поезд в Самарканд отправляется завтра в семь десять утра.", uz: "Samarqandga poyezd ertaga ertalab soat yettidan o‘n daqiqa o‘tganda jo‘naydi." }, hl: "leaves",
            note: { en: "A timetable, so the present simple.", ru: "Это расписание, поэтому Present Simple.", uz: "Bu jadval, shuning uchun Present Simple." },
          },
          { en: "I'm meeting Olga at the café at six.", tr: { ru: "Я встречаюсь с Ольгой в кафе в шесть.", uz: "Soat oltida Olga bilan kafeda uchrashaman." }, hl: "I'm meeting" },
          { en: "I'm going to learn to drive this summer.", tr: { ru: "Этим летом я собираюсь научиться водить машину.", uz: "Bu yoz men mashina haydashni o‘rganmoqchiman." }, hl: "I'm going to learn" },
          {
            en: "It's hot in here. — I'll open the window.", tr: { ru: "Здесь жарко. — Я открою окно.", uz: "Bu yer issiq ekan. — Men derazani ochaman." }, hl: "I'll open",
            note: { en: "A decision made at the moment of speaking.", ru: "Решение принято в момент речи.", uz: "Qaror gapirish paytida qabul qilindi." },
          },
          {
            en: "Look at that sky! It's going to rain.", tr: { ru: "Посмотри на небо! Сейчас пойдёт дождь.", uz: "Osmonga qara! Yomg‘ir yog‘adi." }, hl: "It's going to rain",
            note: { en: "We can see the evidence now: dark clouds.", ru: "Мы видим доказательство прямо сейчас: тёмные тучи.", uz: "Dalilni hozir ko‘rib turibmiz: qora bulutlar." },
          },
          { en: "I think Madina will win the competition.", tr: { ru: "Думаю, Мадина победит в конкурсе.", uz: "Menimcha, Madina tanlovda g‘olib bo‘ladi." }, hl: "will win" },
          { en: "Don't worry, I won't tell anyone.", tr: { ru: "Не волнуйся, я никому не скажу.", uz: "Xavotir olma, hech kimga aytmayman." }, hl: "won't tell" },
          { en: "What time does the concert start on Friday?", tr: { ru: "Во сколько начинается концерт в пятницу?", uz: "Juma kuni konsert soat nechada boshlanadi?" }, hl: "does the concert start" },
          { en: "We're flying to Istanbul on Friday. We booked the tickets last month.", tr: { ru: "В пятницу мы летим в Стамбул. Мы купили билеты в прошлом месяце.", uz: "Juma kuni Istanbulga uchamiz. Chiptalarni o‘tgan oy band qilganmiz." }, hl: "We're flying" },
          {
            en: "Aziz is going to visit his grandparents next weekend.", tr: { ru: "Азиз собирается навестить бабушку и дедушку на следующих выходных.", uz: "Aziz keyingi dam olish kunlari bobosi va buvisinikiga bormoqchi." }, hl: "is going to visit",
            note: { en: "Aziz is visiting his grandparents next weekend is also fine.", ru: "Aziz is visiting his grandparents next weekend тоже правильно.", uz: "Aziz is visiting his grandparents next weekend ham to‘g‘ri." },
          },
          { en: "I'll call you as soon as I get home.", tr: { ru: "Я позвоню тебе, как только приду домой.", uz: "Uyga yetib borishim bilan senga qo‘ng‘iroq qilaman." }, hl: "as soon as I get" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "timetable", ipa: "/ˈtaɪmˌteɪ.bəl/", pos: "noun",
            def: { en: "a list of times when buses, trains, lessons, etc. happen", ru: "список времени, когда ходят автобусы, поезда, проходят уроки и т. д.", uz: "avtobus, poyezd, darslar va hokazolar qachon bo‘lishini ko‘rsatuvchi ro‘yxat" },
            tr: { ru: "расписание", uz: "jadval" },
            ex: "According to the timetable, the next bus comes at 8:15.",
            exTr: { ru: "По расписанию следующий автобус приходит в 8:15.", uz: "Jadvalga ko‘ra, keyingi avtobus 8:15 da keladi." },
          },
          {
            w: "arrangement", ipa: "/əˈreɪndʒ.mənt/", pos: "noun",
            def: { en: "a plan you have agreed with other people", ru: "план, о котором вы договорились с другими людьми", uz: "boshqa odamlar bilan kelishib olingan reja" },
            tr: { ru: "договорённость", uz: "kelishuv" },
            ex: "I've made an arrangement to meet Tom at the station.",
            exTr: { ru: "Я договорился встретиться с Томом на вокзале.", uz: "Tom bilan vokzalda uchrashishga kelishib oldim." },
          },
          {
            w: "intention", ipa: "/ɪnˈten.ʃən/", pos: "noun",
            def: { en: "something you plan or want to do", ru: "то, что вы планируете или хотите сделать", uz: "rejalashtirgan yoki qilmoqchi bo‘lgan narsangiz" },
            tr: { ru: "намерение", uz: "niyat" },
            ex: "My intention is to study medicine in Tashkent.",
            exTr: { ru: "Я намерен изучать медицину в Ташкенте.", uz: "Mening niyatim — Toshkentda tibbiyotni o‘rganish." },
          },
          {
            w: "prediction", ipa: "/prɪˈdɪk.ʃən/", pos: "noun",
            def: { en: "what you think will happen in the future", ru: "то, что, по вашему мнению, произойдёт в будущем", uz: "kelajakda nima bo‘lishi haqidagi fikringiz" },
            tr: { ru: "прогноз, предсказание", uz: "bashorat" },
            ex: "My prediction is that our team will win.",
            exTr: { ru: "Мой прогноз — наша команда победит.", uz: "Mening bashoratim — jamoamiz g‘alaba qozonadi." },
          },
          {
            w: "evidence", ipa: "/ˈev.ɪ.dəns/", pos: "noun",
            def: { en: "facts or signs that show something is true", ru: "факты или признаки, которые показывают, что что-то верно", uz: "biror narsa to‘g‘riligini ko‘rsatuvchi faktlar yoki belgilar" },
            tr: { ru: "доказательство, признаки", uz: "dalil" },
            ex: "There's no evidence that it will snow tomorrow.",
            exTr: { ru: "Нет никаких признаков того, что завтра пойдёт снег.", uz: "Ertaga qor yog‘ishiga hech qanday dalil yo‘q." },
          },
          {
            w: "book", ipa: "/bʊk/", pos: "verb",
            def: { en: "to arrange to have a seat, room or ticket in advance", ru: "заранее заказать место, номер или билет", uz: "joy, xona yoki chiptani oldindan band qilish" },
            tr: { ru: "бронировать", uz: "band qilmoq" },
            ex: "We've booked a table for eight o'clock.",
            exTr: { ru: "Мы забронировали столик на восемь часов.", uz: "Soat sakkizga stol band qildik." },
          },
          {
            w: "depart", ipa: "/dɪˈpɑːt/", pos: "verb",
            def: { en: "to leave, especially on a journey (a formal word used in timetables)", ru: "отправляться, особенно в поездку (официальное слово из расписаний)", uz: "jo‘nab ketmoq, ayniqsa safarga (jadvallarda ishlatiladigan rasmiy so‘z)" },
            tr: { ru: "отправляться", uz: "jo‘namoq" },
            ex: "Flight HY 601 departs from Tashkent at 9:40.",
            exTr: { ru: "Рейс HY 601 вылетает из Ташкента в 9:40.", uz: "HY 601 reysi Toshkentdan 9:40 da uchadi." },
          },
          {
            w: "definitely", ipa: "/ˈdef.ɪ.nət.li/", pos: "adverb",
            def: { en: "certainly, without any doubt", ru: "точно, без сомнения", uz: "albatta, hech shubhasiz" },
            tr: { ru: "определённо, точно", uz: "albatta, aniq" },
            ex: "I'll definitely come to your birthday party.",
            exTr: { ru: "Я точно приду на твой день рождения.", uz: "Tug‘ilgan kuningga albatta kelaman." },
          },
          {
            w: "probably", ipa: "/ˈprɒb.ə.bli/", pos: "adverb",
            def: { en: "very likely, but not 100% sure", ru: "очень вероятно, но не на 100%", uz: "ehtimoli katta, lekin 100% emas" },
            tr: { ru: "вероятно, наверное", uz: "ehtimol" },
            ex: "It will probably be sunny at the weekend.",
            exTr: { ru: "На выходных, вероятно, будет солнечно.", uz: "Dam olish kunlari ehtimol quyoshli bo‘ladi." },
          },
          {
            w: "on the spot", ipa: "/ɒn ðə ˈspɒt/", pos: "phrase",
            def: { en: "immediately, at that moment, without planning", ru: "сразу, в тот же момент, без подготовки", uz: "darhol, o‘sha zahoti, rejasiz" },
            tr: { ru: "на месте, сразу", uz: "o‘sha zahoti" },
            ex: "He didn't plan it; he decided on the spot.",
            exTr: { ru: "Он это не планировал, решил на месте.", uz: "U buni rejalashtirmagan edi, o‘sha zahoti qaror qildi." },
          },
          {
            w: "make up your mind", ipa: "/meɪk ʌp jɔː ˈmaɪnd/", pos: "phrase",
            def: { en: "to decide", ru: "принять решение", uz: "qaror qilmoq" },
            tr: { ru: "решиться, принять решение", uz: "bir qarorga kelmoq" },
            ex: "I can't make up my mind: tea or coffee?",
            exTr: { ru: "Не могу решить: чай или кофе?", uz: "Bir qarorga kela olmayapman: choymi yoki kofe?" },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Tom", voice: "m", text: "Are you doing anything on Saturday, Madina?", tr: { ru: "Мадина, у тебя есть планы на субботу?", uz: "Madina, shanba kuni biror ishing bormi?" } },
          { who: "Madina", voice: "f", text: "Yes, I'm meeting my cousin at the station. Her train arrives at eleven.", tr: { ru: "Да, я встречаю двоюродную сестру на вокзале. Её поезд прибывает в одиннадцать.", uz: "Ha, vokzalda xolamning qizini kutib olaman. Uning poyezdi soat o‘n birda keladi." } },
          { who: "Tom", voice: "m", text: "And in the afternoon?", tr: { ru: "А после обеда?", uz: "Tushdan keyin-chi?" } },
          { who: "Madina", voice: "f", text: "I'm going to study for my exam. It's on Monday, and I'm really worried.", tr: { ru: "Буду готовиться к экзамену. Он в понедельник, и я очень волнуюсь.", uz: "Imtihonga tayyorlanaman. U dushanba kuni, juda xavotirdaman." } },
          { who: "Tom", voice: "m", text: "Don't worry, you'll be fine. You always work hard.", tr: { ru: "Не волнуйся, всё будет хорошо. Ты всегда усердно занимаешься.", uz: "Xavotir olma, hammasi yaxshi bo‘ladi. Sen doim tirishqoqlik bilan o‘qiysan." } },
          { who: "Madina", voice: "f", text: "Thanks! What about you?", tr: { ru: "Спасибо! А ты?", uz: "Rahmat! O‘zingchi?" } },
          { who: "Tom", voice: "m", text: "I haven't made up my mind yet. Maybe I'll go to the football match. It starts at four.", tr: { ru: "Я ещё не решил. Может, пойду на футбольный матч. Он начинается в четыре.", uz: "Hali bir qarorga kelmadim. Balki futbol o‘yiniga boraman. U soat to‘rtda boshlanadi." } },
          { who: "Madina", voice: "f", text: "Oh no, look at the time! I'm going to miss my bus.", tr: { ru: "Ой, посмотри, сколько времени! Я опоздаю на автобус.", uz: "Voy, soatga qara! Avtobusga ulgurmay qolaman." } },
          { who: "Tom", voice: "m", text: "Come on, I'll walk you to the bus stop.", tr: { ru: "Пойдём, я провожу тебя до остановки.", uz: "Yur, seni bekatgacha kuzatib qo‘yaman." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I go to the cinema with Aziz tomorrow.", right: "I'm going to the cinema with Aziz tomorrow.",
            why: { en: "The present simple is for timetables, not for personal plans. Use the present continuous or going to.", ru: "Present Simple — для расписаний, а не для личных планов. Используйте Present Continuous или going to.", uz: "Present Simple jadvallar uchun, shaxsiy rejalar uchun emas. Present Continuous yoki going to ishlating." },
          },
          {
            wrong: "The phone is ringing. — I'm going to answer it.", right: "The phone is ringing. — I'll answer it.",
            why: { en: "You decide at this moment, so use will.", ru: "Вы решаете прямо сейчас, поэтому нужен will.", uz: "Qaror shu paytda qabul qilinyapti, shuning uchun will kerak." },
          },
          {
            wrong: "I will visit my grandmother on Sunday. I decided it last week.", right: "I'm going to visit my grandmother on Sunday. I decided it last week.",
            why: { en: "A plan made before now needs going to (or the present continuous), not will.", ru: "План, принятый заранее, требует going to (или Present Continuous), а не will.", uz: "Oldindan tuzilgan reja uchun will emas, going to (yoki Present Continuous) kerak." },
          },
          {
            wrong: "I'll phone you when I will arrive.", right: "I'll phone you when I arrive.",
            why: { en: "After when, if and as soon as, use a present tense for the future.", ru: "После when, if и as soon as о будущем говорят в настоящем времени.", uz: "When, if va as soon as dan keyin kelajak hozirgi zamon bilan ifodalanadi." },
          },
          {
            wrong: "It's raining tomorrow.", right: "It's going to rain tomorrow.",
            why: { en: "The present continuous future is for arrangements people make. Nobody arranges the weather.", ru: "Present Continuous о будущем — для договорённостей между людьми. О погоде никто не договаривается.", uz: "Kelajak ma’nosidagi Present Continuous odamlar kelishgan rejalar uchun. Ob-havo bilan hech kim kelishmaydi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-fut-compare-e1", kind: "match",
          instr: { en: "Match each sentence with its meaning.", ru: "Соедините каждое предложение с его значением.", uz: "Har bir gapni uning ma’nosi bilan moslang." },
          pairs: [
            { en: "The bus leaves at eight.", m: { en: "a timetable", ru: "расписание", uz: "jadval" } },
            { en: "I'm meeting Tom at six.", m: { en: "an arrangement with another person", ru: "договорённость с другим человеком", uz: "boshqa odam bilan kelishuv" } },
            { en: "I'm going to study medicine.", m: { en: "a plan decided before now", ru: "план, принятый заранее", uz: "oldindan qilingan reja" } },
            { en: "I'll carry that bag for you.", m: { en: "an offer made now", ru: "предложение помощи прямо сейчас", uz: "hozir qilingan yordam taklifi" } },
            { en: "Look out! He's going to fall!", m: { en: "a prediction from what we see", ru: "прогноз на основе того, что мы видим", uz: "ko‘rib turgan narsaga asoslangan bashorat" } },
          ],
          hint: { en: "Think: timetable, arrangement, plan, decision now, or evidence?", ru: "Подумайте: расписание, договорённость, план, решение сейчас или видимые признаки?", uz: "O‘ylang: jadval, kelishuv, reja, hozirgi qaror yoki ko‘rinib turgan dalil?" },
          why: { en: "Each future form has its own typical meaning: present simple = timetable, present continuous = arrangement, going to = plan or evidence, will = decision, offer or promise now.", ru: "У каждой формы будущего своё типичное значение: Present Simple — расписание, Present Continuous — договорённость, going to — план или видимые признаки, will — решение, предложение или обещание сейчас.", uz: "Har bir kelasi zamon shaklining o‘z odatiy ma’nosi bor: Present Simple — jadval, Present Continuous — kelishuv, going to — reja yoki dalil, will — hozirgi qaror, taklif yoki va’da." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-compare-e2", kind: "mc", instr: CHOOSE,
          prompt: "The phone's ringing. — ___ it.",
          options: ["I'll answer", "I'm answering", "I answer"], answer: 0,
          wrong: {
            1: { en: "The present continuous is for arrangements made earlier. Here you decide now.", ru: "Present Continuous — для заранее оговорённых планов. Здесь вы решаете сейчас.", uz: "Present Continuous oldindan kelishilgan rejalar uchun. Bu yerda hozir qaror qilyapsiz." },
          },
          hint: { en: "Did you decide before, or right now?", ru: "Вы решили заранее или прямо сейчас?", uz: "Oldin qaror qildingizmi yoki hozirmi?" },
          why: { en: "A decision at the moment of speaking → will: I'll answer it.", ru: "Решение в момент речи → will: I'll answer it.", uz: "Gapirish paytidagi qaror → will: I'll answer it." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-compare-e3", kind: "mc", instr: CHOOSE,
          prompt: "Look at those black clouds! ___",
          options: ["It's going to rain.", "It rains.", "It's raining tomorrow."], answer: 0,
          wrong: {
            2: { en: "Nobody arranges the weather, so not the present continuous.", ru: "О погоде никто не договаривается, поэтому не Present Continuous.", uz: "Ob-havo bilan hech kim kelishmaydi, shuning uchun Present Continuous emas." },
          },
          hint: { en: "You can see the evidence now.", ru: "Вы видите признаки прямо сейчас.", uz: "Dalilni hozir ko‘rib turibsiz." },
          why: { en: "A prediction based on present evidence → be going to.", ru: "Прогноз на основе того, что видно сейчас → be going to.", uz: "Hozirgi dalilga asoslangan bashorat → be going to." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-compare-e4", kind: "fill",
          instr: { en: "It's a timetable. Write the verb in the present simple.", ru: "Это расписание. Напишите глагол в Present Simple.", uz: "Bu jadval. Fe’lni Present Simple shaklida yozing." },
          prompt: "Our flight ___ (leave) at 6:45 tomorrow, so we need a taxi at four.",
          answer: ["leaves"],
          tr: { ru: "Наш рейс завтра в 6:45, так что такси нам нужно в четыре.", uz: "Reysimiz ertaga 6:45 da, shuning uchun soat to‘rtda taksi kerak." },
          hint: { en: "our flight = it.", ru: "our flight = it.", uz: "our flight = it." },
          why: { en: "Flights, trains and lessons run on timetables, so the present simple: it leaves.", ru: "Рейсы, поезда и уроки идут по расписанию, поэтому Present Simple: it leaves.", uz: "Reyslar, poyezdlar va darslar jadval bo‘yicha bo‘ladi, shuning uchun Present Simple: it leaves." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-compare-e5", kind: "fill", instr: FILL_VERB,
          prompt: "Dilnoza and I ___ (meet) at the library at five. We arranged it yesterday.",
          answer: ["are meeting", "'re meeting", "are going to meet", "'re going to meet"],
          tr: { ru: "Мы с Дильнозой встречаемся в библиотеке в пять. Мы договорились вчера.", uz: "Dilnoza ikkimiz soat beshda kutubxonada uchrashamiz. Kecha kelishib oldik." },
          hint: { en: "An arrangement with another person, with a time and place.", ru: "Договорённость с другим человеком, есть время и место.", uz: "Boshqa odam bilan kelishuv, vaqt va joy bor." },
          why: { en: "Arrangements take the present continuous: we are meeting. Going to is also fine here.", ru: "Для договорённостей используется Present Continuous: we are meeting. Здесь подходит и going to.", uz: "Kelishuvlar uchun Present Continuous ishlatiladi: we are meeting. Bu yerda going to ham to‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-compare-e6", kind: "fill", instr: FILL_VERB,
          prompt: "A: I've got a terrible headache. B: Sit down. I ___ (get) you some water.",
          answer: ["'ll get", "will get"],
          tr: { ru: "А: У меня ужасно болит голова. Б: Садись. Я принесу тебе воды.", uz: "A: Boshim qattiq og‘riyapti. B: O‘tir. Senga suv olib kelaman." },
          hint: { en: "B decides and offers help right now.", ru: "Б решает и предлагает помощь прямо сейчас.", uz: "B hozir qaror qiladi va yordam taklif qiladi." },
          why: { en: "An offer made on the spot → will: I'll get you some water.", ru: "Предложение помощи на месте → will: I'll get you some water.", uz: "O‘sha zahoti qilingan taklif → will: I'll get you some water." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-compare-e7", kind: "fill", instr: FILL_VERB,
          prompt: "My brother ___ (study) IT in Tashkent next year. He decided last month.",
          answer: ["is going to study", "'s going to study", "is studying", "'s studying"],
          tr: { ru: "Мой брат в следующем году будет учиться на IT в Ташкенте. Он решил в прошлом месяце.", uz: "Akam kelasi yil Toshkentda IT bo‘yicha o‘qiydi. U o‘tgan oy qaror qildi." },
          hint: { en: "He decided before now. My brother = he.", ru: "Он решил заранее. My brother = he.", uz: "U oldindan qaror qilgan. My brother = he." },
          why: { en: "A plan decided before now → is going to study (is studying is also possible if it is arranged).", ru: "План, принятый заранее → is going to study (is studying тоже возможно, если всё уже оформлено).", uz: "Oldindan qilingan reja → is going to study (hammasi kelishilgan bo‘lsa, is studying ham mumkin)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-compare-e8", kind: "multi",
          instr: { en: "Both forms can be fine. Choose ALL the correct sentences.", ru: "Иногда подходят обе формы. Выберите ВСЕ правильные предложения.", uz: "Ba’zan ikkala shakl ham to‘g‘ri. BARCHA to‘g‘ri gaplarni tanlang." },
          prompt: "You have an appointment with the doctor on Tuesday.",
          options: ["I'm seeing the doctor on Tuesday.", "I'm going to see the doctor on Tuesday.", "I see the doctor on Tuesday.", "I will to see the doctor on Tuesday."], answer: [0, 1],
          hint: { en: "Two forms are natural for an arrangement.", ru: "Для договорённости естественны две формы.", uz: "Kelishuv uchun ikki shakl tabiiy." },
          why: { en: "For an arrangement, the present continuous and going to are both fine. The present simple is for timetables, and will is never followed by to.", ru: "Для договорённости подходят и Present Continuous, и going to. Present Simple — для расписаний, а после will никогда не ставится to.", uz: "Kelishuv uchun Present Continuous ham, going to ham to‘g‘ri. Present Simple jadvallar uchun, will dan keyin esa hech qachon to kelmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-compare-e9", kind: "mc",
          instr: { en: "Choose the best reply.", ru: "Выберите лучший ответ.", uz: "Eng yaxshi javobni tanlang." },
          prompt: "A: Why have you bought so much flour? B: ___",
          options: ["I'm going to bake bread for the whole family.", "I'll bake bread for the whole family.", "I bake bread for the whole family tomorrow."], answer: 0,
          wrong: {
            1: { en: "B bought the flour BEFORE, so the plan already existed. Will is for decisions made now.", ru: "Б купил муку ЗАРАНЕЕ, значит, план уже был. Will — для решений, принятых сейчас.", uz: "B unni OLDIN sotib olgan, demak reja allaqachon bor edi. Will hozir qabul qilingan qarorlar uchun." },
          },
          hint: { en: "The flour shows that B planned this before.", ru: "Мука показывает, что Б запланировал это заранее.", uz: "Un B buni oldindan rejalashtirganini ko‘rsatadi." },
          why: { en: "A plan made before now → going to: I'm going to bake bread.", ru: "План, принятый заранее → going to: I'm going to bake bread.", uz: "Oldindan qilingan reja → going to: I'm going to bake bread." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-compare-e10", kind: "order", instr: ORDER_Q,
          words: ["What", "time", "does", "the", "museum", "open", "tomorrow?"],
          tr: { ru: "Во сколько завтра открывается музей?", uz: "Ertaga muzey soat nechada ochiladi?" },
          hint: { en: "Opening times are a timetable: What time does … ?", ru: "Часы работы — это расписание: What time does … ?", uz: "Ish vaqti — bu jadval: What time does … ?" },
          why: { en: "A question about a timetable uses the present simple: What time does the museum open tomorrow?", ru: "Вопрос о расписании задаётся в Present Simple: What time does the museum open tomorrow?", uz: "Jadval haqidagi savol Present Simple da beriladi: What time does the museum open tomorrow?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-compare-e11", kind: "order", instr: ORDER_Q,
          words: ["Who", "are", "you", "meeting", "on", "Saturday?"],
          tr: { ru: "С кем ты встречаешься в субботу?", uz: "Shanba kuni kim bilan uchrashasan?" },
          hint: { en: "Wh-word + are + you + -ing …?", ru: "Вопросительное слово + are + you + -ing …?", uz: "So‘roq so‘zi + are + you + -ing …?" },
          why: { en: "A question about an arrangement uses the present continuous: Who are you meeting on Saturday?", ru: "Вопрос о договорённости — в Present Continuous: Who are you meeting on Saturday?", uz: "Kelishuv haqidagi savol Present Continuous da: Who are you meeting on Saturday?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-compare-e12", kind: "fix", instr: FIX,
          sentence: "I'll phone you when I'll arrive.", at: 4, answer: ["I"],
          hint: { en: "Look at the part after when.", ru: "Посмотрите на часть после when.", uz: "When dan keyingi qismga qarang." },
          why: { en: "After when we use a present tense, not will: I'll phone you when I arrive.", ru: "После when используется настоящее время, а не will: I'll phone you when I arrive.", uz: "When dan keyin will emas, hozirgi zamon ishlatiladi: I'll phone you when I arrive." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-compare-e13", kind: "fix", instr: FIX,
          sentence: "The film start at eight, so don't be late.", at: 2, answer: ["starts"],
          hint: { en: "The film = it.", ru: "The film = it.", uz: "The film = it." },
          why: { en: "A timetable takes the present simple, and it needs -s: The film starts at eight.", ru: "Расписание — Present Simple, а с it нужно -s: The film starts at eight.", uz: "Jadval — Present Simple, it bilan esa -s kerak: The film starts at eight." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-compare-e14", kind: "fix", instr: FIX,
          sentence: "We are meet our friends at the airport tonight.", at: 2, answer: ["meeting"],
          hint: { en: "are + verb-ing.", ru: "are + глагол с -ing.", uz: "are + -ing li fe’l." },
          why: { en: "The present continuous needs -ing: We are meeting our friends.", ru: "Present Continuous требует -ing: We are meeting our friends.", uz: "Present Continuous -ing talab qiladi: We are meeting our friends." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-compare-e15", kind: "listen", instr: LISTEN,
          say: "Sorry, I can't come on Thursday. I'm flying to Moscow for my cousin's wedding.",
          prompt: "Why can't the speaker come on Thursday?",
          options: ["He has a fixed travel plan.", "He is ill.", "He has an exam."], answer: 0,
          hint: { en: "Listen for the verb with -ing.", ru: "Слушайте глагол с -ing.", uz: "-ing li fe’lga quloq soling." },
          why: { en: "I'm flying to Moscow is an arrangement: the tickets and the wedding are already fixed.", ru: "I'm flying to Moscow — это договорённость: билеты и свадьба уже определены.", uz: "I'm flying to Moscow — bu kelishuv: chiptalar va to‘y allaqachon aniq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-compare-e16", kind: "listen", instr: LISTEN,
          say: "The next bus to the city centre leaves at twenty past nine, so we've got ten minutes.",
          prompt: "What time is it now?",
          options: ["ten past nine", "twenty past nine", "half past nine"], answer: 0,
          wrong: {
            1: { en: "That is when the bus leaves. They have ten minutes before it.", ru: "Это время отправления автобуса. У них есть ещё десять минут.", uz: "Bu avtobus jo‘naydigan vaqt. Ularda yana o‘n daqiqa bor." },
          },
          hint: { en: "Bus at 9:20 minus ten minutes.", ru: "Автобус в 9:20 минус десять минут.", uz: "Avtobus 9:20 da, o‘n daqiqani ayiring." },
          why: { en: "The bus leaves at 9:20 and they have ten minutes, so it is 9:10 now.", ru: "Автобус уходит в 9:20, а у них десять минут, значит, сейчас 9:10.", uz: "Avtobus 9:20 da jo‘naydi va ularda o‘n daqiqa bor, demak hozir 9:10." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-compare-e17", kind: "listen", instr: LISTEN,
          say: "I haven't got any plans for tonight. Maybe I'll just stay in and watch a film.",
          prompt: "Has the speaker already planned the evening?",
          options: ["No, she is deciding now.", "Yes, she decided last week.", "Yes, she has booked cinema tickets."], answer: 0,
          hint: { en: "Listen for Maybe I'll…", ru: "Обратите внимание на Maybe I'll…", uz: "Maybe I'll… ga e’tibor bering." },
          why: { en: "No plans + maybe I'll = a decision she is making at the moment of speaking.", ru: "No plans + maybe I'll = решение, которое она принимает в момент речи.", uz: "No plans + maybe I'll = u gapirayotgan paytda qabul qilayotgan qaror." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-compare-e18", kind: "dict", instr: DICT,
          say: "Look at that sky. It's going to snow.",
          answer: ["Look at that sky. It's going to snow.", "Look at that sky. It is going to snow.", "Look at that sky, it's going to snow."],
          hint: { en: "Two sentences. The second one has going to.", ru: "Два предложения. Во втором есть going to.", uz: "Ikki gap. Ikkinchisida going to bor." },
          why: { en: "A prediction from what we can see: It's going to snow.", ru: "Прогноз на основе того, что мы видим: It's going to snow.", uz: "Ko‘rib turgan narsaga asoslangan bashorat: It's going to snow." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Say the short forms naturally: I'll /aɪl/, I'm going to (in fast speech often “gonna”), we're /wɪə/.",
          ru: "Послушайте и повторите. Произносите краткие формы естественно: I'll /aɪl/, I'm going to (в быстрой речи часто звучит как «gonna»), we're /wɪə/.",
          uz: "Tinglang va takrorlang. Qisqa shakllarni tabiiy talaffuz qiling: I'll /aɪl/, I'm going to (tez nutqda ko‘pincha «gonna» bo‘lib eshitiladi), we're /wɪə/.",
        },
        lines: [
          { voice: "f", text: "The train leaves at ten past seven.", tr: { ru: "Поезд отправляется в семь десять.", uz: "Poyezd yettidan o‘n daqiqa o‘tganda jo‘naydi." } },
          { voice: "m", text: "I'm meeting Olga at the café at six.", tr: { ru: "Я встречаюсь с Ольгой в кафе в шесть.", uz: "Soat oltida Olga bilan kafeda uchrashaman." } },
          { voice: "f2", text: "I'm going to learn to drive this summer.", tr: { ru: "Этим летом я собираюсь научиться водить.", uz: "Bu yoz mashina haydashni o‘rganmoqchiman." } },
          { voice: "m2", text: "It's cold in here. I'll close the window.", tr: { ru: "Здесь холодно. Я закрою окно.", uz: "Bu yer sovuq. Derazani yopaman." } },
          { voice: "f", text: "Look at those clouds! It's going to rain.", tr: { ru: "Посмотри на тучи! Сейчас пойдёт дождь.", uz: "Bulutlarga qara! Yomg‘ir yog‘adi." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write about your next week (100+ words). Include: one timetable (present simple), two arrangements (present continuous), two plans (going to), two predictions (will / going to), and one decision you make now (will).",
          ru: "Напишите о своей следующей неделе (от 100 слов). Включите: одно расписание (Present Simple), две договорённости (Present Continuous), два плана (going to), два прогноза (will / going to) и одно решение, которое вы принимаете сейчас (will).",
          uz: "Keyingi haftangiz haqida yozing (100+ so‘z). Quyidagilarni kiriting: bitta jadval (Present Simple), ikkita kelishuv (Present Continuous), ikkita reja (going to), ikkita bashorat (will / going to) va hozir qabul qilgan bitta qaroringiz (will).",
        },
        tips: [
          { en: "Ask yourself for each sentence: When did I decide? Is it arranged with someone? Is it a timetable?", ru: "Для каждого предложения спросите себя: когда я это решил? Договорился ли я с кем-то? Это расписание?", uz: "Har bir gap uchun o‘zingizdan so‘rang: qachon qaror qildim? Kimdir bilan kelishganmanmi? Bu jadvalmi?" },
          { en: "After when, if and as soon as, use the present: when I get home.", ru: "После when, if и as soon as — настоящее время: when I get home.", uz: "When, if va as soon as dan keyin hozirgi zamon: when I get home." },
          { en: "Use time phrases: on Monday, at six, next weekend, on Friday evening.", ru: "Используйте выражения времени: on Monday, at six, next weekend, on Friday evening.", uz: "Vaqt iboralarini ishlating: on Monday, at six, next weekend, on Friday evening." },
        ],
        model: "Next week is going to be very busy. My English lessons start on Monday at nine, as usual. On Tuesday evening I'm meeting my friend Sara at a café in the city centre, and on Thursday I'm seeing the dentist at four o'clock. I'm going to study hard for my history test, because it is on Friday. I'm also going to clean my room at the weekend, because my mother has asked me many times! I think the test will be difficult, but I hope I'll pass. The weather forecast says it's going to be cold, so I'm not going to play football. Actually, I've just decided: I'll call Sara tonight and ask her to help me with history.",
        modelTr: {
          ru: "Следующая неделя будет очень загруженной. Мои уроки английского, как обычно, начинаются в понедельник в девять. Во вторник вечером я встречаюсь с подругой Сарой в кафе в центре города, а в четверг в четыре часа иду к стоматологу. Я собираюсь усердно готовиться к контрольной по истории, потому что она в пятницу. Ещё я собираюсь убрать комнату на выходных, потому что мама просила меня об этом много раз! Думаю, контрольная будет трудной, но надеюсь, что сдам. Прогноз погоды обещает холод, поэтому я не собираюсь играть в футбол. Вообще-то я только что решил: позвоню Саре сегодня вечером и попрошу помочь мне с историей.",
          uz: "Keyingi hafta juda band bo‘ladi. Ingliz tili darslarim odatdagidek dushanba kuni soat to‘qqizda boshlanadi. Seshanba kuni kechqurun shahar markazidagi kafeda dugonam Sara bilan uchrashaman, payshanba kuni esa soat to‘rtda tish shifokoriga boraman. Tarixdan nazorat ishiga jiddiy tayyorlanmoqchiman, chunki u juma kuni. Dam olish kunlari xonamni ham yig‘ishtirmoqchiman, chunki onam buni ko‘p marta so‘ragan! Menimcha, nazorat ishi qiyin bo‘ladi, lekin topshiraman deb umid qilaman. Ob-havo ma’lumotiga ko‘ra, havo sovuq bo‘ladi, shuning uchun futbol o‘ynamoqchi emasman. Aslida, hozirgina qaror qildim: bugun kechqurun Saraga qo‘ng‘iroq qilib, tarixdan yordam berishini so‘rayman.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-fut-compare-q1", kind: "mc", instr: CHOOSE,
        prompt: "A: I'm so thirsty. B: Wait here. I ___ you a drink.",
        options: ["'ll buy", "'m buying", "buy"], answer: 0,
        hint: { en: "B decides and offers now.", ru: "Б решает и предлагает сейчас.", uz: "B hozir qaror qilib, taklif qiladi." },
        why: { en: "An offer or decision at the moment of speaking → will: I'll buy you a drink.", ru: "Предложение или решение в момент речи → will: I'll buy you a drink.", uz: "Gapirish paytidagi taklif yoki qaror → will: I'll buy you a drink." },
      },
      {
        id: "b1-fut-compare-q2", kind: "fill",
        instr: { en: "It's a timetable. Write the verb in the present simple.", ru: "Это расписание. Напишите глагол в Present Simple.", uz: "Bu jadval. Fe’lni Present Simple shaklida yozing." },
        prompt: "Hurry up! The lesson ___ (begin) in five minutes.",
        answer: ["begins"],
        tr: { ru: "Поторопись! Урок начинается через пять минут.", uz: "Shoshil! Dars besh daqiqadan keyin boshlanadi." },
        hint: { en: "the lesson = it.", ru: "the lesson = it.", uz: "the lesson = it." },
        why: { en: "Lessons follow a timetable → present simple with -s: it begins.", ru: "Уроки идут по расписанию → Present Simple с -s: it begins.", uz: "Darslar jadval bo‘yicha → -s bilan Present Simple: it begins." },
      },
      {
        id: "b1-fut-compare-q3", kind: "fix", instr: FIX,
        sentence: "I'm going to visiting my grandparents in Fergana next month.", at: 3, answer: ["visit"],
        hint: { en: "going to + which form of the verb?", ru: "going to + какая форма глагола?", uz: "going to + fe’lning qaysi shakli?" },
        why: { en: "After going to we use the base verb: I'm going to visit my grandparents.", ru: "После going to ставится начальная форма глагола: I'm going to visit my grandparents.", uz: "Going to dan keyin fe’lning asosiy shakli keladi: I'm going to visit my grandparents." },
      },
      {
        id: "b1-fut-compare-q4", kind: "order", instr: ORDER_Q,
        words: ["What", "are", "you", "going", "to", "do", "after", "school?"],
        tr: { ru: "Что ты собираешься делать после школы?", uz: "Maktabdan keyin nima qilmoqchisan?" },
        hint: { en: "What + are + you + going to + verb …?", ru: "What + are + you + going to + глагол …?", uz: "What + are + you + going to + fe’l …?" },
        why: { en: "A question about plans: What are you going to do after school?", ru: "Вопрос о планах: What are you going to do after school?", uz: "Rejalar haqidagi savol: What are you going to do after school?" },
      },
      {
        id: "b1-fut-compare-q5", kind: "listen", instr: LISTEN,
        say: "I've decided. I'm going to save money and buy a bike in the spring.",
        prompt: "What is this?",
        options: ["a plan made before now", "a timetable", "a decision made on the spot"], answer: 0,
        hint: { en: "Listen for I've decided and going to.", ru: "Обратите внимание на I've decided и going to.", uz: "I've decided va going to ga e’tibor bering." },
        why: { en: "The speaker has already decided, so going to shows an intention: I'm going to save money.", ru: "Говорящий уже решил, поэтому going to выражает намерение: I'm going to save money.", uz: "So‘zlovchi allaqachon qaror qilgan, shuning uchun going to niyatni bildiradi: I'm going to save money." },
      },
    ],
  },
  {
    id: "b1-fut-cont", level: "b1", unit: "b1-u4", title: "Future Continuous (intro)",
    mins: 20, skills: ["grammar", "listening", "speaking"],
    goal: {
      en: "You will be able to describe actions that will be in progress at a certain time in the future (This time tomorrow I'll be flying) and ask polite questions about people's plans (Will you be using the car?).",
      ru: "Вы научитесь описывать действия, которые будут происходить в определённый момент в будущем (This time tomorrow I'll be flying), и вежливо спрашивать о чужих планах (Will you be using the car?).",
      uz: "Siz kelajakdagi ma’lum bir paytda davom etayotgan bo‘ladigan harakatlarni tasvirlashni (This time tomorrow I'll be flying) va odamlarning rejalari haqida xushmuomalalik bilan so‘rashni (Will you be using the car?) o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "will be + -ing: in the middle of an action", ru: "will be + -ing: в процессе действия", uz: "will be + -ing: harakat jarayonida" },
        body: {
          en: "The Future Continuous describes an action that will be in progress at a particular moment in the future. The action starts before that moment and continues after it. Think of it as the future partner of the Past Continuous: At eight yesterday I was watching the match. At eight tomorrow I'll be watching the match. Compare with will + verb, which shows a complete action: I'll have dinner at seven (dinner starts at seven). I'll be having dinner at seven (at seven I'm in the middle of dinner, so don't call!).",
          ru: "Future Continuous описывает действие, которое будет в процессе в определённый момент в будущем. Действие начинается до этого момента и продолжается после него. Это «будущий партнёр» Past Continuous: At eight yesterday I was watching the match. At eight tomorrow I'll be watching the match. Сравните с will + глагол, который показывает действие целиком: I'll have dinner at seven (ужин начнётся в семь). I'll be having dinner at seven (в семь я буду в процессе ужина, так что не звони!).",
          uz: "Future Continuous kelajakdagi ma’lum bir paytda davom etayotgan bo‘ladigan harakatni bildiradi. Harakat o‘sha paytdan oldin boshlanadi va undan keyin ham davom etadi. Uni Past Continuous ning kelajakdagi «hamkori» deb tasavvur qiling: At eight yesterday I was watching the match. At eight tomorrow I'll be watching the match. Uni butun harakatni ko‘rsatuvchi will + fe’l bilan solishtiring: I'll have dinner at seven (kechki ovqat soat yettida boshlanadi). I'll be having dinner at seven (soat yettida ovqatlanayotgan bo‘laman, qo‘ng‘iroq qilma!).",
        },
        rules: [
          {
            en: "Positive: subject + will ('ll) + be + verb-ing: This time tomorrow I'll be flying to London.",
            ru: "Утверждение: подлежащее + will ('ll) + be + глагол с -ing: This time tomorrow I'll be flying to London.",
            uz: "Bo‘lishli gap: ega + will ('ll) + be + -ing li fe’l: This time tomorrow I'll be flying to London.",
          },
          {
            en: "Negative: won't (will not) + be + -ing: I won't be working on Saturday.",
            ru: "Отрицание: won't (will not) + be + -ing: I won't be working on Saturday.",
            uz: "Inkor gap: won't (will not) + be + -ing: I won't be working on Saturday.",
          },
          {
            en: "Question: Will + subject + be + -ing …? What will you be doing at ten?",
            ru: "Вопрос: Will + подлежащее + be + -ing …? What will you be doing at ten?",
            uz: "So‘roq gap: Will + ega + be + -ing …? What will you be doing at ten?",
          },
          {
            en: "Typical time phrases: this time tomorrow / next week, at six o'clock tonight, all day tomorrow, in ten years' time.",
            ru: "Типичные выражения времени: this time tomorrow / next week, at six o'clock tonight, all day tomorrow, in ten years' time.",
            uz: "Odatiy vaqt iboralari: this time tomorrow / next week, at six o'clock tonight, all day tomorrow, in ten years' time.",
          },
        ],
        pattern: "will ('ll) + be + verb-ing",
      },
      {
        t: "explain",
        head: { en: "Polite questions, and when NOT to use it", ru: "Вежливые вопросы и когда это НЕ используется", uz: "Xushmuomala savollar va qachon ishlatilMAYDI" },
        body: {
          en: "Will you be + -ing …? is a very polite way to ask about someone's plans, especially before you ask for a favour. It sounds softer than a direct request, because you only ask about their plans: Will you be using the car tonight? (= If not, can I take it?) Will you be going past the shop? (= Could you buy me some bread?). Do NOT use the Future Continuous with state verbs such as be, know, like, want, need and have (= own): This time tomorrow I'll be in Samarkand, not I'll be being. And do not use it after when, if or as soon as: use the present there.",
          ru: "Will you be + -ing …? — очень вежливый способ спросить о чьих-то планах, особенно перед тем как попросить об одолжении. Это звучит мягче прямой просьбы, потому что вы спрашиваете только о планах: Will you be using the car tonight? (= Если нет, можно я возьму?) Will you be going past the shop? (= Не купишь мне хлеба?). НЕ используйте Future Continuous с глаголами состояния: be, know, like, want, need, have (= иметь): This time tomorrow I'll be in Samarkand, а не I'll be being. И не используйте его после when, if или as soon as: там нужно настоящее время.",
          uz: "Will you be + -ing …? — birovning rejalari haqida, ayniqsa iltimos qilishdan oldin, juda xushmuomalalik bilan so‘rash usuli. Bu to‘g‘ridan-to‘g‘ri iltimosdan yumshoqroq eshitiladi, chunki siz faqat rejalar haqida so‘raysiz: Will you be using the car tonight? (= Agar yo‘q bo‘lsa, olsam maylimi?) Will you be going past the shop? (= Menga non olib kelolmaysizmi?). Future Continuous holat fe’llari bilan ishlatilMAYDI: be, know, like, want, need, have (= ega bo‘lmoq): This time tomorrow I'll be in Samarkand, I'll be being emas. Uni when, if yoki as soon as dan keyin ham ishlatmang: u yerda hozirgi zamon kerak.",
        },
        rules: [
          {
            en: "Polite: Will you be using the computer this evening? is softer than Are you going to use…? or Can I have…?",
            ru: "Вежливо: Will you be using the computer this evening? звучит мягче, чем Are you going to use…? или Can I have…?",
            uz: "Xushmuomala: Will you be using the computer this evening? — Are you going to use…? yoki Can I have…? dan yumshoqroq.",
          },
          {
            en: "State verbs → will + verb: At nine I'll know my results (NOT I'll be knowing).",
            ru: "Глаголы состояния → will + глагол: At nine I'll know my results (НЕ I'll be knowing).",
            uz: "Holat fe’llari → will + fe’l: At nine I'll know my results (I'll be knowing — XATO).",
          },
          {
            en: "Short, complete actions → will: I'll phone you at eight. Actions in progress → will be + -ing: At eight I'll be driving.",
            ru: "Короткие, законченные действия → will: I'll phone you at eight. Действия в процессе → will be + -ing: At eight I'll be driving.",
            uz: "Qisqa, tugallangan harakatlar → will: I'll phone you at eight. Davom etayotgan harakatlar → will be + -ing: At eight I'll be driving.",
          },
        ],
        pattern: "Will you be + verb-ing …? (polite)",
      },
      {
        t: "examples",
        items: [
          { en: "This time tomorrow I'll be flying to London.", tr: { ru: "Завтра в это время я буду лететь в Лондон.", uz: "Ertaga shu paytda Londonga uchayotgan bo‘laman." }, hl: "I'll be flying" },
          {
            en: "Don't call me at eight — I'll be having dinner with my family.", tr: { ru: "Не звони мне в восемь — я буду ужинать с семьёй.", uz: "Soat sakkizda qo‘ng‘iroq qilma — oilam bilan kechki ovqat qilayotgan bo‘laman." }, hl: "I'll be having dinner",
            note: { en: "At eight the dinner is already in progress.", ru: "В восемь ужин уже будет идти.", uz: "Soat sakkizda kechki ovqat allaqachon davom etayotgan bo‘ladi." },
          },
          { en: "At midnight on Saturday we'll be dancing at my sister's wedding.", tr: { ru: "В субботу в полночь мы будем танцевать на свадьбе моей сестры.", uz: "Shanba kuni yarim tunda opamning to‘yida raqs tushayotgan bo‘lamiz." }, hl: "we'll be dancing" },
          { en: "Next summer Olga will be working in a hotel in Antalya.", tr: { ru: "Следующим летом Ольга будет работать в отеле в Анталье.", uz: "Kelasi yozda Olga Antalyadagi mehmonxonada ishlayotgan bo‘ladi." }, hl: "will be working" },
          {
            en: "Will you be using your laptop this evening? I need to print something.", tr: { ru: "Ты будешь пользоваться ноутбуком сегодня вечером? Мне нужно кое-что распечатать.", uz: "Bugun kechqurun noutbukingdan foydalanasanmi? Bir narsani chop etishim kerak." }, hl: "Will you be using",
            note: { en: "A polite question before asking a favour.", ru: "Вежливый вопрос перед просьбой.", uz: "Iltimos qilishdan oldingi xushmuomala savol." },
          },
          { en: "Will you be going past the post office? Could you post this letter for me?", tr: { ru: "Ты будешь проходить мимо почты? Не отправишь за меня это письмо?", uz: "Pochta yonidan o‘tasanmi? Shu xatni men uchun jo‘natib yubora olasanmi?" }, hl: "Will you be going past" },
          { en: "I won't be watching the match tonight. I'll be studying for my exam.", tr: { ru: "Сегодня вечером я не буду смотреть матч. Я буду готовиться к экзамену.", uz: "Bugun kechqurun o‘yinni ko‘rmayman. Imtihonga tayyorlanayotgan bo‘laman." }, hl: "won't be watching" },
          {
            en: "When you arrive, I'll be waiting for you at the station.", tr: { ru: "Когда ты приедешь, я буду ждать тебя на вокзале.", uz: "Sen yetib kelganingda, men seni vokzalda kutib turgan bo‘laman." }, hl: "I'll be waiting",
            note: { en: "when + present (you arrive), then the Future Continuous in the main part.", ru: "when + настоящее время (you arrive), а в главной части — Future Continuous.", uz: "when + hozirgi zamon (you arrive), bosh qismda esa Future Continuous." },
          },
          { en: "In ten years' time, robots will be doing most of the housework.", tr: { ru: "Через десять лет роботы будут выполнять большую часть работы по дому.", uz: "O‘n yildan keyin uy ishlarining ko‘p qismini robotlar bajarayotgan bo‘ladi." }, hl: "will be doing" },
          { en: "At three o'clock I'll be sitting my maths exam, so wish me luck!", tr: { ru: "В три часа я буду сдавать экзамен по математике, так что пожелай мне удачи!", uz: "Soat uchda matematikadan imtihon topshirayotgan bo‘laman, menga omad tila!" }, hl: "I'll be sitting" },
          {
            en: "I'll be in Samarkand all weekend.", tr: { ru: "Все выходные я буду в Самарканде.", uz: "Dam olish kunlari davomida Samarqandda bo‘laman." }, hl: "I'll be in",
            note: { en: "be is a state verb: I'll be in…, not I'll be being in…", ru: "be — глагол состояния: I'll be in…, а не I'll be being in…", uz: "be — holat fe’li: I'll be in…, I'll be being in… emas." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "take off", ipa: "/teɪk ˈɒf/", pos: "phrasal verb",
            def: { en: "(of a plane) to leave the ground and start flying", ru: "(о самолёте) оторваться от земли и начать полёт", uz: "(samolyot haqida) yerdan ko‘tarilib, ucha boshlamoq" },
            tr: { ru: "взлетать", uz: "havoga ko‘tarilmoq" },
            ex: "Our plane takes off at ten, so at eleven we'll be flying over the Caspian Sea.",
            exTr: { ru: "Наш самолёт взлетает в десять, так что в одиннадцать мы будем пролетать над Каспийским морем.", uz: "Samolyotimiz soat o‘nda havoga ko‘tariladi, shuning uchun soat o‘n birda Kaspiy dengizi ustidan uchayotgan bo‘lamiz." },
          },
          {
            w: "land", ipa: "/lænd/", pos: "verb",
            def: { en: "(of a plane) to come down to the ground", ru: "(о самолёте) спуститься на землю", uz: "(samolyot haqida) yerga qo‘nmoq" },
            tr: { ru: "приземляться", uz: "qo‘nmoq" },
            ex: "When we land, my uncle will be waiting for us.",
            exTr: { ru: "Когда мы приземлимся, нас будет ждать дядя.", uz: "Biz qo‘nganimizda, amakim bizni kutib turgan bo‘ladi." },
          },
          {
            w: "shift", ipa: "/ʃɪft/", pos: "noun",
            def: { en: "a period of work time, for example in a hospital or factory", ru: "рабочая смена, например в больнице или на заводе", uz: "ish vaqti davri, masalan, kasalxona yoki zavodda" },
            tr: { ru: "смена", uz: "smena" },
            ex: "My mum is a nurse. Tonight she'll be working the night shift.",
            exTr: { ru: "Моя мама медсестра. Сегодня она будет работать в ночную смену.", uz: "Onam hamshira. Bugun u tungi smenada ishlayotgan bo‘ladi." },
          },
          {
            w: "sit an exam", ipa: "/sɪt ən ɪɡˈzæm/", pos: "phrase",
            def: { en: "to take an exam (British English)", ru: "сдавать экзамен (британский английский)", uz: "imtihon topshirmoq (Britaniya ingliz tili)" },
            tr: { ru: "сдавать экзамен", uz: "imtihon topshirmoq" },
            ex: "At this time on Monday I'll be sitting my chemistry exam.",
            exTr: { ru: "В понедельник в это время я буду сдавать экзамен по химии.", uz: "Dushanba kuni shu vaqtda kimyodan imtihon topshirayotgan bo‘laman." },
          },
          {
            w: "borrow", ipa: "/ˈbɒr.əʊ/", pos: "verb",
            def: { en: "to take something from someone and give it back later", ru: "взять что-то у кого-то на время", uz: "birovdan biror narsani vaqtincha olmoq" },
            tr: { ru: "брать взаймы", uz: "qarzga olmoq" },
            ex: "Will you be using your bike tomorrow? Can I borrow it?",
            exTr: { ru: "Ты будешь завтра ездить на велосипеде? Можно я его возьму?", uz: "Ertaga velosipedingdan foydalanasanmi? Olib tursam maylimi?" },
          },
          {
            w: "go past", ipa: "/ɡəʊ ˈpɑːst/", pos: "phrasal verb",
            def: { en: "to walk or drive by a place without stopping", ru: "пройти или проехать мимо какого-то места", uz: "biror joy yonidan o‘tib ketmoq" },
            tr: { ru: "проходить мимо", uz: "yonidan o‘tmoq" },
            ex: "Will you be going past the bakery on your way home?",
            exTr: { ru: "Ты будешь проходить мимо пекарни по дороге домой?", uz: "Uyga ketayotib novvoyxona yonidan o‘tasanmi?" },
          },
          {
            w: "in progress", ipa: "/ɪn ˈprəʊ.ɡres/", pos: "phrase",
            def: { en: "happening now, not finished", ru: "происходящий, ещё не законченный", uz: "hozir bo‘layotgan, hali tugamagan" },
            tr: { ru: "в процессе", uz: "jarayonda" },
            ex: "At nine the meeting will still be in progress.",
            exTr: { ru: "В девять собрание ещё будет идти.", uz: "Soat to‘qqizda yig‘ilish hali davom etayotgan bo‘ladi." },
          },
          {
            w: "wedding", ipa: "/ˈwed.ɪŋ/", pos: "noun",
            def: { en: "a ceremony when two people get married, and the party after it", ru: "церемония бракосочетания и праздник после неё", uz: "nikoh marosimi va undan keyingi bazm" },
            tr: { ru: "свадьба", uz: "to‘y" },
            ex: "This time next Saturday we'll be celebrating my brother's wedding.",
            exTr: { ru: "В следующую субботу в это время мы будем праздновать свадьбу моего брата.", uz: "Kelasi shanba shu paytda akamning to‘yini nishonlayotgan bo‘lamiz." },
          },
          {
            w: "conference", ipa: "/ˈkɒn.fər.əns/", pos: "noun",
            def: { en: "a large formal meeting where people talk about a subject", ru: "большая официальная встреча, где обсуждают какую-то тему", uz: "biror mavzu muhokama qilinadigan katta rasmiy yig‘ilish" },
            tr: { ru: "конференция", uz: "konferensiya" },
            ex: "Dad won't be at home next week. He'll be attending a conference in Moscow.",
            exTr: { ru: "Папы не будет дома на следующей неделе. Он будет на конференции в Москве.", uz: "Keyingi hafta dadam uyda bo‘lmaydi. U Moskvada konferensiyada qatnashayotgan bo‘ladi." },
          },
          {
            w: "celebrate", ipa: "/ˈsel.ə.breɪt/", pos: "verb",
            def: { en: "to do something enjoyable for a special day or event", ru: "отмечать особый день или событие", uz: "maxsus kun yoki voqeani nishonlamoq" },
            tr: { ru: "праздновать", uz: "nishonlamoq" },
            ex: "On the first of January we'll be celebrating at Grandma's house.",
            exTr: { ru: "Первого января мы будем праздновать у бабушки.", uz: "Birinchi yanvarda buvimning uyida bayram qilayotgan bo‘lamiz." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Timur", voice: "m", text: "Dad, will you be using the car tomorrow evening?", tr: { ru: "Пап, ты будешь пользоваться машиной завтра вечером?", uz: "Dada, ertaga kechqurun mashinadan foydalanasizmi?" } },
          { who: "Dad", voice: "m2", text: "Why do you ask?", tr: { ru: "А почему ты спрашиваешь?", uz: "Nega so‘rayapsan?" } },
          { who: "Timur", voice: "m", text: "Anna's train gets in at seven, and I promised to meet her.", tr: { ru: "Поезд Анны прибывает в семь, и я обещал её встретить.", uz: "Annaning poyezdi soat yettida keladi, men uni kutib olishga va’da berganman." } },
          { who: "Dad", voice: "m2", text: "Well, at seven I'll be driving your grandmother home from the clinic.", tr: { ru: "Ну, в семь я буду везти бабушку домой из поликлиники.", uz: "Soat yettida buvingni poliklinikadan uyga olib kelayotgan bo‘laman." } },
          { who: "Timur", voice: "m", text: "Oh no. Anna will be standing on the platform with two heavy suitcases.", tr: { ru: "Ох. Анна будет стоять на перроне с двумя тяжёлыми чемоданами.", uz: "Voy. Anna ikkita og‘ir chamadon bilan perronda turgan bo‘ladi." } },
          { who: "Mum", voice: "f", text: "Don't worry. I won't be going anywhere tomorrow. I'll be working from home all day. Take my car.", tr: { ru: "Не волнуйся. Завтра я никуда не поеду. Я весь день буду работать из дома. Бери мою машину.", uz: "Xavotir olma. Ertaga hech qayerga bormayman. Kun bo‘yi uydan ishlayotgan bo‘laman. Mening mashinamni ol." } },
          { who: "Timur", voice: "m", text: "Thanks, Mum! I'll fill it up with petrol on the way back.", tr: { ru: "Спасибо, мам! На обратном пути заправлю её.", uz: "Rahmat, oyi! Qaytishda benzin quyib qo‘yaman." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "This time tomorrow I will lie on the beach.", right: "This time tomorrow I'll be lying on the beach.",
            why: { en: "Russian «буду лежать» and Uzbek «yotgan bo‘laman» describe a process. In English a process at a future moment needs will be + -ing.", ru: "«Буду лежать» описывает процесс. В английском процесс в момент будущего требует will be + -ing.", uz: "«Yotgan bo‘laman» jarayonni bildiradi. Ingliz tilida kelajakdagi paytdagi jarayon uchun will be + -ing kerak." },
          },
          {
            wrong: "Will you be use the car tonight?", right: "Will you be using the car tonight?",
            why: { en: "After be the verb needs -ing.", ru: "После be глагол должен иметь окончание -ing.", uz: "Be dan keyin fe’lga -ing qo‘shiladi." },
          },
          {
            wrong: "At nine I'll be knowing my exam results.", right: "At nine I'll know my exam results.",
            why: { en: "know is a state verb, so no -ing form.", ru: "know — глагол состояния, у него нет формы с -ing в этом значении.", uz: "know — holat fe’li, shuning uchun -ing shakli ishlatilmaydi." },
          },
          {
            wrong: "Tomorrow at six I will being at work.", right: "Tomorrow at six I'll be at work.",
            why: { en: "Be is a state verb: just will be + place.", ru: "Be — глагол состояния: просто will be + место.", uz: "Be — holat fe’li: shunchaki will be + joy." },
          },
          {
            wrong: "I'll be waiting for you when you'll arrive.", right: "I'll be waiting for you when you arrive.",
            why: { en: "After when, use the present simple, even about the future.", ru: "После when нужен Present Simple, даже когда речь о будущем.", uz: "When dan keyin, kelajak haqida bo‘lsa ham, Present Simple ishlatiladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-fut-cont-e1", kind: "mc", instr: CHOOSE,
          prompt: "This time next week I ___ on a beach in Turkey.",
          options: ["will be lying", "will lying", "am lie"], answer: 0,
          hint: { en: "will + be + -ing.", ru: "will + be + -ing.", uz: "will + be + -ing." },
          why: { en: "An action in progress at a future moment: I will be lying on a beach.", ru: "Действие в процессе в будущий момент: I will be lying on a beach.", uz: "Kelajakdagi paytda davom etayotgan harakat: I will be lying on a beach." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-cont-e2", kind: "fill",
          instr: { en: "Write the verb in the Future Continuous.", ru: "Напишите глагол в Future Continuous.", uz: "Fe’lni Future Continuous shaklida yozing." },
          prompt: "At nine o'clock tomorrow evening we ___ (watch) the final on TV.",
          answer: ["will be watching", "'ll be watching"],
          tr: { ru: "Завтра в девять вечера мы будем смотреть финал по телевизору.", uz: "Ertaga kechqurun soat to‘qqizda finalni televizorda tomosha qilayotgan bo‘lamiz." },
          hint: { en: "will + be + watch + -ing.", ru: "will + be + watch + -ing.", uz: "will + be + watch + -ing." },
          why: { en: "At nine the match will be in progress: we will be watching.", ru: "В девять матч будет идти: we will be watching.", uz: "Soat to‘qqizda o‘yin davom etayotgan bo‘ladi: we will be watching." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-cont-e3", kind: "fill",
          instr: { en: "Write the verb in the Future Continuous.", ru: "Напишите глагол в Future Continuous.", uz: "Fe’lni Future Continuous shaklida yozing." },
          prompt: "Don't phone me at seven. I ___ (drive) home then.",
          answer: ["will be driving", "'ll be driving"],
          tr: { ru: "Не звони мне в семь. Я буду в это время ехать домой.", uz: "Soat yettida qo‘ng‘iroq qilma. O‘sha paytda uyga mashina haydab ketayotgan bo‘laman." },
          hint: { en: "drive → driving (drop the e).", ru: "drive → driving (e выпадает).", uz: "drive → driving (e tushib qoladi)." },
          why: { en: "In the middle of an action at seven: I'll be driving. Note the spelling: drive → driving.", ru: "В процессе действия в семь: I'll be driving. Обратите внимание на написание: drive → driving.", uz: "Soat yettida harakat jarayonida: I'll be driving. Imloga e’tibor bering: drive → driving." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-cont-e4", kind: "fill",
          instr: { en: "Write the negative Future Continuous.", ru: "Напишите отрицательную форму Future Continuous.", uz: "Future Continuous ning inkor shaklini yozing." },
          prompt: "I ___ (not / work) on Saturday, so we can meet.",
          answer: ["won't be working", "will not be working"],
          tr: { ru: "В субботу я не буду работать, так что мы можем встретиться.", uz: "Shanba kuni ishlamayman, shuning uchun uchrashishimiz mumkin." },
          hint: { en: "won't + be + -ing.", ru: "won't + be + -ing.", uz: "won't + be + -ing." },
          why: { en: "Negative: won't (will not) + be + working.", ru: "Отрицание: won't (will not) + be + working.", uz: "Inkor: won't (will not) + be + working." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-cont-e5", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Напишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
          prompt: "___ you be using the printer after lunch?",
          answer: ["Will"],
          tr: { ru: "Ты будешь пользоваться принтером после обеда?", uz: "Tushlikdan keyin printerdan foydalanasanmi?" },
          hint: { en: "The question starts with the helping verb.", ru: "Вопрос начинается со вспомогательного глагола.", uz: "Savol yordamchi fe’l bilan boshlanadi." },
          why: { en: "Question: Will + subject + be + -ing: Will you be using the printer?", ru: "Вопрос: Will + подлежащее + be + -ing: Will you be using the printer?", uz: "So‘roq: Will + ega + be + -ing: Will you be using the printer?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-cont-e6", kind: "order", instr: ORDER_Q,
          words: ["Will", "you", "be", "using", "the", "car", "tonight?"],
          tr: { ru: "Ты будешь пользоваться машиной сегодня вечером?", uz: "Bugun kechqurun mashinadan foydalanasanmi?" },
          hint: { en: "Will + you + be + -ing …?", ru: "Will + you + be + -ing …?", uz: "Will + you + be + -ing …?" },
          why: { en: "A polite question about plans: Will you be using the car tonight?", ru: "Вежливый вопрос о планах: Will you be using the car tonight?", uz: "Rejalar haqida xushmuomala savol: Will you be using the car tonight?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-cont-e7", kind: "order", instr: ORDER_Q,
          words: ["What", "will", "you", "be", "doing", "this", "time", "tomorrow?"],
          tr: { ru: "Что ты будешь делать завтра в это время?", uz: "Ertaga shu paytda nima qilayotgan bo‘lasan?" },
          hint: { en: "What + will + you + be + -ing …?", ru: "What + will + you + be + -ing …?", uz: "What + will + you + be + -ing …?" },
          why: { en: "Wh-question in the Future Continuous: What will you be doing this time tomorrow?", ru: "Специальный вопрос в Future Continuous: What will you be doing this time tomorrow?", uz: "Future Continuous dagi maxsus savol: What will you be doing this time tomorrow?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-cont-e8", kind: "mc",
          instr: { en: "Read and choose.", ru: "Прочитайте и выберите.", uz: "O‘qing va tanlang." },
          prompt: "Which sentence means that at eight o'clock the speaker will be in the middle of dinner?",
          options: ["I'll be having dinner at eight.", "I'll have dinner at eight.", "I had dinner at eight."], answer: 0,
          wrong: {
            1: { en: "This means dinner starts at eight.", ru: "Это значит, что ужин начнётся в восемь.", uz: "Bu kechki ovqat soat sakkizda boshlanishini bildiradi." },
          },
          hint: { en: "Which form shows an action in progress?", ru: "Какая форма показывает действие в процессе?", uz: "Qaysi shakl davom etayotgan harakatni ko‘rsatadi?" },
          why: { en: "will be + -ing = in progress at that time. will + verb = the action happens (starts) at that time.", ru: "will be + -ing — в процессе в этот момент. will + глагол — действие происходит (начинается) в этот момент.", uz: "will be + -ing — o‘sha paytda jarayonda. will + fe’l — harakat o‘sha paytda sodir bo‘ladi (boshlanadi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-cont-e9", kind: "match",
          instr: { en: "Match each sentence with its use.", ru: "Соедините каждое предложение с его функцией.", uz: "Har bir gapni uning vazifasi bilan moslang." },
          pairs: [
            { en: "Will you be using the car tonight?", m: { en: "a polite question about plans", ru: "вежливый вопрос о планах", uz: "rejalar haqida xushmuomala savol" } },
            { en: "This time tomorrow I'll be flying.", m: { en: "an action in progress at a future moment", ru: "действие в процессе в будущий момент", uz: "kelajakdagi paytda davom etayotgan harakat" } },
            { en: "I'll call you tomorrow, I promise.", m: { en: "a promise", ru: "обещание", uz: "va’da" } },
            { en: "I'm going to buy a new phone.", m: { en: "a plan", ru: "план", uz: "reja" } },
            { en: "I'll be in Bukhara all week.", m: { en: "a state (no -ing)", ru: "состояние (без -ing)", uz: "holat (-ing siz)" } },
          ],
          hint: { en: "Look for will be + -ing, will + verb and going to.", ru: "Ищите will be + -ing, will + глагол и going to.", uz: "will be + -ing, will + fe’l va going to ni qidiring." },
          why: { en: "will be + -ing: action in progress or polite question; will: promise; going to: plan; will be + place: state.", ru: "will be + -ing — действие в процессе или вежливый вопрос; will — обещание; going to — план; will be + место — состояние.", uz: "will be + -ing — jarayondagi harakat yoki xushmuomala savol; will — va’da; going to — reja; will be + joy — holat." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-cont-e10", kind: "fix", instr: FIX,
          sentence: "This time next year I will be study at university.", at: 7, answer: ["studying"],
          hint: { en: "will be + which form?", ru: "will be + какая форма?", uz: "will be + qaysi shakl?" },
          why: { en: "After will be we need -ing: I will be studying at university.", ru: "После will be нужен глагол с -ing: I will be studying at university.", uz: "Will be dan keyin -ing li fe’l kerak: I will be studying at university." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-cont-e11", kind: "fix", instr: FIX,
          sentence: "Will you been using the car tonight?", at: 2, answer: ["be"],
          hint: { en: "After will, always the base form.", ru: "После will всегда начальная форма.", uz: "Will dan keyin doim asosiy shakl." },
          why: { en: "Will + subject + be + -ing: Will you be using the car tonight?", ru: "Will + подлежащее + be + -ing: Will you be using the car tonight?", uz: "Will + ega + be + -ing: Will you be using the car tonight?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-cont-e12", kind: "fix", instr: FIX,
          sentence: "Tomorrow at six I'll being at work.", at: 4, answer: ["be"],
          hint: { en: "be is a state verb: no -ing here.", ru: "be — глагол состояния: здесь -ing не нужен.", uz: "be — holat fe’li: bu yerda -ing kerak emas." },
          why: { en: "With a place, use will be + place: I'll be at work. State verbs like be, know and want don't take the -ing form here.", ru: "С местом используется will be + место: I'll be at work. Глаголы состояния (be, know, want) здесь не употребляются с -ing.", uz: "Joy bilan will be + joy ishlatiladi: I'll be at work. Holat fe’llari (be, know, want) bu yerda -ing bilan ishlatilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-cont-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["This time tomorrow I'll be sitting my exam.", "At six I'll be at the gym.", "At six I'll be being at the gym.", "Tomorrow at noon she will be fly to Moscow."], answer: [0, 1],
          hint: { en: "Check the -ing form and state verbs.", ru: "Проверьте форму с -ing и глаголы состояния.", uz: "-ing shaklini va holat fe’llarini tekshiring." },
          why: { en: "1 and 2 are correct. 3: be is a state verb, so no being. 4 needs flying.", ru: "Верны 1 и 2. В 3: be — глагол состояния, being не нужно. В 4 нужно flying.", uz: "1 va 2 to‘g‘ri. 3: be — holat fe’li, being kerak emas. 4 da flying kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-cont-e14", kind: "mc",
          instr: { en: "Choose the most polite question.", ru: "Выберите самый вежливый вопрос.", uz: "Eng xushmuomala savolni tanlang." },
          prompt: "You want to borrow your sister's laptop this evening.",
          options: ["Will you be using your laptop this evening?", "Give me your laptop this evening.", "You use your laptop this evening?"], answer: 0,
          hint: { en: "Ask about her plans first.", ru: "Сначала спросите о её планах.", uz: "Avval uning rejalari haqida so‘rang." },
          why: { en: "Will you be + -ing …? asks politely about plans before a request.", ru: "Will you be + -ing …? вежливо уточняет планы перед просьбой.", uz: "Will you be + -ing …? iltimosdan oldin rejalar haqida xushmuomalalik bilan so‘raydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-cont-e15", kind: "listen", instr: LISTEN,
          say: "Sorry, I can't talk tomorrow afternoon. I'll be travelling to Bukhara with my parents.",
          prompt: "What will the speaker be doing tomorrow afternoon?",
          options: ["travelling", "studying", "working"], answer: 0,
          hint: { en: "Listen for I'll be + -ing.", ru: "Слушайте I'll be + -ing.", uz: "I'll be + -ing ga quloq soling." },
          why: { en: "I'll be travelling to Bukhara: the journey will be in progress tomorrow afternoon.", ru: "I'll be travelling to Bukhara: завтра днём поездка будет в процессе.", uz: "I'll be travelling to Bukhara: ertaga tushdan keyin safar davom etayotgan bo‘ladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-cont-e16", kind: "listen", instr: LISTEN,
          say: "Will you be going to the supermarket later? We need eggs and bread.",
          prompt: "Why does the speaker ask this question?",
          options: ["To ask for a favour politely.", "To invite the listener to dinner.", "To complain about the supermarket."], answer: 0,
          hint: { en: "What does the speaker need?", ru: "Что нужно говорящему?", uz: "So‘zlovchiga nima kerak?" },
          why: { en: "Will you be going…? asks about plans, and then the speaker mentions what she needs: a polite request.", ru: "Will you be going…? — вопрос о планах, затем говорящая называет, что ей нужно: это вежливая просьба.", uz: "Will you be going…? — rejalar haqida savol, keyin so‘zlovchi nima kerakligini aytadi: bu xushmuomala iltimos." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-cont-e17", kind: "dict", instr: DICT,
          say: "This time next week I'll be lying on the beach.",
          answer: ["This time next week I'll be lying on the beach.", "This time next week I will be lying on the beach.", "This time next week, I'll be lying on the beach.", "This time next week, I will be lying on the beach."],
          hint: { en: "lie → lying.", ru: "lie → lying.", uz: "lie → lying." },
          why: { en: "Future Continuous with a time phrase: This time next week I'll be lying on the beach. Spelling: lie → lying.", ru: "Future Continuous с выражением времени: This time next week I'll be lying on the beach. Написание: lie → lying.", uz: "Vaqt iborasi bilan Future Continuous: This time next week I'll be lying on the beach. Imlo: lie → lying." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. In fast speech I'll be sounds like /aɪl bi/ and will you be like /wɪl jə bi/. Stress the -ing verb.",
          ru: "Послушайте и повторите. В быстрой речи I'll be звучит как /aɪl bi/, а will you be — как /wɪl jə bi/. Ударение — на глаголе с -ing.",
          uz: "Tinglang va takrorlang. Tez nutqda I'll be /aɪl bi/, will you be esa /wɪl jə bi/ kabi eshitiladi. Urg‘u -ing li fe’lga tushadi.",
        },
        lines: [
          { voice: "f", text: "This time tomorrow I'll be flying to London.", tr: { ru: "Завтра в это время я буду лететь в Лондон.", uz: "Ertaga shu paytda Londonga uchayotgan bo‘laman." } },
          { voice: "m", text: "Don't call me at eight. I'll be having dinner.", tr: { ru: "Не звони мне в восемь. Я буду ужинать.", uz: "Soat sakkizda qo‘ng‘iroq qilma. Kechki ovqat qilayotgan bo‘laman." } },
          { voice: "f2", text: "Will you be using the car tonight?", tr: { ru: "Ты будешь пользоваться машиной сегодня вечером?", uz: "Bugun kechqurun mashinadan foydalanasanmi?" } },
          { voice: "m2", text: "I won't be working on Saturday.", tr: { ru: "В субботу я не буду работать.", uz: "Shanba kuni ishlamayman." } },
          { voice: "f", text: "When you arrive, I'll be waiting at the station.", tr: { ru: "Когда ты приедешь, я буду ждать на вокзале.", uz: "Sen yetib kelganingda, men vokzalda kutib turgan bo‘laman." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Choose one day next week. Write what you will be doing at different times (for example 7 am, 10 am, 1 pm, 4 pm, 8 pm and 11 pm). Then write two polite questions to family members with Will you be …-ing? (100+ words)",
          ru: "Выберите один день следующей недели. Напишите, что вы будете делать в разное время (например, в 7:00, 10:00, 13:00, 16:00, 20:00 и 23:00). Затем напишите два вежливых вопроса членам семьи с Will you be …-ing? (от 100 слов)",
          uz: "Keyingi haftaning bir kunini tanlang. Turli vaqtlarda (masalan, 7:00, 10:00, 13:00, 16:00, 20:00 va 23:00 da) nima qilayotgan bo‘lishingizni yozing. Keyin oila a’zolaringizga Will you be …-ing? bilan ikkita xushmuomala savol yozing. (100+ so‘z)",
        },
        tips: [
          { en: "Use will be + -ing for actions in progress, but will be + place for where you will be.", ru: "Используйте will be + -ing для действий в процессе, но will be + место — для того, где вы будете.", uz: "Davom etayotgan harakatlar uchun will be + -ing, qayerda bo‘lishingiz uchun esa will be + joy ishlating." },
          { en: "Check the spelling: make → making, sit → sitting, lie → lying.", ru: "Проверьте написание: make → making, sit → sitting, lie → lying.", uz: "Imloni tekshiring: make → making, sit → sitting, lie → lying." },
          { en: "Add a reason after your polite question: Will you be using the car? I need to…", ru: "Добавьте причину после вежливого вопроса: Will you be using the car? I need to…", uz: "Xushmuomala savoldan keyin sababni qo‘shing: Will you be using the car? I need to…" },
        ],
        model: "Next Wednesday is going to be a long day. At seven in the morning I'll be having breakfast with my family, and at ten I'll be sitting my physics exam at school. At one o'clock I'll be eating lunch with my friends in the canteen, and we'll probably be talking about the exam. At four I'll be working at my uncle's shop, because he needs help on Wednesdays. At eight in the evening I'll be watching a film with my sister, and by eleven I'll be sleeping! I have two questions for my family. Dad, will you be using the car on Wednesday morning? I'd like a lift to school. Mum, will you be going past the bookshop? I need a new notebook.",
        modelTr: {
          ru: "Следующая среда будет длинным днём. В семь утра я буду завтракать с семьёй, а в десять буду сдавать экзамен по физике в школе. В час дня я буду обедать с друзьями в столовой, и мы, наверное, будем обсуждать экзамен. В четыре я буду работать в магазине у дяди, потому что по средам ему нужна помощь. В восемь вечера я буду смотреть фильм с сестрой, а к одиннадцати уже буду спать! У меня два вопроса к семье. Пап, ты будешь пользоваться машиной в среду утром? Я бы хотел, чтобы ты подвёз меня в школу. Мам, ты будешь проходить мимо книжного магазина? Мне нужна новая тетрадь.",
          uz: "Kelasi chorshanba uzun kun bo‘ladi. Ertalab soat yettida oilam bilan nonushta qilayotgan bo‘laman, soat o‘nda esa maktabda fizikadan imtihon topshirayotgan bo‘laman. Soat birda do‘stlarim bilan oshxonada tushlik qilayotgan bo‘lamiz va ehtimol imtihon haqida gaplashayotgan bo‘lamiz. Soat to‘rtda amakimning do‘konida ishlayotgan bo‘laman, chunki chorshanba kunlari unga yordam kerak. Kechqurun soat sakkizda singlim bilan film ko‘rayotgan bo‘laman, soat o‘n birda esa uxlayotgan bo‘laman! Oilamga ikkita savolim bor. Dada, chorshanba kuni ertalab mashinadan foydalanasizmi? Meni maktabga olib borib qo‘ysangiz edi. Oyi, kitob do‘koni yonidan o‘tasizmi? Menga yangi daftar kerak.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-fut-cont-q1", kind: "mc", instr: CHOOSE,
        prompt: "Don't come at ten. We ___ the living room then.",
        options: ["will be painting", "will painting", "are paint"], answer: 0,
        hint: { en: "An action in progress at ten.", ru: "Действие в процессе в десять.", uz: "Soat o‘nda davom etayotgan harakat." },
        why: { en: "will be + -ing: We will be painting the living room.", ru: "will be + -ing: We will be painting the living room.", uz: "will be + -ing: We will be painting the living room." },
      },
      {
        id: "b1-fut-cont-q2", kind: "fill",
        instr: { en: "Write the verb in the Future Continuous.", ru: "Напишите глагол в Future Continuous.", uz: "Fe’lni Future Continuous shaklida yozing." },
        prompt: "In ten years' time, I hope I ___ (live) in my own flat.",
        answer: ["will be living", "'ll be living"],
        tr: { ru: "Надеюсь, через десять лет я буду жить в собственной квартире.", uz: "Umid qilamanki, o‘n yildan keyin o‘z kvartiramda yashayotgan bo‘laman." },
        hint: { en: "live → living.", ru: "live → living.", uz: "live → living." },
        why: { en: "A situation in progress at a future time: I will be living in my own flat.", ru: "Ситуация, которая будет продолжаться в будущем: I will be living in my own flat.", uz: "Kelajakdagi vaqtda davom etayotgan holat: I will be living in my own flat." },
      },
      {
        id: "b1-fut-cont-q3", kind: "fix", instr: FIX,
        sentence: "Tomorrow at noon I'll be sit in the dentist's chair.", at: 5, answer: ["sitting"],
        hint: { en: "be + -ing. Double the t.", ru: "be + -ing. Удвойте t.", uz: "be + -ing. t ni ikkilantiring." },
        why: { en: "Future Continuous: I'll be sitting. Spelling: sit → sitting.", ru: "Future Continuous: I'll be sitting. Написание: sit → sitting.", uz: "Future Continuous: I'll be sitting. Imlo: sit → sitting." },
      },
      {
        id: "b1-fut-cont-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which question is a polite way to ask before borrowing a bike?",
        options: ["Will you be using your bike tomorrow?", "Will you use your bike? Give it to me.", "Are you use your bike tomorrow?"], answer: 0,
        hint: { en: "Will you be + -ing …?", ru: "Will you be + -ing …?", uz: "Will you be + -ing …?" },
        why: { en: "Will you be using…? politely asks about plans before a request.", ru: "Will you be using…? вежливо уточняет планы перед просьбой.", uz: "Will you be using…? iltimosdan oldin rejalar haqida xushmuomalalik bilan so‘raydi." },
      },
      {
        id: "b1-fut-cont-q5", kind: "dict", instr: DICT,
        say: "Will you be using the computer tonight?",
        answer: ["Will you be using the computer tonight?"],
        hint: { en: "Seven words, a question.", ru: "Семь слов, вопрос.", uz: "Yetti so‘z, savol." },
        why: { en: "A polite Future Continuous question: Will you be using the computer tonight?", ru: "Вежливый вопрос в Future Continuous: Will you be using the computer tonight?", uz: "Future Continuous dagi xushmuomala savol: Will you be using the computer tonight?" },
      },
    ],
  },
  {
    id: "b1-arrange", level: "b1", unit: "b1-u4", title: "Arrangements and intentions",
    mins: 15, skills: ["speaking", "vocabulary", "listening"],
    goal: {
      en: "You will be able to talk about your intentions with different levels of certainty (I'm planning to…, I'm thinking of…, I might…), make arrangements with friends, and change them politely.",
      ru: "Вы научитесь говорить о своих намерениях с разной степенью уверенности (I'm planning to…, I'm thinking of…, I might…), договариваться о встречах с друзьями и вежливо менять договорённости.",
      uz: "Siz niyatlaringiz haqida turli darajadagi ishonch bilan gapirishni (I'm planning to…, I'm thinking of…, I might…), do‘stlar bilan uchrashuvga kelishishni va kelishuvni xushmuomalalik bilan o‘zgartirishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Intentions: how sure are you?", ru: "Намерения: насколько вы уверены?", uz: "Niyatlar: qanchalik ishonchingiz komil?" },
        body: {
          en: "When we talk about our future, we often show how sure we are. A fixed arrangement uses the present continuous (I'm flying to Moscow on Monday). A clear plan uses going to or I'm planning to. An idea that is not decided yet uses I'm thinking of + -ing or I'm hoping to. A real possibility uses I might or I may. Choosing the right phrase helps people understand whether they can count on you.",
          ru: "Говоря о будущем, мы часто показываем, насколько уверены. Твёрдая договорённость — Present Continuous (I'm flying to Moscow on Monday). Чёткий план — going to или I'm planning to. Идея, которая ещё не решена, — I'm thinking of + -ing или I'm hoping to. Реальная возможность — I might или I may. Правильная фраза помогает людям понять, можно ли на вас рассчитывать.",
          uz: "Kelajak haqida gapirganda, ko‘pincha qanchalik ishonchimiz komil ekanini ko‘rsatamiz. Aniq kelishuv — Present Continuous (I'm flying to Moscow on Monday). Aniq reja — going to yoki I'm planning to. Hali hal qilinmagan g‘oya — I'm thinking of + -ing yoki I'm hoping to. Haqiqiy ehtimol — I might yoki I may. To‘g‘ri iborani tanlash odamlarga sizga ishonish mumkinligini tushunishga yordam beradi.",
        },
        rules: [
          {
            en: "100%: I'm meeting… / It's all arranged. · Plan: I'm going to… / I'm planning to + verb.",
            ru: "100%: I'm meeting… / It's all arranged (всё решено). · План: I'm going to… / I'm planning to + глагол.",
            uz: "100%: I'm meeting… / It's all arranged (hammasi kelishilgan). · Reja: I'm going to… / I'm planning to + fe’l.",
          },
          {
            en: "An idea: I'm thinking of + verb-ing (NOT thinking to). · A hope: I'm hoping to + verb.",
            ru: "Идея: I'm thinking of + глагол с -ing (НЕ thinking to). · Надежда: I'm hoping to + глагол.",
            uz: "G‘oya: I'm thinking of + -ing li fe’l (thinking to — XATO). · Umid: I'm hoping to + fe’l.",
          },
          {
            en: "Maybe: I might / may + base verb, no to (I might go). · Not decided: I haven't decided yet. / It depends on…",
            ru: "Может быть: I might / may + глагол без to (I might go). · Не решено: I haven't decided yet. / It depends on…",
            uz: "Balki: I might / may + to siz fe’l (I might go). · Hal qilinmagan: I haven't decided yet. / It depends on…",
          },
        ],
        pattern: "I'm meeting… > I'm going to / planning to… > I'm hoping to… / thinking of -ing > I might…",
      },
      {
        t: "explain",
        head: { en: "Making and changing arrangements", ru: "Как договариваться и менять договорённости", uz: "Qanday kelishish va kelishuvni o‘zgartirish" },
        body: {
          en: "To make an arrangement, first check if the person is free, then suggest an activity, a time and a place, and confirm. To change an arrangement politely, use four steps: apologise, give a short reason, suggest a new time, and thank the person. In English it is normal to give a reason; a plain “I can't come” sounds rude. Something has come up is a useful phrase when you don't want to explain everything.",
          ru: "Чтобы договориться, сначала узнайте, свободен ли человек, затем предложите занятие, время и место и подтвердите. Чтобы вежливо изменить договорённость, сделайте четыре шага: извинитесь, коротко объясните причину, предложите новое время и поблагодарите. В английском принято называть причину; простое «I can't come» звучит грубо. Something has come up («кое-что случилось») — удобная фраза, когда не хочется объяснять подробности.",
          uz: "Kelishish uchun avval odam bo‘shmi-yo‘qmi bilib oling, keyin mashg‘ulot, vaqt va joyni taklif qiling va tasdiqlang. Kelishuvni xushmuomalalik bilan o‘zgartirish uchun to‘rt qadam qo‘ying: uzr so‘rang, sababni qisqa ayting, yangi vaqt taklif qiling va minnatdorchilik bildiring. Ingliz tilida sababni aytish odatiy hol; shunchaki “I can't come” qo‘pol eshitiladi. Something has come up («bir ish chiqib qoldi») — hammasini tushuntirishni istamaganingizda qulay ibora.",
        },
        rules: [
          {
            en: "Check: Are you free on Saturday? · Are you doing anything tonight? · Suggest: How about + -ing…? / Shall we…? / Let's…",
            ru: "Узнать: Are you free on Saturday? · Are you doing anything tonight? · Предложить: How about + -ing…? / Shall we…? / Let's…",
            uz: "Bilish: Are you free on Saturday? · Are you doing anything tonight? · Taklif: How about + -ing…? / Shall we…? / Let's…",
          },
          {
            en: "Time and place: What time suits you? · Let's say five o'clock. · Shall we meet outside the museum? · Confirm: See you then!",
            ru: "Время и место: What time suits you? · Let's say five o'clock. · Shall we meet outside the museum? · Подтвердить: See you then!",
            uz: "Vaqt va joy: What time suits you? · Let's say five o'clock. · Shall we meet outside the museum? · Tasdiqlash: See you then!",
          },
          {
            en: "Change: I'm really sorry, but something has come up. · I'm afraid I can't make it on Friday. · Could we make it Sunday instead? · Would Monday work for you? · Can we move it to six?",
            ru: "Изменить: I'm really sorry, but something has come up. · I'm afraid I can't make it on Friday. · Could we make it Sunday instead? · Would Monday work for you? · Can we move it to six?",
            uz: "O‘zgartirish: I'm really sorry, but something has come up. · I'm afraid I can't make it on Friday. · Could we make it Sunday instead? · Would Monday work for you? · Can we move it to six?",
          },
          {
            en: "Reply: No problem, that works for me. · Sunday suits me fine. · Never mind, maybe next time.",
            ru: "Ответ: No problem, that works for me. · Sunday suits me fine. · Never mind, maybe next time.",
            uz: "Javob: No problem, that works for me. · Sunday suits me fine. · Never mind, maybe next time.",
          },
        ],
        pattern: "Sorry + reason + Could we make it … instead? + Thanks",
      },
      {
        t: "examples",
        items: [
          { en: "Are you free on Saturday afternoon?", tr: { ru: "Ты свободен в субботу днём?", uz: "Shanba kuni tushdan keyin bo‘shmisan?" }, hl: "Are you free on" },
          { en: "Are you doing anything tonight? There's a new film at the cinema.", tr: { ru: "У тебя есть планы на вечер? В кинотеатре новый фильм.", uz: "Bugun kechqurun biror ishing bormi? Kinoteatrda yangi film bor." }, hl: "Are you doing anything" },
          {
            en: "I'm thinking of applying to a university in Moscow.", tr: { ru: "Я подумываю о том, чтобы поступать в университет в Москве.", uz: "Moskvadagi universitetga hujjat topshirishni o‘ylab yuribman." }, hl: "I'm thinking of applying",
            note: { en: "thinking of + -ing: the idea is not decided yet.", ru: "thinking of + -ing: идея ещё не решена.", uz: "thinking of + -ing: g‘oya hali hal qilinmagan." },
          },
          { en: "I'm planning to spend the summer with my grandparents in Fergana.", tr: { ru: "Я планирую провести лето у бабушки с дедушкой в Фергане.", uz: "Yozni Farg‘onada bobom va buvimnikida o‘tkazishni rejalashtiryapman." }, hl: "I'm planning to spend" },
          { en: "I'm hoping to find a summer job, but nothing is fixed yet.", tr: { ru: "Я надеюсь найти работу на лето, но пока ничего не решено.", uz: "Yozgi ish topishga umid qilyapman, lekin hali hech narsa aniq emas." }, hl: "I'm hoping to find" },
          {
            en: "I might go to the gym later, but I'm not sure yet.", tr: { ru: "Может быть, позже схожу в спортзал, но я ещё не уверен.", uz: "Balki keyinroq sport zaliga borarman, lekin hali aniq emas." }, hl: "I might go",
            note: { en: "might + base verb, no to.", ru: "might + глагол без to.", uz: "might + to siz fe’l." },
          },
          { en: "How about meeting at the café near the metro at five?", tr: { ru: "Как насчёт встречи в кафе у метро в пять?", uz: "Soat beshda metro yonidagi kafeda uchrashsak-chi?" }, hl: "How about meeting" },
          { en: "I'm really sorry, but something has come up. Could we make it Thursday instead?", tr: { ru: "Мне очень жаль, но кое-что случилось. Можем перенести на четверг?", uz: "Juda uzr, bir ish chiqib qoldi. Payshanbaga o‘tkazsak bo‘ladimi?" }, hl: "Could we make it Thursday instead" },
          {
            en: "I'm afraid I can't make it on Friday.", tr: { ru: "Боюсь, в пятницу я не смогу.", uz: "Afsuski, juma kuni kela olmayman." }, hl: "I can't make it",
            note: { en: "make it = manage to come. I'm afraid = a polite way to give bad news.", ru: "make it = суметь прийти. I'm afraid — вежливый способ сообщить плохую новость.", uz: "make it = kela olmoq. I'm afraid — yomon xabarni xushmuomalalik bilan aytish usuli." },
          },
          { en: "Would Sunday morning work for you?", tr: { ru: "Тебе подойдёт воскресенье утром?", uz: "Yakshanba ertalab senga to‘g‘ri keladimi?" }, hl: "work for you" },
          { en: "That works for me. See you then!", tr: { ru: "Мне подходит. До встречи!", uz: "Menga ma’qul. Ko‘rishguncha!" }, hl: "See you then" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "free", ipa: "/friː/", pos: "adjective",
            def: { en: "not busy, with no plans at a particular time", ru: "не занятый, без планов в определённое время", uz: "band bo‘lmagan, ma’lum vaqtda rejasi yo‘q" },
            tr: { ru: "свободный", uz: "bo‘sh" },
            ex: "Are you free on Thursday evening?",
            exTr: { ru: "Ты свободен в четверг вечером?", uz: "Payshanba kuni kechqurun bo‘shmisan?" },
          },
          {
            w: "make it", ipa: "/ˈmeɪk ɪt/", pos: "phrase",
            def: { en: "to manage to come to an event or meeting", ru: "суметь прийти на мероприятие или встречу", uz: "tadbir yoki uchrashuvga kela olmoq" },
            tr: { ru: "успеть, смочь прийти", uz: "kela olmoq, ulgurmoq" },
            ex: "Sorry, I can't make it to your party on Saturday.",
            exTr: { ru: "Извини, я не смогу прийти на твою вечеринку в субботу.", uz: "Kechirasan, shanba kungi bazmingga kela olmayman." },
          },
          {
            w: "come up", ipa: "/kʌm ˈʌp/", pos: "phrasal verb",
            def: { en: "(of a problem or event) to happen suddenly and need attention", ru: "(о проблеме или деле) неожиданно возникнуть", uz: "(muammo yoki ish haqida) to‘satdan chiqib qolmoq" },
            tr: { ru: "возникнуть, случиться", uz: "chiqib qolmoq" },
            ex: "I'm sorry I'm late. Something came up at work.",
            exTr: { ru: "Извини за опоздание. На работе кое-что случилось.", uz: "Kechikkanim uchun uzr. Ishda bir masala chiqib qoldi." },
          },
          {
            w: "reschedule", ipa: "/ˌriːˈʃedʒ.uːl/", pos: "verb",
            def: { en: "to change the time or date of a meeting or event", ru: "изменить время или дату встречи или события", uz: "uchrashuv yoki tadbir vaqtini yoki sanasini o‘zgartirmoq" },
            tr: { ru: "перенести (на другое время)", uz: "boshqa vaqtga ko‘chirmoq" },
            ex: "Can we reschedule our meeting for next week?",
            exTr: { ru: "Можем перенести нашу встречу на следующую неделю?", uz: "Uchrashuvimizni keyingi haftaga ko‘chirsak bo‘ladimi?" },
          },
          {
            w: "postpone", ipa: "/pəʊstˈpəʊn/", pos: "verb",
            def: { en: "to move an event to a later time", ru: "отложить событие на более позднее время", uz: "tadbirni keyinroq vaqtga qoldirmoq" },
            tr: { ru: "откладывать", uz: "kechiktirmoq, qoldirmoq" },
            ex: "The match was postponed because of the rain.",
            exTr: { ru: "Матч отложили из-за дождя.", uz: "Yomg‘ir sababli o‘yin keyinga qoldirildi." },
          },
          {
            w: "cancel", ipa: "/ˈkæn.səl/", pos: "verb",
            def: { en: "to decide that a planned event will not happen", ru: "решить, что запланированное событие не состоится", uz: "rejalashtirilgan tadbir bo‘lmasligini hal qilmoq" },
            tr: { ru: "отменять", uz: "bekor qilmoq" },
            ex: "We had to cancel our trip to Khiva.",
            exTr: { ru: "Нам пришлось отменить поездку в Хиву.", uz: "Xivaga safarimizni bekor qilishga majbur bo‘ldik." },
          },
          {
            w: "suit", ipa: "/suːt/", pos: "verb",
            def: { en: "to be convenient for someone", ru: "быть удобным кому-то", uz: "kimgadir qulay bo‘lmoq" },
            tr: { ru: "подходить, устраивать", uz: "to‘g‘ri kelmoq" },
            ex: "What time suits you best?",
            exTr: { ru: "Какое время тебе удобнее всего?", uz: "Senga qaysi vaqt eng qulay?" },
          },
          {
            w: "confirm", ipa: "/kənˈfɜːm/", pos: "verb",
            def: { en: "to say that a plan or arrangement is definite", ru: "подтвердить, что план или договорённость в силе", uz: "reja yoki kelishuv aniq ekanini tasdiqlamoq" },
            tr: { ru: "подтверждать", uz: "tasdiqlamoq" },
            ex: "Can you confirm the time of the meeting?",
            exTr: { ru: "Можешь подтвердить время встречи?", uz: "Uchrashuv vaqtini tasdiqlay olasanmi?" },
          },
          {
            w: "fixed", ipa: "/fɪkst/", pos: "adjective",
            def: { en: "decided and not going to change", ru: "решённый и не подлежащий изменению", uz: "hal qilingan va o‘zgarmaydigan" },
            tr: { ru: "определённый, твёрдый", uz: "aniq, belgilangan" },
            ex: "The date of the wedding isn't fixed yet.",
            exTr: { ru: "Дата свадьбы ещё не определена.", uz: "To‘y sanasi hali belgilanmagan." },
          },
          {
            w: "instead", ipa: "/ɪnˈsted/", pos: "adverb",
            def: { en: "in place of something or someone", ru: "вместо чего-то или кого-то", uz: "biror narsa yoki kimning o‘rniga" },
            tr: { ru: "вместо этого", uz: "o‘rniga" },
            ex: "I can't come on Friday. How about Saturday instead?",
            exTr: { ru: "В пятницу я не могу. Может, в субботу?", uz: "Juma kuni kela olmayman. O‘rniga shanba kuni-chi?" },
          },
          {
            w: "appointment", ipa: "/əˈpɔɪnt.mənt/", pos: "noun",
            def: { en: "an arranged meeting at a particular time, e.g. with a doctor", ru: "назначенная встреча в определённое время, например у врача", uz: "ma’lum vaqtga belgilangan uchrashuv, masalan, shifokor bilan" },
            tr: { ru: "запись, приём (у врача)", uz: "qabul, uchrashuv" },
            ex: "I've got a dentist's appointment at three.",
            exTr: { ru: "У меня запись к стоматологу на три часа.", uz: "Soat uchda tish shifokori qabuliga yozilganman." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Sara", voice: "f2", text: "Hi Dilnoza! Are you doing anything on Saturday?", tr: { ru: "Привет, Дильноза! У тебя есть планы на субботу?", uz: "Salom, Dilnoza! Shanba kuni biror ishing bormi?" } },
          { who: "Dilnoza", voice: "f", text: "Not really. I might go shopping in the morning, but my afternoon is free. Why?", tr: { ru: "Не особо. Может, утром схожу за покупками, но после обеда я свободна. А что?", uz: "Unchalik emas. Balki ertalab xarid qilgani borarman, lekin tushdan keyin bo‘shman. Nima edi?" } },
          { who: "Sara", voice: "f2", text: "I'm thinking of going to the new art exhibition in the city centre. Do you want to come?", tr: { ru: "Я думаю сходить на новую художественную выставку в центре. Хочешь со мной?", uz: "Shahar markazidagi yangi rasm ko‘rgazmasiga borishni o‘ylayapman. Birga borasanmi?" } },
          { who: "Dilnoza", voice: "f", text: "I'd love to! What time suits you?", tr: { ru: "С удовольствием! Во сколько тебе удобно?", uz: "Juda xursand bo‘laman! Senga soat nechi qulay?" } },
          { who: "Sara", voice: "f2", text: "How about meeting outside the museum at three?", tr: { ru: "Может, встретимся у музея в три?", uz: "Soat uchda muzey oldida uchrashsak-chi?" } },
          { who: "Dilnoza", voice: "f", text: "Perfect. See you on Saturday!", tr: { ru: "Отлично. Увидимся в субботу!", uz: "Zo‘r. Shanba kuni ko‘rishamiz!" } },
          { who: "Dilnoza", voice: "f", text: "Sara, I'm really sorry, but something has come up. My aunt is visiting us on Saturday afternoon.", tr: { ru: "Сара, мне очень жаль, но кое-что случилось. В субботу днём к нам приезжает тётя.", uz: "Sara, juda uzr, bir ish chiqib qoldi. Shanba kuni tushdan keyin xolam biznikiga keladi." } },
          { who: "Sara", voice: "f2", text: "Oh, never mind. Could we make it Sunday instead?", tr: { ru: "Ничего страшного. Может, тогда в воскресенье?", uz: "Hechqisi yo‘q. O‘rniga yakshanba kuni borsak-chi?" } },
          { who: "Dilnoza", voice: "f", text: "Sunday works for me. Is three o'clock still OK?", tr: { ru: "Воскресенье мне подходит. Три часа всё ещё удобно?", uz: "Yakshanba menga to‘g‘ri keladi. Soat uch hali ham ma’qulmi?" } },
          { who: "Sara", voice: "f2", text: "Let's say half past two. The museum closes earlier on Sundays. See you then!", tr: { ru: "Давай в половине третьего. По воскресеньям музей закрывается раньше. До встречи!", uz: "Soat ikki yarimda bo‘la qolsin. Yakshanba kunlari muzey ertaroq yopiladi. Ko‘rishguncha!" } },
          { who: "Dilnoza", voice: "f", text: "Great. Thanks for being so flexible!", tr: { ru: "Отлично. Спасибо, что пошла навстречу!", uz: "Ajoyib. Moslashganing uchun rahmat!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I'm thinking to go to London next summer.", right: "I'm thinking of going to London next summer.",
            why: { en: "think of / about + -ing. Russian «думаю поехать» and Uzbek «borishni o‘ylayapman» use an infinitive, but English does not.", ru: "think of / about + -ing. В русском «думаю поехать» — инфинитив, а в английском нужен -ing.", uz: "think of / about + -ing. O‘zbekcha «borishni o‘ylayapman» dan farqli, ingliz tilida -ing kerak." },
          },
          {
            wrong: "I might to visit my cousin.", right: "I might visit my cousin.",
            why: { en: "might and may are modal verbs: no to after them.", ru: "might и may — модальные глаголы: после них to не ставится.", uz: "might va may — modal fe’llar: ulardan keyin to qo‘yilmaydi." },
          },
          {
            wrong: "I'm planning go to the cinema.", right: "I'm planning to go to the cinema.",
            why: { en: "plan, hope, want, decide + to + verb.", ru: "plan, hope, want, decide + to + глагол.", uz: "plan, hope, want, decide + to + fe’l." },
          },
          {
            wrong: "Are you free in Saturday?", right: "Are you free on Saturday?",
            why: { en: "Days take on: on Saturday, on Friday evening.", ru: "С днями недели используется on: on Saturday, on Friday evening.", uz: "Hafta kunlari bilan on ishlatiladi: on Saturday, on Friday evening." },
          },
          {
            wrong: "Sorry, I can't come. Can we transfer the meeting to Friday?", right: "Sorry, I can't come. Can we move the meeting to Friday?",
            why: { en: "False friend: «перенести» / «ko‘chirmoq» is move, reschedule or postpone, not transfer (transfer is for money, passengers, football players).", ru: "Ложный друг: «перенести» — это move, reschedule или postpone, а не transfer (transfer — о деньгах, пассажирах, футболистах).", uz: "Yolg‘on do‘st: «ko‘chirmoq» — move, reschedule yoki postpone, transfer emas (transfer pul, yo‘lovchilar, futbolchilar haqida)." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-arrange-e1", kind: "match",
          instr: { en: "Match each phrase with what it does.", ru: "Соедините каждую фразу с её функцией.", uz: "Har bir iborani uning vazifasi bilan moslang." },
          pairs: [
            { en: "Are you free on Friday?", m: { en: "asking if someone is available", ru: "узнать, свободен ли человек", uz: "odam bo‘shmi-yo‘qmi so‘rash" } },
            { en: "I'm afraid I can't make it.", m: { en: "saying you can't come", ru: "сказать, что не сможешь прийти", uz: "kela olmasligingizni aytish" } },
            { en: "Could we make it Monday instead?", m: { en: "suggesting a new time", ru: "предложить другое время", uz: "yangi vaqt taklif qilish" } },
            { en: "That works for me.", m: { en: "accepting a suggestion", ru: "принять предложение", uz: "taklifni qabul qilish" } },
            { en: "I'm thinking of moving to Tashkent.", m: { en: "an idea that is not decided yet", ru: "идея, которая ещё не решена", uz: "hali hal qilinmagan g‘oya" } },
          ],
          hint: { en: "make it = come; instead = in place of the old time.", ru: "make it = прийти; instead = вместо прежнего времени.", uz: "make it = kelmoq; instead = eski vaqt o‘rniga." },
          why: { en: "These are the key phrases for checking, refusing, rescheduling, accepting and talking about ideas.", ru: "Это ключевые фразы, чтобы узнать, отказаться, перенести, согласиться и рассказать об идее.", uz: "Bular so‘rash, rad etish, ko‘chirish, rozi bo‘lish va g‘oya haqida gapirish uchun asosiy iboralar." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-arrange-e2", kind: "mc", instr: CHOOSE,
          prompt: "I'm thinking ___ a new phone.",
          options: ["of buying", "to buy", "buy"], answer: 0,
          wrong: {
            1: { en: "thinking to is a typical mistake. After think of / about use -ing.", ru: "thinking to — типичная ошибка. После think of / about нужен -ing.", uz: "thinking to — odatiy xato. think of / about dan keyin -ing kerak." },
          },
          hint: { en: "A preposition + -ing.", ru: "Предлог + -ing.", uz: "Predlog + -ing." },
          why: { en: "think of + -ing: I'm thinking of buying a new phone.", ru: "think of + -ing: I'm thinking of buying a new phone.", uz: "think of + -ing: I'm thinking of buying a new phone." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-arrange-e3", kind: "fill", instr: FILL_VERB,
          prompt: "I'm planning ___ (visit) my grandparents in July.",
          answer: ["to visit"],
          tr: { ru: "Я планирую навестить бабушку и дедушку в июле.", uz: "Iyulda bobom va buvimnikiga borishni rejalashtiryapman." },
          hint: { en: "plan + to + verb.", ru: "plan + to + глагол.", uz: "plan + to + fe’l." },
          why: { en: "After plan we use to + verb: I'm planning to visit.", ru: "После plan используется to + глагол: I'm planning to visit.", uz: "Plan dan keyin to + fe’l ishlatiladi: I'm planning to visit." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-arrange-e4", kind: "fill",
          instr: { en: "Write ONE word that shows a possibility, not a plan.", ru: "Напишите ОДНО слово, которое показывает возможность, а не план.", uz: "Reja emas, ehtimolni bildiruvchi BITTA so‘z yozing." },
          prompt: "I'm not sure yet. I ___ go to the party. It depends on my homework.",
          answer: ["might", "may", "could"],
          tr: { ru: "Я ещё не уверен. Может быть, пойду на вечеринку. Это зависит от домашнего задания.", uz: "Hali aniq emas. Balki bazmga borarman. Bu uy vazifamga bog‘liq." },
          hint: { en: "A modal verb, about 50% sure.", ru: "Модальный глагол, уверенность около 50%.", uz: "Modal fe’l, taxminan 50% ishonch." },
          why: { en: "might / may + base verb = a possibility: I might go to the party.", ru: "might / may + глагол = возможность: I might go to the party.", uz: "might / may + fe’l = ehtimol: I might go to the party." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-arrange-e5", kind: "mc",
          instr: { en: "Which sentence shows that the speaker is LEAST sure?", ru: "В каком предложении говорящий МЕНЕЕ всего уверен?", uz: "Qaysi gapda so‘zlovchi ENG KAM ishonch bildiradi?" },
          prompt: "Choose one.",
          options: ["I might go to the concert.", "I'm going to the concert.", "I'm going to go to the concert."], answer: 0,
          hint: { en: "Which one is only a possibility?", ru: "Что из этого — только возможность?", uz: "Qaysi biri faqat ehtimol?" },
          why: { en: "might = maybe. The present continuous is an arrangement and going to is a plan.", ru: "might = может быть. Present Continuous — договорённость, going to — план.", uz: "might = balki. Present Continuous — kelishuv, going to — reja." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-arrange-e6", kind: "order", instr: ORDER_Q,
          words: ["Are", "you", "doing", "anything", "on", "Saturday", "evening?"],
          tr: { ru: "У тебя есть планы на субботний вечер?", uz: "Shanba kuni kechqurun biror ishing bormi?" },
          hint: { en: "Are + you + -ing + anything …?", ru: "Are + you + -ing + anything …?", uz: "Are + you + -ing + anything …?" },
          why: { en: "A natural way to check if someone is free: Are you doing anything on Saturday evening?", ru: "Естественный способ узнать, свободен ли человек: Are you doing anything on Saturday evening?", uz: "Odam bo‘shligini bilishning tabiiy usuli: Are you doing anything on Saturday evening?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-arrange-e7", kind: "order", instr: ORDER_Q,
          words: ["Could", "we", "make", "it", "Thursday", "instead?"],
          tr: { ru: "Можем перенести на четверг?", uz: "Payshanbaga o‘tkazsak bo‘ladimi?" },
          hint: { en: "Could we make it + day + instead?", ru: "Could we make it + день + instead?", uz: "Could we make it + kun + instead?" },
          why: { en: "A polite way to suggest a new day: Could we make it Thursday instead?", ru: "Вежливый способ предложить другой день: Could we make it Thursday instead?", uz: "Boshqa kunni xushmuomalalik bilan taklif qilish: Could we make it Thursday instead?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-arrange-e8", kind: "fix", instr: FIX,
          sentence: "Sorry, I can't make it on Friday. Can we transfer it to Monday?", at: 9, answer: ["move", "change", "switch"],
          hint: { en: "A false friend for «перенести».", ru: "Ложный друг для «перенести».", uz: "«Ko‘chirmoq» uchun yolg‘on do‘st." },
          why: { en: "For meetings we say move (or change): Can we move it to Monday?", ru: "О встречах говорят move (или change): Can we move it to Monday?", uz: "Uchrashuvlar haqida move (yoki change) deyiladi: Can we move it to Monday?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-arrange-e9", kind: "fix", instr: FIX,
          sentence: "I'm thinking of study abroad next year.", at: 3, answer: ["studying"],
          hint: { en: "of + -ing.", ru: "of + -ing.", uz: "of + -ing." },
          why: { en: "After a preposition the verb takes -ing: I'm thinking of studying abroad.", ru: "После предлога глагол стоит в форме с -ing: I'm thinking of studying abroad.", uz: "Predlogdan keyin fe’l -ing shaklida bo‘ladi: I'm thinking of studying abroad." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-arrange-e10", kind: "fix", instr: FIX,
          sentence: "Are you free in Saturday morning?", at: 3, answer: ["on"],
          hint: { en: "Which preposition goes with days?", ru: "Какой предлог употребляется с днями недели?", uz: "Hafta kunlari bilan qaysi predlog ishlatiladi?" },
          why: { en: "Days of the week take on: on Saturday morning.", ru: "С днями недели используется on: on Saturday morning.", uz: "Hafta kunlari bilan on ishlatiladi: on Saturday morning." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-arrange-e11", kind: "mc",
          instr: { en: "Which is the most polite way to change an arrangement?", ru: "Какой способ изменить договорённость самый вежливый?", uz: "Kelishuvni o‘zgartirishning eng xushmuomala usuli qaysi?" },
          prompt: "Choose one.",
          options: ["I'm really sorry, but something has come up. Would Friday work for you instead?", "I can't come. Friday.", "Saturday is bad. You come on Friday."], answer: 0,
          hint: { en: "Apology + reason + new suggestion.", ru: "Извинение + причина + новое предложение.", uz: "Uzr + sabab + yangi taklif." },
          why: { en: "It apologises, gives a reason and suggests a new time as a question.", ru: "Здесь есть извинение, причина и новое время в форме вопроса.", uz: "Bu yerda uzr, sabab va savol shaklidagi yangi vaqt bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-arrange-e12", kind: "multi",
          instr: { en: "Choose ALL the replies that accept the new time.", ru: "Выберите ВСЕ ответы, в которых человек соглашается на новое время.", uz: "Yangi vaqtga rozilik bildirilgan BARCHA javoblarni tanlang." },
          prompt: "Could we meet on Sunday instead?",
          options: ["That works for me.", "Sounds good. See you then!", "I'm afraid I can't make it.", "Sunday suits me fine."], answer: [0, 1, 3],
          hint: { en: "One reply is a refusal.", ru: "Один ответ — отказ.", uz: "Bitta javob — rad etish." },
          why: { en: "That works for me, Sounds good and Sunday suits me fine all say yes. I can't make it says no.", ru: "That works for me, Sounds good и Sunday suits me fine означают «да». I can't make it — «нет».", uz: "That works for me, Sounds good va Sunday suits me fine «ha» degani. I can't make it — «yo‘q»." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-arrange-e13", kind: "mc",
          instr: { en: "Choose the best reply.", ru: "Выберите лучший ответ.", uz: "Eng yaxshi javobni tanlang." },
          prompt: "A: Shall we meet at six? B: ___ I finish work at half past six.",
          options: ["Could we make it seven instead?", "That works for me.", "See you then!"], answer: 0,
          hint: { en: "Can B come at six?", ru: "Сможет ли Б прийти в шесть?", uz: "B soat oltida kela oladimi?" },
          why: { en: "B finishes work at 6:30, so B suggests a later time.", ru: "Б заканчивает работу в 6:30, поэтому предлагает более позднее время.", uz: "B ishni 6:30 da tugatadi, shuning uchun kechroq vaqtni taklif qiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-arrange-e14", kind: "listen", instr: LISTEN,
          say: "Hi Tom, it's Aziz. I'm really sorry, but I can't make it to football tomorrow. My dad needs help in the shop. Could we play on Sunday instead?",
          prompt: "What does Aziz want?",
          options: ["to play on Sunday instead", "to stop playing football", "to work in the shop on Sunday"], answer: 0,
          hint: { en: "Listen for instead.", ru: "Обратите внимание на instead.", uz: "instead so‘ziga e’tibor bering." },
          why: { en: "Could we play on Sunday instead? = he wants to move the game to Sunday.", ru: "Could we play on Sunday instead? — он хочет перенести игру на воскресенье.", uz: "Could we play on Sunday instead? — u o‘yinni yakshanbaga ko‘chirmoqchi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-arrange-e15", kind: "listen", instr: LISTEN,
          say: "I'm thinking of doing a summer course in London, but nothing is fixed yet. I might go in July.",
          prompt: "How sure is the speaker about the course?",
          options: ["Not sure: it's only an idea.", "Completely sure: the tickets are booked.", "She has already finished it."], answer: 0,
          hint: { en: "Listen for thinking of, nothing is fixed and might.", ru: "Обратите внимание на thinking of, nothing is fixed и might.", uz: "thinking of, nothing is fixed va might ga e’tibor bering." },
          why: { en: "thinking of + nothing is fixed + might = an idea, not a decision.", ru: "thinking of + nothing is fixed + might = идея, а не решение.", uz: "thinking of + nothing is fixed + might = qaror emas, g‘oya." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-arrange-e16", kind: "dict", instr: DICT,
          say: "I'm afraid I can't make it on Friday.",
          answer: ["I'm afraid I can't make it on Friday.", "I am afraid I cannot make it on Friday.", "I'm afraid I cannot make it on Friday.", "I am afraid I can't make it on Friday."],
          hint: { en: "A polite refusal with make it.", ru: "Вежливый отказ с make it.", uz: "make it bilan xushmuomala rad etish." },
          why: { en: "I'm afraid + I can't make it = a polite way to say you can't come.", ru: "I'm afraid + I can't make it — вежливый способ сказать, что не сможете прийти.", uz: "I'm afraid + I can't make it — kela olmasligingizni xushmuomalalik bilan aytish." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play. You are Aziz. Read Aziz's lines aloud: first make an arrangement with Olga, then change it politely. Then do it again with your own plans, times and places.",
          ru: "Ролевая игра. Вы — Азиз. Читайте реплики Азиза вслух: сначала договоритесь с Ольгой о встрече, затем вежливо измените договорённость. Потом повторите со своими планами, временем и местами.",
          uz: "Rolli o‘yin. Siz Azizsiz. Azizning gaplarini ovoz chiqarib o‘qing: avval Olga bilan uchrashuvga keling, keyin kelishuvni xushmuomalalik bilan o‘zgartiring. So‘ng o‘z rejalaringiz, vaqt va joylaringiz bilan takrorlang.",
        },
        lines: [
          { who: "Aziz", voice: "m", text: "Hi Olga! Are you free on Friday evening?", tr: { ru: "Привет, Ольга! Ты свободна в пятницу вечером?", uz: "Salom, Olga! Juma kuni kechqurun bo‘shmisan?" } },
          { who: "Olga", voice: "f", text: "I think so. I might visit my aunt, but nothing is fixed. Why?", tr: { ru: "Думаю, да. Может, заеду к тёте, но ничего не решено. А что?", uz: "Shekilli, ha. Balki xolamnikiga borarman, lekin hech narsa aniq emas. Nima edi?" } },
          { who: "Aziz", voice: "m", text: "I'm thinking of trying the new plov centre. How about meeting there at seven?", tr: { ru: "Я подумываю сходить в новый плов-центр. Как насчёт встретиться там в семь?", uz: "Yangi osh markaziga borib ko‘rishni o‘ylayapman. Soat yettida o‘sha yerda uchrashsak-chi?" } },
          { who: "Olga", voice: "f", text: "Sounds great. See you on Friday!", tr: { ru: "Звучит здорово. Увидимся в пятницу!", uz: "Zo‘r fikr. Juma kuni ko‘rishamiz!" } },
          { who: "Aziz", voice: "m", text: "Olga, I'm really sorry, but something has come up. Could we make it Saturday instead?", tr: { ru: "Ольга, мне очень жаль, но кое-что случилось. Можем перенести на субботу?", uz: "Olga, juda uzr, bir ish chiqib qoldi. Shanbaga o‘tkazsak bo‘ladimi?" } },
          { who: "Olga", voice: "f", text: "No problem. Saturday works for me. Same time?", tr: { ru: "Без проблем. Суббота мне подходит. В то же время?", uz: "Muammo yo‘q. Shanba menga to‘g‘ri keladi. Shu vaqtdami?" } },
          { who: "Aziz", voice: "m", text: "Yes, let's say seven. Thanks for understanding!", tr: { ru: "Да, давай в семь. Спасибо за понимание!", uz: "Ha, soat yettida bo‘la qolsin. Tushunganing uchun rahmat!" } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write two short messages to a friend (100+ words in total). Message 1: ask if they are free, suggest an activity, a time and a place, and mention one of your intentions for the weekend. Message 2 (the next day): something has come up. Apologise, give a reason and suggest a new time.",
          ru: "Напишите другу два коротких сообщения (всего от 100 слов). Сообщение 1: спросите, свободен ли он, предложите занятие, время и место и расскажите об одном из своих намерений на выходные. Сообщение 2 (на следующий день): кое-что случилось. Извинитесь, назовите причину и предложите новое время.",
          uz: "Do‘stingizga ikkita qisqa xabar yozing (jami 100+ so‘z). 1-xabar: u bo‘shmi-yo‘qmi so‘rang, mashg‘ulot, vaqt va joy taklif qiling hamda dam olish kunlari uchun bitta niyatingizni ayting. 2-xabar (ertasi kuni): bir ish chiqib qoldi. Uzr so‘rang, sababni ayting va yangi vaqt taklif qiling.",
        },
        tips: [
          { en: "Use the four steps to change plans: sorry + reason + new time + thanks.", ru: "Используйте четыре шага для изменения планов: извинение + причина + новое время + благодарность.", uz: "Rejani o‘zgartirish uchun to‘rt qadamdan foydalaning: uzr + sabab + yangi vaqt + minnatdorchilik." },
          { en: "Show how sure you are: I'm going to…, I'm thinking of -ing…, I might…", ru: "Покажите степень уверенности: I'm going to…, I'm thinking of -ing…, I might…", uz: "Ishonch darajasini ko‘rsating: I'm going to…, I'm thinking of -ing…, I might…" },
          { en: "Suggest new times as questions: Could we make it…? Would … work for you?", ru: "Предлагайте новое время в форме вопроса: Could we make it…? Would … work for you?", uz: "Yangi vaqtni savol shaklida taklif qiling: Could we make it…? Would … work for you?" },
        ],
        model: "Message 1: Hi Tom! Are you doing anything on Saturday afternoon? I'm thinking of going to the new climbing centre near Chorsu. It's not expensive, and you can rent shoes there. How about meeting outside the metro at two? After that I might go to the bookshop, because I'm planning to buy a present for my sister's birthday. Let me know! Message 2: Hi Tom, I'm really sorry, but something has come up. My grandparents are arriving from Samarkand on Saturday, and my parents want me at home. Could we make it Sunday instead? Same time and place would be perfect for me. Would that work for you? Thanks for understanding!",
        modelTr: {
          ru: "Сообщение 1: Привет, Том! У тебя есть планы на субботу после обеда? Я подумываю сходить в новый скалодром возле Чорсу. Это недорого, и там можно взять обувь напрокат. Как насчёт встречи у метро в два? Потом я, может быть, зайду в книжный, потому что планирую купить подарок сестре на день рождения. Напиши мне! Сообщение 2: Привет, Том, мне очень жаль, но кое-что случилось. В субботу из Самарканда приезжают бабушка с дедушкой, и родители хотят, чтобы я был дома. Можем перенести на воскресенье? То же время и место мне отлично подходят. Тебе удобно? Спасибо за понимание!",
          uz: "1-xabar: Salom, Tom! Shanba kuni tushdan keyin biror ishing bormi? Chorsu yaqinidagi yangi alpinizm markaziga borishni o‘ylayapman. U qimmat emas, u yerda poyabzalni ijaraga olish mumkin. Soat ikkida metro oldida uchrashsak-chi? Undan keyin balki kitob do‘koniga kirarman, chunki singlimning tug‘ilgan kuniga sovg‘a olishni rejalashtiryapman. Menga xabar ber! 2-xabar: Salom, Tom, juda uzr, bir ish chiqib qoldi. Shanba kuni Samarqanddan bobom va buvim kelishyapti, ota-onam uyda bo‘lishimni xohlashyapti. Yakshanbaga o‘tkazsak bo‘ladimi? Shu vaqt va joy menga juda mos. Senga to‘g‘ri keladimi? Tushunganing uchun rahmat!",
        },
      },
    ],
    quiz: [
      {
        id: "b1-arrange-q1", kind: "mc", instr: CHOOSE,
        prompt: "I'm not sure about the weekend. I ___ visit my cousin in Andijan.",
        options: ["might", "might to", "am thinking to"], answer: 0,
        hint: { en: "A possibility + base verb.", ru: "Возможность + начальная форма глагола.", uz: "Ehtimol + fe’lning asosiy shakli." },
        why: { en: "might + base verb, no to: I might visit my cousin.", ru: "might + глагол без to: I might visit my cousin.", uz: "might + to siz fe’l: I might visit my cousin." },
      },
      {
        id: "b1-arrange-q2", kind: "fill", instr: FILL_VERB,
        prompt: "We're thinking of ___ (move) to a bigger flat next year.",
        answer: ["moving"],
        tr: { ru: "Мы подумываем о переезде в квартиру побольше в следующем году.", uz: "Kelasi yil kattaroq kvartiraga ko‘chishni o‘ylab yuribmiz." },
        hint: { en: "of + -ing. move → moving.", ru: "of + -ing. move → moving.", uz: "of + -ing. move → moving." },
        why: { en: "think of + -ing: We're thinking of moving.", ru: "think of + -ing: We're thinking of moving.", uz: "think of + -ing: We're thinking of moving." },
      },
      {
        id: "b1-arrange-q3", kind: "order", instr: ORDER_Q,
        words: ["What", "time", "suits", "you?"],
        extra: ["does"],
        tr: { ru: "Какое время тебе удобно?", uz: "Senga qaysi vaqt qulay?" },
        hint: { en: "What time is the subject, so no does.", ru: "What time — подлежащее, поэтому does не нужен.", uz: "What time — ega, shuning uchun does kerak emas." },
        why: { en: "What time suits you? The question word is the subject, so there is no auxiliary.", ru: "What time suits you? Вопросительное слово — подлежащее, поэтому вспомогательный глагол не нужен.", uz: "What time suits you? So‘roq so‘zi ega vazifasida, shuning uchun yordamchi fe’l kerak emas." },
      },
      {
        id: "b1-arrange-q4", kind: "fix", instr: FIX,
        sentence: "Let's meet on Sunday. What time suit you?", at: 6, answer: ["suits"],
        hint: { en: "What time = it.", ru: "What time = it.", uz: "What time = it." },
        why: { en: "What time is the subject (= it), so the verb needs -s: What time suits you?", ru: "What time — подлежащее (= it), поэтому глаголу нужно -s: What time suits you?", uz: "What time — ega (= it), shuning uchun fe’lga -s kerak: What time suits you?" },
      },
      {
        id: "b1-arrange-q5", kind: "listen", instr: LISTEN,
        say: "Are you free on Thursday? I'm going to the cinema with Madina, and we've got an extra ticket.",
        prompt: "What is the speaker doing?",
        options: ["inviting the listener", "cancelling a plan", "asking for a ticket"], answer: 0,
        hint: { en: "Listen for Are you free…? and extra ticket.", ru: "Обратите внимание на Are you free…? и extra ticket.", uz: "Are you free…? va extra ticket ga e’tibor bering." },
        why: { en: "Are you free…? + an extra ticket = an invitation.", ru: "Are you free…? + лишний билет = приглашение.", uz: "Are you free…? + ortiqcha chipta = taklif." },
      },
    ],
  },
  {
    id: "b1-fut-listen", level: "b1", unit: "b1-u4", title: "Listening: future plans",
    mins: 15, skills: ["listening", "vocabulary", "speaking"],
    goal: {
      en: "You will be able to follow people talking about their plans and predictions, hear how sure they are, and pick out key details such as dates, reasons and jobs.",
      ru: "Вы научитесь понимать на слух, как люди рассказывают о своих планах и прогнозах, слышать, насколько они уверены, и улавливать ключевые детали: даты, причины, профессии.",
      uz: "Siz odamlarning rejalari va bashoratlari haqidagi gaplarini tinglab tushunishni, ularning qanchalik ishonchi komilligini eshitishni hamda sanalar, sabablar va kasblar kabi asosiy tafsilotlarni ajratib olishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How to listen to people's plans", ru: "Как слушать рассказы о планах", uz: "Rejalar haqidagi gaplarni qanday tinglash kerak" },
        body: {
          en: "When people talk about the future, the most important information is often HOW SURE they are. Before you listen, read the questions and guess what you will hear. While you listen, don't try to understand every word: listen for the future forms and the signal words. Listen a second time to check details like dates, numbers and reasons, which often come after because or so.",
          ru: "Когда люди говорят о будущем, самая важная информация — часто то, НАСКОЛЬКО они уверены. Перед прослушиванием прочитайте вопросы и предположите, что услышите. Во время прослушивания не пытайтесь понять каждое слово: слушайте формы будущего и слова-сигналы. Прослушайте второй раз, чтобы проверить детали: даты, числа и причины, которые часто идут после because или so.",
          uz: "Odamlar kelajak haqida gapirganda, eng muhim ma’lumot ko‘pincha ularning QANCHALIK ishonchi komilligidir. Tinglashdan oldin savollarni o‘qing va nima eshitishingizni taxmin qiling. Tinglayotganda har bir so‘zni tushunishga urinmang: kelasi zamon shakllari va signal so‘zlarga quloq soling. Sanalar, raqamlar va sabablar kabi tafsilotlarni tekshirish uchun ikkinchi marta tinglang; ular ko‘pincha because yoki so dan keyin keladi.",
        },
        rules: [
          {
            en: "Sure: It's all arranged. · I'm starting… · I've got a place. · definitely",
            ru: "Уверен: It's all arranged. · I'm starting… · I've got a place (меня приняли). · definitely",
            uz: "Ishonchli: It's all arranged. · I'm starting… · I've got a place (qabul qilindim). · definitely",
          },
          {
            en: "Plan: I'm going to… · I'm planning to… · Hope: I'm hoping to… · I'd like to…",
            ru: "План: I'm going to… · I'm planning to… · Надежда: I'm hoping to… · I'd like to…",
            uz: "Reja: I'm going to… · I'm planning to… · Umid: I'm hoping to… · I'd like to…",
          },
          {
            en: "Not sure: I might… · I'm thinking of… · I haven't decided yet. · probably · Ask me again next year!",
            ru: "Не уверен: I might… · I'm thinking of… · I haven't decided yet. · probably · Ask me again next year! (Спроси меня через год!)",
            uz: "Ishonchsiz: I might… · I'm thinking of… · I haven't decided yet. · probably · Ask me again next year! (Bir yildan keyin so‘ra!)",
          },
          {
            en: "Predictions: will probably · are going to · I don't think … will · In twenty years…",
            ru: "Прогнозы: will probably · are going to · I don't think … will · In twenty years…",
            uz: "Bashoratlar: will probably · are going to · I don't think … will · In twenty years…",
          },
        ],
        pattern: "sure → plan → hope → maybe → not decided",
      },
      {
        t: "explain",
        head: { en: "Words about study and work", ru: "Слова об учёбе и работе", uz: "O‘qish va ish haqidagi so‘zlar" },
        body: {
          en: "Both recordings use words about study and careers. Some are tricky for Russian and Uzbek speakers: you apply FOR a job but apply TO a university; you TAKE a gap year (not make); and a job that many employers need is in demand (not «demanded»). To talk about your studies, say I'm going to study medicine or I want to become a doctor, not I'll study on a doctor.",
          ru: "В обеих записях встречаются слова об учёбе и карьере. Некоторые из них трудны для русскоязычных и узбекоязычных учеников: apply FOR a job, но apply TO a university; TAKE a gap year (не make); а профессия, которая нужна многим работодателям, — in demand (а не «demanded», как «востребованный»). Об учёбе говорите I'm going to study medicine или I want to become a doctor, а не I'll study on a doctor («учиться на врача»).",
          uz: "Ikkala yozuvda ham o‘qish va kasb haqidagi so‘zlar bor. Ba’zilari rus va o‘zbek tilida so‘zlashuvchilar uchun qiyin: apply FOR a job, lekin apply TO a university; TAKE a gap year (make emas); ko‘plab ish beruvchilarga kerak bo‘lgan kasb esa in demand deyiladi («demanded» emas). O‘qishingiz haqida I'm going to study medicine yoki I want to become a doctor deng, I'll study on a doctor («shifokorlikka o‘qiyman» so‘zma-so‘z tarjimasi) emas.",
        },
        rules: [
          {
            en: "apply for a job / a course · apply to a university / a college",
            ru: "apply for a job / a course (подать заявку на работу / курс) · apply to a university / a college (поступать в университет / колледж)",
            uz: "apply for a job / a course (ishga / kursga ariza bermoq) · apply to a university / a college (universitet / kollejga hujjat topshirmoq)",
          },
          {
            en: "take a gap year · study medicine / law / IT · become a doctor / an engineer",
            ru: "take a gap year (взять год перерыва) · study medicine / law / IT · become a doctor / an engineer",
            uz: "take a gap year (bir yil tanaffus olmoq) · study medicine / law / IT · become a doctor / an engineer",
          },
          {
            en: "be in demand = many people need it · replace = take the place of",
            ru: "be in demand — быть востребованным · replace — заменить",
            uz: "be in demand — talab yuqori bo‘lmoq · replace — o‘rnini egallamoq",
          },
        ],
      },
      {
        t: "listen", title: "After school: three plans",
        intro: {
          en: "Ms Olga, a teacher, asks three students about their plans after school. Listen for how sure each student is. Answer the questions before you read the transcript.",
          ru: "Учительница Ольга спрашивает трёх учеников об их планах после школы. Слушайте, насколько уверен каждый из них. Ответьте на вопросы, прежде чем читать текст.",
          uz: "O‘qituvchi Olga uch o‘quvchidan maktabdan keyingi rejalari haqida so‘raydi. Har bir o‘quvchining qanchalik ishonchi komilligiga quloq soling. Matnni o‘qishdan oldin savollarga javob bering.",
        },
        lines: [
          { who: "Ms Olga", voice: "f2", text: "So, you're all finishing school this summer. What are your plans? Timur, let's start with you.", tr: { ru: "Итак, этим летом вы все заканчиваете школу. Какие у вас планы? Тимур, давай начнём с тебя.", uz: "Xo‘sh, bu yoz hammangiz maktabni tamomlaysiz. Rejalaringiz qanday? Temur, sendan boshlaylik." } },
          { who: "Timur", voice: "m", text: "Well, it's all arranged. I'm starting a medical course at university in Tashkent in September. I got the letter yesterday.", tr: { ru: "Ну, всё уже решено. В сентябре я начинаю учиться на медицинском в университете в Ташкенте. Вчера получил письмо.", uz: "Hammasi kelishilgan. Sentyabrda Toshkentdagi universitetda tibbiyot bo‘yicha o‘qishni boshlayman. Kecha xat oldim." } },
          { who: "Ms Olga", voice: "f2", text: "Congratulations! That's six years of study, isn't it?", tr: { ru: "Поздравляю! Это ведь шесть лет учёбы?", uz: "Tabriklayman! Bu olti yillik o‘qish, shundaymi?" } },
          { who: "Timur", voice: "m", text: "Yes, it's a long course, but I've always wanted to be a doctor. I think I'll be a good one.", tr: { ru: "Да, учиться долго, но я всегда хотел стать врачом. Думаю, из меня выйдет хороший врач.", uz: "Ha, o‘qish uzoq, lekin men doim shifokor bo‘lishni xohlaganman. Menimcha, yaxshi shifokor bo‘laman." } },
          { who: "Ms Olga", voice: "f2", text: "Madina, what about you?", tr: { ru: "Мадина, а ты?", uz: "Madina, sen-chi?" } },
          { who: "Madina", voice: "f", text: "I'm not going to university straight away. I'm going to take a gap year. I'm working in my uncle's travel agency from June, and I'm hoping to save enough money to travel around Europe.", tr: { ru: "Я не пойду в университет сразу. Я возьму год перерыва. С июня я работаю в турагентстве у дяди и надеюсь накопить достаточно денег, чтобы попутешествовать по Европе.", uz: "Men darhol universitetga kirmayman. Bir yil tanaffus olaman. Iyundan amakimning sayyohlik agentligida ishlayman va Yevropa bo‘ylab sayohat qilish uchun yetarlicha pul yig‘ishga umid qilyapman." } },
          { who: "Ms Olga", voice: "f2", text: "And after that?", tr: { ru: "А потом?", uz: "Undan keyin-chi?" } },
          { who: "Madina", voice: "f", text: "I might study tourism, but I haven't decided yet. Ask me again next year!", tr: { ru: "Может быть, буду изучать туризм, но я ещё не решила. Спросите меня через год!", uz: "Balki turizmni o‘rganarman, lekin hali qaror qilmadim. Bir yildan keyin yana so‘rang!" } },
          { who: "Ms Olga", voice: "f2", text: "Tom?", tr: { ru: "Том?", uz: "Tom?" } },
          { who: "Tom", voice: "m2", text: "I'm moving to Samarkand with my family in August, because my dad has got a new job there. I'm thinking of applying to a design college. The deadline is the first of October, so I've got time.", tr: { ru: "В августе я переезжаю с семьёй в Самарканд, потому что папа получил там новую работу. Я подумываю поступать в колледж дизайна. Крайний срок подачи — первое октября, так что время у меня есть.", uz: "Avgustda oilam bilan Samarqandga ko‘chib ketaman, chunki dadam u yerda yangi ishga kirdi. Dizayn kollejiga hujjat topshirishni o‘ylayapman. Oxirgi muddat birinchi oktyabr, shuning uchun vaqtim bor." } },
          { who: "Ms Olga", voice: "f2", text: "Will you miss your friends here?", tr: { ru: "Будешь скучать по здешним друзьям?", uz: "Bu yerdagi do‘stlaringni sog‘inasanmi?" } },
          { who: "Tom", voice: "m2", text: "Definitely. But I'll be coming back to visit. The fast train only takes two hours.", tr: { ru: "Конечно. Но я буду приезжать в гости. Скоростной поезд идёт всего два часа.", uz: "Albatta. Lekin mehmon bo‘lib kelib turaman. Tezyurar poyezdda bor-yo‘g‘i ikki soat." } },
        ],
      },
      {
        t: "listen", title: "Podcast: jobs of the future",
        intro: {
          en: "Anna presents a podcast for young people. Today she talks to Rustam Karimov, who studies the job market. Listen for his predictions: which jobs will change, and which will be in demand?",
          ru: "Анна ведёт подкаст для молодёжи. Сегодня она беседует с Рустамом Каримовым, который изучает рынок труда. Слушайте его прогнозы: какие профессии изменятся, а какие будут востребованы?",
          uz: "Anna yoshlar uchun podkast olib boradi. Bugun u mehnat bozorini o‘rganuvchi Rustam Karimov bilan suhbatlashadi. Uning bashoratlariga quloq soling: qaysi kasblar o‘zgaradi, qaysilariga talab yuqori bo‘ladi?",
        },
        lines: [
          { who: "Anna", voice: "f", text: "Welcome to Next Steps, the podcast for young people who are thinking about their future. Today I'm talking to Rustam Karimov. Rustam, which jobs are going to disappear?", tr: { ru: "Добро пожаловать в «Следующие шаги» — подкаст для молодых людей, которые думают о своём будущем. Сегодня я беседую с Рустамом Каримовым. Рустам, какие профессии исчезнут?", uz: "«Keyingi qadamlar»ga xush kelibsiz — kelajagi haqida o‘ylayotgan yoshlar uchun podkast. Bugun Rustam Karimov bilan suhbatlashyapman. Rustam, qaysi kasblar yo‘qolib ketadi?" } },
          { who: "Rustam", voice: "m", text: "Some jobs are definitely going to change. Machines will probably do a lot of simple office work, like typing data. But I don't think teachers or nurses will disappear. People will always need people.", tr: { ru: "Некоторые профессии точно изменятся. Машины, вероятно, будут выполнять много простой офисной работы, например ввод данных. Но я не думаю, что учителя или медсёстры исчезнут. Людям всегда будут нужны люди.", uz: "Ba’zi kasblar albatta o‘zgaradi. Mashinalar ehtimol ko‘plab oddiy ofis ishlarini, masalan, ma’lumot kiritishni bajaradi. Lekin o‘qituvchilar yoki hamshiralar yo‘qolib ketadi deb o‘ylamayman. Odamlarga doim odamlar kerak bo‘ladi." } },
          { who: "Anna", voice: "f", text: "So which jobs will be in demand?", tr: { ru: "Так какие профессии будут востребованы?", uz: "Xo‘sh, qaysi kasblarga talab yuqori bo‘ladi?" } },
          { who: "Rustam", voice: "m", text: "Anything connected with health, especially care for older people, because people are living longer. Also green energy, like solar and wind power. And of course IT and data.", tr: { ru: "Всё, что связано со здоровьем, особенно уход за пожилыми людьми, потому что люди живут дольше. Также зелёная энергетика — солнечная и ветровая. И, конечно, IT и работа с данными.", uz: "Sog‘liq bilan bog‘liq hamma narsa, ayniqsa keksalarga g‘amxo‘rlik, chunki odamlar uzoqroq yashayapti. Shuningdek, yashil energetika, masalan, quyosh va shamol energiyasi. Va, albatta, IT va ma’lumotlar bilan ishlash." } },
          { who: "Anna", voice: "f", text: "What should students do now?", tr: { ru: "Что студентам делать уже сейчас?", uz: "Talabalar hozir nima qilishlari kerak?" } },
          { who: "Rustam", voice: "m", text: "Learn skills that machines can't easily copy: communication, teamwork and creative thinking. And be ready to keep learning. In twenty years, many of you will be doing jobs that don't exist today.", tr: { ru: "Осваивать навыки, которые машины не могут легко скопировать: общение, работу в команде и творческое мышление. И быть готовыми учиться всю жизнь. Через двадцать лет многие из вас будут работать на должностях, которых сегодня не существует.", uz: "Mashinalar osonlikcha takrorlay olmaydigan ko‘nikmalarni o‘rganish: muloqot, jamoada ishlash va ijodiy fikrlash. Va doim o‘rganishga tayyor bo‘lish. Yigirma yildan keyin ko‘pchiligingiz bugun mavjud bo‘lmagan kasblarda ishlayotgan bo‘lasiz." } },
          { who: "Anna", voice: "f", text: "That's exciting, and a bit scary! Rustam, thank you.", tr: { ru: "Это захватывающе и немного страшно! Рустам, спасибо.", uz: "Bu juda qiziqarli va biroz qo‘rqinchli! Rustam, rahmat." } },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "It's all arranged. I'm starting a medical course in September.", tr: { ru: "Всё решено. В сентябре я начинаю учиться на медицинском.", uz: "Hammasi kelishilgan. Sentyabrda tibbiyot kursini boshlayman." }, hl: "It's all arranged" },
          {
            en: "I'm going to take a gap year.", tr: { ru: "Я возьму год перерыва.", uz: "Bir yil tanaffus olaman." }, hl: "take a gap year",
            note: { en: "A gap year = a year between school and university for work or travel.", ru: "Gap year — год между школой и университетом, чтобы поработать или попутешествовать.", uz: "Gap year — maktab va universitet orasidagi ishlash yoki sayohat qilish uchun bir yil." },
          },
          { en: "I'm hoping to save enough money to travel around Europe.", tr: { ru: "Я надеюсь накопить достаточно денег, чтобы попутешествовать по Европе.", uz: "Yevropa bo‘ylab sayohat qilish uchun yetarlicha pul yig‘ishga umid qilyapman." }, hl: "I'm hoping to save" },
          { en: "I might study tourism, but I haven't decided yet.", tr: { ru: "Может быть, буду изучать туризм, но я ещё не решила.", uz: "Balki turizmni o‘rganarman, lekin hali qaror qilmadim." }, hl: "I haven't decided yet" },
          { en: "I'm thinking of applying to a design college.", tr: { ru: "Я подумываю поступать в колледж дизайна.", uz: "Dizayn kollejiga hujjat topshirishni o‘ylayapman." }, hl: "applying to" },
          { en: "The deadline is the first of October, so I've got time.", tr: { ru: "Крайний срок — первое октября, так что у меня есть время.", uz: "Oxirgi muddat birinchi oktyabr, shuning uchun vaqtim bor." }, hl: "deadline" },
          { en: "Some jobs are definitely going to change.", tr: { ru: "Некоторые профессии точно изменятся.", uz: "Ba’zi kasblar albatta o‘zgaradi." }, hl: "definitely going to change" },
          {
            en: "I don't think teachers will disappear.", tr: { ru: "Я не думаю, что учителя исчезнут.", uz: "O‘qituvchilar yo‘qolib ketadi deb o‘ylamayman." }, hl: "I don't think",
            note: { en: "English prefers I don't think … will to I think … won't.", ru: "В английском чаще говорят I don't think … will, чем I think … won't.", uz: "Ingliz tilida I think … won't dan ko‘ra I don't think … will ko‘proq ishlatiladi." },
          },
          { en: "Care for older people will be in demand.", tr: { ru: "Уход за пожилыми людьми будет востребован.", uz: "Keksalarga g‘amxo‘rlikka talab yuqori bo‘ladi." }, hl: "in demand" },
          { en: "Many of you will be doing jobs that don't exist today.", tr: { ru: "Многие из вас будут работать на должностях, которых сегодня не существует.", uz: "Ko‘pchiligingiz bugun mavjud bo‘lmagan kasblarda ishlayotgan bo‘lasiz." }, hl: "will be doing" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "gap year", ipa: "/ˈɡæp ˌjɪə/", pos: "noun",
            def: { en: "a year between school and university when you work or travel", ru: "год между школой и университетом, когда работают или путешествуют", uz: "maktab va universitet orasida ishlanadigan yoki sayohat qilinadigan bir yil" },
            tr: { ru: "год перерыва в учёбе", uz: "o‘qishdagi bir yillik tanaffus" },
            ex: "My cousin took a gap year and worked in a hotel in Bukhara.",
            exTr: { ru: "Мой двоюродный брат взял год перерыва и работал в отеле в Бухаре.", uz: "Amakivachcham bir yil tanaffus olib, Buxorodagi mehmonxonada ishladi." },
          },
          {
            w: "apply", ipa: "/əˈplaɪ/", pos: "verb",
            def: { en: "to ask formally for a job or a place at a university, usually in writing", ru: "официально просить о работе или месте в университете, обычно письменно", uz: "ish yoki universitetdan joy so‘rab rasmiy murojaat qilmoq, odatda yozma ravishda" },
            tr: { ru: "подавать заявление", uz: "ariza bermoq" },
            ex: "I'm going to apply for a job at the new hotel.",
            exTr: { ru: "Я собираюсь подать заявление на работу в новый отель.", uz: "Yangi mehmonxonaga ishga ariza bermoqchiman." },
          },
          {
            w: "deadline", ipa: "/ˈded.laɪn/", pos: "noun",
            def: { en: "the last day or time when you can do something", ru: "последний день или время, когда можно что-то сделать", uz: "biror ishni bajarish mumkin bo‘lgan oxirgi kun yoki vaqt" },
            tr: { ru: "крайний срок", uz: "oxirgi muddat" },
            ex: "The deadline for applications is Friday.",
            exTr: { ru: "Крайний срок подачи заявок — пятница.", uz: "Arizalar uchun oxirgi muddat — juma." },
          },
          {
            w: "degree", ipa: "/dɪˈɡriː/", pos: "noun",
            def: { en: "what you get when you finish a university course", ru: "то, что получают по окончании университета", uz: "universitetni tamomlaganda olinadigan narsa" },
            tr: { ru: "высшее образование, диплом", uz: "oliy ma’lumot diplomi" },
            ex: "She's got a degree in engineering.",
            exTr: { ru: "У неё инженерное образование.", uz: "Uning muhandislik bo‘yicha diplomi bor." },
          },
          {
            w: "career", ipa: "/kəˈrɪə/", pos: "noun",
            def: { en: "the jobs you do during your working life", ru: "работа, которой человек занимается в течение трудовой жизни", uz: "inson mehnat faoliyati davomida qiladigan ishlari" },
            tr: { ru: "карьера, профессия", uz: "kasb yo‘li, martaba" },
            ex: "He's planning a career in medicine.",
            exTr: { ru: "Он планирует карьеру в медицине.", uz: "U tibbiyot sohasida kasb yo‘lini rejalashtiryapti." },
          },
          {
            w: "in demand", ipa: "/ɪn dɪˈmɑːnd/", pos: "phrase",
            def: { en: "wanted or needed by many people", ru: "нужный многим людям", uz: "ko‘p odamlarga kerak bo‘lgan" },
            tr: { ru: "востребованный", uz: "talab yuqori" },
            ex: "Good programmers are always in demand.",
            exTr: { ru: "Хорошие программисты всегда востребованы.", uz: "Yaxshi dasturchilarga doim talab yuqori." },
          },
          {
            w: "replace", ipa: "/rɪˈpleɪs/", pos: "verb",
            def: { en: "to take the place of someone or something", ru: "занять место кого-то или чего-то", uz: "kimning yoki nimaningdir o‘rnini egallamoq" },
            tr: { ru: "заменять", uz: "o‘rnini bosmoq" },
            ex: "I don't think robots will replace doctors.",
            exTr: { ru: "Я не думаю, что роботы заменят врачей.", uz: "Robotlar shifokorlarning o‘rnini bosadi deb o‘ylamayman." },
          },
          {
            w: "skill", ipa: "/skɪl/", pos: "noun",
            def: { en: "an ability to do something well because you have practised it", ru: "умение хорошо что-то делать благодаря практике", uz: "mashq tufayli biror ishni yaxshi bajara olish qobiliyati" },
            tr: { ru: "навык", uz: "ko‘nikma" },
            ex: "Teamwork is an important skill for any job.",
            exTr: { ru: "Умение работать в команде — важный навык для любой работы.", uz: "Jamoada ishlash har qanday ish uchun muhim ko‘nikma." },
          },
          {
            w: "disappear", ipa: "/ˌdɪs.əˈpɪə/", pos: "verb",
            def: { en: "to stop existing; to go away so nobody can see it", ru: "перестать существовать; исчезнуть из виду", uz: "mavjud bo‘lmay qolmoq; ko‘zdan g‘oyib bo‘lmoq" },
            tr: { ru: "исчезать", uz: "yo‘qolmoq" },
            ex: "Some old jobs will disappear in the next twenty years.",
            exTr: { ru: "Некоторые старые профессии исчезнут в ближайшие двадцать лет.", uz: "Ba’zi eski kasblar keyingi yigirma yilda yo‘qolib ketadi." },
          },
          {
            w: "straight away", ipa: "/ˌstreɪt əˈweɪ/", pos: "phrase",
            def: { en: "immediately, without waiting", ru: "сразу, без ожидания", uz: "darhol, kutmasdan" },
            tr: { ru: "сразу", uz: "darhol" },
            ex: "I'm not going to start work straight away.",
            exTr: { ru: "Я не собираюсь сразу начинать работать.", uz: "Darhol ishni boshlamoqchi emasman." },
          },
          {
            w: "save", ipa: "/seɪv/", pos: "verb",
            def: { en: "to keep money so you can use it later", ru: "откладывать деньги, чтобы потратить позже", uz: "pulni keyinroq ishlatish uchun yig‘moq" },
            tr: { ru: "копить, откладывать", uz: "yig‘moq, tejamoq" },
            ex: "I'm saving for a new laptop.",
            exTr: { ru: "Я коплю на новый ноутбук.", uz: "Yangi noutbuk uchun pul yig‘yapman." },
          },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I want to apply to this job.", right: "I want to apply for this job.",
            why: { en: "apply FOR a job, a course or a visa; apply TO a university or a company.", ru: "apply FOR a job, a course, a visa; apply TO a university или a company.", uz: "apply FOR a job, a course, a visa; apply TO a university yoki a company." },
          },
          {
            wrong: "I'm going to make a gap year.", right: "I'm going to take a gap year.",
            why: { en: "The fixed phrase is take a gap year (also take a break, take a holiday).", ru: "Устойчивое выражение — take a gap year (так же take a break, take a holiday).", uz: "Turg‘un ibora — take a gap year (shuningdek take a break, take a holiday)." },
          },
          {
            wrong: "IT specialists will be very demanded.", right: "IT specialists will be in great demand.",
            why: { en: "«Востребованный» / «talab yuqori» = in demand, not demanded.", ru: "«Востребованный» по-английски — in demand, а не demanded.", uz: "«Talab yuqori» inglizcha — in demand, demanded emas." },
          },
          {
            wrong: "I'll study on a doctor.", right: "I'm going to study medicine.",
            why: { en: "Don't translate «учиться на врача» word for word. Say study medicine or train to be a doctor.", ru: "Не переводите «учиться на врача» дословно. Говорите study medicine или train to be a doctor.", uz: "«Shifokorlikka o‘qimoq» ni so‘zma-so‘z tarjima qilmang. study medicine yoki train to be a doctor deng." },
          },
          {
            wrong: "I think teachers won't disappear.", right: "I don't think teachers will disappear.",
            why: { en: "Both are possible, but English speakers usually put the negative in think: I don't think … will.", ru: "Возможны оба варианта, но носители обычно ставят отрицание в think: I don't think … will.", uz: "Ikkalasi ham mumkin, lekin ingliz tilida so‘zlashuvchilar odatda inkorni think ga qo‘yadi: I don't think … will." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-fut-listen-e1", kind: "mc",
          instr: { en: "Before you listen: choose the phrase that shows a plan is completely fixed.", ru: "Перед прослушиванием: выберите фразу, которая показывает, что план окончательно решён.", uz: "Tinglashdan oldin: reja to‘liq aniq ekanini ko‘rsatuvchi iborani tanlang." },
          prompt: "Choose one.",
          options: ["It's all arranged.", "I might…", "I haven't decided yet."], answer: 0,
          hint: { en: "Which phrase means everything is organised?", ru: "Какая фраза означает, что всё организовано?", uz: "Qaysi ibora hammasi tashkil qilinganini bildiradi?" },
          why: { en: "It's all arranged = everything is decided and organised. The other two show the speaker is not sure.", ru: "It's all arranged — всё решено и организовано. Две другие фразы показывают неуверенность.", uz: "It's all arranged — hammasi hal qilingan va tashkil etilgan. Qolgan ikkitasi ishonchsizlikni bildiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-listen-e2", kind: "listen", instr: LISTEN,
          say: "Well, it's all arranged. I'm starting a medical course at university in Tashkent in September. I got the letter yesterday.",
          prompt: "When does Timur's course start?",
          options: ["in September", "in June", "next year"], answer: 0,
          hint: { en: "Listen for a month.", ru: "Слушайте название месяца.", uz: "Oy nomiga quloq soling." },
          why: { en: "I'm starting a medical course … in September: a fixed arrangement.", ru: "I'm starting a medical course … in September — твёрдая договорённость.", uz: "I'm starting a medical course … in September — aniq kelishuv." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-listen-e3", kind: "listen", instr: LISTEN,
          say: "I'm working in my uncle's travel agency from June, and I'm hoping to save enough money to travel around Europe.",
          prompt: "What is Madina doing from June?",
          options: ["working in a travel agency", "travelling around Europe", "studying tourism"], answer: 0,
          wrong: {
            1: { en: "That is only a hope for later: I'm hoping to…", ru: "Это только надежда на будущее: I'm hoping to…", uz: "Bu faqat keyingi umid: I'm hoping to…" },
          },
          hint: { en: "Listen for from June.", ru: "Обратите внимание на from June.", uz: "from June ga e’tibor bering." },
          why: { en: "I'm working in my uncle's travel agency from June: an arrangement. Europe is a hope.", ru: "I'm working in my uncle's travel agency from June — договорённость. Европа — лишь надежда.", uz: "I'm working in my uncle's travel agency from June — kelishuv. Yevropa esa faqat umid." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-listen-e4", kind: "listen", instr: LISTEN,
          say: "I might study tourism, but I haven't decided yet. Ask me again next year!",
          prompt: "How sure is Madina about studying tourism?",
          options: ["not sure", "completely sure", "she has already started"], answer: 0,
          hint: { en: "Listen for might and haven't decided.", ru: "Обратите внимание на might и haven't decided.", uz: "might va haven't decided ga e’tibor bering." },
          why: { en: "might + I haven't decided yet = only a possibility.", ru: "might + I haven't decided yet = только возможность.", uz: "might + I haven't decided yet = faqat ehtimol." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-listen-e5", kind: "listen", instr: LISTEN,
          say: "I'm moving to Samarkand with my family in August, because my dad has got a new job there.",
          prompt: "Why is Tom moving to Samarkand?",
          options: ["His dad has a new job there.", "He has a place at a college there.", "His friends live there."], answer: 0,
          hint: { en: "The reason comes after because.", ru: "Причина идёт после because.", uz: "Sabab because dan keyin keladi." },
          why: { en: "…because my dad has got a new job there.", ru: "…because my dad has got a new job there (потому что папа получил там работу).", uz: "…because my dad has got a new job there (chunki dadam u yerda ishga kirdi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-listen-e6", kind: "listen", instr: LISTEN,
          say: "I'm thinking of applying to a design college. The deadline is the first of October, so I've got time.",
          prompt: "When is the deadline for the design college?",
          options: ["the first of October", "the first of August", "the first of September"], answer: 0,
          hint: { en: "Listen for deadline.", ru: "Слушайте слово deadline.", uz: "deadline so‘ziga quloq soling." },
          why: { en: "The deadline is the first of October.", ru: "The deadline is the first of October — крайний срок первое октября.", uz: "The deadline is the first of October — oxirgi muddat birinchi oktyabr." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-listen-e7", kind: "match",
          instr: { en: "Match each person with their plan.", ru: "Соедините каждого человека с его планом.", uz: "Har bir odamni uning rejasi bilan moslang." },
          pairs: [
            { en: "Timur", m: { en: "has a fixed place at university", ru: "уже поступил в университет", uz: "universitetga allaqachon qabul qilingan" } },
            { en: "Madina", m: { en: "is going to take a gap year", ru: "возьмёт год перерыва", uz: "bir yil tanaffus oladi" } },
            { en: "Tom", m: { en: "is thinking of applying to a college", ru: "подумывает поступать в колледж", uz: "kollejga hujjat topshirishni o‘ylayapti" } },
            { en: "Ms Olga", m: { en: "asks the questions", ru: "задаёт вопросы", uz: "savollar beradi" } },
          ],
          hint: { en: "Who is sure, who is planning, who is only thinking?", ru: "Кто уверен, кто планирует, кто только подумывает?", uz: "Kimning ishonchi komil, kim rejalashtiryapti, kim faqat o‘ylayapti?" },
          why: { en: "Timur: it's all arranged. Madina: I'm going to take a gap year. Tom: I'm thinking of applying. Ms Olga is the teacher.", ru: "Тимур: it's all arranged. Мадина: I'm going to take a gap year. Том: I'm thinking of applying. Ольга — учительница.", uz: "Temur: it's all arranged. Madina: I'm going to take a gap year. Tom: I'm thinking of applying. Olga — o‘qituvchi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-listen-e8", kind: "listen", instr: LISTEN,
          say: "Some jobs are definitely going to change. Machines will probably do a lot of simple office work, like typing data.",
          prompt: "Which work will machines probably do?",
          options: ["simple office work", "teaching", "nursing"], answer: 0,
          hint: { en: "Listen for like typing data.", ru: "Обратите внимание на like typing data.", uz: "like typing data ga e’tibor bering." },
          why: { en: "Machines will probably do a lot of simple office work, like typing data.", ru: "Machines will probably do a lot of simple office work — простую офисную работу, например ввод данных.", uz: "Machines will probably do a lot of simple office work — oddiy ofis ishlari, masalan, ma’lumot kiritish." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-listen-e9", kind: "listen", instr: LISTEN,
          say: "Anything connected with health, especially care for older people, because people are living longer.",
          prompt: "Why will care for older people be in demand?",
          options: ["People are living longer.", "Machines can't do it.", "It is well paid."], answer: 0,
          hint: { en: "The reason comes after because.", ru: "Причина идёт после because.", uz: "Sabab because dan keyin keladi." },
          why: { en: "…because people are living longer, so there will be more older people who need care.", ru: "…because people are living longer — люди живут дольше, значит, пожилых, нуждающихся в уходе, станет больше.", uz: "…because people are living longer — odamlar uzoqroq yashaydi, demak g‘amxo‘rlikka muhtoj keksalar ko‘payadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-listen-e10", kind: "multi",
          instr: { en: "Choose ALL the areas that Rustam says will be in demand.", ru: "Выберите ВСЕ сферы, которые, по словам Рустама, будут востребованы.", uz: "Rustamning aytishicha, talab yuqori bo‘ladigan BARCHA sohalarni tanlang." },
          prompt: "Think about the podcast.",
          options: ["health", "green energy", "IT and data", "typing data", "tourism"], answer: [0, 1, 2],
          hint: { en: "Three areas. One of the wrong options is work for machines.", ru: "Три сферы. Один из неверных вариантов — работа для машин.", uz: "Uchta soha. Noto‘g‘ri variantlardan biri — mashinalar uchun ish." },
          why: { en: "Health, green energy, and IT and data. Typing data is work that machines will do; tourism was Madina's idea.", ru: "Здоровье, зелёная энергетика, IT и данные. Ввод данных будут делать машины, а туризм — идея Мадины.", uz: "Sog‘liq, yashil energetika, IT va ma’lumotlar. Ma’lumot kiritishni mashinalar bajaradi, turizm esa Madinaning g‘oyasi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-listen-e11", kind: "listen", instr: LISTEN,
          say: "Learn skills that machines can't easily copy: communication, teamwork and creative thinking.",
          prompt: "Which skills does Rustam recommend?",
          options: ["communication and teamwork", "typing fast", "driving"], answer: 0,
          hint: { en: "Skills that machines can't easily copy.", ru: "Навыки, которые машины не могут легко скопировать.", uz: "Mashinalar osonlikcha takrorlay olmaydigan ko‘nikmalar." },
          why: { en: "He lists communication, teamwork and creative thinking.", ru: "Он называет общение, работу в команде и творческое мышление.", uz: "U muloqot, jamoada ishlash va ijodiy fikrlashni sanab o‘tadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-listen-e12", kind: "fill",
          instr: { en: "Complete the sentence from the podcast with one word.", ru: "Дополните предложение из подкаста одним словом.", uz: "Podkastdagi gapni bitta so‘z bilan to‘ldiring." },
          prompt: "Some jobs are definitely ___ to change.",
          answer: ["going"],
          tr: { ru: "Некоторые профессии точно изменятся.", uz: "Ba’zi kasblar albatta o‘zgaradi." },
          hint: { en: "are … to + verb.", ru: "are … to + глагол.", uz: "are … to + fe’l." },
          why: { en: "be going to + verb: Some jobs are definitely going to change.", ru: "be going to + глагол: Some jobs are definitely going to change.", uz: "be going to + fe’l: Some jobs are definitely going to change." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-listen-e13", kind: "fill",
          instr: { en: "Complete the sentence from the podcast with one word.", ru: "Дополните предложение из подкаста одним словом.", uz: "Podkastdagi gapni bitta so‘z bilan to‘ldiring." },
          prompt: "In twenty years, many of you will be ___ jobs that don't exist today.",
          answer: ["doing"],
          tr: { ru: "Через двадцать лет многие из вас будут работать на должностях, которых сегодня не существует.", uz: "Yigirma yildan keyin ko‘pchiligingiz bugun mavjud bo‘lmagan kasblarda ishlayotgan bo‘lasiz." },
          hint: { en: "will be + -ing.", ru: "will be + -ing.", uz: "will be + -ing." },
          why: { en: "Future Continuous: will be doing jobs.", ru: "Future Continuous: will be doing jobs.", uz: "Future Continuous: will be doing jobs." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-listen-e14", kind: "fix", instr: FIX,
          sentence: "Machines will probably doing a lot of office work.", at: 3, answer: ["do"],
          hint: { en: "will + base verb.", ru: "will + начальная форма глагола.", uz: "will + fe’lning asosiy shakli." },
          why: { en: "After will (and probably) we use the base verb: will probably do.", ru: "После will (и probably) — начальная форма: will probably do.", uz: "Will (va probably) dan keyin fe’lning asosiy shakli: will probably do." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-listen-e15", kind: "order", instr: ORDER_Q,
          words: ["Which", "jobs", "will", "be", "in", "demand?"],
          tr: { ru: "Какие профессии будут востребованы?", uz: "Qaysi kasblarga talab yuqori bo‘ladi?" },
          hint: { en: "Which jobs is the subject: Which jobs + will …?", ru: "Which jobs — подлежащее: Which jobs + will …?", uz: "Which jobs — ega: Which jobs + will …?" },
          why: { en: "Which jobs will be in demand? The question word is the subject, so will comes straight after it.", ru: "Which jobs will be in demand? Вопросительное слово — подлежащее, поэтому will идёт сразу после него.", uz: "Which jobs will be in demand? So‘roq so‘zi ega vazifasida, shuning uchun will undan keyin darhol keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-listen-e16", kind: "dict", instr: DICT,
          say: "I'm going to take a gap year.",
          answer: ["I'm going to take a gap year.", "I am going to take a gap year."],
          hint: { en: "Seven words with I'm as two.", ru: "Семь слов, если считать I'm как два.", uz: "I'm ni ikki so‘z deb hisoblasangiz, yetti so‘z." },
          why: { en: "going to for a plan + the phrase take a gap year.", ru: "going to для плана + выражение take a gap year.", uz: "Reja uchun going to + take a gap year iborasi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-listen-e17", kind: "dict", instr: DICT,
          say: "People will always need people.",
          answer: ["People will always need people."],
          hint: { en: "always goes after will.", ru: "always стоит после will.", uz: "always will dan keyin keladi." },
          why: { en: "A confident prediction: People will always need people. Adverbs like always and probably go after will.", ru: "Уверенный прогноз: People will always need people. Наречия always и probably ставятся после will.", uz: "Ishonchli bashorat: People will always need people. always va probably kabi ravishlar will dan keyin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fut-listen-e18", kind: "dict", instr: DICT,
          say: "I'll be coming back to visit.",
          answer: ["I'll be coming back to visit.", "I will be coming back to visit."],
          hint: { en: "Future Continuous: will be + -ing.", ru: "Future Continuous: will be + -ing.", uz: "Future Continuous: will be + -ing." },
          why: { en: "Tom uses the Future Continuous for something that will happen as a normal part of his life: I'll be coming back to visit.", ru: "Том использует Future Continuous для того, что будет происходить естественным образом: I'll be coming back to visit.", uz: "Tom hayotining odatiy qismi sifatida bo‘ladigan narsa uchun Future Continuous ishlatadi: I'll be coming back to visit." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play. You are the student. Ms Olga asks about your plans. Read the student's lines aloud, then answer again with your own true plans. Show how sure you are.",
          ru: "Ролевая игра. Вы — ученик. Учительница Ольга спрашивает о ваших планах. Прочитайте реплики ученика вслух, затем ответьте снова, рассказав о своих настоящих планах. Покажите, насколько вы уверены.",
          uz: "Rolli o‘yin. Siz o‘quvchisiz. Olga opa rejalaringiz haqida so‘raydi. O‘quvchining gaplarini ovoz chiqarib o‘qing, keyin o‘zingizning haqiqiy rejalaringiz bilan qaytadan javob bering. Qanchalik ishonchingiz komilligini ko‘rsating.",
        },
        lines: [
          { who: "Ms Olga", voice: "f2", text: "What are your plans after school?", tr: { ru: "Какие у тебя планы после школы?", uz: "Maktabdan keyingi rejalaring qanday?" } },
          { who: "Student", voice: "m", text: "I'm going to apply to a university in Tashkent. I'd like to study IT.", tr: { ru: "Я собираюсь поступать в университет в Ташкенте. Хочу изучать IT.", uz: "Toshkentdagi universitetga hujjat topshirmoqchiman. IT ni o‘rganmoqchiman." } },
          { who: "Ms Olga", voice: "f2", text: "And if you don't get a place?", tr: { ru: "А если не поступишь?", uz: "Agar qabul qilinmasang-chi?" } },
          { who: "Student", voice: "m", text: "I might take a gap year and work. I haven't decided yet.", tr: { ru: "Может быть, возьму год перерыва и поработаю. Я ещё не решил.", uz: "Balki bir yil tanaffus olib, ishlarman. Hali qaror qilmadim." } },
          { who: "Ms Olga", voice: "f2", text: "Which jobs do you think will be in demand?", tr: { ru: "Какие профессии, по-твоему, будут востребованы?", uz: "Sening fikringcha, qaysi kasblarga talab yuqori bo‘ladi?" } },
          { who: "Student", voice: "m", text: "I think IT and green energy will be in demand. I don't think robots will replace teachers.", tr: { ru: "Думаю, IT и зелёная энергетика будут востребованы. Я не думаю, что роботы заменят учителей.", uz: "Menimcha, IT va yashil energetikaga talab yuqori bo‘ladi. Robotlar o‘qituvchilarning o‘rnini bosadi deb o‘ylamayman." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write a short answer for the Next Steps podcast website (100+ words). What are your plans after school, and how sure are you? Which job do you think will be in demand in your country in twenty years, and why?",
          ru: "Напишите короткий ответ для сайта подкаста Next Steps (от 100 слов). Какие у вас планы после школы и насколько вы в них уверены? Какая профессия, по-вашему, будет востребована в вашей стране через двадцать лет и почему?",
          uz: "Next Steps podkasti sayti uchun qisqa javob yozing (100+ so‘z). Maktabdan keyingi rejalaringiz qanday va ularga qanchalik ishonchingiz komil? Sizningcha, yigirma yildan keyin mamlakatingizda qaysi kasbga talab yuqori bo‘ladi va nima uchun?",
        },
        tips: [
          { en: "Mix certainty: I'm going to… / I'm hoping to… / I might…", ru: "Сочетайте разную степень уверенности: I'm going to… / I'm hoping to… / I might…", uz: "Turli ishonch darajalarini aralashtiring: I'm going to… / I'm hoping to… / I might…" },
          { en: "Give a reason for your prediction with because.", ru: "Объясните свой прогноз с помощью because.", uz: "Bashoratingiz sababini because bilan tushuntiring." },
          { en: "Use the new words: apply for / to, gap year, degree, in demand, skill.", ru: "Используйте новые слова: apply for / to, gap year, degree, in demand, skill.", uz: "Yangi so‘zlardan foydalaning: apply for / to, gap year, degree, in demand, skill." },
        ],
        model: "Hi, I'm Dilnoza from Namangan. I'm finishing school next summer, and I'm going to apply to a university in Tashkent. I'd like to get a degree in engineering, because I love maths and physics. If I don't get a place, I might take a gap year and work in my father's workshop. I'm also hoping to improve my English, so I'm thinking of doing a summer course. In my opinion, engineers who understand green energy will be in great demand in Uzbekistan in twenty years, because the country is building a lot of solar power stations. I don't think machines will replace engineers, but we will need new skills.",
        modelTr: {
          ru: "Привет, я Дильноза из Намангана. Следующим летом я заканчиваю школу и собираюсь поступать в университет в Ташкенте. Я хотела бы получить инженерное образование, потому что люблю математику и физику. Если не поступлю, то, может быть, возьму год перерыва и поработаю в мастерской отца. Ещё я надеюсь улучшить свой английский, поэтому подумываю о летних курсах. По-моему, через двадцать лет в Узбекистане будут очень востребованы инженеры, разбирающиеся в зелёной энергетике, потому что в стране строят много солнечных электростанций. Я не думаю, что машины заменят инженеров, но нам понадобятся новые навыки.",
          uz: "Salom, men Namanganlik Dilnozaman. Kelasi yoz maktabni tamomlayman va Toshkentdagi universitetga hujjat topshirmoqchiman. Muhandislik bo‘yicha diplom olishni xohlayman, chunki matematika va fizikani yaxshi ko‘raman. Agar qabul qilinmasam, balki bir yil tanaffus olib, otamning ustaxonasida ishlarman. Ingliz tilimni ham yaxshilashga umid qilyapman, shuning uchun yozgi kursda o‘qishni o‘ylayapman. Menimcha, yigirma yildan keyin O‘zbekistonda yashil energetikani tushunadigan muhandislarga talab juda yuqori bo‘ladi, chunki mamlakatda ko‘plab quyosh elektr stansiyalari qurilyapti. Mashinalar muhandislarning o‘rnini bosadi deb o‘ylamayman, lekin bizga yangi ko‘nikmalar kerak bo‘ladi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-fut-listen-q1", kind: "listen", instr: LISTEN,
        say: "I've got a place at the university in Bukhara. Everything's arranged, and I'm starting in September.",
        prompt: "How sure is the speaker?",
        options: ["completely sure", "not sure at all", "she is only thinking about it"], answer: 0,
        hint: { en: "Listen for Everything's arranged.", ru: "Обратите внимание на Everything's arranged.", uz: "Everything's arranged ga e’tibor bering." },
        why: { en: "I've got a place + everything's arranged + I'm starting = a fixed plan.", ru: "I've got a place + everything's arranged + I'm starting = твёрдый план.", uz: "I've got a place + everything's arranged + I'm starting = aniq reja." },
      },
      {
        id: "b1-fut-listen-q2", kind: "listen", instr: LISTEN,
        say: "I'm not sure what I'm going to do. I might work for a year, or I might go straight to college.",
        prompt: "What has the speaker decided?",
        options: ["nothing yet", "to work for a year", "to go to college"], answer: 0,
        hint: { en: "Two options with might.", ru: "Два варианта с might.", uz: "might bilan ikkita variant." },
        why: { en: "I'm not sure + might … or might … = not decided.", ru: "I'm not sure + might … or might … = ещё не решено.", uz: "I'm not sure + might … or might … = hali hal qilinmagan." },
      },
      {
        id: "b1-fut-listen-q3", kind: "fix", instr: FIX,
        sentence: "I'm going to make a gap year after school.", at: 3, answer: ["take", "have"],
        hint: { en: "Which verb goes with gap year?", ru: "Какой глагол сочетается с gap year?", uz: "gap year bilan qaysi fe’l ishlatiladi?" },
        why: { en: "The fixed phrase is take a gap year (have a gap year is also possible), not make.", ru: "Устойчивое выражение — take a gap year (можно и have a gap year), но не make.", uz: "Turg‘un ibora — take a gap year (have a gap year ham mumkin), make emas." },
      },
      {
        id: "b1-fut-listen-q4", kind: "mc", instr: CHOOSE,
        prompt: "My sister is going to apply ___ a job at the bank.",
        options: ["for", "to", "on"], answer: 0,
        hint: { en: "a job → which preposition?", ru: "a job → какой предлог?", uz: "a job → qaysi predlog?" },
        why: { en: "apply FOR a job; apply TO a university or company.", ru: "apply FOR a job; apply TO a university или company.", uz: "apply FOR a job; apply TO a university yoki company." },
      },
      {
        id: "b1-fut-listen-q5", kind: "dict", instr: DICT,
        say: "Which jobs will be in demand?",
        answer: ["Which jobs will be in demand?"],
        hint: { en: "A question, six words.", ru: "Вопрос из шести слов.", uz: "Olti so‘zli savol." },
        why: { en: "Which jobs will be in demand? = Какие профессии будут востребованы? / Qaysi kasblarga talab yuqori bo‘ladi?", ru: "Which jobs will be in demand? — Какие профессии будут востребованы?", uz: "Which jobs will be in demand? — Qaysi kasblarga talab yuqori bo‘ladi?" },
      },
    ],
  },
  {
    id: "b1-pred-write", level: "b1", unit: "b1-u4", title: "Writing: life in 2050",
    mins: 25, skills: ["writing", "reading", "grammar"],
    goal: {
      en: "You will be able to write a clear article with predictions about the future, show how sure you are (will definitely, is likely to, may well, might, I doubt…) and organise your ideas into paragraphs with linking words.",
      ru: "Вы научитесь писать связную статью с прогнозами о будущем, показывать степень своей уверенности (will definitely, is likely to, may well, might, I doubt…) и делить текст на абзацы со словами-связками.",
      uz: "Siz kelajak haqidagi bashoratlar bilan aniq maqola yozishni, ishonch darajangizni ko‘rsatishni (will definitely, is likely to, may well, might, I doubt…) va fikrlaringizni bog‘lovchi so‘zlar yordamida xatboshilarga ajratishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How sure are you? The language of prediction", ru: "Насколько вы уверены? Язык прогнозов", uz: "Ishonchingiz qanchalik? Bashorat tili" },
        body: {
          en: "Good writers don't say that everything will happen. They show how sure they are. Nobody knows the future, so a careful writer uses a range of expressions from very sure to very unsure. Watch the word order: adverbs come AFTER will but BEFORE won't (It will probably rain. It probably won't rain). Likely is an adjective, so we say is likely to + verb. I doubt (that) + will is a polite way to say you think something will not happen.",
          ru: "Хорошие авторы не утверждают, что всё обязательно произойдёт. Они показывают, насколько уверены. Будущего никто не знает, поэтому внимательный автор использует целый ряд выражений — от «точно» до «вряд ли». Следите за порядком слов: наречия ставятся ПОСЛЕ will, но ПЕРЕД won't (It will probably rain. It probably won't rain). Likely — прилагательное, поэтому говорят is likely to + глагол. I doubt (that) + will — вежливый способ сказать, что, по-вашему, что-то не произойдёт.",
          uz: "Yaxshi muallif hamma narsa albatta sodir bo‘ladi demaydi. U qanchalik ishonchi komilligini ko‘rsatadi. Kelajakni hech kim bilmaydi, shuning uchun e’tiborli muallif «aniq» dan «gumon» gacha bo‘lgan turli iboralardan foydalanadi. So‘z tartibiga e’tibor bering: ravishlar will dan KEYIN, lekin won't dan OLDIN keladi (It will probably rain. It probably won't rain). Likely — sifat, shuning uchun is likely to + fe’l deyiladi. I doubt (that) + will — biror narsa bo‘lmaydi deb o‘ylashingizni xushmuomalalik bilan aytish usuli.",
        },
        rules: [
          {
            en: "Almost 100%: will definitely / will certainly · definitely won't: Most cars will definitely be electric.",
            ru: "Почти 100%: will definitely / will certainly · definitely won't: Most cars will definitely be electric.",
            uz: "Deyarli 100%: will definitely / will certainly · definitely won't: Most cars will definitely be electric.",
          },
          {
            en: "Probably (about 70–80%): will probably · is / are likely to · may well · probably won't · is unlikely to: Cities are likely to grow.",
            ru: "Вероятно (около 70–80%): will probably · is / are likely to · may well · probably won't · is unlikely to: Cities are likely to grow.",
            uz: "Ehtimol (taxminan 70–80%): will probably · is / are likely to · may well · probably won't · is unlikely to: Cities are likely to grow.",
          },
          {
            en: "Maybe (about 50%): might / may / could + base verb: Water may become more expensive.",
            ru: "Может быть (около 50%): might / may / could + глагол: Water may become more expensive.",
            uz: "Balki (taxminan 50%): might / may / could + fe’l: Water may become more expensive.",
          },
          {
            en: "Probably not: I doubt (that) … will · I don't think … will: I doubt that people will live on Mars. (NOT I doubt that people won't…)",
            ru: "Вряд ли: I doubt (that) … will · I don't think … will: I doubt that people will live on Mars. (НЕ I doubt that people won't…)",
            uz: "Gumon: I doubt (that) … will · I don't think … will: I doubt that people will live on Mars. (I doubt that people won't… — XATO)",
          },
        ],
        pattern: "will definitely > will probably / is likely to / may well > might / could > is unlikely to / I doubt … will > definitely won't",
      },
      {
        t: "explain",
        head: { en: "Planning and organising an article", ru: "Как спланировать и выстроить статью", uz: "Maqolani qanday rejalashtirish va tuzish kerak" },
        body: {
          en: "An article for a school magazine should be interesting to read, not just correct. Give it a title, start with a question to the reader, and write one paragraph for each area (for example homes, transport, work and school). Include both hopes and worries, and finish with your opinion. Use the Future Continuous to paint a picture: In 2050 we'll be working from home. Before you write, make a quick plan: four or five paragraphs, two or three predictions in each.",
          ru: "Статья для школьного журнала должна быть интересной, а не только правильной. Дайте ей заголовок, начните с вопроса к читателю и напишите по одному абзацу на каждую тему (например, дом, транспорт, работа и учёба). Расскажите и о надеждах, и о тревогах, а в конце выскажите своё мнение. Используйте Future Continuous, чтобы нарисовать картину: In 2050 we'll be working from home. Перед тем как писать, составьте короткий план: четыре-пять абзацев, по два-три прогноза в каждом.",
          uz: "Maktab jurnali uchun maqola nafaqat to‘g‘ri, balki o‘qishga qiziqarli ham bo‘lishi kerak. Unga sarlavha qo‘ying, o‘quvchiga savol bilan boshlang va har bir mavzu uchun bittadan xatboshi yozing (masalan, uy, transport, ish va o‘qish). Umidlar haqida ham, xavotirlar haqida ham yozing, oxirida esa fikringizni bildiring. Manzarani chizish uchun Future Continuous dan foydalaning: In 2050 we'll be working from home. Yozishdan oldin qisqa reja tuzing: to‘rt-besh xatboshi, har birida ikki-uchta bashorat.",
        },
        rules: [
          {
            en: "Introduction: a question to the reader: Have you ever wondered what life will be like in 2050?",
            ru: "Вступление: вопрос к читателю: Have you ever wondered what life will be like in 2050?",
            uz: "Kirish: o‘quvchiga savol: Have you ever wondered what life will be like in 2050?",
          },
          {
            en: "Start and add points: First of all, … · What is more, … · Also, …",
            ru: "Начать и добавить мысль: First of all, … (Прежде всего) · What is more, … (Более того) · Also, … (Также)",
            uz: "Boshlash va fikr qo‘shish: First of all, … (Avvalo) · What is more, … (Bundan tashqari) · Also, … (Shuningdek)",
          },
          {
            en: "Contrast: However, … · On the other hand, … · Of course, there are worries.",
            ru: "Противопоставление: However, … (Однако) · On the other hand, … (С другой стороны) · Of course, there are worries. (Конечно, есть и опасения.)",
            uz: "Qarama-qarshilik: However, … (Biroq) · On the other hand, … (Boshqa tomondan) · Of course, there are worries. (Albatta, xavotirlar ham bor.)",
          },
          {
            en: "Conclusion: All in all, … · In my opinion, … · I hope that … will …",
            ru: "Заключение: All in all, … (В целом) · In my opinion, … (По-моему) · I hope that … will …",
            uz: "Xulosa: All in all, … (Umuman olganda) · In my opinion, … (Menimcha) · I hope that … will …",
          },
        ],
        pattern: "Title → question → 2–3 topic paragraphs (+ hopes and worries) → opinion",
      },
      {
        t: "examples",
        items: [
          { en: "Most cars will almost certainly be electric.", tr: { ru: "Большинство машин почти наверняка будут электрическими.", uz: "Aksariyat mashinalar deyarli albatta elektr bilan yuradi." }, hl: "will almost certainly" },
          {
            en: "Robots will probably do most of the cleaning.", tr: { ru: "Роботы, вероятно, будут делать бо́льшую часть уборки.", uz: "Tozalash ishlarining ko‘p qismini ehtimol robotlar bajaradi." }, hl: "will probably",
            note: { en: "probably comes after will.", ru: "probably стоит после will.", uz: "probably will dan keyin keladi." },
          },
          {
            en: "People probably won't need a passport to travel.", tr: { ru: "Людям, вероятно, не понадобится паспорт для поездок.", uz: "Sayohat qilish uchun odamlarga ehtimol pasport kerak bo‘lmaydi." }, hl: "probably won't",
            note: { en: "probably comes before won't.", ru: "probably стоит перед won't.", uz: "probably won't dan oldin keladi." },
          },
          { en: "Cities are likely to become even more crowded.", tr: { ru: "Города, скорее всего, станут ещё более многолюдными.", uz: "Shaharlar yanada gavjum bo‘lishi ehtimoli katta." }, hl: "are likely to become" },
          { en: "Your fridge may well order milk before it runs out.", tr: { ru: "Вполне возможно, что холодильник будет сам заказывать молоко, прежде чем оно закончится.", uz: "Muzlatgichingiz sut tugashidan oldin o‘zi buyurtma berishi juda mumkin." }, hl: "may well order" },
          { en: "Driverless taxis might be common in Tashkent.", tr: { ru: "Возможно, беспилотные такси станут обычным делом в Ташкенте.", uz: "Toshkentda haydovchisiz taksilar odatiy holga aylanishi mumkin." }, hl: "might be" },
          { en: "Water could become more expensive in Central Asia.", tr: { ru: "Вода может подорожать в Центральной Азии.", uz: "Markaziy Osiyoda suv qimmatlashishi mumkin." }, hl: "could become" },
          { en: "Real teachers are unlikely to disappear.", tr: { ru: "Вряд ли настоящие учителя исчезнут.", uz: "Haqiqiy o‘qituvchilar yo‘qolib ketishi ehtimoldan yiroq." }, hl: "are unlikely to disappear" },
          {
            en: "I doubt that robots will cook plov as well as my grandmother.", tr: { ru: "Сомневаюсь, что роботы будут готовить плов так же хорошо, как моя бабушка.", uz: "Robotlar buvim kabi mazali osh pishirishiga shubha qilaman." }, hl: "I doubt that",
            note: { en: "After I doubt, use a positive verb (will), not won't.", ru: "После I doubt — утвердительная форма (will), а не won't.", uz: "I doubt dan keyin won't emas, bo‘lishli shakl (will) keladi." },
          },
          { en: "In 2050 many people will be working from home.", tr: { ru: "В 2050 году многие люди будут работать из дома.", uz: "2050-yilda ko‘p odamlar uydan ishlayotgan bo‘ladi." }, hl: "will be working" },
          { en: "All in all, life will be more comfortable, but not easier in every way.", tr: { ru: "В целом жизнь станет комфортнее, но не во всём легче.", uz: "Umuman olganda, hayot qulayroq bo‘ladi, lekin har jihatdan osonroq emas." }, hl: "All in all" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "predict", ipa: "/prɪˈdɪkt/", pos: "verb",
            def: { en: "to say what you think will happen in the future", ru: "сказать, что, по-вашему, произойдёт в будущем", uz: "kelajakda nima bo‘lishini aytmoq" },
            tr: { ru: "предсказывать", uz: "bashorat qilmoq" },
            ex: "Scientists predict that summers will get hotter.",
            exTr: { ru: "Учёные предсказывают, что лето станет жарче.", uz: "Olimlar yoz yanada issiq bo‘lishini bashorat qilmoqda." },
          },
          {
            w: "likely", ipa: "/ˈlaɪ.kli/", pos: "adjective",
            def: { en: "probably going to happen", ru: "вероятный, который, скорее всего, произойдёт", uz: "sodir bo‘lishi ehtimoli katta" },
            tr: { ru: "вероятный", uz: "ehtimoli katta" },
            ex: "Prices are likely to go up next year.",
            exTr: { ru: "В следующем году цены, скорее всего, вырастут.", uz: "Kelasi yil narxlar oshishi ehtimoli katta." },
          },
          {
            w: "unlikely", ipa: "/ʌnˈlaɪ.kli/", pos: "adjective",
            def: { en: "probably not going to happen", ru: "маловероятный", uz: "sodir bo‘lishi ehtimoli kam" },
            tr: { ru: "маловероятный", uz: "ehtimoli kam" },
            ex: "It's unlikely to snow in Tashkent in April.",
            exTr: { ru: "Вряд ли в апреле в Ташкенте пойдёт снег.", uz: "Aprelda Toshkentda qor yog‘ishi ehtimoli kam." },
          },
          {
            w: "doubt", ipa: "/daʊt/", pos: "verb",
            def: { en: "to think that something is probably not true or will probably not happen", ru: "думать, что что-то вряд ли правда или вряд ли произойдёт", uz: "biror narsa ehtimol rost emas yoki sodir bo‘lmaydi deb o‘ylamoq" },
            tr: { ru: "сомневаться", uz: "shubha qilmoq" },
            ex: "I doubt that we'll have flying cars by 2050.",
            exTr: { ru: "Сомневаюсь, что к 2050 году у нас будут летающие машины.", uz: "2050-yilgacha uchar mashinalarimiz bo‘lishiga shubha qilaman." },
          },
          {
            w: "population", ipa: "/ˌpɒp.jəˈleɪ.ʃən/", pos: "noun",
            def: { en: "the number of people who live in a place", ru: "количество людей, живущих в каком-то месте", uz: "biror joyda yashovchi odamlar soni" },
            tr: { ru: "население", uz: "aholi" },
            ex: "The population of Tashkent is growing every year.",
            exTr: { ru: "Население Ташкента растёт каждый год.", uz: "Toshkent aholisi har yili o‘sib bormoqda." },
          },
          {
            w: "climate change", ipa: "/ˈklaɪ.mət ˌtʃeɪndʒ/", pos: "noun",
            def: { en: "changes in the Earth's weather, especially the planet getting warmer", ru: "изменения погоды на Земле, особенно потепление", uz: "Yer ob-havosidagi o‘zgarishlar, ayniqsa sayyoraning isishi" },
            tr: { ru: "изменение климата", uz: "iqlim o‘zgarishi" },
            ex: "Climate change is likely to bring more hot days.",
            exTr: { ru: "Изменение климата, скорее всего, принесёт больше жарких дней.", uz: "Iqlim o‘zgarishi ko‘proq issiq kunlar olib kelishi ehtimoli katta." },
          },
          {
            w: "renewable", ipa: "/rɪˈnjuː.ə.bəl/", pos: "adjective",
            def: { en: "(of energy) coming from the sun, wind or water, so it never runs out", ru: "(об энергии) получаемый от солнца, ветра или воды и поэтому неисчерпаемый", uz: "(energiya haqida) quyosh, shamol yoki suvdan olinadigan, shuning uchun tugamaydigan" },
            tr: { ru: "возобновляемый", uz: "qayta tiklanadigan" },
            ex: "Most of our electricity may well come from renewable energy.",
            exTr: { ru: "Вполне возможно, что бо́льшая часть нашего электричества будет из возобновляемых источников.", uz: "Elektr energiyamizning ko‘p qismi qayta tiklanadigan manbalardan olinishi juda mumkin." },
          },
          {
            w: "driverless", ipa: "/ˈdraɪ.və.ləs/", pos: "adjective",
            def: { en: "(of a vehicle) able to drive itself without a person", ru: "(о транспорте) способный ехать сам, без водителя", uz: "(transport haqida) haydovchisiz o‘zi yura oladigan" },
            tr: { ru: "беспилотный", uz: "haydovchisiz" },
            ex: "Driverless buses might be common in ten years.",
            exTr: { ru: "Через десять лет беспилотные автобусы, возможно, станут обычным делом.", uz: "O‘n yildan keyin haydovchisiz avtobuslar odatiy holga aylanishi mumkin." },
          },
          {
            w: "crowded", ipa: "/ˈkraʊ.dɪd/", pos: "adjective",
            def: { en: "full of people", ru: "полный людей", uz: "odamlar bilan to‘la" },
            tr: { ru: "переполненный, многолюдный", uz: "gavjum" },
            ex: "The metro is very crowded in the morning.",
            exTr: { ru: "Утром в метро очень много людей.", uz: "Ertalab metro juda gavjum bo‘ladi." },
          },
          {
            w: "affordable", ipa: "/əˈfɔː.də.bəl/", pos: "adjective",
            def: { en: "cheap enough for most people to buy", ru: "достаточно дешёвый, чтобы большинство могло купить", uz: "ko‘pchilik sotib ola oladigan darajada arzon" },
            tr: { ru: "доступный по цене", uz: "hamyonbop" },
            ex: "Electric cars will probably become more affordable.",
            exTr: { ru: "Электромобили, вероятно, станут доступнее.", uz: "Elektromobillar ehtimol hamyonboproq bo‘ladi." },
          },
          {
            w: "virtual", ipa: "/ˈvɜː.tʃu.əl/", pos: "adjective",
            def: { en: "made by computers, not existing in the real world", ru: "созданный компьютером, не существующий в реальном мире", uz: "kompyuter yaratgan, haqiqiy dunyoda mavjud bo‘lmagan" },
            tr: { ru: "виртуальный", uz: "virtual" },
            ex: "Students might visit museums on virtual trips.",
            exTr: { ru: "Возможно, школьники будут посещать музеи в виртуальных поездках.", uz: "O‘quvchilar muzeylarga virtual sayohatlar orqali borishlari mumkin." },
          },
        ],
      },
      {
        t: "reading", title: "Life in 2050: what will change?",
        text: "Have you ever wondered what your life will be like when you are forty? In 2050, many things will probably be very different, but some things will definitely stay the same.\n\nFirst of all, let's think about our homes. Smart homes are likely to be normal: your fridge may well order milk before it runs out, and robots will probably do most of the cleaning. However, I doubt that robots will cook plov as well as my grandmother!\n\nTransport will change too. Most cars will almost certainly be electric, and driverless taxis might be common in big cities like Tashkent and Moscow. Cities are likely to become even more crowded, because the world's population is growing. On the other hand, fast trains could make it easy to live in a small town and work in the capital.\n\nWhat about work and school? Many people will be working from home, at least a few days a week. Students might study with virtual teachers, but I don't think real teachers will disappear. We will always need someone who believes in us.\n\nOf course, there are worries. Climate change is likely to bring hotter summers, and water may become more expensive in Central Asia. We will need to use renewable energy and save water much more carefully than we do today.\n\nAll in all, I think life in 2050 will be more comfortable, but it won't be easier in every way. The future isn't fixed: what we do today will decide what kind of world we will be living in tomorrow.\n\nMadina Yusupova, 16, Tashkent",
        tr: {
          ru: "Вы когда-нибудь задумывались, какой будет ваша жизнь, когда вам будет сорок? В 2050 году многое, вероятно, будет совсем другим, но кое-что точно останется прежним.\n\nПрежде всего давайте подумаем о наших домах. «Умные» дома, скорее всего, станут нормой: вполне возможно, что холодильник будет сам заказывать молоко, прежде чем оно закончится, а роботы, вероятно, будут делать бо́льшую часть уборки. Однако я сомневаюсь, что роботы будут готовить плов так же хорошо, как моя бабушка!\n\nТранспорт тоже изменится. Большинство машин почти наверняка будут электрическими, а беспилотные такси, возможно, станут обычным делом в больших городах, таких как Ташкент и Москва. Города, скорее всего, станут ещё более многолюдными, потому что население мира растёт. С другой стороны, скоростные поезда могут позволить жить в маленьком городе и работать в столице.\n\nА как насчёт работы и учёбы? Многие люди будут работать из дома хотя бы несколько дней в неделю. Возможно, школьники будут заниматься с виртуальными учителями, но я не думаю, что настоящие учителя исчезнут. Нам всегда будет нужен кто-то, кто в нас верит.\n\nКонечно, есть и опасения. Изменение климата, скорее всего, принесёт более жаркое лето, а вода в Центральной Азии может подорожать. Нам нужно будет использовать возобновляемую энергию и беречь воду гораздо внимательнее, чем сегодня.\n\nВ целом, я думаю, жизнь в 2050 году будет комфортнее, но не во всём легче. Будущее не предопределено: то, что мы делаем сегодня, решит, в каком мире мы будем жить завтра.\n\nМадина Юсупова, 16 лет, Ташкент",
          uz: "Qirq yoshga kirganingizda hayotingiz qanday bo‘lishi haqida hech o‘ylab ko‘rganmisiz? 2050-yilda ko‘p narsalar ehtimol butunlay boshqacha bo‘ladi, lekin ba’zi narsalar albatta o‘zgarmay qoladi.\n\nAvvalo, uylarimiz haqida o‘ylab ko‘raylik. «Aqlli» uylar odatiy holga aylanishi ehtimoli katta: muzlatgichingiz sut tugashidan oldin o‘zi buyurtma berishi juda mumkin, tozalash ishlarining ko‘p qismini esa ehtimol robotlar bajaradi. Biroq robotlar buvim kabi mazali osh pishirishiga shubha qilaman!\n\nTransport ham o‘zgaradi. Aksariyat mashinalar deyarli albatta elektr bilan yuradi, Toshkent va Moskva kabi katta shaharlarda esa haydovchisiz taksilar odatiy holga aylanishi mumkin. Shaharlar yanada gavjum bo‘lishi ehtimoli katta, chunki dunyo aholisi o‘sib bormoqda. Boshqa tomondan, tezyurar poyezdlar kichik shaharda yashab, poytaxtda ishlashni osonlashtirishi mumkin.\n\nIsh va o‘qish-chi? Ko‘p odamlar haftasiga hech bo‘lmaganda bir necha kun uydan ishlayotgan bo‘ladi. O‘quvchilar virtual o‘qituvchilar bilan o‘qishlari mumkin, lekin haqiqiy o‘qituvchilar yo‘qolib ketadi deb o‘ylamayman. Bizga doim bizga ishonadigan inson kerak bo‘ladi.\n\nAlbatta, xavotirlar ham bor. Iqlim o‘zgarishi yanada issiq yozlarni olib kelishi ehtimoli katta, Markaziy Osiyoda esa suv qimmatlashishi mumkin. Biz qayta tiklanadigan energiyadan foydalanishimiz va suvni bugungidan ancha ehtiyotkorlik bilan tejashimiz kerak bo‘ladi.\n\nUmuman olganda, menimcha, 2050-yilda hayot qulayroq bo‘ladi, lekin har jihatdan osonroq bo‘lmaydi. Kelajak oldindan belgilanmagan: bugun nima qilishimiz ertaga qanday dunyoda yashashimizni hal qiladi.\n\nMadina Yusupova, 16 yosh, Toshkent",
        },
        note: {
          en: "Notice the structure: a question in the introduction, one paragraph per topic (homes, transport, work and school, worries), and the writer's opinion at the end. Find all the expressions of certainty.",
          ru: "Обратите внимание на структуру: вопрос во вступлении, по одному абзацу на тему (дом, транспорт, работа и учёба, опасения) и мнение автора в конце. Найдите все выражения степени уверенности.",
          uz: "Tuzilishga e’tibor bering: kirishda savol, har bir mavzuga bittadan xatboshi (uy, transport, ish va o‘qish, xavotirlar) va oxirida muallifning fikri. Ishonch darajasini bildiruvchi barcha iboralarni toping.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "People will probably to live longer.", right: "People will probably live longer.",
            why: { en: "will (and probably) + base verb, with no to.", ru: "will (и probably) + глагол без to.", uz: "will (va probably) + to siz fe’l." },
          },
          {
            wrong: "Cities are likely become more crowded.", right: "Cities are likely to become more crowded.",
            why: { en: "be likely to + verb: don't forget to.", ru: "be likely to + глагол: не забывайте to.", uz: "be likely to + fe’l: to ni unutmang." },
          },
          {
            wrong: "It will rain probably tomorrow.", right: "It will probably rain tomorrow.",
            why: { en: "probably, definitely and certainly go between will and the verb.", ru: "probably, definitely и certainly ставятся между will и глаголом.", uz: "probably, definitely va certainly will bilan fe’l orasida turadi." },
          },
          {
            wrong: "I doubt that people won't live on Mars.", right: "I doubt that people will live on Mars.",
            why: { en: "doubt already has a negative meaning, so use will, not won't.", ru: "doubt уже имеет отрицательное значение, поэтому нужен will, а не won't.", uz: "doubt o‘zi inkor ma’noga ega, shuning uchun won't emas, will kerak." },
          },
          {
            wrong: "In 2050 I will be 40 years.", right: "In 2050 I will be 40 (years old).",
            why: { en: "Russian «мне будет 40 лет» and Uzbek «40 yoshda bo‘laman»: in English say I'll be 40 or I'll be 40 years old, not 40 years.", ru: "«Мне будет 40 лет» по-английски — I'll be 40 или I'll be 40 years old, но не 40 years.", uz: "«40 yoshda bo‘laman» inglizcha — I'll be 40 yoki I'll be 40 years old, 40 years emas." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-pred-write-e1", kind: "mc",
          instr: { en: "Read the article and choose the best answer.", ru: "Прочитайте статью и выберите лучший ответ.", uz: "Maqolani o‘qing va eng yaxshi javobni tanlang." },
          prompt: "What is the writer's main message?",
          options: ["Life will be more comfortable, but we must act now to protect the future.", "Robots will do everything, so people won't need to work.", "Nothing important will change before 2050."], answer: 0,
          hint: { en: "Read the last paragraph again.", ru: "Перечитайте последний абзац.", uz: "Oxirgi xatboshini qayta o‘qing." },
          why: { en: "The conclusion says life will be more comfortable but not easier in every way, and what we do today will decide the future.", ru: "В заключении сказано, что жизнь станет комфортнее, но не во всём легче, и то, что мы делаем сегодня, определит будущее.", uz: "Xulosada hayot qulayroq bo‘lishi, lekin har jihatdan osonroq emasligi va bugungi ishlarimiz kelajakni belgilashi aytilgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pred-write-e2", kind: "mc",
          instr: { en: "Read the article and choose the best answer.", ru: "Прочитайте статью и выберите лучший ответ.", uz: "Maqolani o‘qing va eng yaxshi javobni tanlang." },
          prompt: "Why does the writer think cities will become more crowded?",
          options: ["The world's population is growing.", "Fast trains are too expensive.", "People will stop working from home."], answer: 0,
          hint: { en: "Look for because in the transport paragraph.", ru: "Найдите because в абзаце о транспорте.", uz: "Transport haqidagi xatboshida because ni toping." },
          why: { en: "…because the world's population is growing.", ru: "…because the world's population is growing — потому что население мира растёт.", uz: "…because the world's population is growing — chunki dunyo aholisi o‘sib bormoqda." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pred-write-e3", kind: "multi",
          instr: { en: "Choose ALL the predictions the writer makes.", ru: "Выберите ВСЕ прогнозы, которые делает автор.", uz: "Muallif qilgan BARCHA bashoratlarni tanlang." },
          prompt: "According to the article…",
          options: ["Most cars will be electric.", "Cities will become more crowded.", "Real teachers will disappear.", "Summers will be hotter.", "Robots will cook better plov than grandmothers."], answer: [0, 1, 3],
          hint: { en: "Two options say the opposite of the article.", ru: "Два варианта противоречат статье.", uz: "Ikki variant maqolaga zid." },
          why: { en: "The writer doesn't think real teachers will disappear, and doubts that robots will cook plov as well as her grandmother.", ru: "Автор не думает, что настоящие учителя исчезнут, и сомневается, что роботы будут готовить плов так же хорошо, как её бабушка.", uz: "Muallif haqiqiy o‘qituvchilar yo‘qoladi deb o‘ylamaydi va robotlar buvisi kabi osh pishirishiga shubha qiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pred-write-e4", kind: "match",
          instr: { en: "Match each expression with how sure the writer is.", ru: "Соедините каждое выражение со степенью уверенности автора.", uz: "Har bir iborani muallifning ishonch darajasi bilan moslang." },
          pairs: [
            { en: "will definitely", m: { en: "almost 100% sure", ru: "почти на 100% уверен", uz: "deyarli 100% ishonch" } },
            { en: "is likely to", m: { en: "probably (about 75%)", ru: "вероятно (около 75%)", uz: "ehtimol (taxminan 75%)" } },
            { en: "might", m: { en: "maybe (about 50%)", ru: "может быть (около 50%)", uz: "balki (taxminan 50%)" } },
            { en: "I doubt that … will", m: { en: "probably not", ru: "вряд ли", uz: "gumon" } },
            { en: "definitely won't", m: { en: "almost 0%", ru: "почти 0%", uz: "deyarli 0%" } },
          ],
          hint: { en: "Order them from most sure to least sure.", ru: "Расположите их от самой сильной уверенности к самой слабой.", uz: "Ularni eng ishonchlidan eng kam ishonchligacha tartiblang." },
          why: { en: "will definitely > is likely to > might > I doubt … will > definitely won't.", ru: "will definitely > is likely to > might > I doubt … will > definitely won't.", uz: "will definitely > is likely to > might > I doubt … will > definitely won't." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pred-write-e5", kind: "mc", instr: CHOOSE,
          prompt: "Robots ___ do most of the cleaning.",
          options: ["will probably", "probably will to", "will probable"], answer: 0,
          hint: { en: "will + adverb + base verb.", ru: "will + наречие + глагол.", uz: "will + ravish + fe’l." },
          why: { en: "probably goes after will, and there is no to: Robots will probably do…", ru: "probably ставится после will, и to не нужно: Robots will probably do…", uz: "probably will dan keyin keladi va to kerak emas: Robots will probably do…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pred-write-e6", kind: "fill",
          instr: { en: "Write one word.", ru: "Напишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Cities are ___ to become even more crowded.",
          answer: ["likely"],
          tr: { ru: "Города, скорее всего, станут ещё более многолюдными.", uz: "Shaharlar yanada gavjum bo‘lishi ehtimoli katta." },
          hint: { en: "be ___ to + verb = will probably.", ru: "be ___ to + глагол = will probably.", uz: "be ___ to + fe’l = will probably." },
          why: { en: "be likely to + verb means will probably: Cities are likely to become more crowded.", ru: "be likely to + глагол значит will probably: Cities are likely to become more crowded.", uz: "be likely to + fe’l — will probably ma’nosida: Cities are likely to become more crowded." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pred-write-e7", kind: "fill",
          instr: { en: "Write one word.", ru: "Напишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "I ___ that people will live on Mars by 2050. It's too difficult.",
          answer: ["doubt"],
          tr: { ru: "Сомневаюсь, что к 2050 году люди будут жить на Марсе. Это слишком сложно.", uz: "2050-yilgacha odamlar Marsda yashashiga shubha qilaman. Bu juda qiyin." },
          hint: { en: "A verb that means I don't think.", ru: "Глагол, который значит I don't think.", uz: "I don't think ma’nosidagi fe’l." },
          why: { en: "I doubt that … will = I don't think … will.", ru: "I doubt that … will = I don't think … will.", uz: "I doubt that … will = I don't think … will." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pred-write-e8", kind: "fill",
          instr: { en: "Write one word.", ru: "Напишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Your fridge may ___ order milk before it runs out.",
          answer: ["well"],
          tr: { ru: "Вполне возможно, что холодильник будет сам заказывать молоко, прежде чем оно закончится.", uz: "Muzlatgichingiz sut tugashidan oldin o‘zi buyurtma berishi juda mumkin." },
          hint: { en: "may ___ = it's quite likely.", ru: "may ___ = вполне вероятно.", uz: "may ___ = ehtimoli ancha katta." },
          why: { en: "may well + verb shows a strong possibility.", ru: "may well + глагол — высокая вероятность.", uz: "may well + fe’l — kuchli ehtimolni bildiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pred-write-e9", kind: "order", instr: ORDER,
          words: ["I", "doubt", "that", "robots", "will", "cook", "plov."],
          tr: { ru: "Сомневаюсь, что роботы будут готовить плов.", uz: "Robotlar osh pishirishiga shubha qilaman." },
          hint: { en: "I doubt that + subject + will + verb.", ru: "I doubt that + подлежащее + will + глагол.", uz: "I doubt that + ega + will + fe’l." },
          why: { en: "I doubt that robots will cook plov: a positive will after doubt.", ru: "I doubt that robots will cook plov: после doubt — утвердительный will.", uz: "I doubt that robots will cook plov: doubt dan keyin bo‘lishli will." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pred-write-e10", kind: "order", instr: ORDER_Q,
          words: ["What", "will", "life", "be", "like", "in", "2050?"],
          tr: { ru: "Какой будет жизнь в 2050 году?", uz: "2050-yilda hayot qanday bo‘ladi?" },
          hint: { en: "What will + subject + be like …?", ru: "What will + подлежащее + be like …?", uz: "What will + ega + be like …?" },
          why: { en: "What will life be like? asks for a description of the future.", ru: "What will life be like? — вопрос, просящий описать будущее.", uz: "What will life be like? — kelajakni tasvirlashni so‘raydigan savol." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pred-write-e11", kind: "fix", instr: FIX,
          sentence: "I doubt that robots will replacing teachers.", at: 5, answer: ["replace"],
          hint: { en: "will + base verb.", ru: "will + начальная форма.", uz: "will + asosiy shakl." },
          why: { en: "After will we use the base verb: will replace.", ru: "После will — начальная форма глагола: will replace.", uz: "Will dan keyin fe’lning asosiy shakli: will replace." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pred-write-e12", kind: "fix", instr: FIX,
          sentence: "Driverless taxis is likely to be common.", at: 2, answer: ["are"],
          hint: { en: "taxis = they.", ru: "taxis = they.", uz: "taxis = they." },
          why: { en: "The subject is plural, so are likely to: Driverless taxis are likely to be common.", ru: "Подлежащее во множественном числе, поэтому are likely to: Driverless taxis are likely to be common.", uz: "Ega ko‘plikda, shuning uchun are likely to: Driverless taxis are likely to be common." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pred-write-e13", kind: "match",
          instr: { en: "Match each linking phrase with its job in an article.", ru: "Соедините каждое слово-связку с его функцией в статье.", uz: "Har bir bog‘lovchi iborani maqoladagi vazifasi bilan moslang." },
          pairs: [
            { en: "First of all,", m: { en: "to start the first point", ru: "начать первую мысль", uz: "birinchi fikrni boshlash" } },
            { en: "What is more,", m: { en: "to add another point", ru: "добавить ещё одну мысль", uz: "yana bir fikr qo‘shish" } },
            { en: "However,", m: { en: "to show a contrast", ru: "показать противопоставление", uz: "qarama-qarshilikni ko‘rsatish" } },
            { en: "All in all,", m: { en: "to sum up at the end", ru: "подвести итог в конце", uz: "oxirida xulosa qilish" } },
          ],
          hint: { en: "Think about where each phrase appears in the article.", ru: "Подумайте, где каждая фраза стоит в статье.", uz: "Har bir ibora maqolaning qayerida kelishini o‘ylang." },
          why: { en: "Linking phrases guide the reader: start, add, contrast, conclude.", ru: "Слова-связки ведут читателя: начало, добавление, противопоставление, вывод.", uz: "Bog‘lovchi iboralar o‘quvchini yo‘naltiradi: boshlash, qo‘shish, qarama-qarshilik, xulosa." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pred-write-e14", kind: "mc",
          instr: { en: "Which sentence is the most natural in English?", ru: "Какое предложение звучит по-английски естественнее всего?", uz: "Qaysi gap ingliz tilida eng tabiiy eshitiladi?" },
          prompt: "Choose one.",
          options: ["I don't think teachers will disappear.", "I think teachers won't disappear.", "I don't think teachers won't disappear."], answer: 0,
          wrong: {
            1: { en: "Possible, but English speakers usually put the negative with think.", ru: "Возможно, но носители обычно ставят отрицание с think.", uz: "Mumkin, lekin ingliz tilida so‘zlashuvchilar odatda inkorni think bilan qo‘llaydi." },
            2: { en: "Double negative: this means the opposite.", ru: "Двойное отрицание: смысл получается противоположным.", uz: "Ikki karra inkor: ma’no teskari bo‘lib qoladi." },
          },
          hint: { en: "Make think negative.", ru: "Поставьте отрицание к think.", uz: "Inkorni think ga qo‘ying." },
          why: { en: "I don't think … will is the most natural way to make a negative prediction.", ru: "I don't think … will — самый естественный способ сделать отрицательный прогноз.", uz: "I don't think … will — inkor bashorat qilishning eng tabiiy usuli." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pred-write-e15", kind: "listen", instr: LISTEN,
          say: "Experts say that sea levels are likely to rise, but I doubt that our city will be under water.",
          prompt: "What does the speaker doubt?",
          options: ["that the city will be under water", "that sea levels will rise", "that experts exist"], answer: 0,
          wrong: {
            1: { en: "The speaker agrees that sea levels are likely to rise.", ru: "Говорящий согласен, что уровень моря, скорее всего, поднимется.", uz: "So‘zlovchi dengiz sathi ko‘tarilishi ehtimoliga qo‘shiladi." },
          },
          hint: { en: "Listen for what comes after I doubt that.", ru: "Слушайте, что идёт после I doubt that.", uz: "I doubt that dan keyin nima kelishiga quloq soling." },
          why: { en: "…but I doubt that our city will be under water.", ru: "…but I doubt that our city will be under water — сомневается, что город окажется под водой.", uz: "…but I doubt that our city will be under water — shahar suv ostida qolishiga shubha qiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pred-write-e16", kind: "dict", instr: DICT,
          say: "Cities are likely to become more crowded.",
          answer: ["Cities are likely to become more crowded."],
          hint: { en: "are likely to + verb.", ru: "are likely to + глагол.", uz: "are likely to + fe’l." },
          why: { en: "A careful prediction: Cities are likely to become more crowded.", ru: "Осторожный прогноз: Cities are likely to become more crowded.", uz: "Ehtiyotkor bashorat: Cities are likely to become more crowded." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat the predictions. Stress the certainty word: DEFinitely, PROBably, LIKEly, MIGHT, DOUBT.",
          ru: "Послушайте и повторите прогнозы. Выделяйте голосом слово уверенности: DEFinitely, PROBably, LIKEly, MIGHT, DOUBT.",
          uz: "Bashoratlarni tinglang va takrorlang. Ishonch so‘zini urg‘u bilan ayting: DEFinitely, PROBably, LIKEly, MIGHT, DOUBT.",
        },
        lines: [
          { voice: "f", text: "Most cars will definitely be electric.", tr: { ru: "Большинство машин точно будут электрическими.", uz: "Aksariyat mashinalar albatta elektr bilan yuradi." } },
          { voice: "m", text: "Robots will probably do most of the housework.", tr: { ru: "Роботы, вероятно, будут делать бо́льшую часть работы по дому.", uz: "Uy ishlarining ko‘p qismini ehtimol robotlar bajaradi." } },
          { voice: "f2", text: "Cities are likely to become more crowded.", tr: { ru: "Города, скорее всего, станут многолюднее.", uz: "Shaharlar gavjumroq bo‘lishi ehtimoli katta." } },
          { voice: "m2", text: "We might study with virtual teachers.", tr: { ru: "Возможно, мы будем учиться с виртуальными учителями.", uz: "Balki virtual o‘qituvchilar bilan o‘qirmiz." } },
          { voice: "f", text: "I doubt that people will live on Mars.", tr: { ru: "Сомневаюсь, что люди будут жить на Марсе.", uz: "Odamlar Marsda yashashiga shubha qilaman." } },
        ],
      },
      {
        t: "write", min: 150,
        prompt: {
          en: "Write an article for your school magazine: “Life in 2050” (150–180 words). Give it a title, start with a question to the reader, write about two or three areas (homes, transport, work, school, health, the environment), include at least one worry, and finish with your opinion. Use at least five different expressions of certainty.",
          ru: "Напишите статью для школьного журнала «Жизнь в 2050 году» (150–180 слов). Дайте заголовок, начните с вопроса к читателю, напишите о двух-трёх сферах (дом, транспорт, работа, учёба, здоровье, природа), упомяните хотя бы одно опасение и закончите своим мнением. Используйте не менее пяти разных выражений уверенности.",
          uz: "Maktab jurnalingiz uchun «2050-yildagi hayot» mavzusida maqola yozing (150–180 so‘z). Sarlavha qo‘ying, o‘quvchiga savol bilan boshlang, ikki-uch soha haqida yozing (uy, transport, ish, o‘qish, sog‘liq, atrof-muhit), kamida bitta xavotirni qo‘shing va fikringiz bilan yakunlang. Kamida beshta turli ishonch iborasidan foydalaning.",
        },
        tips: [
          { en: "Plan first: title, introduction, two or three topic paragraphs, conclusion.", ru: "Сначала составьте план: заголовок, вступление, два-три абзаца по темам, заключение.", uz: "Avval reja tuzing: sarlavha, kirish, mavzular bo‘yicha ikki-uch xatboshi, xulosa." },
          { en: "Don't use will in every sentence: mix will probably, is likely to, may well, might and I doubt.", ru: "Не используйте will в каждом предложении: чередуйте will probably, is likely to, may well, might и I doubt.", uz: "Har bir gapda will ishlatmang: will probably, is likely to, may well, might va I doubt ni almashtirib qo‘llang." },
          { en: "Check word order: will probably / probably won't, and remember to after likely.", ru: "Проверьте порядок слов: will probably / probably won't — и не забудьте to после likely.", uz: "So‘z tartibini tekshiring: will probably / probably won't, likely dan keyin esa to ni unutmang." },
        ],
        model: "Tomorrow's World. What will our lives be like in 2050? Nobody knows for sure, but here are my predictions. First of all, our homes will probably be much smarter. Lights and heating will switch on and off by themselves, and robots may well do the washing-up. However, I doubt that they will be able to look after small children. Transport is also likely to change. Electric buses will definitely replace the old ones, and flying taxis might appear in big cities, but I don't think they will be affordable for most people. What about school? Students will probably be learning online for part of the week, so the school day might be shorter. Of course, there are worries too. Summers in Uzbekistan are likely to get even hotter, and we could have less water. All in all, I believe the future will be exciting, but only if we start looking after our planet now.",
        modelTr: {
          ru: "Мир завтрашнего дня. Какой будет наша жизнь в 2050 году? Никто не знает наверняка, но вот мои прогнозы. Прежде всего, наши дома, вероятно, станут гораздо умнее. Свет и отопление будут включаться и выключаться сами, а роботы вполне могут мыть посуду. Однако я сомневаюсь, что они смогут присматривать за маленькими детьми. Транспорт, скорее всего, тоже изменится. Электробусы точно заменят старые автобусы, а в больших городах, возможно, появятся летающие такси, но я не думаю, что они будут доступны большинству людей. А как насчёт школы? Ученики, вероятно, будут часть недели учиться онлайн, поэтому учебный день может стать короче. Конечно, есть и опасения. Лето в Узбекистане, скорее всего, станет ещё жарче, и воды может стать меньше. В целом я верю, что будущее будет увлекательным, но только если мы начнём заботиться о нашей планете уже сейчас.",
          uz: "Ertangi dunyo. 2050-yilda hayotimiz qanday bo‘ladi? Buni hech kim aniq bilmaydi, lekin mana mening bashoratlarim. Avvalo, uylarimiz ehtimol ancha aqlli bo‘ladi. Chiroqlar va isitish o‘z-o‘zidan yoqilib-o‘chadi, idishlarni esa robotlar yuvishi juda mumkin. Biroq ular kichik bolalarga qaray olishlariga shubha qilaman. Transport ham o‘zgarishi ehtimoli katta. Elektr avtobuslar albatta eskilarining o‘rnini egallaydi, katta shaharlarda esa uchar taksilar paydo bo‘lishi mumkin, lekin ular ko‘pchilik uchun hamyonbop bo‘ladi deb o‘ylamayman. Maktab-chi? O‘quvchilar ehtimol haftaning bir qismida onlayn o‘qiyotgan bo‘ladi, shuning uchun o‘quv kuni qisqaroq bo‘lishi mumkin. Albatta, xavotirlar ham bor. O‘zbekistonda yoz yanada issiq bo‘lishi ehtimoli katta, suv esa kamayishi mumkin. Umuman olganda, kelajak qiziqarli bo‘lishiga ishonaman, lekin faqat sayyoramizga hozirdan g‘amxo‘rlik qila boshlasak.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-pred-write-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which prediction is the LEAST sure?",
        options: ["Prices might rise.", "Prices will definitely rise.", "Prices are likely to rise."], answer: 0,
        hint: { en: "Which word means maybe?", ru: "Какое слово значит «может быть»?", uz: "Qaysi so‘z «balki» degani?" },
        why: { en: "might = about 50%. is likely to = probably. will definitely = almost 100%.", ru: "might — около 50%. is likely to — вероятно. will definitely — почти 100%.", uz: "might — taxminan 50%. is likely to — ehtimol. will definitely — deyarli 100%." },
      },
      {
        id: "b1-pred-write-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Напишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "It's ___ to snow in Bukhara in July. It's far too hot.",
        answer: ["unlikely"],
        tr: { ru: "Вряд ли в Бухаре в июле пойдёт снег. Там слишком жарко.", uz: "Iyulda Buxoroda qor yog‘ishi ehtimoli juda kam. U yer juda issiq." },
        hint: { en: "The opposite of likely.", ru: "Противоположность likely.", uz: "likely ning teskarisi." },
        why: { en: "be unlikely to + verb = will probably not: It's unlikely to snow.", ru: "be unlikely to + глагол = вряд ли: It's unlikely to snow.", uz: "be unlikely to + fe’l = ehtimoli kam: It's unlikely to snow." },
      },
      {
        id: "b1-pred-write-q3", kind: "fix", instr: FIX,
        sentence: "In 2050 people will probably working three days a week.", at: 5, answer: ["work"],
        hint: { en: "will probably + base verb.", ru: "will probably + начальная форма.", uz: "will probably + asosiy shakl." },
        why: { en: "will probably work (or will probably be working). With one word changed: will probably work.", ru: "will probably work (или will probably be working). Если менять одно слово: will probably work.", uz: "will probably work (yoki will probably be working). Bitta so‘z o‘zgartirilsa: will probably work." },
      },
      {
        id: "b1-pred-write-q4", kind: "order", instr: ORDER,
        words: ["I", "doubt", "that", "we", "will", "have", "flying", "cars."],
        tr: { ru: "Сомневаюсь, что у нас будут летающие машины.", uz: "Uchar mashinalarimiz bo‘lishiga shubha qilaman." },
        hint: { en: "I doubt that + we + will + verb…", ru: "I doubt that + we + will + глагол…", uz: "I doubt that + we + will + fe’l…" },
        why: { en: "I doubt that we will have flying cars: doubt + a positive will.", ru: "I doubt that we will have flying cars: doubt + утвердительный will.", uz: "I doubt that we will have flying cars: doubt + bo‘lishli will." },
      },
      {
        id: "b1-pred-write-q5", kind: "mc",
        instr: { en: "Choose the best linking phrase for a conclusion.", ru: "Выберите лучшее слово-связку для заключения.", uz: "Xulosa uchun eng yaxshi bog‘lovchi iborani tanlang." },
        prompt: "___, I believe life in 2050 will be better than today.",
        options: ["All in all", "First of all", "What is more"], answer: 0,
        hint: { en: "The final paragraph sums up.", ru: "Последний абзац подводит итог.", uz: "Oxirgi xatboshi xulosa qiladi." },
        why: { en: "All in all introduces the conclusion. First of all starts the first point; What is more adds a point.", ru: "All in all вводит заключение. First of all начинает первую мысль, What is more добавляет мысль.", uz: "All in all xulosani boshlaydi. First of all birinchi fikrni boshlaydi, What is more fikr qo‘shadi." },
      },
    ],
  },
];
