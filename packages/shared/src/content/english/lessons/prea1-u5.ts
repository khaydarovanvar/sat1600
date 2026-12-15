/* English Academy · unit prea1-u5 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "prea1-home", level: "prea1", unit: "prea1-u5", title: "Rooms and my home",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to name the rooms and things in your home, say This is my room, and say where people are: in the kitchen.",
      ru: "Вы сможете назвать комнаты и вещи в своём доме, сказать This is my room («Это моя комната») и объяснить, где кто находится: in the kitchen («на кухне»).",
      uz: "Siz uyingizdagi xonalar va buyumlarni ayta olasiz, This is my room («Bu mening xonam») deya olasiz va kim qayerdaligini ayta olasiz: in the kitchen («oshxonada»).",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Rooms: in the kitchen", ru: "Комнаты: in the kitchen", uz: "Xonalar: in the kitchen" },
        body: {
          en: "A home has rooms: the kitchen, the bedroom, the bathroom and the living room. To say where someone is, use in + the + room: Mum is in the kitchen. Remember: English says in the kitchen, but Russian says «на кухне». Do not use on here!",
          ru: "В доме есть комнаты: kitchen (кухня), bedroom (спальня), bathroom (ванная) и living room (гостиная). Чтобы сказать, где кто-то находится, используйте in + the + комната: Mum is in the kitchen — Мама на кухне. Внимание: по-русски мы говорим «НА кухне», а по-английски — IN the kitchen. Предлог on здесь не нужен! И не забудьте артикль the — в русском его нет, а в английском он нужен.",
          uz: "Uyda xonalar bor: kitchen (oshxona), bedroom (yotoqxona), bathroom (hammom, vannaxona) va living room (mehmonxona). Kim qayerdaligini aytish uchun in + the + xona ishlatiladi: Mum is in the kitchen — Onam oshxonada. O‘zbek tilida «-da» qo‘shimchasi so‘z oxiriga qo‘shiladi, ingliz tilida esa so‘zdan OLDIN in the keladi. the artiklini unutmang!",
        },
        rules: [
          { en: "in + the + room: in the kitchen, in the bedroom, in the bathroom, in the living room.", ru: "in + the + комната: in the kitchen, in the bedroom, in the bathroom, in the living room.", uz: "in + the + xona: in the kitchen, in the bedroom, in the bathroom, in the living room." },
          { en: "bedroom and bathroom are ONE word. living room is TWO words.", ru: "bedroom и bathroom пишутся ОДНИМ словом. living room — ДВА слова.", uz: "bedroom va bathroom BITTA so‘z bo‘lib yoziladi. living room — IKKITA so‘z." },
          { en: "At home — no the: I'm at home. (NOT in the home.)", ru: "«Дома» — at home, без the: I'm at home. (НЕ in the home.)", uz: "«Uyda» — at home, the siz: I'm at home. (in the home — XATO.)" },
          { en: "Not on the kitchen! Russian «на кухне» = English in the kitchen.", ru: "Не on the kitchen! «На кухне» = in the kitchen.", uz: "on the kitchen emas! «Oshxonada» = in the kitchen." },
        ],
        pattern: "in + the + room → in the kitchen · at home",
      },
      {
        t: "explain",
        head: { en: "Things in a room: This is my bed", ru: "Вещи в комнате: This is my bed", uz: "Xonadagi buyumlar: This is my bed" },
        body: {
          en: "In a room you can see a door, a window, a bed, a table and a chair. Show your home with This is…: This is my room. This is my bed. Use a with one thing (a chair) and add -s for more (two chairs). Say ch like «ч»: kitchen, chair.",
          ru: "В комнате есть door (дверь), window (окно), bed (кровать), table (стол) и chair (стул). Чтобы показать свой дом, говорите This is…: This is my room — Это моя комната. This is my bed — Это моя кровать. Перед одним предметом ставьте a: a chair. Если предметов много, добавьте -s: two chairs. Буквы ch читаются как «ч»: kitchen, chair. В слове door буква r не читается: /dɔː/.",
          uz: "Xonada door (eshik), window (deraza), bed (karavot), table (stol) va chair (stul) bo‘ladi. Uyingizni ko‘rsatish uchun This is… deng: This is my room — Bu mening xonam. This is my bed — Bu mening karavotim. Bitta buyumdan oldin a qo‘yiladi: a chair. Ko‘p bo‘lsa, -s qo‘shiladi: two chairs. ch harflari «ch» kabi o‘qiladi: kitchen, chair. door so‘zida r o‘qilmaydi: /dɔː/.",
        },
        rules: [
          { en: "This is + my/the + thing: This is my room. This is the kitchen.", ru: "This is + my/the + предмет: This is my room. This is the kitchen.", uz: "This is + my/the + buyum: This is my room. This is the kitchen." },
          { en: "One thing: a table, a window. Two or more: two tables, three windows.", ru: "Один предмет: a table, a window. Два и больше: two tables, three windows.", uz: "Bitta buyum: a table, a window. Ikki va undan ko‘p: two tables, three windows." },
          { en: "Where is…? — It's in the… : Where is the TV? — It's in the living room.", ru: "Where is…? (Где…?) — It's in the… : Where is the TV? — It's in the living room.", uz: "Where is…? (…qayerda?) — It's in the… : Where is the TV? — It's in the living room." },
        ],
        pattern: "This is my room. · Where is…? — It's in the…",
      },
      {
        t: "examples",
        items: [
          { en: "This is my room.", tr: { ru: "Это моя комната.", uz: "Bu mening xonam." }, hl: "This is my room" },
          { en: "This is the kitchen.", tr: { ru: "Это кухня.", uz: "Bu oshxona." }, hl: "the kitchen" },
          {
            en: "Mum is in the kitchen.", tr: { ru: "Мама на кухне.", uz: "Onam oshxonada." }, hl: "in the kitchen",
            note: { en: "in the kitchen — not on the kitchen.", ru: "in the kitchen — не on the kitchen, хотя по-русски «НА кухне».", uz: "in the kitchen — on the kitchen emas." },
          },
          { en: "My bed is in the bedroom.", tr: { ru: "Моя кровать в спальне.", uz: "Mening karavotim yotoqxonada." }, hl: "in the bedroom" },
          {
            en: "The TV is in the living room.", tr: { ru: "Телевизор в гостиной.", uz: "Televizor mehmonxonada." }, hl: "living room",
            note: { en: "living room is two words.", ru: "living room — это два слова.", uz: "living room — ikkita so‘z." },
          },
          { en: "Where is Dad? — He's in the bathroom.", tr: { ru: "Где папа? — Он в ванной.", uz: "Dadam qayerda? — U hammomda." }, hl: "in the bathroom" },
          { en: "The door is white.", tr: { ru: "Дверь белая.", uz: "Eshik oq." }, hl: "door" },
          { en: "The window is big.", tr: { ru: "Окно большое.", uz: "Deraza katta." }, hl: "window" },
          { en: "The table and the chairs are in the kitchen.", tr: { ru: "Стол и стулья на кухне.", uz: "Stol va stullar oshxonada." }, hl: "chairs" },
          {
            en: "I'm at home.", tr: { ru: "Я дома.", uz: "Men uydaman." }, hl: "at home",
            note: { en: "at home — no the.", ru: "at home — без артикля the.", uz: "at home — the artiklisiz." },
          },
          { en: "This is my table, and this is my chair.", tr: { ru: "Это мой стол, а это мой стул.", uz: "Bu mening stolim, bu esa mening stulim." }, hl: "my chair" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "home", ipa: "/həʊm/", pos: "noun", def: { en: "the place where you live", ru: "место, где вы живёте; дом (в смысле «родной дом»)", uz: "siz yashaydigan joy; uy, xonadon" }, tr: { ru: "дом", uz: "uy" }, ex: "Welcome to my home!", exTr: { ru: "Добро пожаловать ко мне домой!", uz: "Uyimga xush kelibsiz!" } },
          { w: "room", ipa: "/ruːm/", pos: "noun", def: { en: "one part of a home, with walls and a door", ru: "часть дома со стенами и дверью", uz: "uyning devorlari va eshigi bor bir qismi" }, tr: { ru: "комната", uz: "xona" }, ex: "This is my room.", exTr: { ru: "Это моя комната.", uz: "Bu mening xonam." } },
          { w: "kitchen", ipa: "/ˈkɪtʃ.ɪn/", pos: "noun", def: { en: "the room where you cook", ru: "комната, где готовят еду", uz: "ovqat pishiriladigan xona" }, tr: { ru: "кухня", uz: "oshxona" }, ex: "Mum is in the kitchen.", exTr: { ru: "Мама на кухне.", uz: "Onam oshxonada." } },
          { w: "bedroom", ipa: "/ˈbed.ruːm/", pos: "noun", def: { en: "the room where you sleep", ru: "комната, где спят; bed (кровать) + room (комната)", uz: "uxlanadigan xona; bed (karavot) + room (xona)" }, tr: { ru: "спальня", uz: "yotoqxona" }, ex: "My bedroom is small.", exTr: { ru: "Моя спальня маленькая.", uz: "Mening yotoqxonam kichkina." } },
          { w: "bathroom", ipa: "/ˈbɑːθ.ruːm/", pos: "noun", def: { en: "the room where you wash", ru: "комната, где моются; ванная", uz: "yuviniladigan xona" }, tr: { ru: "ванная", uz: "hammom, vannaxona" }, ex: "The bathroom is next to my room.", exTr: { ru: "Ванная рядом с моей комнатой.", uz: "Hammom mening xonam yonida." } },
          { w: "living room", ipa: "/ˈlɪv.ɪŋ ruːm/", pos: "noun", def: { en: "the room where the family sits, talks and watches TV", ru: "комната, где семья сидит, разговаривает и смотрит телевизор", uz: "oila o‘tirib, suhbatlashib, televizor ko‘radigan xona" }, tr: { ru: "гостиная", uz: "mehmonxona" }, ex: "We watch TV in the living room.", exTr: { ru: "Мы смотрим телевизор в гостиной.", uz: "Biz mehmonxonada televizor ko‘ramiz." } },
          { w: "door", ipa: "/dɔː/", pos: "noun", def: { en: "you open it to go into a room", ru: "её открывают, чтобы войти в комнату", uz: "xonaga kirish uchun uni ochasiz" }, tr: { ru: "дверь", uz: "eshik" }, ex: "Close the door, please.", exTr: { ru: "Закрой дверь, пожалуйста.", uz: "Eshikni yoping, iltimos." } },
          { w: "window", ipa: "/ˈwɪn.dəʊ/", pos: "noun", def: { en: "glass in a wall; you look out of it", ru: "стекло в стене, через него смотрят на улицу", uz: "devordagi oyna, undan tashqariga qaraysiz" }, tr: { ru: "окно", uz: "deraza" }, ex: "My room has a big window.", exTr: { ru: "В моей комнате большое окно.", uz: "Xonamda katta deraza bor." } },
          { w: "bed", ipa: "/bed/", pos: "noun", def: { en: "you sleep in it", ru: "на ней спят", uz: "unda uxlaysiz" }, tr: { ru: "кровать", uz: "karavot" }, ex: "My cat is on my bed.", exTr: { ru: "Моя кошка на моей кровати.", uz: "Mushugim karavotimning ustida." } },
          { w: "table", ipa: "/ˈteɪ.bəl/", pos: "noun", def: { en: "you eat or work at it", ru: "за ним едят или работают", uz: "uning atrofida ovqatlanasiz yoki ishlaysiz" }, tr: { ru: "стол", uz: "stol" }, ex: "The table is in the kitchen.", exTr: { ru: "Стол на кухне.", uz: "Stol oshxonada." } },
          { w: "chair", ipa: "/tʃeə/", pos: "noun", def: { en: "you sit on it", ru: "на нём сидят", uz: "unda o‘tirasiz" }, tr: { ru: "стул", uz: "stul" }, ex: "This is my chair.", exTr: { ru: "Это мой стул.", uz: "Bu mening stulim." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "Welcome to my home, Anna!", tr: { ru: "Добро пожаловать ко мне домой, Анна!", uz: "Uyimga xush kelding, Anna!" } },
          { who: "Anna", voice: "f2", text: "Thank you! Your home is nice.", tr: { ru: "Спасибо! У тебя хороший дом.", uz: "Rahmat! Uying chiroyli ekan." } },
          { who: "Madina", voice: "f", text: "This is the living room. And this is the kitchen.", tr: { ru: "Это гостиная. А это кухня.", uz: "Bu mehmonxona. Bu esa oshxona." } },
          { who: "Anna", voice: "f2", text: "Is this your room?", tr: { ru: "Это твоя комната?", uz: "Bu sening xonangmi?" } },
          { who: "Madina", voice: "f", text: "Yes, this is my room. This is my bed, and this is my table.", tr: { ru: "Да, это моя комната. Это моя кровать, а это мой стол.", uz: "Ha, bu mening xonam. Bu karavotim, bu esa stolim." } },
          { who: "Anna", voice: "f2", text: "I like the big window!", tr: { ru: "Мне нравится большое окно!", uz: "Katta deraza menga yoqdi!" } },
          { who: "Madina", voice: "f", text: "Thanks! Oh, where is my cat?", tr: { ru: "Спасибо! Ой, а где моя кошка?", uz: "Rahmat! Voy, mushugim qayerda?" } },
          { who: "Anna", voice: "f2", text: "Look! She's in the bathroom.", tr: { ru: "Смотри! Она в ванной.", uz: "Qara! U hammomda." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "The cat is on the kitchen.", right: "The cat is in the kitchen.",
            why: { en: "Rooms take in: in the kitchen. Russian «на кухне» makes people say on — but English says in.", ru: "С комнатами используется in: in the kitchen. Русское «НА кухне» подталкивает сказать on, но по-английски только in.", uz: "Xonalar bilan in ishlatiladi: in the kitchen. on ishlatmang." },
          },
          {
            wrong: "I am in kitchen.", right: "I am in the kitchen.",
            why: { en: "Don't forget the. Russian and Uzbek have no articles, but English needs one here.", ru: "Не забывайте the. В русском нет артиклей, а в английском здесь он обязателен.", uz: "the ni unutmang. O‘zbek tilida artikl yo‘q, ingliz tilida esa bu yerda kerak." },
          },
          {
            wrong: "Mum is in the living.", right: "Mum is in the living room.",
            why: { en: "«гостиная» / «mehmonxona» is one word, but in English it is two: living room.", ru: "«Гостиная» — одно слово, а по-английски два: living room. Одно living — это не комната.", uz: "«Mehmonxona» bitta so‘z, ingliz tilida esa ikkita: living room. Faqat living — xona emas." },
          },
          {
            wrong: "This is my bed room.", right: "This is my bedroom.",
            why: { en: "bedroom and bathroom are written as one word.", ru: "bedroom и bathroom пишутся слитно, одним словом.", uz: "bedroom va bathroom qo‘shib, bitta so‘z qilib yoziladi." },
          },
          {
            wrong: "I am in the home.", right: "I am at home.",
            why: { en: "«дома» / «uyda» = at home, with no the.", ru: "«Дома» = at home, без the и без in.", uz: "«Uyda» = at home, the va in siz." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-home-e1", kind: "match",
          instr: { en: "Match the rooms with their meaning.", ru: "Соедините комнаты с их значением.", uz: "Xonalarni ma’nosi bilan moslang." },
          pairs: [
            { en: "kitchen", m: { en: "you cook here", ru: "кухня — здесь готовят", uz: "oshxona — bu yerda ovqat pishiriladi" } },
            { en: "bedroom", m: { en: "you sleep here", ru: "спальня — здесь спят", uz: "yotoqxona — bu yerda uxlanadi" } },
            { en: "bathroom", m: { en: "you wash here", ru: "ванная — здесь моются", uz: "hammom — bu yerda yuviniladi" } },
            { en: "living room", m: { en: "the family watches TV here", ru: "гостиная — здесь семья смотрит телевизор", uz: "mehmonxona — bu yerda oila televizor ko‘radi" } },
          ],
          hint: { en: "bed → sleep, bath → wash.", ru: "bed (кровать) → спать, bath (ванна) → мыться.", uz: "bed (karavot) → uxlash, bath (vanna) → yuvinish." },
          why: { en: "kitchen = cook, bedroom = sleep, bathroom = wash, living room = sit and watch TV.", ru: "kitchen — кухня, bedroom — спальня, bathroom — ванная, living room — гостиная.", uz: "kitchen — oshxona, bedroom — yotoqxona, bathroom — hammom, living room — mehmonxona." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-home-e2", kind: "match",
          instr: { en: "Match the words with their meaning.", ru: "Соедините слова с их переводом.", uz: "So‘zlarni tarjimasi bilan moslang." },
          pairs: [
            { en: "door", m: { en: "you open it to go in", ru: "дверь", uz: "eshik" } },
            { en: "window", m: { en: "glass in the wall", ru: "окно", uz: "deraza" } },
            { en: "bed", m: { en: "you sleep in it", ru: "кровать", uz: "karavot" } },
            { en: "table", m: { en: "you eat at it", ru: "стол", uz: "stol" } },
            { en: "chair", m: { en: "you sit on it", ru: "стул", uz: "stul" } },
          ],
          hint: { en: "chair and table are different: you sit on a chair.", ru: "chair и table — разные вещи: на chair сидят.", uz: "chair va table — boshqa-boshqa narsalar: chair da o‘tiriladi." },
          why: { en: "door — open it, window — look out, bed — sleep, table — eat, chair — sit.", ru: "door — дверь, window — окно, bed — кровать, table — стол, chair — стул.", uz: "door — eshik, window — deraza, bed — karavot, table — stol, chair — stul." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-home-e3", kind: "mc", instr: CHOOSE,
          prompt: "I sleep in the ___.",
          options: ["kitchen", "bedroom", "bathroom"], answer: 1,
          hint: { en: "Look for the word bed inside.", ru: "Найдите слово bed внутри.", uz: "Ichida bed so‘zi bor so‘zni toping." },
          why: { en: "We sleep in the bedroom (bed + room).", ru: "Спим мы в спальне — bedroom (bed + room).", uz: "Biz yotoqxonada uxlaymiz — bedroom (bed + room)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-home-e4", kind: "mc", instr: CHOOSE,
          prompt: "We cook in the ___.",
          options: ["bathroom", "bedroom", "kitchen"], answer: 2,
          hint: { en: "Which room has food?", ru: "В какой комнате еда?", uz: "Qaysi xonada ovqat bor?" },
          why: { en: "We cook in the kitchen.", ru: "Готовят на кухне — in the kitchen.", uz: "Ovqat oshxonada pishiriladi — in the kitchen." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-home-e5", kind: "mc", instr: CHOOSE,
          prompt: "Where is the TV? — It's ___ the living room.",
          options: ["on", "in", "at"], answer: 1,
          wrong: {
            0: { en: "Not on: with rooms English always uses in.", ru: "С комнатами в английском всегда in, а не on.", uz: "Xonalar bilan ingliz tilida doim in ishlatiladi, on emas." },
            2: { en: "at goes with home: at home. With a room, use in.", ru: "at — для at home. С комнатой нужно in.", uz: "at — at home uchun. Xona bilan in kerak." },
          },
          hint: { en: "in + the + room.", ru: "in + the + комната.", uz: "in + the + xona." },
          why: { en: "With rooms we use in: in the living room.", ru: "С комнатами используем in: in the living room.", uz: "Xonalar bilan in ishlatiladi: in the living room." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-home-e6", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
          prompt: "Dad is ___ the kitchen.",
          answer: ["in"],
          tr: { ru: "Папа на кухне.", uz: "Dadam oshxonada." },
          hint: { en: "A small word before the: i_.", ru: "Маленькое слово перед the: i_.", uz: "the dan oldingi kichik so‘z: i_." },
          why: { en: "in the kitchen — rooms take in.", ru: "in the kitchen — с комнатами используется in.", uz: "in the kitchen — xonalar bilan in ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-home-e7", kind: "fill",
          instr: { en: "Write the room. It is ONE word.", ru: "Напишите название комнаты. Это ОДНО слово.", uz: "Xona nomini yozing. Bu BITTA so‘z." },
          prompt: "I wash in the ___.",
          answer: ["bathroom"],
          tr: { ru: "Я моюсь в ванной.", uz: "Men hammomda yuvinaman." },
          hint: { en: "bath + room.", ru: "bath + room.", uz: "bath + room." },
          why: { en: "You wash in the bathroom. It is one word: bathroom.", ru: "Моются в ванной — bathroom, одним словом.", uz: "Hammomda yuviniladi — bathroom, bitta so‘z." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-home-e8", kind: "order", instr: ORDER,
          words: ["This", "is", "my", "bedroom."],
          tr: { ru: "Это моя спальня.", uz: "Bu mening yotoqxonam." },
          hint: { en: "Start with This is…", ru: "Начните с This is…", uz: "This is… bilan boshlang." },
          why: { en: "This is + my + room: This is my bedroom.", ru: "This is + my + комната: This is my bedroom.", uz: "This is + my + xona: This is my bedroom." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-home-e9", kind: "order", instr: ORDER,
          words: ["Mum", "is", "in", "the", "kitchen."], extra: ["on"],
          tr: { ru: "Мама на кухне.", uz: "Onam oshxonada." },
          hint: { en: "One word is extra. Rooms take in.", ru: "Одно слово лишнее. С комнатами — in.", uz: "Bitta so‘z ortiqcha. Xonalar bilan — in." },
          why: { en: "Mum is in the kitchen. on is extra — we don't say on the kitchen.", ru: "Mum is in the kitchen. on лишнее — on the kitchen не говорят.", uz: "Mum is in the kitchen. on ortiqcha — on the kitchen deyilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-home-e10", kind: "fix", instr: FIX,
          sentence: "The cat is on the kitchen.", at: 3, answer: ["in"],
          hint: { en: "Look at the small word before the.", ru: "Посмотрите на маленькое слово перед the.", uz: "the dan oldingi kichik so‘zga qarang." },
          why: { en: "With rooms we use in: The cat is in the kitchen.", ru: "С комнатами — in: The cat is in the kitchen. (Не «на кухне» → on.)", uz: "Xonalar bilan — in: The cat is in the kitchen." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-home-e11", kind: "fix", instr: FIX,
          sentence: "This are my room.", at: 1, answer: ["is"],
          hint: { en: "One room → is or are?", ru: "Одна комната → is или are?", uz: "Bitta xona → is yoki are?" },
          why: { en: "This is for one thing, so we use is: This is my room.", ru: "This — это один предмет, поэтому is: This is my room.", uz: "This — bitta narsa, shuning uchun is: This is my room." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-home-e12", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I am in the kitchen.", "I am in kitchen.", "Mum is at home.", "Dad is on the bathroom."], answer: [0, 2],
          hint: { en: "Check the and in/on/at.", ru: "Проверьте the и in/on/at.", uz: "the va in/on/at ni tekshiring." },
          why: { en: "in the kitchen ✓, at home ✓. “in kitchen” has no the; “on the bathroom” needs in.", ru: "in the kitchen ✓, at home ✓. В «in kitchen» нет the, а в «on the bathroom» нужно in.", uz: "in the kitchen ✓, at home ✓. «in kitchen» da the yo‘q, «on the bathroom» da in kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-home-e13", kind: "listen", instr: LISTEN,
          say: "My cat is in the bedroom. She is on my bed.",
          prompt: "Where is the cat?",
          options: ["In the kitchen", "In the bedroom", "In the bathroom"], answer: 1,
          hint: { en: "Listen for a room with bed inside.", ru: "Слушайте комнату, в названии которой есть bed.", uz: "Ichida bed bor xona nomiga quloq soling." },
          why: { en: "The cat is in the bedroom, on the bed.", ru: "Кошка в спальне, на кровати.", uz: "Mushuk yotoqxonada, karavot ustida." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-home-e14", kind: "listen", instr: LISTEN,
          say: "Timur is not in the kitchen. He is in the living room.",
          prompt: "Where is Timur?",
          options: ["In the kitchen", "In the living room", "At school"], answer: 1,
          hint: { en: "Listen for not.", ru: "Обратите внимание на слово not.", uz: "not so‘ziga e’tibor bering." },
          why: { en: "He is not in the kitchen — he is in the living room.", ru: "Он не на кухне, а в гостиной.", uz: "U oshxonada emas, mehmonxonada." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-home-e15", kind: "dict", instr: DICT,
          say: "This is my room.",
          answer: ["This is my room."],
          hint: { en: "Four short words.", ru: "Четыре коротких слова.", uz: "To‘rtta qisqa so‘z." },
          why: { en: "This is my room. — room has double o: r-o-o-m.", ru: "This is my room. — в слове room две буквы o.", uz: "This is my room. — room so‘zida ikkita o harfi bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-home-e16", kind: "dict", instr: DICT,
          say: "The chair is in the kitchen.",
          answer: ["The chair is in the kitchen."],
          hint: { en: "chair and kitchen both have ch.", ru: "В словах chair и kitchen есть ch.", uz: "chair va kitchen so‘zlarida ch bor." },
          why: { en: "The chair is in the kitchen. — ch sounds like «ч».", ru: "The chair is in the kitchen. — ch читается как «ч».", uz: "The chair is in the kitchen. — ch «ch» kabi o‘qiladi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then walk around your home and say: This is the kitchen. This is my room.",
          ru: "Послушайте и повторите. Потом пройдитесь по дому и скажите: This is the kitchen. This is my room.",
          uz: "Tinglang va takrorlang. Keyin uyingiz bo‘ylab yurib ayting: This is the kitchen. This is my room.",
        },
        lines: [
          { voice: "f", text: "This is my home.", tr: { ru: "Это мой дом.", uz: "Bu mening uyim." } },
          { voice: "m", text: "This is the kitchen.", tr: { ru: "Это кухня.", uz: "Bu oshxona." } },
          { voice: "f2", text: "This is my room.", tr: { ru: "Это моя комната.", uz: "Bu mening xonam." } },
          { voice: "m2", text: "My bed is in the bedroom.", tr: { ru: "Моя кровать в спальне.", uz: "Karavotim yotoqxonada." } },
          { voice: "f", text: "Mum is in the kitchen.", tr: { ru: "Мама на кухне.", uz: "Onam oshxonada." } },
        ],
      },
      {
        t: "write", min: 15,
        prompt: {
          en: "Write about your home. Use This is… and in the… (4–5 short sentences).",
          ru: "Напишите о своём доме. Используйте This is… и in the… (4–5 коротких предложений).",
          uz: "Uyingiz haqida yozing. This is… va in the… dan foydalaning (4–5 ta qisqa gap).",
        },
        tips: [
          { en: "in the + room: in the kitchen.", ru: "in the + комната: in the kitchen.", uz: "in the + xona: in the kitchen." },
          { en: "Start each sentence with a capital letter and end with a full stop.", ru: "Начинайте предложение с большой буквы и ставьте точку в конце.", uz: "Har bir gapni bosh harf bilan boshlang va oxiriga nuqta qo‘ying." },
        ],
        model: "This is my home. This is the kitchen. My mum is in the kitchen. This is my room. My bed and my table are in my room.",
        modelTr: {
          ru: "Это мой дом. Это кухня. Моя мама на кухне. Это моя комната. Моя кровать и мой стол в моей комнате.",
          uz: "Bu mening uyim. Bu oshxona. Onam oshxonada. Bu mening xonam. Karavotim va stolim xonamda.",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-home-q1", kind: "mc", instr: CHOOSE,
        prompt: "We watch TV in the ___.",
        options: ["bathroom", "living room", "door"], answer: 1,
        hint: { en: "The family sits here.", ru: "Здесь сидит вся семья.", uz: "Bu yerda butun oila o‘tiradi." },
        why: { en: "We watch TV in the living room.", ru: "Телевизор смотрят в гостиной — living room.", uz: "Televizor mehmonxonada ko‘riladi — living room." },
      },
      {
        id: "prea1-home-q2", kind: "fill",
        instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
        prompt: "It's cold. Close the ___, please.",
        answer: ["window", "door"],
        tr: { ru: "Холодно. Закрой окно, пожалуйста.", uz: "Sovuq. Derazani yoping, iltimos." },
        hint: { en: "You can open and close it. It is glass in the wall: w_____.", ru: "Его открывают и закрывают; это стекло в стене: w_____.", uz: "Uni ochib-yopish mumkin; bu devordagi oyna: w_____." },
        why: { en: "Close the window (or the door) when it is cold.", ru: "Когда холодно, закрывают окно — window (или дверь — door).", uz: "Sovuq bo‘lsa, deraza yopiladi — window (yoki eshik — door)." },
      },
      {
        id: "prea1-home-q3", kind: "order", instr: ORDER,
        words: ["The", "table", "is", "in", "the", "kitchen."],
        tr: { ru: "Стол на кухне.", uz: "Stol oshxonada." },
        hint: { en: "Thing + is + in the + room.", ru: "Предмет + is + in the + комната.", uz: "Buyum + is + in the + xona." },
        why: { en: "The table is in the kitchen.", ru: "The table is in the kitchen — Стол на кухне.", uz: "The table is in the kitchen — Stol oshxonada." },
      },
      {
        id: "prea1-home-q4", kind: "fix", instr: FIX,
        sentence: "I'm in home.", at: 1, answer: ["at"],
        hint: { en: "«дома» / «uyda» = ___ home.", ru: "«Дома» = ___ home.", uz: "«Uyda» = ___ home." },
        why: { en: "We say at home: I'm at home.", ru: "Говорят at home: I'm at home — Я дома.", uz: "at home deyiladi: I'm at home — Men uydaman." },
      },
      {
        id: "prea1-home-q5", kind: "listen", instr: LISTEN,
        say: "This is my room. It has a big window and a small table.",
        prompt: "What is big?",
        options: ["The table", "The window", "The door"], answer: 1,
        hint: { en: "Listen for big.", ru: "Слушайте слово big.", uz: "big so‘ziga quloq soling." },
        why: { en: "A big window and a small table.", ru: "Большое окно и маленький стол.", uz: "Katta deraza va kichkina stol." },
      },
    ],
  },
  {
    id: "prea1-body", level: "prea1", unit: "prea1-u5", title: "My body and face",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to name the parts of your body and face, use plurals like eyes and feet, and say I have got two eyes.",
      ru: "Вы сможете назвать части тела и лица, правильно использовать множественное число (eyes, feet) и сказать I have got two eyes — «У меня два глаза».",
      uz: "Siz tana va yuz a’zolarini ayta olasiz, ko‘plikni to‘g‘ri ishlata olasiz (eyes, feet) va I have got two eyes — «Mening ikkita ko‘zim bor» deya olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "One eye, two eyes", ru: "Один глаз, два глаза", uz: "Bitta ko‘z, ikkita ko‘z" },
        body: {
          en: "Face: eyes, ears, nose, mouth, hair. Body: head, arms, hands, legs, feet. We have two of many body parts, so we often use the plural with -s: two eyes, two ears, two hands. Be careful: one foot → two feet (no -s!). And hair has no -s: My hair is black.",
          ru: "Лицо (face): eyes — глаза, ears — уши, nose — нос, mouth — рот, hair — волосы. Тело (body): head — голова, arms — руки (от плеча), hands — кисти рук, legs — ноги, feet — ступни. Многих частей тела у нас по две, поэтому часто нужно множественное число с -s: two eyes, two ears, two hands. Внимание: в английском после числа ВСЕГДА множественное число — two eyes, хотя по-русски «два глазА». Особое слово: one foot → two feet (без -s!). А hair («волосы») — без -s: My hair is black.",
          uz: "Yuz (face): eyes — ko‘zlar, ears — quloqlar, nose — burun, mouth — og‘iz, hair — soch. Tana (body): head — bosh, arms — qo‘llar (yelkadan), hands — qo‘l kaftlari, legs — oyoqlar, feet — oyoq panjalari. Ko‘p a’zolarimiz ikkitadan, shuning uchun ko‘pincha ko‘plik -s kerak: two eyes, two ears, two hands. Diqqat: o‘zbek tilida «ikki ko‘z» deymiz (-lar siz), ingliz tilida esa sondan keyin DOIM ko‘plik: two eyes. Alohida so‘z: one foot → two feet (-s siz!). hair (soch) esa -s olmaydi: My hair is black.",
        },
        rules: [
          { en: "Number 2+ → plural: two eyes, two ears, ten fingers.", ru: "Число 2 и больше → множественное число: two eyes, two ears, ten fingers.", uz: "2 va undan ko‘p son → ko‘plik: two eyes, two ears, ten fingers." },
          { en: "Special plural: one foot → two feet. (NOT foots.)", ru: "Особое множественное число: one foot → two feet. (НЕ foots.)", uz: "Alohida ko‘plik: one foot → two feet. (foots — XATO.)" },
          { en: "hair = all the hair on your head. No -s, and use is: My hair is long.", ru: "hair = все волосы на голове. Без -s и с is: My hair is long. (Хотя по-русски «волосы» — множественное число.)", uz: "hair = boshdagi barcha soch. -s siz va is bilan: My hair is long." },
          { en: "eye sounds like I /aɪ/. foot has a short /ʊ/, feet has a long /iː/.", ru: "eye читается как I — /aɪ/. В foot короткий звук /ʊ/, в feet — долгий /iː/.", uz: "eye xuddi I kabi o‘qiladi — /aɪ/. foot da qisqa /ʊ/, feet da cho‘ziq /iː/ tovushi." },
        ],
        pattern: "one eye → two eyes · one foot → two feet · hair is",
      },
      {
        t: "explain",
        head: { en: "I have got two eyes", ru: "I have got two eyes — у меня два глаза", uz: "I have got two eyes — ikkita ko‘zim bor" },
        body: {
          en: "To say what you have, use I have got (short: I've got): I have got two hands. I've got brown eyes. For he or she, use has got: She has got long hair. Put the colour BEFORE the body part: brown eyes, black hair. You will learn more about have got later.",
          ru: "Чтобы сказать «у меня есть», используйте I have got (коротко: I've got): I have got two hands — У меня две руки. I've got brown eyes — У меня карие глаза. Для he и she — has got: She has got long hair — У неё длинные волосы. Цвет ставится ПЕРЕД частью тела: brown eyes, black hair. Подробнее о have got — в следующих уроках. Пока просто запомните эти фразы.",
          uz: "«Menda … bor» deyish uchun I have got (qisqasi: I've got) ishlatiladi: I have got two hands — Mening ikkita qo‘lim bor. I've got brown eyes — Mening ko‘zlarim jigarrang. he va she uchun — has got: She has got long hair — Uning sochi uzun. Rang a’zodan OLDIN keladi: brown eyes, black hair. have got haqida keyingi darslarda batafsil o‘rganasiz. Hozircha bu iboralarni yodlab oling.",
        },
        rules: [
          { en: "I / you / we / they + have got: I have got two arms.", ru: "I / you / we / they + have got: I have got two arms.", uz: "I / you / we / they + have got: I have got two arms." },
          { en: "he / she / it + has got: He has got big ears.", ru: "he / she / it + has got: He has got big ears.", uz: "he / she / it + has got: He has got big ears." },
          { en: "Colour + body part: blue eyes, black hair. Not a with plural: NOT a blue eyes.", ru: "Цвет + часть тела: blue eyes, black hair. С множественным числом a не ставится: НЕ a blue eyes.", uz: "Rang + a’zo: blue eyes, black hair. Ko‘plik bilan a qo‘yilmaydi: a blue eyes — XATO." },
          { en: "Useful phrases: Touch your nose! Open your mouth. Close your eyes.", ru: "Полезные фразы: Touch your nose! — Дотронься до носа! Open your mouth — Открой рот. Close your eyes — Закрой глаза.", uz: "Foydali iboralar: Touch your nose! — Burningga tegin! Open your mouth — Og‘zingni och. Close your eyes — Ko‘zingni yum." },
        ],
        pattern: "I have got (I've got) + two eyes · she has got + long hair",
      },
      {
        t: "examples",
        items: [
          { en: "This is my head.", tr: { ru: "Это моя голова.", uz: "Bu mening boshim." }, hl: "head" },
          {
            en: "I have got two eyes.", tr: { ru: "У меня два глаза.", uz: "Mening ikkita ko‘zim bor." }, hl: "have got",
            note: { en: "I have got = I have. It's a light preview — more later.", ru: "I have got = «у меня есть». Подробно разберём позже.", uz: "I have got = «menda bor». Keyinroq batafsil o‘rganamiz." },
          },
          { en: "I've got two ears and one nose.", tr: { ru: "У меня два уха и один нос.", uz: "Mening ikkita qulog‘im va bitta burnim bor." }, hl: "I've got" },
          { en: "My eyes are brown.", tr: { ru: "У меня карие глаза.", uz: "Ko‘zlarim jigarrang." }, hl: "eyes are" },
          {
            en: "My hair is black.", tr: { ru: "У меня чёрные волосы.", uz: "Sochim qora." }, hl: "hair is",
            note: { en: "hair + is (one word for all the hair).", ru: "hair + is — хотя «волосы» по-русски во множественном числе.", uz: "hair + is — barcha soch bitta so‘z bilan." },
          },
          { en: "Open your mouth, please.", tr: { ru: "Откройте рот, пожалуйста.", uz: "Og‘zingizni oching, iltimos." }, hl: "mouth" },
          { en: "This is my hand, and this is my arm.", tr: { ru: "Это моя кисть, а это моя рука.", uz: "Bu mening kaftim, bu esa qo‘lim." }, hl: "arm" },
          {
            en: "One foot, two feet.", tr: { ru: "Одна ступня, две ступни.", uz: "Bitta oyoq panjasi, ikkita oyoq panjasi." }, hl: "feet",
            note: { en: "foot → feet, not foots.", ru: "foot → feet, а не foots.", uz: "foot → feet, foots emas." },
          },
          { en: "Touch your nose!", tr: { ru: "Дотронься до носа!", uz: "Burningga tegin!" }, hl: "nose" },
          { en: "A cat has got four legs.", tr: { ru: "У кошки четыре лапы.", uz: "Mushukning to‘rtta oyog‘i bor." }, hl: "has got" },
          { en: "Her hair is long.", tr: { ru: "У неё длинные волосы.", uz: "Uning sochi uzun." }, hl: "Her hair" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "body", ipa: "/ˈbɒd.i/", pos: "noun", def: { en: "all of you: head, arms, legs…", ru: "всё тело человека: голова, руки, ноги…", uz: "odamning butun tanasi: bosh, qo‘llar, oyoqlar…" }, tr: { ru: "тело", uz: "tana" }, ex: "Sport is good for your body.", exTr: { ru: "Спорт полезен для тела.", uz: "Sport tana uchun foydali." } },
          { w: "head", ipa: "/hed/", pos: "noun", def: { en: "the top part of your body; your eyes and mouth are on it", ru: "верхняя часть тела, на ней глаза и рот", uz: "tananing yuqori qismi, unda ko‘z va og‘iz bor" }, tr: { ru: "голова", uz: "bosh" }, ex: "Put your hat on your head.", exTr: { ru: "Надень шапку на голову.", uz: "Shapkangni boshingga kiy." } },
          { w: "face", ipa: "/feɪs/", pos: "noun", def: { en: "the front of your head", ru: "передняя часть головы", uz: "boshning old qismi" }, tr: { ru: "лицо", uz: "yuz" }, ex: "Wash your face.", exTr: { ru: "Умой лицо.", uz: "Yuzingni yuv." } },
          { w: "eye", ipa: "/aɪ/", pos: "noun", def: { en: "you see with it; sounds like I", ru: "им видят; читается как I", uz: "u bilan ko‘rasiz; I kabi o‘qiladi" }, tr: { ru: "глаз", uz: "ko‘z" }, ex: "I have got green eyes.", exTr: { ru: "У меня зелёные глаза.", uz: "Ko‘zlarim yashil." } },
          { w: "ear", ipa: "/ɪə/", pos: "noun", def: { en: "you hear with it", ru: "им слышат", uz: "u bilan eshitasiz" }, tr: { ru: "ухо", uz: "quloq" }, ex: "A rabbit has got long ears.", exTr: { ru: "У кролика длинные уши.", uz: "Quyonning qulog‘i uzun." } },
          { w: "nose", ipa: "/nəʊz/", pos: "noun", def: { en: "you smell with it; it is in the middle of your face", ru: "им чувствуют запахи; он в центре лица", uz: "u bilan hid bilasiz; yuzning o‘rtasida" }, tr: { ru: "нос", uz: "burun" }, ex: "My nose is small.", exTr: { ru: "У меня маленький нос.", uz: "Burnim kichkina." } },
          { w: "mouth", ipa: "/maʊθ/", pos: "noun", def: { en: "you eat and speak with it", ru: "им едят и говорят", uz: "u bilan ovqatlanasiz va gapirasiz" }, tr: { ru: "рот", uz: "og‘iz" }, ex: "Open your mouth, please.", exTr: { ru: "Открой рот, пожалуйста.", uz: "Og‘zingni och, iltimos." } },
          { w: "hair", ipa: "/heə/", pos: "noun", def: { en: "it grows on your head; no -s: my hair is…", ru: "волосы на голове; без -s: my hair is…", uz: "boshda o‘sadi; -s siz: my hair is…" }, tr: { ru: "волосы", uz: "soch" }, ex: "My sister's hair is very long.", exTr: { ru: "У моей сестры очень длинные волосы.", uz: "Opamning sochi juda uzun." } },
          { w: "hand", ipa: "/hænd/", pos: "noun", def: { en: "the end of your arm, with five fingers", ru: "кисть руки, с пятью пальцами", uz: "qo‘lning besh barmoqli uchi, kaft" }, tr: { ru: "кисть руки, рука", uz: "qo‘l (kaft)" }, ex: "Wash your hands before lunch.", exTr: { ru: "Помой руки перед обедом.", uz: "Tushlikdan oldin qo‘lingni yuv." } },
          { w: "arm", ipa: "/ɑːm/", pos: "noun", def: { en: "the long part from your shoulder to your hand", ru: "рука от плеча до кисти", uz: "yelkadan kaftgacha bo‘lgan uzun qism" }, tr: { ru: "рука (от плеча)", uz: "qo‘l (yelkadan)" }, ex: "My arm is tired.", exTr: { ru: "У меня устала рука.", uz: "Qo‘lim charchadi." } },
          { w: "leg", ipa: "/leɡ/", pos: "noun", def: { en: "you walk with your legs", ru: "на ногах ходят", uz: "oyoqlar bilan yuriladi" }, tr: { ru: "нога", uz: "oyoq" }, ex: "A spider has got eight legs.", exTr: { ru: "У паука восемь ног.", uz: "O‘rgimchakning sakkizta oyog‘i bor." } },
          { w: "foot", ipa: "/fʊt/", pos: "noun", def: { en: "the end of your leg; you stand on it. Plural: feet /fiːt/", ru: "ступня, на ней стоят. Множественное число: feet /fiːt/", uz: "oyoq panjasi, uning ustida turasiz. Ko‘pligi: feet /fiːt/" }, tr: { ru: "ступня, нога", uz: "oyoq panjasi" }, ex: "My feet are cold.", exTr: { ru: "У меня замёрзли ноги.", uz: "Oyoqlarim muzlab qoldi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "Let's play a game, Tom! Touch your head.", tr: { ru: "Давай поиграем, Том! Дотронься до головы.", uz: "Keling, o‘ynaymiz, Tom! Boshingga tegin." } },
          { who: "Tom", voice: "m", text: "OK! This is my head.", tr: { ru: "Хорошо! Это моя голова.", uz: "Xo‘p! Bu mening boshim." } },
          { who: "Olga", voice: "f", text: "Good! Now touch your nose.", tr: { ru: "Молодец! Теперь дотронься до носа.", uz: "Barakalla! Endi burningga tegin." } },
          { who: "Tom", voice: "m", text: "My nose… here!", tr: { ru: "Мой нос… вот!", uz: "Burnim… mana!" } },
          { who: "Olga", voice: "f", text: "Where are your ears?", tr: { ru: "Где твои уши?", uz: "Quloqlaring qayerda?" } },
          { who: "Tom", voice: "m", text: "Here! I've got two ears.", tr: { ru: "Вот! У меня два уха.", uz: "Mana! Mening ikkita qulog‘im bor." } },
          { who: "Olga", voice: "f", text: "Great! Now close your eyes and show me your feet.", tr: { ru: "Отлично! А теперь закрой глаза и покажи мне ступни.", uz: "Zo‘r! Endi ko‘zingni yum va oyoqlaringni ko‘rsat." } },
          { who: "Tom", voice: "m", text: "One foot, two feet! I'm good at this game!", tr: { ru: "Одна нога, две ноги! Я хорошо играю в эту игру!", uz: "Bitta oyoq, ikkita oyoq! Bu o‘yinni yaxshi o‘ynayman!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I have got two eye.", right: "I have got two eyes.",
            why: { en: "After two, three… English always uses the plural -s.", ru: "По-русски «два глаза», но в английском после числа 2+ всегда множественное число с -s: two eyes.", uz: "O‘zbek tilida «ikki ko‘z» deymiz, ingliz tilida esa 2+ sondan keyin doim -s qo‘shiladi: two eyes." },
          },
          {
            wrong: "My hairs are black.", right: "My hair is black.",
            why: { en: "hair (on your head) has no -s and takes is.", ru: "«Волосы» по-русски во множественном числе, но hair — без -s и с is.", uz: "Boshdagi soch — hair, -s siz va is bilan." },
          },
          {
            wrong: "I have got two foots.", right: "I have got two feet.",
            why: { en: "foot has a special plural: feet.", ru: "У foot особое множественное число: feet.", uz: "foot ning ko‘pligi alohida: feet." },
          },
          {
            wrong: "My eyes is brown.", right: "My eyes are brown.",
            why: { en: "eyes is plural, so use are.", ru: "eyes — множественное число, поэтому are.", uz: "eyes — ko‘plik, shuning uchun are." },
          },
          {
            wrong: "She has got a blue eyes.", right: "She has got blue eyes.",
            why: { en: "No a before a plural word.", ru: "Перед множественным числом a не ставится.", uz: "Ko‘plikdagi so‘zdan oldin a qo‘yilmaydi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-body-e1", kind: "match",
          instr: { en: "Match the face words with their meaning.", ru: "Соедините слова (лицо) с переводом.", uz: "Yuz a’zolarini tarjimasi bilan moslang." },
          pairs: [
            { en: "head", m: { en: "the top of your body", ru: "голова", uz: "bosh" } },
            { en: "eye", m: { en: "you see with it", ru: "глаз", uz: "ko‘z" } },
            { en: "ear", m: { en: "you hear with it", ru: "ухо", uz: "quloq" } },
            { en: "nose", m: { en: "you smell with it", ru: "нос", uz: "burun" } },
            { en: "mouth", m: { en: "you eat with it", ru: "рот", uz: "og‘iz" } },
          ],
          hint: { en: "eye sounds like the word I.", ru: "eye звучит как «ай», ear — как «иэ».", uz: "eye «ay», ear «iya» kabi eshitiladi." },
          why: { en: "head, eye, ear, nose, mouth — the words for your face and head.", ru: "head — голова, eye — глаз, ear — ухо, nose — нос, mouth — рот.", uz: "head — bosh, eye — ko‘z, ear — quloq, nose — burun, mouth — og‘iz." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-body-e2", kind: "match",
          instr: { en: "Match the body words with their meaning.", ru: "Соедините слова (тело) с переводом.", uz: "Tana a’zolarini tarjimasi bilan moslang." },
          pairs: [
            { en: "hand", m: { en: "it has five fingers", ru: "кисть руки", uz: "kaft, qo‘l" } },
            { en: "arm", m: { en: "from shoulder to hand", ru: "рука от плеча", uz: "qo‘l (yelkadan)" } },
            { en: "leg", m: { en: "you walk with it", ru: "нога", uz: "oyoq" } },
            { en: "foot", m: { en: "you stand on it", ru: "ступня", uz: "oyoq panjasi" } },
            { en: "hair", m: { en: "it grows on your head", ru: "волосы", uz: "soch" } },
          ],
          hint: { en: "Russian «рука» is two English words: arm and hand.", ru: "Русское «рука» — это два английских слова: arm и hand.", uz: "O‘zbekcha «qo‘l» — ingliz tilida ikki so‘z: arm va hand." },
          why: { en: "arm is the long part, hand is the end with fingers. leg is the long part, foot is the end you stand on.", ru: "arm — вся рука, hand — кисть. leg — вся нога, foot — ступня.", uz: "arm — butun qo‘l, hand — kaft. leg — butun oyoq, foot — oyoq panjasi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-body-e3", kind: "mc", instr: CHOOSE,
          prompt: "I see with my ___.",
          options: ["eyes", "ears", "hands"], answer: 0,
          hint: { en: "What do you use to look?", ru: "Чем вы смотрите?", uz: "Nima bilan qaraysiz?" },
          why: { en: "We see with our eyes.", ru: "Видим мы глазами — eyes.", uz: "Biz ko‘zimiz bilan ko‘ramiz — eyes." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-body-e4", kind: "mc", instr: CHOOSE,
          prompt: "I hear music with my ___.",
          options: ["nose", "ears", "feet"], answer: 1,
          hint: { en: "Music → hear → e___.", ru: "Музыка → слышать → e___.", uz: "Musiqa → eshitish → e___." },
          why: { en: "We hear with our ears.", ru: "Слышим мы ушами — ears.", uz: "Biz quloq bilan eshitamiz — ears." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-body-e5", kind: "fill",
          instr: { en: "Write the plural.", ru: "Напишите множественное число.", uz: "Ko‘plik shaklini yozing." },
          prompt: "one foot, two ___",
          answer: ["feet"],
          tr: { ru: "одна ступня, две ступни", uz: "bitta oyoq panjasi, ikkita oyoq panjasi" },
          hint: { en: "Not foots! Change oo to ee.", ru: "Не foots! Замените oo на ee.", uz: "foots emas! oo ni ee ga almashtiring." },
          why: { en: "foot → feet is a special plural.", ru: "foot → feet — особая форма множественного числа.", uz: "foot → feet — alohida ko‘plik shakli." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-body-e6", kind: "fill",
          instr: { en: "Write the word eye in the correct form.", ru: "Напишите слово eye в правильной форме.", uz: "eye so‘zini to‘g‘ri shaklda yozing." },
          prompt: "I have got two ___ (eye).",
          answer: ["eyes"],
          tr: { ru: "У меня два глаза.", uz: "Mening ikkita ko‘zim bor." },
          hint: { en: "two → plural -s.", ru: "two → множественное число -s.", uz: "two → ko‘plik -s." },
          why: { en: "After two we need the plural: two eyes.", ru: "После two нужно множественное число: two eyes.", uz: "two dan keyin ko‘plik kerak: two eyes." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-body-e7", kind: "mc", instr: CHOOSE,
          prompt: "My hair ___ black.",
          options: ["is", "are", "am"], answer: 0,
          wrong: {
            1: { en: "In Russian «волосы» is plural, but English hair takes is.", ru: "«Волосы» по-русски во множественном числе, но hair в английском — с is.", uz: "hair ingliz tilida is bilan ishlatiladi." },
            2: { en: "am is only for I.", ru: "am — только с I.", uz: "am — faqat I bilan." },
          },
          hint: { en: "hair has no -s.", ru: "hair — без -s.", uz: "hair — -s siz." },
          why: { en: "hair is one word for all the hair: My hair is black.", ru: "hair — одно слово для всех волос: My hair is black.", uz: "hair — butun soch uchun bitta so‘z: My hair is black." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-body-e8", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["My eyes are blue.", "My hairs are long.", "I have got two hands.", "I have got two foot."], answer: [0, 2],
          hint: { en: "Check the plurals and hair.", ru: "Проверьте множественное число и hair.", uz: "Ko‘plik va hair ni tekshiring." },
          why: { en: "eyes are ✓, two hands ✓. hair has no -s (My hair is long); the plural of foot is feet.", ru: "eyes are ✓, two hands ✓. hair без -s (My hair is long), а множественное от foot — feet.", uz: "eyes are ✓, two hands ✓. hair -s olmaydi (My hair is long), foot ning ko‘pligi — feet." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-body-e9", kind: "order", instr: ORDER,
          words: ["I", "have", "got", "two", "ears."],
          tr: { ru: "У меня два уха.", uz: "Mening ikkita qulog‘im bor." },
          hint: { en: "I + have got + two + body part.", ru: "I + have got + two + часть тела.", uz: "I + have got + two + a’zo." },
          why: { en: "I have got two ears. — have got = «у меня есть» / «menda bor».", ru: "I have got two ears. — have got = «у меня есть».", uz: "I have got two ears. — have got = «menda bor»." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-body-e10", kind: "order", instr: ORDER,
          words: ["My", "hair", "is", "brown."], extra: ["are"],
          tr: { ru: "У меня каштановые волосы.", uz: "Sochim jigarrang." },
          hint: { en: "One word is extra. hair + is or are?", ru: "Одно слово лишнее. hair + is или are?", uz: "Bitta so‘z ortiqcha. hair + is yoki are?" },
          why: { en: "My hair is brown. are is extra — hair takes is.", ru: "My hair is brown. are лишнее — hair используется с is.", uz: "My hair is brown. are ortiqcha — hair is bilan ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-body-e11", kind: "fix", instr: FIX,
          sentence: "I have got two foots.", at: 4, answer: ["feet"],
          hint: { en: "The plural of foot is special.", ru: "Множественное число от foot — особое.", uz: "foot ning ko‘pligi alohida." },
          why: { en: "foot → feet: I have got two feet.", ru: "Множественное от foot — feet: I have got two feet.", uz: "foot → feet: I have got two feet." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-body-e12", kind: "fix", instr: FIX,
          sentence: "My eyes is green.", at: 2, answer: ["are"],
          hint: { en: "eyes = more than one.", ru: "eyes — больше одного.", uz: "eyes — bittadan ko‘p." },
          why: { en: "eyes is plural, so we use are: My eyes are green.", ru: "eyes — множественное число, поэтому are: My eyes are green.", uz: "eyes — ko‘plik, shuning uchun are: My eyes are green." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-body-e13", kind: "listen", instr: LISTEN,
          say: "Touch your ears!",
          prompt: "What do you touch?",
          options: ["my eyes", "my ears", "my arms"], answer: 1,
          hint: { en: "You hear with them.", ru: "Ими вы слышите.", uz: "Ular bilan eshitasiz." },
          why: { en: "Touch your ears — you hear with your ears.", ru: "Touch your ears — дотронься до ушей.", uz: "Touch your ears — quloqlaringga tegin." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-body-e14", kind: "listen", instr: LISTEN,
          say: "My sister has got long black hair and brown eyes.",
          prompt: "What colour are her eyes?",
          options: ["black", "brown", "blue"], answer: 1,
          hint: { en: "Listen for the word after the colour: … eyes.", ru: "Слушайте цвет перед словом eyes.", uz: "eyes so‘zidan oldingi rangga quloq soling." },
          why: { en: "long black hair and brown eyes — her eyes are brown.", ru: "long black hair and brown eyes — глаза карие.", uz: "long black hair and brown eyes — ko‘zlari jigarrang." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-body-e15", kind: "dict", instr: DICT,
          say: "I have got two hands.",
          answer: ["I have got two hands.", "I've got two hands."],
          hint: { en: "Five words. Don't forget -s.", ru: "Пять слов. Не забудьте -s.", uz: "Beshta so‘z. -s ni unutmang." },
          why: { en: "I have got two hands. — two → hands with -s.", ru: "I have got two hands. — после two: hands с -s.", uz: "I have got two hands. — two dan keyin: hands, -s bilan." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Touch each part of your body when you say it.",
          ru: "Послушайте и повторите. Когда называете часть тела, дотрагивайтесь до неё.",
          uz: "Tinglang va takrorlang. A’zoni aytayotganda unga qo‘lingizni tekkizing.",
        },
        lines: [
          { voice: "f", text: "This is my head.", tr: { ru: "Это моя голова.", uz: "Bu mening boshim." } },
          { voice: "m", text: "I've got two eyes and two ears.", tr: { ru: "У меня два глаза и два уха.", uz: "Mening ikkita ko‘zim va ikkita qulog‘im bor." } },
          { voice: "f2", text: "My hair is black.", tr: { ru: "У меня чёрные волосы.", uz: "Sochim qora." } },
          { voice: "m2", text: "One foot, two feet.", tr: { ru: "Одна ступня, две ступни.", uz: "Bitta oyoq, ikkita oyoq." } },
          { voice: "f", text: "Touch your nose!", tr: { ru: "Дотронься до носа!", uz: "Burningga tegin!" } },
        ],
      },
      {
        t: "write", min: 15,
        prompt: {
          en: "Describe yourself: your hair, your eyes and your body. Write 4 short sentences.",
          ru: "Опишите себя: волосы, глаза, тело. Напишите 4 коротких предложения.",
          uz: "O‘zingizni tasvirlang: sochingiz, ko‘zingiz va tanangiz. 4 ta qisqa gap yozing.",
        },
        tips: [
          { en: "hair is (no -s): My hair is short.", ru: "hair is (без -s): My hair is short.", uz: "hair is (-s siz): My hair is short." },
          { en: "Colour before the noun: brown eyes.", ru: "Цвет перед существительным: brown eyes.", uz: "Rang otdan oldin: brown eyes." },
        ],
        model: "I have got brown eyes. My hair is short and black. I have got two hands and two feet. My nose is small.",
        modelTr: {
          ru: "У меня карие глаза. У меня короткие чёрные волосы. У меня две руки и две ноги. У меня маленький нос.",
          uz: "Ko‘zlarim jigarrang. Sochim qisqa va qora. Mening ikkita qo‘lim va ikkita oyog‘im bor. Burnim kichkina.",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-body-q1", kind: "mc", instr: CHOOSE,
        prompt: "I eat with my ___.",
        options: ["ear", "mouth", "foot"], answer: 1,
        hint: { en: "Open your … to eat.", ru: "Чтобы есть, открываем…", uz: "Ovqatlanish uchun … ochamiz." },
        why: { en: "We eat with our mouth.", ru: "Едим ртом — mouth.", uz: "Og‘iz bilan ovqatlanamiz — mouth." },
      },
      {
        id: "prea1-body-q2", kind: "fill",
        instr: { en: "Write is or are.", ru: "Впишите is или are.", uz: "is yoki are ni yozing." },
        prompt: "Her hair ___ long.",
        answer: ["is"],
        tr: { ru: "У неё длинные волосы.", uz: "Uning sochi uzun." },
        hint: { en: "hair has no -s.", ru: "hair — без -s.", uz: "hair — -s siz." },
        why: { en: "hair takes is: Her hair is long.", ru: "hair — с is: Her hair is long.", uz: "hair is bilan: Her hair is long." },
      },
      {
        id: "prea1-body-q3", kind: "order", instr: ORDER,
        words: ["She", "has", "got", "blue", "eyes."], extra: ["a"],
        tr: { ru: "У неё голубые глаза.", uz: "Uning ko‘zlari ko‘k." },
        hint: { en: "she → has got. No a with a plural.", ru: "she → has got. С множественным числом a не нужно.", uz: "she → has got. Ko‘plik bilan a kerak emas." },
        why: { en: "She has got blue eyes. a is extra.", ru: "She has got blue eyes. a лишнее.", uz: "She has got blue eyes. a ortiqcha." },
      },
      {
        id: "prea1-body-q4", kind: "fix", instr: FIX,
        sentence: "A cat has got four leg.", at: 4, answer: ["legs"],
        hint: { en: "four → plural.", ru: "four → множественное число.", uz: "four → ko‘plik." },
        why: { en: "After four we need -s: four legs.", ru: "После four нужно -s: four legs.", uz: "four dan keyin -s kerak: four legs." },
      },
      {
        id: "prea1-body-q5", kind: "listen", instr: LISTEN,
        say: "Close your eyes and open your mouth.",
        prompt: "What do you open?",
        options: ["my eyes", "my mouth", "my hands"], answer: 1,
        hint: { en: "close ≠ open.", ru: "close (закрыть) ≠ open (открыть).", uz: "close (yopmoq) ≠ open (ochmoq)." },
        why: { en: "Close your eyes, open your mouth.", ru: "Закрой глаза, открой рот.", uz: "Ko‘zingni yum, og‘zingni och." },
      },
    ],
  },
  {
    id: "prea1-clothes", level: "prea1", unit: "prea1-u5", title: "Clothes",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to name everyday clothes, say their colour (a red dress, blue jeans) and use is and are correctly with words like jeans and trousers.",
      ru: "Вы сможете называть повседневную одежду, говорить о её цвете (a red dress, blue jeans) и правильно использовать is и are со словами jeans и trousers.",
      uz: "Siz kundalik kiyimlarni nomlay olasiz, ularning rangini ayta olasiz (a red dress, blue jeans) va jeans, trousers kabi so‘zlar bilan is va are ni to‘g‘ri ishlata olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "A shirt, but jeans", ru: "A shirt, но jeans", uz: "A shirt, lekin jeans" },
        body: {
          en: "Most clothes are normal words: a shirt, a T-shirt, a dress, a skirt, a hat, a jacket. Two words are ALWAYS plural: trousers and jeans. They end in -s, take are, and never take a: My jeans are blue. Shoes and socks come in pairs, so we usually say them in the plural: My shoes are black.",
          ru: "Большинство названий одежды — обычные слова: a shirt (рубашка), a T-shirt (футболка), a dress (платье), a skirt (юбка), a hat (шапка, шляпа), a jacket (куртка, пиджак). Два слова ВСЕГДА во множественном числе: trousers (брюки) и jeans (джинсы). Они оканчиваются на -s, употребляются с are и никогда — с a: My jeans are blue. Как и в русском: «брюки», «джинсы» — тоже множественное число. Shoes (туфли, обувь) и socks (носки) бывают парами, поэтому обычно говорим во множественном числе: My shoes are black.",
          uz: "Ko‘p kiyim nomlari oddiy so‘zlar: a shirt (ko‘ylak, erkaklar ko‘ylagi), a T-shirt (futbolka), a dress (ko‘ylak, ayollar ko‘ylagi), a skirt (yubka), a hat (shapka, shlyapa), a jacket (kurtka). Ikki so‘z DOIM ko‘plikda: trousers (shim) va jeans (jinsi shim). Ular -s bilan tugaydi, are bilan ishlatiladi va hech qachon a olmaydi: My jeans are blue. Diqqat: o‘zbek tilida «shim» birlikda, ingliz tilida esa trousers — ko‘plikda! Shoes (poyabzal, tufli) va socks (paypoq) juft bo‘ladi, shuning uchun odatda ko‘plikda aytiladi: My shoes are black.",
        },
        rules: [
          { en: "a + one thing: a shirt, a dress, a hat, a jacket.", ru: "a + один предмет: a shirt, a dress, a hat, a jacket.", uz: "a + bitta narsa: a shirt, a dress, a hat, a jacket." },
          { en: "trousers, jeans → always -s, always are, never a: My trousers are grey.", ru: "trousers, jeans → всегда -s, всегда are, никогда a: My trousers are grey.", uz: "trousers, jeans → doim -s, doim are, hech qachon a: My trousers are grey." },
          { en: "shoes, socks → usually plural: My socks are white.", ru: "shoes, socks → обычно во множественном числе: My socks are white.", uz: "shoes, socks → odatda ko‘plikda: My socks are white." },
          { en: "Say shirt /ʃɜːt/ and skirt /skɜːt/ carefully — they sound almost the same!", ru: "Внимательно произносите shirt /ʃɜːt/ и skirt /skɜːt/ — они звучат почти одинаково!", uz: "shirt /ʃɜːt/ va skirt /skɜːt/ ni diqqat bilan ayting — ular deyarli bir xil eshitiladi!" },
        ],
        pattern: "a shirt is… · jeans / trousers / shoes are…",
      },
      {
        t: "explain",
        head: { en: "Colour + clothes: a red dress", ru: "Цвет + одежда: a red dress", uz: "Rang + kiyim: a red dress" },
        body: {
          en: "The colour comes BEFORE the clothes: a red dress, a white T-shirt, blue jeans, black shoes. Useful phrases: What colour is your hat? — It's red. I like your jacket! (a nice thing to say). To start wearing clothes, say put on: Put on your jacket!",
          ru: "Цвет ставится ПЕРЕД названием одежды: a red dress, a white T-shirt, blue jeans, black shoes. Полезные фразы: What colour is your hat? — It's red. (Какого цвета твоя шапка? — Красная.) I like your jacket! — Мне нравится твоя куртка! (приятный комплимент). «Надеть» — это put on: Put on your jacket! — Надень куртку!",
          uz: "Rang kiyim nomidan OLDIN keladi: a red dress, a white T-shirt, blue jeans, black shoes — xuddi o‘zbek tilidagidek: qizil ko‘ylak. Foydali iboralar: What colour is your hat? — It's red. (Shapkang qanaqa rangda? — Qizil.) I like your jacket! — Kurtkang menga yoqdi! (yoqimli maqtov). «Kiymoq» — put on: Put on your jacket! — Kurtkangni kiy!",
        },
        rules: [
          { en: "a + colour + thing: a red dress, a black hat.", ru: "a + цвет + предмет: a red dress, a black hat.", uz: "a + rang + buyum: a red dress, a black hat." },
          { en: "Plural: colour + things, no a: blue jeans, white socks.", ru: "Множественное число: цвет + предметы, без a: blue jeans, white socks.", uz: "Ko‘plik: rang + buyumlar, a siz: blue jeans, white socks." },
          { en: "What colour is your…? — It's… / What colour are your…? — They're…", ru: "What colour is your…? — It's… / What colour are your…? — They're…", uz: "What colour is your…? — It's… / What colour are your…? — They're…" },
          { en: "«надеть» / «kiymoq» = put on: Put on your hat!", ru: "«Надеть» = put on: Put on your hat! — Надень шапку!", uz: "«Kiymoq» = put on: Put on your hat! — Shapkangni kiy!" },
        ],
        pattern: "a + red + dress · blue + jeans",
      },
      {
        t: "examples",
        items: [
          { en: "This is my new jacket.", tr: { ru: "Это моя новая куртка.", uz: "Bu mening yangi kurtkam." }, hl: "jacket" },
          { en: "Her dress is red.", tr: { ru: "Её платье красное.", uz: "Uning ko‘ylagi qizil." }, hl: "dress" },
          {
            en: "My jeans are blue.", tr: { ru: "Мои джинсы синие.", uz: "Mening jinsi shimim ko‘k." }, hl: "jeans are",
            note: { en: "jeans is always plural: are.", ru: "jeans — всегда множественное число: are.", uz: "jeans — doim ko‘plik: are." },
          },
          {
            en: "His trousers are black.", tr: { ru: "Его брюки чёрные.", uz: "Uning shimi qora." }, hl: "trousers are",
            note: { en: "One pair of trousers, but we say are.", ru: "Брюки одни, но говорим are.", uz: "Shim bitta, lekin are deymiz." },
          },
          { en: "I like your hat!", tr: { ru: "Мне нравится твоя шапка!", uz: "Shapkang menga yoqdi!" }, hl: "I like your hat" },
          { en: "A white T-shirt and blue jeans.", tr: { ru: "Белая футболка и синие джинсы.", uz: "Oq futbolka va ko‘k jinsi shim." }, hl: "A white T-shirt" },
          { en: "My socks are green.", tr: { ru: "Мои носки зелёные.", uz: "Paypog‘im yashil." }, hl: "socks" },
          { en: "Where are my shoes?", tr: { ru: "Где мои туфли?", uz: "Tuflilarim qayerda?" }, hl: "shoes" },
          {
            en: "It's cold. Put on your jacket!", tr: { ru: "Холодно. Надень куртку!", uz: "Sovuq. Kurtkangni kiy!" }, hl: "Put on",
            note: { en: "put on = «надеть» / «kiymoq».", ru: "put on = «надеть».", uz: "put on = «kiymoq»." },
          },
          { en: "What colour is your skirt? — It's yellow.", tr: { ru: "Какого цвета твоя юбка? — Жёлтая.", uz: "Yubkang qanaqa rangda? — Sariq." }, hl: "What colour" },
          { en: "Aziz has got a white shirt.", tr: { ru: "У Азиза белая рубашка.", uz: "Azizning oq ko‘ylagi bor." }, hl: "shirt" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "clothes", ipa: "/kləʊðz/", pos: "noun", def: { en: "things you wear: shirts, dresses, jeans…; always plural", ru: "всё, что мы носим: рубашки, платья, джинсы…; всегда во множественном числе", uz: "kiyadigan narsalarimiz: ko‘ylak, shim, kurtka…; doim ko‘plikda" }, tr: { ru: "одежда", uz: "kiyim" }, ex: "My clothes are in my bedroom.", exTr: { ru: "Моя одежда в спальне.", uz: "Kiyimlarim yotoqxonamda." } },
          { w: "shirt", ipa: "/ʃɜːt/", pos: "noun", def: { en: "a top with buttons and a collar", ru: "рубашка с пуговицами и воротником", uz: "tugmali va yoqali ko‘ylak" }, tr: { ru: "рубашка", uz: "ko‘ylak" }, ex: "Dad has got a blue shirt.", exTr: { ru: "У папы голубая рубашка.", uz: "Dadamning ko‘k ko‘ylagi bor." } },
          { w: "T-shirt", ipa: "/ˈtiː.ʃɜːt/", pos: "noun", def: { en: "a simple top with short sleeves, no buttons", ru: "простая футболка с короткими рукавами, без пуговиц", uz: "kalta yengli, tugmasiz oddiy kiyim" }, tr: { ru: "футболка", uz: "futbolka" }, ex: "I like my white T-shirt.", exTr: { ru: "Мне нравится моя белая футболка.", uz: "Oq futbolkam menga yoqadi." } },
          { w: "trousers", ipa: "/ˈtraʊ.zəz/", pos: "noun", def: { en: "clothes for your legs; always plural", ru: "брюки; всегда во множественном числе", uz: "oyoqqa kiyiladigan kiyim, shim; doim ko‘plikda" }, tr: { ru: "брюки", uz: "shim" }, ex: "His trousers are grey.", exTr: { ru: "Его брюки серые.", uz: "Uning shimi kulrang." } },
          { w: "jeans", ipa: "/dʒiːnz/", pos: "noun", def: { en: "trousers made of blue cotton; always plural", ru: "джинсы; всегда во множественном числе", uz: "jinsi shim; doim ko‘plikda" }, tr: { ru: "джинсы", uz: "jinsi shim" }, ex: "My jeans are new.", exTr: { ru: "Мои джинсы новые.", uz: "Jinsi shimim yangi." } },
          { w: "dress", ipa: "/dres/", pos: "noun", def: { en: "one piece of clothing for a woman or girl, top and skirt together", ru: "платье — верх и юбка вместе", uz: "ayollar ko‘ylagi — usti va etagi birga" }, tr: { ru: "платье", uz: "ko‘ylak (ayollar)" }, ex: "Madina has got a red dress.", exTr: { ru: "У Мадины красное платье.", uz: "Madinaning qizil ko‘ylagi bor." } },
          { w: "skirt", ipa: "/skɜːt/", pos: "noun", def: { en: "clothes for women and girls, from the waist down", ru: "юбка — одежда от талии вниз", uz: "yubka — beldan pastga kiyiladi" }, tr: { ru: "юбка", uz: "yubka" }, ex: "Her skirt is long.", exTr: { ru: "У неё длинная юбка.", uz: "Uning yubkasi uzun." } },
          { w: "shoes", ipa: "/ʃuːz/", pos: "noun", def: { en: "you wear them on your feet, outside", ru: "туфли, обувь — носят на ногах", uz: "oyoqqa kiyiladigan poyabzal" }, tr: { ru: "туфли, обувь", uz: "tufli, poyabzal" }, ex: "Take off your shoes, please.", exTr: { ru: "Сними обувь, пожалуйста.", uz: "Poyabzalingni yech, iltimos." } },
          { w: "socks", ipa: "/sɒks/", pos: "noun", def: { en: "you wear them on your feet, in your shoes", ru: "носки — их надевают под обувь", uz: "paypoq — poyabzal ichidan kiyiladi" }, tr: { ru: "носки", uz: "paypoq" }, ex: "My socks are white.", exTr: { ru: "Мои носки белые.", uz: "Paypog‘im oq." } },
          { w: "hat", ipa: "/hæt/", pos: "noun", def: { en: "you wear it on your head", ru: "шапка или шляпа — её носят на голове", uz: "shapka yoki shlyapa — boshga kiyiladi" }, tr: { ru: "шапка, шляпа", uz: "shapka, shlyapa" }, ex: "Put on your hat. It's cold!", exTr: { ru: "Надень шапку. Холодно!", uz: "Shapkangni kiy. Sovuq!" } },
          { w: "jacket", ipa: "/ˈdʒæk.ɪt/", pos: "noun", def: { en: "a short coat", ru: "куртка или пиджак — короткое пальто", uz: "kurtka — kalta palto" }, tr: { ru: "куртка, пиджак", uz: "kurtka" }, ex: "I like your jacket!", exTr: { ru: "Мне нравится твоя куртка!", uz: "Kurtkang menga yoqdi!" } },
          { w: "put on", ipa: "/ˌpʊt ˈɒn/", pos: "phrase", def: { en: "to start wearing something", ru: "надевать одежду", uz: "kiyimni kiymoq" }, tr: { ru: "надевать", uz: "kiymoq" }, ex: "Put on your shoes!", exTr: { ru: "Надень туфли!", uz: "Tuflingni kiy!" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Mum", voice: "f", text: "Timur, get up! It's cold today.", tr: { ru: "Тимур, вставай! Сегодня холодно.", uz: "Timur, tur! Bugun sovuq." } },
          { who: "Timur", voice: "m2", text: "OK, Mum. Where are my jeans?", tr: { ru: "Хорошо, мама. Где мои джинсы?", uz: "Xo‘p, oyi. Jinsi shimim qayerda?" } },
          { who: "Mum", voice: "f", text: "Your jeans are on the chair.", tr: { ru: "Твои джинсы на стуле.", uz: "Jinsi shiming stulning ustida." } },
          { who: "Timur", voice: "m2", text: "And my blue T-shirt?", tr: { ru: "А моя синяя футболка?", uz: "Ko‘k futbolkam-chi?" } },
          { who: "Mum", voice: "f", text: "It's in the bedroom. Put on your jacket, too!", tr: { ru: "Она в спальне. И куртку надень!", uz: "U yotoqxonada. Kurtkangni ham kiy!" } },
          { who: "Timur", voice: "m2", text: "My black jacket?", tr: { ru: "Мою чёрную куртку?", uz: "Qora kurtkamnimi?" } },
          { who: "Mum", voice: "f", text: "Yes. And your hat!", tr: { ru: "Да. И шапку!", uz: "Ha. Shapkangni ham!" } },
          { who: "Timur", voice: "m2", text: "Oh, Mum! I'm not a baby!", tr: { ru: "Ну мама! Я не маленький!", uz: "Voy, oyi! Men chaqaloq emasman!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "My jeans is blue.", right: "My jeans are blue.",
            why: { en: "jeans and trousers are always plural, so use are.", ru: "jeans и trousers — всегда множественное число, поэтому are.", uz: "jeans va trousers — doim ko‘plik, shuning uchun are." },
          },
          {
            wrong: "I have got a trousers.", right: "I have got trousers.",
            why: { en: "No a with trousers or jeans — they are plural.", ru: "С trousers и jeans a не ставится — это множественное число.", uz: "O‘zbek tilida «shim» birlikda, lekin trousers — ko‘plik, shuning uchun a qo‘yilmaydi." },
          },
          {
            wrong: "She has got a blue jeans.", right: "She has got blue jeans.",
            why: { en: "Plural word → no a: blue jeans.", ru: "Множественное число → без a: blue jeans.", uz: "Ko‘plikdagi so‘z → a siz: blue jeans." },
          },
          {
            wrong: "My clothes is in the bedroom.", right: "My clothes are in the bedroom.",
            why: { en: "clothes is always plural, so use are.", ru: "«Одежда» по-русски — единственное число, но clothes — всегда множественное: are.", uz: "«Kiyim» o‘zbek tilida birlikda bo‘lishi mumkin, lekin clothes — doim ko‘plik: are." },
          },
          {
            wrong: "I like you jacket.", right: "I like your jacket.",
            why: { en: "you = the person; your = belonging to you.", ru: "you — «ты», your — «твой».", uz: "you — «sen», your — «sening»." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-clothes-e1", kind: "match",
          instr: { en: "Match the clothes with their meaning.", ru: "Соедините одежду с переводом.", uz: "Kiyimlarni tarjimasi bilan moslang." },
          pairs: [
            { en: "shirt", m: { en: "a top with buttons", ru: "рубашка", uz: "ko‘ylak (erkaklar)" } },
            { en: "dress", m: { en: "top and skirt together", ru: "платье", uz: "ko‘ylak (ayollar)" } },
            { en: "skirt", m: { en: "from the waist down", ru: "юбка", uz: "yubka" } },
            { en: "hat", m: { en: "for your head", ru: "шапка, шляпа", uz: "shapka" } },
            { en: "jacket", m: { en: "a short coat", ru: "куртка", uz: "kurtka" } },
          ],
          hint: { en: "shirt and skirt look similar — read carefully.", ru: "shirt и skirt похожи — читайте внимательно.", uz: "shirt va skirt o‘xshash — diqqat bilan o‘qing." },
          why: { en: "shirt — a top with buttons, dress — top and skirt in one, skirt — waist down, hat — head, jacket — short coat.", ru: "shirt — рубашка, dress — платье, skirt — юбка, hat — шапка, jacket — куртка.", uz: "shirt — ko‘ylak, dress — ayollar ko‘ylagi, skirt — yubka, hat — shapka, jacket — kurtka." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-clothes-e2", kind: "match",
          instr: { en: "Match the clothes with their meaning.", ru: "Соедините одежду с переводом.", uz: "Kiyimlarni tarjimasi bilan moslang." },
          pairs: [
            { en: "trousers", m: { en: "for your legs", ru: "брюки", uz: "shim" } },
            { en: "jeans", m: { en: "blue cotton trousers", ru: "джинсы", uz: "jinsi shim" } },
            { en: "shoes", m: { en: "on your feet, outside", ru: "туфли", uz: "tufli" } },
            { en: "socks", m: { en: "on your feet, in your shoes", ru: "носки", uz: "paypoq" } },
            { en: "T-shirt", m: { en: "a simple top, no buttons", ru: "футболка", uz: "futbolka" } },
          ],
          hint: { en: "socks go IN your shoes.", ru: "socks надевают ПОД обувь.", uz: "socks poyabzal ICHIGA kiyiladi." },
          why: { en: "trousers, jeans — legs; shoes, socks — feet; T-shirt — a simple top.", ru: "trousers — брюки, jeans — джинсы, shoes — туфли, socks — носки, T-shirt — футболка.", uz: "trousers — shim, jeans — jinsi shim, shoes — tufli, socks — paypoq, T-shirt — futbolka." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-clothes-e3", kind: "mc", instr: CHOOSE,
          prompt: "You wear it on your head. It's a ___.",
          options: ["hat", "dress", "skirt"], answer: 0,
          hint: { en: "head → h__.", ru: "голова → h__.", uz: "bosh → h__." },
          why: { en: "A hat goes on your head.", ru: "Шапку (hat) носят на голове.", uz: "Shapka (hat) boshga kiyiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-clothes-e4", kind: "mc", instr: CHOOSE,
          prompt: "You wear them in your shoes. They're ___.",
          options: ["jackets", "socks", "hats"], answer: 1,
          hint: { en: "On your feet, under your shoes.", ru: "На ногах, под обувью.", uz: "Oyoqda, poyabzal ichida." },
          why: { en: "Socks go on your feet, in your shoes.", ru: "Носки (socks) надевают на ноги, под обувь.", uz: "Paypoq (socks) oyoqqa, poyabzal ichidan kiyiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-clothes-e5", kind: "mc", instr: CHOOSE,
          prompt: "My jeans ___ black.",
          options: ["is", "are"], answer: 1,
          wrong: { 0: { en: "jeans is always plural — use are.", ru: "jeans — всегда множественное число, нужно are.", uz: "jeans — doim ko‘plik, are kerak." } },
          hint: { en: "jeans ends in -s and is always plural.", ru: "jeans оканчивается на -s и всегда во множественном числе.", uz: "jeans -s bilan tugaydi va doim ko‘plikda." },
          why: { en: "My jeans are black.", ru: "My jeans are black — Мои джинсы чёрные.", uz: "My jeans are black — Jinsi shimim qora." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-clothes-e6", kind: "fill",
          instr: { en: "Write is or are.", ru: "Впишите is или are.", uz: "is yoki are ni yozing." },
          prompt: "Her T-shirt ___ white.",
          answer: ["is"],
          tr: { ru: "Её футболка белая.", uz: "Uning futbolkasi oq." },
          hint: { en: "One T-shirt.", ru: "Одна футболка.", uz: "Bitta futbolka." },
          why: { en: "T-shirt is one thing, so is: Her T-shirt is white.", ru: "T-shirt — один предмет, поэтому is.", uz: "T-shirt — bitta narsa, shuning uchun is." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-clothes-e7", kind: "fill",
          instr: { en: "Write is or are.", ru: "Впишите is или are.", uz: "is yoki are ni yozing." },
          prompt: "My trousers ___ grey.",
          answer: ["are"],
          tr: { ru: "Мои брюки серые.", uz: "Shimim kulrang." },
          hint: { en: "trousers is like jeans.", ru: "trousers — как jeans.", uz: "trousers — xuddi jeans kabi." },
          why: { en: "trousers is always plural: My trousers are grey.", ru: "trousers — всегда множественное число: My trousers are grey.", uz: "trousers — doim ko‘plik: My trousers are grey." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-clothes-e8", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I have got a red dress.", "I have got a jeans.", "My shoes are new.", "His trousers is black."], answer: [0, 2],
          hint: { en: "Check a and is/are with plural words.", ru: "Проверьте a и is/are с множественным числом.", uz: "Ko‘plikdagi so‘zlar bilan a va is/are ni tekshiring." },
          why: { en: "a red dress ✓, shoes are ✓. No a with jeans; trousers takes are.", ru: "a red dress ✓, shoes are ✓. С jeans без a; trousers — с are.", uz: "a red dress ✓, shoes are ✓. jeans bilan a yo‘q; trousers — are bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-clothes-e9", kind: "order", instr: ORDER,
          words: ["I", "like", "your", "red", "hat."],
          tr: { ru: "Мне нравится твоя красная шапка.", uz: "Qizil shapkang menga yoqdi." },
          hint: { en: "Colour before the noun: red hat.", ru: "Цвет перед существительным: red hat.", uz: "Rang otdan oldin: red hat." },
          why: { en: "I like your red hat. — colour + clothes.", ru: "I like your red hat. — цвет + одежда.", uz: "I like your red hat. — rang + kiyim." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-clothes-e10", kind: "order", instr: ORDER,
          words: ["My", "jeans", "are", "blue."], extra: ["is"],
          tr: { ru: "Мои джинсы синие.", uz: "Jinsi shimim ko‘k." },
          hint: { en: "One word is extra. jeans → is or are?", ru: "Одно слово лишнее. jeans → is или are?", uz: "Bitta so‘z ortiqcha. jeans → is yoki are?" },
          why: { en: "My jeans are blue. is is extra.", ru: "My jeans are blue. is лишнее.", uz: "My jeans are blue. is ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-clothes-e11", kind: "fix", instr: FIX,
          sentence: "My trousers is black.", at: 2, answer: ["are"],
          hint: { en: "trousers is always plural.", ru: "trousers — всегда множественное число.", uz: "trousers — doim ko‘plik." },
          why: { en: "My trousers are black.", ru: "My trousers are black — Мои брюки чёрные.", uz: "My trousers are black — Shimim qora." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-clothes-e12", kind: "fix", instr: FIX,
          sentence: "I like you hat.", at: 2, answer: ["your"],
          hint: { en: "«твоя» / «sening» = ?", ru: "«Твоя» = ?", uz: "«Sening» = ?" },
          why: { en: "your = belonging to you: I like your hat.", ru: "your — «твой, твоя»: I like your hat.", uz: "your — «sening»: I like your hat." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-clothes-e13", kind: "listen", instr: LISTEN,
          say: "Anna has got a yellow skirt and a white T-shirt.",
          prompt: "What colour is Anna's skirt?",
          options: ["yellow", "white", "blue"], answer: 0,
          hint: { en: "Listen for the colour before skirt.", ru: "Слушайте цвет перед словом skirt.", uz: "skirt dan oldingi rangga quloq soling." },
          why: { en: "a yellow skirt and a white T-shirt.", ru: "Жёлтая юбка и белая футболка.", uz: "Sariq yubka va oq futbolka." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-clothes-e14", kind: "listen", instr: LISTEN,
          say: "Tom, your shoes are in the bedroom, and your socks are on the chair.",
          prompt: "Where are Tom's shoes?",
          options: ["In the kitchen", "In the bedroom", "On the chair"], answer: 1,
          hint: { en: "Listen for shoes.", ru: "Слушайте слово shoes.", uz: "shoes so‘ziga quloq soling." },
          why: { en: "His shoes are in the bedroom.", ru: "Его туфли в спальне.", uz: "Uning tuflisi yotoqxonada." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-clothes-e15", kind: "dict", instr: DICT,
          say: "My jeans are blue.",
          answer: ["My jeans are blue."],
          hint: { en: "Four words. jeans + are.", ru: "Четыре слова. jeans + are.", uz: "To‘rtta so‘z. jeans + are." },
          why: { en: "My jeans are blue. — jeans is plural.", ru: "My jeans are blue. — jeans во множественном числе.", uz: "My jeans are blue. — jeans ko‘plikda." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-clothes-e16", kind: "dict", instr: DICT,
          say: "Put on your jacket.",
          answer: ["Put on your jacket.", "Put on your jacket!"],
          hint: { en: "put on = «надень» / «kiy».", ru: "put on = «надень».", uz: "put on = «kiy»." },
          why: { en: "Put on your jacket. — jacket: j-a-c-k-e-t.", ru: "Put on your jacket. — jacket пишется j-a-c-k-e-t.", uz: "Put on your jacket. — jacket: j-a-c-k-e-t." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then look at your clothes and say what you are wearing: My T-shirt is…",
          ru: "Послушайте и повторите. Потом посмотрите на свою одежду и скажите, какая она: My T-shirt is…",
          uz: "Tinglang va takrorlang. Keyin kiyimingizga qarab ayting: My T-shirt is…",
        },
        lines: [
          { voice: "f", text: "My T-shirt is white.", tr: { ru: "Моя футболка белая.", uz: "Futbolkam oq." } },
          { voice: "m", text: "My jeans are blue.", tr: { ru: "Мои джинсы синие.", uz: "Jinsi shimim ko‘k." } },
          { voice: "f2", text: "I like your red dress!", tr: { ru: "Мне нравится твоё красное платье!", uz: "Qizil ko‘ylagingiz menga yoqdi!" } },
          { voice: "m2", text: "Put on your hat. It's cold!", tr: { ru: "Надень шапку. Холодно!", uz: "Shapkangni kiy. Sovuq!" } },
        ],
      },
      {
        t: "write", min: 15,
        prompt: {
          en: "Write about your favourite clothes. Say the colours. (4 short sentences)",
          ru: "Напишите о своей любимой одежде. Назовите цвета. (4 коротких предложения)",
          uz: "Sevimli kiyimlaringiz haqida yozing. Ranglarini ayting. (4 ta qisqa gap)",
        },
        tips: [
          { en: "Colour before the noun: a black jacket.", ru: "Цвет перед существительным: a black jacket.", uz: "Rang otdan oldin: a black jacket." },
          { en: "jeans, trousers, shoes → are.", ru: "jeans, trousers, shoes → are.", uz: "jeans, trousers, shoes → are." },
        ],
        model: "My favourite clothes are blue jeans and a white T-shirt. I have got a black jacket. My shoes are black, too. I like my red hat.",
        modelTr: {
          ru: "Моя любимая одежда — синие джинсы и белая футболка. У меня есть чёрная куртка. Мои туфли тоже чёрные. Мне нравится моя красная шапка.",
          uz: "Mening sevimli kiyimlarim — ko‘k jinsi shim va oq futbolka. Mening qora kurtkam bor. Tuflilarim ham qora. Qizil shapkam menga yoqadi.",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-clothes-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which one do you wear on your legs?",
        options: ["a hat", "trousers", "a jacket"], answer: 1,
        hint: { en: "Legs → t_______.", ru: "Ноги → t_______.", uz: "Oyoqlar → t_______." },
        why: { en: "Trousers are for your legs.", ru: "Брюки (trousers) носят на ногах.", uz: "Shim (trousers) oyoqqa kiyiladi." },
      },
      {
        id: "prea1-clothes-q2", kind: "mc", instr: CHOOSE,
        prompt: "Which is correct?",
        options: ["a blue jeans", "blue jeans", "a jeans blue"], answer: 1,
        hint: { en: "jeans is plural; colour comes first.", ru: "jeans — множественное число; цвет — впереди.", uz: "jeans — ko‘plik; rang — oldinda." },
        why: { en: "blue jeans — no a, colour before the noun.", ru: "blue jeans — без a, цвет перед существительным.", uz: "blue jeans — a siz, rang otdan oldin." },
      },
      {
        id: "prea1-clothes-q3", kind: "fill",
        instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
        prompt: "It's cold. Put ___ your hat!",
        answer: ["on"],
        tr: { ru: "Холодно. Надень шапку!", uz: "Sovuq. Shapkangni kiy!" },
        hint: { en: "put o_ = «надеть» / «kiymoq».", ru: "put o_ = «надеть».", uz: "put o_ = «kiymoq»." },
        why: { en: "put on = to start wearing: Put on your hat!", ru: "put on = надеть: Put on your hat!", uz: "put on = kiymoq: Put on your hat!" },
      },
      {
        id: "prea1-clothes-q4", kind: "fix", instr: FIX,
        sentence: "Her shoes is red.", at: 2, answer: ["are"],
        hint: { en: "shoes = two.", ru: "shoes — их две.", uz: "shoes — ikkita." },
        why: { en: "shoes is plural: Her shoes are red.", ru: "shoes — множественное число: Her shoes are red.", uz: "shoes — ko‘plik: Her shoes are red." },
      },
      {
        id: "prea1-clothes-q5", kind: "listen", instr: LISTEN,
        say: "I have got a green jacket and black trousers.",
        prompt: "What colour is the jacket?",
        options: ["black", "green", "grey"], answer: 1,
        hint: { en: "Listen for the colour before jacket.", ru: "Слушайте цвет перед jacket.", uz: "jacket dan oldingi rangga quloq soling." },
        why: { en: "a green jacket and black trousers.", ru: "Зелёная куртка и чёрные брюки.", uz: "Yashil kurtka va qora shim." },
      },
    ],
  },
  {
    id: "prea1-feelings", level: "prea1", unit: "prea1-u5", title: "Feelings",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to say how you feel (I'm hungry, I'm tired), ask How are you? and Are you cold?, and answer.",
      ru: "Вы сможете сказать, как вы себя чувствуете (I'm hungry — Я голоден, I'm tired — Я устал), спросить How are you? и Are you cold? и ответить на эти вопросы.",
      uz: "Siz o‘zingizni qanday his qilayotganingizni ayta olasiz (I'm hungry — Qornim och, I'm tired — Charchadim), How are you? va Are you cold? deb so‘ray olasiz va javob bera olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "I'm hungry — not I have hunger", ru: "I'm hungry — а не I have hunger", uz: "I'm hungry — I have hunger emas" },
        body: {
          en: "In English, feelings are adjectives after the verb to be: I'm happy. She's tired. We're hungry. Do NOT translate word for word. «Мне холодно» is I'm cold. «Qornim och» is I'm hungry. Never forget am / is / are: I'm tired, not I tired.",
          ru: "В английском чувства — это прилагательные после глагола to be: I'm happy (Я счастлив). She's tired (Она устала). We're hungry (Мы голодны). НЕ переводите дословно! «Мне холодно» — это I'm cold, а не «To me is cold». «Я хочу есть» — I'm hungry, а не «I have hunger». И никогда не пропускайте am / is / are: в русском «Я устал» — без глагола, а в английском нужно I'm tired, а не «I tired».",
          uz: "Ingliz tilida his-tuyg‘ular to be fe’lidan keyin keladigan sifatlar: I'm happy (Men xursandman). She's tired (U charchagan). We're hungry (Qornimiz och). So‘zma-so‘z tarjima QILMANG! «Qornim och» — bu I'm hungry, «My stomach is hungry» emas. «Sovqotdim» — I'm cold. am / is / are ni hech qachon tashlab ketmang: I'm tired, «I tired» emas.",
        },
        rules: [
          { en: "I'm / You're / He's / She's / We're / They're + feeling: I'm hungry.", ru: "I'm / You're / He's / She's / We're / They're + чувство: I'm hungry.", uz: "I'm / You're / He's / She's / We're / They're + his: I'm hungry." },
          { en: "Negative: I'm not tired. He isn't angry.", ru: "Отрицание: I'm not tired. He isn't angry.", uz: "Inkor: I'm not tired. He isn't angry." },
          { en: "Question: Are you hungry? — Yes, I am. / No, I'm not.", ru: "Вопрос: Are you hungry? — Yes, I am. / No, I'm not.", uz: "Savol: Are you hungry? — Yes, I am. / No, I'm not." },
          { en: "Don't say I have hunger / I have cold. Say I'm hungry / I'm cold.", ru: "Не говорите I have hunger / I have cold. Правильно: I'm hungry / I'm cold.", uz: "I have hunger / I have cold demang. To‘g‘risi: I'm hungry / I'm cold." },
        ],
        pattern: "I'm + hungry · She's + tired · Are you + cold?",
      },
      {
        t: "explain",
        head: { en: "How are you? and two traps", ru: "How are you? и две ловушки", uz: "How are you? va ikki tuzoq" },
        body: {
          en: "How are you? is a friendly question. Answers: I'm fine, thanks. / I'm OK. / I'm tired. Then ask back: And you? Trap 1: I'm bored = I have nothing to do. I'm boring = I am not interesting! Trap 2: I'm cold / I'm hot is about your body. For the weather, say It's cold / It's hot.",
          ru: "How are you? — дружеский вопрос «Как дела?». Ответы: I'm fine, thanks (Хорошо, спасибо). / I'm OK (Нормально). / I'm tired (Я устал). Потом спросите в ответ: And you? (А ты?). Ловушка 1: I'm bored — мне скучно. А I'm boring — «я скучный человек»! Ловушка 2: I'm cold / I'm hot — о вашем теле (мне холодно / жарко). О погоде говорят It's cold / It's hot — на улице холодно / жарко.",
          uz: "How are you? — do‘stona savol: «Qalaysiz?». Javoblar: I'm fine, thanks (Yaxshi, rahmat). / I'm OK (Yomon emas). / I'm tired (Charchadim). Keyin qaytarib so‘rang: And you? (O‘zingiz-chi?). 1-tuzoq: I'm bored — zerikdim. I'm boring esa — «men zerikarli odamman»! 2-tuzoq: I'm cold / I'm hot — tanangiz haqida (sovqotdim / isib ketdim). Ob-havo haqida It's cold / It's hot deyiladi — havo sovuq / issiq.",
        },
        rules: [
          { en: "How are you? — I'm fine, thanks. And you?", ru: "How are you? — I'm fine, thanks. And you?", uz: "How are you? — I'm fine, thanks. And you?" },
          { en: "bored (a feeling) ≠ boring (a thing or person that makes you bored): The film is boring. I'm bored.", ru: "bored (чувство: мне скучно) ≠ boring (скучный фильм или человек): The film is boring. I'm bored.", uz: "bored (his: zerikdim) ≠ boring (zerikarli film yoki odam): The film is boring. I'm bored." },
          { en: "Person: I'm cold. Weather: It's cold today.", ru: "Человек: I'm cold (мне холодно). Погода: It's cold today (сегодня холодно).", uz: "Odam: I'm cold (sovqotdim). Ob-havo: It's cold today (bugun havo sovuq)." },
          { en: "very makes it stronger: I'm very tired.", ru: "very усиливает: I'm very tired — Я очень устал.", uz: "very kuchaytiradi: I'm very tired — Men juda charchadim." },
        ],
        pattern: "How are you? — I'm fine, thanks. And you?",
      },
      {
        t: "examples",
        items: [
          { en: "I'm happy today.", tr: { ru: "Я сегодня счастлив.", uz: "Bugun men xursandman." }, hl: "happy" },
          { en: "She's sad.", tr: { ru: "Ей грустно.", uz: "U xafa." }, hl: "sad" },
          { en: "We're tired after school.", tr: { ru: "Мы устаём после школы.", uz: "Maktabdan keyin charchaymiz." }, hl: "tired" },
          {
            en: "I'm hungry. Let's eat!", tr: { ru: "Я голоден. Давай поедим!", uz: "Qornim och. Keling, ovqatlanamiz!" }, hl: "I'm hungry",
            note: { en: "Not I have hunger.", ru: "Не I have hunger.", uz: "I have hunger emas." },
          },
          { en: "Are you thirsty? — Yes, I am.", tr: { ru: "Ты хочешь пить? — Да.", uz: "Chanqadingmi? — Ha." }, hl: "thirsty" },
          { en: "He isn't angry.", tr: { ru: "Он не сердится.", uz: "Uning jahli chiqmagan." }, hl: "angry" },
          {
            en: "I'm cold. Close the window, please.", tr: { ru: "Мне холодно. Закрой окно, пожалуйста.", uz: "Sovqotdim. Derazani yoping, iltimos." }, hl: "I'm cold",
            note: { en: "«Мне холодно» = I'm cold.", ru: "«Мне холодно» = I'm cold, а не «To me is cold».", uz: "«Sovqotdim» = I'm cold." },
          },
          {
            en: "It's hot today.", tr: { ru: "Сегодня жарко.", uz: "Bugun havo issiq." }, hl: "It's hot",
            note: { en: "Weather → It's.", ru: "Погода → It's.", uz: "Ob-havo → It's." },
          },
          { en: "My little brother is scared of dogs.", tr: { ru: "Мой младший брат боится собак.", uz: "Ukam itlardan qo‘rqadi." }, hl: "scared" },
          {
            en: "I'm bored. Let's play a game!", tr: { ru: "Мне скучно. Давай поиграем!", uz: "Zerikdim. Keling, o‘yin o‘ynaymiz!" }, hl: "bored",
            note: { en: "bored, not boring!", ru: "bored, а не boring!", uz: "bored, boring emas!" },
          },
          { en: "How are you? — I'm fine, thanks.", tr: { ru: "Как дела? — Хорошо, спасибо.", uz: "Qalaysiz? — Yaxshi, rahmat." }, hl: "How are you?" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "happy", ipa: "/ˈhæp.i/", pos: "adjective", def: { en: "feeling good; you smile", ru: "радостный, вы улыбаетесь", uz: "xursand, siz jilmayasiz" }, tr: { ru: "счастливый, радостный", uz: "xursand, baxtli" }, ex: "I'm happy. It's my birthday!", exTr: { ru: "Я счастлив. У меня день рождения!", uz: "Men xursandman. Bugun tug‘ilgan kunim!" } },
          { w: "sad", ipa: "/sæd/", pos: "adjective", def: { en: "not happy; you want to cry", ru: "грустный, хочется плакать", uz: "xafa, yig‘lagingiz keladi" }, tr: { ru: "грустный", uz: "xafa, g‘amgin" }, ex: "Why are you sad?", exTr: { ru: "Почему тебе грустно?", uz: "Nega xafasan?" } },
          { w: "tired", ipa: "/ˈtaɪəd/", pos: "adjective", def: { en: "you want to sleep or rest", ru: "уставший, хочется спать или отдохнуть", uz: "charchagan, uxlagingiz yoki dam olgingiz keladi" }, tr: { ru: "уставший", uz: "charchagan" }, ex: "I'm tired after work.", exTr: { ru: "Я устаю после работы.", uz: "Ishdan keyin charchayman." } },
          { w: "hungry", ipa: "/ˈhʌŋ.ɡri/", pos: "adjective", def: { en: "you want to eat", ru: "голодный, хочется есть", uz: "qorni och, ovqat yegingiz keladi" }, tr: { ru: "голодный", uz: "och" }, ex: "Are you hungry?", exTr: { ru: "Ты голоден?", uz: "Qorning ochmi?" } },
          { w: "thirsty", ipa: "/ˈθɜː.sti/", pos: "adjective", def: { en: "you want to drink", ru: "хочется пить", uz: "chanqagan, suv ichgingiz keladi" }, tr: { ru: "испытывающий жажду", uz: "chanqagan" }, ex: "I'm thirsty. Can I have some water?", exTr: { ru: "Я хочу пить. Можно мне воды?", uz: "Chanqadim. Suv bersangiz?" } },
          { w: "angry", ipa: "/ˈæŋ.ɡri/", pos: "adjective", def: { en: "very unhappy with someone; you want to shout", ru: "злой, сердитый, хочется кричать", uz: "jahli chiqqan, baqirgingiz keladi" }, tr: { ru: "злой, сердитый", uz: "jahli chiqqan" }, ex: "Dad is angry with me.", exTr: { ru: "Папа сердится на меня.", uz: "Dadamning menga jahli chiqqan." } },
          { w: "cold", ipa: "/kəʊld/", pos: "adjective", def: { en: "your body feels no heat; you want a jacket", ru: "вам холодно, хочется надеть куртку", uz: "sovqotgan, kurtka kiygingiz keladi" }, tr: { ru: "холодно (мне)", uz: "sovqotgan" }, ex: "I'm cold. Where is my hat?", exTr: { ru: "Мне холодно. Где моя шапка?", uz: "Sovqotdim. Shapkam qayerda?" } },
          { w: "hot", ipa: "/hɒt/", pos: "adjective", def: { en: "your body feels too warm", ru: "вам жарко", uz: "isib ketgan, issiq" }, tr: { ru: "жарко (мне)", uz: "issiq, isib ketgan" }, ex: "I'm hot. Open the window, please.", exTr: { ru: "Мне жарко. Открой окно, пожалуйста.", uz: "Isib ketdim. Derazani och, iltimos." } },
          { w: "scared", ipa: "/skeəd/", pos: "adjective", def: { en: "afraid; you feel fear", ru: "испуганный, вам страшно", uz: "qo‘rqqan" }, tr: { ru: "испуганный", uz: "qo‘rqqan" }, ex: "Are you scared of the dark?", exTr: { ru: "Ты боишься темноты?", uz: "Qorong‘ilikdan qo‘rqasanmi?" } },
          { w: "bored", ipa: "/bɔːd/", pos: "adjective", def: { en: "you have nothing to do and are not interested", ru: "вам скучно, нечем заняться", uz: "zerikkan, qiladigan ishingiz yo‘q" }, tr: { ru: "скучающий («мне скучно»)", uz: "zerikkan" }, ex: "I'm bored. Let's go out!", exTr: { ru: "Мне скучно. Пойдём погуляем!", uz: "Zerikdim. Keling, tashqariga chiqamiz!" } },
          { w: "fine", ipa: "/faɪn/", pos: "adjective", def: { en: "well, OK", ru: "хорошо, в порядке", uz: "yaxshi, joyida" }, tr: { ru: "хорошо", uz: "yaxshi" }, ex: "I'm fine, thanks.", exTr: { ru: "У меня всё хорошо, спасибо.", uz: "Yaxshi, rahmat." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Dilnoza", voice: "f", text: "Hi, Aziz! How are you?", tr: { ru: "Привет, Азиз! Как дела?", uz: "Salom, Aziz! Qalaysan?" } },
          { who: "Aziz", voice: "m", text: "Hi, Dilnoza. I'm tired.", tr: { ru: "Привет, Дильноза. Я устал.", uz: "Salom, Dilnoza. Charchadim." } },
          { who: "Dilnoza", voice: "f", text: "Are you hungry?", tr: { ru: "Ты голоден?", uz: "Qorning ochmi?" } },
          { who: "Aziz", voice: "m", text: "Yes, I'm very hungry. And thirsty!", tr: { ru: "Да, я очень голоден. И хочу пить!", uz: "Ha, qornim juda och. Chanqadim ham!" } },
          { who: "Dilnoza", voice: "f", text: "Here's an apple and some water.", tr: { ru: "Вот яблоко и немного воды.", uz: "Mana, olma va ozgina suv." } },
          { who: "Aziz", voice: "m", text: "Thank you! Now I'm happy.", tr: { ru: "Спасибо! Теперь я счастлив.", uz: "Rahmat! Endi xursandman." } },
          { who: "Dilnoza", voice: "f", text: "Good! I'm happy, too.", tr: { ru: "Отлично! Я тоже рада.", uz: "Zo‘r! Men ham xursandman." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I have hunger.", right: "I'm hungry.",
            why: { en: "Feelings use be + adjective: I'm hungry.", ru: "Чувства выражаются через be + прилагательное: I'm hungry (я голоден).", uz: "His-tuyg‘ular be + sifat orqali ifodalanadi: I'm hungry (qornim och)." },
          },
          {
            wrong: "I tired.", right: "I'm tired.",
            why: { en: "Don't forget am. English sentences need a verb.", ru: "Не пропускайте am! По-русски «Я устал» — без глагола-связки, а в английском он нужен.", uz: "am ni tashlab ketmang! Ingliz tilidagi gapda fe’l bo‘lishi shart." },
          },
          {
            wrong: "For me it's cold.", right: "I'm cold.",
            why: { en: "«Мне холодно» = I'm cold. Start with I'm.", ru: "«Мне холодно» = I'm cold. Начинайте с I'm, а не с «for me» или «to me».", uz: "«Sovqotdim» = I'm cold. I'm bilan boshlang." },
          },
          {
            wrong: "This lesson is long. I am boring.", right: "This lesson is long. I am bored.",
            why: { en: "I'm bored = I feel bored. I'm boring = I'm not interesting!", ru: "I'm bored — мне скучно. I'm boring — я скучный (неинтересный) человек!", uz: "I'm bored — zerikdim. I'm boring — men zerikarli odamman!" },
          },
          {
            wrong: "Today is very cold.", right: "It's very cold today.",
            why: { en: "For weather, start with It's: It's cold today.", ru: "О погоде говорят с It's: It's cold today — Сегодня холодно.", uz: "Ob-havo haqida It's bilan boshlanadi: It's cold today — Bugun havo sovuq." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-feelings-e1", kind: "match",
          instr: { en: "Match the feelings with their meaning.", ru: "Соедините чувства с их значением.", uz: "His-tuyg‘ularni ma’nosi bilan moslang." },
          pairs: [
            { en: "happy", m: { en: "you smile", ru: "радостный — вы улыбаетесь", uz: "xursand — jilmayasiz" } },
            { en: "sad", m: { en: "you want to cry", ru: "грустный — хочется плакать", uz: "xafa — yig‘lagingiz keladi" } },
            { en: "tired", m: { en: "you want to sleep", ru: "уставший — хочется спать", uz: "charchagan — uxlagingiz keladi" } },
            { en: "hungry", m: { en: "you want to eat", ru: "голодный — хочется есть", uz: "och — ovqat yegingiz keladi" } },
            { en: "thirsty", m: { en: "you want to drink", ru: "хочется пить", uz: "chanqagan — suv ichgingiz keladi" } },
          ],
          hint: { en: "hungry → eat, thirsty → drink.", ru: "hungry → есть, thirsty → пить.", uz: "hungry → yemoq, thirsty → ichmoq." },
          why: { en: "happy — smile, sad — cry, tired — sleep, hungry — eat, thirsty — drink.", ru: "happy — радостный, sad — грустный, tired — уставший, hungry — голодный, thirsty — хочет пить.", uz: "happy — xursand, sad — xafa, tired — charchagan, hungry — och, thirsty — chanqagan." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-feelings-e2", kind: "match",
          instr: { en: "Match the feelings with their meaning.", ru: "Соедините чувства с их значением.", uz: "His-tuyg‘ularni ma’nosi bilan moslang." },
          pairs: [
            { en: "angry", m: { en: "you want to shout", ru: "злой — хочется кричать", uz: "jahli chiqqan — baqirgingiz keladi" } },
            { en: "scared", m: { en: "you feel fear", ru: "испуганный — страшно", uz: "qo‘rqqan — qo‘rqasiz" } },
            { en: "bored", m: { en: "you have nothing to do", ru: "скучно — нечего делать", uz: "zerikkan — qiladigan ish yo‘q" } },
            { en: "cold", m: { en: "you want a jacket", ru: "холодно — хочется надеть куртку", uz: "sovqotgan — kurtka kiygingiz keladi" } },
            { en: "hot", m: { en: "you want to open the window", ru: "жарко — хочется открыть окно", uz: "isib ketgan — derazani ochgingiz keladi" } },
          ],
          hint: { en: "cold → jacket, hot → open the window.", ru: "cold → куртка, hot → открыть окно.", uz: "cold → kurtka, hot → derazani ochish." },
          why: { en: "angry — shout, scared — fear, bored — nothing to do, cold — jacket, hot — open the window.", ru: "angry — злой, scared — испуганный, bored — скучно, cold — холодно, hot — жарко.", uz: "angry — jahli chiqqan, scared — qo‘rqqan, bored — zerikkan, cold — sovqotgan, hot — isib ketgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-feelings-e3", kind: "mc", instr: CHOOSE,
          prompt: "You want to eat. You are ___.",
          options: ["hungry", "thirsty", "tired"], answer: 0,
          wrong: { 1: { en: "thirsty = you want to drink.", ru: "thirsty — хочется пить.", uz: "thirsty — suv ichgingiz keladi." } },
          hint: { en: "eat → h_____.", ru: "есть → h_____.", uz: "yemoq → h_____." },
          why: { en: "hungry = you want to eat.", ru: "hungry — голодный, хочется есть.", uz: "hungry — qorni och." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-feelings-e4", kind: "mc", instr: CHOOSE,
          prompt: "You want to sleep. You are ___.",
          options: ["bored", "tired", "angry"], answer: 1,
          hint: { en: "After a long day…", ru: "После длинного дня…", uz: "Uzoq kundan keyin…" },
          why: { en: "tired = you want to sleep or rest.", ru: "tired — уставший, хочется спать.", uz: "tired — charchagan, uxlagingiz keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-feelings-e5", kind: "mc",
          instr: { en: "Choose the correct sentence.", ru: "Выберите правильное предложение.", uz: "To‘g‘ri gapni tanlang." },
          prompt: "Which sentence is correct?",
          options: ["I have hunger.", "I'm hungry.", "I hungry."], answer: 1,
          wrong: {
            0: { en: "We don't say have hunger. Use be + hungry.", ru: "Так не говорят. Нужно be + hungry.", uz: "Bunday deyilmaydi. be + hungry kerak." },
            2: { en: "The verb am is missing.", ru: "Пропущен глагол am.", uz: "am fe’li tushib qolgan." },
          },
          hint: { en: "I + am + feeling.", ru: "I + am + чувство.", uz: "I + am + his." },
          why: { en: "I'm hungry = I am hungry.", ru: "I'm hungry = I am hungry — Я голоден.", uz: "I'm hungry = I am hungry — Qornim och." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-feelings-e6", kind: "fill",
          instr: { en: "Write am, is or are.", ru: "Впишите am, is или are.", uz: "am, is yoki are ni yozing." },
          prompt: "She ___ happy today.",
          answer: ["is"],
          tr: { ru: "Она сегодня счастлива.", uz: "U bugun xursand." },
          hint: { en: "she → ?", ru: "she → ?", uz: "she → ?" },
          why: { en: "she is: She is happy today.", ru: "С she — is: She is happy today.", uz: "she is: She is happy today." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-feelings-e7", kind: "fill",
          instr: { en: "Write am, is or are.", ru: "Впишите am, is или are.", uz: "am, is yoki are ni yozing." },
          prompt: "We ___ thirsty.",
          answer: ["are"],
          tr: { ru: "Мы хотим пить.", uz: "Biz chanqadik." },
          hint: { en: "we → ?", ru: "we → ?", uz: "we → ?" },
          why: { en: "we are: We are thirsty.", ru: "С we — are: We are thirsty.", uz: "we are: We are thirsty." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-feelings-e8", kind: "fill",
          instr: { en: "Write the feeling.", ru: "Напишите чувство.", uz: "His-tuyg‘uni yozing." },
          prompt: "This film is boring. I'm ___.",
          answer: ["bored"],
          tr: { ru: "Этот фильм скучный. Мне скучно.", uz: "Bu film zerikarli. Men zerikdim." },
          hint: { en: "The feeling ends in -ed: b____.", ru: "Чувство оканчивается на -ed: b____.", uz: "His -ed bilan tugaydi: b____." },
          why: { en: "The film is boring; I feel bored.", ru: "Фильм — boring (скучный), а я — bored (мне скучно).", uz: "Film — boring (zerikarli), men esa — bored (zerikdim)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-feelings-e9", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I'm cold.", "I have cold.", "It's hot today.", "He tired."], answer: [0, 2],
          hint: { en: "Look for be: am / is / it's.", ru: "Ищите be: am / is / it's.", uz: "be ni qidiring: am / is / it's." },
          why: { en: "I'm cold ✓, It's hot today ✓. Not have cold; He tired needs is: He's tired.", ru: "I'm cold ✓, It's hot today ✓. Не have cold; в He tired нужен is: He's tired.", uz: "I'm cold ✓, It's hot today ✓. have cold emas; He tired da is kerak: He's tired." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-feelings-e10", kind: "order", instr: ORDER_Q,
          words: ["How", "are", "you?"],
          tr: { ru: "Как дела?", uz: "Qalaysiz?" },
          hint: { en: "Question word first.", ru: "Вопросительное слово — первое.", uz: "So‘roq so‘z birinchi keladi." },
          why: { en: "How are you? — a friendly question.", ru: "How are you? — «Как дела?»", uz: "How are you? — «Qalaysiz?»" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-feelings-e11", kind: "order", instr: ORDER,
          words: ["We", "are", "very", "tired."], extra: ["have"],
          tr: { ru: "Мы очень устали.", uz: "Biz juda charchadik." },
          hint: { en: "One word is extra. very comes before tired.", ru: "Одно слово лишнее. very стоит перед tired.", uz: "Bitta so‘z ortiqcha. very tired dan oldin keladi." },
          why: { en: "We are very tired. — be + very + feeling; have is extra.", ru: "We are very tired. — be + very + чувство; have лишнее.", uz: "We are very tired. — be + very + his; have ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-feelings-e12", kind: "fix", instr: FIX,
          sentence: "This lesson is long. I am boring.", at: 6, answer: ["bored"],
          hint: { en: "How do YOU feel?", ru: "Что чувствуете ВЫ?", uz: "SIZ nimani his qilyapsiz?" },
          why: { en: "I am bored (my feeling). I am boring = I am not interesting!", ru: "I am bored — мне скучно. I am boring — «я скучный»!", uz: "I am bored — zerikdim. I am boring — «men zerikarliman»!" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-feelings-e13", kind: "fix", instr: FIX,
          sentence: "My brother is hunger.", at: 3, answer: ["hungry"],
          hint: { en: "We need an adjective: -y at the end.", ru: "Нужно прилагательное с -y на конце.", uz: "Oxiri -y bilan tugaydigan sifat kerak." },
          why: { en: "hunger is a noun; after is we need the adjective hungry.", ru: "hunger — существительное (голод); после is нужно прилагательное hungry.", uz: "hunger — ot (ochlik); is dan keyin hungry sifati kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-feelings-e14", kind: "listen", instr: LISTEN,
          say: "Hi, I'm Olga. I'm not hungry, but I'm very thirsty.",
          prompt: "What does Olga want?",
          options: ["to eat", "to drink", "to sleep"], answer: 1,
          hint: { en: "Listen for not and very.", ru: "Слушайте not и very.", uz: "not va very ga quloq soling." },
          why: { en: "She is very thirsty, so she wants to drink.", ru: "Она очень хочет пить — thirsty.", uz: "U juda chanqagan — thirsty." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-feelings-e15", kind: "listen", instr: LISTEN,
          say: "How are you, Timur? — I'm tired. I want to sleep.",
          prompt: "How is Timur?",
          options: ["happy", "tired", "angry"], answer: 1,
          hint: { en: "He wants to sleep.", ru: "Он хочет спать.", uz: "U uxlashni xohlaydi." },
          why: { en: "Timur is tired.", ru: "Тимур устал — tired.", uz: "Timur charchagan — tired." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-feelings-e16", kind: "dict", instr: DICT,
          say: "I'm cold.",
          answer: ["I'm cold.", "I am cold."],
          hint: { en: "Two words: I'm + feeling.", ru: "Два слова: I'm + чувство.", uz: "Ikki so‘z: I'm + his." },
          why: { en: "I'm cold. — «Мне холодно» / «Sovqotdim».", ru: "I'm cold — Мне холодно.", uz: "I'm cold — Sovqotdim." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play. Listen to Lola and read Rustam's part aloud. Then do it again and say how YOU feel today.",
          ru: "Ролевая игра. Слушайте Лолу и читайте вслух слова Рустама. Потом повторите и скажите, как ВЫ себя чувствуете сегодня.",
          uz: "Rolli o‘yin. Lolani tinglang va Rustamning gaplarini ovoz chiqarib o‘qing. Keyin yana bir bor bajaring va bugun O‘ZINGIZ qanday his qilayotganingizni ayting.",
        },
        lines: [
          { who: "Lola", voice: "f", text: "Hi, Rustam! How are you?", tr: { ru: "Привет, Рустам! Как дела?", uz: "Salom, Rustam! Qalaysan?" } },
          { who: "Rustam", voice: "m", text: "I'm fine, thanks. And you?", tr: { ru: "Хорошо, спасибо. А ты?", uz: "Yaxshi, rahmat. O‘zing-chi?" } },
          { who: "Lola", voice: "f", text: "I'm tired. And I'm cold!", tr: { ru: "Я устала. И мне холодно!", uz: "Charchadim. Sovqotdim ham!" } },
          { who: "Rustam", voice: "m", text: "Here's my jacket.", tr: { ru: "Вот моя куртка.", uz: "Mana, mening kurtkam." } },
          { who: "Lola", voice: "f", text: "Thank you! Now I'm happy.", tr: { ru: "Спасибо! Теперь я счастлива.", uz: "Rahmat! Endi xursandman." } },
        ],
      },
      {
        t: "write", min: 15,
        prompt: {
          en: "How do you feel today? Write 4 short sentences with I'm…",
          ru: "Как вы себя чувствуете сегодня? Напишите 4 коротких предложения с I'm…",
          uz: "Bugun o‘zingizni qanday his qilyapsiz? I'm… bilan 4 ta qisqa gap yozing.",
        },
        tips: [
          { en: "Always use am: I'm tired / I am tired.", ru: "Всегда используйте am: I'm tired / I am tired.", uz: "Doim am ishlating: I'm tired / I am tired." },
          { en: "bored, not boring!", ru: "bored, а не boring!", uz: "bored, boring emas!" },
        ],
        model: "Today I am happy. I am a little tired after school. I am hungry, too. My cat is happy, too.",
        modelTr: {
          ru: "Сегодня я счастлив. Я немного устал после школы. Ещё я голоден. Моя кошка тоже счастлива.",
          uz: "Bugun men xursandman. Maktabdan keyin biroz charchadim. Qornim ham och. Mushugim ham xursand.",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-feelings-q1", kind: "mc", instr: CHOOSE,
        prompt: "You want water. You are ___.",
        options: ["hungry", "thirsty", "scared"], answer: 1,
        hint: { en: "water → drink.", ru: "вода → пить.", uz: "suv → ichmoq." },
        why: { en: "thirsty = you want to drink.", ru: "thirsty — хочется пить.", uz: "thirsty — chanqagan." },
      },
      {
        id: "prea1-feelings-q2", kind: "mc", instr: CHOOSE,
        prompt: "How are you?",
        options: ["I'm fine, thanks.", "I have fine.", "I fine, thanks."], answer: 0,
        hint: { en: "I + am + fine.", ru: "I + am + fine.", uz: "I + am + fine." },
        why: { en: "The answer is I'm fine, thanks.", ru: "Правильный ответ: I'm fine, thanks.", uz: "To‘g‘ri javob: I'm fine, thanks." },
      },
      {
        id: "prea1-feelings-q3", kind: "fill",
        instr: { en: "Write am, is or are.", ru: "Впишите am, is или are.", uz: "am, is yoki are ni yozing." },
        prompt: "I ___ scared of spiders.",
        answer: ["am"],
        tr: { ru: "Я боюсь пауков.", uz: "Men o‘rgimchaklardan qo‘rqaman." },
        hint: { en: "I → ?", ru: "I → ?", uz: "I → ?" },
        why: { en: "I am scared.", ru: "I am scared — Я боюсь.", uz: "I am scared — Men qo‘rqaman." },
      },
      {
        id: "prea1-feelings-q4", kind: "fix", instr: FIX,
        sentence: "She have angry today.", at: 1, answer: ["is"],
        hint: { en: "Feelings use be, not have.", ru: "С чувствами — be, а не have.", uz: "His-tuyg‘ular bilan — be, have emas." },
        why: { en: "She is angry today.", ru: "She is angry today — Она сегодня злится.", uz: "She is angry today — Bugun uning jahli chiqqan." },
      },
      {
        id: "prea1-feelings-q5", kind: "listen", instr: LISTEN,
        say: "It's very cold today. I'm cold. Where is my hat?",
        prompt: "How does the speaker feel?",
        options: ["hot", "cold", "bored"], answer: 1,
        hint: { en: "Listen for I'm…", ru: "Слушайте I'm…", uz: "I'm… ga quloq soling." },
        why: { en: "I'm cold — and he wants his hat.", ru: "I'm cold — ему холодно, он ищет шапку.", uz: "I'm cold — u sovqotgan, shapkasini qidiryapti." },
      },
    ],
  },
  {
    id: "prea1-jobs", level: "prea1", unit: "prea1-u5", title: "Jobs people do",
    mins: 15, skills: ["vocabulary", "reading", "speaking"],
    goal: {
      en: "You will be able to name common jobs, say He's a doctor and I'm a student with the article a, and ask What's your job?",
      ru: "Вы сможете называть распространённые профессии, говорить He's a doctor и I'm a student с артиклем a и спрашивать What's your job? («Кем ты работаешь?»).",
      uz: "Siz keng tarqalgan kasblarni ayta olasiz, a artikli bilan He's a doctor va I'm a student deya olasiz hamda What's your job? («Kasbing nima?») deb so‘ray olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "He's a doctor — don't forget a!", ru: "He's a doctor — не забудьте a!", uz: "He's a doctor — a ni unutmang!" },
        body: {
          en: "In English, a job needs a (or an) before it: He's a doctor. I'm a student. My mum is a teacher. Russian and Uzbek have no a, so learners often say He is doctor — this is the most common mistake! Use an before a vowel sound: an engineer. For two or more people, use the plural with no a: They're doctors.",
          ru: "В английском перед названием профессии нужен артикль a (или an): He's a doctor — Он врач. I'm a student — Я студент. My mum is a teacher — Моя мама учитель. По-русски мы говорим «Он врач» — без артикля, поэтому часто ошибаются: He is doctor. Это самая частая ошибка! Перед гласным звуком — an: an engineer (инженер). Если людей двое и больше — множественное число без a: They're doctors — Они врачи.",
          uz: "Ingliz tilida kasb nomidan oldin a (yoki an) artikli kerak: He's a doctor — U shifokor. I'm a student — Men talabaman. My mum is a teacher — Onam o‘qituvchi. O‘zbek tilida «U shifokor» deymiz — artiklsiz, shuning uchun ko‘pincha He is doctor deb xato qilishadi. Bu eng ko‘p uchraydigan xato! Unli tovushdan oldin — an: an engineer (muhandis). Ikki va undan ko‘p odam bo‘lsa — ko‘plik, a siz: They're doctors — Ular shifokorlar.",
        },
        rules: [
          { en: "One person: be + a + job: She's a nurse. I'm a cook.", ru: "Один человек: be + a + профессия: She's a nurse. I'm a cook.", uz: "Bitta odam: be + a + kasb: She's a nurse. I'm a cook." },
          { en: "Vowel sound (a, e, i, o, u): an engineer, an officer.", ru: "Гласный звук (a, e, i, o, u): an engineer, an officer.", uz: "Unli tovush (a, e, i, o, u): an engineer, an officer." },
          { en: "Two or more: no a, add -s: We're students. They're farmers.", ru: "Двое и больше: без a, с -s: We're students. They're farmers.", uz: "Ikki va undan ko‘p: a siz, -s bilan: We're students. They're farmers." },
          { en: "Many jobs end in -er: teach → teacher, drive → driver, farm → farmer.", ru: "Многие профессии оканчиваются на -er: teach → teacher, drive → driver, farm → farmer.", uz: "Ko‘p kasblar -er bilan tugaydi: teach → teacher, drive → driver, farm → farmer." },
        ],
        pattern: "He's + a + doctor · She's + an + engineer · They're + doctors",
      },
      {
        t: "explain",
        head: { en: "What's your job?", ru: "What's your job? — Кем вы работаете?", uz: "What's your job? — Kasbingiz nima?" },
        body: {
          en: "Ask: What's your job? Answer: I'm a teacher. Ask about other people: Is he a doctor? — Yes, he is. / No, he isn't. He's a nurse. Be careful with two words: a cook is a person who cooks, but a cooker is a machine in the kitchen! And police is all the police; one person is a police officer.",
          ru: "Спросите: What's your job? — Кем ты работаешь? Ответ: I'm a teacher. О других людях: Is he a doctor? — Yes, he is. / No, he isn't. He's a nurse. Осторожно с двумя словами: a cook — повар (человек), а a cooker — плита на кухне! И police — это вся полиция, а один полицейский — a police officer.",
          uz: "So‘rang: What's your job? — Kasbing nima? Javob: I'm a teacher. Boshqalar haqida: Is he a doctor? — Yes, he is. / No, he isn't. He's a nurse. Ikki so‘zga e’tibor bering: a cook — oshpaz (odam), a cooker esa — oshxonadagi plita! police — butun politsiya, bitta politsiyachi esa — a police officer.",
        },
        rules: [
          { en: "What's your job? — I'm a driver.", ru: "What's your job? — I'm a driver.", uz: "What's your job? — I'm a driver." },
          { en: "Is she a nurse? — Yes, she is. / No, she isn't.", ru: "Is she a nurse? — Yes, she is. / No, she isn't.", uz: "Is she a nurse? — Yes, she is. / No, she isn't." },
          { en: "a cook = a person (повар / oshpaz). a cooker = a machine (плита / plita).", ru: "a cook — повар (человек). a cooker — плита (прибор).", uz: "a cook — oshpaz (odam). a cooker — plita (asbob)." },
          { en: "a student studies at university or college; a school child is a pupil, but student is OK too.", ru: "student — студент (учится в университете или колледже); школьника часто тоже называют student.", uz: "student — talaba (universitet yoki kollejda o‘qiydi); maktab o‘quvchisini ham ko‘pincha student deyishadi." },
        ],
        pattern: "What's your job? — I'm a teacher.",
      },
      {
        t: "examples",
        items: [
          {
            en: "He's a doctor.", tr: { ru: "Он врач.", uz: "U shifokor." }, hl: "a doctor",
            note: { en: "Don't forget a!", ru: "Не забудьте a! По-русски артикля нет.", uz: "a ni unutmang! O‘zbek tilida artikl yo‘q." },
          },
          { en: "My mother is a teacher.", tr: { ru: "Моя мама учитель.", uz: "Onam o‘qituvchi." }, hl: "a teacher" },
          { en: "I'm a student.", tr: { ru: "Я студент.", uz: "Men talabaman." }, hl: "a student" },
          { en: "She's a nurse in a big hospital.", tr: { ru: "Она медсестра в большой больнице.", uz: "U katta kasalxonada hamshira." }, hl: "a nurse" },
          { en: "My uncle is a driver. He drives a bus.", tr: { ru: "Мой дядя водитель. Он водит автобус.", uz: "Amakim haydovchi. U avtobus haydaydi." }, hl: "a driver" },
          { en: "Is your father a farmer? — Yes, he is.", tr: { ru: "Твой папа фермер? — Да.", uz: "Otang fermermi? — Ha." }, hl: "a farmer" },
          {
            en: "They're police officers.", tr: { ru: "Они полицейские.", uz: "Ular politsiyachilar." }, hl: "police officers",
            note: { en: "Plural: no a.", ru: "Множественное число: без a.", uz: "Ko‘plik: a siz." },
          },
          {
            en: "Aziz is an engineer.", tr: { ru: "Азиз инженер.", uz: "Aziz muhandis." }, hl: "an engineer",
            note: { en: "an before a vowel sound.", ru: "an — перед гласным звуком.", uz: "an — unli tovushdan oldin." },
          },
          { en: "What's your job? — I'm a cook.", tr: { ru: "Кем ты работаешь? — Я повар.", uz: "Kasbing nima? — Men oshpazman." }, hl: "What's your job?" },
          { en: "We are students in Tashkent.", tr: { ru: "Мы студенты в Ташкенте.", uz: "Biz Toshkentda talabamiz." }, hl: "students" },
          { en: "Timur isn't a teacher. He's a doctor.", tr: { ru: "Тимур не учитель. Он врач.", uz: "Timur o‘qituvchi emas. U shifokor." }, hl: "isn't a teacher" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "job", ipa: "/dʒɒb/", pos: "noun", def: { en: "the work you do for money", ru: "работа, профессия — то, что вы делаете за деньги", uz: "pul uchun qiladigan ishingiz, kasb" }, tr: { ru: "работа, профессия", uz: "ish, kasb" }, ex: "What's your job?", exTr: { ru: "Кем ты работаешь?", uz: "Kasbing nima?" } },
          { w: "teacher", ipa: "/ˈtiː.tʃə/", pos: "noun", def: { en: "a person who teaches at a school", ru: "человек, который учит детей в школе", uz: "maktabda dars beradigan odam" }, tr: { ru: "учитель", uz: "o‘qituvchi" }, ex: "My teacher is very kind.", exTr: { ru: "Мой учитель очень добрый.", uz: "O‘qituvchim juda mehribon." } },
          { w: "doctor", ipa: "/ˈdɒk.tə/", pos: "noun", def: { en: "a person who helps ill people get better", ru: "человек, который лечит больных", uz: "kasallarni davolaydigan odam" }, tr: { ru: "врач", uz: "shifokor" }, ex: "The doctor is in the hospital.", exTr: { ru: "Врач в больнице.", uz: "Shifokor kasalxonada." } },
          { w: "nurse", ipa: "/nɜːs/", pos: "noun", def: { en: "a person who helps the doctor and looks after ill people", ru: "помогает врачу и ухаживает за больными", uz: "shifokorga yordam beradi va bemorlarga qaraydi" }, tr: { ru: "медсестра, медбрат", uz: "hamshira" }, ex: "My aunt is a nurse.", exTr: { ru: "Моя тётя медсестра.", uz: "Xolam hamshira." } },
          { w: "driver", ipa: "/ˈdraɪ.və/", pos: "noun", def: { en: "a person who drives a car, bus or taxi", ru: "человек, который водит машину, автобус или такси", uz: "mashina, avtobus yoki taksi haydaydigan odam" }, tr: { ru: "водитель", uz: "haydovchi" }, ex: "He's a taxi driver.", exTr: { ru: "Он таксист.", uz: "U taksi haydovchisi." } },
          { w: "student", ipa: "/ˈstjuː.dənt/", pos: "noun", def: { en: "a person who studies at a college or university", ru: "человек, который учится в колледже или университете", uz: "kollej yoki universitetda o‘qiydigan odam" }, tr: { ru: "студент", uz: "talaba" }, ex: "My sister is a student in Samarkand.", exTr: { ru: "Моя сестра студентка в Самарканде.", uz: "Opam Samarqandda talaba." } },
          { w: "cook", ipa: "/kʊk/", pos: "noun", def: { en: "a person who makes food in a restaurant or café", ru: "повар — человек, который готовит еду в ресторане или кафе", uz: "restoran yoki kafeda ovqat pishiradigan odam" }, tr: { ru: "повар", uz: "oshpaz" }, ex: "He's a cook in a café.", exTr: { ru: "Он повар в кафе.", uz: "U kafeda oshpaz." } },
          { w: "farmer", ipa: "/ˈfɑː.mə/", pos: "noun", def: { en: "a person who works on a farm with animals and plants", ru: "человек, который работает на ферме с животными и растениями", uz: "fermada hayvonlar va o‘simliklar bilan ishlaydigan odam" }, tr: { ru: "фермер", uz: "fermer, dehqon" }, ex: "My grandfather is a farmer.", exTr: { ru: "Мой дедушка фермер.", uz: "Bobom fermer." } },
          { w: "police officer", ipa: "/pəˈliːs ˌɒf.ɪ.sə/", pos: "noun", def: { en: "a person who works for the police", ru: "полицейский — человек, который работает в полиции", uz: "politsiyada ishlaydigan odam" }, tr: { ru: "полицейский", uz: "politsiyachi" }, ex: "She's a police officer.", exTr: { ru: "Она полицейский.", uz: "U politsiyachi." } },
          { w: "engineer", ipa: "/ˌen.dʒɪˈnɪə/", pos: "noun", def: { en: "a person who plans and builds machines, roads or bridges", ru: "инженер — проектирует и строит машины, дороги, мосты", uz: "muhandis — mashina, yo‘l, ko‘priklarni loyihalaydi va quradi" }, tr: { ru: "инженер", uz: "muhandis" }, ex: "My dad is an engineer.", exTr: { ru: "Мой папа инженер.", uz: "Dadam muhandis." } },
          { w: "hospital", ipa: "/ˈhɒs.pɪ.təl/", pos: "noun", def: { en: "a big building where doctors and nurses help ill people", ru: "больница — здание, где врачи лечат больных", uz: "kasalxona — shifokorlar bemorlarni davolaydigan bino" }, tr: { ru: "больница", uz: "kasalxona, shifoxona" }, ex: "The hospital is near my home.", exTr: { ru: "Больница рядом с моим домом.", uz: "Kasalxona uyimga yaqin." } },
        ],
      },
      {
        t: "reading",
        title: "My family and their jobs",
        text: "My name is Sara. I'm twelve and I'm a student. I live in Samarkand with my family. My father is a doctor. He works in a big hospital. My mother is a teacher. Her school is near our home. My grandfather is a farmer. He has got a lot of animals! My uncle Rustam is a driver. He drives a taxi. My aunt is a cook in a restaurant. Her food is very good. And my big brother? He's a police officer in Tashkent. I love my family!",
        tr: {
          ru: "Меня зовут Сара. Мне двенадцать лет, я ученица. Я живу в Самарканде с семьёй. Мой папа врач. Он работает в большой больнице. Моя мама учитель. Её школа рядом с нашим домом. Мой дедушка фермер. У него много животных! Мой дядя Рустам водитель. Он водит такси. Моя тётя повар в ресторане. Она очень вкусно готовит. А мой старший брат? Он полицейский в Ташкенте. Я люблю свою семью!",
          uz: "Mening ismim Sara. Men o‘n ikki yoshdaman va o‘quvchiman. Oilam bilan Samarqandda yashayman. Dadam shifokor. U katta kasalxonada ishlaydi. Onam o‘qituvchi. Uning maktabi uyimizga yaqin. Bobom fermer. Uning hayvonlari juda ko‘p! Amakim Rustam haydovchi. U taksi haydaydi. Xolam restoranda oshpaz. Uning ovqati juda mazali. Akam-chi? U Toshkentda politsiyachi. Men oilamni yaxshi ko‘raman!",
        },
        note: { en: "Look: every job has a before it — a doctor, a teacher, a farmer.", ru: "Обратите внимание: перед каждой профессией стоит a — a doctor, a teacher, a farmer.", uz: "E’tibor bering: har bir kasbdan oldin a turibdi — a doctor, a teacher, a farmer." },
      },
      {
        t: "dialog",
        lines: [
          { who: "Anna", voice: "f", text: "Hi, I'm Anna. What's your job, Tom?", tr: { ru: "Привет, я Анна. Кем ты работаешь, Том?", uz: "Salom, men Annaman. Kasbing nima, Tom?" } },
          { who: "Tom", voice: "m", text: "I'm a nurse.", tr: { ru: "Я медбрат.", uz: "Men hamshiraman." } },
          { who: "Anna", voice: "f", text: "Oh, nice! My sister is a nurse, too.", tr: { ru: "О, здорово! Моя сестра тоже медсестра.", uz: "Voy, zo‘r! Opam ham hamshira." } },
          { who: "Tom", voice: "m", text: "And you? Are you a teacher?", tr: { ru: "А ты? Ты учитель?", uz: "Sen-chi? O‘qituvchimisan?" } },
          { who: "Anna", voice: "f", text: "No, I'm not. I'm an engineer.", tr: { ru: "Нет. Я инженер.", uz: "Yo‘q. Men muhandisman." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "He is doctor.", right: "He is a doctor.",
            why: { en: "One person + job → a: He is a doctor.", ru: "По-русски «Он врач» — без артикля, но в английском нужен a: He is a doctor.", uz: "O‘zbek tilida «U shifokor» — artiklsiz, ingliz tilida esa a kerak: He is a doctor." },
          },
          {
            wrong: "She is a engineer.", right: "She is an engineer.",
            why: { en: "engineer starts with a vowel sound, so use an.", ru: "engineer начинается с гласного звука, поэтому an.", uz: "engineer unli tovush bilan boshlanadi, shuning uchun an." },
          },
          {
            wrong: "They are a students.", right: "They are students.",
            why: { en: "No a with plurals.", ru: "С множественным числом a не ставится.", uz: "Ko‘plik bilan a qo‘yilmaydi." },
          },
          {
            wrong: "My father is a cooker.", right: "My father is a cook.",
            why: { en: "a cook is a person; a cooker is a machine for cooking!", ru: "a cook — повар, а a cooker — кухонная плита!", uz: "a cook — oshpaz, a cooker esa — oshxona plitasi!" },
          },
          {
            wrong: "My brother is a police.", right: "My brother is a police officer.",
            why: { en: "police means all the police. One person is a police officer.", ru: "police — это вся полиция. Один человек — a police officer.", uz: "police — butun politsiya. Bitta odam — a police officer." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-jobs-e1", kind: "match",
          instr: { en: "Match the jobs with their meaning.", ru: "Соедините профессии с их значением.", uz: "Kasblarni ma’nosi bilan moslang." },
          pairs: [
            { en: "teacher", m: { en: "works in a school", ru: "учитель — работает в школе", uz: "o‘qituvchi — maktabda ishlaydi" } },
            { en: "doctor", m: { en: "helps ill people", ru: "врач — лечит больных", uz: "shifokor — bemorlarni davolaydi" } },
            { en: "driver", m: { en: "drives a bus or taxi", ru: "водитель — водит автобус или такси", uz: "haydovchi — avtobus yoki taksi haydaydi" } },
            { en: "farmer", m: { en: "works with animals and plants", ru: "фермер — работает с животными и растениями", uz: "fermer — hayvon va o‘simliklar bilan ishlaydi" } },
            { en: "cook", m: { en: "makes food in a restaurant", ru: "повар — готовит еду в ресторане", uz: "oshpaz — restoranda ovqat pishiradi" } },
          ],
          hint: { en: "teach → teacher, drive → driver, farm → farmer.", ru: "Подсказка: teach → teacher, drive → driver, farm → farmer.", uz: "Yordam: teach → teacher, drive → driver, farm → farmer." },
          why: { en: "The job often comes from the verb: teach → teacher, drive → driver.", ru: "Профессия часто образуется от глагола: teach → teacher, drive → driver.", uz: "Kasb ko‘pincha fe’ldan yasaladi: teach → teacher, drive → driver." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-jobs-e2", kind: "match",
          instr: { en: "Match the jobs with their meaning.", ru: "Соедините профессии с их значением.", uz: "Kasblarni ma’nosi bilan moslang." },
          pairs: [
            { en: "nurse", m: { en: "helps the doctor", ru: "медсестра — помогает врачу", uz: "hamshira — shifokorga yordam beradi" } },
            { en: "student", m: { en: "studies at university", ru: "студент — учится в университете", uz: "talaba — universitetda o‘qiydi" } },
            { en: "police officer", m: { en: "works for the police", ru: "полицейский", uz: "politsiyachi" } },
            { en: "engineer", m: { en: "builds machines and bridges", ru: "инженер — строит машины и мосты", uz: "muhandis — mashina va ko‘priklar quradi" } },
          ],
          hint: { en: "Hospital → nurse; university → student.", ru: "Больница → nurse; университет → student.", uz: "Kasalxona → nurse; universitet → student." },
          why: { en: "nurse — hospital, student — university, police officer — police, engineer — machines and bridges.", ru: "nurse — медсестра, student — студент, police officer — полицейский, engineer — инженер.", uz: "nurse — hamshira, student — talaba, police officer — politsiyachi, engineer — muhandis." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-jobs-e3", kind: "mc",
          instr: { en: "Choose the correct sentence.", ru: "Выберите правильное предложение.", uz: "To‘g‘ri gapni tanlang." },
          prompt: "Which sentence is correct?",
          options: ["He's doctor.", "He's a doctor.", "He's an doctor."], answer: 1,
          wrong: {
            0: { en: "The article a is missing.", ru: "Пропущен артикль a.", uz: "a artikli tushib qolgan." },
            2: { en: "doctor starts with a consonant (d), so use a.", ru: "doctor начинается с согласного (d) — нужен a.", uz: "doctor undosh (d) bilan boshlanadi — a kerak." },
          },
          hint: { en: "One person + job → a.", ru: "Один человек + профессия → a.", uz: "Bitta odam + kasb → a." },
          why: { en: "He's a doctor.", ru: "He's a doctor — Он врач.", uz: "He's a doctor — U shifokor." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-jobs-e4", kind: "mc", instr: CHOOSE,
          prompt: "A ___ works in a hospital.",
          options: ["nurse", "farmer", "driver"], answer: 0,
          hint: { en: "She helps the doctor.", ru: "Она помогает врачу.", uz: "U shifokorga yordam beradi." },
          why: { en: "Nurses (and doctors) work in a hospital.", ru: "В больнице работают медсёстры (и врачи).", uz: "Kasalxonada hamshiralar (va shifokorlar) ishlaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-jobs-e5", kind: "fill",
          instr: { en: "Write a or an.", ru: "Впишите a или an.", uz: "a yoki an ni yozing." },
          prompt: "My father is ___ farmer.",
          answer: ["a"],
          tr: { ru: "Мой папа фермер.", uz: "Dadam fermer." },
          hint: { en: "farmer starts with f — a consonant.", ru: "farmer начинается с f — согласный.", uz: "farmer f bilan boshlanadi — undosh." },
          why: { en: "Consonant sound → a: a farmer.", ru: "Согласный звук → a: a farmer.", uz: "Undosh tovush → a: a farmer." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-jobs-e6", kind: "fill",
          instr: { en: "Write a or an.", ru: "Впишите a или an.", uz: "a yoki an ni yozing." },
          prompt: "Madina is ___ engineer.",
          answer: ["an"],
          tr: { ru: "Мадина инженер.", uz: "Madina muhandis." },
          hint: { en: "engineer starts with e — a vowel.", ru: "engineer начинается с e — гласная.", uz: "engineer e bilan boshlanadi — unli." },
          why: { en: "Vowel sound → an: an engineer.", ru: "Гласный звук → an: an engineer.", uz: "Unli tovush → an: an engineer." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-jobs-e7", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["She is a teacher.", "He is driver.", "They are doctors.", "We are a students."], answer: [0, 2],
          hint: { en: "One person → a. Plural → no a.", ru: "Один человек → a. Множественное число → без a.", uz: "Bitta odam → a. Ko‘plik → a siz." },
          why: { en: "a teacher ✓, doctors ✓. He is a driver needs a; students has no a.", ru: "a teacher ✓, doctors ✓. В He is driver нужен a; перед students a не ставится.", uz: "a teacher ✓, doctors ✓. He is driver da a kerak; students dan oldin a qo‘yilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-jobs-e8", kind: "order", instr: ORDER,
          words: ["My", "sister", "is", "a", "nurse."], extra: ["an"],
          tr: { ru: "Моя сестра медсестра.", uz: "Opam hamshira." },
          hint: { en: "One word is extra. nurse starts with n.", ru: "Одно слово лишнее. nurse начинается с n.", uz: "Bitta so‘z ortiqcha. nurse n bilan boshlanadi." },
          why: { en: "My sister is a nurse. — consonant → a, so an is extra.", ru: "My sister is a nurse. — согласный → a, поэтому an лишнее.", uz: "My sister is a nurse. — undosh → a, shuning uchun an ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-jobs-e9", kind: "order", instr: ORDER_Q,
          words: ["Is", "your", "mother", "a", "doctor?"],
          tr: { ru: "Твоя мама врач?", uz: "Onang shifokormi?" },
          hint: { en: "Questions start with Is.", ru: "Вопрос начинается с Is.", uz: "Savol Is bilan boshlanadi." },
          why: { en: "Is + person + a + job? — Is your mother a doctor?", ru: "Is + человек + a + профессия? — Is your mother a doctor?", uz: "Is + odam + a + kasb? — Is your mother a doctor?" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-jobs-e10", kind: "fix", instr: FIX,
          sentence: "My uncle is a cooker.", at: 4, answer: ["cook"],
          hint: { en: "A person, not a machine.", ru: "Человек, а не прибор.", uz: "Odam, asbob emas." },
          why: { en: "a cook is a person who cooks; a cooker is a machine.", ru: "a cook — повар; a cooker — плита.", uz: "a cook — oshpaz; a cooker — plita." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-jobs-e11", kind: "fix", instr: FIX,
          sentence: "She is an teacher.", at: 2, answer: ["a"],
          hint: { en: "teacher starts with t — a consonant.", ru: "teacher начинается с t — согласный.", uz: "teacher t bilan boshlanadi — undosh." },
          why: { en: "Consonant sound → a: She is a teacher.", ru: "Согласный звук → a: She is a teacher.", uz: "Undosh tovush → a: She is a teacher." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-jobs-e12", kind: "mc",
          instr: { en: "Read the text about Sara again and choose the answer.", ru: "Перечитайте текст о Саре и выберите ответ.", uz: "Sara haqidagi matnni qayta o‘qing va javobni tanlang." },
          prompt: "Sara's father is…",
          options: ["a teacher", "a doctor", "a driver"], answer: 1,
          wrong: { 0: { en: "Her mother is a teacher.", ru: "Учитель — её мама.", uz: "O‘qituvchi — uning onasi." } },
          hint: { en: "Find My father is…", ru: "Найдите My father is…", uz: "My father is… ni toping." },
          why: { en: "My father is a doctor. He works in a big hospital.", ru: "My father is a doctor — её папа врач, работает в больнице.", uz: "My father is a doctor — dadasi shifokor, kasalxonada ishlaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-jobs-e13", kind: "mc",
          instr: { en: "Read the text about Sara again and choose the answer.", ru: "Перечитайте текст о Саре и выберите ответ.", uz: "Sara haqidagi matnni qayta o‘qing va javobni tanlang." },
          prompt: "Who is a farmer?",
          options: ["Sara's grandfather", "Sara's uncle", "Sara's brother"], answer: 0,
          hint: { en: "Who has got a lot of animals?", ru: "У кого много животных?", uz: "Kimning hayvonlari ko‘p?" },
          why: { en: "My grandfather is a farmer. He has got a lot of animals!", ru: "Её дедушка — фермер, у него много животных.", uz: "Uning bobosi — fermer, hayvonlari ko‘p." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-jobs-e14", kind: "multi",
          instr: { en: "Read the text again. Choose all the true sentences.", ru: "Перечитайте текст. Выберите все верные предложения.", uz: "Matnni qayta o‘qing. Barcha to‘g‘ri gaplarni tanlang." },
          prompt: "Which sentences are true?",
          options: ["Sara is a student.", "Uncle Rustam is a cook.", "Sara's aunt is a cook.", "Sara's brother is a doctor."], answer: [0, 2],
          hint: { en: "Check each person in the text.", ru: "Проверьте каждого человека в тексте.", uz: "Matndagi har bir odamni tekshiring." },
          why: { en: "Sara is a student ✓, her aunt is a cook ✓. Rustam is a driver; her brother is a police officer.", ru: "Сара — ученица ✓, тётя — повар ✓. Рустам — водитель, брат — полицейский.", uz: "Sara — o‘quvchi ✓, xolasi — oshpaz ✓. Rustam — haydovchi, akasi — politsiyachi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-jobs-e15", kind: "listen", instr: LISTEN,
          say: "Hello! I'm Olga. I'm a police officer in Moscow.",
          prompt: "What is Olga's job?",
          options: ["a teacher", "a police officer", "a nurse"], answer: 1,
          hint: { en: "Listen after I'm a…", ru: "Слушайте после I'm a…", uz: "I'm a… dan keyin quloq soling." },
          why: { en: "Olga is a police officer.", ru: "Ольга — полицейский.", uz: "Olga — politsiyachi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-jobs-e16", kind: "dict", instr: DICT,
          say: "He's a doctor.",
          answer: ["He's a doctor.", "He is a doctor."],
          hint: { en: "Three words. Don't forget a!", ru: "Три слова. Не забудьте a!", uz: "Uchta so‘z. a ni unutmang!" },
          why: { en: "He's a doctor. — a before the job.", ru: "He's a doctor. — a перед профессией.", uz: "He's a doctor. — kasbdan oldin a." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play. Listen to Lola and read Aziz's part aloud. Then answer with your own job or your family's jobs.",
          ru: "Ролевая игра. Слушайте Лолу и читайте вслух слова Азиза. Потом ответьте о своей профессии или профессиях своей семьи.",
          uz: "Rolli o‘yin. Lolani tinglang va Azizning gaplarini ovoz chiqarib o‘qing. Keyin o‘z kasbingiz yoki oilangiz kasblari haqida javob bering.",
        },
        lines: [
          { who: "Lola", voice: "f", text: "What's your job, Aziz?", tr: { ru: "Кем ты работаешь, Азиз?", uz: "Kasbing nima, Aziz?" } },
          { who: "Aziz", voice: "m", text: "I'm a driver. I drive a bus.", tr: { ru: "Я водитель. Я вожу автобус.", uz: "Men haydovchiman. Avtobus haydayman." } },
          { who: "Lola", voice: "f", text: "Is your wife a driver, too?", tr: { ru: "Твоя жена тоже водитель?", uz: "Xotining ham haydovchimi?" } },
          { who: "Aziz", voice: "m", text: "No, she isn't. She's a nurse.", tr: { ru: "Нет. Она медсестра.", uz: "Yo‘q. U hamshira." } },
          { who: "Lola", voice: "f", text: "And your children?", tr: { ru: "А твои дети?", uz: "Bolalaring-chi?" } },
          { who: "Aziz", voice: "m", text: "They're students.", tr: { ru: "Они студенты.", uz: "Ular talabalar." } },
        ],
      },
      {
        t: "write", min: 15,
        prompt: {
          en: "Write about the jobs in your family. Write 4–5 short sentences.",
          ru: "Напишите о профессиях в вашей семье. 4–5 коротких предложений.",
          uz: "Oilangizdagi kasblar haqida yozing. 4–5 ta qisqa gap.",
        },
        tips: [
          { en: "a + job: My mother is a nurse.", ru: "a + профессия: My mother is a nurse.", uz: "a + kasb: My mother is a nurse." },
          { en: "an + vowel: an engineer.", ru: "an + гласная: an engineer.", uz: "an + unli: an engineer." },
          { en: "Plural, no a: My brothers are students.", ru: "Множественное число без a: My brothers are students.", uz: "Ko‘plik, a siz: My brothers are students." },
        ],
        model: "My father is a driver. My mother is a nurse in a hospital. My brother is a student. I am a student, too. My aunt is a teacher.",
        modelTr: {
          ru: "Мой папа водитель. Моя мама медсестра в больнице. Мой брат студент. Я тоже студент. Моя тётя учитель.",
          uz: "Dadam haydovchi. Onam kasalxonada hamshira. Akam talaba. Men ham talabaman. Xolam o‘qituvchi.",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-jobs-q1", kind: "mc", instr: CHOOSE,
        prompt: "She drives a taxi. She's a ___.",
        options: ["driver", "farmer", "nurse"], answer: 0,
        hint: { en: "drive → d_____.", ru: "drive → d_____.", uz: "drive → d_____." },
        why: { en: "A person who drives is a driver.", ru: "Тот, кто водит машину, — driver.", uz: "Mashina haydaydigan odam — driver." },
      },
      {
        id: "prea1-jobs-q2", kind: "fill",
        instr: { en: "Write a or an.", ru: "Впишите a или an.", uz: "a yoki an ni yozing." },
        prompt: "I'm ___ student.",
        answer: ["a"],
        tr: { ru: "Я студент.", uz: "Men talabaman." },
        hint: { en: "student starts with s.", ru: "student начинается с s.", uz: "student s bilan boshlanadi." },
        why: { en: "Consonant → a: I'm a student.", ru: "Согласный → a: I'm a student.", uz: "Undosh → a: I'm a student." },
      },
      {
        id: "prea1-jobs-q3", kind: "order", instr: ORDER,
        words: ["They", "are", "police", "officers."], extra: ["a"],
        tr: { ru: "Они полицейские.", uz: "Ular politsiyachilar." },
        hint: { en: "Plural → no a.", ru: "Множественное число → без a.", uz: "Ko‘plik → a siz." },
        why: { en: "They are police officers. — a is extra with a plural.", ru: "They are police officers. — с множественным числом a лишнее.", uz: "They are police officers. — ko‘plik bilan a ortiqcha." },
      },
      {
        id: "prea1-jobs-q4", kind: "fix", instr: FIX,
        sentence: "My mother is a engineer.", at: 3, answer: ["an"],
        hint: { en: "engineer starts with a vowel.", ru: "engineer начинается с гласной.", uz: "engineer unli bilan boshlanadi." },
        why: { en: "Vowel sound → an: an engineer.", ru: "Гласный звук → an: an engineer.", uz: "Unli tovush → an: an engineer." },
      },
      {
        id: "prea1-jobs-q5", kind: "listen", instr: LISTEN,
        say: "My name is Timur. I'm not a teacher. I'm a farmer.",
        prompt: "What is Timur's job?",
        options: ["a teacher", "a farmer", "a cook"], answer: 1,
        hint: { en: "Listen for not.", ru: "Обратите внимание на not.", uz: "not ga e’tibor bering." },
        why: { en: "He is not a teacher — he's a farmer.", ru: "Он не учитель, а фермер.", uz: "U o‘qituvchi emas, fermer." },
      },
    ],
  },
];
