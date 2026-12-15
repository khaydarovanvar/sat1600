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
  {
    id: "a2-education", level: "a2", unit: "a2-u13", title: "Education",
    mins: 15, skills: ["vocabulary", "reading", "listening"],
    goal: {
      en: "You will be able to talk about school and university: subjects, exams, marks, homework, timetable and terms; use take / pass / fail an exam correctly; and choose between learn, study and teach.",
      ru: "Вы сможете говорить о школе и университете: предметах, экзаменах, оценках, домашнем задании, расписании и семестрах; правильно употреблять take / pass / fail an exam и выбирать между learn, study и teach.",
      uz: "Siz maktab va universitet haqida gapira olasiz: fanlar, imtihonlar, baholar, uy vazifasi, dars jadvali va semestrlar; take / pass / fail an exam iboralarini to‘g‘ri ishlatasiz hamda learn, study va teach orasidan to‘g‘risini tanlaysiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Exams: take, pass, fail", ru: "Экзамены: take, pass, fail", uz: "Imtihonlar: take, pass, fail" },
        body: {
          en: "A student takes an exam (= sits it, does it). If the result is good, the student passes the exam. If the result is bad, the student fails it and often has to take it again. Students never «give» an exam: in Russian «сдавать» and in Uzbek «topshirmoq» look like give, but in English the student takes. Your result is a mark (British) or a grade (American): I got a good mark. Homework is uncountable: a lot of homework, NOT «homeworks». And we do homework, we don't «make» it.",
          ru: "Студент takes an exam — сдаёт экзамен (процесс: сидит и пишет). Если результат хороший, он passes the exam — сдал (успешно). Если плохой — fails the exam — провалил, не сдал, и часто должен сдавать ещё раз. Студенты никогда не «give an exam»: русское «сдавать» похоже на give, но по-английски студент take. Результат — mark (брит.) или grade (амер.): I got a good mark — я получил хорошую оценку. Homework — неисчисляемое: a lot of homework, НЕ «homeworks». И домашнее задание мы do (делаем), а не «make».",
          uz: "Talaba take an exam qiladi — imtihon topshiradi (jarayon: o‘tirib yozadi). Natija yaxshi bo‘lsa, u passes the exam — imtihondan o‘tadi. Natija yomon bo‘lsa, fails the exam — imtihondan yiqiladi va ko‘pincha uni qayta topshirishi kerak bo‘ladi. Talabalar hech qachon «give an exam» demaydi: o‘zbekcha «topshirmoq» give ga o‘xshab ko‘rinadi, lekin inglizchada talaba take qiladi. Natija — mark (Britaniya) yoki grade (Amerika): I got a good mark — yaxshi baho oldim. Homework sanalmaydi: a lot of homework, «homeworks» — XATO. Uy vazifasini do qilamiz (bajaramiz), «make» emas.",
        },
        rules: [
          { en: "take an exam (do it) → pass (good result) or fail (bad result).", ru: "take an exam (сдавать) → pass (сдать успешно) или fail (провалить).", uz: "take an exam (topshirmoq) → pass (o‘tmoq) yoki fail (yiqilmoq)." },
          { en: "Not: give an exam / make an exam (for students).", ru: "Не говорим (о студенте): give an exam / make an exam.", uz: "Talaba haqida give an exam / make an exam demaymiz." },
          { en: "homework = uncountable: a lot of homework, some homework · do your homework.", ru: "homework — неисчисляемое: a lot of homework, some homework · do your homework.", uz: "homework sanalmaydi: a lot of homework, some homework · do your homework." },
          { en: "get a good / bad mark (BrE) = get a good / bad grade (AmE).", ru: "get a good / bad mark (брит.) = get a good / bad grade (амер.).", uz: "get a good / bad mark (Brit.) = get a good / bad grade (Amer.)." },
        ],
        pattern: "take an exam → pass ✓ / fail ✗ · do homework (no -s)",
      },
      {
        t: "explain",
        head: { en: "learn, study or teach?", ru: "learn, study или teach?", uz: "learn, study yoki teach?" },
        body: {
          en: "Russian «учить» and Uzbek «o‘qimoq / o‘rganmoq / o‘qitmoq» can cover several English verbs. learn = get new knowledge or a new skill: learn new words, learn to swim. study = spend time with books and lessons, often at school or university: study medicine, study for an exam. teach = give knowledge to other people: She teaches us English. Never say «She learned me»: the person who gives knowledge teaches. Other words: a subject (maths, history), a timetable (the list of lessons and times), a term (one part of the school year), a degree (what you get at the end of university), graduate from university (finish it successfully).",
          ru: "Русское «учить» соответствует нескольким английским глаголам. learn — узнать, научиться, выучить (результат): learn new words, learn to swim. study — заниматься, учиться (процесс, часто в школе или вузе): study medicine — учиться на врача, study for an exam — готовиться к экзамену. teach — учить кого-то, преподавать: She teaches us English. Никогда не говорите «She learned me» — тот, кто даёт знания, teaches. Другие слова: subject — предмет (maths, history), timetable — расписание, term — четверть или семестр, degree — диплом, учёная степень (её получают в конце вуза), graduate from university — окончить университет.",
          uz: "O‘zbekcha «o‘qimoq», «o‘rganmoq», «o‘qitmoq» inglizchada har xil fe’llar bilan beriladi. learn — o‘rganmoq, bilib olmoq (natija): learn new words, learn to swim. study — o‘qimoq, shug‘ullanmoq (jarayon, ko‘pincha maktab yoki universitetda): study medicine — tibbiyotda o‘qimoq, study for an exam — imtihonga tayyorlanmoq. teach — o‘qitmoq, dars bermoq: She teaches us English. Hech qachon «She learned me» demang — bilim beruvchi teach qiladi. Boshqa so‘zlar: subject — fan (maths, history), timetable — dars jadvali, term — chorak yoki semestr, degree — diplom, ilmiy daraja (universitet oxirida olinadi), graduate from university — universitetni bitirmoq.",
        },
        rules: [
          { en: "learn + something / learn to + verb: I'm learning to drive.", ru: "learn + что-то / learn to + глагол: I'm learning to drive (учусь водить).", uz: "learn + nimadir / learn to + fe’l: I'm learning to drive (mashina haydashni o‘rganyapman)." },
          { en: "study + subject / study at + place: She studies law at university.", ru: "study + предмет / study at + место: She studies law at university.", uz: "study + fan / study at + joy: She studies law at university." },
          { en: "teach + person + subject: Mr Smith teaches us chemistry. (NOT learns us)", ru: "teach + кого + что: Mr Smith teaches us chemistry. (НЕ learns us)", uz: "teach + kimga + nimani: Mr Smith teaches us chemistry. (learns us — XATO)" },
          { en: "graduate FROM university · get a degree IN economics.", ru: "graduate FROM university · get a degree IN economics (диплом по экономике).", uz: "graduate FROM university · get a degree IN economics (iqtisodiyot bo‘yicha diplom)." },
        ],
        pattern: "learn (get it) · study (work at it) · teach (give it)",
      },
      {
        t: "examples",
        items: [
          { en: "My favourite subject is history.", tr: { ru: "Мой любимый предмет — история.", uz: "Sevimli fanim — tarix." }, hl: "subject" },
          {
            en: "I'm taking an important exam on Friday.", tr: { ru: "В пятницу я сдаю важный экзамен.", uz: "Juma kuni muhim imtihon topshiraman." }, hl: "taking an important exam",
            note: { en: "take = сдавать / topshirmoq (we don't know the result yet).", ru: "take = сдавать (результат ещё неизвестен).", uz: "take = topshirmoq (natija hali noma’lum)." },
          },
          { en: "Madina passed all her exams.", tr: { ru: "Мадина сдала все экзамены.", uz: "Madina barcha imtihonlaridan o‘tdi." }, hl: "passed" },
          { en: "Timur failed his driving test, but he will take it again.", tr: { ru: "Тимур провалил экзамен по вождению, но будет сдавать его ещё раз.", uz: "Temur haydovchilik imtihonidan yiqildi, lekin uni qayta topshiradi." }, hl: "failed" },
          {
            en: "I got a good mark in maths.", tr: { ru: "Я получил хорошую оценку по математике.", uz: "Matematikadan yaxshi baho oldim." }, hl: "a good mark",
            note: { en: "In American English: a good grade.", ru: "В американском английском: a good grade.", uz: "Amerika ingliz tilida: a good grade." },
          },
          { en: "We have a lot of homework today.", tr: { ru: "Сегодня у нас много домашнего задания.", uz: "Bugun uy vazifamiz ko‘p." }, hl: "a lot of homework" },
          { en: "Our timetable is on the classroom wall.", tr: { ru: "Наше расписание висит на стене в классе.", uz: "Dars jadvalimiz sinf devorida osilgan." }, hl: "timetable" },
          { en: "The autumn term starts in September.", tr: { ru: "Осенний семестр начинается в сентябре.", uz: "Kuzgi semestr sentabrda boshlanadi." }, hl: "term" },
          { en: "My sister studies law at university.", tr: { ru: "Моя сестра учится на юридическом в университете.", uz: "Opam universitetda huquqshunoslikda o‘qiydi." }, hl: "studies law" },
          { en: "I'm learning to drive.", tr: { ru: "Я учусь водить машину.", uz: "Men mashina haydashni o‘rganyapman." }, hl: "learning to drive" },
          {
            en: "Mr Smith teaches us English.", tr: { ru: "Мистер Смит преподаёт нам английский.", uz: "Mister Smit bizga ingliz tilidan dars beradi." }, hl: "teaches us",
            note: { en: "The teacher teaches; the students learn.", ru: "Учитель teaches (учит), ученики learn (учатся).", uz: "O‘qituvchi teach qiladi (o‘qitadi), o‘quvchilar learn qiladi (o‘rganadi)." },
          },
          { en: "He graduated from university with a degree in medicine.", tr: { ru: "Он окончил университет с дипломом врача.", uz: "U universitetni tibbiyot diplomi bilan bitirdi." }, hl: "graduated from university" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "subject", ipa: "/ˈsʌb.dʒɪkt/", pos: "noun", def: { en: "something you learn at school, like maths or history", ru: "то, что изучают в школе: математика, история и т. д.", uz: "maktabda o‘qitiladigan narsa: matematika, tarix va h.k." }, tr: { ru: "предмет", uz: "fan" }, ex: "Biology is my favourite subject.", exTr: { ru: "Биология — мой любимый предмет.", uz: "Biologiya — sevimli fanim." } },
          { w: "exam", ipa: "/ɪɡˈzæm/", pos: "noun", def: { en: "an important test of what you know", ru: "важная проверка знаний", uz: "bilimni tekshiradigan muhim sinov" }, tr: { ru: "экзамен", uz: "imtihon" }, ex: "The English exam is on the tenth of June.", exTr: { ru: "Экзамен по английскому — десятого июня.", uz: "Ingliz tili imtihoni o‘ninchi iyunda." } },
          { w: "take an exam", ipa: "/teɪk ən ɪɡˈzæm/", pos: "phrase", def: { en: "to do an exam (the student does this)", ru: "сдавать экзамен (это делает студент)", uz: "imtihon topshirmoq (buni talaba qiladi)" }, tr: { ru: "сдавать экзамен", uz: "imtihon topshirmoq" }, ex: "I'm taking my IELTS exam in May.", exTr: { ru: "В мае я сдаю экзамен IELTS.", uz: "May oyida IELTS imtihonini topshiraman." } },
          { w: "pass", ipa: "/pɑːs/", pos: "verb", def: { en: "to get a good enough result in an exam", ru: "получить на экзамене достаточно хороший результат", uz: "imtihonda yetarlicha yaxshi natija olmoq" }, tr: { ru: "сдать (успешно)", uz: "(imtihondan) o‘tmoq" }, ex: "Did you pass your driving test?", exTr: { ru: "Ты сдал экзамен по вождению?", uz: "Haydovchilik imtihonidan o‘tdingmi?" } },
          { w: "fail", ipa: "/feɪl/", pos: "verb", def: { en: "to not pass an exam", ru: "не сдать экзамен", uz: "imtihondan o‘ta olmaslik" }, tr: { ru: "провалить", uz: "yiqilmoq" }, ex: "He failed the test because he didn't study.", exTr: { ru: "Он провалил тест, потому что не готовился.", uz: "U tayyorlanmagani uchun testdan yiqildi." } },
          { w: "mark", ipa: "/mɑːk/", pos: "noun", def: { en: "a number or letter that shows how good your work is (American English: grade)", ru: "цифра или буква, которая показывает, насколько хороша работа (амер. grade)", uz: "ishingiz qanchalik yaxshi ekanini ko‘rsatadigan raqam yoki harf (Amer. grade)" }, tr: { ru: "оценка", uz: "baho" }, ex: "What mark did you get?", exTr: { ru: "Какую оценку ты получил?", uz: "Qanday baho olding?" } },
          { w: "homework", ipa: "/ˈhəʊm.wɜːk/", pos: "noun (uncountable)", def: { en: "school work you do at home; no -s, no a", ru: "задание, которое делают дома; без -s и без a", uz: "uyda bajariladigan maktab vazifasi; -s ham, a ham olmaydi" }, tr: { ru: "домашнее задание", uz: "uy vazifasi" }, ex: "I always do my homework after dinner.", exTr: { ru: "Я всегда делаю домашнее задание после ужина.", uz: "Men uy vazifamni doim kechki ovqatdan keyin bajaraman." } },
          { w: "timetable", ipa: "/ˈtaɪmˌteɪ.bəl/", pos: "noun", def: { en: "a list of lessons and the times when they happen", ru: "список уроков и времени, когда они проходят", uz: "darslar va ularning vaqtlari ro‘yxati" }, tr: { ru: "расписание", uz: "dars jadvali" }, ex: "Let's check the timetable for tomorrow.", exTr: { ru: "Давай посмотрим расписание на завтра.", uz: "Ertangi dars jadvalini ko‘rib chiqaylik." } },
          { w: "term", ipa: "/tɜːm/", pos: "noun", def: { en: "one of the parts of the school or university year", ru: "одна из частей учебного года (четверть, семестр)", uz: "o‘quv yilining bir qismi (chorak, semestr)" }, tr: { ru: "четверть, семестр", uz: "chorak, semestr" }, ex: "The summer term ends in May.", exTr: { ru: "Летний семестр заканчивается в мае.", uz: "Yozgi semestr mayda tugaydi." } },
          { w: "university", ipa: "/ˌjuː.nɪˈvɜː.sə.ti/", pos: "noun", def: { en: "a place where people study after school to get a degree", ru: "место, где учатся после школы, чтобы получить высшее образование", uz: "maktabdan keyin oliy ma’lumot olish uchun o‘qiladigan joy" }, tr: { ru: "университет", uz: "universitet" }, ex: "My brother is at university in Samarkand.", exTr: { ru: "Мой брат учится в университете в Самарканде.", uz: "Akam Samarqanddagi universitetda o‘qiydi." } },
          { w: "degree", ipa: "/dɪˈɡriː/", pos: "noun", def: { en: "what you get when you finish university", ru: "то, что получают по окончании университета (диплом, степень)", uz: "universitetni tugatganda olinadigan narsa (diplom, daraja)" }, tr: { ru: "диплом, степень", uz: "diplom, daraja" }, ex: "She has a degree in economics.", exTr: { ru: "У неё диплом по экономике.", uz: "Uning iqtisodiyot bo‘yicha diplomi bor." } },
          { w: "graduate", ipa: "/ˈɡrædʒ.u.eɪt/", pos: "verb", def: { en: "to finish university (or school) successfully", ru: "успешно окончить университет (или школу)", uz: "universitetni (yoki maktabni) muvaffaqiyatli bitirmoq" }, tr: { ru: "окончить (вуз)", uz: "bitirmoq" }, ex: "Anna graduated from university last year.", exTr: { ru: "Анна окончила университет в прошлом году.", uz: "Anna o‘tgan yili universitetni bitirdi." } },
          { w: "study", ipa: "/ˈstʌd.i/", pos: "verb", def: { en: "to spend time learning a subject, often at school or university", ru: "заниматься, изучать предмет, часто в школе или вузе", uz: "fanni o‘rganishga vaqt sarflamoq, ko‘pincha maktab yoki universitetda" }, tr: { ru: "учиться, изучать", uz: "o‘qimoq" }, ex: "I study for two hours every evening.", exTr: { ru: "Я занимаюсь по два часа каждый вечер.", uz: "Men har kuni kechqurun ikki soat dars qilaman." } },
          { w: "teach", ipa: "/tiːtʃ/", pos: "verb", def: { en: "to give knowledge or a skill to other people (past: taught)", ru: "учить других, передавать знания (прошедшее: taught)", uz: "boshqalarga bilim yoki ko‘nikma bermoq (o‘tgan zamon: taught)" }, tr: { ru: "учить, преподавать", uz: "o‘qitmoq, dars bermoq" }, ex: "My grandmother taught me to cook plov.", exTr: { ru: "Бабушка научила меня готовить плов.", uz: "Buvim menga palov damlashni o‘rgatgan." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Timur", voice: "m", text: "Hi, Madina! How was your exam?", tr: { ru: "Привет, Мадина! Как прошёл экзамен?", uz: "Salom, Madina! Imtihoning qanday o‘tdi?" } },
          { who: "Madina", voice: "f", text: "I think I passed! The questions weren't difficult. And you?", tr: { ru: "Думаю, я сдала! Вопросы были несложные. А ты?", uz: "O‘tdim, shekilli! Savollar qiyin emas edi. Sen-chi?" } },
          { who: "Timur", voice: "m", text: "Not great. I took my physics exam yesterday, but I think I failed.", tr: { ru: "Не очень. Вчера я сдавал физику, но, кажется, провалил.", uz: "Unchalik emas. Kecha fizikadan imtihon topshirdim, lekin yiqildim shekilli." } },
          { who: "Madina", voice: "f", text: "Oh no! Can you take it again?", tr: { ru: "Ой, нет! А пересдать можно?", uz: "Voy! Qayta topshirsa bo‘ladimi?" } },
          { who: "Timur", voice: "m", text: "Yes, at the end of term. I need to study more.", tr: { ru: "Да, в конце семестра. Мне нужно больше заниматься.", uz: "Ha, semestr oxirida. Ko‘proq o‘qishim kerak." } },
          { who: "Madina", voice: "f", text: "I can help you. Physics is my favourite subject.", tr: { ru: "Я могу тебе помочь. Физика — мой любимый предмет.", uz: "Men senga yordam bera olaman. Fizika — sevimli fanim." } },
          { who: "Timur", voice: "m", text: "Really? Thanks! Can you teach me on Saturday?", tr: { ru: "Правда? Спасибо! Можешь позаниматься со мной в субботу?", uz: "Rostdanmi? Rahmat! Shanba kuni menga o‘rgatib bera olasanmi?" } },
          { who: "Madina", voice: "f", text: "Sure. But first let's look at the timetable — we've got a lot of homework this week!", tr: { ru: "Конечно. Но сначала посмотрим расписание — на этой неделе у нас много домашки!", uz: "Albatta. Lekin avval dars jadvaliga qaraylik — bu hafta uy vazifamiz juda ko‘p!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I gave my exam yesterday.", right: "I took my exam yesterday.",
            why: { en: "Students take exams. If the result was good: I passed my exam.", ru: "Студент take an exam (сдаёт). Если результат хороший: I passed my exam (сдал).", uz: "Talaba take an exam qiladi (topshiradi). Natija yaxshi bo‘lsa: I passed my exam (o‘tdim)." },
          },
          {
            wrong: "She learned me to cook.", right: "She taught me to cook.",
            why: { en: "The person who gives knowledge teaches. learn is what YOU do: I learned to cook.", ru: "Тот, кто учит другого, — teaches. learn — это то, что делаете ВЫ сами: I learned to cook.", uz: "Boshqani o‘rgatgan odam teach qiladi. learn — o‘zingiz qiladigan ish: I learned to cook." },
          },
          {
            wrong: "We have many homeworks.", right: "We have a lot of homework.",
            why: { en: "homework is uncountable: no -s, and use a lot of / much, not many.", ru: "homework — неисчисляемое: без -s, и с ним a lot of / much, а не many.", uz: "homework sanalmaydi: -s olmaydi, many emas, a lot of / much ishlatiladi." },
          },
          {
            wrong: "I make my homework in the evening.", right: "I do my homework in the evening.",
            why: { en: "We do homework (and do exercises). make is for things you create: make a cake.", ru: "Домашнее задание do (делают). make — когда что-то создают: make a cake.", uz: "Uy vazifasi do qilinadi. make — biror narsa yasalganda: make a cake." },
          },
          {
            wrong: "He graduated university in 2021.", right: "He graduated from university in 2021.",
            why: { en: "In British English we say graduate from + place.", ru: "В британском английском говорят graduate from + учебное заведение.", uz: "Britaniya ingliz tilida graduate from + o‘quv yurti deyiladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-education-e1", kind: "mc", instr: CHOOSE,
          prompt: "Tomorrow I'm going to ___ my English exam. Wish me luck!",
          options: ["give", "take", "make"], answer: 1,
          wrong: {
            0: { en: "Students don't give exams. «Сдавать / topshirmoq» = take.", ru: "Студенты не give экзамены. «Сдавать» = take.", uz: "Talabalar imtihonni give qilmaydi. «Topshirmoq» = take." },
            2: { en: "make an exam is not English for students.", ru: "make an exam о студенте не говорят.", uz: "Talaba haqida make an exam deyilmaydi." },
          },
          hint: { en: "We don't know the result yet.", ru: "Результат ещё неизвестен.", uz: "Natija hali noma’lum." },
          why: { en: "take an exam = do it. pass / fail is the result.", ru: "take an exam — сдавать экзамен. pass / fail — это результат.", uz: "take an exam — imtihon topshirmoq. pass / fail — bu natija." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-education-e2", kind: "mc", instr: CHOOSE,
          prompt: "I got very good marks — I ___ all my exams!",
          options: ["passed", "failed", "gave"], answer: 0,
          hint: { en: "Good marks = good result.", ru: "Хорошие оценки = хороший результат.", uz: "Yaxshi baholar = yaxshi natija." },
          why: { en: "pass = get a good enough result. fail = the opposite.", ru: "pass — сдать успешно. fail — наоборот, провалить.", uz: "pass — muvaffaqiyatli o‘tmoq. fail — aksincha, yiqilmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-education-e3", kind: "match",
          instr: { en: "Match the word with its meaning.", ru: "Соедините слово с его значением.", uz: "So‘zni uning ma’nosi bilan moslang." },
          pairs: [
            { en: "subject", m: { en: "maths, history, biology…", ru: "математика, история, биология…", uz: "matematika, tarix, biologiya…" } },
            { en: "timetable", m: { en: "a list of lessons and times", ru: "список уроков и времени", uz: "darslar va vaqtlar ro‘yxati" } },
            { en: "term", m: { en: "one part of the school year", ru: "часть учебного года", uz: "o‘quv yilining bir qismi" } },
            { en: "degree", m: { en: "what you get at the end of university", ru: "то, что получают в конце университета", uz: "universitet oxirida olinadigan narsa" } },
            { en: "graduate", m: { en: "finish university successfully", ru: "успешно окончить университет", uz: "universitetni muvaffaqiyatli bitirmoq" } },
          ],
          hint: { en: "Use the vocabulary list if you need it.", ru: "Если нужно, посмотрите список слов.", uz: "Kerak bo‘lsa, so‘zlar ro‘yxatiga qarang." },
          why: { en: "subject = предмет / fan · timetable = расписание / jadval · term = семестр / semestr · degree = диплом / diplom · graduate = окончить / bitirmoq.", ru: "subject — предмет · timetable — расписание · term — четверть, семестр · degree — диплом · graduate — окончить вуз.", uz: "subject — fan · timetable — dars jadvali · term — chorak, semestr · degree — diplom · graduate — bitirmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-education-e4", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "We have a lot of ___ tonight: maths exercises and a history essay.",
          answer: ["homework"],
          tr: { ru: "Сегодня вечером у нас много домашнего задания: упражнения по математике и сочинение по истории.", uz: "Bugun kechqurun uy vazifamiz ko‘p: matematikadan mashqlar va tarixdan insho." },
          hint: { en: "School work you do at home. No -s!", ru: "Школьное задание на дом. Без -s!", uz: "Uyda bajariladigan maktab vazifasi. -s siz!" },
          why: { en: "a lot of homework — homework is uncountable, so it never takes -s.", ru: "a lot of homework — homework неисчисляемое, -s не бывает.", uz: "a lot of homework — homework sanalmaydi, hech qachon -s olmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-education-e5", kind: "fix", instr: FIX,
          sentence: "We have a lot of homeworks today.", at: 5, answer: ["homework"],
          hint: { en: "Is homework countable?", ru: "homework исчисляемое?", uz: "homework sanaladimi?" },
          why: { en: "homework is uncountable: a lot of homework.", ru: "homework неисчисляемое: a lot of homework.", uz: "homework sanalmaydi: a lot of homework." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-education-e6", kind: "fix", instr: FIX,
          sentence: "Mrs Rakhimova learned us English at school.", at: 2, answer: ["taught"],
          hint: { en: "The teacher gives the knowledge. Past form!", ru: "Учитель даёт знания. Нужна форма прошедшего времени!", uz: "O‘qituvchi bilim beradi. O‘tgan zamon shakli kerak!" },
          why: { en: "teach → taught: Mrs Rakhimova taught us English. The students learned.", ru: "teach → taught: Mrs Rakhimova taught us English. А ученики learned.", uz: "teach → taught: Mrs Rakhimova taught us English. O‘quvchilar esa learned." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-education-e7", kind: "mc", instr: CHOOSE,
          prompt: "My sister is a student. She ___ medicine at university in Samarkand.",
          options: ["teaches", "studies", "learns"], answer: 1,
          wrong: {
            0: { en: "She is a student, not a teacher.", ru: "Она студентка, а не преподаватель.", uz: "U o‘qituvchi emas, talaba." },
            2: { en: "For a subject at university, we say study, not learn.", ru: "О предмете в университете говорят study, а не learn.", uz: "Universitetdagi fan haqida learn emas, study deyiladi." },
          },
          hint: { en: "A subject at university.", ru: "Предмет в университете.", uz: "Universitetdagi fan." },
          why: { en: "study + subject at university: She studies medicine.", ru: "study + предмет в вузе: She studies medicine — учится на врача.", uz: "study + universitetdagi fan: She studies medicine — tibbiyotda o‘qiydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-education-e8", kind: "fill",
          instr: { en: "Write learn, study or teach.", ru: "Впишите learn, study или teach.", uz: "learn, study yoki teach ni yozing." },
          prompt: "I want to ___ to play the guitar this year.",
          answer: ["learn"],
          tr: { ru: "В этом году я хочу научиться играть на гитаре.", uz: "Bu yil gitara chalishni o‘rganmoqchiman." },
          hint: { en: "A new skill: … to + verb.", ru: "Новый навык: … to + глагол.", uz: "Yangi ko‘nikma: … to + fe’l." },
          why: { en: "learn to + verb = get a new skill: learn to play the guitar.", ru: "learn to + глагол — научиться: learn to play the guitar.", uz: "learn to + fe’l — o‘rganmoq: learn to play the guitar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-education-e9", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I took my driving test last week.", "I gave my exam yesterday.", "She failed her maths exam, so she must take it again.", "I made my homework.", "He graduated from university in 2022."],
          answer: [0, 2, 4],
          hint: { en: "Check the verbs with exam and homework.", ru: "Проверьте глаголы с exam и homework.", uz: "exam va homework bilan kelgan fe’llarni tekshiring." },
          why: { en: "Correct: took my test · failed … take it again · graduated from. Wrong: «gave my exam» (took) and «made my homework» (did).", ru: "Верно: took my test · failed … take it again · graduated from. Неверно: «gave my exam» (нужно took) и «made my homework» (нужно did).", uz: "To‘g‘ri: took my test · failed … take it again · graduated from. Xato: «gave my exam» (took kerak) va «made my homework» (did kerak)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-education-e10", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "What ___ did you get in the test? — A five, the best!",
          answer: ["mark", "grade"],
          tr: { ru: "Какую оценку ты получил за тест? — Пятёрку, лучшую!", uz: "Testdan qanday baho olding? — Besh, eng yaxshisi!" },
          hint: { en: "The number that shows how good your work is.", ru: "Цифра, которая показывает, насколько хороша работа.", uz: "Ishingiz qanchalik yaxshi ekanini ko‘rsatadigan raqam." },
          why: { en: "mark (British) or grade (American) = оценка / baho.", ru: "mark (брит.) или grade (амер.) — оценка.", uz: "mark (Brit.) yoki grade (Amer.) — baho." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-education-e11", kind: "mc", instr: CHOOSE,
          prompt: "Look at the ___. What lesson do we have after maths?",
          options: ["timetable", "term", "degree"], answer: 0,
          hint: { en: "The list of lessons and times.", ru: "Список уроков и времени.", uz: "Darslar va vaqtlar ro‘yxati." },
          why: { en: "The timetable shows which lessons you have and when.", ru: "Timetable — расписание: какие уроки и когда.", uz: "Timetable — dars jadvali: qaysi darslar va qachon." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-education-e12", kind: "order", instr: ORDER_Q,
          words: ["What", "subjects", "do", "you", "study?"], extra: ["learn"],
          tr: { ru: "Какие предметы ты изучаешь?", uz: "Qaysi fanlarni o‘qiysan?" },
          hint: { en: "What + noun + do + you + verb?", ru: "What + существительное + do + you + глагол?", uz: "What + ot + do + you + fe’l?" },
          why: { en: "What subjects do you study? — subjects go with study.", ru: "What subjects do you study? — с предметами употребляется study.", uz: "What subjects do you study? — fanlar bilan study ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-education-e13", kind: "order", instr: ORDER_Q,
          words: ["When", "did", "she", "graduate", "from", "university?"], extra: ["graduated"],
          tr: { ru: "Когда она окончила университет?", uz: "U universitetni qachon bitirgan?" },
          hint: { en: "After did, the verb has no -ed.", ru: "После did глагол без -ed.", uz: "did dan keyin fe’l -ed siz bo‘ladi." },
          why: { en: "When did she graduate from university? — did + base verb, and graduate from.", ru: "When did she graduate from university? — did + начальная форма, и graduate from.", uz: "When did she graduate from university? — did + fe’lning asosiy shakli va graduate from." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-education-e14", kind: "listen", instr: LISTEN,
          say: "Our new term starts on the first of September. The exams are in December and in May.",
          prompt: "When are the exams?",
          options: ["In September and December", "In December and May", "In May and June"], answer: 1,
          wrong: {
            0: { en: "September is when the term starts, not the exams.", ru: "В сентябре начинается семестр, а не экзамены.", uz: "Sentabrda semestr boshlanadi, imtihonlar emas." },
          },
          hint: { en: "Listen after «The exams are…».", ru: "Слушайте после «The exams are…».", uz: "«The exams are…» dan keyingi qismga quloq soling." },
          why: { en: "«The exams are in December and in May.» September is the start of the term.", ru: "«The exams are in December and in May.» Сентябрь — начало семестра.", uz: "«The exams are in December and in May.» Sentabr — semestr boshlanishi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-education-e15", kind: "listen", instr: LISTEN,
          say: "I failed my chemistry exam, so I have to take it again next week.",
          prompt: "What is true?",
          options: ["The speaker passed chemistry.", "The speaker will take the exam again.", "The speaker teaches chemistry."], answer: 1,
          hint: { en: "failed = didn't pass.", ru: "failed = не сдал.", uz: "failed = o‘ta olmadi." },
          why: { en: "The speaker failed, so they have to take the exam again next week.", ru: "Говорящий не сдал экзамен, поэтому на следующей неделе пересдаёт.", uz: "Gapiruvchi imtihondan yiqildi, shuning uchun keyingi hafta qayta topshiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-education-e16", kind: "dict", instr: DICT,
          say: "We have a lot of homework this term.",
          answer: ["We have a lot of homework this term."],
          hint: { en: "Eight words. homework has no -s.", ru: "Восемь слов. homework без -s.", uz: "Sakkiz so‘z. homework -s siz." },
          why: { en: "We have a lot of homework this term. — homework is uncountable.", ru: "We have a lot of homework this term. — homework неисчисляемое.", uz: "We have a lot of homework this term. — homework sanalmaydi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat each sentence. Then say two true sentences about your own studies.",
          ru: "Послушайте и повторите каждое предложение. Затем скажите два правдивых предложения о своей учёбе.",
          uz: "Har bir gapni tinglang va takrorlang. Keyin o‘qishingiz haqida ikkita haqiqiy gap ayting.",
        },
        lines: [
          { voice: "f", text: "I'm taking my English exam next week.", tr: { ru: "На следующей неделе я сдаю экзамен по английскому.", uz: "Keyingi hafta ingliz tilidan imtihon topshiraman." } },
          { voice: "m", text: "I hope I pass.", tr: { ru: "Надеюсь, я сдам.", uz: "Umid qilamanki, o‘taman." } },
          { voice: "f2", text: "My favourite subject is biology.", tr: { ru: "Мой любимый предмет — биология.", uz: "Sevimli fanim — biologiya." } },
          { voice: "m2", text: "We have a lot of homework this term.", tr: { ru: "В этом семестре у нас много домашнего задания.", uz: "Bu semestrda uy vazifamiz ko‘p." } },
          { voice: "f", text: "My brother studies law at university.", tr: { ru: "Мой брат учится на юридическом в университете.", uz: "Akam universitetda huquqshunoslikda o‘qiydi." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write about your school or university (50–80 words). What subjects do you study? Which is your favourite? Do you have a lot of homework? When are your exams, and what would you like to study in the future?",
          ru: "Напишите о своей школе или университете (50–80 слов). Какие предметы вы изучаете? Какой любимый? Много ли домашнего задания? Когда экзамены и что вы хотели бы изучать в будущем?",
          uz: "Maktabingiz yoki universitetingiz haqida yozing (50–80 so‘z). Qaysi fanlarni o‘qiysiz? Qaysi biri sevimli? Uy vazifasi ko‘pmi? Imtihonlar qachon va kelajakda nimani o‘qimoqchisiz?",
        },
        tips: [
          { en: "Use take / pass / fail with exams, and do with homework.", ru: "С экзаменами используйте take / pass / fail, с домашним заданием — do.", uz: "Imtihonlar bilan take / pass / fail, uy vazifasi bilan do ishlating." },
          { en: "homework has no -s: a lot of homework.", ru: "homework без -s: a lot of homework.", uz: "homework -s olmaydi: a lot of homework." },
          { en: "Check learn / study / teach: who gives knowledge, who gets it?", ru: "Проверьте learn / study / teach: кто даёт знания, кто получает?", uz: "learn / study / teach ni tekshiring: kim bilim beradi, kim oladi?" },
        ],
        model: "I'm in my last year at school in Bukhara. This term we study eight subjects, and my favourite is chemistry because our teacher explains everything very well. We have a lot of homework, so I usually study for three hours every evening. In June I'm taking my final exams. I hope I pass them with good marks, because I'd like to study medicine at university and get a degree in Tashkent.",
        modelTr: {
          ru: "Я в выпускном классе школы в Бухаре. В этой четверти у нас восемь предметов, и мой любимый — химия, потому что наш учитель очень хорошо всё объясняет. У нас много домашнего задания, поэтому я обычно занимаюсь по три часа каждый вечер. В июне я сдаю выпускные экзамены. Надеюсь сдать их на хорошие оценки, потому что я хотел бы учиться на врача в университете и получить диплом в Ташкенте.",
          uz: "Men Buxorodagi maktabda bitiruvchi sinfdaman. Bu chorakda sakkizta fan o‘qiymiz, sevimlim esa kimyo, chunki o‘qituvchimiz hamma narsani juda yaxshi tushuntiradi. Uy vazifamiz ko‘p, shuning uchun odatda har kuni kechqurun uch soat dars qilaman. Iyun oyida bitiruv imtihonlarini topshiraman. Ulardan yaxshi baholar bilan o‘tishga umid qilaman, chunki universitetda tibbiyotda o‘qib, Toshkentda diplom olmoqchiman.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-education-q1", kind: "mc", instr: CHOOSE,
        prompt: "Did you ___ the exam? — Yes, I got ninety-two per cent!",
        options: ["pass", "give", "learn"], answer: 0,
        hint: { en: "92% is a good result.", ru: "92% — хороший результат.", uz: "92% — yaxshi natija." },
        why: { en: "pass = get a good enough result: Did you pass the exam?", ru: "pass — сдать успешно: Did you pass the exam?", uz: "pass — muvaffaqiyatli o‘tmoq: Did you pass the exam?" },
      },
      {
        id: "a2-education-q2", kind: "fill",
        instr: { en: "Write one verb.", ru: "Впишите один глагол.", uz: "Bitta fe’l yozing." },
        prompt: "Can you ___ me how to use this program? I don't understand it.",
        answer: ["teach", "show"],
        hint: { en: "Give knowledge to someone (not learn!).", ru: "Передать знания кому-то (не learn!).", uz: "Kimgadir bilim bermoq (learn emas!)." },
        why: { en: "teach + person: Can you teach me…? We never say «learn me».", ru: "teach + кого: Can you teach me…? «learn me» не говорят.", uz: "teach + kimga: Can you teach me…? «learn me» deyilmaydi." },
      },
      {
        id: "a2-education-q3", kind: "fix", instr: FIX,
        sentence: "I need to make my homework now.", at: 3, answer: ["do", "finish", "start"],
        hint: { en: "Which verb goes with homework?", ru: "Какой глагол сочетается с homework?", uz: "homework bilan qaysi fe’l ishlatiladi?" },
        why: { en: "We do homework: I need to do my homework now.", ru: "Домашнее задание do: I need to do my homework now.", uz: "Uy vazifasi do qilinadi: I need to do my homework now." },
      },
      {
        id: "a2-education-q4", kind: "mc", instr: CHOOSE,
        prompt: "She has a ___ in economics from a university in Moscow.",
        options: ["degree", "mark", "subject"], answer: 0,
        hint: { en: "What you get at the end of university.", ru: "То, что получают в конце университета.", uz: "Universitet oxirida olinadigan narsa." },
        why: { en: "a degree in + subject = диплом / diplom.", ru: "a degree in + предмет — диплом по…", uz: "a degree in + fan — …bo‘yicha diplom." },
      },
      {
        id: "a2-education-q5", kind: "order", instr: ORDER_Q,
        words: ["How", "many", "subjects", "do", "you", "have?"], extra: ["much"],
        tr: { ru: "Сколько у тебя предметов?", uz: "Nechta faning bor?" },
        hint: { en: "subjects are countable: How many…?", ru: "subjects исчисляемые: How many…?", uz: "subjects sanaladi: How many…?" },
        why: { en: "How many + plural noun + do you have? — How many subjects do you have?", ru: "How many + существительное во мн. ч. + do you have? — How many subjects do you have?", uz: "How many + ko‘plikdagi ot + do you have? — How many subjects do you have?" },
      },
    ],
  },
  {
    id: "a2-gerund-inf", level: "a2", unit: "a2-u13", title: "enjoy doing or want to do?",
    mins: 20, skills: ["grammar", "speaking", "writing"],
    goal: {
      en: "You will be able to join two verbs correctly: verb + -ing after enjoy, finish, mind, avoid, practise and keep; verb + to after want, decide, hope, plan, learn, need and would like; and both forms after like, love and hate.",
      ru: "Вы научитесь правильно соединять два глагола: глагол + -ing после enjoy, finish, mind, avoid, practise и keep; глагол + to после want, decide, hope, plan, learn, need и would like; и обе формы после like, love и hate.",
      uz: "Siz ikki fe’lni to‘g‘ri bog‘lashni o‘rganasiz: enjoy, finish, mind, avoid, practise va keep dan keyin fe’l + -ing; want, decide, hope, plan, learn, need va would like dan keyin fe’l + to; like, love va hate dan keyin esa ikkala shakl ham.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Verb + -ing: enjoy swimming", ru: "Глагол + -ing: enjoy swimming", uz: "Fe’l + -ing: enjoy swimming" },
        body: {
          en: "When two verbs come together, the first verb decides the form of the second. After these verbs the second verb takes -ing: enjoy, finish, mind, avoid, practise, keep. I enjoy swimming. Have you finished writing? Do you mind waiting? (= Is it a problem for you to wait?) Try to avoid eating late. I practise speaking every day. Keep trying! These verbs are common at A2, so learn them as a group. Spelling: write → writing (drop -e), swim → swimming, get → getting (double the last letter), study → studying (keep -y).",
          ru: "Когда два глагола стоят рядом, первый определяет форму второго. После этих глаголов второй глагол получает -ing: enjoy (получать удовольствие), finish (закончить), mind (возражать), avoid (избегать), practise (тренироваться), keep (продолжать). I enjoy swimming — я люблю плавать. Have you finished writing? — ты закончил писать? Do you mind waiting? — вы не против подождать? Try to avoid eating late — старайся не есть поздно. I practise speaking every day. Keep trying! — продолжай пытаться! По-русски тут был бы инфинитив, а в английском — -ing. Учите эти глаголы группой. Правописание: write → writing (-e выпадает), swim → swimming, get → getting (последняя согласная удваивается), study → studying (-y остаётся).",
          uz: "Ikki fe’l yonma-yon kelganda, birinchisi ikkinchisining shaklini belgilaydi. Quyidagi fe’llardan keyin ikkinchi fe’l -ing oladi: enjoy (zavqlanmoq), finish (tugatmoq), mind (qarshi bo‘lmoq), avoid (qochmoq, saqlanmoq), practise (mashq qilmoq), keep (davom ettirmoq). I enjoy swimming — suzishni yaxshi ko‘raman. Have you finished writing? — yozib bo‘ldingmi? Do you mind waiting? — kutib tursangiz maylimi? Try to avoid eating late — kech ovqatlanmaslikka harakat qil. I practise speaking every day. Keep trying! — harakatdan to‘xtama! Bu fe’llarni guruh qilib yodlang. Imlo: write → writing (-e tushadi), swim → swimming, get → getting (oxirgi undosh ikkilanadi), study → studying (-y qoladi).",
        },
        rules: [
          { en: "enjoy / finish / mind / avoid / practise / keep + verb-ing", ru: "enjoy / finish / mind / avoid / practise / keep + глагол-ing", uz: "enjoy / finish / mind / avoid / practise / keep + fe’l-ing" },
          { en: "Do you mind + -ing? = a polite request. Answer «No, not at all» = «OK, I'll do it».", ru: "Do you mind + -ing? — вежливая просьба. Ответ «No, not at all» значит «Нет, не против — сделаю».", uz: "Do you mind + -ing? — xushmuomala iltimos. «No, not at all» javobi «Yo‘q, qarshi emasman — qilaman» degani." },
          { en: "Not: enjoy to swim ✗ · finish to write ✗ · keep to try ✗", ru: "Не говорят: enjoy to swim ✗ · finish to write ✗ · keep to try ✗", uz: "Bunday demaymiz: enjoy to swim ✗ · finish to write ✗ · keep to try ✗" },
        ],
        pattern: "enjoy · finish · mind · avoid · practise · keep + -ing",
      },
      {
        t: "explain",
        head: { en: "Verb + to: want to go", ru: "Глагол + to: want to go", uz: "Fe’l + to: want to go" },
        body: {
          en: "After these verbs we use to + the base verb: want, decide, hope, plan, learn, need, would like. I want to go home. She decided to study abroad. We hope to see you soon. I'm planning to visit Samarkand. He's learning to drive. You need to rest. I'd like to order, please. Don't forget to! «I want go» is a very common mistake: in Russian «хочу пойти» and Uzbek «bormoqchiman» there is no extra word, but English needs to. Also, after to the verb has no -ing and no -s: want to going ✗, decided to studies ✗. For the negative, put not before to: I decided not to go.",
          ru: "После этих глаголов используется to + начальная форма глагола: want (хотеть), decide (решить), hope (надеяться), plan (планировать), learn (учиться), need (нуждаться, нужно), would like (хотел бы). I want to go home. She decided to study abroad. We hope to see you soon. I'm planning to visit Samarkand. He's learning to drive. You need to rest. I'd like to order, please. Не забывайте to! «I want go» — очень частая ошибка: в русском «хочу пойти» лишнего слова нет, а в английском to обязательно. После to глагол без -ing и без -s: want to going ✗, decided to studies ✗. Отрицание — not перед to: I decided not to go (я решил не идти).",
          uz: "Quyidagi fe’llardan keyin to + fe’lning asosiy shakli ishlatiladi: want (xohlamoq), decide (qaror qilmoq), hope (umid qilmoq), plan (rejalashtirmoq), learn (o‘rganmoq), need (kerak bo‘lmoq), would like (…moqchi edim). I want to go home. She decided to study abroad. We hope to see you soon. I'm planning to visit Samarkand. He's learning to drive. You need to rest. I'd like to order, please. to ni unutmang! «I want go» — juda ko‘p uchraydigan xato: o‘zbekcha «bormoqchiman» da qo‘shimcha so‘z yo‘q, inglizchada esa to shart. to dan keyin fe’l -ing ham, -s ham olmaydi: want to going ✗, decided to studies ✗. Inkor uchun not ni to dan oldin qo‘ying: I decided not to go (bormaslikka qaror qildim).",
        },
        rules: [
          { en: "want / decide / hope / plan / learn / need / would like + to + base verb", ru: "want / decide / hope / plan / learn / need / would like + to + начальная форма", uz: "want / decide / hope / plan / learn / need / would like + to + asosiy shakl" },
          { en: "Not: I want go ✗ · I need study ✗ · I'd like going ✗", ru: "Не говорят: I want go ✗ · I need study ✗ · I'd like going ✗", uz: "Bunday demaymiz: I want go ✗ · I need study ✗ · I'd like going ✗" },
          { en: "Negative: decide not to + verb · hope not to + verb.", ru: "Отрицание: decide not to + глагол · hope not to + глагол.", uz: "Inkor: decide not to + fe’l · hope not to + fe’l." },
        ],
        pattern: "want · decide · hope · plan · learn · need · would like + to + verb",
      },
      {
        t: "explain",
        head: { en: "like, love, hate: both are OK", ru: "like, love, hate: можно и так, и так", uz: "like, love, hate: ikkalasi ham to‘g‘ri" },
        body: {
          en: "After like, love and hate you can use -ing or to, and the meaning is almost the same: I love cooking = I love to cook. I hate getting up early = I hate to get up early. But would like (= want, politely) always takes to: I'd like to go now, NOT «I'd like going». Compare: I like swimming (in general, always) and I'd like to swim (now, or one time in the future).",
          ru: "После like, love и hate можно использовать и -ing, и to — смысл почти не меняется: I love cooking = I love to cook (обожаю готовить). I hate getting up early = I hate to get up early (терпеть не могу рано вставать). Но would like (вежливое «хотел бы») — всегда с to: I'd like to go now, а НЕ «I'd like going». Сравните: I like swimming — мне нравится плавать (вообще, всегда) и I'd like to swim — я бы хотел поплавать (сейчас или один раз).",
          uz: "like, love va hate dan keyin -ing ham, to ham ishlatish mumkin, ma’no deyarli o‘zgarmaydi: I love cooking = I love to cook (ovqat pishirishni juda yaxshi ko‘raman). I hate getting up early = I hate to get up early (erta turishni yomon ko‘raman). Lekin would like (xushmuomala «…moqchi edim») doim to bilan keladi: I'd like to go now, «I'd like going» — XATO. Solishtiring: I like swimming — suzishni yaxshi ko‘raman (umuman, doim) va I'd like to swim — suzmoqchi edim (hozir yoki bir marta).",
        },
        rules: [
          { en: "like / love / hate + -ing or to: I like reading. = I like to read.", ru: "like / love / hate + -ing или to: I like reading. = I like to read.", uz: "like / love / hate + -ing yoki to: I like reading. = I like to read." },
          { en: "would like / 'd like + to ONLY: Would you like to come?", ru: "would like / 'd like — ТОЛЬКО с to: Would you like to come?", uz: "would like / 'd like — FAQAT to bilan: Would you like to come?" },
        ],
        pattern: "like / love / hate + -ing = + to · would like + to only",
      },
      {
        t: "examples",
        items: [
          { en: "I enjoy reading books in English.", tr: { ru: "Мне нравится читать книги на английском.", uz: "Ingliz tilida kitob o‘qishni yaxshi ko‘raman." }, hl: "enjoy reading" },
          { en: "Have you finished writing your essay?", tr: { ru: "Ты закончил писать сочинение?", uz: "Inshoingni yozib bo‘ldingmi?" }, hl: "finished writing" },
          {
            en: "Do you mind opening the window?", tr: { ru: "Вы не против открыть окно? (Не могли бы вы открыть окно?)", uz: "Derazani ochib qo‘ysangiz maylimi?" }, hl: "mind opening",
            note: { en: "A polite request. «No, not at all» means «Yes, I'll do it».", ru: "Вежливая просьба. Ответ «No, not at all» означает «Конечно, сделаю».", uz: "Xushmuomala iltimos. «No, not at all» javobi «Albatta, qilaman» degani." },
          },
          { en: "Doctors say we should avoid using phones before bed.", tr: { ru: "Врачи говорят, что перед сном нужно избегать телефона.", uz: "Shifokorlar uxlashdan oldin telefondan foydalanmaslik kerak deyishadi." }, hl: "avoid using" },
          {
            en: "I practise speaking English every day.", tr: { ru: "Я каждый день тренируюсь говорить по-английски.", uz: "Har kuni ingliz tilida gapirishni mashq qilaman." }, hl: "practise speaking",
            note: { en: "British spelling: practise (verb), practice (noun).", ru: "Британское написание: practise — глагол, practice — существительное.", uz: "Britancha imlo: practise — fe’l, practice — ot." },
          },
          { en: "Keep trying! You can do it.", tr: { ru: "Не сдавайся! У тебя получится.", uz: "Harakatdan to‘xtama! Sen uddalaysan." }, hl: "Keep trying" },
          { en: "I want to be a doctor.", tr: { ru: "Я хочу быть врачом.", uz: "Men shifokor bo‘lishni xohlayman." }, hl: "want to be" },
          { en: "Aziz decided to study in Korea.", tr: { ru: "Азиз решил учиться в Корее.", uz: "Aziz Koreyada o‘qishga qaror qildi." }, hl: "decided to study" },
          { en: "We hope to see you again soon.", tr: { ru: "Надеемся скоро увидеть вас снова.", uz: "Sizni tez orada yana ko‘rishga umid qilamiz." }, hl: "hope to see" },
          { en: "My little brother is learning to swim.", tr: { ru: "Мой младший брат учится плавать.", uz: "Ukam suzishni o‘rganyapti." }, hl: "learning to swim" },
          {
            en: "Would you like to come with us?", tr: { ru: "Не хочешь пойти с нами?", uz: "Biz bilan borishni xohlaysanmi?" }, hl: "Would you like to come",
            note: { en: "would like + to, never + -ing.", ru: "would like + to, никогда не + -ing.", uz: "would like + to, hech qachon + -ing emas." },
          },
          { en: "I love cooking, but I hate washing the dishes.", tr: { ru: "Я обожаю готовить, но терпеть не могу мыть посуду.", uz: "Ovqat pishirishni yaxshi ko‘raman, lekin idish yuvishni yomon ko‘raman." }, hl: "hate washing" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "enjoy", ipa: "/ɪnˈdʒɔɪ/", pos: "verb (+ -ing)", def: { en: "to like doing something and feel happy", ru: "получать удовольствие от чего-то", uz: "biror ishdan zavq olmoq" }, tr: { ru: "наслаждаться, любить", uz: "zavqlanmoq" }, ex: "Do you enjoy playing chess?", exTr: { ru: "Тебе нравится играть в шахматы?", uz: "Shaxmat o‘ynash senga yoqadimi?" } },
          { w: "finish", ipa: "/ˈfɪn.ɪʃ/", pos: "verb (+ -ing)", def: { en: "to stop because the work is done", ru: "закончить, потому что работа сделана", uz: "ish bitgani uchun to‘xtatmoq" }, tr: { ru: "закончить", uz: "tugatmoq" }, ex: "I finished cleaning my room at six.", exTr: { ru: "Я закончил убирать комнату в шесть.", uz: "Xonamni yig‘ishtirishni soat oltida tugatdim." } },
          { w: "mind", ipa: "/maɪnd/", pos: "verb (+ -ing)", def: { en: "to feel unhappy or have a problem with something (often in questions and negatives)", ru: "возражать, быть против (обычно в вопросах и отрицаниях)", uz: "qarshi bo‘lmoq, norozi bo‘lmoq (ko‘pincha so‘roq va inkor gaplarda)" }, tr: { ru: "возражать", uz: "qarshi bo‘lmoq" }, ex: "I don't mind working at weekends.", exTr: { ru: "Я не против работать по выходным.", uz: "Dam olish kunlari ishlashga qarshi emasman." } },
          { w: "avoid", ipa: "/əˈvɔɪd/", pos: "verb (+ -ing)", def: { en: "to try not to do something", ru: "стараться не делать чего-то", uz: "biror ishni qilmaslikka harakat qilmoq" }, tr: { ru: "избегать", uz: "qochmoq, saqlanmoq" }, ex: "I avoid drinking coffee in the evening.", exTr: { ru: "Я стараюсь не пить кофе вечером.", uz: "Kechqurun kofe ichmaslikka harakat qilaman." } },
          { w: "practise", ipa: "/ˈpræk.tɪs/", pos: "verb (+ -ing)", def: { en: "to do something again and again to get better", ru: "делать что-то много раз, чтобы стать лучше", uz: "yaxshilanish uchun biror ishni qayta-qayta qilmoq" }, tr: { ru: "тренироваться", uz: "mashq qilmoq" }, ex: "She practises playing the piano every evening.", exTr: { ru: "Она каждый вечер занимается на пианино.", uz: "U har kuni kechqurun pianino chalishni mashq qiladi." } },
          { w: "keep", ipa: "/kiːp/", pos: "verb (+ -ing)", def: { en: "to continue doing something", ru: "продолжать делать что-то", uz: "biror ishni davom ettirmoq" }, tr: { ru: "продолжать", uz: "davom ettirmoq" }, ex: "He keeps forgetting my name!", exTr: { ru: "Он постоянно забывает моё имя!", uz: "U ismimni yana va yana unutadi!" } },
          { w: "want", ipa: "/wɒnt/", pos: "verb (+ to)", def: { en: "to wish to have or do something", ru: "желать иметь или делать что-то", uz: "biror narsaga ega bo‘lish yoki uni qilishni istamoq" }, tr: { ru: "хотеть", uz: "xohlamoq" }, ex: "I want to buy a new laptop.", exTr: { ru: "Я хочу купить новый ноутбук.", uz: "Yangi noutbuk sotib olmoqchiman." } },
          { w: "decide", ipa: "/dɪˈsaɪd/", pos: "verb (+ to)", def: { en: "to choose what to do after thinking", ru: "выбрать, что делать, после размышлений", uz: "o‘ylab ko‘rgach, nima qilishni tanlamoq" }, tr: { ru: "решить", uz: "qaror qilmoq" }, ex: "We decided to take the train.", exTr: { ru: "Мы решили поехать на поезде.", uz: "Poyezdda borishga qaror qildik." } },
          { w: "hope", ipa: "/həʊp/", pos: "verb (+ to)", def: { en: "to want something to happen and think it is possible", ru: "хотеть, чтобы что-то случилось, и верить, что это возможно", uz: "biror narsa bo‘lishini istab, buni mumkin deb o‘ylamoq" }, tr: { ru: "надеяться", uz: "umid qilmoq" }, ex: "I hope to pass all my exams.", exTr: { ru: "Я надеюсь сдать все экзамены.", uz: "Barcha imtihonlardan o‘tishga umid qilaman." } },
          { w: "plan", ipa: "/plæn/", pos: "verb (+ to)", def: { en: "to think about and decide what you will do", ru: "заранее обдумать и решить, что будешь делать", uz: "nima qilishni oldindan o‘ylab, hal qilmoq" }, tr: { ru: "планировать", uz: "rejalashtirmoq" }, ex: "They're planning to open a café.", exTr: { ru: "Они планируют открыть кафе.", uz: "Ular kafe ochishni rejalashtirishyapti." } },
          { w: "need", ipa: "/niːd/", pos: "verb (+ to)", def: { en: "to have to do something; it is necessary", ru: "нужно, необходимо что-то сделать", uz: "biror ishni qilish kerak, zarur" }, tr: { ru: "нуждаться, нужно", uz: "kerak bo‘lmoq" }, ex: "You need to sleep more.", exTr: { ru: "Тебе нужно больше спать.", uz: "Ko‘proq uxlashing kerak." } },
          { w: "would like", ipa: "/wʊd ˈlaɪk/", pos: "phrase (+ to)", def: { en: "a polite way to say want ('d like)", ru: "вежливое «хотел бы» (сокращённо 'd like)", uz: "want ning xushmuomala shakli — «…moqchi edim» ('d like)" }, tr: { ru: "хотел бы", uz: "…moqchi edim" }, ex: "I'd like to ask a question.", exTr: { ru: "Я бы хотел задать вопрос.", uz: "Bir savol bermoqchi edim." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Anna", voice: "f", text: "What are you planning to do this summer, Sardor?", tr: { ru: "Что ты планируешь делать этим летом, Сардор?", uz: "Bu yoz nima qilishni rejalashtiryapsan, Sardor?" } },
          { who: "Sardor", voice: "m", text: "I want to find a part-time job. I need to save money for university.", tr: { ru: "Хочу найти подработку. Мне нужно накопить денег на университет.", uz: "Yarim stavkali ish topmoqchiman. Universitet uchun pul yig‘ishim kerak." } },
          { who: "Anna", voice: "f", text: "Good idea. What kind of job?", tr: { ru: "Хорошая идея. А какую работу?", uz: "Yaxshi fikr. Qanaqa ish?" } },
          { who: "Sardor", voice: "m", text: "I enjoy working with children, so I hope to work at a summer camp. And you?", tr: { ru: "Мне нравится работать с детьми, поэтому надеюсь поработать в летнем лагере. А ты?", uz: "Bolalar bilan ishlashni yaxshi ko‘raman, shuning uchun yozgi oromgohda ishlashga umid qilaman. Sen-chi?" } },
          { who: "Anna", voice: "f", text: "I've decided to take an English course in Tashkent. I'd like to improve my speaking.", tr: { ru: "Я решила пойти на курсы английского в Ташкенте. Хочу улучшить разговорную речь.", uz: "Toshkentda ingliz tili kursiga borishga qaror qildim. Gapirishimni yaxshilamoqchiman." } },
          { who: "Sardor", voice: "m", text: "Do you enjoy studying in the summer?", tr: { ru: "Тебе нравится учиться летом?", uz: "Yozda o‘qish senga yoqadimi?" } },
          { who: "Anna", voice: "f", text: "Not really! I hate getting up early. But I need to pass my exam in September.", tr: { ru: "Не очень! Терпеть не могу рано вставать. Но мне нужно сдать экзамен в сентябре.", uz: "Unchalik emas! Erta turishni yomon ko‘raman. Lekin sentabrda imtihondan o‘tishim kerak." } },
          { who: "Sardor", voice: "m", text: "Then keep practising! You can do it.", tr: { ru: "Тогда продолжай заниматься! У тебя получится.", uz: "Unda mashq qilishda davom et! Sen uddalaysan." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I want go home.", right: "I want to go home.",
            why: { en: "want + to + verb. Russian «хочу пойти» and Uzbek «bormoqchiman» have no extra word, but English needs to.", ru: "want + to + глагол. В русском «хочу пойти» лишнего слова нет, но в английском to обязательно.", uz: "want + to + fe’l. O‘zbekcha «bormoqchiman» da qo‘shimcha so‘z yo‘q, lekin inglizchada to shart." },
          },
          {
            wrong: "I enjoy to swim in the sea.", right: "I enjoy swimming in the sea.",
            why: { en: "enjoy is always followed by -ing, never by to.", ru: "После enjoy всегда -ing, никогда не to.", uz: "enjoy dan keyin doim -ing keladi, hech qachon to emas." },
          },
          {
            wrong: "Would you like going to the cinema?", right: "Would you like to go to the cinema?",
            why: { en: "would like takes to + verb. Only like (without would) can take -ing.", ru: "would like — только с to + глагол. -ing возможно лишь после like без would.", uz: "would like faqat to + fe’l bilan keladi. -ing faqat would siz like dan keyin bo‘lishi mumkin." },
          },
          {
            wrong: "Do you mind to close the door?", right: "Do you mind closing the door?",
            why: { en: "mind + -ing: Do you mind closing…?", ru: "Правило: mind + -ing: Do you mind closing…?", uz: "Qoida: mind + -ing: Do you mind closing…?" },
          },
          {
            wrong: "She decided studying abroad.", right: "She decided to study abroad.",
            why: { en: "decide + to + verb: decided to study.", ru: "decide + to + глагол: decided to study.", uz: "decide + to + fe’l: decided to study." },
          },
          {
            wrong: "I need to finishing this today.", right: "I need to finish this today.",
            why: { en: "After to, use the base verb: no -ing, no -s.", ru: "После to — начальная форма глагола: без -ing и без -s.", uz: "to dan keyin fe’lning asosiy shakli keladi: -ing ham, -s ham yo‘q." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-gerund-inf-e1", kind: "mc", instr: CHOOSE,
          prompt: "I enjoy ___ to music in the car.",
          options: ["listen", "to listen", "listening"], answer: 2,
          wrong: {
            1: { en: "enjoy never takes to.", ru: "После enjoy не бывает to.", uz: "enjoy dan keyin to kelmaydi." },
          },
          hint: { en: "enjoy + ?", ru: "enjoy + ?", uz: "enjoy + ?" },
          why: { en: "enjoy + -ing: I enjoy listening to music.", ru: "Правило: enjoy + -ing: I enjoy listening to music.", uz: "Qoida: enjoy + -ing: I enjoy listening to music." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-gerund-inf-e2", kind: "mc", instr: CHOOSE,
          prompt: "I want ___ a new phone.",
          options: ["buy", "to buy", "buying"], answer: 1,
          wrong: {
            0: { en: "Don't forget to: want to + verb.", ru: "Не забудьте to: want to + глагол.", uz: "to ni unutmang: want to + fe’l." },
            2: { en: "want doesn't take -ing.", ru: "После want не бывает -ing.", uz: "want dan keyin -ing kelmaydi." },
          },
          hint: { en: "want + ?", ru: "want + ?", uz: "want + ?" },
          why: { en: "want + to + base verb: I want to buy a new phone.", ru: "want + to + начальная форма: I want to buy a new phone.", uz: "want + to + asosiy shakl: I want to buy a new phone." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-gerund-inf-e3", kind: "match",
          instr: { en: "Match the verb with its meaning.", ru: "Соедините глагол с его значением.", uz: "Fe’lni uning ma’nosi bilan moslang." },
          pairs: [
            { en: "enjoy", m: { en: "like doing something", ru: "получать удовольствие", uz: "zavq olmoq" } },
            { en: "avoid", m: { en: "try not to do something", ru: "стараться не делать", uz: "qilmaslikka harakat qilmoq" } },
            { en: "decide", m: { en: "choose what to do after thinking", ru: "выбрать после размышлений", uz: "o‘ylab, tanlov qilmoq" } },
            { en: "keep", m: { en: "continue doing something", ru: "продолжать", uz: "davom ettirmoq" } },
            { en: "hope", m: { en: "want something and think it's possible", ru: "надеяться", uz: "umid qilmoq" } },
          ],
          hint: { en: "Use the vocabulary list.", ru: "Воспользуйтесь списком слов.", uz: "So‘zlar ro‘yxatidan foydalaning." },
          why: { en: "enjoy = like · avoid = try not to · decide = choose · keep = continue · hope = want and believe.", ru: "enjoy — нравиться · avoid — избегать · decide — решить · keep — продолжать · hope — надеяться.", uz: "enjoy — zavqlanmoq · avoid — saqlanmoq · decide — qaror qilmoq · keep — davom ettirmoq · hope — umid qilmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-gerund-inf-e4", kind: "fill", instr: FILL_VERB,
          prompt: "Have you finished ___ (clean) your room?",
          answer: ["cleaning"],
          tr: { ru: "Ты закончил убирать свою комнату?", uz: "Xonangni yig‘ishtirib bo‘ldingmi?" },
          hint: { en: "finish + -ing.", ru: "finish + -ing.", uz: "finish + -ing." },
          why: { en: "finish is followed by -ing: finished cleaning.", ru: "После finish — -ing: finished cleaning.", uz: "finish dan keyin -ing: finished cleaning." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-gerund-inf-e5", kind: "fill", instr: FILL_VERB,
          prompt: "It was raining, so we decided ___ (stay) at home.",
          answer: ["to stay"],
          tr: { ru: "Шёл дождь, поэтому мы решили остаться дома.", uz: "Yomg‘ir yog‘ayotgan edi, shuning uchun uyda qolishga qaror qildik." },
          hint: { en: "decide + to + verb. Write two words.", ru: "decide + to + глагол. Напишите два слова.", uz: "decide + to + fe’l. Ikki so‘z yozing." },
          why: { en: "decide + to + base verb: we decided to stay.", ru: "decide + to + начальная форма: we decided to stay.", uz: "decide + to + asosiy shakl: we decided to stay." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-gerund-inf-e6", kind: "fill", instr: FILL_VERB,
          prompt: "Do you mind ___ (wait) for five minutes? The doctor is busy.",
          answer: ["waiting"],
          tr: { ru: "Вы не против подождать пять минут? Врач занят.", uz: "Besh daqiqa kutib tursangiz maylimi? Shifokor band." },
          hint: { en: "mind + -ing.", ru: "mind + -ing.", uz: "mind + -ing." },
          why: { en: "Do you mind + -ing? — Do you mind waiting?", ru: "Правило: Do you mind + -ing? — Do you mind waiting?", uz: "Qoida: Do you mind + -ing? — Do you mind waiting?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-gerund-inf-e7", kind: "fill", instr: FILL_VERB,
          prompt: "I'm planning ___ (visit) my grandparents in Bukhara next month.",
          answer: ["to visit"],
          tr: { ru: "В следующем месяце я планирую навестить бабушку и дедушку в Бухаре.", uz: "Kelasi oy Buxorodagi buvim va bobomni yo‘qlab borishni rejalashtiryapman." },
          hint: { en: "plan + to + verb. Write two words.", ru: "plan + to + глагол. Два слова.", uz: "plan + to + fe’l. Ikki so‘z." },
          why: { en: "plan + to + base verb: I'm planning to visit.", ru: "plan + to + начальная форма: I'm planning to visit.", uz: "plan + to + asosiy shakl: I'm planning to visit." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-gerund-inf-e8", kind: "fill", instr: FILL_VERB,
          prompt: "My doctor says I should keep ___ (walk) every day.",
          answer: ["walking"],
          tr: { ru: "Мой врач говорит, что мне нужно продолжать ходить пешком каждый день.", uz: "Shifokorim har kuni piyoda yurishni davom ettirishim kerakligini aytadi." },
          hint: { en: "keep = continue → + -ing.", ru: "keep — продолжать → + -ing.", uz: "keep — davom ettirmoq → + -ing." },
          why: { en: "keep + -ing: keep walking.", ru: "Правило: keep + -ing: keep walking.", uz: "Qoida: keep + -ing: keep walking." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-gerund-inf-e9", kind: "fix", instr: FIX,
          sentence: "I need to finishing my project tonight.", at: 3, answer: ["finish"],
          hint: { en: "What form comes after to?", ru: "Какая форма идёт после to?", uz: "to dan keyin qaysi shakl keladi?" },
          why: { en: "need + to + base verb: I need to finish my project tonight.", ru: "need + to + начальная форма: I need to finish my project tonight.", uz: "need + to + asosiy shakl: I need to finish my project tonight." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-gerund-inf-e10", kind: "fix", instr: FIX,
          sentence: "She avoids eat sweets because of her teeth.", at: 2, answer: ["eating"],
          hint: { en: "avoid + ?", ru: "avoid + ?", uz: "avoid + ?" },
          why: { en: "avoid + -ing: She avoids eating sweets.", ru: "Правило: avoid + -ing: She avoids eating sweets.", uz: "Qoida: avoid + -ing: She avoids eating sweets." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-gerund-inf-e11", kind: "fix", instr: FIX,
          sentence: "Would you like to coming to my party?", at: 4, answer: ["come"],
          hint: { en: "would like to + ?", ru: "would like to + ?", uz: "would like to + ?" },
          why: { en: "would like + to + base verb: Would you like to come to my party?", ru: "would like + to + начальная форма: Would you like to come to my party?", uz: "would like + to + asosiy shakl: Would you like to come to my party?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-gerund-inf-e12", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I hate getting up early.", "I hate to get up early.", "I'd like going home now.", "She keeps to forget her keys.", "We hope to win the match."],
          answer: [0, 1, 4],
          hint: { en: "hate can take both forms. would like and keep can't.", ru: "hate бывает с обеими формами. would like и keep — нет.", uz: "hate ikkala shakl bilan keladi. would like va keep — yo‘q." },
          why: { en: "hate + -ing / to ✓ · hope to ✓. Wrong: «I'd like going» (to go) and «keeps to forget» (keeps forgetting).", ru: "hate + -ing / to ✓ · hope to ✓. Неверно: «I'd like going» (нужно to go) и «keeps to forget» (нужно keeps forgetting).", uz: "hate + -ing / to ✓ · hope to ✓. Xato: «I'd like going» (to go kerak) va «keeps to forget» (keeps forgetting kerak)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-gerund-inf-e13", kind: "order", instr: ORDER_Q,
          words: ["What", "do", "you", "want", "to", "be?"], extra: ["being"],
          tr: { ru: "Кем ты хочешь стать?", uz: "Kim bo‘lishni xohlaysan?" },
          hint: { en: "want + to + base verb. One word is extra.", ru: "want + to + начальная форма. Одно слово лишнее.", uz: "want + to + asosiy shakl. Bitta so‘z ortiqcha." },
          why: { en: "What do you want to be? — want to be, not «want being».", ru: "What do you want to be? — want to be, а не «want being».", uz: "What do you want to be? — want to be, «want being» emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-gerund-inf-e14", kind: "order", instr: ORDER_Q,
          words: ["Where", "did", "you", "decide", "to", "go?"], extra: ["going"],
          tr: { ru: "Куда ты решил поехать?", uz: "Qayerga borishga qaror qilding?" },
          hint: { en: "Where + did + you + decide + to + verb?", ru: "Where + did + you + decide + to + глагол?", uz: "Where + did + you + decide + to + fe’l?" },
          why: { en: "Where did you decide to go? — decide + to + base verb.", ru: "Where did you decide to go? — decide + to + начальная форма.", uz: "Where did you decide to go? — decide + to + asosiy shakl." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-gerund-inf-e15", kind: "listen", instr: LISTEN,
          say: "I don't mind working at weekends, but I hate working at night.",
          prompt: "What does the speaker hate?",
          options: ["Working at weekends", "Working at night", "Working in an office"], answer: 1,
          wrong: {
            0: { en: "«I don't mind working at weekends» — it's OK for the speaker.", ru: "«I don't mind working at weekends» — по выходным говорящий работать не против.", uz: "«I don't mind working at weekends» — dam olish kunlari ishlashga u qarshi emas." },
          },
          hint: { en: "don't mind = it's OK; hate = really don't like.", ru: "don't mind — нормально; hate — очень не нравится.", uz: "don't mind — mayli; hate — juda yoqmaydi." },
          why: { en: "«…but I hate working at night.»", ru: "«…but I hate working at night» — ночью работать терпеть не может.", uz: "«…but I hate working at night» — kechasi ishlashni yomon ko‘radi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-gerund-inf-e16", kind: "listen", instr: LISTEN,
          say: "Dilnoza wanted to study medicine, but in the end she decided to become a teacher.",
          prompt: "What did Dilnoza decide to do?",
          options: ["Study medicine", "Become a teacher", "Stop studying"], answer: 1,
          hint: { en: "Listen for «in the end she decided…».", ru: "Слушайте после «in the end she decided…».", uz: "«in the end she decided…» qismiga quloq soling." },
          why: { en: "She wanted to study medicine, but she decided to become a teacher.", ru: "Она хотела учиться на врача, но в итоге решила стать учителем.", uz: "U tibbiyotda o‘qimoqchi edi, lekin oxir-oqibat o‘qituvchi bo‘lishga qaror qildi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-gerund-inf-e17", kind: "dict", instr: DICT,
          say: "I'd like to practise speaking English.",
          answer: ["I'd like to practise speaking English.", "I would like to practise speaking English.", "I'd like to practice speaking English.", "I would like to practice speaking English."],
          hint: { en: "would like + to, then practise + -ing.", ru: "would like + to, затем practise + -ing.", uz: "would like + to, keyin practise + -ing." },
          why: { en: "Two patterns in one sentence: would like to practise + speaking.", ru: "Две модели в одном предложении: would like to practise + speaking.", uz: "Bitta gapda ikki qolip: would like to practise + speaking." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then change each sentence so it is true for you.",
          ru: "Послушайте и повторите. Затем измените каждое предложение так, чтобы оно было правдой о вас.",
          uz: "Tinglang va takrorlang. Keyin har bir gapni o‘zingizga mos qilib o‘zgartiring.",
        },
        lines: [
          { voice: "f", text: "I enjoy learning English.", tr: { ru: "Мне нравится учить английский.", uz: "Ingliz tilini o‘rganish menga yoqadi." } },
          { voice: "m", text: "I want to travel to London one day.", tr: { ru: "Я хочу когда-нибудь поехать в Лондон.", uz: "Bir kun Londonga borishni xohlayman." } },
          { voice: "f2", text: "I'd like to study engineering.", tr: { ru: "Я бы хотела изучать инженерное дело.", uz: "Muhandislikni o‘qimoqchi edim." } },
          { voice: "m2", text: "I don't mind getting up early.", tr: { ru: "Я не против рано вставать.", uz: "Erta turishga qarshi emasman." } },
          { voice: "f", text: "I need to practise speaking every day.", tr: { ru: "Мне нужно тренироваться говорить каждый день.", uz: "Har kuni gapirishni mashq qilishim kerak." } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Write about your likes and plans (60–90 words). Say what you enjoy doing, what you hate doing, what you want / hope / plan to do this year, and what you need to do. Use at least six verbs from this lesson.",
          ru: "Напишите о том, что вам нравится, и о своих планах (60–90 слов). Расскажите, что вам нравится делать, что вы терпеть не можете, что хотите / надеетесь / планируете сделать в этом году и что вам нужно сделать. Используйте не меньше шести глаголов из урока.",
          uz: "Yoqtirgan narsalaringiz va rejalaringiz haqida yozing (60–90 so‘z). Nima qilishni yaxshi ko‘rishingiz, nimani yomon ko‘rishingiz, bu yil nima qilishni xohlashingiz / umid qilishingiz / rejalashtirishingiz va nima qilishingiz kerakligini ayting. Darsdagi kamida oltita fe’ldan foydalaning.",
        },
        tips: [
          { en: "-ing after enjoy, finish, mind, avoid, practise, keep.", ru: "-ing после enjoy, finish, mind, avoid, practise, keep.", uz: "enjoy, finish, mind, avoid, practise, keep dan keyin -ing." },
          { en: "to after want, decide, hope, plan, learn, need, would like.", ru: "to после want, decide, hope, plan, learn, need, would like.", uz: "want, decide, hope, plan, learn, need, would like dan keyin to." },
          { en: "Check every second verb: -ing or to?", ru: "Проверьте каждый второй глагол: -ing или to?", uz: "Har bir ikkinchi fe’lni tekshiring: -ing mi yoki to mi?" },
        ],
        model: "I really enjoy playing football with my friends, and I don't mind getting up early on Saturdays for our matches. But I hate doing the washing-up! This year I want to improve my English, so I practise speaking with an app every evening. I'm planning to take the IELTS exam in the spring, and I hope to get a good score. After school, I'd like to study computer science. First, I need to finish my homework!",
        modelTr: {
          ru: "Я очень люблю играть в футбол с друзьями и не против рано вставать по субботам ради наших матчей. Но мыть посуду терпеть не могу! В этом году я хочу улучшить свой английский, поэтому каждый вечер тренируюсь говорить с помощью приложения. Весной я планирую сдавать экзамен IELTS и надеюсь получить хороший балл. После школы я бы хотел изучать информатику. Но сначала мне нужно закончить домашнее задание!",
          uz: "Do‘stlarim bilan futbol o‘ynashni juda yaxshi ko‘raman va o‘yinlarimiz uchun shanba kunlari erta turishga qarshi emasman. Lekin idish yuvishni yomon ko‘raman! Bu yil ingliz tilimni yaxshilamoqchiman, shuning uchun har kuni kechqurun ilova yordamida gapirishni mashq qilaman. Bahorda IELTS imtihonini topshirishni rejalashtiryapman va yaxshi ball olishga umid qilaman. Maktabdan keyin informatikani o‘qimoqchiman. Lekin avval uy vazifamni tugatishim kerak!",
        },
      },
    ],
    quiz: [
      {
        id: "a2-gerund-inf-q1", kind: "mc", instr: CHOOSE,
        prompt: "She finished ___ her essay at midnight.",
        options: ["write", "to write", "writing"], answer: 2,
        hint: { en: "finish + ?", ru: "finish + ?", uz: "finish + ?" },
        why: { en: "finish + -ing: She finished writing her essay.", ru: "Правило: finish + -ing: She finished writing her essay.", uz: "Qoida: finish + -ing: She finished writing her essay." },
      },
      {
        id: "a2-gerund-inf-q2", kind: "mc", instr: CHOOSE,
        prompt: "They hope ___ a new flat next year.",
        options: ["buying", "to buy", "buy"], answer: 1,
        hint: { en: "hope + ?", ru: "hope + ?", uz: "hope + ?" },
        why: { en: "hope + to + base verb: They hope to buy a new flat.", ru: "hope + to + начальная форма: They hope to buy a new flat.", uz: "hope + to + asosiy shakl: They hope to buy a new flat." },
      },
      {
        id: "a2-gerund-inf-q3", kind: "fill", instr: FILL_VERB,
        prompt: "Would you like ___ (have) some more tea?",
        answer: ["to have"],
        hint: { en: "would like + to + verb. Two words.", ru: "would like + to + глагол. Два слова.", uz: "would like + to + fe’l. Ikki so‘z." },
        why: { en: "would like always takes to: Would you like to have some more tea?", ru: "would like всегда с to: Would you like to have some more tea?", uz: "would like doim to bilan: Would you like to have some more tea?" },
      },
      {
        id: "a2-gerund-inf-q4", kind: "fix", instr: FIX,
        sentence: "I avoid drink coffee in the evening.", at: 2, answer: ["drinking"],
        hint: { en: "avoid + ?", ru: "avoid + ?", uz: "avoid + ?" },
        why: { en: "avoid + -ing: I avoid drinking coffee in the evening.", ru: "Правило: avoid + -ing: I avoid drinking coffee in the evening.", uz: "Qoida: avoid + -ing: I avoid drinking coffee in the evening." },
      },
      {
        id: "a2-gerund-inf-q5", kind: "multi", instr: CHOOSE_ALL,
        prompt: "Which sentences are correct?",
        options: ["I love dancing.", "I love to dance.", "I want dancing."],
        answer: [0, 1],
        hint: { en: "love takes both forms; want takes only one.", ru: "love — с обеими формами; want — только с одной.", uz: "love ikkala shakl bilan; want — faqat bittasi bilan." },
        why: { en: "love + -ing or to ✓. want + to only: I want to dance.", ru: "love + -ing или to ✓. want — только с to: I want to dance.", uz: "love + -ing yoki to ✓. want faqat to bilan: I want to dance." },
      },
    ],
  },
  {
    id: "a2-job-talk", level: "a2", unit: "a2-u13", title: "Talking about your job",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to ask and answer questions about jobs and studies (What do you do? I'm a student at…), keep the conversation going with follow-up questions, and answer simple job-interview questions.",
      ru: "Вы сможете спрашивать и рассказывать о работе и учёбе (What do you do? I'm a student at…), поддерживать разговор уточняющими вопросами и отвечать на простые вопросы на собеседовании.",
      uz: "Siz ish va o‘qish haqida so‘rab, javob bera olasiz (What do you do? I'm a student at…), qo‘shimcha savollar bilan suhbatni davom ettira olasiz va ishga qabul suhbatidagi oddiy savollarga javob bera olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "What do you do?", ru: "What do you do? — Кем вы работаете?", uz: "What do you do? — Nima ish qilasiz?" },
        body: {
          en: "To ask about someone's job, say What do you do? (= What is your job?). Don't say «What is your work?» — it sounds strange. And What are you doing? means «right now, at this moment», not your job. To answer, use I'm a / an + job (don't forget the article!): I'm an accountant. Then add a detail: I work for a bank / in a hospital / at a school. Students say: I'm a student at… (+ the name of the school or university), I'm studying law, I'm in my second year. For the future: I'd like to be a pilot. If you don't have a job: I'm looking for a job at the moment.",
          ru: "Чтобы спросить о работе, говорят What do you do? (= Кем вы работаете?). Не говорите «What is your work?» — это звучит неестественно. А What are you doing? значит «что ты делаешь прямо сейчас», а не «кем работаешь». В ответе: I'm a / an + профессия (не забудьте артикль! В русском и узбекском его нет): I'm an accountant — я бухгалтер. Затем добавьте деталь: I work for a bank / in a hospital / at a school. Студенты говорят: I'm a student at… (+ название вуза), I'm studying law (учусь на юридическом), I'm in my second year (я на втором курсе). О будущем: I'd like to be a pilot. Если работы нет: I'm looking for a job at the moment (сейчас ищу работу).",
          uz: "Kimningdir ishi haqida so‘rash uchun What do you do? (= Nima ish qilasiz? Kasbingiz nima?) deyiladi. «What is your work?» demang — g‘alati eshitiladi. What are you doing? esa «hozir, aynan shu payt nima qilyapsan» degani, kasb emas. Javobda I'm a / an + kasb ishlatiladi (artiklni unutmang! O‘zbek tilida u yo‘q): I'm an accountant — men buxgalterman. Keyin tafsilot qo‘shing: I work for a bank / in a hospital / at a school. Talabalar: I'm a student at… (+ o‘quv yurti nomi), I'm studying law (huquqshunoslikda o‘qiyapman), I'm in my second year (ikkinchi kursdaman) deydi. Kelajak haqida: I'd like to be a pilot. Ishingiz bo‘lmasa: I'm looking for a job at the moment (hozir ish qidiryapman).",
        },
        rules: [
          { en: "What do you do? ✓ · What is your work? ✗ · What are you doing? = now", ru: "What do you do? ✓ · What is your work? ✗ · What are you doing? = прямо сейчас", uz: "What do you do? ✓ · What is your work? ✗ · What are you doing? = aynan hozir" },
          { en: "I'm a nurse. / I'm an engineer. — always a / an before a job.", ru: "I'm a nurse. / I'm an engineer. — перед профессией всегда a / an.", uz: "I'm a nurse. / I'm an engineer. — kasb oldidan doim a / an." },
          { en: "I'm a student at + place · I'm studying + subject · I'm in my first / second / third year.", ru: "I'm a student at + место · I'm studying + предмет · I'm in my first / second / third year (курс).", uz: "I'm a student at + joy · I'm studying + fan · I'm in my first / second / third year (kurs)." },
        ],
        pattern: "What do you do? — I'm a/an + job. I work for/in/at…",
      },
      {
        t: "explain",
        head: { en: "Keep the conversation going — and job interviews", ru: "Как поддержать разговор — и собеседование", uz: "Suhbatni qanday davom ettirish — va ishga qabul suhbati" },
        body: {
          en: "A short answer stops the conversation. Strategy: answer + one detail + a question back. «I'm a nurse. I work at a children's hospital. And what about you?» Good follow-up questions: Where do you work? Do you like it? What's the best thing about it? Is it difficult? What time do you start? Which year are you in? What do you want to do after university? In a job interview, the questions are often: Tell me about yourself. Why do you want this job? What are you good at? Do you have any experience? When can you start? Answer with full sentences: I'm good at working in a team. I have one year's experience as a waiter. I can start next Monday.",
          ru: "Короткий ответ обрывает разговор. Стратегия: ответ + одна деталь + встречный вопрос. «I'm a nurse. I work at a children's hospital. And what about you?» Хорошие уточняющие вопросы: Where do you work? Do you like it? What's the best thing about it? (что в ней самое лучшее?) Is it difficult? What time do you start? Which year are you in? (на каком ты курсе?) What do you want to do after university? На собеседовании часто спрашивают: Tell me about yourself (расскажите о себе). Why do you want this job? What are you good at? (что у вас хорошо получается?) Do you have any experience? (у вас есть опыт?) When can you start? Отвечайте полными предложениями: I'm good at working in a team. I have one year's experience as a waiter. I can start next Monday.",
          uz: "Qisqa javob suhbatni to‘xtatib qo‘yadi. Strategiya: javob + bitta tafsilot + qarshi savol. «I'm a nurse. I work at a children's hospital. And what about you?» Yaxshi qo‘shimcha savollar: Where do you work? Do you like it? What's the best thing about it? (eng yaxshi tomoni nima?) Is it difficult? What time do you start? Which year are you in? (nechanchi kursdasan?) What do you want to do after university? Ishga qabul suhbatida ko‘pincha so‘rashadi: Tell me about yourself (o‘zingiz haqingizda gapirib bering). Why do you want this job? What are you good at? (nimani yaxshi qila olasiz?) Do you have any experience? (tajribangiz bormi?) When can you start? To‘liq gaplar bilan javob bering: I'm good at working in a team. I have one year's experience as a waiter. I can start next Monday.",
        },
        rules: [
          { en: "Answer + detail + question back: I'm a student. I'm studying IT. What do you do?", ru: "Ответ + деталь + встречный вопрос: I'm a student. I'm studying IT. What do you do?", uz: "Javob + tafsilot + qarshi savol: I'm a student. I'm studying IT. What do you do?" },
          { en: "good at + noun / -ing: I'm good at maths. I'm good at talking to people. (NOT good in)", ru: "good at + существительное / -ing: I'm good at maths. I'm good at talking to people. (НЕ good in)", uz: "good at + ot / -ing: I'm good at maths. I'm good at talking to people. (good in emas)" },
          { en: "experience is uncountable here: some experience, two years' experience (NOT experiences).", ru: "experience (опыт работы) — неисчисляемое: some experience, two years' experience (НЕ experiences).", uz: "experience (ish tajribasi) sanalmaydi: some experience, two years' experience (experiences emas)." },
        ],
        pattern: "Answer → detail → And you? / What about you?",
      },
      {
        t: "examples",
        items: [
          {
            en: "What do you do? — I'm an accountant.", tr: { ru: "Кем вы работаете? — Я бухгалтер.", uz: "Nima ish qilasiz? — Men buxgalterman." }, hl: "What do you do?",
            note: { en: "This question is about your job, not about now.", ru: "Этот вопрос о профессии, а не о том, что вы делаете сейчас.", uz: "Bu savol kasb haqida, hozir nima qilayotganingiz haqida emas." },
          },
          { en: "I'm a nurse. I work at a children's hospital.", tr: { ru: "Я медсестра. Я работаю в детской больнице.", uz: "Men hamshiraman. Bolalar kasalxonasida ishlayman." }, hl: "I'm a nurse" },
          { en: "I work for a bank in Tashkent.", tr: { ru: "Я работаю в банке в Ташкенте.", uz: "Men Toshkentdagi bankda ishlayman." }, hl: "work for" },
          { en: "I'm a student at Samarkand State University.", tr: { ru: "Я студент Самаркандского государственного университета.", uz: "Men Samarqand davlat universiteti talabasiman." }, hl: "a student at" },
          { en: "I'm studying economics. I'm in my second year.", tr: { ru: "Я учусь на экономическом. Я на втором курсе.", uz: "Iqtisodiyotda o‘qiyapman. Ikkinchi kursdaman." }, hl: "I'm in my second year" },
          { en: "I'd like to be a pilot one day.", tr: { ru: "Когда-нибудь я хотел бы стать пилотом.", uz: "Bir kun uchuvchi bo‘lishni xohlayman." }, hl: "I'd like to be" },
          { en: "At the moment I'm looking for a job.", tr: { ru: "Сейчас я ищу работу.", uz: "Hozir ish qidiryapman." }, hl: "looking for a job" },
          { en: "Do you like your job? — Yes, I love it. The people are great.", tr: { ru: "Тебе нравится твоя работа? — Да, очень. Люди замечательные.", uz: "Ishing yoqadimi? — Ha, juda. Odamlar ajoyib." }, hl: "Do you like your job?" },
          {
            en: "Tell me about yourself.", tr: { ru: "Расскажите о себе.", uz: "O‘zingiz haqingizda gapirib bering." }, hl: "Tell me about yourself",
            note: { en: "The first question in many interviews. Say who you are, what you do and what you're good at.", ru: "Первый вопрос на многих собеседованиях. Скажите, кто вы, чем занимаетесь и что у вас хорошо получается.", uz: "Ko‘p suhbatlardagi birinchi savol. Kim ekaningiz, nima bilan shug‘ullanishingiz va nimani yaxshi qila olishingizni ayting." },
          },
          { en: "I'm good at working in a team.", tr: { ru: "Я хорошо работаю в команде.", uz: "Jamoada yaxshi ishlay olaman." }, hl: "good at working" },
          { en: "I have one year's experience as a waiter.", tr: { ru: "У меня год опыта работы официантом.", uz: "Ofitsiant bo‘lib bir yillik tajribam bor." }, hl: "experience" },
          { en: "When can you start? — Next Monday.", tr: { ru: "Когда вы можете приступить? — В следующий понедельник.", uz: "Qachon ishni boshlay olasiz? — Kelasi dushanba." }, hl: "When can you start?" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "experience", ipa: "/ɪkˈspɪə.ri.əns/", pos: "noun (uncountable)", def: { en: "knowledge and skill you get from doing a job", ru: "знания и умения, полученные на работе", uz: "ishlash orqali olingan bilim va ko‘nikma" }, tr: { ru: "опыт", uz: "tajriba" }, ex: "Do you have any experience with children?", exTr: { ru: "У вас есть опыт работы с детьми?", uz: "Bolalar bilan ishlash tajribangiz bormi?" } },
          { w: "skill", ipa: "/skɪl/", pos: "noun", def: { en: "something you can do well because you learned or practised it", ru: "то, что вы умеете хорошо делать, потому что научились", uz: "o‘rganib yoki mashq qilib yaxshi bajara oladigan narsangiz" }, tr: { ru: "навык", uz: "ko‘nikma" }, ex: "Computer skills are important for this job.", exTr: { ru: "Для этой работы важны компьютерные навыки.", uz: "Bu ish uchun kompyuter ko‘nikmalari muhim." } },
          { w: "CV", ipa: "/ˌsiːˈviː/", pos: "noun", def: { en: "a document about your education and work experience (American English: résumé)", ru: "документ о вашем образовании и опыте работы (амер. résumé)", uz: "ma’lumotingiz va ish tajribangiz haqidagi hujjat (Amer. résumé)" }, tr: { ru: "резюме", uz: "rezyume" }, ex: "Please send your CV by email.", exTr: { ru: "Пожалуйста, пришлите резюме по электронной почте.", uz: "Iltimos, rezyumengizni elektron pochta orqali yuboring." } },
          { w: "team", ipa: "/tiːm/", pos: "noun", def: { en: "a group of people who work together", ru: "группа людей, которые работают вместе", uz: "birga ishlaydigan odamlar guruhi" }, tr: { ru: "команда", uz: "jamoa" }, ex: "Our team has six people.", exTr: { ru: "В нашей команде шесть человек.", uz: "Jamoamizda olti kishi bor." } },
          { w: "customer", ipa: "/ˈkʌs.tə.mə/", pos: "noun", def: { en: "a person who buys something from a shop or company", ru: "человек, который что-то покупает в магазине или компании", uz: "do‘kon yoki kompaniyadan biror narsa sotib oladigan odam" }, tr: { ru: "клиент, покупатель", uz: "mijoz, xaridor" }, ex: "The shop has a lot of customers on Saturdays.", exTr: { ru: "По субботам в магазине много покупателей.", uz: "Shanba kunlari do‘konda xaridorlar ko‘p bo‘ladi." } },
          { w: "shift", ipa: "/ʃɪft/", pos: "noun", def: { en: "a period of work time, for example in a hospital or a café", ru: "смена — период работы, например в больнице или кафе", uz: "smena — ish vaqti davri, masalan kasalxona yoki kafeda" }, tr: { ru: "смена", uz: "smena" }, ex: "I work the night shift on Fridays.", exTr: { ru: "По пятницам я работаю в ночную смену.", uz: "Juma kunlari tungi smenada ishlayman." } },
          { w: "look for", ipa: "/ˈlʊk fɔː/", pos: "phrasal verb", def: { en: "to try to find something", ru: "пытаться найти", uz: "topishga harakat qilmoq" }, tr: { ru: "искать", uz: "qidirmoq" }, ex: "My cousin is looking for a job in IT.", exTr: { ru: "Мой двоюродный брат ищет работу в IT.", uz: "Amakivachcham IT sohasida ish qidiryapti." } },
          { w: "be good at", ipa: "/biː ˈɡʊd æt/", pos: "phrase", def: { en: "to be able to do something well (+ noun or -ing)", ru: "хорошо уметь что-то делать (+ существительное или -ing)", uz: "biror ishni yaxshi qila olmoq (+ ot yoki -ing)" }, tr: { ru: "хорошо уметь", uz: "…ni yaxshi bilmoq" }, ex: "Lola is good at languages.", exTr: { ru: "Лоле хорошо даются языки.", uz: "Lola tillarni yaxshi o‘zlashtiradi." } },
          { w: "internship", ipa: "/ˈɪn.tɜːn.ʃɪp/", pos: "noun", def: { en: "a short time of work, often for students, to get experience", ru: "стажировка — короткая работа (часто для студентов), чтобы получить опыт", uz: "amaliyot — tajriba olish uchun qisqa muddatli ish (ko‘pincha talabalar uchun)" }, tr: { ru: "стажировка", uz: "amaliyot, stajirovka" }, ex: "I did a summer internship at a bank.", exTr: { ru: "Летом я проходил стажировку в банке.", uz: "Yozda bankda amaliyot o‘tadim." } },
          { w: "career", ipa: "/kəˈrɪə/", pos: "noun", def: { en: "the jobs you do in your life, usually in one area", ru: "работа, которой вы занимаетесь в жизни, обычно в одной сфере", uz: "hayotingizda qiladigan ishlaringiz, odatda bitta sohada" }, tr: { ru: "карьера", uz: "martaba, kasbiy yo‘l" }, ex: "She wants a career in medicine.", exTr: { ru: "Она хочет сделать карьеру в медицине.", uz: "U tibbiyot sohasida martaba qilmoqchi." } },
          { w: "hard-working", ipa: "/ˌhɑːdˈwɜː.kɪŋ/", pos: "adjective", def: { en: "working a lot and with a lot of effort", ru: "много и старательно работающий", uz: "ko‘p va astoydil ishlaydigan" }, tr: { ru: "трудолюбивый", uz: "mehnatkash" }, ex: "Our new colleague is very hard-working.", exTr: { ru: "Наша новая коллега очень трудолюбивая.", uz: "Yangi hamkasbimiz juda mehnatkash." } },
          { w: "accountant", ipa: "/əˈkaʊn.tənt/", pos: "noun", def: { en: "a person whose job is to look after the money of a company or a person", ru: "человек, который ведёт денежные дела компании или человека", uz: "kompaniya yoki odamning pul hisob-kitobini yurituvchi" }, tr: { ru: "бухгалтер", uz: "buxgalter" }, ex: "My aunt works as an accountant.", exTr: { ru: "Моя тётя работает бухгалтером.", uz: "Xolam buxgalter bo‘lib ishlaydi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Mrs Green", voice: "f2", text: "Good morning. Please sit down. So, tell me about yourself.", tr: { ru: "Доброе утро. Садитесь, пожалуйста. Итак, расскажите о себе.", uz: "Xayrli tong. Marhamat, o‘tiring. Xo‘sh, o‘zingiz haqingizda gapirib bering." } },
          { who: "Sardor", voice: "m", text: "My name's Sardor. I'm twenty-one, and I'm a student at a university in Tashkent. I'm studying tourism. I'm in my third year.", tr: { ru: "Меня зовут Сардор. Мне двадцать один год, я студент университета в Ташкенте. Учусь на факультете туризма, на третьем курсе.", uz: "Ismim Sardor. Yigirma bir yoshdaman, Toshkentdagi universitet talabasiman. Turizm yo‘nalishida o‘qiyapman. Uchinchi kursdaman." } },
          { who: "Mrs Green", voice: "f2", text: "Why do you want this job?", tr: { ru: "Почему вы хотите эту работу?", uz: "Nega bu ishni xohlaysiz?" } },
          { who: "Sardor", voice: "m", text: "I enjoy meeting people from other countries, and I'd like to practise my English. One day I'd like to be a hotel manager.", tr: { ru: "Мне нравится знакомиться с людьми из других стран, и я хотел бы практиковать английский. Когда-нибудь я хотел бы стать управляющим гостиницей.", uz: "Boshqa mamlakatlardan kelgan odamlar bilan tanishishni yaxshi ko‘raman va ingliz tilimni mashq qilmoqchiman. Bir kun mehmonxona boshqaruvchisi bo‘lishni xohlayman." } },
          { who: "Mrs Green", voice: "f2", text: "Do you have any experience?", tr: { ru: "У вас есть опыт работы?", uz: "Tajribangiz bormi?" } },
          { who: "Sardor", voice: "m", text: "Yes, I do. Last summer I worked part-time in a café in Samarkand. I was responsible for serving customers.", tr: { ru: "Да. Прошлым летом я подрабатывал в кафе в Самарканде. Я отвечал за обслуживание клиентов.", uz: "Ha, bor. O‘tgan yozda Samarqanddagi kafeda yarim stavkada ishladim. Mijozlarga xizmat ko‘rsatish uchun mas’ul edim." } },
          { who: "Mrs Green", voice: "f2", text: "What are you good at?", tr: { ru: "Что у вас хорошо получается?", uz: "Nimani yaxshi qila olasiz?" } },
          { who: "Sardor", voice: "m", text: "I'm good at working in a team, and I'm very hard-working.", tr: { ru: "Я умею работать в команде и очень трудолюбивый.", uz: "Jamoada yaxshi ishlay olaman va juda mehnatkashman." } },
          { who: "Mrs Green", voice: "f2", text: "The job is evening shifts, from six to eleven. Is that OK?", tr: { ru: "Работа в вечерние смены, с шести до одиннадцати. Вам подходит?", uz: "Ish kechki smenalarda, oltidan o‘n birgacha. Sizga to‘g‘ri keladimi?" } },
          { who: "Sardor", voice: "m", text: "Yes, no problem. My classes finish at three.", tr: { ru: "Да, без проблем. Мои занятия заканчиваются в три.", uz: "Ha, muammo yo‘q. Darslarim soat uchda tugaydi." } },
          { who: "Mrs Green", voice: "f2", text: "Great. When can you start?", tr: { ru: "Отлично. Когда вы можете приступить?", uz: "Ajoyib. Qachon ish boshlay olasiz?" } },
          { who: "Sardor", voice: "m", text: "Next Monday, if that's OK.", tr: { ru: "В следующий понедельник, если можно.", uz: "Iloji bo‘lsa, kelasi dushanbadan." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "What is your work?", right: "What do you do?",
            why: { en: "English speakers ask What do you do? or What's your job? «What is your work?» sounds unnatural.", ru: "Носители спрашивают What do you do? или What's your job? «What is your work?» звучит неестественно.", uz: "Ingliz tilida What do you do? yoki What's your job? deb so‘raladi. «What is your work?» g‘ayritabiiy eshitiladi." },
          },
          {
            wrong: "I am engineer.", right: "I'm an engineer.",
            why: { en: "Use a / an before a job. Russian and Uzbek have no articles, so this is easy to forget.", ru: "Перед профессией нужен a / an. В русском артиклей нет, поэтому их легко забыть.", uz: "Kasb oldidan a / an kerak. O‘zbek tilida artikl yo‘q, shuning uchun uni unutish oson." },
          },
          {
            wrong: "What are you doing? (= What's your job?)", right: "What do you do?",
            why: { en: "What are you doing? asks about this moment. For a job, use the present simple: What do you do?", ru: "What are you doing? — о том, что происходит сейчас. О профессии — в present simple: What do you do?", uz: "What are you doing? — aynan hozir haqida. Kasb haqida present simple ishlatiladi: What do you do?" },
          },
          {
            wrong: "I'm good in maths.", right: "I'm good at maths.",
            why: { en: "The preposition is at: good at something.", ru: "Правильный предлог — at: good at something.", uz: "To‘g‘ri predlog — at: good at something." },
          },
          {
            wrong: "I have two years of experiences.", right: "I have two years of experience.",
            why: { en: "experience (= knowledge from work) is uncountable: no -s.", ru: "experience в значении «опыт работы» — неисчисляемое: без -s.", uz: "experience «ish tajribasi» ma’nosida sanalmaydi: -s olmaydi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-job-talk-e1", kind: "mc", instr: CHOOSE,
          prompt: "You meet someone at a party. You want to know their job. What do you say?",
          options: ["What is your work?", "What do you do?", "What are you doing?"], answer: 1,
          wrong: {
            0: { en: "This sounds unnatural in English.", ru: "По-английски это звучит неестественно.", uz: "Inglizchada bu g‘ayritabiiy eshitiladi." },
            2: { en: "This asks what they are doing right now.", ru: "Так спрашивают, что человек делает прямо сейчас.", uz: "Bu odam aynan hozir nima qilayotganini so‘raydi." },
          },
          hint: { en: "Present simple — for things that are always true.", ru: "Present simple — для того, что верно всегда.", uz: "Present simple — doim to‘g‘ri bo‘lgan narsalar uchun." },
          why: { en: "What do you do? = What is your job?", ru: "What do you do? = Кем вы работаете?", uz: "What do you do? = Nima ish qilasiz?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-job-talk-e2", kind: "mc", instr: CHOOSE,
          prompt: "What do you do? — ___",
          options: ["I'm teacher.", "I'm a teacher.", "I do teacher."], answer: 1,
          hint: { en: "Job = a / an + noun.", ru: "Профессия = a / an + существительное.", uz: "Kasb = a / an + ot." },
          why: { en: "I'm a teacher. — we need the article a before a job.", ru: "I'm a teacher. — перед профессией нужен артикль a.", uz: "I'm a teacher. — kasb oldidan a artikli kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-job-talk-e3", kind: "match",
          instr: { en: "Match the question with the answer.", ru: "Соедините вопрос с ответом.", uz: "Savolni javob bilan moslang." },
          pairs: [
            { en: "What do you do?", m: { en: "I'm a pharmacist.", ru: "I'm a pharmacist. (Я фармацевт.)", uz: "I'm a pharmacist. (Men farmatsevtman.)" } },
            { en: "Where do you work?", m: { en: "At a hospital in Bukhara.", ru: "At a hospital in Bukhara. (В больнице в Бухаре.)", uz: "At a hospital in Bukhara. (Buxorodagi kasalxonada.)" } },
            { en: "Do you like it?", m: { en: "Yes, it's really interesting.", ru: "Yes, it's really interesting. (Да, очень интересно.)", uz: "Yes, it's really interesting. (Ha, juda qiziqarli.)" } },
            { en: "Which year are you in?", m: { en: "My second year.", ru: "My second year. (На втором курсе.)", uz: "My second year. (Ikkinchi kursda.)" } },
            { en: "When can you start?", m: { en: "Next Monday.", ru: "Next Monday. (В следующий понедельник.)", uz: "Next Monday. (Kelasi dushanba.)" } },
          ],
          hint: { en: "Look at the question word: What, Where, When…", ru: "Смотрите на вопросительное слово: What, Where, When…", uz: "So‘roq so‘ziga qarang: What, Where, When…" },
          why: { en: "What → a job · Where → a place · Do you…? → yes / no · Which year → a year · When → a time.", ru: "What → профессия · Where → место · Do you…? → да / нет · Which year → курс · When → время.", uz: "What → kasb · Where → joy · Do you…? → ha / yo‘q · Which year → kurs · When → vaqt." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-job-talk-e4", kind: "fill",
          instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushirib qoldirilgan predlogni yozing." },
          prompt: "I'm a student ___ Bukhara State University.",
          answer: ["at"],
          tr: { ru: "Я студент Бухарского государственного университета.", uz: "Men Buxoro davlat universiteti talabasiman." },
          hint: { en: "a student + ? + place", ru: "a student + ? + место", uz: "a student + ? + joy" },
          why: { en: "a student at + school / university (NOT «of»).", ru: "a student at + школа / университет (НЕ «of»).", uz: "a student at + maktab / universitet («of» emas)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-job-talk-e5", kind: "fill",
          instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushirib qoldirilgan predlogni yozing." },
          prompt: "I'm good ___ maths, but I'm bad at drawing.",
          answer: ["at"],
          tr: { ru: "У меня хорошо с математикой, но плохо с рисованием.", uz: "Matematikani yaxshi bilaman, lekin rasm chizishim yomon." },
          hint: { en: "The same word as in «bad at».", ru: "То же слово, что в «bad at».", uz: "«bad at» dagi so‘z bilan bir xil." },
          why: { en: "good at / bad at + noun or -ing.", ru: "good at / bad at + существительное или -ing.", uz: "good at / bad at + ot yoki -ing." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-job-talk-e6", kind: "fill",
          instr: { en: "Write one verb.", ru: "Впишите один глагол.", uz: "Bitta fe’l yozing." },
          prompt: "I'd like to ___ a doctor in the future.",
          answer: ["be", "become"],
          tr: { ru: "В будущем я хотел бы стать врачом.", uz: "Kelajakda shifokor bo‘lishni xohlayman." },
          hint: { en: "Which verb do we use for a job in the future?", ru: "Какой глагол нужен, чтобы сказать о будущей профессии?", uz: "Kelajakdagi kasb haqida qaysi fe’l ishlatiladi?" },
          why: { en: "I'd like to be / become + a + job.", ru: "I'd like to be / become + a + профессия.", uz: "I'd like to be / become + a + kasb." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-job-talk-e7", kind: "order", instr: ORDER_Q,
          words: ["What", "are", "you", "studying", "at", "university?"], extra: ["do"],
          tr: { ru: "Что ты изучаешь в университете?", uz: "Universitetda nimani o‘qiyapsan?" },
          hint: { en: "Present continuous question: What + are + you + -ing…?", ru: "Вопрос в present continuous: What + are + you + -ing…?", uz: "Present continuous savoli: What + are + you + -ing…?" },
          why: { en: "What are you studying at university? — we use the continuous for studies now.", ru: "What are you studying at university? — об учёбе в этот период используют continuous.", uz: "What are you studying at university? — hozirgi davrdagi o‘qish haqida continuous ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-job-talk-e8", kind: "order", instr: ORDER_Q,
          words: ["Why", "do", "you", "want", "this", "job?"], extra: ["work"],
          tr: { ru: "Почему вы хотите эту работу?", uz: "Nega bu ishni xohlaysiz?" },
          hint: { en: "Why + do + you + verb…?", ru: "Why + do + you + глагол…?", uz: "Why + do + you + fe’l…?" },
          why: { en: "Why do you want this job? — a typical interview question.", ru: "Why do you want this job? — типичный вопрос на собеседовании.", uz: "Why do you want this job? — suhbatdagi odatiy savol." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-job-talk-e9", kind: "fix", instr: FIX,
          sentence: "I work in a bank as a accountant.", at: 6, answer: ["an"],
          hint: { en: "accountant starts with a vowel sound.", ru: "accountant начинается с гласного звука.", uz: "accountant unli tovush bilan boshlanadi." },
          why: { en: "an before a vowel sound: an accountant, an engineer.", ru: "Перед гласным звуком — an: an accountant, an engineer.", uz: "Unli tovushdan oldin an: an accountant, an engineer." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-job-talk-e10", kind: "fix", instr: FIX,
          sentence: "She has three years of experiences in sales.", at: 5, answer: ["experience"],
          hint: { en: "Is «experience» (from work) countable?", ru: "«experience» (опыт работы) исчисляемое?", uz: "«experience» (ish tajribasi) sanaladimi?" },
          why: { en: "experience = knowledge from work is uncountable: three years of experience.", ru: "experience (опыт работы) — неисчисляемое: three years of experience.", uz: "experience (ish tajribasi) sanalmaydi: three years of experience." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-job-talk-e11", kind: "multi",
          instr: { en: "Your friend says «I'm a doctor.» Choose all the good follow-up questions.", ru: "Друг говорит: «I'm a doctor». Выберите все подходящие уточняющие вопросы.", uz: "Do‘stingiz «I'm a doctor» deydi. Barcha mos qo‘shimcha savollarni tanlang." },
          prompt: "«I'm a doctor.»",
          options: ["Where do you work?", "Do you like it?", "What is your work?", "Is it a difficult job?", "What do you do?"],
          answer: [0, 1, 3],
          hint: { en: "You already know the job. Ask for more details.", ru: "Профессию вы уже знаете. Спросите о деталях.", uz: "Kasbni allaqachon bilasiz. Tafsilotlarni so‘rang." },
          why: { en: "Good: Where do you work? · Do you like it? · Is it a difficult job? «What is your work?» is unnatural, and «What do you do?» asks again what you already know.", ru: "Подходят: Where do you work? · Do you like it? · Is it a difficult job? «What is your work?» звучит неестественно, а «What do you do?» повторяет то, что вы уже знаете.", uz: "Mos: Where do you work? · Do you like it? · Is it a difficult job? «What is your work?» g‘ayritabiiy, «What do you do?» esa bilganingizni qayta so‘raydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-job-talk-e12", kind: "mc", instr: CHOOSE,
          prompt: "Interviewer: «Do you have any experience?» — You: «___ I worked in a shop for a year.»",
          options: ["Yes, I do.", "Yes, I have.", "Yes, I am."], answer: 0,
          wrong: {
            1: { en: "The question uses do, so the short answer uses do.", ru: "В вопросе do, значит и в кратком ответе do.", uz: "Savolda do bor, demak qisqa javobda ham do." },
          },
          hint: { en: "Repeat the auxiliary from the question.", ru: "Повторите вспомогательный глагол из вопроса.", uz: "Savoldagi yordamchi fe’lni takrorlang." },
          why: { en: "Do you have…? — Yes, I do. / No, I don't.", ru: "Правило: Do you have…? — Yes, I do. / No, I don't.", uz: "Qoida: Do you have…? — Yes, I do. / No, I don't." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-job-talk-e13", kind: "listen", instr: LISTEN,
          say: "Hi, I'm Kamola. I'm a nurse, but I'm studying English in the evenings because I'd like to work in London.",
          prompt: "Why is Kamola studying English?",
          options: ["Because she is an English teacher.", "Because she'd like to work in London.", "Because she wants to be a nurse."], answer: 1,
          wrong: {
            2: { en: "She is already a nurse.", ru: "Она уже медсестра.", uz: "U allaqachon hamshira." },
          },
          hint: { en: "Listen for «because».", ru: "Слушайте после «because».", uz: "«because» dan keyingi qismga quloq soling." },
          why: { en: "«…because I'd like to work in London.»", ru: "«…because I'd like to work in London» — она хочет работать в Лондоне.", uz: "«…because I'd like to work in London» — u Londonda ishlamoqchi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-job-talk-e14", kind: "listen", instr: LISTEN,
          say: "What do you do, Tom? — I'm a chef. I work in a hotel restaurant, and I usually work evening shifts.",
          prompt: "When does Tom usually work?",
          options: ["In the morning", "In the evening", "Only at weekends"], answer: 1,
          hint: { en: "Listen for «shifts».", ru: "Слушайте слово «shifts».", uz: "«shifts» so‘ziga quloq soling." },
          why: { en: "«I usually work evening shifts.»", ru: "«I usually work evening shifts» — обычно он работает в вечерние смены.", uz: "«I usually work evening shifts» — u odatda kechki smenalarda ishlaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-job-talk-e15", kind: "dict", instr: DICT,
          say: "I'm studying law, and I'm in my first year.",
          answer: ["I'm studying law, and I'm in my first year.", "I am studying law, and I am in my first year.", "I'm studying law, and I am in my first year.", "I am studying law, and I'm in my first year."],
          hint: { en: "Two parts joined by and.", ru: "Две части, соединённые and.", uz: "and bilan bog‘langan ikki qism." },
          why: { en: "I'm studying + subject · I'm in my + first / second year.", ru: "I'm studying + предмет · I'm in my + first / second year (курс).", uz: "I'm studying + fan · I'm in my + first / second year (kurs)." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play a job interview. Listen to the Manager and read the Candidate's lines aloud. Then do it again and give your own answers.",
          ru: "Ролевая игра: собеседование. Слушайте менеджера (Manager) и читайте вслух реплики кандидата (Candidate). Затем повторите, отвечая о себе.",
          uz: "Rolli o‘yin: ishga qabul suhbati. Menejerni (Manager) tinglang va nomzod (Candidate) gaplarini ovoz chiqarib o‘qing. Keyin o‘zingiz haqingizda javob berib qaytadan bajaring.",
        },
        lines: [
          { who: "Manager", voice: "f", text: "Hello. Tell me about yourself.", tr: { ru: "Здравствуйте. Расскажите о себе.", uz: "Assalomu alaykum. O‘zingiz haqingizda gapirib bering." } },
          { who: "Candidate", voice: "m", text: "I'm a student at a university in Samarkand. I'm studying languages.", tr: { ru: "Я студент университета в Самарканде. Изучаю иностранные языки.", uz: "Men Samarqanddagi universitet talabasiman. Chet tillarini o‘qiyapman." } },
          { who: "Manager", voice: "f", text: "Why do you want this job?", tr: { ru: "Почему вы хотите эту работу?", uz: "Nega bu ishni xohlaysiz?" } },
          { who: "Candidate", voice: "m", text: "I enjoy working with people, and I'd like to get some experience.", tr: { ru: "Мне нравится работать с людьми, и я хотел бы получить опыт.", uz: "Odamlar bilan ishlashni yaxshi ko‘raman va biroz tajriba orttirmoqchiman." } },
          { who: "Manager", voice: "f", text: "What are you good at?", tr: { ru: "Что у вас хорошо получается?", uz: "Nimani yaxshi qila olasiz?" } },
          { who: "Candidate", voice: "m", text: "I'm good at computers, and I'm very hard-working. I can start next week.", tr: { ru: "Я хорошо разбираюсь в компьютерах и очень трудолюбив. Могу начать на следующей неделе.", uz: "Kompyuterni yaxshi bilaman va juda mehnatkashman. Keyingi haftadan boshlay olaman." } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "A language school is looking for part-time helpers. Write a short message about yourself (60–90 words): what you do or study, your experience, what you are good at, why you want the job and when you can start.",
          ru: "Языковая школа ищет помощников на неполный день. Напишите короткое сообщение о себе (60–90 слов): чем вы занимаетесь или что изучаете, ваш опыт, что у вас хорошо получается, почему вы хотите эту работу и когда можете начать.",
          uz: "Til maktabi yarim stavkali yordamchilar qidiryapti. O‘zingiz haqingizda qisqa xabar yozing (60–90 so‘z): nima ish qilasiz yoki nimani o‘qiysiz, tajribangiz, nimani yaxshi qila olasiz, nega bu ishni xohlaysiz va qachon boshlay olasiz.",
        },
        tips: [
          { en: "Start with I'm a / an… or I'm a student at…", ru: "Начните с I'm a / an… или I'm a student at…", uz: "I'm a / an… yoki I'm a student at… bilan boshlang." },
          { en: "Use I'm good at + -ing and I have … experience (no -s).", ru: "Используйте I'm good at + -ing и I have … experience (без -s).", uz: "I'm good at + -ing va I have … experience (-s siz) iboralarini ishlating." },
          { en: "Finish with when you can start and Best wishes, + your name.", ru: "Закончите тем, когда можете начать, и Best wishes, + ваше имя.", uz: "Qachon boshlay olishingiz va Best wishes, + ismingiz bilan tugating." },
        ],
        model: "Hello,\nMy name is Madina and I'm a student at a university in Tashkent. I'm studying English and German, and I'm in my second year. Last summer I did an internship at a travel company, so I have some experience of working with customers. I'm good at explaining things, and I'm very hard-working. I'd like to work with children and practise teaching. I can work in the afternoons and start next Monday.\nBest wishes,\nMadina",
        modelTr: {
          ru: "Здравствуйте! Меня зовут Мадина, я студентка университета в Ташкенте. Изучаю английский и немецкий, учусь на втором курсе. Прошлым летом я проходила стажировку в туристической компании, поэтому у меня есть опыт работы с клиентами. Я хорошо умею объяснять и очень трудолюбива. Я хотела бы работать с детьми и попрактиковаться в преподавании. Могу работать во второй половине дня и начать в следующий понедельник. С наилучшими пожеланиями, Мадина",
          uz: "Assalomu alaykum! Ismim Madina, Toshkentdagi universitet talabasiman. Ingliz va nemis tillarini o‘qiyapman, ikkinchi kursdaman. O‘tgan yozda sayohat kompaniyasida amaliyot o‘tadim, shuning uchun mijozlar bilan ishlash tajribam bor. Tushuntirishni yaxshi bilaman va juda mehnatkashman. Bolalar bilan ishlab, dars berishni mashq qilmoqchiman. Tushdan keyin ishlay olaman va kelasi dushanbadan boshlashim mumkin. Eng yaxshi tilaklar bilan, Madina",
        },
      },
    ],
    quiz: [
      {
        id: "a2-job-talk-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which question asks about someone's job?",
        options: ["What do you do?", "What is your work?", "What you do?"], answer: 0,
        hint: { en: "Present simple question with do.", ru: "Вопрос в present simple с do.", uz: "do bilan present simple savoli." },
        why: { en: "What do you do? is the natural question about a job.", ru: "What do you do? — естественный вопрос о профессии.", uz: "What do you do? — kasb haqidagi tabiiy savol." },
      },
      {
        id: "a2-job-talk-q2", kind: "fill",
        instr: { en: "Write a or an.", ru: "Впишите a или an.", uz: "a yoki an ni yozing." },
        prompt: "My sister is ___ engineer at a car factory.",
        answer: ["an"],
        hint: { en: "engineer starts with a vowel sound.", ru: "engineer начинается с гласного звука.", uz: "engineer unli tovush bilan boshlanadi." },
        why: { en: "an + vowel sound: an engineer.", ru: "an + гласный звук: an engineer.", uz: "an + unli tovush: an engineer." },
      },
      {
        id: "a2-job-talk-q3", kind: "mc", instr: CHOOSE,
        prompt: "What do you do? — I'm a student. I ___ IT at university.",
        options: ["am studying", "am teaching", "am working"], answer: 0,
        hint: { en: "A student … a subject.", ru: "Студент … предмет.", uz: "Talaba … fan." },
        why: { en: "Students study a subject: I'm studying IT.", ru: "Студент изучает предмет: I'm studying IT.", uz: "Talaba fanni o‘qiydi: I'm studying IT." },
      },
      {
        id: "a2-job-talk-q4", kind: "order", instr: ORDER_Q,
        words: ["What", "are", "you", "good", "at?"], extra: ["in"],
        tr: { ru: "Что у вас хорошо получается?", uz: "Nimani yaxshi qila olasiz?" },
        hint: { en: "good + at, and the preposition goes at the end.", ru: "good + at, предлог в конце.", uz: "good + at, predlog oxirida." },
        why: { en: "What are you good at? — a common interview question.", ru: "What are you good at? — частый вопрос на собеседовании.", uz: "What are you good at? — suhbatlarda ko‘p beriladigan savol." },
      },
      {
        id: "a2-job-talk-q5", kind: "fix", instr: FIX,
        sentence: "I'm good in cooking and working with people.", at: 2, answer: ["at"],
        hint: { en: "good + which preposition?", ru: "good + какой предлог?", uz: "good + qaysi predlog?" },
        why: { en: "good at + -ing: I'm good at cooking.", ru: "Правило: good at + -ing: I'm good at cooking.", uz: "Qoida: good at + -ing: I'm good at cooking." },
      },
    ],
  },
  {
    id: "a2-study-read", level: "a2", unit: "a2-u13", title: "Reading: a school day abroad",
    mins: 20, skills: ["reading", "vocabulary", "writing"],
    goal: {
      en: "You will be able to read a student's article about studying abroad, find the main idea and the details (times, numbers, reasons), guess new words from context, and write about your own school day.",
      ru: "Вы сможете прочитать статью студента об учёбе за границей, понять главную мысль и найти детали (время, числа, причины), догадаться о значении новых слов по контексту и написать о своём учебном дне.",
      uz: "Siz chet elda o‘qish haqidagi talaba maqolasini o‘qib, asosiy fikrni va tafsilotlarni (vaqt, raqamlar, sabablar) topa olasiz, yangi so‘zlar ma’nosini kontekstdan taxmin qilasiz va o‘z o‘quv kuningiz haqida yoza olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How to read an article", ru: "Как читать статью", uz: "Maqolani qanday o‘qish kerak" },
        body: {
          en: "Don't try to understand every word at once. Step 1: read the title and think — what do you expect? Step 2: read the whole text quickly for the main idea (who? where? what about?). Step 3: read the questions, then look for the details in the text: names, numbers, times and words like because and but. Step 4: when you see a new word, look at the words around it and guess. For example: «The teachers are friendly, but they are strict about homework. If you forget to do it, you have to stay after school!» — the second sentence helps you understand strict.",
          ru: "Не пытайтесь сразу понять каждое слово. Шаг 1: прочитайте заголовок и подумайте, чего вы ожидаете. Шаг 2: быстро прочитайте весь текст ради главной мысли (кто? где? о чём?). Шаг 3: прочитайте вопросы, а потом ищите в тексте детали: имена, числа, время, слова because (потому что) и but (но). Шаг 4: встретив новое слово, посмотрите на слова вокруг и догадайтесь. Например: «The teachers are friendly, but they are strict about homework. If you forget to do it, you have to stay after school!» — второе предложение помогает понять слово strict (строгий).",
          uz: "Har bir so‘zni darhol tushunishga urinmang. 1-qadam: sarlavhani o‘qing va o‘ylang — nimani kutyapsiz? 2-qadam: asosiy fikr uchun butun matnni tez o‘qib chiqing (kim? qayerda? nima haqida?). 3-qadam: savollarni o‘qing, keyin matndan tafsilotlarni qidiring: ismlar, raqamlar, vaqt va because (chunki), but (lekin) so‘zlari. 4-qadam: yangi so‘zni ko‘rsangiz, atrofidagi so‘zlarga qarab ma’nosini taxmin qiling. Masalan: «The teachers are friendly, but they are strict about homework. If you forget to do it, you have to stay after school!» — ikkinchi gap strict (qattiqqo‘l) so‘zini tushunishga yordam beradi.",
        },
        rules: [
          { en: "First reading: fast, for the main idea. Second reading: slow, for details.", ru: "Первое чтение — быстро, ради главной мысли. Второе — медленно, ради деталей.", uz: "Birinchi o‘qish — tez, asosiy fikr uchun. Ikkinchisi — sekin, tafsilotlar uchun." },
          { en: "Look for numbers and times: eighteen students, quarter to nine, half past three.", ru: "Ищите числа и время: eighteen students, quarter to nine, half past three.", uz: "Raqam va vaqtlarni qidiring: eighteen students, quarter to nine, half past three." },
          { en: "because gives a reason; but shows a change or a contrast.", ru: "because вводит причину; but показывает противопоставление.", uz: "because sababni bildiradi; but qarama-qarshilikni ko‘rsatadi." },
        ],
        pattern: "title → main idea → questions → details → guess new words",
      },
      {
        t: "explain",
        head: { en: "School life abroad: useful words", ru: "Школьная жизнь за границей: полезные слова", uz: "Chet eldagi maktab hayoti: foydali so‘zlar" },
        body: {
          en: "An exchange student studies in another country for some months or a year and often lives with a host family (a local family). In many British schools students wear a uniform, often with a tie, eat lunch in the canteen and can join clubs after lessons. The word abroad means «in or to another country» and it never takes a preposition: study abroad, go abroad, live abroad — NOT «in abroad» or «to abroad». Also notice the verb patterns from this unit in the text: enjoy wearing, don't mind it, forget to do, practise speaking, learning to say, hope to study.",
          ru: "Exchange student — студент по обмену: он учится в другой стране несколько месяцев или год и часто живёт в host family (принимающей семье). Во многих британских школах ученики носят uniform (форму), часто с tie (галстуком), обедают в canteen (столовой) и после уроков могут ходить в clubs (кружки, клубы). Слово abroad значит «за границей / за границу» и никогда не употребляется с предлогом: study abroad, go abroad, live abroad — НЕ «in abroad» и не «to abroad». Обратите внимание и на глагольные модели из этого раздела в тексте: enjoy wearing, don't mind it, forget to do, practise speaking, learning to say, hope to study.",
          uz: "Exchange student — almashinuv talabasi: u bir necha oy yoki bir yil boshqa mamlakatda o‘qiydi va ko‘pincha host family (qabul qiluvchi oila) bilan yashaydi. Ko‘p Britaniya maktablarida o‘quvchilar uniform (maktab formasi), ko‘pincha tie (galstuk) bilan kiyadi, canteen (oshxona)da tushlik qiladi va darsdan keyin clubs (to‘garaklar)ga qatnashishi mumkin. abroad so‘zi «chet elda / chet elga» degani va hech qachon predlog bilan kelmaydi: study abroad, go abroad, live abroad — «in abroad» yoki «to abroad» XATO. Matnda shu bo‘limdagi fe’l qoliplariga ham e’tibor bering: enjoy wearing, don't mind it, forget to do, practise speaking, learning to say, hope to study.",
        },
        rules: [
          { en: "study / live / go abroad — no in, no to.", ru: "study / live / go abroad — без in и без to.", uz: "study / live / go abroad — in ham, to ham kerak emas." },
          { en: "live with a host family (NOT live in a family).", ru: "live with a host family — жить в принимающей семье (НЕ live in a family).", uz: "live with a host family — qabul qiluvchi oila bilan yashamoq (live in a family emas)." },
          { en: "be strict about something: Our teacher is strict about phones in class.", ru: "be strict about something — быть строгим в чём-то: Our teacher is strict about phones in class.", uz: "be strict about something — biror narsada qattiqqo‘l bo‘lmoq: Our teacher is strict about phones in class." },
        ],
        pattern: "study abroad · live with a host family · strict about + noun",
      },
      {
        t: "reading",
        title: "My school day in Bristol — by Jasur, 16",
        text: "Last September I left Samarkand and came to Bristol, in England, as an exchange student. I'm living with a host family, the Taylors, and I'm going to stay here until June.\n\nMy school day starts at quarter to nine, so it's later than at home. Every morning I put on my uniform: a black jacket, a white shirt and a blue tie. I didn't enjoy wearing a tie at first, but now I don't mind it. Our classes are small — only eighteen students — and we often work in groups. The teachers are friendly, but they are strict about homework. If you forget to do it, you have to stay after school!\n\nMy favourite subject is chemistry because we do a lot of experiments. Lunch is at half past twelve in the school canteen. After lunch I usually practise speaking English with my friend Ben, and he is learning to say a few words in Uzbek.\n\nSchool finishes at half past three, but I often stay for the chess club. In the evenings I do my homework and call my parents. Studying abroad isn't always easy, but my English is improving every day. Next year I hope to study engineering at university.",
        tr: {
          ru: "В сентябре я уехал из Самарканда и приехал в Бристоль, в Англию, как студент по обмену. Я живу в принимающей семье, у Тейлоров, и пробуду здесь до июня.\n\nМой учебный день начинается без четверти девять, то есть позже, чем дома. Каждое утро я надеваю форму: чёрный пиджак, белую рубашку и синий галстук. Сначала мне не нравилось носить галстук, но теперь я не против. Классы у нас маленькие — всего восемнадцать учеников, — и мы часто работаем в группах. Учителя дружелюбные, но строгие насчёт домашнего задания. Если забудешь его сделать, придётся остаться после уроков!\n\nМой любимый предмет — химия, потому что мы проводим много опытов. Обед в половине первого в школьной столовой. После обеда я обычно тренируюсь говорить по-английски с моим другом Беном, а он учится говорить несколько слов по-узбекски.\n\nУроки заканчиваются в половине четвёртого, но я часто остаюсь на шахматный кружок. По вечерам я делаю домашнее задание и звоню родителям. Учиться за границей не всегда легко, но мой английский с каждым днём становится лучше. В следующем году я надеюсь изучать инженерное дело в университете.",
          uz: "O‘tgan sentabrda men Samarqanddan jo‘nab, almashinuv talabasi sifatida Angliyaning Bristol shahriga keldim. Qabul qiluvchi oila — Teylorlar oilasi bilan yashayapman va bu yerda iyungacha qolaman.\n\nO‘quv kunim soat to‘qqizga chorak qolganda boshlanadi, ya’ni uydagidan kechroq. Har kuni ertalab maktab formamni kiyaman: qora pidjak, oq ko‘ylak va ko‘k galstuk. Avvaliga galstuk taqish menga yoqmasdi, lekin hozir qarshi emasman. Sinflarimiz kichik — atigi o‘n sakkiz o‘quvchi — va biz ko‘pincha guruhlarda ishlaymiz. O‘qituvchilar samimiy, lekin uy vazifasi masalasida qattiqqo‘l. Agar uni bajarishni unutsang, darsdan keyin qolishing kerak bo‘ladi!\n\nSevimli fanim — kimyo, chunki biz ko‘p tajribalar o‘tkazamiz. Tushlik soat o‘n ikki yarimda maktab oshxonasida bo‘ladi. Tushlikdan keyin odatda do‘stim Ben bilan ingliz tilida gapirishni mashq qilaman, u esa o‘zbekcha bir necha so‘z aytishni o‘rganyapti.\n\nDarslar soat uch yarimda tugaydi, lekin men ko‘pincha shaxmat to‘garagiga qolaman. Kechqurunlari uy vazifamni bajaraman va ota-onamga qo‘ng‘iroq qilaman. Chet elda o‘qish har doim ham oson emas, lekin ingliz tilim kundan-kunga yaxshilanyapti. Kelasi yili universitetda muhandislikni o‘qishga umid qilaman.",
        },
        note: {
          en: "Read the text once quickly for the main idea. Then read the questions and look for the details.",
          ru: "Сначала быстро прочитайте текст ради главной мысли. Затем прочитайте вопросы и ищите детали.",
          uz: "Avval matnni asosiy fikr uchun tez o‘qib chiqing. Keyin savollarni o‘qing va tafsilotlarni qidiring.",
        },
      },
      {
        t: "examples",
        items: [
          { en: "I came to Bristol as an exchange student.", tr: { ru: "Я приехал в Бристоль как студент по обмену.", uz: "Bristolga almashinuv talabasi sifatida keldim." }, hl: "exchange student" },
          { en: "I'm living with a host family.", tr: { ru: "Я живу в принимающей семье.", uz: "Qabul qiluvchi oila bilan yashayapman." }, hl: "with a host family" },
          { en: "My school day starts at quarter to nine.", tr: { ru: "Мой учебный день начинается без четверти девять.", uz: "O‘quv kunim to‘qqizga chorak qolganda boshlanadi." }, hl: "at quarter to nine" },
          {
            en: "I didn't enjoy wearing a tie at first, but now I don't mind it.", tr: { ru: "Сначала мне не нравилось носить галстук, но теперь я не против.", uz: "Avvaliga galstuk taqish menga yoqmasdi, lekin hozir qarshi emasman." }, hl: "enjoy wearing",
            note: { en: "enjoy + -ing, from the grammar lesson.", ru: "enjoy + -ing — из урока грамматики.", uz: "enjoy + -ing — grammatika darsidan." },
          },
          { en: "The teachers are strict about homework.", tr: { ru: "Учителя строги насчёт домашнего задания.", uz: "O‘qituvchilar uy vazifasi masalasida qattiqqo‘l." }, hl: "strict about" },
          {
            en: "If you forget to do it, you have to stay after school.", tr: { ru: "Если забудешь его сделать, придётся остаться после уроков.", uz: "Agar uni bajarishni unutsang, darsdan keyin qolishing kerak." }, hl: "forget to do",
            note: { en: "forget to do = not remember to do something.", ru: "forget to do — забыть сделать что-то.", uz: "forget to do — biror ishni qilishni unutmoq." },
          },
          { en: "We do a lot of experiments in chemistry.", tr: { ru: "На химии мы проводим много опытов.", uz: "Kimyo darsida ko‘p tajribalar o‘tkazamiz." }, hl: "experiments" },
          { en: "Lunch is at half past twelve in the school canteen.", tr: { ru: "Обед в половине первого в школьной столовой.", uz: "Tushlik soat o‘n ikki yarimda maktab oshxonasida." }, hl: "canteen" },
          { en: "Studying abroad isn't always easy.", tr: { ru: "Учиться за границей не всегда легко.", uz: "Chet elda o‘qish har doim ham oson emas." }, hl: "abroad" },
          { en: "My English is improving every day.", tr: { ru: "Мой английский становится лучше с каждым днём.", uz: "Ingliz tilim kundan-kunga yaxshilanyapti." }, hl: "improving" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "exchange student", ipa: "/ɪksˈtʃeɪndʒ ˌstjuː.dənt/", pos: "noun", def: { en: "a student who studies in another country for some time", ru: "студент, который какое-то время учится в другой стране", uz: "ma’lum muddat boshqa mamlakatda o‘qiydigan talaba" }, tr: { ru: "студент по обмену", uz: "almashinuv talabasi" }, ex: "We have two exchange students from Korea.", exTr: { ru: "У нас два студента по обмену из Кореи.", uz: "Bizda Koreyadan kelgan ikkita almashinuv talabasi bor." } },
          { w: "host family", ipa: "/ˈhəʊst ˌfæm.əl.i/", pos: "noun", def: { en: "a local family that a foreign student lives with", ru: "местная семья, у которой живёт иностранный студент", uz: "chet ellik talaba birga yashaydigan mahalliy oila" }, tr: { ru: "принимающая семья", uz: "qabul qiluvchi oila" }, ex: "My host family is very kind.", exTr: { ru: "Моя принимающая семья очень добрая.", uz: "Meni qabul qilgan oila juda mehribon." } },
          { w: "abroad", ipa: "/əˈbrɔːd/", pos: "adverb", def: { en: "in or to another country (no preposition before it)", ru: "за границей / за границу (без предлога)", uz: "chet elda / chet elga (predlogsiz)" }, tr: { ru: "за границей", uz: "chet elda" }, ex: "Many students want to study abroad.", exTr: { ru: "Многие студенты хотят учиться за границей.", uz: "Ko‘p talabalar chet elda o‘qishni xohlaydi." } },
          { w: "uniform", ipa: "/ˈjuː.nɪ.fɔːm/", pos: "noun", def: { en: "special clothes that all students or workers in a place wear", ru: "одинаковая одежда, которую носят все ученики или работники", uz: "bir joydagi barcha o‘quvchilar yoki xodimlar kiyadigan bir xil kiyim" }, tr: { ru: "форма", uz: "forma" }, ex: "Our school uniform is dark blue.", exTr: { ru: "Наша школьная форма тёмно-синяя.", uz: "Maktab formamiz to‘q ko‘k rangda." } },
          { w: "tie", ipa: "/taɪ/", pos: "noun", def: { en: "a long piece of cloth that men and boys wear round the neck with a shirt", ru: "длинная полоска ткани, которую носят на шее с рубашкой", uz: "ko‘ylak bilan bo‘yinga taqiladigan uzun mato" }, tr: { ru: "галстук", uz: "galstuk" }, ex: "He wears a tie to work every day.", exTr: { ru: "Он каждый день ходит на работу в галстуке.", uz: "U har kuni ishga galstuk taqib boradi." } },
          { w: "strict", ipa: "/strɪkt/", pos: "adjective", def: { en: "having firm rules and wanting people to follow them", ru: "требующий строго соблюдать правила", uz: "qoidalarga qat’iy rioya qilishni talab qiladigan" }, tr: { ru: "строгий", uz: "qattiqqo‘l" }, ex: "Our maths teacher is very strict.", exTr: { ru: "Наш учитель математики очень строгий.", uz: "Matematika o‘qituvchimiz juda qattiqqo‘l." } },
          { w: "experiment", ipa: "/ɪkˈsper.ɪ.mənt/", pos: "noun", def: { en: "a scientific test to learn something new", ru: "научная проверка, опыт, чтобы узнать что-то новое", uz: "yangi narsa bilish uchun o‘tkaziladigan ilmiy sinov" }, tr: { ru: "опыт, эксперимент", uz: "tajriba, eksperiment" }, ex: "Today we did an experiment with water and salt.", exTr: { ru: "Сегодня мы провели опыт с водой и солью.", uz: "Bugun suv va tuz bilan tajriba o‘tkazdik." } },
          { w: "canteen", ipa: "/kænˈtiːn/", pos: "noun", def: { en: "a place in a school or office where people eat", ru: "место в школе или офисе, где едят", uz: "maktab yoki ishxonada ovqatlanadigan joy" }, tr: { ru: "столовая", uz: "oshxona" }, ex: "The food in the canteen is cheap.", exTr: { ru: "Еда в столовой дешёвая.", uz: "Oshxonadagi ovqat arzon." } },
          { w: "club", ipa: "/klʌb/", pos: "noun", def: { en: "a group of people who meet to do an activity together", ru: "группа людей, которые собираются заниматься чем-то вместе (кружок)", uz: "birga mashg‘ulot qilish uchun yig‘iladigan odamlar guruhi (to‘garak)" }, tr: { ru: "клуб, кружок", uz: "to‘garak, klub" }, ex: "She goes to the drama club on Tuesdays.", exTr: { ru: "По вторникам она ходит в театральный кружок.", uz: "U seshanba kunlari teatr to‘garagiga boradi." } },
          { w: "improve", ipa: "/ɪmˈpruːv/", pos: "verb", def: { en: "to get better, or to make something better", ru: "становиться лучше или делать что-то лучше", uz: "yaxshilanmoq yoki biror narsani yaxshilamoq" }, tr: { ru: "улучшать(ся)", uz: "yaxshilamoq, yaxshilanmoq" }, ex: "Reading every day helps you improve your English.", exTr: { ru: "Ежедневное чтение помогает улучшить английский.", uz: "Har kuni o‘qish ingliz tilingizni yaxshilashga yordam beradi." } },
          { w: "engineering", ipa: "/ˌen.dʒɪˈnɪə.rɪŋ/", pos: "noun", def: { en: "the study of how to design and build machines, roads, bridges and so on", ru: "наука о том, как проектировать и строить машины, дороги, мосты и т. д.", uz: "mashina, yo‘l, ko‘prik va hokazolarni loyihalash va qurish haqidagi fan" }, tr: { ru: "инженерное дело", uz: "muhandislik" }, ex: "My cousin studies engineering in Moscow.", exTr: { ru: "Мой двоюродный брат изучает инженерное дело в Москве.", uz: "Amakivachcham Moskvada muhandislikni o‘qiydi." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I want to study in abroad.", right: "I want to study abroad.",
            why: { en: "abroad never takes a preposition: study abroad, go abroad.", ru: "abroad никогда не употребляется с предлогом: study abroad, go abroad.", uz: "abroad hech qachon predlog bilan kelmaydi: study abroad, go abroad." },
          },
          {
            wrong: "I live in a host family.", right: "I live with a host family.",
            why: { en: "You live with people: with a host family, with my parents.", ru: "С людьми живут with: with a host family, with my parents.", uz: "Odamlar bilan yashash with orqali beriladi: with a host family, with my parents." },
          },
          {
            wrong: "Our teachers are very strong about homework.", right: "Our teachers are very strict about homework.",
            why: { en: "strong = физически сильный / kuchli. For rules, use strict.", ru: "strong — физически сильный. О правилах говорят strict (строгий).", uz: "strong — jismonan kuchli. Qoidalar haqida strict (qattiqqo‘l) deyiladi." },
          },
          {
            wrong: "My English is improving every days.", right: "My English is improving every day.",
            why: { en: "every + singular noun: every day, every week.", ru: "После every — единственное число: every day, every week.", uz: "every dan keyin birlik keladi: every day, every week." },
          },
          {
            wrong: "School starts in quarter to nine.", right: "School starts at quarter to nine.",
            why: { en: "Use at with clock times.", ru: "С точным временем — at.", uz: "Aniq vaqt bilan at ishlatiladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-study-read-e1", kind: "mc", instr: CHOOSE,
          prompt: "What is the text mainly about?",
          options: ["Jasur's life as a student in England", "How to find a host family", "Chess clubs in Bristol"], answer: 0,
          hint: { en: "Think about the whole text, not one sentence.", ru: "Думайте обо всём тексте, а не об одном предложении.", uz: "Bitta gap emas, butun matn haqida o‘ylang." },
          why: { en: "The whole text describes Jasur's school day and life as an exchange student in Bristol.", ru: "Весь текст описывает учебный день и жизнь Джасура как студента по обмену в Бристоле.", uz: "Butun matn Jasurning Bristoldagi almashinuv talabasi sifatidagi o‘quv kuni va hayotini tasvirlaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-study-read-e2", kind: "mc", instr: CHOOSE,
          prompt: "Where is Jasur from?",
          options: ["Bristol", "Samarkand", "Tashkent"], answer: 1,
          hint: { en: "Look at the first sentence.", ru: "Посмотрите первое предложение.", uz: "Birinchi gapga qarang." },
          why: { en: "«Last September I left Samarkand and came to Bristol.»", ru: "«Last September I left Samarkand and came to Bristol» — он уехал из Самарканда.", uz: "«Last September I left Samarkand and came to Bristol» — u Samarqanddan kelgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-study-read-e3", kind: "mc", instr: CHOOSE,
          prompt: "How long is Jasur staying in England?",
          options: ["Until June", "For one month", "For two years"], answer: 0,
          hint: { en: "Look for «until».", ru: "Найдите слово «until».", uz: "«until» so‘zini toping." },
          why: { en: "«I'm going to stay here until June.» He came in September.", ru: "«I'm going to stay here until June» — с сентября до июня.", uz: "«I'm going to stay here until June» — sentabrdan iyungacha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-study-read-e4", kind: "mc", instr: CHOOSE,
          prompt: "Why does Jasur say «it's later than at home»?",
          options: ["Because he gets up late.", "Because school in Samarkand starts earlier.", "Because the bus is slow."], answer: 1,
          hint: { en: "Compare the start of school in Bristol and at home.", ru: "Сравните начало уроков в Бристоле и дома.", uz: "Bristol va uydagi dars boshlanish vaqtini solishtiring." },
          why: { en: "School in Bristol starts at quarter to nine — later than his school at home.", ru: "В Бристоле уроки начинаются без четверти девять — позже, чем в его школе дома.", uz: "Bristolda darslar to‘qqizga chorak qolganda boshlanadi — uydagi maktabidan kechroq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-study-read-e5", kind: "fill",
          instr: { en: "Write a number from the text.", ru: "Впишите число из текста.", uz: "Matndagi raqamni yozing." },
          prompt: "There are only ___ students in Jasur's classes.",
          answer: ["eighteen", "18"],
          tr: { ru: "В классах Джасура всего ___ учеников.", uz: "Jasurning sinflarida atigi ___ o‘quvchi bor." },
          hint: { en: "Paragraph 2: «Our classes are small…»", ru: "Абзац 2: «Our classes are small…»", uz: "2-xatboshi: «Our classes are small…»" },
          why: { en: "«Our classes are small — only eighteen students.»", ru: "«Our classes are small — only eighteen students» — всего восемнадцать.", uz: "«Our classes are small — only eighteen students» — atigi o‘n sakkiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-study-read-e6", kind: "multi",
          instr: { en: "Choose all the sentences that are true about the text.", ru: "Выберите все предложения, которые соответствуют тексту.", uz: "Matnga mos keladigan barcha gaplarni tanlang." },
          prompt: "What is true?",
          options: ["Jasur's classes are small.", "He loved wearing a tie from the first day.", "The teachers don't care about homework.", "The students often work in groups.", "Lunch is in the school canteen."],
          answer: [0, 3, 4],
          hint: { en: "Check each sentence in the text. Be careful with «at first» and «strict».", ru: "Проверьте каждое предложение по тексту. Внимательно с «at first» и «strict».", uz: "Har bir gapni matn bilan tekshiring. «at first» va «strict» ga e’tibor bering." },
          why: { en: "True: small classes, group work, lunch in the canteen. False: he didn't enjoy the tie at first, and the teachers are strict about homework.", ru: "Верно: маленькие классы, работа в группах, обед в столовой. Неверно: сначала галстук ему не нравился, а учителя строги насчёт домашнего задания.", uz: "To‘g‘ri: kichik sinflar, guruhda ishlash, oshxonada tushlik. Noto‘g‘ri: avvaliga galstuk unga yoqmagan, o‘qituvchilar esa uy vazifasida qattiqqo‘l." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-study-read-e7", kind: "mc",
          instr: { en: "Guess the meaning from context.", ru: "Догадайтесь о значении по контексту.", uz: "Ma’nosini kontekstdan taxmin qiling." },
          prompt: "«The teachers are friendly, but they are strict about homework. If you forget to do it, you have to stay after school!» Here, strict means…",
          options: ["they have firm rules and want you to follow them", "they never give homework", "they are relaxed and don't check anything"], answer: 0,
          hint: { en: "What happens if you forget your homework?", ru: "Что будет, если забыть домашнее задание?", uz: "Uy vazifasini unutsangiz nima bo‘ladi?" },
          why: { en: "You have to stay after school — so the rules are firm: strict = строгий / qattiqqo‘l.", ru: "Придётся остаться после уроков — значит, правила жёсткие: strict — строгий.", uz: "Darsdan keyin qolish kerak — demak qoidalar qat’iy: strict — qattiqqo‘l." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-study-read-e8", kind: "mc", instr: CHOOSE,
          prompt: "Why is chemistry Jasur's favourite subject?",
          options: ["The teacher is from Samarkand.", "They do a lot of experiments.", "There is no homework."], answer: 1,
          hint: { en: "Look for «because».", ru: "Найдите «because».", uz: "«because» ni toping." },
          why: { en: "«My favourite subject is chemistry because we do a lot of experiments.»", ru: "«…because we do a lot of experiments» — потому что они проводят много опытов.", uz: "«…because we do a lot of experiments» — chunki ular ko‘p tajriba o‘tkazishadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-study-read-e9", kind: "match",
          instr: { en: "Match the word from the text with its meaning.", ru: "Соедините слово из текста с его значением.", uz: "Matndagi so‘zni uning ma’nosi bilan moslang." },
          pairs: [
            { en: "host family", m: { en: "a local family a foreign student lives with", ru: "местная семья, у которой живёт иностранный студент", uz: "chet ellik talaba yashaydigan mahalliy oila" } },
            { en: "canteen", m: { en: "a place in a school where you eat", ru: "место в школе, где едят", uz: "maktabda ovqatlanadigan joy" } },
            { en: "uniform", m: { en: "the same clothes for all students", ru: "одинаковая одежда для всех учеников", uz: "barcha o‘quvchilar uchun bir xil kiyim" } },
            { en: "abroad", m: { en: "in another country", ru: "за границей", uz: "chet elda" } },
            { en: "improve", m: { en: "get better", ru: "становиться лучше", uz: "yaxshilanmoq" } },
          ],
          hint: { en: "Find each word in the text and read the sentence around it.", ru: "Найдите каждое слово в тексте и прочитайте предложение вокруг него.", uz: "Har bir so‘zni matndan topib, atrofidagi gapni o‘qing." },
          why: { en: "host family = принимающая семья / qabul qiluvchi oila · canteen = столовая / oshxona · uniform = форма / forma · abroad = за границей / chet elda · improve = улучшаться / yaxshilanmoq.", ru: "host family — принимающая семья · canteen — столовая · uniform — форма · abroad — за границей · improve — улучшаться.", uz: "host family — qabul qiluvchi oila · canteen — oshxona · uniform — forma · abroad — chet elda · improve — yaxshilanmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-study-read-e10", kind: "mc", instr: CHOOSE,
          prompt: "What is Jasur's friend Ben doing?",
          options: ["He is learning a few words in Uzbek.", "He is teaching chemistry.", "He is going to Samarkand next week."], answer: 0,
          hint: { en: "Paragraph 3, the last sentence.", ru: "Абзац 3, последнее предложение.", uz: "3-xatboshi, oxirgi gap." },
          why: { en: "«…he is learning to say a few words in Uzbek.»", ru: "«…he is learning to say a few words in Uzbek» — он учится говорить несколько слов по-узбекски.", uz: "«…he is learning to say a few words in Uzbek» — u o‘zbekcha bir necha so‘z aytishni o‘rganyapti." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-study-read-e11", kind: "fill",
          instr: { en: "Complete with two words from the text.", ru: "Дополните двумя словами из текста.", uz: "Matndagi ikki so‘z bilan to‘ldiring." },
          prompt: "If you forget ___ your homework, you have to stay after school.",
          answer: ["to do"],
          tr: { ru: "Если забудешь сделать домашнее задание, придётся остаться после уроков.", uz: "Agar uy vazifangni bajarishni unutsang, darsdan keyin qolishing kerak." },
          hint: { en: "forget + to + verb. Which verb goes with homework?", ru: "forget + to + глагол. Какой глагол сочетается с homework?", uz: "forget + to + fe’l. homework bilan qaysi fe’l keladi?" },
          why: { en: "forget to do = not remember to do it; we do homework.", ru: "forget to do — забыть сделать; домашнее задание do.", uz: "forget to do — qilishni unutmoq; uy vazifasi do qilinadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-study-read-e12", kind: "order", instr: ORDER_Q,
          words: ["What", "does", "Jasur", "hope", "to", "study?"], extra: ["studying"],
          tr: { ru: "Что Джасур надеется изучать?", uz: "Jasur nimani o‘qishga umid qiladi?" },
          hint: { en: "hope + to + base verb.", ru: "hope + to + начальная форма.", uz: "hope + to + asosiy shakl." },
          why: { en: "What does Jasur hope to study? — Engineering.", ru: "What does Jasur hope to study? — Engineering (инженерное дело).", uz: "What does Jasur hope to study? — Engineering (muhandislik)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-study-read-e13", kind: "fix", instr: FIX,
          sentence: "Jasur enjoys play chess after school.", at: 2, answer: ["playing"],
          hint: { en: "enjoy + ?", ru: "enjoy + ?", uz: "enjoy + ?" },
          why: { en: "enjoy + -ing: Jasur enjoys playing chess.", ru: "Правило: enjoy + -ing: Jasur enjoys playing chess.", uz: "Qoida: enjoy + -ing: Jasur enjoys playing chess." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-study-read-e14", kind: "fix", instr: FIX,
          sentence: "He lives in a host family in Bristol.", at: 2, answer: ["with"],
          hint: { en: "You live … people.", ru: "С людьми живут …", uz: "Odamlar … yashaladi." },
          why: { en: "live with a host family — with people, we use with.", ru: "live with a host family — с людьми используем with.", uz: "live with a host family — odamlar bilan with ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-study-read-e15", kind: "listen", instr: LISTEN,
          say: "Every morning I put on my uniform: a black jacket, a white shirt and a blue tie.",
          prompt: "What colour is Jasur's tie?",
          options: ["Black", "White", "Blue"], answer: 2,
          wrong: {
            0: { en: "Black is the jacket.", ru: "Чёрный — это пиджак.", uz: "Qora — bu pidjak." },
            1: { en: "White is the shirt.", ru: "Белая — это рубашка.", uz: "Oq — bu ko‘ylak." },
          },
          hint: { en: "Listen for the word just before «tie».", ru: "Слушайте слово прямо перед «tie».", uz: "«tie» dan oldingi so‘zga quloq soling." },
          why: { en: "«…and a blue tie.»", ru: "«…and a blue tie» — синий галстук.", uz: "«…and a blue tie» — ko‘k galstuk." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-study-read-e16", kind: "dict", instr: DICT,
          say: "Studying abroad isn't always easy.",
          answer: ["Studying abroad isn't always easy.", "Studying abroad is not always easy."],
          hint: { en: "Five words. abroad has no preposition.", ru: "Пять слов. abroad без предлога.", uz: "Besh so‘z. abroad predlogsiz." },
          why: { en: "Studying abroad isn't always easy. — the -ing form is the subject here.", ru: "Studying abroad isn't always easy. — здесь форма на -ing является подлежащим.", uz: "Studying abroad isn't always easy. — bu yerda -ing shakli ega vazifasida." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat these sentences from the text. Then tell a partner about your own school day in three or four sentences.",
          ru: "Послушайте и повторите предложения из текста. Затем расскажите партнёру о своём учебном дне в трёх-четырёх предложениях.",
          uz: "Matndagi gaplarni tinglang va takrorlang. Keyin sherigingizga o‘z o‘quv kuningiz haqida uch-to‘rt gap bilan gapirib bering.",
        },
        lines: [
          { voice: "m", text: "I came to Bristol as an exchange student.", tr: { ru: "Я приехал в Бристоль как студент по обмену.", uz: "Bristolga almashinuv talabasi sifatida keldim." } },
          { voice: "f", text: "My school day starts at quarter to nine.", tr: { ru: "Мой учебный день начинается без четверти девять.", uz: "O‘quv kunim to‘qqizga chorak qolganda boshlanadi." } },
          { voice: "m2", text: "The teachers are friendly, but they are strict about homework.", tr: { ru: "Учителя дружелюбные, но строгие насчёт домашнего задания.", uz: "O‘qituvchilar samimiy, lekin uy vazifasida qattiqqo‘l." } },
          { voice: "f2", text: "After lunch I practise speaking English with my friend.", tr: { ru: "После обеда я тренируюсь говорить по-английски с другом.", uz: "Tushlikdan keyin do‘stim bilan ingliz tilida gapirishni mashq qilaman." } },
          { voice: "m", text: "Next year I hope to study engineering.", tr: { ru: "В следующем году я надеюсь изучать инженерное дело.", uz: "Kelasi yili muhandislikni o‘qishga umid qilaman." } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Write about your school or university day for a student magazine (60–90 words). When does it start and finish? What subjects do you have? Where do you have lunch? What do you do after classes? What do you enjoy, and what is difficult?",
          ru: "Напишите для студенческого журнала о своём учебном дне в школе или университете (60–90 слов). Когда он начинается и заканчивается? Какие у вас предметы? Где вы обедаете? Что делаете после занятий? Что вам нравится, а что даётся трудно?",
          uz: "Talabalar jurnali uchun maktab yoki universitetdagi o‘quv kuningiz haqida yozing (60–90 so‘z). U qachon boshlanib, qachon tugaydi? Qanday fanlaringiz bor? Qayerda tushlik qilasiz? Darsdan keyin nima qilasiz? Sizga nima yoqadi va nima qiyin?",
        },
        tips: [
          { en: "Use at with times: at eight o'clock, at half past two.", ru: "С временем используйте at: at eight o'clock, at half past two.", uz: "Vaqt bilan at ishlating: at eight o'clock, at half past two." },
          { en: "Give reasons with because, and contrasts with but.", ru: "Объясняйте причины с because, противопоставления — с but.", uz: "Sabablarni because, qarama-qarshilikni but bilan bering." },
          { en: "Try to use enjoy + -ing and hope / want + to.", ru: "Постарайтесь использовать enjoy + -ing и hope / want + to.", uz: "enjoy + -ing va hope / want + to dan foydalanishga harakat qiling." },
        ],
        model: "My school day in Tashkent starts at eight o'clock, so I get up at half past six. We have six lessons a day, and my favourite subject is English because our teacher is very funny. At twelve we have lunch in the canteen with my friends. After school I go to the football club twice a week. I enjoy playing in a team, but physics is difficult for me. I need to study more, because next year I hope to go to university.",
        modelTr: {
          ru: "Мой учебный день в Ташкенте начинается в восемь часов, поэтому я встаю в половине седьмого. У нас шесть уроков в день, и мой любимый предмет — английский, потому что наш учитель очень весёлый. В двенадцать мы с друзьями обедаем в столовой. После уроков я два раза в неделю хожу в футбольную секцию. Мне нравится играть в команде, но физика даётся мне трудно. Мне нужно больше заниматься, потому что в следующем году я надеюсь поступить в университет.",
          uz: "Toshkentdagi o‘quv kunim soat sakkizda boshlanadi, shuning uchun men olti yarimda turaman. Kuniga oltita darsimiz bor, sevimli fanim esa ingliz tili, chunki o‘qituvchimiz juda quvnoq. Soat o‘n ikkida do‘stlarim bilan oshxonada tushlik qilamiz. Darsdan keyin haftada ikki marta futbol to‘garagiga boraman. Jamoada o‘ynash menga yoqadi, lekin fizika men uchun qiyin. Ko‘proq o‘qishim kerak, chunki kelasi yili universitetga kirishga umid qilaman.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-study-read-q1", kind: "mc", instr: CHOOSE,
        prompt: "What time does Jasur's school day start?",
        options: ["At half past eight", "At quarter to nine", "At half past three"], answer: 1,
        hint: { en: "Paragraph 2, first sentence.", ru: "Абзац 2, первое предложение.", uz: "2-xatboshi, birinchi gap." },
        why: { en: "«My school day starts at quarter to nine» (8:45). Half past three is when it finishes.", ru: "«My school day starts at quarter to nine» (8:45). В половине четвёртого уроки заканчиваются.", uz: "«My school day starts at quarter to nine» (8:45). Uch yarimda darslar tugaydi." },
      },
      {
        id: "a2-study-read-q2", kind: "mc", instr: CHOOSE,
        prompt: "What does Jasur often do after school?",
        options: ["He stays for the chess club.", "He works in a café.", "He plays football with Ben."], answer: 0,
        hint: { en: "Paragraph 4.", ru: "Абзац 4.", uz: "4-xatboshi." },
        why: { en: "«School finishes at half past three, but I often stay for the chess club.»", ru: "«…but I often stay for the chess club» — он часто остаётся на шахматный кружок.", uz: "«…but I often stay for the chess club» — u ko‘pincha shaxmat to‘garagiga qoladi." },
      },
      {
        id: "a2-study-read-q3", kind: "fill",
        instr: { en: "Complete with a word from the text.", ru: "Дополните словом из текста.", uz: "Matndagi so‘z bilan to‘ldiring." },
        prompt: "Jasur's English is ___ every day.",
        answer: ["improving", "getting better"],
        hint: { en: "It means «getting better». It ends in -ing.", ru: "Значит «становится лучше». Оканчивается на -ing.", uz: "«Yaxshilanyapti» degani. -ing bilan tugaydi." },
        why: { en: "«…my English is improving every day.»", ru: "«…my English is improving every day» — английский улучшается с каждым днём.", uz: "«…my English is improving every day» — ingliz tili kundan-kunga yaxshilanyapti." },
      },
      {
        id: "a2-study-read-q4", kind: "mc", instr: CHOOSE,
        prompt: "An exchange student is…",
        options: ["a student who studies in another country for some time", "a student who changes money at the bank", "a teacher from another country"], answer: 0,
        hint: { en: "Think about Jasur.", ru: "Вспомните Джасура.", uz: "Jasurni eslang." },
        why: { en: "Jasur is an exchange student: he studies in England for a year and then goes home.", ru: "Джасур — студент по обмену: он учится в Англии год, а потом возвращается домой.", uz: "Jasur — almashinuv talabasi: u Angliyada bir yil o‘qib, keyin uyiga qaytadi." },
      },
      {
        id: "a2-study-read-q5", kind: "fill",
        instr: { en: "Complete with two words.", ru: "Дополните двумя словами.", uz: "Ikki so‘z bilan to‘ldiring." },
        prompt: "Next year Jasur hopes ___ engineering at university.",
        answer: ["to study"],
        hint: { en: "hope + to + verb.", ru: "hope + to + глагол.", uz: "hope + to + fe’l." },
        why: { en: "hope + to + base verb: He hopes to study engineering.", ru: "hope + to + начальная форма: He hopes to study engineering.", uz: "hope + to + asosiy shakl: He hopes to study engineering." },
      },
    ],
  },
];
