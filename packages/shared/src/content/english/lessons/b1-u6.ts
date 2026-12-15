/* English Academy · unit b1-u6 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "b1-passive1", level: "b1", unit: "b1-u6", title: "Passive: present and past",
    mins: 20, skills: ["grammar", "vocabulary", "listening"],
    goal: {
      en: "You will be able to form the present and past simple passive (is made, was built), make negatives and questions, and decide when the passive is better than the active and when to add by + agent.",
      ru: "Вы научитесь образовывать страдательный залог в Present Simple и Past Simple (is made, was built), строить отрицания и вопросы, а также решать, когда пассив лучше актива и когда нужно добавлять by + исполнитель.",
      uz: "Siz Present Simple va Past Simple da majhul nisbatni (is made, was built) yasashni, inkor va so‘roq gaplar tuzishni hamda qachon majhul nisbat aniq nisbatdan yaxshiroq ekanini va qachon by + bajaruvchi qo‘shish kerakligini o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "be + past participle", ru: "be + третья форма глагола", uz: "be + fe’lning uchinchi shakli" },
        body: {
          en: "In an active sentence the subject does the action: Farmers grow cotton. In a passive sentence the subject is the thing that the action happens to: Cotton is grown. The passive is always be + past participle (V3). The tense is shown by be: is / are for the present simple, was / were for the past simple. The main verb is always V3: grown, built, made, written, spoken.",
          ru: "В действительном залоге (active) подлежащее само выполняет действие: Farmers grow cotton. В страдательном залоге (passive) подлежащее — это предмет, с которым что-то делают: Cotton is grown (Хлопок выращивают). Пассив всегда строится так: be + причастие прошедшего времени (третья форма, V3). Время показывает глагол be: is / are — Present Simple, was / were — Past Simple. Смысловой глагол всегда в форме V3: grown, built, made, written, spoken.",
          uz: "Aniq nisbatda (active) ega harakatni o‘zi bajaradi: Farmers grow cotton. Majhul nisbatda (passive) esa ega — harakat ustida bajariladigan narsa: Cotton is grown (Paxta yetishtiriladi). Majhul nisbat doim be + fe’lning uchinchi shakli (V3) orqali yasaladi. Zamonni be ko‘rsatadi: is / are — Present Simple, was / were — Past Simple. Asosiy fe’l doim V3 shaklida bo‘ladi: grown, built, made, written, spoken.",
        },
        rules: [
          {
            en: "Present: am / is / are + V3: Cotton is grown here. These cars are made in Asaka.",
            ru: "Настоящее: am / is / are + V3: Cotton is grown here. These cars are made in Asaka.",
            uz: "Hozirgi zamon: am / is / are + V3: Cotton is grown here. These cars are made in Asaka.",
          },
          {
            en: "Past: was / were + V3: The minaret was built in 1127. The letters were sent yesterday.",
            ru: "Прошедшее: was / were + V3: The minaret was built in 1127. The letters were sent yesterday.",
            uz: "O‘tgan zamon: was / were + V3: The minaret was built in 1127. The letters were sent yesterday.",
          },
          {
            en: "Negative: isn't / aren't / wasn't / weren't + V3: The windows weren't cleaned.",
            ru: "Отрицание: isn't / aren't / wasn't / weren't + V3: The windows weren't cleaned.",
            uz: "Inkor: isn't / aren't / wasn't / weren't + V3: The windows weren't cleaned.",
          },
          {
            en: "Question: (Wh-word) + be + subject + V3?: Where was this photo taken? Is breakfast included?",
            ru: "Вопрос: (вопросительное слово) + be + подлежащее + V3?: Where was this photo taken? Is breakfast included?",
            uz: "So‘roq: (so‘roq so‘zi) + be + ega + V3?: Where was this photo taken? Is breakfast included?",
          },
        ],
        pattern: "am / is / are + V3 · was / were + V3",
      },
      {
        t: "explain",
        head: { en: "When to use the passive, and by + agent", ru: "Когда нужен пассив и by + исполнитель", uz: "Majhul nisbat qachon ishlatiladi va by + bajaruvchi" },
        body: {
          en: "Use the passive when the action or the object is more important than the person who does it: when we don't know who did it (My bike was stolen), when it is obvious (He was arrested — by the police, of course), or when it is not important (Breakfast is served at eight). The passive is also common in formal English: news, science, instructions and guidebooks. Add by + agent only when it gives useful new information: Hamlet was written by Shakespeare. In everyday conversation the active is usually more natural, so don't use the passive everywhere.",
          ru: "Пассив используют, когда действие или предмет важнее того, кто действие выполняет: когда мы не знаем, кто это сделал (My bike was stolen — Мой велосипед украли), когда это очевидно (He was arrested — арестовала, конечно, полиция) или когда это неважно (Breakfast is served at eight — Завтрак подают в восемь). Пассив также типичен для официального стиля: новости, научные тексты, инструкции, путеводители. By + исполнитель добавляют только тогда, когда это полезная новая информация: Hamlet was written by Shakespeare. В обычном разговоре естественнее действительный залог, поэтому не ставьте пассив везде.",
          uz: "Majhul nisbat harakat yoki narsa uni bajargan odamdan muhimroq bo‘lganda ishlatiladi: kim qilganini bilmasak (My bike was stolen — Velosipedimni o‘g‘irlab ketishdi), bu aniq bo‘lsa (He was arrested — albatta, politsiya hibsga olgan) yoki bu muhim bo‘lmasa (Breakfast is served at eight — Nonushta soat sakkizda beriladi). Majhul nisbat rasmiy uslubda ham ko‘p uchraydi: yangiliklar, ilmiy matnlar, yo‘riqnomalar va yo‘lko‘rsatkichlar. By + bajaruvchi faqat foydali yangi ma’lumot bersa qo‘shiladi: Hamlet was written by Shakespeare. Kundalik suhbatda aniq nisbat tabiiyroq, shuning uchun majhul nisbatni hamma joyda ishlatmang.",
        },
        rules: [
          {
            en: "Agent unknown: My phone was stolen. · Agent obvious: The thief was caught. · Agent unimportant: The rooms are cleaned every day.",
            ru: "Исполнитель неизвестен: My phone was stolen. · Очевиден: The thief was caught. · Неважен: The rooms are cleaned every day.",
            uz: "Bajaruvchi noma’lum: My phone was stolen. · Aniq: The thief was caught. · Muhim emas: The rooms are cleaned every day.",
          },
          {
            en: "by + agent = useful new information: The Gherkin in London was designed by Norman Foster. NOT: My bag was stolen by someone.",
            ru: "by + исполнитель = полезная новая информация: The Gherkin in London was designed by Norman Foster. НЕ: My bag was stolen by someone.",
            uz: "by + bajaruvchi = foydali yangi ma’lumot: The Gherkin in London was designed by Norman Foster. XATO: My bag was stolen by someone.",
          },
          {
            en: "Only verbs with an object can be passive. happen, arrive, die, come, appear have no passive: The accident happened at night (NOT was happened).",
            ru: "Пассив возможен только у глаголов, у которых бывает дополнение. У happen, arrive, die, come, appear пассива нет: The accident happened at night (НЕ was happened).",
            uz: "Faqat to‘ldiruvchi oladigan fe’llardan majhul nisbat yasaladi. happen, arrive, die, come, appear fe’llarining majhul shakli yo‘q: The accident happened at night (was happened — XATO).",
          },
          {
            en: "be born is always passive: I was born in Namangan (NOT I born / I am born).",
            ru: "be born — всегда пассив: I was born in Namangan (НЕ I born / I am born).",
            uz: "be born doim majhul shaklda: I was born in Namangan (I born / I am born — XATO).",
          },
        ],
        pattern: "object → subject + be + V3 (+ by + agent)",
      },
      {
        t: "examples",
        items: [
          { en: "Cotton is grown in many regions of Uzbekistan.", tr: { ru: "Хлопок выращивают во многих регионах Узбекистана.", uz: "Paxta O‘zbekistonning ko‘plab viloyatlarida yetishtiriladi." }, hl: "is grown" },
          {
            en: "English is spoken all over the world.", tr: { ru: "На английском говорят во всём мире.", uz: "Ingliz tilida butun dunyoda gaplashiladi." }, hl: "is spoken",
            note: {
              en: "Who speaks it? Millions of people: the agent is not important.",
              ru: "Кто говорит? Миллионы людей: исполнитель неважен. По-русски часто «говорят», без подлежащего.",
              uz: "Kim gapiradi? Millionlab odamlar: bajaruvchi muhim emas. O‘zbek tilida ham -il qo‘shimchasi bilan aytiladi: gaplashiladi.",
            },
          },
          { en: "These cars are made in Asaka.", tr: { ru: "Эти машины производят в Асаке.", uz: "Bu mashinalar Asakada ishlab chiqariladi." }, hl: "are made" },
          { en: "Breakfast is served from seven to ten.", tr: { ru: "Завтрак подают с семи до десяти.", uz: "Nonushta soat yettidan o‘ngacha beriladi." }, hl: "is served" },
          { en: "The Kalyan Minaret in Bukhara was built in 1127.", tr: { ru: "Минарет Калян в Бухаре был построен в 1127 году.", uz: "Buxorodagi Minorai Kalon 1127-yilda qurilgan." }, hl: "was built" },
          {
            en: "My phone was stolen on the bus.", tr: { ru: "У меня в автобусе украли телефон.", uz: "Avtobusda telefonimni o‘g‘irlab ketishdi." }, hl: "was stolen",
            note: {
              en: "We don't know who stole it, so we use the passive and no agent.",
              ru: "Мы не знаем, кто украл, поэтому пассив без исполнителя.",
              uz: "Kim o‘g‘irlaganini bilmaymiz, shuning uchun bajaruvchisiz majhul nisbat.",
            },
          },
          {
            en: "The poem “Farhad and Shirin” was written by Alisher Navoi.", tr: { ru: "Поэма «Фархад и Ширин» была написана Алишером Навои.", uz: "«Farhod va Shirin» dostoni Alisher Navoiy tomonidan yozilgan." }, hl: "was written by",
            note: {
              en: "Here the agent is the important new information, so we add by.",
              ru: "Здесь исполнитель — важная новая информация, поэтому добавляем by (by = кем).",
              uz: "Bu yerda bajaruvchi — muhim yangi ma’lumot, shuning uchun by qo‘shiladi (by = tomonidan).",
            },
          },
          { en: "The letters weren't sent yesterday because the post office was closed.", tr: { ru: "Письма вчера не отправили, потому что почта была закрыта.", uz: "Pochta yopiq bo‘lgani uchun xatlar kecha jo‘natilmadi." }, hl: "weren't sent" },
          { en: "Where were these photos taken?", tr: { ru: "Где были сделаны эти фотографии?", uz: "Bu suratlar qayerda olingan?" }, hl: "were these photos taken" },
          { en: "Is this bread baked here every morning?", tr: { ru: "Этот хлеб пекут здесь каждое утро?", uz: "Bu non har kuni ertalab shu yerda yopiladimi?" }, hl: "Is this bread baked" },
          { en: "I was born in Namangan in 2009.", tr: { ru: "Я родился в Намангане в 2009 году.", uz: "Men 2009-yilda Namanganda tug‘ilganman." }, hl: "was born" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "grow", ipa: "/ɡrəʊ/", pos: "verb (grew, grown)",
            def: { en: "to plant and look after plants or crops", ru: "сажать растения и ухаживать за ними", uz: "o‘simlik yoki ekin ekib, parvarish qilmoq" },
            tr: { ru: "выращивать", uz: "yetishtirmoq" },
            ex: "Melons are grown in Khorezm.", exTr: { ru: "В Хорезме выращивают дыни.", uz: "Xorazmda qovun yetishtiriladi." },
          },
          {
            w: "produce", ipa: "/prəˈdjuːs/", pos: "verb",
            def: { en: "to make or grow things, often in large amounts, to sell", ru: "производить, обычно в больших количествах, для продажи", uz: "ko‘pincha sotish uchun ko‘p miqdorda ishlab chiqarmoq" },
            tr: { ru: "производить", uz: "ishlab chiqarmoq" },
            ex: "Thousands of cars are produced here every month.", exTr: { ru: "Здесь каждый месяц производят тысячи машин.", uz: "Bu yerda har oy minglab mashinalar ishlab chiqariladi." },
          },
          {
            w: "export", ipa: "/ɪkˈspɔːt/", pos: "verb",
            def: { en: "to send goods to another country to sell them", ru: "отправлять товары в другую страну на продажу", uz: "mahsulotni sotish uchun boshqa mamlakatga jo‘natmoq" },
            tr: { ru: "экспортировать", uz: "eksport qilmoq" },
            ex: "Dried fruit is exported to many countries.", exTr: { ru: "Сухофрукты экспортируют во многие страны.", uz: "Quritilgan mevalar ko‘plab mamlakatlarga eksport qilinadi." },
          },
          {
            w: "build", ipa: "/bɪld/", pos: "verb (built, built)",
            def: { en: "to make a building, a road or a bridge", ru: "строить здание, дорогу или мост", uz: "bino, yo‘l yoki ko‘prik qurmoq" },
            tr: { ru: "строить", uz: "qurmoq" },
            ex: "A new school was built in our district last year.", exTr: { ru: "В прошлом году в нашем районе построили новую школу.", uz: "O‘tgan yili tumanimizda yangi maktab qurildi." },
          },
          {
            w: "translate", ipa: "/trænsˈleɪt/", pos: "verb",
            def: { en: "to change words from one language into another", ru: "переводить слова с одного языка на другой", uz: "so‘zlarni bir tildan boshqasiga o‘girmoq" },
            tr: { ru: "переводить", uz: "tarjima qilmoq" },
            ex: "Her first novel was translated into twenty languages.", exTr: { ru: "Её первый роман перевели на двадцать языков.", uz: "Uning birinchi romani yigirmata tilga tarjima qilingan." },
          },
          {
            w: "steal", ipa: "/stiːl/", pos: "verb (stole, stolen)",
            def: { en: "to take something that is not yours without asking", ru: "взять чужое без спроса", uz: "o‘zganing narsasini so‘ramasdan olmoq" },
            tr: { ru: "красть", uz: "o‘g‘irlamoq" },
            ex: "His wallet was stolen at the bazaar.", exTr: { ru: "У него на базаре украли кошелёк.", uz: "Bozorda uning hamyonini o‘g‘irlab ketishdi." },
          },
          {
            w: "deliver", ipa: "/dɪˈlɪv.ər/", pos: "verb",
            def: { en: "to take letters, parcels or goods to a person or place", ru: "доставлять письма, посылки или товары", uz: "xat, posilka yoki mahsulotni yetkazib bermoq" },
            tr: { ru: "доставлять", uz: "yetkazib bermoq" },
            ex: "Our pizza was delivered in twenty minutes.", exTr: { ru: "Нашу пиццу доставили за двадцать минут.", uz: "Pitsamiz yigirma daqiqada yetkazib berildi." },
          },
          {
            w: "damage", ipa: "/ˈdæm.ɪdʒ/", pos: "verb",
            def: { en: "to break or harm something", ru: "повредить, испортить", uz: "biror narsaga shikast yetkazmoq, buzmoq" },
            tr: { ru: "повреждать", uz: "shikastlamoq" },
            ex: "Many roofs were damaged by the storm.", exTr: { ru: "Буря повредила много крыш.", uz: "Bo‘ron ko‘plab tomlarga zarar yetkazdi." },
          },
          {
            w: "repair", ipa: "/rɪˈpeər/", pos: "verb",
            def: { en: "to make something that is broken work again", ru: "чинить то, что сломалось", uz: "buzilgan narsani yana ishlaydigan qilmoq" },
            tr: { ru: "ремонтировать, чинить", uz: "ta’mirlamoq" },
            ex: "Our car was repaired last week.", exTr: { ru: "Нашу машину починили на прошлой неделе.", uz: "Mashinamiz o‘tgan hafta ta’mirlandi." },
          },
          {
            w: "design", ipa: "/dɪˈzaɪn/", pos: "verb",
            def: { en: "to plan how something will look and work", ru: "придумать, как что-то будет выглядеть и работать", uz: "biror narsaning ko‘rinishi va ishlashini rejalashtirmoq" },
            tr: { ru: "проектировать", uz: "loyihalashtirmoq" },
            ex: "The building was designed by a young architect.", exTr: { ru: "Здание спроектировал молодой архитектор.", uz: "Bino yosh me’mor tomonidan loyihalashtirilgan." },
          },
          {
            w: "be born", ipa: "/bi ˈbɔːn/", pos: "phrase",
            def: { en: "to start your life", ru: "появиться на свет", uz: "dunyoga kelmoq" },
            tr: { ru: "родиться", uz: "tug‘ilmoq" },
            ex: "My grandmother was born in a small village.", exTr: { ru: "Моя бабушка родилась в маленькой деревне.", uz: "Buvim kichik bir qishloqda tug‘ilgan." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "Welcome to the Registan, Tom! This is the Ulugh Beg Madrasah.", tr: { ru: "Добро пожаловать на Регистан, Том! Это медресе Улугбека.", uz: "Registonga xush kelibsan, Tom! Bu Ulug‘bek madrasasi." } },
          { who: "Tom", voice: "m", text: "It's amazing! When was it built?", tr: { ru: "Потрясающе! Когда его построили?", uz: "Ajoyib! U qachon qurilgan?" } },
          { who: "Madina", voice: "f", text: "It was built in the fifteenth century, when Ulugh Beg ruled Samarkand. The other two madrasahs were built about two hundred years later.", tr: { ru: "Его построили в пятнадцатом веке, когда Самаркандом правил Улугбек. Два других медресе построили примерно через двести лет.", uz: "U o‘n beshinchi asrda, Ulug‘bek Samarqandni boshqargan paytda qurilgan. Qolgan ikki madrasa taxminan ikki yuz yil keyin qurilgan." } },
          { who: "Tom", voice: "m", text: "And the blue tiles? Were they made by hand?", tr: { ru: "А синяя плитка? Её делали вручную?", uz: "Ko‘k koshinlar-chi? Ular qo‘lda yasalganmi?" } },
          { who: "Madina", voice: "f", text: "Yes, every tile was made and painted by hand. Some of them were repaired in the twentieth century.", tr: { ru: "Да, каждую плитку делали и расписывали вручную. Часть из них отреставрировали в двадцатом веке.", uz: "Ha, har bir koshin qo‘lda yasalib, bo‘yalgan. Ularning bir qismi yigirmanchi asrda ta’mirlangan." } },
          { who: "Tom", voice: "m", text: "Is the madrasah still used as a school?", tr: { ru: "Медресе до сих пор используют как школу?", uz: "Madrasa hali ham maktab sifatida ishlatiladimi?" } },
          { who: "Madina", voice: "f", text: "No, it isn't. Today it's visited by tourists, and souvenirs are sold in the old student rooms.", tr: { ru: "Нет. Сегодня его посещают туристы, а в бывших кельях студентов продают сувениры.", uz: "Yo‘q. Bugun uni sayyohlar ziyorat qiladi, talabalarning eski hujralarida esa esdalik sovg‘alari sotiladi." } },
          { who: "Tom", voice: "m", text: "Can I buy some Samarkand paper there? I heard it's still made by hand.", tr: { ru: "Можно там купить самаркандскую бумагу? Я слышал, её до сих пор делают вручную.", uz: "U yerdan Samarqand qog‘ozi sotib olsam bo‘ladimi? Eshitishimcha, u hali ham qo‘lda tayyorlanarkan." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "The Registan built many years ago.", right: "The Registan was built many years ago.",
            why: {
              en: "The passive needs be: was built. Without was, the sentence says the Registan built something itself.",
              ru: "В пассиве обязателен be: was built. В русском «построен» обходится без вспомогательного глагола, а в английском без was получается, что Регистан сам что-то построил.",
              uz: "Majhul nisbatda be shart: was built. O‘zbekchada «qurilgan» yordamchi fe’lsiz aytiladi, ingliz tilida esa was bo‘lmasa, Registon o‘zi nimanidir qurgan bo‘lib chiqadi.",
            },
          },
          {
            wrong: "English is speaking in many countries.", right: "English is spoken in many countries.",
            why: {
              en: "be + -ing is active (the language is speaking?!). The passive needs V3: is spoken.",
              ru: "be + -ing — это действительный залог (язык сам говорит?!). Для пассива нужна третья форма: is spoken.",
              uz: "be + -ing — aniq nisbat (til o‘zi gapiryaptimi?!). Majhul nisbat uchun V3 kerak: is spoken.",
            },
          },
          {
            wrong: "The accident was happened at night.", right: "The accident happened at night.",
            why: {
              en: "happen has no object, so it can't be passive. The same with arrive, die, appear, come.",
              ru: "У happen не бывает дополнения, поэтому пассива у него нет. То же с arrive, die, appear, come.",
              uz: "happen to‘ldiruvchi olmaydi, shuning uchun uning majhul shakli yo‘q. arrive, die, appear, come ham shunday.",
            },
          },
          {
            wrong: "I born in Tashkent.", right: "I was born in Tashkent.",
            why: {
              en: "be born is passive: was / were born for the past. Don't drop was.",
              ru: "be born — пассивная форма: was / were born в прошедшем времени. Was пропускать нельзя.",
              uz: "be born — majhul shakl: o‘tgan zamonda was / were born. Was ni tushirib qoldirmang.",
            },
          },
          {
            wrong: "The book was written from Alisher Navoi.", right: "The book was written by Alisher Navoi.",
            why: {
              en: "The agent is introduced with by, not from or of.",
              ru: "Исполнитель вводится предлогом by (кем?), а не from или of.",
              uz: "Bajaruvchi by predlogi bilan beriladi (tomonidan), from yoki of bilan emas.",
            },
          },
          {
            wrong: "This bridge was build in 1990.", right: "This bridge was built in 1990.",
            why: {
              en: "After be, use the past participle (V3): build – built – built.",
              ru: "После be нужна третья форма: build – built – built.",
              uz: "be dan keyin uchinchi shakl kerak: build – built – built.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-passive1-e1", kind: "mc",
          instr: { en: "Is the sentence active or passive?", ru: "Это действительный или страдательный залог?", uz: "Gap aniq nisbatdami yoki majhul nisbatda?" },
          prompt: "The parcel was delivered this morning.",
          options: ["active", "passive"], answer: 1,
          wrong: { 0: { en: "Look for be + V3: was delivered.", ru: "Ищите be + V3: was delivered.", uz: "be + V3 ni qidiring: was delivered." } },
          hint: { en: "Who delivered it? We don't know.", ru: "Кто доставил? Мы не знаем.", uz: "Kim yetkazdi? Bilmaymiz." },
          why: { en: "was + delivered (V3) = past simple passive. The parcel didn't deliver anything; something happened to it.", ru: "was + delivered (V3) — пассив в Past Simple. Посылка ничего не доставляла, с ней что-то сделали.", uz: "was + delivered (V3) — Past Simple dagi majhul nisbat. Posilka hech narsani yetkazmadi, uning ustida harakat bajarildi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive1-e2", kind: "mc", instr: CHOOSE,
          prompt: "Our car ___ last week.",
          options: ["was repaired", "repaired", "is repaired"], answer: 0,
          wrong: {
            1: { en: "The car didn't repair anything. It needs be + V3.", ru: "Машина сама ничего не чинила. Нужно be + V3.", uz: "Mashina o‘zi hech narsani ta’mirlamadi. be + V3 kerak." },
            2: { en: "last week → past, so was, not is.", ru: "last week → прошедшее время, значит was, а не is.", uz: "last week → o‘tgan zamon, demak is emas, was." },
          },
          hint: { en: "Past time + passive.", ru: "Прошедшее время + пассив.", uz: "O‘tgan zamon + majhul nisbat." },
          why: { en: "last week → past simple passive: was repaired.", ru: "last week → пассив в Past Simple: was repaired.", uz: "last week → Past Simple dagi majhul nisbat: was repaired." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive1-e3", kind: "match",
          instr: { en: "Match the verb with its past participle (V3).", ru: "Соедините глагол с его третьей формой (V3).", uz: "Fe’lni uning uchinchi shakli (V3) bilan moslang." },
          pairs: [
            { en: "build", m: { en: "built", ru: "built", uz: "built" } },
            { en: "steal", m: { en: "stolen", ru: "stolen", uz: "stolen" } },
            { en: "write", m: { en: "written", ru: "written", uz: "written" } },
            { en: "speak", m: { en: "spoken", ru: "spoken", uz: "spoken" } },
            { en: "grow", m: { en: "grown", ru: "grown", uz: "grown" } },
            { en: "take", m: { en: "taken", ru: "taken", uz: "taken" } },
          ],
          hint: { en: "These are irregular verbs: V1 – V2 – V3.", ru: "Это неправильные глаголы: V1 – V2 – V3.", uz: "Bular noto‘g‘ri fe’llar: V1 – V2 – V3." },
          why: { en: "build – built – built, steal – stole – stolen, write – wrote – written, speak – spoke – spoken, grow – grew – grown, take – took – taken.", ru: "build – built – built, steal – stole – stolen, write – wrote – written, speak – spoke – spoken, grow – grew – grown, take – took – taken.", uz: "build – built – built, steal – stole – stolen, write – wrote – written, speak – spoke – spoken, grow – grew – grown, take – took – taken." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive1-e4", kind: "fill",
          instr: { en: "Write the verb in the present simple passive.", ru: "Напишите глагол в пассиве Present Simple.", uz: "Fe’lni Present Simple majhul nisbatida yozing." },
          prompt: "English ___ (speak) in many countries.",
          answer: ["is spoken"],
          tr: { ru: "На английском говорят во многих странах.", uz: "Ingliz tilida ko‘plab mamlakatlarda gaplashiladi." },
          hint: { en: "English = it → is + V3.", ru: "English = it → is + V3.", uz: "English = it → is + V3." },
          why: { en: "A general fact, singular subject: is spoken.", ru: "Общий факт, подлежащее в единственном числе: is spoken.", uz: "Umumiy fakt, ega birlikda: is spoken." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive1-e5", kind: "fill",
          instr: { en: "Write the verb in the present simple passive.", ru: "Напишите глагол в пассиве Present Simple.", uz: "Fe’lni Present Simple majhul nisbatida yozing." },
          prompt: "Every year, millions of phones ___ (sell) online.",
          answer: ["are sold"],
          tr: { ru: "Каждый год в интернете продают миллионы телефонов.", uz: "Har yili internetda millionlab telefonlar sotiladi." },
          hint: { en: "phones = they → are + V3.", ru: "phones = they → are + V3.", uz: "phones = they → are + V3." },
          why: { en: "Plural subject, every year → present simple passive: are sold.", ru: "Подлежащее во множественном числе, every year → Present Simple пассив: are sold.", uz: "Ega ko‘plikda, every year → Present Simple majhul nisbat: are sold." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive1-e6", kind: "fill",
          instr: { en: "Write the verb in the past simple passive.", ru: "Напишите глагол в пассиве Past Simple.", uz: "Fe’lni Past Simple majhul nisbatida yozing." },
          prompt: "The Kalyan Minaret ___ (build) in 1127.",
          answer: ["was built"],
          tr: { ru: "Минарет Калян построили в 1127 году.", uz: "Minorai Kalon 1127-yilda qurilgan." },
          hint: { en: "One minaret, a past date.", ru: "Один минарет, дата в прошлом.", uz: "Bitta minora, o‘tgan sana." },
          why: { en: "Singular + past: was + built (build – built – built).", ru: "Единственное число + прошлое: was + built (build – built – built).", uz: "Birlik + o‘tgan zamon: was + built (build – built – built)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive1-e7", kind: "fill",
          instr: { en: "Write the negative past simple passive.", ru: "Напишите отрицательную форму пассива в Past Simple.", uz: "Past Simple majhul nisbatining inkor shaklini yozing." },
          prompt: "The letters ___ (not / send) yesterday because the post office was closed.",
          answer: ["weren't sent", "were not sent"],
          tr: { ru: "Письма вчера не отправили, потому что почта была закрыта.", uz: "Pochta yopiq bo‘lgani uchun xatlar kecha jo‘natilmadi." },
          hint: { en: "letters = plural → were. Negative: weren't + V3.", ru: "letters — множественное число → were. Отрицание: weren't + V3.", uz: "letters — ko‘plik → were. Inkor: weren't + V3." },
          why: { en: "Plural + past + negative: weren't sent (send – sent – sent).", ru: "Множественное число + прошлое + отрицание: weren't sent (send – sent – sent).", uz: "Ko‘plik + o‘tgan zamon + inkor: weren't sent (send – sent – sent)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive1-e8", kind: "fill",
          instr: { en: "Complete the question with one word.", ru: "Дополните вопрос одним словом.", uz: "Savolni bitta so‘z bilan to‘ldiring." },
          prompt: "___ the classrooms cleaned every evening?",
          answer: ["Are"],
          tr: { ru: "Классы убирают каждый вечер?", uz: "Sinfxonalar har kuni kechqurun tozalanadimi?" },
          hint: { en: "classrooms = plural, every evening = present.", ru: "classrooms — множественное число, every evening — настоящее время.", uz: "classrooms — ko‘plik, every evening — hozirgi zamon." },
          why: { en: "Present passive question: Are + subject + V3? → Are the classrooms cleaned…?", ru: "Вопрос в пассиве Present Simple: Are + подлежащее + V3? → Are the classrooms cleaned…?", uz: "Present Simple majhul so‘roq gap: Are + ega + V3? → Are the classrooms cleaned…?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive1-e9", kind: "order", instr: ORDER_Q,
          words: ["Where", "were", "these", "photos", "taken?"],
          tr: { ru: "Где были сделаны эти фотографии?", uz: "Bu suratlar qayerda olingan?" },
          hint: { en: "Wh-word + were + subject + V3?", ru: "Вопросительное слово + were + подлежащее + V3?", uz: "So‘roq so‘zi + were + ega + V3?" },
          why: { en: "In a passive question, be goes before the subject: Where were these photos taken?", ru: "В пассивном вопросе be стоит перед подлежащим: Where were these photos taken?", uz: "Majhul so‘roq gapda be egadan oldin keladi: Where were these photos taken?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive1-e10", kind: "order", instr: ORDER_Q,
          words: ["What", "is", "this", "machine", "used", "for?"],
          tr: { ru: "Для чего используется эта машина?", uz: "Bu mashina nima uchun ishlatiladi?" },
          hint: { en: "The preposition for goes at the end.", ru: "Предлог for стоит в конце.", uz: "for predlogi oxirida turadi." },
          why: { en: "What is … used for? is a very common passive question about purpose.", ru: "What is … used for? — очень частый пассивный вопрос о назначении предмета.", uz: "What is … used for? — narsaning vazifasi haqidagi juda keng tarqalgan majhul so‘roq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive1-e11", kind: "fix", instr: FIX,
          sentence: "This bridge was build in 1990 by a Russian company.", at: 3, answer: ["built"],
          hint: { en: "Check the form after was.", ru: "Проверьте форму после was.", uz: "was dan keyingi shaklni tekshiring." },
          why: { en: "After be, the passive needs V3: was built.", ru: "После be в пассиве нужна третья форма: was built.", uz: "Majhul nisbatda be dan keyin V3 kerak: was built." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive1-e12", kind: "fix", instr: FIX,
          sentence: "English is speaking in more than fifty countries.", at: 2, answer: ["spoken"],
          hint: { en: "The language doesn't speak. Passive = be + V3.", ru: "Язык сам не говорит. Пассив = be + V3.", uz: "Til o‘zi gapirmaydi. Majhul nisbat = be + V3." },
          why: { en: "is speaking is active. Correct: English is spoken…", ru: "is speaking — действительный залог. Правильно: English is spoken…", uz: "is speaking — aniq nisbat. To‘g‘risi: English is spoken…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive1-e13", kind: "fix", instr: FIX,
          sentence: "The poem was written from Alisher Navoi in the fifteenth century.", at: 4, answer: ["by"],
          hint: { en: "Which preposition introduces the agent?", ru: "Какой предлог вводит исполнителя действия?", uz: "Bajaruvchini qaysi predlog bilan beramiz?" },
          why: { en: "Passive + agent: was written by Alisher Navoi.", ru: "Пассив + исполнитель: was written by Alisher Navoi.", uz: "Majhul nisbat + bajaruvchi: was written by Alisher Navoi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive1-e14", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "I was born in Samarkand.",
            "I born in Samarkand.",
            "The accident happened at night.",
            "The accident was happened at night.",
            "Plov is cooked in a big pot called a kazan.",
          ],
          answer: [0, 2, 4],
          hint: { en: "be born needs be. happen has no passive.", ru: "В be born нужен be. У happen нет пассива.", uz: "be born da be kerak. happen ning majhul shakli yo‘q." },
          why: {
            en: "1, 3 and 5 are correct. 2 needs was born. 4: happen can't be passive.",
            ru: "Верны 1, 3 и 5. Во 2 нужно was born. В 4: у happen не бывает пассива.",
            uz: "1, 3 va 5 to‘g‘ri. 2 da was born kerak. 4: happen majhul shaklda ishlatilmaydi.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive1-e15", kind: "mc",
          instr: { en: "Choose the best, most natural ending.", ru: "Выберите самое естественное окончание.", uz: "Eng tabiiy davomni tanlang." },
          prompt: "My bike was stolen ___",
          options: ["yesterday.", "by someone yesterday.", "by a thief yesterday."], answer: 0,
          wrong: {
            1: { en: "by someone adds no information. Just leave it out.", ru: "by someone не добавляет информации. Просто уберите это.", uz: "by someone hech qanday ma’lumot qo‘shmaydi. Uni olib tashlang." },
            2: { en: "Of course a thief stole it! The agent is obvious.", ru: "Конечно, украл вор! Исполнитель очевиден.", uz: "Albatta, o‘g‘ri o‘g‘irlagan! Bajaruvchi aniq." },
          },
          hint: { en: "Add by + agent only when it is useful new information.", ru: "Добавляйте by + исполнитель, только если это полезная новая информация.", uz: "by + bajaruvchini faqat foydali yangi ma’lumot bo‘lsa qo‘shing." },
          why: { en: "The agent is unknown or obvious, so we don't mention it: My bike was stolen yesterday.", ru: "Исполнитель неизвестен или очевиден, поэтому его не называем: My bike was stolen yesterday.", uz: "Bajaruvchi noma’lum yoki aniq, shuning uchun uni aytmaymiz: My bike was stolen yesterday." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive1-e16", kind: "listen", instr: LISTEN,
          say: "Our city museum was opened in 1996, and today it is visited by thousands of tourists every year.",
          prompt: "What is true about the museum?",
          options: ["Many tourists visit it.", "It was opened last year.", "It is closed to tourists."], answer: 0,
          hint: { en: "Listen to the second part: it is visited by…", ru: "Слушайте вторую часть: it is visited by…", uz: "Ikkinchi qismga quloq soling: it is visited by…" },
          why: { en: "It is visited by thousands of tourists = many tourists visit it. It was opened in 1996, not last year.", ru: "It is visited by thousands of tourists = его посещают тысячи туристов. Открыт в 1996, а не в прошлом году.", uz: "It is visited by thousands of tourists = uni minglab sayyohlar ziyorat qiladi. U o‘tgan yili emas, 1996-yilda ochilgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive1-e17", kind: "listen", instr: LISTEN,
          say: "Breakfast is served in the restaurant from seven to ten, and the rooms are cleaned after eleven.",
          prompt: "When are the rooms cleaned?",
          options: ["after eleven", "from seven to ten", "before breakfast"], answer: 0,
          wrong: { 1: { en: "That is the time for breakfast.", ru: "Это время завтрака.", uz: "Bu nonushta vaqti." } },
          hint: { en: "Listen for the rooms are cleaned…", ru: "Слушайте the rooms are cleaned…", uz: "the rooms are cleaned… ga quloq soling." },
          why: { en: "The rooms are cleaned after eleven. Breakfast is served from seven to ten.", ru: "Номера убирают после одиннадцати. Завтрак подают с семи до десяти.", uz: "Xonalar soat o‘n birdan keyin tozalanadi. Nonushta yettidan o‘ngacha beriladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive1-e18", kind: "dict", instr: DICT,
          say: "These cars are made in Asaka.",
          answer: ["These cars are made in Asaka."],
          hint: { en: "Six words. Plural subject → are + V3.", ru: "Шесть слов. Подлежащее во множественном числе → are + V3.", uz: "Olti so‘z. Ega ko‘plikda → are + V3." },
          why: { en: "Present simple passive: are made (make – made – made).", ru: "Пассив в Present Simple: are made (make – made – made).", uz: "Present Simple majhul nisbat: are made (make – made – made)." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. In fast speech, was and were are weak: /wəz/, /wə/. Stress the past participle: was BUILT, are MADE.",
          ru: "Послушайте и повторите. В быстрой речи was и were звучат слабо: /wəz/, /wə/. Ударение падает на причастие: was BUILT, are MADE.",
          uz: "Tinglang va takrorlang. Tez nutqda was va were kuchsiz talaffuz qilinadi: /wəz/, /wə/. Urg‘u uchinchi shaklga tushadi: was BUILT, are MADE.",
        },
        lines: [
          { voice: "f", text: "Cotton is grown in many regions of Uzbekistan.", tr: { ru: "Хлопок выращивают во многих регионах Узбекистана.", uz: "Paxta O‘zbekistonning ko‘plab viloyatlarida yetishtiriladi." } },
          { voice: "m", text: "The Kalyan Minaret was built in 1127.", tr: { ru: "Минарет Калян построили в 1127 году.", uz: "Minorai Kalon 1127-yilda qurilgan." } },
          { voice: "f2", text: "My phone was stolen on the bus.", tr: { ru: "У меня в автобусе украли телефон.", uz: "Avtobusda telefonimni o‘g‘irlab ketishdi." } },
          { voice: "m2", text: "Where were these photos taken?", tr: { ru: "Где были сделаны эти фотографии?", uz: "Bu suratlar qayerda olingan?" } },
          { voice: "f", text: "I was born in Namangan, but I was brought up in Tashkent.", tr: { ru: "Я родилась в Намангане, но выросла в Ташкенте.", uz: "Men Namanganda tug‘ilganman, lekin Toshkentda tarbiyalanganman." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write a short text for a guidebook about your town or region (100–130 words). What is grown or made there? What is it famous for? Describe one famous building: when was it built, and what is it used for today?",
          ru: "Напишите короткий текст для путеводителя о вашем городе или регионе (100–130 слов). Что там выращивают или производят? Чем он известен? Опишите одно известное здание: когда его построили и для чего его используют сегодня?",
          uz: "Shahringiz yoki viloyatingiz haqida yo‘lko‘rsatkich uchun qisqa matn yozing (100–130 so‘z). U yerda nima yetishtiriladi yoki ishlab chiqariladi? U nimasi bilan mashhur? Bitta mashhur binoni tasvirlang: u qachon qurilgan va bugun nima uchun ishlatiladi?",
        },
        tips: [
          { en: "Use the present passive for facts today (is grown, are made) and the past passive for history (was built).", ru: "Используйте пассив в настоящем времени для фактов сегодня (is grown, are made) и в прошедшем — для истории (was built).", uz: "Bugungi faktlar uchun hozirgi zamon majhul nisbatini (is grown, are made), tarix uchun o‘tgan zamonnikini (was built) ishlating." },
          { en: "Add by + agent only when the person is important: was built by Amir Timur.", ru: "Добавляйте by + исполнитель, только когда человек важен: was built by Amir Timur.", uz: "by + bajaruvchini faqat shaxs muhim bo‘lganda qo‘shing: was built by Amir Timur." },
          { en: "Mix active and passive sentences so the text doesn't sound like a list.", ru: "Чередуйте активные и пассивные предложения, чтобы текст не звучал как список.", uz: "Matn ro‘yxatga o‘xshab qolmasligi uchun aniq va majhul nisbatdagi gaplarni aralashtiring." },
        ],
        model: "Welcome to Bukhara, one of the oldest cities in Central Asia. Today the city is visited by thousands of tourists every year. Cotton and fruit are grown in the region, and beautiful carpets, knives and gold embroidery are made by local craftspeople. The most famous building in the old town is the Kalyan Minaret. It was built in 1127, and it is about forty-five metres high. In the past, it was used to call people to prayer, and travellers in the desert could see it from far away. Next to it, there is a large mosque, which was rebuilt in the sixteenth century. In the evening, the minaret is lit up, and the square is filled with people taking photos.",
        modelTr: {
          ru: "Добро пожаловать в Бухару, один из древнейших городов Центральной Азии. Сегодня город каждый год посещают тысячи туристов. В регионе выращивают хлопок и фрукты, а местные мастера делают красивые ковры, ножи и золотую вышивку. Самое известное здание старого города — минарет Калян. Его построили в 1127 году, высота — около сорока пяти метров. В прошлом с него созывали людей на молитву, а путешественники в пустыне видели его издалека. Рядом стоит большая мечеть, которую перестроили в шестнадцатом веке. Вечером минарет подсвечивают, и площадь наполняется людьми, которые фотографируют.",
          uz: "Markaziy Osiyoning eng qadimiy shaharlaridan biri — Buxoroga xush kelibsiz. Bugun shaharni har yili minglab sayyohlar ziyorat qiladi. Viloyatda paxta va mevalar yetishtiriladi, mahalliy hunarmandlar esa chiroyli gilamlar, pichoqlar va zardo‘zi buyumlar yasaydi. Eski shahardagi eng mashhur bino — Minorai Kalon. U 1127-yilda qurilgan va balandligi qirq besh metrga yaqin. O‘tmishda undan odamlar namozga chaqirilgan, sahrodagi yo‘lovchilar esa uni uzoqdan ko‘rishgan. Uning yonida o‘n oltinchi asrda qayta qurilgan katta masjid bor. Kechqurun minora yoritiladi va maydon suratga tushayotgan odamlarga to‘ladi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-passive1-q1", kind: "mc", instr: CHOOSE,
        prompt: "Rice ___ in many parts of Asia.",
        options: ["is grown", "is growing", "grown"], answer: 0,
        hint: { en: "A general fact + passive.", ru: "Общий факт + пассив.", uz: "Umumiy fakt + majhul nisbat." },
        why: { en: "Present simple passive: is + grown.", ru: "Пассив в Present Simple: is + grown.", uz: "Present Simple majhul nisbat: is + grown." },
      },
      {
        id: "b1-passive1-q2", kind: "fill", instr: FILL_VERB,
        prompt: "The first metro line in Tashkent ___ (open) in 1977.",
        answer: ["was opened"],
        tr: { ru: "Первую линию метро в Ташкенте открыли в 1977 году.", uz: "Toshkentdagi birinchi metro liniyasi 1977-yilda ochilgan." },
        hint: { en: "A past date, one line → was + V3.", ru: "Дата в прошлом, одна линия → was + V3.", uz: "O‘tgan sana, bitta liniya → was + V3." },
        why: { en: "Past simple passive: was opened.", ru: "Пассив в Past Simple: was opened.", uz: "Past Simple majhul nisbat: was opened." },
      },
      {
        id: "b1-passive1-q3", kind: "fix", instr: FIX,
        sentence: "These carpets are make by hand in Khiva.", at: 3, answer: ["made"],
        hint: { en: "are + which form of the verb?", ru: "are + какая форма глагола?", uz: "are + fe’lning qaysi shakli?" },
        why: { en: "The passive needs V3 after be: are made (make – made – made).", ru: "В пассиве после be нужна третья форма: are made (make – made – made).", uz: "Majhul nisbatda be dan keyin V3 kerak: are made (make – made – made)." },
      },
      {
        id: "b1-passive1-q4", kind: "order", instr: ORDER_Q,
        words: ["When", "was", "the", "Kalyan", "Minaret", "built?"],
        tr: { ru: "Когда был построен минарет Калян?", uz: "Minorai Kalon qachon qurilgan?" },
        hint: { en: "When + was + subject + V3?", ru: "When + was + подлежащее + V3?", uz: "When + was + ega + V3?" },
        why: { en: "Past passive question: When was the Kalyan Minaret built?", ru: "Вопрос в пассиве Past Simple: When was the Kalyan Minaret built?", uz: "Past Simple majhul so‘roq gap: When was the Kalyan Minaret built?" },
      },
      {
        id: "b1-passive1-q5", kind: "mc",
        instr: { en: "In which sentence is by + agent really useful?", ru: "В каком предложении by + исполнитель действительно нужен?", uz: "Qaysi gapda by + bajaruvchi haqiqatan ham kerak?" },
        prompt: "Choose one.",
        options: ["Hamlet was written by Shakespeare.", "The thief was caught by the police.", "My wallet was stolen by somebody."], answer: 0,
        hint: { en: "Which agent is new, important information?", ru: "Какой исполнитель — новая важная информация?", uz: "Qaysi bajaruvchi yangi, muhim ma’lumot?" },
        why: { en: "Shakespeare is the important information. by the police is obvious, and by somebody tells us nothing.", ru: "Шекспир — важная информация. by the police очевидно, а by somebody ничего не сообщает.", uz: "Shekspir — muhim ma’lumot. by the police aniq, by somebody esa hech narsa bildirmaydi." },
      },
    ],
  },
  {
    id: "b1-passive2", level: "b1", unit: "b1-u6", title: "Passive: perfect and modal",
    mins: 20, skills: ["grammar", "vocabulary", "listening"],
    goal: {
      en: "You will be able to use the passive with the present and past perfect (has been done, had been done), the future (will be done) and modal verbs (can / must / should be done), and recognise the continuous passive (is being done).",
      ru: "Вы научитесь употреблять пассив с Present Perfect и Past Perfect (has been done, had been done), с будущим временем (will be done) и модальными глаголами (can / must / should be done), а также узнавать длительный пассив (is being done).",
      uz: "Siz majhul nisbatni Present Perfect va Past Perfect (has been done, had been done), kelasi zamon (will be done) va modal fe’llar (can / must / should be done) bilan ishlatishni hamda davomli majhul nisbatni (is being done) tanishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Perfect and future passive", ru: "Пассив в перфекте и будущем времени", uz: "Perfekt va kelasi zamondagi majhul nisbat" },
        body: {
          en: "The passive is always be + V3, so to put it into any tense, you just put be into that tense. In the present perfect, be becomes been: has / have been + V3. This is very common in news and announcements, when the result is important now: The new bridge has been opened. In the past perfect it is had been + V3: something was done before another past moment. In the future it is will be + V3.",
          ru: "Пассив — это всегда be + V3, поэтому, чтобы поставить его в любое время, нужно просто поставить в это время глагол be. В Present Perfect be превращается в been: has / have been + V3. Это очень частая форма в новостях и объявлениях, когда важен результат сейчас: The new bridge has been opened (Новый мост открыт). В Past Perfect: had been + V3 — что-то было сделано раньше другого момента в прошлом. В будущем времени: will be + V3.",
          uz: "Majhul nisbat doim be + V3 bo‘ladi, shuning uchun uni istalgan zamonga qo‘yish uchun be ni o‘sha zamonga qo‘yish kifoya. Present Perfect da be — been ga aylanadi: has / have been + V3. Bu shakl yangiliklar va e’lonlarda, hozirgi natija muhim bo‘lganda juda ko‘p uchraydi: The new bridge has been opened (Yangi ko‘prik ochildi). Past Perfect da: had been + V3 — o‘tmishdagi boshqa paytdan oldin bajarilgan ish. Kelasi zamonda: will be + V3.",
        },
        rules: [
          {
            en: "Present perfect: has / have been + V3: Your order has been sent. All the tickets have been sold.",
            ru: "Present Perfect: has / have been + V3: Your order has been sent. All the tickets have been sold.",
            uz: "Present Perfect: has / have been + V3: Your order has been sent. All the tickets have been sold.",
          },
          {
            en: "Past perfect: had been + V3: When we arrived, the food had already been eaten.",
            ru: "Past Perfect: had been + V3: When we arrived, the food had already been eaten.",
            uz: "Past Perfect: had been + V3: When we arrived, the food had already been eaten.",
          },
          {
            en: "Future: will be + V3: The results will be announced on Friday. Negative: won't be + V3.",
            ru: "Будущее: will be + V3: The results will be announced on Friday. Отрицание: won't be + V3.",
            uz: "Kelasi zamon: will be + V3: The results will be announced on Friday. Inkor: won't be + V3.",
          },
          {
            en: "Questions: Has the room been cleaned yet? · When will the bridge be opened?",
            ru: "Вопросы: Has the room been cleaned yet? · When will the bridge be opened?",
            uz: "So‘roq: Has the room been cleaned yet? · When will the bridge be opened?",
          },
        ],
        pattern: "has / have / had been + V3 · will be + V3",
      },
      {
        t: "explain",
        head: { en: "Modal passive, and is being done", ru: "Пассив с модальными глаголами и is being done", uz: "Modal fe’lli majhul nisbat va is being done" },
        body: {
          en: "After a modal verb (can, could, must, should, may, might, have to) the passive is be + V3. The modal never changes and be stays in the base form: Phones must be switched off. Plastic can be recycled. Rules and instructions often use this form. There is also a continuous passive for actions in progress now: is / are being + V3: The road is being repaired (the workers are doing it right now). Don't forget be: NOT must done, will announced, must been done.",
          ru: "После модального глагола (can, could, must, should, may, might, have to) пассив строится как be + V3. Модальный глагол не меняется, а be стоит в начальной форме: Phones must be switched off (Телефоны должны быть выключены). Plastic can be recycled (Пластик можно переработать). Так часто пишут правила и инструкции. Есть ещё длительный пассив для действия, которое происходит прямо сейчас: is / are being + V3: The road is being repaired (Дорогу сейчас ремонтируют). Не забывайте be: НЕЛЬЗЯ must done, will announced, must been done.",
          uz: "Modal fe’ldan (can, could, must, should, may, might, have to) keyin majhul nisbat be + V3 bo‘ladi. Modal fe’l o‘zgarmaydi, be esa asosiy shaklda qoladi: Phones must be switched off (Telefonlar o‘chirilishi shart). Plastic can be recycled (Plastikni qayta ishlash mumkin). Qoidalar va yo‘riqnomalar ko‘pincha shunday yoziladi. Hozir davom etayotgan harakat uchun davomli majhul nisbat ham bor: is / are being + V3: The road is being repaired (Yo‘l hozir ta’mirlanyapti). be ni unutmang: must done, will announced, must been done — XATO.",
        },
        rules: [
          {
            en: "Modal + be + V3: can be recycled · must be switched off · should be kept · may be delayed.",
            ru: "Модальный глагол + be + V3: can be recycled · must be switched off · should be kept · may be delayed.",
            uz: "Modal fe’l + be + V3: can be recycled · must be switched off · should be kept · may be delayed.",
          },
          {
            en: "Negative: mustn't / can't / shouldn't be + V3: This medicine shouldn't be given to children.",
            ru: "Отрицание: mustn't / can't / shouldn't be + V3: This medicine shouldn't be given to children.",
            uz: "Inkor: mustn't / can't / shouldn't be + V3: This medicine shouldn't be given to children.",
          },
          {
            en: "Continuous: am / is / are being + V3 (now) · was / were being + V3 (in progress in the past): The house is being painted.",
            ru: "Длительный: am / is / are being + V3 (сейчас) · was / were being + V3 (в процессе в прошлом): The house is being painted.",
            uz: "Davomli: am / is / are being + V3 (hozir) · was / were being + V3 (o‘tmishda davom etgan): The house is being painted.",
          },
          {
            en: "been only comes after have / has / had. After a modal or will, use be: must be done (NOT must been done).",
            ru: "been стоит только после have / has / had. После модального глагола или will — be: must be done (НЕ must been done).",
            uz: "been faqat have / has / had dan keyin keladi. Modal fe’l yoki will dan keyin be ishlatiladi: must be done (must been done — XATO).",
          },
        ],
        pattern: "can / must / should / will + be + V3 · is being + V3",
      },
      {
        t: "examples",
        items: [
          { en: "The new metro station has been opened.", tr: { ru: "Новую станцию метро открыли.", uz: "Yangi metro bekati ochildi." }, hl: "has been opened" },
          {
            en: "All the tickets have already been sold.", tr: { ru: "Все билеты уже распроданы.", uz: "Barcha chiptalar allaqachon sotib bo‘lingan." }, hl: "have already been sold",
            note: {
              en: "already, just, yet go between have and been.",
              ru: "already, just, yet ставятся между have и been.",
              uz: "already, just, yet have bilan been orasida turadi.",
            },
          },
          { en: "Has the homework been checked yet?", tr: { ru: "Домашнее задание уже проверили?", uz: "Uy vazifasi tekshirildimi?" }, hl: "Has the homework been checked" },
          {
            en: "When we arrived, the food had already been eaten.", tr: { ru: "Когда мы пришли, еду уже съели.", uz: "Biz yetib kelganimizda, ovqat allaqachon yeb bo‘lingan edi." }, hl: "had already been eaten",
            note: {
              en: "First the food was eaten, then we arrived: past perfect passive.",
              ru: "Сначала еду съели, потом мы пришли: пассив в Past Perfect.",
              uz: "Avval ovqat yeyilgan, keyin biz keldik: Past Perfect majhul nisbat.",
            },
          },
          { en: "The exam results will be announced on Friday.", tr: { ru: "Результаты экзамена объявят в пятницу.", uz: "Imtihon natijalari juma kuni e’lon qilinadi." }, hl: "will be announced" },
          { en: "The match won't be shown on TV.", tr: { ru: "Матч не будут показывать по телевизору.", uz: "O‘yin televizorda ko‘rsatilmaydi." }, hl: "won't be shown" },
          { en: "Phones must be switched off during the exam.", tr: { ru: "Во время экзамена телефоны должны быть выключены.", uz: "Imtihon vaqtida telefonlar o‘chirilgan bo‘lishi shart." }, hl: "must be switched off" },
          { en: "This medicine should be kept in a cool, dark place.", tr: { ru: "Это лекарство следует хранить в прохладном тёмном месте.", uz: "Bu dori salqin va qorong‘i joyda saqlanishi kerak." }, hl: "should be kept" },
          { en: "Plastic bottles can be recycled.", tr: { ru: "Пластиковые бутылки можно переработать.", uz: "Plastik shishalarni qayta ishlash mumkin." }, hl: "can be recycled" },
          {
            en: "The road is being repaired, so take the metro.", tr: { ru: "Дорогу сейчас ремонтируют, так что поезжай на метро.", uz: "Yo‘l hozir ta’mirlanyapti, shuning uchun metroda bor." }, hl: "is being repaired",
            note: {
              en: "is being + V3 = the work is happening now and isn't finished.",
              ru: "is being + V3 — работа идёт сейчас и ещё не закончена.",
              uz: "is being + V3 — ish hozir bajarilyapti va hali tugamagan.",
            },
          },
          { en: "Your flight may be delayed because of the fog.", tr: { ru: "Ваш рейс могут задержать из-за тумана.", uz: "Tuman tufayli reysingiz kechiktirilishi mumkin." }, hl: "may be delayed" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "announce", ipa: "/əˈnaʊns/", pos: "verb",
            def: { en: "to tell people something officially", ru: "официально сообщить", uz: "rasman ma’lum qilmoq" },
            tr: { ru: "объявлять", uz: "e’lon qilmoq" },
            ex: "The winners will be announced tonight.", exTr: { ru: "Победителей объявят сегодня вечером.", uz: "G‘oliblar bugun kechqurun e’lon qilinadi." },
          },
          {
            w: "cancel", ipa: "/ˈkæn.səl/", pos: "verb",
            def: { en: "to decide that a planned event will not happen", ru: "решить, что запланированное событие не состоится", uz: "rejalashtirilgan tadbir bo‘lmasligiga qaror qilmoq" },
            tr: { ru: "отменять", uz: "bekor qilmoq" },
            ex: "The concert has been cancelled because of the rain.", exTr: { ru: "Концерт отменили из-за дождя.", uz: "Konsert yomg‘ir sababli bekor qilindi." },
          },
          {
            w: "postpone", ipa: "/pəʊstˈpəʊn/", pos: "verb",
            def: { en: "to move an event to a later time", ru: "перенести событие на более позднее время", uz: "tadbirni keyinroq vaqtga ko‘chirmoq" },
            tr: { ru: "откладывать, переносить", uz: "keyinga qoldirmoq" },
            ex: "The meeting was postponed until Monday.", exTr: { ru: "Встречу перенесли на понедельник.", uz: "Uchrashuv dushanbagacha keyinga qoldirildi." },
          },
          {
            w: "delay", ipa: "/dɪˈleɪ/", pos: "verb",
            def: { en: "to make something late", ru: "заставить что-то произойти позже, чем нужно", uz: "biror narsani kechiktirmoq" },
            tr: { ru: "задерживать", uz: "kechiktirmoq" },
            ex: "Our train was delayed by two hours.", exTr: { ru: "Наш поезд задержали на два часа.", uz: "Poyezdimiz ikki soatga kechikdi." },
          },
          {
            w: "recycle", ipa: "/ˌriːˈsaɪ.kəl/", pos: "verb",
            def: { en: "to treat used things so they can be used again", ru: "перерабатывать использованные вещи, чтобы их снова использовать", uz: "ishlatilgan narsalarni qayta foydalanish uchun ishlov bermoq" },
            tr: { ru: "перерабатывать", uz: "qayta ishlamoq" },
            ex: "Paper and glass can be recycled.", exTr: { ru: "Бумагу и стекло можно переработать.", uz: "Qog‘oz va shishani qayta ishlash mumkin." },
          },
          {
            w: "renovate", ipa: "/ˈren.ə.veɪt/", pos: "verb",
            def: { en: "to repair an old building and make it look new", ru: "отремонтировать старое здание, чтобы оно выглядело как новое", uz: "eski binoni ta’mirlab, yangidek qilmoq" },
            tr: { ru: "ремонтировать, обновлять", uz: "ta’mirlamoq, yangilamoq" },
            ex: "Our school is being renovated this summer.", exTr: { ru: "Этим летом нашу школу ремонтируют.", uz: "Bu yoz maktabimiz ta’mirlanyapti." },
          },
          {
            w: "install", ipa: "/ɪnˈstɔːl/", pos: "verb",
            def: { en: "to put a machine or a program in place so it can be used", ru: "установить технику или программу, чтобы ею можно было пользоваться", uz: "texnika yoki dasturni ishlatish uchun o‘rnatmoq" },
            tr: { ru: "устанавливать", uz: "o‘rnatmoq" },
            ex: "New air conditioners have been installed in every classroom.", exTr: { ru: "Во всех классах установили новые кондиционеры.", uz: "Har bir sinfxonaga yangi konditsionerlar o‘rnatildi." },
          },
          {
            w: "replace", ipa: "/rɪˈpleɪs/", pos: "verb",
            def: { en: "to put a new thing in the place of an old one", ru: "поставить новое на место старого", uz: "eski narsa o‘rniga yangisini qo‘ymoq" },
            tr: { ru: "заменять", uz: "almashtirmoq" },
            ex: "The old windows will be replaced next month.", exTr: { ru: "Старые окна заменят в следующем месяце.", uz: "Eski derazalar keyingi oy almashtiriladi." },
          },
          {
            w: "allow", ipa: "/əˈlaʊ/", pos: "verb",
            def: { en: "to say that someone can do something", ru: "разрешить кому-то что-то делать", uz: "kimgadir biror narsa qilishga ruxsat bermoq" },
            tr: { ru: "разрешать", uz: "ruxsat bermoq" },
            ex: "Dictionaries are not allowed in the exam.", exTr: { ru: "На экзамене словари запрещены.", uz: "Imtihonda lug‘atdan foydalanishga ruxsat berilmaydi." },
          },
          {
            w: "switch off", ipa: "/ˌswɪtʃ ˈɒf/", pos: "phrasal verb",
            def: { en: "to stop a machine or light working with a button", ru: "выключить прибор или свет кнопкой", uz: "qurilma yoki chiroqni tugma bilan o‘chirmoq" },
            tr: { ru: "выключать", uz: "o‘chirmoq" },
            ex: "All lights must be switched off at night.", exTr: { ru: "Ночью весь свет должен быть выключен.", uz: "Kechasi barcha chiroqlar o‘chirilishi shart." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "Timur, has the new computer room been finished yet?", tr: { ru: "Тимур, новый компьютерный класс уже готов?", uz: "Temur, yangi kompyuter xonasi tayyor bo‘ldimi?" } },
          { who: "Timur", voice: "m", text: "Not yet. The computers have been delivered, but they haven't been installed.", tr: { ru: "Ещё нет. Компьютеры привезли, но их ещё не установили.", uz: "Hali yo‘q. Kompyuterlar yetkazib berildi, lekin hali o‘rnatilmagan." } },
          { who: "Olga", voice: "f", text: "When will they be installed?", tr: { ru: "А когда их установят?", uz: "Ular qachon o‘rnatiladi?" } },
          { who: "Timur", voice: "m", text: "Next week, I hope. The room is being painted at the moment.", tr: { ru: "На следующей неделе, надеюсь. Сейчас класс красят.", uz: "Keyingi hafta, degan umiddaman. Hozir xona bo‘yalyapti." } },
          { who: "Olga", voice: "f", text: "And what about the old computers? They shouldn't be thrown away.", tr: { ru: "А что со старыми компьютерами? Их не стоит выбрасывать.", uz: "Eski kompyuterlar-chi? Ularni tashlab yubormaslik kerak." } },
          { who: "Timur", voice: "m", text: "Don't worry. Some of them can be repaired and given to the primary school. The rest will be recycled.", tr: { ru: "Не волнуйся. Часть из них можно починить и отдать в начальную школу. Остальные отправят на переработку.", uz: "Xavotir olma. Ularning bir qismini ta’mirlab, boshlang‘ich maktabga berish mumkin. Qolganlari qayta ishlashga yuboriladi." } },
          { who: "Olga", voice: "f", text: "Great. By the way, I heard the school trip had been cancelled. Is that true?", tr: { ru: "Отлично. Кстати, я слышала, что школьную поездку отменили. Это правда?", uz: "Zo‘r. Aytgancha, maktab sayohati bekor qilingan deb eshitdim. Rostmi?" } },
          { who: "Timur", voice: "m", text: "No, it has only been postponed. The new date will be announced tomorrow.", tr: { ru: "Нет, её только перенесли. Новую дату объявят завтра.", uz: "Yo‘q, u faqat keyinga qoldirildi. Yangi sana ertaga e’lon qilinadi." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "The results will announced tomorrow.", right: "The results will be announced tomorrow.",
            why: {
              en: "Future passive = will + be + V3. Without be, the results announce something themselves.",
              ru: "Пассив в будущем = will + be + V3. Без be получается, что результаты сами что-то объявят.",
              uz: "Kelasi zamon majhul nisbati = will + be + V3. be bo‘lmasa, natijalar o‘zi nimanidir e’lon qiladigan bo‘lib chiqadi.",
            },
          },
          {
            wrong: "Phones must been switched off.", right: "Phones must be switched off.",
            why: {
              en: "After a modal, use the base form be. been only follows have / has / had.",
              ru: "После модального глагола нужна начальная форма be. been ставится только после have / has / had.",
              uz: "Modal fe’ldan keyin be ning asosiy shakli keladi. been faqat have / has / had dan keyin keladi.",
            },
          },
          {
            wrong: "The rules must be follow by everyone.", right: "The rules must be followed by everyone.",
            why: {
              en: "be + V3: followed, not the base form follow.",
              ru: "be + V3: followed, а не начальная форма follow.",
              uz: "be + V3: follow emas, followed.",
            },
          },
          {
            wrong: "The road is repairing now.", right: "The road is being repaired now.",
            why: {
              en: "The road doesn't repair anything. For an action in progress, use is being + V3.",
              ru: "Дорога сама ничего не ремонтирует. Для действия в процессе нужно is being + V3. По-русски «дорога ремонтируется», но в английском так нельзя.",
              uz: "Yo‘l o‘zi hech narsani ta’mirlamaydi. Davom etayotgan harakat uchun is being + V3 kerak. O‘zbekchadagi «yo‘l ta’mirlanyapti» inglizchada is repairing bo‘lmaydi.",
            },
          },
          {
            wrong: "My passport has been stole.", right: "My passport has been stolen.",
            why: {
              en: "After been, use the past participle (V3): steal – stole – stolen.",
              ru: "После been нужна третья форма: steal – stole – stolen.",
              uz: "been dan keyin uchinchi shakl keladi: steal – stole – stolen.",
            },
          },
          {
            wrong: "The work has finished by the builders.", right: "The work has been finished by the builders.",
            why: {
              en: "Present perfect passive needs been: has been finished.",
              ru: "В пассиве Present Perfect нужно been: has been finished.",
              uz: "Present Perfect majhul nisbatida been kerak: has been finished.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-passive2-e1", kind: "mc", instr: CHOOSE,
          prompt: "Sorry, all the tickets have already ___.",
          options: ["been sold", "be sold", "sold"], answer: 0,
          wrong: {
            1: { en: "After have, use been, not be.", ru: "После have нужно been, а не be.", uz: "have dan keyin be emas, been keladi." },
            2: { en: "have sold is active: the tickets didn't sell anything.", ru: "have sold — действительный залог: билеты сами ничего не продавали.", uz: "have sold — aniq nisbat: chiptalar o‘zi hech narsa sotmagan." },
          },
          hint: { en: "have + been + V3.", ru: "have + been + V3.", uz: "have + been + V3." },
          why: { en: "Present perfect passive: have been sold.", ru: "Пассив в Present Perfect: have been sold.", uz: "Present Perfect majhul nisbat: have been sold." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive2-e2", kind: "mc", instr: CHOOSE,
          prompt: "Phones must ___ off during the lesson.",
          options: ["be switched", "been switched", "switched"], answer: 0,
          wrong: {
            1: { en: "been only comes after have / has / had.", ru: "been ставится только после have / has / had.", uz: "been faqat have / has / had dan keyin keladi." },
            2: { en: "The passive needs be: must be + V3.", ru: "В пассиве нужен be: must be + V3.", uz: "Majhul nisbatda be kerak: must be + V3." },
          },
          hint: { en: "modal + be + V3.", ru: "модальный глагол + be + V3.", uz: "modal fe’l + be + V3." },
          why: { en: "After must, the passive is be + V3: must be switched off.", ru: "После must пассив — be + V3: must be switched off.", uz: "must dan keyin majhul nisbat be + V3: must be switched off." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive2-e3", kind: "fill",
          instr: { en: "Complete with the present perfect passive.", ru: "Дополните пассивом в Present Perfect.", uz: "Present Perfect majhul nisbati bilan to‘ldiring." },
          prompt: "Good news! Your parcel has ___ (deliver).",
          answer: ["been delivered"],
          tr: { ru: "Хорошие новости! Вашу посылку доставили.", uz: "Xushxabar! Posilkangiz yetkazib berildi." },
          hint: { en: "has + been + V3.", ru: "has + been + V3.", uz: "has + been + V3." },
          why: { en: "has been delivered: the result (the parcel is here) matters now.", ru: "has been delivered: важен результат сейчас (посылка здесь).", uz: "has been delivered: hozirgi natija (posilka shu yerda) muhim." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive2-e4", kind: "fill",
          instr: { en: "Complete with will + passive.", ru: "Дополните конструкцией will + пассив.", uz: "will + majhul nisbat bilan to‘ldiring." },
          prompt: "The results ___ (announce) next Monday.",
          answer: ["will be announced", "'ll be announced"],
          tr: { ru: "Результаты объявят в следующий понедельник.", uz: "Natijalar keyingi dushanba e’lon qilinadi." },
          hint: { en: "will + be + V3.", ru: "will + be + V3.", uz: "will + be + V3." },
          why: { en: "Future passive: will be announced.", ru: "Пассив в будущем времени: will be announced.", uz: "Kelasi zamon majhul nisbati: will be announced." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive2-e5", kind: "fill",
          instr: { en: "Complete with be + past participle.", ru: "Дополните: be + третья форма глагола.", uz: "be + fe’lning uchinchi shakli bilan to‘ldiring." },
          prompt: "This medicine should ___ (keep) in a cool, dark place.",
          answer: ["be kept"],
          tr: { ru: "Это лекарство следует хранить в прохладном тёмном месте.", uz: "Bu dori salqin va qorong‘i joyda saqlanishi kerak." },
          hint: { en: "should + be + V3. keep – kept – kept.", ru: "should + be + V3. keep – kept – kept.", uz: "should + be + V3. keep – kept – kept." },
          why: { en: "Modal passive: should be kept.", ru: "Пассив с модальным глаголом: should be kept.", uz: "Modal fe’lli majhul nisbat: should be kept." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive2-e6", kind: "fill",
          instr: { en: "Complete with the past perfect passive.", ru: "Дополните пассивом в Past Perfect.", uz: "Past Perfect majhul nisbati bilan to‘ldiring." },
          prompt: "When we got to the cinema, all the tickets had already ___ (sell).",
          answer: ["been sold"],
          tr: { ru: "Когда мы добрались до кинотеатра, все билеты уже были проданы.", uz: "Kinoteatrga yetib borganimizda, barcha chiptalar allaqachon sotib bo‘lingan edi." },
          hint: { en: "had + been + V3.", ru: "had + been + V3.", uz: "had + been + V3." },
          why: { en: "The tickets were sold before we arrived: had already been sold.", ru: "Билеты продали раньше, чем мы пришли: had already been sold.", uz: "Chiptalar biz kelishimizdan oldin sotilgan: had already been sold." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive2-e7", kind: "fill",
          instr: { en: "Complete with the continuous passive (is / are being + V3).", ru: "Дополните длительным пассивом (is / are being + V3).", uz: "Davomli majhul nisbat bilan to‘ldiring (is / are being + V3)." },
          prompt: "You can't use this road. It ___ (repair) at the moment.",
          answer: ["is being repaired"],
          tr: { ru: "По этой дороге нельзя проехать. Её сейчас ремонтируют.", uz: "Bu yo‘ldan yurib bo‘lmaydi. U hozir ta’mirlanyapti." },
          hint: { en: "at the moment → is being + V3.", ru: "at the moment → is being + V3.", uz: "at the moment → is being + V3." },
          why: { en: "The work is happening now: is being repaired.", ru: "Работа идёт сейчас: is being repaired.", uz: "Ish hozir bajarilyapti: is being repaired." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive2-e8", kind: "match",
          instr: { en: "Match each form with its meaning.", ru: "Соедините каждую форму с её значением.", uz: "Har bir shaklni ma’nosi bilan moslang." },
          pairs: [
            { en: "The room has been cleaned.", m: { en: "It is clean now; the job is done.", ru: "Комната уже чистая, работа сделана.", uz: "Xona hozir toza, ish bajarilgan." } },
            { en: "The room is being cleaned.", m: { en: "Someone is cleaning it right now.", ru: "Её убирают прямо сейчас.", uz: "Uni hozir kimdir tozalayapti." } },
            { en: "The room will be cleaned.", m: { en: "The cleaning will happen later.", ru: "Уборка будет позже.", uz: "Tozalash keyinroq bo‘ladi." } },
            { en: "The room had been cleaned.", m: { en: "It was clean before another past moment.", ru: "Её убрали раньше другого момента в прошлом.", uz: "U o‘tmishdagi boshqa paytdan oldin tozalangan edi." } },
            { en: "The room must be cleaned.", m: { en: "Cleaning it is necessary.", ru: "Её обязательно нужно убрать.", uz: "Uni tozalash shart." } },
          ],
          hint: { en: "Look at the form of be: has been / is being / will be / had been / must be.", ru: "Смотрите на форму be: has been / is being / will be / had been / must be.", uz: "be ning shakliga qarang: has been / is being / will be / had been / must be." },
          why: { en: "has been = result now; is being = in progress; will be = future; had been = before a past moment; must be = necessity.", ru: "has been — результат сейчас; is being — в процессе; will be — будущее; had been — раньше момента в прошлом; must be — необходимость.", uz: "has been — hozirgi natija; is being — jarayonda; will be — kelajak; had been — o‘tmishdagi paytdan oldin; must be — zarurat." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive2-e9", kind: "order", instr: ORDER_Q,
          words: ["When", "will", "the", "new", "bridge", "be", "opened?"],
          tr: { ru: "Когда откроют новый мост?", uz: "Yangi ko‘prik qachon ochiladi?" },
          hint: { en: "When + will + subject + be + V3?", ru: "When + will + подлежащее + be + V3?", uz: "When + will + ega + be + V3?" },
          why: { en: "In a future passive question, will goes before the subject and be + V3 after it.", ru: "В вопросе в будущем пассиве will стоит перед подлежащим, а be + V3 — после него.", uz: "Kelasi zamon majhul so‘roq gapida will egadan oldin, be + V3 esa undan keyin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive2-e10", kind: "order", instr: ORDER_Q,
          words: ["Why", "has", "the", "concert", "been", "cancelled?"],
          tr: { ru: "Почему отменили концерт?", uz: "Konsert nega bekor qilindi?" },
          hint: { en: "Why + has + subject + been + V3?", ru: "Why + has + подлежащее + been + V3?", uz: "Why + has + ega + been + V3?" },
          why: { en: "Present perfect passive question: Why has the concert been cancelled?", ru: "Вопрос в пассиве Present Perfect: Why has the concert been cancelled?", uz: "Present Perfect majhul so‘roq gapi: Why has the concert been cancelled?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive2-e11", kind: "fix", instr: FIX,
          sentence: "The rules must be follow by everyone in the building.", at: 4, answer: ["followed"],
          hint: { en: "be + which form?", ru: "be + какая форма?", uz: "be + qaysi shakl?" },
          why: { en: "Modal passive = must be + V3: must be followed.", ru: "Пассив с модальным глаголом = must be + V3: must be followed.", uz: "Modal fe’lli majhul nisbat = must be + V3: must be followed." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive2-e12", kind: "fix", instr: FIX,
          sentence: "My passport has been stole at the airport.", at: 4, answer: ["stolen"],
          hint: { en: "steal – stole – ?", ru: "steal – stole – ?", uz: "steal – stole – ?" },
          why: { en: "After been, use V3: has been stolen.", ru: "После been нужна третья форма: has been stolen.", uz: "been dan keyin V3 keladi: has been stolen." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive2-e13", kind: "fix", instr: FIX,
          sentence: "Phones must been switched off during the exam.", at: 2, answer: ["be"],
          hint: { en: "What comes after a modal verb?", ru: "Что идёт после модального глагола?", uz: "Modal fe’ldan keyin nima keladi?" },
          why: { en: "After must, use be (base form), not been: must be switched off.", ru: "После must нужна начальная форма be, а не been: must be switched off.", uz: "must dan keyin been emas, be (asosiy shakl) keladi: must be switched off." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive2-e14", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "The house is being painted.",
            "The house is painting.",
            "The car can be repaired.",
            "The car can repaired.",
            "The letter had been opened before I got it.",
          ],
          answer: [0, 2, 4],
          hint: { en: "Every passive needs be + V3.", ru: "В любом пассиве нужно be + V3.", uz: "Har qanday majhul nisbatda be + V3 kerak." },
          why: {
            en: "1, 3 and 5 are correct. 2 needs is being painted. 4 needs can be repaired.",
            ru: "Верны 1, 3 и 5. Во 2 нужно is being painted. В 4 нужно can be repaired.",
            uz: "1, 3 va 5 to‘g‘ri. 2 da is being painted kerak. 4 da can be repaired kerak.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive2-e15", kind: "mc",
          instr: { en: "What does the sentence mean?", ru: "Что значит это предложение?", uz: "Bu gap nimani anglatadi?" },
          prompt: "Our school is being renovated.",
          options: ["The work is happening now.", "The work is finished.", "The work will start next year."], answer: 0,
          wrong: {
            1: { en: "For a finished job, we say has been renovated.", ru: "О законченной работе говорят has been renovated.", uz: "Tugagan ish haqida has been renovated deyiladi." },
            2: { en: "For the future, we say will be renovated.", ru: "О будущем говорят will be renovated.", uz: "Kelajak haqida will be renovated deyiladi." },
          },
          hint: { en: "is being + V3 = in progress.", ru: "is being + V3 = в процессе.", uz: "is being + V3 = jarayonda." },
          why: { en: "The continuous passive shows an action in progress now.", ru: "Длительный пассив показывает действие, которое происходит сейчас.", uz: "Davomli majhul nisbat hozir davom etayotgan harakatni bildiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive2-e16", kind: "listen", instr: LISTEN,
          say: "Attention, please. The flight to Moscow has been delayed because of bad weather. Passengers will be informed about the new departure time soon.",
          prompt: "What has happened to the flight?",
          options: ["It has been delayed.", "It has been cancelled.", "It has already left."], answer: 0,
          wrong: { 1: { en: "Listen again: delayed, not cancelled. It will still fly.", ru: "Послушайте ещё раз: delayed, а не cancelled. Рейс всё равно полетит.", uz: "Yana tinglang: cancelled emas, delayed. Reys baribir uchadi." } },
          hint: { en: "Listen for has been + V3.", ru: "Слушайте has been + V3.", uz: "has been + V3 ga quloq soling." },
          why: { en: "The flight has been delayed: it will leave later.", ru: "Рейс задержан: он вылетит позже.", uz: "Reys kechiktirildi: u keyinroq uchadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive2-e17", kind: "listen", instr: LISTEN,
          say: "Dear students, the English exam has been moved to Thursday. Bags must be left outside the classroom, and dictionaries are not allowed.",
          prompt: "Where must bags be left?",
          options: ["outside the classroom", "under the desk", "at home"], answer: 0,
          hint: { en: "Listen for Bags must be left…", ru: "Слушайте Bags must be left…", uz: "Bags must be left… ga quloq soling." },
          why: { en: "Bags must be left outside the classroom.", ru: "Сумки нужно оставить за дверью класса.", uz: "Sumkalar sinfxona tashqarisida qoldirilishi shart." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-passive2-e18", kind: "dict", instr: DICT,
          say: "All the tickets have already been sold.",
          answer: ["All the tickets have already been sold."],
          hint: { en: "Seven words. already goes between have and been.", ru: "Семь слов. already стоит между have и been.", uz: "Yetti so‘z. already have bilan been orasida turadi." },
          why: { en: "Present perfect passive with already: have already been sold.", ru: "Пассив в Present Perfect с already: have already been sold.", uz: "already bilan Present Perfect majhul nisbati: have already been sold." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "You work at the school office. Read these announcements aloud, clearly and slowly. Notice the weak forms: been /bɪn/, be /bi/.",
          ru: "Вы работаете в канцелярии школы. Прочитайте эти объявления вслух, чётко и медленно. Обратите внимание на слабые формы: been /bɪn/, be /bi/.",
          uz: "Siz maktab devonxonasida ishlaysiz. Bu e’lonlarni aniq va sekin ovoz chiqarib o‘qing. Kuchsiz shakllarga e’tibor bering: been /bɪn/, be /bi/.",
        },
        lines: [
          { voice: "f", text: "The school trip has been postponed until next Friday.", tr: { ru: "Школьную поездку перенесли на следующую пятницу.", uz: "Maktab sayohati keyingi jumagacha keyinga qoldirildi." } },
          { voice: "m", text: "The new date will be announced tomorrow.", tr: { ru: "Новую дату объявят завтра.", uz: "Yangi sana ertaga e’lon qilinadi." } },
          { voice: "f2", text: "The sports hall is being painted, so PE lessons will be held outside.", tr: { ru: "Спортзал сейчас красят, поэтому уроки физкультуры будут проходить на улице.", uz: "Sport zali bo‘yalyapti, shuning uchun jismoniy tarbiya darslari tashqarida o‘tkaziladi." } },
          { voice: "m2", text: "Phones must be switched off during exams.", tr: { ru: "Во время экзаменов телефоны должны быть выключены.", uz: "Imtihonlar vaqtida telefonlar o‘chirilishi shart." } },
          { voice: "f", text: "Lost books can be collected from the library.", tr: { ru: "Потерянные книги можно забрать в библиотеке.", uz: "Yo‘qolgan kitoblarni kutubxonadan olib ketish mumkin." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write an email or notice to students (100–140 words) about changes at your school, college or workplace. Say what has already been done, what is being done now, what will be done soon, and what must / can / should be done by everyone.",
          ru: "Напишите письмо или объявление для учащихся (100–140 слов) об изменениях в вашей школе, колледже или на работе. Расскажите, что уже сделано, что делается сейчас, что будет сделано скоро и что все должны / могут / следует сделать.",
          uz: "Maktabingiz, kollejingiz yoki ish joyingizdagi o‘zgarishlar haqida o‘quvchilarga xat yoki e’lon yozing (100–140 so‘z). Nimalar allaqachon qilinganini, hozir nima qilinayotganini, tez orada nima qilinishini va hamma nima qilishi shart / mumkin / kerakligini ayting.",
        },
        tips: [
          { en: "Use at least four different passive forms: has been, is being, will be, must / can / should be.", ru: "Используйте минимум четыре разные формы пассива: has been, is being, will be, must / can / should be.", uz: "Kamida to‘rt xil majhul shakl ishlating: has been, is being, will be, must / can / should be." },
          { en: "Notices are formal, so the passive sounds natural here. You don't need to say who does the work.", ru: "Объявления — официальный жанр, поэтому пассив здесь звучит естественно. Не нужно говорить, кто выполняет работу.", uz: "E’lonlar rasmiy janr, shuning uchun bu yerda majhul nisbat tabiiy eshitiladi. Ishni kim bajarishini aytish shart emas." },
          { en: "Start with Dear students / Dear colleagues and end with a short polite line.", ru: "Начните с Dear students / Dear colleagues и закончите короткой вежливой фразой.", uz: "Dear students / Dear colleagues bilan boshlang va qisqa xushmuomala jumla bilan tugating." },
        ],
        model: "Dear students,\nAs you know, our school is being renovated this summer, and a lot of work has already been done. The roof has been repaired, and new windows have been installed in all the classrooms on the first floor. At the moment, the library is being painted, so it will be closed until 25 August. New books have been ordered, and they will be delivered next week. The old desks will not be thrown away: some of them will be repaired and given to a village school. Please remember that the school building can only be entered through the side door until September. All library books must be returned before 15 August.\nThank you for your patience!\nThe School Office",
        modelTr: {
          ru: "Дорогие ученики! Как вы знаете, этим летом нашу школу ремонтируют, и многое уже сделано. Крышу отремонтировали, во всех классах на первом этаже установили новые окна. Сейчас красят библиотеку, поэтому она будет закрыта до 25 августа. Новые книги уже заказаны, их доставят на следующей неделе. Старые парты не выбросят: часть из них починят и отдадут в сельскую школу. Пожалуйста, помните, что до сентября в здание школы можно входить только через боковую дверь. Все библиотечные книги нужно вернуть до 15 августа. Спасибо за терпение! Канцелярия школы",
          uz: "Aziz o‘quvchilar! Bilganingizdek, bu yoz maktabimiz ta’mirlanyapti va ko‘p ishlar allaqachon bajarildi. Tom ta’mirlandi, birinchi qavatdagi barcha sinfxonalarga yangi derazalar o‘rnatildi. Hozir kutubxona bo‘yalyapti, shuning uchun u 25-avgustgacha yopiq bo‘ladi. Yangi kitoblar buyurtma qilindi, ular keyingi hafta yetkazib beriladi. Eski partalar tashlab yuborilmaydi: ularning bir qismi ta’mirlanib, qishloq maktabiga beriladi. Iltimos, sentabrgacha maktab binosiga faqat yon eshikdan kirish mumkinligini unutmang. Barcha kutubxona kitoblari 15-avgustgacha qaytarilishi shart. Sabr-toqatingiz uchun rahmat! Maktab devonxonasi",
        },
      },
    ],
    quiz: [
      {
        id: "b1-passive2-q1", kind: "mc", instr: CHOOSE,
        prompt: "The new hospital ___ next year.",
        options: ["will be opened", "will opened", "will been opened"], answer: 0,
        hint: { en: "will + be + V3.", ru: "will + be + V3.", uz: "will + be + V3." },
        why: { en: "Future passive: will be opened.", ru: "Пассив в будущем времени: will be opened.", uz: "Kelasi zamon majhul nisbati: will be opened." },
      },
      {
        id: "b1-passive2-q2", kind: "fill",
        instr: { en: "Complete with the present perfect passive.", ru: "Дополните пассивом в Present Perfect.", uz: "Present Perfect majhul nisbati bilan to‘ldiring." },
        prompt: "The football match has ___ (cancel) because of the snow.",
        answer: ["been cancelled", "been canceled"],
        tr: { ru: "Футбольный матч отменили из-за снега.", uz: "Futbol o‘yini qor sababli bekor qilindi." },
        hint: { en: "has + been + V3.", ru: "has + been + V3.", uz: "has + been + V3." },
        why: { en: "has been cancelled (British spelling with ll; American: canceled).", ru: "has been cancelled (британское написание с ll; американское — canceled).", uz: "has been cancelled (Britaniya imlosi ll bilan; Amerika imlosi — canceled)." },
      },
      {
        id: "b1-passive2-q3", kind: "fix", instr: FIX,
        sentence: "Plastic bottles can be recycle in this machine.", at: 4, answer: ["recycled"],
        hint: { en: "can be + which form?", ru: "can be + какая форма?", uz: "can be + qaysi shakl?" },
        why: { en: "Modal passive = can be + V3: can be recycled.", ru: "Пассив с модальным глаголом = can be + V3: can be recycled.", uz: "Modal fe’lli majhul nisbat = can be + V3: can be recycled." },
      },
      {
        id: "b1-passive2-q4", kind: "order", instr: ORDER_Q,
        words: ["Has", "the", "homework", "been", "checked", "yet?"],
        tr: { ru: "Домашнее задание уже проверили?", uz: "Uy vazifasi tekshirildimi?" },
        hint: { en: "Has + subject + been + V3 + yet?", ru: "Has + подлежащее + been + V3 + yet?", uz: "Has + ega + been + V3 + yet?" },
        why: { en: "Present perfect passive question with yet at the end.", ru: "Вопрос в пассиве Present Perfect, yet в конце.", uz: "Present Perfect majhul so‘roq gapi, yet oxirida." },
      },
      {
        id: "b1-passive2-q5", kind: "mc", instr: CHOOSE,
        prompt: "Sorry, you can't come in. The floor ___ right now.",
        options: ["is being washed", "has been washed", "is washing"], answer: 0,
        hint: { en: "right now = in progress.", ru: "right now = в процессе.", uz: "right now = jarayonda." },
        why: { en: "An action in progress: is being washed. has been washed = finished; is washing = the floor washes something.", ru: "Действие в процессе: is being washed. has been washed — уже закончено; is washing — пол сам что-то моет.", uz: "Davom etayotgan harakat: is being washed. has been washed — tugagan; is washing — pol o‘zi nimanidir yuvyapti." },
      },
    ],
  },
  {
    id: "b1-process", level: "b1", unit: "b1-u6", title: "Describing a process",
    mins: 15, skills: ["speaking", "grammar", "vocabulary", "listening"],
    goal: {
      en: "You will be able to describe how something is made or cooked, step by step, using the present simple passive and sequencing words (first, then, next, after that, once, finally).",
      ru: "Вы научитесь шаг за шагом описывать, как что-то делают или готовят, используя пассив в Present Simple и слова, которые показывают последовательность (first, then, next, after that, once, finally).",
      uz: "Siz Present Simple majhul nisbati va ketma-ketlikni bildiruvchi so‘zlar (first, then, next, after that, once, finally) yordamida biror narsa qanday tayyorlanishini bosqichma-bosqich tasvirlashni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "A process: present passive + sequence words", ru: "Процесс: пассив в настоящем времени + слова последовательности", uz: "Jarayon: hozirgi zamon majhul nisbati + ketma-ketlik so‘zlari" },
        body: {
          en: "When we describe how something is made, the product and the steps are important, not the people who do the work. So we use the present simple passive: First, the cotton is picked. Then it is cleaned. We use the present because the process happens again and again. Sequence words help the listener follow the steps. Put a comma after first, next, after that and finally when they start the sentence. Once and when join two steps: Once the water boils, the rice is added.",
          ru: "Когда мы описываем, как что-то делают, важны продукт и этапы, а не люди, которые работают. Поэтому используем пассив в Present Simple: First, the cotton is picked (Сначала хлопок собирают). Then it is cleaned (Потом его очищают). Настоящее время — потому что процесс повторяется снова и снова. Слова последовательности помогают слушателю следить за шагами. Если first, next, after that и finally стоят в начале предложения, после них ставится запятая. Once и when соединяют два шага: Once the water boils, the rice is added (Как только вода закипит, добавляют рис).",
          uz: "Biror narsa qanday tayyorlanishini tasvirlaganimizda, ishni bajaradigan odamlar emas, mahsulot va bosqichlar muhim. Shuning uchun Present Simple majhul nisbatini ishlatamiz: First, the cotton is picked (Avval paxta teriladi). Then it is cleaned (Keyin u tozalanadi). Hozirgi zamon ishlatiladi, chunki jarayon qayta-qayta takrorlanadi. Ketma-ketlik so‘zlari tinglovchiga bosqichlarni kuzatishga yordam beradi. First, next, after that va finally gap boshida kelsa, ulardan keyin vergul qo‘yiladi. Once va when ikki bosqichni bog‘laydi: Once the water boils, the rice is added (Suv qaynashi bilan guruch solinadi).",
        },
        rules: [
          {
            en: "Start: First, … / First of all, … / The first step is to …",
            ru: "Начало: First, … / First of all, … / The first step is to …",
            uz: "Boshlanish: First, … / First of all, … / The first step is to …",
          },
          {
            en: "Middle: Then … / Next, … / After that, … / After + noun: After cleaning, the cotton is …",
            ru: "Середина: Then … / Next, … / After that, … / After + существительное: After cleaning, the cotton is …",
            uz: "O‘rta: Then … / Next, … / After that, … / After + ot: After cleaning, the cotton is …",
          },
          {
            en: "Linking two steps: Once / When / As soon as + present: Once the cocoons are collected, they are boiled. (NOT once they will be collected)",
            ru: "Связь двух шагов: Once / When / As soon as + настоящее время: Once the cocoons are collected, they are boiled. (НЕ once they will be collected)",
            uz: "Ikki bosqichni bog‘lash: Once / When / As soon as + hozirgi zamon: Once the cocoons are collected, they are boiled. (once they will be collected — XATO)",
          },
          {
            en: "End: Finally, … / In the end, … (NOT At last: it means “after a long wait, at the end of my patience”).",
            ru: "Конец: Finally, … / In the end, … (НЕ At last: оно значит «наконец-то, после долгого ожидания»).",
            uz: "Yakun: Finally, … / In the end, … (At last emas: u «uzoq kutishdan keyin, nihoyat» degan ma’noni beradi).",
          },
        ],
        pattern: "First, X is … · Then it is … · Once it is …, it is … · Finally, it is …",
      },
      {
        t: "explain",
        head: { en: "Useful verbs and how to present a process", ru: "Полезные глаголы и как рассказать о процессе", uz: "Foydali fe’llar va jarayonni qanday tushuntirish kerak" },
        body: {
          en: "Process verbs often come with a preposition: is cut into pieces, is mixed with salt, is put into a pot, is left to cool, is heated until it boils, is fried for ten minutes. Use for + a period of time (for an hour) and until + a result (until it is golden). Strategy for speaking: introduce the topic (Let me explain how plov is cooked), give 5–7 steps in order with sequence words, and end with the result (And that's how…). If you talk to a friend about a recipe, you can also use you + imperative: First, you wash the rice. Wash the rice. In written descriptions and presentations, the passive is more common.",
          ru: "Глаголы процесса часто идут с предлогами: is cut into pieces (режут на кусочки), is mixed with salt (смешивают с солью), is put into a pot (кладут в казан), is left to cool (оставляют остывать), is heated until it boils (нагревают до кипения), is fried for ten minutes (жарят десять минут). Используйте for + отрезок времени (for an hour) и until + результат (until it is golden — до золотистого цвета). Стратегия для устного рассказа: назовите тему (Let me explain how plov is cooked), дайте 5–7 шагов по порядку со словами последовательности и закончите результатом (And that's how… — Вот так…). Если вы рассказываете рецепт другу, можно говорить и с you или повелительным наклонением: First, you wash the rice. Wash the rice. В письменных описаниях и презентациях чаще пассив.",
          uz: "Jarayon fe’llari ko‘pincha predlog bilan keladi: is cut into pieces (bo‘laklarga to‘g‘raladi), is mixed with salt (tuz bilan aralashtiriladi), is put into a pot (qozonga solinadi), is left to cool (sovishi uchun qoldiriladi), is heated until it boils (qaynaguncha isitiladi), is fried for ten minutes (o‘n daqiqa qovuriladi). For + vaqt oralig‘i (for an hour) va until + natija (until it is golden — tilla rangga kirguncha) ishlating. Og‘zaki nutq strategiyasi: mavzuni ayting (Let me explain how plov is cooked), 5–7 bosqichni ketma-ketlik so‘zlari bilan tartib bilan bering va natija bilan yakunlang (And that's how… — Mana shunday…). Do‘stingizga retsept aytayotgan bo‘lsangiz, you yoki buyruq maylidan ham foydalanish mumkin: First, you wash the rice. Wash the rice. Yozma tavsif va taqdimotlarda esa majhul nisbat ko‘proq ishlatiladi.",
        },
        rules: [
          {
            en: "for + time: The rice is soaked for an hour. · until + result: The onions are fried until they are golden.",
            ru: "for + время: The rice is soaked for an hour. · until + результат: The onions are fried until they are golden.",
            uz: "for + vaqt: The rice is soaked for an hour. · until + natija: The onions are fried until they are golden.",
          },
          {
            en: "Introduce: Let me explain how … is made. · I'd like to describe how … is produced.",
            ru: "Вступление: Let me explain how … is made. · I'd like to describe how … is produced.",
            uz: "Kirish: Let me explain how … is made. · I'd like to describe how … is produced.",
          },
          {
            en: "Finish: And that's how … is made. · The whole process takes about …",
            ru: "Завершение: And that's how … is made. · The whole process takes about … (Весь процесс занимает около …)",
            uz: "Yakun: And that's how … is made. · The whole process takes about … (Butun jarayon taxminan … davom etadi)",
          },
        ],
        pattern: "is cut into · is mixed with · is left to … · for + time · until + result",
      },
      {
        t: "examples",
        items: [
          { en: "First, the cotton is picked in the fields.", tr: { ru: "Сначала хлопок собирают на полях.", uz: "Avval paxta dalada teriladi." }, hl: "First, the cotton is picked" },
          { en: "Then it is taken to a factory, where it is cleaned.", tr: { ru: "Потом его везут на фабрику, где его очищают.", uz: "Keyin u fabrikaga olib boriladi va u yerda tozalanadi." }, hl: "Then it is taken" },
          { en: "In Margilan, silkworms are fed on fresh mulberry leaves.", tr: { ru: "В Маргилане шелкопрядов кормят свежими листьями шелковицы.", uz: "Marg‘ilonda ipak qurtlari yangi tut barglari bilan boqiladi." }, hl: "are fed on" },
          {
            en: "Once the cocoons are collected, they are put into hot water.", tr: { ru: "Как только коконы собраны, их опускают в горячую воду.", uz: "Pillalar yig‘ib olingach, ular issiq suvga solinadi." }, hl: "Once the cocoons are collected",
            note: {
              en: "Once = as soon as this step is finished. Use the present, not will, after once.",
              ru: "Once = как только этот шаг закончен. После once — настоящее время, а не will.",
              uz: "Once = bu bosqich tugashi bilan. Once dan keyin will emas, hozirgi zamon ishlatiladi.",
            },
          },
          { en: "Next, the long silk thread is unwound from each cocoon.", tr: { ru: "Затем с каждого кокона сматывают длинную шёлковую нить.", uz: "Keyin har bir pilladan uzun ipak ip chuvaladi." }, hl: "Next, the long silk thread is unwound" },
          { en: "After that, the threads are tied in bundles and dyed in bright colours.", tr: { ru: "После этого нити связывают в пучки и окрашивают в яркие цвета.", uz: "Shundan so‘ng iplar dastalarga bog‘lanadi va yorqin ranglarga bo‘yaladi." }, hl: "After that," },
          { en: "For plov, the carrots are cut into long, thin strips.", tr: { ru: "Для плова морковь режут длинной тонкой соломкой.", uz: "Palov uchun sabzi uzun va ingichka qilib to‘g‘raladi." }, hl: "are cut into" },
          { en: "The onions are fried until they are golden.", tr: { ru: "Лук жарят до золотистого цвета.", uz: "Piyoz tilla rangga kirguncha qovuriladi." }, hl: "until they are golden" },
          { en: "The rice is washed several times and left in water for an hour.", tr: { ru: "Рис несколько раз промывают и оставляют в воде на час.", uz: "Guruch bir necha marta yuviladi va bir soatga suvda qoldiriladi." }, hl: "for an hour" },
          {
            en: "Finally, the plov is served on a large plate.", tr: { ru: "Наконец, плов подают на большом блюде.", uz: "Nihoyat, palov katta laganda tortiladi." }, hl: "Finally,",
            note: {
              en: "Finally = the last step. At last would sound as if you were tired of waiting!",
              ru: "Finally — последний шаг. At last прозвучало бы так, будто вы устали ждать!",
              uz: "Finally — oxirgi bosqich. At last esa go‘yo kutishdan charchagandek eshitiladi!",
            },
          },
          { en: "Let me explain how non is baked in a tandir.", tr: { ru: "Позвольте объяснить, как пекут лепёшки в тандыре.", uz: "Keling, tandirda non qanday yopilishini tushuntirib beray." }, hl: "Let me explain how" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "process", ipa: "/ˈprəʊ.ses/", pos: "noun",
            def: { en: "a series of actions that you do to make something", ru: "ряд действий, с помощью которых что-то делают", uz: "biror narsani tayyorlash uchun bajariladigan harakatlar ketma-ketligi" },
            tr: { ru: "процесс", uz: "jarayon" },
            ex: "Making silk is a long process.", exTr: { ru: "Изготовление шёлка — долгий процесс.", uz: "Ipak tayyorlash — uzoq jarayon." },
          },
          {
            w: "stage", ipa: "/steɪdʒ/", pos: "noun",
            def: { en: "one part of a process", ru: "одна часть процесса", uz: "jarayonning bir qismi" },
            tr: { ru: "этап", uz: "bosqich" },
            ex: "At this stage, the threads are dyed.", exTr: { ru: "На этом этапе нити окрашивают.", uz: "Bu bosqichda iplar bo‘yaladi." },
          },
          {
            w: "silkworm", ipa: "/ˈsɪlk.wɜːm/", pos: "noun",
            def: { en: "a small insect that makes a cocoon of silk thread", ru: "маленькое насекомое, которое делает кокон из шёлковой нити", uz: "ipak ipdan pilla o‘raydigan kichik hasharot" },
            tr: { ru: "шелкопряд", uz: "ipak qurti" },
            ex: "Silkworms are fed on mulberry leaves.", exTr: { ru: "Шелкопрядов кормят листьями шелковицы.", uz: "Ipak qurtlari tut bargi bilan boqiladi." },
          },
          {
            w: "cocoon", ipa: "/kəˈkuːn/", pos: "noun",
            def: { en: "the soft cover that a silkworm makes around itself", ru: "мягкая оболочка, которую шелкопряд делает вокруг себя", uz: "ipak qurti o‘z atrofida o‘raydigan yumshoq qobiq" },
            tr: { ru: "кокон", uz: "pilla" },
            ex: "One cocoon gives a very long thread.", exTr: { ru: "Один кокон даёт очень длинную нить.", uz: "Bitta pilladan juda uzun ip chiqadi." },
          },
          {
            w: "thread", ipa: "/θred/", pos: "noun",
            def: { en: "a long, very thin piece of cotton or silk", ru: "длинное очень тонкое волокно хлопка или шёлка", uz: "paxta yoki ipakdan uzun, juda ingichka tola" },
            tr: { ru: "нить", uz: "ip" },
            ex: "The thread is so thin that you can hardly see it.", exTr: { ru: "Нить такая тонкая, что её почти не видно.", uz: "Ip shunchalik ingichkaki, uni zo‘rg‘a ko‘rasiz." },
          },
          {
            w: "dye", ipa: "/daɪ/", pos: "verb",
            def: { en: "to change the colour of cloth or hair with a special liquid", ru: "изменить цвет ткани или волос специальной жидкостью", uz: "mato yoki sochning rangini maxsus suyuqlik bilan o‘zgartirmoq" },
            tr: { ru: "красить, окрашивать", uz: "bo‘yamoq" },
            ex: "The silk is dyed with natural colours.", exTr: { ru: "Шёлк окрашивают натуральными красками.", uz: "Ipak tabiiy bo‘yoqlar bilan bo‘yaladi." },
          },
          {
            w: "weave", ipa: "/wiːv/", pos: "verb (wove, woven)",
            def: { en: "to make cloth by crossing threads over and under each other", ru: "делать ткань, переплетая нити", uz: "iplarni bir-biriga chalishtirib mato to‘qimoq" },
            tr: { ru: "ткать", uz: "to‘qimoq" },
            ex: "The fabric is woven on a wooden loom.", exTr: { ru: "Ткань ткут на деревянном станке.", uz: "Mato yog‘och dastgohda to‘qiladi." },
          },
          {
            w: "soak", ipa: "/səʊk/", pos: "verb",
            def: { en: "to leave something in water for some time", ru: "оставить что-то в воде на какое-то время", uz: "biror narsani bir muddat suvda qoldirmoq" },
            tr: { ru: "замачивать", uz: "ivitmoq" },
            ex: "The chickpeas are soaked overnight.", exTr: { ru: "Нут замачивают на ночь.", uz: "No‘xat bir kechaga ivitib qo‘yiladi." },
          },
          {
            w: "fry", ipa: "/fraɪ/", pos: "verb",
            def: { en: "to cook food in hot oil", ru: "готовить еду в горячем масле", uz: "ovqatni qaynoq yog‘da pishirmoq" },
            tr: { ru: "жарить", uz: "qovurmoq" },
            ex: "The meat is fried for about ten minutes.", exTr: { ru: "Мясо жарят около десяти минут.", uz: "Go‘sht o‘n daqiqacha qovuriladi." },
          },
          {
            w: "pour", ipa: "/pɔːr/", pos: "verb",
            def: { en: "to make a liquid flow from a container", ru: "лить жидкость из ёмкости", uz: "suyuqlikni idishdan quymoq" },
            tr: { ru: "наливать, лить", uz: "quymoq" },
            ex: "Hot water is poured over the rice.", exTr: { ru: "Рис заливают горячей водой.", uz: "Guruch ustiga qaynoq suv quyiladi." },
          },
          {
            w: "dough", ipa: "/dəʊ/", pos: "noun",
            def: { en: "a mixture of flour and water used to make bread", ru: "смесь муки и воды, из которой пекут хлеб", uz: "non yopish uchun un va suv aralashmasi" },
            tr: { ru: "тесто", uz: "xamir" },
            ex: "The dough is left to rise for an hour.", exTr: { ru: "Тесто оставляют подниматься на час.", uz: "Xamir bir soatga oshishi uchun qoldiriladi." },
          },
          {
            w: "finally", ipa: "/ˈfaɪ.nəl.i/", pos: "adverb",
            def: { en: "as the last step in a list or process", ru: "последним шагом в списке или процессе", uz: "ro‘yxat yoki jarayonning oxirgi bosqichi sifatida" },
            tr: { ru: "в конце, наконец", uz: "oxirida, nihoyat" },
            ex: "Finally, the bread is taken out of the tandir.", exTr: { ru: "Наконец, хлеб достают из тандыра.", uz: "Nihoyat, non tandirdan uziladi." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Sara", voice: "f2", text: "Dilnoza, this scarf is beautiful! Is it really made from silk?", tr: { ru: "Дильноза, какой красивый платок! Он правда из шёлка?", uz: "Dilnoza, bu ro‘mol juda chiroyli! U rostdan ham ipakdanmi?" } },
          { who: "Dilnoza", voice: "f", text: "Yes, it was made in Margilan. My aunt works at a silk factory there. Shall I explain how silk is made?", tr: { ru: "Да, его сделали в Маргилане. Моя тётя работает там на шёлковой фабрике. Рассказать, как делают шёлк?", uz: "Ha, u Marg‘ilonda tayyorlangan. Xolam u yerdagi ipak fabrikasida ishlaydi. Ipak qanday tayyorlanishini aytib beraymi?" } },
          { who: "Sara", voice: "f2", text: "Yes, please! Where does it start?", tr: { ru: "Да, пожалуйста! С чего всё начинается?", uz: "Ha, iltimos! Hammasi nimadan boshlanadi?" } },
          { who: "Dilnoza", voice: "f", text: "First, the silkworms are fed on mulberry leaves for about a month. Then each one makes a cocoon around itself.", tr: { ru: "Сначала шелкопрядов около месяца кормят листьями шелковицы. Потом каждый из них делает вокруг себя кокон.", uz: "Avval ipak qurtlari bir oycha tut bargi bilan boqiladi. Keyin har biri o‘z atrofida pilla o‘raydi." } },
          { who: "Sara", voice: "f2", text: "And how is the thread taken from the cocoon?", tr: { ru: "А как из кокона достают нить?", uz: "Pilladan ip qanday olinadi?" } },
          { who: "Dilnoza", voice: "f", text: "Once the cocoons are collected, they are put into hot water. This makes the thread soft, so it can be unwound. One cocoon can give hundreds of metres of thread!", tr: { ru: "Когда коконы собраны, их опускают в горячую воду. От этого нить становится мягкой, и её можно размотать. Один кокон может дать сотни метров нити!", uz: "Pillalar yig‘ib olingach, issiq suvga solinadi. Shunda ip yumshaydi va uni chuvatish mumkin bo‘ladi. Bitta pilladan yuzlab metr ip chiqishi mumkin!" } },
          { who: "Sara", voice: "f2", text: "Wow. And the patterns?", tr: { ru: "Ого. А узоры?", uz: "Voy. Naqshlar-chi?" } },
          { who: "Dilnoza", voice: "f", text: "After that, the threads are tied in bundles and dyed, one colour at a time. That's how the patterns are made. Finally, the cloth is woven by hand on a loom.", tr: { ru: "После этого нити связывают в пучки и красят, по одному цвету за раз. Так получаются узоры. Наконец, ткань ткут вручную на станке.", uz: "Shundan so‘ng iplar dastalarga bog‘lanib, har safar bitta rangga bo‘yaladi. Naqshlar mana shunday hosil bo‘ladi. Nihoyat, mato dastgohda qo‘lda to‘qiladi." } },
          { who: "Sara", voice: "f2", text: "No wonder it's so expensive. It takes so much work!", tr: { ru: "Неудивительно, что он такой дорогой. Столько труда!", uz: "Shuning uchun qimmat ekan-da. Shuncha mehnat ketadi!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "First, the rice washed in cold water.", right: "First, the rice is washed in cold water.",
            why: {
              en: "In a process description we need be + V3: is washed. Without is, the rice washes something!",
              ru: "В описании процесса нужно be + V3: is washed. Без is получается, что рис сам что-то моет!",
              uz: "Jarayon tavsifida be + V3 kerak: is washed. is bo‘lmasa, guruch o‘zi nimanidir yuvgan bo‘lib chiqadi!",
            },
          },
          {
            wrong: "At last, the plov is served.", right: "Finally, the plov is served.",
            why: {
              en: "At last shows impatience after a long wait. For the last step of a process, use Finally.",
              ru: "At last выражает нетерпение после долгого ожидания («наконец-то!»). Для последнего шага процесса используйте Finally.",
              uz: "At last uzoq kutishdan keyingi sabrsizlikni bildiradi («nihoyat-e!»). Jarayonning oxirgi bosqichi uchun Finally ishlating.",
            },
          },
          {
            wrong: "The meat is fried during ten minutes.", right: "The meat is fried for ten minutes.",
            why: {
              en: "For how long → for + a period of time. during + a noun (during the cooking).",
              ru: "Как долго → for + отрезок времени. During употребляется с существительным (during the cooking — во время готовки). Не переводите «в течение» как during.",
              uz: "Qancha vaqt → for + vaqt oralig‘i. During ot bilan keladi (during the cooking — pishirish paytida).",
            },
          },
          {
            wrong: "Once the water will boil, the rice is added.", right: "Once the water boils, the rice is added.",
            why: {
              en: "After once, when and as soon as, use the present, not will.",
              ru: "После once, when и as soon as употребляется настоящее время, а не will.",
              uz: "Once, when va as soon as dan keyin will emas, hozirgi zamon ishlatiladi.",
            },
          },
          {
            wrong: "The dough is leaved to rise for an hour.", right: "The dough is left to rise for an hour.",
            why: {
              en: "leave is irregular: leave – left – left.",
              ru: "leave — неправильный глагол: leave – left – left.",
              uz: "leave — noto‘g‘ri fe’l: leave – left – left.",
            },
          },
          {
            wrong: "The rice are washed three times.", right: "The rice is washed three times.",
            why: {
              en: "rice is uncountable, so it takes is, even though in Russian and Uzbek you think of many grains.",
              ru: "rice — неисчисляемое существительное, поэтому is, хотя мы и представляем много зёрен.",
              uz: "rice — sanalmaydigan ot, shuning uchun ko‘p donlarni tasavvur qilsak ham, is ishlatiladi.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-process-e1", kind: "match",
          instr: { en: "Match each sequence word with its job.", ru: "Соедините каждое слово последовательности с его функцией.", uz: "Har bir ketma-ketlik so‘zini vazifasi bilan moslang." },
          pairs: [
            { en: "First,", m: { en: "the first step", ru: "первый шаг", uz: "birinchi bosqich" } },
            { en: "Next,", m: { en: "the following step", ru: "следующий шаг", uz: "keyingi bosqich" } },
            { en: "Once", m: { en: "as soon as one step is finished", ru: "как только один шаг закончен", uz: "bir bosqich tugashi bilan" } },
            { en: "until", m: { en: "up to the moment of a result", ru: "до момента результата", uz: "natija bo‘lgunga qadar" } },
            { en: "Finally,", m: { en: "the last step", ru: "последний шаг", uz: "oxirgi bosqich" } },
          ],
          hint: { en: "Think about where each word appears in a recipe.", ru: "Подумайте, где каждое слово встречается в рецепте.", uz: "Har bir so‘z retseptning qayerida kelishini o‘ylang." },
          why: { en: "First → start; Next → middle; Once → after a step is finished; until → up to a result; Finally → end.", ru: "First — начало; Next — середина; Once — после окончания шага; until — до результата; Finally — конец.", uz: "First — boshlanish; Next — o‘rta; Once — bosqich tugagach; until — natijagacha; Finally — yakun." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-process-e2", kind: "mc", instr: CHOOSE,
          prompt: "___, the plov is served on a large plate with fresh salad.",
          options: ["Finally", "At last", "First"], answer: 0,
          wrong: {
            1: { en: "At last = after a long, impatient wait. Not for steps in a process.", ru: "At last = после долгого нетерпеливого ожидания. Не для шагов процесса.", uz: "At last = uzoq va sabrsiz kutishdan keyin. Jarayon bosqichlari uchun emas." },
            2: { en: "Serving is the last step, not the first.", ru: "Подача — последний шаг, а не первый.", uz: "Dasturxonga tortish — birinchi emas, oxirgi bosqich." },
          },
          hint: { en: "Serving is the last step.", ru: "Подача — последний шаг.", uz: "Tortish — oxirgi bosqich." },
          why: { en: "Finally introduces the last step of a process.", ru: "Finally вводит последний шаг процесса.", uz: "Finally jarayonning oxirgi bosqichini bildiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-process-e3", kind: "fill",
          instr: { en: "Write the verb in the present simple passive.", ru: "Напишите глагол в пассиве Present Simple.", uz: "Fe’lni Present Simple majhul nisbatida yozing." },
          prompt: "First, the cotton ___ (pick) in the fields.",
          answer: ["is picked"],
          tr: { ru: "Сначала хлопок собирают на полях.", uz: "Avval paxta dalada teriladi." },
          hint: { en: "cotton = it → is + V3.", ru: "cotton = it → is + V3.", uz: "cotton = it → is + V3." },
          why: { en: "A process → present simple passive: is picked.", ru: "Процесс → пассив в Present Simple: is picked.", uz: "Jarayon → Present Simple majhul nisbat: is picked." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-process-e4", kind: "fill",
          instr: { en: "Write the verb in the present simple passive.", ru: "Напишите глагол в пассиве Present Simple.", uz: "Fe’lni Present Simple majhul nisbatida yozing." },
          prompt: "After that, the carrots ___ (cut) into long, thin strips.",
          answer: ["are cut"],
          tr: { ru: "После этого морковь режут длинной тонкой соломкой.", uz: "Shundan so‘ng sabzi uzun va ingichka qilib to‘g‘raladi." },
          hint: { en: "carrots = they. cut – cut – cut.", ru: "carrots = they. cut – cut – cut.", uz: "carrots = they. cut – cut – cut." },
          why: { en: "Plural subject → are + V3: are cut.", ru: "Подлежащее во множественном числе → are + V3: are cut.", uz: "Ega ko‘plikda → are + V3: are cut." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-process-e5", kind: "fill",
          instr: { en: "Write the verb in the present simple passive.", ru: "Напишите глагол в пассиве Present Simple.", uz: "Fe’lni Present Simple majhul nisbatida yozing." },
          prompt: "In Margilan, the silkworms ___ (feed) on mulberry leaves.",
          answer: ["are fed"],
          tr: { ru: "В Маргилане шелкопрядов кормят листьями шелковицы.", uz: "Marg‘ilonda ipak qurtlari tut barglari bilan boqiladi." },
          hint: { en: "feed – fed – fed.", ru: "feed – fed – fed.", uz: "feed – fed – fed." },
          why: { en: "Plural + passive: are fed.", ru: "Множественное число + пассив: are fed.", uz: "Ko‘plik + majhul nisbat: are fed." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-process-e6", kind: "fill",
          instr: { en: "Complete with one preposition.", ru: "Дополните одним предлогом.", uz: "Bitta predlog bilan to‘ldiring." },
          prompt: "The rice is left in water ___ about an hour.",
          answer: ["for"],
          tr: { ru: "Рис оставляют в воде примерно на час.", uz: "Guruch taxminan bir soatga suvda qoldiriladi." },
          hint: { en: "How long?", ru: "Как долго?", uz: "Qancha vaqt?" },
          why: { en: "for + a period of time: for about an hour.", ru: "for + отрезок времени: for about an hour.", uz: "for + vaqt oralig‘i: for about an hour." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-process-e7", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "The onions are fried ___ they are golden.",
          answer: ["until", "till"],
          tr: { ru: "Лук жарят до золотистого цвета.", uz: "Piyoz tilla rangga kirguncha qovuriladi." },
          hint: { en: "up to the moment of a result", ru: "до момента результата", uz: "natija bo‘lgunga qadar" },
          why: { en: "until + result: until they are golden.", ru: "until + результат: until they are golden.", uz: "until + natija: until they are golden." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-process-e8", kind: "order", instr: ORDER_Q,
          words: ["How", "is", "silk", "made", "in", "Margilan?"],
          tr: { ru: "Как делают шёлк в Маргилане?", uz: "Marg‘ilonda ipak qanday tayyorlanadi?" },
          hint: { en: "How + is + subject + V3 …?", ru: "How + is + подлежащее + V3 …?", uz: "How + is + ega + V3 …?" },
          why: { en: "The typical question about a process: How is X made?", ru: "Типичный вопрос о процессе: How is X made?", uz: "Jarayon haqidagi odatiy savol: How is X made?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-process-e9", kind: "order", instr: ORDER_Q,
          words: ["What", "happens", "after", "the", "cocoons", "are", "collected?"],
          tr: { ru: "Что происходит после того, как коконы собраны?", uz: "Pillalar yig‘ib olingandan keyin nima bo‘ladi?" },
          hint: { en: "What happens + after + passive clause?", ru: "What happens + after + придаточное с пассивом?", uz: "What happens + after + majhul nisbatli ergash gap?" },
          why: { en: "What happens after the cocoons are collected? — a natural question about the next step.", ru: "What happens after the cocoons are collected? — естественный вопрос о следующем шаге.", uz: "What happens after the cocoons are collected? — keyingi bosqich haqidagi tabiiy savol." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-process-e10", kind: "fix", instr: FIX,
          sentence: "First, the rice are washed in cold water.", at: 3, answer: ["is"],
          hint: { en: "Is rice countable?", ru: "rice — исчисляемое?", uz: "rice sanaladigan otmi?" },
          why: { en: "rice is uncountable → is washed.", ru: "rice — неисчисляемое → is washed.", uz: "rice sanalmaydigan ot → is washed." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-process-e11", kind: "fix", instr: FIX,
          sentence: "The dough is leaved to rise for an hour.", at: 3, answer: ["left"],
          hint: { en: "leave is an irregular verb.", ru: "leave — неправильный глагол.", uz: "leave — noto‘g‘ri fe’l." },
          why: { en: "leave – left – left: is left to rise.", ru: "leave – left – left: is left to rise.", uz: "leave – left – left: is left to rise." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-process-e12", kind: "fix", instr: FIX,
          sentence: "The meat is fried during ten minutes.", at: 4, answer: ["for"],
          hint: { en: "How long? → which preposition?", ru: "Как долго? → какой предлог?", uz: "Qancha vaqt? → qaysi predlog?" },
          why: { en: "for + period of time: for ten minutes.", ru: "for + отрезок времени: for ten minutes.", uz: "for + vaqt oralig‘i: for ten minutes." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-process-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences correctly describe a step in a process?",
          options: [
            "Next, the onions are fried until they are golden.",
            "Next, the onions fried until golden.",
            "Once the water boils, the rice is added.",
            "Once the water will boil, the rice is added.",
            "Finally, the pot is covered with a lid.",
          ],
          answer: [0, 2, 4],
          hint: { en: "Check be + V3 and the verb after once.", ru: "Проверьте be + V3 и глагол после once.", uz: "be + V3 ni va once dan keyingi fe’lni tekshiring." },
          why: {
            en: "1, 3 and 5 are correct. 2 needs are fried. 4: no will after once.",
            ru: "Верны 1, 3 и 5. Во 2 нужно are fried. В 4: после once не ставится will.",
            uz: "1, 3 va 5 to‘g‘ri. 2 da are fried kerak. 4: once dan keyin will ishlatilmaydi.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-process-e14", kind: "mc",
          instr: { en: "Non (Uzbek bread) is made in this order. Which step comes second?", ru: "Нон (узбекскую лепёшку) готовят в таком порядке. Какой шаг второй?", uz: "Non quyidagi tartibda tayyorlanadi. Ikkinchi bosqich qaysi?" },
          prompt: "The dough is made. → ? → The bread is shaped and decorated. → It is baked in a tandir.",
          options: ["The dough is left to rise.", "The bread is taken out of the tandir.", "The bread is eaten with tea."], answer: 0,
          hint: { en: "What happens to dough before you shape it?", ru: "Что происходит с тестом, прежде чем ему придают форму?", uz: "Xamirga shakl berishdan oldin u bilan nima bo‘ladi?" },
          why: { en: "After the dough is made, it is left to rise. Then it is shaped, decorated and baked.", ru: "После замеса тесто оставляют подниматься. Потом ему придают форму, украшают и пекут.", uz: "Xamir qorilgach, oshishi uchun qoldiriladi. Keyin unga shakl beriladi, bezatiladi va yopiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-process-e15", kind: "listen", instr: LISTEN,
          say: "First, the silkworms are fed on mulberry leaves. After about a month, each silkworm makes a cocoon.",
          prompt: "What do the silkworms eat?",
          options: ["mulberry leaves", "cotton", "grass"], answer: 0,
          hint: { en: "Listen for are fed on…", ru: "Слушайте are fed on…", uz: "are fed on… ga quloq soling." },
          why: { en: "The silkworms are fed on mulberry leaves.", ru: "Шелкопрядов кормят листьями шелковицы.", uz: "Ipak qurtlari tut barglari bilan boqiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-process-e16", kind: "listen", instr: LISTEN,
          say: "Once the cocoons are collected, they are put into hot water. This makes the thread soft, so it can be unwound.",
          prompt: "Why are the cocoons put into hot water?",
          options: ["to make the thread soft", "to change the colour", "to kill insects in the garden"], answer: 0,
          wrong: { 1: { en: "The colour is changed later, when the threads are dyed.", ru: "Цвет меняют позже, когда нити окрашивают.", uz: "Rang keyinroq, iplar bo‘yalganda o‘zgartiriladi." } },
          hint: { en: "Listen for This makes the thread…", ru: "Слушайте This makes the thread…", uz: "This makes the thread… ga quloq soling." },
          why: { en: "Hot water makes the thread soft, so it can be unwound.", ru: "Горячая вода делает нить мягкой, и её можно размотать.", uz: "Issiq suv ipni yumshatadi, shunda uni chuvatish mumkin." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-process-e17", kind: "dict", instr: DICT,
          say: "Finally, the plov is served on a large plate.",
          answer: ["Finally, the plov is served on a large plate."],
          hint: { en: "Nine words. Comma after Finally.", ru: "Девять слов. Запятая после Finally.", uz: "To‘qqiz so‘z. Finally dan keyin vergul." },
          why: { en: "Finally + present simple passive: the plov is served.", ru: "Finally + пассив в Present Simple: the plov is served.", uz: "Finally + Present Simple majhul nisbat: the plov is served." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "A guest from abroad asks how plov is cooked. Read the part “You” aloud, using the passive and sequence words. Then explain the process again in your own words, or describe your family's recipe.",
          ru: "Гость из-за границы спрашивает, как готовят плов. Прочитайте вслух реплики «You», используя пассив и слова последовательности. Затем объясните процесс ещё раз своими словами или расскажите семейный рецепт.",
          uz: "Chet ellik mehmon palov qanday pishirilishini so‘rayapti. «You» qismini majhul nisbat va ketma-ketlik so‘zlaridan foydalanib ovoz chiqarib o‘qing. Keyin jarayonni o‘z so‘zlaringiz bilan yana tushuntiring yoki oilangiz retseptini aytib bering.",
        },
        lines: [
          { who: "Guest", voice: "m2", text: "This plov is delicious! How is it cooked?", tr: { ru: "Этот плов восхитительный! Как его готовят?", uz: "Bu palov juda mazali! U qanday pishiriladi?" } },
          { who: "You", voice: "f", text: "Let me explain. First, the oil is heated in a big pot called a kazan, and the onions are fried.", tr: { ru: "Сейчас объясню. Сначала в большом котле, который называется казан, нагревают масло и обжаривают лук.", uz: "Tushuntirib beraman. Avval qozon deb ataladigan katta idishda yog‘ qizdiriladi va piyoz qovuriladi." } },
          { who: "Guest", voice: "m2", text: "And then the meat?", tr: { ru: "А потом мясо?", uz: "Keyin go‘shtmi?" } },
          { who: "You", voice: "f", text: "Yes. The meat is added and fried until it is brown. Then the carrots are put on top.", tr: { ru: "Да. Добавляют мясо и жарят, пока оно не подрумянится. Потом сверху кладут морковь.", uz: "Ha. Go‘sht solinib, qizarguncha qovuriladi. Keyin ustiga sabzi solinadi." } },
          { who: "Guest", voice: "m2", text: "When is the rice added?", tr: { ru: "А когда добавляют рис?", uz: "Guruch qachon solinadi?" } },
          { who: "You", voice: "f", text: "Once the carrots are soft, the rice is added and water is poured over it. Finally, the pot is covered and the plov is left to cook slowly.", tr: { ru: "Когда морковь станет мягкой, добавляют рис и заливают водой. Наконец, казан накрывают крышкой и оставляют плов томиться.", uz: "Sabzi yumshagach, guruch solinadi va ustidan suv quyiladi. Nihoyat, qozon yopiladi va palov sekin damlanishi uchun qoldiriladi." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Describe how something is made or cooked in your region (100–140 words): non bread, plov, sumalak, Samarkand paper, a carpet, a ceramic plate… Use the present simple passive and at least five sequence words.",
          ru: "Опишите, как в вашем регионе что-то делают или готовят (100–140 слов): лепёшки, плов, сумаляк, самаркандскую бумагу, ковёр, керамическую тарелку… Используйте пассив в Present Simple и минимум пять слов последовательности.",
          uz: "Viloyatingizda biror narsa qanday tayyorlanishi yoki pishirilishini tasvirlang (100–140 so‘z): non, palov, sumalak, Samarqand qog‘ozi, gilam, sopol lagan… Present Simple majhul nisbati va kamida beshta ketma-ketlik so‘zidan foydalaning.",
        },
        tips: [
          { en: "Start with an introduction sentence and finish with the result or how long it takes.", ru: "Начните с вводного предложения и закончите результатом или тем, сколько времени занимает процесс.", uz: "Kirish gapi bilan boshlang va natija yoki jarayon qancha vaqt olishi bilan tugating." },
          { en: "Use for + time and until + result: for an hour, until it is golden.", ru: "Используйте for + время и until + результат: for an hour, until it is golden.", uz: "for + vaqt va until + natija ishlating: for an hour, until it is golden." },
          { en: "Don't start every sentence with Then: vary next, after that, once, when.", ru: "Не начинайте каждое предложение с Then: чередуйте next, after that, once, when.", uz: "Har bir gapni Then bilan boshlamang: next, after that, once, when larni almashtirib ishlating." },
        ],
        model: "In my grandmother's house, non is baked every Friday. Let me explain how it is made. First, flour, warm water, yeast and salt are mixed together, and the dough is kneaded for about fifteen minutes. Then it is covered with a cloth and left in a warm place for an hour. While the dough is rising, the tandir is heated with wood. Once the dough is ready, it is divided into round pieces. After that, each piece is shaped by hand, and a pattern is made in the middle with a special stamp called a chekich. Next, the bread is stuck onto the hot wall of the tandir. It is baked for ten to fifteen minutes until it is golden. Finally, the hot non is taken out and served with tea.",
        modelTr: {
          ru: "В доме моей бабушки каждую пятницу пекут лепёшки. Расскажу, как их делают. Сначала смешивают муку, тёплую воду, дрожжи и соль и месят тесто около пятнадцати минут. Потом его накрывают тканью и оставляют в тёплом месте на час. Пока тесто поднимается, тандыр разогревают дровами. Когда тесто готово, его делят на круглые куски. После этого каждому куску придают форму руками, а в середине делают узор специальным штампом — чекичем. Затем лепёшку прилепляют к горячей стенке тандыра. Её пекут десять–пятнадцать минут до золотистого цвета. Наконец, горячий нон достают и подают к чаю.",
          uz: "Buvimning uyida har juma non yopiladi. U qanday tayyorlanishini aytib beraman. Avval un, iliq suv, xamirturush va tuz aralashtiriladi va xamir o‘n besh daqiqacha qoriladi. Keyin uning usti mato bilan yopiladi va bir soatga iliq joyda qoldiriladi. Xamir oshayotganda tandir o‘tin bilan qizdiriladi. Xamir tayyor bo‘lgach, u yumaloq bo‘laklarga bo‘linadi. Shundan so‘ng har bir bo‘lakka qo‘lda shakl beriladi va o‘rtasiga chekich deb ataladigan maxsus asbob bilan naqsh solinadi. Keyin non tandirning qaynoq devoriga yopishtiriladi. U tilla rangga kirguncha o‘n–o‘n besh daqiqa yopiladi. Nihoyat, issiq non uzib olinadi va choy bilan dasturxonga tortiladi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-process-q1", kind: "mc", instr: CHOOSE,
        prompt: "Next, the threads ___ in bright colours.",
        options: ["are dyed", "dyed", "are dyeing"], answer: 0,
        hint: { en: "A process step → present passive.", ru: "Шаг процесса → пассив в настоящем времени.", uz: "Jarayon bosqichi → hozirgi zamon majhul nisbati." },
        why: { en: "Plural + present simple passive: are dyed.", ru: "Множественное число + пассив Present Simple: are dyed.", uz: "Ko‘plik + Present Simple majhul nisbat: are dyed." },
      },
      {
        id: "b1-process-q2", kind: "fill",
        instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
        prompt: "___ the water boils, the rice is added. (= as soon as)",
        answer: ["Once", "When"],
        tr: { ru: "Как только вода закипает, добавляют рис.", uz: "Suv qaynashi bilan guruch solinadi." },
        hint: { en: "A four-letter word that means as soon as.", ru: "Слово из четырёх букв со значением «как только».", uz: "«…bilanoq» ma’nosidagi to‘rt harfli so‘z." },
        why: { en: "Once (or When) + present links two steps.", ru: "Once (или When) + настоящее время связывает два шага.", uz: "Once (yoki When) + hozirgi zamon ikki bosqichni bog‘laydi." },
      },
      {
        id: "b1-process-q3", kind: "fix", instr: FIX,
        sentence: "Then the cotton is take to a factory.", at: 4, answer: ["taken"],
        hint: { en: "take – took – ?", ru: "take – took – ?", uz: "take – took – ?" },
        why: { en: "is + V3: is taken.", ru: "is + V3: is taken.", uz: "is + V3: is taken." },
      },
      {
        id: "b1-process-q4", kind: "order", instr: ORDER_Q,
        words: ["How", "is", "Samarkand", "paper", "made?"],
        tr: { ru: "Как делают самаркандскую бумагу?", uz: "Samarqand qog‘ozi qanday tayyorlanadi?" },
        hint: { en: "How + is + subject + V3?", ru: "How + is + подлежащее + V3?", uz: "How + is + ega + V3?" },
        why: { en: "How is Samarkand paper made? — a question about a process.", ru: "How is Samarkand paper made? — вопрос о процессе.", uz: "How is Samarkand paper made? — jarayon haqidagi savol." },
      },
      {
        id: "b1-process-q5", kind: "listen", instr: LISTEN,
        say: "After that, the carrots are added, and everything is cooked for about fifteen minutes before the rice is put in.",
        prompt: "What happens before the rice is put in?",
        options: ["Everything is cooked for about fifteen minutes.", "The rice is washed again.", "The plov is served."], answer: 0,
        hint: { en: "Listen for before the rice…", ru: "Слушайте before the rice…", uz: "before the rice… ga quloq soling." },
        why: { en: "The carrots are added and everything is cooked for about fifteen minutes before the rice goes in.", ru: "Добавляют морковь и всё готовят около пятнадцати минут, прежде чем положить рис.", uz: "Sabzi solinadi va guruch solinishidan oldin hammasi o‘n besh daqiqacha pishiriladi." },
      },
    ],
  },
  {
    id: "b1-invent-read", level: "b1", unit: "b1-u6", title: "Reading: inventions",
    mins: 20, skills: ["reading", "grammar", "vocabulary"],
    goal: {
      en: "You will be able to read a 300-word article about everyday inventions, find the main idea and key details, notice how the passive is used in this kind of text, and guess new words from context.",
      ru: "Вы научитесь читать статью объёмом около 300 слов о бытовых изобретениях, находить главную мысль и важные детали, замечать, как в таком тексте используется пассив, и догадываться о значении новых слов по контексту.",
      uz: "Siz kundalik ixtirolar haqidagi 300 so‘zlik maqolani o‘qishni, asosiy fikr va muhim tafsilotlarni topishni, bunday matnda majhul nisbat qanday ishlatilishini payqashni va yangi so‘zlarning ma’nosini kontekstdan taxmin qilishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How to read an article: skim, scan, guess", ru: "Как читать статью: просмотр, поиск, догадка", uz: "Maqolani qanday o‘qish kerak: ko‘z yugurtirish, qidirish, taxmin qilish" },
        body: {
          en: "Don't try to understand every word the first time. 1) Skim: read the title and the first sentence of each paragraph quickly to get the main idea. Each paragraph in this article is about one invention. 2) Scan: when you answer a question, look quickly for a name, a date or a key word, then read that part carefully. 3) Guess: when you meet a new word, look at the words around it. Is it a noun or a verb? Is it positive or negative? Often the next sentence explains it.",
          ru: "Не пытайтесь понять каждое слово с первого раза. 1) Просмотр (skim): быстро прочитайте заголовок и первое предложение каждого абзаца, чтобы понять общую мысль. Каждый абзац этой статьи — об одном изобретении. 2) Поиск (scan): отвечая на вопрос, быстро найдите имя, дату или ключевое слово, а потом внимательно прочитайте этот кусок. 3) Догадка: встретив новое слово, посмотрите на слова вокруг. Это существительное или глагол? Положительное или отрицательное? Часто следующее предложение объясняет его.",
          uz: "Birinchi o‘qishdayoq har bir so‘zni tushunishga urinmang. 1) Ko‘z yugurtirish (skim): asosiy fikrni ilg‘ash uchun sarlavha va har bir xatboshining birinchi gapini tez o‘qing. Bu maqolaning har bir xatboshisi bitta ixtiro haqida. 2) Qidirish (scan): savolga javob berayotganda ism, sana yoki kalit so‘zni tez toping, keyin o‘sha qismni diqqat bilan o‘qing. 3) Taxmin qilish: yangi so‘zga duch kelsangiz, atrofidagi so‘zlarga qarang. Bu ot yoki fe’lmi? Ijobiymi yoki salbiymi? Ko‘pincha keyingi gap uni tushuntirib beradi.",
        },
        rules: [
          {
            en: "Skim first (1 minute), then read the questions, then scan for the answers.",
            ru: "Сначала просмотрите текст (1 минута), потом прочитайте вопросы, потом ищите ответы.",
            uz: "Avval matnga ko‘z yugurtiring (1 daqiqa), keyin savollarni o‘qing, so‘ng javoblarni qidiring.",
          },
          {
            en: "Dates and names are easy to scan: 1876, 1945, 1968, 1980, Bell, Spencer.",
            ru: "Даты и имена легко найти глазами: 1876, 1945, 1968, 1980, Bell, Spencer.",
            uz: "Sana va ismlarni ko‘z bilan tez topish oson: 1876, 1945, 1968, 1980, Bell, Spencer.",
          },
          {
            en: "Careful with true / false questions: the text must say it, not just make it possible.",
            ru: "Осторожно с вопросами «верно / неверно»: это должно быть сказано в тексте, а не просто быть возможным.",
            uz: "To‘g‘ri / noto‘g‘ri savollarida ehtiyot bo‘ling: bu matnda aytilgan bo‘lishi kerak, shunchaki mumkin bo‘lishi yetarli emas.",
          },
        ],
        pattern: "skim → questions → scan → read closely",
      },
      {
        t: "explain",
        head: { en: "Why articles about inventions use the passive", ru: "Почему в статьях об изобретениях так много пассива", uz: "Nega ixtirolar haqidagi maqolalarda majhul nisbat ko‘p" },
        body: {
          en: "In texts about history and science, the object is often the topic of the paragraph: the paper clip, the telephone, the microwave. So the writer makes it the subject and uses the passive: Billions of paper clips are produced every year. Sometimes the inventor is unknown (nobody knows who), and sometimes the inventor is the important news, so by + agent is used: Many of them were invented by ordinary people. Look for every form of be + V3: are produced, was given, has been forgotten, can be found, could be used.",
          ru: "В текстах об истории и науке темой абзаца часто становится предмет: скрепка, телефон, микроволновка. Поэтому автор делает его подлежащим и использует пассив: Billions of paper clips are produced every year. Иногда изобретатель неизвестен, а иногда именно он — главная новость, тогда используется by + исполнитель: Many of them were invented by ordinary people. Ищите все формы be + V3: are produced, was given, has been forgotten, can be found, could be used.",
          uz: "Tarix va fan haqidagi matnlarda ko‘pincha narsa xatboshining mavzusi bo‘ladi: qog‘oz qisqich, telefon, mikroto‘lqinli pech. Shuning uchun muallif uni ega qilib, majhul nisbatni ishlatadi: Billions of paper clips are produced every year. Ba’zan ixtirochi noma’lum bo‘ladi, ba’zan esa aynan u asosiy yangilik bo‘ladi, shunda by + bajaruvchi ishlatiladi: Many of them were invented by ordinary people. be + V3 ning barcha shakllarini qidiring: are produced, was given, has been forgotten, can be found, could be used.",
        },
        rules: [
          {
            en: "Passive = a form of be + V3. Not passive: was testing (be + -ing), had melted (have + V3).",
            ru: "Пассив = форма be + V3. Не пассив: was testing (be + -ing), had melted (have + V3).",
            uz: "Majhul nisbat = be shakli + V3. Majhul emas: was testing (be + -ing), had melted (have + V3).",
          },
          {
            en: "invent = make something new (the telephone). discover = find something that already existed (a use for the glue).",
            ru: "invent — создать что-то новое (телефон). discover — найти то, что уже существовало (применение для клея).",
            uz: "invent — yangi narsa yaratmoq (telefon). discover — avvaldan mavjud narsani topmoq (yelimning qo‘llanishini).",
          },
        ],
        pattern: "be + V3 = passive · be + -ing / have + V3 = active",
      },
      {
        t: "reading",
        title: "Small ideas, big stories",
        text: "Every day we use dozens of objects without thinking about where they came from. Many of them were invented by ordinary people, and some were discovered almost by accident.\n\nTake the paper clip. Billions of paper clips are produced every year, but nobody knows exactly who invented the one we use today. Its famous shape, with two loops, was first made in Britain at the end of the nineteenth century. The inventor never patented the design, so his or her name has been forgotten.\n\nThe story of the telephone is better known. In 1876, a patent for the telephone was given to Alexander Graham Bell in the United States. However, other inventors were working on similar ideas at the same time, and people still argue about who should get the credit. Today, more than half of the people on Earth carry a phone, and it is used for much more than calls.\n\nSome inventions were not planned at all. In 1945, an American engineer called Percy Spencer was testing radar equipment when he noticed that a chocolate bar in his pocket had melted. He realised that the invisible waves from the machine had heated it. Two years later, the first microwave ovens were sold. They were almost as tall as a person and very expensive, so they were mostly bought by restaurants. Now a small microwave can be found in millions of kitchens.\n\nSticky notes have a similar story. In 1968, a scientist was trying to develop a very strong glue, but the glue he made was weak. For years, nobody knew what it could be used for. Then a colleague used it to stop his paper bookmarks from falling out of his songbook. Sticky notes went on sale in 1980, and they are still used in offices and classrooms everywhere.\n\nSo what will be invented next? Perhaps it will be something small that is discovered by accident.",
        tr: {
          ru: "Каждый день мы пользуемся десятками предметов и не задумываемся, откуда они взялись. Многие из них изобрели обычные люди, а некоторые открыли почти случайно.\n\nВозьмём скрепку. Каждый год производят миллиарды скрепок, но никто точно не знает, кто изобрёл ту, которой мы пользуемся сегодня. Её знаменитую форму с двумя петлями впервые начали делать в Великобритании в конце девятнадцатого века. Изобретатель так и не запатентовал её, поэтому его (или её) имя забыто.\n\nИстория телефона известна лучше. В 1876 году патент на телефон в США получил Александр Грейам Белл. Однако в то же время над похожими идеями работали и другие изобретатели, и люди до сих пор спорят, кому должна принадлежать заслуга. Сегодня телефон есть больше чем у половины людей на Земле, и его используют далеко не только для звонков.\n\nНекоторые изобретения вообще не планировались. В 1945 году американский инженер Перси Спенсер испытывал радиолокационное оборудование и заметил, что шоколадка у него в кармане растаяла. Он понял, что её нагрели невидимые волны от аппарата. Через два года в продажу поступили первые микроволновые печи. Они были почти в рост человека и очень дорогие, поэтому их покупали в основном рестораны. Сейчас маленькую микроволновку можно найти в миллионах кухонь.\n\nУ стикеров похожая история. В 1968 году один учёный пытался создать очень прочный клей, но клей получился слабым. Много лет никто не знал, для чего его можно использовать. Потом коллега применил его, чтобы бумажные закладки не выпадали из его песенника. Стикеры поступили в продажу в 1980 году, и ими до сих пор пользуются в офисах и классах по всему миру.\n\nТак что же изобретут следующим? Возможно, тоже что-то маленькое, что откроют случайно.",
          uz: "Har kuni biz o‘nlab buyumlardan ular qayerdan paydo bo‘lgani haqida o‘ylamasdan foydalanamiz. Ularning ko‘pini oddiy odamlar ixtiro qilgan, ba’zilari esa deyarli tasodifan kashf etilgan.\n\nQog‘oz qisqichni olaylik. Har yili milliardlab qisqichlar ishlab chiqariladi, lekin bugun biz ishlatadigan qisqichni kim ixtiro qilganini hech kim aniq bilmaydi. Uning ikki halqali mashhur shakli ilk bor o‘n to‘qqizinchi asr oxirida Britaniyada yasalgan. Ixtirochi uni hech qachon patentlamagan, shuning uchun uning ismi unutilib ketgan.\n\nTelefon tarixi yaxshiroq ma’lum. 1876-yilda AQShda telefon uchun patent Aleksandr Grem Bellga berilgan. Biroq o‘sha paytda boshqa ixtirochilar ham shunga o‘xshash g‘oyalar ustida ishlayotgan edi va odamlar hanuzgacha bu sharaf kimga tegishli ekani haqida bahslashadi. Bugun Yer yuzidagi odamlarning yarmidan ko‘pida telefon bor va u qo‘ng‘iroqdan tashqari yana ko‘p narsalar uchun ishlatiladi.\n\nBa’zi ixtirolar umuman rejalashtirilmagan. 1945-yilda Persi Spenser ismli amerikalik muhandis radar uskunasini sinovdan o‘tkazayotib, cho‘ntagidagi shokolad erib qolganini payqadi. U mashinadan chiqqan ko‘rinmas to‘lqinlar shokoladni isitganini angladi. Ikki yildan so‘ng ilk mikroto‘lqinli pechlar sotuvga chiqarildi. Ular deyarli odam bo‘yi baravar va juda qimmat edi, shuning uchun ularni asosan restoranlar sotib olgan. Hozir kichik mikroto‘lqinli pechni millionlab oshxonalarda uchratish mumkin.\n\nYopishqoq qog‘ozchalar (stikerlar) tarixi ham shunga o‘xshash. 1968-yilda bir olim juda kuchli yelim yaratishga urinayotgan edi, lekin u tayyorlagan yelim kuchsiz chiqdi. Yillar davomida uni nima uchun ishlatish mumkinligini hech kim bilmadi. Keyin uning hamkasbi qog‘oz xatcho‘plar qo‘shiqlar kitobidan tushib ketmasligi uchun undan foydalandi. Stikerlar 1980-yilda sotuvga chiqdi va hozir ham hamma joyda — ofislar va sinfxonalarda ishlatiladi.\n\nXo‘sh, keyin nima ixtiro qilinadi? Balki bu ham tasodifan kashf etiladigan kichkina bir narsa bo‘lar.",
        },
        note: {
          en: "Facts in the text: the modern paper clip shape appeared in Britain in the late 1800s; Bell received the US telephone patent in 1876; the first microwave ovens went on sale in 1947; sticky notes went on sale in 1980.",
          ru: "Факты из текста: современная форма скрепки появилась в Великобритании в конце XIX века; Белл получил американский патент на телефон в 1876 году; первые микроволновые печи поступили в продажу в 1947 году; стикеры — в 1980 году.",
          uz: "Matndagi faktlar: qog‘oz qisqichning hozirgi shakli XIX asr oxirida Britaniyada paydo bo‘lgan; Bell 1876-yilda AQSh telefon patentini olgan; ilk mikroto‘lqinli pechlar 1947-yilda sotuvga chiqqan; stikerlar esa 1980-yilda.",
        },
      },
      {
        t: "examples",
        items: [
          { en: "Many of them were invented by ordinary people.", tr: { ru: "Многие из них изобрели обычные люди.", uz: "Ularning ko‘pini oddiy odamlar ixtiro qilgan." }, hl: "were invented by" },
          { en: "Billions of paper clips are produced every year.", tr: { ru: "Каждый год производят миллиарды скрепок.", uz: "Har yili milliardlab qog‘oz qisqichlar ishlab chiqariladi." }, hl: "are produced" },
          {
            en: "The inventor never patented the design, so his or her name has been forgotten.", tr: { ru: "Изобретатель так и не запатентовал конструкцию, поэтому его (или её) имя забыто.", uz: "Ixtirochi bu shaklni hech qachon patentlamagan, shuning uchun uning ismi unutilib ketgan." }, hl: "has been forgotten",
            note: {
              en: "Present perfect passive: the name is forgotten now, as a result.",
              ru: "Пассив в Present Perfect: в результате имя забыто сейчас.",
              uz: "Present Perfect majhul nisbat: natijada ism hozir unutilgan.",
            },
          },
          { en: "In 1876, a patent for the telephone was given to Alexander Graham Bell.", tr: { ru: "В 1876 году патент на телефон получил Александр Грейам Белл.", uz: "1876-yilda telefon uchun patent Aleksandr Grem Bellga berilgan." }, hl: "was given to" },
          { en: "People still argue about who should get the credit.", tr: { ru: "Люди до сих пор спорят, кому должна принадлежать заслуга.", uz: "Odamlar hanuzgacha bu sharaf kimga tegishli ekani haqida bahslashadi." }, hl: "get the credit" },
          {
            en: "He noticed that a chocolate bar in his pocket had melted.", tr: { ru: "Он заметил, что шоколадка у него в кармане растаяла.", uz: "U cho‘ntagidagi shokolad erib qolganini payqadi." }, hl: "had melted",
            note: {
              en: "had melted is NOT passive: it is have + V3 (past perfect active). Chocolate melts by itself.",
              ru: "had melted — НЕ пассив: это have + V3 (Past Perfect в действительном залоге). Шоколад тает сам.",
              uz: "had melted majhul nisbat EMAS: bu have + V3 (aniq nisbatdagi Past Perfect). Shokolad o‘zi eriydi.",
            },
          },
          { en: "They were mostly bought by restaurants.", tr: { ru: "Их покупали в основном рестораны.", uz: "Ularni asosan restoranlar sotib olgan." }, hl: "were mostly bought by" },
          { en: "Now a small microwave can be found in millions of kitchens.", tr: { ru: "Сейчас маленькую микроволновку можно найти в миллионах кухонь.", uz: "Hozir kichik mikroto‘lqinli pechni millionlab oshxonalarda uchratish mumkin." }, hl: "can be found" },
          { en: "For years, nobody knew what it could be used for.", tr: { ru: "Много лет никто не знал, для чего его можно использовать.", uz: "Yillar davomida uni nima uchun ishlatish mumkinligini hech kim bilmadi." }, hl: "could be used for" },
          { en: "Sticky notes went on sale in 1980.", tr: { ru: "Стикеры поступили в продажу в 1980 году.", uz: "Stikerlar 1980-yilda sotuvga chiqdi." }, hl: "went on sale" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "ordinary", ipa: "/ˈɔː.dən.ər.i/", pos: "adjective",
            def: { en: "normal, not special or famous", ru: "обычный, не особенный и не знаменитый", uz: "oddiy, alohida yoki mashhur bo‘lmagan" },
            tr: { ru: "обычный", uz: "oddiy" },
            ex: "Great ideas can come from ordinary people.", exTr: { ru: "Великие идеи могут прийти от обычных людей.", uz: "Buyuk g‘oyalar oddiy odamlardan ham chiqishi mumkin." },
          },
          {
            w: "by accident", ipa: "/baɪ ˈæk.sɪ.dənt/", pos: "phrase",
            def: { en: "without planning it", ru: "не планируя, случайно", uz: "rejalashtirmasdan" },
            tr: { ru: "случайно", uz: "tasodifan" },
            ex: "I found my old diary by accident.", exTr: { ru: "Я случайно нашёл свой старый дневник.", uz: "Eski kundaligimni tasodifan topib oldim." },
          },
          {
            w: "patent", ipa: "/ˈpæt.ənt/", pos: "noun / verb",
            def: { en: "an official document that says only you can make and sell your invention", ru: "официальный документ, по которому только вы можете производить и продавать своё изобретение", uz: "ixtirongizni faqat siz ishlab chiqarib sotishingiz mumkinligini bildiruvchi rasmiy hujjat" },
            tr: { ru: "патент; запатентовать", uz: "patent; patentlamoq" },
            ex: "She patented her design in 2019.", exTr: { ru: "Она запатентовала свою конструкцию в 2019 году.", uz: "U o‘z loyihasini 2019-yilda patentladi." },
          },
          {
            w: "credit", ipa: "/ˈkred.ɪt/", pos: "noun",
            def: { en: "praise for something good that you did", ru: "признание заслуг за то хорошее, что вы сделали", uz: "qilgan yaxshi ishingiz uchun e’tirof" },
            tr: { ru: "заслуга, признание", uz: "e’tirof, sharaf" },
            ex: "The whole team should get the credit for this project.", exTr: { ru: "Заслуга за этот проект принадлежит всей команде.", uz: "Bu loyiha uchun sharaf butun jamoaga tegishli." },
          },
          {
            w: "argue", ipa: "/ˈɑːɡ.juː/", pos: "verb",
            def: { en: "to disagree and give reasons, often with strong feelings", ru: "спорить, приводя доводы", uz: "dalil keltirib bahslashmoq" },
            tr: { ru: "спорить", uz: "bahslashmoq" },
            ex: "My brothers always argue about football.", exTr: { ru: "Мои братья всегда спорят о футболе.", uz: "Akalarim doim futbol haqida bahslashadi." },
          },
          {
            w: "engineer", ipa: "/ˌen.dʒɪˈnɪər/", pos: "noun",
            def: { en: "a person who designs or builds machines, roads or bridges", ru: "человек, который проектирует или строит машины, дороги, мосты", uz: "mashina, yo‘l yoki ko‘priklarni loyihalaydigan yoki quradigan odam" },
            tr: { ru: "инженер", uz: "muhandis" },
            ex: "My uncle is an engineer at a car factory.", exTr: { ru: "Мой дядя — инженер на автозаводе.", uz: "Amakim avtomobil zavodida muhandis." },
          },
          {
            w: "equipment", ipa: "/ɪˈkwɪp.mənt/", pos: "noun (uncountable)",
            def: { en: "the machines and tools you need for a job", ru: "техника и инструменты, нужные для работы", uz: "ish uchun kerak bo‘ladigan mashina va asboblar" },
            tr: { ru: "оборудование", uz: "uskuna, jihoz" },
            ex: "The lab has a lot of new equipment.", exTr: { ru: "В лаборатории много нового оборудования.", uz: "Laboratoriyada ko‘plab yangi uskunalar bor." },
          },
          {
            w: "notice", ipa: "/ˈnəʊ.tɪs/", pos: "verb",
            def: { en: "to see or feel something for the first time", ru: "увидеть или почувствовать что-то впервые, обратить внимание", uz: "biror narsani birinchi marta ko‘rmoq yoki sezmoq" },
            tr: { ru: "замечать", uz: "payqamoq" },
            ex: "Did you notice his new haircut?", exTr: { ru: "Ты заметил его новую стрижку?", uz: "Uning yangi soch turmagini payqadingmi?" },
          },
          {
            w: "realise", ipa: "/ˈrɪə.laɪz/", pos: "verb",
            def: { en: "to suddenly understand something", ru: "вдруг понять что-то, осознать", uz: "birdan biror narsani tushunib yetmoq" },
            tr: { ru: "понимать, осознавать", uz: "anglamoq" },
            ex: "I realised that I had left my keys at home.", exTr: { ru: "Я понял, что оставил ключи дома.", uz: "Kalitlarimni uyda qoldirganimni angladim." },
          },
          {
            w: "glue", ipa: "/ɡluː/", pos: "noun",
            def: { en: "a sticky substance used to join things together", ru: "липкое вещество, которым склеивают вещи", uz: "narsalarni bir-biriga yopishtirish uchun yopishqoq modda" },
            tr: { ru: "клей", uz: "yelim" },
            ex: "This glue works on paper and wood.", exTr: { ru: "Этот клей подходит для бумаги и дерева.", uz: "Bu yelim qog‘oz va yog‘ochga yopishadi." },
          },
          {
            w: "colleague", ipa: "/ˈkɒl.iːɡ/", pos: "noun",
            def: { en: "a person you work with", ru: "человек, с которым вы работаете", uz: "siz bilan birga ishlaydigan odam" },
            tr: { ru: "коллега", uz: "hamkasb" },
            ex: "My colleagues gave me a present on my birthday.", exTr: { ru: "Коллеги подарили мне подарок на день рождения.", uz: "Hamkasblarim tug‘ilgan kunimda sovg‘a berishdi." },
          },
          {
            w: "go on sale", ipa: "/ˌɡəʊ ɒn ˈseɪl/", pos: "phrase",
            def: { en: "to become available in shops for the first time", ru: "впервые появиться в продаже", uz: "do‘konlarda ilk bor sotuvga chiqmoq" },
            tr: { ru: "поступить в продажу", uz: "sotuvga chiqmoq" },
            ex: "The new phone goes on sale next week.", exTr: { ru: "Новый телефон поступит в продажу на следующей неделе.", uz: "Yangi telefon keyingi hafta sotuvga chiqadi." },
          },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "The telephone was invented from Bell.", right: "The telephone was invented by Bell.",
            why: {
              en: "In a passive sentence, the agent comes after by.",
              ru: "В пассивном предложении исполнитель вводится предлогом by.",
              uz: "Majhul nisbatli gapda bajaruvchi by predlogi bilan beriladi.",
            },
          },
          {
            wrong: "Nobody doesn't know who invented it.", right: "Nobody knows who invented it.",
            why: {
              en: "nobody is already negative, so the verb is positive. Russian «никто не знает» has two negatives, English has only one.",
              ru: "nobody уже содержит отрицание, поэтому глагол стоит в утвердительной форме. В русском «никто не знает» — два отрицания, в английском — только одно.",
              uz: "nobody o‘zi inkor ma’nosida, shuning uchun fe’l bo‘lishli shaklda bo‘ladi. O‘zbekchada «hech kim bilmaydi» deymiz, inglizchada esa inkor faqat bitta.",
            },
          },
          {
            wrong: "Bell has invented the telephone in 1876.", right: "Bell invented the telephone in 1876.",
            why: {
              en: "A finished time (in 1876) needs the past simple, not the present perfect.",
              ru: "Законченное время (in 1876) требует Past Simple, а не Present Perfect.",
              uz: "Tugagan vaqt (in 1876) Present Perfect emas, Past Simple talab qiladi.",
            },
          },
          {
            wrong: "Spencer discovered the microwave oven.", right: "Spencer invented the microwave oven.",
            why: {
              en: "A machine is invented (made for the first time). You discover something that already exists, like a fact or a place.",
              ru: "Машину изобретают (invent) — создают впервые. Discover — открыть то, что уже существует: факт, место, явление.",
              uz: "Mashina ixtiro qilinadi (invent) — ilk bor yaratiladi. Discover — avvaldan mavjud narsani kashf etmoq: fakt, joy, hodisa.",
            },
          },
          {
            wrong: "Sticky notes were went on sale in 1980.", right: "Sticky notes went on sale in 1980.",
            why: {
              en: "go on sale is active and has no passive: went on sale. Don't add were.",
              ru: "go on sale — действительный залог, пассива у этого выражения нет: went on sale. Не добавляйте were.",
              uz: "go on sale aniq nisbatda, uning majhul shakli yo‘q: went on sale. were qo‘shmang.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-invent-read-e1", kind: "mc",
          instr: { en: "Skim the article. What is the main idea?", ru: "Просмотрите статью. Какова её главная мысль?", uz: "Maqolaga ko‘z yugurting. Asosiy fikr nima?" },
          prompt: "The article is mainly about…",
          options: ["the surprising stories behind everyday objects.", "why Bell was the only inventor of the telephone.", "how to make money from a patent."], answer: 0,
          wrong: { 1: { en: "The text says other inventors had similar ideas.", ru: "В тексте сказано, что у других изобретателей были похожие идеи.", uz: "Matnda boshqa ixtirochilarning ham shunga o‘xshash g‘oyalari bo‘lgani aytilgan." } },
          hint: { en: "Read the first and the last paragraph.", ru: "Прочитайте первый и последний абзацы.", uz: "Birinchi va oxirgi xatboshini o‘qing." },
          why: { en: "Each paragraph tells the story of one everyday object: the paper clip, the phone, the microwave, sticky notes.", ru: "Каждый абзац рассказывает историю одного бытового предмета: скрепки, телефона, микроволновки, стикеров.", uz: "Har bir xatboshi bitta kundalik buyum tarixini hikoya qiladi: qisqich, telefon, mikroto‘lqinli pech, stikerlar." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-invent-read-e2", kind: "mc",
          instr: { en: "Choose the answer that matches the text.", ru: "Выберите ответ, который соответствует тексту.", uz: "Matnga mos javobni tanlang." },
          prompt: "Who invented the paper clip that we use today?",
          options: ["Nobody knows.", "Alexander Graham Bell", "Percy Spencer"], answer: 0,
          hint: { en: "Scan paragraph 2.", ru: "Посмотрите второй абзац.", uz: "Ikkinchi xatboshiga qarang." },
          why: { en: "“Nobody knows exactly who invented the one we use today… his or her name has been forgotten.”", ru: "«Никто точно не знает, кто изобрёл ту, которой мы пользуемся сегодня… его (или её) имя забыто».", uz: "«Bugun biz ishlatadigan qisqichni kim ixtiro qilganini hech kim aniq bilmaydi… uning ismi unutilib ketgan»." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-invent-read-e3", kind: "mc",
          instr: { en: "Choose the answer that matches the text.", ru: "Выберите ответ, который соответствует тексту.", uz: "Matnga mos javobni tanlang." },
          prompt: "Why do people still argue about the telephone?",
          options: ["Other inventors were working on similar ideas at the same time.", "Bell never got a patent.", "The first telephone didn't work."], answer: 0,
          wrong: { 1: { en: "The text says the patent was given to Bell in 1876.", ru: "В тексте сказано, что Белл получил патент в 1876 году.", uz: "Matnda patent 1876-yilda Bellga berilgani aytilgan." } },
          hint: { en: "Look for However in paragraph 3.", ru: "Найдите However в третьем абзаце.", uz: "Uchinchi xatboshidagi However so‘zini toping." },
          why: { en: "“However, other inventors were working on similar ideas at the same time.”", ru: "«Однако в то же время над похожими идеями работали и другие изобретатели».", uz: "«Biroq o‘sha paytda boshqa ixtirochilar ham shunga o‘xshash g‘oyalar ustida ishlayotgan edi»." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-invent-read-e4", kind: "mc",
          instr: { en: "Choose the answer that matches the text.", ru: "Выберите ответ, который соответствует тексту.", uz: "Matnga mos javobni tanlang." },
          prompt: "Who bought most of the first microwave ovens?",
          options: ["restaurants", "families", "scientists"], answer: 0,
          hint: { en: "They were big and expensive, so…", ru: "Они были большими и дорогими, поэтому…", uz: "Ular katta va qimmat edi, shuning uchun…" },
          why: { en: "“They were mostly bought by restaurants.”", ru: "«Их покупали в основном рестораны».", uz: "«Ularni asosan restoranlar sotib olgan»." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-invent-read-e5", kind: "mc",
          instr: { en: "Choose the answer that matches the text.", ru: "Выберите ответ, который соответствует тексту.", uz: "Matnga mos javobni tanlang." },
          prompt: "What was wrong with the glue in 1968?",
          options: ["It was too weak.", "It was too strong.", "It was too expensive."], answer: 0,
          wrong: { 1: { en: "He wanted a strong glue, but the result was the opposite.", ru: "Он хотел прочный клей, но получилось наоборот.", uz: "U kuchli yelim istagan, lekin natija aksincha chiqdi." } },
          hint: { en: "Find 1968 in paragraph 5.", ru: "Найдите 1968 в пятом абзаце.", uz: "Beshinchi xatboshida 1968 ni toping." },
          why: { en: "“A scientist was trying to develop a very strong glue, but the glue he made was weak.”", ru: "«Учёный пытался создать очень прочный клей, но клей получился слабым».", uz: "«Olim juda kuchli yelim yaratishga urinayotgan edi, lekin u tayyorlagan yelim kuchsiz chiqdi»." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-invent-read-e6", kind: "multi",
          instr: { en: "Which sentences are true, according to the text?", ru: "Какие утверждения верны по тексту?", uz: "Matnga ko‘ra qaysi gaplar to‘g‘ri?" },
          prompt: "Choose all the true sentences.",
          options: [
            "The inventor of the paper clip patented the design.",
            "Bell received a patent for the telephone in 1876.",
            "The first microwave ovens were small and cheap.",
            "Sticky notes went on sale in 1980.",
            "The microwave oven was not a planned invention.",
          ],
          answer: [1, 3, 4],
          hint: { en: "Check each date and detail in the text.", ru: "Проверьте каждую дату и деталь по тексту.", uz: "Har bir sana va tafsilotni matndan tekshiring." },
          why: {
            en: "2, 4 and 5 are true. 1: the inventor never patented it. 3: they were as tall as a person and very expensive.",
            ru: "Верны 2, 4 и 5. 1: изобретатель так и не запатентовал скрепку. 3: печи были почти в рост человека и очень дорогие.",
            uz: "2, 4 va 5 to‘g‘ri. 1: ixtirochi uni patentlamagan. 3: pechlar odam bo‘yi baravar va juda qimmat edi.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-invent-read-e7", kind: "multi",
          instr: { en: "Passive spotting: which phrases from the text are passive?", ru: "Найдите пассив: какие фразы из текста стоят в страдательном залоге?", uz: "Majhul nisbatni toping: matndagi qaysi iboralar majhul nisbatda?" },
          prompt: "Choose all the passive forms.",
          options: ["were invented", "was testing", "has been forgotten", "had melted", "can be found", "went on sale"],
          answer: [0, 2, 4],
          hint: { en: "Passive = be (any form) + V3.", ru: "Пассив = be (в любой форме) + V3.", uz: "Majhul nisbat = be (istalgan shakli) + V3." },
          why: {
            en: "were invented, has been forgotten, can be found = be + V3. was testing = be + -ing; had melted = have + V3; went on sale = past simple active.",
            ru: "were invented, has been forgotten, can be found = be + V3. was testing = be + -ing; had melted = have + V3; went on sale — Past Simple в действительном залоге.",
            uz: "were invented, has been forgotten, can be found = be + V3. was testing = be + -ing; had melted = have + V3; went on sale — aniq nisbatdagi Past Simple.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-invent-read-e8", kind: "match",
          instr: { en: "Vocabulary in context: match the words from the text with their meanings.", ru: "Слова в контексте: соедините слова из текста с их значениями.", uz: "Kontekstdagi so‘zlar: matndagi so‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "by accident", m: { en: "without planning it", ru: "случайно, не планируя", uz: "rejalashtirmasdan, tasodifan" } },
            { en: "patent", m: { en: "a document that protects an invention", ru: "документ, который защищает изобретение", uz: "ixtironi himoya qiluvchi hujjat" } },
            { en: "get the credit", m: { en: "be praised as the person who did it", ru: "получить признание как автор", uz: "muallif sifatida e’tirof qilinmoq" } },
            { en: "realise", m: { en: "suddenly understand", ru: "вдруг понять", uz: "birdan tushunib yetmoq" } },
            { en: "colleague", m: { en: "a person you work with", ru: "человек, с которым вы работаете", uz: "birga ishlaydigan odam" } },
            { en: "go on sale", m: { en: "start to be sold in shops", ru: "начать продаваться в магазинах", uz: "do‘konlarda sotila boshlamoq" } },
          ],
          hint: { en: "Find each word in the text and read the sentence around it.", ru: "Найдите каждое слово в тексте и прочитайте предложение вокруг него.", uz: "Har bir so‘zni matndan toping va atrofidagi gapni o‘qing." },
          why: { en: "The context helps: “his or her name has been forgotten” because there was no patent; “went on sale in 1980” = started to be sold.", ru: "Контекст подсказывает: имя забыто, потому что не было патента; went on sale in 1980 — начали продавать в 1980 году.", uz: "Kontekst yordam beradi: patent bo‘lmagani uchun ism unutilgan; went on sale in 1980 — 1980-yilda sotila boshlagan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-invent-read-e9", kind: "fill",
          instr: { en: "Complete the sentence from the text with the correct passive form.", ru: "Дополните предложение из текста правильной формой пассива.", uz: "Matndagi gapni majhul nisbatning to‘g‘ri shakli bilan to‘ldiring." },
          prompt: "In 1876, a patent for the telephone ___ (give) to Alexander Graham Bell.",
          answer: ["was given"],
          tr: { ru: "В 1876 году патент на телефон получил Александр Грейам Белл.", uz: "1876-yilda telefon uchun patent Aleksandr Grem Bellga berilgan." },
          hint: { en: "A past date, one patent.", ru: "Дата в прошлом, один патент.", uz: "O‘tgan sana, bitta patent." },
          why: { en: "Past simple passive: was given (give – gave – given).", ru: "Пассив в Past Simple: was given (give – gave – given).", uz: "Past Simple majhul nisbat: was given (give – gave – given)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-invent-read-e10", kind: "fill",
          instr: { en: "Complete the sentence from the text with the correct passive form.", ru: "Дополните предложение из текста правильной формой пассива.", uz: "Matndagi gapni majhul nisbatning to‘g‘ri shakli bilan to‘ldiring." },
          prompt: "Now a small microwave can ___ (find) in millions of kitchens.",
          answer: ["be found"],
          tr: { ru: "Сейчас маленькую микроволновку можно найти в миллионах кухонь.", uz: "Hozir kichik mikroto‘lqinli pechni millionlab oshxonalarda uchratish mumkin." },
          hint: { en: "can + be + V3. find – found – found.", ru: "can + be + V3. find – found – found.", uz: "can + be + V3. find – found – found." },
          why: { en: "Modal passive: can be found.", ru: "Пассив с модальным глаголом: can be found.", uz: "Modal fe’lli majhul nisbat: can be found." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-invent-read-e11", kind: "fill",
          instr: { en: "Complete the sentence from the text with the correct passive form.", ru: "Дополните предложение из текста правильной формой пассива.", uz: "Matndagi gapni majhul nisbatning to‘g‘ri shakli bilan to‘ldiring." },
          prompt: "The inventor never patented the design, so his or her name has ___ (forget).",
          answer: ["been forgotten"],
          tr: { ru: "Изобретатель так и не запатентовал конструкцию, поэтому его (или её) имя забыто.", uz: "Ixtirochi bu shaklni patentlamagan, shuning uchun uning ismi unutilib ketgan." },
          hint: { en: "has + been + V3. forget – forgot – forgotten.", ru: "has + been + V3. forget – forgot – forgotten.", uz: "has + been + V3. forget – forgot – forgotten." },
          why: { en: "Present perfect passive: has been forgotten.", ru: "Пассив в Present Perfect: has been forgotten.", uz: "Present Perfect majhul nisbat: has been forgotten." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-invent-read-e12", kind: "fix", instr: FIX,
          sentence: "The telephone was invented from Alexander Graham Bell.", at: 4, answer: ["by"],
          hint: { en: "Which preposition introduces the agent?", ru: "Какой предлог вводит исполнителя?", uz: "Bajaruvchini qaysi predlog bilan beramiz?" },
          why: { en: "Passive + agent: was invented by.", ru: "Пассив + исполнитель: was invented by.", uz: "Majhul nisbat + bajaruvchi: was invented by." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-invent-read-e13", kind: "fix", instr: FIX,
          sentence: "Billions of paper clips are produce every year.", at: 5, answer: ["produced"],
          hint: { en: "are + which form?", ru: "are + какая форма?", uz: "are + qaysi shakl?" },
          why: { en: "Present simple passive: are produced.", ru: "Пассив в Present Simple: are produced.", uz: "Present Simple majhul nisbat: are produced." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-invent-read-e14", kind: "order", instr: ORDER_Q,
          words: ["Who", "was", "the", "first", "telephone", "patent", "given", "to?"],
          tr: { ru: "Кому был выдан первый патент на телефон?", uz: "Birinchi telefon patenti kimga berilgan?" },
          hint: { en: "Who + was + subject + V3 + to?", ru: "Who + was + подлежащее + V3 + to?", uz: "Who + was + ega + V3 + to?" },
          why: { en: "In questions, the preposition often goes at the end: Who was it given to?", ru: "В вопросах предлог часто стоит в конце: Who was it given to?", uz: "So‘roq gaplarda predlog ko‘pincha oxirida turadi: Who was it given to?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-invent-read-e15", kind: "listen", instr: LISTEN,
          say: "Two years later, the first microwave ovens were sold. They were almost as tall as a person and very expensive.",
          prompt: "How big were the first microwave ovens?",
          options: ["almost as tall as a person", "as small as a book", "the size of a phone"], answer: 0,
          hint: { en: "Listen for as tall as…", ru: "Слушайте as tall as…", uz: "as tall as… ga quloq soling." },
          why: { en: "They were almost as tall as a person.", ru: "Они были почти в рост человека.", uz: "Ular deyarli odam bo‘yi baravar edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-invent-read-e16", kind: "listen", instr: LISTEN,
          say: "Then a colleague used it to stop his paper bookmarks from falling out of his songbook.",
          prompt: "What did the colleague use the weak glue for?",
          options: ["to keep his bookmarks in place", "to repair his songbook", "to stick photos on a wall"], answer: 0,
          hint: { en: "Listen for bookmarks.", ru: "Обратите внимание на слово bookmarks (закладки).", uz: "bookmarks (xatcho‘plar) so‘ziga quloq soling." },
          why: { en: "He used it to stop his bookmarks from falling out = to keep them in place.", ru: "Он использовал клей, чтобы закладки не выпадали, то есть держались на месте.", uz: "U yelimni xatcho‘plar tushib ketmasligi, ya’ni joyida turishi uchun ishlatgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-invent-read-e17", kind: "dict", instr: DICT,
          say: "Many of them were invented by ordinary people.",
          answer: ["Many of them were invented by ordinary people."],
          hint: { en: "Eight words: were + V3 + by.", ru: "Восемь слов: were + V3 + by.", uz: "Sakkiz so‘z: were + V3 + by." },
          why: { en: "Past simple passive with an agent: were invented by ordinary people.", ru: "Пассив в Past Simple с исполнителем: were invented by ordinary people.", uz: "Bajaruvchili Past Simple majhul nisbat: were invented by ordinary people." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Retell the article. Listen and repeat these summary sentences, then try to say them again without looking, one for each invention.",
          ru: "Перескажите статью. Послушайте и повторите эти краткие предложения, а затем попробуйте сказать их ещё раз, не глядя, — по одному на каждое изобретение.",
          uz: "Maqolani qayta hikoya qiling. Bu qisqa gaplarni tinglang va takrorlang, keyin ularni qaramasdan yana aytib ko‘ring — har bir ixtiro uchun bittadan.",
        },
        lines: [
          { voice: "f", text: "Nobody knows who invented the modern paper clip.", tr: { ru: "Никто не знает, кто изобрёл современную скрепку.", uz: "Hozirgi qog‘oz qisqichni kim ixtiro qilganini hech kim bilmaydi." } },
          { voice: "m", text: "A patent for the telephone was given to Bell in 1876.", tr: { ru: "Патент на телефон получил Белл в 1876 году.", uz: "Telefon patenti 1876-yilda Bellga berilgan." } },
          { voice: "f2", text: "The microwave oven was invented after a chocolate bar melted.", tr: { ru: "Микроволновую печь изобрели после того, как растаяла шоколадка.", uz: "Mikroto‘lqinli pech bir shokolad erib qolganidan keyin ixtiro qilingan." } },
          { voice: "m2", text: "Sticky notes were made with a glue that was too weak.", tr: { ru: "Стикеры сделали с помощью слишком слабого клея.", uz: "Stikerlar juda kuchsiz yelim yordamida yaratilgan." } },
          { voice: "f", text: "Many great ideas are discovered by accident.", tr: { ru: "Многие великие идеи открывают случайно.", uz: "Ko‘plab buyuk g‘oyalar tasodifan kashf etiladi." } },
        ],
      },
      {
        t: "write", min: 120,
        prompt: {
          en: "Write a short article (120–160 words) about an invention you can't live without (the phone, the washing machine, the bicycle, the internet…). Say what it is used for, when it was invented or became popular (if you know), how it has changed, and why it is important to you.",
          ru: "Напишите короткую статью (120–160 слов) об изобретении, без которого вы не можете жить (телефон, стиральная машина, велосипед, интернет…). Расскажите, для чего его используют, когда его изобрели или когда оно стало популярным (если знаете), как оно изменилось и почему оно важно для вас.",
          uz: "Usiz yashay olmaydigan ixtiro haqida qisqa maqola yozing (120–160 so‘z) (telefon, kir yuvish mashinasi, velosiped, internet…). U nima uchun ishlatilishini, qachon ixtiro qilingan yoki mashhur bo‘lganini (bilsangiz), qanday o‘zgarganini va nega siz uchun muhimligini ayting.",
        },
        tips: [
          { en: "Use at least four passives: is used, was invented, has been improved, can be found…", ru: "Используйте минимум четыре формы пассива: is used, was invented, has been improved, can be found…", uz: "Kamida to‘rtta majhul shakl ishlating: is used, was invented, has been improved, can be found…" },
          { en: "If you are not sure about a fact, write it generally (in the twentieth century, many years ago) instead of inventing a date.", ru: "Если вы не уверены в факте, пишите в общем (in the twentieth century, many years ago), а не придумывайте дату.", uz: "Faktga ishonchingiz komil bo‘lmasa, sanani o‘ylab topmang, umumiy yozing (in the twentieth century, many years ago)." },
          { en: "One paragraph = one idea: what it is, its history, why you need it.", ru: "Один абзац — одна мысль: что это, история, зачем оно вам.", uz: "Bir xatboshi — bitta fikr: bu nima, uning tarixi, sizga nega kerak." },
        ],
        model: "I can't imagine my life without the washing machine. In my family, it is used almost every day, because there are six of us. Simple machines for washing clothes were invented a long time ago, but electric washing machines became popular in many homes only in the twentieth century. Since then, they have been improved a lot. Modern machines are controlled by small computers, and water and electricity are saved.\n\nMy grandmother often tells me how clothes were washed when she was young. Water was carried from the river, it was heated on a fire, and everything was washed by hand. A day of washing was very hard work. Now we just press a button, and an hour later the clothes are clean. That free time can be used for studying, cooking or seeing friends. For me, this simple machine is one of the most important inventions in history.",
        modelTr: {
          ru: "Я не могу представить свою жизнь без стиральной машины. В нашей семье ей пользуются почти каждый день, потому что нас шестеро. Простые машины для стирки изобрели давно, но электрические стиральные машины стали популярными во многих домах только в двадцатом веке. С тех пор их сильно усовершенствовали. Современными машинами управляют маленькие компьютеры, и они экономят воду и электричество. Бабушка часто рассказывает, как стирали одежду, когда она была молодой. Воду носили из реки, грели на огне, а всё стирали вручную. День стирки был очень тяжёлой работой. Теперь мы просто нажимаем кнопку, и через час одежда чистая. Это свободное время можно потратить на учёбу, готовку или встречи с друзьями. Для меня эта простая машина — одно из самых важных изобретений в истории.",
          uz: "Hayotimni kir yuvish mashinasisiz tasavvur qila olmayman. Oilamizda u deyarli har kuni ishlatiladi, chunki biz olti kishimiz. Kir yuvish uchun oddiy moslamalar ancha oldin ixtiro qilingan, lekin elektr kir yuvish mashinalari ko‘p uylarda faqat yigirmanchi asrda ommalashgan. O‘shandan beri ular ancha takomillashtirildi. Zamonaviy mashinalar kichik kompyuterlar orqali boshqariladi, suv va elektr tejaladi. Buvim yoshligida kiyimlar qanday yuvilganini tez-tez gapirib beradi. Suv daryodan tashilgan, olovda isitilgan va hamma narsa qo‘lda yuvilgan. Kir yuvish kuni juda og‘ir mehnat bo‘lgan. Endi biz shunchaki tugmani bosamiz va bir soatdan keyin kiyimlar toza bo‘ladi. Bu bo‘sh vaqtni o‘qish, ovqat pishirish yoki do‘stlar bilan uchrashish uchun sarflash mumkin. Men uchun bu oddiy mashina tarixdagi eng muhim ixtirolardan biri.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-invent-read-q1", kind: "mc",
        instr: { en: "Choose the answer that matches the text.", ru: "Выберите ответ, который соответствует тексту.", uz: "Matnga mos javobni tanlang." },
        prompt: "What did Percy Spencer notice in 1945?",
        options: ["A chocolate bar in his pocket had melted.", "His radar equipment was broken.", "His phone was ringing."], answer: 0,
        hint: { en: "Paragraph 4.", ru: "Четвёртый абзац.", uz: "To‘rtinchi xatboshi." },
        why: { en: "He noticed that a chocolate bar in his pocket had melted.", ru: "Он заметил, что шоколадка у него в кармане растаяла.", uz: "U cho‘ntagidagi shokolad erib qolganini payqadi." },
      },
      {
        id: "b1-invent-read-q2", kind: "mc",
        instr: { en: "Which form is passive?", ru: "Какая форма — пассив?", uz: "Qaysi shakl majhul nisbatda?" },
        prompt: "Choose one.",
        options: ["they were mostly bought", "he was testing", "it had melted"], answer: 0,
        hint: { en: "be + V3.", ru: "be + V3.", uz: "be + V3." },
        why: { en: "were bought = be + V3. was testing = be + -ing; had melted = have + V3.", ru: "were bought = be + V3. was testing = be + -ing; had melted = have + V3.", uz: "were bought = be + V3. was testing = be + -ing; had melted = have + V3." },
      },
      {
        id: "b1-invent-read-q3", kind: "fill",
        instr: { en: "Complete with one word from the text.", ru: "Дополните одним словом из текста.", uz: "Matndagi bitta so‘z bilan to‘ldiring." },
        prompt: "Some inventions were discovered almost by ___.",
        answer: ["accident"],
        tr: { ru: "Некоторые изобретения были открыты почти случайно.", uz: "Ba’zi ixtirolar deyarli tasodifan kashf etilgan." },
        hint: { en: "by ___ = without planning it", ru: "by ___ = не планируя", uz: "by ___ = rejalashtirmasdan" },
        why: { en: "by accident = without planning, by chance.", ru: "by accident = случайно, не планируя.", uz: "by accident = tasodifan, rejalashtirmasdan." },
      },
      {
        id: "b1-invent-read-q4", kind: "fix", instr: FIX,
        sentence: "Nobody know who invented the modern paper clip.", at: 1, answer: ["knows"],
        hint: { en: "nobody = he / she → verb + -s.", ru: "nobody = he / she → глагол + -s.", uz: "nobody = he / she → fe’l + -s." },
        why: { en: "nobody takes a singular verb: Nobody knows.", ru: "После nobody глагол стоит в единственном числе: Nobody knows.", uz: "nobody dan keyin fe’l birlikda bo‘ladi: Nobody knows." },
      },
      {
        id: "b1-invent-read-q5", kind: "mc",
        instr: { en: "Choose the answer that matches the text.", ru: "Выберите ответ, который соответствует тексту.", uz: "Matnga mos javobni tanlang." },
        prompt: "When did sticky notes go on sale?",
        options: ["in 1980", "in 1968", "in 1945"], answer: 0,
        wrong: { 1: { en: "1968 is when the weak glue was made.", ru: "В 1968 году был создан слабый клей.", uz: "1968-yilda kuchsiz yelim yaratilgan." } },
        hint: { en: "Scan for went on sale.", ru: "Найдите went on sale.", uz: "went on sale ni toping." },
        why: { en: "“Sticky notes went on sale in 1980.”", ru: "«Стикеры поступили в продажу в 1980 году».", uz: "«Stikerlar 1980-yilda sotuvga chiqdi»." },
      },
    ],
  },
  {
    id: "b1-science-words", level: "b1", unit: "b1-u6", title: "Science and inventions",
    mins: 15, skills: ["vocabulary", "listening", "speaking"],
    goal: {
      en: "You will be able to talk about science and inventions with words like research, experiment, discovery and breakthrough, use the right word families and collocations, and never mix up invent and discover again.",
      ru: "Вы научитесь говорить о науке и изобретениях, используя слова research, experiment, discovery, breakthrough и другие, правильно образовывать однокоренные слова и сочетания и больше никогда не путать invent и discover.",
      uz: "Siz research, experiment, discovery, breakthrough kabi so‘zlar bilan fan va ixtirolar haqida gapirishni, so‘z oilalari va birikmalarni to‘g‘ri ishlatishni o‘rganasiz hamda invent va discover ni boshqa hech qachon adashtirmaysiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "invent, discover or develop?", ru: "invent, discover или develop?", uz: "invent, discover yoki develop?" },
        body: {
          en: "In Russian and Uzbek, the difference is clear (изобрести / открыть, ixtiro qilmoq / kashf etmoq), but learners still mix up the English words. You invent something that did not exist before: a machine, a device, a game. You discover something that already existed, but nobody knew about it: a planet, a medicine in nature, a fact, a place. You develop something when you work on it for a long time to create it or make it better: a vaccine, a new phone, an idea. A simple test: could it exist without people? Then you discover it.",
          ru: "В русском разница понятна (изобрести / открыть), но в английском эти слова всё равно часто путают. Invent — изобрести то, чего раньше не было: машину, устройство, игру. Discover — открыть то, что уже существовало, но о нём никто не знал: планету, лекарство в природе, факт, место. Develop — разрабатывать: долго работать над чем-то, чтобы создать или улучшить: вакцину, новый телефон, идею. Простой тест: могло бы это существовать без людей? Тогда это discover.",
          uz: "O‘zbek tilida farq aniq (ixtiro qilmoq / kashf etmoq), lekin ingliz tilidagi so‘zlarni baribir ko‘p adashtirishadi. Invent — ilgari bo‘lmagan narsani ixtiro qilmoq: mashina, qurilma, o‘yin. Discover — avvaldan mavjud bo‘lgan, lekin hech kim bilmagan narsani kashf etmoq: sayyora, tabiatdagi dori, fakt, joy. Develop — ishlab chiqmoq: biror narsani yaratish yoki yaxshilash uchun uzoq vaqt ustida ishlamoq: vaksina, yangi telefon, g‘oya. Oddiy sinov: bu odamlarsiz ham mavjud bo‘la oladimi? Unda bu discover.",
        },
        rules: [
          {
            en: "invent (new thing made by people): The telephone was invented in the 1870s.",
            ru: "invent (новая вещь, созданная людьми): The telephone was invented in the 1870s.",
            uz: "invent (odamlar yaratgan yangi narsa): The telephone was invented in the 1870s.",
          },
          {
            en: "discover (it existed, now we know): Penicillin was discovered in 1928. · Scientists have discovered a new star.",
            ru: "discover (это существовало, теперь мы знаем): Penicillin was discovered in 1928. · Scientists have discovered a new star.",
            uz: "discover (u mavjud edi, endi bilamiz): Penicillin was discovered in 1928. · Scientists have discovered a new star.",
          },
          {
            en: "develop (work on it over time): The company is developing a new electric car.",
            ru: "develop (работа в течение долгого времени): The company is developing a new electric car.",
            uz: "develop (uzoq vaqt ustida ishlash): The company is developing a new electric car.",
          },
          {
            en: "Trap: NOT Columbus invented America / Who discovered the telephone?",
            ru: "Ловушка: НЕЛЬЗЯ Columbus invented America / Who discovered the telephone?",
            uz: "Tuzoq: Columbus invented America / Who discovered the telephone? — XATO.",
          },
        ],
        pattern: "invent = make new · discover = find what exists · develop = work on / improve",
      },
      {
        t: "explain",
        head: { en: "Word families and collocations", ru: "Однокоренные слова и устойчивые сочетания", uz: "So‘z oilalari va barqaror birikmalar" },
        body: {
          en: "Learn the words in families: invent → invention (the thing) → inventor (the person); discover → discovery; science → scientist → scientific; develop → development. Learn them with their partner verbs too. We do or carry out research and experiments (not make). We make a discovery or a breakthrough. We apply for or get a patent. We get results. Research is uncountable: a lot of research, NOT researches.",
          ru: "Учите слова семьями: invent → invention (изобретение) → inventor (изобретатель); discover → discovery (открытие); science (наука) → scientist (учёный) → scientific (научный); develop → development (разработка, развитие). Учите их и с глаголами-партнёрами. Research и experiments «делают» с do или carry out (а не make). Discovery и breakthrough — с make. Patent — apply for (подать заявку) или get. Results — get. Research — неисчисляемое: a lot of research, НЕ researches.",
          uz: "So‘zlarni oila bo‘yicha o‘rganing: invent → invention (ixtiro) → inventor (ixtirochi); discover → discovery (kashfiyot); science (fan) → scientist (olim) → scientific (ilmiy); develop → development (ishlab chiqish, rivojlanish). Ularni sherik fe’llari bilan ham o‘rganing. Research va experiments do yoki carry out bilan keladi (make emas). Discovery va breakthrough — make bilan. Patent — apply for (ariza bermoq) yoki get. Results — get. Research sanalmaydigan ot: a lot of research, researches — XATO.",
        },
        rules: [
          {
            en: "do / carry out + research, an experiment, a test",
            ru: "do / carry out + research, an experiment, a test",
            uz: "do / carry out + research, an experiment, a test",
          },
          {
            en: "make + a discovery, a breakthrough, progress",
            ru: "make + a discovery, a breakthrough, progress",
            uz: "make + a discovery, a breakthrough, progress",
          },
          {
            en: "Person: inventor, scientist, researcher, engineer. Place: laboratory (lab).",
            ru: "Человек: inventor, scientist, researcher, engineer. Место: laboratory (lab — лаборатория).",
            uz: "Shaxs: inventor, scientist, researcher, engineer. Joy: laboratory (lab — laboratoriya).",
          },
          {
            en: "research = uncountable: some research, a lot of research, a piece of research.",
            ru: "research — неисчисляемое: some research, a lot of research, a piece of research.",
            uz: "research — sanalmaydigan ot: some research, a lot of research, a piece of research.",
          },
        ],
        pattern: "invent → invention → inventor · do research · carry out an experiment · make a discovery",
      },
      {
        t: "examples",
        items: [
          {
            en: "Alexander Fleming discovered penicillin in 1928.", tr: { ru: "Александр Флеминг открыл пенициллин в 1928 году.", uz: "Aleksandr Fleming 1928-yilda penitsillinni kashf etgan." }, hl: "discovered",
            note: {
              en: "Penicillin comes from a mould that already existed in nature, so: discover.",
              ru: "Пенициллин получают из плесени, которая уже существовала в природе, поэтому discover.",
              uz: "Penitsillin tabiatda avvaldan mavjud bo‘lgan mog‘ordan olinadi, shuning uchun discover.",
            },
          },
          { en: "The first bicycles were invented in the nineteenth century.", tr: { ru: "Первые велосипеды изобрели в девятнадцатом веке.", uz: "Ilk velosipedlar o‘n to‘qqizinchi asrda ixtiro qilingan." }, hl: "were invented" },
          { en: "Scientists are developing a new vaccine against the flu.", tr: { ru: "Учёные разрабатывают новую вакцину от гриппа.", uz: "Olimlar grippga qarshi yangi vaksina ishlab chiqmoqda." }, hl: "developing" },
          { en: "In the 1420s, Ulugh Beg built an observatory in Samarkand to study the stars.", tr: { ru: "В 1420-х годах Улугбек построил в Самарканде обсерваторию, чтобы изучать звёзды.", uz: "1420-yillarda Ulug‘bek yulduzlarni o‘rganish uchun Samarqandda rasadxona qurdirgan." }, hl: "to study the stars" },
          {
            en: "Finding the remains of the observatory in 1908 was an important discovery.", tr: { ru: "Обнаружение остатков обсерватории в 1908 году стало важным открытием.", uz: "1908-yilda rasadxona qoldiqlarining topilishi muhim kashfiyot bo‘ldi." }, hl: "an important discovery",
            note: {
              en: "discover → discovery: the noun for what you find.",
              ru: "discover → discovery: существительное для того, что нашли.",
              uz: "discover → discovery: topilgan narsani bildiruvchi ot.",
            },
          },
          { en: "The students carried out an experiment in the school laboratory.", tr: { ru: "Ученики провели эксперимент в школьной лаборатории.", uz: "O‘quvchilar maktab laboratoriyasida tajriba o‘tkazishdi." }, hl: "carried out an experiment" },
          {
            en: "My sister is doing research on clean water.", tr: { ru: "Моя сестра проводит исследование о чистой воде.", uz: "Opam toza suv bo‘yicha tadqiqot olib bormoqda." }, hl: "doing research",
            note: {
              en: "research is uncountable: no a, no -s.",
              ru: "research — неисчисляемое: без a и без -s.",
              uz: "research — sanalmaydigan ot: a ham, -s ham qo‘shilmaydi.",
            },
          },
          { en: "The results of the test were surprising.", tr: { ru: "Результаты теста оказались неожиданными.", uz: "Sinov natijalari kutilmagan bo‘ldi." }, hl: "results" },
          { en: "This small device can measure your heart rate.", tr: { ru: "Это маленькое устройство может измерять пульс.", uz: "Bu kichik qurilma yurak urishini o‘lchay oladi." }, hl: "device" },
          { en: "Doctors called the new treatment a real breakthrough.", tr: { ru: "Врачи назвали новый метод лечения настоящим прорывом.", uz: "Shifokorlar yangi davolash usulini haqiqiy yutuq deb atashdi." }, hl: "breakthrough" },
          { en: "He applied for a patent for his invention.", tr: { ru: "Он подал заявку на патент на своё изобретение.", uz: "U ixtirosiga patent olish uchun ariza berdi." }, hl: "applied for a patent" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "invent", ipa: "/ɪnˈvent/", pos: "verb",
            def: { en: "to make something that did not exist before", ru: "создать то, чего раньше не было", uz: "ilgari bo‘lmagan narsani yaratmoq" },
            tr: { ru: "изобретать", uz: "ixtiro qilmoq" },
            ex: "Who invented the bicycle?", exTr: { ru: "Кто изобрёл велосипед?", uz: "Velosipedni kim ixtiro qilgan?" },
          },
          {
            w: "discover", ipa: "/dɪˈskʌv.ər/", pos: "verb",
            def: { en: "to find something that existed but was not known", ru: "найти то, что существовало, но было неизвестно", uz: "mavjud bo‘lgan, ammo noma’lum narsani topmoq" },
            tr: { ru: "открывать, обнаруживать", uz: "kashf etmoq" },
            ex: "A new kind of frog was discovered in the rainforest.", exTr: { ru: "В тропическом лесу обнаружили новый вид лягушек.", uz: "Tropik o‘rmonda baqaning yangi turi kashf etildi." },
          },
          {
            w: "develop", ipa: "/dɪˈvel.əp/", pos: "verb",
            def: { en: "to work on something to create it or make it better", ru: "работать над чем-то, чтобы создать или улучшить это", uz: "biror narsani yaratish yoki yaxshilash ustida ishlamoq" },
            tr: { ru: "разрабатывать, развивать", uz: "ishlab chiqmoq, rivojlantirmoq" },
            ex: "Our team developed a mobile app for farmers.", exTr: { ru: "Наша команда разработала мобильное приложение для фермеров.", uz: "Jamoamiz fermerlar uchun mobil ilova ishlab chiqdi." },
          },
          {
            w: "experiment", ipa: "/ɪkˈsper.ɪ.mənt/", pos: "noun",
            def: { en: "a scientific test to find out what happens", ru: "научная проверка, чтобы узнать, что произойдёт", uz: "nima bo‘lishini bilish uchun ilmiy sinov" },
            tr: { ru: "эксперимент, опыт", uz: "tajriba, eksperiment" },
            ex: "We did an experiment with salt and ice.", exTr: { ru: "Мы провели опыт с солью и льдом.", uz: "Biz tuz va muz bilan tajriba o‘tkazdik." },
          },
          {
            w: "research", ipa: "/rɪˈsɜːtʃ/", pos: "noun (uncountable)",
            def: { en: "careful study to find new facts", ru: "тщательное изучение, чтобы найти новые факты", uz: "yangi faktlarni topish uchun puxta o‘rganish" },
            tr: { ru: "исследование, исследования", uz: "tadqiqot" },
            ex: "More research is needed.", exTr: { ru: "Нужны дополнительные исследования.", uz: "Ko‘proq tadqiqot talab etiladi." },
          },
          {
            w: "scientist", ipa: "/ˈsaɪən.tɪst/", pos: "noun",
            def: { en: "a person who studies science as a job", ru: "человек, который профессионально занимается наукой", uz: "kasbi fan bilan shug‘ullanish bo‘lgan odam" },
            tr: { ru: "учёный", uz: "olim" },
            ex: "She wants to be a scientist when she grows up.", exTr: { ru: "Она хочет стать учёным, когда вырастет.", uz: "U katta bo‘lganda olim bo‘lishni xohlaydi." },
          },
          {
            w: "laboratory", ipa: "/ləˈbɒr.ə.tər.i/", pos: "noun",
            def: { en: "a room or building where scientists work (short: lab)", ru: "помещение или здание, где работают учёные (коротко: lab)", uz: "olimlar ishlaydigan xona yoki bino (qisqasi: lab)" },
            tr: { ru: "лаборатория", uz: "laboratoriya" },
            ex: "The samples were tested in the laboratory.", exTr: { ru: "Образцы проверили в лаборатории.", uz: "Namunalar laboratoriyada tekshirildi." },
          },
          {
            w: "device", ipa: "/dɪˈvaɪs/", pos: "noun",
            def: { en: "a small machine or tool made for a special job", ru: "небольшой прибор или инструмент для определённой задачи", uz: "muayyan vazifa uchun yasalgan kichik asbob yoki moslama" },
            tr: { ru: "устройство, прибор", uz: "qurilma, moslama" },
            ex: "Please switch off all electronic devices.", exTr: { ru: "Пожалуйста, выключите все электронные устройства.", uz: "Iltimos, barcha elektron qurilmalarni o‘chiring." },
          },
          {
            w: "invention", ipa: "/ɪnˈven.ʃən/", pos: "noun",
            def: { en: "a new thing that someone has invented", ru: "новая вещь, которую кто-то изобрёл", uz: "kimdir ixtiro qilgan yangi narsa" },
            tr: { ru: "изобретение", uz: "ixtiro" },
            ex: "The wheel is one of the oldest inventions.", exTr: { ru: "Колесо — одно из древнейших изобретений.", uz: "G‘ildirak eng qadimiy ixtirolardan biri." },
          },
          {
            w: "discovery", ipa: "/dɪˈskʌv.ər.i/", pos: "noun",
            def: { en: "finding something that nobody knew before", ru: "нахождение того, о чём раньше никто не знал", uz: "ilgari hech kim bilmagan narsani topish" },
            tr: { ru: "открытие", uz: "kashfiyot" },
            ex: "The discovery of penicillin saved millions of lives.", exTr: { ru: "Открытие пенициллина спасло миллионы жизней.", uz: "Penitsillinning kashf etilishi millionlab hayotni saqlab qoldi." },
          },
          {
            w: "patent", ipa: "/ˈpæt.ənt/", pos: "noun",
            def: { en: "an official right to be the only one who can make and sell an invention", ru: "официальное право быть единственным, кто может производить и продавать изобретение", uz: "ixtironi faqat o‘zi ishlab chiqarib sotish huquqi" },
            tr: { ru: "патент", uz: "patent" },
            ex: "The company got a patent for its new battery.", exTr: { ru: "Компания получила патент на новую батарею.", uz: "Kompaniya yangi batareyasi uchun patent oldi." },
          },
          {
            w: "breakthrough", ipa: "/ˈbreɪk.θruː/", pos: "noun",
            def: { en: "a sudden, important discovery or success after a lot of work", ru: "внезапное важное открытие или успех после долгой работы", uz: "uzoq mehnatdan keyin kelgan to‘satdan muhim kashfiyot yoki muvaffaqiyat" },
            tr: { ru: "прорыв", uz: "katta yutuq, burilish" },
            ex: "After years of research, they made a breakthrough.", exTr: { ru: "После многих лет исследований они совершили прорыв.", uz: "Yillar davomidagi tadqiqotdan keyin ular katta yutuqqa erishishdi." },
          },
          {
            w: "test", ipa: "/test/", pos: "noun / verb",
            def: { en: "to check how well something works; a check like this", ru: "проверять, как что-то работает; такая проверка", uz: "biror narsa qanchalik yaxshi ishlashini tekshirmoq; shunday tekshiruv" },
            tr: { ru: "испытание; испытывать", uz: "sinov; sinamoq" },
            ex: "The new device is being tested in hospitals.", exTr: { ru: "Новое устройство сейчас испытывают в больницах.", uz: "Yangi qurilma hozir kasalxonalarda sinovdan o‘tkazilmoqda." },
          },
          {
            w: "result", ipa: "/rɪˈzʌlt/", pos: "noun",
            def: { en: "what you find out at the end of a test or experiment", ru: "то, что вы узнаёте в конце теста или эксперимента", uz: "sinov yoki tajriba oxirida bilib olinadigan narsa" },
            tr: { ru: "результат", uz: "natija" },
            ex: "We got the results of the experiment today.", exTr: { ru: "Сегодня мы получили результаты эксперимента.", uz: "Bugun tajriba natijalarini oldik." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Anna", voice: "f", text: "Aziz, have you chosen a topic for the science fair yet?", tr: { ru: "Азиз, ты уже выбрал тему для научной выставки?", uz: "Aziz, ilmiy ko‘rgazma uchun mavzu tanladingmi?" } },
          { who: "Aziz", voice: "m", text: "Yes! I want to invent a device that waters plants automatically.", tr: { ru: "Да! Я хочу изобрести устройство, которое автоматически поливает растения.", uz: "Ha! O‘simliklarni avtomatik sug‘oradigan qurilma ixtiro qilmoqchiman." } },
          { who: "Anna", voice: "f", text: "Invent? I think something like that has already been invented.", tr: { ru: "Изобрести? По-моему, что-то такое уже изобрели.", uz: "Ixtiro qilish? Menimcha, shunga o‘xshash narsa allaqachon ixtiro qilingan." } },
          { who: "Aziz", voice: "m", text: "OK, I want to develop a cheaper one, then. I've done some research online, and most of them are very expensive.", tr: { ru: "Ладно, тогда я хочу разработать более дешёвое. Я поискал информацию в интернете — большинство из них очень дорогие.", uz: "Mayli, unda arzonrog‘ini ishlab chiqmoqchiman. Internetda biroz tadqiqot qildim, ularning ko‘pi juda qimmat ekan." } },
          { who: "Anna", voice: "f", text: "Good idea. How will you test it?", tr: { ru: "Хорошая идея. Как ты будешь его испытывать?", uz: "Yaxshi fikr. Uni qanday sinab ko‘rasan?" } },
          { who: "Aziz", voice: "m", text: "I'll carry out an experiment with two plants for a month: one with my device and one without it. Then I'll compare the results.", tr: { ru: "Я проведу эксперимент с двумя растениями в течение месяца: одно с моим устройством, другое без. Потом сравню результаты.", uz: "Bir oy davomida ikkita o‘simlik bilan tajriba o‘tkazaman: biri qurilmam bilan, biri usiz. Keyin natijalarni solishtiraman." } },
          { who: "Anna", voice: "f", text: "Can I use the school laboratory for my project? I want to find out which juice has the most vitamin C.", tr: { ru: "А мне можно использовать школьную лабораторию для своего проекта? Я хочу выяснить, в каком соке больше всего витамина C.", uz: "Men loyiham uchun maktab laboratoriyasidan foydalansam bo‘ladimi? Qaysi sharbatda C vitamini eng ko‘p ekanini aniqlamoqchiman." } },
          { who: "Aziz", voice: "m", text: "Ask Ms Karimova. And who knows? Maybe one of us will make a real discovery!", tr: { ru: "Спроси у госпожи Каримовой. И кто знает? Может, кто-то из нас сделает настоящее открытие!", uz: "Karimova opadan so‘ra. Kim biladi? Balki birimiz haqiqiy kashfiyot qilarmiz!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Who discovered the telephone?", right: "Who invented the telephone?",
            why: {
              en: "The telephone didn't exist before people made it, so it was invented.",
              ru: "Телефона не существовало, пока его не создали люди, поэтому invent (изобрести).",
              uz: "Telefon odamlar yaratmaguncha mavjud bo‘lmagan, shuning uchun invent (ixtiro qilmoq).",
            },
          },
          {
            wrong: "Scientists invented a new planet.", right: "Scientists discovered a new planet.",
            why: {
              en: "The planet was already there. People can only discover it.",
              ru: "Планета уже существовала. Её можно только открыть (discover).",
              uz: "Sayyora avvaldan bor edi. Uni faqat kashf etish (discover) mumkin.",
            },
          },
          {
            wrong: "She is doing researches on bees.", right: "She is doing research on bees.",
            why: {
              en: "research is uncountable in English, even though Russian says «исследования» in the plural.",
              ru: "research — неисчисляемое, хотя по-русски мы говорим «исследования» во множественном числе.",
              uz: "research ingliz tilida sanalmaydigan ot, garchi o‘zbekchada «tadqiqotlar» deyish mumkin bo‘lsa ham.",
            },
          },
          {
            wrong: "We made an experiment in class.", right: "We did an experiment in class.",
            why: {
              en: "do or carry out an experiment. Russian «сделать эксперимент» tempts you to use make.",
              ru: "do или carry out an experiment. Русское «сделать эксперимент» подталкивает к make, но так не говорят.",
              uz: "do yoki carry out an experiment. «Tajriba qilmoq» ni make bilan tarjima qilish xato.",
            },
          },
          {
            wrong: "My cousin works as a science.", right: "My cousin works as a scientist.",
            why: {
              en: "science is the subject; scientist is the person.",
              ru: "science — наука; scientist — учёный (человек).",
              uz: "science — fan; scientist — olim (shaxs).",
            },
          },
          {
            wrong: "The invent of the internet changed everything.", right: "The invention of the internet changed everything.",
            why: {
              en: "After the, you need a noun: invent (verb) → invention (noun).",
              ru: "После the нужно существительное: invent (глагол) → invention (существительное).",
              uz: "the dan keyin ot kerak: invent (fe’l) → invention (ot).",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-science-words-e1", kind: "mc", instr: CHOOSE,
          prompt: "Alexander Fleming ___ penicillin in 1928.",
          options: ["discovered", "invented"], answer: 0,
          wrong: { 1: { en: "Penicillin comes from a mould that already existed in nature.", ru: "Пенициллин получают из плесени, которая уже была в природе.", uz: "Penitsillin tabiatda avvaldan mavjud bo‘lgan mog‘ordan olinadi." } },
          hint: { en: "Did it exist before people found it?", ru: "Существовало ли это до того, как его нашли?", uz: "Odamlar topishidan oldin u mavjud edimi?" },
          why: { en: "Fleming found that a mould killed bacteria: a discovery.", ru: "Флеминг обнаружил, что плесень убивает бактерии: это открытие.", uz: "Fleming mog‘or bakteriyalarni o‘ldirishini aniqladi: bu kashfiyot." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-science-words-e2", kind: "mc", instr: CHOOSE,
          prompt: "The first bicycles were ___ in the nineteenth century.",
          options: ["invented", "discovered"], answer: 0,
          wrong: { 1: { en: "Bicycles don't grow in nature: people made them.", ru: "Велосипеды не растут в природе: их создали люди.", uz: "Velosipedlar tabiatda o‘smaydi: ularni odamlar yaratgan." } },
          hint: { en: "A machine made by people.", ru: "Машина, созданная людьми.", uz: "Odamlar yaratgan mashina." },
          why: { en: "A new machine → invented.", ru: "Новая машина → invented.", uz: "Yangi mashina → invented." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-science-words-e3", kind: "mc", instr: CHOOSE,
          prompt: "The company spent five years ___ its new electric car.",
          options: ["developing", "discovering"], answer: 0,
          wrong: { 1: { en: "A car doesn't exist in nature; you can't discover it.", ru: "Машины нет в природе, её нельзя открыть.", uz: "Mashina tabiatda yo‘q, uni kashf etib bo‘lmaydi." } },
          hint: { en: "Long work to create and improve something.", ru: "Долгая работа, чтобы создать и улучшить.", uz: "Biror narsani yaratish va yaxshilash uchun uzoq mehnat." },
          why: { en: "develop = work on something for a long time to create it or make it better.", ru: "develop = долго работать над чем-то, чтобы создать или улучшить.", uz: "develop = biror narsani yaratish yoki yaxshilash uchun uzoq ishlamoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-science-words-e4", kind: "match",
          instr: { en: "Match the verb with its noun or person.", ru: "Соедините глагол с существительным или словом-человеком.", uz: "Fe’lni oti yoki shaxsni bildiruvchi so‘z bilan moslang." },
          pairs: [
            { en: "invent (the thing)", m: { en: "invention", ru: "invention — изобретение", uz: "invention — ixtiro" } },
            { en: "invent (the person)", m: { en: "inventor", ru: "inventor — изобретатель", uz: "inventor — ixtirochi" } },
            { en: "discover", m: { en: "discovery", ru: "discovery — открытие", uz: "discovery — kashfiyot" } },
            { en: "develop", m: { en: "development", ru: "development — разработка", uz: "development — ishlab chiqish" } },
            { en: "science (the person)", m: { en: "scientist", ru: "scientist — учёный", uz: "scientist — olim" } },
          ],
          hint: { en: "-ion / -y / -ment for things, -or / -ist for people.", ru: "-ion / -y / -ment — для предметов, -or / -ist — для людей.", uz: "-ion / -y / -ment — narsalar uchun, -or / -ist — shaxslar uchun." },
          why: { en: "invention, inventor, discovery, development, scientist.", ru: "invention, inventor, discovery, development, scientist.", uz: "invention, inventor, discovery, development, scientist." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-science-words-e5", kind: "fill",
          instr: { en: "Write the correct form of the word in brackets.", ru: "Напишите правильную форму слова в скобках.", uz: "Qavs ichidagi so‘zning to‘g‘ri shaklini yozing." },
          prompt: "Fleming's ___ (discover) of penicillin saved millions of lives.",
          answer: ["discovery"],
          tr: { ru: "Открытие пенициллина Флемингом спасло миллионы жизней.", uz: "Flemingning penitsillinni kashf etishi millionlab hayotni saqlab qoldi." },
          hint: { en: "After Fleming's you need a noun.", ru: "После Fleming's нужно существительное.", uz: "Fleming's dan keyin ot kerak." },
          why: { en: "discover → discovery (noun).", ru: "discover → discovery (существительное).", uz: "discover → discovery (ot)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-science-words-e6", kind: "fill",
          instr: { en: "Write the correct form of the word in brackets.", ru: "Напишите правильную форму слова в скобках.", uz: "Qavs ichidagi so‘zning to‘g‘ri shaklini yozing." },
          prompt: "The wheel is one of the most important ___ (invent) in history.",
          answer: ["inventions"],
          tr: { ru: "Колесо — одно из самых важных изобретений в истории.", uz: "G‘ildirak tarixdagi eng muhim ixtirolardan biri." },
          hint: { en: "one of the … + plural noun.", ru: "one of the … + существительное во множественном числе.", uz: "one of the … + ko‘plikdagi ot." },
          why: { en: "invent → invention; one of the most important inventions (plural).", ru: "invent → invention; one of the most important inventions (множественное число).", uz: "invent → invention; one of the most important inventions (ko‘plik)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-science-words-e7", kind: "fill",
          instr: { en: "Complete with a verb that goes with experiment (past simple).", ru: "Дополните глаголом, который сочетается с experiment (в Past Simple).", uz: "experiment so‘zi bilan birikadigan fe’l bilan to‘ldiring (Past Simple)." },
          prompt: "We ___ an interesting experiment in our chemistry lesson yesterday.",
          answer: ["did", "carried out", "conducted", "performed", "ran"],
          tr: { ru: "Вчера на уроке химии мы провели интересный опыт.", uz: "Kecha kimyo darsida qiziqarli tajriba o‘tkazdik." },
          hint: { en: "NOT made.", ru: "НЕ made.", uz: "made EMAS." },
          why: { en: "We do or carry out an experiment: did / carried out.", ru: "Эксперимент «делают» с do или carry out: did / carried out.", uz: "Tajriba do yoki carry out bilan ishlatiladi: did / carried out." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-science-words-e8", kind: "fill", instr: FILL_VERB,
          prompt: "The remains of Ulugh Beg's observatory ___ (discover) by archaeologists in 1908.",
          answer: ["were discovered"],
          tr: { ru: "Остатки обсерватории Улугбека обнаружили археологи в 1908 году.", uz: "Ulug‘bek rasadxonasining qoldiqlari 1908-yilda arxeologlar tomonidan topilgan." },
          hint: { en: "Past passive. remains = plural.", ru: "Пассив в прошедшем времени. remains — множественное число.", uz: "O‘tgan zamon majhul nisbati. remains — ko‘plik." },
          why: { en: "The remains (plural) + past passive: were discovered.", ru: "The remains (множественное число) + пассив Past Simple: were discovered.", uz: "The remains (ko‘plik) + Past Simple majhul nisbat: were discovered." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-science-words-e9", kind: "match",
          instr: { en: "Match the words with their meanings.", ru: "Соедините слова с их значениями.", uz: "So‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "device", m: { en: "a small machine for a special job", ru: "небольшой прибор для определённой задачи", uz: "muayyan vazifa uchun kichik moslama" } },
            { en: "breakthrough", m: { en: "a sudden important success", ru: "внезапный важный успех", uz: "to‘satdan kelgan muhim muvaffaqiyat" } },
            { en: "laboratory", m: { en: "a room where scientists work", ru: "помещение, где работают учёные", uz: "olimlar ishlaydigan xona" } },
            { en: "patent", m: { en: "the right to be the only seller of an invention", ru: "право быть единственным продавцом изобретения", uz: "ixtironing yagona sotuvchisi bo‘lish huquqi" } },
            { en: "result", m: { en: "what you learn at the end of a test", ru: "то, что вы узнаёте в конце проверки", uz: "sinov oxirida bilib olinadigan narsa" } },
          ],
          hint: { en: "Look back at the vocabulary list if you need to.", ru: "Если нужно, вернитесь к списку слов.", uz: "Kerak bo‘lsa, so‘zlar ro‘yxatiga qayting." },
          why: { en: "device = a machine for a special job; breakthrough = a big, sudden success; laboratory = where scientists work; patent = the right to sell an invention; result = what a test shows.", ru: "device — прибор; breakthrough — прорыв; laboratory — лаборатория; patent — патент; result — результат.", uz: "device — qurilma; breakthrough — katta yutuq; laboratory — laboratoriya; patent — patent; result — natija." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-science-words-e10", kind: "order", instr: ORDER_Q,
          words: ["What", "was", "discovered", "in", "1928?"],
          tr: { ru: "Что открыли в 1928 году?", uz: "1928-yilda nima kashf etilgan?" },
          hint: { en: "What is the subject: What + was + V3?", ru: "What здесь подлежащее: What + was + V3?", uz: "What bu yerda ega: What + was + V3?" },
          why: { en: "What was discovered in 1928? — Penicillin.", ru: "What was discovered in 1928? — Пенициллин.", uz: "What was discovered in 1928? — Penitsillin." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-science-words-e11", kind: "order", instr: ORDER_Q,
          words: ["Why", "is", "more", "research", "needed?"],
          extra: ["researches"],
          tr: { ru: "Почему нужно больше исследований?", uz: "Nega ko‘proq tadqiqot kerak?" },
          hint: { en: "research is uncountable: no -s.", ru: "research — неисчисляемое: без -s.", uz: "research sanalmaydigan ot: -s qo‘shilmaydi." },
          why: { en: "Why + is + subject + V3? research is uncountable, so more research (not researches) and is.", ru: "Why + is + подлежащее + V3? research — неисчисляемое, поэтому more research (не researches) и is.", uz: "Why + is + ega + V3? research sanalmaydigan ot, shuning uchun more research (researches emas) va is." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-science-words-e12", kind: "fix", instr: FIX,
          sentence: "Scientists invented a new planet near a distant star.", at: 1, answer: ["discovered", "found"],
          hint: { en: "Was the planet there before?", ru: "Планета была там и раньше?", uz: "Sayyora oldin ham o‘sha yerda edimi?" },
          why: { en: "The planet already existed: discovered.", ru: "Планета уже существовала: discovered.", uz: "Sayyora avvaldan mavjud edi: discovered." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-science-words-e13", kind: "fix", instr: FIX,
          sentence: "She has done a lot of researches on water pollution.", at: 6, answer: ["research"],
          hint: { en: "Is research countable?", ru: "research — исчисляемое?", uz: "research sanaladigan otmi?" },
          why: { en: "research is uncountable: a lot of research.", ru: "research — неисчисляемое: a lot of research.", uz: "research sanalmaydigan ot: a lot of research." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-science-words-e14", kind: "fix", instr: FIX,
          sentence: "My cousin works as a science in a big laboratory.", at: 5, answer: ["scientist"],
          hint: { en: "a person, not a subject", ru: "человек, а не наука", uz: "fan emas, shaxs" },
          why: { en: "works as a + job: scientist.", ru: "works as a + профессия: scientist.", uz: "works as a + kasb: scientist." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-science-words-e15", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "Fleming discovered penicillin.",
            "Who discovered the telephone?",
            "They are doing research on bees.",
            "The engineers developed a new device.",
            "Scientists invented a new kind of frog in the rainforest.",
          ],
          answer: [0, 2, 3],
          hint: { en: "Check invent / discover and research.", ru: "Проверьте invent / discover и research.", uz: "invent / discover va research ni tekshiring." },
          why: {
            en: "1, 3 and 4 are correct. 2: the telephone was invented. 5: the frog already existed, so it was discovered.",
            ru: "Верны 1, 3 и 4. 2: телефон изобрели (invented). 5: лягушка уже существовала, её открыли (discovered).",
            uz: "1, 3 va 4 to‘g‘ri. 2: telefon ixtiro qilingan (invented). 5: baqa avvaldan bor edi, u kashf etilgan (discovered).",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-science-words-e16", kind: "listen", instr: LISTEN,
          say: "Our science teacher said the experiment was a success. The results will be published next month.",
          prompt: "What will happen next month?",
          options: ["The results will be published.", "The experiment will start.", "The teacher will do a new test."], answer: 0,
          hint: { en: "Listen for will be + V3.", ru: "Слушайте will be + V3.", uz: "will be + V3 ga quloq soling." },
          why: { en: "The results will be published next month.", ru: "Результаты опубликуют в следующем месяце.", uz: "Natijalar keyingi oy e’lon qilinadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-science-words-e17", kind: "listen", instr: LISTEN,
          say: "Ibn Sina was born near Bukhara more than a thousand years ago. His famous book on medicine was used by doctors for centuries.",
          prompt: "What was Ibn Sina's famous book about?",
          options: ["medicine", "the stars", "maths"], answer: 0,
          wrong: { 1: { en: "The stars were Ulugh Beg's subject.", ru: "Звёздами занимался Улугбек.", uz: "Yulduzlarni Ulug‘bek o‘rgangan." } },
          hint: { en: "Listen for his famous book on…", ru: "Слушайте his famous book on…", uz: "his famous book on… ga quloq soling." },
          why: { en: "His famous book on medicine was used by doctors for centuries.", ru: "Его знаменитой книгой о медицине врачи пользовались веками.", uz: "Uning tibbiyot haqidagi mashhur kitobidan shifokorlar asrlar davomida foydalangan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-science-words-e18", kind: "dict", instr: DICT,
          say: "Penicillin was discovered by accident.",
          answer: ["Penicillin was discovered by accident."],
          hint: { en: "Five words. Passive + by accident.", ru: "Пять слов. Пассив + by accident.", uz: "Besh so‘z. Majhul nisbat + by accident." },
          why: { en: "was discovered (past passive) + by accident (without planning).", ru: "was discovered (пассив в прошедшем) + by accident (случайно).", uz: "was discovered (o‘tgan zamon majhul nisbati) + by accident (tasodifan)." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "You are presenting your project at a school science fair. Read the part “You” aloud to the judge. Then present your own idea for an invention in the same way.",
          ru: "Вы представляете свой проект на школьной научной выставке. Прочитайте вслух реплики «You» для члена жюри. Затем так же представьте свою идею изобретения.",
          uz: "Siz maktab ilmiy ko‘rgazmasida loyihangizni taqdim etyapsiz. «You» qismini hakamga ovoz chiqarib o‘qing. Keyin o‘z ixtiro g‘oyangizni ham xuddi shunday taqdim eting.",
        },
        lines: [
          { who: "Judge", voice: "f2", text: "Hello! Tell me about your project.", tr: { ru: "Здравствуйте! Расскажите о своём проекте.", uz: "Salom! Loyihangiz haqida gapirib bering." } },
          { who: "You", voice: "m", text: "I've developed a cheap device that waters plants automatically.", tr: { ru: "Я разработал дешёвое устройство, которое автоматически поливает растения.", uz: "Men o‘simliklarni avtomatik sug‘oradigan arzon qurilma ishlab chiqdim." } },
          { who: "Judge", voice: "f2", text: "Interesting! How did you test it?", tr: { ru: "Интересно! Как вы его испытывали?", uz: "Qiziq! Uni qanday sinab ko‘rdingiz?" } },
          { who: "You", voice: "m", text: "I carried out an experiment with two plants for a month. One was watered by my device, and the other wasn't.", tr: { ru: "Я провёл эксперимент с двумя растениями в течение месяца. Одно поливало моё устройство, а другое нет.", uz: "Bir oy davomida ikkita o‘simlik bilan tajriba o‘tkazdim. Birini qurilmam sug‘ordi, ikkinchisini esa yo‘q." } },
          { who: "Judge", voice: "f2", text: "And what were the results?", tr: { ru: "И какие получились результаты?", uz: "Natijalar qanday bo‘ldi?" } },
          { who: "You", voice: "m", text: "The first plant grew much faster. Next, I want to do more research and make the device even cheaper.", tr: { ru: "Первое растение росло гораздо быстрее. Дальше я хочу провести ещё исследования и сделать устройство ещё дешевле.", uz: "Birinchi o‘simlik ancha tez o‘sdi. Keyin yana tadqiqot qilib, qurilmani yanada arzonlashtirmoqchiman." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write a short profile (100–140 words) of a scientist, inventor or discovery that you find interesting. It can be from Uzbekistan's history (Ulugh Beg, Ibn Sina, Al-Khwarizmi) or from anywhere in the world. Use at least six words from this lesson and at least two passive sentences.",
          ru: "Напишите короткий очерк (100–140 слов) об учёном, изобретателе или открытии, которое вам интересно. Это может быть кто-то из истории Узбекистана (Улугбек, Ибн Сина, аль-Хорезми) или из любой другой страны. Используйте минимум шесть слов из урока и минимум два пассивных предложения.",
          uz: "O‘zingizga qiziq bo‘lgan olim, ixtirochi yoki kashfiyot haqida qisqa ocherk yozing (100–140 so‘z). Bu O‘zbekiston tarixidan (Ulug‘bek, Ibn Sino, al-Xorazmiy) yoki dunyoning istalgan joyidan bo‘lishi mumkin. Darsdagi kamida oltita so‘zdan va kamida ikkita majhul nisbatli gapdan foydalaning.",
        },
        tips: [
          { en: "Check invent / discover / develop: was it made by people, or did it exist already?", ru: "Проверьте invent / discover / develop: это создали люди или оно уже существовало?", uz: "invent / discover / develop ni tekshiring: buni odamlar yaratganmi yoki u avvaldan mavjud edimi?" },
          { en: "Use collocations: carry out research, make a discovery, get results.", ru: "Используйте сочетания: carry out research, make a discovery, get results.", uz: "Birikmalardan foydalaning: carry out research, make a discovery, get results." },
          { en: "Keep facts general if you are not sure of an exact date.", ru: "Если вы не уверены в точной дате, пишите обобщённо.", uz: "Aniq sanaga ishonchingiz komil bo‘lmasa, umumiyroq yozing." },
        ],
        model: "Ulugh Beg was the ruler of Samarkand in the fifteenth century, but he is remembered today as a great scientist. He was very interested in astronomy, so in the 1420s a huge observatory was built in Samarkand. There, he and other scientists carried out careful research on the stars for many years. They did not have telescopes, but their instruments were so large and accurate that their results were excellent. Ulugh Beg made a famous catalogue of more than a thousand stars, and his work was later studied by scientists in Europe. After his death, the observatory was destroyed, and for a long time nobody knew exactly where it was. In 1908, its remains were discovered by an archaeologist. For me, this discovery shows that great science was developed in our country centuries ago.",
        modelTr: {
          ru: "Улугбек был правителем Самарканда в пятнадцатом веке, но сегодня его помнят как великого учёного. Он очень интересовался астрономией, поэтому в 1420-х годах в Самарканде построили огромную обсерваторию. Там он и другие учёные много лет тщательно изучали звёзды. У них не было телескопов, но их инструменты были такими большими и точными, что результаты получились превосходными. Улугбек составил знаменитый каталог более чем тысячи звёзд, и позже его труд изучали учёные в Европе. После его смерти обсерваторию разрушили, и долгое время никто точно не знал, где она находилась. В 1908 году её остатки обнаружил археолог. Для меня это открытие показывает, что великая наука развивалась в нашей стране ещё много веков назад.",
          uz: "Ulug‘bek o‘n beshinchi asrda Samarqand hukmdori bo‘lgan, ammo bugun u buyuk olim sifatida eslanadi. U astronomiyaga juda qiziqqan, shuning uchun 1420-yillarda Samarqandda ulkan rasadxona qurilgan. U yerda u va boshqa olimlar ko‘p yillar davomida yulduzlarni puxta tadqiq qilishgan. Ularda teleskop bo‘lmagan, lekin asboblari shunchalik katta va aniq ediki, natijalari a’lo darajada bo‘lgan. Ulug‘bek mingdan ortiq yulduzning mashhur jadvalini tuzgan va keyinchalik uning ishini Yevropa olimlari o‘rgangan. Uning vafotidan keyin rasadxona vayron qilingan va uzoq vaqt hech kim uning aniq qayerdaligini bilmagan. 1908-yilda uning qoldiqlarini bir arxeolog topgan. Men uchun bu kashfiyot yurtimizda asrlar oldin buyuk fan rivojlanganini ko‘rsatadi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-science-words-q1", kind: "mc", instr: CHOOSE,
        prompt: "Scientists have ___ ice on Mars.",
        options: ["discovered", "invented", "developed"], answer: 0,
        hint: { en: "The ice was already there.", ru: "Лёд там уже был.", uz: "Muz u yerda avvaldan bor edi." },
        why: { en: "Something that already exists is discovered.", ru: "То, что уже существует, открывают (discover).", uz: "Avvaldan mavjud narsa kashf etiladi (discover)." },
      },
      {
        id: "b1-science-words-q2", kind: "fill",
        instr: { en: "Complete with one word from the lesson.", ru: "Дополните одним словом из урока.", uz: "Darsdagi bitta so‘z bilan to‘ldiring." },
        prompt: "A smartwatch is a small ___ that you wear on your wrist.",
        answer: ["device", "gadget"],
        tr: { ru: "Смарт-часы — это небольшое устройство, которое носят на запястье.", uz: "Aqlli soat — bilakka taqiladigan kichik qurilma." },
        hint: { en: "a small machine for a special job", ru: "небольшой прибор для определённой задачи", uz: "muayyan vazifa uchun kichik moslama" },
        why: { en: "device = a small machine or tool made for a special job.", ru: "device — небольшой прибор или инструмент для определённой задачи.", uz: "device — muayyan vazifa uchun yasalgan kichik asbob yoki moslama." },
      },
      {
        id: "b1-science-words-q3", kind: "fix", instr: FIX,
        sentence: "The invent of the printing press changed the world.", at: 1, answer: ["invention"],
        hint: { en: "After the you need a noun.", ru: "После the нужно существительное.", uz: "the dan keyin ot kerak." },
        why: { en: "invent (verb) → invention (noun).", ru: "invent (глагол) → invention (существительное).", uz: "invent (fe’l) → invention (ot)." },
      },
      {
        id: "b1-science-words-q4", kind: "order", instr: ORDER_Q,
        words: ["Where", "was", "penicillin", "discovered?"],
        tr: { ru: "Где был открыт пенициллин?", uz: "Penitsillin qayerda kashf etilgan?" },
        hint: { en: "Where + was + subject + V3?", ru: "Where + was + подлежащее + V3?", uz: "Where + was + ega + V3?" },
        why: { en: "Past passive question: Where was penicillin discovered? (In a London hospital laboratory.)", ru: "Вопрос в пассиве Past Simple: Where was penicillin discovered? (В лаборатории лондонской больницы.)", uz: "Past Simple majhul so‘roq gapi: Where was penicillin discovered? (London kasalxonasining laboratoriyasida.)" },
      },
      {
        id: "b1-science-words-q5", kind: "mc",
        instr: { en: "Which word matches the meaning?", ru: "Какое слово соответствует значению?", uz: "Qaysi so‘z ma’noga mos keladi?" },
        prompt: "a sudden, important success after a lot of work",
        options: ["breakthrough", "patent", "laboratory"], answer: 0,
        hint: { en: "break + through", ru: "break (прорвать) + through (сквозь)", uz: "break (yorib) + through (o‘tmoq)" },
        why: { en: "breakthrough = a sudden important discovery or success.", ru: "breakthrough — прорыв, внезапный важный успех.", uz: "breakthrough — to‘satdan kelgan muhim yutuq." },
      },
    ],
  },
];
