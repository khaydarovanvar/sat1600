/* English Academy · unit a2-u9 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a2-cooking", level: "a2", unit: "a2-u9", title: "Cooking and recipes",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to name common cooking actions and kitchen things, and explain in simple steps how to make a dish like plov.",
      ru: "Вы сможете называть основные действия на кухне и кухонные предметы и простыми шагами объяснить, как приготовить блюдо — например, плов.",
      uz: "Siz oshxonadagi asosiy harakatlar va buyumlarni nomlay olasiz hamda osh kabi taomni qanday tayyorlashni oddiy qadamlar bilan tushuntira olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Cooking verbs: heat, cut, mix", ru: "Глаголы готовки: огонь, нож, миска", uz: "Pishirish fe’llari: olov, pichoq, kosa" },
        body: {
          en: "Learn cooking verbs in three groups. Heat: boil (in hot water), fry (in oil in a pan), bake (in the oven). Cutting: chop (into small pieces), slice (into thin flat pieces). Putting together: mix, add (put in more), pour (liquids: water, milk, oil). Always learn the verb with the food: boil eggs, fry onions, bake bread, slice tomatoes, pour milk.",
          ru: "Учите глаголы готовки тремя группами. Огонь: boil — варить (в кипящей воде), fry — жарить (в масле на сковороде), bake — печь (в духовке). Нож: chop — мелко резать, рубить, slice — резать тонкими ломтиками. Соединение: mix — смешивать, add — добавлять, pour — наливать (жидкости: вода, молоко, масло). Запоминайте глагол вместе с продуктом: boil eggs, fry onions, bake bread, slice tomatoes, pour milk.",
          uz: "Pishirish fe’llarini uch guruhda o‘rganing. Olov: boil — qaynatmoq (qaynoq suvda), fry — qovurmoq (tovada yog‘da), bake — pishirmoq (duxovkada yoki tandirda). Pichoq: chop — mayda to‘g‘ramoq, slice — yupqa tilimlamoq. Birlashtirish: mix — aralashtirmoq, add — qo‘shmoq, pour — quymoq (suyuqliklar: suv, sut, yog‘). Fe’lni mahsulot bilan birga yodlang: boil eggs, fry onions, bake bread, slice tomatoes, pour milk.",
        },
        rules: [
          { en: "Heat: boil (water, eggs, rice, noodles) · fry (meat, onions, eggs) · bake (bread, cakes, samsa).", ru: "Огонь: boil (вода, яйца, рис, лапша) · fry (мясо, лук, яйца) · bake (хлеб, торты, самса).", uz: "Olov: boil (suv, tuxum, guruch, lag‘mon) · fry (go‘sht, piyoz, tuxum) · bake (non, tort, somsa)." },
          { en: "Knife: chop = cut into small pieces · slice = cut into thin flat pieces. Cut something INTO pieces.", ru: "Нож: chop — мелко нарезать · slice — нарезать тонкими ломтиками. Резать на кусочки = cut INTO pieces.", uz: "Pichoq: chop — mayda to‘g‘ramoq · slice — yupqa tilimlamoq. Bo‘laklarga to‘g‘ramoq = cut INTO pieces." },
          { en: "Putting together: mix A and B · add salt · pour water INTO a pot.", ru: "Соединение: mix A and B — смешать · add salt — добавить соль · pour water INTO a pot — налить воду в кастрюлю.", uz: "Birlashtirish: mix A and B — aralashtirmoq · add salt — tuz qo‘shmoq · pour water INTO a pot — qozonga suv quymoq." },
          { en: "Recipes use the verb first, with no “you”: Chop the onions. Don’t stir the rice.", ru: "В рецептах глагол стоит первым, без “you”: Chop the onions. Don’t stir the rice.", uz: "Retseptlarda fe’l birinchi keladi, “you” ishlatilmaydi: Chop the onions. Don’t stir the rice." },
        ],
        pattern: "verb + the + food (+ into / in + the pot / pan / bowl)",
      },
      {
        t: "explain",
        head: { en: "In the kitchen: things and false friends", ru: "На кухне: предметы и ложные друзья", uz: "Oshxonada: buyumlar va “soxta do‘stlar”" },
        body: {
          en: "A pan is flat and you fry in it. A pot is deep and you boil soup or cook plov in it (a kazan is a big pot). You bake in an oven, mix in a bowl and cut with a knife. A recipe tells you how to cook a dish; the ingredients are the things you need. Be careful: a cook is a person who cooks, but a cooker is a machine (a stove). A receipt is the paper you get in a shop, not a recipe.",
          ru: "Pan — плоская сковорода, на ней жарят. Pot — глубокая кастрюля, в ней варят суп или готовят плов (казан — это big pot). В духовке (oven) пекут, в миске (bowl) смешивают, ножом (knife) режут. Recipe — рецепт блюда, ingredients — продукты, которые для него нужны. Осторожно: cook — повар (человек), а cooker — плита (прибор). Receipt — это чек из магазина, а не рецепт!",
          uz: "Pan — yassi tova, unda qovuriladi. Pot — chuqur qozon yoki kastryul, unda sho‘rva qaynatiladi yoki osh damlanadi (qozon — big pot). Duxovkada (oven) pishiriladi, kosada (bowl) aralashtiriladi, pichoq (knife) bilan to‘g‘raladi. Recipe — taom retsepti, ingredients — unga kerak bo‘lgan masalliqlar. Ehtiyot bo‘ling: cook — oshpaz (odam), cooker esa plita (asbob). Receipt — do‘kondan beriladigan chek, retsept emas!",
        },
        rules: [
          { en: "a cook = a person (My uncle is a great cook.) · a cooker = a stove.", ru: "a cook — повар, человек (My uncle is a great cook.) · a cooker — плита.", uz: "a cook — oshpaz, odam (My uncle is a great cook.) · a cooker — plita." },
          { en: "a recipe = instructions for a dish · a receipt = a shop paper with prices.", ru: "a recipe — рецепт блюда · a receipt — чек с ценами.", uz: "a recipe — taom retsepti · a receipt — narxlar yozilgan chek." },
          { en: "No “the” with meals: I'm cooking dinner. (NOT cooking the dinner)", ru: "Без “the” перед названиями приёмов пищи: I'm cooking dinner. (НЕ cooking the dinner)", uz: "Ovqatlanish nomlari oldidan “the” qo‘yilmaydi: I'm cooking dinner. (cooking the dinner — XATO)" },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "First, chop the onions and slice the carrots into thin strips.", tr: { ru: "Сначала мелко нарежьте лук и нарежьте морковь тонкой соломкой.", uz: "Avval piyozni mayda to‘g‘rang, sabzini esa yupqa qilib somoncha to‘g‘rang." }, hl: "chop" },
          {
            en: "Fry the meat in hot oil for five minutes.", tr: { ru: "Обжаривайте мясо в горячем масле пять минут.", uz: "Go‘shtni qaynoq yog‘da besh daqiqa qovuring." }, hl: "Fry",
            note: { en: "fry = in oil, in a pan or a kazan.", ru: "fry — в масле, на сковороде или в казане.", uz: "fry — yog‘da, tovada yoki qozonda." },
          },
          { en: "My grandmother bakes samsa in a tandir every Sunday.", tr: { ru: "Бабушка каждое воскресенье печёт самсу в тандыре.", uz: "Buvim har yakshanba tandirda somsa yopadi." }, hl: "bakes" },
          {
            en: "Boil the water before you add the noodles.", tr: { ru: "Вскипятите воду, прежде чем добавить лапшу.", uz: "Lag‘monni solishdan oldin suvni qaynating." }, hl: "Boil",
            note: { en: "boil = cook in very hot water (100°C).", ru: "boil — варить в кипящей воде (100°C).", uz: "boil — qaynoq suvda pishirmoq (100°C)." },
          },
          { en: "Mix the eggs, the sugar and the flour in a big bowl.", tr: { ru: "Смешайте яйца, сахар и муку в большой миске.", uz: "Tuxum, shakar va unni katta kosada aralashtiring." }, hl: "Mix" },
          { en: "Pour the hot water into the pot slowly.", tr: { ru: "Медленно налейте горячую воду в кастрюлю.", uz: "Qaynoq suvni qozonga sekin quying." }, hl: "Pour" },
          { en: "Add some salt and a little cumin.", tr: { ru: "Добавьте немного соли и чуть-чуть зиры.", uz: "Ozgina tuz va bir oz zira qo‘shing." }, hl: "Add" },
          { en: "Shurpa is a soup with meat, potatoes and carrots.", tr: { ru: "Шурпа — это суп с мясом, картофелем и морковью.", uz: "Sho‘rva — go‘sht, kartoshka va sabzili sho‘rva taom." }, hl: "soup" },
          { en: "Put the cake in the oven for forty minutes.", tr: { ru: "Поставьте торт в духовку на сорок минут.", uz: "Tortni qirq daqiqaga duxovkaga qo‘ying." }, hl: "oven" },
          {
            en: "Can you send me the recipe? I need the list of ingredients.", tr: { ru: "Можешь прислать мне рецепт? Мне нужен список продуктов.", uz: "Menga retseptni yubora olasanmi? Menga masalliqlar ro‘yxati kerak." }, hl: "recipe",
            note: { en: "recipe has three syllables: RES-i-pee.", ru: "В слове recipe три слога: RES-i-pee.", uz: "recipe so‘zi uch bo‘g‘indan iborat: RES-i-pee." },
          },
          { en: "My brother is a very good cook. His plov is the best.", tr: { ru: "Мой брат очень хорошо готовит. Его плов — лучший.", uz: "Akam juda yaxshi oshpaz. Uning oshi eng zo‘ri." }, hl: "cook" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "boil", ipa: "/bɔɪl/", pos: "verb", def: { en: "to cook something in very hot water", ru: "варить в кипящей воде; кипятить", uz: "qaynoq suvda pishirmoq; qaynatmoq" }, tr: { ru: "варить, кипятить", uz: "qaynatmoq" }, ex: "Boil the eggs for eight minutes.", exTr: { ru: "Варите яйца восемь минут.", uz: "Tuxumni sakkiz daqiqa qaynating." } },
          { w: "fry", ipa: "/fraɪ/", pos: "verb", def: { en: "to cook something in hot oil", ru: "готовить в горячем масле", uz: "qaynoq yog‘da pishirmoq" }, tr: { ru: "жарить", uz: "qovurmoq" }, ex: "We fry the onions until they are golden.", exTr: { ru: "Мы жарим лук до золотистого цвета.", uz: "Piyozni tillarang bo‘lguncha qovuramiz." } },
          { w: "bake", ipa: "/beɪk/", pos: "verb", def: { en: "to cook bread, cakes etc. in an oven", ru: "готовить хлеб, пироги и т. п. в духовке", uz: "non, tort va h.k.ni duxovka yoki tandirda pishirmoq" }, tr: { ru: "печь", uz: "pishirmoq, yopmoq" }, ex: "She bakes bread at the weekend.", exTr: { ru: "Она печёт хлеб по выходным.", uz: "U dam olish kunlari non yopadi." } },
          { w: "chop", ipa: "/tʃɒp/", pos: "verb", def: { en: "to cut into small pieces", ru: "резать на мелкие кусочки", uz: "mayda bo‘laklarga to‘g‘ramoq" }, tr: { ru: "мелко резать, рубить", uz: "mayda to‘g‘ramoq" }, ex: "Chop the garlic and the herbs.", exTr: { ru: "Мелко нарежьте чеснок и зелень.", uz: "Sarimsoq va ko‘katlarni mayda to‘g‘rang." } },
          { w: "slice", ipa: "/slaɪs/", pos: "verb", def: { en: "to cut into thin flat pieces", ru: "резать тонкими плоскими ломтиками", uz: "yupqa yassi tilimlarga kesmoq" }, tr: { ru: "резать ломтиками", uz: "tilimlamoq" }, ex: "Slice the tomatoes for the salad.", exTr: { ru: "Нарежьте помидоры ломтиками для салата.", uz: "Salat uchun pomidorni tilimlang." } },
          { w: "mix", ipa: "/mɪks/", pos: "verb", def: { en: "to put things together and stir them", ru: "соединить продукты и перемешать", uz: "narsalarni birga qo‘shib aralashtirmoq" }, tr: { ru: "смешивать", uz: "aralashtirmoq" }, ex: "Mix the flour and the water.", exTr: { ru: "Смешайте муку и воду.", uz: "Un va suvni aralashtiring." } },
          { w: "pour", ipa: "/pɔː/", pos: "verb", def: { en: "to make a liquid flow into something", ru: "наливать жидкость во что-то", uz: "suyuqlikni biror narsaga quymoq" }, tr: { ru: "наливать", uz: "quymoq" }, ex: "Pour the milk into a glass.", exTr: { ru: "Налейте молоко в стакан.", uz: "Sutni stakanga quying." } },
          { w: "add", ipa: "/æd/", pos: "verb", def: { en: "to put one more thing in", ru: "положить ещё что-то; добавить", uz: "yana biror narsani solmoq" }, tr: { ru: "добавлять", uz: "qo‘shmoq" }, ex: "Add the rice and cook for twenty minutes.", exTr: { ru: "Добавьте рис и готовьте двадцать минут.", uz: "Guruchni qo‘shing va yigirma daqiqa pishiring." } },
          { w: "oven", ipa: "/ˈʌv.ən/", pos: "noun", def: { en: "a hot box in a kitchen for baking", ru: "духовка: горячий шкаф для выпечки", uz: "duxovka: pishirish uchun issiq quti" }, tr: { ru: "духовка", uz: "duxovka" }, ex: "The cake is in the oven.", exTr: { ru: "Торт в духовке.", uz: "Tort duxovkada." } },
          { w: "pan", ipa: "/pæn/", pos: "noun", def: { en: "a flat metal dish for frying", ru: "плоская посуда для жарки", uz: "qovurish uchun yassi idish" }, tr: { ru: "сковорода", uz: "tova" }, ex: "Heat some oil in a pan.", exTr: { ru: "Разогрейте немного масла на сковороде.", uz: "Tovada ozgina yog‘ qizdiring." } },
          { w: "pot", ipa: "/pɒt/", pos: "noun", def: { en: "a deep round dish for soup, rice etc.", ru: "глубокая посуда для супа, риса и т. п.", uz: "sho‘rva, guruch va h.k. uchun chuqur idish" }, tr: { ru: "кастрюля, котёл", uz: "qozon, kastryul" }, ex: "We cook plov in a big pot.", exTr: { ru: "Мы готовим плов в большом котле.", uz: "Biz oshni katta qozonda damlaymiz." } },
          { w: "bowl", ipa: "/bəʊl/", pos: "noun", def: { en: "a deep round dish for mixing or eating", ru: "глубокая миска для смешивания или еды", uz: "aralashtirish yoki ovqatlanish uchun chuqur idish" }, tr: { ru: "миска", uz: "kosa" }, ex: "I eat my soup from a bowl.", exTr: { ru: "Я ем суп из миски.", uz: "Men sho‘rvani kosadan ichaman." } },
          { w: "recipe", ipa: "/ˈres.ɪ.pi/", pos: "noun", def: { en: "instructions for cooking a dish", ru: "инструкция, как приготовить блюдо", uz: "taomni tayyorlash bo‘yicha ko‘rsatma" }, tr: { ru: "рецепт", uz: "retsept" }, ex: "This is my mum's recipe for lagman.", exTr: { ru: "Это мамин рецепт лагмана.", uz: "Bu onamning lag‘mon retsepti." } },
          { w: "ingredient", ipa: "/ɪnˈɡriː.di.ənt/", pos: "noun", def: { en: "one of the foods you need for a dish", ru: "один из продуктов для блюда", uz: "taom uchun kerak bo‘lgan mahsulotlardan biri" }, tr: { ru: "ингредиент, продукт", uz: "masalliq" }, ex: "Rice, meat and carrots are the main ingredients of plov.", exTr: { ru: "Рис, мясо и морковь — главные продукты для плова.", uz: "Guruch, go‘sht va sabzi — oshning asosiy masalliqlari." } },
          { w: "cook", ipa: "/kʊk/", pos: "noun / verb", def: { en: "a person who cooks; to make food hot and ready to eat", ru: "повар; готовить еду", uz: "oshpaz; ovqat pishirmoq" }, tr: { ru: "повар; готовить", uz: "oshpaz; pishirmoq" }, ex: "Aziz is a good cook. He cooks every evening.", exTr: { ru: "Азиз хорошо готовит. Он готовит каждый вечер.", uz: "Aziz yaxshi oshpaz. U har kuni kechqurun ovqat pishiradi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Tom", voice: "m", text: "Madina, can you teach me to cook plov? I love it!", tr: { ru: "Мадина, научишь меня готовить плов? Я его обожаю!", uz: "Madina, menga osh damlashni o‘rgatasanmi? Men uni juda yaxshi ko‘raman!" } },
          { who: "Madina", voice: "f", text: "Sure. First, chop two onions and cut the carrots into long, thin strips.", tr: { ru: "Конечно. Сначала мелко нарежь две луковицы, а морковь — длинной тонкой соломкой.", uz: "Albatta. Avval ikkita piyozni mayda to‘g‘ra, sabzini esa uzun, ingichka somoncha qilib to‘g‘ra." } },
          { who: "Tom", voice: "m", text: "OK. Do I boil the meat?", tr: { ru: "Хорошо. Мясо варить?", uz: "Xo‘p. Go‘shtni qaynatamanmi?" } },
          { who: "Madina", voice: "f", text: "No, you fry it in hot oil with the onions. Then add the carrots.", tr: { ru: "Нет, его жарят в горячем масле с луком. Потом добавь морковь.", uz: "Yo‘q, uni piyoz bilan qaynoq yog‘da qovurasan. Keyin sabzini qo‘sh." } },
          { who: "Tom", voice: "m", text: "In a frying pan?", tr: { ru: "На сковороде?", uz: "Tovadami?" } },
          { who: "Madina", voice: "f", text: "No, in a big pot. We call it a kazan. After that, pour in some hot water and add salt and cumin.", tr: { ru: "Нет, в большом котле. Мы называем его казан. Потом налей горячей воды и добавь соль и зиру.", uz: "Yo‘q, katta qozonda. Keyin ozgina qaynoq suv quy, tuz va zira qo‘sh." } },
          { who: "Tom", voice: "m", text: "And the rice?", tr: { ru: "А рис?", uz: "Guruch-chi?" } },
          { who: "Madina", voice: "f", text: "Wash it well and put it on top. Don't mix it! Close the lid and wait. You're going to be a great cook!", tr: { ru: "Хорошо промой его и положи сверху. Не перемешивай! Закрой крышку и жди. Ты будешь отличным поваром!", uz: "Yaxshilab yuv va ustiga sol. Aralashtirma! Qopqog‘ini yop va kut. Sen zo‘r oshpaz bo‘lasan!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "My mother is a very good cooker.", right: "My mother is a very good cook.",
            why: { en: "A cook is a person. A cooker is a machine for cooking (a stove).", ru: "Cook — это человек, повар. Cooker — это плита.", uz: "Cook — odam, oshpaz. Cooker esa plita (asbob)." },
          },
          {
            wrong: "Can you give me the receipt for this cake?", right: "Can you give me the recipe for this cake?",
            why: { en: "recipe = how to cook. receipt = the paper with prices from a shop. Russian «рецепт» is recipe.", ru: "recipe — рецепт блюда. receipt — чек из магазина. Русское «рецепт» — это recipe.", uz: "recipe — taom retsepti. receipt — do‘kondagi chek. O‘zbekcha “retsept” — recipe." },
          },
          {
            wrong: "Cut the carrots on small pieces.", right: "Cut the carrots into small pieces.",
            why: { en: "In English we cut something INTO pieces, not “on” (from Russian «на кусочки»).", ru: "По-английски режут INTO pieces, а не on (калька с «на кусочки»).", uz: "Inglizchada INTO pieces deyiladi, “on” emas (o‘zbekcha “bo‘laklarga” → into)." },
          },
          {
            wrong: "Boil the onions in hot oil.", right: "Fry the onions in hot oil.",
            why: { en: "boil = in water; fry = in oil. Uzbek “pishirmoq” can mean both, but English has two different verbs.", ru: "boil — в воде, fry — в масле. В русском «готовить» общее слово, а в английском глаголы разные.", uz: "boil — suvda, fry — yog‘da. O‘zbekcha “pishirmoq” ikkalasini ham bildiradi, inglizchada esa ikki xil fe’l bor." },
          },
          {
            wrong: "I am cooking the dinner now.", right: "I am cooking dinner now.",
            why: { en: "No the before breakfast, lunch and dinner in general.", ru: "Перед breakfast, lunch, dinner в общем смысле артикль the не ставится.", uz: "breakfast, lunch, dinner oldidan umumiy ma’noda the qo‘yilmaydi." },
          },
          {
            wrong: "Put the salt and mix.", right: "Add some salt and mix.",
            why: { en: "For a little more of something in a dish, say add (or put some salt in).", ru: "Когда что-то добавляют в блюдо, говорят add (или put some salt in).", uz: "Taomga biror narsa qo‘shilganda add deyiladi (yoki put some salt in)." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-cooking-e1", kind: "match",
          instr: { en: "Match the verb with its meaning.", ru: "Соедините глагол с его значением.", uz: "Fe’lni uning ma’nosi bilan moslang." },
          pairs: [
            { en: "boil", m: { en: "cook in very hot water", ru: "варить в кипящей воде", uz: "qaynoq suvda pishirmoq" } },
            { en: "fry", m: { en: "cook in hot oil", ru: "жарить в масле", uz: "yog‘da qovurmoq" } },
            { en: "bake", m: { en: "cook in an oven", ru: "печь в духовке", uz: "duxovkada pishirmoq" } },
            { en: "chop", m: { en: "cut into small pieces", ru: "мелко нарезать", uz: "mayda to‘g‘ramoq" } },
            { en: "pour", m: { en: "make a liquid go into something", ru: "наливать жидкость", uz: "suyuqlik quymoq" } },
          ],
          hint: { en: "Think: water, oil, oven, knife, jug.", ru: "Подумайте: вода, масло, духовка, нож, кувшин.", uz: "O‘ylang: suv, yog‘, duxovka, pichoq, ko‘za." },
          why: { en: "boil = water · fry = oil · bake = oven · chop = small pieces · pour = liquids.", ru: "boil — вода · fry — масло · bake — духовка · chop — мелкие кусочки · pour — жидкости.", uz: "boil — suv · fry — yog‘ · bake — duxovka · chop — mayda bo‘laklar · pour — suyuqliklar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cooking-e2", kind: "mc", instr: CHOOSE,
          prompt: "You make a birthday cake in the ___.",
          options: ["pan", "oven", "bowl"], answer: 1,
          wrong: {
            0: { en: "A pan is for frying, not for cakes.", ru: "На сковороде жарят, а не пекут торты.", uz: "Tovada qovuriladi, tort pishirilmaydi." },
            2: { en: "You mix the cake in a bowl, but you bake it somewhere hot.", ru: "В миске тесто смешивают, а печь нужно в горячем месте.", uz: "Kosada xamir aralashtiriladi, lekin issiq joyda pishiriladi." },
          },
          hint: { en: "Cakes are baked.", ru: "Торты пекут (bake).", uz: "Tort pishiriladi (bake)." },
          why: { en: "We bake cakes in the oven.", ru: "Торты пекут в духовке — in the oven.", uz: "Tort duxovkada pishiriladi — in the oven." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cooking-e3", kind: "fill",
          instr: { en: "Write the cooking verb.", ru: "Впишите глагол готовки.", uz: "Pishirish fe’lini yozing." },
          prompt: "___ the eggs in hot water for ten minutes.",
          answer: ["boil"],
          tr: { ru: "Варите яйца в кипящей воде десять минут.", uz: "Tuxumni qaynoq suvda o‘n daqiqa qaynating." },
          hint: { en: "Water + heat.", ru: "Вода + огонь.", uz: "Suv + olov." },
          why: { en: "Cooking in hot water = boil: Boil the eggs.", ru: "Готовить в кипящей воде — boil: Boil the eggs.", uz: "Qaynoq suvda pishirish — boil: Boil the eggs." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cooking-e4", kind: "mc", instr: CHOOSE,
          prompt: "You cut the bread into thin, flat pieces for sandwiches. You ___ it.",
          options: ["slice", "pour", "boil", "mix"], answer: 0,
          hint: { en: "Thin, flat pieces.", ru: "Тонкие плоские куски.", uz: "Yupqa, yassi bo‘laklar." },
          why: { en: "slice = cut into thin flat pieces: slice the bread.", ru: "slice — резать тонкими ломтиками: slice the bread.", uz: "slice — yupqa tilimlamoq: slice the bread." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cooking-e5", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which of these do people usually BAKE?",
          options: ["bread", "a cake", "samsa", "tea", "soup"], answer: [0, 1, 2],
          hint: { en: "What goes into an oven or a tandir?", ru: "Что ставят в духовку или тандыр?", uz: "Duxovka yoki tandirga nima qo‘yiladi?" },
          why: { en: "We bake bread, cakes and samsa. We make tea with boiling water, and we cook (boil) soup in a pot.", ru: "Пекут хлеб, торты и самсу. Чай заваривают кипятком, а суп варят в кастрюле.", uz: "Non, tort va somsa pishiriladi (bake). Choy qaynoq suv bilan damlanadi, sho‘rva esa qozonda qaynatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cooking-e6", kind: "fix", instr: FIX,
          sentence: "My father is a very good cooker.", at: 6, answer: ["cook"],
          hint: { en: "Is it a person or a machine?", ru: "Это человек или прибор?", uz: "Bu odammi yoki asbobmi?" },
          why: { en: "A person who cooks is a cook. A cooker is a stove.", ru: "Человек, который готовит, — cook. Cooker — это плита.", uz: "Ovqat pishiradigan odam — cook. Cooker — plita." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cooking-e7", kind: "fill",
          instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushib qolgan predlogni yozing." },
          prompt: "Cut the potatoes ___ small pieces.",
          answer: ["into", "in"],
          tr: { ru: "Нарежьте картофель на мелкие кусочки.", uz: "Kartoshkani mayda bo‘laklarga to‘g‘rang." },
          hint: { en: "Not “on”.", ru: "Не on.", uz: "on emas." },
          why: { en: "We cut food into pieces (also possible: in pieces).", ru: "Режут into pieces (можно и in pieces), но не on.", uz: "into pieces deyiladi (in pieces ham mumkin), on emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cooking-e8", kind: "mc", instr: CHOOSE,
          prompt: "Can you give me the ___ for this soup? I want to cook it at home.",
          options: ["receipt", "recipe", "menu"], answer: 1,
          wrong: {
            0: { en: "A receipt is the paper with prices from a shop. False friend!", ru: "Receipt — это чек из магазина. Ложный друг!", uz: "Receipt — do‘kondagi chek. Soxta do‘st!" },
            2: { en: "A menu is the list of dishes in a café, not the cooking instructions.", ru: "Menu — список блюд в кафе, а не инструкция.", uz: "Menu — kafedagi taomlar ro‘yxati, ko‘rsatma emas." },
          },
          hint: { en: "Instructions for cooking a dish.", ru: "Инструкция, как приготовить блюдо.", uz: "Taomni tayyorlash bo‘yicha ko‘rsatma." },
          why: { en: "recipe = instructions for cooking: the recipe for this soup.", ru: "recipe — рецепт: the recipe for this soup.", uz: "recipe — retsept: the recipe for this soup." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cooking-e9", kind: "order", instr: ORDER_Q,
          words: ["What", "do", "you", "need", "for", "plov?"],
          tr: { ru: "Что нужно для плова?", uz: "Osh uchun nima kerak?" },
          hint: { en: "Question word + do + you + verb.", ru: "Вопросительное слово + do + you + глагол.", uz: "So‘roq so‘z + do + you + fe’l." },
          why: { en: "Wh-question in the present simple: What do you need for plov?", ru: "Специальный вопрос в Present Simple: What do you need for plov?", uz: "Present Simple’da maxsus so‘roq gap: What do you need for plov?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cooking-e10", kind: "listen", instr: LISTEN,
          say: "For lagman you need noodles, meat, peppers and tomatoes. Boil the noodles, and fry the meat with the vegetables.",
          prompt: "What do you boil?",
          options: ["the noodles", "the meat", "the tomatoes"], answer: 0,
          wrong: {
            1: { en: "You fry the meat, you don't boil it here.", ru: "Мясо здесь жарят, а не варят.", uz: "Bu yerda go‘sht qovuriladi, qaynatilmaydi." },
          },
          hint: { en: "Listen for the word boil.", ru: "Слушайте слово boil.", uz: "boil so‘zini tinglang." },
          why: { en: "Boil the noodles, and fry the meat with the vegetables.", ru: "Лапшу варят (boil), а мясо с овощами жарят (fry).", uz: "Lag‘mon qaynatiladi (boil), go‘sht sabzavotlar bilan qovuriladi (fry)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cooking-e11", kind: "listen", instr: LISTEN,
          say: "Don't put the cake in the oven yet. First, mix the eggs and the sugar in a big bowl.",
          prompt: "What must you do first?",
          options: ["put the cake in the oven", "mix the eggs and the sugar", "wash the bowl"], answer: 1,
          hint: { en: "Listen for First.", ru: "Слушайте слово First.", uz: "First so‘zini tinglang." },
          why: { en: "“Don't put it in the oven yet. First, mix the eggs and the sugar.”", ru: "«Пока не ставьте в духовку. Сначала смешайте яйца и сахар.»", uz: "“Hali duxovkaga qo‘ymang. Avval tuxum va shakarni aralashtiring.”" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cooking-e12", kind: "dict", instr: DICT,
          say: "Pour the milk into a bowl.",
          answer: ["Pour the milk into a bowl."],
          hint: { en: "Six words. pour sounds like “paw”.", ru: "Шесть слов. pour звучит как «по:».", uz: "Olti so‘z. pour “po:” deb o‘qiladi." },
          why: { en: "Pour the milk into a bowl. — pour is for liquids, into shows where.", ru: "Pour the milk into a bowl. — pour для жидкостей, into показывает куда.", uz: "Pour the milk into a bowl. — pour suyuqliklar uchun, into qayerga ekanini ko‘rsatadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cooking-e13", kind: "mc", instr: CHOOSE,
          prompt: "We cook plov in a kazan. A kazan is a big, deep ___.",
          options: ["pot", "oven", "knife"], answer: 0,
          hint: { en: "Deep and round, for soup and rice.", ru: "Глубокая и круглая посуда для супа и риса.", uz: "Sho‘rva va guruch uchun chuqur, dumaloq idish." },
          why: { en: "A pot is deep; a kazan is a big pot.", ru: "Pot — глубокая посуда; казан — большой pot.", uz: "Pot — chuqur idish; qozon — katta pot." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cooking-e14", kind: "fill",
          instr: { en: "Write the verb that means “put in more”.", ru: "Впишите глагол со значением «положить ещё».", uz: "“Yana solmoq” ma’nosidagi fe’lni yozing." },
          prompt: "Taste the soup. Then ___ some salt and pepper if you like.",
          answer: ["add"],
          tr: { ru: "Попробуйте суп. Потом, если хотите, добавьте соль и перец.", uz: "Sho‘rvani tatib ko‘ring. Keyin xohlasangiz, tuz va murch qo‘shing." },
          hint: { en: "Three letters.", ru: "Три буквы.", uz: "Uch harf." },
          why: { en: "add = put more in: add some salt and pepper.", ru: "add — добавить: add some salt and pepper.", uz: "add — qo‘shmoq: add some salt and pepper." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cooking-e15", kind: "fix", instr: FIX,
          sentence: "First, boil the onions in a pan with hot oil.", at: 1, answer: ["fry"],
          hint: { en: "Hot oil, not water.", ru: "Горячее масло, а не вода.", uz: "Qaynoq yog‘, suv emas." },
          why: { en: "In oil we fry: First, fry the onions in a pan with hot oil.", ru: "В масле жарят: First, fry the onions in a pan with hot oil.", uz: "Yog‘da qovuriladi: First, fry the onions in a pan with hot oil." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat the steps for plov. Then say the steps for a dish from your family, using the same verbs.",
          ru: "Послушайте и повторите шаги приготовления плова. Потом расскажите, как готовят блюдо в вашей семье, теми же глаголами.",
          uz: "Osh tayyorlash qadamlarini tinglang va takrorlang. Keyin xuddi shu fe’llar bilan oilangizdagi biror taomni qanday tayyorlashni ayting.",
        },
        lines: [
          { voice: "f", text: "First, chop the onions and slice the carrots.", tr: { ru: "Сначала нарежьте лук и морковь.", uz: "Avval piyoz va sabzini to‘g‘rang." } },
          { voice: "m", text: "Heat the oil and fry the meat.", tr: { ru: "Разогрейте масло и обжарьте мясо.", uz: "Yog‘ni qizdiring va go‘shtni qovuring." } },
          { voice: "f2", text: "Add the carrots, salt and cumin.", tr: { ru: "Добавьте морковь, соль и зиру.", uz: "Sabzi, tuz va zira qo‘shing." } },
          { voice: "m2", text: "Pour in the hot water and add the rice.", tr: { ru: "Налейте горячую воду и добавьте рис.", uz: "Qaynoq suv quying va guruchni soling." } },
          { voice: "f", text: "Don't mix it. Close the lid and wait.", tr: { ru: "Не перемешивайте. Закройте крышку и ждите.", uz: "Aralashtirmang. Qopqog‘ini yoping va kuting." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write how to make a simple dish (fried eggs, a salad, tea, a sandwich…). Use at least five verbs from the lesson and the words first, then and finally.",
          ru: "Напишите, как приготовить простое блюдо (яичницу, салат, чай, бутерброд…). Используйте минимум пять глаголов из урока и слова first, then и finally.",
          uz: "Oddiy taomni (quymoq, salat, choy, buterbrod…) qanday tayyorlashni yozing. Darsdagi kamida beshta fe’ldan hamda first, then va finally so‘zlaridan foydalaning.",
        },
        tips: [
          { en: "Start each step with a verb: Chop…, Add…, Fry…", ru: "Начинайте каждый шаг с глагола: Chop…, Add…, Fry…", uz: "Har bir qadamni fe’l bilan boshlang: Chop…, Add…, Fry…" },
          { en: "Say what you use: in a pan, in a bowl, in the oven.", ru: "Скажите, в чём: in a pan, in a bowl, in the oven.", uz: "Nimada ekanini ayting: in a pan, in a bowl, in the oven." },
        ],
        model: "Here is how I make a fresh tomato and cucumber salad. First, wash two tomatoes and one cucumber. Then slice them and put them in a big bowl. Chop one small onion and some green herbs and add them too. After that, pour a little oil over the vegetables and add salt and pepper. Finally, mix everything well and serve it with hot bread.",
        modelTr: {
          ru: "Вот как я делаю свежий салат из помидоров и огурцов. Сначала помойте два помидора и один огурец. Потом нарежьте их ломтиками и положите в большую миску. Мелко нарежьте одну маленькую луковицу и немного зелени и тоже добавьте. После этого полейте овощи небольшим количеством масла, добавьте соль и перец. Наконец, хорошо всё перемешайте и подавайте с горячим хлебом.",
          uz: "Men yangi pomidor va bodring salatini shunday tayyorlayman. Avval ikkita pomidor va bitta bodringni yuving. Keyin ularni tilimlang va katta kosaga soling. Bitta kichik piyoz va ozgina ko‘katni mayda to‘g‘rab, ularni ham qo‘shing. Shundan so‘ng sabzavotlar ustiga ozgina yog‘ quying, tuz va murch qo‘shing. Nihoyat, hammasini yaxshilab aralashtiring va issiq non bilan torting.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-cooking-q1", kind: "mc", instr: CHOOSE,
        prompt: "Heat some oil in a pan and ___ the chicken.",
        options: ["boil", "fry", "bake"], answer: 1,
        hint: { en: "Oil + pan.", ru: "Масло + сковорода.", uz: "Yog‘ + tova." },
        why: { en: "In oil, in a pan, we fry: fry the chicken.", ru: "В масле на сковороде жарят: fry the chicken.", uz: "Tovada yog‘da qovuriladi: fry the chicken." },
      },
      {
        id: "a2-cooking-q2", kind: "fill",
        instr: { en: "Write the cooking verb.", ru: "Впишите глагол готовки.", uz: "Pishirish fe’lini yozing." },
        prompt: "My aunt is going to ___ a big chocolate cake in the oven.",
        answer: ["bake"],
        tr: { ru: "Моя тётя собирается испечь большой шоколадный торт в духовке.", uz: "Xolam duxovkada katta shokoladli tort pishirmoqchi." },
        hint: { en: "Oven + cake.", ru: "Духовка + торт.", uz: "Duxovka + tort." },
        why: { en: "Cakes and bread are baked: bake a cake.", ru: "Торты и хлеб пекут: bake a cake.", uz: "Tort va non bake qilinadi: bake a cake." },
      },
      {
        id: "a2-cooking-q3", kind: "fix", instr: FIX,
        sentence: "Can I have the receipt for your samsa? It's delicious!", at: 4, answer: ["recipe"],
        hint: { en: "Cooking instructions, not a shop paper.", ru: "Инструкция для готовки, а не чек.", uz: "Pishirish ko‘rsatmasi, chek emas." },
        why: { en: "Instructions for a dish = recipe. receipt = a paper from a shop.", ru: "Рецепт блюда — recipe. receipt — чек.", uz: "Taom retsepti — recipe. receipt — chek." },
      },
      {
        id: "a2-cooking-q4", kind: "order", instr: ORDER_Q,
        words: ["How", "do", "you", "make", "samsa?"],
        tr: { ru: "Как делают самсу?", uz: "Somsa qanday tayyorlanadi?" },
        hint: { en: "How + do + you + verb?", ru: "How + do + you + глагол?", uz: "How + do + you + fe’l?" },
        why: { en: "How do you make samsa? — a wh-question with do.", ru: "How do you make samsa? — специальный вопрос с do.", uz: "How do you make samsa? — do bilan maxsus so‘roq gap." },
      },
      {
        id: "a2-cooking-q5", kind: "mc", instr: CHOOSE,
        prompt: "Rice, meat, carrots and onions are the ___ for plov.",
        options: ["ingredients", "cookers", "ovens"], answer: 0,
        hint: { en: "The foods you need for a dish.", ru: "Продукты, нужные для блюда.", uz: "Taom uchun kerakli mahsulotlar." },
        why: { en: "The foods you need for a dish are its ingredients.", ru: "Продукты для блюда — ingredients.", uz: "Taom uchun kerakli mahsulotlar — ingredients." },
      },
    ],
  },
  {
    id: "a2-quant", level: "a2", unit: "a2-u9", title: "a lot of, a few, a little",
    mins: 20, skills: ["grammar", "vocabulary", "speaking"],
    goal: {
      en: "You will be able to talk about quantities of food with a lot of, many, much, a few, a little, too much, too many and not enough, and ask How much…? and How many…?",
      ru: "Вы сможете говорить о количестве продуктов с помощью a lot of, many, much, a few, a little, too much, too many и not enough и задавать вопросы How much…? и How many…?",
      uz: "Siz a lot of, many, much, a few, a little, too much, too many va not enough yordamida oziq-ovqat miqdori haqida gapira olasiz hamda How much…? va How many…? savollarini bera olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Countable or uncountable? Many, much, a lot of", ru: "Исчисляемое или нет? Many, much, a lot of", uz: "Sanaladimi yoki yo‘qmi? Many, much, a lot of" },
        body: {
          en: "Remember: countable nouns have a plural (one egg, two eggs). Uncountable nouns have no plural (rice, milk, salt, sugar, bread, money). With plural countable nouns use many and a few. With uncountable nouns use much and a little. A lot of and lots of work with both. In positive sentences, a lot of sounds more natural than much or many; much and many are most common in questions and negatives.",
          ru: "Повторим: у исчисляемых существительных есть множественное число (one egg, two eggs). У неисчисляемых его нет (rice, milk, salt, sugar, bread, money). С исчисляемыми во множественном числе используйте many и a few, с неисчисляемыми — much и a little. A lot of и lots of подходят для обоих. В утвердительных предложениях естественнее звучит a lot of, а much и many чаще встречаются в вопросах и отрицаниях.",
          uz: "Eslaylik: sanaladigan otlarning ko‘plik shakli bor (one egg, two eggs). Sanalmaydigan otlarda ko‘plik yo‘q (rice, milk, salt, sugar, bread, money). Ko‘plikdagi sanaladigan otlar bilan many va a few, sanalmaydigan otlar bilan much va a little ishlatiladi. A lot of va lots of ikkalasi bilan ham keladi. Bo‘lishli gapda a lot of tabiiyroq eshitiladi, much va many esa ko‘proq so‘roq va inkor gaplarda ishlatiladi.",
        },
        rules: [
          { en: "Countable (plural): many, a few, How many…? — How many eggs? I've got a few tomatoes.", ru: "Исчисляемые (мн. ч.): many, a few, How many…? — How many eggs? I've got a few tomatoes.", uz: "Sanaladigan (ko‘plik): many, a few, How many…? — How many eggs? I've got a few tomatoes." },
          { en: "Uncountable: much, a little, How much…? — How much milk? Add a little salt.", ru: "Неисчисляемые: much, a little, How much…? — How much milk? Add a little salt.", uz: "Sanalmaydigan: much, a little, How much…? — How much milk? Add a little salt." },
          { en: "Both: a lot of / lots of — a lot of apples, lots of water.", ru: "Оба типа: a lot of / lots of — a lot of apples, lots of water.", uz: "Ikkalasi bilan: a lot of / lots of — a lot of apples, lots of water." },
          { en: "Positive sentence: We've got a lot of rice. (Not natural: We've got much rice.) Negative / question: We haven't got much rice. Is there much rice?", ru: "Утверждение: We've got a lot of rice. (Неестественно: We've got much rice.) Отрицание / вопрос: We haven't got much rice. Is there much rice?", uz: "Bo‘lishli gap: We've got a lot of rice. (We've got much rice — g‘ayritabiiy.) Inkor / so‘roq: We haven't got much rice. Is there much rice?" },
        ],
        pattern: "many / a few + plural noun · much / a little + uncountable noun · a lot of / lots of + both",
      },
      {
        t: "explain",
        head: { en: "Too much, too many, not enough — and a few vs few", ru: "Too much, too many, not enough — и a few или few", uz: "Too much, too many, not enough — va a few yoki few" },
        body: {
          en: "Too much / too many = more than is good: it is a problem. Use too much with uncountable nouns and too many with plural nouns. Not enough = less than you need. Enough goes BEFORE a noun (enough eggs) but AFTER an adjective (hot enough). A note on a few and few: a few / a little are positive (some, a small number). Few / little without a are negative (almost none, not as many as you want).",
          ru: "Too much / too many — больше, чем нужно: это проблема. Too much — с неисчисляемыми, too many — с исчисляемыми во мн. ч. Not enough — меньше, чем нужно. Enough ставится ПЕРЕД существительным (enough eggs), но ПОСЛЕ прилагательного (hot enough). Заметка про a few и few: a few / a little — положительный смысл (несколько, немного — и это хорошо). Few / little без a — отрицательный смысл (почти нет, мало).",
          uz: "Too much / too many — keragidan ortiq: bu muammo. Too much sanalmaydigan otlar bilan, too many ko‘plikdagi sanaladigan otlar bilan keladi. Not enough — keragidan kam. Enough otdan OLDIN (enough eggs), lekin sifatdan KEYIN keladi (hot enough). A few va few haqida: a few / a little — ijobiy ma’no (bir nechta, ozgina — va bu yaxshi). A siz few / little — salbiy ma’no (deyarli yo‘q, juda kam).",
        },
        rules: [
          { en: "too much + uncountable: too much sugar · too many + plural: too many people.", ru: "too much + неисчисляемое: too much sugar · too many + мн. ч.: too many people.", uz: "too much + sanalmaydigan: too much sugar · too many + ko‘plik: too many people." },
          { en: "not enough + noun: There aren't enough chairs. · adjective + enough: The soup isn't hot enough.", ru: "not enough + существительное: There aren't enough chairs. · прилагательное + enough: The soup isn't hot enough.", uz: "not enough + ot: There aren't enough chairs. · sifat + enough: The soup isn't hot enough." },
          { en: "a few friends = some friends (good) · few friends = almost no friends (sad).", ru: "a few friends — несколько друзей (хорошо) · few friends — мало друзей (грустно).", uz: "a few friends — bir nechta do‘st (yaxshi) · few friends — do‘st deyarli yo‘q (achinarli)." },
          { en: "Not with a noun: “a lot” alone goes at the end: I eat a lot. But: I eat a lot of fruit.", ru: "“a lot” без of — только в конце: I eat a lot. С существительным — a lot of: I eat a lot of fruit.", uz: "of siz “a lot” faqat oxirida keladi: I eat a lot. Ot bilan — a lot of: I eat a lot of fruit." },
        ],
        pattern: "too much salt · too many eggs · not enough milk · warm enough",
      },
      {
        t: "examples",
        items: [
          { en: "How many eggs do we need for the cake?", tr: { ru: "Сколько яиц нужно для торта?", uz: "Tort uchun nechta tuxum kerak?" }, hl: "How many" },
          { en: "How much sugar do you take in your tea?", tr: { ru: "Сколько сахара ты кладёшь в чай?", uz: "Choyingga qancha shakar solasan?" }, hl: "How much" },
          {
            en: "We've got a lot of rice, so let's make plov.", tr: { ru: "У нас много риса, так что давай сделаем плов.", uz: "Bizda guruch ko‘p, keling, osh damlaymiz." }, hl: "a lot of",
            note: { en: "Positive sentence: a lot of, not much.", ru: "В утверждении — a lot of, а не much.", uz: "Bo‘lishli gapda — a lot of, much emas." },
          },
          { en: "There isn't much milk left. Can you buy some?", tr: { ru: "Молока осталось мало. Купишь немного?", uz: "Sut ko‘p qolmadi. Ozgina sotib olasanmi?" }, hl: "isn't much" },
          { en: "I don't eat many sweets.", tr: { ru: "Я ем мало сладкого.", uz: "Men ko‘p shirinlik yemayman." }, hl: "many" },
          { en: "Add a little salt and a few pieces of garlic.", tr: { ru: "Добавьте немного соли и несколько долек чеснока.", uz: "Ozgina tuz va bir nechta bo‘lak sarimsoq qo‘shing." }, hl: "a little" },
          { en: "Lots of people in Tashkent eat plov on Thursdays.", tr: { ru: "Многие в Ташкенте едят плов по четвергам.", uz: "Toshkentda ko‘pchilik payshanba kunlari osh yeydi." }, hl: "Lots of" },
          {
            en: "This tea is too sweet. You put too much sugar in it.", tr: { ru: "Этот чай слишком сладкий. Ты положил слишком много сахара.", uz: "Bu choy juda shirin. Unga juda ko‘p shakar solibsan." }, hl: "too much",
            note: { en: "too much = more than is good. It is a problem.", ru: "too much — больше, чем нужно. Это проблема.", uz: "too much — keragidan ortiq. Bu muammo." },
          },
          { en: "There are too many people in this café. Let's go somewhere else.", tr: { ru: "В этом кафе слишком много людей. Пойдём куда-нибудь ещё.", uz: "Bu kafeda odam juda ko‘p. Boshqa joyga boraylik." }, hl: "too many" },
          { en: "We haven't got enough bread for ten guests.", tr: { ru: "Нам не хватит хлеба на десять гостей.", uz: "O‘nta mehmon uchun bizda non yetarli emas." }, hl: "enough bread" },
          {
            en: "Very few students came to the cooking class, so it was cancelled.", tr: { ru: "На кулинарный урок пришло очень мало студентов, поэтому его отменили.", uz: "Pazandachilik darsiga juda kam talaba keldi, shuning uchun u bekor qilindi." }, hl: "few",
            note: { en: "few without a = almost nobody (negative).", ru: "few без a — почти никто (отрицательный смысл).", uz: "a siz few — deyarli hech kim (salbiy ma’no)." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "flour", ipa: "/ˈflaʊ.ə/", pos: "noun (uncountable)", def: { en: "white powder from wheat for bread and cakes", ru: "белый порошок из пшеницы для хлеба и выпечки", uz: "non va pishiriqlar uchun bug‘doydan olingan oq kukun" }, tr: { ru: "мука", uz: "un" }, ex: "We need two kilos of flour.", exTr: { ru: "Нам нужно два килограмма муки.", uz: "Bizga ikki kilo un kerak." } },
          { w: "sugar", ipa: "/ˈʃʊɡ.ə/", pos: "noun (uncountable)", def: { en: "something sweet that you add to tea or cakes", ru: "сладкий продукт для чая и выпечки", uz: "choy yoki pishiriqqa qo‘shiladigan shirin mahsulot" }, tr: { ru: "сахар", uz: "shakar" }, ex: "I don't take sugar in my coffee.", exTr: { ru: "Я не кладу сахар в кофе.", uz: "Men kofemga shakar solmayman." } },
          { w: "butter", ipa: "/ˈbʌt.ə/", pos: "noun (uncountable)", def: { en: "a yellow fat made from milk", ru: "жёлтый жир, сделанный из молока", uz: "sutdan tayyorlanadigan sariq yog‘" }, tr: { ru: "сливочное масло", uz: "sariyog‘" }, ex: "Put a little butter on the bread.", exTr: { ru: "Намажьте на хлеб немного масла.", uz: "Nonga ozgina sariyog‘ surting." } },
          { w: "oil", ipa: "/ɔɪl/", pos: "noun (uncountable)", def: { en: "a liquid fat for frying, e.g. sunflower oil", ru: "жидкий жир для жарки, например подсолнечное масло", uz: "qovurish uchun suyuq yog‘, masalan kungaboqar yog‘i" }, tr: { ru: "растительное масло", uz: "o‘simlik yog‘i" }, ex: "Plov needs a lot of oil.", exTr: { ru: "Для плова нужно много масла.", uz: "Oshga ko‘p yog‘ kerak." } },
          { w: "salt", ipa: "/sɔːlt/", pos: "noun (uncountable)", def: { en: "white powder that makes food salty", ru: "белый порошок, который делает еду солёной", uz: "ovqatni sho‘r qiladigan oq kukun" }, tr: { ru: "соль", uz: "tuz" }, ex: "There's too much salt in this soup.", exTr: { ru: "В этом супе слишком много соли.", uz: "Bu sho‘rvada tuz juda ko‘p." } },
          { w: "cheese", ipa: "/tʃiːz/", pos: "noun (uncountable)", def: { en: "a yellow or white food made from milk", ru: "жёлтый или белый продукт из молока", uz: "sutdan tayyorlanadigan sariq yoki oq mahsulot" }, tr: { ru: "сыр", uz: "pishloq" }, ex: "Is there any cheese in the fridge?", exTr: { ru: "В холодильнике есть сыр?", uz: "Muzlatgichda pishloq bormi?" } },
          { w: "bottle", ipa: "/ˈbɒt.əl/", pos: "noun", def: { en: "a glass or plastic container for liquids", ru: "стеклянная или пластиковая ёмкость для жидкостей", uz: "suyuqlik uchun shisha yoki plastik idish" }, tr: { ru: "бутылка", uz: "shisha, butilka" }, ex: "Buy two bottles of water, please.", exTr: { ru: "Купи, пожалуйста, две бутылки воды.", uz: "Iltimos, ikki shisha suv sotib ol." } },
          { w: "packet", ipa: "/ˈpæk.ɪt/", pos: "noun", def: { en: "a small paper or plastic bag or box with food", ru: "небольшой пакет или коробка с продуктом", uz: "mahsulot solingan kichik qog‘oz yoki plastik paket" }, tr: { ru: "пачка, пакет", uz: "paket, qadoq" }, ex: "a packet of tea, a packet of biscuits", exTr: { ru: "пачка чая, пачка печенья", uz: "bir qadoq choy, bir paket pechenye" } },
          { w: "kilo", ipa: "/ˈkiː.ləʊ/", pos: "noun", def: { en: "a kilogram, 1000 grams", ru: "килограмм, 1000 граммов", uz: "kilogramm, 1000 gramm" }, tr: { ru: "кило", uz: "kilo" }, ex: "A kilo of rice is enough for six people.", exTr: { ru: "Килограмма риса хватит на шесть человек.", uz: "Bir kilo guruch olti kishiga yetadi." } },
          { w: "piece", ipa: "/piːs/", pos: "noun", def: { en: "one part of something; we use it to count uncountable nouns", ru: "кусок; с его помощью «считают» неисчисляемое", uz: "bo‘lak; sanalmaydigan otlarni sanash uchun ishlatiladi" }, tr: { ru: "кусок", uz: "bo‘lak" }, ex: "Can I have a piece of cake?", exTr: { ru: "Можно мне кусочек торта?", uz: "Bir bo‘lak tort olsam bo‘ladimi?" } },
          { w: "spoonful", ipa: "/ˈspuːn.fʊl/", pos: "noun", def: { en: "the amount that a spoon holds", ru: "количество, которое помещается в ложку", uz: "qoshiqqa sig‘adigan miqdor" }, tr: { ru: "ложка (чего-то)", uz: "bir qoshiq" }, ex: "Add two spoonfuls of honey.", exTr: { ru: "Добавьте две ложки мёда.", uz: "Ikki qoshiq asal qo‘shing." } },
          { w: "enough", ipa: "/ɪˈnʌf/", pos: "determiner / adverb", def: { en: "as much or as many as you need", ru: "столько, сколько нужно", uz: "qancha kerak bo‘lsa, shuncha" }, tr: { ru: "достаточно", uz: "yetarli" }, ex: "Have we got enough plates?", exTr: { ru: "У нас достаточно тарелок?", uz: "Bizda likopchalar yetarlimi?" } },
          { w: "too", ipa: "/tuː/", pos: "adverb", def: { en: "more than is good or needed", ru: "больше, чем нужно; слишком", uz: "keragidan ortiq; haddan tashqari" }, tr: { ru: "слишком", uz: "juda, haddan tashqari" }, ex: "The coffee is too hot to drink.", exTr: { ru: "Кофе слишком горячий, пить невозможно.", uz: "Kofe ichib bo‘lmaydigan darajada issiq." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "Timur, ten friends are coming on Saturday. Let's make a big cake. How much flour have we got?", tr: { ru: "Тимур, в субботу придут десять друзей. Давай испечём большой торт. Сколько у нас муки?", uz: "Timur, shanba kuni o‘nta do‘stimiz keladi. Keling, katta tort pishiramiz. Bizda qancha un bor?" } },
          { who: "Timur", voice: "m", text: "Not much. Only a little — maybe two hundred grams.", tr: { ru: "Немного. Совсем чуть-чуть — граммов двести.", uz: "Ko‘p emas. Ozgina — ikki yuz grammcha." } },
          { who: "Olga", voice: "f", text: "That's not enough. We need a kilo. And how many eggs are there?", tr: { ru: "Этого не хватит. Нам нужен килограмм. А сколько яиц?", uz: "Bu yetmaydi. Bizga bir kilo kerak. Tuxum nechta bor?" } },
          { who: "Timur", voice: "m", text: "A few. Four, I think.", tr: { ru: "Несколько. Четыре, по-моему.", uz: "Bir nechta. To‘rtta, menimcha." } },
          { who: "Olga", voice: "f", text: "We need six, so buy a few more. Have we got any butter?", tr: { ru: "Нужно шесть, так что купи ещё несколько. Масло есть?", uz: "Oltita kerak, shuning uchun yana bir nechta ol. Sariyog‘ bormi?" } },
          { who: "Timur", voice: "m", text: "Yes, lots of butter. And there's a lot of sugar too.", tr: { ru: "Да, масла много. И сахара тоже много.", uz: "Ha, sariyog‘ ko‘p. Shakar ham ko‘p." } },
          { who: "Olga", voice: "f", text: "Good. But don't put too much sugar in it this time. Last time it was too sweet!", tr: { ru: "Хорошо. Но в этот раз не клади слишком много сахара. В прошлый раз было слишком сладко!", uz: "Yaxshi. Lekin bu safar unga juda ko‘p shakar solma. O‘tgan safar juda shirin bo‘lib ketgandi!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "How much eggs do we need?", right: "How many eggs do we need?",
            why: { en: "Eggs are countable (one egg, two eggs), so use How many. In Russian and Uzbek one word (сколько / qancha) works for both.", ru: "Яйца можно посчитать, поэтому How many. В русском «сколько» — для всего, а в английском два разных слова.", uz: "Tuxumni sanash mumkin, shuning uchun How many. O‘zbekchada “qancha/nechta” bor, inglizchada ham ikki xil: much va many." },
          },
          {
            wrong: "I drink much tea every day.", right: "I drink a lot of tea every day.",
            why: { en: "In positive sentences, a lot of sounds natural. Keep much for questions and negatives.", ru: "В утвердительных предложениях естественнее a lot of. Much — для вопросов и отрицаний.", uz: "Bo‘lishli gapda a lot of tabiiy eshitiladi. Much — so‘roq va inkor gaplar uchun." },
          },
          {
            wrong: "There are a little apples in the bag.", right: "There are a few apples in the bag.",
            why: { en: "Apples are countable, so use a few. A little is for uncountable nouns (a little juice).", ru: "Яблоки исчисляемые — нужно a few. A little — для неисчисляемых (a little juice).", uz: "Olma sanaladi — a few kerak. A little sanalmaydigan otlar uchun (a little juice)." },
          },
          {
            wrong: "This soup has too many salt.", right: "This soup has too much salt.",
            why: { en: "Salt is uncountable: too much salt. Too many is for plural nouns.", ru: "Соль неисчисляемая: too much salt. Too many — для мн. ч.", uz: "Tuz sanalmaydi: too much salt. Too many — ko‘plik uchun." },
          },
          {
            wrong: "We don't have bread enough.", right: "We don't have enough bread.",
            why: { en: "enough goes BEFORE a noun: enough bread. After an adjective: big enough.", ru: "enough ставится ПЕРЕД существительным: enough bread. После прилагательного: big enough.", uz: "enough otdan OLDIN keladi: enough bread. Sifatdan keyin: big enough." },
          },
          {
            wrong: "We need a lot milk.", right: "We need a lot of milk.",
            why: { en: "Before a noun you need of: a lot of milk. “A lot” alone only at the end: We need a lot.", ru: "Перед существительным нужно of: a lot of milk. Просто “a lot” — только в конце: We need a lot.", uz: "Ot oldidan of kerak: a lot of milk. Yolg‘iz “a lot” faqat oxirida: We need a lot." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-quant-e1", kind: "mc", instr: CHOOSE,
          prompt: "How ___ eggs do you need for this recipe?",
          options: ["much", "many"], answer: 1,
          wrong: { 0: { en: "Eggs are countable: one egg, two eggs.", ru: "Яйца исчисляемые: one egg, two eggs.", uz: "Tuxum sanaladi: one egg, two eggs." } },
          hint: { en: "Can you count eggs?", ru: "Можно ли посчитать яйца?", uz: "Tuxumni sanash mumkinmi?" },
          why: { en: "Plural countable noun → How many eggs?", ru: "Исчисляемое во мн. ч. → How many eggs?", uz: "Ko‘plikdagi sanaladigan ot → How many eggs?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-quant-e2", kind: "mc", instr: CHOOSE,
          prompt: "How ___ water do you drink every day?",
          options: ["much", "many"], answer: 0,
          wrong: { 1: { en: "Water is uncountable — no plural.", ru: "Вода неисчисляемая — нет мн. числа.", uz: "Suv sanalmaydi — ko‘plik shakli yo‘q." } },
          hint: { en: "Can you say “two waters” about drinking water in general?", ru: "Можно ли сказать «две воды»?", uz: "“Ikkita suv” deyish mumkinmi?" },
          why: { en: "Uncountable noun → How much water?", ru: "Неисчисляемое → How much water?", uz: "Sanalmaydigan ot → How much water?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-quant-e3", kind: "match",
          instr: { en: "Match the expression with its meaning.", ru: "Соедините выражение с его значением.", uz: "Iborani uning ma’nosi bilan moslang." },
          pairs: [
            { en: "a few", m: { en: "a small number (countable)", ru: "несколько (исчисляемые)", uz: "bir nechta (sanaladigan)" } },
            { en: "a little", m: { en: "a small amount (uncountable)", ru: "немного (неисчисляемые)", uz: "ozgina (sanalmaydigan)" } },
            { en: "too much", m: { en: "more than is good (uncountable)", ru: "слишком много (неисчисляемые)", uz: "haddan tashqari ko‘p (sanalmaydigan)" } },
            { en: "not enough", m: { en: "less than you need", ru: "меньше, чем нужно", uz: "keragidan kam" } },
            { en: "lots of", m: { en: "a big number or amount", ru: "много (любые)", uz: "ko‘p (har qanday)" } },
          ],
          hint: { en: "Think: small, big, problem.", ru: "Подумайте: мало, много, проблема.", uz: "O‘ylang: kam, ko‘p, muammo." },
          why: { en: "a few / a little = small, positive · too much = a problem · not enough = we need more · lots of = many or much.", ru: "a few / a little — немного (положительно) · too much — проблема · not enough — нужно больше · lots of — много.", uz: "a few / a little — ozgina (ijobiy) · too much — muammo · not enough — ko‘proq kerak · lots of — ko‘p." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-quant-e4", kind: "fill",
          instr: { en: "Write a few or a little.", ru: "Впишите a few или a little.", uz: "a few yoki a little ni yozing." },
          prompt: "There's only ___ milk in the fridge — enough for one cup of tea.",
          answer: ["a little"],
          tr: { ru: "В холодильнике совсем немного молока — на одну чашку чая.", uz: "Muzlatgichda ozgina sut bor — bir piyola choyga yetadi." },
          hint: { en: "milk: countable or uncountable?", ru: "milk — исчисляемое или нет?", uz: "milk sanaladimi yoki yo‘qmi?" },
          why: { en: "Milk is uncountable → a little milk.", ru: "Молоко неисчисляемое → a little milk.", uz: "Sut sanalmaydi → a little milk." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-quant-e5", kind: "fill",
          instr: { en: "Write a few or a little.", ru: "Впишите a few или a little.", uz: "a few yoki a little ni yozing." },
          prompt: "Can you buy ___ onions on your way home? We need three or four.",
          answer: ["a few"],
          tr: { ru: "Купишь несколько луковиц по дороге домой? Нам нужно три-четыре.", uz: "Uyga kelayotib bir nechta piyoz olasanmi? Bizga uch-to‘rtta kerak." },
          hint: { en: "Three or four — you can count them.", ru: "Три-четыре — их можно посчитать.", uz: "Uch-to‘rtta — ularni sanash mumkin." },
          why: { en: "Onions are countable → a few onions.", ru: "Лук (луковицы) исчисляемый → a few onions.", uz: "Piyoz (dona) sanaladi → a few onions." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-quant-e6", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["How many apples are there?", "There isn't much juice left.", "I need a few sugar.", "She eats lots of fruit.", "There are too much people here."], answer: [0, 1, 3],
          hint: { en: "Check: countable or uncountable?", ru: "Проверьте: исчисляемое или нет?", uz: "Tekshiring: sanaladimi yoki yo‘qmi?" },
          why: { en: "sugar is uncountable → a little sugar; people is plural → too many people. The other three are correct.", ru: "sugar неисчисляемое → a little sugar; people — мн. ч. → too many people. Остальные три верны.", uz: "sugar sanalmaydi → a little sugar; people ko‘plikda → too many people. Qolgan uchtasi to‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-quant-e7", kind: "mc", instr: CHOOSE,
          prompt: "This tea is horrible! You put ___ sugar in it.",
          options: ["too much", "too many", "enough"], answer: 0,
          wrong: {
            1: { en: "Sugar is uncountable — not many.", ru: "Сахар неисчисляемый — не many.", uz: "Shakar sanalmaydi — many emas." },
            2: { en: "enough means “the right amount”, but the tea is horrible.", ru: "enough — «в самый раз», а чай ужасный.", uz: "enough — “yetarli, me’yorida”, lekin choy yomon." },
          },
          hint: { en: "More than is good + uncountable.", ru: "Больше нормы + неисчисляемое.", uz: "Me’yordan ortiq + sanalmaydigan." },
          why: { en: "A problem with an uncountable noun → too much sugar.", ru: "Проблема с неисчисляемым → too much sugar.", uz: "Sanalmaydigan ot bilan muammo → too much sugar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-quant-e8", kind: "fix", instr: FIX,
          sentence: "This soup has too many salt in it.", at: 4, answer: ["much"],
          hint: { en: "salt — countable?", ru: "salt — исчисляемое?", uz: "salt sanaladimi?" },
          why: { en: "Salt is uncountable: too much salt.", ru: "Соль неисчисляемая: too much salt.", uz: "Tuz sanalmaydi: too much salt." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-quant-e9", kind: "order", instr: ORDER_Q,
          words: ["How", "much", "water", "do", "we", "need?"], extra: ["many"],
          tr: { ru: "Сколько воды нам нужно?", uz: "Bizga qancha suv kerak?" },
          hint: { en: "How + much/many + noun + do + we + verb. One word is extra.", ru: "How + much/many + существительное + do + we + глагол. Одно слово лишнее.", uz: "How + much/many + ot + do + we + fe’l. Bitta so‘z ortiqcha." },
          why: { en: "Water is uncountable → How much water do we need? “many” is extra.", ru: "Вода неисчисляемая → How much water do we need? many лишнее.", uz: "Suv sanalmaydi → How much water do we need? many ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-quant-e10", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "We need five kilos of rice, but we have only two. Two kilos is not ___.",
          answer: ["enough"],
          tr: { ru: "Нам нужно пять килограммов риса, а у нас только два. Двух килограммов недостаточно.", uz: "Bizga besh kilo guruch kerak, lekin bizda faqat ikki kilo bor. Ikki kilo yetarli emas." },
          hint: { en: "Less than you need.", ru: "Меньше, чем нужно.", uz: "Keragidan kam." },
          why: { en: "Less than we need → not enough.", ru: "Меньше нужного → not enough.", uz: "Keragidan kam → not enough." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-quant-e11", kind: "order", instr: ORDER,
          words: ["We", "need", "a", "few", "more", "potatoes."], extra: ["little"],
          tr: { ru: "Нам нужно ещё несколько картофелин.", uz: "Bizga yana bir nechta kartoshka kerak." },
          hint: { en: "potatoes are countable. One word is extra.", ru: "potatoes — исчисляемое. Одно слово лишнее.", uz: "potatoes sanaladi. Bitta so‘z ortiqcha." },
          why: { en: "Countable → a few more potatoes. “little” is for uncountable nouns.", ru: "Исчисляемое → a few more potatoes. little — для неисчисляемых.", uz: "Sanaladigan → a few more potatoes. little sanalmaydigan otlar uchun." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-quant-e12", kind: "mc", instr: CHOOSE,
          prompt: "I invited thirty people to my party, but very ___ came. I was sad.",
          options: ["few", "a few", "little"], answer: 0,
          wrong: {
            1: { en: "a few sounds positive. Here the speaker is sad — almost nobody came.", ru: "a few звучит положительно, а здесь человеку грустно — почти никто не пришёл.", uz: "a few ijobiy ma’no beradi, bu yerda esa odam xafa — deyarli hech kim kelmadi." },
            2: { en: "little is for uncountable nouns; people are countable.", ru: "little — для неисчисляемых, а люди исчисляемые.", uz: "little sanalmaydigan otlar uchun, odamlar esa sanaladi." },
          },
          hint: { en: "Negative feeling + countable.", ru: "Отрицательный смысл + исчисляемое.", uz: "Salbiy ma’no + sanaladigan." },
          why: { en: "very few = almost nobody (negative): very few came.", ru: "very few — почти никто (отрицательный смысл): very few came.", uz: "very few — deyarli hech kim (salbiy): very few came." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-quant-e13", kind: "listen", instr: LISTEN,
          say: "We've got lots of carrots and a few onions, but there isn't much meat.",
          prompt: "Which food is there NOT much of?",
          options: ["carrots", "onions", "meat"], answer: 2,
          wrong: {
            0: { en: "There are lots of carrots.", ru: "Моркови много — lots of.", uz: "Sabzi ko‘p — lots of." },
            1: { en: "There are a few onions — some, so that's OK.", ru: "Лука несколько — a few, это нормально.", uz: "Piyoz bir nechta — a few, bu yetarli." },
          },
          hint: { en: "Listen for isn't much.", ru: "Слушайте isn't much.", uz: "isn't much ni tinglang." },
          why: { en: "“There isn't much meat.”", ru: "«There isn't much meat» — мяса мало.", uz: "“There isn't much meat” — go‘sht kam." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-quant-e14", kind: "listen", instr: LISTEN,
          say: "How many eggs do you need for this cake? — Six. But we've only got four.",
          prompt: "Have they got enough eggs?",
          options: ["Yes, they have six.", "No, they need two more.", "Yes, they have too many."], answer: 1,
          hint: { en: "Need six, have four.", ru: "Нужно шесть, есть четыре.", uz: "Oltita kerak, to‘rtta bor." },
          why: { en: "They need six and have four, so there are not enough — they need two more.", ru: "Нужно шесть, есть четыре — не хватает двух.", uz: "Oltita kerak, to‘rtta bor — ikkitasi yetishmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-quant-e15", kind: "dict", instr: DICT,
          say: "There are too many people in this café.",
          answer: ["There are too many people in this café.", "There are too many people in this cafe.", "There're too many people in this café."],
          hint: { en: "Eight words. people → too many.", ru: "Восемь слов. people → too many.", uz: "Sakkiz so‘z. people → too many." },
          why: { en: "people is plural → too many people.", ru: "people — мн. ч. → too many people.", uz: "people ko‘plikda → too many people." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-quant-e16", kind: "fix", instr: FIX,
          sentence: "Can I have a few milk in my coffee, please?", at: 4, answer: ["little"],
          hint: { en: "milk — countable or uncountable?", ru: "milk — исчисляемое или нет?", uz: "milk sanaladimi yoki yo‘qmi?" },
          why: { en: "milk is uncountable: a little milk. A few is for plural nouns (a few biscuits).", ru: "milk неисчисляемое: a little milk. A few — для мн. ч. (a few biscuits).", uz: "milk sanalmaydi: a little milk. A few ko‘plikdagi otlar uchun (a few biscuits)." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "You are Timur. Read his lines aloud. You are checking the kitchen before a family dinner.",
          ru: "Вы — Тимур. Читайте его реплики вслух. Вы проверяете кухню перед семейным ужином.",
          uz: "Siz Timursiz. Uning gaplarini ovoz chiqarib o‘qing. Oilaviy kechki ovqatdan oldin oshxonani tekshiryapsiz.",
        },
        lines: [
          { who: "Mum", voice: "f", text: "How much rice have we got?", tr: { ru: "Сколько у нас риса?", uz: "Bizda qancha guruch bor?" } },
          { who: "Timur", voice: "m", text: "A lot. About three kilos.", tr: { ru: "Много. Килограмма три.", uz: "Ko‘p. Uch kilocha." } },
          { who: "Mum", voice: "f", text: "And how many carrots?", tr: { ru: "А сколько моркови?", uz: "Sabzi nechta?" } },
          { who: "Timur", voice: "m", text: "Only a few. I think that's not enough.", tr: { ru: "Всего несколько. Думаю, не хватит.", uz: "Bir nechtagina. Menimcha, yetmaydi." } },
          { who: "Mum", voice: "f", text: "Then buy a kilo, please. And a little garlic too.", tr: { ru: "Тогда купи, пожалуйста, килограмм. И немного чеснока.", uz: "Unda, iltimos, bir kilo ol. Ozgina sarimsoq ham." } },
          { who: "Timur", voice: "m", text: "OK. Do we need any oil?", tr: { ru: "Хорошо. Масло нужно?", uz: "Xo‘p. Yog‘ kerakmi?" } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Look in your kitchen (or imagine it). Write what there is and what you need to buy. Use a lot of, a few, a little, not much / many, too much / many and not enough.",
          ru: "Загляните на свою кухню (или представьте её). Напишите, что там есть и что нужно купить. Используйте a lot of, a few, a little, not much / many, too much / many и not enough.",
          uz: "Oshxonangizga qarang (yoki tasavvur qiling). U yerda nima borligi va nima sotib olish kerakligini yozing. a lot of, a few, a little, not much / many, too much / many va not enough dan foydalaning.",
        },
        tips: [
          { en: "Check each noun: countable (eggs) or uncountable (milk)?", ru: "Проверяйте каждое существительное: исчисляемое (eggs) или нет (milk)?", uz: "Har bir otni tekshiring: sanaladimi (eggs) yoki yo‘qmi (milk)?" },
          { en: "In positive sentences use a lot of, not much.", ru: "В утверждениях используйте a lot of, а не much.", uz: "Bo‘lishli gaplarda much emas, a lot of ishlating." },
        ],
        model: "There is a lot of rice in our kitchen, because my mum cooks plov every week. We have a few eggs, but there isn't much milk, so I can't make pancakes today. There are too many sweets in the cupboard — my little brother loves them! We haven't got enough bread for breakfast, and there is only a little cheese. I need to buy bread, milk and a few tomatoes.",
        modelTr: {
          ru: "На нашей кухне много риса, потому что мама готовит плов каждую неделю. У нас есть несколько яиц, но молока мало, так что сегодня я не могу испечь блины. В шкафу слишком много конфет — мой младший брат их обожает! Хлеба на завтрак не хватит, а сыра совсем немного. Мне нужно купить хлеб, молоко и несколько помидоров.",
          uz: "Oshxonamizda guruch ko‘p, chunki onam har hafta osh damlaydi. Bizda bir nechta tuxum bor, lekin sut ko‘p emas, shuning uchun bugun quymoq pishira olmayman. Shkafda shirinlik juda ko‘p — ukam ularni juda yaxshi ko‘radi! Nonushta uchun non yetarli emas, pishloq esa ozgina. Men non, sut va bir nechta pomidor sotib olishim kerak.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-quant-q1", kind: "mc", instr: CHOOSE,
        prompt: "How ___ apples are in the bag?",
        options: ["much", "many", "little"], answer: 1,
        hint: { en: "apples — countable.", ru: "apples — исчисляемое.", uz: "apples — sanaladi." },
        why: { en: "Countable plural → How many apples?", ru: "Исчисляемое во мн. ч. → How many apples?", uz: "Ko‘plikdagi sanaladigan → How many apples?" },
      },
      {
        id: "a2-quant-q2", kind: "fill",
        instr: { en: "Write a few or a little.", ru: "Впишите a few или a little.", uz: "a few yoki a little ni yozing." },
        prompt: "Add ___ honey to the tea. Not too much!",
        answer: ["a little"],
        tr: { ru: "Добавьте в чай немного мёда. Не слишком много!", uz: "Choyga ozgina asal qo‘shing. Juda ko‘p emas!" },
        hint: { en: "honey — uncountable.", ru: "honey — неисчисляемое.", uz: "honey — sanalmaydi." },
        why: { en: "Uncountable → a little honey.", ru: "Неисчисляемое → a little honey.", uz: "Sanalmaydigan → a little honey." },
      },
      {
        id: "a2-quant-q3", kind: "fix", instr: FIX,
        sentence: "There are too much cars in the city centre.", at: 3, answer: ["many"],
        hint: { en: "cars — plural.", ru: "cars — мн. ч.", uz: "cars — ko‘plik." },
        why: { en: "Plural countable → too many cars.", ru: "Исчисляемое во мн. ч. → too many cars.", uz: "Ko‘plikdagi sanaladigan → too many cars." },
      },
      {
        id: "a2-quant-q4", kind: "order", instr: ORDER_Q,
        words: ["How", "many", "people", "are", "coming", "to", "dinner?"],
        tr: { ru: "Сколько человек придёт на ужин?", uz: "Kechki ovqatga necha kishi keladi?" },
        hint: { en: "How many + noun + are + -ing?", ru: "How many + существительное + are + -ing?", uz: "How many + ot + are + -ing?" },
        why: { en: "How many people are coming to dinner? — people is plural, so many.", ru: "How many people are coming to dinner? — people мн. ч., поэтому many.", uz: "How many people are coming to dinner? — people ko‘plikda, shuning uchun many." },
      },
      {
        id: "a2-quant-q5", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["We need a lot milk.", "We need a lot of milk.", "We need many milk."], answer: 1,
        hint: { en: "a lot + ? + noun", ru: "a lot + ? + существительное", uz: "a lot + ? + ot" },
        why: { en: "Before a noun: a lot of milk. milk is uncountable, so not many.", ru: "Перед существительным — a lot of milk. milk неисчисляемое, поэтому не many.", uz: "Ot oldidan — a lot of milk. milk sanalmaydi, shuning uchun many emas." },
      },
    ],
  },
  {
    id: "a2-recipe-read", level: "a2", unit: "a2-u9", title: "Reading: a recipe",
    mins: 20, skills: ["reading", "vocabulary", "writing"],
    goal: {
      en: "You will be able to read and follow a recipe, understand the order of the steps, and understand a short food-blog post about cooking.",
      ru: "Вы сможете читать рецепт и готовить по нему, понимать порядок шагов, а также понимать короткий пост из кулинарного блога.",
      uz: "Siz retseptni o‘qib, unga qarab ovqat tayyorlay olasiz, qadamlar tartibini tushunasiz hamda pazandachilik blogidagi qisqa postni tushuna olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How a recipe works", ru: "Как устроен рецепт", uz: "Retsept qanday tuzilgan" },
        body: {
          en: "A recipe has three parts: the title with “Serves” (how many people) and the time; a list of ingredients with quantities (500 g, 2 onions, 1 teaspoon); and the method — numbered steps. The steps use the imperative: the verb comes first and there is no “you”: Wash the rice. For “don't do it”, use Don't + verb: Don't stir. Words like First, Then, Next, After that and Finally show the order. Until tells you when to stop: Fry until golden. For + time tells you how long: Cook for ten minutes.",
          ru: "В рецепте три части: название с «Serves» (на сколько человек) и временем; список ингредиентов с количеством (500 g, 2 onions, 1 teaspoon); и способ приготовления (method) — пронумерованные шаги. В шагах используется повелительное наклонение: глагол стоит первым, без «you»: Wash the rice. Запрет — Don't + глагол: Don't stir. Слова First, Then, Next, After that и Finally показывают порядок. Until — «до тех пор, пока»: Fry until golden. For + время — «в течение»: Cook for ten minutes.",
          uz: "Retsept uch qismdan iborat: “Serves” (necha kishilik) va vaqt ko‘rsatilgan sarlavha; miqdori yozilgan masalliqlar ro‘yxati (500 g, 2 onions, 1 teaspoon); va tayyorlash usuli (method) — raqamlangan qadamlar. Qadamlarda buyruq mayli ishlatiladi: fe’l birinchi keladi, “you” bo‘lmaydi: Wash the rice. Taqiq uchun Don't + fe’l: Don't stir. First, Then, Next, After that va Finally so‘zlari tartibni ko‘rsatadi. Until — “…guncha”: Fry until golden. For + vaqt — “davomida”: Cook for ten minutes.",
        },
        rules: [
          { en: "Imperative: verb first, no subject — Chop the onions. · Negative: Don't add salt yet.", ru: "Повелительное наклонение: глагол первым, без подлежащего — Chop the onions. · Отрицание: Don't add salt yet.", uz: "Buyruq mayli: fe’l birinchi, ega yo‘q — Chop the onions. · Inkor: Don't add salt yet." },
          { en: "Order: First, … Then, … Next, … After that, … Finally, …", ru: "Порядок: First (сначала), Then (потом), Next (далее), After that (после этого), Finally (наконец).", uz: "Tartib: First (avval), Then (keyin), Next (so‘ngra), After that (shundan keyin), Finally (nihoyat)." },
          { en: "until + result: Fry until golden. · for + time: Cook for 20 minutes.", ru: "until + результат: Fry until golden (до золотистого цвета). · for + время: Cook for 20 minutes.", uz: "until + natija: Fry until golden (tillarang bo‘lguncha). · for + vaqt: Cook for 20 minutes (20 daqiqa davomida)." },
        ],
        pattern: "First, + verb … Then, + verb … Finally, + verb",
      },
      {
        t: "explain",
        head: { en: "Reading strategy: from big to small", ru: "Стратегия чтения: от общего к деталям", uz: "O‘qish strategiyasi: umumiydan tafsilotga" },
        body: {
          en: "Don't read every word at the start. First look at the title and the ingredients list: what dish is it and how many people is it for? Then read the steps in order and look for numbers (minutes, grams, temperature). When you see a new word, use the context: “Fry the onions until they are golden” — onions become a yellow-brown colour, so golden is a colour. A food blog is different from a recipe: it is personal, it often tells a story in the past simple, and it gives opinions and advice.",
          ru: "Не читайте каждое слово с самого начала. Сначала посмотрите на название и список ингредиентов: что это за блюдо и на сколько человек? Потом читайте шаги по порядку и ищите числа (минуты, граммы, температура). Встретив новое слово, используйте контекст: «Fry the onions until they are golden» — лук становится жёлто-коричневым, значит golden — это цвет. Кулинарный блог отличается от рецепта: он личный, часто рассказывает историю в Past Simple и даёт мнения и советы.",
          uz: "Boshidanoq har bir so‘zni o‘qimang. Avval sarlavha va masalliqlar ro‘yxatiga qarang: bu qanday taom va necha kishilik? Keyin qadamlarni tartib bilan o‘qing va raqamlarni qidiring (daqiqa, gramm, harorat). Yangi so‘zga duch kelsangiz, kontekstdan foydalaning: “Fry the onions until they are golden” — piyoz sariq-jigarrang tusga kiradi, demak golden — rang. Pazandachilik blogi retseptdan farq qiladi: u shaxsiy, ko‘pincha Past Simple’da voqea hikoya qiladi, fikr va maslahatlar beradi.",
        },
        rules: [
          { en: "Step 1: title + Serves + ingredients. Step 2: the method in order. Step 3: details and numbers.", ru: "Шаг 1: название + Serves + ингредиенты. Шаг 2: шаги по порядку. Шаг 3: детали и числа.", uz: "1-qadam: sarlavha + Serves + masalliqlar. 2-qadam: qadamlar tartib bilan. 3-qadam: tafsilotlar va raqamlar." },
          { en: "Guess new words from context before you use a dictionary.", ru: "Догадывайтесь о значении новых слов по контексту, прежде чем открывать словарь.", uz: "Lug‘atga qarashdan oldin yangi so‘z ma’nosini kontekstdan taxmin qiling." },
          { en: "g = grams · ml = millilitres · tsp = teaspoon · tbsp = tablespoon.", ru: "g — граммы · ml — миллилитры · tsp — чайная ложка · tbsp — столовая ложка.", uz: "g — gramm · ml — millilitr · tsp — choy qoshiq · tbsp — osh qoshiq." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "First, wash the rice three times in cold water.", tr: { ru: "Сначала промойте рис три раза в холодной воде.", uz: "Avval guruchni sovuq suvda uch marta yuving." }, hl: "First" },
          { en: "Then heat the oil in a large pot.", tr: { ru: "Потом разогрейте масло в большом котле.", uz: "Keyin katta qozonda yog‘ni qizdiring." }, hl: "Then" },
          {
            en: "Fry the onions until they are golden.", tr: { ru: "Обжаривайте лук до золотистого цвета.", uz: "Piyozni tillarang bo‘lguncha qovuring." }, hl: "until",
            note: { en: "until = up to the moment when…", ru: "until — до того момента, когда…", uz: "until — …guncha, …gan paytgacha" },
          },
          { en: "After that, add the carrots and cook for ten minutes.", tr: { ru: "После этого добавьте морковь и готовьте десять минут.", uz: "Shundan keyin sabzini qo‘shing va o‘n daqiqa pishiring." }, hl: "After that" },
          {
            en: "Don't stir the rice.", tr: { ru: "Не перемешивайте рис.", uz: "Guruchni aralashtirmang." }, hl: "Don't stir",
            note: { en: "Negative imperative: Don't + verb.", ru: "Отрицательный приказ: Don't + глагол.", uz: "Inkor buyruq: Don't + fe’l." },
          },
          { en: "Next, cover the pot with a lid.", tr: { ru: "Затем накройте котёл крышкой.", uz: "So‘ngra qozonni qopqoq bilan yoping." }, hl: "Next" },
          { en: "Finally, serve the plov hot with a fresh salad.", tr: { ru: "Наконец, подайте плов горячим со свежим салатом.", uz: "Nihoyat, oshni issiqligida yangi salat bilan torting." }, hl: "Finally" },
          { en: "Serves 4. Time: 1 hour.", tr: { ru: "На 4 порции. Время: 1 час.", uz: "4 kishilik. Vaqt: 1 soat." }, hl: "Serves" },
          { en: "Cook on a low heat for twenty-five minutes.", tr: { ru: "Готовьте на слабом огне двадцать пять минут.", uz: "Past olovda yigirma besh daqiqa pishiring." }, hl: "low heat" },
          { en: "Last week I cooked plov for the first time.", tr: { ru: "На прошлой неделе я впервые приготовил плов.", uz: "O‘tgan hafta men birinchi marta osh damladim." }, hl: "for the first time" },
          { en: "Taste the soup and add more salt if you need it.", tr: { ru: "Попробуйте суп и, если нужно, добавьте ещё соли.", uz: "Sho‘rvani tatib ko‘ring va kerak bo‘lsa, yana tuz qo‘shing." }, hl: "Taste" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "heat", ipa: "/hiːt/", pos: "verb / noun", def: { en: "to make something hot; how hot the cooker is", ru: "нагревать; сила огня", uz: "qizdirmoq; olov kuchi" }, tr: { ru: "нагревать; огонь", uz: "qizdirmoq; olov" }, ex: "Heat the oil, then cook on a low heat.", exTr: { ru: "Разогрейте масло, потом готовьте на слабом огне.", uz: "Yog‘ni qizdiring, keyin past olovda pishiring." } },
          { w: "stir", ipa: "/stɜː/", pos: "verb", def: { en: "to move a spoon round and round in food or a drink", ru: "водить ложкой по кругу в еде или напитке", uz: "ovqat yoki ichimlikda qoshiqni aylantirmoq" }, tr: { ru: "помешивать", uz: "aralashtirib turmoq" }, ex: "Stir the soup from time to time.", exTr: { ru: "Время от времени помешивайте суп.", uz: "Sho‘rvani vaqti-vaqti bilan aralashtirib turing." } },
          { w: "cover", ipa: "/ˈkʌv.ə/", pos: "verb", def: { en: "to put something on top of something", ru: "положить что-то сверху; накрыть", uz: "ustini yopmoq" }, tr: { ru: "накрывать", uz: "yopmoq" }, ex: "Cover the bowl and leave it for an hour.", exTr: { ru: "Накройте миску и оставьте на час.", uz: "Kosaning ustini yoping va bir soatga qoldiring." } },
          { w: "lid", ipa: "/lɪd/", pos: "noun", def: { en: "the top of a pot or a box", ru: "верх кастрюли или коробки", uz: "qozon yoki qutining usti" }, tr: { ru: "крышка", uz: "qopqoq" }, ex: "Put the lid on the pot.", exTr: { ru: "Накройте кастрюлю крышкой.", uz: "Qozonga qopqoqni qo‘ying." } },
          { w: "serve", ipa: "/sɜːv/", pos: "verb", def: { en: "to give food to people at the table", ru: "подавать еду на стол", uz: "taomni dasturxonga tortmoq" }, tr: { ru: "подавать", uz: "tortmoq, dasturxonga qo‘ymoq" }, ex: "Serve the soup with bread.", exTr: { ru: "Подавайте суп с хлебом.", uz: "Sho‘rvani non bilan torting." } },
          { w: "golden", ipa: "/ˈɡəʊl.dən/", pos: "adjective", def: { en: "yellow-brown, the colour of well-fried food", ru: "золотистый, цвет хорошо обжаренной еды", uz: "tillarang, yaxshi qovurilgan taomning rangi" }, tr: { ru: "золотистый", uz: "tillarang" }, ex: "Bake the samsa until it is golden.", exTr: { ru: "Пеките самсу до золотистого цвета.", uz: "Somsani tillarang bo‘lguncha pishiring." } },
          { w: "until", ipa: "/ənˈtɪl/", pos: "preposition / conjunction", def: { en: "up to the time when", ru: "до тех пор, пока", uz: "…guncha, …gan paytgacha" }, tr: { ru: "до, пока не", uz: "…guncha" }, ex: "Cook until there is no water on top.", exTr: { ru: "Готовьте, пока сверху не останется воды.", uz: "Ustida suv qolmaguncha pishiring." } },
          { w: "mixture", ipa: "/ˈmɪks.tʃə/", pos: "noun", def: { en: "things mixed together", ru: "то, что получилось после смешивания", uz: "aralashtirilgan narsalar" }, tr: { ru: "смесь", uz: "aralashma" }, ex: "Pour the mixture into a pan.", exTr: { ru: "Вылейте смесь на сковороду.", uz: "Aralashmani tovaga quying." } },
          { w: "dough", ipa: "/dəʊ/", pos: "noun", def: { en: "flour and water mixed, before baking", ru: "смесь муки и воды до выпечки", uz: "pishirishdan oldingi un va suv aralashmasi" }, tr: { ru: "тесто", uz: "xamir" }, ex: "My grandma makes the dough for manti by hand.", exTr: { ru: "Бабушка делает тесто для мантов руками.", uz: "Buvim manti xamirini qo‘lda qoradi." } },
          { w: "taste", ipa: "/teɪst/", pos: "verb", def: { en: "to try a little food to know if it is good", ru: "попробовать немного еды", uz: "ozgina yeb ko‘rmoq" }, tr: { ru: "пробовать (на вкус)", uz: "tatib ko‘rmoq" }, ex: "Taste it before you add more salt.", exTr: { ru: "Попробуйте, прежде чем досаливать.", uz: "Yana tuz qo‘shishdan oldin tatib ko‘ring." } },
          { w: "flatmate", ipa: "/ˈflæt.meɪt/", pos: "noun", def: { en: "a person who lives in the same flat as you", ru: "человек, с которым вы снимаете квартиру", uz: "siz bilan bir kvartirada yashaydigan odam" }, tr: { ru: "сосед по квартире", uz: "kvartiradosh" }, ex: "My flatmates love my cooking.", exTr: { ru: "Моим соседям по квартире нравится, как я готовлю.", uz: "Kvartiradoshlarim mening pishirgan taomlarimni yaxshi ko‘rishadi." } },
          { w: "advice", ipa: "/ədˈvaɪs/", pos: "noun (uncountable)", def: { en: "words that tell you what you should do", ru: "слова о том, что лучше сделать", uz: "nima qilish kerakligi haqidagi so‘zlar" }, tr: { ru: "совет", uz: "maslahat" }, ex: "My advice: read the recipe twice.", exTr: { ru: "Мой совет: прочитайте рецепт дважды.", uz: "Mening maslahatim: retseptni ikki marta o‘qing." } },
        ],
      },
      {
        t: "reading",
        title: "Easy chicken plov",
        text: "Serves: 4 · Time: 1 hour 15 minutes\n\nIngredients: 500 g chicken · 400 g rice · 3 large carrots · 2 onions · 1 head of garlic · 100 ml oil · 1 tsp cumin · 2 tsp salt · 700 ml hot water\n\nMethod\n1. First, wash the rice three times and leave it in warm water.\n2. Cut the chicken into pieces. Slice the onions and cut the carrots into long, thin strips.\n3. Heat the oil in a large, heavy pot. Fry the onions until they are golden, then add the chicken and fry it for five minutes.\n4. After that, add the carrots. Don't stir them too much. Cook for ten minutes.\n5. Add the cumin, the salt and the hot water. Put the whole head of garlic in the middle.\n6. Next, add the rice, but don't mix it with the carrots. Cook on a high heat until there is no water on top.\n7. Finally, cover the pot with a lid and cook on a low heat for twenty-five minutes. Serve hot with a tomato salad and green tea.",
        tr: {
          ru: "Простой плов с курицей. На 4 порции · Время: 1 час 15 минут. Ингредиенты: 500 г курицы · 400 г риса · 3 крупные моркови · 2 луковицы · 1 головка чеснока · 100 мл масла · 1 ч. л. зиры · 2 ч. л. соли · 700 мл горячей воды. Приготовление: 1. Сначала промойте рис три раза и оставьте в тёплой воде. 2. Нарежьте курицу кусками. Нарежьте лук, а морковь — длинной тонкой соломкой. 3. Разогрейте масло в большом тяжёлом котле. Обжарьте лук до золотистого цвета, затем добавьте курицу и жарьте пять минут. 4. После этого добавьте морковь. Не перемешивайте её слишком часто. Готовьте десять минут. 5. Добавьте зиру, соль и горячую воду. Положите целую головку чеснока в центр. 6. Затем добавьте рис, но не смешивайте его с морковью. Готовьте на сильном огне, пока сверху не останется воды. 7. Наконец, накройте котёл крышкой и готовьте на слабом огне двадцать пять минут. Подавайте горячим с салатом из помидоров и зелёным чаем.",
          uz: "Tovuqli oson osh. 4 kishilik · Vaqt: 1 soat 15 daqiqa. Masalliqlar: 500 g tovuq · 400 g guruch · 3 ta katta sabzi · 2 ta piyoz · 1 bosh sarimsoq · 100 ml yog‘ · 1 choy qoshiq zira · 2 choy qoshiq tuz · 700 ml qaynoq suv. Tayyorlash: 1. Avval guruchni uch marta yuving va iliq suvda qoldiring. 2. Tovuqni bo‘laklarga bo‘ling. Piyozni to‘g‘rang, sabzini esa uzun, ingichka somoncha qilib to‘g‘rang. 3. Katta, og‘ir qozonda yog‘ni qizdiring. Piyozni tillarang bo‘lguncha qovuring, keyin tovuqni qo‘shib, besh daqiqa qovuring. 4. Shundan keyin sabzini qo‘shing. Uni ko‘p aralashtirmang. O‘n daqiqa pishiring. 5. Zira, tuz va qaynoq suvni qo‘shing. Butun bosh sarimsoqni o‘rtaga qo‘ying. 6. So‘ngra guruchni soling, lekin uni sabzi bilan aralashtirmang. Ustida suv qolmaguncha baland olovda pishiring. 7. Nihoyat, qozonni qopqoq bilan yoping va past olovda yigirma besh daqiqa dimlang. Issiqligida pomidor salati va ko‘k choy bilan torting.",
        },
        note: {
          en: "Look at the order words: First, then, After that, Next, Finally. They help you follow the steps.",
          ru: "Обратите внимание на слова порядка: First, then, After that, Next, Finally. Они помогают следить за шагами.",
          uz: "Tartib so‘zlariga e’tibor bering: First, then, After that, Next, Finally. Ular qadamlarni kuzatishga yordam beradi.",
        },
      },
      {
        t: "reading",
        title: "Sara's Food Diary: my first plov",
        text: "Last Saturday I cooked plov for the first time. My Uzbek friend Aziz sent me his mum's recipe and helped me on a video call. It wasn't easy! First, I didn't have a big pot, so I used a deep frying pan. Then I fried the onions for too long and they were almost black. Aziz laughed and said, \"Don't worry. Start again.\" The second time, everything went well. I didn't stir the rice — Aziz says that is very important. After an hour, the whole kitchen smelled wonderful. My flatmates ate three plates each and asked for more! The rice was soft and the carrots were sweet. Next time I want to try it with lamb, like they make it in Tashkent. My advice: read the recipe twice before you start, and have all the ingredients ready on the table.",
        tr: {
          ru: "Дневник еды Сары: мой первый плов. В прошлую субботу я впервые приготовила плов. Мой узбекский друг Азиз прислал мне рецепт своей мамы и помогал по видеосвязи. Было непросто! Во-первых, у меня не было большого котла, поэтому я взяла глубокую сковороду. Потом я слишком долго жарила лук, и он стал почти чёрным. Азиз засмеялся и сказал: «Не волнуйся. Начни заново». Во второй раз всё получилось. Я не перемешивала рис — Азиз говорит, что это очень важно. Через час на всей кухне чудесно пахло. Мои соседи по квартире съели по три тарелки и попросили добавки! Рис был мягким, а морковь — сладкой. В следующий раз хочу попробовать с бараниной, как готовят в Ташкенте. Мой совет: прочитайте рецепт дважды перед началом и приготовьте все продукты на столе.",
          uz: "Saraning ovqat kundaligi: mening birinchi oshim. O‘tgan shanba kuni men birinchi marta osh damladim. O‘zbek do‘stim Aziz menga onasining retseptini yubordi va video qo‘ng‘iroq orqali yordam berdi. Oson bo‘lmadi! Avvalo, menda katta qozon yo‘q edi, shuning uchun chuqur tovadan foydalandim. Keyin piyozni juda uzoq qovurib yubordim va u deyarli qorayib ketdi. Aziz kulib: “Xavotir olma. Qaytadan boshla”, — dedi. Ikkinchi safar hammasi yaxshi bo‘ldi. Guruchni aralashtirmadim — Aziz buni juda muhim deydi. Bir soatdan keyin butun oshxonadan ajoyib hid kela boshladi. Kvartiradoshlarim har biri uch likopchadan yeb, yana so‘rashdi! Guruch yumshoq, sabzi shirin bo‘ldi. Keyingi safar Toshkentdagidek qo‘y go‘shti bilan qilib ko‘rmoqchiman. Maslahatim: boshlashdan oldin retseptni ikki marta o‘qing va barcha masalliqlarni stolga tayyorlab qo‘ying.",
        },
        note: {
          en: "A blog post tells a story in the past simple (cooked, fried, laughed) and gives advice at the end.",
          ru: "Пост в блоге рассказывает историю в Past Simple (cooked, fried, laughed) и в конце даёт совет.",
          uz: "Blog posti voqeani Past Simple’da hikoya qiladi (cooked, fried, laughed) va oxirida maslahat beradi.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "You wash the rice. You chop the onions.", right: "Wash the rice. Chop the onions.",
            why: { en: "In recipe steps we don't use “you”: start with the verb.", ru: "В шагах рецепта «you» не нужно: начинайте с глагола.", uz: "Retsept qadamlarida “you” ishlatilmaydi: fe’ldan boshlang." },
          },
          {
            wrong: "Not stir the rice.", right: "Don't stir the rice.",
            why: { en: "The negative imperative needs Don't: Don't stir.", ru: "Для запрета нужно Don't: Don't stir.", uz: "Inkor buyruq uchun Don't kerak: Don't stir." },
          },
          {
            wrong: "Cook during ten minutes.", right: "Cook for ten minutes.",
            why: { en: "For a length of time, use for: for ten minutes. (Russian «в течение» is not during here.)", ru: "Для продолжительности используйте for: for ten minutes. Русское «в течение» здесь — не during.", uz: "Davomiylik uchun for ishlatiladi: for ten minutes. (“davomida” bu yerda during emas.)" },
          },
          {
            wrong: "Fry the onions while they are golden.", right: "Fry the onions until they are golden.",
            why: { en: "until = up to the moment when. while = at the same time as.", ru: "until — до момента, когда. while — в то время как.", uz: "until — …gan paytgacha. while — …gan vaqtda (bir vaqtda)." },
          },
          {
            wrong: "At the end, serve hot.", right: "Finally, serve hot.",
            why: { en: "For the last step of instructions, Finally is the usual word. At the end means at the end of a place or a story.", ru: "Для последнего шага инструкции обычно говорят Finally. At the end — в конце (места, истории).", uz: "Ko‘rsatmaning oxirgi qadami uchun odatda Finally deyiladi. At the end — biror joy yoki hikoyaning oxirida." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-recipe-read-e1", kind: "mc",
          instr: { en: "Read the recipe and choose the correct answer.", ru: "Прочитайте рецепт и выберите правильный ответ.", uz: "Retseptni o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "How many people is the plov for?",
          options: ["two", "four", "seven", "fifteen"], answer: 1,
          hint: { en: "Look at “Serves”.", ru: "Посмотрите на «Serves».", uz: "“Serves” ga qarang." },
          why: { en: "Serves: 4 — the plov is for four people.", ru: "Serves: 4 — плов на четырёх человек.", uz: "Serves: 4 — osh to‘rt kishilik." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-recipe-read-e2", kind: "mc",
          instr: { en: "Read the recipe and choose the correct answer.", ru: "Прочитайте рецепт и выберите правильный ответ.", uz: "Retseptni o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "What do you do first?",
          options: ["Heat the oil.", "Wash the rice.", "Cut the chicken.", "Fry the onions."], answer: 1,
          hint: { en: "Find the word First.", ru: "Найдите слово First.", uz: "First so‘zini toping." },
          why: { en: "Step 1: First, wash the rice three times and leave it in warm water.", ru: "Шаг 1: First, wash the rice — сначала промойте рис.", uz: "1-qadam: First, wash the rice — avval guruchni yuving." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-recipe-read-e3", kind: "fill",
          instr: { en: "Complete the sentence from the recipe with one word.", ru: "Дополните предложение из рецепта одним словом.", uz: "Retseptdagi gapni bitta so‘z bilan to‘ldiring." },
          prompt: "Fry the onions until they are ___.",
          answer: ["golden"],
          tr: { ru: "Обжаривайте лук до золотистого цвета.", uz: "Piyozni tillarang bo‘lguncha qovuring." },
          hint: { en: "A colour — yellow-brown.", ru: "Цвет — жёлто-коричневый.", uz: "Rang — sariq-jigarrang." },
          why: { en: "Step 3: Fry the onions until they are golden.", ru: "Шаг 3: Fry the onions until they are golden.", uz: "3-qadam: Fry the onions until they are golden." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-recipe-read-e4", kind: "mc",
          instr: { en: "Read the recipe and choose the correct answer.", ru: "Прочитайте рецепт и выберите правильный ответ.", uz: "Retseptni o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "How long do you cook the plov with the lid on?",
          options: ["five minutes", "ten minutes", "twenty-five minutes", "one hour fifteen minutes"], answer: 2,
          wrong: {
            0: { en: "Five minutes is for frying the chicken.", ru: "Пять минут — это обжарка курицы.", uz: "Besh daqiqa — tovuqni qovurish vaqti." },
            1: { en: "Ten minutes is for the carrots.", ru: "Десять минут — для моркови.", uz: "O‘n daqiqa — sabzi uchun." },
            3: { en: "That is the time for the whole recipe.", ru: "Это время всего рецепта.", uz: "Bu butun retsept vaqti." },
          },
          hint: { en: "Look at step 7.", ru: "Посмотрите шаг 7.", uz: "7-qadamga qarang." },
          why: { en: "Step 7: cover the pot with a lid and cook on a low heat for twenty-five minutes.", ru: "Шаг 7: накрыть крышкой и готовить на слабом огне двадцать пять минут.", uz: "7-qadam: qopqoq bilan yopib, past olovda yigirma besh daqiqa dimlash." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-recipe-read-e5", kind: "multi",
          instr: { en: "Choose all the sentences that are true about the recipe.", ru: "Выберите все верные утверждения о рецепте.", uz: "Retsept haqidagi barcha to‘g‘ri gaplarni tanlang." },
          prompt: "Which are true?",
          options: ["You don't mix the rice with the carrots.", "You chop the garlic into small pieces.", "You need hot water.", "You boil the chicken in water first.", "You serve the plov with green tea."], answer: [0, 2, 4],
          hint: { en: "Check steps 3, 5, 6 and 7.", ru: "Проверьте шаги 3, 5, 6 и 7.", uz: "3, 5, 6 va 7-qadamlarni tekshiring." },
          why: { en: "The garlic goes in whole (step 5), and the chicken is fried, not boiled (step 3). The other three are in the recipe.", ru: "Чеснок кладут целым (шаг 5), а курицу жарят, а не варят (шаг 3). Остальные три есть в рецепте.", uz: "Sarimsoq butunligicha solinadi (5-qadam), tovuq esa qaynatilmaydi, qovuriladi (3-qadam). Qolgan uchtasi retseptda bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-recipe-read-e6", kind: "match",
          instr: { en: "Match the order word with the step from the recipe.", ru: "Соедините слово порядка с шагом из рецепта.", uz: "Tartib so‘zini retseptdagi qadam bilan moslang." },
          pairs: [
            { en: "First", m: { en: "wash the rice", ru: "промыть рис", uz: "guruchni yuvish" } },
            { en: "After that", m: { en: "add the carrots", ru: "добавить морковь", uz: "sabzini qo‘shish" } },
            { en: "Next", m: { en: "add the rice", ru: "добавить рис", uz: "guruchni solish" } },
            { en: "Finally", m: { en: "cover the pot with a lid", ru: "накрыть котёл крышкой", uz: "qozonni qopqoq bilan yopish" } },
          ],
          hint: { en: "Find each word in the method.", ru: "Найдите каждое слово в описании шагов.", uz: "Har bir so‘zni tayyorlash usulidan toping." },
          why: { en: "First (step 1) → wash the rice · After that (step 4) → add the carrots · Next (step 6) → add the rice · Finally (step 7) → cover the pot.", ru: "First (шаг 1) → промыть рис · After that (шаг 4) → морковь · Next (шаг 6) → рис · Finally (шаг 7) → крышка.", uz: "First (1-qadam) → guruchni yuvish · After that (4-qadam) → sabzi · Next (6-qadam) → guruch · Finally (7-qadam) → qopqoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-recipe-read-e7", kind: "mc",
          instr: { en: "Guess the meaning from the context.", ru: "Догадайтесь о значении по контексту.", uz: "Ma’nosini kontekstdan toping." },
          prompt: "“Cover the pot with a lid.” A lid is…",
          options: ["the top of a pot", "a kind of spoon", "a small fire"], answer: 0,
          hint: { en: "You cover a pot with it.", ru: "Ею накрывают кастрюлю.", uz: "U bilan qozonning usti yopiladi." },
          why: { en: "You cover something by putting a lid on top: a lid = the top of a pot.", ru: "Накрывают, кладя сверху крышку: lid — крышка.", uz: "Ustiga qopqoq qo‘yib yopiladi: lid — qopqoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-recipe-read-e8", kind: "mc",
          instr: { en: "Read Sara's blog and choose the correct answer.", ru: "Прочитайте блог Сары и выберите правильный ответ.", uz: "Saraning blogini o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Why did Sara use a frying pan?",
          options: ["Aziz told her to use it.", "She didn't have a big pot.", "It is better for plov."], answer: 1,
          hint: { en: "Look for the word so.", ru: "Найдите слово so.", uz: "so so‘zini toping." },
          why: { en: "“I didn't have a big pot, so I used a deep frying pan.”", ru: "«У меня не было большого котла, поэтому я взяла глубокую сковороду».", uz: "“Menda katta qozon yo‘q edi, shuning uchun chuqur tovadan foydalandim.”" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-recipe-read-e9", kind: "mc",
          instr: { en: "Read Sara's blog and choose the correct answer.", ru: "Прочитайте блог Сары и выберите правильный ответ.", uz: "Saraning blogini o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "What went wrong the first time?",
          options: ["The rice was hard.", "She stirred the rice.", "The onions were almost black.", "Her flatmates didn't like it."], answer: 2,
          hint: { en: "What did she fry for too long?", ru: "Что она жарила слишком долго?", uz: "U nimani juda uzoq qovurdi?" },
          why: { en: "“I fried the onions for too long and they were almost black.”", ru: "«Я слишком долго жарила лук, и он стал почти чёрным».", uz: "“Piyozni juda uzoq qovurdim va u deyarli qorayib ketdi.”" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-recipe-read-e10", kind: "fill",
          instr: { en: "Complete the sentence about the blog with one word.", ru: "Дополните предложение о блоге одним словом.", uz: "Blog haqidagi gapni bitta so‘z bilan to‘ldiring." },
          prompt: "Next time Sara wants to cook plov with ___ instead of chicken.",
          answer: ["lamb"],
          tr: { ru: "В следующий раз Сара хочет приготовить плов с бараниной вместо курицы.", uz: "Keyingi safar Sara oshni tovuq o‘rniga qo‘y go‘shti bilan damlamoqchi." },
          hint: { en: "Like they make it in Tashkent.", ru: "Как готовят в Ташкенте.", uz: "Toshkentdagidek." },
          why: { en: "“Next time I want to try it with lamb, like they make it in Tashkent.”", ru: "«В следующий раз хочу попробовать с бараниной».", uz: "“Keyingi safar qo‘y go‘shti bilan qilib ko‘rmoqchiman.”" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-recipe-read-e11", kind: "multi",
          instr: { en: "Choose all of Sara's pieces of advice.", ru: "Выберите все советы Сары.", uz: "Saraning barcha maslahatlarini tanlang." },
          prompt: "What does Sara advise?",
          options: ["Read the recipe twice.", "Use a frying pan.", "Have all the ingredients ready.", "Stir the rice often."], answer: [0, 2],
          hint: { en: "Look at the last sentence.", ru: "Посмотрите на последнее предложение.", uz: "Oxirgi gapga qarang." },
          why: { en: "“My advice: read the recipe twice before you start, and have all the ingredients ready.”", ru: "«Мой совет: прочитайте рецепт дважды и приготовьте все продукты».", uz: "“Maslahatim: retseptni ikki marta o‘qing va barcha masalliqlarni tayyorlab qo‘ying.”" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-recipe-read-e12", kind: "fix", instr: FIX,
          sentence: "Not mix the rice with the carrots.", at: 0, answer: ["Don't"],
          hint: { en: "How do we make a negative instruction?", ru: "Как образуется отрицательный приказ?", uz: "Inkor buyruq qanday yasaladi?" },
          why: { en: "Negative imperative: Don't + verb — Don't mix the rice with the carrots.", ru: "Отрицательный приказ: Don't + глагол — Don't mix the rice with the carrots.", uz: "Inkor buyruq: Don't + fe’l — Don't mix the rice with the carrots." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-recipe-read-e13", kind: "fix", instr: FIX,
          sentence: "Cook the carrots during ten minutes.", at: 3, answer: ["for"],
          hint: { en: "How long? → ___ + time.", ru: "Как долго? → ___ + время.", uz: "Qancha vaqt? → ___ + vaqt." },
          why: { en: "For a length of time use for: for ten minutes.", ru: "Продолжительность — for: for ten minutes.", uz: "Davomiylik — for: for ten minutes." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-recipe-read-e14", kind: "order", instr: ORDER_Q,
          words: ["How", "long", "do", "you", "fry", "the", "chicken?"],
          tr: { ru: "Сколько времени жарить курицу?", uz: "Tovuq qancha vaqt qovuriladi?" },
          hint: { en: "How long + do + you + verb?", ru: "How long + do + you + глагол?", uz: "How long + do + you + fe’l?" },
          why: { en: "How long do you fry the chicken? — Five minutes (step 3).", ru: "How long do you fry the chicken? — Пять минут (шаг 3).", uz: "How long do you fry the chicken? — Besh daqiqa (3-qadam)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-recipe-read-e15", kind: "dict", instr: DICT,
          say: "Cover the pot and cook on a low heat.",
          answer: ["Cover the pot and cook on a low heat."],
          hint: { en: "Nine words. Two imperatives joined by and.", ru: "Девять слов. Два глагола-приказа, соединённых and.", uz: "To‘qqiz so‘z. and bilan bog‘langan ikki buyruq fe’li." },
          why: { en: "Cover the pot and cook on a low heat. — two instructions in one sentence.", ru: "Cover the pot and cook on a low heat. — две инструкции в одном предложении.", uz: "Cover the pot and cook on a low heat. — bitta gapda ikki ko‘rsatma." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Read the recipe steps aloud, like a cooking show presenter. Stress the verbs and the order words.",
          ru: "Прочитайте шаги рецепта вслух, как ведущий кулинарного шоу. Выделяйте голосом глаголы и слова порядка.",
          uz: "Retsept qadamlarini pazandachilik ko‘rsatuvi boshlovchisidek ovoz chiqarib o‘qing. Fe’llar va tartib so‘zlariga urg‘u bering.",
        },
        lines: [
          { voice: "f", text: "First, wash the rice three times.", tr: { ru: "Сначала промойте рис три раза.", uz: "Avval guruchni uch marta yuving." } },
          { voice: "m", text: "Then fry the onions until they are golden.", tr: { ru: "Потом обжарьте лук до золотистого цвета.", uz: "Keyin piyozni tillarang bo‘lguncha qovuring." } },
          { voice: "f2", text: "After that, add the carrots. Don't stir them too much.", tr: { ru: "После этого добавьте морковь. Не перемешивайте её слишком часто.", uz: "Shundan keyin sabzini qo‘shing. Uni ko‘p aralashtirmang." } },
          { voice: "m2", text: "Next, add the rice and the hot water.", tr: { ru: "Затем добавьте рис и горячую воду.", uz: "So‘ngra guruch va qaynoq suvni qo‘shing." } },
          { voice: "f", text: "Finally, cover the pot and wait twenty-five minutes.", tr: { ru: "Наконец, накройте котёл и подождите двадцать пять минут.", uz: "Nihoyat, qozonni yoping va yigirma besh daqiqa kuting." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write a short recipe for something you can make: tea, an omelette, a sandwich or a salad. Give the title, “Serves”, a list of ingredients and 4–6 steps with First, Then, After that, Next and Finally.",
          ru: "Напишите короткий рецепт того, что вы умеете готовить: чай, омлет, бутерброд или салат. Укажите название, «Serves», список ингредиентов и 4–6 шагов со словами First, Then, After that, Next и Finally.",
          uz: "O‘zingiz tayyorlay oladigan biror narsaning qisqa retseptini yozing: choy, omlet, buterbrod yoki salat. Sarlavha, “Serves”, masalliqlar ro‘yxati va First, Then, After that, Next, Finally so‘zlari bilan 4–6 ta qadam yozing.",
        },
        tips: [
          { en: "Begin every step with a verb (imperative).", ru: "Начинайте каждый шаг с глагола (повелительное наклонение).", uz: "Har bir qadamni fe’l bilan boshlang (buyruq mayli)." },
          { en: "Add numbers: for 3 minutes, 2 eggs, 1 spoonful.", ru: "Добавьте числа: for 3 minutes, 2 eggs, 1 spoonful.", uz: "Raqamlar qo‘shing: for 3 minutes, 2 eggs, 1 spoonful." },
          { en: "Use one Don't… step to give a warning.", ru: "Добавьте один шаг с Don't…, чтобы предупредить.", uz: "Ogohlantirish uchun bitta Don't… qadamini qo‘shing." },
        ],
        model: "Cheese omelette. Serves: 1. Time: 10 minutes. Ingredients: 2 eggs, a little milk, 30 g cheese, a little butter, salt. First, break the eggs into a bowl. Then add the milk and a little salt and mix well. After that, heat the butter in a small pan. Next, pour the mixture into the pan and cook for three minutes. Don't stir it. Finally, put the cheese on top and serve hot with bread.",
        modelTr: {
          ru: "Омлет с сыром. На 1 порцию. Время: 10 минут. Ингредиенты: 2 яйца, немного молока, 30 г сыра, немного сливочного масла, соль. Сначала разбейте яйца в миску. Потом добавьте молоко и немного соли и хорошо перемешайте. После этого растопите масло на маленькой сковороде. Затем вылейте смесь на сковороду и готовьте три минуты. Не перемешивайте. Наконец, положите сверху сыр и подавайте горячим с хлебом.",
          uz: "Pishloqli omlet. 1 kishilik. Vaqt: 10 daqiqa. Masalliqlar: 2 ta tuxum, ozgina sut, 30 g pishloq, ozgina sariyog‘, tuz. Avval tuxumlarni kosaga chaqing. Keyin sut va ozgina tuz qo‘shib, yaxshilab aralashtiring. Shundan keyin kichik tovada sariyog‘ni qizdiring. So‘ngra aralashmani tovaga quyib, uch daqiqa pishiring. Aralashtirmang. Nihoyat, ustiga pishloq qo‘yib, issiqligida non bilan torting.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-recipe-read-q1", kind: "mc", instr: CHOOSE,
        prompt: "In a recipe, which word tells you the last step?",
        options: ["First", "Then", "Finally"], answer: 2,
        hint: { en: "The end of the instructions.", ru: "Конец инструкции.", uz: "Ko‘rsatmaning oxiri." },
        why: { en: "Finally introduces the last step.", ru: "Finally вводит последний шаг.", uz: "Finally oxirgi qadamni bildiradi." },
      },
      {
        id: "a2-recipe-read-q2", kind: "mc", instr: CHOOSE,
        prompt: "Which is the correct recipe step?",
        options: ["You must to chop the onions.", "Chop the onions.", "Chopping the onions."], answer: 1,
        hint: { en: "Verb first, no subject.", ru: "Глагол первым, без подлежащего.", uz: "Fe’l birinchi, ega yo‘q." },
        why: { en: "Recipes use the imperative: Chop the onions.", ru: "В рецептах — повелительное наклонение: Chop the onions.", uz: "Retseptlarda buyruq mayli ishlatiladi: Chop the onions." },
      },
      {
        id: "a2-recipe-read-q3", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "Bake the samsa ___ it is golden.",
        answer: ["until", "till"],
        tr: { ru: "Пеките самсу до золотистого цвета.", uz: "Somsani tillarang bo‘lguncha pishiring." },
        hint: { en: "Up to the moment when…", ru: "До момента, когда…", uz: "…gan paytgacha" },
        why: { en: "until = up to the time when: Bake until it is golden.", ru: "until — до тех пор, пока: Bake until it is golden.", uz: "until — …guncha: Bake until it is golden." },
      },
      {
        id: "a2-recipe-read-q4", kind: "fix", instr: FIX,
        sentence: "Not add the salt before the water.", at: 0, answer: ["Don't"],
        hint: { en: "Negative instruction.", ru: "Отрицательная инструкция.", uz: "Inkor ko‘rsatma." },
        why: { en: "Don't + verb: Don't add the salt before the water.", ru: "Don't + глагол: Don't add the salt before the water.", uz: "Don't + fe’l: Don't add the salt before the water." },
      },
      {
        id: "a2-recipe-read-q5", kind: "mc",
        instr: { en: "Remember the blog and choose the correct answer.", ru: "Вспомните блог и выберите правильный ответ.", uz: "Blogni eslang va to‘g‘ri javobni tanlang." },
        prompt: "How did Sara's flatmates feel about her plov?",
        options: ["They loved it.", "They didn't eat it.", "They said it was too salty."], answer: 0,
        hint: { en: "How many plates did they eat?", ru: "Сколько тарелок они съели?", uz: "Ular necha likopcha yeyishdi?" },
        why: { en: "They ate three plates each and asked for more — they loved it.", ru: "Они съели по три тарелки и попросили добавки — им очень понравилось.", uz: "Ular har biri uch likopchadan yeb, yana so‘rashdi — juda yoqdi." },
      },
    ],
  },
  {
    id: "a2-restaurant-listen", level: "a2", unit: "a2-u9", title: "Listening: at the restaurant",
    mins: 15, skills: ["listening", "speaking", "vocabulary"],
    goal: {
      en: "You will be able to understand a waiter and other customers in a restaurant: the specials, an order, prices and a problem with the bill — and use the key phrases yourself.",
      ru: "Вы сможете понимать официанта и посетителей в ресторане: блюда дня, заказ, цены и проблему со счётом, — и сами использовать ключевые фразы.",
      uz: "Siz restoranda ofitsiant va mijozlarni tushuna olasiz: kun taomlari, buyurtma, narxlar va hisobdagi muammo — hamda asosiy iboralarni o‘zingiz ishlata olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "What waiters and customers say", ru: "Что говорят официанты и посетители", uz: "Ofitsiantlar va mijozlar nima deydi" },
        body: {
          en: "A restaurant conversation has the same steps every time: welcome → drinks → the specials → ordering (starter, main course, side dish) → dessert → the bill. If you know the usual phrases, it is much easier to understand them when people speak fast. To order politely, use I'd like…, Can I have…? or I'll have… — not “I want” or “Give me”. Start with Excuse me to call the waiter.",
          ru: "Разговор в ресторане всегда идёт по одной схеме: приветствие → напитки → блюда дня (specials) → заказ (закуска, основное блюдо, гарнир) → десерт → счёт. Если знать типичные фразы, их гораздо легче понять на быстрой речи. Чтобы заказать вежливо, говорите I'd like…, Can I have…? или I'll have… — а не «I want» или «Give me». Чтобы позвать официанта, начните с Excuse me.",
          uz: "Restorandagi suhbat har doim bir xil tartibda bo‘ladi: salomlashish → ichimliklar → kun taomlari (specials) → buyurtma (yengil taom, asosiy taom, garnir) → desert → hisob. Odatiy iboralarni bilsangiz, tez gapirganda ham ularni tushunish ancha oson. Xushmuomalalik bilan buyurtma berish uchun I'd like…, Can I have…? yoki I'll have… deng — “I want” yoki “Give me” emas. Ofitsiantni chaqirish uchun Excuse me bilan boshlang.",
        },
        rules: [
          { en: "Waiter: Are you ready to order? · What would you like? · Anything to drink? · Would you like a dessert?", ru: "Официант: Are you ready to order? (Готовы заказать?) · What would you like? · Anything to drink? · Would you like a dessert?", uz: "Ofitsiant: Are you ready to order? (Buyurtma berishga tayyormisiz?) · What would you like? · Anything to drink? · Would you like a dessert?" },
          { en: "Customer: I'd like the soup, please. · Can I have the fish? · I'll have the lamb. · Could we have the bill, please?", ru: "Посетитель: I'd like the soup, please. · Can I have the fish? · I'll have the lamb. · Could we have the bill, please? (Можно счёт?)", uz: "Mijoz: I'd like the soup, please. · Can I have the fish? · I'll have the lamb. · Could we have the bill, please? (Hisobni bera olasizmi?)" },
          { en: "A problem: Sorry, I think there's a mistake in the bill. · We didn't have…", ru: "Проблема: Sorry, I think there's a mistake in the bill (кажется, в счёте ошибка). · We didn't have… (у нас не было…)", uz: "Muammo: Sorry, I think there's a mistake in the bill (hisobda xato bor shekilli). · We didn't have… (bizda … bo‘lmagan)" },
        ],
        pattern: "I'd like + the + dish, please · Can I have + the + dish? · Could we have the bill, please?",
      },
      {
        t: "explain",
        head: { en: "Listening strategy: prices and dishes", ru: "Стратегия аудирования: цены и блюда", uz: "Tinglash strategiyasi: narxlar va taomlar" },
        body: {
          en: "Before you listen, read the questions and decide what you need: a dish, a price, a person? Prices in British English sound like this: £4.50 = “four pounds fifty” or just “four fifty”. Be careful with -teen and -ty numbers: thirTEEN (13) has the stress at the end, THIRty (30) at the start. Listen for “but”, “sorry” and “actually” — after these words there is often a change or a problem.",
          ru: "Перед прослушиванием прочитайте вопросы и решите, что вам нужно услышать: блюдо, цену, человека? Цены в британском английском звучат так: £4.50 = «four pounds fifty» или просто «four fifty». Осторожно с числами на -teen и -ty: в thirTEEN (13) ударение в конце, в THIRty (30) — в начале. Обращайте внимание на «but», «sorry» и «actually» — после этих слов часто идёт изменение или проблема.",
          uz: "Tinglashdan oldin savollarni o‘qing va nima eshitishingiz kerakligini aniqlang: taommi, narxmi, odammi? Britaniya inglizchasida narxlar shunday aytiladi: £4.50 = “four pounds fifty” yoki shunchaki “four fifty”. -teen va -ty bilan tugaydigan sonlarga ehtiyot bo‘ling: thirTEEN (13) da urg‘u oxirida, THIRty (30) da boshida. “but”, “sorry” va “actually” so‘zlariga quloq soling — ulardan keyin ko‘pincha o‘zgarish yoki muammo keladi.",
        },
        rules: [
          { en: "£12.50 = twelve pounds fifty · £14 = fourteen pounds · 80p = eighty pence.", ru: "£12.50 = twelve pounds fifty · £14 = fourteen pounds · 80p = eighty pence.", uz: "£12.50 = twelve pounds fifty · £14 = fourteen pounds · 80p = eighty pence." },
          { en: "13 thir-TEEN / 30 THIR-ty · 14 four-TEEN / 40 FOR-ty · 15 fif-TEEN / 50 FIF-ty.", ru: "13 thir-TEEN / 30 THIR-ty · 14 four-TEEN / 40 FOR-ty · 15 fif-TEEN / 50 FIF-ty.", uz: "13 thir-TEEN / 30 THIR-ty · 14 four-TEEN / 40 FOR-ty · 15 fif-TEEN / 50 FIF-ty." },
          { en: "Signal words: but, sorry, actually, I'm afraid → a change or a problem is coming.", ru: "Сигнальные слова: but, sorry, actually, I'm afraid → сейчас будет изменение или проблема.", uz: "Signal so‘zlar: but, sorry, actually, I'm afraid → o‘zgarish yoki muammo kelyapti." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "Good evening. Do you have a reservation?", tr: { ru: "Добрый вечер. У вас забронирован столик?", uz: "Xayrli kech. Joy band qilganmisiz?" }, hl: "reservation" },
          { en: "Today's special is lamb with rice and carrots.", tr: { ru: "Блюдо дня — баранина с рисом и морковью.", uz: "Bugungi maxsus taom — guruch va sabzili qo‘y go‘shti." }, hl: "special" },
          {
            en: "Are you ready to order?", tr: { ru: "Вы готовы сделать заказ?", uz: "Buyurtma berishga tayyormisiz?" }, hl: "ready to order",
            note: { en: "If you aren't ready, say: Could we have a few more minutes, please?", ru: "Если вы не готовы: Could we have a few more minutes, please?", uz: "Agar tayyor bo‘lmasangiz: Could we have a few more minutes, please?" },
          },
          {
            en: "I'd like the chicken soup to start, please.", tr: { ru: "Для начала я бы хотела куриный суп, пожалуйста.", uz: "Boshlanishiga tovuq sho‘rva olsam, iltimos." }, hl: "I'd like",
            note: { en: "I'd like = I would like. Polite and very common.", ru: "I'd like = I would like. Вежливо и очень употребительно.", uz: "I'd like = I would like. Xushmuomala va juda keng tarqalgan." },
          },
          { en: "I'll have the grilled fish with a side salad.", tr: { ru: "Я возьму рыбу на гриле с салатом.", uz: "Men grilda pishirilgan baliqni salat bilan olaman." }, hl: "I'll have" },
          { en: "Would you like anything to drink?", tr: { ru: "Что-нибудь будете пить?", uz: "Biror narsa ichasizmi?" }, hl: "anything to drink" },
          { en: "A bottle of sparkling water, please.", tr: { ru: "Бутылку газированной воды, пожалуйста.", uz: "Bir shisha gazli suv, iltimos." }, hl: "sparkling water" },
          { en: "Excuse me, could we have the bill, please?", tr: { ru: "Извините, можно нам счёт, пожалуйста?", uz: "Kechirasiz, hisobni bera olasizmi?" }, hl: "the bill" },
          { en: "Sorry, I think there's a mistake in the bill.", tr: { ru: "Извините, кажется, в счёте ошибка.", uz: "Kechirasiz, hisobda xato bor shekilli." }, hl: "mistake" },
          { en: "The soup is four pounds fifty.", tr: { ru: "Суп стоит четыре фунта пятьдесят.", uz: "Sho‘rva to‘rt funt ellik pens turadi." }, hl: "four pounds fifty" },
          { en: "Can we pay by card?", tr: { ru: "Можно оплатить картой?", uz: "Karta bilan to‘lasak bo‘ladimi?" }, hl: "by card" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "menu", ipa: "/ˈmen.juː/", pos: "noun", def: { en: "the list of dishes and prices in a restaurant", ru: "список блюд и цен в ресторане", uz: "restorandagi taomlar va narxlar ro‘yxati" }, tr: { ru: "меню", uz: "menyu" }, ex: "Can we see the menu, please?", exTr: { ru: "Можно посмотреть меню?", uz: "Menyuni ko‘rsak bo‘ladimi?" } },
          { w: "waiter", ipa: "/ˈweɪ.tə/", pos: "noun", def: { en: "a person who brings food to tables (a woman: waitress)", ru: "человек, который приносит еду к столам (женщина — waitress)", uz: "stollarga taom olib keladigan odam (ayol — waitress)" }, tr: { ru: "официант", uz: "ofitsiant" }, ex: "The waiter brought our drinks.", exTr: { ru: "Официант принёс наши напитки.", uz: "Ofitsiant ichimliklarimizni olib keldi." } },
          { w: "order", ipa: "/ˈɔː.də/", pos: "verb / noun", def: { en: "to ask for food in a restaurant; the food you ask for", ru: "заказывать; заказ", uz: "buyurtma bermoq; buyurtma" }, tr: { ru: "заказывать; заказ", uz: "buyurtma bermoq; buyurtma" }, ex: "We ordered two soups and a salad.", exTr: { ru: "Мы заказали два супа и салат.", uz: "Biz ikkita sho‘rva va bitta salat buyurtma qildik." } },
          { w: "special", ipa: "/ˈspeʃ.əl/", pos: "noun", def: { en: "a dish that is on offer only today", ru: "блюдо, которое предлагают только сегодня", uz: "faqat bugun taklif qilinadigan taom" }, tr: { ru: "блюдо дня", uz: "kun taomi" }, ex: "What are today's specials?", exTr: { ru: "Какие сегодня блюда дня?", uz: "Bugungi maxsus taomlar qanday?" } },
          { w: "starter", ipa: "/ˈstɑː.tə/", pos: "noun", def: { en: "a small first dish, e.g. soup or salad", ru: "небольшое первое блюдо, например суп или салат", uz: "kichik birinchi taom, masalan sho‘rva yoki salat" }, tr: { ru: "закуска", uz: "yengil taom (boshlanishiga)" }, ex: "I'll have the soup as a starter.", exTr: { ru: "На закуску я возьму суп.", uz: "Boshlanishiga sho‘rva olaman." } },
          { w: "main course", ipa: "/ˌmeɪn ˈkɔːs/", pos: "noun", def: { en: "the biggest dish of a meal", ru: "самое большое блюдо обеда", uz: "ovqatning eng asosiy taomi" }, tr: { ru: "основное блюдо", uz: "asosiy taom" }, ex: "For the main course, I'd like the fish.", exTr: { ru: "На основное блюдо я бы хотел рыбу.", uz: "Asosiy taom uchun baliq olsam." } },
          { w: "dessert", ipa: "/dɪˈzɜːt/", pos: "noun", def: { en: "something sweet at the end of a meal", ru: "что-то сладкое в конце еды", uz: "ovqat oxirida yeyiladigan shirinlik" }, tr: { ru: "десерт", uz: "desert, shirinlik" }, ex: "Would you like a dessert?", exTr: { ru: "Хотите десерт?", uz: "Desert xohlaysizmi?" } },
          { w: "bill", ipa: "/bɪl/", pos: "noun", def: { en: "the paper that shows how much you must pay", ru: "бумага с суммой к оплате", uz: "qancha to‘lash kerakligini ko‘rsatadigan qog‘oz" }, tr: { ru: "счёт", uz: "hisob" }, ex: "Could we have the bill, please?", exTr: { ru: "Можно нам счёт?", uz: "Hisobni bera olasizmi?" } },
          { w: "tip", ipa: "/tɪp/", pos: "noun", def: { en: "extra money for the waiter to say thank you", ru: "дополнительные деньги официанту в благодарность", uz: "minnatdorchilik uchun ofitsiantga qo‘shimcha pul" }, tr: { ru: "чаевые", uz: "choychaqa" }, ex: "We left a ten per cent tip.", exTr: { ru: "Мы оставили десять процентов чаевых.", uz: "Biz o‘n foiz choychaqa qoldirdik." } },
          { w: "change", ipa: "/tʃeɪndʒ/", pos: "noun", def: { en: "money you get back when you pay too much", ru: "деньги, которые возвращают, если вы дали больше", uz: "ortiqcha to‘laganingizda qaytariladigan pul" }, tr: { ru: "сдача", uz: "qaytim" }, ex: "Keep the change.", exTr: { ru: "Сдачи не надо.", uz: "Qaytim kerak emas." } },
          { w: "sparkling", ipa: "/ˈspɑː.klɪŋ/", pos: "adjective", def: { en: "with bubbles (water); the opposite is still", ru: "с пузырьками (о воде); противоположное — still", uz: "pufakchali (suv haqida); teskarisi — still" }, tr: { ru: "газированный", uz: "gazli" }, ex: "Still or sparkling water?", exTr: { ru: "Вода без газа или с газом?", uz: "Gazsiz yoki gazli suvmi?" } },
          { w: "vegetarian", ipa: "/ˌvedʒ.əˈteə.ri.ən/", pos: "adjective / noun", def: { en: "without meat or fish; a person who doesn't eat meat", ru: "без мяса и рыбы; человек, который не ест мясо", uz: "go‘sht va baliqsiz; go‘sht yemaydigan odam" }, tr: { ru: "вегетарианский; вегетарианец", uz: "vegetarian" }, ex: "Do you have any vegetarian dishes?", exTr: { ru: "У вас есть вегетарианские блюда?", uz: "Sizda vegetarian taomlar bormi?" } },
        ],
      },
      {
        t: "listen",
        title: "Dinner at the Silk Road Kitchen, London",
        intro: {
          en: "Anna and Timur are having dinner in a small Uzbek restaurant in London. You will hear four parts: the specials, the order, dessert, and the bill. Listen first without reading. Make notes: dishes, prices, who has what, and the problem.",
          ru: "Анна и Тимур ужинают в небольшом узбекском ресторане в Лондоне. Вы услышите четыре части: блюда дня, заказ, десерт и счёт. Сначала слушайте, не читая. Записывайте: блюда, цены, кто что заказал и в чём проблема.",
          uz: "Anna va Timur Londondagi kichik o‘zbek restoranida kechki ovqat qilishyapti. Siz to‘rt qismni eshitasiz: kun taomlari, buyurtma, desert va hisob. Avval o‘qimasdan tinglang. Qayd yozing: taomlar, narxlar, kim nima olgani va muammo.",
        },
        lines: [
          { who: "Waiter", voice: "m", text: "Good evening, and welcome to the Silk Road Kitchen. Here are your menus. Can I get you anything to drink first?", tr: { ru: "Добрый вечер, добро пожаловать в «Кухню Шёлкового пути». Вот ваши меню. Сначала что-нибудь выпить?", uz: "Xayrli kech, “Ipak yo‘li oshxonasi”ga xush kelibsiz. Mana menyularingiz. Avval biror narsa ichasizmi?" } },
          { who: "Timur", voice: "m2", text: "A bottle of sparkling water for the table, please. And a lemonade for me.", tr: { ru: "Бутылку газированной воды на стол, пожалуйста. И лимонад для меня.", uz: "Stolga bir shisha gazli suv, iltimos. Menga esa limonad." } },
          { who: "Waiter", voice: "m", text: "Of course. We have two specials tonight. The soup of the day is lentil soup — that's four pounds fifty. And the chef's special is lamb with rice and carrots, for fourteen pounds.", tr: { ru: "Конечно. Сегодня у нас два блюда дня. Суп дня — чечевичный, четыре фунта пятьдесят. А фирменное блюдо шефа — баранина с рисом и морковью, за четырнадцать фунтов.", uz: "Albatta. Bugun kechqurun ikkita maxsus taomimiz bor. Kun sho‘rvasi — yasmiq sho‘rva, to‘rt funt ellik pens. Oshpazning maxsus taomi esa — guruch va sabzili qo‘y go‘shti, o‘n to‘rt funt." } },
          { who: "Anna", voice: "f", text: "That sounds lovely. Could we have a few more minutes, please?", tr: { ru: "Звучит чудесно. Можно нам ещё несколько минут?", uz: "Juda yoqimli eshitiladi. Bizga yana bir necha daqiqa bera olasizmi?" } },
          { who: "Waiter", voice: "m", text: "Are you ready to order now?", tr: { ru: "Теперь вы готовы сделать заказ?", uz: "Endi buyurtma berishga tayyormisiz?" } },
          { who: "Anna", voice: "f", text: "Yes. I'd like the lentil soup to start, and then the grilled fish, please.", tr: { ru: "Да. Для начала я бы хотела чечевичный суп, а потом рыбу на гриле, пожалуйста.", uz: "Ha. Boshlanishiga yasmiq sho‘rva, keyin grilda pishirilgan baliq, iltimos." } },
          { who: "Waiter", voice: "m", text: "The fish comes with chips or a side salad.", tr: { ru: "К рыбе подаётся картофель фри или салат.", uz: "Baliq kartoshka fri yoki salat bilan beriladi." } },
          { who: "Anna", voice: "f", text: "A side salad, please. I'm trying to eat less fried food.", tr: { ru: "Салат, пожалуйста. Я стараюсь есть меньше жареного.", uz: "Salat, iltimos. Men qovurilgan taomni kamroq yeyishga harakat qilyapman." } },
          { who: "Timur", voice: "m2", text: "And I'll have the lamb special. No starter for me, thanks.", tr: { ru: "А я возьму фирменную баранину. Закуску не надо, спасибо.", uz: "Men esa maxsus qo‘y go‘shtini olaman. Menga boshlanishiga hech narsa kerak emas, rahmat." } },
          { who: "Waiter", voice: "m", text: "Would you like any dessert?", tr: { ru: "Хотите десерт?", uz: "Desert xohlaysizmi?" } },
          { who: "Anna", voice: "f", text: "Not for me, thanks. I'm full.", tr: { ru: "Мне не надо, спасибо. Я наелась.", uz: "Menga kerak emas, rahmat. Qornim to‘q." } },
          { who: "Timur", voice: "m2", text: "Can I have the chocolate cake, please? And two green teas.", tr: { ru: "Можно мне шоколадный торт? И два зелёных чая.", uz: "Menga shokoladli tort bera olasizmi? Va ikkita ko‘k choy." } },
          { who: "Timur", voice: "m2", text: "Excuse me, could we have the bill, please?", tr: { ru: "Извините, можно нам счёт?", uz: "Kechirasiz, hisobni bera olasizmi?" } },
          { who: "Waiter", voice: "m", text: "Here you are.", tr: { ru: "Пожалуйста.", uz: "Marhamat." } },
          { who: "Anna", voice: "f", text: "Sorry, I think there's a mistake. The bill says thirty pounds for the fish, but on the menu it's thirteen.", tr: { ru: "Извините, кажется, тут ошибка. В счёте за рыбу тридцать фунтов, а в меню — тринадцать.", uz: "Kechirasiz, xato bor shekilli. Hisobda baliq uchun o‘ttiz funt yozilgan, menyuda esa o‘n uch." } },
          { who: "Waiter", voice: "m", text: "Oh, you're right. I'm very sorry. I'll change it now. And the green teas are free tonight.", tr: { ru: "Ой, вы правы. Очень извиняюсь. Сейчас исправлю. И зелёный чай сегодня бесплатно.", uz: "Voy, siz haqsiz. Juda uzr. Hozir tuzataman. Ko‘k choy esa bugun bepul." } },
          { who: "Timur", voice: "m2", text: "Thank you! Can we pay by card?", tr: { ru: "Спасибо! Можно оплатить картой?", uz: "Rahmat! Karta bilan to‘lasak bo‘ladimi?" } },
          { who: "Waiter", voice: "m", text: "Yes, of course.", tr: { ru: "Да, конечно.", uz: "Ha, albatta." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I want soup. Give me the bill.", right: "I'd like the soup, please. Could we have the bill, please?",
            why: { en: "“I want” and “Give me” sound rude in English. Use I'd like / Can I have / Could we have… + please.", ru: "«I want» и «Give me» звучат грубо. Используйте I'd like / Can I have / Could we have… + please.", uz: "“I want” va “Give me” inglizchada qo‘pol eshitiladi. I'd like / Can I have / Could we have… + please ishlating." },
          },
          {
            wrong: "How much costs the fish?", right: "How much is the fish? / How much does the fish cost?",
            why: { en: "Questions need is or does: How much is…? / How much does… cost? Don't copy the Russian word order «Сколько стоит».", ru: "В вопросе нужно is или does: How much is…? / How much does… cost? Не переносите порядок слов из «Сколько стоит…».", uz: "Savolda is yoki does kerak: How much is…? / How much does… cost? O‘zbekcha tartibni ko‘chirmang." },
          },
          {
            wrong: "I heard 13, but it was “thirty”.", right: "thirty = 30 (THIR-ty) · thirteen = 13 (thir-TEEN)",
            why: { en: "Listen to the stress: -ty numbers are stressed at the start, -teen numbers at the end.", ru: "Слушайте ударение: в числах на -ty оно в начале, на -teen — в конце.", uz: "Urg‘uni tinglang: -ty sonlarda urg‘u boshida, -teen sonlarda oxirida." },
          },
          {
            wrong: "Can we pay with card?", right: "Can we pay by card?",
            why: { en: "We say pay by card, but pay in cash.", ru: "Говорят pay by card (картой), но pay in cash (наличными).", uz: "pay by card (karta bilan), lekin pay in cash (naqd) deyiladi." },
          },
          {
            wrong: "Hey! Waiter! Come here!", right: "Excuse me!",
            why: { en: "To call the waiter politely, make eye contact and say Excuse me.", ru: "Чтобы вежливо позвать официанта, поймайте его взгляд и скажите Excuse me.", uz: "Ofitsiantni xushmuomalalik bilan chaqirish uchun ko‘z qarashini tuting va Excuse me deng." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-restaurant-listen-e1", kind: "listen", instr: LISTEN,
          say: "The soup of the day is lentil soup. That's four pounds fifty.",
          prompt: "How much is the soup of the day?",
          options: ["£4.15", "£4.50", "£5.40", "£14"], answer: 1,
          hint: { en: "pounds first, then pence.", ru: "Сначала фунты, потом пенсы.", uz: "Avval funt, keyin pens." },
          why: { en: "“four pounds fifty” = £4.50.", ru: "«four pounds fifty» = £4.50.", uz: "“four pounds fifty” = £4.50." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-restaurant-listen-e2", kind: "listen", instr: LISTEN,
          say: "And the chef's special is lamb with rice and carrots, for fourteen pounds.",
          prompt: "What is the chef's special?",
          options: ["chicken with rice", "lamb with rice and carrots", "grilled fish with salad"], answer: 1,
          hint: { en: "Listen for the meat.", ru: "Слушайте, какое мясо.", uz: "Qaysi go‘sht ekanini tinglang." },
          why: { en: "The chef's special is lamb with rice and carrots — like plov.", ru: "Фирменное блюдо — баранина с рисом и морковью, почти плов.", uz: "Oshpazning maxsus taomi — guruch va sabzili qo‘y go‘shti, oshga o‘xshaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-restaurant-listen-e3", kind: "listen", instr: LISTEN,
          say: "A bottle of sparkling water for the table, please. And a lemonade for me.",
          prompt: "What does Timur order for himself?",
          options: ["sparkling water", "still water", "a lemonade", "green tea"], answer: 2,
          wrong: { 0: { en: "The sparkling water is for the whole table.", ru: "Газированная вода — на весь стол.", uz: "Gazli suv — butun stol uchun." } },
          hint: { en: "Listen for “for me”.", ru: "Слушайте «for me».", uz: "“for me” ni tinglang." },
          why: { en: "Water for the table, and a lemonade for me (Timur).", ru: "Вода — на стол, а лимонад — для Тимура.", uz: "Suv — stolga, limonad — Timurga." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-restaurant-listen-e4", kind: "listen", instr: LISTEN,
          say: "Yes. I'd like the lentil soup to start, and then the grilled fish, please.",
          prompt: "What is Anna's main course?",
          options: ["lentil soup", "grilled fish", "the lamb special"], answer: 1,
          wrong: { 0: { en: "The soup is her starter — “to start”.", ru: "Суп — это закуска: «to start».", uz: "Sho‘rva — boshlanishiga: “to start”." } },
          hint: { en: "“to start” = starter, “and then” = main course.", ru: "«to start» — закуска, «and then» — основное.", uz: "“to start” — boshlanish, “and then” — asosiy taom." },
          why: { en: "Soup to start, and then the grilled fish — the fish is her main course.", ru: "Сначала суп, потом рыба — рыба её основное блюдо.", uz: "Avval sho‘rva, keyin baliq — baliq uning asosiy taomi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-restaurant-listen-e5", kind: "listen", instr: LISTEN,
          say: "A side salad, please. I'm trying to eat less fried food.",
          prompt: "Why doesn't Anna want chips?",
          options: ["She doesn't like potatoes.", "She wants to eat less fried food.", "Chips are too expensive."], answer: 1,
          hint: { en: "Listen to the second sentence.", ru: "Слушайте второе предложение.", uz: "Ikkinchi gapni tinglang." },
          why: { en: "“I'm trying to eat less fried food” — chips are fried.", ru: "«Я стараюсь есть меньше жареного» — а картофель фри жареный.", uz: "“Qovurilgan taomni kamroq yeyishga harakat qilyapman” — kartoshka fri esa qovurilgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-restaurant-listen-e6", kind: "listen", instr: LISTEN,
          say: "Would you like any dessert? — Not for me, thanks. I'm full. — Can I have the chocolate cake, please?",
          prompt: "Who has dessert?",
          options: ["Anna", "Timur", "both of them", "nobody"], answer: 1,
          hint: { en: "Who is full?", ru: "Кто наелся?", uz: "Kimning qorni to‘q?" },
          why: { en: "Anna is full; Timur orders the chocolate cake.", ru: "Анна наелась, а Тимур заказывает шоколадный торт.", uz: "Annaning qorni to‘q; Timur shokoladli tort buyurtma qiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-restaurant-listen-e7", kind: "listen", instr: LISTEN,
          say: "Sorry, I think there's a mistake. The bill says thirty pounds for the fish, but on the menu it's thirteen.",
          prompt: "What is the problem with the bill?",
          options: ["The fish is £30 on the bill, but £13 on the menu.", "The fish is £13 on the bill, but £30 on the menu.", "They didn't have the fish."], answer: 0,
          wrong: { 1: { en: "The other way round: thirty on the bill, thirteen on the menu.", ru: "Наоборот: тридцать в счёте, тринадцать в меню.", uz: "Aksincha: hisobda o‘ttiz, menyuda o‘n uch." } },
          hint: { en: "THIR-ty or thir-TEEN? Listen to the stress.", ru: "THIR-ty или thir-TEEN? Слушайте ударение.", uz: "THIR-ty yoki thir-TEEN? Urg‘uni tinglang." },
          why: { en: "The bill says thirty (30), but the menu says thirteen (13).", ru: "В счёте — thirty (30), в меню — thirteen (13).", uz: "Hisobda — thirty (30), menyuda — thirteen (13)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-restaurant-listen-e8", kind: "listen", instr: LISTEN,
          say: "Oh, you're right. I'm very sorry. I'll change it now. And the green teas are free tonight.",
          prompt: "What do they get for free?",
          options: ["the chocolate cake", "the green teas", "the sparkling water"], answer: 1,
          hint: { en: "Listen for “free”.", ru: "Слушайте слово «free».", uz: "“free” so‘zini tinglang." },
          why: { en: "“The green teas are free tonight” — to say sorry.", ru: "«Зелёный чай сегодня бесплатно» — в качестве извинения.", uz: "“Ko‘k choy bugun bepul” — uzr sifatida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-restaurant-listen-e9", kind: "listen", instr: LISTEN,
          say: "The salad is fifteen pounds.",
          prompt: "How much is the salad?",
          options: ["£15 (fif-TEEN)", "£50 (FIF-ty)"], answer: 0,
          hint: { en: "Where is the stress: at the start or at the end?", ru: "Где ударение — в начале или в конце?", uz: "Urg‘u qayerda — boshidami yoki oxiridami?" },
          why: { en: "fif-TEEN = 15: the stress is at the end and you hear a long “ee”.", ru: "fif-TEEN = 15: ударение в конце, слышно долгое «и».", uz: "fif-TEEN = 15: urg‘u oxirida, uzun “i” eshitiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-restaurant-listen-e10", kind: "dict", instr: DICT,
          say: "Could we have the bill, please?",
          answer: ["Could we have the bill, please?", "Could we have the bill please?"],
          hint: { en: "Six words. A polite question.", ru: "Шесть слов. Вежливый вопрос.", uz: "Olti so‘z. Xushmuomala savol." },
          why: { en: "Could we have the bill, please? — the polite way to ask to pay.", ru: "Could we have the bill, please? — вежливая просьба о счёте.", uz: "Could we have the bill, please? — hisobni so‘rashning xushmuomala usuli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-restaurant-listen-e11", kind: "dict", instr: DICT,
          say: "I'd like the grilled fish, please.",
          answer: ["I'd like the grilled fish, please.", "I would like the grilled fish, please.", "I'd like the grilled fish please."],
          hint: { en: "I'd = I would.", ru: "I'd = I would.", uz: "I'd = I would." },
          why: { en: "I'd like + the + dish + please.", ru: "I'd like + the + блюдо + please.", uz: "I'd like + the + taom + please." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-restaurant-listen-e12", kind: "match",
          instr: { en: "Match the phrase with its meaning.", ru: "Соедините фразу с её значением.", uz: "Iborani uning ma’nosi bilan moslang." },
          pairs: [
            { en: "Are you ready to order?", m: { en: "Do you know what you want to eat?", ru: "Вы выбрали, что будете есть?", uz: "Nima yeyishingizni tanladingizmi?" } },
            { en: "Anything to drink?", m: { en: "Do you want a drink?", ru: "Будете что-нибудь пить?", uz: "Biror narsa ichasizmi?" } },
            { en: "Keep the change.", m: { en: "You don't need to give me money back.", ru: "Сдачи не нужно.", uz: "Qaytim kerak emas." } },
            { en: "I'm full.", m: { en: "I can't eat any more.", ru: "Я больше не могу есть.", uz: "Boshqa yeya olmayman." } },
            { en: "It's on the house.", m: { en: "It's free.", ru: "Это бесплатно (за счёт заведения).", uz: "Bu bepul (muassasa hisobidan)." } },
          ],
          hint: { en: "Think about who says each phrase.", ru: "Подумайте, кто говорит каждую фразу.", uz: "Har bir iborani kim aytishini o‘ylang." },
          why: { en: "Waiters ask “Are you ready to order?” and “Anything to drink?”; customers say “I'm full” and “Keep the change”; “on the house” means free.", ru: "Официанты спрашивают «Are you ready to order?» и «Anything to drink?»; посетители говорят «I'm full» и «Keep the change»; «on the house» — бесплатно.", uz: "Ofitsiantlar “Are you ready to order?” va “Anything to drink?” deb so‘raydi; mijozlar “I'm full” va “Keep the change” deydi; “on the house” — bepul." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-restaurant-listen-e13", kind: "fill",
          instr: { en: "Write one word to make a polite request.", ru: "Впишите одно слово, чтобы получилась вежливая просьба.", uz: "Xushmuomala iltimos hosil qilish uchun bitta so‘z yozing." },
          prompt: "___ I have the chocolate cake, please?",
          answer: ["Can", "Could", "May"],
          tr: { ru: "Можно мне шоколадный торт?", uz: "Menga shokoladli tort bera olasizmi?" },
          hint: { en: "A modal verb.", ru: "Модальный глагол.", uz: "Modal fe’l." },
          why: { en: "Can / Could / May I have…? are all polite requests.", ru: "Can / Could / May I have…? — все вежливые просьбы.", uz: "Can / Could / May I have…? — barchasi xushmuomala iltimos." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-restaurant-listen-e14", kind: "order", instr: ORDER_Q,
          words: ["What", "would", "you", "like", "to", "drink?"],
          tr: { ru: "Что вы будете пить?", uz: "Nima ichasiz?" },
          hint: { en: "What + would + you + like…?", ru: "What + would + you + like…?", uz: "What + would + you + like…?" },
          why: { en: "What would you like to drink? — the waiter's polite question.", ru: "What would you like to drink? — вежливый вопрос официанта.", uz: "What would you like to drink? — ofitsiantning xushmuomala savoli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-restaurant-listen-e15", kind: "fix", instr: FIX,
          sentence: "I will having the lamb, please.", at: 2, answer: ["have"],
          hint: { en: "will + base form.", ru: "will + начальная форма глагола.", uz: "will + fe’lning asosiy shakli." },
          why: { en: "After will use the base form: I will (I'll) have the lamb.", ru: "После will — начальная форма: I will (I'll) have the lamb.", uz: "will dan keyin fe’lning asosiy shakli keladi: I will (I'll) have the lamb." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "You are the customer. Read your lines aloud and order a meal from the waiter. Then try again with different dishes.",
          ru: "Вы посетитель. Читайте свои реплики вслух и сделайте заказ у официанта. Потом попробуйте ещё раз с другими блюдами.",
          uz: "Siz mijozsiz. O‘z gaplaringizni ovoz chiqarib o‘qing va ofitsiantga buyurtma bering. Keyin boshqa taomlar bilan yana urinib ko‘ring.",
        },
        lines: [
          { who: "Waiter", voice: "m", text: "Good evening. Are you ready to order?", tr: { ru: "Добрый вечер. Готовы заказать?", uz: "Xayrli kech. Buyurtma berishga tayyormisiz?" } },
          { who: "You", voice: "f", text: "Yes, please. What's today's special?", tr: { ru: "Да. Какое сегодня блюдо дня?", uz: "Ha. Bugungi maxsus taom nima?" } },
          { who: "Waiter", voice: "m", text: "It's lagman with beef. It's twelve pounds.", tr: { ru: "Лагман с говядиной. Двенадцать фунтов.", uz: "Mol go‘shtli lag‘mon. O‘n ikki funt." } },
          { who: "You", voice: "f", text: "I'd like the lagman, please, and a green salad.", tr: { ru: "Я бы хотела лагман, пожалуйста, и зелёный салат.", uz: "Lag‘mon, iltimos, va ko‘k salat." } },
          { who: "Waiter", voice: "m", text: "Anything to drink?", tr: { ru: "Что-нибудь выпить?", uz: "Biror narsa ichasizmi?" } },
          { who: "You", voice: "f", text: "A pot of black tea, please. And could I have the bill at the end?", tr: { ru: "Чайник чёрного чая, пожалуйста. И можно потом счёт?", uz: "Bir choynak qora choy, iltimos. Oxirida hisobni bera olasizmi?" } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write a message to a friend about a meal in a café or restaurant. Where did you go? What did you order? How much was it? Was there a problem?",
          ru: "Напишите сообщение другу о том, как вы поели в кафе или ресторане. Куда вы ходили? Что заказали? Сколько это стоило? Была ли проблема?",
          uz: "Do‘stingizga kafe yoki restorandagi ovqat haqida xabar yozing. Qayerga bordingiz? Nima buyurtma qildingiz? Qancha turdi? Biror muammo bo‘ldimi?",
        },
        tips: [
          { en: "Use the past simple: went, ordered, was, paid.", ru: "Используйте Past Simple: went, ordered, was, paid.", uz: "Past Simple’dan foydalaning: went, ordered, was, paid." },
          { en: "Use restaurant words: starter, main course, dessert, bill, tip.", ru: "Используйте слова: starter, main course, dessert, bill, tip.", uz: "Restoran so‘zlarini ishlating: starter, main course, dessert, bill, tip." },
        ],
        model: "Hi Madina! Last night I went to a new café near the park with my brother. For a starter we had shurpa, and for the main course I ordered manti. They were delicious! My brother had chicken and rice. We didn't have dessert because we were full. There was a small problem: the waiter brought only one tea, but the bill said two. He said sorry and changed it. We paid by card and left a tip. You must try it!",
        modelTr: {
          ru: "Привет, Мадина! Вчера вечером мы с братом ходили в новое кафе у парка. На закуску мы взяли шурпу, а на основное я заказал манты. Они были очень вкусные! Брат взял курицу с рисом. Десерт мы не брали, потому что наелись. Была небольшая проблема: официант принёс только один чай, а в счёте было два. Он извинился и исправил. Мы оплатили картой и оставили чаевые. Тебе обязательно нужно туда сходить!",
          uz: "Salom, Madina! Kecha kechqurun akam bilan bog‘ yonidagi yangi kafega bordik. Boshlanishiga sho‘rva oldik, asosiy taomga men manti buyurtma qildim. Juda mazali edi! Akam tovuq va guruch oldi. Qornimiz to‘q bo‘lgani uchun desert olmadik. Kichik muammo bo‘ldi: ofitsiant faqat bitta choy olib keldi, hisobda esa ikkita yozilgan edi. U uzr so‘rab, tuzatdi. Karta bilan to‘ladik va choychaqa qoldirdik. Albatta borib ko‘r!",
        },
      },
    ],
    quiz: [
      {
        id: "a2-restaurant-listen-q1", kind: "listen", instr: LISTEN,
        say: "Today's special is chicken soup. It's five pounds forty.",
        prompt: "How much is the special?",
        options: ["£4.50", "£5.14", "£5.40", "£14.50"], answer: 2,
        hint: { en: "pounds, then pence.", ru: "Фунты, потом пенсы.", uz: "Funt, keyin pens." },
        why: { en: "“five pounds forty” = £5.40.", ru: "«five pounds forty» = £5.40.", uz: "“five pounds forty” = £5.40." },
      },
      {
        id: "a2-restaurant-listen-q2", kind: "listen", instr: LISTEN,
        say: "I'm afraid we don't have any fish tonight. But the lamb is very good.",
        prompt: "What is the problem?",
        options: ["The lamb is bad.", "There is no fish tonight.", "The restaurant is full."], answer: 1,
        hint: { en: "“I'm afraid” = bad news.", ru: "«I'm afraid» — плохая новость.", uz: "“I'm afraid” — yomon xabar." },
        why: { en: "“We don't have any fish tonight.” The lamb is good, not bad.", ru: "«Сегодня рыбы нет». А баранина как раз хорошая.", uz: "“Bugun baliq yo‘q.” Qo‘y go‘shti esa yaxshi." },
      },
      {
        id: "a2-restaurant-listen-q3", kind: "dict", instr: DICT,
        say: "Can we pay by card?",
        answer: ["Can we pay by card?"],
        hint: { en: "Five words. pay ___ card.", ru: "Пять слов. pay ___ card.", uz: "Besh so‘z. pay ___ card." },
        why: { en: "We pay by card (and in cash).", ru: "Платят by card (картой) и in cash (наличными).", uz: "by card (karta bilan) va in cash (naqd) to‘lanadi." },
      },
      {
        id: "a2-restaurant-listen-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which is the most polite way to order?",
        options: ["I want the soup.", "Give me the soup.", "I'd like the soup, please."], answer: 2,
        hint: { en: "Look for would and please.", ru: "Ищите would и please.", uz: "would va please ni qidiring." },
        why: { en: "I'd like… please is polite. “I want” and “Give me” sound rude.", ru: "I'd like… please — вежливо. «I want» и «Give me» звучат грубо.", uz: "I'd like… please — xushmuomala. “I want” va “Give me” qo‘pol eshitiladi." },
      },
      {
        id: "a2-restaurant-listen-q5", kind: "fill",
        instr: { en: "Write the restaurant word.", ru: "Впишите слово из темы «Ресторан».", uz: "Restoran mavzusidagi so‘zni yozing." },
        prompt: "We finished eating, so we asked the waiter for the ___.",
        answer: ["bill", "check"],
        tr: { ru: "Мы доели и попросили у официанта счёт.", uz: "Ovqatni tugatdik va ofitsiantdan hisobni so‘radik." },
        hint: { en: "The paper that shows how much to pay.", ru: "Бумага с суммой к оплате.", uz: "Qancha to‘lashni ko‘rsatadigan qog‘oz." },
        why: { en: "bill (British) = check (American): the paper with the price of your meal.", ru: "bill (брит.) = check (амер.) — счёт.", uz: "bill (Britaniya) = check (Amerika) — hisob." },
      },
    ],
  },
  {
    id: "a2-food-write", level: "a2", unit: "a2-u9", title: "Writing: my favourite meal",
    mins: 25, skills: ["writing", "reading", "vocabulary"],
    goal: {
      en: "You will be able to write a clear description of your favourite dish or a family recipe in three paragraphs: what it is, how it is made, and why you love it.",
      ru: "Вы сможете написать понятное описание любимого блюда или семейного рецепта в трёх абзацах: что это за блюдо, как его готовят и почему вы его любите.",
      uz: "Siz sevimli taomingiz yoki oilaviy retsept haqida uch xatboshidan iborat aniq tavsif yoza olasiz: bu qanday taom, qanday tayyorlanadi va nega uni yaxshi ko‘rasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Plan your text: three paragraphs", ru: "План текста: три абзаца", uz: "Matn rejasi: uch xatboshi" },
        body: {
          en: "A good description of a dish has three short paragraphs. Paragraph 1: what the dish is, where it comes from and when you eat it. Paragraph 2: the main ingredients and, in a few simple steps, how it is made. Paragraph 3: why you love it — the taste, a memory, a person. Use the present simple for facts and habits (We eat it on Fridays) and the past simple for a memory (My grandmother taught me).",
          ru: "Хорошее описание блюда состоит из трёх коротких абзацев. Абзац 1: что это за блюдо, откуда оно и когда его едят. Абзац 2: главные ингредиенты и в нескольких простых шагах — как его готовят. Абзац 3: почему вы его любите — вкус, воспоминание, человек. Для фактов и привычек используйте Present Simple (We eat it on Fridays), для воспоминаний — Past Simple (My grandmother taught me).",
          uz: "Taomning yaxshi tavsifi uchta qisqa xatboshidan iborat. 1-xatboshi: bu qanday taom, qayerdan kelib chiqqan va qachon yeyiladi. 2-xatboshi: asosiy masalliqlar va bir necha oddiy qadamda qanday tayyorlanishi. 3-xatboshi: nega uni yaxshi ko‘rasiz — ta’mi, xotira, biror inson. Faktlar va odatlar uchun Present Simple (We eat it on Fridays), xotiralar uchun Past Simple (My grandmother taught me) ishlating.",
        },
        rules: [
          { en: "Start: My favourite dish is… · It's a traditional dish from… · We usually eat it at / on…", ru: "Начало: My favourite dish is… · It's a traditional dish from… · We usually eat it at / on…", uz: "Boshlanish: My favourite dish is… · It's a traditional dish from… · We usually eat it at / on…" },
          { en: "Middle: It's made with… · You need… · First, … then, … finally, …", ru: "Середина: It's made with… (его готовят из…) · You need… · First, … then, … finally, …", uz: "O‘rta qism: It's made with… (… dan tayyorlanadi) · You need… · First, … then, … finally, …" },
          { en: "End: I love it because… · It reminds me of… · The best thing about it is…", ru: "Конец: I love it because… · It reminds me of… (напоминает мне о…) · The best thing about it is…", uz: "Yakun: I love it because… · It reminds me of… (… ni eslatadi) · The best thing about it is…" },
        ],
        pattern: "What is it? → How is it made? → Why do I love it?",
      },
      {
        t: "explain",
        head: { en: "Taste words and linking words", ru: "Слова вкуса и связки", uz: "Ta’m so‘zlari va bog‘lovchilar" },
        body: {
          en: "Make your text alive with taste words: sweet, salty, sour, spicy, crispy, juicy, soft, delicious. After taste, smell, look and sound use an ADJECTIVE, not an adverb: It tastes delicious. It smells wonderful. (NOT tastes deliciously.) To compare, use tastes like + noun: It tastes like chicken. Join your ideas with and, but, because, so, also and when — short sentences are fine, but some longer ones make your writing better.",
          ru: "Оживите текст словами вкуса: sweet (сладкий), salty (солёный), sour (кислый), spicy (острый), crispy (хрустящий), juicy (сочный), soft (мягкий), delicious (очень вкусный). После taste, smell, look, sound ставится ПРИЛАГАТЕЛЬНОЕ, а не наречие: It tastes delicious. It smells wonderful. (НЕ tastes deliciously.) Для сравнения — tastes like + существительное: It tastes like chicken. Соединяйте мысли словами and, but, because, so, also и when — короткие предложения допустимы, но несколько длинных делают текст лучше.",
          uz: "Matnni ta’m so‘zlari bilan jonlantiring: sweet (shirin), salty (sho‘r), sour (nordon), spicy (achchiq), crispy (qarsildoq), juicy (sersuv, shirali), soft (yumshoq), delicious (juda mazali). taste, smell, look, sound dan keyin ravish emas, SIFAT keladi: It tastes delicious. It smells wonderful. (tastes deliciously — XATO.) Taqqoslash uchun tastes like + ot: It tastes like chicken. Fikrlarni and, but, because, so, also va when bilan bog‘lang — qisqa gaplar ham bo‘laveradi, lekin bir nechta uzunroq gap matnni yaxshilaydi.",
        },
        rules: [
          { en: "taste / smell / look + adjective: It smells great. It looks beautiful.", ru: "taste / smell / look + прилагательное: It smells great. It looks beautiful.", uz: "taste / smell / look + sifat: It smells great. It looks beautiful." },
          { en: "Say I really like it, not “I very like it”. Very goes with adjectives: very tasty.", ru: "Говорите I really like it, а не «I very like it». Very — с прилагательными: very tasty.", uz: "“I very like it” emas, I really like it deng. Very sifatlar bilan keladi: very tasty." },
          { en: "Dish names usually have no article: My favourite dish is plov. (NOT a plov)", ru: "Перед названиями блюд обычно нет артикля: My favourite dish is plov. (НЕ a plov)", uz: "Taom nomlari oldidan odatda artikl qo‘yilmaydi: My favourite dish is plov. (a plov — XATO)" },
        ],
        pattern: "It tastes / smells / looks + adjective · It tastes like + noun",
      },
      {
        t: "examples",
        items: [
          { en: "My favourite dish is manti.", tr: { ru: "Моё любимое блюдо — манты.", uz: "Mening sevimli taomim — manti." }, hl: "My favourite dish is" },
          { en: "It's a traditional dish from Central Asia.", tr: { ru: "Это традиционное блюдо Центральной Азии.", uz: "Bu Markaziy Osiyoning an’anaviy taomi." }, hl: "traditional" },
          { en: "We usually eat it at the weekend with the whole family.", tr: { ru: "Мы обычно едим его по выходным всей семьёй.", uz: "Biz uni odatda dam olish kunlari butun oila bilan yeymiz." }, hl: "We usually eat it" },
          {
            en: "It's made with lamb, onions and thin dough.", tr: { ru: "Его готовят из баранины, лука и тонкого теста.", uz: "U qo‘y go‘shti, piyoz va yupqa xamirdan tayyorlanadi." }, hl: "It's made with",
            note: { en: "made with + ingredients (a fixed phrase).", ru: "made with + ингредиенты (устойчивое выражение).", uz: "made with + masalliqlar (turg‘un ibora)." },
          },
          {
            en: "It tastes delicious, especially with sour cream.", tr: { ru: "Это очень вкусно, особенно со сметаной.", uz: "U juda mazali, ayniqsa qaymoq bilan." }, hl: "tastes delicious",
            note: { en: "taste + adjective, not adverb.", ru: "taste + прилагательное, а не наречие.", uz: "taste + sifat, ravish emas." },
          },
          { en: "The kitchen smells wonderful when my dad cooks.", tr: { ru: "Когда папа готовит, на кухне чудесно пахнет.", uz: "Dadam ovqat pishirganda oshxonadan ajoyib hid keladi." }, hl: "smells wonderful" },
          { en: "Samsa is hot and crispy on the outside and juicy inside.", tr: { ru: "Самса горячая и хрустящая снаружи и сочная внутри.", uz: "Somsa tashqaridan issiq va qarsildoq, ichi esa sersuv." }, hl: "crispy" },
          {
            en: "This dish reminds me of my childhood.", tr: { ru: "Это блюдо напоминает мне о детстве.", uz: "Bu taom menga bolaligimni eslatadi." }, hl: "reminds me of",
            note: { en: "remind somebody OF something.", ru: "remind кого-то OF чём-то.", uz: "remind kimgadir OF nimanidir." },
          },
          { en: "I really like it because it's spicy.", tr: { ru: "Мне оно очень нравится, потому что оно острое.", uz: "Menga u juda yoqadi, chunki achchiq." }, hl: "really like" },
          { en: "My grandmother taught me this recipe when I was ten.", tr: { ru: "Бабушка научила меня этому рецепту, когда мне было десять.", uz: "Buvim menga bu retseptni o‘n yoshimda o‘rgatgan." }, hl: "taught me" },
          { en: "The best thing about it is the smell of fresh bread.", tr: { ru: "Лучшее в нём — запах свежего хлеба.", uz: "Uning eng yaxshi tomoni — yangi non hidi." }, hl: "The best thing about it" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "dish", ipa: "/dɪʃ/", pos: "noun", def: { en: "food cooked in a special way, e.g. plov, lagman", ru: "блюдо — еда, приготовленная определённым образом", uz: "taom — ma’lum usulda tayyorlangan ovqat" }, tr: { ru: "блюдо", uz: "taom" }, ex: "Plov is the most famous Uzbek dish.", exTr: { ru: "Плов — самое известное узбекское блюдо.", uz: "Osh — eng mashhur o‘zbek taomi." } },
          { w: "traditional", ipa: "/trəˈdɪʃ.ən.əl/", pos: "adjective", def: { en: "made or done in the same way for a long time", ru: "такой, как делают уже очень давно", uz: "uzoq vaqtdan beri bir xil usulda qilinadigan" }, tr: { ru: "традиционный", uz: "an’anaviy" }, ex: "Sumalak is a traditional Navruz dish.", exTr: { ru: "Сумаляк — традиционное блюдо на Навруз.", uz: "Sumalak — Navro‘zning an’anaviy taomi." } },
          { w: "delicious", ipa: "/dɪˈlɪʃ.əs/", pos: "adjective", def: { en: "very, very tasty", ru: "очень вкусный", uz: "juda mazali" }, tr: { ru: "очень вкусный", uz: "juda mazali" }, ex: "Your soup is delicious!", exTr: { ru: "Твой суп очень вкусный!", uz: "Sho‘rvang juda mazali!" } },
          { w: "taste", ipa: "/teɪst/", pos: "verb / noun", def: { en: "to have a flavour; what food is like in your mouth", ru: "иметь вкус; вкус", uz: "ta’mi bo‘lmoq; ta’m" }, tr: { ru: "иметь вкус; вкус", uz: "ta’mi bo‘lmoq; ta’m" }, ex: "This apple tastes sweet.", exTr: { ru: "Это яблоко сладкое на вкус.", uz: "Bu olmaning ta’mi shirin." } },
          { w: "smell", ipa: "/smel/", pos: "verb / noun", def: { en: "to have a smell; what your nose notices", ru: "пахнуть; запах", uz: "hid taratmoq; hid" }, tr: { ru: "пахнуть; запах", uz: "hid kelmoq; hid" }, ex: "The bread smells fantastic.", exTr: { ru: "Хлеб пахнет потрясающе.", uz: "Nondan ajoyib hid kelyapti." } },
          { w: "spicy", ipa: "/ˈspaɪ.si/", pos: "adjective", def: { en: "with a hot taste, e.g. from chilli pepper", ru: "острый, например от перца чили", uz: "achchiq, masalan qalampirdan" }, tr: { ru: "острый", uz: "achchiq" }, ex: "Lagman can be quite spicy.", exTr: { ru: "Лагман бывает довольно острым.", uz: "Lag‘mon ancha achchiq bo‘lishi mumkin." } },
          { w: "sweet", ipa: "/swiːt/", pos: "adjective", def: { en: "with a taste like sugar", ru: "со вкусом как у сахара", uz: "shakardek ta’mli" }, tr: { ru: "сладкий", uz: "shirin" }, ex: "Uzbek melons are very sweet.", exTr: { ru: "Узбекские дыни очень сладкие.", uz: "O‘zbek qovunlari juda shirin." } },
          { w: "sour", ipa: "/ˈsaʊ.ə/", pos: "adjective", def: { en: "with a taste like lemon", ru: "со вкусом как у лимона", uz: "limondek ta’mli" }, tr: { ru: "кислый", uz: "nordon" }, ex: "Green apples are a bit sour.", exTr: { ru: "Зелёные яблоки немного кислые.", uz: "Yashil olmalar biroz nordon." } },
          { w: "salty", ipa: "/ˈsɔːl.ti/", pos: "adjective", def: { en: "with a lot of salt", ru: "с большим количеством соли", uz: "tuzi ko‘p" }, tr: { ru: "солёный", uz: "sho‘r" }, ex: "This cheese is too salty for me.", exTr: { ru: "Этот сыр для меня слишком солёный.", uz: "Bu pishloq men uchun juda sho‘r." } },
          { w: "crispy", ipa: "/ˈkrɪs.pi/", pos: "adjective", def: { en: "hard and making a noise when you bite it", ru: "твёрдый и хрустящий, когда откусываешь", uz: "tishlaganda qarsillaydigan" }, tr: { ru: "хрустящий", uz: "qarsildoq" }, ex: "I love crispy chips.", exTr: { ru: "Обожаю хрустящую картошку фри.", uz: "Qarsildoq kartoshka frini juda yaxshi ko‘raman." } },
          { w: "juicy", ipa: "/ˈdʒuː.si/", pos: "adjective", def: { en: "with a lot of juice inside", ru: "с большим количеством сока внутри", uz: "ichida suvi (sharbati) ko‘p" }, tr: { ru: "сочный", uz: "sersuv, shirali" }, ex: "The meat in the samsa was juicy.", exTr: { ru: "Мясо в самсе было сочным.", uz: "Somsadagi go‘sht sersuv edi." } },
          { w: "remind", ipa: "/rɪˈmaɪnd/", pos: "verb", def: { en: "to make you remember something", ru: "заставить вспомнить что-то", uz: "biror narsani esga tushirmoq" }, tr: { ru: "напоминать", uz: "eslatmoq" }, ex: "This song reminds me of summer.", exTr: { ru: "Эта песня напоминает мне о лете.", uz: "Bu qo‘shiq menga yozni eslatadi." } },
        ],
      },
      {
        t: "reading",
        title: "Model text: My favourite meal — Grandma's manti",
        text: "My favourite meal is manti. It's a traditional dish from Central Asia, and in my family we usually eat it on Sundays, when everybody comes to my grandmother's house in Samarkand.\n\nManti are made with lamb, onions and a very thin dough. First, my grandmother chops the meat and the onions into small pieces and adds salt, black pepper and a little cumin. Then she cuts the dough into squares, puts a spoonful of meat in the middle and closes each one by hand. Finally, she cooks them in a special steamer for about forty minutes.\n\nI love manti because they are soft and juicy, and they taste delicious with sour cream or tomato sauce. They also remind me of my childhood. When I was small, I helped my grandmother in the kitchen, but my manti always looked funny! Now I can make them well, and I'm very proud of that.",
        tr: {
          ru: "Моё любимое блюдо — манты. Это традиционное блюдо Центральной Азии, и в нашей семье мы обычно едим его по воскресеньям, когда все приезжают в дом бабушки в Самарканде. Манты готовят из баранины, лука и очень тонкого теста. Сначала бабушка мелко рубит мясо и лук и добавляет соль, чёрный перец и немного зиры. Потом она режет тесто на квадраты, кладёт в середину ложку мяса и защипывает каждый мант руками. Наконец, она готовит их в специальной пароварке около сорока минут. Я люблю манты, потому что они мягкие и сочные, и они очень вкусные со сметаной или томатным соусом. А ещё они напоминают мне о детстве. Когда я был маленьким, я помогал бабушке на кухне, но мои манты всегда выглядели смешно! Теперь я умею делать их хорошо и очень этим горжусь.",
          uz: "Mening sevimli taomim — manti. Bu Markaziy Osiyoning an’anaviy taomi, oilamizda uni odatda yakshanba kunlari, hamma Samarqanddagi buvimnikiga yig‘ilganda yeymiz. Manti qo‘y go‘shti, piyoz va juda yupqa xamirdan tayyorlanadi. Avval buvim go‘sht va piyozni mayda to‘g‘raydi, tuz, qora murch va ozgina zira qo‘shadi. Keyin xamirni kvadratlarga kesadi, o‘rtasiga bir qoshiq go‘sht qo‘yadi va har birini qo‘lda yopadi. Nihoyat, ularni maxsus mantiqasqonda qirq daqiqacha bug‘da pishiradi. Men mantini yaxshi ko‘raman, chunki u yumshoq va sersuv, qaymoq yoki pomidor sousi bilan juda mazali. Bundan tashqari, u menga bolaligimni eslatadi. Kichikligimda oshxonada buvimga yordam berardim, lekin mening mantilarim doim kulgili ko‘rinardi! Endi ularni yaxshi tayyorlay olaman va bundan juda faxrlanaman.",
        },
        note: {
          en: "Look at the plan: paragraph 1 = what and when; paragraph 2 = ingredients and steps; paragraph 3 = why I love it + a memory.",
          ru: "Посмотрите на план: абзац 1 — что и когда; абзац 2 — ингредиенты и шаги; абзац 3 — почему я это люблю + воспоминание.",
          uz: "Rejaga qarang: 1-xatboshi — nima va qachon; 2-xatboshi — masalliqlar va qadamlar; 3-xatboshi — nega yaxshi ko‘raman + xotira.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I very like samsa.", right: "I really like samsa.",
            why: { en: "very can't go before a verb. Use really like or like … very much.", ru: "very не ставится перед глаголом. Говорите really like или like … very much.", uz: "very fe’ldan oldin kelmaydi. really like yoki like … very much deng." },
          },
          {
            wrong: "It tastes very well.", right: "It tastes very good.",
            why: { en: "After taste, smell and look we use an adjective (good), not an adverb (well).", ru: "После taste, smell, look нужно прилагательное (good), а не наречие (well).", uz: "taste, smell, look dan keyin ravish (well) emas, sifat (good) keladi." },
          },
          {
            wrong: "My favourite food is a plov.", right: "My favourite food is plov.",
            why: { en: "Plov is uncountable, so no a. Say a plate of plov if you need a number.", ru: "Плов неисчисляемый, поэтому без a. Если нужно число — a plate of plov.", uz: "Osh sanalmaydi, shuning uchun a qo‘yilmaydi. Son kerak bo‘lsa — a plate of plov." },
          },
          {
            wrong: "It makes from meat and rice.", right: "It is made with meat and rice.",
            why: { en: "The dish doesn't make anything — people make it. Use is made with / from.", ru: "Блюдо само ничего не делает — его готовят. Используйте is made with / from.", uz: "Taom o‘zi hech narsa qilmaydi — uni tayyorlashadi. is made with / from ishlating." },
          },
          {
            wrong: "It reminds me my childhood.", right: "It reminds me of my childhood.",
            why: { en: "remind someone OF something — don't forget of.", ru: "remind кого-то OF чём-то — не забывайте of.", uz: "remind kimgadir OF nimanidir — of ni unutmang." },
          },
          {
            wrong: "We eat it in Navruz.", right: "We eat it at Navruz.",
            why: { en: "For holidays use at: at Navruz, at New Year. For a day use on: on Sunday, on my birthday.", ru: "С праздниками — at: at Navruz, at New Year. С днями — on: on Sunday, on my birthday.", uz: "Bayramlar bilan at: at Navruz, at New Year. Kunlar bilan on: on Sunday, on my birthday." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-food-write-e1", kind: "mc",
          instr: { en: "Read the model text and choose the correct answer.", ru: "Прочитайте образец и выберите правильный ответ.", uz: "Namuna matnni o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "When does the family usually eat manti?",
          options: ["on Fridays", "on Sundays", "at Navruz", "every day"], answer: 1,
          hint: { en: "Look at paragraph 1.", ru: "Посмотрите первый абзац.", uz: "1-xatboshiga qarang." },
          why: { en: "“We usually eat it on Sundays, when everybody comes to my grandmother's house.”", ru: "«Мы обычно едим его по воскресеньям».", uz: "“Biz uni odatda yakshanba kunlari yeymiz.”" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-food-write-e2", kind: "match",
          instr: { en: "Match each paragraph of the model with its job.", ru: "Соедините каждый абзац образца с его задачей.", uz: "Namunadagi har bir xatboshini uning vazifasi bilan moslang." },
          pairs: [
            { en: "Paragraph 1", m: { en: "what the dish is and when we eat it", ru: "что за блюдо и когда его едят", uz: "bu qanday taom va qachon yeyiladi" } },
            { en: "Paragraph 2", m: { en: "the ingredients and how it is made", ru: "ингредиенты и как его готовят", uz: "masalliqlar va qanday tayyorlanishi" } },
            { en: "Paragraph 3", m: { en: "why the writer loves it", ru: "почему автор его любит", uz: "muallif uni nega yaxshi ko‘radi" } },
          ],
          hint: { en: "What? → How? → Why?", ru: "Что? → Как? → Почему?", uz: "Nima? → Qanday? → Nega?" },
          why: { en: "The plan is What is it? → How is it made? → Why do I love it?", ru: "План: Что это? → Как готовят? → Почему я люблю?", uz: "Reja: Bu nima? → Qanday tayyorlanadi? → Nega yaxshi ko‘raman?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-food-write-e3", kind: "multi",
          instr: { en: "Choose all the things that are true about the manti in the model.", ru: "Выберите всё, что верно о мантах в образце.", uz: "Namunadagi manti haqida to‘g‘ri bo‘lgan barcha gaplarni tanlang." },
          prompt: "Which are true?",
          options: ["They are made with lamb.", "They are fried in oil.", "They cook for about forty minutes.", "The writer eats them with sour cream.", "The writer can't make them."], answer: [0, 2, 3],
          hint: { en: "Check paragraphs 2 and 3.", ru: "Проверьте абзацы 2 и 3.", uz: "2 va 3-xatboshilarni tekshiring." },
          why: { en: "Manti are steamed, not fried, and now the writer can make them well. The other three are true.", ru: "Манты готовят на пару, а не жарят, и автор теперь умеет их делать. Остальные три верны.", uz: "Manti qovurilmaydi, bug‘da pishiriladi, muallif esa endi ularni yaxshi tayyorlay oladi. Qolgan uchtasi to‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-food-write-e4", kind: "mc", instr: CHOOSE,
          prompt: "Grandma's plov tastes ___.",
          options: ["deliciously", "delicious", "deliciousness"], answer: 1,
          wrong: {
            0: { en: "After taste use an adjective, not an adverb.", ru: "После taste нужно прилагательное, а не наречие.", uz: "taste dan keyin ravish emas, sifat keladi." },
            2: { en: "That is a noun. We need an adjective.", ru: "Это существительное, а нужно прилагательное.", uz: "Bu ot, bizga sifat kerak." },
          },
          hint: { en: "taste + adjective.", ru: "taste + прилагательное.", uz: "taste + sifat." },
          why: { en: "taste, smell, look + adjective: It tastes delicious.", ru: "taste, smell, look + прилагательное: It tastes delicious.", uz: "taste, smell, look + sifat: It tastes delicious." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-food-write-e5", kind: "match",
          instr: { en: "Match the taste word with an example.", ru: "Соедините слово вкуса с примером.", uz: "Ta’m so‘zini misol bilan moslang." },
          pairs: [
            { en: "sweet", m: { en: "honey, a melon", ru: "мёд, дыня", uz: "asal, qovun" } },
            { en: "sour", m: { en: "a lemon", ru: "лимон", uz: "limon" } },
            { en: "spicy", m: { en: "chilli pepper", ru: "перец чили", uz: "qalampir" } },
            { en: "salty", m: { en: "crisps, sea water", ru: "чипсы, морская вода", uz: "chips, dengiz suvi" } },
            { en: "crispy", m: { en: "fresh samsa from the tandir", ru: "свежая самса из тандыра", uz: "tandirdan uzilgan yangi somsa" } },
          ],
          hint: { en: "Imagine each food in your mouth.", ru: "Представьте каждый продукт во рту.", uz: "Har bir mahsulotni og‘zingizda tasavvur qiling." },
          why: { en: "honey is sweet, a lemon is sour, chilli is spicy, crisps are salty, fresh samsa is crispy.", ru: "мёд сладкий, лимон кислый, чили острый, чипсы солёные, свежая самса хрустящая.", uz: "asal shirin, limon nordon, qalampir achchiq, chips sho‘r, yangi somsa qarsildoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-food-write-e6", kind: "fill",
          instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushib qolgan predlogni yozing." },
          prompt: "The smell of fresh bread reminds me ___ my grandmother's house.",
          answer: ["of"],
          tr: { ru: "Запах свежего хлеба напоминает мне о доме бабушки.", uz: "Yangi non hidi menga buvimning uyini eslatadi." },
          hint: { en: "remind someone ___ something.", ru: "remind кого-то ___ чём-то.", uz: "remind kimgadir ___ nimanidir." },
          why: { en: "remind somebody of something.", ru: "remind somebody of something.", uz: "remind somebody of something." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-food-write-e7", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
          prompt: "Lagman is made ___ noodles, beef and vegetables.",
          answer: ["with", "from"],
          tr: { ru: "Лагман готовят из лапши, говядины и овощей.", uz: "Lag‘mon lag‘mon xamiri, mol go‘shti va sabzavotlardan tayyorlanadi." },
          hint: { en: "made ___ + ingredients.", ru: "made ___ + ингредиенты.", uz: "made ___ + masalliqlar." },
          why: { en: "is made with (or from) + ingredients.", ru: "is made with (или from) + ингредиенты.", uz: "is made with (yoki from) + masalliqlar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-food-write-e8", kind: "fix", instr: FIX,
          sentence: "I very like my mother's lagman.", at: 1, answer: ["really"],
          hint: { en: "very can't go before a verb.", ru: "very не ставится перед глаголом.", uz: "very fe’ldan oldin kelmaydi." },
          why: { en: "Use really before a verb: I really like my mother's lagman.", ru: "Перед глаголом — really: I really like my mother's lagman.", uz: "Fe’ldan oldin really keladi: I really like my mother's lagman." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-food-write-e9", kind: "fix", instr: FIX,
          sentence: "The soup smells very well today.", at: 4, answer: ["good", "nice"],
          hint: { en: "smell + adjective.", ru: "smell + прилагательное.", uz: "smell + sifat." },
          why: { en: "After smell use an adjective: It smells very good.", ru: "После smell — прилагательное: It smells very good.", uz: "smell dan keyin sifat keladi: It smells very good." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-food-write-e10", kind: "mc",
          instr: { en: "Choose the best linking word.", ru: "Выберите подходящее слово-связку.", uz: "Eng mos bog‘lovchini tanlang." },
          prompt: "I love samsa ___ it's hot and crispy.",
          options: ["but", "because", "so"], answer: 1,
          wrong: {
            0: { en: "but shows a contrast, and there is no contrast here.", ru: "but выражает противопоставление, а его здесь нет.", uz: "but qarama-qarshilikni bildiradi, bu yerda esa u yo‘q." },
            2: { en: "so gives a result. Here we need a reason.", ru: "so вводит следствие, а здесь нужна причина.", uz: "so natijani bildiradi, bu yerda esa sabab kerak." },
          },
          hint: { en: "We need a reason.", ru: "Нужна причина.", uz: "Sabab kerak." },
          why: { en: "because + reason: I love samsa because it's hot and crispy.", ru: "because + причина: I love samsa because it's hot and crispy.", uz: "because + sabab: I love samsa because it's hot and crispy." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-food-write-e11", kind: "fill",
          instr: { en: "Write at, on or in.", ru: "Впишите at, on или in.", uz: "at, on yoki in ni yozing." },
          prompt: "In Uzbekistan, people cook sumalak ___ Navruz.",
          answer: ["at", "for"],
          tr: { ru: "В Узбекистане сумаляк готовят на Навруз.", uz: "O‘zbekistonda sumalak Navro‘zda pishiriladi." },
          hint: { en: "A holiday, like New Year.", ru: "Праздник, как Новый год.", uz: "Bayram, Yangi yil kabi." },
          why: { en: "For holidays use at: at Navruz, at New Year (for Navruz is also fine).", ru: "С праздниками — at: at Navruz, at New Year (for Navruz тоже можно).", uz: "Bayramlar bilan at: at Navruz, at New Year (for Navruz ham bo‘ladi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-food-write-e12", kind: "order", instr: ORDER_Q,
          words: ["What", "does", "it", "taste", "like?"],
          tr: { ru: "Какое оно на вкус?", uz: "Uning ta’mi qanday?" },
          hint: { en: "What + does + it + taste + like?", ru: "What + does + it + taste + like?", uz: "What + does + it + taste + like?" },
          why: { en: "What does it taste like? — a question about the taste of a dish.", ru: "What does it taste like? — вопрос о вкусе блюда.", uz: "What does it taste like? — taomning ta’mi haqidagi savol." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-food-write-e13", kind: "order", instr: ORDER_Q,
          words: ["Why", "do", "you", "like", "it", "so", "much?"],
          tr: { ru: "Почему оно тебе так нравится?", uz: "Nega senga u shunchalik yoqadi?" },
          hint: { en: "Why + do + you + verb…?", ru: "Why + do + you + глагол…?", uz: "Why + do + you + fe’l…?" },
          why: { en: "Why do you like it so much? — so much goes at the end.", ru: "Why do you like it so much? — so much стоит в конце.", uz: "Why do you like it so much? — so much oxirida keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-food-write-e14", kind: "listen", instr: LISTEN,
          say: "My favourite dish is shurpa. It's a hot soup with lamb and vegetables, and we usually eat it in winter.",
          prompt: "When does the speaker usually eat shurpa?",
          options: ["in summer", "in winter", "at the weekend"], answer: 1,
          hint: { en: "Listen to the end.", ru: "Слушайте конец.", uz: "Oxirini tinglang." },
          why: { en: "“We usually eat it in winter.”", ru: "«Мы обычно едим её зимой».", uz: "“Biz uni odatda qishda yeymiz.”" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-food-write-e15", kind: "dict", instr: DICT,
          say: "It smells wonderful when it's cooking.",
          answer: ["It smells wonderful when it's cooking.", "It smells wonderful when it is cooking."],
          hint: { en: "smell + adjective; it's = it is.", ru: "smell + прилагательное; it's = it is.", uz: "smell + sifat; it's = it is." },
          why: { en: "It smells wonderful (adjective) when it's cooking.", ru: "It smells wonderful (прилагательное) when it's cooking.", uz: "It smells wonderful (sifat) when it's cooking." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then talk for one minute about your own favourite dish, using the same phrases.",
          ru: "Послушайте и повторите. Затем минуту расскажите о своём любимом блюде теми же фразами.",
          uz: "Tinglang va takrorlang. Keyin xuddi shu iboralar bilan bir daqiqa o‘z sevimli taomingiz haqida gapiring.",
        },
        lines: [
          { voice: "f", text: "My favourite dish is lagman.", tr: { ru: "Моё любимое блюдо — лагман.", uz: "Mening sevimli taomim — lag‘mon." } },
          { voice: "m", text: "It's made with noodles, beef and vegetables.", tr: { ru: "Его готовят из лапши, говядины и овощей.", uz: "U lag‘mon xamiri, mol go‘shti va sabzavotlardan tayyorlanadi." } },
          { voice: "f2", text: "It tastes a little spicy, and it smells wonderful.", tr: { ru: "Он немного острый на вкус и чудесно пахнет.", uz: "Uning ta’mi biroz achchiq va hidi ajoyib." } },
          { voice: "m2", text: "We usually eat it on Fridays with the whole family.", tr: { ru: "Мы обычно едим его по пятницам всей семьёй.", uz: "Biz uni odatda juma kunlari butun oila bilan yeymiz." } },
          { voice: "f", text: "It reminds me of my grandfather.", tr: { ru: "Он напоминает мне о дедушке.", uz: "U menga bobomni eslatadi." } },
        ],
      },
      {
        t: "write", min: 80,
        prompt: {
          en: "Write about your favourite dish or a family recipe in three paragraphs (80–100 words). 1) What is it and when do you eat it? 2) What is it made with and how do you make it? 3) Why do you love it? Add a memory.",
          ru: "Напишите о своём любимом блюде или семейном рецепте в трёх абзацах (80–100 слов). 1) Что это и когда вы его едите? 2) Из чего и как его готовят? 3) Почему вы его любите? Добавьте воспоминание.",
          uz: "Sevimli taomingiz yoki oilaviy retsept haqida uch xatboshida yozing (80–100 so‘z). 1) Bu nima va qachon yeysiz? 2) U nimadan va qanday tayyorlanadi? 3) Nega uni yaxshi ko‘rasiz? Biror xotira qo‘shing.",
        },
        tips: [
          { en: "Follow the plan: What? → How? → Why? One paragraph for each.", ru: "Следуйте плану: Что? → Как? → Почему? По абзацу на каждый пункт.", uz: "Rejaga amal qiling: Nima? → Qanday? → Nega? Har biriga bitta xatboshi." },
          { en: "Use at least three taste words: delicious, spicy, juicy, crispy…", ru: "Используйте минимум три слова вкуса: delicious, spicy, juicy, crispy…", uz: "Kamida uchta ta’m so‘zini ishlating: delicious, spicy, juicy, crispy…" },
          { en: "Check: tastes + adjective, I really like (not I very like), reminds me of.", ru: "Проверьте: tastes + прилагательное, I really like (не I very like), reminds me of.", uz: "Tekshiring: tastes + sifat, I really like (I very like emas), reminds me of." },
        ],
        model: "My favourite dish is my mum's plov. It's the most famous Uzbek dish, and in our family we always cook it on Fridays and at Navruz.\n\nPlov is made with rice, lamb, yellow carrots, onions and a lot of oil. First, my mum fries the meat and the onions in a big kazan. Then she adds the carrots, cumin and water. Finally, she puts the rice on top and cooks it slowly under a lid.\n\nI really like plov because it smells wonderful and tastes rich and delicious. It also reminds me of big family dinners, when everybody sits together and talks for hours.",
        modelTr: {
          ru: "Моё любимое блюдо — мамин плов. Это самое известное узбекское блюдо, и в нашей семье мы всегда готовим его по пятницам и на Навруз. Плов готовят из риса, баранины, жёлтой моркови, лука и большого количества масла. Сначала мама обжаривает мясо и лук в большом казане. Потом она добавляет морковь, зиру и воду. Наконец, она кладёт сверху рис и медленно готовит его под крышкой. Мне очень нравится плов, потому что он чудесно пахнет и у него насыщенный, восхитительный вкус. А ещё он напоминает мне о больших семейных ужинах, когда все сидят вместе и разговаривают часами.",
          uz: "Mening sevimli taomim — onamning oshi. Bu eng mashhur o‘zbek taomi, oilamizda uni doim juma kunlari va Navro‘zda damlaymiz. Osh guruch, qo‘y go‘shti, sariq sabzi, piyoz va ko‘p yog‘dan tayyorlanadi. Avval onam katta qozonda go‘sht va piyozni qovuradi. Keyin sabzi, zira va suv qo‘shadi. Nihoyat, ustiga guruchni soladi va qopqoq ostida sekin damlaydi. Menga osh juda yoqadi, chunki uning hidi ajoyib, ta’mi esa to‘yimli va mazali. Bundan tashqari, u menga hamma birga o‘tirib, soatlab suhbatlashadigan katta oilaviy dasturxonlarni eslatadi.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-food-write-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["My favourite dish is a lagman.", "My favourite dish is lagman.", "My favourite dish are lagman."], answer: 1,
        hint: { en: "No article with the dish name.", ru: "Без артикля перед названием блюда.", uz: "Taom nomi oldidan artikl yo‘q." },
        why: { en: "Dish names like plov and lagman usually have no article: My favourite dish is lagman.", ru: "Перед названиями блюд (plov, lagman) обычно нет артикля: My favourite dish is lagman.", uz: "plov, lagman kabi taom nomlari oldidan odatda artikl qo‘yilmaydi: My favourite dish is lagman." },
      },
      {
        id: "a2-food-write-q2", kind: "fill",
        instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
        prompt: "Samsa is ___ with meat, onions and dough.",
        answer: ["made"],
        tr: { ru: "Самсу готовят из мяса, лука и теста.", uz: "Somsa go‘sht, piyoz va xamirdan tayyorlanadi." },
        hint: { en: "is ___ with + ingredients.", ru: "is ___ with + ингредиенты.", uz: "is ___ with + masalliqlar." },
        why: { en: "is made with + ingredients.", ru: "is made with + ингредиенты.", uz: "is made with + masalliqlar." },
      },
      {
        id: "a2-food-write-q3", kind: "fix", instr: FIX,
        sentence: "This cake tastes wonderfully with tea.", at: 3, answer: ["wonderful", "great", "good", "delicious"],
        hint: { en: "taste + adjective.", ru: "taste + прилагательное.", uz: "taste + sifat." },
        why: { en: "After taste use an adjective: This cake tastes wonderful with tea.", ru: "После taste — прилагательное: This cake tastes wonderful with tea.", uz: "taste dan keyin sifat: This cake tastes wonderful with tea." },
      },
      {
        id: "a2-food-write-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which is the best order for a text about your favourite dish?",
        options: ["why I love it → what it is → how it is made", "what it is → how it is made → why I love it", "how it is made → why I love it → what it is"], answer: 1,
        hint: { en: "What? → How? → Why?", ru: "Что? → Как? → Почему?", uz: "Nima? → Qanday? → Nega?" },
        why: { en: "First say what it is, then how it is made, and finish with why you love it.", ru: "Сначала — что это, затем — как готовят, в конце — почему вы его любите.", uz: "Avval — bu nima, keyin — qanday tayyorlanadi, oxirida — nega yaxshi ko‘rasiz." },
      },
      {
        id: "a2-food-write-q5", kind: "fill",
        instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushib qolgan predlogni yozing." },
        prompt: "Green tea always reminds me ___ Bukhara.",
        answer: ["of"],
        tr: { ru: "Зелёный чай всегда напоминает мне о Бухаре.", uz: "Ko‘k choy menga doim Buxoroni eslatadi." },
        hint: { en: "remind + person + ___ + thing.", ru: "remind + кого-то + ___ + что-то.", uz: "remind + kimgadir + ___ + nimanidir." },
        why: { en: "remind somebody of something: reminds me of Bukhara.", ru: "remind somebody of something: reminds me of Bukhara.", uz: "remind somebody of something: reminds me of Bukhara." },
      },
    ],
  },
];
