/* English Academy lessons for level A2. Loaded lazily - see content/english/index.ts.
   Target content is always English and original; explanations, hints and feedback are in EN, RU and UZ (drafts for native review). */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [


  /* ====================================================================================
     A2 · Past Simple: regular and irregular verbs
     ==================================================================================== */
  {
    id: "a2-past", level: "a2", unit: "a2-u1", title: "Past Simple: regular and irregular verbs",
    mins: 16, skills: ["grammar", "vocabulary", "listening"],
    goal: {
      en: "You will be able to talk about finished events in the past with regular and irregular verbs, and make negatives and questions with did.",
      ru: "Вы сможете рассказывать о завершённых событиях в прошлом, используя правильные и неправильные глаголы, и строить отрицания и вопросы с did.",
      uz: "Siz to‘g‘ri va noto‘g‘ri fe’llar yordamida o‘tmishda yakunlangan voqealar haqida gapira olasiz hamda did bilan inkor va so‘roq gaplar tuza olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Regular verbs: add -ed", ru: "Правильные глаголы: окончание -ed", uz: "To‘g‘ri fe’llar: -ed qo‘shimchasi" },
        body: {
          en: "We use the Past Simple for finished actions at a definite time in the past: yesterday, last week, two days ago, in 2020. Regular verbs add -ed, and the form is the same for all persons: I worked, she worked, they worked.",
          ru: "Past Simple используется для законченных действий, которые произошли в определённое время в прошлом: yesterday (вчера), last week (на прошлой неделе), two days ago (два дня назад), in 2020. Правильные глаголы получают окончание -ed, и форма одинакова для всех лиц: I worked, she worked, they worked.",
          uz: "Past Simple o‘tmishning aniq bir vaqtida bo‘lib o‘tgan va tugagan harakatlar uchun ishlatiladi: yesterday (kecha), last week (o‘tgan hafta), two days ago (ikki kun oldin), in 2020. To‘g‘ri fe’llarga -ed qo‘shiladi va shakl barcha shaxslar uchun bir xil: I worked, she worked, they worked.",
        },
        rules: [
          {
            en: "Most verbs: + -ed: work → worked, play → played.",
            ru: "Большинство глаголов: + -ed: work → worked, play → played.",
            uz: "Ko‘pchilik fe’llar: + -ed: work → worked, play → played.",
          },
          {
            en: "Verbs ending in -e: + -d: live → lived, dance → danced.",
            ru: "Глаголы на -e: + -d: live → lived, dance → danced.",
            uz: "-e bilan tugaydigan fe’llar: + -d: live → lived, dance → danced.",
          },
          {
            en: "Consonant + y → -ied: study → studied, try → tried (but play → played).",
            ru: "Согласная + y → -ied: study → studied, try → tried (но play → played).",
            uz: "Undosh + y → -ied: study → studied, try → tried (lekin play → played).",
          },
          {
            en: "Short verbs ending in one vowel + one consonant double the consonant: stop → stopped, plan → planned.",
            ru: "В коротких глаголах, которые оканчиваются на одну гласную + одну согласную, согласная удваивается: stop → stopped, plan → planned.",
            uz: "Bitta unli + bitta undosh bilan tugaydigan qisqa fe’llarda undosh ikkilanadi: stop → stopped, plan → planned.",
          },
        ],
        pattern: "subject + verb-ed / past form",
      },
      {
        t: "explain",
        head: { en: "Irregular verbs and did", ru: "Неправильные глаголы и did", uz: "Noto‘g‘ri fe’llar va did" },
        body: {
          en: "Many common verbs are irregular: they have a special past form that you need to learn, for example go → went, see → saw, have → had, eat → ate, buy → bought. In negatives and questions we use did for all persons, and the main verb goes back to its base form: I didn't go. Did you see it?",
          ru: "Многие частотные глаголы неправильные: у них особая форма прошедшего времени, которую нужно запомнить, например go → went, see → saw, have → had, eat → ate, buy → bought. В отрицаниях и вопросах для всех лиц используется вспомогательный глагол did, а основной глагол возвращается в начальную форму: I didn't go. Did you see it?",
          uz: "Ko‘p ishlatiladigan fe’llarning bir qismi noto‘g‘ri fe’llardir: ularning o‘tgan zamon shakli alohida bo‘lib, uni yodlash kerak, masalan go → went, see → saw, have → had, eat → ate, buy → bought. Inkor va so‘roq gaplarda barcha shaxslar uchun did yordamchi fe’li ishlatiladi, asosiy fe’l esa boshlang‘ich shaklga qaytadi: I didn't go. Did you see it?",
        },
        rules: [
          {
            en: "Negative: subject + didn't + base verb: She didn't buy bread.",
            ru: "Отрицание: подлежащее + didn't + начальная форма: She didn't buy bread.",
            uz: "Inkor: ega + didn't + boshlang‘ich shakl: She didn't buy bread.",
          },
          {
            en: "Question: Did + subject + base verb …? Did they eat lunch?",
            ru: "Вопрос: Did + подлежащее + начальная форма …? Did they eat lunch?",
            uz: "So‘roq: Did + ega + boshlang‘ich shakl …? Did they eat lunch?",
          },
          {
            en: "Short answers: Yes, I did. / No, I didn't.",
            ru: "Краткие ответы: Yes, I did. / No, I didn't.",
            uz: "Qisqa javoblar: Yes, I did. / No, I didn't.",
          },
          {
            en: "Time words: yesterday, last week / month / year, two days ago, in 2020.",
            ru: "Слова-маркеры времени: yesterday, last week / month / year, two days ago, in 2020.",
            uz: "Vaqt ko‘rsatkichlari: yesterday, last week / month / year, two days ago, in 2020.",
          },
        ],
        pattern: "subject + didn't + base verb · Did + subject + base verb … ?",
      },
      {
        t: "examples",
        items: [
          { en: "I worked late yesterday.", tr: { ru: "Вчера я работал допоздна.", uz: "Kecha kech soatgacha ishladim." }, hl: "worked" },
          {
            en: "She studied for her exam last night.", tr: { ru: "Вчера вечером она готовилась к экзамену.", uz: "Kecha kechqurun u imtihonga tayyorlandi." }, hl: "studied",
            note: {
              en: "study → studied: consonant + y changes to -ied.",
              ru: "study → studied: согласная + y меняется на -ied.",
              uz: "study → studied: undosh + y o‘rniga -ied yoziladi.",
            },
          },
          {
            en: "The bus stopped near our house.", tr: { ru: "Автобус остановился возле нашего дома.", uz: "Avtobus uyimiz yonida to‘xtadi." }, hl: "stopped",
            note: { en: "stop → stopped: the p is doubled.", ru: "stop → stopped: согласная p удваивается.", uz: "stop → stopped: p harfi ikkilanadi." },
          },
          {
            en: "We went to Samarkand two years ago.", tr: { ru: "Два года назад мы ездили в Самарканд.", uz: "Ikki yil oldin Samarqandga bordik." }, hl: "went",
            note: {
              en: "go → went is irregular. Ago comes after the period of time: two years ago.",
              ru: "go → went — неправильный глагол. Ago ставится после периода времени: two years ago.",
              uz: "go → went — noto‘g‘ri fe’l. Ago vaqt oralig‘idan keyin keladi: two years ago.",
            },
          },
          {
            en: "They didn't have time for lunch yesterday.", tr: { ru: "Вчера у них не было времени пообедать.", uz: "Kecha ularning tushlik qilishga vaqti bo‘lmadi." }, hl: "didn't have",
            note: {
              en: "didn't + base verb: have, not had.",
              ru: "didn't + начальная форма: have, а не had.",
              uz: "didn't + boshlang‘ich shakl: had emas, have.",
            },
          },
          {
            en: "Did you see the film last week? — No, I didn't.",
            tr: { ru: "Ты смотрел этот фильм на прошлой неделе? — Нет, не смотрел.", uz: "O‘tgan hafta filmni ko‘rdingizmi? — Yo‘q, ko‘rmadim." },
            hl: "Did you see",
          },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "yesterday", ipa: "/ˈjestədeɪ/", pos: "adverb",
            def: { en: "on the day before today", ru: "в день перед сегодняшним", uz: "bugundan oldingi kunda" },
            tr: { ru: "вчера", uz: "kecha" },
            ex: "I called my grandmother yesterday.",
            exTr: { ru: "Вчера я позвонил бабушке.", uz: "Kecha buvimga qo‘ng‘iroq qildim." },
          },
          {
            w: "ago", ipa: "/əˈɡəʊ/", pos: "adverb",
            def: {
              en: "before now; it comes after a period of time: two days ago",
              ru: "тому назад; ставится после периода времени: two days ago",
              uz: "hozirdan oldin; vaqt oralig‘idan keyin keladi: two days ago",
            },
            tr: { ru: "назад, тому назад", uz: "oldin, avval" },
            ex: "They moved to Tashkent five years ago.",
            exTr: { ru: "Они переехали в Ташкент пять лет назад.", uz: "Ular besh yil oldin Toshkentga ko‘chib kelishdi." },
          },
          {
            w: "buy", ipa: "/baɪ/", pos: "verb",
            def: {
              en: "to get something by paying money for it (past form: bought)",
              ru: "получить что-то, заплатив за это деньги (прошедшая форма: bought)",
              uz: "pul to‘lab biror narsa olmoq (o‘tgan zamon shakli: bought)",
            },
            tr: { ru: "покупать", uz: "sotib olmoq" },
            ex: "She bought a new phone last week.",
            exTr: { ru: "На прошлой неделе она купила новый телефон.", uz: "U o‘tgan hafta yangi telefon sotib oldi." },
          },
          {
            w: "trip", ipa: "/trɪp/", pos: "noun",
            def: { en: "a journey to a place and back again", ru: "поездка куда-либо и обратно", uz: "biror joyga borib qaytish" },
            tr: { ru: "поездка", uz: "sayohat, safar" },
            ex: "We had a great trip to Bukhara last summer.",
            exTr: { ru: "Прошлым летом мы отлично съездили в Бухару.", uz: "O‘tgan yozda Buxoroga ajoyib sayohat qildik." },
          },
          {
            w: "arrive", ipa: "/əˈraɪv/", pos: "verb",
            def: { en: "to reach a place at the end of a journey", ru: "добраться до места в конце пути", uz: "yo‘l oxirida manzilga yetib kelmoq" },
            tr: { ru: "прибывать, приезжать", uz: "yetib kelmoq" },
            ex: "The train arrived ten minutes late.",
            exTr: { ru: "Поезд прибыл с опозданием на десять минут.", uz: "Poyezd o‘n daqiqa kechikib yetib keldi." },
          },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I didn't went to school yesterday.", right: "I didn't go to school yesterday.",
            why: {
              en: "After didn't, use the base verb. Did already shows the past.",
              ru: "После didn't глагол стоит в начальной форме — прошедшее время уже показано словом did.",
              uz: "Didn't dan keyin fe’l boshlang‘ich shaklda bo‘ladi — o‘tgan zamonni did allaqachon ko‘rsatgan.",
            },
          },
          {
            wrong: "We buyed a cake for her birthday.", right: "We bought a cake for her birthday.",
            why: {
              en: "Buy is irregular: its past form is bought, not buyed.",
              ru: "Buy — неправильный глагол: его форма прошедшего времени bought, а не buyed.",
              uz: "Buy — noto‘g‘ri fe’l: uning o‘tgan zamon shakli buyed emas, bought.",
            },
          },
          {
            wrong: "I saw him before two days.", right: "I saw him two days ago.",
            why: {
              en: "To say how long before now, use a period of time + ago, not before + a period of time.",
              ru: "«Два дня назад» по-английски — two days ago: ago ставится после периода времени, а before здесь не подходит.",
              uz: "“Ikki kun oldin” inglizchada two days ago bo‘ladi: ago vaqt oralig‘idan keyin keladi, before bu yerda ishlatilmaydi.",
            },
          },
        ],
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e1", kind: "match",
          instr: {
            en: "Match each verb with its past form.",
            ru: "Соедините каждый глагол с его формой прошедшего времени.",
            uz: "Har bir fe’lni uning o‘tgan zamon shakli bilan moslashtiring.",
          },
          pairs: [
            { en: "go", m: { en: "went", ru: "went", uz: "went" } },
            { en: "see", m: { en: "saw", ru: "saw", uz: "saw" } },
            { en: "have", m: { en: "had", ru: "had", uz: "had" } },
            { en: "eat", m: { en: "ate", ru: "ate", uz: "ate" } },
            { en: "buy", m: { en: "bought", ru: "bought", uz: "bought" } },
          ],
          hint: {
            en: "These verbs are irregular: they do not take -ed.",
            ru: "Это неправильные глаголы: они не получают -ed.",
            uz: "Bular noto‘g‘ri fe’llar: ularga -ed qo‘shilmaydi.",
          },
          why: {
            en: "go → went, see → saw, have → had, eat → ate, buy → bought. Irregular past forms must be learned by heart.",
            ru: "go → went, see → saw, have → had, eat → ate, buy → bought. Формы неправильных глаголов нужно выучить наизусть.",
            uz: "go → went, see → saw, have → had, eat → ate, buy → bought. Noto‘g‘ri fe’llarning shakllarini yod olish kerak.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e2", kind: "mc", instr: CHOOSE,
          prompt: "Last summer we ___ to the mountains.",
          options: ["go", "goes", "went", "goed"], answer: 2,
          wrong: {
            0: {
              en: "Go is the present form, but last summer is in the past.",
              ru: "Go — форма настоящего времени, а last summer — это прошлое.",
              uz: "Go — hozirgi zamon shakli, last summer esa o‘tgan vaqt.",
            },
            3: {
              en: "Go is irregular, so we cannot add -ed.",
              ru: "Go — неправильный глагол, к нему нельзя добавить -ed.",
              uz: "Go — noto‘g‘ri fe’l, unga -ed qo‘shib bo‘lmaydi.",
            },
          },
          hint: {
            en: "Last summer is in the past. Is go regular or irregular?",
            ru: "Last summer — это прошлое. Go — правильный или неправильный глагол?",
            uz: "Last summer — o‘tgan vaqt. Go to‘g‘ri fe’lmi yoki noto‘g‘ri?",
          },
          why: {
            en: "Last summer is a finished time, so we need the Past Simple. Go is irregular: go → went.",
            ru: "Last summer — законченное время, поэтому нужен Past Simple. Go — неправильный глагол: go → went.",
            uz: "Last summer — tugagan vaqt, shuning uchun Past Simple kerak. Go — noto‘g‘ri fe’l: go → went.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e3", kind: "fill", instr: FILL_VERB,
          prompt: "She ___ (study) for three hours yesterday.",
          answer: ["studied"],
          tr: { ru: "Вчера она занималась три часа.", uz: "Kecha u uch soat dars tayyorladi." },
          hint: {
            en: "Yesterday tells you the tense. Look at the last two letters of study.",
            ru: "Yesterday подсказывает время. Посмотрите на две последние буквы глагола study.",
            uz: "Yesterday zamonni ko‘rsatadi. Study fe’lining oxirgi ikki harfiga qarang.",
          },
          why: {
            en: "Yesterday → Past Simple. Study ends in a consonant + y, so y changes to i: studied.",
            ru: "Yesterday → Past Simple. Study оканчивается на согласную + y, поэтому y меняется на i: studied.",
            uz: "Yesterday → Past Simple. Study undosh + y bilan tugaydi, shuning uchun y i ga almashadi: studied.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e4", kind: "order", instr: ORDER_Q,
          words: ["Did", "you", "buy", "bread", "yesterday"], extra: ["bought"],
          tr: { ru: "Ты вчера купил хлеб?", uz: "Kecha non sotib oldingizmi?" },
          hint: {
            en: "Questions in the past start with a helper verb. Which form of buy comes after it?",
            ru: "Вопросы в прошедшем времени начинаются со вспомогательного глагола. Какая форма buy идёт после него?",
            uz: "O‘tgan zamondagi savollar yordamchi fe’l bilan boshlanadi. Undan keyin buy ning qaysi shakli keladi?",
          },
          why: {
            en: "Did + subject + base verb: Did you buy bread yesterday? Bought is wrong after did.",
            ru: "Did + подлежащее + начальная форма: Did you buy bread yesterday? После did форма bought неверна.",
            uz: "Did + ega + boshlang‘ich shakl: Did you buy bread yesterday? Did dan keyin bought noto‘g‘ri.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e5", kind: "fix", instr: FIX,
          sentence: "Did she bought a new dress yesterday?", at: 2, answer: ["buy"],
          hint: {
            en: "The question already has did. Check the main verb.",
            ru: "В вопросе уже есть did. Проверьте основной глагол.",
            uz: "Savolda did allaqachon bor. Asosiy fe’lni tekshiring.",
          },
          why: {
            en: "Did shows the past, so the main verb stays in the base form: Did she buy a new dress yesterday?",
            ru: "Did уже показывает прошедшее время, поэтому основной глагол остаётся в начальной форме: Did she buy a new dress yesterday?",
            uz: "Did o‘tgan zamonni ko‘rsatadi, shuning uchun asosiy fe’l boshlang‘ich shaklda qoladi: Did she buy a new dress yesterday?",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e6", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "We studyed English last night.",
            "He played chess with his friend yesterday.",
            "Did you went to the party?",
            "They didn't see the match.",
            "I ate plov two days ago.",
          ],
          answer: [1, 3, 4],
          hint: {
            en: "Check the spelling of -ed and the verb after did / didn't.",
            ru: "Проверьте написание -ed и форму глагола после did / didn't.",
            uz: "-ed ning yozilishini va did / didn't dan keyingi fe’l shaklini tekshiring.",
          },
          why: {
            en: "Study → studied (consonant + y → -ied), and after did we use the base form: Did you go…? The other sentences are correct.",
            ru: "Study → studied (согласная + y → -ied), а после did нужна начальная форма: Did you go…? Остальные предложения правильные.",
            uz: "Study → studied (undosh + y → -ied), did dan keyin esa boshlang‘ich shakl kerak: Did you go…? Qolgan gaplar to‘g‘ri.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e7", kind: "listen", instr: LISTEN,
          say: "Yesterday I got up late and missed the bus, so I took a taxi to work.",
          prompt: "How did the speaker get to work?",
          options: ["By bus", "By taxi", "On foot", "By metro"], answer: 1,
          hint: {
            en: "The speaker missed something. What did they use instead?",
            ru: "Говорящий на что-то опоздал. На чём он поехал вместо этого?",
            uz: "So‘zlovchi nimagadir ulgurmadi. Uning o‘rniga nimada ketdi?",
          },
          why: {
            en: "The speaker missed the bus, so they took a taxi.",
            ru: "Говорящий опоздал на автобус (missed the bus), поэтому поехал на такси (took a taxi).",
            uz: "So‘zlovchi avtobusga ulgurmadi (missed the bus), shuning uchun taksida ketdi (took a taxi).",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e8", kind: "dict", instr: DICT,
          say: "We went to the park last Sunday.",
          answer: ["We went to the park last Sunday."],
          hint: {
            en: "Go is irregular. What is its past form?",
            ru: "Go — неправильный глагол. Какая у него форма прошедшего времени?",
            uz: "Go — noto‘g‘ri fe’l. Uning o‘tgan zamon shakli qanday?",
          },
          why: {
            en: "Last Sunday is a finished time, so we use went, the past form of go.",
            ru: "Last Sunday — законченное время, поэтому используем went — форму прошедшего времени глагола go.",
            uz: "Last Sunday — tugagan vaqt, shuning uchun go fe’lining o‘tgan zamon shakli went ishlatiladi.",
          },
        },
      },
    ],
  },
];
