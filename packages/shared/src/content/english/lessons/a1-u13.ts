/* English Academy · unit a1-u13 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a1-want", level: "a1", unit: "a1-u13", title: "want to and would like",
    mins: 20, skills: ["grammar", "speaking", "vocabulary"],
    goal: {
      en: "You will be able to say what you want with want and want to, ask and offer politely with would like, answer Yes, please / No, thank you, and say what you want other people to do: I want you to…",
      ru: "Вы научитесь говорить, чего вы хотите, с помощью want и want to, вежливо просить и предлагать с would like, отвечать Yes, please / No, thank you и говорить, что вы хотите, чтобы сделали другие: I want you to…",
      uz: "Siz want va want to yordamida nimani xohlashingizni aytishni, would like bilan muloyim so‘rash va taklif qilishni, Yes, please / No, thank you deb javob berishni hamda boshqalar nima qilishini xohlashingizni aytishni o‘rganasiz: I want you to…",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "want + noun · want to + verb", ru: "want + существительное · want to + глагол", uz: "want + ot · want to + fe’l" },
        body: {
          en: "We use want for wishes. After want, put a noun (a thing) or to + verb (an action): I want a new phone. I want to buy a new phone. Want is a normal Present Simple verb: he/she/it wants, I don't want, she doesn't want, Do you want…? Does he want…? Don't forget to before the verb: I want to sleep, NOT I want sleep.",
          ru: "Want (хотеть) выражает желание. После want ставится существительное (вещь) или to + глагол (действие): I want a new phone — Я хочу новый телефон. I want to buy a new phone — Я хочу купить новый телефон. Want — обычный глагол в Present Simple: he/she/it wants, I don't want, she doesn't want, Do you want…? Does he want…? Не забывайте to перед глаголом: I want to sleep, а НЕ I want sleep.",
          uz: "Want (xohlamoq) istakni bildiradi. Want dan keyin ot (narsa) yoki to + fe’l (harakat) keladi: I want a new phone — Men yangi telefon xohlayman. I want to buy a new phone — Men yangi telefon sotib olmoqchiman. Want — Present Simple dagi oddiy fe’l: he/she/it wants, I don't want, she doesn't want, Do you want…? Does he want…? Fe’ldan oldin to ni unutmang: I want to sleep, I want sleep — XATO.",
        },
        rules: [
          { en: "+ I want a coffee. · She wants to travel.", ru: "+ I want a coffee. · She wants to travel.", uz: "+ I want a coffee. · She wants to travel." },
          { en: "− I don't want tea. · He doesn't want to go.", ru: "− I don't want tea. · He doesn't want to go.", uz: "− I don't want tea. · He doesn't want to go." },
          { en: "? Do you want a sandwich? · Does she want to come?", ru: "? Do you want a sandwich? · Does she want to come?", uz: "? Do you want a sandwich? · Does she want to come?" },
        ],
        pattern: "want + noun · want + to + verb",
      },
      {
        t: "explain",
        head: { en: "would like: the polite want", ru: "would like — вежливое «хочу»", uz: "would like — muloyim «xohlayman»" },
        body: {
          en: "Would like means the same as want, but it is more polite. Use it in shops, cafés, restaurants and with people you don't know well. The short form is I'd like (= I would like). It also takes a noun or to + verb: I'd like a cup of tea. I'd like to pay, please. Would never changes: she would like, NOT she would likes. To offer something, ask Would you like…? and answer Yes, please. or No, thank you. Careful: I like tea = I like it in general, always. I'd like tea = I want tea now.",
          ru: "Would like значит то же, что want, но звучит вежливее (как русское «я бы хотел»). Используйте его в магазине, кафе, ресторане и с малознакомыми людьми. Краткая форма — I'd like (= I would like). После него тоже идёт существительное или to + глагол: I'd like a cup of tea. I'd like to pay, please. Would никогда не меняется: she would like, а НЕ she would likes. Чтобы что-то предложить, спросите Would you like…? Ответ: Yes, please. или No, thank you. Осторожно: I like tea — я люблю чай (вообще, всегда). I'd like tea — я хочу чаю (сейчас).",
          uz: "Would like ham want ma’nosini beradi, lekin muloyimroq eshitiladi (o‘zbekchadagi «…istardim» kabi). Uni do‘kon, kafe, restoranda va yaxshi tanimagan odamlar bilan ishlating. Qisqa shakli — I'd like (= I would like). Undan keyin ham ot yoki to + fe’l keladi: I'd like a cup of tea. I'd like to pay, please. Would hech qachon o‘zgarmaydi: she would like, she would likes — XATO. Biror narsa taklif qilish uchun Would you like…? deb so‘rang. Javob: Yes, please. yoki No, thank you. Ehtiyot bo‘ling: I like tea — men choyni yaxshi ko‘raman (umuman, doim). I'd like tea — hozir choy ichgim keladi.",
        },
        rules: [
          { en: "I'd like + noun: I'd like a glass of water, please.", ru: "I'd like + существительное: I'd like a glass of water, please.", uz: "I'd like + ot: I'd like a glass of water, please." },
          { en: "I'd like + to + verb: I'd like to book a table.", ru: "I'd like + to + глагол: I'd like to book a table.", uz: "I'd like + to + fe’l: I'd like to book a table." },
          { en: "Would you like…? — Yes, please. / No, thank you.", ru: "Would you like…? — Yes, please. / No, thank you.", uz: "Would you like…? — Yes, please. / No, thank you." },
          { en: "I like… = in general · I'd like… = now, a polite wish.", ru: "I like… = вообще, всегда · I'd like… = сейчас, вежливое желание.", uz: "I like… = umuman, doim · I'd like… = hozir, muloyim istak." },
        ],
        pattern: "I'd like (+ to + verb) · Would you like (+ to + verb)?",
      },
      {
        t: "explain",
        head: { en: "I want you to… (NOT I want that you…)", ru: "I want you to… (а НЕ I want that you…)", uz: "I want you to… (I want that you… — XATO)" },
        body: {
          en: "In Russian we say «Я хочу, чтобы ты пришёл», and in Uzbek «Kelishingni xohlayman». In English there is no that here. Use want + person + to + verb: I want you to come. My parents want me to study. I'd like you to meet my sister. For the person, use me, you, him, her, us, them — not I, he, she.",
          ru: "По-русски мы говорим «Я хочу, чтобы ты пришёл». В английском здесь нет that (чтобы). Схема: want + человек + to + глагол: I want you to come. My parents want me to study — Родители хотят, чтобы я учился. I'd like you to meet my sister — Я хочу познакомить тебя с сестрой. Человек обозначается местоимениями me, you, him, her, us, them — не I, he, she.",
          uz: "O‘zbekchada «Kelishingni xohlayman» deymiz. Ingliz tilida bu yerda that ishlatilmaydi. Tuzilishi: want + kishi + to + fe’l: I want you to come. My parents want me to study — Ota-onam o‘qishimni xohlashadi. I'd like you to meet my sister — Seni singlim bilan tanishtirmoqchiman. Kishi me, you, him, her, us, them olmoshlari bilan beriladi — I, he, she emas.",
        },
        rules: [
          { en: "want / would like + person + to + verb: I want you to help me.", ru: "want / would like + человек + to + глагол: I want you to help me.", uz: "want / would like + kishi + to + fe’l: I want you to help me." },
          { en: "Use me, him, her, us, them: She wants me to call her.", ru: "Используйте me, him, her, us, them: She wants me to call her.", uz: "me, him, her, us, them ishlating: She wants me to call her." },
          { en: "NOT: I want that you help me.", ru: "НЕЛЬЗЯ: I want that you help me.", uz: "XATO: I want that you help me." },
        ],
        pattern: "want + me / you / him / her / us / them + to + verb",
      },
      {
        t: "examples",
        items: [
          { en: "I want a glass of water.", tr: { ru: "Я хочу стакан воды.", uz: "Men bir stakan suv xohlayman." }, hl: "want a" },
          { en: "Madina wants a new bike for her birthday.", tr: { ru: "Мадина хочет новый велосипед на день рождения.", uz: "Madina tug‘ilgan kuniga yangi velosiped xohlaydi." }, hl: "wants" },
          { en: "I want to visit Samarkand in spring.", tr: { ru: "Я хочу съездить в Самарканд весной.", uz: "Men bahorda Samarqandga borishni xohlayman." }, hl: "want to visit" },
          { en: "Timur doesn't want to go to bed.", tr: { ru: "Тимур не хочет ложиться спать.", uz: "Timur uxlashga yotishni xohlamaydi." }, hl: "doesn't want to" },
          { en: "Do you want to watch a film tonight?", tr: { ru: "Хочешь посмотреть фильм сегодня вечером?", uz: "Bugun kechqurun film ko‘rishni xohlaysanmi?" }, hl: "Do you want to" },
          {
            en: "I'd like a cup of tea, please.", tr: { ru: "Я бы хотел чашку чая, пожалуйста.", uz: "Bir piyola choy istardim, iltimos." }, hl: "I'd like",
            note: { en: "I'd = I would. It is polite: use it in cafés and shops.", ru: "I'd = I would. Это вежливо: так говорят в кафе и магазинах.", uz: "I'd = I would. Bu muloyim: kafe va do‘konlarda shunday deyiladi." },
          },
          { en: "Would you like some cake? — Yes, please.", tr: { ru: "Хотите торта? — Да, пожалуйста.", uz: "Tort olasizmi? — Ha, iltimos." }, hl: "Would you like" },
          { en: "Would you like to come with us? — No, thank you.", tr: { ru: "Не хотите пойти с нами? — Нет, спасибо.", uz: "Biz bilan borishni xohlaysizmi? — Yo‘q, rahmat." }, hl: "Would you like to" },
          {
            en: "My parents want me to study medicine.", tr: { ru: "Мои родители хотят, чтобы я изучал медицину.", uz: "Ota-onam tibbiyotni o‘qishimni xohlashadi." }, hl: "want me to study",
            note: { en: "want + me + to + verb. NOT want that I study.", ru: "want + me + to + глагол. НЕ want that I study.", uz: "want + me + to + fe’l. want that I study — XATO." },
          },
          { en: "I'd like you to meet my friend Olga.", tr: { ru: "Я хочу познакомить тебя с моей подругой Ольгой.", uz: "Seni dugonam Olga bilan tanishtirmoqchiman." }, hl: "I'd like you to meet" },
          {
            en: "I like coffee, but now I'd like some juice.", tr: { ru: "Я люблю кофе, но сейчас я бы выпил сока.", uz: "Men kofeni yaxshi ko‘raman, lekin hozir sharbat ichgim kelyapti." }, hl: "I'd like some juice",
            note: { en: "I like = always, in general. I'd like = now.", ru: "I like — всегда, вообще. I'd like — сейчас.", uz: "I like — doim, umuman. I'd like — hozir." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "want", ipa: "/wɒnt/", pos: "verb", def: { en: "to wish to have or do something", ru: "желать что-то иметь или сделать", uz: "biror narsaga ega bo‘lish yoki biror ishni qilishni istamoq" }, tr: { ru: "хотеть", uz: "xohlamoq" }, ex: "I want a new phone.", exTr: { ru: "Я хочу новый телефон.", uz: "Men yangi telefon xohlayman." } },
          { w: "would like", ipa: "/wʊd ˈlaɪk/", pos: "phrase", def: { en: "a polite way to say want", ru: "вежливый способ сказать «хочу»", uz: "«xohlayman» ning muloyim shakli" }, tr: { ru: "хотел бы", uz: "istardim" }, ex: "I'd like a glass of juice, please.", exTr: { ru: "Я бы хотел стакан сока, пожалуйста.", uz: "Bir stakan sharbat istardim, iltimos." } },
          { w: "need", ipa: "/niːd/", pos: "verb", def: { en: "you must have it; it is very important for you", ru: "вам это обязательно нужно, это очень важно", uz: "sizga albatta kerak, bu siz uchun juda muhim" }, tr: { ru: "нуждаться, нужно", uz: "kerak bo‘lmoq" }, ex: "I need a pen for the test.", exTr: { ru: "Мне нужна ручка для теста.", uz: "Test uchun menga ruchka kerak." } },
          { w: "wish", ipa: "/wɪʃ/", pos: "noun", def: { en: "something you want to happen", ru: "то, что вы хотите, чтобы случилось", uz: "bo‘lishini xohlagan narsangiz" }, tr: { ru: "желание", uz: "istak" }, ex: "My wish is to see the sea.", exTr: { ru: "Моё желание — увидеть море.", uz: "Mening istagim — dengizni ko‘rish." } },
          { w: "dream", ipa: "/driːm/", pos: "noun", def: { en: "a big wish for the future", ru: "большое желание на будущее", uz: "kelajak uchun katta istak" }, tr: { ru: "мечта", uz: "orzu" }, ex: "My dream is to become a pilot.", exTr: { ru: "Моя мечта — стать пилотом.", uz: "Mening orzuim — uchuvchi bo‘lish." } },
          { w: "become", ipa: "/bɪˈkʌm/", pos: "verb", def: { en: "to start to be something", ru: "начать быть кем-то или чем-то", uz: "kimdir yoki nimadir bo‘lib qolmoq" }, tr: { ru: "стать", uz: "bo‘lmoq" }, ex: "Aziz wants to become a doctor.", exTr: { ru: "Азиз хочет стать врачом.", uz: "Aziz shifokor bo‘lmoqchi." } },
          { w: "save", ipa: "/seɪv/", pos: "verb", def: { en: "to keep money and not spend it", ru: "откладывать деньги и не тратить их", uz: "pulni sarflamay, yig‘ib bormoq" }, tr: { ru: "копить", uz: "pul yig‘moq" }, ex: "I want to save money for a laptop.", exTr: { ru: "Я хочу накопить денег на ноутбук.", uz: "Men noutbuk uchun pul yig‘moqchiman." } },
          { w: "offer", ipa: "/ˈɒfə/", pos: "verb", def: { en: "to ask someone if they want something", ru: "спросить, хочет ли человек что-то", uz: "kimdandir biror narsa xohlaydimi, deb so‘ramoq" }, tr: { ru: "предлагать", uz: "taklif qilmoq" }, ex: "She offers us tea and sweets.", exTr: { ru: "Она предлагает нам чай и сладости.", uz: "U bizga choy va shirinlik taklif qiladi." } },
          { w: "polite", ipa: "/pəˈlaɪt/", pos: "adjective", def: { en: "speaking nicely to people, with please and thank you", ru: "говорящий с людьми вежливо, с please и thank you", uz: "odamlar bilan please va thank you bilan yoqimli gaplashadigan" }, tr: { ru: "вежливый", uz: "muloyim" }, ex: "Would you like…? is very polite.", exTr: { ru: "Would you like…? — это очень вежливо.", uz: "Would you like…? — bu juda muloyim." } },
          { w: "rude", ipa: "/ruːd/", pos: "adjective", def: { en: "not polite", ru: "невежливый", uz: "muloyim emas, odobsiz" }, tr: { ru: "грубый", uz: "qo‘pol" }, ex: "“Give me water!” sounds rude.", exTr: { ru: "«Дай мне воды!» звучит грубо.", uz: "“Give me water!” qo‘pol eshitiladi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Aziz", voice: "m", text: "Come in, Sara! Would you like some tea?", tr: { ru: "Заходи, Сара! Хочешь чаю?", uz: "Kiring, Sara! Choy ichasizmi?" } },
          { who: "Sara", voice: "f", text: "Yes, please. I'd like green tea.", tr: { ru: "Да, пожалуйста. Я бы выпила зелёного чая.", uz: "Ha, iltimos. Ko‘k choy istardim." } },
          { who: "Aziz", voice: "m", text: "Would you like some plov too? My mother makes it every Sunday.", tr: { ru: "А плов хочешь? Мама готовит его каждое воскресенье.", uz: "Palov ham olasizmi? Onam uni har yakshanba pishiradi." } },
          { who: "Sara", voice: "f", text: "No, thank you. I'm not hungry. But I'd like to try her bread!", tr: { ru: "Нет, спасибо. Я не голодна. Но я бы попробовала её хлеб!", uz: "Yo‘q, rahmat. Qornim och emas. Lekin uning nonidan tatib ko‘rmoqchiman!" } },
          { who: "Aziz", voice: "m", text: "Of course. So, what do you want to do after university?", tr: { ru: "Конечно. Итак, чем ты хочешь заниматься после университета?", uz: "Albatta. Xo‘sh, universitetdan keyin nima qilmoqchisiz?" } },
          { who: "Sara", voice: "f", text: "I want to become a doctor. My parents want me to work in London.", tr: { ru: "Я хочу стать врачом. Мои родители хотят, чтобы я работала в Лондоне.", uz: "Men shifokor bo‘lmoqchiman. Ota-onam Londonda ishlashimni xohlashadi." } },
          { who: "Aziz", voice: "m", text: "And what do you want?", tr: { ru: "А чего хочешь ты?", uz: "O‘zingiz-chi, nimani xohlaysiz?" } },
          { who: "Sara", voice: "f", text: "I want to work here, in Tashkent!", tr: { ru: "Я хочу работать здесь, в Ташкенте!", uz: "Men shu yerda, Toshkentda ishlamoqchiman!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I want go home.", right: "I want to go home.",
            why: { en: "After want, put to before a verb: want to go, want to eat.", ru: "После want перед глаголом нужно to: want to go, want to eat.", uz: "Want dan keyin fe’ldan oldin to kerak: want to go, want to eat." },
          },
          {
            wrong: "She want a new dress.", right: "She wants a new dress.",
            why: { en: "Want is a normal Present Simple verb: he/she/it wants.", ru: "Want — обычный глагол в Present Simple: he/she/it wants.", uz: "Want — Present Simple dagi oddiy fe’l: he/she/it wants." },
          },
          {
            wrong: "I want that you help me.", right: "I want you to help me.",
            why: { en: "Russian «хочу, чтобы…» and Uzbek «…ishingni xohlayman» become want + person + to + verb. No that.", ru: "Русское «хочу, чтобы ты…» по-английски — want + человек + to + глагол. Без that.", uz: "O‘zbekcha «…ishingni xohlayman» inglizchada want + kishi + to + fe’l bo‘ladi. That ishlatilmaydi." },
          },
          {
            wrong: "Would you like some tea? — Yes, I like.", right: "Would you like some tea? — Yes, please.",
            why: { en: "Answer an offer with Yes, please or No, thank you. Yes, I like is not a full answer.", ru: "На предложение отвечают Yes, please или No, thank you. Yes, I like — неправильный ответ.", uz: "Taklifga Yes, please yoki No, thank you deb javob beriladi. Yes, I like — noto‘g‘ri javob." },
          },
          {
            wrong: "He would likes a sandwich.", right: "He would like a sandwich.",
            why: { en: "Would never changes, and the verb after it has no -s.", ru: "Would никогда не меняется, и глагол после него без -s.", uz: "Would hech qachon o‘zgarmaydi, undan keyingi fe’l -s olmaydi." },
          },
          {
            wrong: "I want a coffee. (to a waiter)", right: "I'd like a coffee, please.",
            why: { en: "To a waiter or in a shop, I want sounds too direct. Use I'd like… and please.", ru: "Официанту или продавцу I want звучит слишком резко. Говорите I'd like… и please.", uz: "Ofitsiant yoki sotuvchiga I want juda keskin eshitiladi. I'd like… va please deng." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-want-e1", kind: "mc", instr: CHOOSE,
          prompt: "I want ___ a new phone.",
          options: ["buy", "to buy", "buying"], answer: 1,
          wrong: {
            0: { en: "You need to before the verb after want.", ru: "После want перед глаголом нужно to.", uz: "Want dan keyin fe’ldan oldin to kerak." },
            2: { en: "After want we don't use -ing. Use to + verb.", ru: "После want не используется -ing. Нужно to + глагол.", uz: "Want dan keyin -ing ishlatilmaydi. to + fe’l kerak." },
          },
          hint: { en: "want + to + verb.", ru: "want + to + глагол.", uz: "want + to + fe’l." },
          why: { en: "After want, an action needs to: I want to buy a new phone.", ru: "После want действие идёт с to: I want to buy a new phone.", uz: "Want dan keyin harakat to bilan keladi: I want to buy a new phone." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-want-e2", kind: "mc",
          instr: { en: "Choose the best sentence.", ru: "Выберите лучший вариант.", uz: "Eng yaxshi variantni tanlang." },
          prompt: "You are in a café. What do you say to the waiter?",
          options: ["I want a cup of tea.", "I'd like a cup of tea, please.", "Give me a cup of tea."], answer: 1,
          wrong: {
            0: { en: "Correct grammar, but too direct for a waiter.", ru: "Грамматически верно, но слишком резко для официанта.", uz: "Grammatik to‘g‘ri, lekin ofitsiant uchun juda keskin." },
            2: { en: "Give me… sounds rude.", ru: "Give me… звучит грубо.", uz: "Give me… qo‘pol eshitiladi." },
          },
          hint: { en: "Which one is polite?", ru: "Какой вариант вежливый?", uz: "Qaysi biri muloyim?" },
          why: { en: "I'd like… + please is the polite way to order.", ru: "I'd like… + please — вежливый способ заказать.", uz: "I'd like… + please — buyurtma berishning muloyim usuli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-want-e3", kind: "fill", instr: FILL_VERB,
          prompt: "Timur ___ (want) a new bike for his birthday.",
          answer: ["wants"],
          tr: { ru: "Тимур хочет новый велосипед на день рождения.", uz: "Timur tug‘ilgan kuniga yangi velosiped xohlaydi." },
          hint: { en: "Timur = he.", ru: "Тимур = he.", uz: "Timur = he." },
          why: { en: "With he/she/it, add -s: Timur wants.", ru: "С he/she/it добавляем -s: Timur wants.", uz: "he/she/it bilan -s qo‘shiladi: Timur wants." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-want-e4", kind: "fill", instr: FILL_VERB,
          prompt: "My little sister ___ (not want) to eat her soup.",
          answer: ["doesn't want", "does not want"],
          tr: { ru: "Моя младшая сестра не хочет есть свой суп.", uz: "Singlim sho‘rvasini ichishni xohlamaydi." },
          hint: { en: "she → doesn't + verb without -s.", ru: "she → doesn't + глагол без -s.", uz: "she → doesn't + -s siz fe’l." },
          why: { en: "Negative with she: doesn't want (no -s on want).", ru: "Отрицание с she: doesn't want (у want нет -s).", uz: "she bilan inkor: doesn't want (want -s olmaydi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-want-e5", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Would you like some more plov? — No, ___ you. I'm full.",
          answer: ["thank"],
          tr: { ru: "Хотите ещё плова? — Нет, спасибо. Я сыт.", uz: "Yana palov olasizmi? — Yo‘q, rahmat. Qornim to‘q." },
          hint: { en: "The polite no to an offer.", ru: "Вежливый отказ от предложения.", uz: "Taklifga muloyim rad javobi." },
          why: { en: "Yes, please. / No, thank you. are the answers to Would you like…?", ru: "На Would you like…? отвечают Yes, please. / No, thank you.", uz: "Would you like…? ga Yes, please. / No, thank you. deb javob beriladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-want-e6", kind: "order", instr: ORDER,
          words: ["I'd", "like", "to", "visit", "Bukhara."], extra: ["visiting"],
          tr: { ru: "Я бы хотел съездить в Бухару.", uz: "Buxoroga borishni istardim." },
          hint: { en: "I'd like + to + verb. One word is extra.", ru: "I'd like + to + глагол. Одно слово лишнее.", uz: "I'd like + to + fe’l. Bitta so‘z ortiqcha." },
          why: { en: "I'd like to visit Bukhara. After would like we use to + verb, not -ing.", ru: "I'd like to visit Bukhara. После would like — to + глагол, а не -ing.", uz: "I'd like to visit Bukhara. Would like dan keyin -ing emas, to + fe’l keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-want-e7", kind: "order", instr: ORDER_Q,
          words: ["Where", "would", "you", "like", "to", "go?"],
          tr: { ru: "Куда бы вы хотели пойти?", uz: "Qayerga borishni istardingiz?" },
          hint: { en: "Question word + would + you + like + to + verb?", ru: "Вопросительное слово + would + you + like + to + глагол?", uz: "So‘roq so‘zi + would + you + like + to + fe’l?" },
          why: { en: "In questions, would comes before you: Where would you like to go?", ru: "В вопросе would стоит перед you: Where would you like to go?", uz: "So‘roq gapda would you dan oldin keladi: Where would you like to go?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-want-e8", kind: "mc", instr: { en: "Choose the correct sentence.", ru: "Выберите правильное предложение.", uz: "To‘g‘ri gapni tanlang." },
          prompt: "Which sentence is correct?",
          options: ["I want that you come to my party.", "I want you to come to my party.", "I want you come to my party."], answer: 1,
          wrong: {
            0: { en: "This is a word-for-word copy of «хочу, чтобы…». English has no that here.", ru: "Это дословный перевод «хочу, чтобы…». В английском здесь нет that.", uz: "Bu «…ishingni xohlayman» ning so‘zma-so‘z tarjimasi. Ingliz tilida bu yerda that yo‘q." },
            2: { en: "Almost! You need to before come.", ru: "Почти! Перед come нужно to.", uz: "Deyarli! come dan oldin to kerak." },
          },
          hint: { en: "want + person + to + verb.", ru: "want + человек + to + глагол.", uz: "want + kishi + to + fe’l." },
          why: { en: "I want you to come to my party. — want + you + to + come.", ru: "I want you to come to my party. — want + you + to + come.", uz: "I want you to come to my party. — want + you + to + come." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-want-e9", kind: "fix", instr: FIX,
          sentence: "She wants to buys a new dress.", at: 3, answer: ["buy"],
          hint: { en: "Look at the verb after to.", ru: "Посмотрите на глагол после to.", uz: "to dan keyingi fe’lga qarang." },
          why: { en: "After to, the verb has no -s: She wants to buy a new dress. Only wants takes -s.", ru: "После to глагол без -s: She wants to buy a new dress. -s получает только wants.", uz: "to dan keyin fe’l -s olmaydi: She wants to buy a new dress. Faqat wants -s oladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-want-e10", kind: "fix", instr: FIX,
          sentence: "Would you likes some juice?", at: 2, answer: ["like"],
          hint: { en: "Would + verb without -s.", ru: "Would + глагол без -s.", uz: "Would + -s siz fe’l." },
          why: { en: "After would, the verb never takes -s: Would you like some juice?", ru: "После would глагол никогда не получает -s: Would you like some juice?", uz: "Would dan keyin fe’l hech qachon -s olmaydi: Would you like some juice?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-want-e11", kind: "match",
          instr: { en: "Match the phrase with how we use it.", ru: "Соедините фразу с тем, когда её используют.", uz: "Iborani qachon ishlatilishi bilan moslang." },
          pairs: [
            { en: "I want…", m: { en: "a direct wish (to family and friends)", ru: "прямое желание (семье и друзьям)", uz: "to‘g‘ridan-to‘g‘ri istak (oila va do‘stlarga)" } },
            { en: "I'd like…", m: { en: "a polite wish (in shops and cafés)", ru: "вежливое желание (в магазине и кафе)", uz: "muloyim istak (do‘kon va kafeda)" } },
            { en: "Would you like…?", m: { en: "a polite offer", ru: "вежливое предложение", uz: "muloyim taklif" } },
            { en: "Yes, please.", m: { en: "a polite yes to an offer", ru: "вежливое согласие на предложение", uz: "taklifga muloyim «ha»" } },
            { en: "No, thank you.", m: { en: "a polite no to an offer", ru: "вежливый отказ от предложения", uz: "taklifga muloyim «yo‘q»" } },
          ],
          hint: { en: "Would = polite.", ru: "Would = вежливо.", uz: "Would = muloyim." },
          why: { en: "want is direct; would like is polite; Would you like…? offers; Yes, please / No, thank you answer an offer.", ru: "want — прямо; would like — вежливо; Would you like…? — предложение; Yes, please / No, thank you — ответы на него.", uz: "want — to‘g‘ridan-to‘g‘ri; would like — muloyim; Would you like…? — taklif; Yes, please / No, thank you — unga javoblar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-want-e12", kind: "order", instr: ORDER,
          words: ["My", "parents", "want", "me", "to", "study", "English."], extra: ["that", "I"],
          tr: { ru: "Мои родители хотят, чтобы я учил английский.", uz: "Ota-onam ingliz tilini o‘rganishimni xohlashadi." },
          hint: { en: "want + me + to + verb. Two words are extra.", ru: "want + me + to + глагол. Два слова лишние.", uz: "want + me + to + fe’l. Ikkita so‘z ortiqcha." },
          why: { en: "My parents want me to study English. No that, and me (not I) after want.", ru: "My parents want me to study English. Без that, и после want — me, а не I.", uz: "My parents want me to study English. That yo‘q, want dan keyin I emas, me keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-want-e13", kind: "listen", instr: LISTEN,
          say: "Would you like some more plov, Anna? — No, thank you. But I'd like some tea, please.",
          prompt: "What does Anna want?",
          options: ["More plov", "Some tea", "Nothing"], answer: 1,
          wrong: {
            0: { en: "She says No, thank you to the plov.", ru: "На плов она говорит No, thank you.", uz: "Palovga u No, thank you deydi." },
            2: { en: "Listen to the end: she asks for something.", ru: "Дослушайте до конца: она кое-что просит.", uz: "Oxirigacha tinglang: u nimanidir so‘raydi." },
          },
          hint: { en: "Listen after “But I'd like…”.", ru: "Слушайте, что идёт после But I'd like…", uz: "But I'd like… dan keyingi so‘zni tinglang." },
          why: { en: "Anna says no to the plov, but she'd like some tea.", ru: "Анна отказывается от плова, но хочет чаю.", uz: "Anna palovdan voz kechadi, lekin choy istaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-want-e14", kind: "listen", instr: LISTEN,
          say: "My brother wants to be a pilot, but my parents want him to be a doctor.",
          prompt: "What does the brother want to be?",
          options: ["A doctor", "A pilot", "A teacher"], answer: 1,
          wrong: {
            0: { en: "That is what his parents want, not what he wants.", ru: "Этого хотят родители, а не он сам.", uz: "Buni ota-onasi xohlaydi, o‘zi emas." },
          },
          hint: { en: "Listen for “my brother wants to be…”.", ru: "Слушайте после my brother wants to be…", uz: "my brother wants to be… dan keyin tinglang." },
          why: { en: "He wants to be a pilot. His parents want him to be a doctor.", ru: "Он хочет быть пилотом. Родители хотят, чтобы он был врачом.", uz: "U uchuvchi bo‘lishni xohlaydi. Ota-onasi esa uning shifokor bo‘lishini xohlaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-want-e15", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["She wants to travel.", "She wants travel to Moscow.", "I'd like to order now.", "My dad wants me to help him.", "My dad wants that I help him."], answer: [0, 2, 3],
          hint: { en: "Look for to before the verb, and no that.", ru: "Ищите to перед глаголом и отсутствие that.", uz: "Fe’ldan oldin to borligiga va that yo‘qligiga qarang." },
          why: { en: "Correct: wants to travel, I'd like to order, wants me to help. The other two miss to or use that.", ru: "Верно: wants to travel, I'd like to order, wants me to help. В двух других пропущено to или стоит that.", uz: "To‘g‘ri: wants to travel, I'd like to order, wants me to help. Qolgan ikkitasida to tushib qolgan yoki that ishlatilgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-want-e16", kind: "dict", instr: DICT,
          say: "I'd like a cup of coffee, please.",
          answer: ["I'd like a cup of coffee, please.", "I would like a cup of coffee, please."],
          hint: { en: "Seven words. It starts with the short form of I would.", ru: "Семь слов. Начинается с краткой формы I would.", uz: "Yetti so‘z. I would ning qisqa shakli bilan boshlanadi." },
          why: { en: "I'd like a cup of coffee, please. — I'd = I would.", ru: "I'd like a cup of coffee, please. — I'd = I would.", uz: "I'd like a cup of coffee, please. — I'd = I would." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat each sentence aloud. Say I'd like softly and smoothly: /aɪd laɪk/.",
          ru: "Послушайте и повторите каждое предложение вслух. Произносите I'd like мягко и слитно: /aɪd laɪk/.",
          uz: "Har bir gapni tinglang va ovoz chiqarib takrorlang. I'd like ni yumshoq va qo‘shib ayting: /aɪd laɪk/.",
        },
        lines: [
          { voice: "f", text: "I'd like a glass of water, please.", tr: { ru: "Я бы хотела стакан воды, пожалуйста.", uz: "Bir stakan suv istardim, iltimos." } },
          { voice: "m", text: "Would you like some tea? — Yes, please.", tr: { ru: "Хотите чаю? — Да, пожалуйста.", uz: "Choy ichasizmi? — Ha, iltimos." } },
          { voice: "f2", text: "No, thank you. I'm not hungry.", tr: { ru: "Нет, спасибо. Я не голодна.", uz: "Yo‘q, rahmat. Qornim och emas." } },
          { voice: "m2", text: "I want to visit London one day.", tr: { ru: "Я хочу когда-нибудь побывать в Лондоне.", uz: "Bir kun Londonga borishni xohlayman." } },
          { voice: "f", text: "My parents want me to study hard.", tr: { ru: "Мои родители хотят, чтобы я усердно учился.", uz: "Ota-onam qattiq o‘qishimni xohlashadi." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write 4–5 sentences about your wishes. What do you want to do this year? What would you like to have? What do your parents or friends want you to do?",
          ru: "Напишите 4–5 предложений о своих желаниях. Что вы хотите сделать в этом году? Что бы вы хотели иметь? Чего хотят от вас родители или друзья?",
          uz: "O‘z istaklaringiz haqida 4–5 ta gap yozing. Bu yil nima qilishni xohlaysiz? Nimaga ega bo‘lishni istardingiz? Ota-onangiz yoki do‘stlaringiz sizdan nima qilishingizni xohlashadi?",
        },
        tips: [
          { en: "Use to before a verb: I want to learn…", ru: "Ставьте to перед глаголом: I want to learn…", uz: "Fe’ldan oldin to qo‘ying: I want to learn…" },
          { en: "Use I'd like for a polite wish.", ru: "Для вежливого желания используйте I'd like.", uz: "Muloyim istak uchun I'd like ishlating." },
          { en: "Other people: want + me + to + verb (no that).", ru: "О других: want + me + to + глагол (без that).", uz: "Boshqalar haqida: want + me + to + fe’l (that siz)." },
        ],
        model: "This year I want to learn English well. I would like to have a new laptop for my studies. I want to visit Samarkand with my friends in spring. My parents want me to read more books, and my grandmother wants me to visit her every Sunday.",
        modelTr: {
          ru: "В этом году я хочу хорошо выучить английский. Я бы хотел новый ноутбук для учёбы. Весной я хочу съездить в Самарканд с друзьями. Родители хотят, чтобы я читал больше книг, а бабушка хочет, чтобы я навещал её каждое воскресенье.",
          uz: "Bu yil men ingliz tilini yaxshi o‘rganmoqchiman. O‘qishim uchun yangi noutbuk bo‘lishini istardim. Bahorda do‘stlarim bilan Samarqandga bormoqchiman. Ota-onam ko‘proq kitob o‘qishimni, buvim esa har yakshanba uning oldiga borishimni xohlashadi.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-want-q1", kind: "mc", instr: CHOOSE,
        prompt: "He ___ a new laptop.",
        options: ["want", "wants", "is want"], answer: 1,
        hint: { en: "he → verb + -s.", ru: "he → глагол + -s.", uz: "he → fe’l + -s." },
        why: { en: "Present Simple with he: He wants a new laptop.", ru: "Present Simple с he: He wants a new laptop.", uz: "he bilan Present Simple: He wants a new laptop." },
      },
      {
        id: "a1-want-q2", kind: "fill", instr: FILL_VERB,
        prompt: "I'd like ___ (book) a table for two.",
        answer: ["to book"],
        tr: { ru: "Я бы хотел забронировать столик на двоих.", uz: "Ikki kishilik stol band qilmoqchi edim." },
        hint: { en: "would like + to + verb.", ru: "would like + to + глагол.", uz: "would like + to + fe’l." },
        why: { en: "After would like, an action takes to: I'd like to book a table.", ru: "После would like действие идёт с to: I'd like to book a table.", uz: "Would like dan keyin harakat to bilan keladi: I'd like to book a table." },
      },
      {
        id: "a1-want-q3", kind: "mc", instr: CHOOSE,
        prompt: "Would you like some water? — …",
        options: ["Yes, I like.", "Yes, please.", "Yes, I want."], answer: 1,
        hint: { en: "The polite answer to an offer.", ru: "Вежливый ответ на предложение.", uz: "Taklifga muloyim javob." },
        why: { en: "Answer Would you like…? with Yes, please. or No, thank you.", ru: "На Would you like…? отвечают Yes, please. или No, thank you.", uz: "Would you like…? ga Yes, please. yoki No, thank you. deb javob beriladi." },
      },
      {
        id: "a1-want-q4", kind: "order", instr: ORDER,
        words: ["I", "want", "you", "to", "help", "me."], extra: ["that"],
        tr: { ru: "Я хочу, чтобы ты мне помог.", uz: "Menga yordam berishingni xohlayman." },
        hint: { en: "want + person + to + verb. One word is extra.", ru: "want + человек + to + глагол. Одно слово лишнее.", uz: "want + kishi + to + fe’l. Bitta so‘z ortiqcha." },
        why: { en: "I want you to help me. — no that in English.", ru: "I want you to help me. — в английском здесь нет that.", uz: "I want you to help me. — ingliz tilida bu yerda that yo‘q." },
      },
      {
        id: "a1-want-q5", kind: "fix", instr: FIX,
        sentence: "Does she wants to come with us?", at: 2, answer: ["want"],
        hint: { en: "After does, the verb has no -s.", ru: "После does глагол без -s.", uz: "does dan keyin fe’l -s olmaydi." },
        why: { en: "does already shows he/she/it: Does she want to come with us?", ru: "does уже показывает he/she/it: Does she want to come with us?", uz: "does o‘zi he/she/it ni ko‘rsatadi: Does she want to come with us?" },
      },
    ],
  },
  {
    id: "a1-holiday-words", level: "a1", unit: "a1-u13", title: "Holidays",
    mins: 15, skills: ["vocabulary", "reading", "speaking"],
    goal: {
      en: "You will be able to talk about holidays and trips: where you go, where you stay, what you take and what you do there, with phrases like go on holiday, stay at a hotel and go sightseeing.",
      ru: "Вы научитесь говорить об отдыхе и поездках: куда вы едете, где живёте, что берёте с собой и чем занимаетесь, с помощью выражений go on holiday, stay at a hotel и go sightseeing.",
      uz: "Siz ta’til va sayohatlar haqida gapirishni o‘rganasiz: qayerga borasiz, qayerda turasiz, o‘zingiz bilan nima olasiz va u yerda nima qilasiz — go on holiday, stay at a hotel, go sightseeing kabi iboralar bilan.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "holiday, vacation, trip, travel", ru: "holiday, vacation, trip, travel", uz: "holiday, vacation, trip, travel" },
        body: {
          en: "A holiday is a time when you don't go to school or work and you rest or travel. In American English it is a vacation. Holiday also means a special day for everybody, like Navruz or New Year: Navruz is a public holiday. A trip is a journey to a place and back: a trip to Bukhara, a school trip. Travel is usually a verb: I love to travel. We travel by train. Don't say “a travel” — say a trip.",
          ru: "Holiday — время, когда вы не учитесь и не работаете, а отдыхаете или путешествуете (отпуск, каникулы). В американском английском это vacation. Ещё holiday — это праздник для всех, например Навруз или Новый год: Navruz is a public holiday — Навруз — государственный праздник. Trip — поездка куда-то и обратно: a trip to Bukhara, a school trip. Travel обычно глагол (путешествовать): I love to travel. We travel by train. Не говорите «a travel» — говорите a trip.",
          uz: "Holiday — o‘qish yoki ishga bormay, dam oladigan yoki sayohat qiladigan vaqt (ta’til). Amerika ingliz tilida bu vacation. Holiday yana hamma uchun bayram kunini ham bildiradi, masalan Navro‘z yoki Yangi yil: Navruz is a public holiday — Navro‘z — umumxalq bayrami. Trip — biror joyga borib-kelish, safar: a trip to Bukhara, a school trip. Travel odatda fe’l (sayohat qilmoq): I love to travel. We travel by train. “a travel” demang — a trip deng.",
        },
        rules: [
          { en: "holiday (UK) = vacation (US) · Navruz is a holiday (a special day).", ru: "holiday (UK) = vacation (US) · Navruz is a holiday (праздник).", uz: "holiday (UK) = vacation (US) · Navruz is a holiday (bayram)." },
          { en: "a trip = a noun · travel = usually a verb.", ru: "a trip — существительное · travel — обычно глагол.", uz: "a trip — ot · travel — odatda fe’l." },
          { en: "go on holiday · be on holiday (NOT go to holiday).", ru: "go on holiday · be on holiday (НЕ go to holiday).", uz: "go on holiday · be on holiday (go to holiday — XATO)." },
        ],
        pattern: "go on holiday · be on holiday · go on a trip",
      },
      {
        t: "explain",
        head: { en: "Holiday phrases: learn the words together", ru: "Выражения об отдыхе: учите слова вместе", uz: "Ta’til iboralari: so‘zlarni birga yodlang" },
        body: {
          en: "Learn holiday words in pairs and groups, not alone. stay at a hotel / stay with friends (live is for your home). go sightseeing, go swimming, go shopping (no to before the -ing word). go to the beach, go to the mountains, go to the seaside. pack your suitcase, show your passport, buy a ticket, buy souvenirs, take photos. Strategy: write each new phrase in a sentence about YOUR holiday.",
          ru: "Учите слова об отдыхе парами и группами, а не по одному. stay at a hotel / stay with friends — жить в гостинице / у друзей (live — о постоянном доме). go sightseeing, go swimming, go shopping — без to перед словом на -ing. go to the beach — на пляж, go to the mountains — в горы, go to the seaside — на море. pack your suitcase — собрать чемодан, show your passport, buy a ticket, buy souvenirs, take photos — фотографировать. Стратегия: напишите каждое новое выражение в предложении о СВОЁМ отдыхе.",
          uz: "Ta’til so‘zlarini yakka emas, juft va guruh qilib yodlang. stay at a hotel / stay with friends — mehmonxonada / do‘stlarnikida turmoq (live — doimiy uy haqida). go sightseeing, go swimming, go shopping — -ing so‘zdan oldin to yo‘q. go to the beach — plyajga, go to the mountains — tog‘ga, go to the seaside — dengiz bo‘yiga. pack your suitcase — chamadon yig‘moq, show your passport, buy a ticket, buy souvenirs, take photos — suratga olmoq. Strategiya: har bir yangi iborani O‘ZINGIZNING ta’tilingiz haqidagi gapda yozing.",
        },
        rules: [
          { en: "stay at a hotel / with friends — NOT live in a hotel (on holiday).", ru: "stay at a hotel / with friends — НЕ live in a hotel (на отдыхе).", uz: "stay at a hotel / with friends — ta’tilda live in a hotel emas." },
          { en: "go + -ing: go sightseeing, go swimming (no to).", ru: "go + -ing: go sightseeing, go swimming (без to).", uz: "go + -ing: go sightseeing, go swimming (to siz)." },
          { en: "go to the beach / the mountains / the seaside.", ru: "go to the beach / the mountains / the seaside.", uz: "go to the beach / the mountains / the seaside." },
        ],
        pattern: "stay at + place · go + sightseeing · go to the + beach/mountains",
      },
      {
        t: "examples",
        items: [
          { en: "We go on holiday every summer.", tr: { ru: "Мы ездим в отпуск каждое лето.", uz: "Biz har yozda ta’tilga chiqamiz." }, hl: "go on holiday" },
          { en: "Sara is on holiday in Turkey this week.", tr: { ru: "Сара на этой неделе отдыхает в Турции.", uz: "Sara bu hafta Turkiyada dam olyapti." }, hl: "on holiday" },
          {
            en: "Navruz is a big holiday in Uzbekistan.", tr: { ru: "Навруз — большой праздник в Узбекистане.", uz: "Navro‘z — O‘zbekistondagi katta bayram." }, hl: "holiday",
            note: { en: "Here holiday = a special day for everybody.", ru: "Здесь holiday = праздник для всех.", uz: "Bu yerda holiday = hamma uchun bayram kuni." },
          },
          { en: "In the USA people say vacation.", tr: { ru: "В США говорят vacation.", uz: "AQShda vacation deyishadi." }, hl: "vacation" },
          { en: "We usually stay at a hotel near the beach.", tr: { ru: "Мы обычно живём в гостинице у пляжа.", uz: "Biz odatda plyaj yaqinidagi mehmonxonada turamiz." }, hl: "stay at a hotel" },
          { en: "My grandparents love the mountains.", tr: { ru: "Мои бабушка и дедушка любят горы.", uz: "Buvim va bobom tog‘larni yaxshi ko‘rishadi." }, hl: "the mountains" },
          { en: "Don't forget your passport!", tr: { ru: "Не забудь паспорт!", uz: "Pasportingni unutma!" }, hl: "passport" },
          { en: "I always buy souvenirs for my friends.", tr: { ru: "Я всегда покупаю сувениры друзьям.", uz: "Men doim do‘stlarimga esdalik sovg‘alar olaman." }, hl: "souvenirs" },
          {
            en: "Tourists go sightseeing in Bukhara.", tr: { ru: "Туристы осматривают достопримечательности Бухары.", uz: "Sayyohlar Buxoroning diqqatga sazovor joylarini ko‘rishadi." }, hl: "go sightseeing",
            note: { en: "go sightseeing — no to.", ru: "go sightseeing — без to.", uz: "go sightseeing — to siz." },
          },
          {
            en: "It's a short trip — only three days.", tr: { ru: "Это короткая поездка — всего три дня.", uz: "Bu qisqa safar — atigi uch kun." }, hl: "trip",
            note: { en: "a trip (noun) — NOT a travel.", ru: "a trip (существительное) — НЕ a travel.", uz: "a trip (ot) — a travel emas." },
          },
          { en: "I like travelling by train.", tr: { ru: "Мне нравится путешествовать на поезде.", uz: "Menga poyezdda sayohat qilish yoqadi." }, hl: "travelling" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "holiday", ipa: "/ˈhɒlədeɪ/", pos: "noun", def: { en: "time for rest, with no school or work; also a special day like Navruz", ru: "время отдыха без учёбы и работы; также праздник, например Навруз", uz: "o‘qish va ishsiz dam olish vaqti; Navro‘z kabi bayram kuni ham" }, tr: { ru: "отпуск, каникулы; праздник", uz: "ta’til; bayram" }, ex: "We go on holiday in July.", exTr: { ru: "Мы едем в отпуск в июле.", uz: "Biz iyulda ta’tilga chiqamiz." } },
          { w: "vacation", ipa: "/vəˈkeɪʃn/", pos: "noun", def: { en: "the American word for holiday", ru: "американское слово для holiday", uz: "holiday ning amerikacha varianti" }, tr: { ru: "отпуск (амер.)", uz: "ta’til (amer.)" }, ex: "Tom is on vacation in Florida.", exTr: { ru: "Том в отпуске во Флориде.", uz: "Tom Floridada ta’tilda." } },
          { w: "trip", ipa: "/trɪp/", pos: "noun", def: { en: "a journey to a place and back", ru: "поездка куда-то и обратно", uz: "biror joyga borib-kelish" }, tr: { ru: "поездка", uz: "safar" }, ex: "Our trip to Khiva is next week.", exTr: { ru: "Наша поездка в Хиву на следующей неделе.", uz: "Xivaga safarimiz kelasi haftada." } },
          { w: "travel", ipa: "/ˈtrævl/", pos: "verb", def: { en: "to go to other places, often far", ru: "ездить в другие места, часто далеко", uz: "boshqa joylarga, ko‘pincha uzoqqa bormoq" }, tr: { ru: "путешествовать", uz: "sayohat qilmoq" }, ex: "They travel by plane.", exTr: { ru: "Они путешествуют самолётом.", uz: "Ular samolyotda sayohat qilishadi." } },
          { w: "suitcase", ipa: "/ˈsuːtkeɪs/", pos: "noun", def: { en: "a big bag for your clothes when you travel", ru: "большая сумка для одежды в поездке", uz: "safarda kiyimlar uchun katta sumka" }, tr: { ru: "чемодан", uz: "chamadon" }, ex: "My suitcase is very heavy.", exTr: { ru: "Мой чемодан очень тяжёлый.", uz: "Chamadonim juda og‘ir." } },
          { w: "passport", ipa: "/ˈpɑːspɔːt/", pos: "noun", def: { en: "a document you need to visit other countries", ru: "документ для поездок в другие страны", uz: "boshqa davlatlarga borish uchun kerakli hujjat" }, tr: { ru: "паспорт", uz: "pasport" }, ex: "Show your passport, please.", exTr: { ru: "Покажите паспорт, пожалуйста.", uz: "Pasportingizni ko‘rsating, iltimos." } },
          { w: "ticket", ipa: "/ˈtɪkɪt/", pos: "noun", def: { en: "a paper or e-mail that lets you travel on a train or plane", ru: "бумага или письмо, по которому можно ехать на поезде или лететь", uz: "poyezd yoki samolyotda borishga ruxsat beradigan qog‘oz yoki xat" }, tr: { ru: "билет", uz: "chipta" }, ex: "I've got two tickets to Moscow.", exTr: { ru: "У меня два билета в Москву.", uz: "Menda Moskvaga ikkita chipta bor." } },
          { w: "beach", ipa: "/biːtʃ/", pos: "noun", def: { en: "the sand next to the sea", ru: "песок у моря", uz: "dengiz yonidagi qum" }, tr: { ru: "пляж", uz: "plyaj" }, ex: "The children play on the beach.", exTr: { ru: "Дети играют на пляже.", uz: "Bolalar plyajda o‘ynashyapti." } },
          { w: "mountains", ipa: "/ˈmaʊntɪnz/", pos: "noun", def: { en: "very high hills", ru: "очень высокие холмы", uz: "juda baland tepaliklar" }, tr: { ru: "горы", uz: "tog‘lar" }, ex: "We go to the mountains in summer.", exTr: { ru: "Летом мы ездим в горы.", uz: "Yozda biz tog‘larga boramiz." } },
          { w: "hotel", ipa: "/həʊˈtel/", pos: "noun", def: { en: "a building where you pay to sleep on a trip", ru: "здание, где за деньги ночуют в поездке", uz: "safarda pul to‘lab tunaydigan bino" }, tr: { ru: "гостиница", uz: "mehmonxona" }, ex: "Our hotel is near the old city.", exTr: { ru: "Наша гостиница рядом со старым городом.", uz: "Mehmonxonamiz eski shahar yaqinida." } },
          { w: "sightseeing", ipa: "/ˈsaɪtsiːɪŋ/", pos: "noun", def: { en: "visiting famous places as a tourist", ru: "осмотр известных мест туристом", uz: "sayyoh sifatida mashhur joylarni ko‘rish" }, tr: { ru: "осмотр достопримечательностей", uz: "diqqatga sazovor joylarni ko‘rish" }, ex: "Let's go sightseeing in Samarkand.", exTr: { ru: "Давай осмотрим достопримечательности Самарканда.", uz: "Keling, Samarqandni aylanib ko‘raylik." } },
          { w: "souvenir", ipa: "/ˌsuːvəˈnɪə/", pos: "noun", def: { en: "a small thing you buy to remember a place", ru: "небольшая вещь, которую покупают на память о месте", uz: "biror joyni eslash uchun olinadigan kichik narsa" }, tr: { ru: "сувенир", uz: "esdalik sovg‘a" }, ex: "This plate is a souvenir from Rishtan.", exTr: { ru: "Эта тарелка — сувенир из Риштана.", uz: "Bu likopcha Rishtondan olingan esdalik." } },
          { w: "tourist", ipa: "/ˈtʊərɪst/", pos: "noun", def: { en: "a person who visits a place on holiday", ru: "человек, который приезжает куда-то отдыхать", uz: "biror joyga dam olish uchun kelgan odam" }, tr: { ru: "турист", uz: "sayyoh" }, ex: "Many tourists visit Khiva.", exTr: { ru: "Много туристов приезжает в Хиву.", uz: "Xivaga ko‘p sayyohlar keladi." } },
        ],
      },
      {
        t: "reading", title: "Our family holidays",
        text: "My name is Madina. I live in Tashkent with my parents and my brother Aziz. We have two favourite holidays. The first is Navruz, on the 21st of March. It is a public holiday, so there is no school or work. We visit our grandparents in Samarkand, cook sumalak and eat a lot! The second is our summer trip. Every July we go on holiday to the mountains near Tashkent. We stay at a small hotel. My father loves walking, my mother likes reading in the garden, and Aziz and I play games all day. But this year I want something different. I'd like to go to the beach in Turkey! I want to swim in the sea, take a lot of photos and buy souvenirs for my friends. But first I need a passport and a big suitcase!",
        tr: {
          ru: "Меня зовут Мадина. Я живу в Ташкенте с родителями и братом Азизом. У нас два любимых праздника. Первый — Навруз, 21 марта. Это государственный праздник, поэтому нет ни учёбы, ни работы. Мы навещаем бабушку и дедушку в Самарканде, готовим сумаляк и много едим! Второй — наша летняя поездка. Каждый июль мы едем отдыхать в горы рядом с Ташкентом. Мы живём в маленькой гостинице. Папа любит гулять, мама любит читать в саду, а мы с Азизом весь день играем в игры. Но в этом году я хочу чего-то другого. Я бы хотела поехать на пляж в Турцию! Я хочу плавать в море, много фотографировать и купить сувениры друзьям. Но сначала мне нужны паспорт и большой чемодан!",
          uz: "Mening ismim Madina. Men Toshkentda ota-onam va akam Aziz bilan yashayman. Bizning ikkita sevimli bayramimiz bor. Birinchisi — 21-martdagi Navro‘z. Bu umumxalq bayrami, shuning uchun maktab ham, ish ham yo‘q. Biz Samarqanddagi buvim va bobomnikiga boramiz, sumalak pishiramiz va ko‘p ovqat yeymiz! Ikkinchisi — yozgi safarimiz. Har iyulda biz Toshkent yaqinidagi tog‘larga dam olishga boramiz. Kichkina mehmonxonada turamiz. Dadam sayr qilishni, oyim bog‘da kitob o‘qishni yaxshi ko‘radi, Aziz ikkalamiz esa kun bo‘yi o‘yin o‘ynaymiz. Lekin bu yil men boshqacha narsa xohlayman. Turkiyadagi plyajga borishni istardim! Dengizda suzishni, ko‘p suratga olishni va do‘stlarimga esdalik sovg‘alar olishni xohlayman. Lekin avval menga pasport va katta chamadon kerak!",
        },
        note: { en: "Find the holiday phrases: go on holiday, stay at a hotel, buy souvenirs.", ru: "Найдите выражения об отдыхе: go on holiday, stay at a hotel, buy souvenirs.", uz: "Ta’til iboralarini toping: go on holiday, stay at a hotel, buy souvenirs." },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "We go to holiday in July.", right: "We go on holiday in July.",
            why: { en: "The phrase is go on holiday (and be on holiday). Not to.", ru: "Правильное выражение — go on holiday (и be on holiday), без to.", uz: "To‘g‘ri ibora — go on holiday (va be on holiday), to emas." },
          },
          {
            wrong: "Our travel to Moscow is in May.", right: "Our trip to Moscow is in May.",
            why: { en: "travel is usually a verb. As a noun, say a trip. Russian «путешествие» is often a trip.", ru: "travel — обычно глагол. Существительное — a trip. Русское «путешествие, поездка» чаще всего a trip.", uz: "travel — odatda fe’l. Ot sifatida a trip deyiladi. O‘zbekcha «safar, sayohat» ko‘pincha a trip." },
          },
          {
            wrong: "We live in a hotel for a week.", right: "We stay at a hotel for a week.",
            why: { en: "live = your home for a long time. On holiday, you stay at a hotel.", ru: "live — постоянно жить дома. На отдыхе говорят stay at a hotel.", uz: "live — doimiy yashash. Ta’tilda stay at a hotel deyiladi." },
          },
          {
            wrong: "They go to sightseeing.", right: "They go sightseeing.",
            why: { en: "go + -ing activity has no to: go sightseeing, go swimming, go shopping.", ru: "go + занятие на -ing — без to: go sightseeing, go swimming, go shopping.", uz: "go + -ing faoliyat — to siz: go sightseeing, go swimming, go shopping." },
          },
          {
            wrong: "I want to buy a suvenir.", right: "I want to buy a souvenir.",
            why: { en: "Spelling: s-o-u-v-e-n-i-r. It sounds like Russian «сувенир», but it has ou.", ru: "Написание: s-o-u-v-e-n-i-r. Звучит как «сувенир», но пишется с ou.", uz: "Yozilishi: s-o-u-v-e-n-i-r. «Suvenir» kabi eshitiladi, lekin ou bilan yoziladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-holiday-words-e1", kind: "match",
          instr: { en: "Match the word with its meaning.", ru: "Соедините слово с его значением.", uz: "So‘zni ma’nosi bilan moslang." },
          pairs: [
            { en: "suitcase", m: { en: "a big bag for clothes when you travel", ru: "большая сумка для одежды в поездке", uz: "safarda kiyimlar uchun katta sumka" } },
            { en: "passport", m: { en: "a document for other countries", ru: "документ для других стран", uz: "boshqa davlatlar uchun hujjat" } },
            { en: "souvenir", m: { en: "a small thing to remember a place", ru: "вещь на память о месте", uz: "joyni eslash uchun kichik narsa" } },
            { en: "beach", m: { en: "sand next to the sea", ru: "песок у моря", uz: "dengiz yonidagi qum" } },
            { en: "sightseeing", m: { en: "visiting famous places", ru: "осмотр известных мест", uz: "mashhur joylarni ko‘rish" } },
          ],
          hint: { en: "Think of an airport, the sea and a gift shop.", ru: "Вспомните аэропорт, море и сувенирную лавку.", uz: "Aeroport, dengiz va sovg‘alar do‘konini eslang." },
          why: { en: "suitcase — clothes; passport — other countries; souvenir — to remember; beach — sand; sightseeing — famous places.", ru: "suitcase — одежда; passport — другие страны; souvenir — на память; beach — песок; sightseeing — известные места.", uz: "suitcase — kiyim; passport — boshqa davlatlar; souvenir — esdalik; beach — qum; sightseeing — mashhur joylar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-holiday-words-e2", kind: "mc", instr: CHOOSE,
          prompt: "We go ___ holiday every summer.",
          options: ["on", "to", "in"], answer: 0,
          wrong: {
            1: { en: "Not to: the phrase is go on holiday.", ru: "Не to: выражение — go on holiday.", uz: "to emas: ibora — go on holiday." },
          },
          hint: { en: "go ___ holiday, be ___ holiday — the same word.", ru: "go ___ holiday, be ___ holiday — одно и то же слово.", uz: "go ___ holiday, be ___ holiday — bir xil so‘z." },
          why: { en: "We say go on holiday and be on holiday.", ru: "Говорят go on holiday и be on holiday.", uz: "go on holiday va be on holiday deyiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-holiday-words-e3", kind: "mc", instr: CHOOSE,
          prompt: "In British English it's holiday. In American English it's ___.",
          options: ["trip", "vacation", "travel"], answer: 1,
          hint: { en: "A word from the vocabulary list for the USA.", ru: "Слово из списка — для США.", uz: "Ro‘yxatdagi AQSh so‘zi." },
          why: { en: "holiday (UK) = vacation (US).", ru: "holiday (Великобритания) = vacation (США).", uz: "holiday (Britaniya) = vacation (AQSh)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-holiday-words-e4", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "You need a ___ to fly to another country.",
          answer: ["passport"],
          tr: { ru: "Чтобы полететь в другую страну, нужен паспорт.", uz: "Boshqa davlatga uchish uchun pasport kerak." },
          hint: { en: "A document with your photo.", ru: "Документ с вашей фотографией.", uz: "Suratingiz bor hujjat." },
          why: { en: "A passport is the document for travel to other countries.", ru: "Passport — документ для поездок в другие страны.", uz: "Passport — boshqa davlatlarga borish uchun hujjat." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-holiday-words-e5", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "Put your clothes in the ___ before the trip.",
          answer: ["suitcase"],
          tr: { ru: "Положи одежду в чемодан перед поездкой.", uz: "Safardan oldin kiyimlaringni chamadonga sol." },
          hint: { en: "A big bag with wheels.", ru: "Большая сумка на колёсиках.", uz: "G‘ildirakli katta sumka." },
          why: { en: "We pack clothes in a suitcase.", ru: "Одежду складывают в чемодан — suitcase.", uz: "Kiyimlar chamadonga — suitcase ga solinadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-holiday-words-e6", kind: "fix", instr: FIX,
          sentence: "Our travel to Bukhara is in April.", at: 1, answer: ["trip", "journey"],
          hint: { en: "Which word is usually a verb?", ru: "Какое слово обычно глагол?", uz: "Qaysi so‘z odatda fe’l?" },
          why: { en: "travel is usually a verb. The noun is trip: Our trip to Bukhara is in April.", ru: "travel обычно глагол. Существительное — trip: Our trip to Bukhara is in April.", uz: "travel odatda fe’l. Ot — trip: Our trip to Bukhara is in April." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-holiday-words-e7", kind: "fix", instr: FIX,
          sentence: "I always buy souvenir for my friends.", at: 3, answer: ["souvenirs"],
          hint: { en: "Many friends — one thing?", ru: "Много друзей — одна вещь?", uz: "Do‘stlar ko‘p — narsa bitta?" },
          why: { en: "souvenir is countable. Without a, use the plural: souvenirs.", ru: "souvenir — исчисляемое. Без a нужно множественное число: souvenirs.", uz: "souvenir — sanaladigan ot. a siz ko‘plik kerak: souvenirs." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-holiday-words-e8", kind: "order", instr: ORDER,
          words: ["I", "want", "to", "buy", "a", "new", "suitcase."], extra: ["buying"],
          tr: { ru: "Я хочу купить новый чемодан.", uz: "Men yangi chamadon sotib olmoqchiman." },
          hint: { en: "want + to + verb. One word is extra.", ru: "want + to + глагол. Одно слово лишнее.", uz: "want + to + fe’l. Bitta so‘z ortiqcha." },
          why: { en: "I want to buy a new suitcase. — adjective new before the noun.", ru: "I want to buy a new suitcase. — прилагательное new перед существительным.", uz: "I want to buy a new suitcase. — new sifati otdan oldin." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-holiday-words-e9", kind: "order", instr: ORDER_Q,
          words: ["Where", "do", "you", "stay", "on", "holiday?"],
          tr: { ru: "Где вы живёте во время отпуска?", uz: "Ta’tilda qayerda turasiz?" },
          hint: { en: "Where + do + you + verb…?", ru: "Where + do + you + глагол…?", uz: "Where + do + you + fe’l…?" },
          why: { en: "Present Simple question: Where do you stay on holiday?", ru: "Вопрос в Present Simple: Where do you stay on holiday?", uz: "Present Simple so‘roq gapi: Where do you stay on holiday?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-holiday-words-e10", kind: "mc",
          instr: { en: "Read the text “Our family holidays” and choose the answer.", ru: "Прочитайте текст «Our family holidays» и выберите ответ.", uz: "“Our family holidays” matnini o‘qing va javobni tanlang." },
          prompt: "When is Navruz?",
          options: ["On the 21st of March", "In July", "In December"], answer: 0,
          hint: { en: "Look at the beginning of the text.", ru: "Посмотрите начало текста.", uz: "Matn boshiga qarang." },
          why: { en: "“The first is Navruz, on the 21st of March.”", ru: "«The first is Navruz, on the 21st of March» — 21 марта.", uz: "“The first is Navruz, on the 21st of March” — 21-mart." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-holiday-words-e11", kind: "mc",
          instr: { en: "Read the text again and choose the answer.", ru: "Прочитайте текст ещё раз и выберите ответ.", uz: "Matnni yana o‘qing va javobni tanlang." },
          prompt: "Where does Madina's family go every July?",
          options: ["To the beach in Turkey", "To the mountains near Tashkent", "To Samarkand"], answer: 1,
          wrong: {
            0: { en: "That is Madina's wish for this year, not what they do every July.", ru: "Это желание Мадины на этот год, а не то, что они делают каждый июль.", uz: "Bu Madinaning bu yilgi istagi, har iyulda qiladigan ishlari emas." },
            2: { en: "They visit Samarkand for Navruz, in March.", ru: "В Самарканд они ездят на Навруз, в марте.", uz: "Samarqandga ular martda, Navro‘zda borishadi." },
          },
          hint: { en: "Find “Every July…”.", ru: "Найдите «Every July…».", uz: "“Every July…” ni toping." },
          why: { en: "“Every July we go on holiday to the mountains near Tashkent.”", ru: "«Every July we go on holiday to the mountains near Tashkent» — в горы.", uz: "“Every July we go on holiday to the mountains near Tashkent” — tog‘larga." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-holiday-words-e12", kind: "multi",
          instr: { en: "Choose all the correct answers.", ru: "Выберите все правильные ответы.", uz: "Barcha to‘g‘ri javoblarni tanlang." },
          prompt: "What does Madina want to do in Turkey?",
          options: ["swim in the sea", "take a lot of photos", "visit her grandparents", "buy souvenirs", "go skiing"], answer: [0, 1, 3],
          hint: { en: "Read the sentence after “I'd like to go to the beach in Turkey!”", ru: "Прочитайте предложение после «I'd like to go to the beach in Turkey!»", uz: "“I'd like to go to the beach in Turkey!” dan keyingi gapni o‘qing." },
          why: { en: "She wants to swim in the sea, take a lot of photos and buy souvenirs. Grandparents are for Navruz; skiing isn't in the text.", ru: "Она хочет плавать в море, фотографировать и купить сувениры. Бабушка с дедушкой — это Навруз; лыж в тексте нет.", uz: "U dengizda suzish, suratga olish va esdalik sovg‘alar olishni xohlaydi. Buvi-bobo — Navro‘z haqida; chang‘i matnda yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-holiday-words-e13", kind: "mc",
          instr: { en: "Read the end of the text and choose the answer.", ru: "Прочитайте конец текста и выберите ответ.", uz: "Matn oxirini o‘qing va javobni tanlang." },
          prompt: "Why does Madina need a passport?",
          options: ["For a trip to Turkey", "For Navruz", "For the hotel in the mountains"], answer: 0,
          hint: { en: "Which place is in another country?", ru: "Какое место находится в другой стране?", uz: "Qaysi joy boshqa davlatda?" },
          why: { en: "Turkey is another country, so for the trip she needs a passport.", ru: "Турция — другая страна, поэтому для поездки ей нужен паспорт.", uz: "Turkiya — boshqa davlat, shuning uchun safar uchun pasport kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-holiday-words-e14", kind: "listen", instr: LISTEN,
          say: "We're at the airport. I've got my ticket and my suitcase, but where's my passport?",
          prompt: "What can't the man find?",
          options: ["His ticket", "His passport", "His suitcase"], answer: 1,
          wrong: {
            0: { en: "He says “I've got my ticket”.", ru: "Он говорит «I've got my ticket» — билет у него есть.", uz: "U “I've got my ticket” deydi — chiptasi bor." },
            2: { en: "He has got his suitcase.", ru: "Чемодан у него есть.", uz: "Chamadoni bor." },
          },
          hint: { en: "Listen for the question at the end.", ru: "Слушайте вопрос в конце.", uz: "Oxiridagi savolni tinglang." },
          why: { en: "“…but where's my passport?” — he can't find his passport.", ru: "«…but where's my passport?» — он не может найти паспорт.", uz: "“…but where's my passport?” — u pasportini topa olmayapti." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-holiday-words-e15", kind: "listen", instr: LISTEN,
          say: "This summer we don't want to go to the mountains. We want to go to the beach.",
          prompt: "Where do they want to go this summer?",
          options: ["To the mountains", "To the beach", "To the city"], answer: 1,
          wrong: {
            0: { en: "Listen again: they don't want to go to the mountains.", ru: "Послушайте ещё раз: в горы они НЕ хотят.", uz: "Yana tinglang: ular tog‘ga borishni XOHLAMAYDI." },
          },
          hint: { en: "Listen for don't want and want.", ru: "Слушайте don't want и want.", uz: "don't want va want ni tinglang." },
          why: { en: "They don't want the mountains; they want the beach.", ru: "Горы они не хотят, они хотят на пляж.", uz: "Ular tog‘ni emas, plyajni xohlashadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-holiday-words-e16", kind: "dict", instr: DICT,
          say: "We go on holiday to the mountains every summer.",
          answer: ["We go on holiday to the mountains every summer."],
          hint: { en: "Nine words. go ON holiday.", ru: "Девять слов. go ON holiday.", uz: "To‘qqiz so‘z. go ON holiday." },
          why: { en: "We go on holiday to the mountains every summer.", ru: "We go on holiday to the mountains every summer. — Каждое лето мы едем отдыхать в горы.", uz: "We go on holiday to the mountains every summer. — Har yozda biz tog‘larga dam olishga boramiz." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then say one sentence about your own holiday.",
          ru: "Послушайте и повторите. Затем скажите одно предложение о своём отдыхе.",
          uz: "Tinglang va takrorlang. Keyin o‘z ta’tilingiz haqida bitta gap ayting.",
        },
        lines: [
          { voice: "f", text: "We go on holiday every summer.", tr: { ru: "Мы ездим в отпуск каждое лето.", uz: "Biz har yozda ta’tilga chiqamiz." } },
          { voice: "m", text: "We usually stay at a hotel near the beach.", tr: { ru: "Обычно мы живём в гостинице у пляжа.", uz: "Odatda plyaj yaqinidagi mehmonxonada turamiz." } },
          { voice: "f2", text: "I'd like to go sightseeing in Bukhara.", tr: { ru: "Я бы хотела осмотреть Бухару.", uz: "Buxoroni aylanib ko‘rishni istardim." } },
          { voice: "m2", text: "Don't forget your passport and your ticket!", tr: { ru: "Не забудь паспорт и билет!", uz: "Pasport va chiptangni unutma!" } },
          { voice: "f", text: "I want to buy some souvenirs for my family.", tr: { ru: "Я хочу купить сувениры для семьи.", uz: "Oilam uchun esdalik sovg‘alar olmoqchiman." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about your holidays. Where do you usually go? Where do you stay? What do you do there? Where would you like to go next time?",
          ru: "Напишите о своём отдыхе. Куда вы обычно ездите? Где живёте? Чем там занимаетесь? Куда бы вы хотели поехать в следующий раз?",
          uz: "Ta’tillaringiz haqida yozing. Odatda qayerga borasiz? Qayerda turasiz? U yerda nima qilasiz? Keyingi safar qayerga borishni istardingiz?",
        },
        tips: [
          { en: "Use go on holiday and stay at…", ru: "Используйте go on holiday и stay at…", uz: "go on holiday va stay at… ni ishlating." },
          { en: "For the future wish, use I'd like to… or I want to…", ru: "Для желания на будущее — I'd like to… или I want to…", uz: "Kelajakdagi istak uchun — I'd like to… yoki I want to…" },
        ],
        model: "Every summer my family goes on holiday to Chimgan. We usually stay at a small hotel in the mountains. We walk a lot, swim in the pool and eat shashlik. Next year I'd like to go to London. I want to go sightseeing and buy souvenirs for my friends.",
        modelTr: {
          ru: "Каждое лето моя семья едет отдыхать в Чимган. Обычно мы живём в маленькой гостинице в горах. Мы много гуляем, плаваем в бассейне и едим шашлык. В следующем году я бы хотел поехать в Лондон. Я хочу осмотреть достопримечательности и купить сувениры друзьям.",
          uz: "Har yozda oilam bilan Chimyonga dam olishga boramiz. Odatda tog‘dagi kichkina mehmonxonada turamiz. Ko‘p sayr qilamiz, basseynda suzamiz va shashlik yeymiz. Kelasi yili Londonga borishni istardim. Diqqatga sazovor joylarni ko‘rib, do‘stlarimga esdalik sovg‘alar olmoqchiman.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-holiday-words-q1", kind: "mc", instr: CHOOSE,
        prompt: "Tourists in Samarkand like to go ___.",
        options: ["sightseeing", "to sightseeing", "sightsee"], answer: 0,
        hint: { en: "go + -ing, no to.", ru: "go + -ing, без to.", uz: "go + -ing, to siz." },
        why: { en: "go sightseeing, like go swimming and go shopping.", ru: "go sightseeing — как go swimming и go shopping.", uz: "go sightseeing — go swimming va go shopping kabi." },
      },
      {
        id: "a1-holiday-words-q2", kind: "mc", instr: CHOOSE,
        prompt: "Our ___ to London is in May.",
        options: ["travel", "trip", "travelling"], answer: 1,
        hint: { en: "We need a noun after Our.", ru: "После Our нужно существительное.", uz: "Our dan keyin ot kerak." },
        why: { en: "trip is the noun: Our trip to London. travel is usually a verb.", ru: "trip — существительное: Our trip to London. travel — обычно глагол.", uz: "trip — ot: Our trip to London. travel — odatda fe’l." },
      },
      {
        id: "a1-holiday-words-q3", kind: "fill",
        instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
        prompt: "We always buy ___ for our friends: magnets, cups and T-shirts.",
        answer: ["souvenirs"],
        tr: { ru: "Мы всегда покупаем друзьям сувениры: магниты, чашки и футболки.", uz: "Biz doim do‘stlarimizga esdalik sovg‘alar olamiz: magnitlar, piyolalar va futbolkalar." },
        hint: { en: "Small things to remember a place (plural).", ru: "Вещи на память о месте (мн. ч.).", uz: "Joyni eslash uchun narsalar (ko‘plik)." },
        why: { en: "souvenirs = small things you buy to remember a place.", ru: "souvenirs — вещи, которые покупают на память о месте.", uz: "souvenirs — joyni eslash uchun olinadigan narsalar." },
      },
      {
        id: "a1-holiday-words-q4", kind: "order", instr: ORDER_Q,
        words: ["Do", "you", "like", "going", "sightseeing?"],
        tr: { ru: "Тебе нравится осматривать достопримечательности?", uz: "Diqqatga sazovor joylarni ko‘rish senga yoqadimi?" },
        hint: { en: "Do + you + like + -ing?", ru: "Do + you + like + -ing?", uz: "Do + you + like + -ing?" },
        why: { en: "Do you like going sightseeing? — like + -ing, go + sightseeing.", ru: "Do you like going sightseeing? — like + -ing, go + sightseeing.", uz: "Do you like going sightseeing? — like + -ing, go + sightseeing." },
      },
      {
        id: "a1-holiday-words-q5", kind: "mc", instr: CHOOSE,
        prompt: "Navruz is a public ___.",
        options: ["holiday", "vacation", "trip"], answer: 0,
        wrong: {
          1: { en: "vacation is your own rest time, not a special day for everybody.", ru: "vacation — ваш личный отпуск, а не праздник для всех.", uz: "vacation — shaxsiy ta’til, hamma uchun bayram emas." },
        },
        hint: { en: "A special day for everybody.", ru: "Особый день для всех.", uz: "Hamma uchun maxsus kun." },
        why: { en: "A public holiday is a special day when people don't work, like Navruz.", ru: "A public holiday — праздник, когда люди не работают, например Навруз.", uz: "A public holiday — odamlar ishlamaydigan bayram kuni, masalan Navro‘z." },
      },
    ],
  },
  // @@NEXT
];
