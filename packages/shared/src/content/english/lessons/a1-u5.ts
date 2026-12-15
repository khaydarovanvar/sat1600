/* English Academy · unit a1-u5 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a1-some-any", level: "a1", unit: "a1-u5", title: "some and any",
    mins: 20, skills: ["grammar", "vocabulary", "speaking"],
    goal: {
      en: "You will be able to use some and any with plural and uncountable nouns, say what you have got and haven't got at home or in a shop, and make offers and requests with some.",
      ru: "Вы научитесь употреблять some и any с существительными во множественном числе и неисчисляемыми, говорить, что у вас есть и чего нет дома или в магазине, а также предлагать и просить с помощью some.",
      uz: "Siz some va any ni ko‘plikdagi va sanalmaydigan otlar bilan ishlatishni, uyda yoki do‘konda nima bor-yo‘qligini aytishni hamda some yordamida taklif va iltimos qilishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "some: positive sentences, offers and requests", ru: "some: утвердительные предложения, предложения и просьбы", uz: "some: bo‘lishli gaplar, taklif va iltimoslar" },
        body: {
          en: "Use some before plural nouns (apples, eggs) and uncountable nouns (milk, bread, money) when you don't say the exact number or amount. Use some in positive sentences: There are some apples. I've got some money. We also use some in offers and requests, because we expect the answer yes: Would you like some tea? Can I have some water, please?",
          ru: "Some ставится перед существительными во множественном числе (apples, eggs) и неисчисляемыми (milk, bread, money), когда мы не называем точное количество. По-русски some часто не переводится или значит «несколько, немного». Some используется в утвердительных предложениях: There are some apples — Есть (несколько) яблок. I've got some money — У меня есть (немного) денег. Some также используется в предложениях что-то сделать и в просьбах, потому что мы ждём ответа «да»: Would you like some tea? Can I have some water, please?",
          uz: "Some ko‘plikdagi otlar (apples, eggs) va sanalmaydigan otlar (milk, bread, money) oldidan, aniq son yoki miqdor aytilmaganda ishlatiladi. O‘zbekchada some ko‘pincha tarjima qilinmaydi yoki “bir nechta, bir oz” degan ma’noni beradi. Some bo‘lishli gaplarda keladi: There are some apples — Bir nechta olma bor. I've got some money — Menda bir oz pul bor. Some taklif va iltimoslarda ham ishlatiladi, chunki biz “ha” javobini kutamiz: Would you like some tea? Can I have some water, please?",
        },
        rules: [
          { en: "+ some + plural noun: There are some eggs in the fridge.", ru: "+ some + существительное во мн. числе: There are some eggs in the fridge.", uz: "+ some + ko‘plikdagi ot: There are some eggs in the fridge." },
          { en: "+ some + uncountable noun: We've got some rice.", ru: "+ some + неисчисляемое существительное: We've got some rice.", uz: "+ some + sanalmaydigan ot: We've got some rice." },
          { en: "Offers and requests: Would you like some juice? · Can I have some bread, please?", ru: "Предложения и просьбы: Would you like some juice? · Can I have some bread, please?", uz: "Taklif va iltimoslar: Would you like some juice? · Can I have some bread, please?" },
        ],
        pattern: "+ some · − not … any · ? any · offer / request: some",
      },
      {
        t: "explain",
        head: { en: "any: negatives and questions", ru: "any: отрицания и вопросы", uz: "any: inkor va so‘roq gaplar" },
        body: {
          en: "Use any in negative sentences and in normal questions: We haven't got any milk. There aren't any shops here. Have you got any eggs? Is there any sugar? Do NOT use some or any with one singular countable thing — use a/an: I'd like an apple (one), I'd like some apples (a few). And never say “no any”: not + any is already negative.",
          ru: "Any используется в отрицательных предложениях и в обычных вопросах: We haven't got any milk — У нас нет (совсем) молока. There aren't any shops here — Здесь нет никаких магазинов. Have you got any eggs? — У тебя есть (какие-нибудь) яйца? НЕ используйте some или any с одним предметом в единственном числе — нужен артикль a/an: I'd like an apple (одно яблоко), I'd like some apples (несколько яблок). И никогда не говорите «no any»: not + any — это уже отрицание.",
          uz: "Any inkor gaplarda va oddiy so‘roq gaplarda ishlatiladi: We haven't got any milk — Bizda (umuman) sut yo‘q. There aren't any shops here — Bu yerda hech qanday do‘kon yo‘q. Have you got any eggs? — Senda (biror) tuxum bormi? Birlikdagi bitta sanaladigan narsa bilan some yoki any ISHLATILMAYDI — a/an artikli kerak: I'd like an apple (bitta olma), I'd like some apples (bir nechta olma). “no any” hech qachon deyilmaydi: not + any o‘zi inkor.",
        },
        rules: [
          { en: "− not + any: There isn't any cheese. I haven't got any money.", ru: "− not + any: There isn't any cheese. I haven't got any money.", uz: "− not + any: There isn't any cheese. I haven't got any money." },
          { en: "? any: Are there any bananas? Have you got any bread?", ru: "? any: Are there any bananas? Have you got any bread?", uz: "? any: Are there any bananas? Have you got any bread?" },
          { en: "One thing → a/an, not some: Can I have a banana? (NOT some banana)", ru: "Один предмет → a/an, а не some: Can I have a banana? (НЕ some banana)", uz: "Bitta narsa → a/an, some emas: Can I have a banana? (some banana — XATO)" },
          { en: "NOT: I haven't got no any money. → I haven't got any money.", ru: "НЕ: I haven't got no any money. → I haven't got any money.", uz: "XATO: I haven't got no any money. → TO‘G‘RI: I haven't got any money." },
        ],
        pattern: "There aren't any + plural · Is there any + uncountable? · a/an + one thing",
      },
      {
        t: "examples",
        items: [
          { en: "There are some apples on the table.", tr: { ru: "На столе есть яблоки.", uz: "Stol ustida bir nechta olma bor." }, hl: "some apples" },
          {
            en: "I've got some money in my bag.", tr: { ru: "У меня в сумке есть немного денег.", uz: "Sumkamda bir oz pul bor." }, hl: "some money",
            note: { en: "money is uncountable: some money, not some moneys.", ru: "money — неисчисляемое: some money, а не some moneys.", uz: "money — sanalmaydigan ot: some money, some moneys emas." },
          },
          { en: "We need some eggs and some milk.", tr: { ru: "Нам нужны яйца и молоко.", uz: "Bizga tuxum va sut kerak." }, hl: "some eggs" },
          { en: "We haven't got any bread.", tr: { ru: "У нас нет хлеба.", uz: "Bizda non yo‘q." }, hl: "any bread" },
          { en: "There aren't any shops in our street.", tr: { ru: "На нашей улице нет магазинов.", uz: "Bizning ko‘chada hech qanday do‘kon yo‘q." }, hl: "any shops" },
          { en: "Have you got any tomatoes?", tr: { ru: "У вас есть помидоры?", uz: "Sizda pomidor bormi?" }, hl: "any tomatoes" },
          { en: "Is there any sugar in the cupboard?", tr: { ru: "В шкафу есть сахар?", uz: "Shkafda shakar bormi?" }, hl: "any sugar" },
          {
            en: "Would you like some tea?", tr: { ru: "Хотите чаю?", uz: "Choy ichasizmi?" }, hl: "some tea",
            note: { en: "This is a question, but it is an offer, so we use some.", ru: "Это вопрос, но это предложение (угощение), поэтому some.", uz: "Bu so‘roq gap, lekin taklif, shuning uchun some ishlatiladi." },
          },
          { en: "Can I have some water, please?", tr: { ru: "Можно мне воды, пожалуйста?", uz: "Iltimos, menga suv bera olasizmi?" }, hl: "some water" },
          {
            en: "I'd like an orange, please.", tr: { ru: "Мне апельсин, пожалуйста.", uz: "Menga bitta apelsin bering, iltimos." }, hl: "an orange",
            note: { en: "One thing → a/an, not some.", ru: "Один предмет → a/an, а не some.", uz: "Bitta narsa → a/an, some emas." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "some", ipa: "/sʌm/", pos: "determiner", def: { en: "a number or amount of something, not exact", ru: "некоторое количество, неточно — «несколько, немного»", uz: "aniq bo‘lmagan miqdor — “bir nechta, bir oz”" }, tr: { ru: "несколько, немного", uz: "bir nechta, bir oz" }, ex: "I've got some biscuits.", exTr: { ru: "У меня есть печенье.", uz: "Menda bir oz pechenye bor." } },
          { w: "any", ipa: "/ˈen.i/", pos: "determiner", def: { en: "used in negatives and questions instead of some", ru: "используется вместо some в отрицаниях и вопросах", uz: "inkor va so‘roq gaplarda some o‘rniga ishlatiladi" }, tr: { ru: "какой-нибудь, нисколько", uz: "biror, hech qanday" }, ex: "Have you got any brothers?", exTr: { ru: "У тебя есть братья?", uz: "Aka-ukalaring bormi?" } },
          { w: "shopping list", ipa: "/ˈʃɒp.ɪŋ lɪst/", pos: "noun", def: { en: "a paper with the things you need to buy", ru: "листок, на котором записано, что нужно купить", uz: "sotib olinadigan narsalar yozilgan qog‘oz" }, tr: { ru: "список покупок", uz: "xaridlar ro‘yxati" }, ex: "Milk is on my shopping list.", exTr: { ru: "Молоко есть в моём списке покупок.", uz: "Sut xaridlar ro‘yxatimda bor." } },
          { w: "buy", ipa: "/baɪ/", pos: "verb", def: { en: "to get something and pay money for it", ru: "получить что-то, заплатив деньги", uz: "pul to‘lab biror narsa olish" }, tr: { ru: "покупать", uz: "sotib olmoq" }, ex: "We buy fruit at the market.", exTr: { ru: "Мы покупаем фрукты на рынке.", uz: "Biz mevani bozordan sotib olamiz." } },
          { w: "need", ipa: "/niːd/", pos: "verb", def: { en: "you must have it; you can't do without it",ru: "нуждаться в чём-то; «нужно»", uz: "biror narsa kerak bo‘lmoq" }, tr: { ru: "нуждаться, нужно", uz: "kerak bo‘lmoq" }, ex: "I need some new pens.", exTr: { ru: "Мне нужны новые ручки.", uz: "Menga yangi ruchkalar kerak." } },
          { w: "bottle", ipa: "/ˈbɒt.əl/", pos: "noun", def: { en: "a glass or plastic container for water, milk, juice", ru: "стеклянная или пластиковая ёмкость для воды, молока, сока", uz: "suv, sut, sharbat uchun shisha yoki plastik idish" }, tr: { ru: "бутылка", uz: "shisha" }, ex: "Can I have a bottle of water?", exTr: { ru: "Можно мне бутылку воды?", uz: "Menga bir shisha suv bera olasizmi?" } },
          { w: "packet", ipa: "/ˈpæk.ɪt/", pos: "noun", def: { en: "a small paper or plastic bag or box with food in it", ru: "небольшая упаковка (пакет, пачка) с продуктами", uz: "ichida ovqat bo‘lgan kichik qog‘oz yoki plastik qadoq" }, tr: { ru: "пачка, пакет", uz: "paket, quti" }, ex: "We need a packet of tea.", exTr: { ru: "Нам нужна пачка чая.", uz: "Bizga bir quti choy kerak." } },
          { w: "kilo", ipa: "/ˈkiː.ləʊ/", pos: "noun", def: { en: "a kilogram: 1,000 grams", ru: "килограмм: 1000 граммов", uz: "kilogramm: 1000 gramm" }, tr: { ru: "килограмм", uz: "kilo" }, ex: "Two kilos of potatoes, please.", exTr: { ru: "Два килограмма картошки, пожалуйста.", uz: "Ikki kilo kartoshka bering, iltimos." } },
          { w: "loaf", ipa: "/ləʊf/", pos: "noun", def: { en: "one whole piece of bread", ru: "целая буханка хлеба", uz: "butun bir non" }, tr: { ru: "буханка", uz: "bitta non" }, ex: "Let's buy a loaf of bread.", exTr: { ru: "Давай купим буханку хлеба.", uz: "Keling, bitta non sotib olaylik." } },
          { w: "money", ipa: "/ˈmʌn.i/", pos: "noun", def: { en: "what you pay with: coins and notes (uncountable)", ru: "то, чем платят: монеты и купюры (неисчисляемое)", uz: "to‘lov vositasi: tanga va qog‘oz pullar (sanalmaydigan ot)" }, tr: { ru: "деньги", uz: "pul" }, ex: "I haven't got any money.", exTr: { ru: "У меня нет денег.", uz: "Menda umuman pul yo‘q." } },
          { w: "biscuit", ipa: "/ˈbɪs.kɪt/", pos: "noun", def: { en: "a small flat sweet cake, dry and hard", ru: "печенье", uz: "pechenye" }, tr: { ru: "печенье", uz: "pechenye" }, ex: "Would you like some biscuits?", exTr: { ru: "Хочешь печенья?", uz: "Pechenye yeysanmi?" } },
          { w: "cheese", ipa: "/tʃiːz/", pos: "noun", def: { en: "a yellow or white food made from milk (uncountable)", ru: "жёлтый или белый продукт из молока (неисчисляемое)", uz: "sutdan tayyorlanadigan sariq yoki oq ovqat (sanalmaydigan ot)" }, tr: { ru: "сыр", uz: "pishloq" }, ex: "There's some cheese in the fridge.", exTr: { ru: "В холодильнике есть сыр.", uz: "Muzlatgichda bir oz pishloq bor." } },
          { w: "fridge", ipa: "/frɪdʒ/", pos: "noun", def: { en: "a cold box in the kitchen for food", ru: "холодильник на кухне", uz: "oshxonadagi ovqat saqlanadigan sovuq quti" }, tr: { ru: "холодильник", uz: "muzlatgich" }, ex: "Is there any juice in the fridge?", exTr: { ru: "В холодильнике есть сок?", uz: "Muzlatgichda sharbat bormi?" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "Aziz, let's make a shopping list. Have we got any bread?", tr: { ru: "Азиз, давай составим список покупок. У нас есть хлеб?", uz: "Aziz, keling, xaridlar ro‘yxatini tuzaylik. Bizda non bormi?" } },
          { who: "Aziz", voice: "m", text: "No, we haven't got any bread. Let's buy a loaf.", tr: { ru: "Нет, хлеба у нас нет. Давай купим буханку.", uz: "Yo‘q, bizda non yo‘q. Bitta non olaylik." } },
          { who: "Madina", voice: "f", text: "OK. Is there any milk in the fridge?", tr: { ru: "Хорошо. В холодильнике есть молоко?", uz: "Xo‘p. Muzlatgichda sut bormi?" } },
          { who: "Aziz", voice: "m", text: "Yes, there's some milk, but there aren't any eggs.", tr: { ru: "Да, молоко есть, но яиц нет.", uz: "Ha, bir oz sut bor, lekin tuxum yo‘q." } },
          { who: "Madina", voice: "f", text: "Then we need some eggs. And some cheese for breakfast.", tr: { ru: "Тогда нам нужны яйца. И сыр на завтрак.", uz: "Unda bizga tuxum kerak. Nonushta uchun pishloq ham." } },
          { who: "Aziz", voice: "m", text: "Have we got any money?", tr: { ru: "А деньги у нас есть?", uz: "Pulimiz bormi o‘zi?" } },
          { who: "Madina", voice: "f", text: "Yes, I've got some money in my bag. Would you like some tea before we go?", tr: { ru: "Да, у меня в сумке есть деньги. Хочешь чаю перед выходом?", uz: "Ha, sumkamda bir oz pul bor. Ketishdan oldin choy ichasanmi?" } },
          { who: "Aziz", voice: "m", text: "Yes, please!", tr: { ru: "Да, пожалуйста!", uz: "Ha, iltimos!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I haven't got some money.", right: "I haven't got any money.",
            why: { en: "Negative sentences use any, not some.", ru: "В отрицательных предложениях — any, а не some.", uz: "Inkor gaplarda some emas, any ishlatiladi." },
          },
          {
            wrong: "There are any oranges in the bag.", right: "There are some oranges in the bag.",
            why: { en: "This is a positive sentence, so use some.", ru: "Это утвердительное предложение, поэтому нужно some.", uz: "Bu bo‘lishli gap, shuning uchun some kerak." },
          },
          {
            wrong: "I haven't got no any milk.", right: "I haven't got any milk.",
            why: { en: "One negative is enough. Russian «нет никакого» has two negatives, but English has only one: not + any.", ru: "Достаточно одного отрицания. В русском «нет никакого» два отрицания, а в английском только одно: not + any.", uz: "Bitta inkor yetarli. O‘zbekcha “hech qanday … yo‘q” da ikkita inkor bor, ingliz tilida esa bitta: not + any." },
          },
          {
            wrong: "Can I have some apple?", right: "Can I have an apple? / Can I have some apples?",
            why: { en: "apple is one countable thing: use an. some goes with plurals (apples) or uncountable nouns.", ru: "apple — один исчисляемый предмет: нужно an. some ставится с множественным числом (apples) или с неисчисляемыми.", uz: "apple — bitta sanaladigan narsa: an kerak. some ko‘plik (apples) yoki sanalmaydigan otlar bilan keladi." },
          },
          {
            wrong: "We need some breads.", right: "We need some bread.",
            why: { en: "bread is uncountable in English: no -s. In Uzbek and Russian you can count breads (non, буханки), but in English say some bread or two loaves of bread.", ru: "bread в английском неисчисляемое: без -s. По-русски можно сказать «два хлеба», а по-английски — some bread или two loaves of bread.", uz: "Ingliz tilida bread sanalmaydi: -s qo‘shilmaydi. O‘zbekchada “ikkita non” deyiladi, inglizchada esa some bread yoki two loaves of bread." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-some-any-e1", kind: "mc", instr: CHOOSE,
          prompt: "There are ___ eggs in the fridge.",
          options: ["some", "any", "a"], answer: 0,
          wrong: {
            1: { en: "any is for negatives and questions. This sentence is positive.", ru: "any — для отрицаний и вопросов. Это предложение утвердительное.", uz: "any inkor va so‘roq gaplar uchun. Bu gap bo‘lishli." },
            2: { en: "a is for one thing, but eggs is plural.", ru: "a — для одного предмета, а eggs — множественное число.", uz: "a bitta narsa uchun, eggs esa ko‘plikda." },
          },
          hint: { en: "Positive sentence + plural noun.", ru: "Утвердительное предложение + существительное во мн. числе.", uz: "Bo‘lishli gap + ko‘plikdagi ot." },
          why: { en: "Positive sentences use some: There are some eggs in the fridge.", ru: "В утвердительных предложениях — some: There are some eggs in the fridge.", uz: "Bo‘lishli gaplarda some ishlatiladi: There are some eggs in the fridge." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-some-any-e2", kind: "mc", instr: CHOOSE,
          prompt: "We haven't got ___ bread.",
          options: ["some", "any", "a"], answer: 1,
          wrong: {
            0: { en: "The sentence is negative (haven't), so use any.", ru: "Предложение отрицательное (haven't), поэтому any.", uz: "Gap inkor (haven't), shuning uchun any kerak." },
            2: { en: "bread is uncountable — no a.", ru: "bread — неисчисляемое, артикль a не нужен.", uz: "bread sanalmaydi — a ishlatilmaydi." },
          },
          hint: { en: "Look at haven't.", ru: "Обратите внимание на haven't.", uz: "haven't so‘ziga qarang." },
          why: { en: "Negative sentence → any: We haven't got any bread.", ru: "Отрицательное предложение → any: We haven't got any bread.", uz: "Inkor gap → any: We haven't got any bread." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-some-any-e3", kind: "fill",
          instr: { en: "Write some or any.", ru: "Впишите some или any.", uz: "some yoki any ni yozing." },
          prompt: "Have you got ___ sugar?",
          answer: ["any"],
          tr: { ru: "У тебя есть сахар?", uz: "Senda shakar bormi?" },
          hint: { en: "It is a normal question, not an offer.", ru: "Это обычный вопрос, а не предложение.", uz: "Bu oddiy savol, taklif emas." },
          why: { en: "Normal questions use any: Have you got any sugar?", ru: "В обычных вопросах — any: Have you got any sugar?", uz: "Oddiy savollarda any ishlatiladi: Have you got any sugar?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-some-any-e4", kind: "match",
          instr: { en: "Match each sentence with its type.", ru: "Соедините каждое предложение с его типом.", uz: "Har bir gapni uning turi bilan moslang." },
          pairs: [
            { en: "We've got some rice.", m: { en: "a positive sentence", ru: "утвердительное предложение", uz: "bo‘lishli gap" } },
            { en: "We haven't got any rice.", m: { en: "a negative sentence", ru: "отрицательное предложение", uz: "inkor gap" } },
            { en: "Have you got any rice?", m: { en: "a normal question", ru: "обычный вопрос", uz: "oddiy so‘roq gap" } },
            { en: "Would you like some juice?", m: { en: "an offer", ru: "предложение (угощение)", uz: "taklif" } },
            { en: "Can I have some water, please?", m: { en: "a request — you ask for something", ru: "просьба — вы что-то просите", uz: "iltimos — biror narsa so‘rayapsiz" } },
          ],
          hint: { en: "some: positive, offers, requests. any: negatives, questions.", ru: "some: утверждения, предложения, просьбы. any: отрицания, вопросы.", uz: "some: bo‘lishli gap, taklif, iltimos. any: inkor, so‘roq." },
          why: { en: "Offers (Would you like…?) and requests (Can I have…?) are questions, but they use some because we expect yes.", ru: "Предложения (Would you like…?) и просьбы (Can I have…?) — это вопросы, но в них some, потому что мы ждём ответа «да».", uz: "Taklif (Would you like…?) va iltimos (Can I have…?) so‘roq shaklida, lekin ularda some ishlatiladi, chunki “ha” javobi kutiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-some-any-e5", kind: "fill",
          instr: { en: "Write some or any.", ru: "Впишите some или any.", uz: "some yoki any ni yozing." },
          prompt: "There aren't ___ bananas. Let's buy some.",
          answer: ["any"],
          tr: { ru: "Бананов нет. Давай купим.", uz: "Banan yo‘q. Keling, sotib olaylik." },
          hint: { en: "aren't = negative.", ru: "aren't — отрицание.", uz: "aren't — inkor." },
          why: { en: "After aren't we use any: There aren't any bananas.", ru: "После aren't используется any: There aren't any bananas.", uz: "aren't dan keyin any keladi: There aren't any bananas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-some-any-e6", kind: "mc", instr: CHOOSE,
          prompt: "You offer your guest a drink: “Would you like ___ coffee?”",
          options: ["some", "any", "many"], answer: 0,
          wrong: {
            1: { en: "This is an offer. We expect yes, so we use some.", ru: "Это предложение (угощение). Мы ждём «да», поэтому some.", uz: "Bu taklif. “Ha” javobi kutiladi, shuning uchun some." },
            2: { en: "coffee is uncountable, and many is for plurals.", ru: "coffee — неисчисляемое, а many — для множественного числа.", uz: "coffee sanalmaydi, many esa ko‘plik uchun." },
          },
          hint: { en: "Would you like…? = an offer.", ru: "Would you like…? — это предложение.", uz: "Would you like…? — bu taklif." },
          why: { en: "In offers we use some: Would you like some coffee?", ru: "В предложениях-угощениях — some: Would you like some coffee?", uz: "Takliflarda some ishlatiladi: Would you like some coffee?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-some-any-e7", kind: "fix", instr: FIX,
          sentence: "There are any oranges on the table.", at: 2, answer: ["some"],
          hint: { en: "Is the sentence positive or negative?", ru: "Предложение утвердительное или отрицательное?", uz: "Gap bo‘lishlimi yoki inkormi?" },
          why: { en: "It is a positive sentence, so any → some: There are some oranges on the table.", ru: "Предложение утвердительное, поэтому any → some: There are some oranges on the table.", uz: "Gap bo‘lishli, shuning uchun any → some: There are some oranges on the table." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-some-any-e8", kind: "order", instr: ORDER_Q,
          words: ["Have", "you", "got", "any", "eggs"], extra: ["has"],
          tr: { ru: "У тебя есть яйца?", uz: "Senda tuxum bormi?" },
          hint: { en: "Have + you + got + any…? One word is extra.", ru: "Have + you + got + any…? Одно слово лишнее.", uz: "Have + you + got + any…? Bitta so‘z ortiqcha." },
          why: { en: "Question with have got: Have you got any eggs? has is for he/she/it.", ru: "Вопрос с have got: Have you got any eggs? has — для he/she/it.", uz: "have got bilan savol: Have you got any eggs? has — he/she/it uchun." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-some-any-e9", kind: "order", instr: ORDER,
          words: ["We", "haven't", "got", "any", "milk"], extra: ["some"],
          tr: { ru: "У нас нет молока.", uz: "Bizda sut yo‘q." },
          hint: { en: "A negative sentence. some or any?", ru: "Отрицательное предложение. some или any?", uz: "Inkor gap. some mi yoki any?" },
          why: { en: "Negative → any: We haven't got any milk. some is extra.", ru: "Отрицание → any: We haven't got any milk. some — лишнее.", uz: "Inkor → any: We haven't got any milk. some ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-some-any-e10", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["There is some cheese in the fridge.", "I've got any money.", "Are there any shops near here?", "Can I have some bread, please?", "She hasn't got some brothers."],
          answer: [0, 2, 3],
          hint: { en: "Check: positive, negative, question or request?", ru: "Проверьте: утверждение, отрицание, вопрос или просьба?", uz: "Tekshiring: bo‘lishli, inkor, so‘roq yoki iltimos?" },
          why: {
            en: "Correct: some cheese (positive), any shops (question), some bread (request). Wrong: I've got any money → some money; She hasn't got some brothers → any brothers.",
            ru: "Верно: some cheese (утверждение), any shops (вопрос), some bread (просьба). Неверно: I've got any money → some money; She hasn't got some brothers → any brothers.",
            uz: "To‘g‘ri: some cheese (bo‘lishli), any shops (so‘roq), some bread (iltimos). Xato: I've got any money → some money; She hasn't got some brothers → any brothers.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-some-any-e11", kind: "mc", instr: CHOOSE,
          prompt: "Can I have ___ apple, please?",
          options: ["some", "any", "an"], answer: 2,
          wrong: {
            0: { en: "apple is one thing (singular). some goes with apples (plural).", ru: "apple — один предмет. some ставится с apples (мн. число).", uz: "apple — bitta narsa. some esa apples (ko‘plik) bilan keladi." },
            1: { en: "any is not used with one singular thing.", ru: "any не употребляется с одним предметом в ед. числе.", uz: "any birlikdagi bitta narsa bilan ishlatilmaydi." },
          },
          hint: { en: "apple — one, and it starts with a vowel.", ru: "apple — один предмет, начинается с гласной.", uz: "apple — bitta, unli tovush bilan boshlanadi." },
          why: { en: "One countable thing → a/an: Can I have an apple?", ru: "Один исчисляемый предмет → a/an: Can I have an apple?", uz: "Bitta sanaladigan narsa → a/an: Can I have an apple?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-some-any-e12", kind: "fix", instr: FIX,
          sentence: "We need some breads for dinner.", at: 3, answer: ["bread"],
          hint: { en: "Can you count bread in English?", ru: "Можно ли в английском посчитать bread?", uz: "Ingliz tilida bread sanaladimi?" },
          why: { en: "bread is uncountable: no -s. We need some bread for dinner.", ru: "bread — неисчисляемое: без -s. We need some bread for dinner.", uz: "bread sanalmaydi: -s qo‘shilmaydi. We need some bread for dinner." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-some-any-e13", kind: "listen", instr: LISTEN,
          say: "We've got some rice, but we haven't got any sugar.",
          prompt: "What do they need to buy?",
          options: ["rice", "sugar", "rice and sugar"], answer: 1,
          wrong: {
            0: { en: "They've got some rice — they don't need it.", ru: "Рис у них есть — его покупать не нужно.", uz: "Ularda guruch bor — uni olish shart emas." },
            2: { en: "Listen again: some rice = they have it.", ru: "Послушайте ещё раз: some rice — рис есть.", uz: "Yana tinglang: some rice — guruch bor." },
          },
          hint: { en: "haven't got any = they have none.", ru: "haven't got any — этого у них нет.", uz: "haven't got any — bu narsa ularda yo‘q." },
          why: { en: "They haven't got any sugar, so they need to buy sugar.", ru: "Сахара у них нет (haven't got any), поэтому нужно купить сахар.", uz: "Ularda shakar yo‘q (haven't got any), shuning uchun shakar olish kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-some-any-e14", kind: "fill",
          instr: { en: "Write some or any.", ru: "Впишите some или any.", uz: "some yoki any ni yozing." },
          prompt: "Is there ___ milk in the fridge? — Yes, there's some.",
          answer: ["any"],
          tr: { ru: "В холодильнике есть молоко? — Да, есть.", uz: "Muzlatgichda sut bormi? — Ha, bor." },
          hint: { en: "The first part is a normal question.", ru: "Первая часть — обычный вопрос.", uz: "Birinchi qism — oddiy savol." },
          why: { en: "Question → any: Is there any milk? The answer is positive → some.", ru: "Вопрос → any: Is there any milk? Ответ утвердительный → some.", uz: "Savol → any: Is there any milk? Javob bo‘lishli → some." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-some-any-e15", kind: "order", instr: ORDER_Q,
          words: ["Would", "you", "like", "some", "biscuits"], extra: ["much"],
          tr: { ru: "Хотите печенья?", uz: "Pechenye yeysizmi?" },
          hint: { en: "An offer: Would you like some…?", ru: "Предложение: Would you like some…?", uz: "Taklif: Would you like some…?" },
          why: { en: "Offer: Would you like some biscuits? much is for uncountable nouns, and biscuits is plural.", ru: "Предложение: Would you like some biscuits? much — для неисчисляемых, а biscuits — множественное число.", uz: "Taklif: Would you like some biscuits? much sanalmaydigan otlar uchun, biscuits esa ko‘plikda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-some-any-e16", kind: "dict", instr: DICT,
          say: "Have you got any bread?",
          answer: ["Have you got any bread?"],
          hint: { en: "Five words. It is a question.", ru: "Пять слов. Это вопрос.", uz: "Beshta so‘z. Bu savol." },
          why: { en: "Have you got any bread? — any in a normal question.", ru: "Have you got any bread? — any в обычном вопросе.", uz: "Have you got any bread? — oddiy savolda any." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-some-any-e17", kind: "listen", instr: LISTEN,
          say: "Would you like some juice? — No, thanks. I'd like some water.",
          prompt: "What does the second person want?",
          options: ["juice", "water", "tea"], answer: 1,
          wrong: {
            0: { en: "The person says No, thanks to the juice.", ru: "На сок человек отвечает No, thanks.", uz: "Sharbatga u No, thanks deb javob beradi." },
          },
          hint: { en: "Listen after No, thanks.", ru: "Слушайте, что идёт после No, thanks.", uz: "No, thanks dan keyingi gapni tinglang." },
          why: { en: "I'd like some water — the person wants water. Both the offer and the request use some.", ru: "I'd like some water — человек хочет воды. И предложение, и просьба — с some.", uz: "I'd like some water — u suv xohlaydi. Taklifda ham, iltimosda ham some ishlatiladi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat each sentence. Then say two sentences about your kitchen: one with some and one with any.",
          ru: "Послушайте и повторите каждое предложение. Затем скажите два предложения о своей кухне: одно с some и одно с any.",
          uz: "Har bir gapni tinglang va takrorlang. Keyin oshxonangiz haqida ikkita gap ayting: bittasi some bilan, bittasi any bilan.",
        },
        lines: [
          { voice: "f", text: "Have you got any eggs?", tr: { ru: "У тебя есть яйца?", uz: "Senda tuxum bormi?" } },
          { voice: "m", text: "Yes, we've got some eggs.", tr: { ru: "Да, яйца у нас есть.", uz: "Ha, bizda tuxum bor." } },
          { voice: "f2", text: "We haven't got any milk.", tr: { ru: "У нас нет молока.", uz: "Bizda sut yo‘q." } },
          { voice: "m2", text: "Would you like some tea?", tr: { ru: "Хотите чаю?", uz: "Choy ichasizmi?" } },
          { voice: "f", text: "Can I have some water, please?", tr: { ru: "Можно мне воды, пожалуйста?", uz: "Iltimos, menga suv bera olasizmi?" } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Look in your kitchen (or imagine it). Write 4–5 sentences: what you have got (some), what you haven't got (any), one question with any and what you need to buy.",
          ru: "Загляните на свою кухню (или представьте её). Напишите 4–5 предложений: что у вас есть (some), чего нет (any), один вопрос с any и что нужно купить.",
          uz: "Oshxonangizga qarang (yoki uni tasavvur qiling). 4–5 ta gap yozing: nimangiz bor (some), nimangiz yo‘q (any), any bilan bitta savol va nima sotib olish kerakligi.",
        },
        tips: [
          { en: "Positive → some; negative and question → any.", ru: "Утверждение → some; отрицание и вопрос → any.", uz: "Bo‘lishli → some; inkor va so‘roq → any." },
          { en: "No -s on uncountable nouns: some bread, some money, some milk.", ru: "У неисчисляемых нет -s: some bread, some money, some milk.", uz: "Sanalmaydigan otlarga -s qo‘shilmaydi: some bread, some money, some milk." },
          { en: "One thing → a/an: a melon, an apple.", ru: "Один предмет → a/an: a melon, an apple.", uz: "Bitta narsa → a/an: a melon, an apple." },
        ],
        model: "We've got some rice and some tomatoes in the kitchen. There is some cheese in the fridge. We haven't got any bread, and there aren't any eggs. Have we got any juice? I need to buy some milk and a melon.",
        modelTr: {
          ru: "На кухне у нас есть рис и помидоры. В холодильнике есть сыр. Хлеба у нас нет, и яиц тоже нет. А сок у нас есть? Мне нужно купить молоко и дыню.",
          uz: "Oshxonada bizda guruch va pomidor bor. Muzlatgichda bir oz pishloq bor. Bizda non yo‘q, tuxum ham yo‘q. Sharbatimiz bormi? Men sut va bitta qovun sotib olishim kerak.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-some-any-q1", kind: "mc", instr: CHOOSE,
        prompt: "There isn't ___ juice in the bottle.",
        options: ["some", "any", "a"], answer: 1,
        hint: { en: "isn't = negative.", ru: "isn't — отрицание.", uz: "isn't — inkor." },
        why: { en: "Negative → any: There isn't any juice in the bottle.", ru: "Отрицание → any: There isn't any juice in the bottle.", uz: "Inkor → any: There isn't any juice in the bottle." },
      },
      {
        id: "a1-some-any-q2", kind: "fill",
        instr: { en: "Write some or any.", ru: "Впишите some или any.", uz: "some yoki any ni yozing." },
        prompt: "I've got ___ friends in London.",
        answer: ["some"],
        tr: { ru: "У меня есть друзья в Лондоне.", uz: "Londonda bir nechta do‘stim bor." },
        hint: { en: "A positive sentence with a plural noun.", ru: "Утвердительное предложение, существительное во мн. числе.", uz: "Bo‘lishli gap, ko‘plikdagi ot." },
        why: { en: "Positive → some: I've got some friends in London.", ru: "Утверждение → some: I've got some friends in London.", uz: "Bo‘lishli → some: I've got some friends in London." },
      },
      {
        id: "a1-some-any-q3", kind: "fix", instr: FIX,
        sentence: "She hasn't got some cousins.", at: 3, answer: ["any"],
        hint: { en: "hasn't = negative.", ru: "hasn't — отрицание.", uz: "hasn't — inkor." },
        why: { en: "Negative → any: She hasn't got any cousins.", ru: "Отрицание → any: She hasn't got any cousins.", uz: "Inkor → any: She hasn't got any cousins." },
      },
      {
        id: "a1-some-any-q4", kind: "mc",
        instr: { en: "Choose the correct offer.", ru: "Выберите правильное предложение-угощение.", uz: "To‘g‘ri taklifni tanlang." },
        prompt: "A guest comes to your home. You offer tea. You say:",
        options: ["Would you like some tea?", "You would like any tea?", "Would you like teas?"], answer: 0,
        hint: { en: "Offer: Would you like some…?", ru: "Предложение: Would you like some…?", uz: "Taklif: Would you like some…?" },
        why: { en: "Offers start with Would you like and use some: Would you like some tea?", ru: "Предложения начинаются с Would you like и используют some: Would you like some tea?", uz: "Taklif Would you like bilan boshlanadi va some ishlatiladi: Would you like some tea?" },
      },
      {
        id: "a1-some-any-q5", kind: "order", instr: ORDER_Q,
        words: ["Have", "we", "got", "any", "rice"], extra: ["has"],
        tr: { ru: "У нас есть рис?", uz: "Bizda guruch bormi?" },
        hint: { en: "Have + we + got + any…?", ru: "Have + we + got + any…?", uz: "Have + we + got + any…?" },
        why: { en: "Question → any: Have we got any rice?", ru: "Вопрос → any: Have we got any rice?", uz: "Savol → any: Have we got any rice?" },
      },
    ],
  },
  {
    id: "a1-shopping", level: "a1", unit: "a1-u5", title: "Shopping and prices",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to name shops, talk about prices with cheap and expensive, use words like cash, card, receipt and change, and say prices like 15,000 sum and $3.50 aloud.",
      ru: "Вы научитесь называть магазины, говорить о ценах со словами cheap и expensive, использовать слова cash, card, receipt и change и произносить цены вроде 15,000 sum и $3.50.",
      uz: "Siz do‘konlarni nomlashni, cheap va expensive so‘zlari bilan narxlar haqida gapirishni, cash, card, receipt va change kabi so‘zlarni ishlatishni hamda 15,000 sum va $3.50 kabi narxlarni ovoz chiqarib aytishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Shops and money words", ru: "Магазины и слова о деньгах", uz: "Do‘konlar va pul bilan bog‘liq so‘zlar" },
        body: {
          en: "Different shops sell different things. At a bakery you buy bread and cakes. At a pharmacy you buy medicine. At a supermarket you buy food and many other things. At a market (in Uzbekistan, a bazaar) you buy fresh fruit and vegetables. You can pay in cash or by card. The shop gives you a receipt — a paper with the prices. If you give too much money, you get change. A discount makes the price lower.",
          ru: "В разных магазинах продают разные вещи. В пекарне (bakery) покупают хлеб и пирожные. В аптеке (pharmacy) — лекарства. В супермаркете (supermarket) — продукты и много другого. На рынке (market, в Узбекистане — bazaar) — свежие фрукты и овощи. Платить можно наличными (in cash) или картой (by card). В магазине вам дают чек (receipt) — бумажку с ценами. Если вы дали больше денег, вы получаете сдачу (change). Скидка (discount) делает цену ниже.",
          uz: "Har xil do‘konlarda har xil narsalar sotiladi. Novvoyxonada (bakery) non va pirojniy olinadi. Dorixonada (pharmacy) dori olinadi. Supermarketda (supermarket) oziq-ovqat va boshqa ko‘p narsalar olinadi. Bozorda (market, bazaar) yangi meva va sabzavot olinadi. Naqd pul bilan (in cash) yoki karta bilan (by card) to‘lash mumkin. Do‘kon sizga chek (receipt) beradi — narxlar yozilgan qog‘oz. Agar ko‘proq pul bersangiz, qaytim (change) olasiz. Chegirma (discount) narxni pasaytiradi.",
        },
        rules: [
          { en: "at the bakery / at the pharmacy / at the market · go to the supermarket", ru: "at the bakery / at the pharmacy / at the market (где?) · go to the supermarket (куда?)", uz: "at the bakery / at the pharmacy / at the market (qayerda?) · go to the supermarket (qayerga?)" },
          { en: "cheap = a low price · expensive = a high price", ru: "cheap — дешёвый (низкая цена) · expensive — дорогой (высокая цена)", uz: "cheap — arzon (past narx) · expensive — qimmat (baland narx)" },
          { en: "pay in cash · pay by card · get your change · keep the receipt", ru: "pay in cash — платить наличными · pay by card — картой · get your change — получить сдачу · keep the receipt — сохранить чек", uz: "pay in cash — naqd to‘lash · pay by card — karta bilan to‘lash · get your change — qaytimni olish · keep the receipt — chekni saqlash" },
        ],
        pattern: "How much is it? — It's cheap. / It's expensive.",
      },
      {
        t: "explain",
        head: { en: "Saying prices aloud", ru: "Как произносить цены", uz: "Narxlarni qanday aytish kerak" },
        body: {
          en: "Say the number first and the money after it: 15,000 sum = fifteen thousand sum; $5 = five dollars; £2 = two pounds. After a number, hundred and thousand never take -s: two thousand sum (NOT two thousands). Dollars and pounds take -s: five dollars. With dollars and pounds, we usually don't say cents or pence: $3.50 = three dollars fifty, or just three fifty. In English, prices have a point ($3.50) and thousands have a comma (15,000) — the opposite of Russian and Uzbek.",
          ru: "Сначала называем число, потом валюту: 15,000 sum = fifteen thousand sum; $5 = five dollars; £2 = two pounds. После числа hundred и thousand никогда не получают -s: two thousand sum (НЕ two thousands). А dollars и pounds получают -s: five dollars. Центы и пенсы обычно не называют: $3.50 = three dollars fifty или просто three fifty. В английском в ценах ставится точка ($3.50), а в тысячах — запятая (15,000). У нас наоборот!",
          uz: "Avval son, keyin pul birligi aytiladi: 15,000 sum = fifteen thousand sum; $5 = five dollars; £2 = two pounds. Sondan keyin hundred va thousand hech qachon -s olmaydi: two thousand sum (two thousands — XATO). Dollars va pounds esa -s oladi: five dollars. Sent va pens odatda aytilmaydi: $3.50 = three dollars fifty yoki shunchaki three fifty. Ingliz tilida narxda nuqta ($3.50), mingliklarda vergul (15,000) qo‘yiladi — bizda esa aksincha!",
        },
        rules: [
          { en: "15,000 sum → fifteen thousand sum · 200,000 sum → two hundred thousand sum", ru: "15,000 sum → fifteen thousand sum · 200,000 sum → two hundred thousand sum", uz: "15,000 sum → fifteen thousand sum · 200,000 sum → two hundred thousand sum" },
          { en: "$3.50 → three dollars fifty (three fifty) · £2.99 → two pounds ninety-nine", ru: "$3.50 → three dollars fifty (three fifty) · £2.99 → two pounds ninety-nine", uz: "$3.50 → three dollars fifty (three fifty) · £2.99 → two pounds ninety-nine" },
          { en: "No -s after a number: two hundred, three thousand. But: five dollars, two pounds, 500 rubles.", ru: "После числа без -s: two hundred, three thousand. Но: five dollars, two pounds, 500 rubles.", uz: "Sondan keyin -s yo‘q: two hundred, three thousand. Lekin: five dollars, two pounds, 500 rubles." },
        ],
        pattern: "number + money: fifteen thousand sum · three dollars fifty",
      },
      {
        t: "examples",
        items: [
          { en: "The bakery is next to the supermarket.", tr: { ru: "Пекарня рядом с супермаркетом.", uz: "Novvoyxona supermarketning yonida." }, hl: "bakery" },
          { en: "Tomatoes are cheap at the bazaar.", tr: { ru: "На базаре помидоры дешёвые.", uz: "Bozorda pomidor arzon." }, hl: "cheap" },
          { en: "This phone is very expensive.", tr: { ru: "Этот телефон очень дорогой.", uz: "Bu telefon juda qimmat." }, hl: "expensive" },
          { en: "What's the price of this bag?", tr: { ru: "Какая цена у этой сумки?", uz: "Bu sumkaning narxi qancha?" }, hl: "price" },
          {
            en: "The bread is five thousand sum.", tr: { ru: "Хлеб стоит пять тысяч сумов.", uz: "Non besh ming so‘m." }, hl: "five thousand sum",
            note: { en: "thousand has no -s after a number.", ru: "После числа thousand пишется без -s.", uz: "Sondan keyin thousand -s olmaydi." },
          },
          {
            en: "That's three dollars fifty, please.", tr: { ru: "С вас три доллара пятьдесят центов.", uz: "Uch dollar ellik sent bo‘ladi, iltimos." }, hl: "three dollars fifty",
            note: { en: "$3.50 — we don't need to say cents.", ru: "$3.50 — слово cents можно не говорить.", uz: "$3.50 — cents so‘zini aytish shart emas." },
          },
          { en: "Can I pay by card?", tr: { ru: "Можно заплатить картой?", uz: "Karta bilan to‘lasam bo‘ladimi?" }, hl: "by card" },
          { en: "I've only got cash.", tr: { ru: "У меня только наличные.", uz: "Menda faqat naqd pul bor." }, hl: "cash" },
          { en: "Here's your change and your receipt.", tr: { ru: "Вот ваша сдача и ваш чек.", uz: "Mana qaytimingiz va chekingiz." }, hl: "receipt" },
          { en: "There's a 20% discount on all shoes today.", tr: { ru: "Сегодня скидка 20% на всю обувь.", uz: "Bugun barcha poyabzallarga 20% chegirma bor." }, hl: "discount" },
          { en: "The pharmacy is open until ten.", tr: { ru: "Аптека открыта до десяти.", uz: "Dorixona soat o‘ngacha ochiq." }, hl: "pharmacy" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "supermarket", ipa: "/ˈsuː.pəˌmɑː.kɪt/", pos: "noun", def: { en: "a big shop with food and many other things", ru: "большой магазин с продуктами и другими товарами", uz: "oziq-ovqat va boshqa ko‘p narsalar sotiladigan katta do‘kon" }, tr: { ru: "супермаркет", uz: "supermarket" }, ex: "There's a supermarket near my house.", exTr: { ru: "Рядом с моим домом есть супермаркет.", uz: "Uyim yaqinida supermarket bor." } },
          { w: "market", ipa: "/ˈmɑː.kɪt/", pos: "noun", def: { en: "a place outside or in a big hall where people sell fruit, vegetables and other things", ru: "место (на улице или в зале), где продают фрукты, овощи и другое", uz: "meva, sabzavot va boshqa narsalar sotiladigan joy (ochiq havoda yoki katta zalda)" }, tr: { ru: "рынок", uz: "bozor" }, ex: "The market is open on Sundays.", exTr: { ru: "Рынок работает по воскресеньям.", uz: "Bozor yakshanba kunlari ochiq." } },
          { w: "bazaar", ipa: "/bəˈzɑː/", pos: "noun", def: { en: "a big market in Central Asia and the East", ru: "большой рынок в Средней Азии и на Востоке", uz: "O‘rta Osiyo va Sharqdagi katta bozor" }, tr: { ru: "базар", uz: "bozor" }, ex: "Chorsu Bazaar is in Tashkent.", exTr: { ru: "Базар Чорсу находится в Ташкенте.", uz: "Chorsu bozori Toshkentda." } },
          { w: "bakery", ipa: "/ˈbeɪ.kər.i/", pos: "noun", def: { en: "a shop that makes and sells bread and cakes", ru: "магазин, где пекут и продают хлеб и выпечку", uz: "non va pishiriqlar pishirib sotiladigan do‘kon" }, tr: { ru: "пекарня, булочная", uz: "novvoyxona" }, ex: "The bakery opens at seven.", exTr: { ru: "Пекарня открывается в семь.", uz: "Novvoyxona soat yettida ochiladi." } },
          { w: "pharmacy", ipa: "/ˈfɑː.mə.si/", pos: "noun", def: { en: "a shop that sells medicine", ru: "аптека — там продают лекарства", uz: "dorixona — dori sotiladigan joy" }, tr: { ru: "аптека", uz: "dorixona" }, ex: "Is there a pharmacy near here?", exTr: { ru: "Здесь рядом есть аптека?", uz: "Yaqin atrofda dorixona bormi?" } },
          { w: "price", ipa: "/praɪs/", pos: "noun", def: { en: "how much money you pay for something", ru: "сколько денег нужно заплатить за вещь", uz: "biror narsa uchun to‘lanadigan pul miqdori" }, tr: { ru: "цена", uz: "narx" }, ex: "The price is on the label.", exTr: { ru: "Цена указана на ценнике.", uz: "Narx yorliqda yozilgan." } },
          { w: "cheap", ipa: "/tʃiːp/", pos: "adjective", def: { en: "not costing much money", ru: "стоящий мало денег", uz: "kam pul turadigan" }, tr: { ru: "дешёвый", uz: "arzon" }, ex: "Fruit is cheap in summer.", exTr: { ru: "Летом фрукты дешёвые.", uz: "Yozda meva arzon." } },
          { w: "expensive", ipa: "/ɪkˈspen.sɪv/", pos: "adjective", def: { en: "costing a lot of money", ru: "стоящий много денег", uz: "ko‘p pul turadigan" }, tr: { ru: "дорогой", uz: "qimmat" }, ex: "This watch is too expensive.", exTr: { ru: "Эти часы слишком дорогие.", uz: "Bu soat juda qimmat." } },
          { w: "cash", ipa: "/kæʃ/", pos: "noun", def: { en: "money in coins and notes, not a card", ru: "деньги монетами и купюрами, не карта", uz: "tanga va qog‘oz pul, karta emas" }, tr: { ru: "наличные", uz: "naqd pul" }, ex: "I always pay in cash at the bazaar.", exTr: { ru: "На базаре я всегда плачу наличными.", uz: "Bozorda men doim naqd pul bilan to‘layman." } },
          { w: "card", ipa: "/kɑːd/", pos: "noun", def: { en: "a small plastic bank card you pay with", ru: "небольшая пластиковая банковская карта для оплаты", uz: "to‘lov uchun kichik plastik bank kartasi" }, tr: { ru: "карта", uz: "karta" }, ex: "Can I pay by card?", exTr: { ru: "Можно оплатить картой?", uz: "Karta bilan to‘lasam bo‘ladimi?" } },
          { w: "receipt", ipa: "/rɪˈsiːt/", pos: "noun", def: { en: "a paper from the shop that shows what you bought and the price; the p is silent", ru: "бумажка из магазина с покупками и ценами (по-русски «чек»); буква p не читается", uz: "do‘kondan beriladigan, xaridlar va narxlar yozilgan qog‘oz (chek); p harfi o‘qilmaydi" }, tr: { ru: "чек", uz: "chek" }, ex: "Keep the receipt, please.", exTr: { ru: "Сохраните чек, пожалуйста.", uz: "Iltimos, chekni saqlab qo‘ying." } },
          { w: "change", ipa: "/tʃeɪndʒ/", pos: "noun", def: { en: "the money you get back when you give too much", ru: "деньги, которые вам возвращают, если вы дали больше", uz: "ko‘proq pul berganda qaytariladigan pul" }, tr: { ru: "сдача", uz: "qaytim" }, ex: "Here's your change.", exTr: { ru: "Вот ваша сдача.", uz: "Mana qaytimingiz." } },
          { w: "discount", ipa: "/ˈdɪs.kaʊnt/", pos: "noun", def: { en: "a lower price than usual", ru: "цена ниже обычной", uz: "odatdagidan past narx" }, tr: { ru: "скидка", uz: "chegirma" }, ex: "Students get a 10% discount.", exTr: { ru: "Студенты получают скидку 10%.", uz: "Talabalar 10% chegirma oladi." } },
          { w: "thousand", ipa: "/ˈθaʊ.zənd/", pos: "number", def: { en: "1,000; no -s after a number: five thousand", ru: "1000; после числа без -s: five thousand", uz: "1000; sondan keyin -s olmaydi: five thousand" }, tr: { ru: "тысяча", uz: "ming" }, ex: "It's ten thousand sum.", exTr: { ru: "Это стоит десять тысяч сумов.", uz: "Bu o‘n ming so‘m." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Dilnoza", voice: "f", text: "Good morning! How much are the apples?", tr: { ru: "Доброе утро! Сколько стоят яблоки?", uz: "Xayrli tong! Olmalar necha pul?" } },
          { who: "Seller", voice: "m", text: "Twelve thousand sum a kilo.", tr: { ru: "Двенадцать тысяч сумов за килограмм.", uz: "Kilosi o‘n ikki ming so‘m." } },
          { who: "Dilnoza", voice: "f", text: "Twelve thousand? That's expensive!", tr: { ru: "Двенадцать тысяч? Это дорого!", uz: "O‘n ikki ming? Qimmat-ku!" } },
          { who: "Seller", voice: "m", text: "They're very good apples. OK, ten thousand for you.", tr: { ru: "Это очень хорошие яблоки. Ладно, вам — за десять тысяч.", uz: "Juda yaxshi olmalar. Mayli, sizga o‘n ming." } },
          { who: "Dilnoza", voice: "f", text: "Great. Two kilos, please. Can I pay by card?", tr: { ru: "Отлично. Два килограмма, пожалуйста. Можно картой?", uz: "Zo‘r. Ikki kilo bering. Karta bilan to‘lasam bo‘ladimi?" } },
          { who: "Seller", voice: "m", text: "Sorry, only cash.", tr: { ru: "Извините, только наличные.", uz: "Kechirasiz, faqat naqd pul." } },
          { who: "Dilnoza", voice: "f", text: "No problem. Here's twenty-five thousand.", tr: { ru: "Без проблем. Вот двадцать пять тысяч.", uz: "Mayli. Mana yigirma besh ming." } },
          { who: "Seller", voice: "m", text: "Thank you. Here's your change — five thousand sum.", tr: { ru: "Спасибо. Вот ваша сдача — пять тысяч сумов.", uz: "Rahmat. Mana qaytimingiz — besh ming so‘m." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "It's two thousands sum.", right: "It's two thousand sum.",
            why: { en: "After a number, thousand and hundred have no -s.", ru: "После числа thousand и hundred пишутся без -s.", uz: "Sondan keyin thousand va hundred -s olmaydi." },
          },
          {
            wrong: "How much costs it?", right: "How much is it? / How much does it cost?",
            why: { en: "Don't copy the Russian word order «Сколько стоит это?». Say How much is it? or How much does it cost?", ru: "Не переводите дословно «Сколько стоит это?». Правильно: How much is it? или How much does it cost?", uz: "So‘zma-so‘z tarjima qilmang. To‘g‘risi: How much is it? yoki How much does it cost?" },
          },
          {
            wrong: "Can I have the check, please? (in a shop)", right: "Can I have the receipt, please?",
            why: { en: "Russian «чек» and Uzbek “chek” = receipt in British English.", ru: "Русское «чек» по-английски (в британском варианте) — receipt.", uz: "O‘zbekcha “chek” inglizcha (britancha) receipt bo‘ladi." },
          },
          {
            wrong: "It costs $3,50.", right: "It costs $3.50.",
            why: { en: "English prices use a point, not a comma: $3.50.", ru: "В английских ценах ставится точка, а не запятая: $3.50.", uz: "Ingliz tilidagi narxlarda vergul emas, nuqta qo‘yiladi: $3.50." },
          },
          {
            wrong: "It's five dollar.", right: "It's five dollars.",
            why: { en: "More than one dollar → dollars, with -s.", ru: "Больше одного доллара → dollars, с -s.", uz: "Bir dollardan ko‘p → dollars, -s bilan." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-shopping-e1", kind: "match",
          instr: { en: "Match the shop with what you buy there.", ru: "Соедините магазин с тем, что там покупают.", uz: "Do‘konni u yerda sotib olinadigan narsa bilan moslang." },
          pairs: [
            { en: "bakery", m: { en: "bread and cakes", ru: "хлеб и выпечка", uz: "non va pishiriqlar" } },
            { en: "pharmacy", m: { en: "medicine", ru: "лекарства", uz: "dori-darmon" } },
            { en: "supermarket", m: { en: "food and many other things", ru: "продукты и много других товаров", uz: "oziq-ovqat va boshqa ko‘p narsalar" } },
            { en: "bazaar", m: { en: "fresh fruit and vegetables from farmers", ru: "свежие фрукты и овощи от фермеров", uz: "dehqonlardan yangi meva va sabzavot" } },
          ],
          hint: { en: "bake = make bread in an oven.", ru: "bake — печь (хлеб в духовке).", uz: "bake — pishirmoq (nonni pechda)." },
          why: { en: "bakery → bread, pharmacy → medicine, supermarket → food and more, bazaar → fresh fruit and vegetables.", ru: "bakery → хлеб, pharmacy → лекарства, supermarket → продукты и другое, bazaar → свежие фрукты и овощи.", uz: "bakery → non, pharmacy → dori, supermarket → oziq-ovqat va boshqalar, bazaar → yangi meva va sabzavot." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shopping-e2", kind: "mc", instr: CHOOSE,
          prompt: "You are ill and you need medicine. Where do you go?",
          options: ["to the bakery", "to the pharmacy", "to the bazaar"], answer: 1,
          hint: { en: "Medicine helps you when you are ill. Which shop sells it?", ru: "Medicine — лекарство. Какой магазин его продаёт?", uz: "Medicine — dori. Uni qaysi do‘kon sotadi?" },
          why: { en: "You buy medicine at a pharmacy.", ru: "Лекарства покупают в аптеке — pharmacy.", uz: "Dori dorixonada — pharmacy da sotib olinadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shopping-e3", kind: "mc", instr: CHOOSE,
          prompt: "The opposite of cheap is ___.",
          options: ["expensive", "discount", "change"], answer: 0,
          hint: { en: "cheap = a low price. The opposite = a high price.", ru: "cheap — низкая цена. Противоположное — высокая.", uz: "cheap — past narx. Teskarisi — baland narx." },
          why: { en: "cheap ↔ expensive. A discount makes something cheaper; change is money back.", ru: "cheap ↔ expensive. discount — скидка, change — сдача.", uz: "cheap ↔ expensive. discount — chegirma, change — qaytim." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shopping-e4", kind: "mc", instr: CHOOSE,
          prompt: "The bread is 5,000 sum. You give 20,000 sum. The cashier gives you 15,000 sum back. This money is your ___.",
          options: ["receipt", "change", "price", "discount"], answer: 1,
          wrong: {
            0: { en: "A receipt is a paper, not money.", ru: "receipt — это бумажка (чек), а не деньги.", uz: "receipt — qog‘oz (chek), pul emas." },
            3: { en: "A discount is a lower price, not money back.", ru: "discount — скидка, а не возвращённые деньги.", uz: "discount — chegirma, qaytarilgan pul emas." },
          },
          hint: { en: "Money that comes back to you.", ru: "Деньги, которые вам возвращают.", uz: "Sizga qaytariladigan pul." },
          why: { en: "Money you get back = change: Here's your change.", ru: "Деньги, которые возвращают, — change (сдача): Here's your change.", uz: "Qaytariladigan pul — change (qaytim): Here's your change." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shopping-e5", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "I haven't got any cash. Can I pay by ___?",
          answer: ["card"],
          tr: { ru: "У меня нет наличных. Можно заплатить картой?", uz: "Menda naqd pul yo‘q. Karta bilan to‘lasam bo‘ladimi?" },
          hint: { en: "Not cash — the plastic one.", ru: "Не наличные — пластиковая.", uz: "Naqd emas — plastik." },
          why: { en: "pay by card — when you have no cash.", ru: "pay by card — платить картой, когда нет наличных.", uz: "pay by card — naqd pul bo‘lmaganda karta bilan to‘lash." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shopping-e6", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "Good news! There's a 10% ___ on all bread today.",
          answer: ["discount"],
          tr: { ru: "Хорошая новость! Сегодня скидка 10% на весь хлеб.", uz: "Yaxshi xabar! Bugun barcha nonlarga 10% chegirma." },
          hint: { en: "The price is lower than usual.", ru: "Цена ниже обычной.", uz: "Narx odatdagidan past." },
          why: { en: "A 10% discount = the price is 10% lower.", ru: "Скидка 10% (discount) — цена на 10% ниже.", uz: "10% chegirma (discount) — narx 10% past." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shopping-e7", kind: "listen", instr: LISTEN,
          say: "It's fifteen thousand sum.",
          prompt: "How much is it?",
          options: ["5,000 sum", "15,000 sum", "50,000 sum"], answer: 1,
          wrong: {
            2: { en: "fifty has a short ending; fifteen has a long, strong -teen.", ru: "fifty — короткое окончание; у fifteen — долгое ударное -teen.", uz: "fifty qisqa tugaydi; fifteen da esa cho‘ziq, urg‘uli -teen bor." },
          },
          hint: { en: "Listen to the end of the number: -teen or -ty?", ru: "Слушайте конец числа: -teen или -ty?", uz: "Sonning oxirini tinglang: -teen mi yoki -ty?" },
          why: { en: "fifteen thousand = 15,000.", ru: "fifteen thousand = 15,000.", uz: "fifteen thousand = 15,000." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shopping-e8", kind: "listen", instr: LISTEN,
          say: "That's three dollars fifty, please.",
          prompt: "How much is it?",
          options: ["$3.15", "$3.50", "$13.50"], answer: 1,
          hint: { en: "dollars first, then the small part.", ru: "Сначала доллары, потом центы.", uz: "Avval dollar, keyin sent." },
          why: { en: "three dollars fifty = $3.50.", ru: "three dollars fifty = $3.50.", uz: "three dollars fifty = $3.50." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shopping-e9", kind: "mc", instr: CHOOSE,
          prompt: "How do you say £2.99?",
          options: ["two pounds ninety-nine", "two pound and ninety-nine", "ninety-nine two pounds"], answer: 0,
          wrong: {
            1: { en: "Two pounds — plural with -s, and no and.", ru: "Два фунта — pounds с -s, и без and.", uz: "Ikki funt — pounds, -s bilan va and siz." },
          },
          hint: { en: "number + pounds + the small part.", ru: "число + pounds + пенсы.", uz: "son + pounds + pens." },
          why: { en: "£2.99 = two pounds ninety-nine.", ru: "£2.99 = two pounds ninety-nine.", uz: "£2.99 = two pounds ninety-nine." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shopping-e10", kind: "fix", instr: FIX,
          sentence: "These shoes cost three thousands rubles.", at: 4, answer: ["thousand"],
          hint: { en: "Look at the number word.", ru: "Посмотрите на слово-число.", uz: "Son so‘ziga qarang." },
          why: { en: "No -s on thousand after a number: three thousand rubles.", ru: "После числа thousand без -s: three thousand rubles.", uz: "Sondan keyin thousand -s siz: three thousand rubles." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shopping-e11", kind: "fix", instr: FIX,
          sentence: "How much costs this bag?", at: 2, answer: ["is"],
          hint: { en: "How much ___ this bag? Use the verb to be.", ru: "How much ___ this bag? Нужен глагол to be.", uz: "How much ___ this bag? to be fe’li kerak." },
          why: { en: "How much is this bag? (or How much does this bag cost?)", ru: "How much is this bag? (или How much does this bag cost?)", uz: "How much is this bag? (yoki How much does this bag cost?)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shopping-e12", kind: "order", instr: ORDER_Q,
          words: ["How", "much", "are", "these", "apples"], extra: ["is"],
          tr: { ru: "Сколько стоят эти яблоки?", uz: "Bu olmalar necha pul?" },
          hint: { en: "apples is plural: is or are?", ru: "apples — множественное число: is или are?", uz: "apples — ko‘plik: is mi yoki are?" },
          why: { en: "Plural → are: How much are these apples?", ru: "Множественное число → are: How much are these apples?", uz: "Ko‘plik → are: How much are these apples?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shopping-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences say the price correctly?",
          options: ["It's five thousand sum.", "It's five thousands sum.", "It's two dollars fifty.", "It's two dollar fifty.", "It's ninety-nine pence."],
          answer: [0, 2, 4],
          hint: { en: "thousand: no -s. dollar: -s after two.", ru: "thousand — без -s. dollar после two — с -s.", uz: "thousand — -s siz. two dan keyin dollar — -s bilan." },
          why: { en: "five thousand (no -s), two dollars (with -s), ninety-nine pence are correct.", ru: "Правильно: five thousand (без -s), two dollars (с -s), ninety-nine pence.", uz: "To‘g‘ri: five thousand (-s siz), two dollars (-s bilan), ninety-nine pence." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shopping-e14", kind: "fill",
          instr: { en: "Complete with cheap or expensive.", ru: "Дополните словом cheap или expensive.", uz: "cheap yoki expensive bilan to‘ldiring." },
          prompt: "A bottle of water for 200,000 sum? That's very ___!",
          answer: ["expensive"],
          tr: { ru: "Бутылка воды за 200 000 сумов? Это очень дорого!", uz: "Bir shisha suv 200 000 so‘m? Bu juda qimmat!" },
          hint: { en: "Is 200,000 sum a lot for water?", ru: "200 000 сумов за воду — это много?", uz: "Suv uchun 200 000 so‘m — ko‘pmi?" },
          why: { en: "A very high price → expensive.", ru: "Очень высокая цена → expensive (дорого).", uz: "Juda baland narx → expensive (qimmat)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shopping-e15", kind: "dict", instr: DICT,
          say: "Here's your change and your receipt.",
          answer: ["Here's your change and your receipt.", "Here is your change and your receipt."],
          hint: { en: "receipt — the p is silent: /rɪˈsiːt/.", ru: "receipt — буква p не читается: /rɪˈsiːt/.", uz: "receipt — p o‘qilmaydi: /rɪˈsiːt/." },
          why: { en: "Here's your change and your receipt. — the money back and the paper.", ru: "Here's your change and your receipt. — сдача и чек.", uz: "Here's your change and your receipt. — qaytim va chek." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shopping-e16", kind: "listen", instr: LISTEN,
          say: "The apples are thirteen thousand sum a kilo.",
          prompt: "How much is a kilo of apples?",
          options: ["13,000 sum", "30,000 sum", "3,000 sum"], answer: 0,
          wrong: {
            1: { en: "thirty has the stress at the start: THIRty. You heard thirTEEN.", ru: "В thirty ударение в начале: THIRty. Вы слышали thirTEEN.", uz: "thirty da urg‘u boshida: THIRty. Siz thirTEEN ni eshitdingiz." },
          },
          hint: { en: "Long, strong ending -teen = 13–19.", ru: "Долгое ударное окончание -teen = 13–19.", uz: "Cho‘ziq, urg‘uli -teen = 13–19." },
          why: { en: "thirteen thousand = 13,000 sum.", ru: "thirteen thousand = 13 000 сумов.", uz: "thirteen thousand = 13 000 so‘m." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Say the prices clearly: number first, then the money.",
          ru: "Послушайте и повторите. Произносите цены чётко: сначала число, потом валюта.",
          uz: "Tinglang va takrorlang. Narxlarni aniq ayting: avval son, keyin pul birligi.",
        },
        lines: [
          { voice: "f", text: "How much is this bag?", tr: { ru: "Сколько стоит эта сумка?", uz: "Bu sumka necha pul?" } },
          { voice: "m", text: "It's fifteen thousand sum.", tr: { ru: "Пятнадцать тысяч сумов.", uz: "O‘n besh ming so‘m." } },
          { voice: "f2", text: "That's cheap! Can I pay by card?", tr: { ru: "Это дёшево! Можно картой?", uz: "Arzon ekan! Karta bilan to‘lasam bo‘ladimi?" } },
          { voice: "m2", text: "That's three dollars fifty, please.", tr: { ru: "С вас три доллара пятьдесят.", uz: "Uch dollar ellik sent bo‘ladi." } },
          { voice: "f", text: "Here's your change and your receipt.", tr: { ru: "Вот ваша сдача и чек.", uz: "Mana qaytimingiz va chekingiz." } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Write about shopping in your town. Name a cheap place and an expensive place, say what you buy there, give one or two prices in words, and say how you usually pay.",
          ru: "Напишите о покупках в вашем городе. Назовите дешёвое место и дорогое, что вы там покупаете, одну-две цены словами и как вы обычно платите.",
          uz: "Shahringizdagi xaridlar haqida yozing. Arzon va qimmat joyni ayting, u yerda nima sotib olasiz, bir-ikkita narxni so‘z bilan yozing va odatda qanday to‘lashingizni ayting.",
        },
        tips: [
          { en: "No -s after a number: twelve thousand sum.", ru: "После числа без -s: twelve thousand sum.", uz: "Sondan keyin -s yo‘q: twelve thousand sum." },
          { en: "pay in cash · pay by card", ru: "pay in cash · pay by card", uz: "pay in cash · pay by card" },
        ],
        model: "I usually buy fruit and vegetables at Chorsu Bazaar. It's cheap: a kilo of apples is twelve thousand sum. The supermarket near my house is expensive, but it's open late. I usually pay by card, but at the bazaar I pay in cash.",
        modelTr: {
          ru: "Я обычно покупаю фрукты и овощи на базаре Чорсу. Там дёшево: килограмм яблок стоит двенадцать тысяч сумов. Супермаркет рядом с моим домом дорогой, но он открыт допоздна. Обычно я плачу картой, но на базаре плачу наличными.",
          uz: "Men odatda meva va sabzavotni Chorsu bozoridan olaman. U yer arzon: bir kilo olma o‘n ikki ming so‘m. Uyim yaqinidagi supermarket qimmat, lekin u kechgacha ochiq. Odatda karta bilan to‘layman, lekin bozorda naqd pul bilan to‘layman.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-shopping-q1", kind: "mc", instr: CHOOSE,
        prompt: "Where can you buy bread and cakes?",
        options: ["at a pharmacy", "at a bakery", "at a bank"], answer: 1,
        hint: { en: "bake = make bread.", ru: "bake — печь хлеб.", uz: "bake — non pishirmoq." },
        why: { en: "A bakery makes and sells bread and cakes.", ru: "В пекарне (bakery) пекут и продают хлеб и выпечку.", uz: "Novvoyxonada (bakery) non va pishiriqlar pishiriladi va sotiladi." },
      },
      {
        id: "a1-shopping-q2", kind: "fill",
        instr: { en: "Complete with cheap or expensive.", ru: "Дополните словом cheap или expensive.", uz: "cheap yoki expensive bilan to‘ldiring." },
        prompt: "This T-shirt is only 30,000 sum. It's very ___!",
        answer: ["cheap"],
        tr: { ru: "Эта футболка стоит всего 30 000 сумов. Очень дёшево!", uz: "Bu futbolka atigi 30 000 so‘m. Juda arzon!" },
        hint: { en: "only = not much money.", ru: "only — всего лишь, мало денег.", uz: "only — atigi, kam pul." },
        why: { en: "Only 30,000 sum → cheap.", ru: "Всего 30 000 сумов → cheap (дёшево).", uz: "Atigi 30 000 so‘m → cheap (arzon)." },
      },
      {
        id: "a1-shopping-q3", kind: "listen", instr: LISTEN,
        say: "That's two dollars fifteen.",
        prompt: "How much is it?",
        options: ["$2.50", "$2.15", "$12.50"], answer: 1,
        hint: { en: "fifteen or fifty? Listen for -teen.", ru: "fifteen или fifty? Слушайте -teen.", uz: "fifteen mi yoki fifty? -teen ni tinglang." },
        why: { en: "two dollars fifteen = $2.15.", ru: "two dollars fifteen = $2.15.", uz: "two dollars fifteen = $2.15." },
      },
      {
        id: "a1-shopping-q4", kind: "fix", instr: FIX,
        sentence: "The jacket is two hundreds dollars.", at: 4, answer: ["hundred"],
        hint: { en: "A number word after two.", ru: "Слово-число после two.", uz: "two dan keyingi son so‘zi." },
        why: { en: "No -s on hundred after a number: two hundred dollars.", ru: "После числа hundred без -s: two hundred dollars.", uz: "Sondan keyin hundred -s siz: two hundred dollars." },
      },
      {
        id: "a1-shopping-q5", kind: "mc", instr: CHOOSE,
        prompt: "The shop gives you a paper with the things you bought and the prices. It's a ___.",
        options: ["receipt", "change", "card"], answer: 0,
        hint: { en: "In Russian it's «чек», in Uzbek “chek”.", ru: "По-русски — «чек».", uz: "O‘zbekchada — “chek”." },
        why: { en: "receipt = the paper with your shopping and the prices.", ru: "receipt — чек с покупками и ценами.", uz: "receipt — xaridlar va narxlar yozilgan chek." },
      },
    ],
  },
  {
    id: "a1-clothes", level: "a1", unit: "a1-u5", title: "Clothes and sizes",
    mins: 15, skills: ["vocabulary", "speaking", "grammar"],
    goal: {
      en: "You will be able to ask for your size, try clothes on, say that something is too big or too small, and say that it fits or suits you.",
      ru: "Вы научитесь спрашивать нужный размер, примерять одежду, говорить, что вещь слишком большая или маленькая, и что она подходит по размеру (fits) или идёт вам (suits).",
      uz: "Siz o‘lchamingizni so‘rashni, kiyimni kiyib ko‘rishni, biror narsa juda katta yoki kichikligini hamda u sizga to‘g‘ri kelishi (fits) yoki yarashishini (suits) aytishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Sizes and trying on", ru: "Размеры и примерка", uz: "O‘lchamlar va kiyib ko‘rish" },
        body: {
          en: "Clothes come in sizes: small (S), medium (M), large (L) and extra large (XL). The shop assistant asks: What size are you? You answer: I'm a medium, or just Medium, please. Before you buy, you can try clothes on in the fitting room: Can I try this jacket on? With it or them, the small word goes in the middle: try it on, try them on (NOT try on it).",
          ru: "У одежды есть размеры: small (S) — маленький, medium (M) — средний, large (L) — большой, extra large (XL) — очень большой. Продавец спрашивает: What size are you? — Какой у вас размер? Вы отвечаете: I'm a medium или просто Medium, please. Перед покупкой одежду можно примерить (try on) в примерочной (fitting room): Can I try this jacket on? С it или them маленькое слово стоит в середине: try it on, try them on (НЕ try on it).",
          uz: "Kiyimlarning o‘lchami bo‘ladi: small (S) — kichik, medium (M) — o‘rta, large (L) — katta, extra large (XL) — juda katta. Sotuvchi so‘raydi: What size are you? — O‘lchamingiz qanday? Siz javob berasiz: I'm a medium yoki shunchaki Medium, please. Sotib olishdan oldin kiyimni kiyib ko‘rish xonasida (fitting room) kiyib ko‘rish (try on) mumkin: Can I try this jacket on? it yoki them bilan kichik so‘z o‘rtada keladi: try it on, try them on (try on it — XATO).",
        },
        rules: [
          { en: "What size are you? — I'm a small / a medium / a large.", ru: "What size are you? — I'm a small / a medium / a large.", uz: "What size are you? — I'm a small / a medium / a large." },
          { en: "Can I try it on? · Can I try them on? (NOT try on it)", ru: "Can I try it on? · Can I try them on? (НЕ try on it)", uz: "Can I try it on? · Can I try them on? (try on it — XATO)" },
          { en: "Where's the fitting room? — It's over there.", ru: "Where's the fitting room? — It's over there. (Где примерочная? — Вон там.)", uz: "Where's the fitting room? — It's over there. (Kiyib ko‘rish xonasi qayerda? — Ana u yerda.)" },
        ],
        pattern: "try + it / them + on",
      },
      {
        t: "explain",
        head: { en: "too big, fits, suits — and trousers are", ru: "too big, fits, suits — и trousers are", uz: "too big, fits, suits — va trousers are" },
        body: {
          en: "Too means more than you want — it is a problem: The shoes are too small (I can't wear them). It fits means it is the right size. It suits you means you look good in it — the colour or style is good for you. Some clothes have two legs and are always plural: trousers, jeans, shorts. Say These trousers are… and use they / them. To count them, use a pair of: a pair of jeans, two pairs of shoes. Don't say a trouser or this jeans.",
          ru: "Too значит «слишком» — это проблема: The shoes are too small — туфли слишком маленькие (я не могу их носить). It fits — вещь подходит по размеру. It suits you — вещь вам идёт (цвет или фасон). Одежда «с двумя штанинами» всегда во множественном числе: trousers (брюки), jeans, shorts. Говорим These trousers are… и используем they / them. Чтобы посчитать, используйте a pair of: a pair of jeans (одни джинсы), two pairs of shoes (две пары обуви). Нельзя сказать a trouser или this jeans.",
          uz: "Too — “haddan tashqari, juda” degani, bu muammo: The shoes are too small — tufli juda kichik (kiya olmayman). It fits — kiyim o‘lchamiga to‘g‘ri keladi. It suits you — kiyim sizga yarashadi (rangi yoki bichimi). Ikki pochali kiyimlar doim ko‘plikda: trousers (shim), jeans, shorts. These trousers are… deyiladi va they / them ishlatiladi. Sanash uchun a pair of ishlatiladi: a pair of jeans (bitta jinsi shim), two pairs of shoes (ikki juft poyabzal). a trouser yoki this jeans deyilmaydi.",
        },
        rules: [
          { en: "too big / too small / too long / too expensive = a problem", ru: "too big / too small / too long / too expensive — слишком (проблема)", uz: "too big / too small / too long / too expensive — haddan tashqari (muammo)" },
          { en: "It fits = the right size · It suits you = you look good in it", ru: "It fits — подходит по размеру · It suits you — вам идёт", uz: "It fits — o‘lchamga to‘g‘ri keladi · It suits you — sizga yarashadi" },
          { en: "trousers, jeans, shorts → plural: These jeans are nice. I like them.", ru: "trousers, jeans, shorts → мн. число: These jeans are nice. I like them.", uz: "trousers, jeans, shorts → ko‘plik: These jeans are nice. I like them." },
          { en: "a pair of shoes / socks / trousers · two pairs of jeans", ru: "a pair of shoes / socks / trousers · two pairs of jeans", uz: "a pair of shoes / socks / trousers · two pairs of jeans" },
        ],
        pattern: "too + adjective · these trousers are · a pair of + plural",
      },
      {
        t: "examples",
        items: [
          { en: "What size are you? — I'm a medium.", tr: { ru: "Какой у вас размер? — M (средний).", uz: "O‘lchamingiz qanday? — M (o‘rta)." }, hl: "What size" },
          { en: "Can I try this dress on?", tr: { ru: "Можно примерить это платье?", uz: "Bu ko‘ylakni kiyib ko‘rsam bo‘ladimi?" }, hl: "try this dress on" },
          { en: "The fitting room is over there.", tr: { ru: "Примерочная вон там.", uz: "Kiyib ko‘rish xonasi ana u yerda." }, hl: "fitting room" },
          {
            en: "These shoes are too small for me.", tr: { ru: "Эти туфли мне слишком малы.", uz: "Bu tuflilar menga juda kichik." }, hl: "too small",
            note: { en: "too = more than OK, a problem. very = just a lot.", ru: "too — «слишком», это проблема. very — просто «очень».", uz: "too — “haddan tashqari”, bu muammo. very — shunchaki “juda”." },
          },
          { en: "This jacket fits me well.", tr: { ru: "Этот пиджак хорошо на мне сидит.", uz: "Bu kurtka menga yaxshi to‘g‘ri keladi." }, hl: "fits" },
          { en: "Blue really suits you!", tr: { ru: "Синий тебе очень идёт!", uz: "Ko‘k rang senga juda yarashadi!" }, hl: "suits you" },
          {
            en: "Your trousers are very nice.", tr: { ru: "У тебя очень красивые брюки.", uz: "Shiming juda chiroyli." }, hl: "trousers are",
            note: { en: "trousers is always plural: are, not is.", ru: "trousers всегда во мн. числе: are, а не is.", uz: "trousers doim ko‘plikda: is emas, are." },
          },
          { en: "I need a new pair of shoes.", tr: { ru: "Мне нужна новая пара обуви.", uz: "Menga yangi bir juft poyabzal kerak." }, hl: "pair of shoes" },
          { en: "Have you got this T-shirt in large?", tr: { ru: "У вас есть эта футболка размера L?", uz: "Bu futbolkaning L o‘lchami bormi?" }, hl: "in large" },
          { en: "These jeans are too long. Have you got a shorter pair?", tr: { ru: "Эти джинсы слишком длинные. У вас есть покороче?", uz: "Bu jinsi shim juda uzun. Kaltarog‘i bormi?" }, hl: "These jeans are" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "size", ipa: "/saɪz/", pos: "noun", def: { en: "how big clothes or shoes are: S, M, L or 38, 40…", ru: "насколько велика одежда или обувь: S, M, L или 38, 40…", uz: "kiyim yoki poyabzalning kattaligi: S, M, L yoki 38, 40…" }, tr: { ru: "размер", uz: "o‘lcham" }, ex: "What size are your shoes?", exTr: { ru: "Какой размер у твоей обуви?", uz: "Poyabzalingning o‘lchami qancha?" } },
          { w: "small", ipa: "/smɔːl/", pos: "adjective", def: { en: "not big; size S", ru: "небольшой; размер S", uz: "katta emas; S o‘lchami" }, tr: { ru: "маленький", uz: "kichik" }, ex: "I'm a small.", exTr: { ru: "У меня размер S.", uz: "Mening o‘lchamim S." } },
          { w: "medium", ipa: "/ˈmiː.di.əm/", pos: "adjective", def: { en: "in the middle, not big and not small; size M", ru: "средний, не большой и не маленький; размер M", uz: "o‘rtacha, katta ham, kichik ham emas; M o‘lchami" }, tr: { ru: "средний", uz: "o‘rta" }, ex: "Have you got this shirt in medium?", exTr: { ru: "У вас есть эта рубашка размера M?", uz: "Bu ko‘ylakning M o‘lchami bormi?" } },
          { w: "large", ipa: "/lɑːdʒ/", pos: "adjective", def: { en: "big; size L", ru: "большой; размер L", uz: "katta; L o‘lchami" }, tr: { ru: "большой", uz: "katta" }, ex: "My father is a large.", exTr: { ru: "У моего папы размер L.", uz: "Dadamning o‘lchami L." } },
          { w: "try on", ipa: "/ˌtraɪ ˈɒn/", pos: "phrasal verb", def: { en: "to put on clothes in a shop to see if they are OK", ru: "надеть одежду в магазине, чтобы проверить, подходит ли она", uz: "do‘konda kiyimni to‘g‘ri kelishini bilish uchun kiyib ko‘rish" }, tr: { ru: "примерять", uz: "kiyib ko‘rmoq" }, ex: "Can I try these shoes on?", exTr: { ru: "Можно примерить эти туфли?", uz: "Bu tuflilarni kiyib ko‘rsam bo‘ladimi?" } },
          { w: "fitting room", ipa: "/ˈfɪt.ɪŋ ˌruːm/", pos: "noun", def: { en: "a small room in a shop where you try on clothes", ru: "небольшая кабинка в магазине, где примеряют одежду", uz: "do‘kondagi kiyim kiyib ko‘riladigan kichik xona" }, tr: { ru: "примерочная", uz: "kiyib ko‘rish xonasi" }, ex: "The fitting room is on the left.", exTr: { ru: "Примерочная слева.", uz: "Kiyib ko‘rish xonasi chap tomonda." } },
          { w: "too", ipa: "/tuː/", pos: "adverb", def: { en: "more than you want or need — a problem", ru: "больше, чем нужно, — «слишком»", uz: "keragidan ortiq — “haddan tashqari”" }, tr: { ru: "слишком", uz: "haddan tashqari" }, ex: "This coat is too big for me.", exTr: { ru: "Это пальто мне слишком велико.", uz: "Bu palto menga juda katta." } },
          { w: "fit", ipa: "/fɪt/", pos: "verb", def: { en: "to be the right size for you", ru: "подходить по размеру", uz: "o‘lchamga to‘g‘ri kelmoq" }, tr: { ru: "подходить по размеру", uz: "to‘g‘ri kelmoq" }, ex: "These jeans fit me well.", exTr: { ru: "Эти джинсы хорошо на мне сидят.", uz: "Bu jinsi shim menga yaxshi to‘g‘ri keladi." } },
          { w: "suit", ipa: "/suːt/", pos: "verb", def: { en: "to look good on you (colour or style)", ru: "идти, быть к лицу (цвет или фасон)", uz: "yarashmoq (rangi yoki bichimi)" }, tr: { ru: "идти, быть к лицу", uz: "yarashmoq" }, ex: "Red suits you.", exTr: { ru: "Тебе идёт красный.", uz: "Qizil rang senga yarashadi." } },
          { w: "trousers", ipa: "/ˈtraʊ.zəz/", pos: "noun (plural)", def: { en: "clothes for your legs, with two legs; always plural", ru: "брюки — одежда для ног с двумя штанинами; всегда мн. число", uz: "shim — ikki pochali kiyim; doim ko‘plikda" }, tr: { ru: "брюки", uz: "shim" }, ex: "My school trousers are grey.", exTr: { ru: "Мои школьные брюки серые.", uz: "Maktab shimim kulrang." } },
          { w: "jeans", ipa: "/dʒiːnz/", pos: "noun (plural)", def: { en: "blue cotton trousers; always plural", ru: "джинсы — синие хлопковые брюки; всегда мн. число", uz: "jinsi shim — ko‘k paxta shim; doim ko‘plikda" }, tr: { ru: "джинсы", uz: "jinsi shim" }, ex: "These jeans are too long.", exTr: { ru: "Эти джинсы слишком длинные.", uz: "Bu jinsi shim juda uzun." } },
          { w: "a pair of", ipa: "/ə ˈpeər əv/", pos: "phrase", def: { en: "two things that go together, or one thing with two legs", ru: "пара: две вещи вместе или одна вещь с двумя частями (брюки)", uz: "juft: birga ishlatiladigan ikki narsa yoki ikki qismli bitta narsa (shim)" }, tr: { ru: "пара", uz: "bir juft" }, ex: "I've got a pair of black shoes.", exTr: { ru: "У меня есть пара чёрных туфель.", uz: "Menda bir juft qora tufli bor." } },
          { w: "jacket", ipa: "/ˈdʒæk.ɪt/", pos: "noun", def: { en: "a short coat", ru: "куртка или пиджак — короткая верхняя одежда", uz: "kalta ustki kiyim (kurtka yoki pidjak)" }, tr: { ru: "куртка, пиджак", uz: "kurtka" }, ex: "This jacket is warm.", exTr: { ru: "Эта куртка тёплая.", uz: "Bu kurtka issiq." } },
          { w: "dress", ipa: "/dres/", pos: "noun", def: { en: "one piece of clothing for a woman or girl, from the shoulders to the legs", ru: "платье", uz: "ko‘ylak (ayollar kiyimi)" }, tr: { ru: "платье", uz: "ko‘ylak" }, ex: "Madina's dress is green.", exTr: { ru: "У Мадины зелёное платье.", uz: "Madinaning ko‘ylagi yashil." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Assistant", voice: "m", text: "Hello! Can I help you?", tr: { ru: "Здравствуйте! Вам помочь?", uz: "Assalomu alaykum! Yordam kerakmi?" } },
          { who: "Anna", voice: "f", text: "Yes, please. Have you got this jacket in blue?", tr: { ru: "Да, пожалуйста. У вас есть этот пиджак синего цвета?", uz: "Ha, iltimos. Bu kurtkaning ko‘k rangi bormi?" } },
          { who: "Assistant", voice: "m", text: "Yes, we have. What size are you?", tr: { ru: "Да, есть. Какой у вас размер?", uz: "Ha, bor. O‘lchamingiz qanday?" } },
          { who: "Anna", voice: "f", text: "Medium, I think. Can I try it on?", tr: { ru: "Кажется, M. Можно примерить?", uz: "O‘ylashimcha, M. Kiyib ko‘rsam bo‘ladimi?" } },
          { who: "Assistant", voice: "m", text: "Of course. The fitting room is over there.", tr: { ru: "Конечно. Примерочная вон там.", uz: "Albatta. Kiyib ko‘rish xonasi ana u yerda." } },
          { who: "Anna", voice: "f", text: "Hmm, it's too big. Have you got a small?", tr: { ru: "Хм, он слишком большой. У вас есть размер S?", uz: "Hmm, juda katta ekan. S o‘lchami bormi?" } },
          { who: "Assistant", voice: "m", text: "Here you are. Oh, that fits you very well. And blue suits you!", tr: { ru: "Вот, пожалуйста. О, этот сидит отлично. И синий вам идёт!", uz: "Mana. Voy, bu sizga juda yaxshi to‘g‘ri keldi. Ko‘k rang ham sizga yarashadi!" } },
          { who: "Anna", voice: "f", text: "Thank you! How much is it?", tr: { ru: "Спасибо! Сколько он стоит?", uz: "Rahmat! Narxi qancha?" } },
          { who: "Assistant", voice: "m", text: "Four thousand rubles.", tr: { ru: "Четыре тысячи рублей.", uz: "To‘rt ming rubl." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "This trousers is too long.", right: "These trousers are too long.",
            why: { en: "trousers is plural in English: these + are.", ru: "trousers в английском — множественное число: these + are (как и русское «брюки»).", uz: "Ingliz tilida trousers ko‘plikda: these + are." },
          },
          {
            wrong: "Can I try on it?", right: "Can I try it on?",
            why: { en: "With it / them, the word goes between try and on.", ru: "it / them ставится между try и on.", uz: "it / them so‘zi try va on orasiga qo‘yiladi." },
          },
          {
            wrong: "The shoes are very small. I can't wear them.", right: "The shoes are too small. I can't wear them.",
            why: { en: "When it is a problem, use too, not very. Russian «слишком» = too.", ru: "Если это проблема, нужно too, а не very. «Слишком» = too, «очень» = very.", uz: "Muammo bo‘lsa, very emas, too ishlatiladi. “Haddan tashqari” = too, “juda” = very." },
          },
          {
            wrong: "This colour fits you.", right: "This colour suits you.",
            why: { en: "fit = size. suit = looks good. A colour can't be the right size, so it suits you.", ru: "fit — о размере, suit — о том, идёт ли. У цвета нет размера, поэтому suits.", uz: "fit — o‘lcham haqida, suit — yarashish haqida. Rangning o‘lchami yo‘q, shuning uchun suits." },
          },
          {
            wrong: "I want a pair of shoe.", right: "I want a pair of shoes.",
            why: { en: "After a pair of, the noun is plural: shoes, socks, jeans.", ru: "После a pair of существительное во мн. числе: shoes, socks, jeans.", uz: "a pair of dan keyin ot ko‘plikda keladi: shoes, socks, jeans." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-clothes-e1", kind: "match",
          instr: { en: "Match the letters with the sizes.", ru: "Соедините буквы с размерами.", uz: "Harflarni o‘lchamlar bilan moslang." },
          pairs: [
            { en: "S", m: { en: "small", ru: "small — маленький", uz: "small — kichik" } },
            { en: "M", m: { en: "medium", ru: "medium — средний", uz: "medium — o‘rta" } },
            { en: "L", m: { en: "large", ru: "large — большой", uz: "large — katta" } },
            { en: "XL", m: { en: "extra large", ru: "extra large — очень большой", uz: "extra large — juda katta" } },
          ],
          hint: { en: "The letter is the first letter of the word.", ru: "Буква — это первая буква слова.", uz: "Harf — so‘zning birinchi harfi." },
          why: { en: "S = small, M = medium, L = large, XL = extra large.", ru: "S = small, M = medium, L = large, XL = extra large.", uz: "S = small, M = medium, L = large, XL = extra large." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-clothes-e2", kind: "mc", instr: CHOOSE,
          prompt: "Which word means “to be the right size”?",
          options: ["fit", "suit", "try on"], answer: 0,
          wrong: {
            1: { en: "suit = to look good on you, not the size.", ru: "suit — идти, быть к лицу, а не размер.", uz: "suit — yarashmoq, o‘lcham emas." },
            2: { en: "try on = to put clothes on in the shop to check.", ru: "try on — примерять.", uz: "try on — kiyib ko‘rmoq." },
          },
          hint: { en: "Think about size, not colour.", ru: "Думайте о размере, а не о цвете.", uz: "Rang haqida emas, o‘lcham haqida o‘ylang." },
          why: { en: "fit = the right size: These shoes fit me.", ru: "fit — подходить по размеру: These shoes fit me.", uz: "fit — o‘lchamga to‘g‘ri kelmoq: These shoes fit me." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-clothes-e3", kind: "mc", instr: CHOOSE,
          prompt: "These trousers ___ too long.",
          options: ["is", "are", "am"], answer: 1,
          wrong: {
            0: { en: "trousers is always plural, so not is.", ru: "trousers всегда во мн. числе, поэтому не is.", uz: "trousers doim ko‘plikda, shuning uchun is emas." },
          },
          hint: { en: "These… trousers — singular or plural?", ru: "These… trousers — единственное или множественное?", uz: "These… trousers — birlikmi yoki ko‘plik?" },
          why: { en: "trousers is plural: These trousers are too long.", ru: "trousers — мн. число: These trousers are too long.", uz: "trousers — ko‘plik: These trousers are too long." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-clothes-e4", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "Can I try this jacket ___, please?",
          answer: ["on"],
          tr: { ru: "Можно примерить этот пиджак, пожалуйста?", uz: "Iltimos, bu kurtkani kiyib ko‘rsam bo‘ladimi?" },
          hint: { en: "try something … = put it on in the shop to check.",ru: "try … on — примерить.", uz: "try … on — kiyib ko‘rmoq." },
          why: { en: "try something on: Can I try this jacket on?", ru: "try something on — примерить что-то: Can I try this jacket on?", uz: "try something on — biror narsani kiyib ko‘rmoq: Can I try this jacket on?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-clothes-e5", kind: "mc", instr: CHOOSE,
          prompt: "The shoes are size 44. Your size is 40. The shoes are ___.",
          options: ["too big", "too small", "the right size"], answer: 0,
          hint: { en: "44 is more than 40.", ru: "44 больше, чем 40.", uz: "44 soni 40 dan katta." },
          why: { en: "44 is bigger than your size, so the shoes are too big.", ru: "44 больше вашего размера, значит, туфли слишком большие — too big.", uz: "44 sizning o‘lchamingizdan katta, demak, tufli juda katta — too big." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-clothes-e6", kind: "match",
          instr: { en: "Match the phrase with its meaning.", ru: "Соедините фразу с её значением.", uz: "Iborani uning ma’nosi bilan moslang." },
          pairs: [
            { en: "It fits.", m: { en: "It's the right size.", ru: "Подходит по размеру.", uz: "O‘lchamga to‘g‘ri keladi." } },
            { en: "It suits you.", m: { en: "You look good in it.", ru: "Вам идёт.", uz: "Sizga yarashadi." } },
            { en: "It's too big.", m: { en: "You need a smaller size.", ru: "Нужен размер поменьше.", uz: "Kichikroq o‘lcham kerak." } },
            { en: "It's too small.", m: { en: "You need a bigger size.", ru: "Нужен размер побольше.", uz: "Kattaroq o‘lcham kerak." } },
            { en: "Try it on.", m: { en: "Put it on in the shop to check.", ru: "Наденьте в магазине, чтобы проверить.", uz: "Tekshirish uchun do‘konda kiyib ko‘ring." } },
          ],
          hint: { en: "fit = size, suit = looks good, too = a problem.", ru: "fit — размер, suit — идёт, too — проблема.", uz: "fit — o‘lcham, suit — yarashadi, too — muammo." },
          why: { en: "fit = right size, suit = looks good, too big → smaller size, too small → bigger size, try on = check in the shop.", ru: "fit — по размеру, suit — к лицу, too big → поменьше, too small → побольше, try on — примерить.", uz: "fit — o‘lchamga mos, suit — yarashadi, too big → kichikroq, too small → kattaroq, try on — kiyib ko‘rish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-clothes-e7", kind: "fix", instr: FIX,
          sentence: "This trousers are very nice.", at: 0, answer: ["These"],
          hint: { en: "trousers is plural: this or these?", ru: "trousers — мн. число: this или these?", uz: "trousers — ko‘plik: this mi yoki these?" },
          why: { en: "Plural → these: These trousers are very nice.", ru: "Мн. число → these: These trousers are very nice.", uz: "Ko‘plik → these: These trousers are very nice." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-clothes-e8", kind: "fix", instr: FIX,
          sentence: "I need a new pair of shoe.", at: 6, answer: ["shoes"],
          hint: { en: "a pair of + plural.", ru: "a pair of + мн. число.", uz: "a pair of + ko‘plik." },
          why: { en: "a pair of shoes — two shoes, so plural.", ru: "a pair of shoes — две туфли, значит, мн. число.", uz: "a pair of shoes — ikkita tufli, demak, ko‘plik." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-clothes-e9", kind: "order", instr: ORDER_Q,
          words: ["What", "size", "are", "you"], extra: ["is"],
          tr: { ru: "Какой у вас размер?", uz: "O‘lchamingiz qanday?" },
          hint: { en: "What size + are + you?", ru: "What size + are + you?", uz: "What size + are + you?" },
          why: { en: "What size are you? — with you, use are.", ru: "What size are you? — с you нужно are.", uz: "What size are you? — you bilan are ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-clothes-e10", kind: "order", instr: ORDER_Q,
          words: ["Where", "is", "the", "fitting", "room"], extra: ["are"],
          tr: { ru: "Где примерочная?", uz: "Kiyib ko‘rish xonasi qayerda?" },
          hint: { en: "Where + is + the …?", ru: "Where + is + the …?", uz: "Where + is + the …?" },
          why: { en: "One room → is: Where is the fitting room?", ru: "Одна комната → is: Where is the fitting room?", uz: "Bitta xona → is: Where is the fitting room?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-clothes-e11", kind: "fill",
          instr: { en: "Complete with fits or suits.", ru: "Дополните словом fits или suits.", uz: "fits yoki suits bilan to‘ldiring." },
          prompt: "That colour is perfect for you. It really ___ you!",
          answer: ["suits"],
          tr: { ru: "Этот цвет тебе прекрасно подходит. Он тебе очень идёт!", uz: "Bu rang senga juda mos. U senga juda yarashadi!" },
          hint: { en: "Colour, not size.", ru: "Речь о цвете, а не о размере.", uz: "Gap rang haqida, o‘lcham haqida emas." },
          why: { en: "A colour looks good on you → it suits you.", ru: "Цвет вам идёт → it suits you.", uz: "Rang sizga yarashadi → it suits you." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-clothes-e12", kind: "listen", instr: LISTEN,
          say: "These jeans are too small. Have you got them in a large?",
          prompt: "What's the problem with the jeans?",
          options: ["They're too small.", "They're too big.", "They're too expensive."], answer: 0,
          hint: { en: "Listen for too + adjective.", ru: "Слушайте too + прилагательное.", uz: "too + sifatni tinglang." },
          why: { en: "The jeans are too small, so the customer wants a large.", ru: "Джинсы слишком маленькие, поэтому покупатель просит размер L.", uz: "Jinsi shim juda kichik, shuning uchun xaridor L o‘lchamini so‘rayapti." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-clothes-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["My trousers are black.", "My trousers is black.", "That colour suits you.", "I've got a new pair of jeans.", "Can I try on it?"],
          answer: [0, 2, 3],
          hint: { en: "Check trousers + is/are and the place of it.", ru: "Проверьте trousers + is/are и место it.", uz: "trousers + is/are va it ning o‘rnini tekshiring." },
          why: { en: "Correct: trousers are, suits you, a pair of jeans. Wrong: trousers is → are; try on it → try it on.", ru: "Верно: trousers are, suits you, a pair of jeans. Неверно: trousers is → are; try on it → try it on.", uz: "To‘g‘ri: trousers are, suits you, a pair of jeans. Xato: trousers is → are; try on it → try it on." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-clothes-e14", kind: "mc", instr: CHOOSE,
          prompt: "I want a pair of ___.",
          options: ["shoes", "jacket", "dress"], answer: 0,
          hint: { en: "a pair = two things that go together.", ru: "a pair — две вещи, которые вместе.", uz: "a pair — birga ishlatiladigan ikki narsa." },
          why: { en: "Shoes come in twos: a pair of shoes. A jacket and a dress are one thing.", ru: "Туфли бывают парами: a pair of shoes. Пиджак и платье — одна вещь.", uz: "Tufli juft bo‘ladi: a pair of shoes. Kurtka va ko‘ylak — bitta narsa." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-clothes-e15", kind: "dict", instr: DICT,
          say: "The fitting room is over there.",
          answer: ["The fitting room is over there."],
          hint: { en: "Six words. fitting has double t.", ru: "Шесть слов. В fitting двойная t.", uz: "Oltita so‘z. fitting da ikkita t." },
          why: { en: "The fitting room is over there. — where you try on clothes.", ru: "The fitting room is over there. — место, где примеряют одежду.", uz: "The fitting room is over there. — kiyim kiyib ko‘riladigan joy." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-clothes-e16", kind: "fill",
          instr: { en: "Complete with a size.", ru: "Дополните размером.", uz: "O‘lcham bilan to‘ldiring." },
          prompt: "Medium is too small for me. Have you got it in ___?",
          answer: ["large", "a large", "extra large", "an extra large"],
          tr: { ru: "Размер M мне мал. У вас есть побольше?", uz: "M o‘lchami menga kichik. Kattarog‘i bormi?" },
          hint: { en: "You need a bigger size than medium.", ru: "Нужен размер больше, чем medium.", uz: "medium dan kattaroq o‘lcham kerak." },
          why: { en: "Bigger than medium → large (or extra large).", ru: "Больше medium → large (или extra large).", uz: "medium dan katta → large (yoki extra large)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-clothes-e17", kind: "listen", instr: LISTEN,
          say: "Can I try these shoes on? — Of course. What size are you? — Thirty-eight.",
          prompt: "What size are the customer's shoes?",
          options: ["28", "38", "48"], answer: 1,
          hint: { en: "thirty = 30.", ru: "thirty = 30.", uz: "thirty = 30." },
          why: { en: "Thirty-eight = 38.", ru: "Thirty-eight = 38.", uz: "Thirty-eight = 38." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "You are the customer (B). Play the shop assistant's lines, then say B's lines aloud.",
          ru: "Вы — покупатель (B). Включите реплики продавца, затем произнесите реплики B вслух.",
          uz: "Siz xaridorsiz (B). Sotuvchining gaplarini ijro eting, so‘ng B ning gaplarini ovoz chiqarib ayting.",
        },
        lines: [
          { who: "A", voice: "m", text: "Hello! Can I help you?", tr: { ru: "Здравствуйте! Вам помочь?", uz: "Assalomu alaykum! Yordam kerakmi?" } },
          { who: "B", voice: "f", text: "Yes, please. Can I try this jacket on?", tr: { ru: "Да, пожалуйста. Можно примерить этот пиджак?", uz: "Ha, iltimos. Bu kurtkani kiyib ko‘rsam bo‘ladimi?" } },
          { who: "A", voice: "m", text: "Of course. What size are you?", tr: { ru: "Конечно. Какой у вас размер?", uz: "Albatta. O‘lchamingiz qanday?" } },
          { who: "B", voice: "f", text: "I'm a medium.", tr: { ru: "У меня M.", uz: "Mening o‘lchamim M." } },
          { who: "A", voice: "m", text: "Here you are. The fitting room is over there.", tr: { ru: "Вот, пожалуйста. Примерочная вон там.", uz: "Mana. Kiyib ko‘rish xonasi ana u yerda." } },
          { who: "B", voice: "f", text: "Thanks. Oh, it's too big. Have you got a small?", tr: { ru: "Спасибо. Ой, он слишком большой. У вас есть S?", uz: "Rahmat. Voy, juda katta ekan. S o‘lchami bormi?" } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Write about your clothes: your favourite clothes, their colour and size, one pair of something, and one thing that is too big or too small for you.",
          ru: "Напишите о своей одежде: любимые вещи, их цвет и размер, одна пара чего-то и одна вещь, которая вам слишком велика или мала.",
          uz: "Kiyimlaringiz haqida yozing: sevimli kiyimlaringiz, ularning rangi va o‘lchami, bir juft narsa va sizga juda katta yoki kichik bo‘lgan bitta narsa.",
        },
        tips: [
          { en: "trousers / jeans + are.", ru: "trousers / jeans + are.", uz: "trousers / jeans + are." },
          { en: "too = a problem: too big, too small.", ru: "too — проблема: too big, too small.", uz: "too — muammo: too big, too small." },
          { en: "a pair of + plural: a pair of shoes.", ru: "a pair of + мн. число: a pair of shoes.", uz: "a pair of + ko‘plik: a pair of shoes." },
        ],
        model: "My favourite clothes are my blue jeans and a white T-shirt. I'm a medium, so the T-shirt is size M. I've also got a new pair of black shoes. They fit me well. My brother's old jacket is too big for me.",
        modelTr: {
          ru: "Моя любимая одежда — синие джинсы и белая футболка. У меня размер M, поэтому футболка размера M. Ещё у меня есть новая пара чёрных туфель. Они хорошо сидят. Старая куртка моего брата мне слишком велика.",
          uz: "Sevimli kiyimlarim — ko‘k jinsi shimim va oq futbolkam. Mening o‘lchamim M, shuning uchun futbolka ham M o‘lchamida. Menda yangi bir juft qora tufli ham bor. Ular menga yaxshi to‘g‘ri keladi. Akamning eski kurtkasi menga juda katta.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-clothes-q1", kind: "mc", instr: CHOOSE,
        prompt: "My new jeans ___ black.",
        options: ["is", "are", "be"], answer: 1,
        hint: { en: "jeans is always plural.", ru: "jeans всегда во мн. числе.", uz: "jeans doim ko‘plikda." },
        why: { en: "jeans → are: My new jeans are black.", ru: "jeans → are: My new jeans are black.", uz: "jeans → are: My new jeans are black." },
      },
      {
        id: "a1-clothes-q2", kind: "fill",
        instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
        prompt: "I like this dress. Can I try it ___?",
        answer: ["on"],
        tr: { ru: "Мне нравится это платье. Можно его примерить?", uz: "Bu ko‘ylak menga yoqdi. Kiyib ko‘rsam bo‘ladimi?" },
        hint: { en: "try it ___ = put it on to check.", ru: "try it ___ — примерить.", uz: "try it ___ — kiyib ko‘rmoq." },
        why: { en: "Can I try it on? — it goes between try and on.", ru: "Can I try it on? — it стоит между try и on.", uz: "Can I try it on? — it try va on orasida turadi." },
      },
      {
        id: "a1-clothes-q3", kind: "mc", instr: CHOOSE,
        prompt: "You look great in that red dress. Red really ___ you.",
        options: ["suits", "fits", "tries"], answer: 0,
        hint: { en: "Colour → looks good.", ru: "Цвет → идёт.", uz: "Rang → yarashadi." },
        why: { en: "A colour suits you (looks good). fits is about size.", ru: "Цвет suits you — идёт вам. fits — о размере.", uz: "Rang suits you — sizga yarashadi. fits — o‘lcham haqida." },
      },
      {
        id: "a1-clothes-q4", kind: "fix", instr: FIX,
        sentence: "I've got two pair of jeans.", at: 3, answer: ["pairs"],
        hint: { en: "two + plural.", ru: "two + мн. число.", uz: "two + ko‘plik." },
        why: { en: "Two pairs: I've got two pairs of jeans.", ru: "Две пары — two pairs: I've got two pairs of jeans.", uz: "Ikki juft — two pairs: I've got two pairs of jeans." },
      },
      {
        id: "a1-clothes-q5", kind: "listen", instr: LISTEN,
        say: "This T-shirt is too big. Have you got a medium?",
        prompt: "What size does the customer want?",
        options: ["small", "medium", "large"], answer: 1,
        hint: { en: "Listen to the question at the end.", ru: "Слушайте вопрос в конце.", uz: "Oxiridagi savolni tinglang." },
        why: { en: "Have you got a medium? — the customer wants medium.", ru: "Have you got a medium? — покупатель хочет размер M.", uz: "Have you got a medium? — xaridor M o‘lchamini xohlaydi." },
      },
    ],
  },
  {
    id: "a1-shop-talk", level: "a1", unit: "a1-u5", title: "At the shop: asking for things",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to ask for things in a shop politely, ask about prices with How much is / are…?, say that you want to buy something, and pay.",
      ru: "Вы научитесь вежливо просить что-то в магазине, спрашивать цену с How much is / are…?, говорить, что берёте вещь, и расплачиваться.",
      uz: "Siz do‘konda biror narsani xushmuomalalik bilan so‘rashni, How much is / are…? bilan narx so‘rashni, biror narsani olishingizni aytishni va to‘lashni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Asking for things politely", ru: "Как вежливо попросить", uz: "Qanday qilib xushmuomalalik bilan so‘rash kerak" },
        body: {
          en: "Start with Excuse me to get the shop assistant's attention. Then ask: Have you got any…? for plural or uncountable things, or Have you got a…? for one thing. You can also say Can I have…, please? or I'd like…, please. Don't say Give me… — in English it sounds rude. To ask the price, use How much is…? for one thing or an uncountable noun, and How much are…? for plurals.",
          ru: "Начните с Excuse me, чтобы привлечь внимание продавца. Затем спросите: Have you got any…? (для мн. числа и неисчисляемых) или Have you got a…? (для одного предмета). Можно также сказать Can I have…, please? или I'd like…, please. Не говорите Give me… — по-английски это звучит грубо, хотя по-русски «Дайте…» — нормально. Чтобы узнать цену: How much is…? для одного предмета или неисчисляемого, How much are…? для мн. числа.",
          uz: "Sotuvchining e’tiborini tortish uchun Excuse me deb boshlang. So‘ng so‘rang: Have you got any…? (ko‘plik va sanalmaydigan narsalar uchun) yoki Have you got a…? (bitta narsa uchun). Can I have…, please? yoki I'd like…, please. deyish ham mumkin. Give me… demang — o‘zbekchada “Bering…” oddiy eshitilsa ham, inglizchada qo‘pol eshitiladi. Narxni so‘rash uchun: bitta narsa yoki sanalmaydigan ot uchun How much is…?, ko‘plik uchun How much are…?",
        },
        rules: [
          { en: "Excuse me, have you got any batteries? · Have you got a pen?", ru: "Excuse me, have you got any batteries? · Have you got a pen?", uz: "Excuse me, have you got any batteries? · Have you got a pen?" },
          { en: "Can I have…, please? · I'd like…, please. (NOT Give me…)", ru: "Can I have…, please? · I'd like…, please. (НЕ Give me…)", uz: "Can I have…, please? · I'd like…, please. (Give me… — qo‘pol)" },
          { en: "How much is this cap? · How much are these socks?", ru: "How much is this cap? · How much are these socks?", uz: "How much is this cap? · How much are these socks?" },
          { en: "Answers: Yes, here you are. · Sorry, we haven't got any.", ru: "Ответы: Yes, here you are. (Да, вот, пожалуйста.) · Sorry, we haven't got any. (Извините, нет.)", uz: "Javoblar: Yes, here you are. (Ha, mana.) · Sorry, we haven't got any. (Kechirasiz, yo‘q.)" },
        ],
        pattern: "How much is + one thing? · How much are + plural?",
      },
      {
        t: "explain",
        head: { en: "Deciding and paying", ru: "Решение и оплата", uz: "Qaror qilish va to‘lash" },
        body: {
          en: "When you decide to buy something, say I'll take it (one thing) or I'll take them (plural). If you don't want it, say I'll leave it, thanks — that's polite. To pay, ask Can I pay by card? or say I'll pay in cash. The shop assistant often asks Anything else? Answer No, that's all, thanks. Then you hear That's 20,000 sum, please and Here's your change. Strategy: always add please and thank you — short and polite is perfect.",
          ru: "Когда вы решили купить, скажите I'll take it (одну вещь) или I'll take them (несколько). Если не хотите брать, скажите I'll leave it, thanks — это вежливо. Чтобы заплатить, спросите Can I pay by card? или скажите I'll pay in cash. Продавец часто спрашивает Anything else? (Что-нибудь ещё?) — ответ: No, that's all, thanks. Затем вы слышите That's 20,000 sum, please и Here's your change. Стратегия: всегда добавляйте please и thank you — коротко и вежливо идеально.",
          uz: "Sotib olishga qaror qilsangiz, I'll take it (bitta narsa) yoki I'll take them (ko‘plik) deng. Olmoqchi bo‘lmasangiz, I'll leave it, thanks deng — bu xushmuomalalik. To‘lash uchun Can I pay by card? deb so‘rang yoki I'll pay in cash deng. Sotuvchi ko‘pincha Anything else? (Yana biror narsa?) deb so‘raydi — javob: No, that's all, thanks. Keyin That's 20,000 sum, please va Here's your change degan gaplarni eshitasiz. Strategiya: doim please va thank you qo‘shing — qisqa va xushmuomala bo‘lish eng yaxshisi.",
        },
        rules: [
          { en: "I'll take it. / I'll take them. — I'll leave it, thanks.", ru: "I'll take it. / I'll take them. — Беру. · I'll leave it, thanks. — Не буду брать, спасибо.", uz: "I'll take it. / I'll take them. — Olaman. · I'll leave it, thanks. — Olmayman, rahmat." },
          { en: "pay by card · pay in cash (NOT with card)", ru: "pay by card · pay in cash (НЕ with card)", uz: "pay by card · pay in cash (with card — XATO)" },
          { en: "Anything else? — No, that's all, thanks.", ru: "Anything else? — No, that's all, thanks.", uz: "Anything else? — No, that's all, thanks." },
          { en: "Here you are. = when you give something · Here's your change.", ru: "Here you are. — «Вот, пожалуйста» (когда что-то даёте) · Here's your change. — Вот ваша сдача.", uz: "Here you are. — “Mana, oling” (biror narsa berganda) · Here's your change. — Mana qaytimingiz." },
        ],
        pattern: "Excuse me → Have you got…? → How much…? → I'll take it → Can I pay by card?",
      },
      {
        t: "examples",
        items: [
          { en: "Excuse me, have you got any batteries?", tr: { ru: "Извините, у вас есть батарейки?", uz: "Kechirasiz, sizda batareyka bormi?" }, hl: "have you got any" },
          { en: "Have you got a bigger bag?", tr: { ru: "У вас есть сумка побольше?", uz: "Kattaroq sumkangiz bormi?" }, hl: "Have you got a" },
          { en: "Can I have a bottle of water, please?", tr: { ru: "Можно мне бутылку воды, пожалуйста?", uz: "Iltimos, menga bir shisha suv bera olasizmi?" }, hl: "Can I have" },
          { en: "How much is this notebook?", tr: { ru: "Сколько стоит эта тетрадь?", uz: "Bu daftar necha pul?" }, hl: "How much is" },
          { en: "How much are these pens?", tr: { ru: "Сколько стоят эти ручки?", uz: "Bu ruchkalar necha pul?" }, hl: "How much are" },
          {
            en: "OK, I'll take it.", tr: { ru: "Хорошо, я беру.", uz: "Xo‘p, olaman." }, hl: "I'll take it",
            note: { en: "I'll = I will. We use it when we decide now.", ru: "I'll = I will. Так говорят, когда решают прямо сейчас.", uz: "I'll = I will. Hozir qaror qilganda shunday deyiladi." },
          },
          { en: "It's nice, but I'll leave it, thanks.", tr: { ru: "Красиво, но я не возьму, спасибо.", uz: "Chiroyli, lekin olmayman, rahmat." }, hl: "I'll leave it" },
          { en: "Can I pay by card?", tr: { ru: "Можно заплатить картой?", uz: "Karta bilan to‘lasam bo‘ladimi?" }, hl: "by card" },
          { en: "Anything else? — No, that's all, thanks.", tr: { ru: "Что-нибудь ещё? — Нет, это всё, спасибо.", uz: "Yana biror narsa? — Yo‘q, shu xolos, rahmat." }, hl: "that's all" },
          {
            en: "Here you are. — Thank you. Here's your change.", tr: { ru: "Вот, пожалуйста. — Спасибо. Вот ваша сдача.", uz: "Mana, oling. — Rahmat. Mana qaytimingiz." }, hl: "Here you are",
            note: { en: "Say Here you are when you give money or a thing to someone.", ru: "Here you are говорят, когда что-то протягивают (деньги, товар).", uz: "Here you are biror narsa (pul, mahsulot) uzatayotganda aytiladi." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "excuse me", ipa: "/ɪkˈskjuːz miː/", pos: "phrase", def: { en: "a polite way to start talking to someone you don't know", ru: "вежливое начало разговора с незнакомым человеком — «извините»", uz: "notanish odam bilan gapni boshlashning xushmuomala usuli — “kechirasiz”" }, tr: { ru: "извините", uz: "kechirasiz" }, ex: "Excuse me, where is the bakery?", exTr: { ru: "Извините, где пекарня?", uz: "Kechirasiz, novvoyxona qayerda?" } },
          { w: "have you got…?", ipa: "/hæv juː ˈɡɒt/", pos: "phrase", def: { en: "a question to ask if a shop has something", ru: "вопрос, есть ли что-то в магазине — «у вас есть…?»", uz: "do‘konda biror narsa bor-yo‘qligini so‘rash — “sizda … bormi?”" }, tr: { ru: "у вас есть…?", uz: "sizda … bormi?" }, ex: "Have you got any green tea?", exTr: { ru: "У вас есть зелёный чай?", uz: "Sizda ko‘k choy bormi?" } },
          { w: "I'll take it", ipa: "/aɪl ˈteɪk ɪt/", pos: "phrase", def: { en: "I decide to buy it", ru: "я решил(а) это купить — «беру»", uz: "buni sotib olishga qaror qildim — “olaman”" }, tr: { ru: "беру", uz: "olaman" }, ex: "This bag is nice. I'll take it.", exTr: { ru: "Эта сумка красивая. Беру.", uz: "Bu sumka chiroyli. Olaman." } },
          { w: "I'll leave it", ipa: "/aɪl ˈliːv ɪt/", pos: "phrase", def: { en: "a polite way to say you don't want to buy it", ru: "вежливый способ сказать, что не будете покупать", uz: "sotib olmasligingizni xushmuomala aytish usuli" }, tr: { ru: "не возьму", uz: "olmayman" }, ex: "It's too expensive. I'll leave it, thanks.", exTr: { ru: "Слишком дорого. Не возьму, спасибо.", uz: "Juda qimmat. Olmayman, rahmat." } },
          { w: "pay by card", ipa: "/ˌpeɪ baɪ ˈkɑːd/", pos: "phrase", def: { en: "to pay with a bank card", ru: "платить банковской картой", uz: "bank kartasi bilan to‘lash" }, tr: { ru: "платить картой", uz: "karta bilan to‘lamoq" }, ex: "Can I pay by card here?", exTr: { ru: "Здесь можно заплатить картой?", uz: "Bu yerda karta bilan to‘lasa bo‘ladimi?" } },
          { w: "in cash", ipa: "/ɪn ˈkæʃ/", pos: "phrase", def: { en: "with coins and notes, not a card", ru: "наличными, а не картой", uz: "karta emas, naqd pul bilan" }, tr: { ru: "наличными", uz: "naqd pul bilan" }, ex: "I'll pay in cash.", exTr: { ru: "Я заплачу наличными.", uz: "Naqd pul bilan to‘layman." } },
          { w: "here you are", ipa: "/ˈhɪə juː ɑː/", pos: "phrase", def: { en: "what you say when you give something to someone", ru: "так говорят, когда что-то кому-то дают — «вот, пожалуйста»", uz: "biror narsani berayotganda aytiladi — “mana, oling”" }, tr: { ru: "вот, пожалуйста", uz: "mana, oling" }, ex: "Two kilos of apples? Here you are.", exTr: { ru: "Два килограмма яблок? Вот, пожалуйста.", uz: "Ikki kilo olma? Mana, oling." } },
          { w: "anything else?", ipa: "/ˈen.i.θɪŋ ˈels/", pos: "phrase", def: { en: "a question: do you want one more thing?", ru: "вопрос: хотите что-то ещё?", uz: "savol: yana biror narsa xohlaysizmi?" }, tr: { ru: "что-нибудь ещё?", uz: "yana biror narsa?" }, ex: "Anything else? — Yes, some bread, please.", exTr: { ru: "Что-нибудь ещё? — Да, хлеб, пожалуйста.", uz: "Yana biror narsa? — Ha, non ham bering." } },
          { w: "that's all", ipa: "/ðæts ˈɔːl/", pos: "phrase", def: { en: "I don't need any more", ru: "больше ничего не нужно — «это всё»", uz: "boshqa hech narsa kerak emas — “shu xolos”" }, tr: { ru: "это всё", uz: "shu xolos" }, ex: "No, that's all, thanks.", exTr: { ru: "Нет, это всё, спасибо.", uz: "Yo‘q, shu xolos, rahmat." } },
          { w: "shop assistant", ipa: "/ˈʃɒp əˌsɪs.tənt/", pos: "noun", def: { en: "a person who works in a shop and helps customers", ru: "человек, который работает в магазине и помогает покупателям", uz: "do‘konda ishlaydigan va xaridorlarga yordam beradigan odam" }, tr: { ru: "продавец", uz: "sotuvchi" }, ex: "The shop assistant is very friendly.", exTr: { ru: "Продавец очень приветливый.", uz: "Sotuvchi juda xushmuomala." } },
          { w: "cashier", ipa: "/kæʃˈɪə/", pos: "noun", def: { en: "the person who takes your money in a shop", ru: "кассир — человек, который принимает оплату", uz: "kassir — to‘lovni qabul qiladigan odam" }, tr: { ru: "кассир", uz: "kassir" }, ex: "Pay the cashier, please.", exTr: { ru: "Заплатите кассиру, пожалуйста.", uz: "Iltimos, kassirga to‘lang." } },
          { w: "sell", ipa: "/sel/", pos: "verb", def: { en: "to give something for money (the opposite of buy)", ru: "отдавать что-то за деньги (противоположное buy)", uz: "biror narsani pulga bermoq (buy ning teskarisi)" }, tr: { ru: "продавать", uz: "sotmoq" }, ex: "Do you sell phone cards?", exTr: { ru: "Вы продаёте телефонные карты?", uz: "Telefon kartalarini sotasizmi?" } },
          { w: "battery", ipa: "/ˈbæt.ər.i/", pos: "noun", def: { en: "a small thing that gives power to a clock, toy or remote control", ru: "батарейка — даёт энергию часам, игрушке, пульту", uz: "batareyka — soat, o‘yinchoq, pultga quvvat beradi" }, tr: { ru: "батарейка", uz: "batareyka" }, ex: "I need two batteries for my clock.", exTr: { ru: "Мне нужны две батарейки для часов.", uz: "Soatim uchun ikkita batareyka kerak." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Timur", voice: "m", text: "Excuse me, have you got any notebooks?", tr: { ru: "Извините, у вас есть тетради?", uz: "Kechirasiz, sizda daftar bormi?" } },
          { who: "Assistant", voice: "f", text: "Yes, we've got some. They're over there, next to the pens.", tr: { ru: "Да, есть. Вон там, рядом с ручками.", uz: "Ha, bor. Ana u yerda, ruchkalarning yonida." } },
          { who: "Timur", voice: "m", text: "How much are they?", tr: { ru: "Сколько они стоят?", uz: "Ular necha pul?" } },
          { who: "Assistant", voice: "f", text: "The small ones are six thousand sum, and the big ones are nine thousand.", tr: { ru: "Маленькие — шесть тысяч сумов, большие — девять тысяч.", uz: "Kichiklari olti ming so‘m, kattalari to‘qqiz ming." } },
          { who: "Timur", voice: "m", text: "I'll take two big ones, please. And have you got any batteries?", tr: { ru: "Я возьму две большие, пожалуйста. А батарейки у вас есть?", uz: "Ikkita kattasini olaman. Batareyka ham bormi?" } },
          { who: "Assistant", voice: "f", text: "Sorry, we haven't got any. Anything else?", tr: { ru: "Извините, нет. Что-нибудь ещё?", uz: "Kechirasiz, yo‘q. Yana biror narsa?" } },
          { who: "Timur", voice: "m", text: "No, that's all, thanks. Can I pay by card?", tr: { ru: "Нет, это всё, спасибо. Можно картой?", uz: "Yo‘q, shu xolos, rahmat. Karta bilan to‘lasam bo‘ladimi?" } },
          { who: "Assistant", voice: "f", text: "Of course. That's eighteen thousand sum, please. Here's your receipt.", tr: { ru: "Конечно. С вас восемнадцать тысяч сумов. Вот ваш чек.", uz: "Albatta. O‘n sakkiz ming so‘m bo‘ladi. Mana chekingiz." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Give me bread.", right: "Can I have some bread, please?",
            why: { en: "Give me… sounds rude in English. Use Can I have…, please? or I'd like…, please.", ru: "Give me… по-английски звучит грубо (хотя «Дайте хлеб» по-русски нормально). Говорите Can I have…, please? или I'd like…, please.", uz: "Give me… inglizchada qo‘pol eshitiladi (o‘zbekcha “Non bering” odatiy bo‘lsa ham). Can I have…, please? yoki I'd like…, please. deng." },
          },
          {
            wrong: "How much is these socks?", right: "How much are these socks?",
            why: { en: "these socks is plural → are.", ru: "these socks — мн. число → are.", uz: "these socks — ko‘plik → are." },
          },
          {
            wrong: "Can I pay with card?", right: "Can I pay by card?",
            why: { en: "We say pay by card and pay in cash.", ru: "Говорят pay by card и pay in cash.", uz: "pay by card va pay in cash deyiladi." },
          },
          {
            wrong: "I take it.", right: "I'll take it.",
            why: { en: "When you decide in the shop, use I'll (I will): I'll take it.", ru: "Когда вы решаете в магазине, нужно I'll (I will): I'll take it.", uz: "Do‘konda qaror qilayotganda I'll (I will) ishlatiladi: I'll take it." },
          },
          {
            wrong: "Have you got a milk?", right: "Have you got any milk?",
            why: { en: "milk is uncountable: no a. In questions use any.", ru: "milk — неисчисляемое: без a. В вопросе — any.", uz: "milk sanalmaydi: a ishlatilmaydi. Savolda any keladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-shop-talk-e1", kind: "mc",
          instr: { en: "Choose the polite request.", ru: "Выберите вежливую просьбу.", uz: "Xushmuomala iltimosni tanlang." },
          prompt: "You want water in a shop. What do you say?",
          options: ["Give me water.", "Can I have some water, please?", "Water. Quick."], answer: 1,
          wrong: {
            0: { en: "Give me… sounds rude in English.", ru: "Give me… по-английски звучит грубо.", uz: "Give me… inglizchada qo‘pol eshitiladi." },
          },
          hint: { en: "Look for please.", ru: "Ищите please.", uz: "please so‘zini qidiring." },
          why: { en: "Can I have some water, please? is polite and natural.", ru: "Can I have some water, please? — вежливо и естественно.", uz: "Can I have some water, please? — xushmuomala va tabiiy." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shop-talk-e2", kind: "mc", instr: CHOOSE,
          prompt: "How much ___ these socks?",
          options: ["is", "are", "am"], answer: 1,
          hint: { en: "socks — one or many?", ru: "socks — один или много?", uz: "socks — bittami yoki ko‘pmi?" },
          why: { en: "Plural → are: How much are these socks?", ru: "Мн. число → are: How much are these socks?", uz: "Ko‘plik → are: How much are these socks?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shop-talk-e3", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "Can I pay ___ card?",
          answer: ["by"],
          tr: { ru: "Можно заплатить картой?", uz: "Karta bilan to‘lasam bo‘ladimi?" },
          hint: { en: "pay ___ card · pay in cash", ru: "pay ___ card · pay in cash", uz: "pay ___ card · pay in cash" },
          why: { en: "pay by card (NOT with card).", ru: "pay by card (НЕ with card).", uz: "pay by card (with card — XATO)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shop-talk-e4", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "Sorry, I haven't got a card. Can I pay in ___?",
          answer: ["cash"],
          tr: { ru: "Извините, у меня нет карты. Можно наличными?", uz: "Kechirasiz, menda karta yo‘q. Naqd pul bilan to‘lasam bo‘ladimi?" },
          hint: { en: "Coins and notes.", ru: "Монеты и купюры.", uz: "Tanga va qog‘oz pullar." },
          why: { en: "pay in cash = with coins and notes.", ru: "pay in cash — наличными.", uz: "pay in cash — naqd pul bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shop-talk-e5", kind: "match",
          instr: { en: "Match the shop assistant's words with the customer's answer.", ru: "Соедините слова продавца с ответом покупателя.", uz: "Sotuvchining gapini xaridorning javobi bilan moslang." },
          pairs: [
            { en: "Can I help you?", m: { en: "Yes, have you got any batteries?", ru: "Yes, have you got any batteries? (Да, у вас есть батарейки?)", uz: "Yes, have you got any batteries? (Ha, sizda batareyka bormi?)" } },
            { en: "Anything else?", m: { en: "No, that's all, thanks.", ru: "No, that's all, thanks. (Нет, это всё, спасибо.)", uz: "No, that's all, thanks. (Yo‘q, shu xolos, rahmat.)" } },
            { en: "That's 20,000 sum, please.", m: { en: "Here you are.", ru: "Here you are. (Вот, пожалуйста.)", uz: "Here you are. (Mana, oling.)" } },
            { en: "Here's your change.", m: { en: "Thank you. Goodbye!", ru: "Thank you. Goodbye! (Спасибо. До свидания!)", uz: "Thank you. Goodbye! (Rahmat. Xayr!)" } },
            { en: "Sorry, we haven't got any.", m: { en: "OK, thanks anyway.", ru: "OK, thanks anyway. (Ладно, всё равно спасибо.)", uz: "OK, thanks anyway. (Mayli, baribir rahmat.)" } },
          ],
          hint: { en: "What do you say when you give money? When you get your change?", ru: "Что говорят, когда дают деньги? А когда получают сдачу?", uz: "Pul berayotganda nima deyiladi? Qaytim olganda-chi?" },
          why: { en: "Help → ask for something; Anything else? → that's all; the price → Here you are (you give money); change → thank you; we haven't got any → thanks anyway.", ru: "Помощь → просьба; Anything else? → that's all; цена → Here you are (даёте деньги); сдача → спасибо; нет товара → thanks anyway (всё равно спасибо).", uz: "Yordam → iltimos; Anything else? → that's all; narx → Here you are (pul berasiz); qaytim → rahmat; mahsulot yo‘q → thanks anyway (baribir rahmat)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shop-talk-e6", kind: "order", instr: ORDER_Q,
          words: ["Have", "you", "got", "any", "batteries"], extra: ["a"],
          tr: { ru: "У вас есть батарейки?", uz: "Sizda batareyka bormi?" },
          hint: { en: "batteries is plural: any, not a.", ru: "batteries — мн. число: any, а не a.", uz: "batteries — ko‘plik: a emas, any." },
          why: { en: "Have you got any batteries? — any + plural in a question.", ru: "Have you got any batteries? — any + мн. число в вопросе.", uz: "Have you got any batteries? — savolda any + ko‘plik." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shop-talk-e7", kind: "order", instr: ORDER_Q,
          words: ["How", "much", "are", "these", "shoes"], extra: ["is"],
          tr: { ru: "Сколько стоят эти туфли?", uz: "Bu tuflilar necha pul?" },
          hint: { en: "shoes is plural.", ru: "shoes — мн. число.", uz: "shoes — ko‘plik." },
          why: { en: "Plural → are: How much are these shoes?", ru: "Мн. число → are: How much are these shoes?", uz: "Ko‘plik → are: How much are these shoes?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shop-talk-e8", kind: "fix", instr: FIX,
          sentence: "Can I pay with card?", at: 3, answer: ["by"],
          hint: { en: "pay ___ card.", ru: "pay ___ card.", uz: "pay ___ card." },
          why: { en: "We say pay by card: Can I pay by card?", ru: "Говорят pay by card: Can I pay by card?", uz: "pay by card deyiladi: Can I pay by card?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shop-talk-e9", kind: "fix", instr: FIX,
          sentence: "I take it, thank you.", at: 0, answer: ["I'll"],
          hint: { en: "You decide now. The first word needs 'll.", ru: "Вы решаете сейчас. К первому слову нужно добавить 'll.", uz: "Hozir qaror qilyapsiz. Birinchi so‘zga 'll qo‘shish kerak." },
          why: { en: "A decision in the shop → I'll take it, thank you.", ru: "Решение в магазине → I'll take it, thank you.", uz: "Do‘kondagi qaror → I'll take it, thank you." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shop-talk-e10", kind: "mc", instr: CHOOSE,
          prompt: "The shop assistant asks “Anything else?”. You don't need anything more. You say:",
          options: ["No, that's all, thanks.", "Yes, I'll take it.", "Here's your change."], answer: 0,
          wrong: {
            2: { en: "The shop assistant says this, not the customer.", ru: "Это говорит продавец, а не покупатель.", uz: "Buni sotuvchi aytadi, xaridor emas." },
          },
          hint: { en: "You want nothing more.", ru: "Вам больше ничего не нужно.", uz: "Sizga boshqa narsa kerak emas." },
          why: { en: "No, that's all, thanks. = I don't need anything more.", ru: "No, that's all, thanks. — Больше ничего, спасибо.", uz: "No, that's all, thanks. — Boshqa hech narsa kerak emas, rahmat." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shop-talk-e11", kind: "mc", instr: CHOOSE,
          prompt: "You like the bag and you want to buy it. You say:",
          options: ["I'll take it.", "I'll leave it.", "I am take it."], answer: 0,
          wrong: {
            1: { en: "I'll leave it = I don't want to buy it.", ru: "I'll leave it — не возьму.", uz: "I'll leave it — olmayman." },
            2: { en: "No am here: I'll take it.", ru: "am здесь не нужно: I'll take it.", uz: "Bu yerda am kerak emas: I'll take it." },
          },
          hint: { en: "I + 'll + take.", ru: "I + 'll + take.", uz: "I + 'll + take." },
          why: { en: "I'll take it. = I decide to buy it.", ru: "I'll take it. — Беру.", uz: "I'll take it. — Olaman." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shop-talk-e12", kind: "listen", instr: LISTEN,
          say: "Sorry, we haven't got any small bags, but we've got some big ones.",
          prompt: "What has the shop got?",
          options: ["small bags", "big bags", "no bags"], answer: 1,
          hint: { en: "haven't got any small… but we've got some big…", ru: "haven't got any small… but we've got some big…", uz: "haven't got any small… but we've got some big…" },
          why: { en: "They haven't got small bags, but they've got some big ones.", ru: "Маленьких сумок нет, но есть большие.", uz: "Kichik sumkalar yo‘q, lekin kattalari bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shop-talk-e13", kind: "listen", instr: LISTEN,
          say: "That's twenty-four thousand sum. Cash or card?",
          prompt: "How much is it?",
          options: ["14,000 sum", "24,000 sum", "42,000 sum"], answer: 1,
          hint: { en: "twenty = 20.", ru: "twenty = 20.", uz: "twenty = 20." },
          why: { en: "twenty-four thousand = 24,000 sum.", ru: "twenty-four thousand = 24 000 сумов.", uz: "twenty-four thousand = 24 000 so‘m." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shop-talk-e14", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which requests are polite and correct?",
          options: ["Can I have a bottle of water, please?", "Excuse me, have you got any milk?", "Give me milk.", "I'd like some bread, please.", "You give me bag."],
          answer: [0, 1, 3],
          hint: { en: "Polite: Can I have…? / Excuse me… / I'd like….", ru: "Вежливо: Can I have…? / Excuse me… / I'd like….", uz: "Xushmuomala: Can I have…? / Excuse me… / I'd like…." },
          why: { en: "Can I have…, Excuse me, have you got…? and I'd like… are polite. Give me… and You give me… sound rude.", ru: "Can I have…, Excuse me, have you got…? и I'd like… — вежливо. Give me… и You give me… звучат грубо.", uz: "Can I have…, Excuse me, have you got…? va I'd like… — xushmuomala. Give me… va You give me… qo‘pol eshitiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shop-talk-e15", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "You gave me 20,000 sum. The bread is 14,000. Here's your ___ — six thousand sum.",
          answer: ["change"],
          tr: { ru: "Вы дали мне 20 000 сумов. Хлеб стоит 14 000. Вот ваша сдача — шесть тысяч сумов.", uz: "Siz menga 20 000 so‘m berdingiz. Non 14 000. Mana qaytimingiz — olti ming so‘m." },
          hint: { en: "The money you get back.", ru: "Деньги, которые возвращают.", uz: "Qaytariladigan pul." },
          why: { en: "Money back = change: Here's your change.", ru: "Возвращённые деньги — change: Here's your change.", uz: "Qaytarilgan pul — change: Here's your change." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shop-talk-e16", kind: "dict", instr: DICT,
          say: "Can I pay by card?",
          answer: ["Can I pay by card?"],
          hint: { en: "Five words. A question.", ru: "Пять слов. Вопрос.", uz: "Beshta so‘z. Savol." },
          why: { en: "Can I pay by card? — by, not with.", ru: "Can I pay by card? — by, а не with.", uz: "Can I pay by card? — with emas, by." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-shop-talk-e17", kind: "listen", instr: LISTEN,
          say: "Excuse me, how much are these batteries? — They're five thousand sum each.",
          prompt: "How much is one battery?",
          options: ["5,000 sum", "15,000 sum", "50,000 sum"], answer: 0,
          hint: { en: "each = for one.", ru: "each — за одну штуку.", uz: "each — bittasi uchun." },
          why: { en: "five thousand sum each = 5,000 sum for one battery.", ru: "five thousand sum each — 5 000 сумов за штуку.", uz: "five thousand sum each — bittasi 5 000 so‘m." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you are the customer (B). Play the shop assistant's lines, then say B's lines aloud. Then do it again and ask for something different.",
          ru: "Ролевая игра: вы — покупатель (B). Включите реплики продавца, затем произнесите реплики B вслух. Потом повторите и попросите что-нибудь другое.",
          uz: "Rolli o‘yin: siz xaridorsiz (B). Sotuvchining gaplarini ijro eting, so‘ng B ning gaplarini ovoz chiqarib ayting. Keyin yana takrorlang va boshqa narsa so‘rang.",
        },
        lines: [
          { who: "A", voice: "f", text: "Hello! Can I help you?", tr: { ru: "Здравствуйте! Вам помочь?", uz: "Assalomu alaykum! Yordam kerakmi?" } },
          { who: "B", voice: "m", text: "Excuse me, have you got any notebooks?", tr: { ru: "Извините, у вас есть тетради?", uz: "Kechirasiz, sizda daftar bormi?" } },
          { who: "A", voice: "f", text: "Yes, here you are.", tr: { ru: "Да, вот, пожалуйста.", uz: "Ha, mana." } },
          { who: "B", voice: "m", text: "How much are they?", tr: { ru: "Сколько они стоят?", uz: "Ular necha pul?" } },
          { who: "A", voice: "f", text: "Six thousand sum each.", tr: { ru: "Шесть тысяч сумов за штуку.", uz: "Bittasi olti ming so‘m." } },
          { who: "B", voice: "m", text: "I'll take two, please. Can I pay by card?", tr: { ru: "Возьму две, пожалуйста. Можно картой?", uz: "Ikkitasini olaman. Karta bilan to‘lasam bo‘ladimi?" } },
          { who: "A", voice: "f", text: "Of course. Here's your receipt.", tr: { ru: "Конечно. Вот ваш чек.", uz: "Albatta. Mana chekingiz." } },
          { who: "B", voice: "m", text: "Thank you. Goodbye!", tr: { ru: "Спасибо. До свидания!", uz: "Rahmat. Xayr!" } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Write a short dialogue in a shop (6–8 lines). The customer asks for something, asks the price, decides to buy it and pays.",
          ru: "Напишите короткий диалог в магазине (6–8 реплик). Покупатель просит товар, спрашивает цену, решает купить и платит.",
          uz: "Do‘konda qisqa dialog yozing (6–8 ta gap). Xaridor biror narsa so‘raydi, narxini so‘raydi, sotib olishga qaror qiladi va to‘laydi.",
        },
        tips: [
          { en: "Start with Excuse me, have you got…?", ru: "Начните с Excuse me, have you got…?", uz: "Excuse me, have you got…? bilan boshlang." },
          { en: "How much is (one) / How much are (plural)?", ru: "How much is (один) / How much are (мн. число)?", uz: "How much is (bitta) / How much are (ko‘plik)?" },
          { en: "Finish with I'll take it and pay by card / in cash.", ru: "Закончите фразой I'll take it и pay by card / in cash.", uz: "I'll take it va pay by card / in cash bilan tugating." },
        ],
        model: "Customer: Excuse me, have you got any green tea? Assistant: Yes, here you are. Customer: How much is it? Assistant: It's twenty thousand sum. Customer: I'll take it. Can I pay by card? Assistant: Of course. Anything else? Customer: No, that's all, thanks.",
        modelTr: {
          ru: "Покупатель: Извините, у вас есть зелёный чай? Продавец: Да, вот, пожалуйста. Покупатель: Сколько он стоит? Продавец: Двадцать тысяч сумов. Покупатель: Беру. Можно картой? Продавец: Конечно. Что-нибудь ещё? Покупатель: Нет, это всё, спасибо.",
          uz: "Xaridor: Kechirasiz, sizda ko‘k choy bormi? Sotuvchi: Ha, mana. Xaridor: Necha pul? Sotuvchi: Yigirma ming so‘m. Xaridor: Olaman. Karta bilan to‘lasam bo‘ladimi? Sotuvchi: Albatta. Yana biror narsa? Xaridor: Yo‘q, shu xolos, rahmat.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-shop-talk-q1", kind: "mc", instr: CHOOSE,
        prompt: "How much ___ these apples?",
        options: ["is", "are", "be"], answer: 1,
        hint: { en: "apples — plural.", ru: "apples — мн. число.", uz: "apples — ko‘plik." },
        why: { en: "Plural → How much are these apples?", ru: "Мн. число → How much are these apples?", uz: "Ko‘plik → How much are these apples?" },
      },
      {
        id: "a1-shop-talk-q2", kind: "fill",
        instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
        prompt: "I haven't got a card. I'll pay ___ cash.",
        answer: ["in"],
        tr: { ru: "У меня нет карты. Я заплачу наличными.", uz: "Menda karta yo‘q. Naqd pul bilan to‘layman." },
        hint: { en: "by card, but ___ cash.", ru: "by card, но ___ cash.", uz: "by card, lekin ___ cash." },
        why: { en: "pay in cash · pay by card.", ru: "pay in cash · pay by card.", uz: "pay in cash · pay by card." },
      },
      {
        id: "a1-shop-talk-q3", kind: "mc",
        instr: { en: "Choose the polite request.", ru: "Выберите вежливую просьбу.", uz: "Xushmuomala iltimosni tanlang." },
        prompt: "Which is polite?",
        options: ["Give me a pen.", "Can I have a pen, please?", "I want pen."], answer: 1,
        hint: { en: "Can I have…, please?", ru: "Can I have…, please?", uz: "Can I have…, please?" },
        why: { en: "Can I have a pen, please? is polite. Give me… sounds rude.", ru: "Can I have a pen, please? — вежливо. Give me… звучит грубо.", uz: "Can I have a pen, please? — xushmuomala. Give me… qo‘pol eshitiladi." },
      },
      {
        id: "a1-shop-talk-q4", kind: "fix", instr: FIX,
        sentence: "Have you got a milk?", at: 3, answer: ["any"],
        hint: { en: "milk is uncountable.", ru: "milk — неисчисляемое.", uz: "milk sanalmaydi." },
        why: { en: "Uncountable noun in a question → any: Have you got any milk?", ru: "Неисчисляемое в вопросе → any: Have you got any milk?", uz: "Savoldagi sanalmaydigan ot → any: Have you got any milk?" },
      },
      {
        id: "a1-shop-talk-q5", kind: "order", instr: ORDER_Q,
        words: ["How", "much", "is", "this", "notebook"], extra: ["are"],
        tr: { ru: "Сколько стоит эта тетрадь?", uz: "Bu daftar necha pul?" },
        hint: { en: "One notebook → is.", ru: "Одна тетрадь → is.", uz: "Bitta daftar → is." },
        why: { en: "Singular → How much is this notebook?", ru: "Ед. число → How much is this notebook?", uz: "Birlik → How much is this notebook?" },
      },
    ],
  },
  {
    id: "a1-prices-listen", level: "a1", unit: "a1-u5", title: "Listening: prices and numbers",
    mins: 15, skills: ["listening", "vocabulary", "pronunciation"],
    goal: {
      en: "You will be able to catch prices, quantities and totals when you listen in shops and markets, hear the difference between 13 and 30, and understand prices like $4.75 and 2.5 kilos.",
      ru: "Вы научитесь на слух понимать цены, количество и итоговые суммы в магазинах и на рынках, различать 13 и 30 и понимать цены вроде $4.75 и 2.5 кило.",
      uz: "Siz do‘kon va bozorlarda narxlar, miqdor va umumiy summani eshitib tushunishni, 13 bilan 30 ni farqlashni hamda $4.75 va 2.5 kilo kabi sonlarni tushunishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How to listen for numbers", ru: "Как слушать числа", uz: "Sonlarni qanday tinglash kerak" },
        body: {
          en: "In a shop or a market, people speak fast, but you only need the important numbers. Before you listen, read the question: do you need a price, a quantity (how many kilos, how many bottles) or the total? While you listen, write the numbers down at once, as digits. Listen for the words after the number too: a kilo, each, a bottle, altogether. Don't worry about the words you don't know.",
          ru: "В магазине или на рынке говорят быстро, но вам нужны только важные числа. Перед прослушиванием прочитайте вопрос: что нужно — цена, количество (сколько килограммов, сколько бутылок) или итоговая сумма? Во время прослушивания сразу записывайте числа цифрами. Слушайте и слова после числа: a kilo (за килограмм), each (за штуку), a bottle (за бутылку), altogether (всего). Не волнуйтесь из-за незнакомых слов.",
          uz: "Do‘kon yoki bozorda tez gapirishadi, lekin sizga faqat muhim sonlar kerak. Tinglashdan oldin savolni o‘qing: narx kerakmi, miqdor (necha kilo, necha shisha) yoki umumiy summa? Tinglayotganda sonlarni darhol raqam bilan yozib oling. Sondan keyingi so‘zlarni ham tinglang: a kilo (kilosi), each (donasi), a bottle (bir shishasi), altogether (hammasi bo‘lib). Notanish so‘zlar uchun xavotir olmang.",
        },
        rules: [
          { en: "Before: read the question — a price? how many? the total?", ru: "До: прочитайте вопрос — цена? сколько штук? итог?", uz: "Oldin: savolni o‘qing — narxmi? nechta? jami?" },
          { en: "While: write numbers fast, as digits: 14,000 · $2.50.", ru: "Во время: быстро записывайте числа цифрами: 14,000 · $2.50.", uz: "Tinglayotganda: sonlarni tez, raqam bilan yozing: 14,000 · $2.50." },
          { en: "Key words: each = for one · a kilo · a bottle · altogether = the total.", ru: "Ключевые слова: each — за штуку · a kilo — за кило · a bottle — за бутылку · altogether — всего.", uz: "Kalit so‘zlar: each — donasi · a kilo — kilosi · a bottle — bir shishasi · altogether — hammasi bo‘lib." },
        ],
        pattern: "read the question → listen for the number → listen for the word after it",
      },
      {
        t: "explain",
        head: { en: "13 or 30? Decimals and big numbers", ru: "13 или 30? Десятичные и большие числа", uz: "13 mi yoki 30? O‘nli kasrlar va katta sonlar" },
        body: {
          en: "The numbers 13–19 and 30–90 sound similar. Listen for the stress: thirTEEN has a strong, long ending (-teen /tiːn/). THIRty has a strong beginning and a short ending (-ty /ti/). For decimals, English says point: 2.5 = two point five. With dollars and pounds, the small part comes after: $4.75 = four dollars seventy-five, or just four seventy-five. In British English we say and after hundred: 350 = three hundred and fifty.",
          ru: "Числа 13–19 и 30–90 звучат похоже. Слушайте ударение: в thirTEEN ударное долгое окончание (-teen /tiːn/). В THIRty ударение в начале, а окончание короткое (-ty /ti/). В десятичных дробях по-английски говорят point (точка): 2.5 = two point five. С долларами и фунтами мелкая часть идёт после: $4.75 = four dollars seventy-five или просто four seventy-five. В британском английском после hundred говорят and: 350 = three hundred and fifty.",
          uz: "13–19 va 30–90 sonlari bir-biriga o‘xshab eshitiladi. Urg‘uga quloq soling: thirTEEN da oxiri urg‘uli va cho‘ziq (-teen /tiːn/). THIRty da urg‘u boshida, oxiri qisqa (-ty /ti/). O‘nli kasrlarda inglizlar point (nuqta) deydi: 2.5 = two point five. Dollar va funtda kichik qismi keyin aytiladi: $4.75 = four dollars seventy-five yoki shunchaki four seventy-five. Britaniya inglizchasida hundred dan keyin and aytiladi: 350 = three hundred and fifty.",
        },
        rules: [
          { en: "13 thirTEEN – 30 THIRty · 14 fourTEEN – 40 FORty · 15 fifTEEN – 50 FIFty", ru: "13 thirTEEN – 30 THIRty · 14 fourTEEN – 40 FORty · 15 fifTEEN – 50 FIFty", uz: "13 thirTEEN – 30 THIRty · 14 fourTEEN – 40 FORty · 15 fifTEEN – 50 FIFty" },
          { en: "2.5 = two point five (NOT two comma five)", ru: "2.5 = two point five (НЕ two comma five)", uz: "2.5 = two point five (two comma five — XATO)" },
          { en: "$4.75 = four dollars seventy-five · £1.20 = one pound twenty", ru: "$4.75 = four dollars seventy-five · £1.20 = one pound twenty", uz: "$4.75 = four dollars seventy-five · £1.20 = one pound twenty" },
          { en: "350 = three hundred and fifty · 25,000 = twenty-five thousand", ru: "350 = three hundred and fifty · 25,000 = twenty-five thousand", uz: "350 = three hundred and fifty · 25,000 = twenty-five thousand" },
        ],
        pattern: "-TEEN = long and strong · -ty = short",
      },
      {
        t: "examples",
        items: [
          {
            en: "Thirteen thousand sum, please.", tr: { ru: "Тринадцать тысяч сумов, пожалуйста.", uz: "O‘n uch ming so‘m bo‘ladi." }, hl: "Thirteen",
            note: { en: "thirTEEN: stress on the end.", ru: "thirTEEN: ударение на конце.", uz: "thirTEEN: urg‘u oxirida." },
          },
          {
            en: "Thirty thousand sum, please.", tr: { ru: "Тридцать тысяч сумов, пожалуйста.", uz: "O‘ttiz ming so‘m bo‘ladi." }, hl: "Thirty",
            note: { en: "THIRty: stress at the start, short -ty.", ru: "THIRty: ударение в начале, короткое -ty.", uz: "THIRty: urg‘u boshida, qisqa -ty." },
          },
          { en: "The melons are fifteen thousand sum each.", tr: { ru: "Дыни по пятнадцать тысяч сумов за штуку.", uz: "Qovunlarning donasi o‘n besh ming so‘m." }, hl: "each" },
          { en: "Two kilos of potatoes, please.", tr: { ru: "Два килограмма картошки, пожалуйста.", uz: "Ikki kilo kartoshka bering." }, hl: "Two kilos" },
          { en: "It's four dollars seventy-five.", tr: { ru: "Четыре доллара семьдесят пять центов.", uz: "To‘rt dollar yetmish besh sent." }, hl: "four dollars seventy-five" },
          { en: "The coffee is two pounds forty.", tr: { ru: "Кофе стоит два фунта сорок пенсов.", uz: "Kofe ikki funt qirq pens turadi." }, hl: "two pounds forty" },
          { en: "That's sixty-two thousand sum altogether.", tr: { ru: "Всего шестьдесят две тысячи сумов.", uz: "Hammasi bo‘lib oltmish ikki ming so‘m." }, hl: "altogether" },
          { en: "Water is on special offer: two bottles for one dollar.", tr: { ru: "На воду спецпредложение: две бутылки за доллар.", uz: "Suvga maxsus taklif: ikki shishasi bir dollar." }, hl: "special offer" },
          { en: "Today everything is twenty percent cheaper.", tr: { ru: "Сегодня всё на двадцать процентов дешевле.", uz: "Bugun hamma narsa yigirma foiz arzonroq." }, hl: "twenty percent" },
          {
            en: "The market is two point five kilometres from here.", tr: { ru: "Рынок в двух с половиной километрах отсюда.", uz: "Bozor bu yerdan ikki yarim kilometr uzoqlikda." }, hl: "two point five",
            note: { en: "2.5 = two point five. English uses a point, not a comma.", ru: "2.5 = two point five. В английском точка, а не запятая.", uz: "2.5 = two point five. Ingliz tilida vergul emas, nuqta." },
          },
          { en: "A ticket is three hundred and fifty rubles.", tr: { ru: "Билет стоит триста пятьдесят рублей.", uz: "Chipta uch yuz ellik rubl turadi." }, hl: "three hundred and fifty" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "thirteen", ipa: "/ˌθɜːˈtiːn/", pos: "number", def: { en: "13 — stress on -teen", ru: "13 — ударение на -teen", uz: "13 — urg‘u -teen da" }, tr: { ru: "тринадцать", uz: "o‘n uch" }, ex: "The pens are thirteen thousand sum.", exTr: { ru: "Ручки стоят тринадцать тысяч сумов.", uz: "Ruchkalar o‘n uch ming so‘m turadi." } },
          { w: "thirty", ipa: "/ˈθɜː.ti/", pos: "number", def: { en: "30 — stress on thir-", ru: "30 — ударение на thir-", uz: "30 — urg‘u thir- da" }, tr: { ru: "тридцать", uz: "o‘ttiz" }, ex: "It's thirty thousand sum.", exTr: { ru: "Это тридцать тысяч сумов.", uz: "Bu o‘ttiz ming so‘m." } },
          { w: "fifteen", ipa: "/ˌfɪfˈtiːn/", pos: "number", def: { en: "15 — stress on -teen", ru: "15 — ударение на -teen", uz: "15 — urg‘u -teen da" }, tr: { ru: "пятнадцать", uz: "o‘n besh" }, ex: "I've got fifteen dollars.", exTr: { ru: "У меня пятнадцать долларов.", uz: "Menda o‘n besh dollar bor." } },
          { w: "fifty", ipa: "/ˈfɪf.ti/", pos: "number", def: { en: "50 — stress on fif-", ru: "50 — ударение на fif-", uz: "50 — urg‘u fif- da" }, tr: { ru: "пятьдесят", uz: "ellik" }, ex: "This jacket is fifty pounds.", exTr: { ru: "Эта куртка стоит пятьдесят фунтов.", uz: "Bu kurtka ellik funt." } },
          { w: "hundred", ipa: "/ˈhʌn.drəd/", pos: "number", def: { en: "100; no -s after a number: two hundred", ru: "100; после числа без -s: two hundred", uz: "100; sondan keyin -s yo‘q: two hundred" }, tr: { ru: "сто", uz: "yuz" }, ex: "It's five hundred rubles.", exTr: { ru: "Это пятьсот рублей.", uz: "Bu besh yuz rubl." } },
          { w: "point", ipa: "/pɔɪnt/", pos: "noun", def: { en: "the dot in a number like 2.5", ru: "точка в числе, например 2.5", uz: "2.5 kabi sondagi nuqta" }, tr: { ru: "точка (в числе)", uz: "nuqta (sonda)" }, ex: "One point five kilos of rice, please.", exTr: { ru: "Полтора килограмма риса, пожалуйста.", uz: "Bir yarim kilo guruch bering." } },
          { w: "each", ipa: "/iːtʃ/", pos: "adverb", def: { en: "for one thing", ru: "за одну штуку, каждый", uz: "har biri, donasi" }, tr: { ru: "за штуку", uz: "donasi" }, ex: "The pens are two thousand sum each.", exTr: { ru: "Ручки по две тысячи сумов за штуку.", uz: "Ruchkalarning donasi ikki ming so‘m." } },
          { w: "altogether", ipa: "/ˌɔːl.təˈɡeð.ə/", pos: "adverb", def: { en: "in total; all the prices added together", ru: "всего, в сумме", uz: "hammasi bo‘lib, jami" }, tr: { ru: "всего", uz: "jami" }, ex: "That's ten dollars altogether.", exTr: { ru: "Всего десять долларов.", uz: "Hammasi bo‘lib o‘n dollar." } },
          { w: "special offer", ipa: "/ˌspeʃ.əl ˈɒf.ə/", pos: "noun", def: { en: "a low price for a short time", ru: "низкая цена на короткое время — спецпредложение, акция", uz: "qisqa muddatli past narx — aksiya" }, tr: { ru: "спецпредложение, акция", uz: "maxsus taklif, aksiya" }, ex: "Juice is on special offer this week.", exTr: { ru: "На этой неделе на сок акция.", uz: "Bu hafta sharbatga aksiya." } },
          { w: "percent", ipa: "/pəˈsent/", pos: "noun", def: { en: "% — a part of 100", ru: "% — часть от ста", uz: "% — yuzdan bir qism" }, tr: { ru: "процент", uz: "foiz" }, ex: "There's a thirty percent discount.", exTr: { ru: "Скидка тридцать процентов.", uz: "O‘ttiz foiz chegirma bor." } },
          { w: "pound", ipa: "/paʊnd/", pos: "noun", def: { en: "£ — the money of Britain; 1 pound = 100 pence", ru: "£ — фунт, деньги Великобритании; 1 фунт = 100 пенсов", uz: "£ — funt, Britaniya puli; 1 funt = 100 pens" }, tr: { ru: "фунт", uz: "funt" }, ex: "A coffee in London is three pounds.", exTr: { ru: "Кофе в Лондоне стоит три фунта.", uz: "Londonda kofe uch funt turadi." } },
          { w: "dollar", ipa: "/ˈdɒl.ə/", pos: "noun", def: { en: "$ — the money of the USA; 1 dollar = 100 cents", ru: "$ — доллар, деньги США; 1 доллар = 100 центов", uz: "$ — dollar, AQSh puli; 1 dollar = 100 sent" }, tr: { ru: "доллар", uz: "dollar" }, ex: "The book is ten dollars.", exTr: { ru: "Книга стоит десять долларов.", uz: "Kitob o‘n dollar." } },
          { w: "pence", ipa: "/pens/", pos: "noun (plural)", def: { en: "small British money; 100 pence = £1", ru: "пенсы — мелкие британские деньги; 100 пенсов = £1", uz: "pens — Britaniyaning mayda puli; 100 pens = £1" }, tr: { ru: "пенсы", uz: "pens" }, ex: "It's ninety-nine pence.", exTr: { ru: "Это девяносто девять пенсов.", uz: "Bu to‘qson to‘qqiz pens." } },
        ],
      },
      {
        t: "listen", title: "Four shopping scenes",
        intro: {
          en: "You will hear four short scenes: at Chorsu Bazaar in Tashkent, a supermarket announcement, a café in London and a shop in Moscow. Listen for prices and quantities and write the numbers down.",
          ru: "Вы услышите четыре короткие сцены: на базаре Чорсу в Ташкенте, объявление в супермаркете, кафе в Лондоне и магазин в Москве. Слушайте цены и количество и записывайте числа.",
          uz: "Siz to‘rtta qisqa sahnani eshitasiz: Toshkentdagi Chorsu bozorida, supermarketdagi e’lon, Londondagi kafe va Moskvadagi do‘kon. Narxlar va miqdorlarni tinglang va sonlarni yozib oling.",
        },
        lines: [
          { who: "Madina", voice: "f", text: "Excuse me, how much are the tomatoes?", tr: { ru: "Извините, сколько стоят помидоры?", uz: "Kechirasiz, pomidor necha pul?" } },
          { who: "Seller", voice: "m", text: "Fourteen thousand sum a kilo.", tr: { ru: "Четырнадцать тысяч сумов за килограмм.", uz: "Kilosi o‘n to‘rt ming so‘m." } },
          { who: "Madina", voice: "f", text: "Two kilos, please. And how much are the red apples?", tr: { ru: "Два килограмма, пожалуйста. А сколько стоят красные яблоки?", uz: "Ikki kilo bering. Qizil olmalar-chi, necha pul?" } },
          { who: "Seller", voice: "m", text: "Eighteen thousand a kilo.", tr: { ru: "Восемнадцать тысяч за килограмм.", uz: "Kilosi o‘n sakkiz ming." } },
          { who: "Madina", voice: "f", text: "One kilo of apples, then.", tr: { ru: "Тогда килограмм яблок.", uz: "Unda bir kilo olma bering." } },
          { who: "Seller", voice: "m", text: "So that's forty-six thousand sum altogether.", tr: { ru: "Итого сорок шесть тысяч сумов.", uz: "Hammasi bo‘lib qirq olti ming so‘m." } },
          { who: "Announcer", voice: "f2", text: "Good afternoon, shoppers! Today's special offer: orange juice is only two dollars fifty a bottle.", tr: { ru: "Добрый день, уважаемые покупатели! Сегодняшнее спецпредложение: апельсиновый сок всего два доллара пятьдесят центов за бутылку.", uz: "Xayrli kun, aziz xaridorlar! Bugungi maxsus taklif: apelsin sharbati bir shishasi atigi ikki dollar ellik sent." } },
          { who: "Announcer", voice: "f2", text: "And all bread is thirty percent cheaper until six o'clock.", tr: { ru: "А весь хлеб на тридцать процентов дешевле до шести часов.", uz: "Barcha nonlar esa soat oltigacha o‘ttiz foiz arzonroq." } },
          { who: "Tom", voice: "m2", text: "Hi. Can I have three croissants, please?", tr: { ru: "Здравствуйте. Можно мне три круассана?", uz: "Salom. Menga uchta kruassan bering, iltimos." } },
          { who: "Assistant", voice: "f", text: "Sure. They're one pound twenty each, so that's three pounds sixty.", tr: { ru: "Конечно. Они по фунту двадцать, значит, с вас три фунта шестьдесят.", uz: "Albatta. Donasi bir funt yigirma pens, demak, uch funt oltmish pens bo‘ladi." } },
          { who: "Tom", voice: "m2", text: "Here's five pounds.", tr: { ru: "Вот пять фунтов.", uz: "Mana besh funt." } },
          { who: "Assistant", voice: "f", text: "Thank you. And here's one pound forty change.", tr: { ru: "Спасибо. И вот ваша сдача — фунт сорок.", uz: "Rahmat. Mana bir funt qirq pens qaytim." } },
          { who: "Olga", voice: "f2", text: "Excuse me, how much is this scarf?", tr: { ru: "Извините, сколько стоит этот шарф?", uz: "Kechirasiz, bu sharf necha pul?" } },
          { who: "Assistant", voice: "m", text: "Seven hundred and fifty rubles. And the gloves are five hundred.", tr: { ru: "Семьсот пятьдесят рублей. А перчатки — пятьсот.", uz: "Yetti yuz ellik rubl. Qo‘lqoplar esa besh yuz." } },
          { who: "Olga", voice: "f2", text: "I'll take both. Can I pay by card?", tr: { ru: "Возьму и то, и другое. Можно картой?", uz: "Ikkalasini ham olaman. Karta bilan to‘lasam bo‘ladimi?" } },
          { who: "Assistant", voice: "m", text: "Yes, of course. That's one thousand two hundred and fifty rubles.", tr: { ru: "Да, конечно. С вас тысяча двести пятьдесят рублей.", uz: "Ha, albatta. Bir ming ikki yuz ellik rubl bo‘ladi." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "fourty", right: "forty",
            why: { en: "four has a u, but forty has no u: f-o-r-t-y.", ru: "В four есть u, а в forty — нет: f-o-r-t-y.", uz: "four da u bor, forty da esa yo‘q: f-o-r-t-y." },
          },
          {
            wrong: "It's 3,50 dollars.", right: "It's $3.50 — three dollars fifty.",
            why: { en: "English uses a point in prices, and the $ sign goes before the number (but we say dollars after it).", ru: "В английских ценах ставится точка, а знак $ пишется перед числом (но произносим dollars после).", uz: "Ingliz tilida narxda nuqta qo‘yiladi, $ belgisi sondan oldin yoziladi (lekin dollars keyin aytiladi)." },
          },
          {
            wrong: "two kilo of rice", right: "two kilos of rice",
            why: { en: "More than one kilo → kilos, with -s.", ru: "Больше одного килограмма → kilos, с -s.", uz: "Bir kilodan ko‘p → kilos, -s bilan." },
          },
          {
            wrong: "THIRteen (said like thirty)", right: "thirTEEN",
            why: { en: "Say -teen long and strong, or people hear 30. In Russian and Uzbek the stress is different, so practise this.", ru: "Произносите -teen долго и с ударением, иначе услышат 30. Это стоит потренировать.", uz: "-teen ni cho‘zib, urg‘u bilan ayting, aks holda 30 deb eshitishadi. Buni mashq qiling." },
          },
          {
            wrong: "two comma five", right: "two point five (2.5)",
            why: { en: "In English we say point for decimals, not comma.", ru: "В английском в десятичных дробях говорят point, а не comma.", uz: "Ingliz tilida o‘nli kasrlarda comma emas, point deyiladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-prices-listen-e1", kind: "listen",
          instr: { en: "Listen. Which number do you hear?", ru: "Послушайте. Какое число вы слышите?", uz: "Tinglang. Qaysi sonni eshityapsiz?" },
          say: "thirteen", prompt: "Which number?",
          options: ["13", "30"], answer: 0,
          wrong: {
            1: { en: "30 = THIRty, with a short end. You heard a long -teen.", ru: "30 = THIRty, с коротким концом. Вы слышали долгое -teen.", uz: "30 = THIRty, oxiri qisqa. Siz cho‘ziq -teen ni eshitdingiz." },
          },
          hint: { en: "Long, strong end = -teen.", ru: "Долгий ударный конец = -teen.", uz: "Cho‘ziq, urg‘uli oxir = -teen." },
          why: { en: "thirTEEN = 13.", ru: "thirTEEN = 13.", uz: "thirTEEN = 13." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prices-listen-e2", kind: "listen",
          instr: { en: "Listen. Which number do you hear?", ru: "Послушайте. Какое число вы слышите?", uz: "Tinglang. Qaysi sonni eshityapsiz?" },
          say: "It costs fifty dollars.", prompt: "How much is it?",
          options: ["$15", "$50"], answer: 1,
          wrong: {
            0: { en: "15 = fifTEEN, with a long end. You heard FIFty.", ru: "15 = fifTEEN, с долгим концом. Вы слышали FIFty.", uz: "15 = fifTEEN, oxiri cho‘ziq. Siz FIFty ni eshitdingiz." },
          },
          hint: { en: "Where is the stress: at the start or the end?", ru: "Где ударение: в начале или в конце?", uz: "Urg‘u qayerda: boshidami yoki oxirida?" },
          why: { en: "FIFty = 50: stress at the start, short -ty.", ru: "FIFty = 50: ударение в начале, короткое -ty.", uz: "FIFty = 50: urg‘u boshida, qisqa -ty." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prices-listen-e3", kind: "listen", instr: LISTEN,
          say: "That's eighteen thousand sum.", prompt: "How much is it?",
          options: ["8,000 sum", "18,000 sum", "80,000 sum"], answer: 1,
          hint: { en: "eight-een or eigh-ty?", ru: "eight-een или eigh-ty?", uz: "eight-een mi yoki eigh-ty?" },
          why: { en: "eighTEEN thousand = 18,000 sum.", ru: "eighTEEN thousand = 18 000 сумов.", uz: "eighTEEN thousand = 18 000 so‘m." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prices-listen-e4", kind: "multi",
          instr: { en: "Choose all the numbers with the stress at the END.", ru: "Выберите все числа с ударением на КОНЦЕ.", uz: "Urg‘usi OXIRIDA bo‘lgan barcha sonlarni tanlang." },
          prompt: "Stress on the last part:",
          options: ["thirteen", "thirty", "fifteen", "fifty", "nineteen"],
          answer: [0, 2, 4],
          hint: { en: "-teen numbers (13–19) have the stress at the end.", ru: "Числа на -teen (13–19) имеют ударение на конце.", uz: "-teen bilan tugaydigan sonlar (13–19) da urg‘u oxirida." },
          why: { en: "thirTEEN, fifTEEN, nineTEEN — stress on -teen. THIRty and FIFty — stress at the start.", ru: "thirTEEN, fifTEEN, nineTEEN — ударение на -teen. THIRty и FIFty — ударение в начале.", uz: "thirTEEN, fifTEEN, nineTEEN — urg‘u -teen da. THIRty va FIFty — urg‘u boshida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prices-listen-e5", kind: "listen",
          instr: { en: "Scene 1. Listen and choose the correct answer.", ru: "Сцена 1. Послушайте и выберите правильный ответ.", uz: "1-sahna. Tinglang va to‘g‘ri javobni tanlang." },
          say: "Excuse me, how much are the tomatoes? — Fourteen thousand sum a kilo.",
          prompt: "How much is one kilo of tomatoes?",
          options: ["4,000 sum", "14,000 sum", "40,000 sum"], answer: 1,
          wrong: {
            2: { en: "40 = FORty. You heard fourTEEN.", ru: "40 = FORty. Вы слышали fourTEEN.", uz: "40 = FORty. Siz fourTEEN ni eshitdingiz." },
          },
          hint: { en: "Listen for a kilo — the price is just before it.", ru: "Слушайте a kilo — цена прямо перед этим.", uz: "a kilo ni tinglang — narx undan oldin keladi." },
          why: { en: "fourteen thousand sum a kilo = 14,000 sum for one kilo.", ru: "fourteen thousand sum a kilo — 14 000 сумов за килограмм.", uz: "fourteen thousand sum a kilo — kilosi 14 000 so‘m." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prices-listen-e6", kind: "listen",
          instr: { en: "Scene 1. Listen and choose the correct answer.", ru: "Сцена 1. Послушайте и выберите правильный ответ.", uz: "1-sahna. Tinglang va to‘g‘ri javobni tanlang." },
          say: "Two kilos, please. And how much are the red apples? — Eighteen thousand a kilo.",
          prompt: "How many kilos of tomatoes does Madina buy?",
          options: ["one", "two", "three"], answer: 1,
          wrong: {
            0: { en: "One kilo is for the apples, not the tomatoes.", ru: "Один килограмм — это яблоки, а не помидоры.", uz: "Bir kilo — olma uchun, pomidor uchun emas." },
          },
          hint: { en: "Listen to the first words.", ru: "Слушайте первые слова.", uz: "Birinchi so‘zlarni tinglang." },
          why: { en: "Two kilos, please — two kilos of tomatoes.", ru: "Two kilos, please — два килограмма помидоров.", uz: "Two kilos, please — ikki kilo pomidor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prices-listen-e7", kind: "listen",
          instr: { en: "Scene 1. Listen and choose the correct answer.", ru: "Сцена 1. Послушайте и выберите правильный ответ.", uz: "1-sahna. Tinglang va to‘g‘ri javobni tanlang." },
          say: "So that's forty-six thousand sum altogether.",
          prompt: "How much does Madina pay altogether?",
          options: ["46,000 sum", "64,000 sum", "36,000 sum"], answer: 0,
          hint: { en: "Check: 2 × 14,000 + 18,000 = ?", ru: "Проверьте: 2 × 14 000 + 18 000 = ?", uz: "Tekshiring: 2 × 14 000 + 18 000 = ?" },
          why: { en: "forty-six thousand = 46,000 sum (28,000 for tomatoes + 18,000 for apples).", ru: "forty-six thousand = 46 000 сумов (28 000 за помидоры + 18 000 за яблоки).", uz: "forty-six thousand = 46 000 so‘m (pomidorga 28 000 + olmaga 18 000)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prices-listen-e8", kind: "dict", instr: DICT,
          say: "Fourteen thousand sum a kilo.",
          answer: ["Fourteen thousand sum a kilo.", "14,000 sum a kilo.", "14000 sum a kilo.", "14 000 sum a kilo."],
          hint: { en: "You can write the number in words or digits.", ru: "Число можно написать словами или цифрами.", uz: "Sonni so‘z bilan yoki raqam bilan yozish mumkin." },
          why: { en: "Fourteen thousand sum a kilo. — fourteen has the stress on -teen.", ru: "Fourteen thousand sum a kilo. — в fourteen ударение на -teen.", uz: "Fourteen thousand sum a kilo. — fourteen da urg‘u -teen da." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prices-listen-e9", kind: "listen",
          instr: { en: "Scene 2. Listen and choose the correct answer.", ru: "Сцена 2. Послушайте и выберите правильный ответ.", uz: "2-sahna. Tinglang va to‘g‘ri javobni tanlang." },
          say: "Today's special offer: orange juice is only two dollars fifty a bottle.",
          prompt: "How much is a bottle of orange juice?",
          options: ["$2.15", "$2.50", "$12.50"], answer: 1,
          hint: { en: "two dollars + the small part.", ru: "two dollars + мелкая часть.", uz: "two dollars + kichik qismi." },
          why: { en: "two dollars fifty = $2.50.", ru: "two dollars fifty = $2.50.", uz: "two dollars fifty = $2.50." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prices-listen-e10", kind: "listen",
          instr: { en: "Scene 2. Listen and choose the correct answer.", ru: "Сцена 2. Послушайте и выберите правильный ответ.", uz: "2-sahna. Tinglang va to‘g‘ri javobni tanlang." },
          say: "And all bread is thirty percent cheaper until six o'clock.",
          prompt: "How much cheaper is the bread?",
          options: ["13%", "30%", "6%"], answer: 1,
          wrong: {
            0: { en: "13 = thirTEEN. You heard THIRty.", ru: "13 = thirTEEN. Вы слышали THIRty.", uz: "13 = thirTEEN. Siz THIRty ni eshitdingiz." },
            2: { en: "six is the time — until six o'clock.", ru: "six — это время: until six o'clock.", uz: "six — bu vaqt: until six o'clock." },
          },
          hint: { en: "Listen for percent.", ru: "Слушайте слово percent.", uz: "percent so‘zini tinglang." },
          why: { en: "thirty percent = 30%. Six is the time.", ru: "thirty percent = 30%. Шесть — это время.", uz: "thirty percent = 30%. Olti — bu vaqt." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prices-listen-e11", kind: "listen",
          instr: { en: "Scene 3. Listen and choose the correct answer.", ru: "Сцена 3. Послушайте и выберите правильный ответ.", uz: "3-sahna. Tinglang va to‘g‘ri javobni tanlang." },
          say: "They're one pound twenty each, so that's three pounds sixty.",
          prompt: "How much is one croissant?",
          options: ["£1.20", "£1.02", "£3.60"], answer: 0,
          wrong: {
            2: { en: "£3.60 is for three croissants.", ru: "£3.60 — это за три круассана.", uz: "£3.60 — uchta kruassan uchun." },
          },
          hint: { en: "each = for one.", ru: "each — за одну штуку.", uz: "each — bittasi uchun." },
          why: { en: "one pound twenty each = £1.20 for one croissant.", ru: "one pound twenty each — £1.20 за один круассан.", uz: "one pound twenty each — bitta kruassan £1.20." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prices-listen-e12", kind: "listen",
          instr: { en: "Scene 3. Listen and choose the correct answer.", ru: "Сцена 3. Послушайте и выберите правильный ответ.", uz: "3-sahna. Tinglang va to‘g‘ri javobni tanlang." },
          say: "Thank you. And here's one pound forty change.",
          prompt: "How much change does Tom get?",
          options: ["£1.14", "£1.40", "£4.10"], answer: 1,
          hint: { en: "forty or fourteen? Listen to the end.", ru: "forty или fourteen? Слушайте окончание.", uz: "forty mi yoki fourteen? Oxirini tinglang." },
          why: { en: "one pound forty = £1.40 (£5 − £3.60).", ru: "one pound forty = £1.40 (£5 − £3.60).", uz: "one pound forty = £1.40 (£5 − £3.60)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prices-listen-e13", kind: "dict", instr: DICT,
          say: "That's three pounds sixty.",
          answer: ["That's three pounds sixty.", "That is three pounds sixty.", "That's £3.60.", "That is £3.60."],
          hint: { en: "Four words. You can write the price as £3.60.", ru: "Четыре слова. Цену можно записать как £3.60.", uz: "To‘rtta so‘z. Narxni £3.60 deb yozish mumkin." },
          why: { en: "That's three pounds sixty. = £3.60.", ru: "That's three pounds sixty. = £3.60.", uz: "That's three pounds sixty. = £3.60." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prices-listen-e14", kind: "listen",
          instr: { en: "Scene 4. Listen and choose the correct answer.", ru: "Сцена 4. Послушайте и выберите правильный ответ.", uz: "4-sahna. Tinglang va to‘g‘ri javobni tanlang." },
          say: "Excuse me, how much is this scarf? — Seven hundred and fifty rubles.",
          prompt: "How much is the scarf?",
          options: ["570 rubles", "750 rubles", "715 rubles"], answer: 1,
          hint: { en: "hundred comes first, then and + the rest.", ru: "Сначала hundred, потом and + остальное.", uz: "Avval hundred, keyin and + qolgani." },
          why: { en: "seven hundred and fifty = 750.", ru: "seven hundred and fifty = 750.", uz: "seven hundred and fifty = 750." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prices-listen-e15", kind: "listen",
          instr: { en: "Scene 4. Listen and choose the correct answer.", ru: "Сцена 4. Послушайте и выберите правильный ответ.", uz: "4-sahna. Tinglang va to‘g‘ri javobni tanlang." },
          say: "Yes, of course. That's one thousand two hundred and fifty rubles.",
          prompt: "How much does Olga pay?",
          options: ["1,250 rubles", "1,150 rubles", "2,250 rubles"], answer: 0,
          hint: { en: "750 + 500 = ?", ru: "750 + 500 = ?", uz: "750 + 500 = ?" },
          why: { en: "one thousand two hundred and fifty = 1,250 rubles (750 + 500).", ru: "one thousand two hundred and fifty = 1 250 рублей (750 + 500).", uz: "one thousand two hundred and fifty = 1 250 rubl (750 + 500)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prices-listen-e16", kind: "match",
          instr: { en: "Match what you hear with the number.", ru: "Соедините то, что вы слышите, с числом.", uz: "Eshitganingizni son bilan moslang." },
          pairs: [
            { en: "four dollars seventy-five", m: { en: "$4.75", ru: "$4.75", uz: "$4.75" } },
            { en: "two point five", m: { en: "2.5", ru: "2.5", uz: "2.5" } },
            { en: "fifteen thousand", m: { en: "15,000", ru: "15,000", uz: "15,000" } },
            { en: "fifty", m: { en: "50", ru: "50", uz: "50" } },
            { en: "one pound thirty", m: { en: "£1.30", ru: "£1.30", uz: "£1.30" } },
          ],
          hint: { en: "fifteen = 15, fifty = 50. point = the dot.", ru: "fifteen = 15, fifty = 50. point — точка.", uz: "fifteen = 15, fifty = 50. point — nuqta." },
          why: { en: "$4.75, 2.5, 15,000, 50, £1.30.", ru: "$4.75, 2.5, 15,000, 50, £1.30.", uz: "$4.75, 2.5, 15,000, 50, £1.30." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prices-listen-e17", kind: "fill",
          instr: { en: "Write the number in words.", ru: "Напишите число словами.", uz: "Sonni so‘z bilan yozing." },
          prompt: "40 = ___",
          answer: ["forty"],
          hint: { en: "Careful: no u!", ru: "Осторожно: без u!", uz: "Ehtiyot bo‘ling: u harfi yo‘q!" },
          why: { en: "40 = forty (four has a u, forty doesn't).", ru: "40 = forty (в four есть u, а в forty нет).", uz: "40 = forty (four da u bor, forty da yo‘q)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prices-listen-e18", kind: "dict", instr: DICT,
          say: "The apples are seventeen thousand sum a kilo.",
          answer: ["The apples are seventeen thousand sum a kilo.", "The apples are 17,000 sum a kilo.", "The apples are 17000 sum a kilo.", "The apples are 17 000 sum a kilo."],
          hint: { en: "seventeen or seventy? Listen for the stress.", ru: "seventeen или seventy? Слушайте ударение.", uz: "seventeen mi yoki seventy? Urg‘uni tinglang." },
          why: { en: "seventeen thousand = 17,000. The stress is on -teen.", ru: "seventeen thousand = 17 000. Ударение на -teen.", uz: "seventeen thousand = 17 000. Urg‘u -teen da." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Make -teen long and strong, and -ty short.",
          ru: "Послушайте и повторите. Произносите -teen долго и с ударением, а -ty — коротко.",
          uz: "Tinglang va takrorlang. -teen ni cho‘zib, urg‘u bilan, -ty ni qisqa ayting.",
        },
        lines: [
          { voice: "f", text: "Thirteen, thirty. Fourteen, forty. Fifteen, fifty.", tr: { ru: "Тринадцать, тридцать. Четырнадцать, сорок. Пятнадцать, пятьдесят.", uz: "O‘n uch, o‘ttiz. O‘n to‘rt, qirq. O‘n besh, ellik." } },
          { voice: "m", text: "The tomatoes are fourteen thousand sum a kilo.", tr: { ru: "Помидоры по четырнадцать тысяч сумов за килограмм.", uz: "Pomidorning kilosi o‘n to‘rt ming so‘m." } },
          { voice: "f2", text: "Orange juice is two dollars fifty a bottle.", tr: { ru: "Апельсиновый сок — два доллара пятьдесят за бутылку.", uz: "Apelsin sharbatining bir shishasi ikki dollar ellik sent." } },
          { voice: "m2", text: "That's three pounds sixty, please.", tr: { ru: "С вас три фунта шестьдесят.", uz: "Uch funt oltmish pens bo‘ladi." } },
          { voice: "f", text: "That's one thousand two hundred and fifty rubles.", tr: { ru: "Это тысяча двести пятьдесят рублей.", uz: "Bir ming ikki yuz ellik rubl bo‘ladi." } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Write a shopping list for a family dinner with 3–4 things. For each one, write how much you need and the price, then the total with altogether. Write the numbers in words.",
          ru: "Напишите список покупок для семейного ужина из 3–4 продуктов. Для каждого укажите, сколько нужно и сколько стоит, а затем итог со словом altogether. Пишите числа словами.",
          uz: "Oilaviy kechki ovqat uchun 3–4 ta mahsulotdan iborat xaridlar ro‘yxatini yozing. Har biri uchun qancha kerakligini va narxini, so‘ng altogether so‘zi bilan jami summani yozing. Sonlarni so‘z bilan yozing.",
        },
        tips: [
          { en: "each = for one · a kilo = for one kilo.", ru: "each — за штуку · a kilo — за килограмм.", uz: "each — donasi · a kilo — kilosi." },
          { en: "No -s on thousand and hundred after a number.", ru: "После числа thousand и hundred без -s.", uz: "Sondan keyin thousand va hundred -s olmaydi." },
        ],
        model: "I need two kilos of potatoes. They're six thousand sum a kilo, so that's twelve thousand. I need one kilo of meat for ninety thousand sum and two bottles of water for four thousand each. That's one hundred and ten thousand sum altogether.",
        modelTr: {
          ru: "Мне нужно два килограмма картошки. Она по шесть тысяч сумов за килограмм, значит, двенадцать тысяч. Мне нужен килограмм мяса за девяносто тысяч сумов и две бутылки воды по четыре тысячи. Всего сто десять тысяч сумов.",
          uz: "Menga ikki kilo kartoshka kerak. Kilosi olti ming so‘m, demak, o‘n ikki ming. Menga to‘qson ming so‘mlik bir kilo go‘sht va donasi to‘rt ming so‘mdan ikki shisha suv kerak. Hammasi bo‘lib bir yuz o‘n ming so‘m.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-prices-listen-q1", kind: "listen",
        instr: { en: "Listen. Which number do you hear?", ru: "Послушайте. Какое число вы слышите?", uz: "Tinglang. Qaysi sonni eshityapsiz?" },
        say: "fifteen", prompt: "Which number?",
        options: ["15", "50"], answer: 0,
        hint: { en: "Long, strong end?", ru: "Долгий ударный конец?", uz: "Oxiri cho‘ziq va urg‘ulimi?" },
        why: { en: "fifTEEN = 15.", ru: "fifTEEN = 15.", uz: "fifTEEN = 15." },
      },
      {
        id: "a1-prices-listen-q2", kind: "listen", instr: LISTEN,
        say: "That's four dollars seventy-five.", prompt: "How much is it?",
        options: ["$4.75", "$4.57", "$7.45"], answer: 0,
        hint: { en: "dollars first, then the small part.", ru: "Сначала доллары, потом центы.", uz: "Avval dollar, keyin sent." },
        why: { en: "four dollars seventy-five = $4.75.", ru: "four dollars seventy-five = $4.75.", uz: "four dollars seventy-five = $4.75." },
      },
      {
        id: "a1-prices-listen-q3", kind: "mc", instr: CHOOSE,
        prompt: "How do you say 2.5?",
        options: ["two point five", "two comma five", "two and five"], answer: 0,
        hint: { en: "English uses a point.", ru: "В английском — точка.", uz: "Ingliz tilida — nuqta." },
        why: { en: "2.5 = two point five.", ru: "2.5 = two point five.", uz: "2.5 = two point five." },
      },
      {
        id: "a1-prices-listen-q4", kind: "dict", instr: DICT,
        say: "The melons are forty thousand sum each.",
        answer: ["The melons are forty thousand sum each.", "The melons are 40,000 sum each.", "The melons are 40000 sum each.", "The melons are 40 000 sum each."],
        hint: { en: "forty — no u.", ru: "forty — без u.", uz: "forty — u harfisiz." },
        why: { en: "forty thousand sum each = 40,000 sum for one melon.", ru: "forty thousand sum each — 40 000 сумов за одну дыню.", uz: "forty thousand sum each — bitta qovun 40 000 so‘m." },
      },
      {
        id: "a1-prices-listen-q5", kind: "fill",
        instr: { en: "Write the number in words.", ru: "Напишите число словами.", uz: "Sonni so‘z bilan yozing." },
        prompt: "13 = ___",
        answer: ["thirteen"],
        hint: { en: "thir + teen.", ru: "thir + teen.", uz: "thir + teen." },
        why: { en: "13 = thirteen (stress on -teen).", ru: "13 = thirteen (ударение на -teen).", uz: "13 = thirteen (urg‘u -teen da)." },
      },
    ],
  },
];
