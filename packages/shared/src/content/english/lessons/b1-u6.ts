/* English Academy · unit b1-u6 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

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
];
