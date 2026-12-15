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
  {
    id: "a1-restaurant", level: "a1", unit: "a1-u13", title: "At the restaurant",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to book a table, order a starter, a main course and a dessert politely with I'll have… and Could I have…?, understand the waiter's questions, and ask for the bill.",
      ru: "Вы научитесь бронировать столик, вежливо заказывать закуску, основное блюдо и десерт с помощью I'll have… и Could I have…?, понимать вопросы официанта и просить счёт.",
      uz: "Siz stol band qilishni, I'll have… va Could I have…? yordamida yengil taom, asosiy taom va shirinlikni muloyim buyurtma qilishni, ofitsiant savollarini tushunishni va hisobni so‘rashni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Four steps in a restaurant", ru: "Четыре шага в ресторане", uz: "Restoranda to‘rt qadam" },
        body: {
          en: "A restaurant visit has four steps. 1) Book a table by phone: I'd like to book a table for two for Friday at seven. 2) Arrive: We've got a reservation. or, with no booking, A table for three, please. 3) Order. A meal has a starter (a small first dish, like soup or salad), a main course (the big dish) and a dessert (something sweet). Say I'll have… or I'd like…: I'll have the soup for a starter and the fish for my main course. 4) Pay: Could I have the bill, please? Can I pay by card? In many countries people leave a tip for the waiter, about 10% of the bill.",
          ru: "Поход в ресторан — это четыре шага. 1) Забронировать столик по телефону: I'd like to book a table for two for Friday at seven. 2) Прийти: We've got a reservation (у нас бронь) или, без брони, A table for three, please (столик на троих). 3) Заказать. Обед состоит из starter (закуска или первое: суп, салат), main course (основное блюдо) и dessert (десерт, сладкое). Говорите I'll have… или I'd like…: I'll have the soup for a starter and the fish for my main course. 4) Заплатить: Could I have the bill, please? (Можно счёт?) Can I pay by card? (Можно картой?) Во многих странах официанту оставляют чаевые — tip, около 10% счёта.",
          uz: "Restoranga borish to‘rt qadamdan iborat. 1) Telefonda stol band qilish: I'd like to book a table for two for Friday at seven. 2) Kelish: We've got a reservation (bizda bron bor) yoki bronsiz: A table for three, please (uch kishilik stol). 3) Buyurtma berish. Ovqat starter (yengil birinchi taom: sho‘rva, salat), main course (asosiy taom) va dessert (shirinlik) dan iborat. I'll have… yoki I'd like… deng: I'll have the soup for a starter and the fish for my main course. 4) To‘lash: Could I have the bill, please? (Hisobni bering, iltimos.) Can I pay by card? (Karta bilan to‘lasam bo‘ladimi?) Ko‘p davlatlarda ofitsiantga choychaqa — tip qoldiriladi, hisobning taxminan 10%.",
        },
        rules: [
          { en: "Book: I'd like to book a table for two for Saturday.", ru: "Бронь: I'd like to book a table for two for Saturday.", uz: "Band qilish: I'd like to book a table for two for Saturday." },
          { en: "Arrive: We've got a reservation. / A table for three, please.", ru: "Приход: We've got a reservation. / A table for three, please.", uz: "Kelish: We've got a reservation. / A table for three, please." },
          { en: "Order: starter → main course → dessert. I'll have… / I'd like…", ru: "Заказ: starter → main course → dessert. I'll have… / I'd like…", uz: "Buyurtma: starter → main course → dessert. I'll have… / I'd like…" },
          { en: "Pay: Could I have the bill, please? Can I pay by card?", ru: "Оплата: Could I have the bill, please? Can I pay by card?", uz: "To‘lov: Could I have the bill, please? Can I pay by card?" },
        ],
        pattern: "book → arrive → order → pay",
      },
      {
        t: "explain",
        head: { en: "Polite phrases and the waiter's questions", ru: "Вежливые фразы и вопросы официанта", uz: "Muloyim iboralar va ofitsiant savollari" },
        body: {
          en: "In a café, Can I have…? is fine. In a restaurant, be a little more polite: Could I have…?, I'd like… or I'll have… I'll have… means “I decide now” — learn it as a fixed phrase. Never say Give me… — it sounds rude. Listen for the waiter's questions: Are you ready to order? What would you like to drink? Anything else? Would you like a dessert? Enjoy your meal! Answer Anything else? with No, thank you. That's all. Two traps for Russian speakers: «счёт» in a restaurant is the bill (NOT account), and «я возьму суп» is I'll have the soup (NOT I take the soup).",
          ru: "В кафе можно сказать Can I have…? В ресторане будьте чуть вежливее: Could I have…?, I'd like… или I'll have… I'll have… значит «я решаю сейчас, возьму» — запомните это как готовую фразу. Никогда не говорите Give me… — это грубо. Слушайте вопросы официанта: Are you ready to order? (Готовы заказать?) What would you like to drink? (Что будете пить?) Anything else? (Что-нибудь ещё?) Would you like a dessert? Enjoy your meal! (Приятного аппетита!) На Anything else? отвечайте No, thank you. That's all. Две ловушки: «счёт» в ресторане — the bill (НЕ account), а «я возьму суп» — I'll have the soup (НЕ I take the soup).",
          uz: "Kafeda Can I have…? deyish mumkin. Restoranda biroz muloyimroq bo‘ling: Could I have…?, I'd like… yoki I'll have… I'll have… «hozir tanladim, shuni olaman» degani — uni tayyor ibora sifatida yodlang. Hech qachon Give me… demang — bu qo‘pol. Ofitsiant savollarini tinglang: Are you ready to order? (Buyurtma berishga tayyormisiz?) What would you like to drink? (Nima ichasiz?) Anything else? (Yana biror narsa?) Would you like a dessert? Enjoy your meal! (Yoqimli ishtaha!) Anything else? ga No, thank you. That's all. deb javob bering. Ikki tuzoq: restorandagi «hisob» — the bill (account emas), «sho‘rva olaman» — I'll have the soup (I take the soup emas).",
        },
        rules: [
          { en: "You: Could I have…? · I'd like… · I'll have… (NOT Give me…, NOT I take…)", ru: "Вы: Could I have…? · I'd like… · I'll have… (НЕ Give me…, НЕ I take…)", uz: "Siz: Could I have…? · I'd like… · I'll have… (Give me… va I take… — XATO)" },
          { en: "Waiter: Are you ready to order? · Anything else? · Enjoy your meal!", ru: "Официант: Are you ready to order? · Anything else? · Enjoy your meal!", uz: "Ofitsiant: Are you ready to order? · Anything else? · Enjoy your meal!" },
          { en: "the bill (UK) = the check (US). A tip = extra money for the waiter.", ru: "the bill (UK) = the check (US). Tip — чаевые официанту.", uz: "the bill (UK) = the check (US). Tip — ofitsiantga choychaqa." },
        ],
        pattern: "I'll have the + dish + for a starter / for my main course / for dessert",
      },
      {
        t: "examples",
        items: [
          { en: "I'd like to book a table for two, please.", tr: { ru: "Я бы хотел забронировать столик на двоих.", uz: "Ikki kishilik stol band qilmoqchi edim." }, hl: "book a table" },
          { en: "We've got a reservation for eight o'clock.", tr: { ru: "У нас бронь на восемь часов.", uz: "Bizda soat sakkizga bron bor." }, hl: "reservation" },
          { en: "Could I see the menu, please?", tr: { ru: "Можно посмотреть меню?", uz: "Menyuni ko‘rsam bo‘ladimi?" }, hl: "see the menu" },
          { en: "Are you ready to order?", tr: { ru: "Вы готовы сделать заказ?", uz: "Buyurtma berishga tayyormisiz?" }, hl: "ready to order" },
          {
            en: "I'll have the tomato soup for a starter.", tr: { ru: "На закуску я возьму томатный суп.", uz: "Birinchi taomga pomidor sho‘rvasini olaman." }, hl: "I'll have",
            note: { en: "I'll have = I decide now. Not “I take”.", ru: "I'll have = «я возьму» (решаю сейчас). Не «I take».", uz: "I'll have = «shuni olaman» (hozir tanladim). “I take” emas." },
          },
          { en: "For my main course, I'd like the chicken with rice.", tr: { ru: "На основное блюдо я бы хотела курицу с рисом.", uz: "Asosiy taomga guruchli tovuq istardim." }, hl: "main course" },
          { en: "What would you like to drink?", tr: { ru: "Что будете пить?", uz: "Nima ichasiz?" }, hl: "would you like to drink" },
          { en: "Could I have some water, please?", tr: { ru: "Можно мне воды, пожалуйста?", uz: "Menga suv bersangiz, iltimos." }, hl: "Could I have" },
          { en: "The chocolate cake is delicious!", tr: { ru: "Шоколадный торт очень вкусный!", uz: "Shokoladli tort juda mazali!" }, hl: "delicious" },
          {
            en: "Could we have the bill, please?", tr: { ru: "Принесите, пожалуйста, счёт.", uz: "Hisobni olib kelsangiz, iltimos." }, hl: "the bill",
            note: { en: "In American English: the check.", ru: "В американском английском — the check.", uz: "Amerika ingliz tilida — the check." },
          },
          { en: "Can I pay by card?", tr: { ru: "Можно заплатить картой?", uz: "Karta bilan to‘lasam bo‘ladimi?" }, hl: "pay by card" },
          { en: "We usually leave a tip of ten per cent.", tr: { ru: "Мы обычно оставляем десять процентов чаевых.", uz: "Biz odatda o‘n foiz choychaqa qoldiramiz." }, hl: "tip" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "book", ipa: "/bʊk/", pos: "verb", def: { en: "to ask for a table or a room for a future time", ru: "заранее заказать столик или номер", uz: "oldindan stol yoki xona buyurtma qilmoq" }, tr: { ru: "бронировать", uz: "band qilmoq" }, ex: "Let's book a table for Friday.", exTr: { ru: "Давай забронируем столик на пятницу.", uz: "Juma kuniga stol band qilaylik." } },
          { w: "reservation", ipa: "/ˌrezəˈveɪʃn/", pos: "noun", def: { en: "a booked table or room", ru: "забронированный столик или номер", uz: "band qilingan stol yoki xona" }, tr: { ru: "бронь", uz: "bron" }, ex: "We've got a reservation for six.", exTr: { ru: "У нас бронь на шесть.", uz: "Bizda soat oltiga bron bor." } },
          { w: "menu", ipa: "/ˈmenjuː/", pos: "noun", def: { en: "a list of food and drinks with prices", ru: "список блюд и напитков с ценами", uz: "narxlari bilan taom va ichimliklar ro‘yxati" }, tr: { ru: "меню", uz: "menyu" }, ex: "The menu is in English and Uzbek.", exTr: { ru: "Меню на английском и узбекском.", uz: "Menyu ingliz va o‘zbek tilida." } },
          { w: "starter", ipa: "/ˈstɑːtə/", pos: "noun", def: { en: "a small first dish, like soup or salad", ru: "небольшое первое блюдо: суп, салат", uz: "kichik birinchi taom: sho‘rva, salat" }, tr: { ru: "закуска, первое", uz: "yengil birinchi taom" }, ex: "I'll have a salad for a starter.", exTr: { ru: "На закуску я возьму салат.", uz: "Birinchisiga salat olaman." } },
          { w: "main course", ipa: "/ˌmeɪn ˈkɔːs/", pos: "noun", def: { en: "the biggest dish of the meal", ru: "самое большое блюдо обеда", uz: "ovqatning eng katta taomi" }, tr: { ru: "основное блюдо", uz: "asosiy taom" }, ex: "For my main course, I'd like lamb.", exTr: { ru: "На основное блюдо я бы хотел баранину.", uz: "Asosiy taomga qo‘y go‘shti istardim." } },
          { w: "dessert", ipa: "/dɪˈzɜːt/", pos: "noun", def: { en: "something sweet at the end of a meal", ru: "сладкое в конце еды", uz: "ovqat oxiridagi shirinlik" }, tr: { ru: "десерт", uz: "shirinlik" }, ex: "Ice cream is my favourite dessert.", exTr: { ru: "Мороженое — мой любимый десерт.", uz: "Muzqaymoq — sevimli shirinligim." } },
          { w: "waiter", ipa: "/ˈweɪtə/", pos: "noun", def: { en: "a person who brings food to your table", ru: "человек, который приносит еду к столу", uz: "stolga ovqat olib keladigan odam" }, tr: { ru: "официант", uz: "ofitsiant" }, ex: "The waiter brings us the menu.", exTr: { ru: "Официант приносит нам меню.", uz: "Ofitsiant bizga menyu olib keladi." } },
          { w: "order", ipa: "/ˈɔːdə/", pos: "verb", def: { en: "to say what food you want in a café or restaurant", ru: "сказать, какую еду вы хотите в кафе или ресторане", uz: "kafe yoki restoranda qaysi taomni xohlashingizni aytmoq" }, tr: { ru: "заказывать", uz: "buyurtma bermoq" }, ex: "Are you ready to order?", exTr: { ru: "Вы готовы заказать?", uz: "Buyurtma berishga tayyormisiz?" } },
          { w: "bill", ipa: "/bɪl/", pos: "noun", def: { en: "the paper that shows how much you must pay", ru: "бумага, где написано, сколько платить", uz: "qancha to‘lashni ko‘rsatadigan qog‘oz" }, tr: { ru: "счёт", uz: "hisob" }, ex: "Could I have the bill, please?", exTr: { ru: "Можно счёт, пожалуйста?", uz: "Hisobni bersangiz, iltimos." } },
          { w: "tip", ipa: "/tɪp/", pos: "noun", def: { en: "extra money you give the waiter to say thank you", ru: "дополнительные деньги официанту в благодарность", uz: "rahmat sifatida ofitsiantga beriladigan qo‘shimcha pul" }, tr: { ru: "чаевые", uz: "choychaqa" }, ex: "We leave a tip on the table.", exTr: { ru: "Мы оставляем чаевые на столе.", uz: "Biz choychaqani stolda qoldiramiz." } },
          { w: "delicious", ipa: "/dɪˈlɪʃəs/", pos: "adjective", def: { en: "it tastes very good", ru: "очень вкусный", uz: "juda mazali" }, tr: { ru: "очень вкусный", uz: "mazali" }, ex: "Your plov is delicious!", exTr: { ru: "Твой плов очень вкусный!", uz: "Paloving juda mazali!" } },
          { w: "vegetarian", ipa: "/ˌvedʒəˈteəriən/", pos: "adjective", def: { en: "with no meat or fish", ru: "без мяса и рыбы", uz: "go‘sht va baliqsiz" }, tr: { ru: "вегетарианский", uz: "vegetarian" }, ex: "Have you got any vegetarian dishes?", exTr: { ru: "У вас есть вегетарианские блюда?", uz: "Sizda vegetarian taomlar bormi?" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Waiter", voice: "m2", text: "Good evening. Have you got a reservation?", tr: { ru: "Добрый вечер. У вас есть бронь?", uz: "Xayrli kech. Bron qilganmisiz?" } },
          { who: "Timur", voice: "m", text: "Yes, a table for two. The name is Karimov.", tr: { ru: "Да, столик на двоих. Фамилия Каримов.", uz: "Ha, ikki kishilik stol. Familiya — Karimov." } },
          { who: "Waiter", voice: "m2", text: "This way, please. Here's the menu. What would you like to drink?", tr: { ru: "Проходите, пожалуйста. Вот меню. Что будете пить?", uz: "Marhamat, bu yoqqa. Mana menyu. Nima ichasiz?" } },
          { who: "Olga", voice: "f", text: "Could I have some orange juice, please?", tr: { ru: "Можно мне апельсиновый сок, пожалуйста?", uz: "Menga apelsin sharbati bersangiz, iltimos." } },
          { who: "Timur", voice: "m", text: "And a bottle of water for me, please.", tr: { ru: "А мне бутылку воды, пожалуйста.", uz: "Menga esa bir shisha suv, iltimos." } },
          { who: "Waiter", voice: "m2", text: "Are you ready to order?", tr: { ru: "Готовы сделать заказ?", uz: "Buyurtma berishga tayyormisiz?" } },
          { who: "Olga", voice: "f", text: "Yes. I'll have the tomato soup for a starter and the fish for my main course.", tr: { ru: "Да. На закуску я возьму томатный суп, а на основное — рыбу.", uz: "Ha. Birinchisiga pomidor sho‘rvasi, asosiy taomga esa baliq olaman." } },
          { who: "Timur", voice: "m", text: "I'd like the lamb kebab, please. No starter for me.", tr: { ru: "Мне, пожалуйста, шашлык из баранины. Закуску не надо.", uz: "Menga qo‘y go‘shtidan kabob, iltimos. Birinchi taom kerak emas." } },
          { who: "Waiter", voice: "m2", text: "Would you like a dessert?", tr: { ru: "Хотите десерт?", uz: "Shirinlik olasizmi?" } },
          { who: "Olga", voice: "f", text: "Yes, please. The chocolate cake looks delicious!", tr: { ru: "Да, пожалуйста. Шоколадный торт выглядит очень аппетитно!", uz: "Ha, iltimos. Shokoladli tort juda mazali ko‘rinyapti!" } },
          { who: "Timur", voice: "m", text: "And could we have the bill, please? Can I pay by card?", tr: { ru: "И принесите, пожалуйста, счёт. Можно заплатить картой?", uz: "Hisobni ham olib kelsangiz. Karta bilan to‘lasam bo‘ladimi?" } },
          { who: "Waiter", voice: "m2", text: "Of course. Enjoy your meal!", tr: { ru: "Конечно. Приятного аппетита!", uz: "Albatta. Yoqimli ishtaha!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Give me the menu.", right: "Could I have the menu, please?",
            why: { en: "Give me… sounds like an order to a servant. Use Could I have…, please?", ru: "Give me… звучит как приказ. Говорите Could I have…, please?", uz: "Give me… buyruqdek eshitiladi. Could I have…, please? deng." },
          },
          {
            wrong: "I take the chicken.", right: "I'll have the chicken.",
            why: { en: "Russian «я возьму» is I'll have in a restaurant, not I take.", ru: "Русское «я возьму» в ресторане — I'll have, а не I take.", uz: "Restoranda «olaman» — I'll have, I take emas." },
          },
          {
            wrong: "Can I have the account, please?", right: "Can I have the bill, please?",
            why: { en: "«Счёт» in a restaurant is the bill. An account is in a bank.", ru: "«Счёт» в ресторане — the bill. Account — это счёт в банке.", uz: "Restorandagi «hisob» — the bill. Account — bankdagi hisob raqam." },
          },
          {
            wrong: "A table for two persons, please.", right: "A table for two, please.",
            why: { en: "Just say a table for two. If you add a word, use people, not persons.", ru: "Говорят просто a table for two. Если добавить слово, то people, а не persons.", uz: "Shunchaki a table for two deyiladi. So‘z qo‘shsangiz, persons emas, people." },
          },
          {
            wrong: "I'd like ice cream for desert.", right: "I'd like ice cream for dessert.",
            why: { en: "dessert (ss) = sweet food. desert (one s) = a sandy place like the Sahara.", ru: "dessert (две s) — сладкое. desert (одна s) — пустыня, как Сахара.", uz: "dessert (ikkita s) — shirinlik. desert (bitta s) — Sahroi Kabir kabi cho‘l." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-restaurant-e1", kind: "match",
          instr: { en: "Match the word with its meaning.", ru: "Соедините слово с его значением.", uz: "So‘zni ma’nosi bilan moslang." },
          pairs: [
            { en: "starter", m: { en: "a small first dish", ru: "небольшое первое блюдо", uz: "kichik birinchi taom" } },
            { en: "main course", m: { en: "the big dish of the meal", ru: "основное блюдо", uz: "asosiy katta taom" } },
            { en: "dessert", m: { en: "something sweet at the end", ru: "сладкое в конце", uz: "oxiridagi shirinlik" } },
            { en: "bill", m: { en: "the paper with the price", ru: "бумага с суммой к оплате", uz: "to‘lov summasi yozilgan qog‘oz" } },
            { en: "tip", m: { en: "extra money for the waiter", ru: "деньги официанту сверх счёта", uz: "ofitsiantga qo‘shimcha pul" } },
          ],
          hint: { en: "Think of the order of a meal, then paying.", ru: "Вспомните порядок блюд, а потом оплату.", uz: "Taomlar tartibini, keyin to‘lovni eslang." },
          why: { en: "starter → main course → dessert, then the bill and a tip.", ru: "starter → main course → dessert, затем bill и tip.", uz: "starter → main course → dessert, keyin bill va tip." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-restaurant-e2", kind: "mc", instr: CHOOSE,
          prompt: "What do you usually eat LAST in a restaurant?",
          options: ["a starter", "a main course", "a dessert"], answer: 2,
          hint: { en: "Something sweet.", ru: "Что-то сладкое.", uz: "Shirin narsa." },
          why: { en: "The dessert comes at the end of the meal.", ru: "Десерт подают в конце.", uz: "Shirinlik ovqat oxirida keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-restaurant-e3", kind: "mc",
          instr: { en: "Choose the most polite sentence.", ru: "Выберите самый вежливый вариант.", uz: "Eng muloyim variantni tanlang." },
          prompt: "You want the menu. What do you say?",
          options: ["Give me the menu.", "Could I have the menu, please?", "I want menu."], answer: 1,
          wrong: {
            0: { en: "Give me… sounds rude.", ru: "Give me… звучит грубо.", uz: "Give me… qo‘pol eshitiladi." },
            2: { en: "Too direct, and the article the is missing.", ru: "Слишком резко, и не хватает артикля the.", uz: "Juda keskin, the artikli ham yo‘q." },
          },
          hint: { en: "Could + please = polite.", ru: "Could + please = вежливо.", uz: "Could + please = muloyim." },
          why: { en: "Could I have…, please? is the polite way to ask in a restaurant.", ru: "Could I have…, please? — вежливая просьба в ресторане.", uz: "Could I have…, please? — restoranda muloyim so‘rash usuli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-restaurant-e4", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Hello, I'd like to ___ a table for four for Saturday evening.",
          answer: ["book", "reserve"],
          tr: { ru: "Здравствуйте, я бы хотел забронировать столик на четверых на субботний вечер.", uz: "Assalomu alaykum, shanba kechqurunga to‘rt kishilik stol band qilmoqchi edim." },
          hint: { en: "The verb means “reserve”.", ru: "Глагол со значением «забронировать».", uz: "«Band qilmoq» ma’nosidagi fe’l." },
          why: { en: "We book (or reserve) a table.", ru: "Столик бронируют — book (или reserve) a table.", uz: "Stol band qilinadi — book (yoki reserve) a table." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-restaurant-e5", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "We want to pay now. Could we have the ___, please?",
          answer: ["bill", "check"],
          tr: { ru: "Мы хотим заплатить. Принесите, пожалуйста, счёт.", uz: "Hozir to‘lamoqchimiz. Hisobni olib kelsangiz, iltimos." },
          hint: { en: "Not account!", ru: "Не account!", uz: "account emas!" },
          why: { en: "the bill (UK) or the check (US).", ru: "the bill (UK) или the check (US).", uz: "the bill (UK) yoki the check (US)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-restaurant-e6", kind: "mc", instr: CHOOSE,
          prompt: "Waiter: Anything else? — You: …",
          options: ["No, thank you. That's all.", "No, I don't.", "Yes, I'm."], answer: 0,
          wrong: {
            1: { en: "Anything else? is not a do-question.", ru: "Anything else? — это не вопрос с do.", uz: "Anything else? — do bilan savol emas." },
            2: { en: "We never end a short answer with I'm.", ru: "Краткий ответ никогда не заканчивается на I'm.", uz: "Qisqa javob hech qachon I'm bilan tugamaydi." },
          },
          hint: { en: "A polite no + you have everything.", ru: "Вежливое «нет» + у вас всё есть.", uz: "Muloyim «yo‘q» + hammasi bor." },
          why: { en: "No, thank you. That's all. = I don't want anything more.", ru: "No, thank you. That's all. = Больше ничего не нужно.", uz: "No, thank you. That's all. = Boshqa hech narsa kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-restaurant-e7", kind: "fix", instr: FIX,
          sentence: "Could I has the bill, please?", at: 2, answer: ["have"],
          hint: { en: "After could, the verb is in the base form.", ru: "После could — начальная форма глагола.", uz: "could dan keyin fe’lning bosh shakli keladi." },
          why: { en: "Could + have: Could I have the bill, please?", ru: "Could + have: Could I have the bill, please?", uz: "Could + have: Could I have the bill, please?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-restaurant-e8", kind: "fix", instr: FIX,
          sentence: "A table for two persons, please.", at: 4, answer: ["people"],
          hint: { en: "The plural of person in everyday English.", ru: "Обычное множественное число от person.", uz: "person ning odatiy ko‘plik shakli." },
          why: { en: "We say people: a table for two people (or just a table for two).", ru: "Говорят people: a table for two people (или просто a table for two).", uz: "people deyiladi: a table for two people (yoki shunchaki a table for two)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-restaurant-e9", kind: "fix", instr: FIX,
          sentence: "I'd like chocolate cake for desert.", at: 5, answer: ["dessert"],
          hint: { en: "Check the spelling: sweet food has double s.", ru: "Проверьте написание: у сладкого две s.", uz: "Imloni tekshiring: shirinlikda ikkita s bor." },
          why: { en: "dessert = sweet food; desert = sand and sun.", ru: "dessert — сладкое; desert — пустыня.", uz: "dessert — shirinlik; desert — cho‘l." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-restaurant-e10", kind: "order", instr: ORDER,
          words: ["I'd", "like", "to", "book", "a", "table."], extra: ["booking"],
          tr: { ru: "Я бы хотел забронировать столик.", uz: "Stol band qilmoqchi edim." },
          hint: { en: "I'd like + to + verb. One word is extra.", ru: "I'd like + to + глагол. Одно слово лишнее.", uz: "I'd like + to + fe’l. Bitta so‘z ortiqcha." },
          why: { en: "I'd like to book a table. — would like + to + verb.", ru: "I'd like to book a table. — would like + to + глагол.", uz: "I'd like to book a table. — would like + to + fe’l." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-restaurant-e11", kind: "order", instr: ORDER_Q,
          words: ["What", "would", "you", "like", "for", "dessert?"],
          tr: { ru: "Что вы будете на десерт?", uz: "Shirinlikka nima olasiz?" },
          hint: { en: "What + would + you + like…?", ru: "What + would + you + like…?", uz: "What + would + you + like…?" },
          why: { en: "What would you like for dessert? — the waiter's polite question.", ru: "What would you like for dessert? — вежливый вопрос официанта.", uz: "What would you like for dessert? — ofitsiantning muloyim savoli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-restaurant-e12", kind: "listen", instr: LISTEN,
          say: "Good evening. A table for three, please. We haven't got a reservation.",
          prompt: "How many people want a table?",
          options: ["Two", "Three", "Four"], answer: 1,
          hint: { en: "Listen for “a table for…”.", ru: "Слушайте после «a table for…».", uz: "“a table for…” dan keyin tinglang." },
          why: { en: "A table for three = three people.", ru: "A table for three — три человека.", uz: "A table for three — uch kishi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-restaurant-e13", kind: "listen", instr: LISTEN,
          say: "For my main course I'll have the chicken with rice, and for dessert, the ice cream, please.",
          prompt: "What does she want for dessert?",
          options: ["Chicken", "Rice", "Ice cream"], answer: 2,
          wrong: {
            0: { en: "Chicken is her main course.", ru: "Курица — её основное блюдо.", uz: "Tovuq — uning asosiy taomi." },
            1: { en: "Rice comes with the chicken.", ru: "Рис — гарнир к курице.", uz: "Guruch tovuq bilan keladi." },
          },
          hint: { en: "Listen after “for dessert”.", ru: "Слушайте после «for dessert».", uz: "“for dessert” dan keyin tinglang." },
          why: { en: "“…and for dessert, the ice cream.”", ru: "«…and for dessert, the ice cream» — мороженое.", uz: "“…and for dessert, the ice cream” — muzqaymoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-restaurant-e14", kind: "multi",
          instr: { en: "Choose all the things a WAITER says.", ru: "Выберите все фразы, которые говорит ОФИЦИАНТ.", uz: "OFITSIANT aytadigan barcha iboralarni tanlang." },
          prompt: "Which sentences does the waiter say?",
          options: ["Are you ready to order?", "Enjoy your meal!", "Could I have the bill, please?", "What would you like to drink?", "A table for two, please."], answer: [0, 1, 3],
          hint: { en: "The guest asks for the bill and a table.", ru: "Счёт и столик просит гость.", uz: "Hisob va stolni mehmon so‘raydi." },
          why: { en: "The waiter asks about ordering and drinks and says Enjoy your meal! The guest asks for the bill and a table.", ru: "Официант спрашивает о заказе и напитках и говорит Enjoy your meal! Счёт и столик просит гость.", uz: "Ofitsiant buyurtma va ichimlik haqida so‘raydi va Enjoy your meal! deydi. Hisob va stolni mehmon so‘raydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-restaurant-e15", kind: "dict", instr: DICT,
          say: "Could we have the bill, please?",
          answer: ["Could we have the bill, please?"],
          hint: { en: "Six words. A polite question.", ru: "Шесть слов. Вежливый вопрос.", uz: "Olti so‘z. Muloyim savol." },
          why: { en: "Could we have the bill, please? — asking to pay.", ru: "Could we have the bill, please? — просьба принести счёт.", uz: "Could we have the bill, please? — hisobni so‘rash." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you are the guest. Listen to the waiter and read the guest's lines aloud. Then do it again and order your own favourite food.",
          ru: "Ролевая игра: вы — гость. Слушайте официанта и читайте вслух реплики гостя. Потом повторите и закажите свои любимые блюда.",
          uz: "Rolli o‘yin: siz — mehmonsiz. Ofitsiantni tinglang va mehmonning gaplarini ovoz chiqarib o‘qing. Keyin yana takrorlang va sevimli taomlaringizni buyurtma qiling.",
        },
        lines: [
          { who: "Waiter", voice: "m2", text: "Good evening. Have you got a reservation?", tr: { ru: "Добрый вечер. У вас есть бронь?", uz: "Xayrli kech. Bron qilganmisiz?" } },
          { who: "Guest", voice: "f", text: "Yes, a table for two. The name is Rahimova.", tr: { ru: "Да, столик на двоих. Фамилия Рахимова.", uz: "Ha, ikki kishilik stol. Familiya — Rahimova." } },
          { who: "Waiter", voice: "m2", text: "Here's the menu. What would you like to drink?", tr: { ru: "Вот меню. Что будете пить?", uz: "Mana menyu. Nima ichasiz?" } },
          { who: "Guest", voice: "f", text: "Could I have some apple juice, please?", tr: { ru: "Можно мне яблочный сок, пожалуйста?", uz: "Menga olma sharbati bersangiz, iltimos." } },
          { who: "Waiter", voice: "m2", text: "Are you ready to order?", tr: { ru: "Готовы заказать?", uz: "Buyurtma berishga tayyormisiz?" } },
          { who: "Guest", voice: "f", text: "Yes. I'll have the salad for a starter and the beef for my main course.", tr: { ru: "Да. На закуску салат, а на основное — говядину.", uz: "Ha. Birinchisiga salat, asosiy taomga mol go‘shti olaman." } },
          { who: "Waiter", voice: "m2", text: "Anything else?", tr: { ru: "Что-нибудь ещё?", uz: "Yana biror narsa?" } },
          { who: "Guest", voice: "f", text: "No, thank you. That's all.", tr: { ru: "Нет, спасибо. Это всё.", uz: "Yo‘q, rahmat. Shu yetarli." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "You are in a restaurant with a friend. Write what you say: ask for a table, order a drink, a starter, a main course and a dessert, and ask for the bill.",
          ru: "Вы в ресторане с другом. Напишите, что вы говорите: попросите столик, закажите напиток, закуску, основное блюдо и десерт и попросите счёт.",
          uz: "Siz do‘stingiz bilan restorandasiz. Nima deyishingizni yozing: stol so‘rang, ichimlik, birinchi taom, asosiy taom va shirinlik buyurtma qiling, keyin hisobni so‘rang.",
        },
        tips: [
          { en: "Use I'll have… and I'd like… — not I take or Give me.", ru: "Используйте I'll have… и I'd like… — не I take и не Give me.", uz: "I'll have… va I'd like… ishlating — I take va Give me emas." },
          { en: "Add please to every request.", ru: "Добавляйте please к каждой просьбе.", uz: "Har bir iltimosga please qo‘shing." },
        ],
        model: "Good evening. A table for two, please. Could I have the menu, please? I'd like a glass of orange juice. For a starter I'll have the vegetable soup, and for my main course I'll have the chicken with rice. For dessert, I'd like the chocolate cake. Could we have the bill, please?",
        modelTr: {
          ru: "Добрый вечер. Столик на двоих, пожалуйста. Можно меню? Я бы хотел стакан апельсинового сока. На закуску я возьму овощной суп, а на основное — курицу с рисом. На десерт я бы хотел шоколадный торт. Принесите, пожалуйста, счёт.",
          uz: "Xayrli kech. Ikki kishilik stol, iltimos. Menyuni bersangiz? Bir stakan apelsin sharbati istardim. Birinchisiga sabzavotli sho‘rva, asosiy taomga esa guruchli tovuq olaman. Shirinlikka shokoladli tort istardim. Hisobni olib kelsangiz, iltimos.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-restaurant-q1", kind: "mc", instr: CHOOSE,
        prompt: "We want to pay. Can I have the ___, please?",
        options: ["menu", "bill", "tip"], answer: 1,
        hint: { en: "The paper with the price.", ru: "Бумага с суммой.", uz: "Summa yozilgan qog‘oz." },
        why: { en: "To pay, ask for the bill.", ru: "Чтобы заплатить, просят the bill.", uz: "To‘lash uchun the bill so‘raladi." },
      },
      {
        id: "a1-restaurant-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "I'll ___ the lamb kebab, please.",
        answer: ["have"],
        tr: { ru: "Я возьму шашлык из баранины, пожалуйста.", uz: "Qo‘y go‘shtidan kabob olaman, iltimos." },
        hint: { en: "The fixed phrase for ordering: I'll …", ru: "Готовая фраза для заказа: I'll …", uz: "Buyurtma uchun tayyor ibora: I'll …" },
        why: { en: "I'll have… = I decide now (for ordering).", ru: "I'll have… = «я возьму» (при заказе).", uz: "I'll have… = «shuni olaman» (buyurtmada)." },
      },
      {
        id: "a1-restaurant-q3", kind: "mc", instr: CHOOSE,
        prompt: "Waiter: Are you ready to order? — You: …",
        options: ["Yes, I'll have the soup, please.", "Yes, give me soup.", "Yes, I take soup."], answer: 0,
        hint: { en: "Polite + the fixed phrase for ordering.", ru: "Вежливо + готовая фраза для заказа.", uz: "Muloyim + buyurtma uchun tayyor ibora." },
        why: { en: "I'll have the soup, please. Give me is rude; I take is a translation mistake.", ru: "I'll have the soup, please. Give me — грубо; I take — ошибка перевода.", uz: "I'll have the soup, please. Give me — qo‘pol; I take — tarjima xatosi." },
      },
      {
        id: "a1-restaurant-q4", kind: "order", instr: ORDER_Q,
        words: ["What", "would", "you", "like", "to", "drink?"],
        tr: { ru: "Что вы будете пить?", uz: "Nima ichasiz?" },
        hint: { en: "What + would + you + like + to + verb?", ru: "What + would + you + like + to + глагол?", uz: "What + would + you + like + to + fe’l?" },
        why: { en: "What would you like to drink? — the waiter's question.", ru: "What would you like to drink? — вопрос официанта.", uz: "What would you like to drink? — ofitsiant savoli." },
      },
      {
        id: "a1-restaurant-q5", kind: "mc", instr: CHOOSE,
        prompt: "A tip is…",
        options: ["extra money for the waiter", "the first dish", "a booked table"], answer: 0,
        hint: { en: "You leave it on the table after you pay.", ru: "Его оставляют на столе после оплаты.", uz: "U to‘lovdan keyin stolda qoldiriladi." },
        why: { en: "A tip is extra money to say thank you to the waiter.", ru: "Tip — чаевые, деньги в благодарность официанту.", uz: "Tip — ofitsiantga rahmat sifatida beriladigan pul." },
      },
    ],
  },
  {
    id: "a1-body-health", level: "a1", unit: "a1-u13", title: "Body and health",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to say what is wrong when you are ill: I've got a headache / a cold / a sore throat, My back hurts, I feel tired, and ask a friend What's wrong?",
      ru: "Вы научитесь говорить, что с вами, когда вы болеете: I've got a headache / a cold / a sore throat, My back hurts, I feel tired, — и спрашивать друга What's wrong?",
      uz: "Siz kasal bo‘lganingizda nima bo‘lganini aytishni o‘rganasiz: I've got a headache / a cold / a sore throat, My back hurts, I feel tired — va do‘stingizdan What's wrong? deb so‘rashni.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "I've got a… · My … hurts", ru: "I've got a… · My … hurts", uz: "I've got a… · My … hurts" },
        body: {
          en: "There are two easy ways to say what is wrong. 1) I've got a + problem: I've got a headache, a stomach ache, a sore throat, a cold, a cough, a temperature. Don't forget a! With he/she: He's got a cold. 2) My + body part + hurts: My head hurts. My back hurts. With plural body parts there is no -s: My eyes hurt. My feet hurt. Pronunciation: ache sounds like make /eɪk/: headache /ˈhedeɪk/. The ch in stomach sounds like k: /ˈstʌmək/.",
          ru: "Есть два простых способа сказать, что болит. 1) I've got a + проблема: I've got a headache (у меня болит голова), a stomach ache (болит живот), a sore throat (болит горло), a cold (простуда), a cough (кашель), a temperature (температура). Не забывайте a! С he/she: He's got a cold. 2) My + часть тела + hurts: My head hurts. My back hurts (болит спина). Если часть тела во множественном числе — без -s: My eyes hurt. My feet hurt. Произношение: ache звучит как в make /eɪk/: headache /ˈhedeɪk/. ch в stomach читается как k: /ˈstʌmək/.",
          uz: "Nima og‘riyotganini aytishning ikki oson usuli bor. 1) I've got a + muammo: I've got a headache (boshim og‘riyapti), a stomach ache (qornim og‘riyapti), a sore throat (tomog‘im og‘riyapti), a cold (shamollaganman), a cough (yo‘talim bor), a temperature (isitmam bor). a ni unutmang! he/she bilan: He's got a cold. 2) My + tana a’zosi + hurts: My head hurts. My back hurts (belim og‘riyapti). Tana a’zosi ko‘plikda bo‘lsa, -s yo‘q: My eyes hurt. My feet hurt. Talaffuz: ache — make dagi kabi /eɪk/: headache /ˈhedeɪk/. stomach dagi ch — k kabi o‘qiladi: /ˈstʌmək/.",
        },
        rules: [
          { en: "I've got a headache / a stomach ache / a sore throat / a cold / a cough / a temperature.", ru: "I've got a headache / a stomach ache / a sore throat / a cold / a cough / a temperature.", uz: "I've got a headache / a stomach ache / a sore throat / a cold / a cough / a temperature." },
          { en: "My head / back / leg hurts. · My eyes / feet / teeth hurt (no -s).", ru: "My head / back / leg hurts. · My eyes / feet / teeth hurt (без -s).", uz: "My head / back / leg hurts. · My eyes / feet / teeth hurt (-s siz)." },
          { en: "He's got / She's got a cold. (has got with he/she)", ru: "He's got / She's got a cold. (с he/she — has got)", uz: "He's got / She's got a cold. (he/she bilan — has got)" },
        ],
        pattern: "I've got a + problem · My + body part + hurts",
      },
      {
        t: "explain",
        head: { en: "How do you feel?", ru: "Как вы себя чувствуете?", uz: "O‘zingizni qanday his qilyapsiz?" },
        body: {
          en: "Use I feel or I'm with adjectives: I feel tired. I'm ill. I feel better now. Ill and sick both mean “not well”. In British English I feel sick also means you want to vomit. Careful with cold: I'm cold = I need a warm jacket. I've got a cold = I'm ill, with a runny nose and a cough. Russian «у меня болит голова» is I've got a headache or My head hurts — never My head is ill. For medicine, we say take: Take this medicine.",
          ru: "С прилагательными используйте I feel или I'm: I feel tired (я устал). I'm ill (я болен). I feel better now (мне уже лучше). Ill и sick оба значат «больной». В британском английском I feel sick ещё значит «меня тошнит». Осторожно с cold: I'm cold — мне холодно. I've got a cold — я простудился (насморк, кашель). «У меня болит голова» — I've got a headache или My head hurts, но никогда не My head is ill. С лекарством используем take: Take this medicine — Принимай это лекарство.",
          uz: "Sifatlar bilan I feel yoki I'm ishlating: I feel tired (charchadim). I'm ill (kasalman). I feel better now (endi yaxshiroqman). Ill va sick ikkalasi ham «kasal» degani. Britaniya ingliz tilida I feel sick «ko‘nglim ayniyapti» ma’nosini ham beradi. cold bilan ehtiyot bo‘ling: I'm cold — sovqotyapman. I've got a cold — shamolladim (tumov, yo‘tal). «Boshim og‘riyapti» — I've got a headache yoki My head hurts; My head is ill — XATO. Dori bilan take ishlatiladi: Take this medicine — Bu dorini iching.",
        },
        rules: [
          { en: "I feel tired / ill / better. · I'm ill / tired.", ru: "I feel tired / ill / better. · I'm ill / tired.", uz: "I feel tired / ill / better. · I'm ill / tired." },
          { en: "I'm cold = I need a jacket · I've got a cold = an illness.", ru: "I'm cold = мне холодно · I've got a cold = простуда.", uz: "I'm cold = sovqotyapman · I've got a cold = shamollash." },
          { en: "NOT My head is ill. → My head hurts. / I've got a headache.", ru: "НЕ My head is ill. → My head hurts. / I've got a headache.", uz: "My head is ill — XATO. → My head hurts. / I've got a headache." },
        ],
        pattern: "I feel + adjective · take medicine",
      },
      {
        t: "examples",
        items: [
          { en: "I've got a headache.", tr: { ru: "У меня болит голова.", uz: "Boshim og‘riyapti." }, hl: "a headache" },
          { en: "Aziz has got a stomach ache.", tr: { ru: "У Азиза болит живот.", uz: "Azizning qorni og‘riyapti." }, hl: "has got a stomach ache" },
          { en: "She's got a sore throat and a cough.", tr: { ru: "У неё болит горло и кашель.", uz: "Uning tomog‘i og‘riyapti va yo‘tali bor." }, hl: "sore throat" },
          {
            en: "I've got a cold, so I'm at home today.", tr: { ru: "Я простужен, поэтому сегодня дома.", uz: "Shamollaganman, shuning uchun bugun uydaman." }, hl: "a cold",
            note: { en: "a cold = an illness. I'm cold = I feel the low temperature.", ru: "a cold — простуда. I'm cold — мне холодно.", uz: "a cold — shamollash. I'm cold — sovqotyapman." },
          },
          {
            en: "The baby has got a temperature.", tr: { ru: "У малыша температура.", uz: "Chaqaloqning isitmasi bor." }, hl: "temperature",
            note: { en: "temperature (UK) = fever.", ru: "temperature (брит.) = fever (жар).", uz: "temperature (brit.) = fever (isitma)." },
          },
          { en: "My back hurts.", tr: { ru: "У меня болит спина.", uz: "Belim og‘riyapti." }, hl: "hurts" },
          {
            en: "My feet hurt after the long walk.", tr: { ru: "После долгой прогулки у меня болят ноги.", uz: "Uzoq sayrdan keyin oyoqlarim og‘riyapti." }, hl: "My feet hurt",
            note: { en: "feet is plural, so hurt has no -s.", ru: "feet — множественное число, поэтому hurt без -s.", uz: "feet — ko‘plik, shuning uchun hurt -s siz." },
          },
          { en: "I'm very tired today.", tr: { ru: "Я сегодня очень устал.", uz: "Bugun juda charchadim." }, hl: "tired" },
          { en: "Olga is ill, so she isn't at school.", tr: { ru: "Ольга болеет, поэтому её нет в школе.", uz: "Olga kasal, shuning uchun maktabda emas." }, hl: "ill" },
          { en: "Take this medicine after dinner.", tr: { ru: "Прими это лекарство после ужина.", uz: "Bu dorini kechki ovqatdan keyin ich." }, hl: "medicine" },
          { en: "I feel better now, thank you.", tr: { ru: "Мне уже лучше, спасибо.", uz: "Endi yaxshiroqman, rahmat." }, hl: "feel better" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "throat", ipa: "/θrəʊt/", pos: "noun", def: { en: "the inside of your neck; food goes down it", ru: "внутренняя часть шеи, через неё проходит еда", uz: "bo‘yinning ichki qismi; ovqat undan o‘tadi" }, tr: { ru: "горло", uz: "tomoq" }, ex: "My throat is red.", exTr: { ru: "У меня красное горло.", uz: "Tomog‘im qizarib ketgan." } },
          { w: "stomach", ipa: "/ˈstʌmək/", pos: "noun", def: { en: "the part of your body where food goes", ru: "часть тела, куда попадает еда", uz: "ovqat tushadigan tana qismi" }, tr: { ru: "живот, желудок", uz: "qorin, oshqozon" }, ex: "My stomach is empty.", exTr: { ru: "У меня пустой желудок.", uz: "Qornim och." } },
          { w: "tooth", ipa: "/tuːθ/", pos: "noun", def: { en: "one of the white things in your mouth; plural teeth", ru: "один из белых зубов во рту; мн. ч. teeth", uz: "og‘izdagi oq tishlardan biri; ko‘pligi teeth" }, tr: { ru: "зуб", uz: "tish" }, ex: "I brush my teeth twice a day.", exTr: { ru: "Я чищу зубы два раза в день.", uz: "Men tishimni kuniga ikki marta yuvaman." } },
          { w: "headache", ipa: "/ˈhedeɪk/", pos: "noun", def: { en: "a pain in your head", ru: "боль в голове", uz: "boshdagi og‘riq" }, tr: { ru: "головная боль", uz: "bosh og‘rig‘i" }, ex: "I've got a headache.", exTr: { ru: "У меня болит голова.", uz: "Boshim og‘riyapti." } },
          { w: "stomach ache", ipa: "/ˈstʌmək eɪk/", pos: "noun", def: { en: "a pain in your stomach", ru: "боль в животе", uz: "qorindagi og‘riq" }, tr: { ru: "боль в животе", uz: "qorin og‘rig‘i" }, ex: "Too much ice cream gives me a stomach ache.", exTr: { ru: "От большого количества мороженого у меня болит живот.", uz: "Ko‘p muzqaymoqdan qornim og‘riydi." } },
          { w: "sore throat", ipa: "/ˌsɔː ˈθrəʊt/", pos: "noun", def: { en: "your throat hurts when you eat or speak", ru: "горло болит, когда вы едите или говорите", uz: "ovqatlanganda yoki gapirganda tomoq og‘riydi" }, tr: { ru: "больное горло", uz: "tomoq og‘rig‘i" }, ex: "She's got a sore throat.", exTr: { ru: "У неё болит горло.", uz: "Uning tomog‘i og‘riyapti." } },
          { w: "cold", ipa: "/kəʊld/", pos: "noun", def: { en: "a small illness: a runny nose and a cough", ru: "лёгкая болезнь: насморк и кашель", uz: "yengil kasallik: tumov va yo‘tal" }, tr: { ru: "простуда", uz: "shamollash" }, ex: "I've got a cold.", exTr: { ru: "Я простудился.", uz: "Shamolladim." } },
          { w: "cough", ipa: "/kɒf/", pos: "noun", def: { en: "when air comes out of your throat with a loud noise", ru: "когда воздух с шумом выходит из горла", uz: "havo tomoqdan shovqin bilan chiqishi" }, tr: { ru: "кашель", uz: "yo‘tal" }, ex: "He's got a bad cough.", exTr: { ru: "У него сильный кашель.", uz: "Uning qattiq yo‘tali bor." } },
          { w: "temperature", ipa: "/ˈtemprətʃə/", pos: "noun", def: { en: "when your body is too hot because you are ill", ru: "когда тело слишком горячее из-за болезни", uz: "kasallik tufayli tana juda issiq bo‘lishi" }, tr: { ru: "температура, жар", uz: "isitma, harorat" }, ex: "Have you got a temperature?", exTr: { ru: "У тебя есть температура?", uz: "Isitmang bormi?" } },
          { w: "fever", ipa: "/ˈfiːvə/", pos: "noun", def: { en: "a high temperature (a medical or American word)", ru: "высокая температура (медицинское или американское слово)", uz: "yuqori harorat (tibbiy yoki amerikacha so‘z)" }, tr: { ru: "жар, лихорадка", uz: "isitma" }, ex: "The child has got a fever.", exTr: { ru: "У ребёнка жар.", uz: "Bolaning isitmasi bor." } },
          { w: "tired", ipa: "/ˈtaɪəd/", pos: "adjective", def: { en: "you need to rest or sleep", ru: "вам нужно отдохнуть или поспать", uz: "dam olish yoki uxlash kerak" }, tr: { ru: "уставший", uz: "charchagan" }, ex: "I'm tired after work.", exTr: { ru: "Я устаю после работы.", uz: "Ishdan keyin charchayman." } },
          { w: "ill", ipa: "/ɪl/", pos: "adjective", def: { en: "not well, not healthy (also sick)", ru: "нездоровый, больной (также sick)", uz: "sog‘lom emas, kasal (sick ham)" }, tr: { ru: "больной", uz: "kasal" }, ex: "My brother is ill today.", exTr: { ru: "Мой брат сегодня болеет.", uz: "Ukam bugun kasal." } },
          { w: "medicine", ipa: "/ˈmedsn/", pos: "noun", def: { en: "something you take to get better", ru: "то, что принимают, чтобы выздороветь", uz: "tuzalish uchun qabul qilinadigan narsa" }, tr: { ru: "лекарство", uz: "dori" }, ex: "Take this medicine three times a day.", exTr: { ru: "Принимай это лекарство три раза в день.", uz: "Bu dorini kuniga uch marta ich." } },
          { w: "hurt", ipa: "/hɜːt/", pos: "verb", def: { en: "to give you pain", ru: "причинять боль, болеть", uz: "og‘rimoq, og‘riq bermoq" }, tr: { ru: "болеть", uz: "og‘rimoq" }, ex: "My arm hurts.", exTr: { ru: "У меня болит рука.", uz: "Qo‘lim og‘riyapti." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f2", text: "Hi, Dilnoza! Are you at school today?", tr: { ru: "Привет, Дильноза! Ты сегодня в школе?", uz: "Salom, Dilnoza! Bugun maktabdamisan?" } },
          { who: "Dilnoza", voice: "f", text: "No, I'm at home. I'm ill.", tr: { ru: "Нет, я дома. Я болею.", uz: "Yo‘q, uydaman. Kasalman." } },
          { who: "Madina", voice: "f2", text: "Oh no! What's wrong?", tr: { ru: "Ой! Что случилось?", uz: "Voy! Nima bo‘ldi?" } },
          { who: "Dilnoza", voice: "f", text: "I've got a cold. I've got a sore throat and a bad cough.", tr: { ru: "Я простудилась. У меня болит горло и сильный кашель.", uz: "Shamolladim. Tomog‘im og‘riyapti va qattiq yo‘talyapman." } },
          { who: "Madina", voice: "f2", text: "Have you got a temperature?", tr: { ru: "У тебя есть температура?", uz: "Isitmang bormi?" } },
          { who: "Dilnoza", voice: "f", text: "Yes, a little. And my head hurts too. I feel very tired.", tr: { ru: "Да, небольшая. И голова тоже болит. Я очень устала.", uz: "Ha, ozgina. Boshim ham og‘riyapti. Juda holsizman." } },
          { who: "Madina", voice: "f2", text: "Poor you! Drink a lot of hot tea with lemon.", tr: { ru: "Бедняжка! Пей много горячего чая с лимоном.", uz: "Bechora! Limonli issiq choyni ko‘p ich." } },
          { who: "Dilnoza", voice: "f", text: "Thanks. My mum is at the chemist's now. She's buying some medicine for me.", tr: { ru: "Спасибо. Мама сейчас в аптеке. Она покупает мне лекарство.", uz: "Rahmat. Oyim hozir dorixonada. Menga dori olyapti." } },
          { who: "Madina", voice: "f2", text: "Get well soon!", tr: { ru: "Выздоравливай скорее!", uz: "Tezroq tuzalib ket!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "My head is ill.", right: "My head hurts. / I've got a headache.",
            why: { en: "A body part hurts; a person is ill. «Болит голова» = My head hurts.", ru: "Часть тела hurts, а человек ill. «Болит голова» = My head hurts.", uz: "Tana a’zosi hurts, odam esa ill bo‘ladi. «Boshim og‘riyapti» = My head hurts." },
          },
          {
            wrong: "I have got headache.", right: "I have got a headache.",
            why: { en: "headache, cold, cough and sore throat are countable: use a.", ru: "headache, cold, cough и sore throat — исчисляемые: нужен a.", uz: "headache, cold, cough va sore throat — sanaladigan otlar: a kerak." },
          },
          {
            wrong: "My legs hurts.", right: "My legs hurt.",
            why: { en: "legs is plural (= they), so no -s: My legs hurt.", ru: "legs — множественное число (= they), поэтому без -s: My legs hurt.", uz: "legs — ko‘plik (= they), shuning uchun -s yo‘q: My legs hurt." },
          },
          {
            wrong: "I'm cold. (meaning: I've got an illness)", right: "I've got a cold.",
            why: { en: "I'm cold = I feel the low temperature. The illness is I've got a cold.", ru: "I'm cold — мне холодно. Простуда — I've got a cold.", uz: "I'm cold — sovqotyapman. Shamollash — I've got a cold." },
          },
          {
            wrong: "My tooths hurt.", right: "My teeth hurt.",
            why: { en: "tooth has an irregular plural: one tooth, two teeth (like foot → feet).", ru: "У tooth неправильное множественное число: one tooth, two teeth (как foot → feet).", uz: "tooth ning ko‘pligi noto‘g‘ri: one tooth, two teeth (foot → feet kabi)." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-body-health-e1", kind: "match",
          instr: { en: "Match the problem with its meaning.", ru: "Соедините проблему с её значением.", uz: "Muammoni ma’nosi bilan moslang." },
          pairs: [
            { en: "a headache", m: { en: "a pain in your head", ru: "боль в голове", uz: "boshdagi og‘riq" } },
            { en: "a sore throat", m: { en: "it hurts when you eat or speak", ru: "больно есть и говорить", uz: "ovqatlanish va gapirish og‘riqli" } },
            { en: "a cough", m: { en: "a loud noise from your throat", ru: "громкий звук из горла", uz: "tomoqdan chiqadigan baland ovoz" } },
            { en: "a temperature", m: { en: "your body is too hot", ru: "тело слишком горячее", uz: "tana juda issiq" } },
            { en: "tired", m: { en: "you need to sleep", ru: "вам нужно поспать", uz: "uxlash kerak" } },
          ],
          hint: { en: "head + ache = pain in the head.", ru: "head + ache = боль в голове.", uz: "head + ache = boshdagi og‘riq." },
          why: { en: "headache — head; sore throat — eating and speaking; cough — noise; temperature — hot; tired — sleep.", ru: "headache — голова; sore throat — есть и говорить; cough — звук; temperature — жар; tired — сон.", uz: "headache — bosh; sore throat — yeish va gapirish; cough — ovoz; temperature — issiq; tired — uyqu." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-body-health-e2", kind: "mc", instr: CHOOSE,
          prompt: "Timur eats a lot of cake. Now he's got a ___.",
          options: ["headache", "stomach ache", "sore throat"], answer: 1,
          hint: { en: "Where does the food go?", ru: "Куда попадает еда?", uz: "Ovqat qayerga tushadi?" },
          why: { en: "Too much food → a pain in the stomach: a stomach ache.", ru: "Слишком много еды → боль в животе: a stomach ache.", uz: "Juda ko‘p ovqat → qorin og‘rig‘i: a stomach ache." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-body-health-e3", kind: "mc", instr: CHOOSE,
          prompt: "You have got a runny nose and a cough. You say: …",
          options: ["I'm cold.", "I've got a cold.", "I've cold."], answer: 1,
          wrong: {
            0: { en: "I'm cold = you need a jacket, not an illness.", ru: "I'm cold — вам холодно, это не болезнь.", uz: "I'm cold — sovqotyapsiz, bu kasallik emas." },
            2: { en: "You need got and a: I've got a cold.", ru: "Нужны got и a: I've got a cold.", uz: "got va a kerak: I've got a cold." },
          },
          hint: { en: "The illness takes a.", ru: "Болезнь — с артиклем a.", uz: "Kasallik a bilan keladi." },
          why: { en: "The illness is a cold: I've got a cold.", ru: "Простуда — a cold: I've got a cold.", uz: "Shamollash — a cold: I've got a cold." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-body-health-e4", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "My eyes ___ after a long day at the computer.",
          answer: ["hurt", "ache"],
          tr: { ru: "После долгого дня за компьютером у меня болят глаза.", uz: "Kompyuter oldida uzoq kundan keyin ko‘zlarim og‘riydi." },
          hint: { en: "eyes = plural, so no -s.", ru: "eyes — множественное число, без -s.", uz: "eyes — ko‘plik, -s siz." },
          why: { en: "My eyes hurt. With a plural body part the verb has no -s.", ru: "My eyes hurt. С частью тела во множественном числе глагол без -s.", uz: "My eyes hurt. Ko‘plikdagi tana a’zosi bilan fe’l -s olmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-body-health-e5", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "He's got a high ___ — 39 degrees!",
          answer: ["temperature", "fever"],
          tr: { ru: "У него высокая температура — 39 градусов!", uz: "Uning isitmasi baland — 39 daraja!" },
          hint: { en: "Your body is too hot.", ru: "Тело слишком горячее.", uz: "Tana juda issiq." },
          why: { en: "A high temperature (or fever) = your body is too hot.", ru: "A high temperature (или fever) — высокая температура.", uz: "A high temperature (yoki fever) — yuqori harorat." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-body-health-e6", kind: "fix", instr: FIX,
          sentence: "Aziz have got a bad cough.", at: 1, answer: ["has"],
          hint: { en: "Aziz = he.", ru: "Азиз = he.", uz: "Aziz = he." },
          why: { en: "With he/she: has got. Aziz has got a bad cough.", ru: "С he/she — has got: Aziz has got a bad cough.", uz: "he/she bilan — has got: Aziz has got a bad cough." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-body-health-e7", kind: "fix", instr: FIX,
          sentence: "My legs hurts after football.", at: 2, answer: ["hurt", "ache"],
          hint: { en: "legs = they.", ru: "legs = they.", uz: "legs = they." },
          why: { en: "Plural subject → no -s: My legs hurt after football.", ru: "Подлежащее во множественном числе → без -s: My legs hurt after football.", uz: "Ega ko‘plikda → -s yo‘q: My legs hurt after football." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-body-health-e8", kind: "fix", instr: FIX,
          sentence: "The dentist looks at my tooths.", at: 5, answer: ["teeth"],
          hint: { en: "An irregular plural, like foot → feet.", ru: "Неправильное множественное число, как foot → feet.", uz: "Noto‘g‘ri ko‘plik, foot → feet kabi." },
          why: { en: "one tooth → two teeth.", ru: "one tooth → two teeth.", uz: "one tooth → two teeth." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-body-health-e9", kind: "order", instr: ORDER,
          words: ["I've", "got", "a", "sore", "throat."], extra: ["am"],
          tr: { ru: "У меня болит горло.", uz: "Tomog‘im og‘riyapti." },
          hint: { en: "I've got a + problem. One word is extra.", ru: "I've got a + проблема. Одно слово лишнее.", uz: "I've got a + muammo. Bitta so‘z ortiqcha." },
          why: { en: "I've got a sore throat. — sore (adjective) before throat.", ru: "I've got a sore throat. — sore (прилагательное) перед throat.", uz: "I've got a sore throat. — sore (sifat) throat dan oldin." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-body-health-e10", kind: "order", instr: ORDER_Q,
          words: ["Why", "are", "you", "so", "tired?"],
          tr: { ru: "Почему ты такой уставший?", uz: "Nega bunchalik charchagansan?" },
          hint: { en: "Why + are + you…?", ru: "Why + are + you…?", uz: "Why + are + you…?" },
          why: { en: "In a question, are comes before you: Why are you so tired?", ru: "В вопросе are стоит перед you: Why are you so tired?", uz: "So‘roq gapda are you dan oldin: Why are you so tired?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-body-health-e11", kind: "listen", instr: LISTEN,
          say: "I'm not at work today. I've got a bad cough and a temperature.",
          prompt: "What's wrong with the man?",
          options: ["A headache and a cold", "A cough and a temperature", "A stomach ache"], answer: 1,
          hint: { en: "Listen for two problems after I've got.", ru: "Слушайте две проблемы после I've got.", uz: "I've got dan keyingi ikki muammoni tinglang." },
          why: { en: "“I've got a bad cough and a temperature.”", ru: "«I've got a bad cough and a temperature» — кашель и температура.", uz: "“I've got a bad cough and a temperature” — yo‘tal va isitma." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-body-health-e12", kind: "listen", instr: LISTEN,
          say: "My stomach doesn't hurt now, but I feel very tired.",
          prompt: "How does she feel now?",
          options: ["Her stomach hurts.", "She feels tired.", "She feels fine."], answer: 1,
          wrong: {
            0: { en: "Listen again: her stomach doesn't hurt now.", ru: "Послушайте ещё раз: живот уже не болит.", uz: "Yana tinglang: qorni endi og‘rimayapti." },
            2: { en: "Not fine — listen after but.", ru: "Не хорошо — слушайте после but.", uz: "Yaxshi emas — but dan keyin tinglang." },
          },
          hint: { en: "Listen after but.", ru: "Слушайте после but.", uz: "but dan keyin tinglang." },
          why: { en: "Her stomach is OK now, but she feels very tired.", ru: "Живот прошёл, но она очень устала.", uz: "Qorni tuzaldi, lekin u juda charchagan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-body-health-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I've got a headache.", "I have got headache.", "My feet hurt.", "My head is ill.", "I feel tired."], answer: [0, 2, 4],
          hint: { en: "Check a, the verb hurt and the word ill.", ru: "Проверьте a, глагол hurt и слово ill.", uz: "a, hurt fe’li va ill so‘zini tekshiring." },
          why: { en: "Correct: I've got a headache, My feet hurt, I feel tired. headache needs a; a head hurts, it isn't ill.", ru: "Верно: I've got a headache, My feet hurt, I feel tired. headache нужен a; голова hurts, а не ill.", uz: "To‘g‘ri: I've got a headache, My feet hurt, I feel tired. headache ga a kerak; bosh hurts, ill emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-body-health-e14", kind: "dict", instr: DICT,
          say: "My back hurts today.",
          answer: ["My back hurts today."],
          hint: { en: "Four words. hurts with -s.", ru: "Четыре слова. hurts с -s.", uz: "To‘rt so‘z. hurts -s bilan." },
          why: { en: "My back hurts today. — back is singular, so hurts.", ru: "My back hurts today. — back в единственном числе, поэтому hurts.", uz: "My back hurts today. — back birlikda, shuning uchun hurts." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Say ache like make /eɪk/, and stomach with a k sound.",
          ru: "Послушайте и повторите. ache произносите как в make /eɪk/, а stomach — со звуком k.",
          uz: "Tinglang va takrorlang. ache ni make dagi kabi /eɪk/, stomach ni esa k tovushi bilan ayting.",
        },
        lines: [
          { voice: "f", text: "I've got a headache.", tr: { ru: "У меня болит голова.", uz: "Boshim og‘riyapti." } },
          { voice: "m", text: "I've got a stomach ache.", tr: { ru: "У меня болит живот.", uz: "Qornim og‘riyapti." } },
          { voice: "f2", text: "My throat hurts and I've got a cough.", tr: { ru: "У меня болит горло и кашель.", uz: "Tomog‘im og‘riyapti va yo‘talim bor." } },
          { voice: "m2", text: "I feel very tired today.", tr: { ru: "Я сегодня очень устал.", uz: "Bugun o‘zimni juda charchagan his qilyapman." } },
          { voice: "f", text: "I feel better now, thank you.", tr: { ru: "Мне уже лучше, спасибо.", uz: "Endi yaxshiroqman, rahmat." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "You are ill today and you can't go to school or work. Write a message to your teacher or a friend: what's wrong, what hurts and how you feel.",
          ru: "Вы сегодня заболели и не можете пойти в школу или на работу. Напишите сообщение учителю или другу: что с вами, что болит и как вы себя чувствуете.",
          uz: "Bugun kasal bo‘lib qoldingiz va maktab yoki ishga bora olmaysiz. O‘qituvchingiz yoki do‘stingizga xabar yozing: nima bo‘ldi, nima og‘riyapti va o‘zingizni qanday his qilyapsiz.",
        },
        tips: [
          { en: "I've got a + problem (don't forget a).", ru: "I've got a + проблема (не забудьте a).", uz: "I've got a + muammo (a ni unutmang)." },
          { en: "My + body part + hurts.", ru: "My + часть тела + hurts.", uz: "My + tana a’zosi + hurts." },
          { en: "End with See you soon! or See you next week!", ru: "Закончите словами See you soon! или See you next week!", uz: "See you soon! yoki See you next week! bilan tugating." },
        ],
        model: "Hi Anna! Sorry, I can't come to the lesson today. I'm ill. I've got a bad cold and a sore throat. My head hurts too, and I've got a temperature. I feel very tired, so I'm in bed. See you next week! Timur",
        modelTr: {
          ru: "Привет, Анна! Извини, я не могу прийти сегодня на урок. Я заболел. У меня сильная простуда и болит горло. Ещё болит голова и есть температура. Я очень устал, поэтому лежу в постели. Увидимся на следующей неделе! Тимур",
          uz: "Salom, Anna! Kechirasan, bugun darsga bora olmayman. Kasalman. Qattiq shamolladim, tomog‘im og‘riyapti. Boshim ham og‘riyapti, isitmam ham bor. Juda holsizman, shuning uchun yotibman. Kelasi haftada ko‘rishamiz! Timur",
        },
      },
    ],
    quiz: [
      {
        id: "a1-body-health-q1", kind: "mc", instr: CHOOSE,
        prompt: "A pain in your head is…",
        options: ["a headache", "a sore throat", "a cough"], answer: 0,
        hint: { en: "head + ache.", ru: "head + ache.", uz: "head + ache." },
        why: { en: "head + ache (pain) = headache.", ru: "head + ache (боль) = headache.", uz: "head + ache (og‘riq) = headache." },
      },
      {
        id: "a1-body-health-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "She's got a sore ___. She can't speak.",
        answer: ["throat"],
        tr: { ru: "У неё болит горло. Она не может говорить.", uz: "Uning tomog‘i og‘riyapti. U gapira olmaydi." },
        hint: { en: "The inside of your neck.", ru: "Внутренняя часть шеи.", uz: "Bo‘yinning ichki qismi." },
        why: { en: "a sore throat — it hurts when you speak.", ru: "a sore throat — больно говорить.", uz: "a sore throat — gapirish og‘riqli." },
      },
      {
        id: "a1-body-health-q3", kind: "mc", instr: CHOOSE,
        prompt: "My feet ___.",
        options: ["hurt", "hurts", "is hurt"], answer: 0,
        hint: { en: "feet = plural.", ru: "feet — множественное число.", uz: "feet — ko‘plik." },
        why: { en: "Plural subject → hurt without -s.", ru: "Подлежащее во множественном числе → hurt без -s.", uz: "Ega ko‘plikda → hurt -s siz." },
      },
      {
        id: "a1-body-health-q4", kind: "order", instr: ORDER_Q,
        words: ["What's", "wrong", "with", "your", "leg?"],
        tr: { ru: "Что у тебя с ногой?", uz: "Oyog‘ingga nima bo‘ldi?" },
        hint: { en: "What's wrong with + body part?", ru: "What's wrong with + часть тела?", uz: "What's wrong with + tana a’zosi?" },
        why: { en: "What's wrong with your leg? — asking about a problem.", ru: "What's wrong with your leg? — вопрос о проблеме.", uz: "What's wrong with your leg? — muammo haqida savol." },
      },
      {
        id: "a1-body-health-q5", kind: "fix", instr: FIX,
        sentence: "My brother has got a sore throat and he feel ill.", at: 9, answer: ["feels"],
        hint: { en: "he + verb + -s.", ru: "he + глагол + -s.", uz: "he + fe’l + -s." },
        why: { en: "Present Simple with he: he feels ill.", ru: "Present Simple с he: he feels ill.", uz: "he bilan Present Simple: he feels ill." },
      },
    ],
  },
  {
    id: "a1-doctor", level: "a1", unit: "a1-u13", title: "At the doctor (simple)",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to understand a doctor's questions (What's the matter? Where does it hurt? How long have you had it?), answer them, understand simple advice with You should… and instructions like Take this medicine twice a day, and say Get well soon!",
      ru: "Вы научитесь понимать вопросы врача (What's the matter? Where does it hurt? How long have you had it?) и отвечать на них, понимать простые советы с You should… и указания вроде Take this medicine twice a day, а также говорить Get well soon!",
      uz: "Siz shifokor savollarini (What's the matter? Where does it hurt? How long have you had it?) tushunish va ularga javob berishni, You should… bilan oddiy maslahatlarni va Take this medicine twice a day kabi ko‘rsatmalarni tushunishni hamda Get well soon! deyishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "The doctor's questions and your answers", ru: "Вопросы врача и ваши ответы", uz: "Shifokor savollari va sizning javoblaringiz" },
        body: {
          en: "At the doctor's you hear the same questions again and again. Learn them as fixed phrases. What's the matter? or What's wrong? = What is your problem? Where does it hurt? Have you got a temperature? How long have you had it? — this question uses a new tense, but you don't need the grammar now. Just understand it and answer with For + time: For two days. For a week. (Or Since + a day: Since Monday.) Answer the other questions with the words from the last lesson: I've got a… / My … hurts. / I feel…",
          ru: "У врача вы слышите одни и те же вопросы. Запомните их как готовые фразы. What's the matter? или What's wrong? = Что с вами? / На что жалуетесь? Where does it hurt? — Где болит? Have you got a temperature? — Есть температура? How long have you had it? — Как давно это у вас? В этом вопросе новое время, но грамматика сейчас не нужна. Просто поймите вопрос и ответьте For + срок: For two days (уже два дня). For a week (неделю). (Или Since + день: Since Monday — с понедельника.) На другие вопросы отвечайте словами из прошлого урока: I've got a… / My … hurts. / I feel…",
          uz: "Shifokor oldida bir xil savollarni qayta-qayta eshitasiz. Ularni tayyor ibora sifatida yodlang. What's the matter? yoki What's wrong? = Nima bezovta qilyapti? Where does it hurt? — Qayeringiz og‘riyapti? Have you got a temperature? — Isitmangiz bormi? How long have you had it? — Bu qachondan beri? Bu savolda yangi zamon bor, lekin hozir grammatikasi kerak emas. Savolni tushuning va For + muddat bilan javob bering: For two days (ikki kundan beri). For a week (bir haftadan beri). (Yoki Since + kun: Since Monday — dushanbadan beri.) Boshqa savollarga o‘tgan darsdagi so‘zlar bilan javob bering: I've got a… / My … hurts. / I feel…",
        },
        rules: [
          { en: "What's the matter? / What's wrong? — I've got a sore throat.", ru: "What's the matter? / What's wrong? — I've got a sore throat.", uz: "What's the matter? / What's wrong? — I've got a sore throat." },
          { en: "Where does it hurt? — Here. / My ear hurts.", ru: "Where does it hurt? — Here. / My ear hurts.", uz: "Where does it hurt? — Here. / My ear hurts." },
          { en: "How long have you had it? — For three days. / Since Monday. (fixed phrase)", ru: "How long have you had it? — For three days. / Since Monday. (готовая фраза)", uz: "How long have you had it? — For three days. / Since Monday. (tayyor ibora)" },
        ],
        pattern: "How long have you had it? — For + time · Since + day",
      },
      {
        t: "explain",
        head: { en: "The doctor's advice and instructions", ru: "Советы и указания врача", uz: "Shifokor maslahatlari va ko‘rsatmalari" },
        body: {
          en: "The doctor tells you what to do with instructions — the verb with no subject: Take this medicine. Drink a lot of water. Stay in bed. Open your mouth, please. How often? once a day, twice a day, three times a day, after meals. Advice uses You should + verb (= it's a good idea) and You shouldn't + verb (= it's a bad idea). Learn it as a fixed phrase: should never changes (he should, NOT he shoulds) and there is no to after it (NOT should to). At the end, say Thank you, doctor. Friends and family say Get well soon!",
          ru: "Врач говорит, что делать, с помощью повелительного наклонения — глагол без подлежащего: Take this medicine (принимайте это лекарство). Drink a lot of water. Stay in bed. Open your mouth, please (откройте рот). Как часто? once a day (раз в день), twice a day (два раза в день), three times a day, after meals (после еды). Совет: You should + глагол (= вам стоит, это хорошая идея) и You shouldn't + глагол (= не стоит). Запомните как готовую фразу: should не меняется (he should, а НЕ he shoulds) и после него нет to (НЕ should to). В конце скажите Thank you, doctor. Друзья и родные говорят Get well soon! — Выздоравливай!",
          uz: "Shifokor nima qilish kerakligini buyruq shaklida aytadi — egasiz fe’l: Take this medicine (bu dorini iching). Drink a lot of water. Stay in bed. Open your mouth, please (og‘zingizni oching). Qanchalik tez-tez? once a day (kuniga bir marta), twice a day (kuniga ikki marta), three times a day, after meals (ovqatdan keyin). Maslahat: You should + fe’l (= …ishingiz kerak, yaxshi fikr) va You shouldn't + fe’l (= …mang, yaxshi emas). Uni tayyor ibora sifatida yodlang: should o‘zgarmaydi (he should; he shoulds — XATO) va undan keyin to yo‘q (should to — XATO). Oxirida Thank you, doctor deng. Do‘st va qarindoshlar Get well soon! — Tezroq tuzalib keting! deyishadi.",
        },
        rules: [
          { en: "Take this medicine once / twice / three times a day.", ru: "Take this medicine once / twice / three times a day.", uz: "Take this medicine once / twice / three times a day." },
          { en: "You should + verb: You should rest. · You shouldn't + verb: You shouldn't go out.", ru: "You should + глагол: You should rest. · You shouldn't + глагол: You shouldn't go out.", uz: "You should + fe’l: You should rest. · You shouldn't + fe’l: You shouldn't go out." },
          { en: "should: no -s, no to — She should sleep. (NOT She shoulds to sleep.)", ru: "should: без -s и без to — She should sleep. (НЕ She shoulds to sleep.)", uz: "should: -s ham, to ham yo‘q — She should sleep. (She shoulds to sleep — XATO.)" },
          { en: "Get well soon! = I hope you are healthy again soon.", ru: "Get well soon! = Выздоравливай скорее!", uz: "Get well soon! = Tezroq tuzalib ket!" },
        ],
        pattern: "You should / shouldn't + verb · Take … twice a day",
      },
      {
        t: "examples",
        items: [
          { en: "What's the matter? — I've got a sore throat.", tr: { ru: "Что с вами? — У меня болит горло.", uz: "Nima bezovta qilyapti? — Tomog‘im og‘riyapti." }, hl: "What's the matter?" },
          { en: "Where does it hurt? — Here, in my ear.", tr: { ru: "Где болит? — Вот здесь, в ухе.", uz: "Qayeringiz og‘riyapti? — Mana bu yer, qulog‘im." }, hl: "Where does it hurt?" },
          {
            en: "How long have you had this cough? — For four days.", tr: { ru: "Как давно у вас этот кашель? — Четыре дня.", uz: "Bu yo‘tal qachondan beri? — To‘rt kundan beri." }, hl: "How long have you had",
            note: { en: "A fixed phrase. Answer with For + time.", ru: "Готовая фраза. Отвечайте For + срок.", uz: "Tayyor ibora. For + muddat bilan javob bering." },
          },
          { en: "Open your mouth, please.", tr: { ru: "Откройте рот, пожалуйста.", uz: "Og‘zingizni oching, iltimos." }, hl: "Open your mouth" },
          { en: "You've got a temperature of 38.", tr: { ru: "У вас температура 38.", uz: "Isitmangiz 38." }, hl: "temperature of 38" },
          {
            en: "You should stay in bed for two days.", tr: { ru: "Вам стоит два дня полежать в постели.", uz: "Ikki kun yotishingiz kerak." }, hl: "You should stay",
            note: { en: "should + verb, no to.", ru: "should + глагол, без to.", uz: "should + fe’l, to siz." },
          },
          { en: "You shouldn't go to work tomorrow.", tr: { ru: "Вам не стоит завтра идти на работу.", uz: "Ertaga ishga bormasligingiz kerak." }, hl: "shouldn't go" },
          { en: "Take this medicine twice a day.", tr: { ru: "Принимайте это лекарство два раза в день.", uz: "Bu dorini kuniga ikki marta iching." }, hl: "twice a day" },
          { en: "Take one tablet after every meal.", tr: { ru: "Принимайте одну таблетку после каждой еды.", uz: "Har ovqatdan keyin bitta tabletka iching." }, hl: "tablet" },
          { en: "Here's your prescription. The pharmacy is next door.", tr: { ru: "Вот ваш рецепт. Аптека по соседству.", uz: "Mana retseptingiz. Dorixona yonida." }, hl: "prescription" },
          { en: "Get well soon!", tr: { ru: "Выздоравливай скорее!", uz: "Tezroq tuzalib ket!" }, hl: "Get well soon" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "doctor", ipa: "/ˈdɒktə/", pos: "noun", def: { en: "a person who helps ill people get better", ru: "человек, который лечит больных", uz: "kasallarni davolaydigan odam" }, tr: { ru: "врач", uz: "shifokor" }, ex: "I've got an appointment with the doctor.", exTr: { ru: "Я записан к врачу.", uz: "Men shifokor qabuliga yozilganman." } },
          { w: "patient", ipa: "/ˈpeɪʃnt/", pos: "noun", def: { en: "an ill person who sees a doctor", ru: "больной, который пришёл к врачу", uz: "shifokorga kelgan kasal odam" }, tr: { ru: "пациент", uz: "bemor" }, ex: "The doctor has got ten patients today.", exTr: { ru: "У врача сегодня десять пациентов.", uz: "Shifokorning bugun o‘nta bemori bor." } },
          { w: "appointment", ipa: "/əˈpɔɪntmənt/", pos: "noun", def: { en: "a time to see a doctor (you book it)", ru: "время приёма у врача (на него записываются)", uz: "shifokor qabuli vaqti (oldindan yoziladi)" }, tr: { ru: "запись на приём", uz: "qabulga yozilish" }, ex: "My appointment is at ten o'clock.", exTr: { ru: "Мой приём в десять часов.", uz: "Qabulim soat o‘nda." } },
          { w: "matter", ipa: "/ˈmætə/", pos: "noun", def: { en: "a problem; What's the matter? = What's wrong?", ru: "проблема; What's the matter? = Что случилось?", uz: "muammo; What's the matter? = Nima bo‘ldi?" }, tr: { ru: "дело, проблема", uz: "muammo" }, ex: "What's the matter? You look ill.", exTr: { ru: "Что случилось? Ты выглядишь больным.", uz: "Nima bo‘ldi? Kasalga o‘xshaysan." } },
          { w: "tablet", ipa: "/ˈtæblət/", pos: "noun", def: { en: "a small hard piece of medicine", ru: "маленький твёрдый кусочек лекарства", uz: "dorining kichik qattiq bo‘lagi" }, tr: { ru: "таблетка", uz: "tabletka" }, ex: "Take two tablets in the morning.", exTr: { ru: "Примите две таблетки утром.", uz: "Ertalab ikkita tabletka iching." } },
          { w: "prescription", ipa: "/prɪˈskrɪpʃn/", pos: "noun", def: { en: "a paper from the doctor; you take it to the pharmacy", ru: "бумага от врача, с ней идут в аптеку", uz: "shifokordan qog‘oz; u bilan dorixonaga boriladi" }, tr: { ru: "рецепт", uz: "retsept" }, ex: "The doctor gives me a prescription.", exTr: { ru: "Врач выписывает мне рецепт.", uz: "Shifokor menga retsept yozib beradi." } },
          { w: "pharmacy", ipa: "/ˈfɑːməsi/", pos: "noun", def: { en: "a shop that sells medicine (UK also: chemist's)", ru: "магазин, где продают лекарства (брит. также chemist's)", uz: "dori sotiladigan do‘kon (brit. chemist's ham)" }, tr: { ru: "аптека", uz: "dorixona" }, ex: "The pharmacy opens at eight.", exTr: { ru: "Аптека открывается в восемь.", uz: "Dorixona soat sakkizda ochiladi." } },
          { w: "rest", ipa: "/rest/", pos: "verb", def: { en: "to relax and do nothing, so you get better", ru: "отдыхать и ничего не делать, чтобы поправиться", uz: "tuzalish uchun dam olib, hech narsa qilmaslik" }, tr: { ru: "отдыхать", uz: "dam olmoq" }, ex: "You should rest at home.", exTr: { ru: "Вам стоит отдохнуть дома.", uz: "Uyda dam olishingiz kerak." } },
          { w: "should", ipa: "/ʃʊd/", pos: "modal verb", def: { en: "it's a good idea to…", ru: "стоит, следует (хорошая идея)", uz: "…ish kerak, …gani yaxshi (yaxshi fikr)" }, tr: { ru: "следует, стоит", uz: "kerak" }, ex: "You should drink more water.", exTr: { ru: "Вам стоит пить больше воды.", uz: "Ko‘proq suv ichishingiz kerak." } },
          { w: "twice a day", ipa: "/ˌtwaɪs ə ˈdeɪ/", pos: "phrase", def: { en: "two times every day", ru: "два раза каждый день", uz: "har kuni ikki marta" }, tr: { ru: "два раза в день", uz: "kuniga ikki marta" }, ex: "Take the medicine twice a day.", exTr: { ru: "Принимайте лекарство два раза в день.", uz: "Dorini kuniga ikki marta iching." } },
          { w: "get well soon", ipa: "/ˌɡet wel ˈsuːn/", pos: "phrase", def: { en: "a nice wish for an ill person", ru: "доброе пожелание больному", uz: "kasal odamga yaxshi tilak" }, tr: { ru: "выздоравливай скорее", uz: "tezroq tuzalib ket" }, ex: "Get well soon, Grandma!", exTr: { ru: "Выздоравливай скорее, бабушка!", uz: "Tezroq tuzalib keting, buvijon!" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Doctor", voice: "f", text: "Good morning, Timur. Come in and sit down. What's the matter?", tr: { ru: "Доброе утро, Тимур. Заходите, садитесь. На что жалуетесь?", uz: "Xayrli tong, Timur. Kiring, o‘tiring. Nima bezovta qilyapti?" } },
          { who: "Timur", voice: "m", text: "Good morning, doctor. I've got a bad headache and a sore throat.", tr: { ru: "Доброе утро, доктор. У меня сильно болит голова и горло.", uz: "Xayrli tong, doktor. Boshim qattiq og‘riyapti, tomog‘im ham og‘riyapti." } },
          { who: "Doctor", voice: "f", text: "How long have you had them?", tr: { ru: "Как давно это у вас?", uz: "Bular qachondan beri?" } },
          { who: "Timur", voice: "m", text: "For three days.", tr: { ru: "Уже три дня.", uz: "Uch kundan beri." } },
          { who: "Doctor", voice: "f", text: "Have you got a temperature?", tr: { ru: "Температура есть?", uz: "Isitmangiz bormi?" } },
          { who: "Timur", voice: "m", text: "Yes, 38 this morning. And I feel very tired.", tr: { ru: "Да, утром было 38. И я чувствую сильную усталость.", uz: "Ha, ertalab 38 edi. Juda holsizman ham." } },
          { who: "Doctor", voice: "f", text: "Open your mouth, please. Yes, your throat is very red. It's a bad cold.", tr: { ru: "Откройте рот, пожалуйста. Да, горло очень красное. Это сильная простуда.", uz: "Og‘zingizni oching, iltimos. Ha, tomog‘ingiz juda qizargan. Bu qattiq shamollash." } },
          { who: "Doctor", voice: "f", text: "Take this medicine three times a day, after meals. You should stay at home and rest, and you should drink a lot of warm tea.", tr: { ru: "Принимайте это лекарство три раза в день после еды. Вам стоит остаться дома и отдыхать, и пить много тёплого чая.", uz: "Bu dorini kuniga uch marta, ovqatdan keyin iching. Uyda qolib dam olishingiz va ko‘p iliq choy ichishingiz kerak." } },
          { who: "Timur", voice: "m", text: "Can I play football on Saturday?", tr: { ru: "А в субботу можно играть в футбол?", uz: "Shanba kuni futbol o‘ynasam bo‘ladimi?" } },
          { who: "Doctor", voice: "f", text: "No, you shouldn't. Rest for a week.", tr: { ru: "Нет, не стоит. Отдыхайте неделю.", uz: "Yo‘q, o‘ynamang. Bir hafta dam oling." } },
          { who: "Timur", voice: "m", text: "OK. Thank you, doctor.", tr: { ru: "Хорошо. Спасибо, доктор.", uz: "Mayli. Rahmat, doktor." } },
          { who: "Doctor", voice: "f", text: "You're welcome. Get well soon!", tr: { ru: "Пожалуйста. Выздоравливайте!", uz: "Arzimaydi. Tezroq tuzalib keting!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "You should to stay in bed.", right: "You should stay in bed.",
            why: { en: "No to after should: should + verb.", ru: "После should нет to: should + глагол.", uz: "should dan keyin to yo‘q: should + fe’l." },
          },
          {
            wrong: "He shoulds rest.", right: "He should rest.",
            why: { en: "should never changes — no -s with he/she.", ru: "should не меняется — с he/she нет -s.", uz: "should o‘zgarmaydi — he/she bilan ham -s yo‘q." },
          },
          {
            wrong: "How long have you had it? — Since three days.", right: "For three days.",
            why: { en: "Russian «уже три дня» and Uzbek «uch kundan beri» = for + a number of days. Since is for a start day: since Monday.", ru: "«Уже три дня» = for three days (for + количество дней). Since — с начальной точки: since Monday.", uz: "«Uch kundan beri» = for three days (for + kunlar soni). Since — boshlanish nuqtasi bilan: since Monday." },
          },
          {
            wrong: "I need to drink this tablet.", right: "I need to take this tablet.",
            why: { en: "With tablets and medicine we say take, not drink (Russian «пить таблетку», Uzbek «tabletka ichmoq»).", ru: "С таблетками и лекарствами говорят take, а не drink (в отличие от «пить таблетку»).", uz: "Tabletka va dori bilan drink emas, take ishlatiladi («tabletka ichmoq» dan farqli)." },
          },
          {
            wrong: "Take this medicine two times in a day.", right: "Take this medicine twice a day.",
            why: { en: "Say once / twice / three times a day — no in.", ru: "Говорят once / twice / three times a day — без in.", uz: "once / twice / three times a day deyiladi — in siz." },
          },
          {
            wrong: "What is your problem? (to a patient)", right: "What's the matter?",
            why: { en: "What's your problem? can sound angry in English. Doctors say What's the matter? or What's wrong?", ru: "What's your problem? по-английски может звучать грубо («какие у тебя проблемы?»). Врачи говорят What's the matter? или What's wrong?", uz: "What's your problem? inglizchada jahldordek eshitilishi mumkin. Shifokorlar What's the matter? yoki What's wrong? deyishadi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-doctor-e1", kind: "match",
          instr: { en: "Match the phrase with its meaning.", ru: "Соедините фразу с её значением.", uz: "Iborani ma’nosi bilan moslang." },
          pairs: [
            { en: "What's the matter?", m: { en: "What's wrong with you?", ru: "Что с вами?", uz: "Sizga nima bo‘ldi?" } },
            { en: "Where does it hurt?", m: { en: "a question about the place of the pain", ru: "вопрос о месте боли", uz: "og‘riq joyi haqida savol" } },
            { en: "How long have you had it?", m: { en: "a question about how many days", ru: "вопрос о том, сколько дней", uz: "necha kundan beri ekani haqida savol" } },
            { en: "You should rest.", m: { en: "advice: a good idea", ru: "совет: хорошая идея", uz: "maslahat: yaxshi fikr" } },
            { en: "Get well soon!", m: { en: "a good wish for an ill person", ru: "доброе пожелание больному", uz: "kasalga yaxshi tilak" } },
          ],
          hint: { en: "Where = place; How long = time.", ru: "Where — место; How long — время.", uz: "Where — joy; How long — vaqt." },
          why: { en: "These are the key phrases of a visit to the doctor.", ru: "Это главные фразы визита к врачу.", uz: "Bular shifokor qabulidagi asosiy iboralar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-doctor-e2", kind: "mc", instr: CHOOSE,
          prompt: "How long have you had this cough? — …",
          options: ["For three days.", "Three days ago.", "Since three days."], answer: 0,
          wrong: {
            1: { en: "ago tells when something started, but the question asks how long.", ru: "ago говорит, когда что-то началось, а вопрос — «как долго».", uz: "ago qachon boshlanganini bildiradi, savol esa «qancha vaqtdan beri»." },
            2: { en: "since + a start day (since Monday), not a number of days.", ru: "since + начальный день (since Monday), а не количество дней.", uz: "since + boshlanish kuni (since Monday), kunlar soni emas." },
          },
          hint: { en: "For + a period of time.", ru: "For + отрезок времени.", uz: "For + vaqt oralig‘i." },
          why: { en: "How long…? — For three days.", ru: "How long…? — For three days.", uz: "How long…? — For three days." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-doctor-e3", kind: "mc", instr: CHOOSE,
          prompt: "You should ___ in bed.",
          options: ["stay", "to stay", "stays"], answer: 0,
          wrong: {
            1: { en: "No to after should.", ru: "После should нет to.", uz: "should dan keyin to yo‘q." },
            2: { en: "After should, the verb has no -s.", ru: "После should глагол без -s.", uz: "should dan keyin fe’l -s olmaydi." },
          },
          hint: { en: "should + base verb.", ru: "should + начальная форма глагола.", uz: "should + fe’lning bosh shakli." },
          why: { en: "You should stay in bed. — should + verb.", ru: "You should stay in bed. — should + глагол.", uz: "You should stay in bed. — should + fe’l." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-doctor-e4", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Take this medicine ___ a day — in the morning and in the evening.",
          answer: ["twice"],
          tr: { ru: "Принимайте это лекарство два раза в день — утром и вечером.", uz: "Bu dorini kuniga ikki marta iching — ertalab va kechqurun." },
          hint: { en: "Two times = one word.", ru: "Два раза = одно слово.", uz: "Ikki marta = bitta so‘z." },
          why: { en: "Morning + evening = two times = twice a day.", ru: "Утром + вечером = два раза = twice a day.", uz: "Ertalab + kechqurun = ikki marta = twice a day." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-doctor-e5", kind: "fill",
          instr: { en: "Write should or shouldn't.", ru: "Впишите should или shouldn't.", uz: "should yoki shouldn't yozing." },
          prompt: "You ___ go to school tomorrow. Stay at home and rest.",
          answer: ["shouldn't", "should not"],
          tr: { ru: "Тебе не стоит завтра идти в школу. Останься дома и отдыхай.", uz: "Ertaga maktabga bormasliging kerak. Uyda qolib dam ol." },
          hint: { en: "Going to school is a bad idea now.", ru: "Идти в школу сейчас — плохая идея.", uz: "Hozir maktabga borish — yaxshi fikr emas." },
          why: { en: "A bad idea → shouldn't: You shouldn't go to school.", ru: "Плохая идея → shouldn't: You shouldn't go to school.", uz: "Yomon fikr → shouldn't: You shouldn't go to school." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-doctor-e6", kind: "fix", instr: FIX,
          sentence: "She should drinks more water.", at: 2, answer: ["drink"],
          hint: { en: "should + verb without -s.", ru: "should + глагол без -s.", uz: "should + -s siz fe’l." },
          why: { en: "After should, the verb never takes -s: She should drink more water.", ru: "После should глагол не получает -s: She should drink more water.", uz: "should dan keyin fe’l -s olmaydi: She should drink more water." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-doctor-e7", kind: "fix", instr: FIX,
          sentence: "Take one tablet three time a day.", at: 4, answer: ["times"],
          hint: { en: "three … → plural.", ru: "three … → множественное число.", uz: "three … → ko‘plik." },
          why: { en: "once, twice, then three times, four times a day.", ru: "once, twice, потом three times, four times a day.", uz: "once, twice, keyin three times, four times a day." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-doctor-e8", kind: "fix", instr: FIX,
          sentence: "I need to drink this tablet.", at: 3, answer: ["take"],
          hint: { en: "Which verb goes with medicine and tablets?", ru: "Какой глагол сочетается с лекарством и таблетками?", uz: "Dori va tabletka bilan qaysi fe’l ishlatiladi?" },
          why: { en: "We take a tablet / take medicine.", ru: "Таблетку «принимают»: take a tablet / take medicine.", uz: "Tabletka «qabul qilinadi»: take a tablet / take medicine." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-doctor-e9", kind: "order", instr: ORDER_Q,
          words: ["How", "long", "have", "you", "had", "it?"],
          tr: { ru: "Как давно это у вас?", uz: "Bu qachondan beri?" },
          hint: { en: "The doctor's fixed question: How long have you…?", ru: "Готовый вопрос врача: How long have you…?", uz: "Shifokorning tayyor savoli: How long have you…?" },
          why: { en: "How long have you had it? — learn it as one phrase.", ru: "How long have you had it? — запомните целиком.", uz: "How long have you had it? — butunligicha yodlang." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-doctor-e10", kind: "order", instr: ORDER,
          words: ["Drink", "a", "lot", "of", "warm", "water."],
          tr: { ru: "Пейте много тёплой воды.", uz: "Ko‘p iliq suv iching." },
          hint: { en: "An instruction starts with the verb.", ru: "Указание начинается с глагола.", uz: "Ko‘rsatma fe’l bilan boshlanadi." },
          why: { en: "Drink a lot of warm water. — verb first, then a lot of + adjective + noun.", ru: "Drink a lot of warm water. — сначала глагол, потом a lot of + прилагательное + существительное.", uz: "Drink a lot of warm water. — avval fe’l, keyin a lot of + sifat + ot." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-doctor-e11", kind: "listen", instr: LISTEN,
          say: "Take two tablets in the morning and one tablet in the evening.",
          prompt: "How many tablets in the evening?",
          options: ["One", "Two", "Three"], answer: 0,
          wrong: {
            1: { en: "Two tablets are for the morning.", ru: "Две таблетки — утром.", uz: "Ikkita tabletka — ertalab." },
            2: { en: "Three is the total for the day.", ru: "Три — это за весь день.", uz: "Uchta — butun kun uchun jami." },
          },
          hint: { en: "Listen after “in the morning and…”.", ru: "Слушайте после «in the morning and…».", uz: "“in the morning and…” dan keyin tinglang." },
          why: { en: "Two in the morning, one in the evening.", ru: "Две утром, одна вечером.", uz: "Ikkita ertalab, bitta kechqurun." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-doctor-e12", kind: "listen", instr: LISTEN,
          say: "What's the matter? — My ear hurts. — How long have you had the pain? — For five days.",
          prompt: "What hurts, and for how long?",
          options: ["His ear, for five days", "His eye, for five days", "His ear, for two days"], answer: 0,
          hint: { en: "Listen for the body part and the number.", ru: "Слушайте часть тела и число.", uz: "Tana a’zosi va sonni tinglang." },
          why: { en: "“My ear hurts.” — “For five days.”", ru: "«My ear hurts» — ухо. «For five days» — пять дней.", uz: "“My ear hurts” — quloq. “For five days” — besh kun." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-doctor-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which pieces of advice are correct English?",
          options: ["You should rest.", "You should to sleep more.", "You should drink warm tea.", "You shoulds eat fruit.", "You shouldn't go out today."], answer: [0, 2, 4],
          hint: { en: "should + verb: no to, no -s.", ru: "should + глагол: без to и без -s.", uz: "should + fe’l: to ham, -s ham yo‘q." },
          why: { en: "Correct: should rest, should drink, shouldn't go. Wrong: should to sleep, shoulds eat.", ru: "Верно: should rest, should drink, shouldn't go. Неверно: should to sleep, shoulds eat.", uz: "To‘g‘ri: should rest, should drink, shouldn't go. Xato: should to sleep, shoulds eat." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-doctor-e14", kind: "mc", instr: CHOOSE,
          prompt: "Your friend is ill. What do you say at the end of the phone call?",
          options: ["Get well soon!", "Enjoy your meal!", "Have a nice trip!"], answer: 0,
          hint: { en: "A wish for an ill person.", ru: "Пожелание больному.", uz: "Kasalga tilak." },
          why: { en: "Get well soon! = I hope you are better soon.", ru: "Get well soon! = Выздоравливай скорее!", uz: "Get well soon! = Tezroq tuzalib ket!" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-doctor-e15", kind: "dict", instr: DICT,
          say: "You should stay in bed and rest.",
          answer: ["You should stay in bed and rest."],
          hint: { en: "Seven words. should + verb.", ru: "Семь слов. should + глагол.", uz: "Yetti so‘z. should + fe’l." },
          why: { en: "You should stay in bed and rest. — the doctor's advice.", ru: "You should stay in bed and rest. — совет врача.", uz: "You should stay in bed and rest. — shifokor maslahati." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you are the patient. Listen to the doctor and read the patient's lines aloud. Then do it again with a different problem (a headache, a cough, a stomach ache).",
          ru: "Ролевая игра: вы — пациент. Слушайте врача и читайте вслух реплики пациента. Потом повторите с другой проблемой (головная боль, кашель, боль в животе).",
          uz: "Rolli o‘yin: siz — bemorsiz. Shifokorni tinglang va bemorning gaplarini ovoz chiqarib o‘qing. Keyin boshqa muammo bilan takrorlang (bosh og‘rig‘i, yo‘tal, qorin og‘rig‘i).",
        },
        lines: [
          { who: "Doctor", voice: "f", text: "Good afternoon. What's the matter?", tr: { ru: "Добрый день. На что жалуетесь?", uz: "Xayrli kun. Nima bezovta qilyapti?" } },
          { who: "Patient", voice: "m", text: "I've got a stomach ache and I feel sick.", tr: { ru: "У меня болит живот и тошнит.", uz: "Qornim og‘riyapti, ko‘nglim ham ayniyapti." } },
          { who: "Doctor", voice: "f", text: "How long have you had it?", tr: { ru: "Как давно?", uz: "Qachondan beri?" } },
          { who: "Patient", voice: "m", text: "For two days.", tr: { ru: "Уже два дня.", uz: "Ikki kundan beri." } },
          { who: "Doctor", voice: "f", text: "Take this medicine twice a day, after meals. You should drink a lot of water.", tr: { ru: "Принимайте это лекарство два раза в день после еды. Пейте много воды.", uz: "Bu dorini kuniga ikki marta, ovqatdan keyin iching. Ko‘p suv ichishingiz kerak." } },
          { who: "Patient", voice: "m", text: "Thank you, doctor.", tr: { ru: "Спасибо, доктор.", uz: "Rahmat, doktor." } },
          { who: "Doctor", voice: "f", text: "You're welcome. Get well soon!", tr: { ru: "Пожалуйста. Выздоравливайте!", uz: "Arzimaydi. Tezroq tuzalib keting!" } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write a short conversation at the doctor's (6–8 lines). The patient says what's wrong and for how long; the doctor gives medicine and advice with You should…",
          ru: "Напишите короткий диалог у врача (6–8 реплик). Пациент говорит, что с ним и как давно; врач даёт лекарство и советы с You should…",
          uz: "Shifokor qabulida qisqa suhbat yozing (6–8 qator). Bemor nima bo‘lganini va qachondan beri ekanini aytadi; shifokor dori va You should… bilan maslahat beradi.",
        },
        tips: [
          { en: "Answer How long…? with For + time.", ru: "На How long…? отвечайте For + срок.", uz: "How long…? ga For + muddat bilan javob bering." },
          { en: "should + verb: no to, no -s.", ru: "should + глагол: без to и без -s.", uz: "should + fe’l: to va -s siz." },
          { en: "Use once / twice / three times a day.", ru: "Используйте once / twice / three times a day.", uz: "once / twice / three times a day ni ishlating." },
        ],
        model: "Doctor: Hello. What's the matter? Patient: I've got a bad cough and a sore throat. Doctor: How long have you had it? Patient: For five days. Doctor: Take this medicine three times a day. You should drink warm tea and rest. Patient: Thank you, doctor.",
        modelTr: {
          ru: "Врач: Здравствуйте. На что жалуетесь? Пациент: У меня сильный кашель и болит горло. Врач: Как давно? Пациент: Пять дней. Врач: Принимайте это лекарство три раза в день. Пейте тёплый чай и отдыхайте. Пациент: Спасибо, доктор.",
          uz: "Shifokor: Assalomu alaykum. Nima bezovta qilyapti? Bemor: Qattiq yo‘talyapman, tomog‘im ham og‘riyapti. Shifokor: Qachondan beri? Bemor: Besh kundan beri. Shifokor: Bu dorini kuniga uch marta iching. Iliq choy ichib, dam olishingiz kerak. Bemor: Rahmat, doktor.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-doctor-q1", kind: "mc", instr: CHOOSE,
        prompt: "What's the ___? — I've got a headache.",
        options: ["matter", "time", "name"], answer: 0,
        hint: { en: "The doctor's first question.", ru: "Первый вопрос врача.", uz: "Shifokorning birinchi savoli." },
        why: { en: "What's the matter? = What's wrong?", ru: "What's the matter? = Что с вами?", uz: "What's the matter? = Nima bo‘ldi?" },
      },
      {
        id: "a1-doctor-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "Take this medicine three ___ a day.",
        answer: ["times"],
        tr: { ru: "Принимайте это лекарство три раза в день.", uz: "Bu dorini kuniga uch marta iching." },
        hint: { en: "three + plural noun.", ru: "three + существительное во мн. ч.", uz: "three + ko‘plikdagi ot." },
        why: { en: "three times a day.", ru: "three times a day — три раза в день.", uz: "three times a day — kuniga uch marta." },
      },
      {
        id: "a1-doctor-q3", kind: "mc", instr: CHOOSE,
        prompt: "You should ___ a lot of water.",
        options: ["drink", "to drink", "drinking"], answer: 0,
        hint: { en: "should + base verb.", ru: "should + начальная форма.", uz: "should + bosh shakl." },
        why: { en: "should + verb, no to: You should drink a lot of water.", ru: "should + глагол без to: You should drink a lot of water.", uz: "should + to siz fe’l: You should drink a lot of water." },
      },
      {
        id: "a1-doctor-q4", kind: "order", instr: ORDER_Q,
        words: ["Where", "does", "it", "hurt?"],
        tr: { ru: "Где болит?", uz: "Qayeringiz og‘riyapti?" },
        hint: { en: "Where + does + it + verb?", ru: "Where + does + it + глагол?", uz: "Where + does + it + fe’l?" },
        why: { en: "Where does it hurt? — does + it, then hurt without -s.", ru: "Where does it hurt? — does + it, затем hurt без -s.", uz: "Where does it hurt? — does + it, keyin -s siz hurt." },
      },
      {
        id: "a1-doctor-q5", kind: "mc", instr: CHOOSE,
        prompt: "How long have you had a temperature? — …",
        options: ["For two days.", "Two days ago.", "In two days."], answer: 0,
        hint: { en: "How long? → For + time.", ru: "How long? → For + срок.", uz: "How long? → For + muddat." },
        why: { en: "How long…? is answered with For + time: For two days.", ru: "На How long…? отвечают For + срок: For two days.", uz: "How long…? ga For + muddat bilan javob beriladi: For two days." },
      },
    ],
  },
];
