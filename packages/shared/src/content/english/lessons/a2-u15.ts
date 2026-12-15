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
  {
    id: "a2-suggest", level: "a2", unit: "a2-u15", title: "Suggestions: Let's…, Why don't we…",
    mins: 15, skills: ["speaking", "grammar", "listening"],
    goal: {
      en: "You will be able to make suggestions with Let's…, Why don't we…?, How about…?, What about…?, Shall we…? and We could…, accept or refuse a suggestion politely, and plan a party with friends.",
      ru: "Вы сможете предлагать что-то сделать с помощью Let's…, Why don't we…?, How about…?, What about…?, Shall we…? и We could…, вежливо принимать и отклонять предложения и планировать праздник с друзьями.",
      uz: "Siz Let's…, Why don't we…?, How about…?, What about…?, Shall we…? va We could… yordamida taklif bera olasiz, taklifni xushmuomalalik bilan qabul qilish yoki rad etishni va do‘stlar bilan bazm rejalashtirishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Six ways to make a suggestion", ru: "Шесть способов что-то предложить", uz: "Taklif berishning oltita usuli" },
        body: {
          en: "When you want to do something together with other people, you make a suggestion. The phrases are short, but the verb after each one has a different form, so learn them as chunks. After Let's, Why don't we, Shall we and We could, use the base verb (go, meet, have). After How about and What about, use verb + -ing (going, having) or a noun (pizza, Saturday). Never put to after Let's: Let's go, NOT Let's to go.",
          ru: "Когда вы хотите сделать что-то вместе с другими, вы делаете предложение. Фразы короткие, но после каждой глагол стоит в своей форме, поэтому учите их целыми блоками. После Let's, Why don't we, Shall we и We could — глагол в начальной форме без to (go, meet, have). После How about и What about — глагол + -ing (going, having) или существительное (pizza, Saturday). После Let's никогда не ставится to: Let's go, а НЕ Let's to go — хотя по-русски «давай пойдём».",
          uz: "Boshqalar bilan birga biror ish qilmoqchi bo‘lsangiz, taklif berasiz. Iboralar qisqa, lekin har biridan keyin fe’l o‘z shaklida keladi, shuning uchun ularni tayyor bo‘lak sifatida yodlang. Let's, Why don't we, Shall we va We could dan keyin — to siz asosiy fe’l (go, meet, have). How about va What about dan keyin — fe’l + -ing (going, having) yoki ot (pizza, Saturday). Let's dan keyin hech qachon to qo‘yilmaydi: Let's go, Let's to go — XATO.",
        },
        rules: [
          { en: "Let's + base verb: Let's go to the park. · Negative: Let's not stay at home.", ru: "Let's + глагол без to: Let's go to the park. · Отрицание: Let's not stay at home.", uz: "Let's + to siz fe’l: Let's go to the park. · Inkor: Let's not stay at home." },
          { en: "Why don't we + base verb?: Why don't we have a picnic?", ru: "Why don't we + глагол?: Why don't we have a picnic? (= давай устроим пикник)", uz: "Why don't we + fe’l?: Why don't we have a picnic? (= keling, piknik qilaylik)" },
          { en: "How about / What about + verb-ing or noun?: How about having a party? · What about Saturday?", ru: "How about / What about + глагол-ing или существительное?: How about having a party? · What about Saturday?", uz: "How about / What about + fe’l-ing yoki ot?: How about having a party? · What about Saturday?" },
          { en: "Shall we + base verb?: Shall we meet at six? · We could + base verb: We could invite Timur.", ru: "Shall we + глагол?: Shall we meet at six? · We could + глагол: We could invite Timur. (We could звучит мягче)", uz: "Shall we + fe’l?: Shall we meet at six? · We could + fe’l: We could invite Timur. (We could yumshoqroq eshitiladi)" },
        ],
        pattern: "Let's / Why don't we / Shall we / We could + go · How about / What about + going",
      },
      {
        t: "explain",
        head: { en: "Saying yes and saying no politely", ru: "Как согласиться и как вежливо отказаться", uz: "Rozi bo‘lish va xushmuomalalik bilan rad etish" },
        body: {
          en: "To accept a suggestion, say: Good idea! / Great idea! / Sounds good! / Why not? / OK, let's do that. To refuse, don't just say No — in English it sounds rude. Use three steps: a soft phrase + a reason + a new suggestion. For example: I'm not sure… The café is expensive. Why don't we cook at home? Other soft phrases: I'd rather not. / That's a nice idea, but… / Maybe another time. Be careful: Why not? means yes, but Why don't we…? is a suggestion.",
          ru: "Чтобы принять предложение, скажите: Good idea! / Great idea! / Sounds good! / Why not? / OK, let's do that. Чтобы отказаться, не говорите просто No — по-английски это звучит грубо. Используйте три шага: мягкая фраза + причина + новое предложение. Например: I'm not sure… The café is expensive. Why don't we cook at home? Другие мягкие фразы: I'd rather not (я бы не хотел). / That's a nice idea, but… / Maybe another time (может, в другой раз). Внимание: Why not? значит «да, почему бы и нет», а Why don't we…? — это предложение.",
          uz: "Taklifni qabul qilish uchun: Good idea! / Great idea! / Sounds good! / Why not? / OK, let's do that. Rad etish uchun shunchaki No demang — inglizchada bu qo‘pol eshitiladi. Uch qadamdan foydalaning: yumshoq ibora + sabab + yangi taklif. Masalan: I'm not sure… The café is expensive. Why don't we cook at home? Boshqa yumshoq iboralar: I'd rather not (yaxshisi, yo‘q). / That's a nice idea, but… / Maybe another time (balki boshqa safar). Diqqat: Why not? — “ha, nega endi yo‘q”, Why don't we…? esa taklif.",
        },
        rules: [
          { en: "Yes: Good idea! · Sounds good! · Why not? · OK, let's do that.", ru: "Да: Good idea! · Sounds good! · Why not? · OK, let's do that.", uz: "Ha: Good idea! · Sounds good! · Why not? · OK, let's do that." },
          { en: "Soft no: I'm not sure… · I'd rather not. · That's a nice idea, but… · Maybe another time.", ru: "Мягкое «нет»: I'm not sure… · I'd rather not. · That's a nice idea, but… · Maybe another time.", uz: "Yumshoq “yo‘q”: I'm not sure… · I'd rather not. · That's a nice idea, but… · Maybe another time." },
          { en: "Polite no = soft phrase + reason + new idea: I'd rather not go out. It's raining. How about watching a film?", ru: "Вежливый отказ = мягкая фраза + причина + новая идея: I'd rather not go out. It's raining. How about watching a film?", uz: "Muloyim rad = yumshoq ibora + sabab + yangi g‘oya: I'd rather not go out. It's raining. How about watching a film?" },
          { en: "I'd rather not + base verb: I'd rather not go. (NOT I'd rather not to go)", ru: "I'd rather not + глагол без to: I'd rather not go. (НЕ I'd rather not to go)", uz: "I'd rather not + to siz fe’l: I'd rather not go. (I'd rather not to go — XATO)" },
        ],
        pattern: "soft phrase + reason + new suggestion",
      },
      {
        t: "examples",
        items: [
          {
            en: "Let's have a party for Madina's birthday!", tr: { ru: "Давай устроим праздник на день рождения Мадины!", uz: "Keling, Madinaning tug‘ilgan kuniga bazm qilaylik!" }, hl: "Let's have",
            note: { en: "Let's = Let us. It includes you and me.", ru: "Let's = Let us («давай(те)»). Включает и говорящего.", uz: "Let's = Let us (“keling, …-aylik”). Gapiruvchi ham kiradi." },
          },
          { en: "Let's not invite too many people.", tr: { ru: "Давай не будем приглашать слишком много людей.", uz: "Keling, juda ko‘p odamni taklif qilmaylik." }, hl: "Let's not invite" },
          { en: "Why don't we make plov?", tr: { ru: "Почему бы нам не приготовить плов?", uz: "Palov qilsak-chi?" }, hl: "Why don't we make" },
          {
            en: "How about ordering pizza?", tr: { ru: "Как насчёт того, чтобы заказать пиццу?", uz: "Pitsa buyurtma qilsak-chi?" }, hl: "How about ordering",
            note: { en: "After How about: verb + -ing.", ru: "После How about — глагол + -ing.", uz: "How about dan keyin — fe’l + -ing." },
          },
          { en: "What about Saturday evening?", tr: { ru: "А как насчёт субботнего вечера?", uz: "Shanba kuni kechqurun-chi?" }, hl: "What about" },
          { en: "Shall we meet at my place at six?", tr: { ru: "Встретимся у меня в шесть?", uz: "Soat oltida menikida uchrashamizmi?" }, hl: "Shall we meet" },
          { en: "We could decorate the room with balloons.", tr: { ru: "Мы могли бы украсить комнату шарами.", uz: "Xonani sharlar bilan bezatsak bo‘lardi." }, hl: "We could decorate" },
          { en: "Good idea! I'll bring the cake.", tr: { ru: "Хорошая идея! Я принесу торт.", uz: "Yaxshi fikr! Men tort olib kelaman." }, hl: "Good idea!" },
          { en: "I'm not sure. Saturday is a busy day for me.", tr: { ru: "Не уверен. Суббота у меня загруженный день.", uz: "Bilmadim. Shanba men uchun band kun." }, hl: "I'm not sure." },
          {
            en: "I'd rather not go to a restaurant. It's too expensive.", tr: { ru: "Я бы не хотел идти в ресторан. Это слишком дорого.", uz: "Yaxshisi, restoranga bormaylik. U juda qimmat." }, hl: "I'd rather not go",
            note: { en: "I'd rather not = I would rather not. No to after it.", ru: "I'd rather not = I would rather not («я бы предпочёл не…»). После него без to.", uz: "I'd rather not = I would rather not (“yaxshisi, …-mayman”). Undan keyin to qo‘yilmaydi." },
          },
          { en: "That's a nice idea, but Aziz doesn't eat meat.", tr: { ru: "Хорошая мысль, но Азиз не ест мясо.", uz: "Yaxshi fikr, lekin Aziz go‘sht yemaydi." }, hl: "That's a nice idea, but" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "suggest", ipa: "/səˈdʒest/", pos: "verb", def: { en: "to give an idea for other people to think about", ru: "предлагать идею другим", uz: "boshqalarga g‘oya taklif qilmoq" }, tr: { ru: "предлагать", uz: "taklif qilmoq" }, ex: "Lola suggested a picnic.", exTr: { ru: "Лола предложила пикник.", uz: "Lola piknikni taklif qildi." } },
          { w: "suggestion", ipa: "/səˈdʒes.tʃən/", pos: "noun", def: { en: "an idea or a plan that you give to others", ru: "идея или план, которые вы предлагаете другим", uz: "boshqalarga berilgan g‘oya yoki reja" }, tr: { ru: "предложение (идея)", uz: "taklif" }, ex: "Thanks for your suggestion!", exTr: { ru: "Спасибо за предложение!", uz: "Taklifingiz uchun rahmat!" } },
          { w: "idea", ipa: "/aɪˈdɪə/", pos: "noun", def: { en: "a thought or a plan", ru: "мысль или план", uz: "fikr yoki reja" }, tr: { ru: "идея", uz: "g‘oya, fikr" }, ex: "That's a great idea!", exTr: { ru: "Отличная идея!", uz: "Zo‘r fikr!" } },
          { w: "organise", ipa: "/ˈɔː.ɡə.naɪz/", pos: "verb", def: { en: "to plan and prepare an event", ru: "планировать и готовить мероприятие", uz: "tadbirni rejalashtirib, tayyorlamoq" }, tr: { ru: "организовать", uz: "tashkil qilmoq" }, ex: "Who is organising the party?", exTr: { ru: "Кто организует праздник?", uz: "Bazmni kim tashkil qilyapti?" } },
          { w: "surprise party", ipa: "/səˈpraɪz ˌpɑː.ti/", pos: "noun", def: { en: "a party that is a secret for the person it is for", ru: "праздник, о котором виновник торжества не знает заранее", uz: "kimning sharafiga bo‘lsa, o‘sha odamdan sir tutiladigan bazm" }, tr: { ru: "вечеринка-сюрприз", uz: "kutilmagan bazm, syurpriz" }, ex: "We're planning a surprise party for Dad.", exTr: { ru: "Мы планируем вечеринку-сюрприз для папы.", uz: "Dadamga syurpriz bazm rejalashtiryapmiz." } },
          { w: "balloon", ipa: "/bəˈluːn/", pos: "noun", def: { en: "a small colourful rubber bag full of air", ru: "маленький цветной резиновый шарик с воздухом", uz: "havo bilan to‘ldirilgan kichik rangli rezina shar" }, tr: { ru: "воздушный шар", uz: "havo shari" }, ex: "We need fifty balloons!", exTr: { ru: "Нам нужно пятьдесят шаров!", uz: "Bizga ellikta shar kerak!" } },
          { w: "snacks", ipa: "/snæks/", pos: "noun", def: { en: "small amounts of food, like crisps, nuts or fruit", ru: "лёгкая еда: чипсы, орехи, фрукты", uz: "yengil taomlar: chips, yong‘oq, meva" }, tr: { ru: "закуски", uz: "yengil taomlar, gazaklar" }, ex: "Can you bring some snacks?", exTr: { ru: "Можешь принести закуски?", uz: "Biroz gazak olib kela olasanmi?" } },
          { w: "place", ipa: "/pleɪs/", pos: "noun", def: { en: "my / your place = my / your home", ru: "my / your place = мой / твой дом", uz: "my / your place = mening / sening uying" }, tr: { ru: "(у меня) дома", uz: "uy (menikida)" }, ex: "Let's meet at my place.", exTr: { ru: "Давай встретимся у меня.", uz: "Menikida uchrashaylik." } },
          { w: "sounds good", ipa: "/ˌsaʊndz ˈɡʊd/", pos: "phrase", def: { en: "a friendly way to say yes to an idea", ru: "дружелюбный способ согласиться с идеей", uz: "g‘oyaga do‘stona “ha” deyish usuli" }, tr: { ru: "звучит хорошо, давай", uz: "zo‘r, kelishdik" }, ex: "Pizza at seven? Sounds good!", exTr: { ru: "Пицца в семь? Давай!", uz: "Soat yettida pitsa? Kelishdik!" } },
          { w: "I'd rather not", ipa: "/aɪd ˌrɑː.ðə ˈnɒt/", pos: "phrase", def: { en: "a polite way to say no", ru: "вежливый способ сказать «нет»", uz: "muloyim “yo‘q” deyish usuli" }, tr: { ru: "я бы не хотел", uz: "yaxshisi, yo‘q" }, ex: "I'd rather not go out tonight.", exTr: { ru: "Я бы не хотел выходить сегодня вечером.", uz: "Bugun kechqurun chiqmasam yaxshi." } },
          { w: "another time", ipa: "/əˌnʌð.ə ˈtaɪm/", pos: "phrase", def: { en: "not now, maybe later", ru: "не сейчас, может быть, позже", uz: "hozir emas, balki keyinroq" }, tr: { ru: "в другой раз", uz: "boshqa safar" }, ex: "Sorry, I'm busy. Maybe another time.", exTr: { ru: "Извини, я занят. Может, в другой раз.", uz: "Kechir, bandman. Balki boshqa safar." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Aziz", voice: "m", text: "Madina's birthday is next Saturday. Let's organise a surprise party for her!", tr: { ru: "У Мадины день рождения в следующую субботу. Давайте устроим ей вечеринку-сюрприз!", uz: "Madinaning tug‘ilgan kuni kelasi shanba. Keling, unga syurpriz bazm uyushtiraylik!" } },
          { who: "Lola", voice: "f", text: "Great idea! Why don't we have it at a restaurant?", tr: { ru: "Отличная идея! Почему бы не устроить её в ресторане?", uz: "Zo‘r fikr! Restoranda o‘tkazsak-chi?" } },
          { who: "Timur", voice: "m2", text: "I'm not sure. Restaurants are expensive. How about having it at my place? My parents are away that weekend.", tr: { ru: "Не уверен. Рестораны дорогие. Как насчёт того, чтобы устроить её у меня? Родителей в те выходные не будет.", uz: "Bilmadim. Restoranlar qimmat. Menikida o‘tkazsak-chi? O‘sha dam olish kunlari ota-onam yo‘q." } },
          { who: "Lola", voice: "f", text: "Sounds good! Shall we invite everyone from our class?", tr: { ru: "Отлично! Пригласим весь наш класс?", uz: "Zo‘r! Butun sinfimizni taklif qilamizmi?" } },
          { who: "Aziz", voice: "m", text: "I'd rather not. Timur's flat isn't very big. We could invite just ten people.", tr: { ru: "Лучше не надо. Квартира у Тимура не очень большая. Мы могли бы пригласить только десять человек.", uz: "Yaxshisi, yo‘q. Temurning kvartirasi unchalik katta emas. Faqat o‘n kishini taklif qilsak bo‘ladi." } },
          { who: "Timur", voice: "m2", text: "That's true. And what about food? Shall we cook plov?", tr: { ru: "Это правда. А что с едой? Приготовим плов?", uz: "To‘g‘ri. Ovqat-chi? Palov qilamizmi?" } },
          { who: "Lola", voice: "f", text: "Plov takes too long. Why don't we order pizza and make some snacks?", tr: { ru: "Плов готовится слишком долго. Почему бы не заказать пиццу и не сделать закуски?", uz: "Palov juda uzoq pishadi. Pitsa buyurtma qilib, gazaklar tayyorlasak-chi?" } },
          { who: "Aziz", voice: "m", text: "Perfect. And let's not say anything to Madina. It's a surprise!", tr: { ru: "Отлично. И давайте ничего не говорить Мадине. Это сюрприз!", uz: "Ajoyib. Va Madinaga hech narsa demaylik. Bu syurpriz!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Let's to go to the cinema.", right: "Let's go to the cinema.",
            why: { en: "After Let's use the base verb without to. Russian «давай пойдём» and Uzbek «boraylik» don't help here.", ru: "После Let's — глагол без to. Не переводите «давай(те)» дословно.", uz: "Let's dan keyin to siz fe’l keladi. «boraylik» ni so‘zma-so‘z tarjima qilmang." },
          },
          {
            wrong: "How about go to the park?", right: "How about going to the park?",
            why: { en: "After How about / What about use verb + -ing.", ru: "После How about / What about — глагол + -ing.", uz: "How about / What about dan keyin — fe’l + -ing." },
          },
          {
            wrong: "Why don't we to invite Olga?", right: "Why don't we invite Olga?",
            why: { en: "Why don't we + base verb, with no to.", ru: "Why don't we + глагол без to.", uz: "Why don't we + to siz fe’l." },
          },
          {
            wrong: "Shall we going now?", right: "Shall we go now?",
            why: { en: "Shall is a modal verb: after it, the base verb.", ru: "Shall — модальный глагол: после него начальная форма глагола.", uz: "Shall — modal fe’l: undan keyin fe’lning asosiy shakli keladi." },
          },
          {
            wrong: "I'd rather not to come.", right: "I'd rather not come.",
            why: { en: "I'd rather (not) + base verb, with no to.", ru: "I'd rather (not) + глагол без to.", uz: "I'd rather (not) + to siz fe’l." },
          },
          {
            wrong: "What about we meet at five?", right: "What about meeting at five?",
            why: { en: "What about + -ing, not a full sentence. Or say: Why don't we meet at five?", ru: "What about + -ing, а не целое предложение. Или: Why don't we meet at five?", uz: "What about + -ing, to‘liq gap emas. Yoki: Why don't we meet at five?" },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-suggest-e1", kind: "match",
          instr: { en: "Match the phrase with what it does.", ru: "Соедините фразу с её функцией.", uz: "Iborani vazifasi bilan moslang." },
          pairs: [
            { en: "Good idea!", m: { en: "You accept a suggestion.", ru: "Вы принимаете предложение.", uz: "Taklifni qabul qilasiz." } },
            { en: "I'd rather not.", m: { en: "You say no politely.", ru: "Вы вежливо отказываетесь.", uz: "Muloyimlik bilan rad etasiz." } },
            { en: "How about…?", m: { en: "You make a suggestion.", ru: "Вы что-то предлагаете.", uz: "Taklif berasiz." } },
            { en: "Maybe another time.", m: { en: "You say not now, but maybe later.", ru: "Вы говорите «не сейчас, может, позже».", uz: "“Hozir emas, balki keyinroq” deysiz." } },
            { en: "Why not?", m: { en: "You say yes.", ru: "Вы говорите «да».", uz: "“Ha” deysiz." } },
          ],
          hint: { en: "Why not? is a happy yes.", ru: "Why not? — это радостное «да».", uz: "Why not? — quvnoq “ha”." },
          why: { en: "Good idea! and Why not? = yes; I'd rather not and Maybe another time = polite no; How about…? = a suggestion.", ru: "Good idea! и Why not? — «да»; I'd rather not и Maybe another time — вежливое «нет»; How about…? — предложение.", uz: "Good idea! va Why not? — “ha”; I'd rather not va Maybe another time — muloyim “yo‘q”; How about…? — taklif." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-suggest-e2", kind: "mc", instr: CHOOSE,
          prompt: "Let's ___ to the cinema tonight.",
          options: ["go", "to go", "going"], answer: 0,
          wrong: {
            1: { en: "No to after Let's.", ru: "После Let's не ставится to.", uz: "Let's dan keyin to qo‘yilmaydi." },
            2: { en: "-ing is for How about / What about.", ru: "-ing — после How about / What about.", uz: "-ing — How about / What about dan keyin." },
          },
          hint: { en: "Let's + base verb.", ru: "Let's + начальная форма глагола.", uz: "Let's + fe’lning asosiy shakli." },
          why: { en: "Let's go to the cinema tonight.", ru: "Let's go to the cinema tonight. — Давай сходим сегодня в кино.", uz: "Let's go to the cinema tonight. — Keling, bugun kinoga boraylik." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-suggest-e3", kind: "mc", instr: CHOOSE,
          prompt: "How about ___ a cake for Mum?",
          options: ["make", "making", "to make"], answer: 1,
          wrong: {
            0: { en: "After How about we need -ing.", ru: "После How about нужно -ing.", uz: "How about dan keyin -ing kerak." },
            2: { en: "No to after How about.", ru: "После How about не бывает to.", uz: "How about dan keyin to bo‘lmaydi." },
          },
          hint: { en: "How about + -ing.", ru: "How about + -ing.", uz: "How about + -ing." },
          why: { en: "How about making a cake for Mum?", ru: "How about making a cake for Mum? — Может, испечём маме торт?", uz: "How about making a cake for Mum? — Onamga tort pishirsak-chi?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-suggest-e4", kind: "fill",
          instr: { en: "Write the correct form of the verb in brackets.", ru: "Напишите правильную форму глагола в скобках.", uz: "Qavs ichidagi fe’lning to‘g‘ri shaklini yozing." },
          prompt: "Why don't we ___ (invite) Olga and Tom?",
          answer: ["invite"],
          tr: { ru: "Почему бы нам не пригласить Ольгу и Тома?", uz: "Olga bilan Tomni taklif qilsak-chi?" },
          hint: { en: "Why don't we + base verb.", ru: "Why don't we + глагол в начальной форме.", uz: "Why don't we + asosiy fe’l." },
          why: { en: "After Why don't we use the base verb: Why don't we invite Olga and Tom?", ru: "После Why don't we — начальная форма: Why don't we invite Olga and Tom?", uz: "Why don't we dan keyin asosiy fe’l: Why don't we invite Olga and Tom?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-suggest-e5", kind: "fill",
          instr: { en: "Write the correct form of the verb in brackets.", ru: "Напишите правильную форму глагола в скобках.", uz: "Qavs ichidagi fe’lning to‘g‘ri shaklini yozing." },
          prompt: "What about ___ (have) the party in the garden?",
          answer: ["having"],
          tr: { ru: "Как насчёт того, чтобы устроить праздник в саду?", uz: "Bazmni bog‘da o‘tkazsak-chi?" },
          hint: { en: "What about + -ing. have loses its e.", ru: "What about + -ing. У have выпадает e.", uz: "What about + -ing. have dagi e tushib qoladi." },
          why: { en: "What about having the party in the garden? (have → having)", ru: "Правильно: What about having the party in the garden? (have → having)", uz: "What about having the party in the garden? (have → having)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-suggest-e6", kind: "fill",
          instr: { en: "Write the missing word. It starts with S.", ru: "Впишите пропущенное слово. Оно начинается на S.", uz: "Tushirib qoldirilgan so‘zni yozing. U S harfi bilan boshlanadi." },
          prompt: "___ we meet at the metro station at five?",
          answer: ["Shall", "Should"],
          tr: { ru: "Встретимся у станции метро в пять?", uz: "Soat beshda metro bekatida uchrashamizmi?" },
          hint: { en: "A question for suggestions: ___ we + verb?", ru: "Вопрос-предложение: ___ we + глагол?", uz: "Taklif-savol: ___ we + fe’l?" },
          why: { en: "Shall we meet…? is a polite suggestion as a question.", ru: "Shall we meet…? — вежливое предложение в форме вопроса.", uz: "Shall we meet…? — savol shaklidagi muloyim taklif." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-suggest-e7", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which suggestions are correct?",
          options: ["Let's buy some balloons.", "Why don't we to call Dilnoza?", "How about watching a film?", "Shall we going to the park?", "We could cook plov together."],
          answer: [0, 2, 4],
          hint: { en: "Check the verb after each phrase.", ru: "Проверьте глагол после каждой фразы.", uz: "Har bir iboradan keyingi fe’lni tekshiring." },
          why: { en: "Why don't we call (no to). Shall we go (base verb, not -ing). The other three are correct.", ru: "Why don't we call (без to). Shall we go (начальная форма, не -ing). Остальные три правильные.", uz: "Why don't we call (to siz). Shall we go (asosiy shakl, -ing emas). Qolgan uchtasi to‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-suggest-e8", kind: "fix", instr: FIX,
          sentence: "How about make a fruit salad?", at: 2, answer: ["making"],
          hint: { en: "How about + ?", ru: "How about + ?", uz: "How about + ?" },
          why: { en: "How about + -ing: How about making a fruit salad?", ru: "Правильно: How about + -ing: How about making a fruit salad?", uz: "How about + -ing: How about making a fruit salad?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-suggest-e9", kind: "fix", instr: FIX,
          sentence: "We could invites Timur and his sister.", at: 2, answer: ["invite"],
          hint: { en: "could + base verb, never -s.", ru: "could + начальная форма, никогда не -s.", uz: "could + asosiy fe’l, hech qachon -s emas." },
          why: { en: "After could, the verb has no -s: We could invite Timur and his sister.", ru: "После could глагол без -s: We could invite Timur and his sister.", uz: "could dan keyin fe’l -s olmaydi: We could invite Timur and his sister." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-suggest-e10", kind: "order", instr: ORDER_Q,
          words: ["Why", "don't", "we", "have", "a", "picnic?"], extra: ["to"],
          tr: { ru: "Почему бы нам не устроить пикник?", uz: "Piknik qilsak-chi?" },
          hint: { en: "Why don't we + verb…? One word is extra.", ru: "Why don't we + глагол…? Одно слово лишнее.", uz: "Why don't we + fe’l…? Bitta so‘z ortiqcha." },
          why: { en: "Why don't we have a picnic? — no to after we.", ru: "Why don't we have a picnic? — после we нет to.", uz: "Why don't we have a picnic? — we dan keyin to yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-suggest-e11", kind: "order", instr: ORDER_Q,
          words: ["How", "about", "going", "to", "the", "cinema?"], extra: ["go"],
          tr: { ru: "Как насчёт того, чтобы сходить в кино?", uz: "Kinoga borsak-chi?" },
          hint: { en: "How about + -ing. One word is extra.", ru: "How about + -ing. Одно слово лишнее.", uz: "How about + -ing. Bitta so‘z ortiqcha." },
          why: { en: "How about going to the cinema? — “go” is extra.", ru: "How about going to the cinema? — go лишнее.", uz: "How about going to the cinema? — “go” ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-suggest-e12", kind: "mc", instr: CHOOSE,
          prompt: "A: Let's go swimming in the lake. B: ___ The water is very cold today.",
          options: ["Good idea!", "I'd rather not.", "Why not?"], answer: 1,
          wrong: {
            0: { en: "Good idea! is yes — but B gives a reason against it.", ru: "Good idea! — это «да», а B называет причину против.", uz: "Good idea! — “ha”, lekin B qarshi sabab aytyapti." },
            2: { en: "Why not? means yes.", ru: "Why not? значит «да».", uz: "Why not? “ha” degani." },
          },
          hint: { en: "B says the water is cold: is that yes or no?", ru: "B говорит, что вода холодная: это «да» или «нет»?", uz: "B suv sovuq deyapti: bu “ha”mi yoki “yo‘q”mi?" },
          why: { en: "A soft no + a reason: I'd rather not. The water is very cold today.", ru: "Мягкое «нет» + причина: I'd rather not. The water is very cold today.", uz: "Yumshoq “yo‘q” + sabab: I'd rather not. The water is very cold today." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-suggest-e13", kind: "mc", instr: CHOOSE,
          prompt: "Your friend suggests a party on Saturday, but you are busy. Which answer is the most polite?",
          options: ["No. Bad idea.", "That's a nice idea, but I'm busy on Saturday. How about Sunday?", "I don't want."], answer: 1,
          hint: { en: "soft phrase + reason + new idea", ru: "мягкая фраза + причина + новая идея", uz: "yumshoq ibora + sabab + yangi g‘oya" },
          why: { en: "It has all three steps: That's a nice idea, but… + I'm busy + How about Sunday? The other answers sound rude.", ru: "Здесь все три шага: That's a nice idea, but… + I'm busy + How about Sunday? Остальные ответы звучат грубо.", uz: "Bunda uchala qadam bor: That's a nice idea, but… + I'm busy + How about Sunday? Boshqa javoblar qo‘pol eshitiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-suggest-e14", kind: "mc",
          instr: { en: "Answer the question about the dialogue.", ru: "Ответьте на вопрос по диалогу.", uz: "Dialog bo‘yicha savolga javob bering." },
          prompt: "Why doesn't Timur want the party at a restaurant?",
          options: ["Restaurants are expensive.", "His flat is big.", "Madina doesn't like restaurants."], answer: 0,
          hint: { en: "Read Timur's first line.", ru: "Прочитайте первую реплику Тимура.", uz: "Temurning birinchi gapini o‘qing." },
          why: { en: "Timur says: I'm not sure. Restaurants are expensive. — a soft phrase + a reason.", ru: "Тимур говорит: I'm not sure. Restaurants are expensive. — мягкая фраза + причина.", uz: "Temur: I'm not sure. Restaurants are expensive. — yumshoq ibora + sabab." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-suggest-e15", kind: "listen", instr: LISTEN,
          say: "Why don't we meet at the bus stop at half past four? Then we can buy the balloons together.",
          prompt: "Where do they want to meet?",
          options: ["At the bus stop", "At the shop", "At the park"], answer: 0,
          hint: { en: "Listen after the word meet.", ru: "Слушайте после слова meet.", uz: "meet so‘zidan keyin quloq soling." },
          why: { en: "Why don't we meet at the bus stop at half past four?", ru: "Why don't we meet at the bus stop at half past four? — на остановке в половине пятого.", uz: "Why don't we meet at the bus stop at half past four? — soat to‘rt yarimda bekatda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-suggest-e16", kind: "dict", instr: DICT,
          say: "Shall we invite Olga too?",
          answer: ["Shall we invite Olga too?", "Shall we invite Olga, too?"],
          hint: { en: "Five words. A question.", ru: "Пять слов. Вопрос.", uz: "Beshta so‘z. So‘roq gap." },
          why: { en: "Shall we invite Olga too? — Shall we + base verb.", ru: "Shall we invite Olga too? — Shall we + начальная форма.", uz: "Shall we invite Olga too? — Shall we + asosiy fe’l." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you and Sara are planning a party for your teacher. Read Sara's lines, then answer as You. Accept one idea and politely refuse one idea with a reason.",
          ru: "Ролевая игра: вы с Сарой планируете праздник для учителя. Прочитайте реплики Сары и отвечайте за You. Примите одну идею и вежливо откажитесь от другой, назвав причину.",
          uz: "Rolli o‘yin: siz va Sara ustozingiz uchun bazm rejalashtiryapsiz. Saraning gaplarini o‘qing va You nomidan javob bering. Bitta g‘oyani qabul qiling, boshqasini sabab bilan muloyim rad eting.",
        },
        lines: [
          { who: "Sara", voice: "f", text: "Our teacher's birthday is on Friday. Let's do something special!", tr: { ru: "У нашего учителя день рождения в пятницу. Давай сделаем что-нибудь особенное!", uz: "Ustozimizning tug‘ilgan kuni juma kuni. Keling, biror maxsus narsa qilaylik!" } },
          { who: "You", voice: "m", text: "Good idea! Why don't we decorate the classroom with balloons?", tr: { ru: "Хорошая идея! Почему бы не украсить класс шарами?", uz: "Yaxshi fikr! Sinfni sharlar bilan bezatsak-chi?" } },
          { who: "Sara", voice: "f", text: "Sounds good. How about buying a big cake from the shop?", tr: { ru: "Отлично. Как насчёт большого торта из магазина?", uz: "Zo‘r. Do‘kondan katta tort olsak-chi?" } },
          { who: "You", voice: "m", text: "I'm not sure. Shop cakes are expensive. We could make a cake at home.", tr: { ru: "Не уверен. Торты из магазина дорогие. Мы могли бы испечь торт дома.", uz: "Bilmadim. Do‘kon tortlari qimmat. Uyda tort pishirsak bo‘ladi." } },
          { who: "Sara", voice: "f", text: "OK, let's do that. Shall we meet at my place on Thursday?", tr: { ru: "Хорошо, давай так. Встретимся у меня в четверг?", uz: "Mayli, shunday qilamiz. Payshanba kuni menikida uchrashamizmi?" } },
          { who: "You", voice: "m", text: "Why not? See you on Thursday!", tr: { ru: "Почему бы и нет? До четверга!", uz: "Nega endi yo‘q? Payshanbagacha!" } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write a message to your class group chat (50–80 words). Your friend Olga has a birthday on Friday. Make at least three suggestions (place, time, food, present) with different phrases, and politely say no to one idea from another friend.",
          ru: "Напишите сообщение в чат класса (50–80 слов). У вашей подруги Ольги в пятницу день рождения. Сделайте минимум три предложения (место, время, еда, подарок) разными фразами и вежливо откажитесь от одной идеи другого друга.",
          uz: "Sinf guruh chatiga xabar yozing (50–80 so‘z). Dugonangiz Olgaga juma kuni tug‘ilgan kun. Turli iboralar bilan kamida uchta taklif bering (joy, vaqt, ovqat, sovg‘a) va boshqa do‘stning bitta g‘oyasini muloyimlik bilan rad eting.",
        },
        tips: [
          { en: "Use different phrases: Let's…, Why don't we…?, How about…?, Shall we…?, We could…", ru: "Используйте разные фразы: Let's…, Why don't we…?, How about…?, Shall we…?, We could…", uz: "Turli iboralarni ishlating: Let's…, Why don't we…?, How about…?, Shall we…?, We could…" },
          { en: "For a polite no: soft phrase + reason + new idea.", ru: "Вежливый отказ: мягкая фраза + причина + новая идея.", uz: "Muloyim rad: yumshoq ibora + sabab + yangi g‘oya." },
          { en: "Check the verb: How about + -ing, the others + base verb.", ru: "Проверьте глагол: How about + -ing, остальные + начальная форма.", uz: "Fe’lni tekshiring: How about + -ing, qolganlari + asosiy shakl." },
        ],
        model: "Hi everyone! Olga's birthday is on Friday, so let's do something special for her. Why don't we have a picnic in the park on Saturday afternoon? We could bring sandwiches, fruit and a big cake. How about buying her a book? She loves reading. Tom, a restaurant is a nice idea, but it's quite expensive for us. Shall we meet at the park gate at three? Let me know!",
        modelTr: {
          ru: "Всем привет! У Ольги в пятницу день рождения, давайте сделаем для неё что-нибудь особенное. Почему бы не устроить пикник в парке в субботу днём? Мы могли бы принести бутерброды, фрукты и большой торт. Как насчёт того, чтобы подарить ей книгу? Она любит читать. Том, ресторан — хорошая идея, но для нас это довольно дорого. Встретимся у ворот парка в три? Напишите!",
          uz: "Hammaga salom! Juma kuni Olganing tug‘ilgan kuni, keling, unga biror maxsus narsa qilaylik. Shanba kuni tushdan keyin bog‘da piknik qilsak-chi? Sendvich, meva va katta tort olib borsak bo‘ladi. Unga kitob sovg‘a qilsak-chi? U kitob o‘qishni yaxshi ko‘radi. Tom, restoran yaxshi fikr, lekin biz uchun ancha qimmat. Soat uchda bog‘ darvozasi oldida uchrashamizmi? Javob yozinglar!",
        },
      },
    ],
    quiz: [
      {
        id: "a2-suggest-q1", kind: "mc", instr: CHOOSE,
        prompt: "It's hot. Let's ___ some ice cream.",
        options: ["to buy", "buy", "buying"], answer: 1,
        hint: { en: "Let's + base verb.", ru: "Let's + начальная форма.", uz: "Let's + asosiy fe’l." },
        why: { en: "Let's buy some ice cream. — no to, no -ing.", ru: "Let's buy some ice cream. — без to и без -ing.", uz: "Let's buy some ice cream. — to ham, -ing ham yo‘q." },
      },
      {
        id: "a2-suggest-q2", kind: "fill",
        instr: { en: "Write the correct form of the verb in brackets.", ru: "Напишите правильную форму глагола в скобках.", uz: "Qavs ichidagi fe’lning to‘g‘ri shaklini yozing." },
        prompt: "How about ___ (watch) a film at my place?",
        answer: ["watching"],
        tr: { ru: "Как насчёт того, чтобы посмотреть фильм у меня?", uz: "Menikida film ko‘rsak-chi?" },
        hint: { en: "How about + -ing.", ru: "How about + -ing.", uz: "How about + -ing." },
        why: { en: "How about watching a film at my place?", ru: "Правильно: How about watching a film at my place?", uz: "How about watching a film at my place?" },
      },
      {
        id: "a2-suggest-q3", kind: "fix", instr: FIX,
        sentence: "What about invite Olga and her brother?", at: 2, answer: ["inviting"],
        hint: { en: "What about + ?", ru: "What about + ?", uz: "What about + ?" },
        why: { en: "What about + -ing: What about inviting Olga and her brother?", ru: "Правильно: What about + -ing: What about inviting Olga and her brother?", uz: "What about + -ing: What about inviting Olga and her brother?" },
      },
      {
        id: "a2-suggest-q4", kind: "mc", instr: CHOOSE,
        prompt: "A: Shall we play football after school? B: ___ I've got a lot of homework today.",
        options: ["Sounds good!", "Maybe another time.", "Let's do that."], answer: 1,
        hint: { en: "B has homework: yes or no?", ru: "У B много уроков: «да» или «нет»?", uz: "B ning uy vazifasi ko‘p: “ha”mi yoki “yo‘q”mi?" },
        why: { en: "Maybe another time is a polite no, and B gives a reason.", ru: "Maybe another time — вежливый отказ, и B называет причину.", uz: "Maybe another time — muloyim rad, B sababini ham aytyapti." },
      },
      {
        id: "a2-suggest-q5", kind: "order", instr: ORDER_Q,
        words: ["Shall", "we", "decorate", "the", "room?"], extra: ["decorating"],
        tr: { ru: "Украсим комнату?", uz: "Xonani bezatamizmi?" },
        hint: { en: "Shall we + base verb. One word is extra.", ru: "Shall we + начальная форма. Одно слово лишнее.", uz: "Shall we + asosiy fe’l. Bitta so‘z ortiqcha." },
        why: { en: "Shall we decorate the room? — after Shall we, no -ing.", ru: "Shall we decorate the room? — после Shall we не бывает -ing.", uz: "Shall we decorate the room? — Shall we dan keyin -ing bo‘lmaydi." },
      },
    ],
  },
  {
    id: "a2-agree", level: "a2", unit: "a2-u15", title: "Agreeing and disagreeing politely",
    mins: 15, skills: ["speaking", "grammar", "listening"],
    goal: {
      en: "You will be able to agree (I agree, You're right, So do I, Neither do I) and disagree politely (I'm not sure about that, I see your point, but…) in a friendly discussion, and avoid the mistake “I am agree”.",
      ru: "Вы сможете соглашаться (I agree, You're right, So do I, Neither do I) и вежливо возражать (I'm not sure about that, I see your point, but…) в дружеском разговоре и перестанете говорить «I am agree».",
      uz: "Siz do‘stona suhbatda rozilik bildira olasiz (I agree, You're right, So do I, Neither do I) va muloyimlik bilan e’tiroz bildira olasiz (I'm not sure about that, I see your point, but…), shuningdek “I am agree” xatosidan qutulasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Agreeing: agree is a verb", ru: "Согласие: agree — это глагол", uz: "Rozilik: agree — bu fe’l" },
        body: {
          en: "In English, agree is a verb, like like or want. So we say I agree, not I am agree. The negative is I don't agree, and a question is Do you agree? To name the person, use with: I agree with you / with Madina. Other ways to agree: You're right. That's true. Exactly! (= 100% yes). Me too.",
          ru: "По-английски agree — это глагол, как like или want. Поэтому говорим I agree, а не I am agree. В русском «я согласен» — краткое прилагательное со скрытым «есть», отсюда и ошибка. Отрицание — I don't agree, вопрос — Do you agree? Человека вводим через with: I agree with you / with Madina. Другие способы согласиться: You're right (ты прав). That's true (это правда). Exactly! (точно! = 100% да). Me too (я тоже).",
          uz: "Ingliz tilida agree — like yoki want kabi fe’l. Shuning uchun I agree deymiz, I am agree emas. O‘zbekcha “men roziman” dagi “-man” ni am deb tarjima qilish xato beradi. Inkor shakli — I don't agree, so‘roq — Do you agree? Kishini with bilan kiritamiz: I agree with you / with Madina. Rozilik bildirishning boshqa usullari: You're right (haqsan). That's true (to‘g‘ri). Exactly! (aynan! = 100% ha). Me too (men ham).",
        },
        rules: [
          { en: "I agree. · I agree with you. · I don't agree. · Do you agree?", ru: "I agree. · I agree with you. · I don't agree. · Do you agree?", uz: "I agree. · I agree with you. · I don't agree. · Do you agree?" },
          { en: "NOT: I am agree · I am not agree · I agree you", ru: "НЕЛЬЗЯ: I am agree · I am not agree · I agree you", uz: "XATO: I am agree · I am not agree · I agree you" },
          { en: "More ways to say yes: You're right. · That's true. · Exactly!", ru: "Ещё способы согласиться: You're right. · That's true. · Exactly!", uz: "Rozilikning boshqa usullari: You're right. · That's true. · Exactly!" },
        ],
        pattern: "I + agree + with + person · I + don't + agree",
      },
      {
        t: "explain",
        head: { en: "So do I · Neither do I", ru: "So do I · Neither do I", uz: "So do I · Neither do I" },
        body: {
          en: "To say “me too” in a short way, use So + auxiliary + I after a positive sentence, and Neither + auxiliary + I after a negative sentence. Take the auxiliary from the first sentence: am / is / are → am; a present simple verb (like, love) → do; can → can; a past simple verb (went, liked) → did. In everyday speech, Me too and Me neither are also correct and easier.",
          ru: "Чтобы коротко сказать «я тоже», используйте So + вспомогательный глагол + I после утвердительного предложения и Neither + вспомогательный глагол + I после отрицательного. Вспомогательный глагол берём из первого предложения: am / is / are → am; глагол в Present Simple (like, love) → do; can → can; глагол в Past Simple (went, liked) → did. В разговоре Me too и Me neither тоже правильны и проще. Обратите внимание: после отрицания «я тоже нет» — это Neither do I, а не So don't I и не Me too.",
          uz: "“Men ham” ni qisqa aytish uchun bo‘lishli gapdan keyin So + yordamchi fe’l + I, inkor gapdan keyin esa Neither + yordamchi fe’l + I ishlatiladi. Yordamchi fe’lni birinchi gapdan olamiz: am / is / are → am; Present Simple fe’li (like, love) → do; can → can; Past Simple fe’li (went, liked) → did. Og‘zaki nutqda Me too va Me neither ham to‘g‘ri va osonroq. Diqqat: inkor gapdan keyin “men ham …-mayman” — Neither do I, So don't I ham, Me too ham emas.",
        },
        rules: [
          { en: "I love festivals. — So do I. / Me too.", ru: "I love festivals. — So do I. / Me too.", uz: "I love festivals. — So do I. / Me too." },
          { en: "I don't like fireworks. — Neither do I. / Me neither.", ru: "I don't like fireworks. — Neither do I. / Me neither.", uz: "I don't like fireworks. — Neither do I. / Me neither." },
          { en: "I'm tired. — So am I. · I'm not hungry. — Neither am I.", ru: "I'm tired. — So am I. · I'm not hungry. — Neither am I.", uz: "I'm tired. — So am I. · I'm not hungry. — Neither am I." },
          { en: "I can dance. — So can I. · I went to the concert. — So did I.", ru: "I can dance. — So can I. · I went to the concert. — So did I.", uz: "I can dance. — So can I. · I went to the concert. — So did I." },
          { en: "Word order: So / Neither + auxiliary + I (NOT So I do).", ru: "Порядок слов: So / Neither + вспомогательный глагол + I (НЕ So I do).", uz: "So‘z tartibi: So / Neither + yordamchi fe’l + I (So I do — XATO)." },
        ],
        pattern: "positive → So + do / am / can / did + I · negative → Neither + do / am / can / did + I",
      },
      {
        t: "explain",
        head: { en: "Disagreeing politely", ru: "Как вежливо не согласиться", uz: "Muloyimlik bilan e’tiroz bildirish" },
        body: {
          en: "You're wrong! or No! sounds rude in English, even between friends. Make your answer softer: first show that you understand the other person, then give your opinion and a reason. Use I think… to give your own opinion.",
          ru: "You're wrong! или просто No! по-английски звучат грубо, даже среди друзей. Смягчайте ответ: сначала покажите, что понимаете собеседника, потом скажите своё мнение и причину. Своё мнение вводите словами I think… (я думаю).",
          uz: "You're wrong! yoki shunchaki No! inglizchada do‘stlar orasida ham qo‘pol eshitiladi. Javobni yumshating: avval suhbatdoshingizni tushunganingizni ko‘rsating, keyin fikringiz va sababini ayting. O‘z fikringizni I think… (menimcha) bilan boshlang.",
        },
        rules: [
          { en: "Soft: I'm not sure about that. · I don't think so. · I don't really agree.", ru: "Мягко: I'm not sure about that. · I don't think so. · I don't really agree.", uz: "Yumshoq: I'm not sure about that. · I don't think so. · I don't really agree." },
          { en: "Understand + disagree: I see your point, but… · That's true, but…", ru: "Понять + возразить: I see your point, but… · That's true, but…", uz: "Tushunish + e’tiroz: I see your point, but… · That's true, but…" },
          { en: "Strong — be careful: I disagree. · That's not true. · You're wrong.", ru: "Резко — осторожно: I disagree. · That's not true. · You're wrong.", uz: "Keskin — ehtiyot bo‘ling: I disagree. · That's not true. · You're wrong." },
        ],
        pattern: "I see your point, but + I think + reason",
      },
      {
        t: "examples",
        items: [
          { en: "I agree with you. The concert was great.", tr: { ru: "Согласен с тобой. Концерт был отличный.", uz: "Senga qo‘shilaman. Konsert zo‘r bo‘ldi." }, hl: "I agree with you" },
          { en: "You're right. It's too cold for a picnic.", tr: { ru: "Ты прав. Для пикника слишком холодно.", uz: "Haqsan. Piknik uchun juda sovuq." }, hl: "You're right" },
          { en: "That's true, but the tickets are very expensive.", tr: { ru: "Это правда, но билеты очень дорогие.", uz: "To‘g‘ri, lekin chiptalar juda qimmat." }, hl: "That's true, but" },
          { en: "I'm not sure about that. I think Saturday is better.", tr: { ru: "Не уверен. Думаю, суббота лучше.", uz: "Bunga ishonchim komil emas. Menimcha, shanba yaxshiroq." }, hl: "I'm not sure about that" },
          { en: "I see your point, but a small party is more fun.", tr: { ru: "Я понимаю тебя, но маленькая вечеринка веселее.", uz: "Fikringni tushunaman, lekin kichik bazm qiziqarliroq." }, hl: "I see your point, but" },
          {
            en: "I don't agree. Navruz is more fun than New Year.", tr: { ru: "Я не согласна. Навруз веселее, чем Новый год.", uz: "Men qo‘shilmayman. Navro‘z Yangi yildan qiziqroq." }, hl: "I don't agree",
            note: { en: "Negative with don't — never I am not agree.", ru: "Отрицание через don't — никогда не I am not agree.", uz: "Inkor don't bilan — hech qachon I am not agree emas." },
          },
          { en: "I love plov. — So do I!", tr: { ru: "Я обожаю плов. — Я тоже!", uz: "Men palovni juda yaxshi ko‘raman. — Men ham!" }, hl: "So do I" },
          {
            en: "I don't like loud music. — Neither do I.", tr: { ru: "Я не люблю громкую музыку. — Я тоже.", uz: "Men baland musiqani yoqtirmayman. — Men ham." }, hl: "Neither do I",
            note: { en: "Neither /ˈnaɪðə/ or /ˈniːðə/ — both are correct.", ru: "Neither произносят /ˈnaɪðə/ или /ˈniːðə/ — оба варианта правильные.", uz: "Neither /ˈnaɪðə/ yoki /ˈniːðə/ deb aytiladi — ikkalasi ham to‘g‘ri." },
          },
          { en: "I'm hungry. — So am I. Let's eat!", tr: { ru: "Я голоден. — Я тоже. Давай поедим!", uz: "Qornim och. — Meniki ham. Keling, ovqatlanaylik!" }, hl: "So am I" },
          { en: "I can't sing. — Neither can I!", tr: { ru: "Я не умею петь. — Я тоже!", uz: "Men qo‘shiq ayta olmayman. — Men ham!" }, hl: "Neither can I" },
          { en: "I went to the festival last year. — So did I.", tr: { ru: "Я ходил на фестиваль в прошлом году. — Я тоже.", uz: "O‘tgan yili festivalga borganman. — Men ham." }, hl: "So did I" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "agree", ipa: "/əˈɡriː/", pos: "verb", def: { en: "to have the same opinion as another person", ru: "иметь то же мнение, что и другой человек", uz: "boshqa odam bilan bir xil fikrda bo‘lmoq" }, tr: { ru: "соглашаться", uz: "rozi bo‘lmoq, qo‘shilmoq" }, ex: "I agree with my sister.", exTr: { ru: "Я согласен с сестрой.", uz: "Men singlimga qo‘shilaman." } },
          { w: "disagree", ipa: "/ˌdɪs.əˈɡriː/", pos: "verb", def: { en: "to have a different opinion", ru: "иметь другое мнение", uz: "boshqacha fikrda bo‘lmoq" }, tr: { ru: "не соглашаться", uz: "qo‘shilmaslik" }, ex: "We often disagree about films.", exTr: { ru: "Мы часто расходимся во мнениях о фильмах.", uz: "Biz filmlar haqida tez-tez turlicha fikrda bo‘lamiz." } },
          { w: "opinion", ipa: "/əˈpɪn.jən/", pos: "noun", def: { en: "what you think about something", ru: "то, что вы думаете о чём-то", uz: "biror narsa haqida nima deb o‘ylashingiz" }, tr: { ru: "мнение", uz: "fikr" }, ex: "What's your opinion?", exTr: { ru: "Какое твоё мнение?", uz: "Sening fikring qanday?" } },
          { w: "point", ipa: "/pɔɪnt/", pos: "noun", def: { en: "an idea in a discussion; I see your point = I understand your idea", ru: "мысль в споре; I see your point = я понимаю твою мысль", uz: "bahsdagi fikr; I see your point = fikringni tushunaman" }, tr: { ru: "мысль, довод", uz: "fikr, dalil" }, ex: "I see your point, but I don't agree.", exTr: { ru: "Понимаю тебя, но не согласен.", uz: "Fikringni tushunaman, lekin qo‘shilmayman." } },
          { w: "right", ipa: "/raɪt/", pos: "adjective", def: { en: "correct; You're right = what you say is true", ru: "верный; You're right = ты прав", uz: "to‘g‘ri; You're right = haqsan" }, tr: { ru: "правый, верный", uz: "haq, to‘g‘ri" }, ex: "You're right, it's too late.", exTr: { ru: "Ты прав, уже слишком поздно.", uz: "Haqsan, juda kech bo‘ldi." } },
          { w: "true", ipa: "/truː/", pos: "adjective", def: { en: "correct, real, not false", ru: "верный, настоящий, не ложный", uz: "to‘g‘ri, haqiqiy, yolg‘on emas" }, tr: { ru: "правда, верно", uz: "rost, to‘g‘ri" }, ex: "That's true, but it's expensive.", exTr: { ru: "Это правда, но это дорого.", uz: "To‘g‘ri, lekin qimmat." } },
          { w: "exactly", ipa: "/ɪɡˈzækt.li/", pos: "adverb", def: { en: "Exactly! = I agree 100%", ru: "Exactly! = полностью согласен", uz: "Exactly! = 100% qo‘shilaman" }, tr: { ru: "точно! именно!", uz: "aynan!" }, ex: "Exactly! That's what I think.", exTr: { ru: "Точно! Я так и думаю.", uz: "Aynan! Men ham shunday o‘ylayman." } },
          { w: "neither", ipa: "/ˈnaɪ.ðə/", pos: "adverb", def: { en: "Neither do I = I also don't", ru: "Neither do I = я тоже не", uz: "Neither do I = men ham …-mayman" }, tr: { ru: "тоже не", uz: "men ham (inkor)" }, ex: "I don't eat meat. — Neither do I.", exTr: { ru: "Я не ем мясо. — Я тоже.", uz: "Men go‘sht yemayman. — Men ham." } },
          { w: "prefer", ipa: "/prɪˈfɜː/", pos: "verb", def: { en: "to like one thing more than another", ru: "любить одно больше, чем другое", uz: "bir narsani boshqasidan ko‘proq yoqtirmoq" }, tr: { ru: "предпочитать", uz: "afzal ko‘rmoq" }, ex: "I prefer summer to winter.", exTr: { ru: "Я предпочитаю лето зиме.", uz: "Men yozni qishdan afzal ko‘raman." } },
          { w: "discuss", ipa: "/dɪˈskʌs/", pos: "verb", def: { en: "to talk about something with other people", ru: "обсуждать что-то с другими", uz: "boshqalar bilan biror narsa haqida gaplashmoq" }, tr: { ru: "обсуждать", uz: "muhokama qilmoq" }, ex: "Let's discuss the plan. (NOT discuss about)", exTr: { ru: "Давайте обсудим план. (НЕ discuss about)", uz: "Rejani muhokama qilaylik. (discuss about — XATO)" } },
          { w: "rude", ipa: "/ruːd/", pos: "adjective", def: { en: "not polite", ru: "невежливый", uz: "odobsiz, qo‘pol" }, tr: { ru: "грубый", uz: "qo‘pol" }, ex: "“You're wrong!” sounds rude.", exTr: { ru: "«Ты не прав!» звучит грубо.", uz: "“Sen noto‘g‘risan!” qo‘pol eshitiladi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Timur", voice: "m", text: "I think New Year is the best holiday of the year. There are presents, fireworks and a big dinner.", tr: { ru: "Я думаю, Новый год — лучший праздник в году. Подарки, салют и большой ужин.", uz: "Menimcha, Yangi yil — yilning eng yaxshi bayrami. Sovg‘alar, mushakbozlik va katta dasturxon." } },
          { who: "Olga", voice: "f2", text: "I agree with you. I love the fireworks at midnight.", tr: { ru: "Согласна с тобой. Я обожаю салют в полночь.", uz: "Senga qo‘shilaman. Yarim tundagi mushakbozlikni juda yaxshi ko‘raman." } },
          { who: "Madina", voice: "f", text: "I see your point, but I think Navruz is better. It's warm, and everybody is outside together.", tr: { ru: "Понимаю вас, но мне кажется, Навруз лучше. Тепло, и все вместе на улице.", uz: "Fikringizni tushunaman, lekin menimcha, Navro‘z yaxshiroq. Iliq, hamma birga tashqarida." } },
          { who: "Timur", voice: "m", text: "That's true, but in March it's often rainy.", tr: { ru: "Это правда, но в марте часто идут дожди.", uz: "To‘g‘ri, lekin martda ko‘pincha yomg‘ir yog‘adi." } },
          { who: "Madina", voice: "f", text: "I'm not sure about that. Last year it was sunny and twenty degrees!", tr: { ru: "Не уверена. В прошлом году было солнечно и двадцать градусов!", uz: "Bunga ishonmayman. O‘tgan yili quyoshli va yigirma daraja edi!" } },
          { who: "Olga", voice: "f2", text: "OK, you're right. And I love sumalak.", tr: { ru: "Ладно, ты права. И я обожаю сумаляк.", uz: "Mayli, haqsan. Men sumalakni ham juda yaxshi ko‘raman." } },
          { who: "Madina", voice: "f", text: "So do I! And I don't like the cold in December.", tr: { ru: "Я тоже! И я не люблю холод в декабре.", uz: "Men ham! Dekabrdagi sovuqni esa yoqtirmayman." } },
          { who: "Timur", voice: "m", text: "Neither do I, actually. Maybe Navruz is better after all!", tr: { ru: "Вообще-то я тоже. Может, Навруз всё-таки лучше!", uz: "Aslida men ham. Balki baribir Navro‘z yaxshiroqdir!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I am agree with you.", right: "I agree with you.",
            why: { en: "agree is a verb, so there is no am. Russian «я согласен» and Uzbek «roziman» make people add am.", ru: "agree — глагол, am не нужен. Ошибка идёт от русского «я согласен».", uz: "agree — fe’l, am kerak emas. Xato o‘zbekcha “roziman” dagi “-man” dan kelib chiqadi." },
          },
          {
            wrong: "I am not agree.", right: "I don't agree.",
            why: { en: "Make the negative like any normal verb: don't + agree.", ru: "Отрицание — как у любого обычного глагола: don't + agree.", uz: "Inkor oddiy fe’l kabi yasaladi: don't + agree." },
          },
          {
            wrong: "I agree you.", right: "I agree with you.",
            why: { en: "agree WITH a person.", ru: "agree WITH кем-то (согласен С тобой).", uz: "agree WITH kimdir (senga qo‘shilaman — I agree with you)." },
          },
          {
            wrong: "I like tea. — So I do.", right: "I like tea. — So do I.",
            why: { en: "After So / Neither, the auxiliary comes BEFORE I.", ru: "После So / Neither вспомогательный глагол стоит ПЕРЕД I.", uz: "So / Neither dan keyin yordamchi fe’l I dan OLDIN keladi." },
          },
          {
            wrong: "I don't like coffee. — Me too.", right: "I don't like coffee. — Me neither. / Neither do I.",
            why: { en: "After a negative sentence use Me neither or Neither do I.", ru: "После отрицательного предложения — Me neither или Neither do I.", uz: "Inkor gapdan keyin — Me neither yoki Neither do I." },
          },
          {
            wrong: "I'm tired. — So do I.", right: "I'm tired. — So am I.",
            why: { en: "The first sentence has am, so the answer has am too.", ru: "В первом предложении am, значит и в ответе am.", uz: "Birinchi gapda am bor, demak javobda ham am bo‘ladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-agree-e1", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is correct?",
          options: ["I am agree.", "I agree.", "I agreeing."], answer: 1,
          wrong: {
            0: { en: "agree is a verb — no am.", ru: "agree — глагол, am не нужен.", uz: "agree — fe’l, am kerak emas." },
            2: { en: "We need the simple form: I agree.", ru: "Нужна простая форма: I agree.", uz: "Oddiy shakl kerak: I agree." },
          },
          hint: { en: "agree works like like: I like → I ___.", ru: "agree ведёт себя как like: I like → I ___.", uz: "agree xuddi like kabi: I like → I ___." },
          why: { en: "I agree. — agree is a normal verb.", ru: "I agree. — agree — обычный глагол.", uz: "I agree. — agree oddiy fe’l." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-agree-e2", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "I don't ___ with you. I think summer is better than winter.",
          answer: ["agree"],
          tr: { ru: "Я с тобой не согласен. Я думаю, лето лучше зимы.", uz: "Men senga qo‘shilmayman. Menimcha, yoz qishdan yaxshiroq." },
          hint: { en: "don't + verb + with", ru: "don't + глагол + with", uz: "don't + fe’l + with" },
          why: { en: "I don't agree with you. — don't + agree.", ru: "Правильно: I don't agree with you. — don't + agree.", uz: "I don't agree with you. — don't + agree." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-agree-e3", kind: "fix", instr: FIX,
          sentence: "I am not agree with Aziz.", at: 1, answer: ["do"],
          hint: { en: "Make the negative like a normal verb.", ru: "Постройте отрицание, как у обычного глагола.", uz: "Inkorni oddiy fe’l kabi yasang." },
          why: { en: "I do not agree with Aziz. (= I don't agree with Aziz.)", ru: "Правильно: I do not agree with Aziz. (= I don't agree with Aziz.)", uz: "I do not agree with Aziz. (= I don't agree with Aziz.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-agree-e4", kind: "mc", instr: CHOOSE,
          prompt: "I love festivals. — ___",
          options: ["So do I.", "So am I.", "Neither do I."], answer: 0,
          wrong: {
            1: { en: "love is a normal verb, not be → do.", ru: "love — обычный глагол, а не be → do.", uz: "love — oddiy fe’l, be emas → do." },
            2: { en: "Neither is for negative sentences.", ru: "Neither — для отрицательных предложений.", uz: "Neither — inkor gaplar uchun." },
          },
          hint: { en: "Positive sentence + present simple verb.", ru: "Утвердительное предложение + глагол в Present Simple.", uz: "Bo‘lishli gap + Present Simple fe’li." },
          why: { en: "Positive, present simple → So do I.", ru: "Утверждение, Present Simple → So do I.", uz: "Bo‘lishli, Present Simple → So do I." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-agree-e5", kind: "mc", instr: CHOOSE,
          prompt: "I'm not ready for the test. — ___",
          options: ["Neither do I.", "Neither am I.", "So am I."], answer: 1,
          wrong: {
            0: { en: "The first sentence has am, not do.", ru: "В первом предложении am, а не do.", uz: "Birinchi gapda do emas, am bor." },
            2: { en: "The sentence is negative → Neither.", ru: "Предложение отрицательное → Neither.", uz: "Gap inkor → Neither." },
          },
          hint: { en: "Negative + am.", ru: "Отрицание + am.", uz: "Inkor + am." },
          why: { en: "I'm not… → Neither am I.", ru: "I'm not… → Neither am I.", uz: "I'm not… → Neither am I." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-agree-e6", kind: "fill",
          instr: { en: "Write the missing auxiliary verb.", ru: "Впишите пропущенный вспомогательный глагол.", uz: "Tushirib qoldirilgan yordamchi fe’lni yozing." },
          prompt: "I went to the Navruz concert. — So ___ I!",
          answer: ["did"],
          tr: { ru: "Я ходил на концерт на Навруз. — Я тоже!", uz: "Men Navro‘z konsertiga bordim. — Men ham!" },
          hint: { en: "went = past simple.", ru: "went — Past Simple.", uz: "went — Past Simple." },
          why: { en: "Past simple → did: So did I.", ru: "Правильно: Past Simple → did: So did I.", uz: "Past Simple → did: So did I." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-agree-e7", kind: "fill",
          instr: { en: "Write the missing auxiliary verb.", ru: "Впишите пропущенный вспомогательный глагол.", uz: "Tushirib qoldirilgan yordamchi fe’lni yozing." },
          prompt: "I can't cook sumalak. — Neither ___ I.",
          answer: ["can"],
          tr: { ru: "Я не умею варить сумаляк. — Я тоже.", uz: "Men sumalak pishira olmayman. — Men ham." },
          hint: { en: "can't → can", ru: "can't → can", uz: "can't → can" },
          why: { en: "Neither is already negative, so use can (not can't): Neither can I.", ru: "Neither уже отрицание, поэтому can, а не can't: Neither can I.", uz: "Neither o‘zi inkor, shuning uchun can't emas, can: Neither can I." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-agree-e8", kind: "fix", instr: FIX,
          sentence: "I'm tired after the party. — So do I.", at: 7, answer: ["am"],
          hint: { en: "Look at the verb in the first sentence.", ru: "Посмотрите на глагол в первом предложении.", uz: "Birinchi gapdagi fe’lga qarang." },
          why: { en: "I'm = I am, so the reply is So am I.", ru: "I'm = I am, поэтому ответ — So am I.", uz: "I'm = I am, shuning uchun javob — So am I." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-agree-e9", kind: "match",
          instr: { en: "Match the phrase with its meaning.", ru: "Соедините фразу с её значением.", uz: "Iborani ma’nosi bilan moslang." },
          pairs: [
            { en: "Exactly!", m: { en: "I agree 100%.", ru: "Полностью согласен.", uz: "100% qo‘shilaman." } },
            { en: "I'm not sure about that.", m: { en: "A soft way to disagree.", ru: "Мягкое несогласие.", uz: "Yumshoq e’tiroz." } },
            { en: "Neither do I.", m: { en: "I agree with a negative sentence.", ru: "Согласие с отрицательным предложением.", uz: "Inkor gapga qo‘shilish." } },
            { en: "I see your point, but…", m: { en: "I understand you, but I think differently.", ru: "Я понимаю тебя, но думаю иначе.", uz: "Seni tushunaman, lekin boshqacha o‘ylayman." } },
            { en: "You're wrong!", m: { en: "A strong, quite rude disagreement.", ru: "Резкое, довольно грубое несогласие.", uz: "Keskin, ancha qo‘pol e’tiroz." } },
          ],
          hint: { en: "Two of them agree; three disagree in different ways.", ru: "Две фразы — согласие, три — несогласие разной силы.", uz: "Ikkitasi rozilik, uchtasi turlicha e’tiroz." },
          why: { en: "Exactly! and Neither do I agree. I'm not sure about that and I see your point, but… disagree politely. You're wrong! is rude.", ru: "Exactly! и Neither do I — согласие. I'm not sure about that и I see your point, but… — вежливое несогласие. You're wrong! — грубо.", uz: "Exactly! va Neither do I — rozilik. I'm not sure about that va I see your point, but… — muloyim e’tiroz. You're wrong! — qo‘pol." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-agree-e10", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Your friend says: “Let's go to the mountains by bike.” Which replies disagree POLITELY?",
          options: ["I see your point, but it's too far by bike.", "You're wrong!", "I'm not sure about that. It's very hot today.", "No. Stupid idea.", "That's true, but we don't have much time."],
          answer: [0, 2, 4],
          hint: { en: "Polite = soft phrase + reason.", ru: "Вежливо = мягкая фраза + причина.", uz: "Muloyim = yumshoq ibora + sabab." },
          why: { en: "The polite answers start softly and give a reason. You're wrong! and No. Stupid idea. sound rude.", ru: "Вежливые ответы начинаются мягко и называют причину. You're wrong! и No. Stupid idea. звучат грубо.", uz: "Muloyim javoblar yumshoq boshlanadi va sabab aytadi. You're wrong! va No. Stupid idea. qo‘pol eshitiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-agree-e11", kind: "order", instr: ORDER,
          words: ["I", "don't", "agree", "with", "you."], extra: ["am"],
          tr: { ru: "Я с тобой не согласен.", uz: "Men senga qo‘shilmayman." },
          hint: { en: "One word is extra — agree is a verb.", ru: "Одно слово лишнее — agree это глагол.", uz: "Bitta so‘z ortiqcha — agree fe’l." },
          why: { en: "I don't agree with you. “am” is extra.", ru: "I don't agree with you. am — лишнее.", uz: "I don't agree with you. “am” ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-agree-e12", kind: "order", instr: ORDER,
          words: ["I", "see", "your", "point,", "but", "it's", "too", "cold."],
          tr: { ru: "Я понимаю тебя, но слишком холодно.", uz: "Fikringni tushunaman, lekin juda sovuq." },
          hint: { en: "Start with I see…", ru: "Начните с I see…", uz: "I see… bilan boshlang." },
          why: { en: "I see your point, but it's too cold. — first understand, then disagree with a reason.", ru: "I see your point, but it's too cold. — сначала понимание, потом возражение с причиной.", uz: "I see your point, but it's too cold. — avval tushunish, keyin sabab bilan e’tiroz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-agree-e13", kind: "mc",
          instr: { en: "Answer the question about the dialogue.", ru: "Ответьте на вопрос по диалогу.", uz: "Dialog bo‘yicha savolga javob bering." },
          prompt: "At the end, what does Timur think?",
          options: ["Maybe Navruz is better.", "New Year is the best holiday.", "March is always rainy."], answer: 0,
          hint: { en: "Read Timur's last line.", ru: "Прочитайте последнюю реплику Тимура.", uz: "Temurning oxirgi gapini o‘qing." },
          why: { en: "Timur says: Neither do I, actually. Maybe Navruz is better after all!", ru: "Тимур говорит: Neither do I, actually. Maybe Navruz is better after all!", uz: "Temur: Neither do I, actually. Maybe Navruz is better after all!" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-agree-e14", kind: "listen", instr: LISTEN,
          say: "Football is the most exciting sport in the world. — I see your point, but I think tennis is more interesting.",
          prompt: "Does the second speaker agree?",
          options: ["Yes, completely.", "No, but the speaker disagrees politely.", "The speaker doesn't say."], answer: 1,
          hint: { en: "Listen for but.", ru: "Слушайте слово but.", uz: "but so‘ziga quloq soling." },
          why: { en: "I see your point, but… is a polite way to disagree.", ru: "I see your point, but… — вежливое несогласие.", uz: "I see your point, but… — muloyim e’tiroz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-agree-e15", kind: "listen", instr: LISTEN,
          say: "I don't really like big parties. — Neither do I. I prefer a quiet evening with a few friends.",
          prompt: "What does the second speaker prefer?",
          options: ["A quiet evening with a few friends", "A big party", "A concert in the park"], answer: 0,
          hint: { en: "Listen after I prefer.", ru: "Слушайте после I prefer.", uz: "I prefer dan keyin quloq soling." },
          why: { en: "Neither do I = I don't like big parties either. Then: I prefer a quiet evening with a few friends.", ru: "Neither do I = я тоже не люблю большие вечеринки. Дальше: I prefer a quiet evening with a few friends.", uz: "Neither do I = men ham katta bazmlarni yoqtirmayman. Keyin: I prefer a quiet evening with a few friends." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-agree-e16", kind: "dict", instr: DICT,
          say: "I'm not sure about that.",
          answer: ["I'm not sure about that.", "I am not sure about that."],
          hint: { en: "Five words. Start with I'm.", ru: "Пять слов. Начинается с I'm.", uz: "Beshta so‘z. I'm bilan boshlanadi." },
          why: { en: "I'm not sure about that. — a soft way to disagree.", ru: "I'm not sure about that. — мягкий способ не согласиться.", uz: "I'm not sure about that. — e’tiroz bildirishning yumshoq usuli." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: Aziz gives his opinions. Read your lines as You: agree with some opinions and disagree politely with others. Then try again with your own real opinions.",
          ru: "Ролевая игра: Азиз высказывает своё мнение. Читайте реплики You: с чем-то соглашайтесь, а с чем-то вежливо спорьте. Потом попробуйте ещё раз со своим настоящим мнением.",
          uz: "Rolli o‘yin: Aziz o‘z fikrlarini aytadi. You qatorlarini o‘qing: ba’zilariga qo‘shiling, ba’zilariga muloyim e’tiroz bildiring. Keyin o‘zingizning haqiqiy fikringiz bilan qayta urinib ko‘ring.",
        },
        lines: [
          { who: "Aziz", voice: "m", text: "I think big weddings are the best. Everybody can come!", tr: { ru: "Я думаю, большие свадьбы — лучшие. Все могут прийти!", uz: "Menimcha, katta to‘ylar eng yaxshisi. Hamma kela oladi!" } },
          { who: "You", voice: "f", text: "I see your point, but big weddings are very expensive.", tr: { ru: "Понимаю тебя, но большие свадьбы очень дорогие.", uz: "Fikringni tushunaman, lekin katta to‘ylar juda qimmat." } },
          { who: "Aziz", voice: "m", text: "That's true. But I love the music and the dancing.", tr: { ru: "Это правда. Но я обожаю музыку и танцы.", uz: "To‘g‘ri. Lekin men musiqa va raqslarni juda yaxshi ko‘raman." } },
          { who: "You", voice: "f", text: "So do I! The music is the best part.", tr: { ru: "Я тоже! Музыка — лучшее, что там есть.", uz: "Men ham! Musiqa — eng zo‘r qismi." } },
          { who: "Aziz", voice: "m", text: "And I don't like long speeches.", tr: { ru: "А длинные речи я не люблю.", uz: "Uzun nutqlarni esa yoqtirmayman." } },
          { who: "You", voice: "f", text: "Neither do I. You're right about that!", tr: { ru: "Я тоже. Тут ты прав!", uz: "Men ham. Bunda haqsan!" } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "A forum question: “Big weddings are better than small weddings. Do you agree?” Write your answer (50–90 words). Agree or disagree politely, give two reasons, and react to another person's comment with So do I / Neither do I or I see your point, but…",
          ru: "Вопрос на форуме: «Большие свадьбы лучше маленьких. Вы согласны?» Напишите ответ (50–90 слов). Вежливо согласитесь или не согласитесь, приведите две причины и отреагируйте на комментарий другого человека с помощью So do I / Neither do I или I see your point, but…",
          uz: "Forumdagi savol: “Katta to‘ylar kichik to‘ylardan yaxshiroq. Qo‘shilasizmi?” Javob yozing (50–90 so‘z). Muloyimlik bilan qo‘shiling yoki e’tiroz bildiring, ikkita sabab keltiring va boshqa kishining fikriga So do I / Neither do I yoki I see your point, but… bilan munosabat bildiring.",
        },
        tips: [
          { en: "Never write I am agree: write I agree / I don't agree.", ru: "Никогда не пишите I am agree: пишите I agree / I don't agree.", uz: "Hech qachon I am agree deb yozmang: I agree / I don't agree deb yozing." },
          { en: "Give reasons with because and use I think…", ru: "Объясняйте причины с because и используйте I think…", uz: "Sabablarni because bilan tushuntiring va I think… dan foydalaning." },
        ],
        model: "Aziz says big weddings are the best. I see his point, but I don't agree with him. Big weddings are fun, that's true, but they are very expensive, and families often borrow money for them. I think a small wedding with close family and friends is better, because you can talk to every guest. My sister had a small wedding last year, and it was beautiful. Lola wrote that she doesn't like very loud music. Neither do I!",
        modelTr: {
          ru: "Азиз пишет, что большие свадьбы — лучшие. Я понимаю его, но не согласна с ним. Большие свадьбы — это весело, это правда, но они очень дорогие, и семьи часто берут на них деньги в долг. Я думаю, маленькая свадьба с близкими родственниками и друзьями лучше, потому что можно поговорить с каждым гостем. У моей сестры в прошлом году была маленькая свадьба, и она была прекрасной. Лола написала, что не любит очень громкую музыку. Я тоже!",
          uz: "Aziz katta to‘ylar eng yaxshisi deb yozibdi. Fikrini tushunaman, lekin unga qo‘shilmayman. Katta to‘ylar qiziqarli, bu to‘g‘ri, lekin ular juda qimmat va oilalar ko‘pincha ular uchun qarz olishadi. Menimcha, yaqin qarindosh va do‘stlar bilan kichik to‘y yaxshiroq, chunki har bir mehmon bilan gaplashish mumkin. Opamning o‘tgan yili kichik to‘yi bo‘lgan, u juda chiroyli o‘tdi. Lola juda baland musiqani yoqtirmasligini yozibdi. Men ham!",
        },
      },
    ],
    quiz: [
      {
        id: "a2-agree-q1", kind: "mc", instr: CHOOSE,
        prompt: "A: This film is boring. B: ___ Let's watch something else.",
        options: ["I am agree.", "I agree.", "I agree you."], answer: 1,
        hint: { en: "agree is a verb.", ru: "agree — глагол.", uz: "agree — fe’l." },
        why: { en: "I agree. — no am, and with a person you need with.", ru: "I agree. — без am, а с человеком нужно with.", uz: "I agree. — am siz, kishi bilan esa with kerak." },
      },
      {
        id: "a2-agree-q2", kind: "mc", instr: CHOOSE,
        prompt: "I don't like snow. — ___",
        options: ["So do I.", "Me too.", "Neither do I."], answer: 2,
        hint: { en: "The first sentence is negative.", ru: "Первое предложение отрицательное.", uz: "Birinchi gap inkor." },
        why: { en: "After a negative: Neither do I (or Me neither).", ru: "После отрицания: Neither do I (или Me neither).", uz: "Inkor gapdan keyin: Neither do I (yoki Me neither)." },
      },
      {
        id: "a2-agree-q3", kind: "fill",
        instr: { en: "Write the missing auxiliary verb.", ru: "Впишите пропущенный вспомогательный глагол.", uz: "Tushirib qoldirilgan yordamchi fe’lni yozing." },
        prompt: "I'm really hungry. — So ___ I!",
        answer: ["am"],
        tr: { ru: "Я очень голоден. — Я тоже!", uz: "Qornim juda och. — Meniki ham!" },
        hint: { en: "I'm = I am.", ru: "I'm = I am.", uz: "I'm = I am." },
        why: { en: "be → So am I.", ru: "be → So am I.", uz: "be → So am I." },
      },
      {
        id: "a2-agree-q4", kind: "fix", instr: FIX,
        sentence: "I am not agree with this idea.", at: 1, answer: ["do"],
        hint: { en: "agree needs do / don't in the negative.", ru: "В отрицании с agree нужно do / don't.", uz: "agree inkorda do / don't talab qiladi." },
        why: { en: "I do not agree with this idea. (= I don't agree.)", ru: "Правильно: I do not agree with this idea. (= I don't agree.)", uz: "I do not agree with this idea. (= I don't agree.)" },
      },
      {
        id: "a2-agree-q5", kind: "mc", instr: CHOOSE,
        prompt: "Your friend says: “Summer is the best season.” You disagree. What is the most polite answer?",
        options: ["You're wrong. Summer is terrible.", "I see your point, but I think spring is better. It isn't so hot.", "No."], answer: 1,
        hint: { en: "Understand + opinion + reason.", ru: "Понимание + мнение + причина.", uz: "Tushunish + fikr + sabab." },
        why: { en: "I see your point, but… + I think… + a reason is polite. The others sound rude.", ru: "I see your point, but… + I think… + причина — вежливо. Остальные варианты звучат грубо.", uz: "I see your point, but… + I think… + sabab — muloyim. Qolganlari qo‘pol eshitiladi." },
      },
    ],
  },
  {
    id: "a2-party-listen", level: "a2", unit: "a2-u15", title: "Listening: planning a party",
    mins: 15, skills: ["listening", "vocabulary", "writing"],
    goal: {
      en: "You will be able to understand friends planning a party, a voicemail invitation and a short radio report about a festival, and note the key details: what, when (date and time), where, who and what to bring.",
      ru: "Вы сможете понимать, как друзья планируют праздник, голосовое приглашение и короткий радиорепортаж о фестивале и записывать главное: что, когда (дата и время), где, кто и что принести.",
      uz: "Siz do‘stlarning bazm rejalashtirishini, ovozli xabardagi taklifni va festival haqidagi qisqa radio xabarni tushuna olasiz hamda asosiy ma’lumotni yozib ola olasiz: nima, qachon (sana va vaqt), qayerda, kim va nima olib kelish kerak.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How to listen for the key information", ru: "Как слушать главное", uz: "Asosiy ma’lumotni qanday tinglash kerak" },
        body: {
          en: "You don't need to understand every word. Before you listen, read the questions and guess the answers. While you listen, catch the five key things in every invitation: What? When? Where? Who? What to bring? Write short notes, not full sentences: Sat 14/6, 7.30, Sara's flat, bring salad. Plans often change in a conversation, so listen for words like actually, not … but …, OK, … is better — the LAST decision is the right answer.",
          ru: "Понимать каждое слово не нужно. Перед прослушиванием прочитайте вопросы и попробуйте угадать ответы. Во время прослушивания ловите пять главных вещей в любом приглашении: What? (что) When? (когда) Where? (где) Who? (кто) What to bring? (что принести). Пишите короткие заметки, а не полные предложения: Sat 14/6, 7.30, Sara's flat, bring salad. В разговоре планы часто меняются, поэтому слушайте слова actually (вообще-то), not … but …, OK, … is better — правильный ответ — ПОСЛЕДНЕЕ решение.",
          uz: "Har bir so‘zni tushunish shart emas. Tinglashdan oldin savollarni o‘qing va javoblarni taxmin qiling. Tinglayotganda har qanday taklifdagi beshta asosiy narsani ilg‘ang: What? (nima) When? (qachon) Where? (qayerda) Who? (kim) What to bring? (nima olib kelish kerak). To‘liq gaplar emas, qisqa qaydlar yozing: Sat 14/6, 7.30, Sara's flat, bring salad. Suhbatda rejalar ko‘pincha o‘zgaradi, shuning uchun actually (aslida), not … but …, OK, … is better kabi so‘zlarga e’tibor bering — to‘g‘ri javob OXIRGI qaror bo‘ladi.",
        },
        rules: [
          { en: "Before: read the questions and guess.", ru: "До: прочитайте вопросы и угадайте ответы.", uz: "Oldin: savollarni o‘qing va taxmin qiling." },
          { en: "While: listen for What? When? Where? Who? What to bring?", ru: "Во время: слушайте What? When? Where? Who? What to bring?", uz: "Tinglash paytida: What? When? Where? Who? What to bring? ga quloq soling." },
          { en: "Notes, not sentences: Sat 14/6 · 7.30 · Sara's flat · fruit.", ru: "Заметки, а не предложения: Sat 14/6 · 7.30 · Sara's flat · fruit.", uz: "Gap emas, qayd: Sat 14/6 · 7.30 · Sara's flat · fruit." },
          { en: "Changes: the last decision counts. “Sunday is difficult. How about Saturday?” → Saturday.", ru: "Изменения: важно последнее решение. «Sunday is difficult. How about Saturday?» → суббота.", uz: "O‘zgarishlar: oxirgi qaror muhim. “Sunday is difficult. How about Saturday?” → shanba." },
        ],
        pattern: "What? · When? · Where? · Who? · What to bring?",
      },
      {
        t: "explain",
        head: { en: "Dates, times and addresses in speech", ru: "Даты, время и адреса на слух", uz: "Og‘zaki nutqda sana, vaqt va manzil" },
        body: {
          en: "Dates are said with ordinal numbers: the fourteenth of June or June the fourteenth; we write 14 June. Times: seven o'clock (7.00), half past seven (7.30), a quarter past six (6.15), a quarter to eight (7.45); p.m. = afternoon or evening. Be careful with -teen and -ty: fifTEEN (15) has stress at the end, FIFty (50) at the start. In English addresses the number comes BEFORE the street: 12 Navoi Street, flat 5.",
          ru: "Даты произносят с порядковыми числительными: the fourteenth of June или June the fourteenth; пишут 14 June. Время: seven o'clock (7.00), half past seven (7.30, «половина восьмого»!), a quarter past six (6.15), a quarter to eight (7.45); p.m. — после полудня, вечером. Осторожно с -teen и -ty: в fifTEEN (15) ударение в конце, в FIFty (50) — в начале. В английском адресе номер дома стоит ПЕРЕД улицей: 12 Navoi Street, flat 5 (квартира 5).",
          uz: "Sanalar tartib sonlar bilan aytiladi: the fourteenth of June yoki June the fourteenth; yozishda 14 June. Vaqt: seven o'clock (7.00), half past seven (7.30, “yetti yarim”), a quarter past six (6.15), a quarter to eight (7.45); p.m. — tushdan keyin, kechqurun. -teen va -ty dan ehtiyot bo‘ling: fifTEEN (15) da urg‘u oxirida, FIFty (50) da esa boshida. Inglizcha manzilda uy raqami ko‘chadan OLDIN keladi: 12 Navoi Street, flat 5 (5-xonadon).",
        },
        rules: [
          { en: "1st first · 2nd second · 3rd third · 14th fourteenth · 20th twentieth · 22nd twenty-second", ru: "1st first · 2nd second · 3rd third · 14th fourteenth · 20th twentieth · 22nd twenty-second", uz: "1st first · 2nd second · 3rd third · 14th fourteenth · 20th twentieth · 22nd twenty-second" },
          { en: "half past seven = 7.30 · a quarter past six = 6.15 · a quarter to eight = 7.45", ru: "half past seven = 7.30 (половина восьмого) · a quarter past six = 6.15 · a quarter to eight = 7.45", uz: "half past seven = 7.30 (yetti yarim) · a quarter past six = 6.15 · a quarter to eight = 7.45" },
          { en: "fifteen (15, stress at the end) · fifty (50, stress at the start)", ru: "fifteen (15, ударение в конце) · fifty (50, ударение в начале)", uz: "fifteen (15, urg‘u oxirida) · fifty (50, urg‘u boshida)" },
          { en: "Address: flat 5, 12 Navoi Street → “flat five, twelve Navoi Street”", ru: "Адрес: flat 5, 12 Navoi Street → «flat five, twelve Navoi Street»", uz: "Manzil: flat 5, 12 Navoi Street → “flat five, twelve Navoi Street”" },
        ],
        pattern: "on + the fourteenth of June · at + half past seven · at + 12 Navoi Street",
      },
      {
        t: "examples",
        items: [
          { en: "Are you free on Saturday evening?", tr: { ru: "Ты свободен в субботу вечером?", uz: "Shanba kuni kechqurun bo‘shmisan?" }, hl: "Are you free" },
          { en: "We're having a party on the fourteenth of June.", tr: { ru: "Четырнадцатого июня у нас вечеринка.", uz: "O‘n to‘rtinchi iyunda bazm qilyapmiz." }, hl: "the fourteenth of June" },
          {
            en: "It starts at half past seven.", tr: { ru: "Начало в половине восьмого.", uz: "Soat yetti yarimda boshlanadi." }, hl: "half past seven",
            note: { en: "half past seven = 7.30 (not 6.30!).", ru: "half past seven = 7.30, «половина восьмого» — не путайте с 6.30!", uz: "half past seven = 7.30, ya’ni “yetti yarim”." },
          },
          { en: "The address is flat five, twelve Navoi Street.", tr: { ru: "Адрес: улица Навои, 12, квартира 5.", uz: "Manzil: Navoiy ko‘chasi, 12-uy, 5-xonadon." }, hl: "flat five, twelve Navoi Street" },
          { en: "Can you bring some fruit or a salad?", tr: { ru: "Можешь принести фрукты или салат?", uz: "Biroz meva yoki salat olib kela olasanmi?" }, hl: "Can you bring" },
          { en: "Please don't tell Madina. It's a surprise!", tr: { ru: "Пожалуйста, не говори Мадине. Это сюрприз!", uz: "Iltimos, Madinaga aytma. Bu syurpriz!" }, hl: "It's a surprise" },
          { en: "Let me know by Thursday if you can come.", tr: { ru: "Дай знать до четверга, сможешь ли ты прийти.", uz: "Kela olasanmi-yo‘qmi, payshanbagacha xabar ber." }, hl: "Let me know by Thursday" },
          {
            en: "Actually, the party is at Sara's flat, not at the café.", tr: { ru: "Вообще-то вечеринка у Сары дома, а не в кафе.", uz: "Aslida bazm kafeda emas, Saraning uyida." }, hl: "not at the café",
            note: { en: "actually + not … = a change of plan. The new information comes first.", ru: "actually + not … = план изменился. Новая информация идёт первой.", uz: "actually + not … = reja o‘zgardi. Yangi ma’lumot birinchi keladi." },
          },
          { en: "The festival takes place in Registan Square.", tr: { ru: "Фестиваль проходит на площади Регистан.", uz: "Festival Registon maydonida bo‘lib o‘tadi." }, hl: "takes place" },
          { en: "Entrance is free for everyone.", tr: { ru: "Вход для всех бесплатный.", uz: "Kirish hamma uchun bepul." }, hl: "Entrance is free" },
          { en: "The concert begins at eight p.m.", tr: { ru: "Концерт начинается в восемь вечера.", uz: "Konsert kechki soat sakkizda boshlanadi." }, hl: "eight p.m." },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "voicemail", ipa: "/ˈvɔɪs.meɪl/", pos: "noun", def: { en: "a spoken message you leave on someone's phone", ru: "голосовое сообщение, которое оставляют на чужом телефоне", uz: "birovning telefoniga qoldiriladigan ovozli xabar" }, tr: { ru: "голосовое сообщение", uz: "ovozli xabar" }, ex: "I left you a voicemail this morning.", exTr: { ru: "Я оставил тебе голосовое сообщение утром.", uz: "Ertalab senga ovozli xabar qoldirdim." } },
          { w: "invitation", ipa: "/ˌɪn.vɪˈteɪ.ʃən/", pos: "noun", def: { en: "when you ask someone to come to an event; also the card or message", ru: "приглашение прийти на событие; также открытка или сообщение", uz: "tadbirga chaqiruv; shuningdek taklifnoma yoki xabar" }, tr: { ru: "приглашение", uz: "taklif, taklifnoma" }, ex: "Thank you for the invitation!", exTr: { ru: "Спасибо за приглашение!", uz: "Taklif uchun rahmat!" } },
          { w: "free", ipa: "/friː/", pos: "adjective", def: { en: "1) not busy; 2) you don't pay", ru: "1) не занят; 2) бесплатный", uz: "1) band emas; 2) bepul" }, tr: { ru: "свободный; бесплатный", uz: "bo‘sh; bepul" }, ex: "Are you free tonight? The concert is free!", exTr: { ru: "Ты свободен сегодня вечером? Концерт бесплатный!", uz: "Bugun kechqurun bo‘shmisan? Konsert bepul!" } },
          { w: "bring", ipa: "/brɪŋ/", pos: "verb", def: { en: "to take something with you to a place (past: brought)", ru: "приносить что-то с собой (прошедшее: brought)", uz: "biror narsani o‘zi bilan olib kelmoq (o‘tgan zamon: brought)" }, tr: { ru: "приносить", uz: "olib kelmoq" }, ex: "Can you bring some music?", exTr: { ru: "Можешь принести музыку?", uz: "Biroz musiqa olib kela olasanmi?" } },
          { w: "address", ipa: "/əˈdres/", pos: "noun", def: { en: "the number, street and city where someone lives", ru: "номер дома, улица и город, где кто-то живёт", uz: "kishi yashaydigan uy raqami, ko‘cha va shahar" }, tr: { ru: "адрес", uz: "manzil" }, ex: "What's your address?", exTr: { ru: "Какой у тебя адрес?", uz: "Manziling qanday?" } },
          { w: "flat", ipa: "/flæt/", pos: "noun", def: { en: "a home on one floor of a big building (US: apartment)", ru: "квартира в многоэтажном доме (в США — apartment)", uz: "ko‘p qavatli uydagi xonadon (AQShda — apartment)" }, tr: { ru: "квартира", uz: "kvartira, xonadon" }, ex: "Their flat is on the fifth floor.", exTr: { ru: "Их квартира на пятом этаже.", uz: "Ularning kvartirasi beshinchi qavatda." } },
          { w: "take place", ipa: "/ˌteɪk ˈpleɪs/", pos: "phrase", def: { en: "to happen (for events)", ru: "проходить, состояться (о событиях)", uz: "bo‘lib o‘tmoq (tadbirlar haqida)" }, tr: { ru: "проходить, состояться", uz: "bo‘lib o‘tmoq" }, ex: "The festival takes place every spring.", exTr: { ru: "Фестиваль проходит каждую весну.", uz: "Festival har bahorda bo‘lib o‘tadi." } },
          { w: "entrance", ipa: "/ˈen.trəns/", pos: "noun", def: { en: "1) the door or gate where you go in; 2) the right to go in", ru: "1) вход, дверь; 2) право войти", uz: "1) kirish joyi, eshik; 2) kirish huquqi" }, tr: { ru: "вход", uz: "kirish" }, ex: "Let's meet at the main entrance.", exTr: { ru: "Встретимся у главного входа.", uz: "Asosiy kirish oldida uchrashaylik." } },
          { w: "stage", ipa: "/steɪdʒ/", pos: "noun", def: { en: "the high place where musicians or actors perform", ru: "возвышение, на котором выступают музыканты или актёры", uz: "musiqachilar yoki aktyorlar chiqish qiladigan baland joy" }, tr: { ru: "сцена", uz: "sahna" }, ex: "The singer came onto the stage.", exTr: { ru: "Певица вышла на сцену.", uz: "Qo‘shiqchi sahnaga chiqdi." } },
          { w: "let me know", ipa: "/ˌlet mi ˈnəʊ/", pos: "phrase", def: { en: "tell me (your answer or news)", ru: "дай мне знать, сообщи", uz: "menga xabar ber" }, tr: { ru: "дай знать", uz: "xabar ber" }, ex: "Let me know if you can come.", exTr: { ru: "Дай знать, если сможешь прийти.", uz: "Kela olsang, xabar ber." } },
          { w: "actually", ipa: "/ˈæk.tʃu.ə.li/", pos: "adverb", def: { en: "in fact; often used when you correct or change something", ru: "на самом деле; часто — когда что-то исправляют или меняют", uz: "aslida; ko‘pincha biror narsani tuzatganda yoki o‘zgartirganda" }, tr: { ru: "вообще-то, на самом деле", uz: "aslida" }, ex: "Actually, the party starts at eight, not seven.", exTr: { ru: "Вообще-то вечеринка начинается в восемь, а не в семь.", uz: "Aslida bazm yettida emas, sakkizda boshlanadi." } },
          { w: "early", ipa: "/ˈɜː.li/", pos: "adverb", def: { en: "before the usual or planned time", ru: "раньше обычного или назначенного времени", uz: "odatdagi yoki belgilangan vaqtdan oldin" }, tr: { ru: "рано, заранее", uz: "erta, barvaqt" }, ex: "Come early to get a good seat.", exTr: { ru: "Приходите пораньше, чтобы занять хорошее место.", uz: "Yaxshi joy egallash uchun barvaqt keling." } },
        ],
      },
      {
        t: "listen",
        title: "A party and a festival",
        intro: {
          en: "You will hear three recordings: 1) Lola, Aziz and Sara plan a surprise party for Madina; 2) Sara leaves a voicemail for Timur; 3) a short radio report about a festival in Samarkand. Listen first without reading. Make notes: What? When? Where? Who? What to bring?",
          ru: "Вы услышите три записи: 1) Лола, Азиз и Сара планируют вечеринку-сюрприз для Мадины; 2) Сара оставляет голосовое сообщение Тимуру; 3) короткий радиорепортаж о фестивале в Самарканде. Сначала слушайте, не читая. Делайте заметки: What? When? Where? Who? What to bring?",
          uz: "Siz uchta yozuvni eshitasiz: 1) Lola, Aziz va Sara Madina uchun syurpriz bazm rejalashtirishadi; 2) Sara Temurga ovozli xabar qoldiradi; 3) Samarqanddagi festival haqida qisqa radio xabar. Avval o‘qimasdan tinglang. Qayd yozing: What? When? Where? Who? What to bring?",
        },
        lines: [
          { who: "Lola", voice: "f", text: "So, Madina's birthday is on Sunday, the fifteenth of June. Why don't we have a surprise party for her?", tr: { ru: "Итак, у Мадины день рождения в воскресенье, пятнадцатого июня. Почему бы не устроить ей вечеринку-сюрприз?", uz: "Xullas, Madinaning tug‘ilgan kuni yakshanba, o‘n beshinchi iyunda. Unga syurpriz bazm qilsak-chi?" } },
          { who: "Aziz", voice: "m", text: "Great idea! But Sunday is difficult. Her family always has lunch together on Sundays. How about Saturday, the fourteenth?", tr: { ru: "Отличная идея! Но воскресенье — сложно. По воскресеньям её семья всегда обедает вместе. Как насчёт субботы, четырнадцатого?", uz: "Zo‘r fikr! Lekin yakshanba qiyin. Yakshanba kunlari uning oilasi doim birga tushlik qiladi. Shanba, o‘n to‘rtinchi-chi?" } },
          { who: "Lola", voice: "f", text: "OK, Saturday is better. Shall we have it at the café near the university?", tr: { ru: "Хорошо, суббота лучше. Устроим её в кафе возле университета?", uz: "Mayli, shanba yaxshiroq. Universitet yonidagi kafeda o‘tkazamizmi?" } },
          { who: "Sara", voice: "f2", text: "I'm not sure about that. The café is expensive. We could have it at my flat. It's big enough for fifteen people.", tr: { ru: "Не уверена. Кафе дорогое. Мы могли бы устроить её у меня в квартире. Там хватит места на пятнадцать человек.", uz: "Bilmadim. Kafe qimmat. Mening kvartiramda o‘tkazsak bo‘ladi. U o‘n besh kishiga yetarli." } },
          { who: "Aziz", voice: "m", text: "Perfect. What time? Seven?", tr: { ru: "Отлично. Во сколько? В семь?", uz: "Ajoyib. Soat nechada? Yettidami?" } },
          { who: "Sara", voice: "f2", text: "Let's say half past seven. Madina finishes work at seven.", tr: { ru: "Давайте в половине восьмого. Мадина заканчивает работу в семь.", uz: "Yetti yarim bo‘lsin. Madina ishni yettida tugatadi." } },
          { who: "Lola", voice: "f", text: "Good. I'll make the cake. Aziz, can you bring the music?", tr: { ru: "Хорошо. Я испеку торт. Азиз, можешь принести музыку?", uz: "Yaxshi. Men tort pishiraman. Aziz, musiqani sen olib kela olasanmi?" } },
          { who: "Aziz", voice: "m", text: "Sure. And Sara, you can decorate the flat with balloons.", tr: { ru: "Конечно. А ты, Сара, можешь украсить квартиру шарами.", uz: "Albatta. Sara, sen esa kvartirani sharlar bilan bezatishing mumkin." } },
          { who: "Sara (voicemail)", voice: "f2", text: "Hi Timur, it's Sara. I'm calling about Madina's birthday. We're having a surprise party for her on Saturday, the fourteenth of June, at my flat. The address is flat five, twelve Navoi Street. The party starts at half past seven, but please come at seven, because we all need to be there before Madina. Can you bring some fruit or a salad? And please don't say anything to Madina! Let me know by Thursday if you can come. Bye!", tr: { ru: "Привет, Тимур, это Сара. Звоню насчёт дня рождения Мадины. В субботу, четырнадцатого июня, мы устраиваем ей вечеринку-сюрприз у меня дома. Адрес: улица Навои, 12, квартира 5. Вечеринка начинается в половине восьмого, но, пожалуйста, приходи к семи: нам всем нужно быть там раньше Мадины. Можешь принести фрукты или салат? И, пожалуйста, ничего не говори Мадине! Дай знать до четверга, сможешь ли прийти. Пока!", uz: "Salom, Temur, bu Sara. Madinaning tug‘ilgan kuni haqida qo‘ng‘iroq qilyapman. Shanba, o‘n to‘rtinchi iyunda mening kvartiramda unga syurpriz bazm qilyapmiz. Manzil: Navoiy ko‘chasi, 12-uy, 5-xonadon. Bazm yetti yarimda boshlanadi, lekin iltimos, soat yettida kel, chunki hammamiz Madinadan oldin u yerda bo‘lishimiz kerak. Biroz meva yoki salat olib kela olasanmi? Iltimos, Madinaga hech narsa dema! Kela olsang, payshanbagacha xabar ber. Xayr!" } },
          { who: "Radio", voice: "m2", text: "And now some festival news. This weekend, the Spring Music Festival takes place in Samarkand. It begins on Friday, the twentieth of March, and finishes on Sunday, the twenty-second. Every evening there are free concerts on the big stage in Registan Square, starting at eight p.m. On Saturday morning, from ten o'clock, families can try traditional food and watch cooks make sumalak in the old way. Entrance to the square is free, but for the Sunday evening concert you need a ticket. Last year more than fifteen thousand people came, so get there early!", tr: { ru: "А теперь новости фестивалей. В эти выходные в Самарканде проходит Весенний музыкальный фестиваль. Он начинается в пятницу, двадцатого марта, и заканчивается в воскресенье, двадцать второго. Каждый вечер на большой сцене на площади Регистан бесплатные концерты, начало в восемь вечера. В субботу утром, с десяти часов, семьи могут попробовать традиционные блюда и посмотреть, как повара готовят сумаляк по-старинному. Вход на площадь бесплатный, но на концерт в воскресенье вечером нужен билет. В прошлом году пришло больше пятнадцати тысяч человек, так что приходите пораньше!", uz: "Endi festival yangiliklari. Bu dam olish kunlari Samarqandda Bahor musiqa festivali bo‘lib o‘tadi. U juma, yigirmanchi martda boshlanib, yakshanba, yigirma ikkinchi martda tugaydi. Har kuni kechqurun Registon maydonidagi katta sahnada bepul konsertlar bo‘ladi, kechki soat sakkizda boshlanadi. Shanba kuni ertalab, soat o‘ndan boshlab oilalar an’anaviy taomlarni tatib ko‘rishi va oshpazlarning sumalakni qadimiy usulda pishirishini tomosha qilishi mumkin. Maydonga kirish bepul, lekin yakshanba kechki konsertiga chipta kerak. O‘tgan yili o‘n besh mingdan ortiq odam keldi, shuning uchun barvaqt boring!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "The party starts at seven and half.", right: "The party starts at half past seven.",
            why: { en: "In English: half past + the hour. (Not like Uzbek “yetti yarim” or Russian «семь с половиной».)", ru: "По-английски: half past + час. Не «семь с половиной» дословно.", uz: "Inglizchada: half past + soat. “Yetti yarim” ni so‘zma-so‘z tarjima qilmang." },
          },
          {
            wrong: "My address is Navoi Street 12.", right: "My address is 12 Navoi Street.",
            why: { en: "In English addresses the house number comes before the street name.", ru: "В английском адресе номер дома стоит перед названием улицы.", uz: "Inglizcha manzilda uy raqami ko‘cha nomidan oldin keladi." },
          },
          {
            wrong: "The party is on the fourteen of June.", right: "The party is on the fourteenth of June.",
            why: { en: "Dates need ordinal numbers: fourteenth, twentieth, twenty-second.", ru: "В датах нужны порядковые числительные: fourteenth, twentieth, twenty-second.", uz: "Sanalarda tartib sonlar kerak: fourteenth, twentieth, twenty-second." },
          },
          {
            wrong: "Thank you for invitation.", right: "Thank you for the invitation.",
            why: { en: "invitation is a countable noun, so it needs an article: the invitation.", ru: "invitation — исчисляемое существительное, ему нужен артикль: the invitation.", uz: "invitation — sanaladigan ot, unga artikl kerak: the invitation." },
          },
          {
            wrong: "Let me know if you can to come.", right: "Let me know if you can come.",
            why: { en: "can + base verb, without to.", ru: "can + глагол без to.", uz: "can + to siz fe’l." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-party-listen-e1", kind: "listen", instr: LISTEN,
          say: "So, Madina's birthday is on Sunday, the fifteenth of June. Why don't we have a surprise party for her?",
          prompt: "When is Madina's birthday?",
          options: ["Sunday, 15 June", "Saturday, 14 June", "Sunday, 5 June"], answer: 0,
          hint: { en: "Listen for the day and the ordinal number.", ru: "Слушайте день недели и порядковое числительное.", uz: "Hafta kuni va tartib songa quloq soling." },
          why: { en: "on Sunday, the fifteenth of June = Sunday, 15 June.", ru: "on Sunday, the fifteenth of June = воскресенье, 15 июня.", uz: "on Sunday, the fifteenth of June = yakshanba, 15-iyun." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-party-listen-e2", kind: "listen", instr: LISTEN,
          say: "Great idea! But Sunday is difficult. Her family always has lunch together on Sundays. How about Saturday, the fourteenth? — OK, Saturday is better.",
          prompt: "When is the party?",
          options: ["On Saturday, 14 June", "On Sunday, 15 June", "On Saturday, 15 June"], answer: 0,
          wrong: {
            1: { en: "That is the birthday. The plan changes: the last decision counts.", ru: "Это день рождения. План меняется — важно последнее решение.", uz: "Bu tug‘ilgan kun. Reja o‘zgaradi — oxirgi qaror muhim." },
          },
          hint: { en: "Listen to the end: the last decision counts.", ru: "Дослушайте до конца: важно последнее решение.", uz: "Oxirigacha tinglang: oxirgi qaror muhim." },
          why: { en: "Sunday is difficult → How about Saturday, the fourteenth? → OK, Saturday is better.", ru: "Правильно: Sunday is difficult → How about Saturday, the fourteenth? → OK, Saturday is better.", uz: "Sunday is difficult → How about Saturday, the fourteenth? → OK, Saturday is better." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-party-listen-e3", kind: "listen", instr: LISTEN,
          say: "I'm not sure about that. The café is expensive. We could have it at my flat. It's big enough for fifteen people.",
          prompt: "Why doesn't Sara want the party at the café?",
          options: ["It's expensive.", "It's too small.", "It's too far."], answer: 0,
          hint: { en: "Listen after I'm not sure about that.", ru: "Слушайте после I'm not sure about that.", uz: "I'm not sure about that dan keyin quloq soling." },
          why: { en: "Sara says: The café is expensive. — a soft no + a reason + a new idea.", ru: "Сара говорит: The café is expensive. — мягкое «нет» + причина + новая идея.", uz: "Sara: The café is expensive. — yumshoq “yo‘q” + sabab + yangi g‘oya." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-party-listen-e4", kind: "listen", instr: LISTEN,
          say: "We could have it at my flat. It's big enough for fifteen people.",
          prompt: "How many people is Sara's flat big enough for?",
          options: ["15", "50", "5"], answer: 0,
          wrong: {
            1: { en: "Fifty has stress at the start: FIF-ty. You heard fif-TEEN.", ru: "В fifty ударение в начале: FIF-ty. Прозвучало fif-TEEN.", uz: "fifty da urg‘u boshida: FIF-ty. Siz fif-TEEN ni eshitdingiz." },
          },
          hint: { en: "-teen or -ty? Listen for the stress.", ru: "-teen или -ty? Слушайте ударение.", uz: "-teen yoki -ty? Urg‘uga quloq soling." },
          why: { en: "fifteen people (15) — stress at the end.", ru: "fifteen people (15) — ударение в конце.", uz: "fifteen people (15) — urg‘u oxirida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-party-listen-e5", kind: "match",
          instr: { en: "Who does what for the party? Match.", ru: "Кто что делает для вечеринки? Соедините.", uz: "Bazm uchun kim nima qiladi? Moslang." },
          pairs: [
            { en: "Lola", m: { en: "makes the cake", ru: "печёт торт", uz: "tort pishiradi" } },
            { en: "Aziz", m: { en: "brings the music", ru: "приносит музыку", uz: "musiqa olib keladi" } },
            { en: "Sara", m: { en: "decorates the flat with balloons", ru: "украшает квартиру шарами", uz: "kvartirani sharlar bilan bezatadi" } },
            { en: "Timur", m: { en: "brings fruit or a salad", ru: "приносит фрукты или салат", uz: "meva yoki salat olib keladi" } },
          ],
          hint: { en: "Lola, Aziz and Sara are in the conversation; Timur is in the voicemail.", ru: "Лола, Азиз и Сара — в разговоре; Тимур — в голосовом сообщении.", uz: "Lola, Aziz va Sara — suhbatda; Temur — ovozli xabarda." },
          why: { en: "I'll make the cake (Lola). Aziz, can you bring the music? Sara, you can decorate the flat. Timur: Can you bring some fruit or a salad?", ru: "I'll make the cake (Лола). Aziz, can you bring the music? Sara, you can decorate the flat. Тимуру: Can you bring some fruit or a salad?", uz: "I'll make the cake (Lola). Aziz, can you bring the music? Sara, you can decorate the flat. Temurga: Can you bring some fruit or a salad?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-party-listen-e6", kind: "listen", instr: LISTEN,
          say: "The party starts at half past seven, but please come at seven, because we all need to be there before Madina.",
          prompt: "What time should Timur come?",
          options: ["7.00", "7.30", "6.30"], answer: 0,
          wrong: {
            1: { en: "7.30 is when the party starts. Sara asks Timur to come earlier.", ru: "В 7.30 начинается вечеринка. Сара просит Тимура прийти раньше.", uz: "7.30 da bazm boshlanadi. Sara Temurdan ertaroq kelishni so‘rayapti." },
            2: { en: "half past seven is 7.30, not 6.30.", ru: "half past seven — это 7.30, а не 6.30.", uz: "half past seven — bu 7.30, 6.30 emas." },
          },
          hint: { en: "Listen after please come at…", ru: "Слушайте после please come at…", uz: "please come at… dan keyin quloq soling." },
          why: { en: "The party starts at 7.30, but please come at seven.", ru: "Вечеринка в 7.30, но Тимура просят прийти в семь.", uz: "Bazm 7.30 da, lekin Temurdan yettida kelish so‘ralmoqda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-party-listen-e7", kind: "dict", instr: DICT,
          say: "The address is flat five, twelve Navoi Street.",
          answer: ["The address is flat five, twelve Navoi Street.", "The address is flat 5, 12 Navoi Street.", "The address is flat five, 12 Navoi Street.", "The address is flat 5, twelve Navoi Street."],
          hint: { en: "Numbers can be words or digits. Navoi Street has capital letters.", ru: "Числа можно писать словами или цифрами. Navoi Street — с больших букв.", uz: "Raqamlarni so‘z yoki son bilan yozish mumkin. Navoi Street bosh harflar bilan." },
          why: { en: "The address is flat five, twelve Navoi Street. — the house number comes before the street.", ru: "The address is flat five, twelve Navoi Street. — номер дома перед улицей.", uz: "The address is flat five, twelve Navoi Street. — uy raqami ko‘chadan oldin." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-party-listen-e8", kind: "fill",
          instr: { en: "Complete Sara's voicemail with one word.", ru: "Дополните голосовое сообщение Сары одним словом.", uz: "Saraning ovozli xabarini bitta so‘z bilan to‘ldiring." },
          prompt: "Let me know by ___ if you can come.",
          answer: ["Thursday"],
          tr: { ru: "Дай знать до четверга, сможешь ли ты прийти.", uz: "Kela olsang, payshanbagacha xabar ber." },
          hint: { en: "A day of the week, two days before Saturday.", ru: "День недели, за два дня до субботы.", uz: "Hafta kuni, shanbadan ikki kun oldin." },
          why: { en: "Sara says: Let me know by Thursday if you can come.", ru: "Сара говорит: Let me know by Thursday if you can come.", uz: "Sara: Let me know by Thursday if you can come." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-party-listen-e9", kind: "mc", instr: CHOOSE,
          prompt: "Sara says “Let me know by Thursday”. What does she want from Timur?",
          options: ["An answer: can he come or not?", "Fruit on Thursday", "A visit on Thursday"], answer: 0,
          hint: { en: "let me know = tell me.", ru: "let me know = сообщи мне.", uz: "let me know = menga xabar ber." },
          why: { en: "Let me know = tell me your answer. Sara wants to know if Timur can come.", ru: "Let me know — дай знать. Сара хочет знать, придёт ли Тимур.", uz: "Let me know — xabar ber. Sara Temur kela olishini bilmoqchi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-party-listen-e10", kind: "listen", instr: LISTEN,
          say: "This weekend, the Spring Music Festival takes place in Samarkand. It begins on Friday, the twentieth of March, and finishes on Sunday, the twenty-second.",
          prompt: "How many days is the festival?",
          options: ["Three", "Two", "Twenty-two"], answer: 0,
          hint: { en: "From Friday to Sunday.", ru: "С пятницы по воскресенье.", uz: "Jumadan yakshanbagacha." },
          why: { en: "Friday 20, Saturday 21 and Sunday 22 March = three days.", ru: "Пятница 20-е, суббота 21-е и воскресенье 22-е марта — три дня.", uz: "Juma 20, shanba 21 va yakshanba 22-mart — uch kun." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-party-listen-e11", kind: "listen", instr: LISTEN,
          say: "Every evening there are free concerts on the big stage in Registan Square, starting at eight p.m.",
          prompt: "Where and when are the concerts?",
          options: ["In Registan Square at 8 p.m.", "In Registan Square at 10 a.m.", "In a park at 8 p.m."], answer: 0,
          wrong: {
            1: { en: "Ten o'clock in the morning is for the food on Saturday.", ru: "В десять утра в субботу — это про еду.", uz: "Ertalab soat o‘nda shanba kuni — taomlar haqida." },
          },
          hint: { en: "Listen for stage, square and p.m.", ru: "Слушайте stage, square и p.m.", uz: "stage, square va p.m. ga quloq soling." },
          why: { en: "Free concerts on the big stage in Registan Square, starting at eight p.m.", ru: "Бесплатные концерты на большой сцене на площади Регистан, начало в восемь вечера.", uz: "Registon maydonidagi katta sahnada bepul konsertlar, kechki soat sakkizda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-party-listen-e12", kind: "listen", instr: LISTEN,
          say: "Entrance to the square is free, but for the Sunday evening concert you need a ticket.",
          prompt: "When do you need a ticket?",
          options: ["For the Sunday evening concert", "For every concert", "To go into the square"], answer: 0,
          hint: { en: "Listen after but.", ru: "Слушайте после but.", uz: "but dan keyin quloq soling." },
          why: { en: "Entrance is free, but for the Sunday evening concert you need a ticket.", ru: "Вход бесплатный, но на концерт в воскресенье вечером нужен билет.", uz: "Kirish bepul, lekin yakshanba kechki konsertiga chipta kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-party-listen-e13", kind: "listen", instr: LISTEN,
          say: "Last year more than fifteen thousand people came, so get there early!",
          prompt: "How many people came last year?",
          options: ["More than 15,000", "More than 50,000", "Fewer than 15,000"], answer: 0,
          hint: { en: "-teen or -ty? And: more or fewer?", ru: "-teen или -ty? И: больше или меньше?", uz: "-teen yoki -ty? Va: ko‘p yoki kam?" },
          why: { en: "more than fifteen thousand = more than 15,000.", ru: "more than fifteen thousand = больше 15 000.", uz: "more than fifteen thousand = 15 000 dan ortiq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-party-listen-e14", kind: "dict", instr: DICT,
          say: "Can you bring some fruit or a salad?",
          answer: ["Can you bring some fruit or a salad?"],
          hint: { en: "Eight words. A question.", ru: "Восемь слов. Вопрос.", uz: "Sakkizta so‘z. So‘roq gap." },
          why: { en: "Can you bring some fruit or a salad? — a polite request.", ru: "Can you bring some fruit or a salad? — вежливая просьба.", uz: "Can you bring some fruit or a salad? — muloyim iltimos." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-party-listen-e15", kind: "fix", instr: FIX,
          sentence: "The party is on Saturday, the fourteen of June.", at: 6, answer: ["fourteenth"],
          hint: { en: "Dates need ordinal numbers.", ru: "В датах нужны порядковые числительные.", uz: "Sanalarda tartib sonlar kerak." },
          why: { en: "the fourteenth of June — ordinal number.", ru: "the fourteenth of June — порядковое числительное.", uz: "the fourteenth of June — tartib son." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-party-listen-e16", kind: "order", instr: ORDER_Q,
          words: ["What", "time", "does", "the", "party", "start?"], extra: ["is"],
          tr: { ru: "Во сколько начинается вечеринка?", uz: "Bazm soat nechada boshlanadi?" },
          hint: { en: "What time + does + subject + verb? One word is extra.", ru: "What time + does + подлежащее + глагол? Одно слово лишнее.", uz: "What time + does + ega + fe’l? Bitta so‘z ortiqcha." },
          why: { en: "What time does the party start? — start is a normal verb, so we use does, not is.", ru: "What time does the party start? — start обычный глагол, поэтому does, а не is.", uz: "What time does the party start? — start oddiy fe’l, shuning uchun is emas, does." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: Timur calls Sara back. Read Sara's lines and answer as Timur (You). Check the details: day, time, address and what to bring.",
          ru: "Ролевая игра: Тимур перезванивает Саре. Прочитайте реплики Сары и отвечайте за Тимура (You). Уточните детали: день, время, адрес и что принести.",
          uz: "Rolli o‘yin: Temur Saraga qayta qo‘ng‘iroq qiladi. Saraning gaplarini o‘qing va Temur (You) nomidan javob bering. Tafsilotlarni aniqlang: kun, vaqt, manzil va nima olib kelish kerakligi.",
        },
        lines: [
          { who: "Sara", voice: "f2", text: "Hello?", tr: { ru: "Алло?", uz: "Allo?" } },
          { who: "You", voice: "m", text: "Hi Sara, it's Timur. Thanks for the invitation! I can come on Saturday.", tr: { ru: "Привет, Сара, это Тимур. Спасибо за приглашение! В субботу я смогу прийти.", uz: "Salom, Sara, bu Temur. Taklif uchun rahmat! Shanba kuni kela olaman." } },
          { who: "Sara", voice: "f2", text: "Great! Can you come at seven? Madina arrives at half past.", tr: { ru: "Отлично! Сможешь прийти к семи? Мадина придёт в половине.", uz: "Zo‘r! Yettida kela olasanmi? Madina yetti yarimda keladi." } },
          { who: "You", voice: "m", text: "Sure. Sorry, what's the address again?", tr: { ru: "Конечно. Извини, повтори адрес.", uz: "Albatta. Kechirasan, manzilni yana bir aytib yubor." } },
          { who: "Sara", voice: "f2", text: "Flat five, twelve Navoi Street.", tr: { ru: "Улица Навои, 12, квартира 5.", uz: "Navoiy ko‘chasi, 12-uy, 5-xonadon." } },
          { who: "You", voice: "m", text: "Got it. I'll bring a fruit salad. See you on Saturday!", tr: { ru: "Понял. Я принесу фруктовый салат. До субботы!", uz: "Tushundim. Meva salati olib kelaman. Shanbagacha!" } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write a message (or a voicemail script) to invite a friend to a party (50–80 words). Say what the party is for, the date and time, the address, what to bring, and ask your friend to reply.",
          ru: "Напишите сообщение (или текст голосового сообщения) с приглашением друга на вечеринку (50–80 слов). Укажите повод, дату и время, адрес, что принести, и попросите друга ответить.",
          uz: "Do‘stingizni bazmga taklif qiluvchi xabar (yoki ovozli xabar matni) yozing (50–80 so‘z). Bazm nima munosabati bilan ekanini, sana va vaqtni, manzilni, nima olib kelish kerakligini yozing va do‘stingizdan javob so‘rang.",
        },
        tips: [
          { en: "Cover all five: What? When? Where? Who? What to bring?", ru: "Ответьте на все пять вопросов: What? When? Where? Who? What to bring?", uz: "Beshala savolga javob bering: What? When? Where? Who? What to bring?" },
          { en: "on + date, at + time: on the third of May, at half past six.", ru: "on + дата, at + время: on the third of May, at half past six.", uz: "on + sana, at + vaqt: on the third of May, at half past six." },
          { en: "End with Let me know by… / Hope you can come!", ru: "Закончите фразой Let me know by… / Hope you can come!", uz: "Let me know by… / Hope you can come! bilan tugating." },
        ],
        model: "Hi Olga! It's Dilnoza. My brother Timur finishes school this month, so we're having a small party for him on Saturday, the twenty-first of June. It starts at six o'clock in the evening. The address is flat ten, 5 Amir Temur Street. My mum is making plov, but can you bring some drinks or a dessert? Please don't tell Timur, it's a surprise! Let me know by Wednesday if you can come.",
        modelTr: {
          ru: "Привет, Ольга! Это Дилноза. Мой брат Тимур в этом месяце заканчивает школу, поэтому в субботу, двадцать первого июня, мы устраиваем для него небольшой праздник. Начало в шесть вечера. Адрес: улица Амира Темура, 5, квартира 10. Мама готовит плов, а ты можешь принести напитки или десерт? Пожалуйста, не говори Тимуру — это сюрприз! Дай знать до среды, сможешь ли прийти.",
          uz: "Salom, Olga! Bu Dilnoza. Ukam Temur shu oy maktabni tugatyapti, shuning uchun shanba, yigirma birinchi iyunda unga kichik bazm qilyapmiz. Kechqurun soat oltida boshlanadi. Manzil: Amir Temur ko‘chasi, 5-uy, 10-xonadon. Onam palov damlayapti, sen ichimlik yoki shirinlik olib kela olasanmi? Iltimos, Temurga aytma, bu syurpriz! Kela olsang, chorshanbagacha xabar ber.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-party-listen-q1", kind: "listen", instr: LISTEN,
        say: "Hi Anna, it's Tom. We're having a barbecue on Sunday, the third of August, at two o'clock. Can you bring some bread?",
        prompt: "What should Anna bring?",
        options: ["Some bread", "Some meat", "Some drinks"], answer: 0,
        hint: { en: "Listen after Can you bring…", ru: "Слушайте после Can you bring…", uz: "Can you bring… dan keyin quloq soling." },
        why: { en: "Tom asks: Can you bring some bread?", ru: "Том просит: Can you bring some bread?", uz: "Tom so‘rayapti: Can you bring some bread?" },
      },
      {
        id: "a2-party-listen-q2", kind: "listen", instr: LISTEN,
        say: "Hi Anna, it's Tom. We're having a barbecue on Sunday, the third of August, at two o'clock. Can you bring some bread?",
        prompt: "When is the barbecue?",
        options: ["Sunday, 3 August, 2.00", "Saturday, 3 August, 2.00", "Sunday, 13 August, 3.00"], answer: 0,
        hint: { en: "Day, date and time.", ru: "День недели, дата и время.", uz: "Hafta kuni, sana va vaqt." },
        why: { en: "on Sunday, the third of August, at two o'clock.", ru: "on Sunday, the third of August, at two o'clock — воскресенье, 3 августа, 14:00.", uz: "on Sunday, the third of August, at two o'clock — yakshanba, 3-avgust, soat 14:00." },
      },
      {
        id: "a2-party-listen-q3", kind: "mc", instr: CHOOSE,
        prompt: "What time is half past eight?",
        options: ["8.30", "7.30", "8.15"], answer: 0,
        hint: { en: "half past + the hour you hear.", ru: "half past + названный час.", uz: "half past + aytilgan soat." },
        why: { en: "half past eight = 8.30. (7.30 is half past seven.)", ru: "half past eight = 8.30 («половина девятого»). 7.30 — это half past seven.", uz: "half past eight = 8.30 (sakkiz yarim). 7.30 — half past seven." },
      },
      {
        id: "a2-party-listen-q4", kind: "dict", instr: DICT,
        say: "Let me know by Friday if you can come.",
        answer: ["Let me know by Friday if you can come."],
        hint: { en: "Nine words. Friday has a capital letter.", ru: "Девять слов. Friday — с большой буквы.", uz: "To‘qqizta so‘z. Friday bosh harf bilan." },
        why: { en: "Let me know by Friday if you can come. — can + base verb (no to).", ru: "Let me know by Friday if you can come. — can + глагол без to.", uz: "Let me know by Friday if you can come. — can + to siz fe’l." },
      },
      {
        id: "a2-party-listen-q5", kind: "fix", instr: FIX,
        sentence: "Thanks for the invitation! What is the adress?", at: 7, answer: ["address"],
        hint: { en: "Check the spelling of the last word.", ru: "Проверьте написание последнего слова.", uz: "Oxirgi so‘zning imlosini tekshiring." },
        why: { en: "address has double d and double s: a-d-d-r-e-s-s.", ru: "В address удвоены d и s: a-d-d-r-e-s-s.", uz: "address da d va s ikkitadan: a-d-d-r-e-s-s." },
      },
    ],
  },
];
