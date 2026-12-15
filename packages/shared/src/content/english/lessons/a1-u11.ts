/* English Academy · unit a1-u11 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a1-jobs", level: "a1", unit: "a1-u11", title: "Jobs and workplaces",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to name more jobs, say where and for whom people work, and ask and answer What do you do? with a/an.",
      ru: "Вы сможете назвать больше профессий, сказать, где и на кого работают люди, а также спросить и ответить What do you do? с артиклем a/an.",
      uz: "Siz ko‘proq kasblarni ayta olasiz, odamlar qayerda va kim uchun ishlashini aytasiz hamda What do you do? savolini a/an bilan bera va javob bera olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "What do you do? — I'm a/an…", ru: "What do you do? — I'm a/an…", uz: "What do you do? — I'm a/an…" },
        body: {
          en: "To ask about someone's job, English speakers usually say What do you do? (not \"What are you doing?\" — that is about right now). In the answer, a job always needs a or an: I'm an engineer. She's a lawyer. Use an before a vowel sound (a, e, i, o, u): an accountant, an engineer. In Russian and Uzbek there is no article here, so this is the most common mistake.",
          ru: "Чтобы спросить о профессии, англичане обычно говорят What do you do? (а не «What are you doing?» — это вопрос о том, что вы делаете прямо сейчас). В ответе перед профессией всегда нужен артикль a или an: I'm an engineer. She's a lawyer. An ставится перед гласным звуком (a, e, i, o, u): an accountant, an engineer. В русском языке артикля нет, поэтому это самая частая ошибка.",
          uz: "Kimningdir kasbini so‘rash uchun inglizlar odatda What do you do? deyishadi (\"What are you doing?\" emas — bu hozir nima qilayotganingiz haqidagi savol). Javobda kasbdan oldin doim a yoki an kerak: I'm an engineer. She's a lawyer. An unli tovushdan (a, e, i, o, u) oldin qo‘yiladi: an accountant, an engineer. O‘zbek tilida artikl yo‘q, shuning uchun bu eng ko‘p uchraydigan xato.",
        },
        rules: [
          { en: "What do you do? / What does he do? = What is your/his job?", ru: "What do you do? / What does he do? = Кем вы работаете? / Кем он работает?", uz: "What do you do? / What does he do? = Kasbingiz nima? / Uning kasbi nima?" },
          { en: "I'm a pilot. He's a builder. — a before a consonant sound.", ru: "I'm a pilot. He's a builder. — a перед согласным звуком.", uz: "I'm a pilot. He's a builder. — a undosh tovushdan oldin." },
          { en: "I'm an accountant. She's an engineer. — an before a vowel sound.", ru: "I'm an accountant. She's an engineer. — an перед гласным звуком.", uz: "I'm an accountant. She's an engineer. — an unli tovushdan oldin." },
          { en: "Two people: They're dentists. (no a, plural -s)", ru: "Несколько человек: They're dentists. (без a, с окончанием -s)", uz: "Bir necha kishi: They're dentists. (a yo‘q, ko‘plik -s bilan)" },
        ],
        pattern: "What do you do? — I'm a + job · I'm an + vowel job",
      },
      {
        t: "explain",
        head: { en: "Where and for whom: in, for, as", ru: "Где и на кого: in, for, as", uz: "Qayerda va kim uchun: in, for, as" },
        body: {
          en: "Three little words help you talk about work. Work in + a place: I work in an office / a hospital / a factory / a shop. Work for + a company or a person: She works for a bank. Work as + a/an + job: He works as a waiter. Do not say \"work like a waiter\" — like means \"similar to\".",
          ru: "Три маленьких слова помогают говорить о работе. Work in + место: I work in an office / a hospital / a factory / a shop. Work for + компания или человек: She works for a bank (на банк). Work as + a/an + профессия: He works as a waiter (работает официантом). Не говорите «work like a waiter» — like значит «похоже на».",
          uz: "Uchta kichik so‘z ish haqida gapirishga yordam beradi. Work in + joy: I work in an office / a hospital / a factory / a shop. Work for + kompaniya yoki odam: She works for a bank (bankda ishlaydi). Work as + a/an + kasb: He works as a waiter (ofitsiant bo‘lib ishlaydi). \"work like a waiter\" demang — like \"o‘xshash\" degan ma’noni beradi.",
        },
        rules: [
          { en: "work in + place: in an office, in a hospital, in a factory, in a hotel", ru: "work in + место: in an office, in a hospital, in a factory, in a hotel", uz: "work in + joy: in an office, in a hospital, in a factory, in a hotel" },
          { en: "work for + company: She works for an IT company.", ru: "work for + компания: She works for an IT company.", uz: "work for + kompaniya: She works for an IT company." },
          { en: "work as + a/an + job: He works as a receptionist. (NOT like)", ru: "work as + a/an + профессия: He works as a receptionist. (НЕ like)", uz: "work as + a/an + kasb: He works as a receptionist. (like EMAS)" },
          { en: "Present Simple for jobs: he/she works (with -s).", ru: "О работе говорим в Present Simple: he/she works (с -s).", uz: "Ish haqida Present Simple ishlatiladi: he/she works (-s bilan)." },
        ],
        pattern: "work in + place · work for + company · work as + a/an + job",
      },
      {
        t: "examples",
        items: [
          {
            en: "What do you do? — I'm a programmer.", tr: { ru: "Кем ты работаешь? — Я программист.", uz: "Kasbing nima? — Men dasturchiman." }, hl: "What do you do?",
            note: { en: "This question is about your job, not about now.", ru: "Этот вопрос о профессии, а не о том, что вы делаете сейчас.", uz: "Bu savol hozir nima qilayotganingiz haqida emas, kasbingiz haqida." },
          },
          { en: "My aunt is an accountant.", tr: { ru: "Моя тётя — бухгалтер.", uz: "Xolam buxgalter." }, hl: "an accountant" },
          { en: "Timur is an engineer in a car factory.", tr: { ru: "Тимур — инженер на автомобильном заводе.", uz: "Timur avtomobil zavodida muhandis." }, hl: "an engineer" },
          { en: "She works in a big hospital in Tashkent.", tr: { ru: "Она работает в большой больнице в Ташкенте.", uz: "U Toshkentdagi katta kasalxonada ishlaydi." }, hl: "works in" },
          { en: "My father works for a bank.", tr: { ru: "Мой папа работает в банке.", uz: "Dadam bankda ishlaydi." }, hl: "works for" },
          {
            en: "Olga works as a receptionist in a hotel.", tr: { ru: "Ольга работает администратором в гостинице.", uz: "Olga mehmonxonada administrator bo‘lib ishlaydi." }, hl: "works as a receptionist",
            note: { en: "work as + a/an + job. Not \"like\".", ru: "work as + a/an + профессия. Не like.", uz: "work as + a/an + kasb. like emas." },
          },
          { en: "What does your brother do? — He's a pilot.", tr: { ru: "Кем работает твой брат? — Он пилот.", uz: "Akang kim bo‘lib ishlaydi? — U uchuvchi." }, hl: "What does your brother do?" },
          { en: "The waiter brings us tea and bread.", tr: { ru: "Официант приносит нам чай и хлеб.", uz: "Ofitsiant bizga choy va non olib keladi." }, hl: "waiter" },
          { en: "My cousins are builders. They build houses.", tr: { ru: "Мои двоюродные братья — строители. Они строят дома.", uz: "Amakivachchalarim quruvchi. Ular uy quradi." }, hl: "builders" },
          {
            en: "She is a shop assistant in a clothes shop.", tr: { ru: "Она продавец в магазине одежды.", uz: "U kiyim do‘konida sotuvchi." }, hl: "a shop assistant",
            note: { en: "A person who sells things in a shop is a shop assistant, not a \"seller\".", ru: "Продавец в магазине — shop assistant, а не «seller».", uz: "Do‘kondagi sotuvchi — shop assistant, \"seller\" emas." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "engineer", ipa: "/ˌen.dʒɪˈnɪə/", pos: "noun", def: { en: "a person who designs and builds machines, roads or bridges", ru: "человек, который проектирует и строит машины, дороги или мосты", uz: "mashina, yo‘l yoki ko‘prik loyihalaydigan va quradigan odam" }, tr: { ru: "инженер", uz: "muhandis" }, ex: "My uncle is an engineer.", exTr: { ru: "Мой дядя — инженер.", uz: "Amakim muhandis." } },
          { w: "programmer", ipa: "/ˈprəʊ.ɡræm.ə/", pos: "noun", def: { en: "a person who writes computer programs", ru: "человек, который пишет компьютерные программы", uz: "kompyuter dasturlarini yozadigan odam" }, tr: { ru: "программист", uz: "dasturchi" }, ex: "Aziz is a programmer at an IT company.", exTr: { ru: "Азиз — программист в IT-компании.", uz: "Aziz IT kompaniyada dasturchi." } },
          { w: "accountant", ipa: "/əˈkaʊn.tənt/", pos: "noun", def: { en: "a person who works with money and numbers for a company", ru: "человек, который ведёт денежные расчёты компании", uz: "kompaniyaning pul va hisob-kitobi bilan ishlaydigan odam" }, tr: { ru: "бухгалтер", uz: "buxgalter" }, ex: "She is an accountant in a bank.", exTr: { ru: "Она бухгалтер в банке.", uz: "U bankda buxgalter." } },
          { w: "shop assistant", ipa: "/ˈʃɒp əˌsɪs.tənt/", pos: "noun", def: { en: "a person who helps customers and sells things in a shop", ru: "человек, который помогает покупателям и продаёт товары в магазине", uz: "do‘konda xaridorlarga yordam beradigan va narsa sotadigan odam" }, tr: { ru: "продавец", uz: "sotuvchi" }, ex: "The shop assistant is very friendly.", exTr: { ru: "Продавец очень приветливый.", uz: "Sotuvchi juda xushmuomala." } },
          { w: "waiter", ipa: "/ˈweɪ.tə/", pos: "noun", def: { en: "a person who brings food and drinks in a restaurant or café", ru: "человек, который приносит еду и напитки в ресторане или кафе", uz: "restoran yoki kafeda taom va ichimlik olib keladigan odam" }, tr: { ru: "официант", uz: "ofitsiant" }, ex: "The waiter brings the menu.", exTr: { ru: "Официант приносит меню.", uz: "Ofitsiant menyuni olib keladi." } },
          { w: "receptionist", ipa: "/rɪˈsep.ʃən.ɪst/", pos: "noun", def: { en: "a person at the front desk of a hotel or office who meets visitors", ru: "человек на стойке в гостинице или офисе, который встречает посетителей", uz: "mehmonxona yoki ofis kirishidagi stolda mehmonlarni kutib oladigan odam" }, tr: { ru: "администратор", uz: "administrator" }, ex: "The receptionist gives us the key.", exTr: { ru: "Администратор даёт нам ключ.", uz: "Administrator bizga kalitni beradi." } },
          { w: "pilot", ipa: "/ˈpaɪ.lət/", pos: "noun", def: { en: "a person who flies a plane", ru: "человек, который управляет самолётом", uz: "samolyot boshqaradigan odam" }, tr: { ru: "пилот, лётчик", uz: "uchuvchi" }, ex: "The pilot flies to London every week.", exTr: { ru: "Пилот летает в Лондон каждую неделю.", uz: "Uchuvchi har hafta Londonga uchadi." } },
          { w: "builder", ipa: "/ˈbɪl.də/", pos: "noun", def: { en: "a person who builds houses and other buildings", ru: "человек, который строит дома и другие здания", uz: "uy va boshqa binolarni quradigan odam" }, tr: { ru: "строитель", uz: "quruvchi" }, ex: "The builders start work at seven.", exTr: { ru: "Строители начинают работу в семь.", uz: "Quruvchilar ishni yettida boshlaydi." } },
          { w: "lawyer", ipa: "/ˈlɔɪ.ə/", pos: "noun", def: { en: "a person who knows the law and helps people with it", ru: "человек, который знает законы и помогает людям в юридических делах", uz: "qonunni biladigan va odamlarga huquqiy masalalarda yordam beradigan odam" }, tr: { ru: "юрист, адвокат", uz: "advokat, huquqshunos" }, ex: "Her mother is a lawyer.", exTr: { ru: "Её мама — юрист.", uz: "Uning onasi advokat." } },
          { w: "dentist", ipa: "/ˈden.tɪst/", pos: "noun", def: { en: "a doctor for your teeth", ru: "врач, который лечит зубы", uz: "tishlarni davolaydigan shifokor" }, tr: { ru: "стоматолог", uz: "tish shifokori" }, ex: "I go to the dentist twice a year.", exTr: { ru: "Я хожу к стоматологу два раза в год.", uz: "Men yiliga ikki marta tish shifokoriga boraman." } },
          { w: "office", ipa: "/ˈɒf.ɪs/", pos: "noun", def: { en: "a room or building where people work at desks", ru: "комната или здание, где люди работают за столами", uz: "odamlar stol atrofida ishlaydigan xona yoki bino" }, tr: { ru: "офис", uz: "ofis, idora" }, ex: "My office is on the fifth floor.", exTr: { ru: "Мой офис на пятом этаже.", uz: "Ofisim beshinchi qavatda." } },
          { w: "factory", ipa: "/ˈfæk.tər.i/", pos: "noun", def: { en: "a building where people and machines make things", ru: "здание, где люди и машины что-то производят", uz: "odamlar va mashinalar biror narsa ishlab chiqaradigan bino" }, tr: { ru: "завод, фабрика", uz: "zavod, fabrika" }, ex: "They make cars in this factory.", exTr: { ru: "На этом заводе делают машины.", uz: "Bu zavodda mashina ishlab chiqariladi." } },
          { w: "company", ipa: "/ˈkʌm.pə.ni/", pos: "noun", def: { en: "a business that sells things or services", ru: "фирма, которая продаёт товары или услуги", uz: "mahsulot yoki xizmat sotadigan firma" }, tr: { ru: "компания", uz: "kompaniya" }, ex: "She works for a small company.", exTr: { ru: "Она работает в небольшой компании.", uz: "U kichik kompaniyada ishlaydi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "So, Timur, what do you do?", tr: { ru: "Итак, Тимур, кем ты работаешь?", uz: "Xo‘sh, Timur, kasbing nima?" } },
          { who: "Timur", voice: "m", text: "I'm a programmer. I work for a big IT company in Tashkent.", tr: { ru: "Я программист. Работаю в большой IT-компании в Ташкенте.", uz: "Men dasturchiman. Toshkentdagi katta IT kompaniyada ishlayman." } },
          { who: "Madina", voice: "f", text: "Do you work in an office?", tr: { ru: "Ты работаешь в офисе?", uz: "Ofisda ishlaysanmi?" } },
          { who: "Timur", voice: "m", text: "Yes, but on Fridays I work from home. And what about you?", tr: { ru: "Да, но по пятницам я работаю из дома. А ты?", uz: "Ha, lekin juma kunlari uydan ishlayman. Sen-chi?" } },
          { who: "Madina", voice: "f", text: "I'm a dentist. I work in a small clinic near Chorsu.", tr: { ru: "Я стоматолог. Работаю в маленькой клинике рядом с Чорсу.", uz: "Men tish shifokoriman. Chorsu yaqinidagi kichik klinikada ishlayman." } },
          { who: "Timur", voice: "m", text: "Really? My sister works there as a receptionist!", tr: { ru: "Правда? Моя сестра работает там администратором!", uz: "Rostdanmi? Singlim u yerda administrator bo‘lib ishlaydi!" } },
          { who: "Madina", voice: "f", text: "Is she Dilnoza? She's great!", tr: { ru: "Это Дилноза? Она замечательная!", uz: "Dilnozami? U ajoyib qiz!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I am engineer.", right: "I am an engineer.",
            why: { en: "A job after be needs a/an. engineer starts with a vowel sound, so an.", ru: "Перед профессией после be нужен a/an. engineer начинается с гласного звука, поэтому an.", uz: "be dan keyin kasbdan oldin a/an kerak. engineer unli tovush bilan boshlanadi, shuning uchun an." },
          },
          {
            wrong: "My brother is an builder.", right: "My brother is a builder.",
            why: { en: "builder starts with a consonant sound /b/, so use a.", ru: "builder начинается с согласного звука /b/, поэтому a.", uz: "builder undosh /b/ tovushi bilan boshlanadi, shuning uchun a." },
          },
          {
            wrong: "She works like a waiter.", right: "She works as a waiter.",
            why: { en: "For a job, use work as. like means \"similar to\".", ru: "О профессии говорим work as (работать кем-то). like значит «как, похоже на».", uz: "Kasb haqida work as ishlatiladi. like \"o‘xshash\" degan ma’noni bildiradi." },
          },
          {
            wrong: "She is a seller in a clothes shop.", right: "She is a shop assistant in a clothes shop.",
            why: { en: "The person who works in a shop is a shop assistant. \"Seller\" is not used for this job.", ru: "Продавец в магазине по-английски — shop assistant. Слово seller для этой профессии не используют.", uz: "Do‘kondagi sotuvchi inglizchada shop assistant. \"Seller\" bu kasb uchun ishlatilmaydi." },
          },
          {
            wrong: "What are you doing? — I'm a lawyer.", right: "What do you do? — I'm a lawyer.",
            why: { en: "What are you doing? asks about right now. For a job, ask What do you do?", ru: "What are you doing? — вопрос о том, что происходит сейчас. О профессии спрашивают What do you do?", uz: "What are you doing? — hozir nima qilayotganingiz haqida. Kasb haqida What do you do? deb so‘raladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-jobs-e1", kind: "match",
          instr: { en: "Match the job with what the person does.", ru: "Соедините профессию с тем, что делает человек.", uz: "Kasbni o‘sha odam nima qilishi bilan moslang." },
          pairs: [
            { en: "pilot", m: { en: "flies planes", ru: "управляет самолётом", uz: "samolyot uchiradi" } },
            { en: "dentist", m: { en: "looks after your teeth", ru: "лечит зубы", uz: "tishlarni davolaydi" } },
            { en: "accountant", m: { en: "works with money and numbers", ru: "работает с деньгами и цифрами", uz: "pul va raqamlar bilan ishlaydi" } },
            { en: "builder", m: { en: "builds houses", ru: "строит дома", uz: "uy quradi" } },
            { en: "programmer", m: { en: "writes computer programs", ru: "пишет компьютерные программы", uz: "kompyuter dasturlarini yozadi" } },
          ],
          hint: { en: "Look at the vocabulary list if you are not sure.", ru: "Если не уверены, посмотрите список слов.", uz: "Ishonchingiz komil bo‘lmasa, so‘zlar ro‘yxatiga qarang." },
          why: { en: "A pilot flies planes, a dentist looks after teeth, an accountant works with money, a builder builds houses, a programmer writes programs.", ru: "Пилот управляет самолётом, стоматолог лечит зубы, бухгалтер работает с деньгами, строитель строит дома, программист пишет программы.", uz: "Uchuvchi samolyot uchiradi, tish shifokori tishlarni davolaydi, buxgalter pul bilan ishlaydi, quruvchi uy quradi, dasturchi dastur yozadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-jobs-e2", kind: "match",
          instr: { en: "Match the job with the workplace.", ru: "Соедините профессию с местом работы.", uz: "Kasbni ish joyi bilan moslang." },
          pairs: [
            { en: "waiter", m: { en: "in a restaurant", ru: "в ресторане", uz: "restoranda" } },
            { en: "receptionist", m: { en: "in a hotel", ru: "в гостинице", uz: "mehmonxonada" } },
            { en: "shop assistant", m: { en: "in a shop", ru: "в магазине", uz: "do‘konda" } },
            { en: "nurse", m: { en: "in a hospital", ru: "в больнице", uz: "kasalxonada" } },
            { en: "engineer", m: { en: "in a factory", ru: "на заводе", uz: "zavodda" } },
          ],
          hint: { en: "Where do you see this person at work?", ru: "Где вы видите этого человека на работе?", uz: "Bu odamni ishda qayerda ko‘rasiz?" },
          why: { en: "A waiter works in a restaurant, a receptionist in a hotel, a shop assistant in a shop, a nurse in a hospital, an engineer in a factory.", ru: "Официант работает в ресторане, администратор — в гостинице, продавец — в магазине, медсестра — в больнице, инженер — на заводе.", uz: "Ofitsiant restoranda, administrator mehmonxonada, sotuvchi do‘konda, hamshira kasalxonada, muhandis zavodda ishlaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-jobs-e3", kind: "mc", instr: CHOOSE,
          prompt: "My aunt is ___ accountant.",
          options: ["a", "an", "—"], answer: 1,
          wrong: {
            0: { en: "accountant starts with a vowel sound, so a is wrong.", ru: "accountant начинается с гласного звука, поэтому a не подходит.", uz: "accountant unli tovush bilan boshlanadi, shuning uchun a to‘g‘ri emas." },
            2: { en: "A job always needs a or an in English.", ru: "В английском перед профессией всегда нужен a или an.", uz: "Ingliz tilida kasbdan oldin doim a yoki an kerak." },
          },
          hint: { en: "Say the first sound of accountant.", ru: "Произнесите первый звук слова accountant.", uz: "accountant so‘zining birinchi tovushini ayting." },
          why: { en: "accountant begins with the vowel sound /ə/, so: an accountant.", ru: "accountant начинается с гласного звука /ə/, поэтому: an accountant.", uz: "accountant unli /ə/ tovushi bilan boshlanadi, shuning uchun: an accountant." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-jobs-e4", kind: "mc", instr: CHOOSE,
          prompt: "Which answer is correct? — What does Aziz do?",
          options: ["He's pilot.", "He's a pilot.", "He's an pilot."], answer: 1,
          wrong: {
            0: { en: "You need an article before the job.", ru: "Перед профессией нужен артикль.", uz: "Kasbdan oldin artikl kerak." },
            2: { en: "pilot starts with a consonant sound /p/, so a, not an.", ru: "pilot начинается с согласного /p/, поэтому a, а не an.", uz: "pilot undosh /p/ bilan boshlanadi, shuning uchun an emas, a." },
          },
          hint: { en: "Article + job. Which article goes before /p/?", ru: "Артикль + профессия. Какой артикль ставится перед /p/?", uz: "Artikl + kasb. /p/ dan oldin qaysi artikl keladi?" },
          why: { en: "He's a pilot. — a before a consonant sound.", ru: "He's a pilot. — a перед согласным звуком.", uz: "He's a pilot. — undosh tovushdan oldin a." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-jobs-e5", kind: "mc", instr: CHOOSE,
          prompt: "Your new friend asks: \"What do you do?\" What does she want to know?",
          options: ["What your job is", "What you are doing now", "How you are"], answer: 0,
          wrong: {
            1: { en: "That is What are you doing? (Present Continuous).", ru: "Это вопрос What are you doing? (Present Continuous).", uz: "Bu What are you doing? savoli (Present Continuous)." },
            2: { en: "That is How are you?", ru: "Это вопрос How are you?", uz: "Bu How are you? savoli." },
          },
          hint: { en: "Present Simple = always, every day — like a job.", ru: "Present Simple — то, что всегда, каждый день. Как работа.", uz: "Present Simple — doim, har kuni bo‘ladigan narsa. Ish kabi." },
          why: { en: "What do you do? = What is your job? People ask it when they meet.", ru: "What do you do? = Кем вы работаете? Этот вопрос задают при знакомстве.", uz: "What do you do? = Kasbingiz nima? Bu savol tanishganda beriladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-jobs-e6", kind: "fill",
          instr: { en: "Write one word: in, for or as.", ru: "Впишите одно слово: in, for или as.", uz: "Bitta so‘z yozing: in, for yoki as." },
          prompt: "Olga works ___ a receptionist at the Hotel Samarkand.",
          answer: ["as"],
          tr: { ru: "Ольга работает администратором в гостинице «Самарканд».", uz: "Olga \"Samarqand\" mehmonxonasida administrator bo‘lib ishlaydi." },
          hint: { en: "After the gap there is a job: a receptionist.", ru: "После пропуска идёт профессия: a receptionist.", uz: "Bo‘sh joydan keyin kasb keladi: a receptionist." },
          why: { en: "work as + a/an + job: She works as a receptionist.", ru: "work as + a/an + профессия: She works as a receptionist.", uz: "work as + a/an + kasb: She works as a receptionist." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-jobs-e7", kind: "fill",
          instr: { en: "Write one word: in, for or as.", ru: "Впишите одно слово: in, for или as.", uz: "Bitta so‘z yozing: in, for yoki as." },
          prompt: "Anna is a lawyer. She works ___ a big company in Moscow.",
          answer: ["for"],
          tr: { ru: "Анна — юрист. Она работает на большую компанию в Москве.", uz: "Anna advokat. U Moskvadagi katta kompaniyada ishlaydi." },
          hint: { en: "work ___ + company", ru: "work ___ + компания", uz: "work ___ + kompaniya" },
          why: { en: "With a company or an employer we use work for: She works for a big company.", ru: "С компанией или работодателем используется work for: She works for a big company.", uz: "Kompaniya yoki ish beruvchi bilan work for ishlatiladi: She works for a big company." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-jobs-e8", kind: "fill",
          instr: { en: "Complete the question with one word.", ru: "Дополните вопрос одним словом.", uz: "Savolni bitta so‘z bilan to‘ldiring." },
          prompt: "What does your father ___? — He's a builder.",
          answer: ["do"],
          tr: { ru: "Кем работает твой папа? — Он строитель.", uz: "Dadang kim bo‘lib ishlaydi? — U quruvchi." },
          hint: { en: "What does he …? The main verb has no -s after does.", ru: "What does he …? После does глагол без -s.", uz: "What does he …? does dan keyin fe’l -s olmaydi." },
          why: { en: "The job question is What do/does + person + do? Here: What does your father do?", ru: "Вопрос о профессии: What do/does + человек + do? Здесь: What does your father do?", uz: "Kasb haqidagi savol: What do/does + odam + do? Bu yerda: What does your father do?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-jobs-e9", kind: "order", instr: ORDER_Q,
          words: ["What", "does", "your", "sister", "do"],
          tr: { ru: "Кем работает твоя сестра?", uz: "Opang kim bo‘lib ishlaydi?" },
          hint: { en: "What + does + person + do?", ru: "What + does + человек + do?", uz: "What + does + odam + do?" },
          why: { en: "What does your sister do? — the question word, then does, then the person, then do.", ru: "What does your sister do? — вопросительное слово, затем does, затем человек, затем do.", uz: "What does your sister do? — so‘roq so‘z, keyin does, keyin odam, keyin do." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-jobs-e10", kind: "order", instr: ORDER,
          words: ["My", "father", "works", "for", "a", "big", "company"], extra: ["as"],
          tr: { ru: "Мой папа работает в большой компании.", uz: "Dadam katta kompaniyada ishlaydi." },
          hint: { en: "work for + company. One word is extra.", ru: "work for + компания. Одно слово лишнее.", uz: "work for + kompaniya. Bitta so‘z ortiqcha." },
          why: { en: "My father works for a big company. as is extra: we use as before a job, not a company.", ru: "My father works for a big company. as лишнее: as ставится перед профессией, а не перед компанией.", uz: "My father works for a big company. as ortiqcha: as kompaniyadan emas, kasbdan oldin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-jobs-e11", kind: "fix", instr: FIX,
          sentence: "She is a engineer in a car factory.", at: 2, answer: ["an"],
          hint: { en: "Look at the article before engineer.", ru: "Посмотрите на артикль перед engineer.", uz: "engineer dan oldingi artiklga qarang." },
          why: { en: "engineer starts with a vowel sound, so: She is an engineer.", ru: "engineer начинается с гласного звука, поэтому: She is an engineer.", uz: "engineer unli tovush bilan boshlanadi, shuning uchun: She is an engineer." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-jobs-e12", kind: "fix", instr: FIX,
          sentence: "He works like a waiter in a café.", at: 2, answer: ["as"],
          hint: { en: "Which word do we use before a job after works?", ru: "Какое слово ставится после works перед профессией?", uz: "works dan keyin kasbdan oldin qaysi so‘z keladi?" },
          why: { en: "work as + job: He works as a waiter. like means \"similar to\".", ru: "work as + профессия: He works as a waiter. like значит «похоже на».", uz: "work as + kasb: He works as a waiter. like \"o‘xshash\" degani." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-jobs-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["She's a lawyer.", "He is waiter.", "I work for a small company.", "They are an engineers.", "My mum works in a hospital."], answer: [0, 2, 4],
          hint: { en: "Check the articles: one person = a/an, many people = no article.", ru: "Проверьте артикли: один человек — a/an, несколько — без артикля.", uz: "Artikllarni tekshiring: bitta odam — a/an, ko‘p odam — artiklsiz." },
          why: { en: "He is waiter needs a: He is a waiter. They are an engineers is plural, so no an: They are engineers.", ru: "В He is waiter нужен a: He is a waiter. They are an engineers — множественное число, an не нужен: They are engineers.", uz: "He is waiter da a kerak: He is a waiter. They are an engineers — ko‘plik, an kerak emas: They are engineers." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-jobs-e14", kind: "listen", instr: LISTEN,
          say: "Hi, I'm Olga. I'm a receptionist, and I work in a hotel in Samarkand.",
          prompt: "Where does Olga work?",
          options: ["In a hotel", "In a hospital", "In an office"], answer: 0,
          wrong: { 1: { en: "Listen again: hotel, not hospital. The words start the same way.", ru: "Послушайте ещё раз: hotel, а не hospital. Слова начинаются похоже.", uz: "Yana tinglang: hospital emas, hotel. So‘zlar bir xil boshlanadi." } },
          hint: { en: "Listen for \"I work in…\".", ru: "Слушайте после «I work in…».", uz: "\"I work in…\" dan keyin quloq soling." },
          why: { en: "She says: I work in a hotel in Samarkand. Receptionists often work in hotels.", ru: "Она говорит: I work in a hotel in Samarkand. Администраторы часто работают в гостиницах.", uz: "U aytadi: I work in a hotel in Samarkand. Administratorlar ko‘pincha mehmonxonada ishlaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-jobs-e15", kind: "listen", instr: LISTEN,
          say: "My husband Aziz is a builder, and I'm a dentist.",
          prompt: "What is Aziz's job?",
          options: ["He's a builder.", "He's a dentist.", "He's a driver."], answer: 0,
          wrong: { 1: { en: "The woman is the dentist, not Aziz.", ru: "Стоматолог — это женщина, а не Азиз.", uz: "Tish shifokori — ayolning o‘zi, Aziz emas." } },
          hint: { en: "Two jobs: one for Aziz, one for the speaker.", ru: "Две профессии: одна у Азиза, другая у говорящей.", uz: "Ikki kasb: biri Azizniki, biri gapirayotgan ayolniki." },
          why: { en: "Aziz is a builder; the speaker (his wife) is a dentist.", ru: "Азиз — строитель; говорящая (его жена) — стоматолог.", uz: "Aziz quruvchi; gapirayotgan ayol (uning xotini) tish shifokori." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-jobs-e16", kind: "dict", instr: DICT,
          say: "I work as a programmer.",
          answer: ["I work as a programmer."],
          hint: { en: "Five words. work as + a + job.", ru: "Пять слов. work as + a + профессия.", uz: "Beshta so‘z. work as + a + kasb." },
          why: { en: "I work as a programmer. — programmer has two m's.", ru: "I work as a programmer. — в слове programmer две буквы m.", uz: "I work as a programmer. — programmer so‘zida ikkita m bor." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Read the dialogue aloud. You are B. Then say it again with your own job or a family member's job.",
          ru: "Прочитайте диалог вслух. Вы — B. Затем повторите его со своей профессией или профессией кого-то из семьи.",
          uz: "Dialogni ovoz chiqarib o‘qing. Siz — B. Keyin uni o‘z kasbingiz yoki oila a’zongizning kasbi bilan qaytadan ayting.",
        },
        lines: [
          { who: "A", voice: "f", text: "What do you do?", tr: { ru: "Кем вы работаете?", uz: "Kasbingiz nima?" } },
          { who: "B", voice: "m", text: "I'm an accountant.", tr: { ru: "Я бухгалтер.", uz: "Men buxgalterman." } },
          { who: "A", voice: "f", text: "Who do you work for?", tr: { ru: "На какую компанию вы работаете?", uz: "Qaysi kompaniyada ishlaysiz?" } },
          { who: "B", voice: "m", text: "I work for a bank in Tashkent. And what do you do?", tr: { ru: "Я работаю в банке в Ташкенте. А вы кем работаете?", uz: "Toshkentdagi bankda ishlayman. Siz-chi, kasbingiz nima?" } },
          { who: "A", voice: "f", text: "I'm a nurse. I work in a children's hospital.", tr: { ru: "Я медсестра. Работаю в детской больнице.", uz: "Men hamshiraman. Bolalar kasalxonasida ishlayman." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about the jobs in your family. Say what three people do, where they work and who they work for. Remember a/an.",
          ru: "Напишите о профессиях в вашей семье. Расскажите, кем работают три человека, где и на какую компанию они работают. Не забудьте a/an.",
          uz: "Oilangizdagi kasblar haqida yozing. Uch kishi kim bo‘lib ishlashini, qayerda va qaysi kompaniyada ishlashini ayting. a/an ni unutmang.",
        },
        tips: [
          { en: "a/an before every job: an engineer, a nurse.", ru: "a/an перед каждой профессией: an engineer, a nurse.", uz: "Har bir kasbdan oldin a/an: an engineer, a nurse." },
          { en: "he/she + works (with -s).", ru: "he/she + works (с -s).", uz: "he/she + works (-s bilan)." },
          { en: "work in + place, work for + company, work as + job.", ru: "work in + место, work for + компания, work as + профессия.", uz: "work in + joy, work for + kompaniya, work as + kasb." },
        ],
        model: "My mother is an accountant. She works for a big bank in Tashkent. My father is an engineer, and he works in a car factory in Asaka. My brother Aziz works as a waiter in a café near our house. I'm a student.",
        modelTr: {
          ru: "Моя мама — бухгалтер. Она работает в большом банке в Ташкенте. Мой папа — инженер, он работает на автомобильном заводе в Асаке. Мой брат Азиз работает официантом в кафе рядом с нашим домом. Я студент.",
          uz: "Onam buxgalter. U Toshkentdagi katta bankda ishlaydi. Dadam muhandis, u Asakadagi avtomobil zavodida ishlaydi. Akam Aziz uyimiz yaqinidagi kafeda ofitsiant bo‘lib ishlaydi. Men talabaman.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-jobs-q1", kind: "mc", instr: CHOOSE,
        prompt: "Sara is ___ engineer.",
        options: ["a", "an", "the"], answer: 1,
        hint: { en: "engineer starts with a vowel sound.", ru: "engineer начинается с гласного звука.", uz: "engineer unli tovush bilan boshlanadi." },
        why: { en: "an before a vowel sound: Sara is an engineer.", ru: "an перед гласным звуком: Sara is an engineer.", uz: "Unli tovushdan oldin an: Sara is an engineer." },
      },
      {
        id: "a1-jobs-q2", kind: "fill",
        instr: { en: "Write one word: in, for or as.", ru: "Впишите одно слово: in, for или as.", uz: "Bitta so‘z yozing: in, for yoki as." },
        prompt: "My cousin works ___ a waiter in a restaurant.",
        answer: ["as"],
        tr: { ru: "Мой двоюродный брат работает официантом в ресторане.", uz: "Amakivachcham restoranda ofitsiant bo‘lib ishlaydi." },
        hint: { en: "A job comes after the gap.", ru: "После пропуска — профессия.", uz: "Bo‘sh joydan keyin kasb keladi." },
        why: { en: "work as + a/an + job: works as a waiter.", ru: "work as + a/an + профессия: works as a waiter.", uz: "work as + a/an + kasb: works as a waiter." },
      },
      {
        id: "a1-jobs-q3", kind: "mc", instr: CHOOSE,
        prompt: "A person who looks after your teeth is a…",
        options: ["lawyer", "dentist", "pilot", "builder"], answer: 1,
        hint: { en: "Teeth = dent- in many languages.", ru: "Зубы — «дент-», как в слове «дантист».", uz: "Tish — \"dent-\": dantist so‘zini eslang." },
        why: { en: "A dentist looks after your teeth.", ru: "Dentist — стоматолог, он лечит зубы.", uz: "Dentist — tish shifokori, tishlarni davolaydi." },
      },
      {
        id: "a1-jobs-q4", kind: "mc", instr: CHOOSE,
        prompt: "What does your mother do?",
        options: ["She's a nurse.", "She's nurse.", "She does a nurse."], answer: 0,
        hint: { en: "be + a/an + job.", ru: "be + a/an + профессия.", uz: "be + a/an + kasb." },
        why: { en: "Answer with be + a/an + job: She's a nurse.", ru: "Отвечаем с be + a/an + профессия: She's a nurse.", uz: "be + a/an + kasb bilan javob beriladi: She's a nurse." },
      },
      {
        id: "a1-jobs-q5", kind: "fix", instr: FIX,
        sentence: "My uncle is a accountant in a bank.", at: 3, answer: ["an"],
        hint: { en: "Check the article.", ru: "Проверьте артикль.", uz: "Artiklni tekshiring." },
        why: { en: "accountant starts with a vowel sound: an accountant.", ru: "accountant начинается с гласного звука: an accountant.", uz: "accountant unli tovush bilan boshlanadi: an accountant." },
      },
    ],
  },
  {
    id: "a1-adj", level: "a1", unit: "a1-u11", title: "Adjectives and word order",
    mins: 20, skills: ["grammar", "vocabulary", "speaking"],
    goal: {
      en: "You will be able to describe people and things with adjectives in the right place, use very, really and quite, and put two adjectives in the right order.",
      ru: "Вы сможете описывать людей и предметы, ставя прилагательные на правильное место, использовать very, really и quite и ставить два прилагательных в правильном порядке.",
      uz: "Siz odam va narsalarni sifatlarni to‘g‘ri joyga qo‘yib tasvirlay olasiz, very, really va quite dan foydalanasiz hamda ikki sifatni to‘g‘ri tartibda qo‘yasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Where do adjectives go?", ru: "Где стоят прилагательные?", uz: "Sifatlar qayerda turadi?" },
        body: {
          en: "An adjective describes a noun: big, old, red, kind. In English it goes in two places: BEFORE the noun (a red car) or AFTER the verb be (The car is red). An adjective never changes: no plural -s, no he/she form. Two red cars, NOT \"two reds cars\". If the adjective starts with a vowel sound, the article changes: an old car, an expensive phone.",
          ru: "Прилагательное описывает существительное: big, old, red, kind. В английском оно стоит в двух местах: ПЕРЕД существительным (a red car) или ПОСЛЕ глагола be (The car is red). Прилагательное никогда не меняется: нет множественного числа и нет рода. Two red cars, а НЕ «two reds cars». Если прилагательное начинается с гласного звука, меняется артикль: an old car, an expensive phone.",
          uz: "Sifat otni tasvirlaydi: big, old, red, kind. Ingliz tilida u ikki joyda turadi: otdan OLDIN (a red car) yoki be fe’lidan KEYIN (The car is red). Sifat hech qachon o‘zgarmaydi: ko‘plik -s qo‘shilmaydi. Two red cars, \"two reds cars\" EMAS. Agar sifat unli tovush bilan boshlansa, artikl o‘zgaradi: an old car, an expensive phone.",
        },
        rules: [
          { en: "adjective + noun: a big house, a kind woman", ru: "прилагательное + существительное: a big house, a kind woman", uz: "sifat + ot: a big house, a kind woman" },
          { en: "be + adjective: The house is big. She is kind. (no a: NOT She is a kind.)", ru: "be + прилагательное: The house is big. She is kind. (без a: НЕ She is a kind.)", uz: "be + sifat: The house is big. She is kind. (a yo‘q: She is a kind — XATO.)" },
          { en: "No plural -s: two red cars, new shoes", ru: "Без -s во множественном числе: two red cars, new shoes", uz: "Ko‘plikda -s yo‘q: two red cars, new shoes" },
          { en: "a/an follows the adjective's first sound: an old car, a new car", ru: "a/an зависит от первого звука прилагательного: an old car, a new car", uz: "a/an sifatning birinchi tovushiga qarab tanlanadi: an old car, a new car" },
        ],
        pattern: "a/an + adjective + noun · noun + be + adjective",
      },
      {
        t: "explain",
        head: { en: "very, really, quite — and two adjectives", ru: "very, really, quite — и два прилагательных", uz: "very, really, quite — va ikki sifat" },
        body: {
          en: "Very, really and quite go before an adjective and make it stronger or weaker: very tall (strong), really good (strong), quite small (a little, not very). Very goes only with adjectives, not verbs: say I really like it, NOT \"I very like it\". With two adjectives, use this order: opinion (nice, beautiful) → size (big, small) → age (old, new, young) → colour (red, black) + noun. A big old black car. A beautiful small house. Opposites help you remember words: big ↔ small, old ↔ new, old ↔ young, tall ↔ short, cheap ↔ expensive, quiet ↔ noisy.",
          ru: "Very, really и quite ставятся перед прилагательным и усиливают или ослабляют его: very tall (очень), really good (действительно), quite small (довольно, не очень). Very употребляется только с прилагательными, не с глаголами: говорите I really like it, а НЕ «I very like it» (как «я очень люблю»). Если прилагательных два, порядок такой: мнение (nice, beautiful) → размер (big, small) → возраст (old, new, young) → цвет (red, black) + существительное. A big old black car. A beautiful small house. Запоминайте слова парами противоположностей: big ↔ small, old ↔ new, old ↔ young, tall ↔ short, cheap ↔ expensive, quiet ↔ noisy.",
          uz: "Very, really va quite sifatdan oldin keladi va uni kuchaytiradi yoki kuchsizlantiradi: very tall (juda), really good (haqiqatan), quite small (ancha, unchalik emas). Very faqat sifat bilan ishlatiladi, fe’l bilan emas: I really like it deng, \"I very like it\" EMAS (\"juda yoqtiraman\" deb tarjima qilmang). Ikki sifat bo‘lsa, tartib shunday: fikr (nice, beautiful) → o‘lcham (big, small) → yosh (old, new, young) → rang (red, black) + ot. A big old black car. A beautiful small house. So‘zlarni qarama-qarshi juftlar bilan eslab qoling: big ↔ small, old ↔ new, old ↔ young, tall ↔ short, cheap ↔ expensive, quiet ↔ noisy.",
        },
        rules: [
          { en: "very / really / quite + adjective: very busy, really nice, quite cheap", ru: "very / really / quite + прилагательное: very busy, really nice, quite cheap", uz: "very / really / quite + sifat: very busy, really nice, quite cheap" },
          { en: "With a verb use really: I really like my job. (NOT I very like)", ru: "С глаголом — really: I really like my job. (НЕ I very like)", uz: "Fe’l bilan really ishlatiladi: I really like my job. (I very like — XATO)" },
          { en: "Order: opinion → size → age → colour + noun: a nice big new red bag", ru: "Порядок: мнение → размер → возраст → цвет + существительное: a nice big new red bag", uz: "Tartib: fikr → o‘lcham → yosh → rang + ot: a nice big new red bag" },
          { en: "old has two opposites: an old car ↔ a new car; an old man ↔ a young man", ru: "У old два антонима: an old car ↔ a new car (старый ↔ новый); an old man ↔ a young man (пожилой ↔ молодой)", uz: "old ning ikki teskarisi bor: an old car ↔ a new car (eski ↔ yangi); an old man ↔ a young man (keksa ↔ yosh)" },
        ],
        pattern: "opinion → size → age → colour + noun",
      },
      {
        t: "examples",
        items: [
          { en: "Dilnoza has got a red car.", tr: { ru: "У Дилнозы красная машина.", uz: "Dilnozaning qizil mashinasi bor." }, hl: "red car" },
          { en: "Her car is red.", tr: { ru: "Её машина красная.", uz: "Uning mashinasi qizil." }, hl: "is red" },
          {
            en: "We have two white cats.", tr: { ru: "У нас две белые кошки.", uz: "Bizda ikkita oq mushuk bor." }, hl: "two white cats",
            note: { en: "The adjective has no -s: white, not \"whites\".", ru: "У прилагательного нет -s: white, а не «whites».", uz: "Sifatga -s qo‘shilmaydi: white, \"whites\" emas." },
          },
          { en: "My grandfather lives in an old house.", tr: { ru: "Мой дедушка живёт в старом доме.", uz: "Bobom eski uyda yashaydi." }, hl: "an old house" },
          { en: "The new teacher is very young.", tr: { ru: "Новый учитель очень молодой.", uz: "Yangi o‘qituvchi juda yosh." }, hl: "very young" },
          { en: "This phone is really expensive.", tr: { ru: "Этот телефон действительно дорогой.", uz: "Bu telefon haqiqatan qimmat." }, hl: "really expensive" },
          {
            en: "Our flat is quite small, but it's nice.", tr: { ru: "Наша квартира довольно маленькая, но хорошая.", uz: "Kvartiramiz ancha kichik, lekin yaxshi." }, hl: "quite small",
            note: { en: "quite = a little, not very.", ru: "quite = довольно, не очень.", uz: "quite = ancha, lekin unchalik emas." },
          },
          {
            en: "Tom drives a big old black car.", tr: { ru: "Том водит большую старую чёрную машину.", uz: "Tom katta, eski, qora mashina haydaydi." }, hl: "big old black",
            note: { en: "size → age → colour.", ru: "размер → возраст → цвет.", uz: "o‘lcham → yosh → rang." },
          },
          { en: "I really like your new jacket.", tr: { ru: "Мне очень нравится твоя новая куртка.", uz: "Yangi kurtkang menga juda yoqdi." }, hl: "really like" },
          { en: "The street is noisy in the day, but quiet at night.", tr: { ru: "Днём на улице шумно, а ночью тихо.", uz: "Ko‘cha kunduzi shovqinli, kechasi esa tinch." }, hl: "noisy" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "tall", ipa: "/tɔːl/", pos: "adjective", def: { en: "big from the feet to the head (people, trees, buildings)", ru: "высокий (о людях, деревьях, зданиях)", uz: "baland, bo‘yi uzun (odam, daraxt, bino)" }, tr: { ru: "высокий", uz: "baland bo‘yli" }, ex: "My brother is very tall.", exTr: { ru: "Мой брат очень высокий.", uz: "Akam juda baland bo‘yli." } },
          { w: "short", ipa: "/ʃɔːt/", pos: "adjective", def: { en: "not tall; not long", ru: "невысокий; короткий", uz: "past bo‘yli; qisqa" }, tr: { ru: "низкий, короткий", uz: "past, qisqa" }, ex: "She has got short hair.", exTr: { ru: "У неё короткие волосы.", uz: "Uning sochi qisqa." } },
          { w: "young", ipa: "/jʌŋ/", pos: "adjective", def: { en: "not old; at an early age", ru: "не старый, молодой по возрасту", uz: "keksa emas, yoshi kichik" }, tr: { ru: "молодой", uz: "yosh" }, ex: "Our doctor is young.", exTr: { ru: "Наш врач молодой.", uz: "Shifokorimiz yosh." } },
          { w: "new", ipa: "/njuː/", pos: "adjective", def: { en: "not old; you have it only a short time", ru: "не старый; недавно появившийся", uz: "eski emas; yaqinda olingan" }, tr: { ru: "новый", uz: "yangi" }, ex: "I have got a new phone.", exTr: { ru: "У меня новый телефон.", uz: "Mening yangi telefonim bor." } },
          { w: "cheap", ipa: "/tʃiːp/", pos: "adjective", def: { en: "it does not cost a lot of money", ru: "стоит мало денег", uz: "ko‘p pul turmaydi" }, tr: { ru: "дешёвый", uz: "arzon" }, ex: "Fruit is cheap in summer.", exTr: { ru: "Летом фрукты дешёвые.", uz: "Yozda meva arzon." } },
          { w: "expensive", ipa: "/ɪkˈspen.sɪv/", pos: "adjective", def: { en: "it costs a lot of money", ru: "стоит много денег", uz: "ko‘p pul turadi" }, tr: { ru: "дорогой", uz: "qimmat" }, ex: "This watch is very expensive.", exTr: { ru: "Эти часы очень дорогие.", uz: "Bu soat juda qimmat." } },
          { w: "beautiful", ipa: "/ˈbjuː.tɪ.fəl/", pos: "adjective", def: { en: "very nice to look at", ru: "очень приятный на вид", uz: "ko‘rinishi juda yoqimli" }, tr: { ru: "красивый", uz: "chiroyli" }, ex: "Samarkand is a beautiful city.", exTr: { ru: "Самарканд — красивый город.", uz: "Samarqand — chiroyli shahar." } },
          { w: "friendly", ipa: "/ˈfrend.li/", pos: "adjective", def: { en: "kind and nice to other people", ru: "добрый и приветливый с другими людьми", uz: "boshqalarga mehribon va xushmuomala" }, tr: { ru: "дружелюбный", uz: "xushmuomala" }, ex: "Our neighbours are very friendly.", exTr: { ru: "Наши соседи очень дружелюбные.", uz: "Qo‘shnilarimiz juda xushmuomala." } },
          { w: "busy", ipa: "/ˈbɪz.i/", pos: "adjective", def: { en: "with a lot of work or a lot of people", ru: "с большим количеством дел или людей", uz: "ishi ko‘p yoki odam ko‘p" }, tr: { ru: "занятой, оживлённый", uz: "band, gavjum" }, ex: "Doctors are always busy.", exTr: { ru: "Врачи всегда заняты.", uz: "Shifokorlar doim band." } },
          { w: "quiet", ipa: "/ˈkwaɪ.ət/", pos: "adjective", def: { en: "with little or no noise", ru: "без шума или почти без шума", uz: "shovqinsiz yoki deyarli shovqinsiz" }, tr: { ru: "тихий", uz: "tinch, jim" }, ex: "The library is very quiet.", exTr: { ru: "В библиотеке очень тихо.", uz: "Kutubxona juda tinch." } },
          { w: "noisy", ipa: "/ˈnɔɪ.zi/", pos: "adjective", def: { en: "with a lot of loud sounds", ru: "с большим количеством громких звуков", uz: "baland ovozlar ko‘p" }, tr: { ru: "шумный", uz: "shovqinli" }, ex: "Our classroom is noisy before the lesson.", exTr: { ru: "Перед уроком в классе шумно.", uz: "Darsdan oldin sinfimiz shovqinli bo‘ladi." } },
          { w: "really", ipa: "/ˈrɪə.li/", pos: "adverb", def: { en: "very; also used before verbs: I really like it", ru: "очень, действительно; можно и перед глаголом: I really like it", uz: "juda, haqiqatan; fe’ldan oldin ham keladi: I really like it" }, tr: { ru: "действительно, очень", uz: "haqiqatan, juda" }, ex: "The film is really good.", exTr: { ru: "Фильм действительно хороший.", uz: "Film haqiqatan yaxshi." } },
          { w: "quite", ipa: "/kwaɪt/", pos: "adverb", def: { en: "a little, but not very", ru: "довольно, но не очень", uz: "ancha, lekin unchalik emas" }, tr: { ru: "довольно", uz: "ancha" }, ex: "The test is quite easy.", exTr: { ru: "Тест довольно лёгкий.", uz: "Test ancha oson." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Sara", voice: "f", text: "Look, Aziz, this is a photo of my new flat in London.", tr: { ru: "Смотри, Азиз, это фото моей новой квартиры в Лондоне.", uz: "Qara, Aziz, bu Londondagi yangi kvartiramning surati." } },
          { who: "Aziz", voice: "m", text: "Oh, it's beautiful! Is it big?", tr: { ru: "О, она красивая! Она большая?", uz: "Voy, chiroyli ekan! Kattami?" } },
          { who: "Sara", voice: "f", text: "No, it's quite small, but it's really quiet.", tr: { ru: "Нет, довольно маленькая, но очень тихая.", uz: "Yo‘q, ancha kichik, lekin juda tinch." } },
          { who: "Aziz", voice: "m", text: "And who is the tall man with the big black dog?", tr: { ru: "А кто этот высокий мужчина с большой чёрной собакой?", uz: "Katta qora itli baland bo‘yli odam kim?" } },
          { who: "Sara", voice: "f", text: "That's my neighbour, Tom. He's very friendly.", tr: { ru: "Это мой сосед Том. Он очень дружелюбный.", uz: "Bu qo‘shnim Tom. U juda xushmuomala." } },
          { who: "Aziz", voice: "m", text: "Is the flat expensive?", tr: { ru: "Квартира дорогая?", uz: "Kvartira qimmatmi?" } },
          { who: "Sara", voice: "f", text: "Yes, London is really expensive!", tr: { ru: "Да, Лондон очень дорогой!", uz: "Ha, London juda qimmat!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I have two reds cars.", right: "I have two red cars.",
            why: { en: "English adjectives never take -s, even with plural nouns.", ru: "Английские прилагательные не получают -s даже со множественным числом (в отличие от русского «красные»).", uz: "Inglizcha sifatlar ko‘plik ot bilan ham -s olmaydi." },
          },
          {
            wrong: "She has a dress beautiful.", right: "She has a beautiful dress.",
            why: { en: "The adjective goes BEFORE the noun.", ru: "Прилагательное стоит ПЕРЕД существительным.", uz: "Sifat otdan OLDIN keladi." },
          },
          {
            wrong: "My brother is a tall.", right: "My brother is tall.",
            why: { en: "After be with only an adjective, there is no a/an. Use a only with a noun: He is a tall man.", ru: "После be перед одним прилагательным a/an не нужен. Артикль — только с существительным: He is a tall man.", uz: "be dan keyin yolg‘iz sifatdan oldin a/an qo‘yilmaydi. Artikl faqat ot bilan: He is a tall man." },
          },
          {
            wrong: "It's a red big bag.", right: "It's a big red bag.",
            why: { en: "Size comes before colour: big red, small white.", ru: "Размер идёт перед цветом: big red, small white.", uz: "O‘lcham rangdan oldin keladi: big red, small white." },
          },
          {
            wrong: "I very like this song.", right: "I really like this song.",
            why: { en: "very goes with adjectives only. Before a verb use really. Don't translate «очень люблю» / \"juda yoqtiraman\" word by word.", ru: "very ставится только с прилагательными. Перед глаголом — really. Не переводите «очень люблю» дословно.", uz: "very faqat sifat bilan keladi. Fe’ldan oldin really ishlatiladi. \"Juda yoqtiraman\" ni so‘zma-so‘z tarjima qilmang." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-adj-e1", kind: "mc", instr: CHOOSE,
          prompt: "They have three ___ cats.",
          options: ["blacks", "black", "a black"], answer: 1,
          wrong: {
            0: { en: "Adjectives never take -s.", ru: "Прилагательные не получают -s.", uz: "Sifatlar -s olmaydi." },
            2: { en: "three cats is plural — no a.", ru: "three cats — множественное число, a не нужен.", uz: "three cats — ko‘plik, a kerak emas." },
          },
          hint: { en: "Does an adjective change with plural nouns?", ru: "Меняется ли прилагательное во множественном числе?", uz: "Sifat ko‘plikda o‘zgaradimi?" },
          why: { en: "The adjective stays the same: three black cats.", ru: "Прилагательное не меняется: three black cats.", uz: "Sifat o‘zgarmaydi: three black cats." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-adj-e2", kind: "mc", instr: CHOOSE,
          prompt: "Which is correct?",
          options: ["a car new", "a new car", "new a car"], answer: 1,
          hint: { en: "article → adjective → noun", ru: "артикль → прилагательное → существительное", uz: "artikl → sifat → ot" },
          why: { en: "a + adjective + noun: a new car.", ru: "a + прилагательное + существительное: a new car.", uz: "a + sifat + ot: a new car." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-adj-e3", kind: "mc", instr: CHOOSE,
          prompt: "My sister is ___.",
          options: ["a tall", "tall", "talls"], answer: 1,
          wrong: {
            0: { en: "No a before an adjective alone. You can say a tall girl, but not \"is a tall\".", ru: "Перед одним прилагательным a не ставится. Можно a tall girl, но не «is a tall».", uz: "Yolg‘iz sifatdan oldin a qo‘yilmaydi. a tall girl bo‘ladi, \"is a tall\" emas." },
          },
          hint: { en: "be + adjective — no article, no -s.", ru: "be + прилагательное — без артикля и без -s.", uz: "be + sifat — artiklsiz va -s siz." },
          why: { en: "After be an adjective stands alone: My sister is tall.", ru: "После be прилагательное стоит без артикля: My sister is tall.", uz: "be dan keyin sifat artiklsiz keladi: My sister is tall." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-adj-e4", kind: "match",
          instr: { en: "Match each adjective with its opposite.", ru: "Соедините каждое прилагательное с его противоположностью.", uz: "Har bir sifatni uning teskarisi bilan moslang." },
          pairs: [
            { en: "big", m: { en: "small", ru: "small — маленький", uz: "small — kichik" } },
            { en: "cheap", m: { en: "expensive", ru: "expensive — дорогой", uz: "expensive — qimmat" } },
            { en: "noisy", m: { en: "quiet", ru: "quiet — тихий", uz: "quiet — tinch" } },
            { en: "tall", m: { en: "short", ru: "short — низкий", uz: "short — past bo‘yli" } },
            { en: "young", m: { en: "old", ru: "old — пожилой, старый", uz: "old — keksa" } },
          ],
          hint: { en: "Think of the pairs from the lesson.", ru: "Вспомните пары из урока.", uz: "Darsdagi juftlarni eslang." },
          why: { en: "big ↔ small, cheap ↔ expensive, noisy ↔ quiet, tall ↔ short, young ↔ old.", ru: "big ↔ small, cheap ↔ expensive, noisy ↔ quiet, tall ↔ short, young ↔ old.", uz: "big ↔ small, cheap ↔ expensive, noisy ↔ quiet, tall ↔ short, young ↔ old." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-adj-e5", kind: "fill",
          instr: { en: "Write the opposite adjective.", ru: "Напишите прилагательное с противоположным значением.", uz: "Teskari ma’noli sifatni yozing." },
          prompt: "This phone isn't cheap. It's very ___.",
          answer: ["expensive"],
          tr: { ru: "Этот телефон не дешёвый. Он очень дорогой.", uz: "Bu telefon arzon emas. U juda qimmat." },
          hint: { en: "The opposite of cheap.", ru: "Противоположность cheap.", uz: "cheap ning teskarisi." },
          why: { en: "cheap ↔ expensive: It's very expensive.", ru: "cheap ↔ expensive: It's very expensive.", uz: "cheap ↔ expensive: It's very expensive." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-adj-e6", kind: "fill",
          instr: { en: "Write the opposite adjective.", ru: "Напишите прилагательное с противоположным значением.", uz: "Teskari ma’noli sifatni yozing." },
          prompt: "My grandfather isn't young. He's ___.",
          answer: ["old"],
          tr: { ru: "Мой дедушка не молодой. Он пожилой.", uz: "Bobom yosh emas. U keksa." },
          hint: { en: "For people, the opposite of young.", ru: "О людях: противоположность young.", uz: "Odamlar haqida: young ning teskarisi." },
          why: { en: "For people: young ↔ old. For things: new ↔ old.", ru: "О людях: young ↔ old. О вещах: new ↔ old.", uz: "Odamlar uchun: young ↔ old. Narsalar uchun: new ↔ old." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-adj-e7", kind: "fill",
          instr: { en: "Write a or an.", ru: "Впишите a или an.", uz: "a yoki an yozing." },
          prompt: "Bukhara has got many old streets. We live in ___ old building there.",
          answer: ["an"],
          tr: { ru: "В Бухаре много старых улиц. Мы живём там в старом здании.", uz: "Buxoroda eski ko‘chalar ko‘p. Biz u yerda eski binoda yashaymiz." },
          hint: { en: "Look at the next word: old. What sound does it start with?", ru: "Посмотрите на следующее слово: old. С какого звука оно начинается?", uz: "Keyingi so‘zga qarang: old. U qaysi tovush bilan boshlanadi?" },
          why: { en: "The article depends on the next word, the adjective old: an old building.", ru: "Артикль зависит от следующего слова — прилагательного old: an old building.", uz: "Artikl keyingi so‘zga — old sifatiga bog‘liq: an old building." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-adj-e8", kind: "order", instr: ORDER,
          words: ["She", "wears", "a", "beautiful", "red", "dress"],
          tr: { ru: "Она носит красивое красное платье.", uz: "U chiroyli qizil ko‘ylak kiyadi." },
          hint: { en: "opinion → colour → noun", ru: "мнение → цвет → существительное", uz: "fikr → rang → ot" },
          why: { en: "Opinion adjectives (beautiful) come before colour: a beautiful red dress.", ru: "Прилагательные-мнения (beautiful) стоят перед цветом: a beautiful red dress.", uz: "Fikr bildiruvchi sifat (beautiful) rangdan oldin keladi: a beautiful red dress." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-adj-e9", kind: "order", instr: ORDER,
          words: ["They", "live", "in", "a", "big", "old", "house"], extra: ["bigs"],
          tr: { ru: "Они живут в большом старом доме.", uz: "Ular katta eski uyda yashaydi." },
          hint: { en: "size → age. One word is extra.", ru: "размер → возраст. Одно слово лишнее.", uz: "o‘lcham → yosh. Bitta so‘z ortiqcha." },
          why: { en: "Size before age: a big old house. \"bigs\" is wrong — adjectives have no -s.", ru: "Размер перед возрастом: a big old house. «bigs» — ошибка: у прилагательных нет -s.", uz: "O‘lcham yoshdan oldin: a big old house. \"bigs\" xato — sifatlar -s olmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-adj-e10", kind: "mc", instr: CHOOSE,
          prompt: "Lola has got a ___ bag.",
          options: ["red small", "small red", "smalls red"], answer: 1,
          wrong: {
            0: { en: "Colour comes last, just before the noun.", ru: "Цвет идёт последним, прямо перед существительным.", uz: "Rang oxirida, otdan bevosita oldin keladi." },
            2: { en: "Adjectives never take -s.", ru: "Прилагательные не получают -s.", uz: "Sifatlar -s olmaydi." },
          },
          hint: { en: "size → colour", ru: "размер → цвет", uz: "o‘lcham → rang" },
          why: { en: "Size comes before colour: a small red bag.", ru: "Размер перед цветом: a small red bag.", uz: "O‘lcham rangdan oldin: a small red bag." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-adj-e11", kind: "fix", instr: FIX,
          sentence: "We have two greens chairs in the kitchen.", at: 3, answer: ["green"],
          hint: { en: "Look at the colour word.", ru: "Посмотрите на слово, обозначающее цвет.", uz: "Rangni bildiruvchi so‘zga qarang." },
          why: { en: "Adjectives have no plural: two green chairs.", ru: "У прилагательных нет множественного числа: two green chairs.", uz: "Sifatlarning ko‘plik shakli yo‘q: two green chairs." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-adj-e12", kind: "fix", instr: FIX,
          sentence: "I very like this song.", at: 1, answer: ["really"],
          hint: { en: "very can't go before a verb.", ru: "very не ставится перед глаголом.", uz: "very fe’ldan oldin kelmaydi." },
          why: { en: "Before a verb use really: I really like this song.", ru: "Перед глаголом — really: I really like this song.", uz: "Fe’ldan oldin really: I really like this song." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-adj-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["This is an expensive watch.", "The weather is really cold today.", "He is a man very kind.", "Our teacher is quite young.", "I have got a car old."], answer: [0, 1, 3],
          hint: { en: "Adjective before a noun, or after be.", ru: "Прилагательное — перед существительным или после be.", uz: "Sifat — otdan oldin yoki be dan keyin." },
          why: { en: "He is a very kind man and I have got an old car are correct. The adjective goes before the noun, not after it.", ru: "Правильно: He is a very kind man и I have got an old car. Прилагательное стоит перед существительным, а не после.", uz: "To‘g‘risi: He is a very kind man va I have got an old car. Sifat otdan keyin emas, oldin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-adj-e14", kind: "listen", instr: LISTEN,
          say: "Tom has got a small white dog and a big black cat.",
          prompt: "What colour is Tom's dog?",
          options: ["white", "black", "brown"], answer: 0,
          wrong: { 1: { en: "black is the cat.", ru: "Чёрная — это кошка.", uz: "Qorasi — mushuk." } },
          hint: { en: "Listen for the words just before dog.", ru: "Слушайте слова прямо перед dog.", uz: "dog dan oldingi so‘zlarga quloq soling." },
          why: { en: "a small white dog — the dog is white; the cat is big and black.", ru: "a small white dog — собака белая; кошка большая и чёрная.", uz: "a small white dog — it oq; mushuk katta va qora." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-adj-e15", kind: "dict", instr: DICT,
          say: "She has got long black hair.",
          answer: ["She has got long black hair.", "She's got long black hair."],
          hint: { en: "Six words. hair has no -s.", ru: "Шесть слов. hair без -s.", uz: "Olti so‘z. hair -s siz." },
          why: { en: "She has got long black hair. — length before colour; hair is uncountable.", ru: "She has got long black hair. — длина перед цветом; hair — неисчисляемое.", uz: "She has got long black hair. — uzunlik rangdan oldin; hair sanalmaydigan ot." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-adj-e16", kind: "order", instr: ORDER,
          words: ["The", "shop", "assistant", "is", "very", "friendly"], extra: ["a"],
          tr: { ru: "Продавец очень дружелюбный.", uz: "Sotuvchi juda xushmuomala." },
          hint: { en: "be + very + adjective. One word is extra.", ru: "be + very + прилагательное. Одно слово лишнее.", uz: "be + very + sifat. Bitta so‘z ortiqcha." },
          why: { en: "The shop assistant is very friendly. No a before an adjective alone after be.", ru: "The shop assistant is very friendly. После be перед одним прилагательным a не нужен.", uz: "The shop assistant is very friendly. be dan keyin yolg‘iz sifatdan oldin a kerak emas." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then describe something in your room in the same way.",
          ru: "Послушайте и повторите. Затем так же опишите что-нибудь в своей комнате.",
          uz: "Tinglang va takrorlang. Keyin xonangizdagi biror narsani shu tarzda tasvirlang.",
        },
        lines: [
          { voice: "f", text: "I have got a small white phone.", tr: { ru: "У меня маленький белый телефон.", uz: "Mening kichkina oq telefonim bor." } },
          { voice: "m", text: "My bag is quite old, but I really like it.", tr: { ru: "Моя сумка довольно старая, но она мне очень нравится.", uz: "Sumkam ancha eski, lekin u menga juda yoqadi." } },
          { voice: "f2", text: "We live in a big new flat.", tr: { ru: "Мы живём в большой новой квартире.", uz: "Biz katta yangi kvartirada yashaymiz." } },
          { voice: "m2", text: "Our street is very quiet at night.", tr: { ru: "Ночью наша улица очень тихая.", uz: "Kechasi ko‘chamiz juda tinch." } },
          { voice: "f", text: "Samarkand is a really beautiful city.", tr: { ru: "Самарканд — действительно красивый город.", uz: "Samarqand haqiqatan chiroyli shahar." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Describe your home or your street. Use at least six adjectives, one sentence with two adjectives (size → age → colour), and very, really or quite.",
          ru: "Опишите свой дом или свою улицу. Используйте не меньше шести прилагательных, одно предложение с двумя прилагательными (размер → возраст → цвет) и very, really или quite.",
          uz: "Uyingiz yoki ko‘changizni tasvirlang. Kamida oltita sifat, ikki sifatli bitta gap (o‘lcham → yosh → rang) va very, really yoki quite dan foydalaning.",
        },
        tips: [
          { en: "No -s on adjectives: two old trees.", ru: "Без -s у прилагательных: two old trees.", uz: "Sifatga -s qo‘shmang: two old trees." },
          { en: "Adjective before the noun or after be.", ru: "Прилагательное перед существительным или после be.", uz: "Sifat otdan oldin yoki be dan keyin." },
        ],
        model: "I live in a quite big flat in Tashkent. Our building is new, and it is really tall. My room is small, but it is very bright. I have got a big brown desk and a comfortable old chair. Our street is quiet at night, but it is noisy in the morning.",
        modelTr: {
          ru: "Я живу в довольно большой квартире в Ташкенте. Наш дом новый и действительно высокий. Моя комната маленькая, но очень светлая. У меня большой коричневый стол и удобный старый стул. Ночью наша улица тихая, а утром шумная.",
          uz: "Men Toshkentdagi ancha katta kvartirada yashayman. Binomiz yangi va haqiqatan baland. Xonam kichik, lekin juda yorug‘. Menda katta jigarrang stol va qulay eski stul bor. Ko‘chamiz kechasi tinch, lekin ertalab shovqinli.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-adj-q1", kind: "mc", instr: CHOOSE,
        prompt: "I have got two ___ bags.",
        options: ["blues", "blue", "a blue"], answer: 1,
        hint: { en: "Adjectives don't change.", ru: "Прилагательные не меняются.", uz: "Sifatlar o‘zgarmaydi." },
        why: { en: "No -s on adjectives: two blue bags.", ru: "У прилагательных нет -s: two blue bags.", uz: "Sifatga -s qo‘shilmaydi: two blue bags." },
      },
      {
        id: "a1-adj-q2", kind: "mc", instr: CHOOSE,
        prompt: "I ___ like ice cream.",
        options: ["very", "really", "many"], answer: 1,
        hint: { en: "Which word can go before a verb?", ru: "Какое слово может стоять перед глаголом?", uz: "Qaysi so‘z fe’ldan oldin kela oladi?" },
        why: { en: "really goes before verbs: I really like ice cream. very is only for adjectives.", ru: "really ставится перед глаголом: I really like ice cream. very — только с прилагательными.", uz: "really fe’ldan oldin keladi: I really like ice cream. very faqat sifat bilan." },
      },
      {
        id: "a1-adj-q3", kind: "fill",
        instr: { en: "Write the opposite adjective.", ru: "Напишите прилагательное с противоположным значением.", uz: "Teskari ma’noli sifatni yozing." },
        prompt: "Our street isn't quiet. It's very ___.",
        answer: ["noisy"],
        tr: { ru: "Наша улица не тихая. Она очень шумная.", uz: "Ko‘chamiz tinch emas. U juda shovqinli." },
        hint: { en: "The opposite of quiet.", ru: "Противоположность quiet.", uz: "quiet ning teskarisi." },
        why: { en: "quiet ↔ noisy.", ru: "quiet (тихий) ↔ noisy (шумный).", uz: "quiet (tinch) ↔ noisy (shovqinli)." },
      },
      {
        id: "a1-adj-q4", kind: "order", instr: ORDER,
        words: ["Anna", "drives", "a", "small", "white", "car"],
        tr: { ru: "Анна водит маленькую белую машину.", uz: "Anna kichkina oq mashina haydaydi." },
        hint: { en: "size → colour → noun", ru: "размер → цвет → существительное", uz: "o‘lcham → rang → ot" },
        why: { en: "Size before colour: a small white car.", ru: "Размер перед цветом: a small white car.", uz: "O‘lcham rangdan oldin: a small white car." },
      },
      {
        id: "a1-adj-q5", kind: "fix", instr: FIX,
        sentence: "My parents have two olds cars.", at: 4, answer: ["old"],
        hint: { en: "Find the adjective.", ru: "Найдите прилагательное.", uz: "Sifatni toping." },
        why: { en: "Adjectives have no -s: two old cars.", ru: "У прилагательных нет -s: two old cars.", uz: "Sifatga -s qo‘shilmaydi: two old cars." },
      },
    ],
  },
  {
    id: "a1-and-but", level: "a1", unit: "a1-u11", title: "and, but, or, because",
    mins: 20, skills: ["grammar", "writing", "speaking"],
    goal: {
      en: "You will be able to join two short sentences with and, but, or and because, use a comma correctly, and tell because from so.",
      ru: "Вы научитесь соединять два коротких предложения с помощью and, but, or и because, правильно ставить запятую и отличать because от so.",
      uz: "Siz ikki qisqa gapni and, but, or va because bilan bog‘lashni, vergulni to‘g‘ri qo‘yishni va because ni so dan farqlashni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Four joining words", ru: "Четыре союза", uz: "To‘rtta bog‘lovchi" },
        body: {
          en: "Short sentences sound like a robot: I'm a nurse. I work at night. I like my job. Joining words make them sound natural. and adds more information. but shows a difference (a surprise). or gives a choice. because gives a reason — it answers Why? Comma rule, made simple: put a comma before but. Before and, or and because in short sentences you usually don't need a comma.",
          ru: "Короткие предложения звучат как у робота: I'm a nurse. I work at night. I like my job. Союзы делают речь естественной. and добавляет информацию (и). but показывает противопоставление (но). or даёт выбор (или). because называет причину (потому что) — отвечает на вопрос Why? Правило запятой, просто: перед but ставьте запятую. Перед and, or и because в коротких предложениях запятая обычно не нужна (в отличие от русского «, потому что»).",
          uz: "Qisqa gaplar robot gapiga o‘xshaydi: I'm a nurse. I work at night. I like my job. Bog‘lovchilar nutqni tabiiy qiladi. and ma’lumot qo‘shadi (va). but farqni ko‘rsatadi (lekin). or tanlov beradi (yoki). because sababni aytadi (chunki) — Why? savoliga javob beradi. Vergul qoidasi oddiy: but dan oldin vergul qo‘ying. Qisqa gaplarda and, or va because dan oldin odatda vergul kerak emas.",
        },
        rules: [
          { en: "and = more information: I'm a nurse and I work at night.", ru: "and = ещё информация: I'm a nurse and I work at night.", uz: "and = qo‘shimcha ma’lumot: I'm a nurse and I work at night." },
          { en: "but = a difference: The job is hard, but I like it.", ru: "but = противопоставление: The job is hard, but I like it.", uz: "but = farq: The job is hard, but I like it." },
          { en: "or = a choice: Do you want tea or coffee? In negatives too: I don't drink tea or coffee.", ru: "or = выбор: Do you want tea or coffee? И в отрицаниях: I don't drink tea or coffee (ни чай, ни кофе).", uz: "or = tanlov: Do you want tea or coffee? Inkor gapda ham: I don't drink tea or coffee (na choy, na kofe)." },
          { en: "because = a reason: I'm tired because I work at night.", ru: "because = причина: I'm tired because I work at night.", uz: "because = sabab: I'm tired because I work at night." },
        ],
        pattern: "sentence + and / , but / or / because + sentence",
      },
      {
        t: "explain",
        head: { en: "because or so? Don't start with Because", ru: "because или so? Не начинайте с Because", uz: "because yoki so? Because bilan boshlamang" },
        body: {
          en: "because and so are a pair. because gives the reason, so gives the result. I'm hungry, so I'm making a sandwich (result). I'm making a sandwich because I'm hungry (reason). Russian and Uzbek speakers often write \"Потому что…\" / \"Chunki…\" as a new sentence: I like my job. Because it's interesting. In writing this is a mistake — join the two parts into one sentence: I like my job because it's interesting. In speaking, a short answer to Why? is fine: Why? — Because it's interesting.",
          ru: "because и so — пара. because называет причину, so — результат (поэтому). I'm hungry, so I'm making a sandwich (результат). I'm making a sandwich because I'm hungry (причина). Русскоговорящие часто пишут «Потому что…» отдельным предложением: I like my job. Because it's interesting. В письменной речи это ошибка — соедините части в одно предложение: I like my job because it's interesting. В разговоре короткий ответ на Why? допустим: Why? — Because it's interesting.",
          uz: "because va so — juftlik. because sababni, so esa natijani (shuning uchun) bildiradi. I'm hungry, so I'm making a sandwich (natija). I'm making a sandwich because I'm hungry (sabab). O‘zbek tilida so‘zlashuvchilar ko‘pincha \"Chunki…\" ni alohida gap qilib yozadi: I like my job. Because it's interesting. Yozma nutqda bu xato — ikki qismni bitta gapga birlashtiring: I like my job because it's interesting. Og‘zaki nutqda Why? ga qisqa javob mumkin: Why? — Because it's interesting.",
        },
        rules: [
          { en: "result + because + reason: I stay at home because it's cold.", ru: "результат + because + причина: I stay at home because it's cold.", uz: "natija + because + sabab: I stay at home because it's cold." },
          { en: "reason + , so + result: It's cold, so I stay at home.", ru: "причина + , so + результат: It's cold, so I stay at home.", uz: "sabab + , so + natija: It's cold, so I stay at home." },
          { en: "In writing, don't make Because… a sentence on its own.", ru: "На письме не делайте Because… отдельным предложением.", uz: "Yozuvda Because… ni alohida gap qilmang." },
        ],
        pattern: "result because reason · reason, so result",
      },
      {
        t: "examples",
        items: [
          { en: "Madina is a nurse and she works at night.", tr: { ru: "Мадина — медсестра, и она работает по ночам.", uz: "Madina hamshira va u kechasi ishlaydi." }, hl: "and" },
          {
            en: "My job is hard, but I love it.", tr: { ru: "Моя работа тяжёлая, но я её люблю.", uz: "Ishim og‘ir, lekin men uni yaxshi ko‘raman." }, hl: ", but",
            note: { en: "Put a comma before but.", ru: "Перед but ставьте запятую.", uz: "but dan oldin vergul qo‘ying." },
          },
          { en: "Do you go to work by bus or by metro?", tr: { ru: "Ты ездишь на работу на автобусе или на метро?", uz: "Ishga avtobusda borasanmi yoki metroda?" }, hl: "or" },
          {
            en: "I don't eat meat or fish.", tr: { ru: "Я не ем ни мяса, ни рыбы.", uz: "Men go‘sht ham, baliq ham yemayman." }, hl: "or",
            note: { en: "After don't, use or, not and.", ru: "После don't используйте or, а не and.", uz: "don't dan keyin and emas, or ishlatiladi." },
          },
          { en: "Timur is tired because he works twelve hours a day.", tr: { ru: "Тимур устал, потому что работает двенадцать часов в день.", uz: "Timur charchagan, chunki u kuniga o‘n ikki soat ishlaydi." }, hl: "because" },
          {
            en: "It's raining, so I'm taking an umbrella.", tr: { ru: "Идёт дождь, поэтому я беру зонт.", uz: "Yomg‘ir yog‘yapti, shuning uchun soyabon olyapman." }, hl: ", so",
            note: { en: "so = the result. Put a comma before it.", ru: "so = результат («поэтому»). Перед so — запятая.", uz: "so = natija (\"shuning uchun\"). so dan oldin vergul." },
          },
          { en: "I like my job because it's interesting.", tr: { ru: "Мне нравится моя работа, потому что она интересная.", uz: "Ishim menga yoqadi, chunki u qiziqarli." }, hl: "because it's interesting" },
          { en: "She gets up at six and has breakfast at seven.", tr: { ru: "Она встаёт в шесть и завтракает в семь.", uz: "U oltida turadi va yettida nonushta qiladi." }, hl: "and has" },
          { en: "My flat is small, but it's very quiet.", tr: { ru: "Моя квартира маленькая, но очень тихая.", uz: "Kvartiram kichik, lekin juda tinch." }, hl: ", but" },
          { en: "Aziz is free on Saturday, so we're going to the cinema.", tr: { ru: "Азиз свободен в субботу, поэтому мы идём в кино.", uz: "Aziz shanba kuni bo‘sh, shuning uchun biz kinoga boryapmiz." }, hl: ", so" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "and", ipa: "/ænd/", pos: "conjunction", def: { en: "joins two things or ideas; adds more", ru: "соединяет два предмета или мысли; добавляет", uz: "ikki narsa yoki fikrni bog‘laydi; qo‘shadi" }, tr: { ru: "и", uz: "va" }, ex: "I'm a waiter and my wife is a cook.", exTr: { ru: "Я официант, а моя жена — повар.", uz: "Men ofitsiantman, xotinim esa oshpaz." } },
          { w: "but", ipa: "/bʌt/", pos: "conjunction", def: { en: "shows a difference or a surprise", ru: "показывает противопоставление или неожиданность", uz: "farq yoki kutilmagan narsani bildiradi" }, tr: { ru: "но", uz: "lekin" }, ex: "It's cold, but it's sunny.", exTr: { ru: "Холодно, но солнечно.", uz: "Sovuq, lekin quyoshli." } },
          { w: "or", ipa: "/ɔː/", pos: "conjunction", def: { en: "gives a choice; also used after not", ru: "даёт выбор; также используется после not", uz: "tanlov beradi; not dan keyin ham ishlatiladi" }, tr: { ru: "или", uz: "yoki" }, ex: "Is he a teacher or a student?", exTr: { ru: "Он учитель или студент?", uz: "U o‘qituvchimi yoki talabami?" } },
          { w: "because", ipa: "/bɪˈkɒz/", pos: "conjunction", def: { en: "gives the reason; answers Why?", ru: "называет причину; отвечает на Why?", uz: "sababni aytadi; Why? ga javob beradi" }, tr: { ru: "потому что", uz: "chunki" }, ex: "I'm happy because it's Friday.", exTr: { ru: "Я рад, потому что сегодня пятница.", uz: "Xursandman, chunki bugun juma." } },
          { w: "so", ipa: "/səʊ/", pos: "conjunction", def: { en: "gives the result", ru: "называет результат", uz: "natijani bildiradi" }, tr: { ru: "поэтому", uz: "shuning uchun" }, ex: "I'm tired, so I'm going to bed.", exTr: { ru: "Я устал, поэтому иду спать.", uz: "Charchadim, shuning uchun uxlashga ketyapman." } },
          { w: "also", ipa: "/ˈɔːl.səʊ/", pos: "adverb", def: { en: "too; in addition (before the main verb)", ru: "тоже, также (перед основным глаголом)", uz: "ham, shuningdek (asosiy fe’ldan oldin)" }, tr: { ru: "также", uz: "shuningdek" }, ex: "She is a teacher and she also writes books.", exTr: { ru: "Она учитель, а также пишет книги.", uz: "U o‘qituvchi, shuningdek kitob ham yozadi." } },
          { w: "too", ipa: "/tuː/", pos: "adverb", def: { en: "also (at the end of a sentence)", ru: "тоже (в конце предложения)", uz: "ham (gap oxirida)" }, tr: { ru: "тоже", uz: "ham" }, ex: "My brother is a builder, and my uncle is a builder too.", exTr: { ru: "Мой брат строитель, и мой дядя тоже строитель.", uz: "Akam quruvchi, amakim ham quruvchi." } },
          { w: "interesting", ipa: "/ˈɪn.trə.stɪŋ/", pos: "adjective", def: { en: "you want to know more about it", ru: "вызывает желание узнать больше", uz: "ko‘proq bilging keladigan" }, tr: { ru: "интересный", uz: "qiziqarli" }, ex: "His job is very interesting.", exTr: { ru: "Его работа очень интересная.", uz: "Uning ishi juda qiziqarli." } },
          { w: "boring", ipa: "/ˈbɔː.rɪŋ/", pos: "adjective", def: { en: "not interesting", ru: "неинтересный", uz: "qiziqarli emas" }, tr: { ru: "скучный", uz: "zerikarli" }, ex: "The film is long and boring.", exTr: { ru: "Фильм длинный и скучный.", uz: "Film uzun va zerikarli." } },
          { w: "tiring", ipa: "/ˈtaɪə.rɪŋ/", pos: "adjective", def: { en: "it makes you tired", ru: "утомляет", uz: "charchatadi" }, tr: { ru: "утомительный", uz: "charchatadigan" }, ex: "Working at night is tiring.", exTr: { ru: "Работать по ночам утомительно.", uz: "Kechasi ishlash charchatadi." } },
          { w: "free", ipa: "/friː/", pos: "adjective", def: { en: "not busy; with no work to do", ru: "не занятый, без дел", uz: "band emas, ishi yo‘q" }, tr: { ru: "свободный", uz: "bo‘sh" }, ex: "Are you free on Sunday?", exTr: { ru: "Ты свободен в воскресенье?", uz: "Yakshanba kuni bo‘shmisan?" } },
          { w: "hard", ipa: "/hɑːd/", pos: "adjective", def: { en: "difficult; needs a lot of work", ru: "трудный; требует много сил", uz: "qiyin; ko‘p kuch talab qiladi" }, tr: { ru: "тяжёлый, трудный", uz: "og‘ir, qiyin" }, ex: "A builder's job is hard.", exTr: { ru: "Работа строителя тяжёлая.", uz: "Quruvchining ishi og‘ir." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Anna", voice: "f", text: "Do you like your new job, Timur?", tr: { ru: "Тебе нравится твоя новая работа, Тимур?", uz: "Yangi ishing senga yoqadimi, Timur?" } },
          { who: "Timur", voice: "m", text: "Yes, it's interesting, but it's really tiring.", tr: { ru: "Да, она интересная, но очень утомительная.", uz: "Ha, qiziqarli, lekin juda charchatadi." } },
          { who: "Anna", voice: "f", text: "Why is it tiring?", tr: { ru: "Почему утомительная?", uz: "Nega charchatadi?" } },
          { who: "Timur", voice: "m", text: "Because I start at six and finish at seven in the evening.", tr: { ru: "Потому что я начинаю в шесть, а заканчиваю в семь вечера.", uz: "Chunki men oltida boshlab, kechki yettida tugataman." } },
          { who: "Anna", voice: "f", text: "Do you go to work by bus or by metro?", tr: { ru: "Ты ездишь на работу на автобусе или на метро?", uz: "Ishga avtobusda borasanmi yoki metroda?" } },
          { who: "Timur", voice: "m", text: "By metro, because it's fast and cheap.", tr: { ru: "На метро, потому что это быстро и дёшево.", uz: "Metroda, chunki u tez va arzon." } },
          { who: "Anna", voice: "f", text: "I'm free on Saturday, so let's have lunch together.", tr: { ru: "Я свободна в субботу, так что давай пообедаем вместе.", uz: "Shanba kuni bo‘shman, shuning uchun birga tushlik qilaylik." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I like my job. Because it is interesting.", right: "I like my job because it is interesting.",
            why: { en: "In writing, a Because… part can't be a sentence alone. Join it to the main sentence.", ru: "На письме часть с Because… не может быть отдельным предложением (как «Потому что…»). Присоедините её к главному предложению.", uz: "Yozuvda Because… qismi alohida gap bo‘la olmaydi (\"Chunki…\" kabi). Uni asosiy gapga qo‘shing." },
          },
          {
            wrong: "I don't like tea and coffee.", right: "I don't like tea or coffee.",
            why: { en: "In negative sentences, use or to mean \"not this and not that\".", ru: "В отрицательных предложениях «ни… ни…» передаётся через or.", uz: "Inkor gapda \"na…, na…\" ma’nosi or bilan beriladi." },
          },
          {
            wrong: "I'm hungry because I'm making a sandwich.", right: "I'm hungry, so I'm making a sandwich.",
            why: { en: "Being hungry is the reason, the sandwich is the result. Result → so.", ru: "Голод — причина, бутерброд — результат. Для результата — so.", uz: "Ochlik — sabab, sendvich — natija. Natija uchun so ishlatiladi." },
          },
          {
            wrong: "Do you want tea and coffee? — Tea, please.", right: "Do you want tea or coffee? — Tea, please.",
            why: { en: "When the person must choose one, use or.", ru: "Когда нужно выбрать одно из двух, используйте or.", uz: "Ikkitadan birini tanlash kerak bo‘lsa, or ishlatiladi." },
          },
          {
            wrong: "The flat is small but, it is nice.", right: "The flat is small, but it is nice.",
            why: { en: "The comma goes BEFORE but, not after it.", ru: "Запятая ставится ПЕРЕД but, а не после него.", uz: "Vergul but dan OLDIN qo‘yiladi, keyin emas." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-and-but-e1", kind: "match",
          instr: { en: "Match the word with what it does.", ru: "Соедините слово с его ролью.", uz: "So‘zni uning vazifasi bilan moslang." },
          pairs: [
            { en: "and", m: { en: "adds more information", ru: "добавляет информацию", uz: "ma’lumot qo‘shadi" } },
            { en: "but", m: { en: "shows a difference", ru: "показывает противопоставление", uz: "farqni ko‘rsatadi" } },
            { en: "or", m: { en: "gives a choice", ru: "даёт выбор", uz: "tanlov beradi" } },
            { en: "because", m: { en: "gives a reason", ru: "называет причину", uz: "sababni aytadi" } },
            { en: "so", m: { en: "gives a result", ru: "называет результат", uz: "natijani aytadi" } },
          ],
          hint: { en: "because answers Why?; so tells what happens next.", ru: "because отвечает на Why?; so говорит, что происходит в результате.", uz: "because Why? ga javob beradi; so natijada nima bo‘lishini aytadi." },
          why: { en: "and = more, but = difference, or = choice, because = reason, so = result.", ru: "and — ещё, but — противопоставление, or — выбор, because — причина, so — результат.", uz: "and — qo‘shimcha, but — farq, or — tanlov, because — sabab, so — natija." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-and-but-e2", kind: "mc", instr: CHOOSE,
          prompt: "Our flat is small, ___ it's very nice.",
          options: ["and", "but", "because"], answer: 1,
          wrong: { 2: { en: "\"It's very nice\" is not the reason why the flat is small.", ru: "«Она очень хорошая» — не причина того, что квартира маленькая.", uz: "\"U juda yaxshi\" — kvartira kichikligining sababi emas." } },
          hint: { en: "small (bad) — nice (good): a difference.", ru: "small (минус) — nice (плюс): противопоставление.", uz: "small (minus) — nice (plyus): farq." },
          why: { en: "A small flat that is nice — a surprise, a difference: but.", ru: "Маленькая, но хорошая — противопоставление: but.", uz: "Kichik, lekin yaxshi — farq: but." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-and-but-e3", kind: "mc", instr: CHOOSE,
          prompt: "Do you want tea ___ coffee? — Coffee, please.",
          options: ["and", "or", "so"], answer: 1,
          wrong: { 0: { en: "The answer is only one drink, so it's a choice.", ru: "В ответе только один напиток — значит, это выбор.", uz: "Javobda faqat bitta ichimlik — demak, bu tanlov." } },
          hint: { en: "The person chooses one.", ru: "Человек выбирает одно.", uz: "Odam bittasini tanlaydi." },
          why: { en: "A choice between two things: tea or coffee.", ru: "Выбор из двух: tea or coffee.", uz: "Ikkitadan tanlov: tea or coffee." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-and-but-e4", kind: "mc", instr: CHOOSE,
          prompt: "Which is correct in writing?",
          options: ["I stay at home. Because it is cold.", "I stay at home because it is cold.", "I stay at home, because of it is cold."], answer: 1,
          wrong: {
            0: { en: "Because… can't be a sentence alone in writing.", ru: "На письме Because… не может быть отдельным предложением.", uz: "Yozuvda Because… alohida gap bo‘la olmaydi." },
            2: { en: "because of + noun (because of the cold). With a sentence, use because.", ru: "because of + существительное (because of the cold). С предложением — просто because.", uz: "because of + ot (because of the cold). Gap bilan oddiy because ishlatiladi." },
          },
          hint: { en: "One sentence, no full stop before because.", ru: "Одно предложение, без точки перед because.", uz: "Bitta gap, because dan oldin nuqta yo‘q." },
          why: { en: "Join the reason to the main sentence: I stay at home because it is cold.", ru: "Присоедините причину к главному предложению: I stay at home because it is cold.", uz: "Sababni asosiy gapga qo‘shing: I stay at home because it is cold." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-and-but-e5", kind: "fill",
          instr: { en: "Write because or so.", ru: "Впишите because или so.", uz: "because yoki so yozing." },
          prompt: "I don't go to work on Sunday ___ it's my day off.",
          answer: ["because"],
          tr: { ru: "Я не хожу на работу в воскресенье, потому что это мой выходной.", uz: "Yakshanba kuni ishga bormayman, chunki bu dam olish kunim." },
          hint: { en: "Why don't I go to work? The second part is the reason.", ru: "Почему я не иду на работу? Вторая часть — причина.", uz: "Nega ishga bormayman? Ikkinchi qism — sabab." },
          why: { en: "\"It's my day off\" is the reason: because.", ru: "«Это мой выходной» — причина: because.", uz: "\"Bu dam olish kunim\" — sabab: because." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-and-but-e6", kind: "fill",
          instr: { en: "Write because or so.", ru: "Впишите because или so.", uz: "because yoki so yozing." },
          prompt: "It's raining, ___ I'm taking an umbrella.",
          answer: ["so"],
          tr: { ru: "Идёт дождь, поэтому я беру зонт.", uz: "Yomg‘ir yog‘yapti, shuning uchun soyabon olyapman." },
          hint: { en: "Rain first, umbrella next: is the umbrella the reason or the result?", ru: "Сначала дождь, потом зонт: зонт — причина или результат?", uz: "Avval yomg‘ir, keyin soyabon: soyabon sababmi yoki natija?" },
          why: { en: "The rain is the reason; taking an umbrella is the result: so.", ru: "Дождь — причина, зонт — результат: so.", uz: "Yomg‘ir — sabab, soyabon olish — natija: so." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-and-but-e7", kind: "fill",
          instr: { en: "Write and, but or or.", ru: "Впишите and, but или or.", uz: "and, but yoki or yozing." },
          prompt: "I like my job, ___ I don't like my boss.",
          answer: ["but"],
          tr: { ru: "Мне нравится моя работа, но не нравится мой начальник.", uz: "Ishim menga yoqadi, lekin boshlig‘im yoqmaydi." },
          hint: { en: "like ↔ don't like: a difference.", ru: "like ↔ don't like: противопоставление.", uz: "like ↔ don't like: farq." },
          why: { en: "One good thing and one bad thing: but.", ru: "Одно хорошо, другое плохо: but.", uz: "Biri yaxshi, biri yomon: but." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-and-but-e8", kind: "order", instr: ORDER,
          words: ["It", "is", "cold", "so", "I", "am", "wearing", "a", "coat"], extra: ["because"],
          tr: { ru: "Холодно, поэтому я в пальто.", uz: "Sovuq, shuning uchun palto kiyib oldim." },
          hint: { en: "reason + so + result. One word is extra.", ru: "причина + so + результат. Одно слово лишнее.", uz: "sabab + so + natija. Bitta so‘z ortiqcha." },
          why: { en: "It is cold (reason), so I am wearing a coat (result).", ru: "It is cold (причина), so I am wearing a coat (результат).", uz: "It is cold (sabab), so I am wearing a coat (natija)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-and-but-e9", kind: "order", instr: ORDER,
          words: ["My", "job", "is", "hard", "but", "I", "love", "it"],
          tr: { ru: "Моя работа тяжёлая, но я её люблю.", uz: "Ishim og‘ir, lekin men uni yaxshi ko‘raman." },
          hint: { en: "First the problem, then but, then the good part.", ru: "Сначала трудность, потом but, потом хорошее.", uz: "Avval qiyinchilik, keyin but, keyin yaxshi tomoni." },
          why: { en: "My job is hard, but I love it. — it means my job, so it comes at the end.", ru: "My job is hard, but I love it. — it = моя работа, поэтому стоит в конце.", uz: "My job is hard, but I love it. — it = ishim, shuning uchun oxirida keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-and-but-e10", kind: "fix", instr: FIX,
          sentence: "I don't like tea and coffee.", at: 4, answer: ["or"],
          hint: { en: "It's a negative sentence.", ru: "Это отрицательное предложение.", uz: "Bu inkor gap." },
          why: { en: "In negatives, use or: I don't like tea or coffee.", ru: "В отрицании используйте or: I don't like tea or coffee.", uz: "Inkor gapda or ishlatiladi: I don't like tea or coffee." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-and-but-e11", kind: "fix", instr: FIX,
          sentence: "She is very tired so she works at night.", at: 4, answer: ["because"],
          hint: { en: "Is working at night the reason or the result?", ru: "Работа по ночам — причина или результат?", uz: "Kechasi ishlash — sababmi yoki natija?" },
          why: { en: "Working at night is the reason she is tired: She is very tired because she works at night.", ru: "Работа ночью — причина усталости: She is very tired because she works at night.", uz: "Kechasi ishlash — charchoqning sababi: She is very tired because she works at night." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-and-but-e12", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I'm tired, so I'm going to bed.", "My flat is small, but it's nice.", "He's a lawyer. Because he likes the law.", "We can go by bus or by taxi.", "I don't eat meat and fish."], answer: [0, 1, 3],
          hint: { en: "Check Because at the start and and in a negative.", ru: "Проверьте Because в начале и and в отрицании.", uz: "Boshdagi Because va inkor gapdagi and ni tekshiring." },
          why: { en: "Wrong: \"He's a lawyer. Because…\" (join it: He's a lawyer because he likes the law) and \"I don't eat meat and fish\" (use or).", ru: "Неверно: «He's a lawyer. Because…» (нужно He's a lawyer because he likes the law) и «I don't eat meat and fish» (нужно or).", uz: "Xato: \"He's a lawyer. Because…\" (to‘g‘risi: He's a lawyer because he likes the law) va \"I don't eat meat and fish\" (or kerak)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-and-but-e13", kind: "listen", instr: LISTEN,
          say: "I'm a taxi driver. I start work early because the roads are quiet in the morning.",
          prompt: "Why does he start work early?",
          options: ["Because the roads are quiet", "Because he likes the morning", "Because he lives far away"], answer: 0,
          hint: { en: "Listen for the words after because.", ru: "Слушайте слова после because.", uz: "because dan keyingi so‘zlarga quloq soling." },
          why: { en: "He says: …because the roads are quiet in the morning.", ru: "Он говорит: …because the roads are quiet in the morning (дороги утром свободные).", uz: "U aytadi: …because the roads are quiet in the morning (ertalab yo‘llar bo‘sh)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-and-but-e14", kind: "listen", instr: LISTEN,
          say: "Sara works in a café, but she wants to be a teacher.",
          prompt: "Where does Sara work now?",
          options: ["In a café", "In a school", "At home"], answer: 0,
          wrong: { 1: { en: "She wants to be a teacher — that's the future, not now.", ru: "Она хочет стать учителем — это в будущем, не сейчас.", uz: "U o‘qituvchi bo‘lishni xohlaydi — bu kelajakda, hozir emas." } },
          hint: { en: "but shows a difference between now and her dream.", ru: "but показывает разницу между настоящим и мечтой.", uz: "but hozirgi holat va orzu o‘rtasidagi farqni ko‘rsatadi." },
          why: { en: "Now she works in a café; but she wants to be a teacher one day.", ru: "Сейчас она работает в кафе, но мечтает стать учителем.", uz: "Hozir u kafeda ishlaydi, lekin o‘qituvchi bo‘lishni xohlaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-and-but-e15", kind: "dict", instr: DICT,
          say: "It's late, so I'm going home.",
          answer: ["It's late, so I'm going home.", "It is late, so I am going home.", "It's late, so I am going home.", "It is late, so I'm going home."],
          hint: { en: "Two short parts joined with so. Comma before so.", ru: "Две короткие части, соединённые so. Запятая перед so.", uz: "so bilan bog‘langan ikki qisqa qism. so dan oldin vergul." },
          why: { en: "It's late, so I'm going home. — late is the reason, going home is the result.", ru: "It's late, so I'm going home. — поздно (причина), иду домой (результат).", uz: "It's late, so I'm going home. — kech (sabab), uyga ketyapman (natija)." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then finish each sentence in your own way.",
          ru: "Послушайте и повторите. Затем закончите каждое предложение по-своему.",
          uz: "Tinglang va takrorlang. Keyin har bir gapni o‘zingizcha tugating.",
        },
        lines: [
          { voice: "f", text: "I'm a student and I live in Tashkent.", tr: { ru: "Я студентка и живу в Ташкенте.", uz: "Men talabaman va Toshkentda yashayman." } },
          { voice: "m", text: "My job is interesting, but it's tiring.", tr: { ru: "Моя работа интересная, но утомительная.", uz: "Ishim qiziqarli, lekin charchatadi." } },
          { voice: "f2", text: "Do you want to walk or take a taxi?", tr: { ru: "Хочешь пойти пешком или взять такси?", uz: "Piyoda borishni xohlaysanmi yoki taksi olamizmi?" } },
          { voice: "m2", text: "I like Sundays because I'm free.", tr: { ru: "Я люблю воскресенья, потому что я свободен.", uz: "Yakshanbalarni yaxshi ko‘raman, chunki bo‘shman." } },
          { voice: "f", text: "It's very hot, so we're staying at home.", tr: { ru: "Очень жарко, поэтому мы остаёмся дома.", uz: "Juda issiq, shuning uchun uyda qolyapmiz." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about your job or your studies. Use and, but, or and because at least once each, and so once if you can.",
          ru: "Напишите о своей работе или учёбе. Используйте and, but, or и because хотя бы по одному разу, а если сможете — и so.",
          uz: "Ishingiz yoki o‘qishingiz haqida yozing. and, but, or va because ni kamida bir martadan ishlating, iloji bo‘lsa so ni ham.",
        },
        tips: [
          { en: "Comma before but and so.", ru: "Запятая перед but и so.", uz: "but va so dan oldin vergul." },
          { en: "Don't start a sentence with Because — join it.", ru: "Не начинайте предложение с Because — присоединяйте.", uz: "Gapni Because bilan boshlamang — qo‘shib yozing." },
        ],
        model: "I'm a student and I study economics in Tashkent. My lessons are interesting, but they are quite long. I go to university by bus or by metro. I like Fridays because we finish early. I'm often tired in the evening, so I go to bed at ten.",
        modelTr: {
          ru: "Я студент и изучаю экономику в Ташкенте. Мои занятия интересные, но довольно длинные. Я езжу в университет на автобусе или на метро. Я люблю пятницы, потому что мы заканчиваем рано. Вечером я часто устаю, поэтому ложусь спать в десять.",
          uz: "Men talabaman va Toshkentda iqtisodiyot o‘qiyman. Darslarim qiziqarli, lekin ancha uzun. Universitetga avtobus yoki metroda boraman. Jumani yaxshi ko‘raman, chunki erta tugatamiz. Kechqurun ko‘pincha charchayman, shuning uchun soat o‘nda uxlayman.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-and-but-q1", kind: "mc", instr: CHOOSE,
        prompt: "The test is short, ___ it's very difficult.",
        options: ["or", "but", "so"], answer: 1,
        hint: { en: "short (easy?) — difficult: a difference.", ru: "короткий (легко?) — трудный: противопоставление.", uz: "qisqa (osonmi?) — qiyin: farq." },
        why: { en: "A surprise or difference: but.", ru: "Неожиданность, противопоставление: but.", uz: "Kutilmagan farq: but." },
      },
      {
        id: "a1-and-but-q2", kind: "mc", instr: CHOOSE,
        prompt: "I don't eat meat ___ fish.",
        options: ["and", "or", "but"], answer: 1,
        hint: { en: "Negative sentence.", ru: "Отрицательное предложение.", uz: "Inkor gap." },
        why: { en: "In negatives, use or: I don't eat meat or fish.", ru: "В отрицании — or: I don't eat meat or fish.", uz: "Inkor gapda or: I don't eat meat or fish." },
      },
      {
        id: "a1-and-but-q3", kind: "fill",
        instr: { en: "Write because or so.", ru: "Впишите because или so.", uz: "because yoki so yozing." },
        prompt: "Madina is happy ___ it's her birthday.",
        answer: ["because"],
        tr: { ru: "Мадина счастлива, потому что у неё день рождения.", uz: "Madina xursand, chunki bugun uning tug‘ilgan kuni." },
        hint: { en: "Why is she happy?", ru: "Почему она счастлива?", uz: "U nega xursand?" },
        why: { en: "Her birthday is the reason: because.", ru: "День рождения — причина: because.", uz: "Tug‘ilgan kun — sabab: because." },
      },
      {
        id: "a1-and-but-q4", kind: "order", instr: ORDER,
        words: ["I", "am", "hungry", "so", "I", "am", "making", "a", "sandwich"],
        tr: { ru: "Я голоден, поэтому делаю бутерброд.", uz: "Qornim och, shuning uchun sendvich tayyorlayapman." },
        hint: { en: "reason + so + result", ru: "причина + so + результат", uz: "sabab + so + natija" },
        why: { en: "I am hungry (reason), so I am making a sandwich (result).", ru: "I am hungry (причина), so I am making a sandwich (результат).", uz: "I am hungry (sabab), so I am making a sandwich (natija)." },
      },
      {
        id: "a1-and-but-q5", kind: "fix", instr: FIX,
        sentence: "I am hungry because I am making lunch.", at: 3, answer: ["so"],
        hint: { en: "Is making lunch the reason or the result?", ru: "Приготовление обеда — причина или результат?", uz: "Tushlik tayyorlash — sababmi yoki natija?" },
        why: { en: "Hunger is the reason; making lunch is the result: I am hungry, so I am making lunch.", ru: "Голод — причина, обед — результат: I am hungry, so I am making lunch.", uz: "Ochlik — sabab, tushlik tayyorlash — natija: I am hungry, so I am making lunch." },
      },
    ],
  },
  {
    id: "a1-person-read", level: "a1", unit: "a1-u11", title: "Reading: a person's day",
    mins: 20, skills: ["reading", "vocabulary"],
    goal: {
      en: "You will be able to read a short text about a person's working day, find the main idea and details (times, places, reasons), and guess new words from context.",
      ru: "Вы сможете прочитать короткий текст о рабочем дне человека, понять главную мысль и найти детали (время, места, причины), а также догадаться о значении новых слов по контексту.",
      uz: "Siz bir odamning ish kuni haqidagi qisqa matnni o‘qib, asosiy fikrni va tafsilotlarni (vaqt, joy, sabab) topa olasiz hamda yangi so‘zlarning ma’nosini kontekstdan taxmin qilasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How to read: main idea, then details", ru: "Как читать: сначала главное, потом детали", uz: "Qanday o‘qish kerak: avval asosiy fikr, keyin tafsilotlar" },
        body: {
          en: "Don't try to understand every word. Read the text two times. First, read quickly for the main idea: look at the title and the first sentence of each paragraph. Who is the text about? What is it about? Second, read slowly for details: times (at three o'clock), places (in a bakery), numbers and reasons (because…). For True/False questions, find the line in the text and compare it word by word. If the text doesn't say it, the answer is \"Doesn't say\".",
          ru: "Не пытайтесь понять каждое слово. Прочитайте текст два раза. Сначала быстро — для главной мысли: посмотрите на заголовок и первое предложение каждого абзаца. О ком текст? О чём? Затем медленно — для деталей: время (at three o'clock), места (in a bakery), числа и причины (because…). В заданиях «верно/неверно» найдите нужную строку в тексте и сравните слово за словом. Если в тексте этого нет, ответ — «Doesn't say» (не сказано).",
          uz: "Har bir so‘zni tushunishga urinmang. Matnni ikki marta o‘qing. Avval tez — asosiy fikr uchun: sarlavha va har bir xatboshining birinchi gapiga qarang. Matn kim haqida? Nima haqida? Keyin sekin — tafsilotlar uchun: vaqt (at three o'clock), joy (in a bakery), raqamlar va sabablar (because…). To‘g‘ri/noto‘g‘ri savollarida matndan kerakli qatorni topib, so‘zma-so‘z solishtiring. Matnda bu aytilmagan bo‘lsa, javob — \"Doesn't say\" (aytilmagan).",
        },
        rules: [
          { en: "Read 1 (fast): title + first sentences → the main idea.", ru: "Чтение 1 (быстро): заголовок + первые предложения → главная мысль.", uz: "1-o‘qish (tez): sarlavha + birinchi gaplar → asosiy fikr." },
          { en: "Read 2 (slow): find times, places, numbers and because.", ru: "Чтение 2 (медленно): ищите время, места, числа и because.", uz: "2-o‘qish (sekin): vaqt, joy, raqam va because ni qidiring." },
          { en: "True / False / Doesn't say: find the exact line in the text.", ru: "Верно / Неверно / Не сказано: найдите точную строку в тексте.", uz: "To‘g‘ri / Noto‘g‘ri / Aytilmagan: matndan aniq qatorni toping." },
          { en: "Watch for traps: the same number or time can be about a different person or action.", ru: "Остерегайтесь ловушек: то же число или время может относиться к другому человеку или действию.", uz: "Tuzoqlardan ehtiyot bo‘ling: bir xil raqam yoki vaqt boshqa odam yoki harakatga tegishli bo‘lishi mumkin." },
        ],
      },
      {
        t: "explain",
        head: { en: "Guessing new words from context", ru: "Догадка о значении слова по контексту", uz: "Yangi so‘z ma’nosini kontekstdan topish" },
        body: {
          en: "When you see a new word, don't stop. Look at the words around it. Is it a thing, an action or a description? Often the text explains it: \"A tandir is a big, very hot oven.\" — so a tandir is a kind of oven. Or the next sentence helps: \"There is often a long queue outside, because people want fresh bread.\" — people wait outside, so a queue is a line of people.",
          ru: "Увидев новое слово, не останавливайтесь. Посмотрите на слова вокруг. Это предмет, действие или признак? Часто текст сам объясняет слово: «A tandir is a big, very hot oven» — значит, тандыр — это вид печи. Или помогает следующее предложение: «There is often a long queue outside, because people want fresh bread» — люди ждут на улице, значит, queue — это очередь.",
          uz: "Yangi so‘zni ko‘rsangiz, to‘xtamang. Atrofidagi so‘zlarga qarang. Bu narsami, harakatmi yoki belgimi? Ko‘pincha matnning o‘zi tushuntiradi: \"A tandir is a big, very hot oven\" — demak, tandir pechning bir turi. Yoki keyingi gap yordam beradi: \"There is often a long queue outside, because people want fresh bread\" — odamlar tashqarida kutadi, demak, queue — navbat.",
        },
        rules: [
          { en: "Ask: is it a noun (a/the before it), a verb (after he/they) or an adjective (before a noun)?", ru: "Спросите себя: это существительное (перед ним a/the), глагол (после he/they) или прилагательное (перед существительным)?", uz: "O‘zingizdan so‘rang: bu ot (oldida a/the), fe’l (he/they dan keyin) yoki sifatmi (otdan oldin)?" },
          { en: "Look for an explanation: X is a…, or a reason with because.", ru: "Ищите объяснение: X is a… или причину с because.", uz: "Tushuntirishni qidiring: X is a… yoki because bilan sabab." },
        ],
        pattern: "new word → look left and right → noun/verb/adjective? → guess → check",
      },
      {
        t: "examples",
        items: [
          { en: "Bakhtiyor is a baker in Tashkent.", tr: { ru: "Бахтиёр — пекарь в Ташкенте.", uz: "Baxtiyor Toshkentda novvoy." }, hl: "a baker" },
          {
            en: "He gets up at three o'clock.", tr: { ru: "Он встаёт в три часа.", uz: "U soat uchda turadi." }, hl: "at three o'clock",
            note: { en: "A time — useful for detail questions.", ru: "Время — пригодится для вопросов на детали.", uz: "Vaqt — tafsilot savollari uchun kerak." },
          },
          { en: "He works in a small bakery in Chilonzor.", tr: { ru: "Он работает в маленькой пекарне в Чиланзаре.", uz: "U Chilonzordagi kichik novvoyxonada ishlaydi." }, hl: "in a small bakery" },
          { en: "They make the dough from flour, water and salt.", tr: { ru: "Они делают тесто из муки, воды и соли.", uz: "Ular xamirni un, suv va tuzdan qilishadi." }, hl: "dough" },
          {
            en: "A tandir is a big, very hot oven.", tr: { ru: "Тандыр — это большая, очень горячая печь.", uz: "Tandir — katta, juda issiq pech." }, hl: "A tandir is",
            note: { en: "\"X is a…\" explains a new word.", ru: "«X is a…» объясняет новое слово.", uz: "\"X is a…\" yangi so‘zni tushuntiradi." },
          },
          { en: "The first customers arrive at six.", tr: { ru: "Первые покупатели приходят в шесть.", uz: "Birinchi xaridorlar oltida keladi." }, hl: "customers" },
          {
            en: "People want fresh, hot bread for breakfast.", tr: { ru: "Люди хотят свежий горячий хлеб на завтрак.", uz: "Odamlar nonushtaga yangi, issiq non xohlaydi." }, hl: "fresh, hot bread",
            note: { en: "bread is uncountable: no a, no -s.", ru: "bread — неисчисляемое: без a и без -s.", uz: "bread — sanalmaydigan ot: a va -s siz." },
          },
          { en: "He sells about four hundred loaves every day.", tr: { ru: "Он продаёт около четырёхсот лепёшек каждый день.", uz: "U har kuni to‘rt yuzga yaqin non sotadi." }, hl: "loaves" },
          { en: "He is usually tired, so he sleeps for an hour.", tr: { ru: "Обычно он устаёт, поэтому спит час.", uz: "U odatda charchaydi, shuning uchun bir soat uxlaydi." }, hl: "so" },
          { en: "He goes to bed at nine because his day starts early.", tr: { ru: "Он ложится спать в девять, потому что его день начинается рано.", uz: "U soat to‘qqizda yotadi, chunki kuni erta boshlanadi." }, hl: "because" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "baker", ipa: "/ˈbeɪ.kə/", pos: "noun", def: { en: "a person who makes bread and cakes as a job", ru: "человек, который печёт хлеб и выпечку", uz: "kasbi non va pishiriq yopish bo‘lgan odam" }, tr: { ru: "пекарь", uz: "novvoy" }, ex: "The baker starts work very early.", exTr: { ru: "Пекарь начинает работу очень рано.", uz: "Novvoy ishni juda erta boshlaydi." } },
          { w: "bakery", ipa: "/ˈbeɪ.kər.i/", pos: "noun", def: { en: "a shop or place where bread is made and sold", ru: "место, где пекут и продают хлеб", uz: "non yopiladigan va sotiladigan joy" }, tr: { ru: "пекарня", uz: "novvoyxona" }, ex: "There is a bakery on our street.", exTr: { ru: "На нашей улице есть пекарня.", uz: "Ko‘chamizda novvoyxona bor." } },
          { w: "bake", ipa: "/beɪk/", pos: "verb", def: { en: "to cook bread or cakes in an oven", ru: "готовить хлеб или выпечку в печи", uz: "non yoki pishiriqni pechda pishirmoq" }, tr: { ru: "печь", uz: "yopmoq, pishirmoq" }, ex: "My grandmother bakes bread on Fridays.", exTr: { ru: "Бабушка печёт хлеб по пятницам.", uz: "Buvim juma kunlari non yopadi." } },
          { w: "oven", ipa: "/ˈʌv.ən/", pos: "noun", def: { en: "a hot box or place for cooking bread and food", ru: "горячая камера для выпечки и приготовления еды", uz: "non va ovqat pishiriladigan issiq joy" }, tr: { ru: "печь, духовка", uz: "pech, duxovka" }, ex: "The bread is in the oven.", exTr: { ru: "Хлеб в печи.", uz: "Non pechda." } },
          { w: "flour", ipa: "/ˈflaʊə/", pos: "noun", def: { en: "white powder from wheat; we make bread from it", ru: "белый порошок из пшеницы, из него делают хлеб", uz: "bug‘doydan olinadigan oq kukun, undan non qilinadi" }, tr: { ru: "мука", uz: "un" }, ex: "We need flour for the bread.", exTr: { ru: "Для хлеба нам нужна мука.", uz: "Non uchun bizga un kerak." } },
          { w: "dough", ipa: "/dəʊ/", pos: "noun", def: { en: "flour and water mixed together before baking", ru: "мука и вода, смешанные перед выпечкой", uz: "pishirishdan oldin aralashtirilgan un va suv" }, tr: { ru: "тесто", uz: "xamir" }, ex: "The dough is soft and white.", exTr: { ru: "Тесто мягкое и белое.", uz: "Xamir yumshoq va oq." } },
          { w: "customer", ipa: "/ˈkʌs.tə.mə/", pos: "noun", def: { en: "a person who buys things in a shop", ru: "человек, который покупает что-то в магазине", uz: "do‘kondan narsa sotib oladigan odam" }, tr: { ru: "покупатель, клиент", uz: "xaridor, mijoz" }, ex: "The shop has a lot of customers today.", exTr: { ru: "Сегодня в магазине много покупателей.", uz: "Bugun do‘konda xaridor ko‘p." } },
          { w: "fresh", ipa: "/freʃ/", pos: "adjective", def: { en: "new, made or picked a short time ago", ru: "только что приготовленный или собранный", uz: "yaqinda tayyorlangan yoki uzilgan" }, tr: { ru: "свежий", uz: "yangi, sarxil" }, ex: "I love fresh bread.", exTr: { ru: "Я люблю свежий хлеб.", uz: "Men yangi uzilgan nonni yaxshi ko‘raman." } },
          { w: "queue", ipa: "/kjuː/", pos: "noun", def: { en: "a line of people who are waiting", ru: "ряд людей, которые ждут", uz: "kutib turgan odamlar qatori" }, tr: { ru: "очередь", uz: "navbat" }, ex: "There is a long queue at the bank.", exTr: { ru: "В банке длинная очередь.", uz: "Bankda uzun navbat bor." } },
          { w: "neighbourhood", ipa: "/ˈneɪ.bə.hʊd/", pos: "noun", def: { en: "a part of a town where people live", ru: "часть города, где живут люди; район", uz: "shaharning odamlar yashaydigan qismi; mahalla" }, tr: { ru: "район", uz: "mahalla, tuman" }, ex: "Our neighbourhood is quiet and green.", exTr: { ru: "Наш район тихий и зелёный.", uz: "Mahallamiz tinch va yashil." } },
          { w: "sell", ipa: "/sel/", pos: "verb", def: { en: "to give something to a person for money", ru: "отдавать что-то за деньги", uz: "biror narsani pulga bermoq" }, tr: { ru: "продавать", uz: "sotmoq" }, ex: "They sell fruit at the market.", exTr: { ru: "Они продают фрукты на рынке.", uz: "Ular bozorda meva sotadi." } },
          { w: "loaf", ipa: "/ləʊf/", pos: "noun", def: { en: "one piece of bread baked in one shape; plural: loaves", ru: "одна целая буханка или лепёшка хлеба; мн. ч. loaves", uz: "bitta butun non; ko‘plikda: loaves" }, tr: { ru: "буханка, лепёшка", uz: "bitta non" }, ex: "Can I have two loaves, please?", exTr: { ru: "Можно мне две лепёшки?", uz: "Ikkita non bering, iltimos." } },
        ],
      },
      {
        t: "reading",
        title: "Bakhtiyor, a baker in Tashkent",
        text: "Bakhtiyor is thirty-five years old, and he is a baker. He works in a small bakery in Chilonzor, a big neighbourhood in Tashkent. His day starts very early. He gets up at three o'clock, drinks a cup of green tea and walks to work.\n\nAt the bakery, Bakhtiyor and his brother Jasur make the dough from flour, water and salt. Then they bake round bread in a tandir. A tandir is a big, very hot oven. The work is hard, but Bakhtiyor loves it.\n\nAt six o'clock the first customers arrive. There is often a long queue outside, because people want fresh, hot bread for breakfast. Bakhtiyor sells about four hundred loaves every day.\n\nHe finishes work at two in the afternoon. He is usually tired, so he sleeps for an hour. In the evening he plays with his two daughters or watches football with his neighbours. He goes to bed at nine because his day starts early again.",
        tr: {
          ru: "Бахтиёру тридцать пять лет, он пекарь. Он работает в маленькой пекарне в Чиланзаре — большом районе Ташкента. Его день начинается очень рано. Он встаёт в три часа, выпивает чашку зелёного чая и идёт на работу пешком.\n\nВ пекарне Бахтиёр и его брат Жасур делают тесто из муки, воды и соли. Потом они пекут круглые лепёшки в тандыре. Тандыр — это большая, очень горячая печь. Работа тяжёлая, но Бахтиёр её любит.\n\nВ шесть часов приходят первые покупатели. На улице часто стоит длинная очередь, потому что люди хотят свежий горячий хлеб на завтрак. Бахтиёр продаёт около четырёхсот лепёшек в день.\n\nОн заканчивает работу в два часа дня. Обычно он устаёт, поэтому спит час. Вечером он играет с двумя дочками или смотрит футбол с соседями. Он ложится спать в девять, потому что его день снова начинается рано.",
          uz: "Baxtiyor o‘ttiz besh yoshda, u novvoy. U Toshkentning katta tumani — Chilonzordagi kichik novvoyxonada ishlaydi. Uning kuni juda erta boshlanadi. U soat uchda turadi, bir piyola ko‘k choy ichadi va ishga piyoda boradi.\n\nNovvoyxonada Baxtiyor va ukasi Jasur un, suv va tuzdan xamir qilishadi. Keyin tandirda dumaloq non yopishadi. Tandir — katta, juda issiq pech. Ish og‘ir, lekin Baxtiyor uni yaxshi ko‘radi.\n\nSoat oltida birinchi xaridorlar keladi. Tashqarida ko‘pincha uzun navbat bo‘ladi, chunki odamlar nonushtaga yangi, issiq non xohlaydi. Baxtiyor har kuni to‘rt yuzga yaqin non sotadi.\n\nU ishni tushdan keyin soat ikkida tugatadi. Odatda charchaydi, shuning uchun bir soat uxlaydi. Kechqurun ikki qizi bilan o‘ynaydi yoki qo‘shnilari bilan futbol ko‘radi. U soat to‘qqizda yotadi, chunki kuni yana erta boshlanadi.",
        },
        note: {
          en: "Read the text once quickly for the main idea, then again slowly for the details. Try the questions before you open the translation.",
          ru: "Прочитайте текст один раз быстро, чтобы понять главное, потом ещё раз медленно — для деталей. Попробуйте ответить на вопросы, прежде чем открывать перевод.",
          uz: "Matnni avval asosiy fikr uchun tez o‘qing, keyin tafsilotlar uchun sekin o‘qing. Tarjimani ochishdan oldin savollarga javob berib ko‘ring.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "He gets up in three o'clock.", right: "He gets up at three o'clock.",
            why: { en: "Use at with clock times.", ru: "С точным временем используется at.", uz: "Aniq vaqt bilan at ishlatiladi." },
          },
          {
            wrong: "He works in bakery.", right: "He works in a bakery.",
            why: { en: "One bakery needs a: in a bakery.", ru: "Перед одной пекарней нужен артикль a: in a bakery.", uz: "Bitta novvoyxona — a artikli kerak: in a bakery." },
          },
          {
            wrong: "People want a fresh bread.", right: "People want fresh bread.",
            why: { en: "bread is uncountable: no a, no -s. To count it, say a loaf / two loaves.", ru: "bread — неисчисляемое: без a и -s. Для счёта говорите a loaf / two loaves.", uz: "bread — sanalmaydigan ot: a va -s yo‘q. Sanash uchun a loaf / two loaves deyiladi." },
          },
          {
            wrong: "Bakhtiyor sell bread every day.", right: "Bakhtiyor sells bread every day.",
            why: { en: "He / she / one name → verb + -s in the Present Simple.", ru: "He / she / одно имя → глагол + -s в Present Simple.", uz: "He / she / bitta ism → Present Simple da fe’l + -s." },
          },
          {
            wrong: "There are a long queue outside.", right: "There is a long queue outside.",
            why: { en: "One queue → There is.", ru: "Одна очередь → There is.", uz: "Bitta navbat → There is." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-person-read-e1", kind: "mc",
          instr: { en: "Read the text quickly. Choose the main idea.", ru: "Быстро прочитайте текст. Выберите главную мысль.", uz: "Matnni tez o‘qing. Asosiy fikrni tanlang." },
          prompt: "What is the text mainly about?",
          options: ["A baker's working day", "How to make bread at home", "Restaurants in Tashkent"], answer: 0,
          wrong: { 1: { en: "The text talks about bread, but it's about Bakhtiyor's day at work, not a recipe.", ru: "В тексте есть хлеб, но речь о рабочем дне Бахтиёра, а не о рецепте.", uz: "Matnda non bor, lekin u retsept emas, Baxtiyorning ish kuni haqida." } },
          hint: { en: "Look at the title and the first sentence of each paragraph.", ru: "Посмотрите на заголовок и первое предложение каждого абзаца.", uz: "Sarlavha va har bir xatboshining birinchi gapiga qarang." },
          why: { en: "Every paragraph follows Bakhtiyor's day: getting up, baking, selling, evening.", ru: "Каждый абзац описывает часть дня Бахтиёра: подъём, выпечка, продажа, вечер.", uz: "Har bir xatbosh Baxtiyor kunining bir qismi: turish, non yopish, sotish, kechqurun." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-person-read-e2", kind: "mc",
          instr: { en: "Choose the correct answer from the text.", ru: "Выберите правильный ответ по тексту.", uz: "Matn bo‘yicha to‘g‘ri javobni tanlang." },
          prompt: "Where does Bakhtiyor work?",
          options: ["In a small bakery in Chilonzor", "In a big restaurant", "At home"], answer: 0,
          hint: { en: "Paragraph 1, sentence 2.", ru: "Абзац 1, второе предложение.", uz: "1-xatbosh, ikkinchi gap." },
          why: { en: "He works in a small bakery in Chilonzor.", ru: "He works in a small bakery in Chilonzor — в маленькой пекарне в Чиланзаре.", uz: "He works in a small bakery in Chilonzor — Chilonzordagi kichik novvoyxonada." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-person-read-e3", kind: "mc",
          instr: { en: "True, False or Doesn't say?", ru: "Верно, неверно или не сказано?", uz: "To‘g‘ri, noto‘g‘ri yoki aytilmagan?" },
          prompt: "Bakhtiyor gets up at six o'clock.",
          options: ["True", "False", "Doesn't say"], answer: 1,
          wrong: { 0: { en: "Six o'clock is when the customers arrive. That's a trap!", ru: "В шесть часов приходят покупатели. Это ловушка!", uz: "Soat oltida xaridorlar keladi. Bu tuzoq!" } },
          hint: { en: "Find gets up in paragraph 1.", ru: "Найдите gets up в первом абзаце.", uz: "1-xatboshdan gets up ni toping." },
          why: { en: "He gets up at three o'clock. Six is the time when the first customers arrive.", ru: "Он встаёт в три часа. В шесть приходят первые покупатели.", uz: "U soat uchda turadi. Oltida birinchi xaridorlar keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-person-read-e4", kind: "mc",
          instr: { en: "True, False or Doesn't say?", ru: "Верно, неверно или не сказано?", uz: "To‘g‘ri, noto‘g‘ri yoki aytilmagan?" },
          prompt: "Bakhtiyor works with his brother.",
          options: ["True", "False", "Doesn't say"], answer: 0,
          hint: { en: "Look at paragraph 2.", ru: "Посмотрите на абзац 2.", uz: "2-xatboshga qarang." },
          why: { en: "Bakhtiyor and his brother Jasur make the dough — they work together.", ru: "Bakhtiyor and his brother Jasur make the dough — они работают вместе.", uz: "Bakhtiyor and his brother Jasur make the dough — ular birga ishlaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-person-read-e5", kind: "mc",
          instr: { en: "True, False or Doesn't say?", ru: "Верно, неверно или не сказано?", uz: "To‘g‘ri, noto‘g‘ri yoki aytilmagan?" },
          prompt: "Bakhtiyor's wife works in the bakery too.",
          options: ["True", "False", "Doesn't say"], answer: 2,
          wrong: { 1: { en: "The text doesn't say she doesn't work there. It says nothing about a wife.", ru: "В тексте не сказано, что она там не работает. О жене там вообще ничего нет.", uz: "Matnda u yerda ishlamasligi aytilmagan. Xotini haqida umuman gap yo‘q." } },
          hint: { en: "Is there a wife in the text?", ru: "Есть ли в тексте жена?", uz: "Matnda xotini bormi?" },
          why: { en: "The text talks about his brother, his daughters and his neighbours, but not about a wife. So: Doesn't say.", ru: "В тексте есть брат, дочери и соседи, но нет жены. Значит: Doesn't say.", uz: "Matnda ukasi, qizlari va qo‘shnilari bor, lekin xotini yo‘q. Demak: Doesn't say." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-person-read-e6", kind: "fill",
          instr: { en: "Complete with information from the text.", ru: "Дополните информацией из текста.", uz: "Matndagi ma’lumot bilan to‘ldiring." },
          prompt: "Bakhtiyor gets up at ___ o'clock.",
          answer: ["three", "3"],
          tr: { ru: "Бахтиёр встаёт в три часа.", uz: "Baxtiyor soat uchda turadi." },
          hint: { en: "Paragraph 1. Very early!", ru: "Абзац 1. Очень рано!", uz: "1-xatbosh. Juda erta!" },
          why: { en: "He gets up at three o'clock.", ru: "He gets up at three o'clock.", uz: "He gets up at three o'clock." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-person-read-e7", kind: "fill",
          instr: { en: "Complete with information from the text.", ru: "Дополните информацией из текста.", uz: "Matndagi ma’lumot bilan to‘ldiring." },
          prompt: "Bakhtiyor sells about ___ loaves every day.",
          answer: ["four hundred", "400"],
          tr: { ru: "Бахтиёр продаёт около четырёхсот лепёшек каждый день.", uz: "Baxtiyor har kuni to‘rt yuzga yaqin non sotadi." },
          hint: { en: "Paragraph 3. Look for a number.", ru: "Абзац 3. Ищите число.", uz: "3-xatbosh. Raqamni qidiring." },
          why: { en: "He sells about four hundred loaves every day.", ru: "He sells about four hundred loaves every day.", uz: "He sells about four hundred loaves every day." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-person-read-e8", kind: "mc",
          instr: { en: "Guess the meaning from the text.", ru: "Догадайтесь о значении по тексту.", uz: "Ma’nosini matndan taxmin qiling." },
          prompt: "\"There is often a long queue outside.\" A queue is…",
          options: ["a line of people who are waiting", "a big shop", "a kind of bread"], answer: 0,
          hint: { en: "The next words: because people want fresh bread. What do the people do outside?", ru: "Дальше: because people want fresh bread. Что делают люди на улице?", uz: "Keyingi so‘zlar: because people want fresh bread. Odamlar tashqarida nima qiladi?" },
          why: { en: "Many people want bread at the same time, so they wait in a line — a queue.", ru: "Много людей хотят хлеб одновременно и ждут друг за другом — это очередь (queue).", uz: "Ko‘p odam bir vaqtda non xohlaydi va ketma-ket kutadi — bu navbat (queue)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-person-read-e9", kind: "mc",
          instr: { en: "Guess the meaning from the text.", ru: "Догадайтесь о значении по тексту.", uz: "Ma’nosini matndan taxmin qiling." },
          prompt: "\"They make the dough from flour, water and salt.\" Dough is…",
          options: ["the mix before you bake bread", "a hot oven", "a customer"], answer: 0,
          hint: { en: "What do you get when you mix flour, water and salt?", ru: "Что получится, если смешать муку, воду и соль?", uz: "Un, suv va tuzni aralashtirsangiz nima bo‘ladi?" },
          why: { en: "Flour + water + salt, before baking = dough.", ru: "Мука + вода + соль до выпечки = тесто (dough).", uz: "Un + suv + tuz, pishirishdan oldin = xamir (dough)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-person-read-e10", kind: "mc",
          instr: { en: "Choose the correct answer from the text.", ru: "Выберите правильный ответ по тексту.", uz: "Matn bo‘yicha to‘g‘ri javobni tanlang." },
          prompt: "Why is there often a queue at the bakery?",
          options: ["Because people want fresh, hot bread for breakfast", "Because the bakery is very small", "Because the bread is cheap"], answer: 0,
          hint: { en: "Find because in paragraph 3.", ru: "Найдите because в третьем абзаце.", uz: "3-xatboshdan because ni toping." },
          why: { en: "…because people want fresh, hot bread for breakfast. The text doesn't talk about the price.", ru: "…because people want fresh, hot bread for breakfast. О цене в тексте ничего нет.", uz: "…because people want fresh, hot bread for breakfast. Narx haqida matnda gap yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-person-read-e11", kind: "match",
          instr: { en: "Match the time with what Bakhtiyor does.", ru: "Соедините время с тем, что делает Бахтиёр.", uz: "Vaqtni Baxtiyor qiladigan ish bilan moslang." },
          pairs: [
            { en: "at 3 a.m.", m: { en: "He gets up.", ru: "Он встаёт.", uz: "U turadi." } },
            { en: "at 6 a.m.", m: { en: "The first customers arrive.", ru: "Приходят первые покупатели.", uz: "Birinchi xaridorlar keladi." } },
            { en: "at 2 p.m.", m: { en: "He finishes work.", ru: "Он заканчивает работу.", uz: "U ishni tugatadi." } },
            { en: "at 9 p.m.", m: { en: "He goes to bed.", ru: "Он ложится спать.", uz: "U uxlashga yotadi." } },
          ],
          hint: { en: "a.m. = morning, p.m. = afternoon/evening.", ru: "a.m. = до полудня, p.m. = после полудня.", uz: "a.m. = tushgacha, p.m. = tushdan keyin." },
          why: { en: "3 a.m. gets up, 6 a.m. customers arrive, 2 p.m. finishes work, 9 p.m. goes to bed.", ru: "3:00 — встаёт, 6:00 — приходят покупатели, 14:00 — заканчивает работу, 21:00 — ложится спать.", uz: "3:00 — turadi, 6:00 — xaridorlar keladi, 14:00 — ishni tugatadi, 21:00 — yotadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-person-read-e12", kind: "multi",
          instr: { en: "Choose all the sentences that are true for the text.", ru: "Выберите все предложения, которые верны по тексту.", uz: "Matnga mos keladigan barcha gaplarni tanlang." },
          prompt: "Which sentences are true?",
          options: ["He drinks green tea in the morning.", "He goes to work by car.", "The tandir is very hot.", "He sleeps for an hour after work.", "He has got two sons."], answer: [0, 2, 3],
          hint: { en: "Check each sentence against the text.", ru: "Сверьте каждое предложение с текстом.", uz: "Har bir gapni matn bilan solishtiring." },
          why: { en: "He walks to work (not by car), and he has two daughters (not sons).", ru: "Он ходит на работу пешком (не на машине), и у него две дочери (не сыновья).", uz: "U ishga piyoda boradi (mashinada emas), va uning ikki qizi bor (o‘g‘il emas)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-person-read-e13", kind: "fill",
          instr: { en: "Write because or so, as in the text.", ru: "Впишите because или so, как в тексте.", uz: "Matndagidek because yoki so yozing." },
          prompt: "Bakhtiyor is usually tired after work, ___ he sleeps for an hour.",
          answer: ["so"],
          tr: { ru: "Бахтиёр обычно устаёт после работы, поэтому спит час.", uz: "Baxtiyor odatda ishdan keyin charchaydi, shuning uchun bir soat uxlaydi." },
          hint: { en: "Tired = reason. Sleeping = result.", ru: "Усталость — причина. Сон — результат.", uz: "Charchoq — sabab. Uxlash — natija." },
          why: { en: "Reason, so result: He is tired, so he sleeps.", ru: "Причина, so результат: He is tired, so he sleeps.", uz: "Sabab, so natija: He is tired, so he sleeps." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-person-read-e14", kind: "order", instr: ORDER,
          words: ["His", "day", "starts", "very", "early"], extra: ["start"],
          tr: { ru: "Его день начинается очень рано.", uz: "Uning kuni juda erta boshlanadi." },
          hint: { en: "his day = it → verb + -s. One word is extra.", ru: "his day = it → глагол с -s. Одно слово лишнее.", uz: "his day = it → fe’l -s bilan. Bitta so‘z ortiqcha." },
          why: { en: "His day starts very early. — day is it, so starts with -s.", ru: "His day starts very early. — day = it, поэтому starts с -s.", uz: "His day starts very early. — day = it, shuning uchun starts -s bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-person-read-e15", kind: "fix", instr: FIX,
          sentence: "Every morning he walk to the bakery.", at: 3, answer: ["walks"],
          hint: { en: "he + Present Simple.", ru: "he + Present Simple.", uz: "he + Present Simple." },
          why: { en: "With he, add -s: he walks.", ru: "С he добавляется -s: he walks.", uz: "he bilan -s qo‘shiladi: he walks." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-person-read-e16", kind: "dict", instr: DICT,
          say: "There is often a long queue outside.",
          answer: ["There is often a long queue outside.", "There's often a long queue outside."],
          hint: { en: "Seven words. queue is a strange spelling: q-u-e-u-e.", ru: "Семь слов. У слова queue необычное написание: q-u-e-u-e.", uz: "Yetti so‘z. queue so‘zining yozilishi g‘alati: q-u-e-u-e." },
          why: { en: "There is often a long queue outside. — often goes after is.", ru: "There is often a long queue outside. — often стоит после is.", uz: "There is often a long queue outside. — often is dan keyin keladi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat these sentences about Bakhtiyor. Then close the text and tell his day in your own words.",
          ru: "Послушайте и повторите предложения о Бахтиёре. Затем закройте текст и расскажите о его дне своими словами.",
          uz: "Baxtiyor haqidagi gaplarni tinglang va takrorlang. Keyin matnni yopib, uning kunini o‘z so‘zlaringiz bilan aytib bering.",
        },
        lines: [
          { voice: "m", text: "Bakhtiyor is a baker in Tashkent.", tr: { ru: "Бахтиёр — пекарь в Ташкенте.", uz: "Baxtiyor Toshkentda novvoy." } },
          { voice: "f", text: "He gets up at three o'clock and walks to work.", tr: { ru: "Он встаёт в три часа и идёт на работу пешком.", uz: "U soat uchda turadi va ishga piyoda boradi." } },
          { voice: "m2", text: "He bakes round bread in a tandir.", tr: { ru: "Он печёт круглые лепёшки в тандыре.", uz: "U tandirda dumaloq non yopadi." } },
          { voice: "f2", text: "The work is hard, but he loves it.", tr: { ru: "Работа тяжёлая, но он её любит.", uz: "Ish og‘ir, lekin u uni yaxshi ko‘radi." } },
          { voice: "m", text: "He goes to bed at nine because his day starts early.", tr: { ru: "Он ложится в девять, потому что его день начинается рано.", uz: "U to‘qqizda yotadi, chunki kuni erta boshlanadi." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about the working day of a person in your town: a taxi driver, a nurse, a shop assistant… When do they get up? Where do they work? What do they do? When do they finish?",
          ru: "Напишите о рабочем дне человека из вашего города: таксиста, медсестры, продавца… Когда он встаёт? Где работает? Что делает? Когда заканчивает?",
          uz: "Shahringizdagi bir odamning ish kuni haqida yozing: taksi haydovchisi, hamshira, sotuvchi… U qachon turadi? Qayerda ishlaydi? Nima qiladi? Qachon tugatadi?",
        },
        tips: [
          { en: "Use the text as a model: time + action.", ru: "Используйте текст как образец: время + действие.", uz: "Matndan namuna sifatida foydalaning: vaqt + harakat." },
          { en: "he/she + verb-s: she starts, he drives.", ru: "he/she + глагол с -s: she starts, he drives.", uz: "he/she + fe’l-s: she starts, he drives." },
        ],
        model: "Malika is a nurse in Samarkand. She gets up at six o'clock and goes to the hospital by bus. She starts work at seven. She helps the doctors and talks to the patients. The work is tiring, but she likes it. She finishes at four and cooks dinner for her family.",
        modelTr: {
          ru: "Малика — медсестра в Самарканде. Она встаёт в шесть часов и едет в больницу на автобусе. Она начинает работу в семь. Она помогает врачам и разговаривает с пациентами. Работа утомительная, но ей нравится. Она заканчивает в четыре и готовит ужин для семьи.",
          uz: "Malika Samarqandda hamshira. U soat oltida turadi va kasalxonaga avtobusda boradi. Ishni yettida boshlaydi. U shifokorlarga yordam beradi va bemorlar bilan gaplashadi. Ish charchatadi, lekin unga yoqadi. U to‘rtda tugatadi va oilasi uchun kechki ovqat tayyorlaydi.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-person-read-q1", kind: "mc",
        instr: { en: "Choose the correct answer from the text.", ru: "Выберите правильный ответ по тексту.", uz: "Matn bo‘yicha to‘g‘ri javobni tanlang." },
        prompt: "When does Bakhtiyor finish work?",
        options: ["At two in the afternoon", "At six in the morning", "At nine in the evening"], answer: 0,
        hint: { en: "Paragraph 4, first sentence.", ru: "Абзац 4, первое предложение.", uz: "4-xatbosh, birinchi gap." },
        why: { en: "He finishes work at two in the afternoon.", ru: "He finishes work at two in the afternoon — в два часа дня.", uz: "He finishes work at two in the afternoon — tushdan keyin soat ikkida." },
      },
      {
        id: "a1-person-read-q2", kind: "mc",
        instr: { en: "True, False or Doesn't say?", ru: "Верно, неверно или не сказано?", uz: "To‘g‘ri, noto‘g‘ri yoki aytilmagan?" },
        prompt: "In the evening Bakhtiyor sometimes watches football with his neighbours.",
        options: ["True", "False", "Doesn't say"], answer: 0,
        hint: { en: "Look at paragraph 4.", ru: "Посмотрите на абзац 4.", uz: "4-xatboshga qarang." },
        why: { en: "He plays with his daughters or watches football with his neighbours.", ru: "Он играет с дочками или смотрит футбол с соседями.", uz: "U qizlari bilan o‘ynaydi yoki qo‘shnilari bilan futbol ko‘radi." },
      },
      {
        id: "a1-person-read-q3", kind: "fill",
        instr: { en: "Complete with one word from the text.", ru: "Дополните одним словом из текста.", uz: "Matndagi bitta so‘z bilan to‘ldiring." },
        prompt: "People want ___, hot bread for breakfast.",
        answer: ["fresh"],
        tr: { ru: "Люди хотят свежий горячий хлеб на завтрак.", uz: "Odamlar nonushtaga yangi, issiq non xohlaydi." },
        hint: { en: "New, just made.", ru: "Только что испечённый.", uz: "Hozirgina yopilgan." },
        why: { en: "fresh = just made: fresh, hot bread.", ru: "fresh = свежий, только что испечённый.", uz: "fresh = yangi, hozirgina yopilgan." },
      },
      {
        id: "a1-person-read-q4", kind: "mc", instr: CHOOSE,
        prompt: "A bakery is…",
        options: ["a place where bread is made and sold", "a person who makes bread", "a hot oven"], answer: 0,
        hint: { en: "baker = person, bakery = place.", ru: "baker — человек, bakery — место.", uz: "baker — odam, bakery — joy." },
        why: { en: "A baker is a person; a bakery is the place where bread is made and sold.", ru: "Baker — пекарь (человек), bakery — пекарня (место).", uz: "Baker — novvoy (odam), bakery — novvoyxona (joy)." },
      },
      {
        id: "a1-person-read-q5", kind: "fill",
        instr: { en: "Complete with one word from the text.", ru: "Дополните одним словом из текста.", uz: "Matndagi bitta so‘z bilan to‘ldiring." },
        prompt: "Bakhtiyor and Jasur bake round bread in a ___.",
        answer: ["tandir", "tandoor"],
        tr: { ru: "Бахтиёр и Жасур пекут круглые лепёшки в тандыре.", uz: "Baxtiyor va Jasur tandirda dumaloq non yopishadi." },
        hint: { en: "A big, very hot oven.", ru: "Большая, очень горячая печь.", uz: "Katta, juda issiq pech." },
        why: { en: "They bake round bread in a tandir — a big, very hot oven.", ru: "Они пекут лепёшки в тандыре — большой горячей печи.", uz: "Ular tandirda — katta, issiq pechda non yopishadi." },
      },
    ],
  },
  {
    id: "a1-routine-write", level: "a1", unit: "a1-u11", title: "Writing: someone I know",
    mins: 25, skills: ["writing", "vocabulary", "grammar"],
    goal: {
      en: "You will be able to write a short paragraph (60+ words) about a family member or friend: who they are, what they look like, their job and routine, and their personality, joined with and, but and because.",
      ru: "Вы сможете написать короткий текст (60+ слов) о члене семьи или друге: кто это, как он выглядит, кем работает, его распорядок дня и характер — с союзами and, but и because.",
      uz: "Siz oila a’zosi yoki do‘stingiz haqida qisqa matn (60+ so‘z) yoza olasiz: u kim, qanday ko‘rinishda, kasbi va kun tartibi, fe’l-atvori — and, but va because bilan bog‘langan holda.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "The paragraph plan", ru: "План текста", uz: "Matn rejasi" },
        body: {
          en: "A good description has four parts, in this order. 1) Who: name, who they are to you, age, where they live. 2) Appearance: tall/short, hair, eyes, glasses or a beard. 3) Job and routine: what they do, where they work, a few things they do every day (Present Simple!). 4) Personality and your opinion: kind, funny, strict… and why you like them (because…). Write 2–3 sentences for each part. Use he or she — not the name in every sentence.",
          ru: "Хорошее описание состоит из четырёх частей в таком порядке. 1) Кто: имя, кем приходится вам, возраст, где живёт. 2) Внешность: высокий/невысокий, волосы, глаза, очки или борода. 3) Работа и распорядок: кем работает, где, что делает каждый день (Present Simple!). 4) Характер и ваше мнение: добрый, весёлый, строгий… и почему он вам нравится (because…). Напишите по 2–3 предложения на каждую часть. Используйте he или she, а не имя в каждом предложении.",
          uz: "Yaxshi tavsif to‘rt qismdan iborat, shu tartibda. 1) Kim: ismi, sizga kimligi, yoshi, qayerda yashashi. 2) Tashqi ko‘rinish: baland/past bo‘yli, sochi, ko‘zi, ko‘zoynak yoki soqol. 3) Ishi va kun tartibi: kasbi, qayerda ishlashi, har kuni nima qilishi (Present Simple!). 4) Fe’l-atvori va sizning fikringiz: mehribon, hazilkash, qattiqqo‘l… va nega sizga yoqishi (because…). Har bir qismga 2–3 ta gap yozing. Har gapda ismni emas, he yoki she ni ishlating.",
        },
        rules: [
          { en: "1 Who → 2 Appearance → 3 Job & routine → 4 Personality + opinion", ru: "1 Кто → 2 Внешность → 3 Работа и распорядок → 4 Характер + мнение", uz: "1 Kim → 2 Tashqi ko‘rinish → 3 Ish va kun tartibi → 4 Fe’l-atvor + fikr" },
          { en: "Man = he / his, woman = she / her. Uzbek u is both — choose carefully!", ru: "Мужчина = he / his, женщина = she / her.", uz: "Erkak = he / his, ayol = she / her. O‘zbekcha \"u\" ikkalasi uchun — ehtiyot bo‘ling!" },
          { en: "he/she + verb-s: she works, he drives, she watches.", ru: "he/she + глагол с -s: she works, he drives, she watches.", uz: "he/she + fe’l-s: she works, he drives, she watches." },
          { en: "Finish with your opinion: I like him because… / I love her because…", ru: "Закончите своим мнением: I like him because… / I love her because…", uz: "Fikringiz bilan tugating: I like him because… / I love her because…" },
        ],
        pattern: "Who → Appearance → Job & routine → Personality + because",
      },
      {
        t: "explain",
        head: { en: "Useful language for describing people", ru: "Полезные фразы для описания людей", uz: "Odamlarni tasvirlash uchun foydali iboralar" },
        body: {
          en: "For appearance use be + adjective (She is tall and slim) and have got + adjective + noun (He has got short dark hair. She has got big brown eyes). hair is uncountable: long hair, NOT \"a long hair\" or \"hairs\". Glasses are always plural: He wears glasses. For personality, use be + (very / quite) + adjective: She is very patient. He is quite strict. Join ideas: and (more), but (a difference), because (a reason).",
          ru: "Для внешности используйте be + прилагательное (She is tall and slim) и have got + прилагательное + существительное (He has got short dark hair. She has got big brown eyes). hair — неисчисляемое: long hair, а НЕ «a long hair» или «hairs» (в отличие от русского «волосы»). Glasses (очки) всегда во множественном числе: He wears glasses. Для характера: be + (very / quite) + прилагательное: She is very patient. He is quite strict. Соединяйте мысли: and (ещё), but (противопоставление), because (причина).",
          uz: "Tashqi ko‘rinish uchun be + sifat (She is tall and slim) va have got + sifat + ot (He has got short dark hair. She has got big brown eyes) ishlating. hair sanalmaydi: long hair, \"a long hair\" yoki \"hairs\" EMAS. Glasses (ko‘zoynak) doim ko‘plikda: He wears glasses. Fe’l-atvor uchun: be + (very / quite) + sifat: She is very patient. He is quite strict. Fikrlarni bog‘lang: and (qo‘shimcha), but (farq), because (sabab).",
        },
        rules: [
          { en: "be + adjective: He is tall. She is slim.", ru: "be + прилагательное: He is tall. She is slim.", uz: "be + sifat: He is tall. She is slim." },
          { en: "has got + length + colour + hair: She has got long black hair. (no a, no -s)", ru: "has got + длина + цвет + hair: She has got long black hair. (без a и без -s)", uz: "has got + uzunlik + rang + hair: She has got long black hair. (a va -s yo‘q)" },
          { en: "wears glasses / has got a beard", ru: "wears glasses (носит очки) / has got a beard (у него борода)", uz: "wears glasses (ko‘zoynak taqadi) / has got a beard (soqoli bor)" },
          { en: "Personality: kind, funny, clever, patient, strict, hard-working", ru: "Характер: kind, funny, clever, patient, strict, hard-working", uz: "Fe’l-atvor: kind, funny, clever, patient, strict, hard-working" },
        ],
        pattern: "be + adjective · has got + adjective + noun · because + reason",
      },
      {
        t: "examples",
        items: [
          { en: "This is my aunt Lola. She is forty years old.", tr: { ru: "Это моя тётя Лола. Ей сорок лет.", uz: "Bu xolam Lola. U qirq yoshda." }, hl: "This is my aunt Lola" },
          { en: "She is tall and slim.", tr: { ru: "Она высокая и стройная.", uz: "U baland bo‘yli va qotma." }, hl: "tall and slim" },
          {
            en: "She has got long curly hair.", tr: { ru: "У неё длинные кудрявые волосы.", uz: "Uning sochi uzun va jingalak." }, hl: "long curly hair",
            note: { en: "hair: no a, no -s.", ru: "hair: без a и без -s.", uz: "hair: a va -s yo‘q." },
          },
          { en: "My grandfather has got a white beard and wears glasses.", tr: { ru: "У моего дедушки белая борода, и он носит очки.", uz: "Bobomning oq soqoli bor va u ko‘zoynak taqadi." }, hl: "wears glasses" },
          { en: "He is a taxi driver in Samarkand.", tr: { ru: "Он таксист в Самарканде.", uz: "U Samarqandda taksi haydovchisi." }, hl: "a taxi driver" },
          { en: "She starts work at eight and finishes at five.", tr: { ru: "Она начинает работу в восемь и заканчивает в пять.", uz: "U ishni sakkizda boshlaydi va beshda tugatadi." }, hl: "starts" },
          {
            en: "My grandmother is a nurse. She works in a hospital.", tr: { ru: "Моя бабушка — медсестра. Она работает в больнице.", uz: "Buvim hamshira. U kasalxonada ishlaydi." }, hl: "She works",
            note: { en: "A woman → she, not he.", ru: "Женщина → she, не he.", uz: "Ayol → she, he emas." },
          },
          { en: "He is very kind and really funny.", tr: { ru: "Он очень добрый и очень весёлый.", uz: "U juda mehribon va juda hazilkash." }, hl: "kind" },
          { en: "She is strict, but she is very patient.", tr: { ru: "Она строгая, но очень терпеливая.", uz: "U qattiqqo‘l, lekin juda sabrli." }, hl: ", but" },
          { en: "I like him because he always helps me.", tr: { ru: "Он мне нравится, потому что всегда мне помогает.", uz: "U menga yoqadi, chunki doim menga yordam beradi." }, hl: "because he always helps me" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "slim", ipa: "/slɪm/", pos: "adjective", def: { en: "thin in a nice way", ru: "худой в красивом смысле", uz: "chiroyli ma’noda ozg‘in" }, tr: { ru: "стройный", uz: "qotma, xushqomat" }, ex: "My sister is tall and slim.", exTr: { ru: "Моя сестра высокая и стройная.", uz: "Opam baland bo‘yli va qotma." } },
          { w: "curly", ipa: "/ˈkɜː.li/", pos: "adjective", def: { en: "(hair) with many round shapes, not straight", ru: "(о волосах) вьющиеся, не прямые", uz: "(soch) halqa-halqa, to‘g‘ri emas" }, tr: { ru: "кудрявый", uz: "jingalak" }, ex: "The baby has got curly hair.", exTr: { ru: "У малыша кудрявые волосы.", uz: "Chaqaloqning sochi jingalak." } },
          { w: "straight", ipa: "/streɪt/", pos: "adjective", def: { en: "(hair) not curly", ru: "(о волосах) прямые, не кудрявые", uz: "(soch) to‘g‘ri, jingalak emas" }, tr: { ru: "прямой", uz: "to‘g‘ri, silliq" }, ex: "Anna has got long straight hair.", exTr: { ru: "У Анны длинные прямые волосы.", uz: "Annaning sochi uzun va to‘g‘ri." } },
          { w: "dark", ipa: "/dɑːk/", pos: "adjective", def: { en: "(hair, eyes) black or dark brown", ru: "(о волосах, глазах) чёрные или тёмно-каштановые", uz: "(soch, ko‘z) qora yoki to‘q jigarrang" }, tr: { ru: "тёмный", uz: "qora, to‘q" }, ex: "He has got dark eyes.", exTr: { ru: "У него тёмные глаза.", uz: "Uning ko‘zlari qora." } },
          { w: "beard", ipa: "/bɪəd/", pos: "noun", def: { en: "hair on a man's chin and face", ru: "волосы на подбородке и лице мужчины", uz: "erkakning iyagi va yuzidagi tuk" }, tr: { ru: "борода", uz: "soqol" }, ex: "My grandfather has got a long white beard.", exTr: { ru: "У моего дедушки длинная белая борода.", uz: "Bobomning uzun oq soqoli bor." } },
          { w: "glasses", ipa: "/ˈɡlɑː.sɪz/", pos: "noun", def: { en: "two pieces of glass you wear to see better (always plural)", ru: "два стекла, которые носят, чтобы лучше видеть (всегда мн. ч.)", uz: "yaxshiroq ko‘rish uchun taqiladigan ikki shisha (doim ko‘plikda)" }, tr: { ru: "очки", uz: "ko‘zoynak" }, ex: "My teacher wears glasses.", exTr: { ru: "Мой учитель носит очки.", uz: "O‘qituvchim ko‘zoynak taqadi." } },
          { w: "kind", ipa: "/kaɪnd/", pos: "adjective", def: { en: "nice and helpful to other people", ru: "добрый и готовый помочь", uz: "boshqalarga yaxshi munosabatda va yordamga tayyor" }, tr: { ru: "добрый", uz: "mehribon" }, ex: "Our neighbour is very kind.", exTr: { ru: "Наш сосед очень добрый.", uz: "Qo‘shnimiz juda mehribon." } },
          { w: "funny", ipa: "/ˈfʌn.i/", pos: "adjective", def: { en: "makes people laugh", ru: "заставляет людей смеяться", uz: "odamlarni kuldiradi" }, tr: { ru: "весёлый, смешной", uz: "hazilkash, kulgili" }, ex: "My uncle is really funny.", exTr: { ru: "Мой дядя очень весёлый.", uz: "Amakim juda hazilkash." } },
          { w: "clever", ipa: "/ˈklev.ə/", pos: "adjective", def: { en: "learns and understands things quickly", ru: "быстро учится и понимает", uz: "tez o‘rganadi va tushunadi" }, tr: { ru: "умный", uz: "aqlli" }, ex: "Dilnoza is a clever student.", exTr: { ru: "Дилноза — умная студентка.", uz: "Dilnoza aqlli talaba." } },
          { w: "strict", ipa: "/strɪkt/", pos: "adjective", def: { en: "wants people to follow the rules", ru: "требует соблюдать правила", uz: "qoidalarga amal qilishni talab qiladi" }, tr: { ru: "строгий", uz: "qattiqqo‘l" }, ex: "Our maths teacher is quite strict.", exTr: { ru: "Наш учитель математики довольно строгий.", uz: "Matematika o‘qituvchimiz ancha qattiqqo‘l." } },
          { w: "hard-working", ipa: "/ˌhɑːdˈwɜː.kɪŋ/", pos: "adjective", def: { en: "works a lot and does it well", ru: "много и хорошо работает", uz: "ko‘p va yaxshi ishlaydi" }, tr: { ru: "трудолюбивый", uz: "mehnatkash" }, ex: "My father is very hard-working.", exTr: { ru: "Мой папа очень трудолюбивый.", uz: "Dadam juda mehnatkash." } },
          { w: "patient", ipa: "/ˈpeɪ.ʃənt/", pos: "adjective", def: { en: "can wait and stay calm; doesn't get angry quickly", ru: "умеет ждать и не сердится быстро", uz: "kuta oladi va tez jahli chiqmaydi" }, tr: { ru: "терпеливый", uz: "sabrli" }, ex: "A good teacher is patient.", exTr: { ru: "Хороший учитель терпеливый.", uz: "Yaxshi o‘qituvchi sabrli bo‘ladi." } },
          { w: "smile", ipa: "/smaɪl/", pos: "noun", def: { en: "a happy look on your face, with your mouth turned up", ru: "радостное выражение лица, улыбка", uz: "yuzdagi xursand ifoda, tabassum" }, tr: { ru: "улыбка", uz: "tabassum" }, ex: "She has got a beautiful smile.", exTr: { ru: "У неё красивая улыбка.", uz: "Uning tabassumi chiroyli." } },
        ],
      },
      {
        t: "reading",
        title: "Model text: My uncle Rustam",
        text: "My uncle Rustam is forty-two years old. He is my mother's brother, and he lives in Samarkand. He is tall and quite slim. He has got short dark hair and a small beard, and he wears glasses.\n\nRustam is a taxi driver. He starts work at seven in the morning and finishes at six in the evening. He drives tourists to the Registan and the old city. He speaks Uzbek, Russian and a little English because he talks to people from many countries.\n\nMy uncle is very kind and really funny. He is sometimes tired after work, but he always has time for his children. I like him because he tells really interesting stories about his passengers.",
        tr: {
          ru: "Моему дяде Рустаму сорок два года. Он брат моей мамы и живёт в Самарканде. Он высокий и довольно стройный. У него короткие тёмные волосы и маленькая борода, и он носит очки.\n\nРустам — таксист. Он начинает работу в семь утра и заканчивает в шесть вечера. Он возит туристов к Регистану и в старый город. Он говорит по-узбекски, по-русски и немного по-английски, потому что общается с людьми из многих стран.\n\nМой дядя очень добрый и очень весёлый. Иногда он устаёт после работы, но у него всегда есть время для детей. Он мне нравится, потому что рассказывает очень интересные истории о своих пассажирах.",
          uz: "Tog‘am Rustam qirq ikki yoshda. U onamning akasi va Samarqandda yashaydi. U baland bo‘yli va ancha qotma. Uning sochi qisqa va qora, kichkina soqoli bor va ko‘zoynak taqadi.\n\nRustam taksi haydovchisi. U ishni ertalab yettida boshlaydi va kechqurun oltida tugatadi. U sayyohlarni Registon va eski shaharga olib boradi. U o‘zbekcha, ruscha va biroz inglizcha gapiradi, chunki ko‘p mamlakatlardan kelgan odamlar bilan gaplashadi.\n\nTog‘am juda mehribon va juda hazilkash. Ba’zan ishdan keyin charchaydi, lekin farzandlari uchun doim vaqt topadi. U menga yoqadi, chunki yo‘lovchilari haqida juda qiziqarli hikoyalar aytib beradi.",
        },
        note: {
          en: "Find the four parts of the plan: paragraph 1 = who + appearance, paragraph 2 = job and routine, paragraph 3 = personality + because.",
          ru: "Найдите четыре части плана: абзац 1 — кто + внешность, абзац 2 — работа и распорядок, абзац 3 — характер + because.",
          uz: "Rejaning to‘rt qismini toping: 1-xatbosh — kim + tashqi ko‘rinish, 2-xatbosh — ish va kun tartibi, 3-xatbosh — fe’l-atvor + because.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "She has got a long black hair.", right: "She has got long black hair.",
            why: { en: "hair (on your head) is uncountable: no a.", ru: "hair (волосы на голове) — неисчисляемое: без a.", uz: "hair (boshdagi soch) sanalmaydi: a qo‘yilmaydi." },
          },
          {
            wrong: "Her hairs are brown.", right: "Her hair is brown.",
            why: { en: "hair is singular in English: Her hair is…, not \"hairs are\".", ru: "hair в английском — единственное число: Her hair is…, а не «hairs are» (в отличие от «волосы»).", uz: "Ingliz tilida hair birlikda: Her hair is…, \"hairs are\" emas." },
          },
          {
            wrong: "My grandmother is a nurse. He works in a hospital.", right: "My grandmother is a nurse. She works in a hospital.",
            why: { en: "Uzbek u means both he and she. In English choose: woman = she, man = he.", ru: "Женщина — she, мужчина — he. Не путайте!", uz: "O‘zbekcha \"u\" ham he, ham she. Inglizchada tanlang: ayol = she, erkak = he." },
          },
          {
            wrong: "My brother work in a bank.", right: "My brother works in a bank.",
            why: { en: "My brother = he → works with -s.", ru: "My brother = he → works с -s.", uz: "My brother = he → works -s bilan." },
          },
          {
            wrong: "I like her. Because she is kind.", right: "I like her because she is kind.",
            why: { en: "In writing, join Because… to the sentence before it.", ru: "На письме присоединяйте Because… к предыдущему предложению.", uz: "Yozuvda Because… ni oldingi gapga qo‘shib yozing." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-routine-write-e1", kind: "match",
          instr: { en: "Match each sentence with its part of the plan.", ru: "Соедините каждое предложение с частью плана.", uz: "Har bir gapni rejaning qismi bilan moslang." },
          pairs: [
            { en: "This is my friend Timur. He is twenty.", m: { en: "1 Who", ru: "1 Кто", uz: "1 Kim" } },
            { en: "He has got short brown hair.", m: { en: "2 Appearance", ru: "2 Внешность", uz: "2 Tashqi ko‘rinish" } },
            { en: "He works as a programmer.", m: { en: "3 Job", ru: "3 Работа", uz: "3 Ish" } },
            { en: "He gets up at seven every day.", m: { en: "3 Routine", ru: "3 Распорядок дня", uz: "3 Kun tartibi" } },
            { en: "He is clever and funny.", m: { en: "4 Personality", ru: "4 Характер", uz: "4 Fe’l-atvor" } },
          ],
          hint: { en: "Look at the plan in the first explanation.", ru: "Посмотрите на план в первом объяснении.", uz: "Birinchi tushuntirishdagi rejaga qarang." },
          why: { en: "Name and age = who; hair = appearance; programmer = job; gets up = routine; clever and funny = personality.", ru: "Имя и возраст — кто; волосы — внешность; программист — работа; встаёт — распорядок; умный и весёлый — характер.", uz: "Ism va yosh — kim; soch — tashqi ko‘rinish; dasturchi — ish; turadi — kun tartibi; aqlli va hazilkash — fe’l-atvor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-routine-write-e2", kind: "mc", instr: CHOOSE,
          prompt: "What is the best first sentence for a description?",
          options: ["My aunt Lola is thirty and she lives in Bukhara.", "She is very funny.", "Because she is kind."], answer: 0,
          wrong: {
            1: { en: "Who is she? The reader doesn't know yet. Start with the name.", ru: "Кто она? Читатель ещё не знает. Начните с имени.", uz: "U kim? O‘quvchi hali bilmaydi. Ismdan boshlang." },
            2: { en: "Because… can't start a paragraph — it's not a full sentence.", ru: "Because… не может начинать текст — это не полное предложение.", uz: "Because… matnni boshlay olmaydi — bu to‘liq gap emas." },
          },
          hint: { en: "Part 1 of the plan: who.", ru: "Часть 1 плана: кто.", uz: "Rejaning 1-qismi: kim." },
          why: { en: "Start with who the person is: name, age, place.", ru: "Начните с того, кто этот человек: имя, возраст, место.", uz: "Odam kimligidan boshlang: ismi, yoshi, joyi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-routine-write-e3", kind: "mc", instr: CHOOSE,
          prompt: "My sister has got ___ hair.",
          options: ["a long", "long", "longs"], answer: 1,
          wrong: { 0: { en: "hair is uncountable — no a.", ru: "hair — неисчисляемое, a не нужен.", uz: "hair sanalmaydi — a kerak emas." } },
          hint: { en: "hair: no a, no -s.", ru: "hair: без a и без -s.", uz: "hair: a va -s yo‘q." },
          why: { en: "She has got long hair. hair is uncountable and adjectives have no -s.", ru: "She has got long hair. hair — неисчисляемое, а у прилагательных нет -s.", uz: "She has got long hair. hair sanalmaydi, sifatlar esa -s olmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-routine-write-e4", kind: "mc", instr: CHOOSE,
          prompt: "My grandmother is a doctor. ___ works in a hospital in Bukhara.",
          options: ["He", "She", "It"], answer: 1,
          wrong: { 0: { en: "A grandmother is a woman — she.", ru: "Бабушка — женщина: she.", uz: "Buvi — ayol: she." } },
          hint: { en: "Is a grandmother a man or a woman?", ru: "Бабушка — мужчина или женщина?", uz: "Buvi — erkakmi yoki ayol?" },
          why: { en: "grandmother = woman = she. (Uzbek u is both he and she — be careful!)", ru: "grandmother = женщина = she.", uz: "grandmother = ayol = she. (O‘zbekcha \"u\" ikkalasi ham — ehtiyot bo‘ling!)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-routine-write-e5", kind: "fill", instr: FILL_VERB,
          prompt: "My friend Aziz ___ (work) in a bank in Tashkent.",
          answer: ["works"],
          tr: { ru: "Мой друг Азиз работает в банке в Ташкенте.", uz: "Do‘stim Aziz Toshkentdagi bankda ishlaydi." },
          hint: { en: "Aziz = he.", ru: "Aziz = he.", uz: "Aziz = he." },
          why: { en: "he → verb + -s: Aziz works.", ru: "he → глагол + -s: Aziz works.", uz: "he → fe’l + -s: Aziz works." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-routine-write-e6", kind: "fill",
          instr: { en: "Write and, but or because.", ru: "Впишите and, but или because.", uz: "and, but yoki because yozing." },
          prompt: "My teacher is strict, ___ she is very kind.",
          answer: ["but"],
          tr: { ru: "Моя учительница строгая, но очень добрая.", uz: "O‘qituvchim qattiqqo‘l, lekin juda mehribon." },
          hint: { en: "strict and kind — a difference.", ru: "строгая и добрая — противопоставление.", uz: "qattiqqo‘l va mehribon — farq." },
          why: { en: "Two different sides of a person: but.", ru: "Две разные стороны человека: but.", uz: "Odamning ikki xil tomoni: but." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-routine-write-e7", kind: "fill",
          instr: { en: "Write and, but or because.", ru: "Впишите and, but или because.", uz: "and, but yoki because yozing." },
          prompt: "I love my grandfather ___ he tells me funny stories.",
          answer: ["because"],
          tr: { ru: "Я люблю дедушку, потому что он рассказывает мне смешные истории.", uz: "Bobomni yaxshi ko‘raman, chunki u menga kulgili hikoyalar aytib beradi." },
          hint: { en: "Why do I love him?", ru: "Почему я его люблю?", uz: "Nega uni yaxshi ko‘raman?" },
          why: { en: "The second part is the reason: because.", ru: "Вторая часть — причина: because.", uz: "Ikkinchi qism — sabab: because." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-routine-write-e8", kind: "order", instr: ORDER,
          words: ["My", "uncle", "wears", "big", "black", "glasses"],
          tr: { ru: "Мой дядя носит большие чёрные очки.", uz: "Amakim katta qora ko‘zoynak taqadi." },
          hint: { en: "size → colour → noun", ru: "размер → цвет → существительное", uz: "o‘lcham → rang → ot" },
          why: { en: "My uncle wears big black glasses. — size before colour.", ru: "My uncle wears big black glasses. — размер перед цветом.", uz: "My uncle wears big black glasses. — o‘lcham rangdan oldin." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-routine-write-e9", kind: "order", instr: ORDER,
          words: ["My", "aunt", "works", "as", "a", "dentist"], extra: ["like"],
          tr: { ru: "Моя тётя работает стоматологом.", uz: "Xolam tish shifokori bo‘lib ishlaydi." },
          hint: { en: "work as + a/an + job. One word is extra.", ru: "work as + a/an + профессия. Одно слово лишнее.", uz: "work as + a/an + kasb. Bitta so‘z ortiqcha." },
          why: { en: "My aunt works as a dentist. like is wrong here.", ru: "My aunt works as a dentist. like здесь не подходит.", uz: "My aunt works as a dentist. like bu yerda to‘g‘ri emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-routine-write-e10", kind: "fix", instr: FIX,
          sentence: "She has got long black hairs.", at: 5, answer: ["hair"],
          hint: { en: "Which word can't be plural here?", ru: "Какое слово здесь не может быть во множественном числе?", uz: "Bu yerda qaysi so‘z ko‘plikda bo‘la olmaydi?" },
          why: { en: "hair is uncountable: She has got long black hair.", ru: "hair — неисчисляемое: She has got long black hair.", uz: "hair sanalmaydi: She has got long black hair." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-routine-write-e11", kind: "fix", instr: FIX,
          sentence: "My father is a doctor and he work in a hospital.", at: 7, answer: ["works"],
          hint: { en: "he + Present Simple.", ru: "he + Present Simple.", uz: "he + Present Simple." },
          why: { en: "With he, add -s: he works.", ru: "С he добавляется -s: he works.", uz: "he bilan -s qo‘shiladi: he works." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-routine-write-e12", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences can you use in a good description?",
          options: ["He is kind and funny.", "She has got brown eyes.", "I like her. Because she is kind.", "My mum is a accountant.", "He's quite tall, but his brother is short."], answer: [0, 1, 4],
          hint: { en: "Check Because, and a/an before the job.", ru: "Проверьте Because и a/an перед профессией.", uz: "Because va kasbdan oldingi a/an ni tekshiring." },
          why: { en: "Wrong: \"I like her. Because…\" (join: I like her because she is kind) and \"a accountant\" (an accountant).", ru: "Неверно: «I like her. Because…» (нужно I like her because she is kind) и «a accountant» (нужно an accountant).", uz: "Xato: \"I like her. Because…\" (to‘g‘risi: I like her because she is kind) va \"a accountant\" (an accountant)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-routine-write-e13", kind: "mc",
          instr: { en: "Answer about the model text.", ru: "Ответьте по образцу текста.", uz: "Namuna matn bo‘yicha javob bering." },
          prompt: "Why does Rustam speak a little English?",
          options: ["Because he talks to people from many countries", "Because he studies at university", "Because his wife is English"], answer: 0,
          hint: { en: "Find because in paragraph 2.", ru: "Найдите because во втором абзаце.", uz: "2-xatboshdan because ni toping." },
          why: { en: "…because he talks to people from many countries (he drives tourists).", ru: "…because he talks to people from many countries — он возит туристов.", uz: "…because he talks to people from many countries — u sayyohlarni olib yuradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-routine-write-e14", kind: "mc",
          instr: { en: "Answer about the model text.", ru: "Ответьте по образцу текста.", uz: "Namuna matn bo‘yicha javob bering." },
          prompt: "Which paragraph tells us about Rustam's personality?",
          options: ["Paragraph 1", "Paragraph 2", "Paragraph 3"], answer: 2,
          hint: { en: "Look for kind and funny.", ru: "Ищите kind и funny.", uz: "kind va funny ni qidiring." },
          why: { en: "Paragraph 3: very kind and really funny — that's personality. The writer ends with because.", ru: "Абзац 3: very kind and really funny — это характер. Автор заканчивает предложением с because.", uz: "3-xatbosh: very kind and really funny — bu fe’l-atvor. Muallif because bilan tugatadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-routine-write-e15", kind: "listen", instr: LISTEN,
          say: "My best friend Dilnoza is quite short, and she has got long curly hair.",
          prompt: "What is Dilnoza's hair like?",
          options: ["Long and curly", "Short and curly", "Long and straight"], answer: 0,
          wrong: { 1: { en: "short is about Dilnoza, not her hair.", ru: "short — это о росте Дилнозы, а не о волосах.", uz: "short — Dilnozaning bo‘yi haqida, sochi haqida emas." } },
          hint: { en: "Listen to the words before hair.", ru: "Слушайте слова перед hair.", uz: "hair dan oldingi so‘zlarga quloq soling." },
          why: { en: "She is short, but her hair is long and curly.", ru: "Она невысокая, а волосы у неё длинные и кудрявые.", uz: "U past bo‘yli, sochi esa uzun va jingalak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-routine-write-e16", kind: "dict", instr: DICT,
          say: "She is kind, but she is sometimes strict.",
          answer: ["She is kind, but she is sometimes strict.", "She's kind, but she's sometimes strict.", "She is kind, but she's sometimes strict.", "She's kind, but she is sometimes strict."],
          hint: { en: "Comma before but. sometimes goes after is.", ru: "Запятая перед but. sometimes стоит после is.", uz: "but dan oldin vergul. sometimes is dan keyin keladi." },
          why: { en: "She is kind, but she is sometimes strict. — two sides of a person joined with but.", ru: "She is kind, but she is sometimes strict. — две стороны характера, соединённые but.", uz: "She is kind, but she is sometimes strict. — fe’l-atvorning ikki tomoni but bilan bog‘langan." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then describe a person you know aloud in four parts: who, appearance, job, personality.",
          ru: "Послушайте и повторите. Затем вслух опишите знакомого человека по четырём частям: кто, внешность, работа, характер.",
          uz: "Tinglang va takrorlang. Keyin tanish odamingizni ovoz chiqarib to‘rt qismda tasvirlang: kim, tashqi ko‘rinish, ish, fe’l-atvor.",
        },
        lines: [
          { voice: "f", text: "This is my cousin Madina. She is twenty-five.", tr: { ru: "Это моя двоюродная сестра Мадина. Ей двадцать пять.", uz: "Bu xolamning qizi Madina. U yigirma besh yoshda." } },
          { voice: "f2", text: "She is tall and she has got long dark hair.", tr: { ru: "Она высокая, у неё длинные тёмные волосы.", uz: "U baland bo‘yli, sochi uzun va qora." } },
          { voice: "m", text: "She works as an accountant in a big company.", tr: { ru: "Она работает бухгалтером в большой компании.", uz: "U katta kompaniyada buxgalter bo‘lib ishlaydi." } },
          { voice: "m2", text: "She is clever and very patient.", tr: { ru: "Она умная и очень терпеливая.", uz: "U aqlli va juda sabrli." } },
          { voice: "f", text: "I like her because she always helps me.", tr: { ru: "Она мне нравится, потому что всегда мне помогает.", uz: "U menga yoqadi, chunki doim menga yordam beradi." } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Describe a family member or a friend in one paragraph (at least 60 words). Follow the plan: 1) who, 2) appearance, 3) job and routine, 4) personality and why you like them. Use and, but and because.",
          ru: "Опишите члена семьи или друга в одном абзаце (не меньше 60 слов). Следуйте плану: 1) кто, 2) внешность, 3) работа и распорядок дня, 4) характер и почему он вам нравится. Используйте and, but и because.",
          uz: "Oila a’zongiz yoki do‘stingizni bitta xatboshida tasvirlang (kamida 60 so‘z). Rejaga amal qiling: 1) kim, 2) tashqi ko‘rinish, 3) ish va kun tartibi, 4) fe’l-atvor va nega sizga yoqishi. and, but va because dan foydalaning.",
        },
        tips: [
          { en: "Check every he/she: is the person a man or a woman?", ru: "Проверьте каждое he/she: это мужчина или женщина?", uz: "Har bir he/she ni tekshiring: bu erkakmi yoki ayol?" },
          { en: "he/she + verb-s: she works, he gets up.", ru: "he/she + глагол с -s: she works, he gets up.", uz: "he/she + fe’l-s: she works, he gets up." },
          { en: "hair: no a, no -s. Glasses: always plural.", ru: "hair: без a и без -s. Glasses: всегда во множественном числе.", uz: "hair: a va -s yo‘q. Glasses: doim ko‘plikda." },
        ],
        model: "My friend Sara is twenty-eight years old, and she lives in Tashkent. She is quite tall and slim. She has got long dark hair and big brown eyes. Sara is a receptionist. She works in a hotel near Amir Temur Square. She starts work at eight and finishes at five. After work she usually goes to the gym or meets her friends. Sara is very friendly and funny, but she is sometimes late. I like her because she is always kind to people.",
        modelTr: {
          ru: "Моей подруге Саре двадцать восемь лет, она живёт в Ташкенте. Она довольно высокая и стройная. У неё длинные тёмные волосы и большие карие глаза. Сара — администратор. Она работает в гостинице рядом с площадью Амира Темура. Она начинает работу в восемь и заканчивает в пять. После работы она обычно ходит в спортзал или встречается с друзьями. Сара очень дружелюбная и весёлая, но иногда опаздывает. Она мне нравится, потому что всегда добра к людям.",
          uz: "Dugonam Sara yigirma sakkiz yoshda va Toshkentda yashaydi. U ancha baland bo‘yli va qotma. Uning sochi uzun va qora, ko‘zlari katta va jigarrang. Sara administrator. U Amir Temur xiyoboni yaqinidagi mehmonxonada ishlaydi. Ishni sakkizda boshlab, beshda tugatadi. Ishdan keyin odatda sport zaliga boradi yoki do‘stlari bilan uchrashadi. Sara juda xushmuomala va hazilkash, lekin ba’zan kechikadi. U menga yoqadi, chunki odamlarga doim mehribon.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-routine-write-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is about personality?",
        options: ["He has got a beard.", "He is very patient.", "He works in a factory."], answer: 1,
        hint: { en: "Personality = what the person is like inside.", ru: "Характер — какой человек внутри.", uz: "Fe’l-atvor — odamning ichki xususiyati." },
        why: { en: "patient describes personality. A beard is appearance; a factory is the job.", ru: "patient — черта характера. Борода — внешность, завод — работа.", uz: "patient — fe’l-atvor. Soqol — tashqi ko‘rinish, zavod — ish." },
      },
      {
        id: "a1-routine-write-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "My grandfather ___ got a long white beard.",
        answer: ["has"],
        tr: { ru: "У моего дедушки длинная белая борода.", uz: "Bobomning uzun oq soqoli bor." },
        hint: { en: "he + has got", ru: "he + has got", uz: "he + has got" },
        why: { en: "With he/she use has got: He has got a beard.", ru: "С he/she — has got: He has got a beard.", uz: "he/she bilan has got: He has got a beard." },
      },
      {
        id: "a1-routine-write-q3", kind: "mc", instr: CHOOSE,
        prompt: "My aunt is a teacher. ___ school is near our house.",
        options: ["His", "Her", "She"], answer: 1,
        wrong: {
          0: { en: "An aunt is a woman — her, not his.", ru: "Тётя — женщина: her, а не his.", uz: "Xola — ayol: his emas, her." },
          2: { en: "Before a noun (school) we need a possessive: her.", ru: "Перед существительным (school) нужно притяжательное местоимение: her.", uz: "Ot (school) oldidan egalik olmoshi kerak: her." },
        },
        hint: { en: "Woman + possessive before a noun.", ru: "Женщина + притяжательное местоимение перед существительным.", uz: "Ayol + otdan oldin egalik olmoshi." },
        why: { en: "aunt = woman → her school.", ru: "aunt = женщина → her school.", uz: "aunt = ayol → her school." },
      },
      {
        id: "a1-routine-write-q4", kind: "fix", instr: FIX,
        sentence: "I like my aunt because she are very kind.", at: 6, answer: ["is"],
        hint: { en: "she + be = ?", ru: "she + be = ?", uz: "she + be = ?" },
        why: { en: "she is: I like my aunt because she is very kind.", ru: "she is: I like my aunt because she is very kind.", uz: "she is: I like my aunt because she is very kind." },
      },
      {
        id: "a1-routine-write-q5", kind: "order", instr: ORDER,
        words: ["My", "sister", "works", "in", "a", "big", "new", "hospital"],
        tr: { ru: "Моя сестра работает в большой новой больнице.", uz: "Opam katta yangi kasalxonada ishlaydi." },
        hint: { en: "size → age → noun", ru: "размер → возраст → существительное", uz: "o‘lcham → yosh → ot" },
        why: { en: "Size before age: a big new hospital.", ru: "Размер перед возрастом: a big new hospital.", uz: "O‘lcham yoshdan oldin: a big new hospital." },
      },
    ],
  },
];
