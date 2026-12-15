/* English Academy · unit a2-u16 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a2-relative", level: "a2", unit: "a2-u16", title: "Relative clauses: who, which, that",
    mins: 20, skills: ["grammar", "speaking", "writing"],
    goal: {
      en: "You will be able to say exactly which person, thing or place you mean with who, which, that and where: the girl who lives next door, the book that I bought, the city where I was born.",
      ru: "Вы научитесь точно указывать, о каком человеке, предмете или месте идёт речь, с помощью who, which, that и where: the girl who lives next door, the book that I bought, the city where I was born.",
      uz: "Siz who, which, that va where yordamida qaysi odam, narsa yoki joy haqida gapirayotganingizni aniq ayta olasiz: the girl who lives next door, the book that I bought, the city where I was born.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "who for people, which for things, that for both", ru: "who — о людях, which — о предметах, that — для обоих", uz: "who — odamlar uchun, which — narsalar uchun, that — ikkalasi uchun" },
        body: {
          en: "A relative clause is a short part of a sentence that tells us WHICH person or thing we mean. It comes right after the noun. Use who for people: the girl who lives next door. Use which for things and animals: the bus which goes to the airport. That can replace who or which, and it is very common in speaking: the girl that lives next door, the book that I bought. In Russian there is one word, который, and in Uzbek we change the verb (qo‘shnida yashaydigan qiz). In English you must choose: a person → who/that, a thing → which/that.",
          ru: "Определительное придаточное предложение — это короткая часть предложения, которая уточняет, КАКОГО человека или КАКОЙ предмет мы имеем в виду. Оно стоит сразу после существительного. Для людей используется who: the girl who lives next door (девочка, которая живёт по соседству). Для предметов и животных — which: the bus which goes to the airport (автобус, который едет в аэропорт). That может заменить и who, и which, и в разговорной речи встречается очень часто: the girl that lives next door, the book that I bought. В русском одно слово «который» подходит для всех, а в английском нужно выбирать: человек → who/that, предмет → which/that.",
          uz: "Nisbiy ergash gap — gapning kichik qismi bo‘lib, u QAYSI odam yoki QAYSI narsa haqida gapirayotganimizni aniqlaydi. U otdan darhol keyin keladi. Odamlar uchun who ishlatiladi: the girl who lives next door (qo‘shnida yashaydigan qiz). Narsalar va hayvonlar uchun which: the bus which goes to the airport (aeroportga boradigan avtobus). That who ning ham, which ning ham o‘rnini bosa oladi va og‘zaki nutqda juda ko‘p ishlatiladi: the girl that lives next door, the book that I bought. O‘zbek tilida biz fe’lni o‘zgartiramiz (yashaydigan, sotib olgan), ingliz tilida esa so‘z tanlash kerak: odam → who/that, narsa → which/that.",
        },
        rules: [
          { en: "People: who or that — the man who/that works in the bank.", ru: "Люди: who или that — the man who/that works in the bank.", uz: "Odamlar: who yoki that — the man who/that works in the bank." },
          { en: "Things and animals: which or that — the phone which/that I lost.", ru: "Предметы и животные: which или that — the phone which/that I lost.", uz: "Narsalar va hayvonlar: which yoki that — the phone which/that I lost." },
          { en: "The clause comes right after the noun: The girl who lives next door is ten.", ru: "Придаточное стоит сразу после существительного: The girl who lives next door is ten.", uz: "Ergash gap otdan darhol keyin keladi: The girl who lives next door is ten." },
          { en: "Never use what here: the book that I bought (NOT the book what I bought).", ru: "What здесь не используется: the book that I bought (НЕ the book what I bought).", uz: "Bu yerda what ishlatilmaydi: the book that I bought (the book what I bought — XATO)." },
        ],
        pattern: "person + who/that + verb… · thing + which/that + verb…",
      },
      {
        t: "explain",
        head: { en: "No extra pronoun · leaving out that · where", ru: "Без лишнего местоимения · пропуск that · where", uz: "Ortiqcha olmoshsiz · that ni tushirib qoldirish · where" },
        body: {
          en: "Who, which and that already replace he, she, it or them, so do not add another pronoun: the man who lives here (NOT the man who he lives here), the book that I bought (NOT the book that I bought it). Look at what comes after who/which/that. If a verb comes next, the word is the subject and you must keep it: the girl who lives next door. If a new subject comes next (I, you, my mum…), you can leave the word out: the book (that) I bought, the film (which) we watched. For places, use where: the city where I was born, the café where we met.",
          ru: "Who, which и that уже заменяют he, she, it или them, поэтому второе местоимение не добавляется: the man who lives here (НЕ the man who he lives here), the book that I bought (НЕ the book that I bought it). Посмотрите, что идёт после who/which/that. Если сразу идёт глагол, это слово — подлежащее, и его нельзя убрать: the girl who lives next door. Если после него идёт новое подлежащее (I, you, my mum…), слово можно опустить: the book (that) I bought, the film (which) we watched. Для мест используется where («где»): the city where I was born, the café where we met.",
          uz: "Who, which va that allaqachon he, she, it yoki them ning o‘rnini bosadi, shuning uchun yana olmosh qo‘shilmaydi: the man who lives here (the man who he lives here — XATO), the book that I bought (the book that I bought it — XATO). who/which/that dan keyin nima kelishiga qarang. Agar darhol fe’l kelsa, bu so‘z ega vazifasida va uni tashlab bo‘lmaydi: the girl who lives next door. Agar undan keyin yangi ega kelsa (I, you, my mum…), so‘zni tushirib qoldirish mumkin: the book (that) I bought, the film (which) we watched. Joylar uchun where ishlatiladi: the city where I was born (men tug‘ilgan shahar), the café where we met (biz uchrashgan kafe).",
        },
        rules: [
          { en: "No second pronoun: the man who lives here · the book that I bought (no it).", ru: "Без второго местоимения: the man who lives here · the book that I bought (без it).", uz: "Ikkinchi olmosh yo‘q: the man who lives here · the book that I bought (it siz)." },
          { en: "who/which/that + verb → keep it: the boy who plays chess.", ru: "who/which/that + глагол → оставляем: the boy who plays chess.", uz: "who/which/that + fe’l → qoldiramiz: the boy who plays chess." },
          { en: "who/which/that + new subject → you can drop it: the cake (that) Mum made.", ru: "who/which/that + новое подлежащее → можно опустить: the cake (that) Mum made.", uz: "who/which/that + yangi ega → tushirib qoldirish mumkin: the cake (that) Mum made." },
          { en: "Places: where — the village where my grandparents live.", ru: "Места: where — the village where my grandparents live.", uz: "Joylar: where — the village where my grandparents live." },
        ],
        pattern: "the man who lives here · the book (that) I bought · the city where I was born",
      },
      {
        t: "examples",
        items: [
          { en: "The girl who lives next door is my classmate.", tr: { ru: "Девочка, которая живёт по соседству, — моя одноклассница.", uz: "Qo‘shnida yashaydigan qiz — sinfdoshim." }, hl: "who lives next door" },
          { en: "I have a friend who speaks four languages.", tr: { ru: "У меня есть друг, который говорит на четырёх языках.", uz: "Mening to‘rt tilda gapiradigan do‘stim bor." }, hl: "who speaks four languages" },
          {
            en: "This is the book that I bought in Samarkand.", tr: { ru: "Это книга, которую я купил в Самарканде.", uz: "Bu men Samarqanddan sotib olgan kitob." }, hl: "that I bought",
            note: { en: "No it at the end: that already means “the book”.", ru: "В конце не нужно it: that уже означает «книгу».", uz: "Oxirida it kerak emas: that allaqachon “kitob” degani." },
          },
          { en: "We have a cat which sleeps all day.", tr: { ru: "У нас есть кошка, которая спит весь день.", uz: "Bizda kun bo‘yi uxlaydigan mushuk bor." }, hl: "which sleeps all day" },
          { en: "The man who works in this shop is very kind.", tr: { ru: "Мужчина, который работает в этом магазине, очень добрый.", uz: "Bu do‘konda ishlaydigan odam juda mehribon." }, hl: "who works in this shop" },
          { en: "Is this the bus that goes to the airport?", tr: { ru: "Это автобус, который идёт в аэропорт?", uz: "Bu aeroportga boradigan avtobusmi?" }, hl: "that goes to the airport" },
          {
            en: "The film we watched last night was boring.", tr: { ru: "Фильм, который мы смотрели вчера вечером, был скучным.", uz: "Kecha kechqurun ko‘rgan filmimiz zerikarli edi." }, hl: "we watched",
            note: { en: "that/which is left out: a new subject (we) comes next.", ru: "that/which опущено: дальше идёт новое подлежащее (we).", uz: "that/which tushirib qoldirilgan: keyin yangi ega (we) keladi." },
          },
          { en: "A doctor is a person who helps sick people.", tr: { ru: "Врач — это человек, который помогает больным людям.", uz: "Shifokor — kasal odamlarga yordam beradigan inson." }, hl: "who helps sick people" },
          {
            en: "Bukhara is the city where my grandparents live.", tr: { ru: "Бухара — это город, где живут мои бабушка и дедушка.", uz: "Buxoro — buvim va bobom yashaydigan shahar." }, hl: "where my grandparents live",
            note: { en: "where = in which place. Use it after place nouns: city, village, café, room.", ru: "where = в котором месте. Ставится после слов-мест: city, village, café, room.", uz: "where = qaysi joyda. Joy bildiruvchi otlardan keyin keladi: city, village, café, room." },
          },
          { en: "I lost the watch which my father gave me.", tr: { ru: "Я потерял часы, которые мне подарил папа.", uz: "Men dadam sovg‘a qilgan soatni yo‘qotib qo‘ydim." }, hl: "which my father gave me" },
          { en: "Do you know the woman that teaches music at our school?", tr: { ru: "Ты знаешь женщину, которая преподаёт музыку в нашей школе?", uz: "Maktabimizda musiqa o‘qitadigan ayolni taniysanmi?" }, hl: "that teaches music" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "neighbour", ipa: "/ˈneɪ.bə/", pos: "noun", def: { en: "a person who lives near you", ru: "человек, который живёт рядом с вами", uz: "yaqiningizda yashaydigan odam" }, tr: { ru: "сосед", uz: "qo‘shni" }, ex: "Our neighbour who lives upstairs has a big dog.", exTr: { ru: "У нашего соседа, который живёт наверху, большая собака.", uz: "Yuqori qavatda yashaydigan qo‘shnimizning katta iti bor." } },
          { w: "next door", ipa: "/ˌnekst ˈdɔː/", pos: "phrase", def: { en: "in the next house or flat", ru: "в соседнем доме или квартире", uz: "qo‘shni uy yoki xonadonda" }, tr: { ru: "по соседству", uz: "qo‘shnida" }, ex: "The family next door are from Kazan.", exTr: { ru: "Соседи из соседней квартиры — из Казани.", uz: "Qo‘shnimiz oila Qozondan." } },
          { w: "classmate", ipa: "/ˈklɑːs.meɪt/", pos: "noun", def: { en: "a person who is in the same class as you", ru: "человек, который учится с вами в одном классе", uz: "siz bilan bir sinfda o‘qiydigan odam" }, tr: { ru: "одноклассник", uz: "sinfdosh" }, ex: "Timur is the classmate who helps me with maths.", exTr: { ru: "Тимур — одноклассник, который помогает мне с математикой.", uz: "Temur — matematikada menga yordam beradigan sinfdoshim." } },
          { w: "lend", ipa: "/lend/", pos: "verb", def: { en: "to give something to someone for a short time", ru: "дать что-то кому-то на время", uz: "biror narsani birovga vaqtincha berish" }, tr: { ru: "одолжить (кому-то)", uz: "qarzga bermoq" }, ex: "Can you lend me the book that you finished?", exTr: { ru: "Можешь одолжить мне книгу, которую ты дочитал?", uz: "O‘qib bo‘lgan kitobingni menga berib turasanmi?" } },
          { w: "borrow", ipa: "/ˈbɒr.əʊ/", pos: "verb", def: { en: "to take something from someone for a short time", ru: "взять что-то у кого-то на время", uz: "birovdan biror narsani vaqtincha olish" }, tr: { ru: "взять взаймы", uz: "qarzga olmoq" }, ex: "This is the bike that I borrowed from Aziz.", exTr: { ru: "Это велосипед, который я взял у Азиза.", uz: "Bu Azizdan olib turgan velosipedim." } },
          { w: "village", ipa: "/ˈvɪl.ɪdʒ/", pos: "noun", def: { en: "a very small town in the country", ru: "очень маленький населённый пункт за городом", uz: "qishloqdagi juda kichik aholi punkti" }, tr: { ru: "деревня, село", uz: "qishloq" }, ex: "This is the village where my mother was born.", exTr: { ru: "Это село, где родилась моя мама.", uz: "Bu onam tug‘ilgan qishloq." } },
          { w: "grow up", ipa: "/ˌɡrəʊ ˈʌp/", pos: "phrasal verb", def: { en: "to change from a child into an adult", ru: "превращаться из ребёнка во взрослого", uz: "boladan kattaga aylanish" }, tr: { ru: "вырасти", uz: "voyaga yetmoq, o‘sib ulg‘aymoq" }, ex: "Tashkent is the city where I grew up.", exTr: { ru: "Ташкент — город, где я вырос.", uz: "Toshkent — men o‘sib ulg‘aygan shahar." } },
          { w: "kind", ipa: "/kaɪnd/", pos: "adjective", def: { en: "friendly and ready to help other people", ru: "дружелюбный и готовый помогать другим", uz: "do‘stona va boshqalarga yordam berishga tayyor" }, tr: { ru: "добрый", uz: "mehribon" }, ex: "She's a kind woman who always smiles.", exTr: { ru: "Она добрая женщина, которая всегда улыбается.", uz: "U doim jilmayadigan mehribon ayol." } },
          { w: "gift", ipa: "/ɡɪft/", pos: "noun", def: { en: "something you give to someone, a present", ru: "то, что вы дарите кому-то; подарок", uz: "birovga beriladigan narsa, sovg‘a" }, tr: { ru: "подарок", uz: "sovg‘a" }, ex: "I love the gift that you sent me.", exTr: { ru: "Мне очень нравится подарок, который ты мне прислал.", uz: "Menga yuborgan sovg‘ang juda yoqdi." } },
          { w: "recipe", ipa: "/ˈres.ɪ.pi/", pos: "noun", def: { en: "instructions that tell you how to cook something", ru: "инструкция, как приготовить блюдо", uz: "taomni qanday tayyorlashni ko‘rsatuvchi yo‘riqnoma" }, tr: { ru: "рецепт", uz: "retsept" }, ex: "This is the recipe that my grandmother uses.", exTr: { ru: "Это рецепт, которым пользуется моя бабушка.", uz: "Bu buvim ishlatadigan retsept." } },
          { w: "hold", ipa: "/həʊld/", pos: "verb", def: { en: "to have something in your hands or arms", ru: "держать что-то в руках", uz: "biror narsani qo‘lda ushlab turish" }, tr: { ru: "держать", uz: "ushlab turmoq" }, ex: "Who is the boy who is holding the cat?", exTr: { ru: "Кто тот мальчик, который держит кошку?", uz: "Mushukni ushlab turgan bola kim?" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Anna", voice: "f", text: "Who's the woman in this photo?", tr: { ru: "Кто эта женщина на фото?", uz: "Bu suratdagi ayol kim?" } },
          { who: "Madina", voice: "f2", text: "That's my aunt. She's the person who taught me to cook plov.", tr: { ru: "Это моя тётя. Это она научила меня готовить плов.", uz: "Bu xolam. Menga palov pishirishni o‘rgatgan odam shu." } },
          { who: "Anna", voice: "f", text: "And who's the boy who is holding the cat?", tr: { ru: "А кто мальчик, который держит кошку?", uz: "Mushukni ushlab turgan bola-chi, u kim?" } },
          { who: "Madina", voice: "f2", text: "That's my cousin Timur. And that's the cat we found in the street last winter.", tr: { ru: "Это мой двоюродный брат Тимур. А это кошка, которую мы нашли на улице прошлой зимой.", uz: "Bu amakivachcham Temur. Bu esa o‘tgan qishda ko‘chadan topib olgan mushugimiz." } },
          { who: "Anna", voice: "f", text: "So cute! Is this the house where you grew up?", tr: { ru: "Какая милая! Это дом, где ты выросла?", uz: "Qanday yoqimtoy! Bu sen o‘sib ulg‘aygan uymi?" } },
          { who: "Madina", voice: "f2", text: "Yes, it's in a small village which is near Samarkand.", tr: { ru: "Да, он в маленьком селе, которое находится недалеко от Самарканда.", uz: "Ha, u Samarqand yaqinidagi kichik bir qishloqda." } },
          { who: "Anna", voice: "f", text: "And the bike next to the door? Is that yours?", tr: { ru: "А велосипед у двери? Он твой?", uz: "Eshik yonidagi velosiped-chi? U senikimi?" } },
          { who: "Madina", voice: "f2", text: "Yes! It's the bike that my grandfather gave me for my tenth birthday.", tr: { ru: "Да! Это велосипед, который дедушка подарил мне на десятый день рождения.", uz: "Ha! Bu bobom o‘ninchi tug‘ilgan kunimda sovg‘a qilgan velosiped." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "The man who he lives next door is a doctor.", right: "The man who lives next door is a doctor.",
            why: { en: "who already means “the man”, so he is extra. Never use two subjects.", ru: "who уже означает «этот мужчина», поэтому he лишнее. Два подлежащих подряд нельзя.", uz: "who allaqachon “o‘sha odam” degani, shuning uchun he ortiqcha. Ikki ega ketma-ket kelmaydi." },
          },
          {
            wrong: "This is the phone that I bought it yesterday.", right: "This is the phone that I bought yesterday.",
            why: { en: "that already means “the phone”, so it is extra.", ru: "that уже означает «телефон», поэтому it лишнее.", uz: "that allaqachon “telefon” degani, shuning uchun it ortiqcha." },
          },
          {
            wrong: "I have a friend which lives in London.", right: "I have a friend who lives in London.",
            why: { en: "A friend is a person: use who (or that), not which. Russian который works for both, English does not.", ru: "Друг — это человек: нужно who (или that), а не which. Русское «который» подходит ко всему, английское which — только к предметам.", uz: "Do‘st — odam: which emas, who (yoki that) kerak. which faqat narsalar va hayvonlar uchun." },
          },
          {
            wrong: "The phone what I bought is broken.", right: "The phone that I bought is broken.",
            why: { en: "what cannot follow a noun like this. Use that or which.", ru: "what не ставится после существительного в таком значении. Нужно that или which.", uz: "what bunday ma’noda otdan keyin kelmaydi. that yoki which kerak." },
          },
          {
            wrong: "She's the girl lives near the school.", right: "She's the girl who lives near the school.",
            why: { en: "A verb (lives) comes next, so who is the subject: you cannot leave it out.", ru: "Дальше идёт глагол (lives), значит who — подлежащее, и его нельзя опустить.", uz: "Keyin fe’l (lives) keladi, demak who ega vazifasida — uni tushirib qoldirib bo‘lmaydi." },
          },
          {
            wrong: "This is the café which we first met.", right: "This is the café where we first met.",
            why: { en: "For a place where something happens, use where (= in which).", ru: "Для места, где что-то происходит, используйте where (= в котором).", uz: "Biror voqea bo‘lgan joy uchun where (= qaysi joyda) ishlatiladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-relative-e1", kind: "mc", instr: CHOOSE,
          prompt: "The boy ___ sits next to me is from Bukhara.",
          options: ["who", "which", "where"], answer: 0,
          wrong: {
            1: { en: "which is for things and animals. A boy is a person.", ru: "which — для предметов и животных. Мальчик — человек.", uz: "which — narsalar va hayvonlar uchun. Bola esa odam." },
            2: { en: "where is for places.", ru: "where — для мест.", uz: "where — joylar uchun." },
          },
          hint: { en: "A boy is a person.", ru: "Мальчик — человек.", uz: "Bola — odam." },
          why: { en: "For people use who: the boy who sits next to me.", ru: "Для людей — who: the boy who sits next to me.", uz: "Odamlar uchun who: the boy who sits next to me." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-relative-e2", kind: "mc", instr: CHOOSE,
          prompt: "I really like the dress ___ you are wearing.",
          options: ["who", "which", "where"], answer: 1,
          wrong: {
            0: { en: "who is only for people. A dress is a thing.", ru: "who — только для людей. Платье — предмет.", uz: "who faqat odamlar uchun. Ko‘ylak — narsa." },
            2: { en: "where is for places, not things.", ru: "where — для мест, а не предметов.", uz: "where — joylar uchun, narsalar uchun emas." },
          },
          hint: { en: "A dress is a thing.", ru: "Платье — предмет.", uz: "Ko‘ylak — narsa." },
          why: { en: "For things use which (or that): the dress which you are wearing.", ru: "Для предметов — which (или that): the dress which you are wearing.", uz: "Narsalar uchun which (yoki that): the dress which you are wearing." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-relative-e3", kind: "fill",
          instr: { en: "Write one word: who, which or where.", ru: "Впишите одно слово: who, which или where.", uz: "Bitta so‘z yozing: who, which yoki where." },
          prompt: "A pilot is a person ___ flies planes.",
          answer: ["who", "that"],
          tr: { ru: "Пилот — это человек, который управляет самолётами.", uz: "Uchuvchi — samolyot boshqaradigan odam." },
          hint: { en: "A pilot is a person.", ru: "Пилот — человек.", uz: "Uchuvchi — odam." },
          why: { en: "A person → who (that is also correct): a person who flies planes.", ru: "Человек → who (that тоже верно): a person who flies planes.", uz: "Odam → who (that ham to‘g‘ri): a person who flies planes." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-relative-e4", kind: "match",
          instr: { en: "Match each word with its definition.", ru: "Соедините слово с его определением.", uz: "Har bir so‘zni ta’rifi bilan moslang." },
          pairs: [
            { en: "a dentist", m: { en: "a person who looks after your teeth", ru: "человек, который лечит зубы", uz: "tishlarni davolaydigan odam" } },
            { en: "a library", m: { en: "a place where you can borrow books", ru: "место, где можно брать книги", uz: "kitob olib turish mumkin bo‘lgan joy" } },
            { en: "a fridge", m: { en: "a machine which keeps food cold", ru: "прибор, который хранит еду холодной", uz: "ovqatni sovuq saqlaydigan asbob" } },
            { en: "a key", m: { en: "a small thing that opens a door", ru: "маленький предмет, который открывает дверь", uz: "eshikni ochadigan kichik narsa" } },
            { en: "a neighbour", m: { en: "a person who lives near you", ru: "человек, который живёт рядом", uz: "yaqiningizda yashaydigan odam" } },
          ],
          hint: { en: "who = person, which/that = thing, where = place.", ru: "who — человек, which/that — предмет, where — место.", uz: "who — odam, which/that — narsa, where — joy." },
          why: { en: "Definitions often use relative clauses: a person who…, a thing that…, a place where….", ru: "Определения часто строятся с придаточными: a person who…, a thing that…, a place where….", uz: "Ta’riflar ko‘pincha nisbiy ergash gap bilan tuziladi: a person who…, a thing that…, a place where…." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-relative-e5", kind: "fix", instr: FIX,
          sentence: "This is the phone who I bought last week.", at: 4, answer: ["which", "that"],
          hint: { en: "A phone is a thing.", ru: "Телефон — предмет.", uz: "Telefon — narsa." },
          why: { en: "who is for people. For a thing use which or that: the phone which I bought.", ru: "who — для людей. Для предмета — which или that: the phone which I bought.", uz: "who — odamlar uchun. Narsa uchun which yoki that: the phone which I bought." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-relative-e6", kind: "fix", instr: FIX,
          sentence: "I have a friend which plays the guitar very well.", at: 4, answer: ["who", "that"],
          hint: { en: "A friend is a person.", ru: "Друг — человек.", uz: "Do‘st — odam." },
          why: { en: "For people use who or that: a friend who plays the guitar.", ru: "Для людей — who или that: a friend who plays the guitar.", uz: "Odamlar uchun who yoki that: a friend who plays the guitar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-relative-e7", kind: "order", instr: ORDER,
          words: ["I", "have", "a", "friend", "who", "plays", "the", "piano."], extra: ["he"],
          tr: { ru: "У меня есть друг, который играет на пианино.", uz: "Mening pianino chaladigan do‘stim bor." },
          hint: { en: "One word is extra: who already means “my friend”.", ru: "Одно слово лишнее: who уже означает «друг».", uz: "Bitta so‘z ortiqcha: who allaqachon “do‘st” degani." },
          why: { en: "I have a friend who plays the piano. “he” is extra: never add a second subject after who.", ru: "I have a friend who plays the piano. he лишнее: после who второе подлежащее не нужно.", uz: "I have a friend who plays the piano. “he” ortiqcha: who dan keyin ikkinchi ega qo‘yilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-relative-e8", kind: "order", instr: ORDER_Q,
          words: ["Where", "is", "the", "cake", "that", "Mum", "made?"], extra: ["it"],
          tr: { ru: "Где торт, который испекла мама?", uz: "Oyim pishirgan tort qayerda?" },
          hint: { en: "One word is extra: that already means “the cake”.", ru: "Одно слово лишнее: that уже означает «торт».", uz: "Bitta so‘z ortiqcha: that allaqachon “tort” degani." },
          why: { en: "Where is the cake that Mum made? — no it at the end.", ru: "Where is the cake that Mum made? — без it в конце.", uz: "Where is the cake that Mum made? — oxirida it yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-relative-e9", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["The film that we saw was great.", "The film we saw was great.", "The film that we saw it was great.", "The man helped us was very kind."], answer: [0, 1],
          hint: { en: "Look for extra pronouns and for a missing who.", ru: "Ищите лишние местоимения и пропущенное who.", uz: "Ortiqcha olmosh va tushib qolgan who ni qidiring." },
          why: {
            en: "1 and 2 are correct: after “the film” a new subject (we) comes, so that is optional. 3 has an extra it. 4 needs who: the man who helped us.",
            ru: "1 и 2 верны: после the film идёт новое подлежащее (we), поэтому that можно опустить. В 3 лишнее it. В 4 нужно who: the man who helped us.",
            uz: "1 va 2 to‘g‘ri: the film dan keyin yangi ega (we) keladi, shuning uchun that ixtiyoriy. 3 da it ortiqcha. 4 da who kerak: the man who helped us.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-relative-e10", kind: "mc", instr: CHOOSE,
          prompt: "In which sentence can you leave out that?",
          options: ["The girl that lives here is ten.", "The bus that I take is always late.", "The dog that barks all night is ours."], answer: 1,
          wrong: {
            0: { en: "A verb (lives) comes after that, so you must keep it.", ru: "После that идёт глагол (lives), поэтому его нельзя опустить.", uz: "that dan keyin fe’l (lives) keladi, shuning uchun uni qoldirish kerak." },
            2: { en: "A verb (barks) comes after that, so you must keep it.", ru: "После that идёт глагол (barks), поэтому его нельзя опустить.", uz: "that dan keyin fe’l (barks) keladi, shuning uchun uni qoldirish kerak." },
          },
          hint: { en: "Find the sentence where a new subject (I, you, we…) follows that.", ru: "Найдите предложение, где после that идёт новое подлежащее (I, you, we…).", uz: "that dan keyin yangi ega (I, you, we…) keladigan gapni toping." },
          why: { en: "The bus (that) I take — I is a new subject, so that is optional.", ru: "The bus (that) I take — I — новое подлежащее, поэтому that можно опустить.", uz: "The bus (that) I take — I yangi ega, shuning uchun that ixtiyoriy." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-relative-e11", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "This is the café ___ we first met.",
          answer: ["where"],
          tr: { ru: "Это кафе, где мы впервые встретились.", uz: "Bu biz birinchi marta uchrashgan kafe." },
          hint: { en: "The café is a place where something happened.", ru: "Кафе — место, где что-то произошло.", uz: "Kafe — biror voqea bo‘lgan joy." },
          why: { en: "For a place + something that happened there, use where: the café where we met.", ru: "Для места, где что-то произошло, используется where: the café where we met.", uz: "Biror voqea bo‘lgan joy uchun where ishlatiladi: the café where we met." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-relative-e12", kind: "fill",
          instr: { en: "Join the two sentences. Write one word.", ru: "Соедините два предложения. Впишите одно слово.", uz: "Ikki gapni birlashtiring. Bitta so‘z yozing." },
          prompt: "I met a man. He speaks Chinese. → I met a man ___ speaks Chinese.",
          answer: ["who", "that"],
          tr: { ru: "Я встретил мужчину, который говорит по-китайски.", uz: "Men xitoycha gapiradigan bir odam bilan tanishdim." },
          hint: { en: "Replace He with one word for people.", ru: "Замените He одним словом для людей.", uz: "He ni odamlar uchun ishlatiladigan bitta so‘z bilan almashtiring." },
          why: { en: "who replaces he: I met a man who speaks Chinese.", ru: "who заменяет he: I met a man who speaks Chinese.", uz: "who he ning o‘rnini bosadi: I met a man who speaks Chinese." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-relative-e13", kind: "mc", instr: CHOOSE,
          prompt: "Which word can you use for people AND things?",
          options: ["who", "which", "that", "where"], answer: 2,
          wrong: {
            0: { en: "who is only for people.", ru: "who — только для людей.", uz: "who faqat odamlar uchun." },
            1: { en: "which is only for things and animals.", ru: "which — только для предметов и животных.", uz: "which faqat narsalar va hayvonlar uchun." },
            3: { en: "where is for places.", ru: "where — для мест.", uz: "where — joylar uchun." },
          },
          hint: { en: "It is the most common word in speaking.", ru: "Это самое частое слово в разговорной речи.", uz: "Bu og‘zaki nutqda eng ko‘p ishlatiladigan so‘z." },
          why: { en: "that works for both: the girl that…, the book that….", ru: "that подходит для обоих: the girl that…, the book that….", uz: "that ikkalasiga ham mos: the girl that…, the book that…." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-relative-e14", kind: "listen", instr: LISTEN,
          say: "My brother is the boy who is wearing a red hat. The man who is standing next to him is our uncle.",
          prompt: "Who is wearing a red hat?",
          options: ["The speaker's brother", "The speaker's uncle", "The speaker"], answer: 0,
          wrong: {
            1: { en: "The uncle is the man who is standing next to him.", ru: "Дядя — это мужчина, который стоит рядом.", uz: "Amaki — yonida turgan odam." },
          },
          hint: { en: "Listen for “who is wearing”.", ru: "Слушайте “who is wearing”.", uz: "“who is wearing” ga quloq soling." },
          why: { en: "“My brother is the boy who is wearing a red hat.”", ru: "«My brother is the boy who is wearing a red hat» — брат в красной шапке.", uz: "“My brother is the boy who is wearing a red hat” — qizil shapkadagi — akasi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-relative-e15", kind: "dict", instr: DICT,
          say: "The woman who lives next door is a doctor.",
          answer: ["The woman who lives next door is a doctor.", "The woman that lives next door is a doctor."],
          hint: { en: "Nine words. who + verb.", ru: "Девять слов. who + глагол.", uz: "To‘qqiz so‘z. who + fe’l." },
          why: { en: "The woman who lives next door is a doctor. — who comes right after woman.", ru: "The woman who lives next door is a doctor. — who стоит сразу после woman.", uz: "The woman who lives next door is a doctor. — who woman dan darhol keyin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-relative-e16", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is correct?",
          options: ["Is this the bus goes to the airport?", "Is this the bus which goes to the airport?", "Is this the bus which it goes to the airport?", "Is this the bus who goes to the airport?"], answer: 1,
          wrong: {
            0: { en: "A verb (goes) comes next, so which/that cannot be left out.", ru: "Дальше идёт глагол (goes), поэтому which/that опустить нельзя.", uz: "Keyin fe’l (goes) keladi, shuning uchun which/that ni tushirib bo‘lmaydi." },
            2: { en: "it is extra: which already means “the bus”.", ru: "it лишнее: which уже означает «автобус».", uz: "it ortiqcha: which allaqachon “avtobus” degani." },
            3: { en: "who is for people, not buses.", ru: "who — для людей, а не автобусов.", uz: "who odamlar uchun, avtobus uchun emas." },
          },
          hint: { en: "Thing + which + verb. No extra words.", ru: "Предмет + which + глагол. Ничего лишнего.", uz: "Narsa + which + fe’l. Ortiqcha so‘z yo‘q." },
          why: { en: "Is this the bus which (or that) goes to the airport?", ru: "Is this the bus which (или that) goes to the airport?", uz: "Is this the bus which (yoki that) goes to the airport?" },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then say three sentences about people and places in your life: My friend is a person who…, My town is a place where….",
          ru: "Послушайте и повторите. Затем скажите три предложения о людях и местах в вашей жизни: My friend is a person who…, My town is a place where….",
          uz: "Tinglang va takrorlang. Keyin hayotingizdagi odamlar va joylar haqida uchta gap ayting: My friend is a person who…, My town is a place where….",
        },
        lines: [
          { voice: "f", text: "My best friend is a person who always listens to me.", tr: { ru: "Мой лучший друг — человек, который всегда меня слушает.", uz: "Eng yaqin do‘stim — meni doim tinglaydigan inson." } },
          { voice: "m", text: "This is the phone that my parents gave me.", tr: { ru: "Это телефон, который мне подарили родители.", uz: "Bu ota-onam sovg‘a qilgan telefon." } },
          { voice: "f2", text: "Samarkand is the city where I was born.", tr: { ru: "Самарканд — город, где я родилась.", uz: "Samarqand — men tug‘ilgan shahar." } },
          { voice: "m2", text: "I like teachers who explain things clearly.", tr: { ru: "Мне нравятся учителя, которые понятно объясняют.", uz: "Menga narsalarni tushunarli tushuntiradigan o‘qituvchilar yoqadi." } },
          { voice: "f", text: "The book I'm reading now is really interesting.", tr: { ru: "Книга, которую я сейчас читаю, очень интересная.", uz: "Hozir o‘qiyotgan kitobim juda qiziq." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write about five things that are important in your life: a person, a place, a thing, a food and a hobby. Use who, which, that or where in every sentence.",
          ru: "Напишите о пяти важных вещах в вашей жизни: человеке, месте, предмете, блюде и хобби. В каждом предложении используйте who, which, that или where.",
          uz: "Hayotingizdagi beshta muhim narsa haqida yozing: bir odam, bir joy, bir narsa, bir taom va bir mashg‘ulot. Har bir gapda who, which, that yoki where ishlating.",
        },
        tips: [
          { en: "Person → who, thing → which/that, place → where.", ru: "Человек → who, предмет → which/that, место → where.", uz: "Odam → who, narsa → which/that, joy → where." },
          { en: "Don't add he, she or it after who/which/that.", ru: "Не добавляйте he, she или it после who/which/that.", uz: "who/which/that dan keyin he, she yoki it qo‘shmang." },
          { en: "Start with: The most important person in my life is…", ru: "Начните так: The most important person in my life is…", uz: "Shunday boshlang: The most important person in my life is…" },
        ],
        model: "The most important person in my life is my grandmother, who taught me to read. My favourite place is the park where I walk with my dog every evening. The thing that I use most is my phone, which my brother gave me last year. The food that I love is plov, especially the plov my mum makes on Fridays. My hobby is football, and I have a friend who plays with me every weekend.",
        modelTr: {
          ru: "Самый важный человек в моей жизни — бабушка, которая научила меня читать. Моё любимое место — парк, где я каждый вечер гуляю с собакой. Вещь, которой я пользуюсь чаще всего, — мой телефон, который брат подарил мне в прошлом году. Еда, которую я обожаю, — плов, особенно плов, который мама готовит по пятницам. Моё хобби — футбол, и у меня есть друг, который играет со мной каждые выходные.",
          uz: "Hayotimdagi eng muhim odam — menga o‘qishni o‘rgatgan buvim. Sevimli joyim — har kuni kechqurun itim bilan sayr qiladigan bog‘. Eng ko‘p ishlatadigan narsam — o‘tgan yili akam sovg‘a qilgan telefonim. Eng yaxshi ko‘rgan taomim — palov, ayniqsa oyim juma kunlari pishiradigan palov. Mashg‘ulotim — futbol, va har dam olish kuni men bilan o‘ynaydigan do‘stim bor.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-relative-q1", kind: "mc", instr: CHOOSE,
        prompt: "She's the teacher ___ helped me with my English.",
        options: ["which", "who", "where"], answer: 1,
        hint: { en: "A teacher is a person.", ru: "Учитель — человек.", uz: "O‘qituvchi — odam." },
        why: { en: "People → who: the teacher who helped me.", ru: "Люди → who: the teacher who helped me.", uz: "Odamlar → who: the teacher who helped me." },
      },
      {
        id: "a2-relative-q2", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["This is the watch that my dad gave me.", "This is the watch that my dad gave me it.", "This is the watch who my dad gave me."], answer: 0,
        hint: { en: "Thing → which/that, and no extra it.", ru: "Предмет → which/that, и без лишнего it.", uz: "Narsa → which/that, ortiqcha it yo‘q." },
        why: { en: "that already means “the watch”, so no it. who is only for people.", ru: "that уже означает «часы», поэтому it не нужно. who — только для людей.", uz: "that allaqachon “soat” degani, shuning uchun it kerak emas. who faqat odamlar uchun." },
      },
      {
        id: "a2-relative-q3", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "A museum is a place ___ you can see old and beautiful things.",
        answer: ["where"],
        tr: { ru: "Музей — это место, где можно увидеть старинные и красивые вещи.", uz: "Muzey — eski va chiroyli narsalarni ko‘rish mumkin bo‘lgan joy." },
        hint: { en: "A place where something happens.", ru: "Место, где что-то происходит.", uz: "Biror narsa bo‘ladigan joy." },
        why: { en: "Place + where: a place where you can see….", ru: "Место + where: a place where you can see….", uz: "Joy + where: a place where you can see…." },
      },
      {
        id: "a2-relative-q4", kind: "fix", instr: FIX,
        sentence: "I don't like films what are too long.", at: 4, answer: ["which", "that"],
        hint: { en: "Films are things.", ru: "Фильмы — предметы, не люди.", uz: "Filmlar — narsalar." },
        why: { en: "After a noun, use which or that, never what: films which are too long.", ru: "После существительного — which или that, но не what: films which are too long.", uz: "Otdan keyin which yoki that keladi, what emas: films which are too long." },
      },
      {
        id: "a2-relative-q5", kind: "order", instr: ORDER_Q,
        words: ["What's", "the", "name", "of", "the", "boy", "who", "sits", "behind", "you?"],
        tr: { ru: "Как зовут мальчика, который сидит за тобой?", uz: "Orqangda o‘tiradigan bolaning ismi nima?" },
        hint: { en: "who comes right after the boy.", ru: "who стоит сразу после the boy.", uz: "who the boy dan darhol keyin keladi." },
        why: { en: "What's the name of the boy who sits behind you? — the clause follows the noun it describes.", ru: "What's the name of the boy who sits behind you? — придаточное стоит после существительного, которое оно описывает.", uz: "What's the name of the boy who sits behind you? — ergash gap o‘zi tasvirlaydigan otdan keyin keladi." },
      },
    ],
  },
  {
    id: "a2-collocations", level: "a2", unit: "a2-u16", title: "make, do, have, take",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to choose the right verb in common word pairs: make a mistake, do homework, have breakfast, take a photo — and stop translating делать / qilmoq word for word.",
      ru: "Вы научитесь выбирать правильный глагол в частых сочетаниях: make a mistake, do homework, have breakfast, take a photo — и перестанете переводить «делать» дословно.",
      uz: "Siz ko‘p ishlatiladigan birikmalarda to‘g‘ri fe’lni tanlay olasiz: make a mistake, do homework, have breakfast, take a photo — va “qilmoq” ni so‘zma-so‘z tarjima qilishni to‘xtatasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "make or do? One Russian/Uzbek verb, two English verbs", ru: "make или do? Один русский глагол — два английских", uz: "make yoki do? Bitta o‘zbekcha fe’l — ikkita inglizcha fe’l" },
        body: {
          en: "A collocation is a pair of words that English speakers always use together. In Russian делать and in Uzbek qilmoq cover both make and do, so this is a big trap. Make usually means to create or produce something that was not there before: make a cake, make tea, make noise, make a plan. Do is for activities, work and jobs: do homework, do the shopping, do exercise, do the washing-up. Some pairs just have to be learned: make a mistake, make a decision, make friends, do your best.",
          ru: "Коллокация — это пара слов, которые носители английского всегда употребляют вместе. Русское «делать» покрывает и make, и do, поэтому здесь легко ошибиться. Make обычно значит «создавать, производить» то, чего раньше не было: make a cake (испечь торт), make tea (заварить чай), make noise (шуметь), make a plan (составить план). Do — для занятий, работы и дел: do homework (делать уроки), do the shopping (ходить за покупками), do exercise (заниматься спортом), do the washing-up (мыть посуду). Некоторые пары нужно просто запомнить: make a mistake (ошибиться), make a decision (принять решение), make friends (подружиться), do your best (сделать всё возможное).",
          uz: "Kollokatsiya — ingliz tilida doim birga ishlatiladigan so‘zlar juftligi. O‘zbekcha “qilmoq” make ham, do ham bo‘lishi mumkin, shuning uchun bu yerda xato qilish oson. Make odatda ilgari bo‘lmagan narsani yaratish, tayyorlash degani: make a cake (tort pishirmoq), make tea (choy damlamoq), make noise (shovqin qilmoq), make a plan (reja tuzmoq). Do — mashg‘ulotlar, ish va vazifalar uchun: do homework (uy vazifasini bajarmoq), do the shopping (xarid qilmoq), do exercise (jismoniy mashq qilmoq), do the washing-up (idish yuvmoq). Ba’zi juftliklarni shunchaki yodlash kerak: make a mistake (xato qilmoq), make a decision (qaror qabul qilmoq), make friends (do‘stlashmoq), do your best (qo‘lingizdan kelganini qilmoq).",
        },
        rules: [
          { en: "make = create something: make a cake, make tea, make a plan, make noise, make money.", ru: "make = создать что-то: make a cake, make tea, make a plan, make noise, make money.", uz: "make = biror narsa yaratmoq: make a cake, make tea, make a plan, make noise, make money." },
          { en: "do = activities and work: do homework, do the housework, do exercise, do a course.", ru: "do = занятия и работа: do homework, do the housework, do exercise, do a course.", uz: "do = mashg‘ulot va ish: do homework, do the housework, do exercise, do a course." },
          { en: "do + the + -ing word: do the shopping, do the cleaning, do the washing.", ru: "do + the + слово на -ing: do the shopping, do the cleaning, do the washing.", uz: "do + the + -ing so‘z: do the shopping, do the cleaning, do the washing." },
          { en: "Learn these by heart: make a mistake · make a decision · make friends · do your best.", ru: "Запомните: make a mistake · make a decision · make friends · do your best.", uz: "Yodlab oling: make a mistake · make a decision · make friends · do your best." },
        ],
        pattern: "make + something new · do + an activity / a job",
      },
      {
        t: "explain",
        head: { en: "have and take", ru: "have и take", uz: "have va take" },
        body: {
          en: "Have is used for meals and drinks: have breakfast, have lunch, have a cup of tea (NOT take breakfast or eat breakfast in this phrase). We also say have a shower, have a rest, have fun, have a good time, have a party. Take is used for photos, transport and tests: take a photo, take a bus, take a taxi, take an exam, take medicine, take a break. Careful: take an exam = сдавать / imtihon topshirmoq (you sit it). Pass an exam = сдать успешно / imtihondan o‘tmoq (you get a good result).",
          ru: "Have используется с едой и напитками: have breakfast (завтракать), have lunch (обедать), have a cup of tea (выпить чашку чая) — а НЕ take breakfast. Также говорят have a shower (принять душ), have a rest (отдохнуть), have fun / have a good time (весело провести время), have a party (устроить вечеринку). Take — для фото, транспорта и экзаменов: take a photo (сфотографировать — не make a photo!), take a bus (поехать на автобусе), take a taxi, take an exam, take medicine (принимать лекарство), take a break (сделать перерыв). Внимание: take an exam = сдавать экзамен (процесс), pass an exam = сдать экзамен (успешно).",
          uz: "Have ovqat va ichimliklar bilan ishlatiladi: have breakfast (nonushta qilmoq), have lunch (tushlik qilmoq), have a cup of tea (bir piyola choy ichmoq) — take breakfast emas. Shuningdek: have a shower (dush qabul qilmoq), have a rest (dam olmoq), have fun / have a good time (maroqli vaqt o‘tkazmoq), have a party (bazm qilmoq). Take — surat, transport va imtihonlar uchun: take a photo (suratga olmoq — make a photo emas!), take a bus (avtobusda bormoq), take a taxi, take an exam (imtihon topshirmoq), take medicine (dori ichmoq), take a break (tanaffus qilmoq). Diqqat: take an exam = imtihon topshirmoq (jarayon), pass an exam = imtihondan o‘tmoq (muvaffaqiyatli).",
        },
        rules: [
          { en: "have + meals and drinks: have breakfast / lunch / dinner / a coffee.", ru: "have + еда и напитки: have breakfast / lunch / dinner / a coffee.", uz: "have + ovqat va ichimlik: have breakfast / lunch / dinner / a coffee." },
          { en: "have + experiences: have a shower, have a rest, have fun, have a good time.", ru: "have + опыт и действия: have a shower, have a rest, have fun, have a good time.", uz: "have + tajriba va harakatlar: have a shower, have a rest, have fun, have a good time." },
          { en: "take + photo, transport, test: take a photo, take a bus, take an exam.", ru: "take + фото, транспорт, экзамен: take a photo, take a bus, take an exam.", uz: "take + surat, transport, imtihon: take a photo, take a bus, take an exam." },
          { en: "take an exam (sit it) ≠ pass an exam (get a good result).", ru: "take an exam (сдавать) ≠ pass an exam (сдать успешно).", uz: "take an exam (topshirmoq) ≠ pass an exam (o‘tmoq)." },
        ],
        pattern: "have + food / fun / a shower · take + a photo / a bus / an exam",
      },
      {
        t: "explain",
        head: { en: "How to learn collocations", ru: "Как учить коллокации", uz: "Kollokatsiyalarni qanday o‘rganish kerak" },
        body: {
          en: "Don't learn single words: learn the whole pair. When you meet a new noun, write it down with its verb: a mistake → make a mistake. Keep four pages in your notebook: MAKE, DO, HAVE, TAKE, and add new pairs to the right page. Say them aloud in short sentences about your own life: I usually have breakfast at seven. I did my homework last night.",
          ru: "Не учите отдельные слова — учите пару целиком. Встретив новое существительное, записывайте его вместе с глаголом: a mistake → make a mistake. Заведите в тетради четыре страницы: MAKE, DO, HAVE, TAKE — и добавляйте новые сочетания на нужную страницу. Проговаривайте их вслух в коротких предложениях о себе: I usually have breakfast at seven. I did my homework last night.",
          uz: "Alohida so‘zlarni emas, butun juftlikni yodlang. Yangi ot uchrasa, uni fe’li bilan birga yozing: a mistake → make a mistake. Daftaringizda to‘rtta sahifa oching: MAKE, DO, HAVE, TAKE — va yangi birikmalarni kerakli sahifaga qo‘shing. Ularni o‘zingiz haqidagi qisqa gaplarda ovoz chiqarib ayting: I usually have breakfast at seven. I did my homework last night.",
        },
        rules: [
          { en: "Learn the pair, not the word: make a decision, not just decision.", ru: "Учите пару, а не слово: make a decision, а не просто decision.", uz: "So‘zni emas, juftlikni yodlang: faqat decision emas, make a decision." },
          { en: "Don't translate делать / qilmoq — check which verb English uses.", ru: "Не переводите «делать» дословно — проверяйте, какой глагол используется в английском.", uz: "“qilmoq” ni so‘zma-so‘z tarjima qilmang — ingliz tilida qaysi fe’l ishlatilishini tekshiring." },
        ],
      },
      {
        t: "examples",
        items: [
          {
            en: "Everyone makes mistakes when they learn a language.", tr: { ru: "Все делают ошибки, когда учат язык.", uz: "Til o‘rganayotganda hamma xato qiladi." }, hl: "makes mistakes",
            note: { en: "Not “does mistakes”: the pair is make a mistake.", ru: "Не does mistakes: правильная пара — make a mistake.", uz: "does mistakes emas: to‘g‘ri juftlik — make a mistake." },
          },
          { en: "We need to make a decision before Friday.", tr: { ru: "Нам нужно принять решение до пятницы.", uz: "Juma kunigacha qaror qabul qilishimiz kerak." }, hl: "make a decision" },
          { en: "Aziz made a lot of friends at the summer camp.", tr: { ru: "Азиз нашёл много друзей в летнем лагере.", uz: "Aziz yozgi lagerda ko‘p do‘st orttirdi." }, hl: "made a lot of friends" },
          { en: "Please don't make noise. Grandpa is sleeping.", tr: { ru: "Пожалуйста, не шумите. Дедушка спит.", uz: "Iltimos, shovqin qilmanglar. Bobom uxlayapti." }, hl: "make noise" },
          {
            en: "I do my homework after dinner.", tr: { ru: "Я делаю уроки после ужина.", uz: "Men uy vazifamni kechki ovqatdan keyin bajaraman." }, hl: "do my homework",
            note: { en: "homework is a task, so we use do.", ru: "Домашнее задание — это работа, поэтому do.", uz: "Uy vazifasi — bu ish, shuning uchun do." },
          },
          { en: "My dad does the shopping on Saturdays.", tr: { ru: "По субботам папа ходит за покупками.", uz: "Shanba kunlari dadam xarid qiladi." }, hl: "does the shopping" },
          { en: "Olga does exercise every morning before work.", tr: { ru: "Ольга делает зарядку каждое утро перед работой.", uz: "Olga har kuni ertalab ishdan oldin mashq qiladi." }, hl: "does exercise" },
          { en: "We usually have breakfast at half past seven.", tr: { ru: "Мы обычно завтракаем в половине восьмого.", uz: "Biz odatda yetti yarimda nonushta qilamiz." }, hl: "have breakfast" },
          { en: "Did you have fun at the party?", tr: { ru: "Тебе было весело на вечеринке?", uz: "Bazmda maroqli vaqt o‘tkazdingmi?" }, hl: "have fun" },
          {
            en: "Can you take a photo of us, please?", tr: { ru: "Не могли бы вы нас сфотографировать?", uz: "Iltimos, bizni suratga olib bera olasizmi?" }, hl: "take a photo",
            note: { en: "In English you take a photo, you don't make or do it.", ru: "По-английски фото «берут» (take), а не make или do.", uz: "Ingliz tilida surat take qilinadi, make yoki do emas." },
          },
          { en: "I take the bus to school when it rains.", tr: { ru: "Когда идёт дождь, я езжу в школу на автобусе.", uz: "Yomg‘ir yog‘sa, maktabga avtobusda boraman." }, hl: "take the bus" },
          { en: "Sara is taking her driving exam tomorrow.", tr: { ru: "Сара завтра сдаёт экзамен по вождению.", uz: "Sara ertaga haydovchilik imtihonini topshiradi." }, hl: "taking her driving exam" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "make a mistake", ipa: "/ˌmeɪk ə mɪˈsteɪk/", pos: "phrase", def: { en: "to do something wrong", ru: "сделать что-то неправильно", uz: "biror narsani noto‘g‘ri qilish" }, tr: { ru: "ошибиться", uz: "xato qilmoq" }, ex: "I made a mistake in my email address.", exTr: { ru: "Я ошибся в адресе электронной почты.", uz: "Elektron pochta manzilimda xato qildim." } },
          { w: "make a decision", ipa: "/ˌmeɪk ə dɪˈsɪʒ.ən/", pos: "phrase", def: { en: "to choose what to do", ru: "выбрать, что делать", uz: "nima qilishni tanlash" }, tr: { ru: "принять решение", uz: "qaror qabul qilmoq" }, ex: "It's hard to make a decision about university.", exTr: { ru: "Трудно принять решение насчёт университета.", uz: "Universitet haqida qaror qabul qilish qiyin." } },
          { w: "make friends", ipa: "/ˌmeɪk ˈfrendz/", pos: "phrase", def: { en: "to start a friendship with new people", ru: "заводить дружбу с новыми людьми", uz: "yangi odamlar bilan do‘stlashish" }, tr: { ru: "подружиться", uz: "do‘st orttirmoq" }, ex: "It's easy to make friends at a sports club.", exTr: { ru: "В спортивном клубе легко найти друзей.", uz: "Sport klubida do‘st orttirish oson." } },
          { w: "make noise", ipa: "/ˌmeɪk ˈnɔɪz/", pos: "phrase", def: { en: "to make loud sounds", ru: "издавать громкие звуки", uz: "baland tovush chiqarish" }, tr: { ru: "шуметь", uz: "shovqin qilmoq" }, ex: "The children are making a lot of noise.", exTr: { ru: "Дети очень шумят.", uz: "Bolalar juda shovqin qilyapti." } },
          { w: "do homework", ipa: "/ˌduː ˈhəʊm.wɜːk/", pos: "phrase", def: { en: "to do the school work you get for home", ru: "выполнять задания, которые задали на дом", uz: "uyga berilgan topshiriqlarni bajarish" }, tr: { ru: "делать уроки", uz: "uy vazifasini bajarmoq" }, ex: "Timur never does his homework on time.", exTr: { ru: "Тимур никогда не делает уроки вовремя.", uz: "Temur uy vazifasini hech qachon vaqtida bajarmaydi." } },
          { w: "do the shopping", ipa: "/ˌduː ðə ˈʃɒp.ɪŋ/", pos: "phrase", def: { en: "to buy food and things for the home", ru: "покупать еду и вещи для дома", uz: "uy uchun oziq-ovqat va narsalar sotib olish" }, tr: { ru: "делать покупки", uz: "xarid qilmoq" }, ex: "Who does the shopping in your family?", exTr: { ru: "Кто в вашей семье ходит за покупками?", uz: "Oilangizda kim xarid qiladi?" } },
          { w: "do exercise", ipa: "/ˌduː ˈek.sə.saɪz/", pos: "phrase", def: { en: "to move your body to stay healthy", ru: "двигаться, чтобы быть здоровым", uz: "sog‘lom bo‘lish uchun badanni harakatlantirish" }, tr: { ru: "заниматься спортом, делать зарядку", uz: "jismoniy mashq qilmoq" }, ex: "Doctors say we should do exercise every day.", exTr: { ru: "Врачи говорят, что нужно заниматься спортом каждый день.", uz: "Shifokorlar har kuni mashq qilish kerak deyishadi." } },
          { w: "do your best", ipa: "/ˌduː jə ˈbest/", pos: "phrase", def: { en: "to try as hard as you can", ru: "стараться изо всех сил", uz: "bor kuchi bilan harakat qilish" }, tr: { ru: "сделать всё возможное", uz: "qo‘lidan kelganini qilmoq" }, ex: "It's a difficult test, but do your best.", exTr: { ru: "Это трудный тест, но постарайся изо всех сил.", uz: "Bu qiyin test, lekin qo‘lingdan kelganini qil." } },
          { w: "have breakfast", ipa: "/ˌhæv ˈbrek.fəst/", pos: "phrase", def: { en: "to eat the first meal of the day", ru: "есть первую еду за день", uz: "kunning birinchi ovqatini yeyish" }, tr: { ru: "завтракать", uz: "nonushta qilmoq" }, ex: "I have breakfast with my family every day.", exTr: { ru: "Я завтракаю с семьёй каждый день.", uz: "Men har kuni oilam bilan nonushta qilaman." } },
          { w: "have a shower", ipa: "/ˌhæv ə ˈʃaʊ.ə/", pos: "phrase", def: { en: "to wash your body under running water", ru: "мыться под душем", uz: "dush ostida yuvinish" }, tr: { ru: "принять душ", uz: "dush qabul qilmoq" }, ex: "He has a shower after football.", exTr: { ru: "После футбола он принимает душ.", uz: "U futboldan keyin dush qabul qiladi." } },
          { w: "have fun", ipa: "/ˌhæv ˈfʌn/", pos: "phrase", def: { en: "to enjoy yourself", ru: "хорошо проводить время, веселиться", uz: "maroqli vaqt o‘tkazish" }, tr: { ru: "веселиться", uz: "maza qilmoq" }, ex: "Have fun at the concert tonight!", exTr: { ru: "Хорошо повеселиться сегодня на концерте!", uz: "Bugun konsertda maza qiling!" } },
          { w: "take a photo", ipa: "/ˌteɪk ə ˈfəʊ.təʊ/", pos: "phrase", def: { en: "to make a picture with a camera or phone", ru: "сделать снимок камерой или телефоном", uz: "kamera yoki telefon bilan surat olish" }, tr: { ru: "сфотографировать", uz: "suratga olmoq" }, ex: "Let's take a photo in front of the Registan.", exTr: { ru: "Давай сфотографируемся перед Регистаном.", uz: "Keling, Registon oldida suratga tushaylik." } },
          { w: "take a bus", ipa: "/ˌteɪk ə ˈbʌs/", pos: "phrase", def: { en: "to travel somewhere by bus", ru: "поехать куда-то на автобусе", uz: "biror joyga avtobusda borish" }, tr: { ru: "поехать на автобусе", uz: "avtobusda bormoq" }, ex: "You can take a bus from the station to the centre.", exTr: { ru: "От вокзала до центра можно доехать на автобусе.", uz: "Vokzaldan markazga avtobusda borish mumkin." } },
          { w: "take an exam", ipa: "/ˌteɪk ən ɪɡˈzæm/", pos: "phrase", def: { en: "to answer the questions of an exam", ru: "сдавать экзамен (отвечать на вопросы)", uz: "imtihon savollariga javob berish" }, tr: { ru: "сдавать экзамен", uz: "imtihon topshirmoq" }, ex: "Madina is taking her English exam in May.", exTr: { ru: "Мадина сдаёт экзамен по английскому в мае.", uz: "Madina may oyida ingliz tili imtihonini topshiradi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Tom", voice: "m", text: "Hi Dilnoza! What did you do at the weekend?", tr: { ru: "Привет, Дильноза! Что ты делала на выходных?", uz: "Salom, Dilnoza! Dam olish kunlari nima qilding?" } },
          { who: "Dilnoza", voice: "f", text: "Nothing special. I did the shopping with my mum, and then I did my homework.", tr: { ru: "Ничего особенного. Ходила с мамой за покупками, а потом делала уроки.", uz: "Hech narsa. Oyim bilan xarid qildim, keyin uy vazifamni bajardim." } },
          { who: "Tom", voice: "m", text: "I had a great time. We took the train to Samarkand!", tr: { ru: "А я отлично провёл время. Мы поехали на поезде в Самарканд!", uz: "Men esa zo‘r vaqt o‘tkazdim. Poyezdda Samarqandga bordik!" } },
          { who: "Dilnoza", voice: "f", text: "Lucky you! Did you take a lot of photos?", tr: { ru: "Повезло тебе! Ты много фотографировал?", uz: "Omading bor ekan! Ko‘p surat oldingmi?" } },
          { who: "Tom", voice: "m", text: "Hundreds! And I made some new friends at the guesthouse.", tr: { ru: "Сотни! А ещё я подружился с новыми людьми в гостевом доме.", uz: "Yuzlab! Mehmonxonada yangi do‘stlar ham orttirdim." } },
          { who: "Dilnoza", voice: "f", text: "Nice. I can't travel now because I'm taking an important exam next week.", tr: { ru: "Здорово. А я сейчас не могу путешествовать: на следующей неделе я сдаю важный экзамен.", uz: "Zo‘r. Men hozir sayohat qila olmayman, chunki keyingi hafta muhim imtihon topshiraman." } },
          { who: "Tom", voice: "m", text: "Don't worry. Just do your best, and don't make the same mistakes I made last year!", tr: { ru: "Не волнуйся. Просто постарайся и не делай тех ошибок, которые я сделал в прошлом году!", uz: "Xavotir olma. Qo‘lingdan kelganini qil, faqat men o‘tgan yili qilgan xatolarni qilma!" } },
          { who: "Dilnoza", voice: "f", text: "Ha! I'll try. Let's have lunch together after the exam.", tr: { ru: "Ха! Постараюсь. Давай пообедаем вместе после экзамена.", uz: "Ha-ha! Harakat qilaman. Imtihondan keyin birga tushlik qilaylik." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I made my homework yesterday.", right: "I did my homework yesterday.",
            why: { en: "Homework is a task, so we use do. Don't translate делать / qilmoq automatically as make.", ru: "Домашнее задание — это работа, поэтому do. Не переводите «делать» автоматически как make.", uz: "Uy vazifasi — bu ish, shuning uchun do. “qilmoq” ni avtomatik ravishda make deb tarjima qilmang." },
          },
          {
            wrong: "Can you make a photo of us?", right: "Can you take a photo of us?",
            why: { en: "In English you take a photo. “Make a photo” is a direct translation from Russian.", ru: "По-английски фото take. «Make a photo» — калька с русского «сделать фото».", uz: "Ingliz tilida surat take qilinadi. “Make a photo” — so‘zma-so‘z tarjima." },
          },
          {
            wrong: "I did a mistake in the test.", right: "I made a mistake in the test.",
            why: { en: "The fixed pair is make a mistake.", ru: "Устойчивое сочетание — make a mistake.", uz: "Turg‘un birikma — make a mistake." },
          },
          {
            wrong: "We made shopping on Sunday.", right: "We did the shopping on Sunday.",
            why: { en: "do + the + -ing: do the shopping. Don't forget the.", ru: "do + the + -ing: do the shopping. Не забудьте the.", uz: "do + the + -ing: do the shopping. the ni unutmang." },
          },
          {
            wrong: "I take breakfast at seven.", right: "I have breakfast at seven.",
            why: { en: "For meals use have: have breakfast, have lunch, have dinner.", ru: "С приёмами пищи используется have: have breakfast, have lunch, have dinner.", uz: "Ovqatlanish bilan have ishlatiladi: have breakfast, have lunch, have dinner." },
          },
          {
            wrong: "She makes sport every day.", right: "She does sport every day.",
            why: { en: "Sport and exercise are activities: do sport, do exercise.", ru: "Спорт и зарядка — это занятия: do sport, do exercise.", uz: "Sport va mashq — bu mashg‘ulot: do sport, do exercise." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-collocations-e1", kind: "mc", instr: CHOOSE,
          prompt: "I always ___ my homework after dinner.",
          options: ["make", "do", "take"], answer: 1,
          wrong: {
            0: { en: "Homework is a task: we do it, we don't make it.", ru: "Домашнее задание — работа: его do, а не make.", uz: "Uy vazifasi — ish: uni do qilamiz, make emas." },
          },
          hint: { en: "Homework is work, an activity.", ru: "Домашнее задание — это работа.", uz: "Uy vazifasi — bu ish." },
          why: { en: "do homework — do is for work and tasks.", ru: "do homework — do используется с работой и заданиями.", uz: "do homework — do ish va vazifalar bilan ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-collocations-e2", kind: "mc", instr: CHOOSE,
          prompt: "Check your answers carefully. Don't ___ a mistake!",
          options: ["do", "make", "have"], answer: 1,
          wrong: {
            0: { en: "A common trap! The pair is make a mistake.", ru: "Частая ловушка! Правильно — make a mistake.", uz: "Ko‘p uchraydigan tuzoq! To‘g‘ri juftlik — make a mistake." },
          },
          hint: { en: "A fixed pair from the lesson.", ru: "Устойчивое сочетание из урока.", uz: "Darsdagi turg‘un birikma." },
          why: { en: "make a mistake is a fixed collocation.", ru: "make a mistake — устойчивое сочетание.", uz: "make a mistake — turg‘un birikma." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-collocations-e3", kind: "match",
          instr: { en: "Match each word with its verb.", ru: "Соедините каждое слово с его глаголом.", uz: "Har bir so‘zni o‘z fe’li bilan moslang." },
          pairs: [
            { en: "a photo", m: { en: "take", ru: "take (сфотографировать)", uz: "take (suratga olmoq)" } },
            { en: "breakfast", m: { en: "have", ru: "have (завтракать)", uz: "have (nonushta qilmoq)" } },
            { en: "the shopping", m: { en: "do", ru: "do (делать покупки)", uz: "do (xarid qilmoq)" } },
            { en: "a decision", m: { en: "make", ru: "make (принять решение)", uz: "make (qaror qabul qilmoq)" } },
          ],
          hint: { en: "Meals → have, photos → take, -ing jobs → do.", ru: "Еда → have, фото → take, дела на -ing → do.", uz: "Ovqat → have, surat → take, -ing ishlar → do." },
          why: { en: "take a photo · have breakfast · do the shopping · make a decision.", ru: "Правильные пары: take a photo · have breakfast · do the shopping · make a decision.", uz: "take a photo · have breakfast · do the shopping · make a decision." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-collocations-e4", kind: "fill",
          instr: { en: "Write make, do, have or take.", ru: "Впишите make, do, have или take.", uz: "make, do, have yoki take ni yozing." },
          prompt: "Excuse me, can you ___ a photo of us, please?",
          answer: ["take"],
          tr: { ru: "Извините, не могли бы вы нас сфотографировать?", uz: "Kechirasiz, bizni suratga olib bera olasizmi?" },
          hint: { en: "Not make! Photos go with another verb.", ru: "Не make! С фото другой глагол.", uz: "make emas! Surat boshqa fe’l bilan ishlatiladi." },
          why: { en: "take a photo — never “make a photo”.", ru: "take a photo — никогда не «make a photo».", uz: "take a photo — hech qachon “make a photo” emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-collocations-e5", kind: "fill",
          instr: { en: "Write make, do, have or take.", ru: "Впишите make, do, have или take.", uz: "make, do, have yoki take ni yozing." },
          prompt: "We need to ___ a decision about our holiday today.",
          answer: ["make"],
          tr: { ru: "Нам нужно сегодня принять решение насчёт отпуска.", uz: "Bugun ta’tilimiz haqida qaror qabul qilishimiz kerak." },
          hint: { en: "Think: you choose what to do.", ru: "Принять решение — по-английски с make или do?", uz: "Qaror qabul qilmoq — make bilanmi yoki do bilan?" },
          why: { en: "make a decision — you create a choice.", ru: "make a decision — принять решение.", uz: "make a decision — qaror qabul qilmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-collocations-e6", kind: "fill",
          instr: { en: "Write make, do, have or take.", ru: "Впишите make, do, have или take.", uz: "make, do, have yoki take ni yozing." },
          prompt: "On Saturdays my mum and I ___ the shopping at the bazaar.",
          answer: ["do"],
          tr: { ru: "По субботам мы с мамой ходим за покупками на базар.", uz: "Shanba kunlari oyim bilan bozorda xarid qilamiz." },
          hint: { en: "the + -ing word → ?", ru: "the + слово на -ing → ?", uz: "the + -ing so‘z → ?" },
          why: { en: "do the shopping — do + the + -ing.", ru: "do the shopping — схема do + the + слово на -ing.", uz: "do the shopping — do + the + -ing." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-collocations-e7", kind: "fix", instr: FIX,
          sentence: "I made my homework yesterday evening.", at: 1, answer: ["did"],
          hint: { en: "Homework is a task.", ru: "Домашнее задание — это работа.", uz: "Uy vazifasi — bu ish." },
          why: { en: "do homework → past: did. I did my homework yesterday evening.", ru: "do homework → в прошедшем: did. I did my homework yesterday evening.", uz: "do homework → o‘tgan zamonda: did. I did my homework yesterday evening." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-collocations-e8", kind: "fix", instr: FIX,
          sentence: "Last night our neighbours did a lot of noise.", at: 4, answer: ["made"],
          hint: { en: "Noise is something you create.", ru: "Шум — это то, что «создают».", uz: "Shovqin — yaratiladigan narsa." },
          why: { en: "make noise → past: made. Our neighbours made a lot of noise.", ru: "make noise → в прошедшем: made. Our neighbours made a lot of noise.", uz: "make noise → o‘tgan zamonda: made. Our neighbours made a lot of noise." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-collocations-e9", kind: "fix", instr: FIX,
          sentence: "I usually take breakfast at seven o'clock.", at: 2, answer: ["have", "eat"],
          hint: { en: "Which verb goes with meals?", ru: "Какой глагол используется с едой?", uz: "Ovqat bilan qaysi fe’l ishlatiladi?" },
          why: { en: "have breakfast — use have with meals.", ru: "have breakfast — с едой используется have.", uz: "have breakfast — ovqat bilan have ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-collocations-e10", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["We had fun at the party.", "She makes exercise every morning.", "He took the bus to work.", "I did a lot of friends at camp."], answer: [0, 2],
          hint: { en: "Check each verb + noun pair.", ru: "Проверьте каждую пару глагол + существительное.", uz: "Har bir fe’l + ot juftligini tekshiring." },
          why: {
            en: "have fun ✓, take the bus ✓. It should be does exercise and made friends.",
            ru: "have fun ✓, take the bus ✓. Нужно does exercise и made friends.",
            uz: "have fun ✓, take the bus ✓. To‘g‘risi: does exercise va made friends.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-collocations-e11", kind: "order", instr: ORDER_Q,
          words: ["How", "many", "photos", "did", "you", "take?"], extra: ["make"],
          tr: { ru: "Сколько фотографий ты сделал?", uz: "Nechta surat olding?" },
          hint: { en: "How many + noun + did + you + verb?", ru: "How many + существительное + did + you + глагол?", uz: "How many + ot + did + you + fe’l?" },
          why: { en: "How many photos did you take? — photos go with take, so make is extra.", ru: "How many photos did you take? — с фото используется take, поэтому make лишнее.", uz: "How many photos did you take? — surat take bilan ishlatiladi, shuning uchun make ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-collocations-e12", kind: "order", instr: ORDER_Q,
          words: ["Why", "did", "you", "make", "that", "decision?"], extra: ["do"],
          tr: { ru: "Почему ты принял это решение?", uz: "Nega bunday qaror qabul qilding?" },
          hint: { en: "Why + did + you + verb…? One verb is extra.", ru: "Why + did + you + глагол…? Один глагол лишний.", uz: "Why + did + you + fe’l…? Bitta fe’l ortiqcha." },
          why: { en: "Why did you make that decision? — decision goes with make.", ru: "Why did you make that decision? — decision сочетается с make.", uz: "Why did you make that decision? — decision make bilan ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-collocations-e13", kind: "mc", instr: CHOOSE,
          prompt: "I'm nervous because I'm ___ an important exam tomorrow. I hope I pass!",
          options: ["making", "taking", "passing"], answer: 1,
          wrong: {
            0: { en: "We don't make an exam (only teachers write exams).", ru: "Экзамен не make (его составляет учитель).", uz: "Imtihon make qilinmaydi (uni o‘qituvchi tuzadi)." },
            2: { en: "pass = get a good result. The speaker doesn't know the result yet: I hope I pass!", ru: "pass = сдать успешно. Говорящий ещё не знает результата: I hope I pass!", uz: "pass = muvaffaqiyatli o‘tmoq. Gapiruvchi hali natijani bilmaydi: I hope I pass!" },
          },
          hint: { en: "The exam is tomorrow: the speaker will sit it, the result is not known yet.", ru: "Нужно «сдавать» (процесс), а не «сдать» (результат).", uz: "“Topshirmoq” (jarayon) kerak, “o‘tmoq” (natija) emas." },
          why: { en: "take an exam = sit it; pass an exam = get a good result.", ru: "take an exam = сдавать экзамен; pass an exam = сдать его успешно.", uz: "take an exam = imtihon topshirmoq; pass an exam = imtihondan o‘tmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-collocations-e14", kind: "listen", instr: LISTEN,
          say: "Tomorrow I'm taking my driving test, so tonight I'm not going out. I'm going to have a shower, do some reading and go to bed early.",
          prompt: "What is the speaker doing tomorrow?",
          options: ["Taking a driving test", "Having a party", "Doing the shopping"], answer: 0,
          hint: { en: "Listen to the first sentence.", ru: "Слушайте первое предложение.", uz: "Birinchi gapga quloq soling." },
          why: { en: "“Tomorrow I'm taking my driving test.”", ru: "«Tomorrow I'm taking my driving test» — завтра экзамен по вождению.", uz: "“Tomorrow I'm taking my driving test” — ertaga haydovchilik imtihoni." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-collocations-e15", kind: "dict", instr: DICT,
          say: "Don't worry, everyone makes mistakes.",
          answer: ["Don't worry, everyone makes mistakes.", "Do not worry, everyone makes mistakes."],
          hint: { en: "Five words. everyone + makes.", ru: "Пять слов. everyone + makes.", uz: "Besh so‘z. everyone + makes." },
          why: { en: "Don't worry, everyone makes mistakes. — make a mistake, with -s after everyone.", ru: "Don't worry, everyone makes mistakes. — make a mistake, а после everyone глагол с -s.", uz: "Don't worry, everyone makes mistakes. — make a mistake, everyone dan keyin fe’lga -s qo‘shiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-collocations-e16", kind: "fill",
          instr: { en: "Write make, do, have or take.", ru: "Впишите make, do, have или take.", uz: "make, do, have yoki take ni yozing." },
          prompt: "Don't worry about the result. Just ___ your best!",
          answer: ["do"],
          tr: { ru: "Не переживай о результате. Просто постарайся изо всех сил!", uz: "Natija haqida qayg‘urma. Faqat qo‘lingdan kelganini qil!" },
          hint: { en: "A fixed pair: ___ your best.", ru: "Устойчивое сочетание: ___ your best.", uz: "Turg‘un birikma: ___ your best." },
          why: { en: "do your best = try as hard as you can.", ru: "do your best = постараться изо всех сил.", uz: "do your best = bor kuchi bilan harakat qilmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-collocations-e17", kind: "mc", instr: CHOOSE,
          prompt: "We ___ a great time in Tashkent last summer.",
          options: ["made", "did", "had"], answer: 2,
          wrong: {
            0: { en: "Not make: the pair is have a good/great time.", ru: "Не make: правильно — have a good/great time.", uz: "make emas: to‘g‘ri juftlik — have a good/great time." },
            1: { en: "Not do: the pair is have a good/great time.", ru: "Не do: правильно — have a good/great time.", uz: "do emas: to‘g‘ri juftlik — have a good/great time." },
          },
          hint: { en: "Same verb as have fun.", ru: "Тот же глагол, что в have fun.", uz: "have fun dagi fe’l." },
          why: { en: "have a great time = have fun → past: had.", ru: "have a great time = отлично провести время → в прошедшем: had.", uz: "have a great time = zo‘r vaqt o‘tkazmoq → o‘tgan zamonda: had." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Read Dilnoza's part aloud. Then answer Tom's questions about YOUR weekend with make, do, have and take.",
          ru: "Прочитайте вслух реплики Дильнозы. Затем ответьте на вопросы Тома о СВОИХ выходных, используя make, do, have и take.",
          uz: "Dilnozaning gaplarini ovoz chiqarib o‘qing. Keyin Tomning savollariga O‘ZINGIZNING dam olish kunlaringiz haqida make, do, have va take bilan javob bering.",
        },
        lines: [
          { who: "Tom", voice: "m", text: "What did you do on Saturday morning?", tr: { ru: "Что ты делала в субботу утром?", uz: "Shanba kuni ertalab nima qilding?" } },
          { who: "Dilnoza", voice: "f", text: "I had a big breakfast and then I did the housework.", tr: { ru: "Я плотно позавтракала, а потом занималась домашними делами.", uz: "To‘yib nonushta qildim, keyin uy ishlarini qildim." } },
          { who: "Tom", voice: "m", text: "And in the afternoon?", tr: { ru: "А днём?", uz: "Tushdan keyin-chi?" } },
          { who: "Dilnoza", voice: "f", text: "I took a bus to the park and took some photos.", tr: { ru: "Я поехала на автобусе в парк и сделала несколько фотографий.", uz: "Avtobusda bog‘ga bordim va bir nechta surat oldim." } },
          { who: "Tom", voice: "m", text: "Did you have fun?", tr: { ru: "Тебе было весело?", uz: "Maza qildingmi?" } },
          { who: "Dilnoza", voice: "f", text: "Yes! And I made a new friend there.", tr: { ru: "Да! И я там познакомилась с новой подругой.", uz: "Ha! U yerda yangi dugona ham orttirdim." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write about your last weekend. Use at least six collocations from the lesson: two with make or do, two with have, two with take.",
          ru: "Напишите о своих прошлых выходных. Используйте минимум шесть сочетаний из урока: два с make или do, два с have, два с take.",
          uz: "O‘tgan dam olish kunlaringiz haqida yozing. Darsdagi kamida oltita birikmadan foydalaning: ikkitasi make yoki do bilan, ikkitasi have bilan, ikkitasi take bilan.",
        },
        tips: [
          { en: "Use the past: made, did, had, took.", ru: "Используйте прошедшее время: made, did, had, took.", uz: "O‘tgan zamonni ishlating: made, did, had, took." },
          { en: "Check: photo → take, meals → have, homework → do.", ru: "Проверьте: фото → take, еда → have, уроки → do.", uz: "Tekshiring: surat → take, ovqat → have, uy vazifasi → do." },
        ],
        model: "Last Saturday I got up late and had breakfast with my family. After that I did the shopping with my dad at the bazaar. In the afternoon I took a bus to the city centre and met my friends. We took a lot of photos and had a lot of fun. On Sunday I did my homework and made a cake for my grandmother's birthday. I made one small mistake: I forgot the sugar!",
        modelTr: {
          ru: "В прошлую субботу я встал поздно и позавтракал с семьёй. После этого мы с папой ходили за покупками на базар. Днём я поехал на автобусе в центр города и встретился с друзьями. Мы сделали много фотографий и очень весело провели время. В воскресенье я сделал уроки и испёк торт на день рождения бабушки. Я сделал одну маленькую ошибку: забыл сахар!",
          uz: "O‘tgan shanba kuni kech turdim va oilam bilan nonushta qildim. Keyin dadam bilan bozorga xarid qilgani bordim. Tushdan keyin avtobusda shahar markaziga borib, do‘stlarim bilan uchrashdim. Ko‘p surat oldik va rosa maza qildik. Yakshanba kuni uy vazifamni bajardim va buvimning tug‘ilgan kuni uchun tort pishirdim. Bitta kichik xato qildim: shakarni unutib qo‘ydim!",
        },
      },
    ],
    quiz: [
      {
        id: "a2-collocations-q1", kind: "mc", instr: CHOOSE,
        prompt: "Every morning I ___ a shower before breakfast.",
        options: ["make", "do", "have"], answer: 2,
        hint: { en: "Same verb as have breakfast.", ru: "Тот же глагол, что в have breakfast.", uz: "have breakfast dagi fe’l." },
        why: { en: "have a shower (take a shower is also possible, but make and do are wrong).", ru: "have a shower (можно и take a shower, но make и do — ошибка).", uz: "have a shower (take a shower ham mumkin, lekin make va do xato)." },
      },
      {
        id: "a2-collocations-q2", kind: "fill",
        instr: { en: "Write make, do, have or take.", ru: "Впишите make, do, have или take.", uz: "make, do, have yoki take ni yozing." },
        prompt: "Please don't ___ noise. The baby is sleeping.",
        answer: ["make"],
        tr: { ru: "Пожалуйста, не шумите. Ребёнок спит.", uz: "Iltimos, shovqin qilmang. Chaqaloq uxlayapti." },
        hint: { en: "You create noise.", ru: "Шум «создают».", uz: "Shovqin yaratiladi." },
        why: { en: "make noise.", ru: "make noise — шуметь.", uz: "make noise — shovqin qilmoq." },
      },
      {
        id: "a2-collocations-q3", kind: "fix", instr: FIX,
        sentence: "Can you do a photo of me and my sister?", at: 2, answer: ["take"],
        hint: { en: "Photos go with one special verb.", ru: "С фото используется особый глагол.", uz: "Surat maxsus fe’l bilan ishlatiladi." },
        why: { en: "take a photo: Can you take a photo of me and my sister?", ru: "Фото — с take: Can you take a photo of me and my sister?", uz: "take a photo: Can you take a photo of me and my sister?" },
      },
      {
        id: "a2-collocations-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["I did a mistake in my test.", "I made a mistake in my test.", "I took a mistake in my test."], answer: 1,
        hint: { en: "A fixed pair with mistake.", ru: "Устойчивое сочетание с mistake.", uz: "mistake bilan turg‘un birikma." },
        why: { en: "make a mistake → I made a mistake.", ru: "Ошибку «делают» с make: I made a mistake.", uz: "make a mistake → I made a mistake." },
      },
      {
        id: "a2-collocations-q5", kind: "match",
        instr: { en: "Match each word with its verb.", ru: "Соедините каждое слово с его глаголом.", uz: "Har bir so‘zni o‘z fe’li bilan moslang." },
        pairs: [
          { en: "homework", m: { en: "do", ru: "do (делать уроки)", uz: "do (uy vazifasini bajarmoq)" } },
          { en: "a bus", m: { en: "take", ru: "take (поехать на автобусе)", uz: "take (avtobusda bormoq)" } },
          { en: "fun", m: { en: "have", ru: "have (веселиться)", uz: "have (maza qilmoq)" } },
          { en: "friends", m: { en: "make", ru: "make (подружиться)", uz: "make (do‘st orttirmoq)" } },
        ],
        hint: { en: "Think of the four pages in your notebook.", ru: "Вспомните четыре страницы в тетради.", uz: "Daftardagi to‘rtta sahifani eslang." },
        why: { en: "do homework · take a bus · have fun · make friends.", ru: "Правильные пары: do homework · take a bus · have fun · make friends.", uz: "do homework · take a bus · have fun · make friends." },
      },
    ],
  },
  {
    id: "a2-adverbs", level: "a2", unit: "a2-u16", title: "Adverbs of manner",
    mins: 20, skills: ["grammar", "vocabulary", "listening"],
    goal: {
      en: "You will be able to say HOW people do things (slowly, carefully, well, hard), spell adverbs correctly and put them in the right place: She speaks English well.",
      ru: "Вы научитесь говорить, КАК люди что-то делают (slowly, carefully, well, hard), правильно писать наречия и ставить их на нужное место: She speaks English well.",
      uz: "Siz odamlar biror ishni QANDAY qilishini ayta olasiz (slowly, carefully, well, hard), ravishlarni to‘g‘ri yoza olasiz va ularni to‘g‘ri joyga qo‘ya olasiz: She speaks English well.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Adjective or adverb? careful → carefully", ru: "Прилагательное или наречие? careful → carefully", uz: "Sifat yoki ravish? careful → carefully" },
        body: {
          en: "An adjective describes a noun: a careful driver, a slow train. An adverb of manner describes a verb, it answers the question How?: He drives carefully. The train moves slowly. Most adverbs are adjective + -ly. Watch the spelling: a consonant + y becomes -ily (easy → easily), -le becomes -ly (gentle → gently), -ic becomes -ically (automatic → automatically), and -ful just adds -ly, so you write two l's (careful → carefully).",
          ru: "Прилагательное описывает существительное: a careful driver (аккуратный водитель), a slow train (медленный поезд). Наречие образа действия описывает глагол и отвечает на вопрос «как?»: He drives carefully (он водит аккуратно). The train moves slowly. Большинство наречий = прилагательное + -ly. Следите за написанием: согласная + y → -ily (easy → easily), -le → -ly (gentle → gently), -ic → -ically (automatic → automatically), а к -ful просто добавляется -ly, поэтому пишется две l (careful → carefully).",
          uz: "Sifat otni tasvirlaydi: a careful driver (ehtiyotkor haydovchi), a slow train (sekin poyezd). Holat ravishi fe’lni tasvirlaydi va “qanday?” savoliga javob beradi: He drives carefully (u ehtiyotkorlik bilan haydaydi). The train moves slowly. Ko‘pchilik ravishlar = sifat + -ly. Imloga e’tibor bering: undosh + y → -ily (easy → easily), -le → -ly (gentle → gently), -ic → -ically (automatic → automatically), -ful ga esa shunchaki -ly qo‘shiladi, shuning uchun ikkita l yoziladi (careful → carefully).",
        },
        rules: [
          { en: "adjective + noun: a quick answer · verb + adverb: answer quickly.", ru: "прилагательное + существительное: a quick answer · глагол + наречие: answer quickly.", uz: "sifat + ot: a quick answer · fe’l + ravish: answer quickly." },
          { en: "+ly: slow → slowly, bad → badly, quiet → quietly, careful → carefully.", ru: "Добавляем -ly: slow → slowly, bad → badly, quiet → quietly, careful → carefully.", uz: "+ly: slow → slowly, bad → badly, quiet → quietly, careful → carefully." },
          { en: "consonant + y → -ily: easy → easily, happy → happily, angry → angrily.", ru: "согласная + y → -ily: easy → easily, happy → happily, angry → angrily.", uz: "undosh + y → -ily: easy → easily, happy → happily, angry → angrily." },
          { en: "-le → -ly: gentle → gently, terrible → terribly · -ic → -ically: automatic → automatically.", ru: "-le → -ly: gentle → gently, terrible → terribly · -ic → -ically: automatic → automatically (с добавлением -ally).", uz: "-le → -ly: gentle → gently, terrible → terribly · -ic → -ically: automatic → automatically." },
        ],
        pattern: "adjective + -ly = adverb · easy → easily · gentle → gently · automatic → automatically",
      },
      {
        t: "explain",
        head: { en: "Irregular adverbs: well, hard, fast, late", ru: "Неправильные наречия: well, hard, fast, late", uz: "Noto‘g‘ri ravishlar: well, hard, fast, late" },
        body: {
          en: "Some adverbs are irregular. The adverb of good is well: She is a good singer → She sings well. Fast, hard, late and early do not change: He is a fast runner → He runs fast. There is no “fastly” or “goodly”. Be careful: hardly is a different word! It means almost not: I hardly slept = I slept very little. Also, some words that end in -ly are adjectives, not adverbs: friendly, lovely, lonely. You can't say “He smiled friendly”; say He smiled in a friendly way.",
          ru: "Некоторые наречия неправильные. Наречие от good — well: She is a good singer (она хорошая певица) → She sings well (она хорошо поёт). Fast, hard, late и early не меняются: He is a fast runner → He runs fast. Слов «fastly» и «goodly» не существует. Осторожно: hardly — это другое слово! Оно значит «едва, почти не»: I hardly slept = я почти не спал. Также некоторые слова на -ly — прилагательные, а не наречия: friendly (дружелюбный), lovely, lonely. Нельзя сказать «He smiled friendly», нужно He smiled in a friendly way.",
          uz: "Ba’zi ravishlar noto‘g‘ri yasaladi. good ning ravishi — well: She is a good singer (u yaxshi qo‘shiqchi) → She sings well (u yaxshi kuylaydi). Fast, hard, late va early o‘zgarmaydi: He is a fast runner → He runs fast. “fastly” yoki “goodly” degan so‘z yo‘q. Ehtiyot bo‘ling: hardly — boshqa so‘z! U “deyarli … emas” degani: I hardly slept = men deyarli uxlamadim. Yana: -ly bilan tugaydigan ba’zi so‘zlar ravish emas, sifat: friendly (do‘stona), lovely, lonely. “He smiled friendly” deb bo‘lmaydi, He smiled in a friendly way deyiladi.",
        },
        rules: [
          { en: "good → well: You speak English well. (NOT good)", ru: "good → well: You speak English well. (НЕ good)", uz: "good → well: You speak English well. (good — XATO)" },
          { en: "fast → fast · hard → hard · late → late · early → early (no -ly).", ru: "fast → fast · hard → hard · late → late · early → early (без -ly).", uz: "fast → fast · hard → hard · late → late · early → early (-ly siz)." },
          { en: "hard = with a lot of effort · hardly = almost not: I work hard. / I hardly know him.", ru: "hard = усердно · hardly = почти не: I work hard. / I hardly know him.", uz: "hard = astoydil · hardly = deyarli … emas: I work hard. / I hardly know him." },
        ],
        pattern: "good → well · fast → fast · hard → hard ≠ hardly (almost not)",
      },
      {
        t: "explain",
        head: { en: "Where does the adverb go? And when NOT to use it", ru: "Куда ставить наречие? И когда оно НЕ нужно", uz: "Ravish qayerga qo‘yiladi? Va qachon u kerak EMAS" },
        body: {
          en: "An adverb of manner usually goes AFTER the verb, or after the object if there is one: She sings beautifully. She speaks English well. Never put it between the verb and its object: NOT “She speaks well English”. In Russian and Uzbek the word order is free, so this is a common mistake. After be, look, feel, sound, taste and smell, use an ADJECTIVE, not an adverb, because they describe the person or thing: You look tired. The soup tastes delicious. I feel good.",
          ru: "Наречие образа действия обычно стоит ПОСЛЕ глагола, а если есть дополнение — после дополнения: She sings beautifully. She speaks English well. Никогда не ставьте его между глаголом и дополнением: НЕ «She speaks well English». В русском порядок слов свободный («хорошо говорит по-английски»), поэтому эта ошибка очень частая. После be, look, feel, sound, taste и smell используется ПРИЛАГАТЕЛЬНОЕ, а не наречие, потому что оно описывает человека или предмет: You look tired (ты выглядишь усталым). The soup tastes delicious. I feel good.",
          uz: "Holat ravishi odatda fe’ldan KEYIN, to‘ldiruvchi bo‘lsa — to‘ldiruvchidan keyin keladi: She sings beautifully. She speaks English well. Uni hech qachon fe’l va to‘ldiruvchi orasiga qo‘ymang: “She speaks well English” — XATO. O‘zbek tilida ravish fe’ldan oldin keladi (“inglizchani yaxshi gapiradi”), shuning uchun bu xato juda ko‘p uchraydi. be, look, feel, sound, taste va smell dan keyin ravish emas, SIFAT ishlatiladi, chunki u odam yoki narsani tasvirlaydi: You look tired (charchagan ko‘rinasan). The soup tastes delicious. I feel good.",
        },
        rules: [
          { en: "verb + object + adverb: He plays the piano beautifully.", ru: "глагол + дополнение + наречие: He plays the piano beautifully.", uz: "fe’l + to‘ldiruvchi + ravish: He plays the piano beautifully." },
          { en: "NOT verb + adverb + object: She speaks well English ✗", ru: "НЕ глагол + наречие + дополнение: She speaks well English ✗", uz: "fe’l + ravish + to‘ldiruvchi EMAS: She speaks well English ✗" },
          { en: "be / look / feel / sound / taste / smell + adjective: You look happy.", ru: "be / look / feel / sound / taste / smell + прилагательное: You look happy.", uz: "be / look / feel / sound / taste / smell + sifat: You look happy." },
        ],
        pattern: "verb (+ object) + adverb · look / feel / taste + adjective",
      },
      {
        t: "examples",
        items: [
          { en: "Please drive carefully because the road is wet.", tr: { ru: "Пожалуйста, веди машину аккуратно: дорога мокрая.", uz: "Iltimos, ehtiyot bo‘lib hayda, chunki yo‘l ho‘l." }, hl: "carefully" },
          { en: "My grandmother walks very slowly.", tr: { ru: "Моя бабушка ходит очень медленно.", uz: "Buvim juda sekin yuradi." }, hl: "slowly" },
          {
            en: "Madina speaks English very well.", tr: { ru: "Мадина очень хорошо говорит по-английски.", uz: "Madina inglizcha juda yaxshi gapiradi." }, hl: "English very well",
            note: { en: "good → well, and it comes after the object (English).", ru: "good → well, и наречие стоит после дополнения (English).", uz: "good → well, va ravish to‘ldiruvchidan (English) keyin keladi." },
          },
          { en: "Timur works hard because he wants to study in London.", tr: { ru: "Тимур усердно работает, потому что хочет учиться в Лондоне.", uz: "Temur astoydil ishlaydi, chunki Londonda o‘qishni xohlaydi." }, hl: "works hard" },
          {
            en: "I can hardly hear you because the music is too loud.", tr: { ru: "Я тебя почти не слышу, музыка слишком громкая.", uz: "Seni deyarli eshitmayapman, musiqa juda baland." }, hl: "hardly",
            note: { en: "hardly = almost not. It goes before the main verb.", ru: "hardly = почти не. Стоит перед основным глаголом.", uz: "hardly = deyarli … emas. Asosiy fe’ldan oldin keladi." },
          },
          { en: "The children played happily in the garden.", tr: { ru: "Дети радостно играли в саду.", uz: "Bolalar bog‘da xursand o‘ynashdi." }, hl: "happily" },
          { en: "Aziz answered all the questions easily.", tr: { ru: "Азиз легко ответил на все вопросы.", uz: "Aziz barcha savollarga osongina javob berdi." }, hl: "easily" },
          { en: "Our train arrived late again.", tr: { ru: "Наш поезд опять пришёл с опозданием.", uz: "Poyezdimiz yana kechikib keldi." }, hl: "late" },
          { en: "She closed the door quietly and went to bed.", tr: { ru: "Она тихо закрыла дверь и пошла спать.", uz: "U eshikni sekin yopdi va uxlagani ketdi." }, hl: "quietly" },
          { en: "The lights turn off automatically at midnight.", tr: { ru: "Свет автоматически выключается в полночь.", uz: "Chiroqlar yarim tunda avtomatik ravishda o‘chadi." }, hl: "automatically" },
          {
            en: "You look tired. Are you OK?", tr: { ru: "Ты выглядишь усталым. Ты в порядке?", uz: "Charchagan ko‘rinasan. Yaxshimisan?" }, hl: "look tired",
            note: { en: "After look we use an adjective (tired), not an adverb.", ru: "После look — прилагательное (tired), а не наречие.", uz: "look dan keyin ravish emas, sifat (tired) keladi." },
          },
          { en: "Our team played badly and lost the match.", tr: { ru: "Наша команда сыграла плохо и проиграла матч.", uz: "Jamoamiz yomon o‘ynadi va o‘yinda yutqazdi." }, hl: "badly" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "quickly", ipa: "/ˈkwɪk.li/", pos: "adverb", def: { en: "at a high speed, in a short time", ru: "быстро, за короткое время", uz: "tez, qisqa vaqtda" }, tr: { ru: "быстро", uz: "tez" }, ex: "She finished her lunch quickly.", exTr: { ru: "Она быстро доела обед.", uz: "U tushligini tez yeb bo‘ldi." } },
          { w: "slowly", ipa: "/ˈsləʊ.li/", pos: "adverb", def: { en: "not quickly", ru: "не быстро", uz: "tez emas" }, tr: { ru: "медленно", uz: "sekin" }, ex: "Can you speak more slowly, please?", exTr: { ru: "Не могли бы вы говорить медленнее?", uz: "Iltimos, sekinroq gapira olasizmi?" } },
          { w: "carefully", ipa: "/ˈkeə.fəl.i/", pos: "adverb", def: { en: "with attention, so you don't make mistakes", ru: "внимательно, чтобы не ошибиться", uz: "xato qilmaslik uchun diqqat bilan" }, tr: { ru: "осторожно, внимательно", uz: "ehtiyotkorlik bilan" }, ex: "Read the question carefully.", exTr: { ru: "Внимательно прочитай вопрос.", uz: "Savolni diqqat bilan o‘qi." } },
          { w: "quietly", ipa: "/ˈkwaɪ.ət.li/", pos: "adverb", def: { en: "making very little noise", ru: "почти без шума", uz: "deyarli shovqinsiz" }, tr: { ru: "тихо", uz: "sekin, ovozsiz" }, ex: "Please talk quietly in the library.", exTr: { ru: "Пожалуйста, разговаривайте в библиотеке тихо.", uz: "Iltimos, kutubxonada sekin gapiring." } },
          { w: "loudly", ipa: "/ˈlaʊd.li/", pos: "adverb", def: { en: "making a lot of noise", ru: "с большим шумом", uz: "baland ovozda" }, tr: { ru: "громко", uz: "baland ovozda" }, ex: "My neighbour sings loudly in the shower.", exTr: { ru: "Мой сосед громко поёт в душе.", uz: "Qo‘shnim dushda baland ovozda kuylaydi." } },
          { w: "easily", ipa: "/ˈiː.zɪ.li/", pos: "adverb", def: { en: "without problems", ru: "без проблем", uz: "muammosiz" }, tr: { ru: "легко", uz: "osongina" }, ex: "You can easily walk there in ten minutes.", exTr: { ru: "Туда легко дойти пешком за десять минут.", uz: "U yerga o‘n daqiqada bemalol piyoda borish mumkin." } },
          { w: "well", ipa: "/wel/", pos: "adverb", def: { en: "in a good way (the adverb of good)", ru: "хорошо (наречие от good)", uz: "yaxshi (good ning ravishi)" }, tr: { ru: "хорошо", uz: "yaxshi" }, ex: "Dilnoza cooks really well.", exTr: { ru: "Дильноза очень хорошо готовит.", uz: "Dilnoza juda yaxshi ovqat pishiradi." } },
          { w: "badly", ipa: "/ˈbæd.li/", pos: "adverb", def: { en: "in a bad way, not well", ru: "плохо", uz: "yomon" }, tr: { ru: "плохо", uz: "yomon" }, ex: "I slept badly because of the noise.", exTr: { ru: "Я плохо спал из-за шума.", uz: "Shovqin tufayli yomon uxladim." } },
          { w: "hard", ipa: "/hɑːd/", pos: "adverb", def: { en: "with a lot of effort", ru: "с большим усилием", uz: "katta kuch bilan" }, tr: { ru: "усердно, упорно", uz: "astoydil, qattiq" }, ex: "They trained hard for the match.", exTr: { ru: "Они усердно тренировались перед матчем.", uz: "Ular o‘yinga astoydil tayyorlanishdi." } },
          { w: "hardly", ipa: "/ˈhɑːd.li/", pos: "adverb", def: { en: "almost not", ru: "почти не, едва", uz: "deyarli … emas" }, tr: { ru: "едва, почти не", uz: "deyarli … emas" }, ex: "I hardly know my new neighbours.", exTr: { ru: "Я почти не знаю своих новых соседей.", uz: "Yangi qo‘shnilarimni deyarli tanimayman." } },
          { w: "fast", ipa: "/fɑːst/", pos: "adverb", def: { en: "quickly (no -ly!)", ru: "быстро (без -ly!)", uz: "tez (-ly siz!)" }, tr: { ru: "быстро", uz: "tez" }, ex: "Don't drive so fast!", exTr: { ru: "Не езди так быстро!", uz: "Bunchalik tez haydama!" } },
          { w: "politely", ipa: "/pəˈlaɪt.li/", pos: "adverb", def: { en: "in a kind and correct way", ru: "вежливо и правильно", uz: "odob bilan" }, tr: { ru: "вежливо", uz: "xushmuomalalik bilan" }, ex: "He asked politely for the bill.", exTr: { ru: "Он вежливо попросил счёт.", uz: "U xushmuomalalik bilan hisobni so‘radi." } },
          { w: "clearly", ipa: "/ˈklɪə.li/", pos: "adverb", def: { en: "in a way that is easy to see, hear or understand", ru: "так, чтобы было легко видеть, слышать или понимать", uz: "ko‘rish, eshitish yoki tushunish oson bo‘ladigan tarzda" }, tr: { ru: "ясно, чётко", uz: "aniq, tushunarli" }, ex: "Our teacher explains grammar very clearly.", exTr: { ru: "Наш учитель очень понятно объясняет грамматику.", uz: "O‘qituvchimiz grammatikani juda tushunarli tushuntiradi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "Good morning, Aziz. Ready for your second driving lesson?", tr: { ru: "Доброе утро, Азиз. Готов ко второму уроку вождения?", uz: "Xayrli tong, Aziz. Ikkinchi haydash darsiga tayyormisiz?" } },
          { who: "Aziz", voice: "m", text: "I think so, but I'm nervous. I drove really badly last time.", tr: { ru: "Думаю, да, но я волнуюсь. В прошлый раз я ехал очень плохо.", uz: "Shunday deb o‘ylayman, lekin hayajondaman. O‘tgan safar juda yomon haydadim." } },
          { who: "Olga", voice: "f", text: "Don't worry, you did quite well. Start the car slowly and carefully.", tr: { ru: "Не волнуйся, у тебя неплохо получилось. Трогайся медленно и аккуратно.", uz: "Xavotir olmang, ancha yaxshi haydadingiz. Mashinani sekin va ehtiyotkorlik bilan yurgizing." } },
          { who: "Aziz", voice: "m", text: "Like this?", tr: { ru: "Вот так?", uz: "Mana shundaymi?" } },
          { who: "Olga", voice: "f", text: "Perfect. Now turn left. Gently! Not so fast!", tr: { ru: "Отлично. Теперь поверни налево. Плавно! Не так быстро!", uz: "Zo‘r. Endi chapga buriling. Muloyimroq! Bunchalik tez emas!" } },
          { who: "Aziz", voice: "m", text: "Sorry! I can hardly see the corner from here.", tr: { ru: "Простите! Отсюда я почти не вижу поворот.", uz: "Kechirasiz! Bu yerdan burilishni deyarli ko‘rmayapman." } },
          { who: "Olga", voice: "f", text: "That's why we drive slowly near corners. Good, you're learning fast.", tr: { ru: "Вот поэтому у поворотов едут медленно. Хорошо, ты быстро учишься.", uz: "Shuning uchun burilishlar yonida sekin haydaymiz. Yaxshi, tez o‘rganyapsiz." } },
          { who: "Aziz", voice: "m", text: "Thanks! I'm practising hard because I want to take my test in June.", tr: { ru: "Спасибо! Я усердно тренируюсь, потому что хочу сдать экзамен в июне.", uz: "Rahmat! Astoydil mashq qilyapman, chunki iyunda imtihon topshirmoqchiman." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "She speaks well English.", right: "She speaks English well.",
            why: { en: "The adverb goes after the object, not between the verb and the object.", ru: "Наречие стоит после дополнения, а не между глаголом и дополнением.", uz: "Ravish fe’l va to‘ldiruvchi orasida emas, to‘ldiruvchidan keyin keladi." },
          },
          {
            wrong: "He drives very careful.", right: "He drives very carefully.",
            why: { en: "drives is a verb, so we need the adverb carefully.", ru: "drives — глагол, поэтому нужно наречие carefully.", uz: "drives — fe’l, shuning uchun carefully ravishi kerak." },
          },
          {
            wrong: "You play football very good.", right: "You play football very well.",
            why: { en: "good is an adjective. The adverb is well.", ru: "good — прилагательное. Наречие — well.", uz: "good — sifat. Ravish — well." },
          },
          {
            wrong: "I worked hardly all week.", right: "I worked hard all week.",
            why: { en: "hardly means almost not. With a lot of effort = hard.", ru: "hardly значит «почти не». «Усердно» = hard.", uz: "hardly — “deyarli … emas”. “Astoydil” = hard." },
          },
          {
            wrong: "He runs very fastly.", right: "He runs very fast.",
            why: { en: "fast is already an adverb. There is no word “fastly”.", ru: "fast уже наречие. Слова «fastly» не существует.", uz: "fast o‘zi ravish. “fastly” degan so‘z yo‘q." },
          },
          {
            wrong: "This soup tastes deliciously.", right: "This soup tastes delicious.",
            why: { en: "After taste, look, feel, smell and sound, use an adjective.", ru: "После taste, look, feel, smell и sound нужно прилагательное.", uz: "taste, look, feel, smell va sound dan keyin sifat ishlatiladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-adverbs-e1", kind: "mc", instr: CHOOSE,
          prompt: "Please speak ___. The baby is sleeping.",
          options: ["quiet", "quietly"], answer: 1,
          wrong: {
            0: { en: "speak is a verb, so we need an adverb.", ru: "speak — глагол, нужно наречие.", uz: "speak — fe’l, ravish kerak." },
          },
          hint: { en: "How should you speak? → adverb.", ru: "Как нужно говорить? → наречие.", uz: "Qanday gapirish kerak? → ravish." },
          why: { en: "Verb + adverb: speak quietly.", ru: "Глагол + наречие: speak quietly.", uz: "Fe’l + ravish: speak quietly." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-adverbs-e2", kind: "fill",
          instr: { en: "Write the adverb of the word in brackets.", ru: "Напишите наречие от слова в скобках.", uz: "Qavs ichidagi so‘zdan ravish yasang." },
          prompt: "This exercise is easy. I can do it ___ (easy).",
          answer: ["easily"],
          tr: { ru: "Это упражнение лёгкое. Я легко его сделаю.", uz: "Bu mashq oson. Uni osongina bajara olaman." },
          hint: { en: "consonant + y → -ily.", ru: "согласная + y → -ily.", uz: "undosh + y → -ily." },
          why: { en: "easy → easily (y changes to i).", ru: "easy → easily (y меняется на i).", uz: "easy → easily (y i ga o‘zgaradi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-adverbs-e3", kind: "fill",
          instr: { en: "Write the adverb of the word in brackets.", ru: "Напишите наречие от слова в скобках.", uz: "Qavs ichidagi so‘zdan ravish yasang." },
          prompt: "Our teacher explains everything very ___ (clear).",
          answer: ["clearly"],
          tr: { ru: "Наш учитель всё очень понятно объясняет.", uz: "O‘qituvchimiz hamma narsani juda tushunarli tushuntiradi." },
          hint: { en: "Just add -ly.", ru: "Просто добавьте -ly.", uz: "Shunchaki -ly qo‘shing." },
          why: { en: "clear → clearly.", ru: "clear → clearly (ясно, понятно).", uz: "clear → clearly (aniq, tushunarli)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-adverbs-e4", kind: "fill",
          instr: { en: "Write the adverb of the word in brackets.", ru: "Напишите наречие от слова в скобках.", uz: "Qavs ichidagi so‘zdan ravish yasang." },
          prompt: "The doors open ___ (automatic) when you come near.",
          answer: ["automatically"],
          tr: { ru: "Двери открываются автоматически, когда вы подходите.", uz: "Yaqinlashsangiz, eshiklar avtomatik ravishda ochiladi." },
          hint: { en: "-ic → -ically.", ru: "-ic → -ically.", uz: "-ic → -ically." },
          why: { en: "automatic → automatically (add -ally, not just -ly).", ru: "automatic → automatically (добавляем -ally, а не просто -ly).", uz: "automatic → automatically (faqat -ly emas, -ally qo‘shiladi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-adverbs-e5", kind: "fill",
          instr: { en: "Write the adverb of the word in brackets.", ru: "Напишите наречие от слова в скобках.", uz: "Qavs ichidagi so‘zdan ravish yasang." },
          prompt: "Hold the baby ___ (gentle), please.",
          answer: ["gently"],
          tr: { ru: "Держи малыша бережно, пожалуйста.", uz: "Chaqaloqni ehtiyotlab ushla, iltimos." },
          hint: { en: "-le → -ly.", ru: "-le → -ly.", uz: "-le → -ly." },
          why: { en: "gentle → gently (the e goes, then add y).", ru: "gentle → gently (e убирается, добавляется y).", uz: "gentle → gently (e tushib qoladi, y qo‘shiladi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-adverbs-e6", kind: "match",
          instr: { en: "Match the adjective with its adverb.", ru: "Соедините прилагательное с его наречием.", uz: "Sifatni uning ravishi bilan moslang." },
          pairs: [
            { en: "good", m: { en: "well", ru: "well (хорошо)", uz: "well (yaxshi)" } },
            { en: "fast", m: { en: "fast", ru: "fast (быстро)", uz: "fast (tez)" } },
            { en: "happy", m: { en: "happily", ru: "happily (радостно)", uz: "happily (xursand)" } },
            { en: "careful", m: { en: "carefully", ru: "carefully (осторожно)", uz: "carefully (ehtiyotkorlik bilan)" } },
            { en: "terrible", m: { en: "terribly", ru: "terribly (ужасно)", uz: "terribly (dahshatli)" } },
          ],
          hint: { en: "Two of them are irregular.", ru: "Два из них — неправильные.", uz: "Ulardan ikkitasi noto‘g‘ri yasaladi." },
          why: { en: "good → well, fast → fast (irregular); happy → happily, careful → carefully, terrible → terribly.", ru: "good → well, fast → fast (неправильные); happy → happily, careful → carefully, terrible → terribly.", uz: "good → well, fast → fast (noto‘g‘ri); happy → happily, careful → carefully, terrible → terribly." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-adverbs-e7", kind: "mc", instr: CHOOSE,
          prompt: "Dilnoza is a ___ singer. She sings very ___.",
          options: ["good · well", "well · good", "good · good"], answer: 0,
          wrong: {
            1: { en: "Before a noun (singer) we need an adjective; after a verb (sings) an adverb.", ru: "Перед существительным (singer) нужно прилагательное, после глагола (sings) — наречие.", uz: "Ot (singer) oldidan sifat, fe’l (sings) dan keyin ravish kerak." },
            2: { en: "sings is a verb, so the second word must be the adverb well.", ru: "sings — глагол, поэтому второе слово — наречие well.", uz: "sings — fe’l, shuning uchun ikkinchi so‘z well ravishi bo‘lishi kerak." },
          },
          hint: { en: "a ___ singer (noun) · sings ___ (verb).", ru: "a ___ singer (существительное) · sings ___ (глагол).", uz: "a ___ singer (ot) · sings ___ (fe’l)." },
          why: { en: "a good singer (adjective + noun) · sings well (verb + adverb).", ru: "a good singer (прилагательное + существительное) · sings well (глагол + наречие).", uz: "a good singer (sifat + ot) · sings well (fe’l + ravish)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-adverbs-e8", kind: "mc", instr: CHOOSE,
          prompt: "I was so tired that I could ___ open my eyes.",
          options: ["hard", "hardly"], answer: 1,
          wrong: {
            0: { en: "hard = with a lot of effort. Here the meaning is almost not.", ru: "hard = усердно. Здесь смысл «едва, почти не».", uz: "hard = astoydil. Bu yerda ma’no “zo‘rg‘a, deyarli … emas”." },
          },
          hint: { en: "The meaning is “almost could not”.", ru: "Смысл: «едва мог».", uz: "Ma’nosi: “zo‘rg‘a”." },
          why: { en: "hardly = almost not: I could hardly open my eyes.", ru: "hardly = едва, почти не: I could hardly open my eyes.", uz: "hardly = zo‘rg‘a, deyarli … emas: I could hardly open my eyes." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-adverbs-e9", kind: "fix", instr: FIX,
          sentence: "He drives very careful in the city.", at: 3, answer: ["carefully"],
          hint: { en: "drives is a verb.", ru: "drives — глагол.", uz: "drives — fe’l." },
          why: { en: "Verb + adverb: He drives very carefully.", ru: "Глагол + наречие: He drives very carefully.", uz: "Fe’l + ravish: He drives very carefully." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-adverbs-e10", kind: "fix", instr: FIX,
          sentence: "You speak English very good for a beginner.", at: 4, answer: ["well"],
          hint: { en: "What is the adverb of good?", ru: "Какое наречие у good?", uz: "good ning ravishi qanday?" },
          why: { en: "good → well: You speak English very well.", ru: "Наречие от good — well: You speak English very well.", uz: "good → well: You speak English very well." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-adverbs-e11", kind: "fix", instr: FIX,
          sentence: "My brother runs fastly every morning.", at: 3, answer: ["fast"],
          hint: { en: "This adverb doesn't take -ly.", ru: "Это наречие не получает -ly.", uz: "Bu ravish -ly olmaydi." },
          why: { en: "fast is irregular: He runs fast. “fastly” doesn't exist.", ru: "fast — неправильное наречие: He runs fast. «fastly» не существует.", uz: "fast — noto‘g‘ri ravish: He runs fast. “fastly” degan so‘z yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-adverbs-e12", kind: "order", instr: ORDER,
          words: ["She", "speaks", "English", "very", "well."],
          tr: { ru: "Она очень хорошо говорит по-английски.", uz: "U inglizcha juda yaxshi gapiradi." },
          hint: { en: "verb + object + adverb.", ru: "глагол + дополнение + наречие.", uz: "fe’l + to‘ldiruvchi + ravish." },
          why: { en: "She speaks English very well. — the adverb comes after the object.", ru: "She speaks English very well. — наречие стоит после дополнения.", uz: "She speaks English very well. — ravish to‘ldiruvchidan keyin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-adverbs-e13", kind: "order", instr: ORDER_Q,
          words: ["Why", "are", "you", "driving", "so", "slowly?"], extra: ["slow"],
          tr: { ru: "Почему ты едешь так медленно?", uz: "Nega bunchalik sekin haydayapsan?" },
          hint: { en: "driving is a verb, so choose the adverb.", ru: "driving — глагол, выберите наречие.", uz: "driving — fe’l, ravishni tanlang." },
          why: { en: "Why are you driving so slowly? — slow is an adjective, so it is extra.", ru: "Why are you driving so slowly? — slow — прилагательное, оно лишнее.", uz: "Why are you driving so slowly? — slow sifat, u ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-adverbs-e14", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["You look tired today.", "Please close the door quietly.", "He plays the piano beautiful.", "She speaks well Russian."], answer: [0, 1],
          hint: { en: "Check the word type and the word order.", ru: "Проверьте часть речи и порядок слов.", uz: "So‘z turkumi va so‘z tartibini tekshiring." },
          why: {
            en: "look + adjective ✓ (tired); close the door quietly ✓. It should be plays the piano beautifully and speaks Russian well.",
            ru: "look + прилагательное ✓ (tired); close the door quietly ✓. Нужно plays the piano beautifully и speaks Russian well.",
            uz: "look + sifat ✓ (tired); close the door quietly ✓. To‘g‘risi: plays the piano beautifully va speaks Russian well.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-adverbs-e15", kind: "listen", instr: LISTEN,
          say: "My brother Timur is a very fast runner, but he swims really badly. My sister Lola swims beautifully, but she runs slowly.",
          prompt: "Who swims well?",
          options: ["Timur", "Lola", "Both of them"], answer: 1,
          wrong: {
            0: { en: "Timur runs fast, but he swims badly.", ru: "Тимур быстро бегает, но плавает плохо.", uz: "Temur tez yuguradi, lekin yomon suzadi." },
            2: { en: "Only one of them swims well.", ru: "Хорошо плавает только один из них.", uz: "Ulardan faqat bittasi yaxshi suzadi." },
          },
          hint: { en: "Listen for “swims beautifully”.", ru: "Слушайте “swims beautifully”.", uz: "“swims beautifully” ga quloq soling." },
          why: { en: "“My sister Lola swims beautifully.” Timur swims badly.", ru: "«My sister Lola swims beautifully» — Лола плавает прекрасно, а Тимур — плохо.", uz: "“My sister Lola swims beautifully” — Lola chiroyli suzadi, Temur esa yomon." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-adverbs-e16", kind: "dict", instr: DICT,
          say: "Please read the instructions carefully.",
          answer: ["Please read the instructions carefully."],
          hint: { en: "Five words. The adverb is at the end.", ru: "Пять слов. Наречие в конце.", uz: "Besh so‘z. Ravish oxirida." },
          why: { en: "Please read the instructions carefully. — careful + ly, double l.", ru: "Please read the instructions carefully. — careful + ly, две буквы l.", uz: "Please read the instructions carefully. — careful + ly, ikkita l." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-adverbs-e17", kind: "mc", instr: CHOOSE,
          prompt: "Mmm! This plov smells ___.",
          options: ["wonderful", "wonderfully"], answer: 0,
          wrong: {
            1: { en: "After smell (and look, taste, feel) we use an adjective.", ru: "После smell (а также look, taste, feel) нужно прилагательное.", uz: "smell (shuningdek look, taste, feel) dan keyin sifat ishlatiladi." },
          },
          hint: { en: "smell describes the plov itself.", ru: "smell описывает сам плов.", uz: "smell palovning o‘zini tasvirlaydi." },
          why: { en: "smell + adjective: This plov smells wonderful.", ru: "smell + прилагательное: This plov smells wonderful.", uz: "smell + sifat: This plov smells wonderful." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then say how YOU do these things: I drive / cook / sing / speak English…",
          ru: "Послушайте и повторите. Затем скажите, как ВЫ это делаете: I drive / cook / sing / speak English…",
          uz: "Tinglang va takrorlang. Keyin bu ishlarni O‘ZINGIZ qanday qilishingizni ayting: I drive / cook / sing / speak English…",
        },
        lines: [
          { voice: "f", text: "I speak English quite well, but I write slowly.", tr: { ru: "Я неплохо говорю по-английски, но пишу медленно.", uz: "Men inglizcha ancha yaxshi gapiraman, lekin sekin yozaman." } },
          { voice: "m", text: "My father drives carefully, but my brother drives too fast.", tr: { ru: "Папа водит аккуратно, а брат ездит слишком быстро.", uz: "Dadam ehtiyotkorlik bilan haydaydi, akam esa juda tez haydaydi." } },
          { voice: "f2", text: "My grandmother cooks beautifully.", tr: { ru: "Бабушка прекрасно готовит.", uz: "Buvim ajoyib ovqat pishiradi." } },
          { voice: "m2", text: "I work hard during the week and relax at the weekend.", tr: { ru: "Я усердно работаю в будни и отдыхаю на выходных.", uz: "Hafta davomida astoydil ishlayman, dam olish kunlari esa hordiq chiqaraman." } },
          { voice: "f", text: "Sorry, I can hardly hear you. Can you speak more loudly?", tr: { ru: "Извините, я вас почти не слышу. Можете говорить громче?", uz: "Kechirasiz, sizni deyarli eshitmayapman. Balandroq gapira olasizmi?" } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write about three people in your family or three friends. How do they do things? Use at least six adverbs (for example: well, hard, fast, carefully, slowly, quietly, beautifully).",
          ru: "Напишите о трёх членах вашей семьи или трёх друзьях. Как они что-то делают? Используйте минимум шесть наречий (например: well, hard, fast, carefully, slowly, quietly, beautifully).",
          uz: "Oilangizdagi uch kishi yoki uchta do‘stingiz haqida yozing. Ular ishlarni qanday qilishadi? Kamida oltita ravish ishlating (masalan: well, hard, fast, carefully, slowly, quietly, beautifully).",
        },
        tips: [
          { en: "verb + object + adverb: She plays the piano well.", ru: "глагол + дополнение + наречие: She plays the piano well.", uz: "fe’l + to‘ldiruvchi + ravish: She plays the piano well." },
          { en: "Remember: good → well, fast → fast, hard → hard.", ru: "Помните: good → well, fast → fast, hard → hard.", uz: "Esda tuting: good → well, fast → fast, hard → hard." },
          { en: "Use but to compare: He runs fast, but he swims slowly.", ru: "Сравнивайте с помощью but: He runs fast, but he swims slowly.", uz: "but bilan solishtiring: He runs fast, but he swims slowly." },
        ],
        model: "My mother is a doctor and she works very hard. She speaks to her patients kindly and explains everything clearly. My father drives carefully, but he sings very loudly in the car! My little brother Timur does everything fast: he eats quickly, he runs fast and he does his homework badly because he is always in a hurry. I am different: I usually work slowly and quietly.",
        modelTr: {
          ru: "Моя мама — врач, и она очень много работает. Она разговаривает с пациентами доброжелательно и всё понятно объясняет. Папа водит машину аккуратно, но в машине очень громко поёт! Мой младший брат Тимур всё делает быстро: быстро ест, быстро бегает и плохо делает уроки, потому что всегда торопится. Я другой: обычно я работаю медленно и тихо.",
          uz: "Onam shifokor va juda astoydil ishlaydi. U bemorlari bilan mehribonlik bilan gaplashadi va hamma narsani tushunarli tushuntiradi. Dadam ehtiyotkorlik bilan haydaydi, lekin mashinada juda baland ovozda kuylaydi! Ukam Temur hamma narsani tez qiladi: tez ovqatlanadi, tez yuguradi va uy vazifasini yomon bajaradi, chunki doim shoshiladi. Men boshqacha: odatda sekin va jimgina ishlayman.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-adverbs-q1", kind: "mc", instr: CHOOSE,
        prompt: "Aziz did the test ___.",
        options: ["easy", "easily", "easyly"], answer: 1,
        hint: { en: "consonant + y → -ily.", ru: "согласная + y → -ily.", uz: "undosh + y → -ily." },
        why: { en: "did is a verb → adverb: easy → easily.", ru: "did — глагол → наречие: easy → easily.", uz: "did — fe’l → ravish: easy → easily." },
      },
      {
        id: "a2-adverbs-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "My dad is a good cook. He cooks very ___.",
        answer: ["well"],
        tr: { ru: "Мой папа хороший повар. Он очень хорошо готовит.", uz: "Dadam yaxshi oshpaz. U juda yaxshi ovqat pishiradi." },
        hint: { en: "The adverb of good.", ru: "Наречие от good.", uz: "good ning ravishi." },
        why: { en: "good → well: He cooks very well.", ru: "Наречие от good — well: He cooks very well.", uz: "good → well: He cooks very well." },
      },
      {
        id: "a2-adverbs-q3", kind: "fix", instr: FIX,
        sentence: "We worked hardly all day and now we are tired.", at: 2, answer: ["hard"],
        hint: { en: "hardly means almost not.", ru: "hardly значит «почти не».", uz: "hardly — “deyarli … emas”." },
        why: { en: "With a lot of effort = hard: We worked hard all day.", ru: "«Усердно» = hard: We worked hard all day.", uz: "“Astoydil” = hard: We worked hard all day." },
      },
      {
        id: "a2-adverbs-q4", kind: "order", instr: ORDER_Q,
        words: ["Can", "you", "speak", "more", "slowly,", "please?"],
        tr: { ru: "Не могли бы вы говорить медленнее, пожалуйста?", uz: "Iltimos, sekinroq gapira olasizmi?" },
        hint: { en: "Can + you + verb + more + adverb.", ru: "Can + you + глагол + more + наречие.", uz: "Can + you + fe’l + more + ravish." },
        why: { en: "Can you speak more slowly, please? — a very useful question!", ru: "Can you speak more slowly, please? — очень полезный вопрос!", uz: "Can you speak more slowly, please? — juda foydali savol!" },
      },
      {
        id: "a2-adverbs-q5", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["She plays well the guitar.", "She plays the guitar well.", "She well plays the guitar."], answer: 1,
        hint: { en: "verb + object + adverb.", ru: "глагол + дополнение + наречие.", uz: "fe’l + to‘ldiruvchi + ravish." },
        why: { en: "The adverb goes after the object: She plays the guitar well.", ru: "Наречие стоит после дополнения: She plays the guitar well.", uz: "Ravish to‘ldiruvchidan keyin keladi: She plays the guitar well." },
      },
    ],
  },
  {
    id: "a2-blog-read", level: "a2", unit: "a2-u16", title: "Reading: a blog",
    mins: 20, skills: ["reading", "vocabulary", "writing"],
    goal: {
      en: "You will be able to read a travel blog post of about 250 words, find the main idea and the details, guess new words from context and see how linkers (and, but, so, because, also) connect the ideas.",
      ru: "Вы научитесь читать пост из блога о путешествии (около 250 слов), находить главную мысль и детали, угадывать новые слова по контексту и видеть, как связки (and, but, so, because, also) соединяют мысли.",
      uz: "Siz sayohat haqidagi taxminan 250 so‘zli blog postini o‘qiy olasiz, asosiy fikr va tafsilotlarni topa olasiz, yangi so‘zlar ma’nosini kontekstdan taxmin qila olasiz va bog‘lovchilar (and, but, so, because, also) fikrlarni qanday bog‘lashini ko‘ra olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How to read a blog post", ru: "Как читать пост в блоге", uz: "Blog postini qanday o‘qish kerak" },
        body: {
          en: "A blog is a website where a person writes about their life, travels or hobbies. Each text is called a post. Blog posts are informal: the writer uses I, talks to the reader (Hi everyone!) and often asks readers to leave a comment. Read in two steps. First, skim: read the title and the first and last lines quickly to get the main idea. Then read the questions and scan: look quickly through the text for the details you need: names, numbers, days, places. When you meet a new word, don't stop: look at the words around it and guess.",
          ru: "Блог — это сайт, где человек пишет о своей жизни, путешествиях или хобби. Каждый текст называется post (пост, запись). Посты пишутся неформально: автор говорит «я», обращается к читателю (Hi everyone! — Всем привет!) и часто просит оставить комментарий. Читайте в два шага. Сначала просмотрите текст (skim): быстро прочитайте заголовок, первые и последние строки, чтобы понять главную мысль. Затем прочитайте вопросы и ищите (scan): быстро пробегайте текст глазами в поисках нужных деталей — имён, чисел, дней, мест. Встретив новое слово, не останавливайтесь: посмотрите на соседние слова и догадайтесь о значении.",
          uz: "Blog — inson o‘z hayoti, sayohatlari yoki qiziqishlari haqida yozadigan veb-sayt. Har bir matn post deb ataladi. Blog postlari norasmiy bo‘ladi: muallif “men” deb yozadi, o‘quvchiga murojaat qiladi (Hi everyone! — Hammaga salom!) va ko‘pincha izoh qoldirishni so‘raydi. Ikki bosqichda o‘qing. Avval ko‘z yugurtiring (skim): asosiy fikrni tushunish uchun sarlavhani, birinchi va oxirgi qatorlarni tez o‘qing. Keyin savollarni o‘qing va qidiring (scan): kerakli tafsilotlarni — ismlar, raqamlar, kunlar, joylarni — matndan tez toping. Yangi so‘z uchrasa, to‘xtamang: atrofidagi so‘zlarga qarab ma’nosini taxmin qiling.",
        },
        rules: [
          { en: "Step 1 — skim: title + first and last lines → the main idea.", ru: "Шаг 1 — skim: заголовок + первые и последние строки → главная мысль.", uz: "1-qadam — skim: sarlavha + birinchi va oxirgi qatorlar → asosiy fikr." },
          { en: "Step 2 — scan: read the question, then find names, numbers and places.", ru: "Шаг 2 — scan: прочитайте вопрос, затем найдите имена, числа и места.", uz: "2-qadam — scan: savolni o‘qing, keyin ismlar, raqamlar va joylarni toping." },
          { en: "New word? Look at the words around it and guess. Don't stop reading.", ru: "Новое слово? Посмотрите на соседние слова и догадайтесь. Не прерывайте чтение.", uz: "Yangi so‘zmi? Atrofidagi so‘zlarga qarang va taxmin qiling. O‘qishni to‘xtatmang." },
        ],
      },
      {
        t: "explain",
        head: { en: "Linkers: how the ideas connect", ru: "Связки: как соединяются мысли", uz: "Bog‘lovchilar: fikrlar qanday bog‘lanadi" },
        body: {
          en: "Small words called linkers show how ideas connect, and they help you understand the text. And adds information. But shows a contrast (something different or surprising). So shows a result. Because gives a reason. Also adds one more thing and goes before the main verb. Time phrases like On the first day, In the evening and After that show the order of events. Relative clauses (a guesthouse that is close to the Registan, the bazaar where you can buy bread) add extra information about a noun.",
          ru: "Небольшие слова-связки показывают, как соединяются мысли, и помогают понять текст. And добавляет информацию. But показывает противопоставление (что-то другое или неожиданное). So показывает результат («поэтому»). Because называет причину («потому что»). Also добавляет ещё что-то («также») и стоит перед основным глаголом. Выражения времени — On the first day, In the evening, After that — показывают порядок событий. Определительные придаточные (a guesthouse that is close to the Registan, the bazaar where you can buy bread) добавляют информацию о существительном.",
          uz: "Bog‘lovchi deb ataladigan kichik so‘zlar fikrlar qanday bog‘lanishini ko‘rsatadi va matnni tushunishga yordam beradi. And ma’lumot qo‘shadi. But qarama-qarshilikni (boshqacha yoki kutilmagan narsani) bildiradi. So natijani bildiradi (“shuning uchun”). Because sababni bildiradi (“chunki”). Also yana bir narsani qo‘shadi (“ham”) va asosiy fe’ldan oldin keladi. On the first day, In the evening, After that kabi vaqt iboralari voqealar tartibini ko‘rsatadi. Nisbiy ergash gaplar (a guesthouse that is close to the Registan, the bazaar where you can buy bread) ot haqida qo‘shimcha ma’lumot beradi.",
        },
        rules: [
          { en: "and = plus · but = contrast · so = result · because = reason · also = one more thing.", ru: "and = плюс · but = противопоставление · so = результат · because = причина · also = ещё одно.", uz: "and = qo‘shimcha · but = qarama-qarshilik · so = natija · because = sabab · also = yana bir narsa." },
          { en: "It was hot, so we stayed inside. ↔ We stayed inside because it was hot.", ru: "It was hot, so we stayed inside. (Было жарко, поэтому…) ↔ We stayed inside because it was hot. (…потому что было жарко.)", uz: "It was hot, so we stayed inside. (Issiq edi, shuning uchun…) ↔ We stayed inside because it was hot. (…chunki issiq edi.)" },
          { en: "also goes before the main verb: I also bought a scarf. (NOT I bought also)", ru: "also стоит перед основным глаголом: I also bought a scarf. (НЕ I bought also)", uz: "also asosiy fe’ldan oldin keladi: I also bought a scarf. (I bought also — XATO)" },
        ],
        pattern: "reason → because · result → so · contrast → but · add → and / also",
      },
      {
        t: "examples",
        items: [
          { en: "The journey was only two hours, so I arrived early.", tr: { ru: "Дорога заняла всего два часа, поэтому я приехала рано.", uz: "Yo‘l atigi ikki soat davom etdi, shuning uchun erta yetib keldim." }, hl: "so" },
          { en: "It was very crowded, but people were friendly.", tr: { ru: "Там было очень многолюдно, но люди были дружелюбными.", uz: "U yer juda gavjum edi, lekin odamlar do‘stona edi." }, hl: "but" },
          { en: "I got up early because I wanted to see the sunrise.", tr: { ru: "Я встала рано, потому что хотела увидеть рассвет.", uz: "Men erta turdim, chunki quyosh chiqishini ko‘rmoqchi edim." }, hl: "because" },
          {
            en: "I also bought a beautiful scarf for my mum.", tr: { ru: "Ещё я купила красивый шарф для мамы.", uz: "Oyim uchun chiroyli sharf ham sotib oldim." }, hl: "also",
            note: { en: "also goes before the main verb (bought).", ru: "also стоит перед основным глаголом (bought).", uz: "also asosiy fe’ldan (bought) oldin keladi." },
          },
          { en: "I stayed in a small guesthouse that is very close to the Registan.", tr: { ru: "Я остановилась в маленьком гостевом доме, который находится совсем рядом с Регистаном.", uz: "Registonga juda yaqin bo‘lgan kichik mehmon uyida to‘xtadim." }, hl: "that is very close to the Registan" },
          { en: "It's a huge square with three old buildings which are covered in blue tiles.", tr: { ru: "Это огромная площадь с тремя старинными зданиями, покрытыми голубой плиткой.", uz: "Bu ko‘k koshinlar bilan qoplangan uchta qadimiy binosi bor ulkan maydon." }, hl: "which are covered in blue tiles" },
          { en: "I went to the bazaar, where you can buy dried fruit and nuts.", tr: { ru: "Я пошла на базар, где можно купить сухофрукты и орехи.", uz: "Quritilgan meva va yong‘oq sotib olish mumkin bo‘lgan bozorga bordim." }, hl: "where you can buy" },
          { en: "On the first day I visited the Registan.", tr: { ru: "В первый день я посетила Регистан.", uz: "Birinchi kuni Registonni ziyorat qildim." }, hl: "On the first day" },
          {
            en: "I walked so much that my feet hurt!", tr: { ru: "Я столько ходила, что у меня болели ноги!", uz: "Shunchalik ko‘p yurdimki, oyoqlarim og‘rib qoldi!" }, hl: "so much that",
            note: { en: "so much that… = a very big amount, with this result.", ru: "so much that… = так много, что… (с таким результатом).", uz: "so much that… = shunchalik ko‘p…ki (natija bilan)." },
          },
          { en: "Leave a comment and tell me about your favourite city!", tr: { ru: "Оставьте комментарий и расскажите мне о своём любимом городе!", uz: "Izoh qoldiring va menga sevimli shahringiz haqida aytib bering!" }, hl: "Leave a comment" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "blog", ipa: "/blɒɡ/", pos: "noun", def: { en: "a website where someone writes about their life or interests", ru: "сайт, где человек пишет о своей жизни или интересах", uz: "kimdir o‘z hayoti yoki qiziqishlari haqida yozadigan sayt" }, tr: { ru: "блог", uz: "blog" }, ex: "My sister writes a blog about cooking.", exTr: { ru: "Моя сестра ведёт блог о кулинарии.", uz: "Opam pazandachilik haqida blog yuritadi." } },
          { w: "post", ipa: "/pəʊst/", pos: "noun", def: { en: "one text or message on a blog or social media", ru: "одна запись в блоге или соцсети", uz: "blog yoki ijtimoiy tarmoqdagi bitta yozuv" }, tr: { ru: "пост, запись", uz: "post, yozuv" }, ex: "Her last post was about Bukhara.", exTr: { ru: "Её последний пост был о Бухаре.", uz: "Uning oxirgi posti Buxoro haqida edi." } },
          { w: "comment", ipa: "/ˈkɒm.ent/", pos: "noun", def: { en: "something you write to give your opinion", ru: "то, что вы пишете, чтобы высказать мнение", uz: "fikr bildirish uchun yozadigan narsangiz" }, tr: { ru: "комментарий", uz: "izoh" }, ex: "Thank you for your nice comment!", exTr: { ru: "Спасибо за приятный комментарий!", uz: "Yoqimli izohingiz uchun rahmat!" } },
          { w: "journey", ipa: "/ˈdʒɜː.ni/", pos: "noun", def: { en: "travelling from one place to another", ru: "поездка из одного места в другое", uz: "bir joydan boshqasiga borish" }, tr: { ru: "поездка, путь", uz: "yo‘l, safar" }, ex: "The journey to Moscow takes four hours by plane.", exTr: { ru: "Перелёт до Москвы занимает четыре часа.", uz: "Moskvaga samolyotda borish to‘rt soat davom etadi." } },
          { w: "guesthouse", ipa: "/ˈɡest.haʊs/", pos: "noun", def: { en: "a small hotel, often in a family home", ru: "маленькая гостиница, часто в семейном доме", uz: "kichik mehmonxona, ko‘pincha oilaviy uyda" }, tr: { ru: "гостевой дом", uz: "mehmon uyi" }, ex: "We stayed in a guesthouse in the old town.", exTr: { ru: "Мы жили в гостевом доме в старом городе.", uz: "Biz eski shahardagi mehmon uyida turdik." } },
          { w: "owner", ipa: "/ˈəʊ.nə/", pos: "noun", def: { en: "the person who something belongs to", ru: "человек, которому что-то принадлежит", uz: "biror narsa tegishli bo‘lgan odam" }, tr: { ru: "владелец, хозяин", uz: "egasi" }, ex: "The owner of the café is my uncle.", exTr: { ru: "Хозяин кафе — мой дядя.", uz: "Kafe egasi — amakim." } },
          { w: "square", ipa: "/skweə/", pos: "noun", def: { en: "an open space in a town with buildings around it", ru: "открытое место в городе, окружённое зданиями", uz: "shahardagi atrofi binolar bilan o‘ralgan ochiq joy" }, tr: { ru: "площадь", uz: "maydon" }, ex: "There is a big fountain in the main square.", exTr: { ru: "На главной площади большой фонтан.", uz: "Bosh maydonda katta favvora bor." } },
          { w: "tile", ipa: "/taɪl/", pos: "noun", def: { en: "a thin flat square used to cover walls or floors", ru: "тонкая плоская пластинка для стен или пола", uz: "devor yoki polni qoplash uchun yupqa tekis plitka" }, tr: { ru: "плитка, изразец", uz: "koshin, plitka" }, ex: "The walls of the mosque have beautiful blue tiles.", exTr: { ru: "На стенах мечети красивая голубая плитка.", uz: "Masjid devorlarida chiroyli ko‘k koshinlar bor." } },
          { w: "magical", ipa: "/ˈmædʒ.ɪ.kəl/", pos: "adjective", def: { en: "very beautiful and special, like magic", ru: "очень красивый и особенный, как волшебство", uz: "juda go‘zal va o‘ziga xos, xuddi sehrdek" }, tr: { ru: "волшебный", uz: "sehrli" }, ex: "The city looks magical at night.", exTr: { ru: "Ночью город выглядит волшебно.", uz: "Kechasi shahar sehrli ko‘rinadi." } },
          { w: "crowded", ipa: "/ˈkraʊ.dɪd/", pos: "adjective", def: { en: "full of people", ru: "полный людей", uz: "odamlar bilan to‘la" }, tr: { ru: "многолюдный", uz: "gavjum" }, ex: "The metro is very crowded at eight in the morning.", exTr: { ru: "В восемь утра в метро очень много людей.", uz: "Ertalab soat sakkizda metro juda gavjum bo‘ladi." } },
          { w: "sunrise", ipa: "/ˈsʌn.raɪz/", pos: "noun", def: { en: "the time in the morning when the sun comes up", ru: "время утром, когда встаёт солнце", uz: "ertalab quyosh chiqadigan vaqt" }, tr: { ru: "рассвет", uz: "quyosh chiqishi, tong" }, ex: "We climbed the hill to watch the sunrise.", exTr: { ru: "Мы поднялись на холм, чтобы посмотреть рассвет.", uz: "Quyosh chiqishini tomosha qilish uchun tepalikka chiqdik." } },
          { w: "scarf", ipa: "/skɑːf/", pos: "noun", def: { en: "a long piece of cloth you wear around your neck or head", ru: "длинный кусок ткани, который носят на шее или голове", uz: "bo‘yin yoki boshga o‘raladigan uzun mato" }, tr: { ru: "шарф, платок", uz: "sharf, ro‘mol" }, ex: "This silk scarf is from Margilan.", exTr: { ru: "Этот шёлковый платок из Маргилана.", uz: "Bu ipak ro‘mol Marg‘ilondan." } },
          { w: "comfortable", ipa: "/ˈkʌmf.tə.bəl/", pos: "adjective", def: { en: "nice to wear or use; it doesn't hurt", ru: "удобный, приятный в носке или использовании", uz: "kiyish yoki ishlatish yoqimli; og‘ritmaydi" }, tr: { ru: "удобный", uz: "qulay" }, ex: "Wear comfortable shoes for the walking tour.", exTr: { ru: "Наденьте удобную обувь для пешей экскурсии.", uz: "Piyoda sayohat uchun qulay poyabzal kiying." } },
        ],
      },
      {
        t: "reading",
        title: "Olga's travel notes: Three days in Samarkand",
        text: "Hi everyone! This is Olga, and today I want to tell you about my trip to Samarkand, a city which I always wanted to visit.\n\nI took the fast train from Tashkent. The journey was only about two hours, so I arrived early in the morning. I stayed in a small guesthouse that is very close to the Registan. The owner, a kind woman who speaks Russian and a little English, made me breakfast every day: fresh bread, eggs, fruit and green tea.\n\nOn the first day I visited the Registan. It is a huge square with three old buildings which are covered in blue tiles. I took about two hundred photos! In the evening there was a light show, and the square looked magical.\n\nOn the second day I went to the Siyob Bazaar, where you can buy dried fruit, nuts and the famous Samarkand bread. It was very crowded, but people were friendly and helped me patiently. I also bought a beautiful scarf for my mum.\n\nOn my last day I got up early because I wanted to see the sunrise at Shah-i-Zinda. There were almost no tourists, so it was very quiet.\n\nWas the trip perfect? Not completely. It was very hot in the afternoons, and I walked so much that my feet hurt! But I loved every minute. If you go to Samarkand, wear comfortable shoes and try the bread.\n\nLeave a comment and tell me about your favourite city!",
        tr: {
          ru: "Всем привет! Это Ольга, и сегодня я хочу рассказать вам о своей поездке в Самарканд — город, в котором я всегда мечтала побывать.\n\nЯ поехала на скоростном поезде из Ташкента. Дорога заняла всего около двух часов, поэтому я приехала рано утром. Я остановилась в маленьком гостевом доме, который находится совсем рядом с Регистаном. Хозяйка — добрая женщина, которая говорит по-русски и немного по-английски, — каждый день готовила мне завтрак: свежий хлеб, яйца, фрукты и зелёный чай.\n\nВ первый день я посетила Регистан. Это огромная площадь с тремя старинными зданиями, покрытыми голубой плиткой. Я сделала около двухсот фотографий! Вечером было световое шоу, и площадь выглядела волшебно.\n\nВо второй день я пошла на Сиабский базар, где можно купить сухофрукты, орехи и знаменитый самаркандский хлеб. Там было очень многолюдно, но люди были дружелюбными и терпеливо мне помогали. Ещё я купила красивый платок для мамы.\n\nВ последний день я встала рано, потому что хотела увидеть рассвет у Шахи-Зинды. Туристов почти не было, поэтому было очень тихо.\n\nБыла ли поездка идеальной? Не совсем. После обеда было очень жарко, и я столько ходила, что у меня болели ноги! Но я наслаждалась каждой минутой. Если поедете в Самарканд, надевайте удобную обувь и обязательно попробуйте хлеб.\n\nОставьте комментарий и расскажите мне о своём любимом городе!",
          uz: "Hammaga salom! Bu Olga, bugun sizlarga doim borishni orzu qilgan shahrim — Samarqandga qilgan sayohatim haqida aytib bermoqchiman.\n\nToshkentdan tezyurar poyezdda jo‘nadim. Yo‘l atigi ikki soatcha davom etdi, shuning uchun erta tongda yetib keldim. Registonga juda yaqin joylashgan kichik mehmon uyida to‘xtadim. Uy egasi — ruscha va biroz inglizcha gapiradigan mehribon ayol — har kuni menga nonushta tayyorladi: yangi non, tuxum, meva va ko‘k choy.\n\nBirinchi kuni Registonga bordim. Bu ko‘k koshinlar bilan qoplangan uchta qadimiy binosi bor ulkan maydon. Ikki yuzga yaqin surat oldim! Kechqurun yorug‘lik shousi bo‘ldi va maydon sehrli ko‘rinardi.\n\nIkkinchi kuni Siyob bozoriga bordim. U yerda quritilgan meva, yong‘oq va mashhur Samarqand nonini sotib olish mumkin. Bozor juda gavjum edi, lekin odamlar do‘stona edi va menga sabr bilan yordam berishdi. Oyim uchun chiroyli ro‘mol ham sotib oldim.\n\nOxirgi kuni erta turdim, chunki Shohi Zindada quyosh chiqishini ko‘rmoqchi edim. Sayyohlar deyarli yo‘q edi, shuning uchun juda sokin edi.\n\nSayohat mukammal bo‘ldimi? Unchalik emas. Tushdan keyin havo juda issiq edi va shunchalik ko‘p yurdimki, oyoqlarim og‘rib qoldi! Lekin har bir daqiqasidan zavq oldim. Agar Samarqandga borsangiz, qulay poyabzal kiying va nonni albatta tatib ko‘ring.\n\nIzoh qoldiring va menga sevimli shahringiz haqida aytib bering!",
        },
        note: {
          en: "Skim first: read the title, the first line and the last two paragraphs. What is the post about? Was the trip good? Then do the questions.",
          ru: "Сначала просмотрите текст: заголовок, первую строку и два последних абзаца. О чём пост? Поездка была удачной? Затем выполните задания.",
          uz: "Avval ko‘z yugurtiring: sarlavha, birinchi qator va oxirgi ikki xatboshini o‘qing. Post nima haqida? Sayohat yaxshi o‘tdimi? Keyin topshiriqlarni bajaring.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I stayed at home. Because it was raining.", right: "I stayed at home because it was raining.",
            why: { en: "A because-part is not a full sentence. Join it to the main sentence.", ru: "Часть с because — не самостоятельное предложение. Соедините её с главным.", uz: "because li qism to‘liq gap emas. Uni asosiy gapga qo‘shing." },
          },
          {
            wrong: "Although it was crowded, but people were friendly.", right: "It was crowded, but people were friendly.",
            why: { en: "Use only one linker for a contrast. In Russian хотя… но is normal, in English it is a mistake.", ru: "Для противопоставления нужна одна связка. По-русски «хотя…, но» нормально, а по-английски although + but — ошибка.", uz: "Qarama-qarshilik uchun bitta bog‘lovchi yetarli. Ingliz tilida although va but birga ishlatilmaydi." },
          },
          {
            wrong: "I bought also a scarf.", right: "I also bought a scarf.",
            why: { en: "also goes before the main verb, not after it.", ru: "also стоит перед основным глаголом, а не после.", uz: "also asosiy fe’ldan keyin emas, oldin keladi." },
          },
          {
            wrong: "It was very hot, because we stayed inside.", right: "It was very hot, so we stayed inside.",
            why: { en: "Staying inside is the RESULT of the heat, so use so. because introduces a reason.", ru: "«Остались дома» — это РЕЗУЛЬТАТ жары, поэтому нужно so. because вводит причину.", uz: "Uyda qolish — issiqning NATIJASI, shuning uchun so kerak. because sababni bildiradi." },
          },
          {
            wrong: "I visited the Registan, what is a big square.", right: "I visited the Registan, which is a big square.",
            why: { en: "To add information about a thing, use which, never what.", ru: "Чтобы добавить информацию о предмете, используйте which, а не what.", uz: "Narsa haqida ma’lumot qo‘shish uchun what emas, which ishlatiladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-blog-read-e1", kind: "mc",
          instr: { en: "Skim the post. Choose the main idea.", ru: "Просмотрите пост. Выберите главную мысль.", uz: "Postga ko‘z yugurting. Asosiy fikrni tanlang." },
          prompt: "What is the blog post mainly about?",
          options: ["A short trip to Samarkand", "Olga's life in Tashkent", "How to make Samarkand bread"], answer: 0,
          wrong: {
            1: { en: "She only took the train from Tashkent.", ru: "Из Ташкента она только уехала на поезде.", uz: "U Toshkentdan faqat poyezdda jo‘nab ketgan." },
            2: { en: "She only says “try the bread” at the end.", ru: "Про хлеб она говорит только в конце: «try the bread».", uz: "Non haqida faqat oxirida aytadi: “try the bread”." },
          },
          hint: { en: "Read the first line again.", ru: "Перечитайте первую строку.", uz: "Birinchi qatorni qayta o‘qing." },
          why: { en: "“Today I want to tell you about my trip to Samarkand.”", ru: "«Today I want to tell you about my trip to Samarkand» — пост о поездке в Самарканд.", uz: "“Today I want to tell you about my trip to Samarkand” — post Samarqandga sayohat haqida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-blog-read-e2", kind: "mc",
          instr: { en: "Read the post and choose the correct answer.", ru: "Прочитайте пост и выберите правильный ответ.", uz: "Postni o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "How did Olga travel from Tashkent to Samarkand?",
          options: ["By fast train", "By plane", "By bus"], answer: 0,
          hint: { en: "Look at paragraph 2.", ru: "Смотрите второй абзац.", uz: "Ikkinchi xatboshiga qarang." },
          why: { en: "“I took the fast train from Tashkent.”", ru: "«I took the fast train from Tashkent» — на скоростном поезде.", uz: "“I took the fast train from Tashkent” — tezyurar poyezdda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-blog-read-e3", kind: "mc",
          instr: { en: "Read the post and choose the correct answer.", ru: "Прочитайте пост и выберите правильный ответ.", uz: "Postni o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Who made breakfast for Olga?",
          options: ["The owner of the guesthouse", "Olga's mum", "A cook at the bazaar"], answer: 0,
          hint: { en: "Find the word owner.", ru: "Найдите слово owner.", uz: "owner so‘zini toping." },
          why: { en: "“The owner, a kind woman who speaks Russian…, made me breakfast every day.”", ru: "«The owner… made me breakfast every day» — хозяйка гостевого дома.", uz: "“The owner… made me breakfast every day” — mehmon uyi egasi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-blog-read-e4", kind: "multi",
          instr: { en: "Choose ALL the things Olga did.", ru: "Выберите ВСЁ, что сделала Ольга.", uz: "Olga qilgan BARCHA ishlarni tanlang." },
          prompt: "What did Olga do in Samarkand?",
          options: ["She took a lot of photos.", "She bought a present for her mum.", "She watched a football match.", "She saw the sunrise.", "She went to Bukhara by train."], answer: [0, 1, 3],
          hint: { en: "Scan each paragraph for what she did.", ru: "Просмотрите каждый абзац: что она делала?", uz: "Har bir xatboshidan u nima qilganini qidiring." },
          why: {
            en: "She took about 200 photos, bought a scarf for her mum and saw the sunrise at Shah-i-Zinda. Football and Bukhara are not in the text.",
            ru: "Она сделала около 200 фото, купила маме платок и увидела рассвет у Шахи-Зинды. Про футбол и Бухару в тексте ничего нет.",
            uz: "U 200 ga yaqin surat oldi, oyisiga ro‘mol sotib oldi va Shohi Zindada quyosh chiqishini ko‘rdi. Futbol va Buxoro matnda yo‘q.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-blog-read-e5", kind: "mc",
          instr: { en: "Read the post and choose the correct answer.", ru: "Прочитайте пост и выберите правильный ответ.", uz: "Postni o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Why did Olga get up early on her last day?",
          options: ["Because she wanted to see the sunrise", "Because her train left early", "Because the guesthouse was noisy"], answer: 0,
          hint: { en: "Find the word because in paragraph 5.", ru: "Найдите because в пятом абзаце.", uz: "Beshinchi xatboshida because ni toping." },
          why: { en: "“I got up early because I wanted to see the sunrise.” because gives the reason.", ru: "«I got up early because I wanted to see the sunrise» — because называет причину.", uz: "“I got up early because I wanted to see the sunrise” — because sababni bildiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-blog-read-e6", kind: "mc",
          instr: { en: "Read the post and choose the correct answer.", ru: "Прочитайте пост и выберите правильный ответ.", uz: "Postni o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "What were the two problems on the trip?",
          options: ["The heat and her tired feet", "The rain and the food", "The noise and the slow train"], answer: 0,
          hint: { en: "Look at “Not completely.”", ru: "Смотрите после «Not completely».", uz: "“Not completely” dan keyingi qismga qarang." },
          why: { en: "“It was very hot in the afternoons, and I walked so much that my feet hurt!”", ru: "«It was very hot… and… my feet hurt» — жара и уставшие ноги.", uz: "“It was very hot… and… my feet hurt” — issiq va charchagan oyoqlar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-blog-read-e7", kind: "match",
          instr: { en: "Match the words from the post with their meanings.", ru: "Соедините слова из поста с их значениями.", uz: "Postdagi so‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "crowded", m: { en: "full of people", ru: "полный людей", uz: "odamlar bilan to‘la" } },
            { en: "sunrise", m: { en: "when the sun comes up", ru: "когда встаёт солнце", uz: "quyosh chiqadigan payt" } },
            { en: "owner", m: { en: "the person who a thing belongs to", ru: "человек, которому что-то принадлежит", uz: "biror narsa tegishli bo‘lgan odam" } },
            { en: "journey", m: { en: "travelling from one place to another", ru: "поездка из одного места в другое", uz: "bir joydan boshqasiga borish" } },
            { en: "tiles", m: { en: "thin flat squares on walls", ru: "тонкие плоские пластинки на стенах", uz: "devordagi yupqa tekis plitkalar" } },
          ],
          hint: { en: "Find each word in the text and look at the words around it.", ru: "Найдите каждое слово в тексте и посмотрите на соседние слова.", uz: "Har bir so‘zni matndan toping va atrofidagi so‘zlarga qarang." },
          why: { en: "The context helps: “very crowded, but people were friendly” — so crowded is about people.", ru: "Помогает контекст: «very crowded, but people were friendly» — значит, crowded связано с людьми.", uz: "Kontekst yordam beradi: “very crowded, but people were friendly” — demak, crowded odamlar bilan bog‘liq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-blog-read-e8", kind: "mc",
          instr: { en: "Guess the meaning from the context.", ru: "Угадайте значение по контексту.", uz: "Ma’nosini kontekstdan taxmin qiling." },
          prompt: "“In the evening there was a light show, and the square looked magical.” Magical means…",
          options: ["very beautiful and special", "very dark and scary", "very small and quiet"], answer: 0,
          hint: { en: "A light show is usually beautiful. Is this positive or negative?", ru: "Световое шоу обычно красивое. Это положительное или отрицательное слово?", uz: "Yorug‘lik shousi odatda chiroyli bo‘ladi. Bu ijobiy so‘zmi yoki salbiy?" },
          why: { en: "magical = very beautiful and special, like magic.", ru: "magical = очень красивый и особенный, волшебный.", uz: "magical = juda go‘zal va o‘ziga xos, sehrli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-blog-read-e9", kind: "fill",
          instr: { en: "Write the linker: and, but, so or because.", ru: "Впишите связку: and, but, so или because.", uz: "Bog‘lovchini yozing: and, but, so yoki because." },
          prompt: "The journey was only about two hours, ___ I arrived early in the morning.",
          answer: ["so"],
          tr: { ru: "Дорога заняла всего около двух часов, поэтому я приехала рано утром.", uz: "Yo‘l atigi ikki soatcha davom etdi, shuning uchun erta tongda yetib keldim." },
          hint: { en: "Arriving early is the result.", ru: "Ранний приезд — это результат.", uz: "Erta yetib kelish — natija." },
          why: { en: "so introduces a result: short journey → so → early arrival.", ru: "so вводит результат: короткая дорога → so → ранний приезд.", uz: "so natijani bildiradi: qisqa yo‘l → so → erta kelish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-blog-read-e10", kind: "fill",
          instr: { en: "Write the linker: and, but, so or because.", ru: "Впишите связку: and, but, so или because.", uz: "Bog‘lovchini yozing: and, but, so yoki because." },
          prompt: "It was very crowded, ___ people were friendly and helped me.",
          answer: ["but"],
          tr: { ru: "Там было очень многолюдно, но люди были дружелюбными и помогали мне.", uz: "U yer juda gavjum edi, lekin odamlar do‘stona edi va menga yordam berishdi." },
          hint: { en: "Crowded is negative, friendly is positive: a contrast.", ru: "Многолюдно — минус, дружелюбно — плюс: противопоставление.", uz: "Gavjum — salbiy, do‘stona — ijobiy: qarama-qarshilik." },
          why: { en: "but shows a contrast between two different ideas.", ru: "but показывает противопоставление двух разных мыслей.", uz: "but ikki xil fikr orasidagi qarama-qarshilikni ko‘rsatadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-blog-read-e11", kind: "fill",
          instr: { en: "Write one word: who, which, that or where.", ru: "Впишите одно слово: who, which, that или where.", uz: "Bitta so‘z yozing: who, which, that yoki where." },
          prompt: "I went to the Siyob Bazaar, ___ you can buy dried fruit and nuts.",
          answer: ["where"],
          tr: { ru: "Я пошла на Сиабский базар, где можно купить сухофрукты и орехи.", uz: "Quritilgan meva va yong‘oq sotib olish mumkin bo‘lgan Siyob bozoriga bordim." },
          hint: { en: "A bazaar is a place.", ru: "Базар — это место.", uz: "Bozor — joy." },
          why: { en: "Place + where: the bazaar, where you can buy….", ru: "Место + where: the bazaar, where you can buy….", uz: "Joy + where: the bazaar, where you can buy…." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-blog-read-e12", kind: "fix", instr: FIX,
          sentence: "It was very hot, because we stayed inside after lunch.", at: 4, answer: ["so"],
          hint: { en: "Staying inside is a result, not a reason.", ru: "Остаться дома — результат, а не причина.", uz: "Ichkarida qolish — sabab emas, natija." },
          why: { en: "Reason → because, result → so: It was very hot, so we stayed inside.", ru: "Причина → because, результат → so: It was very hot, so we stayed inside.", uz: "Sabab → because, natija → so: It was very hot, so we stayed inside." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-blog-read-e13", kind: "order", instr: ORDER_Q,
          words: ["Where", "can", "you", "buy", "Samarkand", "bread?"],
          tr: { ru: "Где можно купить самаркандский хлеб?", uz: "Samarqand nonini qayerdan sotib olish mumkin?" },
          hint: { en: "Where + can + you + verb…?", ru: "Where + can + you + глагол…?", uz: "Where + can + you + fe’l…?" },
          why: { en: "Where can you buy Samarkand bread? — At the Siyob Bazaar!", ru: "Where can you buy Samarkand bread? — На Сиабском базаре!", uz: "Where can you buy Samarkand bread? — Siyob bozorida!" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-blog-read-e14", kind: "listen", instr: LISTEN,
          say: "On my last day I got up early because I wanted to see the sunrise. There were almost no tourists, so it was very quiet.",
          prompt: "Why was it quiet?",
          options: ["There were almost no tourists.", "It was raining.", "The bazaar was closed."], answer: 0,
          hint: { en: "Listen for so: what comes before it is the reason.", ru: "Слушайте so: то, что стоит перед ним, — причина.", uz: "so ga quloq soling: undan oldingi qism — sabab." },
          why: { en: "“There were almost no tourists, so it was very quiet.”", ru: "«There were almost no tourists, so it was very quiet» — туристов почти не было.", uz: "“There were almost no tourists, so it was very quiet” — sayyohlar deyarli yo‘q edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-blog-read-e15", kind: "dict", instr: DICT,
          say: "I also bought a beautiful scarf for my mum.",
          answer: ["I also bought a beautiful scarf for my mum.", "I also bought a beautiful scarf for my mom."],
          hint: { en: "Nine words. also comes before the verb.", ru: "Девять слов. also стоит перед глаголом.", uz: "To‘qqiz so‘z. also fe’ldan oldin keladi." },
          why: { en: "I also bought a beautiful scarf for my mum. — also before the main verb.", ru: "I also bought a beautiful scarf for my mum. — also перед основным глаголом.", uz: "I also bought a beautiful scarf for my mum. — also asosiy fe’ldan oldin." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-blog-read-e16", kind: "mc",
          instr: { en: "Read the end of the post and choose the correct answer.", ru: "Прочитайте конец поста и выберите правильный ответ.", uz: "Postning oxirini o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "What advice does Olga give to other travellers?",
          options: ["Wear comfortable shoes and try the bread.", "Go in summer because it is cool.", "Don't visit the Registan in the evening."], answer: 0,
          wrong: {
            1: { en: "She says it was very hot in the afternoons.", ru: "Она пишет, что после обеда было очень жарко.", uz: "U tushdan keyin juda issiq bo‘lganini yozadi." },
            2: { en: "She loved the evening light show.", ru: "Ей понравилось вечернее световое шоу.", uz: "Unga kechki yorug‘lik shousi yoqdi." },
          },
          hint: { en: "Look for the sentence with If you go to Samarkand….", ru: "Найдите предложение с If you go to Samarkand….", uz: "If you go to Samarkand… gapini toping." },
          why: { en: "“If you go to Samarkand, wear comfortable shoes and try the bread.”", ru: "«If you go to Samarkand, wear comfortable shoes and try the bread» — удобная обувь и хлеб.", uz: "“If you go to Samarkand, wear comfortable shoes and try the bread” — qulay poyabzal va non." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat these sentences about Olga's trip. Then tell a friend about it in your own words: start with Olga went to Samarkand by….",
          ru: "Послушайте и повторите предложения о поездке Ольги. Затем расскажите о ней другу своими словами: начните с Olga went to Samarkand by….",
          uz: "Olganing sayohati haqidagi gaplarni tinglang va takrorlang. Keyin do‘stingizga o‘z so‘zlaringiz bilan aytib bering: Olga went to Samarkand by… deb boshlang.",
        },
        lines: [
          { voice: "f", text: "Olga went to Samarkand by fast train.", tr: { ru: "Ольга поехала в Самарканд на скоростном поезде.", uz: "Olga Samarqandga tezyurar poyezdda bordi." } },
          { voice: "m", text: "She stayed in a guesthouse that was close to the Registan.", tr: { ru: "Она остановилась в гостевом доме, который был рядом с Регистаном.", uz: "U Registonga yaqin mehmon uyida to‘xtadi." } },
          { voice: "f2", text: "The bazaar was crowded, but people were friendly.", tr: { ru: "На базаре было многолюдно, но люди были дружелюбными.", uz: "Bozor gavjum edi, lekin odamlar do‘stona edi." } },
          { voice: "m2", text: "She got up early because she wanted to see the sunrise.", tr: { ru: "Она встала рано, потому что хотела увидеть рассвет.", uz: "U erta turdi, chunki quyosh chiqishini ko‘rmoqchi edi." } },
          { voice: "f", text: "It was very hot, so her feet hurt after long walks.", tr: { ru: "Было очень жарко, поэтому после долгих прогулок у неё болели ноги.", uz: "Havo juda issiq edi, shuning uchun uzoq yurishlardan keyin oyoqlari og‘ridi." } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Write a comment under Olga's post about a city that you love. Say where it is, when you went there, what you did and one thing that was not perfect. Use and, but, so, because and also, and one relative clause (who, which, that or where).",
          ru: "Напишите комментарий под постом Ольги о городе, который вы любите. Расскажите, где он находится, когда вы там были, что делали и что было не идеально. Используйте and, but, so, because и also, а также одно определительное придаточное (who, which, that или where).",
          uz: "Olganing posti ostiga o‘zingiz yaxshi ko‘rgan shahar haqida izoh yozing. U qayerda joylashganini, u yerga qachon borganingizni, nima qilganingizni va nima mukammal bo‘lmaganini ayting. and, but, so, because va also hamda bitta nisbiy ergash gap (who, which, that yoki where) ishlating.",
        },
        tips: [
          { en: "Start like a real comment: Great post, Olga! My favourite city is…", ru: "Начните как настоящий комментарий: Great post, Olga! My favourite city is…", uz: "Haqiqiy izohdek boshlang: Great post, Olga! My favourite city is…" },
          { en: "because + reason, so + result: I went in May because it isn't too hot.", ru: "because + причина, so + результат: I went in May because it isn't too hot.", uz: "because + sabab, so + natija: I went in May because it isn't too hot." },
          { en: "Put also before the main verb: We also visited….", ru: "Ставьте also перед основным глаголом: We also visited….", uz: "also ni asosiy fe’ldan oldin qo‘ying: We also visited…." },
        ],
        model: "Great post, Olga! My favourite city is Bukhara, which is not far from Samarkand. I went there last spring with my family because my father wanted to show us the old town. We stayed in a hotel that was next to the Lyabi-Hauz pool, so we walked everywhere. We also visited the Ark and a small shop where an old man makes knives. The weather was perfect, but the restaurants were very busy in the evening. You must go there!",
        modelTr: {
          ru: "Отличный пост, Ольга! Мой любимый город — Бухара, которая находится недалеко от Самарканда. Я была там прошлой весной с семьёй, потому что папа хотел показать нам старый город. Мы жили в гостинице рядом с прудом Ляби-Хауз, поэтому везде ходили пешком. Ещё мы побывали в Арке и в маленькой мастерской, где пожилой мастер делает ножи. Погода была идеальной, но вечером в ресторанах было очень много людей. Обязательно туда съездите!",
          uz: "Ajoyib post, Olga! Sevimli shahrim — Samarqanddan uncha uzoq bo‘lmagan Buxoro. O‘tgan bahorda oilam bilan u yerga bordim, chunki dadam bizga eski shaharni ko‘rsatmoqchi edi. Labi hovuz yonidagi mehmonxonada turdik, shuning uchun hamma joyga piyoda bordik. Ark va keksa usta pichoq yasaydigan kichik do‘konga ham bordik. Ob-havo ajoyib edi, lekin kechqurun restoranlar juda gavjum edi. Albatta u yerga boring!",
        },
      },
    ],
    quiz: [
      {
        id: "a2-blog-read-q1", kind: "mc",
        instr: { en: "Choose the correct answer about the post.", ru: "Выберите правильный ответ о посте.", uz: "Post haqida to‘g‘ri javobni tanlang." },
        prompt: "Where did Olga stay in Samarkand?",
        options: ["In a small guesthouse near the Registan", "In a big hotel near the station", "With a friend's family"], answer: 0,
        hint: { en: "Remember paragraph 2.", ru: "Вспомните второй абзац.", uz: "Ikkinchi xatboshini eslang." },
        why: { en: "“I stayed in a small guesthouse that is very close to the Registan.”", ru: "«I stayed in a small guesthouse that is very close to the Registan» — в маленьком гостевом доме.", uz: "“I stayed in a small guesthouse that is very close to the Registan” — kichik mehmon uyida." },
      },
      {
        id: "a2-blog-read-q2", kind: "mc",
        instr: { en: "Choose the correct answer about the post.", ru: "Выберите правильный ответ о посте.", uz: "Post haqida to‘g‘ri javobni tanlang." },
        prompt: "Why did Olga's feet hurt?",
        options: ["She walked a lot.", "Her shoes were too small.", "She fell at the bazaar."], answer: 0,
        hint: { en: "“I walked so much that…”", ru: "«I walked so much that…»", uz: "“I walked so much that…”" },
        why: { en: "“I walked so much that my feet hurt!”", ru: "«I walked so much that my feet hurt!» — она много ходила.", uz: "“I walked so much that my feet hurt!” — u ko‘p yurdi." },
      },
      {
        id: "a2-blog-read-q3", kind: "fill",
        instr: { en: "Write the linker: and, but, so or because.", ru: "Впишите связку: and, but, so или because.", uz: "Bog‘lovchini yozing: and, but, so yoki because." },
        prompt: "There were almost no tourists, ___ it was very quiet.",
        answer: ["so"],
        tr: { ru: "Туристов почти не было, поэтому было очень тихо.", uz: "Sayyohlar deyarli yo‘q edi, shuning uchun juda sokin edi." },
        hint: { en: "Quiet is the result.", ru: "Тишина — это результат.", uz: "Sokinlik — natija." },
        why: { en: "Result → so.", ru: "Результат → so (поэтому).", uz: "Natija → so (shuning uchun)." },
      },
      {
        id: "a2-blog-read-q4", kind: "fix", instr: FIX,
        sentence: "Samarkand is a city who I always wanted to visit.", at: 4, answer: ["which", "that"],
        hint: { en: "A city is not a person.", ru: "Город — не человек.", uz: "Shahar — odam emas." },
        why: { en: "who is only for people. A city is a thing, and visit needs an object (visit the city), so use which or that: a city which I always wanted to visit.", ru: "who — только для людей. Город — не человек, а после visit нужно дополнение (visit the city), поэтому which или that: a city which I always wanted to visit.", uz: "who faqat odamlar uchun. Shahar — odam emas, visit esa to‘ldiruvchi talab qiladi (visit the city), shuning uchun which yoki that: a city which I always wanted to visit." },
      },
      {
        id: "a2-blog-read-q5", kind: "order", instr: ORDER,
        words: ["It", "was", "crowded,", "but", "people", "were", "friendly."],
        tr: { ru: "Там было многолюдно, но люди были дружелюбными.", uz: "U yer gavjum edi, lekin odamlar do‘stona edi." },
        hint: { en: "Negative idea + but + positive idea.", ru: "Минус + but + плюс.", uz: "Salbiy fikr + but + ijobiy fikr." },
        why: { en: "It was crowded, but people were friendly. — but joins two contrasting ideas.", ru: "It was crowded, but people were friendly. — but соединяет две противоположные мысли.", uz: "It was crowded, but people were friendly. — but ikki qarama-qarshi fikrni bog‘laydi." },
      },
    ],
  },
  {
    id: "a2-email-write", level: "a2", unit: "a2-u16", title: "Writing: an informal email",
    mins: 25, skills: ["writing", "reading", "vocabulary"],
    goal: {
      en: "You will be able to write an informal email to a friend of 80–100 words: greet them, say why you are writing, give your news, ask questions and close it, joining your ideas with and, but, so, because and also.",
      ru: "Вы научитесь писать неформальное письмо другу на 80–100 слов: поздороваться, объяснить, зачем пишете, рассказать новости, задать вопросы и попрощаться, соединяя мысли словами and, but, so, because и also.",
      uz: "Siz do‘stingizga 80–100 so‘zli norasmiy xat yoza olasiz: salomlashish, nima uchun yozayotganingizni aytish, yangiliklaringizni aytib berish, savollar berish va xatni yakunlash, fikrlarni and, but, so, because va also bilan bog‘lash.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "The five parts of an informal email", ru: "Пять частей неформального письма", uz: "Norasmiy xatning beshta qismi" },
        body: {
          en: "An informal email to a friend has five parts. 1) Greeting: Hi Sara, / Hello Tom, / Dear Anna, (with a comma). 2) Opening: Thanks for your email. / How are you? / Sorry I didn't write earlier. 3) Reason for writing: I'm writing to tell you… / I'm writing because…. 4) News and questions, in one or two short paragraphs: Guess what? I…. / How's your new job? 5) Closing: Write soon! / Hope to hear from you soon. Then Best wishes, / Love, / See you soon, and your name on a new line.",
          ru: "Неформальное письмо другу состоит из пяти частей. 1) Приветствие: Hi Sara, / Hello Tom, / Dear Anna, (с запятой). 2) Начало: Thanks for your email. (Спасибо за письмо.) / How are you? / Sorry I didn't write earlier. (Извини, что не написал раньше.) 3) Причина письма: I'm writing to tell you… (Пишу, чтобы рассказать…) / I'm writing because…. 4) Новости и вопросы — один-два коротких абзаца: Guess what? I…. (Представляешь? Я…) / How's your new job? 5) Завершение: Write soon! (Пиши скорее!) / Hope to hear from you soon. Затем Best wishes, / Love, / See you soon, и имя на новой строке.",
          uz: "Do‘stga yoziladigan norasmiy xat beshta qismdan iborat. 1) Salomlashish: Hi Sara, / Hello Tom, / Dear Anna, (vergul bilan). 2) Kirish: Thanks for your email. (Xating uchun rahmat.) / How are you? / Sorry I didn't write earlier. (Oldinroq yozmaganim uchun uzr.) 3) Yozish sababi: I'm writing to tell you… (Senga … haqida aytish uchun yozyapman) / I'm writing because…. 4) Yangiliklar va savollar — bir-ikki qisqa xatboshida: Guess what? I…. (Bilasanmi? Men…) / How's your new job? 5) Yakun: Write soon! (Tezroq yoz!) / Hope to hear from you soon. Keyin Best wishes, / Love, / See you soon, va yangi qatorda ismingiz.",
        },
        rules: [
          { en: "1 Greeting: Hi + name + comma → Hi Sara,", ru: "1 Приветствие: Hi + имя + запятая → Hi Sara,", uz: "1 Salomlashish: Hi + ism + vergul → Hi Sara," },
          { en: "2 Opening: Thanks for your email. · How are you? · Sorry I didn't write earlier.", ru: "2 Начало: Thanks for your email. · How are you? · Sorry I didn't write earlier.", uz: "2 Kirish: Thanks for your email. · How are you? · Sorry I didn't write earlier." },
          { en: "3 Reason: I'm writing to tell you… · I'm writing to ask you… · I'm writing because…", ru: "3 Причина: I'm writing to tell you… · I'm writing to ask you… · I'm writing because…", uz: "3 Sabab: I'm writing to tell you… · I'm writing to ask you… · I'm writing because…" },
          { en: "4 News + 1–2 questions: Guess what? … · How's your…? · Are you free on…?", ru: "4 Новости + 1–2 вопроса: Guess what? … · How's your…? · Are you free on…?", uz: "4 Yangiliklar + 1–2 savol: Guess what? … · How's your…? · Are you free on…?" },
          { en: "5 Closing: Write soon! → Best wishes, / Love, → your name.", ru: "5 Завершение: Write soon! → Best wishes, / Love, → ваше имя.", uz: "5 Yakun: Write soon! → Best wishes, / Love, → ismingiz." },
        ],
        pattern: "Hi Sara, → Thanks for… → I'm writing to… → news + questions → Write soon! → Best wishes, Timur",
      },
      {
        t: "explain",
        head: { en: "Joining ideas: and, but, so, because, also", ru: "Соединяем мысли: and, but, so, because, also", uz: "Fikrlarni bog‘lash: and, but, so, because, also" },
        body: {
          en: "Short sentences are fine, but a good email joins some of them. And adds: I went to Bukhara and visited my aunt. But shows a contrast: The hotel was nice, but the food was bad. So gives a result: I was busy, so I didn't write. Because gives a reason: I didn't write because I was busy. Put a comma before but and so when they join two sentences. Also goes before the main verb (I also met Tom) but after be (I'm also tired). Don't start a sentence with Because or put because and so in the same sentence.",
          ru: "Короткие предложения — это нормально, но в хорошем письме некоторые из них соединены. And добавляет: I went to Bukhara and visited my aunt. But — противопоставление: The hotel was nice, but the food was bad. So — результат («поэтому»): I was busy, so I didn't write. Because — причина («потому что»): I didn't write because I was busy. Перед but и so ставьте запятую, когда они соединяют два предложения. Also стоит перед основным глаголом (I also met Tom), но после be (I'm also tired). Не начинайте отдельное предложение с Because и не ставьте because и so в одно предложение (по-русски «так как…, поэтому» можно, по-английски — нет).",
          uz: "Qisqa gaplar ham yaxshi, lekin yaxshi xatda ularning ba’zilari bog‘lanadi. And qo‘shadi: I went to Bukhara and visited my aunt. But — qarama-qarshilik: The hotel was nice, but the food was bad. So — natija (“shuning uchun”): I was busy, so I didn't write. Because — sabab (“chunki”): I didn't write because I was busy. but va so ikki gapni bog‘laganda, ulardan oldin vergul qo‘ying. Also asosiy fe’ldan oldin (I also met Tom), lekin be dan keyin keladi (I'm also tired). Gapni Because bilan alohida boshlamang va bitta gapda because va so ni birga ishlatmang.",
        },
        rules: [
          { en: "…, but … (contrast) · …, so … (result) · … because … (reason).", ru: "…, but … (противопоставление) · …, so … (результат) · … because … (причина).", uz: "…, but … (qarama-qarshilik) · …, so … (natija) · … because … (sabab)." },
          { en: "also: before the main verb (I also play chess), after be (She's also a teacher).", ru: "also: перед основным глаголом (I also play chess), после be (She's also a teacher).", uz: "also: asosiy fe’ldan oldin (I also play chess), be dan keyin (She's also a teacher)." },
          { en: "NOT: Because I was busy, so I didn't write. → choose one linker.", ru: "НЕ: Because I was busy, so I didn't write. → выберите одну связку.", uz: "XATO: Because I was busy, so I didn't write. → bitta bog‘lovchini tanlang." },
        ],
        pattern: "reason + so + result · result + because + reason",
      },
      {
        t: "explain",
        head: { en: "Informal style: what to use and what NOT to use", ru: "Неформальный стиль: что использовать и чего НЕ использовать", uz: "Norasmiy uslub: nima ishlatiladi va nima ishlatilMAYDI" },
        body: {
          en: "Write to a friend like you speak to them. Use contractions (I'm, can't, didn't), short questions (How about you?) and the odd exclamation mark (Guess what!). Do NOT use formal phrases from business letters: Dear Sir or Madam, I am writing to inform you, Yours faithfully. Write short paragraphs: one idea in each. Before you send it, check three things: did you answer your friend's questions, did you ask at least one question, and did you close the email?",
          ru: "Пишите другу так, как вы с ним говорите. Используйте сокращения (I'm, can't, didn't), короткие вопросы (How about you? — А ты?) и иногда восклицательный знак (Guess what!). НЕ используйте официальные фразы из деловых писем: Dear Sir or Madam, I am writing to inform you, Yours faithfully. Пишите короткими абзацами: одна мысль — один абзац. Перед отправкой проверьте три вещи: ответили ли вы на вопросы друга, задали ли хотя бы один вопрос и завершили ли письмо?",
          uz: "Do‘stingizga u bilan qanday gaplashsangiz, shunday yozing. Qisqartmalardan (I'm, can't, didn't), qisqa savollardan (How about you? — Sen-chi?) va ba’zan undov belgisidan (Guess what!) foydalaning. Rasmiy xatlardagi iboralarni ISHLATMANG: Dear Sir or Madam, I am writing to inform you, Yours faithfully. Qisqa xatboshilar bilan yozing: har birida bitta fikr. Yuborishdan oldin uch narsani tekshiring: do‘stingizning savollariga javob berdingizmi, kamida bitta savol berdingizmi va xatni yakunladingizmi?",
        },
        rules: [
          { en: "Informal ✓: Hi Tom, · Thanks for your email! · I can't wait! · Love, / Best wishes,", ru: "Неформально ✓: Hi Tom, · Thanks for your email! · I can't wait! · Love, / Best wishes,", uz: "Norasmiy ✓: Hi Tom, · Thanks for your email! · I can't wait! · Love, / Best wishes," },
          { en: "Too formal for a friend ✗: Dear Sir or Madam · I am writing to inform you · Yours faithfully", ru: "Слишком официально для друга ✗: Dear Sir or Madam · I am writing to inform you · Yours faithfully", uz: "Do‘st uchun juda rasmiy ✗: Dear Sir or Madam · I am writing to inform you · Yours faithfully" },
          { en: "Check: answer their questions · ask a question · close the email.", ru: "Проверьте: ответили на вопросы · задали вопрос · завершили письмо.", uz: "Tekshiring: savollarga javob berdingiz · savol berdingiz · xatni yakunladingiz." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "Hi Sara, thanks for your email and the lovely photos!", tr: { ru: "Привет, Сара! Спасибо за письмо и чудесные фотографии!", uz: "Salom, Sara! Xating va chiroyli suratlaring uchun rahmat!" }, hl: "thanks for your email" },
          { en: "Sorry I didn't write earlier, but I was very busy with exams.", tr: { ru: "Извини, что не написал раньше: я был очень занят экзаменами.", uz: "Oldinroq yozmaganim uchun uzr, imtihonlar bilan juda band edim." }, hl: "Sorry I didn't write earlier" },
          {
            en: "I'm writing to tell you some great news.", tr: { ru: "Пишу, чтобы рассказать тебе отличную новость.", uz: "Senga ajoyib yangilik aytish uchun yozyapman." }, hl: "I'm writing to tell you",
            note: { en: "writing TO tell (to + verb shows the purpose), not “for tell”.", ru: "writing TO tell (to + глагол — цель), а не «for tell».", uz: "writing TO tell (to + fe’l — maqsad), “for tell” emas." },
          },
          { en: "Guess what? I passed my driving test!", tr: { ru: "Представляешь? Я сдал экзамен по вождению!", uz: "Bilasanmi? Haydovchilik imtihonidan o‘tdim!" }, hl: "Guess what?" },
          { en: "I was ill last week, so I didn't go to school.", tr: { ru: "На прошлой неделе я болел, поэтому не ходил в школу.", uz: "O‘tgan hafta kasal edim, shuning uchun maktabga bormadim." }, hl: ", so" },
          { en: "We're moving to Tashkent because my dad has a new job there.", tr: { ru: "Мы переезжаем в Ташкент, потому что у папы там новая работа.", uz: "Toshkentga ko‘chyapmiz, chunki dadam u yerda yangi ishga kirdi." }, hl: "because" },
          {
            en: "I also started guitar lessons.", tr: { ru: "А ещё я начал заниматься на гитаре.", uz: "Gitara darslariga ham qatnay boshladim." }, hl: "also",
            note: { en: "also before the main verb (started).", ru: "also перед основным глаголом (started).", uz: "also asosiy fe’ldan (started) oldin." },
          },
          { en: "How's your new school? Do you like your teachers?", tr: { ru: "Как твоя новая школа? Тебе нравятся учителя?", uz: "Yangi maktabing qalay? O‘qituvchilaring yoqyaptimi?" }, hl: "How's your new school?" },
          { en: "By the way, are you free next Saturday?", tr: { ru: "Кстати, ты свободен в следующую субботу?", uz: "Aytgancha, keyingi shanba bo‘shmisan?" }, hl: "By the way" },
          { en: "I can't wait to see you!", tr: { ru: "Не могу дождаться встречи с тобой!", uz: "Seni ko‘rishga sabrim chidamayapti!" }, hl: "I can't wait" },
          { en: "Write soon and tell me all your news. Best wishes, Timur", tr: { ru: "Пиши скорее и расскажи все свои новости. С наилучшими пожеланиями, Тимур", uz: "Tezroq yoz va barcha yangiliklaringni aytib ber. Eng yaxshi tilaklar bilan, Temur" }, hl: "Write soon" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "news", ipa: "/njuːz/", pos: "noun", def: { en: "new information about something that happened; it takes a singular verb", ru: "новая информация о том, что произошло; глагол в единственном числе", uz: "sodir bo‘lgan voqea haqida yangi ma’lumot; fe’l birlikda" }, tr: { ru: "новости", uz: "yangilik" }, ex: "I have some good news: I've got a new job!", exTr: { ru: "У меня хорошие новости: у меня новая работа!", uz: "Yaxshi yangiligim bor: yangi ishga kirdim!" } },
          { w: "reply", ipa: "/rɪˈplaɪ/", pos: "verb", def: { en: "to answer a letter, email or message", ru: "ответить на письмо или сообщение", uz: "xat yoki xabarga javob berish" }, tr: { ru: "ответить", uz: "javob bermoq" }, ex: "Sorry, I forgot to reply to your message.", exTr: { ru: "Извини, я забыл ответить на твоё сообщение.", uz: "Kechir, xabaringga javob berishni unutibman." } },
          { w: "Guess what?", ipa: "/ˌɡes ˈwɒt/", pos: "phrase", def: { en: "said before surprising news", ru: "говорят перед неожиданной новостью", uz: "kutilmagan yangilikdan oldin aytiladi" }, tr: { ru: "Представляешь?", uz: "Bilasanmi?" }, ex: "Guess what? We won the match!", exTr: { ru: "Представляешь? Мы выиграли матч!", uz: "Bilasanmi? O‘yinda yutdik!" } },
          { w: "by the way", ipa: "/ˌbaɪ ðə ˈweɪ/", pos: "phrase", def: { en: "used to start a new topic", ru: "используется, чтобы перейти к новой теме", uz: "yangi mavzuni boshlash uchun ishlatiladi" }, tr: { ru: "кстати", uz: "aytgancha" }, ex: "By the way, Aziz says hello.", exTr: { ru: "Кстати, Азиз передаёт привет.", uz: "Aytgancha, Aziz salom aytyapti." } },
          { w: "can't wait", ipa: "/ˌkɑːnt ˈweɪt/", pos: "phrase", def: { en: "to be very excited about something in the future", ru: "очень ждать чего-то в будущем", uz: "kelajakdagi biror narsani juda intiqlik bilan kutish" }, tr: { ru: "не могу дождаться", uz: "sabrim chidamayapti" }, ex: "I can't wait for the summer holidays!", exTr: { ru: "Не могу дождаться летних каникул!", uz: "Yozgi ta’tilni intiqlik bilan kutyapman!" } },
          { w: "hope", ipa: "/həʊp/", pos: "verb", def: { en: "to want something to happen", ru: "желать, чтобы что-то произошло", uz: "biror narsa bo‘lishini xohlash" }, tr: { ru: "надеяться", uz: "umid qilmoq" }, ex: "I hope you're well.", exTr: { ru: "Надеюсь, у тебя всё хорошо.", uz: "Umid qilamanki, yaxshisan." } },
          { w: "invite", ipa: "/ɪnˈvaɪt/", pos: "verb", def: { en: "to ask someone to come to an event", ru: "просить кого-то прийти на мероприятие", uz: "birovni tadbirga kelishga chaqirish" }, tr: { ru: "приглашать", uz: "taklif qilmoq" }, ex: "I want to invite you to my birthday party.", exTr: { ru: "Хочу пригласить тебя на свой день рождения.", uz: "Seni tug‘ilgan kunimga taklif qilmoqchiman." } },
          { w: "miss", ipa: "/mɪs/", pos: "verb", def: { en: "to feel sad because someone is not with you", ru: "грустить, потому что кого-то нет рядом", uz: "kimdir yoningizda bo‘lmagani uchun qayg‘urish" }, tr: { ru: "скучать", uz: "sog‘inmoq" }, ex: "We all miss you very much.", exTr: { ru: "Мы все очень по тебе скучаем.", uz: "Hammamiz seni juda sog‘indik." } },
          { w: "plans", ipa: "/plænz/", pos: "noun", def: { en: "things you have decided to do in the future", ru: "то, что вы решили сделать в будущем", uz: "kelajakda qilishga qaror qilgan narsalaringiz" }, tr: { ru: "планы", uz: "rejalar" }, ex: "What are your plans for the summer?", exTr: { ru: "Какие у тебя планы на лето?", uz: "Yozga qanday rejalaring bor?" } },
          { w: "Write soon!", ipa: "/ˌraɪt ˈsuːn/", pos: "phrase", def: { en: "a friendly way to ask for a reply", ru: "дружеская просьба ответить", uz: "javob so‘rashning do‘stona usuli" }, tr: { ru: "Пиши скорее!", uz: "Tezroq yoz!" }, ex: "That's all for now. Write soon!", exTr: { ru: "Пока всё. Пиши скорее!", uz: "Hozircha shu. Tezroq yoz!" } },
          { w: "Best wishes,", ipa: "/ˌbest ˈwɪʃ.ɪz/", pos: "phrase", def: { en: "a friendly way to end an email", ru: "дружеская фраза в конце письма", uz: "xatni do‘stona yakunlash iborasi" }, tr: { ru: "С наилучшими пожеланиями,", uz: "Eng yaxshi tilaklar bilan," }, ex: "Best wishes, Dilnoza", exTr: { ru: "С наилучшими пожеланиями, Дильноза", uz: "Eng yaxshi tilaklar bilan, Dilnoza" } },
          { w: "Love,", ipa: "/lʌv/", pos: "phrase", def: { en: "a warm way to end an email to family or a close friend", ru: "тёплое завершение письма родным или близкому другу", uz: "oila a’zosi yoki yaqin do‘stga xatni iliq yakunlash" }, tr: { ru: "Целую, / С любовью,", uz: "Mehr bilan," }, ex: "Love, Madina", exTr: { ru: "Целую, Мадина", uz: "Mehr bilan, Madina" } },
        ],
      },
      {
        t: "reading",
        title: "Model email: Timur writes to Sara",
        text: "Hi Sara,\n\nThanks for your email and the photos from London. They're great! Sorry I didn't reply earlier, but I was very busy with exams.\n\nI'm writing because I have some big news. Guess what? I passed my English exam, so next summer I'm going to do a language course in Manchester! The course is three weeks long, and I'm going to stay with a family who live near the city centre.\n\nI also have a question. Is Manchester far from London? Maybe we can meet at the weekend. I really want to see the places that you write about in your emails.\n\nHow's your new job? Do you still take the bus to work every day?\n\nWrite soon and tell me all your news!\n\nBest wishes,\nTimur",
        tr: {
          ru: "Привет, Сара!\n\nСпасибо за письмо и фотографии из Лондона. Они отличные! Извини, что не ответил раньше: я был очень занят экзаменами.\n\nЯ пишу, потому что у меня большая новость. Представляешь? Я сдал экзамен по английскому, поэтому следующим летом поеду на языковые курсы в Манчестер! Курс длится три недели, и я буду жить в семье, которая живёт недалеко от центра города.\n\nУ меня также есть вопрос. Манчестер далеко от Лондона? Может, встретимся на выходных? Мне очень хочется увидеть места, о которых ты пишешь в своих письмах.\n\nКак твоя новая работа? Ты всё ещё ездишь на работу на автобусе каждый день?\n\nПиши скорее и расскажи все свои новости!\n\nС наилучшими пожеланиями,\nТимур",
          uz: "Salom, Sara!\n\nXating va Londondan yuborgan suratlaring uchun rahmat. Ular ajoyib! Oldinroq javob bermaganim uchun uzr, imtihonlar bilan juda band edim.\n\nSenga yozyapman, chunki katta yangiligim bor. Bilasanmi? Ingliz tili imtihonidan o‘tdim, shuning uchun kelasi yozda Manchesterga til kursiga boraman! Kurs uch hafta davom etadi va men shahar markazi yaqinida yashaydigan bir oilanikida turaman.\n\nYana bir savolim bor. Manchester Londondan uzoqmi? Balki dam olish kunlari uchrasharmiz. Xatlaringda yozadigan joylarni juda ko‘rgim keladi.\n\nYangi ishing qalay? Hali ham har kuni ishga avtobusda borasanmi?\n\nTezroq yoz va barcha yangiliklaringni aytib ber!\n\nEng yaxshi tilaklar bilan,\nTemur",
        },
        note: {
          en: "Find the five parts: greeting, opening, reason for writing, news and questions, closing. Underline and, but, so, because and also.",
          ru: "Найдите пять частей: приветствие, начало, причину письма, новости и вопросы, завершение. Подчеркните and, but, so, because и also.",
          uz: "Beshta qismni toping: salomlashish, kirish, yozish sababi, yangiliklar va savollar, yakun. and, but, so, because va also ning tagiga chizing.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Dear Sir, how are you? It's Timur!", right: "Hi Tom, how are you? It's Timur!",
            why: { en: "Dear Sir is for formal letters to people you don't know. Use Hi + name for a friend.", ru: "Dear Sir — для официальных писем незнакомым людям. Другу пишут Hi + имя.", uz: "Dear Sir — notanish odamlarga rasmiy xatlar uchun. Do‘stga Hi + ism deb yoziladi." },
          },
          {
            wrong: "I'm writing for tell you my news.", right: "I'm writing to tell you my news.",
            why: { en: "To show the purpose, use to + verb, not for + verb.", ru: "Цель выражается через to + глагол, а не for + глагол (калька с «для того чтобы»).", uz: "Maqsad to + fe’l bilan ifodalanadi, for + fe’l bilan emas." },
          },
          {
            wrong: "I want to say you about my holiday.", right: "I want to tell you about my holiday.",
            why: { en: "tell + person: tell you, tell me. say doesn't take a person directly (say to you / say hello).", ru: "tell + человек: tell you, tell me. После say человек сразу не ставится (say to you / say hello). «Сказать тебе» = tell you.", uz: "tell + odam: tell you, tell me. say dan keyin odam to‘g‘ridan-to‘g‘ri kelmaydi (say to you / say hello). “Senga aytmoq” = tell you." },
          },
          {
            wrong: "Waiting your answer.", right: "Write soon! / Hope to hear from you soon.",
            why: { en: "“Waiting your answer” is a direct translation of жду ответа / javobingni kutaman. Use Write soon! or Hope to hear from you soon.", ru: "«Waiting your answer» — дословный перевод «Жду ответа». По-английски: Write soon! или Hope to hear from you soon.", uz: "“Waiting your answer” — “Javobingni kutaman” ning so‘zma-so‘z tarjimasi. Inglizchada: Write soon! yoki Hope to hear from you soon." },
          },
          {
            wrong: "I am also like football.", right: "I also like football.",
            why: { en: "With a normal verb, use also before the verb and no am. (I'm also busy is correct, because there is no other verb.)", ru: "С обычным глаголом also ставится перед глаголом, а am не нужно. (I'm also busy — верно, там нет другого глагола.)", uz: "Oddiy fe’l bilan also fe’ldan oldin keladi va am kerak emas. (I'm also busy — to‘g‘ri, chunki boshqa fe’l yo‘q.)" },
          },
          {
            wrong: "Because I was busy, so I didn't write.", right: "I was busy, so I didn't write.",
            why: { en: "Use one linker, not two: …, so … OR I didn't write because I was busy.", ru: "Нужна одна связка, а не две: …, so … ИЛИ I didn't write because I was busy.", uz: "Ikkita emas, bitta bog‘lovchi kerak: …, so … YOKI I didn't write because I was busy." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-email-write-e1", kind: "mc", instr: CHOOSE,
          prompt: "Which greeting is best for an email to a friend?",
          options: ["Hi Tom,", "Dear Sir or Madam,", "To Mr Tom Brown,"], answer: 0,
          wrong: {
            1: { en: "This is for formal letters when you don't know the name.", ru: "Это для официальных писем, когда имя неизвестно.", uz: "Bu ism noma’lum bo‘lgan rasmiy xatlar uchun." },
            2: { en: "Too formal for a friend.", ru: "Слишком официально для друга.", uz: "Do‘st uchun juda rasmiy." },
          },
          hint: { en: "Friends are informal.", ru: "С друзьями — неформально.", uz: "Do‘stlar bilan — norasmiy." },
          why: { en: "Hi + name + comma is the usual informal greeting.", ru: "Hi + имя + запятая — обычное неформальное приветствие.", uz: "Hi + ism + vergul — odatiy norasmiy salomlashish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-email-write-e2", kind: "mc", instr: CHOOSE,
          prompt: "Which is a good way to end an email to a friend?",
          options: ["Yours faithfully,", "Best wishes,", "Goodbye forever,"], answer: 1,
          wrong: {
            0: { en: "Yours faithfully is for very formal letters.", ru: "Yours faithfully — для очень официальных писем.", uz: "Yours faithfully — juda rasmiy xatlar uchun." },
            2: { en: "This sounds like you never want to see them again!", ru: "Это звучит так, будто вы больше никогда не хотите видеться!", uz: "Bu boshqa hech qachon ko‘rishmaslik kabi eshitiladi!" },
          },
          hint: { en: "Friendly and common.", ru: "Дружелюбно и часто встречается.", uz: "Do‘stona va ko‘p ishlatiladi." },
          why: { en: "Best wishes, (or Love, / See you soon,) + your name.", ru: "Best wishes, (или Love, / See you soon,) + ваше имя.", uz: "Best wishes, (yoki Love, / See you soon,) + ismingiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-email-write-e3", kind: "match",
          instr: { en: "Match each sentence with its part of the email.", ru: "Соедините каждое предложение с частью письма.", uz: "Har bir gapni xatning qismi bilan moslang." },
          pairs: [
            { en: "Hi Anna,", m: { en: "greeting", ru: "приветствие", uz: "salomlashish" } },
            { en: "Thanks for your email.", m: { en: "opening", ru: "начало письма", uz: "kirish" } },
            { en: "I'm writing to tell you about my new flat.", m: { en: "reason for writing", ru: "причина письма", uz: "yozish sababi" } },
            { en: "How's your new school?", m: { en: "question to your friend", ru: "вопрос другу", uz: "do‘stga savol" } },
            { en: "Write soon!", m: { en: "closing", ru: "завершение", uz: "yakun" } },
          ],
          hint: { en: "Think of the five parts in order.", ru: "Вспомните пять частей по порядку.", uz: "Beshta qismni tartib bilan eslang." },
          why: { en: "greeting → opening → reason → news and questions → closing.", ru: "приветствие → начало → причина → новости и вопросы → завершение.", uz: "salomlashish → kirish → sabab → yangiliklar va savollar → yakun." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-email-write-e4", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Thanks ___ your email and the photos!",
          answer: ["for"],
          tr: { ru: "Спасибо за письмо и фотографии!", uz: "Xating va suratlar uchun rahmat!" },
          hint: { en: "Thanks ___ + noun.", ru: "Thanks ___ + существительное.", uz: "Thanks ___ + ot." },
          why: { en: "Thanks for + noun: Thanks for your email.", ru: "Thanks for + существительное: Thanks for your email.", uz: "Thanks for + ot: Thanks for your email." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-email-write-e5", kind: "fill",
          instr: { en: "Write the linker: and, but, so or because.", ru: "Впишите связку: and, but, so или because.", uz: "Bog‘lovchini yozing: and, but, so yoki because." },
          prompt: "I was very busy last week, ___ I didn't reply to your email.",
          answer: ["so"],
          tr: { ru: "На прошлой неделе я был очень занят, поэтому не ответил на твоё письмо.", uz: "O‘tgan hafta juda band edim, shuning uchun xatingga javob bermadim." },
          hint: { en: "Not replying is the result.", ru: "Не ответил — это результат.", uz: "Javob bermaslik — natija." },
          why: { en: "reason, so + result: I was busy, so I didn't reply.", ru: "причина, so + результат: I was busy, so I didn't reply.", uz: "sabab, so + natija: I was busy, so I didn't reply." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-email-write-e6", kind: "fill",
          instr: { en: "Write the linker: and, but, so or because.", ru: "Впишите связку: and, but, so или because.", uz: "Bog‘lovchini yozing: and, but, so yoki because." },
          prompt: "I can't come to your party ___ I have an exam on Monday.",
          answer: ["because"],
          tr: { ru: "Я не смогу прийти на твою вечеринку, потому что у меня экзамен в понедельник.", uz: "Bazmingga kela olmayman, chunki dushanba kuni imtihonim bor." },
          hint: { en: "The exam is the reason.", ru: "Экзамен — это причина.", uz: "Imtihon — sabab." },
          why: { en: "result + because + reason.", ru: "результат + because + причина.", uz: "natija + because + sabab." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-email-write-e7", kind: "fill",
          instr: { en: "Write the linker: and, but, so or because.", ru: "Впишите связку: and, but, so или because.", uz: "Bog‘lovchini yozing: and, but, so yoki because." },
          prompt: "The hotel was really nice, ___ the food was terrible.",
          answer: ["but"],
          tr: { ru: "Гостиница была очень хорошей, но еда — ужасной.", uz: "Mehmonxona juda yaxshi edi, lekin ovqat dahshatli edi." },
          hint: { en: "One good thing, one bad thing.", ru: "Одно хорошее, одно плохое.", uz: "Bitta yaxshi, bitta yomon narsa." },
          why: { en: "but shows a contrast: nice ↔ terrible.", ru: "but показывает противопоставление: nice ↔ terrible.", uz: "but qarama-qarshilikni ko‘rsatadi: nice ↔ terrible." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-email-write-e8", kind: "order", instr: ORDER,
          words: ["I'm", "writing", "to", "tell", "you", "some", "news."], extra: ["for"],
          tr: { ru: "Пишу, чтобы рассказать тебе новости.", uz: "Senga yangilik aytish uchun yozyapman." },
          hint: { en: "I'm writing + to + verb. One word is extra.", ru: "I'm writing + to + глагол. Одно слово лишнее.", uz: "I'm writing + to + fe’l. Bitta so‘z ortiqcha." },
          why: { en: "I'm writing to tell you some news. — to + verb shows the purpose, so for is extra.", ru: "I'm writing to tell you some news. — to + глагол выражает цель, поэтому for лишнее.", uz: "I'm writing to tell you some news. — to + fe’l maqsadni bildiradi, shuning uchun for ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-email-write-e9", kind: "order", instr: ORDER_Q,
          words: ["How's", "your", "new", "job", "going?"],
          tr: { ru: "Как дела на новой работе?", uz: "Yangi ishing qanday ketyapti?" },
          hint: { en: "How's + your + noun + going?", ru: "How's + your + существительное + going?", uz: "How's + your + ot + going?" },
          why: { en: "How's your new job going? — a friendly question for the news part.", ru: "How's your new job going? — дружеский вопрос для части с новостями.", uz: "How's your new job going? — yangiliklar qismi uchun do‘stona savol." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-email-write-e10", kind: "fix", instr: FIX,
          sentence: "I want to say you about my new flat.", at: 3, answer: ["tell"],
          hint: { en: "Which verb takes a person directly: say or tell?", ru: "Какой глагол принимает человека напрямую: say или tell?", uz: "Qaysi fe’ldan keyin odam to‘g‘ridan-to‘g‘ri keladi: say yoki tell?" },
          why: { en: "tell + person: I want to tell you about my new flat.", ru: "tell + человек: I want to tell you about my new flat.", uz: "tell + odam: I want to tell you about my new flat." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-email-write-e11", kind: "fix", instr: FIX,
          sentence: "I am writing for invite you to my birthday party.", at: 3, answer: ["to"],
          hint: { en: "Purpose: ___ + verb.", ru: "Цель: ___ + глагол.", uz: "Maqsad: ___ + fe’l." },
          why: { en: "to + verb shows the purpose: I am writing to invite you.", ru: "to + глагол выражает цель: I am writing to invite you.", uz: "to + fe’l maqsadni bildiradi: I am writing to invite you." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-email-write-e12", kind: "fix", instr: FIX,
          sentence: "Thank you for you email and the photos.", at: 3, answer: ["your"],
          hint: { en: "Whose email? Possessive word.", ru: "Чьё письмо? Нужно притяжательное слово.", uz: "Kimning xati? Egalik so‘zi kerak." },
          why: { en: "your email (possessive), not you email.", ru: "your email (притяжательное местоимение), а не you email.", uz: "your email (egalik olmoshi), you email emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-email-write-e13", kind: "multi",
          instr: { en: "Choose ALL the phrases that are good for an email to a friend.", ru: "Выберите ВСЕ фразы, которые подходят для письма другу.", uz: "Do‘stga xat uchun mos BARCHA iboralarni tanlang." },
          prompt: "Which phrases sound friendly and informal?",
          options: ["Guess what?", "Write soon!", "Yours faithfully,", "I am writing to inform you that", "Hope you're well."], answer: [0, 1, 4],
          hint: { en: "Two of them are from business letters.", ru: "Две фразы — из деловых писем.", uz: "Ulardan ikkitasi rasmiy xatlardan." },
          why: {
            en: "Guess what?, Write soon! and Hope you're well. are informal. Yours faithfully and I am writing to inform you are for formal letters.",
            ru: "Guess what?, Write soon! и Hope you're well. — неформальные. Yours faithfully и I am writing to inform you — для официальных писем.",
            uz: "Guess what?, Write soon! va Hope you're well. — norasmiy. Yours faithfully va I am writing to inform you — rasmiy xatlar uchun.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-email-write-e14", kind: "mc",
          instr: { en: "Read Timur's email and choose the correct answer.", ru: "Прочитайте письмо Тимура и выберите правильный ответ.", uz: "Temurning xatini o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Why is Timur writing to Sara?",
          options: ["To tell her his news and ask some questions", "To say sorry for a big mistake", "To invite her to Tashkent"], answer: 0,
          hint: { en: "Find “I'm writing because…”.", ru: "Найдите «I'm writing because…».", uz: "“I'm writing because…” ni toping." },
          why: { en: "“I'm writing because I have some big news.” He also asks about Manchester and her job.", ru: "«I'm writing because I have some big news». Он также спрашивает про Манчестер и её работу.", uz: "“I'm writing because I have some big news”. U Manchester va Saraning ishi haqida ham so‘raydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-email-write-e15", kind: "mc",
          instr: { en: "Read Timur's email and choose the correct answer.", ru: "Прочитайте письмо Тимура и выберите правильный ответ.", uz: "Temurning xatini o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Where is Timur going to stay in Manchester?",
          options: ["With a family who live near the centre", "In a hotel near the station", "With Sara in London"], answer: 0,
          hint: { en: "Look for who.", ru: "Найдите who.", uz: "who ni toping." },
          why: { en: "“I'm going to stay with a family who live near the city centre.”", ru: "«I'm going to stay with a family who live near the city centre» — в семье недалеко от центра.", uz: "“I'm going to stay with a family who live near the city centre” — markaz yaqinidagi oilada." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-email-write-e16", kind: "listen", instr: LISTEN,
          say: "Hi Madina, it's Anna. Thanks for your email! Sorry I didn't write back sooner. I was in Moscow for my sister's wedding.",
          prompt: "Why didn't Anna write back sooner?",
          options: ["She was at her sister's wedding.", "She was ill.", "She lost her phone."], answer: 0,
          hint: { en: "Listen to the last sentence.", ru: "Слушайте последнее предложение.", uz: "Oxirgi gapga quloq soling." },
          why: { en: "“I was in Moscow for my sister's wedding.”", ru: "«I was in Moscow for my sister's wedding» — она была на свадьбе сестры.", uz: "“I was in Moscow for my sister's wedding” — u opasining to‘yida edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-email-write-e17", kind: "dict", instr: DICT,
          say: "Write soon and tell me all your news!",
          answer: ["Write soon and tell me all your news!", "Write soon and tell me all your news."],
          hint: { en: "Eight words. tell + me.", ru: "Восемь слов. tell + me.", uz: "Sakkiz so‘z. tell + me." },
          why: { en: "Write soon and tell me all your news! — a friendly closing line.", ru: "Write soon and tell me all your news! — дружеская фраза в конце письма.", uz: "Write soon and tell me all your news! — xat oxiridagi do‘stona ibora." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat these useful email phrases. Say them aloud, then use five of them in your email below.",
          ru: "Послушайте и повторите полезные фразы для писем. Произнесите их вслух, а затем используйте пять из них в своём письме ниже.",
          uz: "Xat uchun foydali iboralarni tinglang va takrorlang. Ularni ovoz chiqarib ayting, keyin quyidagi xatingizda beshtasini ishlating.",
        },
        lines: [
          { voice: "f", text: "Thanks for your email. It was great to hear from you!", tr: { ru: "Спасибо за письмо. Было здорово получить от тебя весточку!", uz: "Xating uchun rahmat. Sendan xabar olganim juda yaxshi bo‘ldi!" } },
          { voice: "m", text: "Sorry I didn't write earlier.", tr: { ru: "Извини, что не написал раньше.", uz: "Oldinroq yozmaganim uchun uzr." } },
          { voice: "f2", text: "I'm writing to tell you some good news.", tr: { ru: "Пишу, чтобы рассказать тебе хорошую новость.", uz: "Senga yaxshi yangilik aytish uchun yozyapman." } },
          { voice: "m2", text: "Guess what? I've got a new job!", tr: { ru: "Представляешь? У меня новая работа!", uz: "Bilasanmi? Yangi ishga kirdim!" } },
          { voice: "f", text: "How about you? What are your plans for the summer?", tr: { ru: "А ты? Какие у тебя планы на лето?", uz: "Sen-chi? Yozga qanday rejalaring bor?" } },
          { voice: "m", text: "Write soon! Best wishes, Timur.", tr: { ru: "Пиши скорее! С наилучшими пожеланиями, Тимур.", uz: "Tezroq yoz! Eng yaxshi tilaklar bilan, Temur." } },
        ],
      },
      {
        t: "write", min: 80,
        prompt: {
          en: "Write an email to an English-speaking friend (80–100 words). Thank them for their last email, say why you are writing, give two pieces of news (a new school or job, a trip, a new hobby…), ask two questions and close the email. Use and, but, so, because and also.",
          ru: "Напишите письмо англоязычному другу (80–100 слов). Поблагодарите за последнее письмо, объясните, зачем пишете, расскажите две новости (новая школа или работа, поездка, новое хобби…), задайте два вопроса и завершите письмо. Используйте and, but, so, because и also.",
          uz: "Ingliz tilida gapiradigan do‘stingizga xat yozing (80–100 so‘z). Oxirgi xati uchun rahmat ayting, nima uchun yozayotganingizni tushuntiring, ikkita yangilik aytib bering (yangi maktab yoki ish, sayohat, yangi qiziqish…), ikkita savol bering va xatni yakunlang. and, but, so, because va also ishlating.",
        },
        tips: [
          { en: "Follow the five parts: greeting → opening → reason → news + questions → closing.", ru: "Следуйте пяти частям: приветствие → начало → причина → новости + вопросы → завершение.", uz: "Beshta qismga amal qiling: salomlashish → kirish → sabab → yangiliklar + savollar → yakun." },
          { en: "One idea per paragraph, and use contractions: I'm, didn't, can't.", ru: "Одна мысль — один абзац; используйте сокращения: I'm, didn't, can't.", uz: "Har xatboshida bitta fikr; qisqartmalarni ishlating: I'm, didn't, can't." },
          { en: "Check before you finish: did you ask two questions? Did you write Best wishes, + your name?", ru: "Проверьте в конце: задали ли вы два вопроса? Написали ли Best wishes, + имя?", uz: "Oxirida tekshiring: ikkita savol berdingizmi? Best wishes, + ismingizni yozdingizmi?" },
        ],
        model: "Hi Tom,\n\nThanks for your email and the funny photos of your cat! Sorry I didn't reply earlier, but I was very busy.\n\nI'm writing to tell you my news. Guess what? I started a new job at a hotel in Tashkent, so now I speak English every day! The work is hard, but my colleagues are really friendly. I also joined a football club which plays every Sunday, because I want to get fit.\n\nHow's university? Are you still coming to Uzbekistan in the summer?\n\nWrite soon!\n\nBest wishes,\nAziz",
        modelTr: {
          ru: "Привет, Том!\n\nСпасибо за письмо и смешные фотографии твоего кота! Извини, что не ответил раньше: я был очень занят.\n\nПишу, чтобы рассказать свои новости. Представляешь? Я начал работать в гостинице в Ташкенте, поэтому теперь говорю по-английски каждый день! Работа тяжёлая, но коллеги очень дружелюбные. Ещё я записался в футбольный клуб, который играет каждое воскресенье, потому что хочу прийти в форму.\n\nКак университет? Ты всё ещё собираешься приехать в Узбекистан летом?\n\nПиши скорее!\n\nС наилучшими пожеланиями,\nАзиз",
          uz: "Salom, Tom!\n\nXating va mushugingning kulgili suratlari uchun rahmat! Oldinroq javob bermaganim uchun uzr, juda band edim.\n\nYangiliklarimni aytish uchun yozyapman. Bilasanmi? Toshkentdagi bir mehmonxonada yangi ish boshladim, shuning uchun endi har kuni inglizcha gaplashaman! Ish og‘ir, lekin hamkasblarim juda do‘stona. Sog‘lom bo‘lishni xohlaganim uchun har yakshanba o‘ynaydigan futbol klubiga ham qo‘shildim.\n\nUniversitet qalay? Yozda hali ham O‘zbekistonga kelmoqchimisan?\n\nTezroq yoz!\n\nEng yaxshi tilaklar bilan,\nAziz",
        },
      },
    ],
    quiz: [
      {
        id: "a2-email-write-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is a good opening for an email to a friend?",
        options: ["Thanks for your email!", "I am writing to complain about your service.", "Dear Sir or Madam,"], answer: 0,
        hint: { en: "Friendly and informal.", ru: "Дружелюбно и неформально.", uz: "Do‘stona va norasmiy." },
        why: { en: "Thanks for your email! is a typical friendly opening. The others are formal.", ru: "Thanks for your email! — типичное дружеское начало. Остальные — официальные.", uz: "Thanks for your email! — odatiy do‘stona kirish. Qolganlari rasmiy." },
      },
      {
        id: "a2-email-write-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "I'm writing ___ tell you about my new job.",
        answer: ["to"],
        tr: { ru: "Пишу, чтобы рассказать тебе о своей новой работе.", uz: "Senga yangi ishim haqida aytish uchun yozyapman." },
        hint: { en: "Purpose: ___ + verb.", ru: "Цель: ___ + глагол.", uz: "Maqsad: ___ + fe’l." },
        why: { en: "to + verb for purpose: I'm writing to tell you….", ru: "to + глагол для цели: I'm writing to tell you….", uz: "Maqsad uchun to + fe’l: I'm writing to tell you…." },
      },
      {
        id: "a2-email-write-q3", kind: "fix", instr: FIX,
        sentence: "I was ill last week, because I didn't go to school.", at: 5, answer: ["so"],
        hint: { en: "Not going to school is the result.", ru: "Не пошёл в школу — это результат.", uz: "Maktabga bormaslik — natija." },
        why: { en: "reason, so + result: I was ill last week, so I didn't go to school.", ru: "причина, so + результат: I was ill last week, so I didn't go to school.", uz: "sabab, so + natija: I was ill last week, so I didn't go to school." },
      },
      {
        id: "a2-email-write-q4", kind: "order", instr: ORDER,
        words: ["Write", "soon", "and", "tell", "me", "your", "news!"],
        tr: { ru: "Пиши скорее и расскажи свои новости!", uz: "Tezroq yoz va yangiliklaringni aytib ber!" },
        hint: { en: "Start with Write.", ru: "Начните с Write.", uz: "Write bilan boshlang." },
        why: { en: "Write soon and tell me your news! — a friendly closing.", ru: "Write soon and tell me your news! — дружеское завершение письма.", uz: "Write soon and tell me your news! — do‘stona yakun." },
      },
      {
        id: "a2-email-write-q5", kind: "mc", instr: CHOOSE,
        prompt: "Which ending is NOT good for an email to a friend?",
        options: ["Best wishes,", "Love,", "Yours faithfully,", "See you soon,"], answer: 2,
        hint: { en: "One of them is for formal letters.", ru: "Одно из них — для официальных писем.", uz: "Ulardan biri rasmiy xatlar uchun." },
        why: { en: "Yours faithfully is very formal. Best wishes, Love and See you soon are friendly.", ru: "Yours faithfully — очень официально. Best wishes, Love и See you soon — дружеские.", uz: "Yours faithfully — juda rasmiy. Best wishes, Love va See you soon — do‘stona." },
      },
    ],
  },
];
