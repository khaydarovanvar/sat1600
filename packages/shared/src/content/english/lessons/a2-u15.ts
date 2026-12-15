/* English Academy · unit a2-u15 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a2-festivals", level: "a2", unit: "a2-u15", title: "Celebrations and festivals",
    mins: 15, skills: ["vocabulary", "reading", "speaking"],
    goal: {
      en: "You will be able to talk about festivals and family celebrations (Navruz, Independence Day, New Year, Hayit, birthdays and weddings), use words like celebrate, decorate, invite, guest and present, and use on, in and at with dates and holidays.",
      ru: "Вы сможете рассказывать о праздниках и семейных торжествах (Навруз, День независимости, Новый год, Хайит, дни рождения и свадьбы), использовать слова celebrate, decorate, invite, guest, present и правильно ставить on, in и at с датами и праздниками.",
      uz: "Siz bayramlar va oilaviy tantanalar (Navro‘z, Mustaqillik kuni, Yangi yil, Hayit, tug‘ilgan kun va to‘ylar) haqida gapira olasiz, celebrate, decorate, invite, guest, present kabi so‘zlarni ishlata olasiz hamda sana va bayramlar bilan on, in va at ni to‘g‘ri qo‘ya olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Words for celebrations", ru: "Слова о праздниках", uz: "Bayram haqidagi so‘zlar" },
        body: {
          en: "A festival or a celebration is a special day or time when people are happy together. We celebrate (verb) a birthday, a wedding or a holiday; the noun is a celebration. Before a party we invite guests and decorate the house. Guests usually bring presents (or gifts). At night people often watch fireworks. Traditional means old and typical of a country or a family: sumalak is a traditional Navruz dish. A public holiday is a day when people don't go to work or school.",
          ru: "Festival или celebration — это особый день или время, когда люди радуются вместе. Мы celebrate (глагол — праздновать) день рождения, свадьбу или праздник; существительное — celebration (празднование). Перед праздником мы invite guests (приглашаем гостей) и decorate (украшаем) дом. Гости обычно приносят presents или gifts (подарки). Вечером люди часто смотрят fireworks (фейерверк). Traditional — традиционный, старый и типичный для страны или семьи: сумаляк — traditional блюдо на Навруз. Public holiday — официальный выходной день, когда не работают и не учатся.",
          uz: "Festival yoki celebration — odamlar birga xursand bo‘ladigan alohida kun yoki vaqt. Biz tug‘ilgan kun, to‘y yoki bayramni celebrate qilamiz (fe’l — nishonlamoq); ot shakli — celebration (bayram, nishonlash). Bayramdan oldin guests (mehmonlar)ni invite qilamiz (taklif qilamiz) va uyni decorate qilamiz (bezatamiz). Mehmonlar odatda presents yoki gifts (sovg‘alar) olib kelishadi. Kechasi odamlar ko‘pincha fireworks (mushak, salyut) tomosha qilishadi. Traditional — an’anaviy, ya’ni eski va xalq yoki oilaga xos: sumalak — Navro‘zning traditional taomi. Public holiday — ishga ham, o‘qishga ham borilmaydigan rasmiy dam olish kuni.",
        },
        rules: [
          { en: "celebrate + the day, with no preposition: We celebrate Navruz. We celebrated my birthday at home. (NOT celebrate with my birthday)", ru: "celebrate + праздник, без предлога: We celebrate Navruz. We celebrated my birthday at home. (НЕ celebrate with my birthday)", uz: "celebrate + bayram, predlogsiz: We celebrate Navruz. We celebrated my birthday at home. (celebrate with my birthday — XATO)" },
          { en: "invite + person + to + event: They invited us to the wedding.", ru: "invite + человек + to + событие: They invited us to the wedding.", uz: "invite + kishi + to + tadbir: They invited us to the wedding." },
          { en: "Greetings: Happy birthday! · Happy New Year! · Happy Navruz! · Eid Mubarak! (Hayit muborak!) · Congratulations on your wedding!", ru: "Поздравления: Happy birthday! · Happy New Year! · Happy Navruz! · Eid Mubarak! (Hayit muborak!) · Congratulations on your wedding!", uz: "Tabriklar: Happy birthday! · Happy New Year! · Happy Navruz! · Eid Mubarak! (Hayit muborak!) · Congratulations on your wedding!" },
          { en: "present = gift. Present is more common when you speak; gift is a little more formal.", ru: "present = gift (подарок). В разговоре чаще говорят present; gift звучит чуть официальнее.", uz: "present = gift (sovg‘a). Og‘zaki nutqda present ko‘proq ishlatiladi; gift biroz rasmiyroq." },
        ],
        pattern: "celebrate + holiday · invite + person + to + event · give + person + a present",
      },
      {
        t: "explain",
        head: { en: "on, in, at with dates and holidays", ru: "on, in, at с датами и праздниками", uz: "Sana va bayramlar bilan on, in, at" },
        body: {
          en: "Use on with a day or a date: on 21 March, on 1 September, on my birthday, on New Year's Eve. Use in with a month, a season or a year: in March, in spring, in 1991. Use at with a holiday period (British English) and with clock times: at New Year, at midnight, at the weekend. We write 21 March, but we say “the twenty-first of March”. We use ordinal numbers: first, second, third, twenty-first. With next, last, this and every there is no preposition: next Navruz, every year. Hayit (Eid) has no fixed date: it changes every year.",
          ru: "On ставится с днём или датой: on 21 March, on 1 September, on my birthday, on New Year's Eve. In — с месяцем, временем года или годом: in March, in spring, in 1991. At — с праздничным периодом (в британском английском) и с временем на часах: at New Year, at midnight, at the weekend. Пишем 21 March, а говорим «the twenty-first of March» — с порядковыми числительными: first, second, third, twenty-first. Перед next, last, this и every предлог не нужен: next Navruz, every year. У Хайита нет постоянной даты — она меняется каждый год.",
          uz: "On kun yoki sana bilan keladi: on 21 March, on 1 September, on my birthday, on New Year's Eve. In — oy, fasl yoki yil bilan: in March, in spring, in 1991. At — bayram davri (Britaniya inglizchasida) va soat bilan: at New Year, at midnight, at the weekend. Yozishda 21 March, aytishda esa “the twenty-first of March” deymiz — tartib sonlar bilan: first, second, third, twenty-first. next, last, this va every oldidan predlog qo‘yilmaydi: next Navruz, every year. Hayitning doimiy sanasi yo‘q — u har yili o‘zgaradi.",
        },
        rules: [
          { en: "on + day / date: on 21 March · on 1 September · on my birthday · on New Year's Day", ru: "on + день / дата: on 21 March · on 1 September · on my birthday · on New Year's Day", uz: "on + kun / sana: on 21 March · on 1 September · on my birthday · on New Year's Day" },
          { en: "in + month / season / year: in March · in summer · in 1991", ru: "in + месяц / время года / год: in March · in summer · in 1991", uz: "in + oy / fasl / yil: in March · in summer · in 1991" },
          { en: "at + holiday period / clock time: at New Year · at midnight · at the weekend", ru: "at + праздничный период / время: at New Year · at midnight · at the weekend", uz: "at + bayram davri / soat: at New Year · at midnight · at the weekend" },
          { en: "Say dates with ordinal numbers: 21 March = the twenty-first of March; 1 September = the first of September.", ru: "Даты произносим с порядковыми числительными: 21 March = the twenty-first of March; 1 September = the first of September.", uz: "Sanalarni tartib sonlar bilan aytamiz: 21 March = the twenty-first of March; 1 September = the first of September." },
          { en: "No preposition before next / last / this / every: Next Navruz I'll be in Samarkand. (NOT On next Navruz)", ru: "Без предлога перед next / last / this / every: Next Navruz I'll be in Samarkand. (НЕ On next Navruz)", uz: "next / last / this / every oldidan predlog yo‘q: Next Navruz I'll be in Samarkand. (On next Navruz — XATO)" },
        ],
        pattern: "on + date / day · in + month / season / year · at + New Year / midnight",
      },
      {
        t: "examples",
        items: [
          {
            en: "We celebrate Navruz on 21 March.", tr: { ru: "Мы празднуем Навруз 21 марта.", uz: "Biz Navro‘zni 21-martda nishonlaymiz." }, hl: "on 21 March",
            note: { en: "Say: on the twenty-first of March.", ru: "Произносим: on the twenty-first of March.", uz: "Aytilishi: on the twenty-first of March." },
          },
          { en: "Independence Day in Uzbekistan is on 1 September.", tr: { ru: "День независимости в Узбекистане — 1 сентября.", uz: "O‘zbekistonda Mustaqillik kuni 1-sentyabrda." }, hl: "on 1 September" },
          { en: "People decorate the streets with flags and lights.", tr: { ru: "Люди украшают улицы флагами и огнями.", uz: "Odamlar ko‘chalarni bayroqlar va chiroqlar bilan bezatishadi." }, hl: "decorate" },
          { en: "My grandmother cooks sumalak all night before Navruz.", tr: { ru: "Моя бабушка всю ночь перед Наврузом варит сумаляк.", uz: "Buvim Navro‘z oldidan tun bo‘yi sumalak pishiradi." }, hl: "sumalak" },
          { en: "We invited two hundred guests to my sister's wedding.", tr: { ru: "Мы пригласили двести гостей на свадьбу сестры.", uz: "Opamning to‘yiga ikki yuzta mehmon taklif qildik." }, hl: "invited two hundred guests to" },
          {
            en: "At New Year we watch the fireworks from our balcony.", tr: { ru: "На Новый год мы смотрим фейерверк с нашего балкона.", uz: "Yangi yilda biz mushakbozlikni balkonimizdan tomosha qilamiz." }, hl: "At New Year",
            note: { en: "at New Year = the holiday time. But: on New Year's Day / on New Year's Eve (one day).", ru: "at New Year — праздничное время. Но: on New Year's Day / on New Year's Eve (конкретный день).", uz: "at New Year — bayram vaqti. Lekin: on New Year's Day / on New Year's Eve (aniq bir kun)." },
          },
          { en: "On the first day of Hayit, families visit their relatives.", tr: { ru: "В первый день Хайита семьи ходят в гости к родственникам.", uz: "Hayitning birinchi kuni oilalar qarindoshlarini ziyorat qilishadi." }, hl: "On the first day" },
          { en: "What did you get for your birthday? — A new phone!", tr: { ru: "Что тебе подарили на день рождения? — Новый телефон!", uz: "Tug‘ilgan kuningga nima sovg‘a qilishdi? — Yangi telefon!" }, hl: "for your birthday" },
          { en: "Happy birthday, Timur! This present is for you.", tr: { ru: "С днём рождения, Тимур! Этот подарок — тебе.", uz: "Tug‘ilgan kuning bilan, Temur! Bu sovg‘a senga." }, hl: "Happy birthday" },
          {
            en: "Congratulations on your wedding!", tr: { ru: "Поздравляю со свадьбой!", uz: "To‘yingiz muborak bo‘lsin!" }, hl: "Congratulations on",
            note: { en: "Congratulations ON something — not “with”.", ru: "Congratulations ON что-то — не «with», хотя по-русски «поздравляю С…».", uz: "Congratulations ON nimadir — “with” emas." },
          },
          { en: "In spring there are many traditional festivals in Uzbekistan.", tr: { ru: "Весной в Узбекистане много традиционных праздников.", uz: "Bahorda O‘zbekistonda ko‘plab an’anaviy bayramlar bo‘ladi." }, hl: "traditional festivals" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "celebrate", ipa: "/ˈsel.ə.breɪt/", pos: "verb", def: { en: "to do something special and happy for an important day", ru: "отмечать важный день чем-то особенным и радостным", uz: "muhim kunni alohida va quvnoq tarzda o‘tkazmoq" }, tr: { ru: "праздновать, отмечать", uz: "nishonlamoq" }, ex: "How do you celebrate New Year in your family?", exTr: { ru: "Как вы отмечаете Новый год в вашей семье?", uz: "Oilangizda Yangi yilni qanday nishonlaysiz?" } },
          { w: "celebration", ipa: "/ˌsel.əˈbreɪ.ʃən/", pos: "noun", def: { en: "a party or event for a special day", ru: "праздник, торжество в честь особого дня", uz: "alohida kun sharafiga o‘tkaziladigan tadbir" }, tr: { ru: "празднование", uz: "bayram, tantana" }, ex: "The celebration lasted three days.", exTr: { ru: "Празднование длилось три дня.", uz: "Bayram uch kun davom etdi." } },
          { w: "festival", ipa: "/ˈfes.tɪ.vəl/", pos: "noun", def: { en: "a special day or several days with music, food and events", ru: "праздник или несколько дней с музыкой, едой и мероприятиями", uz: "musiqa, taom va tadbirlar bo‘ladigan bir yoki bir necha kunlik bayram" }, tr: { ru: "праздник, фестиваль", uz: "bayram, festival" }, ex: "Navruz is the biggest festival of the year.", exTr: { ru: "Навруз — самый большой праздник года.", uz: "Navro‘z — yilning eng katta bayrami." } },
          { w: "public holiday", ipa: "/ˌpʌb.lɪk ˈhɒl.ə.deɪ/", pos: "noun", def: { en: "a day when most people don't go to work or school", ru: "день, когда большинство людей не работает и не учится", uz: "ko‘pchilik ishga ham, o‘qishga ham bormaydigan kun" }, tr: { ru: "официальный выходной", uz: "rasmiy dam olish kuni" }, ex: "1 September is a public holiday in Uzbekistan.", exTr: { ru: "1 сентября — официальный выходной в Узбекистане.", uz: "1-sentyabr O‘zbekistonda rasmiy dam olish kuni." } },
          { w: "decorate", ipa: "/ˈdek.ə.reɪt/", pos: "verb", def: { en: "to make a place beautiful with flowers, lights, balloons and so on", ru: "делать место красивым с помощью цветов, огней, шаров и т. д.", uz: "joyni gullar, chiroqlar, sharlar va hokazo bilan chiroyli qilmoq" }, tr: { ru: "украшать", uz: "bezatmoq" }, ex: "We decorated the room with balloons.", exTr: { ru: "Мы украсили комнату шарами.", uz: "Biz xonani sharlar bilan bezatdik." } },
          { w: "invite", ipa: "/ɪnˈvaɪt/", pos: "verb", def: { en: "to ask someone to come to a party or an event", ru: "попросить кого-то прийти на праздник или мероприятие", uz: "kimnidir bayram yoki tadbirga kelishga chaqirmoq" }, tr: { ru: "приглашать", uz: "taklif qilmoq" }, ex: "Madina invited me to her birthday party.", exTr: { ru: "Мадина пригласила меня на свой день рождения.", uz: "Madina meni tug‘ilgan kuniga taklif qildi." } },
          { w: "guest", ipa: "/ɡest/", pos: "noun", def: { en: "a person you invite to your home or to a party", ru: "человек, которого вы приглашаете домой или на праздник", uz: "uyingizga yoki bayramga taklif qilgan odamingiz" }, tr: { ru: "гость", uz: "mehmon" }, ex: "We had fifteen guests at dinner.", exTr: { ru: "У нас на ужине было пятнадцать гостей.", uz: "Kechki ovqatda o‘n beshta mehmonimiz bor edi." } },
          { w: "present", ipa: "/ˈprez.ənt/", pos: "noun", def: { en: "something you give to a person on a special day (= gift)", ru: "то, что дарят человеку в особый день (= gift)", uz: "alohida kunda kishiga beriladigan narsa (= gift)" }, tr: { ru: "подарок", uz: "sovg‘a" }, ex: "I bought a present for my mum.", exTr: { ru: "Я купил подарок для мамы.", uz: "Men onamga sovg‘a sotib oldim." } },
          { w: "gift", ipa: "/ɡɪft/", pos: "noun", def: { en: "a present; a slightly more formal word", ru: "подарок; чуть более официальное слово", uz: "sovg‘a; biroz rasmiyroq so‘z" }, tr: { ru: "подарок", uz: "sovg‘a, tuhfa" }, ex: "The guests brought gifts for the baby.", exTr: { ru: "Гости принесли подарки для малыша.", uz: "Mehmonlar chaqaloqqa sovg‘alar olib kelishdi." } },
          { w: "fireworks", ipa: "/ˈfaɪə.wɜːks/", pos: "noun", def: { en: "bright colours and loud bangs in the night sky", ru: "яркие огни и громкие хлопки в ночном небе", uz: "tungi osmondagi yorqin ranglar va baland gumburlashlar" }, tr: { ru: "фейерверк, салют", uz: "mushakbozlik, salyut" }, ex: "There are fireworks over Tashkent on Independence Day.", exTr: { ru: "В День независимости над Ташкентом бывает салют.", uz: "Mustaqillik kuni Toshkent osmonida mushakbozlik bo‘ladi." } },
          { w: "traditional", ipa: "/trəˈdɪʃ.ən.əl/", pos: "adjective", def: { en: "old and typical of a country or a family", ru: "старый и типичный для страны или семьи", uz: "eski va biror xalq yoki oilaga xos" }, tr: { ru: "традиционный", uz: "an’anaviy" }, ex: "She wore a traditional atlas dress.", exTr: { ru: "Она надела традиционное платье из атласа.", uz: "U an’anaviy atlas ko‘ylak kiydi." } },
          { w: "sumalak", ipa: "/sʊ.məˈlɑːk/", pos: "noun", def: { en: "a sweet brown dish from young wheat, cooked for Navruz", ru: "сладкое коричневое блюдо из проросшей пшеницы, которое готовят на Навруз", uz: "unib chiqqan bug‘doydan Navro‘zga pishiriladigan shirin jigarrang taom" }, tr: { ru: "сумаляк", uz: "sumalak" }, ex: "We cook sumalak in a very big pot.", exTr: { ru: "Мы варим сумаляк в очень большом казане.", uz: "Biz sumalakni juda katta qozonda pishiramiz." } },
          { w: "wedding", ipa: "/ˈwed.ɪŋ/", pos: "noun", def: { en: "the day and party when two people get married", ru: "день и праздник, когда двое вступают в брак", uz: "ikki kishi turmush quradigan kun va bazm" }, tr: { ru: "свадьба", uz: "to‘y" }, ex: "Uzbek weddings are often very big.", exTr: { ru: "Узбекские свадьбы часто очень большие.", uz: "O‘zbek to‘ylari ko‘pincha juda katta bo‘ladi." } },
          { w: "congratulations", ipa: "/kənˌɡrætʃ.əˈleɪ.ʃənz/", pos: "phrase", def: { en: "what you say when someone has good news (a wedding, a baby, a good exam)", ru: "то, что говорят, когда у человека хорошая новость (свадьба, ребёнок, хороший экзамен)", uz: "kishida yaxshi yangilik bo‘lganda aytiladigan so‘z (to‘y, farzand, yaxshi imtihon)" }, tr: { ru: "поздравляю!", uz: "tabriklayman!" }, ex: "Congratulations on your new baby!", exTr: { ru: "Поздравляю с рождением малыша!", uz: "Farzandingiz muborak bo‘lsin!" } },
        ],
      },
      {
        t: "reading",
        title: "Navruz in our mahalla",
        text: "My name is Dilnoza and I live in Samarkand. My favourite celebration is Navruz, the spring festival. We celebrate it on 21 March, and it is a public holiday in Uzbekistan. A week before Navruz, everybody in our mahalla cleans their house, and we decorate the streets with flowers and flags. The night before the holiday, the women cook sumalak in a very big pot. They cook it for many hours, and they sing and tell stories all night. In the morning we invite our neighbours and give everyone a bowl of sumalak. Children play games in the street, and the men cook plov for all the guests. In the evening there is a concert in the park, and sometimes there are fireworks. For me, Navruz is not about presents. It is about friends, family and the start of spring.",
        tr: {
          ru: "Меня зовут Дилноза, я живу в Самарканде. Мой любимый праздник — Навруз, праздник весны. Мы отмечаем его 21 марта, и в Узбекистане это официальный выходной. За неделю до Навруза все в нашей махалле убирают дома, а мы украшаем улицы цветами и флагами. В ночь перед праздником женщины варят сумаляк в очень большом казане. Они варят его много часов и всю ночь поют и рассказывают истории. Утром мы приглашаем соседей и угощаем всех пиалой сумаляка. Дети играют на улице, а мужчины готовят плов для всех гостей. Вечером в парке концерт, а иногда бывает фейерверк. Для меня Навруз — не про подарки. Он про друзей, семью и начало весны.",
          uz: "Mening ismim Dilnoza, men Samarqandda yashayman. Eng sevimli bayramim — bahor bayrami Navro‘z. Biz uni 21-martda nishonlaymiz, bu kun O‘zbekistonda rasmiy dam olish kuni. Navro‘zdan bir hafta oldin mahallamizda hamma uyini tozalaydi, biz esa ko‘chalarni gullar va bayroqlar bilan bezatamiz. Bayram oldidan kechasi ayollar juda katta qozonda sumalak pishirishadi. Ular uni ko‘p soat davomida pishirishadi, tun bo‘yi qo‘shiq aytib, hikoyalar so‘zlashadi. Ertalab qo‘shnilarimizni taklif qilamiz va hammaga bir kosadan sumalak beramiz. Bolalar ko‘chada o‘ynashadi, erkaklar esa barcha mehmonlar uchun palov damlashadi. Kechqurun bog‘da konsert bo‘ladi, ba’zan mushakbozlik ham bo‘ladi. Men uchun Navro‘z sovg‘alar haqida emas. U do‘stlar, oila va bahorning boshlanishi haqida.",
        },
        note: { en: "mahalla = a neighbourhood community in Uzbekistan. In English texts we keep the word mahalla.", ru: "Махалля — соседская община в Узбекистане. В английских текстах слово mahalla сохраняют.", uz: "Mahalla — O‘zbekistondagi qo‘shnichilik jamoasi. Inglizcha matnlarda mahalla so‘zi o‘zgarmaydi." },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "We celebrate Navruz in 21 March.", right: "We celebrate Navruz on 21 March.",
            why: { en: "A date is a day, so use on. Use in only with a month: in March.", ru: "Дата — это день, поэтому on. In — только с месяцем: in March.", uz: "Sana — bu kun, shuning uchun on. In faqat oy bilan: in March." },
          },
          {
            wrong: "I congratulate you with your birthday!", right: "Happy birthday!",
            why: { en: "This is a word-for-word translation of «поздравляю с…». In English just say Happy birthday! For news, say Congratulations on…!", ru: "Это дословный перевод «поздравляю с…». По-английски говорят просто Happy birthday! А с новостью — Congratulations on…!", uz: "Bu «… bilan tabriklayman» ning so‘zma-so‘z tarjimasi. Inglizcha oddiygina Happy birthday! deyiladi. Yangilik bo‘lsa — Congratulations on…!" },
          },
          {
            wrong: "She invited me on her wedding.", right: "She invited me to her wedding.",
            why: { en: "invite someone TO an event (a party, a wedding, a concert).", ru: "invite кого-то TO событие (на праздник, свадьбу, концерт).", uz: "kimnidir tadbirGA taklif qilish — invite … TO (party, wedding, concert)." },
          },
          {
            wrong: "Merry New Year!", right: "Happy New Year!",
            why: { en: "Merry is used almost only with Christmas. For New Year, birthdays and Navruz, say Happy.", ru: "Merry употребляется почти только с Christmas (Рождество). С Новым годом, днём рождения и Наврузом — Happy.", uz: "Merry deyarli faqat Christmas (Rojdestvo) bilan ishlatiladi. Yangi yil, tug‘ilgan kun va Navro‘z uchun — Happy." },
          },
          {
            wrong: "We celebrated with my birthday at home.", right: "We celebrated my birthday at home.",
            why: { en: "celebrate takes the day directly, with no preposition.", ru: "После celebrate праздник идёт сразу, без предлога.", uz: "celebrate dan keyin bayram to‘g‘ridan-to‘g‘ri, predlogsiz keladi." },
          },
          {
            wrong: "On next Saturday we have a party.", right: "Next Saturday we have a party.",
            why: { en: "No on / in / at before next, last, this or every.", ru: "Перед next, last, this и every не ставят on / in / at.", uz: "next, last, this va every oldidan on / in / at qo‘yilmaydi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-festivals-e1", kind: "mc", instr: CHOOSE,
          prompt: "What do we call the people you invite to your party?",
          options: ["guests", "presents", "fireworks"], answer: 0,
          hint: { en: "They come to your home and eat with you.", ru: "Они приходят к вам домой и едят с вами.", uz: "Ular uyingizga kelib, siz bilan ovqatlanishadi." },
          why: { en: "guests = people you invite. presents are things you give; fireworks are lights in the sky.", ru: "guests — приглашённые люди, гости. presents — подарки, fireworks — салют.", uz: "guests — taklif qilingan odamlar, mehmonlar. presents — sovg‘alar, fireworks — mushakbozlik." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-festivals-e2", kind: "match",
          instr: { en: "Match the word with its meaning.", ru: "Соедините слово с его значением.", uz: "So‘zni ma’nosi bilan moslang." },
          pairs: [
            { en: "celebrate", m: { en: "do something special for an important day", ru: "отмечать важный день", uz: "muhim kunni nishonlamoq" } },
            { en: "decorate", m: { en: "make a place beautiful", ru: "делать место красивым", uz: "joyni chiroyli qilmoq" } },
            { en: "invite", m: { en: "ask someone to come", ru: "попросить кого-то прийти", uz: "kimnidir kelishga chaqirmoq" } },
            { en: "fireworks", m: { en: "bright lights and bangs in the night sky", ru: "яркие огни и хлопки в ночном небе", uz: "tungi osmondagi yorqin chiroqlar va gumburlash" } },
            { en: "traditional", m: { en: "old and typical of a country", ru: "старый и типичный для страны", uz: "eski va xalqqa xos" } },
          ],
          hint: { en: "Three are verbs, one is a noun, one is an adjective.", ru: "Три слова — глаголы, одно — существительное, одно — прилагательное.", uz: "Uchtasi fe’l, bittasi ot, bittasi sifat." },
          why: { en: "celebrate, decorate and invite are actions; fireworks are things you see; traditional describes food, clothes or customs.", ru: "celebrate, decorate и invite — действия; fireworks — то, что видят; traditional описывает еду, одежду или обычаи.", uz: "celebrate, decorate va invite — harakatlar; fireworks — ko‘rinadigan narsa; traditional taom, kiyim yoki urf-odatni tasvirlaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-festivals-e3", kind: "fill",
          instr: { en: "Write on, in or at.", ru: "Впишите on, in или at.", uz: "on, in yoki at ni yozing." },
          prompt: "Navruz is ___ 21 March.",
          answer: ["on"],
          tr: { ru: "Навруз — 21 марта.", uz: "Navro‘z — 21-martda." },
          hint: { en: "It is a date (a day).", ru: "Это дата (день).", uz: "Bu sana (kun)." },
          why: { en: "Dates take on: on 21 March.", ru: "С датами — on: on 21 March.", uz: "Sanalar bilan on: on 21 March." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-festivals-e4", kind: "fill",
          instr: { en: "Write on, in or at.", ru: "Впишите on, in или at.", uz: "on, in yoki at ni yozing." },
          prompt: "Independence Day is ___ September.",
          answer: ["in"],
          tr: { ru: "День независимости — в сентябре.", uz: "Mustaqillik kuni sentyabrda." },
          hint: { en: "Only the month, no day.", ru: "Только месяц, без числа.", uz: "Faqat oy, kun yo‘q." },
          why: { en: "A month without a day takes in: in September. With the day it is on 1 September.", ru: "Месяц без числа — in: in September. С числом — on 1 September.", uz: "Kunsiz oy — in: in September. Kun bilan — on 1 September." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-festivals-e5", kind: "mc", instr: CHOOSE,
          prompt: "We watch the fireworks ___ midnight on New Year's Eve.",
          options: ["in", "on", "at"], answer: 2,
          wrong: {
            0: { en: "in is for months, seasons and years.", ru: "in — для месяцев, времён года и лет.", uz: "in — oylar, fasllar va yillar uchun." },
            1: { en: "on is for days and dates. midnight is a clock time.", ru: "on — для дней и дат, а midnight — время на часах.", uz: "on — kun va sanalar uchun, midnight esa soat vaqti." },
          },
          hint: { en: "midnight = 12 o'clock at night.", ru: "midnight — полночь, 12 часов ночи.", uz: "midnight — yarim tun, tungi soat 12." },
          why: { en: "Clock times take at: at midnight, at seven o'clock.", ru: "С временем на часах — at: at midnight, at seven o'clock.", uz: "Soat vaqti bilan at: at midnight, at seven o'clock." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-festivals-e6", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["We celebrate Navruz on 21 March.", "My birthday is in July.", "They got married on 2019.", "At New Year we visit my grandparents.", "We have a party on next Friday."],
          answer: [0, 1, 3],
          hint: { en: "Check: date → on, month/year → in, next → no preposition.", ru: "Проверьте: дата → on, месяц/год → in, next → без предлога.", uz: "Tekshiring: sana → on, oy/yil → in, next → predlogsiz." },
          why: { en: "A year takes in: in 2019. Before next there is no preposition: next Friday. The other three are correct.", ru: "С годом — in: in 2019. Перед next предлога нет: next Friday. Остальные три правильные.", uz: "Yil bilan in: in 2019. next oldidan predlog yo‘q: next Friday. Qolgan uchtasi to‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-festivals-e7", kind: "fix", instr: FIX,
          sentence: "She invited all her friends on her birthday party.", at: 5, answer: ["to"],
          hint: { en: "invite someone ___ a party.", ru: "invite кого-то ___ a party.", uz: "invite kimnidir ___ a party." },
          why: { en: "We invite people TO an event: She invited all her friends to her birthday party.", ru: "Приглашают TO событие: She invited all her friends to her birthday party.", uz: "Tadbirga taklif qilish — TO: She invited all her friends to her birthday party." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-festivals-e8", kind: "fix", instr: FIX,
          sentence: "Congratulations with your wedding!", at: 1, answer: ["on"],
          hint: { en: "Not like Russian «поздравляю С…».", ru: "Не как в русском «поздравляю С…».", uz: "“… bilan tabriklayman” deb so‘zma-so‘z tarjima qilmang." },
          why: { en: "Congratulations ON something: Congratulations on your wedding!", ru: "Congratulations ON что-то: Congratulations on your wedding!", uz: "Congratulations ON nimadir: Congratulations on your wedding!" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-festivals-e9", kind: "order", instr: ORDER_Q,
          words: ["What", "presents", "did", "you", "get", "for", "your", "birthday?"],
          tr: { ru: "Какие подарки тебе подарили на день рождения?", uz: "Tug‘ilgan kuningga qanday sovg‘alar olding?" },
          hint: { en: "What + noun + did + you + verb…?", ru: "What + существительное + did + you + глагол…?", uz: "What + ot + did + you + fe’l…?" },
          why: { en: "Past Simple question: What presents did you get for your birthday?", ru: "Вопрос в Past Simple: What presents did you get for your birthday?", uz: "Past Simple so‘roq gapi: What presents did you get for your birthday?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-festivals-e10", kind: "order", instr: ORDER,
          words: ["My", "grandmother", "always", "makes", "the", "best", "sumalak."], extra: ["make"],
          tr: { ru: "Моя бабушка всегда готовит самый лучший сумаляк.", uz: "Buvim doim eng mazali sumalakni pishiradi." },
          hint: { en: "always before the verb; grandmother = she → -s. One word is extra.", ru: "always перед глаголом; grandmother = she → -s. Одно слово лишнее.", uz: "always fe’ldan oldin; grandmother = she → -s. Bitta so‘z ortiqcha." },
          why: { en: "My grandmother always makes the best sumalak. “make” is extra: she needs makes.", ru: "My grandmother always makes the best sumalak. make лишнее: с she нужно makes.", uz: "My grandmother always makes the best sumalak. “make” ortiqcha: she bilan makes kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-festivals-e11", kind: "fill",
          instr: { en: "Write one word from the lesson.", ru: "Впишите одно слово из урока.", uz: "Darsdan bitta so‘z yozing." },
          prompt: "In Uzbekistan, Navruz is a public ___: people don't go to work or school.",
          answer: ["holiday"],
          tr: { ru: "В Узбекистане Навруз — официальный выходной: люди не ходят на работу и в школу.", uz: "O‘zbekistonda Navro‘z — rasmiy dam olish kuni: odamlar ishga ham, maktabga ham bormaydi." },
          hint: { en: "public h______", ru: "public h______", uz: "public h______" },
          why: { en: "A public holiday is a day off for everybody.", ru: "Public holiday — общий выходной день.", uz: "Public holiday — hamma uchun dam olish kuni." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-festivals-e12", kind: "mc",
          instr: { en: "Answer the question about the text “Navruz in our mahalla”.", ru: "Ответьте на вопрос по тексту «Navruz in our mahalla».", uz: "“Navruz in our mahalla” matni bo‘yicha savolga javob bering." },
          prompt: "When do the women cook sumalak?",
          options: ["The night before Navruz", "On the morning of Navruz", "A week before Navruz"], answer: 0,
          wrong: {
            1: { en: "In the morning they give the sumalak to the neighbours — it is already ready.", ru: "Утром сумаляк уже готов — его раздают соседям.", uz: "Ertalab sumalak tayyor bo‘ladi — uni qo‘shnilarga tarqatishadi." },
            2: { en: "A week before, people clean their houses and decorate the streets.", ru: "За неделю до праздника убирают дома и украшают улицы.", uz: "Bir hafta oldin uylarni tozalashadi va ko‘chalarni bezatishadi." },
          },
          hint: { en: "Find “The night before the holiday…”.", ru: "Найдите «The night before the holiday…».", uz: "“The night before the holiday…” jumlasini toping." },
          why: { en: "The text says: The night before the holiday, the women cook sumalak.", ru: "В тексте: The night before the holiday, the women cook sumalak.", uz: "Matnda: The night before the holiday, the women cook sumalak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-festivals-e13", kind: "mc",
          instr: { en: "Answer the question about the text “Navruz in our mahalla”.", ru: "Ответьте на вопрос по тексту «Navruz in our mahalla».", uz: "“Navruz in our mahalla” matni bo‘yicha savolga javob bering." },
          prompt: "Which sentence is TRUE about Dilnoza?",
          options: ["Presents are the most important part of Navruz for her.", "For her, Navruz is about family, friends and spring.", "She lives in Tashkent."], answer: 1,
          hint: { en: "Read the last two sentences.", ru: "Прочитайте два последних предложения.", uz: "Oxirgi ikki gapni o‘qing." },
          why: { en: "She says Navruz is not about presents; it is about friends, family and the start of spring. She lives in Samarkand.", ru: "Она говорит, что Навруз не про подарки, а про друзей, семью и начало весны. Живёт она в Самарканде.", uz: "U Navro‘z sovg‘alar haqida emas, do‘stlar, oila va bahorning boshlanishi haqida deydi. U Samarqandda yashaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-festivals-e14", kind: "listen", instr: LISTEN,
          say: "My cousin's wedding is on the fifth of June. We invited two hundred guests.",
          prompt: "When is the wedding?",
          options: ["5 June", "15 June", "5 July"], answer: 0,
          hint: { en: "Listen for the ordinal number and the month.", ru: "Слушайте порядковое числительное и месяц.", uz: "Tartib son va oyga quloq soling." },
          why: { en: "the fifth of June = 5 June. Fifteenth would be 15.", ru: "the fifth of June = 5 июня. 15 было бы the fifteenth.", uz: "the fifth of June = 5-iyun. 15 bo‘lsa the fifteenth bo‘lardi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-festivals-e15", kind: "dict", instr: DICT,
          say: "We celebrate Independence Day on the first of September.",
          answer: ["We celebrate Independence Day on the first of September.", "We celebrate Independence Day on 1 September.", "We celebrate Independence Day on September the first.", "We celebrate Independence Day on 1st September."],
          hint: { en: "Independence Day has capital letters. on + date.", ru: "Independence Day пишется с больших букв. on + дата.", uz: "Independence Day bosh harflar bilan yoziladi. on + sana." },
          why: { en: "We celebrate Independence Day on the first of September. — you can also write on 1 September.", ru: "We celebrate Independence Day on the first of September. — можно написать и on 1 September.", uz: "We celebrate Independence Day on the first of September. — on 1 September deb yozsa ham bo‘ladi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat each sentence. Then say one sentence about your favourite holiday with on or in.",
          ru: "Послушайте и повторите каждое предложение. Затем скажите одно предложение о своём любимом празднике с on или in.",
          uz: "Har bir gapni tinglang va takrorlang. Keyin sevimli bayramingiz haqida on yoki in bilan bitta gap ayting.",
        },
        lines: [
          { voice: "f", text: "We celebrate Navruz on the twenty-first of March.", tr: { ru: "Мы празднуем Навруз двадцать первого марта.", uz: "Biz Navro‘zni yigirma birinchi martda nishonlaymiz." } },
          { voice: "m", text: "My grandmother cooks sumalak for all the neighbours.", tr: { ru: "Моя бабушка варит сумаляк для всех соседей.", uz: "Buvim barcha qo‘shnilar uchun sumalak pishiradi." } },
          { voice: "f2", text: "At New Year we decorate the tree and watch the fireworks.", tr: { ru: "На Новый год мы наряжаем ёлку и смотрим салют.", uz: "Yangi yilda archani bezatamiz va mushakbozlikni tomosha qilamiz." } },
          { voice: "m2", text: "Happy birthday! This present is for you.", tr: { ru: "С днём рождения! Этот подарок — тебе.", uz: "Tug‘ilgan kuning bilan! Bu sovg‘a senga." } },
          { voice: "f", text: "Congratulations on your wedding!", tr: { ru: "Поздравляю со свадьбой!", uz: "To‘ying muborak bo‘lsin!" } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write about your favourite celebration (50–80 words). When is it? How do you prepare? What do you eat? Who comes? Are there presents or fireworks?",
          ru: "Напишите о своём любимом празднике (50–80 слов). Когда он? Как вы готовитесь? Что едите? Кто приходит? Бывают ли подарки или салют?",
          uz: "Sevimli bayramingiz haqida yozing (50–80 so‘z). U qachon? Qanday tayyorgarlik ko‘rasiz? Nima yeysiz? Kimlar keladi? Sovg‘alar yoki mushakbozlik bo‘ladimi?",
        },
        tips: [
          { en: "Use on with the date and in with the month: on 31 December, in winter.", ru: "С датой — on, с месяцем — in: on 31 December, in winter.", uz: "Sana bilan on, oy bilan in: on 31 December, in winter." },
          { en: "Use the new words: celebrate, decorate, invite, guests, presents, traditional.", ru: "Используйте новые слова: celebrate, decorate, invite, guests, presents, traditional.", uz: "Yangi so‘zlarni ishlating: celebrate, decorate, invite, guests, presents, traditional." },
        ],
        model: "My favourite celebration is New Year. We celebrate it on 31 December. A week before, my brother and I decorate the tree and the windows. My mother cooks plov and makes a big cake. We always invite my grandparents and my aunt's family, so there are about fifteen guests. At midnight we wish everyone a Happy New Year and give presents. Then we go outside and watch the fireworks over the city.",
        modelTr: {
          ru: "Мой любимый праздник — Новый год. Мы празднуем его 31 декабря. За неделю до него мы с братом наряжаем ёлку и украшаем окна. Мама готовит плов и печёт большой торт. Мы всегда приглашаем бабушку с дедушкой и семью тёти, так что гостей около пятнадцати. В полночь мы поздравляем всех с Новым годом и дарим подарки. Потом выходим на улицу и смотрим салют над городом.",
          uz: "Mening sevimli bayramim — Yangi yil. Biz uni 31-dekabrda nishonlaymiz. Bir hafta oldin akam ikkalamiz archa va derazalarni bezatamiz. Onam palov damlaydi va katta tort pishiradi. Biz doim buvi-buvamni va xolamning oilasini taklif qilamiz, shuning uchun o‘n beshtacha mehmon bo‘ladi. Yarim tunda hammani Yangi yil bilan tabriklaymiz va sovg‘alar beramiz. Keyin tashqariga chiqib, shahar osmonidagi mushakbozlikni tomosha qilamiz.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-festivals-q1", kind: "mc", instr: CHOOSE,
        prompt: "My birthday is ___ 14 May.",
        options: ["in", "on", "at"], answer: 1,
        hint: { en: "A day and a month = a date.", ru: "Число и месяц = дата.", uz: "Kun va oy = sana." },
        why: { en: "Dates take on: on 14 May.", ru: "С датой — on: on 14 May.", uz: "Sana bilan on: on 14 May." },
      },
      {
        id: "a2-festivals-q2", kind: "fill",
        instr: { en: "Write one word from the lesson.", ru: "Впишите одно слово из урока.", uz: "Darsdan bitta so‘z yozing." },
        prompt: "Before the party we ___ the room with balloons and flowers.",
        answer: ["decorate", "decorated"],
        tr: { ru: "Перед праздником мы украшаем комнату шарами и цветами.", uz: "Bazmdan oldin xonani sharlar va gullar bilan bezatamiz." },
        hint: { en: "make it beautiful = d…", ru: "сделать красивым = d…", uz: "chiroyli qilmoq = d…" },
        why: { en: "decorate = make a place beautiful.", ru: "decorate — украшать.", uz: "decorate — bezatmoq." },
      },
      {
        id: "a2-festivals-q3", kind: "fix", instr: FIX,
        sentence: "We invited fifty guests on our wedding.", at: 4, answer: ["to"],
        hint: { en: "invite + person + ? + event", ru: "invite + человек + ? + событие", uz: "invite + kishi + ? + tadbir" },
        why: { en: "invite someone to an event: We invited fifty guests to our wedding.", ru: "invite кого-то to событие: We invited fifty guests to our wedding.", uz: "invite kimnidir to tadbir: We invited fifty guests to our wedding." },
      },
      {
        id: "a2-festivals-q4", kind: "mc", instr: CHOOSE,
        prompt: "Your friend says: “I passed my driving test!” What do you say?",
        options: ["Congratulations!", "Merry Christmas!", "Happy New Year!"], answer: 0,
        hint: { en: "Good news, not a holiday.", ru: "Хорошая новость, а не праздник.", uz: "Bu bayram emas, yaxshi yangilik." },
        why: { en: "For good news (an exam, a wedding, a new job) we say Congratulations!", ru: "На хорошую новость (экзамен, свадьба, новая работа) говорят Congratulations!", uz: "Yaxshi yangilikka (imtihon, to‘y, yangi ish) Congratulations! deyiladi." },
      },
      {
        id: "a2-festivals-q5", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["We celebrated with Hayit at my aunt's house.", "We celebrated Hayit at my aunt's house.", "We celebrated to Hayit at my aunt's house."], answer: 1,
        hint: { en: "celebrate + the holiday directly.", ru: "celebrate + праздник сразу, без предлога.", uz: "celebrate + bayram, predlogsiz." },
        why: { en: "celebrate takes the holiday directly: We celebrated Hayit at my aunt's house.", ru: "После celebrate праздник идёт сразу: We celebrated Hayit at my aunt's house.", uz: "celebrate dan keyin bayram to‘g‘ridan-to‘g‘ri keladi: We celebrated Hayit at my aunt's house." },
      },
    ],
  },
  {
    id: "a2-weather-x", level: "a2", unit: "a2-u15", title: "Extreme weather",
    mins: 15, skills: ["vocabulary", "reading", "grammar"],
    goal: {
      en: "You will be able to talk about extreme weather (storms, thunder and lightning, floods, heatwaves, droughts, snowstorms and fog), understand a simple weather report, talk about temperature, and choose between It's + adjective and There is a + noun.",
      ru: "Вы сможете говорить об экстремальной погоде (бури, гром и молния, наводнения, жара, засуха, метель и туман), понимать простой прогноз погоды, говорить о температуре и выбирать между It's + прилагательное и There is a + существительное.",
      uz: "Siz ekstremal ob-havo (bo‘ron, momaqaldiroq va chaqmoq, toshqin, jazirama, qurg‘oqchilik, qor bo‘roni va tuman) haqida gapira olasiz, oddiy ob-havo ma’lumotini tushuna olasiz, harorat haqida gapira olasiz hamda It's + sifat va There is a + ot orasida to‘g‘ri tanlay olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Wild weather words", ru: "Слова о непогоде", uz: "Yomon ob-havo so‘zlari" },
        body: {
          en: "A storm is very strong wind and rain. In a thunderstorm you hear thunder (the loud noise: BOOM!) and you see lightning (the bright flash of light). A flood is when there is too much water on the land. A heatwave is a time of many very hot days, and a drought is a long time with no rain. A snowstorm is a storm with a lot of snow and wind. Fog is a thick cloud near the ground: you can't see far. The forecast tells us the weather for the next days. The temperature rises (goes up) or falls (goes down); we measure it in degrees.",
          ru: "Storm — буря: очень сильный ветер и дождь. Во время thunderstorm (грозы) вы слышите thunder — гром (громкий звук: БУМ!) и видите lightning — молнию (яркую вспышку). Flood — наводнение, когда на земле слишком много воды. Heatwave — сильная жара, много очень жарких дней подряд, а drought — засуха, долгое время без дождя. Snowstorm — метель, буря со снегом и ветром. Fog — туман, густое облако у земли: далеко не видно. Forecast — прогноз погоды на ближайшие дни. Temperature (температура) rises — поднимается или falls — падает; её измеряют в degrees (градусах).",
          uz: "Storm — bo‘ron: juda kuchli shamol va yomg‘ir. Thunderstorm (momaqaldiroqli bo‘ron) paytida thunder — momaqaldiroqni (baland ovoz: GUM!) eshitasiz va lightning — chaqmoqni (yorqin chaqnash) ko‘rasiz. Flood — toshqin, yerda suv juda ko‘p bo‘lganda. Heatwave — jazirama, ketma-ket ko‘p juda issiq kunlar; drought esa qurg‘oqchilik, uzoq vaqt yomg‘ir yog‘masligi. Snowstorm — qor bo‘roni: qor va shamol. Fog — tuman, yerga yaqin quyuq bulut: uzoqni ko‘rib bo‘lmaydi. Forecast — keyingi kunlar uchun ob-havo ma’lumoti. Temperature (harorat) rises — ko‘tariladi yoki falls — tushadi; u degrees (gradus) bilan o‘lchanadi.",
        },
        rules: [
          { en: "thunder = the sound you hear · lightning = the light you see", ru: "thunder — гром, звук, который слышно · lightning — молния, свет, который видно", uz: "thunder — momaqaldiroq, eshitiladigan ovoz · lightning — chaqmoq, ko‘rinadigan yorug‘lik" },
          { en: "Spelling: lightning (no e). Lightening is a different word.", ru: "Написание: lightning (без e). Lightening — другое слово.", uz: "Imlo: lightning (e harfisiz). Lightening — boshqa so‘z." },
          { en: "With a: a storm, a flood, a heatwave, a drought, a snowstorm. Without a: fog, thunder, lightning, rain, snow.", ru: "С артиклем a: a storm, a flood, a heatwave, a drought, a snowstorm. Без a: fog, thunder, lightning, rain, snow.", uz: "a artikli bilan: a storm, a flood, a heatwave, a drought, a snowstorm. a siz: fog, thunder, lightning, rain, snow." },
          { en: "rise → rose, fall → fell: Yesterday the temperature rose to 42 degrees.", ru: "rise → rose, fall → fell (неправильные глаголы): Yesterday the temperature rose to 42 degrees.", uz: "rise → rose, fall → fell (noto‘g‘ri fe’llar): Yesterday the temperature rose to 42 degrees." },
        ],
        pattern: "storm → stormy · fog → foggy · snow → snowy · wind → windy · rain → rainy",
      },
      {
        t: "explain",
        head: { en: "It's + adjective or There is a + noun?", ru: "It's + прилагательное или There is a + существительное?", uz: "It's + sifat yoki There is a + ot?" },
        body: {
          en: "There are two ways to describe the weather. 1) It + be + adjective: It's foggy. It was stormy yesterday. 2) There + be + noun: There is fog. There was a storm. Don't mix them: It's storm and There is foggy are wrong. Also, numbers for temperature need degrees in the plural: It's 40 degrees. Below zero, say minus: It's minus ten.",
          ru: "Описать погоду можно двумя способами. 1) It + be + прилагательное: It's foggy. It was stormy yesterday. 2) There + be + существительное: There is fog. There was a storm. Не смешивайте их: It's storm и There is foggy — ошибки. В русском «на улице туман» — существительное, поэтому так и хочется сказать It's fog. Нельзя! И не забывайте множественное число: It's 40 degrees. Ниже нуля — minus: It's minus ten.",
          uz: "Ob-havoni ikki usulda tasvirlash mumkin. 1) It + be + sifat: It's foggy. It was stormy yesterday. 2) There + be + ot: There is fog. There was a storm. Ularni aralashtirmang: It's storm va There is foggy — xato. Harorat uchun degrees ko‘plikda bo‘ladi: It's 40 degrees. Noldan past bo‘lsa — minus: It's minus ten.",
        },
        rules: [
          { en: "It's + adjective: It's stormy / foggy / snowy / windy / hot / freezing.", ru: "It's + прилагательное: It's stormy / foggy / snowy / windy / hot / freezing.", uz: "It's + sifat: It's stormy / foggy / snowy / windy / hot / freezing." },
          { en: "There is / was + a + noun: There was a storm. There is a heatwave in Europe.", ru: "There is / was + a + существительное: There was a storm. There is a heatwave in Europe.", uz: "There is / was + a + ot: There was a storm. There is a heatwave in Europe." },
          { en: "There is + uncountable noun (no a): There is fog on the road. There was thunder and lightning.", ru: "There is + неисчисляемое существительное (без a): There is fog on the road. There was thunder and lightning.", uz: "There is + sanalmaydigan ot (a siz): There is fog on the road. There was thunder and lightning." },
          { en: "NOT: It's storm. · There is foggy. · It's 30 degree.", ru: "НЕЛЬЗЯ: It's storm. · There is foggy. · It's 30 degree.", uz: "XATO: It's storm. · There is foggy. · It's 30 degree." },
        ],
        pattern: "It's + adjective · There is / was + a + noun · It's + number + degrees",
      },
      {
        t: "examples",
        items: [
          { en: "It's very foggy this morning, so drive slowly.", tr: { ru: "Сегодня утром очень туманно, так что езжай медленно.", uz: "Bugun ertalab juda tumanli, shuning uchun sekin hayda." }, hl: "It's very foggy" },
          { en: "There is thick fog near the airport.", tr: { ru: "Возле аэропорта густой туман.", uz: "Aeroport yaqinida quyuq tuman bor." }, hl: "There is thick fog" },
          { en: "There was a terrible storm in Tashkent last night.", tr: { ru: "Вчера ночью в Ташкенте была ужасная буря.", uz: "Kecha kechasi Toshkentda dahshatli bo‘ron bo‘ldi." }, hl: "There was a terrible storm" },
          {
            en: "We heard thunder and saw lightning over the mountains.", tr: { ru: "Мы услышали гром и увидели молнию над горами.", uz: "Biz momaqaldiroqni eshitdik va tog‘lar ustida chaqmoqni ko‘rdik." }, hl: "lightning",
            note: { en: "You HEAR thunder and SEE lightning.", ru: "Гром СЛЫШАТ, молнию ВИДЯТ.", uz: "Momaqaldiroq ESHITILADI, chaqmoq KO‘RINADI." },
          },
          { en: "In July there was a heatwave, and the temperature rose to 45 degrees.", tr: { ru: "В июле была сильная жара, и температура поднялась до 45 градусов.", uz: "Iyulda jazirama bo‘ldi va harorat 45 darajagacha ko‘tarildi." }, hl: "rose to 45 degrees" },
          { en: "After the heavy rain, there were floods in some villages.", tr: { ru: "После сильного дождя в некоторых сёлах были наводнения.", uz: "Kuchli yomg‘irdan keyin ba’zi qishloqlarda toshqinlar bo‘ldi." }, hl: "there were floods" },
          { en: "The farmers are worried because there is a drought this year.", tr: { ru: "Фермеры переживают, потому что в этом году засуха.", uz: "Fermerlar xavotirda, chunki bu yil qurg‘oqchilik." }, hl: "there is a drought" },
          {
            en: "At night the temperature falls to minus ten.", tr: { ru: "Ночью температура опускается до минус десяти.", uz: "Kechasi harorat minus o‘ngacha tushadi." }, hl: "falls to minus ten",
            note: { en: "Below zero we say minus: minus ten = −10°.", ru: "Ниже нуля говорим minus: minus ten = −10°.", uz: "Noldan past bo‘lsa minus deymiz: minus ten = −10°." },
          },
          { en: "The forecast says it will be stormy tomorrow.", tr: { ru: "По прогнозу завтра будет буря.", uz: "Ob-havo ma’lumotiga ko‘ra, ertaga bo‘ronli bo‘ladi." }, hl: "The forecast says" },
          { en: "There was a snowstorm in Moscow, and the schools were closed.", tr: { ru: "В Москве была метель, и школы закрыли.", uz: "Moskvada qor bo‘roni bo‘ldi va maktablar yopildi." }, hl: "a snowstorm" },
          { en: "It's forty degrees in the shade!", tr: { ru: "В тени сорок градусов!", uz: "Soyada qirq daraja!" }, hl: "forty degrees" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "storm", ipa: "/stɔːm/", pos: "noun", def: { en: "very strong wind and heavy rain", ru: "очень сильный ветер и ливень", uz: "juda kuchli shamol va jala" }, tr: { ru: "буря, гроза", uz: "bo‘ron" }, ex: "The storm broke many trees.", exTr: { ru: "Буря сломала много деревьев.", uz: "Bo‘ron ko‘p daraxtlarni sindirdi." } },
          { w: "thunder", ipa: "/ˈθʌn.də/", pos: "noun", def: { en: "the loud noise in a storm", ru: "громкий звук во время грозы", uz: "bo‘ron paytidagi baland ovoz" }, tr: { ru: "гром", uz: "momaqaldiroq" }, ex: "The thunder woke the baby.", exTr: { ru: "Гром разбудил малыша.", uz: "Momaqaldiroq chaqaloqni uyg‘otib yubordi." } },
          { w: "lightning", ipa: "/ˈlaɪt.nɪŋ/", pos: "noun", def: { en: "the bright flash of light in a storm", ru: "яркая вспышка света во время грозы", uz: "bo‘ron paytidagi yorqin chaqnash" }, tr: { ru: "молния", uz: "chaqmoq" }, ex: "Lightning hit the old tree.", exTr: { ru: "Молния ударила в старое дерево.", uz: "Chaqmoq qari daraxtga urildi." } },
          { w: "flood", ipa: "/flʌd/", pos: "noun", def: { en: "a lot of water on land that is usually dry", ru: "много воды на земле, которая обычно сухая", uz: "odatda quruq yerda ko‘p suv paydo bo‘lishi" }, tr: { ru: "наводнение", uz: "toshqin" }, ex: "The flood closed the road to the village.", exTr: { ru: "Из-за наводнения закрыли дорогу в село.", uz: "Toshqin qishloqqa boradigan yo‘lni yopib qo‘ydi." } },
          { w: "heatwave", ipa: "/ˈhiːt.weɪv/", pos: "noun", def: { en: "a period of very hot weather", ru: "период очень жаркой погоды", uz: "juda issiq ob-havo davri" }, tr: { ru: "сильная жара, зной", uz: "jazirama" }, ex: "During the heatwave we stayed inside.", exTr: { ru: "Во время жары мы сидели дома.", uz: "Jazirama paytida uyda o‘tirdik." } },
          { w: "drought", ipa: "/draʊt/", pos: "noun", def: { en: "a long time with no rain", ru: "долгое время без дождя", uz: "uzoq vaqt yomg‘ir yog‘masligi" }, tr: { ru: "засуха", uz: "qurg‘oqchilik" }, ex: "The drought was bad for the cotton.", exTr: { ru: "Засуха плохо сказалась на хлопке.", uz: "Qurg‘oqchilik paxtaga yomon ta’sir qildi." } },
          { w: "snowstorm", ipa: "/ˈsnəʊ.stɔːm/", pos: "noun", def: { en: "a storm with a lot of snow and wind", ru: "буря с сильным снегом и ветром", uz: "kuchli qor va shamolli bo‘ron" }, tr: { ru: "метель, снежная буря", uz: "qor bo‘roni" }, ex: "Our plane was late because of the snowstorm.", exTr: { ru: "Наш самолёт задержался из-за метели.", uz: "Qor bo‘roni sababli samolyotimiz kechikdi." } },
          { w: "fog", ipa: "/fɒɡ/", pos: "noun", def: { en: "thick cloud near the ground; you can't see far", ru: "густое облако у земли; далеко не видно", uz: "yerga yaqin quyuq bulut; uzoqni ko‘rib bo‘lmaydi" }, tr: { ru: "туман", uz: "tuman" }, ex: "There was fog on the river this morning.", exTr: { ru: "Сегодня утром над рекой был туман.", uz: "Bugun ertalab daryo ustida tuman bor edi." } },
          { w: "foggy", ipa: "/ˈfɒɡ.i/", pos: "adjective", def: { en: "with a lot of fog", ru: "с сильным туманом", uz: "tumanli" }, tr: { ru: "туманный", uz: "tumanli" }, ex: "It's foggy, so the buses are slow.", exTr: { ru: "Туманно, поэтому автобусы едут медленно.", uz: "Tumanli, shuning uchun avtobuslar sekin yuryapti." } },
          { w: "temperature", ipa: "/ˈtem.prə.tʃə/", pos: "noun", def: { en: "how hot or cold something is", ru: "насколько что-то горячее или холодное", uz: "biror narsaning qanchalik issiq yoki sovuqligi" }, tr: { ru: "температура", uz: "harorat" }, ex: "The temperature today is 30 degrees.", exTr: { ru: "Температура сегодня — 30 градусов.", uz: "Bugun harorat 30 daraja." } },
          { w: "degree", ipa: "/dɪˈɡriː/", pos: "noun", def: { en: "the unit for temperature (°)", ru: "единица измерения температуры (°)", uz: "harorat o‘lchov birligi (°)" }, tr: { ru: "градус", uz: "daraja, gradus" }, ex: "It's minus five degrees outside.", exTr: { ru: "На улице минус пять градусов.", uz: "Tashqarida minus besh daraja." } },
          { w: "forecast", ipa: "/ˈfɔː.kɑːst/", pos: "noun", def: { en: "what the weather will probably be in the next days", ru: "какой, вероятно, будет погода в ближайшие дни", uz: "keyingi kunlarda ob-havo qanday bo‘lishi haqidagi ma’lumot" }, tr: { ru: "прогноз погоды", uz: "ob-havo ma’lumoti, prognoz" }, ex: "Let's check the forecast before the trip.", exTr: { ru: "Давай посмотрим прогноз перед поездкой.", uz: "Safardan oldin ob-havo ma’lumotini ko‘raylik." } },
          { w: "rise", ipa: "/raɪz/", pos: "verb", def: { en: "to go up (past: rose)", ru: "подниматься (прошедшее: rose)", uz: "ko‘tarilmoq (o‘tgan zamon: rose)" }, tr: { ru: "подниматься, расти", uz: "ko‘tarilmoq" }, ex: "In summer the temperature rises quickly.", exTr: { ru: "Летом температура быстро поднимается.", uz: "Yozda harorat tez ko‘tariladi." } },
          { w: "fall", ipa: "/fɔːl/", pos: "verb", def: { en: "to go down (past: fell)", ru: "опускаться, падать (прошедшее: fell)", uz: "tushmoq, pasaymoq (o‘tgan zamon: fell)" }, tr: { ru: "падать, понижаться", uz: "tushmoq, pasaymoq" }, ex: "At night the temperature fell to zero.", exTr: { ru: "Ночью температура упала до нуля.", uz: "Kechasi harorat nolgacha tushdi." } },
        ],
      },
      {
        t: "reading",
        title: "Weather news: a week of extremes",
        text: "Good evening. This week the weather in Uzbekistan is very unusual. In the south there is a heatwave. Yesterday the temperature in Termez rose to 47 degrees, and tomorrow it will be just as hot. Doctors say: drink a lot of water and stay inside in the afternoon. Farmers are worried, because there has been no rain for two months and some places are in a drought. But in the mountains it's a different story. On Tuesday there was a big storm near Chimgan, with thunder, lightning and heavy rain. There were floods on two roads, and some villages had no electricity for a day. And in the mornings it's often foggy near Tashkent airport, so some flights are late. The forecast for the weekend: the temperature will fall a little, to 38 degrees in Termez and 33 in Tashkent. Have a good evening!",
        tr: {
          ru: "Добрый вечер. На этой неделе погода в Узбекистане очень необычная. На юге сильная жара. Вчера температура в Термезе поднялась до 47 градусов, и завтра будет так же жарко. Врачи советуют: пейте много воды и днём оставайтесь в помещении. Фермеры переживают: дождя не было уже два месяца, и в некоторых местах засуха. А вот в горах всё иначе. Во вторник у Чимгана была сильная гроза — гром, молния и ливень. На двух дорогах было наводнение, а в некоторых сёлах сутки не было электричества. А по утрам возле ташкентского аэропорта часто туман, поэтому некоторые рейсы задерживаются. Прогноз на выходные: температура немного понизится — до 38 градусов в Термезе и 33 в Ташкенте. Хорошего вечера!",
          uz: "Xayrli kech. Bu hafta O‘zbekistonda ob-havo juda g‘alati. Janubda jazirama. Kecha Termizda harorat 47 darajagacha ko‘tarildi, ertaga ham xuddi shunday issiq bo‘ladi. Shifokorlar maslahati: ko‘p suv iching va tushdan keyin uydan chiqmang. Fermerlar xavotirda, chunki ikki oydan beri yomg‘ir yog‘madi va ba’zi joylarda qurg‘oqchilik. Tog‘larda esa vaziyat boshqacha. Seshanba kuni Chimyon yaqinida momaqaldiroq, chaqmoq va jala bilan kuchli bo‘ron bo‘ldi. Ikki yo‘lda toshqin bo‘ldi, ba’zi qishloqlarda bir kun elektr yo‘q edi. Ertalablari esa Toshkent aeroporti yaqinida ko‘pincha tuman bo‘ladi, shuning uchun ba’zi reyslar kechikmoqda. Dam olish kunlari uchun prognoz: harorat biroz pasayadi — Termizda 38, Toshkentda 33 darajagacha. Kechingiz xayrli o‘tsin!",
        },
        note: { en: "Find the two structures: It's + adjective (it's foggy) and There was + noun (there was a big storm).", ru: "Найдите обе конструкции: It's + прилагательное (it's foggy) и There was + существительное (there was a big storm).", uz: "Ikkala tuzilmani toping: It's + sifat (it's foggy) va There was + ot (there was a big storm)." },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "It's fog today.", right: "It's foggy today. / There is fog today.",
            why: { en: "After It's use an adjective (foggy). With the noun fog, use There is.", ru: "После It's нужно прилагательное (foggy). С существительным fog — There is.", uz: "It's dan keyin sifat kerak (foggy). fog oti bilan There is ishlatiladi." },
          },
          {
            wrong: "There is very stormy.", right: "It's very stormy.",
            why: { en: "stormy is an adjective, so it needs It's, not There is.", ru: "stormy — прилагательное, поэтому нужно It's, а не There is.", uz: "stormy — sifat, shuning uchun There is emas, It's kerak." },
          },
          {
            wrong: "It was 38 degree yesterday.", right: "It was 38 degrees yesterday.",
            why: { en: "More than one degree → degrees, with -s.", ru: "Больше одного градуса → degrees, с -s.", uz: "Bir darajadan ko‘p → degrees, -s bilan." },
          },
          {
            wrong: "The temperature rised to 40.", right: "The temperature rose to 40.",
            why: { en: "rise is irregular: rise → rose → risen.", ru: "rise — неправильный глагол: rise → rose → risen.", uz: "rise — noto‘g‘ri fe’l: rise → rose → risen." },
          },
          {
            wrong: "We saw thunder in the sky.", right: "We saw lightning in the sky.",
            why: { en: "You see lightning and hear thunder. Russian and Uzbek speakers often mix them up.", ru: "Молнию (lightning) видят, гром (thunder) слышат — их часто путают.", uz: "Chaqmoq (lightning) ko‘rinadi, momaqaldiroq (thunder) eshitiladi — ular ko‘p adashtiriladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-weather-x-e1", kind: "match",
          instr: { en: "Match the word with its meaning.", ru: "Соедините слово с его значением.", uz: "So‘zni ma’nosi bilan moslang." },
          pairs: [
            { en: "thunder", m: { en: "the loud noise in a storm", ru: "громкий звук во время грозы", uz: "bo‘rondagi baland ovoz" } },
            { en: "lightning", m: { en: "the flash of light in a storm", ru: "вспышка света во время грозы", uz: "bo‘rondagi yorug‘lik chaqnashi" } },
            { en: "flood", m: { en: "too much water on the land", ru: "слишком много воды на земле", uz: "yerda juda ko‘p suv" } },
            { en: "drought", m: { en: "a long time with no rain", ru: "долгое время без дождя", uz: "uzoq vaqt yomg‘irsizlik" } },
            { en: "heatwave", m: { en: "many very hot days", ru: "много очень жарких дней подряд", uz: "ketma-ket ko‘p juda issiq kunlar" } },
          ],
          hint: { en: "Two of them happen in a thunderstorm.", ru: "Два из них бывают во время грозы.", uz: "Ikkitasi momaqaldiroqli bo‘ronda bo‘ladi." },
          why: { en: "thunder = noise, lightning = light, flood = too much water, drought = no rain, heatwave = very hot days.", ru: "thunder — шум, lightning — свет, flood — много воды, drought — нет дождя, heatwave — жаркие дни.", uz: "thunder — ovoz, lightning — yorug‘lik, flood — ko‘p suv, drought — yomg‘ir yo‘q, heatwave — issiq kunlar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weather-x-e2", kind: "mc", instr: CHOOSE,
          prompt: "In a storm you HEAR thunder. What do you SEE?",
          options: ["lightning", "fog", "a flood"], answer: 0,
          hint: { en: "A bright flash in the sky.", ru: "Яркая вспышка в небе.", uz: "Osmondagi yorqin chaqnash." },
          why: { en: "You see lightning and hear thunder.", ru: "Lightning (молнию) видят, thunder (гром) слышат.", uz: "Lightning (chaqmoq) ko‘rinadi, thunder (momaqaldiroq) eshitiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weather-x-e3", kind: "mc", instr: CHOOSE,
          prompt: "It's very ___ today. I can't see the houses across the road.",
          options: ["fog", "foggy", "a fog"], answer: 1,
          wrong: {
            0: { en: "fog is a noun. After It's we need an adjective.", ru: "fog — существительное. После It's нужно прилагательное.", uz: "fog — ot. It's dan keyin sifat kerak." },
            2: { en: "a fog is a noun too. Use There is with nouns.", ru: "a fog — тоже существительное. С существительными — There is.", uz: "a fog ham ot. Otlar bilan There is ishlatiladi." },
          },
          hint: { en: "It's very + adjective.", ru: "It's very + прилагательное.", uz: "It's very + sifat." },
          why: { en: "It's + adjective: It's very foggy today.", ru: "It's + прилагательное: It's very foggy today.", uz: "It's + sifat: It's very foggy today." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weather-x-e4", kind: "fill",
          instr: { en: "Write one weather word.", ru: "Впишите одно слово о погоде.", uz: "Ob-havo haqida bitta so‘z yozing." },
          prompt: "There was a big ___ last night, with thunder, lightning and heavy rain.",
          answer: ["storm", "thunderstorm"],
          tr: { ru: "Вчера ночью была сильная гроза — с громом, молнией и ливнем.", uz: "Kecha kechasi momaqaldiroq, chaqmoq va jala bilan kuchli bo‘ron bo‘ldi." },
          hint: { en: "There was a + noun.", ru: "There was a + существительное.", uz: "There was a + ot." },
          why: { en: "Thunder, lightning and rain together = a storm (a thunderstorm).", ru: "Гром, молния и дождь вместе — storm (thunderstorm), гроза.", uz: "Momaqaldiroq, chaqmoq va yomg‘ir birga — storm (thunderstorm)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weather-x-e5", kind: "fill",
          instr: { en: "Write one weather word.", ru: "Впишите одно слово о погоде.", uz: "Ob-havo haqida bitta so‘z yozing." },
          prompt: "No rain for six months! There is a terrible ___ in the south.",
          answer: ["drought"],
          tr: { ru: "Полгода без дождя! На юге ужасная засуха.", uz: "Olti oy yomg‘ir yo‘q! Janubda dahshatli qurg‘oqchilik." },
          hint: { en: "d _ _ _ _ _ _", ru: "d _ _ _ _ _ _", uz: "d _ _ _ _ _ _" },
          why: { en: "A long time with no rain is a drought /draʊt/.", ru: "Долгое время без дождя — drought /draʊt/, засуха.", uz: "Uzoq vaqt yomg‘ir yog‘masligi — drought /draʊt/, qurg‘oqchilik." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weather-x-e6", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["It's stormy today.", "There is stormy today.", "There was a flood in the village.", "It's fog this morning.", "There is fog on the road."],
          answer: [0, 2, 4],
          hint: { en: "It's + adjective; There is + noun.", ru: "It's + прилагательное; There is + существительное.", uz: "It's + sifat; There is + ot." },
          why: { en: "stormy is an adjective → It's stormy. fog and flood are nouns → There is fog, There was a flood.", ru: "stormy — прилагательное → It's stormy. fog и flood — существительные → There is fog, There was a flood.", uz: "stormy — sifat → It's stormy. fog va flood — ot → There is fog, There was a flood." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weather-x-e7", kind: "fix", instr: FIX,
          sentence: "Yesterday the temperature rised to 40 degrees.", at: 3, answer: ["rose"],
          hint: { en: "rise is an irregular verb.", ru: "rise — неправильный глагол.", uz: "rise — noto‘g‘ri fe’l." },
          why: { en: "rise → rose: Yesterday the temperature rose to 40 degrees.", ru: "Прошедшее время от rise — rose: Yesterday the temperature rose to 40 degrees.", uz: "rise → rose: Yesterday the temperature rose to 40 degrees." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weather-x-e8", kind: "fix", instr: FIX,
          sentence: "It was 35 degree in Bukhara yesterday.", at: 3, answer: ["degrees"],
          hint: { en: "35 is more than one.", ru: "35 — больше одного.", uz: "35 — bittadan ko‘p." },
          why: { en: "More than one → plural: 35 degrees.", ru: "Больше одного → множественное число: 35 degrees.", uz: "Bittadan ko‘p → ko‘plik: 35 degrees." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weather-x-e9", kind: "fix", instr: FIX,
          sentence: "The storm had loud thunder and bright lightening.", at: 7, answer: ["lightning"],
          hint: { en: "Check the spelling of the last word.", ru: "Проверьте написание последнего слова.", uz: "Oxirgi so‘zning imlosini tekshiring." },
          why: { en: "The flash in the sky is spelled lightning — no e.", ru: "Молния пишется lightning — без e.", uz: "Chaqmoq lightning deb yoziladi — e harfisiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weather-x-e10", kind: "order", instr: ORDER,
          words: ["The", "temperature", "fell", "to", "minus", "fifteen."], extra: ["falled"],
          tr: { ru: "Температура упала до минус пятнадцати.", uz: "Harorat minus o‘n beshgacha tushdi." },
          hint: { en: "fall → fell. One word is extra.", ru: "fall → fell. Одно слово лишнее.", uz: "fall → fell. Bitta so‘z ortiqcha." },
          why: { en: "The temperature fell to minus fifteen. “falled” is not a word: the past of fall is fell.", ru: "The temperature fell to minus fifteen. Слова falled нет: прошедшее от fall — fell.", uz: "The temperature fell to minus fifteen. “falled” degan so‘z yo‘q: fall ning o‘tgan zamoni — fell." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weather-x-e11", kind: "order", instr: ORDER,
          words: ["The", "forecast", "says", "it", "will", "be", "stormy."], extra: ["is"],
          tr: { ru: "По прогнозу будет буря.", uz: "Ob-havo ma’lumotiga ko‘ra, bo‘ronli bo‘ladi." },
          hint: { en: "The forecast says + it + will + be + adjective.", ru: "The forecast says + it + will + be + прилагательное.", uz: "The forecast says + it + will + be + sifat." },
          why: { en: "The forecast says it will be stormy. — future: will be.", ru: "The forecast says it will be stormy. — будущее время: will be.", uz: "The forecast says it will be stormy. — kelasi zamon: will be." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weather-x-e12", kind: "mc",
          instr: { en: "Answer the question about the text “Weather news”.", ru: "Ответьте на вопрос по тексту «Weather news».", uz: "“Weather news” matni bo‘yicha savolga javob bering." },
          prompt: "Why are some flights late?",
          options: ["It's often foggy near the airport in the morning.", "There was a storm near Chimgan.", "There is a heatwave in Termez."], answer: 0,
          hint: { en: "Find the word airport in the text.", ru: "Найдите в тексте слово airport.", uz: "Matndan airport so‘zini toping." },
          why: { en: "The text says: in the mornings it's often foggy near Tashkent airport, so some flights are late.", ru: "В тексте: in the mornings it's often foggy near Tashkent airport, so some flights are late.", uz: "Matnda: in the mornings it's often foggy near Tashkent airport, so some flights are late." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weather-x-e13", kind: "mc",
          instr: { en: "Answer the question about the text “Weather news”.", ru: "Ответьте на вопрос по тексту «Weather news».", uz: "“Weather news” matni bo‘yicha savolga javob bering." },
          prompt: "What will the temperature be in Termez at the weekend?",
          options: ["38 degrees", "47 degrees", "33 degrees"], answer: 0,
          wrong: {
            1: { en: "47 degrees was yesterday.", ru: "47 градусов было вчера.", uz: "47 daraja kecha edi." },
            2: { en: "33 degrees is for Tashkent.", ru: "33 градуса — это в Ташкенте.", uz: "33 daraja — Toshkent uchun." },
          },
          hint: { en: "Read the forecast for the weekend.", ru: "Прочитайте прогноз на выходные.", uz: "Dam olish kunlari prognozini o‘qing." },
          why: { en: "The temperature will fall a little, to 38 degrees in Termez.", ru: "Температура немного понизится — до 38 градусов в Термезе.", uz: "Harorat biroz pasayadi — Termizda 38 darajagacha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weather-x-e14", kind: "listen", instr: LISTEN,
          say: "Tonight there will be strong wind and snow in Moscow. The temperature will fall to minus twelve.",
          prompt: "What will the temperature be tonight?",
          options: ["minus 12", "minus 2", "12"], answer: 0,
          hint: { en: "Listen for the word minus and the number.", ru: "Слушайте слово minus и число.", uz: "minus so‘zi va raqamga quloq soling." },
          why: { en: "The temperature will fall to minus twelve (−12°).", ru: "Температура упадёт до минус двенадцати (−12°).", uz: "Harorat minus o‘n ikkigacha (−12°) tushadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weather-x-e15", kind: "dict", instr: DICT,
          say: "There was a heatwave in July.",
          answer: ["There was a heatwave in July.", "There was a heat wave in July."],
          hint: { en: "Six words. July has a capital letter.", ru: "Шесть слов. July — с большой буквы.", uz: "Olti so‘z. July bosh harf bilan." },
          why: { en: "There was a heatwave in July. — a heatwave is countable, so it has a.", ru: "There was a heatwave in July. — heatwave исчисляемое, поэтому с a.", uz: "There was a heatwave in July. — heatwave sanaladi, shuning uchun a bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weather-x-e16", kind: "fill",
          instr: { en: "Write the adjective.", ru: "Напишите прилагательное.", uz: "Sifatni yozing." },
          prompt: "There is a lot of snow and wind. It's very ___ today.",
          answer: ["snowy", "windy", "stormy", "cold"],
          tr: { ru: "Много снега и ветра. Сегодня очень снежно.", uz: "Qor va shamol ko‘p. Bugun juda qorli." },
          hint: { en: "snow + y", ru: "snow + y", uz: "snow + y" },
          why: { en: "It's + adjective: It's very snowy (windy is also possible).", ru: "It's + прилагательное: It's very snowy (можно и windy).", uz: "It's + sifat: It's very snowy (windy ham bo‘ladi)." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then describe today's weather in your city in two sentences.",
          ru: "Послушайте и повторите. Затем опишите сегодняшнюю погоду в вашем городе двумя предложениями.",
          uz: "Tinglang va takrorlang. Keyin shahringizdagi bugungi ob-havoni ikki gap bilan tasvirlab bering.",
        },
        lines: [
          { voice: "f", text: "It's very foggy this morning.", tr: { ru: "Сегодня утром очень туманно.", uz: "Bugun ertalab juda tumanli." } },
          { voice: "m", text: "There was a terrible storm last night.", tr: { ru: "Вчера ночью была ужасная буря.", uz: "Kecha kechasi dahshatli bo‘ron bo‘ldi." } },
          { voice: "f2", text: "We heard thunder and saw lightning.", tr: { ru: "Мы слышали гром и видели молнию.", uz: "Biz momaqaldiroqni eshitdik va chaqmoqni ko‘rdik." } },
          { voice: "m2", text: "The temperature rose to forty-five degrees.", tr: { ru: "Температура поднялась до сорока пяти градусов.", uz: "Harorat qirq besh darajagacha ko‘tarildi." } },
          { voice: "f", text: "The forecast says it will be cooler at the weekend.", tr: { ru: "По прогнозу на выходных будет прохладнее.", uz: "Prognozga ko‘ra, dam olish kunlari salqinroq bo‘ladi." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write a short weather report for your city (50–80 words): yesterday, today and tomorrow. Use It's + adjective, There is / There was + noun, and the temperature in degrees.",
          ru: "Напишите короткий прогноз погоды для своего города (50–80 слов): вчера, сегодня и завтра. Используйте It's + прилагательное, There is / There was + существительное и температуру в градусах.",
          uz: "Shahringiz uchun qisqa ob-havo ma’lumoti yozing (50–80 so‘z): kecha, bugun va ertaga. It's + sifat, There is / There was + ot va darajalardagi haroratni ishlating.",
        },
        tips: [
          { en: "Past: There was a storm. It was windy. The temperature rose / fell.", ru: "Прошлое: There was a storm. It was windy. The temperature rose / fell.", uz: "O‘tgan zamon: There was a storm. It was windy. The temperature rose / fell." },
          { en: "Future: The forecast says it will be… / There will be…", ru: "Будущее: The forecast says it will be… / There will be…", uz: "Kelasi zamon: The forecast says it will be… / There will be…" },
        ],
        model: "Here is the weather for Tashkent. Yesterday there was a big storm in the evening, with thunder, lightning and heavy rain. Some streets were under water. Today it's foggy in the morning, but in the afternoon it's sunny and warm. The temperature is 24 degrees. Tomorrow the forecast says it will be windy, and the temperature will fall to 18 degrees. Take a jacket!",
        modelTr: {
          ru: "Погода в Ташкенте. Вчера вечером была сильная гроза — гром, молния и ливень. Некоторые улицы затопило. Сегодня утром туманно, но днём солнечно и тепло. Температура 24 градуса. Завтра, по прогнозу, будет ветрено, и температура упадёт до 18 градусов. Возьмите куртку!",
          uz: "Toshkent ob-havosi. Kecha kechqurun momaqaldiroq, chaqmoq va jala bilan kuchli bo‘ron bo‘ldi. Ba’zi ko‘chalarni suv bosdi. Bugun ertalab tumanli, lekin tushdan keyin quyoshli va iliq. Harorat 24 daraja. Ertaga, prognozga ko‘ra, shamolli bo‘ladi va harorat 18 darajagacha tushadi. Kurtka olib oling!",
        },
      },
    ],
    quiz: [
      {
        id: "a2-weather-x-q1", kind: "mc", instr: CHOOSE,
        prompt: "___ a flood in our village last spring.",
        options: ["It was", "There was", "There were"], answer: 1,
        hint: { en: "a flood is one noun.", ru: "a flood — одно существительное.", uz: "a flood — bitta ot." },
        why: { en: "There was + a + singular noun: There was a flood.", ru: "There was + a + существительное в единственном числе: There was a flood.", uz: "There was + a + birlikdagi ot: There was a flood." },
      },
      {
        id: "a2-weather-x-q2", kind: "mc", instr: CHOOSE,
        prompt: "Look out of the window! It's really ___.",
        options: ["fog", "storm", "windy"], answer: 2,
        hint: { en: "After It's → adjective.", ru: "После It's → прилагательное.", uz: "It's dan keyin → sifat." },
        why: { en: "windy is an adjective. fog and storm are nouns (It's foggy / It's stormy).", ru: "windy — прилагательное. fog и storm — существительные (It's foggy / It's stormy).", uz: "windy — sifat. fog va storm — otlar (It's foggy / It's stormy)." },
      },
      {
        id: "a2-weather-x-q3", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "The flash of light in a thunderstorm is called ___.",
        answer: ["lightning"],
        tr: { ru: "Вспышка света во время грозы называется молнией.", uz: "Momaqaldiroqli bo‘rondagi yorug‘lik chaqnashi chaqmoq deyiladi." },
        hint: { en: "You see it; you hear thunder.", ru: "Её видят; гром — слышат.", uz: "Uni ko‘rasiz; momaqaldiroqni eshitasiz." },
        why: { en: "lightning (no e) = the flash you see.", ru: "lightning (без e) — вспышка, которую видно.", uz: "lightning (e siz) — ko‘rinadigan chaqnash." },
      },
      {
        id: "a2-weather-x-q4", kind: "fix", instr: FIX,
        sentence: "Last night the temperature falled to zero.", at: 4, answer: ["fell"],
        hint: { en: "fall is irregular.", ru: "fall — неправильный глагол.", uz: "fall — noto‘g‘ri fe’l." },
        why: { en: "fall → fell: Last night the temperature fell to zero.", ru: "Прошедшее время от fall — fell: Last night the temperature fell to zero.", uz: "fall → fell: Last night the temperature fell to zero." },
      },
      {
        id: "a2-weather-x-q5", kind: "listen", instr: LISTEN,
        say: "There is thick fog on the roads this morning, so please drive slowly.",
        prompt: "What is the problem this morning?",
        options: ["Fog", "A flood", "Snow"], answer: 0,
        hint: { en: "You can't see far.", ru: "Далеко не видно.", uz: "Uzoqni ko‘rib bo‘lmaydi." },
        why: { en: "There is thick fog on the roads.", ru: "На дорогах густой туман — There is thick fog.", uz: "Yo‘llarda quyuq tuman — There is thick fog." },
      },
    ],
  },
];
