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
          uz: "O‘zbekchada «Kelishingni xohlayman», ruschada «Я хочу, чтобы ты пришёл» deymiz. Ingliz tilida bu yerda that ishlatilmaydi. Tuzilishi: want + kishi + to + fe’l: I want you to come. My parents want me to study — Ota-onam o‘qishimni xohlashadi. I'd like you to meet my sister — Seni singlim bilan tanishtirmoqchiman. Kishi me, you, him, her, us, them olmoshlari bilan beriladi — I, he, she emas.",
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
  // @@NEXT
];
