/* English Academy · unit a2-u2 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a2-pastcont", level: "a2", unit: "a2-u2", title: "Past Continuous",
    mins: 20, skills: ["grammar", "listening", "speaking"],
    goal: {
      en: "You will be able to say what you were doing at a moment in the past, describe the background of a story, and make negatives and questions with was/were + -ing.",
      ru: "Вы сможете рассказать, что вы делали в определённый момент в прошлом, описать фон истории и строить отрицания и вопросы с was/were + -ing.",
      uz: "Siz o‘tmishdagi ma’lum bir paytda nima qilayotganingizni ayta olasiz, hikoyaning fonini tasvirlay olasiz hamda was/were + -ing bilan inkor va so‘roq gaplar tuza olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Form: was / were + -ing", ru: "Форма: was / were + -ing", uz: "Shakli: was / were + -ing" },
        body: {
          en: "The Past Continuous describes an action that was in progress at a moment in the past. It started before that moment and continued after it. The form is was or were + the -ing form of the verb. I, he, she and it take was; you, we and they take were.",
          ru: "Past Continuous (прошедшее длительное время) описывает действие, которое длилось, было в процессе в определённый момент в прошлом. Оно началось до этого момента и продолжалось после него. Форма: was или were + глагол с окончанием -ing. С I, he, she, it — was; с you, we, they — were.",
          uz: "Past Continuous (o‘tgan davomli zamon) o‘tmishdagi ma’lum bir paytda davom etayotgan harakatni bildiradi. Harakat o‘sha paytdan oldin boshlangan va undan keyin ham davom etgan. Shakli: was yoki were + fe’lning -ing shakli. I, he, she, it bilan was; you, we, they bilan were ishlatiladi.",
        },
        rules: [
          { en: "+ I/he/she/it was working · you/we/they were working", ru: "+ I/he/she/it was working · you/we/they were working", uz: "+ I/he/she/it was working · you/we/they were working" },
          { en: "− I wasn't (was not) working · they weren't (were not) working", ru: "− I wasn't (was not) working · they weren't (were not) working", uz: "− I wasn't (was not) working · they weren't (were not) working" },
          { en: "? Was she working? — Yes, she was. / No, she wasn't. · What were you doing?", ru: "? Was she working? — Yes, she was. / No, she wasn't. · What were you doing? (was/were ставим перед подлежащим)", uz: "? Was she working? — Yes, she was. / No, she wasn't. · What were you doing? (was/were egadan oldin keladi)" },
          { en: "Spelling: make → making (drop -e) · swim → swimming (double the last letter) · lie → lying.", ru: "Правописание: make → making (-e выпадает) · swim → swimming (последняя согласная удваивается) · lie → lying.", uz: "Imlo: make → making (-e tushib qoladi) · swim → swimming (oxirgi undosh ikkilanadi) · lie → lying." },
        ],
        pattern: "subject + was/were + verb-ing",
      },
      {
        t: "explain",
        head: { en: "When do we use it?", ru: "Когда его используют?", uz: "Qachon ishlatiladi?" },
        body: {
          en: "Use the Past Continuous for an action in progress at a definite time (At 8 pm yesterday I was watching a film.) and for the background of a story: the weather, the place, what people were doing (The sun was shining and children were playing in the street.). Use the Past Simple for finished actions and for the events of the story: I watched a film yesterday.",
          ru: "Past Continuous используют для действия, которое было в процессе в конкретный момент (At 8 pm yesterday I was watching a film. — Вчера в 8 вечера я смотрел фильм.), и для фона истории: погода, место, кто что делал (The sun was shining and children were playing in the street.). Для законченных действий и событий истории нужен Past Simple: I watched a film yesterday. — Вчера я посмотрел фильм.",
          uz: "Past Continuous aniq bir paytda davom etayotgan harakat uchun (At 8 pm yesterday I was watching a film. — Kecha soat 8 da film ko‘rayotgan edim.) va hikoyaning foni uchun ishlatiladi: ob-havo, joy, kim nima qilayotgani (The sun was shining and children were playing in the street.). Tugagan harakatlar va hikoyadagi voqealar uchun Past Simple kerak: I watched a film yesterday. — Kecha film ko‘rdim.",
        },
        rules: [
          { en: "At 8 o'clock / at this time yesterday / all evening + Past Continuous.", ru: "At 8 o'clock / at this time yesterday / all evening + Past Continuous.", uz: "At 8 o'clock / at this time yesterday / all evening + Past Continuous." },
          { en: "Background (weather, what people were doing) → Past Continuous. Events (what happened next) → Past Simple.", ru: "Фон (погода, кто что делал) → Past Continuous. События (что произошло дальше) → Past Simple.", uz: "Fon (ob-havo, kim nima qilayotgani) → Past Continuous. Voqealar (keyin nima bo‘ldi) → Past Simple." },
          { en: "NOT with state verbs: know, like, want, need, believe, understand. I knew the answer. (NOT I was knowing.)", ru: "НЕ с глаголами состояния: know, like, want, need, believe, understand. I knew the answer. (НЕ I was knowing.)", uz: "Holat fe’llari bilan ISHLATILMAYDI: know, like, want, need, believe, understand. I knew the answer. (I was knowing — XATO.)" },
          { en: "NOT for habits: As a child I played football every day. (NOT I was playing … every day.)", ru: "НЕ для привычек: As a child I played football every day. (НЕ I was playing … every day.)", uz: "Odatlar uchun ISHLATILMAYDI: As a child I played football every day. (I was playing … every day — XATO.)" },
        ],
        pattern: "background → was/were + -ing · event → Past Simple",
      },
      {
        t: "explain",
        head: { en: "A tip for Russian and Uzbek speakers", ru: "Совет для русскоговорящих", uz: "O‘zbek tilida so‘zlashuvchilar uchun maslahat" },
        body: {
          en: "Ask yourself one question: was the action in progress at that moment? If yes, use was/were + -ing. If the action is complete, or it is a habit, use the Past Simple.",
          ru: "В русском одна форма «читал» может значить две разные вещи. «В восемь часов я читал» — действие в процессе → I was reading. «Я читал эту книгу, она интересная» — результат, факт → I read this book. Спросите себя: действие было в процессе в тот момент? Если да — was/were + -ing.",
          uz: "O‘zbek tilidagi -(a)yotgan edi shakli ingliz tilidagi Past Continuous ga juda yaqin: o‘qiyotgan edim = I was reading, uxlayotgan edi = he was sleeping, o‘ynayotgan edik = we were playing. Oddiy o‘tgan zamon (o‘qidim, uxladi) esa Past Simple ga to‘g‘ri keladi: I read, he slept.",
        },
        rules: [
          { en: "In progress at that moment? → was/were + -ing. Finished or a habit? → Past Simple.", ru: "«В тот момент шло, длилось»? → was/were + -ing. «Сделал, закончил» или привычка? → Past Simple.", uz: "O‘sha paytda davom etayotgan edimi? → was/were + -ing. Tugagan yoki odat bo‘lsa → Past Simple." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "At eight o'clock last night I was doing my homework.", tr: { ru: "Вчера в восемь вечера я делал домашнее задание.", uz: "Kecha kechqurun soat sakkizda uy vazifamni qilayotgan edim." }, hl: "was doing" },
          { en: "My sister was talking on the phone all evening.", tr: { ru: "Моя сестра весь вечер разговаривала по телефону.", uz: "Opam kechqurun bo‘yi telefonda gaplashdi." }, hl: "was talking" },
          { en: "We were having dinner when you called.", tr: { ru: "Мы ужинали, когда ты позвонил.", uz: "Sen qo‘ng‘iroq qilganingda biz kechki ovqat qilayotgan edik." }, hl: "were having" },
          {
            en: "The sun was shining and the birds were singing.", tr: { ru: "Светило солнце, и пели птицы.", uz: "Quyosh charaqlab turardi, qushlar sayrardi." }, hl: "was shining",
            note: { en: "A typical background for the start of a story.", ru: "Типичный фон для начала истории.", uz: "Hikoya boshlanishi uchun odatiy fon." },
          },
          { en: "It wasn't raining this morning, so I didn't take an umbrella.", tr: { ru: "Утром дождя не было, поэтому я не взял зонт.", uz: "Ertalab yomg‘ir yog‘mayotgan edi, shuning uchun soyabon olmadim." }, hl: "wasn't raining" },
          { en: "The students weren't listening to the teacher.", tr: { ru: "Студенты не слушали преподавателя.", uz: "Talabalar o‘qituvchini tinglamayotgan edi." }, hl: "weren't listening" },
          { en: "Were you sleeping at midnight? — Yes, I was.", tr: { ru: "Ты спал в полночь? — Да.", uz: "Yarim tunda uxlayotgan edingmi? — Ha." }, hl: "Were you sleeping" },
          { en: "What were you doing at this time yesterday?", tr: { ru: "Что ты делал вчера в это время?", uz: "Kecha shu vaqtda nima qilayotgan eding?" }, hl: "What were you doing" },
          { en: "Aziz was waiting for the bus in the rain.", tr: { ru: "Азиз ждал автобус под дождём.", uz: "Aziz yomg‘ir ostida avtobus kutayotgan edi." }, hl: "was waiting" },
          {
            en: "At ten in the morning Olga was swimming in the sea.", tr: { ru: "В десять утра Ольга плавала в море.", uz: "Ertalab soat o‘nda Olga dengizda suzayotgan edi." }, hl: "was swimming",
            note: { en: "swim → swimming: double m.", ru: "swim → swimming: удваиваем m.", uz: "swim → swimming: m ikkilanadi." },
          },
          {
            en: "I knew the answer, but I was too shy to say it.", tr: { ru: "Я знал ответ, но слишком стеснялся его сказать.", uz: "Men javobni bilardim, lekin aytishga uyaldim." }, hl: "knew",
            note: { en: "know is a state verb: knew, NOT was knowing.", ru: "know — глагол состояния: knew, а НЕ was knowing.", uz: "know — holat fe’li: knew, was knowing EMAS." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "shine", ipa: "/ʃaɪn/", pos: "verb", def: { en: "to give bright light, like the sun", ru: "давать яркий свет, как солнце", uz: "quyoshdek yorug‘ nur sochmoq" }, tr: { ru: "светить, сиять", uz: "charaqlamoq, porlamoq" }, ex: "The sun was shining all day.", exTr: { ru: "Солнце светило весь день.", uz: "Quyosh kun bo‘yi charaqlab turdi." } },
          { w: "blow", ipa: "/bləʊ/", pos: "verb", def: { en: "to move (about wind)", ru: "дуть (о ветре)", uz: "esmoq (shamol haqida)" }, tr: { ru: "дуть", uz: "esmoq" }, ex: "A cold wind was blowing from the mountains.", exTr: { ru: "С гор дул холодный ветер.", uz: "Tog‘lardan sovuq shamol esayotgan edi." } },
          { w: "storm", ipa: "/stɔːm/", pos: "noun", def: { en: "very bad weather with strong wind and rain", ru: "очень плохая погода с сильным ветром и дождём", uz: "kuchli shamol va yomg‘irli juda yomon ob-havo" }, tr: { ru: "буря, гроза", uz: "bo‘ron" }, ex: "We stayed at home because there was a storm.", exTr: { ru: "Мы остались дома, потому что была буря.", uz: "Bo‘ron bo‘lgani uchun uyda qoldik." } },
          { w: "power cut", ipa: "/ˈpaʊə kʌt/", pos: "noun", def: { en: "a time when there is no electricity", ru: "время, когда нет электричества", uz: "elektr toki bo‘lmagan payt" }, tr: { ru: "отключение электричества", uz: "svet o‘chishi" }, ex: "There was a power cut at nine o'clock.", exTr: { ru: "В девять часов отключили электричество.", uz: "Soat to‘qqizda svet o‘chdi." } },
          { w: "candle", ipa: "/ˈkændl/", pos: "noun", def: { en: "a stick of wax that gives light when it burns", ru: "палочка из воска, которая даёт свет, когда горит", uz: "yonganda yorug‘lik beradigan mum tayoqcha" }, tr: { ru: "свеча", uz: "sham" }, ex: "We were sitting by a candle and telling stories.", exTr: { ru: "Мы сидели при свече и рассказывали истории.", uz: "Sham yonida o‘tirib, hikoyalar aytayotgan edik." } },
          { w: "neighbour", ipa: "/ˈneɪbə/", pos: "noun", def: { en: "a person who lives near you", ru: "человек, который живёт рядом с вами", uz: "yaqiningizda yashaydigan odam" }, tr: { ru: "сосед", uz: "qo‘shni" }, ex: "Our neighbour was playing loud music.", exTr: { ru: "Наш сосед включил громкую музыку.", uz: "Qo‘shnimiz baland ovozda musiqa qo‘yayotgan edi." } },
          { w: "chat", ipa: "/tʃæt/", pos: "verb", def: { en: "to talk in a friendly, relaxed way", ru: "разговаривать по-дружески, непринуждённо", uz: "do‘stona, erkin gaplashmoq" }, tr: { ru: "болтать", uz: "gaplashib o‘tirmoq" }, ex: "The girls were chatting in the kitchen.", exTr: { ru: "Девочки болтали на кухне.", uz: "Qizlar oshxonada gaplashib o‘tirgan edi." } },
          { w: "wait for", ipa: "/ˈweɪt fə/", pos: "phrasal verb", def: { en: "to stay somewhere until someone comes or something happens", ru: "оставаться где-то, пока кто-то не придёт или что-то не случится", uz: "kimdir kelguncha yoki biror narsa bo‘lguncha qolmoq" }, tr: { ru: "ждать", uz: "kutmoq" }, ex: "I was waiting for you for an hour!", exTr: { ru: "Я ждал тебя целый час!", uz: "Seni bir soat kutdim!" } },
          { w: "take a nap", ipa: "/ˌteɪk ə ˈnæp/", pos: "phrase", def: { en: "to sleep for a short time in the day", ru: "недолго поспать днём", uz: "kunduzi qisqa uxlab olmoq" }, tr: { ru: "вздремнуть", uz: "mizg‘ib olmoq" }, ex: "Grandpa was taking a nap after lunch.", exTr: { ru: "Дедушка дремал после обеда.", uz: "Bobom tushlikdan keyin mizg‘ib olayotgan edi." } },
          { w: "noisy", ipa: "/ˈnɔɪzi/", pos: "adjective", def: { en: "with a lot of loud sounds", ru: "с большим количеством громких звуков", uz: "baland tovushlar ko‘p bo‘lgan" }, tr: { ru: "шумный", uz: "shovqinli" }, ex: "The street was very noisy that evening.", exTr: { ru: "В тот вечер на улице было очень шумно.", uz: "O‘sha kechqurun ko‘cha juda shovqinli edi." } },
          { w: "at that moment", ipa: "/ət ˈðæt ˈməʊmənt/", pos: "phrase", def: { en: "exactly at that time", ru: "именно в то время", uz: "aynan o‘sha vaqtda" }, tr: { ru: "в тот момент", uz: "o‘sha paytda" }, ex: "At that moment I was sitting on the bus.", exTr: { ru: "В тот момент я сидел в автобусе.", uz: "O‘sha paytda men avtobusda o‘tirgan edim." } },
          { w: "all evening", ipa: "/ˌɔːl ˈiːvnɪŋ/", pos: "phrase", def: { en: "from the start to the end of the evening", ru: "с начала до конца вечера", uz: "kechqurun boshidan oxirigacha" }, tr: { ru: "весь вечер", uz: "kechqurun bo‘yi" }, ex: "It was raining all evening.", exTr: { ru: "Весь вечер шёл дождь.", uz: "Kechqurun bo‘yi yomg‘ir yog‘di." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Mum", voice: "f", text: "Children, there were four samsas on the table at five o'clock. Now there are none! What were you doing at five?", tr: { ru: "Дети, в пять часов на столе было четыре самсы. А сейчас ни одной! Что вы делали в пять?", uz: "Bolalar, soat beshda stolda to‘rtta somsa bor edi. Hozir bittayam yo‘q! Soat beshda nima qilayotgan edinglar?" } },
          { who: "Aziz", voice: "m", text: "I was doing my homework in my room, Mum. I wasn't eating anything!", tr: { ru: "Я делал уроки в своей комнате, мама. Я ничего не ел!", uz: "Men xonamda uy vazifamni qilayotgan edim, oyi. Hech narsa yemayotgan edim!" } },
          { who: "Madina", voice: "f2", text: "And I was helping Grandma in the garden. We were watering the flowers.", tr: { ru: "А я помогала бабушке в саду. Мы поливали цветы.", uz: "Men esa bog‘da buvimga yordam berayotgan edim. Gullarga suv quyayotgan edik." } },
          { who: "Mum", voice: "f", text: "Hmm. And what was your dad doing?", tr: { ru: "Хм. А что делал ваш папа?", uz: "Hmm. Dadangiz-chi, u nima qilayotgan edi?" } },
          { who: "Madina", voice: "f2", text: "He was sitting in the kitchen. He was reading the newspaper… and he was eating something!", tr: { ru: "Он сидел на кухне. Он читал газету… и что-то ел!", uz: "U oshxonada o‘tirgan edi. Gazeta o‘qiyotgan edi… va nimadir yeyayotgan edi!" } },
          { who: "Dad", voice: "m2", text: "Okay, okay! I was hungry. They were really delicious!", tr: { ru: "Ладно, ладно! Я был голодный. Они были очень вкусные!", uz: "Xo‘p, xo‘p! Qornim och edi. Ular juda mazali edi!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I was watch TV at nine.", right: "I was watching TV at nine.",
            why: { en: "After was/were the verb needs -ing.", ru: "После was/were глагол обязательно получает -ing.", uz: "was/were dan keyin fe’lga albatta -ing qo‘shiladi." },
          },
          {
            wrong: "They was playing football.", right: "They were playing football.",
            why: { en: "you, we and they take were; only I, he, she and it take was.", ru: "С you, we, they нужно were; was — только с I, he, she, it.", uz: "you, we, they bilan were keladi; was faqat I, he, she, it bilan." },
          },
          {
            wrong: "I was knowing the answer.", right: "I knew the answer.",
            why: { en: "know is a state verb, not an action. State verbs do not take -ing.", ru: "know — глагол состояния, а не действия. Глаголы состояния не используются с -ing.", uz: "know — harakat emas, holat fe’li. Holat fe’llari -ing olmaydi." },
          },
          {
            wrong: "When I was a child, I was going to the park every day.", right: "When I was a child, I went to the park every day.",
            why: { en: "A habit in the past is not an action in progress. Use the Past Simple (or used to — next lessons).", ru: "Привычка в прошлом — это не действие в процессе. Нужен Past Simple (или used to — в следующих уроках). Русское «ходил каждый день» не переводится через was going.", uz: "O‘tmishdagi odat davom etayotgan harakat emas. Past Simple (yoki used to — keyingi darslarda) ishlatiladi. “Har kuni borardim” was going bilan tarjima qilinmaydi." },
          },
          {
            wrong: "What you were doing at eight?", right: "What were you doing at eight?",
            why: { en: "In a question, was/were comes before the subject.", ru: "В вопросе was/were стоит перед подлежащим.", uz: "So‘roq gapda was/were egadan oldin keladi." },
          },
          {
            wrong: "She was swiming in the lake.", right: "She was swimming in the lake.",
            why: { en: "Short verbs that end consonant–vowel–consonant double the last letter: swim → swimming, run → running.", ru: "Короткие глаголы на «согласная–гласная–согласная» удваивают последнюю букву: swim → swimming, run → running.", uz: "“Undosh–unli–undosh” bilan tugaydigan qisqa fe’llarda oxirgi harf ikkilanadi: swim → swimming, run → running." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-pastcont-e1", kind: "match",
          instr: { en: "Match the verb with its -ing form.", ru: "Соедините глагол с его формой на -ing.", uz: "Fe’lni uning -ing shakli bilan moslang." },
          pairs: [
            { en: "swim", m: { en: "swimming", ru: "swimming", uz: "swimming" } },
            { en: "make", m: { en: "making", ru: "making", uz: "making" } },
            { en: "lie", m: { en: "lying", ru: "lying", uz: "lying" } },
            { en: "read", m: { en: "reading", ru: "reading", uz: "reading" } },
            { en: "run", m: { en: "running", ru: "running", uz: "running" } },
          ],
          hint: { en: "Drop -e, double the last letter of short verbs, and -ie → -ying.", ru: "-e выпадает, у коротких глаголов последняя буква удваивается, -ie → -ying.", uz: "-e tushadi, qisqa fe’llarda oxirgi harf ikkilanadi, -ie → -ying." },
          why: { en: "swim → swimming, run → running (double), make → making (no e), lie → lying (ie → y), read → reading (just add -ing).", ru: "swim → swimming, run → running (удвоение), make → making (без e), lie → lying (ie → y), read → reading (просто -ing).", uz: "swim → swimming, run → running (ikkilanish), make → making (e tushadi), lie → lying (ie → y), read → reading (shunchaki -ing)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pastcont-e2", kind: "mc", instr: CHOOSE,
          prompt: "At four o'clock yesterday the boys ___ football in the yard.",
          options: ["was playing", "were playing", "were play", "was play"], answer: 1,
          wrong: {
            0: { en: "the boys = they, so we need were.", ru: "the boys = they, значит, нужно were.", uz: "the boys = they, demak, were kerak." },
            2: { en: "After were the verb needs -ing.", ru: "После were нужен глагол с -ing.", uz: "were dan keyin fe’l -ing oladi." },
          },
          hint: { en: "The boys = they. Was or were? And don't forget -ing.", ru: "The boys = they. Was или were? И не забудьте -ing.", uz: "The boys = they. Was yoki were? -ing ni ham unutmang." },
          why: { en: "Plural subject + were + -ing: the boys were playing.", ru: "Подлежащее во множественном числе + were + -ing: the boys were playing.", uz: "Ko‘plikdagi ega + were + -ing: the boys were playing." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pastcont-e3", kind: "fill",
          instr: { en: "Write the verb in the Past Continuous.", ru: "Напишите глагол в Past Continuous.", uz: "Fe’lni Past Continuous shaklida yozing." },
          prompt: "At seven o'clock this morning Dilnoza ___ (have) breakfast with her family.",
          answer: ["was having"],
          tr: { ru: "Сегодня в семь утра Дилноза завтракала с семьёй.", uz: "Bugun ertalab soat yettida Dilnoza oilasi bilan nonushta qilayotgan edi." },
          hint: { en: "Dilnoza = she → was + -ing.", ru: "Dilnoza = she → was + -ing.", uz: "Dilnoza = she → was + -ing." },
          why: { en: "An action in progress at seven o'clock: she was having breakfast.", ru: "Действие в процессе в семь часов: she was having breakfast.", uz: "Soat yettida davom etayotgan harakat: she was having breakfast." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pastcont-e4", kind: "fill",
          instr: { en: "Write the negative Past Continuous form.", ru: "Напишите отрицательную форму Past Continuous.", uz: "Past Continuous ning inkor shaklini yozing." },
          prompt: "I ___ (not / sleep) at midnight — I was reading a book.",
          answer: ["wasn't sleeping", "was not sleeping"],
          tr: { ru: "В полночь я не спал — я читал книгу.", uz: "Yarim tunda men uxlamayotgan edim — kitob o‘qiyotgan edim." },
          hint: { en: "I + wasn't + -ing.", ru: "I + wasn't + -ing.", uz: "I + wasn't + -ing." },
          why: { en: "Negative: was not / wasn't + -ing: I wasn't sleeping.", ru: "Отрицание: was not / wasn't + -ing: I wasn't sleeping.", uz: "Inkor: was not / wasn't + -ing: I wasn't sleeping." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pastcont-e5", kind: "mc", instr: CHOOSE,
          prompt: "“At 8 pm I was having dinner.” What does this mean?",
          options: ["I started dinner exactly at 8 pm.", "Dinner was in progress at 8 pm: I started before 8.", "I finished dinner at 8 pm."], answer: 1,
          wrong: {
            0: { en: "For the start we use the Past Simple: I had dinner at 8 pm.", ru: "Для начала действия нужен Past Simple: I had dinner at 8 pm.", uz: "Boshlanishi uchun Past Simple kerak: I had dinner at 8 pm." },
            2: { en: "The Past Continuous does not show the end of the action.", ru: "Past Continuous не показывает окончание действия.", uz: "Past Continuous harakatning tugashini ko‘rsatmaydi." },
          },
          hint: { en: "Think of 8 pm as a photo: what was happening in it?", ru: "Представьте 8 вечера как фотографию: что на ней происходило?", uz: "Soat 8 ni surat deb tasavvur qiling: unda nima bo‘layotgan edi?" },
          why: { en: "was having = in the middle of dinner at that moment. It started before 8 and continued after.", ru: "was having = в тот момент шёл ужин. Он начался до восьми и продолжался после.", uz: "was having = o‘sha paytda kechki ovqat davom etayotgan edi. U 8 dan oldin boshlangan va keyin ham davom etgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pastcont-e6", kind: "order", instr: ORDER_Q,
          words: ["What", "was", "your", "brother", "wearing?"], extra: ["did"],
          tr: { ru: "Во что был одет твой брат?", uz: "Ukang nima kiyib olgan edi?" },
          hint: { en: "Question word + was + subject + -ing. One word is extra.", ru: "Вопросительное слово + was + подлежащее + -ing. Одно слово лишнее.", uz: "So‘roq so‘z + was + ega + -ing. Bitta so‘z ortiqcha." },
          why: { en: "What was your brother wearing? — no did in the Past Continuous; was is the helper.", ru: "What was your brother wearing? — в Past Continuous did не нужен, вспомогательный глагол — was.", uz: "What was your brother wearing? — Past Continuous da did kerak emas, yordamchi fe’l — was." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pastcont-e7", kind: "mc", instr: CHOOSE,
          prompt: "Were you working at three o'clock yesterday? — Yes, I ___.",
          options: ["was", "were", "did", "am"], answer: 0,
          wrong: {
            1: { en: "With I we use was.", ru: "С I используется was.", uz: "I bilan was ishlatiladi." },
            2: { en: "The question uses were, not did, so the short answer uses was.", ru: "В вопросе были were, а не did, поэтому в кратком ответе — was.", uz: "Savolda did emas, were bor, shuning uchun qisqa javobda was bo‘ladi." },
          },
          hint: { en: "The question is about you → the answer is about I.", ru: "Вопрос о вас → ответ про I.", uz: "Savol siz haqingizda → javob I haqida." },
          why: { en: "Short answers repeat the helper verb: Yes, I was. / No, I wasn't.", ru: "Краткий ответ повторяет вспомогательный глагол: Yes, I was. / No, I wasn't.", uz: "Qisqa javobda yordamchi fe’l takrorlanadi: Yes, I was. / No, I wasn't." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pastcont-e8", kind: "fix", instr: FIX,
          sentence: "My friends was waiting for me outside the cinema.", at: 2, answer: ["were"],
          hint: { en: "My friends = they.", ru: "My friends = they.", uz: "My friends = they." },
          why: { en: "Plural subject → were: My friends were waiting for me.", ru: "Подлежащее во множественном числе → were: My friends were waiting for me.", uz: "Ko‘plikdagi ega → were: My friends were waiting for me." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pastcont-e9", kind: "fix", instr: FIX,
          sentence: "We were swiming in the river when it started to rain.", at: 2, answer: ["swimming"],
          hint: { en: "Check the spelling of the -ing form.", ru: "Проверьте написание формы на -ing.", uz: "-ing shaklining imlosini tekshiring." },
          why: { en: "swim → swimming: one vowel + one consonant at the end, so the m doubles.", ru: "swim → swimming: в конце одна гласная + одна согласная, поэтому m удваивается.", uz: "swim → swimming: oxirida bitta unli + bitta undosh, shuning uchun m ikkilanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pastcont-e10", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is correct?",
          options: ["I was wanting a cup of tea.", "I wanted a cup of tea.", "I was want a cup of tea."], answer: 1,
          wrong: {
            0: { en: "want is a state verb, so it does not take -ing.", ru: "want — глагол состояния, с -ing не употребляется.", uz: "want — holat fe’li, -ing olmaydi." },
            2: { en: "was + base verb is never correct.", ru: "was + глагол в начальной форме — всегда ошибка.", uz: "was + fe’lning oddiy shakli — doim xato." },
          },
          hint: { en: "Is “want” an action or a state?", ru: "want — это действие или состояние?", uz: "want — harakatmi yoki holatmi?" },
          why: { en: "State verbs (want, know, like, need) use the Past Simple: I wanted a cup of tea.", ru: "Глаголы состояния (want, know, like, need) употребляются в Past Simple: I wanted a cup of tea.", uz: "Holat fe’llari (want, know, like, need) Past Simple da ishlatiladi: I wanted a cup of tea." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pastcont-e11", kind: "fill",
          instr: { en: "Write was or were.", ru: "Впишите was или were.", uz: "was yoki were ni yozing." },
          prompt: "What ___ your parents doing at nine o'clock last night?",
          answer: ["were"],
          tr: { ru: "Что делали твои родители вчера в девять вечера?", uz: "Kecha kechqurun soat to‘qqizda ota-onang nima qilayotgan edi?" },
          hint: { en: "your parents = they.", ru: "your parents = they.", uz: "your parents = they." },
          why: { en: "They → were: What were your parents doing?", ru: "They → were: What were your parents doing?", uz: "They → were: What were your parents doing?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pastcont-e12", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["At 6 pm we were having dinner.", "At 6 pm we was having dinner.", "It was raining all morning.", "He wasn't listen to me.", "Were they playing chess?"], answer: [0, 2, 4],
          hint: { en: "Check was/were and the -ing form in each sentence.", ru: "Проверьте в каждом предложении was/were и форму на -ing.", uz: "Har bir gapda was/were va -ing shaklini tekshiring." },
          why: { en: "we was → we were; wasn't listen → wasn't listening. The other three are correct.", ru: "we was → we were; wasn't listen → wasn't listening. Остальные три правильные.", uz: "we was → we were; wasn't listen → wasn't listening. Qolgan uchtasi to‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pastcont-e13", kind: "listen", instr: LISTEN,
          say: "Yesterday at five o'clock Timur was playing football in the park, and his sister was reading at home.",
          prompt: "What was Timur's sister doing at five?",
          options: ["Playing football", "Reading at home", "Walking in the park"], answer: 1,
          wrong: { 0: { en: "That was Timur, not his sister.", ru: "Это делал Тимур, а не его сестра.", uz: "Buni Temur qilayotgan edi, singlisi emas." } },
          hint: { en: "Listen for “his sister was…”.", ru: "Обратите внимание на «his sister was…».", uz: "“his sister was…” qismiga quloq soling." },
          why: { en: "Timur was playing football; his sister was reading at home.", ru: "Тимур играл в футбол, а его сестра читала дома.", uz: "Temur futbol o‘ynayotgan edi, singlisi esa uyda kitob o‘qiyotgan edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pastcont-e14", kind: "listen", instr: LISTEN,
          say: "I wasn't watching TV at nine. I was talking to my grandmother on the phone.",
          prompt: "What was the speaker doing at nine?",
          options: ["Watching TV", "Talking on the phone", "Visiting his grandmother"], answer: 1,
          wrong: {
            0: { en: "Listen again: “I wasn't watching TV”.", ru: "Послушайте ещё раз: «I wasn't watching TV».", uz: "Yana tinglang: “I wasn't watching TV”." },
            2: { en: "He was talking to her on the phone, not visiting her.", ru: "Он разговаривал с ней по телефону, а не был у неё в гостях.", uz: "U buvisi bilan telefonda gaplashayotgan edi, uning uyiga bormagan." },
          },
          hint: { en: "The first sentence is negative.", ru: "Первое предложение отрицательное.", uz: "Birinchi gap inkor gap." },
          why: { en: "He wasn't watching TV; he was talking to his grandmother on the phone.", ru: "Он не смотрел телевизор, а разговаривал с бабушкой по телефону.", uz: "U televizor ko‘rmayotgan edi, buvisi bilan telefonda gaplashayotgan edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pastcont-e15", kind: "order", instr: ORDER_Q,
          words: ["Why", "were", "the", "children", "laughing?"], extra: ["did"],
          tr: { ru: "Почему дети смеялись?", uz: "Bolalar nega kulayotgan edi?" },
          hint: { en: "Why + were + subject + -ing. One word is extra.", ru: "Why + were + подлежащее + -ing. Одно слово лишнее.", uz: "Why + were + ega + -ing. Bitta so‘z ortiqcha." },
          why: { en: "Why were the children laughing? — were goes before the subject; did is not used.", ru: "Why were the children laughing? — were стоит перед подлежащим, did не нужен.", uz: "Why were the children laughing? — were egadan oldin turadi, did kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pastcont-e16", kind: "dict", instr: DICT,
          say: "They were waiting for the bus.",
          answer: ["They were waiting for the bus."],
          hint: { en: "Six words. they + were + -ing.", ru: "Шесть слов. they + were + -ing.", uz: "Olti so‘z. they + were + -ing." },
          why: { en: "They were waiting for the bus. — were with they, and wait for.", ru: "They were waiting for the bus. — were с they и wait for (ждать).", uz: "They were waiting for the bus. — they bilan were, wait for (kutmoq)." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat each sentence. Notice the weak was /wəz/ and were /wə/. Then say what YOU were doing at these times yesterday.",
          ru: "Послушайте и повторите каждое предложение. Обратите внимание на безударные was /wəz/ и were /wə/. Затем скажите, что делали ВЫ вчера в это время.",
          uz: "Har bir gapni tinglang va takrorlang. Urg‘usiz was /wəz/ va were /wə/ ga e’tibor bering. Keyin kecha shu vaqtlarda O‘ZINGIZ nima qilayotganingizni ayting.",
        },
        lines: [
          { voice: "f", text: "At seven in the morning I was having breakfast.", tr: { ru: "В семь утра я завтракала.", uz: "Ertalab soat yettida nonushta qilayotgan edim." } },
          { voice: "m", text: "At one o'clock I was sitting in a café with friends.", tr: { ru: "В час я сидел в кафе с друзьями.", uz: "Soat birda do‘stlarim bilan kafeda o‘tirgan edim." } },
          { voice: "f2", text: "At six my parents were watching the news.", tr: { ru: "В шесть мои родители смотрели новости.", uz: "Soat oltida ota-onam yangiliklarni ko‘rayotgan edi." } },
          { voice: "m2", text: "At midnight I wasn't sleeping. I was reading.", tr: { ru: "В полночь я не спал. Я читал.", uz: "Yarim tunda uxlamayotgan edim. Kitob o‘qiyotgan edim." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "What were you and your family doing yesterday at 7 am, 1 pm, 6 pm and 10 pm? Write 5–7 sentences. Use at least one negative (wasn't / weren't).",
          ru: "Что делали вы и ваша семья вчера в 7 утра, в 1 час дня, в 6 вечера и в 10 вечера? Напишите 5–7 предложений. Используйте хотя бы одно отрицание (wasn't / weren't).",
          uz: "Kecha ertalab soat 7 da, kunduzi soat 1 da, kechqurun 6 da va 10 da siz va oilangiz nima qilayotgan edingiz? 5–7 ta gap yozing. Kamida bitta inkor (wasn't / weren't) ishlating.",
        },
        tips: [
          { en: "I/he/she + was · we/they/you + were.", ru: "I/he/she + was · we/they/you + were.", uz: "I/he/she + was · we/they/you + were." },
          { en: "Don't forget -ing: I was cooking, not I was cook.", ru: "Не забывайте -ing: I was cooking, а не I was cook.", uz: "-ing ni unutmang: I was cooking, I was cook emas." },
          { en: "State verbs (know, want, like) stay in the Past Simple.", ru: "Глаголы состояния (know, want, like) остаются в Past Simple.", uz: "Holat fe’llari (know, want, like) Past Simple da qoladi." },
        ],
        model: "Yesterday at seven in the morning I was having breakfast with my family. My father was reading the news on his phone. At one o'clock I was sitting in a lecture at university. At six my mother and my sister were cooking plov in the kitchen. I wasn't helping them, because I was doing my homework. At ten in the evening we were all watching a film together.",
        modelTr: {
          ru: "Вчера в семь утра я завтракал с семьёй. Папа читал новости в телефоне. В час дня я сидел на лекции в университете. В шесть мама и сестра готовили плов на кухне. Я им не помогал, потому что делал домашнее задание. В десять вечера мы все вместе смотрели фильм.",
          uz: "Kecha ertalab soat yettida oilam bilan nonushta qilayotgan edim. Dadam telefonida yangiliklarni o‘qiyotgan edi. Soat birda universitetda ma’ruzada o‘tirgan edim. Soat oltida oyim va opam oshxonada palov pishirayotgan edi. Men ularga yordam bermayotgan edim, chunki uy vazifamni qilayotgan edim. Kechqurun soat o‘nda hammamiz birga film ko‘rayotgan edik.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-pastcont-q1", kind: "mc", instr: CHOOSE,
        prompt: "At ten o'clock last night my brother ___ a computer game.",
        options: ["were playing", "was playing", "is playing", "was play"], answer: 1,
        hint: { en: "my brother = he; last night = past.", ru: "my brother = he; last night — прошлое.", uz: "my brother = he; last night — o‘tgan zamon." },
        why: { en: "He + was + -ing: my brother was playing.", ru: "He + was + -ing: my brother was playing.", uz: "He + was + -ing: my brother was playing." },
      },
      {
        id: "a2-pastcont-q2", kind: "fill",
        instr: { en: "Write the negative Past Continuous form.", ru: "Напишите отрицательную форму Past Continuous.", uz: "Past Continuous ning inkor shaklini yozing." },
        prompt: "We ___ (not / listen) to the teacher, so we didn't understand the homework.",
        answer: ["weren't listening", "were not listening"],
        tr: { ru: "Мы не слушали учителя, поэтому не поняли домашнее задание.", uz: "Biz o‘qituvchini tinglamayotgan edik, shuning uchun uy vazifasini tushunmadik." },
        hint: { en: "we + weren't + -ing.", ru: "we + weren't + -ing.", uz: "we + weren't + -ing." },
        why: { en: "We weren't (were not) listening.", ru: "We weren't (were not) listening.", uz: "We weren't (were not) listening." },
      },
      {
        id: "a2-pastcont-q3", kind: "order", instr: ORDER_Q,
        words: ["Where", "were", "you", "going?"], extra: ["did"],
        tr: { ru: "Куда ты шёл?", uz: "Qayerga ketayotgan eding?" },
        hint: { en: "Where + were + you + -ing?", ru: "Where + were + you + -ing?", uz: "Where + were + you + -ing?" },
        why: { en: "Where were you going? — were before the subject, no did.", ru: "Where were you going? — were перед подлежащим, did не нужен.", uz: "Where were you going? — were egadan oldin, did kerak emas." },
      },
      {
        id: "a2-pastcont-q4", kind: "fix", instr: FIX,
        sentence: "Olga was sit in the garden at four o'clock.", at: 2, answer: ["sitting"],
        hint: { en: "was + verb-ing. Watch the spelling.", ru: "was + глагол с -ing. Следите за написанием.", uz: "was + fe’l-ing. Imloga e’tibor bering." },
        why: { en: "was sitting: sit → sitting (double t).", ru: "was sitting: sit → sitting (удвоение t).", uz: "was sitting: sit → sitting (t ikkilanadi)." },
      },
      {
        id: "a2-pastcont-q5", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["I was knowing his name.", "When I was ten, I was swimming every day.", "It was snowing when we got up."], answer: 2,
        wrong: {
          0: { en: "know is a state verb: I knew his name.", ru: "know — глагол состояния: I knew his name.", uz: "know — holat fe’li: I knew his name." },
          1: { en: "A habit (every day) → Past Simple: I swam every day.", ru: "Привычка (every day) → Past Simple: I swam every day.", uz: "Odat (every day) → Past Simple: I swam every day." },
        },
        hint: { en: "No state verbs and no habits with was/were + -ing.", ru: "Никаких глаголов состояния и привычек с was/were + -ing.", uz: "was/were + -ing bilan holat fe’llari va odatlar ishlatilmaydi." },
        why: { en: "It was snowing = background, in progress when we got up.", ru: "It was snowing — фон: снег шёл, когда мы встали.", uz: "It was snowing — fon: biz turganimizda qor yog‘ayotgan edi." },
      },
    ],
  },
  {
    id: "a2-when-while", level: "a2", unit: "a2-u2", title: "when and while",
    mins: 20, skills: ["grammar", "listening", "writing"],
    goal: {
      en: "You will be able to join a long past action and a short past action with when and while, and talk about two actions that were happening at the same time.",
      ru: "Вы сможете соединять длительное и короткое действие в прошлом с помощью when и while и рассказывать о двух действиях, которые происходили одновременно.",
      uz: "Siz when va while yordamida o‘tmishdagi uzoq va qisqa harakatni bog‘lay olasiz hamda bir vaqtda davom etgan ikki harakat haqida gapira olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "A long action and a short action", ru: "Длительное и короткое действие", uz: "Uzoq harakat va qisqa harakat" },
        body: {
          en: "In stories, a longer action is often in progress (Past Continuous), and then a short action happens in the middle of it (Past Simple). The short action often interrupts the long one: I was cooking when the phone rang. Use when before the short action and while before the long action.",
          ru: "В рассказах часто одно длительное действие идёт (Past Continuous), и посреди него происходит короткое действие (Past Simple). Короткое действие часто прерывает длительное: I was cooking when the phone rang. — Я готовил, когда зазвонил телефон. When ставим перед коротким действием, while — перед длительным.",
          uz: "Hikoyalarda ko‘pincha uzoqroq harakat davom etayotgan bo‘ladi (Past Continuous) va uning o‘rtasida qisqa harakat sodir bo‘ladi (Past Simple). Qisqa harakat ko‘pincha uzoq harakatni bo‘lib qo‘yadi: I was cooking when the phone rang. — Ovqat pishirayotganimda telefon jiringladi. When qisqa harakatdan oldin, while esa uzoq harakatdan oldin qo‘yiladi.",
        },
        rules: [
          { en: "long (was/were + -ing) + when + short (Past Simple): I was cooking when the phone rang.", ru: "длительное (was/were + -ing) + when + короткое (Past Simple): I was cooking when the phone rang.", uz: "uzoq (was/were + -ing) + when + qisqa (Past Simple): I was cooking when the phone rang." },
          { en: "while + long (was/were + -ing), short (Past Simple): While I was cooking, the phone rang.", ru: "while + длительное (was/were + -ing), короткое (Past Simple): While I was cooking, the phone rang.", uz: "while + uzoq (was/were + -ing), qisqa (Past Simple): While I was cooking, the phone rang." },
          { en: "If the when/while part comes first, put a comma after it.", ru: "Если часть с when/while стоит в начале, после неё ставим запятую.", uz: "Agar when/while li qism gap boshida kelsa, undan keyin vergul qo‘yiladi." },
          { en: "NOT while + a short action: When the bus came, … (NOT While the bus came).", ru: "НЕ while + короткое действие: When the bus came, … (НЕ While the bus came).", uz: "while + qisqa harakat ISHLATILMAYDI: When the bus came, … (While the bus came — XATO)." },
        ],
        pattern: "long: was/were + -ing  ·  when + short: Past Simple  ·  While + long, short",
      },
      {
        t: "explain",
        head: { en: "Two actions at the same time, or one after another", ru: "Два действия одновременно или одно за другим", uz: "Bir vaqtdagi ikki harakat yoki ketma-ket harakatlar" },
        body: {
          en: "Two long actions happening at the same time: while + Past Continuous, Past Continuous: While I was cooking, my brother was doing his homework. But two Past Simple verbs with when show one action AFTER the other: When the phone rang, I answered it (first it rang, then I answered).",
          ru: "Два длительных действия одновременно: while + Past Continuous, Past Continuous: While I was cooking, my brother was doing his homework. — Пока я готовил, брат делал уроки. А два глагола в Past Simple с when показывают действия одно ПОСЛЕ другого: When the phone rang, I answered it. — Когда зазвонил телефон, я ответил (сначала звонок, потом ответ).",
          uz: "Bir vaqtda davom etgan ikki uzoq harakat: while + Past Continuous, Past Continuous: While I was cooking, my brother was doing his homework. — Men ovqat pishirayotganimda ukam uy vazifasini qilayotgan edi. When bilan ikki Past Simple fe’l esa harakatlar birin-ketin bo‘lganini bildiradi: When the phone rang, I answered it. — Telefon jiringlaganda, javob berdim (avval jiringladi, keyin javob berdim).",
        },
        rules: [
          { en: "When I arrived, they were having dinner. = dinner was already in progress.", ru: "When I arrived, they were having dinner. = ужин уже шёл, когда я пришёл.", uz: "When I arrived, they were having dinner. = men kelganimda kechki ovqat allaqachon davom etayotgan edi." },
          { en: "When I arrived, they had dinner. = I arrived first, then they started dinner.", ru: "When I arrived, they had dinner. = сначала я пришёл, потом они поужинали.", uz: "When I arrived, they had dinner. = avval men keldim, keyin ular kechki ovqatni yedi." },
          { en: "While + two long actions: While Mum was sleeping, the children were playing quietly.", ru: "While + два длительных действия: While Mum was sleeping, the children were playing quietly.", uz: "While + ikki uzoq harakat: While Mum was sleeping, the children were playing quietly." },
        ],
      },
      {
        t: "explain",
        head: { en: "How your language helps", ru: "Как помогает русский язык", uz: "Ona tilingiz qanday yordam beradi" },
        body: {
          en: "Look at the verb aspect in your language. A verb that means “was doing” (a process) becomes the Past Continuous; a verb that means “did, finished” (one moment) becomes the Past Simple.",
          ru: "Смотрите на вид глагола. «Когда я готовил (несовершенный вид — процесс), зазвонил (совершенный вид — момент) телефон» → I was cooking when the phone rang. Несовершенный вид в такой фразе → Past Continuous, совершенный → Past Simple. «Пока» почти всегда = while.",
          uz: "O‘zbek tilida -(a)yotganimda / -(a)yotganida shakli ingliz tilidagi while + Past Continuous ga mos keladi: Ovqat pishirayotganimda telefon jiringladi → While I was cooking, the phone rang. “jiringladi” — bir lahzalik harakat → Past Simple. -ganda (kelganimda, jiringlaganda) esa odatda when + Past Simple: Men kelganimda… → When I arrived, …",
        },
        rules: [
          { en: "process → was/were + -ing · one moment → Past Simple.", ru: "процесс (несов. вид) → was/were + -ing · момент (сов. вид) → Past Simple.", uz: "jarayon (-yotgan edi) → was/were + -ing · bir lahza (-di) → Past Simple." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "I was cooking dinner when the phone rang.", tr: { ru: "Я готовил ужин, когда зазвонил телефон.", uz: "Kechki ovqat pishirayotganimda telefon jiringladi." }, hl: "when the phone rang" },
          {
            en: "While I was cooking dinner, the phone rang.", tr: { ru: "Пока я готовил ужин, зазвонил телефон.", uz: "Men kechki ovqat pishirayotganimda telefon jiringladi." }, hl: "While I was cooking",
            note: { en: "The while part comes first, so we put a comma.", ru: "Часть с while стоит первой, поэтому ставим запятую.", uz: "while li qism birinchi kelgan, shuning uchun vergul qo‘yiladi." },
          },
          { en: "Madina was walking home when it started to rain.", tr: { ru: "Мадина шла домой, когда начался дождь.", uz: "Madina uyga ketayotganida yomg‘ir boshlandi." }, hl: "when it started" },
          { en: "We were watching a film when the lights went out.", tr: { ru: "Мы смотрели фильм, когда погас свет.", uz: "Biz film ko‘rayotganimizda svet o‘chib qoldi." }, hl: "when the lights went out" },
          { en: "While Timur was sleeping, his cat ate his breakfast.", tr: { ru: "Пока Тимур спал, кошка съела его завтрак.", uz: "Temur uxlayotganida mushugi uning nonushtasini yeb qo‘ydi." }, hl: "While Timur was sleeping" },
          {
            en: "While I was washing the dishes, my brother was playing computer games.", tr: { ru: "Пока я мыл посуду, брат играл в компьютерные игры.", uz: "Men idish yuvayotganimda ukam kompyuter o‘yini o‘ynayotgan edi." }, hl: "my brother was playing",
            note: { en: "Two long actions at the same time: both in the Past Continuous.", ru: "Два длительных действия одновременно: оба в Past Continuous.", uz: "Bir vaqtdagi ikki uzoq harakat: ikkalasi ham Past Continuous da." },
          },
          { en: "When I got to the station, the train was leaving.", tr: { ru: "Когда я добрался до вокзала, поезд уже отправлялся.", uz: "Vokzalga yetib kelganimda poyezd jo‘nab ketayotgan edi." }, hl: "the train was leaving" },
          {
            en: "When the teacher came in, the students stood up.", tr: { ru: "Когда вошёл учитель, ученики встали.", uz: "O‘qituvchi kirganda o‘quvchilar o‘rnidan turdi." }, hl: "the students stood up",
            note: { en: "Two Past Simple verbs: first he came in, then they stood up.", ru: "Два глагола в Past Simple: сначала он вошёл, потом они встали.", uz: "Ikki Past Simple fe’l: avval u kirdi, keyin ular turdi." },
          },
          { en: "Anna broke her leg while she was skiing in the mountains.", tr: { ru: "Анна сломала ногу, когда каталась на лыжах в горах.", uz: "Anna tog‘da chang‘i uchayotganida oyog‘ini sindirib oldi." }, hl: "while she was skiing" },
          { en: "I saw an old friend while I was waiting for the bus.", tr: { ru: "Я увидел старого друга, пока ждал автобус.", uz: "Avtobus kutayotganimda eski do‘stimni ko‘rib qoldim." }, hl: "while I was waiting" },
          { en: "What were you doing when I called you?", tr: { ru: "Что ты делал, когда я тебе позвонил?", uz: "Senga qo‘ng‘iroq qilganimda nima qilayotgan eding?" }, hl: "What were you doing when" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "ring", ipa: "/rɪŋ/", pos: "verb (rang)", def: { en: "to make a sound (a phone or a bell)", ru: "звонить, звенеть (о телефоне или звонке)", uz: "jiringlamoq (telefon yoki qo‘ng‘iroq)" }, tr: { ru: "звонить", uz: "jiringlamoq" }, ex: "The phone rang while I was having a shower.", exTr: { ru: "Телефон зазвонил, когда я был в душе.", uz: "Dush qabul qilayotganimda telefon jiringladi." } },
          { w: "go out", ipa: "/ˌɡəʊ ˈaʊt/", pos: "phrasal verb (went out)", def: { en: "to stop shining or burning (lights, fire)", ru: "перестать светить или гореть (свет, огонь)", uz: "o‘chib qolmoq (chiroq, olov)" }, tr: { ru: "погаснуть", uz: "o‘chib qolmoq" }, ex: "Suddenly all the lights went out.", exTr: { ru: "Вдруг погас весь свет.", uz: "To‘satdan hamma chiroqlar o‘chib qoldi." } },
          { w: "break", ipa: "/breɪk/", pos: "verb (broke)", def: { en: "to damage something so it is in pieces or does not work", ru: "повредить что-то так, что оно разбито или не работает", uz: "biror narsani parchalab yoki ishlamaydigan qilib qo‘ymoq" }, tr: { ru: "ломать, разбивать", uz: "sindirmoq" }, ex: "He broke his arm while he was playing football.", exTr: { ru: "Он сломал руку, когда играл в футбол.", uz: "U futbol o‘ynayotganida qo‘lini sindirib oldi." } },
          { w: "fall over", ipa: "/ˌfɔːl ˈəʊvə/", pos: "phrasal verb (fell over)", def: { en: "to fall to the ground", ru: "упасть на землю", uz: "yerga yiqilmoq" }, tr: { ru: "упасть", uz: "yiqilib tushmoq" }, ex: "I fell over while I was running for the bus.", exTr: { ru: "Я упал, когда бежал за автобусом.", uz: "Avtobusga yugurayotganimda yiqilib tushdim." } },
          { w: "drop", ipa: "/drɒp/", pos: "verb", def: { en: "to let something fall by accident", ru: "случайно уронить что-то", uz: "biror narsani bilmasdan tushirib yubormoq" }, tr: { ru: "ронять", uz: "tushirib yubormoq" }, ex: "She dropped her phone while she was getting off the bus.", exTr: { ru: "Она уронила телефон, когда выходила из автобуса.", uz: "U avtobusdan tushayotganida telefonini tushirib yubordi." } },
          { w: "slip", ipa: "/slɪp/", pos: "verb", def: { en: "to slide by accident on something wet or icy", ru: "случайно поскользнуться на мокром или льду", uz: "ho‘l yoki muzli joyda sirpanib ketmoq" }, tr: { ru: "поскользнуться", uz: "toyib ketmoq" }, ex: "Grandpa slipped on the ice while he was walking to the shop.", exTr: { ru: "Дедушка поскользнулся на льду, когда шёл в магазин.", uz: "Bobom do‘konga ketayotganida muzda toyib ketdi." } },
          { w: "notice", ipa: "/ˈnəʊtɪs/", pos: "verb", def: { en: "to see or hear something and pay attention to it", ru: "увидеть или услышать что-то и обратить внимание", uz: "biror narsani ko‘rib yoki eshitib, e’tibor bermoq" }, tr: { ru: "замечать", uz: "payqamoq" }, ex: "I noticed a strange man while I was waiting outside.", exTr: { ru: "Пока я ждал на улице, я заметил странного человека.", uz: "Tashqarida kutayotganimda g‘alati odamni payqab qoldim." } },
          { w: "knock", ipa: "/nɒk/", pos: "verb", def: { en: "to hit a door with your hand so people inside hear you", ru: "стучать рукой в дверь, чтобы вас услышали", uz: "ichkaridagilar eshitishi uchun eshikni qo‘l bilan urmoq" }, tr: { ru: "стучать", uz: "taqillatmoq" }, ex: "Someone knocked on the door while we were eating.", exTr: { ru: "Кто-то постучал в дверь, пока мы ели.", uz: "Biz ovqatlanayotganimizda kimdir eshikni taqillatdi." } },
          { w: "arrive", ipa: "/əˈraɪv/", pos: "verb", def: { en: "to come to a place", ru: "прибыть, приехать куда-то", uz: "biror joyga kelmoq, yetib kelmoq" }, tr: { ru: "прибывать", uz: "yetib kelmoq" }, ex: "When we arrived, the party was starting.", exTr: { ru: "Когда мы приехали, вечеринка как раз начиналась.", uz: "Biz yetib kelganimizda bazm boshlanayotgan edi." } },
          { w: "hurt", ipa: "/hɜːt/", pos: "verb (hurt)", def: { en: "to cause pain to a part of your body", ru: "причинить боль части тела", uz: "tananing biror joyini og‘ritmoq" }, tr: { ru: "ушибить, поранить", uz: "lat yemoq, og‘ritmoq" }, ex: "I hurt my hand while I was cutting bread.", exTr: { ru: "Я поранил руку, когда резал хлеб.", uz: "Non kesayotganimda qo‘limni jarohatlab oldim." } },
          { w: "happen", ipa: "/ˈhæpən/", pos: "verb", def: { en: "to take place (an event)", ru: "происходить, случаться", uz: "sodir bo‘lmoq" }, tr: { ru: "случаться", uz: "bo‘lmoq, sodir bo‘lmoq" }, ex: "What happened while I was away?", exTr: { ru: "Что случилось, пока меня не было?", uz: "Men yo‘qligimda nima bo‘ldi?" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "Timur! What happened to your arm?", tr: { ru: "Тимур! Что случилось с твоей рукой?", uz: "Temur! Qo‘lingga nima bo‘ldi?" } },
          { who: "Timur", voice: "m", text: "I fell off my bike on Saturday. I was riding to the market when a dog ran into the road.", tr: { ru: "Я упал с велосипеда в субботу. Я ехал на рынок, когда на дорогу выбежала собака.", uz: "Shanba kuni velosipeddan yiqildim. Bozorga ketayotganimda yo‘lga it yugurib chiqdi." } },
          { who: "Olga", voice: "f", text: "Oh no! Were you going fast?", tr: { ru: "О нет! Ты ехал быстро?", uz: "Voy! Tez ketayotgan edingmi?" } },
          { who: "Timur", voice: "m", text: "Not really, but I wasn't looking at the road. I was checking my phone.", tr: { ru: "Не очень, но я не смотрел на дорогу. Я смотрел в телефон.", uz: "Unchalik emas, lekin yo‘lga qaramayotgan edim. Telefonimni tekshirayotgan edim." } },
          { who: "Olga", voice: "f", text: "Timur! And what happened then?", tr: { ru: "Тимур! А что было потом?", uz: "Temur! Keyin nima bo‘ldi?" } },
          { who: "Timur", voice: "m", text: "While I was lying on the ground, a kind woman stopped and called my dad. Now I always look at the road!", tr: { ru: "Пока я лежал на земле, одна добрая женщина остановилась и позвонила моему папе. Теперь я всегда смотрю на дорогу!", uz: "Men yerda yotganimda bir mehribon ayol to‘xtab, dadamga qo‘ng‘iroq qildi. Endi doim yo‘lga qarayman!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "While I cooked, the phone was ringing.", right: "While I was cooking, the phone rang.",
            why: { en: "The long action (cooking) takes the Past Continuous; the short action (rang) takes the Past Simple. Don't swap them.", ru: "Длительное действие (cooking) — в Past Continuous, короткое (rang) — в Past Simple. Не меняйте их местами.", uz: "Uzoq harakat (cooking) — Past Continuous da, qisqa harakat (rang) — Past Simple da. Ularni almashtirmang." },
          },
          {
            wrong: "I was having a shower when the phone was ringing.", right: "I was having a shower when the phone rang.",
            why: { en: "After when, the short action is in the Past Simple.", ru: "После when короткое действие стоит в Past Simple.", uz: "when dan keyin qisqa harakat Past Simple da bo‘ladi." },
          },
          {
            wrong: "While the bus came, I was reading.", right: "When the bus came, I was reading.",
            why: { en: "while goes with a long action. For a short action use when.", ru: "while употребляется с длительным действием. Для короткого действия нужен when.", uz: "while uzoq harakat bilan keladi. Qisqa harakat uchun when ishlatiladi." },
          },
          {
            wrong: "When I was walking home, I was seeing an accident.", right: "When I was walking home, I saw an accident.",
            why: { en: "see is a short action here (and a state verb): use saw.", ru: "see здесь — короткое действие (и глагол восприятия): нужно saw. По-русски «увидел» — совершенный вид → Past Simple.", uz: "see bu yerda qisqa harakat (va idrok fe’li): saw kerak. “Ko‘rib qoldim” — bir lahzalik harakat → Past Simple." },
          },
          {
            wrong: "When I came home, my mum cooked dinner. (She was already in the kitchen.)", right: "When I came home, my mum was cooking dinner.",
            why: { en: "If the action was already in progress when you arrived, use the Past Continuous. cooked would mean she started after you came.", ru: "Если действие уже шло, когда вы пришли, нужен Past Continuous. cooked значило бы, что она начала готовить после вашего прихода.", uz: "Agar siz kelganingizda harakat allaqachon davom etayotgan bo‘lsa, Past Continuous kerak. cooked esa u siz kelgandan keyin pishira boshlaganini bildiradi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-when-while-e1", kind: "mc", instr: CHOOSE,
          prompt: "I ___ a shower when the doorbell rang.",
          options: ["was having", "had", "have", "were having"], answer: 0,
          wrong: {
            1: { en: "The shower was the long action in progress: was having.", ru: "Душ — длительное действие в процессе: was having.", uz: "Dush — davom etayotgan uzoq harakat: was having." },
            3: { en: "With I we use was.", ru: "С I используется was.", uz: "I bilan was ishlatiladi." },
          },
          hint: { en: "Which action is long and which is short?", ru: "Какое действие длительное, а какое короткое?", uz: "Qaysi harakat uzoq, qaysi biri qisqa?" },
          why: { en: "Long action → Past Continuous: I was having a shower when the doorbell rang (short).", ru: "Длительное действие → Past Continuous: I was having a shower, когда прозвенел (коротко) звонок.", uz: "Uzoq harakat → Past Continuous: I was having a shower, eshik qo‘ng‘irog‘i (qisqa) chalinganda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-when-while-e2", kind: "mc", instr: CHOOSE,
          prompt: "We were playing tennis when it ___ to rain.",
          options: ["started", "was starting", "starts"], answer: 0,
          wrong: {
            1: { en: "Starting to rain is the short action here: Past Simple.", ru: "Начало дождя — короткое действие: Past Simple.", uz: "Yomg‘ir boshlanishi — qisqa harakat: Past Simple." },
            2: { en: "The story is in the past.", ru: "История в прошедшем времени.", uz: "Hikoya o‘tgan zamonda." },
          },
          hint: { en: "After when → the short action.", ru: "После when — короткое действие.", uz: "when dan keyin — qisqa harakat." },
          why: { en: "when + Past Simple for the short action: when it started to rain.", ru: "when + Past Simple для короткого действия: when it started to rain.", uz: "Qisqa harakat uchun when + Past Simple: when it started to rain." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-when-while-e3", kind: "fill", instr: FILL_VERB,
          prompt: "While Aziz ___ (drive — long action) to work, he heard a strange noise.",
          answer: ["was driving"],
          tr: { ru: "Когда Азиз ехал на работу, он услышал странный звук.", uz: "Aziz ishga mashinada ketayotganida g‘alati tovush eshitdi." },
          hint: { en: "while + was/were + -ing.", ru: "while + was/were + -ing.", uz: "while + was/were + -ing." },
          why: { en: "while + long action: While Aziz was driving to work, he heard (short) a noise.", ru: "while + длительное действие: While Aziz was driving to work, he heard (коротко) a noise.", uz: "while + uzoq harakat: While Aziz was driving to work, he heard (qisqa) a noise." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-when-while-e4", kind: "fill", instr: FILL_VERB,
          prompt: "The lights ___ (go out — short action) while we were watching TV.",
          answer: ["went out"],
          tr: { ru: "Свет погас, пока мы смотрели телевизор.", uz: "Biz televizor ko‘rayotganimizda svet o‘chib qoldi." },
          hint: { en: "go out → Past Simple (irregular).", ru: "go out → Past Simple (неправильный глагол).", uz: "go out → Past Simple (noto‘g‘ri fe’l)." },
          why: { en: "The short action is in the Past Simple: went out.", ru: "Короткое действие — в Past Simple: went out.", uz: "Qisqa harakat Past Simple da: went out." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-when-while-e5", kind: "match",
          instr: { en: "Match the beginnings and endings.", ru: "Соедините начала и концы предложений.", uz: "Gaplarning boshi va oxirini moslang." },
          pairs: [
            { en: "I was walking in the park…", m: { en: "…when I met my old teacher.", ru: "…when I met my old teacher.", uz: "…when I met my old teacher." } },
            { en: "While Grandma was sleeping,…", m: { en: "…the children were playing quietly.", ru: "…the children were playing quietly.", uz: "…the children were playing quietly." } },
            { en: "Sara fell over…", m: { en: "…while she was running for the bus.", ru: "…while she was running for the bus.", uz: "…while she was running for the bus." } },
            { en: "We were having dinner…", m: { en: "…when our neighbour knocked on the door.", ru: "…when our neighbour knocked on the door.", uz: "…when our neighbour knocked on the door." } },
          ],
          hint: { en: "Look at the pronouns (I, she, our) and at when/while.", ru: "Смотрите на местоимения (I, she, our) и на when/while.", uz: "Olmoshlarga (I, she, our) va when/while ga qarang." },
          why: { en: "I … when I met; Sara … while she was running; We … our neighbour; While Grandma was sleeping, the children were playing (two long actions).", ru: "I … when I met; Sara … while she was running; We … our neighbour; While Grandma was sleeping, the children were playing (два длительных действия).", uz: "I … when I met; Sara … while she was running; We … our neighbour; While Grandma was sleeping, the children were playing (ikki uzoq harakat)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-when-while-e6", kind: "mc", instr: CHOOSE,
          prompt: "I was sleeping ___ the fire alarm rang.",
          options: ["when", "while"], answer: 0,
          wrong: { 1: { en: "while goes before a long action; the alarm ringing is short.", ru: "while ставят перед длительным действием, а звонок сигнализации — короткое.", uz: "while uzoq harakatdan oldin keladi; signal chalinishi esa qisqa." } },
          hint: { en: "Is “the fire alarm rang” long or short?", ru: "«the fire alarm rang» — длительное или короткое?", uz: "“the fire alarm rang” uzoqmi yoki qisqa?" },
          why: { en: "when + short action in the Past Simple: when the fire alarm rang.", ru: "when + короткое действие в Past Simple: when the fire alarm rang.", uz: "when + Past Simple dagi qisqa harakat: when the fire alarm rang." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-when-while-e7", kind: "mc", instr: CHOOSE,
          prompt: "___ I was doing my homework, my sister was watching TV.",
          options: ["While", "During", "Then"], answer: 0,
          wrong: {
            1: { en: "during goes before a noun (during the lesson), not before a sentence.", ru: "during ставят перед существительным (during the lesson), а не перед предложением.", uz: "during otdan oldin keladi (during the lesson), gapdan oldin emas." },
            2: { en: "then means “after that”, but here the actions are at the same time.", ru: "then значит «потом», а здесь действия одновременные.", uz: "then “keyin” degani, bu yerda esa harakatlar bir vaqtda." },
          },
          hint: { en: "Two actions at the same time.", ru: "Два действия одновременно.", uz: "Bir vaqtdagi ikki harakat." },
          why: { en: "While + Past Continuous, Past Continuous = two long actions at the same time.", ru: "While + Past Continuous, Past Continuous = два длительных действия одновременно.", uz: "While + Past Continuous, Past Continuous = bir vaqtdagi ikki uzoq harakat." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-when-while-e8", kind: "mc", instr: CHOOSE,
          prompt: "“When Tom arrived, we had dinner.” What does it mean?",
          options: ["Tom arrived first, and then we had dinner.", "We were in the middle of dinner when Tom arrived."], answer: 0,
          wrong: { 1: { en: "For that meaning we say: we were having dinner.", ru: "Для этого значения говорят: we were having dinner.", uz: "Bu ma’no uchun we were having dinner deyiladi." } },
          hint: { en: "Two Past Simple verbs with when = one after another.", ru: "Два Past Simple с when = одно за другим.", uz: "when bilan ikki Past Simple = birin-ketin." },
          why: { en: "had (Past Simple) = dinner started after Tom arrived. were having = dinner was already in progress.", ru: "had (Past Simple) = ужин начался после прихода Тома. were having = ужин уже шёл.", uz: "had (Past Simple) = kechki ovqat Tom kelgandan keyin boshlandi. were having = ovqat allaqachon davom etayotgan edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-when-while-e9", kind: "fix", instr: FIX,
          sentence: "Olga was walking home while it started to rain.", at: 4, answer: ["when"],
          hint: { en: "“it started to rain” is a short action.", ru: "«it started to rain» — короткое действие.", uz: "“it started to rain” — qisqa harakat." },
          why: { en: "Before a short action in the Past Simple we use when: Olga was walking home when it started to rain.", ru: "Перед коротким действием в Past Simple нужен when: Olga was walking home when it started to rain.", uz: "Past Simple dagi qisqa harakatdan oldin when ishlatiladi: Olga was walking home when it started to rain." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-when-while-e10", kind: "fix", instr: FIX,
          sentence: "While the teacher was talking, Aziz fall asleep.", at: 6, answer: ["fell"],
          hint: { en: "The short action needs the Past Simple. fall is irregular.", ru: "Короткому действию нужен Past Simple. fall — неправильный глагол.", uz: "Qisqa harakatga Past Simple kerak. fall — noto‘g‘ri fe’l." },
          why: { en: "fall → fell: While the teacher was talking, Aziz fell asleep.", ru: "fall → fell: While the teacher was talking, Aziz fell asleep.", uz: "fall → fell: While the teacher was talking, Aziz fell asleep." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-when-while-e11", kind: "fix", instr: FIX,
          sentence: "When the phone rang, I was have a shower.", at: 6, answer: ["having"],
          hint: { en: "was + verb-ing.", ru: "was + глагол с -ing.", uz: "was + fe’l-ing." },
          why: { en: "The long action: I was having a shower.", ru: "Длительное действие: I was having a shower.", uz: "Uzoq harakat: I was having a shower." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-when-while-e12", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "While I was shopping, I lost my wallet.",
            "While I lost my wallet, I was shopping.",
            "The phone rang while we were eating.",
            "I was cooking when the phone was ringing.",
            "While Dad was washing the car, Mum was reading.",
          ],
          answer: [0, 2, 4],
          hint: { en: "while + long action; when + short action; two long actions are both continuous.", ru: "while + длительное действие; when + короткое; два длительных — оба в Continuous.", uz: "while + uzoq harakat; when + qisqa harakat; ikki uzoq harakat — ikkalasi ham Continuous." },
          why: { en: "Sentence 2 puts while before a short action; sentence 4 puts the short action (rang) in the Continuous. The others are correct.", ru: "Во 2-м while стоит перед коротким действием; в 4-м короткое действие (rang) в Continuous. Остальные правильные.", uz: "2-gapda while qisqa harakatdan oldin turibdi; 4-gapda qisqa harakat (rang) Continuous da. Qolganlari to‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-when-while-e13", kind: "listen", instr: LISTEN,
          say: "I was running for the bus when I slipped on the ice and fell over.",
          prompt: "What was the speaker doing when he slipped?",
          options: ["Running for the bus", "Waiting at the bus stop", "Getting off the bus"], answer: 0,
          hint: { en: "Listen for was + -ing.", ru: "Слушайте was + -ing.", uz: "was + -ing ga quloq soling." },
          why: { en: "He was running for the bus (long action) when he slipped (short action).", ru: "Он бежал за автобусом (длительное действие), когда поскользнулся (короткое).", uz: "U avtobusga yugurayotgan edi (uzoq harakat), shunda toyib ketdi (qisqa harakat)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-when-while-e14", kind: "listen", instr: LISTEN,
          say: "While my mother was making plov, my father was cleaning the car and I was doing my homework.",
          prompt: "Who was cleaning the car?",
          options: ["The mother", "The father", "The speaker"], answer: 1,
          wrong: {
            0: { en: "The mother was making plov.", ru: "Мама готовила плов.", uz: "Oyisi palov pishirayotgan edi." },
            2: { en: "The speaker was doing homework.", ru: "Говорящий делал уроки.", uz: "Gapiruvchi uy vazifasini qilayotgan edi." },
          },
          hint: { en: "Three people, three long actions at the same time.", ru: "Три человека, три длительных действия одновременно.", uz: "Uch kishi, bir vaqtdagi uchta uzoq harakat." },
          why: { en: "My father was cleaning the car — all three actions were happening at the same time.", ru: "My father was cleaning the car — все три действия происходили одновременно.", uz: "My father was cleaning the car — uchala harakat bir vaqtda bo‘layotgan edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-when-while-e15", kind: "order", instr: ORDER_Q,
          words: ["Who", "were", "you", "talking", "to?"], extra: ["did"],
          tr: { ru: "С кем ты разговаривал?", uz: "Kim bilan gaplashayotgan eding?" },
          hint: { en: "Who + were + you + -ing + to? One word is extra.", ru: "Who + were + you + -ing + to? Одно слово лишнее.", uz: "Who + were + you + -ing + to? Bitta so‘z ortiqcha." },
          why: { en: "Who were you talking to? — the preposition to stays at the end in English questions.", ru: "Who were you talking to? — в английских вопросах предлог to остаётся в конце.", uz: "Who were you talking to? — ingliz tilidagi savollarda to predlogi oxirida qoladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-when-while-e16", kind: "dict", instr: DICT,
          say: "The lights went out while we were watching TV.",
          answer: ["The lights went out while we were watching TV.", "The lights went out while we were watching T.V."],
          hint: { en: "Short action first, then while + long action.", ru: "Сначала короткое действие, потом while + длительное.", uz: "Avval qisqa harakat, keyin while + uzoq harakat." },
          why: { en: "went out = Past Simple (short); were watching = Past Continuous (long).", ru: "went out — Past Simple (короткое); were watching — Past Continuous (длительное).", uz: "went out — Past Simple (qisqa); were watching — Past Continuous (uzoq)." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Read B's part aloud. Answer A's questions about a small accident. Then tell your own story: what were you doing when something happened?",
          ru: "Прочитайте вслух реплики B. Отвечайте на вопросы A о небольшом происшествии. Потом расскажите свою историю: что вы делали, когда что-то случилось?",
          uz: "B ning gaplarini ovoz chiqarib o‘qing. A ning kichik hodisa haqidagi savollariga javob bering. Keyin o‘z hikoyangizni aytib bering: biror narsa sodir bo‘lganda nima qilayotgan edingiz?",
        },
        lines: [
          { who: "A", voice: "f", text: "Why is your phone broken?", tr: { ru: "Почему у тебя разбит телефон?", uz: "Telefoning nega singan?" } },
          { who: "B", voice: "m", text: "I dropped it while I was getting off the bus.", tr: { ru: "Я уронил его, когда выходил из автобуса.", uz: "Avtobusdan tushayotganimda tushirib yubordim." } },
          { who: "A", voice: "f", text: "Oh no! What were you doing?", tr: { ru: "О нет! А что ты делал?", uz: "Voy! Nima qilayotgan eding?" } },
          { who: "B", voice: "m", text: "I was texting my friend when somebody pushed me.", tr: { ru: "Я писал сообщение другу, когда меня кто-то толкнул.", uz: "Do‘stimga xabar yozayotgan edim, shunda kimdir meni turtib yubordi." } },
          { who: "A", voice: "f", text: "That's terrible. Did you get a new one?", tr: { ru: "Ужасно. Ты купил новый?", uz: "Dahshat. Yangisini oldingmi?" } },
          { who: "B", voice: "m", text: "Not yet. I'm saving money!", tr: { ru: "Пока нет. Я коплю деньги!", uz: "Hali yo‘q. Pul yig‘yapman!" } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write about a time when something unexpected happened to you. Say what you (and other people) were doing and what happened. Use when and while at least once each.",
          ru: "Напишите о случае, когда с вами произошло что-то неожиданное. Расскажите, что вы (и другие люди) делали и что случилось. Используйте when и while хотя бы по одному разу.",
          uz: "Siz bilan kutilmagan voqea sodir bo‘lgan bir holat haqida yozing. Siz (va boshqalar) nima qilayotganingizni va nima bo‘lganini ayting. when va while ni kamida bir martadan ishlating.",
        },
        tips: [
          { en: "Long action: was/were + -ing. Short action: Past Simple.", ru: "Длительное действие: was/were + -ing. Короткое: Past Simple.", uz: "Uzoq harakat: was/were + -ing. Qisqa harakat: Past Simple." },
          { en: "Put a comma after a when/while part at the start: While I was…, …", ru: "Ставьте запятую после части с when/while в начале: While I was…, …", uz: "Boshidagi when/while li qismdan keyin vergul qo‘ying: While I was…, …" },
        ],
        model: "Last winter I was walking to university with my friend Dilnoza. It was snowing and we were talking about our exams. While we were crossing the road, I slipped on the ice and fell over. I was lying in the snow when a young man stopped his car and helped me. He was very kind. Luckily, I didn't break anything.",
        modelTr: {
          ru: "Прошлой зимой я шла в университет с подругой Дилнозой. Шёл снег, и мы разговаривали об экзаменах. Когда мы переходили дорогу, я поскользнулась на льду и упала. Я лежала в снегу, когда один молодой человек остановил машину и помог мне. Он был очень добрый. К счастью, я ничего не сломала.",
          uz: "O‘tgan qishda dugonam Dilnoza bilan universitetga ketayotgan edim. Qor yog‘ayotgan edi, biz imtihonlarimiz haqida gaplashayotgan edik. Yo‘ldan o‘tayotganimizda muzda toyib, yiqilib tushdim. Qorda yotganimda bir yigit mashinasini to‘xtatib, menga yordam berdi. U juda mehribon edi. Yaxshiyamki, hech narsam sinmadi.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-when-while-q1", kind: "mc", instr: CHOOSE,
        prompt: "Madina ___ TV when her friend arrived.",
        options: ["watched", "was watching", "were watching"], answer: 1,
        hint: { en: "The TV was the long action in progress.", ru: "Телевизор — длительное действие в процессе.", uz: "Televizor ko‘rish — davom etayotgan uzoq harakat." },
        why: { en: "Long action → was watching; short action → arrived.", ru: "Длительное действие → was watching; короткое → arrived.", uz: "Uzoq harakat → was watching; qisqa harakat → arrived." },
      },
      {
        id: "a2-when-while-q2", kind: "mc", instr: CHOOSE,
        prompt: "___ I was waiting for the bus, I read the news on my phone.",
        options: ["While", "Then", "During"], answer: 0,
        hint: { en: "A long action follows.", ru: "Дальше идёт длительное действие.", uz: "Keyin uzoq harakat keladi." },
        why: { en: "While + Past Continuous: While I was waiting for the bus, …", ru: "While + Past Continuous: While I was waiting for the bus, …", uz: "While + Past Continuous: While I was waiting for the bus, …" },
      },
      {
        id: "a2-when-while-q3", kind: "fill", instr: FILL_VERB,
        prompt: "Anna ___ (cut — short action) her finger while she was making a salad.",
        answer: ["cut"],
        tr: { ru: "Анна порезала палец, когда делала салат.", uz: "Anna salat tayyorlayotganida barmog‘ini kesib oldi." },
        hint: { en: "cut is irregular: cut – cut – cut.", ru: "cut — неправильный глагол: cut – cut – cut.", uz: "cut — noto‘g‘ri fe’l: cut – cut – cut." },
        why: { en: "The short action in the Past Simple: Anna cut her finger.", ru: "Короткое действие в Past Simple: Anna cut her finger.", uz: "Qisqa harakat Past Simple da: Anna cut her finger." },
      },
      {
        id: "a2-when-while-q4", kind: "fix", instr: FIX,
        sentence: "While I was sleeping, my brother were playing the guitar.", at: 6, answer: ["was"],
        hint: { en: "my brother = he.", ru: "my brother = he.", uz: "my brother = he." },
        why: { en: "Two long actions at the same time: my brother was playing.", ru: "Два длительных действия одновременно: my brother was playing.", uz: "Bir vaqtdagi ikki uzoq harakat: my brother was playing." },
      },
      {
        id: "a2-when-while-q5", kind: "mc", instr: CHOOSE,
        prompt: "“When I got home, my parents were having dinner.” What does it mean?",
        options: ["Dinner was already in progress when I got home.", "My parents started dinner after I got home."], answer: 0,
        hint: { en: "were having = in progress.", ru: "were having = в процессе.", uz: "were having = davom etayotgan." },
        why: { en: "Past Continuous = the action was already happening at that moment.", ru: "Past Continuous = действие уже шло в тот момент.", uz: "Past Continuous = harakat o‘sha paytda allaqachon davom etayotgan edi." },
      },
    ],
  },
  {
    id: "a2-used-to", level: "a2", unit: "a2-u2", title: "used to",
    mins: 20, skills: ["grammar", "speaking", "pronunciation"],
    goal: {
      en: "You will be able to talk about past habits and past states that are not true now with used to, didn't use to and Did you use to…?",
      ru: "Вы сможете рассказывать о прошлых привычках и состояниях, которые сейчас уже не так, с помощью used to, didn't use to и Did you use to…?",
      uz: "Siz used to, didn't use to va Did you use to…? yordamida hozir endi to‘g‘ri bo‘lmagan o‘tmishdagi odatlar va holatlar haqida gapira olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Form: used to + verb", ru: "Форма: used to + глагол", uz: "Shakli: used to + fe’l" },
        body: {
          en: "used to + the base form of the verb talks about something that happened regularly in the past, or was true in the past, but is not true now. The form is the same for all persons: I used to, she used to, they used to. In negatives and questions we use did, so used loses its -d: didn't use to, Did you use to…?",
          ru: "used to + глагол в начальной форме говорит о том, что регулярно происходило или было правдой в прошлом, но сейчас уже не так. Форма одинакова для всех лиц: I used to, she used to, they used to. В отрицаниях и вопросах появляется did, поэтому used теряет -d: didn't use to, Did you use to…?",
          uz: "used to + fe’lning oddiy shakli o‘tmishda muntazam bo‘lgan yoki o‘tmishda to‘g‘ri bo‘lgan, lekin hozir endi bunday bo‘lmagan narsani bildiradi. Shakli barcha shaxslar uchun bir xil: I used to, she used to, they used to. Inkor va so‘roq gaplarda did ishlatiladi, shuning uchun used -d ni yo‘qotadi: didn't use to, Did you use to…?",
        },
        rules: [
          { en: "+ I/you/he/she/we/they used to play", ru: "+ I/you/he/she/we/they used to play", uz: "+ I/you/he/she/we/they used to play" },
          { en: "− I didn't use to play (NOT didn't used to)", ru: "− I didn't use to play (НЕ didn't used to)", uz: "− I didn't use to play (didn't used to — XATO)" },
          { en: "? Did you use to play? — Yes, I did. / No, I didn't. · Where did you use to live?", ru: "? Did you use to play? — Yes, I did. / No, I didn't. · Where did you use to live?", uz: "? Did you use to play? — Yes, I did. / No, I didn't. · Where did you use to live?" },
          { en: "Pronunciation: used to = /ˈjuːs tə/ — say s, not z, and a weak to.", ru: "Произношение: used to = /ˈjuːs tə/ — звук s, а не z, и безударное to.", uz: "Talaffuz: used to = /ˈjuːs tə/ — z emas, s tovushi va urg‘usiz to." },
        ],
        pattern: "used to + verb · didn't use to + verb · Did … use to + verb?",
      },
      {
        t: "explain",
        head: { en: "When to use it — and when not", ru: "Когда использовать, а когда нет", uz: "Qachon ishlatiladi va qachon ishlatilmaydi" },
        body: {
          en: "Use used to for past habits (I used to play football every day.) and past states (We used to live in Bukhara. She used to have long hair.). We often add a contrast with now: …but now I…, or …but I don't any more. Do not use used to for one event, for a definite time like last summer, or for how many times something happened. And there is no present form: for habits now, use usually + Present Simple.",
          ru: "used to используют для прошлых привычек (I used to play football every day.) и прошлых состояний (We used to live in Bukhara. She used to have long hair.). Часто добавляют контраст с настоящим: …but now I… или …but I don't any more (а теперь уже нет). Не используйте used to для одного события, для конкретного времени вроде last summer и для того, сколько раз что-то случилось. Формы настоящего времени нет: для нынешних привычек — usually + Present Simple.",
          uz: "used to o‘tmishdagi odatlar (I used to play football every day.) va o‘tmishdagi holatlar (We used to live in Bukhara. She used to have long hair.) uchun ishlatiladi. Ko‘pincha hozirgi holat bilan qiyoslanadi: …but now I… yoki …but I don't any more (endi esa yo‘q). used to bitta voqea, last summer kabi aniq vaqt va biror narsa necha marta bo‘lgani uchun ishlatilmaydi. Hozirgi zamon shakli yo‘q: hozirgi odatlar uchun usually + Present Simple ishlatiladi.",
        },
        rules: [
          { en: "Past habit: I used to walk to school. Past state: There used to be a cinema here.", ru: "Прошлая привычка: I used to walk to school. Прошлое состояние: There used to be a cinema here.", uz: "O‘tmishdagi odat: I used to walk to school. O‘tmishdagi holat: There used to be a cinema here." },
          { en: "One event / a definite time → Past Simple: I went to Moscow last summer. (NOT I used to go … last summer.)", ru: "Одно событие / конкретное время → Past Simple: I went to Moscow last summer. (НЕ I used to go … last summer.)", uz: "Bitta voqea / aniq vaqt → Past Simple: I went to Moscow last summer. (I used to go … last summer — XATO.)" },
          { en: "A habit now → usually: I usually get up at seven. (NOT I use to get up.)", ru: "Привычка сейчас → usually: I usually get up at seven. (НЕ I use to get up.)", uz: "Hozirgi odat → usually: I usually get up at seven. (I use to get up — XATO.)" },
          { en: "Don't mix it with be used to (= be familiar with) — that is a different structure for later.", ru: "Не путайте с be used to (= привык к чему-то) — это другая конструкция, её изучают позже.", uz: "be used to (= biror narsaga o‘rganib qolgan) bilan adashtirmang — bu boshqa qurilma, keyinroq o‘rganiladi." },
        ],
        pattern: "then: used to + verb  ↔  now: Present Simple",
      },
      {
        t: "explain",
        head: { en: "Russian “раньше”, Uzbek “-ardi”", ru: "Русское «раньше» и used to", uz: "O‘zbekcha “-ardi” va used to" },
        body: {
          en: "When you want to say that something was true before but is not true now, don't start with “Before” or “Earlier”. English has a special structure for this: used to.",
          ru: "Фразы с «раньше» + несовершенный вид почти всегда переводятся через used to: «Раньше я жил в Бухаре» → I used to live in Bukhara. «В детстве я играл в шахматы» → As a child, I used to play chess. Не начинайте фразу с Before или Earlier: «Earlier I lived in Bukhara» звучит неестественно.",
          uz: "O‘zbek tilidagi -(a)r edi / -ardi shakli (o‘ynardim, yashardim, borardik) ko‘pincha used to ga to‘g‘ri keladi: Bolaligimda shaxmat o‘ynardim → As a child, I used to play chess. Ilgari Buxoroda yashardim → I used to live in Bukhara. Gapni Before yoki Earlier bilan boshlamang — inglizlar bu ma’noda used to deydi.",
        },
        rules: [
          { en: "раньше / ilgari … -ardi → used to + verb.", ru: "раньше + несов. вид → used to + глагол.", uz: "ilgari … -ardi / -ar edi → used to + fe’l." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "I used to play football every day after school.", tr: { ru: "Раньше я каждый день играл в футбол после школы.", uz: "Ilgari har kuni maktabdan keyin futbol o‘ynardim." }, hl: "used to play" },
          { en: "My grandfather used to work on a cotton farm.", tr: { ru: "Мой дедушка раньше работал на хлопковом поле.", uz: "Bobom ilgari paxta dalasida ishlardi." }, hl: "used to work" },
          {
            en: "We used to live in Bukhara, but now we live in Tashkent.", tr: { ru: "Раньше мы жили в Бухаре, а теперь живём в Ташкенте.", uz: "Ilgari Buxoroda yashardik, endi esa Toshkentda yashaymiz." }, hl: "used to live",
            note: { en: "A past state that is not true now.", ru: "Прошлое состояние, которое сейчас уже не так.", uz: "Hozir endi to‘g‘ri bo‘lmagan o‘tmishdagi holat." },
          },
          { en: "She used to have long hair.", tr: { ru: "Раньше у неё были длинные волосы.", uz: "Ilgari uning sochi uzun edi." }, hl: "used to have" },
          {
            en: "I didn't use to like vegetables, but now I love them.", tr: { ru: "Раньше я не любил овощи, а теперь обожаю.", uz: "Ilgari sabzavotlarni yoqtirmasdim, endi esa juda yaxshi ko‘raman." }, hl: "didn't use to like",
            note: { en: "After didn't: use, not used.", ru: "После didn't — use, а не used.", uz: "didn't dan keyin used emas, use." },
          },
          { en: "Did you use to watch cartoons when you were little?", tr: { ru: "Ты смотрел мультики, когда был маленьким?", uz: "Kichikligingda multfilm ko‘rarmiding?" }, hl: "Did you use to watch" },
          { en: "There used to be a cinema here. Now it's a supermarket.", tr: { ru: "Раньше здесь был кинотеатр. Теперь это супермаркет.", uz: "Ilgari bu yerda kinoteatr bor edi. Endi bu supermarket." }, hl: "There used to be" },
          { en: "Tom used to smoke, but he doesn't any more.", tr: { ru: "Том раньше курил, но больше не курит.", uz: "Tom ilgari chekardi, lekin endi chekmaydi." }, hl: "used to smoke" },
          { en: "What games did you use to play as a child?", tr: { ru: "В какие игры ты играл в детстве?", uz: "Bolaligingda qanday o‘yinlar o‘ynarding?" }, hl: "did you use to play" },
          {
            en: "I went to Moscow last summer.", tr: { ru: "Прошлым летом я ездил в Москву.", uz: "O‘tgan yozda Moskvaga bordim." }, hl: "went",
            note: { en: "One trip at a definite time → Past Simple, not used to.", ru: "Одна поездка в конкретное время → Past Simple, а не used to.", uz: "Aniq vaqtdagi bitta sayohat → used to emas, Past Simple." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "childhood", ipa: "/ˈtʃaɪldhʊd/", pos: "noun", def: { en: "the time when you are a child", ru: "время, когда вы ребёнок", uz: "bolalik davri" }, tr: { ru: "детство", uz: "bolalik" }, ex: "I had a happy childhood in Samarkand.", exTr: { ru: "У меня было счастливое детство в Самарканде.", uz: "Bolaligim Samarqandda baxtli o‘tdi." } },
          { w: "village", ipa: "/ˈvɪlɪdʒ/", pos: "noun", def: { en: "a very small town in the countryside", ru: "очень маленький населённый пункт за городом", uz: "qishloqdagi juda kichik aholi punkti" }, tr: { ru: "деревня, кишлак", uz: "qishloq" }, ex: "My grandparents used to live in a village.", exTr: { ru: "Мои бабушка и дедушка раньше жили в деревне.", uz: "Buvim va bobom ilgari qishloqda yashardi." } },
          { w: "grow up", ipa: "/ˌɡrəʊ ˈʌp/", pos: "phrasal verb (grew up)", def: { en: "to change from a child into an adult", ru: "из ребёнка стать взрослым", uz: "boladan kattaga aylanmoq" }, tr: { ru: "вырасти", uz: "katta bo‘lmoq, ulg‘aymoq" }, ex: "I grew up near the mountains.", exTr: { ru: "Я вырос рядом с горами.", uz: "Men tog‘lar yaqinida ulg‘ayganman." } },
          { w: "cartoon", ipa: "/kɑːˈtuːn/", pos: "noun", def: { en: "a film with drawn pictures, often for children", ru: "фильм из рисунков, часто для детей", uz: "chizilgan rasmlardan iborat, ko‘pincha bolalar uchun film" }, tr: { ru: "мультфильм", uz: "multfilm" }, ex: "We used to watch cartoons every Sunday morning.", exTr: { ru: "Раньше мы смотрели мультики каждое воскресное утро.", uz: "Ilgari har yakshanba ertalab multfilm ko‘rardik." } },
          { w: "shy", ipa: "/ʃaɪ/", pos: "adjective", def: { en: "nervous and quiet with other people", ru: "робкий и тихий с другими людьми", uz: "boshqalar oldida uyatchan va jim" }, tr: { ru: "застенчивый", uz: "uyatchan" }, ex: "My brother used to be very shy.", exTr: { ru: "Мой брат раньше был очень застенчивым.", uz: "Akam ilgari juda uyatchan edi." } },
          { w: "climb", ipa: "/klaɪm/", pos: "verb", def: { en: "to go up something using your hands and feet", ru: "подниматься, используя руки и ноги", uz: "qo‘l va oyoq yordamida yuqoriga chiqmoq" }, tr: { ru: "лазить, взбираться", uz: "tirmashib chiqmoq" }, ex: "We used to climb the apricot trees in the garden.", exTr: { ru: "Раньше мы лазили на абрикосовые деревья в саду.", uz: "Ilgari bog‘dagi o‘rik daraxtlariga chiqardik." } },
          { w: "hide-and-seek", ipa: "/ˌhaɪd ən ˈsiːk/", pos: "noun", def: { en: "a children's game: one person looks for the others", ru: "детская игра: один ищет остальных", uz: "bolalar o‘yini: bittasi qolganlarni qidiradi" }, tr: { ru: "прятки", uz: "berkinmachoq" }, ex: "The children used to play hide-and-seek in the yard.", exTr: { ru: "Дети раньше играли во дворе в прятки.", uz: "Bolalar ilgari hovlida berkinmachoq o‘ynardi." } },
          { w: "any more", ipa: "/ˌeni ˈmɔː/", pos: "phrase", def: { en: "not now, as before (in negative sentences)", ru: "больше не, уже не (в отрицаниях)", uz: "endi … emas (inkor gaplarda)" }, tr: { ru: "больше не", uz: "endi … emas" }, ex: "I used to drink cola, but I don't any more.", exTr: { ru: "Раньше я пил колу, но больше не пью.", uz: "Ilgari kola ichardim, lekin endi ichmayman." } },
          { w: "uniform", ipa: "/ˈjuːnɪfɔːm/", pos: "noun", def: { en: "special clothes that all pupils or workers wear", ru: "особая одежда, которую носят все ученики или работники", uz: "barcha o‘quvchilar yoki xodimlar kiyadigan maxsus kiyim" }, tr: { ru: "форма", uz: "forma" }, ex: "Did you use to wear a uniform at school?", exTr: { ru: "Ты носил форму в школе?", uz: "Maktabda forma kiyarmiding?" } },
          { w: "cotton", ipa: "/ˈkɒtn/", pos: "noun", def: { en: "a plant with white soft fibre used to make cloth", ru: "растение с мягким белым волокном для ткани", uz: "mato tayyorlanadigan yumshoq oq tolali o‘simlik" }, tr: { ru: "хлопок", uz: "paxta" }, ex: "Uzbekistan grows a lot of cotton.", exTr: { ru: "В Узбекистане выращивают много хлопка.", uz: "O‘zbekistonda ko‘p paxta yetishtiriladi." } },
          { w: "change", ipa: "/tʃeɪndʒ/", pos: "verb", def: { en: "to become different", ru: "становиться другим", uz: "boshqacha bo‘lib qolmoq" }, tr: { ru: "меняться", uz: "o‘zgarmoq" }, ex: "Our town has changed a lot.", exTr: { ru: "Наш город сильно изменился.", uz: "Shahrimiz ancha o‘zgardi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Dilnoza", voice: "f", text: "Granny, what was your life like when you were young?", tr: { ru: "Бабушка, какой была твоя жизнь, когда ты была молодой?", uz: "Buvijon, yoshligingizda hayotingiz qanaqa edi?" } },
          { who: "Granny", voice: "f2", text: "Very different! We used to live in a village near Namangan. There didn't use to be a shop there.", tr: { ru: "Совсем другой! Мы жили в кишлаке недалеко от Намангана. Там даже магазина не было.", uz: "Butunlay boshqacha! Namangan yaqinidagi qishloqda yashardik. U yerda do‘kon ham yo‘q edi." } },
          { who: "Dilnoza", voice: "f", text: "Really? Where did you use to buy bread?", tr: { ru: "Правда? А где вы покупали хлеб?", uz: "Rostdanmi? Nonni qayerdan olardingiz?" } },
          { who: "Granny", voice: "f2", text: "We didn't buy it. My mother used to bake it in the tandir every morning.", tr: { ru: "Мы его не покупали. Моя мама каждое утро пекла его в тандыре.", uz: "Sotib olmasdik. Onam har kuni ertalab tandirda yopardi." } },
          { who: "Dilnoza", voice: "f", text: "Did you use to go to school?", tr: { ru: "А ты ходила в школу?", uz: "Maktabga borarmidingiz?" } },
          { who: "Granny", voice: "f2", text: "Yes, I did. I used to walk five kilometres every day. Now you take a bus for two stops!", tr: { ru: "Да. Я каждый день ходила пешком пять километров. А ты сейчас едешь на автобусе две остановки!", uz: "Ha. Har kuni besh kilometr piyoda yurardim. Sen esa hozir ikki bekat uchun avtobusga chiqasan!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I use to play football when I was a child.", right: "I used to play football when I was a child.",
            why: { en: "In positive sentences it is always used to (with -d).", ru: "В утвердительных предложениях всегда used to (с -d).", uz: "Bo‘lishli gaplarda doim used to (-d bilan)." },
          },
          {
            wrong: "I didn't used to like fish.", right: "I didn't use to like fish.",
            why: { en: "did already shows the past, so the verb after it is the base form: use.", ru: "did уже показывает прошедшее время, поэтому после него глагол в начальной форме: use.", uz: "did o‘zi o‘tgan zamonni ko‘rsatadi, shuning uchun undan keyin fe’l oddiy shaklda: use." },
          },
          {
            wrong: "I used to go to Samarkand last weekend.", right: "I went to Samarkand last weekend.",
            why: { en: "One event at a definite time → Past Simple. used to is only for repeated habits or long states.", ru: "Одно событие в конкретное время → Past Simple. used to — только для повторяющихся привычек или длительных состояний.", uz: "Aniq vaqtdagi bitta voqea → Past Simple. used to faqat takrorlanadigan odatlar yoki uzoq holatlar uchun." },
          },
          {
            wrong: "I use to get up at seven every day.", right: "I usually get up at seven every day.",
            why: { en: "used to has no present form. For habits now use usually + Present Simple.", ru: "У used to нет настоящего времени. Для нынешних привычек — usually + Present Simple.", uz: "used to ning hozirgi zamon shakli yo‘q. Hozirgi odatlar uchun usually + Present Simple." },
          },
          {
            wrong: "Earlier I lived in Bukhara.", right: "I used to live in Bukhara.",
            why: { en: "To say “this was true before, not now”, English uses used to, not earlier.", ru: "«Раньше я жил…» по-английски — used to, а не earlier. Earlier обычно значит «чуть раньше, ранее сегодня».", uz: "“Ilgari … yashardim” ingliz tilida used to bilan aytiladi, earlier bilan emas. Earlier “bugun biroz oldinroq” degan ma’noda." },
          },
          {
            wrong: "I am used to play chess with my dad.", right: "I used to play chess with my dad.",
            why: { en: "Don't add am/was. be used to means something different (to be familiar with something).", ru: "Не добавляйте am/was. be used to значит другое — «привык к чему-то».", uz: "am/was qo‘shmang. be used to boshqa ma’noni bildiradi — “biror narsaga o‘rganib qolgan”." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-used-to-e1", kind: "mc", instr: CHOOSE,
          prompt: "When I was little, I ___ hide-and-seek with my cousins.",
          options: ["used to play", "use to play", "was used to play"], answer: 0,
          wrong: {
            1: { en: "In a positive sentence we need used (with -d).", ru: "В утвердительном предложении нужно used (с -d).", uz: "Bo‘lishli gapda used (-d bilan) kerak." },
            2: { en: "No was here: be used to is a different structure.", ru: "Здесь не нужно was: be used to — другая конструкция.", uz: "Bu yerda was kerak emas: be used to — boshqa qurilma." },
          },
          hint: { en: "A past habit, positive sentence.", ru: "Привычка в прошлом, утвердительное предложение.", uz: "O‘tmishdagi odat, bo‘lishli gap." },
          why: { en: "used to + verb for a past habit: I used to play hide-and-seek.", ru: "used to + глагол для прошлой привычки: I used to play hide-and-seek.", uz: "O‘tmishdagi odat uchun used to + fe’l: I used to play hide-and-seek." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-used-to-e2", kind: "mc", instr: CHOOSE,
          prompt: "I ___ like tea, but now I drink it every day.",
          options: ["didn't use to", "didn't used to", "not used to"], answer: 0,
          wrong: {
            1: { en: "After didn't, use the base form: use.", ru: "После didn't нужна начальная форма: use.", uz: "didn't dan keyin oddiy shakl kerak: use." },
            2: { en: "English negatives need an auxiliary: didn't.", ru: "Английскому отрицанию нужен вспомогательный глагол: didn't.", uz: "Ingliz tilidagi inkorga yordamchi fe’l kerak: didn't." },
          },
          hint: { en: "didn't + base form.", ru: "didn't + начальная форма.", uz: "didn't + oddiy shakl." },
          why: { en: "Negative: didn't use to + verb.", ru: "Отрицание: didn't use to + глагол.", uz: "Inkor: didn't use to + fe’l." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-used-to-e3", kind: "fill",
          instr: { en: "Write used to + the verb.", ru: "Напишите used to + глагол.", uz: "used to + fe’lni yozing." },
          prompt: "My dad ___ (have) a beard, but he doesn't have one now.",
          answer: ["used to have"],
          tr: { ru: "Раньше у папы была борода, но сейчас её нет.", uz: "Ilgari dadamning soqoli bor edi, hozir yo‘q." },
          hint: { en: "A past state that is not true now.", ru: "Прошлое состояние, которое сейчас уже не так.", uz: "Hozir to‘g‘ri bo‘lmagan o‘tmishdagi holat." },
          why: { en: "used to + have: My dad used to have a beard.", ru: "used to + have: My dad used to have a beard.", uz: "used to + have: My dad used to have a beard." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-used-to-e4", kind: "fill",
          instr: { en: "Write the negative with didn't use to.", ru: "Напишите отрицание с didn't use to.", uz: "didn't use to bilan inkor shaklini yozing." },
          prompt: "We ___ (have) a car when I was a child, so we went everywhere by bus.",
          answer: ["didn't use to have", "did not use to have"],
          tr: { ru: "Когда я был ребёнком, у нас не было машины, поэтому мы везде ездили на автобусе.", uz: "Men bolaligimda mashinamiz yo‘q edi, shuning uchun hamma joyga avtobusda borardik." },
          hint: { en: "didn't + use (no -d) + to + verb.", ru: "didn't + use (без -d) + to + глагол.", uz: "didn't + use (-d siz) + to + fe’l." },
          why: { en: "We didn't use to have a car — use without -d after didn't.", ru: "We didn't use to have a car — после didn't use без -d.", uz: "We didn't use to have a car — didn't dan keyin -d siz use." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-used-to-e5", kind: "fill",
          instr: { en: "Complete the short answer.", ru: "Дополните краткий ответ.", uz: "Qisqa javobni to‘ldiring." },
          prompt: "Did you use to play the piano? — Yes, I ___.",
          answer: ["did"],
          tr: { ru: "Ты раньше играл на пианино? — Да.", uz: "Ilgari pianino chalarmiding? — Ha." },
          hint: { en: "The question starts with Did.", ru: "Вопрос начинается с Did.", uz: "Savol Did bilan boshlanadi." },
          why: { en: "Short answers repeat the auxiliary: Yes, I did. / No, I didn't.", ru: "Краткий ответ повторяет вспомогательный глагол: Yes, I did. / No, I didn't.", uz: "Qisqa javobda yordamchi fe’l takrorlanadi: Yes, I did. / No, I didn't." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-used-to-e6", kind: "order", instr: ORDER_Q,
          words: ["Where", "did", "you", "use", "to", "live?"], extra: ["used"],
          tr: { ru: "Где ты раньше жил?", uz: "Ilgari qayerda yashar eding?" },
          hint: { en: "Where + did + you + use to + verb? One word is extra.", ru: "Where + did + you + use to + глагол? Одно слово лишнее.", uz: "Where + did + you + use to + fe’l? Bitta so‘z ortiqcha." },
          why: { en: "Where did you use to live? — after did we write use, so used is extra.", ru: "Where did you use to live? — после did пишется use, поэтому used лишнее.", uz: "Where did you use to live? — did dan keyin use yoziladi, shuning uchun used ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-used-to-e7", kind: "order", instr: ORDER,
          words: ["My", "brother", "used", "to", "be", "very", "shy."], extra: ["was"],
          tr: { ru: "Мой брат раньше был очень застенчивым.", uz: "Akam ilgari juda uyatchan edi." },
          hint: { en: "used to + be + adjective. One word is extra.", ru: "used to + be + прилагательное. Одно слово лишнее.", uz: "used to + be + sifat. Bitta so‘z ortiqcha." },
          why: { en: "My brother used to be very shy. — a past state; no was before used.", ru: "My brother used to be very shy. — прошлое состояние; was перед used не нужно.", uz: "My brother used to be very shy. — o‘tmishdagi holat; used dan oldin was kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-used-to-e8", kind: "fix", instr: FIX,
          sentence: "She use to work in a bank in Moscow.", at: 1, answer: ["used"],
          hint: { en: "A positive sentence about the past.", ru: "Утвердительное предложение о прошлом.", uz: "O‘tmish haqidagi bo‘lishli gap." },
          why: { en: "Positive: used to. She used to work in a bank.", ru: "Утверждение: used to. She used to work in a bank.", uz: "Bo‘lishli gap: used to. She used to work in a bank." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-used-to-e9", kind: "fix", instr: FIX,
          sentence: "Did you used to walk to school?", at: 2, answer: ["use"],
          hint: { en: "There is did in the question.", ru: "В вопросе есть did.", uz: "Savolda did bor." },
          why: { en: "After did → base form: Did you use to walk to school?", ru: "После did → начальная форма: Did you use to walk to school?", uz: "did dan keyin → oddiy shakl: Did you use to walk to school?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-used-to-e10", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is correct?",
          options: ["I used to go to London last summer.", "I went to London last summer.", "I use to go to London last summer."], answer: 1,
          wrong: {
            0: { en: "last summer = one definite time, so used to is wrong.", ru: "last summer — одно конкретное время, поэтому used to не подходит.", uz: "last summer — bitta aniq vaqt, shuning uchun used to to‘g‘ri kelmaydi." },
            2: { en: "use to without did is never correct, and this is one event.", ru: "use to без did — всегда ошибка, к тому же это одно событие.", uz: "did siz use to — doim xato, ustiga bu bitta voqea." },
          },
          hint: { en: "One trip or a habit?", ru: "Одна поездка или привычка?", uz: "Bitta sayohatmi yoki odatmi?" },
          why: { en: "One event at a definite time → Past Simple: I went to London last summer.", ru: "Одно событие в конкретное время → Past Simple: I went to London last summer.", uz: "Aniq vaqtdagi bitta voqea → Past Simple: I went to London last summer." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-used-to-e11", kind: "mc", instr: CHOOSE,
          prompt: "Now I ___ go to the gym on Mondays and Fridays.",
          options: ["usually", "use to", "used to"], answer: 0,
          wrong: {
            1: { en: "use to does not exist for present habits.", ru: "use to для нынешних привычек не существует.", uz: "Hozirgi odatlar uchun use to degan shakl yo‘q." },
            2: { en: "used to is for the past, but the sentence starts with Now.", ru: "used to — для прошлого, а предложение начинается с Now.", uz: "used to o‘tmish uchun, gap esa Now bilan boshlanyapti." },
          },
          hint: { en: "Look at the first word: Now.", ru: "Посмотрите на первое слово: Now.", uz: "Birinchi so‘zga qarang: Now." },
          why: { en: "A habit now → usually + Present Simple.", ru: "Привычка сейчас → usually + Present Simple.", uz: "Hozirgi odat → usually + Present Simple." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-used-to-e12", kind: "match",
          instr: { en: "Match the form with its use.", ru: "Соедините форму с её употреблением.", uz: "Shaklni uning qo‘llanishi bilan moslang." },
          pairs: [
            { en: "I used to + verb", m: { en: "a past habit or state that is not true now", ru: "прошлая привычка или состояние, которых сейчас нет", uz: "hozir yo‘q o‘tmishdagi odat yoki holat" } },
            { en: "I didn't use to + verb", m: { en: "a negative past habit or state", ru: "отрицание прошлой привычки или состояния", uz: "o‘tmishdagi odat yoki holatning inkori" } },
            { en: "Did you use to + verb?", m: { en: "a question about a past habit", ru: "вопрос о прошлой привычке", uz: "o‘tmishdagi odat haqida savol" } },
            { en: "I usually + verb", m: { en: "a habit now", ru: "привычка сейчас", uz: "hozirgi odat" } },
            { en: "I went … last year", m: { en: "one finished event", ru: "одно законченное событие", uz: "bitta tugagan voqea" } },
          ],
          hint: { en: "Look for did, didn't, usually and last year.", ru: "Обратите внимание на did, didn't, usually и last year.", uz: "did, didn't, usually va last year ga e’tibor bering." },
          why: { en: "used to = past habit/state; didn't use to = negative; Did … use to? = question; usually = now; Past Simple + last year = one event.", ru: "used to — прошлая привычка/состояние; didn't use to — отрицание; Did … use to? — вопрос; usually — сейчас; Past Simple + last year — одно событие.", uz: "used to — o‘tmishdagi odat/holat; didn't use to — inkor; Did … use to? — savol; usually — hozir; Past Simple + last year — bitta voqea." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-used-to-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["There used to be a park here.", "Did she use to sing?", "He didn't used to eat meat.", "I used to buy a new phone last week.", "We used to play chess every evening."], answer: [0, 1, 4],
          hint: { en: "Check -d after did/didn't, and look for one event at a definite time.", ru: "Проверьте -d после did/didn't и найдите одно событие в конкретное время.", uz: "did/didn't dan keyingi -d ni tekshiring va aniq vaqtdagi bitta voqeani toping." },
          why: { en: "didn't used to → didn't use to; last week = one event → I bought. The other three are correct.", ru: "didn't used to → didn't use to; last week — одно событие → I bought. Остальные три правильные.", uz: "didn't used to → didn't use to; last week — bitta voqea → I bought. Qolgan uchtasi to‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-used-to-e14", kind: "listen", instr: LISTEN,
          say: "When I was a boy, I used to walk to school with my friends. Now I drive to work.",
          prompt: "How did the speaker use to get to school?",
          options: ["On foot", "By car", "By bus"], answer: 0,
          wrong: { 1: { en: "He drives to work now, not to school in the past.", ru: "На машине он ездит на работу сейчас, а не в школу раньше.", uz: "U hozir ishga mashinada boradi, ilgari maktabga emas." } },
          hint: { en: "Listen for used to + verb.", ru: "Слушайте used to + глагол.", uz: "used to + fe’l ga quloq soling." },
          why: { en: "I used to walk to school = on foot. Now he drives to work.", ru: "I used to walk to school = пешком. Сейчас он ездит на работу на машине.", uz: "I used to walk to school = piyoda. Hozir esa ishga mashinada boradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-used-to-e15", kind: "listen", instr: LISTEN,
          say: "My grandmother didn't use to watch TV, but now she watches it every evening.",
          prompt: "What is true now?",
          options: ["She never watches TV.", "She watches TV every evening.", "She used to watch TV every evening."], answer: 1,
          wrong: {
            0: { en: "That was true before, not now.", ru: "Так было раньше, а не сейчас.", uz: "Bu ilgari shunday edi, hozir emas." },
            2: { en: "Listen again: she didn't use to watch TV.", ru: "Послушайте ещё раз: she didn't use to watch TV.", uz: "Yana tinglang: she didn't use to watch TV." },
          },
          hint: { en: "Listen for “but now”.", ru: "Слушайте «but now».", uz: "“but now” ga quloq soling." },
          why: { en: "Before: she didn't watch TV. Now: she watches it every evening.", ru: "Раньше она не смотрела телевизор. Сейчас смотрит каждый вечер.", uz: "Ilgari u televizor ko‘rmasdi. Hozir har kuni kechqurun ko‘radi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-used-to-e16", kind: "dict", instr: DICT,
          say: "We used to live in a small village.",
          answer: ["We used to live in a small village."],
          hint: { en: "Eight words. used to sounds like /ˈjuːs tə/.", ru: "Восемь слов. used to звучит как /ˈjuːs tə/.", uz: "Sakkiz so‘z. used to /ˈjuːs tə/ kabi eshitiladi." },
          why: { en: "We used to live in a small village. — write used with -d, even though you hear /juːs/.", ru: "We used to live in a small village. — пишется used с -d, хотя слышно /juːs/.", uz: "We used to live in a small village. — /juːs/ eshitilsa ham, used -d bilan yoziladi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Say used to as one short word: /ˈjuːstə/. Then make each sentence true for you.",
          ru: "Послушайте и повторите. Произносите used to как одно короткое слово: /ˈjuːstə/. Потом измените каждое предложение так, чтобы оно было правдой о вас.",
          uz: "Tinglang va takrorlang. used to ni bitta qisqa so‘zdek ayting: /ˈjuːstə/. Keyin har bir gapni o‘zingizga moslab o‘zgartiring.",
        },
        lines: [
          { voice: "f", text: "I used to be very shy at school.", tr: { ru: "В школе я была очень застенчивой.", uz: "Maktabda juda uyatchan edim." } },
          { voice: "m", text: "We used to play football in the street.", tr: { ru: "Раньше мы играли в футбол на улице.", uz: "Ilgari ko‘chada futbol o‘ynardik." } },
          { voice: "f2", text: "I didn't use to like reading, but now I love it.", tr: { ru: "Раньше я не любила читать, а теперь обожаю.", uz: "Ilgari kitob o‘qishni yoqtirmasdim, endi esa juda yaxshi ko‘raman." } },
          { voice: "m2", text: "Did you use to have a pet?", tr: { ru: "У тебя раньше было домашнее животное?", uz: "Ilgari uy hayvoning bormidi?" } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "How has your life changed? Write about three things you used to do or have, one thing you didn't use to do, and what is different now.",
          ru: "Как изменилась ваша жизнь? Напишите о трёх вещах, которые вы раньше делали или имели, об одной вещи, которую вы раньше не делали, и о том, что изменилось сейчас.",
          uz: "Hayotingiz qanday o‘zgardi? Ilgari qilgan yoki ega bo‘lgan uchta narsangiz, ilgari qilmagan bitta narsangiz va hozir nima o‘zgargani haqida yozing.",
        },
        tips: [
          { en: "used to + verb for each past habit; Present Simple for now.", ru: "used to + глагол для каждой прошлой привычки; Present Simple — для настоящего.", uz: "Har bir o‘tmishdagi odat uchun used to + fe’l; hozir uchun Present Simple." },
          { en: "Use but now… or …any more to show the change.", ru: "Используйте but now… или …any more, чтобы показать перемену.", uz: "O‘zgarishni ko‘rsatish uchun but now… yoki …any more ishlating." },
        ],
        model: "When I was a child, I used to live with my grandparents in a village near Fergana. I used to get up very early and help my grandfather in the garden. We used to have a big dog called Bars. I didn't use to like school, because I was shy. Now I live in Tashkent and I study at university. I don't get up early any more, but I love my lessons!",
        modelTr: {
          ru: "Когда я был ребёнком, я жил с бабушкой и дедушкой в кишлаке недалеко от Ферганы. Я вставал очень рано и помогал дедушке в саду. У нас была большая собака по кличке Барс. Я не любил школу, потому что был застенчивым. Теперь я живу в Ташкенте и учусь в университете. Я больше не встаю рано, но я обожаю свои занятия!",
          uz: "Bolaligimda Farg‘ona yaqinidagi qishloqda buvim va bobom bilan yashardim. Juda erta turib, bog‘da bobomga yordam berardim. Bars degan katta itimiz bor edi. Maktabni yoqtirmasdim, chunki uyatchan edim. Hozir Toshkentda yashayman va universitetda o‘qiyman. Endi erta turmayman, lekin darslarimni juda yaxshi ko‘raman!",
        },
      },
    ],
    quiz: [
      {
        id: "a2-used-to-q1", kind: "mc", instr: CHOOSE,
        prompt: "My grandparents ___ in a small village, but now they live in the city.",
        options: ["use to live", "used to live", "are used to live"], answer: 1,
        hint: { en: "A past state, positive.", ru: "Прошлое состояние, утверждение.", uz: "O‘tmishdagi holat, bo‘lishli gap." },
        why: { en: "used to + live: they used to live in a village.", ru: "used to + live: they used to live in a village.", uz: "used to + live: they used to live in a village." },
      },
      {
        id: "a2-used-to-q2", kind: "fix", instr: FIX,
        sentence: "I didn't used to eat breakfast.", at: 2, answer: ["use"],
        hint: { en: "Look at the word after didn't.", ru: "Посмотрите на слово после didn't.", uz: "didn't dan keyingi so‘zga qarang." },
        why: { en: "didn't + use (no -d): I didn't use to eat breakfast.", ru: "didn't + use (без -d): I didn't use to eat breakfast.", uz: "didn't + use (-d siz): I didn't use to eat breakfast." },
      },
      {
        id: "a2-used-to-q3", kind: "order", instr: ORDER_Q,
        words: ["What", "did", "you", "use", "to", "eat?"], extra: ["used"],
        tr: { ru: "Что ты раньше ел?", uz: "Ilgari nima yer eding?" },
        hint: { en: "What + did + you + use to + verb?", ru: "What + did + you + use to + глагол?", uz: "What + did + you + use to + fe’l?" },
        why: { en: "What did you use to eat? — use after did.", ru: "What did you use to eat? — после did пишется use.", uz: "What did you use to eat? — did dan keyin use." },
      },
      {
        id: "a2-used-to-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["I used to visit Bukhara three times last year.", "I visited Bukhara three times last year.", "I use to visit Bukhara every year."], answer: 1,
        wrong: {
          0: { en: "A number of times + a definite time → Past Simple.", ru: "Количество раз + конкретное время → Past Simple.", uz: "Necha marta + aniq vaqt → Past Simple." },
          2: { en: "use to does not exist in positive sentences.", ru: "use to в утвердительных предложениях не бывает.", uz: "Bo‘lishli gaplarda use to bo‘lmaydi." },
        },
        hint: { en: "three times last year — a habit or finished events?", ru: "three times last year — привычка или законченные события?", uz: "three times last year — odatmi yoki tugagan voqealarmi?" },
        why: { en: "We don't use used to with “how many times”: I visited Bukhara three times last year.", ru: "used to не употребляют с «сколько раз»: I visited Bukhara three times last year.", uz: "used to “necha marta” bilan ishlatilmaydi: I visited Bukhara three times last year." },
      },
      {
        id: "a2-used-to-q5", kind: "listen", instr: LISTEN,
        say: "I used to have long hair, but I cut it last month.",
        prompt: "What is true now?",
        options: ["The speaker has long hair.", "The speaker has short hair.", "The speaker wants long hair."], answer: 1,
        hint: { en: "used to = not true now.", ru: "used to = сейчас уже не так.", uz: "used to = hozir endi unday emas." },
        why: { en: "The speaker used to have long hair, but cut it last month — so now it is short.", ru: "Раньше у говорящего были длинные волосы, но в прошлом месяце он их подстриг — значит, сейчас они короткие.", uz: "Gapiruvchining ilgari sochi uzun edi, lekin o‘tgan oy qirqtirdi — demak, hozir kalta." },
      },
    ],
  },
  {
    id: "a2-story-read", level: "a2", unit: "a2-u2", title: "Reading: a short story",
    mins: 20, skills: ["reading", "vocabulary", "grammar"],
    goal: {
      en: "You will be able to read a short story, follow the order of events, understand how the characters feel and guess new words from the context.",
      ru: "Вы сможете прочитать короткий рассказ, проследить порядок событий, понять, что чувствуют герои, и догадаться о значении новых слов по контексту.",
      uz: "Siz qisqa hikoyani o‘qib, voqealar ketma-ketligini kuzata olasiz, qahramonlar nimani his qilayotganini tushuna olasiz va yangi so‘zlarning ma’nosini kontekstdan topa olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Reading for the order of events", ru: "Читаем, чтобы понять порядок событий", uz: "Voqealar tartibini tushunish uchun o‘qish" },
        body: {
          en: "Stories move in time. To follow them, look at two things. First, time words: one night, suddenly, then, while, in the end, in the morning. Second, tenses: used to tells us about life before the story, the Past Continuous paints the background, and the Past Simple tells the events one by one.",
          ru: "Рассказ движется во времени. Чтобы не потеряться, смотрите на две вещи. Первое — слова времени: one night, suddenly, then, while, in the end, in the morning. Второе — времена глаголов: used to рассказывает о жизни до истории, Past Continuous рисует фон, а Past Simple сообщает события одно за другим.",
          uz: "Hikoya vaqt bo‘ylab harakatlanadi. Uni kuzatish uchun ikki narsaga qarang. Birinchisi — vaqt so‘zlari: one night, suddenly, then, while, in the end, in the morning. Ikkinchisi — zamonlar: used to hikoyadan oldingi hayot haqida aytadi, Past Continuous fonni chizadi, Past Simple esa voqealarni birin-ketin aytib beradi.",
        },
        rules: [
          { en: "used to → life before the story: he used to spend every summer…", ru: "used to → жизнь до истории: he used to spend every summer…", uz: "used to → hikoyadan oldingi hayot: he used to spend every summer…" },
          { en: "was/were + -ing → background: the wind was howling…", ru: "was/were + -ing → фон: the wind was howling…", uz: "was/were + -ing → fon: the wind was howling…" },
          { en: "Past Simple + suddenly, then, in the end → the events in order.", ru: "Past Simple + suddenly, then, in the end → события по порядку.", uz: "Past Simple + suddenly, then, in the end → voqealar tartib bilan." },
        ],
        pattern: "before: used to → background: was/were + -ing → events: Past Simple",
      },
      {
        t: "explain",
        head: { en: "Reading for feelings and new words", ru: "Чувства героев и новые слова", uz: "Qahramonlarning hissiyotlari va yangi so‘zlar" },
        body: {
          en: "Writers don't always say “he was scared”. They show it: his heart was beating fast, he couldn't say a word, he hid under the blanket. Ask: how does the character feel, and which words tell me? When you meet a new word, don't stop. Read the whole sentence: is it a noun, a verb or an adjective? Is it good or bad? Often the sentence tells you enough.",
          ru: "Автор не всегда пишет прямо «он испугался». Он показывает это: сердце билось быстро, он не мог сказать ни слова, он спрятался под одеялом. Спрашивайте себя: что чувствует герой и какие слова это показывают? Встретив новое слово, не останавливайтесь. Прочитайте всё предложение: это существительное, глагол или прилагательное? Что-то хорошее или плохое? Часто предложения достаточно, чтобы понять смысл.",
          uz: "Muallif har doim “u qo‘rqdi” deb to‘g‘ridan-to‘g‘ri yozmaydi. U buni ko‘rsatadi: yuragi tez urardi, bir og‘iz so‘z ham ayta olmadi, ko‘rpa ostiga yashirindi. O‘zingizdan so‘rang: qahramon nimani his qilyapti va buni qaysi so‘zlar ko‘rsatyapti? Yangi so‘zga duch kelsangiz, to‘xtamang. Butun gapni o‘qing: bu ot, fe’l yoki sifatmi? Yaxshi narsami yoki yomon? Ko‘pincha gapning o‘zi ma’noni tushunishga yetadi.",
        },
        rules: [
          { en: "scared = the person feels fear · scary = the thing makes you afraid.", ru: "scared — человек испытывает страх · scary — что-то пугает.", uz: "scared — odam qo‘rqqan · scary — biror narsa qo‘rqituvchi." },
          { en: "New word? Look at the words around it and guess first, then check.", ru: "Новое слово? Посмотрите на слова вокруг, сначала догадайтесь, потом проверьте.", uz: "Yangi so‘zmi? Atrofidagi so‘zlarga qarang, avval taxmin qiling, keyin tekshiring." },
        ],
      },
      {
        t: "examples",
        items: [
          {
            en: "When Timur was ten, he used to spend every summer in a village.", tr: { ru: "Когда Тимуру было десять, он проводил каждое лето в кишлаке.", uz: "Temur o‘n yoshligida har yozni qishloqda o‘tkazardi." }, hl: "used to spend",
            note: { en: "Life before the story begins.", ru: "Жизнь до начала истории.", uz: "Hikoya boshlanishidan oldingi hayot." },
          },
          { en: "Outside, the wind was howling.", tr: { ru: "На улице выл ветер.", uz: "Tashqarida shamol uvillayotgan edi." }, hl: "was howling" },
          { en: "Suddenly, there was a loud bang and all the lights went out.", tr: { ru: "Вдруг раздался громкий удар, и весь свет погас.", uz: "To‘satdan qattiq gumburlagan ovoz eshitildi va hamma chiroqlar o‘chdi." }, hl: "Suddenly" },
          {
            en: "His heart was beating fast.", tr: { ru: "Его сердце быстро билось.", uz: "Uning yuragi tez urayotgan edi." }, hl: "heart was beating fast",
            note: { en: "This shows fear without the word “scared”.", ru: "Это показывает страх без слова scared.", uz: "Bu “scared” so‘zisiz qo‘rquvni ko‘rsatadi." },
          },
          { en: "He wanted to call his grandfather, but he couldn't say a word.", tr: { ru: "Он хотел позвать дедушку, но не мог сказать ни слова.", uz: "U bobosini chaqirmoqchi edi, lekin bir og‘iz ham gapira olmadi." }, hl: "couldn't say a word" },
          { en: "Timur hid under his blanket.", tr: { ru: "Тимур спрятался под одеялом.", uz: "Temur ko‘rpasi ostiga yashirindi." }, hl: "hid" },
          { en: "“Are you sleeping?” a voice whispered.", tr: { ru: "«Ты спишь?» — прошептал голос.", uz: "“Uxlayapsanmi?” — deb pichirladi bir ovoz." }, hl: "whispered" },
          { en: "Slowly Timur felt calm again.", tr: { ru: "Постепенно Тимур снова успокоился.", uz: "Asta-sekin Temur yana xotirjam tortdi." }, hl: "calm" },
          { en: "In the end, they both fell asleep at the kitchen table.", tr: { ru: "В конце концов они оба уснули за кухонным столом.", uz: "Oxir-oqibat ikkalasi ham oshxona stoli yonida uxlab qolishdi." }, hl: "In the end" },
          { en: "A thunderstorm can be really scary for small children.", tr: { ru: "Гроза может быть очень страшной для маленьких детей.", uz: "Momaqaldiroq kichik bolalar uchun juda qo‘rqinchli bo‘lishi mumkin." }, hl: "scary" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "scared", ipa: "/skeəd/", pos: "adjective", def: { en: "feeling fear", ru: "испытывающий страх", uz: "qo‘rquvni his qilayotgan" }, tr: { ru: "испуганный", uz: "qo‘rqib ketgan" }, ex: "The little boy was scared of the dark.", exTr: { ru: "Маленький мальчик боялся темноты.", uz: "Kichkina bola qorong‘ilikdan qo‘rqardi." } },
          { w: "howl", ipa: "/haʊl/", pos: "verb", def: { en: "to make a long, loud sound, like a strong wind or a wolf", ru: "издавать долгий громкий звук, как сильный ветер или волк", uz: "kuchli shamol yoki bo‘ri kabi uzoq, baland tovush chiqarmoq" }, tr: { ru: "выть", uz: "uvillamoq" }, ex: "The wind was howling all night.", exTr: { ru: "Ветер выл всю ночь.", uz: "Shamol tun bo‘yi uvilladi." } },
          { w: "hide", ipa: "/haɪd/", pos: "verb (hid)", def: { en: "to go where nobody can see you", ru: "уйти туда, где вас никто не видит", uz: "hech kim ko‘rmaydigan joyga kirmoq" }, tr: { ru: "прятаться", uz: "yashirinmoq" }, ex: "The cat hid under the bed.", exTr: { ru: "Кошка спряталась под кроватью.", uz: "Mushuk karavot ostiga yashirindi." } },
          { w: "blanket", ipa: "/ˈblæŋkɪt/", pos: "noun", def: { en: "a large warm cover for a bed", ru: "большое тёплое покрывало для кровати", uz: "karavot uchun katta issiq yopinchiq" }, tr: { ru: "одеяло", uz: "ko‘rpa, adyol" }, ex: "It was cold, so I took another blanket.", exTr: { ru: "Было холодно, поэтому я взял ещё одно одеяло.", uz: "Sovuq edi, shuning uchun yana bitta adyol oldim." } },
          { w: "heart", ipa: "/hɑːt/", pos: "noun", def: { en: "the organ in your chest that pumps blood", ru: "орган в груди, который качает кровь", uz: "ko‘krakdagi qonni haydaydigan a’zo" }, tr: { ru: "сердце", uz: "yurak" }, ex: "My heart was beating fast before the exam.", exTr: { ru: "Перед экзаменом у меня быстро билось сердце.", uz: "Imtihondan oldin yuragim tez urardi." } },
          { w: "footsteps", ipa: "/ˈfʊtsteps/", pos: "noun (plural)", def: { en: "the sound of someone walking", ru: "звук чьих-то шагов", uz: "kimningdir yurgan tovushi" }, tr: { ru: "шаги", uz: "qadam tovushlari" }, ex: "I heard footsteps on the stairs.", exTr: { ru: "Я услышал шаги на лестнице.", uz: "Zinada qadam tovushlarini eshitdim." } },
          { w: "whisper", ipa: "/ˈwɪspə/", pos: "verb", def: { en: "to speak very quietly", ru: "говорить очень тихо", uz: "juda past ovozda gapirmoq" }, tr: { ru: "шептать", uz: "pichirlamoq" }, ex: "“The baby is sleeping,” she whispered.", exTr: { ru: "«Малыш спит», — прошептала она.", uz: "“Chaqaloq uxlayapti”, — deb pichirladi u." } },
          { w: "shake", ipa: "/ʃeɪk/", pos: "verb (shook)", def: { en: "to move quickly from side to side or up and down", ru: "быстро двигаться из стороны в сторону или вверх-вниз", uz: "tez u yoqdan bu yoqqa yoki yuqori-pastga harakatlanmoq" }, tr: { ru: "трясти, дрожать", uz: "silkitmoq, titramoq" }, ex: "The strong wind was shaking the windows.", exTr: { ru: "Сильный ветер тряс окна.", uz: "Kuchli shamol derazalarni silkitayotgan edi." } },
          { w: "calm", ipa: "/kɑːm/", pos: "adjective", def: { en: "quiet, not worried or afraid", ru: "спокойный, без тревоги и страха", uz: "tinch, xavotir va qo‘rquvsiz" }, tr: { ru: "спокойный", uz: "xotirjam" }, ex: "Please stay calm and listen.", exTr: { ru: "Пожалуйста, сохраняйте спокойствие и слушайте.", uz: "Iltimos, xotirjam bo‘ling va tinglang." } },
          { w: "fall asleep", ipa: "/ˌfɔːl əˈsliːp/", pos: "phrase (fell asleep)", def: { en: "to start sleeping", ru: "начать спать", uz: "uxlay boshlamoq" }, tr: { ru: "заснуть", uz: "uxlab qolmoq" }, ex: "I fell asleep in front of the TV.", exTr: { ru: "Я уснул перед телевизором.", uz: "Televizor oldida uxlab qoldim." } },
          { w: "branch", ipa: "/brɑːntʃ/", pos: "noun", def: { en: "a part of a tree that grows out from the main part", ru: "часть дерева, которая растёт от ствола", uz: "daraxt tanasidan o‘sib chiqqan qismi" }, tr: { ru: "ветка", uz: "shox" }, ex: "A big branch fell on our car.", exTr: { ru: "Большая ветка упала на нашу машину.", uz: "Katta shox mashinamiz ustiga tushdi." } },
          { w: "brave", ipa: "/breɪv/", pos: "adjective", def: { en: "not afraid of danger or difficult things", ru: "не боящийся опасности и трудностей", uz: "xavf va qiyinchilikdan qo‘rqmaydigan" }, tr: { ru: "храбрый", uz: "jasur" }, ex: "My little sister was very brave at the doctor's.", exTr: { ru: "Моя младшая сестра была очень храброй у врача.", uz: "Singlim shifokor oldida juda jasur bo‘ldi." } },
        ],
      },
      {
        t: "reading", title: "The night of the storm",
        text: "When Timur was ten, he used to spend every summer at his grandfather's house in a small village near Samarkand. There was no television there, so in the evenings they used to sit in the garden and tell stories.\n\nOne night in August, Timur was reading in bed and his grandfather was sleeping in the next room. Outside, the wind was howling and the rain was hitting the windows. Suddenly, there was a loud bang and all the lights went out. Timur was very scared. He wanted to call his grandfather, but he couldn't say a word.\n\nThen he heard footsteps. Someone was coming into his room! Timur hid under his blanket. His heart was beating fast.\n\n“Are you sleeping, Timur?” a voice whispered. It was his grandfather. He was holding a candle and smiling. “Don't be afraid. It's only the storm.”\n\nThey went into the kitchen. While the storm was shaking the old house, his grandfather made hot tea and told Timur a story. “When I was a boy, I used to be afraid of storms too,” he said. “But my mother taught me a song for bad nights.” He sang it quietly, and slowly Timur felt calm again.\n\nIn the end, they both fell asleep at the kitchen table. In the morning, the sun was shining and the garden was full of broken branches. Timur felt brave. Today he is a father, and when there is a storm, he sings the same song to his children.",
        tr: {
          ru: "Когда Тимуру было десять, он каждое лето проводил в доме дедушки в маленьком кишлаке под Самаркандом. Телевизора там не было, поэтому по вечерам они сидели в саду и рассказывали истории.\n\nОднажды ночью в августе Тимур читал в кровати, а дедушка спал в соседней комнате. На улице выл ветер, и дождь стучал в окна. Вдруг раздался громкий удар, и весь свет погас. Тимур очень испугался. Он хотел позвать дедушку, но не мог сказать ни слова.\n\nПотом он услышал шаги. Кто-то входил в его комнату! Тимур спрятался под одеялом. Его сердце быстро билось.\n\n«Ты спишь, Тимур?» — прошептал голос. Это был дедушка. Он держал свечу и улыбался. «Не бойся. Это всего лишь буря».\n\nОни пошли на кухню. Пока буря трясла старый дом, дедушка заварил горячий чай и рассказал Тимуру историю. «Когда я был мальчиком, я тоже боялся бурь, — сказал он. — Но мама научила меня песне для плохих ночей». Он тихо спел её, и постепенно Тимур снова успокоился.\n\nВ конце концов они оба уснули за кухонным столом. Утром светило солнце, а сад был полон сломанных веток. Тимур чувствовал себя храбрым. Сегодня он сам отец, и когда начинается буря, он поёт ту же песню своим детям.",
          uz: "Temur o‘n yoshligida har yozni Samarqand yaqinidagi kichik qishloqda, bobosining uyida o‘tkazardi. U yerda televizor yo‘q edi, shuning uchun kechqurunlari ular bog‘da o‘tirib, hikoyalar aytishardi.\n\nAvgustning bir kechasi Temur to‘shakda kitob o‘qiyotgan, bobosi esa qo‘shni xonada uxlayotgan edi. Tashqarida shamol uvillar, yomg‘ir derazalarga urilardi. To‘satdan qattiq gumburlagan ovoz eshitildi va hamma chiroqlar o‘chdi. Temur juda qo‘rqib ketdi. U bobosini chaqirmoqchi bo‘ldi, lekin bir og‘iz ham gapira olmadi.\n\nKeyin u qadam tovushlarini eshitdi. Kimdir uning xonasiga kirib kelayotgan edi! Temur ko‘rpasi ostiga yashirindi. Yuragi tez urardi.\n\n“Uxlayapsanmi, Temur?” — deb pichirladi bir ovoz. Bu bobosi edi. U qo‘lida sham ushlab, jilmayib turardi. “Qo‘rqma. Bu shunchaki bo‘ron.”\n\nUlar oshxonaga o‘tishdi. Bo‘ron eski uyni silkitayotgan paytda bobosi issiq choy damladi va Temurga bir hikoya aytib berdi. “Bolaligimda men ham bo‘rondan qo‘rqardim, — dedi u. — Lekin onam menga yomon tunlar uchun bir qo‘shiq o‘rgatgan.” U qo‘shiqni sekin kuyladi va asta-sekin Temur yana xotirjam tortdi.\n\nOxir-oqibat ikkalasi ham oshxona stoli yonida uxlab qolishdi. Ertalab quyosh charaqlab turar, bog‘ esa singan shoxlarga to‘la edi. Temur o‘zini jasur his qildi. Bugun u o‘zi ota, va bo‘ron bo‘lganda, farzandlariga o‘sha qo‘shiqni kuylab beradi.",
        },
        note: {
          en: "Read the story twice: first for the events (what happened, in what order), then for the feelings (how did Timur feel, and how do you know?).",
          ru: "Прочитайте рассказ дважды: сначала ради событий (что случилось и в каком порядке), потом ради чувств (что чувствовал Тимур и как вы это поняли?).",
          uz: "Hikoyani ikki marta o‘qing: avval voqealar uchun (nima bo‘ldi va qanday tartibda), keyin hissiyotlar uchun (Temur nimani his qildi va buni qayerdan bildingiz?).",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Timur was scary.", right: "Timur was scared.",
            why: { en: "scared = the person feels fear; scary = something makes you afraid (a scary storm).", ru: "scared — человек боится; scary — что-то страшное (a scary storm).", uz: "scared — odam qo‘rqqan; scary — biror narsa qo‘rqinchli (a scary storm)." },
          },
          {
            wrong: "He hided under the blanket.", right: "He hid under the blanket.",
            why: { en: "hide is irregular: hide – hid.", ru: "hide — неправильный глагол: hide – hid.", uz: "hide — noto‘g‘ri fe’l: hide – hid." },
          },
          {
            wrong: "They felt asleep in the kitchen.", right: "They fell asleep in the kitchen.",
            why: { en: "fall asleep → fell asleep. felt is the past of feel.", ru: "fall asleep → fell asleep. felt — это прошедшее от feel (чувствовать).", uz: "fall asleep → fell asleep. felt esa feel (his qilmoq) ning o‘tgan zamoni." },
          },
          {
            wrong: "He was afraid from storms.", right: "He was afraid of storms.",
            why: { en: "afraid of something. Don't translate “-dan qo‘rqmoq” as from.", ru: "afraid of something — бояться чего-то. Предлог of, а не from.", uz: "afraid of something. “-dan qo‘rqmoq” ni from deb tarjima qilmang — of ishlatiladi." },
          },
          {
            wrong: "In the end of the story, Timur was brave.", right: "At the end of the story, Timur was brave.",
            why: { en: "at the end of + noun = the last part of something. in the end (no of) = finally, after everything.", ru: "at the end of + существительное — в конце чего-то. in the end (без of) — в итоге, в конце концов.", uz: "at the end of + ot — biror narsaning oxirida. in the end (of siz) — oxir-oqibat." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-story-read-e1", kind: "mc",
          instr: { en: "Read the story and choose the correct answer.", ru: "Прочитайте рассказ и выберите правильный ответ.", uz: "Hikoyani o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Where did Timur use to spend his summers?",
          options: ["In the centre of Samarkand", "At his grandfather's house in a village", "At a summer camp"], answer: 1,
          hint: { en: "Look at the first sentence.", ru: "Посмотрите на первое предложение.", uz: "Birinchi gapga qarang." },
          why: { en: "“He used to spend every summer at his grandfather's house in a small village near Samarkand.”", ru: "«He used to spend every summer at his grandfather's house in a small village near Samarkand» — в доме дедушки в кишлаке под Самаркандом.", uz: "“He used to spend every summer at his grandfather's house in a small village near Samarkand” — Samarqand yaqinidagi qishloqda, bobosining uyida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-read-e2", kind: "mc",
          instr: { en: "Read the story and choose the correct answer.", ru: "Прочитайте рассказ и выберите правильный ответ.", uz: "Hikoyani o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "What was Timur doing when the lights went out?",
          options: ["He was reading in bed.", "He was sleeping.", "He was drinking tea."], answer: 0,
          wrong: {
            1: { en: "His grandfather was sleeping, not Timur.", ru: "Спал дедушка, а не Тимур.", uz: "Bobosi uxlayotgan edi, Temur emas." },
            2: { en: "They drank tea later, in the kitchen.", ru: "Чай они пили позже, на кухне.", uz: "Ular keyinroq, oshxonada choy ichishdi." },
          },
          hint: { en: "Look for was + -ing in the second paragraph.", ru: "Найдите was + -ing во втором абзаце.", uz: "Ikkinchi xatboshida was + -ing ni toping." },
          why: { en: "“Timur was reading in bed” — the background action when the lights went out.", ru: "«Timur was reading in bed» — фоновое действие, когда погас свет.", uz: "“Timur was reading in bed” — chiroqlar o‘chganda davom etayotgan fon harakati." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-read-e3", kind: "multi", instr: CHOOSE_ALL,
          prompt: "What was happening just before the lights went out?",
          options: ["The wind was howling.", "The rain was hitting the windows.", "Grandfather was sleeping.", "Timur was singing a song.", "The sun was shining."], answer: [0, 1, 2],
          hint: { en: "Find the background sentences with was/were + -ing before “Suddenly”.", ru: "Найдите фоновые предложения с was/were + -ing перед «Suddenly».", uz: "“Suddenly” dan oldingi was/were + -ing li fon gaplarini toping." },
          why: { en: "Before “Suddenly…”: the wind was howling, the rain was hitting the windows, grandfather was sleeping. The song and the sun came later.", ru: "До «Suddenly…»: выл ветер, дождь стучал в окна, дедушка спал. Песня и солнце были позже.", uz: "“Suddenly…” dan oldin: shamol uvillayotgan, yomg‘ir derazalarga urilayotgan, bobosi uxlayotgan edi. Qo‘shiq va quyosh keyinroq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-read-e4", kind: "mc",
          instr: { en: "Think about the order of events.", ru: "Подумайте о порядке событий.", uz: "Voqealar tartibi haqida o‘ylang." },
          prompt: "Which of these happened FIRST?",
          options: ["Timur hid under his blanket.", "All the lights went out.", "Grandfather made hot tea."], answer: 1,
          hint: { en: "Look for “Suddenly”.", ru: "Найдите «Suddenly».", uz: "“Suddenly” so‘zini toping." },
          why: { en: "First the lights went out, then Timur heard footsteps and hid, and later grandfather made tea.", ru: "Сначала погас свет, потом Тимур услышал шаги и спрятался, а позже дедушка заварил чай.", uz: "Avval chiroqlar o‘chdi, keyin Temur qadam tovushlarini eshitib yashirindi, keyinroq bobosi choy damladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-read-e5", kind: "mc",
          instr: { en: "Think about the order of events.", ru: "Подумайте о порядке событий.", uz: "Voqealar tartibi haqida o‘ylang." },
          prompt: "What did Timur do just after he heard footsteps?",
          options: ["He hid under his blanket.", "He called his grandfather.", "He went to the kitchen."], answer: 0,
          wrong: {
            1: { en: "He wanted to call him, but he couldn't say a word.", ru: "Он хотел позвать его, но не мог сказать ни слова.", uz: "U bobosini chaqirmoqchi edi, lekin bir og‘iz ham gapira olmadi." },
            2: { en: "They went to the kitchen later, together.", ru: "На кухню они пошли позже, вместе.", uz: "Ular oshxonaga keyinroq, birga borishdi." },
          },
          hint: { en: "Read the third paragraph.", ru: "Прочитайте третий абзац.", uz: "Uchinchi xatboshini o‘qing." },
          why: { en: "“Then he heard footsteps… Timur hid under his blanket.”", ru: "«Then he heard footsteps… Timur hid under his blanket.»", uz: "“Then he heard footsteps… Timur hid under his blanket.”" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-read-e6", kind: "mc",
          instr: { en: "Read the story and choose the correct answer.", ru: "Прочитайте рассказ и выберите правильный ответ.", uz: "Hikoyani o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "How did Timur feel when the lights went out?",
          options: ["Scared", "Bored", "Angry"], answer: 0,
          hint: { en: "He couldn't say a word.", ru: "Он не мог сказать ни слова.", uz: "U bir og‘iz ham gapira olmadi." },
          why: { en: "“Timur was very scared.”", ru: "«Timur was very scared» — Тимур очень испугался.", uz: "“Timur was very scared” — Temur juda qo‘rqib ketdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-read-e7", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which phrases SHOW that Timur was afraid?",
          options: ["He couldn't say a word.", "His heart was beating fast.", "He hid under his blanket.", "He sings the same song to his children.", "The garden was full of broken branches."], answer: [0, 1, 2],
          hint: { en: "Look for what his body did.", ru: "Ищите, что происходило с его телом.", uz: "Uning tanasi bilan nima bo‘lganini qidiring." },
          why: { en: "Losing his voice, a fast heart and hiding all show fear. The last two are not about fear.", ru: "Он потерял дар речи, сердце билось быстро, он спрятался — всё это показывает страх. Последние два варианта не о страхе.", uz: "Gapira olmasligi, yuragining tez urishi va yashirinishi — hammasi qo‘rquvni ko‘rsatadi. Oxirgi ikkitasi qo‘rquv haqida emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-read-e8", kind: "match",
          instr: { en: "Match the word from the story with its meaning.", ru: "Соедините слово из рассказа с его значением.", uz: "Hikoyadagi so‘zni uning ma’nosi bilan moslang." },
          pairs: [
            { en: "howl", m: { en: "make a long, loud sound", ru: "издавать долгий громкий звук", uz: "uzoq, baland tovush chiqarmoq" } },
            { en: "whisper", m: { en: "speak very quietly", ru: "говорить очень тихо", uz: "juda past ovozda gapirmoq" } },
            { en: "calm", m: { en: "not worried or afraid", ru: "без тревоги и страха", uz: "xavotirsiz va qo‘rquvsiz" } },
            { en: "branch", m: { en: "a part of a tree", ru: "часть дерева", uz: "daraxtning bir qismi" } },
            { en: "footsteps", m: { en: "the sound of someone walking", ru: "звук чьей-то ходьбы", uz: "kimningdir yurgan tovushi" } },
          ],
          hint: { en: "Find each word in the story and read the sentence around it.", ru: "Найдите каждое слово в рассказе и прочитайте предложение вокруг него.", uz: "Har bir so‘zni hikoyadan toping va atrofidagi gapni o‘qing." },
          why: { en: "The wind howls (loud sound); a voice whispers (quietly); Timur felt calm (not afraid); broken branches (parts of trees); footsteps (someone walking).", ru: "Ветер воет (громкий звук); голос шепчет (тихо); Тимур успокоился (calm); сломанные ветки (части деревьев); шаги (кто-то идёт).", uz: "Shamol uvillaydi (baland tovush); ovoz pichirlaydi (past); Temur xotirjam tortdi (calm); singan shoxlar (daraxt qismlari); qadam tovushlari (kimdir yuryapti)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-read-e9", kind: "mc",
          instr: { en: "Guess the meaning from the context.", ru: "Догадайтесь о значении по контексту.", uz: "Ma’nosini kontekstdan toping." },
          prompt: "“While the storm was shaking the old house…” Here, shaking means:",
          options: ["moving it quickly from side to side", "cleaning it", "building it"], answer: 0,
          hint: { en: "What does a strong storm do to an old house?", ru: "Что сильная буря делает со старым домом?", uz: "Kuchli bo‘ron eski uyga nima qiladi?" },
          why: { en: "shake = move quickly from side to side. A strong storm makes an old house move.", ru: "shake — трясти, быстро двигать из стороны в сторону. Сильная буря трясёт старый дом.", uz: "shake — silkitmoq, tez u yoqdan bu yoqqa harakatlantirmoq. Kuchli bo‘ron eski uyni silkitadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-read-e10", kind: "mc",
          instr: { en: "Read the story and choose the correct answer.", ru: "Прочитайте рассказ и выберите правильный ответ.", uz: "Hikoyani o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Why did grandfather understand Timur's feelings?",
          options: ["He used to be afraid of storms too.", "He was afraid of the dark.", "He didn't like the village."], answer: 0,
          hint: { en: "Read what grandfather said in the kitchen.", ru: "Прочитайте, что сказал дедушка на кухне.", uz: "Bobosi oshxonada nima deganini o‘qing." },
          why: { en: "“When I was a boy, I used to be afraid of storms too.”", ru: "«When I was a boy, I used to be afraid of storms too» — в детстве он тоже боялся бурь.", uz: "“When I was a boy, I used to be afraid of storms too” — u ham bolaligida bo‘rondan qo‘rqardi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-read-e11", kind: "mc",
          instr: { en: "True or false?", ru: "Верно или неверно?", uz: "To‘g‘rimi yoki noto‘g‘rimi?" },
          prompt: "Timur's grandfather had a television in his house.",
          options: ["True", "False"], answer: 1,
          hint: { en: "Look at the second sentence.", ru: "Посмотрите на второе предложение.", uz: "Ikkinchi gapga qarang." },
          why: { en: "“There was no television there.” That's why they used to tell stories.", ru: "«There was no television there» — поэтому они рассказывали истории.", uz: "“There was no television there” — shuning uchun ular hikoyalar aytishardi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-read-e12", kind: "fill",
          instr: { en: "Complete the sentence from the story with one word.", ru: "Дополните предложение из рассказа одним словом.", uz: "Hikoyadagi gapni bitta so‘z bilan to‘ldiring." },
          prompt: "In the end, they both ___ asleep at the kitchen table.",
          answer: ["fell"],
          tr: { ru: "В конце концов они оба уснули за кухонным столом.", uz: "Oxir-oqibat ikkalasi ham oshxona stoli yonida uxlab qolishdi." },
          hint: { en: "fall asleep in the Past Simple.", ru: "fall asleep в Past Simple.", uz: "fall asleep Past Simple da." },
          why: { en: "fall → fell: they fell asleep. (felt is the past of feel.)", ru: "fall → fell: they fell asleep. (felt — прошедшее от feel.)", uz: "fall → fell: they fell asleep. (felt — feel ning o‘tgan zamoni.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-read-e13", kind: "fill",
          instr: { en: "Write the Past Simple of hide.", ru: "Напишите Past Simple глагола hide.", uz: "hide fe’lining Past Simple shaklini yozing." },
          prompt: "Timur ___ under his blanket.",
          answer: ["hid"],
          tr: { ru: "Тимур спрятался под одеялом.", uz: "Temur ko‘rpasi ostiga yashirindi." },
          hint: { en: "It is irregular and very short.", ru: "Неправильный глагол, очень короткая форма.", uz: "Noto‘g‘ri fe’l, juda qisqa shakl." },
          why: { en: "hide – hid: Timur hid under his blanket.", ru: "hide – hid: Timur hid under his blanket.", uz: "hide – hid: Timur hid under his blanket." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-read-e14", kind: "fix", instr: FIX,
          sentence: "When Timur was ten, he use to spend every summer in the village.", at: 5, answer: ["used"],
          hint: { en: "A positive sentence about a past habit.", ru: "Утвердительное предложение о прошлой привычке.", uz: "O‘tmishdagi odat haqidagi bo‘lishli gap." },
          why: { en: "Positive → used to: he used to spend every summer there.", ru: "Утверждение → used to: he used to spend every summer there.", uz: "Bo‘lishli gap → used to: he used to spend every summer there." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-read-e15", kind: "fix", instr: FIX,
          sentence: "His grandfather was holding a candle and smile.", at: 7, answer: ["smiling"],
          hint: { en: "Two actions in progress: was holding … and …", ru: "Два действия в процессе: was holding … and …", uz: "Davom etayotgan ikki harakat: was holding … and …" },
          why: { en: "was holding … and smiling: both verbs take -ing after one was.", ru: "was holding … and smiling: оба глагола с -ing после одного was.", uz: "was holding … and smiling: bitta was dan keyin ikkala fe’l ham -ing oladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-read-e16", kind: "listen", instr: LISTEN,
          say: "In the morning, the sun was shining and the garden was full of broken branches.",
          prompt: "What was the garden full of?",
          options: ["Broken branches", "Flowers", "Water"], answer: 0,
          hint: { en: "Listen to the end of the sentence.", ru: "Слушайте конец предложения.", uz: "Gapning oxiriga quloq soling." },
          why: { en: "The storm broke the branches: the garden was full of broken branches.", ru: "Буря сломала ветки: сад был полон сломанных веток.", uz: "Bo‘ron shoxlarni sindirgan: bog‘ singan shoxlarga to‘la edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-read-e17", kind: "dict", instr: DICT,
          say: "Someone was coming into his room.",
          answer: ["Someone was coming into his room."],
          hint: { en: "Six words. Past Continuous.", ru: "Шесть слов. Past Continuous.", uz: "Olti so‘z. Past Continuous." },
          why: { en: "Someone was coming into his room. — someone takes was.", ru: "Someone was coming into his room. — с someone используется was.", uz: "Someone was coming into his room. — someone bilan was ishlatiladi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Retell the story. Listen and repeat each sentence, then close your eyes and tell the whole story in your own words.",
          ru: "Перескажите рассказ. Послушайте и повторите каждое предложение, затем закройте глаза и расскажите всю историю своими словами.",
          uz: "Hikoyani qayta so‘zlab bering. Har bir gapni tinglang va takrorlang, keyin ko‘zingizni yumib, butun hikoyani o‘z so‘zlaringiz bilan aytib bering.",
        },
        lines: [
          { voice: "m", text: "Timur used to spend his summers in his grandfather's village.", tr: { ru: "Тимур проводил лето в кишлаке у дедушки.", uz: "Temur yozni bobosining qishlog‘ida o‘tkazardi." } },
          { voice: "f", text: "One night he was reading when the lights went out.", tr: { ru: "Однажды ночью он читал, когда погас свет.", uz: "Bir kechasi u kitob o‘qiyotganida chiroqlar o‘chdi." } },
          { voice: "m2", text: "He was scared, so he hid under his blanket.", tr: { ru: "Он испугался и спрятался под одеялом.", uz: "U qo‘rqib, ko‘rpasi ostiga yashirindi." } },
          { voice: "f2", text: "His grandfather made tea and sang him a song.", tr: { ru: "Дедушка заварил чай и спел ему песню.", uz: "Bobosi choy damlab, unga qo‘shiq kuylab berdi." } },
          { voice: "m", text: "In the end, Timur felt calm and brave.", tr: { ru: "В конце концов Тимур успокоился и почувствовал себя храбрым.", uz: "Oxir-oqibat Temur xotirjam tortdi va o‘zini jasur his qildi." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Tell the same night from the grandfather's point of view. Start: “I was sleeping when…”. Say what you did and how Timur felt.",
          ru: "Расскажите об этой ночи от лица дедушки. Начните так: «I was sleeping when…». Расскажите, что вы сделали и что чувствовал Тимур.",
          uz: "O‘sha tunni bobosi nomidan hikoya qiling. Shunday boshlang: “I was sleeping when…”. Nima qilganingizni va Temur nimani his qilganini yozing.",
        },
        tips: [
          { en: "Background: was/were + -ing. Events: Past Simple.", ru: "Фон: was/were + -ing. События: Past Simple.", uz: "Fon: was/were + -ing. Voqealar: Past Simple." },
          { en: "Use the new words: scared, whisper, candle, calm.", ru: "Используйте новые слова: scared, whisper, candle, calm.", uz: "Yangi so‘zlarni ishlating: scared, whisper, candle, calm." },
        ],
        model: "I was sleeping when a loud bang woke me up. The wind was howling and all the lights were out. I found a candle and went to Timur's room. He was hiding under his blanket, and I knew he was scared. “Are you sleeping?” I whispered. We went to the kitchen and I made some tea. I told him about my childhood and sang my mother's old song. Slowly he became calm, and in the end we both fell asleep.",
        modelTr: {
          ru: "Я спал, когда меня разбудил громкий удар. Выл ветер, и свет нигде не горел. Я нашёл свечу и пошёл в комнату Тимура. Он прятался под одеялом, и я понял, что он испугался. «Ты спишь?» — прошептал я. Мы пошли на кухню, и я заварил чай. Я рассказал ему о своём детстве и спел старую мамину песню. Постепенно он успокоился, и в конце концов мы оба уснули.",
          uz: "Uxlayotgan edim, qattiq gumburlagan ovoz meni uyg‘otib yubordi. Shamol uvillayotgan, chiroqlarning hammasi o‘chgan edi. Sham topib, Temurning xonasiga bordim. U ko‘rpasi ostida yashirinib yotgan edi, uning qo‘rqqanini bildim. “Uxlayapsanmi?” — deb pichirladim. Oshxonaga o‘tdik va men choy damladim. Unga bolaligim haqida gapirib berdim va onamning eski qo‘shig‘ini kuyladim. Asta-sekin u tinchlandi, oxir-oqibat ikkalamiz ham uxlab qoldik.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-story-read-q1", kind: "mc",
        instr: { en: "Think about the order of events.", ru: "Подумайте о порядке событий.", uz: "Voqealar tartibi haqida o‘ylang." },
        prompt: "Which of these happened LAST in the story?",
        options: ["Grandfather sang a song.", "Timur heard footsteps.", "They fell asleep in the kitchen."], answer: 2,
        hint: { en: "Look for “In the end”.", ru: "Найдите «In the end».", uz: "“In the end” ni toping." },
        why: { en: "Footsteps → the song → in the end they fell asleep at the kitchen table.", ru: "Шаги → песня → в конце концов они уснули за кухонным столом.", uz: "Qadam tovushlari → qo‘shiq → oxir-oqibat ular oshxona stoli yonida uxlab qolishdi." },
      },
      {
        id: "a2-story-read-q2", kind: "mc", instr: CHOOSE,
        prompt: "The storm was ___, so the little boy was ___.",
        options: ["scary · scared", "scared · scary", "scary · scary"], answer: 0,
        hint: { en: "The thing → -y; the person's feeling → -ed.", ru: "Предмет → -y; чувство человека → -ed.", uz: "Narsa → -y; odamning hissi → -ed." },
        why: { en: "The storm was scary (it made people afraid); the boy was scared (he felt fear).", ru: "Буря была страшной (scary — пугала); мальчик был испуган (scared — испытывал страх).", uz: "Bo‘ron qo‘rqinchli edi (scary); bola qo‘rqib ketgan edi (scared)." },
      },
      {
        id: "a2-story-read-q3", kind: "fill",
        instr: { en: "Write one word from the story.", ru: "Напишите одно слово из рассказа.", uz: "Hikoyadan bitta so‘z yozing." },
        prompt: "“Are you sleeping, Timur?” a voice ___. (= said very quietly)",
        answer: ["whispered"],
        tr: { ru: "«Ты спишь, Тимур?» — прошептал голос.", uz: "“Uxlayapsanmi, Temur?” — deb pichirladi bir ovoz." },
        hint: { en: "A verb in the Past Simple, -ed.", ru: "Глагол в Past Simple на -ed.", uz: "Past Simple dagi -ed li fe’l." },
        why: { en: "whisper → whispered = said very quietly.", ru: "whisper → whispered — сказал очень тихо, прошептал.", uz: "whisper → whispered — juda past ovozda aytdi, pichirladi." },
      },
      {
        id: "a2-story-read-q4", kind: "mc", instr: CHOOSE,
        prompt: "“Timur used to spend every summer in the village.” This means:",
        options: ["He went there many summers, but not now.", "He went there only once.", "He still goes there every summer."], answer: 0,
        hint: { en: "used to = a past habit, not now.", ru: "used to — прошлая привычка, сейчас уже нет.", uz: "used to — o‘tmishdagi odat, hozir emas." },
        why: { en: "used to shows a repeated past habit that is not true now.", ru: "used to показывает повторяющуюся привычку в прошлом, которой сейчас нет.", uz: "used to hozir yo‘q, o‘tmishda takrorlangan odatni bildiradi." },
      },
      {
        id: "a2-story-read-q5", kind: "mc", instr: CHOOSE,
        prompt: "How did Timur feel in the morning?",
        options: ["Brave", "Scared", "Bored"], answer: 0,
        hint: { en: "Read the last paragraph.", ru: "Прочитайте последний абзац.", uz: "Oxirgi xatboshini o‘qing." },
        why: { en: "“Timur felt brave.” The storm was over and he wasn't afraid any more.", ru: "«Timur felt brave» — буря закончилась, и он больше не боялся.", uz: "“Timur felt brave” — bo‘ron tugadi va u endi qo‘rqmasdi." },
      },
    ],
  },
  {
    id: "a2-story-write", level: "a2", unit: "a2-u2", title: "Writing: a story",
    mins: 25, skills: ["writing", "grammar", "reading"],
    goal: {
      en: "You will be able to write a short story of 80–100 words with a clear beginning, problem and ending, using past tenses and time linkers like suddenly, then and in the end.",
      ru: "Вы сможете написать короткий рассказ на 80–100 слов с понятным началом, проблемой и концовкой, используя прошедшие времена и слова-связки suddenly, then, in the end.",
      uz: "Siz aniq boshlanishi, muammosi va yakuni bo‘lgan 80–100 so‘zlik qisqa hikoya yoza olasiz, unda o‘tgan zamonlar va suddenly, then, in the end kabi vaqt bog‘lovchilaridan foydalanasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Three parts of a story", ru: "Три части рассказа", uz: "Hikoyaning uch qismi" },
        body: {
          en: "A good short story has three parts. 1) The setting: who, where and when, plus the background (what was happening, what life used to be like). 2) The problem: something unexpected happens. 3) The ending: how the problem was solved and how people felt. Write each part as a short paragraph.",
          ru: "У хорошего короткого рассказа три части. 1) Завязка (setting): кто, где и когда, плюс фон (что происходило, какой была жизнь раньше). 2) Проблема (problem): случается что-то неожиданное. 3) Развязка (ending): как решилась проблема и что почувствовали герои. Каждую часть пишите отдельным коротким абзацем.",
          uz: "Yaxshi qisqa hikoya uch qismdan iborat. 1) Boshlanish (setting): kim, qayerda va qachon, hamda fon (nima bo‘layotgan edi, ilgari hayot qanday edi). 2) Muammo (problem): kutilmagan narsa sodir bo‘ladi. 3) Yakun (ending): muammo qanday hal bo‘ldi va qahramonlar nimani his qildi. Har bir qismni alohida qisqa xatboshi qilib yozing.",
        },
        rules: [
          { en: "Setting → Past Continuous and used to: It was raining and everyone was hurrying home.", ru: "Завязка → Past Continuous и used to: It was raining and everyone was hurrying home.", uz: "Boshlanish → Past Continuous va used to: It was raining and everyone was hurrying home." },
          { en: "Problem → Past Simple, often with suddenly: Suddenly, I realised it wasn't my bag.", ru: "Проблема → Past Simple, часто с suddenly: Suddenly, I realised it wasn't my bag.", uz: "Muammo → Past Simple, ko‘pincha suddenly bilan: Suddenly, I realised it wasn't my bag." },
          { en: "Ending → in the end + feelings: In the end, we laughed about it. I was relieved.", ru: "Развязка → in the end + чувства: In the end, we laughed about it. I was relieved.", uz: "Yakun → in the end + hissiyotlar: In the end, we laughed about it. I was relieved." },
        ],
        pattern: "setting → problem → ending",
      },
      {
        t: "explain",
        head: { en: "Time linkers", ru: "Слова-связки времени", uz: "Vaqt bog‘lovchilari" },
        body: {
          en: "Linkers help the reader follow the story. Start with a time: Last summer, / One evening, / Two years ago, … Then show the order: At first, … Then … After that, … For a surprise use Suddenly, … To finish use In the end, … or Finally, … Put a comma after a linker at the start of a sentence (but not after then).",
          ru: "Связки помогают читателю следить за историей. Начните со времени: Last summer, / One evening, / Two years ago, … Затем покажите порядок: At first, (сначала) … Then (потом) … After that, (после этого) … Для неожиданности: Suddenly, (вдруг) … Для конца: In the end, (в конце концов) … или Finally, … После связки в начале предложения ставьте запятую (после then — не нужно).",
          uz: "Bog‘lovchilar o‘quvchiga hikoyani kuzatishga yordam beradi. Vaqtdan boshlang: Last summer, / One evening, / Two years ago, … Keyin tartibni ko‘rsating: At first, (avvaliga) … Then (keyin) … After that, (shundan so‘ng) … Kutilmagan voqea uchun: Suddenly, (to‘satdan) … Yakun uchun: In the end, (oxir-oqibat) … yoki Finally, … Gap boshidagi bog‘lovchidan keyin vergul qo‘ying (then dan keyin shart emas).",
        },
        rules: [
          { en: "in the end = finally, after everything · at the end of + noun = the last part: at the end of the film.", ru: "in the end = в итоге, в конце концов · at the end of + сущ. = в конце чего-то: at the end of the film.", uz: "in the end = oxir-oqibat · at the end of + ot = biror narsaning oxirida: at the end of the film." },
          { en: "after that (NOT after alone): After that, we went home.", ru: "after that (а НЕ просто after): After that, we went home.", uz: "after that (yolg‘iz after EMAS): After that, we went home." },
          { en: "then (time) ≠ than (comparison: bigger than).", ru: "then (потом) ≠ than (чем: bigger than).", uz: "then (keyin) ≠ than (…dan ko‘ra: bigger than)." },
        ],
      },
      {
        t: "explain",
        head: { en: "Keep the story in the past", ru: "Держите рассказ в прошедшем времени", uz: "Hikoyani o‘tgan zamonda saqlang" },
        body: {
          en: "Once you start in the past, stay in the past. Don't jump into the present (Then he opens the door ✗). Only the words people say in quotation marks, and a last sentence about today, can be in the present. Also show feelings: I was nervous / surprised / relieved / happy.",
          ru: "Если начали в прошедшем, оставайтесь в прошедшем. Не перескакивайте в настоящее (Then he opens the door ✗) — в русских рассказах так иногда делают, в английском — нет. В настоящем могут быть только слова героев в кавычках и последнее предложение о сегодняшнем дне. И покажите чувства: I was nervous / surprised / relieved / happy.",
          uz: "O‘tgan zamonda boshlagan bo‘lsangiz, o‘tgan zamonda qoling. Hozirgi zamonga sakramang (Then he opens the door ✗). Faqat qo‘shtirnoq ichidagi qahramonlar so‘zlari va bugun haqidagi oxirgi gap hozirgi zamonda bo‘lishi mumkin. Hissiyotlarni ham ko‘rsating: I was nervous / surprised / relieved / happy.",
        },
        rules: [
          { en: "Check every verb: is it in the past?", ru: "Проверьте каждый глагол: он в прошедшем времени?", uz: "Har bir fe’lni tekshiring: u o‘tgan zamondami?" },
        ],
      },
      {
        t: "examples",
        items: [
          {
            en: "Last spring, my friend Madina and I flew to Moscow.", tr: { ru: "Прошлой весной мы с подругой Мадиной полетели в Москву.", uz: "O‘tgan bahorda dugonam Madina bilan Moskvaga uchdik." }, hl: "Last spring,",
            note: { en: "Start with when.", ru: "Начинаем с «когда».", uz: "“Qachon” dan boshlaymiz." },
          },
          { en: "It was raining and everyone was hurrying to the exit.", tr: { ru: "Шёл дождь, и все спешили к выходу.", uz: "Yomg‘ir yog‘ayotgan edi, hamma chiqishga shoshilayotgan edi." }, hl: "was raining" },
          { en: "I used to be nervous on planes.", tr: { ru: "Раньше я нервничала в самолётах.", uz: "Ilgari samolyotda hayajonlanardim." }, hl: "used to be" },
          {
            en: "Suddenly, I realised it wasn't my bag!", tr: { ru: "Вдруг я поняла, что это не моя сумка!", uz: "To‘satdan bu mening sumkam emasligini angladim!" }, hl: "Suddenly,",
            note: { en: "The problem starts here: Past Simple.", ru: "Здесь начинается проблема: Past Simple.", uz: "Muammo shu yerda boshlanadi: Past Simple." },
          },
          { en: "At first, I didn't know what to do.", tr: { ru: "Сначала я не знала, что делать.", uz: "Avvaliga nima qilishni bilmadim." }, hl: "At first," },
          { en: "Then Madina found a phone number in the book.", tr: { ru: "Потом Мадина нашла в книге номер телефона.", uz: "Keyin Madina kitobdan telefon raqamini topdi." }, hl: "Then" },
          { en: "After that, we met him at a café and changed bags.", tr: { ru: "После этого мы встретились с ним в кафе и поменялись сумками.", uz: "Shundan so‘ng u bilan kafeda uchrashib, sumkalarni almashtirdik." }, hl: "After that," },
          { en: "In the end, we all had dinner together.", tr: { ru: "В конце концов мы все вместе поужинали.", uz: "Oxir-oqibat hammamiz birga kechki ovqat qildik." }, hl: "In the end," },
          { en: "I was so relieved when I saw my bag again.", tr: { ru: "Я так обрадовалась (с облегчением выдохнула), когда снова увидела свою сумку.", uz: "Sumkamni yana ko‘rganimda yengil tortdim." }, hl: "relieved" },
          {
            en: "“I've got your bag too,” he said.", tr: { ru: "«Ваша сумка тоже у меня», — сказал он.", uz: "“Sizning sumkangiz ham menda”, — dedi u." }, hl: "he said",
            note: { en: "Direct speech can be in the present; the rest of the story stays in the past.", ru: "Прямая речь может быть в настоящем; остальной рассказ — в прошедшем.", uz: "Ko‘chirma gap hozirgi zamonda bo‘lishi mumkin; hikoyaning qolgan qismi o‘tgan zamonda qoladi." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "suddenly", ipa: "/ˈsʌdənli/", pos: "adverb", def: { en: "quickly and when you don't expect it", ru: "быстро и неожиданно", uz: "tez va kutilmaganda" }, tr: { ru: "вдруг", uz: "to‘satdan" }, ex: "Suddenly, the door opened.", exTr: { ru: "Вдруг дверь открылась.", uz: "To‘satdan eshik ochildi." } },
          { w: "at first", ipa: "/ət ˈfɜːst/", pos: "phrase", def: { en: "at the beginning (but later it changed)", ru: "сначала (но потом всё изменилось)", uz: "avvaliga (lekin keyin o‘zgardi)" }, tr: { ru: "сначала", uz: "avvaliga" }, ex: "At first, I didn't like the city.", exTr: { ru: "Сначала мне не понравился город.", uz: "Avvaliga shahar menga yoqmadi." } },
          { w: "then", ipa: "/ðen/", pos: "adverb", def: { en: "after that, next", ru: "после этого, затем", uz: "shundan keyin" }, tr: { ru: "потом", uz: "keyin" }, ex: "We had lunch, and then we went to the museum.", exTr: { ru: "Мы пообедали, а потом пошли в музей.", uz: "Tushlik qildik, keyin muzeyga bordik." } },
          { w: "after that", ipa: "/ˌɑːftə ˈðæt/", pos: "phrase", def: { en: "next, later than the thing before", ru: "после этого", uz: "shundan so‘ng" }, tr: { ru: "после этого", uz: "shundan so‘ng" }, ex: "After that, we took a taxi home.", exTr: { ru: "После этого мы поехали домой на такси.", uz: "Shundan so‘ng uyga taksida qaytdik." } },
          { w: "in the end", ipa: "/ɪn ði ˈend/", pos: "phrase", def: { en: "finally, after a lot of things happened", ru: "в итоге, после всех событий", uz: "oxir-oqibat, ko‘p voqealardan keyin" }, tr: { ru: "в конце концов", uz: "oxir-oqibat" }, ex: "In the end, we found the keys in the car.", exTr: { ru: "В конце концов мы нашли ключи в машине.", uz: "Oxir-oqibat kalitlarni mashinadan topdik." } },
          { w: "finally", ipa: "/ˈfaɪnəli/", pos: "adverb", def: { en: "at last, after a long time", ru: "наконец, после долгого времени", uz: "nihoyat, uzoq vaqtdan keyin" }, tr: { ru: "наконец", uz: "nihoyat" }, ex: "Finally, the bus arrived.", exTr: { ru: "Наконец пришёл автобус.", uz: "Nihoyat avtobus keldi." } },
          { w: "realise", ipa: "/ˈrɪəlaɪz/", pos: "verb", def: { en: "to suddenly understand something", ru: "вдруг понять что-то, осознать", uz: "birdan biror narsani tushunib qolmoq" }, tr: { ru: "осознать, понять", uz: "anglamoq" }, ex: "I realised I didn't have my passport.", exTr: { ru: "Я понял, что у меня нет паспорта.", uz: "Pasportim yo‘qligini angladim." } },
          { w: "nervous", ipa: "/ˈnɜːvəs/", pos: "adjective", def: { en: "a little afraid and worried", ru: "немного испуганный и взволнованный", uz: "biroz qo‘rqqan va xavotirda" }, tr: { ru: "нервный, взволнованный", uz: "hayajonlangan, asabiy" }, ex: "I was nervous before my first lesson.", exTr: { ru: "Перед первым уроком я нервничал.", uz: "Birinchi darsimdan oldin hayajonlandim." } },
          { w: "relieved", ipa: "/rɪˈliːvd/", pos: "adjective", def: { en: "happy because a problem has ended", ru: "счастливый, потому что проблема закончилась", uz: "muammo tugagani uchun xursand" }, tr: { ru: "испытывающий облегчение", uz: "yengil tortgan" }, ex: "We were relieved when the doctor smiled.", exTr: { ru: "У нас отлегло от сердца, когда врач улыбнулся.", uz: "Shifokor jilmayganda yengil tortdik." } },
          { w: "surprised", ipa: "/səˈpraɪzd/", pos: "adjective", def: { en: "feeling something you did not expect", ru: "чувствующий что-то неожиданное", uz: "kutilmagan narsadan hayron qolgan" }, tr: { ru: "удивлённый", uz: "hayron" }, ex: "She was surprised to see her old teacher.", exTr: { ru: "Она удивилась, увидев свою старую учительницу.", uz: "U eski o‘qituvchisini ko‘rib hayron qoldi." } },
          { w: "crowd", ipa: "/kraʊd/", pos: "noun", def: { en: "a lot of people in one place", ru: "много людей в одном месте", uz: "bir joydagi ko‘p odam" }, tr: { ru: "толпа", uz: "olomon" }, ex: "I lost my friend in the crowd.", exTr: { ru: "Я потерял друга в толпе.", uz: "Do‘stimni olomon ichida yo‘qotib qo‘ydim." } },
          { w: "lose", ipa: "/luːz/", pos: "verb (lost)", def: { en: "to not be able to find something or someone", ru: "не мочь найти что-то или кого-то", uz: "biror narsa yoki kimnidir topa olmaslik" }, tr: { ru: "терять", uz: "yo‘qotmoq" }, ex: "Aziz lost his keys on the bus.", exTr: { ru: "Азиз потерял ключи в автобусе.", uz: "Aziz kalitlarini avtobusda yo‘qotib qo‘ydi." } },
        ],
      },
      {
        t: "reading", title: "The wrong bag",
        text: "Last spring, my friend Madina and I flew to Moscow for a short holiday. I used to be nervous on planes, but that day I was excited. When we landed, it was raining and everyone was hurrying to the exit. I took my black bag and we got a taxi to the hotel.\n\nAt the hotel, I opened the bag. Suddenly, I realised it wasn't mine! There were men's shirts and a big book about football in it. At first, I didn't know what to do. Then Madina found a name and a phone number in the book. I called the number and a man answered. He was laughing. “I've got your bag too,” he said. “I opened it while I was waiting for my taxi!”\n\nAfter that, we met him at a café near the hotel and changed bags. In the end, we all had dinner together and laughed a lot. Since that day, I always put a name tag on my bag.",
        tr: {
          ru: "Прошлой весной мы с подругой Мадиной полетели в Москву на короткий отпуск. Раньше я нервничала в самолётах, но в тот день была в радостном предвкушении. Когда мы приземлились, шёл дождь и все спешили к выходу. Я взяла свою чёрную сумку, и мы поехали в гостиницу на такси.\n\nВ гостинице я открыла сумку. И вдруг поняла, что она не моя! Внутри были мужские рубашки и большая книга о футболе. Сначала я не знала, что делать. Потом Мадина нашла в книге имя и номер телефона. Я позвонила, и ответил мужчина. Он смеялся. «Ваша сумка тоже у меня, — сказал он. — Я открыл её, пока ждал такси!»\n\nПосле этого мы встретились с ним в кафе рядом с гостиницей и поменялись сумками. В конце концов мы все вместе поужинали и много смеялись. С того дня я всегда вешаю на сумку бирку с именем.",
          uz: "O‘tgan bahorda dugonam Madina bilan qisqa ta’tilga Moskvaga uchdik. Ilgari samolyotda hayajonlanardim, lekin o‘sha kuni juda xursand edim. Qo‘nganimizda yomg‘ir yog‘ayotgan, hamma chiqishga shoshilayotgan edi. Qora sumkamni oldim va mehmonxonaga taksida jo‘nadik.\n\nMehmonxonada sumkani ochdim. To‘satdan bu meniki emasligini angladim! Ichida erkaklar ko‘ylaklari va futbol haqida katta kitob bor edi. Avvaliga nima qilishni bilmadim. Keyin Madina kitobdan ism va telefon raqamini topdi. O‘sha raqamga qo‘ng‘iroq qildim, bir erkak javob berdi. U kulayotgan edi. “Sizning sumkangiz ham menda, — dedi u. — Taksi kutayotganimda uni ochib ko‘rdim!”\n\nShundan so‘ng u bilan mehmonxona yaqinidagi kafeda uchrashib, sumkalarni almashtirdik. Oxir-oqibat hammamiz birga kechki ovqat qildik va rosa kuldik. O‘sha kundan beri sumkamga doim ismim yozilgan yorliq taqib qo‘yaman.",
        },
        note: {
          en: "Find the three parts: the setting (paragraph 1), the problem (paragraph 2) and the ending (paragraph 3). Underline every time linker.",
          ru: "Найдите три части: завязку (1-й абзац), проблему (2-й абзац) и развязку (3-й абзац). Подчеркните все слова-связки.",
          uz: "Uch qismni toping: boshlanish (1-xatboshi), muammo (2-xatboshi) va yakun (3-xatboshi). Barcha vaqt bog‘lovchilarining tagiga chizing.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Suddenly, the phone was ringing.", right: "Suddenly, the phone rang.",
            why: { en: "suddenly introduces a short event, so use the Past Simple.", ru: "suddenly вводит короткое событие, поэтому нужен Past Simple.", uz: "suddenly qisqa voqeani boshlaydi, shuning uchun Past Simple kerak." },
          },
          {
            wrong: "Then I open the door and see a dog.", right: "Then I opened the door and saw a dog.",
            why: { en: "Don't jump into the present in a past story. Keep every event in the Past Simple.", ru: "Не перескакивайте в настоящее время в рассказе о прошлом. Все события — в Past Simple.", uz: "O‘tmish haqidagi hikoyada hozirgi zamonga sakramang. Barcha voqealar Past Simple da." },
          },
          {
            wrong: "After, we went home.", right: "After that, we went home.",
            why: { en: "At the start of a sentence, say After that (or Then), not After alone.", ru: "В начале предложения говорят After that (или Then), а не просто After.", uz: "Gap boshida yolg‘iz After emas, After that (yoki Then) deyiladi." },
          },
          {
            wrong: "At the end, we found the bag.", right: "In the end, we found the bag.",
            why: { en: "in the end = finally. at the end needs of + noun: at the end of the day.", ru: "in the end — в итоге. После at the end нужно of + существительное: at the end of the day.", uz: "in the end — oxir-oqibat. at the end dan keyin of + ot kerak: at the end of the day." },
          },
          {
            wrong: "We had lunch, than we went to the park.", right: "We had lunch, then we went to the park.",
            why: { en: "then = after that; than is only for comparisons (taller than).", ru: "then — потом; than используется только в сравнениях (taller than).", uz: "then — keyin; than faqat qiyoslashda ishlatiladi (taller than)." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-story-write-e1", kind: "match",
          instr: { en: "Which part of a story is each sentence from?", ru: "Из какой части рассказа каждое предложение?", uz: "Har bir gap hikoyaning qaysi qismidan?" },
          pairs: [
            { en: "It was a hot afternoon and we were sitting in the garden.", m: { en: "the setting (beginning)", ru: "завязка (начало)", uz: "boshlanish" } },
            { en: "Suddenly, we heard a loud cry from the street.", m: { en: "the problem (middle)", ru: "проблема (середина)", uz: "muammo (o‘rta qism)" } },
            { en: "In the end, the little boy found his mother and we all felt happy.", m: { en: "the ending", ru: "развязка (конец)", uz: "yakun" } },
          ],
          hint: { en: "Look at the linkers and the tenses.", ru: "Обратите внимание на связки и времена.", uz: "Bog‘lovchilar va zamonlarga qarang." },
          why: { en: "Background with was/were + -ing → setting; Suddenly + Past Simple → problem; In the end + feelings → ending.", ru: "Фон с was/were + -ing → завязка; Suddenly + Past Simple → проблема; In the end + чувства → развязка.", uz: "was/were + -ing li fon → boshlanish; Suddenly + Past Simple → muammo; In the end + hissiyotlar → yakun." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-write-e2", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is the best FIRST sentence of a story?",
          options: ["In the end, everyone was happy.", "Last winter, I was living with my grandparents in a small town.", "Suddenly, the door opened."], answer: 1,
          wrong: {
            0: { en: "In the end is for the last part.", ru: "In the end — для последней части.", uz: "In the end — oxirgi qism uchun." },
            2: { en: "Suddenly starts the problem — the reader needs the setting first.", ru: "Suddenly начинает проблему — сначала читателю нужна завязка.", uz: "Suddenly muammoni boshlaydi — o‘quvchiga avval boshlanish kerak." },
          },
          hint: { en: "A first sentence tells us when, where and who.", ru: "Первое предложение сообщает, когда, где и кто.", uz: "Birinchi gap qachon, qayerda va kim ekanini aytadi." },
          why: { en: "Last winter (when), with my grandparents (who), in a small town (where) — a good setting.", ru: "Last winter (когда), with my grandparents (кто), in a small town (где) — хорошая завязка.", uz: "Last winter (qachon), with my grandparents (kim), in a small town (qayerda) — yaxshi boshlanish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-write-e3", kind: "mc", instr: CHOOSE,
          prompt: "I was walking home in the dark. ___, a big dog ran towards me.",
          options: ["Suddenly", "In the end", "After that"], answer: 0,
          wrong: {
            1: { en: "In the end is for the end of the story, not for a surprise.", ru: "In the end — для конца истории, а не для неожиданности.", uz: "In the end — hikoya oxiri uchun, kutilmagan voqea uchun emas." },
            2: { en: "After that needs an event before it; here we have a background.", ru: "Перед After that нужно событие, а здесь фон.", uz: "After that dan oldin voqea kerak, bu yerda esa fon." },
          },
          hint: { en: "Something unexpected happens.", ru: "Происходит что-то неожиданное.", uz: "Kutilmagan narsa sodir bo‘ladi." },
          why: { en: "Suddenly introduces a surprise event: Suddenly, a big dog ran towards me.", ru: "Suddenly вводит неожиданное событие: Suddenly, a big dog ran towards me.", uz: "Suddenly kutilmagan voqeani boshlaydi: Suddenly, a big dog ran towards me." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-write-e4", kind: "fill",
          instr: { en: "Write one word to complete the linker.", ru: "Впишите одно слово, чтобы закончить связку.", uz: "Bog‘lovchini to‘ldirish uchun bitta so‘z yozing." },
          prompt: "We looked for the keys for two hours. ___ the end, we found them in the fridge!",
          answer: ["In"],
          tr: { ru: "Мы искали ключи два часа. В конце концов мы нашли их в холодильнике!", uz: "Kalitlarni ikki soat qidirdik. Oxir-oqibat ularni muzlatgichdan topdik!" },
          hint: { en: "= finally, after everything.", ru: "= в итоге, в конце концов.", uz: "= oxir-oqibat." },
          why: { en: "In the end = finally. (At the end needs of + noun.)", ru: "In the end — в конце концов. (At the end требует of + существительное.)", uz: "In the end — oxir-oqibat. (At the end dan keyin of + ot kerak.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-write-e5", kind: "fill",
          instr: { en: "Write one word to complete the linker.", ru: "Впишите одно слово, чтобы закончить связку.", uz: "Bog‘lovchini to‘ldirish uchun bitta so‘z yozing." },
          prompt: "First we bought the tickets. ___ that, we went into the cinema.",
          answer: ["After"],
          tr: { ru: "Сначала мы купили билеты. После этого мы вошли в кинотеатр.", uz: "Avval chipta oldik. Shundan so‘ng kinoteatrga kirdik." },
          hint: { en: "___ that = next.", ru: "___ that = после этого.", uz: "___ that = shundan so‘ng." },
          why: { en: "After that = next, then.", ru: "After that — после этого.", uz: "After that — shundan so‘ng." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-write-e6", kind: "fill",
          instr: { en: "Write the missing time word (not than!).", ru: "Впишите пропущенное слово времени (не than!).", uz: "Tushib qolgan vaqt so‘zini yozing (than emas!)." },
          prompt: "I had dinner with my family, and ___ I went to bed.",
          answer: ["then", "later", "afterwards"],
          tr: { ru: "Я поужинал с семьёй, а потом лёг спать.", uz: "Oilam bilan kechki ovqat qildim, keyin uxlashga yotdim." },
          hint: { en: "A short word = after that.", ru: "Короткое слово = после этого.", uz: "Qisqa so‘z = shundan keyin." },
          why: { en: "then = after that. Don't confuse it with than (bigger than).", ru: "then — потом. Не путайте с than (bigger than).", uz: "then — keyin. Uni than (bigger than) bilan adashtirmang." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-write-e7", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is best for the BACKGROUND of a story?",
          options: ["It was raining and people were hurrying home.", "It rained and people hurried home.", "It rains and people hurry home."], answer: 0,
          wrong: {
            1: { en: "This sounds like events, one after another, not a background picture.", ru: "Это звучит как события одно за другим, а не как фон.", uz: "Bu fon emas, birin-ketin voqealarga o‘xshaydi." },
            2: { en: "A story about the past should not be in the present.", ru: "Рассказ о прошлом не пишут в настоящем времени.", uz: "O‘tmish haqidagi hikoya hozirgi zamonda yozilmaydi." },
          },
          hint: { en: "Background = was/were + -ing.", ru: "Фон = was/were + -ing.", uz: "Fon = was/were + -ing." },
          why: { en: "The Past Continuous paints the scene: It was raining and people were hurrying home.", ru: "Past Continuous рисует картину: It was raining and people were hurrying home.", uz: "Past Continuous manzarani chizadi: It was raining and people were hurrying home." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-write-e8", kind: "fix", instr: FIX,
          sentence: "Then I open the bag and found a book.", at: 2, answer: ["opened"],
          hint: { en: "Keep the story in the past.", ru: "Держите рассказ в прошедшем времени.", uz: "Hikoyani o‘tgan zamonda saqlang." },
          why: { en: "Both events are in the Past Simple: I opened the bag and found a book.", ru: "Оба события в Past Simple: I opened the bag and found a book.", uz: "Ikkala voqea ham Past Simple da: I opened the bag and found a book." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-write-e9", kind: "fix", instr: FIX,
          sentence: "We looked everywhere. At the end, we found it under the bed.", at: 3, answer: ["In"],
          hint: { en: "= finally, after everything.", ru: "= в итоге, в конце концов.", uz: "= oxir-oqibat." },
          why: { en: "In the end = finally. At the end needs of + noun.", ru: "In the end — в итоге. At the end требует of + существительное.", uz: "In the end — oxir-oqibat. At the end dan keyin of + ot kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-write-e10", kind: "fix", instr: FIX,
          sentence: "I went to the shop, than I went home.", at: 5, answer: ["then"],
          hint: { en: "then or than?", ru: "then или than?", uz: "then yoki than?" },
          why: { en: "then = after that; than is for comparisons.", ru: "then — потом; than — для сравнений.", uz: "then — keyin; than — qiyoslash uchun." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-write-e11", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct for a story?",
          options: ["Suddenly, the bus stopped.", "In the end, we got home safely.", "Suddenly, the bus was stopping.", "Then we are running to the station.", "While we were waiting, it started to snow."], answer: [0, 1, 4],
          hint: { en: "suddenly + Past Simple; stay in the past.", ru: "suddenly + Past Simple; оставайтесь в прошедшем.", uz: "suddenly + Past Simple; o‘tgan zamonda qoling." },
          why: { en: "Suddenly needs the Past Simple (stopped), and “we are running” jumps into the present. The other three are correct.", ru: "После Suddenly нужен Past Simple (stopped), а «we are running» перескакивает в настоящее. Остальные три правильные.", uz: "Suddenly dan keyin Past Simple kerak (stopped), “we are running” esa hozirgi zamonga sakraydi. Qolgan uchtasi to‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-write-e12", kind: "mc",
          instr: { en: "Read “The wrong bag” and choose the correct answer.", ru: "Прочитайте «The wrong bag» и выберите правильный ответ.", uz: "“The wrong bag” ni o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "What was the problem in the story?",
          options: ["She lost her passport.", "She took someone else's bag.", "She missed her plane."], answer: 1,
          hint: { en: "Read the second paragraph.", ru: "Прочитайте второй абзац.", uz: "Ikkinchi xatboshini o‘qing." },
          why: { en: "“Suddenly, I realised it wasn't mine!” — she took a man's bag by mistake.", ru: "«Suddenly, I realised it wasn't mine!» — она по ошибке взяла сумку мужчины.", uz: "“Suddenly, I realised it wasn't mine!” — u adashib bir erkakning sumkasini olgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-write-e13", kind: "mc",
          instr: { en: "Read “The wrong bag” and choose the correct answer.", ru: "Прочитайте «The wrong bag» и выберите правильный ответ.", uz: "“The wrong bag” ni o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "How did the story end?",
          options: ["They had dinner with the man.", "They called the police.", "They flew home the same day."], answer: 0,
          hint: { en: "Look for “In the end”.", ru: "Найдите «In the end».", uz: "“In the end” ni toping." },
          why: { en: "“In the end, we all had dinner together and laughed a lot.”", ru: "«In the end, we all had dinner together and laughed a lot» — они вместе поужинали.", uz: "“In the end, we all had dinner together and laughed a lot” — ular birga kechki ovqat qilishdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-write-e14", kind: "order", instr: ORDER_Q,
          words: ["Why", "were", "you", "so", "nervous?"], extra: ["did"],
          tr: { ru: "Почему ты так нервничал?", uz: "Nega bunchalik hayajonlanding?" },
          hint: { en: "Why + were + you + adjective? One word is extra.", ru: "Why + were + you + прилагательное? Одно слово лишнее.", uz: "Why + were + you + sifat? Bitta so‘z ortiqcha." },
          why: { en: "Why were you so nervous? — be + adjective, so no did.", ru: "Why were you so nervous? — be + прилагательное, did не нужен.", uz: "Why were you so nervous? — be + sifat, did kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-write-e15", kind: "listen", instr: LISTEN,
          say: "At first I was nervous, but in the end I really enjoyed the trip.",
          prompt: "How did the speaker's feelings change?",
          options: ["Nervous all the time", "Nervous at first, then happy", "Happy at first, then nervous"], answer: 1,
          wrong: {
            0: { en: "Listen to the end: “I really enjoyed the trip”.", ru: "Послушайте конец: «I really enjoyed the trip».", uz: "Oxirini tinglang: “I really enjoyed the trip”." },
            2: { en: "It was the other way round: at first nervous.", ru: "Наоборот: сначала он нервничал.", uz: "Aksincha: avvaliga hayajonlangan edi." },
          },
          hint: { en: "Listen for “at first” and “in the end”.", ru: "Слушайте «at first» и «in the end».", uz: "“at first” va “in the end” ga quloq soling." },
          why: { en: "At first = nervous; in the end = enjoyed it (happy).", ru: "At first — нервничал; in the end — понравилось (был доволен).", uz: "At first — hayajonlangan; in the end — yoqdi (xursand)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-write-e16", kind: "dict", instr: DICT,
          say: "Suddenly, I realised it wasn't my bag.",
          answer: [
            "Suddenly, I realised it wasn't my bag.",
            "Suddenly I realised it wasn't my bag.",
            "Suddenly, I realised it was not my bag.",
            "Suddenly, I realized it wasn't my bag.",
            "Suddenly, I realized it was not my bag.",
          ],
          hint: { en: "British spelling: realise (realize is also accepted).", ru: "Британское написание: realise (realize тоже принимается).", uz: "Britancha imlo: realise (realize ham qabul qilinadi)." },
          why: { en: "Suddenly, I realised it wasn't my bag. — a comma after Suddenly at the start.", ru: "Suddenly, I realised it wasn't my bag. — после Suddenly в начале ставится запятая.", uz: "Suddenly, I realised it wasn't my bag. — gap boshidagi Suddenly dan keyin vergul qo‘yiladi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Practise telling a story aloud. Repeat each line with feeling: slow for the background, faster for “Suddenly”. Then tell a story of your own with the same linkers.",
          ru: "Потренируйтесь рассказывать историю вслух. Повторяйте каждую строку с выражением: медленно — фон, быстрее — «Suddenly». Затем расскажите свою историю с теми же связками.",
          uz: "Hikoyani ovoz chiqarib aytishni mashq qiling. Har bir satrni his bilan takrorlang: fonni sekin, “Suddenly” ni tezroq. Keyin xuddi shu bog‘lovchilar bilan o‘z hikoyangizni aytib bering.",
        },
        lines: [
          { voice: "f", text: "One evening, I was walking home from work.", tr: { ru: "Однажды вечером я шла домой с работы.", uz: "Bir kuni kechqurun ishdan uyga qaytayotgan edim." } },
          { voice: "f", text: "It was dark and the streets were quiet.", tr: { ru: "Было темно, и на улицах было тихо.", uz: "Qorong‘i edi, ko‘chalar jimjit edi." } },
          { voice: "f", text: "Suddenly, I heard a strange noise behind me.", tr: { ru: "Вдруг я услышала за спиной странный звук.", uz: "To‘satdan orqamda g‘alati tovush eshitdim." } },
          { voice: "f", text: "At first, I was scared. Then I turned round.", tr: { ru: "Сначала я испугалась. Потом обернулась.", uz: "Avvaliga qo‘rqdim. Keyin orqamga o‘girildim." } },
          { voice: "f", text: "In the end, it was only a little cat!", tr: { ru: "В итоге это оказался всего лишь маленький котёнок!", uz: "Oxir-oqibat bu shunchaki kichkina mushukcha ekan!" } },
        ],
      },
      {
        t: "write", min: 80,
        prompt: {
          en: "Write a story of 80–100 words called “A day I will never forget” or “A big surprise”. Use three paragraphs: setting, problem, ending. Use the Past Continuous for the background, the Past Simple for events, and at least three linkers (suddenly, at first, then, after that, in the end).",
          ru: "Напишите рассказ на 80–100 слов «A day I will never forget» или «A big surprise». Три абзаца: завязка, проблема, развязка. Используйте Past Continuous для фона, Past Simple для событий и минимум три связки (suddenly, at first, then, after that, in the end).",
          uz: "“A day I will never forget” yoki “A big surprise” nomli 80–100 so‘zlik hikoya yozing. Uch xatboshi bo‘lsin: boshlanish, muammo, yakun. Fon uchun Past Continuous, voqealar uchun Past Simple va kamida uchta bog‘lovchi (suddenly, at first, then, after that, in the end) ishlating.",
        },
        tips: [
          { en: "Paragraph 1: when, where, who + what was happening.", ru: "Абзац 1: когда, где, кто + что происходило.", uz: "1-xatboshi: qachon, qayerda, kim + nima bo‘layotgan edi." },
          { en: "Paragraph 2: Suddenly… + what you did. Paragraph 3: In the end… + how you felt.", ru: "Абзац 2: Suddenly… + что вы сделали. Абзац 3: In the end… + что вы почувствовали.", uz: "2-xatboshi: Suddenly… + nima qildingiz. 3-xatboshi: In the end… + nimani his qildingiz." },
          { en: "Check every verb: is it in the past?", ru: "Проверьте каждый глагол: он в прошедшем времени?", uz: "Har bir fe’lni tekshiring: u o‘tgan zamondami?" },
        ],
        model: "Two years ago, I was living with my grandparents in Bukhara. Every morning my grandfather used to go to the market, and I used to go with him. One cold morning, we were walking through the market and talking about breakfast.\n\nSuddenly, I noticed that my grandfather wasn't next to me. I was alone in a big crowd! At first, I was very scared and I started to cry. Then a kind woman who was selling bread asked me my name. She gave me a warm piece of bread and waited with me.\n\nA few minutes later, my grandfather ran towards us. He was smiling, but his face was white. In the end, we bought our bread from that kind woman. I was so relieved, and I never let go of his hand again.",
        modelTr: {
          ru: "Два года назад я жил у бабушки с дедушкой в Бухаре. Каждое утро дедушка ходил на рынок, и я ходил с ним. Однажды холодным утром мы шли по рынку и разговаривали о завтраке.\n\nВдруг я заметил, что дедушки рядом нет. Я был один в огромной толпе! Сначала я очень испугался и заплакал. Потом добрая женщина, которая продавала хлеб, спросила, как меня зовут. Она дала мне тёплую лепёшку и подождала со мной.\n\nЧерез несколько минут к нам подбежал дедушка. Он улыбался, но лицо у него было белое. В конце концов мы купили хлеб у той доброй женщины. У меня отлегло от сердца, и с тех пор я больше никогда не отпускал его руку.",
          uz: "Ikki yil oldin Buxoroda buvim va bobom bilan yashardim. Har kuni ertalab bobom bozorga borardi, men ham u bilan borardim. Sovuq tonglarning birida bozor bo‘ylab yurib, nonushta haqida gaplashib ketayotgan edik.\n\nTo‘satdan bobom yonimda yo‘qligini payqadim. Katta olomon ichida yolg‘iz qoldim! Avvaliga juda qo‘rqib, yig‘lay boshladim. Keyin non sotayotgan bir mehribon ayol ismimni so‘radi. U menga issiq non berdi va men bilan birga kutdi.\n\nBir necha daqiqadan so‘ng bobom biz tomonga yugurib keldi. U jilmayib turardi, lekin yuzi oqarib ketgan edi. Oxir-oqibat nonni o‘sha mehribon ayoldan sotib oldik. Men yengil tortdim va o‘shandan beri uning qo‘lini hech qachon qo‘yib yubormadim.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-story-write-q1", kind: "mc", instr: CHOOSE,
        prompt: "What are the three parts of a short story, in order?",
        options: ["problem → setting → ending", "setting → problem → ending", "ending → problem → setting"], answer: 1,
        hint: { en: "First the reader needs to know who, where and when.", ru: "Сначала читатель должен узнать, кто, где и когда.", uz: "Avval o‘quvchi kim, qayerda va qachon ekanini bilishi kerak." },
        why: { en: "Setting (who, where, when) → problem (something happens) → ending (how it finished).", ru: "Завязка (кто, где, когда) → проблема (что-то случилось) → развязка (чем закончилось).", uz: "Boshlanish (kim, qayerda, qachon) → muammo (nimadir sodir bo‘ladi) → yakun (qanday tugadi)." },
      },
      {
        id: "a2-story-write-q2", kind: "mc", instr: CHOOSE,
        prompt: "We were having a picnic by the river. ___, it started to rain.",
        options: ["Suddenly", "At the end", "Than"], answer: 0,
        hint: { en: "A surprise event.", ru: "Неожиданное событие.", uz: "Kutilmagan voqea." },
        why: { en: "Suddenly + Past Simple introduces the problem.", ru: "Suddenly + Past Simple вводит проблему.", uz: "Suddenly + Past Simple muammoni boshlaydi." },
      },
      {
        id: "a2-story-write-q3", kind: "fill",
        instr: { en: "Write one word to complete the linker.", ru: "Впишите одно слово, чтобы закончить связку.", uz: "Bog‘lovchini to‘ldirish uchun bitta so‘z yozing." },
        prompt: "The bus was very late. In the ___, we took a taxi.",
        answer: ["end"],
        tr: { ru: "Автобус сильно опаздывал. В конце концов мы взяли такси.", uz: "Avtobus juda kechikdi. Oxir-oqibat taksiga o‘tirdik." },
        hint: { en: "= finally.", ru: "= в итоге.", uz: "= oxir-oqibat." },
        why: { en: "In the end = finally, after everything.", ru: "In the end — в итоге, в конце концов.", uz: "In the end — oxir-oqibat." },
      },
      {
        id: "a2-story-write-q4", kind: "fix", instr: FIX,
        sentence: "Suddenly, a man runs into the shop and shouted.", at: 3, answer: ["ran"],
        hint: { en: "Keep the story in the past.", ru: "Держите рассказ в прошедшем времени.", uz: "Hikoyani o‘tgan zamonda saqlang." },
        why: { en: "run → ran: Suddenly, a man ran into the shop and shouted.", ru: "run → ran: Suddenly, a man ran into the shop and shouted.", uz: "run → ran: Suddenly, a man ran into the shop and shouted." },
      },
      {
        id: "a2-story-write-q5", kind: "multi", instr: CHOOSE_ALL,
        prompt: "Which sentences are good for the SETTING of a story?",
        options: ["Last summer, we were staying at my uncle's house in Samarkand.", "In the end, we all laughed.", "It was a hot day and the children were playing outside.", "Suddenly, the lights went out."], answer: [0, 2],
        hint: { en: "Setting = when, where, who + background.", ru: "Завязка = когда, где, кто + фон.", uz: "Boshlanish = qachon, qayerda, kim + fon." },
        why: { en: "Sentences 1 and 3 set the scene with time, place and background. In the end is for the ending; Suddenly starts the problem.", ru: "Предложения 1 и 3 задают время, место и фон. In the end — для развязки; Suddenly начинает проблему.", uz: "1- va 3-gaplar vaqt, joy va fonni ko‘rsatadi. In the end — yakun uchun; Suddenly muammoni boshlaydi." },
      },
    ],
  },
];
