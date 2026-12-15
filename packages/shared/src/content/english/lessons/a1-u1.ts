/* English Academy · unit a1-u1 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a1-be", level: "a1", unit: "a1-u1", title: "The verb to be: am, is, are",
    mins: 20, skills: ["grammar", "reading", "writing"],
    goal: {
      en: "You will be able to use am, is and are with every subject, in full and short forms, to say your name, age, job, nationality, feelings and where you are.",
      ru: "Вы сможете уверенно использовать am, is и are с любым подлежащим, в полной и сокращённой форме, чтобы назвать своё имя, возраст, профессию, национальность, сказать, как вы себя чувствуете и где вы находитесь.",
      uz: "Siz am, is va are ni har qanday ega bilan, to‘liq va qisqa shaklda ishlata olasiz: ismingiz, yoshingiz, kasbingiz, millatingiz, kayfiyatingiz va qayerdaligingiz haqida ayta olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "The full table: am, is, are", ru: "Полная таблица: am, is, are", uz: "To‘liq jadval: am, is, are" },
        body: {
          en: "The verb “to be” has three present forms. Choose the form by the subject. A name or a noun is also a subject: my mother = she, the book = it, Aziz and Timur = they. In speaking and in friendly writing we usually use short forms (contractions).",
          ru: "У глагола to be в настоящем времени три формы. Форма зависит от подлежащего (того, кто действует или о ком говорят). Подлежащим может быть и имя, и существительное: my mother = she, the book = it, Aziz and Timur = they. В устной речи и в дружеских сообщениях почти всегда используют сокращённые формы: I'm, she's, they're. В русском языке в настоящем времени глагол «быть» обычно пропускают («Я студент»), а в английском он нужен всегда.",
          uz: "To be fe’li hozirgi zamonda uchta shaklga ega. Qaysi shakl ishlatilishi egaga bog‘liq. Ega faqat olmosh emas, ism yoki ot ham bo‘lishi mumkin: my mother = she, the book = it, Aziz and Timur = they. Og‘zaki nutqda va do‘stona xabarlarda deyarli doim qisqartma shakllar ishlatiladi: I'm, she's, they're. O‘zbek tilida «-man, -san» qo‘shimchalari bor, ingliz tilida esa ularning o‘rnida alohida fe’l keladi: Men talabaman = I am a student.",
        },
        rules: [
          { en: "I am → I'm: I'm Aziz.", ru: "I am → I'm (я): I'm Aziz.", uz: "I am → I'm (men): I'm Aziz." },
          { en: "you are → you're: You're my friend.", ru: "you are → you're (ты / вы): You're my friend.", uz: "you are → you're (sen / siz): You're my friend." },
          { en: "he is → he's · she is → she's · it is → it's: She's a nurse. It's hot.", ru: "he is → he's (он) · she is → she's (она) · it is → it's (оно, это — для предметов, животных, погоды): She's a nurse. It's hot.", uz: "he is → he's · she is → she's · it is → it's (narsa, hayvon, ob-havo uchun): She's a nurse. It's hot. O‘zbek tilidagi «u» inglizchada uch xil: he (erkak), she (ayol), it (narsa)." },
          { en: "we are → we're · they are → they're: We're from Tashkent. They're at home.", ru: "we are → we're (мы) · they are → they're (они): We're from Tashkent. They're at home.", uz: "we are → we're (biz) · they are → they're (ular): We're from Tashkent. They're at home." },
          { en: "Two people = are: Aziz and I are friends (= we). My parents are doctors (= they).", ru: "Два человека и больше = are: Aziz and I are friends (= we). My parents are doctors (= they).", uz: "Ikki va undan ko‘p kishi = are: Aziz and I are friends (= we). My parents are doctors (= they)." },
          { en: "Sounds: they're sounds like “there”; it's (= it is) is not its (= его/uning).", ru: "Произношение: they're звучит как there /ðeə/. Не путайте it's (= it is, «это есть») и its («его» — о предмете или животном).", uz: "Talaffuz: they're xuddi there /ðeə/ kabi eshitiladi. it's (= it is) va its («uning» — narsa yoki hayvon haqida) ni adashtirmang." },
        ],
        pattern: "I'm · you're · he's / she's / it's · we're · they're",
      },
      {
        t: "explain",
        head: { en: "What do we say with to be?", ru: "Что мы говорим с помощью to be?", uz: "To be yordamida nimalarni aytamiz?" },
        body: {
          en: "We use to be to talk about ourselves and other people: name, age, job, nationality and city, feelings and place. Some ideas need a different structure in Russian or Uzbek, but in English they all use be: I'm cold, I'm 16, I'm hungry.",
          ru: "С помощью to be мы рассказываем о себе и о других: имя, возраст, профессия, национальность и город, чувства и место. Многие фразы по-русски строятся иначе («Мне холодно», «Мне 16 лет», «Я хочу есть»), но в английском во всех них нужен to be: I'm cold, I'm 16, I'm hungry.",
          uz: "To be yordamida o‘zimiz va boshqalar haqida gapiramiz: ism, yosh, kasb, millat va shahar, his-tuyg‘u va joy. Ba’zi gaplar o‘zbek tilida boshqacha tuziladi («Men 16 yoshdaman», «Qornim och», «Sovqotyapman»), lekin ingliz tilida hammasida to be ishlatiladi: I'm 16, I'm hungry, I'm cold.",
        },
        rules: [
          { en: "Name: I'm Dilnoza. / My name is Dilnoza.", ru: "Имя: I'm Dilnoza. / My name is Dilnoza.", uz: "Ism: I'm Dilnoza. / My name is Dilnoza." },
          { en: "Age: I'm 16. / I'm 16 years old. (NOT I have 16 years. NOT I'm 16 years.)", ru: "Возраст: I'm 16. / I'm 16 years old. Нельзя: I have 16 years или I'm 16 years (без old).", uz: "Yosh: I'm 16. / I'm 16 years old. Mumkin emas: I have 16 years yoki I'm 16 years (old so‘zisiz)." },
          { en: "Job: She's a doctor. He's an engineer.", ru: "Профессия: She's a doctor. He's an engineer.", uz: "Kasb: She's a doctor. He's an engineer." },
          { en: "Nationality and city: He's Uzbek. He's from Samarkand.", ru: "Национальность и город: He's Uzbek. He's from Samarkand.", uz: "Millat va shahar: He's Uzbek. He's from Samarkand." },
          { en: "Feelings: I'm happy / tired / hungry / cold.", ru: "Чувства и состояние: I'm happy / tired / hungry / cold — «мне весело / я устал / я голоден / мне холодно».", uz: "His-tuyg‘u va holat: I'm happy / tired / hungry / cold — «xursandman / charchadim / qornim och / sovqotyapman»." },
          { en: "Place: We're at school. The keys are on the table.", ru: "Место: We're at school. The keys are on the table. (В русском «Ключи на столе» — без глагола, в английском — are.)", uz: "Joy: We're at school. The keys are on the table. (O‘zbekcha «Kalitlar stol ustida» — fe’lsiz, inglizchada esa are kerak.)" },
        ],
        pattern: "name · age · job · nationality · feeling · place → be",
      },
      {
        t: "explain",
        head: { en: "be + adjective or be + a/an + noun", ru: "be + прилагательное или be + a/an + существительное", uz: "be + sifat yoki be + a/an + ot" },
        body: {
          en: "After be we put an adjective (kind, tired, Uzbek) or a noun (a student, an engineer). An adjective alone has no a/an. One person or thing + noun needs a or an. Use an before a vowel sound: an engineer, an English teacher. Plural nouns have no a/an. Be careful: do not put am/is/are before another verb.",
          ru: "После be ставим либо прилагательное (kind, tired, Uzbek), либо существительное (a student, an engineer). Перед одним прилагательным артикль не нужен: She is kind. Перед существительным в единственном числе нужен артикль a или an — даже если перед ним есть прилагательное: She is a kind teacher. an ставим перед гласным звуком: an engineer, an English teacher. Во множественном числе артикля нет: They are students. Важно: не ставьте am/is/are перед другим глаголом — «I am live» неверно, правильно I live.",
          uz: "be dan keyin yo sifat (kind, tired, Uzbek), yo ot (a student, an engineer) keladi. Yolg‘iz sifatdan oldin artikl qo‘yilmaydi: She is kind. Birlikdagi otdan oldin a yoki an artikli kerak — oldida sifat bo‘lsa ham: She is a kind teacher. Unli tovushdan oldin an ishlatiladi: an engineer, an English teacher. Ko‘plikda artikl yo‘q: They are students. Muhim: am/is/are ni boshqa fe’ldan oldin qo‘ymang — «I am live» xato, to‘g‘risi I live.",
        },
        rules: [
          { en: "be + adjective: She is kind. (NOT She is a kind.)", ru: "be + прилагательное, без артикля: She is kind. (НЕ She is a kind.)", uz: "be + sifat, artiklsiz: She is kind. (She is a kind — XATO.)" },
          { en: "be + a/an + noun: He is a student. She is an engineer.", ru: "be + a/an + существительное: He is a student. She is an engineer.", uz: "be + a/an + ot: He is a student. She is an engineer." },
          { en: "be + a/an + adjective + noun: He is a good doctor. It's an old car.", ru: "be + a/an + прилагательное + существительное: He is a good doctor. It's an old car. Артикль выбираем по первому звуку: an old car, a big car.", uz: "be + a/an + sifat + ot: He is a good doctor. It's an old car. Artikl birinchi tovushga qarab tanlanadi: an old car, a big car." },
          { en: "Plural: no a/an: They are teachers. We are good friends.", ru: "Множественное число — без артикля: They are teachers. We are good friends.", uz: "Ko‘plik — artiklsiz: They are teachers. We are good friends." },
          { en: "Not with another verb: I live in Tashkent. (NOT I am live.) I agree. (NOT I am agree.)", ru: "Не с другим глаголом: I live in Tashkent (НЕ I am live). I agree (НЕ I am agree).", uz: "Boshqa fe’l bilan emas: I live in Tashkent (I am live — XATO). I agree (I am agree — XATO)." },
        ],
        pattern: "be + adjective · be + a/an + noun · be + a/an + adjective + noun",
      },
      {
        t: "examples",
        items: [
          {
            en: "I'm Aziz, and I'm sixteen.", hl: "I'm",
            tr: { ru: "Я Азиз, мне шестнадцать.", uz: "Men Azizman, o‘n olti yoshdaman." },
            note: { en: "For age, the number alone is fine: I'm sixteen.", ru: "Для возраста достаточно числа: I'm sixteen. Можно и полностью: I'm sixteen years old.", uz: "Yosh uchun sonning o‘zi yetarli: I'm sixteen. To‘liq ham aytish mumkin: I'm sixteen years old." },
          },
          { en: "You're a good student.", hl: "You're", tr: { ru: "Ты хороший ученик.", uz: "Sen yaxshi o‘quvchisan." } },
          { en: "My sister is a nurse.", hl: "is a nurse", tr: { ru: "Моя сестра — медсестра.", uz: "Opam hamshira." } },
          {
            en: "He's an engineer from Samarkand.", hl: "an engineer",
            tr: { ru: "Он инженер из Самарканда.", uz: "U Samarqandlik muhandis." },
            note: { en: "engineer starts with a vowel sound, so we say an.", ru: "engineer начинается с гласного звука, поэтому an.", uz: "engineer unli tovush bilan boshlanadi, shuning uchun an." },
          },
          { en: "It's very cold today.", hl: "It's", tr: { ru: "Сегодня очень холодно.", uz: "Bugun juda sovuq." } },
          {
            en: "We're hungry. Let's eat!", hl: "We're hungry",
            tr: { ru: "Мы голодные. Давай поедим!", uz: "Qornimiz och. Keling, ovqatlanamiz!" },
            note: { en: "Feelings use be + adjective.", ru: "Чувства и состояния выражаются через be + прилагательное: «Я хочу есть» = I'm hungry.", uz: "His-tuyg‘u va holat be + sifat bilan aytiladi: «Qornim och» = I'm hungry." },
          },
          { en: "Madina and Olga are at school.", hl: "are", tr: { ru: "Мадина и Ольга в школе.", uz: "Madina va Olga maktabda." } },
          {
            en: "Our teacher is very kind.", hl: "is very kind",
            tr: { ru: "Наш учитель очень добрый.", uz: "Ustozimiz juda mehribon." },
            note: { en: "Only an adjective after is, so no a/an.", ru: "После is только прилагательное, поэтому артикля нет.", uz: "is dan keyin faqat sifat, shuning uchun artikl yo‘q." },
          },
          { en: "They're doctors.", hl: "doctors", tr: { ru: "Они врачи.", uz: "Ular shifokorlar." } },
          { en: "Tom is British. He's from London.", hl: "is British", tr: { ru: "Том британец. Он из Лондона.", uz: "Tom britaniyalik. U Londondan." } },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "name", ipa: "/neɪm/", pos: "noun",
            def: { en: "the word people call you: Aziz, Anna, Tom", ru: "Слово, которым вас называют: Aziz, Anna, Tom. My name is… = Меня зовут…", uz: "Sizni chaqiradigan so‘z: Aziz, Anna, Tom. My name is… = Mening ismim…" },
            tr: { ru: "имя", uz: "ism" },
            ex: "My name is Timur.", exTr: { ru: "Меня зовут Тимур.", uz: "Mening ismim Timur." },
          },
          {
            w: "years old", ipa: "/jɪəz əʊld/", pos: "phrase",
            def: { en: "we use it after a number to say age", ru: "Ставится после числа, чтобы сказать возраст: I'm 15 years old. Можно и без него: I'm 15.", uz: "Yoshni aytish uchun sondan keyin qo‘yiladi: I'm 15 years old. Usiz ham bo‘ladi: I'm 15." },
            tr: { ru: "… лет", uz: "… yosh" },
            ex: "My brother is ten years old.", exTr: { ru: "Моему брату десять лет.", uz: "Ukam o‘n yoshda." },
          },
          {
            w: "job", ipa: "/dʒɒb/", pos: "noun",
            def: { en: "the work you do for money", ru: "Работа, профессия, за которую платят деньги.", uz: "Pul uchun qilinadigan ish, kasb." },
            tr: { ru: "работа, профессия", uz: "ish, kasb" },
            ex: "Her job is very interesting.", exTr: { ru: "У неё очень интересная работа.", uz: "Uning ishi juda qiziq." },
          },
          {
            w: "engineer", ipa: "/ˌen.dʒɪˈnɪə/", pos: "noun",
            def: { en: "a person who plans and builds machines, roads or buildings", ru: "Человек, который проектирует и строит машины, дороги или здания. Помните: an engineer.", uz: "Mashina, yo‘l yoki binolarni loyihalab quradigan odam. Yodda tuting: an engineer." },
            tr: { ru: "инженер", uz: "muhandis" },
            ex: "My father is an engineer.", exTr: { ru: "Мой папа инженер.", uz: "Dadam muhandis." },
          },
          {
            w: "nurse", ipa: "/nɜːs/", pos: "noun",
            def: { en: "a person who looks after ill people in a hospital", ru: "Человек, который ухаживает за больными в больнице. Слово подходит и для мужчин, и для женщин.", uz: "Kasalxonada bemorlarga qaraydigan odam. Bu so‘z erkak va ayol uchun bir xil." },
            tr: { ru: "медсестра, медбрат", uz: "hamshira" },
            ex: "She's a nurse at City Hospital.", exTr: { ru: "Она медсестра в городской больнице.", uz: "U shahar kasalxonasida hamshira." },
          },
          {
            w: "hungry", ipa: "/ˈhʌŋ.ɡri/", pos: "adjective",
            def: { en: "wanting to eat", ru: "Голодный, когда хочется есть. Говорим с be: I'm hungry = Я хочу есть.", uz: "Ovqat yegisi kelgan. be bilan aytiladi: I'm hungry = Qornim och." },
            tr: { ru: "голодный", uz: "och, qorni och" },
            ex: "Are you hungry? Here's some bread.", exTr: { ru: "Ты голоден? Вот хлеб.", uz: "Qorning ochmi? Mana non." },
          },
          {
            w: "tired", ipa: "/ˈtaɪəd/", pos: "adjective",
            def: { en: "needing rest or sleep", ru: "Уставший, когда нужен отдых или сон. Говорим с be: I'm tired.", uz: "Dam olish yoki uxlash kerak bo‘lgan holat. be bilan aytiladi: I'm tired." },
            tr: { ru: "уставший", uz: "charchagan" },
            ex: "We're tired after school.", exTr: { ru: "Мы устаём после школы.", uz: "Maktabdan keyin charchagan bo‘lamiz." },
          },
          {
            w: "kind", ipa: "/kaɪnd/", pos: "adjective",
            def: { en: "nice and helpful to other people", ru: "Добрый, готовый помочь другим.", uz: "Boshqalarga yaxshi munosabatda bo‘ladigan, yordam beradigan; mehribon." },
            tr: { ru: "добрый", uz: "mehribon" },
            ex: "Your grandmother is very kind.", exTr: { ru: "Твоя бабушка очень добрая.", uz: "Buving juda mehribon." },
          },
          {
            w: "busy", ipa: "/ˈbɪz.i/", pos: "adjective",
            def: { en: "with a lot of things to do; no free time", ru: "Занятой: у вас много дел и нет свободного времени. Читается /ˈbɪzi/, а не «бузи».", uz: "Band: ishingiz ko‘p, bo‘sh vaqtingiz yo‘q. /ˈbɪzi/ deb o‘qiladi, «buzi» emas." },
            tr: { ru: "занятой", uz: "band" },
            ex: "Mum is busy today.", exTr: { ru: "Мама сегодня занята.", uz: "Oyim bugun band." },
          },
          {
            w: "at home", ipa: "/ət ˈhəʊm/", pos: "phrase",
            def: { en: "in your house or flat", ru: "Дома, в своём доме или квартире. Без артикля: at home, не at the home.", uz: "Uyda, o‘z uyingiz yoki xonadoningizda. Artiklsiz: at home, at the home emas." },
            tr: { ru: "дома", uz: "uyda" },
            ex: "My grandparents are at home.", exTr: { ru: "Бабушка и дедушка дома.", uz: "Buvim va buvam uyda." },
          },
        ],
      },
      {
        t: "reading", title: "Meet Dilnoza",
        text: "Hi! My name is Dilnoza and I'm seventeen years old. I'm Uzbek. I'm from Bukhara, but now I'm a student in Tashkent. My university is big and my teachers are very kind. My parents are in Bukhara. My father is a doctor and my mother is an English teacher. My brother Timur is twelve. He's a pupil at School 5. We're a happy family. Today is Saturday and it's very hot. I'm at home with my friend Olga. She's from Moscow. She's a student, too, and she's very funny.",
        tr: {
          ru: "Привет! Меня зовут Дилноза, мне семнадцать лет. Я узбечка. Я из Бухары, но сейчас я студентка в Ташкенте. Мой университет большой, а мои преподаватели очень добрые. Мои родители в Бухаре. Мой папа врач, а мама учитель английского. Моему брату Тимуру двенадцать. Он ученик школы № 5. Мы счастливая семья. Сегодня суббота, и очень жарко. Я дома со своей подругой Ольгой. Она из Москвы. Она тоже студентка, и она очень весёлая.",
          uz: "Salom! Mening ismim Dilnoza, o‘n yetti yoshdaman. Men o‘zbekman. Buxorodanman, lekin hozir Toshkentda talabaman. Universitetim katta, ustozlarim esa juda mehribon. Ota-onam Buxoroda. Dadam shifokor, oyim esa ingliz tili o‘qituvchisi. Ukam Timur o‘n ikki yoshda. U 5-maktab o‘quvchisi. Biz baxtli oilamiz. Bugun shanba va havo juda issiq. Men dugonam Olga bilan uydaman. U Moskvadan. U ham talaba va juda quvnoq.",
        },
        note: {
          en: "Find every am, is and are (and 'm, 's, 're) in the text. Who or what is the subject each time?",
          ru: "Найдите в тексте все am, is и are (и сокращения 'm, 's, 're). Какое подлежащее стоит перед каждым?",
          uz: "Matndagi barcha am, is va are (hamda 'm, 's, 're qisqartmalari) ni toping. Har biridan oldin qaysi ega turibdi?",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "He student.", right: "He is a student.",
            why: {
              en: "Every English sentence needs a verb. After he, she or it, use is: He is a student (or He's a student).",
              ru: "По-русски говорят «Он студент» без глагола, но в английском глагол обязателен: He is a student (или He's a student). Не забывайте и артикль a.",
              uz: "O‘zbek tilida «U talaba» deymiz, ingliz tilida esa fe’l shart: He is a student (yoki He's a student). a artiklini ham unutmang.",
            },
          },
          {
            wrong: "I is happy.", right: "I am happy.",
            why: {
              en: "After I, always use am: I am happy / I'm happy.",
              ru: "После I всегда используется am: I am happy / I'm happy. Форма is — только для he, she, it.",
              uz: "I dan keyin doim am ishlatiladi: I am happy / I'm happy. is shakli faqat he, she, it uchun.",
            },
          },
          {
            wrong: "I'm 15 years.", right: "I'm 15. / I'm 15 years old.",
            why: {
              en: "Say only the number, or the number + years old. “15 years” alone is not correct for age, and “I have 15 years” is wrong too.",
              ru: "Скажите только число или число + years old. Просто «15 years» о возрасте не говорят, и «I have 15 years» тоже ошибка.",
              uz: "Faqat sonni yoki son + years old ni ayting. Yosh haqida faqat «15 years» deyilmaydi, «I have 15 years» ham xato.",
            },
          },
          {
            wrong: "She is a kind.", right: "She is kind. / She is a kind woman.",
            why: {
              en: "A or an goes before a noun, not before an adjective alone. kind is an adjective: She is kind.",
              ru: "Артикль a/an ставится перед существительным, а не перед одним прилагательным. kind — прилагательное: She is kind. С существительным — She is a kind woman.",
              uz: "a/an artikli otdan oldin keladi, yolg‘iz sifatdan oldin emas. kind — sifat: She is kind. Ot bilan esa — She is a kind woman.",
            },
          },
          {
            wrong: "My brother is engineer.", right: "My brother is an engineer.",
            why: {
              en: "A job after be needs a or an. engineer starts with a vowel sound, so an engineer.",
              ru: "Перед профессией после be нужен артикль. В русском и узбекском артиклей нет, поэтому их часто забывают. engineer начинается с гласного звука — значит, an engineer.",
              uz: "be dan keyin kasb nomi oldidan artikl kerak. O‘zbek tilida artikl yo‘q, shuning uchun uni ko‘pincha unutishadi. engineer unli tovush bilan boshlanadi — demak, an engineer.",
            },
          },
          {
            wrong: "I am live in Tashkent.", right: "I live in Tashkent.",
            why: {
              en: "Do not put am/is/are before another verb. live is a verb, so we don't need am.",
              ru: "Не ставьте am/is/are перед другим глаголом. live — уже глагол, am здесь лишний. Так же: I agree, а не I am agree.",
              uz: "am/is/are ni boshqa fe’l oldidan qo‘ymang. live — fe’l, shuning uchun am ortiqcha. Xuddi shunday: I agree, I am agree emas.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-be-e9", kind: "match",
          instr: { en: "Match the full form with the short form.", ru: "Соедините полную форму с сокращённой.", uz: "To‘liq shaklni qisqartma shakl bilan moslang." },
          pairs: [
            { en: "I am", m: { en: "I'm", ru: "I'm", uz: "I'm" } },
            { en: "you are", m: { en: "you're", ru: "you're", uz: "you're" } },
            { en: "she is", m: { en: "she's", ru: "she's", uz: "she's" } },
            { en: "it is", m: { en: "it's", ru: "it's", uz: "it's" } },
            { en: "they are", m: { en: "they're", ru: "they're", uz: "they're" } },
          ],
          hint: { en: "The apostrophe (') takes the place of the first letter of am / is / are.", ru: "Апостроф (') заменяет первую букву am / is / are.", uz: "Apostrof (') am / is / are ning birinchi harfi o‘rnida turadi." },
          why: { en: "I am → I'm, you are → you're, she is → she's, it is → it's, they are → they're.", ru: "Полная форма → сокращённая: I am → I'm, you are → you're, she is → she's, it is → it's, they are → they're.", uz: "To‘liq shakl → qisqartma: I am → I'm, you are → you're, she is → she's, it is → it's, they are → they're." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-e1", kind: "fill",
          instr: { en: "Write am, is or are.", ru: "Впишите am, is или are.", uz: "am, is yoki are ni yozing." },
          prompt: "I ___ from Bukhara.", answer: ["am", "'m"],
          tr: { ru: "Я из Бухары.", uz: "Men Buxorodanman." },
          hint: { en: "Look at the first word of the sentence.", ru: "Посмотрите на первое слово в предложении.", uz: "Gapdagi birinchi so‘zga qarang." },
          why: { en: "After I we use am: I am from Bukhara (I'm from Bukhara).", ru: "После I используется am: I am from Bukhara (сокращённо I'm from Bukhara).", uz: "I dan keyin am ishlatiladi: I am from Bukhara (qisqacha I'm from Bukhara)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-e2", kind: "mc",
          instr: { en: "Choose the correct word.", ru: "Выберите правильное слово.", uz: "To‘g‘ri so‘zni tanlang." },
          prompt: "My parents ___ teachers.",
          options: ["is", "are", "am", "be"], answer: 1,
          wrong: {
            0: { en: "“Is” is for one person (he, she, it). Parents are two people.", ru: "is — для одного лица (he, she, it), а родителей двое.", uz: "is — bitta shaxs uchun (he, she, it), ota-ona esa ikki kishi." },
          },
          hint: { en: "“My parents” = they.", ru: "My parents («мои родители») = they.", uz: "My parents («ota-onam») = they." },
          why: { en: "My parents = they, and with they we use are: My parents are teachers.", ru: "My parents можно заменить на they, а с they используется are: My parents are teachers.", uz: "My parents o‘rniga they qo‘yish mumkin, they bilan esa are ishlatiladi: My parents are teachers." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-e10", kind: "mc", instr: CHOOSE,
          prompt: "Aziz and I ___ good friends.",
          options: ["am", "is", "are"], answer: 2,
          wrong: {
            0: { en: "The subject is not only I. It is Aziz and I = we.", ru: "Подлежащее — не только I, а Aziz and I = we.", uz: "Ega faqat I emas, balki Aziz and I = we." },
            1: { en: "is is for one person. Here there are two people.", ru: "is — для одного человека, а здесь их двое.", uz: "is — bitta kishi uchun, bu yerda esa ikki kishi." },
          },
          hint: { en: "Aziz and I = we.", ru: "Aziz and I («мы с Азизом») = we.", uz: "Aziz and I («Aziz va men») = we." },
          why: { en: "Aziz and I = we, and we takes are: Aziz and I are good friends.", ru: "Aziz and I = we, а с we нужно are: Aziz and I are good friends.", uz: "Aziz and I = we, we bilan esa are keladi: Aziz and I are good friends." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-e11", kind: "fill",
          instr: { en: "Write is, am or are (full or short form).", ru: "Впишите is, am или are (полную или сокращённую форму).", uz: "is, am yoki are ni yozing (to‘liq yoki qisqa shaklda)." },
          prompt: "Put on your coat. It ___ very cold today.", answer: ["is", "'s"],
          tr: { ru: "Надень пальто. Сегодня очень холодно.", uz: "Paltoingni kiy. Bugun juda sovuq." },
          hint: { en: "For the weather we use it + ?", ru: "О погоде говорим it + ?", uz: "Ob-havo haqida it + ? deymiz." },
          why: { en: "it takes is: It is (It's) very cold today. In English the weather sentence needs it + is.", ru: "С it используется is: It is (It's) very cold today. «Холодно» по-английски — It's cold: нужны и it, и is.", uz: "it bilan is ishlatiladi: It is (It's) very cold today. «Sovuq» inglizcha It's cold: it ham, is ham kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-e12", kind: "mc", instr: CHOOSE,
          prompt: "My uncle is ___ engineer.",
          options: ["a", "an", "— (no word)"], answer: 1,
          wrong: {
            0: { en: "engineer starts with a vowel sound /e/, so not a.", ru: "engineer начинается с гласного звука /e/, поэтому не a.", uz: "engineer unli /e/ tovushi bilan boshlanadi, shuning uchun a emas." },
            2: { en: "A job after be needs an article: a or an.", ru: "Перед профессией после be нужен артикль a или an.", uz: "be dan keyin kasb oldidan a yoki an artikli kerak." },
          },
          hint: { en: "Listen to the first sound of engineer.", ru: "Послушайте первый звук в слове engineer.", uz: "engineer so‘zining birinchi tovushiga e’tibor bering." },
          why: { en: "One person + job = a/an. engineer starts with a vowel sound: an engineer.", ru: "Один человек + профессия = a/an. engineer начинается с гласного звука: an engineer.", uz: "Bitta odam + kasb = a/an. engineer unli tovush bilan boshlanadi: an engineer." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-e13", kind: "fill",
          instr: { en: "Write one word from the lesson.", ru: "Впишите одно слово из урока.", uz: "Darsdan bitta so‘z yozing." },
          prompt: "It's two o'clock and I want lunch. I'm ___.", answer: ["hungry"],
          tr: { ru: "Уже два часа, и я хочу обедать. Я голоден.", uz: "Soat ikki bo‘ldi, tushlik qilgim keldi. Qornim och." },
          hint: { en: "How do you feel when you want to eat?", ru: "Как вы себя чувствуете, когда хотите есть?", uz: "Ovqat yegingiz kelsa, o‘zingizni qanday his qilasiz?" },
          why: { en: "When you want to eat, you are hungry: I'm hungry.", ru: "Когда хочется есть, говорят I'm hungry — «я голоден, хочу есть».", uz: "Ovqat yegingiz kelsa, I'm hungry deysiz — «qornim och»." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-e14", kind: "mc",
          instr: { en: "Choose the correct sentence.", ru: "Выберите правильное предложение.", uz: "To‘g‘ri gapni tanlang." },
          prompt: "How do you say your age?",
          options: ["I have sixteen years.", "I am sixteen years old.", "I am sixteen years."], answer: 1,
          wrong: {
            0: { en: "In English, age uses be, not have.", ru: "В английском возраст выражается через be, а не через have.", uz: "Ingliz tilida yosh have bilan emas, be bilan aytiladi." },
            2: { en: "Say I am sixteen or I am sixteen years old — not “sixteen years” alone.", ru: "Скажите I am sixteen или I am sixteen years old — не просто «sixteen years».", uz: "I am sixteen yoki I am sixteen years old deng — faqat «sixteen years» emas." },
          },
          hint: { en: "be + number + years old.", ru: "be + число + years old.", uz: "be + son + years old." },
          why: { en: "Age: I am sixteen. / I am sixteen years old.", ru: "Возраст: I am sixteen. / I am sixteen years old.", uz: "Yosh: I am sixteen. / I am sixteen years old." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-e3", kind: "fix",
          instr: { en: "Find the wrong word and correct it.", ru: "Найдите неправильное слово и исправьте его.", uz: "Noto‘g‘ri so‘zni toping va uni to‘g‘rilang." },
          sentence: "My sister are a doctor.", at: 2, answer: ["is"],
          hint: { en: "My sister = she.", ru: "My sister («моя сестра») = she.", uz: "My sister («opam / singlim») = she." },
          why: { en: "My sister = she, and with she we use is: My sister is a doctor.", ru: "My sister — это she (третье лицо единственного числа), поэтому нужно is: My sister is a doctor.", uz: "My sister — bu she (uchinchi shaxs birlik), shuning uchun is kerak: My sister is a doctor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-e15", kind: "fix", instr: FIX,
          sentence: "Timur is a engineer.", at: 2, answer: ["an"],
          hint: { en: "Look at the article before engineer.", ru: "Посмотрите на артикль перед engineer.", uz: "engineer oldidagi artiklga qarang." },
          why: { en: "engineer starts with a vowel sound, so we need an: Timur is an engineer.", ru: "engineer начинается с гласного звука, поэтому нужен an: Timur is an engineer.", uz: "engineer unli tovush bilan boshlanadi, shuning uchun an kerak: Timur is an engineer." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-e16", kind: "order", instr: ORDER,
          words: ["I", "am", "sixteen", "years", "old"], extra: ["have"],
          tr: { ru: "Мне шестнадцать лет.", uz: "Men o‘n olti yoshdaman." },
          hint: { en: "Make a positive sentence (it ends with a full stop). One word is extra.", ru: "Составьте утвердительное предложение (в конце точка). Одно слово лишнее.", uz: "Darak gap tuzing (oxirida nuqta). Bitta so‘z ortiqcha." },
          why: { en: "Age: I am sixteen years old. “have” is extra — we don't use have for age.", ru: "Возраст: I am sixteen years old. have лишнее — с возрастом have не используют.", uz: "Yosh: I am sixteen years old. have ortiqcha — yosh haqida have ishlatilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-e17", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["She is kind.", "She is a kind.", "She is a kind teacher.", "They are a doctors.", "They are doctors."], answer: [0, 2, 4],
          hint: { en: "a/an goes before a singular noun, not before an adjective alone and not before plural nouns.", ru: "a/an ставится перед существительным в единственном числе — не перед одним прилагательным и не перед множественным числом.", uz: "a/an birlikdagi otdan oldin keladi — yolg‘iz sifatdan oldin ham, ko‘plikdan oldin ham emas." },
          why: {
            en: "She is kind (adjective, no a). She is a kind teacher (a + adjective + noun). They are doctors (plural, no a). “She is a kind” and “They are a doctors” are wrong.",
            ru: "She is kind — прилагательное, без a. She is a kind teacher — a + прилагательное + существительное. They are doctors — множественное число, без a. «She is a kind» и «They are a doctors» — ошибки.",
            uz: "She is kind — sifat, a siz. She is a kind teacher — a + sifat + ot. They are doctors — ko‘plik, a siz. «She is a kind» va «They are a doctors» — xato.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-e7", kind: "listen",
          instr: { en: "Listen and choose the right answer.", ru: "Послушайте и выберите правильный ответ.", uz: "Tinglang va to‘g‘ri javobni tanlang." },
          say: "Kamola isn't a student. She's a teacher.",
          prompt: "Kamola is …",
          options: ["a teacher", "a student", "a doctor"], answer: 0,
          hint: { en: "Listen for “isn't”: it means “is not”.", ru: "Обратите внимание на isn't — это отрицание (is not).", uz: "isn't so‘ziga quloq soling — bu inkor (is not)." },
          why: { en: "Kamola isn't a student. She's (= She is) a teacher.", ru: "Kamola isn't a student — она не студентка. She's a teacher — она учитель.", uz: "Kamola isn't a student — u talaba emas. She's a teacher — u o‘qituvchi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-e18", kind: "dict", instr: DICT,
          say: "We're from Tashkent.", answer: ["We're from Tashkent.", "We are from Tashkent."],
          hint: { en: "Three words. The first one is a short form of we are.", ru: "Три слова. Первое — сокращение от we are.", uz: "Uchta so‘z. Birinchisi — we are ning qisqartmasi." },
          why: { en: "We're from Tashkent. We're = We are.", ru: "We're from Tashkent — «Мы из Ташкента». We're = We are.", uz: "We're from Tashkent — «Biz Toshkentdanmiz». We're = We are." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-e19", kind: "mc",
          instr: { en: "Read “Meet Dilnoza” again and choose the correct answer.", ru: "Перечитайте текст «Meet Dilnoza» и выберите правильный ответ.", uz: "«Meet Dilnoza» matnini qayta o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Dilnoza's mother is …",
          options: ["a doctor", "an English teacher", "a student", "a nurse"], answer: 1,
          wrong: {
            0: { en: "Her father is a doctor, not her mother.", ru: "Врач — её папа, а не мама.", uz: "Shifokor — uning dadasi, oyisi emas." },
            2: { en: "Dilnoza and Olga are students.", ru: "Студентки — Дилноза и Ольга.", uz: "Talabalar — Dilnoza va Olga." },
          },
          hint: { en: "Find the sentence with “my mother”.", ru: "Найдите предложение со словами my mother.", uz: "my mother so‘zlari bor gapni toping." },
          why: { en: "The text says: my mother is an English teacher.", ru: "В тексте: my mother is an English teacher — «мама — учитель английского».", uz: "Matnda: my mother is an English teacher — «oyim ingliz tili o‘qituvchisi»." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat each sentence. Use the short forms (I'm, he's, she's). Then say the sentences again with your own information.",
          ru: "Послушайте и повторите каждое предложение. Используйте сокращения (I'm, he's, she's). Затем скажите предложения ещё раз, но уже о себе.",
          uz: "Har bir gapni tinglang va takrorlang. Qisqartmalarni ishlating (I'm, he's, she's). Keyin gaplarni o‘zingiz haqingizdagi ma’lumot bilan qayta ayting.",
        },
        lines: [
          { voice: "m", text: "Hello! I'm Aziz.", tr: { ru: "Привет! Я Азиз.", uz: "Salom! Men Azizman." } },
          { voice: "m", text: "I'm sixteen years old.", tr: { ru: "Мне шестнадцать лет.", uz: "Men o‘n olti yoshdaman." } },
          { voice: "m", text: "I'm Uzbek. I'm from Samarkand.", tr: { ru: "Я узбек. Я из Самарканда.", uz: "Men o‘zbekman. Samarqanddanman." } },
          { voice: "m", text: "My mother is a nurse, and my father is an engineer.", tr: { ru: "Моя мама — медсестра, а папа — инженер.", uz: "Oyim hamshira, dadam esa muhandis." } },
          { voice: "m", text: "Today I'm at home. I'm tired, but I'm happy.", tr: { ru: "Сегодня я дома. Я устал, но я счастлив.", uz: "Bugun uydaman. Charchadim, lekin xursandman." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about yourself like Dilnoza: your name, age, nationality and city, student or job, two people in your family (their jobs), and how you feel today.",
          ru: "Напишите о себе, как Дилноза: имя, возраст, национальность и город, учитесь вы или работаете, два члена семьи (кем они работают) и как вы себя чувствуете сегодня.",
          uz: "Dilnoza kabi o‘zingiz haqingizda yozing: ismingiz, yoshingiz, millatingiz va shahringiz, o‘qiysizmi yoki ishlaysizmi, oilangizdagi ikki kishi (kasblari) va bugun o‘zingizni qanday his qilyapsiz.",
        },
        tips: [
          { en: "Use a/an before jobs: a doctor, an engineer.", ru: "Перед профессиями ставьте a/an: a doctor, an engineer.", uz: "Kasblardan oldin a/an qo‘ying: a doctor, an engineer." },
          { en: "Age: I'm 15 (years old) — not “I have 15 years”.", ru: "Возраст: I'm 15 (years old) — не «I have 15 years».", uz: "Yosh: I'm 15 (years old) — «I have 15 years» emas." },
          { en: "Feelings with be + adjective: I'm happy, I'm tired.", ru: "Чувства: be + прилагательное: I'm happy, I'm tired.", uz: "His-tuyg‘ular: be + sifat: I'm happy, I'm tired." },
        ],
        model: "Hello! My name is Timur and I'm fifteen years old. I'm Uzbek and I'm from Namangan. I'm a pupil at School 12. My father is a driver and my mother is a nurse. My sister Lola is an English teacher. She's very kind. Today is Sunday. I'm at home and I'm happy.",
        modelTr: {
          ru: "Привет! Меня зовут Тимур, мне пятнадцать лет. Я узбек, я из Намангана. Я ученик школы № 12. Мой папа водитель, а мама медсестра. Моя сестра Лола — учитель английского. Она очень добрая. Сегодня воскресенье. Я дома, и я счастлив.",
          uz: "Salom! Mening ismim Timur, o‘n besh yoshdaman. Men o‘zbekman, Namangandanman. 12-maktab o‘quvchisiman. Dadam haydovchi, oyim esa hamshira. Opam Lola ingliz tili o‘qituvchisi. U juda mehribon. Bugun yakshanba. Men uydaman va xursandman.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-be-q1", kind: "mc", instr: CHOOSE,
        prompt: "Olga ___ from Moscow.",
        options: ["am", "is", "are"], answer: 1,
        hint: { en: "Olga = she.", ru: "Olga = she.", uz: "Olga = she." },
        why: { en: "Olga = she, so is: Olga is from Moscow.", ru: "Olga = she, поэтому is: Olga is from Moscow.", uz: "Olga = she, shuning uchun is: Olga is from Moscow." },
      },
      {
        id: "a1-be-q2", kind: "fill",
        instr: { en: "Write am, is or are (full or short form).", ru: "Впишите am, is или are (полную или сокращённую форму).", uz: "am, is yoki are ni yozing (to‘liq yoki qisqa shaklda)." },
        prompt: "You ___ my best friend.", answer: ["are", "'re"],
        tr: { ru: "Ты мой лучший друг.", uz: "Sen mening eng yaqin do‘stimsan." },
        hint: { en: "you + ?", ru: "you + ?", uz: "you + ?" },
        why: { en: "you always takes are: You are (You're) my best friend.", ru: "С you всегда are: You are (You're) my best friend.", uz: "you bilan doim are: You are (You're) my best friend." },
      },
      {
        id: "a1-be-q3", kind: "mc", instr: CHOOSE,
        prompt: "My father is ___ doctor.",
        options: ["a", "an", "— (no word)"], answer: 0,
        hint: { en: "One person + job. What is the first sound of doctor?", ru: "Один человек + профессия. Какой первый звук в doctor?", uz: "Bitta odam + kasb. doctor ning birinchi tovushi qanday?" },
        why: { en: "doctor starts with a consonant sound, so a: My father is a doctor.", ru: "doctor начинается с согласного звука, поэтому a: My father is a doctor.", uz: "doctor undosh tovush bilan boshlanadi, shuning uchun a: My father is a doctor." },
      },
      {
        id: "a1-be-q4", kind: "fix", instr: FIX,
        sentence: "They is very happy.", at: 1, answer: ["are"],
        hint: { en: "they + ?", ru: "they + ?", uz: "they + ?" },
        why: { en: "they takes are: They are very happy.", ru: "С they нужно are: They are very happy.", uz: "they bilan are keladi: They are very happy." },
      },
      {
        id: "a1-be-q5", kind: "order", instr: ORDER,
        words: ["She", "is", "a", "good", "teacher"], extra: ["an"],
        tr: { ru: "Она хорошая учительница.", uz: "U yaxshi o‘qituvchi." },
        hint: { en: "A positive sentence: be + a + adjective + noun. One word is extra.", ru: "Утвердительное предложение: be + a + прилагательное + существительное. Одно слово лишнее.", uz: "Darak gap: be + a + sifat + ot. Bitta so‘z ortiqcha." },
        why: { en: "She is a good teacher. good starts with a consonant, so a, not an.", ru: "She is a good teacher. good начинается с согласного, поэтому a, а не an.", uz: "She is a good teacher. good undosh bilan boshlanadi, shuning uchun an emas, a." },
      },
    ],
  },
  {
    id: "a1-be-neg", level: "a1", unit: "a1-u1", title: "to be: negatives and questions",
    mins: 20, skills: ["grammar", "speaking", "listening"],
    goal: {
      en: "You will be able to make negative sentences with to be, ask Yes/No questions like Are you…? and Is she…?, give short answers, and ask Where / What / Who + be questions.",
      ru: "Вы научитесь строить отрицания с to be, задавать общие вопросы (Are you…? Is she…?), давать краткие ответы и задавать вопросы с Where / What / Who + be.",
      uz: "Siz to be bilan inkor gap tuzishni, Are you…? va Is she…? kabi umumiy savollar berishni, qisqa javob berishni hamda Where / What / Who + be savollarini berishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Negatives: not after am, is, are", ru: "Отрицание: not после am, is, are", uz: "Inkor gap: am, is, are dan keyin not" },
        body: {
          en: "To make a negative, put not after am, is or are. In speaking we use short forms. There are two short forms for is not and are not: he isn't = he's not, they aren't = they're not. Both are correct. But there is only ONE short form for am not: I'm not. The word “amn't” does not exist. We never use don't or doesn't with be.",
          ru: "Чтобы построить отрицание, ставим not после am, is или are. В речи используем сокращения. Для is not и are not есть два варианта: he isn't = he's not, they aren't = they're not — оба правильные. А для am not только ОДИН вариант: I'm not. Слова «amn't» не существует. С глаголом be никогда не используем don't или doesn't: не «I don't tired», а I'm not tired.",
          uz: "Inkor gap tuzish uchun am, is yoki are dan keyin not qo‘yiladi. Og‘zaki nutqda qisqartmalar ishlatiladi. is not va are not uchun ikki xil qisqartma bor: he isn't = he's not, they aren't = they're not — ikkalasi ham to‘g‘ri. am not uchun esa faqat BITTA shakl bor: I'm not. «amn't» degan so‘z yo‘q. be fe’li bilan hech qachon don't yoki doesn't ishlatilmaydi: «I don't tired» emas, I'm not tired.",
        },
        rules: [
          { en: "I am not → I'm not: I'm not hungry.", ru: "I am not → I'm not: I'm not hungry. (Никогда не «I amn't».)", uz: "I am not → I'm not: I'm not hungry. («I amn't» hech qachon emas.)" },
          { en: "he / she / it is not → isn't (or he's not): She isn't at home.", ru: "he / she / it is not → isn't (или he's not): She isn't at home.", uz: "he / she / it is not → isn't (yoki he's not): She isn't at home." },
          { en: "you / we / they are not → aren't (or they're not): We aren't late.", ru: "you / we / they are not → aren't (или they're not): We aren't late.", uz: "you / we / they are not → aren't (yoki they're not): We aren't late." },
          { en: "No do / don't with be: I'm not tired. (NOT I don't tired.)", ru: "С be нет do / don't: I'm not tired. (НЕ I don't tired.)", uz: "be bilan do / don't ishlatilmaydi: I'm not tired. (I don't tired — XATO.)" },
        ],
        pattern: "I'm not · he / she / it isn't · you / we / they aren't",
      },
      {
        t: "explain",
        head: { en: "Yes/No questions and short answers", ru: "Общие вопросы и краткие ответы", uz: "Umumiy savollar va qisqa javoblar" },
        body: {
          en: "To ask a Yes/No question, move am, is or are to the front, before the subject: You are ready → Are you ready? In Russian and Uzbek a question can keep the normal word order, but in English the verb must move. Answer with a short answer: Yes/No + pronoun + am/is/are. Use a pronoun, not the name: Is Aziz here? — Yes, he is. A Yes short answer never ends with a contraction.",
          ru: "Чтобы задать общий вопрос (на который отвечают «да» или «нет»), ставим am, is или are в начало, перед подлежащим: You are ready → Are you ready? В русском вопрос можно задать одной интонацией («Ты готов?»), а в английском глагол обязательно переходит вперёд. Отвечаем кратко: Yes/No + местоимение + am/is/are. Используем местоимение, а не имя: Is Aziz here? — Yes, he is. Утвердительный краткий ответ никогда не заканчивается сокращением: Yes, I am, а не «Yes, I'm».",
          uz: "Umumiy savol (javobi «ha» yoki «yo‘q» bo‘lgan savol) berish uchun am, is yoki are egadan oldinga chiqadi: You are ready → Are you ready? O‘zbek tilida savol -mi qo‘shimchasi bilan tuziladi («Tayyormisan?»), ingliz tilida esa fe’l oldinga o‘tadi. Qisqa javob: Yes/No + olmosh + am/is/are. Ism emas, olmosh ishlatiladi: Is Aziz here? — Yes, he is. Ijobiy qisqa javob hech qachon qisqartma bilan tugamaydi: Yes, I am, «Yes, I'm» emas.",
        },
        rules: [
          { en: "Am I…? Is he / she / it…? Are you / we / they…?", ru: "Am I…? Is he / she / it…? Are you / we / they…?", uz: "Am I…? Is he / she / it…? Are you / we / they…?" },
          { en: "Are you…? → answer with I: Are you tired? — Yes, I am. / No, I'm not.", ru: "Are you…? → отвечаем с I: Are you tired? — Yes, I am. / No, I'm not.", uz: "Are you…? → I bilan javob beriladi: Are you tired? — Yes, I am. / No, I'm not." },
          { en: "Is your sister…? → she: Is your sister a nurse? — Yes, she is. / No, she isn't.", ru: "Is your sister…? → she: Is your sister a nurse? — Yes, she is. / No, she isn't.", uz: "Is your sister…? → she: Is your sister a nurse? — Yes, she is. / No, she isn't." },
          { en: "Are they / your friends…? → they: Yes, they are. / No, they aren't.", ru: "Are they / your friends…? → they: Yes, they are. / No, they aren't.", uz: "Are they / your friends…? → they: Yes, they are. / No, they aren't." },
          { en: "Yes answers: no short form at the end. Yes, I am. (NOT Yes, I'm.)", ru: "В ответе Yes сокращение в конце не используется: Yes, I am. (НЕ Yes, I'm.)", uz: "Yes javobida oxirida qisqartma bo‘lmaydi: Yes, I am. (Yes, I'm — XATO.)" },
        ],
        pattern: "Am / Is / Are + subject + …? → Yes, + pronoun + am/is/are. / No, + pronoun + 'm not / isn't / aren't.",
      },
      {
        t: "explain",
        head: { en: "Question word + be", ru: "Вопросительное слово + be", uz: "So‘roq so‘zi + be" },
        body: {
          en: "Many questions start with a question word: where, what, who, how, how old. After the question word comes be, then the subject. The order is the same as in a Yes/No question. Short forms are common: What's, Where's, Who's.",
          ru: "Многие вопросы начинаются с вопросительного слова: where (где, откуда), what (что, какой), who (кто), how (как), how old (сколько лет). После вопросительного слова идёт be, потом подлежащее — тот же порядок, что и в общем вопросе. Часто используют сокращения: What's, Where's, Who's. Ошибка «Where you are from?» очень частая: глагол должен стоять перед подлежащим.",
          uz: "Ko‘p savollar so‘roq so‘zi bilan boshlanadi: where (qayerda, qayerdan), what (nima, qanday), who (kim), how (qanday), how old (necha yosh). So‘roq so‘zidan keyin be, undan keyin ega keladi — xuddi umumiy savoldagi tartib. Qisqartmalar ko‘p ishlatiladi: What's, Where's, Who's. «Where you are from?» — juda keng tarqalgan xato: fe’l egadan oldin turishi kerak.",
        },
        rules: [
          { en: "Where are you from? — I'm from Bukhara.", ru: "Where are you from? — I'm from Bukhara. (Откуда ты?)", uz: "Where are you from? — I'm from Bukhara. (Qayerdansan?)" },
          { en: "What's your name? — My name's Lola.", ru: "What's your name? — My name's Lola. (Как тебя зовут?)", uz: "What's your name? — My name's Lola. (Isming nima?)" },
          { en: "Who is that man? — He's my uncle.", ru: "Who is that man? — He's my uncle. (Кто этот мужчина?)", uz: "Who is that man? — He's my uncle. (Anavi odam kim?)" },
          { en: "How old is your brother? — He's ten.", ru: "How old is your brother? — He's ten. (Сколько лет твоему брату?)", uz: "How old is your brother? — He's ten. (Ukang necha yoshda?)" },
        ],
        pattern: "Question word + am / is / are + subject + …?",
      },
      {
        t: "examples",
        items: [
          { en: "I'm not hungry, thanks.", hl: "I'm not", tr: { ru: "Я не голоден, спасибо.", uz: "Qornim och emas, rahmat." } },
          { en: "Madina isn't at school today.", hl: "isn't", tr: { ru: "Мадины сегодня нет в школе.", uz: "Madina bugun maktabda emas." } },
          { en: "We aren't from Samarkand. We're from Khiva.", hl: "aren't", tr: { ru: "Мы не из Самарканда. Мы из Хивы.", uz: "Biz Samarqanddan emasmiz. Xivadanmiz." } },
          {
            en: "It's not cold today.", hl: "It's not",
            tr: { ru: "Сегодня не холодно.", uz: "Bugun sovuq emas." },
            note: { en: "It's not = It isn't. Both are correct.", ru: "It's not = It isn't. Оба варианта правильные.", uz: "It's not = It isn't. Ikkalasi ham to‘g‘ri." },
          },
          { en: "Are you a student? — Yes, I am.", hl: "Yes, I am", tr: { ru: "Ты студент? — Да.", uz: "Talabamisan? — Ha." } },
          {
            en: "Is Timur your brother? — No, he isn't.", hl: "No, he isn't",
            tr: { ru: "Тимур — твой брат? — Нет.", uz: "Timur ukangmi? — Yo‘q." },
            note: { en: "In the answer, use a pronoun (he), not the name.", ru: "В ответе используем местоимение he, а не имя Timur.", uz: "Javobda ism (Timur) emas, olmosh (he) ishlatiladi." },
          },
          { en: "Are they at home? — Yes, they are.", hl: "Are they", tr: { ru: "Они дома? — Да.", uz: "Ular uydami? — Ha." } },
          { en: "Am I late? — No, you aren't.", hl: "Am I", tr: { ru: "Я опоздал? — Нет.", uz: "Kechikdimmi? — Yo‘q." } },
          {
            en: "Where are you from? — I'm from Bukhara.", hl: "Where are you from",
            tr: { ru: "Откуда ты? — Я из Бухары.", uz: "Qayerdansan? — Buxorodanman." },
            note: { en: "from goes at the end of the question.", ru: "Предлог from стоит в конце вопроса.", uz: "from predlogi savol oxirida turadi." },
          },
          { en: "What's your surname?", hl: "What's", tr: { ru: "Какая у тебя фамилия?", uz: "Familiyang nima?" } },
          { en: "Who is that woman? — She's our new teacher.", hl: "Who is", tr: { ru: "Кто эта женщина? — Это наша новая учительница.", uz: "Anavi ayol kim? — U bizning yangi o‘qituvchimiz." } },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "late", ipa: "/leɪt/", pos: "adjective",
            def: { en: "after the right time", ru: "Опоздавший, позже нужного времени. С be: I'm late = Я опоздал.", uz: "Kerakli vaqtdan keyin; kechikkan. be bilan: I'm late = Kechikdim." },
            tr: { ru: "опоздавший, поздно", uz: "kech, kechikkan" },
            ex: "Sorry, I'm late!", exTr: { ru: "Извините, я опоздал!", uz: "Kechirasiz, kechikdim!" },
          },
          {
            w: "married", ipa: "/ˈmær.id/", pos: "adjective",
            def: { en: "with a husband or a wife", ru: "Женатый или замужняя — у человека есть муж или жена. С be: Are you married?", uz: "Uylangan yoki turmushga chiqqan — eri yoki xotini bor. be bilan: Are you married?" },
            tr: { ru: "женат, замужем", uz: "uylangan, turmushga chiqqan" },
            ex: "My sister isn't married.", exTr: { ru: "Моя сестра не замужем.", uz: "Opam turmushga chiqmagan." },
          },
          {
            w: "sure", ipa: "/ʃɔː/", pos: "adjective",
            def: { en: "knowing that something is true", ru: "Уверенный, что это правда. Are you sure? = Ты уверен?", uz: "Biror narsa to‘g‘ri ekaniga ishongan. Are you sure? = Aniqmi? / Ishonchingiz komilmi?" },
            tr: { ru: "уверенный", uz: "ishonchi komil, aniq" },
            ex: "Are you sure? — Yes, I am.", exTr: { ru: "Ты уверен? — Да.", uz: "Aniqmi? — Ha, aniq." },
          },
          {
            w: "right", ipa: "/raɪt/", pos: "adjective",
            def: { en: "correct, true", ru: "Правильный, верный. You're right = Ты прав. (По-русски «прав» — в английском be + right.)", uz: "To‘g‘ri, haq. You're right = Sen haqsan." },
            tr: { ru: "правильный; прав", uz: "to‘g‘ri; haq" },
            ex: "You're right. It isn't Monday.", exTr: { ru: "Ты прав. Сегодня не понедельник.", uz: "Haqsan. Bugun dushanba emas." },
          },
          {
            w: "wrong", ipa: "/rɒŋ/", pos: "adjective",
            def: { en: "not correct", ru: "Неправильный, ошибочный. I'm wrong = Я неправ.", uz: "Noto‘g‘ri, xato. I'm wrong = Men nohaqman." },
            tr: { ru: "неправильный; неправ", uz: "noto‘g‘ri; nohaq" },
            ex: "Sorry, that's the wrong answer.", exTr: { ru: "Извини, это неправильный ответ.", uz: "Kechirasiz, bu noto‘g‘ri javob." },
          },
          {
            w: "here", ipa: "/hɪə/", pos: "adverb",
            def: { en: "in this place", ru: "Здесь, в этом месте. Is Anna here? = Анна здесь?", uz: "Shu yerda, bu joyda. Is Anna here? = Anna shu yerdami?" },
            tr: { ru: "здесь", uz: "bu yerda" },
            ex: "Is your teacher here today?", exTr: { ru: "Твой учитель сегодня здесь?", uz: "O‘qituvching bugun shu yerdami?" },
          },
          {
            w: "surname", ipa: "/ˈsɜː.neɪm/", pos: "noun",
            def: { en: "your family name, e.g. Karimov, Brown", ru: "Фамилия, например Karimov, Brown. Не путайте с name — это имя.", uz: "Familiya, masalan, Karimov, Brown. name — bu ism, adashtirmang." },
            tr: { ru: "фамилия", uz: "familiya" },
            ex: "My surname is Yusupova.", exTr: { ru: "Моя фамилия Юсупова.", uz: "Mening familiyam Yusupova." },
          },
          {
            w: "phone number", ipa: "/ˈfəʊn ˌnʌm.bə/", pos: "noun",
            def: { en: "the numbers you use to call someone", ru: "Номер телефона. What's your phone number? = Какой у тебя номер телефона?", uz: "Telefon raqami. What's your phone number? = Telefon raqaming qanday?" },
            tr: { ru: "номер телефона", uz: "telefon raqami" },
            ex: "What's your phone number?", exTr: { ru: "Какой у тебя номер телефона?", uz: "Telefon raqaming qanday?" },
          },
          {
            w: "at work", ipa: "/ət ˈwɜːk/", pos: "phrase",
            def: { en: "at the place where you do your job", ru: "На работе. Без артикля: at work.", uz: "Ishda, ishxonada. Artiklsiz: at work." },
            tr: { ru: "на работе", uz: "ishda" },
            ex: "Dad isn't at home. He's at work.", exTr: { ru: "Папы нет дома. Он на работе.", uz: "Dadam uyda emas. U ishda." },
          },
          {
            w: "classmate", ipa: "/ˈklɑːs.meɪt/", pos: "noun",
            def: { en: "a person in the same class as you", ru: "Одноклассник, однокурсник — человек из вашего класса или группы.", uz: "Sinfdosh, kursdosh — siz bilan bir sinf yoki guruhda o‘qiydigan odam." },
            tr: { ru: "одноклассник", uz: "sinfdosh" },
            ex: "Are they your classmates?", exTr: { ru: "Это твои одноклассники?", uz: "Ular sening sinfdoshlaringmi?" },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Anna", voice: "f", text: "Good morning! Are you here for the English course?", tr: { ru: "Доброе утро! Вы на курс английского?", uz: "Xayrli tong! Ingliz tili kursiga keldingizmi?" } },
          { who: "Timur", voice: "m", text: "Yes, I am.", tr: { ru: "Да.", uz: "Ha." } },
          { who: "Anna", voice: "f", text: "Great. What's your name?", tr: { ru: "Отлично. Как вас зовут?", uz: "Ajoyib. Ismingiz nima?" } },
          { who: "Timur", voice: "m", text: "Timur. My surname is Karimov.", tr: { ru: "Тимур. Моя фамилия Каримов.", uz: "Timur. Familiyam Karimov." } },
          { who: "Anna", voice: "f", text: "Are you from Tashkent, Timur?", tr: { ru: "Вы из Ташкента, Тимур?", uz: "Toshkentdanmisiz, Timur?" } },
          { who: "Timur", voice: "m", text: "No, I'm not. I'm from Samarkand.", tr: { ru: "Нет. Я из Самарканда.", uz: "Yo‘q. Men Samarqanddanman." } },
          { who: "Anna", voice: "f", text: "Are you a student?", tr: { ru: "Вы студент?", uz: "Talabamisiz?" } },
          { who: "Timur", voice: "m", text: "No, I'm not a student. I'm a taxi driver.", tr: { ru: "Нет, я не студент. Я таксист.", uz: "Yo‘q, men talaba emasman. Taksi haydovchisiman." } },
          { who: "Anna", voice: "f", text: "OK. Your class is in Room 5. Your teacher is Mr Brown.", tr: { ru: "Хорошо. Ваш класс — кабинет 5. Ваш преподаватель — мистер Браун.", uz: "Yaxshi. Darsingiz 5-xonada. O‘qituvchingiz — janob Braun." } },
          { who: "Timur", voice: "m", text: "Is he British?", tr: { ru: "Он британец?", uz: "U britaniyalikmi?" } },
          { who: "Anna", voice: "f", text: "Yes, he is. He's from London, and he's very kind.", tr: { ru: "Да. Он из Лондона, и он очень добрый.", uz: "Ha. U Londondan, juda mehribon." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I amn't tired.", right: "I'm not tired.",
            why: {
              en: "There is no word “amn't”. The only short form is I'm not.",
              ru: "Слова «amn't» нет. Единственная краткая форма — I'm not.",
              uz: "«amn't» degan so‘z yo‘q. Yagona qisqa shakl — I'm not.",
            },
          },
          {
            wrong: "She not at home.", right: "She isn't at home.",
            why: {
              en: "not cannot stand alone. It needs be: She is not (isn't) at home.",
              ru: "not не может стоять один — ему нужен глагол be: She is not (isn't) at home. По-русски «Она не дома» — без глагола, но в английском он обязателен.",
              uz: "not yolg‘iz turolmaydi — unga be fe’li kerak: She is not (isn't) at home. O‘zbekcha «U uyda emas» — inglizchada is ham kerak.",
            },
          },
          {
            wrong: "I don't tired.", right: "I'm not tired.",
            why: {
              en: "tired is an adjective, so we need be, not do: I'm not tired.",
              ru: "tired — прилагательное, поэтому нужен be, а не do: I'm not tired. don't используется только с обычными глаголами: I don't know.",
              uz: "tired — sifat, shuning uchun do emas, be kerak: I'm not tired. don't faqat oddiy fe’llar bilan ishlatiladi: I don't know.",
            },
          },
          {
            wrong: "You are a student?", right: "Are you a student?",
            why: {
              en: "In English the question is made by word order, not only by your voice. Put are first.",
              ru: "В русском вопрос можно задать интонацией («Ты студент?»), а в английском нужно поменять порядок слов: are ставится первым.",
              uz: "O‘zbek tilida savol -mi qo‘shimchasi bilan tuziladi, ingliz tilida esa so‘z tartibi o‘zgaradi: are birinchi o‘ringa chiqadi.",
            },
          },
          {
            wrong: "Are you ready? — Yes, I'm.", right: "Are you ready? — Yes, I am.",
            why: {
              en: "A Yes short answer cannot end with a short form. Say: Yes, I am. But “No, I'm not” is correct.",
              ru: "Утвердительный краткий ответ не заканчивается сокращением: Yes, I am. А в отрицательном сокращение возможно: No, I'm not.",
              uz: "Ijobiy qisqa javob qisqartma bilan tugamaydi: Yes, I am. Inkor javobda esa qisqartma mumkin: No, I'm not.",
            },
          },
          {
            wrong: "Where you are from?", right: "Where are you from?",
            why: {
              en: "After a question word, put be before the subject: Where + are + you.",
              ru: "После вопросительного слова be стоит перед подлежащим: Where + are + you + from?",
              uz: "So‘roq so‘zidan keyin be egadan oldin turadi: Where + are + you + from?",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-be-neg-e1", kind: "match",
          instr: { en: "Match the full form with the short form.", ru: "Соедините полную форму с сокращённой.", uz: "To‘liq shaklni qisqartma bilan moslang." },
          pairs: [
            { en: "is not", m: { en: "isn't", ru: "isn't", uz: "isn't" } },
            { en: "are not", m: { en: "aren't", ru: "aren't", uz: "aren't" } },
            { en: "I am not", m: { en: "I'm not", ru: "I'm not", uz: "I'm not" } },
            { en: "what is", m: { en: "what's", ru: "what's", uz: "what's" } },
            { en: "where is", m: { en: "where's", ru: "where's", uz: "where's" } },
          ],
          hint: { en: "Remember: there is no “amn't”.", ru: "Помните: формы «amn't» нет.", uz: "Yodda tuting: «amn't» shakli yo‘q." },
          why: { en: "is not → isn't, are not → aren't, I am not → I'm not, what is → what's, where is → where's.", ru: "Полная форма → сокращённая: is not → isn't, are not → aren't, I am not → I'm not, what is → what's, where is → where's.", uz: "To‘liq shakl → qisqartma: is not → isn't, are not → aren't, I am not → I'm not, what is → what's, where is → where's." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-neg-e2", kind: "mc", instr: CHOOSE,
          prompt: "I ___ hungry, thank you.",
          options: ["amn't", "am not", "isn't", "don't"], answer: 1,
          wrong: {
            0: { en: "There is no word “amn't” in English.", ru: "Слова «amn't» в английском нет.", uz: "Ingliz tilida «amn't» degan so‘z yo‘q." },
            2: { en: "isn't is for he, she, it — not for I.", ru: "isn't — для he, she, it, а не для I.", uz: "isn't — he, she, it uchun, I uchun emas." },
            3: { en: "hungry is an adjective, so we need be, not do.", ru: "hungry — прилагательное, нужен be, а не do.", uz: "hungry — sifat, do emas, be kerak." },
          },
          hint: { en: "I + am + not.", ru: "I + am + not.", uz: "I + am + not." },
          why: { en: "I am not hungry (I'm not hungry).", ru: "I am not hungry — сокращённо I'm not hungry.", uz: "I am not hungry — qisqacha I'm not hungry." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-neg-e3", kind: "fill",
          instr: { en: "Write the negative form of to be.", ru: "Впишите отрицательную форму to be.", uz: "to be ning inkor shaklini yozing." },
          prompt: "Olga and Anna ___ sisters. They're friends.", answer: ["aren't", "are not"],
          tr: { ru: "Ольга и Анна не сёстры. Они подруги.", uz: "Olga va Anna opa-singil emas. Ular dugonalar." },
          hint: { en: "Olga and Anna = they.", ru: "Olga and Anna = they.", uz: "Olga and Anna = they." },
          why: { en: "they + are not = aren't: Olga and Anna aren't sisters.", ru: "Olga and Anna = they, а they + are not = aren't: Olga and Anna aren't sisters.", uz: "they + are not = aren't: Olga and Anna aren't sisters." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-neg-e4", kind: "fill",
          instr: { en: "Write the negative form of to be.", ru: "Впишите отрицательную форму to be.", uz: "to be ning inkor shaklini yozing." },
          prompt: "Dad ___ at home. He's at work.", answer: ["isn't", "is not"],
          tr: { ru: "Папы нет дома. Он на работе.", uz: "Dadam uyda emas. U ishda." },
          hint: { en: "Dad = he. The second sentence says where he really is.", ru: "Dad = he. Второе предложение говорит, где он на самом деле.", uz: "Dad = he. Ikkinchi gap u aslida qayerdaligini aytadi." },
          why: { en: "He is at work, so he is not at home: Dad isn't (is not) at home.", ru: "Он на работе, значит, его нет дома: Dad isn't (is not) at home.", uz: "U ishda, demak, uyda emas: Dad isn't (is not) at home." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-neg-e5", kind: "mc", instr: CHOOSE,
          prompt: "___ your brother a doctor?",
          options: ["Is", "Are", "Does", "Am"], answer: 0,
          wrong: {
            1: { en: "are is for you, we, they. Your brother = he.", ru: "are — для you, we, they, а your brother = he.", uz: "are — you, we, they uchun. your brother = he." },
            2: { en: "No does with be. The question starts with is.", ru: "С be не используется does. Вопрос начинается с is.", uz: "be bilan does ishlatilmaydi. Savol is bilan boshlanadi." },
          },
          hint: { en: "Your brother = he.", ru: "Your brother = he.", uz: "Your brother = he." },
          why: { en: "he takes is, and is moves to the front: Is your brother a doctor?", ru: "С he нужен is, и в вопросе он стоит первым: Is your brother a doctor?", uz: "he bilan is ishlatiladi va savolda u birinchi turadi: Is your brother a doctor?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-neg-e6", kind: "order", instr: ORDER_Q,
          words: ["Are", "you", "from", "Moscow"], extra: ["Do"],
          tr: { ru: "Ты из Москвы?", uz: "Sen Moskvadanmisan?" },
          hint: { en: "A question with be: the verb comes first. One word is extra.", ru: "Вопрос с be: глагол стоит первым. Одно слово лишнее.", uz: "be bilan savol: fe’l birinchi turadi. Bitta so‘z ortiqcha." },
          why: { en: "Are you from Moscow? With be we don't need do.", ru: "Are you from Moscow? С be вспомогательный глагол do не нужен.", uz: "Are you from Moscow? be bilan do yordamchi fe’li kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-neg-e7", kind: "mc", instr: CHOOSE,
          prompt: "Is your mother a teacher? — Yes, ___",
          options: ["she is.", "she's.", "is.", "it is."], answer: 0,
          wrong: {
            1: { en: "A Yes short answer can't end with a short form.", ru: "Утвердительный краткий ответ не заканчивается сокращением.", uz: "Ijobiy qisqa javob qisqartma bilan tugamaydi." },
            2: { en: "The short answer needs a pronoun: she.", ru: "В кратком ответе нужно местоимение: she.", uz: "Qisqa javobda olmosh kerak: she." },
            3: { en: "Your mother is a woman: she, not it.", ru: "Мама — женщина: she, а не it.", uz: "Oyi — ayol: it emas, she." },
          },
          hint: { en: "mother = she. No short form at the end.", ru: "mother = she. В конце без сокращения.", uz: "mother = she. Oxirida qisqartma yo‘q." },
          why: { en: "Yes, she is. — pronoun she + full is.", ru: "Yes, she is. — местоимение she + полная форма is.", uz: "Yes, she is. — she olmoshi + to‘liq is." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-neg-e8", kind: "fill",
          instr: { en: "Complete the short answer.", ru: "Закончите краткий ответ.", uz: "Qisqa javobni to‘ldiring." },
          prompt: "Are your friends in the park? — No, they ___.", answer: ["aren't", "are not"],
          tr: { ru: "Твои друзья в парке? — Нет.", uz: "Do‘stlaring parkdami? — Yo‘q." },
          hint: { en: "they + negative of are.", ru: "they + отрицательная форма are.", uz: "they + are ning inkor shakli." },
          why: { en: "No, they aren't. (= No, they are not.)", ru: "Краткий отрицательный ответ: No, they aren't. (= No, they are not.)", uz: "No, they aren't. (= No, they are not.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-neg-e9", kind: "multi",
          instr: { en: "Choose all the correct short answers.", ru: "Выберите все правильные краткие ответы.", uz: "Barcha to‘g‘ri qisqa javoblarni tanlang." },
          prompt: "Which short answers are correct?",
          options: ["Yes, I am.", "Yes, I'm.", "No, I'm not.", "Yes, she's.", "No, they aren't."], answer: [0, 2, 4],
          hint: { en: "Look at the end of the Yes answers.", ru: "Обратите внимание на конец ответов с Yes.", uz: "Yes bilan boshlangan javoblarning oxiriga e’tibor bering." },
          why: {
            en: "Yes, I am. / No, I'm not. / No, they aren't. are correct. A Yes answer cannot end with a short form, so “Yes, I'm.” and “Yes, she's.” are wrong.",
            ru: "Правильно: Yes, I am. / No, I'm not. / No, they aren't. Утвердительный краткий ответ не может заканчиваться сокращением, поэтому «Yes, I'm.» и «Yes, she's.» неверны.",
            uz: "To‘g‘ri javoblar: Yes, I am. / No, I'm not. / No, they aren't. Ijobiy qisqa javob qisqartma bilan tugamaydi, shuning uchun «Yes, I'm.» va «Yes, she's.» noto‘g‘ri.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-neg-e10", kind: "fix", instr: FIX,
          sentence: "She aren't my sister.", at: 1, answer: ["isn't"],
          hint: { en: "she + ?", ru: "she + ?", uz: "she + ?" },
          why: { en: "she takes is, so the negative is isn't: She isn't my sister.", ru: "С she используется is, поэтому отрицание — isn't: She isn't my sister.", uz: "she bilan is ishlatiladi, demak inkor shakli isn't: She isn't my sister." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-neg-e11", kind: "fix", instr: FIX,
          sentence: "Is they at home now?", at: 0, answer: ["Are"],
          hint: { en: "Look at the subject: they.", ru: "Посмотрите на подлежащее: they.", uz: "Egaga qarang: they." },
          why: { en: "they takes are: Are they at home now?", ru: "С they нужно are: Are they at home now?", uz: "they bilan are kerak: Are they at home now?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-neg-e12", kind: "mc", instr: CHOOSE,
          prompt: "Which question has the answer “I'm from Bukhara.”?",
          options: ["Where are you from?", "Where you are from?", "Where do you from?", "What are you from?"], answer: 0,
          wrong: {
            1: { en: "After Where, put are before you.", ru: "После Where глагол are стоит перед you.", uz: "Where dan keyin are you dan oldin turadi." },
            2: { en: "No do with be: Where are you from?", ru: "С be не нужен do: Where are you from?", uz: "be bilan do kerak emas: Where are you from?" },
            3: { en: "To ask about a place, use Where.", ru: "О месте спрашиваем словом Where.", uz: "Joy haqida Where bilan so‘raladi." },
          },
          hint: { en: "Question word + be + subject + from?", ru: "Вопросительное слово + be + подлежащее + from?", uz: "So‘roq so‘zi + be + ega + from?" },
          why: { en: "Where are you from? — I'm from Bukhara.", ru: "Вопрос о месте: Where are you from? — I'm from Bukhara.", uz: "Joy haqida savol: Where are you from? — I'm from Bukhara." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-neg-e13", kind: "order", instr: ORDER_Q,
          words: ["How", "old", "is", "your", "sister"],
          tr: { ru: "Сколько лет твоей сестре?", uz: "Opang necha yoshda?" },
          hint: { en: "How old + be + subject?", ru: "How old + be + подлежащее?", uz: "How old + be + ega?" },
          why: { en: "How old is your sister? — question word(s) + is + subject.", ru: "How old is your sister? — вопросительное слово + is + подлежащее.", uz: "How old is your sister? — so‘roq so‘zi + is + ega." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-neg-e14", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
          prompt: "___ your name Aziz? — Yes, it is.", answer: ["Is"],
          tr: { ru: "Тебя зовут Азиз? — Да.", uz: "Isming Azizmi? — Ha." },
          hint: { en: "your name = it.", ru: "your name = it.", uz: "your name = it." },
          why: { en: "your name = it, so the question starts with Is: Is your name Aziz?", ru: "your name = it, поэтому вопрос начинается с Is: Is your name Aziz?", uz: "your name = it, shuning uchun savol Is bilan boshlanadi: Is your name Aziz?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-neg-e15", kind: "listen", instr: LISTEN,
          say: "Hi, I'm Kamila. I'm not from Tashkent. I'm from Fergana. I'm not a student. I'm a nurse.",
          prompt: "Where is Kamila from?",
          options: ["Tashkent", "Fergana", "Samarkand"], answer: 1,
          wrong: {
            0: { en: "She says: I'm NOT from Tashkent.", ru: "Она говорит: I'm NOT from Tashkent — она НЕ из Ташкента.", uz: "U: I'm NOT from Tashkent deydi — Toshkentdan EMAS." },
          },
          hint: { en: "Listen for “not”.", ru: "Обратите внимание на not.", uz: "not so‘ziga quloq soling." },
          why: { en: "I'm not from Tashkent. I'm from Fergana.", ru: "I'm not from Tashkent. I'm from Fergana. — Она из Ферганы.", uz: "I'm not from Tashkent. I'm from Fergana. — U Farg‘onadan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-neg-e16", kind: "listen", instr: LISTEN,
          say: "Is Tom at home? — No, he isn't. He's at work.",
          prompt: "Where is Tom?",
          options: ["At home", "At work", "At school"], answer: 1,
          wrong: {
            0: { en: "The answer is “No, he isn't” — he isn't at home.", ru: "Ответ «No, he isn't» — его нет дома.", uz: "Javob «No, he isn't» — u uyda emas." },
          },
          hint: { en: "Listen to the end.", ru: "Дослушайте до конца.", uz: "Oxirigacha tinglang." },
          why: { en: "No, he isn't (at home). He's at work.", ru: "No, he isn't — его нет дома. He's at work — он на работе.", uz: "No, he isn't — u uyda emas. He's at work — u ishda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-neg-e17", kind: "dict", instr: DICT,
          say: "Are they your classmates?", answer: ["Are they your classmates?"],
          hint: { en: "A question with four words. It starts with Are.", ru: "Вопрос из четырёх слов. Начинается с Are.", uz: "To‘rt so‘zli savol. Are bilan boshlanadi." },
          why: { en: "Are they your classmates? — are + they + …", ru: "Are they your classmates? — «Это твои одноклассники?»", uz: "Are they your classmates? — «Ular sening sinfdoshlaringmi?»" },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "You are a new student. Read the part “You” aloud and answer the questions. Then answer again with your own information.",
          ru: "Вы — новый студент. Прочитайте вслух реплики «You» и ответьте на вопросы. Затем ответьте ещё раз, но уже правду о себе.",
          uz: "Siz yangi talabasiz. «You» qismini ovoz chiqarib o‘qing va savollarga javob bering. Keyin o‘zingiz haqingizdagi haqiqiy ma’lumot bilan qayta javob bering.",
        },
        lines: [
          { who: "Teacher", voice: "f", text: "Hello! Are you a new student?", tr: { ru: "Здравствуйте! Вы новый студент?", uz: "Salom! Siz yangi talabamisiz?" } },
          { who: "You", voice: "m", text: "Yes, I am.", tr: { ru: "Да.", uz: "Ha." } },
          { who: "Teacher", voice: "f", text: "Where are you from?", tr: { ru: "Откуда вы?", uz: "Qayerdansiz?" } },
          { who: "You", voice: "m", text: "I'm from Andijan.", tr: { ru: "Я из Андижана.", uz: "Andijondanman." } },
          { who: "Teacher", voice: "f", text: "Are you eighteen?", tr: { ru: "Вам восемнадцать?", uz: "O‘n sakkiz yoshdamisiz?" } },
          { who: "You", voice: "m", text: "No, I'm not. I'm seventeen.", tr: { ru: "Нет. Мне семнадцать.", uz: "Yo‘q. O‘n yetti yoshdaman." } },
          { who: "Teacher", voice: "f", text: "Is your sister a student here, too?", tr: { ru: "Ваша сестра тоже здесь учится?", uz: "Opangiz ham shu yerda o‘qiydimi?" } },
          { who: "You", voice: "m", text: "No, she isn't. She's a doctor.", tr: { ru: "Нет. Она врач.", uz: "Yo‘q. U shifokor." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write 4 sentences about you with negatives (I'm not…, My… isn't…, My… aren't…) and the true information. Then write 3 questions for a new classmate.",
          ru: "Напишите 4 предложения о себе с отрицаниями (I'm not…, My… isn't…, My… aren't…) и правдой. Затем напишите 3 вопроса новому однокласснику.",
          uz: "O‘zingiz haqingizda inkor shaklidagi 4 ta gap (I'm not…, My… isn't…, My… aren't…) va haqiqiy ma’lumotni yozing. Keyin yangi sinfdoshingizga 3 ta savol yozing.",
        },
        tips: [
          { en: "No “amn't”: I'm not.", ru: "Никаких «amn't»: только I'm not.", uz: "«amn't» yo‘q: faqat I'm not." },
          { en: "Questions: Are you…? Is your…? Where are you from?", ru: "Вопросы: Are you…? Is your…? Where are you from?", uz: "Savollar: Are you…? Is your…? Where are you from?" },
        ],
        model: "I'm not from Tashkent. I'm from Termez. I'm not a teacher. I'm a student. My brother isn't at home today. He's at work. My parents aren't tired. They're happy. Where are you from? How old are you? Is your sister a student, too?",
        modelTr: {
          ru: "Я не из Ташкента. Я из Термеза. Я не учитель. Я студент. Моего брата сегодня нет дома. Он на работе. Мои родители не устали. Они довольны. Откуда ты? Сколько тебе лет? Твоя сестра тоже студентка?",
          uz: "Men Toshkentdan emasman. Termizdanman. Men o‘qituvchi emasman. Talabaman. Akam bugun uyda emas. U ishda. Ota-onam charchamagan. Ular xursand. Qayerdansan? Necha yoshdasan? Opang ham talabami?",
        },
      },
    ],
    quiz: [
      {
        id: "a1-be-neg-q1", kind: "mc", instr: CHOOSE,
        prompt: "He ___ my brother. He's my cousin.",
        options: ["isn't", "aren't", "not", "don't"], answer: 0,
        hint: { en: "he + is + not.", ru: "he + is + not.", uz: "he + is + not." },
        why: { en: "he takes is: He isn't my brother.", ru: "С he используется is: He isn't my brother.", uz: "he bilan is ishlatiladi: He isn't my brother." },
      },
      {
        id: "a1-be-neg-q2", kind: "fill",
        instr: { en: "Write the negative form of to be.", ru: "Впишите отрицательную форму to be.", uz: "to be ning inkor shaklini yozing." },
        prompt: "I ___ tired. I'm OK.", answer: ["am not", "'m not"],
        tr: { ru: "Я не устал. Я в порядке.", uz: "Charchamadim. Yaxshiman." },
        hint: { en: "I + am + not. There is no “amn't”.", ru: "I + am + not. Формы «amn't» нет.", uz: "I + am + not. «amn't» shakli yo‘q." },
        why: { en: "I am not tired (I'm not tired).", ru: "I am not tired — сокращённо I'm not tired.", uz: "I am not tired — qisqacha I'm not tired." },
      },
      {
        id: "a1-be-neg-q3", kind: "mc", instr: CHOOSE,
        prompt: "Are you from Russia? — No, ___",
        options: ["I'm not.", "I amn't.", "I don't.", "I aren't."], answer: 0,
        hint: { en: "Are you…? → answer with I + am.", ru: "Are you…? → ответ с I + am.", uz: "Are you…? → I + am bilan javob." },
        why: { en: "No, I'm not. — the only short form of I am not.", ru: "No, I'm not. — единственная краткая форма от I am not.", uz: "No, I'm not. — I am not ning yagona qisqa shakli." },
      },
      {
        id: "a1-be-neg-q4", kind: "order", instr: ORDER_Q,
        words: ["What", "is", "your", "surname"],
        tr: { ru: "Какая у тебя фамилия?", uz: "Familiyang nima?" },
        hint: { en: "Question word + is + subject?", ru: "Вопросительное слово + is + подлежащее?", uz: "So‘roq so‘zi + is + ega?" },
        why: { en: "What is your surname?", ru: "What is your surname? — «Какая у тебя фамилия?»", uz: "What is your surname? — «Familiyang nima?»" },
      },
      {
        id: "a1-be-neg-q5", kind: "fix", instr: FIX,
        sentence: "Are she your teacher?", at: 0, answer: ["Is"],
        hint: { en: "she + ?", ru: "she + ?", uz: "she + ?" },
        why: { en: "she takes is: Is she your teacher?", ru: "С she нужно is: Is she your teacher?", uz: "she bilan is kerak: Is she your teacher?" },
      },
    ],
  },
  {
    id: "a1-countries", level: "a1", unit: "a1-u1", title: "Countries and nationalities",
    mins: 15, skills: ["vocabulary", "reading", "pronunciation"],
    goal: {
      en: "You will be able to name 12 countries and their nationalities, say where people are from, and use capital letters, “the” and language names correctly.",
      ru: "Вы сможете назвать 12 стран и национальностей, сказать, откуда люди, и правильно использовать заглавные буквы, артикль the и названия языков.",
      uz: "Siz 12 ta davlat va millatni ayta olasiz, odamlar qayerdan ekanini gapira olasiz hamda bosh harflar, the artikli va til nomlarini to‘g‘ri ishlata olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Country → nationality", ru: "Страна → национальность", uz: "Davlat → millat" },
        body: {
          en: "Every country has a nationality word: Uzbekistan → Uzbek, Russia → Russian. Many nationality words end in -an/-ian, -ish or -ese, so learn them in groups. Some are short and special: French, Kazakh, Uzbek. In English, countries, nationalities and languages ALWAYS start with a capital letter, even in the middle of a sentence.",
          ru: "У каждой страны есть слово для национальности: Uzbekistan → Uzbek, Russia → Russian. Многие такие слова оканчиваются на -an/-ian, -ish или -ese, поэтому их удобно учить группами. Некоторые короткие и особые: French, Kazakh, Uzbek. В английском названия стран, национальностей и языков ВСЕГДА пишутся с заглавной буквы — даже в середине предложения. Это отличие от русского: «русский», «узбек» мы пишем со строчной, а Russian, Uzbek — только с заглавной.",
          uz: "Har bir davlatning millatni bildiruvchi so‘zi bor: Uzbekistan → Uzbek, Russia → Russian. Bunday so‘zlarning ko‘pi -an/-ian, -ish yoki -ese bilan tugaydi, shuning uchun ularni guruh bo‘lib yodlash qulay. Ba’zilari qisqa va o‘ziga xos: French, Kazakh, Uzbek. Ingliz tilida davlat, millat va til nomlari DOIM bosh harf bilan yoziladi — gap o‘rtasida ham. O‘zbek tilida «o‘zbek», «rus» kichik harf bilan yoziladi, inglizchada esa Uzbek, Russian faqat bosh harf bilan.",
        },
        rules: [
          { en: "-an / -ian: Russia → Russian, Korea → Korean, India → Indian, the USA → American, Germany → German.", ru: "-an / -ian: Russia → Russian, Korea → Korean, India → Indian, the USA → American, Germany → German.", uz: "-an / -ian: Russia → Russian, Korea → Korean, India → Indian, the USA → American, Germany → German." },
          { en: "-ish: Turkey → Turkish, the UK → British.", ru: "-ish: Turkey → Turkish, the UK → British (Великобритания → британец).", uz: "-ish: Turkey → Turkish, the UK → British (Buyuk Britaniya → britaniyalik)." },
          { en: "-ese: China → Chinese, Japan → Japanese.", ru: "-ese: China → Chinese, Japan → Japanese. Ударение на -ese: Chi-NESE, Japa-NESE.", uz: "-ese: China → Chinese, Japan → Japanese. Urg‘u -ese ga tushadi: Chi-NESE, Japa-NESE." },
          { en: "Special: Uzbekistan → Uzbek, Kazakhstan → Kazakh, France → French.", ru: "Особые: Uzbekistan → Uzbek, Kazakhstan → Kazakh (убираем -stan), France → French.", uz: "O‘ziga xos: Uzbekistan → Uzbek, Kazakhstan → Kazakh (-stan tushib qoladi), France → French." },
          { en: "Capital letters: I'm Uzbek. She speaks Russian. (NOT uzbek, russian)", ru: "Заглавные буквы: I'm Uzbek. She speaks Russian. (НЕ uzbek, russian)", uz: "Bosh harflar: I'm Uzbek. She speaks Russian. (uzbek, russian — XATO)" },
        ],
        pattern: "Russia → Russian · Turkey → Turkish · China → Chinese · France → French",
      },
      {
        t: "explain",
        head: { en: "from + country, be + nationality, the UK / the USA", ru: "from + страна, be + национальность, the UK / the USA", uz: "from + davlat, be + millat, the UK / the USA" },
        body: {
          en: "There are two ways to say where you are from: I'm from + country (I'm from Uzbekistan) or I'm + nationality (I'm Uzbek). After be, the nationality is an adjective, so no a/an: She's Chinese. Most countries have no “the”, but the UK and the USA do, because they are “united” groups of states. A language is not always the same word as a nationality: Americans and British people speak English, and many Indians speak Hindi.",
          ru: "Сказать, откуда вы, можно двумя способами: I'm from + страна (I'm from Uzbekistan) или I'm + национальность (I'm Uzbek). После be национальность — это прилагательное, поэтому артикль не нужен: She's Chinese. Перед большинством стран артикля нет, но у the UK и the USA он есть, потому что это «объединённые» государства (United Kingdom, United States). Язык не всегда совпадает с национальностью: американцы и британцы говорят по-английски (English), а многие индийцы — на хинди (Hindi). Слов «American language» или «Indian language» не бывает.",
          uz: "Qayerdan ekaningizni ikki usulda aytish mumkin: I'm from + davlat (I'm from Uzbekistan) yoki I'm + millat (I'm Uzbek). be dan keyin millat so‘zi sifat bo‘ladi, shuning uchun artikl kerak emas: She's Chinese. Ko‘p davlat nomlari oldida artikl yo‘q, lekin the UK va the USA oldida the bor, chunki ular «birlashgan» davlatlar (United Kingdom, United States). Til har doim millat bilan bir xil emas: amerikaliklar va britaniyaliklar ingliz tilida (English), ko‘p hindistonliklar esa hindi tilida (Hindi) gapiradi. «American language» yoki «Indian language» degan til yo‘q.",
        },
        rules: [
          { en: "I'm from + country: I'm from Kazakhstan.", ru: "I'm from + страна: I'm from Kazakhstan.", uz: "I'm from + davlat: I'm from Kazakhstan." },
          { en: "I'm + nationality, no a/an: I'm Kazakh. (NOT I'm from Kazakh.)", ru: "I'm + национальность, без артикля: I'm Kazakh. (НЕ I'm from Kazakh.)", uz: "I'm + millat, artiklsiz: I'm Kazakh. (I'm from Kazakh — XATO.)" },
          { en: "With “the”: the UK, the USA. Without: Russia, China, Turkey, Uzbekistan.", ru: "С the: the UK, the USA. Без the: Russia, China, Turkey, Uzbekistan.", uz: "the bilan: the UK, the USA. the siz: Russia, China, Turkey, Uzbekistan." },
          { en: "Language: He speaks Russian / Chinese / Turkish. Americans speak English. In India: Hindi and English.", ru: "Язык: He speaks Russian / Chinese / Turkish. Американцы говорят на English. В Индии — Hindi и English.", uz: "Til: He speaks Russian / Chinese / Turkish. Amerikaliklar English da gapiradi. Hindistonda — Hindi va English." },
          { en: "Ask: Where are you from? / What's your nationality?", ru: "Спросить: Where are you from? (Откуда ты?) / What's your nationality? (Какой ты национальности?)", uz: "So‘rash: Where are you from? (Qayerdansan?) / What's your nationality? (Millating nima?)" },
        ],
        pattern: "I'm from + country · I'm + nationality · the UK / the USA",
      },
      {
        t: "examples",
        items: [
          { en: "I'm from Uzbekistan. I'm Uzbek.", hl: "I'm Uzbek", tr: { ru: "Я из Узбекистана. Я узбек.", uz: "Men O‘zbekistondanman. Men o‘zbekman." } },
          { en: "Olga is from Russia. She's Russian.", hl: "She's Russian", tr: { ru: "Ольга из России. Она русская.", uz: "Olga Rossiyadan. U rus." } },
          { en: "Aigerim is Kazakh. She's from Almaty.", hl: "Kazakh", tr: { ru: "Айгерим — казашка. Она из Алматы.", uz: "Aygerim qozoq. U Olmaotadan." } },
          { en: "Emre is from Turkey. He speaks Turkish.", hl: "Turkish", tr: { ru: "Эмре из Турции. Он говорит по-турецки.", uz: "Emre Turkiyadan. U turk tilida gapiradi." } },
          {
            en: "Li Wei is from China. He's Chinese.", hl: "Chinese",
            tr: { ru: "Ли Вэй из Китая. Он китаец.", uz: "Li Vey Xitoydan. U xitoylik." },
            note: { en: "Stress: CHI-na, but Chi-NESE.", ru: "Ударение: CHI-na, но Chi-NESE.", uz: "Urg‘u: CHI-na, lekin Chi-NESE." },
          },
          { en: "Yuki is from Japan. She's Japanese.", hl: "Japanese", tr: { ru: "Юки из Японии. Она японка.", uz: "Yuki Yaponiyadan. U yapon." } },
          {
            en: "Tom is from the UK. He's British.", hl: "the UK",
            tr: { ru: "Том из Великобритании. Он британец.", uz: "Tom Buyuk Britaniyadan. U britaniyalik." },
            note: { en: "the UK and the USA always need the.", ru: "Перед the UK и the USA всегда нужен артикль the.", uz: "the UK va the USA oldida doim the kerak." },
          },
          { en: "Sara is from the USA. She's American.", hl: "the USA", tr: { ru: "Сара из США. Она американка.", uz: "Sara AQShdan. U amerikalik." } },
          { en: "Hans is German, and Marie is French.", hl: "French", tr: { ru: "Ханс — немец, а Мари — француженка.", uz: "Hans nemis, Mari esa fransuz." } },
          { en: "Min-jun is from Korea. He's Korean.", hl: "Korean", tr: { ru: "Мин Джун из Кореи. Он кореец.", uz: "Min Jun Koreyadan. U koreys." } },
          {
            en: "Priya is Indian. She speaks Hindi and English.", hl: "Indian",
            tr: { ru: "Прия — индианка. Она говорит на хинди и английском.", uz: "Priya hindistonlik. U hindi va ingliz tillarida gapiradi." },
            note: { en: "Indian is the nationality; Hindi is a language.", ru: "Indian — национальность, Hindi — язык.", uz: "Indian — millat, Hindi — til." },
          },
          { en: "What's your nationality?", hl: "nationality", tr: { ru: "Какой ты национальности?", uz: "Millating nima?" } },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "country", ipa: "/ˈkʌn.tri/", pos: "noun",
            def: { en: "a land with its own government, e.g. Uzbekistan, France", ru: "Страна — территория со своим правительством, например Uzbekistan, France. Множественное число: countries.", uz: "Davlat, mamlakat — o‘z hukumati bor hudud, masalan, Uzbekistan, France. Ko‘plikda: countries." },
            tr: { ru: "страна", uz: "davlat, mamlakat" },
            ex: "Uzbekistan is a beautiful country.", exTr: { ru: "Узбекистан — красивая страна.", uz: "O‘zbekiston — go‘zal mamlakat." },
          },
          {
            w: "nationality", ipa: "/ˌnæʃ.ənˈæl.ə.ti/", pos: "noun",
            def: { en: "the country you belong to, e.g. Uzbek, Russian", ru: "Национальность, гражданство — к какой стране вы относитесь: Uzbek, Russian.", uz: "Millat, fuqarolik — qaysi davlatga mansubligingiz: Uzbek, Russian." },
            tr: { ru: "национальность", uz: "millat, fuqarolik" },
            ex: "What's your nationality? — I'm Uzbek.", exTr: { ru: "Какой ты национальности? — Я узбек.", uz: "Millating nima? — O‘zbekman." },
          },
          {
            w: "language", ipa: "/ˈlæŋ.ɡwɪdʒ/", pos: "noun",
            def: { en: "the words people use to speak and write, e.g. English", ru: "Язык — слова, на которых люди говорят и пишут, например English, Uzbek.", uz: "Til — odamlar gapiradigan va yozadigan so‘zlar tizimi, masalan, English, Uzbek." },
            tr: { ru: "язык", uz: "til" },
            ex: "I speak two languages: Uzbek and Russian.", exTr: { ru: "Я говорю на двух языках: узбекском и русском.", uz: "Men ikki tilda gapiraman: o‘zbek va rus tillarida." },
          },
          {
            w: "Uzbek", ipa: "/ˈʊz.bek/", pos: "adjective, noun",
            def: { en: "from Uzbekistan; also the language", ru: "Узбекский, узбек — из Узбекистана. Также название языка. Страна: Uzbekistan.", uz: "O‘zbek — O‘zbekistondan. Til nomi ham. Davlat: Uzbekistan." },
            tr: { ru: "узбекский; узбек", uz: "o‘zbek" },
            ex: "My friends are Uzbek.", exTr: { ru: "Мои друзья — узбеки.", uz: "Do‘stlarim o‘zbeklar." },
          },
          {
            w: "Russian", ipa: "/ˈrʌʃ.ən/", pos: "adjective, noun",
            def: { en: "from Russia; also the language", ru: "Русский — из России. Также название языка. Страна: Russia.", uz: "Rus — Rossiyadan. Til nomi ham. Davlat: Russia." },
            tr: { ru: "русский", uz: "rus" },
            ex: "Anna is Russian. She's from Kazan.", exTr: { ru: "Анна русская. Она из Казани.", uz: "Anna rus. U Qozondan." },
          },
          {
            w: "Kazakh", ipa: "/kəˈzæk/", pos: "adjective, noun",
            def: { en: "from Kazakhstan; also the language", ru: "Казахский, казах — из Казахстана. Также название языка. Страна: Kazakhstan.", uz: "Qozoq — Qozog‘istondan. Til nomi ham. Davlat: Kazakhstan." },
            tr: { ru: "казахский; казах", uz: "qozoq" },
            ex: "Is Aigerim Kazakh? — Yes, she is.", exTr: { ru: "Айгерим казашка? — Да.", uz: "Aygerim qozoqmi? — Ha." },
          },
          {
            w: "Turkish", ipa: "/ˈtɜː.kɪʃ/", pos: "adjective, noun",
            def: { en: "from Turkey; also the language", ru: "Турецкий, турок — из Турции. Также название языка. Страна: Turkey.", uz: "Turk — Turkiyadan. Til nomi ham. Davlat: Turkey." },
            tr: { ru: "турецкий; турок", uz: "turk" },
            ex: "Turkish tea is very good.", exTr: { ru: "Турецкий чай очень хороший.", uz: "Turk choyi juda yaxshi." },
          },
          {
            w: "Chinese", ipa: "/ˌtʃaɪˈniːz/", pos: "adjective, noun",
            def: { en: "from China; also the language", ru: "Китайский, китаец — из Китая. Также название языка. Страна: China.", uz: "Xitoy, xitoylik — Xitoydan. Til nomi ham. Davlat: China." },
            tr: { ru: "китайский; китаец", uz: "xitoy; xitoylik" },
            ex: "Chinese is a difficult language.", exTr: { ru: "Китайский — трудный язык.", uz: "Xitoy tili — qiyin til." },
          },
          {
            w: "Japanese", ipa: "/ˌdʒæp.ənˈiːz/", pos: "adjective, noun",
            def: { en: "from Japan; also the language", ru: "Японский, японец — из Японии. Также название языка. Страна: Japan.", uz: "Yapon — Yaponiyadan. Til nomi ham. Davlat: Japan." },
            tr: { ru: "японский; японец", uz: "yapon" },
            ex: "My new phone is Japanese.", exTr: { ru: "Мой новый телефон японский.", uz: "Yangi telefonim yaponcha." },
          },
          {
            w: "British", ipa: "/ˈbrɪt.ɪʃ/", pos: "adjective",
            def: { en: "from the UK (England, Scotland, Wales, Northern Ireland)", ru: "Британский, британец — из Великобритании (the UK). Язык там — English.", uz: "Britaniyalik — Buyuk Britaniyadan (the UK). U yerdagi til — English." },
            tr: { ru: "британский", uz: "britaniyalik" },
            ex: "Our teacher is British. He's from Leeds.", exTr: { ru: "Наш учитель — британец. Он из Лидса.", uz: "Ustozimiz britaniyalik. U Lidsdan." },
          },
          {
            w: "American", ipa: "/əˈmer.ɪ.kən/", pos: "adjective",
            def: { en: "from the USA", ru: "Американский, американец — из США (the USA). Язык там — English.", uz: "Amerikalik — AQShdan (the USA). U yerdagi til — English." },
            tr: { ru: "американский", uz: "amerikalik" },
            ex: "Sara is American, from Chicago.", exTr: { ru: "Сара — американка, из Чикаго.", uz: "Sara amerikalik, Chikagodan." },
          },
          {
            w: "German", ipa: "/ˈdʒɜː.mən/", pos: "adjective, noun",
            def: { en: "from Germany; also the language", ru: "Немецкий, немец — из Германии. Также название языка. Страна: Germany.", uz: "Nemis — Germaniyadan. Til nomi ham. Davlat: Germany." },
            tr: { ru: "немецкий; немец", uz: "nemis" },
            ex: "Is your car German?", exTr: { ru: "Твоя машина немецкая?", uz: "Mashinang nemischami?" },
          },
          {
            w: "French", ipa: "/frentʃ/", pos: "adjective, noun",
            def: { en: "from France; also the language", ru: "Французский, француз — из Франции. Также название языка. Страна: France.", uz: "Fransuz — Fransiyadan. Til nomi ham. Davlat: France." },
            tr: { ru: "французский", uz: "fransuz" },
            ex: "Marie speaks French and English.", exTr: { ru: "Мари говорит по-французски и по-английски.", uz: "Mari fransuz va ingliz tillarida gapiradi." },
          },
          {
            w: "Korean", ipa: "/kəˈriː.ən/", pos: "adjective, noun",
            def: { en: "from Korea; also the language", ru: "Корейский, кореец — из Кореи. Также название языка. Страна: Korea.", uz: "Koreys — Koreyadan. Til nomi ham. Davlat: Korea." },
            tr: { ru: "корейский; кореец", uz: "koreys" },
            ex: "Korean films are very popular.", exTr: { ru: "Корейские фильмы очень популярны.", uz: "Koreys filmlari juda mashhur." },
          },
          {
            w: "Indian", ipa: "/ˈɪn.di.ən/", pos: "adjective",
            def: { en: "from India (the languages there are Hindi, English and others)", ru: "Индийский, индиец — из Индии. Это не язык: в Индии говорят на хинди, английском и других языках.", uz: "Hindistonlik — Hindistondan. Bu til emas: Hindistonda hindi, ingliz va boshqa tillarda gapirishadi." },
            tr: { ru: "индийский; индиец", uz: "hindistonlik, hind" },
            ex: "We love Indian food.", exTr: { ru: "Мы любим индийскую еду.", uz: "Biz hind taomlarini yaxshi ko‘ramiz." },
          },
        ],
      },
      {
        t: "reading", title: "An international class",
        text: "Hello from London! My name is Madina. I'm Uzbek and I'm from Samarkand. This summer I'm at a language school in the UK. My class is very international. Our teacher, Mr Smith, is British. Kenji and Yuki are from Japan. They're Japanese and they're very friendly. Emre is Turkish. He's from Istanbul. Hans is German and Claire is French. Li Na is from China, and her English is very good! Jake is American. He's from New York. Aigerim is from Kazakhstan. She's Kazakh, and her Russian is very good, too. In class we all speak English. In the café we speak English, Russian and Turkish!",
        tr: {
          ru: "Привет из Лондона! Меня зовут Мадина. Я узбечка, я из Самарканда. Этим летом я учусь в языковой школе в Великобритании. Мой класс очень интернациональный. Наш учитель, мистер Смит, — британец. Кэндзи и Юки из Японии. Они японцы, и они очень дружелюбные. Эмре — турок. Он из Стамбула. Ханс — немец, а Клэр — француженка. Ли На из Китая, и её английский очень хороший! Джейк — американец. Он из Нью-Йорка. Айгерим из Казахстана. Она казашка, и её русский тоже очень хороший. На уроках мы все говорим по-английски. А в кафе мы говорим по-английски, по-русски и по-турецки!",
          uz: "Londondan salom! Mening ismim Madina. Men o‘zbekman, Samarqanddanman. Bu yoz men Buyuk Britaniyadagi til maktabidaman. Sinfim juda xalqaro. O‘qituvchimiz janob Smit britaniyalik. Kenji va Yuki Yaponiyadan. Ular yapon va juda samimiy. Emre turk. U Istanbuldan. Hans nemis, Kler esa fransuz. Li Na Xitoydan, uning ingliz tili juda yaxshi! Jeyk amerikalik. U Nyu-Yorkdan. Aygerim Qozog‘istondan. U qozoq, rus tili ham juda yaxshi. Darsda hammamiz ingliz tilida gapiramiz. Kafeda esa ingliz, rus va turk tillarida gaplashamiz!",
        },
        note: {
          en: "Find each country and nationality in the text. Which two need “the”?",
          ru: "Найдите в тексте все страны и национальности. Перед какими странами стоит the?",
          uz: "Matndan barcha davlat va millatlarni toping. Qaysi davlatlar oldida the bor?",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I'm from Uzbek.", right: "I'm from Uzbekistan. / I'm Uzbek.",
            why: {
              en: "After from, use the country (Uzbekistan). Use the nationality (Uzbek) without from.",
              ru: "После from ставим название страны (Uzbekistan). Национальность (Uzbek) используем без from: I'm Uzbek.",
              uz: "from dan keyin davlat nomi keladi (Uzbekistan). Millat so‘zi (Uzbek) from siz ishlatiladi: I'm Uzbek.",
            },
          },
          {
            wrong: "He's from UK.", right: "He's from the UK.",
            why: {
              en: "The UK and the USA always need the.",
              ru: "Перед the UK и the USA всегда нужен артикль the.",
              uz: "the UK va the USA oldida doim the bo‘ladi.",
            },
          },
          {
            wrong: "I'm from the Russia.", right: "I'm from Russia.",
            why: {
              en: "Most countries have no the: Russia, China, Turkey, Uzbekistan.",
              ru: "Перед большинством стран артикль не нужен: Russia, China, Turkey, Uzbekistan.",
              uz: "Ko‘p davlat nomlari oldida artikl kerak emas: Russia, China, Turkey, Uzbekistan.",
            },
          },
          {
            wrong: "She speaks american.", right: "She speaks English.",
            why: {
              en: "American is a nationality, not a language. Americans speak English. And always use a capital letter.",
              ru: "American — национальность, а не язык. Американцы говорят по-английски (English). И не забывайте заглавную букву.",
              uz: "American — millat, til emas. Amerikaliklar ingliz tilida (English) gapiradi. Bosh harfni ham unutmang.",
            },
          },
          {
            wrong: "My friend is a Chinese.", right: "My friend is Chinese.",
            why: {
              en: "After be, a nationality is an adjective: no a/an. She's Chinese.",
              ru: "После be национальность — прилагательное, поэтому артикль не нужен: She's Chinese.",
              uz: "be dan keyin millat so‘zi sifat bo‘ladi, shuning uchun artikl kerak emas: She's Chinese.",
            },
          },
          {
            wrong: "I speak russian and uzbek.", right: "I speak Russian and Uzbek.",
            why: {
              en: "Languages and nationalities always start with a capital letter in English.",
              ru: "В английском языки и национальности всегда пишутся с заглавной буквы, в отличие от русского.",
              uz: "Ingliz tilida til va millat nomlari doim bosh harf bilan yoziladi, o‘zbek tilidan farqli ravishda.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-countries-e1", kind: "match",
          instr: { en: "Match the country with the nationality.", ru: "Соедините страну с национальностью.", uz: "Davlatni millat bilan moslang." },
          pairs: [
            { en: "Russia", m: { en: "Russian", ru: "Russian (русский)", uz: "Russian (rus)" } },
            { en: "Turkey", m: { en: "Turkish", ru: "Turkish (турецкий)", uz: "Turkish (turk)" } },
            { en: "China", m: { en: "Chinese", ru: "Chinese (китайский)", uz: "Chinese (xitoylik)" } },
            { en: "Japan", m: { en: "Japanese", ru: "Japanese (японский)", uz: "Japanese (yapon)" } },
            { en: "the USA", m: { en: "American", ru: "American (американский)", uz: "American (amerikalik)" } },
          ],
          hint: { en: "Think of the endings: -an, -ish, -ese.", ru: "Вспомните окончания: -an, -ish, -ese.", uz: "Qo‘shimchalarni eslang: -an, -ish, -ese." },
          why: { en: "Russia → Russian, Turkey → Turkish, China → Chinese, Japan → Japanese, the USA → American.", ru: "Страна → национальность: Russia → Russian, Turkey → Turkish, China → Chinese, Japan → Japanese, the USA → American.", uz: "Davlat → millat: Russia → Russian, Turkey → Turkish, China → Chinese, Japan → Japanese, the USA → American." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-countries-e2", kind: "mc", instr: CHOOSE,
          prompt: "Tom is from the UK. He's ___.",
          options: ["Britain", "British", "UK"], answer: 1,
          wrong: {
            0: { en: "Britain is a place (a country), not a nationality.", ru: "Britain — это страна, а не национальность.", uz: "Britain — davlat nomi, millat emas." },
            2: { en: "The UK is the country. We need the nationality.", ru: "UK — это страна. Нужна национальность.", uz: "UK — davlat. Bizga millat so‘zi kerak." },
          },
          hint: { en: "He's + nationality.", ru: "He's + национальность.", uz: "He's + millat." },
          why: { en: "The UK → British: He's British.", ru: "The UK → British: He's British — «Он британец».", uz: "The UK → British: He's British — «U britaniyalik»." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-countries-e3", kind: "fill",
          instr: { en: "Write the nationality.", ru: "Напишите национальность.", uz: "Millatni yozing." },
          prompt: "Yuki is from Japan. She's ___.", answer: ["Japanese"],
          tr: { ru: "Юки из Японии. Она японка.", uz: "Yuki Yaponiyadan. U yapon." },
          hint: { en: "Japan + -ese.", ru: "Japan + -ese.", uz: "Japan + -ese." },
          why: { en: "Japan → Japanese.", ru: "Japan → Japanese. Ударение на последний слог: Japa-NESE.", uz: "Japan → Japanese. Urg‘u oxirgi bo‘g‘inda: Japa-NESE." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-countries-e4", kind: "fill",
          instr: { en: "Write the nationality.", ru: "Напишите национальность.", uz: "Millatni yozing." },
          prompt: "Aziz is from Uzbekistan. He's ___.", answer: ["Uzbek"],
          tr: { ru: "Азиз из Узбекистана. Он узбек.", uz: "Aziz O‘zbekistondan. U o‘zbek." },
          hint: { en: "Take away -istan.", ru: "Уберите -istan.", uz: "-istan ni olib tashlang." },
          why: { en: "Uzbekistan → Uzbek: He's Uzbek.", ru: "Убираем -istan: Uzbekistan → Uzbek: He's Uzbek.", uz: "Uzbekistan → Uzbek: He's Uzbek." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-countries-e5", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Sara is from ___ USA.", answer: ["the"],
          tr: { ru: "Сара из США.", uz: "Sara AQShdan." },
          hint: { en: "The USA is special. What do we put before it?", ru: "the USA — особый случай. Что ставим перед ним?", uz: "the USA — alohida holat. Oldiga nima qo‘yamiz?" },
          why: { en: "the UK and the USA always take the: from the USA.", ru: "Перед the UK и the USA всегда the: from the USA.", uz: "the UK va the USA oldida doim the: from the USA." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-countries-e6", kind: "multi",
          instr: { en: "Choose all the countries that need “the”.", ru: "Выберите все страны, перед которыми нужен the.", uz: "Oldida the kerak bo‘lgan barcha davlatlarni tanlang." },
          prompt: "Which countries need “the”?",
          options: ["UK", "USA", "Turkey", "India", "Japan"], answer: [0, 1],
          hint: { en: "Only the “united” ones.", ru: "Только «объединённые» (United).", uz: "Faqat «birlashgan» (United) davlatlar." },
          why: { en: "the UK (United Kingdom) and the USA (United States). Turkey, India and Japan have no the.", ru: "the UK (United Kingdom) и the USA (United States). Turkey, India и Japan — без the.", uz: "the UK (United Kingdom) va the USA (United States). Turkey, India va Japan — the siz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-countries-e7", kind: "mc", instr: CHOOSE,
          prompt: "People in the USA speak ___.",
          options: ["English", "American", "USA"], answer: 0,
          wrong: {
            1: { en: "American is a nationality, not a language.", ru: "American — национальность, а не язык.", uz: "American — millat, til emas." },
          },
          hint: { en: "A language, not a nationality.", ru: "Нужен язык, а не национальность.", uz: "Bizga millat emas, til kerak." },
          why: { en: "Americans speak English.", ru: "Американцы говорят по-английски: English.", uz: "Amerikaliklar ingliz tilida gapiradi: English." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-countries-e8", kind: "mc", instr: CHOOSE,
          prompt: "Priya is from India. She's ___.",
          options: ["Indian", "Hindi", "India"], answer: 0,
          wrong: {
            1: { en: "Hindi is a language, not a nationality.", ru: "Hindi — это язык, а не национальность.", uz: "Hindi — til, millat emas." },
            2: { en: "India is the country.", ru: "India — это страна.", uz: "India — davlat nomi." },
          },
          hint: { en: "India + -n.", ru: "India + -n.", uz: "India + -n." },
          why: { en: "India → Indian. She's Indian, and she speaks Hindi.", ru: "India → Indian. She's Indian — она индианка, а говорит на Hindi.", uz: "India → Indian. She's Indian — u hindistonlik, Hindi tilida gapiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-countries-e9", kind: "fix", instr: FIX,
          sentence: "Emre is Turkey. He's from Istanbul.", at: 2, answer: ["Turkish"],
          hint: { en: "After is (without from) we need a nationality.", ru: "После is (без from) нужна национальность.", uz: "is dan keyin (from siz) millat so‘zi kerak." },
          why: { en: "Turkey is the country; the nationality is Turkish: Emre is Turkish.", ru: "Turkey — страна, национальность — Turkish: Emre is Turkish.", uz: "Turkey — davlat, millat — Turkish: Emre is Turkish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-countries-e10", kind: "fix", instr: FIX,
          sentence: "My friend is from France. She speaks France.", at: 7, answer: ["French"],
          hint: { en: "After speaks we need a language.", ru: "После speaks нужен язык.", uz: "speaks dan keyin til nomi kerak." },
          why: { en: "France is the country; the language is French: She speaks French.", ru: "France — страна, язык — French: She speaks French.", uz: "France — davlat, til — French: She speaks French." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-countries-e11", kind: "order", instr: ORDER,
          words: ["She", "is", "from", "the", "USA"],
          tr: { ru: "Она из США.", uz: "U AQShdan." },
          hint: { en: "A positive sentence (it ends with a full stop). Don't forget the.", ru: "Утвердительное предложение (в конце точка). Не забудьте the.", uz: "Darak gap (oxirida nuqta). the ni unutmang." },
          why: { en: "She is from the USA. — subject + is + from + the USA.", ru: "She is from the USA. — подлежащее + is + from + the USA.", uz: "She is from the USA. — ega + is + from + the USA." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-countries-e12", kind: "order", instr: ORDER_Q,
          words: ["What", "is", "your", "nationality"],
          tr: { ru: "Какой ты национальности?", uz: "Millating nima?" },
          hint: { en: "Question word + is + your + noun?", ru: "Вопросительное слово + is + your + существительное?", uz: "So‘roq so‘zi + is + your + ot?" },
          why: { en: "What is your nationality? — I'm Uzbek.", ru: "Вопрос о национальности: What is your nationality? — I'm Uzbek.", uz: "What is your nationality? — I'm Uzbek." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-countries-e13", kind: "mc",
          instr: { en: "Read “An international class” again and choose the correct answer.", ru: "Перечитайте текст «An international class» и выберите правильный ответ.", uz: "«An international class» matnini qayta o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Who is Kazakh?",
          options: ["Yuki", "Aigerim", "Li Na", "Claire"], answer: 1,
          hint: { en: "Find “Kazakhstan” in the text.", ru: "Найдите в тексте Kazakhstan.", uz: "Matndan Kazakhstan so‘zini toping." },
          why: { en: "Aigerim is from Kazakhstan. She's Kazakh.", ru: "Aigerim is from Kazakhstan. She's Kazakh. — Айгерим казашка.", uz: "Aigerim is from Kazakhstan. She's Kazakh. — Aygerim qozoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-countries-e14", kind: "mc",
          instr: { en: "Read the text again and choose the correct answer.", ru: "Перечитайте текст и выберите правильный ответ.", uz: "Matnni qayta o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "What language do the students speak in class?",
          options: ["English", "Russian", "Turkish"], answer: 0,
          wrong: {
            1: { en: "They speak Russian in the café, not in class.", ru: "По-русски они говорят в кафе, а не на уроке.", uz: "Rus tilida ular kafeda gaplashadi, darsda emas." },
            2: { en: "Turkish is for the café, too.", ru: "По-турецки — тоже в кафе.", uz: "Turk tili ham — kafeda." },
          },
          hint: { en: "Find the words “In class”.", ru: "Найдите слова In class.", uz: "In class so‘zlarini toping." },
          why: { en: "In class we all speak English.", ru: "In class we all speak English. — На уроках все говорят по-английски.", uz: "In class we all speak English. — Darsda hamma ingliz tilida gapiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-countries-e15", kind: "listen", instr: LISTEN,
          say: "Hello, I'm Min-jun. I'm from Korea, but I'm a student in Germany.",
          prompt: "What is Min-jun's nationality?",
          options: ["Korean", "German", "Chinese"], answer: 0,
          wrong: {
            1: { en: "He's a student in Germany, but he's from Korea.", ru: "Он учится в Германии, но он из Кореи.", uz: "U Germaniyada o‘qiydi, lekin Koreyadan." },
          },
          hint: { en: "Listen for “I'm from…”.", ru: "Слушайте фразу I'm from…", uz: "I'm from… iborasiga quloq soling." },
          why: { en: "He's from Korea, so he's Korean.", ru: "Он из Кореи (Korea), значит, он кореец — Korean.", uz: "U Koreyadan (Korea), demak, koreys — Korean." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-countries-e16", kind: "dict", instr: DICT,
          say: "Are you Russian or Kazakh?", answer: ["Are you Russian or Kazakh?"],
          hint: { en: "Five words. Two nationalities, both with capital letters.", ru: "Пять слов. Две национальности — обе с заглавной буквы.", uz: "Beshta so‘z. Ikki millat nomi — ikkalasi bosh harf bilan." },
          why: { en: "Are you Russian or Kazakh? Nationalities start with a capital letter.", ru: "Are you Russian or Kazakh? — «Ты русский или казах?» Национальности пишутся с заглавной буквы.", uz: "Are you Russian or Kazakh? — «Sen rusmisan yoki qozoqmi?» Millatlar bosh harf bilan yoziladi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Pay attention to the stress: CHI-na → Chi-NESE, ja-PAN → Japa-NESE, GER-many → GER-man.",
          ru: "Послушайте и повторите. Обратите внимание на ударение: CHI-na → Chi-NESE, ja-PAN → Japa-NESE, GER-many → GER-man.",
          uz: "Tinglang va takrorlang. Urg‘uga e’tibor bering: CHI-na → Chi-NESE, ja-PAN → Japa-NESE, GER-many → GER-man.",
        },
        lines: [
          { voice: "f", text: "I'm from Uzbekistan. I'm Uzbek.", tr: { ru: "Я из Узбекистана. Я узбечка.", uz: "Men O‘zbekistondanman. Men o‘zbekman." } },
          { voice: "m", text: "He's from China. He's Chinese.", tr: { ru: "Он из Китая. Он китаец.", uz: "U Xitoydan. U xitoylik." } },
          { voice: "f2", text: "She's from Japan. She's Japanese.", tr: { ru: "Она из Японии. Она японка.", uz: "U Yaponiyadan. U yapon." } },
          { voice: "m2", text: "They're from the USA. They're American.", tr: { ru: "Они из США. Они американцы.", uz: "Ular AQShdan. Ular amerikalik." } },
          { voice: "f", text: "We're from the UK. We're British.", tr: { ru: "Мы из Великобритании. Мы британцы.", uz: "Biz Buyuk Britaniyadanmiz. Biz britaniyalikmiz." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about you and three other people (friends, family or famous people): where they are from, their nationality and the languages they speak.",
          ru: "Напишите о себе и ещё о трёх людях (друзьях, родственниках или знаменитостях): откуда они, какой они национальности и на каких языках говорят.",
          uz: "O‘zingiz va yana uch kishi (do‘stlar, qarindoshlar yoki mashhur odamlar) haqida yozing: ular qayerdan, millati nima va qaysi tillarda gapiradi.",
        },
        tips: [
          { en: "Capital letters: Uzbek, Russian, English.", ru: "Заглавные буквы: Uzbek, Russian, English.", uz: "Bosh harflar: Uzbek, Russian, English." },
          { en: "the UK, the USA — but Russia, Turkey (no the).", ru: "the UK, the USA — но Russia, Turkey (без the).", uz: "the UK, the USA — lekin Russia, Turkey (the siz)." },
          { en: "I'm from + country, I'm + nationality.", ru: "I'm from + страна, I'm + национальность.", uz: "I'm from + davlat, I'm + millat." },
        ],
        model: "I'm Uzbek and I'm from Tashkent. I speak Uzbek, Russian and a little English. My friend Olga is Russian. She's from Moscow. My cousin Jasur is a student in Seoul, in Korea. He speaks Korean! My favourite singer is Adele. She's British, from the UK.",
        modelTr: {
          ru: "Я узбек, я из Ташкента. Я говорю по-узбекски, по-русски и немного по-английски. Моя подруга Ольга — русская. Она из Москвы. Мой двоюродный брат Жасур — студент в Сеуле, в Корее. Он говорит по-корейски! Моя любимая певица — Адель. Она британка, из Великобритании.",
          uz: "Men o‘zbekman, Toshkentdanman. O‘zbek, rus va biroz ingliz tilida gapiraman. Dugonam Olga rus. U Moskvadan. Amakivachcham Jasur Koreyadagi Seulda talaba. U koreys tilida gapiradi! Eng yoqtirgan qo‘shiqchim — Adel. U britaniyalik, Buyuk Britaniyadan.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-countries-q1", kind: "mc", instr: CHOOSE,
        prompt: "Olga is from Russia. She's ___.",
        options: ["Russian", "Russia", "Russish"], answer: 0,
        hint: { en: "Russia + -n.", ru: "Russia + -n.", uz: "Russia + -n." },
        why: { en: "Russia → Russian.", ru: "Russia → Russian: She's Russian.", uz: "Russia → Russian: She's Russian." },
      },
      {
        id: "a1-countries-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "Jake is American. He's from ___ USA.", answer: ["the"],
        tr: { ru: "Джейк — американец. Он из США.", uz: "Jeyk amerikalik. U AQShdan." },
        hint: { en: "The USA needs one small word before it.", ru: "Перед USA нужно одно маленькое слово.", uz: "USA oldida bitta kichik so‘z kerak." },
        why: { en: "from the USA — the UK and the USA always take the.", ru: "from the USA — перед the UK и the USA всегда the.", uz: "from the USA — the UK va the USA oldida doim the." },
      },
      {
        id: "a1-countries-q3", kind: "mc", instr: CHOOSE,
        prompt: "Which word is a language?",
        options: ["American", "Chinese", "British"], answer: 1,
        hint: { en: "Two of them are only nationalities.", ru: "Два слова — только национальности.", uz: "Ikkita so‘z — faqat millat nomi." },
        why: { en: "Chinese is a nationality and a language. American and British people speak English.", ru: "Chinese — и национальность, и язык. Американцы и британцы говорят по-английски.", uz: "Chinese — ham millat, ham til. Amerikaliklar va britaniyaliklar ingliz tilida gapiradi." },
      },
      {
        id: "a1-countries-q4", kind: "fix", instr: FIX,
        sentence: "I'm from Uzbek.", at: 2, answer: ["Uzbekistan"],
        hint: { en: "After from: the country.", ru: "После from — страна.", uz: "from dan keyin — davlat nomi." },
        why: { en: "I'm from Uzbekistan. (or: I'm Uzbek.)", ru: "I'm from Uzbekistan. (или: I'm Uzbek.)", uz: "I'm from Uzbekistan. (yoki: I'm Uzbek.)" },
      },
      {
        id: "a1-countries-q5", kind: "order", instr: ORDER,
        words: ["They", "are", "from", "the", "UK"],
        tr: { ru: "Они из Великобритании.", uz: "Ular Buyuk Britaniyadan." },
        hint: { en: "A positive sentence (it ends with a full stop).", ru: "Утвердительное предложение (в конце точка).", uz: "Darak gap (oxirida nuqta)." },
        why: { en: "They are from the UK.", ru: "They are from the UK. — подлежащее + are + from + the UK.", uz: "They are from the UK. — ega + are + from + the UK." },
      },
    ],
  },
  {
    id: "a1-friend", level: "a1", unit: "a1-u1", title: "This is my friend",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to introduce other people (This is…, These are…), answer “Nice to meet you”, greet people formally and informally, use Mr, Mrs and Ms, and answer “How are you?”.",
      ru: "Вы научитесь представлять других людей (This is…, These are…), отвечать на «Nice to meet you», здороваться официально и неофициально, использовать Mr, Mrs и Ms и отвечать на «How are you?».",
      uz: "Siz boshqa odamlarni tanishtirishni (This is…, These are…), «Nice to meet you» ga javob berishni, rasmiy va norasmiy salomlashishni, Mr, Mrs va Ms ni ishlatishni hamda «How are you?» ga javob berishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Introducing people", ru: "Как представить человека", uz: "Odamni qanday tanishtirish kerak" },
        body: {
          en: "To introduce one person, say This is + name or This is my + friend / sister / teacher. For two or more people, say These are… When you meet someone new, say Nice to meet you. The other person answers Nice to meet you, too. In a formal situation you can also hear Pleased to meet you. Use Nice to meet you only the first time. With people you already know, say Nice to see you.",
          ru: "Чтобы представить одного человека, говорим This is + имя или This is my + friend / sister / teacher. Для двух и более людей — These are… При знакомстве говорят Nice to meet you («Приятно познакомиться»). Второй человек отвечает Nice to meet you, too («Мне тоже»). В официальной обстановке можно услышать Pleased to meet you. Важно: при знакомстве говорят This is…, а не «He is my friend». И Nice to meet you говорят только при первой встрече — знакомым людям говорят Nice to see you («Рад тебя видеть»).",
          uz: "Bitta odamni tanishtirish uchun This is + ism yoki This is my + friend / sister / teacher deyiladi. Ikki va undan ko‘p odam uchun — These are… Tanishganda Nice to meet you («Tanishganimdan xursandman») deyiladi. Ikkinchi odam Nice to meet you, too («Men ham») deb javob beradi. Rasmiy vaziyatda Pleased to meet you ham eshitiladi. Muhim: tanishtirishda «He is my friend» emas, This is… deyiladi. Nice to meet you faqat birinchi uchrashuvda aytiladi — tanish odamlarga Nice to see you («Seni ko‘rganimdan xursandman») deyiladi.",
        },
        rules: [
          { en: "One person: This is my friend Olga. / This is Mr Karimov.", ru: "Один человек: This is my friend Olga. / This is Mr Karimov.", uz: "Bitta odam: This is my friend Olga. / This is Mr Karimov." },
          { en: "Two or more: These are my parents. / These are my classmates.", ru: "Двое и больше: These are my parents. / These are my classmates.", uz: "Ikki va undan ko‘p: These are my parents. / These are my classmates." },
          { en: "Nice to meet you. → Nice to meet you, too. (NOT Me too.)", ru: "Nice to meet you. → Nice to meet you, too. («Me too» в ответ звучит неправильно.)", uz: "Nice to meet you. → Nice to meet you, too. (Javob sifatida «Me too» noto‘g‘ri.)" },
          { en: "People you know: Nice to see you (again)!", ru: "Знакомым людям: Nice to see you (again)! — «Рад тебя (снова) видеть!»", uz: "Tanish odamlarga: Nice to see you (again)! — «Seni (yana) ko‘rganimdan xursandman!»" },
        ],
        pattern: "This is + one person · These are + two or more · Nice to meet you. — Nice to meet you, too.",
      },
      {
        t: "explain",
        head: { en: "Formal and informal greetings, Mr / Mrs / Ms", ru: "Официальные и неофициальные приветствия, Mr / Mrs / Ms", uz: "Rasmiy va norasmiy salomlashish, Mr / Mrs / Ms" },
        body: {
          en: "With friends and family we say Hi or Hello. With teachers, older people and in offices we say Good morning (before 12), Good afternoon (12 to about 6 pm) or Good evening (after 6 pm). Good night is NOT a greeting: we say it when we leave in the evening or go to bed. In formal English we use a title + surname: Mr (a man), Mrs (a married woman), Ms (any woman — the safe choice).",
          ru: "С друзьями и семьёй говорим Hi или Hello. С учителями, старшими и на работе — Good morning (до 12), Good afternoon (с 12 примерно до 6 вечера) или Good evening (после 6 вечера). Good night — это НЕ приветствие: так говорят, когда уходят вечером или ложатся спать. В официальной речи используем обращение + фамилию: Mr (мужчина), Mrs (замужняя женщина), Ms (любая женщина — самый безопасный вариант). В русском мы говорим по имени-отчеству («Иван Петрович»), а в английском — Mr Petrov, никогда не Mr Ivan.",
          uz: "Do‘stlar va oila bilan Hi yoki Hello deymiz. O‘qituvchilar, kattalar bilan va ishxonada — Good morning (soat 12 gacha), Good afternoon (12 dan taxminan kechki 6 gacha) yoki Good evening (kechki 6 dan keyin). Good night — salomlashish EMAS: uni kechqurun ketayotganda yoki uxlashga yotayotganda aytamiz. Rasmiy nutqda unvon + familiya ishlatiladi: Mr (erkak), Mrs (turmushga chiqqan ayol), Ms (har qanday ayol — eng xavfsiz variant). O‘zbek tilida «Aziz aka», «Malika opa» deymiz, ingliz tilida esa Mr Karimov deyiladi, Mr Aziz hech qachon emas.",
        },
        rules: [
          { en: "Informal: Hi! / Hello! / Hi, Tom!", ru: "Неофициально: Hi! / Hello! / Hi, Tom!", uz: "Norasmiy: Hi! / Hello! / Hi, Tom!" },
          { en: "Formal: Good morning / Good afternoon / Good evening.", ru: "Официально: Good morning (утро) / Good afternoon (день) / Good evening (вечер).", uz: "Rasmiy: Good morning (ertalab) / Good afternoon (kunduzi) / Good evening (kechqurun)." },
          { en: "Good night = goodbye at night, not hello.", ru: "Good night = «спокойной ночи», прощание вечером, а не приветствие.", uz: "Good night = «xayrli tun», kechqurun xayrlashish, salomlashish emas." },
          { en: "Mr / Mrs / Ms + SURNAME: Mr Karimov, Ms Brown. (NOT Mr Aziz)", ru: "Mr / Mrs / Ms + ФАМИЛИЯ: Mr Karimov, Ms Brown. (НЕ Mr Aziz)", uz: "Mr / Mrs / Ms + FAMILIYA: Mr Karimov, Ms Brown. (Mr Aziz — XATO)" },
          { en: "Say them: Mr /ˈmɪstə/, Mrs /ˈmɪsɪz/, Ms /mɪz/.", ru: "Произношение: Mr /ˈmɪstə/, Mrs /ˈmɪsɪz/, Ms /mɪz/.", uz: "Talaffuz: Mr /ˈmɪstə/, Mrs /ˈmɪsɪz/, Ms /mɪz/." },
        ],
        pattern: "Hi / Hello (informal) · Good morning / afternoon / evening (formal) · Mr / Mrs / Ms + surname",
      },
      {
        t: "explain",
        head: { en: "How are you?", ru: "How are you?", uz: "How are you?" },
        body: {
          en: "How are you? is a friendly greeting, not a real question about your health. Give a short, positive answer and ask the same question back: I'm fine, thanks. And you? This is polite. Be careful: don't translate the Russian word “normalno” as “normal” here — say I'm OK or Not bad.",
          ru: "How are you? — это дружеское приветствие, а не настоящий вопрос о здоровье. Отвечаем коротко и позитивно и задаём вопрос в ответ: I'm fine, thanks. And you? Так вежливо. Осторожно: «нормально» по-английски в этом ответе — не «normal». Говорите I'm OK или Not bad («неплохо»).",
          uz: "How are you? — bu do‘stona salomlashish, sog‘ligingiz haqidagi haqiqiy savol emas. Qisqa va ijobiy javob berib, xuddi shu savolni qaytarib so‘raymiz: I'm fine, thanks. And you? Bu odobli. Ehtiyot bo‘ling: «normal» so‘zi bu javobga to‘g‘ri kelmaydi (ruscha «normalno» ni so‘zma-so‘z tarjima qilmang). I'm OK yoki Not bad («yomon emas») deng.",
        },
        rules: [
          { en: "Very good: I'm very well, thank you. / Great, thanks!", ru: "Очень хорошо: I'm very well, thank you. / Great, thanks!", uz: "Juda yaxshi: I'm very well, thank you. / Great, thanks!" },
          { en: "Good: I'm fine, thanks. / I'm good, thanks.", ru: "Хорошо: I'm fine, thanks. / I'm good, thanks.", uz: "Yaxshi: I'm fine, thanks. / I'm good, thanks." },
          { en: "OK: Not bad. / I'm OK.", ru: "Нормально: Not bad. / I'm OK. (НЕ I'm normal.)", uz: "Yomon emas: Not bad. / I'm OK. (I'm normal — XATO.)" },
          { en: "Always ask back: And you? / How about you?", ru: "Всегда спрашивайте в ответ: And you? / How about you?", uz: "Doim qaytarib so‘rang: And you? / How about you?" },
        ],
        pattern: "How are you? — I'm fine, thanks. And you? — Not bad, thank you.",
      },
      {
        t: "examples",
        items: [
          { en: "This is my friend Dilnoza.", hl: "This is", tr: { ru: "Это моя подруга Дилноза.", uz: "Bu mening dugonam Dilnoza." } },
          { en: "These are my parents.", hl: "These are", tr: { ru: "Это мои родители.", uz: "Bular mening ota-onam." } },
          { en: "Nice to meet you. — Nice to meet you, too.", hl: "Nice to meet you, too", tr: { ru: "Приятно познакомиться. — Мне тоже.", uz: "Tanishganimdan xursandman. — Men ham." } },
          {
            en: "Good morning, Mr Karimov.", hl: "Mr Karimov",
            tr: { ru: "Доброе утро, господин Каримов.", uz: "Xayrli tong, janob Karimov." },
            note: { en: "Mr + surname, not first name.", ru: "Mr + фамилия, а не имя.", uz: "Mr + familiya, ism emas." },
          },
          { en: "Hello, Ms Brown. This is my mother.", hl: "Ms Brown", tr: { ru: "Здравствуйте, госпожа Браун. Это моя мама.", uz: "Assalomu alaykum, Braun xonim. Bu mening oyim." } },
          { en: "Hi, Tom! How are you? — I'm fine, thanks. And you?", hl: "And you?", tr: { ru: "Привет, Том! Как дела? — Хорошо, спасибо. А у тебя?", uz: "Salom, Tom! Qalaysan? — Yaxshi, rahmat. O‘zing-chi?" } },
          { en: "Not bad, thank you.", hl: "Not bad", tr: { ru: "Неплохо, спасибо.", uz: "Yomon emas, rahmat." } },
          { en: "Good evening, Mrs Petrova.", hl: "Good evening", tr: { ru: "Добрый вечер, госпожа Петрова.", uz: "Xayrli kech, Petrova xonim." } },
          {
            en: "Anna, this is Timur. Timur, this is Anna.", hl: "Timur, this is Anna",
            tr: { ru: "Анна, это Тимур. Тимур, это Анна.", uz: "Anna, bu Timur. Timur, bu Anna." },
            note: { en: "Introduce both people to each other.", ru: "Представьте обоих людей друг другу.", uz: "Ikkala odamni bir-biriga tanishtiring." },
          },
          {
            en: "Hi, Lola! Nice to see you again!", hl: "Nice to see you",
            tr: { ru: "Привет, Лола! Рада снова тебя видеть!", uz: "Salom, Lola! Seni yana ko‘rganimdan xursandman!" },
            note: { en: "see, not meet — we know Lola already.", ru: "see, а не meet — мы уже знаем Лолу.", uz: "meet emas, see — Lolani allaqachon taniymiz." },
          },
          { en: "Good night, Mum! See you tomorrow.", hl: "Good night", tr: { ru: "Спокойной ночи, мама! До завтра.", uz: "Xayrli tun, oyi! Ertagacha." } },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "Nice to meet you", ipa: "/ˌnaɪs tə ˈmiːt juː/", pos: "phrase",
            def: { en: "what you say when you meet someone for the first time", ru: "Что говорят при первом знакомстве: «Приятно познакомиться».", uz: "Birinchi marta tanishganda aytiladi: «Tanishganimdan xursandman»." },
            tr: { ru: "приятно познакомиться", uz: "tanishganimdan xursandman" },
            ex: "Hello, I'm Madina. Nice to meet you.", exTr: { ru: "Здравствуйте, я Мадина. Приятно познакомиться.", uz: "Salom, men Madinaman. Tanishganimdan xursandman." },
          },
          {
            w: "too", ipa: "/tuː/", pos: "adverb",
            def: { en: "also; at the end of a sentence", ru: "Тоже, также. Ставится в конце предложения: Nice to meet you, too.", uz: "Ham, shuningdek. Gap oxirida keladi: Nice to meet you, too." },
            tr: { ru: "тоже", uz: "ham" },
            ex: "I'm a student, too.", exTr: { ru: "Я тоже студент.", uz: "Men ham talabaman." },
          },
          {
            w: "Mr", ipa: "/ˈmɪs.tə/", pos: "title",
            def: { en: "a title for a man, before his surname", ru: "Обращение к мужчине, ставится перед фамилией: Mr Brown — «господин Браун».", uz: "Erkakka murojaat, familiyadan oldin qo‘yiladi: Mr Brown — «janob Braun»." },
            tr: { ru: "господин, мистер", uz: "janob" },
            ex: "Mr Saidov is our new teacher.", exTr: { ru: "Господин Саидов — наш новый учитель.", uz: "Janob Saidov — yangi o‘qituvchimiz." },
          },
          {
            w: "Mrs", ipa: "/ˈmɪs.ɪz/", pos: "title",
            def: { en: "a title for a married woman, before her surname", ru: "Обращение к замужней женщине, перед фамилией: Mrs Petrova.", uz: "Turmushga chiqqan ayolga murojaat, familiyadan oldin: Mrs Petrova." },
            tr: { ru: "госпожа (замужняя)", uz: "xonim (turmushga chiqqan)" },
            ex: "Good morning, Mrs Petrova!", exTr: { ru: "Доброе утро, госпожа Петрова!", uz: "Xayrli tong, Petrova xonim!" },
          },
          {
            w: "Ms", ipa: "/mɪz/", pos: "title",
            def: { en: "a title for any woman, married or not", ru: "Обращение к любой женщине, замужней или нет. Самый безопасный вариант, если вы не знаете.", uz: "Har qanday ayolga murojaat, turmushga chiqqan yoki chiqmagan. Bilmasangiz — eng xavfsiz variant." },
            tr: { ru: "госпожа", uz: "xonim" },
            ex: "Ms Brown is from London.", exTr: { ru: "Госпожа Браун из Лондона.", uz: "Braun xonim Londondan." },
          },
          {
            w: "fine", ipa: "/faɪn/", pos: "adjective",
            def: { en: "well, OK, healthy", ru: "Хорошо, в порядке. I'm fine = У меня всё хорошо.", uz: "Yaxshi, joyida. I'm fine = Yaxshiman." },
            tr: { ru: "хорошо, в порядке", uz: "yaxshi" },
            ex: "I'm fine, thanks. And you?", exTr: { ru: "Хорошо, спасибо. А у тебя?", uz: "Yaxshi, rahmat. O‘zing-chi?" },
          },
          {
            w: "not bad", ipa: "/ˌnɒt ˈbæd/", pos: "phrase",
            def: { en: "OK, quite good", ru: "Неплохо, нормально. Хороший ответ на How are you?", uz: "Yomon emas, durust. How are you? ga yaxshi javob." },
            tr: { ru: "неплохо", uz: "yomon emas" },
            ex: "How are you? — Not bad, thanks.", exTr: { ru: "Как дела? — Неплохо, спасибо.", uz: "Qalaysan? — Yomon emas, rahmat." },
          },
          {
            w: "good afternoon", ipa: "/ɡʊd ˌɑːf.təˈnuːn/", pos: "phrase",
            def: { en: "a formal hello from 12 o'clock to about 6 pm", ru: "Официальное приветствие примерно с 12 до 6 вечера: «Добрый день».", uz: "Soat 12 dan taxminan kechki 6 gacha rasmiy salomlashish: «Xayrli kun»." },
            tr: { ru: "добрый день", uz: "xayrli kun" },
            ex: "Good afternoon, Mr Green.", exTr: { ru: "Добрый день, господин Грин.", uz: "Xayrli kun, janob Grin." },
          },
          {
            w: "good evening", ipa: "/ɡʊd ˈiːv.nɪŋ/", pos: "phrase",
            def: { en: "a formal hello after about 6 pm", ru: "Официальное приветствие после 6 вечера: «Добрый вечер».", uz: "Kechki 6 dan keyin rasmiy salomlashish: «Xayrli kech»." },
            tr: { ru: "добрый вечер", uz: "xayrli kech" },
            ex: "Good evening! Welcome to our home.", exTr: { ru: "Добрый вечер! Добро пожаловать к нам домой.", uz: "Xayrli kech! Uyimizga xush kelibsiz." },
          },
          {
            w: "colleague", ipa: "/ˈkɒl.iːɡ/", pos: "noun",
            def: { en: "a person you work with", ru: "Коллега — человек, с которым вы работаете.", uz: "Hamkasb — siz bilan birga ishlaydigan odam." },
            tr: { ru: "коллега", uz: "hamkasb" },
            ex: "This is my colleague, Mrs Rahimova.", exTr: { ru: "Это моя коллега, госпожа Рахимова.", uz: "Bu mening hamkasbim, Rahimova xonim." },
          },
          {
            w: "neighbour", ipa: "/ˈneɪ.bə/", pos: "noun",
            def: { en: "a person who lives next to you", ru: "Сосед — человек, который живёт рядом с вами.", uz: "Qo‘shni — yoningizda yashaydigan odam." },
            tr: { ru: "сосед", uz: "qo‘shni" },
            ex: "Our neighbours are very kind.", exTr: { ru: "Наши соседи очень добрые.", uz: "Qo‘shnilarimiz juda mehribon." },
          },
          {
            w: "cousin", ipa: "/ˈkʌz.ən/", pos: "noun",
            def: { en: "the child of your aunt or uncle", ru: "Двоюродный брат или сестра — ребёнок вашей тёти или дяди. Одно слово для мальчика и девочки.", uz: "Amakivachcha, xolavachcha, tog‘avachcha — xola, amma, amaki yoki tog‘aning farzandi. O‘g‘il va qiz uchun bitta so‘z." },
            tr: { ru: "двоюродный брат / сестра", uz: "amakivachcha, xolavachcha" },
            ex: "This is my cousin Jasur.", exTr: { ru: "Это мой двоюродный брат Жасур.", uz: "Bu mening amakivachcham Jasur." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Tom", voice: "m", text: "Hi, Madina! How are you?", tr: { ru: "Привет, Мадина! Как дела?", uz: "Salom, Madina! Qalaysan?" } },
          { who: "Madina", voice: "f", text: "I'm fine, thanks. And you?", tr: { ru: "Хорошо, спасибо. А у тебя?", uz: "Yaxshi, rahmat. O‘zing-chi?" } },
          { who: "Tom", voice: "m", text: "Not bad, thank you.", tr: { ru: "Неплохо, спасибо.", uz: "Yomon emas, rahmat." } },
          { who: "Madina", voice: "f", text: "Tom, this is my friend Olga. She's from Moscow. Olga, this is Tom. He's my classmate.", tr: { ru: "Том, это моя подруга Ольга. Она из Москвы. Ольга, это Том. Он мой одноклассник.", uz: "Tom, bu dugonam Olga. U Moskvadan. Olga, bu Tom. U mening sinfdoshim." } },
          { who: "Olga", voice: "f2", text: "Hi, Tom. Nice to meet you.", tr: { ru: "Привет, Том. Приятно познакомиться.", uz: "Salom, Tom. Tanishganimdan xursandman." } },
          { who: "Tom", voice: "m", text: "Nice to meet you, too. Oh, and this is my teacher, Mr Green.", tr: { ru: "Мне тоже. О, а это мой учитель, мистер Грин.", uz: "Men ham. Aytgancha, bu mening o‘qituvchim, janob Grin." } },
          { who: "Mr Green", voice: "m2", text: "Good afternoon. Nice to meet you both.", tr: { ru: "Добрый день. Рад познакомиться с вами обеими.", uz: "Xayrli kun. Ikkalangiz bilan tanishganimdan xursandman." } },
          { who: "Olga", voice: "f2", text: "Good afternoon, Mr Green. Nice to meet you, too.", tr: { ru: "Добрый день, мистер Грин. Нам тоже приятно.", uz: "Xayrli kun, janob Grin. Biz ham xursandmiz." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "He is my friend Aziz. (introducing)", right: "This is my friend Aziz.",
            why: {
              en: "When you introduce someone, start with This is…, not He is / She is.",
              ru: "Когда вы представляете человека, начинайте с This is…, а не He is / She is.",
              uz: "Odamni tanishtirganda This is… bilan boshlang, He is / She is bilan emas.",
            },
          },
          {
            wrong: "Nice to meet you. — Me too.", right: "Nice to meet you. — Nice to meet you, too.",
            why: {
              en: "Repeat the phrase and add too. “Me too” here sounds strange.",
              ru: "Повторите фразу и добавьте too. «Me too» здесь звучит странно — получается «мне тоже приятно познакомиться с собой».",
              uz: "Iborani takrorlab, oxiriga too qo‘shing. Bu yerda «Me too» g‘alati eshitiladi.",
            },
          },
          {
            wrong: "Good morning, Mr Aziz.", right: "Good morning, Mr Karimov.",
            why: {
              en: "Mr, Mrs and Ms go with the surname, not the first name.",
              ru: "Mr, Mrs и Ms ставятся перед фамилией, а не перед именем. Вместо «Азиз ака» или «Азиз Каримович» — Mr Karimov.",
              uz: "Mr, Mrs va Ms familiya bilan ishlatiladi, ism bilan emas. «Aziz aka» o‘rniga — Mr Karimov.",
            },
          },
          {
            wrong: "How are you? — I'm normal.", right: "How are you? — I'm OK. / Not bad, thanks.",
            why: {
              en: "“I'm normal” is not an answer to How are you? Say I'm OK, Not bad or I'm fine.",
              ru: "«Нормально» здесь — не «normal». I'm normal значит «я нормальный (не странный)». Говорите I'm OK, Not bad или I'm fine.",
              uz: "«I'm normal» — How are you? ga javob emas, u «men g‘alati emasman» degan ma’noni beradi. I'm OK, Not bad yoki I'm fine deng.",
            },
          },
          {
            wrong: "Good night! (meeting a neighbour at 8 pm)", right: "Good evening!",
            why: {
              en: "Good night is only for goodbye or bedtime. To say hello in the evening, use Good evening.",
              ru: "Good night — только прощание или «спокойной ночи». Здороваться вечером нужно Good evening.",
              uz: "Good night — faqat xayrlashish yoki «xayrli tun». Kechqurun salomlashish uchun Good evening deyiladi.",
            },
          },
          {
            wrong: "This are my parents.", right: "These are my parents.",
            why: {
              en: "For two or more people use These are.",
              ru: "Для двух и более людей используем These are: These are my parents.",
              uz: "Ikki va undan ko‘p odam uchun These are ishlatiladi: These are my parents.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-friend-e1", kind: "match",
          instr: { en: "Match the greeting with when we use it.", ru: "Соедините приветствие с ситуацией, когда его используют.", uz: "Salomlashishni u qachon ishlatilishi bilan moslang." },
          pairs: [
            { en: "Good morning", m: { en: "formal, before 12 o'clock", ru: "официально, до 12 часов", uz: "rasmiy, soat 12 gacha" } },
            { en: "Good afternoon", m: { en: "formal, from 12 to about 6 pm", ru: "официально, с 12 до 6 вечера", uz: "rasmiy, soat 12 dan kechki 6 gacha" } },
            { en: "Good evening", m: { en: "formal, after 6 pm", ru: "официально, после 6 вечера", uz: "rasmiy, kechki 6 dan keyin" } },
            { en: "Good night", m: { en: "goodbye at night / going to bed", ru: "прощание вечером / перед сном", uz: "kechqurun xayrlashish / uxlashdan oldin" } },
            { en: "Hi", m: { en: "informal hello to friends", ru: "неофициальное «привет» друзьям", uz: "do‘stlarga norasmiy «salom»" } },
          ],
          hint: { en: "Good night is not a hello.", ru: "Good night — не приветствие.", uz: "Good night — salomlashish emas." },
          why: { en: "morning → before 12, afternoon → 12–6, evening → after 6, Good night → goodbye at night, Hi → friends.", ru: "Утро → до 12, день → 12–6, вечер → после 6, Good night → прощание на ночь, Hi → друзьям.", uz: "Ertalab → 12 gacha, kunduzi → 12–6, kechqurun → 6 dan keyin, Good night → tungi xayrlashuv, Hi → do‘stlarga." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-friend-e2", kind: "mc",
          instr: { en: "Choose the best reply.", ru: "Выберите лучший ответ.", uz: "Eng yaxshi javobni tanlang." },
          prompt: "Nice to meet you.",
          options: ["Nice to meet you, too.", "Me too.", "Yes, I am.", "Good night."], answer: 0,
          wrong: {
            1: { en: "“Me too” sounds strange here. Repeat the phrase + too.", ru: "«Me too» здесь звучит странно. Повторите фразу + too.", uz: "«Me too» bu yerda g‘alati. Iborani takrorlang + too." },
            2: { en: "This is not a Yes/No question.", ru: "Это не вопрос, на него не отвечают Yes, I am.", uz: "Bu savol emas, unga Yes, I am deb javob berilmaydi." },
          },
          hint: { en: "Repeat the phrase and add one word.", ru: "Повторите фразу и добавьте одно слово.", uz: "Iborani takrorlang va bitta so‘z qo‘shing." },
          why: { en: "Nice to meet you. — Nice to meet you, too.", ru: "Nice to meet you. — Nice to meet you, too. («Мне тоже приятно».)", uz: "Nice to meet you. — Nice to meet you, too. («Men ham xursandman».)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-friend-e3", kind: "mc",
          instr: { en: "Choose the best reply.", ru: "Выберите лучший ответ.", uz: "Eng yaxshi javobni tanlang." },
          prompt: "Hi, Dilnoza! How are you?",
          options: ["I'm fine, thanks. And you?", "I'm sixteen.", "I'm from Tashkent.", "I'm normal."], answer: 0,
          wrong: {
            1: { en: "That answers How old are you?", ru: "Это ответ на How old are you?", uz: "Bu How old are you? ga javob." },
            2: { en: "That answers Where are you from?", ru: "Это ответ на Where are you from?", uz: "Bu Where are you from? ga javob." },
            3: { en: "“I'm normal” means you are not strange. Say I'm OK or Not bad.", ru: "«I'm normal» значит «я нормальный, не странный». Скажите I'm OK или Not bad.", uz: "«I'm normal» — «men g‘alati emasman» degani. I'm OK yoki Not bad deng." },
          },
          hint: { en: "A short positive answer + a question back.", ru: "Короткий позитивный ответ + вопрос в ответ.", uz: "Qisqa ijobiy javob + qaytarib so‘rash." },
          why: { en: "How are you? — I'm fine, thanks. And you?", ru: "How are you? — I'm fine, thanks. And you? — «Хорошо, спасибо. А ты?»", uz: "How are you? — I'm fine, thanks. And you? — «Yaxshi, rahmat. O‘zing-chi?»" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-friend-e4", kind: "fill",
          instr: { en: "Write this or these.", ru: "Впишите this или these.", uz: "this yoki these ni yozing." },
          prompt: "Aziz, ___ is my sister, Lola.", answer: ["this"],
          tr: { ru: "Азиз, это моя сестра Лола.", uz: "Aziz, bu mening singlim Lola." },
          hint: { en: "One person.", ru: "Один человек.", uz: "Bitta odam." },
          why: { en: "For one person: This is my sister.", ru: "Для одного человека: This is my sister.", uz: "Bitta odam uchun: This is my sister." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-friend-e5", kind: "fill",
          instr: { en: "Write this or these.", ru: "Впишите this или these.", uz: "this yoki these ni yozing." },
          prompt: "Mum, Dad, ___ are my friends, Tom and Sara.", answer: ["these"],
          tr: { ru: "Мама, папа, это мои друзья, Том и Сара.", uz: "Oyi, dada, bular mening do‘stlarim Tom va Sara." },
          hint: { en: "Two people + are.", ru: "Два человека + are.", uz: "Ikki odam + are." },
          why: { en: "For two or more people: These are my friends.", ru: "Для двух и более людей: These are my friends.", uz: "Ikki va undan ko‘p odam uchun: These are my friends." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-friend-e6", kind: "mc", instr: CHOOSE,
          prompt: "Your new teacher is a woman. You don't know if she is married. “Good morning, ___ Brown.”",
          options: ["Mr", "Mrs", "Ms"], answer: 2,
          wrong: {
            0: { en: "Mr is for a man.", ru: "Mr — для мужчины.", uz: "Mr — erkak uchun." },
            1: { en: "Mrs is for a married woman, and you don't know that.", ru: "Mrs — для замужней женщины, а вы этого не знаете.", uz: "Mrs — turmushga chiqqan ayol uchun, siz esa buni bilmaysiz." },
          },
          hint: { en: "Which title is for any woman?", ru: "Какое обращение подходит любой женщине?", uz: "Qaysi murojaat har qanday ayolga mos?" },
          why: { en: "Ms is for any woman, married or not — the safe choice.", ru: "Ms подходит любой женщине, замужней или нет, — самый безопасный вариант.", uz: "Ms har qanday ayolga mos — turmushga chiqqan yoki yo‘q. Eng xavfsiz variant." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-friend-e7", kind: "mc", instr: CHOOSE,
          prompt: "Your teacher's name is Akmal Rahimov. Say hello politely.",
          options: ["Good morning, Mr Rahimov.", "Good morning, Mr Akmal.", "Good morning, Mrs Rahimov.", "Hey, Rahimov!"], answer: 0,
          wrong: {
            1: { en: "Mr goes with the surname (Rahimov), not the first name.", ru: "Mr ставится перед фамилией (Rahimov), а не перед именем.", uz: "Mr familiya (Rahimov) bilan ishlatiladi, ism bilan emas." },
            2: { en: "Mrs is for a woman.", ru: "Mrs — для женщины.", uz: "Mrs — ayol uchun." },
            3: { en: "Hey is very informal, and the title is missing.", ru: "Hey — очень неофициально, и нет обращения Mr.", uz: "Hey — juda norasmiy, Mr murojaati ham yo‘q." },
          },
          hint: { en: "Title + surname.", ru: "Обращение + фамилия.", uz: "Murojaat + familiya." },
          why: { en: "Good morning, Mr Rahimov. — Mr + surname.", ru: "Good morning, Mr Rahimov. — Mr + фамилия.", uz: "Good morning, Mr Rahimov. — Mr + familiya." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-friend-e8", kind: "mc", instr: CHOOSE,
          prompt: "It's 7 pm. You meet your friend's father, Mr Saidov. What do you say?",
          options: ["Good evening, Mr Saidov.", "Good night, Mr Saidov.", "Hey, Saidov!"], answer: 0,
          wrong: {
            1: { en: "Good night is for goodbye, not hello.", ru: "Good night — прощание, а не приветствие.", uz: "Good night — xayrlashish, salomlashish emas." },
            2: { en: "Too informal for an older person.", ru: "Слишком неофициально для старшего человека.", uz: "Katta yoshdagi odam uchun juda norasmiy." },
          },
          hint: { en: "Evening + formal.", ru: "Вечер + официально.", uz: "Kechqurun + rasmiy." },
          why: { en: "After 6 pm, a formal hello is Good evening + Mr + surname.", ru: "После 6 вечера официально здороваются так: Good evening + Mr + фамилия.", uz: "Kechki 6 dan keyin rasmiy salom: Good evening + Mr + familiya." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-friend-e9", kind: "multi",
          instr: { en: "Choose all the formal greetings.", ru: "Выберите все официальные приветствия.", uz: "Barcha rasmiy salomlashishlarni tanlang." },
          prompt: "You meet the director of your school. Which greetings are good?",
          options: ["Good morning.", "Hey!", "Good afternoon.", "Hi, guys!", "Good evening."], answer: [0, 2, 4],
          hint: { en: "Good + time of day.", ru: "Good + время суток.", uz: "Good + kun vaqti." },
          why: { en: "Good morning / afternoon / evening are formal. Hey! and Hi, guys! are for friends.", ru: "Good morning / afternoon / evening — официальные. Hey! и Hi, guys! — для друзей.", uz: "Good morning / afternoon / evening — rasmiy. Hey! va Hi, guys! — do‘stlar uchun." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-friend-e10", kind: "fix", instr: FIX,
          sentence: "Nice to meet you, to.", at: 4, answer: ["too"],
          hint: { en: "Which word means “also”?", ru: "Какое слово значит «тоже»?", uz: "Qaysi so‘z «ham» degan ma’noni beradi?" },
          why: { en: "too (= also) has two o's: Nice to meet you, too.", ru: "too («тоже») пишется с двумя o: Nice to meet you, too. А to — это предлог.", uz: "too («ham») ikkita o bilan yoziladi: Nice to meet you, too. to esa — predlog." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-friend-e11", kind: "fix", instr: FIX,
          sentence: "This are my parents.", at: 0, answer: ["These"],
          hint: { en: "Parents = two people.", ru: "Parents — это два человека.", uz: "Parents — ikki kishi." },
          why: { en: "For two people: These are my parents.", ru: "Для двух людей: These are my parents.", uz: "Ikki kishi uchun: These are my parents." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-friend-e12", kind: "order", instr: ORDER,
          words: ["Nice", "to", "meet", "you", "too"], extra: ["me"],
          tr: { ru: "Мне тоже приятно познакомиться.", uz: "Men ham tanishganimdan xursandman." },
          hint: { en: "Reply to “Nice to meet you.” One word is extra.", ru: "Ответ на «Nice to meet you.» Одно слово лишнее.", uz: "«Nice to meet you.» ga javob. Bitta so‘z ortiqcha." },
          why: { en: "Nice to meet you, too. — too goes at the end.", ru: "Nice to meet you, too. — too стоит в конце.", uz: "Nice to meet you, too. — too oxirida turadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-friend-e13", kind: "order", instr: ORDER_Q,
          words: ["How", "is", "your", "mother"],
          tr: { ru: "Как поживает твоя мама?", uz: "Oying qalaylar?" },
          hint: { en: "How + is + subject?", ru: "How + is + подлежащее?", uz: "How + is + ega?" },
          why: { en: "How is your mother? — She's fine, thanks.", ru: "How + is + подлежащее: How is your mother? — She's fine, thanks.", uz: "How is your mother? — She's fine, thanks." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-friend-e14", kind: "listen", instr: LISTEN,
          say: "Good evening, Mrs Ahmedova. This is my friend Sara. She's from London.",
          prompt: "Who is Sara?",
          options: ["the speaker's friend", "the speaker's teacher", "the speaker's sister"], answer: 0,
          hint: { en: "Listen for “This is my…”.", ru: "Слушайте фразу This is my…", uz: "This is my… iborasiga quloq soling." },
          why: { en: "This is my friend Sara.", ru: "This is my friend Sara. — Сара — подруга говорящего.", uz: "This is my friend Sara. — Sara gapiruvchining dugonasi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-friend-e15", kind: "listen", instr: LISTEN,
          say: "Hi, Anna! How are you? — Not bad, thanks. And you?",
          prompt: "How is Anna?",
          options: ["She's OK.", "She's very ill.", "She's very sad."], answer: 0,
          hint: { en: "What does “not bad” mean?", ru: "Что значит not bad?", uz: "not bad nimani anglatadi?" },
          why: { en: "Not bad = OK, quite good.", ru: "Not bad = неплохо, нормально.", uz: "Not bad = yomon emas, durust." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-friend-e16", kind: "dict", instr: DICT,
          say: "Nice to meet you, too.", answer: ["Nice to meet you, too.", "Nice to meet you too."],
          hint: { en: "Five words. The last one means “also”.", ru: "Пять слов. Последнее значит «тоже».", uz: "Beshta so‘z. Oxirgisi «ham» degan ma’noni beradi." },
          why: { en: "Nice to meet you, too. — too with two o's.", ru: "Nice to meet you, too. — too пишется с двумя o.", uz: "Nice to meet you, too. — too ikkita o bilan yoziladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-friend-e17", kind: "mc",
          instr: { en: "Read the dialogue again and choose the correct answer.", ru: "Перечитайте диалог и выберите правильный ответ.", uz: "Dialogni qayta o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Who is Mr Green?",
          options: ["Tom's teacher", "Olga's father", "Madina's classmate"], answer: 0,
          wrong: {
            2: { en: "Tom is Madina's classmate.", ru: "Одноклассник Мадины — Том.", uz: "Madinaning sinfdoshi — Tom." },
          },
          hint: { en: "Find “this is my teacher”.", ru: "Найдите фразу this is my teacher.", uz: "this is my teacher iborasini toping." },
          why: { en: "Tom says: this is my teacher, Mr Green.", ru: "Том говорит: this is my teacher, Mr Green.", uz: "Tom aytadi: this is my teacher, Mr Green." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "You meet your teacher, Mr Brown, with your friend Aziz. Read the part “You” aloud: greet the teacher, answer “How are you?” and introduce Aziz.",
          ru: "Вы встречаете своего учителя, мистера Брауна, вместе с другом Азизом. Прочитайте вслух реплики «You»: поздоровайтесь, ответьте на «How are you?» и представьте Азиза.",
          uz: "Siz do‘stingiz Aziz bilan o‘qituvchingiz janob Braunni uchratdingiz. «You» qismini ovoz chiqarib o‘qing: salomlashing, «How are you?» ga javob bering va Azizni tanishtiring.",
        },
        lines: [
          { who: "Mr Brown", voice: "m2", text: "Good morning!", tr: { ru: "Доброе утро!", uz: "Xayrli tong!" } },
          { who: "You", voice: "f", text: "Good morning, Mr Brown. How are you?", tr: { ru: "Доброе утро, мистер Браун. Как у вас дела?", uz: "Xayrli tong, janob Braun. Qalaysiz?" } },
          { who: "Mr Brown", voice: "m2", text: "I'm very well, thank you. And you?", tr: { ru: "Очень хорошо, спасибо. А у тебя?", uz: "Juda yaxshi, rahmat. O‘zing-chi?" } },
          { who: "You", voice: "f", text: "I'm fine, thanks. Mr Brown, this is my friend Aziz.", tr: { ru: "Хорошо, спасибо. Мистер Браун, это мой друг Азиз.", uz: "Yaxshi, rahmat. Janob Braun, bu mening do‘stim Aziz." } },
          { who: "Mr Brown", voice: "m2", text: "Nice to meet you, Aziz.", tr: { ru: "Приятно познакомиться, Азиз.", uz: "Tanishganimdan xursandman, Aziz." } },
          { who: "Aziz", voice: "m", text: "Nice to meet you, too.", tr: { ru: "Мне тоже приятно.", uz: "Men ham xursandman." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write a short message to your English teacher. Introduce two people: a friend and a family member (This is… / These are…). Say where they are from and one more thing about them.",
          ru: "Напишите короткое сообщение своему учителю английского. Представьте двух людей: друга и члена семьи (This is… / These are…). Скажите, откуда они, и ещё одну вещь о каждом.",
          uz: "Ingliz tili o‘qituvchingizga qisqa xabar yozing. Ikki kishini tanishtiring: do‘stingiz va oila a’zongiz (This is… / These are…). Ular qayerdan ekanini va har biri haqida yana bitta narsani yozing.",
        },
        tips: [
          { en: "Start politely: Dear Ms… / Dear Mr… + surname.", ru: "Начните вежливо: Dear Ms… / Dear Mr… + фамилия.", uz: "Odob bilan boshlang: Dear Ms… / Dear Mr… + familiya." },
          { en: "One person: This is… Two people: These are…", ru: "Один человек: This is… Двое: These are…", uz: "Bitta odam: This is… Ikki odam: These are…" },
        ],
        model: "Dear Ms Brown, this is my friend Kamola. She's from Bukhara and she's a student at my school. She's very kind. And these are my grandparents, Malika and Rustam. They're from Khiva. My grandfather is a doctor. Nice to meet you! Best wishes, Lola",
        modelTr: {
          ru: "Уважаемая госпожа Браун, это моя подруга Камола. Она из Бухары и учится в моей школе. Она очень добрая. А это мои бабушка и дедушка, Малика и Рустам. Они из Хивы. Мой дедушка — врач. Приятно познакомиться! С наилучшими пожеланиями, Лола",
          uz: "Hurmatli Braun xonim, bu mening dugonam Kamola. U Buxorodan, mening maktabimda o‘qiydi. U juda mehribon. Bular esa buvim va buvam, Malika va Rustam. Ular Xivadan. Buvam shifokor. Tanishganimdan xursandman! Eng yaxshi tilaklar bilan, Lola",
        },
      },
    ],
    quiz: [
      {
        id: "a1-friend-q1", kind: "mc",
        instr: { en: "Choose the best reply.", ru: "Выберите лучший ответ.", uz: "Eng yaxshi javobni tanlang." },
        prompt: "Olga, this is Timur. — Hi, Timur. Nice to meet you. — ___",
        options: ["Nice to meet you, too.", "Me too.", "Yes, I am.", "Good night."], answer: 0,
        hint: { en: "Repeat the phrase + too.", ru: "Повторите фразу + too.", uz: "Iborani takrorlang + too." },
        why: { en: "The reply is Nice to meet you, too.", ru: "Ответ: Nice to meet you, too.", uz: "Javob: Nice to meet you, too." },
      },
      {
        id: "a1-friend-q2", kind: "fill",
        instr: { en: "It's 8 pm. Write the missing word.", ru: "Сейчас 8 вечера. Впишите пропущенное слово.", uz: "Hozir kechki soat 8. Tushib qolgan so‘zni yozing." },
        prompt: "Good ___, Mr Karimov. How are you?", answer: ["evening"],
        tr: { ru: "Добрый вечер, господин Каримов. Как поживаете?", uz: "Xayrli kech, janob Karimov. Qalaysiz?" },
        hint: { en: "8 pm is not night-time goodbye. It's a hello.", ru: "Это приветствие в 8 вечера, а не прощание.", uz: "Bu kechki 8 dagi salomlashish, xayrlashish emas." },
        why: { en: "After 6 pm we say hello with Good evening.", ru: "После 6 вечера здороваются Good evening.", uz: "Kechki 6 dan keyin Good evening deb salomlashiladi." },
      },
      {
        id: "a1-friend-q3", kind: "mc", instr: CHOOSE,
        prompt: "Which title is good for ANY woman, married or not?",
        options: ["Mr", "Mrs", "Ms"], answer: 2,
        hint: { en: "/mɪz/", ru: "Произносится /mɪz/.", uz: "/mɪz/ deb o‘qiladi." },
        why: { en: "Ms is for any woman. Mrs is for a married woman, Mr for a man.", ru: "Ms — для любой женщины. Mrs — для замужней, Mr — для мужчины.", uz: "Ms — har qanday ayol uchun. Mrs — turmushga chiqqan ayol, Mr — erkak uchun." },
      },
      {
        id: "a1-friend-q4", kind: "fill",
        instr: { en: "Write this or these.", ru: "Впишите this или these.", uz: "this yoki these ni yozing." },
        prompt: "___ are my brothers, Aziz and Timur.", answer: ["These"],
        tr: { ru: "Это мои братья, Азиз и Тимур.", uz: "Bular mening akalarim, Aziz va Timur." },
        hint: { en: "Two people.", ru: "Два человека.", uz: "Ikki kishi." },
        why: { en: "Two people → These are…", ru: "Два человека → These are…", uz: "Ikki kishi → These are…" },
      },
      {
        id: "a1-friend-q5", kind: "mc",
        instr: { en: "Choose the best reply.", ru: "Выберите лучший ответ.", uz: "Eng yaxshi javobni tanlang." },
        prompt: "Good morning, Lola. How are you?",
        options: ["Very well, thank you. And you?", "I'm a teacher.", "I'm normal.", "Nice to meet you, too."], answer: 0,
        hint: { en: "Answer + ask back.", ru: "Ответьте и спросите в ответ.", uz: "Javob bering va qaytarib so‘rang." },
        why: { en: "Very well, thank you. And you? — a polite answer to How are you?", ru: "Very well, thank you. And you? — вежливый ответ на How are you?", uz: "Very well, thank you. And you? — How are you? ga odobli javob." },
      },
    ],
  },
  {
    id: "a1-q-words", level: "a1", unit: "a1-u1", title: "Question words",
    mins: 20, skills: ["grammar", "speaking", "listening"],
    goal: {
      en: "You will be able to use ten question words (what, where, who, when, how, how old, how many, why, which, whose) with to be, put the words in the right order and answer these questions.",
      ru: "Вы научитесь использовать десять вопросительных слов (what, where, who, when, how, how old, how many, why, which, whose) с глаголом to be, ставить слова в правильном порядке и отвечать на такие вопросы.",
      uz: "Siz o‘nta so‘roq so‘zini (what, where, who, when, how, how old, how many, why, which, whose) to be bilan ishlatishni, so‘zlarni to‘g‘ri tartibda qo‘yishni va bunday savollarga javob berishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Ten question words", ru: "Десять вопросительных слов", uz: "O‘nta so‘roq so‘zi" },
        body: {
          en: "Question words ask for information, not Yes or No. Each word asks about one thing: a place, a person, a time and so on. Learn them with an answer, so you remember what each one asks about.",
          ru: "Вопросительные слова спрашивают о конкретной информации, а не «да» или «нет». Каждое слово спрашивает об одном: о месте, человеке, времени и т. д. Учите их вместе с примером ответа — так легче запомнить, о чём спрашивает каждое слово.",
          uz: "So‘roq so‘zlari «ha» yoki «yo‘q» emas, aniq ma’lumot so‘raydi. Har bir so‘z bitta narsa haqida so‘raydi: joy, odam, vaqt va hokazo. Ularni javob misoli bilan birga yodlang — shunda har bir so‘z nima haqida so‘rashini eslab qolish oson bo‘ladi.",
        },
        rules: [
          { en: "what = thing / information: What's your name? · where = place: Where's the bank?", ru: "what — что, какой (вещь, информация): What's your name? · where — где, куда (место): Where's the bank?", uz: "what — nima, qanday (narsa, ma’lumot): What's your name? · where — qayerda (joy): Where's the bank?" },
          { en: "who = person: Who's that? · when = time: When is your birthday?", ru: "who — кто (человек): Who's that? · when — когда (время): When is your birthday?", uz: "who — kim (odam): Who's that? · when — qachon (vaqt): When is your birthday?" },
          { en: "how = in what way / condition: How are you? · how old = age: How old is she?", ru: "how — как (способ, состояние): How are you? · how old — сколько лет (возраст): How old is she?", uz: "how — qanday (usul, holat): How are you? · how old — necha yosh (yosh): How old is she?" },
          { en: "how many = number, + plural noun: How many students are in your class?", ru: "how many — сколько (количество), + существительное во множественном числе: How many students are in your class?", uz: "how many — nechta (son), + ko‘plikdagi ot: How many students are in your class?" },
          { en: "why = reason (answer: Because…): Why are you sad? — Because…", ru: "why — почему (причина), ответ начинается с Because…: Why are you sad? — Because…", uz: "why — nega (sabab), javob Because… bilan boshlanadi: Why are you sad? — Because…" },
          { en: "which = choice from a few: Which is your bag, the red one or the blue one? · whose = owner: Whose phone is this?", ru: "which — который (выбор из нескольких): Which is your bag, the red one or the blue one? · whose — чей (владелец): Whose phone is this?", uz: "which — qaysi (bir nechtadan tanlash): Which is your bag, the red one or the blue one? · whose — kimning (egasi): Whose phone is this?" },
        ],
        pattern: "what · where · who · when · how · how old · how many · why · which · whose",
      },
      {
        t: "explain",
        head: { en: "Word order: question word + be + subject", ru: "Порядок слов: вопросительное слово + be + подлежащее", uz: "So‘z tartibi: so‘roq so‘zi + be + ega" },
        body: {
          en: "The question word comes first. Then be (am / is / are). Then the subject. This is different from a normal sentence, where the subject comes first. How many, whose and which are often followed by a noun: How many brothers…, Whose bag…, Which room… Short forms are common: What's, Where's, Who's, How's. But who's (= who is) and whose (= who owns it) sound the same, so be careful when you write.",
          ru: "Сначала вопросительное слово, затем be (am / is / are), затем подлежащее. В обычном предложении подлежащее стоит первым, а в вопросе — после глагола. После how many, whose и which часто идёт существительное: How many brothers…, Whose bag…, Which room… Часто используются сокращения: What's, Where's, Who's, How's. Но who's (= who is, «кто есть») и whose («чей») звучат одинаково — будьте внимательны на письме.",
          uz: "Avval so‘roq so‘zi, keyin be (am / is / are), keyin ega keladi. Oddiy gapda ega birinchi turadi, savolda esa fe’ldan keyin. how many, whose va which dan keyin ko‘pincha ot keladi: How many brothers…, Whose bag…, Which room… Qisqartmalar ko‘p ishlatiladi: What's, Where's, Who's, How's. Lekin who's (= who is, «kim») va whose («kimning») bir xil eshitiladi — yozganda ehtiyot bo‘ling.",
        },
        rules: [
          { en: "Question word + am/is/are + subject: Where are your keys?", ru: "Вопросительное слово + am/is/are + подлежащее: Where are your keys?", uz: "So‘roq so‘zi + am/is/are + ega: Where are your keys?" },
          { en: "Question word + noun + be + subject: Whose bag is this? How many students are here?", ru: "Вопросительное слово + существительное + be + подлежащее: Whose bag is this? How many students are here?", uz: "So‘roq so‘zi + ot + be + ega: Whose bag is this? How many students are here?" },
          { en: "Who's = Who is: Who's your teacher? · Whose asks about the owner: Whose pen is this?", ru: "Who's = Who is («кто»): Who's your teacher? · Whose = «чей»: Whose pen is this?", uz: "Who's = Who is («kim»): Who's your teacher? · Whose = «kimning»: Whose pen is this?" },
          { en: "Not: Where you are? / What your name? — the verb be must be there, before the subject.", ru: "Нельзя: Where you are? / What your name? — be обязательно и стоит перед подлежащим.", uz: "Mumkin emas: Where you are? / What your name? — be shart va u egadan oldin turadi." },
        ],
        pattern: "Question word (+ noun) + am / is / are + subject + …?",
      },
      {
        t: "explain",
        head: { en: "Answering questions", ru: "Как отвечать на вопросы", uz: "Savollarga qanday javob berish kerak" },
        body: {
          en: "We don't answer a question word question with Yes or No. Give the information. A short answer is natural in speaking: Where's Aziz? — At the library. A full answer is also good: He's at the library. Answer why with because. Careful with Russian and Uzbek: «Как тебя зовут?» is What's your name? (not How), and «Сколько тебе лет? / Necha yoshdasan?» is How old are you? (not How many years).",
          ru: "На вопрос с вопросительным словом не отвечают Yes или No — нужно дать информацию. В разговоре естественен короткий ответ: Where's Aziz? — At the library. Полный ответ тоже хорош: He's at the library. На why отвечаем с because. Осторожно с переводом: «Как тебя зовут?» — это What's your name? (а не How), а «Сколько тебе лет?» — How old are you? (а не How many years).",
          uz: "So‘roq so‘zli savolga Yes yoki No deb javob berilmaydi — ma’lumot berish kerak. Og‘zaki nutqda qisqa javob tabiiy: Where's Aziz? — At the library. To‘liq javob ham yaxshi: He's at the library. why ga because bilan javob beriladi. Tarjimada ehtiyot bo‘ling: «Isming nima?» — What's your name? (How emas), «Necha yoshdasan?» — How old are you? (How many years emas).",
        },
        rules: [
          { en: "Where…? → a place: At home. / In Tashkent.", ru: "Where…? → место: At home. / In Tashkent.", uz: "Where…? → joy: At home. / In Tashkent." },
          { en: "When…? → a time: In May. / On Monday. / At 5 o'clock.", ru: "When…? → время: In May. / On Monday. / At 5 o'clock.", uz: "When…? → vaqt: In May. / On Monday. / At 5 o'clock." },
          { en: "Why…? → Because…: Why are you late? — Because the bus is late.", ru: "Why…? → Because…: Why are you late? — Because the bus is late.", uz: "Why…? → Because…: Why are you late? — Because the bus is late." },
          { en: "Whose…? → name + 's: Whose bag is this? — It's Madina's.", ru: "Whose…? → имя + 's: Whose bag is this? — It's Madina's. («Это Мадинина».)", uz: "Whose…? → ism + 's: Whose bag is this? — It's Madina's. («Bu Madinaniki».)" },
        ],
        pattern: "Where? → place · When? → time · Why? → Because… · Whose? → name + 's",
      },
      {
        t: "examples",
        items: [
          { en: "What's your name? — My name's Timur.", hl: "What's", tr: { ru: "Как тебя зовут? — Меня зовут Тимур.", uz: "Isming nima? — Ismim Timur." } },
          { en: "Where is your school? — It's in Chilanzar.", hl: "Where", tr: { ru: "Где твоя школа? — В Чиланзаре.", uz: "Maktabing qayerda? — Chilonzorda." } },
          { en: "Who is that girl? — She's my cousin.", hl: "Who", tr: { ru: "Кто эта девочка? — Это моя двоюродная сестра.", uz: "Anavi qiz kim? — U mening xolavachcham." } },
          { en: "When is your birthday? — It's in May.", hl: "When", tr: { ru: "Когда у тебя день рождения? — В мае.", uz: "Tug‘ilgan kuning qachon? — Mayda." } },
          { en: "How are your parents? — They're fine, thanks.", hl: "How", tr: { ru: "Как твои родители? — Хорошо, спасибо.", uz: "Ota-onang qalay? — Yaxshi, rahmat." } },
          { en: "How old is your brother? — He's ten.", hl: "How old", tr: { ru: "Сколько лет твоему брату? — Десять.", uz: "Ukang necha yoshda? — O‘n yoshda." } },
          {
            en: "How many students are in your class? — Twenty-five.", hl: "How many students",
            tr: { ru: "Сколько учеников в твоём классе? — Двадцать пять.", uz: "Sinfingizda nechta o‘quvchi bor? — Yigirma besh." },
            note: { en: "how many + plural noun: students, not student.", ru: "how many + существительное во множественном числе: students, а не student.", uz: "how many + ko‘plikdagi ot: student emas, students." },
          },
          {
            en: "Why are you sad? — Because my cat is ill.", hl: "Why",
            tr: { ru: "Почему ты грустный? — Потому что мой кот болеет.", uz: "Nega xafasan? — Chunki mushugim kasal." },
            note: { en: "Answer why with because.", ru: "На why отвечаем с because.", uz: "why ga because bilan javob beriladi." },
          },
          { en: "Which is your bag, the red one or the blue one?", hl: "Which", tr: { ru: "Какая сумка твоя, красная или синяя?", uz: "Qaysi biri sening sumkang, qizilimi yoki ko‘ki?" } },
          {
            en: "Whose phone is this? — It's Anna's.", hl: "Whose",
            tr: { ru: "Чей это телефон? — Аннин.", uz: "Bu kimning telefoni? — Annaniki." },
            note: { en: "Whose (asks about the owner) sounds like Who's (= Who is).", ru: "Whose («чей») звучит так же, как Who's (= Who is).", uz: "Whose («kimning») xuddi Who's (= Who is) kabi eshitiladi." },
          },
          { en: "Who's your English teacher?", hl: "Who's", tr: { ru: "Кто твой учитель английского?", uz: "Ingliz tili o‘qituvching kim?" } },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "question", ipa: "/ˈkwes.tʃən/", pos: "noun",
            def: { en: "something you ask", ru: "Вопрос — то, что вы спрашиваете.", uz: "Savol — siz so‘raydigan narsa." },
            tr: { ru: "вопрос", uz: "savol" },
            ex: "Can I ask a question?", exTr: { ru: "Можно задать вопрос?", uz: "Savol bersam bo‘ladimi?" },
          },
          {
            w: "answer", ipa: "/ˈɑːn.sə/", pos: "noun, verb",
            def: { en: "what you say or write after a question", ru: "Ответ — то, что вы говорите или пишете после вопроса. Также глагол «отвечать». Буква w не читается.", uz: "Javob — savoldan keyin aytiladigan yoki yoziladigan narsa. «Javob bermoq» fe’li ham. w harfi o‘qilmaydi." },
            tr: { ru: "ответ; отвечать", uz: "javob; javob bermoq" },
            ex: "What's the answer to question 3?", exTr: { ru: "Какой ответ на третий вопрос?", uz: "3-savolning javobi nima?" },
          },
          {
            w: "birthday", ipa: "/ˈbɜːθ.deɪ/", pos: "noun",
            def: { en: "the day you were born, every year", ru: "День рождения — день, когда вы родились, каждый год.", uz: "Tug‘ilgan kun — har yili siz tug‘ilgan kun." },
            tr: { ru: "день рождения", uz: "tug‘ilgan kun" },
            ex: "When is your birthday? — It's in April.", exTr: { ru: "Когда у тебя день рождения? — В апреле.", uz: "Tug‘ilgan kuning qachon? — Aprelda." },
          },
          {
            w: "because", ipa: "/bɪˈkɒz/", pos: "conjunction",
            def: { en: "we use it to give a reason; it answers Why?", ru: "Потому что — так объясняем причину и отвечаем на Why?", uz: "Chunki — sababni bildiradi va Why? ga javob beradi." },
            tr: { ru: "потому что", uz: "chunki" },
            ex: "I'm happy because it's Friday.", exTr: { ru: "Я рад, потому что сегодня пятница.", uz: "Xursandman, chunki bugun juma." },
          },
          {
            w: "favourite", ipa: "/ˈfeɪ.vər.ɪt/", pos: "adjective",
            def: { en: "the one you like best", ru: "Любимый — тот, который нравится больше всего. В американском английском пишется favorite.", uz: "Eng yoqtirgan, sevimli. Amerika inglizchasida favorite deb yoziladi." },
            tr: { ru: "любимый", uz: "sevimli, eng yoqtirgan" },
            ex: "What's your favourite colour?", exTr: { ru: "Какой твой любимый цвет?", uz: "Sevimli ranging qaysi?" },
          },
          {
            w: "address", ipa: "/əˈdres/", pos: "noun",
            def: { en: "the number, street and town where you live", ru: "Адрес — номер дома, улица и город, где вы живёте. Пишется с двумя d и двумя s.", uz: "Manzil — siz yashaydigan uy raqami, ko‘cha va shahar. Ikkita d va ikkita s bilan yoziladi." },
            tr: { ru: "адрес", uz: "manzil" },
            ex: "What's your address?", exTr: { ru: "Какой у тебя адрес?", uz: "Manziling qanday?" },
          },
          {
            w: "colour", ipa: "/ˈkʌl.ə/", pos: "noun",
            def: { en: "red, blue, green and so on", ru: "Цвет — красный, синий, зелёный и т. д. В американском английском — color.", uz: "Rang — qizil, ko‘k, yashil va hokazo. Amerika inglizchasida — color." },
            tr: { ru: "цвет", uz: "rang" },
            ex: "What colour is your car?", exTr: { ru: "Какого цвета твоя машина?", uz: "Mashinang qanday rangda?" },
          },
          {
            w: "subject", ipa: "/ˈsʌb.dʒɪkt/", pos: "noun",
            def: { en: "something you study at school, e.g. maths, history", ru: "Предмет — то, что изучают в школе: maths, history, English.", uz: "Fan — maktabda o‘qitiladigan narsa: maths, history, English." },
            tr: { ru: "предмет (школьный)", uz: "fan" },
            ex: "Which subject is your favourite?", exTr: { ru: "Какой предмет у тебя любимый?", uz: "Qaysi fan sening sevimli faning?" },
          },
          {
            w: "sad", ipa: "/sæd/", pos: "adjective",
            def: { en: "not happy", ru: "Грустный, печальный — противоположность happy.", uz: "Xafa, g‘amgin — happy ning teskarisi." },
            tr: { ru: "грустный", uz: "xafa, g‘amgin" },
            ex: "Why are you sad?", exTr: { ru: "Почему ты грустишь?", uz: "Nega xafasan?" },
          },
          {
            w: "ill", ipa: "/ɪl/", pos: "adjective",
            def: { en: "not well, with a health problem", ru: "Больной — когда вы плохо себя чувствуете. С be: He's ill = Он болен.", uz: "Kasal — o‘zini yomon his qilayotgan. be bilan: He's ill = U kasal." },
            tr: { ru: "больной", uz: "kasal" },
            ex: "Timur is at home because he's ill.", exTr: { ru: "Тимур дома, потому что он болен.", uz: "Timur uyda, chunki u kasal." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Dilnoza", voice: "f", text: "Hi! I'm from the school newspaper. What's your name?", tr: { ru: "Привет! Я из школьной газеты. Как тебя зовут?", uz: "Salom! Men maktab gazetasidanman. Isming nima?" } },
          { who: "Tom", voice: "m", text: "I'm Tom. Tom Wilson.", tr: { ru: "Я Том. Том Уилсон.", uz: "Men Tom. Tom Uilson." } },
          { who: "Dilnoza", voice: "f", text: "Where are you from, Tom?", tr: { ru: "Откуда ты, Том?", uz: "Qayerdansan, Tom?" } },
          { who: "Tom", voice: "m", text: "I'm from Manchester, in the UK.", tr: { ru: "Я из Манчестера, в Великобритании.", uz: "Men Buyuk Britaniyadagi Manchesterdanman." } },
          { who: "Dilnoza", voice: "f", text: "How old are you?", tr: { ru: "Сколько тебе лет?", uz: "Necha yoshdasan?" } },
          { who: "Tom", voice: "m", text: "I'm fifteen. My birthday is in October.", tr: { ru: "Мне пятнадцать. Мой день рождения в октябре.", uz: "O‘n besh yoshdaman. Tug‘ilgan kunim oktyabrda." } },
          { who: "Dilnoza", voice: "f", text: "Who is your favourite teacher here?", tr: { ru: "Кто твой любимый учитель здесь?", uz: "Bu yerda sevimli o‘qituvching kim?" } },
          { who: "Tom", voice: "m", text: "Ms Nazarova. She's very kind.", tr: { ru: "Госпожа Назарова. Она очень добрая.", uz: "Nazarova xonim. U juda mehribon." } },
          { who: "Dilnoza", voice: "f", text: "Why is she your favourite?", tr: { ru: "Почему она твоя любимая?", uz: "Nega aynan u sevimli o‘qituvching?" } },
          { who: "Tom", voice: "m", text: "Because her lessons are fun!", tr: { ru: "Потому что у неё интересные уроки!", uz: "Chunki uning darslari qiziqarli!" } },
          { who: "Dilnoza", voice: "f", text: "Which subject is your favourite?", tr: { ru: "Какой предмет у тебя любимый?", uz: "Qaysi fan sening sevimli faning?" } },
          { who: "Tom", voice: "m", text: "History! And Uzbek, too. It's difficult, but it's interesting.", tr: { ru: "История! И узбекский тоже. Он трудный, но интересный.", uz: "Tarix! O‘zbek tili ham. U qiyin, lekin qiziq." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Where you are from?", right: "Where are you from?",
            why: {
              en: "In a question, be comes before the subject: Where + are + you.",
              ru: "В вопросе be стоит перед подлежащим: Where + are + you. В русском порядок слов свободный, в английском — нет.",
              uz: "Savolda be egadan oldin turadi: Where + are + you. O‘zbek tilida fe’l oxirida keladi, ingliz tilidagi savolda esa egadan oldin.",
            },
          },
          {
            wrong: "How is your name?", right: "What is your name?",
            why: {
              en: "To ask for a name we use What, not How.",
              ru: "«Как тебя зовут?» — это What's your name? Слово «как» здесь переводится не how, а what.",
              uz: "Ism so‘ralganda How emas, What ishlatiladi: What's your name?",
            },
          },
          {
            wrong: "How many years are you?", right: "How old are you?",
            why: {
              en: "To ask about age, use How old.",
              ru: "«Сколько тебе лет?» по-английски — How old are you? Дословный перевод «How many years» неверен.",
              uz: "«Necha yoshdasan?» inglizchada — How old are you? So‘zma-so‘z «How many years» noto‘g‘ri.",
            },
          },
          {
            wrong: "Who's bag is this?", right: "Whose bag is this?",
            why: {
              en: "Who's = Who is. To ask about the owner, write Whose.",
              ru: "Who's = Who is («кто есть»). Чтобы спросить о владельце («чей»), пишем Whose. Звучат они одинаково.",
              uz: "Who's = Who is («kim»). Egasi haqida («kimning») so‘rash uchun Whose yoziladi. Ular bir xil eshitiladi.",
            },
          },
          {
            wrong: "How many student are in your group?", right: "How many students are in your group?",
            why: {
              en: "After how many, use a plural noun: students.",
              ru: "После how many — существительное во множественном числе: students. В русском «сколько студентов» тоже форма меняется.",
              uz: "how many dan keyin ot ko‘plikda bo‘ladi: students. O‘zbek tilida «nechta talaba» deymiz, inglizchada esa -s kerak.",
            },
          },
          {
            wrong: "Where is Aziz? — Yes, he is at school.", right: "Where is Aziz? — At school. / He's at school.",
            why: {
              en: "Don't answer a question word question with Yes or No. Give the information.",
              ru: "На вопрос с вопросительным словом не отвечают Yes или No — просто дайте информацию.",
              uz: "So‘roq so‘zli savolga Yes yoki No deb javob berilmaydi — shunchaki ma’lumot bering.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-q-words-e1", kind: "match",
          instr: { en: "Match the question word with what it asks about.", ru: "Соедините вопросительное слово с тем, о чём оно спрашивает.", uz: "So‘roq so‘zini u nima haqida so‘rashi bilan moslang." },
          pairs: [
            { en: "where", m: { en: "a place", ru: "место (где?)", uz: "joy (qayerda?)" } },
            { en: "when", m: { en: "a time", ru: "время (когда?)", uz: "vaqt (qachon?)" } },
            { en: "who", m: { en: "a person", ru: "человек (кто?)", uz: "odam (kim?)" } },
            { en: "why", m: { en: "a reason", ru: "причина (почему?)", uz: "sabab (nega?)" } },
            { en: "whose", m: { en: "the owner", ru: "владелец (чей?)", uz: "egasi (kimning?)" } },
            { en: "how many", m: { en: "a number", ru: "количество (сколько?)", uz: "son (nechta?)" } },
          ],
          hint: { en: "Think of an answer to each word: Where? — At home.", ru: "Придумайте ответ на каждое слово: Where? — At home.", uz: "Har bir so‘zga javob o‘ylang: Where? — At home." },
          why: { en: "where → place, when → time, who → person, why → reason, whose → owner, how many → number.", ru: "where → место, when → время, who → человек, why → причина, whose → владелец, how many → количество.", uz: "where → joy, when → vaqt, who → odam, why → sabab, whose → egasi, how many → son." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-q-words-e2", kind: "mc", instr: CHOOSE,
          prompt: "___ is your birthday? — In June.",
          options: ["When", "Where", "Who", "Why"], answer: 0,
          wrong: {
            1: { en: "Where asks about a place. June is a time.", ru: "Where спрашивает о месте, а June — это время.", uz: "Where joy haqida so‘raydi, June esa vaqt." },
          },
          hint: { en: "In June is a time.", ru: "In June — это время.", uz: "In June — bu vaqt." },
          why: { en: "When asks about time: When is your birthday? — In June.", ru: "When спрашивает о времени: When is your birthday? — In June.", uz: "When vaqt haqida so‘raydi: When is your birthday? — In June." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-q-words-e3", kind: "mc", instr: CHOOSE,
          prompt: "___ is your sister? — She's twelve.",
          options: ["How old", "How many", "What", "Who"], answer: 0,
          wrong: {
            1: { en: "How many asks about a number of things: How many books…?", ru: "How many спрашивает о количестве предметов: How many books…?", uz: "How many narsalar soni haqida so‘raydi: How many books…?" },
            3: { en: "Who is your sister? — She's Lola. Here the answer is an age.", ru: "Who is your sister? — She's Lola. А здесь в ответе возраст.", uz: "Who is your sister? — She's Lola. Bu yerda esa javobda yosh bor." },
          },
          hint: { en: "The answer is an age.", ru: "В ответе — возраст.", uz: "Javobda — yosh." },
          why: { en: "How old asks about age: How old is your sister? — She's twelve.", ru: "How old спрашивает о возрасте: How old is your sister? — She's twelve.", uz: "How old yosh haqida so‘raydi: How old is your sister? — She's twelve." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-q-words-e4", kind: "fill",
          instr: { en: "Write the question word.", ru: "Впишите вопросительное слово.", uz: "So‘roq so‘zini yozing." },
          prompt: "___ is that man? — He's my uncle.", answer: ["Who"],
          tr: { ru: "Кто этот мужчина? — Это мой дядя.", uz: "Anavi odam kim? — U mening amakim." },
          hint: { en: "The answer is a person.", ru: "В ответе — человек.", uz: "Javobda — odam." },
          why: { en: "Who asks about a person: Who is that man?", ru: "Who спрашивает о человеке: Who is that man?", uz: "Who odam haqida so‘raydi: Who is that man?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-q-words-e5", kind: "fill",
          instr: { en: "Write the question word.", ru: "Впишите вопросительное слово.", uz: "So‘roq so‘zini yozing." },
          prompt: "___ are you sad? — Because my friend isn't here.", answer: ["Why"],
          tr: { ru: "Почему ты грустишь? — Потому что моего друга здесь нет.", uz: "Nega xafasan? — Chunki do‘stim bu yerda yo‘q." },
          hint: { en: "The answer starts with Because.", ru: "Ответ начинается с Because.", uz: "Javob Because bilan boshlanadi." },
          why: { en: "Because answers Why: Why are you sad?", ru: "Because отвечает на Why: Why are you sad?", uz: "Because — Why ga javob: Why are you sad?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-q-words-e6", kind: "fill",
          instr: { en: "Write the question word.", ru: "Впишите вопросительное слово.", uz: "So‘roq so‘zini yozing." },
          prompt: "___ bag is this? — It's Madina's.", answer: ["Whose"],
          tr: { ru: "Чья это сумка? — Мадинина.", uz: "Bu kimning sumkasi? — Madinaniki." },
          hint: { en: "The answer is the owner (Madina's).", ru: "В ответе — владелец (Madina's).", uz: "Javobda — egasi (Madina's)." },
          why: { en: "Whose asks about the owner: Whose bag is this? — It's Madina's.", ru: "Whose спрашивает о владельце: Whose bag is this? — It's Madina's.", uz: "Whose egasi haqida so‘raydi: Whose bag is this? — It's Madina's." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-q-words-e7", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "How ___ students are in your class? — Twenty-eight.", answer: ["many"],
          tr: { ru: "Сколько учеников в твоём классе? — Двадцать восемь.", uz: "Sinfingizda nechta o‘quvchi bor? — Yigirma sakkizta." },
          hint: { en: "The answer is a number of people.", ru: "В ответе — количество людей.", uz: "Javobda — odamlar soni." },
          why: { en: "How many + plural noun asks about a number: How many students…?", ru: "How many + существительное во множественном числе спрашивает о количестве: How many students…?", uz: "How many + ko‘plikdagi ot son haqida so‘raydi: How many students…?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-q-words-e8", kind: "mc", instr: CHOOSE,
          prompt: "___ your best friend? — Aziz.",
          options: ["Who's", "Whose", "Who"], answer: 0,
          wrong: {
            1: { en: "Whose asks about an owner. We need Who is = Who's.", ru: "Whose спрашивает о владельце. Здесь нужно Who is = Who's.", uz: "Whose egasi haqida so‘raydi. Bu yerda Who is = Who's kerak." },
            2: { en: "Who + your best friend needs a verb: Who is…", ru: "После Who нужен глагол: Who is…", uz: "Who dan keyin fe’l kerak: Who is…" },
          },
          hint: { en: "There is no other verb in the sentence.", ru: "В предложении нет другого глагола.", uz: "Gapda boshqa fe’l yo‘q." },
          why: { en: "Who's = Who is: Who's your best friend?", ru: "Who's = Who is: Who's your best friend? — «Кто твой лучший друг?»", uz: "Who's = Who is: Who's your best friend? — «Eng yaqin do‘sting kim?»" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-q-words-e9", kind: "mc",
          instr: { en: "Choose the correct answer.", ru: "Выберите правильный ответ.", uz: "To‘g‘ri javobni tanlang." },
          prompt: "Where is Aziz?",
          options: ["At the library.", "Yes, he is.", "Because he's busy.", "He's twenty."], answer: 0,
          wrong: {
            1: { en: "Don't answer Where with Yes/No.", ru: "На Where не отвечают Yes/No.", uz: "Where ga Yes/No deb javob berilmaydi." },
            2: { en: "Because answers Why, not Where.", ru: "Because — ответ на Why, а не на Where.", uz: "Because — Why ga javob, Where ga emas." },
            3: { en: "That is an age — an answer to How old.", ru: "Это возраст — ответ на How old.", uz: "Bu yosh — How old ga javob." },
          },
          hint: { en: "Where → a place.", ru: "Where → место.", uz: "Where → joy." },
          why: { en: "Where asks about a place: At the library.", ru: "Where спрашивает о месте: At the library — «В библиотеке».", uz: "Where joy haqida so‘raydi: At the library — «Kutubxonada»." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-q-words-e10", kind: "order", instr: ORDER_Q,
          words: ["Why", "are", "you", "late"], extra: ["do"],
          tr: { ru: "Почему ты опоздал?", uz: "Nega kechikding?" },
          hint: { en: "Question word + be + subject. One word is extra.", ru: "Вопросительное слово + be + подлежащее. Одно слово лишнее.", uz: "So‘roq so‘zi + be + ega. Bitta so‘z ortiqcha." },
          why: { en: "Why are you late? — late is an adjective, so we use be, not do.", ru: "Why are you late? — late прилагательное, поэтому нужен be, а не do.", uz: "Why are you late? — late sifat, shuning uchun do emas, be kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-q-words-e11", kind: "order", instr: ORDER_Q,
          words: ["When", "is", "your", "English", "lesson"],
          tr: { ru: "Когда у тебя урок английского?", uz: "Ingliz tili darsing qachon?" },
          hint: { en: "Question word + is + your + …", ru: "Вопросительное слово + is + your + …", uz: "So‘roq so‘zi + is + your + …" },
          why: { en: "When is your English lesson? — On Tuesday.", ru: "Вопрос о времени: When is your English lesson? — On Tuesday.", uz: "When is your English lesson? — On Tuesday." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-q-words-e12", kind: "fix", instr: FIX,
          sentence: "How is your name?", at: 0, answer: ["What"],
          hint: { en: "How do we ask for a name in English?", ru: "«Как тебя зовут?» — какое слово нужно в английском?", uz: "«Isming nima?» — inglizchada qaysi so‘z kerak?" },
          why: { en: "We ask for a name with What: What is your name?", ru: "Имя спрашиваем с What: What is your name?", uz: "Ism What bilan so‘raladi: What is your name?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-q-words-e13", kind: "fix", instr: FIX,
          sentence: "How many student are in your group?", at: 2, answer: ["students"],
          hint: { en: "how many + plural.", ru: "how many + множественное число.", uz: "how many + ko‘plik." },
          why: { en: "After how many the noun is plural: How many students are in your group?", ru: "После how many существительное во множественном числе: How many students are in your group?", uz: "how many dan keyin ot ko‘plikda: How many students are in your group?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-q-words-e14", kind: "multi",
          instr: { en: "Choose all the correct questions.", ru: "Выберите все правильные вопросы.", uz: "Barcha to‘g‘ri savollarni tanlang." },
          prompt: "Which questions are correct?",
          options: ["How old are you?", "How many years are you?", "Who's your teacher?", "Whose your teacher?", "Where is the bus stop?"], answer: [0, 2, 4],
          hint: { en: "Check the age question and who's / whose.", ru: "Проверьте вопрос о возрасте и who's / whose.", uz: "Yosh haqidagi savolni va who's / whose ni tekshiring." },
          why: {
            en: "How old are you? (age), Who's (= Who is) your teacher?, Where is the bus stop? are correct. “How many years are you?” and “Whose your teacher?” are wrong.",
            ru: "Правильно: How old are you? (возраст), Who's (= Who is) your teacher?, Where is the bus stop? Неверно: «How many years are you?» и «Whose your teacher?».",
            uz: "To‘g‘ri: How old are you? (yosh), Who's (= Who is) your teacher?, Where is the bus stop? Noto‘g‘ri: «How many years are you?» va «Whose your teacher?».",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-q-words-e15", kind: "listen", instr: LISTEN,
          say: "Hi, I'm Lola. I'm seventeen, and my birthday is in March. My favourite subject is history.",
          prompt: "When is Lola's birthday?",
          options: ["In March", "In May", "In October"], answer: 0,
          hint: { en: "Listen for the name of a month.", ru: "Слушайте название месяца.", uz: "Oy nomiga quloq soling." },
          why: { en: "My birthday is in March.", ru: "My birthday is in March. — День рождения у Лолы в марте.", uz: "My birthday is in March. — Lolaning tug‘ilgan kuni martda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-q-words-e16", kind: "listen", instr: LISTEN,
          say: "Why is Timur at home today? — Because he's ill.",
          prompt: "Why is Timur at home?",
          options: ["He's ill.", "He's tired.", "He's busy."], answer: 0,
          hint: { en: "Listen to the answer after Because.", ru: "Слушайте ответ после Because.", uz: "Because dan keyingi javobga quloq soling." },
          why: { en: "Because he's ill.", ru: "Because he's ill. — Потому что он болен.", uz: "Because he's ill. — Chunki u kasal." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-q-words-e17", kind: "dict", instr: DICT,
          say: "Who's your favourite singer?",
          answer: ["Who's your favourite singer?", "Who is your favourite singer?", "Who's your favorite singer?", "Who is your favorite singer?"],
          hint: { en: "Four words. The first one is Who + is.", ru: "Четыре слова. Первое — Who + is.", uz: "To‘rtta so‘z. Birinchisi — Who + is." },
          why: { en: "Who's (= Who is) your favourite singer?", ru: "Who's (= Who is) your favourite singer? — «Кто твой любимый певец?»", uz: "Who's (= Who is) your favourite singer? — «Sevimli qo‘shiqching kim?»" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-q-words-e18", kind: "mc",
          instr: { en: "Read the dialogue again and choose the correct answer.", ru: "Перечитайте диалог и выберите правильный ответ.", uz: "Dialogni qayta o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Why is Ms Nazarova Tom's favourite teacher?",
          options: ["Because her lessons are fun.", "Because she's from the UK.", "Because she's his aunt."], answer: 0,
          hint: { en: "Find the answer with Because.", ru: "Найдите ответ с Because.", uz: "Because bilan boshlangan javobni toping." },
          why: { en: "Tom says: Because her lessons are fun!", ru: "Том говорит: Because her lessons are fun! — «Потому что у неё интересные уроки!»", uz: "Tom aytadi: Because her lessons are fun! — «Chunki uning darslari qiziqarli!»" },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat the questions. In questions with a question word, the voice goes DOWN at the end. Then answer each question about yourself.",
          ru: "Послушайте и повторите вопросы. В вопросах с вопросительным словом голос в конце идёт ВНИЗ. Затем ответьте на каждый вопрос о себе.",
          uz: "Savollarni tinglang va takrorlang. So‘roq so‘zli savollarda ovoz oxirida PASAYADI. Keyin har bir savolga o‘zingiz haqingizda javob bering.",
        },
        lines: [
          { voice: "f", text: "What's your name?", tr: { ru: "Как тебя зовут?", uz: "Isming nima?" } },
          { voice: "m", text: "Where are you from?", tr: { ru: "Откуда ты?", uz: "Qayerdansan?" } },
          { voice: "f2", text: "How old are you?", tr: { ru: "Сколько тебе лет?", uz: "Necha yoshdasan?" } },
          { voice: "m2", text: "When is your birthday?", tr: { ru: "Когда у тебя день рождения?", uz: "Tug‘ilgan kuning qachon?" } },
          { voice: "f", text: "Who's your best friend?", tr: { ru: "Кто твой лучший друг?", uz: "Eng yaqin do‘sting kim?" } },
          { voice: "m", text: "Which subject is your favourite?", tr: { ru: "Какой предмет у тебя любимый?", uz: "Qaysi fan sening sevimli faning?" } },
        ],
      },
      {
        t: "write", min: 35,
        prompt: {
          en: "Write a short interview for the school newspaper. Write 5 questions with 5 different question words to a new student, and write the answers about you.",
          ru: "Напишите короткое интервью для школьной газеты. Напишите 5 вопросов новому ученику с 5 разными вопросительными словами и ответьте на них о себе.",
          uz: "Maktab gazetasi uchun qisqa intervyu yozing. Yangi o‘quvchiga 5 xil so‘roq so‘zi bilan 5 ta savol yozing va ularga o‘zingiz haqingizda javob bering.",
        },
        tips: [
          { en: "Question word + be + subject: Where are you from?", ru: "Вопросительное слово + be + подлежащее: Where are you from?", uz: "So‘roq so‘zi + be + ega: Where are you from?" },
          { en: "Answer why with because.", ru: "На why отвечайте с because.", uz: "why ga because bilan javob bering." },
          { en: "Age: How old are you? — not How many years.", ru: "Возраст: How old are you? — а не How many years.", uz: "Yosh: How old are you? — How many years emas." },
        ],
        model: "What's your name? — My name is Jasur. Where are you from? — I'm from Nukus. How old are you? — I'm fourteen. When is your birthday? — It's in August. Who is your favourite teacher? — Mr Azimov. Why is he your favourite? — Because he is funny and kind.",
        modelTr: {
          ru: "Как тебя зовут? — Меня зовут Жасур. Откуда ты? — Я из Нукуса. Сколько тебе лет? — Мне четырнадцать. Когда у тебя день рождения? — В августе. Кто твой любимый учитель? — Мистер Азимов. Почему он твой любимый? — Потому что он весёлый и добрый.",
          uz: "Isming nima? — Ismim Jasur. Qayerdansan? — Nukusdanman. Necha yoshdasan? — O‘n to‘rt yoshdaman. Tug‘ilgan kuning qachon? — Avgustda. Sevimli o‘qituvching kim? — Azimov domla. Nega aynan u? — Chunki u quvnoq va mehribon.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-q-words-q1", kind: "mc", instr: CHOOSE,
        prompt: "___ is the bank? — It's near the park.",
        options: ["Where", "When", "Who", "Why"], answer: 0,
        hint: { en: "The answer is a place.", ru: "В ответе — место.", uz: "Javobda — joy." },
        why: { en: "Where asks about a place.", ru: "Where спрашивает о месте: Where is the bank?", uz: "Where joy haqida so‘raydi: Where is the bank?" },
      },
      {
        id: "a1-q-words-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "How ___ are you? — I'm fourteen.", answer: ["old"],
        tr: { ru: "Сколько тебе лет? — Четырнадцать.", uz: "Necha yoshdasan? — O‘n to‘rt yoshdaman." },
        hint: { en: "The answer is an age.", ru: "В ответе — возраст.", uz: "Javobda — yosh." },
        why: { en: "How old asks about age.", ru: "How old спрашивает о возрасте: How old are you?", uz: "How old yosh haqida so‘raydi: How old are you?" },
      },
      {
        id: "a1-q-words-q3", kind: "mc", instr: CHOOSE,
        prompt: "___ phone is this? — It's my dad's.",
        options: ["Whose", "Who's", "Who", "Where"], answer: 0,
        hint: { en: "The answer is the owner.", ru: "В ответе — владелец.", uz: "Javobda — egasi." },
        why: { en: "Whose asks about the owner: Whose phone is this?", ru: "Whose («чей») спрашивает о владельце: Whose phone is this?", uz: "Whose («kimning») egasi haqida so‘raydi: Whose phone is this?" },
      },
      {
        id: "a1-q-words-q4", kind: "order", instr: ORDER_Q,
        words: ["Where", "are", "your", "parents", "from"],
        tr: { ru: "Откуда твои родители?", uz: "Ota-onang qayerdan?" },
        hint: { en: "Question word + are + subject + from?", ru: "Вопросительное слово + are + подлежащее + from?", uz: "So‘roq so‘zi + are + ega + from?" },
        why: { en: "Where are your parents from? — from goes at the end.", ru: "Where are your parents from? — from стоит в конце.", uz: "Where are your parents from? — from oxirida turadi." },
      },
      {
        id: "a1-q-words-q5", kind: "fix", instr: FIX,
        sentence: "Who's bag is this?", at: 0, answer: ["Whose"],
        hint: { en: "Who's = Who is. Is that right here?", ru: "Who's = Who is. Подходит ли это здесь?", uz: "Who's = Who is. Bu yerda to‘g‘ri keladimi?" },
        why: { en: "We ask about the owner, so Whose: Whose bag is this?", ru: "Спрашиваем о владельце, поэтому Whose: Whose bag is this?", uz: "Egasi haqida so‘rayapmiz, shuning uchun Whose: Whose bag is this?" },
      },
    ],
  },
];
