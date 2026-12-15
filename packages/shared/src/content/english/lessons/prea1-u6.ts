/* English Academy · unit prea1-u6 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "prea1-food", level: "prea1", unit: "prea1-u6", title: "Food and drink",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to name 11 kinds of food and drink and say what you like and don't like: I like tea. I don't like fish.",
      ru: "Вы сможете назвать 11 видов еды и напитков и сказать, что вы любите и что не любите: I like tea. I don't like fish.",
      uz: "Siz 11 xil ovqat va ichimlikni nomlay olasiz hamda nimani yoqtirishingiz va nimani yoqtirmasligingizni ayta olasiz: I like tea. I don't like fish.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Food and drink words", ru: "Слова: еда и напитки", uz: "So‘zlar: ovqat va ichimliklar" },
        body: {
          en: "Food: bread, rice, meat, chicken, fish, egg, soup. Drinks: water, milk, tea, juice. Most of these words have no a in front of them: we say bread, not a bread. Only egg is counted one by one: an egg, two eggs.",
          ru: "Еда: bread (хлеб), rice (рис), meat (мясо), chicken (курица), fish (рыба), egg (яйцо), soup (суп). Напитки: water (вода), milk (молоко), tea (чай), juice (сок). Перед большинством этих слов НЕ ставится a: говорим bread, а не a bread. Хлеб, рис, воду нельзя посчитать «одна, две». А вот яйца считаются: an egg — одно яйцо, two eggs — два яйца.",
          uz: "Ovqat: bread (non), rice (guruch), meat (go‘sht), chicken (tovuq go‘shti), fish (baliq), egg (tuxum), soup (sho‘rva). Ichimliklar: water (suv), milk (sut), tea (choy), juice (sharbat). Bu so‘zlarning ko‘pchiligidan oldin a qo‘yilmaydi: bread deymiz, a bread emas. Non, guruch, suvni «bitta, ikkita» deb sanab bo‘lmaydi. Tuxum esa sanaladi: an egg — bitta tuxum, two eggs — ikkita tuxum.",
        },
        rules: [
          { en: "No a: bread, rice, meat, water, milk, tea, juice, soup.", ru: "Без a: bread, rice, meat, water, milk, tea, juice, soup.", uz: "a siz: bread, rice, meat, water, milk, tea, juice, soup." },
          { en: "an egg (egg starts with a vowel sound) · two eggs.", ru: "an egg (egg начинается с гласного звука) · two eggs — два яйца.", uz: "an egg (egg unli tovush bilan boshlanadi) · two eggs — ikkita tuxum." },
          { en: "chicken and fish as food: no a. I like chicken. I like fish.", ru: "chicken и fish как еда — без a: I like chicken (курицу), I like fish (рыбу).", uz: "chicken va fish ovqat ma’nosida a siz keladi: I like chicken. I like fish." },
          { en: "Polite: Water, please. Tea, please.", ru: "Вежливая просьба: Water, please. — Воды, пожалуйста. Tea, please. — Чай, пожалуйста.", uz: "Muloyim so‘rash: Water, please. — Suv bering, iltimos. Tea, please. — Choy, iltimos." },
        ],
        pattern: "bread · rice · meat · chicken · fish · an egg · soup | water · milk · tea · juice",
      },
      {
        t: "explain",
        head: { en: "I like… / I don't like…", ru: "I like… / I don't like… — люблю / не люблю", uz: "I like… / I don't like… — yoqtiraman / yoqtirmayman" },
        body: {
          en: "Learn these as ready phrases. I like + food = it is good for me. I don't like + food = it is not good for me. Ask: Do you like…? Answer: Yes, I do. / No, I don't.",
          ru: "Запомните это как готовые фразы. I like + еда — «я люблю, мне нравится». I don't like + еда — «я не люблю, мне не нравится». Вопрос: Do you like…? — «Ты любишь…?». Ответ: Yes, I do. (Да.) / No, I don't. (Нет.) Важно: в английском НЕТ слова am в этих фразах. Не говорите «I am like» — это ошибка.",
          uz: "Bularni tayyor ibora sifatida yodlang. I like + ovqat — «men … ni yoqtiraman, yaxshi ko‘raman». I don't like + ovqat — «men … ni yoqtirmayman». Savol: Do you like…? — «Sen … ni yoqtirasanmi?». Javob: Yes, I do. (Ha.) / No, I don't. (Yo‘q.) Muhim: bu iboralarda am so‘zi YO‘Q. «I am like» demang — bu xato.",
        },
        rules: [
          { en: "I like tea. ✓ — I am like tea. ✗", ru: "I like tea. ✓ — I am like tea. ✗ (am не нужно)", uz: "I like tea. ✓ — I am like tea. ✗ (am kerak emas)" },
          { en: "I don't like milk. ✓ — I not like milk. ✗", ru: "I don't like milk. ✓ — I not like milk. ✗ (нужно don't)", uz: "I don't like milk. ✓ — I not like milk. ✗ (don't kerak)" },
          { en: "Do you like soup? — Yes, I do. / No, I don't.", ru: "Do you like soup? — Yes, I do. / No, I don't. (Короткий ответ: do / don't.)", uz: "Do you like soup? — Yes, I do. / No, I don't. (Qisqa javob: do / don't.)" },
          { en: "Food in general: no the. I like milk. (NOT I like the milk.)", ru: "Еда «вообще» — без the: I like milk. (НЕ I like the milk.)", uz: "Umuman ovqat haqida — the siz: I like milk. (I like the milk — XATO.)" },
        ],
        pattern: "I like + food · I don't like + food · Do you like + food?",
      },
      {
        t: "examples",
        items: [
          { en: "I like bread.", tr: { ru: "Я люблю хлеб.", uz: "Men nonni yaxshi ko‘raman." }, hl: "I like" },
          { en: "I like rice and chicken.", tr: { ru: "Я люблю рис и курицу.", uz: "Men guruch va tovuq go‘shtini yoqtiraman." }, hl: "rice and chicken" },
          {
            en: "I don't like fish.", tr: { ru: "Я не люблю рыбу.", uz: "Men baliqni yoqtirmayman." }, hl: "I don't like",
            note: { en: "don't = do not. Say it as one word: /dəʊnt/.", ru: "don't = do not. Произносится как одно слово, примерно «доунт».", uz: "don't = do not. Bitta so‘z kabi, taxminan «dount» deb aytiladi." },
          },
          { en: "I like tea with milk.", tr: { ru: "Я люблю чай с молоком.", uz: "Men sutli choyni yoqtiraman." }, hl: "tea with milk" },
          {
            en: "This is an egg.", tr: { ru: "Это яйцо.", uz: "Bu tuxum." }, hl: "an egg",
            note: { en: "an before a vowel sound: an egg.", ru: "an — перед гласным звуком: an egg.", uz: "an — unli tovushdan oldin: an egg." },
          },
          { en: "Water, please.", tr: { ru: "Воды, пожалуйста.", uz: "Suv bering, iltimos." }, hl: "Water, please" },
          { en: "Do you like soup? — Yes, I do.", tr: { ru: "Ты любишь суп? — Да.", uz: "Sho‘rvani yoqtirasanmi? — Ha." }, hl: "Do you like" },
          { en: "Do you like milk? — No, I don't.", tr: { ru: "Ты любишь молоко? — Нет.", uz: "Sutni yoqtirasanmi? — Yo‘q." }, hl: "No, I don't" },
          {
            en: "I like meat, but I don't like chicken.", tr: { ru: "Я люблю мясо, но не люблю курицу.", uz: "Men go‘shtni yoqtiraman, lekin tovuq go‘shtini yoqtirmayman." }, hl: "but",
            note: { en: "but joins a yes and a no.", ru: "but (но) соединяет «да» и «нет».", uz: "but (lekin) «ha» va «yo‘q»ni bog‘laydi." },
          },
          { en: "Apple juice, please.", tr: { ru: "Яблочный сок, пожалуйста.", uz: "Olma sharbati, iltimos." }, hl: "juice" },
          { en: "I like chicken soup.", tr: { ru: "Я люблю куриный суп.", uz: "Men tovuq sho‘rvasini yoqtiraman." }, hl: "chicken soup" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "bread", ipa: "/bred/", pos: "noun", def: { en: "food made from flour; we eat it every day", ru: "еда из муки, которую едят каждый день; в Узбекистане — лепёшка (non)", uz: "undan tayyorlanadigan ovqat; har kuni yeymiz (non)" }, tr: { ru: "хлеб", uz: "non" }, ex: "I like bread with tea.", exTr: { ru: "Я люблю хлеб с чаем.", uz: "Men nonni choy bilan yaxshi ko‘raman." } },
          { w: "rice", ipa: "/raɪs/", pos: "noun", def: { en: "small white grains; we cook plov with it", ru: "мелкие белые зёрна; из риса готовят плов", uz: "mayda oq donlar; undan palov pishiriladi" }, tr: { ru: "рис", uz: "guruch" }, ex: "Rice and meat, please.", exTr: { ru: "Рис и мясо, пожалуйста.", uz: "Guruch va go‘sht, iltimos." } },
          { w: "meat", ipa: "/miːt/", pos: "noun", def: { en: "food from animals, for example beef", ru: "еда из животных, например говядина", uz: "hayvondan olinadigan ovqat, masalan mol go‘shti" }, tr: { ru: "мясо", uz: "go‘sht" }, ex: "I like meat.", exTr: { ru: "Я люблю мясо.", uz: "Men go‘shtni yoqtiraman." } },
          { w: "chicken", ipa: "/ˈtʃɪk.ɪn/", pos: "noun", def: { en: "a bird; also its meat as food", ru: "курица — птица, а также её мясо как еда", uz: "tovuq — qush, shuningdek uning go‘shti" }, tr: { ru: "курица", uz: "tovuq" }, ex: "I like chicken and rice.", exTr: { ru: "Я люблю курицу с рисом.", uz: "Men tovuq go‘shti va guruchni yoqtiraman." } },
          { w: "fish", ipa: "/fɪʃ/", pos: "noun", def: { en: "an animal that lives in water; also its meat", ru: "животное, которое живёт в воде; и его мясо как еда", uz: "suvda yashaydigan jonivor; uning go‘shti ham" }, tr: { ru: "рыба", uz: "baliq" }, ex: "I don't like fish.", exTr: { ru: "Я не люблю рыбу.", uz: "Men baliqni yoqtirmayman." } },
          { w: "egg", ipa: "/eɡ/", pos: "noun", def: { en: "a round white thing from a chicken; we eat it", ru: "яйцо — его несёт курица, мы его едим", uz: "tovuq tuxumi; uni yeymiz" }, tr: { ru: "яйцо", uz: "tuxum" }, ex: "This is an egg.", exTr: { ru: "Это яйцо.", uz: "Bu tuxum." } },
          { w: "soup", ipa: "/suːp/", pos: "noun", def: { en: "hot food with a lot of water, eaten with a spoon", ru: "горячее блюдо с большим количеством жидкости, едят ложкой", uz: "ko‘p suyuqlikli issiq ovqat, qoshiq bilan yeyiladi" }, tr: { ru: "суп", uz: "sho‘rva" }, ex: "I like chicken soup.", exTr: { ru: "Я люблю куриный суп.", uz: "Men tovuq sho‘rvasini yoqtiraman." } },
          { w: "water", ipa: "/ˈwɔː.tə/", pos: "noun", def: { en: "the clear drink from the tap", ru: "прозрачный напиток из крана или бутылки", uz: "jo‘mrakdan yoki shishadan ichiladigan tiniq ichimlik" }, tr: { ru: "вода", uz: "suv" }, ex: "Water, please.", exTr: { ru: "Воды, пожалуйста.", uz: "Suv bering, iltimos." } },
          { w: "milk", ipa: "/mɪlk/", pos: "noun", def: { en: "a white drink from a cow", ru: "белый напиток, который дают коровы", uz: "sigirdan olinadigan oq ichimlik" }, tr: { ru: "молоко", uz: "sut" }, ex: "I like tea with milk.", exTr: { ru: "Я люблю чай с молоком.", uz: "Men sutli choyni yoqtiraman." } },
          { w: "tea", ipa: "/tiː/", pos: "noun", def: { en: "a hot drink; green or black", ru: "горячий напиток; зелёный или чёрный", uz: "issiq ichimlik; ko‘k yoki qora" }, tr: { ru: "чай", uz: "choy" }, ex: "Green tea, please.", exTr: { ru: "Зелёный чай, пожалуйста.", uz: "Ko‘k choy, iltimos." } },
          { w: "juice", ipa: "/dʒuːs/", pos: "noun", def: { en: "a drink from fruit", ru: "напиток из фруктов", uz: "mevadan tayyorlangan ichimlik" }, tr: { ru: "сок", uz: "sharbat" }, ex: "I like apple juice.", exTr: { ru: "Я люблю яблочный сок.", uz: "Men olma sharbatini yoqtiraman." } },
          { w: "like", ipa: "/laɪk/", pos: "verb", def: { en: "to think something is good", ru: "считать что-то хорошим, любить, нравиться", uz: "biror narsani yaxshi deb bilmoq, yoqtirmoq" }, tr: { ru: "любить, нравиться", uz: "yoqtirmoq" }, ex: "I like soup.", exTr: { ru: "Я люблю суп.", uz: "Men sho‘rvani yoqtiraman." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "Do you like soup, Timur?", tr: { ru: "Тимур, ты любишь суп?", uz: "Timur, sho‘rvani yoqtirasanmi?" } },
          { who: "Timur", voice: "m", text: "Yes, I do. I like chicken soup.", tr: { ru: "Да. Я люблю куриный суп.", uz: "Ha. Men tovuq sho‘rvasini yoqtiraman." } },
          { who: "Madina", voice: "f", text: "I don't like soup. I like rice and meat.", tr: { ru: "А я не люблю суп. Я люблю рис и мясо.", uz: "Men sho‘rvani yoqtirmayman. Men guruch va go‘shtni yoqtiraman." } },
          { who: "Timur", voice: "m", text: "Do you like tea?", tr: { ru: "Ты любишь чай?", uz: "Choyni yoqtirasanmi?" } },
          { who: "Madina", voice: "f", text: "No, I don't. Water, please.", tr: { ru: "Нет. Воды, пожалуйста.", uz: "Yo‘q. Suv bering, iltimos." } },
          { who: "Timur", voice: "m", text: "Tea and bread for me, please!", tr: { ru: "А мне чай и хлеб, пожалуйста!", uz: "Menga choy va non, iltimos!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I am like tea.", right: "I like tea.",
            why: { en: "like is the verb. Do not add am.", ru: "like — это глагол, am не нужно. В русском «я люблю» тоже нет «есть».", uz: "like — fe’l, am kerak emas. O‘zbekchada ham «men yoqtiraman» da ortiqcha so‘z yo‘q." },
          },
          {
            wrong: "I not like milk.", right: "I don't like milk.",
            why: { en: "Use don't before like, not only not.", ru: "Перед like нужно don't, а не просто not.", uz: "like dan oldin faqat not emas, don't kerak." },
          },
          {
            wrong: "I like a bread.", right: "I like bread.",
            why: { en: "We don't count bread, so no a.", ru: "Хлеб не считают штуками, поэтому a не ставится.", uz: "Non dona qilib sanalmaydi, shuning uchun a qo‘yilmaydi." },
          },
          {
            wrong: "This is a egg.", right: "This is an egg.",
            why: { en: "egg starts with a vowel sound, so use an.", ru: "egg начинается с гласного звука — нужно an.", uz: "egg unli tovush bilan boshlanadi — an kerak." },
          },
          {
            wrong: "I like the milk.", right: "I like milk.",
            why: { en: "Food in general: no the.", ru: "Когда говорим о еде вообще, the не нужен.", uz: "Umuman ovqat haqida gapirganda the kerak emas." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-food-e1", kind: "mc", instr: CHOOSE,
          prompt: "Which one is a drink?",
          options: ["bread", "rice", "juice", "egg"], answer: 2,
          hint: { en: "You drink it from a glass.", ru: "Его пьют из стакана.", uz: "Uni stakandan ichishadi." },
          why: { en: "juice is a drink. bread, rice and egg are food.", ru: "juice (сок) — напиток. bread, rice и egg — еда.", uz: "juice (sharbat) — ichimlik. bread, rice va egg — ovqat." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-food-e2", kind: "match",
          instr: { en: "Match the English word with its meaning.", ru: "Соедините английское слово с его значением.", uz: "Inglizcha so‘zni uning ma’nosi bilan moslang." },
          pairs: [
            { en: "bread", m: { en: "food made from flour", ru: "хлеб", uz: "non" } },
            { en: "milk", m: { en: "a white drink from a cow", ru: "молоко", uz: "sut" } },
            { en: "meat", m: { en: "food from animals", ru: "мясо", uz: "go‘sht" } },
            { en: "rice", m: { en: "small white grains", ru: "рис", uz: "guruch" } },
            { en: "soup", m: { en: "hot food you eat with a spoon", ru: "суп", uz: "sho‘rva" } },
          ],
          hint: { en: "Remember the word list from the lesson.", ru: "Вспомните список слов из урока.", uz: "Darsdagi so‘zlar ro‘yxatini eslang." },
          why: { en: "bread is made from flour, milk comes from a cow, meat comes from animals, rice is small white grains, soup is hot food for a spoon.", ru: "bread — хлеб, milk — молоко, meat — мясо, rice — рис, soup — суп.", uz: "bread — non, milk — sut, meat — go‘sht, rice — guruch, soup — sho‘rva." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-food-e3", kind: "fill",
          instr: { en: "Write a or an.", ru: "Впишите a или an.", uz: "a yoki an ni yozing." },
          prompt: "This is ___ egg.",
          answer: ["an"],
          tr: { ru: "Это яйцо.", uz: "Bu tuxum." },
          hint: { en: "egg starts with e — a vowel.", ru: "egg начинается с e — гласной.", uz: "egg e — unli harf bilan boshlanadi." },
          why: { en: "Before a vowel sound we use an: an egg.", ru: "Перед гласным звуком ставим an: an egg.", uz: "Unli tovushdan oldin an qo‘yiladi: an egg." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-food-e4", kind: "mc", instr: CHOOSE,
          prompt: "I ___ like fish.",
          options: ["don't", "not", "am not"], answer: 0,
          wrong: {
            1: { en: "not alone is not enough. You need don't.", ru: "Одного not мало — нужно don't.", uz: "Faqat not yetarli emas — don't kerak." },
            2: { en: "No am with like.", ru: "С like не нужно am.", uz: "like bilan am ishlatilmaydi." },
          },
          hint: { en: "do + not = ?", ru: "do + not = ?", uz: "do + not = ?" },
          why: { en: "I don't like fish. don't = do not.", ru: "I don't like fish. — Я не люблю рыбу. don't = do not.", uz: "I don't like fish. — Men baliqni yoqtirmayman. don't = do not." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-food-e5", kind: "multi",
          instr: { en: "Choose all the drinks.", ru: "Выберите все напитки.", uz: "Barcha ichimliklarni tanlang." },
          prompt: "Which are drinks?",
          options: ["water", "bread", "milk", "tea", "chicken"], answer: [0, 2, 3],
          hint: { en: "Three are drinks.", ru: "Напитков три.", uz: "Ichimliklar uchta." },
          why: { en: "water, milk and tea are drinks. bread and chicken are food.", ru: "water (вода), milk (молоко), tea (чай) — напитки. bread и chicken — еда.", uz: "water (suv), milk (sut), tea (choy) — ichimliklar. bread va chicken — ovqat." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-food-e6", kind: "order", instr: ORDER,
          words: ["I", "don't", "like", "soup"], extra: ["am"],
          tr: { ru: "Я не люблю суп.", uz: "Men sho‘rvani yoqtirmayman." },
          hint: { en: "I + don't + like + food. One word is extra.", ru: "I + don't + like + еда. Одно слово лишнее.", uz: "I + don't + like + ovqat. Bitta so‘z ortiqcha." },
          why: { en: "I don't like soup. am is extra — we never say am like.", ru: "I don't like soup. Слово am лишнее: am like не говорят.", uz: "I don't like soup. am ortiqcha: am like deyilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-food-e7", kind: "fill",
          instr: { en: "Complete the short answer with one word.", ru: "Дополните краткий ответ одним словом.", uz: "Qisqa javobni bitta so‘z bilan to‘ldiring." },
          prompt: "Do you like chicken? — Yes, I ___.",
          answer: ["do"],
          tr: { ru: "Ты любишь курицу? — Да.", uz: "Tovuq go‘shtini yoqtirasanmi? — Ha." },
          hint: { en: "The question starts with Do.", ru: "Вопрос начинается с Do.", uz: "Savol Do bilan boshlanadi." },
          why: { en: "Do you like…? — Yes, I do. / No, I don't.", ru: "Do you like…? — Yes, I do. / No, I don't. Отвечаем тем же словом do.", uz: "Do you like…? — Yes, I do. / No, I don't. Javobda o‘sha do so‘zi ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-food-e8", kind: "fix", instr: FIX,
          sentence: "I not like tea.", at: 1, answer: ["don't"],
          hint: { en: "Which word makes like negative?", ru: "Какое слово делает like отрицательным?", uz: "Qaysi so‘z like ni inkor qiladi?" },
          why: { en: "I don't like tea. We need don't, not only not.", ru: "I don't like tea. Нужно don't, а не просто not.", uz: "I don't like tea. Faqat not emas, don't kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-food-e9", kind: "fix", instr: FIX,
          sentence: "This is a egg.", at: 2, answer: ["an"],
          hint: { en: "Look at the first letter of egg.", ru: "Посмотрите на первую букву слова egg.", uz: "egg so‘zining birinchi harfiga qarang." },
          why: { en: "an egg — an before a vowel sound.", ru: "an egg — перед гласным звуком an.", uz: "an egg — unli tovushdan oldin an." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-food-e10", kind: "order", instr: ORDER_Q,
          words: ["Do", "you", "like", "milk"],
          tr: { ru: "Ты любишь молоко?", uz: "Sutni yoqtirasanmi?" },
          hint: { en: "Start with Do.", ru: "Начните с Do.", uz: "Do bilan boshlang." },
          why: { en: "Do you like milk? — Do comes first in the question.", ru: "Do you like milk? — В вопросе Do стоит первым.", uz: "Do you like milk? — Savolda Do birinchi keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-food-e11", kind: "listen", instr: LISTEN,
          say: "I like chicken, but I don't like fish.",
          prompt: "What does the person NOT like?",
          options: ["chicken", "fish", "rice"], answer: 1,
          hint: { en: "Listen for don't.", ru: "Слушайте слово don't.", uz: "don't so‘ziga quloq soling." },
          why: { en: "I don't like fish. Chicken is the food the person likes.", ru: "I don't like fish — рыбу человек не любит. Курицу он любит.", uz: "I don't like fish — u baliqni yoqtirmaydi. Tovuq go‘shtini esa yoqtiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-food-e12", kind: "listen", instr: LISTEN,
          say: "Bread and tea, please.",
          prompt: "What does the person want?",
          options: ["bread and milk", "bread and tea", "rice and tea"], answer: 1,
          hint: { en: "Two words: one food, one drink.", ru: "Два слова: одна еда и один напиток.", uz: "Ikki so‘z: bitta ovqat va bitta ichimlik." },
          why: { en: "Bread and tea, please. — хлеб и чай / non va choy.", ru: "Bread and tea, please. — Хлеб и чай, пожалуйста.", uz: "Bread and tea, please. — Non va choy, iltimos." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-food-e13", kind: "dict", instr: DICT,
          say: "I like tea with milk.",
          answer: ["I like tea with milk.", "I like tea with milk"],
          hint: { en: "Five words. with = с / bilan.", ru: "Пять слов. with = с.", uz: "Besh so‘z. with = bilan." },
          why: { en: "I like tea with milk. — sutli choy / чай с молоком.", ru: "I like tea with milk. — Я люблю чай с молоком.", uz: "I like tea with milk. — Men sutli choyni yoqtiraman." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-food-e14", kind: "mc", instr: CHOOSE,
          prompt: "A friend asks: Do you like soup? You don't like it. What do you say?",
          options: ["No, I don't.", "No, I not.", "No, I am not like."], answer: 0,
          wrong: {
            1: { en: "We need don't in the short answer.", ru: "В кратком ответе нужно don't.", uz: "Qisqa javobda don't kerak." },
            2: { en: "No am with like.", ru: "С like не бывает am.", uz: "like bilan am ishlatilmaydi." },
          },
          hint: { en: "Question with Do → answer with do / don't.", ru: "Вопрос с Do → ответ с do / don't.", uz: "Do bilan savol → do / don't bilan javob." },
          why: { en: "No, I don't. = I don't like soup.", ru: "No, I don't. = Нет, не люблю.", uz: "No, I don't. = Yo‘q, yoqtirmayman." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat each sentence. Then say it again with food that is true for you.",
          ru: "Послушайте и повторите каждое предложение. Потом скажите его ещё раз с едой, которую любите или не любите вы.",
          uz: "Har bir gapni tinglang va takrorlang. Keyin uni o‘zingiz yoqtiradigan yoki yoqtirmaydigan ovqat bilan yana ayting.",
        },
        lines: [
          { voice: "f", text: "I like bread.", tr: { ru: "Я люблю хлеб.", uz: "Men nonni yaxshi ko‘raman." } },
          { voice: "m", text: "I like rice and chicken.", tr: { ru: "Я люблю рис и курицу.", uz: "Men guruch va tovuq go‘shtini yoqtiraman." } },
          { voice: "f2", text: "I don't like fish.", tr: { ru: "Я не люблю рыбу.", uz: "Men baliqni yoqtirmayman." } },
          { voice: "m2", text: "Do you like milk? — No, I don't.", tr: { ru: "Ты любишь молоко? — Нет.", uz: "Sutni yoqtirasanmi? — Yo‘q." } },
          { voice: "f", text: "Water, please.", tr: { ru: "Воды, пожалуйста.", uz: "Suv bering, iltimos." } },
        ],
      },
      {
        t: "write", min: 12,
        prompt: {
          en: "Write 4 or 5 short sentences: three foods or drinks you like and two you don't like.",
          ru: "Напишите 4–5 коротких предложений: три блюда или напитка, которые вы любите, и два, которые не любите.",
          uz: "4–5 ta qisqa gap yozing: o‘zingiz yoqtiradigan uchta ovqat yoki ichimlik va yoqtirmaydigan ikkitasi haqida.",
        },
        tips: [
          { en: "Start with I like… or I don't like…", ru: "Начинайте с I like… или I don't like…", uz: "I like… yoki I don't like… bilan boshlang." },
          { en: "No a before bread, rice, water, milk.", ru: "Без a перед bread, rice, water, milk.", uz: "bread, rice, water, milk dan oldin a qo‘ymang." },
        ],
        model: "I like bread. I like rice and chicken. I like tea with milk. I don't like fish. I don't like soup.",
        modelTr: {
          ru: "Я люблю хлеб. Я люблю рис и курицу. Я люблю чай с молоком. Я не люблю рыбу. Я не люблю суп.",
          uz: "Men nonni yaxshi ko‘raman. Men guruch va tovuq go‘shtini yoqtiraman. Men sutli choyni yoqtiraman. Men baliqni yoqtirmayman. Men sho‘rvani yoqtirmayman.",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-food-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which one is food, not a drink?",
        options: ["milk", "water", "rice", "tea"], answer: 2,
        hint: { en: "You eat it with plov.", ru: "Из него готовят плов.", uz: "Undan palov pishiriladi." },
        why: { en: "rice is food. milk, water and tea are drinks.", ru: "rice (рис) — еда. milk, water, tea — напитки.", uz: "rice (guruch) — ovqat. milk, water, tea — ichimliklar." },
      },
      {
        id: "prea1-food-q2", kind: "mc", instr: CHOOSE,
        prompt: "This is ___ egg.",
        options: ["a", "an"], answer: 1,
        hint: { en: "egg starts with a vowel.", ru: "egg начинается с гласной.", uz: "egg unli harf bilan boshlanadi." },
        why: { en: "an egg — an before a vowel sound.", ru: "an egg — перед гласным звуком an.", uz: "an egg — unli tovushdan oldin an." },
      },
      {
        id: "prea1-food-q3", kind: "fill",
        instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
        prompt: "I ___ like milk. It is not good for me.",
        answer: ["don't", "do not"],
        tr: { ru: "Я не люблю молоко. Оно мне не нравится.", uz: "Men sutni yoqtirmayman. U menga yoqmaydi." },
        hint: { en: "A negative: do + not.", ru: "Отрицание: do + not.", uz: "Inkor: do + not." },
        why: { en: "I don't like milk. (don't = do not)", ru: "I don't like milk. (don't = do not)", uz: "I don't like milk. (don't = do not)" },
      },
      {
        id: "prea1-food-q4", kind: "order", instr: ORDER,
        words: ["I", "like", "chicken", "soup"], extra: ["am"],
        tr: { ru: "Я люблю куриный суп.", uz: "Men tovuq sho‘rvasini yoqtiraman." },
        hint: { en: "chicken soup = one dish. One word is extra.", ru: "chicken soup — одно блюдо. Одно слово лишнее.", uz: "chicken soup — bitta taom. Bitta so‘z ortiqcha." },
        why: { en: "I like chicken soup. No am.", ru: "I like chicken soup. Без am.", uz: "I like chicken soup. am siz." },
      },
      {
        id: "prea1-food-q5", kind: "listen", instr: LISTEN,
        say: "I don't like tea. Juice, please.",
        prompt: "What drink does the person want?",
        options: ["tea", "juice", "milk"], answer: 1,
        hint: { en: "Listen for please.", ru: "Слушайте, что стоит перед please.", uz: "please dan oldingi so‘zga quloq soling." },
        why: { en: "Juice, please. The person doesn't like tea.", ru: "Juice, please. — Сок, пожалуйста. Чай человек не любит.", uz: "Juice, please. — Sharbat, iltimos. U choyni yoqtirmaydi." },
      },
    ],
  },
  {
    id: "prea1-fruit", level: "prea1", unit: "prea1-u6", title: "Fruit and vegetables",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to name 10 fruits and vegetables, use a and an correctly (a banana, an apple) and ask for them at the bazaar.",
      ru: "Вы сможете назвать 10 фруктов и овощей, правильно ставить a и an (a banana, an apple) и попросить их на базаре.",
      uz: "Siz 10 ta meva va sabzavotni nomlay olasiz, a va an ni to‘g‘ri ishlata olasiz (a banana, an apple) va bozorda ularni so‘ray olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "a or an?", ru: "a или an?", uz: "a mi yoki an mi?" },
        body: {
          en: "Fruit: apple, banana, orange, grapes, melon. Vegetables: tomato, potato, carrot, onion, cucumber. For one thing, we say a or an. Use an when the word starts with a vowel sound (a, e, i, o, u): an apple, an orange, an onion. Use a before other sounds: a banana, a melon, a tomato.",
          ru: "Фрукты: apple (яблоко), banana (банан), orange (апельсин), grapes (виноград), melon (дыня). Овощи: tomato (помидор), potato (картофель), carrot (морковь), onion (лук), cucumber (огурец). Про одну штуку говорим a или an — в русском такого слова нет, но в английском без него нельзя. an — если слово начинается с гласного звука (a, e, i, o, u): an apple, an orange, an onion. a — во всех остальных случаях: a banana, a melon, a tomato.",
          uz: "Mevalar: apple (olma), banana (banan), orange (apelsin), grapes (uzum), melon (qovun). Sabzavotlar: tomato (pomidor), potato (kartoshka), carrot (sabzi), onion (piyoz), cucumber (bodring). Bitta narsa haqida a yoki an deymiz — o‘zbek tilida bunday so‘z yo‘q, lekin ingliz tilida u shart. an — so‘z unli tovush (a, e, i, o, u) bilan boshlansa: an apple, an orange, an onion. a — boshqa hollarda: a banana, a melon, a tomato.",
        },
        rules: [
          { en: "an + a, e, i, o, u sound: an apple, an orange, an onion.", ru: "an + гласный звук (a, e, i, o, u): an apple, an orange, an onion.", uz: "an + unli tovush (a, e, i, o, u): an apple, an orange, an onion." },
          { en: "a + other sounds: a banana, a melon, a carrot, a cucumber.", ru: "a + остальные звуки: a banana, a melon, a carrot, a cucumber.", uz: "a + boshqa tovushlar: a banana, a melon, a carrot, a cucumber." },
          { en: "onion sounds like /ˈʌn.jən/ — it starts with a vowel sound, so an onion.", ru: "onion звучит примерно как «аньен» — начинается с гласного звука, поэтому an onion.", uz: "onion taxminan «anyen» deb aytiladi — unli tovush bilan boshlanadi, shuning uchun an onion." },
        ],
        pattern: "a banana · a melon · a tomato | an apple · an orange · an onion",
      },
      {
        t: "explain",
        head: { en: "Two or more: -s and -es", ru: "Два и больше: -s и -es", uz: "Ikki va undan ko‘p: -s va -es" },
        body: {
          en: "For two or more, add -s: apples, bananas, carrots. Words that end in -o add -es: tomatoes, potatoes. Grapes is usually plural: I like grapes. When you talk about fruit in general, use the plural: I like apples.",
          ru: "Если штук две и больше, добавляем -s: apples, bananas, carrots. К словам на -o добавляем -es: tomatoes, potatoes. Внимание: по-русски «виноград» — одно слово, а по-английски обычно grapes (во множественном числе): I like grapes. Одна ягодка — a grape. Когда говорим о фруктах вообще, тоже берём множественное число: I like apples — Я люблю яблоки.",
          uz: "Ikki va undan ko‘p bo‘lsa, -s qo‘shiladi: apples, bananas, carrots. -o bilan tugaydigan so‘zlarga -es qo‘shiladi: tomatoes, potatoes. Diqqat: o‘zbekcha «uzum» birlikda, inglizcha esa odatda grapes (ko‘plikda): I like grapes. Bitta uzum doni — a grape. Mevalar haqida umuman gapirganda ham ko‘plik ishlatiladi: I like apples — Men olmani yaxshi ko‘raman.",
        },
        rules: [
          { en: "one apple → two apples · one carrot → three carrots", ru: "one apple → two apples · one carrot → three carrots", uz: "one apple → two apples · one carrot → three carrots" },
          { en: "-o → -oes: tomato → tomatoes, potato → potatoes", ru: "-o → -oes: tomato → tomatoes, potato → potatoes", uz: "-o → -oes: tomato → tomatoes, potato → potatoes" },
          { en: "grapes = виноград / uzum: I like grapes. (NOT I like grape.)", ru: "grapes = виноград: I like grapes. (НЕ I like grape.)", uz: "grapes = uzum: I like grapes. (I like grape — XATO.)" },
          { en: "Asking at the bazaar: Two melons, please. An onion, please.", ru: "На базаре: Two melons, please. — Две дыни, пожалуйста. An onion, please. — Одну луковицу, пожалуйста.", uz: "Bozorda: Two melons, please. — Ikkita qovun, iltimos. An onion, please. — Bitta piyoz, iltimos." },
        ],
        pattern: "apple → apples · tomato → tomatoes · grapes",
      },
      {
        t: "examples",
        items: [
          { en: "This is an apple.", tr: { ru: "Это яблоко.", uz: "Bu olma." }, hl: "an apple" },
          { en: "It's a banana.", tr: { ru: "Это банан.", uz: "Bu banan." }, hl: "a banana" },
          { en: "Is it an orange? — Yes, it is.", tr: { ru: "Это апельсин? — Да.", uz: "Bu apelsinmi? — Ha." }, hl: "an orange" },
          {
            en: "I like grapes.", tr: { ru: "Я люблю виноград.", uz: "Men uzumni yaxshi ko‘raman." }, hl: "grapes",
            note: { en: "grapes — plural in English.", ru: "grapes — во множественном числе, хотя «виноград» по-русски в единственном.", uz: "grapes — ko‘plikda, garchi o‘zbekcha «uzum» birlikda bo‘lsa ham." },
          },
          { en: "Two melons, please.", tr: { ru: "Две дыни, пожалуйста.", uz: "Ikkita qovun, iltimos." }, hl: "melons" },
          {
            en: "Three tomatoes, please.", tr: { ru: "Три помидора, пожалуйста.", uz: "Uchta pomidor, iltimos." }, hl: "tomatoes",
            note: { en: "tomato → tomatoes (-es).", ru: "tomato → tomatoes (-es).", uz: "tomato → tomatoes (-es)." },
          },
          { en: "Five potatoes and an onion, please.", tr: { ru: "Пять картофелин и одну луковицу, пожалуйста.", uz: "Beshta kartoshka va bitta piyoz, iltimos." }, hl: "an onion" },
          { en: "I like carrots.", tr: { ru: "Я люблю морковь.", uz: "Men sabzini yoqtiraman." }, hl: "carrots" },
          { en: "I don't like onions.", tr: { ru: "Я не люблю лук.", uz: "Men piyozni yoqtirmayman." }, hl: "onions" },
          { en: "A cucumber and a tomato, please.", tr: { ru: "Один огурец и один помидор, пожалуйста.", uz: "Bitta bodring va bitta pomidor, iltimos." }, hl: "A cucumber" },
          {
            en: "Melons from Uzbekistan are very sweet.", tr: { ru: "Дыни из Узбекистана очень сладкие.", uz: "O‘zbekiston qovunlari juda shirin." }, hl: "Melons",
            note: { en: "sweet = like sugar.", ru: "sweet = сладкий.", uz: "sweet = shirin." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "apple", ipa: "/ˈæp.əl/", pos: "noun", def: { en: "a round fruit, red, green or yellow", ru: "круглый фрукт — красный, зелёный или жёлтый", uz: "dumaloq meva — qizil, yashil yoki sariq" }, tr: { ru: "яблоко", uz: "olma" }, ex: "This is an apple.", exTr: { ru: "Это яблоко.", uz: "Bu olma." } },
          { w: "banana", ipa: "/bəˈnɑː.nə/", pos: "noun", def: { en: "a long yellow fruit", ru: "длинный жёлтый фрукт", uz: "uzun sariq meva" }, tr: { ru: "банан", uz: "banan" }, ex: "I like bananas.", exTr: { ru: "Я люблю бананы.", uz: "Men bananni yaxshi ko‘raman." } },
          { w: "orange", ipa: "/ˈɒr.ɪndʒ/", pos: "noun", def: { en: "a round orange fruit with a lot of juice", ru: "круглый оранжевый сочный фрукт", uz: "dumaloq, to‘q sariq, sersuv meva" }, tr: { ru: "апельсин", uz: "apelsin" }, ex: "An orange, please.", exTr: { ru: "Один апельсин, пожалуйста.", uz: "Bitta apelsin, iltimos." } },
          { w: "grapes", ipa: "/ɡreɪps/", pos: "noun (plural)", def: { en: "small green or purple fruit that grow together", ru: "мелкие зелёные или тёмные ягоды на одной грозди; по-английски обычно во множественном числе", uz: "bir shingilda o‘sadigan mayda yashil yoki qora mevalar; inglizchada odatda ko‘plikda" }, tr: { ru: "виноград", uz: "uzum" }, ex: "I like green grapes.", exTr: { ru: "Я люблю зелёный виноград.", uz: "Men yashil uzumni yoqtiraman." } },
          { w: "melon", ipa: "/ˈmel.ən/", pos: "noun", def: { en: "a big sweet yellow fruit", ru: "большой сладкий жёлтый плод", uz: "katta shirin sariq meva" }, tr: { ru: "дыня", uz: "qovun" }, ex: "Two melons, please.", exTr: { ru: "Две дыни, пожалуйста.", uz: "Ikkita qovun, iltimos." } },
          { w: "tomato", ipa: "/təˈmɑː.təʊ/", pos: "noun", def: { en: "a round red vegetable for salad", ru: "круглый красный овощ для салата", uz: "salat uchun dumaloq qizil sabzavot" }, tr: { ru: "помидор", uz: "pomidor" }, ex: "Three tomatoes, please.", exTr: { ru: "Три помидора, пожалуйста.", uz: "Uchta pomidor, iltimos." } },
          { w: "potato", ipa: "/pəˈteɪ.təʊ/", pos: "noun", def: { en: "a brown vegetable from the ground; we cook it", ru: "коричневый овощ, растёт в земле; его варят и жарят", uz: "yerda o‘sadigan jigarrang sabzavot; uni qaynatib yoki qovurib yeymiz" }, tr: { ru: "картофель", uz: "kartoshka" }, ex: "I like potatoes.", exTr: { ru: "Я люблю картошку.", uz: "Men kartoshkani yoqtiraman." } },
          { w: "carrot", ipa: "/ˈkær.ət/", pos: "noun", def: { en: "a long orange vegetable; it is in plov", ru: "длинный оранжевый овощ; его кладут в плов", uz: "uzun to‘q sariq sabzavot; palovga solinadi" }, tr: { ru: "морковь", uz: "sabzi" }, ex: "Plov has carrots in it.", exTr: { ru: "В плове есть морковь.", uz: "Palovda sabzi bor." } },
          { w: "onion", ipa: "/ˈʌn.jən/", pos: "noun", def: { en: "a round vegetable; it can make you cry", ru: "круглый овощ; от него текут слёзы", uz: "dumaloq sabzavot; uni to‘g‘raganda ko‘zdan yosh chiqadi" }, tr: { ru: "лук", uz: "piyoz" }, ex: "An onion, please.", exTr: { ru: "Одну луковицу, пожалуйста.", uz: "Bitta piyoz, iltimos." } },
          { w: "cucumber", ipa: "/ˈkjuː.kʌm.bə/", pos: "noun", def: { en: "a long green vegetable for salad", ru: "длинный зелёный овощ для салата", uz: "salat uchun uzun yashil sabzavot" }, tr: { ru: "огурец", uz: "bodring" }, ex: "A cucumber and a tomato, please.", exTr: { ru: "Огурец и помидор, пожалуйста.", uz: "Bitta bodring va bitta pomidor, iltimos." } },
          { w: "fruit", ipa: "/fruːt/", pos: "noun", def: { en: "sweet food from a tree or plant: apples, grapes…", ru: "сладкие плоды с дерева или куста: яблоки, виноград…", uz: "daraxt yoki o‘simlikning shirin mevasi: olma, uzum…" }, tr: { ru: "фрукты", uz: "meva" }, ex: "I like fruit.", exTr: { ru: "Я люблю фрукты.", uz: "Men mevani yaxshi ko‘raman." } },
          { w: "vegetable", ipa: "/ˈvedʒ.tə.bəl/", pos: "noun", def: { en: "a plant we cook or put in salad: potatoes, onions…", ru: "овощ — растение для супа или салата: картофель, лук…", uz: "sabzavot — sho‘rva yoki salat uchun o‘simlik: kartoshka, piyoz…" }, tr: { ru: "овощ", uz: "sabzavot" }, ex: "A carrot is a vegetable.", exTr: { ru: "Морковь — это овощ.", uz: "Sabzi — sabzavot." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Seller", voice: "m", text: "Hello! Melons? Grapes?", tr: { ru: "Здравствуйте! Дыни? Виноград?", uz: "Assalomu alaykum! Qovun? Uzum?" } },
          { who: "Dilnoza", voice: "f", text: "Hello! Two melons, please.", tr: { ru: "Здравствуйте! Две дыни, пожалуйста.", uz: "Assalomu alaykum! Ikkita qovun, iltimos." } },
          { who: "Seller", voice: "m", text: "Here you are. And grapes? They are very sweet.", tr: { ru: "Вот, пожалуйста. А виноград? Он очень сладкий.", uz: "Mana, oling. Uzum-chi? U juda shirin." } },
          { who: "Dilnoza", voice: "f", text: "No, thank you. I don't like grapes. Three tomatoes and a cucumber, please.", tr: { ru: "Нет, спасибо. Я не люблю виноград. Три помидора и один огурец, пожалуйста.", uz: "Yo‘q, rahmat. Men uzumni yoqtirmayman. Uchta pomidor va bitta bodring, iltimos." } },
          { who: "Seller", voice: "m", text: "Potatoes? Onions?", tr: { ru: "Картошку? Лук?", uz: "Kartoshka? Piyoz?" } },
          { who: "Dilnoza", voice: "f", text: "Yes. Five potatoes and an onion, please.", tr: { ru: "Да. Пять картофелин и одну луковицу, пожалуйста.", uz: "Ha. Beshta kartoshka va bitta piyoz, iltimos." } },
          { who: "Seller", voice: "m", text: "Here you are. Thank you!", tr: { ru: "Пожалуйста. Спасибо!", uz: "Mana, oling. Rahmat!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I want a apple.", right: "I want an apple.",
            why: { en: "apple starts with a vowel sound: an apple.", ru: "apple начинается с гласного звука: an apple.", uz: "apple unli tovush bilan boshlanadi: an apple." },
          },
          {
            wrong: "It's a onion.", right: "It's an onion.",
            why: { en: "onion starts with a vowel sound /ʌ/: an onion.", ru: "onion начинается с гласного звука /ʌ/: an onion.", uz: "onion unli /ʌ/ tovushi bilan boshlanadi: an onion." },
          },
          {
            wrong: "I like grape.", right: "I like grapes.",
            why: { en: "In English we usually say grapes (plural).", ru: "По-русски «виноград» — единственное число, а по-английски обычно grapes.", uz: "O‘zbekcha «uzum» birlikda, inglizchada esa odatda grapes (ko‘plik)." },
          },
          {
            wrong: "Two tomatos, please.", right: "Two tomatoes, please.",
            why: { en: "tomato and potato add -es: tomatoes, potatoes.", ru: "tomato и potato получают -es: tomatoes, potatoes.", uz: "tomato va potato ga -es qo‘shiladi: tomatoes, potatoes." },
          },
          {
            wrong: "It is banana.", right: "It is a banana.",
            why: { en: "One thing needs a or an. Russian and Uzbek have no such word, so we often forget it.", ru: "Перед одним предметом нужен a или an. В русском этого слова нет, поэтому его часто забывают.", uz: "Bitta narsadan oldin a yoki an kerak. O‘zbek tilida bunday so‘z yo‘q, shuning uchun uni ko‘p unutishadi." },
          },
          {
            wrong: "I like apple.", right: "I like apples.",
            why: { en: "Fruit in general: use the plural. I like apples.", ru: "О фруктах вообще говорим во множественном числе: I like apples.", uz: "Mevalar haqida umuman gapirganda ko‘plik ishlatiladi: I like apples." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-fruit-e1", kind: "mc", instr: CHOOSE,
          prompt: "___ apple",
          options: ["a", "an"], answer: 1,
          wrong: { 0: { en: "apple starts with a vowel sound — use an.", ru: "apple начинается с гласного — нужно an.", uz: "apple unli bilan boshlanadi — an kerak." } },
          hint: { en: "a, e, i, o, u at the start → an.", ru: "a, e, i, o, u в начале → an.", uz: "Boshida a, e, i, o, u → an." },
          why: { en: "an apple — apple starts with a vowel sound.", ru: "an apple — apple начинается с гласного звука.", uz: "an apple — apple unli tovush bilan boshlanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-fruit-e2", kind: "mc", instr: CHOOSE,
          prompt: "___ banana",
          options: ["a", "an"], answer: 0,
          wrong: { 1: { en: "banana starts with b — not a vowel. Use a.", ru: "banana начинается с b — это не гласная. Нужно a.", uz: "banana b bilan boshlanadi — bu unli emas. a kerak." } },
          hint: { en: "Look at the first letter: b.", ru: "Первая буква — b.", uz: "Birinchi harf — b." },
          why: { en: "a banana — b is not a vowel.", ru: "a banana — b не гласная.", uz: "a banana — b unli emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-fruit-e3", kind: "match",
          instr: { en: "Match the English word with its meaning.", ru: "Соедините английское слово с его значением.", uz: "Inglizcha so‘zni uning ma’nosi bilan moslang." },
          pairs: [
            { en: "melon", m: { en: "a big sweet yellow fruit", ru: "дыня", uz: "qovun" } },
            { en: "grapes", m: { en: "small fruit that grow together", ru: "виноград", uz: "uzum" } },
            { en: "carrot", m: { en: "a long orange vegetable", ru: "морковь", uz: "sabzi" } },
            { en: "onion", m: { en: "a vegetable that makes you cry", ru: "лук", uz: "piyoz" } },
            { en: "cucumber", m: { en: "a long green vegetable", ru: "огурец", uz: "bodring" } },
          ],
          hint: { en: "Remember the bazaar dialogue.", ru: "Вспомните диалог на базаре.", uz: "Bozordagi suhbatni eslang." },
          why: { en: "melon — qovun, grapes — uzum, carrot — sabzi, onion — piyoz, cucumber — bodring.", ru: "melon — дыня, grapes — виноград, carrot — морковь, onion — лук, cucumber — огурец.", uz: "melon — qovun, grapes — uzum, carrot — sabzi, onion — piyoz, cucumber — bodring." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-fruit-e4", kind: "multi",
          instr: { en: "Choose all the vegetables.", ru: "Выберите все овощи.", uz: "Barcha sabzavotlarni tanlang." },
          prompt: "Which are vegetables?",
          options: ["apple", "potato", "carrot", "melon", "cucumber"], answer: [1, 2, 4],
          hint: { en: "Three are vegetables; two are sweet fruit.", ru: "Овощей три, сладких фруктов два.", uz: "Sabzavot uchta, shirin meva ikkita." },
          why: { en: "potato, carrot and cucumber are vegetables. apple and melon are fruit.", ru: "potato, carrot и cucumber — овощи. apple и melon — фрукты.", uz: "potato, carrot va cucumber — sabzavotlar. apple va melon — mevalar." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-fruit-e5", kind: "fill",
          instr: { en: "Write a or an.", ru: "Впишите a или an.", uz: "a yoki an ni yozing." },
          prompt: "Is it ___ orange? — Yes, it is.",
          answer: ["an"],
          tr: { ru: "Это апельсин? — Да.", uz: "Bu apelsinmi? — Ha." },
          hint: { en: "orange starts with o.", ru: "orange начинается с o.", uz: "orange o bilan boshlanadi." },
          why: { en: "an orange — o is a vowel.", ru: "an orange — o гласная.", uz: "an orange — o unli harf." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-fruit-e6", kind: "fill",
          instr: { en: "Write the word for two or more (potato).", ru: "Напишите слово во множественном числе (potato).", uz: "So‘zni ko‘plikda yozing (potato)." },
          prompt: "Four ___, please.",
          answer: ["potatoes"],
          tr: { ru: "Четыре картофелины, пожалуйста.", uz: "To‘rtta kartoshka, iltimos." },
          hint: { en: "potato ends in -o → -es.", ru: "potato оканчивается на -o → -es.", uz: "potato -o bilan tugaydi → -es." },
          why: { en: "potato → potatoes, like tomato → tomatoes.", ru: "potato → potatoes, как tomato → tomatoes.", uz: "potato → potatoes, xuddi tomato → tomatoes kabi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-fruit-e7", kind: "fix", instr: FIX,
          sentence: "I like grape.", at: 2, answer: ["grapes"],
          hint: { en: "In English it is usually plural.", ru: "В английском это слово обычно во множественном числе.", uz: "Ingliz tilida bu so‘z odatda ko‘plikda." },
          why: { en: "I like grapes. — виноград / uzum = grapes.", ru: "I like grapes. — «виноград» по-английски grapes.", uz: "I like grapes. — «uzum» inglizcha grapes." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-fruit-e8", kind: "fix", instr: FIX,
          sentence: "It is a onion.", at: 2, answer: ["an"],
          hint: { en: "Say onion aloud. What is the first sound?", ru: "Скажите onion вслух. Какой первый звук?", uz: "onion ni ovoz chiqarib ayting. Birinchi tovush qanday?" },
          why: { en: "an onion — onion starts with a vowel sound.", ru: "an onion — onion начинается с гласного звука.", uz: "an onion — onion unli tovush bilan boshlanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-fruit-e9", kind: "order", instr: ORDER,
          words: ["This", "is", "an", "orange"], extra: ["a"],
          tr: { ru: "Это апельсин.", uz: "Bu apelsin." },
          hint: { en: "a or an? One is extra.", ru: "a или an? Одно лишнее.", uz: "a mi, an mi? Bittasi ortiqcha." },
          why: { en: "This is an orange. orange starts with a vowel, so a is extra.", ru: "This is an orange. orange начинается с гласной, поэтому a лишнее.", uz: "This is an orange. orange unli bilan boshlanadi, shuning uchun a ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-fruit-e10", kind: "mc", instr: CHOOSE,
          prompt: "Which is correct?",
          options: ["two tomatoes", "two tomatos", "two tomato"], answer: 0,
          wrong: {
            1: { en: "Words in -o like tomato add -es.", ru: "К словам на -o, как tomato, добавляем -es.", uz: "tomato kabi -o bilan tugaydigan so‘zlarga -es qo‘shiladi." },
            2: { en: "Two needs the plural.", ru: "После two нужно множественное число.", uz: "two dan keyin ko‘plik kerak." },
          },
          hint: { en: "tomato ends in -o.", ru: "tomato оканчивается на -o.", uz: "tomato -o bilan tugaydi." },
          why: { en: "tomato → tomatoes.", ru: "tomato → tomatoes.", uz: "tomato → tomatoes." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-fruit-e11", kind: "order", instr: ORDER,
          words: ["I", "don't", "like", "onions"], extra: ["not"],
          tr: { ru: "Я не люблю лук.", uz: "Men piyozni yoqtirmayman." },
          hint: { en: "I + don't + like + … One word is extra.", ru: "I + don't + like + … Одно слово лишнее.", uz: "I + don't + like + … Bitta so‘z ortiqcha." },
          why: { en: "I don't like onions. not is extra — don't already has it.", ru: "I don't like onions. not лишнее — оно уже есть в don't.", uz: "I don't like onions. not ortiqcha — u don't ichida bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-fruit-e12", kind: "listen", instr: LISTEN,
          say: "Three apples and a melon, please.",
          prompt: "How many apples?",
          options: ["two", "three", "four"], answer: 1,
          hint: { en: "Listen to the number before apples.", ru: "Слушайте число перед apples.", uz: "apples dan oldingi songa quloq soling." },
          why: { en: "Three apples and a melon.", ru: "Three apples — три яблока, a melon — одна дыня.", uz: "Three apples — uchta olma, a melon — bitta qovun." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-fruit-e13", kind: "listen", instr: LISTEN,
          say: "I don't like onions, but I like carrots.",
          prompt: "What does the person like?",
          options: ["onions", "carrots", "cucumbers"], answer: 1,
          hint: { en: "but changes no to yes.", ru: "После but идёт «да».", uz: "but dan keyin «ha» keladi." },
          why: { en: "…but I like carrots. Onions — no.", ru: "…but I like carrots — морковь любит, лук нет.", uz: "…but I like carrots — sabzini yoqtiradi, piyozni yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-fruit-e14", kind: "dict", instr: DICT,
          say: "An apple and two bananas, please.",
          answer: ["An apple and two bananas, please.", "An apple and 2 bananas, please."],
          hint: { en: "an + apple, two + bananas.", ru: "an + apple, two + bananas.", uz: "an + apple, two + bananas." },
          why: { en: "An apple and two bananas, please.", ru: "An apple and two bananas, please. — Одно яблоко и два банана, пожалуйста.", uz: "An apple and two bananas, please. — Bitta olma va ikkita banan, iltimos." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "You are Dilnoza at the bazaar. Read her lines aloud. Then ask for the fruit and vegetables you want.",
          ru: "Вы — Дилноза на базаре. Читайте её реплики вслух. Потом попросите те фрукты и овощи, которые нужны вам.",
          uz: "Siz bozordagi Dilnozasiz. Uning gaplarini ovoz chiqarib o‘qing. Keyin o‘zingizga kerakli meva va sabzavotlarni so‘rang.",
        },
        lines: [
          { who: "Seller", voice: "m", text: "Hello! Apples? Melons?", tr: { ru: "Здравствуйте! Яблоки? Дыни?", uz: "Assalomu alaykum! Olma? Qovun?" } },
          { who: "Dilnoza", voice: "f", text: "Hello! A melon and four apples, please.", tr: { ru: "Здравствуйте! Одну дыню и четыре яблока, пожалуйста.", uz: "Assalomu alaykum! Bitta qovun va to‘rtta olma, iltimos." } },
          { who: "Seller", voice: "m", text: "Tomatoes? Cucumbers?", tr: { ru: "Помидоры? Огурцы?", uz: "Pomidor? Bodring?" } },
          { who: "Dilnoza", voice: "f", text: "Two tomatoes and an onion, please.", tr: { ru: "Два помидора и одну луковицу, пожалуйста.", uz: "Ikkita pomidor va bitta piyoz, iltimos." } },
          { who: "Seller", voice: "m", text: "Here you are.", tr: { ru: "Вот, пожалуйста.", uz: "Mana, oling." } },
          { who: "Dilnoza", voice: "f", text: "Thank you!", tr: { ru: "Спасибо!", uz: "Rahmat!" } },
        ],
      },
      {
        t: "write", min: 12,
        prompt: {
          en: "Write a short bazaar list (with a, an or a number) and say which fruit you like.",
          ru: "Напишите короткий список покупок на базаре (с a, an или числом) и скажите, какие фрукты вы любите.",
          uz: "Bozor uchun qisqa ro‘yxat yozing (a, an yoki son bilan) va qaysi mevalarni yoqtirishingizni ayting.",
        },
        tips: [
          { en: "an before a vowel sound: an apple, an onion.", ru: "an перед гласным звуком: an apple, an onion.", uz: "Unli tovushdan oldin an: an apple, an onion." },
          { en: "Two or more: -s or -es: carrots, tomatoes.", ru: "Два и больше: -s или -es: carrots, tomatoes.", uz: "Ikki va undan ko‘p: -s yoki -es: carrots, tomatoes." },
        ],
        model: "A melon, an onion, three carrots and two tomatoes, please. I like grapes and apples. I don't like bananas.",
        modelTr: {
          ru: "Одну дыню, одну луковицу, три морковки и два помидора, пожалуйста. Я люблю виноград и яблоки. Я не люблю бананы.",
          uz: "Bitta qovun, bitta piyoz, uchta sabzi va ikkita pomidor, iltimos. Men uzum va olmani yaxshi ko‘raman. Men bananni yoqtirmayman.",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-fruit-q1", kind: "mc", instr: CHOOSE,
        prompt: "It's ___ onion.",
        options: ["a", "an"], answer: 1,
        hint: { en: "First sound of onion?", ru: "Первый звук слова onion?", uz: "onion ning birinchi tovushi?" },
        why: { en: "an onion — vowel sound.", ru: "an onion — гласный звук.", uz: "an onion — unli tovush." },
      },
      {
        id: "prea1-fruit-q2", kind: "fill",
        instr: { en: "Write the word for two or more (tomato).", ru: "Напишите слово во множественном числе (tomato).", uz: "So‘zni ko‘plikda yozing (tomato)." },
        prompt: "Two ___, please.",
        answer: ["tomatoes"],
        tr: { ru: "Два помидора, пожалуйста.", uz: "Ikkita pomidor, iltimos." },
        hint: { en: "-o → -oes.", ru: "-o → -oes.", uz: "-o → -oes." },
        why: { en: "tomato → tomatoes.", ru: "tomato → tomatoes.", uz: "tomato → tomatoes." },
      },
      {
        id: "prea1-fruit-q3", kind: "mc", instr: CHOOSE,
        prompt: "Which one is a fruit?",
        options: ["potato", "onion", "melon", "carrot"], answer: 2,
        hint: { en: "It is big, yellow and sweet.", ru: "Большая, жёлтая и сладкая.", uz: "Katta, sariq va shirin." },
        why: { en: "melon is a fruit. The others are vegetables.", ru: "melon (дыня) — фрукт. Остальные — овощи.", uz: "melon (qovun) — meva. Qolganlari — sabzavotlar." },
      },
      {
        id: "prea1-fruit-q4", kind: "fix", instr: FIX,
        sentence: "I like grape and melons.", at: 2, answer: ["grapes"],
        hint: { en: "One word must be plural.", ru: "Одно слово должно быть во множественном числе.", uz: "Bir so‘z ko‘plikda bo‘lishi kerak." },
        why: { en: "I like grapes and melons. — grapes is plural.", ru: "I like grapes and melons. — grapes во множественном числе.", uz: "I like grapes and melons. — grapes ko‘plikda." },
      },
      {
        id: "prea1-fruit-q5", kind: "listen", instr: LISTEN,
        say: "A cucumber and five potatoes, please.",
        prompt: "How many potatoes?",
        options: ["one", "four", "five"], answer: 2,
        hint: { en: "Listen to the number before potatoes.", ru: "Слушайте число перед potatoes.", uz: "potatoes dan oldingi songa quloq soling." },
        why: { en: "five potatoes — and one cucumber.", ru: "five potatoes — пять картофелин, и один огурец.", uz: "five potatoes — beshta kartoshka va bitta bodring." },
      },
    ],
  },
  {
    id: "prea1-animals", level: "prea1", unit: "prea1-u6", title: "Animals",
    mins: 15, skills: ["vocabulary", "reading", "speaking"],
    goal: {
      en: "You will be able to name 10 animals, say one or many (a cat, two cats, two sheep) and read a short text about a farm.",
      ru: "Вы сможете назвать 10 животных, сказать «один» или «много» (a cat, two cats, two sheep) и прочитать короткий текст о ферме.",
      uz: "Siz 10 ta hayvonni nomlay olasiz, «bitta» yoki «ko‘p» deya olasiz (a cat, two cats, two sheep) va ferma haqidagi qisqa matnni o‘qiy olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Pets, farm animals and zoo animals", ru: "Домашние, фермерские и дикие животные", uz: "Uy, ferma va hayvonot bog‘i hayvonlari" },
        body: {
          en: "Learn the animals in three groups. Pets (at home): cat, dog, bird, fish. Farm animals: horse, cow, sheep. Zoo animals: lion, elephant, monkey. For one animal, say a or an: a dog, a horse, an elephant.",
          ru: "Учите животных группами — так легче запомнить. Pets — домашние питомцы: cat (кошка), dog (собака), bird (птица), fish (рыба). Farm — ферма: horse (лошадь), cow (корова), sheep (овца). Zoo — зоопарк: lion (лев), elephant (слон), monkey (обезьяна). Перед одним животным ставим a или an: a dog, a horse, an elephant. В русском такого слова нет, поэтому не забывайте его!",
          uz: "Hayvonlarni guruhlab o‘rganing — shunda oson eslab qolasiz. Pets — uy hayvonlari: cat (mushuk), dog (it), bird (qush), fish (baliq). Farm — ferma: horse (ot), cow (sigir), sheep (qo‘y). Zoo — hayvonot bog‘i: lion (sher), elephant (fil), monkey (maymun). Bitta hayvondan oldin a yoki an qo‘yiladi: a dog, a horse, an elephant. O‘zbek tilida bunday so‘z yo‘q, shuning uchun uni unutmang!",
        },
        rules: [
          { en: "It's a cat. (NOT It's cat.)", ru: "It's a cat. — Это кошка. (НЕ It's cat.)", uz: "It's a cat. — Bu mushuk. (It's cat — XATO.)" },
          { en: "an elephant — elephant starts with a vowel sound.", ru: "an elephant — слово начинается с гласного звука.", uz: "an elephant — so‘z unli tovush bilan boshlanadi." },
          { en: "Pets: cat, dog, bird, fish · Farm: horse, cow, sheep · Zoo: lion, elephant, monkey", ru: "Питомцы: cat, dog, bird, fish · Ферма: horse, cow, sheep · Зоопарк: lion, elephant, monkey", uz: "Uy hayvonlari: cat, dog, bird, fish · Ferma: horse, cow, sheep · Hayvonot bog‘i: lion, elephant, monkey" },
        ],
        pattern: "It's a dog. · It's an elephant.",
      },
      {
        t: "explain",
        head: { en: "One and many: cats, sheep, fish", ru: "Один и много: cats, sheep, fish", uz: "Bitta va ko‘p: cats, sheep, fish" },
        body: {
          en: "For two or more animals, add -s: cats, dogs, cows, birds, lions, elephants, monkeys. After s, the -es sound is /ɪz/: horses. Two words do not change: one sheep → two sheep, one fish → three fish. To talk about animals in general, use the plural: I like dogs.",
          ru: "Если животных два и больше, добавляем -s: cats, dogs, cows, birds, lions, elephants, monkeys. В слове horses окончание звучит как /ɪз/: «хорсиз». Два слова НЕ меняются: one sheep → two sheep (две овцы), one fish → three fish (три рыбы). Слов «sheeps» и «fishes» здесь говорить не нужно. Когда говорим о животных вообще, берём множественное число: I like dogs — Я люблю собак.",
          uz: "Ikki va undan ko‘p hayvon bo‘lsa, -s qo‘shiladi: cats, dogs, cows, birds, lions, elephants, monkeys. horses so‘zida qo‘shimcha /ɪz/ — «horsiz» deb aytiladi. Ikki so‘z O‘ZGARMAYDI: one sheep → two sheep (ikkita qo‘y), one fish → three fish (uchta baliq). «sheeps» va «fishes» demang. Hayvonlar haqida umuman gapirganda ko‘plik ishlatiladi: I like dogs — Men itlarni yaxshi ko‘raman.",
        },
        rules: [
          { en: "cat → cats · dog → dogs · horse → horses /ˈhɔː.sɪz/", ru: "cat → cats · dog → dogs · horse → horses («хорсиз»)", uz: "cat → cats · dog → dogs · horse → horses («horsiz»)" },
          { en: "monkey → monkeys (just -s, no -ies).", ru: "monkey → monkeys (просто -s, без -ies).", uz: "monkey → monkeys (faqat -s, -ies emas)." },
          { en: "sheep → sheep · fish → fish (no change!)", ru: "sheep → sheep · fish → fish (не меняются!)", uz: "sheep → sheep · fish → fish (o‘zgarmaydi!)" },
          { en: "Many animals: They are cows. Look! Five sheep!", ru: "Много животных: They are cows. — Это коровы. Look! Five sheep! — Смотри! Пять овец!", uz: "Ko‘p hayvon: They are cows. — Bular sigirlar. Look! Five sheep! — Qara! Beshta qo‘y!" },
        ],
        pattern: "a cat → two cats · a sheep → two sheep · a fish → two fish",
      },
      {
        t: "examples",
        items: [
          {
            en: "It's a cat.", tr: { ru: "Это кошка.", uz: "Bu mushuk." }, hl: "a cat",
            note: { en: "Don't forget a.", ru: "Не забывайте a.", uz: "a ni unutmang." },
          },
          { en: "I like dogs.", tr: { ru: "Я люблю собак.", uz: "Men itlarni yaxshi ko‘raman." }, hl: "dogs" },
          { en: "This is a horse. It is very big.", tr: { ru: "Это лошадь. Она очень большая.", uz: "Bu ot. U juda katta." }, hl: "a horse" },
          { en: "They are cows.", tr: { ru: "Это коровы.", uz: "Bular sigirlar." }, hl: "cows" },
          {
            en: "One sheep, two sheep, three sheep.", tr: { ru: "Одна овца, две овцы, три овцы.", uz: "Bitta qo‘y, ikkita qo‘y, uchta qo‘y." }, hl: "two sheep",
            note: { en: "sheep does not change: no -s.", ru: "sheep не меняется: без -s.", uz: "sheep o‘zgarmaydi: -s qo‘shilmaydi." },
          },
          { en: "Look! Three fish!", tr: { ru: "Смотри! Три рыбки!", uz: "Qara! Uchta baliq!" }, hl: "Three fish" },
          { en: "An elephant is very big.", tr: { ru: "Слон очень большой.", uz: "Fil juda katta." }, hl: "An elephant" },
          {
            en: "Monkeys are funny.", tr: { ru: "Обезьяны смешные.", uz: "Maymunlar kulgili." }, hl: "Monkeys",
            note: { en: "monkey → monkeys.", ru: "monkey → monkeys.", uz: "monkey → monkeys." },
          },
          { en: "The lion is at the zoo.", tr: { ru: "Лев в зоопарке.", uz: "Sher hayvonot bog‘ida." }, hl: "lion" },
          { en: "The bird is small and green.", tr: { ru: "Птичка маленькая и зелёная.", uz: "Qush kichkina va yashil." }, hl: "bird" },
          { en: "Cats and dogs are pets.", tr: { ru: "Кошки и собаки — домашние питомцы.", uz: "Mushuk va itlar — uy hayvonlari." }, hl: "pets" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "cat", ipa: "/kæt/", pos: "noun", def: { en: "a small pet; it says meow", ru: "маленький домашний питомец, говорит «мяу»", uz: "kichkina uy hayvoni, «miyov» deydi" }, tr: { ru: "кошка, кот", uz: "mushuk" }, ex: "My cat is black.", exTr: { ru: "Моя кошка чёрная.", uz: "Mening mushugim qora." } },
          { w: "dog", ipa: "/dɒɡ/", pos: "noun", def: { en: "a pet; it says woof", ru: "домашний питомец, говорит «гав»", uz: "uy hayvoni, «vov» deydi" }, tr: { ru: "собака", uz: "it" }, ex: "I like dogs.", exTr: { ru: "Я люблю собак.", uz: "Men itlarni yaxshi ko‘raman." } },
          { w: "horse", ipa: "/hɔːs/", pos: "noun", def: { en: "a big animal; people ride it", ru: "большое животное, на нём ездят верхом", uz: "katta hayvon, unga minishadi" }, tr: { ru: "лошадь", uz: "ot" }, ex: "The horse is brown.", exTr: { ru: "Лошадь коричневая.", uz: "Ot jigarrang." } },
          { w: "cow", ipa: "/kaʊ/", pos: "noun", def: { en: "a farm animal; it gives milk", ru: "животное на ферме, даёт молоко", uz: "ferma hayvoni, sut beradi" }, tr: { ru: "корова", uz: "sigir" }, ex: "The cows are black and white.", exTr: { ru: "Коровы чёрно-белые.", uz: "Sigirlar qora-oq." } },
          { w: "sheep", ipa: "/ʃiːp/", pos: "noun", def: { en: "a farm animal with white wool; plural: sheep", ru: "животное на ферме с белой шерстью; мн. ч. тоже sheep", uz: "oq junli ferma hayvoni; ko‘pligi ham sheep" }, tr: { ru: "овца", uz: "qo‘y" }, ex: "Look! Five sheep!", exTr: { ru: "Смотри! Пять овец!", uz: "Qara! Beshta qo‘y!" } },
          { w: "bird", ipa: "/bɜːd/", pos: "noun", def: { en: "an animal that can fly", ru: "животное, которое умеет летать", uz: "ucha oladigan jonivor" }, tr: { ru: "птица", uz: "qush" }, ex: "The bird is small.", exTr: { ru: "Птица маленькая.", uz: "Qush kichkina." } },
          { w: "fish", ipa: "/fɪʃ/", pos: "noun", def: { en: "an animal that lives in water; plural: fish", ru: "живёт в воде; мн. ч. тоже fish", uz: "suvda yashaydi; ko‘pligi ham fish" }, tr: { ru: "рыба", uz: "baliq" }, ex: "Two fish are in the water.", exTr: { ru: "В воде две рыбы.", uz: "Suvda ikkita baliq bor." } },
          { w: "lion", ipa: "/ˈlaɪ.ən/", pos: "noun", def: { en: "a big wild cat, the king of animals", ru: "большая дикая кошка, «царь зверей»", uz: "katta yovvoyi mushuk, «hayvonlar shohi»" }, tr: { ru: "лев", uz: "sher" }, ex: "The lion is at the zoo.", exTr: { ru: "Лев в зоопарке.", uz: "Sher hayvonot bog‘ida." } },
          { w: "elephant", ipa: "/ˈel.ɪ.fənt/", pos: "noun", def: { en: "a very big grey animal with a long nose", ru: "очень большое серое животное с длинным носом (хоботом)", uz: "uzun burunli (xartumli) juda katta kulrang hayvon" }, tr: { ru: "слон", uz: "fil" }, ex: "An elephant is very big.", exTr: { ru: "Слон очень большой.", uz: "Fil juda katta." } },
          { w: "monkey", ipa: "/ˈmʌŋ.ki/", pos: "noun", def: { en: "a funny animal that lives in trees", ru: "весёлое животное, живёт на деревьях", uz: "daraxtda yashaydigan kulgili hayvon" }, tr: { ru: "обезьяна", uz: "maymun" }, ex: "Monkeys are funny.", exTr: { ru: "Обезьяны смешные.", uz: "Maymunlar kulgili." } },
          { w: "pet", ipa: "/pet/", pos: "noun", def: { en: "an animal that lives in your home", ru: "животное, которое живёт у вас дома", uz: "uyingizda yashaydigan hayvon" }, tr: { ru: "домашний питомец", uz: "uy hayvoni" }, ex: "A cat is a good pet.", exTr: { ru: "Кошка — хороший питомец.", uz: "Mushuk — yaxshi uy hayvoni." } },
          { w: "farm", ipa: "/fɑːm/", pos: "noun", def: { en: "a place in the country with cows, sheep and horses", ru: "место за городом, где живут коровы, овцы, лошади", uz: "shahar tashqarisidagi sigir, qo‘y va otlar yashaydigan joy" }, tr: { ru: "ферма", uz: "ferma" }, ex: "The farm is near Samarkand.", exTr: { ru: "Ферма рядом с Самаркандом.", uz: "Ferma Samarqand yaqinida." } },
          { w: "zoo", ipa: "/zuː/", pos: "noun", def: { en: "a place where people look at wild animals", ru: "место, где люди смотрят на диких животных", uz: "odamlar yovvoyi hayvonlarni tomosha qiladigan joy" }, tr: { ru: "зоопарк", uz: "hayvonot bog‘i" }, ex: "Lions are at the zoo.", exTr: { ru: "Львы в зоопарке.", uz: "Sherlar hayvonot bog‘ida." } },
        ],
      },
      {
        t: "reading",
        title: "Aziz and the farm",
        text: "Hello! I am Aziz. I am ten. This is my grandfather's farm. It is near Samarkand. Look! This is a horse. Its name is Bahor. It is brown and very big. These are cows. They are black and white. And these are sheep: one, two, three, four, five sheep! They are white. This is our dog, Bobik. He is small and very friendly. Our cat is in the house. It is black. I like the farm. I like horses and dogs, but I don't like the cat. It is not friendly! Lions, elephants and monkeys are not on the farm. They are at the zoo in Tashkent.",
        tr: {
          ru: "Привет! Я Азиз. Мне десять лет. Это ферма моего дедушки. Она рядом с Самаркандом. Смотрите! Это лошадь. Её зовут Бахор. Она коричневая и очень большая. Это коровы. Они чёрно-белые. А это овцы: одна, две, три, четыре, пять овец! Они белые. Это наша собака Бобик. Он маленький и очень дружелюбный. Наша кошка в доме. Она чёрная. Мне нравится ферма. Я люблю лошадей и собак, но не люблю кошку. Она недружелюбная! Львов, слонов и обезьян на ферме нет. Они в зоопарке в Ташкенте.",
          uz: "Salom! Men Azizman. O‘n yoshdaman. Bu bobomning fermasi. U Samarqand yaqinida. Qarang! Bu ot. Uning ismi Bahor. U jigarrang va juda katta. Bular sigirlar. Ular qora-oq. Bular esa qo‘ylar: bitta, ikkita, uchta, to‘rtta, beshta qo‘y! Ular oq. Bu bizning itimiz Bobik. U kichkina va juda do‘stona. Mushugimiz uyda. U qora. Menga ferma yoqadi. Men ot va itlarni yaxshi ko‘raman, lekin mushukni yoqtirmayman. U do‘stona emas! Sher, fil va maymunlar fermada yo‘q. Ular Toshkentdagi hayvonot bog‘ida.",
        },
        note: {
          en: "Find the animal words. Notice: five sheep (no -s) but horses, dogs, cows.",
          ru: "Найдите в тексте названия животных. Обратите внимание: five sheep (без -s), но horses, dogs, cows.",
          uz: "Matndan hayvon nomlarini toping. E’tibor bering: five sheep (-s siz), lekin horses, dogs, cows.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Look! Two sheeps!", right: "Look! Two sheep!",
            why: { en: "sheep is the same for one and many.", ru: "sheep одинаково для одной и многих овец.", uz: "sheep birlikda ham, ko‘plikda ham bir xil." },
          },
          {
            wrong: "I have three fishes.", right: "I have three fish.",
            why: { en: "Many fish = fish. Keep it simple: no -es.", ru: "Много рыб = fish. Проще всего — без -es.", uz: "Ko‘p baliq = fish. Eng osoni — -es siz." },
          },
          {
            wrong: "It's a elephant.", right: "It's an elephant.",
            why: { en: "elephant starts with a vowel sound: an.", ru: "elephant начинается с гласного звука: an.", uz: "elephant unli tovush bilan boshlanadi: an." },
          },
          {
            wrong: "Two monkies.", right: "Two monkeys.",
            why: { en: "monkey ends in -ey, so just add -s.", ru: "monkey оканчивается на -ey, поэтому просто добавляем -s.", uz: "monkey -ey bilan tugaydi, shuning uchun faqat -s qo‘shiladi." },
          },
          {
            wrong: "It is cat.", right: "It is a cat.",
            why: { en: "One animal needs a. Russian and Uzbek don't have this word.", ru: "Перед одним животным нужно a. В русском такого слова нет — его легко забыть.", uz: "Bitta hayvondan oldin a kerak. O‘zbek tilida bunday so‘z yo‘q — uni unutish oson." },
          },
          {
            wrong: "I like dog.", right: "I like dogs.",
            why: { en: "Animals in general: use the plural.", ru: "О животных вообще — множественное число: I like dogs.", uz: "Hayvonlar haqida umuman — ko‘plik: I like dogs." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-animals-e1", kind: "mc", instr: CHOOSE,
          prompt: "It is very big and grey, with a long nose. It's an ___.",
          options: ["elephant", "monkey", "horse", "bird"], answer: 0,
          hint: { en: "Look at an before the gap.", ru: "Посмотрите на an перед пропуском.", uz: "Bo‘sh joydan oldingi an ga qarang." },
          why: { en: "An elephant is big and grey with a long nose. an fits elephant only.", ru: "Слон большой, серый, с длинным носом. К тому же an подходит только к elephant.", uz: "Fil katta, kulrang va uzun burunli. Bundan tashqari, an faqat elephant ga mos keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-animals-e2", kind: "match",
          instr: { en: "Match the animal with its meaning.", ru: "Соедините животное с его значением.", uz: "Hayvonni uning ma’nosi bilan moslang." },
          pairs: [
            { en: "cow", m: { en: "a farm animal that gives milk", ru: "корова", uz: "sigir" } },
            { en: "horse", m: { en: "a big animal people ride", ru: "лошадь", uz: "ot" } },
            { en: "bird", m: { en: "an animal that can fly", ru: "птица", uz: "qush" } },
            { en: "lion", m: { en: "the king of animals", ru: "лев", uz: "sher" } },
            { en: "monkey", m: { en: "a funny animal in trees", ru: "обезьяна", uz: "maymun" } },
          ],
          hint: { en: "Think: farm, home or zoo?", ru: "Подумайте: ферма, дом или зоопарк?", uz: "O‘ylang: ferma, uy yoki hayvonot bog‘i?" },
          why: { en: "cow gives milk, people ride a horse, a bird can fly, the lion is the king of animals, monkeys live in trees.", ru: "cow — корова, horse — лошадь, bird — птица, lion — лев, monkey — обезьяна.", uz: "cow — sigir, horse — ot, bird — qush, lion — sher, monkey — maymun." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-animals-e3", kind: "multi",
          instr: { en: "Choose all the zoo animals.", ru: "Выберите всех животных из зоопарка.", uz: "Hayvonot bog‘idagi barcha hayvonlarni tanlang." },
          prompt: "Which animals live at the zoo, not on a farm?",
          options: ["lion", "cow", "elephant", "monkey", "sheep"], answer: [0, 2, 3],
          hint: { en: "Two of them are farm animals.", ru: "Два из них — фермерские животные.", uz: "Ulardan ikkitasi ferma hayvoni." },
          why: { en: "lion, elephant and monkey are zoo animals. cow and sheep are farm animals.", ru: "lion, elephant, monkey — из зоопарка. cow и sheep — с фермы.", uz: "lion, elephant, monkey — hayvonot bog‘idan. cow va sheep — fermadan." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-animals-e4", kind: "mc", instr: CHOOSE,
          prompt: "___ elephant",
          options: ["a", "an"], answer: 1,
          wrong: { 0: { en: "elephant starts with e — a vowel. Use an.", ru: "elephant начинается с e — гласной. Нужно an.", uz: "elephant e — unli bilan boshlanadi. an kerak." } },
          hint: { en: "a, e, i, o, u → an.", ru: "a, e, i, o, u → an.", uz: "a, e, i, o, u → an." },
          why: { en: "an elephant.", ru: "an elephant — перед гласным звуком.", uz: "an elephant — unli tovushdan oldin." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-animals-e5", kind: "fill",
          instr: { en: "Write the word for many.", ru: "Напишите слово во множественном числе.", uz: "So‘zni ko‘plikda yozing." },
          prompt: "One sheep, two ___.",
          answer: ["sheep"],
          tr: { ru: "Одна овца, две овцы.", uz: "Bitta qo‘y, ikkita qo‘y." },
          hint: { en: "This word does not change.", ru: "Это слово не меняется.", uz: "Bu so‘z o‘zgarmaydi." },
          why: { en: "sheep → sheep. No -s.", ru: "sheep → sheep. Без -s.", uz: "sheep → sheep. -s siz." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-animals-e6", kind: "fill",
          instr: { en: "Write the word for many (monkey).", ru: "Напишите слово во множественном числе (monkey).", uz: "So‘zni ko‘plikda yozing (monkey)." },
          prompt: "Look! Two ___!",
          answer: ["monkeys"],
          tr: { ru: "Смотри! Две обезьяны!", uz: "Qara! Ikkita maymun!" },
          hint: { en: "-ey + s.", ru: "-ey + s.", uz: "-ey + s." },
          why: { en: "monkey → monkeys.", ru: "monkey → monkeys.", uz: "monkey → monkeys." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-animals-e7", kind: "fix", instr: FIX,
          sentence: "Look! Two sheeps!", at: 2, answer: ["sheep"],
          hint: { en: "One word must not have -s.", ru: "В одном слове не должно быть -s.", uz: "Bir so‘zda -s bo‘lmasligi kerak." },
          why: { en: "Two sheep — sheep does not change.", ru: "Two sheep — sheep не меняется.", uz: "Two sheep — sheep o‘zgarmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-animals-e8", kind: "fix", instr: FIX,
          sentence: "It's a elephant.", at: 1, answer: ["an"],
          hint: { en: "a or an?", ru: "a или an?", uz: "a mi, an mi?" },
          why: { en: "It's an elephant.", ru: "It's an elephant. — перед гласным звуком an.", uz: "It's an elephant. — unli tovushdan oldin an." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-animals-e9", kind: "order", instr: ORDER,
          words: ["It", "is", "a", "big", "horse"],
          tr: { ru: "Это большая лошадь.", uz: "Bu katta ot." },
          hint: { en: "a + big + horse.", ru: "a + big + horse: прилагательное перед существительным.", uz: "a + big + horse: sifat otdan oldin." },
          why: { en: "It is a big horse. a comes first, then big, then horse.", ru: "It is a big horse. Сначала a, потом big, потом horse.", uz: "It is a big horse. Avval a, keyin big, keyin horse." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-animals-e10", kind: "mc",
          instr: { en: "Read the text about Aziz. Choose the correct answer.", ru: "Прочитайте текст об Азизе. Выберите правильный ответ.", uz: "Aziz haqidagi matnni o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "What colour is Bahor, the horse?",
          options: ["black", "white", "brown"], answer: 2,
          hint: { en: "Find the word horse in the text.", ru: "Найдите слово horse в тексте.", uz: "Matndan horse so‘zini toping." },
          why: { en: "It is brown and very big.", ru: "It is brown and very big. — Она коричневая и очень большая.", uz: "It is brown and very big. — U jigarrang va juda katta." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-animals-e11", kind: "mc",
          instr: { en: "Read the text about Aziz. Choose the correct answer.", ru: "Прочитайте текст об Азизе. Выберите правильный ответ.", uz: "Aziz haqidagi matnni o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "How many sheep are on the farm?",
          options: ["three", "four", "five"], answer: 2,
          hint: { en: "Count with Aziz.", ru: "Посчитайте вместе с Азизом.", uz: "Aziz bilan birga sanang." },
          why: { en: "one, two, three, four, five sheep!", ru: "one, two, three, four, five sheep — пять овец.", uz: "one, two, three, four, five sheep — beshta qo‘y." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-animals-e12", kind: "mc",
          instr: { en: "Read the text about Aziz. Choose the correct answer.", ru: "Прочитайте текст об Азизе. Выберите правильный ответ.", uz: "Aziz haqidagi matnni o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "Which animal does Aziz NOT like?",
          options: ["the dog", "the cat", "the horse"], answer: 1,
          hint: { en: "Look for don't like.", ru: "Найдите don't like.", uz: "don't like ni toping." },
          why: { en: "…but I don't like the cat. It is not friendly!", ru: "…but I don't like the cat — кошку он не любит, она недружелюбная.", uz: "…but I don't like the cat — u mushukni yoqtirmaydi, u do‘stona emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-animals-e13", kind: "listen", instr: LISTEN,
          say: "Look! Two cows and three sheep.",
          prompt: "How many sheep?",
          options: ["two", "three", "five"], answer: 1,
          hint: { en: "Two is for the cows.", ru: "Two — это про коров.", uz: "Two — sigirlar haqida." },
          why: { en: "two cows and three sheep.", ru: "two cows — две коровы, three sheep — три овцы.", uz: "two cows — ikkita sigir, three sheep — uchta qo‘y." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-animals-e14", kind: "dict", instr: DICT,
          say: "The elephant is very big.",
          answer: ["The elephant is very big.", "The elephant's very big."],
          hint: { en: "Five words.", ru: "Пять слов.", uz: "Besh so‘z." },
          why: { en: "The elephant is very big.", ru: "The elephant is very big. — Слон очень большой.", uz: "The elephant is very big. — Fil juda katta." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then say which animals you like.",
          ru: "Послушайте и повторите. Потом скажите, каких животных любите вы.",
          uz: "Tinglang va takrorlang. Keyin o‘zingiz qaysi hayvonlarni yoqtirishingizni ayting.",
        },
        lines: [
          { voice: "m", text: "It's a horse. It's very big.", tr: { ru: "Это лошадь. Она очень большая.", uz: "Bu ot. U juda katta." } },
          { voice: "f", text: "It's an elephant.", tr: { ru: "Это слон.", uz: "Bu fil." } },
          { voice: "m2", text: "Look! Five sheep!", tr: { ru: "Смотри! Пять овец!", uz: "Qara! Beshta qo‘y!" } },
          { voice: "f2", text: "I like dogs, but I don't like cats.", tr: { ru: "Я люблю собак, но не люблю кошек.", uz: "Men itlarni yaxshi ko‘raman, lekin mushuklarni yoqtirmayman." } },
          { voice: "f", text: "Monkeys are funny.", tr: { ru: "Обезьяны смешные.", uz: "Maymunlar kulgili." } },
        ],
      },
      {
        t: "write", min: 12,
        prompt: {
          en: "Write 4 short sentences about animals: two you like, one you don't like, and one big or funny animal.",
          ru: "Напишите 4 коротких предложения о животных: два — каких вы любите, одно — каких не любите, и одно о большом или смешном животном.",
          uz: "Hayvonlar haqida 4 ta qisqa gap yozing: ikkitasi yoqtiradigan hayvonlaringiz, bittasi yoqtirmaydiganingiz va bittasi katta yoki kulgili hayvon haqida.",
        },
        tips: [
          { en: "Animals in general: plural. I like horses.", ru: "О животных вообще — множественное число: I like horses.", uz: "Hayvonlar haqida umuman — ko‘plik: I like horses." },
          { en: "Remember: sheep and fish don't change.", ru: "Помните: sheep и fish не меняются.", uz: "Eslang: sheep va fish o‘zgarmaydi." },
        ],
        model: "I like dogs and horses. I like birds too. I don't like cats. Elephants are very big. Monkeys are funny.",
        modelTr: {
          ru: "Я люблю собак и лошадей. Птиц я тоже люблю. Я не люблю кошек. Слоны очень большие. Обезьяны смешные.",
          uz: "Men it va otlarni yaxshi ko‘raman. Qushlarni ham yoqtiraman. Men mushuklarni yoqtirmayman. Fillar juda katta. Maymunlar kulgili.",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-animals-q1", kind: "mc", instr: CHOOSE,
        prompt: "One fish, three ___.",
        options: ["fishs", "fishes", "fish"], answer: 2,
        hint: { en: "Like sheep.", ru: "Как sheep.", uz: "sheep kabi." },
        why: { en: "fish → fish. It does not change.", ru: "fish → fish. Не меняется.", uz: "fish → fish. O‘zgarmaydi." },
      },
      {
        id: "prea1-animals-q2", kind: "mc", instr: CHOOSE,
        prompt: "Which animal can fly?",
        options: ["a cow", "a bird", "a lion"], answer: 1,
        hint: { en: "It lives in trees and in the sky.", ru: "Оно живёт на деревьях и летает в небе.", uz: "U daraxtda yashaydi va osmonda uchadi." },
        why: { en: "A bird can fly.", ru: "A bird — птица — умеет летать.", uz: "A bird — qush — ucha oladi." },
      },
      {
        id: "prea1-animals-q3", kind: "fill",
        instr: { en: "Write the word for many (horse).", ru: "Напишите слово во множественном числе (horse).", uz: "So‘zni ko‘plikda yozing (horse)." },
        prompt: "I like ___.",
        answer: ["horses"],
        tr: { ru: "Я люблю лошадей.", uz: "Men otlarni yaxshi ko‘raman." },
        hint: { en: "Add -s.", ru: "Добавьте -s.", uz: "-s qo‘shing." },
        why: { en: "horse → horses /ˈhɔː.sɪz/.", ru: "horse → horses («хорсиз»).", uz: "horse → horses («horsiz»)." },
      },
      {
        id: "prea1-animals-q4", kind: "fix", instr: FIX,
        sentence: "It is a big dogs.", at: 4, answer: ["dog"],
        hint: { en: "a = one animal.", ru: "a = одно животное.", uz: "a = bitta hayvon." },
        why: { en: "It is a big dog. a + one animal, no -s.", ru: "It is a big dog. a — значит одно животное, -s не нужно.", uz: "It is a big dog. a — bitta hayvon, -s kerak emas." },
      },
      {
        id: "prea1-animals-q5", kind: "listen", instr: LISTEN,
        say: "My pet is a small black cat.",
        prompt: "What is the pet?",
        options: ["a dog", "a cat", "a bird"], answer: 1,
        hint: { en: "Listen to the last word.", ru: "Слушайте последнее слово.", uz: "Oxirgi so‘zga quloq soling." },
        why: { en: "a small black cat.", ru: "a small black cat — маленькая чёрная кошка.", uz: "a small black cat — kichkina qora mushuk." },
      },
    ],
  },
  {
    id: "prea1-have-got-basic", level: "prea1", unit: "prea1-u6", title: "have got: I have got a cat",
    mins: 20, skills: ["grammar", "speaking", "writing"],
    goal: {
      en: "You will be able to say what people have got and haven't got: I've got a cat. She has got a brother. We haven't got a car.",
      ru: "Вы сможете сказать, что у кого есть и чего нет: I've got a cat. She has got a brother. We haven't got a car.",
      uz: "Siz kimda nima bor va nima yo‘qligini ayta olasiz: I've got a cat. She has got a brother. We haven't got a car.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "have got or has got?", ru: "have got или has got?", uz: "have got mi yoki has got mi?" },
        body: {
          en: "We use have got to say what is ours: pets, family, things. With I, you, we, they use have got. With he, she, it use has got. In speaking we make them short: I've got, she's got.",
          ru: "have got говорит о том, что у человека есть: питомцы, семья, вещи. С I, you, we, they — have got. С he, she, it — has got. В разговоре используют короткие формы: I've got, she's got. Внимание: здесь got НЕ значит «получил». have got — это просто «иметь, у меня есть».",
          uz: "have got kimda nima borligini bildiradi: uy hayvonlari, oila, buyumlar. I, you, we, they bilan — have got. he, she, it bilan — has got. Og‘zaki nutqda qisqa shakllar ishlatiladi: I've got, she's got. Diqqat: bu yerda got «oldi» degani EMAS. have got — shunchaki «menda bor» degani.",
        },
        rules: [
          { en: "I / you / we / they + have got: I have got a cat. They have got a horse.", ru: "I / you / we / they + have got: I have got a cat. — У меня есть кошка. They have got a horse. — У них есть лошадь.", uz: "I / you / we / they + have got: I have got a cat. They have got a horse." },
          { en: "he / she / it + has got: She has got a dog. He has got a bike.", ru: "he / she / it + has got: She has got a dog. — У неё есть собака. He has got a bike. — У него есть велосипед.", uz: "he / she / it + has got: She has got a dog. He has got a bike." },
          { en: "Short forms: I've got · you've got · we've got · they've got · he's got · she's got · it's got", ru: "Короткие формы: I've got · you've got · we've got · they've got · he's got · she's got · it's got", uz: "Qisqa shakllar: I've got · you've got · we've got · they've got · he's got · she's got · it's got" },
          { en: "In she's got, 's = has (not is).", ru: "В she's got 's = has (а не is).", uz: "she's got da 's = has (is emas)." },
        ],
        pattern: "I / you / we / they + have got · he / she / it + has got",
      },
      {
        t: "explain",
        head: { en: "у меня есть / menda … bor → I have got", ru: "«У меня есть» → I have got", uz: "«Menda … bor» → I have got" },
        body: {
          en: "In Russian and Uzbek, the thing comes first and the person is a place: у меня есть кошка, menda mushuk bor. English is different: the PERSON comes first, then have got, then the thing.",
          ru: "В русском мы говорим «у меня есть кошка» — как будто кошка находится «у меня». В английском всё наоборот: сначала идёт ЧЕЛОВЕК, потом have got, потом предмет. у меня → I have got, у тебя → you have got, у него → he has got, у неё → she has got, у нас → we have got, у них → they have got. Не переводите слово в слово: «At me is a cat» — так по-английски не говорят.",
          uz: "O‘zbek tilida «menda mushuk bor» deymiz — go‘yo mushuk «menda» turgandek. Ingliz tilida esa boshqacha: avval ODAM, keyin have got, keyin narsa keladi. menda → I have got, senda → you have got, bizda → we have got, ularda → they have got. unda → he has got (o‘g‘il bola, erkak) yoki she has got (qiz bola, ayol). Diqqat: o‘zbekcha «u» bitta, inglizchada esa ikkita — he va she. Kim haqida gapirayotganingizni o‘ylang!",
        },
        rules: [
          { en: "у меня есть кошка / menda mushuk bor → I have got a cat.", ru: "У меня есть кошка. → I have got a cat.", uz: "Menda mushuk bor. → I have got a cat." },
          { en: "у неё есть брат / unda (qizda) aka bor → She has got a brother.", ru: "У неё есть брат. → She has got a brother.", uz: "Unda (qiz bolada) aka bor. → She has got a brother." },
          { en: "Don't forget a: I have got a dog. (NOT I have got dog.)", ru: "Не забывайте a: I have got a dog. (НЕ I have got dog.)", uz: "a ni unutmang: I have got a dog. (I have got dog — XATO.)" },
        ],
        pattern: "person + have/has got + thing",
      },
      {
        t: "explain",
        head: { en: "Negative: haven't got / hasn't got", ru: "Отрицание: haven't got / hasn't got", uz: "Inkor: haven't got / hasn't got" },
        body: {
          en: "To say no, add not: have not got = haven't got, has not got = hasn't got. Don't use don't with have got.",
          ru: "Чтобы сказать «у меня нет», добавляем not: have not got = haven't got, has not got = hasn't got. I haven't got a car. — У меня нет машины. She hasn't got a pet. — У неё нет питомца. С have got НЕ используют don't: «I don't have got» — ошибка.",
          uz: "«Menda yo‘q» deyish uchun not qo‘shiladi: have not got = haven't got, has not got = hasn't got. I haven't got a car. — Mening mashinam yo‘q. She hasn't got a pet. — Uning uy hayvoni yo‘q. have got bilan don't ISHLATILMAYDI: «I don't have got» — xato.",
        },
        rules: [
          { en: "I / you / we / they + haven't got: We haven't got a garden.", ru: "I / you / we / they + haven't got: We haven't got a garden. — У нас нет сада.", uz: "I / you / we / they + haven't got: We haven't got a garden." },
          { en: "he / she / it + hasn't got: He hasn't got a phone.", ru: "he / she / it + hasn't got: He hasn't got a phone. — У него нет телефона.", uz: "he / she / it + hasn't got: He hasn't got a phone." },
          { en: "NOT: I don't have got… / I not have got…", ru: "НЕЛЬЗЯ: I don't have got… / I not have got…", uz: "XATO: I don't have got… / I not have got…" },
        ],
        pattern: "I haven't got… · she hasn't got…",
      },
      {
        t: "examples",
        items: [
          { en: "I have got a cat.", tr: { ru: "У меня есть кошка.", uz: "Menda mushuk bor." }, hl: "have got" },
          {
            en: "I've got a brother.", tr: { ru: "У меня есть брат.", uz: "Mening akam (ukam) bor." }, hl: "I've got",
            note: { en: "I've = I have.", ru: "I've = I have.", uz: "I've = I have." },
          },
          { en: "She has got a dog.", tr: { ru: "У неё есть собака.", uz: "Uning iti bor." }, hl: "has got" },
          {
            en: "He's got a bike.", tr: { ru: "У него есть велосипед.", uz: "Uning velosipedi bor." }, hl: "He's got",
            note: { en: "Here 's = has.", ru: "Здесь 's = has.", uz: "Bu yerda 's = has." },
          },
          { en: "We have got a big garden.", tr: { ru: "У нас большой сад.", uz: "Bizning katta bog‘imiz bor." }, hl: "have got" },
          { en: "They've got two horses.", tr: { ru: "У них две лошади.", uz: "Ularning ikkita oti bor." }, hl: "They've got" },
          { en: "You have got a nice phone.", tr: { ru: "У тебя хороший телефон.", uz: "Sening telefoning chiroyli." }, hl: "You have got" },
          {
            en: "Aziz has got a sister.", tr: { ru: "У Азиза есть сестра.", uz: "Azizning opasi (singlisi) bor." }, hl: "has got",
            note: { en: "Aziz = he → has got.", ru: "Aziz = he → has got.", uz: "Aziz = he → has got." },
          },
          { en: "I haven't got a pet.", tr: { ru: "У меня нет питомца.", uz: "Mening uy hayvonim yo‘q." }, hl: "haven't got" },
          { en: "My sister hasn't got a phone.", tr: { ru: "У моей сестры нет телефона.", uz: "Singlimning telefoni yo‘q." }, hl: "hasn't got" },
          { en: "The cat has got green eyes.", tr: { ru: "У кошки зелёные глаза.", uz: "Mushukning ko‘zlari yashil." }, hl: "has got" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "have got", ipa: "/hæv ɡɒt/", pos: "phrase", def: { en: "to own something (with I, you, we, they)", ru: "иметь; «у меня есть» (с I, you, we, they)", uz: "ega bo‘lmoq; «menda bor» (I, you, we, they bilan)" }, tr: { ru: "иметь, у … есть", uz: "… da bor" }, ex: "We have got a dog.", exTr: { ru: "У нас есть собака.", uz: "Bizning itimiz bor." } },
          { w: "has got", ipa: "/hæz ɡɒt/", pos: "phrase", def: { en: "to own something (with he, she, it)", ru: "иметь (с he, she, it)", uz: "ega bo‘lmoq (he, she, it bilan)" }, tr: { ru: "у него/неё есть", uz: "unda bor" }, ex: "She has got a cat.", exTr: { ru: "У неё есть кошка.", uz: "Uning mushugi bor." } },
          { w: "haven't got", ipa: "/ˈhæv.ənt ɡɒt/", pos: "phrase", def: { en: "not to own something", ru: "не иметь, «у меня нет»", uz: "ega bo‘lmaslik, «menda yo‘q»" }, tr: { ru: "у … нет", uz: "… da yo‘q" }, ex: "I haven't got a car.", exTr: { ru: "У меня нет машины.", uz: "Mening mashinam yo‘q." } },
          { w: "brother", ipa: "/ˈbrʌð.ə/", pos: "noun", def: { en: "a boy or man in your family with the same parents", ru: "мальчик или мужчина с теми же родителями, что и у вас", uz: "ota-onangiz bir bo‘lgan o‘g‘il bola yoki erkak" }, tr: { ru: "брат", uz: "aka, uka" }, ex: "I've got a brother.", exTr: { ru: "У меня есть брат.", uz: "Mening akam bor." } },
          { w: "sister", ipa: "/ˈsɪs.tə/", pos: "noun", def: { en: "a girl or woman in your family with the same parents", ru: "девочка или женщина с теми же родителями, что и у вас", uz: "ota-onangiz bir bo‘lgan qiz bola yoki ayol" }, tr: { ru: "сестра", uz: "opa, singil" }, ex: "He has got two sisters.", exTr: { ru: "У него две сестры.", uz: "Uning ikkita singlisi bor." } },
          { w: "bike", ipa: "/baɪk/", pos: "noun", def: { en: "a bicycle: two wheels, you ride it", ru: "велосипед: два колеса, на нём ездят", uz: "velosiped: ikki g‘ildirakli, uni haydashadi" }, tr: { ru: "велосипед", uz: "velosiped" }, ex: "My brother has got a bike.", exTr: { ru: "У моего брата есть велосипед.", uz: "Akamning velosipedi bor." } },
          { w: "phone", ipa: "/fəʊn/", pos: "noun", def: { en: "you call people with it", ru: "по нему звонят людям", uz: "u bilan odamlarga qo‘ng‘iroq qilinadi" }, tr: { ru: "телефон", uz: "telefon" }, ex: "She hasn't got a phone.", exTr: { ru: "У неё нет телефона.", uz: "Uning telefoni yo‘q." } },
          { w: "garden", ipa: "/ˈɡɑː.dən/", pos: "noun", def: { en: "land near a house with flowers or trees", ru: "земля у дома с цветами или деревьями", uz: "uy yonidagi gul yoki daraxtli yer" }, tr: { ru: "сад", uz: "bog‘" }, ex: "We've got a small garden.", exTr: { ru: "У нас маленький сад.", uz: "Bizning kichkina bog‘imiz bor." } },
          { w: "house", ipa: "/haʊs/", pos: "noun", def: { en: "a building where a family lives", ru: "здание, где живёт семья", uz: "oila yashaydigan bino" }, tr: { ru: "дом", uz: "uy" }, ex: "They have got a big house.", exTr: { ru: "У них большой дом.", uz: "Ularning katta uyi bor." } },
          { w: "car", ipa: "/kɑː/", pos: "noun", def: { en: "you drive it on the road", ru: "на ней ездят по дороге", uz: "uni yo‘lda haydashadi" }, tr: { ru: "машина", uz: "mashina" }, ex: "We haven't got a car.", exTr: { ru: "У нас нет машины.", uz: "Bizning mashinamiz yo‘q." } },
          { w: "friend", ipa: "/frend/", pos: "noun", def: { en: "a person you like and know well", ru: "человек, которого вы хорошо знаете и любите", uz: "yaxshi taniydigan va yoqtiradigan odamingiz" }, tr: { ru: "друг", uz: "do‘st" }, ex: "I've got a good friend.", exTr: { ru: "У меня есть хороший друг.", uz: "Mening yaxshi do‘stim bor." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "Hi, Tom! This is my cat. Her name is Murka.", tr: { ru: "Привет, Том! Это моя кошка. Её зовут Мурка.", uz: "Salom, Tom! Bu mening mushugim. Uning ismi Murka." } },
          { who: "Tom", voice: "m", text: "She's nice! I've got a dog. His name is Rex.", tr: { ru: "Она милая! А у меня есть собака. Её зовут Рекс.", uz: "U yoqimtoy ekan! Mening itim bor. Uning ismi Reks." } },
          { who: "Olga", voice: "f", text: "I haven't got a dog. But my brother has got a bird.", tr: { ru: "У меня нет собаки. Но у моего брата есть птица.", uz: "Mening itim yo‘q. Lekin akamning qushi bor." } },
          { who: "Tom", voice: "m", text: "My sister has got two fish.", tr: { ru: "А у моей сестры две рыбки.", uz: "Singlimning ikkita baliqchasi bor." } },
          { who: "Olga", voice: "f", text: "We've got a small garden.", tr: { ru: "У нас есть маленький сад.", uz: "Bizning kichkina bog‘imiz bor." } },
          { who: "Tom", voice: "m", text: "We haven't got a garden, but we've got a big house.", tr: { ru: "У нас нет сада, но у нас большой дом.", uz: "Bizning bog‘imiz yo‘q, lekin katta uyimiz bor." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I has got a cat.", right: "I have got a cat.",
            why: { en: "With I, use have.", ru: "С I всегда have.", uz: "I bilan doim have." },
          },
          {
            wrong: "She have got a dog.", right: "She has got a dog.",
            why: { en: "With he, she, it, use has.", ru: "С he, she, it — has.", uz: "he, she, it bilan — has." },
          },
          {
            wrong: "At me is a brother.", right: "I have got a brother.",
            why: { en: "Don't translate word for word. Start with the person: I have got…", ru: "Не переводите «у меня есть» дословно. Начинайте с человека: I have got…", uz: "«Menda bor»ni so‘zma-so‘z tarjima qilmang. Odamdan boshlang: I have got…" },
          },
          {
            wrong: "I don't have got a car.", right: "I haven't got a car.",
            why: { en: "With have got, the negative is haven't got. No don't.", ru: "Отрицание с have got — haven't got. Без don't.", uz: "have got ning inkori — haven't got. don't siz." },
          },
          {
            wrong: "He has got sister.", right: "He has got a sister.",
            why: { en: "One person or thing needs a.", ru: "Перед одним человеком или предметом нужен a.", uz: "Bitta odam yoki narsadan oldin a kerak." },
          },
          {
            wrong: "Madina? He has got a cat.", right: "Madina? She has got a cat.",
            why: { en: "Uzbek u = he OR she. Madina is a girl → she.", ru: "Узбекское «u» = he ИЛИ she. Мадина — девочка → she.", uz: "O‘zbekcha «u» = he YOKI she. Madina — qiz bola → she." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-have-got-basic-e1", kind: "mc", instr: CHOOSE,
          prompt: "She ___ a dog.",
          options: ["has got", "have got", "is got"], answer: 0,
          wrong: {
            1: { en: "have got is for I, you, we, they.", ru: "have got — для I, you, we, they.", uz: "have got — I, you, we, they uchun." },
            2: { en: "There is no is got.", ru: "Формы is got не бывает.", uz: "is got degan shakl yo‘q." },
          },
          hint: { en: "she → has.", ru: "she → has.", uz: "she → has." },
          why: { en: "She has got a dog.", ru: "She has got a dog. — У неё есть собака.", uz: "She has got a dog. — Uning iti bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-have-got-basic-e2", kind: "mc", instr: CHOOSE,
          prompt: "They ___ a big house.",
          options: ["has got", "have got", "are got"], answer: 1,
          wrong: {
            0: { en: "has got is only for he, she, it.", ru: "has got — только для he, she, it.", uz: "has got — faqat he, she, it uchun." },
            2: { en: "There is no are got.", ru: "Формы are got не бывает.", uz: "are got degan shakl yo‘q." },
          },
          hint: { en: "they → have.", ru: "they → have.", uz: "they → have." },
          why: { en: "They have got a big house.", ru: "They have got a big house. — У них большой дом.", uz: "They have got a big house. — Ularning katta uyi bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-have-got-basic-e3", kind: "fill", instr: FILL_VERB,
          prompt: "My brother ___ got a bike.",
          answer: ["has"],
          tr: { ru: "У моего брата есть велосипед.", uz: "Akamning velosipedi bor." },
          hint: { en: "my brother = he.", ru: "my brother = he.", uz: "my brother = he." },
          why: { en: "He → has got: My brother has got a bike.", ru: "Брат = he, поэтому has got: My brother has got a bike.", uz: "He → has got: My brother has got a bike." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-have-got-basic-e4", kind: "fill", instr: FILL_VERB,
          prompt: "We ___ got a small garden.",
          answer: ["have"],
          tr: { ru: "У нас маленький сад.", uz: "Bizning kichkina bog‘imiz bor." },
          hint: { en: "we → ?", ru: "we → ?", uz: "we → ?" },
          why: { en: "We have got a small garden.", ru: "We have got a small garden. С we — have.", uz: "We have got a small garden. we bilan — have." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-have-got-basic-e5", kind: "match",
          instr: { en: "Match the short form with the full form.", ru: "Соедините краткую форму с полной и её переводом.", uz: "Qisqa shaklni to‘liq shakli va tarjimasi bilan moslang." },
          pairs: [
            { en: "I've got a cat.", m: { en: "I have got a cat.", ru: "У меня есть кошка.", uz: "Menda mushuk bor." } },
            { en: "He's got a dog.", m: { en: "He has got a dog.", ru: "У него есть собака.", uz: "Unda (o‘g‘il bolada) it bor." } },
            { en: "We've got a horse.", m: { en: "We have got a horse.", ru: "У нас есть лошадь.", uz: "Bizda ot bor." } },
            { en: "She's got a bird.", m: { en: "She has got a bird.", ru: "У неё есть птица.", uz: "Unda (qiz bolada) qush bor." } },
          ],
          hint: { en: "'ve = have, 's = has.", ru: "'ve = have, 's = has.", uz: "'ve = have, 's = has." },
          why: { en: "I've = I have, he's = he has, we've = we have, she's = she has.", ru: "Краткие формы: I've = I have, he's = he has, we've = we have, she's = she has.", uz: "I've = I have, he's = he has, we've = we have, she's = she has." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-have-got-basic-e6", kind: "mc", instr: CHOOSE,
          prompt: "She's got a cat. What is 's here?",
          options: ["is", "has"], answer: 1,
          wrong: { 0: { en: "Before got, 's means has.", ru: "Перед got 's означает has.", uz: "got dan oldin 's — has degani." } },
          hint: { en: "Look at the next word: got.", ru: "Посмотрите на следующее слово: got.", uz: "Keyingi so‘zga qarang: got." },
          why: { en: "She's got = She has got.", ru: "She's got = She has got.", uz: "She's got = She has got." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-have-got-basic-e7", kind: "mc",
          instr: { en: "Madina has a cat. Choose the correct English sentence.", ru: "«У Мадины есть кошка». Выберите правильное английское предложение.", uz: "«Madinaning mushugi bor». To‘g‘ri inglizcha gapni tanlang." },
          prompt: "Madina → ?",
          options: ["Madina has got a cat.", "At Madina is a cat.", "Madina have got a cat.", "Madina is got a cat."], answer: 0,
          wrong: {
            1: { en: "This is Russian word order. English starts with the person.", ru: "Это русский порядок слов. В английском начинаем с человека.", uz: "Bu ruscha so‘z tartibi. Ingliz tilida odamdan boshlanadi." },
            2: { en: "Madina = she → has.", ru: "Madina = she → has.", uz: "Madina = she → has." },
            3: { en: "There is no is got.", ru: "Формы is got не бывает.", uz: "is got degan shakl yo‘q." },
          },
          hint: { en: "person + has got + thing.", ru: "человек + has got + предмет.", uz: "odam + has got + narsa." },
          why: { en: "Madina has got a cat. Madina = she → has got.", ru: "Madina has got a cat. Мадина = she → has got.", uz: "Madina has got a cat. Madina = she → has got." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-have-got-basic-e8", kind: "fix", instr: FIX,
          sentence: "He have got a sister.", at: 1, answer: ["has"],
          hint: { en: "he → ?", ru: "he → ?", uz: "he → ?" },
          why: { en: "He has got a sister.", ru: "He has got a sister. С he — has.", uz: "He has got a sister. he bilan — has." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-have-got-basic-e9", kind: "fix", instr: FIX,
          sentence: "We has got two cats.", at: 1, answer: ["have"],
          hint: { en: "we → ?", ru: "we → ?", uz: "we → ?" },
          why: { en: "We have got two cats.", ru: "We have got two cats. С we — have.", uz: "We have got two cats. we bilan — have." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-have-got-basic-e10", kind: "fix", instr: FIX,
          sentence: "I hasn't got a pet.", at: 1, answer: ["haven't"],
          hint: { en: "I → have → haven't.", ru: "I → have → haven't.", uz: "I → have → haven't." },
          why: { en: "I haven't got a pet. hasn't is only for he, she, it.", ru: "I haven't got a pet. hasn't — только для he, she, it.", uz: "I haven't got a pet. hasn't — faqat he, she, it uchun." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-have-got-basic-e11", kind: "fill",
          instr: { en: "Write the negative: hasn't or haven't.", ru: "Впишите отрицание: hasn't или haven't.", uz: "Inkor shaklini yozing: hasn't yoki haven't." },
          prompt: "Olga ___ got a dog. She has got a cat.",
          answer: ["hasn't", "has not"],
          tr: { ru: "У Ольги нет собаки. У неё есть кошка.", uz: "Olganing iti yo‘q. Uning mushugi bor." },
          hint: { en: "Olga = she.", ru: "Olga = she.", uz: "Olga = she." },
          why: { en: "she → hasn't got: Olga hasn't got a dog.", ru: "Ольга = she, поэтому hasn't got: Olga hasn't got a dog.", uz: "she → hasn't got: Olga hasn't got a dog." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-have-got-basic-e12", kind: "order", instr: ORDER,
          words: ["My", "sister", "has", "got", "a", "bike"],
          tr: { ru: "У моей сестры есть велосипед.", uz: "Singlimning velosipedi bor." },
          hint: { en: "Start with the person: My sister…", ru: "Начните с человека: My sister…", uz: "Odamdan boshlang: My sister…" },
          why: { en: "person + has got + thing: My sister has got a bike.", ru: "человек + has got + предмет: My sister has got a bike.", uz: "odam + has got + narsa: My sister has got a bike." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-have-got-basic-e13", kind: "order", instr: ORDER,
          words: ["I", "haven't", "got", "a", "brother"], extra: ["don't"],
          tr: { ru: "У меня нет брата.", uz: "Mening akam yo‘q." },
          hint: { en: "One word is extra. No don't with have got.", ru: "Одно слово лишнее. С have got не нужно don't.", uz: "Bitta so‘z ortiqcha. have got bilan don't kerak emas." },
          why: { en: "I haven't got a brother. don't is extra.", ru: "I haven't got a brother. don't — лишнее.", uz: "I haven't got a brother. don't — ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-have-got-basic-e14", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I've got a dog.", "He have got a cat.", "They have got a horse.", "She hasn't got a bike.", "I don't have got a pet."], answer: [0, 2, 3],
          hint: { en: "Check have/has, and look for don't.", ru: "Проверьте have/has и найдите лишнее don't.", uz: "have/has ni tekshiring va ortiqcha don't ni toping." },
          why: { en: "He has got (not have). I haven't got a pet (no don't). The other three are correct.", ru: "He has got (а не have). I haven't got a pet (без don't). Остальные три — правильные.", uz: "He has got (have emas). I haven't got a pet (don't siz). Qolgan uchtasi to‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-have-got-basic-e15", kind: "listen", instr: LISTEN,
          say: "My brother has got a bike, but he hasn't got a phone.",
          prompt: "What has the brother got?",
          options: ["a bike", "a phone", "a car"], answer: 0,
          hint: { en: "hasn't got = no.", ru: "hasn't got = нет.", uz: "hasn't got = yo‘q." },
          why: { en: "He has got a bike. He hasn't got a phone.", ru: "Велосипед у него есть, а телефона нет.", uz: "Uning velosipedi bor, telefoni esa yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-have-got-basic-e16", kind: "dict", instr: DICT,
          say: "She's got two cats.",
          answer: ["She's got two cats.", "She has got two cats.", "She's got 2 cats."],
          hint: { en: "Four words. 's = has.", ru: "Четыре слова. 's = has.", uz: "To‘rt so‘z. 's = has." },
          why: { en: "She's got two cats. = She has got two cats.", ru: "She's got two cats. — У неё две кошки.", uz: "She's got two cats. — Uning ikkita mushugi bor." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "You are Tom. Read Tom's lines aloud. Then say what YOU have got and haven't got.",
          ru: "Вы — Том. Читайте его реплики вслух. Потом скажите, что есть и чего нет у ВАС.",
          uz: "Siz Tomsiz. Uning gaplarini ovoz chiqarib o‘qing. Keyin O‘ZINGIZDA nima bor va nima yo‘qligini ayting.",
        },
        lines: [
          { who: "Olga", voice: "f", text: "I've got a cat.", tr: { ru: "У меня есть кошка.", uz: "Mening mushugim bor." } },
          { who: "Tom", voice: "m", text: "I haven't got a cat. I've got a dog.", tr: { ru: "У меня нет кошки. У меня есть собака.", uz: "Mening mushugim yo‘q. Mening itim bor." } },
          { who: "Olga", voice: "f", text: "My brother has got a bird.", tr: { ru: "У моего брата есть птица.", uz: "Akamning qushi bor." } },
          { who: "Tom", voice: "m", text: "My sister has got two fish.", tr: { ru: "У моей сестры две рыбки.", uz: "Singlimning ikkita baliqchasi bor." } },
          { who: "Olga", voice: "f", text: "We've got a small garden.", tr: { ru: "У нас маленький сад.", uz: "Bizning kichkina bog‘imiz bor." } },
          { who: "Tom", voice: "m", text: "We haven't got a garden.", tr: { ru: "У нас нет сада.", uz: "Bizning bog‘imiz yo‘q." } },
        ],
      },
      {
        t: "write", min: 15,
        prompt: {
          en: "Write 5 sentences about you and your family: what you have got and haven't got (pets, brothers, sisters, things).",
          ru: "Напишите 5 предложений о себе и своей семье: что у вас есть и чего нет (питомцы, братья, сёстры, вещи).",
          uz: "O‘zingiz va oilangiz haqida 5 ta gap yozing: sizda nima bor va nima yo‘q (uy hayvonlari, aka-uka, opa-singil, buyumlar).",
        },
        tips: [
          { en: "I / we → have got · he / she → has got.", ru: "I / we → have got · he / she → has got.", uz: "I / we → have got · he / she → has got." },
          { en: "Negative: haven't got / hasn't got — no don't.", ru: "Отрицание: haven't got / hasn't got — без don't.", uz: "Inkor: haven't got / hasn't got — don't siz." },
          { en: "Don't forget a: a brother, a cat.", ru: "Не забывайте a: a brother, a cat.", uz: "a ni unutmang: a brother, a cat." },
        ],
        model: "I have got a brother and a sister. My brother has got a bike. We have got a cat. Her name is Murka. I haven't got a dog. My sister hasn't got a phone.",
        modelTr: {
          ru: "У меня есть брат и сестра. У моего брата есть велосипед. У нас есть кошка. Её зовут Мурка. У меня нет собаки. У моей сестры нет телефона.",
          uz: "Mening akam va singlim bor. Akamning velosipedi bor. Bizning mushugimiz bor. Uning ismi Murka. Mening itim yo‘q. Singlimning telefoni yo‘q.",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-have-got-basic-q1", kind: "mc", instr: CHOOSE,
        prompt: "Timur ___ a horse.",
        options: ["have got", "has got", "is got"], answer: 1,
        hint: { en: "Timur = he.", ru: "Timur = he.", uz: "Timur = he." },
        why: { en: "He → has got: Timur has got a horse.", ru: "Тимур = he, поэтому has got: Timur has got a horse.", uz: "He → has got: Timur has got a horse." },
      },
      {
        id: "prea1-have-got-basic-q2", kind: "fill", instr: FILL_VERB,
        prompt: "My parents ___ got a big car.",
        answer: ["have"],
        tr: { ru: "У моих родителей большая машина.", uz: "Ota-onamning katta mashinasi bor." },
        hint: { en: "my parents = they.", ru: "my parents = they.", uz: "my parents = they." },
        why: { en: "They → have got: My parents have got a big car.", ru: "Родители = they, поэтому have got: My parents have got a big car.", uz: "They → have got: My parents have got a big car." },
      },
      {
        id: "prea1-have-got-basic-q3", kind: "fix", instr: FIX,
        sentence: "She haven't got a brother.", at: 1, answer: ["hasn't"],
        hint: { en: "she → has → ?", ru: "she → has → ?", uz: "she → has → ?" },
        why: { en: "She hasn't got a brother. With he, she, it: hasn't got.", ru: "She hasn't got a brother. С he, she, it — hasn't got.", uz: "She hasn't got a brother. he, she, it bilan — hasn't got." },
      },
      {
        id: "prea1-have-got-basic-q4", kind: "order", instr: ORDER,
        words: ["We", "haven't", "got", "a", "garden"], extra: ["don't"],
        tr: { ru: "У нас нет сада.", uz: "Bizning bog‘imiz yo‘q." },
        hint: { en: "we → haven't got. One word is extra.", ru: "we → haven't got. Одно слово лишнее.", uz: "we → haven't got. Bitta so‘z ortiqcha." },
        why: { en: "We haven't got a garden.", ru: "We haven't got a garden. — don't лишнее.", uz: "We haven't got a garden. — don't ortiqcha." },
      },
      {
        id: "prea1-have-got-basic-q5", kind: "listen", instr: LISTEN,
        say: "I've got a sister, but I haven't got a brother.",
        prompt: "Who has the speaker got?",
        options: ["a brother", "a sister", "a brother and a sister"], answer: 1,
        hint: { en: "haven't got = no.", ru: "haven't got = нет.", uz: "haven't got = yo‘q." },
        why: { en: "I've got a sister. I haven't got a brother.", ru: "Сестра есть, брата нет.", uz: "Opasi (singlisi) bor, akasi yo‘q." },
      },
    ],
  },
  {
    id: "prea1-weather", level: "prea1", unit: "prea1-u6", title: "Weather words",
    mins: 15, skills: ["vocabulary", "listening", "speaking"],
    goal: {
      en: "You will be able to ask What's the weather like? and answer with It's sunny, It's cold, It's windy and other weather words.",
      ru: "Вы сможете спросить What's the weather like? (Какая погода?) и ответить: It's sunny, It's cold, It's windy и другими словами о погоде.",
      uz: "Siz What's the weather like? (Ob-havo qanday?) deb so‘ray olasiz va It's sunny, It's cold, It's windy kabi so‘zlar bilan javob bera olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "It's sunny: you need it", ru: "It's sunny: без it нельзя", uz: "It's sunny: it shart" },
        body: {
          en: "To talk about the weather, say It's + a weather word: It's sunny. It's cold. Many weather words are a noun + -y: sun → sunny, rain → rainy, cloud → cloudy, wind → windy, snow → snowy. Then come hot, warm and cold.",
          ru: "По-русски мы говорим просто «Солнечно». «Холодно». — без подлежащего. В английском так НЕЛЬЗЯ: в каждом предложении нужно подлежащее, поэтому говорим It's sunny. It's cold. Это it ничего не значит, но оно обязательно. Многие слова о погоде — это существительное + -y: sun (солнце) → sunny (солнечно), rain (дождь) → rainy (дождливо), cloud (облако) → cloudy (облачно), wind (ветер) → windy (ветрено), snow (снег) → snowy (снежно). Ещё три слова: hot (жарко), warm (тепло), cold (холодно).",
          uz: "O‘zbekchada oddiygina «Quyoshli». «Sovuq». deymiz — egasiz. Ingliz tilida bunday BO‘LMAYDI: har bir gapda ega kerak, shuning uchun It's sunny. It's cold. deymiz. Bu it hech narsani bildirmaydi, lekin u shart. Ob-havo so‘zlarining ko‘pi ot + -y: sun (quyosh) → sunny (quyoshli), rain (yomg‘ir) → rainy (yomg‘irli), cloud (bulut) → cloudy (bulutli), wind (shamol) → windy (shamolli), snow (qor) → snowy (qorli). Yana uchta so‘z: hot (issiq), warm (iliq), cold (sovuq).",
        },
        rules: [
          { en: "It's sunny. ✓ — Is sunny. ✗ — Sunny. (only in short answers)", ru: "It's sunny. ✓ — Is sunny. ✗ (нет подлежащего)", uz: "It's sunny. ✓ — Is sunny. ✗ (ega yo‘q)" },
          { en: "noun + y: rain → rainy, cloud → cloudy, wind → windy, snow → snowy", ru: "существительное + y: rain → rainy, cloud → cloudy, wind → windy, snow → snowy", uz: "ot + y: rain → rainy, cloud → cloudy, wind → windy, snow → snowy" },
          { en: "sun → sunny (double n!)", ru: "sun → sunny (две буквы n!)", uz: "sun → sunny (ikkita n!)" },
          { en: "hot > warm > cold", ru: "hot (жарко) > warm (тепло) > cold (холодно)", uz: "hot (issiq) > warm (iliq) > cold (sovuq)" },
        ],
        pattern: "It's + sunny / rainy / cloudy / windy / snowy / hot / warm / cold",
      },
      {
        t: "explain",
        head: { en: "What's the weather like?", ru: "Какая погода? — What's the weather like?", uz: "Ob-havo qanday? — What's the weather like?" },
        body: {
          en: "Ask: What's the weather like? Answer: It's warm and sunny. For no, say It isn't: It isn't cold. Use and for two words: It's cold and windy.",
          ru: "Вопрос о погоде запомните целиком: What's the weather like? — Какая погода? Не переводите «как» словом how: «How is the weather like?» — ошибка. Ответ: It's warm and sunny. — Тепло и солнечно. Отрицание: It isn't cold. — Не холодно. Два слова соединяем через and: It's cold and windy.",
          uz: "Ob-havo haqidagi savolni to‘liq yodlang: What's the weather like? — Ob-havo qanday? «Qanday» so‘zini how deb tarjima qilmang: «How is the weather like?» — xato. Javob: It's warm and sunny. — Iliq va quyoshli. Inkor: It isn't cold. — Sovuq emas. Ikki so‘z and bilan bog‘lanadi: It's cold and windy.",
        },
        rules: [
          { en: "What's the weather like? — It's sunny.", ru: "What's the weather like? — It's sunny. (Какая погода? — Солнечно.)", uz: "What's the weather like? — It's sunny. (Ob-havo qanday? — Quyoshli.)" },
          { en: "It isn't hot today. (isn't = is not)", ru: "It isn't hot today. — Сегодня не жарко. (isn't = is not)", uz: "It isn't hot today. — Bugun issiq emas. (isn't = is not)" },
          { en: "In summer it's hot in Tashkent. In winter it's cold in Moscow.", ru: "Летом в Ташкенте жарко. Зимой в Москве холодно. — In summer it's hot in Tashkent. In winter it's cold in Moscow.", uz: "Yozda Toshkentda issiq. Qishda Moskvada sovuq. — In summer it's hot in Tashkent. In winter it's cold in Moscow." },
        ],
        pattern: "What's the weather like? — It's … / It isn't …",
      },
      {
        t: "examples",
        items: [
          {
            en: "It's sunny today.", tr: { ru: "Сегодня солнечно.", uz: "Bugun quyoshli." }, hl: "It's sunny",
            note: { en: "It's = It is. You need it!", ru: "It's = It is. Без it нельзя!", uz: "It's = It is. it siz bo‘lmaydi!" },
          },
          { en: "It's cold and windy.", tr: { ru: "Холодно и ветрено.", uz: "Sovuq va shamolli." }, hl: "cold and windy" },
          { en: "What's the weather like? — It's warm.", tr: { ru: "Какая погода? — Тепло.", uz: "Ob-havo qanday? — Iliq." }, hl: "What's the weather like?" },
          { en: "It's rainy in London.", tr: { ru: "В Лондоне дождливо.", uz: "Londonda yomg‘irli." }, hl: "rainy" },
          { en: "It's cloudy today.", tr: { ru: "Сегодня облачно.", uz: "Bugun bulutli." }, hl: "cloudy" },
          { en: "In winter it's snowy in Moscow.", tr: { ru: "Зимой в Москве снежно.", uz: "Qishda Moskvada qor yog‘adi." }, hl: "snowy" },
          { en: "In summer it's very hot in Tashkent.", tr: { ru: "Летом в Ташкенте очень жарко.", uz: "Yozda Toshkentda juda issiq." }, hl: "very hot" },
          {
            en: "It isn't cold today.", tr: { ru: "Сегодня не холодно.", uz: "Bugun sovuq emas." }, hl: "isn't",
            note: { en: "isn't = is not.", ru: "isn't = is not.", uz: "isn't = is not." },
          },
          { en: "Is it windy? — Yes, it is.", tr: { ru: "Ветрено? — Да.", uz: "Shamol bormi? — Ha." }, hl: "Is it windy?" },
          { en: "It's warm and sunny in Samarkand.", tr: { ru: "В Самарканде тепло и солнечно.", uz: "Samarqandda iliq va quyoshli." }, hl: "warm and sunny" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "sunny", ipa: "/ˈsʌn.i/", pos: "adjective", def: { en: "with a lot of sun", ru: "много солнца", uz: "quyosh ko‘p" }, tr: { ru: "солнечно", uz: "quyoshli" }, ex: "It's sunny today.", exTr: { ru: "Сегодня солнечно.", uz: "Bugun quyoshli." } },
          { w: "rainy", ipa: "/ˈreɪ.ni/", pos: "adjective", def: { en: "with a lot of rain", ru: "идёт дождь", uz: "yomg‘ir yog‘yapti" }, tr: { ru: "дождливо", uz: "yomg‘irli" }, ex: "It's rainy in London.", exTr: { ru: "В Лондоне дождливо.", uz: "Londonda yomg‘irli." } },
          { w: "cloudy", ipa: "/ˈklaʊ.di/", pos: "adjective", def: { en: "with grey clouds in the sky", ru: "на небе серые облака", uz: "osmonda kulrang bulutlar" }, tr: { ru: "облачно", uz: "bulutli" }, ex: "It's cloudy and cold.", exTr: { ru: "Облачно и холодно.", uz: "Bulutli va sovuq." } },
          { w: "windy", ipa: "/ˈwɪn.di/", pos: "adjective", def: { en: "with a lot of wind", ru: "дует сильный ветер", uz: "kuchli shamol esyapti" }, tr: { ru: "ветрено", uz: "shamolli" }, ex: "It's windy today.", exTr: { ru: "Сегодня ветрено.", uz: "Bugun shamolli." } },
          { w: "snowy", ipa: "/ˈsnəʊ.i/", pos: "adjective", def: { en: "with snow; white everywhere", ru: "идёт снег, всё белое", uz: "qor yog‘yapti, hamma yoq oppoq" }, tr: { ru: "снежно", uz: "qorli" }, ex: "In winter it's snowy.", exTr: { ru: "Зимой снежно.", uz: "Qishda qor yog‘adi." } },
          { w: "hot", ipa: "/hɒt/", pos: "adjective", def: { en: "very warm, like 40°C", ru: "очень тепло, как +40°C", uz: "juda iliq, +40°C kabi" }, tr: { ru: "жарко", uz: "issiq" }, ex: "It's hot in summer.", exTr: { ru: "Летом жарко.", uz: "Yozda issiq." } },
          { w: "warm", ipa: "/wɔːm/", pos: "adjective", def: { en: "nice, not hot and not cold", ru: "приятно: не жарко и не холодно", uz: "yoqimli: issiq ham emas, sovuq ham emas" }, tr: { ru: "тепло", uz: "iliq" }, ex: "It's warm in spring.", exTr: { ru: "Весной тепло.", uz: "Bahorda iliq." } },
          { w: "cold", ipa: "/kəʊld/", pos: "adjective", def: { en: "not warm, like 0°C", ru: "не тепло, как 0°C", uz: "iliq emas, 0°C kabi" }, tr: { ru: "холодно", uz: "sovuq" }, ex: "It's cold in Moscow.", exTr: { ru: "В Москве холодно.", uz: "Moskvada sovuq." } },
          { w: "weather", ipa: "/ˈweð.ə/", pos: "noun", def: { en: "sun, rain, wind, hot or cold outside", ru: "солнце, дождь, ветер, жара или холод на улице", uz: "tashqaridagi quyosh, yomg‘ir, shamol, issiq yoki sovuq" }, tr: { ru: "погода", uz: "ob-havo" }, ex: "What's the weather like?", exTr: { ru: "Какая погода?", uz: "Ob-havo qanday?" } },
          { w: "today", ipa: "/təˈdeɪ/", pos: "adverb", def: { en: "this day", ru: "в этот день", uz: "shu kun" }, tr: { ru: "сегодня", uz: "bugun" }, ex: "It's cloudy today.", exTr: { ru: "Сегодня облачно.", uz: "Bugun bulutli." } },
          { w: "summer", ipa: "/ˈsʌm.ə/", pos: "noun", def: { en: "the hot time of the year: June, July, August", ru: "жаркое время года: июнь, июль, август", uz: "yilning issiq fasli: iyun, iyul, avgust" }, tr: { ru: "лето", uz: "yoz" }, ex: "In summer it's hot.", exTr: { ru: "Летом жарко.", uz: "Yozda issiq." } },
          { w: "winter", ipa: "/ˈwɪn.tə/", pos: "noun", def: { en: "the cold time of the year: December, January, February", ru: "холодное время года: декабрь, январь, февраль", uz: "yilning sovuq fasli: dekabr, yanvar, fevral" }, tr: { ru: "зима", uz: "qish" }, ex: "In winter it's cold.", exTr: { ru: "Зимой холодно.", uz: "Qishda sovuq." } },
        ],
      },
      {
        t: "listen",
        title: "The weather today",
        intro: {
          en: "Listen to a short weather report on the radio. Where is it sunny? Where is it cold?",
          ru: "Послушайте короткий прогноз погоды по радио. Где солнечно? Где холодно?",
          uz: "Radiodagi qisqa ob-havo ma’lumotini tinglang. Qayerda quyoshli? Qayerda sovuq?",
        },
        lines: [
          { who: "Radio", voice: "f", text: "Good morning! Here is the weather for today.", tr: { ru: "Доброе утро! Вот погода на сегодня.", uz: "Xayrli tong! Mana bugungi ob-havo." } },
          { who: "Radio", voice: "f", text: "In Tashkent, it's sunny and hot.", tr: { ru: "В Ташкенте солнечно и жарко.", uz: "Toshkentda quyoshli va issiq." } },
          { who: "Radio", voice: "f", text: "In Samarkand, it's windy and warm.", tr: { ru: "В Самарканде ветрено и тепло.", uz: "Samarqandda shamolli va iliq." } },
          { who: "Radio", voice: "f", text: "In Moscow, it's cloudy and cold.", tr: { ru: "В Москве облачно и холодно.", uz: "Moskvada bulutli va sovuq." } },
          { who: "Radio", voice: "f", text: "In London, it's rainy. Take an umbrella!", tr: { ru: "В Лондоне дождливо. Возьмите зонт!", uz: "Londonda yomg‘irli. Soyabon oling!" } },
          { who: "Radio", voice: "f", text: "And in the mountains, it's snowy. Have a nice day!", tr: { ru: "А в горах снежно. Хорошего дня!", uz: "Tog‘larda esa qor yog‘yapti. Kuningiz xayrli o‘tsin!" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Anna", voice: "f2", text: "Hi, Timur! What's the weather like in Tashkent?", tr: { ru: "Привет, Тимур! Какая погода в Ташкенте?", uz: "Salom, Timur! Toshkentda ob-havo qanday?" } },
          { who: "Timur", voice: "m", text: "It's sunny and hot. And in Moscow?", tr: { ru: "Солнечно и жарко. А в Москве?", uz: "Quyoshli va issiq. Moskvada-chi?" } },
          { who: "Anna", voice: "f2", text: "It's cloudy and cold.", tr: { ru: "Облачно и холодно.", uz: "Bulutli va sovuq." } },
          { who: "Timur", voice: "m", text: "Is it snowy?", tr: { ru: "Идёт снег?", uz: "Qor yog‘yaptimi?" } },
          { who: "Anna", voice: "f2", text: "No, it isn't. But it's very windy!", tr: { ru: "Нет. Но очень ветрено!", uz: "Yo‘q. Lekin juda shamolli!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Is cold today.", right: "It's cold today.",
            why: { en: "An English sentence needs a subject. Use it.", ru: "В английском предложении нужно подлежащее. «Холодно» → It's cold.", uz: "Inglizcha gapda ega bo‘lishi shart. «Sovuq» → It's cold." },
          },
          {
            wrong: "It's sun today.", right: "It's sunny today.",
            why: { en: "sun is a noun. For weather, use the -y word: sunny.", ru: "sun — существительное (солнце). О погоде говорим словом на -y: sunny.", uz: "sun — ot (quyosh). Ob-havo haqida -y li so‘z ishlatiladi: sunny." },
          },
          {
            wrong: "How is the weather like?", right: "What's the weather like?",
            why: { en: "Learn the question as one block: What's the weather like?", ru: "«Какая погода?» по-английски — What's the weather like? Слово how здесь не используется.", uz: "«Ob-havo qanday?» inglizcha — What's the weather like? Bu yerda how ishlatilmaydi." },
          },
          {
            wrong: "In winter is snowy.", right: "In winter it's snowy.",
            why: { en: "Even after In winter, you need it.", ru: "Даже после In winter нужно it.", uz: "In winter dan keyin ham it kerak." },
          },
          {
            wrong: "Is it windy? — Yes, it's.", right: "Is it windy? — Yes, it is.",
            why: { en: "At the end of a short answer, use the full form: Yes, it is.", ru: "В конце краткого ответа нельзя сокращать: Yes, it is. (НЕ Yes, it's.)", uz: "Qisqa javob oxirida qisqartirilmaydi: Yes, it is. (Yes, it's — XATO.)" },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-weather-e1", kind: "mc", instr: CHOOSE,
          prompt: "The sun is in the sky. It's ___.",
          options: ["sunny", "rainy", "snowy"], answer: 0,
          hint: { en: "sun → ?", ru: "sun → ?", uz: "sun → ?" },
          why: { en: "sun → sunny.", ru: "sun → sunny — солнечно.", uz: "sun → sunny — quyoshli." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-weather-e2", kind: "match",
          instr: { en: "Match the weather word with its meaning.", ru: "Соедините слово о погоде с его значением.", uz: "Ob-havo so‘zini uning ma’nosi bilan moslang." },
          pairs: [
            { en: "rainy", m: { en: "water falls from the sky", ru: "дождливо", uz: "yomg‘irli" } },
            { en: "cloudy", m: { en: "grey clouds in the sky", ru: "облачно", uz: "bulutli" } },
            { en: "windy", m: { en: "a lot of wind", ru: "ветрено", uz: "shamolli" } },
            { en: "snowy", m: { en: "white snow everywhere", ru: "снежно", uz: "qorli" } },
            { en: "warm", m: { en: "not hot, not cold", ru: "тепло", uz: "iliq" } },
          ],
          hint: { en: "Take away -y: rain, cloud, wind, snow.", ru: "Уберите -y: rain, cloud, wind, snow.", uz: "-y ni olib tashlang: rain, cloud, wind, snow." },
          why: { en: "rain → rainy, cloud → cloudy, wind → windy, snow → snowy; warm = not hot, not cold.", ru: "rainy — дождливо, cloudy — облачно, windy — ветрено, snowy — снежно, warm — тепло.", uz: "rainy — yomg‘irli, cloudy — bulutli, windy — shamolli, snowy — qorli, warm — iliq." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-weather-e3", kind: "mc",
          instr: { en: "How do you say «Холодно» / «Sovuq» in English?", ru: "Как сказать «Холодно» по-английски?", uz: "«Sovuq» inglizcha qanday aytiladi?" },
          prompt: "Which is correct English?",
          options: ["Is cold.", "It's cold.", "Cold is."], answer: 1,
          wrong: {
            0: { en: "There is no subject. Add it.", ru: "Нет подлежащего. Нужно it.", uz: "Ega yo‘q. it kerak." },
            2: { en: "Wrong word order and no it.", ru: "Неправильный порядок слов и нет it.", uz: "So‘z tartibi noto‘g‘ri va it yo‘q." },
          },
          hint: { en: "It + is + weather word.", ru: "It + is + слово о погоде.", uz: "It + is + ob-havo so‘zi." },
          why: { en: "It's cold. English needs the subject it.", ru: "It's cold. В английском нужно подлежащее it.", uz: "It's cold. Ingliz tilida it egasi kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-weather-e4", kind: "fill",
          instr: { en: "Make a weather word from rain.", ru: "Образуйте слово о погоде от rain.", uz: "rain so‘zidan ob-havo so‘zini yasang." },
          prompt: "Take an umbrella. It's ___ today.",
          answer: ["rainy"],
          tr: { ru: "Возьми зонт. Сегодня дождливо.", uz: "Soyabon ol. Bugun yomg‘irli." },
          hint: { en: "rain + y.", ru: "rain + y.", uz: "rain + y." },
          why: { en: "rain → rainy.", ru: "rain → rainy — дождливо.", uz: "rain → rainy — yomg‘irli." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-weather-e5", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "What's the ___ like? — It's sunny.",
          answer: ["weather"],
          tr: { ru: "Какая погода? — Солнечно.", uz: "Ob-havo qanday? — Quyoshli." },
          hint: { en: "погода / ob-havo", ru: "погода", uz: "ob-havo" },
          why: { en: "What's the weather like?", ru: "What's the weather like? — Какая погода?", uz: "What's the weather like? — Ob-havo qanday?" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-weather-e6", kind: "fix", instr: FIX,
          sentence: "It's sun today.", at: 1, answer: ["sunny"],
          hint: { en: "We need the weather word, not the noun.", ru: "Нужно слово о погоде, а не существительное.", uz: "Ot emas, ob-havo so‘zi kerak." },
          why: { en: "It's sunny today.", ru: "It's sunny today. — Сегодня солнечно.", uz: "It's sunny today. — Bugun quyoshli." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-weather-e7", kind: "fix", instr: FIX,
          sentence: "How is the weather like?", at: 0, answer: ["What"],
          hint: { en: "The question starts with a different word.", ru: "Вопрос начинается с другого слова.", uz: "Savol boshqa so‘z bilan boshlanadi." },
          why: { en: "What is the weather like? = What's the weather like?", ru: "What is the weather like? = What's the weather like? — Какая погода?", uz: "What is the weather like? = What's the weather like? — Ob-havo qanday?" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-weather-e8", kind: "order", instr: ORDER_Q,
          words: ["What's", "the", "weather", "like"], extra: ["how"],
          tr: { ru: "Какая погода?", uz: "Ob-havo qanday?" },
          hint: { en: "Start with What's. One word is extra.", ru: "Начните с What's. Одно слово лишнее.", uz: "What's bilan boshlang. Bitta so‘z ortiqcha." },
          why: { en: "What's the weather like? how is extra.", ru: "What's the weather like? Слово how лишнее.", uz: "What's the weather like? how so‘zi ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-weather-e9", kind: "order", instr: ORDER,
          words: ["It", "is", "very", "cold"], extra: ["has"],
          tr: { ru: "Очень холодно.", uz: "Juda sovuq." },
          hint: { en: "It + is + very + cold. One word is extra.", ru: "It + is + very + cold. Одно слово лишнее.", uz: "It + is + very + cold. Bitta so‘z ortiqcha." },
          why: { en: "It is very cold. very goes before cold.", ru: "It is very cold. very стоит перед cold.", uz: "It is very cold. very cold dan oldin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-weather-e10", kind: "multi",
          instr: { en: "Choose all the weather words.", ru: "Выберите все слова о погоде.", uz: "Barcha ob-havo so‘zlarini tanlang." },
          prompt: "Which are weather words?",
          options: ["sunny", "cow", "windy", "cloudy", "carrot"], answer: [0, 2, 3],
          hint: { en: "Three end in -y.", ru: "Три слова оканчиваются на -y.", uz: "Uchta so‘z -y bilan tugaydi." },
          why: { en: "sunny, windy, cloudy are weather words. cow is an animal; carrot is a vegetable.", ru: "sunny, windy, cloudy — погода. cow — животное, carrot — овощ.", uz: "sunny, windy, cloudy — ob-havo. cow — hayvon, carrot — sabzavot." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-weather-e11", kind: "mc", instr: CHOOSE,
          prompt: "Not hot and not cold. It's ___.",
          options: ["warm", "snowy", "hot"], answer: 0,
          hint: { en: "In the middle: hot > ? > cold.", ru: "Посередине: hot > ? > cold.", uz: "O‘rtada: hot > ? > cold." },
          why: { en: "warm = not hot, not cold.", ru: "warm — тепло: не жарко и не холодно.", uz: "warm — iliq: issiq ham, sovuq ham emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-weather-e12", kind: "fill",
          instr: { en: "Write the negative of is.", ru: "Впишите отрицательную форму is.", uz: "is ning inkor shaklini yozing." },
          prompt: "It ___ cold today. It's warm.",
          answer: ["isn't", "is not"],
          tr: { ru: "Сегодня не холодно. Тепло.", uz: "Bugun sovuq emas. Iliq." },
          hint: { en: "is + not.", ru: "is + not.", uz: "is + not." },
          why: { en: "It isn't cold. (isn't = is not)", ru: "It isn't cold. — Не холодно. (isn't = is not)", uz: "It isn't cold. — Sovuq emas. (isn't = is not)" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-weather-e13", kind: "listen", instr: LISTEN,
          say: "In Tashkent, it's sunny and hot.",
          prompt: "What's the weather like in Tashkent?",
          options: ["sunny and hot", "cloudy and cold", "windy and warm"], answer: 0,
          hint: { en: "Two words with and.", ru: "Два слова через and.", uz: "and bilan ikki so‘z." },
          why: { en: "In Tashkent, it's sunny and hot.", ru: "В Ташкенте солнечно и жарко.", uz: "Toshkentda quyoshli va issiq." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-weather-e14", kind: "listen", instr: LISTEN,
          say: "In Moscow, it's cloudy and cold.",
          prompt: "What's the weather like in Moscow?",
          options: ["sunny and hot", "rainy", "cloudy and cold"], answer: 2,
          hint: { en: "Listen for cloud…", ru: "Слушайте слово на cloud…", uz: "cloud… so‘ziga quloq soling." },
          why: { en: "In Moscow, it's cloudy and cold.", ru: "В Москве облачно и холодно.", uz: "Moskvada bulutli va sovuq." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-weather-e15", kind: "listen", instr: LISTEN,
          say: "In London, it's rainy. Take an umbrella!",
          prompt: "Where is it rainy?",
          options: ["in Tashkent", "in Samarkand", "in London"], answer: 2,
          hint: { en: "Listen to the city name.", ru: "Слушайте название города.", uz: "Shahar nomiga quloq soling." },
          why: { en: "In London, it's rainy.", ru: "В Лондоне дождливо — нужен зонт.", uz: "Londonda yomg‘irli — soyabon kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-weather-e16", kind: "dict", instr: DICT,
          say: "It's windy and warm.",
          answer: ["It's windy and warm.", "It is windy and warm."],
          hint: { en: "Four words. It's = It is.", ru: "Четыре слова. It's = It is.", uz: "To‘rt so‘z. It's = It is." },
          why: { en: "It's windy and warm.", ru: "It's windy and warm. — Ветрено и тепло.", uz: "It's windy and warm. — Shamolli va iliq." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then look out of the window and say what the weather is like today.",
          ru: "Послушайте и повторите. Потом посмотрите в окно и скажите, какая погода сегодня.",
          uz: "Tinglang va takrorlang. Keyin derazadan qarang va bugun ob-havo qandayligini ayting.",
        },
        lines: [
          { voice: "f", text: "What's the weather like?", tr: { ru: "Какая погода?", uz: "Ob-havo qanday?" } },
          { voice: "m", text: "It's sunny and hot.", tr: { ru: "Солнечно и жарко.", uz: "Quyoshli va issiq." } },
          { voice: "f2", text: "It's cloudy and cold.", tr: { ru: "Облачно и холодно.", uz: "Bulutli va sovuq." } },
          { voice: "m2", text: "It isn't windy today.", tr: { ru: "Сегодня не ветрено.", uz: "Bugun shamol yo‘q." } },
          { voice: "f", text: "In winter it's snowy.", tr: { ru: "Зимой снежно.", uz: "Qishda qor yog‘adi." } },
        ],
      },
      {
        t: "write", min: 12,
        prompt: {
          en: "Write about the weather in your city: today, in summer and in winter.",
          ru: "Напишите о погоде в вашем городе: сегодня, летом и зимой.",
          uz: "Shahringizdagi ob-havo haqida yozing: bugun, yozda va qishda.",
        },
        tips: [
          { en: "Always start with It's: It's sunny.", ru: "Всегда начинайте с It's: It's sunny.", uz: "Doim It's bilan boshlang: It's sunny." },
          { en: "Join two words with and: It's cold and windy.", ru: "Соединяйте два слова через and: It's cold and windy.", uz: "Ikki so‘zni and bilan bog‘lang: It's cold and windy." },
        ],
        model: "Today in Tashkent it's sunny and warm. It isn't windy. In summer it's very hot. In winter it's cold, and sometimes it's snowy.",
        modelTr: {
          ru: "Сегодня в Ташкенте солнечно и тепло. Не ветрено. Летом очень жарко. Зимой холодно, а иногда идёт снег.",
          uz: "Bugun Toshkentda quyoshli va iliq. Shamol yo‘q. Yozda juda issiq bo‘ladi. Qishda sovuq, ba’zan qor yog‘adi.",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-weather-q1", kind: "mc", instr: CHOOSE,
        prompt: "It's white everywhere. It's ___.",
        options: ["snowy", "sunny", "hot"], answer: 0,
        hint: { en: "snow + y.", ru: "snow + y.", uz: "snow + y." },
        why: { en: "snow → snowy.", ru: "snow → snowy — снежно.", uz: "snow → snowy — qorli." },
      },
      {
        id: "prea1-weather-q2", kind: "fill",
        instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
        prompt: "What's the weather ___? — It's warm.",
        answer: ["like"],
        tr: { ru: "Какая погода? — Тепло.", uz: "Ob-havo qanday? — Iliq." },
        hint: { en: "The question ends with a short word.", ru: "Вопрос заканчивается коротким словом.", uz: "Savol qisqa so‘z bilan tugaydi." },
        why: { en: "What's the weather like?", ru: "What's the weather like? — like в конце обязательно.", uz: "What's the weather like? — oxirida like shart." },
      },
      {
        id: "prea1-weather-q3", kind: "fix", instr: FIX,
        sentence: "It's cloud and cold.", at: 1, answer: ["cloudy"],
        hint: { en: "noun + y.", ru: "существительное + y.", uz: "ot + y." },
        why: { en: "It's cloudy and cold.", ru: "It's cloudy and cold. — Облачно и холодно.", uz: "It's cloudy and cold. — Bulutli va sovuq." },
      },
      {
        id: "prea1-weather-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["Is hot in summer.", "In summer is hot.", "In summer it's hot."], answer: 2,
        hint: { en: "Find it.", ru: "Найдите it.", uz: "it ni toping." },
        why: { en: "In summer it's hot. The sentence needs it.", ru: "In summer it's hot. Без it нельзя.", uz: "In summer it's hot. it siz bo‘lmaydi." },
      },
      {
        id: "prea1-weather-q5", kind: "listen", instr: LISTEN,
        say: "In Samarkand, it's windy and warm.",
        prompt: "What's the weather like in Samarkand?",
        options: ["windy and warm", "rainy and cold", "sunny and hot"], answer: 0,
        hint: { en: "wind + y.", ru: "wind + y.", uz: "wind + y." },
        why: { en: "In Samarkand, it's windy and warm.", ru: "В Самарканде ветрено и тепло.", uz: "Samarqandda shamolli va iliq." },
      },
    ],
  },
];
