/* English Academy · unit a2-u3 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a2-going", level: "a2", unit: "a2-u3", title: "be going to",
    mins: 20, skills: ["grammar", "vocabulary", "listening"],
    goal: {
      en: "You will be able to talk about your plans and intentions with be going to, make predictions from what you can see now, and ask and answer questions about plans.",
      ru: "Вы сможете рассказывать о своих планах и намерениях с помощью be going to, делать прогнозы по тому, что видите сейчас, а также задавать вопросы о планах и отвечать на них.",
      uz: "Siz be going to yordamida rejalaringiz va niyatlaringiz haqida gapira olasiz, hozir ko‘rib turgan narsangizga qarab bashorat qila olasiz hamda rejalar haqida savol bera va javob qaytara olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Plans and intentions: be going to + verb", ru: "Планы и намерения: be going to + глагол", uz: "Rejalar va niyatlar: be going to + fe’l" },
        body: {
          en: "We use be going to + the base form of the verb for plans and intentions: things we have already decided to do. The decision was made BEFORE we speak. Only be (am / is / are) changes; going to and the verb stay the same for everybody.",
          ru: "Конструкция be going to + глагол в начальной форме выражает планы и намерения — то, что мы уже решили сделать. Решение принято ДО момента речи. По-русски это часто «собираюсь», «планирую». Меняется только глагол be (am / is / are); going to и основной глагол остаются одинаковыми для всех лиц.",
          uz: "be going to + fe’lning boshlang‘ich shakli reja va niyatlarni bildiradi — biz allaqachon qilishga qaror qilgan ishlarni. Qaror gapirishdan OLDIN qabul qilingan. O‘zbek tilida bu ko‘pincha “-moqchiman” shakliga to‘g‘ri keladi: o‘qimoqchiman, bormoqchiman. Faqat be (am / is / are) o‘zgaradi; going to va asosiy fe’l hamma uchun bir xil qoladi.",
        },
        rules: [
          { en: "+ I'm going to study. · He's going to work. · They're going to travel.", ru: "+ I'm going to study. · He's going to work. · They're going to travel.", uz: "+ I'm going to study. · He's going to work. · They're going to travel." },
          { en: "− I'm not going to watch TV. · She isn't going to come. · We aren't going to buy it.", ru: "− I'm not going to watch TV. · She isn't going to come. · We aren't going to buy it. (not ставится после am / is / are)", uz: "− I'm not going to watch TV. · She isn't going to come. · We aren't going to buy it. (not am / is / are dan keyin keladi)" },
          { en: "? Are you going to call him? · What is she going to do? — Yes, I am. / No, I'm not.", ru: "? Are you going to call him? · What is she going to do? Краткий ответ: Yes, I am. / No, I'm not.", uz: "? Are you going to call him? · What is she going to do? Qisqa javob: Yes, I am. / No, I'm not." },
          { en: "Useful time words: tonight, tomorrow, next week, next year, this summer, one day.", ru: "Полезные слова времени: tonight, tomorrow, next week, next year, this summer, one day (когда-нибудь).", uz: "Foydali vaqt so‘zlari: tonight, tomorrow, next week, next year, this summer, one day (bir kun kelib)." },
        ],
        pattern: "am / is / are + going to + verb",
      },
      {
        t: "explain",
        head: { en: "Predictions from evidence — and gonna", ru: "Прогнозы по признакам — и gonna", uz: "Belgilarga qarab bashorat — va gonna" },
        body: {
          en: "We also use be going to for predictions when we can SEE evidence now: Look at the clouds — it's going to rain. (I can see the clouds.) In fast speech going to often sounds like gonna: I'm gonna call you. That's fine when you speak, but never write gonna in a test, an essay or a formal email.",
          ru: "Be going to также используется для прогнозов, когда мы ВИДИМ признаки прямо сейчас: Look at the clouds — it's going to rain. (Я вижу тучи.) В быстрой речи going to часто звучит как gonna: I'm gonna call you. В устной речи это нормально, но в тесте, сочинении или официальном письме gonna писать нельзя.",
          uz: "be going to hozir KO‘RIB turgan belgilarga asoslangan bashorat uchun ham ishlatiladi: Look at the clouds — it's going to rain. (Men bulutlarni ko‘ryapman.) Tez nutqda going to ko‘pincha gonna bo‘lib eshitiladi: I'm gonna call you. Og‘zaki nutqda bu normal, lekin test, insho yoki rasmiy xatda gonna yozilmaydi.",
        },
        rules: [
          { en: "Evidence now → prediction: She's running very fast. She's going to win!", ru: "Признак сейчас → прогноз: She's running very fast. She's going to win!", uz: "Hozirgi belgi → bashorat: She's running very fast. She's going to win!" },
          { en: "With go, people often drop the second go: I'm going to the cinema tonight. (= I'm going to go to the cinema.)", ru: "С глаголом go второе go часто опускают: I'm going to the cinema tonight. (= I'm going to go to the cinema.)", uz: "go fe’li bilan ikkinchi go ko‘pincha tushib qoladi: I'm going to the cinema tonight. (= I'm going to go to the cinema.)" },
          { en: "Not for a decision you make right now: The phone's ringing. — I'll answer it. (NOT I'm going to answer it.) You will meet will in the next lessons.", ru: "Не для решения, принятого прямо сейчас: The phone's ringing. — I'll answer it. (НЕ I'm going to answer it.) С will вы познакомитесь в следующих уроках.", uz: "Hozir, gapirish paytida qabul qilingan qaror uchun emas: The phone's ringing. — I'll answer it. (I'm going to answer it — XATO.) will ni keyingi darslarda o‘rganasiz." },
          { en: "gonna = speech only. In writing: going to.", ru: "gonna — только в устной речи. На письме — going to.", uz: "gonna — faqat og‘zaki nutqda. Yozuvda — going to." },
        ],
        pattern: "evidence now → It's going to + verb",
      },
      {
        t: "examples",
        items: [
          { en: "I'm going to study medicine in Tashkent.", tr: { ru: "Я собираюсь изучать медицину в Ташкенте.", uz: "Men Toshkentda tibbiyotni o‘qimoqchiman." }, hl: "I'm going to study" },
          { en: "My brother is going to buy a new phone next month.", tr: { ru: "Мой брат собирается купить новый телефон в следующем месяце.", uz: "Akam kelasi oy yangi telefon sotib olmoqchi." }, hl: "is going to buy" },
          {
            en: "We aren't going to watch TV tonight.", tr: { ru: "Сегодня вечером мы не будем смотреть телевизор.", uz: "Bugun kechqurun biz televizor ko‘rmaymiz." }, hl: "aren't going to watch",
            note: { en: "aren't = are not. not goes after be.", ru: "aren't = are not. not стоит после be.", uz: "aren't = are not. not be dan keyin keladi." },
          },
          { en: "Are you going to visit Samarkand this summer?", tr: { ru: "Ты собираешься поехать в Самарканд этим летом?", uz: "Bu yoz Samarqandga bormoqchimisan?" }, hl: "Are you going to visit" },
          { en: "What are you going to do after school?", tr: { ru: "Что ты собираешься делать после школы?", uz: "Maktabdan keyin nima qilmoqchisan?" }, hl: "What are you going to do" },
          {
            en: "Look at those black clouds. It's going to rain.", tr: { ru: "Посмотри на эти чёрные тучи. Сейчас пойдёт дождь.", uz: "Anavi qora bulutlarga qara. Yomg‘ir yog‘adi." }, hl: "It's going to rain",
            note: { en: "A prediction: we can see the clouds now.", ru: "Прогноз: мы видим тучи прямо сейчас.", uz: "Bashorat: bulutlarni hozir ko‘rib turibmiz." },
          },
          { en: "Be careful! You're going to fall!", tr: { ru: "Осторожно! Ты сейчас упадёшь!", uz: "Ehtiyot bo‘l! Yiqilib tushasan!" }, hl: "You're going to fall" },
          { en: "Timur isn't going to pass the test. He never studies.", tr: { ru: "Тимур не сдаст тест. Он никогда не занимается.", uz: "Timur testdan o‘tolmaydi. U hech qachon dars qilmaydi." }, hl: "isn't going to pass" },
          { en: "Is she going to stay with her aunt? — Yes, she is.", tr: { ru: "Она собирается остановиться у тёти? — Да.", uz: "U xolasinikida qolmoqchimi? — Ha." }, hl: "Yes, she is" },
          {
            en: "I'm gonna call you later, OK?", tr: { ru: "Я тебе попозже позвоню, ладно?", uz: "Keyinroq senga qo‘ng‘iroq qilaman, xo‘pmi?" }, hl: "gonna",
            note: { en: "gonna is how going to sounds in fast speech. Don't write it.", ru: "gonna — так звучит going to в быстрой речи. Не пишите так.", uz: "gonna — tez nutqda going to shunday eshitiladi. Bunday yozmang." },
          },
          { en: "One day I'm going to visit London.", tr: { ru: "Когда-нибудь я съезжу в Лондон.", uz: "Bir kun kelib Londonga boraman." }, hl: "I'm going to visit" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "plan", ipa: "/plæn/", pos: "noun", def: { en: "something you have decided to do in the future", ru: "то, что вы решили сделать в будущем", uz: "kelajakda qilishga qaror qilgan ishingiz" }, tr: { ru: "план", uz: "reja" }, ex: "What are your plans for the summer?", exTr: { ru: "Какие у тебя планы на лето?", uz: "Yozga qanday rejalaring bor?" } },
          { w: "save", ipa: "/seɪv/", pos: "verb", def: { en: "to keep money so you can use it later", ru: "откладывать деньги, чтобы потратить их потом", uz: "pulni keyinroq ishlatish uchun yig‘ib qo‘yish" }, tr: { ru: "копить", uz: "yig‘moq (pul)" }, ex: "I'm going to save money for a laptop.", exTr: { ru: "Я собираюсь копить на ноутбук.", uz: "Noutbuk uchun pul yig‘moqchiman." } },
          { w: "move", ipa: "/muːv/", pos: "verb", def: { en: "to go and live in a different place", ru: "переехать жить в другое место", uz: "boshqa joyga ko‘chib borib yashash" }, tr: { ru: "переезжать", uz: "ko‘chmoq" }, ex: "They're going to move to Moscow next year.", exTr: { ru: "В следующем году они собираются переехать в Москву.", uz: "Ular kelasi yil Moskvaga ko‘chib ketishmoqchi." } },
          { w: "abroad", ipa: "/əˈbrɔːd/", pos: "adverb", def: { en: "in or to another country", ru: "в другой стране или в другую страну", uz: "boshqa davlatda yoki boshqa davlatga" }, tr: { ru: "за границей", uz: "chet elda" }, ex: "My sister is going to study abroad.", exTr: { ru: "Моя сестра собирается учиться за границей.", uz: "Opam chet elda o‘qimoqchi." } },
          { w: "cloud", ipa: "/klaʊd/", pos: "noun", def: { en: "a white or grey shape in the sky; rain comes from it", ru: "белое или серое облако в небе; из него идёт дождь", uz: "osmondagi oq yoki kulrang narsa; yomg‘ir undan yog‘adi" }, tr: { ru: "облако, туча", uz: "bulut" }, ex: "There are no clouds in the sky today.", exTr: { ru: "Сегодня на небе нет облаков.", uz: "Bugun osmonda bulut yo‘q." } },
          { w: "careful", ipa: "/ˈkeə.fəl/", pos: "adjective", def: { en: "paying attention so that nothing bad happens", ru: "внимательный, чтобы ничего плохого не случилось", uz: "yomon narsa bo‘lmasligi uchun e’tiborli" }, tr: { ru: "осторожный", uz: "ehtiyotkor" }, ex: "Be careful! The floor is wet.", exTr: { ru: "Осторожно! Пол мокрый.", uz: "Ehtiyot bo‘ling! Pol ho‘l." } },
          { w: "fall", ipa: "/fɔːl/", pos: "verb", def: { en: "to go down to the ground by accident", ru: "случайно упасть вниз, на землю", uz: "tasodifan yerga qulab tushish" }, tr: { ru: "падать", uz: "yiqilmoq, tushib ketmoq" }, ex: "That glass is going to fall!", exTr: { ru: "Этот стакан сейчас упадёт!", uz: "Anavi stakan tushib ketadi!" } },
          { w: "miss", ipa: "/mɪs/", pos: "verb", def: { en: "to be too late for a bus, train or plane", ru: "опоздать на автобус, поезд или самолёт", uz: "avtobus, poyezd yoki samolyotga kechikib qolish" }, tr: { ru: "опоздать на", uz: "qolib ketmoq" }, ex: "Hurry up or we're going to miss the train!", exTr: { ru: "Быстрее, а то опоздаем на поезд!", uz: "Tezroq bo‘l, bo‘lmasa poyezddan qolib ketamiz!" } },
          { w: "tonight", ipa: "/təˈnaɪt/", pos: "adverb", def: { en: "this evening or this night", ru: "сегодня вечером или ночью", uz: "bugun kechqurun yoki bugun kechasi" }, tr: { ru: "сегодня вечером", uz: "bugun kechqurun" }, ex: "What are you going to cook tonight?", exTr: { ru: "Что ты собираешься приготовить сегодня вечером?", uz: "Bugun kechqurun nima pishirmoqchisan?" } },
          { w: "next", ipa: "/nekst/", pos: "adjective", def: { en: "the one that comes after this one", ru: "тот, который идёт после этого", uz: "bundan keyin keladigan" }, tr: { ru: "следующий", uz: "kelasi, keyingi" }, ex: "We're going to visit Bukhara next week.", exTr: { ru: "На следующей неделе мы собираемся в Бухару.", uz: "Kelasi hafta Buxoroga bormoqchimiz." } },
          { w: "one day", ipa: "/wʌn deɪ/", pos: "phrase", def: { en: "at some time in the future", ru: "когда-нибудь в будущем", uz: "kelajakda qachondir" }, tr: { ru: "когда-нибудь", uz: "bir kun kelib" }, ex: "One day I'm going to write a book.", exTr: { ru: "Когда-нибудь я напишу книгу.", uz: "Bir kun kelib kitob yozaman." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "Timur, what are you going to do when you finish school?", tr: { ru: "Тимур, что ты собираешься делать, когда окончишь школу?", uz: "Timur, maktabni bitirgach nima qilmoqchisan?" } },
          { who: "Timur", voice: "m", text: "I'm going to study computer science in Tashkent. And you?", tr: { ru: "Я собираюсь изучать информатику в Ташкенте. А ты?", uz: "Toshkentda informatikani o‘qimoqchiman. Sen-chi?" } },
          { who: "Madina", voice: "f", text: "I'm not going to start university right away. I'm going to work in my aunt's shop for a year.", tr: { ru: "Я не собираюсь сразу поступать в университет. Я год поработаю в магазине у тёти.", uz: "Men darhol universitetga kirmoqchi emasman. Bir yil xolamning do‘konida ishlamoqchiman." } },
          { who: "Timur", voice: "m", text: "Really? Why?", tr: { ru: "Правда? Почему?", uz: "Rostdanmi? Nega?" } },
          { who: "Madina", voice: "f", text: "I'm going to save money. Then I'm going to study abroad, maybe in London.", tr: { ru: "Я собираюсь накопить денег. Потом поеду учиться за границу, может быть, в Лондон.", uz: "Pul yig‘moqchiman. Keyin chet elda, balki Londonda o‘qimoqchiman." } },
          { who: "Timur", voice: "m", text: "Wow! Are you going to take an English course, then?", tr: { ru: "Ого! Значит, ты пойдёшь на курсы английского?", uz: "Voy! Unda ingliz tili kursiga borasanmi?" } },
          { who: "Madina", voice: "f", text: "Yes, I am. I'm going to start in June.", tr: { ru: "Да. Я собираюсь начать в июне.", uz: "Ha. Iyun oyida boshlamoqchiman." } },
          { who: "Timur", voice: "m", text: "Good plan! Hey, look at the sky. It's going to rain. Let's go inside.", tr: { ru: "Хороший план! Слушай, посмотри на небо. Сейчас пойдёт дождь. Пойдём внутрь.", uz: "Yaxshi reja! Qara, osmonga qara. Yomg‘ir yog‘adi. Ichkariga kiraylik." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I going to study tonight.", right: "I'm going to study tonight.",
            why: { en: "Don't forget be: I am (I'm) going to…", ru: "Не забывайте глагол be: I am (I'm) going to… В русском его нет, поэтому его часто пропускают.", uz: "be ni unutmang: I am (I'm) going to… O‘zbek tilida bunday so‘z yo‘q, shuning uchun ko‘pincha tushirib qoldiriladi." },
          },
          {
            wrong: "She is going to buys a car.", right: "She is going to buy a car.",
            why: { en: "After going to, use the base verb — no -s, no -ed.", ru: "После going to — начальная форма глагола, без -s и -ed.", uz: "going to dan keyin fe’lning boshlang‘ich shakli keladi — -s ham, -ed ham qo‘shilmaydi." },
          },
          {
            wrong: "Look at the clouds! Is going to rain.", right: "Look at the clouds! It's going to rain.",
            why: { en: "English sentences need a subject. For weather we use it.", ru: "В английском предложении нужно подлежащее. Для погоды используется it.", uz: "Ingliz tilidagi gapda ega bo‘lishi shart. Ob-havo haqida it ishlatiladi." },
          },
          {
            wrong: "Do you going to come to the party?", right: "Are you going to come to the party?",
            why: { en: "Questions with going to start with am / is / are, not do / does.", ru: "Вопросы с going to начинаются с am / is / are, а не с do / does.", uz: "going to bilan savol am / is / are bilan boshlanadi, do / does bilan emas." },
          },
          {
            wrong: "In my essay: I'm gonna be a doctor.", right: "In my essay: I'm going to be a doctor.",
            why: { en: "gonna is only for speaking. In writing, always use going to.", ru: "gonna — только для устной речи. На письме всегда пишите going to.", uz: "gonna faqat og‘zaki nutq uchun. Yozuvda doim going to yozing." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-going-e1", kind: "mc", instr: CHOOSE,
          prompt: "I ___ visit my grandmother on Sunday.",
          options: ["am going to", "going to", "am going"], answer: 0,
          wrong: {
            1: { en: "You need am before going to.", ru: "Перед going to нужно am.", uz: "going to dan oldin am kerak." },
            2: { en: "After going you need to + verb.", ru: "После going нужно to + глагол.", uz: "going dan keyin to + fe’l kerak." },
          },
          hint: { en: "be + going to + verb.", ru: "be + going to + глагол.", uz: "be + going to + fe’l." },
          why: { en: "The full form is am / is / are + going to + verb: I am going to visit my grandmother.", ru: "Полная форма: am / is / are + going to + глагол: I am going to visit my grandmother.", uz: "To‘liq shakl: am / is / are + going to + fe’l: I am going to visit my grandmother." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-going-e2", kind: "fill",
          instr: { en: "Write am, is or are.", ru: "Впишите am, is или are.", uz: "am, is yoki are ni yozing." },
          prompt: "My brother ___ going to study medicine in Tashkent.",
          answer: ["is"],
          tr: { ru: "Мой брат собирается изучать медицину в Ташкенте.", uz: "Akam Toshkentda tibbiyotni o‘qimoqchi." },
          hint: { en: "my brother = he.", ru: "my brother = he.", uz: "my brother = he." },
          why: { en: "With he / she / it (my brother = he) we use is: My brother is going to study…", ru: "С he / she / it (my brother = he) используется is: My brother is going to study…", uz: "he / she / it bilan (my brother = he) is ishlatiladi: My brother is going to study…" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-going-e3", kind: "fill",
          instr: { en: "Write the negative of be going to with the verb in brackets.", ru: "Напишите отрицательную форму be going to с глаголом в скобках.", uz: "Qavs ichidagi fe’l bilan be going to ning inkor shaklini yozing." },
          prompt: "We ___ (not / buy) a new car this year.",
          answer: ["aren't going to buy", "are not going to buy", "'re not going to buy", "re not going to buy"],
          tr: { ru: "В этом году мы не будем покупать новую машину.", uz: "Bu yil biz yangi mashina sotib olmaymiz." },
          hint: { en: "we → are; put not after are.", ru: "we → are; not ставится после are.", uz: "we → are; not are dan keyin keladi." },
          why: { en: "Negative: subject + aren't (are not) + going to + base verb: We aren't going to buy a new car.", ru: "Отрицание: подлежащее + aren't (are not) + going to + глагол: We aren't going to buy a new car.", uz: "Inkor: ega + aren't (are not) + going to + fe’l: We aren't going to buy a new car." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-going-e4", kind: "order", instr: ORDER_Q,
          words: ["What", "are", "you", "going", "to", "wear?"], extra: ["do"],
          tr: { ru: "Что ты собираешься надеть?", uz: "Nima kiymoqchisan?" },
          hint: { en: "Question word + are + you + going to + verb. One word is extra.", ru: "Вопросительное слово + are + you + going to + глагол. Одно слово лишнее.", uz: "So‘roq so‘zi + are + you + going to + fe’l. Bitta so‘z ortiqcha." },
          why: { en: "What are you going to wear? We don't use do in questions with going to.", ru: "What are you going to wear? В вопросах с going to do не нужен.", uz: "What are you going to wear? going to bilan savolda do ishlatilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-going-e5", kind: "order", instr: ORDER,
          words: ["I'm", "going", "to", "learn", "to", "drive."],
          tr: { ru: "Я собираюсь научиться водить машину.", uz: "Men mashina haydashni o‘rganmoqchiman." },
          hint: { en: "I'm going to + learn + to drive.", ru: "I'm going to + learn + to drive.", uz: "I'm going to + learn + to drive." },
          why: { en: "I'm going to learn to drive. — going to + base verb (learn), then learn to + verb.", ru: "I'm going to learn to drive. — going to + глагол (learn), затем learn to + глагол.", uz: "I'm going to learn to drive. — going to + fe’l (learn), keyin learn to + fe’l." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-going-e6", kind: "match",
          instr: { en: "Match what you see with the prediction.", ru: "Соедините то, что вы видите, с прогнозом.", uz: "Ko‘rib turgan narsani bashorat bilan moslang." },
          pairs: [
            { en: "Look at those black clouds.", m: { en: "It's going to rain.", ru: "It's going to rain. — Пойдёт дождь.", uz: "It's going to rain. — Yomg‘ir yog‘adi." } },
            { en: "The bus is leaving and we're still at home.", m: { en: "We're going to miss it.", ru: "We're going to miss it. — Мы на него опоздаем.", uz: "We're going to miss it. — Undan qolib ketamiz." } },
            { en: "He's far in front of the other runners.", m: { en: "He's going to win.", ru: "He's going to win. — Он победит.", uz: "He's going to win. — U g‘alaba qozonadi." } },
            { en: "The baby can't keep her eyes open.", m: { en: "She's going to sleep.", ru: "She's going to sleep. — Она сейчас уснёт.", uz: "She's going to sleep. — U hozir uxlab qoladi." } },
            { en: "The glass is at the edge of the table.", m: { en: "It's going to fall.", ru: "It's going to fall. — Он сейчас упадёт.", uz: "It's going to fall. — U tushib ketadi." } },
          ],
          hint: { en: "What will happen next, from what you see?", ru: "Что случится дальше, судя по тому, что вы видите?", uz: "Ko‘rib turganingizga qarab, keyin nima bo‘ladi?" },
          why: { en: "We can see the evidence now, so we use be going to for the prediction.", ru: "Мы видим признаки прямо сейчас, поэтому для прогноза используем be going to.", uz: "Belgilarni hozir ko‘rib turibmiz, shuning uchun bashorat uchun be going to ishlatamiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-going-e7", kind: "fix", instr: FIX,
          sentence: "They is going to visit Samarkand in June.", at: 1, answer: ["are"],
          hint: { en: "they → am, is or are?", ru: "they → am, is или are?", uz: "they → am, is yoki are?" },
          why: { en: "With they we use are: They are going to visit Samarkand in June.", ru: "С they используется are: They are going to visit Samarkand in June.", uz: "they bilan are ishlatiladi: They are going to visit Samarkand in June." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-going-e8", kind: "fix", instr: FIX,
          sentence: "We are going to watches a film tonight.", at: 4, answer: ["watch"],
          hint: { en: "Look at the verb after going to.", ru: "Посмотрите на глагол после going to.", uz: "going to dan keyingi fe’lga qarang." },
          why: { en: "After going to we use the base verb: We are going to watch a film tonight.", ru: "После going to — начальная форма глагола: We are going to watch a film tonight.", uz: "going to dan keyin fe’lning boshlang‘ich shakli keladi: We are going to watch a film tonight." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-going-e9", kind: "mc", instr: CHOOSE,
          prompt: "Be careful! The floor is wet. You ___ fall!",
          options: ["are going to", "going to", "go to"], answer: 0,
          wrong: {
            1: { en: "Don't forget be: you are going to…", ru: "Не забудьте be: you are going to…", uz: "be ni unutmang: you are going to…" },
            2: { en: "go to is not a future form.", ru: "go to — это не форма будущего времени.", uz: "go to — kelasi zamon shakli emas." },
          },
          hint: { en: "You can see the wet floor — a prediction from evidence.", ru: "Вы видите мокрый пол — это прогноз по признакам.", uz: "Ho‘l polni ko‘ryapsiz — bu belgiga qarab bashorat." },
          why: { en: "The wet floor is evidence now, so: You are going to fall!", ru: "Мокрый пол — признак прямо сейчас, поэтому: You are going to fall!", uz: "Ho‘l pol — hozirgi belgi, shuning uchun: You are going to fall!" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-going-e10", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is a prediction from evidence?",
          options: ["I'm going to study harder next year.", "Look at the sky! It's going to snow.", "Are you going to come to the party?"], answer: 1,
          wrong: {
            0: { en: "This is a plan (an intention), not a prediction.", ru: "Это план (намерение), а не прогноз.", uz: "Bu reja (niyat), bashorat emas." },
            2: { en: "This is a question about someone's plan.", ru: "Это вопрос о чьём-то плане.", uz: "Bu kimningdir rejasi haqidagi savol." },
          },
          hint: { en: "Look for something you can see now.", ru: "Ищите то, что видно прямо сейчас.", uz: "Hozir ko‘rinib turgan narsani qidiring." },
          why: { en: "Look at the sky! — we see the evidence, so It's going to snow is a prediction.", ru: "Look at the sky! — мы видим признак, поэтому It's going to snow — прогноз.", uz: "Look at the sky! — belgini ko‘ryapmiz, shuning uchun It's going to snow — bashorat." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-going-e11", kind: "listen", instr: LISTEN,
          say: "Hi, it's Aziz. I'm not going to come to football tonight. I'm going to help my dad in his shop.",
          prompt: "What is Aziz going to do tonight?",
          options: ["Play football", "Help his dad", "Go shopping with friends"], answer: 1,
          wrong: { 0: { en: "He says he is NOT going to come to football.", ru: "Он говорит, что НЕ придёт на футбол.", uz: "U futbolga KELMASLIGINI aytyapti." } },
          hint: { en: "Listen for “not going to” and then “going to”.", ru: "Слушайте «not going to», а затем «going to».", uz: "“not going to” va keyin “going to” ga quloq soling." },
          why: { en: "I'm not going to come to football… I'm going to help my dad in his shop.", ru: "I'm not going to come to football… I'm going to help my dad in his shop. — Он поможет папе в магазине.", uz: "I'm not going to come to football… I'm going to help my dad in his shop. — U do‘konda dadasiga yordam beradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-going-e12", kind: "listen", instr: LISTEN,
          say: "I'm gonna buy some bread. Do you want anything?",
          prompt: "The speaker says “gonna”. What does it mean?",
          options: ["going to", "want to", "have to"], answer: 0,
          hint: { en: "It is the fast-speech form of a future structure.", ru: "Это разговорная форма одной из конструкций будущего.", uz: "Bu kelasi zamon qurilmasining tez nutqdagi shakli." },
          why: { en: "gonna = going to in fast speech: I'm going to buy some bread. Say it, but don't write it.", ru: "gonna = going to в быстрой речи: I'm going to buy some bread. Говорить можно, писать — нет.", uz: "gonna = tez nutqdagi going to: I'm going to buy some bread. Aytish mumkin, yozish mumkin emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-going-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["She's going to start a new job.", "She going to start a new job.", "Are they going to move?", "Do they going to move?", "I'm not going to eat meat."], answer: [0, 2, 4],
          hint: { en: "Check be in every sentence.", ru: "Проверьте be в каждом предложении.", uz: "Har bir gapda be ni tekshiring." },
          why: {
            en: "Correct: She's going to start…, Are they going to move?, I'm not going to eat… “She going to” has no be; “Do they going” uses do instead of are.",
            ru: "Верно: She's going to start…, Are they going to move?, I'm not going to eat… В «She going to» нет be, а в «Do they going» вместо are стоит do.",
            uz: "To‘g‘ri: She's going to start…, Are they going to move?, I'm not going to eat… “She going to” da be yo‘q; “Do they going” da are o‘rniga do turibdi.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-going-e14", kind: "mc", instr: CHOOSE,
          prompt: "Are you going to take the bus? — Yes, ___",
          options: ["I am.", "I'm.", "I going."], answer: 0,
          wrong: {
            1: { en: "Don't use a short form at the end of a short answer.", ru: "В конце краткого ответа сокращение не используется.", uz: "Qisqa javob oxirida qisqartma ishlatilmaydi." },
            2: { en: "A short answer repeats only be: Yes, I am.", ru: "Краткий ответ повторяет только be: Yes, I am.", uz: "Qisqa javobda faqat be takrorlanadi: Yes, I am." },
          },
          hint: { en: "Are you…? — Yes, I ___.", ru: "Are you…? — Yes, I ___.", uz: "Are you…? — Yes, I ___." },
          why: { en: "Short answers: Yes, I am. / No, I'm not. We never end with I'm.", ru: "Краткие ответы: Yes, I am. / No, I'm not. Заканчивать на I'm нельзя.", uz: "Qisqa javoblar: Yes, I am. / No, I'm not. Gap I'm bilan tugamaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-going-e15", kind: "fill", instr: FILL_VERB,
          prompt: "Timur is still at home and his train leaves in two minutes. He ___ (miss) it!",
          answer: ["is going to miss", "'s going to miss", "s going to miss"],
          tr: { ru: "Тимур ещё дома, а его поезд уходит через две минуты. Он опоздает!", uz: "Timur hali uyda, poyezdi esa ikki daqiqadan keyin jo‘naydi. U qolib ketadi!" },
          hint: { en: "We can see the evidence: a prediction with be going to.", ru: "Признак налицо: прогноз с be going to.", uz: "Belgi aniq: be going to bilan bashorat." },
          why: { en: "He is at home and the train leaves in two minutes — evidence, so: He is going to miss it!", ru: "Он дома, а поезд через две минуты — это признак, поэтому: He is going to miss it!", uz: "U uyda, poyezd esa ikki daqiqadan keyin — bu belgi, shuning uchun: He is going to miss it!" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-going-e16", kind: "dict", instr: DICT,
          say: "Are you going to visit your grandparents this weekend?",
          answer: ["Are you going to visit your grandparents this weekend?"],
          hint: { en: "A question: it starts with Are.", ru: "Это вопрос, он начинается с Are.", uz: "Bu savol, u Are bilan boshlanadi." },
          why: { en: "Are you going to visit your grandparents this weekend? — Are + you + going to + verb.", ru: "Are you going to visit your grandparents this weekend? — Are + you + going to + глагол.", uz: "Are you going to visit your grandparents this weekend? — Are + you + going to + fe’l." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Say going to clearly. Then change each sentence so it is true about your plans.",
          ru: "Послушайте и повторите. Чётко произносите going to. Затем измените каждое предложение так, чтобы оно рассказывало о ваших планах.",
          uz: "Tinglang va takrorlang. going to ni aniq talaffuz qiling. Keyin har bir gapni o‘z rejalaringizga moslab o‘zgartiring.",
        },
        lines: [
          { voice: "f", text: "I'm going to study English every day this summer.", tr: { ru: "Этим летом я собираюсь заниматься английским каждый день.", uz: "Bu yoz har kuni ingliz tili o‘qimoqchiman." } },
          { voice: "m", text: "My friends and I are going to visit Bukhara.", tr: { ru: "Мы с друзьями собираемся съездить в Бухару.", uz: "Do‘stlarim bilan Buxoroga bormoqchimiz." } },
          { voice: "f2", text: "I'm not going to play computer games tonight.", tr: { ru: "Сегодня вечером я не буду играть в компьютерные игры.", uz: "Bugun kechqurun kompyuter o‘yinlarini o‘ynamayman." } },
          { voice: "m2", text: "What are you going to do next year?", tr: { ru: "Что ты собираешься делать в следующем году?", uz: "Kelasi yil nima qilmoqchisan?" } },
          { voice: "f", text: "Look at the clouds. It's going to rain.", tr: { ru: "Посмотри на тучи. Сейчас пойдёт дождь.", uz: "Bulutlarga qara. Yomg‘ir yog‘adi." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write about your plans for next year (50–70 words). Use be going to at least five times, with one negative sentence.",
          ru: "Напишите о своих планах на следующий год (50–70 слов). Используйте be going to не меньше пяти раз, включая одно отрицательное предложение.",
          uz: "Kelasi yilgi rejalaringiz haqida yozing (50–70 so‘z). be going to ni kamida besh marta ishlating, ulardan biri inkor gap bo‘lsin.",
        },
        tips: [
          { en: "Use time words: next year, in May, this summer, one day.", ru: "Используйте слова времени: next year, in May, this summer, one day.", uz: "Vaqt so‘zlarini ishlating: next year, in May, this summer, one day." },
          { en: "Check be + going to + base verb in every sentence.", ru: "Проверьте в каждом предложении: be + going to + начальная форма глагола.", uz: "Har bir gapda be + going to + fe’lning boshlang‘ich shaklini tekshiring." },
          { en: "Write going to, not gonna.", ru: "Пишите going to, а не gonna.", uz: "gonna emas, going to deb yozing." },
        ],
        model: "Next year is going to be a busy year for me. I'm going to finish school in May, and then I'm going to study economics at university in Tashkent. I'm not going to stay at home all summer: I'm going to work in a café and save money. My best friend and I are going to visit Samarkand in August. My parents are happy about my plans, and I'm going to work very hard.",
        modelTr: {
          ru: "Следующий год будет для меня насыщенным. В мае я окончу школу, а потом собираюсь изучать экономику в университете в Ташкенте. Я не собираюсь сидеть дома всё лето: я буду работать в кафе и копить деньги. В августе мы с лучшим другом собираемся съездить в Самарканд. Родители рады моим планам, и я собираюсь очень много работать.",
          uz: "Kelasi yil men uchun band yil bo‘ladi. May oyida maktabni bitiraman, keyin Toshkentdagi universitetda iqtisodiyot o‘qimoqchiman. Butun yoz uyda o‘tirmoqchi emasman: kafeda ishlab, pul yig‘moqchiman. Avgust oyida eng yaqin do‘stim bilan Samarqandga bormoqchimiz. Ota-onam rejalarimdan xursand, men esa juda qattiq mehnat qilmoqchiman.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-going-q1", kind: "mc", instr: CHOOSE,
        prompt: "Look at the sky! It ___ snow.",
        options: ["is going to", "going to", "are going to"], answer: 0,
        hint: { en: "it → is.", ru: "it → is.", uz: "it → is." },
        why: { en: "It is going to snow — a prediction from evidence, with is for it.", ru: "It is going to snow — прогноз по признакам; с it используется is.", uz: "It is going to snow — belgiga qarab bashorat; it bilan is ishlatiladi." },
      },
      {
        id: "a2-going-q2", kind: "fill",
        instr: { en: "Write one word to make a question.", ru: "Впишите одно слово, чтобы получился вопрос.", uz: "Savol hosil qilish uchun bitta so‘z yozing." },
        prompt: "___ you going to call Olga tonight?",
        answer: ["Are"],
        tr: { ru: "Ты собираешься позвонить Ольге сегодня вечером?", uz: "Bugun kechqurun Olgaga qo‘ng‘iroq qilmoqchimisan?" },
        hint: { en: "Questions with going to start with be.", ru: "Вопросы с going to начинаются с be.", uz: "going to bilan savollar be bilan boshlanadi." },
        why: { en: "Are you going to call Olga tonight? — be comes before the subject.", ru: "Are you going to call Olga tonight? — be ставится перед подлежащим.", uz: "Are you going to call Olga tonight? — be egadan oldin keladi." },
      },
      {
        id: "a2-going-q3", kind: "order", instr: ORDER_Q,
        words: ["Where", "is", "he", "going", "to", "stay?"],
        tr: { ru: "Где он собирается остановиться?", uz: "U qayerda qolmoqchi?" },
        hint: { en: "Where + is + he + going to + verb?", ru: "Where + is + he + going to + глагол?", uz: "Where + is + he + going to + fe’l?" },
        why: { en: "Where is he going to stay? — question word, be, subject, going to, verb.", ru: "Where is he going to stay? — вопросительное слово, be, подлежащее, going to, глагол.", uz: "Where is he going to stay? — so‘roq so‘zi, be, ega, going to, fe’l." },
      },
      {
        id: "a2-going-q4", kind: "fix", instr: FIX,
        sentence: "I'm going to visits my uncle in Bukhara.", at: 3, answer: ["visit"],
        hint: { en: "Check the verb after going to.", ru: "Проверьте глагол после going to.", uz: "going to dan keyingi fe’lni tekshiring." },
        why: { en: "After going to: base verb. I'm going to visit my uncle in Bukhara.", ru: "После going to — начальная форма: I'm going to visit my uncle in Bukhara.", uz: "going to dan keyin — boshlang‘ich shakl: I'm going to visit my uncle in Bukhara." },
      },
      {
        id: "a2-going-q5", kind: "mc",
        instr: { en: "Choose the best sentence for a school essay.", ru: "Выберите лучшее предложение для школьного сочинения.", uz: "Maktab inshosi uchun eng yaxshi gapni tanlang." },
        prompt: "Which sentence is correct in writing?",
        options: ["I'm gonna study law.", "I'm going to study law.", "I going to study law."], answer: 1,
        hint: { en: "Formal writing, full and correct form.", ru: "Письменная речь — полная и правильная форма.", uz: "Yozma nutq — to‘liq va to‘g‘ri shakl." },
        why: { en: "In writing we use going to, not gonna, and we need be: I'm going to study law.", ru: "На письме — going to, а не gonna, и нужен be: I'm going to study law.", uz: "Yozuvda gonna emas, going to ishlatiladi va be kerak: I'm going to study law." },
      },
    ],
  },
  {
    id: "a2-pcont", level: "a2", unit: "a2-u3", title: "Present Continuous for arrangements",
    mins: 20, skills: ["grammar", "speaking", "reading"],
    goal: {
      en: "You will be able to talk about fixed arrangements with the Present Continuous (I'm meeting Aziz at six), use diary language to make plans with friends, and see the difference from be going to.",
      ru: "Вы сможете говорить о договорённостях с помощью Present Continuous (I'm meeting Aziz at six), использовать «язык ежедневника», чтобы договариваться с друзьями, и поймёте разницу с be going to.",
      uz: "Siz Present Continuous yordamida aniq kelishuvlar haqida gapira olasiz (I'm meeting Aziz at six), do‘stlar bilan uchrashuv belgilash uchun “kundalik tili”dan foydalana olasiz va be going to dan farqini tushunasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Arrangements: am / is / are + -ing + future time", ru: "Договорённости: am / is / are + -ing + время в будущем", uz: "Kelishuvlar: am / is / are + -ing + kelasi vaqt" },
        body: {
          en: "You know the Present Continuous for actions happening now. We also use it for the future when the plan is a fixed arrangement: we have agreed it with another person, booked it or bought tickets, and we usually know the time and the place. It's something you can write in your diary. Always add a future time (tonight, on Friday, at six, next week), or people will think you mean now.",
          ru: "Вы знаете Present Continuous для действий, которые происходят сейчас. Это же время используется для будущего, когда план — твёрдая договорённость: мы договорились с другим человеком, что-то забронировали или купили билеты, и обычно знаем время и место. Это то, что можно записать в ежедневник. Обязательно добавляйте указание на будущее время (tonight, on Friday, at six, next week), иначе вас поймут как «прямо сейчас». Сравните русское «Завтра я встречаюсь с Азизом» — тоже настоящее время о будущем.",
          uz: "Present Continuous hozir bo‘layotgan ish-harakat uchun ishlatilishini bilasiz. Reja aniq kelishuv bo‘lsa, bu zamon kelasi zamon ma’nosida ham ishlatiladi: biz boshqa odam bilan kelishganmiz, joy bron qilganmiz yoki chipta olganmiz, odatda vaqt va joy ham ma’lum. Bu kundalik daftaringizga yozib qo‘yish mumkin bo‘lgan narsa. Kelasi vaqtni albatta qo‘shing (tonight, on Friday, at six, next week), aks holda “hozir” deb tushunishadi.",
        },
        rules: [
          { en: "+ I'm meeting Aziz at six. · She's flying to Moscow on Monday.", ru: "+ I'm meeting Aziz at six. · She's flying to Moscow on Monday.", uz: "+ I'm meeting Aziz at six. · She's flying to Moscow on Monday." },
          { en: "− We aren't having a party this year. · He isn't coming tomorrow.", ru: "− We aren't having a party this year. · He isn't coming tomorrow.", uz: "− We aren't having a party this year. · He isn't coming tomorrow." },
          { en: "? Are you doing anything on Saturday? · What time is she arriving?", ru: "? Are you doing anything on Saturday? · What time is she arriving?", uz: "? Are you doing anything on Saturday? · What time is she arriving?" },
          { en: "Spelling: have → having, come → coming (drop -e); swim → swimming, get → getting (double the consonant).", ru: "Орфография: have → having, come → coming (-e выпадает); swim → swimming, get → getting (согласная удваивается).", uz: "Imlo: have → having, come → coming (-e tushadi); swim → swimming, get → getting (undosh ikkilanadi)." },
        ],
        pattern: "am / is / are + verb-ing + future time",
      },
      {
        t: "explain",
        head: { en: "Diary language — and going to or Present Continuous?", ru: "Язык ежедневника — и going to или Present Continuous?", uz: "Kundalik tili — going to mi yoki Present Continuous mi?" },
        body: {
          en: "To make plans with a friend, ask: What are you doing on Saturday? / Are you doing anything tonight? Answer: Sorry, I'm busy — I'm visiting my aunt. / Nothing. I'm free! The difference from going to is small: going to = my intention (I have decided); Present Continuous = an arrangement (other people know: a time, a place, a ticket). Often both are correct. But we never use the Present Continuous for predictions or for things nobody can arrange, like the weather.",
          ru: "Чтобы договориться с другом, спросите: What are you doing on Saturday? / Are you doing anything tonight? Ответ: Sorry, I'm busy — I'm visiting my aunt. / Nothing. I'm free! Разница с going to небольшая: going to — моё намерение (я решил), Present Continuous — договорённость (о ней знают другие: есть время, место, билет). Часто подходят оба варианта. Но Present Continuous не используется для прогнозов и для того, о чём нельзя договориться, например о погоде.",
          uz: "Do‘stingiz bilan reja tuzish uchun so‘rang: What are you doing on Saturday? / Are you doing anything tonight? Javob: Sorry, I'm busy — I'm visiting my aunt. / Nothing. I'm free! going to dan farqi kichik: going to — mening niyatim (qaror qildim); Present Continuous — kelishuv (boshqalar ham biladi: vaqt, joy, chipta bor). Ko‘pincha ikkalasi ham to‘g‘ri. Lekin Present Continuous bashorat uchun va hech kim kelisha olmaydigan narsalar, masalan, ob-havo uchun ishlatilmaydi.",
        },
        rules: [
          { en: "Intention: I'm going to buy a car one day. (no date, no seller yet)", ru: "Намерение: I'm going to buy a car one day. (ни даты, ни продавца пока нет)", uz: "Niyat: I'm going to buy a car one day. (hali sana ham, sotuvchi ham yo‘q)" },
          { en: "Arrangement: I'm buying the car on Friday — the seller is waiting for me.", ru: "Договорённость: I'm buying the car on Friday — продавец меня ждёт.", uz: "Kelishuv: I'm buying the car on Friday — sotuvchi meni kutyapti." },
          { en: "NOT for the weather or predictions: It's going to rain tomorrow. (NOT It's raining tomorrow.)", ru: "НЕ для погоды и прогнозов: It's going to rain tomorrow. (НЕ It's raining tomorrow.)", uz: "Ob-havo va bashorat uchun EMAS: It's going to rain tomorrow. (It's raining tomorrow — XATO.)" },
          { en: "Don't use the Present Simple for your arrangements: I'm seeing the doctor tomorrow. (NOT I see the doctor tomorrow.)", ru: "Не используйте Present Simple для договорённостей: I'm seeing the doctor tomorrow. (НЕ I see the doctor tomorrow.)", uz: "Kelishuvlar uchun Present Simple ishlatmang: I'm seeing the doctor tomorrow. (I see the doctor tomorrow — XATO.)" },
        ],
        pattern: "What are you doing on…? — I'm …ing. / I'm free.",
      },
      {
        t: "examples",
        items: [
          { en: "I'm meeting Aziz at six in the park.", tr: { ru: "Я встречаюсь с Азизом в шесть в парке.", uz: "Soat oltida Aziz bilan parkda uchrashaman." }, hl: "I'm meeting" },
          { en: "My parents are flying to Moscow on Monday.", tr: { ru: "Мои родители летят в Москву в понедельник.", uz: "Ota-onam dushanba kuni Moskvaga uchib ketishadi." }, hl: "are flying" },
          { en: "We're having dinner with Olga's family tonight.", tr: { ru: "Сегодня вечером мы ужинаем с семьёй Ольги.", uz: "Bugun kechqurun Olganing oilasi bilan kechki ovqat qilamiz." }, hl: "We're having dinner" },
          {
            en: "Dilnoza is seeing the dentist on Thursday at ten.", tr: { ru: "У Дильнозы приём у стоматолога в четверг в десять.", uz: "Dilnoza payshanba kuni soat o‘nda tish shifokori qabuliga boradi." }, hl: "is seeing the dentist",
            note: { en: "see a doctor / dentist = have an appointment with them. Here see can be in the -ing form.", ru: "see a doctor / dentist = быть на приёме у врача. В этом значении see может стоять в форме -ing.", uz: "see a doctor / dentist = shifokor qabulida bo‘lish. Bu ma’noda see -ing shaklida kela oladi." },
          },
          {
            en: "What are you doing on Saturday?", tr: { ru: "Что ты делаешь в субботу?", uz: "Shanba kuni nima qilasan?" }, hl: "What are you doing",
            note: { en: "A question about arrangements, not about now — on Saturday shows the future.", ru: "Вопрос о планах, а не о том, что происходит сейчас: on Saturday указывает на будущее.", uz: "Bu hozir haqida emas, rejalar haqidagi savol: on Saturday kelasi vaqtni ko‘rsatadi." },
          },
          { en: "Are you doing anything tonight? — No, I'm free.", tr: { ru: "Ты сегодня вечером чем-нибудь занят? — Нет, я свободен.", uz: "Bugun kechqurun biror ishing bormi? — Yo‘q, bo‘shman." }, hl: "Are you doing anything" },
          { en: "Sorry, I can't. I'm working late on Friday.", tr: { ru: "Извини, не могу. В пятницу я работаю допоздна.", uz: "Kechirasan, qila olmayman. Juma kuni kechgacha ishlayman." }, hl: "I'm working late" },
          { en: "Tom isn't coming to the party tomorrow.", tr: { ru: "Том не придёт завтра на вечеринку.", uz: "Tom ertaga ziyofatga kelmaydi." }, hl: "isn't coming" },
          { en: "What time is your cousin arriving?", tr: { ru: "Во сколько приезжает твоя двоюродная сестра?", uz: "Amakivachchang soat nechada yetib keladi?" }, hl: "is your cousin arriving" },
          { en: "My brother is getting married in June.", tr: { ru: "Мой брат женится в июне.", uz: "Akam iyun oyida uylanadi." }, hl: "is getting married" },
          {
            en: "We're going to visit Bukhara one day. We don't know when.", tr: { ru: "Когда-нибудь мы съездим в Бухару. Пока не знаем когда.", uz: "Bir kun kelib Buxoroga boramiz. Qachonligini hali bilmaymiz." }, hl: "We're going to visit",
            note: { en: "No time, no tickets — an intention, so going to.", ru: "Ни времени, ни билетов — это намерение, поэтому going to.", uz: "Vaqt ham, chipta ham yo‘q — bu niyat, shuning uchun going to." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "arrangement", ipa: "/əˈreɪndʒ.mənt/", pos: "noun", def: { en: "a plan you agree with other people, often with a time and place", ru: "план, о котором вы договорились с другими людьми, обычно со временем и местом", uz: "boshqalar bilan kelishilgan reja, odatda vaqti va joyi bilan" }, tr: { ru: "договорённость", uz: "kelishuv" }, ex: "We have an arrangement: we're meeting at six.", exTr: { ru: "Мы договорились: встречаемся в шесть.", uz: "Kelishib qo‘yganmiz: soat oltida uchrashamiz." } },
          { w: "appointment", ipa: "/əˈpɔɪnt.mənt/", pos: "noun", def: { en: "a fixed time to see a doctor, a dentist, a teacher, etc.", ru: "назначенное время встречи с врачом, стоматологом, преподавателем и т. п.", uz: "shifokor, tish shifokori, o‘qituvchi va hokazo bilan uchrashuvning belgilangan vaqti" }, tr: { ru: "запись, приём", uz: "qabul (vaqti)" }, ex: "I've got an appointment with the doctor at nine.", exTr: { ru: "У меня запись к врачу на девять.", uz: "Soat to‘qqizda shifokor qabuliga yozilganman." } },
          { w: "meet", ipa: "/miːt/", pos: "verb", def: { en: "to come together with someone at a place", ru: "встретиться с кем-то в каком-то месте", uz: "kim bilandir biror joyda uchrashish" }, tr: { ru: "встречаться", uz: "uchrashmoq" }, ex: "Let's meet outside the cinema.", exTr: { ru: "Давай встретимся у кинотеатра.", uz: "Kinoteatr oldida uchrashaylik." } },
          { w: "busy", ipa: "/ˈbɪz.i/", pos: "adjective", def: { en: "having a lot to do; not free", ru: "у которого много дел; не свободный", uz: "ishi ko‘p; bo‘sh emas" }, tr: { ru: "занятой", uz: "band" }, ex: "Sorry, I'm busy on Monday.", exTr: { ru: "Извини, в понедельник я занят.", uz: "Kechirasan, dushanba kuni bandman." } },
          { w: "free", ipa: "/friː/", pos: "adjective", def: { en: "not busy; with time to do something", ru: "не занятой; есть время на что-то", uz: "band emas; biror ish uchun vaqti bor" }, tr: { ru: "свободный", uz: "bo‘sh" }, ex: "Are you free on Sunday afternoon?", exTr: { ru: "Ты свободен в воскресенье днём?", uz: "Yakshanba kuni tushdan keyin bo‘shmisan?" } },
          { w: "diary", ipa: "/ˈdaɪə.ri/", pos: "noun", def: { en: "a small book or an app where you write your plans and appointments", ru: "книжка или приложение, куда записывают планы и встречи", uz: "rejalar va uchrashuvlar yoziladigan kichik daftar yoki ilova" }, tr: { ru: "ежедневник", uz: "kundalik daftar" }, ex: "Let me check my diary.", exTr: { ru: "Дай-ка я загляну в ежедневник.", uz: "Kundaligimni bir ko‘ray-chi." } },
          { w: "book", ipa: "/bʊk/", pos: "verb", def: { en: "to arrange to have a seat, a room or a ticket for later", ru: "заранее заказать место, номер или билет", uz: "joy, xona yoki chiptani oldindan buyurtma qilish" }, tr: { ru: "бронировать", uz: "bron qilmoq" }, ex: "Did you book a table for Friday?", exTr: { ru: "Ты забронировал столик на пятницу?", uz: "Jumaga stol bron qildingmi?" } },
          { w: "ticket", ipa: "/ˈtɪk.ɪt/", pos: "noun", def: { en: "a paper or an e-ticket that lets you travel or go to a concert or film", ru: "бумага или электронный документ, по которому можно ехать или пройти на концерт, в кино", uz: "sayohat qilish yoki konsert, kinoga kirish uchun qog‘oz yoki elektron hujjat" }, tr: { ru: "билет", uz: "chipta" }, ex: "We've got two tickets for the concert.", exTr: { ru: "У нас два билета на концерт.", uz: "Bizda konsertga ikkita chipta bor." } },
          { w: "flight", ipa: "/flaɪt/", pos: "noun", def: { en: "a journey by plane", ru: "путешествие на самолёте", uz: "samolyotda sayohat" }, tr: { ru: "рейс, перелёт", uz: "reys, parvoz" }, ex: "Our flight is leaving at seven in the morning.", exTr: { ru: "Наш рейс вылетает в семь утра.", uz: "Reysimiz ertalab soat yettida uchadi." } },
          { w: "wedding", ipa: "/ˈwed.ɪŋ/", pos: "noun", def: { en: "the day and the party when two people get married", ru: "день и праздник, когда двое людей вступают в брак", uz: "ikki kishi turmush quradigan kun va bayram" }, tr: { ru: "свадьба", uz: "to‘y" }, ex: "The whole family is going to the wedding on Saturday.", exTr: { ru: "В субботу вся семья идёт на свадьбу.", uz: "Shanba kuni butun oila to‘yga boradi." } },
          { w: "arrive", ipa: "/əˈraɪv/", pos: "verb", def: { en: "to come to a place at the end of a journey", ru: "прибыть куда-то в конце поездки", uz: "safar oxirida biror joyga yetib kelish" }, tr: { ru: "прибывать, приезжать", uz: "yetib kelmoq" }, ex: "Olga is arriving in Tashkent on Tuesday.", exTr: { ru: "Ольга приезжает в Ташкент во вторник.", uz: "Olga seshanba kuni Toshkentga yetib keladi." } },
          { w: "dentist", ipa: "/ˈden.tɪst/", pos: "noun", def: { en: "a doctor who looks after your teeth", ru: "врач, который лечит зубы", uz: "tishlarni davolaydigan shifokor" }, tr: { ru: "стоматолог", uz: "tish shifokori" }, ex: "I'm seeing the dentist tomorrow morning.", exTr: { ru: "Завтра утром я иду к стоматологу.", uz: "Ertaga ertalab tish shifokoriga boraman." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Aziz", voice: "m", text: "Hi Olga! Are you doing anything on Saturday?", tr: { ru: "Привет, Ольга! Ты чем-нибудь занята в субботу?", uz: "Salom, Olga! Shanba kuni biror ishing bormi?" } },
          { who: "Olga", voice: "f", text: "Saturday? Let me check my diary… Sorry, I'm visiting my grandmother in the morning.", tr: { ru: "В субботу? Дай-ка загляну в ежедневник… Извини, утром я еду к бабушке.", uz: "Shanba kunimi? Kundaligimni bir ko‘ray-chi… Kechirasan, ertalab buvimnikiga boraman." } },
          { who: "Aziz", voice: "m", text: "What about the afternoon? Some friends and I are playing football in the park at four.", tr: { ru: "А днём? Мы с друзьями играем в футбол в парке в четыре.", uz: "Tushdan keyin-chi? Do‘stlarim bilan soat to‘rtda parkda futbol o‘ynaymiz." } },
          { who: "Olga", voice: "f", text: "Hmm, I'm meeting Anna at three, but we're only having coffee. I can come after that.", tr: { ru: "Хм, в три я встречаюсь с Анной, но мы просто пьём кофе. Потом смогу прийти.", uz: "Hmm, soat uchda Anna bilan uchrashaman, lekin shunchaki qahva ichamiz. Undan keyin kela olaman." } },
          { who: "Aziz", voice: "m", text: "Great! And what are you doing on Sunday?", tr: { ru: "Отлично! А что ты делаешь в воскресенье?", uz: "Zo‘r! Yakshanba kuni-chi, nima qilasan?" } },
          { who: "Olga", voice: "f", text: "Nothing. I'm free on Sunday.", tr: { ru: "Ничего. В воскресенье я свободна.", uz: "Hech narsa. Yakshanba kuni bo‘shman." } },
          { who: "Aziz", voice: "m", text: "Then let's go to the cinema. I can book the tickets online.", tr: { ru: "Тогда пойдём в кино. Я могу забронировать билеты онлайн.", uz: "Unda kinoga boraylik. Chiptalarni internetda bron qila olaman." } },
          { who: "Olga", voice: "f", text: "Perfect. See you on Saturday at four!", tr: { ru: "Отлично. До встречи в субботу в четыре!", uz: "Ajoyib. Shanba kuni soat to‘rtda ko‘rishguncha!" } },
        ],
      },
      {
        t: "reading", title: "Dilnoza's busy week",
        text: "Dilnoza is a student in Tashkent, and next week is very busy for her. On Monday evening she's having dinner with her grandparents. On Tuesday she's seeing the dentist at nine, and after that she's meeting her group at the library to work on a project. On Wednesday her cousin Lola is arriving from Samarkand by train, so Dilnoza is meeting her at the station. On Thursday they're going to a concert — they bought the tickets last month. On Friday Dilnoza isn't doing anything special. She's free! And on Saturday the whole family is going to her uncle's wedding. Dilnoza is going to buy a new dress for it, but she doesn't know where yet.",
        tr: {
          ru: "Дильноза — студентка в Ташкенте, и следующая неделя у неё очень загруженная. В понедельник вечером она ужинает с бабушкой и дедушкой. Во вторник в девять она идёт к стоматологу, а после этого встречается со своей группой в библиотеке, чтобы поработать над проектом. В среду из Самарканда на поезде приезжает её двоюродная сестра Лола, поэтому Дильноза встречает её на вокзале. В четверг они идут на концерт — билеты они купили месяц назад. В пятницу у Дильнозы нет никаких особых дел. Она свободна! А в субботу вся семья идёт на свадьбу её дяди. Дильноза собирается купить к ней новое платье, но пока не знает где.",
          uz: "Dilnoza Toshkentda talaba, kelasi hafta esa u uchun juda band. Dushanba kuni kechqurun u buvisi va bobosi bilan kechki ovqat qiladi. Seshanba kuni soat to‘qqizda tish shifokoriga boradi, undan keyin loyiha ustida ishlash uchun guruhi bilan kutubxonada uchrashadi. Chorshanba kuni Samarqanddan poyezdda amakivachchasi Lola keladi, shuning uchun Dilnoza uni vokzalda kutib oladi. Payshanba kuni ular konsertga boradi — chiptalarni o‘tgan oy sotib olishgan. Juma kuni Dilnozaning alohida ishi yo‘q. U bo‘sh! Shanba kuni esa butun oila amakisining to‘yiga boradi. Dilnoza to‘y uchun yangi ko‘ylak sotib olmoqchi, lekin qayerdan olishni hali bilmaydi.",
        },
        note: {
          en: "Notice: all the fixed arrangements use the Present Continuous. Only the dress uses going to — it's an intention, not an arrangement yet.",
          ru: "Обратите внимание: все твёрдые договорённости выражены через Present Continuous. Только платье — с going to: это намерение, а не договорённость.",
          uz: "E’tibor bering: barcha aniq kelishuvlar Present Continuous bilan berilgan. Faqat ko‘ylak going to bilan — bu hali kelishuv emas, niyat.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I meet Aziz tomorrow at six.", right: "I'm meeting Aziz tomorrow at six.",
            why: { en: "In Russian and Uzbek the present tense is fine here, but in English an arrangement needs the Present Continuous, not the Present Simple.", ru: "В русском здесь подходит настоящее время («встречаюсь»), но в английском для договорённости нужен Present Continuous, а не Present Simple.", uz: "O‘zbek tilida bu yerda hozirgi-kelasi zamon yetarli (“uchrashaman”), lekin ingliz tilida kelishuv uchun Present Simple emas, Present Continuous kerak." },
          },
          {
            wrong: "What do you do on Saturday?", right: "What are you doing on Saturday?",
            why: { en: "What do you do…? asks about habits or your job. For plans this Saturday, ask What are you doing…?", ru: "What do you do…? — вопрос о привычках или профессии. О планах на эту субботу спрашивают What are you doing…?", uz: "What do you do…? — odatlar yoki kasb haqidagi savol. Shu shanbadagi rejalar haqida What are you doing…? deb so‘raladi." },
          },
          {
            wrong: "I'm meet my friends tonight.", right: "I'm meeting my friends tonight.",
            why: { en: "The Present Continuous needs be + verb-ing.", ru: "Present Continuous = be + глагол с -ing.", uz: "Present Continuous = be + fe’l-ing." },
          },
          {
            wrong: "It's raining tomorrow.", right: "It's going to rain tomorrow.",
            why: { en: "Nobody can arrange the weather, so use going to (or will) for weather predictions.", ru: "О погоде нельзя договориться, поэтому для прогноза погоды используйте going to (или will).", uz: "Ob-havo bilan kelishib bo‘lmaydi, shuning uchun ob-havo bashorati uchun going to (yoki will) ishlating." },
          },
          {
            wrong: "She flying to London on Monday.", right: "She's flying to London on Monday.",
            why: { en: "Don't forget is / are: She is (She's) flying…", ru: "Не забывайте is / are: She is (She's) flying…", uz: "is / are ni unutmang: She is (She's) flying…" },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-pcont-e1", kind: "mc", instr: CHOOSE,
          prompt: "I ___ Aziz at the café at six. We agreed yesterday.",
          options: ["meet", "am meeting", "meeting"], answer: 1,
          wrong: {
            0: { en: "The Present Simple is for habits. This is a fixed arrangement.", ru: "Present Simple — для привычек. Здесь договорённость.", uz: "Present Simple odatlar uchun. Bu yerda esa kelishuv." },
            2: { en: "You need am before meeting.", ru: "Перед meeting нужно am.", uz: "meeting dan oldin am kerak." },
          },
          hint: { en: "We agreed = an arrangement.", ru: "We agreed — значит, договорённость.", uz: "We agreed — demak, kelishuv." },
          why: { en: "An arrangement with a time and a place: I am meeting Aziz at the café at six.", ru: "Договорённость с временем и местом: I am meeting Aziz at the café at six.", uz: "Vaqt va joyi belgilangan kelishuv: I am meeting Aziz at the café at six." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pcont-e2", kind: "fill", instr: FILL_VERB,
          prompt: "My parents ___ (fly) to Moscow on Monday.",
          answer: ["are flying", "'re flying", "re flying"],
          tr: { ru: "Мои родители летят в Москву в понедельник.", uz: "Ota-onam dushanba kuni Moskvaga uchib ketishadi." },
          hint: { en: "my parents = they → are + -ing.", ru: "my parents = they → are + -ing.", uz: "my parents = they → are + -ing." },
          why: { en: "They have tickets for Monday: My parents are flying to Moscow on Monday.", ru: "У них билеты на понедельник: My parents are flying to Moscow on Monday.", uz: "Ularda dushanbaga chipta bor: My parents are flying to Moscow on Monday." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pcont-e3", kind: "fill",
          instr: { en: "Write the negative form of the verb in brackets.", ru: "Напишите отрицательную форму глагола в скобках.", uz: "Qavs ichidagi fe’lning inkor shaklini yozing." },
          prompt: "She ___ (not / come) to the lesson tomorrow.",
          answer: ["isn't coming", "is not coming", "'s not coming", "s not coming"],
          tr: { ru: "Завтра она не придёт на урок.", uz: "U ertaga darsga kelmaydi." },
          hint: { en: "isn't + verb-ing. come → coming (drop -e).", ru: "isn't + глагол с -ing. come → coming (-e выпадает).", uz: "isn't + fe’l-ing. come → coming (-e tushadi)." },
          why: { en: "She isn't coming to the lesson tomorrow. — come loses its -e: coming.", ru: "She isn't coming to the lesson tomorrow. — у come выпадает -e: coming.", uz: "She isn't coming to the lesson tomorrow. — come da -e tushib qoladi: coming." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pcont-e4", kind: "fill", instr: FILL_VERB,
          prompt: "We ___ (have) a party on Friday. Can you come?",
          answer: ["are having", "'re having", "re having"],
          tr: { ru: "В пятницу у нас вечеринка. Придёшь?", uz: "Juma kuni bizda ziyofat bo‘ladi. Kela olasanmi?" },
          hint: { en: "have → having.", ru: "have → having.", uz: "have → having." },
          why: { en: "We are having a party on Friday — the party is arranged and people are invited.", ru: "We are having a party on Friday — вечеринка организована, гости приглашены.", uz: "We are having a party on Friday — ziyofat tashkil qilingan, mehmonlar taklif qilingan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pcont-e5", kind: "order", instr: ORDER_Q,
          words: ["What", "time", "is", "Olga", "arriving?"],
          tr: { ru: "Во сколько приезжает Ольга?", uz: "Olga soat nechada yetib keladi?" },
          hint: { en: "What time + is + subject + verb-ing?", ru: "What time + is + подлежащее + глагол с -ing?", uz: "What time + is + ega + fe’l-ing?" },
          why: { en: "What time is Olga arriving? — be comes before the subject in questions.", ru: "What time is Olga arriving? — в вопросе be стоит перед подлежащим.", uz: "What time is Olga arriving? — savolda be egadan oldin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pcont-e6", kind: "order", instr: ORDER_Q,
          words: ["Where", "is", "your", "brother", "staying?"], extra: ["does"],
          tr: { ru: "Где остановится твой брат?", uz: "Akang qayerda qoladi?" },
          hint: { en: "No do / does in the Present Continuous. One word is extra.", ru: "В Present Continuous do / does не нужны. Одно слово лишнее.", uz: "Present Continuous da do / does kerak emas. Bitta so‘z ortiqcha." },
          why: { en: "Where is your brother staying? — is + subject + verb-ing; does is extra.", ru: "Where is your brother staying? — is + подлежащее + глагол с -ing; does лишнее.", uz: "Where is your brother staying? — is + ega + fe’l-ing; does ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pcont-e7", kind: "match",
          instr: { en: "Match the questions with the answers.", ru: "Соедините вопросы с ответами.", uz: "Savollarni javoblar bilan moslang." },
          pairs: [
            { en: "Are you doing anything tonight?", m: { en: "No, nothing. I'm free.", ru: "No, nothing. I'm free. — Нет, ничего. Я свободен.", uz: "No, nothing. I'm free. — Yo‘q, hech narsa. Bo‘shman." } },
            { en: "What are you doing on Friday?", m: { en: "I'm seeing the dentist.", ru: "I'm seeing the dentist. — Иду к стоматологу.", uz: "I'm seeing the dentist. — Tish shifokoriga boraman." } },
            { en: "What time is the plane arriving?", m: { en: "At half past nine.", ru: "At half past nine. — В половине десятого.", uz: "At half past nine. — Soat to‘qqiz yarimda." } },
            { en: "Who is Aziz meeting?", m: { en: "His cousin from Bukhara.", ru: "His cousin from Bukhara. — Своего двоюродного брата из Бухары.", uz: "His cousin from Bukhara. — Buxorolik amakivachchasini." } },
            { en: "Where are you having the party?", m: { en: "At our house.", ru: "At our house. — У нас дома.", uz: "At our house. — Bizning uyda." } },
          ],
          hint: { en: "Look at the question word: what time, who, where…", ru: "Смотрите на вопросительное слово: what time, who, where…", uz: "So‘roq so‘ziga qarang: what time, who, where…" },
          why: { en: "What time → a time; Who → a person; Where → a place; What are you doing → an activity; Are you doing anything → yes / no.", ru: "What time → время; Who → человек; Where → место; What are you doing → занятие; Are you doing anything → да / нет.", uz: "What time → vaqt; Who → odam; Where → joy; What are you doing → mashg‘ulot; Are you doing anything → ha / yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pcont-e8", kind: "fix", instr: FIX,
          sentence: "She's meet her friends at the cinema tonight.", at: 1, answer: ["meeting"],
          hint: { en: "be + verb-ing.", ru: "be + глагол с -ing.", uz: "be + fe’l-ing." },
          why: { en: "She's (= she is) needs the -ing form: She's meeting her friends at the cinema tonight.", ru: "После She's (= she is) нужна форма с -ing: She's meeting her friends at the cinema tonight.", uz: "She's (= she is) dan keyin -ing shakli kerak: She's meeting her friends at the cinema tonight." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pcont-e9", kind: "fix", instr: FIX,
          sentence: "I'm meeting Olga in Friday afternoon.", at: 3, answer: ["on"],
          hint: { en: "Which preposition do we use with days?", ru: "Какой предлог употребляется с днями недели?", uz: "Hafta kunlari bilan qaysi predlog ishlatiladi?" },
          why: { en: "Days (and day + part of the day) take on: on Friday, on Friday afternoon.", ru: "С днями недели (и с «день + часть дня») употребляется on: on Friday, on Friday afternoon.", uz: "Hafta kunlari (va “kun + kun qismi”) bilan on ishlatiladi: on Friday, on Friday afternoon." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pcont-e10", kind: "mc", instr: CHOOSE,
          prompt: "It ___ tomorrow. Take an umbrella.",
          options: ["is going to rain", "is raining", "rains"], answer: 0,
          wrong: {
            1: { en: "The weather is not an arrangement — nobody can arrange rain.", ru: "Погода — не договорённость: о дожде нельзя договориться.", uz: "Ob-havo kelishuv emas — yomg‘ir bilan kelishib bo‘lmaydi." },
            2: { en: "The Present Simple is not used for this prediction.", ru: "Present Simple для такого прогноза не используется.", uz: "Bunday bashorat uchun Present Simple ishlatilmaydi." },
          },
          hint: { en: "Is it an arrangement or a prediction?", ru: "Это договорённость или прогноз?", uz: "Bu kelishuvmi yoki bashoratmi?" },
          why: { en: "For weather predictions use going to (or will): It is going to rain tomorrow.", ru: "Для прогноза погоды — going to (или will): It is going to rain tomorrow.", uz: "Ob-havo bashorati uchun going to (yoki will): It is going to rain tomorrow." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pcont-e11", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is a fixed arrangement?",
          options: ["I'm going to learn Chinese one day.", "I'm having lunch with my boss at one tomorrow.", "I'm going to be rich!"], answer: 1,
          wrong: {
            0: { en: "one day = no fixed time. It's an intention.", ru: "one day — нет точного времени. Это намерение.", uz: "one day — aniq vaqt yo‘q. Bu niyat." },
            2: { en: "This is a hope or a prediction, not an arrangement.", ru: "Это надежда или прогноз, а не договорённость.", uz: "Bu umid yoki bashorat, kelishuv emas." },
          },
          hint: { en: "Look for another person and an exact time.", ru: "Ищите другого человека и точное время.", uz: "Boshqa odam va aniq vaqtni qidiring." },
          why: { en: "Lunch with my boss at one tomorrow — another person and a time: a fixed arrangement in the Present Continuous.", ru: "Обед с начальником завтра в час — есть другой человек и время: договорённость, Present Continuous.", uz: "Ertaga soat birda boshliq bilan tushlik — boshqa odam va vaqt bor: kelishuv, Present Continuous." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pcont-e12", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I'm visiting my aunt on Sunday.", "I visiting my aunt on Sunday.", "Is Tom coming to dinner tonight?", "Does Tom coming to dinner tonight?", "We aren't going out this evening."], answer: [0, 2, 4],
          hint: { en: "Every sentence needs am / is / are + -ing.", ru: "В каждом предложении нужно am / is / are + -ing.", uz: "Har bir gapda am / is / are + -ing kerak." },
          why: {
            en: "Correct: I'm visiting…, Is Tom coming…?, We aren't going out… “I visiting” has no am; “Does Tom coming” uses does instead of is.",
            ru: "Верно: I'm visiting…, Is Tom coming…?, We aren't going out… В «I visiting» нет am, а в «Does Tom coming» вместо is стоит does.",
            uz: "To‘g‘ri: I'm visiting…, Is Tom coming…?, We aren't going out… “I visiting” da am yo‘q; “Does Tom coming” da is o‘rniga does turibdi.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pcont-e13", kind: "mc", instr: CHOOSE,
          prompt: "Read “Dilnoza's busy week”. What is Dilnoza doing on Wednesday?",
          options: ["She's seeing the dentist.", "She's meeting her cousin at the station.", "She's going to a concert."], answer: 1,
          wrong: {
            0: { en: "The dentist is on Tuesday.", ru: "К стоматологу она идёт во вторник.", uz: "Tish shifokoriga seshanba kuni boradi." },
            2: { en: "The concert is on Thursday.", ru: "Концерт — в четверг.", uz: "Konsert payshanba kuni." },
          },
          hint: { en: "Find “On Wednesday” in the text.", ru: "Найдите в тексте «On Wednesday».", uz: "Matndan “On Wednesday” ni toping." },
          why: { en: "On Wednesday her cousin Lola is arriving from Samarkand, so Dilnoza is meeting her at the station.", ru: "В среду приезжает Лола из Самарканда, поэтому Дильноза встречает её на вокзале.", uz: "Chorshanba kuni Samarqanddan Lola keladi, shuning uchun Dilnoza uni vokzalda kutib oladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pcont-e14", kind: "listen", instr: LISTEN,
          say: "Hi Madina, it's Anna. Sorry, I can't come to the cinema on Thursday. I'm meeting my cousin at the airport. Are you free on Friday?",
          prompt: "Why can't Anna go to the cinema on Thursday?",
          options: ["She's working late.", "She's meeting her cousin at the airport.", "She's flying to Moscow."], answer: 1,
          hint: { en: "Listen for “I'm meeting…”.", ru: "Слушайте «I'm meeting…».", uz: "“I'm meeting…” ga quloq soling." },
          why: { en: "I'm meeting my cousin at the airport — an arrangement on Thursday.", ru: "I'm meeting my cousin at the airport — у неё договорённость на четверг.", uz: "I'm meeting my cousin at the airport — uning payshanba kuni kelishuvi bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pcont-e15", kind: "listen", instr: LISTEN,
          say: "My week? On Monday I'm playing tennis, on Tuesday I'm studying with Timur, and on Wednesday I'm having dinner with my parents.",
          prompt: "What is the speaker doing on Tuesday?",
          options: ["Playing tennis", "Studying with Timur", "Having dinner with his parents"], answer: 1,
          hint: { en: "Listen for “on Tuesday”.", ru: "Слушайте «on Tuesday».", uz: "“on Tuesday” ga quloq soling." },
          why: { en: "On Tuesday I'm studying with Timur.", ru: "On Tuesday I'm studying with Timur. — Во вторник он занимается с Тимуром.", uz: "On Tuesday I'm studying with Timur. — Seshanba kuni u Timur bilan dars qiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pcont-e16", kind: "dict", instr: DICT,
          say: "What are you doing at the weekend?",
          answer: ["What are you doing at the weekend?", "What're you doing at the weekend?"],
          hint: { en: "Six words. A question about plans.", ru: "Шесть слов. Вопрос о планах.", uz: "Olti so‘z. Rejalar haqida savol." },
          why: { en: "What are you doing at the weekend? — the most common question about someone's arrangements.", ru: "What are you doing at the weekend? — самый частый вопрос о чьих-то планах.", uz: "What are you doing at the weekend? — birovning rejalari haqidagi eng ko‘p beriladigan savol." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: Anna invites you to meet. Read Sam's part aloud. Then do it again with your real plans for Saturday.",
          ru: "Ролевая игра: Анна приглашает вас встретиться. Прочитайте вслух реплики Сэма. Затем повторите, рассказывая о своих настоящих планах на субботу.",
          uz: "Rolli o‘yin: Anna sizni uchrashuvga taklif qiladi. Semning gaplarini ovoz chiqarib o‘qing. Keyin shanba kungi haqiqiy rejalaringiz bilan yana takrorlang.",
        },
        lines: [
          { who: "Anna", voice: "f", text: "Hi! Are you doing anything on Saturday?", tr: { ru: "Привет! Ты чем-нибудь занят в субботу?", uz: "Salom! Shanba kuni biror ishing bormi?" } },
          { who: "Sam", voice: "m", text: "Let me check my diary. I'm playing football in the morning, but I'm free in the afternoon.", tr: { ru: "Дай загляну в ежедневник. Утром я играю в футбол, но днём я свободен.", uz: "Kundaligimni ko‘ray-chi. Ertalab futbol o‘ynayman, lekin tushdan keyin bo‘shman." } },
          { who: "Anna", voice: "f", text: "Great! Some friends and I are going to the new café at three. Do you want to come?", tr: { ru: "Отлично! Мы с друзьями идём в новое кафе в три. Хочешь с нами?", uz: "Zo‘r! Do‘stlarim bilan soat uchda yangi kafega boramiz. Kelishni xohlaysanmi?" } },
          { who: "Sam", voice: "m", text: "Sounds good! Who's coming?", tr: { ru: "Звучит здорово! А кто идёт?", uz: "Yaxshi fikr! Kimlar keladi?" } },
          { who: "Anna", voice: "f", text: "Olga and Timur. We're meeting outside the metro station.", tr: { ru: "Ольга и Тимур. Встречаемся у станции метро.", uz: "Olga va Timur. Metro bekati oldida uchrashamiz." } },
          { who: "Sam", voice: "m", text: "Perfect. See you at three on Saturday!", tr: { ru: "Отлично. Увидимся в субботу в три!", uz: "Ajoyib. Shanba kuni soat uchda ko‘rishamiz!" } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write a message to a friend about your arrangements for next week (50–70 words). Say what you are doing on three or four days, and suggest a day to meet.",
          ru: "Напишите сообщение другу о своих договорённостях на следующую неделю (50–70 слов). Расскажите, что вы делаете в три-четыре дня, и предложите день для встречи.",
          uz: "Do‘stingizga kelasi haftadagi kelishuvlaringiz haqida xabar yozing (50–70 so‘z). Uch-to‘rt kunda nima qilishingizni ayting va uchrashish uchun bir kunni taklif qiling.",
        },
        tips: [
          { en: "Use am / is / are + -ing and a day or time: On Monday I'm…", ru: "Используйте am / is / are + -ing и день или время: On Monday I'm…", uz: "am / is / are + -ing va kun yoki vaqtni ishlating: On Monday I'm…" },
          { en: "Use on with days and at with times: on Friday, at six.", ru: "С днями — on, со временем — at: on Friday, at six.", uz: "Kunlar bilan on, soat bilan at: on Friday, at six." },
          { en: "End with a question: Are you doing anything on…?", ru: "Закончите вопросом: Are you doing anything on…?", uz: "Savol bilan yakunlang: Are you doing anything on…?" },
        ],
        model: "Hi Timur! Next week is really busy for me. On Monday I'm seeing the dentist at nine. On Tuesday evening I'm having dinner with my grandparents. On Wednesday I'm playing football with my brother after school. On Thursday my cousin is arriving from Bukhara, so I'm meeting her at the station. But I'm free on Friday! Are you doing anything then? Let's go to the cinema. Madina",
        modelTr: {
          ru: "Привет, Тимур! Следующая неделя у меня очень загруженная. В понедельник в девять я иду к стоматологу. Во вторник вечером я ужинаю с бабушкой и дедушкой. В среду после школы я играю в футбол с братом. В четверг из Бухары приезжает моя двоюродная сестра, поэтому я встречаю её на вокзале. Но в пятницу я свободна! Ты чем-нибудь занят в этот день? Давай сходим в кино. Мадина",
          uz: "Salom, Timur! Kelasi hafta men uchun juda band. Dushanba kuni soat to‘qqizda tish shifokoriga boraman. Seshanba kuni kechqurun buvim va bobom bilan kechki ovqat qilaman. Chorshanba kuni maktabdan keyin ukam bilan futbol o‘ynayman. Payshanba kuni Buxorodan amakivachcham keladi, shuning uchun uni vokzalda kutib olaman. Lekin juma kuni bo‘shman! O‘sha kuni biror ishing bormi? Kinoga boraylik. Madina",
        },
      },
    ],
    quiz: [
      {
        id: "a2-pcont-q1", kind: "mc", instr: CHOOSE,
        prompt: "I can't come on Monday. I ___ my grandmother — she's expecting me.",
        options: ["visit", "am visiting", "visiting"], answer: 1,
        hint: { en: "An arrangement: be + -ing.", ru: "Договорённость: be + -ing.", uz: "Kelishuv: be + -ing." },
        why: { en: "She's expecting me = it's arranged: I am visiting my grandmother.", ru: "Бабушка меня ждёт — значит, договорились: I am visiting my grandmother.", uz: "Buvim meni kutyapti — demak, kelishilgan: I am visiting my grandmother." },
      },
      {
        id: "a2-pcont-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "What time ___ your sister arriving?",
        answer: ["is"],
        tr: { ru: "Во сколько приезжает твоя сестра?", uz: "Opang soat nechada yetib keladi?" },
        hint: { en: "your sister = she.", ru: "your sister = she.", uz: "your sister = she." },
        why: { en: "What time is your sister arriving? — is for she, before the subject.", ru: "What time is your sister arriving? — is для she, перед подлежащим.", uz: "What time is your sister arriving? — she uchun is, egadan oldin." },
      },
      {
        id: "a2-pcont-q3", kind: "order", instr: ORDER_Q,
        words: ["Where", "are", "you", "having", "lunch?"],
        tr: { ru: "Где ты обедаешь?", uz: "Qayerda tushlik qilasan?" },
        hint: { en: "Where + are + you + verb-ing?", ru: "Where + are + you + глагол с -ing?", uz: "Where + are + you + fe’l-ing?" },
        why: { en: "Where are you having lunch? — question word, be, subject, verb-ing.", ru: "Where are you having lunch? — вопросительное слово, be, подлежащее, глагол с -ing.", uz: "Where are you having lunch? — so‘roq so‘zi, be, ega, fe’l-ing." },
      },
      {
        id: "a2-pcont-q4", kind: "fix", instr: FIX,
        sentence: "We are meet the teacher at five tomorrow.", at: 2, answer: ["meeting"],
        hint: { en: "are + verb-ing.", ru: "are + глагол с -ing.", uz: "are + fe’l-ing." },
        why: { en: "We are meeting the teacher at five tomorrow. — the Present Continuous needs -ing.", ru: "We are meeting the teacher at five tomorrow. — в Present Continuous нужен -ing.", uz: "We are meeting the teacher at five tomorrow. — Present Continuous da -ing kerak." },
      },
      {
        id: "a2-pcont-q5", kind: "mc",
        instr: { en: "Choose the sentence that is NOT correct.", ru: "Выберите НЕправильное предложение.", uz: "NOTO‘G‘RI gapni tanlang." },
        prompt: "Which sentence is wrong?",
        options: ["It's going to snow tomorrow.", "It's snowing tomorrow.", "I'm meeting Sara tomorrow."], answer: 1,
        hint: { en: "Can you arrange the weather?", ru: "Можно ли договориться о погоде?", uz: "Ob-havo bilan kelishib bo‘ladimi?" },
        why: { en: "The weather is not an arrangement: say It's going to snow tomorrow, not It's snowing tomorrow.", ru: "Погода — не договорённость: It's going to snow tomorrow, а не It's snowing tomorrow.", uz: "Ob-havo kelishuv emas: It's snowing tomorrow emas, It's going to snow tomorrow deyiladi." },
      },
    ],
  },
  {
    id: "a2-will", level: "a2", unit: "a2-u3", title: "will: predictions and decisions",
    mins: 20, skills: ["grammar", "vocabulary", "speaking"],
    goal: {
      en: "You will be able to give your opinion about the future with will, make quick decisions (I'll have the soup), offer help and make promises — and know when NOT to use will.",
      ru: "Вы сможете высказывать мнение о будущем с помощью will, принимать решения на ходу (I'll have the soup), предлагать помощь и давать обещания — и будете знать, когда will НЕ используется.",
      uz: "Siz will yordamida kelajak haqida fikr bildira olasiz, joyida qaror qabul qila olasiz (I'll have the soup), yordam taklif qilib, va’da bera olasiz — va will qachon ISHLATILMASLIGINI bilasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "will / won't: predictions and opinions", ru: "will / won't: прогнозы и мнения", uz: "will / won't: bashorat va fikrlar" },
        body: {
          en: "will + base verb is the same for all persons: I will, she will, they will. In speech we usually say 'll: I'll, she'll, it'll. The negative is won't (= will not). We use will for predictions that come from what we think, believe or hope — often with I think, I'm sure, I hope, probably, maybe.",
          ru: "will + глагол в начальной форме одинаков для всех лиц: I will, she will, they will. В разговорной речи обычно говорят 'll: I'll, she'll, it'll. Отрицание — won't (= will not). Will используется для прогнозов, которые основаны на нашем мнении, уверенности или надежде, часто со словами I think, I'm sure, I hope, probably, maybe.",
          uz: "will + fe’lning boshlang‘ich shakli barcha shaxslar uchun bir xil: I will, she will, they will. So‘zlashuvda odatda 'll deyiladi: I'll, she'll, it'll. Inkori — won't (= will not). will o‘ylaganimiz, ishonganimiz yoki umid qilganimizga asoslangan bashoratlar uchun ishlatiladi, ko‘pincha I think, I'm sure, I hope, probably, maybe so‘zlari bilan.",
        },
        rules: [
          { en: "+ I'll / you'll / she'll / we'll + verb: It'll be cold tomorrow.", ru: "+ I'll / you'll / she'll / we'll + глагол: It'll be cold tomorrow.", uz: "+ I'll / you'll / she'll / we'll + fe’l: It'll be cold tomorrow." },
          { en: "− won't + verb: She won't come. (won't = will not)", ru: "− won't + глагол: She won't come. (won't = will not)", uz: "− won't + fe’l: She won't come. (won't = will not)" },
          { en: "? Will + subject + verb? Will you help me? — Yes, I will. / No, I won't.", ru: "? Will + подлежащее + глагол? Will you help me? — Yes, I will. / No, I won't.", uz: "? Will + ega + fe’l? Will you help me? — Yes, I will. / No, I won't." },
          { en: "Put the negative in think: I don't think it will rain. (more natural than I think it won't rain)", ru: "Отрицание ставится к think: I don't think it will rain. (естественнее, чем I think it won't rain)", uz: "Inkor think ga qo‘shiladi: I don't think it will rain. (I think it won't rain dan ko‘ra tabiiyroq)" },
          { en: "probably goes after will but before won't: He'll probably come. / He probably won't come.", ru: "probably ставится после will, но перед won't: He'll probably come. / He probably won't come.", uz: "probably will dan keyin, lekin won't dan oldin keladi: He'll probably come. / He probably won't come." },
        ],
        pattern: "subject + will ('ll) / won't + verb",
      },
      {
        t: "explain",
        head: { en: "Quick decisions, offers and promises", ru: "Решения на ходу, предложения и обещания", uz: "Joyida qarorlar, takliflar va va’dalar" },
        body: {
          en: "We also use will when we decide something at the moment of speaking — we didn't plan it before: It's cold. I'll close the window. In a café: I'll have the soup, please. Will is also for offers (I'll carry your bag.), promises (I'll call you tonight. I won't tell anyone.) and requests (Will you help me?). But don't use will for plans you made earlier: use going to or the Present Continuous.",
          ru: "Will также используется, когда мы принимаем решение в момент речи — заранее мы этого не планировали: It's cold. I'll close the window. В кафе: I'll have the soup, please. Will нужен и для предложений помощи (I'll carry your bag.), обещаний (I'll call you tonight. I won't tell anyone.) и просьб (Will you help me?). Но для планов, принятых заранее, will не подходит: используйте going to или Present Continuous.",
          uz: "will gapirish paytida qabul qilingan qaror uchun ham ishlatiladi — oldindan rejalashtirmaganmiz: It's cold. I'll close the window. Kafeda: I'll have the soup, please. will yordam taklif qilish (I'll carry your bag.), va’da berish (I'll call you tonight. I won't tell anyone.) va iltimos (Will you help me?) uchun ham kerak. Lekin oldindan tuzilgan reja uchun will to‘g‘ri kelmaydi: going to yoki Present Continuous ishlating.",
        },
        rules: [
          { en: "Decision now: The phone's ringing. — I'll get it!", ru: "Решение сейчас: The phone's ringing. — I'll get it!", uz: "Hozirgi qaror: The phone's ringing. — I'll get it!" },
          { en: "Offer: That bag looks heavy. I'll help you. · Question offer: Shall I open the window?", ru: "Предложение: That bag looks heavy. I'll help you. · Предложение-вопрос: Shall I open the window? (Открыть окно?)", uz: "Taklif: That bag looks heavy. I'll help you. · Savol shaklidagi taklif: Shall I open the window? (Derazani ochaymi?)" },
          { en: "Promise: I'll be on time, I promise. · I won't forget.", ru: "Обещание: I'll be on time, I promise. · I won't forget.", uz: "Va’da: I'll be on time, I promise. · I won't forget." },
          { en: "NOT for plans made before: I'm going to visit my aunt tomorrow — I bought the ticket yesterday. (NOT I will visit…)", ru: "НЕ для планов, принятых заранее: I'm going to visit my aunt tomorrow — I bought the ticket yesterday. (НЕ I will visit…)", uz: "Oldindan tuzilgan reja uchun EMAS: I'm going to visit my aunt tomorrow — I bought the ticket yesterday. (I will visit… — XATO.)" },
          { en: "No to after will: I'll call you. (NOT I'll to call / I will calls)", ru: "После will частица to не нужна: I'll call you. (НЕ I'll to call / I will calls)", uz: "will dan keyin to kerak emas: I'll call you. (I'll to call / I will calls — XATO.)" },
        ],
        pattern: "decision now / offer / promise → I'll + verb",
      },
      {
        t: "examples",
        items: [
          { en: "I think it will be sunny tomorrow.", tr: { ru: "Думаю, завтра будет солнечно.", uz: "Menimcha, ertaga havo quyoshli bo‘ladi." }, hl: "will be" },
          { en: "People will probably live on Mars one day.", tr: { ru: "Когда-нибудь люди, вероятно, будут жить на Марсе.", uz: "Bir kun kelib odamlar, ehtimol, Marsda yashaydi." }, hl: "will probably live" },
          {
            en: "I don't think Timur will pass the exam.", tr: { ru: "Не думаю, что Тимур сдаст экзамен.", uz: "Timur imtihondan o‘tadi deb o‘ylamayman." }, hl: "don't think",
            note: { en: "The negative goes with think, not with will.", ru: "Отрицание ставится к think, а не к will.", uz: "Inkor will ga emas, think ga qo‘shiladi." },
          },
          { en: "She probably won't come to the party.", tr: { ru: "Она, скорее всего, не придёт на вечеринку.", uz: "U, ehtimol, ziyofatga kelmaydi." }, hl: "probably won't" },
          { en: "Don't worry. You'll love Samarkand!", tr: { ru: "Не волнуйся. Тебе понравится Самарканд!", uz: "Xavotir olma. Samarqand senga juda yoqadi!" }, hl: "You'll love" },
          {
            en: "I'll have the chicken soup, please.", tr: { ru: "Мне куриный суп, пожалуйста.", uz: "Menga tovuq sho‘rva, iltimos." }, hl: "I'll have",
            note: { en: "Ordering in a café: you decide now, so will.", ru: "Заказ в кафе: решение принимается сейчас, поэтому will.", uz: "Kafeda buyurtma: qaror hozir qabul qilinadi, shuning uchun will." },
          },
          { en: "It's hot in here. I'll open the window.", tr: { ru: "Здесь жарко. Я открою окно.", uz: "Bu yer issiq. Derazani ochaman." }, hl: "I'll open" },
          { en: "Your bag looks heavy. I'll carry it for you.", tr: { ru: "Сумка у тебя тяжёлая. Давай я понесу.", uz: "Sumkang og‘irga o‘xshaydi. Men ko‘tarib beraman." }, hl: "I'll carry" },
          { en: "I'll call you tonight. I promise.", tr: { ru: "Я позвоню тебе вечером. Обещаю.", uz: "Bugun kechqurun senga qo‘ng‘iroq qilaman. Va’da beraman." }, hl: "I'll call you" },
          { en: "Don't worry, I won't tell anyone.", tr: { ru: "Не волнуйся, я никому не скажу.", uz: "Xavotir olma, hech kimga aytmayman." }, hl: "won't tell" },
          { en: "Will you help me with my homework? — Yes, of course I will.", tr: { ru: "Поможешь мне с домашним заданием? — Да, конечно.", uz: "Uy vazifamga yordam berasanmi? — Ha, albatta." }, hl: "Will you help me" },
          {
            en: "Shall I make some tea?", tr: { ru: "Сделать чаю?", uz: "Choy damlab beraymi?" }, hl: "Shall I",
            note: { en: "Shall I…? = an offer as a question.", ru: "Shall I…? — предложение помощи в форме вопроса.", uz: "Shall I…? — savol shaklidagi taklif." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "probably", ipa: "/ˈprɒb.ə.bli/", pos: "adverb", def: { en: "almost certainly; very likely", ru: "почти наверняка; очень вероятно", uz: "deyarli aniq; katta ehtimol bilan" }, tr: { ru: "вероятно", uz: "ehtimol" }, ex: "It will probably snow tonight.", exTr: { ru: "Сегодня ночью, вероятно, пойдёт снег.", uz: "Bugun kechasi, ehtimol, qor yog‘adi." } },
          { w: "maybe", ipa: "/ˈmeɪ.bi/", pos: "adverb", def: { en: "perhaps; it is possible but not sure", ru: "возможно; может быть, но не точно", uz: "balki; bo‘lishi mumkin, lekin aniq emas" }, tr: { ru: "может быть", uz: "balki" }, ex: "Maybe I'll stay at home tonight.", exTr: { ru: "Может быть, сегодня вечером я останусь дома.", uz: "Balki bugun kechqurun uyda qolarman." } },
          { w: "sure", ipa: "/ʃɔː/", pos: "adjective", def: { en: "certain; you have no doubt", ru: "уверенный; без сомнений", uz: "ishonchi komil; shubhasi yo‘q" }, tr: { ru: "уверенный", uz: "ishonchi komil" }, ex: "I'm sure you'll pass the test.", exTr: { ru: "Я уверен, что ты сдашь тест.", uz: "Testdan o‘tishingga ishonchim komil." } },
          { w: "hope", ipa: "/həʊp/", pos: "verb", def: { en: "to want something to happen and think it is possible", ru: "хотеть, чтобы что-то случилось, и верить, что это возможно", uz: "biror narsa bo‘lishini xohlash va bunga ishonish" }, tr: { ru: "надеяться", uz: "umid qilmoq" }, ex: "I hope it won't rain on Saturday.", exTr: { ru: "Надеюсь, в субботу не будет дождя.", uz: "Umid qilamanki, shanba kuni yomg‘ir yog‘maydi." } },
          { w: "promise", ipa: "/ˈprɒm.ɪs/", pos: "verb", def: { en: "to say that you will certainly do something", ru: "сказать, что обязательно что-то сделаешь", uz: "biror ishni albatta qilishingizni aytish" }, tr: { ru: "обещать", uz: "va’da bermoq" }, ex: "I promise I'll be on time.", exTr: { ru: "Обещаю, что приду вовремя.", uz: "Vaqtida kelishga va’da beraman." } },
          { w: "offer", ipa: "/ˈɒf.ə/", pos: "verb", def: { en: "to say you are ready to do something for someone", ru: "сказать, что готов что-то сделать для кого-то", uz: "kimgadir biror ish qilib berishga tayyorligingizni aytish" }, tr: { ru: "предлагать", uz: "taklif qilmoq" }, ex: "Aziz offered to help me with my bags.", exTr: { ru: "Азиз предложил помочь мне с сумками.", uz: "Aziz sumkalarimni ko‘tarishga yordam berishni taklif qildi." } },
          { w: "decide", ipa: "/dɪˈsaɪd/", pos: "verb", def: { en: "to choose what to do after thinking", ru: "выбрать, что делать, после размышлений", uz: "o‘ylab ko‘rib, nima qilishni tanlash" }, tr: { ru: "решать", uz: "qaror qilmoq" }, ex: "I can't decide. OK, I'll take the blue one.", exTr: { ru: "Не могу решить. Ладно, возьму синий.", uz: "Qaror qila olmayapman. Mayli, ko‘kini olaman." } },
          { w: "future", ipa: "/ˈfjuː.tʃə/", pos: "noun", def: { en: "the time after now", ru: "время, которое наступит после настоящего", uz: "hozirdan keyingi vaqt" }, tr: { ru: "будущее", uz: "kelajak" }, ex: "In the future, cars will drive themselves.", exTr: { ru: "В будущем машины будут ездить сами.", uz: "Kelajakda mashinalar o‘zi yuradi." } },
          { w: "forget", ipa: "/fəˈɡet/", pos: "verb", def: { en: "not to remember something", ru: "не вспомнить о чём-то", uz: "biror narsani eslamaslik" }, tr: { ru: "забывать", uz: "unutmoq" }, ex: "I won't forget your birthday.", exTr: { ru: "Я не забуду про твой день рождения.", uz: "Tug‘ilgan kuningni unutmayman." } },
          { w: "carry", ipa: "/ˈkær.i/", pos: "verb", def: { en: "to hold something and take it with you", ru: "держать что-то и нести с собой", uz: "biror narsani ushlab, o‘zi bilan olib yurish" }, tr: { ru: "нести", uz: "ko‘tarib bormoq" }, ex: "Can you carry this box?", exTr: { ru: "Ты можешь понести эту коробку?", uz: "Bu qutini ko‘tarib bora olasanmi?" } },
          { w: "heavy", ipa: "/ˈhev.i/", pos: "adjective", def: { en: "weighing a lot; difficult to lift", ru: "много весящий; трудно поднять", uz: "og‘irligi ko‘p; ko‘tarish qiyin" }, tr: { ru: "тяжёлый", uz: "og‘ir" }, ex: "This suitcase is very heavy.", exTr: { ru: "Этот чемодан очень тяжёлый.", uz: "Bu chamadon juda og‘ir." } },
          { w: "order", ipa: "/ˈɔː.də/", pos: "verb", def: { en: "to ask for food or drink in a café or restaurant", ru: "заказать еду или напиток в кафе или ресторане", uz: "kafe yoki restoranda ovqat yoki ichimlik so‘rash" }, tr: { ru: "заказывать", uz: "buyurtma bermoq" }, ex: "Are you ready to order?", exTr: { ru: "Вы готовы сделать заказ?", uz: "Buyurtma berishga tayyormisiz?" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Waiter", voice: "m2", text: "Good evening. Are you ready to order?", tr: { ru: "Добрый вечер. Вы готовы сделать заказ?", uz: "Xayrli kech. Buyurtma berishga tayyormisizlar?" } },
          { who: "Anna", voice: "f", text: "Yes. I'll have the chicken soup and a green salad, please.", tr: { ru: "Да. Мне куриный суп и зелёный салат, пожалуйста.", uz: "Ha. Menga tovuq sho‘rva va ko‘k salat, iltimos." } },
          { who: "Tom", voice: "m", text: "Hmm, I can't decide… OK, I'll have the plov.", tr: { ru: "Хм, не могу решить… Ладно, мне плов.", uz: "Hmm, qaror qila olmayapman… Mayli, menga palov." } },
          { who: "Waiter", voice: "m2", text: "And to drink?", tr: { ru: "А что будете пить?", uz: "Ichimlikka-chi?" } },
          { who: "Anna", voice: "f", text: "Green tea for two, please.", tr: { ru: "Зелёный чай на двоих, пожалуйста.", uz: "Ikki kishiga ko‘k choy, iltimos." } },
          { who: "Waiter", voice: "m2", text: "Of course. It won't take long.", tr: { ru: "Конечно. Это не займёт много времени.", uz: "Albatta. Uzoq kuttirmaymiz." } },
          { who: "Tom", voice: "m", text: "Oh no, I haven't got any cash with me!", tr: { ru: "Ой, у меня с собой нет наличных!", uz: "Voy, yonimda naqd pul yo‘q ekan!" } },
          { who: "Anna", voice: "f", text: "Don't worry, I'll pay today.", tr: { ru: "Не волнуйся, сегодня заплачу я.", uz: "Xavotir olma, bugun men to‘layman." } },
          { who: "Tom", voice: "m", text: "Thanks! I'll pay next time, I promise.", tr: { ru: "Спасибо! В следующий раз плачу я, обещаю.", uz: "Rahmat! Keyingi safar men to‘layman, va’da beraman." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I will to call you tomorrow.", right: "I'll call you tomorrow.",
            why: { en: "will is followed by the base verb, without to.", ru: "После will идёт глагол в начальной форме без to.", uz: "will dan keyin to siz boshlang‘ich shakldagi fe’l keladi." },
          },
          {
            wrong: "She wills help us.", right: "She will help us.",
            why: { en: "will never changes: no -s with he / she / it.", ru: "will никогда не меняется: с he / she / it окончание -s не нужно.", uz: "will hech qachon o‘zgarmaydi: he / she / it bilan -s qo‘shilmaydi." },
          },
          {
            wrong: "I think it won't rain.", right: "I don't think it will rain.",
            why: { en: "English usually puts the negative in think: I don't think… will.", ru: "В английском отрицание обычно ставят к think: I don't think… will. По-русски «думаю, что не будет» — но по-английски так звучит неестественно.", uz: "Ingliz tilida inkor odatda think ga qo‘shiladi: I don't think… will. O‘zbekcha “yog‘maydi deb o‘ylayman” deyiladi, lekin inglizcha bunday aytish g‘ayritabiiy." },
          },
          {
            wrong: "He won't probably come.", right: "He probably won't come.",
            why: { en: "probably goes BEFORE won't, but AFTER will: He'll probably come.", ru: "probably ставится ПЕРЕД won't, но ПОСЛЕ will: He'll probably come.", uz: "probably won't dan OLDIN, lekin will dan KEYIN keladi: He'll probably come." },
          },
          {
            wrong: "The phone's ringing. I'm going to answer it.", right: "The phone's ringing. I'll answer it.",
            why: { en: "You decide at this moment, so use will, not going to.", ru: "Решение принимается прямо сейчас, поэтому will, а не going to.", uz: "Qaror aynan shu paytda qabul qilinyapti, shuning uchun going to emas, will." },
          },
          {
            wrong: "I will meet Olga at six. We booked a table.", right: "I'm meeting Olga at six. We booked a table.",
            why: { en: "This was arranged before — use the Present Continuous (or going to), not will.", ru: "Это договорено заранее — используйте Present Continuous (или going to), а не will.", uz: "Bu oldindan kelishilgan — will emas, Present Continuous (yoki going to) ishlating." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-will-e1", kind: "mc", instr: CHOOSE,
          prompt: "Don't worry. I ___ tell anyone.",
          options: ["won't", "don't will", "willn't"], answer: 0,
          wrong: {
            1: { en: "We don't use do with will.", ru: "С will вспомогательный do не используется.", uz: "will bilan do ishlatilmaydi." },
            2: { en: "willn't doesn't exist. The short form is won't.", ru: "Формы willn't нет. Краткая форма — won't.", uz: "willn't degan shakl yo‘q. Qisqa shakli — won't." },
          },
          hint: { en: "will not = ?", ru: "will not = ?", uz: "will not = ?" },
          why: { en: "will not → won't: I won't tell anyone. (a promise)", ru: "will not → won't: I won't tell anyone. (обещание)", uz: "will not → won't: I won't tell anyone. (va’da)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-will-e2", kind: "fill",
          instr: { en: "Write will (or 'll).", ru: "Впишите will (или 'll).", uz: "will (yoki 'll) yozing." },
          prompt: "It's cold in here. I ___ close the window.",
          answer: ["will", "'ll", "ll"],
          tr: { ru: "Здесь холодно. Я закрою окно.", uz: "Bu yer sovuq. Derazani yopaman." },
          hint: { en: "You decide now, at the moment of speaking.", ru: "Решение принимается сейчас, в момент речи.", uz: "Qaror hozir, gapirish paytida qabul qilinyapti." },
          why: { en: "A quick decision: I'll close the window.", ru: "Решение на ходу: I'll close the window.", uz: "Joyida qaror: I'll close the window." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-will-e3", kind: "fill", instr: FILL_VERB,
          prompt: "I think Aziz ___ (be) a great doctor one day.",
          answer: ["will be", "'ll be", "ll be"],
          tr: { ru: "Думаю, когда-нибудь Азиз станет отличным врачом.", uz: "Menimcha, Aziz bir kun kelib ajoyib shifokor bo‘ladi." },
          hint: { en: "I think = an opinion → will + verb.", ru: "I think — мнение → will + глагол.", uz: "I think — fikr → will + fe’l." },
          why: { en: "An opinion about the future: I think Aziz will be a great doctor.", ru: "Мнение о будущем: I think Aziz will be a great doctor.", uz: "Kelajak haqida fikr: I think Aziz will be a great doctor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-will-e4", kind: "order", instr: ORDER,
          words: ["I", "don't", "think", "she", "will", "come."],
          tr: { ru: "Не думаю, что она придёт.", uz: "U keladi deb o‘ylamayman." },
          hint: { en: "I don't think + subject + will + verb.", ru: "I don't think + подлежащее + will + глагол.", uz: "I don't think + ega + will + fe’l." },
          why: { en: "I don't think she will come. — the negative goes with think.", ru: "I don't think she will come. — отрицание стоит при think.", uz: "I don't think she will come. — inkor think bilan keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-will-e5", kind: "order", instr: ORDER_Q,
          words: ["When", "will", "the", "results", "be", "ready?"],
          tr: { ru: "Когда будут готовы результаты?", uz: "Natijalar qachon tayyor bo‘ladi?" },
          hint: { en: "When + will + subject + be…?", ru: "When + will + подлежащее + be…?", uz: "When + will + ega + be…?" },
          why: { en: "When will the results be ready? — will comes before the subject in questions.", ru: "When will the results be ready? — в вопросе will стоит перед подлежащим.", uz: "When will the results be ready? — savolda will egadan oldin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-will-e6", kind: "order", instr: ORDER,
          words: ["I'll", "carry", "your", "bag", "for", "you."], extra: ["to"],
          tr: { ru: "Давай я понесу твою сумку.", uz: "Sumkangni men ko‘tarib beraman." },
          hint: { en: "An offer: I'll + verb. One word is extra.", ru: "Предложение помощи: I'll + глагол. Одно слово лишнее.", uz: "Taklif: I'll + fe’l. Bitta so‘z ortiqcha." },
          why: { en: "I'll carry your bag for you. — no to after will.", ru: "I'll carry your bag for you. — после will частица to не нужна.", uz: "I'll carry your bag for you. — will dan keyin to kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-will-e7", kind: "match",
          instr: { en: "Match each sentence with the best answer.", ru: "Соедините каждую фразу с лучшим ответом.", uz: "Har bir gapni eng mos javob bilan moslang." },
          pairs: [
            { en: "I'm thirsty.", m: { en: "I'll get you some water.", ru: "I'll get you some water. — Сейчас принесу тебе воды.", uz: "I'll get you some water. — Hozir senga suv olib kelaman." } },
            { en: "This box is very heavy.", m: { en: "I'll help you carry it.", ru: "I'll help you carry it. — Я помогу тебе её донести.", uz: "I'll help you carry it. — Ko‘tarishga yordam beraman." } },
            { en: "I don't understand this exercise.", m: { en: "Don't worry, I'll explain it.", ru: "Don't worry, I'll explain it. — Не волнуйся, я объясню.", uz: "Don't worry, I'll explain it. — Xavotir olma, tushuntirib beraman." } },
            { en: "Please don't be late tomorrow!", m: { en: "I won't, I promise.", ru: "I won't, I promise. — Не опоздаю, обещаю.", uz: "I won't, I promise. — Kechikmayman, va’da beraman." } },
            { en: "Chicken or fish?", m: { en: "I'll have the fish, please.", ru: "I'll have the fish, please. — Мне рыбу, пожалуйста.", uz: "I'll have the fish, please. — Menga baliq, iltimos." } },
          ],
          hint: { en: "Offers, promises and decisions all use will.", ru: "Предложения, обещания и решения — всё с will.", uz: "Takliflar, va’dalar va qarorlar — barchasi will bilan." },
          why: { en: "Each answer is an offer, a promise or a quick decision — so each uses will / won't.", ru: "Каждый ответ — предложение помощи, обещание или решение на ходу, поэтому везде will / won't.", uz: "Har bir javob — taklif, va’da yoki joyida qaror, shuning uchun hammasida will / won't." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-will-e8", kind: "fix", instr: FIX,
          sentence: "She will calls you tonight.", at: 2, answer: ["call"],
          hint: { en: "Look at the verb after will.", ru: "Посмотрите на глагол после will.", uz: "will dan keyingi fe’lga qarang." },
          why: { en: "After will we use the base verb, even with she: She will call you tonight.", ru: "После will — начальная форма глагола, даже с she: She will call you tonight.", uz: "will dan keyin, hatto she bilan ham, boshlang‘ich shakl keladi: She will call you tonight." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-will-e9", kind: "fix", instr: FIX,
          sentence: "They willn't be at home tonight.", at: 1, answer: ["won't"],
          hint: { en: "The short negative of will is special.", ru: "Краткое отрицание will — особая форма.", uz: "will ning qisqa inkor shakli o‘ziga xos." },
          why: { en: "will not → won't: They won't be at home tonight.", ru: "will not → won't: They won't be at home tonight.", uz: "will not → won't: They won't be at home tonight." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-will-e10", kind: "mc", instr: CHOOSE,
          prompt: "A: The phone's ringing. B: ___",
          options: ["I'll answer it.", "I'm going to answer it.", "I answer it."], answer: 0,
          wrong: {
            1: { en: "B decides right now, not before — going to is for plans made earlier.", ru: "B решает прямо сейчас, а не заранее; going to — для заранее принятых решений.", uz: "B hozir qaror qilyapti, oldindan emas; going to oldindan qilingan qarorlar uchun." },
            2: { en: "The Present Simple doesn't work for a quick decision.", ru: "Present Simple не подходит для решения на ходу.", uz: "Present Simple joyida qilingan qaror uchun to‘g‘ri kelmaydi." },
          },
          hint: { en: "Did B plan this, or decide now?", ru: "B планировал это или решил сейчас?", uz: "B buni rejalashtirganmi yoki hozir qaror qildimi?" },
          why: { en: "A decision at the moment of speaking: I'll answer it.", ru: "Решение в момент речи: I'll answer it.", uz: "Gapirish paytidagi qaror: I'll answer it." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-will-e11", kind: "mc", instr: CHOOSE,
          prompt: "I ___ my aunt in Bukhara tomorrow. I bought the bus ticket last week.",
          options: ["will visit", "am visiting", "visit"], answer: 1,
          wrong: {
            0: { en: "This is not a new decision — it was planned last week.", ru: "Это не новое решение — всё спланировано на прошлой неделе.", uz: "Bu yangi qaror emas — o‘tgan hafta rejalashtirilgan." },
            2: { en: "The Present Simple is for habits, not for your arrangements.", ru: "Present Simple — для привычек, а не для договорённостей.", uz: "Present Simple odatlar uchun, kelishuvlar uchun emas." },
          },
          hint: { en: "There is a ticket — an arrangement.", ru: "Билет уже есть — договорённость.", uz: "Chipta bor — kelishuv." },
          why: { en: "A plan with a ticket: I am visiting my aunt tomorrow. Will is not for plans made before.", ru: "План с купленным билетом: I am visiting my aunt tomorrow. Will не используется для заранее принятых планов.", uz: "Chiptasi olingan reja: I am visiting my aunt tomorrow. will oldindan tuzilgan reja uchun ishlatilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-will-e12", kind: "mc", instr: CHOOSE,
          prompt: "Madina is ill. She ___ come to school tomorrow.",
          options: ["probably won't", "won't probably", "probably will not to"], answer: 0,
          wrong: {
            1: { en: "probably goes before won't.", ru: "probably ставится перед won't.", uz: "probably won't dan oldin keladi." },
            2: { en: "No to after will.", ru: "После will частица to не нужна.", uz: "will dan keyin to kerak emas." },
          },
          hint: { en: "probably + won't.", ru: "probably + won't.", uz: "probably + won't." },
          why: { en: "She probably won't come to school tomorrow. — probably comes before won't.", ru: "She probably won't come to school tomorrow. — probably стоит перед won't.", uz: "She probably won't come to school tomorrow. — probably won't dan oldin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-will-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I don't think it will snow.", "It will probably be hot tomorrow.", "She won't probably come.", "We will to win the match.", "Will you open the door, please?"], answer: [0, 1, 4],
          hint: { en: "Check the place of probably and look for to after will.", ru: "Проверьте место probably и нет ли to после will.", uz: "probably ning o‘rnini tekshiring va will dan keyin to bor-yo‘qligiga qarang." },
          why: {
            en: "Correct: I don't think it will snow., It will probably be hot…, Will you open the door…? Wrong: “won't probably” (→ probably won't) and “will to win” (no to).",
            ru: "Верно: I don't think it will snow., It will probably be hot…, Will you open the door…? Ошибки: «won't probably» (→ probably won't) и «will to win» (без to).",
            uz: "To‘g‘ri: I don't think it will snow., It will probably be hot…, Will you open the door…? Xato: “won't probably” (→ probably won't) va “will to win” (to siz).",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-will-e14", kind: "listen", instr: LISTEN,
          say: "I'll have the lamb with rice, please, and a glass of apple juice.",
          prompt: "What does the customer order to drink?",
          options: ["Water", "Apple juice", "Green tea"], answer: 1,
          hint: { en: "Listen to the end of the sentence.", ru: "Слушайте конец предложения.", uz: "Gapning oxiriga quloq soling." },
          why: { en: "…and a glass of apple juice. I'll have… = a decision when ordering.", ru: "…and a glass of apple juice. I'll have… — решение при заказе.", uz: "…and a glass of apple juice. I'll have… — buyurtma paytidagi qaror." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-will-e15", kind: "listen", instr: LISTEN,
          say: "I'm sure you'll pass the exam, Dilnoza. You studied very hard.",
          prompt: "What does the speaker think?",
          options: ["Dilnoza will pass.", "Dilnoza won't pass.", "Dilnoza didn't study."], answer: 0,
          wrong: { 2: { en: "The speaker says she studied very hard.", ru: "Говорящий сказал, что она очень старательно занималась.", uz: "Gapiruvchi u juda qattiq o‘qiganini aytdi." } },
          hint: { en: "Listen for “I'm sure you'll…”.", ru: "Слушайте «I'm sure you'll…».", uz: "“I'm sure you'll…” ga quloq soling." },
          why: { en: "I'm sure you'll pass — an opinion about the future with will.", ru: "I'm sure you'll pass — мнение о будущем с will.", uz: "I'm sure you'll pass — will bilan kelajak haqidagi fikr." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-will-e16", kind: "dict", instr: DICT,
          say: "I won't forget your birthday, I promise.",
          answer: ["I won't forget your birthday, I promise.", "I will not forget your birthday, I promise.", "I won't forget your birthday. I promise."],
          hint: { en: "A promise with won't.", ru: "Обещание с won't.", uz: "won't bilan va’da." },
          why: { en: "I won't forget your birthday, I promise. — won't = will not.", ru: "I won't forget your birthday, I promise. — won't = will not.", uz: "I won't forget your birthday, I promise. — won't = will not." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Say 'll quickly and softly: I'll sounds like “aisle”. Then make your own offer and promise.",
          ru: "Послушайте и повторите. Произносите 'll быстро и мягко: I'll звучит почти как «айл». Затем придумайте своё предложение помощи и обещание.",
          uz: "Tinglang va takrorlang. 'll ni tez va yumshoq ayting: I'll deyarli “ayl” kabi eshitiladi. Keyin o‘zingiz bitta taklif va bitta va’da tuzing.",
        },
        lines: [
          { voice: "f", text: "I think it'll be a great day.", tr: { ru: "Думаю, день будет отличный.", uz: "Menimcha, bugun ajoyib kun bo‘ladi." } },
          { voice: "m", text: "I'll have a cup of green tea, please.", tr: { ru: "Мне чашку зелёного чая, пожалуйста.", uz: "Menga bir piyola ko‘k choy, iltimos." } },
          { voice: "f2", text: "That bag looks heavy. I'll help you.", tr: { ru: "Сумка выглядит тяжёлой. Я тебе помогу.", uz: "Sumka og‘irga o‘xshaydi. Yordam beraman." } },
          { voice: "m2", text: "Don't worry. I won't be late.", tr: { ru: "Не волнуйся. Я не опоздаю.", uz: "Xavotir olma. Kechikmayman." } },
          { voice: "f", text: "I don't think it will rain today.", tr: { ru: "Не думаю, что сегодня будет дождь.", uz: "Bugun yomg‘ir yog‘adi deb o‘ylamayman." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "What will your city be like in twenty years? Write 6–8 sentences (50–80 words). Use I think, probably, I'm sure, I hope and I don't think.",
          ru: "Каким будет ваш город через двадцать лет? Напишите 6–8 предложений (50–80 слов). Используйте I think, probably, I'm sure, I hope и I don't think.",
          uz: "Yigirma yildan keyin shahringiz qanday bo‘ladi? 6–8 ta gap yozing (50–80 so‘z). I think, probably, I'm sure, I hope va I don't think dan foydalaning.",
        },
        tips: [
          { en: "will + base verb, no to: people will drive…", ru: "will + глагол без to: people will drive…", uz: "will + to siz fe’l: people will drive…" },
          { en: "Put probably after will and before won't.", ru: "probably — после will и перед won't.", uz: "probably — will dan keyin va won't dan oldin." },
          { en: "Use there will be for new things: There will be a new park.", ru: "Для новых объектов: There will be a new park.", uz: "Yangi narsalar uchun: There will be a new park." },
        ],
        model: "I think my city will be very different in twenty years. There will probably be a lot more tall buildings and a new metro line. People will drive electric cars, so the air will be cleaner. I'm sure the old bazaar will still be there, because everybody loves it. I don't think people will stop drinking green tea! And I hope I'll live in a nice flat near the centre.",
        modelTr: {
          ru: "Думаю, через двадцать лет мой город будет совсем другим. Вероятно, появится гораздо больше высоких зданий и новая линия метро. Люди будут ездить на электромобилях, поэтому воздух станет чище. Я уверен, что старый базар останется, ведь его все любят. Не думаю, что люди перестанут пить зелёный чай! И я надеюсь, что буду жить в хорошей квартире недалеко от центра.",
          uz: "Menimcha, yigirma yildan keyin shahrim butunlay boshqacha bo‘ladi. Ehtimol, baland binolar ancha ko‘payadi va yangi metro liniyasi quriladi. Odamlar elektromobil haydaydi, shuning uchun havo tozaroq bo‘ladi. Eski bozor albatta joyida qolishiga ishonaman, chunki uni hamma yaxshi ko‘radi. Odamlar ko‘k choy ichishni tashlaydi deb o‘ylamayman! Umid qilamanki, men markazga yaqin chiroyli kvartirada yashayman.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-will-q1", kind: "mc", instr: CHOOSE,
        prompt: "A: I'm hungry. B: Sit down — ___ make you a sandwich.",
        options: ["I'll", "I'm going to", "I"], answer: 0,
        hint: { en: "B offers help right now.", ru: "B предлагает помощь прямо сейчас.", uz: "B hozir yordam taklif qilyapti." },
        why: { en: "An offer / quick decision: I'll make you a sandwich.", ru: "Предложение / решение на ходу: I'll make you a sandwich.", uz: "Taklif / joyida qaror: I'll make you a sandwich." },
      },
      {
        id: "a2-will-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "I don't think it ___ rain today.",
        answer: ["will"],
        tr: { ru: "Не думаю, что сегодня будет дождь.", uz: "Bugun yomg‘ir yog‘adi deb o‘ylamayman." },
        hint: { en: "The negative is already in don't think.", ru: "Отрицание уже есть в don't think.", uz: "Inkor don't think da allaqachon bor." },
        why: { en: "I don't think it will rain — positive will after don't think.", ru: "I don't think it will rain — после don't think идёт утвердительное will.", uz: "I don't think it will rain — don't think dan keyin bo‘lishli will keladi." },
      },
      {
        id: "a2-will-q3", kind: "order", instr: ORDER_Q,
        words: ["Who", "will", "win", "the", "match?"],
        tr: { ru: "Кто выиграет матч?", uz: "O‘yinda kim g‘alaba qozonadi?" },
        hint: { en: "Who is the subject here: Who + will + verb?", ru: "Who здесь подлежащее: Who + will + глагол?", uz: "Bu yerda Who — ega: Who + will + fe’l?" },
        why: { en: "Who will win the match? — Who + will + base verb.", ru: "Who will win the match? — Who + will + глагол.", uz: "Who will win the match? — Who + will + fe’l." },
      },
      {
        id: "a2-will-q4", kind: "fix", instr: FIX,
        sentence: "Maybe it will snows tomorrow.", at: 3, answer: ["snow"],
        hint: { en: "will + base verb.", ru: "will + начальная форма глагола.", uz: "will + boshlang‘ich shakl." },
        why: { en: "Maybe it will snow tomorrow. — no -s after will.", ru: "Maybe it will snow tomorrow. — после will окончание -s не нужно.", uz: "Maybe it will snow tomorrow. — will dan keyin -s qo‘shilmaydi." },
      },
      {
        id: "a2-will-q5", kind: "mc", instr: CHOOSE,
        prompt: "You decided last week to buy a bike. What do you say?",
        options: ["I'll buy a bike on Saturday.", "I'm going to buy a bike on Saturday.", "I buying a bike on Saturday."], answer: 1,
        hint: { en: "The decision was made before.", ru: "Решение принято заранее.", uz: "Qaror oldindan qabul qilingan." },
        why: { en: "A plan made before → going to: I'm going to buy a bike on Saturday. Will is for decisions made now.", ru: "Заранее принятый план → going to: I'm going to buy a bike on Saturday. Will — для решений в момент речи.", uz: "Oldindan tuzilgan reja → going to: I'm going to buy a bike on Saturday. will — gapirish paytidagi qaror uchun." },
      },
    ],
  },
  {
    id: "a2-fut-compare", level: "a2", unit: "a2-u3", title: "going to or will?",
    mins: 20, skills: ["grammar", "listening", "writing"],
    goal: {
      en: "You will be able to choose between be going to, will and the Present Continuous: decisions made before or at the moment of speaking, predictions from evidence or from opinion, and fixed arrangements.",
      ru: "Вы научитесь выбирать между be going to, will и Present Continuous: решение принято заранее или в момент речи, прогноз по признакам или по мнению, твёрдая договорённость.",
      uz: "Siz be going to, will va Present Continuous orasidan to‘g‘risini tanlashni o‘rganasiz: qaror oldindan yoki gapirish paytida qabul qilinganmi, bashorat belgiga yoki fikrga asoslanganmi, yoki bu aniq kelishuvmi.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Decisions: before or now?", ru: "Решения: заранее или сейчас?", uz: "Qarorlar: oldindanmi yoki hozirmi?" },
        body: {
          en: "Ask yourself: WHEN did I decide? If you decided before you speak, it's a plan — use going to. If you decide at the moment you speak, use will. The same action can take both forms. A: We haven't got any bread. B: Oh, I'll buy some. (B decides now.) An hour later: C: Where are you going? B: To the shop. I'm going to buy some bread. (B decided before.) If the plan is fixed with a time, a place or other people, the Present Continuous is best.",
          ru: "Спросите себя: КОГДА я это решил? Если решение принято до разговора — это план, используйте going to. Если вы решаете в момент речи — will. Одно и то же действие может выражаться обеими формами. A: We haven't got any bread. B: Oh, I'll buy some. (B решает сейчас.) Через час: C: Where are you going? B: To the shop. I'm going to buy some bread. (B решил заранее.) Если план закреплён временем, местом или договорённостью с другими людьми, лучше всего подходит Present Continuous.",
          uz: "O‘zingizdan so‘rang: QACHON qaror qildim? Agar gapirishdan oldin qaror qilgan bo‘lsangiz — bu reja, going to ishlating. Agar gapirish paytida qaror qilsangiz — will. Bitta ish ikkala shaklda ham aytilishi mumkin. A: We haven't got any bread. B: Oh, I'll buy some. (B hozir qaror qilyapti.) Bir soatdan keyin: C: Where are you going? B: To the shop. I'm going to buy some bread. (B oldindan qaror qilgan.) Agar reja vaqt, joy yoki boshqa odamlar bilan kelishilgan bo‘lsa, Present Continuous eng yaxshi tanlov.",
        },
        rules: [
          { en: "Decided before → be going to: I'm going to paint my room. I bought the paint yesterday.", ru: "Решено заранее → be going to: I'm going to paint my room. I bought the paint yesterday.", uz: "Oldindan qaror qilingan → be going to: I'm going to paint my room. I bought the paint yesterday." },
          { en: "Deciding now → will: Which colour? Hmm… I'll take the blue one.", ru: "Решаю сейчас → will: Which colour? Hmm… I'll take the blue one.", uz: "Hozir qaror qilyapman → will: Which colour? Hmm… I'll take the blue one." },
          { en: "Fixed arrangement (time, place, other people) → Present Continuous: I'm meeting the painter on Monday at ten.", ru: "Твёрдая договорённость (время, место, другие люди) → Present Continuous: I'm meeting the painter on Monday at ten.", uz: "Aniq kelishuv (vaqt, joy, boshqa odamlar) → Present Continuous: I'm meeting the painter on Monday at ten." },
          { en: "Offers, promises, requests → will: I'll help you. · I won't forget. · Will you open the door?", ru: "Предложения, обещания, просьбы → will: I'll help you. · I won't forget. · Will you open the door?", uz: "Takliflar, va’dalar, iltimoslar → will: I'll help you. · I won't forget. · Will you open the door?" },
        ],
        pattern: "decided before → going to · deciding now → will · arranged → am / is / are + -ing",
      },
      {
        t: "explain",
        head: { en: "Predictions: evidence or opinion?", ru: "Прогнозы: признаки или мнение?", uz: "Bashoratlar: belgimi yoki fikrmi?" },
        body: {
          en: "For predictions both going to and will are possible, but there is a difference. If you can see or know something NOW that shows what will happen (evidence), use going to: Look at the score — we're going to win! If it's only your opinion, belief or guess, often with I think, I'm sure, probably or I hope, use will: I think we'll win the next match. Remember: the Present Continuous is never used for predictions.",
          ru: "Для прогнозов возможны и going to, и will, но разница есть. Если вы видите или знаете СЕЙЧАС что-то, что показывает будущее (признак), используйте going to: Look at the score — we're going to win! Если это лишь ваше мнение, убеждение или догадка, часто со словами I think, I'm sure, probably, I hope, используйте will: I think we'll win the next match. Помните: Present Continuous для прогнозов не используется никогда.",
          uz: "Bashorat uchun going to ham, will ham ishlatilishi mumkin, lekin farqi bor. Agar kelajakni ko‘rsatadigan biror narsani HOZIR ko‘rayotgan yoki bilayotgan bo‘lsangiz (belgi), going to ishlating: Look at the score — we're going to win! Agar bu faqat fikringiz, ishonchingiz yoki taxminingiz bo‘lsa, ko‘pincha I think, I'm sure, probably, I hope bilan, will ishlating: I think we'll win the next match. Esda tuting: Present Continuous bashorat uchun hech qachon ishlatilmaydi.",
        },
        rules: [
          { en: "Evidence now → going to: The baby is yawning. She's going to sleep.", ru: "Признак сейчас → going to: The baby is yawning. She's going to sleep.", uz: "Hozirgi belgi → going to: The baby is yawning. She's going to sleep." },
          { en: "Opinion → will: I think the film will be good. · People will probably travel to Mars one day.", ru: "Мнение → will: I think the film will be good. · People will probably travel to Mars one day.", uz: "Fikr → will: I think the film will be good. · People will probably travel to Mars one day." },
          { en: "Signal words: Look! / Listen! / Be careful! → usually going to; I think / I'm sure / probably / I hope → usually will.", ru: "Слова-подсказки: Look! / Listen! / Be careful! → обычно going to; I think / I'm sure / probably / I hope → обычно will.", uz: "Ishora so‘zlar: Look! / Listen! / Be careful! → odatda going to; I think / I'm sure / probably / I hope → odatda will." },
        ],
        pattern: "evidence → going to · opinion → will",
      },
      {
        t: "examples",
        items: [
          {
            en: "We haven't got any milk. — Oh, I'll buy some.", tr: { ru: "У нас нет молока. — А, я куплю.", uz: "Bizda sut yo‘q. — Voy, men olib kelaman." }, hl: "I'll buy",
            note: { en: "Decision now → will.", ru: "Решение сейчас → will.", uz: "Hozirgi qaror → will." },
          },
          {
            en: "I'm going to buy milk after work. It's on my list.", tr: { ru: "После работы я куплю молоко. Оно у меня в списке.", uz: "Ishdan keyin sut olaman. U ro‘yxatimda bor." }, hl: "I'm going to buy",
            note: { en: "Decided before → going to.", ru: "Решено заранее → going to.", uz: "Oldindan qaror qilingan → going to." },
          },
          {
            en: "I'm meeting the bank manager at ten tomorrow.", tr: { ru: "Завтра в десять у меня встреча с менеджером банка.", uz: "Ertaga soat o‘nda bank menejeri bilan uchrashaman." }, hl: "I'm meeting",
            note: { en: "Arrangement with a time and a person → Present Continuous.", ru: "Договорённость со временем и человеком → Present Continuous.", uz: "Vaqt va odam bilan kelishuv → Present Continuous." },
          },
          { en: "Look at the score: four nil! We're going to win!", tr: { ru: "Посмотри на счёт: четыре — ноль! Мы победим!", uz: "Hisobga qara: to‘rt — nol! Biz yutamiz!" }, hl: "We're going to win" },
          { en: "I think our team will win next season.", tr: { ru: "Думаю, наша команда победит в следующем сезоне.", uz: "Menimcha, jamoamiz keyingi mavsumda g‘olib bo‘ladi." }, hl: "will win" },
          { en: "The sky is grey and the wind is cold. It's going to snow.", tr: { ru: "Небо серое, ветер холодный. Пойдёт снег.", uz: "Osmon kulrang, shamol sovuq. Qor yog‘adi." }, hl: "It's going to snow" },
          { en: "I'm sure you'll like my grandmother's plov.", tr: { ru: "Уверен, тебе понравится бабушкин плов.", uz: "Ishonchim komil, buvimning palovi senga yoqadi." }, hl: "you'll like" },
          { en: "Shall we go out? — Good idea. I'll get my coat.", tr: { ru: "Пойдём погуляем? — Хорошая идея. Сейчас возьму пальто.", uz: "Tashqariga chiqamizmi? — Yaxshi fikr. Paltomni olaman." }, hl: "I'll get my coat" },
          { en: "Sara is going to study law. She decided last year.", tr: { ru: "Сара собирается изучать право. Она решила это в прошлом году.", uz: "Sara huquqshunoslikni o‘qimoqchi. U buni o‘tgan yili hal qilgan." }, hl: "is going to study" },
          { en: "Are you coming to my birthday party on Friday?", tr: { ru: "Ты придёшь на мой день рождения в пятницу?", uz: "Juma kuni tug‘ilgan kunimga kelasanmi?" }, hl: "Are you coming" },
          { en: "Don't worry, I won't forget your book.", tr: { ru: "Не волнуйся, я не забуду твою книгу.", uz: "Xavotir olma, kitobingni unutmayman." }, hl: "won't forget" },
          { en: "Careful! You're going to drop those plates!", tr: { ru: "Осторожно! Ты сейчас уронишь тарелки!", uz: "Ehtiyot bo‘l! Likopchalarni tushirib yuborasan!" }, hl: "You're going to drop" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "decision", ipa: "/dɪˈsɪʒ.ən/", pos: "noun", def: { en: "a choice you make after thinking", ru: "выбор, сделанный после размышления", uz: "o‘ylab ko‘rib qilingan tanlov" }, tr: { ru: "решение", uz: "qaror" }, ex: "It was a quick decision.", exTr: { ru: "Это было быстрое решение.", uz: "Bu tez qabul qilingan qaror edi." } },
          { w: "evidence", ipa: "/ˈev.ɪ.dəns/", pos: "noun", def: { en: "something you can see or know that shows something is true", ru: "то, что вы видите или знаете и что показывает, что что-то верно", uz: "biror narsa to‘g‘riligini ko‘rsatadigan, ko‘rinib turgan yoki ma’lum belgi" }, tr: { ru: "признак, доказательство", uz: "dalil, belgi" }, ex: "Dark clouds are evidence of rain.", exTr: { ru: "Тёмные тучи — признак дождя.", uz: "Qora bulutlar — yomg‘ir belgisi." } },
          { w: "opinion", ipa: "/əˈpɪn.jən/", pos: "noun", def: { en: "what you think about something", ru: "то, что вы думаете о чём-то", uz: "biror narsa haqida nima deb o‘ylashingiz" }, tr: { ru: "мнение", uz: "fikr" }, ex: "In my opinion, it will be a great film.", exTr: { ru: "По-моему, это будет отличный фильм.", uz: "Menimcha, bu ajoyib film bo‘ladi." } },
          { w: "forecast", ipa: "/ˈfɔː.kɑːst/", pos: "noun", def: { en: "what experts say about the weather or the future", ru: "то, что специалисты говорят о погоде или будущем", uz: "mutaxassislarning ob-havo yoki kelajak haqidagi aytgani" }, tr: { ru: "прогноз", uz: "prognoz" }, ex: "The forecast says it's going to be hot.", exTr: { ru: "По прогнозу будет жарко.", uz: "Prognozga ko‘ra havo issiq bo‘ladi." } },
          { w: "already", ipa: "/ɔːlˈred.i/", pos: "adverb", def: { en: "before now, earlier than expected", ru: "уже, раньше, чем ожидалось", uz: "allaqachon, kutilganidan oldin" }, tr: { ru: "уже", uz: "allaqachon" }, ex: "I already know what I'm going to wear.", exTr: { ru: "Я уже знаю, что надену.", uz: "Nima kiyishimni allaqachon bilaman." } },
          { w: "pass", ipa: "/pɑːs/", pos: "verb", def: { en: "to be successful in an exam or test", ru: "успешно сдать экзамен или тест", uz: "imtihon yoki testdan muvaffaqiyatli o‘tish" }, tr: { ru: "сдать (экзамен)", uz: "topshirmoq, o‘tmoq" }, ex: "I'm sure you'll pass.", exTr: { ru: "Уверен, ты сдашь.", uz: "Ishonchim komil, o‘tasan." } },
          { w: "fail", ipa: "/feɪl/", pos: "verb", def: { en: "not to pass an exam or test", ru: "не сдать экзамен или тест", uz: "imtihon yoki testdan o‘ta olmaslik" }, tr: { ru: "провалить", uz: "yiqilmoq (imtihondan)" }, ex: "He never studies. He's going to fail.", exTr: { ru: "Он никогда не занимается. Он провалится.", uz: "U hech qachon dars qilmaydi. Imtihondan yiqiladi." } },
          { w: "invite", ipa: "/ɪnˈvaɪt/", pos: "verb", def: { en: "to ask someone to come to a party, a meal, etc.", ru: "позвать кого-то на праздник, обед и т. п.", uz: "kimnidir ziyofat, ovqat va hokazoga chaqirish" }, tr: { ru: "приглашать", uz: "taklif qilmoq" }, ex: "We're going to invite twenty people.", exTr: { ru: "Мы собираемся пригласить двадцать человек.", uz: "Yigirma kishini taklif qilmoqchimiz." } },
          { w: "expect", ipa: "/ɪkˈspekt/", pos: "verb", def: { en: "to think that something will happen", ru: "думать, что что-то произойдёт", uz: "biror narsa bo‘ladi deb o‘ylash" }, tr: { ru: "ожидать", uz: "kutmoq" }, ex: "I expect it will be busy on Saturday.", exTr: { ru: "Думаю, в субботу будет много народу.", uz: "Menimcha, shanba kuni gavjum bo‘ladi." } },
          { w: "win", ipa: "/wɪn/", pos: "verb", def: { en: "to be the best in a game, a race or a competition", ru: "быть лучшим в игре, гонке или соревновании", uz: "o‘yin, poyga yoki musobaqada eng yaxshi bo‘lish" }, tr: { ru: "побеждать", uz: "g‘alaba qozonmoq, yutmoq" }, ex: "Who do you think will win?", exTr: { ru: "Как думаешь, кто победит?", uz: "Sencha, kim yutadi?" } },
          { w: "score", ipa: "/skɔː/", pos: "noun", def: { en: "the number of points or goals in a game", ru: "количество очков или голов в игре", uz: "o‘yindagi ochko yoki gollar soni" }, tr: { ru: "счёт", uz: "hisob" }, ex: "What's the score? — Two one.", exTr: { ru: "Какой счёт? — Два — один.", uz: "Hisob qanday? — Ikki — bir." } },
          { w: "drop", ipa: "/drɒp/", pos: "verb", def: { en: "to let something fall by accident", ru: "случайно уронить что-то", uz: "biror narsani tasodifan tushirib yuborish" }, tr: { ru: "ронять", uz: "tushirib yubormoq" }, ex: "Be careful! You're going to drop it!", exTr: { ru: "Осторожно! Ты сейчас уронишь!", uz: "Ehtiyot bo‘l! Tushirib yuborasan!" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Sara", voice: "f", text: "Tom, it's Mum's birthday on Sunday. What are we going to do?", tr: { ru: "Том, в воскресенье у мамы день рождения. Что будем делать?", uz: "Tom, yakshanba kuni oyimning tug‘ilgan kuni. Nima qilamiz?" } },
          { who: "Tom", voice: "m", text: "I've got a plan already. I'm going to make her a cake.", tr: { ru: "У меня уже есть план. Я испеку ей торт.", uz: "Mening allaqachon rejam bor. Unga tort pishirmoqchiman." } },
          { who: "Sara", voice: "f", text: "Great idea! Then I'll buy some flowers. What about a present?", tr: { ru: "Отличная идея! Тогда я куплю цветы. А подарок?", uz: "Zo‘r fikr! Unda men gul olaman. Sovg‘a-chi?" } },
          { who: "Tom", voice: "m", text: "I'm meeting Aziz in the city centre on Saturday morning. We can look for something then.", tr: { ru: "В субботу утром я встречаюсь с Азизом в центре. Тогда что-нибудь и поищем.", uz: "Shanba kuni ertalab shahar markazida Aziz bilan uchrashaman. O‘shanda biror narsa qidiramiz." } },
          { who: "Sara", voice: "f", text: "OK. I think she'll love a new scarf.", tr: { ru: "Хорошо. Думаю, ей очень понравится новый шарф.", uz: "Yaxshi. Menimcha, yangi sharf unga juda yoqadi." } },
          { who: "Tom", voice: "m", text: "Good. Oh no, look at the time! I'm going to be late for my English lesson!", tr: { ru: "Хорошо. Ой, посмотри на время! Я опоздаю на урок английского!", uz: "Yaxshi. Voy, soatga qara! Ingliz tili darsiga kechikaman!" } },
          { who: "Sara", voice: "f", text: "Go! I'll wash the dishes.", tr: { ru: "Иди! Я помою посуду.", uz: "Bor! Idishlarni men yuvaman." } },
          { who: "Tom", voice: "m", text: "Thanks! I'll call you after the lesson.", tr: { ru: "Спасибо! Позвоню тебе после урока.", uz: "Rahmat! Darsdan keyin senga qo‘ng‘iroq qilaman." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "A: It's cold in here. B: OK, I'm going to close the window.", right: "A: It's cold in here. B: OK, I'll close the window.",
            why: { en: "B decides at this moment, so will — not going to.", ru: "B решает в этот момент, поэтому will, а не going to.", uz: "B shu paytda qaror qilyapti, shuning uchun going to emas, will." },
          },
          {
            wrong: "I'll visit my aunt on Saturday — I bought the train ticket yesterday.", right: "I'm visiting my aunt on Saturday — I bought the train ticket yesterday.",
            why: { en: "The ticket shows it's arranged: use the Present Continuous (or going to), not will.", ru: "Билет показывает, что всё договорено: Present Continuous (или going to), а не will.", uz: "Chipta kelishilganini ko‘rsatadi: will emas, Present Continuous (yoki going to)." },
          },
          {
            wrong: "Look at those clouds! It will rain.", right: "Look at those clouds! It's going to rain.",
            why: { en: "We can see the clouds — evidence — so going to sounds natural here.", ru: "Мы видим тучи — это признак, поэтому здесь естественно звучит going to.", uz: "Bulutlarni ko‘ryapmiz — bu belgi, shuning uchun bu yerda going to tabiiy eshitiladi." },
          },
          {
            wrong: "I think it's raining tomorrow.", right: "I think it will rain tomorrow.",
            why: { en: "The Present Continuous is never for predictions. An opinion with I think → will.", ru: "Present Continuous не используется для прогнозов. Мнение с I think → will.", uz: "Present Continuous bashorat uchun ishlatilmaydi. I think bilan fikr → will." },
          },
          {
            wrong: "Will you come to the party? — Yes, I'll.", right: "Will you come to the party? — Yes, I will.",
            why: { en: "Short answers use the full form: Yes, I will. / No, I won't.", ru: "В кратком ответе — полная форма: Yes, I will. / No, I won't.", uz: "Qisqa javobda to‘liq shakl: Yes, I will. / No, I won't." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-fut-compare-e1", kind: "mc", instr: CHOOSE,
          prompt: "A: We haven't got any bread. B: Oh really? I ___ some.",
          options: ["will buy", "am going to buy", "am buying"], answer: 0,
          wrong: {
            1: { en: "“Oh really?” shows B didn't know — B can't have a plan already.", ru: "«Oh really?» показывает, что B не знал, — плана у него быть не могло.", uz: "“Oh really?” B bilmaganini ko‘rsatadi — demak, unda reja bo‘lishi mumkin emas." },
            2: { en: "Nothing is arranged — B decides now.", ru: "Ничего не договорено — B решает сейчас.", uz: "Hech narsa kelishilmagan — B hozir qaror qilyapti." },
          },
          hint: { en: "When does B decide?", ru: "Когда B принимает решение?", uz: "B qachon qaror qilyapti?" },
          why: { en: "B learns about the bread now and decides now: I will (I'll) buy some.", ru: "B узнаёт о хлебе сейчас и решает сейчас: I will (I'll) buy some.", uz: "B non haqida hozir bildi va hozir qaror qildi: I will (I'll) buy some." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-fut-compare-e2", kind: "mc", instr: CHOOSE,
          prompt: "A: Why have you got your bag? B: I ___ some bread. It's on my shopping list.",
          options: ["will buy", "am going to buy", "buy"], answer: 1,
          wrong: {
            0: { en: "The shopping list shows B decided before.", ru: "Список покупок показывает, что B решил заранее.", uz: "Xarid ro‘yxati B oldindan qaror qilganini ko‘rsatadi." },
            2: { en: "The Present Simple is for habits.", ru: "Present Simple — для привычек.", uz: "Present Simple — odatlar uchun." },
          },
          hint: { en: "It's on the list = decided before.", ru: "Есть в списке = решено заранее.", uz: "Ro‘yxatda bor = oldindan qaror qilingan." },
          why: { en: "A plan made before speaking: I am going to buy some bread.", ru: "План, принятый до разговора: I am going to buy some bread.", uz: "Gapirishdan oldin tuzilgan reja: I am going to buy some bread." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-fut-compare-e3", kind: "mc", instr: CHOOSE,
          prompt: "Look at that boy on the wall! He ___!",
          options: ["is going to fall", "will fall", "falls"], answer: 0,
          wrong: {
            1: { en: "We can SEE the evidence — going to is better here.", ru: "Мы ВИДИМ признак — здесь лучше going to.", uz: "Belgini KO‘RIB turibmiz — bu yerda going to yaxshiroq." },
            2: { en: "The Present Simple is not used for this prediction.", ru: "Present Simple для такого прогноза не подходит.", uz: "Bunday bashorat uchun Present Simple to‘g‘ri kelmaydi." },
          },
          hint: { en: "Look! = evidence now.", ru: "Look! = признак прямо сейчас.", uz: "Look! = hozirgi belgi." },
          why: { en: "A prediction from what we see: He is going to fall!", ru: "Прогноз по тому, что мы видим: He is going to fall!", uz: "Ko‘rib turganimizga asoslangan bashorat: He is going to fall!" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-fut-compare-e4", kind: "mc", instr: CHOOSE,
          prompt: "I'm sure Madina ___ the job. She's very clever.",
          options: ["will get", "is getting", "gets"], answer: 0,
          wrong: {
            1: { en: "The Present Continuous is not for predictions.", ru: "Present Continuous не используется для прогнозов.", uz: "Present Continuous bashorat uchun ishlatilmaydi." },
            2: { en: "The Present Simple is for habits and facts.", ru: "Present Simple — для привычек и фактов.", uz: "Present Simple — odatlar va faktlar uchun." },
          },
          hint: { en: "I'm sure = my opinion.", ru: "I'm sure = моё мнение.", uz: "I'm sure = mening fikrim." },
          why: { en: "An opinion about the future with I'm sure → will: Madina will get the job.", ru: "Мнение о будущем с I'm sure → will: Madina will get the job.", uz: "I'm sure bilan kelajak haqidagi fikr → will: Madina will get the job." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-fut-compare-e5", kind: "mc", instr: CHOOSE,
          prompt: "We ___ dinner with Olga's parents on Saturday at seven. They invited us last week.",
          options: ["are having", "will have", "have"], answer: 0,
          wrong: {
            1: { en: "This was arranged last week — not a decision now.", ru: "Это договорено на прошлой неделе — не решение сейчас.", uz: "Bu o‘tgan hafta kelishilgan — hozirgi qaror emas." },
            2: { en: "The Present Simple is not used for personal arrangements.", ru: "Present Simple не используется для личных договорённостей.", uz: "Shaxsiy kelishuvlar uchun Present Simple ishlatilmaydi." },
          },
          hint: { en: "Time + other people + invitation = arrangement.", ru: "Время + другие люди + приглашение = договорённость.", uz: "Vaqt + boshqa odamlar + taklif = kelishuv." },
          why: { en: "A fixed arrangement: We are having dinner with Olga's parents on Saturday at seven.", ru: "Твёрдая договорённость: We are having dinner with Olga's parents on Saturday at seven.", uz: "Aniq kelishuv: We are having dinner with Olga's parents on Saturday at seven." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-fut-compare-e6", kind: "match",
          instr: { en: "Match each sentence with its meaning.", ru: "Соедините каждое предложение с его значением.", uz: "Har bir gapni ma’nosi bilan moslang." },
          pairs: [
            { en: "I'll help you with that.", m: { en: "an offer", ru: "предложение помощи", uz: "yordam taklifi" } },
            { en: "I'm going to learn Spanish.", m: { en: "a plan decided before", ru: "план, решённый заранее", uz: "oldindan qaror qilingan reja" } },
            { en: "I'm flying to Moscow at eight on Monday.", m: { en: "a fixed arrangement", ru: "твёрдая договорённость", uz: "aniq kelishuv" } },
            { en: "Look! It's going to rain.", m: { en: "a prediction from evidence", ru: "прогноз по признакам", uz: "belgiga asoslangan bashorat" } },
            { en: "I think the film will be good.", m: { en: "a prediction from opinion", ru: "прогноз-мнение", uz: "fikrga asoslangan bashorat" } },
          ],
          hint: { en: "Look at the form and the signal words: Look!, I think, a time.", ru: "Смотрите на форму и слова-подсказки: Look!, I think, время.", uz: "Shakl va ishora so‘zlarga qarang: Look!, I think, vaqt." },
          why: { en: "will → offers and opinions; going to → plans and evidence; Present Continuous → arrangements.", ru: "will → предложения и мнения; going to → планы и признаки; Present Continuous → договорённости.", uz: "will → takliflar va fikrlar; going to → rejalar va belgilar; Present Continuous → kelishuvlar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-fut-compare-e7", kind: "fill", instr: FILL_VERB,
          prompt: "A: The music is too loud! B: Sorry, I ___ (turn) it down.",
          answer: ["will turn", "'ll turn", "ll turn"],
          tr: { ru: "A: Музыка слишком громкая! B: Извини, я сделаю тише.", uz: "A: Musiqa juda baland! B: Kechirasan, pasaytiraman." },
          hint: { en: "B reacts now.", ru: "B реагирует сейчас.", uz: "B hozir munosabat bildiryapti." },
          why: { en: "A quick decision as a reaction: I'll turn it down.", ru: "Решение на ходу в ответ на просьбу: I'll turn it down.", uz: "Iltimosga javoban joyida qaror: I'll turn it down." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-fut-compare-e8", kind: "fill", instr: FILL_VERB,
          prompt: "I ___ (start) a new job next month. I signed the contract yesterday.",
          answer: ["am starting", "'m starting", "m starting", "am going to start", "'m going to start", "m going to start"],
          tr: { ru: "В следующем месяце я выхожу на новую работу. Вчера я подписал договор.", uz: "Kelasi oy yangi ishni boshlayman. Kecha shartnomani imzoladim." },
          hint: { en: "It's decided and arranged — two forms are possible.", ru: "Всё решено и договорено — возможны две формы.", uz: "Hammasi hal qilingan va kelishilgan — ikki shakl mumkin." },
          why: { en: "A contract = a fixed plan: I'm starting (or I'm going to start) a new job next month. Not will — the decision is not new.", ru: "Договор = твёрдый план: I'm starting (или I'm going to start) a new job next month. Не will — решение не новое.", uz: "Shartnoma = aniq reja: I'm starting (yoki I'm going to start) a new job next month. will emas — qaror yangi emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-fut-compare-e9", kind: "fill", instr: FILL_VERB,
          prompt: "Look at that blue sky. It ___ (be) a beautiful day.",
          answer: ["is going to be", "'s going to be", "s going to be", "will be", "'ll be"],
          tr: { ru: "Посмотри, какое голубое небо. День будет чудесный.", uz: "Moviy osmonga qara. Kun ajoyib bo‘ladi." },
          hint: { en: "Look at… = evidence.", ru: "Look at… = признак.", uz: "Look at… = belgi." },
          why: { en: "We can see the blue sky now, so the best answer is: It is going to be a beautiful day. (will be is also possible, but with evidence we usually say going to.)", ru: "Мы видим голубое небо сейчас, поэтому лучший ответ: It is going to be a beautiful day. (will be тоже возможно, но при видимом признаке обычно говорят going to.)", uz: "Moviy osmonni hozir ko‘ryapmiz, shuning uchun eng yaxshi javob: It is going to be a beautiful day. (will be ham mumkin, lekin belgi bo‘lsa odatda going to ishlatiladi.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-fut-compare-e10", kind: "fix", instr: FIX,
          sentence: "I'm sure you will loves the film.", at: 4, answer: ["love"],
          hint: { en: "will + base verb.", ru: "will + начальная форма глагола.", uz: "will + boshlang‘ich shakl." },
          why: { en: "I'm sure you will love the film. — no -s after will.", ru: "I'm sure you will love the film. — после will окончание -s не нужно.", uz: "I'm sure you will love the film. — will dan keyin -s qo‘shilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-fut-compare-e11", kind: "fix", instr: FIX,
          sentence: "Tom is going to studies law at university.", at: 4, answer: ["study"],
          hint: { en: "going to + base verb.", ru: "going to + начальная форма глагола.", uz: "going to + boshlang‘ich shakl." },
          why: { en: "Tom is going to study law at university. — the verb after going to has no -s.", ru: "Tom is going to study law at university. — у глагола после going to нет -s.", uz: "Tom is going to study law at university. — going to dan keyingi fe’lda -s bo‘lmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-fut-compare-e12", kind: "multi", instr: CHOOSE_ALL,
          prompt: "A: I'm cold. — Which answers are good?",
          options: ["I'll close the window.", "I'll get you a jumper.", "I'm closing the window yesterday.", "Shall I make you some hot tea?", "I closing the window."], answer: [0, 1, 3],
          hint: { en: "Offers made at this moment.", ru: "Предложения помощи прямо сейчас.", uz: "Shu paytdagi takliflar." },
          why: {
            en: "Good offers: I'll close the window., I'll get you a jumper., Shall I make you some hot tea? “yesterday” doesn't fit, and “I closing” has no be.",
            ru: "Хорошие предложения: I'll close the window., I'll get you a jumper., Shall I make you some hot tea? «yesterday» не подходит, а в «I closing» нет be.",
            uz: "Yaxshi takliflar: I'll close the window., I'll get you a jumper., Shall I make you some hot tea? “yesterday” mos kelmaydi, “I closing” da esa be yo‘q.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-fut-compare-e13", kind: "listen", instr: LISTEN,
          say: "Tom, there's no milk in the fridge. Really? OK, I'll go to the shop.",
          prompt: "When does Tom decide to go to the shop?",
          options: ["Before the conversation", "At the moment of speaking", "Last week"], answer: 1,
          hint: { en: "Listen for “Really?” and “I'll”.", ru: "Слушайте «Really?» и «I'll».", uz: "“Really?” va “I'll” ga quloq soling." },
          why: { en: "Really? shows he didn't know, and I'll shows a decision now.", ru: "Really? показывает, что он не знал, а I'll — решение прямо сейчас.", uz: "Really? u bilmaganini, I'll esa hozirgi qarorni ko‘rsatadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-fut-compare-e14", kind: "listen", instr: LISTEN,
          say: "I'm going to buy a new laptop next month. I'm saving money for it now.",
          prompt: "Is this a plan or a decision made now?",
          options: ["A plan made before", "A decision made at the moment of speaking"], answer: 0,
          hint: { en: "Is the speaker already saving money?", ru: "Говорящий уже копит деньги?", uz: "Gapiruvchi allaqachon pul yig‘yaptimi?" },
          why: { en: "I'm going to buy… and I'm saving money now — the decision was made before.", ru: "I'm going to buy… и уже копит деньги — решение принято заранее.", uz: "I'm going to buy… va hozir pul yig‘yapti — qaror oldindan qabul qilingan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-fut-compare-e15", kind: "mc", instr: CHOOSE,
          prompt: "In the dialogue, Tom says “I'm going to make her a cake.” Why going to?",
          options: ["He decided before the conversation.", "He decides at that moment.", "It's an arrangement with another person."], answer: 0,
          hint: { en: "He says: I've got a plan already.", ru: "Он говорит: I've got a plan already.", uz: "U aytadi: I've got a plan already." },
          why: { en: "“I've got a plan already” shows the decision was made before, so going to.", ru: "«I've got a plan already» показывает, что решение принято заранее, поэтому going to.", uz: "“I've got a plan already” qaror oldindan qabul qilinganini ko‘rsatadi, shuning uchun going to." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-fut-compare-e16", kind: "dict", instr: DICT,
          say: "I think it will be cold tomorrow.",
          answer: ["I think it will be cold tomorrow.", "I think it'll be cold tomorrow."],
          hint: { en: "An opinion: I think + will.", ru: "Мнение: I think + will.", uz: "Fikr: I think + will." },
          why: { en: "I think it will be cold tomorrow. — an opinion, so will.", ru: "I think it will be cold tomorrow. — мнение, поэтому will.", uz: "I think it will be cold tomorrow. — fikr, shuning uchun will." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-fut-compare-e17", kind: "order", instr: ORDER_Q,
          words: ["What", "are", "you", "going", "to", "cook?"], extra: ["will"],
          tr: { ru: "Что ты собираешься приготовить?", uz: "Nima pishirmoqchisan?" },
          hint: { en: "A question about a plan. One word is extra.", ru: "Вопрос о плане. Одно слово лишнее.", uz: "Reja haqida savol. Bitta so‘z ortiqcha." },
          why: { en: "What are you going to cook? — a question about a plan; will is extra.", ru: "What are you going to cook? — вопрос о плане; will лишнее.", uz: "What are you going to cook? — reja haqida savol; will ortiqcha." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. For each sentence, say why the speaker uses that form: plan, arrangement, decision now, evidence or opinion.",
          ru: "Послушайте и повторите. Для каждого предложения объясните, почему выбрана эта форма: план, договорённость, решение сейчас, признак или мнение.",
          uz: "Tinglang va takrorlang. Har bir gap uchun nega aynan shu shakl tanlanganini ayting: reja, kelishuv, hozirgi qaror, belgi yoki fikr.",
        },
        lines: [
          { voice: "f", text: "I'm going to paint my room this weekend.", tr: { ru: "В эти выходные я собираюсь покрасить свою комнату.", uz: "Shu dam olish kunlari xonamni bo‘yamoqchiman." } },
          { voice: "m", text: "I'm meeting the painter on Monday at ten.", tr: { ru: "В понедельник в десять я встречаюсь с маляром.", uz: "Dushanba kuni soat o‘nda bo‘yoqchi bilan uchrashaman." } },
          { voice: "f2", text: "You look tired. I'll make you some tea.", tr: { ru: "Ты выглядишь уставшим. Я сделаю тебе чаю.", uz: "Charchaganga o‘xshaysan. Senga choy damlab beraman." } },
          { voice: "m2", text: "Look at the score! We're going to win!", tr: { ru: "Посмотри на счёт! Мы победим!", uz: "Hisobga qara! Biz yutamiz!" } },
          { voice: "f", text: "I think you'll love this book.", tr: { ru: "Думаю, тебе очень понравится эта книга.", uz: "Menimcha, bu kitob senga juda yoqadi." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write a message to a friend (50–80 words). Include: one plan (going to), one arrangement (Present Continuous), one prediction from opinion (will), and one offer or promise (will).",
          ru: "Напишите сообщение другу (50–80 слов). Включите: один план (going to), одну договорённость (Present Continuous), один прогноз-мнение (will) и одно предложение помощи или обещание (will).",
          uz: "Do‘stingizga xabar yozing (50–80 so‘z). Unda bo‘lsin: bitta reja (going to), bitta kelishuv (Present Continuous), fikrga asoslangan bitta bashorat (will) va bitta taklif yoki va’da (will).",
        },
        tips: [
          { en: "Ask yourself for each sentence: when did I decide?", ru: "Для каждого предложения спросите себя: когда я это решил?", uz: "Har bir gap uchun o‘zingizdan so‘rang: qachon qaror qildim?" },
          { en: "Arrangements need a time: on Monday, at nine.", ru: "Договорённостям нужно время: on Monday, at nine.", uz: "Kelishuvlarga vaqt kerak: on Monday, at nine." },
          { en: "Use I think / I'm sure with will.", ru: "Используйте I think / I'm sure с will.", uz: "will bilan I think / I'm sure ni ishlating." },
        ],
        model: "Hi Olga! Guess what? I'm going to learn to drive this summer. My first lesson is on Monday — I'm meeting the teacher at nine at the driving school. I'm a bit nervous, but I think I'll be a good driver. My dad says it's going to be expensive! When I get my licence, I'll drive you to the lake. I promise! See you soon, Madina",
        modelTr: {
          ru: "Привет, Ольга! Представляешь? Этим летом я собираюсь научиться водить машину. Первое занятие в понедельник — в девять я встречаюсь с инструктором в автошколе. Я немного волнуюсь, но думаю, что буду хорошим водителем. Папа говорит, что это будет дорого! Когда получу права, отвезу тебя на озеро. Обещаю! До встречи, Мадина",
          uz: "Salom, Olga! Bilasanmi? Bu yoz mashina haydashni o‘rganmoqchiman. Birinchi dars dushanba kuni — soat to‘qqizda avtomaktabda o‘qituvchi bilan uchrashaman. Biroz hayajondaman, lekin menimcha, yaxshi haydovchi bo‘laman. Dadam bu qimmatga tushishini aytyapti! Guvohnoma olganimda seni ko‘lga olib boraman. Va’da beraman! Ko‘rishguncha, Madina",
        },
      },
    ],
    quiz: [
      {
        id: "a2-fut-compare-q1", kind: "mc", instr: CHOOSE,
        prompt: "A: I can't open this jar. B: Give it to me. I ___ it.",
        options: ["will open", "am going to open", "am opening"], answer: 0,
        hint: { en: "B decides and offers now.", ru: "B решает и предлагает помощь сейчас.", uz: "B hozir qaror qilib, yordam taklif qilyapti." },
        why: { en: "An offer at the moment of speaking: I'll open it.", ru: "Предложение помощи в момент речи: I'll open it.", uz: "Gapirish paytidagi taklif: I'll open it." },
      },
      {
        id: "a2-fut-compare-q2", kind: "mc", instr: CHOOSE,
        prompt: "I bought the paint yesterday. I ___ my room this weekend.",
        options: ["will paint", "am going to paint", "paint"], answer: 1,
        hint: { en: "The paint is already bought.", ru: "Краска уже куплена.", uz: "Bo‘yoq allaqachon olingan." },
        why: { en: "Decided before (the paint is bought): I'm going to paint my room.", ru: "Решено заранее (краска куплена): I'm going to paint my room.", uz: "Oldindan qaror qilingan (bo‘yoq olingan): I'm going to paint my room." },
      },
      {
        id: "a2-fut-compare-q3", kind: "mc", instr: CHOOSE,
        prompt: "Look at those dark clouds! It ___.",
        options: ["is going to rain", "is raining tomorrow", "rains"], answer: 0,
        hint: { en: "Evidence now.", ru: "Признак прямо сейчас.", uz: "Hozirgi belgi." },
        why: { en: "We can see the clouds: It is going to rain.", ru: "Мы видим тучи: It is going to rain.", uz: "Bulutlarni ko‘ryapmiz: It is going to rain." },
      },
      {
        id: "a2-fut-compare-q4", kind: "fill", instr: FILL_VERB,
        prompt: "I think people ___ (live) longer in the future.",
        answer: ["will live", "'ll live", "ll live"],
        tr: { ru: "Думаю, в будущем люди будут жить дольше.", uz: "Menimcha, kelajakda odamlar uzoqroq yashaydi." },
        hint: { en: "I think = opinion.", ru: "I think = мнение.", uz: "I think = fikr." },
        why: { en: "An opinion about the future: people will live longer.", ru: "Мнение о будущем: people will live longer.", uz: "Kelajak haqidagi fikr: people will live longer." },
      },
      {
        id: "a2-fut-compare-q5", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence describes a fixed arrangement?",
        options: ["I'll probably stay at home.", "I'm seeing the doctor at four tomorrow.", "Look! It's going to snow."], answer: 1,
        hint: { en: "A time and another person.", ru: "Время и другой человек.", uz: "Vaqt va boshqa odam." },
        why: { en: "I'm seeing the doctor at four tomorrow — an appointment, so the Present Continuous.", ru: "I'm seeing the doctor at four tomorrow — запись к врачу, поэтому Present Continuous.", uz: "I'm seeing the doctor at four tomorrow — shifokor qabuli, shuning uchun Present Continuous." },
      },
    ],
  },
  {
    id: "a2-plans-speak", level: "a2", unit: "a2-u3", title: "Speaking: your plans",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to talk about your plans for next weekend, the summer and your future studies, ask a partner about their plans, and keep a short conversation going.",
      ru: "Вы сможете рассказать о своих планах на выходные, на лето и об учёбе в будущем, расспросить собеседника о его планах и поддержать короткий разговор.",
      uz: "Siz kelasi dam olish kunlari, yoz va kelajakdagi o‘qishingiz haqidagi rejalaringizni gapirib bera olasiz, suhbatdoshingizdan uning rejalari haqida so‘ray olasiz va qisqa suhbatni davom ettira olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Useful phrases: how sure are you?", ru: "Полезные фразы: насколько вы уверены?", uz: "Foydali iboralar: qanchalik ishonchingiz komil?" },
        body: {
          en: "When you talk about plans, mix the future forms you know with a few useful phrases. Choose the phrase by how sure you are. Sure: I'm going to… (I've decided) or I'm …ing (it's arranged). An idea or a wish: I'd like to… / I hope to… / I'm planning to… Not sure: I'm not sure yet. Maybe I'll… / I'll probably…",
          ru: "Рассказывая о планах, сочетайте известные вам формы будущего с полезными фразами. Выбирайте фразу в зависимости от того, насколько вы уверены. Уверены: I'm going to… (я решил) или I'm …ing (договорено). Идея или желание: I'd like to… (хотел бы) / I hope to… (надеюсь) / I'm planning to… (планирую). Не уверены: I'm not sure yet (пока не знаю). Maybe I'll… / I'll probably…",
          uz: "Rejalar haqida gapirganda bilgan kelasi zamon shakllaringizni foydali iboralar bilan aralashtiring. Iborani qanchalik ishonchingiz komilligiga qarab tanlang. Ishonchingiz komil: I'm going to… (qaror qildim) yoki I'm …ing (kelishilgan). G‘oya yoki istak: I'd like to… (…ni xohlardim) / I hope to… (umid qilaman) / I'm planning to… (rejalashtiryapman). Aniq emas: I'm not sure yet (hali bilmayman). Maybe I'll… / I'll probably…",
        },
        rules: [
          { en: "Sure: I'm going to study IT. · I'm visiting my uncle on Saturday.", ru: "Уверены: I'm going to study IT. · I'm visiting my uncle on Saturday.", uz: "Ishonchingiz komil: I'm going to study IT. · I'm visiting my uncle on Saturday." },
          { en: "Wish / idea: I'd like to study abroad. · I hope to get a place at university. · I'm planning to learn German.", ru: "Желание / идея: I'd like to study abroad. · I hope to get a place at university. · I'm planning to learn German.", uz: "Istak / g‘oya: I'd like to study abroad. · I hope to get a place at university. · I'm planning to learn German." },
          { en: "Not sure: I'm not sure yet. · Maybe I'll stay at home. · I'll probably go to the countryside.", ru: "Не уверены: I'm not sure yet. · Maybe I'll stay at home. · I'll probably go to the countryside.", uz: "Aniq emas: I'm not sure yet. · Maybe I'll stay at home. · I'll probably go to the countryside." },
          { en: "After would like, hope and plan → to + verb: I'd like to go… (NOT I'd like go…)", ru: "После would like, hope и plan → to + глагол: I'd like to go… (НЕ I'd like go…)", uz: "would like, hope va plan dan keyin → to + fe’l: I'd like to go… (I'd like go… — XATO.)" },
        ],
        pattern: "I'm going to… · I'm …ing · I'd like to… · I hope to… · Maybe I'll…",
      },
      {
        t: "explain",
        head: { en: "Ask back and keep the conversation going", ru: "Задавайте встречные вопросы и поддерживайте разговор", uz: "Qarshi savol bering va suhbatni davom ettiring" },
        body: {
          en: "A good conversation is like table tennis: the ball goes back and forth. Answer, add one detail, then ask back. Useful questions: What are you doing this weekend? Have you got any plans for the summer? What are you going to study? Where would you like to go? React to your partner's answer: That sounds great! Lucky you! Good luck! And if you need time to think, say: Hmm, let me think… / That's a good question.",
          ru: "Хороший разговор похож на настольный теннис: мяч летает туда и обратно. Ответьте, добавьте одну деталь и задайте встречный вопрос. Полезные вопросы: What are you doing this weekend? Have you got any plans for the summer? What are you going to study? Where would you like to go? Реагируйте на ответ собеседника: That sounds great! (Звучит здорово!) Lucky you! (Везёт тебе!) Good luck! (Удачи!) А если нужно время подумать, скажите: Hmm, let me think… / That's a good question.",
          uz: "Yaxshi suhbat stol tennisiga o‘xshaydi: to‘p u yoqdan bu yoqqa boradi. Javob bering, bitta tafsilot qo‘shing va qarshi savol bering. Foydali savollar: What are you doing this weekend? Have you got any plans for the summer? What are you going to study? Where would you like to go? Suhbatdoshingiz javobiga munosabat bildiring: That sounds great! (Zo‘r-ku!) Lucky you! (Omading bor ekan!) Good luck! (Omad!) O‘ylash uchun vaqt kerak bo‘lsa: Hmm, let me think… / That's a good question.",
        },
        rules: [
          { en: "Answer + detail + question: I'm going to Samarkand. My cousin lives there. What about you?", ru: "Ответ + деталь + вопрос: I'm going to Samarkand. My cousin lives there. What about you?", uz: "Javob + tafsilot + savol: I'm going to Samarkand. My cousin lives there. What about you?" },
          { en: "Ask back: What about you? / How about you? / And you?", ru: "Встречный вопрос: What about you? / How about you? / And you? (А ты?)", uz: "Qarshi savol: What about you? / How about you? / And you? (Sen-chi?)" },
          { en: "Don't answer with only Yes or No — it stops the conversation.", ru: "Не отвечайте только Yes или No — так разговор обрывается.", uz: "Faqat Yes yoki No deb javob bermang — suhbat to‘xtab qoladi." },
        ],
        pattern: "answer → detail → What about you?",
      },
      {
        t: "examples",
        items: [
          { en: "What are you doing this weekend?", tr: { ru: "Что ты делаешь в эти выходные?", uz: "Shu dam olish kunlari nima qilasan?" }, hl: "What are you doing" },
          { en: "Have you got any plans for the summer?", tr: { ru: "У тебя есть планы на лето?", uz: "Yozga biror rejang bormi?" }, hl: "any plans" },
          { en: "I'm visiting my grandparents in the countryside on Saturday.", tr: { ru: "В субботу я еду к бабушке с дедушкой в деревню.", uz: "Shanba kuni qishloqqa, buvim va bobomnikiga boraman." }, hl: "I'm visiting" },
          { en: "I'd like to study engineering in Germany.", tr: { ru: "Я хотел бы изучать инженерное дело в Германии.", uz: "Germaniyada muhandislikni o‘qishni xohlardim." }, hl: "I'd like to study" },
          { en: "I hope to get a place at Tashkent State University.", tr: { ru: "Надеюсь поступить в Ташкентский государственный университет.", uz: "Toshkent davlat universitetiga kirishga umid qilaman." }, hl: "I hope to get" },
          {
            en: "I'm not sure yet. Maybe I'll stay at home and rest.", tr: { ru: "Я пока не знаю. Может быть, останусь дома и отдохну.", uz: "Hali bilmayman. Balki uyda qolib dam olarman." }, hl: "I'm not sure yet",
            note: { en: "A good answer when you have no plan.", ru: "Хороший ответ, если плана пока нет.", uz: "Hali rejangiz bo‘lmasa, yaxshi javob." },
          },
          { en: "I'm planning to do an English course in July.", tr: { ru: "Я планирую пойти на курсы английского в июле.", uz: "Iyul oyida ingliz tili kursiga borishni rejalashtiryapman." }, hl: "I'm planning to" },
          { en: "That sounds great! Lucky you!", tr: { ru: "Звучит здорово! Везёт тебе!", uz: "Zo‘r-ku! Omading bor ekan!" }, hl: "That sounds great" },
          {
            en: "I'm going to work in my dad's shop. What about you?", tr: { ru: "Я буду работать в папином магазине. А ты?", uz: "Dadamning do‘konida ishlayman. Sen-chi?" }, hl: "What about you?",
            note: { en: "Always ask back — the conversation continues.", ru: "Всегда задавайте встречный вопрос — так разговор продолжается.", uz: "Doim qarshi savol bering — shunda suhbat davom etadi." },
          },
          { en: "Hmm, let me think… I'll probably go to a summer camp.", tr: { ru: "Хм, дай подумать… Наверное, поеду в летний лагерь.", uz: "Hmm, o‘ylab ko‘ray-chi… Ehtimol, yozgi lagerga boraman." }, hl: "let me think" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "course", ipa: "/kɔːs/", pos: "noun", def: { en: "a set of lessons about one subject", ru: "серия занятий по одному предмету", uz: "bitta fan bo‘yicha darslar to‘plami" }, tr: { ru: "курс, курсы", uz: "kurs" }, ex: "I'm doing a computer course in the summer.", exTr: { ru: "Летом я хожу на компьютерные курсы.", uz: "Yozda kompyuter kursiga boraman." } },
          { w: "relatives", ipa: "/ˈrel.ə.tɪvz/", pos: "noun", def: { en: "people in your family: aunts, uncles, cousins…", ru: "члены вашей семьи: тёти, дяди, двоюродные братья и сёстры…", uz: "oila a’zolaringiz: xolalar, amakilar, amakivachchalar…" }, tr: { ru: "родственники", uz: "qarindoshlar" }, ex: "We're visiting our relatives in Fergana.", exTr: { ru: "Мы едем к родственникам в Фергану.", uz: "Farg‘onaga qarindoshlarimiznikiga boramiz." } },
          { w: "career", ipa: "/kəˈrɪə/", pos: "noun", def: { en: "the work you do for many years of your life", ru: "работа, которой вы занимаетесь много лет", uz: "hayotingizning ko‘p yillari davomida qiladigan ishingiz" }, tr: { ru: "карьера", uz: "kasb yo‘li, martaba" }, ex: "She'd like a career in medicine.", exTr: { ru: "Она хотела бы сделать карьеру в медицине.", uz: "U tibbiyot sohasida ishlashni xohlaydi." } },
          { w: "engineer", ipa: "/ˌen.dʒɪˈnɪə/", pos: "noun", def: { en: "a person who designs machines, roads or buildings", ru: "человек, который проектирует машины, дороги или здания", uz: "mashina, yo‘l yoki binolarni loyihalaydigan odam" }, tr: { ru: "инженер", uz: "muhandis" }, ex: "I'd like to be an engineer.", exTr: { ru: "Я хотел бы стать инженером.", uz: "Muhandis bo‘lishni xohlardim." } },
          { w: "countryside", ipa: "/ˈkʌn.tri.saɪd/", pos: "noun", def: { en: "land outside towns, with fields, villages and trees", ru: "местность за городом: поля, деревни, деревья", uz: "shahardan tashqaridagi joy: dalalar, qishloqlar, daraxtlar" }, tr: { ru: "сельская местность", uz: "qishloq joy" }, ex: "We're going to the countryside on Sunday.", exTr: { ru: "В воскресенье мы едем за город.", uz: "Yakshanba kuni qishloqqa boramiz." } },
          { w: "summer camp", ipa: "/ˈsʌm.ə kæmp/", pos: "noun", def: { en: "a place where children and teenagers go in the summer for sport and fun", ru: "место, куда дети и подростки едут летом заниматься спортом и отдыхать", uz: "bolalar va o‘smirlar yozda sport va dam olish uchun boradigan joy" }, tr: { ru: "летний лагерь", uz: "yozgi lager" }, ex: "My brother is going to a summer camp in July.", exTr: { ru: "В июле мой брат едет в летний лагерь.", uz: "Ukam iyulda yozgi lagerga boradi." } },
          { w: "exciting", ipa: "/ɪkˈsaɪ.tɪŋ/", pos: "adjective", def: { en: "making you feel happy and full of energy", ru: "вызывающий радость и волнение", uz: "quvonch va hayajon uyg‘otadigan" }, tr: { ru: "захватывающий", uz: "qiziqarli, hayajonli" }, ex: "It's going to be an exciting summer!", exTr: { ru: "Лето будет захватывающим!", uz: "Yoz juda qiziqarli bo‘ladi!" } },
          { w: "rest", ipa: "/rest/", pos: "verb", def: { en: "to relax and not work", ru: "расслабиться и не работать", uz: "ishlamay, hordiq chiqarish" }, tr: { ru: "отдыхать", uz: "dam olmoq" }, ex: "I'm going to rest at the weekend.", exTr: { ru: "На выходных я собираюсь отдыхать.", uz: "Dam olish kunlari hordiq chiqarmoqchiman." } },
          { w: "lucky", ipa: "/ˈlʌk.i/", pos: "adjective", def: { en: "having good things happen to you", ru: "такой, с кем случается что-то хорошее", uz: "boshiga yaxshi narsalar keladigan" }, tr: { ru: "везучий", uz: "omadli" }, ex: "You're going to London? Lucky you!", exTr: { ru: "Ты едешь в Лондон? Везёт тебе!", uz: "Londonga ketyapsanmi? Omading bor ekan!" } },
          { w: "That sounds great!", ipa: "/ðæt saʊndz ɡreɪt/", pos: "phrase", def: { en: "what you say when you like someone's plan", ru: "так говорят, когда нравится чей-то план", uz: "birovning rejasi yoqqanda shunday deyiladi" }, tr: { ru: "Звучит здорово!", uz: "Zo‘r-ku!" }, ex: "We're going to the mountains. — That sounds great!", exTr: { ru: "Мы едем в горы. — Звучит здорово!", uz: "Tog‘ga boramiz. — Zo‘r-ku!" } },
          { w: "not sure yet", ipa: "/nɒt ʃɔː jet/", pos: "phrase", def: { en: "you haven't decided at this moment", ru: "вы пока не решили", uz: "hozircha qaror qilmagansiz" }, tr: { ru: "пока не знаю", uz: "hali bilmayman" }, ex: "What are you going to study? — I'm not sure yet.", exTr: { ru: "Что ты будешь изучать? — Пока не знаю.", uz: "Nima o‘qimoqchisan? — Hali bilmayman." } },
          { w: "How about you?", ipa: "/haʊ əˈbaʊt juː/", pos: "phrase", def: { en: "a question to ask your partner the same thing", ru: "вопрос, чтобы спросить собеседника о том же", uz: "suhbatdoshdan xuddi shu narsani so‘rash uchun savol" }, tr: { ru: "А ты?", uz: "Sen-chi?" }, ex: "I'm staying at home. How about you?", exTr: { ru: "Я остаюсь дома. А ты?", uz: "Men uyda qolaman. Sen-chi?" } },
        ],
      },
      {
        t: "listen", title: "Plans for the summer",
        intro: {
          en: "Listen to Dilnoza and Tom talking about their plans. Notice how they answer, add a detail and ask back.",
          ru: "Послушайте, как Дильноза и Том говорят о своих планах. Обратите внимание: они отвечают, добавляют деталь и задают встречный вопрос.",
          uz: "Dilnoza va Tomning rejalari haqidagi suhbatini tinglang. E’tibor bering: ular javob beradi, tafsilot qo‘shadi va qarshi savol beradi.",
        },
        lines: [
          { who: "Tom", voice: "m", text: "Hi Dilnoza! School finishes next week. Have you got any plans for the summer?", tr: { ru: "Привет, Дильноза! Школа заканчивается на следующей неделе. У тебя есть планы на лето?", uz: "Salom, Dilnoza! Maktab kelasi hafta tugaydi. Yozga biror rejang bormi?" } },
          { who: "Dilnoza", voice: "f", text: "Yes, lots! In June I'm going to work in my aunt's café in Bukhara. I'm leaving on the third.", tr: { ru: "Да, много! В июне я буду работать в кафе у тёти в Бухаре. Уезжаю третьего числа.", uz: "Ha, ko‘p! Iyun oyida Buxoroda xolamning kafesida ishlayman. Uchinchi kuni jo‘nab ketaman." } },
          { who: "Tom", voice: "m", text: "That sounds great! Are you going to stay there all summer?", tr: { ru: "Звучит здорово! Ты там будешь всё лето?", uz: "Zo‘r-ku! U yerda butun yoz qolasanmi?" } },
          { who: "Dilnoza", voice: "f", text: "No, only for a month. In July I'm doing an English course in Tashkent. What about you?", tr: { ru: "Нет, только месяц. В июле я хожу на курсы английского в Ташкенте. А ты?", uz: "Yo‘q, faqat bir oy. Iyulda Toshkentda ingliz tili kursida o‘qiyman. Sen-chi?" } },
          { who: "Tom", voice: "m", text: "Well, my family is flying to London on the tenth of July. We're visiting our relatives there.", tr: { ru: "Ну, десятого июля мы с семьёй летим в Лондон. Едем к родственникам.", uz: "Xo‘sh, o‘ninchi iyulda oilam bilan Londonga uchamiz. U yerdagi qarindoshlarimiznikiga boramiz." } },
          { who: "Dilnoza", voice: "f", text: "Lucky you! And after the summer? What are you going to study?", tr: { ru: "Везёт тебе! А после лета? Что ты будешь изучать?", uz: "Omading bor ekan! Yozdan keyin-chi? Nima o‘qimoqchisan?" } },
          { who: "Tom", voice: "m", text: "I'm not sure yet. I'd like to be an engineer, so maybe I'll study physics. And you?", tr: { ru: "Пока не знаю. Я хотел бы стать инженером, так что, может быть, буду изучать физику. А ты?", uz: "Hali bilmayman. Muhandis bo‘lishni xohlardim, shuning uchun balki fizikani o‘qirman. Sen-chi?" } },
          { who: "Dilnoza", voice: "f", text: "I hope to study medicine. I'd like to be a doctor.", tr: { ru: "Надеюсь изучать медицину. Я хотела бы стать врачом.", uz: "Tibbiyotni o‘qishga umid qilaman. Shifokor bo‘lishni xohlardim." } },
          { who: "Tom", voice: "m", text: "Good luck! I'm sure you'll be a great doctor.", tr: { ru: "Удачи! Уверен, ты будешь отличным врачом.", uz: "Omad! Ishonchim komil, sen ajoyib shifokor bo‘lasan." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I would like go abroad.", right: "I'd like to go abroad.",
            why: { en: "would like is followed by to + verb.", ru: "После would like нужно to + глагол.", uz: "would like dan keyin to + fe’l keladi." },
          },
          {
            wrong: "I'm planning go to the camp.", right: "I'm planning to go to the camp.",
            why: { en: "plan, hope and want also need to before the verb.", ru: "После plan, hope и want тоже нужно to перед глаголом.", uz: "plan, hope va want dan keyin ham fe’l oldidan to kerak." },
          },
          {
            wrong: "My plan is visit Moscow.", right: "My plan is to visit Moscow.",
            why: { en: "After My plan is / My dream is, use to + verb.", ru: "После My plan is / My dream is используйте to + глагол.", uz: "My plan is / My dream is dan keyin to + fe’l ishlating." },
          },
          {
            wrong: "What do you do this weekend?", right: "What are you doing this weekend?",
            why: { en: "For plans this weekend, ask with the Present Continuous. What do you do? is about your job or habits.", ru: "О планах на эти выходные спрашивают в Present Continuous. What do you do? — вопрос о работе или привычках.", uz: "Shu dam olish kunlari rejalari haqida Present Continuous bilan so‘raladi. What do you do? — kasb yoki odatlar haqidagi savol." },
          },
          {
            wrong: "A: Any plans for the summer? B: Yes.", right: "A: Any plans for the summer? B: Yes, I'm going to the mountains with my family. How about you?",
            why: { en: "A one-word answer stops the conversation. Add a detail and ask back.", ru: "Ответ из одного слова обрывает разговор. Добавьте деталь и задайте встречный вопрос.", uz: "Bir so‘zli javob suhbatni to‘xtatadi. Tafsilot qo‘shing va qarshi savol bering." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-plans-speak-e1", kind: "listen", instr: LISTEN,
          say: "In June I'm going to work in my aunt's café in Bukhara. I'm leaving on the third.",
          prompt: "Where is Dilnoza going to work in June?",
          options: ["In a café in Bukhara", "In a shop in Tashkent", "In a hospital in Samarkand"], answer: 0,
          hint: { en: "Listen for a place and a city.", ru: "Слушайте место и город.", uz: "Joy va shahar nomiga quloq soling." },
          why: { en: "I'm going to work in my aunt's café in Bukhara.", ru: "I'm going to work in my aunt's café in Bukhara. — в кафе у тёти в Бухаре.", uz: "I'm going to work in my aunt's café in Bukhara. — Buxorodagi xolasining kafesida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-plans-speak-e2", kind: "listen", instr: LISTEN,
          say: "No, only for a month. In July I'm doing an English course in Tashkent. What about you?",
          prompt: "What is Dilnoza doing in July?",
          options: ["Working in a café", "Doing an English course", "Flying to London"], answer: 1,
          wrong: { 0: { en: "The café is in June, only for a month.", ru: "Кафе — в июне, всего на месяц.", uz: "Kafe — iyun oyida, faqat bir oyga." } },
          hint: { en: "Listen for “In July…”.", ru: "Слушайте «In July…».", uz: "“In July…” ga quloq soling." },
          why: { en: "In July I'm doing an English course in Tashkent — an arrangement, so the Present Continuous.", ru: "In July I'm doing an English course in Tashkent — договорённость, поэтому Present Continuous.", uz: "In July I'm doing an English course in Tashkent — kelishuv, shuning uchun Present Continuous." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-plans-speak-e3", kind: "listen", instr: LISTEN,
          say: "Well, my family is flying to London on the tenth of July. We're visiting our relatives there.",
          prompt: "Why is Tom's family going to London?",
          options: ["To study English", "To visit relatives", "To find a job"], answer: 1,
          hint: { en: "Listen for “We're visiting…”.", ru: "Слушайте «We're visiting…».", uz: "“We're visiting…” ga quloq soling." },
          why: { en: "We're visiting our relatives there. — relatives = family members.", ru: "We're visiting our relatives there. — relatives = родственники.", uz: "We're visiting our relatives there. — relatives = qarindoshlar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-plans-speak-e4", kind: "listen", instr: LISTEN,
          say: "I'm not sure yet. I'd like to be an engineer, so maybe I'll study physics. And you?",
          prompt: "How sure is Tom about his future studies?",
          options: ["Very sure — it's arranged.", "Not sure yet.", "He doesn't want to study."], answer: 1,
          hint: { en: "Listen to his first words.", ru: "Послушайте его первые слова.", uz: "Uning birinchi so‘zlariga quloq soling." },
          why: { en: "I'm not sure yet… maybe I'll study physics — he hasn't decided.", ru: "I'm not sure yet… maybe I'll study physics — он ещё не решил.", uz: "I'm not sure yet… maybe I'll study physics — u hali qaror qilmagan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-plans-speak-e5", kind: "dict", instr: DICT,
          say: "Have you got any plans for the summer?",
          answer: ["Have you got any plans for the summer?"],
          hint: { en: "Eight words. A question.", ru: "Восемь слов. Вопрос.", uz: "Sakkiz so‘z. Savol." },
          why: { en: "Have you got any plans for the summer? — a friendly way to start the conversation.", ru: "Have you got any plans for the summer? — дружелюбный способ начать разговор.", uz: "Have you got any plans for the summer? — suhbatni boshlashning samimiy usuli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-plans-speak-e6", kind: "dict", instr: DICT,
          say: "I hope to study medicine.",
          answer: ["I hope to study medicine."],
          hint: { en: "hope + to + verb.", ru: "hope + to + глагол.", uz: "hope + to + fe’l." },
          why: { en: "I hope to study medicine. — don't forget to after hope.", ru: "I hope to study medicine. — не забудьте to после hope.", uz: "I hope to study medicine. — hope dan keyin to ni unutmang." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-plans-speak-e7", kind: "match",
          instr: { en: "Match the questions with the best answers.", ru: "Соедините вопросы с лучшими ответами.", uz: "Savollarni eng mos javoblar bilan moslang." },
          pairs: [
            { en: "What are you doing this weekend?", m: { en: "I'm meeting friends in the park.", ru: "I'm meeting friends in the park. — Встречаюсь с друзьями в парке.", uz: "I'm meeting friends in the park. — Do‘stlarim bilan parkda uchrashaman." } },
            { en: "Have you got any plans for the summer?", m: { en: "Yes, I'm going to work in a café.", ru: "Yes, I'm going to work in a café. — Да, буду работать в кафе.", uz: "Yes, I'm going to work in a café. — Ha, kafeda ishlamoqchiman." } },
            { en: "What are you going to study?", m: { en: "Medicine, I hope.", ru: "Medicine, I hope. — Медицину, надеюсь.", uz: "Medicine, I hope. — Tibbiyotni, umid qilaman." } },
            { en: "Where would you like to go?", m: { en: "I'd like to go to London.", ru: "I'd like to go to London. — Я хотел бы поехать в Лондон.", uz: "I'd like to go to London. — Londonga borishni xohlardim." } },
            { en: "Are you doing anything tonight?", m: { en: "No, nothing. I'm free.", ru: "No, nothing. I'm free. — Нет, ничего. Я свободен.", uz: "No, nothing. I'm free. — Yo‘q, hech narsa. Bo‘shman." } },
          ],
          hint: { en: "Look at the question words and the verb forms.", ru: "Смотрите на вопросительные слова и формы глаголов.", uz: "So‘roq so‘zlari va fe’l shakllariga qarang." },
          why: { en: "Where → a place; What … study → a subject; Are you doing anything → yes / no; What are you doing → an activity; any plans → yes + plan.", ru: "Where → место; What … study → предмет; Are you doing anything → да / нет; What are you doing → занятие; any plans → да + план.", uz: "Where → joy; What … study → fan; Are you doing anything → ha / yo‘q; What are you doing → mashg‘ulot; any plans → ha + reja." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-plans-speak-e8", kind: "mc",
          instr: { en: "Choose the best reaction.", ru: "Выберите лучшую реакцию.", uz: "Eng mos munosabatni tanlang." },
          prompt: "A: I'm flying to Istanbul on Friday! B: ___",
          options: ["Lucky you!", "I'm sorry to hear that.", "Yes, I do."], answer: 0,
          wrong: {
            1: { en: "This is for bad news, not a nice trip.", ru: "Так реагируют на плохие новости, а не на приятную поездку.", uz: "Bu yomon xabarga javob, yoqimli safarga emas." },
            2: { en: "This doesn't answer anything — A didn't ask a question.", ru: "Это ни на что не отвечает — A ничего не спрашивал.", uz: "Bu hech narsaga javob emas — A savol bermadi." },
          },
          hint: { en: "A trip is good news.", ru: "Поездка — хорошая новость.", uz: "Safar — yaxshi xabar." },
          why: { en: "Lucky you! is a friendly reaction to good news about someone's plans.", ru: "Lucky you! — дружелюбная реакция на хорошие новости о чьих-то планах.", uz: "Lucky you! — birovning rejalari haqidagi yaxshi xabarga samimiy munosabat." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-plans-speak-e9", kind: "mc",
          instr: { en: "Choose the best answer for a conversation.", ru: "Выберите лучший ответ для разговора.", uz: "Suhbat uchun eng yaxshi javobni tanlang." },
          prompt: "A: Have you got any plans for the holidays? B: ___",
          options: ["Yes.", "Yes, I'm going to Samarkand. My cousin lives there. What about you?", "Samarkand."], answer: 1,
          wrong: {
            0: { en: "Correct, but the conversation stops. Add a detail.", ru: "Грамматически верно, но разговор обрывается. Добавьте деталь.", uz: "Grammatik jihatdan to‘g‘ri, lekin suhbat to‘xtaydi. Tafsilot qo‘shing." },
            2: { en: "Too short — use a full sentence and ask back.", ru: "Слишком коротко — скажите полное предложение и задайте встречный вопрос.", uz: "Juda qisqa — to‘liq gap ayting va qarshi savol bering." },
          },
          hint: { en: "Answer + detail + question.", ru: "Ответ + деталь + вопрос.", uz: "Javob + tafsilot + savol." },
          why: { en: "The best answer gives the plan, a detail and a question back — the ping-pong of conversation.", ru: "Лучший ответ содержит план, деталь и встречный вопрос — это и есть «пинг-понг» разговора.", uz: "Eng yaxshi javobda reja, tafsilot va qarshi savol bor — suhbat “ping-pongi” shu." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-plans-speak-e10", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "I'd like ___ study engineering in Germany.",
          answer: ["to"],
          tr: { ru: "Я хотел бы изучать инженерное дело в Германии.", uz: "Germaniyada muhandislikni o‘qishni xohlardim." },
          hint: { en: "would like + ? + verb.", ru: "would like + ? + глагол.", uz: "would like + ? + fe’l." },
          why: { en: "would like is followed by to + verb: I'd like to study…", ru: "После would like идёт to + глагол: I'd like to study…", uz: "would like dan keyin to + fe’l keladi: I'd like to study…" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-plans-speak-e11", kind: "fix", instr: FIX,
          sentence: "I'm planning to visiting my relatives in July.", at: 3, answer: ["visit"],
          hint: { en: "to + base verb.", ru: "to + начальная форма глагола.", uz: "to + boshlang‘ich shakl." },
          why: { en: "planning to + base verb: I'm planning to visit my relatives in July.", ru: "planning to + начальная форма: I'm planning to visit my relatives in July.", uz: "planning to + boshlang‘ich shakl: I'm planning to visit my relatives in July." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-plans-speak-e12", kind: "order", instr: ORDER_Q,
          words: ["Where", "would", "you", "like", "to", "go?"],
          tr: { ru: "Куда бы ты хотел поехать?", uz: "Qayerga borishni xohlarding?" },
          hint: { en: "Where + would + you + like to + verb?", ru: "Where + would + you + like to + глагол?", uz: "Where + would + you + like to + fe’l?" },
          why: { en: "Where would you like to go? — would comes before the subject.", ru: "Where would you like to go? — would стоит перед подлежащим.", uz: "Where would you like to go? — would egadan oldin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-plans-speak-e13", kind: "order", instr: ORDER,
          words: ["I'd", "like", "to", "be", "an", "engineer."], extra: ["a"],
          tr: { ru: "Я хотел бы стать инженером.", uz: "Muhandis bo‘lishni xohlardim." },
          hint: { en: "engineer starts with a vowel sound. One word is extra.", ru: "engineer начинается с гласного звука. Одно слово лишнее.", uz: "engineer unli tovush bilan boshlanadi. Bitta so‘z ortiqcha." },
          why: { en: "I'd like to be an engineer. — an before a vowel sound; a is extra.", ru: "I'd like to be an engineer. — перед гласным звуком an; a лишнее.", uz: "I'd like to be an engineer. — unli tovush oldidan an; a ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-plans-speak-e14", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which answers show that the speaker is NOT sure yet?",
          options: ["I'm not sure yet.", "Maybe I'll stay at home.", "I'm meeting Aziz at six.", "I'll probably go to the countryside.", "I'm going to study law. I decided last year."], answer: [0, 1, 3],
          hint: { en: "Look for maybe, probably and not sure.", ru: "Ищите maybe, probably и not sure.", uz: "maybe, probably va not sure ni qidiring." },
          why: {
            en: "not sure yet, maybe and probably show the speaker hasn't decided. “I'm meeting Aziz at six” is an arrangement, and “I decided last year” is a firm plan.",
            ru: "not sure yet, maybe и probably показывают, что говорящий ещё не решил. «I'm meeting Aziz at six» — договорённость, а «I decided last year» — твёрдый план.",
            uz: "not sure yet, maybe va probably gapiruvchi hali qaror qilmaganini ko‘rsatadi. “I'm meeting Aziz at six” — kelishuv, “I decided last year” esa qat’iy reja.",
          },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat these useful phrases. Copy the friendly, rising voice in the questions.",
          ru: "Послушайте и повторите полезные фразы. Копируйте дружелюбную восходящую интонацию в вопросах.",
          uz: "Foydali iboralarni tinglang va takrorlang. Savollardagi samimiy, ko‘tariluvchi ohangni takrorlang.",
        },
        lines: [
          { voice: "f", text: "Have you got any plans for the summer?", tr: { ru: "У тебя есть планы на лето?", uz: "Yozga biror rejang bormi?" } },
          { voice: "m", text: "I'm going to work in my uncle's shop.", tr: { ru: "Я буду работать в магазине у дяди.", uz: "Amakimning do‘konida ishlamoqchiman." } },
          { voice: "f2", text: "I'd like to study abroad one day.", tr: { ru: "Когда-нибудь я хотела бы учиться за границей.", uz: "Bir kun kelib chet elda o‘qishni xohlardim." } },
          { voice: "m2", text: "I'm not sure yet. Maybe I'll stay at home.", tr: { ru: "Пока не знаю. Может быть, останусь дома.", uz: "Hali bilmayman. Balki uyda qolarman." } },
          { voice: "f", text: "That sounds great! What about you?", tr: { ru: "Звучит здорово! А ты?", uz: "Zo‘r-ku! Sen-chi?" } },
        ],
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: Madina asks about your plans. Read Aziz's part aloud. Then do it again and give YOUR real answers — add a detail and ask back each time.",
          ru: "Ролевая игра: Мадина спрашивает о ваших планах. Прочитайте вслух реплики Азиза. Затем повторите, отвечая о СВОИХ настоящих планах: каждый раз добавляйте деталь и задавайте встречный вопрос.",
          uz: "Rolli o‘yin: Madina rejalaringiz haqida so‘rayapti. Azizning gaplarini ovoz chiqarib o‘qing. Keyin O‘ZINGIZNING haqiqiy javoblaringiz bilan takrorlang: har safar tafsilot qo‘shing va qarshi savol bering.",
        },
        lines: [
          { who: "Madina", voice: "f", text: "What are you doing this weekend?", tr: { ru: "Что ты делаешь в эти выходные?", uz: "Shu dam olish kunlari nima qilasan?" } },
          { who: "Aziz", voice: "m", text: "On Saturday I'm playing football with my friends. On Sunday I'm going to rest. How about you?", tr: { ru: "В субботу играю в футбол с друзьями. В воскресенье собираюсь отдыхать. А ты?", uz: "Shanba kuni do‘stlarim bilan futbol o‘ynayman. Yakshanba kuni dam olmoqchiman. Sen-chi?" } },
          { who: "Madina", voice: "f", text: "I'm visiting my relatives in Samarkand. And what about the summer?", tr: { ru: "Я еду к родственникам в Самарканд. А что насчёт лета?", uz: "Samarqandga qarindoshlarimiznikiga boraman. Yoz-chi?" } },
          { who: "Aziz", voice: "m", text: "I'm planning to do a computer course. And I'd like to go to the mountains with my family.", tr: { ru: "Я планирую пойти на компьютерные курсы. А ещё хотел бы поехать в горы с семьёй.", uz: "Kompyuter kursiga borishni rejalashtiryapman. Yana oilam bilan tog‘ga borishni xohlardim." } },
          { who: "Madina", voice: "f", text: "That sounds great! What are you going to study after school?", tr: { ru: "Звучит здорово! А что ты будешь изучать после школы?", uz: "Zo‘r-ku! Maktabdan keyin nima o‘qimoqchisan?" } },
          { who: "Aziz", voice: "m", text: "I'm not sure yet. I'd like to be an engineer. Maybe I'll study in Tashkent.", tr: { ru: "Пока не знаю. Я хотел бы стать инженером. Может быть, буду учиться в Ташкенте.", uz: "Hali bilmayman. Muhandis bo‘lishni xohlardim. Balki Toshkentda o‘qirman." } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Write an email to an English-speaking friend about your plans: next weekend, the summer and your future studies (60–90 words). Ask your friend two questions at the end.",
          ru: "Напишите письмо англоязычному другу о своих планах: на выходные, на лето и об учёбе в будущем (60–90 слов). В конце задайте другу два вопроса.",
          uz: "Ingliz tilida so‘zlashadigan do‘stingizga rejalaringiz haqida xat yozing: kelasi dam olish kunlari, yoz va kelajakdagi o‘qishingiz (60–90 so‘z). Oxirida do‘stingizga ikkita savol bering.",
        },
        tips: [
          { en: "Use different forms: I'm …ing, I'm going to…, I'd like to…, maybe I'll…", ru: "Используйте разные формы: I'm …ing, I'm going to…, I'd like to…, maybe I'll…", uz: "Turli shakllardan foydalaning: I'm …ing, I'm going to…, I'd like to…, maybe I'll…" },
          { en: "Add a detail to every plan: who, where, why.", ru: "К каждому плану добавьте деталь: с кем, где, зачем.", uz: "Har bir rejaga tafsilot qo‘shing: kim bilan, qayerda, nima uchun." },
          { en: "End with questions: What about you? What are you going to do…?", ru: "Закончите вопросами: What about you? What are you going to do…?", uz: "Savollar bilan yakunlang: What about you? What are you going to do…?" },
        ],
        model: "Hi Sara! Thanks for your email. This weekend I'm visiting my grandparents in the countryside. My grandfather is going to show me his new garden. In the summer I'm going to work in my uncle's shop in Tashkent, because I want to save money. In August I'm doing an English course. After school I'd like to study engineering. I'm not sure where yet, but maybe I'll apply to a university abroad. What are your plans for the summer? Are you going to visit Uzbekistan? Love, Dilnoza",
        modelTr: {
          ru: "Привет, Сара! Спасибо за письмо. В эти выходные я еду к бабушке с дедушкой в деревню. Дедушка собирается показать мне свой новый сад. Летом я буду работать в магазине у дяди в Ташкенте, потому что хочу накопить денег. В августе я хожу на курсы английского. После школы я хотела бы изучать инженерное дело. Пока не знаю где, но, может быть, подам документы в университет за границей. Какие у тебя планы на лето? Ты собираешься приехать в Узбекистан? Обнимаю, Дильноза",
          uz: "Salom, Sara! Xating uchun rahmat. Shu dam olish kunlari qishloqqa, buvim va bobomnikiga boraman. Bobom menga yangi bog‘ini ko‘rsatmoqchi. Yozda Toshkentda amakimning do‘konida ishlamoqchiman, chunki pul yig‘moqchiman. Avgustda ingliz tili kursiga boraman. Maktabdan keyin muhandislikni o‘qishni xohlardim. Qayerda ekanini hali bilmayman, lekin balki chet eldagi universitetga hujjat topshirarman. Yozga qanday rejalaring bor? O‘zbekistonga kelmoqchimisan? Mehr bilan, Dilnoza",
        },
      },
    ],
    quiz: [
      {
        id: "a2-plans-speak-q1", kind: "mc", instr: CHOOSE,
        prompt: "A: Have you got any plans for the summer? B: ___",
        options: ["Yes, I'm going to work at a summer camp.", "Yes, I worked at a summer camp.", "Yes, I work at a summer camp every day."], answer: 0,
        hint: { en: "The question is about the future.", ru: "Вопрос о будущем.", uz: "Savol kelajak haqida." },
        why: { en: "A plan for the future: I'm going to work at a summer camp.", ru: "План на будущее: I'm going to work at a summer camp.", uz: "Kelajak uchun reja: I'm going to work at a summer camp." },
      },
      {
        id: "a2-plans-speak-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "I'm not sure ___. Maybe I'll stay at home.",
        answer: ["yet"],
        tr: { ru: "Я пока не знаю. Может быть, останусь дома.", uz: "Hali bilmayman. Balki uyda qolarman." },
        hint: { en: "not sure … = I haven't decided at this moment.", ru: "not sure … = пока не решил.", uz: "not sure … = hozircha qaror qilmadim." },
        why: { en: "I'm not sure yet. — yet = until now.", ru: "I'm not sure yet. — yet = пока, до сих пор.", uz: "I'm not sure yet. — yet = hozircha, hali." },
      },
      {
        id: "a2-plans-speak-q3", kind: "mc",
        instr: { en: "Choose the best reaction.", ru: "Выберите лучшую реакцию.", uz: "Eng mos munosabatni tanlang." },
        prompt: "A: I'm going to study in London next year! B: ___",
        options: ["That sounds great! Good luck!", "Never mind.", "No, thank you."], answer: 0,
        hint: { en: "React to good news.", ru: "Отреагируйте на хорошую новость.", uz: "Yaxshi xabarga munosabat bildiring." },
        why: { en: "That sounds great! Good luck! — a friendly reaction to someone's plan.", ru: "That sounds great! Good luck! — дружелюбная реакция на чей-то план.", uz: "That sounds great! Good luck! — birovning rejasiga samimiy munosabat." },
      },
      {
        id: "a2-plans-speak-q4", kind: "order", instr: ORDER_Q,
        words: ["What", "would", "you", "like", "to", "study?"],
        tr: { ru: "Что бы ты хотел изучать?", uz: "Nimani o‘qishni xohlarding?" },
        hint: { en: "What + would + you + like to + verb?", ru: "What + would + you + like to + глагол?", uz: "What + would + you + like to + fe’l?" },
        why: { en: "What would you like to study? — would before the subject, like to + verb.", ru: "What would you like to study? — would перед подлежащим, like to + глагол.", uz: "What would you like to study? — would egadan oldin, like to + fe’l." },
      },
      {
        id: "a2-plans-speak-q5", kind: "listen", instr: LISTEN,
        say: "I'd like to be an engineer, but I'm not sure yet.",
        prompt: "Is the speaker's plan fixed?",
        options: ["Yes, it's arranged.", "No, it's only a wish."], answer: 1,
        hint: { en: "Listen for “I'd like” and “not sure”.", ru: "Слушайте «I'd like» и «not sure».", uz: "“I'd like” va “not sure” ga quloq soling." },
        why: { en: "I'd like to… = a wish; I'm not sure yet = not decided.", ru: "I'd like to… — желание; I'm not sure yet — ещё не решено.", uz: "I'd like to… — istak; I'm not sure yet — hali hal qilinmagan." },
      },
    ],
  },
];
