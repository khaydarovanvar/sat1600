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
  /* @@NEXT@@ */
];
