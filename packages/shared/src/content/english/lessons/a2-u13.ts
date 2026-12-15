/* English Academy · unit a2-u13 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a2-work", level: "a2", unit: "a2-u13", title: "Work and jobs",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to talk about jobs and work: use job and work correctly, say where and as what people work (work for / at / in / as), and use words like salary, colleague, boss, full-time, part-time, apply for and retire.",
      ru: "Вы сможете говорить о работе и профессиях: правильно употреблять job и work, говорить, где и кем работают люди (work for / at / in / as), и использовать слова salary, colleague, boss, full-time, part-time, apply for и retire.",
      uz: "Siz ish va kasblar haqida gapira olasiz: job va work so‘zlarini to‘g‘ri ishlatasiz, odamlar qayerda va kim bo‘lib ishlashini ayta olasiz (work for / at / in / as) hamda salary, colleague, boss, full-time, part-time, apply for va retire kabi so‘zlarni qo‘llaysiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Job or work?", ru: "Job или work?", uz: "Job yoki work?" },
        body: {
          en: "Both words mean «работа / ish», but they work differently. A job is countable: a job, my job, two jobs. It is the position you have (a teacher's job, a job in a bank). Work is uncountable: no a, no -s. It means the things you do, or the place you go every day: I have a lot of work. I go to work at eight. Work is also a verb: I work in an office. A full-time job is about 40 hours a week; a part-time job is only some hours a day or some days a week.",
          ru: "Оба слова переводятся как «работа», но ведут себя по-разному. Job — исчисляемое существительное: a job, my job, two jobs. Это должность, место работы (a teacher's job — работа учителя, a job in a bank — работа в банке). Work — неисчисляемое: без a и без -s. Это дела, которые вы делаете, или место, куда вы ходите каждый день: I have a lot of work (у меня много работы). I go to work at eight (я иду на работу в восемь). Work — это ещё и глагол: I work in an office. Full-time job — работа на полный день (около 40 часов в неделю), part-time job — неполный рабочий день или несколько дней в неделю.",
          uz: "Ikkala so‘z ham «ish» degani, lekin ular har xil ishlatiladi. Job — sanaladigan ot: a job, my job, two jobs. Bu lavozim, ish o‘rni (a teacher's job — o‘qituvchilik ishi, a job in a bank — bankdagi ish). Work — sanalmaydigan ot: a ham, -s ham olmaydi. Bu qiladigan ishlaringiz yoki har kuni boradigan joyingiz: I have a lot of work (ishim ko‘p). I go to work at eight (ishga soat sakkizda boraman). Work fe’l ham bo‘ladi: I work in an office. Full-time job — to‘liq ish kuni (haftasiga taxminan 40 soat), part-time job — to‘liq bo‘lmagan ish kuni yoki haftada bir necha kun.",
        },
        rules: [
          { en: "a job ✓ · two jobs ✓ · a work ✗ · works ✗ (as a noun) · a lot of work ✓", ru: "a job ✓ · two jobs ✓ · a work ✗ · works ✗ (как существительное) · a lot of work ✓", uz: "a job ✓ · two jobs ✓ · a work ✗ · works ✗ (ot sifatida) · a lot of work ✓" },
          { en: "No the with work: go to work, be at work, start work, finish work.", ru: "С work артикль the не нужен: go to work, be at work, start work, finish work.", uz: "work bilan the artikli ishlatilmaydi: go to work, be at work, start work, finish work." },
          { en: "full-time = all day, every working day · part-time = only some hours or days.", ru: "full-time — полный рабочий день · part-time — только несколько часов или дней.", uz: "full-time — to‘liq ish kuni · part-time — faqat bir necha soat yoki kun." },
        ],
        pattern: "a job / my job / two jobs · work (no a, no -s) · go to work",
      },
      {
        t: "explain",
        head: { en: "work for, at, in, as — and other work words", ru: "work for, at, in, as — и другие слова о работе", uz: "work for, at, in, as — va ish haqidagi boshqa so‘zlar" },
        body: {
          en: "The preposition after work changes the meaning. work for + a company or a person (I work for a travel company). work at / in + a place (at a hospital, in a bank, in an office). work as + a / an + a job: this tells us your job (She works as a nurse). Do not say «works like a nurse»: like means «similar to». When you want a job, you apply for it, then you have an interview. You earn money; the money you get every month is your salary. The people you work with are your colleagues, and the person in charge is your boss or manager. When people stop working because they are old, they retire.",
          ru: "Предлог после work меняет смысл. work for + компания или человек (I work for a travel company — я работаю в туристической компании / на туристическую компанию). work at / in + место (at a hospital, in a bank, in an office). work as + a / an + профессия — так говорят, КЕМ вы работаете (She works as a nurse — она работает медсестрой). Не говорите «works like a nurse»: like значит «похоже на», а русскому «кем / как» соответствует as. Чтобы получить работу, вы apply for a job (подаёте заявление, откликаетесь на вакансию), потом проходите interview (собеседование). Вы earn money (зарабатываете), а то, что получаете каждый месяц, — это salary (зарплата). Люди, с которыми вы работаете, — colleagues (коллеги), а главный — boss или manager. Когда люди перестают работать по возрасту, они retire (выходят на пенсию).",
          uz: "work dan keyingi predlog ma’noni o‘zgartiradi. work for + kompaniya yoki odam (I work for a travel company — sayohat kompaniyasida ishlayman). work at / in + joy (at a hospital, in a bank, in an office). work as + a / an + kasb — KIM bo‘lib ishlashingizni bildiradi (She works as a nurse — u hamshira bo‘lib ishlaydi). «works like a nurse» demang: like «…ga o‘xshab» degani, o‘zbekcha «…bo‘lib» esa as bilan beriladi. Ishga kirmoqchi bo‘lsangiz, apply for a job (ishga ariza topshirasiz), keyin interview (suhbat) bo‘ladi. Siz pul earn qilasiz (ishlab topasiz), har oy oladigan pulingiz esa salary (maosh). Birga ishlaydigan odamlaringiz — colleagues (hamkasblar), rahbaringiz — boss yoki manager. Odamlar keksayib ishlashni to‘xtatsa, retire qiladi (nafaqaga chiqadi).",
        },
        rules: [
          { en: "work for + company / person: He works for a German company.", ru: "work for + компания / человек: He works for a German company.", uz: "work for + kompaniya / odam: He works for a German company." },
          { en: "work at / in + place: at a school, at the airport, in a shop, in an office.", ru: "work at / in + место: at a school, at the airport, in a shop, in an office.", uz: "work at / in + joy: at a school, at the airport, in a shop, in an office." },
          { en: "work as + a / an + job: I work as an engineer. (NOT work like)", ru: "work as + a / an + профессия: I work as an engineer. (НЕ work like)", uz: "work as + a / an + kasb: I work as an engineer. (work like — XATO)" },
          { en: "apply for a job · be responsible for something · earn money · a high / low salary (NOT an expensive salary)", ru: "apply for a job · be responsible for something (отвечать за что-то) · earn money · a high / low salary (НЕ expensive)", uz: "apply for a job · be responsible for something (biror narsaga mas’ul bo‘lmoq) · earn money · a high / low salary (expensive emas)" },
        ],
        pattern: "work for + company · work at/in + place · work as + a/an + job",
      },
      {
        t: "examples",
        items: [
          { en: "I've got a new job in a bank.", tr: { ru: "У меня новая работа в банке.", uz: "Bankda yangi ishim bor." }, hl: "a new job" },
          {
            en: "I go to work at eight o'clock.", tr: { ru: "Я иду на работу в восемь часов.", uz: "Men ishga soat sakkizda boraman." }, hl: "go to work",
            note: { en: "No article: go to work, not «go to the work».", ru: "Без артикля: go to work, а не «go to the work».", uz: "Artiklsiz: go to work, «go to the work» emas." },
          },
          {
            en: "Sorry, I can't talk now. I have a lot of work.", tr: { ru: "Извини, сейчас не могу говорить. У меня много работы.", uz: "Kechirasiz, hozir gaplasha olmayman. Ishim juda ko‘p." }, hl: "a lot of work",
            note: { en: "work is uncountable: a lot of work, not «a lot of works».", ru: "work — неисчисляемое: a lot of work, а не «a lot of works».", uz: "work sanalmaydi: a lot of work, «a lot of works» emas." },
          },
          { en: "My mother works as a nurse.", tr: { ru: "Моя мама работает медсестрой.", uz: "Onam hamshira bo‘lib ishlaydi." }, hl: "works as" },
          { en: "Timur works for a big IT company.", tr: { ru: "Тимур работает в большой IT-компании.", uz: "Temur katta IT kompaniyasida ishlaydi." }, hl: "works for" },
          { en: "Olga works at a school in Moscow.", tr: { ru: "Ольга работает в школе в Москве.", uz: "Olga Moskvadagi maktabda ishlaydi." }, hl: "works at" },
          { en: "Aziz has a part-time job in a café.", tr: { ru: "У Азиза подработка в кафе (неполный день).", uz: "Azizning kafeda yarim stavkali ishi bor." }, hl: "part-time job" },
          { en: "My colleagues are very friendly.", tr: { ru: "Мои коллеги очень дружелюбные.", uz: "Hamkasblarim juda samimiy." }, hl: "colleagues" },
          { en: "She applied for a job at the airport and had an interview on Monday.", tr: { ru: "Она подала заявление на работу в аэропорту, и в понедельник у неё было собеседование.", uz: "U aeroportdagi ishga ariza topshirdi va dushanba kuni suhbatdan o‘tdi." }, hl: "applied for a job" },
          { en: "A manager is responsible for the whole team.", tr: { ru: "Менеджер отвечает за всю команду.", uz: "Menejer butun jamoa uchun mas’ul." }, hl: "is responsible for" },
          { en: "My grandfather retired when he was sixty.", tr: { ru: "Мой дедушка вышел на пенсию в шестьдесят лет.", uz: "Bobom oltmish yoshida nafaqaga chiqdi." }, hl: "retired" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "job", ipa: "/dʒɒb/", pos: "noun", def: { en: "the work you do to earn money; countable: a job, two jobs", ru: "работа, должность, за которую платят деньги; исчисляемое: a job, two jobs", uz: "pul topish uchun qiladigan ishingiz, lavozim; sanaladi: a job, two jobs" }, tr: { ru: "работа, должность", uz: "ish, lavozim" }, ex: "Dilnoza is looking for a new job.", exTr: { ru: "Дильноза ищет новую работу.", uz: "Dilnoza yangi ish qidiryapti." } },
          { w: "work", ipa: "/wɜːk/", pos: "noun, verb", def: { en: "things you do in your job; the place where you work; uncountable as a noun", ru: "дела по работе; место работы; как существительное — неисчисляемое", uz: "ishdagi vazifalar; ish joyi; ot sifatida sanalmaydi" }, tr: { ru: "работа; работать", uz: "ish; ishlamoq" }, ex: "I usually finish work at six.", exTr: { ru: "Я обычно заканчиваю работу в шесть.", uz: "Men odatda ishni soat oltida tugataman." } },
          { w: "full-time", ipa: "/ˌfʊlˈtaɪm/", pos: "adjective", def: { en: "for all the normal working hours of the week", ru: "на полный рабочий день, всю рабочую неделю", uz: "haftaning barcha ish soatlari davomida" }, tr: { ru: "на полный день", uz: "to‘liq stavkali" }, ex: "My father has a full-time job in a hospital.", exTr: { ru: "У моего папы работа на полный день в больнице.", uz: "Otamning kasalxonada to‘liq stavkali ishi bor." } },
          { w: "part-time", ipa: "/ˌpɑːtˈtaɪm/", pos: "adjective", def: { en: "for only some hours of the day or some days of the week", ru: "только несколько часов в день или несколько дней в неделю", uz: "kuniga faqat bir necha soat yoki haftada bir necha kun" }, tr: { ru: "неполный день", uz: "yarim stavkali" }, ex: "Many students have part-time jobs.", exTr: { ru: "У многих студентов есть подработка.", uz: "Ko‘p talabalarning yarim stavkali ishi bor." } },
          { w: "salary", ipa: "/ˈsæl.ər.i/", pos: "noun", def: { en: "the money you get for your job every month", ru: "деньги, которые вы получаете за работу каждый месяц", uz: "ishingiz uchun har oy oladigan pul" }, tr: { ru: "зарплата", uz: "maosh" }, ex: "Doctors in this city have a good salary.", exTr: { ru: "У врачей в этом городе хорошая зарплата.", uz: "Bu shahardagi shifokorlarning maoshi yaxshi." } },
          { w: "colleague", ipa: "/ˈkɒl.iːɡ/", pos: "noun", def: { en: "a person who works in the same place as you", ru: "человек, который работает там же, где вы", uz: "siz bilan bir joyda ishlaydigan odam" }, tr: { ru: "коллега", uz: "hamkasb" }, ex: "I have lunch with my colleagues every day.", exTr: { ru: "Я каждый день обедаю с коллегами.", uz: "Men har kuni hamkasblarim bilan tushlik qilaman." } },
          { w: "boss", ipa: "/bɒs/", pos: "noun", def: { en: "the person who is in charge of you at work (informal)", ru: "человек, который руководит вами на работе (разговорное)", uz: "ishda sizga rahbarlik qiladigan odam (so‘zlashuv)" }, tr: { ru: "начальник", uz: "boshliq" }, ex: "My boss is never late.", exTr: { ru: "Мой начальник никогда не опаздывает.", uz: "Boshlig‘im hech qachon kechikmaydi." } },
          { w: "manager", ipa: "/ˈmæn.ɪ.dʒə/", pos: "noun", def: { en: "a person who controls a team, a shop, a hotel or part of a company", ru: "человек, который руководит командой, магазином, гостиницей или отделом компании", uz: "jamoa, do‘kon, mehmonxona yoki kompaniya bo‘limini boshqaradigan odam" }, tr: { ru: "менеджер, управляющий", uz: "menejer, boshqaruvchi" }, ex: "Can I speak to the manager, please?", exTr: { ru: "Можно поговорить с управляющим?", uz: "Boshqaruvchi bilan gaplashsam bo‘ladimi?" } },
          { w: "office", ipa: "/ˈɒf.ɪs/", pos: "noun", def: { en: "a room or building where people work at desks", ru: "комната или здание, где люди работают за столами", uz: "odamlar stol atrofida ishlaydigan xona yoki bino" }, tr: { ru: "офис", uz: "ofis, idora" }, ex: "Our office is on the fifth floor.", exTr: { ru: "Наш офис на пятом этаже.", uz: "Ofisimiz beshinchi qavatda." } },
          { w: "apply for", ipa: "/əˈplaɪ fɔː/", pos: "phrasal verb", def: { en: "to ask for a job in writing (with a letter, a form or a CV)", ru: "письменно попросить о работе (письмом, анкетой, резюме)", uz: "ishga yozma ravishda so‘rov yubormoq (xat, anketa yoki rezyume bilan)" }, tr: { ru: "подать заявление на", uz: "ariza topshirmoq" }, ex: "I want to apply for this job.", exTr: { ru: "Я хочу откликнуться на эту вакансию.", uz: "Men bu ishga ariza topshirmoqchiman." } },
          { w: "interview", ipa: "/ˈɪn.tə.vjuː/", pos: "noun", def: { en: "a meeting where someone asks you questions to decide if you can get the job", ru: "встреча, на которой вам задают вопросы, чтобы решить, подходите ли вы для работы", uz: "ishga olish-olmaslikni hal qilish uchun sizga savollar beriladigan uchrashuv" }, tr: { ru: "собеседование", uz: "suhbat (ishga qabul)" }, ex: "I have a job interview tomorrow at ten.", exTr: { ru: "Завтра в десять у меня собеседование.", uz: "Ertaga soat o‘nda ish bo‘yicha suhbatim bor." } },
          { w: "earn", ipa: "/ɜːn/", pos: "verb", def: { en: "to get money for the work you do", ru: "получать деньги за свою работу", uz: "qilgan ishingiz uchun pul olmoq" }, tr: { ru: "зарабатывать", uz: "pul ishlab topmoq" }, ex: "How much does a bus driver earn?", exTr: { ru: "Сколько зарабатывает водитель автобуса?", uz: "Avtobus haydovchisi qancha ishlab topadi?" } },
          { w: "retire", ipa: "/rɪˈtaɪə/", pos: "verb", def: { en: "to stop working because you are old", ru: "перестать работать по возрасту", uz: "yoshi tufayli ishlashni to‘xtatmoq" }, tr: { ru: "выйти на пенсию", uz: "nafaqaga chiqmoq" }, ex: "My aunt retired last year.", exTr: { ru: "Моя тётя вышла на пенсию в прошлом году.", uz: "Xolam o‘tgan yili nafaqaga chiqdi." } },
          { w: "be responsible for", ipa: "/biː rɪˈspɒn.sə.bəl fɔː/", pos: "phrase", def: { en: "to have the job of taking care of something or someone", ru: "отвечать за что-то или кого-то (это ваша обязанность)", uz: "biror narsa yoki kimgadir mas’ul bo‘lmoq (bu sizning vazifangiz)" }, tr: { ru: "отвечать за", uz: "…ga mas’ul bo‘lmoq" }, ex: "Madina is responsible for the hotel's website.", exTr: { ru: "Мадина отвечает за сайт гостиницы.", uz: "Madina mehmonxona sayti uchun mas’ul." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "Hi, Aziz! I hear you've got a new job.", tr: { ru: "Привет, Азиз! Я слышала, у тебя новая работа.", uz: "Salom, Aziz! Eshitishimcha, yangi ishga kiribsan." } },
          { who: "Aziz", voice: "m", text: "Yes! I work for a travel company in Tashkent now.", tr: { ru: "Да! Теперь я работаю в туристической компании в Ташкенте.", uz: "Ha! Endi Toshkentdagi sayohat kompaniyasida ishlayman." } },
          { who: "Olga", voice: "f", text: "That's great. Is it full-time?", tr: { ru: "Здорово. Это полный рабочий день?", uz: "Zo‘r. To‘liq ish kunimi?" } },
          { who: "Aziz", voice: "m", text: "Yes, from nine to six, Monday to Friday. I'm responsible for tours to Samarkand and Bukhara.", tr: { ru: "Да, с девяти до шести, с понедельника по пятницу. Я отвечаю за туры в Самарканд и Бухару.", uz: "Ha, to‘qqizdan oltigacha, dushanbadan jumagacha. Men Samarqand va Buxoroga sayohatlar uchun mas’ulman." } },
          { who: "Olga", voice: "f", text: "Do you like your colleagues?", tr: { ru: "Тебе нравятся коллеги?", uz: "Hamkasblaring yoqadimi?" } },
          { who: "Aziz", voice: "m", text: "Yes, they're very friendly, and my boss is nice too. The salary isn't very high, but the work is interesting.", tr: { ru: "Да, они очень дружелюбные, и начальник тоже хороший. Зарплата не очень высокая, но работа интересная.", uz: "Ha, ular juda samimiy, boshlig‘im ham yaxshi odam. Maosh unchalik baland emas, lekin ish qiziqarli." } },
          { who: "Olga", voice: "f", text: "Lucky you! I'm still looking for a job. I've got an interview tomorrow.", tr: { ru: "Повезло тебе! А я всё ещё ищу работу. Завтра у меня собеседование.", uz: "Omading bor ekan! Men hali ham ish qidiryapman. Ertaga suhbatim bor." } },
          { who: "Aziz", voice: "m", text: "Good luck! What's the job?", tr: { ru: "Удачи! А что за работа?", uz: "Omad! Qanaqa ish?" } },
          { who: "Olga", voice: "f", text: "It's a part-time job in a language school. I'd like to work as a teacher.", tr: { ru: "Это подработка в языковой школе. Я бы хотела работать учителем.", uz: "Til maktabida yarim stavkali ish. Men o‘qituvchi bo‘lib ishlashni xohlayman." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I have a new work.", right: "I have a new job.",
            why: { en: "work is uncountable, so it can't take a. For one position, use a job.", ru: "work — неисчисляемое, с ним нельзя a. Если речь об одной должности, используйте a job.", uz: "work sanalmaydi, shuning uchun a olmaydi. Bitta ish o‘rni haqida gapirganda a job deng." },
          },
          {
            wrong: "He works like a driver.", right: "He works as a driver.",
            why: { en: "as tells us the job. like means «similar to»: He works like a machine = very hard.", ru: "Профессию («кем») передаёт as. like значит «как, похоже на»: He works like a machine — работает как машина.", uz: "Kasbni («…bo‘lib») as bildiradi. like «…ga o‘xshab» degani: He works like a machine — mashinadek ishlaydi." },
          },
          {
            wrong: "I go to the work by metro.", right: "I go to work by metro.",
            why: { en: "No article in go to work, be at work, start / finish work.", ru: "В выражениях go to work, be at work, start / finish work артикль не нужен.", uz: "go to work, be at work, start / finish work iboralarida artikl ishlatilmaydi." },
          },
          {
            wrong: "My salary is very expensive.", right: "My salary is very high.",
            why: { en: "expensive is for things you buy. A salary is high, low or good.", ru: "expensive (дорогой) — о том, что покупают. Зарплата бывает high (высокая), low (низкая) или good.", uz: "expensive (qimmat) — sotib olinadigan narsalar uchun. Maosh high (baland), low (past) yoki good bo‘ladi." },
          },
          {
            wrong: "She is responsible of the shop.", right: "She is responsible for the shop.",
            why: { en: "The preposition is for: responsible for (отвечать за / …uchun mas’ul).", ru: "Правильный предлог — for: responsible for (отвечать за).", uz: "To‘g‘ri predlog — for: responsible for (…uchun mas’ul)." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-work-e1", kind: "mc", instr: CHOOSE,
          prompt: "I'm looking for a new ___.",
          options: ["work", "job", "works"], answer: 1,
          wrong: {
            0: { en: "work is uncountable — you can't say «a new work».", ru: "work — неисчисляемое, «a new work» сказать нельзя.", uz: "work sanalmaydi — «a new work» deb bo‘lmaydi." },
            2: { en: "works is the verb (he works), not a noun here.", ru: "works — это глагол (he works), а здесь нужно существительное.", uz: "works — fe’l (he works), bu yerda esa ot kerak." },
          },
          hint: { en: "There is a before the gap — you need a countable noun.", ru: "Перед пропуском стоит a — нужно исчисляемое существительное.", uz: "Bo‘shliqdan oldin a bor — sanaladigan ot kerak." },
          why: { en: "a new job — job is countable. work is uncountable.", ru: "a new job — job исчисляемое. work — неисчисляемое.", uz: "a new job — job sanaladi. work sanalmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-work-e2", kind: "mc", instr: CHOOSE,
          prompt: "I can't go out tonight. I have a lot of ___.",
          options: ["job", "jobs", "work"], answer: 2,
          hint: { en: "You mean «many things to do».", ru: "Имеется в виду «много дел».", uz: "«Ko‘p ish-yumush» nazarda tutilgan." },
          why: { en: "a lot of work = many things to do. work is uncountable, so no -s.", ru: "a lot of work — много работы, много дел. work неисчисляемое, без -s.", uz: "a lot of work — ishim ko‘p. work sanalmaydi, -s olmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-work-e3", kind: "match",
          instr: { en: "Match the word with its meaning.", ru: "Соедините слово с его значением.", uz: "So‘zni uning ma’nosi bilan moslang." },
          pairs: [
            { en: "salary", m: { en: "money you get for your job every month", ru: "деньги за работу каждый месяц", uz: "ish uchun har oy olinadigan pul" } },
            { en: "colleague", m: { en: "a person you work with", ru: "человек, с которым вы работаете", uz: "birga ishlaydigan odam" } },
            { en: "retire", m: { en: "stop working because you are old", ru: "перестать работать по возрасту", uz: "keksalik sababli ishni to‘xtatmoq" } },
            { en: "part-time", m: { en: "only some hours or days", ru: "только несколько часов или дней", uz: "faqat bir necha soat yoki kun" } },
            { en: "interview", m: { en: "a meeting with questions before you get a job", ru: "встреча с вопросами перед приёмом на работу", uz: "ishga olishdan oldin savollar beriladigan uchrashuv" } },
          ],
          hint: { en: "Look back at the vocabulary list if you need help.", ru: "Если нужно, загляните в список слов.", uz: "Kerak bo‘lsa, so‘zlar ro‘yxatiga qarang." },
          why: { en: "salary = monthly money · colleague = a person you work with · retire = stop working · part-time = some hours · interview = questions before a job.", ru: "salary — зарплата · colleague — коллега · retire — выйти на пенсию · part-time — неполный день · interview — собеседование.", uz: "salary — maosh · colleague — hamkasb · retire — nafaqaga chiqmoq · part-time — yarim stavka · interview — suhbat." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-work-e4", kind: "fill",
          instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushirib qoldirilgan predlogni yozing." },
          prompt: "She works ___ a nurse at a big hospital.",
          answer: ["as"],
          tr: { ru: "Она работает медсестрой в большой больнице.", uz: "U katta kasalxonada hamshira bo‘lib ishlaydi." },
          hint: { en: "Which word tells us the job?", ru: "Какое слово вводит профессию («кем»)?", uz: "Qaysi so‘z kasbni («…bo‘lib») bildiradi?" },
          why: { en: "work as + a / an + job: She works as a nurse.", ru: "work as + a / an + профессия: She works as a nurse.", uz: "work as + a / an + kasb: She works as a nurse." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-work-e5", kind: "fill",
          instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushirib qoldirilgan predlogni yozing." },
          prompt: "My uncle is a driver. He works ___ Mr Karimov and drives him to meetings.",
          answer: ["for"],
          tr: { ru: "Мой дядя — водитель. Он работает на господина Каримова и возит его на встречи.", uz: "Amakim haydovchi. U Karimov janoblari uchun ishlaydi va uni uchrashuvlarga olib boradi." },
          hint: { en: "After work, a person (your boss) takes…?", ru: "После work перед человеком (начальником) ставится…?", uz: "work dan keyin odam (rahbar) oldidan qaysi predlog keladi?" },
          why: { en: "work for + a company or a person: He works for Mr Karimov.", ru: "work for + компания или человек: He works for Mr Karimov (работает на господина Каримова).", uz: "work for + kompaniya yoki odam: He works for Mr Karimov (Karimov janoblari uchun ishlaydi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-work-e6", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I go to work by metro.", "I go to the work by metro.", "She has a part-time job.", "He has a good work.", "They have a lot of work this week."],
          answer: [0, 2, 4],
          hint: { en: "Remember: job is countable, work is not, and go to work has no the.", ru: "Помните: job исчисляемое, work — нет, а в go to work нет the.", uz: "Eslang: job sanaladi, work sanalmaydi, go to work da the yo‘q." },
          why: { en: "Correct: go to work · a part-time job · a lot of work. Wrong: «the work» (no article) and «a good work» (use a good job).", ru: "Верно: go to work · a part-time job · a lot of work. Неверно: «the work» (артикль не нужен) и «a good work» (нужно a good job).", uz: "To‘g‘ri: go to work · a part-time job · a lot of work. Xato: «the work» (artikl kerak emas) va «a good work» (a good job bo‘lishi kerak)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-work-e7", kind: "fix", instr: FIX,
          sentence: "My father works like a taxi driver.", at: 3, answer: ["as"],
          hint: { en: "Which word should tell us the job?", ru: "Какое слово должно вводить профессию?", uz: "Qaysi so‘z kasbni bildirishi kerak?" },
          why: { en: "work as + job: My father works as a taxi driver. like means «similar to».", ru: "work as + профессия: My father works as a taxi driver. like — «похоже на».", uz: "work as + kasb: My father works as a taxi driver. like — «…ga o‘xshab»." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-work-e8", kind: "fix", instr: FIX,
          sentence: "Who is responsible of the new project?", at: 3, answer: ["for"],
          hint: { en: "responsible + which preposition?", ru: "responsible + какой предлог?", uz: "responsible + qaysi predlog?" },
          why: { en: "be responsible for something: Who is responsible for the new project?", ru: "be responsible for something — отвечать за что-то: Who is responsible for the new project?", uz: "be responsible for something — biror narsaga mas’ul bo‘lmoq: Who is responsible for the new project?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-work-e9", kind: "mc", instr: CHOOSE,
          prompt: "Engineers in this company have a very ___ salary.",
          options: ["expensive", "high", "dear"], answer: 1,
          wrong: {
            0: { en: "expensive is for things you buy, like a car or a phone.", ru: "expensive — о том, что покупают: машина, телефон.", uz: "expensive — sotib olinadigan narsalar uchun: mashina, telefon." },
            2: { en: "dear can mean «expensive» in British English — also only for things you buy.", ru: "dear в британском английском тоже значит «дорогой» — и тоже о покупках.", uz: "dear Britaniya ingliz tilida «qimmat» degani — u ham faqat xaridlar uchun." },
          },
          hint: { en: "A salary is high or low.", ru: "Зарплата бывает высокой или низкой.", uz: "Maosh baland yoki past bo‘ladi." },
          why: { en: "We say a high salary or a low salary.", ru: "Говорят a high salary (высокая) или a low salary (низкая).", uz: "a high salary (baland maosh) yoki a low salary (past maosh) deyiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-work-e10", kind: "fill",
          instr: { en: "Write the verb that means «get money for your work».", ru: "Впишите глагол со значением «получать деньги за работу».", uz: "«Ish uchun pul olmoq» ma’nosidagi fe’lni yozing." },
          prompt: "How much does a bus driver ___ in a month?",
          answer: ["earn", "make", "get"],
          tr: { ru: "Сколько водитель автобуса зарабатывает в месяц?", uz: "Avtobus haydovchisi oyiga qancha ishlab topadi?" },
          hint: { en: "e _ _ _", ru: "e _ _ _", uz: "e _ _ _" },
          why: { en: "earn = get money for work: How much does a bus driver earn? (make and get are also possible.)", ru: "earn — зарабатывать: How much does a bus driver earn? (Можно также make или get.)", uz: "earn — ishlab topmoq: How much does a bus driver earn? (make yoki get ham bo‘ladi.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-work-e11", kind: "fill", instr: FILL_VERB,
          prompt: "My grandfather is sixty-five. He ___ (retire) last year, and now he works in his garden every day.",
          answer: ["retired"],
          tr: { ru: "Моему дедушке шестьдесят пять. В прошлом году он вышел на пенсию и теперь каждый день работает в саду.", uz: "Bobom oltmish besh yoshda. U o‘tgan yili nafaqaga chiqdi va endi har kuni bog‘ida ishlaydi." },
          hint: { en: "last year → past simple.", ru: "last year → прошедшее время (past simple).", uz: "last year → o‘tgan zamon (past simple)." },
          why: { en: "retire ends in -e, so just add -d: retired.", ru: "retire оканчивается на -e, поэтому добавляем только -d: retired.", uz: "retire -e bilan tugaydi, shuning uchun faqat -d qo‘shiladi: retired." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-work-e12", kind: "order", instr: ORDER_Q,
          words: ["Who", "do", "you", "work", "for?"], extra: ["as"],
          tr: { ru: "На кого (в какой компании) вы работаете?", uz: "Qaysi kompaniyada (kim uchun) ishlaysiz?" },
          hint: { en: "The preposition goes at the end of the question.", ru: "Предлог ставится в конце вопроса.", uz: "Predlog savolning oxirida keladi." },
          why: { en: "Who do you work for? — in English questions the preposition often goes at the end.", ru: "Who do you work for? — в английских вопросах предлог часто стоит в конце.", uz: "Who do you work for? — ingliz tilidagi savollarda predlog ko‘pincha oxirida turadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-work-e13", kind: "order", instr: ORDER_Q,
          words: ["How", "much", "does", "a", "nurse", "earn?"], extra: ["many"],
          tr: { ru: "Сколько зарабатывает медсестра?", uz: "Hamshira qancha ishlab topadi?" },
          hint: { en: "Money is uncountable: How much…?", ru: "Деньги неисчисляемы: How much…?", uz: "Pul sanalmaydi: How much…?" },
          why: { en: "How much + does + subject + verb: How much does a nurse earn?", ru: "How much + does + подлежащее + глагол: How much does a nurse earn?", uz: "How much + does + ega + fe’l: How much does a nurse earn?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-work-e14", kind: "listen", instr: LISTEN,
          say: "I've got a part-time job in a café. I work four hours a day, from two to six.",
          prompt: "How many hours a day does the speaker work?",
          options: ["Two", "Four", "Six", "Eight"], answer: 1,
          hint: { en: "Listen for «hours a day».", ru: "Слушайте, что идёт перед «hours a day».", uz: "«hours a day» dan oldingi so‘zga quloq soling." },
          why: { en: "«I work four hours a day, from two to six» — two and six are times, not hours.", ru: "«I work four hours a day, from two to six» — два и шесть здесь время начала и конца.", uz: "«I work four hours a day, from two to six» — ikki va olti bu yerda boshlanish va tugash vaqti." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-work-e15", kind: "listen", instr: LISTEN,
          say: "My sister is a manager at a hotel in Bukhara. She's responsible for twenty people.",
          prompt: "What does the speaker's sister do?",
          options: ["She is a hotel manager.", "She is a receptionist.", "She works in a bank."], answer: 0,
          hint: { en: "Listen for the job and the place.", ru: "Слушайте профессию и место.", uz: "Kasb va joyga quloq soling." },
          why: { en: "She is a manager at a hotel in Bukhara and is responsible for twenty people.", ru: "Она менеджер в гостинице в Бухаре и отвечает за двадцать человек.", uz: "U Buxorodagi mehmonxonada menejer va yigirma kishiga mas’ul." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-work-e16", kind: "dict", instr: DICT,
          say: "I'd like to apply for the job.",
          answer: ["I'd like to apply for the job.", "I would like to apply for the job."],
          hint: { en: "Seven words. apply + for.", ru: "Семь слов. apply + for.", uz: "Yetti so‘z. apply + for." },
          why: { en: "I'd like to apply for the job. — apply always takes for when we talk about a job.", ru: "I'd like to apply for the job. — когда речь о работе, после apply всегда стоит for.", uz: "I'd like to apply for the job. — ish haqida gap ketganda apply dan keyin doim for keladi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat each sentence. Then say two sentences about your own job or the job of someone in your family.",
          ru: "Послушайте и повторите каждое предложение. Затем скажите два предложения о своей работе или о работе кого-то из семьи.",
          uz: "Har bir gapni tinglang va takrorlang. Keyin o‘z ishingiz yoki oila a’zolaringizdan birining ishi haqida ikki gap ayting.",
        },
        lines: [
          { voice: "f", text: "I work as a manager in a hotel.", tr: { ru: "Я работаю менеджером в гостинице.", uz: "Men mehmonxonada menejer bo‘lib ishlayman." } },
          { voice: "m", text: "I've got a part-time job in a café.", tr: { ru: "У меня подработка в кафе.", uz: "Kafeda yarim stavkali ishim bor." } },
          { voice: "f2", text: "I'm responsible for twenty people.", tr: { ru: "Я отвечаю за двадцать человек.", uz: "Men yigirma kishiga mas’ulman." } },
          { voice: "m2", text: "My colleagues are very friendly.", tr: { ru: "Мои коллеги очень дружелюбные.", uz: "Hamkasblarim juda samimiy." } },
          { voice: "f", text: "I'd like to apply for this job.", tr: { ru: "Я бы хотела подать заявление на эту работу.", uz: "Men bu ishga ariza topshirmoqchi edim." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write about your job or the job of someone in your family (50–80 words). What do they do? Who do they work for? Is it full-time or part-time? What are they responsible for? Do they like their colleagues and their salary?",
          ru: "Напишите о своей работе или о работе кого-то из семьи (50–80 слов). Кем он работает? В какой компании? Полный это день или неполный? За что он отвечает? Нравятся ли ему коллеги и зарплата?",
          uz: "O‘z ishingiz yoki oila a’zolaringizdan birining ishi haqida yozing (50–80 so‘z). U kim bo‘lib ishlaydi? Qaysi kompaniyada? To‘liq stavkami yoki yarim stavkami? U nimaga mas’ul? Hamkasblari va maoshi unga yoqadimi?",
        },
        tips: [
          { en: "Use work as + a / an + job, and work for / at / in + company or place.", ru: "Используйте work as + a / an + профессия и work for / at / in + компания или место.", uz: "work as + a / an + kasb va work for / at / in + kompaniya yoki joy iboralarini ishlating." },
          { en: "Remember: a job, but work without a.", ru: "Помните: a job, но work — без a.", uz: "Eslang: a job, lekin work — a siz." },
          { en: "Add one opinion: The salary is good, but… / I like my colleagues because…", ru: "Добавьте мнение: The salary is good, but… / I like my colleagues because…", uz: "Fikringizni qo‘shing: The salary is good, but… / I like my colleagues because…" },
        ],
        model: "My father works as an engineer for a big building company in Tashkent. It's a full-time job: he starts work at eight and finishes at five, Monday to Friday. He is responsible for ten workers. His salary is quite good, and his colleagues are friendly. He enjoys his work, but he is often tired in the evening. He wants to retire in five years and spend more time in his garden.",
        modelTr: {
          ru: "Мой папа работает инженером в большой строительной компании в Ташкенте. Это работа на полный день: он начинает в восемь и заканчивает в пять, с понедельника по пятницу. Он отвечает за десять рабочих. Зарплата у него довольно хорошая, а коллеги дружелюбные. Ему нравится его работа, но вечером он часто устаёт. Он хочет выйти на пенсию через пять лет и проводить больше времени в саду.",
          uz: "Otam Toshkentdagi katta qurilish kompaniyasida muhandis bo‘lib ishlaydi. Bu to‘liq stavkali ish: u ishni soat sakkizda boshlab, beshda tugatadi, dushanbadan jumagacha. U o‘nta ishchiga mas’ul. Maoshi ancha yaxshi, hamkasblari esa samimiy. U ishini yaxshi ko‘radi, lekin kechqurun ko‘pincha charchaydi. U besh yildan keyin nafaqaga chiqib, bog‘ida ko‘proq vaqt o‘tkazmoqchi.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-work-q1", kind: "mc", instr: CHOOSE,
        prompt: "Are you looking for ___?",
        options: ["a work", "a job", "job"], answer: 1,
        hint: { en: "Countable noun with a.", ru: "Исчисляемое существительное с a.", uz: "a bilan sanaladigan ot." },
        why: { en: "a job — job is countable. «a work» is wrong; «job» alone needs an article.", ru: "a job — job исчисляемое. «a work» — ошибка, а одно «job» без артикля нельзя.", uz: "a job — job sanaladi. «a work» xato, artiklsiz «job» ham bo‘lmaydi." },
      },
      {
        id: "a2-work-q2", kind: "fill",
        instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushirib qoldirilgan predlogni yozing." },
        prompt: "Olga works ___ a teacher in Moscow.",
        answer: ["as"],
        hint: { en: "The word before a job.", ru: "Слово перед профессией.", uz: "Kasb oldidan keladigan so‘z." },
        why: { en: "work as + a / an + job: Olga works as a teacher.", ru: "work as + a / an + профессия: Olga works as a teacher.", uz: "work as + a / an + kasb: Olga works as a teacher." },
      },
      {
        id: "a2-work-q3", kind: "fix", instr: FIX,
        sentence: "He has a very interesting work.", at: 5, answer: ["job"],
        hint: { en: "a + … — is this noun countable?", ru: "a + … — это существительное исчисляемое?", uz: "a + … — bu ot sanaladimi?" },
        why: { en: "With a we need the countable noun: a very interesting job.", ru: "С a нужно исчисляемое существительное: a very interesting job.", uz: "a bilan sanaladigan ot kerak: a very interesting job." },
      },
      {
        id: "a2-work-q4", kind: "mc", instr: CHOOSE,
        prompt: "The person who tells you what to do at work is your ___.",
        options: ["colleague", "boss", "salary"], answer: 1,
        hint: { en: "The person in charge.", ru: "Главный человек на работе.", uz: "Ishdagi rahbar." },
        why: { en: "boss = the person in charge of you. A colleague works with you at the same level.", ru: "boss — начальник. colleague — коллега, который работает рядом с вами.", uz: "boss — boshliq. colleague — siz bilan birga ishlaydigan hamkasb." },
      },
      {
        id: "a2-work-q5", kind: "mc", instr: CHOOSE,
        prompt: "Kamola is a student. She works in a shop only on Saturdays and Sundays. She has a ___ job.",
        options: ["full-time", "part-time", "retired"], answer: 1,
        hint: { en: "Only two days a week.", ru: "Только два дня в неделю.", uz: "Haftada faqat ikki kun." },
        why: { en: "Only some days a week = a part-time job.", ru: "Только несколько дней в неделю — это part-time job (подработка).", uz: "Haftada faqat bir necha kun — bu part-time job (yarim stavkali ish)." },
      },
    ],
  },
];
