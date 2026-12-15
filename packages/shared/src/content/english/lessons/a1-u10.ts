/* English Academy · unit a1-u10 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a1-pcont", level: "a1", unit: "a1-u10", title: "Present Continuous: now",
    mins: 20, skills: ["grammar", "listening", "speaking"],
    goal: {
      en: "You will be able to say what is happening right now with am/is/are + verb-ing, and spell the -ing forms correctly.",
      ru: "Вы сможете говорить, что происходит прямо сейчас, с помощью am/is/are + глагол с -ing и правильно писать формы на -ing.",
      uz: "Siz am/is/are + fe’l-ing yordamida hozir nima bo‘layotganini ayta olasiz va -ing shakllarini to‘g‘ri yoza olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "What is happening now?", ru: "Что происходит сейчас?", uz: "Hozir nima bo‘lyapti?" },
        body: {
          en: "We use the Present Continuous for actions that are happening now, at the moment we speak. It has two parts: am / is / are + the verb with -ing. Both parts are necessary. In Russian and Uzbek one word is enough (читаю, o‘qiyapman), but English always needs am/is/are before the -ing verb.",
          ru: "Present Continuous используется для действий, которые происходят сейчас, в момент речи. Время состоит из двух частей: am / is / are + глагол с окончанием -ing. Нужны обе части. В русском достаточно одного слова (читаю), но в английском перед глаголом с -ing всегда стоит am/is/are.",
          uz: "Present Continuous hozir, gapirayotgan paytimizda bo‘layotgan ish-harakat uchun ishlatiladi. U ikki qismdan iborat: am / is / are + -ing qo‘shilgan fe’l. Ikkala qism ham kerak. O‘zbek tilida bitta so‘z yetarli (o‘qiyapman), lekin ingliz tilida -ing fe’ldan oldin doim am/is/are turadi.",
        },
        rules: [
          { en: "I am (I'm) working. · He / She / It is (he's, she's, it's) working. · You / We / They are (you're, we're, they're) working.", ru: "I am (I'm) working. · He / She / It is (he's, she's, it's) working. · You / We / They are (you're, we're, they're) working.", uz: "I am (I'm) working. · He / She / It is (he's, she's, it's) working. · You / We / They are (you're, we're, they're) working." },
          { en: "Never drop am/is/are: I am reading. (NOT I reading.)", ru: "Не пропускайте am/is/are: I am reading. (НЕ I reading.)", uz: "am/is/are ni tashlab ketmang: I am reading. (I reading — XATO.)" },
          { en: "Useful words: now, right now, at the moment, today, and Look! / Listen! at the start.", ru: "Полезные слова: now, right now, at the moment (сейчас, в данный момент), today, а также Look! / Listen! в начале фразы.", uz: "Foydali so‘zlar: now, right now, at the moment (hozir, ayni paytda), today, shuningdek gap boshida Look! / Listen!." },
          { en: "Not for habits: I go to school every day. (NOT I am going every day.) Habits use the Present Simple.", ru: "Не для привычек: I go to school every day. (НЕ I am going every day.) Для привычек — Present Simple.", uz: "Odatlar uchun emas: I go to school every day. (I am going every day — XATO.) Odatlar uchun Present Simple ishlatiladi." },
        ],
        pattern: "I + am + verb-ing · he/she/it + is + verb-ing · you/we/they + are + verb-ing",
      },
      {
        t: "explain",
        head: { en: "Spelling: verb + -ing", ru: "Правописание: глагол + -ing", uz: "Imlo: fe’l + -ing" },
        body: {
          en: "Most verbs just add -ing. But some verbs change their spelling. Learn these four simple rules.",
          ru: "Большинство глаголов просто получают -ing. Но у некоторых глаголов меняется написание. Запомните четыре простых правила.",
          uz: "Ko‘pchilik fe’llarga shunchaki -ing qo‘shiladi. Lekin ba’zi fe’llarning yozilishi o‘zgaradi. Quyidagi to‘rtta oddiy qoidani yodlang.",
        },
        rules: [
          { en: "Most verbs: + -ing. read → reading, play → playing, go → going, eat → eating.", ru: "Большинство глаголов: + -ing. read → reading, play → playing, go → going, eat → eating.", uz: "Ko‘p fe’llar: + -ing. read → reading, play → playing, go → going, eat → eating." },
          { en: "Verb ends in a silent -e: drop the e. make → making, write → writing, come → coming.", ru: "Глагол оканчивается на непроизносимое -e: e убираем. make → making, write → writing, come → coming.", uz: "Fe’l talaffuz qilinmaydigan -e bilan tugasa, e tushib qoladi: make → making, write → writing, come → coming." },
          { en: "Short verb: one vowel + one consonant at the end: double the last letter. run → running, sit → sitting, swim → swimming, get → getting.", ru: "Короткий глагол на одну гласную + одну согласную: удваиваем последнюю букву. run → running, sit → sitting, swim → swimming, get → getting.", uz: "Bitta unli + bitta undosh bilan tugaydigan qisqa fe’l: oxirgi harf ikkilanadi. run → running, sit → sitting, swim → swimming, get → getting." },
          { en: "Verb ends in -ie: change ie to y. lie → lying, die → dying, tie → tying.", ru: "Глагол оканчивается на -ie: ie меняем на y. lie → lying, die → dying, tie → tying.", uz: "Fe’l -ie bilan tugasa, ie y ga almashadi: lie → lying, die → dying, tie → tying." },
        ],
        pattern: "read → reading · make → making · run → running · lie → lying",
      },
      {
        t: "examples",
        items: [
          { en: "I am reading a book now.", tr: { ru: "Я сейчас читаю книгу.", uz: "Men hozir kitob o‘qiyapman." }, hl: "am reading" },
          {
            en: "Look! The baby is sleeping.", tr: { ru: "Смотри! Малыш спит.", uz: "Qara! Chaqaloq uxlayapti." }, hl: "is sleeping",
            note: { en: "Look! and Listen! show that something is happening now.", ru: "Look! и Listen! показывают, что действие происходит сейчас.", uz: "Look! va Listen! ish-harakat hozir bo‘layotganini ko‘rsatadi." },
          },
          { en: "We are watching a football match at the moment.", tr: { ru: "Мы сейчас смотрим футбольный матч.", uz: "Biz ayni paytda futbol o‘yinini tomosha qilyapmiz." }, hl: "are watching" },
          { en: "Listen! Madina is singing in the kitchen.", tr: { ru: "Послушай! Мадина поёт на кухне.", uz: "Eshit! Madina oshxonada qo‘shiq aytyapti." }, hl: "is singing" },
          { en: "He's sitting next to the window.", tr: { ru: "Он сидит у окна.", uz: "U deraza yonida o‘tiribdi." }, hl: "He's sitting" },
          { en: "They're running in the park.", tr: { ru: "Они бегают в парке.", uz: "Ular bog‘da yugurishyapti." }, hl: "They're running" },
          {
            en: "My mum is making plov right now.", tr: { ru: "Мама прямо сейчас готовит плов.", uz: "Onam hozir palov qilyapti." }, hl: "is making",
            note: { en: "make → making: the silent -e goes.", ru: "make → making: немая -e исчезает.", uz: "make → making: talaffuz qilinmaydigan -e tushib qoladi." },
          },
          { en: "It's raining in Tashkent today.", tr: { ru: "Сегодня в Ташкенте идёт дождь.", uz: "Bugun Toshkentda yomg‘ir yog‘yapti." }, hl: "It's raining" },
          {
            en: "The cat is lying on the sofa.", tr: { ru: "Кошка лежит на диване.", uz: "Mushuk divanda yotibdi." }, hl: "is lying",
            note: { en: "lie → lying: ie becomes y.", ru: "lie → lying: ie превращается в y.", uz: "lie → lying: ie y ga aylanadi." },
          },
          { en: "Aziz and Olga are swimming in the pool.", tr: { ru: "Азиз и Ольга плавают в бассейне.", uz: "Aziz va Olga basseynda suzishyapti." }, hl: "are swimming" },
          { en: "You're writing very fast!", tr: { ru: "Ты очень быстро пишешь!", uz: "Sen juda tez yozyapsan!" }, hl: "You're writing" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "now", ipa: "/naʊ/", pos: "adverb", def: { en: "at this time", ru: "в это время, в данный момент", uz: "shu vaqtda, ayni damda" }, tr: { ru: "сейчас", uz: "hozir" }, ex: "I'm busy now.", exTr: { ru: "Я сейчас занят.", uz: "Men hozir bandman." } },
          { w: "right now", ipa: "/ˌraɪt ˈnaʊ/", pos: "phrase", def: { en: "exactly at this time", ru: "именно в эту минуту", uz: "aynan shu daqiqada" }, tr: { ru: "прямо сейчас", uz: "aynan hozir" }, ex: "She's having a shower right now.", exTr: { ru: "Она прямо сейчас принимает душ.", uz: "U aynan hozir dush qabul qilyapti." } },
          { w: "at the moment", ipa: "/ət ðə ˈməʊ.mənt/", pos: "phrase", def: { en: "now, at this time", ru: "сейчас, в данный момент", uz: "hozir, ayni paytda" }, tr: { ru: "в данный момент", uz: "ayni paytda" }, ex: "At the moment we're having dinner.", exTr: { ru: "В данный момент мы ужинаем.", uz: "Ayni paytda biz kechki ovqat qilyapmiz." } },
          { w: "look", ipa: "/lʊk/", pos: "verb", def: { en: "turn your eyes to see something", ru: "направить взгляд, чтобы что-то увидеть", uz: "biror narsani ko‘rish uchun qaramoq" }, tr: { ru: "смотреть", uz: "qaramoq" }, ex: "Look! It's snowing!", exTr: { ru: "Смотри! Идёт снег!", uz: "Qara! Qor yog‘yapti!" } },
          { w: "listen", ipa: "/ˈlɪs.ən/", pos: "verb", def: { en: "pay attention to sounds", ru: "внимательно слушать звуки", uz: "tovushlarga diqqat bilan quloq solmoq" }, tr: { ru: "слушать", uz: "tinglamoq" }, ex: "Listen! The phone is ringing.", exTr: { ru: "Послушай! Звонит телефон.", uz: "Eshit! Telefon jiringlayapti." } },
          { w: "sit", ipa: "/sɪt/", pos: "verb", def: { en: "be on a chair; -ing form: sitting", ru: "находиться на стуле; форма -ing: sitting", uz: "stulda bo‘lmoq; -ing shakli: sitting" }, tr: { ru: "сидеть", uz: "o‘tirmoq" }, ex: "Grandpa is sitting in the garden.", exTr: { ru: "Дедушка сидит в саду.", uz: "Bobom bog‘da o‘tiribdi." } },
          { w: "run", ipa: "/rʌn/", pos: "verb", def: { en: "move very fast on your feet; -ing form: running", ru: "быстро передвигаться на ногах; форма -ing: running", uz: "oyoqda juda tez harakatlanmoq; -ing shakli: running" }, tr: { ru: "бегать", uz: "yugurmoq" }, ex: "The dog is running after the ball.", exTr: { ru: "Собака бежит за мячом.", uz: "It to‘p ortidan yuguryapti." } },
          { w: "swim", ipa: "/swɪm/", pos: "verb", def: { en: "move in water; -ing form: swimming", ru: "передвигаться в воде; форма -ing: swimming", uz: "suvda harakatlanmoq; -ing shakli: swimming" }, tr: { ru: "плавать", uz: "suzmoq" }, ex: "The children are swimming in the lake.", exTr: { ru: "Дети плавают в озере.", uz: "Bolalar ko‘lda suzishyapti." } },
          { w: "lie", ipa: "/laɪ/", pos: "verb", def: { en: "have your body flat on a bed or the floor; -ing form: lying", ru: "находиться в горизонтальном положении; форма -ing: lying", uz: "yotgan holatda bo‘lmoq; -ing shakli: lying" }, tr: { ru: "лежать", uz: "yotmoq" }, ex: "I'm lying in bed with a book.", exTr: { ru: "Я лежу в кровати с книгой.", uz: "Men kitob bilan karavotda yotibman." } },
          { w: "rain", ipa: "/reɪn/", pos: "verb", def: { en: "when water falls from the sky", ru: "когда с неба падает вода", uz: "osmondan suv tomchilari tushganda" }, tr: { ru: "идти (о дожде)", uz: "yomg‘ir yog‘moq" }, ex: "Take an umbrella. It's raining.", exTr: { ru: "Возьми зонт. Идёт дождь.", uz: "Soyabon ol. Yomg‘ir yog‘yapti." } },
          { w: "wait", ipa: "/weɪt/", pos: "verb", def: { en: "stay in a place until someone or something comes", ru: "оставаться на месте, пока кто-то или что-то не придёт", uz: "kimdir yoki nimadir kelguncha bir joyda turmoq" }, tr: { ru: "ждать", uz: "kutmoq" }, ex: "We're waiting for the bus.", exTr: { ru: "Мы ждём автобус.", uz: "Biz avtobusni kutyapmiz." } },
          { w: "cook", ipa: "/kʊk/", pos: "verb", def: { en: "make food hot and ready to eat", ru: "готовить еду", uz: "ovqat tayyorlamoq" }, tr: { ru: "готовить", uz: "ovqat pishirmoq" }, ex: "Dad is cooking dinner tonight.", exTr: { ru: "Папа сегодня готовит ужин.", uz: "Bugun kechqurun dadam kechki ovqat pishiryapti." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Dilnoza", voice: "f", text: "Timur, where are you?", tr: { ru: "Тимур, ты где?", uz: "Temur, qayerdasan?" } },
          { who: "Timur", voice: "m", text: "I'm in my room. I'm doing my homework.", tr: { ru: "Я в своей комнате. Делаю уроки.", uz: "Xonamdaman. Uy vazifamni qilyapman." } },
          { who: "Dilnoza", voice: "f", text: "And where's Dad?", tr: { ru: "А где папа?", uz: "Dadam-chi, qayerda?" } },
          { who: "Timur", voice: "m", text: "He's sitting in the garden. He's reading the newspaper.", tr: { ru: "Он сидит в саду. Читает газету.", uz: "U bog‘da o‘tiribdi. Gazeta o‘qiyapti." } },
          { who: "Dilnoza", voice: "f", text: "Mum is making plov in the kitchen. It smells great!", tr: { ru: "Мама готовит плов на кухне. Пахнет чудесно!", uz: "Onam oshxonada palov qilyapti. Hidi zo‘r!" } },
          { who: "Timur", voice: "m", text: "Great! I'm coming!", tr: { ru: "Отлично! Иду!", uz: "Zo‘r! Kelyapman!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I reading a book now.", right: "I am reading a book now.",
            why: { en: "In Russian and Uzbek there is no extra word, but English needs am/is/are before the -ing verb.", ru: "В русском лишнего слова нет («я читаю»), но в английском перед глаголом с -ing обязательно нужен am/is/are.", uz: "O‘zbek tilida qo‘shimcha so‘z yo‘q (o‘qiyapman), lekin ingliz tilida -ing fe’ldan oldin am/is/are albatta kerak." },
          },
          {
            wrong: "She is make dinner.", right: "She is making dinner.",
            why: { en: "After am/is/are the verb needs -ing: is making.", ru: "После am/is/are глаголу нужно окончание -ing: is making.", uz: "am/is/are dan keyin fe’lga -ing kerak: is making." },
          },
          {
            wrong: "He is runing in the park.", right: "He is running in the park.",
            why: { en: "run is short: one vowel + one consonant, so double the n: running.", ru: "run — короткий глагол: одна гласная + одна согласная, поэтому n удваивается: running.", uz: "run qisqa fe’l: bitta unli + bitta undosh, shuning uchun n ikkilanadi: running." },
          },
          {
            wrong: "The dog is lieing on the floor.", right: "The dog is lying on the floor.",
            why: { en: "Verbs ending in -ie change ie to y: lie → lying.", ru: "У глаголов на -ie буквы ie меняются на y: lie → lying.", uz: "-ie bilan tugaydigan fe’llarda ie y ga almashadi: lie → lying." },
          },
          {
            wrong: "They is playing football.", right: "They are playing football.",
            why: { en: "they goes with are, not is.", ru: "С they используется are, а не is.", uz: "they bilan is emas, are ishlatiladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-e1", kind: "mc", instr: CHOOSE,
          prompt: "Look! The children ___ in the garden.",
          options: ["play", "are playing", "is playing"], answer: 1,
          wrong: {
            0: { en: "Look! shows the action is happening now. Use are + -ing.", ru: "Look! показывает, что действие происходит сейчас. Нужно are + -ing.", uz: "Look! ish-harakat hozir bo‘layotganini bildiradi. are + -ing kerak." },
            2: { en: "children is plural (they), so use are.", ru: "children — множественное число (they), поэтому are.", uz: "children — ko‘plik (they), shuning uchun are." },
          },
          hint: { en: "Is it happening now? Who is the subject?", ru: "Это происходит сейчас? Кто подлежащее?", uz: "Bu hozir bo‘lyaptimi? Ega kim?" },
          why: { en: "The action is happening now and children = they: The children are playing.", ru: "Действие происходит сейчас, а children = they: The children are playing.", uz: "Ish-harakat hozir bo‘lyapti va children = they: The children are playing." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-e2", kind: "fill", instr: FILL_VERB,
          prompt: "I ___ a book at the moment. (read)",
          answer: ["am reading", "'m reading"],
          tr: { ru: "Я сейчас читаю книгу.", uz: "Men ayni paytda kitob o‘qiyapman." },
          hint: { en: "I + am + verb-ing.", ru: "I + am + глагол-ing.", uz: "I + am + fe’l-ing." },
          why: { en: "With I we use am: I am reading (I'm reading).", ru: "С I используется am: I am reading (I'm reading).", uz: "I bilan am ishlatiladi: I am reading (I'm reading)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-e3", kind: "match",
          instr: { en: "Match each verb with its -ing spelling rule.", ru: "Соедините каждый глагол с правилом написания -ing.", uz: "Har bir fe’lni -ing imlo qoidasi bilan moslang." },
          pairs: [
            { en: "read → reading", m: { en: "just add -ing", ru: "просто добавить -ing", uz: "shunchaki -ing qo‘shiladi" } },
            { en: "come → coming", m: { en: "drop the final -e", ru: "убрать последнюю -e", uz: "oxirgi -e tushib qoladi" } },
            { en: "sit → sitting", m: { en: "double the last letter", ru: "удвоить последнюю букву", uz: "oxirgi harf ikkilanadi" } },
            { en: "die → dying", m: { en: "change ie to y", ru: "заменить ie на y", uz: "ie y ga almashadi" } },
          ],
          hint: { en: "Look at the last letters of each verb.", ru: "Посмотрите на последние буквы каждого глагола.", uz: "Har bir fe’lning oxirgi harflariga qarang." },
          why: { en: "read + ing · come: no e · sit: tt · die: ie → y.", ru: "read + ing · come: без e · sit: tt · die: ie → y.", uz: "read + ing · come: e yo‘q · sit: tt · die: ie → y." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-e4", kind: "fill",
          instr: { en: "Write the -ing form of the verb in brackets.", ru: "Напишите форму -ing глагола в скобках.", uz: "Qavs ichidagi fe’lning -ing shaklini yozing." },
          prompt: "She is ___ a letter to her friend in London. (write)",
          answer: ["writing"],
          tr: { ru: "Она пишет письмо подруге в Лондон.", uz: "U Londondagi do‘stiga xat yozyapti." },
          hint: { en: "write ends in a silent -e.", ru: "write оканчивается на немую -e.", uz: "write talaffuz qilinmaydigan -e bilan tugaydi." },
          why: { en: "Drop the -e and add -ing: write → writing (one t).", ru: "Убираем -e и добавляем -ing: write → writing (одна t).", uz: "-e tushadi va -ing qo‘shiladi: write → writing (bitta t)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-e5", kind: "fill",
          instr: { en: "Write the -ing form of the verb in brackets.", ru: "Напишите форму -ing глагола в скобках.", uz: "Qavs ichidagi fe’lning -ing shaklini yozing." },
          prompt: "The boys are ___ in the river. (swim)",
          answer: ["swimming"],
          tr: { ru: "Мальчики плавают в реке.", uz: "Bolalar daryoda suzishyapti." },
          hint: { en: "One vowel + one consonant at the end: double it.", ru: "В конце одна гласная + одна согласная: удвойте её.", uz: "Oxirida bitta unli + bitta undosh: undoshni ikkilang." },
          why: { en: "swim → swimming: the m is doubled.", ru: "swim → swimming: буква m удваивается.", uz: "swim → swimming: m harfi ikkilanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-e6", kind: "fill",
          instr: { en: "Write the -ing form of the verb in brackets.", ru: "Напишите форму -ing глагола в скобках.", uz: "Qavs ichidagi fe’lning -ing shaklini yozing." },
          prompt: "My grandfather is ___ on the sofa. (lie)",
          answer: ["lying"],
          tr: { ru: "Мой дедушка лежит на диване.", uz: "Bobom divanda yotibdi." },
          hint: { en: "The verb ends in -ie.", ru: "Глагол оканчивается на -ie.", uz: "Fe’l -ie bilan tugaydi." },
          why: { en: "ie changes to y: lie → lying.", ru: "ie меняется на y: lie → lying.", uz: "ie y ga almashadi: lie → lying." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-e7", kind: "order", instr: ORDER,
          words: ["My", "sister", "is", "washing", "the", "dishes"],
          tr: { ru: "Моя сестра моет посуду.", uz: "Opam idish yuvyapti." },
          hint: { en: "Subject + is + verb-ing + the rest.", ru: "Подлежащее + is + глагол-ing + остальное.", uz: "Ega + is + fe’l-ing + qolgan qism." },
          why: { en: "My sister is washing the dishes. — is comes before the -ing verb.", ru: "My sister is washing the dishes. — is стоит перед глаголом с -ing.", uz: "My sister is washing the dishes. — is -ing fe’ldan oldin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-e8", kind: "order", instr: ORDER,
          words: ["We", "are", "waiting", "for", "the", "bus"], extra: ["is"],
          tr: { ru: "Мы ждём автобус.", uz: "Biz avtobusni kutyapmiz." },
          hint: { en: "we goes with are. One word is extra.", ru: "С we используется are. Одно слово лишнее.", uz: "we bilan are ishlatiladi. Bitta so‘z ortiqcha." },
          why: { en: "We are waiting for the bus. “is” is extra: we needs are.", ru: "We are waiting for the bus. is лишнее: с we нужно are.", uz: "We are waiting for the bus. “is” ortiqcha: we bilan are kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-e9", kind: "fix", instr: FIX,
          sentence: "Aziz are playing chess with his father.", at: 1, answer: ["is"],
          hint: { en: "Aziz = he.", ru: "Aziz = he.", uz: "Aziz = he." },
          why: { en: "One person (he) needs is: Aziz is playing chess.", ru: "Один человек (he) — значит is: Aziz is playing chess.", uz: "Bitta odam (he) — demak is: Aziz is playing chess." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-e10", kind: "fix", instr: FIX,
          sentence: "Look! It is snowing and the children are makeing a snowman.", at: 8, answer: ["making"],
          hint: { en: "Check the spelling of the -ing words.", ru: "Проверьте написание слов с -ing.", uz: "-ing li so‘zlarning yozilishini tekshiring." },
          why: { en: "make ends in a silent -e, so drop it: making.", ru: "make оканчивается на немую -e, её убираем: making.", uz: "make talaffuz qilinmaydigan -e bilan tugaydi, u tushib qoladi: making." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-e11", kind: "fix", instr: FIX,
          sentence: "They are siting in the classroom now.", at: 2, answer: ["sitting"],
          hint: { en: "sit is a short verb: vowel + consonant.", ru: "sit — короткий глагол: гласная + согласная.", uz: "sit qisqa fe’l: unli + undosh." },
          why: { en: "Double the t: sit → sitting.", ru: "Удваиваем t: sit → sitting.", uz: "t ikkilanadi: sit → sitting." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-e12", kind: "mc", instr: CHOOSE,
          prompt: "Take an umbrella! It ___ now.",
          options: ["rains", "is raining", "raining"], answer: 1,
          wrong: {
            0: { en: "now = at this moment. Use is + -ing.", ru: "now — в этот момент. Нужно is + -ing.", uz: "now — shu daqiqada. is + -ing kerak." },
            2: { en: "Don't forget is before raining.", ru: "Не забудьте is перед raining.", uz: "raining dan oldin is ni unutmang." },
          },
          hint: { en: "It is happening now.", ru: "Это происходит сейчас.", uz: "Bu hozir bo‘lyapti." },
          why: { en: "now + it → It is raining.", ru: "now + it → It is raining.", uz: "now + it → It is raining." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I am cooking dinner.", "She cooking dinner.", "We're listening to music.", "He is runing to school.", "The cat is lying in the sun."], answer: [0, 2, 4],
          hint: { en: "Check two things: am/is/are and the -ing spelling.", ru: "Проверьте две вещи: am/is/are и написание -ing.", uz: "Ikki narsani tekshiring: am/is/are va -ing imlosi." },
          why: {
            en: "“She cooking” has no is. “runing” needs double n: running. The other three are correct.",
            ru: "В «She cooking» нет is. В «runing» нужно двойное n: running. Остальные три правильные.",
            uz: "“She cooking” da is yo‘q. “runing” da ikkita n kerak: running. Qolgan uchtasi to‘g‘ri.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-e14", kind: "listen", instr: LISTEN,
          say: "Hi Mum! I'm at the market with Dilnoza. We're buying fruit for the party.",
          prompt: "What are they doing?",
          options: ["They're buying fruit.", "They're cooking.", "They're at a party."], answer: 0,
          wrong: {
            2: { en: "The party is later. Now they are at the market.", ru: "Вечеринка будет позже. Сейчас они на рынке.", uz: "Bazm keyinroq. Hozir ular bozorda." },
          },
          hint: { en: "Listen for “We're …ing”.", ru: "Слушайте «We're …ing».", uz: "“We're …ing” ga quloq soling." },
          why: { en: "She says: We're buying fruit for the party.", ru: "Она говорит: We're buying fruit for the party — мы покупаем фрукты для вечеринки.", uz: "U aytadi: We're buying fruit for the party — bazm uchun meva sotib olyapmiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-e15", kind: "dict", instr: DICT,
          say: "Listen! The baby is crying.",
          answer: ["Listen! The baby is crying.", "Listen! The baby's crying."],
          hint: { en: "Five words. Listen! + subject + is + verb-ing.", ru: "Пять слов. Listen! + подлежащее + is + глагол-ing.", uz: "Beshta so‘z. Listen! + ega + is + fe’l-ing." },
          why: { en: "Listen! The baby is crying. — cry + ing = crying (y stays).", ru: "Listen! The baby is crying. — cry + ing = crying (y остаётся).", uz: "Listen! The baby is crying. — cry + ing = crying (y qoladi)." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat each sentence. Say am/is/are clearly, or use the short form (I'm, he's, they're).",
          ru: "Послушайте и повторите каждое предложение. Чётко произносите am/is/are или краткую форму (I'm, he's, they're).",
          uz: "Har bir gapni tinglang va takrorlang. am/is/are ni aniq ayting yoki qisqa shaklni ishlating (I'm, he's, they're).",
        },
        lines: [
          { voice: "f", text: "I'm sitting at my desk.", tr: { ru: "Я сижу за столом.", uz: "Men stolim yonida o‘tiribman." } },
          { voice: "m", text: "Look! It's snowing outside.", tr: { ru: "Смотри! На улице идёт снег.", uz: "Qara! Tashqarida qor yog‘yapti." } },
          { voice: "f2", text: "My brother is playing a computer game.", tr: { ru: "Мой брат играет в компьютерную игру.", uz: "Ukam kompyuter o‘yini o‘ynayapti." } },
          { voice: "m2", text: "We're waiting for our teacher.", tr: { ru: "Мы ждём нашего учителя.", uz: "Biz ustozimizni kutyapmiz." } },
          { voice: "f", text: "They're running to the bus stop.", tr: { ru: "Они бегут к остановке.", uz: "Ular bekatga yugurishyapti." } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Look around you. Write 5 sentences about what is happening now: What are you doing? What are the people near you doing? What is the weather doing?",
          ru: "Оглянитесь вокруг. Напишите 5 предложений о том, что происходит сейчас: что делаете вы? Что делают люди рядом? Какая погода?",
          uz: "Atrofingizga qarang. Hozir nima bo‘layotgani haqida 5 ta gap yozing: siz nima qilyapsiz? Yoningizdagi odamlar nima qilyapti? Ob-havo qanday?",
        },
        tips: [
          { en: "Every sentence needs am/is/are + -ing.", ru: "В каждом предложении нужно am/is/are + -ing.", uz: "Har bir gapda am/is/are + -ing kerak." },
          { en: "Check the spelling: making, sitting, lying.", ru: "Проверьте написание: making, sitting, lying.", uz: "Imloni tekshiring: making, sitting, lying." },
          { en: "Start one sentence with Look! or Listen!", ru: "Начните одно предложение с Look! или Listen!", uz: "Bitta gapni Look! yoki Listen! bilan boshlang." },
        ],
        model: "I am sitting in my room and I'm writing in English. My little brother is lying on the sofa. He is watching cartoons. My mother is cooking soup in the kitchen. Listen! It is raining outside. Our cat is sleeping under the table.",
        modelTr: {
          ru: "Я сижу в своей комнате и пишу по-английски. Мой младший брат лежит на диване. Он смотрит мультики. Мама варит суп на кухне. Послушай! На улице идёт дождь. Наша кошка спит под столом.",
          uz: "Men xonamda o‘tiribman va inglizcha yozyapman. Ukam divanda yotibdi. U multfilm ko‘ryapti. Onam oshxonada sho‘rva pishiryapti. Eshit! Tashqarida yomg‘ir yog‘yapti. Mushugimiz stol tagida uxlayapti.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-pcont-q1", kind: "mc", instr: CHOOSE,
        prompt: "Shh! Dad ___ on the phone.",
        options: ["talks", "is talking", "talking"], answer: 1,
        hint: { en: "Shh! = it is happening now.", ru: "Тсс! — это происходит сейчас.", uz: "Shh! — bu hozir bo‘lyapti." },
        why: { en: "Now + he → is talking.", ru: "Сейчас + he → is talking.", uz: "Hozir + he → is talking." },
      },
      {
        id: "a1-pcont-q2", kind: "fill",
        instr: { en: "Write the -ing form of the verb in brackets.", ru: "Напишите форму -ing глагола в скобках.", uz: "Qavs ichidagi fe’lning -ing shaklini yozing." },
        prompt: "Look! The children are ___ in the snow. (run)",
        answer: ["running"],
        tr: { ru: "Смотри! Дети бегают по снегу.", uz: "Qara! Bolalar qorda yugurishyapti." },
        hint: { en: "Double the last letter.", ru: "Удвойте последнюю букву.", uz: "Oxirgi harfni ikkilang." },
        why: { en: "run → running (nn).", ru: "run → running (nn).", uz: "run → running (nn)." },
      },
      {
        id: "a1-pcont-q3", kind: "fix", instr: FIX,
        sentence: "My friends is waiting for me outside.", at: 2, answer: ["are"],
        hint: { en: "friends = they.", ru: "friends = they.", uz: "friends = they." },
        why: { en: "Plural subject → are: My friends are waiting.", ru: "Подлежащее во множественном числе → are: My friends are waiting.", uz: "Ega ko‘plikda → are: My friends are waiting." },
      },
      {
        id: "a1-pcont-q4", kind: "order", instr: ORDER,
        words: ["The", "dog", "is", "lying", "under", "the", "table"],
        tr: { ru: "Собака лежит под столом.", uz: "It stol tagida yotibdi." },
        hint: { en: "Subject + is + verb-ing + place.", ru: "Подлежащее + is + глагол-ing + место.", uz: "Ega + is + fe’l-ing + joy." },
        why: { en: "The dog is lying under the table.", ru: "The dog is lying under the table — собака лежит под столом.", uz: "The dog is lying under the table — it stol tagida yotibdi." },
      },
      {
        id: "a1-pcont-q5", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["I eating lunch now.", "I am eating lunch now.", "I am eat lunch now."], answer: 1,
        hint: { en: "Two parts: am + -ing.", ru: "Две части: am + -ing.", uz: "Ikki qism: am + -ing." },
        why: { en: "Present Continuous needs both parts: I am eating.", ru: "Present Continuous требует обе части: I am eating.", uz: "Present Continuous uchun ikkala qism kerak: I am eating." },
      },
    ],
  },
  {
    id: "a1-pcont-q", level: "a1", unit: "a1-u10", title: "Present Continuous: questions",
    mins: 20, skills: ["grammar", "listening", "speaking"],
    goal: {
      en: "You will be able to say what is NOT happening now, ask questions like Are you working? and What are you doing?, and give short answers.",
      ru: "Вы сможете говорить, что сейчас НЕ происходит, задавать вопросы вроде Are you working? и What are you doing? и давать краткие ответы.",
      uz: "Siz hozir nima bo‘lMAYotganini ayta olasiz, Are you working? va What are you doing? kabi savollar bera olasiz hamda qisqa javob qaytara olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Negatives: not + -ing", ru: "Отрицание: not + -ing", uz: "Inkor: not + -ing" },
        body: {
          en: "To make a negative, put not after am/is/are. We usually use short forms: I'm not, isn't, aren't. Do not use don't or doesn't in the Present Continuous: the verb be does the work.",
          ru: "Чтобы построить отрицание, ставим not после am/is/are. Обычно используют краткие формы: I'm not, isn't, aren't. Don't и doesn't в Present Continuous не используются: всю работу делает глагол be.",
          uz: "Inkor gap tuzish uchun am/is/are dan keyin not qo‘yiladi. Odatda qisqa shakllar ishlatiladi: I'm not, isn't, aren't. Present Continuous da don't yoki doesn't ishlatilmaydi: bu ishni be fe’li bajaradi.",
        },
        rules: [
          { en: "I'm not working. (I am not)", ru: "I'm not working. (I am not)", uz: "I'm not working. (I am not)" },
          { en: "He / She / It isn't working. (is not)", ru: "He / She / It isn't working. (is not)", uz: "He / She / It isn't working. (is not)" },
          { en: "You / We / They aren't working. (are not)", ru: "You / We / They aren't working. (are not)", uz: "You / We / They aren't working. (are not)" },
          { en: "NOT: I don't working. / She doesn't sleeping.", ru: "НЕЛЬЗЯ: I don't working. / She doesn't sleeping.", uz: "XATO: I don't working. / She doesn't sleeping." },
        ],
        pattern: "subject + am/is/are + not + verb-ing",
      },
      {
        t: "explain",
        head: { en: "Questions and short answers", ru: "Вопросы и краткие ответы", uz: "Savollar va qisqa javoblar" },
        body: {
          en: "For a question, put am/is/are BEFORE the subject: You are working → Are you working? Answer with a short answer: Yes, I am. / No, I'm not. For more information, put a question word first: What are you doing? Where is she going? Who are you talking to?",
          ru: "В вопросе am/is/are ставится ПЕРЕД подлежащим: You are working → Are you working? Отвечаем кратко: Yes, I am. / No, I'm not. Чтобы узнать больше, ставим вопросительное слово в начало: What are you doing? (Что ты делаешь?) Where is she going? (Куда она идёт?) Who are you talking to? (С кем ты говоришь?)",
          uz: "Savolda am/is/are egadan OLDIN keladi: You are working → Are you working? Qisqa javob beriladi: Yes, I am. / No, I'm not. Batafsilroq so‘rash uchun gap boshiga so‘roq so‘zi qo‘yiladi: What are you doing? (Nima qilyapsan?) Where is she going? (U qayerga ketyapti?) Who are you talking to? (Kim bilan gaplashyapsan?)",
        },
        rules: [
          { en: "Am/Is/Are + subject + verb-ing? — Are they playing? Is it raining?", ru: "Am/Is/Are + подлежащее + глагол-ing? — Are they playing? Is it raining?", uz: "Am/Is/Are + ega + fe’l-ing? — Are they playing? Is it raining?" },
          { en: "Short answers: Yes, I am. / No, I'm not. · Yes, she is. / No, she isn't. · Yes, they are. / No, they aren't.", ru: "Краткие ответы: Yes, I am. / No, I'm not. · Yes, she is. / No, she isn't. · Yes, they are. / No, they aren't.", uz: "Qisqa javoblar: Yes, I am. / No, I'm not. · Yes, she is. / No, she isn't. · Yes, they are. / No, they aren't." },
          { en: "Don't shorten a YES answer: Yes, I am. (NOT Yes, I'm.)", ru: "Положительный краткий ответ не сокращают: Yes, I am. (НЕ Yes, I'm.)", uz: "YES javobi qisqartirilmaydi: Yes, I am. (Yes, I'm — XATO.)" },
          { en: "Question word + am/is/are + subject + verb-ing? — What is he doing?", ru: "Вопросительное слово + am/is/are + подлежащее + глагол-ing? — What is he doing?", uz: "So‘roq so‘zi + am/is/are + ega + fe’l-ing? — What is he doing?" },
        ],
        pattern: "(What/Where/Who) + am/is/are + subject + verb-ing?",
      },
      {
        t: "examples",
        items: [
          { en: "I'm not watching TV. I'm reading.", tr: { ru: "Я не смотрю телевизор. Я читаю.", uz: "Men televizor ko‘rmayapman. Kitob o‘qiyapman." }, hl: "I'm not watching" },
          { en: "Madina isn't sleeping. She's doing her homework.", tr: { ru: "Мадина не спит. Она делает уроки.", uz: "Madina uxlamayapti. U uy vazifasini qilyapti." }, hl: "isn't sleeping" },
          { en: "We aren't playing. We're studying!", tr: { ru: "Мы не играем. Мы учимся!", uz: "Biz o‘ynamayapmiz. Dars qilyapmiz!" }, hl: "aren't playing" },
          {
            en: "Are you listening to me?", tr: { ru: "Ты меня слушаешь?", uz: "Meni eshityapsanmi?" }, hl: "Are you listening",
            note: { en: "are goes before you in a question.", ru: "В вопросе are стоит перед you.", uz: "Savolda are you dan oldin keladi." },
          },
          { en: "Is it raining in Samarkand? — No, it isn't.", tr: { ru: "В Самарканде идёт дождь? — Нет.", uz: "Samarqandda yomg‘ir yog‘yaptimi? — Yo‘q." }, hl: "Is it raining" },
          {
            en: "Are your parents working today? — Yes, they are.", tr: { ru: "Твои родители сегодня работают? — Да.", uz: "Ota-onang bugun ishlayaptimi? — Ha." }, hl: "Yes, they are",
            note: { en: "In a short answer, repeat am/is/are, not the -ing verb.", ru: "В кратком ответе повторяем am/is/are, а не глагол с -ing.", uz: "Qisqa javobda -ing fe’l emas, am/is/are takrorlanadi." },
          },
          { en: "What are you doing?", tr: { ru: "Что ты делаешь?", uz: "Nima qilyapsan?" }, hl: "What are you doing" },
          { en: "Where is Timur going?", tr: { ru: "Куда идёт Тимур?", uz: "Temur qayerga ketyapti?" }, hl: "Where is Timur going" },
          { en: "Who are you talking to?", tr: { ru: "С кем ты разговариваешь?", uz: "Kim bilan gaplashyapsan?" }, hl: "Who are you talking to" },
          { en: "Why is the baby crying?", tr: { ru: "Почему плачет малыш?", uz: "Chaqaloq nega yig‘layapti?" }, hl: "Why is the baby crying" },
          { en: "What is Anna wearing? — She's wearing a blue dress.", tr: { ru: "Во что одета Анна? — На ней синее платье.", uz: "Anna nima kiygan? — U ko‘k ko‘ylak kiygan." }, hl: "What is Anna wearing" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "do", ipa: "/duː/", pos: "verb", def: { en: "perform an action; What are you doing? = What action now?", ru: "выполнять действие; What are you doing? — что ты делаешь сейчас?", uz: "biror ishni bajarmoq; What are you doing? — hozir nima qilyapsan?" }, tr: { ru: "делать", uz: "qilmoq" }, ex: "What is your brother doing?", exTr: { ru: "Что делает твой брат?", uz: "Ukang nima qilyapti?" } },
          { w: "go", ipa: "/ɡəʊ/", pos: "verb", def: { en: "move to another place", ru: "перемещаться в другое место", uz: "boshqa joyga bormoq" }, tr: { ru: "идти, ехать", uz: "bormoq" }, ex: "Where are you going?", exTr: { ru: "Куда ты идёшь?", uz: "Qayerga ketyapsan?" } },
          { w: "talk", ipa: "/tɔːk/", pos: "verb", def: { en: "say things to another person", ru: "говорить с другим человеком", uz: "boshqa odam bilan gaplashmoq" }, tr: { ru: "разговаривать", uz: "gaplashmoq" }, ex: "Who is she talking to?", exTr: { ru: "С кем она разговаривает?", uz: "U kim bilan gaplashyapti?" } },
          { w: "wear", ipa: "/weə/", pos: "verb", def: { en: "have clothes on your body", ru: "быть одетым во что-то", uz: "kiyim kiyib yurmoq" }, tr: { ru: "носить, быть одетым", uz: "kiymoq" }, ex: "He's wearing a black jacket.", exTr: { ru: "На нём чёрная куртка.", uz: "U qora kurtka kiygan." } },
          { w: "study", ipa: "/ˈstʌd.i/", pos: "verb", def: { en: "learn a subject", ru: "изучать предмет", uz: "biror fanni o‘rganmoq" }, tr: { ru: "учиться, заниматься", uz: "o‘qimoq, o‘rganmoq" }, ex: "I'm studying for my English test.", exTr: { ru: "Я готовлюсь к тесту по английскому.", uz: "Ingliz tili testiga tayyorlanyapman." } },
          { w: "laugh", ipa: "/lɑːf/", pos: "verb", def: { en: "make a happy sound when something is funny", ru: "издавать весёлые звуки, когда смешно", uz: "kulgili narsadan quvonch bilan ovoz chiqarmoq" }, tr: { ru: "смеяться", uz: "kulmoq" }, ex: "Why are you laughing?", exTr: { ru: "Почему ты смеёшься?", uz: "Nega kulyapsan?" } },
          { w: "cry", ipa: "/kraɪ/", pos: "verb", def: { en: "have tears in your eyes because you are sad or hurt", ru: "плакать от грусти или боли", uz: "xafa bo‘lib yoki og‘riqdan yig‘lamoq" }, tr: { ru: "плакать", uz: "yig‘lamoq" }, ex: "The little boy is crying.", exTr: { ru: "Маленький мальчик плачет.", uz: "Kichkina bola yig‘layapti." } },
          { w: "drive", ipa: "/draɪv/", pos: "verb", def: { en: "control a car; -ing form: driving", ru: "управлять машиной; форма -ing: driving", uz: "mashina boshqarmoq; -ing shakli: driving" }, tr: { ru: "водить машину", uz: "mashina haydamoq" }, ex: "Is your dad driving to work?", exTr: { ru: "Твой папа едет на работу на машине?", uz: "Dadang ishga mashinada ketyaptimi?" } },
          { w: "come", ipa: "/kʌm/", pos: "verb", def: { en: "move towards the speaker; -ing form: coming", ru: "двигаться к говорящему; форма -ing: coming", uz: "gapiruvchi tomonga kelmoq; -ing shakli: coming" }, tr: { ru: "приходить, идти сюда", uz: "kelmoq" }, ex: "Wait for me! I'm coming!", exTr: { ru: "Подожди меня! Я иду!", uz: "Meni kut! Kelyapman!" } },
          { w: "leave", ipa: "/liːv/", pos: "verb", def: { en: "go away from a place", ru: "уходить откуда-то", uz: "biror joydan ketmoq" }, tr: { ru: "уходить, уезжать", uz: "ketmoq" }, ex: "I'm leaving now. See you!", exTr: { ru: "Я ухожу. Увидимся!", uz: "Men hozir ketyapman. Ko‘rishguncha!" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "Hi, Anna! What are you doing?", tr: { ru: "Привет, Анна! Что делаешь?", uz: "Salom, Anna! Nima qilyapsan?" } },
          { who: "Anna", voice: "f2", text: "Nothing much. I'm watching TV. Why?", tr: { ru: "Ничего особенного. Смотрю телевизор. А что?", uz: "Hech narsa. Televizor ko‘ryapman. Nima edi?" } },
          { who: "Olga", voice: "f", text: "Madina and I are sitting in the café. We're waiting for you!", tr: { ru: "Мы с Мадиной сидим в кафе. Мы тебя ждём!", uz: "Madina ikkimiz kafeda o‘tiribmiz. Seni kutyapmiz!" } },
          { who: "Anna", voice: "f2", text: "Oh no, I'm so sorry! Is it raining there?", tr: { ru: "Ой, прости, пожалуйста! А там идёт дождь?", uz: "Voy, kechir! U yerda yomg‘ir yog‘yaptimi?" } },
          { who: "Olga", voice: "f", text: "No, it isn't. The sun is shining.", tr: { ru: "Нет. Светит солнце.", uz: "Yo‘q. Quyosh charaqlab turibdi." } },
          { who: "Anna", voice: "f2", text: "OK, I'm leaving the house now!", tr: { ru: "Хорошо, я уже выхожу из дома!", uz: "Xo‘p, hozir uydan chiqyapman!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I don't watching TV now.", right: "I'm not watching TV now.",
            why: { en: "The Present Continuous makes negatives with am/is/are + not, not with don't.", ru: "В Present Continuous отрицание строится с am/is/are + not, а не с don't.", uz: "Present Continuous da inkor don't bilan emas, am/is/are + not bilan tuziladi." },
          },
          {
            wrong: "You are working now?", right: "Are you working now?",
            why: { en: "In Russian and Uzbek, intonation alone makes a question. In English, put are before you.", ru: "В русском вопрос можно задать одной интонацией. В английском are ставится перед you.", uz: "O‘zbek tilida savol -mi qo‘shimchasi bilan tuziladi. Ingliz tilida are you dan oldin qo‘yiladi." },
          },
          {
            wrong: "Yes, I'm.", right: "Yes, I am.",
            why: { en: "A short YES answer is never shortened: Yes, I am. / Yes, she is.", ru: "Краткий положительный ответ не сокращают: Yes, I am. / Yes, she is.", uz: "Qisqa YES javobi hech qachon qisqartirilmaydi: Yes, I am. / Yes, she is." },
          },
          {
            wrong: "What you are doing?", right: "What are you doing?",
            why: { en: "After the question word: am/is/are, then the subject.", ru: "После вопросительного слова сначала am/is/are, потом подлежащее.", uz: "So‘roq so‘zidan keyin avval am/is/are, keyin ega keladi." },
          },
          {
            wrong: "Is he play football?", right: "Is he playing football?",
            why: { en: "Questions also need the -ing form.", ru: "В вопросе глагол тоже нужен с -ing.", uz: "Savolda ham fe’l -ing shaklida bo‘ladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-q-e1", kind: "mc", instr: CHOOSE,
          prompt: "___ you listening to me?",
          options: ["Do", "Are", "Is"], answer: 1,
          wrong: {
            0: { en: "Do is for the Present Simple. With -ing, use am/is/are.", ru: "Do — для Present Simple. С -ing нужно am/is/are.", uz: "Do — Present Simple uchun. -ing bilan am/is/are kerak." },
            2: { en: "you goes with are.", ru: "С you — are.", uz: "you bilan are ishlatiladi." },
          },
          hint: { en: "you + ? + -ing.", ru: "you + ? + -ing.", uz: "you + ? + -ing." },
          why: { en: "Are you listening? — are with you, before the subject.", ru: "Are you listening? — are с you, перед подлежащим.", uz: "Are you listening? — you bilan are, egadan oldin." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-q-e2", kind: "fill",
          instr: { en: "Complete the sentence with the negative form.", ru: "Дополните предложение отрицательной формой.", uz: "Gapni inkor shakl bilan to‘ldiring." },
          prompt: "No, I ___ watching TV. I'm reading a magazine.",
          answer: ["am not", "'m not"],
          tr: { ru: "Нет, я не смотрю телевизор. Я читаю журнал.", uz: "Yo‘q, men televizor ko‘rmayapman. Jurnal o‘qiyapman." },
          hint: { en: "I + am + not.", ru: "I + am + not.", uz: "I + am + not." },
          why: { en: "With I: I am not (I'm not) watching. There is no short form “amn't”.", ru: "С I: I am not (I'm not) watching. Краткой формы «amn't» нет.", uz: "I bilan: I am not (I'm not) watching. “amn't” degan qisqa shakl yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-q-e3", kind: "fill",
          instr: { en: "Complete the sentence with the negative form.", ru: "Дополните предложение отрицательной формой.", uz: "Gapni inkor shakl bilan to‘ldiring." },
          prompt: "Dilnoza ___ sleeping. She's doing her homework.",
          answer: ["isn't", "is not"],
          tr: { ru: "Дильноза не спит. Она делает уроки.", uz: "Dilnoza uxlamayapti. U uy vazifasini qilyapti." },
          hint: { en: "Dilnoza = she.", ru: "Dilnoza = she.", uz: "Dilnoza = she." },
          why: { en: "she → is not / isn't: Dilnoza isn't sleeping.", ru: "she → is not / isn't: Dilnoza isn't sleeping.", uz: "she → is not / isn't: Dilnoza isn't sleeping." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-q-e4", kind: "fill",
          instr: { en: "Complete the sentence with the negative form.", ru: "Дополните предложение отрицательной формой.", uz: "Gapni inkor shakl bilan to‘ldiring." },
          prompt: "The students ___ talking. They're writing a test.",
          answer: ["aren't", "are not"],
          tr: { ru: "Студенты не разговаривают. Они пишут тест.", uz: "Talabalar gaplashmayapti. Ular test yozyapti." },
          hint: { en: "The students = they.", ru: "The students = they.", uz: "The students = they." },
          why: { en: "they → are not / aren't.", ru: "they → are not / aren't.", uz: "they → are not / aren't." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-q-e5", kind: "mc",
          instr: { en: "Choose the correct short answer.", ru: "Выберите правильный краткий ответ.", uz: "To‘g‘ri qisqa javobni tanlang." },
          prompt: "Is your brother working today? — Yes, ___.",
          options: ["he is", "he's", "he does"], answer: 0,
          wrong: {
            1: { en: "Don't shorten a YES short answer.", ru: "Положительный краткий ответ не сокращают.", uz: "YES qisqa javobi qisqartirilmaydi." },
            2: { en: "The question uses is, so the answer uses is.", ru: "В вопросе is — значит, и в ответе is.", uz: "Savolda is bor — javobda ham is bo‘ladi." },
          },
          hint: { en: "Repeat the verb from the question.", ru: "Повторите глагол из вопроса.", uz: "Savoldagi fe’lni takrorlang." },
          why: { en: "Is he…? — Yes, he is.", ru: "Is he…? — Yes, he is.", uz: "Is he…? — Yes, he is." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-q-e6", kind: "match",
          instr: { en: "Match the question with what it asks about.", ru: "Соедините вопрос с тем, о чём он спрашивает.", uz: "Savolni nima haqida so‘rashi bilan moslang." },
          pairs: [
            { en: "What are you doing?", m: { en: "an action", ru: "действие", uz: "harakat" } },
            { en: "Where are you going?", m: { en: "a place", ru: "место", uz: "joy" } },
            { en: "Who are you talking to?", m: { en: "a person", ru: "человек", uz: "odam" } },
            { en: "Why are you laughing?", m: { en: "a reason", ru: "причина", uz: "sabab" } },
          ],
          hint: { en: "What = что / nima, Where = где / qayer, Who = кто / kim, Why = почему / nega.", ru: "What — что, Where — где/куда, Who — кто, Why — почему.", uz: "What — nima, Where — qayer, Who — kim, Why — nega." },
          why: { en: "The question word tells you what kind of answer you need.", ru: "Вопросительное слово подсказывает, какой нужен ответ.", uz: "So‘roq so‘zi qanday javob kerakligini ko‘rsatadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-q-e7", kind: "order", instr: ORDER_Q,
          words: ["What", "is", "your", "sister", "doing"],
          tr: { ru: "Что делает твоя сестра?", uz: "Opang nima qilyapti?" },
          hint: { en: "Question word + is + subject + -ing.", ru: "Вопросительное слово + is + подлежащее + -ing.", uz: "So‘roq so‘zi + is + ega + -ing." },
          why: { en: "What is your sister doing?", ru: "What is your sister doing? — Что делает твоя сестра?", uz: "What is your sister doing? — Opang nima qilyapti?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-q-e8", kind: "order", instr: ORDER_Q,
          words: ["Where", "are", "they", "going"], extra: ["do"],
          tr: { ru: "Куда они идут?", uz: "Ular qayerga ketyapti?" },
          hint: { en: "One word is extra: no do with -ing.", ru: "Одно слово лишнее: do с -ing не нужен.", uz: "Bitta so‘z ortiqcha: -ing bilan do kerak emas." },
          why: { en: "Where are they going? “do” is extra.", ru: "Where are they going? do лишнее.", uz: "Where are they going? “do” ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-q-e9", kind: "order", instr: ORDER_Q,
          words: ["Is", "Aziz", "wearing", "a", "new", "jacket"],
          tr: { ru: "На Азизе новая куртка?", uz: "Aziz yangi kurtka kiyganmi?" },
          hint: { en: "Is + subject + -ing?", ru: "Is + подлежащее + -ing?", uz: "Is + ega + -ing?" },
          why: { en: "Is Aziz wearing a new jacket? — is comes first in a yes/no question.", ru: "Is Aziz wearing a new jacket? — в общем вопросе is стоит первым.", uz: "Is Aziz wearing a new jacket? — ha/yo‘q savolida is birinchi keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-q-e10", kind: "fix", instr: FIX,
          sentence: "Where is she go with that big bag?", at: 3, answer: ["going"],
          hint: { en: "After is we need the -ing form.", ru: "После is нужна форма -ing.", uz: "is dan keyin -ing shakli kerak." },
          why: { en: "Where is she going with that big bag?", ru: "Where is she going with that big bag? — Куда она идёт с такой большой сумкой?", uz: "Where is she going with that big bag? — U shu katta sumka bilan qayerga ketyapti?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-q-e11", kind: "fix", instr: FIX,
          sentence: "Are he talking to his teacher?", at: 0, answer: ["Is"],
          hint: { en: "Who is the subject?", ru: "Кто подлежащее?", uz: "Ega kim?" },
          why: { en: "he goes with is: Is he talking to his teacher?", ru: "С he — is: Is he talking to his teacher?", uz: "he bilan is: Is he talking to his teacher?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-q-e12", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which questions are correct?",
          options: ["Are you working now?", "Do you working now?", "What is Timur reading?", "Where you are going?", "Is your mum cooking?"], answer: [0, 2, 4],
          hint: { en: "am/is/are comes before the subject.", ru: "am/is/are стоит перед подлежащим.", uz: "am/is/are egadan oldin keladi." },
          why: {
            en: "“Do you working” uses do instead of are. “Where you are going” has the wrong word order. The others are correct.",
            ru: "В «Do you working» стоит do вместо are. В «Where you are going» неправильный порядок слов. Остальные правильные.",
            uz: "“Do you working” da are o‘rniga do turibdi. “Where you are going” da so‘z tartibi noto‘g‘ri. Qolganlari to‘g‘ri.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-q-e13", kind: "listen", instr: LISTEN,
          say: "Hi, Aziz! Are you at home? — No, I'm not. I'm at the stadium. I'm watching the football with Timur.",
          prompt: "Where is Aziz?",
          options: ["At home", "At the stadium", "At school"], answer: 1,
          wrong: {
            0: { en: "He says: No, I'm not — he isn't at home.", ru: "Он говорит: No, I'm not — его нет дома.", uz: "U aytadi: No, I'm not — u uyda emas." },
          },
          hint: { en: "Listen to the short answer and the next sentence.", ru: "Слушайте краткий ответ и следующее предложение.", uz: "Qisqa javobga va keyingi gapga quloq soling." },
          why: { en: "No, I'm not. I'm at the stadium.", ru: "No, I'm not. I'm at the stadium. — Нет. Я на стадионе.", uz: "No, I'm not. I'm at the stadium. — Yo‘q. Men stadiondaman." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-q-e14", kind: "listen", instr: LISTEN,
          say: "Is Madina sleeping? — No, she isn't. She's reading in her room.",
          prompt: "What is Madina doing?",
          options: ["She's sleeping.", "She's reading.", "She's cleaning her room."], answer: 1,
          wrong: {
            0: { en: "The answer is No, she isn't.", ru: "Ответ: No, she isn't — нет.", uz: "Javob: No, she isn't — yo‘q." },
            2: { en: "She is in her room, but she isn't cleaning it.", ru: "Она в своей комнате, но не убирает её.", uz: "U xonasida, lekin uni yig‘ishtirmayapti." },
          },
          hint: { en: "Listen after “No, she isn't”.", ru: "Слушайте после «No, she isn't».", uz: "“No, she isn't” dan keyin quloq soling." },
          why: { en: "She's reading in her room.", ru: "She's reading in her room — она читает в своей комнате.", uz: "She's reading in her room — u xonasida kitob o‘qiyapti." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-q-e15", kind: "dict", instr: DICT,
          say: "What are you doing at the moment?",
          answer: ["What are you doing at the moment?", "What're you doing at the moment?"],
          hint: { en: "Seven words. A question with What.", ru: "Семь слов. Вопрос с What.", uz: "Yettita so‘z. What bilan savol." },
          why: { en: "What are you doing at the moment? — question word + are + you + -ing.", ru: "What are you doing at the moment? — вопросительное слово + are + you + -ing.", uz: "What are you doing at the moment? — so‘roq so‘zi + are + you + -ing." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-pcont-q-e16", kind: "mc", instr: CHOOSE,
          prompt: "Why ___ the children laughing?",
          options: ["is", "are", "do"], answer: 1,
          wrong: {
            0: { en: "children is plural — use are.", ru: "children — множественное число, нужно are.", uz: "children — ko‘plik, are kerak." },
            2: { en: "No do with -ing verbs.", ru: "С глаголом на -ing do не используется.", uz: "-ing fe’l bilan do ishlatilmaydi." },
          },
          hint: { en: "children = they.", ru: "children = they.", uz: "children = they." },
          why: { en: "Why are the children laughing?", ru: "Why are the children laughing? — Почему дети смеются?", uz: "Why are the children laughing? — Bolalar nega kulyapti?" },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Read Kamola's part aloud. Answer Sara's questions with short answers and full sentences.",
          ru: "Прочитайте вслух реплики Камолы. Отвечайте на вопросы Сары краткими ответами и полными предложениями.",
          uz: "Kamolaning so‘zlarini ovoz chiqarib o‘qing. Saraning savollariga qisqa javob va to‘liq gaplar bilan javob bering.",
        },
        lines: [
          { who: "Sara", voice: "f2", text: "Hi, Kamola! Are you busy?", tr: { ru: "Привет, Камола! Ты занята?", uz: "Salom, Kamola! Bandmisan?" } },
          { who: "Kamola", voice: "f", text: "Yes, I am. I'm cleaning my room.", tr: { ru: "Да. Я убираю свою комнату.", uz: "Ha. Xonamni yig‘ishtiryapman." } },
          { who: "Sara", voice: "f2", text: "Is your brother helping you?", tr: { ru: "Брат тебе помогает?", uz: "Ukang senga yordam beryaptimi?" } },
          { who: "Kamola", voice: "f", text: "No, he isn't. He's playing games on his phone!", tr: { ru: "Нет. Он играет в игры на телефоне!", uz: "Yo‘q. U telefonida o‘yin o‘ynayapti!" } },
          { who: "Sara", voice: "f2", text: "And where is your mum? Is she working?", tr: { ru: "А где твоя мама? Она работает?", uz: "Onang-chi, qayerda? Ishlayaptimi?" } },
          { who: "Kamola", voice: "f", text: "No, she isn't. She's sitting in the garden with my aunt.", tr: { ru: "Нет. Она сидит в саду с моей тётей.", uz: "Yo‘q. U xolam bilan bog‘da o‘tiribdi." } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Your friend sends you a message: “What are you doing?” Write a reply. Say what you are doing and what you are NOT doing, then ask your friend two questions.",
          ru: "Друг пишет вам: «What are you doing?» Напишите ответ. Расскажите, что вы делаете и чего НЕ делаете, а затем задайте другу два вопроса.",
          uz: "Do‘stingiz sizga xabar yozdi: “What are you doing?” Javob yozing. Nima qilayotganingizni va nima qilMAYotganingizni ayting, keyin do‘stingizga ikkita savol bering.",
        },
        tips: [
          { en: "Negative: I'm not / isn't / aren't + -ing.", ru: "Отрицание: I'm not / isn't / aren't + -ing.", uz: "Inkor: I'm not / isn't / aren't + -ing." },
          { en: "Questions: Are you…? What are you…? Where are you…?", ru: "Вопросы: Are you…? What are you…? Where are you…?", uz: "Savollar: Are you…? What are you…? Where are you…?" },
        ],
        model: "Hi! I'm at home. I'm not doing my homework, I'm watching a film with my sister. My parents aren't here. They're visiting my grandmother. What about you? Are you studying? What are you watching tonight?",
        modelTr: {
          ru: "Привет! Я дома. Я не делаю уроки, я смотрю фильм с сестрой. Родителей нет дома. Они навещают бабушку. А ты? Ты занимаешься? Что ты смотришь сегодня вечером?",
          uz: "Salom! Uydaman. Uy vazifamni qilmayapman, opam bilan film ko‘ryapman. Ota-onam uyda yo‘q. Ular buvimnikiga borishgan. Sen-chi? Dars qilyapsanmi? Bugun kechqurun nima ko‘ryapsan?",
        },
      },
    ],
    quiz: [
      {
        id: "a1-pcont-q-q1", kind: "mc", instr: CHOOSE,
        prompt: "___ Timur and Aziz playing chess?",
        options: ["Is", "Are", "Do"], answer: 1,
        hint: { en: "Two people = they.", ru: "Два человека = they.", uz: "Ikki kishi = they." },
        why: { en: "Are Timur and Aziz playing chess?", ru: "Are Timur and Aziz playing chess? — два человека, поэтому are.", uz: "Are Timur and Aziz playing chess? — ikki kishi, shuning uchun are." },
      },
      {
        id: "a1-pcont-q-q2", kind: "fill",
        instr: { en: "Complete the sentence with the negative form.", ru: "Дополните предложение отрицательной формой.", uz: "Gapni inkor shakl bilan to‘ldiring." },
        prompt: "Mum ___ working today. She's at home.",
        answer: ["isn't", "is not"],
        tr: { ru: "Мама сегодня не работает. Она дома.", uz: "Onam bugun ishlamayapti. U uyda." },
        hint: { en: "Mum = she.", ru: "Mum = she.", uz: "Mum = she." },
        why: { en: "she → isn't / is not + -ing.", ru: "she → isn't / is not + -ing.", uz: "she → isn't / is not + -ing." },
      },
      {
        id: "a1-pcont-q-q3", kind: "mc",
        instr: { en: "Choose the correct short answer.", ru: "Выберите правильный краткий ответ.", uz: "To‘g‘ri qisqa javobni tanlang." },
        prompt: "Are you listening? — Yes, ___.",
        options: ["I am", "I'm", "I do"], answer: 0,
        hint: { en: "A YES short answer is not shortened.", ru: "Положительный краткий ответ не сокращают.", uz: "YES qisqa javobi qisqartirilmaydi." },
        why: { en: "Are you…? — Yes, I am.", ru: "Are you…? — Yes, I am.", uz: "Are you…? — Yes, I am." },
      },
      {
        id: "a1-pcont-q-q4", kind: "order", instr: ORDER_Q,
        words: ["Where", "is", "your", "father", "going"],
        tr: { ru: "Куда идёт твой папа?", uz: "Otang qayerga ketyapti?" },
        hint: { en: "Where + is + subject + -ing?", ru: "Where + is + подлежащее + -ing?", uz: "Where + is + ega + -ing?" },
        why: { en: "Where is your father going?", ru: "Where is your father going? — Куда идёт твой папа?", uz: "Where is your father going? — Otang qayerga ketyapti?" },
      },
      {
        id: "a1-pcont-q-q5", kind: "fix", instr: FIX,
        sentence: "What are you do in the kitchen?", at: 3, answer: ["doing"],
        hint: { en: "are + verb-ing.", ru: "are + глагол-ing.", uz: "are + fe’l-ing." },
        why: { en: "What are you doing in the kitchen?", ru: "What are you doing in the kitchen? — Что ты делаешь на кухне?", uz: "What are you doing in the kitchen? — Oshxonada nima qilyapsan?" },
      },
    ],
  },
  // @@MORE@@
];
