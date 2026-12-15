/* English Academy lessons for level PREA1. Loaded lazily - see content/english/index.ts.
   Target content is always English and original; explanations, hints and feedback are in EN, RU and UZ (drafts for native review). */
import type { ELesson } from "../../../english";

export const LESSONS: ELesson[] = [

  /* ======================================================================
     Pre-A1 · Unit 1 · Lesson 1: Hello and goodbye
     ====================================================================== */
  {
    id: "prea1-hello", level: "prea1", unit: "prea1-u1", title: "Hello and goodbye", mins: 12,
    skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to say hello and goodbye, say your name and ask how someone is.",
      ru: "Вы сможете поздороваться и попрощаться, назвать своё имя и спросить, как у человека дела.",
      uz: "Siz salomlasha va xayrlasha olasiz, ismingizni ayta olasiz va «How are you?» deb hol-ahvol so‘ray olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Hello and goodbye", ru: "Здороваемся и прощаемся", uz: "Salomlashish va xayrlashish" },
        body: {
          en: "When you meet someone, say “Hello”. With friends and family, you can say “Hi”. You can also say hello with the time of day: “Good morning”, “Good afternoon”, “Good evening”. When you leave, say “Goodbye”, “Bye” or “See you”.",
          ru: "При встрече говорят «Hello» — «Здравствуйте» или «Привет». С друзьями и семьёй можно сказать проще: «Hi». Можно поздороваться и по времени суток: «Good morning», «Good afternoon», «Good evening». Уходя, говорят «Goodbye», «Bye» или «See you».",
          uz: "Biror kishi bilan uchrashganda «Hello» deysiz. Do‘stlar va oila a’zolariga oddiyroq qilib «Hi» deyish mumkin. Kun vaqtiga qarab ham salomlashiladi: «Good morning», «Good afternoon», «Good evening». Ketayotganda «Goodbye», «Bye» yoki «See you» deysiz.",
        },
        rules: [
          { en: "Good morning — in the morning, before 12:00.", ru: "Good morning — «Доброе утро»: утром, до 12 часов.", uz: "Good morning — «Xayrli tong»: ertalab, soat 12 gacha." },
          { en: "Good afternoon — from 12:00 to about 18:00.", ru: "Good afternoon — «Добрый день»: примерно с 12 до 18 часов.", uz: "Good afternoon — «Xayrli kun»: taxminan soat 12 dan 18 gacha." },
          { en: "Good evening — in the evening. “Good night” is not a hello: we say it before bed or when we leave late.", ru: "Good evening — «Добрый вечер». А «Good night» — не приветствие: так прощаются перед сном или поздно вечером.", uz: "Good evening — «Xayrli kech». «Good night» esa salomlashish emas: uni uxlashdan oldin yoki kechqurun xayrlashayotganda aytamiz." },
          { en: "“Hi”, “Bye” and “See you” are informal: for friends and family.", ru: "«Hi», «Bye» и «See you» — неформальные слова: для друзей и близких.", uz: "«Hi», «Bye» va «See you» — norasmiy so‘zlar: do‘stlar va yaqinlar uchun." },
        ],
      },
      {
        t: "explain",
        head: { en: "My name is… How are you?", ru: "Знакомимся: имя и «Как дела?»", uz: "Tanishuv: ism va «Qalaysiz?»" },
        body: {
          en: "To ask a name, say: What's your name? Answer: My name is Anna. Or short: I'm Anna. To ask how someone is, say: How are you? A usual answer is: I'm fine, thank you. And you?",
          ru: "Чтобы узнать имя, спросите: «What's your name?» — «Как тебя (вас) зовут?». Ответ: «My name is Anna» — «Меня зовут Анна» или короче: «I'm Anna» — «Я Анна». Вопрос «How are you?» значит «Как дела?», а обычный ответ на него: «I'm fine, thank you. And you?» — «Хорошо, спасибо. А у вас?»",
          uz: "Ismni so‘rash uchun «What's your name?» — «Ismingiz nima?» deysiz. Javob: «My name is Anna» — «Mening ismim Anna» yoki qisqaroq: «I'm Anna» — «Men Annaman». «How are you?» — «Qalaysiz?» degani, unga odatda «I'm fine, thank you. And you?» — «Yaxshi, rahmat. O‘zingiz-chi?» deb javob beriladi.",
        },
        rules: [
          { en: "What's = What is. I'm = I am.", ru: "What's — сокращённая форма от What is, I'm — от I am.", uz: "What's — What is ning, I'm esa I am ning qisqartma shakli." },
          { en: "Do not say “I Anna”. Say “I'm Anna” or “I am Anna”.", ru: "Нельзя сказать «I Anna»: в английском нужен глагол am — I am Anna / I'm Anna.", uz: "«I Anna» deb bo‘lmaydi: ingliz tilida am fe’li kerak — I am Anna / I'm Anna." },
          { en: "“You” is for a friend and for a teacher, for one person and for many people.", ru: "«You» значит и «ты», и «вы»: так обращаются и к другу, и к учителю.", uz: "«You» ham «sen», ham «siz» degani: do‘stga ham, o‘qituvchiga ham shunday murojaat qilinadi." },
        ],
        pattern: "My name is + name / I'm + name",
      },
      {
        t: "examples",
        items: [
          { en: "Hello! My name is Tom.", hl: "My name is", tr: { ru: "Здравствуйте! Меня зовут Том.", uz: "Salom! Mening ismim Tom." } },
          { en: "Hi, Anna! How are you?", hl: "How are you?", tr: { ru: "Привет, Анна! Как дела?", uz: "Salom, Anna! Qalaysan?" } },
          { en: "I'm fine, thank you. And you?", hl: "I'm fine", tr: { ru: "Хорошо, спасибо. А у тебя?", uz: "Yaxshi, rahmat. O‘zing-chi?" } },
          {
            en: "Good morning! What's your name?", hl: "What's your name?",
            tr: { ru: "Доброе утро! Как вас зовут?", uz: "Xayrli tong! Ismingiz nima?" },
            note: { en: "What's = What is.", ru: "What's — это сокращение от What is.", uz: "What's — What is ning qisqartmasi." },
          },
          { en: "Good evening! I'm Sara.", hl: "Good evening", tr: { ru: "Добрый вечер! Я Сара.", uz: "Xayrli kech! Men Saraman." } },
          { en: "Goodbye! See you tomorrow.", hl: "See you", tr: { ru: "До свидания! Увидимся завтра.", uz: "Xayr! Ertaga ko‘rishamiz." } },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "hello", ipa: "/həˈləʊ/", pos: "exclamation",
            def: { en: "a word you say when you meet someone", ru: "Приветствие: его говорят при встрече. Подходит и для друзей, и для незнакомых людей.", uz: "Uchrashganda aytiladigan salom so‘zi. Do‘stlarga ham, notanish odamlarga ham aytsa bo‘ladi." },
            tr: { ru: "здравствуйте; привет", uz: "salom; assalomu alaykum" },
            ex: "Hello, I'm Tom.", exTr: { ru: "Здравствуйте, я Том.", uz: "Salom, men Tomman." },
          },
          {
            w: "goodbye", ipa: "/ˌgʊdˈbaɪ/", pos: "exclamation",
            def: { en: "a word you say when you leave someone", ru: "Слово, которое говорят при расставании. Короткий вариант — bye.", uz: "Xayrlashganda aytiladigan so‘z. Qisqa shakli — bye." },
            tr: { ru: "до свидания", uz: "xayr; ko‘rishguncha" },
            ex: "Goodbye, Anna! See you!", exTr: { ru: "До свидания, Анна! Увидимся!", uz: "Xayr, Anna! Ko‘rishguncha!" },
          },
          {
            w: "name", ipa: "/neɪm/", pos: "noun",
            def: { en: "what people call you, for example Tom or Anna", ru: "Слово, которым называют человека, например Том или Анна.", uz: "Odamni chaqirish uchun ishlatiladigan so‘z, masalan, Tom yoki Anna." },
            tr: { ru: "имя", uz: "ism" },
            ex: "My name is Laylo.", exTr: { ru: "Меня зовут Лайло.", uz: "Mening ismim Laylo." },
          },
          {
            w: "fine", ipa: "/faɪn/", pos: "adjective",
            def: { en: "well, OK", ru: "Хорошо, в порядке. Так обычно отвечают на вопрос How are you?", uz: "Yaxshi, joyida. How are you? savoliga odatda shunday javob beriladi." },
            tr: { ru: "хорошо; в порядке", uz: "yaxshi; joyida" },
            ex: "I'm fine, thank you.", exTr: { ru: "Хорошо, спасибо.", uz: "Yaxshi, rahmat." },
          },
          {
            w: "thank you", ipa: "/ˈθæŋk juː/", pos: "phrase",
            def: { en: "words you say when someone helps you or gives you something", ru: "Слова благодарности: их говорят, когда вам помогли или что-то дали. Короче и проще — thanks.", uz: "Minnatdorchilik so‘zlari: sizga yordam berishganda yoki biror narsa berishganda aytiladi. Qisqaroq shakli — thanks." },
            tr: { ru: "спасибо", uz: "rahmat" },
            ex: "Thank you, Tom!", exTr: { ru: "Спасибо, Том!", uz: "Rahmat, Tom!" },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Anna", voice: "f", text: "Hello! I'm Anna. What's your name?", tr: { ru: "Привет! Я Анна. Как тебя зовут?", uz: "Salom! Men Annaman. Isming nima?" } },
          { who: "Tom", voice: "m", text: "Hi, Anna! My name is Tom.", tr: { ru: "Привет, Анна! Меня зовут Том.", uz: "Salom, Anna! Mening ismim Tom." } },
          { who: "Anna", voice: "f", text: "How are you, Tom?", tr: { ru: "Как дела, Том?", uz: "Qalaysan, Tom?" } },
          { who: "Tom", voice: "m", text: "I'm fine, thank you. And you?", tr: { ru: "Хорошо, спасибо. А у тебя?", uz: "Yaxshi, rahmat. O‘zing-chi?" } },
          { who: "Anna", voice: "f", text: "I'm fine, thank you. Bye, Tom!", tr: { ru: "Хорошо, спасибо. Пока, Том!", uz: "Yaxshi, rahmat. Xayr, Tom!" } },
          { who: "Tom", voice: "m", text: "Bye, Anna! See you!", tr: { ru: "Пока, Анна! Увидимся!", uz: "Xayr, Anna! Ko‘rishguncha!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I Anna.", right: "I'm Anna.",
            why: {
              en: "English needs the verb am here: I am Anna, or short: I'm Anna.",
              ru: "По-русски говорят «Я Анна» без глагола, а в английском нужен глагол am: I am Anna или коротко I'm Anna.",
              uz: "O‘zbek tilida «Men Annaman» deymiz, ingliz tilida esa alohida am fe’li kerak: I am Anna yoki qisqacha I'm Anna.",
            },
          },
          {
            wrong: "Good night, Tom! How are you?", right: "Good evening, Tom! How are you?",
            why: {
              en: "“Good night” is a goodbye before sleep. To say hello in the evening, say “Good evening”.",
              ru: "«Good night» — это прощание («Спокойной ночи»). Чтобы поздороваться вечером, говорят «Good evening».",
              uz: "«Good night» — xayrlashish («Xayrli tun»). Kechqurun salomlashish uchun «Good evening» deyiladi.",
            },
          },
          {
            wrong: "What is you name?", right: "What is your name?",
            why: {
              en: "“You” is the person. “Your” means “of you”: your name.",
              ru: "You — это «ты/вы», а your — «твой/ваш». Перед словом name нужно your: your name.",
              uz: "You — «sen/siz», your esa «sening/sizning». name so‘zidan oldin your kerak: your name.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-hello-e1", kind: "mc",
          instr: { en: "It is 9 o'clock in the morning. You meet your teacher. What do you say?", ru: "Сейчас 9 часов утра. Вы встречаете учителя. Что вы скажете?", uz: "Hozir ertalab soat 9. Siz o‘qituvchingizni uchratdingiz. Nima deysiz?" },
          prompt: "It's 9:00 in the morning. You say: …",
          options: ["Good evening!", "Good morning!", "Good night!", "Bye!"], answer: 1,
          wrong: {
            0: { en: "Good evening is for the evening, not the morning.", ru: "Good evening говорят вечером, а сейчас утро.", uz: "Good evening kechqurun aytiladi, hozir esa ertalab." },
            2: { en: "Good night is a goodbye before sleep.", ru: "Good night — это прощание перед сном.", uz: "Good night — uxlashdan oldin xayrlashish." },
          },
          hint: { en: "Look at the time: is it morning, afternoon or evening?", ru: "Посмотрите на время: сейчас утро, день или вечер?", uz: "Vaqtga qarang: hozir ertalabmi, kunduzmi yoki kechqurunmi?" },
          why: { en: "Before 12:00 we say “Good morning”.", ru: "До 12 часов здороваются словами «Good morning» — «Доброе утро».", uz: "Soat 12 gacha «Good morning» — «Xayrli tong» deb salomlashiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-hello-e2", kind: "match",
          instr: { en: "Match the English words with their meanings.", ru: "Соедините английские слова и выражения с их значениями.", uz: "Inglizcha so‘z va iboralarni ularning ma’nosi bilan moslang." },
          pairs: [
            { en: "Hello", m: { en: "you say it when you meet someone", ru: "Здравствуйте / Привет", uz: "Salom" } },
            { en: "Goodbye", m: { en: "you say it when you leave", ru: "До свидания", uz: "Xayr" } },
            { en: "Thank you", m: { en: "you say it when someone helps you", ru: "Спасибо", uz: "Rahmat" } },
            { en: "Good evening", m: { en: "hello in the evening", ru: "Добрый вечер", uz: "Xayrli kech" } },
            { en: "How are you?", m: { en: "a question: are you OK?", ru: "Как дела?", uz: "Qalaysiz?" } },
          ],
          hint: { en: "Start with the words you know best, then match the rest.", ru: "Начните с тех слов, которые вы уже помните, а потом соедините остальные.", uz: "Avval yaxshi eslab qolgan so‘zlaringizdan boshlang, keyin qolganlarini moslang." },
          why: {
            en: "Hello and Good evening are greetings, Goodbye is for leaving, Thank you is for saying thanks, and How are you? is a question about how someone is.",
            ru: "Hello и Good evening — приветствия, Goodbye — прощание, Thank you — благодарность, а How are you? — вопрос о том, как у человека дела.",
            uz: "Hello va Good evening — salomlashish, Goodbye — xayrlashish, Thank you — minnatdorchilik, How are you? esa hol-ahvol so‘rash.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-hello-e3", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
          prompt: "My ___ is Tom.", answer: ["name"],
          tr: { ru: "Меня зовут Том.", uz: "Mening ismim Tom." },
          hint: { en: "Remember the question: What's your …?", ru: "Вспомните вопрос «What's your …?» — «Как тебя зовут?».", uz: "«What's your …?» — «Isming nima?» savolini eslang." },
          why: { en: "“My name is Tom” means people call me Tom.", ru: "My name is Tom — дословно «Моё имя — Том», то есть «Меня зовут Том».", uz: "My name is Tom — so‘zma-so‘z «Mening ismim Tom»." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-hello-e4", kind: "order",
          instr: { en: "Put the words in order to make a question.", ru: "Составьте вопрос из слов.", uz: "So‘zlardan savol tuzing." },
          words: ["What's", "your", "name"], extra: ["you"],
          tr: { ru: "Как тебя зовут?", uz: "Isming nima?" },
          hint: { en: "The question starts with “What's”. One word is extra.", ru: "Вопрос начинается с What's. Одно слово лишнее.", uz: "Savol What's bilan boshlanadi. Bitta so‘z ortiqcha." },
          why: { en: "What's your name? We say “your name”, so the word “you” is not needed.", ru: "What's your name? Перед name нужно your («твой»), поэтому слово you лишнее.", uz: "What's your name? name oldidan your («sening») keladi, shuning uchun you so‘zi ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-hello-e5", kind: "listen",
          instr: { en: "Listen. Tom asks you a question. Choose the best answer.", ru: "Послушайте. Том задаёт вам вопрос. Выберите лучший ответ.", uz: "Tinglang. Tom sizga savol beradi. Eng yaxshi javobni tanlang." },
          say: "Hi! I'm Tom. How are you?",
          prompt: "What is a good answer?",
          options: ["I'm Tom.", "Goodbye!", "Good night!", "I'm fine, thank you. And you?"], answer: 3,
          hint: { en: "Listen to the end: what does Tom want to know?", ru: "Слушайте конец фразы: что Том хочет узнать?", uz: "Gapning oxiriga quloq soling: Tom nimani bilmoqchi?" },
          why: { en: "Tom asks “How are you?”, so a good answer is: I'm fine, thank you. And you?", ru: "Том спрашивает «How are you?» — «Как дела?», поэтому отвечаем: «I'm fine, thank you. And you?».", uz: "Tom «How are you?» — «Qalaysan?» deb so‘rayapti, shuning uchun «I'm fine, thank you. And you?» deb javob beramiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-hello-e6", kind: "fix",
          instr: { en: "Find the wrong word and correct it.", ru: "Найдите неправильное слово и исправьте его.", uz: "Noto‘g‘ri so‘zni toping va uni to‘g‘rilang." },
          sentence: "Hi! What is you name?", at: 3, answer: ["your"],
          hint: { en: "Look at the word before “name”.", ru: "Посмотрите на слово перед name.", uz: "name dan oldingi so‘zga qarang." },
          why: { en: "We say “your name”: your = of you. “You name” is wrong.", ru: "Правильно your name: your значит «твой/ваш». Сочетание «you name» неверно.", uz: "To‘g‘risi — your name: your «sening/sizning» degani. «you name» noto‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-hello-e7", kind: "multi",
          instr: { en: "Choose all the correct answers.", ru: "Выберите все правильные ответы.", uz: "Barcha to‘g‘ri javoblarni tanlang." },
          prompt: "What can you say when you leave?",
          options: ["Goodbye", "Hello", "See you", "Bye", "Good morning"], answer: [0, 2, 3],
          hint: { en: "Three answers are correct.", ru: "Правильных ответов три.", uz: "Uchta javob to‘g‘ri." },
          why: { en: "Goodbye, See you and Bye are for leaving. Hello and Good morning are for meeting.", ru: "Goodbye, See you и Bye говорят при прощании, а Hello и Good morning — при встрече.", uz: "Goodbye, See you va Bye xayrlashganda, Hello va Good morning esa uchrashganda aytiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-hello-e8", kind: "dict",
          instr: { en: "Listen and write what you hear.", ru: "Послушайте и запишите то, что слышите.", uz: "Tinglang va eshitganingizni yozing." },
          say: "Hello, my name is Tom.", answer: ["Hello, my name is Tom."],
          hint: { en: "There are five words. The first word is a greeting.", ru: "Здесь пять слов. Первое слово — приветствие.", uz: "Bu yerda beshta so‘z bor. Birinchi so‘z — salomlashish." },
          why: { en: "The sentence is “Hello, my name is Tom.”: a greeting and a name.", ru: "«Hello, my name is Tom.» — «Здравствуйте, меня зовут Том». Проверьте написание: name, is.", uz: "«Hello, my name is Tom.» — «Salom, mening ismim Tom». Yozilishini tekshiring: name, is." },
        },
      },
    ],
  },


  /* ======================================================================
     Pre-A1 · Unit 1 · Lesson 2: Numbers 0–20
     ====================================================================== */
  {
    id: "prea1-numbers", level: "prea1", unit: "prea1-u2", title: "Numbers 0–20", mins: 12,
    skills: ["vocabulary", "listening", "speaking"],
    goal: {
      en: "You will be able to count from 0 to 20, say your age and read a phone number.",
      ru: "Вы сможете считать от 0 до 20, называть свой возраст и читать номер телефона.",
      uz: "Siz 0 dan 20 gacha sanay olasiz, yoshingizni ayta olasiz va telefon raqamini o‘qiy olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Numbers 0–20", ru: "Числа от 0 до 20", uz: "0 dan 20 gacha sonlar" },
        body: {
          en: "Learn 0–12 by heart: zero, one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve. From 13 to 19, numbers end in -teen: thirteen, fourteen, fifteen … nineteen. Then comes twenty (20).",
          ru: "Числа от 0 до 12 нужно просто запомнить: zero, one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve. Числа от 13 до 19 оканчиваются на -teen: thirteen, fourteen, fifteen … nineteen. Дальше идёт twenty (20).",
          uz: "0 dan 12 gacha sonlarni yod olish kerak: zero, one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve. 13 dan 19 gacha sonlar -teen bilan tugaydi: thirteen, fourteen, fifteen … nineteen. Undan keyin twenty (20) keladi.",
        },
        rules: [
          { en: "-teen = 10 +: four + teen = fourteen (14), six + teen = sixteen (16).", ru: "-teen означает «+10»: four + teen = fourteen (14), six + teen = sixteen (16).", uz: "-teen «+10» degani: four + teen = fourteen (14), six + teen = sixteen (16)." },
          { en: "Careful with spelling: three → thirteen, five → fifteen, eight → eighteen (one t).", ru: "Будьте внимательны с написанием: three → thirteen, five → fifteen, eight → eighteen (одна буква t).", uz: "Yozilishiga e’tibor bering: three → thirteen, five → fifteen, eight → eighteen (bitta t harfi)." },
          { en: "In -teen numbers, say -teen strongly: fourTEEN, sixTEEN.", ru: "В числах на -teen ударение падает на -teen: fourTEEN, sixTEEN.", uz: "-teen bilan tugaydigan sonlarda urg‘u -teen ga tushadi: fourTEEN, sixTEEN." },
          { en: "11 (eleven) and 12 (twelve) do not end in -teen.", ru: "11 (eleven) и 12 (twelve) — особые слова, без -teen.", uz: "11 (eleven) va 12 (twelve) — alohida so‘zlar, ular -teen bilan tugamaydi." },
        ],
        pattern: "four + teen = fourteen",
      },
      {
        t: "explain",
        head: { en: "Age and phone numbers", ru: "Возраст и номер телефона", uz: "Yosh va telefon raqami" },
        body: {
          en: "To ask about age, say: How old are you? Answer: I'm 12. Or: I'm 12 years old. Read a phone number one digit at a time. For 0, people often say “oh”, like the letter O.",
          ru: "Возраст спрашивают так: «How old are you?» — «Сколько тебе лет?». Ответ: «I'm 12» или «I'm 12 years old». Номер телефона читают по одной цифре, а 0 часто называют «oh» — как букву O.",
          uz: "Yoshni «How old are you?» — «Necha yoshdasiz?» deb so‘rashadi. Javob: «I'm 12» yoki «I'm 12 years old». Telefon raqami har bir raqam alohida o‘qiladi, 0 ni esa ko‘pincha O harfiga o‘xshatib «oh» deyishadi.",
        },
        rules: [
          { en: "Age: I'm 12. / I'm 12 years old. Not: I have 12 years.", ru: "Возраст: I'm 12. / I'm 12 years old. Нельзя: I have 12 years.", uz: "Yosh: I'm 12. / I'm 12 years old. «I have 12 years» deb bo‘lmaydi." },
          { en: "Phone: 90 123 45 07 = nine oh, one two three, four five, oh seven.", ru: "Телефон: 90 123 45 07 читается так: nine oh, one two three, four five, oh seven.", uz: "Telefon: 90 123 45 07 bunday o‘qiladi: nine oh, one two three, four five, oh seven." },
          { en: "Two same digits together: 55 = double five (or five five).", ru: "Две одинаковые цифры подряд: 55 = double five (или five five).", uz: "Ketma-ket ikkita bir xil raqam: 55 = double five (yoki five five)." },
        ],
        pattern: "I'm + number (+ years old)",
      },
      {
        t: "examples",
        items: [
          { en: "How old are you? — I'm twelve.", hl: "How old are you?", tr: { ru: "Сколько тебе лет? — Мне двенадцать.", uz: "Necha yoshdasan? — O‘n ikki yoshdaman." } },
          { en: "I'm fifteen years old.", hl: "years old", tr: { ru: "Мне пятнадцать лет.", uz: "Men o‘n besh yoshdaman." } },
          {
            en: "My sister is eight.", hl: "eight",
            tr: { ru: "Моей сестре восемь лет.", uz: "Singlim sakkiz yoshda." },
            note: { en: "You can say the age without “years old”.", ru: "Возраст можно назвать и без years old.", uz: "Yoshni years old so‘zlarisiz ham aytish mumkin." },
          },
          {
            en: "My phone number is 90 123 45 07.", hl: "90 123 45 07",
            tr: { ru: "Мой номер телефона — 90 123 45 07.", uz: "Mening telefon raqamim — 90 123 45 07." },
            note: { en: "Say: nine oh, one two three, four five, oh seven.", ru: "Читается: nine oh, one two three, four five, oh seven.", uz: "O‘qilishi: nine oh, one two three, four five, oh seven." },
          },
          { en: "Twelve plus eight is twenty.", hl: "twenty", tr: { ru: "Двенадцать плюс восемь — двадцать.", uz: "O‘n ikkiga sakkizni qo‘shsak, yigirma bo‘ladi." } },
          { en: "Open your books at page seventeen.", hl: "seventeen", tr: { ru: "Откройте книги на странице семнадцать.", uz: "Kitoblaringizning o‘n yettinchi betini oching." } },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "zero", ipa: "/ˈzɪərəʊ/", pos: "number",
            def: { en: "the number 0", ru: "Число 0 — «ничего, ни одного». В номерах телефонов вместо zero часто говорят oh.", uz: "0 soni — «hech narsa». Telefon raqamlarida zero o‘rniga ko‘pincha oh deyiladi." },
            tr: { ru: "ноль", uz: "nol" },
            ex: "Ten minus ten is zero.", exTr: { ru: "Десять минус десять — ноль.", uz: "O‘ndan o‘nni ayirsak, nol bo‘ladi." },
          },
          {
            w: "twelve", ipa: "/twelv/", pos: "number",
            def: { en: "the number 12 (10 + 2)", ru: "Число 12. Особое слово без -teen; не забудьте букву v: twelve.", uz: "12 soni. -teen siz alohida so‘z; v harfini unutmang: twelve." },
            tr: { ru: "двенадцать", uz: "o‘n ikki" },
            ex: "My brother is twelve.", exTr: { ru: "Моему брату двенадцать лет.", uz: "Ukam o‘n ikki yoshda." },
          },
          {
            w: "fifteen", ipa: "/ˌfɪfˈtiːn/", pos: "number",
            def: { en: "the number 15 (10 + 5)", ru: "Число 15. Обратите внимание: пишется fif-, а не five-.", uz: "15 soni. E’tibor bering: five- emas, fif- deb yoziladi." },
            tr: { ru: "пятнадцать", uz: "o‘n besh" },
            ex: "The break is fifteen minutes.", exTr: { ru: "Перемена длится пятнадцать минут.", uz: "Tanaffus o‘n besh daqiqa davom etadi." },
          },
          {
            w: "twenty", ipa: "/ˈtwenti/", pos: "number",
            def: { en: "the number 20 (10 + 10)", ru: "Число 20, то есть два раза по десять.", uz: "20 soni, ya’ni ikki marta o‘n." },
            tr: { ru: "двадцать", uz: "yigirma" },
            ex: "I'm twenty years old.", exTr: { ru: "Мне двадцать лет.", uz: "Men yigirma yoshdaman." },
          },
          {
            w: "old", ipa: "/əʊld/", pos: "adjective",
            def: { en: "We use it to talk about age: How old are you? I'm 12 years old.", ru: "В вопросе How old are you? и в ответе … years old это слово говорит о возрасте (дословно — «старый»).", uz: "How old are you? savolida va … years old javobida bu so‘z yoshni bildiradi (so‘zma-so‘z — «qari, keksa»)." },
            tr: { ru: "старый; (о возрасте) … лет", uz: "qari, keksa; (yosh haqida) … yoshda" },
            ex: "How old is your sister?", exTr: { ru: "Сколько лет твоей сестре?", uz: "Singling necha yoshda?" },
          },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I have 12 years.", right: "I'm 12 years old.",
            why: {
              en: "In English we use “be” for age: I'm 12. Do not use “have”.",
              ru: "В английском возраст выражают глаголом to be: I'm 12 (дословно «я есть 12»). Глагол have («иметь») здесь не используется.",
              uz: "Ingliz tilida yosh to be fe’li bilan aytiladi: I'm 12. Bu yerda have («ega bo‘lmoq») fe’li ishlatilmaydi.",
            },
          },
          {
            wrong: "fiveteen", right: "fifteen",
            why: {
              en: "In fifteen, five changes to fif-. In the same way, three changes to thir-: thirteen.",
              ru: "В числе 15 five превращается в fif-: fifteen. Так же three → thirteen (не threeteen).",
              uz: "15 sonida five so‘zi fif- ga aylanadi: fifteen. Xuddi shunday: three → thirteen (threeteen emas).",
            },
          },
          {
            wrong: "I'm 12 year old.", right: "I'm 12 years old.",
            why: {
              en: "For more than one year, add -s: years. Only “one year old” has no -s.",
              ru: "Если лет больше одного, нужно years с окончанием -s. Без -s только 1 year old.",
              uz: "Bir yildan ortiq bo‘lsa, years (-s qo‘shimchasi bilan) ishlatiladi. Faqat 1 year old -s siz yoziladi.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e1", kind: "match",
          instr: { en: "Match the words with the numbers.", ru: "Соедините слова с числами.", uz: "So‘zlarni sonlar bilan moslang." },
          pairs: [
            { en: "thirteen", m: { en: "13", ru: "тринадцать (13)", uz: "o‘n uch (13)" } },
            { en: "three", m: { en: "3", ru: "три (3)", uz: "uch (3)" } },
            { en: "twelve", m: { en: "12", ru: "двенадцать (12)", uz: "o‘n ikki (12)" } },
            { en: "twenty", m: { en: "20", ru: "двадцать (20)", uz: "yigirma (20)" } },
            { en: "eleven", m: { en: "11", ru: "одиннадцать (11)", uz: "o‘n bir (11)" } },
          ],
          hint: { en: "Words with -teen are numbers from 13 to 19.", ru: "Слова на -teen — это числа от 13 до 19.", uz: "-teen bilan tugaydigan so‘zlar — 13 dan 19 gacha bo‘lgan sonlar." },
          why: { en: "three = 3, thirteen = 3 + 10 = 13, eleven = 11, twelve = 12, twenty = 20.", ru: "three = 3 (три), thirteen = 3 + 10 = 13 (тринадцать), eleven = 11 (одиннадцать), twelve = 12 (двенадцать), twenty = 20 (двадцать).", uz: "three = 3 (uch), thirteen = 3 + 10 = 13 (o‘n uch), eleven = 11 (o‘n bir), twelve = 12 (o‘n ikki), twenty = 20 (yigirma)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e2", kind: "mc",
          instr: { en: "Choose the correct spelling.", ru: "Выберите правильное написание.", uz: "To‘g‘ri yozilishini tanlang." },
          prompt: "How do you write 15?",
          options: ["fifteen", "fiveteen", "fivteen", "fiftin"], answer: 0,
          wrong: {
            1: { en: "Not five + teen: in this number, five changes to fif-.", ru: "Не five + teen: в этом числе пишется fif-.", uz: "five + teen emas: bu sonda fif- deb yoziladi." },
          },
          hint: { en: "Think of thirteen: three changes to thir- there.", ru: "Вспомните thirteen: там three тоже меняется на thir-.", uz: "thirteen ni eslang: u yerda ham three so‘zi thir- ga o‘zgaradi." },
          why: { en: "15 is fifteen: f-i-f-t-e-e-n.", ru: "15 пишется fifteen: f-i-f-t-e-e-n.", uz: "15 fifteen deb yoziladi: f-i-f-t-e-e-n." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e3", kind: "listen",
          instr: { en: "Listen and choose the phone number you hear.", ru: "Послушайте и выберите номер телефона, который вы услышали.", uz: "Tinglang va eshitgan telefon raqamingizni tanlang." },
          say: "My phone number is nine three, four oh seven, one eight, six two.",
          prompt: "What is the phone number?",
          options: ["93 470 18 62", "39 407 18 62", "93 407 18 62", "93 407 80 62"], answer: 2,
          hint: { en: "Remember: “oh” means 0.", ru: "Помните: «oh» — это 0.", uz: "Esda tuting: «oh» — bu 0." },
          why: { en: "nine three = 93, four oh seven = 407 (oh = 0), one eight = 18, six two = 62.", ru: "Мы слышим: nine three = 93, four oh seven = 407, one eight = 18, six two = 62. Помните: oh — это 0.", uz: "Eshitganimiz: nine three = 93, four oh seven = 407, one eight = 18, six two = 62. Esda tuting: oh — bu 0." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e4", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
          prompt: "How ___ are you? — I'm 14.", answer: ["old"],
          tr: { ru: "Сколько тебе лет? — Мне 14.", uz: "Necha yoshdasan? — 14 yoshdaman." },
          hint: { en: "This word is also in “… years old”.", ru: "Это слово есть и в выражении «… years old».", uz: "Bu so‘z «… years old» iborasida ham bor." },
          why: { en: "We ask about age like this: How old are you?", ru: "Возраст спрашивают вопросом How old are you? — дословно «Насколько ты старый?».", uz: "Yosh How old are you? savoli bilan so‘raladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e5", kind: "multi",
          instr: { en: "Choose all the correct answers.", ru: "Выберите все правильные ответы.", uz: "Barcha to‘g‘ri javoblarni tanlang." },
          prompt: "Which numbers end in -teen?",
          options: ["eleven", "fourteen", "twelve", "nineteen", "twenty"], answer: [1, 3],
          hint: { en: "-teen numbers are between 13 and 19.", ru: "Числа на -teen находятся между 13 и 19.", uz: "-teen bilan tugaydigan sonlar 13 va 19 oralig‘ida." },
          why: { en: "fourteen (14) and nineteen (19) end in -teen. Eleven and twelve are special words, and twenty is 20.", ru: "fourteen (14) и nineteen (19) оканчиваются на -teen. Eleven и twelve — особые слова, а twenty — это 20.", uz: "fourteen (14) va nineteen (19) -teen bilan tugaydi. eleven va twelve — alohida so‘zlar, twenty esa 20." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e6", kind: "order",
          instr: { en: "Put the words in order to make a sentence.", ru: "Составьте предложение из слов.", uz: "So‘zlardan gap tuzing." },
          words: ["I'm", "thirteen", "years", "old"], extra: ["have"],
          tr: { ru: "Мне тринадцать лет.", uz: "Men o‘n uch yoshdaman." },
          hint: { en: "Start with “I'm”. One word is not needed.", ru: "Начните с I'm. Одно слово лишнее.", uz: "I'm bilan boshlang. Bitta so‘z ortiqcha." },
          why: { en: "I'm thirteen years old. For age we use “I'm” (I am), not “have”.", ru: "I'm thirteen years old. Для возраста используется I'm (I am), а не have.", uz: "I'm thirteen years old. Yosh haqida I'm (I am) ishlatiladi, have emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e7", kind: "fix",
          instr: { en: "Find the wrong word and correct it.", ru: "Найдите неправильное слово и исправьте его.", uz: "Noto‘g‘ri so‘zni toping va uni to‘g‘rilang." },
          sentence: "Tom is eightteen years old.", at: 2, answer: ["eighteen", "18"],
          hint: { en: "Check the spelling of the number.", ru: "Проверьте написание числа.", uz: "Sonning yozilishini tekshiring." },
          why: { en: "Eighteen has only one t: eigh-teen.", ru: "В eighteen одна буква t: eigh-teen. Две t писать не нужно.", uz: "eighteen so‘zida bitta t harfi bor: eigh-teen. Ikkita t yozilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-numbers-e8", kind: "dict",
          instr: { en: "Listen and write what you hear.", ru: "Послушайте и запишите то, что слышите.", uz: "Tinglang va eshitganingizni yozing." },
          say: "I'm twelve years old.",
          answer: ["I'm twelve years old.", "I am twelve years old.", "I'm 12 years old.", "I am 12 years old."],
          hint: { en: "There are four words. You can write the number as a word or in digits.", ru: "Здесь четыре слова. Число можно написать словом или цифрами.", uz: "Bu yerda to‘rtta so‘z bor. Sonni so‘z bilan yoki raqam bilan yozish mumkin." },
          why: { en: "“I'm twelve years old.” means the person is 12.", ru: "«I'm twelve years old.» — «Мне двенадцать лет».", uz: "«I'm twelve years old.» — «Men o‘n ikki yoshdaman»." },
        },
      },
    ],
  },
];
