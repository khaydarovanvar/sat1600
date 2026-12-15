/* English Academy · unit prea1-u1 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "prea1-hello", level: "prea1", unit: "prea1-u1", title: "Hello and goodbye",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to say hello and goodbye at any time of day, say your name, and ask and answer “How are you?”.",
      ru: "Вы научитесь здороваться и прощаться в любое время дня, называть своё имя, а также спрашивать «Как дела?» и отвечать на этот вопрос.",
      uz: "Siz kunning istalgan vaqtida salomlashish va xayrlashishni, ismingizni aytishni hamda «Qalaysiz?» deb so‘rash va bu savolga javob berishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Hello and goodbye", ru: "Здороваемся и прощаемся", uz: "Salomlashish va xayrlashish" },
        body: {
          en: "When you meet someone, say “Hello”. With friends and family, you can say “Hi”. You can also say hello with the time of day: “Good morning”, “Good afternoon”, “Good evening”. When you leave, say “Goodbye”, “Bye” or “See you”. Hello is for everyone: a friend, a teacher, a shop assistant.",
          ru: "При встрече говорят «Hello» — это и «Здравствуйте», и «Привет». С друзьями и семьёй можно сказать проще: «Hi». Можно поздороваться и по времени суток: «Good morning» (утром), «Good afternoon» (днём), «Good evening» (вечером). Уходя, говорят «Goodbye», «Bye» или «See you». Слово Hello подходит для всех: для друга, учителя, продавца в магазине.",
          uz: "Biror kishi bilan uchrashganda «Hello» deysiz — bu ham «Assalomu alaykum», ham «Salom» degani. Do‘stlar va oila a’zolariga oddiyroq qilib «Hi» deyish mumkin. Kun vaqtiga qarab ham salomlashiladi: «Good morning» (ertalab), «Good afternoon» (kunduzi), «Good evening» (kechqurun). Ketayotganda «Goodbye», «Bye» yoki «See you» deysiz. Hello so‘zi hammaga mos: do‘stga ham, o‘qituvchiga ham, do‘kondagi sotuvchiga ham.",
        },
        rules: [
          { en: "Good morning — in the morning, before 12:00.", ru: "Good morning — «Доброе утро»: утром, до 12 часов.", uz: "Good morning — «Xayrli tong»: ertalab, soat 12 gacha." },
          { en: "Good afternoon — from 12:00 to about 18:00.", ru: "Good afternoon — «Добрый день»: примерно с 12 до 18 часов.", uz: "Good afternoon — «Xayrli kun»: taxminan soat 12 dan 18 gacha." },
          { en: "Good evening — in the evening. “Good night” is not a hello: we say it before bed or when we leave late.", ru: "Good evening — «Добрый вечер». А «Good night» — не приветствие: так прощаются перед сном или поздно вечером («Спокойной ночи»).", uz: "Good evening — «Xayrli kech». «Good night» esa salomlashish emas: uni uxlashdan oldin yoki kechqurun xayrlashayotganda aytamiz («Xayrli tun»)." },
          { en: "“Hi”, “Bye” and “See you” are informal: for friends and family. With a teacher or at work, “Hello” and “Goodbye” are safer.", ru: "«Hi», «Bye» и «See you» — неформальные слова: для друзей и близких. С учителем или на работе надёжнее сказать «Hello» и «Goodbye».", uz: "«Hi», «Bye» va «See you» — norasmiy so‘zlar: do‘stlar va yaqinlar uchun. O‘qituvchi bilan yoki ishda «Hello» va «Goodbye» deyish ma’qulroq." },
        ],
        pattern: "Hello / Hi · Good morning / afternoon / evening · Goodbye / Bye / See you · Good night",
      },
      {
        t: "explain",
        head: { en: "My name is… How are you?", ru: "Знакомимся: имя и «Как дела?»", uz: "Tanishuv: ism va «Qalaysiz?»" },
        body: {
          en: "To ask a name, say: What's your name? Answer: My name is Anna. Or short: I'm Anna. To ask how someone is, say: How are you? A usual answer is: I'm fine, thank you. And you? “How are you?” is a friendly hello. People do not want a long story about your health: give a short answer and ask back.",
          ru: "Чтобы узнать имя, спросите: «What's your name?» — «Как тебя (вас) зовут?». Ответ: «My name is Anna» — «Меня зовут Анна» или короче: «I'm Anna» — «Я Анна». Вопрос «How are you?» значит «Как дела?», а обычный ответ на него: «I'm fine, thank you. And you?» — «Хорошо, спасибо. А у вас?». Важно: How are you? — это скорее дружеское приветствие. Долгий рассказ о здоровье никто не ждёт: ответьте коротко и спросите в ответ.",
          uz: "Ismni so‘rash uchun «What's your name?» — «Ismingiz nima?» deysiz. Javob: «My name is Anna» — «Mening ismim Anna» yoki qisqaroq: «I'm Anna» — «Men Annaman». «How are you?» — «Qalaysiz?» degani, unga odatda «I'm fine, thank you. And you?» — «Yaxshi, rahmat. O‘zingiz-chi?» deb javob beriladi. Muhimi: How are you? — bu ko‘proq do‘stona salomlashish. Hech kim sog‘lig‘ingiz haqida uzun hikoya kutmaydi: qisqa javob bering va o‘zingiz ham so‘rang.",
        },
        rules: [
          { en: "What's = What is. I'm = I am.", ru: "What's — сокращённая форма от What is, I'm — от I am.", uz: "What's — What is ning, I'm esa I am ning qisqartma shakli." },
          { en: "Do not say “I Anna”. Say “I'm Anna” or “I am Anna”.", ru: "Нельзя сказать «I Anna»: в английском нужен глагол am — I am Anna / I'm Anna.", uz: "«I Anna» deb bo‘lmaydi: ingliz tilida am fe’li kerak — I am Anna / I'm Anna." },
          { en: "“You” is for a friend and for a teacher, for one person and for many people.", ru: "«You» значит и «ты», и «вы»: так обращаются и к другу, и к учителю.", uz: "«You» ham «sen», ham «siz» degani: do‘stga ham, o‘qituvchiga ham shunday murojaat qilinadi." },
          { en: "Answers to “How are you?”: I'm fine. · I'm OK. · I'm good. · Not bad. Then ask: And you?", ru: "Ответы на «How are you?»: I'm fine. · I'm OK. · I'm good. · Not bad. («Неплохо»). Потом спросите: And you?", uz: "«How are you?» savoliga javoblar: I'm fine. · I'm OK. · I'm good. · Not bad. («Yomon emas»). Keyin so‘rang: And you?" },
        ],
        pattern: "My name is + name / I'm + name",
      },
      {
        t: "explain",
        head: { en: "Thank you and a simple strategy", ru: "Спасибо и простая схема разговора", uz: "Rahmat va oddiy suhbat tartibi" },
        body: {
          en: "A first talk in English has four steps: 1) Hello. 2) Your name. 3) How are you? 4) Goodbye. Learn these four steps and you can start a talk with anyone. Say “Thank you” or “Thanks” when someone helps you or answers you.",
          ru: "Первый разговор на английском — это четыре шага: 1) поздороваться; 2) назвать имя; 3) спросить «How are you?»; 4) попрощаться. Выучите эти четыре шага — и вы сможете начать разговор с кем угодно. «Thank you» или короче «Thanks» говорят, когда вам помогли или ответили на вопрос.",
          uz: "Ingliz tilidagi birinchi suhbat to‘rt qadamdan iborat: 1) salomlashish; 2) ismni aytish; 3) «How are you?» deb so‘rash; 4) xayrlashish. Shu to‘rt qadamni o‘rganing — va istalgan odam bilan suhbat boshlay olasiz. Sizga yordam berishganda yoki savolingizga javob berishganda «Thank you» yoki qisqaroq «Thanks» deysiz.",
        },
        rules: [
          { en: "Thank you = Thanks. Not “Thanks you”.", ru: "Thank you = Thanks. Но не «Thanks you»: это ошибка.", uz: "Thank you = Thanks. Lekin «Thanks you» deb bo‘lmaydi: bu xato." },
          { en: "In English we say the name after the greeting: Hello, Madina! Good morning, Mr Smith!", ru: "Имя обычно ставят после приветствия: Hello, Madina! Good morning, Mr Smith!", uz: "Ism odatda salomdan keyin aytiladi: Hello, Madina! Good morning, Mr Smith!" },
          { en: "Good morning / afternoon / evening are for hello, not for goodbye. For goodbye, say Goodbye or Have a nice day!", ru: "Good morning / afternoon / evening — это приветствия, а не прощания. Уходя, говорят Goodbye или Have a nice day! («Хорошего дня!»).", uz: "Good morning / afternoon / evening — salomlashish uchun, xayrlashish uchun emas. Ketayotganda Goodbye yoki Have a nice day! («Kuningiz xayrli o‘tsin!») deyiladi." },
        ],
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
          { en: "Good afternoon, Mr Karimov!", hl: "Good afternoon", tr: { ru: "Добрый день, господин Каримов!", uz: "Xayrli kun, Karimov janoblari!" } },
          { en: "Good evening! I'm Sara.", hl: "Good evening", tr: { ru: "Добрый вечер! Я Сара.", uz: "Xayrli kech! Men Saraman." } },
          { en: "I'm OK, thanks.", hl: "OK", tr: { ru: "Нормально, спасибо.", uz: "Yaxshi, rahmat." } },
          { en: "Goodbye! See you tomorrow.", hl: "See you", tr: { ru: "До свидания! Увидимся завтра.", uz: "Xayr! Ertaga ko‘rishamiz." } },
          { en: "Bye, Timur!", hl: "Bye", tr: { ru: "Пока, Тимур!", uz: "Xayr, Timur!" } },
          {
            en: "Good night, Mum!", hl: "Good night",
            tr: { ru: "Спокойной ночи, мама!", uz: "Xayrli tun, oyi!" },
            note: { en: "Good night is a goodbye before sleep.", ru: "Good night — это прощание перед сном, а не приветствие.", uz: "Good night — uxlashdan oldingi xayrlashish, salomlashish emas." },
          },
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
            w: "hi", ipa: "/haɪ/", pos: "exclamation",
            def: { en: "an informal hello, for friends and family", ru: "Неформальное «привет»: для друзей и близких.", uz: "Norasmiy «salom»: do‘stlar va yaqinlar uchun." },
            tr: { ru: "привет", uz: "salom" },
            ex: "Hi, Madina!", exTr: { ru: "Привет, Мадина!", uz: "Salom, Madina!" },
          },
          {
            w: "goodbye", ipa: "/ˌɡʊdˈbaɪ/", pos: "exclamation",
            def: { en: "a word you say when you leave someone", ru: "Слово, которое говорят при расставании. Короткий вариант — bye.", uz: "Xayrlashganda aytiladigan so‘z. Qisqa shakli — bye." },
            tr: { ru: "до свидания", uz: "xayr; ko‘rishguncha" },
            ex: "Goodbye, Anna! See you!", exTr: { ru: "До свидания, Анна! Увидимся!", uz: "Xayr, Anna! Ko‘rishguncha!" },
          },
          {
            w: "bye", ipa: "/baɪ/", pos: "exclamation",
            def: { en: "a short, informal goodbye", ru: "Короткое неформальное «пока».", uz: "Qisqa, norasmiy «xayr»." },
            tr: { ru: "пока", uz: "xayr" },
            ex: "Bye, Tom!", exTr: { ru: "Пока, Том!", uz: "Xayr, Tom!" },
          },
          {
            w: "good morning", ipa: "/ɡʊd ˈmɔː.nɪŋ/", pos: "phrase",
            def: { en: "hello in the morning, before 12:00", ru: "Приветствие утром, до 12 часов.", uz: "Ertalabki salom, soat 12 gacha." },
            tr: { ru: "доброе утро", uz: "xayrli tong" },
            ex: "Good morning, teacher!", exTr: { ru: "Доброе утро, учитель!", uz: "Xayrli tong, ustoz!" },
          },
          {
            w: "good afternoon", ipa: "/ɡʊd ˌɑːf.təˈnuːn/", pos: "phrase",
            def: { en: "hello from 12:00 to about 18:00", ru: "Приветствие днём: примерно с 12 до 18 часов.", uz: "Kunduzgi salom: taxminan soat 12 dan 18 gacha." },
            tr: { ru: "добрый день", uz: "xayrli kun" },
            ex: "Good afternoon, Mr Brown.", exTr: { ru: "Добрый день, мистер Браун.", uz: "Xayrli kun, mister Braun." },
          },
          {
            w: "good evening", ipa: "/ɡʊd ˈiːv.nɪŋ/", pos: "phrase",
            def: { en: "hello in the evening", ru: "Приветствие вечером.", uz: "Kechqurungi salom." },
            tr: { ru: "добрый вечер", uz: "xayrli kech" },
            ex: "Good evening, Olga!", exTr: { ru: "Добрый вечер, Ольга!", uz: "Xayrli kech, Olga!" },
          },
          {
            w: "good night", ipa: "/ɡʊd ˈnaɪt/", pos: "phrase",
            def: { en: "goodbye before you go to bed", ru: "Прощание перед сном. Это НЕ приветствие.", uz: "Uxlashdan oldingi xayrlashish. Bu salomlashish EMAS." },
            tr: { ru: "спокойной ночи", uz: "xayrli tun" },
            ex: "Good night, Dad!", exTr: { ru: "Спокойной ночи, папа!", uz: "Xayrli tun, dada!" },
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
          {
            w: "see you", ipa: "/ˈsiː juː/", pos: "phrase",
            def: { en: "an informal goodbye: we will meet again", ru: "Неформальное прощание: «увидимся».", uz: "Norasmiy xayrlashish: «ko‘rishguncha»." },
            tr: { ru: "увидимся", uz: "ko‘rishguncha" },
            ex: "See you tomorrow, Aziz!", exTr: { ru: "Увидимся завтра, Азиз!", uz: "Ertaga ko‘rishamiz, Aziz!" },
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
        t: "dialog",
        lines: [
          { who: "Aziz", voice: "m2", text: "Good morning, Ms Smith!", tr: { ru: "Доброе утро, мисс Смит!", uz: "Xayrli tong, Smit xonim!" } },
          { who: "Ms Smith", voice: "f2", text: "Good morning, Aziz! How are you?", tr: { ru: "Доброе утро, Азиз! Как дела?", uz: "Xayrli tong, Aziz! Qalaysan?" } },
          { who: "Aziz", voice: "m2", text: "I'm good, thank you. And you?", tr: { ru: "Хорошо, спасибо. А у вас?", uz: "Yaxshi, rahmat. O‘zingiz-chi?" } },
          { who: "Ms Smith", voice: "f2", text: "I'm fine, thanks.", tr: { ru: "Хорошо, спасибо.", uz: "Yaxshi, rahmat." } },
          { who: "Aziz", voice: "m2", text: "Goodbye, Ms Smith! Have a nice day!", tr: { ru: "До свидания, мисс Смит! Хорошего дня!", uz: "Xayr, Smit xonim! Kuningiz xayrli o‘tsin!" } },
          { who: "Ms Smith", voice: "f2", text: "Thank you, Aziz. Goodbye!", tr: { ru: "Спасибо, Азиз. До свидания!", uz: "Rahmat, Aziz. Xayr!" } },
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
            wrong: "My name Aziz.", right: "My name is Aziz.",
            why: {
              en: "Do not forget is: My name is Aziz.",
              ru: "Не пропускайте is: My name is Aziz. В русском «Меня зовут Азиз» глагола-связки нет, а в английском он обязателен.",
              uz: "is ni tushirib qoldirmang: My name is Aziz. O‘zbekcha «Mening ismim Aziz» gapida bog‘lovchi fe’l yo‘q, ingliz tilida esa u albatta kerak.",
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
          {
            wrong: "Thanks you!", right: "Thank you! / Thanks!",
            why: {
              en: "Say “Thank you” or just “Thanks”. “Thanks you” is wrong.",
              ru: "Говорят «Thank you» или просто «Thanks». Смешанный вариант «Thanks you» — ошибка.",
              uz: "«Thank you» yoki shunchaki «Thanks» deyiladi. Aralash «Thanks you» shakli — xato.",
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
          say: "Hello, my name is Tom.", answer: ["Hello, my name is Tom.", "Hello my name is Tom"],
          hint: { en: "There are five words. The first word is a greeting.", ru: "Здесь пять слов. Первое слово — приветствие.", uz: "Bu yerda beshta so‘z bor. Birinchi so‘z — salomlashish." },
          why: { en: "The sentence is “Hello, my name is Tom.”: a greeting and a name.", ru: "«Hello, my name is Tom.» — «Здравствуйте, меня зовут Том». Проверьте написание: name, is.", uz: "«Hello, my name is Tom.» — «Salom, mening ismim Tom». Yozilishini tekshiring: name, is." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-hello-e9", kind: "listen", instr: LISTEN,
          say: "Good evening, Madina!",
          prompt: "When does he say it?",
          options: ["in the morning", "in the afternoon", "in the evening"], answer: 2,
          hint: { en: "Listen to the first two words.", ru: "Послушайте первые два слова.", uz: "Birinchi ikki so‘zga quloq soling." },
          why: { en: "“Good evening” is a hello in the evening.", ru: "«Good evening» — «Добрый вечер»: так здороваются вечером.", uz: "«Good evening» — «Xayrli kech»: kechqurun shunday salomlashiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-hello-e10", kind: "mc",
          instr: { en: "It is 11 o'clock at night. You go to bed. What do you say to your family?", ru: "Сейчас 11 часов вечера. Вы идёте спать. Что вы скажете семье?", uz: "Hozir kechki soat 11. Siz uxlashga ketyapsiz. Oilangizga nima deysiz?" },
          prompt: "You go to bed. You say: …",
          options: ["Good evening!", "Good night!", "Good afternoon!", "Hello!"], answer: 1,
          wrong: {
            0: { en: "Good evening is a hello, not a goodbye.", ru: "Good evening — это приветствие, а вы прощаетесь.", uz: "Good evening — salomlashish, siz esa xayrlashyapsiz." },
          },
          hint: { en: "You are leaving before sleep.", ru: "Вы прощаетесь перед сном.", uz: "Siz uxlashdan oldin xayrlashyapsiz." },
          why: { en: "Before sleep we say “Good night”.", ru: "Перед сном говорят «Good night» — «Спокойной ночи».", uz: "Uxlashdan oldin «Good night» — «Xayrli tun» deyiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-hello-e11", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
          prompt: "I'm fine, ___ you. And you?", answer: ["thank"],
          tr: { ru: "Хорошо, спасибо. А у тебя?", uz: "Yaxshi, rahmat. O‘zing-chi?" },
          hint: { en: "Two words mean “спасибо / rahmat”: ___ you.", ru: "«Спасибо» по-английски — два слова: ___ you.", uz: "«Rahmat» inglizchada ikki so‘z: ___ you." },
          why: { en: "Thank you = спасибо / rahmat.", ru: "Thank you — «спасибо».", uz: "Thank you — «rahmat»." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-hello-e12", kind: "order", instr: ORDER_Q,
          words: ["How", "are", "you"], extra: ["is"],
          tr: { ru: "Как дела?", uz: "Qalaysiz?" },
          hint: { en: "Start with “How”. One word is extra.", ru: "Начните с How. Одно слово лишнее.", uz: "How bilan boshlang. Bitta so‘z ortiqcha." },
          why: { en: "How are you? With “you” we use “are”, not “is”.", ru: "How are you? С you используется are, а не is.", uz: "How are you? you bilan is emas, are ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-hello-e13", kind: "match",
          instr: { en: "Match the greeting with the time.", ru: "Соедините приветствие со временем.", uz: "Salomni vaqt bilan moslang." },
          pairs: [
            { en: "Good morning", m: { en: "08:00", ru: "08:00 (утро)", uz: "08:00 (ertalab)" } },
            { en: "Good afternoon", m: { en: "14:00", ru: "14:00 (день)", uz: "14:00 (kunduzi)" } },
            { en: "Good evening", m: { en: "19:00", ru: "19:00 (вечер)", uz: "19:00 (kechqurun)" } },
            { en: "Good night", m: { en: "23:00, before bed", ru: "23:00, перед сном", uz: "23:00, uxlashdan oldin" } },
          ],
          hint: { en: "morning → afternoon → evening → night.", ru: "утро → день → вечер → ночь.", uz: "tong → kun → kech → tun." },
          why: { en: "Morning is before 12:00, afternoon is 12:00–18:00, evening is after 18:00, and Good night is for bed.", ru: "Утро — до 12:00, день — с 12:00 до 18:00, вечер — после 18:00, а Good night говорят перед сном.", uz: "Tong — soat 12:00 gacha, kun — 12:00 dan 18:00 gacha, kech — 18:00 dan keyin, Good night esa uxlashdan oldin aytiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-hello-e14", kind: "dict", instr: DICT,
          say: "Good morning, Aziz!", answer: ["Good morning, Aziz!", "Good morning Aziz"],
          hint: { en: "Three words: a greeting and a name.", ru: "Три слова: приветствие и имя.", uz: "Uchta so‘z: salom va ism." },
          why: { en: "Good morning, Aziz! A name starts with a capital letter.", ru: "Good morning, Aziz! Имя пишется с большой буквы.", uz: "Good morning, Aziz! Ism bosh harf bilan yoziladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-hello-e15", kind: "fix", instr: FIX,
          sentence: "Good morning! My name are Timur.", at: 4, answer: ["is"],
          hint: { en: "My name … Timur. Which little word is right?", ru: "My name … Timur. Какое короткое слово здесь нужно?", uz: "My name … Timur. Bu yerda qaysi qisqa so‘z kerak?" },
          why: { en: "My name is Timur. “Name” is one thing, so we use is.", ru: "My name is Timur. Имя — одно, поэтому нужен is, а не are.", uz: "My name is Timur. Ism — bitta, shuning uchun are emas, is kerak." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "You are B. Play A's line, then say B's line aloud. Use the four steps: hello, name, how are you, goodbye.",
          ru: "Вы — B. Включите реплику A, затем скажите вслух реплику B. Используйте четыре шага: приветствие, имя, «как дела», прощание.",
          uz: "Siz — B. A ning gapini ijro eting, so‘ng B ning gapini ovoz chiqarib ayting. To‘rt qadamdan foydalaning: salom, ism, hol-ahvol, xayrlashish.",
        },
        lines: [
          { who: "A", voice: "f", text: "Hello! I'm Dilnoza. What's your name?", tr: { ru: "Привет! Я Дилноза. Как тебя зовут?", uz: "Salom! Men Dilnozaman. Isming nima?" } },
          { who: "B", voice: "m", text: "Hi, Dilnoza! My name is Timur.", tr: { ru: "Привет, Дилноза! Меня зовут Тимур.", uz: "Salom, Dilnoza! Mening ismim Timur." } },
          { who: "A", voice: "f", text: "How are you, Timur?", tr: { ru: "Как дела, Тимур?", uz: "Qalaysan, Timur?" } },
          { who: "B", voice: "m", text: "I'm fine, thank you. And you?", tr: { ru: "Хорошо, спасибо. А у тебя?", uz: "Yaxshi, rahmat. O‘zing-chi?" } },
          { who: "A", voice: "f", text: "I'm OK, thanks. Bye!", tr: { ru: "Нормально, спасибо. Пока!", uz: "Yaxshi, rahmat. Xayr!" } },
          { who: "B", voice: "m", text: "Bye! See you!", tr: { ru: "Пока! Увидимся!", uz: "Xayr! Ko‘rishguncha!" } },
        ],
      },
      {
        t: "write", min: 12,
        prompt: {
          en: "Write a short talk with a new friend: say hello, say your name, ask “How are you?”, answer, and say goodbye.",
          ru: "Напишите короткий разговор с новым другом: поздоровайтесь, назовите своё имя, спросите «How are you?», ответьте и попрощайтесь.",
          uz: "Yangi do‘st bilan qisqa suhbat yozing: salomlashing, ismingizni ayting, «How are you?» deb so‘rang, javob bering va xayrlashing.",
        },
        model: "Hello! My name is Aziz. What's your name? Hi, I'm Olga. How are you? I'm fine, thank you. And you? I'm OK. Bye! See you!",
        modelTr: {
          ru: "Привет! Меня зовут Азиз. Как тебя зовут? Привет, я Ольга. Как дела? Хорошо, спасибо. А у тебя? Нормально. Пока! Увидимся!",
          uz: "Salom! Mening ismim Aziz. Isming nima? Salom, men Olgaman. Qalaysan? Yaxshi, rahmat. O‘zing-chi? Yaxshi. Xayr! Ko‘rishguncha!",
        },
        tips: [
          { en: "Start names with a capital letter: Aziz, Olga.", ru: "Имена пишутся с большой буквы: Aziz, Olga.", uz: "Ismlar bosh harf bilan yoziladi: Aziz, Olga." },
          { en: "Put ? at the end of a question: How are you?", ru: "В конце вопроса ставьте знак ?: How are you?", uz: "Savol oxiriga ? belgisini qo‘ying: How are you?" },
        ],
      },
    ],
    quiz: [
      {
        id: "prea1-hello-q1", kind: "mc", instr: CHOOSE,
        prompt: "It's 8 p.m. You meet a friend. You say: …",
        options: ["Good morning!", "Good evening!", "Good night!"], answer: 1,
        hint: { en: "8 p.m. = 20:00. Are you meeting or leaving?", ru: "8 p.m. = 20:00. Вы встречаетесь или прощаетесь?", uz: "8 p.m. = 20:00. Siz uchrashyapsizmi yoki xayrlashyapsizmi?" },
        why: { en: "At 20:00 we say hello with “Good evening”. Good night is a goodbye.", ru: "В 20:00 здороваются словами «Good evening». Good night — это прощание.", uz: "Soat 20:00 da «Good evening» deb salomlashiladi. Good night — xayrlashish." },
      },
      {
        id: "prea1-hello-q2", kind: "fill",
        instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
        prompt: "Hello! What's ___ name?", answer: ["your"],
        tr: { ru: "Здравствуйте! Как вас зовут?", uz: "Salom! Ismingiz nima?" },
        hint: { en: "Not “you” — the word means “of you”.", ru: "Не you — нужно слово «твой/ваш».", uz: "you emas — «sening/sizning» degan so‘z kerak." },
        why: { en: "What's your name? your = твой / ваш / sening / sizning.", ru: "What's your name? your — «твой/ваш».", uz: "What's your name? your — «sening/sizning»." },
      },
      {
        id: "prea1-hello-q3", kind: "listen", instr: LISTEN,
        say: "Bye, Anna! See you tomorrow!",
        prompt: "Is he meeting Anna or leaving?",
        options: ["He is meeting Anna.", "He is leaving."], answer: 1,
        hint: { en: "Listen for Bye and See you.", ru: "Обратите внимание на Bye и See you.", uz: "Bye va See you so‘zlariga e’tibor bering." },
        why: { en: "Bye and See you tomorrow are for leaving.", ru: "Bye и See you tomorrow говорят при прощании.", uz: "Bye va See you tomorrow xayrlashganda aytiladi." },
      },
      {
        id: "prea1-hello-q4", kind: "order", instr: ORDER,
        words: ["Bye", "see", "you", "tomorrow"], extra: ["are"],
        tr: { ru: "Пока, увидимся завтра.", uz: "Xayr, ertaga ko‘rishamiz." },
        hint: { en: "Start with a short goodbye. One word is extra.", ru: "Начните с короткого прощания. Одно слово лишнее.", uz: "Qisqa xayrlashuvdan boshlang. Bitta so‘z ortiqcha." },
        why: { en: "Bye, see you tomorrow. “See you” has no are.", ru: "Bye, see you tomorrow. В выражении see you нет слова are.", uz: "Bye, see you tomorrow. see you iborasida are so‘zi yo‘q." },
      },
      {
        id: "prea1-hello-q5", kind: "mc", instr: CHOOSE,
        prompt: "How are you?",
        options: ["I'm Tom.", "Fine, thanks. And you?", "Goodbye.", "My name is Tom."], answer: 1,
        hint: { en: "The question is about how you are, not your name.", ru: "Вопрос о том, как у вас дела, а не о вашем имени.", uz: "Savol ismingiz haqida emas, ahvolingiz haqida." },
        why: { en: "A short answer and a question back: Fine, thanks. And you?", ru: "Короткий ответ и встречный вопрос: Fine, thanks. And you?", uz: "Qisqa javob va qarshi savol: Fine, thanks. And you?" },
      },
    ],
  },
  {
    id: "prea1-alphabet", level: "prea1", unit: "prea1-u1", title: "The English alphabet",
    mins: 15, skills: ["pronunciation", "listening", "vocabulary"],
    goal: {
      en: "You will know the 26 letters of English, their names, capital and small letters, and the letters that Russian and Uzbek speakers often mix up.",
      ru: "Вы узнаете 26 букв английского алфавита, их названия, заглавные и строчные буквы, а также буквы, которые русско- и узбекоговорящие часто путают.",
      uz: "Siz ingliz alifbosining 26 ta harfini, ularning nomlarini, bosh va kichik harflarni hamda o‘zbek va rus tilida so‘zlashuvchilar ko‘p adashtiradigan harflarni bilib olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "26 letters: names and groups", ru: "26 букв: названия и группы", uz: "26 ta harf: nomlari va guruhlari" },
        body: {
          en: "The English alphabet has 26 letters. Every letter has a capital (big) form and a small form: A a, B b, C c. Every letter also has a NAME. Learn the names in sound groups: letters in one group rhyme. This is the easy way to remember them.",
          ru: "В английском алфавите 26 букв. У каждой буквы есть заглавная (большая) и строчная (маленькая) форма: A a, B b, C c. И у каждой буквы есть НАЗВАНИЕ. Названия удобно учить группами: буквы в одной группе рифмуются, звучат похоже. Так их легче запомнить. Внимание: английские названия не такие, как в русском или узбекском — «а», «бэ», «цэ» здесь не работают.",
          uz: "Ingliz alifbosida 26 ta harf bor. Har bir harfning bosh (katta) va kichik shakli bor: A a, B b, C c. Har bir harfning NOMI ham bor. Nomlarni tovush guruhlari bo‘yicha o‘rganish qulay: bir guruhdagi harflar qofiyadosh, bir-biriga o‘xshab eshitiladi. Shunday eslab qolish oson. Diqqat: inglizcha nomlar o‘zbek lotin alifbosidagidek emas — «a», «be», «se» bu yerda to‘g‘ri kelmaydi.",
        },
        rules: [
          { en: "/eɪ/ like “day”: A, H, J, K", ru: "/eɪ/ (как «эй»): A, H, J, K", uz: "/eɪ/ («ey» kabi): A, H, J, K" },
          { en: "/iː/ like “see”: B, C, D, E, G, P, T, V", ru: "/iː/ (долгое «и»): B, C, D, E, G, P, T, V", uz: "/iː/ (cho‘ziq «i»): B, C, D, E, G, P, T, V" },
          { en: "/e/ like “egg”: F, L, M, N, S, X, Z (zed)", ru: "/e/ (как «э» в начале): F (эф), L (эл), M (эм), N (эн), S (эс), X (экс), Z (зэд)", uz: "/e/ (boshida «e»): F (ef), L (el), M (em), N (en), S (es), X (eks), Z (zed)" },
          { en: "/aɪ/ like “my”: I, Y · /əʊ/ like “no”: O · /uː/ like “you”: Q, U, W · /ɑː/ like “car”: R", ru: "/aɪ/ («ай»): I, Y · /əʊ/ («оу»): O · /uː/ («ю»): Q, U, W · /ɑː/ (долгое «а»): R", uz: "/aɪ/ («ay»): I, Y · /əʊ/ («ou»): O · /uː/ («yu»): Q, U, W · /ɑː/ (cho‘ziq «a»): R" },
        ],
        pattern: "A H J K · B C D E G P T V · F L M N S X Z · I Y · O · Q U W · R",
      },
      {
        t: "explain",
        head: { en: "Letters that are easy to mix up", ru: "Буквы, которые легко перепутать", uz: "Oson adashtiriladigan harflar" },
        body: {
          en: "Some English letter names sound like DIFFERENT letters in Russian or Uzbek. Be careful with E and I, G and J, and with H, W, Y and R.",
          ru: "Некоторые английские буквы называются так, что русскому уху слышится совсем другая буква. Особенно осторожно с парами E и I, G и J, а также с H, W, Y и R.",
          uz: "Ba’zi inglizcha harflarning nomi o‘zbek qulog‘iga butunlay boshqa harfdek eshitiladi. Ayniqsa E va I, G va J juftlari hamda H, W, Y va R harflariga e’tibor bering.",
        },
        rules: [
          { en: "E = /iː/ (sounds like Russian «и»). I = /aɪ/ («ай»). Do not mix them!", ru: "E читается /iː/ — как русское «и». А I — /aɪ/, «ай». Их легко перепутать!", uz: "E harfi /iː/ — o‘zbekcha «i» kabi o‘qiladi. I esa /aɪ/ — «ay». Ularni adashtirmang!" },
          { en: "G = /dʒiː/ («джи»). J = /dʒeɪ/ («джей»).", ru: "G = /dʒiː/ («джи»), J = /dʒeɪ/ («джей»). Различие — только в гласной на конце.", uz: "G = /dʒiː/ («ji»), J = /dʒeɪ/ («jey»). Farq — faqat oxirgi unlida." },
          { en: "H = /eɪtʃ/ («эйч»), not «аш» or «ха».", ru: "H = /eɪtʃ/ («эйч»), а не «аш» и не «ха».", uz: "H = /eɪtʃ/ («eych»), «ha» emas." },
          { en: "W = /ˈdʌb.əl.juː/ (“double U”). Y = /waɪ/ («уай»), not «игрек». R = /ɑː/ (a long «а», no r sound in British English).", ru: "W = /ˈdʌb.əl.juː/ («дабл ю» — «двойная U»). Y = /waɪ/ («уай»), а не «игрек». R = /ɑː/ — долгое «а», в британском варианте без звука «р».", uz: "W = /ˈdʌb.əl.juː/ («dabl yu» — «qo‘sh U»). Y = /waɪ/ («uay»), «igrek» emas. R = /ɑː/ — cho‘ziq «a», britancha talaffuzda «r» tovushisiz." },
        ],
      },
      {
        t: "explain",
        head: { en: "Vowels and consonants; names and sounds", ru: "Гласные и согласные; название и звук", uz: "Unli va undosh; nom va tovush" },
        body: {
          en: "Five letters are vowels: A, E, I, O, U. The other 21 letters are consonants (Y is sometimes a vowel too). A letter's NAME and its SOUND in a word are often different: the name of A is /eɪ/, but in “cat” it sounds /æ/. So do not read English words letter by letter like Russian or Uzbek words.",
          ru: "Пять букв — гласные: A, E, I, O, U. Остальные 21 — согласные (Y иногда тоже бывает гласной). ВАЖНО: название буквы и её звук в слове часто разные. Буква A называется /eɪ/, а в слове cat звучит /æ/. Поэтому английские слова нельзя читать «по буквам», как русские: английское написание и произношение часто не совпадают.",
          uz: "Beshta harf unli: A, E, I, O, U. Qolgan 21 tasi undosh (Y ba’zan unli ham bo‘ladi). MUHIM: harfning nomi va uning so‘z ichidagi tovushi ko‘pincha har xil. A harfining nomi /eɪ/, lekin cat so‘zida u /æ/ bo‘lib eshitiladi. Shuning uchun inglizcha so‘zlarni o‘zbekcha so‘zlar kabi harfma-harf o‘qib bo‘lmaydi: inglizcha yozilish va talaffuz ko‘pincha mos kelmaydi.",
        },
        rules: [
          { en: "Vowels: A E I O U. Consonants: B C D F G H J K L M N P Q R S T V W X Y Z.", ru: "Гласные: A E I O U. Согласные: B C D F G H J K L M N P Q R S T V W X Y Z.", uz: "Unlilar: A E I O U. Undoshlar: B C D F G H J K L M N P Q R S T V W X Y Z." },
          { en: "Capital letters for names, cities and the first word of a sentence: Anna, London. Small letters for most other words: apple, book.", ru: "Заглавные буквы — в именах, названиях городов и в начале предложения: Anna, London. Остальные слова пишутся строчными: apple, book.", uz: "Bosh harflar — ismlarda, shahar nomlarida va gap boshida: Anna, London. Boshqa so‘zlar kichik harf bilan yoziladi: apple, book." },
          { en: "Careful with small letters b, d, p, q: they look alike.", ru: "Осторожно со строчными b, d, p, q: они похожи друг на друга.", uz: "Kichik b, d, p, q harflariga ehtiyot bo‘ling: ular bir-biriga o‘xshaydi." },
          { en: "Uzbek Latin uses the same shapes, but English names are different: Uzbek X is /x/, English X is /eks/; English Q is /kjuː/ and almost always comes with U (queen).", ru: "В узбекской латинице те же формы букв, но английские названия другие: узбекская X — это звук «х», а английская X — /eks/; английская Q — /kjuː/ и почти всегда идёт вместе с U (queen).", uz: "O‘zbek lotin alifbosida harflar shakli bir xil, lekin inglizcha nomlari boshqa: o‘zbekcha X — «x» tovushi, inglizcha X esa /eks/; inglizcha Q — /kjuː/ va deyarli doim U bilan keladi (queen)." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "A is for apple.", hl: "A", tr: { ru: "A — как в слове apple (яблоко).", uz: "A — apple (olma) so‘zidagi kabi." } },
          { en: "B is for book.", hl: "B", tr: { ru: "B — как в слове book (книга).", uz: "B — book (kitob) so‘zidagi kabi." } },
          { en: "Big A, small a.", hl: "small a", tr: { ru: "Большая (заглавная) A, маленькая (строчная) a.", uz: "Katta (bosh) A, kichik a." } },
          {
            en: "E is for egg.", hl: "E",
            tr: { ru: "E — как в слове egg (яйцо).", uz: "E — egg (tuxum) so‘zidagi kabi." },
            note: { en: "The NAME of E is /iː/, but in “egg” it sounds /e/.", ru: "Название буквы E — /iː/, а в слове egg она звучит /e/.", uz: "E harfining NOMI /iː/, lekin egg so‘zida u /e/ bo‘lib eshitiladi." },
          },
          { en: "I is for ice cream.", hl: "I", tr: { ru: "I — как в слове ice cream (мороженое).", uz: "I — ice cream (muzqaymoq) so‘zidagi kabi." } },
          { en: "G is for girl.", hl: "G", tr: { ru: "G — как в слове girl (девочка).", uz: "G — girl (qiz bola) so‘zidagi kabi." } },
          { en: "J is for juice.", hl: "J", tr: { ru: "J — как в слове juice (сок).", uz: "J — juice (sharbat) so‘zidagi kabi." } },
          { en: "H is for house.", hl: "H", tr: { ru: "H — как в слове house (дом).", uz: "H — house (uy) so‘zidagi kabi." } },
          { en: "W is for water.", hl: "W", tr: { ru: "W — как в слове water (вода).", uz: "W — water (suv) so‘zidagi kabi." } },
          { en: "Y is for yes.", hl: "Y", tr: { ru: "Y — как в слове yes (да).", uz: "Y — yes (ha) so‘zidagi kabi." } },
          { en: "R is for red.", hl: "R", tr: { ru: "R — как в слове red (красный).", uz: "R — red (qizil) so‘zidagi kabi." } },
          {
            en: "The last letter is Z.", hl: "Z",
            tr: { ru: "Последняя буква — Z.", uz: "Oxirgi harf — Z." },
            note: { en: "British English: Z = /zed/. American English: Z = /ziː/.", ru: "В британском английском Z = /zed/ («зэд»), в американском — /ziː/ («зи»).", uz: "Britancha: Z = /zed/ («zed»), amerikacha: Z = /ziː/ («zi»)." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "alphabet", ipa: "/ˈæl.fə.bet/", pos: "noun",
            def: { en: "all the letters of a language, from A to Z", ru: "Все буквы языка по порядку, от A до Z.", uz: "Tilning barcha harflari tartib bilan, A dan Z gacha." },
            tr: { ru: "алфавит", uz: "alifbo" },
            ex: "The English alphabet has 26 letters.", exTr: { ru: "В английском алфавите 26 букв.", uz: "Ingliz alifbosida 26 ta harf bor." },
          },
          {
            w: "letter", ipa: "/ˈlet.ə/", pos: "noun",
            def: { en: "one sign of the alphabet, for example A or B", ru: "Один знак алфавита, например A или B. (Ещё letter — это «письмо».)", uz: "Alifboning bitta belgisi, masalan, A yoki B. (letter yana «xat» degani ham.)" },
            tr: { ru: "буква", uz: "harf" },
            ex: "A is the first letter.", exTr: { ru: "A — первая буква.", uz: "A — birinchi harf." },
          },
          {
            w: "vowel", ipa: "/ˈvaʊ.əl/", pos: "noun",
            def: { en: "one of the letters A, E, I, O, U", ru: "Гласная буква: A, E, I, O, U.", uz: "Unli harf: A, E, I, O, U." },
            tr: { ru: "гласная", uz: "unli" },
            ex: "O is a vowel.", exTr: { ru: "O — гласная.", uz: "O — unli harf." },
          },
          {
            w: "consonant", ipa: "/ˈkɒn.sə.nənt/", pos: "noun",
            def: { en: "a letter that is not a vowel, for example B, T or M", ru: "Согласная буква: любая буква, кроме гласных, например B, T, M.", uz: "Undosh harf: unlidan boshqa har qanday harf, masalan, B, T, M." },
            tr: { ru: "согласная", uz: "undosh" },
            ex: "B is a consonant.", exTr: { ru: "B — согласная.", uz: "B — undosh harf." },
          },
          {
            w: "apple", ipa: "/ˈæp.əl/", pos: "noun",
            def: { en: "a round red or green fruit", ru: "Яблоко: круглый красный или зелёный фрукт. Начинается с буквы A.", uz: "Olma: dumaloq qizil yoki yashil meva. A harfi bilan boshlanadi." },
            tr: { ru: "яблоко", uz: "olma" },
            ex: "A is for apple.", exTr: { ru: "A — как в слове «яблоко».", uz: "A — «olma» so‘zidagi kabi." },
          },
          {
            w: "book", ipa: "/bʊk/", pos: "noun",
            def: { en: "a thing with pages that you read", ru: "Книга: то, что читают. Начинается с буквы B.", uz: "Kitob: o‘qiladigan narsa. B harfi bilan boshlanadi." },
            tr: { ru: "книга", uz: "kitob" },
            ex: "This is my English book.", exTr: { ru: "Это моя книга по английскому.", uz: "Bu mening ingliz tili kitobim." },
          },
          {
            w: "egg", ipa: "/eɡ/", pos: "noun",
            def: { en: "a round white or brown thing from a hen; we eat it", ru: "Яйцо. Начинается с буквы E, но звук здесь /e/, а не /iː/.", uz: "Tuxum. E harfi bilan boshlanadi, lekin bu yerda tovush /iː/ emas, /e/." },
            tr: { ru: "яйцо", uz: "tuxum" },
            ex: "E is for egg.", exTr: { ru: "E — как в слове «яйцо».", uz: "E — «tuxum» so‘zidagi kabi." },
          },
          {
            w: "girl", ipa: "/ɡɜːl/", pos: "noun",
            def: { en: "a young female person", ru: "Девочка. Буква G здесь звучит как «г».", uz: "Qiz bola. G harfi bu yerda «g» kabi o‘qiladi." },
            tr: { ru: "девочка", uz: "qiz bola" },
            ex: "G is for girl.", exTr: { ru: "G — как в слове «девочка».", uz: "G — «qiz bola» so‘zidagi kabi." },
          },
          {
            w: "juice", ipa: "/dʒuːs/", pos: "noun",
            def: { en: "a drink from fruit, for example apple juice", ru: "Сок: напиток из фруктов. Буква J звучит как «дж».", uz: "Sharbat: mevadan tayyorlangan ichimlik. J harfi «j» kabi o‘qiladi." },
            tr: { ru: "сок", uz: "sharbat" },
            ex: "I like apple juice.", exTr: { ru: "Я люблю яблочный сок.", uz: "Men olma sharbatini yaxshi ko‘raman." },
          },
          {
            w: "house", ipa: "/haʊs/", pos: "noun",
            def: { en: "a building where a family lives", ru: "Дом. Буква H звучит как лёгкий выдох «х».", uz: "Uy. H harfi yengil «h» tovushi kabi o‘qiladi." },
            tr: { ru: "дом", uz: "uy" },
            ex: "H is for house.", exTr: { ru: "H — как в слове «дом».", uz: "H — «uy» so‘zidagi kabi." },
          },
          {
            w: "water", ipa: "/ˈwɔː.tə/", pos: "noun",
            def: { en: "the clear drink from the tap", ru: "Вода. Звук W — губы трубочкой, как короткое «у», а не «в».", uz: "Suv. W tovushi — lablar cho‘chchaygan, qisqa «u» kabi, «v» emas." },
            tr: { ru: "вода", uz: "suv" },
            ex: "W is for water.", exTr: { ru: "W — как в слове «вода».", uz: "W — «suv» so‘zidagi kabi." },
          },
          {
            w: "yes", ipa: "/jes/", pos: "exclamation",
            def: { en: "the opposite of no", ru: "Да. Буква Y в начале слова звучит как «й».", uz: "Ha. Y harfi so‘z boshida «y» kabi o‘qiladi." },
            tr: { ru: "да", uz: "ha" },
            ex: "Yes, it's Y.", exTr: { ru: "Да, это Y.", uz: "Ha, bu Y." },
          },
          {
            w: "red", ipa: "/red/", pos: "adjective",
            def: { en: "the colour of blood and of many apples", ru: "Красный. Английский звук r мягче русского «р»: язык не вибрирует.", uz: "Qizil. Inglizcha r tovushi o‘zbekcha «r» dan yumshoq: til titramaydi." },
            tr: { ru: "красный", uz: "qizil" },
            ex: "I have a red apple.", exTr: { ru: "У меня красное яблоко.", uz: "Menda qizil olma bor." },
          },
        ],
      },
      {
        t: "listen",
        title: "The alphabet in groups",
        intro: {
          en: "Listen to the teacher. She says the alphabet, then the letters that are easy to mix up. Listen first, then repeat.",
          ru: "Послушайте учителя. Она говорит алфавит, а затем буквы, которые легко перепутать. Сначала послушайте, потом повторите.",
          uz: "O‘qituvchini tinglang. U alifboni, keyin esa oson adashtiriladigan harflarni aytadi. Avval tinglang, keyin takrorlang.",
        },
        lines: [
          { who: "Teacher", voice: "f", text: "Hello, class! Listen: A, B, C, D, E, F, G.", tr: { ru: "Здравствуйте, класс! Слушайте: A, B, C, D, E, F, G.", uz: "Salom, sinf! Tinglang: A, B, C, D, E, F, G." } },
          { who: "Teacher", voice: "f", text: "H, I, J, K, L, M, N, O, P.", tr: { ru: "H, I, J, K, L, M, N, O, P.", uz: "H, I, J, K, L, M, N, O, P." } },
          { who: "Teacher", voice: "f", text: "Q, R, S, T, U, V, W, X, Y, Z.", tr: { ru: "Q, R, S, T, U, V, W, X, Y, Z.", uz: "Q, R, S, T, U, V, W, X, Y, Z." } },
          { who: "Teacher", voice: "f", text: "Now listen: E and I. E is for egg. I is for ice cream.", tr: { ru: "А теперь послушайте: E и I. E — как в egg. I — как в ice cream.", uz: "Endi tinglang: E va I. E — egg dagi kabi. I — ice cream dagi kabi." } },
          { who: "Teacher", voice: "f", text: "G and J. G is for girl. J is for juice.", tr: { ru: "G и J. G — как в girl. J — как в juice.", uz: "G va J. G — girl dagi kabi. J — juice dagi kabi." } },
          { who: "Teacher", voice: "f", text: "H is for house. W is for water. Y is for yes. R is for red. Very good!", tr: { ru: "H — как в house. W — как в water. Y — как в yes. R — как в red. Очень хорошо!", uz: "H — house dagi kabi. W — water dagi kabi. Y — yes dagi kabi. R — red dagi kabi. Juda yaxshi!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I = /iː/ («и»)", right: "I = /aɪ/ («ай»); E = /iː/",
            why: {
              en: "The English letter that sounds like «и» is E. The letter I is /aɪ/, like the word “I” (я).",
              ru: "Английская буква, которая звучит как «и», — это E. А буква I называется /aɪ/, как слово I («я»).",
              uz: "O‘zbekcha «i» ga o‘xshab eshitiladigan inglizcha harf — bu E. I harfining nomi esa /aɪ/, xuddi I («men») so‘zidek.",
            },
          },
          {
            wrong: "G = /dʒeɪ/", right: "G = /dʒiː/; J = /dʒeɪ/",
            why: {
              en: "G rhymes with B, C, D (/iː/). J rhymes with A, K (/eɪ/).",
              ru: "G рифмуется с B, C, D (/iː/), а J — с A и K (/eɪ/).",
              uz: "G harfi B, C, D bilan qofiyadosh (/iː/), J esa A va K bilan (/eɪ/).",
            },
          },
          {
            wrong: "H = «аш» / «ха»", right: "H = /eɪtʃ/",
            why: {
              en: "H is /eɪtʃ/. It rhymes with A, J, K.",
              ru: "H называется /eɪtʃ/ («эйч»). Название «аш» — из французского и немецкого, в английском так не говорят.",
              uz: "H harfining nomi /eɪtʃ/ («eych»). O‘zbek alifbosidagi «ha» nomi bu yerda to‘g‘ri kelmaydi.",
            },
          },
          {
            wrong: "Y = «игрек»", right: "Y = /waɪ/",
            why: {
              en: "Y sounds like the word “why”: /waɪ/.",
              ru: "Y называется /waɪ/ — как слово why («почему»). «Игрек» — это французское название из математики.",
              uz: "Y harfining nomi /waɪ/ — why («nima uchun») so‘zidek. «Igrek» — matematikadagi fransuzcha nom.",
            },
          },
          {
            wrong: "R = «эр» (with a strong rolled r)", right: "R = /ɑː/",
            why: {
              en: "In British English the name of R is a long /ɑː/, with no r sound.",
              ru: "В британском английском R называется долгим /ɑː/ — без раскатистого «р».",
              uz: "Britancha talaffuzda R harfining nomi cho‘ziq /ɑː/ — titroq «r» siz.",
            },
          },
          {
            wrong: "C = «цэ»", right: "C = /siː/",
            why: {
              en: "C is /siː/, like the word “see”. It rhymes with B, D, E.",
              ru: "C называется /siː/, как слово see («видеть»). Звука «ц» в английском нет.",
              uz: "C harfining nomi /siː/, see («ko‘rmoq») so‘zidek. Ingliz tilida «ts» tovushi yo‘q.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-alphabet-e1", kind: "mc", instr: CHOOSE,
          prompt: "How many letters are in the English alphabet?",
          options: ["24", "26", "29", "33"], answer: 1,
          wrong: {
            2: { en: "29 is the Uzbek Latin alphabet (with o‘, g‘, sh, ch, ng and ’).", ru: "29 — это узбекский латинский алфавит (вместе с o‘, g‘, sh, ch, ng и ’).", uz: "29 — bu o‘zbek lotin alifbosi (o‘, g‘, sh, ch, ng va ’ bilan)." },
            3: { en: "33 is the Russian alphabet.", ru: "33 буквы — в русском алфавите.", uz: "33 ta harf — rus alifbosida." },
          },
          hint: { en: "From A to Z.", ru: "От A до Z.", uz: "A dan Z gacha." },
          why: { en: "English has 26 letters: 5 vowels and 21 consonants.", ru: "В английском 26 букв: 5 гласных и 21 согласная.", uz: "Ingliz tilida 26 ta harf bor: 5 ta unli va 21 ta undosh." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-alphabet-e2", kind: "listen",
          instr: { en: "Listen and choose the letter you hear.", ru: "Послушайте и выберите букву, которую слышите.", uz: "Tinglang va eshitgan harfingizni tanlang." },
          say: "The letter E.",
          prompt: "Which letter?",
          options: ["A", "E", "I", "Y"], answer: 1,
          wrong: { 2: { en: "I is /aɪ/. You heard /iː/.", ru: "I звучит /aɪ/ («ай»), а вы услышали /iː/.", uz: "I — /aɪ/ («ay»), siz esa /iː/ ni eshitdingiz." } },
          hint: { en: "It sounds like «и».", ru: "Звучит как «и».", uz: "«i» ga o‘xshab eshitiladi." },
          why: { en: "/iː/ is the letter E.", ru: "/iː/ — это буква E.", uz: "/iː/ — bu E harfi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-alphabet-e3", kind: "listen",
          instr: { en: "Listen and choose the letter you hear.", ru: "Послушайте и выберите букву, которую слышите.", uz: "Tinglang va eshitgan harfingizni tanlang." },
          say: "The letter I.",
          prompt: "Which letter?",
          options: ["E", "A", "I", "Y"], answer: 2,
          wrong: {
            0: { en: "E is /iː/. You heard /aɪ/.", ru: "E звучит /iː/, а вы услышали /aɪ/.", uz: "E — /iː/, siz esa /aɪ/ ni eshitdingiz." },
            3: { en: "Y is /waɪ/, with a /w/ at the start.", ru: "Y звучит /waɪ/ — в начале есть /w/.", uz: "Y — /waɪ/, boshida /w/ bor." },
          },
          hint: { en: "It sounds like «ай».", ru: "Звучит как «ай».", uz: "«ay» ga o‘xshab eshitiladi." },
          why: { en: "/aɪ/ is the letter I.", ru: "/aɪ/ — это буква I.", uz: "/aɪ/ — bu I harfi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-alphabet-e4", kind: "listen",
          instr: { en: "Listen and choose the letter you hear.", ru: "Послушайте и выберите букву, которую слышите.", uz: "Tinglang va eshitgan harfingizni tanlang." },
          say: "The letter G.",
          prompt: "Which letter?",
          options: ["J", "G", "Z", "C"], answer: 1,
          wrong: { 0: { en: "J is /dʒeɪ/. You heard /dʒiː/.", ru: "J звучит /dʒeɪ/ («джей»), а вы услышали /dʒiː/ («джи»).", uz: "J — /dʒeɪ/ («jey»), siz esa /dʒiː/ («ji») ni eshitdingiz." } },
          hint: { en: "«джи» — /dʒiː/.", ru: "«джи» — /dʒiː/.", uz: "«ji» — /dʒiː/." },
          why: { en: "/dʒiː/ is G. It rhymes with B, C, D.", ru: "/dʒiː/ — это G. Она рифмуется с B, C, D.", uz: "/dʒiː/ — bu G. U B, C, D bilan qofiyadosh." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-alphabet-e5", kind: "listen",
          instr: { en: "Listen and choose the letter you hear.", ru: "Послушайте и выберите букву, которую слышите.", uz: "Tinglang va eshitgan harfingizni tanlang." },
          say: "The letter Y.",
          prompt: "Which letter?",
          options: ["W", "I", "Y", "U"], answer: 2,
          hint: { en: "It sounds like the word “why”.", ru: "Звучит как слово why.", uz: "why so‘ziga o‘xshab eshitiladi." },
          why: { en: "/waɪ/ is the letter Y.", ru: "/waɪ/ («уай») — это буква Y.", uz: "/waɪ/ («uay») — bu Y harfi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-alphabet-e6", kind: "listen",
          instr: { en: "Listen and choose the letter you hear.", ru: "Послушайте и выберите букву, которую слышите.", uz: "Tinglang va eshitgan harfingizni tanlang." },
          say: "The letter H.",
          prompt: "Which letter?",
          options: ["A", "K", "H", "X"], answer: 2,
          hint: { en: "/eɪtʃ/ — «эйч».", ru: "/eɪtʃ/ — «эйч».", uz: "/eɪtʃ/ — «eych»." },
          why: { en: "/eɪtʃ/ is H. It rhymes with A, J, K but ends in /tʃ/.", ru: "/eɪtʃ/ — это H. Начинается как A, J, K, но заканчивается на /tʃ/ («ч»).", uz: "/eɪtʃ/ — bu H. A, J, K kabi boshlanadi, lekin /tʃ/ («ch») bilan tugaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-alphabet-e7", kind: "match",
          instr: { en: "Match the vowel with its name.", ru: "Соедините гласную букву с её названием.", uz: "Unli harfni uning nomi bilan moslang." },
          pairs: [
            { en: "A", m: { en: "/eɪ/ like “day”", ru: "/eɪ/ — «эй»", uz: "/eɪ/ — «ey»" } },
            { en: "E", m: { en: "/iː/ like “see”", ru: "/iː/ — «и»", uz: "/iː/ — «i»" } },
            { en: "I", m: { en: "/aɪ/ like “my”", ru: "/aɪ/ — «ай»", uz: "/aɪ/ — «ay»" } },
            { en: "O", m: { en: "/əʊ/ like “no”", ru: "/əʊ/ — «оу»", uz: "/əʊ/ — «ou»" } },
            { en: "U", m: { en: "/juː/ like “you”", ru: "/juː/ — «ю»", uz: "/juː/ — «yu»" } },
          ],
          hint: { en: "Start with A and U: they are the easiest.", ru: "Начните с A и U: они самые лёгкие.", uz: "A va U dan boshlang: ular eng osoni." },
          why: { en: "A /eɪ/, E /iː/, I /aɪ/, O /əʊ/, U /juː/. Remember: E is «и», I is «ай».", ru: "A /eɪ/, E /iː/, I /aɪ/, O /əʊ/, U /juː/. Запомните: E — «и», I — «ай».", uz: "A /eɪ/, E /iː/, I /aɪ/, O /əʊ/, U /juː/. Eslab qoling: E — «i», I — «ay»." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-alphabet-e8", kind: "multi",
          instr: { en: "Choose all the vowels.", ru: "Выберите все гласные буквы.", uz: "Barcha unli harflarni tanlang." },
          prompt: "Which letters are vowels?",
          options: ["A", "B", "E", "K", "O", "T"], answer: [0, 2, 4],
          hint: { en: "There are five vowels: A, E, I, O, U.", ru: "Гласных пять: A, E, I, O, U.", uz: "Unlilar beshta: A, E, I, O, U." },
          why: { en: "A, E and O are vowels. B, K and T are consonants.", ru: "A, E и O — гласные. B, K и T — согласные.", uz: "A, E va O — unlilar. B, K va T — undoshlar." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-alphabet-e9", kind: "fill",
          instr: { en: "Write the missing letter.", ru: "Впишите пропущенную букву.", uz: "Tushib qolgan harfni yozing." },
          prompt: "A, B, C, ___, E, F", answer: ["D"],
          hint: { en: "The fourth letter.", ru: "Четвёртая буква.", uz: "To‘rtinchi harf." },
          why: { en: "A, B, C, D, E, F. D = /diː/.", ru: "A, B, C, D, E, F. D называется /diː/.", uz: "A, B, C, D, E, F. D ning nomi /diː/." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-alphabet-e10", kind: "fill",
          instr: { en: "Write the missing letter.", ru: "Впишите пропущенную букву.", uz: "Tushib qolgan harfni yozing." },
          prompt: "W, X, Y, ___", answer: ["Z"],
          hint: { en: "The last letter of the alphabet.", ru: "Последняя буква алфавита.", uz: "Alifboning oxirgi harfi." },
          why: { en: "Z is the last letter: /zed/ in British English.", ru: "Z — последняя буква. В британском английском она называется /zed/.", uz: "Z — oxirgi harf. Britancha uning nomi /zed/." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-alphabet-e11", kind: "mc", instr: CHOOSE,
          prompt: "Which three letters rhyme (have the same sound)?",
          options: ["B, C, D", "A, E, I", "F, G, H", "O, Q, R"], answer: 0,
          hint: { en: "Say them aloud: /biː/, /siː/, /diː/…", ru: "Произнесите вслух: /biː/, /siː/, /diː/…", uz: "Ovoz chiqarib ayting: /biː/, /siː/, /diː/…" },
          why: { en: "B, C, D all end in /iː/. A, E, I are all different: /eɪ/, /iː/, /aɪ/.", ru: "B, C, D заканчиваются на /iː/. А A, E, I звучат по-разному: /eɪ/, /iː/, /aɪ/.", uz: "B, C, D hammasi /iː/ bilan tugaydi. A, E, I esa har xil: /eɪ/, /iː/, /aɪ/." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-alphabet-e12", kind: "mc", instr: CHOOSE,
          prompt: "Which is the small letter of Q?",
          options: ["p", "q", "d", "b"], answer: 1,
          hint: { en: "Q has a tail on the right side.", ru: "У Q «хвостик» справа внизу.", uz: "Q ning «dumi» o‘ng tomonda pastda." },
          why: { en: "Q → q. Be careful: b, d, p, q look alike.", ru: "Q → q. Будьте внимательны: b, d, p, q похожи.", uz: "Q → q. Ehtiyot bo‘ling: b, d, p, q bir-biriga o‘xshaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-alphabet-e13", kind: "order",
          instr: { en: "Put the letters in alphabetical order.", ru: "Расставьте буквы в алфавитном порядке.", uz: "Harflarni alifbo tartibida joylashtiring." },
          words: ["G", "H", "I", "J", "K"],
          hint: { en: "Start with G.", ru: "Начните с G.", uz: "G dan boshlang." },
          why: { en: "…F, G, H, I, J, K, L…", ru: "…F, G, H, I, J, K, L…", uz: "…F, G, H, I, J, K, L…" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-alphabet-e14", kind: "dict",
          instr: { en: "Listen and write the letters.", ru: "Послушайте и запишите буквы.", uz: "Tinglang va harflarni yozing." },
          say: "A, B, C.", answer: ["A, B, C.", "A B C", "ABC"],
          hint: { en: "The first three letters.", ru: "Первые три буквы.", uz: "Birinchi uchta harf." },
          why: { en: "A, B, C — /eɪ/, /biː/, /siː/.", ru: "A, B, C — /eɪ/, /biː/, /siː/.", uz: "A, B, C — /eɪ/, /biː/, /siː/." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-alphabet-e15", kind: "dict",
          instr: { en: "Listen and write the letters.", ru: "Послушайте и запишите буквы.", uz: "Tinglang va harflarni yozing." },
          say: "E, I, G, J.", answer: ["E, I, G, J.", "E I G J", "EIGJ"],
          hint: { en: "Four tricky letters: «и», «ай», «джи», «джей».", ru: "Четыре трудные буквы: «и», «ай», «джи», «джей».", uz: "To‘rtta qiyin harf: «i», «ay», «ji», «jey»." },
          why: { en: "E /iː/, I /aɪ/, G /dʒiː/, J /dʒeɪ/.", ru: "E /iː/, I /aɪ/, G /dʒiː/, J /dʒeɪ/.", uz: "E /iː/, I /aɪ/, G /dʒiː/, J /dʒeɪ/." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-alphabet-e16", kind: "listen",
          instr: { en: "Listen to the teacher. Choose the correct answer.", ru: "Послушайте учителя. Выберите правильный ответ.", uz: "O‘qituvchini tinglang. To‘g‘ri javobni tanlang." },
          say: "W is for water.",
          prompt: "Which letter does she say?",
          options: ["V", "U", "W", "Y"], answer: 2,
          hint: { en: "“double U”.", ru: "«дабл ю» — «двойная U».", uz: "«dabl yu» — «qo‘sh U»." },
          why: { en: "W = /ˈdʌb.əl.juː/: W is for water.", ru: "W = /ˈdʌb.əl.juː/: W — как в water.", uz: "W = /ˈdʌb.əl.juː/: W — water dagi kabi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-alphabet-e17", kind: "fix", instr: FIX,
          sentence: "There are 25 letters in English.", at: 2, answer: ["26", "twenty-six"],
          hint: { en: "Count from A to Z.", ru: "Посчитайте от A до Z.", uz: "A dan Z gacha sanang." },
          why: { en: "There are 26 letters in English.", ru: "В английском 26 букв.", uz: "Ingliz tilida 26 ta harf bor." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat each line. Say the letters slowly and clearly.",
          ru: "Слушайте и повторяйте каждую строку. Произносите буквы медленно и чётко.",
          uz: "Har bir qatorni tinglang va takrorlang. Harflarni sekin va aniq ayting.",
        },
        lines: [
          { voice: "f", text: "A, B, C, D, E, F, G." },
          { voice: "f", text: "H, I, J, K, L, M, N, O, P." },
          { voice: "f", text: "Q, R, S, T, U, V." },
          { voice: "f", text: "W, X, Y, Z." },
          { voice: "f", text: "E and I. G and J.", tr: { ru: "E и I. G и J.", uz: "E va I. G va J." } },
          { voice: "f", text: "H, W, Y, R.", tr: { ru: "H, W, Y, R.", uz: "H, W, Y, R." } },
        ],
      },
      {
        t: "write", min: 15,
        prompt: {
          en: "Write the letters of your name, one line for each letter: “T is for tea.” Use small words you know or find in a dictionary.",
          ru: "Напишите буквы своего имени, по одной строке на каждую букву: «T is for tea.» Используйте простые слова, которые знаете или нашли в словаре.",
          uz: "Ismingiz harflarini yozing, har bir harf uchun bitta qator: «T is for tea.» O‘zingiz biladigan yoki lug‘atdan topgan oddiy so‘zlardan foydalaning.",
        },
        model: "T is for tea. I is for ice cream. M is for milk. U is for umbrella. R is for red.",
        modelTr: {
          ru: "T — как в tea (чай). I — как в ice cream (мороженое). M — как в milk (молоко). U — как в umbrella (зонт). R — как в red (красный).",
          uz: "T — tea (choy) dagi kabi. I — ice cream (muzqaymoq) dagi kabi. M — milk (sut) dagi kabi. U — umbrella (soyabon) dagi kabi. R — red (qizil) dagi kabi.",
        },
        tips: [
          { en: "Write the letter as a capital: T, not t.", ru: "Букву пишите заглавной: T, а не t.", uz: "Harfni bosh harf bilan yozing: t emas, T." },
          { en: "Say each line aloud when you finish.", ru: "Закончив, прочитайте каждую строку вслух.", uz: "Tugatgach, har bir qatorni ovoz chiqarib o‘qing." },
        ],
      },
    ],
    quiz: [
      {
        id: "prea1-alphabet-q1", kind: "listen",
        instr: { en: "Listen and choose the letter you hear.", ru: "Послушайте и выберите букву, которую слышите.", uz: "Tinglang va eshitgan harfingizni tanlang." },
        say: "The letter J.",
        prompt: "Which letter?",
        options: ["G", "J", "A", "K"], answer: 1,
        hint: { en: "«джей» — /dʒeɪ/.", ru: "«джей» — /dʒeɪ/.", uz: "«jey» — /dʒeɪ/." },
        why: { en: "/dʒeɪ/ is J. G is /dʒiː/.", ru: "/dʒeɪ/ — это J. А G — /dʒiː/.", uz: "/dʒeɪ/ — bu J. G esa /dʒiː/." },
      },
      {
        id: "prea1-alphabet-q2", kind: "mc", instr: CHOOSE,
        prompt: "Which letter sounds like «и» (/iː/)?",
        options: ["I", "E", "Y", "A"], answer: 1,
        hint: { en: "It is not the letter I!", ru: "Это не буква I!", uz: "Bu I harfi emas!" },
        why: { en: "E = /iː/. I = /aɪ/.", ru: "E = /iː/. I = /aɪ/.", uz: "E = /iː/. I = /aɪ/." },
      },
      {
        id: "prea1-alphabet-q3", kind: "fill",
        instr: { en: "Write the missing letter.", ru: "Впишите пропущенную букву.", uz: "Tushib qolgan harfni yozing." },
        prompt: "K, L, ___, N, O", answer: ["M"],
        hint: { en: "It comes after L.", ru: "Она идёт после L.", uz: "U L dan keyin keladi." },
        why: { en: "K, L, M, N, O.", ru: "K, L, M, N, O.", uz: "K, L, M, N, O." },
      },
      {
        id: "prea1-alphabet-q4", kind: "multi", instr: { en: "Choose all the consonants.", ru: "Выберите все согласные буквы.", uz: "Barcha undosh harflarni tanlang." },
        prompt: "Which letters are consonants?",
        options: ["U", "R", "I", "W", "S"], answer: [1, 3, 4],
        hint: { en: "Vowels: A, E, I, O, U. The rest are consonants.", ru: "Гласные: A, E, I, O, U. Остальные — согласные.", uz: "Unlilar: A, E, I, O, U. Qolganlari — undoshlar." },
        why: { en: "R, W and S are consonants. U and I are vowels.", ru: "R, W и S — согласные. U и I — гласные.", uz: "R, W va S — undoshlar. U va I — unlilar." },
      },
      {
        id: "prea1-alphabet-q5", kind: "dict",
        instr: { en: "Listen and write the letters.", ru: "Послушайте и запишите буквы.", uz: "Tinglang va harflarni yozing." },
        say: "H, Y, R.", answer: ["H, Y, R.", "H Y R", "HYR"],
        hint: { en: "«эйч», «уай», «а-а».", ru: "«эйч», «уай», «а-а».", uz: "«eych», «uay», «a-a»." },
        why: { en: "H /eɪtʃ/, Y /waɪ/, R /ɑː/.", ru: "H /eɪtʃ/, Y /waɪ/, R /ɑː/.", uz: "H /eɪtʃ/, Y /waɪ/, R /ɑː/." },
      },
    ],
  },
  {
    id: "prea1-spell", level: "prea1", unit: "prea1-u1", title: "Spelling your name",
    mins: 15, skills: ["speaking", "listening", "writing"],
    goal: {
      en: "You will be able to ask “How do you spell…?”, spell your name and your city letter by letter, say double letters and read an email address aloud.",
      ru: "Вы научитесь спрашивать «How do you spell…?», произносить по буквам своё имя и название города, называть двойные буквы и читать вслух адрес электронной почты.",
      uz: "Siz «How do you spell…?» deb so‘rashni, ismingiz va shahringiz nomini harflab aytishni, qo‘sh harflarni aytishni hamda elektron pochta manzilini ovoz chiqarib o‘qishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How do you spell…?", ru: "Как это пишется? — How do you spell…?", uz: "Qanday yoziladi? — How do you spell…?" },
        body: {
          en: "English spelling is not easy, so people often ask: How do you spell your name? Then you say the letters one by one: A-Z-I-Z. To ask again, say: Sorry? or Can you spell that, please? Say the letters slowly, in small groups, and stop a little after each group: K-A-R… I-M-O-V.",
          ru: "Английское написание трудное даже для самих англичан, поэтому люди часто спрашивают: «How do you spell your name?» — «Как пишется ваше имя?» (дословно «Как вы произносите по буквам…?»). Отвечают, называя буквы по одной: A-Z-I-Z. Если не поняли, переспросите: «Sorry?» — «Простите?» или «Can you spell that, please?» — «Можете продиктовать по буквам?». Совет: называйте буквы медленно, небольшими группами, с паузами: K-A-R… I-M-O-V.",
          uz: "Inglizcha imlo hatto inglizlarning o‘zi uchun ham oson emas, shuning uchun ko‘pincha «How do you spell your name?» — «Ismingiz qanday yoziladi?» (so‘zma-so‘z: «Ismingizni qanday harflab aytasiz?») deb so‘rashadi. Javobda harflar bittadan aytiladi: A-Z-I-Z. Tushunmasangiz, qayta so‘rang: «Sorry?» — «Kechirasiz?» yoki «Can you spell that, please?» — «Harflab aytib bera olasizmi?». Maslahat: harflarni sekin, kichik guruhlarga bo‘lib, to‘xtab-to‘xtab ayting: K-A-R… I-M-O-V.",
        },
        rules: [
          { en: "Question: How do you spell + name / word? Not “How you spell…?”.", ru: "Вопрос: How do you spell + имя / слово? Слово do нужно обязательно, нельзя «How you spell…?».", uz: "Savol: How do you spell + ism / so‘z? do so‘zi albatta kerak, «How you spell…?» deb bo‘lmaydi." },
          { en: "Answer: just the letters: T-I-M-U-R. Or: It's T-I-M-U-R.", ru: "Ответ — просто буквы: T-I-M-U-R. Или: It's T-I-M-U-R.", uz: "Javob — shunchaki harflar: T-I-M-U-R. Yoki: It's T-I-M-U-R." },
          { en: "Check: Is that G or J? — G, like girl.", ru: "Уточнение: Is that G or J? — «Это G или J?» — G, like girl («G, как в girl»).", uz: "Aniqlashtirish: Is that G or J? — «Bu G mi yoki J mi?» — G, like girl («G, girl dagi kabi»)." },
        ],
        pattern: "How do you spell + your name? — It's + A-Z-I-Z.",
      },
      {
        t: "explain",
        head: { en: "Double letters and capital letters", ru: "Двойные буквы и заглавные буквы", uz: "Qo‘sh harflar va bosh harflar" },
        body: {
          en: "When the same letter comes two times together, say “double”: Anna = A, double N, A. Bella = B, E, double L, A. Write names, cities and countries with a capital letter: Madina, Bukhara, Uzbekistan. The word I is always a capital letter.",
          ru: "Если одна и та же буква стоит два раза подряд, говорят «double» — «двойная»: Anna = A, double N, A; Bella = B, E, double L, A. Имена, города и страны пишутся с заглавной буквы: Madina, Bukhara, Uzbekistan. Слово I («я») всегда пишется заглавной буквой, даже в середине предложения.",
          uz: "Agar bitta harf ketma-ket ikki marta kelsa, «double» — «qo‘sh» deyiladi: Anna = A, double N, A; Bella = B, E, double L, A. Ismlar, shaharlar va mamlakatlar bosh harf bilan yoziladi: Madina, Bukhara, Uzbekistan. I («men») so‘zi doim, hatto gap o‘rtasida ham bosh harf bilan yoziladi.",
        },
        rules: [
          { en: "SS = double S, LL = double L, OO = double O: Lola has one L in the middle, Ella has double L.", ru: "SS = double S, LL = double L, OO = double O. В имени Lola одна L в середине, а в имени Ella — double L.", uz: "SS = double S, LL = double L, OO = double O. Lola ismida o‘rtada bitta L, Ella ismida esa double L." },
          { en: "Capital letters: names (Olga), cities (Moscow), countries (Russia), the word I, the first word of a sentence.", ru: "С заглавной буквы: имена (Olga), города (Moscow), страны (Russia), слово I и первое слово предложения.", uz: "Bosh harf bilan: ismlar (Olga), shaharlar (Moscow), mamlakatlar (Russia), I so‘zi va gapning birinchi so‘zi." },
          { en: "To say a capital letter: “capital T”. To say a small letter: “small t”.", ru: "Чтобы уточнить, говорят: capital T — «заглавная T», small t — «строчная t».", uz: "Aniqlashtirish uchun: capital T — «bosh T», small t — «kichik t»." },
          { en: "Not: “a-n-n-a” said as one fast word. Say each letter clearly or use “double”.", ru: "Не произносите буквы скороговоркой. Называйте каждую букву чётко или используйте double.", uz: "Harflarni tez-tez, qo‘shib aytmang. Har bir harfni aniq ayting yoki double so‘zidan foydalaning." },
        ],
        pattern: "nn = double N · ll = double L · ss = double S",
      },
      {
        t: "explain",
        head: { en: "Email addresses", ru: "Адрес электронной почты", uz: "Elektron pochta manzili" },
        body: {
          en: "In an email address, @ is “at” and . is “dot”. madina@mail.uz = madina at mail dot uz. Say the name part as a word if it is a name, then spell it if the person asks.",
          ru: "В адресе электронной почты знак @ читается «at», а точка — «dot». madina@mail.uz = madina at mail dot uz. Внимание: по-английски @ — это НЕ «собака»! Имя в адресе можно сказать словом, а если переспросят — продиктовать по буквам.",
          uz: "Elektron pochta manzilida @ belgisi «at», nuqta esa «dot» deb o‘qiladi. madina@mail.uz = madina at mail dot uz. Diqqat: ingliz tilida @ ni «kuchukcha» yoki ruscha «sobaka» deb atamaydilar! Manzildagi ismni so‘z sifatida aytish mumkin, qayta so‘rashsa — harflab aytib berasiz.",
        },
        rules: [
          { en: "@ = at · . = dot · _ = underscore · - = dash", ru: "@ = at · . = dot · _ = underscore (нижнее подчёркивание) · - = dash (дефис)", uz: "@ = at · . = dot · _ = underscore (pastki chiziq) · - = dash (chiziqcha)" },
          { en: "Email addresses are usually all small letters.", ru: "Адреса почты обычно пишутся строчными буквами.", uz: "Pochta manzillari odatda kichik harflar bilan yoziladi." },
        ],
        pattern: "name @ mail . uz = name at mail dot uz",
      },
      {
        t: "examples",
        items: [
          { en: "How do you spell your name?", hl: "How do you spell", tr: { ru: "Как пишется ваше имя?", uz: "Ismingiz qanday yoziladi?" } },
          { en: "It's Timur: T-I-M-U-R.", hl: "T-I-M-U-R", tr: { ru: "Тимур: T-I-M-U-R.", uz: "Timur: T-I-M-U-R." } },
          {
            en: "Anna: A, double N, A.", hl: "double N",
            tr: { ru: "Анна: A, две N, A.", uz: "Anna: A, qo‘sh N, A." },
            note: { en: "double N = NN, two N letters together.", ru: "double N = NN, две буквы N подряд.", uz: "double N = NN, ketma-ket ikkita N harfi." },
          },
          { en: "Can you spell that, please?", hl: "spell that", tr: { ru: "Можете продиктовать это по буквам?", uz: "Buni harflab aytib bera olasizmi?" } },
          { en: "Sorry? Can you say that again?", hl: "again", tr: { ru: "Простите? Можете повторить?", uz: "Kechirasiz? Yana bir marta ayta olasizmi?" } },
          { en: "Is that G or J? — G, like girl.", hl: "G or J", tr: { ru: "Это G или J? — G, как в слове girl.", uz: "Bu G mi yoki J mi? — G, girl dagi kabi." } },
          { en: "Bukhara: B-U-K-H-A-R-A.", hl: "B-U-K-H-A-R-A", tr: { ru: "Бухара: B-U-K-H-A-R-A.", uz: "Buxoro: B-U-K-H-A-R-A." } },
          {
            en: "Moscow starts with a capital M.", hl: "capital M",
            tr: { ru: "Moscow пишется с заглавной M.", uz: "Moscow bosh M harfi bilan boshlanadi." },
            note: { en: "Cities always start with a capital letter.", ru: "Названия городов всегда пишутся с заглавной буквы.", uz: "Shahar nomlari doim bosh harf bilan yoziladi." },
          },
          {
            en: "My email is madina@mail.uz.", hl: "madina@mail.uz",
            tr: { ru: "Моя почта — madina@mail.uz.", uz: "Mening pochtam — madina@mail.uz." },
            note: { en: "Say: madina at mail dot uz.", ru: "Читается: madina at mail dot uz.", uz: "O‘qilishi: madina at mail dot uz." },
          },
          { en: "My surname is Karimov.", hl: "surname", tr: { ru: "Моя фамилия — Каримов.", uz: "Mening familiyam — Karimov." } },
          { en: "Yes, that's right. Thank you!", hl: "that's right", tr: { ru: "Да, всё верно. Спасибо!", uz: "Ha, to‘g‘ri. Rahmat!" } },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "spell", ipa: "/spel/", pos: "verb",
            def: { en: "to say or write the letters of a word in the right order", ru: "Называть или писать буквы слова по порядку: «произносить по буквам», «писать (правильно)».", uz: "So‘z harflarini tartib bilan aytmoq yoki yozmoq: «harflab aytmoq», «to‘g‘ri yozmoq»." },
            tr: { ru: "произносить по буквам", uz: "harflab aytmoq" },
            ex: "How do you spell your name?", exTr: { ru: "Как пишется ваше имя?", uz: "Ismingiz qanday yoziladi?" },
          },
          {
            w: "double", ipa: "/ˈdʌb.əl/", pos: "adjective",
            def: { en: "two of the same thing together, for example “ll”", ru: "Двойной: две одинаковые буквы подряд, например ll.", uz: "Qo‘sh: ketma-ket ikkita bir xil harf, masalan, ll." },
            tr: { ru: "двойной", uz: "qo‘sh" },
            ex: "Ella: E, double L, A.", exTr: { ru: "Элла: E, две L, A.", uz: "Ella: E, qo‘sh L, A." },
          },
          {
            w: "capital letter", ipa: "/ˌkæp.ɪ.təl ˈlet.ə/", pos: "noun",
            def: { en: "a big letter, like A, B, C", ru: "Заглавная (большая) буква: A, B, C.", uz: "Bosh (katta) harf: A, B, C." },
            tr: { ru: "заглавная буква", uz: "bosh harf" },
            ex: "Names start with a capital letter.", exTr: { ru: "Имена пишутся с заглавной буквы.", uz: "Ismlar bosh harf bilan boshlanadi." },
          },
          {
            w: "first name", ipa: "/ˈfɜːst ˌneɪm/", pos: "noun",
            def: { en: "your own name, for example Madina or Tom", ru: "Личное имя человека, например Мадина или Том.", uz: "Odamning shaxsiy ismi, masalan, Madina yoki Tom." },
            tr: { ru: "имя", uz: "ism" },
            ex: "My first name is Olga.", exTr: { ru: "Моё имя — Ольга.", uz: "Mening ismim — Olga." },
          },
          {
            w: "surname", ipa: "/ˈsɜː.neɪm/", pos: "noun",
            def: { en: "your family name, for example Karimova or Smith", ru: "Фамилия, например Каримова или Смит.", uz: "Familiya, masalan, Karimova yoki Smith." },
            tr: { ru: "фамилия", uz: "familiya" },
            ex: "What's your surname?", exTr: { ru: "Какая у вас фамилия?", uz: "Familiyangiz nima?" },
          },
          {
            w: "email", ipa: "/ˈiː.meɪl/", pos: "noun",
            def: { en: "a message you send on the internet; also your address for it", ru: "Электронное письмо, а также адрес электронной почты.", uz: "Internet orqali yuboriladigan xat, shuningdek elektron pochta manzili." },
            tr: { ru: "электронная почта", uz: "elektron pochta" },
            ex: "What's your email?", exTr: { ru: "Какой у вас адрес почты?", uz: "Pochta manzilingiz qanday?" },
          },
          {
            w: "at", ipa: "/æt/", pos: "noun",
            def: { en: "how we say the sign @ in an email address", ru: "Так читается знак @ в адресе почты (а не «собака»).", uz: "Pochta manzilidagi @ belgisi shunday o‘qiladi." },
            tr: { ru: "@ («эт»)", uz: "@ («et»)" },
            ex: "tom at mail dot com", exTr: { ru: "tom@mail.com", uz: "tom@mail.com" },
          },
          {
            w: "dot", ipa: "/dɒt/", pos: "noun",
            def: { en: "a small round mark (.); we say it in email addresses", ru: "Точка (.) — так она читается в адресах почты и сайтов.", uz: "Nuqta (.) — pochta va sayt manzillarida shunday o‘qiladi." },
            tr: { ru: "точка", uz: "nuqta" },
            ex: "mail dot uz", exTr: { ru: "mail.uz", uz: "mail.uz" },
          },
          {
            w: "please", ipa: "/pliːz/", pos: "adverb",
            def: { en: "a polite word when you ask for something", ru: "Вежливое слово в просьбе: «пожалуйста».", uz: "Iltimos qilganda aytiladigan xushmuomala so‘z." },
            tr: { ru: "пожалуйста", uz: "iltimos" },
            ex: "Spell it, please.", exTr: { ru: "Продиктуйте по буквам, пожалуйста.", uz: "Iltimos, harflab ayting." },
          },
          {
            w: "sorry", ipa: "/ˈsɒr.i/", pos: "exclamation",
            def: { en: "Sorry? = please say it again; I didn't hear", ru: "Sorry? с вопросительной интонацией — «Простите, я не расслышал(а)».", uz: "So‘roq ohangida Sorry? — «Kechirasiz, eshitmay qoldim»." },
            tr: { ru: "простите", uz: "kechirasiz" },
            ex: "Sorry? Can you spell that?", exTr: { ru: "Простите? Можете продиктовать по буквам?", uz: "Kechirasiz? Harflab ayta olasizmi?" },
          },
          {
            w: "again", ipa: "/əˈɡen/", pos: "adverb",
            def: { en: "one more time", ru: "Ещё раз, снова.", uz: "Yana bir marta, qaytadan." },
            tr: { ru: "ещё раз", uz: "yana" },
            ex: "Can you say that again, please?", exTr: { ru: "Можете повторить, пожалуйста?", uz: "Iltimos, yana bir marta ayta olasizmi?" },
          },
          {
            w: "right", ipa: "/raɪt/", pos: "adjective",
            def: { en: "correct, with no mistakes", ru: "Правильный, верный.", uz: "To‘g‘ri, xatosiz." },
            tr: { ru: "правильный", uz: "to‘g‘ri" },
            ex: "Yes, that's right.", exTr: { ru: "Да, верно.", uz: "Ha, to‘g‘ri." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Teacher", voice: "f", text: "Hello! Welcome to the English club. What's your name, please?", tr: { ru: "Здравствуйте! Добро пожаловать в английский клуб. Как вас зовут?", uz: "Salom! Ingliz tili klubiga xush kelibsiz. Ismingiz nima?" } },
          { who: "Timur", voice: "m", text: "Timur Karimov.", tr: { ru: "Тимур Каримов.", uz: "Timur Karimov." } },
          { who: "Teacher", voice: "f", text: "How do you spell your first name?", tr: { ru: "Как пишется ваше имя?", uz: "Ismingiz qanday yoziladi?" } },
          { who: "Timur", voice: "m", text: "T-I-M-U-R.", tr: { ru: "T-I-M-U-R.", uz: "T-I-M-U-R." } },
          { who: "Teacher", voice: "f", text: "And your surname?", tr: { ru: "А фамилия?", uz: "Familiyangiz-chi?" } },
          { who: "Timur", voice: "m", text: "K-A-R-I-M-O-V.", tr: { ru: "K-A-R-I-M-O-V.", uz: "K-A-R-I-M-O-V." } },
          { who: "Teacher", voice: "f", text: "Is that K or C?", tr: { ru: "Это K или C?", uz: "Bu K mi yoki C mi?" } },
          { who: "Timur", voice: "m", text: "K. And my email is timur at mail dot uz.", tr: { ru: "K. А моя почта — timur@mail.uz.", uz: "K. Pochtam esa — timur@mail.uz." } },
          { who: "Teacher", voice: "f", text: "Thank you, Timur. See you on Monday!", tr: { ru: "Спасибо, Тимур. До встречи в понедельник!", uz: "Rahmat, Timur. Dushanba kuni ko‘rishamiz!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "How you spell your name?", right: "How do you spell your name?",
            why: {
              en: "English questions need do: How do you spell…?",
              ru: "В английском вопросе нужен вспомогательный глагол do: How do you spell…? В русском такого слова нет, поэтому его часто пропускают.",
              uz: "Inglizcha so‘roq gapda do yordamchi fe’li kerak: How do you spell…? O‘zbek tilida bunday so‘z yo‘q, shuning uchun uni ko‘pincha tushirib qoldirishadi.",
            },
          },
          {
            wrong: "Anna: A, N, N, A — said very fast", right: "Anna: A, double N, A.",
            why: {
              en: "For two same letters together, say “double”: double N.",
              ru: "Если буква стоит два раза подряд, удобнее сказать double: double N. Так собеседник точно не ошибётся.",
              uz: "Bir xil harf ketma-ket ikki marta kelsa, double deyish qulay: double N. Shunda suhbatdoshingiz adashmaydi.",
            },
          },
          {
            wrong: "my name is madina. i am from tashkent.", right: "My name is Madina. I am from Tashkent.",
            why: {
              en: "Use capital letters for the first word, for names, cities and the word I.",
              ru: "С заглавной буквы пишутся первое слово предложения, имена, города и слово I («я»).",
              uz: "Gapning birinchi so‘zi, ismlar, shaharlar va I («men») so‘zi bosh harf bilan yoziladi.",
            },
          },
          {
            wrong: "madina «sobaka» mail dot ru", right: "madina at mail dot ru",
            why: {
              en: "In English, @ is “at”.",
              ru: "«Собака» — это русское название знака @. По-английски его читают at.",
              uz: "«Sobaka» yoki «kuchukcha» — @ belgisining ruscha va o‘zbekcha so‘zlashuvdagi nomi. Inglizcha u at deb o‘qiladi.",
            },
          },
          {
            wrong: "E (for «и») in Dilnoza: D-E-L-N-O-Z-A", right: "D-I-L-N-O-Z-A",
            why: {
              en: "The sound «и» in a name is usually the letter I, but the letter I is called /aɪ/. Spell: D, I /aɪ/, L…",
              ru: "Звук «и» в имени обычно пишется буквой I, но сама буква I называется /aɪ/. Диктуйте: D, I /aɪ/, L… А название /iː/ — это буква E.",
              uz: "Ismdagi «i» tovushi odatda I harfi bilan yoziladi, lekin I harfining nomi /aɪ/. Shunday ayting: D, I /aɪ/, L… /iː/ nomi esa E harfiga tegishli.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-spell-e1", kind: "mc", instr: CHOOSE,
          prompt: "How do you spell your name?",
          options: ["I'm fine, thanks.", "A-Z-I-Z.", "My name is a good name.", "Yes, I do."], answer: 1,
          hint: { en: "The person wants the letters.", ru: "Человек хочет услышать буквы.", uz: "Odam harflarni eshitmoqchi." },
          why: { en: "“Spell” = say the letters: A-Z-I-Z.", ru: "Spell — значит назвать буквы: A-Z-I-Z.", uz: "Spell — harflarni aytish degani: A-Z-I-Z." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-spell-e2", kind: "listen", instr: LISTEN,
          say: "My name is Dilnoza. D, I, L, N, O, Z, A.",
          prompt: "How does she spell her name?",
          options: ["DILNOZA", "DELNOZA", "DILNOSA"], answer: 0,
          hint: { en: "Listen for /aɪ/ (I) and /zed/ (Z).", ru: "Слушайте /aɪ/ (I) и /zed/ (Z).", uz: "/aɪ/ (I) va /zed/ (Z) ga quloq soling." },
          why: { en: "D-I-L-N-O-Z-A: the second letter is I /aɪ/, and Z is /zed/.", ru: "D-I-L-N-O-Z-A: вторая буква — I /aɪ/, а Z — /zed/.", uz: "D-I-L-N-O-Z-A: ikkinchi harf — I /aɪ/, Z esa /zed/." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-spell-e3", kind: "listen", instr: LISTEN,
          say: "Anna. A, double N, A.",
          prompt: "How many N letters are in the name?",
          options: ["one", "two", "three"], answer: 1,
          hint: { en: "double = two.", ru: "double — «двойная», то есть две.", uz: "double — «qo‘sh», ya’ni ikkita." },
          why: { en: "double N = NN: A-N-N-A.", ru: "double N = NN: A-N-N-A.", uz: "double N = NN: A-N-N-A." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-spell-e4", kind: "dict",
          instr: { en: "Listen to the letters and write the word.", ru: "Послушайте буквы и напишите слово.", uz: "Harflarni tinglang va so‘zni yozing." },
          say: "S, A, R, A.", answer: ["Sara", "S, A, R, A.", "S A R A", "S-A-R-A"],
          hint: { en: "It's a girl's name with four letters.", ru: "Это женское имя из четырёх букв.", uz: "Bu to‘rt harfli qiz ismi." },
          why: { en: "S-A-R-A spells Sara.", ru: "S-A-R-A — это имя Sara.", uz: "S-A-R-A — bu Sara ismi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-spell-e5", kind: "dict",
          instr: { en: "Listen to the letters and write the word.", ru: "Послушайте буквы и напишите слово.", uz: "Harflarni tinglang va so‘zni yozing." },
          say: "B, double O, K.", answer: ["book", "B, double O, K.", "B O O K", "B-O-O-K"],
          hint: { en: "double O = OO.", ru: "double O = OO.", uz: "double O = OO." },
          why: { en: "B-O-O-K = book.", ru: "B-O-O-K = book (книга).", uz: "B-O-O-K = book (kitob)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-spell-e6", kind: "dict",
          instr: { en: "Listen to the letters and write the city.", ru: "Послушайте буквы и напишите название города.", uz: "Harflarni tinglang va shahar nomini yozing." },
          say: "L, O, N, D, O, N.", answer: ["London", "L, O, N, D, O, N.", "L O N D O N", "L-O-N-D-O-N"],
          hint: { en: "A big city in England.", ru: "Большой город в Англии.", uz: "Angliyadagi katta shahar." },
          why: { en: "L-O-N-D-O-N = London, with a capital L.", ru: "L-O-N-D-O-N = London, с заглавной L.", uz: "L-O-N-D-O-N = London, bosh L harfi bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-spell-e7", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
          prompt: "How do you ___ your name?", answer: ["spell"],
          tr: { ru: "Как пишется ваше имя?", uz: "Ismingiz qanday yoziladi?" },
          hint: { en: "The verb means “say the letters”.", ru: "Глагол со значением «назвать буквы».", uz: "«Harflarni aytmoq» ma’nosidagi fe’l." },
          why: { en: "How do you spell your name?", ru: "How do you spell your name? — spell значит «произносить по буквам».", uz: "How do you spell your name? — spell «harflab aytmoq» degani." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-spell-e8", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
          prompt: "Bella: B, E, ___ L, A.", answer: ["double"],
          tr: { ru: "Белла: B, E, две L, A.", uz: "Bella: B, E, qo‘sh L, A." },
          hint: { en: "Two L letters together.", ru: "Две буквы L подряд.", uz: "Ketma-ket ikkita L harfi." },
          why: { en: "LL = double L.", ru: "LL = double L.", uz: "LL = double L." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-spell-e9", kind: "order", instr: ORDER_Q,
          words: ["How", "do", "you", "spell", "your", "name"], extra: ["are"],
          tr: { ru: "Как пишется ваше имя?", uz: "Ismingiz qanday yoziladi?" },
          hint: { en: "How + do + you + spell…? One word is extra.", ru: "How + do + you + spell…? Одно слово лишнее.", uz: "How + do + you + spell…? Bitta so‘z ortiqcha." },
          why: { en: "How do you spell your name? We need do, not are.", ru: "How do you spell your name? Здесь нужен do, а не are.", uz: "How do you spell your name? Bu yerda are emas, do kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-spell-e10", kind: "mc", instr: CHOOSE,
          prompt: "aziz@mail.uz — how do you say “@”?",
          options: ["dot", "at", "and", "dog"], answer: 1,
          wrong: { 3: { en: "Not a dog! In English @ is “at”.", ru: "Не «собака»! По-английски @ — at.", uz: "«Kuchukcha» emas! Inglizcha @ — at." } },
          hint: { en: "A short word with two letters.", ru: "Короткое слово из двух букв.", uz: "Ikki harfli qisqa so‘z." },
          why: { en: "@ = at: aziz at mail dot uz.", ru: "@ = at: aziz at mail dot uz.", uz: "@ = at: aziz at mail dot uz." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-spell-e11", kind: "match",
          instr: { en: "Match the sign with how we say it.", ru: "Соедините знак с тем, как его произносят.", uz: "Belgini uning o‘qilishi bilan moslang." },
          pairs: [
            { en: "@", m: { en: "at", ru: "at («эт»)", uz: "at («et»)" } },
            { en: ".", m: { en: "dot", ru: "dot (точка)", uz: "dot (nuqta)" } },
            { en: "_", m: { en: "underscore", ru: "underscore (нижнее подчёркивание)", uz: "underscore (pastki chiziq)" } },
            { en: "ss", m: { en: "double S", ru: "double S (две S)", uz: "double S (qo‘sh S)" } },
            { en: "T", m: { en: "capital T", ru: "capital T (заглавная T)", uz: "capital T (bosh T)" } },
          ],
          hint: { en: "@ and . are in every email.", ru: "@ и точка есть в каждом адресе почты.", uz: "@ va nuqta har bir pochta manzilida bor." },
          why: { en: "@ = at, . = dot, _ = underscore, ss = double S, T = capital T.", ru: "@ = at, . = dot, _ = underscore, ss = double S, T = capital T.", uz: "@ = at, . = dot, _ = underscore, ss = double S, T = capital T." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-spell-e12", kind: "multi",
          instr: { en: "Choose all the words that always start with a capital letter.", ru: "Выберите все слова, которые всегда пишутся с заглавной буквы.", uz: "Doim bosh harf bilan yoziladigan barcha so‘zlarni tanlang." },
          prompt: "Which words need a capital letter?",
          options: ["tashkent", "apple", "madina", "london", "book"], answer: [0, 2, 3],
          hint: { en: "Names and cities.", ru: "Имена и города.", uz: "Ismlar va shaharlar." },
          why: { en: "Tashkent and London are cities, Madina is a name. Apple and book are ordinary words.", ru: "Tashkent и London — города, Madina — имя. Apple и book — обычные слова, они пишутся строчными.", uz: "Tashkent va London — shaharlar, Madina — ism. Apple va book — oddiy so‘zlar, ular kichik harf bilan yoziladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-spell-e13", kind: "fix", instr: FIX,
          sentence: "My email is aziz dog mail dot uz.", at: 4, answer: ["at"],
          hint: { en: "How do we say @?", ru: "Как читается @?", uz: "@ qanday o‘qiladi?" },
          why: { en: "@ is “at”: aziz at mail dot uz.", ru: "@ читается at: aziz at mail dot uz.", uz: "@ — at: aziz at mail dot uz." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-spell-e14", kind: "listen", instr: LISTEN,
          say: "My email is olga dot smith at mail dot com.",
          prompt: "What is her email?",
          options: ["olga.smith@mail.com", "olgasmith@mail.com", "olga@smith.mail.com"], answer: 0,
          hint: { en: "Listen for “dot” and “at”.", ru: "Слушайте dot и at.", uz: "dot va at so‘zlariga quloq soling." },
          why: { en: "olga dot smith at mail dot com = olga.smith@mail.com.", ru: "olga dot smith at mail dot com = olga.smith@mail.com.", uz: "olga dot smith at mail dot com = olga.smith@mail.com." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-spell-e15", kind: "listen", instr: LISTEN,
          say: "Is that G or J? G, like girl.",
          prompt: "Which letter is it?",
          options: ["G", "J"], answer: 0,
          hint: { en: "Listen to the answer at the end.", ru: "Послушайте ответ в конце.", uz: "Oxiridagi javobga quloq soling." },
          why: { en: "G, like girl. G = /dʒiː/.", ru: "G, как в girl. G = /dʒiː/.", uz: "G, girl dagi kabi. G = /dʒiː/." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-spell-e16", kind: "dict", instr: DICT,
          say: "Can you spell that, please?", answer: ["Can you spell that, please?", "Can you spell that please"],
          hint: { en: "A polite question with five words.", ru: "Вежливый вопрос из пяти слов.", uz: "Besh so‘zli xushmuomala savol." },
          why: { en: "Can you spell that, please? — a polite way to ask for the letters.", ru: "Can you spell that, please? — вежливая просьба продиктовать по буквам.", uz: "Can you spell that, please? — harflab aytishni so‘rashning xushmuomala usuli." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "You are B, at the English club. Play A's line, then answer with YOUR name and YOUR email. Spell slowly.",
          ru: "Вы — B, вы в английском клубе. Включите реплику A, затем ответьте, назвав СВОЁ имя и СВОЮ почту. Диктуйте медленно.",
          uz: "Siz — B, ingliz tili klubidasiz. A ning gapini ijro eting, so‘ng O‘ZINGIZNING ismingiz va pochtangizni aytib javob bering. Sekin harflab ayting.",
        },
        lines: [
          { who: "A", voice: "f", text: "Hello! What's your name, please?", tr: { ru: "Здравствуйте! Как вас зовут?", uz: "Salom! Ismingiz nima?" } },
          { who: "B", voice: "m", text: "My name is Aziz Rakhimov.", tr: { ru: "Меня зовут Азиз Рахимов.", uz: "Mening ismim Aziz Rahimov." } },
          { who: "A", voice: "f", text: "How do you spell your surname?", tr: { ru: "Как пишется ваша фамилия?", uz: "Familiyangiz qanday yoziladi?" } },
          { who: "B", voice: "m", text: "R-A-K-H-I-M-O-V.", tr: { ru: "R-A-K-H-I-M-O-V.", uz: "R-A-K-H-I-M-O-V." } },
          { who: "A", voice: "f", text: "Thank you. And your email?", tr: { ru: "Спасибо. А ваша почта?", uz: "Rahmat. Pochtangiz-chi?" } },
          { who: "B", voice: "m", text: "It's aziz at mail dot uz.", tr: { ru: "aziz@mail.uz.", uz: "aziz@mail.uz." } },
        ],
      },
      {
        t: "write", min: 15,
        prompt: {
          en: "Write about your name: your first name, your surname spelled with letters, and your email (you can invent one).",
          ru: "Напишите о своём имени: имя, фамилию по буквам и адрес почты (можно придумать).",
          uz: "Ismingiz haqida yozing: ismingiz, harflab yozilgan familiyangiz va pochta manzilingiz (o‘ylab topishingiz mumkin).",
        },
        model: "Hello! My name is Madina Aliyeva. I spell my first name M-A-D-I-N-A. My surname is A-L-I-Y-E-V-A. My email is madina@mail.uz.",
        modelTr: {
          ru: "Здравствуйте! Меня зовут Мадина Алиева. Моё имя пишется M-A-D-I-N-A. Моя фамилия — A-L-I-Y-E-V-A. Моя почта — madina@mail.uz.",
          uz: "Salom! Mening ismim Madina Aliyeva. Ismim M-A-D-I-N-A deb yoziladi. Familiyam — A-L-I-Y-E-V-A. Pochtam — madina@mail.uz.",
        },
        tips: [
          { en: "Use capital letters for your name and surname.", ru: "Имя и фамилию пишите с заглавной буквы.", uz: "Ism va familiyangizni bosh harf bilan yozing." },
          { en: "Use a dash (-) between the letters when you spell.", ru: "Когда пишете по буквам, ставьте между буквами дефис (-).", uz: "Harflab yozganda harflar orasiga chiziqcha (-) qo‘ying." },
          { en: "Read your email aloud with “at” and “dot”.", ru: "Прочитайте свою почту вслух со словами at и dot.", uz: "Pochtangizni at va dot so‘zlari bilan ovoz chiqarib o‘qing." },
        ],
      },
    ],
    quiz: [
      {
        id: "prea1-spell-q1", kind: "mc", instr: CHOOSE,
        prompt: "You don't know how to write a name. You ask: …",
        options: ["How are you?", "How do you spell it?", "What's your email?", "How you spell it?"], answer: 1,
        hint: { en: "Ask for the letters, and don't forget do.", ru: "Попросите назвать буквы и не забудьте do.", uz: "Harflarni so‘rang va do ni unutmang." },
        why: { en: "How do you spell it? asks for the letters. “How you spell it?” has no do.", ru: "How do you spell it? — просьба назвать буквы. В варианте «How you spell it?» нет do.", uz: "How do you spell it? — harflarni so‘rash. «How you spell it?» variantida do yo‘q." },
      },
      {
        id: "prea1-spell-q2", kind: "listen", instr: LISTEN,
        say: "Timur. T, I, M, U, R.",
        prompt: "Which spelling do you hear?",
        options: ["TEMUR", "TIMUR", "TIMOR"], answer: 1,
        hint: { en: "The second letter is /aɪ/.", ru: "Вторая буква — /aɪ/.", uz: "Ikkinchi harf — /aɪ/." },
        why: { en: "T, I /aɪ/, M, U /juː/, R = TIMUR.", ru: "T, I /aɪ/, M, U /juː/, R = TIMUR.", uz: "T, I /aɪ/, M, U /juː/, R = TIMUR." },
      },
      {
        id: "prea1-spell-q3", kind: "fill",
        instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
        prompt: "Ella: E, ___ L, A.", answer: ["double"],
        tr: { ru: "Элла: E, две L, A.", uz: "Ella: E, qo‘sh L, A." },
        hint: { en: "LL = ? L.", ru: "LL = ? L.", uz: "LL = ? L." },
        why: { en: "LL = double L.", ru: "LL = double L.", uz: "LL = double L." },
      },
      {
        id: "prea1-spell-q4", kind: "mc", instr: CHOOSE,
        prompt: "tom@mail.com = …",
        options: ["tom at mail dot com", "tom dot mail at com", "tom and mail dot com"], answer: 0,
        hint: { en: "@ = at, . = dot.", ru: "@ = at, . = dot.", uz: "@ = at, . = dot." },
        why: { en: "tom@mail.com = tom at mail dot com.", ru: "tom@mail.com читается: tom at mail dot com.", uz: "tom@mail.com shunday o‘qiladi: tom at mail dot com." },
      },
      {
        id: "prea1-spell-q5", kind: "order", instr: ORDER_Q,
        words: ["How", "do", "you", "spell", "Samarkand"],
        tr: { ru: "Как пишется «Самарканд»?", uz: "Samarqand qanday yoziladi?" },
        hint: { en: "How + do + you + spell + word?", ru: "How + do + you + spell + слово?", uz: "How + do + you + spell + so‘z?" },
        why: { en: "How do you spell Samarkand? — S-A-M-A-R-K-A-N-D.", ru: "How do you spell Samarkand? — S-A-M-A-R-K-A-N-D.", uz: "How do you spell Samarkand? — S-A-M-A-R-K-A-N-D." },
      },
    ],
  },
  {
    id: "prea1-sounds-short", level: "prea1", unit: "prea1-u1", title: "Letter sounds: short vowels",
    mins: 15, skills: ["pronunciation", "listening", "vocabulary"],
    goal: {
      en: "You will be able to say and hear the five short vowel sounds of English — a, e, i, o, u as in cat, bed, sit, dog, cup — and read short words like these.",
      ru: "Вы научитесь произносить и различать на слух пять кратких гласных звуков английского — a, e, i, o, u, как в словах cat, bed, sit, dog, cup — и читать такие короткие слова.",
      uz: "Siz ingliz tilining beshta qisqa unli tovushini — cat, bed, sit, dog, cup so‘zlaridagi a, e, i, o, u ni — aytish va eshitib ajratishni hamda shunday qisqa so‘zlarni o‘qishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Five short vowel sounds", ru: "Пять кратких гласных звуков", uz: "Beshta qisqa unli tovush" },
        body: {
          en: "A letter has a name (A = /eɪ/) and a sound. In short words like cat, bed, sit, dog, cup — consonant + vowel + consonant — the vowel has its SHORT sound, not its name. Learn one key word for each vowel. The IPA signs between / / show the sound.",
          ru: "У буквы есть название (A = /eɪ/) и звук. В коротких словах вида «согласная + гласная + согласная» — cat, bed, sit, dog, cup — гласная читается КРАТКО: это её звук, а не название. Выучите по одному слову-ключу для каждой гласной. Значки между / / — это транскрипция (IPA): она показывает, как звучит слово.",
          uz: "Harfning nomi (A = /eɪ/) va tovushi bor. «Undosh + unli + undosh» ko‘rinishidagi qisqa so‘zlarda — cat, bed, sit, dog, cup — unli QISQA o‘qiladi: bu uning nomi emas, tovushi. Har bir unli uchun bitta kalit so‘zni yodlang. / / orasidagi belgilar — transkripsiya (IPA): so‘z qanday eshitilishini ko‘rsatadi.",
        },
        rules: [
          { en: "a = /æ/ — cat /kæt/: open your mouth wide, between «а» and «э».", ru: "a = /æ/ — cat /kæt/: рот широко открыт, звук между «а» и «э».", uz: "a = /æ/ — cat /kæt/: og‘iz keng ochiq, tovush «a» va «e» orasida (o‘zbekcha «a» ga yaqin)." },
          { en: "e = /e/ — bed /bed/: like «э» in «это», mouth less open than /æ/.", ru: "e = /e/ — bed /bed/: как «э» в слове «это», рот открыт меньше, чем для /æ/.", uz: "e = /e/ — bed /bed/: «e» kabi, og‘iz /æ/ dagidan kamroq ochiladi." },
          { en: "i = /ɪ/ — sit /sɪt/: a short, relaxed «и», a little like «ы».", ru: "i = /ɪ/ — sit /sɪt/: короткое, расслабленное «и», немного похожее на «ы».", uz: "i = /ɪ/ — sit /sɪt/: qisqa, bo‘shashgan «i»." },
          { en: "o = /ɒ/ — dog /dɒɡ/: a short «о», mouth round and open.", ru: "o = /ɒ/ — dog /dɒɡ/: короткое «о», рот округлён и открыт.", uz: "o = /ɒ/ — dog /dɒɡ/: qisqa «o», og‘iz yumaloq va ochiq." },
          { en: "u = /ʌ/ — cup /kʌp/: a short «а», like in «как». NOT «у»!", ru: "u = /ʌ/ — cup /kʌp/: короткое «а», как в слове «как». НЕ «у»!", uz: "u = /ʌ/ — cup /kʌp/: qisqa «a» ga o‘xshash tovush. «u» EMAS!" },
        ],
        pattern: "a /æ/ cat · e /e/ bed · i /ɪ/ sit · o /ɒ/ dog · u /ʌ/ cup",
      },
      {
        t: "explain",
        head: { en: "Minimal pairs: one sound changes the word", ru: "Минимальные пары: один звук меняет слово", uz: "Minimal juftlar: bitta tovush so‘zni o‘zgartiradi" },
        body: {
          en: "Minimal pairs are two words with only ONE different sound: bad — bed, man — men, ship — sheep, cup — cap. If you say the wrong sound, you say a different word. These pairs are hard for Russian and Uzbek speakers, so practise them slowly.",
          ru: "Минимальные пары — это два слова, которые отличаются только ОДНИМ звуком: bad — bed (плохой — кровать), man — men (мужчина — мужчины), ship — sheep (корабль — овца), cup — cap (чашка — кепка). Скажете не тот звук — получится другое слово. Русскоговорящим эти пары даются трудно, поэтому тренируйте их медленно.",
          uz: "Minimal juftlar — faqat BITTA tovush bilan farq qiladigan ikki so‘z: bad — bed (yomon — karavot), man — men (erkak — erkaklar), ship — sheep (kema — qo‘y), cup — cap (piyola — kepka). Noto‘g‘ri tovush aytsangiz, boshqa so‘z hosil bo‘ladi. Bu juftlar o‘zbek tilida so‘zlashuvchilarga qiyin, shuning uchun ularni sekin mashq qiling.",
        },
        rules: [
          { en: "/æ/ — /e/: bad — bed, man — men, pan — pen. For /æ/ open your mouth MORE.", ru: "/æ/ — /e/: bad — bed, man — men, pan — pen. Для /æ/ рот открывается ШИРЕ.", uz: "/æ/ — /e/: bad — bed, man — men, pan — pen. /æ/ uchun og‘iz KENGROQ ochiladi." },
          { en: "/ɪ/ — /iː/: sit — seat, ship — sheep. /ɪ/ is short; /iː/ is long (ː = long).", ru: "/ɪ/ — /iː/: sit — seat, ship — sheep. /ɪ/ — краткий, /iː/ — долгий (значок ː = долгота).", uz: "/ɪ/ — /iː/: sit — seat, ship — sheep. /ɪ/ — qisqa, /iː/ — cho‘ziq (ː belgisi = cho‘ziqlik)." },
          { en: "/ɒ/ — /ʌ/: hot — hut, dog — duck. /ʌ/ is like «а», not «о» and not «у».", ru: "/ɒ/ — /ʌ/: hot — hut, dog — duck. /ʌ/ похож на «а», а не на «о» и не на «у».", uz: "/ɒ/ — /ʌ/: hot — hut, dog — duck. /ʌ/ «a» ga o‘xshaydi, «o» ham, «u» ham emas." },
          { en: "Keep the last consonant clear: dog /dɒɡ/, not «док»; bed /bed/, not «бэт».", ru: "Не оглушайте последнюю согласную: dog /dɒɡ/, а не «док»; bed /bed/, а не «бэт». В английском это меняет смысл: bad — bat.", uz: "Oxirgi undoshni jarangsizlashtirmang: dog /dɒɡ/, «dok» emas; bed /bed/, «bet» emas. Ingliz tilida bu ma’noni o‘zgartiradi: bad — bat." },
        ],
      },
      {
        t: "explain",
        head: { en: "When the rule works and when it doesn't", ru: "Когда правило работает, а когда нет", uz: "Qoida qachon ishlaydi va qachon ishlamaydi" },
        body: {
          en: "The short sound is for short words that end in a consonant: cat, pen, big, hot, bus. With an e at the end, the vowel often says its NAME: cap → cape, kit → kite (you will learn this later). Some common words are different: put, full, son. So always check the IPA in the word list.",
          ru: "Краткий звук — для коротких слов, которые заканчиваются на согласную: cat, pen, big, hot, bus. Если в конце слова стоит немая e, гласная часто читается как своё НАЗВАНИЕ: cap → cape, kit → kite (это вы выучите позже). Есть и исключения среди частых слов: put, full, son. Поэтому всегда смотрите транскрипцию в списке слов.",
          uz: "Qisqa tovush — undosh bilan tugaydigan qisqa so‘zlar uchun: cat, pen, big, hot, bus. Agar so‘z oxirida o‘qilmaydigan e bo‘lsa, unli ko‘pincha o‘z NOMI bilan o‘qiladi: cap → cape, kit → kite (buni keyinroq o‘rganasiz). Ko‘p ishlatiladigan so‘zlar orasida istisnolar ham bor: put, full, son. Shuning uchun so‘zlar ro‘yxatidagi transkripsiyani doim tekshiring.",
        },
        rules: [
          { en: "consonant + vowel + consonant → short sound: c-a-t /kæt/.", ru: "согласная + гласная + согласная → краткий звук: c-a-t /kæt/.", uz: "undosh + unli + undosh → qisqa tovush: c-a-t /kæt/." },
          { en: "Listen first, then say the word. Your ear teaches your mouth.", ru: "Сначала послушайте, потом скажите. Ухо учит рот.", uz: "Avval tinglang, keyin ayting. Quloq og‘izni o‘rgatadi." },
        ],
        pattern: "c + a + t → /kæt/ (short)",
      },
      {
        t: "examples",
        items: [
          { en: "A black cat.", hl: "cat", tr: { ru: "Чёрная кошка.", uz: "Qora mushuk." } },
          { en: "My hat is in my bag.", hl: "bag", tr: { ru: "Моя шляпа в моей сумке.", uz: "Shlyapam sumkamda." } },
          { en: "I have a red pen.", hl: "red pen", tr: { ru: "У меня красная ручка.", uz: "Menda qizil ruchka bor." } },
          {
            en: "One man, two men.", hl: "men",
            tr: { ru: "Один мужчина, двое мужчин.", uz: "Bitta erkak, ikkita erkak." },
            note: { en: "man /mæn/ — men /men/: only the vowel changes.", ru: "man /mæn/ — men /men/: меняется только гласный звук.", uz: "man /mæn/ — men /men/: faqat unli tovush o‘zgaradi." },
          },
          { en: "Tim is six.", hl: "six", tr: { ru: "Тиму шесть лет.", uz: "Tim olti yoshda." } },
          {
            en: "It's a ship, not a sheep.", hl: "ship",
            tr: { ru: "Это корабль, а не овца.", uz: "Bu kema, qo‘y emas." },
            note: { en: "ship /ʃɪp/ is short; sheep /ʃiːp/ is long.", ru: "ship /ʃɪp/ — краткий звук, sheep /ʃiːp/ — долгий.", uz: "ship /ʃɪp/ — qisqa tovush, sheep /ʃiːp/ — cho‘ziq." },
          },
          { en: "The dog is in the box.", hl: "dog", tr: { ru: "Собака в коробке.", uz: "Kuchuk qutida." } },
          { en: "It's hot!", hl: "hot", tr: { ru: "Жарко!", uz: "Issiq!" } },
          {
            en: "A cup of tea.", hl: "cup",
            tr: { ru: "Чашка чая.", uz: "Bir piyola choy." },
            note: { en: "cup /kʌp/ — not «куп».", ru: "cup /kʌp/ — «кап», а не «куп».", uz: "cup /kʌp/ — «kap» ga yaqin, «kup» emas." },
          },
          { en: "Run to the bus!", hl: "bus", tr: { ru: "Беги к автобусу!", uz: "Avtobusga yugur!" } },
          { en: "The sun is hot.", hl: "sun", tr: { ru: "Солнце горячее.", uz: "Quyosh issiq." } },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "cat", ipa: "/kæt/", pos: "noun", def: { en: "a small animal that says “meow”; key word for /æ/", ru: "Кошка. Слово-ключ для звука /æ/.", uz: "Mushuk. /æ/ tovushi uchun kalit so‘z." }, tr: { ru: "кошка", uz: "mushuk" }, ex: "The cat is black.", exTr: { ru: "Кошка чёрная.", uz: "Mushuk qora." } },
          { w: "bag", ipa: "/bæɡ/", pos: "noun", def: { en: "you carry books or things in it", ru: "Сумка. Звук /æ/, на конце звонкое /ɡ/ — не «бэк».", uz: "Sumka. /æ/ tovushi, oxirida jarangli /ɡ/ — «bek» emas." }, tr: { ru: "сумка", uz: "sumka" }, ex: "My book is in my bag.", exTr: { ru: "Моя книга в сумке.", uz: "Kitobim sumkamda." } },
          { w: "man", ipa: "/mæn/", pos: "noun", def: { en: "a grown-up male person; plural: men /men/", ru: "Мужчина. Множественное число — men /men/: меняется звук.", uz: "Erkak. Ko‘plik shakli — men /men/: tovush o‘zgaradi." }, tr: { ru: "мужчина", uz: "erkak" }, ex: "The man is tall.", exTr: { ru: "Мужчина высокий.", uz: "Erkak baland bo‘yli." } },
          { w: "bed", ipa: "/bed/", pos: "noun", def: { en: "you sleep in it; key word for /e/", ru: "Кровать. Слово-ключ для звука /e/.", uz: "Karavot. /e/ tovushi uchun kalit so‘z." }, tr: { ru: "кровать", uz: "karavot" }, ex: "The cat is on my bed.", exTr: { ru: "Кошка на моей кровати.", uz: "Mushuk karavotimda." } },
          { w: "pen", ipa: "/pen/", pos: "noun", def: { en: "you write with it", ru: "Ручка (для письма). Звук /e/.", uz: "Ruchka (yozish uchun). /e/ tovushi." }, tr: { ru: "ручка", uz: "ruchka" }, ex: "Can I have a pen, please?", exTr: { ru: "Можно мне ручку, пожалуйста?", uz: "Menga ruchka bera olasizmi?" } },
          { w: "ten", ipa: "/ten/", pos: "number", def: { en: "the number 10", ru: "Число 10. Звук /e/.", uz: "10 soni. /e/ tovushi." }, tr: { ru: "десять", uz: "o‘n" }, ex: "I have ten pens.", exTr: { ru: "У меня десять ручек.", uz: "Menda o‘nta ruchka bor." } },
          { w: "sit", ipa: "/sɪt/", pos: "verb", def: { en: "to be on a chair; key word for /ɪ/", ru: "Сидеть, садиться. Слово-ключ для краткого звука /ɪ/.", uz: "O‘tirmoq. Qisqa /ɪ/ tovushi uchun kalit so‘z." }, tr: { ru: "сидеть", uz: "o‘tirmoq" }, ex: "Sit down, please.", exTr: { ru: "Садитесь, пожалуйста.", uz: "Iltimos, o‘tiring." } },
          { w: "six", ipa: "/sɪks/", pos: "number", def: { en: "the number 6", ru: "Число 6. Краткий звук /ɪ/.", uz: "6 soni. Qisqa /ɪ/ tovushi." }, tr: { ru: "шесть", uz: "olti" }, ex: "I'm six years old.", exTr: { ru: "Мне шесть лет.", uz: "Men olti yoshdaman." } },
          { w: "big", ipa: "/bɪɡ/", pos: "adjective", def: { en: "not small", ru: "Большой. Краткий /ɪ/, на конце звонкое /ɡ/.", uz: "Katta. Qisqa /ɪ/, oxirida jarangli /ɡ/." }, tr: { ru: "большой", uz: "katta" }, ex: "It's a big house.", exTr: { ru: "Это большой дом.", uz: "Bu katta uy." } },
          { w: "dog", ipa: "/dɒɡ/", pos: "noun", def: { en: "an animal that says “woof”; key word for /ɒ/", ru: "Собака. Слово-ключ для звука /ɒ/. Не «док»!", uz: "Kuchuk, it. /ɒ/ tovushi uchun kalit so‘z. «Dok» emas!" }, tr: { ru: "собака", uz: "it; kuchuk" }, ex: "My dog is big.", exTr: { ru: "Моя собака большая.", uz: "Mening itim katta." } },
          { w: "box", ipa: "/bɒks/", pos: "noun", def: { en: "a thing with sides; you keep things in it", ru: "Коробка, ящик. Звук /ɒ/.", uz: "Quti. /ɒ/ tovushi." }, tr: { ru: "коробка", uz: "quti" }, ex: "The pens are in the box.", exTr: { ru: "Ручки в коробке.", uz: "Ruchkalar qutida." } },
          { w: "hot", ipa: "/hɒt/", pos: "adjective", def: { en: "very warm", ru: "Горячий, жаркий. Звук /ɒ/.", uz: "Issiq. /ɒ/ tovushi." }, tr: { ru: "горячий; жарко", uz: "issiq" }, ex: "The tea is hot.", exTr: { ru: "Чай горячий.", uz: "Choy issiq." } },
          { w: "cup", ipa: "/kʌp/", pos: "noun", def: { en: "you drink tea from it; key word for /ʌ/", ru: "Чашка. Слово-ключ для звука /ʌ/ («а», а не «у»).", uz: "Piyola, chashka. /ʌ/ tovushi uchun kalit so‘z («u» emas)." }, tr: { ru: "чашка", uz: "piyola" }, ex: "A cup of tea, please.", exTr: { ru: "Чашку чая, пожалуйста.", uz: "Bir piyola choy, iltimos." } },
          { w: "bus", ipa: "/bʌs/", pos: "noun", def: { en: "a big car for many people", ru: "Автобус. Звук /ʌ/: «бас», а не «бус».", uz: "Avtobus. /ʌ/ tovushi: «bas» ga yaqin, «bus» emas." }, tr: { ru: "автобус", uz: "avtobus" }, ex: "I go to school by bus.", exTr: { ru: "Я езжу в школу на автобусе.", uz: "Men maktabga avtobusda boraman." } },
          { w: "sun", ipa: "/sʌn/", pos: "noun", def: { en: "the big hot star in the sky", ru: "Солнце. Звук /ʌ/.", uz: "Quyosh. /ʌ/ tovushi." }, tr: { ru: "солнце", uz: "quyosh" }, ex: "The sun is hot in Tashkent.", exTr: { ru: "В Ташкенте солнце жаркое.", uz: "Toshkentda quyosh issiq." } },
        ],
      },
      {
        t: "listen",
        title: "Sam and his things",
        intro: {
          en: "Listen to Sam. He talks about his things. Listen for the short vowel sounds.",
          ru: "Послушайте Сэма. Он рассказывает о своих вещах. Обратите внимание на краткие гласные звуки.",
          uz: "Semni tinglang. U o‘z narsalari haqida gapiradi. Qisqa unli tovushlarga e’tibor bering.",
        },
        lines: [
          { who: "Sam", voice: "m", text: "Hi! I'm Sam. I have a cat. My cat is black.", tr: { ru: "Привет! Я Сэм. У меня есть кошка. Моя кошка чёрная.", uz: "Salom! Men Semman. Mening mushugim bor. Mushugim qora." } },
          { who: "Sam", voice: "m", text: "I have a dog too. My dog is big.", tr: { ru: "А ещё у меня есть собака. Моя собака большая.", uz: "Itim ham bor. Itim katta." } },
          { who: "Sam", voice: "m", text: "This is my bag. It's red.", tr: { ru: "Это моя сумка. Она красная.", uz: "Bu mening sumkam. U qizil." } },
          { who: "Sam", voice: "m", text: "In my bag: ten pens and a cup.", tr: { ru: "В моей сумке: десять ручек и чашка.", uz: "Sumkamda: o‘nta ruchka va bitta piyola." } },
          { who: "Sam", voice: "m", text: "The sun is hot. My dog sits in the sun.", tr: { ru: "Солнце жаркое. Моя собака сидит на солнце.", uz: "Quyosh issiq. Itim quyoshda o‘tiribdi." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "cup = «куп» /kuːp/", right: "cup = /kʌp/",
            why: {
              en: "The letter u in short words is usually /ʌ/, a short «а»: cup, bus, sun.",
              ru: "Буква u в коротких словах обычно читается /ʌ/ — короткое «а»: cup, bus, sun. Не читайте её как русское «у».",
              uz: "Qisqa so‘zlarda u harfi odatda /ʌ/ — qisqa «a» kabi o‘qiladi: cup, bus, sun. Uni o‘zbekcha «u» kabi o‘qimang.",
            },
          },
          {
            wrong: "bad = bed (the same sound)", right: "bad /bæd/ — bed /bed/",
            why: {
              en: "/æ/ and /e/ are different sounds. For /æ/ open your mouth wide.",
              ru: "/æ/ и /e/ — разные звуки. Для /æ/ рот открывается широко, почти как для «а». Иначе «плохой» превращается в «кровать».",
              uz: "/æ/ va /e/ — har xil tovushlar. /æ/ uchun og‘iz keng, deyarli «a» dagidek ochiladi. Aks holda «yomon» so‘zi «karavot» ga aylanadi.",
            },
          },
          {
            wrong: "sit = /siːt/ (long)", right: "sit = /sɪt/ (short)",
            why: {
              en: "The i in sit is short. A long /iː/ makes a different word: seat.",
              ru: "i в слове sit — краткий звук. Долгий /iː/ даёт другое слово: seat (сиденье).",
              uz: "sit so‘zidagi i — qisqa tovush. Cho‘ziq /iː/ boshqa so‘z hosil qiladi: seat (o‘rindiq).",
            },
          },
          {
            wrong: "dog = «док» /dɒk/", right: "dog = /dɒɡ/",
            why: {
              en: "Say the last g clearly. In English a voiced last sound must stay voiced.",
              ru: "В русском звонкие на конце слова оглушаются («дуб» → «дуп»), а в английском — нет. Чётко произнесите звонкое /ɡ/: dog, bag, big.",
              uz: "So‘z oxiridagi jarangli tovushni jarangsizlashtirmang. Jarangli /ɡ/ ni aniq ayting: dog, bag, big.",
            },
          },
          {
            wrong: "bus = «бус» /bus/", right: "bus = /bʌs/",
            why: {
              en: "Again the letter u = /ʌ/: bus, sun, run.",
              ru: "И снова буква u = /ʌ/: bus, sun, run. Слово «бус» по-английски не существует.",
              uz: "Yana u harfi = /ʌ/: bus, sun, run. Inglizcha «bus» tovushi bilan o‘qilmaydi.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-sounds-short-e1", kind: "match",
          instr: { en: "Match the vowel letter with its key word.", ru: "Соедините гласную букву с её словом-ключом.", uz: "Unli harfni uning kalit so‘zi bilan moslang." },
          pairs: [
            { en: "a /æ/", m: { en: "cat", ru: "cat — кошка", uz: "cat — mushuk" } },
            { en: "e /e/", m: { en: "bed", ru: "bed — кровать", uz: "bed — karavot" } },
            { en: "i /ɪ/", m: { en: "sit", ru: "sit — сидеть", uz: "sit — o‘tirmoq" } },
            { en: "o /ɒ/", m: { en: "dog", ru: "dog — собака", uz: "dog — it" } },
            { en: "u /ʌ/", m: { en: "cup", ru: "cup — чашка", uz: "cup — piyola" } },
          ],
          hint: { en: "Look at the vowel letter in each word.", ru: "Посмотрите на гласную букву в каждом слове.", uz: "Har bir so‘zdagi unli harfga qarang." },
          why: { en: "cat /æ/, bed /e/, sit /ɪ/, dog /ɒ/, cup /ʌ/.", ru: "cat /æ/, bed /e/, sit /ɪ/, dog /ɒ/, cup /ʌ/.", uz: "cat /æ/, bed /e/, sit /ɪ/, dog /ɒ/, cup /ʌ/." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-sounds-short-e2", kind: "listen",
          instr: { en: "Listen and choose the word you hear.", ru: "Послушайте и выберите слово, которое слышите.", uz: "Tinglang va eshitgan so‘zingizni tanlang." },
          say: "bed",
          prompt: "Which word?",
          options: ["bad", "bed"], answer: 1,
          hint: { en: "Is the mouth wide open (/æ/) or less open (/e/)?", ru: "Рот открыт широко (/æ/) или меньше (/e/)?", uz: "Og‘iz keng ochiqmi (/æ/) yoki kamroqmi (/e/)?" },
          why: { en: "bed /bed/ has /e/, like «э».", ru: "bed /bed/ — звук /e/, как «э».", uz: "bed /bed/ — /e/ tovushi, «e» kabi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-sounds-short-e3", kind: "listen",
          instr: { en: "Listen and choose the word you hear.", ru: "Послушайте и выберите слово, которое слышите.", uz: "Tinglang va eshitgan so‘zingizni tanlang." },
          say: "man",
          prompt: "Which word?",
          options: ["men", "man"], answer: 1,
          hint: { en: "Listen for the open /æ/.", ru: "Прислушайтесь к открытому /æ/.", uz: "Ochiq /æ/ tovushiga quloq soling." },
          why: { en: "man /mæn/ has /æ/. men /men/ has /e/.", ru: "В man /mæn/ звук /æ/, в men /men/ — /e/.", uz: "man /mæn/ da /æ/, men /men/ da esa /e/." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-sounds-short-e4", kind: "listen",
          instr: { en: "Listen and choose the word you hear.", ru: "Послушайте и выберите слово, которое слышите.", uz: "Tinglang va eshitgan so‘zingizni tanlang." },
          say: "ship",
          prompt: "Which word?",
          options: ["ship", "sheep"], answer: 0,
          hint: { en: "Short or long sound?", ru: "Звук краткий или долгий?", uz: "Tovush qisqami yoki cho‘ziqmi?" },
          why: { en: "ship /ʃɪp/ is short. sheep /ʃiːp/ is long.", ru: "ship /ʃɪp/ — краткий звук, sheep /ʃiːp/ — долгий.", uz: "ship /ʃɪp/ — qisqa, sheep /ʃiːp/ — cho‘ziq." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-sounds-short-e5", kind: "listen",
          instr: { en: "Listen and choose the word you hear.", ru: "Послушайте и выберите слово, которое слышите.", uz: "Tinglang va eshitgan so‘zingizni tanlang." },
          say: "cup",
          prompt: "Which word?",
          options: ["cap", "cup", "cop"], answer: 1,
          hint: { en: "/ʌ/ is a short «а».", ru: "/ʌ/ — короткое «а».", uz: "/ʌ/ — qisqa «a» ga o‘xshash." },
          why: { en: "cup /kʌp/ has /ʌ/. cap /kæp/ has /æ/, cop /kɒp/ has /ɒ/.", ru: "cup /kʌp/ — /ʌ/; cap /kæp/ — /æ/; cop /kɒp/ — /ɒ/.", uz: "cup /kʌp/ — /ʌ/; cap /kæp/ — /æ/; cop /kɒp/ — /ɒ/." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-sounds-short-e6", kind: "listen",
          instr: { en: "Listen and choose the word you hear.", ru: "Послушайте и выберите слово, которое слышите.", uz: "Tinglang va eshitgan so‘zingizni tanlang." },
          say: "hot",
          prompt: "Which word?",
          options: ["hat", "hut", "hot"], answer: 2,
          hint: { en: "A short round «о».", ru: "Короткое округлое «о».", uz: "Qisqa yumaloq «o»." },
          why: { en: "hot /hɒt/ has /ɒ/.", ru: "hot /hɒt/ — звук /ɒ/.", uz: "hot /hɒt/ — /ɒ/ tovushi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-sounds-short-e7", kind: "mc",
          instr: { en: "Which word has the same vowel sound as “cat”?", ru: "В каком слове такой же гласный звук, как в cat?", uz: "Qaysi so‘zda cat dagidek unli tovush bor?" },
          prompt: "cat /kæt/ → ?",
          options: ["bed", "bag", "cup"], answer: 1,
          hint: { en: "Look for the letter a in a short word.", ru: "Ищите букву a в коротком слове.", uz: "Qisqa so‘zda a harfini qidiring." },
          why: { en: "cat /kæt/ and bag /bæɡ/ both have /æ/.", ru: "В cat /kæt/ и bag /bæɡ/ — один и тот же звук /æ/.", uz: "cat /kæt/ va bag /bæɡ/ da bir xil /æ/ tovushi bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-sounds-short-e8", kind: "multi",
          instr: { en: "Choose all the words with the sound /ɪ/.", ru: "Выберите все слова со звуком /ɪ/.", uz: "/ɪ/ tovushi bor barcha so‘zlarni tanlang." },
          prompt: "Which words have /ɪ/ as in “sit”?",
          options: ["six", "bed", "big", "bus", "Tim"], answer: [0, 2, 4],
          hint: { en: "Look for the letter i.", ru: "Ищите букву i.", uz: "i harfini qidiring." },
          why: { en: "six /sɪks/, big /bɪɡ/, Tim /tɪm/ have /ɪ/. bed has /e/, bus has /ʌ/.", ru: "six /sɪks/, big /bɪɡ/, Tim /tɪm/ — звук /ɪ/. В bed — /e/, в bus — /ʌ/.", uz: "six /sɪks/, big /bɪɡ/, Tim /tɪm/ — /ɪ/ tovushi. bed da — /e/, bus da — /ʌ/." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-sounds-short-e9", kind: "mc",
          instr: { en: "Which word has the sound /ʌ/?", ru: "В каком слове есть звук /ʌ/?", uz: "Qaysi so‘zda /ʌ/ tovushi bor?" },
          prompt: "/ʌ/ as in “cup”",
          options: ["sun", "dog", "pen", "sit"], answer: 0,
          hint: { en: "The letter u in a short word.", ru: "Буква u в коротком слове.", uz: "Qisqa so‘zdagi u harfi." },
          why: { en: "sun /sʌn/ has /ʌ/, like cup.", ru: "sun /sʌn/ — звук /ʌ/, как в cup.", uz: "sun /sʌn/ — /ʌ/ tovushi, cup dagi kabi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-sounds-short-e10", kind: "fill",
          instr: { en: "Write the missing vowel letter.", ru: "Впишите пропущенную гласную букву.", uz: "Tushib qolgan unli harfni yozing." },
          prompt: "A c___p of tea. (/kʌp/)", answer: ["u", "cup"],
          tr: { ru: "Чашка чая.", uz: "Bir piyola choy." },
          hint: { en: "/ʌ/ is usually the letter u.", ru: "/ʌ/ обычно пишется буквой u.", uz: "/ʌ/ odatda u harfi bilan yoziladi." },
          why: { en: "cup /kʌp/ — the sound /ʌ/ is spelled u.", ru: "cup /kʌp/ — звук /ʌ/ пишется буквой u.", uz: "cup /kʌp/ — /ʌ/ tovushi u harfi bilan yoziladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-sounds-short-e11", kind: "fill",
          instr: { en: "Write the missing vowel letter.", ru: "Впишите пропущенную гласную букву.", uz: "Tushib qolgan unli harfni yozing." },
          prompt: "My d___g is big. (/dɒɡ/)", answer: ["o", "dog"],
          tr: { ru: "Моя собака большая.", uz: "Mening itim katta." },
          hint: { en: "/ɒ/ is the letter o.", ru: "/ɒ/ — это буква o.", uz: "/ɒ/ — bu o harfi." },
          why: { en: "dog /dɒɡ/ — the sound /ɒ/ is spelled o.", ru: "dog /dɒɡ/ — звук /ɒ/ пишется буквой o.", uz: "dog /dɒɡ/ — /ɒ/ tovushi o harfi bilan yoziladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-sounds-short-e12", kind: "dict", instr: DICT,
          say: "Ten red pens.", answer: ["Ten red pens.", "10 red pens"],
          hint: { en: "Three words, all with /e/.", ru: "Три слова, во всех звук /e/.", uz: "Uchta so‘z, hammasida /e/ tovushi." },
          why: { en: "ten /ten/, red /red/, pens /penz/ — all /e/.", ru: "ten /ten/, red /red/, pens /penz/ — везде /e/.", uz: "ten /ten/, red /red/, pens /penz/ — hammasida /e/." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-sounds-short-e13", kind: "dict", instr: DICT,
          say: "The cat is in the bag.", answer: ["The cat is in the bag."],
          hint: { en: "cat and bag have /æ/.", ru: "В cat и bag — звук /æ/.", uz: "cat va bag da — /æ/ tovushi." },
          why: { en: "The cat is in the bag. — cat /kæt/, bag /bæɡ/.", ru: "The cat is in the bag. — «Кошка в сумке». cat /kæt/, bag /bæɡ/.", uz: "The cat is in the bag. — «Mushuk sumkada». cat /kæt/, bag /bæɡ/." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-sounds-short-e14", kind: "order", instr: ORDER,
          words: ["I", "have", "a", "red", "pen"],
          tr: { ru: "У меня красная ручка.", uz: "Menda qizil ruchka bor." },
          hint: { en: "I + have + a + colour + thing.", ru: "I + have + a + цвет + предмет.", uz: "I + have + a + rang + narsa." },
          why: { en: "I have a red pen. The colour comes before the thing.", ru: "I have a red pen. Цвет стоит перед предметом, как и в русском.", uz: "I have a red pen. Rang narsadan oldin keladi, xuddi o‘zbek tilidagidek." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-sounds-short-e15", kind: "fix", instr: FIX,
          sentence: "One man, two man.", at: 3, answer: ["men", "men."],
          hint: { en: "Two people: man → ?", ru: "Двое: man → ?", uz: "Ikki kishi: man → ?" },
          why: { en: "One man /mæn/, two men /men/. The vowel changes.", ru: "One man /mæn/, two men /men/. Меняется гласная.", uz: "One man /mæn/, two men /men/. Unli o‘zgaradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-sounds-short-e16", kind: "listen",
          instr: { en: "Listen to Sam again. Choose the correct answer.", ru: "Ещё раз послушайте Сэма. Выберите правильный ответ.", uz: "Semni yana tinglang. To‘g‘ri javobni tanlang." },
          say: "In my bag: ten pens and a cup.",
          prompt: "How many pens are in Sam's bag?",
          options: ["six", "ten", "two"], answer: 1,
          hint: { en: "Listen for /e/: t-e-n.", ru: "Слушайте /e/: t-e-n.", uz: "/e/ ga quloq soling: t-e-n." },
          why: { en: "ten pens /ten penz/.", ru: "ten pens — десять ручек.", uz: "ten pens — o‘nta ruchka." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-sounds-short-e17", kind: "listen",
          instr: { en: "Listen to Sam again. Choose the correct answer.", ru: "Ещё раз послушайте Сэма. Выберите правильный ответ.", uz: "Semni yana tinglang. To‘g‘ri javobni tanlang." },
          say: "The sun is hot. My dog sits in the sun.",
          prompt: "Where is Sam's dog?",
          options: ["in the bag", "in the sun", "on the bed"], answer: 1,
          hint: { en: "sun /sʌn/.", ru: "sun /sʌn/ — солнце.", uz: "sun /sʌn/ — quyosh." },
          why: { en: "My dog sits in the sun.", ru: "My dog sits in the sun. — Собака сидит на солнце.", uz: "My dog sits in the sun. — It quyoshda o‘tiribdi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Open your mouth wide for /æ/, keep /ɪ/ short, and say /ʌ/ like a short «а».",
          ru: "Слушайте и повторяйте. Для /æ/ широко открывайте рот, /ɪ/ произносите кратко, а /ʌ/ — как короткое «а».",
          uz: "Tinglang va takrorlang. /æ/ uchun og‘izni keng oching, /ɪ/ ni qisqa ayting, /ʌ/ ni esa qisqa «a» kabi ayting.",
        },
        lines: [
          { voice: "f", text: "cat, bed, sit, dog, cup." },
          { voice: "f", text: "man, men. bad, bed.", tr: { ru: "мужчина, мужчины. плохой, кровать.", uz: "erkak, erkaklar. yomon, karavot." } },
          { voice: "f", text: "ship, sheep. sit, seat.", tr: { ru: "корабль, овца. сидеть, сиденье.", uz: "kema, qo‘y. o‘tirmoq, o‘rindiq." } },
          { voice: "f", text: "A big red bus.", tr: { ru: "Большой красный автобус.", uz: "Katta qizil avtobus." } },
          { voice: "f", text: "The dog sits in the hot sun.", tr: { ru: "Собака сидит на жарком солнце.", uz: "It issiq quyoshda o‘tiribdi." } },
        ],
      },
      {
        t: "write", min: 12,
        prompt: {
          en: "Write three short sentences about your things. Use at least five words from this lesson (cat, bag, pen, big, dog, box, cup, sun…).",
          ru: "Напишите три коротких предложения о своих вещах. Используйте не меньше пяти слов из урока (cat, bag, pen, big, dog, box, cup, sun…).",
          uz: "O‘z narsalaringiz haqida uchta qisqa gap yozing. Darsdagi kamida beshta so‘zdan foydalaning (cat, bag, pen, big, dog, box, cup, sun…).",
        },
        model: "I have a black cat and a big dog. My red pen is in my bag. The sun is hot.",
        modelTr: {
          ru: "У меня чёрная кошка и большая собака. Моя красная ручка в сумке. Солнце жаркое.",
          uz: "Mening qora mushugim va katta itim bor. Qizil ruchkam sumkamda. Quyosh issiq.",
        },
        tips: [
          { en: "Read your sentences aloud and check each short vowel.", ru: "Прочитайте предложения вслух и проверьте каждый краткий гласный.", uz: "Gaplaringizni ovoz chiqarib o‘qing va har bir qisqa unlini tekshiring." },
          { en: "Underline the vowel letter in each short word: c[a]t, d[o]g.", ru: "Подчеркните гласную в каждом коротком слове: c[a]t, d[o]g.", uz: "Har bir qisqa so‘zdagi unlining tagiga chizing: c[a]t, d[o]g." },
        ],
      },
    ],
    quiz: [
      {
        id: "prea1-sounds-short-q1", kind: "listen",
        instr: { en: "Listen and choose the word you hear.", ru: "Послушайте и выберите слово, которое слышите.", uz: "Tinglang va eshitgan so‘zingizni tanlang." },
        say: "pen",
        prompt: "Which word?",
        options: ["pan", "pen", "pin"], answer: 1,
        hint: { en: "The sound is /e/.", ru: "Звук /e/.", uz: "Tovush — /e/." },
        why: { en: "pen /pen/ has /e/. pan has /æ/, pin has /ɪ/.", ru: "pen /pen/ — /e/; pan — /æ/; pin — /ɪ/.", uz: "pen /pen/ — /e/; pan — /æ/; pin — /ɪ/." },
      },
      {
        id: "prea1-sounds-short-q2", kind: "mc",
        instr: { en: "Which word has the same vowel sound as “dog”?", ru: "В каком слове такой же гласный звук, как в dog?", uz: "Qaysi so‘zda dog dagidek unli tovush bor?" },
        prompt: "dog /dɒɡ/ → ?",
        options: ["bus", "box", "bed"], answer: 1,
        hint: { en: "The letter o.", ru: "Буква o.", uz: "o harfi." },
        why: { en: "dog /dɒɡ/ and box /bɒks/ both have /ɒ/.", ru: "dog /dɒɡ/ и box /bɒks/ — оба со звуком /ɒ/.", uz: "dog /dɒɡ/ va box /bɒks/ — ikkalasida /ɒ/." },
      },
      {
        id: "prea1-sounds-short-q3", kind: "listen",
        instr: { en: "Listen and choose the word you hear.", ru: "Послушайте и выберите слово, которое слышите.", uz: "Tinglang va eshitgan so‘zingizni tanlang." },
        say: "sit",
        prompt: "Which word?",
        options: ["seat", "sit"], answer: 1,
        hint: { en: "Short or long?", ru: "Краткий или долгий?", uz: "Qisqami yoki cho‘ziqmi?" },
        why: { en: "sit /sɪt/ is short.", ru: "sit /sɪt/ — краткий звук.", uz: "sit /sɪt/ — qisqa tovush." },
      },
      {
        id: "prea1-sounds-short-q4", kind: "dict", instr: DICT,
        say: "A big red bus.", answer: ["A big red bus."],
        hint: { en: "Four words: /ɪ/, /e/, /ʌ/.", ru: "Четыре слова: /ɪ/, /e/, /ʌ/.", uz: "To‘rtta so‘z: /ɪ/, /e/, /ʌ/." },
        why: { en: "A big /bɪɡ/ red /red/ bus /bʌs/.", ru: "A big /bɪɡ/ red /red/ bus /bʌs/ — большой красный автобус.", uz: "A big /bɪɡ/ red /red/ bus /bʌs/ — katta qizil avtobus." },
      },
      {
        id: "prea1-sounds-short-q5", kind: "fill",
        instr: { en: "Write the missing vowel letter.", ru: "Впишите пропущенную гласную букву.", uz: "Tushib qolgan unli harfni yozing." },
        prompt: "The s___n is hot. (/sʌn/)", answer: ["u", "sun"],
        tr: { ru: "Солнце жаркое.", uz: "Quyosh issiq." },
        hint: { en: "/ʌ/ → which letter?", ru: "/ʌ/ → какая буква?", uz: "/ʌ/ → qaysi harf?" },
        why: { en: "sun /sʌn/ — /ʌ/ is spelled u.", ru: "sun /sʌn/ — звук /ʌ/ пишется буквой u.", uz: "sun /sʌn/ — /ʌ/ tovushi u harfi bilan yoziladi." },
      },
    ],
  },
  {
    id: "prea1-intro-me", level: "prea1", unit: "prea1-u1", title: "Speaking: introduce yourself",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to introduce yourself in 4–5 short sentences — your name, where you are from, your age — and ask a new friend the same questions.",
      ru: "Вы сможете представиться в 4–5 коротких предложениях — имя, откуда вы, сколько вам лет — и задать те же вопросы новому знакомому.",
      uz: "Siz o‘zingizni 4–5 ta qisqa gapda tanishtira olasiz — ismingiz, qayerdan ekanligingiz, yoshingiz — va yangi tanishingizga ham shu savollarni bera olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Four sentences about you", ru: "Четыре предложения о себе", uz: "O‘zingiz haqingizda to‘rt gap" },
        body: {
          en: "To introduce yourself, use I'm (= I am) again and again: I'm Madina. I'm from Samarkand. I'm twelve years old. I'm a student. English always needs a verb, so do not drop am.",
          ru: "Чтобы представиться, снова и снова используйте I'm (= I am): I'm Madina. — Я Мадина. I'm from Samarkand. — Я из Самарканда. I'm twelve years old. — Мне двенадцать лет. I'm a student. — Я студент(ка)/ученик(ца). В английском предложении всегда нужен глагол, поэтому am пропускать нельзя, хотя по-русски мы говорим просто «Я из Самарканда».",
          uz: "O‘zingizni tanishtirish uchun I'm (= I am) ni qayta-qayta ishlating: I'm Madina. — Men Madinaman. I'm from Samarkand. — Men Samarqanddanman. I'm twelve years old. — Men o‘n ikki yoshdaman. I'm a student. — Men o‘quvchiman/talabaman. Ingliz tilidagi gapda doim fe’l kerak, shuning uchun am ni tushirib qoldirib bo‘lmaydi. O‘zbekchada esa -man qo‘shimchasi so‘zga qo‘shilib ketadi.",
        },
        rules: [
          { en: "Name: My name is Madina. / I'm Madina.", ru: "Имя: My name is Madina. / I'm Madina.", uz: "Ism: My name is Madina. / I'm Madina." },
          { en: "Place: I'm from + city / country: I'm from Bukhara. I'm from Russia.", ru: "Откуда: I'm from + город / страна: I'm from Bukhara. I'm from Russia.", uz: "Qayerdan: I'm from + shahar / mamlakat: I'm from Bukhara. I'm from Russia." },
          { en: "Age: I'm + number (+ years old): I'm 12. / I'm 12 years old. NOT: I have 12 years.", ru: "Возраст: I'm + число (+ years old): I'm 12. / I'm 12 years old. НЕЛЬЗЯ: I have 12 years. В английском возраст «есть», а не «имеется».", uz: "Yosh: I'm + son (+ years old): I'm 12. / I'm 12 years old. «I have 12 years» deb BO‘LMAYDI." },
          { en: "Job: I'm a student. I'm a teacher. Use a before a job.", ru: "Занятие: I'm a student. I'm a teacher. Перед профессией ставится артикль a.", uz: "Mashg‘ulot: I'm a student. I'm a teacher. Kasbdan oldin a artikli qo‘yiladi." },
        ],
        pattern: "I'm + name · I'm from + place · I'm + age (years old) · I'm a + job",
      },
      {
        t: "explain",
        head: { en: "Ask the other person", ru: "Спросите собеседника", uz: "Suhbatdoshingizdan so‘rang" },
        body: {
          en: "A conversation goes both ways. After you answer, ask back. The easiest question is “And you?”. When you meet someone for the first time, say “Nice to meet you”. The answer is “Nice to meet you, too”.",
          ru: "Разговор — это обмен. Ответили на вопрос — спросите в ответ. Самый простой вопрос: «And you?» — «А ты/вы?». При первой встрече говорят «Nice to meet you» — «Приятно познакомиться», а в ответ: «Nice to meet you, too» — «Мне тоже».",
          uz: "Suhbat — bu ikki tomonlama almashuv. Savolga javob berdingizmi — o‘zingiz ham so‘rang. Eng oson savol: «And you?» — «O‘zing-chi? / O‘zingiz-chi?». Birinchi marta tanishganda «Nice to meet you» — «Tanishganimdan xursandman» deyiladi, javobi: «Nice to meet you, too» — «Men ham».",
        },
        rules: [
          { en: "What's your name? · Where are you from? · How old are you?", ru: "What's your name? — Как тебя зовут? · Where are you from? — Откуда ты? · How old are you? — Сколько тебе лет?", uz: "What's your name? — Isming nima? · Where are you from? — Qayerdansan? · How old are you? — Necha yoshdasan?" },
          { en: "Word order in questions: Where ARE YOU from? — not “Where you are from?”.", ru: "Порядок слов в вопросе: Where ARE YOU from? — глагол перед you. Не «Where you are from?».", uz: "So‘roq gapda so‘z tartibi: Where ARE YOU from? — fe’l you dan oldin. «Where you are from?» emas." },
          { en: "Nice to meet you — only the FIRST time. A friend you see every day: Hi! / Nice to see you!", ru: "Nice to meet you — только при ПЕРВОЙ встрече. Другу, которого видите каждый день: Hi! или Nice to see you! («Рад тебя видеть!»).", uz: "Nice to meet you — faqat BIRINCHI uchrashuvda. Har kuni ko‘radigan do‘stingizga: Hi! yoki Nice to see you! («Seni ko‘rganimdan xursandman!»)." },
          { en: "Be careful: “How old are you?” is fine with children and friends, but can be rude with adults you don't know.", ru: "Осторожно: вопрос «How old are you?» нормален среди детей и друзей, но незнакомому взрослому его лучше не задавать.", uz: "Ehtiyot bo‘ling: «How old are you?» savoli bolalar va do‘stlar orasida odatiy, lekin notanish kattalarga bermagan ma’qul." },
        ],
        pattern: "Where are you from? — I'm from … . And you?",
      },
      {
        t: "explain",
        head: { en: "A speaking strategy", ru: "Стратегия для разговора", uz: "Suhbat strategiyasi" },
        body: {
          en: "Speak in short sentences. Smile, look at the person and say their name. If you don't understand, it's OK to say: Sorry? or Can you say that again, please? Practise your introduction aloud until you can say it without reading.",
          ru: "Говорите короткими предложениями. Улыбнитесь, смотрите на собеседника и называйте его по имени. Если не поняли — это нормально: скажите «Sorry?» или «Can you say that again, please?» — «Можете повторить, пожалуйста?». Повторяйте свой рассказ о себе вслух, пока не сможете сказать его, не подглядывая.",
          uz: "Qisqa gaplar bilan gapiring. Jilmaying, suhbatdoshingizga qarang va uning ismini ayting. Tushunmasangiz — bu normal: «Sorry?» yoki «Can you say that again, please?» — «Iltimos, yana bir marta ayta olasizmi?» deng. O‘zingiz haqingizdagi gaplarni qog‘ozga qaramay ayta olguningizcha ovoz chiqarib takrorlang.",
        },
        rules: [
          { en: "Hello → name → from → age → Nice to meet you. Five short steps.", ru: "Привет → имя → откуда → возраст → Nice to meet you. Пять коротких шагов.", uz: "Salom → ism → qayerdan → yosh → Nice to meet you. Beshta qisqa qadam." },
          { en: "Countries and cities start with a capital letter: Uzbekistan, Russia, Tashkent.", ru: "Страны и города пишутся с заглавной буквы: Uzbekistan, Russia, Tashkent.", uz: "Mamlakatlar va shaharlar bosh harf bilan yoziladi: Uzbekistan, Russia, Tashkent." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "Hi! I'm Dilnoza.", hl: "I'm Dilnoza", tr: { ru: "Привет! Я Дилноза.", uz: "Salom! Men Dilnozaman." } },
          { en: "I'm from Samarkand.", hl: "I'm from", tr: { ru: "Я из Самарканда.", uz: "Men Samarqanddanman." } },
          { en: "I'm from Uzbekistan.", hl: "from Uzbekistan", tr: { ru: "Я из Узбекистана.", uz: "Men O‘zbekistondanman." } },
          {
            en: "I'm twelve years old.", hl: "years old",
            tr: { ru: "Мне двенадцать лет.", uz: "Men o‘n ikki yoshdaman." },
            note: { en: "You can also say just: I'm twelve.", ru: "Можно сказать и короче: I'm twelve.", uz: "Qisqaroq ham aytish mumkin: I'm twelve." },
          },
          { en: "I'm a student.", hl: "a student", tr: { ru: "Я ученик / студент.", uz: "Men o‘quvchiman / talabaman." } },
          { en: "I live in Tashkent.", hl: "live in", tr: { ru: "Я живу в Ташкенте.", uz: "Men Toshkentda yashayman." } },
          { en: "Where are you from?", hl: "Where are you from?", tr: { ru: "Откуда ты?", uz: "Qayerdansan?" } },
          { en: "How old are you?", hl: "How old", tr: { ru: "Сколько тебе лет?", uz: "Necha yoshdasan?" } },
          { en: "Nice to meet you, Olga!", hl: "Nice to meet you", tr: { ru: "Приятно познакомиться, Ольга!", uz: "Tanishganimdan xursandman, Olga!" } },
          {
            en: "Nice to meet you, too.", hl: "too",
            tr: { ru: "Мне тоже приятно.", uz: "Men ham xursandman." },
            note: { en: "too = also. It goes at the end.", ru: "too = «тоже». Стоит в конце предложения.", uz: "too = «ham». Gap oxirida keladi." },
          },
          { en: "I'm Anna, and I'm from Moscow. And you?", hl: "And you?", tr: { ru: "Я Анна, я из Москвы. А ты?", uz: "Men Annaman, Moskvadanman. O‘zing-chi?" } },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "from", ipa: "/frɒm/", pos: "preposition", def: { en: "shows the place where you were born or live", ru: "«Из»: показывает, откуда человек. I'm from Tashkent. — Я из Ташкента.", uz: "«-dan»: odam qayerdan ekanini bildiradi. I'm from Tashkent. — Men Toshkentdanman." }, tr: { ru: "из", uz: "-dan" }, ex: "I'm from Bukhara.", exTr: { ru: "Я из Бухары.", uz: "Men Buxorodanman." } },
          { w: "where", ipa: "/weə/", pos: "adverb", def: { en: "a question word about place", ru: "«Где? Откуда? Куда?» — вопросительное слово о месте.", uz: "«Qayerda? Qayerdan? Qayerga?» — joy haqidagi so‘roq so‘z." }, tr: { ru: "где", uz: "qayerda" }, ex: "Where are you from?", exTr: { ru: "Откуда ты?", uz: "Qayerdansan?" } },
          { w: "old", ipa: "/əʊld/", pos: "adjective", def: { en: "used to talk about age: How old are you?", ru: "Дословно «старый», но в вопросе How old are you? и в ответе … years old говорит о возрасте.", uz: "So‘zma-so‘z «qari», lekin How old are you? savolida va … years old javobida yoshni bildiradi." }, tr: { ru: "(о возрасте) лет", uz: "(yosh haqida) yosh" }, ex: "I'm ten years old.", exTr: { ru: "Мне десять лет.", uz: "Men o‘n yoshdaman." } },
          { w: "year", ipa: "/jɪə/", pos: "noun", def: { en: "12 months; plural: years", ru: "Год (12 месяцев). Во множественном числе — years.", uz: "Yil (12 oy). Ko‘plik shakli — years." }, tr: { ru: "год", uz: "yil" }, ex: "She's nine years old.", exTr: { ru: "Ей девять лет.", uz: "U to‘qqiz yoshda." } },
          { w: "student", ipa: "/ˈstjuː.dənt/", pos: "noun", def: { en: "a person who studies at a school, college or university", ru: "Учащийся: ученик школы, студент колледжа или университета.", uz: "O‘quvchi yoki talaba: maktab, kollej yoki universitetda o‘qiydigan odam." }, tr: { ru: "ученик; студент", uz: "o‘quvchi; talaba" }, ex: "I'm a student.", exTr: { ru: "Я ученик.", uz: "Men o‘quvchiman." } },
          { w: "teacher", ipa: "/ˈtiː.tʃə/", pos: "noun", def: { en: "a person whose job is to help people learn", ru: "Учитель, преподаватель.", uz: "O‘qituvchi, ustoz." }, tr: { ru: "учитель", uz: "o‘qituvchi" }, ex: "My mum is a teacher.", exTr: { ru: "Моя мама — учитель.", uz: "Oyim o‘qituvchi." } },
          { w: "live", ipa: "/lɪv/", pos: "verb", def: { en: "to have your home in a place", ru: "Жить (где-то). I live in Tashkent.", uz: "Yashamoq (biror joyda). I live in Tashkent." }, tr: { ru: "жить", uz: "yashamoq" }, ex: "I live in Moscow.", exTr: { ru: "Я живу в Москве.", uz: "Men Moskvada yashayman." } },
          { w: "city", ipa: "/ˈsɪt.i/", pos: "noun", def: { en: "a big town, for example Tashkent or London", ru: "Город, например Ташкент или Лондон.", uz: "Shahar, masalan, Toshkent yoki London." }, tr: { ru: "город", uz: "shahar" }, ex: "Samarkand is a beautiful city.", exTr: { ru: "Самарканд — красивый город.", uz: "Samarqand — go‘zal shahar." } },
          { w: "country", ipa: "/ˈkʌn.tri/", pos: "noun", def: { en: "a land with its own government, for example Uzbekistan", ru: "Страна, например Узбекистан.", uz: "Mamlakat, masalan, O‘zbekiston." }, tr: { ru: "страна", uz: "mamlakat" }, ex: "Uzbekistan is my country.", exTr: { ru: "Узбекистан — моя страна.", uz: "O‘zbekiston — mening vatanim." } },
          { w: "nice", ipa: "/naɪs/", pos: "adjective", def: { en: "good, pleasant", ru: "Приятный, хороший.", uz: "Yoqimli, yaxshi." }, tr: { ru: "приятный", uz: "yoqimli" }, ex: "Nice to meet you!", exTr: { ru: "Приятно познакомиться!", uz: "Tanishganimdan xursandman!" } },
          { w: "meet", ipa: "/miːt/", pos: "verb", def: { en: "to see and talk to someone, often for the first time", ru: "Встречать, знакомиться (часто впервые).", uz: "Uchrashmoq, tanishmoq (ko‘pincha birinchi marta)." }, tr: { ru: "встречать; знакомиться", uz: "uchrashmoq; tanishmoq" }, ex: "Nice to meet you, Tom.", exTr: { ru: "Приятно познакомиться, Том.", uz: "Tanishganimdan xursandman, Tom." } },
          { w: "friend", ipa: "/frend/", pos: "noun", def: { en: "a person you know well and like", ru: "Друг, подруга.", uz: "Do‘st, o‘rtoq." }, tr: { ru: "друг", uz: "do‘st" }, ex: "This is my friend Aziz.", exTr: { ru: "Это мой друг Азиз.", uz: "Bu mening do‘stim Aziz." } },
          { w: "too", ipa: "/tuː/", pos: "adverb", def: { en: "also; it goes at the end", ru: "Тоже, также. Ставится в конце.", uz: "Ham. Gap oxirida keladi." }, tr: { ru: "тоже", uz: "ham" }, ex: "Nice to meet you, too.", exTr: { ru: "Мне тоже приятно.", uz: "Men ham xursandman." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "Hi! I'm Madina. What's your name?", tr: { ru: "Привет! Я Мадина. Как тебя зовут?", uz: "Salom! Men Madinaman. Isming nima?" } },
          { who: "Tom", voice: "m", text: "Hello, Madina. My name is Tom. Nice to meet you.", tr: { ru: "Привет, Мадина. Меня зовут Том. Приятно познакомиться.", uz: "Salom, Madina. Mening ismim Tom. Tanishganimdan xursandman." } },
          { who: "Madina", voice: "f", text: "Nice to meet you, too. Where are you from, Tom?", tr: { ru: "Мне тоже. Откуда ты, Том?", uz: "Men ham. Qayerdansan, Tom?" } },
          { who: "Tom", voice: "m", text: "I'm from London. And you?", tr: { ru: "Я из Лондона. А ты?", uz: "Men Londondanman. O‘zing-chi?" } },
          { who: "Madina", voice: "f", text: "I'm from Samarkand, but I live in Tashkent. How old are you?", tr: { ru: "Я из Самарканда, но живу в Ташкенте. Сколько тебе лет?", uz: "Men Samarqanddanman, lekin Toshkentda yashayman. Necha yoshdasan?" } },
          { who: "Tom", voice: "m", text: "I'm fifteen. And you?", tr: { ru: "Мне пятнадцать. А тебе?", uz: "O‘n besh yoshdaman. O‘zing-chi?" } },
          { who: "Madina", voice: "f", text: "I'm fourteen. I'm a student at School 5.", tr: { ru: "Мне четырнадцать. Я учусь в школе № 5.", uz: "O‘n to‘rt yoshdaman. 5-maktabda o‘qiyman." } },
        ],
      },
      {
        t: "listen",
        title: "Meet Aziz",
        intro: {
          en: "Aziz introduces himself to his new English class. Listen and remember: where is he from, where does he live, how old is he?",
          ru: "Азиз представляется в новой группе по английскому. Послушайте и запомните: откуда он, где живёт и сколько ему лет?",
          uz: "Aziz yangi ingliz tili guruhida o‘zini tanishtiradi. Tinglang va eslab qoling: u qayerdan, qayerda yashaydi va necha yoshda?",
        },
        lines: [
          { who: "Aziz", voice: "m2", text: "Hello, everyone! My name is Aziz.", tr: { ru: "Всем привет! Меня зовут Азиз.", uz: "Hammaga salom! Mening ismim Aziz." } },
          { who: "Aziz", voice: "m2", text: "I'm from Bukhara, in Uzbekistan.", tr: { ru: "Я из Бухары, это в Узбекистане.", uz: "Men Buxorodanman, O‘zbekistondan." } },
          { who: "Aziz", voice: "m2", text: "Now I live in Tashkent with my family.", tr: { ru: "Сейчас я живу в Ташкенте с семьёй.", uz: "Hozir oilam bilan Toshkentda yashayman." } },
          { who: "Aziz", voice: "m2", text: "I'm fourteen years old. I'm a student.", tr: { ru: "Мне четырнадцать лет. Я ученик.", uz: "Men o‘n to‘rt yoshdaman. Men o‘quvchiman." } },
          { who: "Aziz", voice: "m2", text: "My English teacher is Ms Brown. Nice to meet you!", tr: { ru: "Моя учительница английского — мисс Браун. Приятно познакомиться!", uz: "Ingliz tili o‘qituvchim — Braun xonim. Tanishganimdan xursandman!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I have 12 years.", right: "I'm 12. / I'm 12 years old.",
            why: {
              en: "In English, age goes with am: I am 12 years old.",
              ru: "Это калька с «мне 12 лет». По-английски возраст выражается через am: I'm 12 years old.",
              uz: "Ingliz tilida yosh am bilan aytiladi: I'm 12 years old. «have» bu yerda ishlatilmaydi.",
            },
          },
          {
            wrong: "I'm 12 years.", right: "I'm 12 years old. / I'm 12.",
            why: {
              en: "Say “years old”, or just the number. “12 years” alone is not used for age.",
              ru: "Говорите years old целиком или только число. Просто «12 years» о возрасте не говорят.",
              uz: "years old ni to‘liq ayting yoki faqat sonni ayting. Yosh haqida faqat «12 years» deyilmaydi.",
            },
          },
          {
            wrong: "I from Moscow.", right: "I'm from Moscow.",
            why: {
              en: "Don't forget am: I am from Moscow → I'm from Moscow.",
              ru: "Не забывайте am: I am from Moscow → I'm from Moscow. В русском «Я из Москвы» глагола нет, а в английском он нужен.",
              uz: "am ni unutmang: I am from Moscow → I'm from Moscow.",
            },
          },
          {
            wrong: "Where you are from?", right: "Where are you from?",
            why: {
              en: "In a question, are comes before you.",
              ru: "В вопросе are ставится перед you: Where are you from?",
              uz: "So‘roq gapda are so‘zi you dan oldin keladi: Where are you from?",
            },
          },
          {
            wrong: "I am student.", right: "I am a student.",
            why: {
              en: "Before a job or one person, put a: a student, a teacher.",
              ru: "В русском и узбекском артиклей нет, а в английском перед профессией в единственном числе нужен a: a student, a teacher.",
              uz: "O‘zbek tilida artikl yo‘q, ingliz tilida esa birlikdagi kasb oldidan a kerak: a student, a teacher.",
            },
          },
          {
            wrong: "Nice to meet you! (to your friend every morning)", right: "Hi! / Nice to see you!",
            why: {
              en: "Nice to meet you is only for the first meeting.",
              ru: "Nice to meet you говорят только при первом знакомстве. Старому другу скажите Hi! или Nice to see you!",
              uz: "Nice to meet you faqat birinchi tanishuvda aytiladi. Eski do‘stingizga Hi! yoki Nice to see you! deng.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-intro-me-e1", kind: "mc", instr: CHOOSE,
          prompt: "Where are you from?",
          options: ["I'm from Samarkand.", "I'm twelve.", "I'm fine, thanks.", "I'm a student."], answer: 0,
          hint: { en: "“Where” is about a place.", ru: "Where — вопрос о месте.", uz: "Where — joy haqidagi savol." },
          why: { en: "Where are you from? — I'm from + place.", ru: "Where are you from? — I'm from + место.", uz: "Where are you from? — I'm from + joy." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-intro-me-e2", kind: "mc", instr: CHOOSE,
          prompt: "How old are you?",
          options: ["I'm thirteen years old.", "I have thirteen years.", "I'm from Moscow."], answer: 0,
          wrong: { 1: { en: "Not “have”: in English age goes with am.", ru: "Не have: в английском возраст — через am.", uz: "have emas: ingliz tilida yosh am bilan aytiladi." } },
          hint: { en: "I'm + number + years old.", ru: "I'm + число + years old.", uz: "I'm + son + years old." },
          why: { en: "I'm thirteen years old. = Мне тринадцать лет. / Men o‘n uch yoshdaman.", ru: "I'm thirteen years old. — Мне тринадцать лет.", uz: "I'm thirteen years old. — Men o‘n uch yoshdaman." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-intro-me-e3", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
          prompt: "I'm ___ Tashkent.", answer: ["from"],
          tr: { ru: "Я из Ташкента.", uz: "Men Toshkentdanman." },
          hint: { en: "из / -dan", ru: "«из»", uz: "«-dan»" },
          why: { en: "I'm from Tashkent. from = из / -dan.", ru: "I'm from Tashkent. from = «из».", uz: "I'm from Tashkent. from = «-dan»." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-intro-me-e4", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
          prompt: "I'm eleven years ___.", answer: ["old"],
          tr: { ru: "Мне одиннадцать лет.", uz: "Men o‘n bir yoshdaman." },
          hint: { en: "How ___ are you?", ru: "Вспомните вопрос How ___ are you?", uz: "How ___ are you? savolini eslang." },
          why: { en: "I'm eleven years old.", ru: "I'm eleven years old. — в ответе то же слово, что и в вопросе How old.", uz: "I'm eleven years old. — javobda How old savolidagi so‘z takrorlanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-intro-me-e5", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
          prompt: "Nice to ___ you!", answer: ["meet"],
          tr: { ru: "Приятно познакомиться!", uz: "Tanishganimdan xursandman!" },
          hint: { en: "The verb means “знакомиться / tanishmoq”.", ru: "Глагол со значением «знакомиться».", uz: "«Tanishmoq» ma’nosidagi fe’l." },
          why: { en: "Nice to meet you! — for the first meeting.", ru: "Nice to meet you! — при первом знакомстве.", uz: "Nice to meet you! — birinchi tanishuvda." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-intro-me-e6", kind: "match",
          instr: { en: "Match the question with the answer.", ru: "Соедините вопрос с ответом.", uz: "Savolni javob bilan moslang." },
          pairs: [
            { en: "What's your name?", m: { en: "I'm Olga.", ru: "I'm Olga. — Я Ольга.", uz: "I'm Olga. — Men Olgaman." } },
            { en: "Where are you from?", m: { en: "I'm from Russia.", ru: "I'm from Russia. — Я из России.", uz: "I'm from Russia. — Men Rossiyadanman." } },
            { en: "How old are you?", m: { en: "I'm sixteen.", ru: "I'm sixteen. — Мне шестнадцать.", uz: "I'm sixteen. — O‘n olti yoshdaman." } },
            { en: "How are you?", m: { en: "I'm fine, thanks.", ru: "I'm fine, thanks. — Хорошо, спасибо.", uz: "I'm fine, thanks. — Yaxshi, rahmat." } },
            { en: "Nice to meet you.", m: { en: "Nice to meet you, too.", ru: "Nice to meet you, too. — Мне тоже приятно.", uz: "Nice to meet you, too. — Men ham xursandman." } },
          ],
          hint: { en: "Look at the question word: What, Where, How old, How.", ru: "Смотрите на вопросительное слово: What, Where, How old, How.", uz: "So‘roq so‘zga qarang: What, Where, How old, How." },
          why: { en: "What → name, Where → place, How old → age, How → how you feel.", ru: "What → имя, Where → место, How old → возраст, How → самочувствие.", uz: "What → ism, Where → joy, How old → yosh, How → ahvol." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-intro-me-e7", kind: "order", instr: ORDER_Q,
          words: ["Where", "are", "you", "from"], extra: ["is"],
          tr: { ru: "Откуда ты?", uz: "Qayerdansan?" },
          hint: { en: "Where + are + you + …? One word is extra.", ru: "Where + are + you + …? Одно слово лишнее.", uz: "Where + are + you + …? Bitta so‘z ortiqcha." },
          why: { en: "Where are you from? — are comes before you; from goes at the end.", ru: "Where are you from? — are стоит перед you, а from — в конце.", uz: "Where are you from? — are you dan oldin, from esa oxirida keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-intro-me-e8", kind: "order", instr: ORDER,
          words: ["I'm", "ten", "years", "old"], extra: ["have"],
          tr: { ru: "Мне десять лет.", uz: "Men o‘n yoshdaman." },
          hint: { en: "Age: I'm + number + years old.", ru: "Возраст: I'm + число + years old.", uz: "Yosh: I'm + son + years old." },
          why: { en: "I'm ten years old. We don't use have for age.", ru: "I'm ten years old. Для возраста have не используется.", uz: "I'm ten years old. Yosh uchun have ishlatilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-intro-me-e9", kind: "fix", instr: FIX,
          sentence: "I have twelve years old.", at: 1, answer: ["am"],
          hint: { en: "Age uses the same verb as “I … Anna”.", ru: "Для возраста нужен тот же глагол, что и в «I … Anna».", uz: "Yosh uchun «I … Anna» dagi fe’l kerak." },
          why: { en: "I am twelve years old.", ru: "I am twelve years old. — Мне двенадцать лет.", uz: "I am twelve years old. — Men o‘n ikki yoshdaman." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-intro-me-e10", kind: "fix", instr: FIX,
          sentence: "Where is you from?", at: 1, answer: ["are"],
          hint: { en: "you + ?", ru: "you + ?", uz: "you + ?" },
          why: { en: "With you we use are: Where are you from?", ru: "С you используется are: Where are you from?", uz: "you bilan are ishlatiladi: Where are you from?" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-intro-me-e11", kind: "listen",
          instr: { en: "Listen to Aziz again. Choose the correct answer.", ru: "Ещё раз послушайте Азиза. Выберите правильный ответ.", uz: "Azizni yana tinglang. To‘g‘ri javobni tanlang." },
          say: "I'm from Bukhara, in Uzbekistan. Now I live in Tashkent with my family.",
          prompt: "Where is Aziz from?",
          options: ["Bukhara", "Tashkent", "Samarkand"], answer: 0,
          wrong: { 1: { en: "He LIVES in Tashkent, but he is FROM Bukhara.", ru: "Он ЖИВЁТ в Ташкенте, но он ИЗ Бухары.", uz: "U Toshkentda YASHAYDI, lekin u Buxorodan." } },
          hint: { en: "Listen for “I'm from…”.", ru: "Слушайте «I'm from…».", uz: "«I'm from…» ga quloq soling." },
          why: { en: "I'm from Bukhara. He lives in Tashkent now.", ru: "I'm from Bukhara — он из Бухары, а живёт сейчас в Ташкенте.", uz: "I'm from Bukhara — u Buxorodan, hozir esa Toshkentda yashaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-intro-me-e12", kind: "listen",
          instr: { en: "Listen to Aziz again. Choose the correct answer.", ru: "Ещё раз послушайте Азиза. Выберите правильный ответ.", uz: "Azizni yana tinglang. To‘g‘ri javobni tanlang." },
          say: "I'm fourteen years old. I'm a student.",
          prompt: "How old is Aziz?",
          options: ["4", "14", "40"], answer: 1,
          hint: { en: "fourTEEN: the stress is at the end.", ru: "fourTEEN: ударение в конце.", uz: "fourTEEN: urg‘u oxirida." },
          why: { en: "fourteen = 14. forty = 40.", ru: "fourteen = 14, а forty = 40.", uz: "fourteen = 14, forty esa = 40." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-intro-me-e13", kind: "listen", instr: LISTEN,
          say: "Hi, I'm Sara. Nice to meet you.",
          prompt: "What is the best answer?",
          options: ["Nice to meet you, too. I'm Timur.", "I'm fine, thank you.", "Goodbye, Sara."], answer: 0,
          hint: { en: "Sara meets you for the first time.", ru: "Сара знакомится с вами впервые.", uz: "Sara siz bilan birinchi marta tanishyapti." },
          why: { en: "Nice to meet you. — Nice to meet you, too. Then say your name.", ru: "На «Nice to meet you» отвечают «Nice to meet you, too» и называют своё имя.", uz: "«Nice to meet you» ga «Nice to meet you, too» deb javob berib, ismingizni aytasiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-intro-me-e14", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I'm from Moscow.", "I from Moscow.", "I'm a student.", "I am student.", "I'm ten years old."], answer: [0, 2, 4],
          hint: { en: "Check for am ('m) and a.", ru: "Проверьте, есть ли am ('m) и a.", uz: "am ('m) va a bor-yo‘qligini tekshiring." },
          why: { en: "“I from Moscow” has no am, and “I am student” has no a.", ru: "В «I from Moscow» нет am, а в «I am student» нет артикля a.", uz: "«I from Moscow» da am yo‘q, «I am student» da esa a artikli yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-intro-me-e15", kind: "dict", instr: DICT,
          say: "Where are you from?", answer: ["Where are you from?", "Where are you from"],
          hint: { en: "A question with four words.", ru: "Вопрос из четырёх слов.", uz: "To‘rt so‘zli savol." },
          why: { en: "Where are you from? — Откуда ты? / Qayerdansan?", ru: "Where are you from? — «Откуда ты?».", uz: "Where are you from? — «Qayerdansan?»." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-intro-me-e16", kind: "dict", instr: DICT,
          say: "I'm a student from Samarkand.", answer: ["I'm a student from Samarkand.", "I am a student from Samarkand."],
          hint: { en: "I'm + a + job + from + city.", ru: "I'm + a + занятие + from + город.", uz: "I'm + a + mashg‘ulot + from + shahar." },
          why: { en: "I'm a student from Samarkand. Samarkand has a capital S.", ru: "I'm a student from Samarkand. — Я ученик из Самарканда. Samarkand — с заглавной S.", uz: "I'm a student from Samarkand. — Men Samarqandlik o‘quvchiman. Samarkand — bosh S bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-intro-me-e17", kind: "mc",
          instr: { en: "You see your friend Tom at school. You see him every day. What do you say?", ru: "Вы видите своего друга Тома в школе. Вы видитесь каждый день. Что вы скажете?", uz: "Maktabda do‘stingiz Tomni ko‘rdingiz. Siz har kuni ko‘rishasiz. Nima deysiz?" },
          prompt: "You see Tom. You say: …",
          options: ["Hi, Tom!", "Nice to meet you, Tom!", "How old are you, Tom?"], answer: 0,
          wrong: { 1: { en: "Nice to meet you is only for the first meeting.", ru: "Nice to meet you — только при первом знакомстве.", uz: "Nice to meet you — faqat birinchi tanishuvda." } },
          hint: { en: "You know Tom very well.", ru: "Вы хорошо знаете Тома.", uz: "Siz Tomni yaxshi taniysiz." },
          why: { en: "To a friend you see every day, just say Hi!", ru: "Другу, которого видите каждый день, просто говорят Hi!", uz: "Har kuni ko‘radigan do‘stga shunchaki Hi! deyiladi." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you are B, a new student. Play A's line, then say B's line — use YOUR name, city and age.",
          ru: "Ролевая игра: вы — B, новый ученик. Включите реплику A, затем скажите реплику B — со СВОИМ именем, городом и возрастом.",
          uz: "Rolli o‘yin: siz — B, yangi o‘quvchi. A ning gapini ijro eting, so‘ng B ning gapini ayting — O‘ZINGIZNING ismingiz, shahringiz va yoshingiz bilan.",
        },
        lines: [
          { who: "A", voice: "f", text: "Hi! I'm Anna. What's your name?", tr: { ru: "Привет! Я Анна. Как тебя зовут?", uz: "Salom! Men Annaman. Isming nima?" } },
          { who: "B", voice: "m", text: "Hello, Anna. I'm Timur. Nice to meet you.", tr: { ru: "Привет, Анна. Я Тимур. Приятно познакомиться.", uz: "Salom, Anna. Men Timurman. Tanishganimdan xursandman." } },
          { who: "A", voice: "f", text: "Nice to meet you, too. Where are you from?", tr: { ru: "Мне тоже. Откуда ты?", uz: "Men ham. Qayerdansan?" } },
          { who: "B", voice: "m", text: "I'm from Tashkent. And you?", tr: { ru: "Я из Ташкента. А ты?", uz: "Men Toshkentdanman. O‘zing-chi?" } },
          { who: "A", voice: "f", text: "I'm from Moscow. How old are you?", tr: { ru: "Я из Москвы. Сколько тебе лет?", uz: "Men Moskvadanman. Necha yoshdasan?" } },
          { who: "B", voice: "m", text: "I'm thirteen years old. I'm a student.", tr: { ru: "Мне тринадцать лет. Я ученик.", uz: "Men o‘n uch yoshdaman. Men o‘quvchiman." } },
        ],
      },
      {
        t: "write", min: 15,
        prompt: {
          en: "Introduce yourself in 4–5 sentences: hello, your name, where you are from, your age, and what you do. End with “Nice to meet you!”.",
          ru: "Представьтесь в 4–5 предложениях: поздоровайтесь, назовите имя, откуда вы, сколько вам лет и чем занимаетесь. Закончите фразой «Nice to meet you!».",
          uz: "O‘zingizni 4–5 ta gapda tanishtiring: salomlashing, ismingizni, qayerdan ekanligingizni, yoshingizni va nima bilan shug‘ullanishingizni ayting. «Nice to meet you!» bilan tugating.",
        },
        model: "Hello! My name is Dilnoza. I'm from Samarkand, in Uzbekistan. I'm twelve years old. I'm a student. Nice to meet you!",
        modelTr: {
          ru: "Здравствуйте! Меня зовут Дилноза. Я из Самарканда, это в Узбекистане. Мне двенадцать лет. Я ученица. Приятно познакомиться!",
          uz: "Salom! Mening ismim Dilnoza. Men Samarqanddanman, O‘zbekistondan. Men o‘n ikki yoshdaman. Men o‘quvchiman. Tanishganimdan xursandman!",
        },
        tips: [
          { en: "Start most sentences with I'm.", ru: "Начинайте большинство предложений с I'm.", uz: "Ko‘pchilik gaplarni I'm bilan boshlang." },
          { en: "Use a capital letter for your name, your city and your country.", ru: "Имя, город и страну пишите с заглавной буквы.", uz: "Ism, shahar va mamlakat nomini bosh harf bilan yozing." },
          { en: "Then say it aloud without reading. This is your first speech in English!", ru: "Потом скажите это вслух, не подглядывая. Это ваша первая речь на английском!", uz: "Keyin buni qog‘ozga qaramay ovoz chiqarib ayting. Bu sizning ingliz tilidagi birinchi nutqingiz!" },
        ],
      },
    ],
    quiz: [
      {
        id: "prea1-intro-me-q1", kind: "fill",
        instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
        prompt: "I'm ___ Russia.", answer: ["from"],
        tr: { ru: "Я из России.", uz: "Men Rossiyadanman." },
        hint: { en: "из / -dan", ru: "«из»", uz: "«-dan»" },
        why: { en: "I'm from Russia.", ru: "I'm from Russia. — Я из России.", uz: "I'm from Russia. — Men Rossiyadanman." },
      },
      {
        id: "prea1-intro-me-q2", kind: "mc", instr: CHOOSE,
        prompt: "Choose the correct sentence.",
        options: ["I have fifteen years.", "I'm fifteen years old.", "I'm fifteen years."], answer: 1,
        hint: { en: "am + number + years old.", ru: "am + число + years old.", uz: "am + son + years old." },
        why: { en: "I'm fifteen years old. Not “have”, and not “years” without “old”.", ru: "I'm fifteen years old. Не have и не years без old.", uz: "I'm fifteen years old. have emas, old siz years ham emas." },
      },
      {
        id: "prea1-intro-me-q3", kind: "order", instr: ORDER_Q,
        words: ["How", "old", "are", "you"],
        tr: { ru: "Сколько тебе лет?", uz: "Necha yoshdasan?" },
        hint: { en: "How old + are + you?", ru: "How old + are + you?", uz: "How old + are + you?" },
        why: { en: "How old are you? — the question about age.", ru: "How old are you? — вопрос о возрасте.", uz: "How old are you? — yosh haqidagi savol." },
      },
      {
        id: "prea1-intro-me-q4", kind: "listen", instr: LISTEN,
        say: "Where are you from?",
        prompt: "What is a good answer?",
        options: ["I'm fourteen.", "I'm from Tashkent.", "My name is Aziz."], answer: 1,
        hint: { en: "Where = place.", ru: "Where — место.", uz: "Where — joy." },
        why: { en: "Where are you from? — I'm from Tashkent.", ru: "Where are you from? — I'm from Tashkent.", uz: "Where are you from? — I'm from Tashkent." },
      },
      {
        id: "prea1-intro-me-q5", kind: "fix", instr: FIX,
        sentence: "I'm ten year old.", at: 2, answer: ["years"],
        hint: { en: "Ten = more than one.", ru: "Десять — это больше одного.", uz: "O‘n — bittadan ko‘p." },
        why: { en: "ten years old: more than one year → years.", ru: "ten years old: лет больше одного, поэтому years.", uz: "ten years old: yil bittadan ko‘p, shuning uchun years." },
      },
    ],
  },
];
