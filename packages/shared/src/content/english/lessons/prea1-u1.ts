/* English Academy · unit prea1-u1 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";

export const LESSONS: ELesson[] = [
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
];
