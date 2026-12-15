/* English Academy · unit a1-u6 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import type { L3 } from "../../../types";
import { CHOOSE, CHOOSE_ALL, ORDER, FIX, LISTEN, DICT } from "./shared";

const ONE_WORD: L3 = { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." };
const MATCH: L3 = { en: "Match the two parts.", ru: "Соедините пары.", uz: "Juftliklarni moslang." };
const CHOOSE_SENT: L3 = { en: "Choose the correct sentence.", ru: "Выберите правильное предложение.", uz: "To‘g‘ri gapni tanlang." };
const READ_Q: L3 = { en: "Read the text again and choose the answer.", ru: "Прочитайте текст ещё раз и выберите ответ.", uz: "Matnni yana o‘qing va javobni tanlang." };

export const LESSONS: ELesson[] = [
  {
    id: "a1-house", level: "a1", unit: "a1-u6", title: "House and furniture",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to name the parts of a home and the furniture in it, and say which floor you live on.",
      ru: "Вы сможете назвать части дома и мебель в нём, а также сказать, на каком этаже вы живёте.",
      uz: "Siz uyning qismlari va undagi mebellarni nomlay olasiz hamda nechanchi qavatda yashashingizni ayta olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Flat, house, floor", ru: "Квартира, дом, этаж", uz: "Kvartira, uy, qavat" },
        body: {
          en: "A flat is a home in a big building; Americans call it an apartment. A house is a building for one family, often with a garden. The word floor has two meanings: the part of a room you walk on, and a level of a building. To say where your flat is, use on + the + number: on the second floor. Stairs are always plural.",
          ru: "Flat — квартира в большом доме; американцы говорят apartment. House — дом для одной семьи, часто с садом (garden). У слова floor два значения: пол в комнате и этаж здания. Чтобы сказать, на каком этаже квартира, используйте on + the + порядковое число: on the second floor — на втором этаже. Stairs (лестница) — всегда во множественном числе.",
          uz: "Flat — katta binodagi kvartira; amerikaliklar apartment deydi. House — bir oila uchun uy (hovli), ko‘pincha bog‘i (garden) bo‘ladi. Floor so‘zining ikki ma’nosi bor: xonadagi pol va binoning qavati. Kvartira nechanchi qavatda ekanini aytish uchun on + the + tartib son ishlatiladi: on the second floor — ikkinchi qavatda. Stairs (zinapoya) doim ko‘plikda keladi.",
        },
        rules: [
          { en: "flat (British) = apartment (American).", ru: "flat (британский) = apartment (американский) — квартира.", uz: "flat (Britaniya) = apartment (Amerika) — kvartira." },
          { en: "I live on the third floor. (on + the + third, NOT in the three floor)", ru: "I live on the third floor. (on + the + third, НЕ in the three floor)", uz: "I live on the third floor. (on + the + third; in the three floor — XATO)" },
          { en: "In Britain the floor at street level is the ground floor; the next one up is the first floor.", ru: "В Британии этаж на уровне улицы — ground floor, а следующий над ним — first floor (наш второй).", uz: "Britaniyada ko‘cha sathidagi qavat — ground floor, undan keyingisi — first floor (bizdagi ikkinchi qavat)." },
          { en: "stairs is plural: The stairs are old.", ru: "stairs — множественное число: The stairs are old.", uz: "stairs — ko‘plik: The stairs are old." },
        ],
        pattern: "I live in a flat / a house · on the + first / second / third + floor",
      },
      {
        t: "explain",
        head: { en: "Furniture: learn words by room", ru: "Мебель: учите слова по комнатам", uz: "Mebel: so‘zlarni xonalar bo‘yicha o‘rganing" },
        body: {
          en: "A good strategy: learn furniture words together with their room. Living room: sofa, armchair, carpet, lamp. Bedroom: bed, wardrobe, mirror. Kitchen: fridge, cooker, shelf. To say what is in a room, use There is + a + one thing and There are + many things. Careful: furniture has no plural, and cooker is a thing, not a person.",
          ru: "Хорошая стратегия — учить слова мебели вместе с комнатой. Гостиная (living room): sofa, armchair, carpet, lamp. Спальня (bedroom): bed, wardrobe, mirror. Кухня (kitchen): fridge, cooker, shelf. Чтобы сказать, что есть в комнате, используйте There is + a + один предмет и There are + несколько предметов. Осторожно: у слова furniture нет множественного числа, а cooker — это плита, а не человек.",
          uz: "Yaxshi usul — mebel nomlarini xonasi bilan birga o‘rganish. Mehmonxona (living room): sofa, armchair, carpet, lamp. Yotoqxona (bedroom): bed, wardrobe, mirror. Oshxona (kitchen): fridge, cooker, shelf. Xonada nima borligini aytish uchun There is + a + bitta narsa va There are + bir nechta narsa ishlatiladi. Diqqat: furniture so‘zining ko‘pligi yo‘q, cooker esa odam emas, plita.",
        },
        rules: [
          { en: "There is a sofa. · There are two lamps.", ru: "There is a sofa. · There are two lamps.", uz: "There is a sofa. · There are two lamps." },
          { en: "furniture has no -s: new furniture (NOT furnitures).", ru: "furniture без -s: new furniture (НЕ furnitures).", uz: "furniture -s olmaydi: new furniture (furnitures — XATO)." },
          { en: "cooker = плита / plita · cook = a person who cooks.", ru: "cooker = плита · cook = повар (человек).", uz: "cooker = plita · cook = oshpaz (odam)." },
        ],
        pattern: "There is a + one thing · There are + two / three … things",
      },
      {
        t: "examples",
        items: [
          { en: "We live in a flat in Tashkent.", tr: { ru: "Мы живём в квартире в Ташкенте.", uz: "Biz Toshkentda kvartirada yashaymiz." }, hl: "a flat" },
          { en: "My grandparents have a big house with a garden.", tr: { ru: "У моих бабушки и дедушки большой дом с садом.", uz: "Buvim va bobomning bog‘li katta uyi bor." }, hl: "a garden" },
          {
            en: "Our flat is on the second floor.", tr: { ru: "Наша квартира на втором этаже.", uz: "Bizning kvartiramiz ikkinchi qavatda." }, hl: "on the second floor",
            note: { en: "on + the + second. The number becomes second, third, fourth…", ru: "on + the + second. Число становится порядковым: second, third, fourth…", uz: "on + the + second. Son tartib songa aylanadi: second, third, fourth…" },
          },
          {
            en: "The children play on the floor.", tr: { ru: "Дети играют на полу.", uz: "Bolalar polda o‘ynashadi." }, hl: "on the floor",
            note: { en: "Here floor means the part of the room you walk on.", ru: "Здесь floor — пол, а не этаж.", uz: "Bu yerda floor — qavat emas, pol." },
          },
          { en: "The stairs in our building are very old.", tr: { ru: "Лестница в нашем доме очень старая.", uz: "Binomizdagi zinapoya juda eski." }, hl: "stairs" },
          { en: "We drink tea on the balcony in summer.", tr: { ru: "Летом мы пьём чай на балконе.", uz: "Yozda biz balkonda choy ichamiz." }, hl: "on the balcony" },
          { en: "There is a big sofa and an armchair in the living room.", tr: { ru: "В гостиной большой диван и кресло.", uz: "Mehmonxonada katta divan va kreslo bor." }, hl: "sofa" },
          { en: "My clothes are in the wardrobe.", tr: { ru: "Моя одежда в шкафу.", uz: "Kiyimlarim shkafda." }, hl: "wardrobe" },
          { en: "The milk is in the fridge.", tr: { ru: "Молоко в холодильнике.", uz: "Sut muzlatgichda." }, hl: "fridge" },
          {
            en: "The kettle is on the cooker.", tr: { ru: "Чайник на плите.", uz: "Choynak plita ustida." }, hl: "cooker",
            note: { en: "cooker is a thing in the kitchen, not a person.", ru: "cooker — плита, а не повар.", uz: "cooker — plita, oshpaz emas." },
          },
          { en: "There are two lamps and a mirror in my bedroom.", tr: { ru: "В моей спальне две лампы и зеркало.", uz: "Yotoqxonamda ikkita chiroq va bitta ko‘zgu bor." }, hl: "There are two lamps" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "flat", ipa: "/flæt/", pos: "noun", def: { en: "a home on one floor of a big building (American: apartment)", ru: "жильё на одном этаже большого дома (амер. apartment)", uz: "katta binoning bir qavatidagi turar joy (Amerikada apartment)" }, tr: { ru: "квартира", uz: "kvartira" }, ex: "Their flat has three rooms.", exTr: { ru: "В их квартире три комнаты.", uz: "Ularning kvartirasi uch xonali." } },
          { w: "house", ipa: "/haʊs/", pos: "noun", def: { en: "a building where one family lives", ru: "здание, в котором живёт одна семья", uz: "bir oila yashaydigan bino" }, tr: { ru: "дом", uz: "uy, hovli" }, ex: "We have a house in Samarkand.", exTr: { ru: "У нас есть дом в Самарканде.", uz: "Samarqandda uyimiz bor." } },
          { w: "floor", ipa: "/flɔː/", pos: "noun", def: { en: "1) the part of a room you walk on; 2) a level of a building", ru: "1) пол; 2) этаж здания", uz: "1) pol; 2) binoning qavati" }, tr: { ru: "пол; этаж", uz: "pol; qavat" }, ex: "Our office is on the fifth floor.", exTr: { ru: "Наш офис на пятом этаже.", uz: "Ofisimiz beshinchi qavatda." } },
          { w: "stairs", ipa: "/steəz/", pos: "noun (plural)", def: { en: "steps that go up and down in a building", ru: "ступеньки, по которым поднимаются и спускаются в здании", uz: "binoda yuqoriga va pastga chiqiladigan zinalar" }, tr: { ru: "лестница", uz: "zinapoya" }, ex: "There is no lift, so we take the stairs.", exTr: { ru: "Лифта нет, поэтому мы идём по лестнице.", uz: "Lift yo‘q, shuning uchun zinapoyadan chiqamiz." } },
          { w: "balcony", ipa: "/ˈbæl.kə.ni/", pos: "noun", def: { en: "a small open place outside a window, above the ground", ru: "небольшая открытая площадка снаружи окна, над землёй", uz: "derazaning tashqarisidagi, yerdan baland ochiq kichik joy" }, tr: { ru: "балкон", uz: "balkon" }, ex: "There are flowers on our balcony.", exTr: { ru: "На нашем балконе цветы.", uz: "Balkonimizda gullar bor." } },
          { w: "garden", ipa: "/ˈɡɑː.dən/", pos: "noun", def: { en: "land next to a house with grass, flowers or trees", ru: "участок у дома с травой, цветами или деревьями", uz: "uy yonidagi o‘t, gul yoki daraxtli yer" }, tr: { ru: "сад", uz: "bog‘" }, ex: "My grandfather grows apples in the garden.", exTr: { ru: "Дедушка выращивает яблоки в саду.", uz: "Bobom bog‘da olma yetishtiradi." } },
          { w: "sofa", ipa: "/ˈsəʊ.fə/", pos: "noun", def: { en: "a long soft seat for two or three people", ru: "длинное мягкое сиденье для двух-трёх человек", uz: "ikki-uch kishilik uzun yumshoq o‘rindiq" }, tr: { ru: "диван", uz: "divan" }, ex: "Dad sleeps on the sofa after lunch.", exTr: { ru: "Папа спит на диване после обеда.", uz: "Dadam tushlikdan keyin divanda uxlaydi." } },
          { w: "armchair", ipa: "/ˈɑːm.tʃeə/", pos: "noun", def: { en: "a soft chair for one person, with sides for your arms", ru: "мягкий стул для одного человека с подлокотниками", uz: "bir kishilik, qo‘l qo‘yadigan joyi bor yumshoq stul" }, tr: { ru: "кресло", uz: "kreslo" }, ex: "Grandma reads in her armchair.", exTr: { ru: "Бабушка читает в своём кресле.", uz: "Buvim kreslosida o‘tirib kitob o‘qiydi." } },
          { w: "wardrobe", ipa: "/ˈwɔː.drəʊb/", pos: "noun", def: { en: "a tall cupboard for clothes", ru: "высокий шкаф для одежды", uz: "kiyim uchun baland shkaf" }, tr: { ru: "платяной шкаф", uz: "kiyim shkafi" }, ex: "Put your jacket in the wardrobe.", exTr: { ru: "Положи куртку в шкаф.", uz: "Kurtkangni shkafga qo‘y." } },
          { w: "shelf", ipa: "/ʃelf/", pos: "noun", def: { en: "a long flat board on a wall for books or things (plural: shelves)", ru: "длинная доска на стене для книг и вещей (мн. ч. shelves)", uz: "devordagi kitob yoki narsalar uchun taxta (ko‘pligi: shelves)" }, tr: { ru: "полка", uz: "tokcha, javon" }, ex: "My books are on the shelf.", exTr: { ru: "Мои книги на полке.", uz: "Kitoblarim javonda." } },
          { w: "fridge", ipa: "/frɪdʒ/", pos: "noun", def: { en: "a machine that keeps food cold", ru: "прибор, в котором еда остаётся холодной", uz: "ovqatni sovuq saqlaydigan mashina" }, tr: { ru: "холодильник", uz: "muzlatgich" }, ex: "There is some cheese in the fridge.", exTr: { ru: "В холодильнике есть сыр.", uz: "Muzlatgichda pishloq bor." } },
          { w: "cooker", ipa: "/ˈkʊk.ə/", pos: "noun", def: { en: "a machine in the kitchen for cooking food (not a person!)", ru: "плита для готовки еды (не человек!)", uz: "oshxonada ovqat pishiradigan plita (odam emas!)" }, tr: { ru: "плита", uz: "plita" }, ex: "Our cooker is new.", exTr: { ru: "У нас новая плита.", uz: "Plitamiz yangi." } },
          { w: "carpet", ipa: "/ˈkɑː.pɪt/", pos: "noun", def: { en: "a thick soft cover for the floor", ru: "толстое мягкое покрытие для пола", uz: "polga to‘shaladigan qalin yumshoq narsa" }, tr: { ru: "ковёр", uz: "gilam" }, ex: "This carpet is from Bukhara.", exTr: { ru: "Этот ковёр из Бухары.", uz: "Bu gilam Buxorodan." } },
          { w: "lamp", ipa: "/læmp/", pos: "noun", def: { en: "a thing that gives light", ru: "предмет, который даёт свет", uz: "yorug‘lik beradigan narsa" }, tr: { ru: "лампа", uz: "chiroq" }, ex: "I read with a lamp at night.", exTr: { ru: "Ночью я читаю при лампе.", uz: "Kechasi chiroq yoqib o‘qiyman." } },
          { w: "mirror", ipa: "/ˈmɪr.ə/", pos: "noun", def: { en: "glass where you can see yourself", ru: "стекло, в котором видно себя", uz: "o‘zingizni ko‘radigan oyna" }, tr: { ru: "зеркало", uz: "ko‘zgu" }, ex: "There is a mirror in the bathroom.", exTr: { ru: "В ванной есть зеркало.", uz: "Hammomda ko‘zgu bor." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Sara", voice: "f", text: "Hi, Timur! Is this your new flat?", tr: { ru: "Привет, Тимур! Это твоя новая квартира?", uz: "Salom, Temur! Bu sening yangi kvartirangmi?" } },
          { who: "Timur", voice: "m", text: "Yes, it is. We live on the fourth floor. Come in!", tr: { ru: "Да. Мы живём на четвёртом этаже. Заходи!", uz: "Ha. Biz to‘rtinchi qavatda yashaymiz. Kiraver!" } },
          { who: "Sara", voice: "f", text: "Oh, it's really nice! Is there a balcony?", tr: { ru: "О, тут очень мило! А балкон есть?", uz: "Voy, juda chiroyli ekan! Balkon bormi?" } },
          { who: "Timur", voice: "m", text: "Yes, there is. We have tea there in the evening.", tr: { ru: "Да, есть. Вечером мы пьём там чай.", uz: "Ha, bor. Kechqurun u yerda choy ichamiz." } },
          { who: "Sara", voice: "f", text: "I like your sofa. And the carpet is beautiful!", tr: { ru: "Мне нравится твой диван. А ковёр — красивый!", uz: "Divaning menga yoqdi. Gilam esa juda chiroyli!" } },
          { who: "Timur", voice: "m", text: "Thanks. The carpet is from Samarkand. It's a present from my grandmother.", tr: { ru: "Спасибо. Ковёр из Самарканда. Это подарок бабушки.", uz: "Rahmat. Gilam Samarqanddan. Bu buvimning sovg‘asi." } },
          { who: "Sara", voice: "f", text: "Is there a lift in the building?", tr: { ru: "А в доме есть лифт?", uz: "Binoda lift bormi?" } },
          { who: "Timur", voice: "m", text: "No, there isn't. We always take the stairs!", tr: { ru: "Нет. Мы всегда ходим по лестнице!", uz: "Yo‘q. Biz doim zinapoyadan chiqamiz!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "We have new furnitures.", right: "We have new furniture.",
            why: { en: "furniture is uncountable: no -s and no a. Say a piece of furniture for one thing.", ru: "furniture — неисчисляемое: без -s и без a. Один предмет — a piece of furniture.", uz: "furniture sanalmaydigan ot: -s ham, a ham olmaydi. Bitta narsa uchun a piece of furniture deyiladi." },
          },
          {
            wrong: "My mother is a very good cooker.", right: "My mother is a very good cook.",
            why: { en: "A cooker is the thing you cook on. A person who cooks is a cook.", ru: "Cooker — плита. Человек, который готовит, — cook.", uz: "Cooker — plita. Ovqat pishiradigan odam — cook." },
          },
          {
            wrong: "I live in the third floor.", right: "I live on the third floor.",
            why: { en: "With floors we use on: on the third floor.", ru: "С этажами используется on: on the third floor.", uz: "Qavatlar bilan on ishlatiladi: on the third floor." },
          },
          {
            wrong: "The stairs is very old.", right: "The stairs are very old.",
            why: { en: "stairs is plural, so the verb is are. Russian «лестница» and Uzbek “zinapoya” are singular — English is not.", ru: "stairs — множественное число, поэтому are. Русское «лестница» — единственное, английское stairs — нет.", uz: "stairs — ko‘plik, shuning uchun are. O‘zbekcha “zinapoya” birlikda, inglizcha stairs esa ko‘plikda." },
          },
          {
            wrong: "There is two lamps in my room.", right: "There are two lamps in my room.",
            why: { en: "Many things → There are.", ru: "Несколько предметов → There are.", uz: "Bir nechta narsa → There are." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-house-e1", kind: "mc", instr: CHOOSE,
          prompt: "Where do you keep milk and cheese cold?",
          options: ["in the fridge", "in the wardrobe", "on the cooker"], answer: 0,
          wrong: {
            1: { en: "A wardrobe is for clothes.", ru: "Wardrobe — шкаф для одежды.", uz: "Wardrobe — kiyim uchun shkaf." },
            2: { en: "A cooker makes food hot, not cold.", ru: "На плите еду греют, а не охлаждают.", uz: "Plitada ovqat isitiladi, sovutilmaydi." },
          },
          hint: { en: "Which machine keeps food cold?", ru: "Какой прибор сохраняет еду холодной?", uz: "Qaysi mashina ovqatni sovuq saqlaydi?" },
          why: { en: "A fridge keeps food cold: in the fridge.", ru: "Холодильник (fridge) сохраняет еду холодной: in the fridge.", uz: "Muzlatgich (fridge) ovqatni sovuq saqlaydi: in the fridge." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-house-e2", kind: "match", instr: { en: "Match the furniture with what it is for.", ru: "Соедините предмет мебели с его назначением.", uz: "Mebelni uning vazifasi bilan moslang." },
          pairs: [
            { en: "wardrobe", m: { en: "for your clothes", ru: "для одежды", uz: "kiyimlar uchun" } },
            { en: "shelf", m: { en: "for books on the wall", ru: "для книг на стене", uz: "devordagi kitoblar uchun" } },
            { en: "mirror", m: { en: "to see your face", ru: "чтобы видеть своё лицо", uz: "yuzingizni ko‘rish uchun" } },
            { en: "cooker", m: { en: "to cook food", ru: "чтобы готовить еду", uz: "ovqat pishirish uchun" } },
            { en: "lamp", m: { en: "to give light", ru: "чтобы давать свет", uz: "yorug‘lik berish uchun" } },
          ],
          hint: { en: "Think: where do you use it, and why?", ru: "Подумайте: где и зачем вы этим пользуетесь?", uz: "O‘ylang: uni qayerda va nima uchun ishlatasiz?" },
          why: { en: "wardrobe — clothes · shelf — books · mirror — your face · cooker — cooking · lamp — light.", ru: "wardrobe — одежда · shelf — книги · mirror — лицо · cooker — готовка · lamp — свет.", uz: "wardrobe — kiyim · shelf — kitob · mirror — yuz · cooker — ovqat pishirish · lamp — yorug‘lik." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-house-e3", kind: "mc", instr: CHOOSE,
          prompt: "It's a soft seat for ONE person. What is it?",
          options: ["a sofa", "an armchair", "a carpet"], answer: 1,
          wrong: {
            0: { en: "A sofa is for two or three people.", ru: "Диван — для двух-трёх человек.", uz: "Divan ikki-uch kishi uchun." },
            2: { en: "A carpet is on the floor; you don't sit on it like a chair.", ru: "Ковёр лежит на полу, это не сиденье.", uz: "Gilam polda yotadi, u o‘rindiq emas." },
          },
          hint: { en: "One person, with places for your arms.", ru: "Один человек, есть подлокотники.", uz: "Bir kishi, qo‘l qo‘yadigan joyi bor." },
          why: { en: "An armchair is for one person; a sofa is for two or three.", ru: "Кресло (armchair) — для одного, диван (sofa) — для двух-трёх.", uz: "Kreslo (armchair) — bir kishilik, divan (sofa) — ikki-uch kishilik." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-house-e4", kind: "fill", instr: ONE_WORD,
          prompt: "We live in a flat on the fifth ___.",
          answer: ["floor"],
          tr: { ru: "Мы живём в квартире на пятом этаже.", uz: "Biz beshinchi qavatdagi kvartirada yashaymiz." },
          hint: { en: "A level of a building.", ru: "Уровень здания — этаж.", uz: "Binoning qavati." },
          why: { en: "on the fifth floor — floor = a level of a building.", ru: "on the fifth floor — floor здесь значит «этаж».", uz: "on the fifth floor — bu yerda floor “qavat” degani." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-house-e5", kind: "multi", instr: { en: "Choose all the furniture.", ru: "Выберите всю мебель.", uz: "Barcha mebellarni tanlang." },
          prompt: "Which of these are furniture?",
          options: ["sofa", "wardrobe", "garden", "armchair", "balcony", "shelf"], answer: [0, 1, 3, 5],
          hint: { en: "Furniture = things you can move into a room.", ru: "Мебель — то, что можно занести в комнату.", uz: "Mebel — xonaga olib kirsa bo‘ladigan narsalar." },
          why: { en: "sofa, wardrobe, armchair and shelf are furniture. A garden and a balcony are parts of a home.", ru: "sofa, wardrobe, armchair и shelf — мебель. Garden и balcony — части дома.", uz: "sofa, wardrobe, armchair va shelf — mebel. Garden va balcony — uyning qismlari." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-house-e6", kind: "listen", instr: LISTEN,
          say: "Our flat is on the third floor, and there is a big balcony.",
          prompt: "Which floor is the flat on?",
          options: ["the second floor", "the third floor", "the fourth floor"], answer: 1,
          hint: { en: "Listen for the number word after the.", ru: "Слушайте порядковое число после the.", uz: "the dan keyingi tartib sonni tinglang." },
          why: { en: "The speaker says: on the third floor.", ru: "Говорящий говорит: on the third floor — на третьем этаже.", uz: "So‘zlovchi on the third floor deydi — uchinchi qavatda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-house-e7", kind: "fix", instr: FIX,
          sentence: "My mother is a very good cooker.", at: 6, answer: ["cook"],
          hint: { en: "Is it a person or a thing in the kitchen?", ru: "Это человек или предмет на кухне?", uz: "Bu odammi yoki oshxonadagi narsami?" },
          why: { en: "A person who cooks is a cook. A cooker is the machine.", ru: "Человек, который готовит, — cook. Cooker — плита.", uz: "Ovqat pishiradigan odam — cook. Cooker — plita." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-house-e8", kind: "fill", instr: ONE_WORD,
          prompt: "There ___ two armchairs in the living room.",
          answer: ["are"],
          tr: { ru: "В гостиной два кресла.", uz: "Mehmonxonada ikkita kreslo bor." },
          hint: { en: "two armchairs — one or many?", ru: "two armchairs — один или несколько?", uz: "two armchairs — bittami yoki ko‘pmi?" },
          why: { en: "Many things → There are two armchairs.", ru: "Несколько предметов → There are two armchairs.", uz: "Bir nechta narsa → There are two armchairs." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-house-e9", kind: "order", instr: ORDER,
          words: ["We", "live", "on", "the", "second", "floor"], extra: ["in"],
          tr: { ru: "Мы живём на втором этаже.", uz: "Biz ikkinchi qavatda yashaymiz." },
          hint: { en: "Floors take on. One word is extra.", ru: "С этажами — on. Одно слово лишнее.", uz: "Qavatlar bilan on keladi. Bitta so‘z ortiqcha." },
          why: { en: "We live on the second floor. — in is extra.", ru: "We live on the second floor. — in лишнее.", uz: "We live on the second floor. — in ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-house-e10", kind: "order", instr: ORDER,
          words: ["My", "brother", "sleeps", "on", "the", "sofa"],
          tr: { ru: "Мой брат спит на диване.", uz: "Akam divanda uxlaydi." },
          hint: { en: "Who + does what + where.", ru: "Кто + что делает + где.", uz: "Kim + nima qiladi + qayerda." },
          why: { en: "Subject + verb + place: My brother sleeps on the sofa.", ru: "Подлежащее + глагол + место: My brother sleeps on the sofa.", uz: "Ega + fe’l + joy: My brother sleeps on the sofa." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-house-e11", kind: "mc", instr: CHOOSE,
          prompt: "There is no lift. We walk up the ___.",
          options: ["stairs", "carpet", "balcony"], answer: 0,
          hint: { en: "Steps that go up in a building.", ru: "Ступеньки вверх в здании.", uz: "Binodagi yuqoriga chiqadigan zinalar." },
          why: { en: "Without a lift you take the stairs.", ru: "Без лифта поднимаются по лестнице — stairs.", uz: "Lift bo‘lmasa, zinapoyadan (stairs) chiqiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-house-e12", kind: "fill", instr: ONE_WORD,
          prompt: "We grow tomatoes and flowers in the ___ behind our house.",
          answer: ["garden"],
          tr: { ru: "Мы выращиваем помидоры и цветы в саду за домом.", uz: "Biz uyimiz orqasidagi bog‘da pomidor va gul o‘stiramiz." },
          hint: { en: "Land with plants next to a house.", ru: "Участок с растениями у дома.", uz: "Uy yonidagi o‘simlikli yer." },
          why: { en: "Plants grow in a garden.", ru: "Растения растут в саду — garden.", uz: "O‘simliklar bog‘da (garden) o‘sadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-house-e13", kind: "listen", instr: LISTEN,
          say: "My bedroom is small. There is a bed, a wardrobe and a mirror, but there isn't a carpet.",
          prompt: "What is NOT in the bedroom?",
          options: ["a wardrobe", "a mirror", "a carpet"], answer: 2,
          wrong: {
            0: { en: "Listen again: there is a wardrobe.", ru: "Послушайте ещё раз: шкаф есть.", uz: "Yana tinglang: shkaf bor." },
            1: { en: "Listen again: there is a mirror.", ru: "Послушайте ещё раз: зеркало есть.", uz: "Yana tinglang: ko‘zgu bor." },
          },
          hint: { en: "Listen for there isn't.", ru: "Слушайте there isn't.", uz: "there isn't ga quloq soling." },
          why: { en: "…but there isn't a carpet — no carpet in the room.", ru: "…but there isn't a carpet — ковра нет.", uz: "…but there isn't a carpet — gilam yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-house-e14", kind: "mc", instr: CHOOSE_SENT,
          prompt: "Which sentence is correct?",
          options: ["We have a lot of new furnitures.", "We have a lot of new furniture.", "We have a new furniture."], answer: 1,
          wrong: {
            0: { en: "furniture never takes -s.", ru: "furniture никогда не получает -s.", uz: "furniture hech qachon -s olmaydi." },
            2: { en: "furniture is uncountable — no a.", ru: "furniture — неисчисляемое, без a.", uz: "furniture sanalmaydi — a qo‘yilmaydi." },
          },
          hint: { en: "Can you count furniture with -s?", ru: "Можно ли сказать furniture с -s?", uz: "furniture ga -s qo‘shsa bo‘ladimi?" },
          why: { en: "furniture is uncountable: a lot of new furniture.", ru: "furniture — неисчисляемое: a lot of new furniture.", uz: "furniture — sanalmaydigan ot: a lot of new furniture." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-house-e15", kind: "dict", instr: DICT,
          say: "The fridge is in the kitchen.",
          answer: ["The fridge is in the kitchen."],
          hint: { en: "Six words. fridge ends with -dge.", ru: "Шесть слов. fridge пишется с -dge.", uz: "Olti so‘z. fridge -dge bilan tugaydi." },
          why: { en: "The fridge is in the kitchen. — f-r-i-d-g-e.", ru: "The fridge is in the kitchen. — пишется f-r-i-d-g-e.", uz: "The fridge is in the kitchen. — f-r-i-d-g-e deb yoziladi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat each sentence. Then say the sentences again about YOUR home.",
          ru: "Послушайте и повторите каждое предложение. Потом скажите их снова о ВАШЕМ доме.",
          uz: "Har bir gapni tinglang va takrorlang. Keyin ularni O‘Z uyingiz haqida qayta ayting.",
        },
        lines: [
          { voice: "f", text: "I live in a flat in Tashkent.", tr: { ru: "Я живу в квартире в Ташкенте.", uz: "Men Toshkentda kvartirada yashayman." } },
          { voice: "m", text: "Our flat is on the third floor.", tr: { ru: "Наша квартира на третьем этаже.", uz: "Kvartiramiz uchinchi qavatda." } },
          { voice: "f2", text: "There is a big sofa in the living room.", tr: { ru: "В гостиной большой диван.", uz: "Mehmonxonada katta divan bor." } },
          { voice: "m2", text: "There are two shelves in my bedroom.", tr: { ru: "В моей спальне две полки.", uz: "Yotoqxonamda ikkita javon bor." } },
          { voice: "f", text: "We have a small balcony.", tr: { ru: "У нас маленький балкон.", uz: "Bizning kichik balkonimiz bor." } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Describe your home in 4–5 sentences. Is it a flat or a house? Which floor is it on? Name at least four pieces of furniture and say which room they are in.",
          ru: "Опишите свой дом в 4–5 предложениях. Это квартира или дом? На каком этаже? Назовите минимум четыре предмета мебели и скажите, в какой они комнате.",
          uz: "Uyingizni 4–5 ta gapda tasvirlang. Bu kvartirami yoki hovlimi? Nechanchi qavatda? Kamida to‘rtta mebelni ayting va ular qaysi xonada ekanini yozing.",
        },
        tips: [
          { en: "on the second / third / fourth floor.", ru: "on the second / third / fourth floor.", uz: "on the second / third / fourth floor." },
          { en: "There is a + one thing; There are + many things.", ru: "There is a + один предмет; There are + несколько.", uz: "There is a + bitta narsa; There are + bir nechta narsa." },
          { en: "furniture has no -s.", ru: "furniture — без -s.", uz: "furniture -s olmaydi." },
        ],
        model: "I live in a flat in Samarkand. It is on the fourth floor, and there is a small balcony. In the living room there is a big sofa and an old carpet. There is a new fridge in the kitchen. My bedroom has a wardrobe and a mirror.",
        modelTr: {
          ru: "Я живу в квартире в Самарканде. Она на четвёртом этаже, и в ней есть маленький балкон. В гостиной большой диван и старый ковёр. На кухне новый холодильник. В моей спальне есть шкаф и зеркало.",
          uz: "Men Samarqandda kvartirada yashayman. U to‘rtinchi qavatda va kichkina balkoni bor. Mehmonxonada katta divan va eski gilam bor. Oshxonada yangi muzlatgich bor. Yotoqxonamda shkaf va ko‘zgu bor.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-house-q1", kind: "mc", instr: CHOOSE,
        prompt: "You cook food on a ___.",
        options: ["fridge", "cooker", "mirror"], answer: 1,
        hint: { en: "A machine that makes food hot.", ru: "Прибор, который нагревает еду.", uz: "Ovqatni isitadigan mashina." },
        why: { en: "You cook on a cooker. A fridge keeps food cold.", ru: "Готовят на плите (cooker). Холодильник (fridge) охлаждает.", uz: "Ovqat plitada (cooker) pishiriladi. Muzlatgich (fridge) sovutadi." },
      },
      {
        id: "a1-house-q2", kind: "fill", instr: ONE_WORD,
        prompt: "My aunt lives ___ the seventh floor.",
        answer: ["on"],
        tr: { ru: "Моя тётя живёт на седьмом этаже.", uz: "Xolam yettinchi qavatda yashaydi." },
        hint: { en: "Which preposition goes with floors?", ru: "Какой предлог с этажами?", uz: "Qavatlar bilan qaysi predlog keladi?" },
        why: { en: "on the seventh floor.", ru: "on the seventh floor — на седьмом этаже.", uz: "on the seventh floor — yettinchi qavatda." },
      },
      {
        id: "a1-house-q3", kind: "mc", instr: CHOOSE_SENT,
        prompt: "Which sentence is correct?",
        options: ["The stairs are very narrow.", "The stairs is very narrow.", "The stair are very narrow."], answer: 0,
        hint: { en: "stairs is plural.", ru: "stairs — множественное число.", uz: "stairs — ko‘plik." },
        why: { en: "stairs is plural, so: The stairs are…", ru: "stairs — множественное число: The stairs are…", uz: "stairs — ko‘plik: The stairs are…" },
      },
      {
        id: "a1-house-q4", kind: "order", instr: ORDER,
        words: ["Our", "house", "has", "a", "big", "garden"],
        tr: { ru: "У нашего дома большой сад.", uz: "Uyimizning katta bog‘i bor." },
        hint: { en: "Adjective before the noun: big garden.", ru: "Прилагательное перед существительным: big garden.", uz: "Sifat otdan oldin: big garden." },
        why: { en: "Subject + has + a + adjective + noun: Our house has a big garden.", ru: "Подлежащее + has + a + прилагательное + существительное: Our house has a big garden.", uz: "Ega + has + a + sifat + ot: Our house has a big garden." },
      },
      {
        id: "a1-house-q5", kind: "listen", instr: LISTEN,
        say: "The lamp is in the living room, next to the armchair.",
        prompt: "Which room is the lamp in?",
        options: ["the kitchen", "the living room", "the bedroom"], answer: 1,
        hint: { en: "Listen for the word room.", ru: "Слушайте слово room.", uz: "room so‘zini tinglang." },
        why: { en: "The lamp is in the living room.", ru: "Лампа в гостиной — in the living room.", uz: "Chiroq mehmonxonada — in the living room." },
      },
    ],
  },
  {
    id: "a1-prep-place", level: "a1", unit: "a1-u6", title: "Prepositions of place",
    mins: 20, skills: ["grammar", "vocabulary", "listening"],
    goal: {
      en: "You will be able to say where things are with in, on, under, next to, between, behind, in front of, opposite and near.",
      ru: "Вы сможете говорить, где находятся предметы, с помощью in, on, under, next to, between, behind, in front of, opposite и near.",
      uz: "Siz in, on, under, next to, between, behind, in front of, opposite va near yordamida narsalar qayerda ekanini ayta olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Where is it?", ru: "Где это?", uz: "U qayerda?" },
        body: {
          en: "Prepositions of place answer the question Where…? They go before a noun: in the box, on the table. in = inside something. on = on top of a surface (a table, a wall, the floor). under = below. next to = at the side, very close. near = not far, but not touching. between = in the middle of two things. behind = at the back. in front of = before the front of something. opposite = on the other side, facing it.",
          ru: "Предлоги места отвечают на вопрос Where…? (Где?). Они стоят перед существительным: in the box, on the table. in — внутри. on — на поверхности (стол, стена, пол). under — под. next to — рядом, вплотную. near — недалеко, поблизости. between — между двумя предметами. behind — позади, за. in front of — перед. opposite — напротив (лицом к лицу, на другой стороне).",
          uz: "Joy predloglari Where…? (Qayerda?) savoliga javob beradi. Ular otdan oldin keladi: in the box, on the table. in — ichida. on — ustida (stol, devor, pol yuzasida). under — ostida, tagida. next to — yonida, yonma-yon. near — yaqinida. between — ikki narsaning orasida. behind — orqasida. in front of — oldida. opposite — qarshisida (yuzma-yuz, narigi tomonda).",
        },
        rules: [
          { en: "in the fridge · in the box · in the room — inside", ru: "in the fridge · in the box · in the room — внутри", uz: "in the fridge · in the box · in the room — ichida" },
          { en: "on the table · on the wall · on the floor — on a surface", ru: "on the table · on the wall · on the floor — на поверхности", uz: "on the table · on the wall · on the floor — yuzada, ustida" },
          { en: "next to the bed (very close) · near the school (not far)", ru: "next to the bed (вплотную, рядом) · near the school (недалеко)", uz: "next to the bed (yonma-yon) · near the school (yaqinida)" },
          { en: "between the door and the window — always between A and B", ru: "between the door and the window — всегда between A and B", uz: "between the door and the window — doim between A and B" },
          { en: "in front of the house (same side) ≠ opposite the house (the other side of the street)", ru: "in front of the house (прямо перед домом) ≠ opposite the house (напротив, через улицу)", uz: "in front of the house (uyning oldida) ≠ opposite the house (ko‘chaning narigi tomonida, qarshisida)" },
        ],
        pattern: "thing + is / are + preposition + the + place",
      },
      {
        t: "explain",
        head: { en: "на, в and -da: the traps", ru: "Ловушки: «на» и «в»", uz: "Tuzoqlar: -da qo‘shimchasi" },
        body: {
          en: "Russian на and в, and the Uzbek ending -da, do not match English in and on one to one. Don't translate — picture it. A picture hangs on the wall, but the people you see are in the picture. You are in a room, in the kitchen, in the garden, but on the balcony and on the floor. Remember: in front of and next to are fixed phrases with of and to.",
          ru: "Русские «на» и «в» не совпадают с английскими on и in один к одному. Не переводите — представьте картинку. Картина висит на стене — on the wall, но люди на картинке — in the picture (они «внутри» изображения). На кухне — in the kitchen (это комната, внутри). Но на балконе — on the balcony, на полу — on the floor. Запомните: in front of и next to — устойчивые сочетания с of и to.",
          uz: "O‘zbek tilidagi -da qo‘shimchasi inglizcha in ham, on ham bo‘lishi mumkin. Tarjima qilmang — ko‘z oldingizga keltiring. Rasm devorda osilib turadi — on the wall, lekin rasmdagi odamlar — in the picture (ular tasvir “ichida”). Oshxonada — in the kitchen (xona ichida). Lekin balkonda — on the balcony, polda — on the floor. Yodda tuting: in front of va next to — of va to bilan keladigan turg‘un birikmalar.",
        },
        rules: [
          { en: "on the wall, BUT in the picture / in the photo / in the mirror", ru: "on the wall (на стене), НО in the picture / in the photo / in the mirror (на картинке, на фото, в зеркале)", uz: "on the wall (devorda), LEKIN in the picture / in the photo / in the mirror (rasmda, suratda, ko‘zguda)" },
          { en: "Rooms take in: in the kitchen, in the bedroom (Russian на кухне!)", ru: "С комнатами — in: in the kitchen (хотя по-русски «на кухне»!), in the bedroom", uz: "Xonalar bilan in: in the kitchen (oshxonada), in the bedroom (yotoqxonada)" },
          { en: "on the balcony · on the floor · on the shelf", ru: "on the balcony · on the floor · on the shelf — на балконе, на полу, на полке", uz: "on the balcony · on the floor · on the shelf — balkonda, polda, javonda" },
          { en: "next TO the sofa (NOT next of) · in front OF the TV (NOT in front the TV)", ru: "next TO the sofa (НЕ next of) · in front OF the TV (НЕ in front the TV)", uz: "next TO the sofa (next of — XATO) · in front OF the TV (in front the TV — XATO)" },
        ],
        pattern: "Where is the …? — It's in / on / under / next to … the …",
      },
      {
        t: "examples",
        items: [
          { en: "The milk is in the fridge.", tr: { ru: "Молоко в холодильнике.", uz: "Sut muzlatgichda." }, hl: "in" },
          {
            en: "The clock is on the wall.", tr: { ru: "Часы на стене.", uz: "Soat devorda." }, hl: "on the wall",
            note: { en: "A wall is a surface, so we use on.", ru: "Стена — поверхность, поэтому on.", uz: "Devor — yuza, shuning uchun on." },
          },
          { en: "The cat is under the table.", tr: { ru: "Кошка под столом.", uz: "Mushuk stol tagida." }, hl: "under" },
          { en: "The lamp is next to the sofa.", tr: { ru: "Лампа рядом с диваном.", uz: "Chiroq divanning yonida." }, hl: "next to" },
          { en: "The armchair is between the window and the door.", tr: { ru: "Кресло между окном и дверью.", uz: "Kreslo deraza bilan eshikning orasida." }, hl: "between" },
          { en: "The garden is behind the house.", tr: { ru: "Сад за домом.", uz: "Bog‘ uyning orqasida." }, hl: "behind" },
          { en: "There is a tall tree in front of our school.", tr: { ru: "Перед нашей школой высокое дерево.", uz: "Maktabimiz oldida baland daraxt bor." }, hl: "in front of" },
          { en: "The bank is opposite the park.", tr: { ru: "Банк напротив парка.", uz: "Bank bog‘ning qarshisida." }, hl: "opposite" },
          { en: "We live near the metro.", tr: { ru: "Мы живём недалеко от метро.", uz: "Biz metro yaqinida yashaymiz." }, hl: "near" },
          {
            en: "My grandmother is in this picture.", tr: { ru: "Моя бабушка на этой фотографии.", uz: "Buvim bu suratda." }, hl: "in this picture",
            note: { en: "Russian на картинке, Uzbek rasmda — but English says in the picture.", ru: "По-русски «на картинке», а по-английски — in the picture.", uz: "O‘zbekcha “rasmda”, inglizcha esa in the picture." },
          },
          {
            en: "Aziz is in the kitchen.", tr: { ru: "Азиз на кухне.", uz: "Aziz oshxonada." }, hl: "in the kitchen",
            note: { en: "A kitchen is a room, so in.", ru: "Кухня — комната, поэтому in (а не on, как «на кухне»).", uz: "Oshxona — xona, shuning uchun in." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "in", ipa: "/ɪn/", pos: "preposition", def: { en: "inside something", ru: "внутри чего-то", uz: "biror narsaning ichida" }, tr: { ru: "в", uz: "ichida" }, ex: "The keys are in my bag.", exTr: { ru: "Ключи в моей сумке.", uz: "Kalitlar sumkamda." } },
          { w: "on", ipa: "/ɒn/", pos: "preposition", def: { en: "touching the top or the surface of something", ru: "на поверхности чего-то", uz: "biror narsaning ustida, yuzasida" }, tr: { ru: "на", uz: "ustida" }, ex: "Your phone is on the table.", exTr: { ru: "Твой телефон на столе.", uz: "Telefoning stol ustida." } },
          { w: "under", ipa: "/ˈʌn.də/", pos: "preposition", def: { en: "below something", ru: "ниже чего-то, под", uz: "biror narsaning pastida" }, tr: { ru: "под", uz: "ostida, tagida" }, ex: "My shoes are under the bed.", exTr: { ru: "Мои туфли под кроватью.", uz: "Tuflilarim karavot tagida." } },
          { w: "next to", ipa: "/ˈnekst tə/", pos: "preposition", def: { en: "at the side of, very close", ru: "сбоку, совсем рядом", uz: "yonida, juda yaqin" }, tr: { ru: "рядом с", uz: "yonida" }, ex: "Sit next to me.", exTr: { ru: "Садись рядом со мной.", uz: "Yonimga o‘tir." } },
          { w: "near", ipa: "/nɪə/", pos: "preposition", def: { en: "not far from", ru: "недалеко от", uz: "uzoq emas" }, tr: { ru: "около, недалеко", uz: "yaqinida" }, ex: "Is there a shop near here?", exTr: { ru: "Здесь поблизости есть магазин?", uz: "Bu yer yaqinida do‘kon bormi?" } },
          { w: "between", ipa: "/bɪˈtwiːn/", pos: "preposition", def: { en: "in the middle of two things", ru: "посередине между двумя предметами", uz: "ikki narsaning o‘rtasida" }, tr: { ru: "между", uz: "orasida" }, ex: "The shop is between the bank and the café.", exTr: { ru: "Магазин между банком и кафе.", uz: "Do‘kon bank va kafe orasida." } },
          { w: "behind", ipa: "/bɪˈhaɪnd/", pos: "preposition", def: { en: "at the back of", ru: "позади, сзади", uz: "orqa tomonida" }, tr: { ru: "за, позади", uz: "orqasida" }, ex: "The car is behind the house.", exTr: { ru: "Машина за домом.", uz: "Mashina uyning orqasida." } },
          { w: "in front of", ipa: "/ɪn ˈfrʌnt əv/", pos: "preposition", def: { en: "before the front side of something", ru: "перед передней стороной чего-то", uz: "biror narsaning old tomonida" }, tr: { ru: "перед", uz: "oldida" }, ex: "We meet in front of the cinema.", exTr: { ru: "Мы встречаемся перед кинотеатром.", uz: "Kinoteatr oldida uchrashamiz." } },
          { w: "opposite", ipa: "/ˈɒp.ə.zɪt/", pos: "preposition", def: { en: "on the other side, facing something", ru: "на другой стороне, лицом к чему-то", uz: "narigi tomonda, yuzma-yuz" }, tr: { ru: "напротив", uz: "qarshisida" }, ex: "The pharmacy is opposite the school.", exTr: { ru: "Аптека напротив школы.", uz: "Dorixona maktabning qarshisida." } },
          { w: "wall", ipa: "/wɔːl/", pos: "noun", def: { en: "one of the sides of a room", ru: "одна из сторон комнаты", uz: "xonaning yon tomonlaridan biri" }, tr: { ru: "стена", uz: "devor" }, ex: "There is a map on the wall.", exTr: { ru: "На стене карта.", uz: "Devorda xarita bor." } },
          { w: "picture", ipa: "/ˈpɪk.tʃə/", pos: "noun", def: { en: "a painting, drawing or photo", ru: "картина, рисунок или фото", uz: "rasm, chizma yoki surat" }, tr: { ru: "картина, картинка", uz: "rasm, surat" }, ex: "Who is the man in the picture?", exTr: { ru: "Кто этот мужчина на картинке?", uz: "Rasmdagi erkak kim?" } },
          { w: "window", ipa: "/ˈwɪn.dəʊ/", pos: "noun", def: { en: "glass in a wall that you look through", ru: "стекло в стене, через которое смотрят", uz: "devordagi, orqali qaraladigan oyna" }, tr: { ru: "окно", uz: "deraza" }, ex: "My desk is near the window.", exTr: { ru: "Мой стол у окна.", uz: "Stolim deraza yaqinida." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Aziz", voice: "m", text: "Mum, where is my phone?", tr: { ru: "Мама, где мой телефон?", uz: "Oyi, telefonim qayerda?" } },
          { who: "Mum", voice: "f", text: "Is it on your desk?", tr: { ru: "Он на твоём столе?", uz: "Stolingning ustidami?" } },
          { who: "Aziz", voice: "m", text: "No, it isn't. There are only books on my desk.", tr: { ru: "Нет. На столе только книги.", uz: "Yo‘q. Stolimda faqat kitoblar bor." } },
          { who: "Mum", voice: "f", text: "Look under the bed. Or in your bag.", tr: { ru: "Посмотри под кроватью. Или в сумке.", uz: "Karavot tagiga qara. Yoki sumkangga." } },
          { who: "Aziz", voice: "m", text: "It's not there. Hmm… Is it in the kitchen?", tr: { ru: "Там нет. Хм… Может, на кухне?", uz: "U yerda yo‘q. Hmm… Oshxonadamikin?" } },
          { who: "Mum", voice: "f", text: "Yes! It's on the table, next to the bread. And your keys are there too, between the cups!", tr: { ru: "Да! Он на столе, рядом с хлебом. И твои ключи там же, между чашками!", uz: "Ha! Stol ustida, nonning yonida. Kalitlaring ham o‘sha yerda, piyolalarning orasida!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "The picture is in the wall.", right: "The picture is on the wall.",
            why: { en: "A wall is a surface: on the wall.", ru: "Стена — поверхность: on the wall.", uz: "Devor — yuza: on the wall." },
          },
          {
            wrong: "There are two people on the picture.", right: "There are two people in the picture.",
            why: { en: "People and things you see in a picture or photo are in it. Don't copy Russian на картинке.", ru: "То, что изображено на картинке или фото, — in the picture. Не переводите «на» дословно.", uz: "Rasm yoki suratdagi narsalar — in the picture. -da ni on deb tarjima qilmang." },
          },
          {
            wrong: "Dad is on the kitchen.", right: "Dad is in the kitchen.",
            why: { en: "A kitchen is a room, and rooms take in. Russian на кухне is a trap.", ru: "Кухня — комната, а с комнатами используется in. «На кухне» — ловушка.", uz: "Oshxona — xona, xonalar bilan in ishlatiladi." },
          },
          {
            wrong: "The lamp is next the sofa.", right: "The lamp is next to the sofa.",
            why: { en: "next always needs to: next to.", ru: "После next всегда нужно to: next to.", uz: "next dan keyin doim to keladi: next to." },
          },
          {
            wrong: "The car is in front the house.", right: "The car is in front of the house.",
            why: { en: "in front of — three words, don't forget of.", ru: "in front of — три слова, не забывайте of.", uz: "in front of — uchta so‘z, of ni unutmang." },
          },
          {
            wrong: "The chair is between the table or the bed.", right: "The chair is between the table and the bed.",
            why: { en: "We say between A and B, not or.", ru: "Говорят between A and B, а не or.", uz: "between A and B deyiladi, or emas." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-prep-place-e1", kind: "mc", instr: CHOOSE,
          prompt: "The books are ___ the shelf.",
          options: ["in", "on", "under"], answer: 1,
          hint: { en: "A shelf is a flat surface.", ru: "Полка — плоская поверхность.", uz: "Javon — tekis yuza." },
          why: { en: "Things lie on a shelf: on the shelf.", ru: "Предметы лежат на полке: on the shelf.", uz: "Narsalar javon ustida turadi: on the shelf." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-place-e2", kind: "mc", instr: CHOOSE,
          prompt: "The juice is ___ the fridge.",
          options: ["on", "behind", "in"], answer: 2,
          wrong: {
            0: { en: "on the fridge = on its top. Juice is inside it.", ru: "on the fridge — сверху на холодильнике. Сок внутри.", uz: "on the fridge — muzlatgichning ustida. Sharbat esa ichida." },
          },
          hint: { en: "Inside or on top?", ru: "Внутри или сверху?", uz: "Ichidami yoki ustidami?" },
          why: { en: "Food is inside the fridge: in the fridge.", ru: "Еда внутри холодильника: in the fridge.", uz: "Ovqat muzlatgich ichida: in the fridge." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-place-e3", kind: "match", instr: { en: "Match the preposition with its meaning.", ru: "Соедините предлог с его значением.", uz: "Predlogni ma’nosi bilan moslang." },
          pairs: [
            { en: "in", m: { en: "inside", ru: "внутри", uz: "ichida" } },
            { en: "under", m: { en: "below", ru: "под", uz: "ostida" } },
            { en: "behind", m: { en: "at the back of", ru: "позади", uz: "orqasida" } },
            { en: "between", m: { en: "in the middle of two things", ru: "между двумя предметами", uz: "ikki narsa orasida" } },
            { en: "opposite", m: { en: "on the other side, facing", ru: "напротив", uz: "qarshisida" } },
            { en: "near", m: { en: "not far from", ru: "недалеко от", uz: "yaqinida" } },
          ],
          hint: { en: "Picture each word with a box and a ball.", ru: "Представьте коробку и мяч для каждого слова.", uz: "Har bir so‘zni quti va to‘p bilan tasavvur qiling." },
          why: { en: "in — inside · under — below · behind — at the back · between — in the middle of two · opposite — facing · near — not far.", ru: "in — внутри · under — под · behind — позади · between — между · opposite — напротив · near — недалеко.", uz: "in — ichida · under — ostida · behind — orqasida · between — orasida · opposite — qarshisida · near — yaqinida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-place-e4", kind: "fill", instr: ONE_WORD,
          prompt: "There is a beautiful carpet ___ the floor.",
          answer: ["on"],
          tr: { ru: "На полу красивый ковёр.", uz: "Polda chiroyli gilam bor." },
          hint: { en: "The floor is a surface.", ru: "Пол — поверхность.", uz: "Pol — yuza." },
          why: { en: "on the floor — the carpet lies on the surface.", ru: "on the floor — ковёр лежит на поверхности.", uz: "on the floor — gilam yuzada yotadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-place-e5", kind: "fill", instr: ONE_WORD,
          prompt: "Look! My little sister is ___ this photo, next to Grandma.",
          answer: ["in"],
          tr: { ru: "Смотри! Моя младшая сестра на этой фотографии, рядом с бабушкой.", uz: "Qara! Singlim shu suratda, buvimning yonida." },
          hint: { en: "People you see in a photo are … it.", ru: "Люди на фото — «внутри» изображения.", uz: "Suratdagi odamlar tasvir “ichida”." },
          why: { en: "in the photo / in the picture — not on.", ru: "in the photo / in the picture, а не on, хотя по-русски «на фото».", uz: "in the photo / in the picture — on emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-place-e6", kind: "mc", instr: CHOOSE,
          prompt: "Dilnoza is ___ the kitchen. She is making tea.",
          options: ["on", "in", "under"], answer: 1,
          wrong: {
            0: { en: "Russian на кухне — but English uses in with rooms.", ru: "По-русски «на кухне», но по-английски с комнатами — in.", uz: "Inglizchada xonalar bilan in ishlatiladi." },
          },
          hint: { en: "A kitchen is a room.", ru: "Кухня — это комната.", uz: "Oshxona — xona." },
          why: { en: "Rooms take in: in the kitchen.", ru: "С комнатами — in: in the kitchen.", uz: "Xonalar bilan in: in the kitchen." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-place-e7", kind: "fix", instr: FIX,
          sentence: "The clock is in the wall.", at: 3, answer: ["on"],
          hint: { en: "Is the clock inside the wall?", ru: "Часы внутри стены?", uz: "Soat devorning ichidami?" },
          why: { en: "A clock hangs on the wall: on the wall.", ru: "Часы висят на стене: on the wall.", uz: "Soat devorda osilib turadi: on the wall." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-place-e8", kind: "fix", instr: FIX,
          sentence: "The sofa is next of the window.", at: 4, answer: ["to"],
          hint: { en: "next + ?", ru: "next + ?", uz: "next + ?" },
          why: { en: "The phrase is next to: next to the window.", ru: "Правильное сочетание — next to: next to the window.", uz: "To‘g‘ri birikma — next to: next to the window." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-place-e9", kind: "order", instr: ORDER,
          words: ["Our", "car", "is", "in", "front", "of", "the", "house"], extra: ["on"],
          tr: { ru: "Наша машина перед домом.", uz: "Mashinamiz uyning oldida." },
          hint: { en: "in front of = three words. One word is extra.", ru: "in front of — три слова. Одно слово лишнее.", uz: "in front of — uchta so‘z. Bitta so‘z ortiqcha." },
          why: { en: "Our car is in front of the house. — on is extra.", ru: "Our car is in front of the house. — on лишнее.", uz: "Our car is in front of the house. — on ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-place-e10", kind: "order", instr: ORDER,
          words: ["My", "aunt", "lives", "opposite", "the", "school"],
          tr: { ru: "Моя тётя живёт напротив школы.", uz: "Xolam maktabning qarshisida yashaydi." },
          hint: { en: "Who + lives + where.", ru: "Кто + живёт + где.", uz: "Kim + yashaydi + qayerda." },
          why: { en: "My aunt lives opposite the school. opposite needs no of.", ru: "My aunt lives opposite the school. После opposite не нужно of.", uz: "My aunt lives opposite the school. opposite dan keyin of kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-place-e11", kind: "listen", instr: LISTEN,
          say: "Your keys aren't on the table. They're under the sofa.",
          prompt: "Where are the keys?",
          options: ["on the table", "under the sofa", "behind the sofa"], answer: 1,
          wrong: {
            0: { en: "Listen again: they aren't on the table.", ru: "Послушайте ещё раз: они не на столе.", uz: "Yana tinglang: ular stol ustida emas." },
          },
          hint: { en: "Listen to the second sentence.", ru: "Слушайте второе предложение.", uz: "Ikkinchi gapni tinglang." },
          why: { en: "They're under the sofa.", ru: "They're under the sofa — под диваном.", uz: "They're under the sofa — divan tagida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-place-e12", kind: "listen", instr: LISTEN,
          say: "Sara's house is opposite the mosque, near the big park.",
          prompt: "Where is Sara's house?",
          options: ["next to the mosque", "opposite the mosque", "behind the park"], answer: 1,
          hint: { en: "Listen to the first preposition.", ru: "Слушайте первый предлог.", uz: "Birinchi predlogni tinglang." },
          why: { en: "The house is opposite the mosque (on the other side of the street).", ru: "Дом напротив мечети — opposite the mosque.", uz: "Uy masjidning qarshisida — opposite the mosque." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-place-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["The picture is on the wall.", "There is a man on the picture.", "My mum is in the kitchen.", "The cat is under of the bed.", "The shop is next to the bank."], answer: [0, 2, 4],
          hint: { en: "Check: wall, picture, kitchen — and extra words.", ru: "Проверьте: стена, картинка, кухня — и лишние слова.", uz: "Tekshiring: devor, rasm, oshxona — va ortiqcha so‘zlar." },
          why: { en: "on the wall ✓, in the kitchen ✓, next to the bank ✓. It's in the picture, and under needs no of.", ru: "on the wall ✓, in the kitchen ✓, next to the bank ✓. Правильно in the picture, а после under не нужно of.", uz: "on the wall ✓, in the kitchen ✓, next to the bank ✓. To‘g‘risi in the picture, under dan keyin esa of kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-place-e14", kind: "mc", instr: CHOOSE,
          prompt: "The bus stop is across the street from our house, facing it. The bus stop is ___ our house.",
          options: ["in front of", "opposite", "behind"], answer: 1,
          wrong: {
            0: { en: "in front of = right before the house, on the same side of the street.", ru: "in front of — прямо перед домом, на той же стороне улицы.", uz: "in front of — uyning shundoq oldida, ko‘chaning shu tomonida." },
          },
          hint: { en: "The other side of the street, facing.", ru: "Другая сторона улицы, лицом к дому.", uz: "Ko‘chaning narigi tomoni, yuzma-yuz." },
          why: { en: "Across the street and facing = opposite.", ru: "Через улицу, лицом друг к другу — opposite (напротив).", uz: "Ko‘chaning narigi tomonida, yuzma-yuz — opposite (qarshisida)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-place-e15", kind: "fill", instr: ONE_WORD,
          prompt: "The garden is ___ the house, so you can't see it from the street.",
          answer: ["behind"],
          tr: { ru: "Сад за домом, поэтому с улицы его не видно.", uz: "Bog‘ uyning orqasida, shuning uchun uni ko‘chadan ko‘rib bo‘lmaydi." },
          hint: { en: "At the back of the house.", ru: "С задней стороны дома.", uz: "Uyning orqa tomonida." },
          why: { en: "You can't see it because it is at the back: behind the house.", ru: "Его не видно, потому что он сзади: behind the house.", uz: "U ko‘rinmaydi, chunki orqada: behind the house." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-prep-place-e16", kind: "dict", instr: DICT,
          say: "The armchair is between the lamp and the window.",
          answer: ["The armchair is between the lamp and the window."],
          hint: { en: "between A and B.", ru: "between A and B.", uz: "between A and B." },
          why: { en: "The armchair is between the lamp and the window. — between … and …", ru: "The armchair is between the lamp and the window. — between … and … (между … и …)", uz: "The armchair is between the lamp and the window. — between … and … (… bilan … orasida)" },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then look around your room and say where five things are.",
          ru: "Послушайте и повторите. Затем осмотрите свою комнату и скажите, где находятся пять предметов.",
          uz: "Tinglang va takrorlang. Keyin xonangizga qarang va beshta narsa qayerda ekanini ayting.",
        },
        lines: [
          { voice: "f", text: "The lamp is next to the bed.", tr: { ru: "Лампа рядом с кроватью.", uz: "Chiroq karavotning yonida." } },
          { voice: "m", text: "My books are on the shelf.", tr: { ru: "Мои книги на полке.", uz: "Kitoblarim javonda." } },
          { voice: "f2", text: "The cat is under the table.", tr: { ru: "Кошка под столом.", uz: "Mushuk stol tagida." } },
          { voice: "m2", text: "There is a picture on the wall.", tr: { ru: "На стене картина.", uz: "Devorda rasm bor." } },
          { voice: "f", text: "My desk is in front of the window.", tr: { ru: "Мой стол перед окном.", uz: "Stolim derazaning oldida." } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Look at your room. Write 5 sentences about where things are. Use five different prepositions.",
          ru: "Посмотрите на свою комнату. Напишите 5 предложений о том, где находятся предметы. Используйте пять разных предлогов.",
          uz: "Xonangizga qarang. Narsalar qayerda ekanini 5 ta gapda yozing. Beshta har xil predlog ishlating.",
        },
        tips: [
          { en: "on the wall / on the floor — but in the picture.", ru: "on the wall / on the floor — но in the picture.", uz: "on the wall / on the floor — lekin in the picture." },
          { en: "Don't forget to and of: next to, in front of.", ru: "Не забывайте to и of: next to, in front of.", uz: "to va of ni unutmang: next to, in front of." },
        ],
        model: "My bed is next to the window. There is a big wardrobe behind the door. My desk is between the bed and the wardrobe. There is a picture of Bukhara on the wall. My bag is under the desk, and my cat sleeps in front of the wardrobe.",
        modelTr: {
          ru: "Моя кровать рядом с окном. За дверью большой шкаф. Мой стол между кроватью и шкафом. На стене картина с видом Бухары. Моя сумка под столом, а кошка спит перед шкафом.",
          uz: "Karavotim derazaning yonida. Eshik orqasida katta shkaf bor. Stolim karavot bilan shkafning orasida. Devorda Buxoro rasmi bor. Sumkam stol tagida, mushugim esa shkafning oldida uxlaydi.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-prep-place-q1", kind: "mc", instr: CHOOSE,
        prompt: "The mirror is ___ the wall.",
        options: ["in", "on", "under"], answer: 1,
        hint: { en: "A wall is a surface.", ru: "Стена — поверхность.", uz: "Devor — yuza." },
        why: { en: "on the wall.", ru: "on the wall — на стене.", uz: "on the wall — devorda." },
      },
      {
        id: "a1-prep-place-q2", kind: "mc", instr: CHOOSE,
        prompt: "How many people are ___ this photo?",
        options: ["in", "on", "under"], answer: 0,
        wrong: {
          1: { en: "Russian на фото — but English says in the photo.", ru: "По-русски «на фото», но по-английски in the photo.", uz: "Inglizchada in the photo deyiladi." },
        },
        hint: { en: "People inside the image.", ru: "Люди «внутри» изображения.", uz: "Odamlar tasvir “ichida”." },
        why: { en: "in the photo / in the picture.", ru: "in the photo / in the picture — на фото, на картинке.", uz: "in the photo / in the picture — suratda, rasmda." },
      },
      {
        id: "a1-prep-place-q3", kind: "fill", instr: ONE_WORD,
        prompt: "The sofa is ___ the two armchairs: one is on the left, one is on the right.",
        answer: ["between"],
        tr: { ru: "Диван между двумя креслами: одно слева, другое справа.", uz: "Divan ikkita kreslo orasida: biri chapda, biri o‘ngda." },
        hint: { en: "In the middle of two things.", ru: "Посередине между двумя предметами.", uz: "Ikki narsaning o‘rtasida." },
        why: { en: "In the middle of two things = between.", ru: "Посередине между двумя — between.", uz: "Ikki narsa o‘rtasida — between." },
      },
      {
        id: "a1-prep-place-q4", kind: "fix", instr: FIX,
        sentence: "Mum is on the kitchen.", at: 2, answer: ["in"],
        hint: { en: "Which preposition goes with rooms?", ru: "Какой предлог с комнатами?", uz: "Xonalar bilan qaysi predlog?" },
        why: { en: "Rooms take in: Mum is in the kitchen.", ru: "С комнатами — in: Mum is in the kitchen.", uz: "Xonalar bilan in: Mum is in the kitchen." },
      },
      {
        id: "a1-prep-place-q5", kind: "listen", instr: LISTEN,
        say: "The bank isn't next to the park. It's opposite the park.",
        prompt: "Where is the bank?",
        options: ["next to the park", "opposite the park", "behind the park"], answer: 1,
        wrong: {
          0: { en: "Listen again: the bank isn't next to the park.", ru: "Послушайте ещё раз: банк НЕ рядом с парком.", uz: "Yana tinglang: bank bog‘ning yonida EMAS." },
        },
        hint: { en: "Listen for isn't, then the second sentence.", ru: "Обратите внимание на isn't и на второе предложение.", uz: "isn't ga va ikkinchi gapga e’tibor bering." },
        why: { en: "It's opposite the park.", ru: "It's opposite the park — напротив парка.", uz: "It's opposite the park — bog‘ning qarshisida." },
      },
    ],
  },
  {
    id: "a1-articles", level: "a1", unit: "a1-u6", title: "Articles: a, an, the",
    mins: 20, skills: ["grammar", "reading", "listening"],
    goal: {
      en: "You will know when to use a, an, the or no article: with new and known things, unique things, plurals, names and meals.",
      ru: "Вы узнаете, когда ставить a, an, the или не ставить артикль: с новыми и уже известными предметами, с единственными в мире вещами, множественным числом, именами и приёмами пищи.",
      uz: "Siz a, an, the qachon ishlatilishini yoki artikl qachon kerak emasligini bilib olasiz: yangi va ma’lum narsalar, yagona narsalar, ko‘plik, ismlar va ovqatlanish vaqtlari bilan.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "a and an: one thing, new information", ru: "a и an: один предмет, новая информация", uz: "a va an: bitta narsa, yangi ma’lumot" },
        body: {
          en: "Russian and Uzbek have no articles, but in English a singular countable noun almost never stands alone. a / an means one, any one, or a thing we mention for the first time. Use a before a consonant SOUND and an before a vowel SOUND: listen, don't just look at the letter. We also use a / an with jobs: She is a doctor.",
          ru: "В русском и узбекском артиклей нет, но в английском исчисляемое существительное в единственном числе почти никогда не стоит «голым». a / an значит «один», «какой-то» или предмет, о котором говорят впервые. a ставится перед согласным ЗВУКОМ, an — перед гласным ЗВУКОМ: слушайте звук, а не смотрите на букву. a / an нужен и с профессиями: She is a doctor (по-русски просто «Она врач»).",
          uz: "Rus va o‘zbek tillarida artikl yo‘q, lekin ingliz tilida birlikdagi sanaladigan ot deyarli hech qachon yolg‘iz turmaydi. a / an “bitta”, “qandaydir bir” yoki birinchi marta tilga olinayotgan narsani bildiradi. a undosh tovushdan oldin, an unli tovushdan oldin keladi: harfga emas, tovushga quloq soling. Kasblar bilan ham a / an kerak: She is a doctor (o‘zbekchada shunchaki “U shifokor”).",
        },
        rules: [
          { en: "a + consonant sound: a sofa, a lamp, a university /juː/", ru: "a + согласный звук: a sofa, a lamp, a university /juː/", uz: "a + undosh tovush: a sofa, a lamp, a university /juː/" },
          { en: "an + vowel sound: an armchair, an old house, an hour (h is silent)", ru: "an + гласный звук: an armchair, an old house, an hour (h не читается)", uz: "an + unli tovush: an armchair, an old house, an hour (h o‘qilmaydi)" },
          { en: "Jobs need a / an: He is an engineer. (NOT He is engineer.)", ru: "С профессиями нужен a / an: He is an engineer. (НЕ He is engineer.)", uz: "Kasblar bilan a / an kerak: He is an engineer. (He is engineer — XATO.)" },
          { en: "a / an only with ONE countable thing: NOT a lamps, NOT a water.", ru: "a / an — только с ОДНИМ исчисляемым предметом: НЕ a lamps, НЕ a water.", uz: "a / an faqat BITTA sanaladigan narsa bilan: a lamps, a water — XATO." },
        ],
        pattern: "a + consonant sound · an + a, e, i, o, u sound",
      },
      {
        t: "explain",
        head: { en: "the: we know which one", ru: "the: мы знаем, какой именно", uz: "the: qaysi biri ekanini bilamiz" },
        body: {
          en: "Use the when the listener knows which thing you mean. 1) The second time: There is a sofa. The sofa is blue. 2) Things that are unique — only one in the world: the sun, the moon, the sky. 3) Only one in this place: Close the door. Mum is in the kitchen. Use the with singular and plural nouns.",
          ru: "the ставится, когда слушатель знает, о каком предмете речь. 1) Второе упоминание: There is a sofa. The sofa is blue. 2) Единственное в мире: the sun, the moon, the sky. 3) Единственное в этом месте: Close the door (дверь в этой комнате). Mum is in the kitchen (наша кухня). the используется и с единственным, и с множественным числом.",
          uz: "the tinglovchi qaysi narsa haqida gap ketayotganini bilganda ishlatiladi. 1) Ikkinchi marta tilga olinganda: There is a sofa. The sofa is blue. 2) Dunyoda yagona narsalar: the sun, the moon, the sky. 3) Shu joyda yagona narsa: Close the door (shu xonaning eshigi). Mum is in the kitchen (bizning oshxona). the birlik bilan ham, ko‘plik bilan ham ishlatiladi.",
        },
        rules: [
          { en: "First a / an, then the: I have a cat. The cat is white.", ru: "Сначала a / an, потом the: I have a cat. The cat is white.", uz: "Avval a / an, keyin the: I have a cat. The cat is white." },
          { en: "One in the world: the sun, the moon, the sky, the world.", ru: "Единственное в мире: the sun, the moon, the sky, the world.", uz: "Dunyoda yagona: the sun, the moon, the sky, the world." },
          { en: "One in this place: Open the window, please.", ru: "Единственное в этом месте: Open the window, please.", uz: "Shu joyda yagona: Open the window, please." },
        ],
        pattern: "a / an = new, one of many → the = we both know which",
      },
      {
        t: "explain",
        head: { en: "No article", ru: "Без артикля", uz: "Artiklsiz" },
        body: {
          en: "Sometimes we use no article at all. Plural and uncountable nouns in general: I like cats. Water is important. Names of people, cities and countries: Madina lives in Samarkand, Uzbekistan. Meals: have breakfast, have lunch, have dinner. And some fixed phrases: at home, go to school, go to bed, go to work.",
          ru: "Иногда артикль не нужен совсем. Множественное число и неисчисляемые существительные в общем смысле: I like cats (кошек вообще). Water is important. Имена людей, названия городов и стран: Madina lives in Samarkand, Uzbekistan. Приёмы пищи: have breakfast, have lunch, have dinner. И устойчивые выражения: at home, go to school, go to bed, go to work.",
          uz: "Ba’zan artikl umuman kerak emas. Umumiy ma’nodagi ko‘plik va sanalmaydigan otlar: I like cats (umuman mushuklarni). Water is important. Odamlar, shaharlar va mamlakatlar nomlari: Madina lives in Samarkand, Uzbekistan. Ovqatlanish vaqtlari: have breakfast, have lunch, have dinner. Va turg‘un iboralar: at home, go to school, go to bed, go to work.",
        },
        rules: [
          { en: "In general: I like cats. (NOT I like the cats.) Furniture is expensive.", ru: "В общем смысле: I like cats. (НЕ I like the cats.) Furniture is expensive.", uz: "Umumiy ma’noda: I like cats. (I like the cats — XATO.) Furniture is expensive." },
          { en: "Names: Aziz, Tashkent, Russia — no article.", ru: "Имена и названия: Aziz, Tashkent, Russia — без артикля.", uz: "Ismlar va nomlar: Aziz, Tashkent, Russia — artiklsiz." },
          { en: "Meals: We have dinner at seven. (NOT a dinner)", ru: "Приёмы пищи: We have dinner at seven. (НЕ a dinner)", uz: "Ovqatlanish: We have dinner at seven. (a dinner — XATO)" },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "There is a sofa in the living room.", tr: { ru: "В гостиной есть диван.", uz: "Mehmonxonada divan bor." }, hl: "a sofa" },
          {
            en: "The sofa is very comfortable.", tr: { ru: "Этот диван очень удобный.", uz: "Divan juda qulay." }, hl: "The sofa",
            note: { en: "Second time — now we know which sofa: the.", ru: "Второе упоминание — уже ясно, какой диван: the.", uz: "Ikkinchi marta — endi qaysi divan ekani ma’lum: the." },
          },
          {
            en: "I have an armchair next to the window.", tr: { ru: "У меня у окна стоит кресло.", uz: "Deraza yonida kreslom bor." }, hl: "an armchair",
            note: { en: "armchair starts with a vowel sound: an.", ru: "armchair начинается с гласного звука: an.", uz: "armchair unli tovush bilan boshlanadi: an." },
          },
          { en: "Can you open the window, please?", tr: { ru: "Открой, пожалуйста, окно.", uz: "Derazani ochib yuborasizmi?" }, hl: "the window" },
          { en: "The sun is very hot in Tashkent in summer.", tr: { ru: "Летом в Ташкенте солнце очень жаркое.", uz: "Yozda Toshkentda quyosh juda qizdiradi." }, hl: "The sun" },
          {
            en: "My father is an engineer.", tr: { ru: "Мой папа — инженер.", uz: "Dadam muhandis." }, hl: "an engineer",
            note: { en: "Jobs need a / an, although Russian and Uzbek use nothing.", ru: "С профессиями нужен a / an, хотя по-русски ничего не ставится.", uz: "Kasblar bilan a / an kerak, garchi o‘zbekchada hech narsa qo‘yilmasa ham." },
          },
          { en: "They live in an old house.", tr: { ru: "Они живут в старом доме.", uz: "Ular eski uyda yashashadi." }, hl: "an old" },
          { en: "She studies at a university in London.", tr: { ru: "Она учится в университете в Лондоне.", uz: "U Londondagi universitetda o‘qiydi." }, hl: "a university" },
          { en: "I like cats, but my brother likes dogs.", tr: { ru: "Я люблю кошек, а мой брат — собак.", uz: "Men mushuklarni yaxshi ko‘raman, akam esa itlarni." }, hl: "cats" },
          { en: "Furniture is expensive in Moscow.", tr: { ru: "Мебель в Москве дорогая.", uz: "Moskvada mebel qimmat." }, hl: "Furniture" },
          { en: "We have breakfast at seven o'clock.", tr: { ru: "Мы завтракаем в семь часов.", uz: "Biz soat yettida nonushta qilamiz." }, hl: "breakfast" },
          { en: "Madina lives in Samarkand.", tr: { ru: "Мадина живёт в Самарканде.", uz: "Madina Samarqandda yashaydi." }, hl: "Samarkand" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "door", ipa: "/dɔː/", pos: "noun", def: { en: "you open it to go into a room", ru: "её открывают, чтобы войти в комнату", uz: "xonaga kirish uchun ochiladigan narsa" }, tr: { ru: "дверь", uz: "eshik" }, ex: "Please close the door.", exTr: { ru: "Закрой, пожалуйста, дверь.", uz: "Iltimos, eshikni yoping." } },
          { w: "kitchen", ipa: "/ˈkɪtʃ.ɪn/", pos: "noun", def: { en: "the room where you cook", ru: "комната, где готовят", uz: "ovqat pishiriladigan xona" }, tr: { ru: "кухня", uz: "oshxona" }, ex: "The kitchen is small but bright.", exTr: { ru: "Кухня маленькая, но светлая.", uz: "Oshxona kichik, lekin yorug‘." } },
          { w: "bathroom", ipa: "/ˈbɑːθ.ruːm/", pos: "noun", def: { en: "the room where you wash", ru: "комната, где моются", uz: "yuvinadigan xona" }, tr: { ru: "ванная", uz: "hammom, vannaxona" }, ex: "There is a mirror in the bathroom.", exTr: { ru: "В ванной есть зеркало.", uz: "Vannaxonada ko‘zgu bor." } },
          { w: "bedroom", ipa: "/ˈbed.ruːm/", pos: "noun", def: { en: "the room where you sleep", ru: "комната, где спят", uz: "uxlanadigan xona" }, tr: { ru: "спальня", uz: "yotoqxona" }, ex: "My bedroom is next to the bathroom.", exTr: { ru: "Моя спальня рядом с ванной.", uz: "Yotoqxonam vannaxonaning yonida." } },
          { w: "living room", ipa: "/ˈlɪv.ɪŋ ˌruːm/", pos: "noun", def: { en: "the room where a family sits and talks", ru: "комната, где семья сидит и общается", uz: "oila o‘tirib suhbatlashadigan xona" }, tr: { ru: "гостиная", uz: "mehmonxona" }, ex: "We watch TV in the living room.", exTr: { ru: "Мы смотрим телевизор в гостиной.", uz: "Biz mehmonxonada televizor ko‘ramiz." } },
          { w: "key", ipa: "/kiː/", pos: "noun", def: { en: "a small metal thing that opens a door", ru: "маленький металлический предмет, открывающий дверь", uz: "eshikni ochadigan kichik temir narsa" }, tr: { ru: "ключ", uz: "kalit" }, ex: "I can't find the key!", exTr: { ru: "Не могу найти ключ!", uz: "Kalitni topolmayapman!" } },
          { w: "roof", ipa: "/ruːf/", pos: "noun", def: { en: "the top part of a building", ru: "верхняя часть здания", uz: "binoning eng ustki qismi" }, tr: { ru: "крыша", uz: "tom" }, ex: "The house has a red roof.", exTr: { ru: "У дома красная крыша.", uz: "Uyning tomi qizil." } },
          { w: "sun", ipa: "/sʌn/", pos: "noun", def: { en: "the big star in the sky that gives us light", ru: "большая звезда на небе, которая даёт нам свет", uz: "bizga yorug‘lik beradigan osmondagi katta yulduz" }, tr: { ru: "солнце", uz: "quyosh" }, ex: "The sun is shining.", exTr: { ru: "Светит солнце.", uz: "Quyosh charaqlab turibdi." } },
          { w: "moon", ipa: "/muːn/", pos: "noun", def: { en: "the round light in the sky at night", ru: "круглое светило на ночном небе", uz: "kechasi osmondagi dumaloq yoritgich" }, tr: { ru: "луна", uz: "oy" }, ex: "The moon is beautiful tonight.", exTr: { ru: "Сегодня луна красивая.", uz: "Bugun oy juda chiroyli." } },
          { w: "sky", ipa: "/skaɪ/", pos: "noun", def: { en: "the space above us, blue in the day", ru: "пространство над нами, днём голубое", uz: "tepamizdagi, kunduzi moviy bo‘shliq" }, tr: { ru: "небо", uz: "osmon" }, ex: "The sky is blue today.", exTr: { ru: "Сегодня небо голубое.", uz: "Bugun osmon moviy." } },
          { w: "hour", ipa: "/ˈaʊə/", pos: "noun", def: { en: "60 minutes (the h is silent: an hour)", ru: "60 минут (h не читается: an hour)", uz: "60 daqiqa (h o‘qilmaydi: an hour)" }, tr: { ru: "час", uz: "soat (vaqt)" }, ex: "The lesson is an hour long.", exTr: { ru: "Урок длится час.", uz: "Dars bir soat davom etadi." } },
          { w: "engineer", ipa: "/ˌen.dʒɪˈnɪə/", pos: "noun", def: { en: "a person who designs or builds machines, roads or buildings", ru: "человек, который проектирует или строит машины, дороги, здания", uz: "mashina, yo‘l yoki binolarni loyihalaydigan yoki quradigan odam" }, tr: { ru: "инженер", uz: "muhandis" }, ex: "My aunt is an engineer.", exTr: { ru: "Моя тётя — инженер.", uz: "Xolam muhandis." } },
        ],
      },
      {
        t: "reading",
        title: "Aziz's new flat",
        text: "Aziz has a new flat in Tashkent. It is on the third floor of an old building near the metro. The flat has a kitchen, a bathroom, a bedroom and a small living room.\nIn the living room there is a sofa and an armchair. The sofa is blue and the armchair is red. There is a big window, and in the morning the sun comes in.\nAziz likes the kitchen best. There is a new fridge and an old cooker. The cooker is from his grandmother.\nAziz is an engineer. He has breakfast at home and goes to work by metro. He loves the flat, but there is one problem: there isn't a lift!",
        tr: {
          ru: "У Азиза новая квартира в Ташкенте. Она на третьем этаже старого дома недалеко от метро. В квартире есть кухня, ванная, спальня и маленькая гостиная.\nВ гостиной стоят диван и кресло. Диван синий, а кресло красное. Там большое окно, и по утрам в него светит солнце.\nБольше всего Азизу нравится кухня. Там новый холодильник и старая плита. Плита — от его бабушки.\nАзиз — инженер. Он завтракает дома и ездит на работу на метро. Он любит свою квартиру, но есть одна проблема: там нет лифта!",
          uz: "Azizning Toshkentda yangi kvartirasi bor. U metro yaqinidagi eski binoning uchinchi qavatida. Kvartirada oshxona, vannaxona, yotoqxona va kichik mehmonxona bor.\nMehmonxonada divan va kreslo bor. Divan ko‘k, kreslo esa qizil. Katta deraza bor, ertalab undan quyosh tushadi.\nAzizga eng ko‘p oshxona yoqadi. U yerda yangi muzlatgich va eski plita bor. Plita buvisidan qolgan.\nAziz muhandis. U uyda nonushta qiladi va ishga metroda boradi. U kvartirasini yaxshi ko‘radi, lekin bitta muammo bor: lift yo‘q!",
        },
        note: {
          en: "Find each a / an in the text. Then find the same noun again with the. Why is there no article before breakfast and Tashkent?",
          ru: "Найдите в тексте каждое a / an. Затем найдите то же существительное ещё раз с the. Почему нет артикля перед breakfast и Tashkent?",
          uz: "Matndan har bir a / an ni toping. Keyin o‘sha otni yana the bilan toping. Nega breakfast va Tashkent oldida artikl yo‘q?",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "My mother is doctor.", right: "My mother is a doctor.",
            why: { en: "Jobs need a / an. Russian «Мама — врач» and Uzbek “Onam shifokor” have no article, but English does.", ru: "С профессией нужен a / an. В русском «Мама — врач» артикля нет, а в английском он обязателен.", uz: "Kasb bilan a / an kerak. O‘zbekcha “Onam shifokor”da artikl yo‘q, inglizchada esa majburiy." },
          },
          {
            wrong: "I have a armchair.", right: "I have an armchair.",
            why: { en: "armchair starts with a vowel sound, so an.", ru: "armchair начинается с гласного звука, поэтому an.", uz: "armchair unli tovush bilan boshlanadi, shuning uchun an." },
          },
          {
            wrong: "I have a cat. A cat is black.", right: "I have a cat. The cat is black.",
            why: { en: "Second time we talk about the same cat: the.", ru: "Во второй раз говорим о той же кошке — the.", uz: "Ikkinchi marta o‘sha mushuk haqida gapiryapmiz — the." },
          },
          {
            wrong: "I like the cats.", right: "I like cats.",
            why: { en: "Cats in general: no article. The cats = some cats we both know.", ru: "Кошки вообще — без артикля. The cats — конкретные кошки, которых мы оба знаем.", uz: "Umuman mushuklar — artiklsiz. The cats — ikkalamiz biladigan aniq mushuklar." },
          },
          {
            wrong: "We have a breakfast at seven.", right: "We have breakfast at seven.",
            why: { en: "Meals usually take no article: have breakfast / lunch / dinner.", ru: "С приёмами пищи артикль обычно не ставится: have breakfast / lunch / dinner.", uz: "Ovqatlanish vaqtlari bilan odatda artikl qo‘yilmaydi: have breakfast / lunch / dinner." },
          },
          {
            wrong: "She lives in the London.", right: "She lives in London.",
            why: { en: "Names of cities take no article.", ru: "С названиями городов артикль не нужен.", uz: "Shahar nomlari bilan artikl ishlatilmaydi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-articles-e1", kind: "mc", instr: CHOOSE,
          prompt: "There is ___ armchair in my room.",
          options: ["a", "an"], answer: 1,
          hint: { en: "armchair starts with the sound /ɑː/.", ru: "armchair начинается со звука /ɑː/.", uz: "armchair /ɑː/ tovushi bilan boshlanadi." },
          why: { en: "Vowel sound → an armchair.", ru: "Гласный звук → an armchair.", uz: "Unli tovush → an armchair." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-articles-e2", kind: "mc", instr: CHOOSE,
          prompt: "My uncle is ___ engineer.",
          options: ["a", "an", "— (no article)"], answer: 1,
          wrong: {
            2: { en: "Jobs need a / an in English.", ru: "С профессиями в английском нужен a / an.", uz: "Ingliz tilida kasblar bilan a / an kerak." },
          },
          hint: { en: "A job — and a vowel sound.", ru: "Профессия — и гласный звук.", uz: "Kasb — va unli tovush." },
          why: { en: "Jobs take a / an; engineer starts with a vowel sound: an engineer.", ru: "С профессией нужен артикль; engineer начинается с гласного: an engineer.", uz: "Kasb bilan artikl kerak; engineer unli bilan boshlanadi: an engineer." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-articles-e3", kind: "multi", instr: { en: "Choose all the words that take an.", ru: "Выберите все слова, перед которыми ставится an.", uz: "an bilan keladigan barcha so‘zlarni tanlang." },
          prompt: "Which words take an (not a)?",
          options: ["hour", "house", "apple", "university", "egg", "sofa"], answer: [0, 2, 4],
          hint: { en: "Say each word aloud. Listen to the first SOUND.", ru: "Произнесите каждое слово вслух. Слушайте первый ЗВУК.", uz: "Har bir so‘zni ovoz chiqarib ayting. Birinchi tovushni tinglang." },
          why: { en: "an hour (silent h), an apple, an egg. a house, a university (/juː/ sounds like you), a sofa.", ru: "an hour (h не читается), an apple, an egg. a house, a university (/juː/ — согласный звук), a sofa.", uz: "an hour (h o‘qilmaydi), an apple, an egg. a house, a university (/juː/ — undosh tovush), a sofa." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-articles-e4", kind: "fill", instr: { en: "Write a, an or the.", ru: "Впишите a, an или the.", uz: "a, an yoki the ni yozing." },
          prompt: "I have a cat and a dog. ___ cat is white and the dog is black.",
          answer: ["the"],
          tr: { ru: "У меня есть кошка и собака. Кошка белая, а собака чёрная.", uz: "Mening mushugim va itim bor. Mushuk oq, it esa qora." },
          hint: { en: "This is the second time we talk about the cat.", ru: "Это второе упоминание кошки.", uz: "Mushuk ikkinchi marta tilga olinyapti." },
          why: { en: "First a cat, then the cat.", ru: "Сначала a cat, потом the cat.", uz: "Avval a cat, keyin the cat." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-articles-e5", kind: "fill", instr: { en: "Write a, an or the.", ru: "Впишите a, an или the.", uz: "a, an yoki the ni yozing." },
          prompt: "Look at ___ moon! It's so big tonight.",
          answer: ["the"],
          tr: { ru: "Посмотри на луну! Сегодня она такая большая.", uz: "Oyga qara! Bugun u juda katta." },
          hint: { en: "How many moons do we have?", ru: "Сколько у нас лун?", uz: "Bizda nechta oy bor?" },
          why: { en: "There is only one moon: the moon.", ru: "Луна одна: the moon.", uz: "Oy bitta: the moon." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-articles-e6", kind: "mc", instr: CHOOSE,
          prompt: "We have ___ at one o'clock every day.",
          options: ["a lunch", "the lunch", "lunch"], answer: 2,
          hint: { en: "Meals: breakfast, lunch, dinner.", ru: "Приёмы пищи: breakfast, lunch, dinner.", uz: "Ovqatlanish: breakfast, lunch, dinner." },
          why: { en: "Meals take no article: have lunch.", ru: "С приёмами пищи артикль не нужен: have lunch.", uz: "Ovqatlanish vaqtlari artiklsiz: have lunch." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-articles-e7", kind: "mc", instr: CHOOSE,
          prompt: "Lola loves animals. She likes ___ very much.",
          options: ["cats", "the cats", "a cats"], answer: 0,
          wrong: {
            1: { en: "the cats = particular cats. Here we mean cats in general.", ru: "the cats — конкретные кошки. А здесь — кошки вообще.", uz: "the cats — aniq mushuklar. Bu yerda umuman mushuklar nazarda tutilgan." },
            2: { en: "a means one — it can't go with a plural.", ru: "a значит «один» — с множественным числом нельзя.", uz: "a “bitta” degani — ko‘plik bilan ishlatilmaydi." },
          },
          hint: { en: "All cats, in general.", ru: "Все кошки, в общем.", uz: "Umuman barcha mushuklar." },
          why: { en: "Plural nouns in general take no article: She likes cats.", ru: "Множественное число в общем смысле — без артикля: She likes cats.", uz: "Umumiy ma’nodagi ko‘plik — artiklsiz: She likes cats." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-articles-e8", kind: "fix", instr: FIX,
          sentence: "My sister is an teacher.", at: 3, answer: ["a"],
          hint: { en: "teacher starts with the sound /t/.", ru: "teacher начинается со звука /t/.", uz: "teacher /t/ tovushi bilan boshlanadi." },
          why: { en: "Consonant sound → a teacher.", ru: "Согласный звук → a teacher.", uz: "Undosh tovush → a teacher." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-articles-e9", kind: "fix", instr: FIX,
          sentence: "There is a sofa in the room. A sofa is new.", at: 7, answer: ["The"],
          hint: { en: "Is this the first or the second time?", ru: "Это первое или второе упоминание?", uz: "Bu birinchi martami yoki ikkinchi?" },
          why: { en: "We already know which sofa: The sofa is new.", ru: "Мы уже знаем, какой диван: The sofa is new.", uz: "Qaysi divan ekanini bilamiz: The sofa is new." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-articles-e10", kind: "fix", instr: FIX,
          sentence: "The earth goes round a sun.", at: 4, answer: ["the"],
          hint: { en: "How many suns does the earth have?", ru: "Сколько солнц у Земли?", uz: "Yerning nechta quyoshi bor?" },
          why: { en: "There is one sun for us: the sun.", ru: "Солнце одно: the sun.", uz: "Quyosh bitta: the sun." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-articles-e11", kind: "order", instr: ORDER,
          words: ["Her", "father", "is", "an", "engineer"], extra: ["a"],
          tr: { ru: "Её отец — инженер.", uz: "Uning otasi muhandis." },
          hint: { en: "a or an before engineer? One is extra.", ru: "a или an перед engineer? Одно лишнее.", uz: "engineer oldida a yoki an? Bittasi ortiqcha." },
          why: { en: "Her father is an engineer. — an before a vowel sound.", ru: "Her father is an engineer. — an перед гласным звуком.", uz: "Her father is an engineer. — unli tovushdan oldin an." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-articles-e12", kind: "order", instr: ORDER,
          words: ["They", "live", "in", "an", "old", "house"], extra: ["a"],
          tr: { ru: "Они живут в старом доме.", uz: "Ular eski uyda yashashadi." },
          hint: { en: "The article depends on the NEXT word: old.", ru: "Артикль зависит от СЛЕДУЮЩЕГО слова: old.", uz: "Artikl KEYINGI so‘zga bog‘liq: old." },
          why: { en: "an old house — old starts with a vowel sound.", ru: "an old house — old начинается с гласного звука.", uz: "an old house — old unli tovush bilan boshlanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-articles-e13", kind: "mc", instr: READ_Q,
          prompt: "Which floor is Aziz's flat on?",
          options: ["the first floor", "the second floor", "the third floor"], answer: 2,
          hint: { en: "Look at the second sentence.", ru: "Посмотрите на второе предложение.", uz: "Ikkinchi gapga qarang." },
          why: { en: "It is on the third floor of an old building.", ru: "It is on the third floor — на третьем этаже.", uz: "It is on the third floor — uchinchi qavatda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-articles-e14", kind: "mc", instr: READ_Q,
          prompt: "What is old in the kitchen?",
          options: ["the fridge", "the cooker", "the window"], answer: 1,
          hint: { en: "There is a new … and an old …", ru: "There is a new … and an old …", uz: "There is a new … and an old …" },
          why: { en: "There is a new fridge and an old cooker.", ru: "Холодильник новый, а плита старая: an old cooker.", uz: "Muzlatgich yangi, plita esa eski: an old cooker." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-articles-e15", kind: "mc", instr: READ_Q,
          prompt: "The text says: “There is a sofa… The sofa is blue.” Why the in the second sentence?",
          options: ["The sofa is big.", "We already know which sofa.", "There are many sofas."], answer: 1,
          hint: { en: "First mention → a; second mention → ?", ru: "Первое упоминание → a; второе → ?", uz: "Birinchi marta → a; ikkinchi marta → ?" },
          why: { en: "The sofa was mentioned before, so now we know which one: the.", ru: "Диван уже упоминался, мы знаем, о каком речь: the.", uz: "Divan avval tilga olingan, qaysi ekanini bilamiz: the." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-articles-e16", kind: "listen", instr: LISTEN,
          say: "There is a cat in our garden. The cat is under a tree.",
          prompt: "Where is the cat?",
          options: ["under a tree", "in the kitchen", "on the sofa"], answer: 0,
          hint: { en: "Listen to the second sentence.", ru: "Слушайте второе предложение.", uz: "Ikkinchi gapni tinglang." },
          why: { en: "The cat is under a tree — in the garden.", ru: "The cat is under a tree — под деревом в саду.", uz: "The cat is under a tree — bog‘dagi daraxt tagida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-articles-e17", kind: "dict", instr: DICT,
          say: "There is an old mirror in the bathroom.",
          answer: ["There is an old mirror in the bathroom.", "There's an old mirror in the bathroom."],
          hint: { en: "Listen for an before old.", ru: "Услышьте an перед old.", uz: "old oldidagi an ni eshiting." },
          why: { en: "an old mirror (vowel sound) … the bathroom (the only bathroom in this home).", ru: "an old mirror (гласный звук) … the bathroom (единственная ванная в доме).", uz: "an old mirror (unli tovush) … the bathroom (uydagi yagona vannaxona)." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Pay attention to the small words a, an and the — say them quickly and softly: /ə/, /ən/, /ðə/.",
          ru: "Послушайте и повторите. Обратите внимание на маленькие слова a, an и the — они произносятся быстро и безударно: /ə/, /ən/, /ðə/.",
          uz: "Tinglang va takrorlang. a, an va the kichik so‘zlariga e’tibor bering — ular tez va urg‘usiz aytiladi: /ə/, /ən/, /ðə/.",
        },
        lines: [
          { voice: "f", text: "There is a sofa in the living room.", tr: { ru: "В гостиной есть диван.", uz: "Mehmonxonada divan bor." } },
          { voice: "m", text: "The sofa is blue.", tr: { ru: "Диван синий.", uz: "Divan ko‘k." } },
          { voice: "f2", text: "My brother is an engineer.", tr: { ru: "Мой брат — инженер.", uz: "Akam muhandis." } },
          { voice: "m2", text: "We have dinner in the kitchen.", tr: { ru: "Мы ужинаем на кухне.", uz: "Biz oshxonada kechki ovqat qilamiz." } },
          { voice: "f", text: "The sun is hot today.", tr: { ru: "Сегодня солнце жаркое.", uz: "Bugun quyosh qizdiryapti." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about one room in your home. Use a / an when you name a thing for the first time and the when you talk about it again. Also write one sentence about a meal (no article!).",
          ru: "Напишите об одной комнате в вашем доме. Используйте a / an, когда называете предмет впервые, и the, когда говорите о нём снова. Добавьте одно предложение о еде (без артикля!).",
          uz: "Uyingizdagi bitta xona haqida yozing. Narsani birinchi marta aytganda a / an, yana tilga olganda the ishlating. Ovqatlanish haqida ham bitta gap yozing (artiklsiz!).",
        },
        tips: [
          { en: "a sofa → the sofa; an armchair → the armchair.", ru: "a sofa → the sofa; an armchair → the armchair.", uz: "a sofa → the sofa; an armchair → the armchair." },
          { en: "No article with names and meals: in Bukhara, have dinner.", ru: "Без артикля с названиями и приёмами пищи: in Bukhara, have dinner.", uz: "Nomlar va ovqatlanish bilan artiklsiz: in Bukhara, have dinner." },
        ],
        model: "We have a big kitchen in our flat in Bukhara. There is a table and an old cooker in it. The table is next to the window, and the cooker is near the door. There is also a fridge. The fridge is white. We have dinner in the kitchen every evening.",
        modelTr: {
          ru: "У нас в квартире в Бухаре большая кухня. Там стоят стол и старая плита. Стол рядом с окном, а плита — у двери. Ещё там есть холодильник. Холодильник белый. Каждый вечер мы ужинаем на кухне.",
          uz: "Buxorodagi kvartiramizda katta oshxona bor. Unda stol va eski plita bor. Stol deraza yonida, plita esa eshik yaqinida. Yana muzlatgich ham bor. Muzlatgich oq rangda. Har kuni kechqurun oshxonada kechki ovqat qilamiz.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-articles-q1", kind: "mc", instr: CHOOSE,
        prompt: "Take ___ umbrella — it's raining.",
        options: ["a", "an"], answer: 1,
        hint: { en: "umbrella starts with the sound /ʌ/.", ru: "umbrella начинается со звука /ʌ/.", uz: "umbrella /ʌ/ tovushi bilan boshlanadi." },
        why: { en: "Vowel sound → an umbrella.", ru: "Гласный звук → an umbrella.", uz: "Unli tovush → an umbrella." },
      },
      {
        id: "a1-articles-q2", kind: "fill", instr: { en: "Write a, an or the.", ru: "Впишите a, an или the.", uz: "a, an yoki the ni yozing." },
        prompt: "There is a lamp on my desk. ___ lamp is green.",
        answer: ["the"],
        tr: { ru: "На моём столе лампа. Лампа зелёная.", uz: "Stolimda chiroq bor. Chiroq yashil." },
        hint: { en: "Second mention.", ru: "Второе упоминание.", uz: "Ikkinchi marta tilga olinyapti." },
        why: { en: "First a lamp, then the lamp.", ru: "Сначала a lamp, потом the lamp.", uz: "Avval a lamp, keyin the lamp." },
      },
      {
        id: "a1-articles-q3", kind: "mc", instr: CHOOSE,
        prompt: "Ilhom works in a hospital. He is ___.",
        options: ["doctor", "a doctor", "doctors"], answer: 1,
        hint: { en: "Jobs need an article.", ru: "С профессией нужен артикль.", uz: "Kasb bilan artikl kerak." },
        why: { en: "He is a doctor. — jobs take a / an.", ru: "He is a doctor. — с профессией нужен a / an.", uz: "He is a doctor. — kasb bilan a / an keladi." },
      },
      {
        id: "a1-articles-q4", kind: "mc", instr: CHOOSE_SENT,
        prompt: "Which sentence is correct?",
        options: ["She lives in the Tashkent.", "She lives in Tashkent.", "She lives in a Tashkent."], answer: 1,
        hint: { en: "Names of cities…", ru: "Названия городов…", uz: "Shahar nomlari…" },
        why: { en: "City names take no article: in Tashkent.", ru: "С названиями городов артикль не нужен: in Tashkent.", uz: "Shahar nomlari artiklsiz: in Tashkent." },
      },
      {
        id: "a1-articles-q5", kind: "multi", instr: CHOOSE_ALL,
        prompt: "Which sentences are correct?",
        options: ["My mum is a teacher.", "I have a orange.", "The moon is bright tonight.", "We have breakfast at eight.", "She has an cat."], answer: [0, 2, 3],
        hint: { en: "Check a / an before each sound, and the with unique things.", ru: "Проверьте a / an перед звуком и the с единственными в мире вещами.", uz: "Tovushdan oldingi a / an ni va yagona narsalar bilan the ni tekshiring." },
        why: { en: "a teacher ✓, the moon ✓, have breakfast ✓. It should be an orange and a cat.", ru: "a teacher ✓, the moon ✓, have breakfast ✓. Правильно: an orange и a cat.", uz: "a teacher ✓, the moon ✓, have breakfast ✓. To‘g‘risi: an orange va a cat." },
      },
    ],
  },
  {
    id: "a1-plural-irr", level: "a1", unit: "a1-u6", title: "Irregular plurals",
    mins: 20, skills: ["grammar", "vocabulary", "listening"],
    goal: {
      en: "You will be able to use irregular plurals like men, women, children, people, teeth, feet, mice, sheep, fish, knives and shelves, with the right verb.",
      ru: "Вы научитесь использовать неправильные формы множественного числа — men, women, children, people, teeth, feet, mice, sheep, fish, knives, shelves — с правильным глаголом.",
      uz: "Siz men, women, children, people, teeth, feet, mice, sheep, fish, knives, shelves kabi noto‘g‘ri ko‘plik shakllarini to‘g‘ri fe’l bilan ishlatishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Regular plurals and -f → -ves", ru: "Обычное множественное число и -f → -ves", uz: "Oddiy ko‘plik va -f → -ves" },
        body: {
          en: "Most nouns just add -s: a lamp → two lamps. After s, sh, ch and x we add -es and say an extra syllable /ɪz/: box → boxes, glass → glasses. Consonant + y → -ies: family → families, but key → keys. Many nouns that end in -f or -fe change to -ves: shelf → shelves, knife → knives, wife → wives, leaf → leaves. Not all of them: roof → roofs.",
          ru: "Большинство существительных просто получают -s: a lamp → two lamps. После s, sh, ch и x добавляется -es и появляется лишний слог /ɪz/: box → boxes, glass → glasses. Согласная + y → -ies: family → families, но key → keys. Многие слова на -f или -fe меняют окончание на -ves: shelf → shelves, knife → knives, wife → wives, leaf → leaves. Но не все: roof → roofs.",
          uz: "Ko‘pchilik otlarga shunchaki -s qo‘shiladi: a lamp → two lamps. s, sh, ch va x dan keyin -es qo‘shiladi va qo‘shimcha /ɪz/ bo‘g‘ini eshitiladi: box → boxes, glass → glasses. Undosh + y → -ies: family → families, lekin key → keys. -f yoki -fe bilan tugaydigan ko‘p otlar -ves ga o‘zgaradi: shelf → shelves, knife → knives, wife → wives, leaf → leaves. Lekin hammasi emas: roof → roofs.",
        },
        rules: [
          { en: "+ s: lamp → lamps, key → keys", ru: "+ s: lamp → lamps, key → keys", uz: "+ s: lamp → lamps, key → keys" },
          { en: "+ es after s, sh, ch, x: box → boxes, dish → dishes", ru: "+ es после s, sh, ch, x: box → boxes, dish → dishes", uz: "s, sh, ch, x dan keyin + es: box → boxes, dish → dishes" },
          { en: "-f / -fe → -ves: shelf → shelves, knife → knives (the k is silent: /naɪvz/)", ru: "-f / -fe → -ves: shelf → shelves, knife → knives (k не читается: /naɪvz/)", uz: "-f / -fe → -ves: shelf → shelves, knife → knives (k o‘qilmaydi: /naɪvz/)" },
        ],
        pattern: "shelf → shelves · knife → knives · leaf → leaves · wife → wives",
      },
      {
        t: "explain",
        head: { en: "Irregular plurals: learn them by heart", ru: "Неправильные формы: выучите наизусть", uz: "Noto‘g‘ri ko‘plik: yod oling" },
        body: {
          en: "Some very common nouns change their vowel or add a different ending: man → men, woman → women, child → children, person → people, tooth → teeth, foot → feet, mouse → mice. Some stay the same: one sheep, ten sheep; one fish, two fish. These words are already plural, so never add -s: NOT childrens, mans, peoples, sheeps. A plural noun takes a plural verb: People are friendly. The children are at school.",
          ru: "Некоторые очень частые слова меняют гласную или получают другое окончание: man → men, woman → women, child → children, person → people, tooth → teeth, foot → feet, mouse → mice. Некоторые не меняются: one sheep, ten sheep; one fish, two fish. Эти формы уже во множественном числе, поэтому -s к ним не добавляется: НЕ childrens, mans, peoples, sheeps. С множественным числом нужен глагол во множественном числе: People are friendly. The children are at school.",
          uz: "Ba’zi juda ko‘p ishlatiladigan otlar unlisini o‘zgartiradi yoki boshqa qo‘shimcha oladi: man → men, woman → women, child → children, person → people, tooth → teeth, foot → feet, mouse → mice. Ba’zilari o‘zgarmaydi: one sheep, ten sheep; one fish, two fish. Bu shakllar allaqachon ko‘plikda, shuning uchun ularga -s qo‘shilmaydi: childrens, mans, peoples, sheeps — XATO. Ko‘plikdagi ot bilan ko‘plikdagi fe’l keladi: People are friendly. The children are at school.",
        },
        rules: [
          { en: "man → men · woman → women /ˈwɪm.ɪn/ · child → children", ru: "man → men · woman → women /ˈwɪm.ɪn/ · child → children", uz: "man → men · woman → women /ˈwɪm.ɪn/ · child → children" },
          { en: "person → people · tooth → teeth · foot → feet · mouse → mice", ru: "person → people · tooth → teeth · foot → feet · mouse → mice", uz: "person → people · tooth → teeth · foot → feet · mouse → mice" },
          { en: "Same form: one sheep → two sheep · one fish → two fish", ru: "Не меняются: one sheep → two sheep · one fish → two fish", uz: "O‘zgarmaydi: one sheep → two sheep · one fish → two fish" },
          { en: "people is plural: People are… (NOT People is…)", ru: "people — множественное число: People are… (НЕ People is…)", uz: "people — ko‘plik: People are… (People is… — XATO)" },
          { en: "Uncountable nouns have no plural at all: furniture, water, bread.", ru: "У неисчисляемых существительных нет множественного числа: furniture, water, bread.", uz: "Sanalmaydigan otlarning ko‘pligi yo‘q: furniture, water, bread." },
        ],
        pattern: "one man → two men · one person → two people · one sheep → two sheep",
      },
      {
        t: "examples",
        items: [
          { en: "There are three men in the photo.", tr: { ru: "На фото трое мужчин.", uz: "Suratda uchta erkak bor." }, hl: "men" },
          {
            en: "Two women live in the flat upstairs.", tr: { ru: "В квартире наверху живут две женщины.", uz: "Yuqoridagi kvartirada ikki ayol yashaydi." }, hl: "women",
            note: { en: "women sounds like /ˈwɪm.ɪn/ — the first o sounds like i.", ru: "women читается /ˈwɪm.ɪn/ — первая o звучит как «и».", uz: "women /ˈwɪm.ɪn/ deb o‘qiladi — birinchi o “i” kabi eshitiladi." },
          },
          { en: "The children are in the garden.", tr: { ru: "Дети в саду.", uz: "Bolalar bog‘da." }, hl: "children are" },
          { en: "Many people live in Tashkent.", tr: { ru: "В Ташкенте живёт много людей.", uz: "Toshkentda ko‘p odam yashaydi." }, hl: "people" },
          {
            en: "People are very friendly here.", tr: { ru: "Люди здесь очень дружелюбные.", uz: "Bu yerda odamlar juda samimiy." }, hl: "People are",
            note: { en: "people = plural, so are, not is.", ru: "people — множественное число, поэтому are, а не is.", uz: "people — ko‘plik, shuning uchun is emas, are." },
          },
          { en: "I brush my teeth twice a day.", tr: { ru: "Я чищу зубы два раза в день.", uz: "Men kuniga ikki marta tish yuvaman." }, hl: "teeth" },
          { en: "My feet are cold!", tr: { ru: "У меня замёрзли ноги!", uz: "Oyoqlarim muzlab qoldi!" }, hl: "feet are" },
          { en: "There are mice in the old house.", tr: { ru: "В старом доме есть мыши.", uz: "Eski uyda sichqonlar bor." }, hl: "mice" },
          {
            en: "My grandfather has fifty sheep.", tr: { ru: "У моего дедушки пятьдесят овец.", uz: "Bobomning ellikta qo‘yi bor." }, hl: "sheep",
            note: { en: "sheep never changes: one sheep, fifty sheep.", ru: "sheep не меняется: one sheep, fifty sheep.", uz: "sheep o‘zgarmaydi: one sheep, fifty sheep." },
          },
          { en: "There are two fish in the aquarium.", tr: { ru: "В аквариуме две рыбки.", uz: "Akvariumda ikkita baliq bor." }, hl: "fish" },
          { en: "Put the knives on the table, please.", tr: { ru: "Положи, пожалуйста, ножи на стол.", uz: "Iltimos, pichoqlarni stolga qo‘y." }, hl: "knives" },
          { en: "There are four shelves in the kitchen.", tr: { ru: "На кухне четыре полки.", uz: "Oshxonada to‘rtta javon bor." }, hl: "shelves" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "man", ipa: "/mæn/", pos: "noun", def: { en: "an adult male person. Plural: men /men/", ru: "взрослый мужчина. Мн. ч.: men /men/", uz: "voyaga yetgan erkak. Ko‘pligi: men /men/" }, tr: { ru: "мужчина", uz: "erkak" }, ex: "Two men work in the shop.", exTr: { ru: "В магазине работают двое мужчин.", uz: "Do‘konda ikki erkak ishlaydi." } },
          { w: "woman", ipa: "/ˈwʊm.ən/", pos: "noun", def: { en: "an adult female person. Plural: women /ˈwɪm.ɪn/", ru: "взрослая женщина. Мн. ч.: women /ˈwɪm.ɪn/", uz: "voyaga yetgan ayol. Ko‘pligi: women /ˈwɪm.ɪn/" }, tr: { ru: "женщина", uz: "ayol" }, ex: "The women are in the living room.", exTr: { ru: "Женщины в гостиной.", uz: "Ayollar mehmonxonada." } },
          { w: "child", ipa: "/tʃaɪld/", pos: "noun", def: { en: "a young boy or girl. Plural: children", ru: "мальчик или девочка. Мн. ч.: children", uz: "o‘g‘il yoki qiz bola. Ko‘pligi: children" }, tr: { ru: "ребёнок", uz: "bola" }, ex: "They have three children.", exTr: { ru: "У них трое детей.", uz: "Ularning uchta farzandi bor." } },
          { w: "person", ipa: "/ˈpɜː.sən/", pos: "noun", def: { en: "a man, woman or child. Plural: people", ru: "человек. Мн. ч.: people", uz: "inson, odam. Ko‘pligi: people" }, tr: { ru: "человек", uz: "odam, kishi" }, ex: "There is one person in the room.", exTr: { ru: "В комнате один человек.", uz: "Xonada bitta odam bor." } },
          { w: "tooth", ipa: "/tuːθ/", pos: "noun", def: { en: "one of the white things in your mouth. Plural: teeth", ru: "один из белых зубов во рту. Мн. ч.: teeth", uz: "og‘izdagi oq tishlardan biri. Ko‘pligi: teeth" }, tr: { ru: "зуб", uz: "tish" }, ex: "My baby sister has one tooth.", exTr: { ru: "У моей маленькой сестры один зуб.", uz: "Kichkina singlimning bitta tishi bor." } },
          { w: "foot", ipa: "/fʊt/", pos: "noun", def: { en: "the part of your leg you stand on. Plural: feet", ru: "ступня, на которой стоят. Мн. ч.: feet", uz: "oyoqning ustida turadigan qismi. Ko‘pligi: feet" }, tr: { ru: "ступня, нога", uz: "oyoq (panja)" }, ex: "My left foot hurts.", exTr: { ru: "У меня болит левая нога.", uz: "Chap oyog‘im og‘riyapti." } },
          { w: "mouse", ipa: "/maʊs/", pos: "noun", def: { en: "a small grey animal with a long tail. Plural: mice", ru: "маленький серый зверёк с длинным хвостом. Мн. ч.: mice", uz: "uzun dumli kichik kulrang hayvon. Ko‘pligi: mice" }, tr: { ru: "мышь", uz: "sichqon" }, ex: "Our cat likes to catch a mouse.", exTr: { ru: "Наша кошка любит ловить мышей.", uz: "Mushugimiz sichqon tutishni yaxshi ko‘radi." } },
          { w: "sheep", ipa: "/ʃiːp/", pos: "noun", def: { en: "a farm animal with wool. Plural: sheep", ru: "домашнее животное с шерстью. Мн. ч.: sheep", uz: "junli uy hayvoni. Ko‘pligi: sheep" }, tr: { ru: "овца", uz: "qo‘y" }, ex: "The sheep are in the field.", exTr: { ru: "Овцы в поле.", uz: "Qo‘ylar dalada." } },
          { w: "fish", ipa: "/fɪʃ/", pos: "noun", def: { en: "an animal that lives in water. Plural: fish", ru: "животное, которое живёт в воде. Мн. ч.: fish", uz: "suvda yashaydigan hayvon. Ko‘pligi: fish" }, tr: { ru: "рыба", uz: "baliq" }, ex: "I can see three fish in the river.", exTr: { ru: "Я вижу в реке трёх рыб.", uz: "Daryoda uchta baliqni ko‘ryapman." } },
          { w: "knife", ipa: "/naɪf/", pos: "noun", def: { en: "a thing for cutting food (the k is silent). Plural: knives", ru: "предмет для резки еды (k не читается). Мн. ч.: knives", uz: "ovqat kesadigan narsa (k o‘qilmaydi). Ko‘pligi: knives" }, tr: { ru: "нож", uz: "pichoq" }, ex: "This knife is very sharp.", exTr: { ru: "Этот нож очень острый.", uz: "Bu pichoq juda o‘tkir." } },
          { w: "shelf", ipa: "/ʃelf/", pos: "noun", def: { en: "a board on a wall for things. Plural: shelves", ru: "доска на стене для вещей. Мн. ч.: shelves", uz: "devordagi narsalar uchun taxta. Ko‘pligi: shelves" }, tr: { ru: "полка", uz: "javon" }, ex: "The shelves are full of books.", exTr: { ru: "Полки полны книг.", uz: "Javonlar kitobga to‘la." } },
          { w: "wife", ipa: "/waɪf/", pos: "noun", def: { en: "the woman a man is married to. Plural: wives", ru: "женщина, на которой женат мужчина. Мн. ч.: wives", uz: "erkakning turmush o‘rtog‘i. Ko‘pligi: wives" }, tr: { ru: "жена", uz: "xotin, rafiqa" }, ex: "My uncle and his wife live in Moscow.", exTr: { ru: "Мой дядя и его жена живут в Москве.", uz: "Amakim va uning rafiqasi Moskvada yashaydi." } },
          { w: "leaf", ipa: "/liːf/", pos: "noun", def: { en: "a flat green part of a tree. Plural: leaves", ru: "плоская зелёная часть дерева. Мн. ч.: leaves", uz: "daraxtning yassi yashil qismi. Ko‘pligi: leaves" }, tr: { ru: "лист (дерева)", uz: "barg" }, ex: "In autumn the leaves are yellow.", exTr: { ru: "Осенью листья жёлтые.", uz: "Kuzda barglar sariq bo‘ladi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Anna", voice: "f", text: "Timur, is your grandparents' house big?", tr: { ru: "Тимур, у твоих бабушки и дедушки большой дом?", uz: "Temur, buvang va bobongning uyi kattami?" } },
          { who: "Timur", voice: "m", text: "Yes, it is. Ten people live there: my grandparents, my uncle, his wife and their six children!", tr: { ru: "Да. Там живут десять человек: бабушка, дедушка, дядя, его жена и их шестеро детей!", uz: "Ha. U yerda o‘n kishi yashaydi: buvim, bobom, amakim, uning xotini va ularning oltita bolasi!" } },
          { who: "Anna", voice: "f", text: "Wow! Do they have animals?", tr: { ru: "Ого! А животные у них есть?", uz: "Voy! Hayvonlari bormi?" } },
          { who: "Timur", voice: "m", text: "Yes. They have twenty sheep and a lot of chickens. And there are fish in the river.", tr: { ru: "Да. У них двадцать овец и много кур. А в реке есть рыба.", uz: "Ha. Ularning yigirmata qo‘yi va ko‘p tovug‘i bor. Daryoda esa baliqlar bor." } },
          { who: "Anna", voice: "f", text: "Are there mice in the house?", tr: { ru: "А в доме есть мыши?", uz: "Uyda sichqonlar bormi?" } },
          { who: "Timur", voice: "m", text: "Yes, two mice live in the kitchen! But the cat doesn't see them.", tr: { ru: "Да, на кухне живут две мыши! Но кошка их не замечает.", uz: "Ha, oshxonada ikkita sichqon yashaydi! Lekin mushuk ularni ko‘rmaydi." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "There are three childrens in the garden.", right: "There are three children in the garden.",
            why: { en: "children is already plural — no -s.", ru: "children — уже множественное число, -s не нужно.", uz: "children allaqachon ko‘plik — -s kerak emas." },
          },
          {
            wrong: "People is very kind here.", right: "People are very kind here.",
            why: { en: "people is plural, so the verb is are. Russian «народ» and Uzbek “xalq” are singular — don't let them confuse you.", ru: "people — множественное число, поэтому are. Не путайте с русским «народ» (ед. ч.).", uz: "people — ko‘plik, shuning uchun are. O‘zbekcha “xalq” (birlik) bilan adashtirmang." },
          },
          {
            wrong: "I have two knifes.", right: "I have two knives.",
            why: { en: "knife → knives: -fe changes to -ves.", ru: "knife → knives: -fe меняется на -ves.", uz: "knife → knives: -fe -ves ga o‘zgaradi." },
          },
          {
            wrong: "My grandfather has ten sheeps.", right: "My grandfather has ten sheep.",
            why: { en: "sheep has the same form in the plural.", ru: "sheep во множественном числе не меняется.", uz: "sheep ko‘plikda o‘zgarmaydi." },
          },
          {
            wrong: "My foots are cold.", right: "My feet are cold.",
            why: { en: "foot → feet: the vowel changes, no -s.", ru: "foot → feet: меняется гласная, -s не добавляется.", uz: "foot → feet: unli o‘zgaradi, -s qo‘shilmaydi." },
          },
          {
            wrong: "I brush my tooths every day.", right: "I brush my teeth every day.",
            why: { en: "tooth → teeth, like foot → feet.", ru: "tooth → teeth, как foot → feet.", uz: "tooth → teeth, xuddi foot → feet kabi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-plural-irr-e1", kind: "mc", instr: CHOOSE,
          prompt: "one child, two ___",
          options: ["children", "childs", "childrens"], answer: 0,
          wrong: {
            1: { en: "child is irregular — it doesn't take -s.", ru: "child — неправильное слово, -s не получает.", uz: "child — noto‘g‘ri ot, -s olmaydi." },
            2: { en: "children is already plural — no extra -s.", ru: "children уже множественное число — лишнее -s.", uz: "children allaqachon ko‘plik — ortiqcha -s." },
          },
          hint: { en: "It ends in -ren.", ru: "Оканчивается на -ren.", uz: "-ren bilan tugaydi." },
          why: { en: "child → children.", ru: "child → children.", uz: "child → children." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-plural-irr-e2", kind: "match", instr: { en: "Match the singular with its plural.", ru: "Соедините единственное число с множественным.", uz: "Birlikni ko‘plik bilan moslang." },
          pairs: [
            { en: "man", m: { en: "men", ru: "men", uz: "men" } },
            { en: "woman", m: { en: "women", ru: "women", uz: "women" } },
            { en: "tooth", m: { en: "teeth", ru: "teeth", uz: "teeth" } },
            { en: "foot", m: { en: "feet", ru: "feet", uz: "feet" } },
            { en: "mouse", m: { en: "mice", ru: "mice", uz: "mice" } },
            { en: "person", m: { en: "people", ru: "people", uz: "people" } },
          ],
          hint: { en: "oo → ee in two of them.", ru: "В двух словах oo → ee.", uz: "Ikkitasida oo → ee." },
          why: { en: "man–men, woman–women, tooth–teeth, foot–feet, mouse–mice, person–people.", ru: "Запомните пары: man–men, woman–women, tooth–teeth, foot–feet, mouse–mice, person–people.", uz: "man–men, woman–women, tooth–teeth, foot–feet, mouse–mice, person–people." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-plural-irr-e3", kind: "fill", instr: { en: "Write the plural.", ru: "Напишите форму множественного числа.", uz: "Ko‘plik shaklini yozing." },
          prompt: "one knife, two ___",
          answer: ["knives"],
          hint: { en: "-fe → -ves", ru: "-fe → -ves", uz: "-fe → -ves" },
          why: { en: "knife → knives.", ru: "knife → knives: -fe меняется на -ves.", uz: "knife → knives: -fe -ves ga aylanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-plural-irr-e4", kind: "fill", instr: { en: "Write the plural.", ru: "Напишите форму множественного числа.", uz: "Ko‘plik shaklini yozing." },
          prompt: "There are three ___ on the wall. (shelf)",
          answer: ["shelves"],
          tr: { ru: "На стене три полки.", uz: "Devorda uchta javon bor." },
          hint: { en: "-f → -ves", ru: "-f → -ves", uz: "-f → -ves" },
          why: { en: "shelf → shelves.", ru: "shelf → shelves: -f меняется на -ves.", uz: "shelf → shelves: -f -ves ga aylanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-plural-irr-e5", kind: "mc", instr: CHOOSE,
          prompt: "one sheep, twenty ___",
          options: ["sheep", "sheeps", "sheepes"], answer: 0,
          hint: { en: "This word never changes.", ru: "Это слово не меняется.", uz: "Bu so‘z o‘zgarmaydi." },
          why: { en: "sheep is the same in the singular and plural.", ru: "sheep одинаково в единственном и множественном числе.", uz: "sheep birlikda ham, ko‘plikda ham bir xil." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-plural-irr-e6", kind: "multi", instr: { en: "Choose all the correct plurals.", ru: "Выберите все правильные формы множественного числа.", uz: "Barcha to‘g‘ri ko‘plik shakllarini tanlang." },
          prompt: "Which plurals are correct?",
          options: ["men", "childs", "feet", "mouses", "women", "toothes"], answer: [0, 2, 4],
          hint: { en: "Irregular nouns don't take -s or -es.", ru: "Неправильные слова не получают -s или -es.", uz: "Noto‘g‘ri otlar -s yoki -es olmaydi." },
          why: { en: "men, feet, women ✓. The others are children, mice, teeth.", ru: "men, feet, women ✓. Остальные правильно: children, mice, teeth.", uz: "men, feet, women ✓. Qolganlari to‘g‘risi: children, mice, teeth." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-plural-irr-e7", kind: "mc", instr: CHOOSE,
          prompt: "People ___ very friendly in Bukhara.",
          options: ["is", "are", "am"], answer: 1,
          wrong: {
            0: { en: "people looks singular, but it is plural.", ru: "people похоже на единственное число, но это множественное.", uz: "people birlikka o‘xshaydi, lekin ko‘plikda." },
          },
          hint: { en: "people = many persons.", ru: "people = много людей.", uz: "people = ko‘p odam." },
          why: { en: "people is plural: People are friendly.", ru: "people — множественное число: People are friendly.", uz: "people — ko‘plik: People are friendly." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-plural-irr-e8", kind: "fix", instr: FIX,
          sentence: "The childrens are in the garden.", at: 1, answer: ["children"],
          hint: { en: "Is the plural already there?", ru: "Множественное число уже есть?", uz: "Ko‘plik allaqachon bormi?" },
          why: { en: "children is already plural: The children are in the garden.", ru: "children — уже множественное число: The children are in the garden.", uz: "children — allaqachon ko‘plik: The children are in the garden." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-plural-irr-e9", kind: "fix", instr: FIX,
          sentence: "There are two mouses under the sofa.", at: 3, answer: ["mice"],
          hint: { en: "mouse has an irregular plural.", ru: "У mouse неправильная форма множественного числа.", uz: "mouse ning ko‘pligi noto‘g‘ri shaklda." },
          why: { en: "mouse → mice.", ru: "mouse → mice.", uz: "mouse → mice." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-plural-irr-e10", kind: "fix", instr: FIX,
          sentence: "Many people lives in this building.", at: 2, answer: ["live"],
          hint: { en: "people is plural. Which verb form?", ru: "people — множественное число. Какая форма глагола?", uz: "people — ko‘plik. Fe’lning qaysi shakli?" },
          why: { en: "people = they, so no -s: Many people live in this building.", ru: "people = they, поэтому глагол без -s: Many people live…", uz: "people = they, shuning uchun fe’l -s siz: Many people live…" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-plural-irr-e11", kind: "order", instr: ORDER,
          words: ["The", "women", "are", "in", "the", "kitchen"], extra: ["is"],
          tr: { ru: "Женщины на кухне.", uz: "Ayollar oshxonada." },
          hint: { en: "women is plural. One word is extra.", ru: "women — множественное число. Одно слово лишнее.", uz: "women — ko‘plik. Bitta so‘z ortiqcha." },
          why: { en: "The women are in the kitchen. — plural subject + are.", ru: "The women are in the kitchen. — подлежащее во мн. ч. + are.", uz: "The women are in the kitchen. — ko‘plikdagi ega + are." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-plural-irr-e12", kind: "order", instr: ORDER,
          words: ["My", "feet", "are", "very", "cold"], extra: ["foots"],
          tr: { ru: "У меня очень замёрзли ноги.", uz: "Oyoqlarim juda muzlab qoldi." },
          hint: { en: "foot → ? One word is wrong and extra.", ru: "foot → ? Одно слово неправильное и лишнее.", uz: "foot → ? Bitta so‘z noto‘g‘ri va ortiqcha." },
          why: { en: "My feet are very cold. — foots is not a word.", ru: "My feet are very cold. — слова foots не существует.", uz: "My feet are very cold. — foots degan so‘z yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-plural-irr-e13", kind: "listen", instr: LISTEN,
          say: "There are four people in my family, and we have two fish.",
          prompt: "How many fish do they have?",
          options: ["one", "two", "four"], answer: 1,
          wrong: {
            2: { en: "Four is the number of people in the family.", ru: "Четыре — это количество людей в семье.", uz: "To‘rt — oiladagi odamlar soni." },
          },
          hint: { en: "fish has no -s, so listen for the number.", ru: "У fish нет -s, поэтому слушайте число.", uz: "fish -s olmaydi, shuning uchun sonni tinglang." },
          why: { en: "…we have two fish.", ru: "…we have two fish — две рыбки.", uz: "…we have two fish — ikkita baliq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-plural-irr-e14", kind: "listen", instr: { en: "Listen. Is it one or more than one?", ru: "Послушайте. Один или больше?", uz: "Tinglang. Bittami yoki ko‘pmi?" },
          say: "The men are in the garden.",
          prompt: "How many men?",
          options: ["one man", "more than one man"], answer: 1,
          hint: { en: "man /æ/ or men /e/? Listen to the verb too.", ru: "man /æ/ или men /e/? Послушайте и глагол.", uz: "man /æ/ mi yoki men /e/ mi? Fe’lga ham quloq soling." },
          why: { en: "men /men/ and are = more than one.", ru: "men /men/ и are — больше одного.", uz: "men /men/ va are — bittadan ko‘p." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-plural-irr-e15", kind: "fill", instr: ONE_WORD,
          prompt: "Dilnoza has three ___, two girls and a boy.",
          answer: ["children"],
          tr: { ru: "У Дильнозы трое детей: две девочки и мальчик.", uz: "Dilnozaning uchta farzandi bor: ikki qiz va bir o‘g‘il." },
          hint: { en: "The plural of child.", ru: "Множественное число от child.", uz: "child ning ko‘pligi." },
          why: { en: "three children — child → children.", ru: "three children — трое детей: child → children.", uz: "three children — child → children." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-plural-irr-e16", kind: "fill", instr: ONE_WORD,
          prompt: "I go to the dentist because one of my ___ hurts.",
          answer: ["teeth"],
          tr: { ru: "Я иду к зубному врачу, потому что у меня болит один зуб.", uz: "Tish shifokoriga boraman, chunki tishlarimdan biri og‘riyapti." },
          hint: { en: "one of my + plural. tooth → ?", ru: "one of my + мн. ч. tooth → ?", uz: "one of my + ko‘plik. tooth → ?" },
          why: { en: "one of my teeth — after one of we use the plural.", ru: "one of my teeth — после one of нужно множественное число.", uz: "one of my teeth — one of dan keyin ko‘plik keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-plural-irr-e17", kind: "dict", instr: DICT,
          say: "Two women live next to us.",
          answer: ["Two women live next to us."],
          hint: { en: "women sounds like /ˈwɪm.ɪn/ but is spelled with o.", ru: "women звучит как /ˈwɪm.ɪn/, но пишется через o.", uz: "women /ˈwɪm.ɪn/ deb eshitiladi, lekin o bilan yoziladi." },
          why: { en: "Two women live next to us. — w-o-m-e-n.", ru: "Two women live next to us. — пишется w-o-m-e-n.", uz: "Two women live next to us. — w-o-m-e-n deb yoziladi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Notice the sound change: man /æ/ → men /e/, foot /ʊ/ → feet /iː/, woman /ʊ/ → women /ɪ/.",
          ru: "Послушайте и повторите. Обратите внимание на смену звука: man /æ/ → men /e/, foot /ʊ/ → feet /iː/, woman /ʊ/ → women /ɪ/.",
          uz: "Tinglang va takrorlang. Tovush o‘zgarishiga e’tibor bering: man /æ/ → men /e/, foot /ʊ/ → feet /iː/, woman /ʊ/ → women /ɪ/.",
        },
        lines: [
          { voice: "m", text: "One man, two men.", tr: { ru: "Один мужчина, двое мужчин.", uz: "Bir erkak, ikki erkak." } },
          { voice: "f", text: "One woman, two women.", tr: { ru: "Одна женщина, две женщины.", uz: "Bir ayol, ikki ayol." } },
          { voice: "m2", text: "One foot, two feet.", tr: { ru: "Одна нога, две ноги.", uz: "Bir oyoq, ikki oyoq." } },
          { voice: "f2", text: "The children are at school.", tr: { ru: "Дети в школе.", uz: "Bolalar maktabda." } },
          { voice: "f", text: "Many people live in our building.", tr: { ru: "В нашем доме живёт много людей.", uz: "Binomizda ko‘p odam yashaydi." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about the people and animals in your home or your grandparents' home. Use at least four irregular plurals (people, children, men, women, sheep, fish, mice…).",
          ru: "Напишите о людях и животных в вашем доме или в доме бабушки и дедушки. Используйте минимум четыре неправильные формы множественного числа (people, children, men, women, sheep, fish, mice…).",
          uz: "Uyingiz yoki buvi-buvangizning uyidagi odamlar va hayvonlar haqida yozing. Kamida to‘rtta noto‘g‘ri ko‘plik shaklini ishlating (people, children, men, women, sheep, fish, mice…).",
        },
        tips: [
          { en: "people / children + are, not is.", ru: "people / children + are, а не is.", uz: "people / children + are, is emas." },
          { en: "No -s on sheep, fish, children, people.", ru: "Без -s: sheep, fish, children, people.", uz: "sheep, fish, children, people -s olmaydi." },
        ],
        model: "Seven people live in my grandparents' house near Samarkand. There are three men, two women and two children. The children are my cousins. My grandfather has fifteen sheep, and there are fish in a small pond in the garden. In winter, two mice live in the kitchen!",
        modelTr: {
          ru: "В доме моих бабушки и дедушки под Самаркандом живут семь человек. Там трое мужчин, две женщины и двое детей. Дети — мои двоюродные братья и сёстры. У дедушки пятнадцать овец, а в маленьком пруду в саду есть рыба. Зимой на кухне живут две мыши!",
          uz: "Samarqand yaqinidagi buvim va bobomning uyida yetti kishi yashaydi. U yerda uchta erkak, ikkita ayol va ikkita bola bor. Bolalar — mening amakivachchalarim. Bobomning o‘n beshta qo‘yi bor, bog‘dagi kichik hovuzda esa baliqlar bor. Qishda oshxonada ikkita sichqon yashaydi!",
        },
      },
    ],
    quiz: [
      {
        id: "a1-plural-irr-q1", kind: "mc", instr: CHOOSE,
        prompt: "one man, two ___",
        options: ["mans", "men", "mens"], answer: 1,
        hint: { en: "Change the vowel.", ru: "Поменяйте гласную.", uz: "Unlini o‘zgartiring." },
        why: { en: "man → men.", ru: "man → men.", uz: "man → men." },
      },
      {
        id: "a1-plural-irr-q2", kind: "fill", instr: { en: "Write the plural.", ru: "Напишите форму множественного числа.", uz: "Ko‘plik shaklini yozing." },
        prompt: "In autumn the ___ on the trees are yellow and red. (leaf)",
        answer: ["leaves"],
        tr: { ru: "Осенью листья на деревьях жёлтые и красные.", uz: "Kuzda daraxtlardagi barglar sariq va qizil bo‘ladi." },
        hint: { en: "-f → -ves", ru: "-f → -ves", uz: "-f → -ves" },
        why: { en: "leaf → leaves.", ru: "leaf → leaves.", uz: "leaf → leaves." },
      },
      {
        id: "a1-plural-irr-q3", kind: "mc", instr: CHOOSE,
        prompt: "The people in my building ___ very nice.",
        options: ["is", "are"], answer: 1,
        hint: { en: "people = plural.", ru: "people — множественное число.", uz: "people — ko‘plik." },
        why: { en: "The people … are very nice.", ru: "people — множественное число: The people … are very nice.", uz: "people — ko‘plik: The people … are very nice." },
      },
      {
        id: "a1-plural-irr-q4", kind: "fix", instr: FIX,
        sentence: "I clean my tooths every morning.", at: 3, answer: ["teeth"],
        hint: { en: "tooth → ?", ru: "tooth → ?", uz: "tooth → ?" },
        why: { en: "tooth → teeth: I clean my teeth every morning.", ru: "Множественное число от tooth — teeth: I clean my teeth every morning.", uz: "tooth → teeth: I clean my teeth every morning." },
      },
      {
        id: "a1-plural-irr-q5", kind: "order", instr: ORDER,
        words: ["My", "uncle", "has", "forty", "sheep"], extra: ["sheeps"],
        tr: { ru: "У моего дяди сорок овец.", uz: "Amakimning qirqta qo‘yi bor." },
        hint: { en: "sheep doesn't change. One word is extra.", ru: "sheep не меняется. Одно слово лишнее.", uz: "sheep o‘zgarmaydi. Bitta so‘z ortiqcha." },
        why: { en: "My uncle has forty sheep. — sheeps is not a word.", ru: "My uncle has forty sheep. — sheeps не существует.", uz: "My uncle has forty sheep. — sheeps degan so‘z yo‘q." },
      },
    ],
  },
  {
    id: "a1-my-room", level: "a1", unit: "a1-u6", title: "Writing: my home",
    mins: 25, skills: ["writing", "reading", "grammar"],
    goal: {
      en: "You will be able to write a short paragraph (50+ words) about your home or room, with a clear start, details and finish.",
      ru: "Вы сможете написать короткий абзац (50+ слов) о своём доме или комнате с понятным началом, деталями и концовкой.",
      uz: "Siz uyingiz yoki xonangiz haqida aniq boshlanish, tafsilotlar va yakunga ega qisqa matn (50+ so‘z) yoza olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "A paragraph: start, details, finish", ru: "Абзац: начало, детали, концовка", uz: "Matn: boshlanish, tafsilotlar, yakun" },
        body: {
          en: "A good short text about your home has three parts. START: one sentence that says what and where — I live in a flat in Tashkent. DETAILS: 3–5 sentences about the rooms and things, with There is / There are, prepositions and adjectives. Move around the room in one direction (door → window → walls → floor), so the reader can 'see' it. FINISH: one sentence about your feelings — I love my room because it is quiet.",
          ru: "Хороший короткий текст о доме состоит из трёх частей. НАЧАЛО: одно предложение — что и где: I live in a flat in Tashkent. ДЕТАЛИ: 3–5 предложений о комнатах и предметах с There is / There are, предлогами и прилагательными. Описывайте комнату по порядку, в одном направлении (дверь → окно → стены → пол), чтобы читатель мог её «увидеть». КОНЦОВКА: одно предложение о ваших чувствах: I love my room because it is quiet.",
          uz: "Uy haqidagi yaxshi qisqa matn uch qismdan iborat. BOSHLANISH: nima va qayerda ekanini aytadigan bitta gap: I live in a flat in Tashkent. TAFSILOTLAR: There is / There are, predloglar va sifatlar bilan xonalar va narsalar haqida 3–5 ta gap. Xonani bir yo‘nalishda tasvirlang (eshik → deraza → devorlar → pol), shunda o‘quvchi uni “ko‘ra” oladi. YAKUN: his-tuyg‘ularingiz haqida bitta gap: I love my room because it is quiet.",
        },
        rules: [
          { en: "Start: I live in a … in … / My room is …", ru: "Начало: I live in a … in … / My room is …", uz: "Boshlanish: I live in a … in … / My room is …" },
          { en: "Details: There is a … next to … / There are two … on …", ru: "Детали: There is a … next to … / There are two … on …", uz: "Tafsilotlar: There is a … next to … / There are two … on …" },
          { en: "Finish: I love / like my … because …", ru: "Концовка: I love / like my … because …", uz: "Yakun: I love / like my … because …" },
        ],
        pattern: "START (1 sentence) → DETAILS (3–5 sentences) → FINISH (1 sentence)",
      },
      {
        t: "explain",
        head: { en: "Linking words and adjectives", ru: "Слова-связки и прилагательные", uz: "Bog‘lovchilar va sifatlar" },
        body: {
          en: "Short sentences are fine, but join some of them. and adds information, but shows a contrast, because gives a reason, also means 'too' and goes before the main verb. Adjectives make your text alive: a small, bright room; a soft red carpet. In English the adjective goes BEFORE the noun and never takes -s. Don't start every sentence with There is — start some with the place: On the wall, there is a map.",
          ru: "Короткие предложения — это нормально, но некоторые стоит соединять. and добавляет информацию, but показывает противопоставление, because объясняет причину, also значит «тоже, также» и стоит перед основным глаголом. Прилагательные оживляют текст: a small, bright room; a soft red carpet. В английском прилагательное стоит ПЕРЕД существительным и не получает -s. Не начинайте каждое предложение с There is — иногда начинайте с места: On the wall, there is a map.",
          uz: "Qisqa gaplar yaxshi, lekin ba’zilarini bog‘lang. and ma’lumot qo‘shadi, but zidlikni bildiradi, because sababni aytadi, also “ham” degani va asosiy fe’ldan oldin keladi. Sifatlar matnni jonlantiradi: a small, bright room; a soft red carpet. Ingliz tilida sifat otdan OLDIN keladi va -s olmaydi. Har bir gapni There is bilan boshlamang — ba’zan joydan boshlang: On the wall, there is a map.",
        },
        rules: [
          { en: "and · but · because · also: My room is small, but it is cosy.", ru: "and · but · because · also: My room is small, but it is cosy.", uz: "and · but · because · also: My room is small, but it is cosy." },
          { en: "Adjective + noun: a big window (NOT a window big).", ru: "Прилагательное + существительное: a big window (НЕ a window big).", uz: "Sifat + ot: a big window (a window big — XATO)." },
          { en: "No -s on adjectives: two big beds (NOT bigs).", ru: "Прилагательные без -s: two big beds (НЕ bigs).", uz: "Sifatlar -s olmaydi: two big beds (bigs — XATO)." },
          { en: "because + subject + verb: because it is quiet (NOT because is quiet).", ru: "because + подлежащее + глагол: because it is quiet (НЕ because is quiet).", uz: "because + ega + fe’l: because it is quiet (because is quiet — XATO)." },
        ],
      },
      {
        t: "examples",
        items: [
          {
            en: "I live in a flat on the fourth floor.", tr: { ru: "Я живу в квартире на четвёртом этаже.", uz: "Men to‘rtinchi qavatdagi kvartirada yashayman." }, hl: "I live in a flat",
            note: { en: "A good START: what and where.", ru: "Хорошее НАЧАЛО: что и где.", uz: "Yaxshi BOSHLANISH: nima va qayerda." },
          },
          { en: "My room is small, but it is very cosy.", tr: { ru: "Моя комната маленькая, но очень уютная.", uz: "Xonam kichik, lekin juda shinam." }, hl: "but" },
          { en: "There is a big wardrobe next to the door.", tr: { ru: "Рядом с дверью большой шкаф.", uz: "Eshik yonida katta shkaf bor." }, hl: "a big wardrobe" },
          { en: "There are two shelves on the wall.", tr: { ru: "На стене две полки.", uz: "Devorda ikkita javon bor." }, hl: "There are" },
          {
            en: "On the floor, there is a soft red carpet.", tr: { ru: "На полу мягкий красный ковёр.", uz: "Polda yumshoq qizil gilam bor." }, hl: "a soft red carpet",
            note: { en: "Two adjectives, both before the noun.", ru: "Два прилагательных, оба перед существительным.", uz: "Ikkita sifat, ikkalasi ham otdan oldin." },
          },
          {
            en: "In front of the window, there is a desk.", tr: { ru: "Перед окном стоит письменный стол.", uz: "Derazaning oldida yozuv stoli bor." }, hl: "In front of the window",
            note: { en: "Start with the place for variety.", ru: "Начните с места, чтобы текст не был однообразным.", uz: "Matn bir xil bo‘lmasligi uchun joydan boshlang." },
          },
          { en: "My bed is between the wardrobe and the window.", tr: { ru: "Моя кровать между шкафом и окном.", uz: "Karavotim shkaf bilan deraza orasida." }, hl: "between" },
          { en: "I also have a small armchair.", tr: { ru: "Ещё у меня есть маленькое кресло.", uz: "Mening kichkina kreslom ham bor." }, hl: "also" },
          {
            en: "I love my room because it is quiet.", tr: { ru: "Я люблю свою комнату, потому что в ней тихо.", uz: "Men xonamni yaxshi ko‘raman, chunki u tinch." }, hl: "because",
            note: { en: "A good FINISH: your feeling + a reason.", ru: "Хорошая КОНЦОВКА: ваше чувство + причина.", uz: "Yaxshi YAKUN: his-tuyg‘u + sabab." },
          },
          { en: "It is my favourite place in the house.", tr: { ru: "Это моё любимое место в доме.", uz: "Bu uydagi eng sevimli joyim." }, hl: "favourite" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "cosy", ipa: "/ˈkəʊ.zi/", pos: "adjective", def: { en: "warm, comfortable and nice to be in", ru: "тёплый, удобный, в нём приятно находиться", uz: "iliq, qulay va ichida bo‘lish yoqimli" }, tr: { ru: "уютный", uz: "shinam" }, ex: "Our living room is small and cosy.", exTr: { ru: "Наша гостиная маленькая и уютная.", uz: "Mehmonxonamiz kichik va shinam." } },
          { w: "quiet", ipa: "/ˈkwaɪ.ət/", pos: "adjective", def: { en: "with little or no noise", ru: "с малым количеством шума или без него", uz: "shovqinsiz yoki kam shovqinli" }, tr: { ru: "тихий", uz: "tinch, jimjit" }, ex: "My street is very quiet at night.", exTr: { ru: "Ночью на моей улице очень тихо.", uz: "Kechasi ko‘chamiz juda tinch." } },
          { w: "bright", ipa: "/braɪt/", pos: "adjective", def: { en: "full of light", ru: "полный света", uz: "yorug‘likka to‘la" }, tr: { ru: "светлый", uz: "yorug‘" }, ex: "The kitchen is bright in the morning.", exTr: { ru: "Утром на кухне светло.", uz: "Ertalab oshxona yorug‘ bo‘ladi." } },
          { w: "comfortable", ipa: "/ˈkʌmf.tə.bəl/", pos: "adjective", def: { en: "nice to sit or lie on", ru: "на нём удобно сидеть или лежать", uz: "o‘tirish yoki yotish qulay" }, tr: { ru: "удобный", uz: "qulay" }, ex: "This armchair is very comfortable.", exTr: { ru: "Это кресло очень удобное.", uz: "Bu kreslo juda qulay." } },
          { w: "modern", ipa: "/ˈmɒd.ən/", pos: "adjective", def: { en: "new and in today's style", ru: "новый, в современном стиле", uz: "yangi, bugungi uslubda" }, tr: { ru: "современный", uz: "zamonaviy" }, ex: "They live in a modern building.", exTr: { ru: "Они живут в современном доме.", uz: "Ular zamonaviy binoda yashashadi." } },
          { w: "desk", ipa: "/desk/", pos: "noun", def: { en: "a table where you study or work", ru: "стол для учёбы или работы", uz: "o‘qish yoki ishlash uchun stol" }, tr: { ru: "письменный стол", uz: "yozuv stoli" }, ex: "My laptop is on the desk.", exTr: { ru: "Мой ноутбук на столе.", uz: "Noutbukim stol ustida." } },
          { w: "bed", ipa: "/bed/", pos: "noun", def: { en: "the furniture you sleep on", ru: "мебель, на которой спят", uz: "ustida uxlanadigan mebel" }, tr: { ru: "кровать", uz: "karavot" }, ex: "My bed is next to the wall.", exTr: { ru: "Моя кровать у стены.", uz: "Karavotim devor yonida." } },
          { w: "curtains", ipa: "/ˈkɜː.tənz/", pos: "noun (plural)", def: { en: "pieces of cloth that cover a window", ru: "ткань, которая закрывает окно", uz: "derazani yopib turadigan mato" }, tr: { ru: "шторы", uz: "pardalar" }, ex: "The curtains in my room are blue.", exTr: { ru: "Шторы в моей комнате синие.", uz: "Xonamdagi pardalar ko‘k." } },
          { w: "corner", ipa: "/ˈkɔː.nə/", pos: "noun", def: { en: "the place where two walls meet", ru: "место, где встречаются две стены", uz: "ikki devor tutashgan joy" }, tr: { ru: "угол", uz: "burchak" }, ex: "There is a lamp in the corner.", exTr: { ru: "В углу стоит лампа.", uz: "Burchakda chiroq bor." } },
          { w: "favourite", ipa: "/ˈfeɪ.vər.ɪt/", pos: "adjective", def: { en: "the one you like best", ru: "тот, который нравится больше всего", uz: "eng ko‘p yoqadigan" }, tr: { ru: "любимый", uz: "sevimli" }, ex: "The balcony is my favourite place.", exTr: { ru: "Балкон — моё любимое место.", uz: "Balkon — mening sevimli joyim." } },
          { w: "also", ipa: "/ˈɔːl.səʊ/", pos: "adverb", def: { en: "too, as well; goes before the main verb", ru: "тоже, также; стоит перед основным глаголом", uz: "ham, shuningdek; asosiy fe’ldan oldin keladi" }, tr: { ru: "также, тоже", uz: "ham" }, ex: "We also have a small garden.", exTr: { ru: "У нас также есть маленький сад.", uz: "Bizning kichkina bog‘imiz ham bor." } },
          { w: "because", ipa: "/bɪˈkɒz/", pos: "conjunction", def: { en: "it gives the reason for something", ru: "вводит причину", uz: "sababni bildiradi" }, tr: { ru: "потому что", uz: "chunki" }, ex: "I like my flat because it is near the park.", exTr: { ru: "Мне нравится моя квартира, потому что она рядом с парком.", uz: "Kvartiram menga yoqadi, chunki u bog‘ yaqinida." } },
        ],
      },
      {
        t: "reading",
        title: "My room — by Dilnoza",
        text: "My name is Dilnoza, and I live in Samarkand. Our flat is on the second floor of a new building. It has three rooms, a kitchen and a small balcony.\nMy room is not big, but it is bright and cosy. There is a big window opposite the door, and there are green curtains on it. My bed is next to the window. There is a white wardrobe in the corner, and there are two shelves with books on the wall. In front of the window, there is a desk with a lamp. On the floor, there is an old red carpet from my grandmother.\nI love my room because it is quiet. I do my homework and read books there. It is my favourite place in the flat!",
        tr: {
          ru: "Меня зовут Дильноза, я живу в Самарканде. Наша квартира на втором этаже нового дома. В ней три комнаты, кухня и маленький балкон.\nМоя комната небольшая, но светлая и уютная. Напротив двери большое окно, на нём зелёные шторы. Моя кровать рядом с окном. В углу стоит белый шкаф, а на стене — две полки с книгами. Перед окном стоит письменный стол с лампой. На полу — старый красный ковёр от бабушки.\nЯ люблю свою комнату, потому что в ней тихо. Я делаю там уроки и читаю книги. Это моё любимое место в квартире!",
          uz: "Mening ismim Dilnoza, men Samarqandda yashayman. Kvartiramiz yangi binoning ikkinchi qavatida. Unda uchta xona, oshxona va kichkina balkon bor.\nXonam katta emas, lekin yorug‘ va shinam. Eshikning qarshisida katta deraza bor, unda yashil pardalar osilgan. Karavotim deraza yonida. Burchakda oq shkaf, devorda esa kitobli ikkita javon bor. Derazaning oldida chiroqli yozuv stoli turibdi. Polda buvimdan qolgan eski qizil gilam bor.\nMen xonamni yaxshi ko‘raman, chunki u tinch. U yerda uy vazifamni bajaraman va kitob o‘qiyman. Bu kvartiradagi eng sevimli joyim!",
        },
        note: {
          en: "Look at the three parts: START (paragraph 1), DETAILS (paragraph 2) and FINISH (paragraph 3). Underline every adjective and every preposition of place.",
          ru: "Обратите внимание на три части: НАЧАЛО (1-й абзац), ДЕТАЛИ (2-й абзац) и КОНЦОВКА (3-й абзац). Подчеркните все прилагательные и все предлоги места.",
          uz: "Uch qismga e’tibor bering: BOSHLANISH (1-xatboshi), TAFSILOTLAR (2-xatboshi) va YAKUN (3-xatboshi). Barcha sifatlar va joy predloglarining tagiga chizing.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "There is a window big in my room.", right: "There is a big window in my room.",
            why: { en: "The adjective goes before the noun: a big window.", ru: "Прилагательное стоит перед существительным: a big window.", uz: "Sifat otdan oldin keladi: a big window." },
          },
          {
            wrong: "I have two bigs beds.", right: "I have two big beds.",
            why: { en: "Adjectives never take -s, even with plural nouns.", ru: "Прилагательные никогда не получают -s, даже с множественным числом. (В русском прилагательное меняется — в английском нет.)", uz: "Sifatlar ko‘plikdagi ot bilan ham hech qachon -s olmaydi." },
          },
          {
            wrong: "I like my room because is quiet.", right: "I like my room because it is quiet.",
            why: { en: "After because you need a full clause with a subject: because it is quiet. Russian and Uzbek can drop it — English can't.", ru: "После because нужно полное предложение с подлежащим: because it is quiet. В русском «потому что тихо» можно без подлежащего, в английском — нет.", uz: "because dan keyin egali to‘liq gap kerak: because it is quiet. O‘zbekchada ega tushib qolishi mumkin, inglizchada — yo‘q." },
          },
          {
            wrong: "In my room is a sofa.", right: "In my room there is a sofa.",
            why: { en: "To say something exists in a place, use there is / there are.", ru: "Чтобы сказать, что что-то есть в каком-то месте, нужен оборот there is / there are.", uz: "Biror joyda nimadir borligini aytish uchun there is / there are kerak." },
          },
          {
            wrong: "My flat have a small balcony.", right: "My flat has a small balcony.",
            why: { en: "My flat = it, so has.", ru: "My flat = it, поэтому has.", uz: "My flat = it, shuning uchun has." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-my-room-e1", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is a good START for a text about your home?",
          options: ["There is a lamp on the desk.", "I live in a small house in Bukhara.", "That's why I love it."], answer: 1,
          wrong: {
            0: { en: "This is a detail — it belongs in the middle.", ru: "Это деталь — ей место в середине.", uz: "Bu tafsilot — u o‘rtada bo‘lishi kerak." },
            2: { en: "This sounds like a finish.", ru: "Это похоже на концовку.", uz: "Bu yakunga o‘xshaydi." },
          },
          hint: { en: "A start says what and where.", ru: "Начало говорит, что и где.", uz: "Boshlanish nima va qayerda ekanini aytadi." },
          why: { en: "I live in a small house in Bukhara. — it tells the reader what the text is about.", ru: "I live in a small house in Bukhara. — сразу ясно, о чём текст.", uz: "I live in a small house in Bukhara. — matn nima haqida ekani darhol tushunarli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-room-e2", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is a good FINISH?",
          options: ["My bed is next to the door.", "I love my room because it is bright and quiet.", "There are two shelves."], answer: 1,
          hint: { en: "A finish gives your feeling.", ru: "Концовка выражает ваше отношение.", uz: "Yakun his-tuyg‘ungizni bildiradi." },
          why: { en: "A feeling + a reason with because is a strong finish.", ru: "Чувство + причина с because — хорошая концовка.", uz: "His-tuyg‘u + because bilan sabab — yaxshi yakun." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-room-e3", kind: "fill", instr: { en: "Write and, but or because.", ru: "Впишите and, but или because.", uz: "and, but yoki because ni yozing." },
          prompt: "My room is small, ___ it is very cosy.",
          answer: ["but"],
          tr: { ru: "Моя комната маленькая, но очень уютная.", uz: "Xonam kichik, lekin juda shinam." },
          hint: { en: "small (−) and cosy (+): a contrast.", ru: "small (−) и cosy (+): противопоставление.", uz: "small (−) va cosy (+): zidlik." },
          why: { en: "Contrast → but.", ru: "Противопоставление → but.", uz: "Zidlik → but." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-room-e4", kind: "fill", instr: { en: "Write and, but or because.", ru: "Впишите and, but или because.", uz: "and, but yoki because ni yozing." },
          prompt: "I like our balcony ___ I can see the mountains from there.",
          answer: ["because"],
          tr: { ru: "Мне нравится наш балкон, потому что оттуда видны горы.", uz: "Balkonimiz menga yoqadi, chunki u yerdan tog‘lar ko‘rinadi." },
          hint: { en: "The second part gives a reason.", ru: "Вторая часть объясняет причину.", uz: "Ikkinchi qism sababni aytadi." },
          why: { en: "Reason → because.", ru: "Причина → because.", uz: "Sabab → because." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-room-e5", kind: "mc", instr: CHOOSE,
          prompt: "There is a bed ___ a wardrobe in my room.",
          options: ["and", "but", "because"], answer: 0,
          hint: { en: "We are adding one more thing.", ru: "Мы добавляем ещё один предмет.", uz: "Yana bitta narsa qo‘shyapmiz." },
          why: { en: "Adding information → and.", ru: "Добавляем информацию → and.", uz: "Ma’lumot qo‘shish → and." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-room-e6", kind: "mc", instr: CHOOSE,
          prompt: "I have a desk in my room. I ___ have a small armchair.",
          options: ["also", "but", "because"], answer: 0,
          hint: { en: "= too. It goes before the verb have.", ru: "= тоже. Стоит перед глаголом have.", uz: "= ham. have fe’lidan oldin keladi." },
          why: { en: "also adds information and goes before the main verb: I also have…", ru: "also добавляет информацию и стоит перед основным глаголом: I also have…", uz: "also ma’lumot qo‘shadi va asosiy fe’ldan oldin keladi: I also have…" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-room-e7", kind: "fill", instr: ONE_WORD,
          prompt: "___ the wall, there is a picture of Bukhara.",
          answer: ["On"],
          tr: { ru: "На стене висит картина с видом Бухары.", uz: "Devorda Buxoro rasmi bor." },
          hint: { en: "A wall is a surface.", ru: "Стена — поверхность.", uz: "Devor — yuza." },
          why: { en: "On the wall, there is… — starting with the place makes the text varied.", ru: "On the wall, there is… — начало с места делает текст разнообразнее.", uz: "On the wall, there is… — joydan boshlash matnni rang-barang qiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-room-e8", kind: "order", instr: ORDER,
          words: ["I", "have", "a", "small", "blue", "armchair"], extra: ["blues"],
          tr: { ru: "У меня маленькое синее кресло.", uz: "Mening kichkina ko‘k kreslom bor." },
          hint: { en: "Size, then colour, then the noun.", ru: "Сначала размер, потом цвет, потом существительное.", uz: "Avval o‘lcham, keyin rang, keyin ot." },
          why: { en: "I have a small blue armchair. — adjectives before the noun, no -s.", ru: "I have a small blue armchair. — прилагательные перед существительным, без -s.", uz: "I have a small blue armchair. — sifatlar otdan oldin, -s siz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-room-e9", kind: "order", instr: ORDER,
          words: ["Our", "kitchen", "has", "a", "new", "fridge"], extra: ["have"],
          tr: { ru: "На нашей кухне новый холодильник.", uz: "Oshxonamizda yangi muzlatgich bor." },
          hint: { en: "Our kitchen = it. One word is extra.", ru: "Our kitchen = it. Одно слово лишнее.", uz: "Our kitchen = it. Bitta so‘z ortiqcha." },
          why: { en: "Our kitchen has a new fridge. — it → has.", ru: "Our kitchen has a new fridge. — kitchen = it, поэтому has.", uz: "Our kitchen has a new fridge. — it → has." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-room-e10", kind: "fix", instr: FIX,
          sentence: "There are two bigs windows in the living room.", at: 3, answer: ["big"],
          hint: { en: "Adjectives don't change in the plural.", ru: "Прилагательные не меняются во множественном числе.", uz: "Sifatlar ko‘plikda o‘zgarmaydi." },
          why: { en: "two big windows — no -s on the adjective.", ru: "two big windows — у прилагательного нет -s.", uz: "two big windows — sifat -s olmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-room-e11", kind: "fix", instr: FIX,
          sentence: "My flat have a small balcony.", at: 2, answer: ["has"],
          hint: { en: "My flat = it.", ru: "My flat = it.", uz: "My flat = it." },
          why: { en: "it → has: My flat has a small balcony.", ru: "flat = it, поэтому has: My flat has a small balcony.", uz: "it → has: My flat has a small balcony." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-room-e12", kind: "mc", instr: READ_Q,
          prompt: "Where is Dilnoza's desk?",
          options: ["next to the door", "in front of the window", "in the corner"], answer: 1,
          wrong: {
            2: { en: "The wardrobe is in the corner.", ru: "В углу стоит шкаф.", uz: "Burchakda shkaf turibdi." },
          },
          hint: { en: "Find the word desk in paragraph 2.", ru: "Найдите слово desk во 2-м абзаце.", uz: "2-xatboshidan desk so‘zini toping." },
          why: { en: "In front of the window, there is a desk with a lamp.", ru: "In front of the window, there is a desk — стол перед окном.", uz: "In front of the window, there is a desk — stol derazaning oldida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-room-e13", kind: "multi", instr: { en: "Choose all the things in Dilnoza's room.", ru: "Выберите всё, что есть в комнате Дильнозы.", uz: "Dilnozaning xonasidagi barcha narsalarni tanlang." },
          prompt: "What is in Dilnoza's room?",
          options: ["a white wardrobe", "a sofa", "green curtains", "a red carpet", "a TV"], answer: [0, 2, 3],
          hint: { en: "Read paragraph 2 again.", ru: "Перечитайте 2-й абзац.", uz: "2-xatboshini qayta o‘qing." },
          why: { en: "The text names a white wardrobe, green curtains and a red carpet. There is no sofa or TV.", ru: "В тексте есть белый шкаф, зелёные шторы и красный ковёр. Дивана и телевизора нет.", uz: "Matnda oq shkaf, yashil pardalar va qizil gilam bor. Divan va televizor yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-room-e14", kind: "mc", instr: READ_Q,
          prompt: "Why does Dilnoza love her room?",
          options: ["because it is big", "because it is quiet", "because it has a balcony"], answer: 1,
          wrong: {
            0: { en: "Her room is not big.", ru: "Её комната небольшая.", uz: "Uning xonasi katta emas." },
            2: { en: "The flat has a balcony, but that's not her reason.", ru: "Балкон есть в квартире, но причина не в нём.", uz: "Balkon kvartirada bor, lekin sabab bu emas." },
          },
          hint: { en: "Look for because in the last paragraph.", ru: "Найдите because в последнем абзаце.", uz: "Oxirgi xatboshidan because ni toping." },
          why: { en: "I love my room because it is quiet.", ru: "I love my room because it is quiet — потому что в ней тихо.", uz: "I love my room because it is quiet — chunki u tinch." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-room-e15", kind: "order", instr: { en: "Put the sentences in order: start, detail, finish.", ru: "Расставьте предложения по порядку: начало, деталь, концовка.", uz: "Gaplarni tartibga soling: boshlanish, tafsilot, yakun." },
          words: ["I live in a flat in Tashkent.", "There is a sofa and a TV in the living room.", "I love my home because it is warm."],
          tr: { ru: "Я живу в квартире в Ташкенте. В гостиной есть диван и телевизор. Я люблю свой дом, потому что в нём тепло.", uz: "Men Toshkentda kvartirada yashayman. Mehmonxonada divan va televizor bor. Uyimni yaxshi ko‘raman, chunki u issiq." },
          hint: { en: "What and where → a detail → a feeling.", ru: "Что и где → деталь → чувство.", uz: "Nima va qayerda → tafsilot → his-tuyg‘u." },
          why: { en: "Start (I live in…), detail (There is…), finish (I love… because…).", ru: "Начало (I live in…), деталь (There is…), концовка (I love… because…).", uz: "Boshlanish (I live in…), tafsilot (There is…), yakun (I love… because…)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-room-e16", kind: "listen", instr: LISTEN,
          say: "My room is on the first floor. It isn't very big, but it has a balcony.",
          prompt: "What does the room have?",
          options: ["a balcony", "a garden", "a big window"], answer: 0,
          hint: { en: "Listen after but.", ru: "Слушайте, что идёт после but.", uz: "but dan keyingi qismni tinglang." },
          why: { en: "…but it has a balcony.", ru: "…but it has a balcony — но в ней есть балкон.", uz: "…but it has a balcony — lekin balkoni bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-room-e17", kind: "dict", instr: DICT,
          say: "There is a soft carpet on the floor.",
          answer: ["There is a soft carpet on the floor.", "There's a soft carpet on the floor."],
          hint: { en: "Adjective before the noun: soft carpet.", ru: "Прилагательное перед существительным: soft carpet.", uz: "Sifat otdan oldin: soft carpet." },
          why: { en: "There is a soft carpet on the floor.", ru: "There is a soft carpet on the floor — на полу мягкий ковёр.", uz: "There is a soft carpet on the floor — polda yumshoq gilam bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-room-e18", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["There is a lamp new on my desk.", "My room is small but bright.", "I have two comfortable armchairs.", "In my room is a big bed."], answer: [1, 2],
          hint: { en: "Check the adjective position and there is.", ru: "Проверьте место прилагательного и there is.", uz: "Sifatning o‘rni va there is ni tekshiring." },
          why: { en: "Correct: My room is small but bright; I have two comfortable armchairs. Fix the others: a new lamp; In my room there is a big bed.", ru: "Верно: My room is small but bright; I have two comfortable armchairs. Исправим остальные: a new lamp; In my room there is a big bed.", uz: "To‘g‘ri: My room is small but bright; I have two comfortable armchairs. Qolganlarini tuzatamiz: a new lamp; In my room there is a big bed." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: Sara asks about your room. Read the answers aloud, then answer again with information about YOUR room.",
          ru: "Ролевая игра: Сара спрашивает о вашей комнате. Прочитайте ответы вслух, а потом ответьте ещё раз, рассказывая о СВОЕЙ комнате.",
          uz: "Rolli o‘yin: Sara xonangiz haqida so‘raydi. Javoblarni ovoz chiqarib o‘qing, keyin O‘Z xonangiz haqida qayta javob bering.",
        },
        lines: [
          { who: "Sara", voice: "f", text: "Tell me about your room. Is it big?", tr: { ru: "Расскажи о своей комнате. Она большая?", uz: "Xonang haqida gapirib ber. U kattami?" } },
          { who: "You", voice: "f2", text: "No, it isn't big, but it's bright and cosy.", tr: { ru: "Нет, не большая, но светлая и уютная.", uz: "Yo‘q, katta emas, lekin yorug‘ va shinam." } },
          { who: "Sara", voice: "f", text: "What's in it?", tr: { ru: "А что в ней есть?", uz: "Unda nimalar bor?" } },
          { who: "You", voice: "f2", text: "There's a bed next to the window and a white wardrobe in the corner.", tr: { ru: "Кровать у окна и белый шкаф в углу.", uz: "Deraza yonida karavot, burchakda oq shkaf bor." } },
          { who: "Sara", voice: "f", text: "Do you like it?", tr: { ru: "Она тебе нравится?", uz: "U senga yoqadimi?" } },
          { who: "You", voice: "f2", text: "Yes, I love it because it's quiet.", tr: { ru: "Да, я её люблю, потому что в ней тихо.", uz: "Ha, uni yaxshi ko‘raman, chunki u tinch." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write a paragraph (50–70 words) about your home or your room. START: say what and where. DETAILS: 3–5 sentences with there is / there are, prepositions and adjectives. FINISH: how you feel and why (because…).",
          ru: "Напишите абзац (50–70 слов) о своём доме или комнате. НАЧАЛО: что и где. ДЕТАЛИ: 3–5 предложений с there is / there are, предлогами и прилагательными. КОНЦОВКА: что вы чувствуете и почему (because…).",
          uz: "Uyingiz yoki xonangiz haqida bir xatboshi (50–70 so‘z) yozing. BOSHLANISH: nima va qayerda. TAFSILOTLAR: there is / there are, predloglar va sifatlar bilan 3–5 ta gap. YAKUN: nimani his qilasiz va nega (because…).",
        },
        tips: [
          { en: "Describe the room in one direction: door → window → walls → floor.", ru: "Описывайте комнату в одном направлении: дверь → окно → стены → пол.", uz: "Xonani bir yo‘nalishda tasvirlang: eshik → deraza → devorlar → pol." },
          { en: "Use and, but, also and because at least once each.", ru: "Используйте and, but, also и because хотя бы по одному разу.", uz: "and, but, also va because ni kamida bir martadan ishlating." },
          { en: "Check: adjective before the noun, no -s on adjectives, a / an / the.", ru: "Проверьте: прилагательное перед существительным, без -s, a / an / the.", uz: "Tekshiring: sifat otdan oldin, sifatda -s yo‘q, a / an / the." },
        ],
        model: "I live in a house in Tashkent with my parents and my sister. My room is on the second floor. It is not very big, but it is bright and cosy. There is a bed next to the window and a big wardrobe in the corner. On the wall, there are three shelves with books. In front of the window, there is a desk with a green lamp. I also have a soft blue carpet. I love my room because it is quiet and I can read there.",
        modelTr: {
          ru: "Я живу в доме в Ташкенте с родителями и сестрой. Моя комната на втором этаже. Она не очень большая, но светлая и уютная. У окна стоит кровать, а в углу — большой шкаф. На стене три полки с книгами. Перед окном письменный стол с зелёной лампой. Ещё у меня есть мягкий синий ковёр. Я люблю свою комнату, потому что в ней тихо и там можно читать.",
          uz: "Men Toshkentda ota-onam va opam bilan hovli uyda yashayman. Xonam ikkinchi qavatda. U unchalik katta emas, lekin yorug‘ va shinam. Deraza yonida karavot, burchakda katta shkaf bor. Devorda kitobli uchta javon bor. Derazaning oldida yashil chiroqli yozuv stoli turibdi. Yana yumshoq ko‘k gilamim ham bor. Men xonamni yaxshi ko‘raman, chunki u tinch va u yerda kitob o‘qiy olaman.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-my-room-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which is correct?",
        options: ["a window big", "a big window", "a bigs window"], answer: 1,
        hint: { en: "Adjective + noun.", ru: "Прилагательное + существительное.", uz: "Sifat + ot." },
        why: { en: "The adjective goes before the noun and has no -s: a big window.", ru: "Прилагательное стоит перед существительным и без -s: a big window.", uz: "Sifat otdan oldin va -s siz keladi: a big window." },
      },
      {
        id: "a1-my-room-q2", kind: "fill", instr: { en: "Write and, but or because.", ru: "Впишите and, but или because.", uz: "and, but yoki because ni yozing." },
        prompt: "Our flat is old, ___ I love it.",
        answer: ["but"],
        tr: { ru: "Наша квартира старая, но я её люблю.", uz: "Kvartiramiz eski, lekin men uni yaxshi ko‘raman." },
        hint: { en: "old (−) / love (+).", ru: "old (−) / love (+).", uz: "old (−) / love (+)." },
        why: { en: "Contrast → but.", ru: "Противопоставление → but.", uz: "Zidlik → but." },
      },
      {
        id: "a1-my-room-q3", kind: "mc", instr: CHOOSE,
        prompt: "What goes at the END of a paragraph about your home?",
        options: ["a detail about a lamp", "your feeling about your home", "the name of your city"], answer: 1,
        hint: { en: "Start → details → ?", ru: "Начало → детали → ?", uz: "Boshlanish → tafsilotlar → ?" },
        why: { en: "The finish gives your feeling and a reason: I love it because…", ru: "Концовка — ваше отношение и причина: I love it because…", uz: "Yakun — his-tuyg‘u va sabab: I love it because…" },
      },
      {
        id: "a1-my-room-q4", kind: "fix", instr: FIX,
        sentence: "There is two lamps in my room.", at: 1, answer: ["are"],
        hint: { en: "two lamps — one or many?", ru: "two lamps — один или несколько?", uz: "two lamps — bittami yoki ko‘pmi?" },
        why: { en: "Many things → There are two lamps.", ru: "Несколько предметов → There are two lamps.", uz: "Bir nechta narsa → There are two lamps." },
      },
      {
        id: "a1-my-room-q5", kind: "multi", instr: CHOOSE_ALL,
        prompt: "Which sentences are correct?",
        options: ["I have a big bed.", "I have a bed big.", "There are two old shelves.", "There are two olds shelves.", "My room has a balcony."], answer: [0, 2, 4],
        hint: { en: "Adjective before the noun, no -s.", ru: "Прилагательное перед существительным, без -s.", uz: "Sifat otdan oldin, -s siz." },
        why: { en: "a big bed ✓, two old shelves ✓, My room has ✓. Wrong: a bed big, olds.", ru: "a big bed ✓, two old shelves ✓, My room has ✓. Ошибки: a bed big, olds.", uz: "a big bed ✓, two old shelves ✓, My room has ✓. Xato: a bed big, olds." },
      },
    ],
  },
];
