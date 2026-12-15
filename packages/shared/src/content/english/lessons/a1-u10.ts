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
  {
    id: "a1-ps-vs-pcont", level: "a1", unit: "a1-u10", title: "Present Simple or Continuous?",
    mins: 20, skills: ["grammar", "reading", "writing"],
    goal: {
      en: "You will be able to choose between the Present Simple (habits, facts) and the Present Continuous (now), and use verbs like know, want and like correctly.",
      ru: "Вы сможете выбирать между Present Simple (привычки, факты) и Present Continuous (сейчас) и правильно употреблять глаголы know, want, like и другие.",
      uz: "Siz Present Simple (odatlar, faktlar) va Present Continuous (hozir) orasida to‘g‘ri tanlay olasiz hamda know, want, like kabi fe’llarni to‘g‘ri ishlata olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Every day or right now?", ru: "Каждый день или прямо сейчас?", uz: "Har kuni yoki aynan hozir?" },
        body: {
          en: "The Present Simple is for habits, routines and facts: things that happen again and again, or are always true. The Present Continuous is for actions happening now, at this moment. In Russian and Uzbek one form can mean both (я работаю, ishlayman / ishlayapman), so look at the time words to choose.",
          ru: "Present Simple — для привычек, распорядка и фактов: того, что повторяется или верно всегда. Present Continuous — для действий, которые происходят сейчас, в этот момент. В русском одна форма «я работаю» может значить и то и другое, поэтому смотрите на слова времени.",
          uz: "Present Simple — odatlar, kun tartibi va faktlar uchun: qayta-qayta bo‘ladigan yoki doim to‘g‘ri bo‘lgan narsalar. Present Continuous — hozir, shu daqiqada bo‘layotgan ish-harakat uchun. O‘zbek tilida “ishlayman” va “ishlayapman” farq qiladi — ingliz tilida ham shunday: vaqt so‘zlariga qarab tanlang.",
        },
        rules: [
          { en: "Present Simple: every day, usually, always, often, never, on Mondays. — I walk to school every day.", ru: "Present Simple: every day, usually, always, often, never, on Mondays. — I walk to school every day.", uz: "Present Simple: every day, usually, always, often, never, on Mondays. — I walk to school every day." },
          { en: "Present Continuous: now, right now, at the moment, today, Look!, Listen! — Today I'm taking a taxi.", ru: "Present Continuous: now, right now, at the moment, today, Look!, Listen! — Today I'm taking a taxi.", uz: "Present Continuous: now, right now, at the moment, today, Look!, Listen! — Today I'm taking a taxi." },
          { en: "Facts are Present Simple: Water boils at 100 degrees. My father works in a bank.", ru: "Факты — в Present Simple: Water boils at 100 degrees. My father works in a bank.", uz: "Faktlar Present Simple da: Water boils at 100 degrees. My father works in a bank." },
        ],
        pattern: "habit / fact → I work · now → I'm working",
      },
      {
        t: "explain",
        head: { en: "Verbs that don't like -ing", ru: "Глаголы, которые «не любят» -ing", uz: "-ing ni “yoqtirmaydigan” fe’llar" },
        body: {
          en: "Some verbs are not actions. They describe what we think, feel or have: know, understand, want, need, like, love, hate, remember, have (= own). We use them in the Present Simple, even when we mean now. Say “I know”, never “I am knowing”.",
          ru: "Некоторые глаголы обозначают не действие, а состояние: то, что мы думаем, чувствуем или имеем: know, understand, want, need, like, love, hate, remember, have (= иметь). Их используют в Present Simple, даже когда речь идёт о «сейчас». Говорите «I know», а не «I am knowing».",
          uz: "Ba’zi fe’llar harakatni emas, holatni bildiradi: o‘ylash, his qilish yoki egalik: know, understand, want, need, like, love, hate, remember, have (= ega bo‘lmoq). Ular “hozir” ma’nosida ham Present Simple da ishlatiladi. “I know” deng, “I am knowing” emas.",
        },
        rules: [
          { en: "I know the answer. (NOT I am knowing.) · I don't understand. (NOT I am not understanding.)", ru: "I know the answer. (НЕ I am knowing.) · I don't understand. (НЕ I am not understanding.)", uz: "I know the answer. (I am knowing — XATO.) · I don't understand. (I am not understanding — XATO.)" },
          { en: "have = own → Present Simple: She has a cat. (NOT She is having a cat.)", ru: "have = иметь → Present Simple: She has a cat. (НЕ She is having a cat.)", uz: "have = ega bo‘lmoq → Present Simple: She has a cat. (She is having a cat — XATO.)" },
          { en: "have = eat / do → -ing is OK: We're having lunch. He's having a shower.", ru: "have = есть / делать → -ing возможно: We're having lunch. He's having a shower.", uz: "have = yemoq / qilmoq → -ing mumkin: We're having lunch. He's having a shower." },
        ],
        pattern: "know · understand · want · need · like · love · have (own) → no -ing",
      },
      {
        t: "examples",
        items: [
          { en: "My father works in a bank.", tr: { ru: "Мой папа работает в банке.", uz: "Dadam bankda ishlaydi." }, hl: "works" },
          { en: "Today he is working at home.", tr: { ru: "Сегодня он работает дома.", uz: "Bugun u uyda ishlayapti." }, hl: "is working" },
          {
            en: "We usually walk to school, but today we're taking a taxi.", tr: { ru: "Обычно мы ходим в школу пешком, но сегодня едем на такси.", uz: "Odatda maktabga piyoda boramiz, lekin bugun taksida ketyapmiz." }, hl: "we're taking",
            note: { en: "usually → habit (Simple); today → now (Continuous).", ru: "usually → привычка (Simple); today → сейчас (Continuous).", uz: "usually → odat (Simple); today → hozir (Continuous)." },
          },
          { en: "Sara plays tennis every Saturday.", tr: { ru: "Сара играет в теннис каждую субботу.", uz: "Sara har shanba tennis o‘ynaydi." }, hl: "plays tennis every Saturday" },
          { en: "Look! Sara is playing tennis now.", tr: { ru: "Смотри! Сара сейчас играет в теннис.", uz: "Qara! Sara hozir tennis o‘ynayapti." }, hl: "is playing" },
          {
            en: "I know your brother.", tr: { ru: "Я знаю твоего брата.", uz: "Men akangni taniyman." }, hl: "know",
            note: { en: "know is a state verb: no -ing.", ru: "know — глагол состояния: без -ing.", uz: "know — holat fe’li: -ing olmaydi." },
          },
          { en: "Do you understand the question?", tr: { ru: "Ты понимаешь вопрос?", uz: "Savolni tushunyapsanmi?" }, hl: "understand" },
          { en: "I want a cup of tea, please.", tr: { ru: "Я хочу чашку чая, пожалуйста.", uz: "Bir piyola choy istayman, iltimos." }, hl: "want" },
          { en: "Aziz has a new phone.", tr: { ru: "У Азиза новый телефон.", uz: "Azizda yangi telefon bor." }, hl: "has a new phone" },
          {
            en: "We're having breakfast at the moment.", tr: { ru: "Мы сейчас завтракаем.", uz: "Biz ayni paytda nonushta qilyapmiz." }, hl: "having breakfast",
            note: { en: "have breakfast = eat, an action, so -ing is fine.", ru: "have breakfast = есть, это действие, поэтому -ing возможно.", uz: "have breakfast = yemoq, bu harakat, shuning uchun -ing mumkin." },
          },
          { en: "I like this song. Listen!", tr: { ru: "Мне нравится эта песня. Послушай!", uz: "Bu qo‘shiq menga yoqadi. Eshit!" }, hl: "like" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "every day", ipa: "/ˌev.ri ˈdeɪ/", pos: "phrase", def: { en: "on all days, again and again", ru: "во все дни, снова и снова", uz: "barcha kunlarda, qayta-qayta" }, tr: { ru: "каждый день", uz: "har kuni" }, ex: "I drink milk every day.", exTr: { ru: "Я пью молоко каждый день.", uz: "Men har kuni sut ichaman." } },
          { w: "usually", ipa: "/ˈjuː.ʒu.ə.li/", pos: "adverb", def: { en: "most of the time", ru: "в большинстве случаев", uz: "ko‘pincha" }, tr: { ru: "обычно", uz: "odatda" }, ex: "She usually gets up at seven.", exTr: { ru: "Она обычно встаёт в семь.", uz: "U odatda yettida turadi." } },
          { w: "today", ipa: "/təˈdeɪ/", pos: "adverb", def: { en: "on this day", ru: "в этот день", uz: "shu kuni" }, tr: { ru: "сегодня", uz: "bugun" }, ex: "Today I'm wearing my new shoes.", exTr: { ru: "Сегодня я в новых туфлях.", uz: "Bugun yangi tuflimni kiyganman." } },
          { w: "know", ipa: "/nəʊ/", pos: "verb", def: { en: "have information in your head; the k is silent", ru: "иметь информацию в голове; k не читается", uz: "boshda ma’lumot bo‘lmoq; k o‘qilmaydi" }, tr: { ru: "знать", uz: "bilmoq" }, ex: "I know her name.", exTr: { ru: "Я знаю, как её зовут.", uz: "Men uning ismini bilaman." } },
          { w: "understand", ipa: "/ˌʌn.dəˈstænd/", pos: "verb", def: { en: "know what something means", ru: "знать, что что-то значит", uz: "nimaning ma’nosini bilmoq" }, tr: { ru: "понимать", uz: "tushunmoq" }, ex: "Sorry, I don't understand.", exTr: { ru: "Извините, я не понимаю.", uz: "Kechirasiz, tushunmayapman." } },
          { w: "want", ipa: "/wɒnt/", pos: "verb", def: { en: "wish to have or do something", ru: "желать что-то иметь или сделать", uz: "biror narsaga ega bo‘lish yoki qilishni istamoq" }, tr: { ru: "хотеть", uz: "xohlamoq" }, ex: "He wants a new bike.", exTr: { ru: "Он хочет новый велосипед.", uz: "U yangi velosiped xohlaydi." } },
          { w: "need", ipa: "/niːd/", pos: "verb", def: { en: "must have something", ru: "обязательно должен иметь что-то", uz: "biror narsa albatta kerak bo‘lmoq" }, tr: { ru: "нуждаться", uz: "kerak bo‘lmoq" }, ex: "I need a pen.", exTr: { ru: "Мне нужна ручка.", uz: "Menga ruchka kerak." } },
          { w: "like", ipa: "/laɪk/", pos: "verb", def: { en: "think something is nice", ru: "считать что-то приятным", uz: "biror narsani yoqimli deb bilmoq" }, tr: { ru: "нравиться", uz: "yoqtirmoq" }, ex: "Do you like pizza?", exTr: { ru: "Ты любишь пиццу?", uz: "Pitsani yoqtirasanmi?" } },
          { w: "love", ipa: "/lʌv/", pos: "verb", def: { en: "like very, very much", ru: "очень-очень нравиться", uz: "juda-juda yoqtirmoq" }, tr: { ru: "любить", uz: "sevmoq" }, ex: "My grandmother loves flowers.", exTr: { ru: "Моя бабушка любит цветы.", uz: "Buvim gullarni yaxshi ko‘radi." } },
          { w: "have", ipa: "/hæv/", pos: "verb", def: { en: "own something (no -ing); also eat or do: have lunch", ru: "иметь, владеть (без -ing); также есть/делать: have lunch", uz: "ega bo‘lmoq (-ing siz); yemoq/qilmoq ma’nosida ham: have lunch" }, tr: { ru: "иметь", uz: "ega bo‘lmoq" }, ex: "We have two cats.", exTr: { ru: "У нас две кошки.", uz: "Bizda ikkita mushuk bor." } },
          { w: "remember", ipa: "/rɪˈmem.bə/", pos: "verb", def: { en: "keep something in your mind", ru: "хранить что-то в памяти", uz: "biror narsani yodda saqlamoq" }, tr: { ru: "помнить", uz: "eslamoq" }, ex: "Do you remember my phone number?", exTr: { ru: "Ты помнишь мой номер телефона?", uz: "Telefon raqamimni eslaysanmi?" } },
        ],
      },
      {
        t: "reading", title: "Timur's Saturday",
        text: "Timur is a student in Samarkand. Every day he gets up at seven and goes to university by bus. He usually has lunch with his friends. But today is Saturday, and Timur isn't at university. At the moment he is sitting in a café with his sister Madina. They are drinking tea and eating somsa. Madina is talking about her new job. She works in a hotel and she likes it very much. Timur doesn't know much about hotels, but he wants to see her work. Now it is raining outside, so they are staying in the café. Timur is happy. He loves rainy Saturdays!",
        tr: {
          ru: "Тимур — студент в Самарканде. Каждый день он встаёт в семь и едет в университет на автобусе. Обычно он обедает с друзьями. Но сегодня суббота, и Тимур не в университете. Сейчас он сидит в кафе со своей сестрой Мадиной. Они пьют чай и едят самсу. Мадина рассказывает о своей новой работе. Она работает в гостинице, и ей это очень нравится. Тимур мало знает о гостиницах, но он хочет посмотреть на её работу. Сейчас на улице идёт дождь, поэтому они остаются в кафе. Тимур счастлив. Он любит дождливые субботы!",
          uz: "Temur Samarqanddagi talaba. U har kuni yettida turadi va universitetga avtobusda boradi. Odatda do‘stlari bilan tushlik qiladi. Lekin bugun shanba, Temur universitetda emas. Hozir u singlisi Madina bilan kafeda o‘tiribdi. Ular choy ichib, somsa yeyishyapti. Madina yangi ishi haqida gapiryapti. U mehmonxonada ishlaydi va bu ish unga juda yoqadi. Temur mehmonxonalar haqida ko‘p narsa bilmaydi, lekin uning ishini ko‘rishni xohlaydi. Hozir tashqarida yomg‘ir yog‘yapti, shuning uchun ular kafeda qolishyapti. Temur xursand. U yomg‘irli shanbalarni yaxshi ko‘radi!",
        },
        note: { en: "Find the time words: every day and usually go with the Present Simple; today, at the moment and now go with the Present Continuous.", ru: "Найдите слова времени: every day и usually — с Present Simple; today, at the moment и now — с Present Continuous.", uz: "Vaqt so‘zlarini toping: every day va usually — Present Simple bilan; today, at the moment va now — Present Continuous bilan." },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I am knowing the answer.", right: "I know the answer.",
            why: { en: "know is a state verb: it is not used with -ing.", ru: "know — глагол состояния, с -ing не употребляется.", uz: "know — holat fe’li, -ing bilan ishlatilmaydi." },
          },
          {
            wrong: "I'm going to school every day.", right: "I go to school every day.",
            why: { en: "every day = a habit → Present Simple.", ru: "every day — привычка → Present Simple.", uz: "every day — odat → Present Simple." },
          },
          {
            wrong: "Look! Aziz runs to the bus.", right: "Look! Aziz is running to the bus.",
            why: { en: "Look! = it is happening now → Present Continuous.", ru: "Look! — действие происходит сейчас → Present Continuous.", uz: "Look! — ish-harakat hozir bo‘lyapti → Present Continuous." },
          },
          {
            wrong: "She is having a car.", right: "She has a car.",
            why: { en: "have meaning own takes no -ing.", ru: "have в значении «иметь» не употребляется с -ing.", uz: "“ega bo‘lmoq” ma’nosidagi have -ing olmaydi." },
          },
          {
            wrong: "I am not understanding you.", right: "I don't understand you.",
            why: { en: "understand is a state verb: use don't + understand.", ru: "understand — глагол состояния: нужно don't + understand.", uz: "understand — holat fe’li: don't + understand ishlatiladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-ps-vs-pcont-e1", kind: "mc", instr: CHOOSE,
          prompt: "I ___ to school every day.",
          options: ["walk", "am walking"], answer: 0,
          wrong: { 1: { en: "every day = a habit. Use the Present Simple.", ru: "every day — привычка. Нужен Present Simple.", uz: "every day — odat. Present Simple kerak." } },
          hint: { en: "Look at the time words: every day.", ru: "Посмотрите на слова времени: every day.", uz: "Vaqt so‘zlariga qarang: every day." },
          why: { en: "A habit → I walk to school every day.", ru: "Привычка → I walk to school every day.", uz: "Odat → I walk to school every day." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-ps-vs-pcont-e2", kind: "mc", instr: CHOOSE,
          prompt: "Shh! The baby ___.",
          options: ["sleeps", "is sleeping"], answer: 1,
          wrong: { 0: { en: "Shh! means right now. Use the Present Continuous.", ru: "Тсс! значит «прямо сейчас». Нужен Present Continuous.", uz: "Shh! — aynan hozir degani. Present Continuous kerak." } },
          hint: { en: "Is it a habit or happening now?", ru: "Это привычка или происходит сейчас?", uz: "Bu odatmi yoki hozir bo‘lyaptimi?" },
          why: { en: "Right now → The baby is sleeping.", ru: "Прямо сейчас → The baby is sleeping.", uz: "Aynan hozir → The baby is sleeping." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-ps-vs-pcont-e3", kind: "mc", instr: CHOOSE,
          prompt: "Ask Madina. She ___ the answer.",
          options: ["knows", "is knowing"], answer: 0,
          wrong: { 1: { en: "know is a state verb: no -ing.", ru: "know — глагол состояния: без -ing.", uz: "know — holat fe’li: -ing yo‘q." } },
          hint: { en: "Is know an action?", ru: "know — это действие?", uz: "know — harakatmi?" },
          why: { en: "know takes no -ing, even now: She knows the answer.", ru: "know не употребляется с -ing, даже «сейчас»: She knows the answer.", uz: "know hatto “hozir” ma’nosida ham -ing olmaydi: She knows the answer." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-ps-vs-pcont-e4", kind: "multi",
          instr: { en: "Choose all the correct answers.", ru: "Выберите все правильные ответы.", uz: "Barcha to‘g‘ri javoblarni tanlang." },
          prompt: "Which time words usually go with the Present Continuous?",
          options: ["now", "every day", "at the moment", "usually", "today", "on Sundays"], answer: [0, 2, 4],
          hint: { en: "Which words mean this moment, not again and again?", ru: "Какие слова значат «этот момент», а не «снова и снова»?", uz: "Qaysi so‘zlar “qayta-qayta” emas, “shu payt” ma’nosini beradi?" },
          why: { en: "now, at the moment, today → Continuous. every day, usually, on Sundays → habits → Simple.", ru: "now, at the moment, today → Continuous. every day, usually, on Sundays → привычки → Simple.", uz: "now, at the moment, today → Continuous. every day, usually, on Sundays → odatlar → Simple." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-ps-vs-pcont-e5", kind: "fill", instr: FILL_VERB,
          prompt: "My father usually ___ tea, but today he is drinking coffee. (drink)",
          answer: ["drinks"],
          tr: { ru: "Мой папа обычно пьёт чай, но сегодня он пьёт кофе.", uz: "Dadam odatda choy ichadi, lekin bugun kofe ichyapti." },
          hint: { en: "usually = habit; he → -s.", ru: "usually — привычка; he → -s.", uz: "usually — odat; he → -s." },
          why: { en: "Habit + he → drinks.", ru: "Привычка + he → drinks.", uz: "Odat + he → drinks." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-ps-vs-pcont-e6", kind: "fill", instr: FILL_VERB,
          prompt: "Look! Sara ___ a picture of our cat. (draw)",
          answer: ["is drawing", "'s drawing"],
          tr: { ru: "Смотри! Сара рисует нашу кошку.", uz: "Qara! Sara mushugimizning rasmini chizyapti." },
          hint: { en: "Look! = now.", ru: "Look! = сейчас.", uz: "Look! = hozir." },
          why: { en: "Now + she → is drawing.", ru: "Сейчас + she → is drawing.", uz: "Hozir + she → is drawing." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-ps-vs-pcont-e7", kind: "fill", instr: FILL_VERB,
          prompt: "Sorry, I ___ your question. Can you say it again? (not understand)",
          answer: ["don't understand", "do not understand"],
          tr: { ru: "Извините, я не понимаю ваш вопрос. Можете повторить?", uz: "Kechirasiz, savolingizni tushunmayapman. Qaytarib ayta olasizmi?" },
          hint: { en: "understand is a state verb.", ru: "understand — глагол состояния.", uz: "understand — holat fe’li." },
          why: { en: "No -ing with understand: I don't understand.", ru: "С understand -ing не используется: I don't understand.", uz: "understand -ing olmaydi: I don't understand." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-ps-vs-pcont-e8", kind: "fill", instr: FILL_VERB,
          prompt: "Olga ___ a new laptop. It's very fast. (have)",
          answer: ["has"],
          tr: { ru: "У Ольги новый ноутбук. Он очень быстрый.", uz: "Olgada yangi noutbuk bor. U juda tez ishlaydi." },
          hint: { en: "have = own here.", ru: "Здесь have = иметь.", uz: "Bu yerda have = ega bo‘lmoq." },
          why: { en: "Own → Present Simple, she → has.", ru: "«Иметь» → Present Simple, she → has.", uz: "Ega bo‘lmoq → Present Simple, she → has." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-ps-vs-pcont-e9", kind: "fix", instr: FIX,
          sentence: "Madina doesn't understanding the question.", at: 2, answer: ["understand"],
          hint: { en: "After doesn't, use the base verb.", ru: "После doesn't нужен глагол в начальной форме.", uz: "doesn't dan keyin fe’lning asosiy shakli keladi." },
          why: { en: "Madina doesn't understand the question.", ru: "Madina doesn't understand the question. — Мадина не понимает вопрос.", uz: "Madina doesn't understand the question. — Madina savolni tushunmayapti." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-ps-vs-pcont-e10", kind: "fix", instr: FIX,
          sentence: "Listen! Somebody is sing in the next room.", at: 3, answer: ["singing"],
          hint: { en: "Listen! = now. is + ?", ru: "Listen! = сейчас. is + ?", uz: "Listen! = hozir. is + ?" },
          why: { en: "is + verb-ing: Somebody is singing.", ru: "is + глагол-ing: Somebody is singing.", uz: "is + fe’l-ing: Somebody is singing." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-ps-vs-pcont-e11", kind: "order", instr: ORDER,
          words: ["I", "don't", "know", "his", "phone", "number"], extra: ["am"],
          tr: { ru: "Я не знаю его номер телефона.", uz: "Men uning telefon raqamini bilmayman." },
          hint: { en: "know: no -ing, no am. One word is extra.", ru: "know: без -ing и без am. Одно слово лишнее.", uz: "know: -ing ham, am ham yo‘q. Bitta so‘z ortiqcha." },
          why: { en: "I don't know his phone number. “am” is extra.", ru: "I don't know his phone number. am лишнее.", uz: "I don't know his phone number. “am” ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-ps-vs-pcont-e12", kind: "order", instr: ORDER,
          words: ["She", "is", "wearing", "a", "red", "dress"], extra: ["wears"],
          tr: { ru: "На ней красное платье.", uz: "U qizil ko‘ylak kiygan." },
          hint: { en: "Describe what you see now. One word is extra.", ru: "Описываем то, что видим сейчас. Одно слово лишнее.", uz: "Hozir ko‘rib turganimizni tasvirlaymiz. Bitta so‘z ortiqcha." },
          why: { en: "Now → She is wearing a red dress.", ru: "Сейчас → She is wearing a red dress.", uz: "Hozir → She is wearing a red dress." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-ps-vs-pcont-e13", kind: "mc",
          instr: { en: "Read “Timur's Saturday” and answer.", ru: "Прочитайте «Timur's Saturday» и ответьте.", uz: "“Timur's Saturday” matnini o‘qing va javob bering." },
          prompt: "What does Timur do every day?",
          options: ["He goes to university by bus.", "He sits in a café.", "He works in a hotel."], answer: 0,
          wrong: {
            1: { en: "That is what he is doing today, not every day.", ru: "Это он делает сегодня, а не каждый день.", uz: "Buni u bugun qilyapti, har kuni emas." },
            2: { en: "Madina works in a hotel, not Timur.", ru: "В гостинице работает Мадина, а не Тимур.", uz: "Mehmonxonada Temur emas, Madina ishlaydi." },
          },
          hint: { en: "Look for every day in the text.", ru: "Найдите в тексте every day.", uz: "Matndan every day ni toping." },
          why: { en: "Every day he gets up at seven and goes to university by bus.", ru: "Every day he gets up at seven and goes to university by bus.", uz: "Every day he gets up at seven and goes to university by bus." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-ps-vs-pcont-e14", kind: "mc",
          instr: { en: "Read “Timur's Saturday” and answer.", ru: "Прочитайте «Timur's Saturday» и ответьте.", uz: "“Timur's Saturday” matnini o‘qing va javob bering." },
          prompt: "Where is Timur at the moment?",
          options: ["At university", "In a café", "In a hotel"], answer: 1,
          hint: { en: "Find at the moment in the text.", ru: "Найдите в тексте at the moment.", uz: "Matndan at the moment ni toping." },
          why: { en: "At the moment he is sitting in a café with his sister Madina.", ru: "At the moment he is sitting in a café — сейчас он сидит в кафе.", uz: "At the moment he is sitting in a café — hozir u kafeda o‘tiribdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-ps-vs-pcont-e15", kind: "mc",
          instr: { en: "Read “Timur's Saturday” and answer.", ru: "Прочитайте «Timur's Saturday» и ответьте.", uz: "“Timur's Saturday” matnini o‘qing va javob bering." },
          prompt: "Why are they staying in the café?",
          options: ["Because it's raining.", "Because Madina works there.", "Because Timur has a lesson there."], answer: 0,
          hint: { en: "Look for the word so.", ru: "Найдите слово so (поэтому).", uz: "so (shuning uchun) so‘zini toping." },
          why: { en: "Now it is raining outside, so they are staying in the café.", ru: "Now it is raining outside, so they are staying in the café — идёт дождь, поэтому они остаются.", uz: "Now it is raining outside, so they are staying in the café — yomg‘ir yog‘yapti, shuning uchun qolishyapti." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-ps-vs-pcont-e16", kind: "listen", instr: LISTEN,
          say: "I usually work in an office, but today I'm working at home because my son is ill.",
          prompt: "Where is the speaker working today?",
          options: ["In an office", "At home", "In a hospital"], answer: 1,
          wrong: { 0: { en: "In an office is usual, not today.", ru: "В офисе — обычно, а не сегодня.", uz: "Ofisda — odatda, bugun emas." } },
          hint: { en: "Listen for today.", ru: "Слушайте слово today.", uz: "today so‘ziga quloq soling." },
          why: { en: "Today I'm working at home.", ru: "Today I'm working at home — сегодня я работаю дома.", uz: "Today I'm working at home — bugun uyda ishlayapman." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-ps-vs-pcont-e17", kind: "dict", instr: DICT,
          say: "He usually walks to work, but today he's driving.",
          answer: ["He usually walks to work, but today he's driving.", "He usually walks to work, but today he is driving."],
          hint: { en: "Two parts: a habit and today.", ru: "Две части: привычка и «сегодня».", uz: "Ikki qism: odat va “bugun”." },
          why: { en: "usually walks (Simple) · today he's driving (Continuous).", ru: "usually walks (Simple) · today he's driving (Continuous).", uz: "usually walks (Simple) · today he's driving (Continuous)." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Notice the pairs: a habit, then what is happening now.",
          ru: "Послушайте и повторите. Обратите внимание на пары: привычка, а затем то, что происходит сейчас.",
          uz: "Tinglang va takrorlang. Juftliklarga e’tibor bering: avval odat, keyin hozir bo‘layotgan narsa.",
        },
        lines: [
          { voice: "f", text: "I usually drink tea, but now I'm drinking juice.", tr: { ru: "Обычно я пью чай, но сейчас пью сок.", uz: "Odatda choy ichaman, lekin hozir sharbat ichyapman." } },
          { voice: "m", text: "He works in Tashkent, but today he's working in Bukhara.", tr: { ru: "Он работает в Ташкенте, но сегодня работает в Бухаре.", uz: "U Toshkentda ishlaydi, lekin bugun Buxoroda ishlayapti." } },
          { voice: "f2", text: "I know the answer!", tr: { ru: "Я знаю ответ!", uz: "Men javobni bilaman!" } },
          { voice: "m2", text: "Sorry, I don't understand.", tr: { ru: "Извините, я не понимаю.", uz: "Kechirasiz, tushunmayapman." } },
          { voice: "f", text: "We're having lunch at the moment.", tr: { ru: "Мы сейчас обедаем.", uz: "Biz ayni paytda tushlik qilyapmiz." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about a person in your family. What do they usually do on a weekday? What are they doing now? Use one of these verbs too: like, know, want.",
          ru: "Напишите о ком-то из своей семьи. Что этот человек обычно делает в будний день? Что он делает сейчас? Используйте также один из глаголов: like, know, want.",
          uz: "Oilangizdagi bir kishi haqida yozing. U odatda ish kunida nima qiladi? Hozir nima qilyapti? Shuningdek like, know, want fe’llaridan birini ishlating.",
        },
        tips: [
          { en: "Habits: usually / every day + Present Simple (works, gets up).", ru: "Привычки: usually / every day + Present Simple (works, gets up).", uz: "Odatlar: usually / every day + Present Simple (works, gets up)." },
          { en: "Now: now / today / at the moment + is + -ing.", ru: "Сейчас: now / today / at the moment + is + -ing.", uz: "Hozir: now / today / at the moment + is + -ing." },
          { en: "like, know, want: no -ing.", ru: "like, know, want: без -ing.", uz: "like, know, want: -ing siz." },
        ],
        model: "My sister Nilufar is a teacher. She usually gets up at six and goes to school by bus. She teaches English every day. But today is Sunday, so she isn't working. At the moment she is sitting in the garden and reading a book. She likes books very much.",
        modelTr: {
          ru: "Моя сестра Нилуфар — учитель. Обычно она встаёт в шесть и едет в школу на автобусе. Она преподаёт английский каждый день. Но сегодня воскресенье, поэтому она не работает. Сейчас она сидит в саду и читает книгу. Она очень любит книги.",
          uz: "Opam Nilufar o‘qituvchi. U odatda oltida turadi va maktabga avtobusda boradi. Har kuni ingliz tilidan dars beradi. Lekin bugun yakshanba, shuning uchun u ishlamayapti. Ayni paytda u bog‘da o‘tirib, kitob o‘qiyapti. U kitoblarni juda yaxshi ko‘radi.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-ps-vs-pcont-q1", kind: "mc", instr: CHOOSE,
        prompt: "My mother ___ in a hospital. She's a doctor.",
        options: ["works", "is working"], answer: 0,
        hint: { en: "This is a fact about her job.", ru: "Это факт о её работе.", uz: "Bu uning ishi haqidagi fakt." },
        why: { en: "Facts and jobs → Present Simple: She works in a hospital.", ru: "Факты и профессии → Present Simple: She works in a hospital.", uz: "Faktlar va kasb → Present Simple: She works in a hospital." },
      },
      {
        id: "a1-ps-vs-pcont-q2", kind: "mc", instr: CHOOSE,
        prompt: "Be quiet, please! I ___ to the radio.",
        options: ["listen", "am listening"], answer: 1,
        hint: { en: "Be quiet! = now.", ru: "Be quiet! = сейчас.", uz: "Be quiet! = hozir." },
        why: { en: "Now → I am listening to the radio.", ru: "Сейчас → I am listening to the radio.", uz: "Hozir → I am listening to the radio." },
      },
      {
        id: "a1-ps-vs-pcont-q3", kind: "fill", instr: FILL_VERB,
        prompt: "Do you ___ my sister? — Yes, she's in my class. (know)",
        answer: ["know"],
        tr: { ru: "Ты знаешь мою сестру? — Да, она в моём классе.", uz: "Singlimni taniysanmi? — Ha, u mening sinfimda." },
        hint: { en: "After Do you…, the base verb.", ru: "После Do you… — начальная форма глагола.", uz: "Do you… dan keyin fe’lning asosiy shakli." },
        why: { en: "know is a state verb: Do you know…?", ru: "know — глагол состояния: Do you know…?", uz: "know — holat fe’li: Do you know…?" },
      },
      {
        id: "a1-ps-vs-pcont-q4", kind: "fix", instr: FIX,
        sentence: "My brother play football every Saturday.", at: 2, answer: ["plays"],
        hint: { en: "A habit with he.", ru: "Привычка, подлежащее he.", uz: "Odat, ega he." },
        why: { en: "every Saturday → Present Simple; he → plays.", ru: "every Saturday → Present Simple; he → plays.", uz: "every Saturday → Present Simple; he → plays." },
      },
      {
        id: "a1-ps-vs-pcont-q5", kind: "multi", instr: CHOOSE_ALL,
        prompt: "Which sentences are correct?",
        options: ["I usually drink tea.", "I'm drinking coffee now.", "I am liking this film.", "She has two brothers.", "She is having two brothers."], answer: [0, 1, 3],
        hint: { en: "like and have (own) take no -ing.", ru: "like и have (иметь) не употребляются с -ing.", uz: "like va have (ega bo‘lmoq) -ing olmaydi." },
        why: { en: "“am liking” and “is having two brothers” are wrong: state verbs stay in the Present Simple.", ru: "«am liking» и «is having two brothers» — ошибки: глаголы состояния остаются в Present Simple.", uz: "“am liking” va “is having two brothers” xato: holat fe’llari Present Simple da qoladi." },
      },
    ],
  },
  {
    id: "a1-tech", level: "a1", unit: "a1-u10", title: "Technology basics",
    mins: 15, skills: ["vocabulary", "reading", "writing"],
    goal: {
      en: "You will be able to name everyday technology (phone, laptop, charger, Wi-Fi…) and say what you do with it: send a message, charge your phone, download an app.",
      ru: "Вы сможете называть привычную технику (phone, laptop, charger, Wi-Fi…) и говорить, что вы с ней делаете: send a message, charge your phone, download an app.",
      uz: "Siz kundalik texnikani (phone, laptop, charger, Wi-Fi…) nomlay olasiz va u bilan nima qilishingizni ayta olasiz: send a message, charge your phone, download an app.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Things and actions", ru: "Предметы и действия", uz: "Narsalar va harakatlar" },
        body: {
          en: "Many technology words in Russian and Uzbek come from English, so they look easy, but some are different. Learn the words in pairs: a verb + a noun. This way you can use them in sentences at once.",
          ru: "Многие слова о технике пришли в русский и узбекский из английского, поэтому кажутся лёгкими, но некоторые отличаются. Учите слова парами: глагол + существительное. Так их сразу можно использовать в предложениях.",
          uz: "Texnikaga oid ko‘p so‘zlar o‘zbek va rus tillariga ingliz tilidan kirgan, shuning uchun oson ko‘rinadi, lekin ba’zilari farq qiladi. So‘zlarni juft qilib o‘rganing: fe’l + ot. Shunda ularni darhol gapda ishlata olasiz.",
        },
        rules: [
          { en: "send a message / an email · charge your phone · download an app · upload a photo · go online · enter your password.", ru: "send a message / an email (отправить сообщение / письмо) · charge your phone (зарядить телефон) · download an app (скачать приложение) · upload a photo (загрузить фото) · go online (выйти в интернет) · enter your password (ввести пароль).", uz: "send a message / an email (xabar / xat yubormoq) · charge your phone (telefonni quvvatlamoq) · download an app (ilova yuklab olmoq) · upload a photo (rasm joylamoq) · go online (internetga kirmoq) · enter your password (parolni kiritmoq)." },
          { en: "download = from the internet to your phone. upload = from your phone to the internet.", ru: "download — из интернета на ваш телефон. upload — с вашего телефона в интернет.", uz: "download — internetdan telefoningizga. upload — telefoningizdan internetga." },
          { en: "laptop = a small computer (ноутбук). notebook = a paper book for writing (тетрадь)!", ru: "laptop — это ноутбук. А notebook по-английски — бумажная тетрадь или блокнот!", uz: "laptop — noutbuk. notebook esa ingliz tilida qog‘oz daftar!" },
        ],
        pattern: "verb + noun: send a message · charge your phone · download an app",
      },
      {
        t: "explain",
        head: { en: "Talking about your devices now", ru: "Говорим о технике прямо сейчас", uz: "Qurilmalar haqida hozir gapiramiz" },
        body: {
          en: "Use the Present Continuous for what is happening with your devices now: My phone is charging. I'm downloading a film. The Wi-Fi isn't working. Say Wi-Fi as /ˈwaɪ.faɪ/ (“why-fie”), not “vee-fee”.",
          ru: "Для того, что происходит с техникой сейчас, используйте Present Continuous: My phone is charging. I'm downloading a film. The Wi-Fi isn't working. Wi-Fi произносится /ˈwaɪ.faɪ/ («уай-фай»), а не «ви-фи».",
          uz: "Qurilmalar bilan hozir nima bo‘layotganini aytish uchun Present Continuous ishlating: My phone is charging. I'm downloading a film. The Wi-Fi isn't working. Wi-Fi /ˈwaɪ.faɪ/ (“vay-fay”) deb talaffuz qilinadi, “vi-fi” emas.",
        },
        rules: [
          { en: "My battery is low. = almost no power. My battery is dead. = no power at all.", ru: "My battery is low. — батарея почти села. My battery is dead. — батарея полностью села.", uz: "My battery is low. — quvvat deyarli tugagan. My battery is dead. — quvvat butunlay tugagan." },
          { en: "online / offline: I'm online now. She's offline.", ru: "online / offline: I'm online now (я сейчас в сети). She's offline (её нет в сети).", uz: "online / offline: I'm online now (hozir tarmoqdaman). She's offline (u tarmoqda emas)." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "My phone is charging. Where's my charger?", tr: { ru: "Мой телефон заряжается. Где моя зарядка?", uz: "Telefonim quvvatlanyapti. Zaryadlovchim qayerda?" }, hl: "charging" },
          { en: "I'm sending a message to my sister.", tr: { ru: "Я отправляю сообщение сестре.", uz: "Opamga xabar yuboryapman." }, hl: "sending a message" },
          { en: "Can you send me an email?", tr: { ru: "Можешь прислать мне электронное письмо?", uz: "Menga elektron xat yubora olasanmi?" }, hl: "an email" },
          {
            en: "Timur is downloading a new app.", tr: { ru: "Тимур скачивает новое приложение.", uz: "Temur yangi ilova yuklab olyapti." }, hl: "downloading",
            note: { en: "download: internet → your device.", ru: "download: интернет → ваше устройство.", uz: "download: internet → qurilmangiz." },
          },
          {
            en: "Madina is uploading her photos.", tr: { ru: "Мадина загружает свои фотографии.", uz: "Madina rasmlarini joylayapti." }, hl: "uploading",
            note: { en: "upload: your device → internet.", ru: "upload: ваше устройство → интернет.", uz: "upload: qurilmangiz → internet." },
          },
          { en: "What's the Wi-Fi password?", tr: { ru: "Какой пароль от Wi-Fi?", uz: "Wi-Fi paroli qanday?" }, hl: "password" },
          { en: "My battery is low.", tr: { ru: "У меня садится батарея.", uz: "Batareyam tugayapti." }, hl: "battery is low" },
          {
            en: "I do my homework on my laptop.", tr: { ru: "Я делаю уроки на ноутбуке.", uz: "Uy vazifamni noutbukda qilaman." }, hl: "laptop",
            note: { en: "laptop, not notebook!", ru: "laptop, а не notebook!", uz: "notebook emas, laptop!" },
          },
          { en: "The screen on my tablet is very big.", tr: { ru: "У моего планшета очень большой экран.", uz: "Planshetimning ekrani juda katta." }, hl: "screen" },
          { en: "This website has free English lessons.", tr: { ru: "На этом сайте есть бесплатные уроки английского.", uz: "Bu saytda bepul ingliz tili darslari bor." }, hl: "website" },
          { en: "Are you online? I can't see you.", tr: { ru: "Ты в сети? Я тебя не вижу.", uz: "Tarmoqdamisan? Seni ko‘rmayapman." }, hl: "online" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "phone", ipa: "/fəʊn/", pos: "noun", def: { en: "a device for calls and messages", ru: "устройство для звонков и сообщений", uz: "qo‘ng‘iroq va xabarlar uchun qurilma" }, tr: { ru: "телефон", uz: "telefon" }, ex: "My phone is in my bag.", exTr: { ru: "Мой телефон в сумке.", uz: "Telefonim sumkamda." } },
          { w: "laptop", ipa: "/ˈlæp.tɒp/", pos: "noun", def: { en: "a small computer you can carry", ru: "небольшой переносной компьютер", uz: "olib yurish mumkin bo‘lgan kichik kompyuter" }, tr: { ru: "ноутбук", uz: "noutbuk" }, ex: "I'm working on my laptop.", exTr: { ru: "Я работаю на ноутбуке.", uz: "Noutbukimda ishlayapman." } },
          { w: "tablet", ipa: "/ˈtæb.lət/", pos: "noun", def: { en: "a flat computer with a big touch screen", ru: "плоский компьютер с большим сенсорным экраном", uz: "katta sensorli ekranli yassi kompyuter" }, tr: { ru: "планшет", uz: "planshet" }, ex: "My little brother watches cartoons on his tablet.", exTr: { ru: "Мой младший брат смотрит мультики на планшете.", uz: "Ukam planshetida multfilm ko‘radi." } },
          { w: "charger", ipa: "/ˈtʃɑː.dʒə/", pos: "noun", def: { en: "a thing that gives power to a phone or laptop", ru: "то, что заряжает телефон или ноутбук", uz: "telefon yoki noutbukni quvvatlaydigan narsa" }, tr: { ru: "зарядное устройство", uz: "zaryadlovchi" }, ex: "Can I use your charger?", exTr: { ru: "Можно взять твою зарядку?", uz: "Zaryadlovchingdan foydalansam maylimi?" } },
          { w: "app", ipa: "/æp/", pos: "noun", def: { en: "a program on a phone or tablet", ru: "программа на телефоне или планшете", uz: "telefon yoki planshetdagi dastur" }, tr: { ru: "приложение", uz: "ilova" }, ex: "This app helps me learn English.", exTr: { ru: "Это приложение помогает мне учить английский.", uz: "Bu ilova menga ingliz tilini o‘rganishga yordam beradi." } },
          { w: "message", ipa: "/ˈmes.ɪdʒ/", pos: "noun", def: { en: "a short text you send to someone", ru: "короткий текст, который вы кому-то отправляете", uz: "kimgadir yuboradigan qisqa matn" }, tr: { ru: "сообщение", uz: "xabar" }, ex: "I have three new messages.", exTr: { ru: "У меня три новых сообщения.", uz: "Menda uchta yangi xabar bor." } },
          { w: "email", ipa: "/ˈiː.meɪl/", pos: "noun", def: { en: "a letter you send on the internet", ru: "письмо, которое отправляют через интернет", uz: "internet orqali yuboriladigan xat" }, tr: { ru: "электронное письмо", uz: "elektron xat" }, ex: "My teacher is reading my email.", exTr: { ru: "Мой учитель читает моё письмо.", uz: "Ustozim xatimni o‘qiyapti." } },
          { w: "website", ipa: "/ˈweb.saɪt/", pos: "noun", def: { en: "a place on the internet with pages", ru: "место в интернете со страницами", uz: "internetdagi sahifalardan iborat joy" }, tr: { ru: "сайт", uz: "sayt" }, ex: "The school has a new website.", exTr: { ru: "У школы новый сайт.", uz: "Maktabning yangi sayti bor." } },
          { w: "password", ipa: "/ˈpɑːs.wɜːd/", pos: "noun", def: { en: "a secret word that opens your account", ru: "секретное слово для входа в аккаунт", uz: "akkauntingizni ochadigan maxfiy so‘z" }, tr: { ru: "пароль", uz: "parol" }, ex: "Don't tell anyone your password.", exTr: { ru: "Никому не говори свой пароль.", uz: "Parolingni hech kimga aytma." } },
          { w: "download", ipa: "/ˌdaʊnˈləʊd/", pos: "verb", def: { en: "take a file from the internet to your device", ru: "переносить файл из интернета на устройство", uz: "faylni internetdan qurilmaga olmoq" }, tr: { ru: "скачивать", uz: "yuklab olmoq" }, ex: "I'm downloading a film for the trip.", exTr: { ru: "Я скачиваю фильм в дорогу.", uz: "Safar uchun film yuklab olyapman." } },
          { w: "upload", ipa: "/ˌʌpˈləʊd/", pos: "verb", def: { en: "put a file from your device on the internet", ru: "размещать файл с устройства в интернете", uz: "faylni qurilmadan internetga joylamoq" }, tr: { ru: "загружать (в сеть)", uz: "joylamoq" }, ex: "She uploads a photo every day.", exTr: { ru: "Она каждый день выкладывает фото.", uz: "U har kuni bitta rasm joylaydi." } },
          { w: "screen", ipa: "/skriːn/", pos: "noun", def: { en: "the flat glass part where you see pictures", ru: "плоская стеклянная часть, где видно изображение", uz: "tasvir ko‘rinadigan yassi shisha qism" }, tr: { ru: "экран", uz: "ekran" }, ex: "My phone screen is broken.", exTr: { ru: "У моего телефона разбит экран.", uz: "Telefonimning ekrani singan." } },
          { w: "battery", ipa: "/ˈbæt.ər.i/", pos: "noun", def: { en: "the part that keeps power in a phone", ru: "часть, которая хранит заряд в телефоне", uz: "telefonda quvvatni saqlaydigan qism" }, tr: { ru: "батарея, аккумулятор", uz: "batareya" }, ex: "My battery is low.", exTr: { ru: "У меня садится батарея.", uz: "Batareyam tugayapti." } },
          { w: "Wi-Fi", ipa: "/ˈwaɪ.faɪ/", pos: "noun", def: { en: "internet with no wires", ru: "интернет без проводов", uz: "simsiz internet" }, tr: { ru: "вай-фай", uz: "vay-fay" }, ex: "Is there Wi-Fi in this café?", exTr: { ru: "В этом кафе есть вай-фай?", uz: "Bu kafeda vay-fay bormi?" } },
          { w: "online", ipa: "/ˌɒnˈlaɪn/", pos: "adjective", def: { en: "connected to the internet", ru: "подключённый к интернету", uz: "internetga ulangan" }, tr: { ru: "в сети, онлайн", uz: "tarmoqda, onlayn" }, ex: "My friends are online now.", exTr: { ru: "Мои друзья сейчас в сети.", uz: "Do‘stlarim hozir tarmoqda." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Grandma", voice: "f2", text: "Aziz, help me, please! My phone isn't working.", tr: { ru: "Азиз, помоги, пожалуйста! Мой телефон не работает.", uz: "Aziz, yordam ber, iltimos! Telefonim ishlamayapti." } },
          { who: "Aziz", voice: "m", text: "Let me see. Oh, the battery is dead. Where's your charger?", tr: { ru: "Дай посмотреть. А, батарея села. Где твоя зарядка?", uz: "Ko‘rsating-chi. E, batareya butunlay tugabdi. Zaryadlovchingiz qayerda?" } },
          { who: "Grandma", voice: "f2", text: "It's in my bag.", tr: { ru: "В сумке.", uz: "Sumkamda." } },
          { who: "Aziz", voice: "m", text: "OK, it's charging now. What do you want to do?", tr: { ru: "Так, теперь он заряжается. Что ты хочешь сделать?", uz: "Mana, hozir quvvatlanyapti. Nima qilmoqchisiz?" } },
          { who: "Grandma", voice: "f2", text: "I want to send a message to your aunt in Moscow.", tr: { ru: "Хочу отправить сообщение твоей тёте в Москву.", uz: "Moskvadagi xolangga xabar yubormoqchiman." } },
          { who: "Aziz", voice: "m", text: "Easy! The Wi-Fi is on. Open this app and write your message here.", tr: { ru: "Легко! Вай-фай включён. Открой это приложение и напиши сообщение здесь.", uz: "Oson! Vay-fay yoqilgan. Mana bu ilovani oching va xabaringizni shu yerga yozing." } },
          { who: "Grandma", voice: "f2", text: "Thank you, my clever boy!", tr: { ru: "Спасибо, мой умный мальчик!", uz: "Rahmat, aqlli bolam!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I do my homework on my notebook.", right: "I do my homework on my laptop.",
            why: { en: "In English a notebook is a paper book. A small computer is a laptop.", ru: "По-английски notebook — это бумажная тетрадь. Ноутбук — laptop.", uz: "Ingliz tilida notebook — qog‘oz daftar. Noutbuk — laptop." },
          },
          {
            wrong: "What is your parol?", right: "What is your password?",
            why: { en: "The Russian/Uzbek word “parol” is password in English.", ru: "Русское «пароль» по-английски — password.", uz: "O‘zbekcha “parol” ingliz tilida password." },
          },
          {
            wrong: "Send me message.", right: "Send me a message.",
            why: { en: "message is a countable noun: it needs a.", ru: "message — исчисляемое существительное, перед ним нужен артикль a.", uz: "message — sanaladigan ot, oldidan a artikli kerak." },
          },
          {
            wrong: "I'm downloading my photos to Instagram.", right: "I'm uploading my photos to Instagram.",
            why: { en: "Your photos go from your phone to the internet: that is upload.", ru: "Фото идут с телефона в интернет — это upload.", uz: "Rasmlar telefondan internetga ketadi — bu upload." },
          },
          {
            wrong: "My phone sat down.", right: "My battery is dead.",
            why: { en: "Don't translate «телефон сел». Say: My battery is dead / low.", ru: "Не переводите «телефон сел» дословно. Говорите: My battery is dead / low.", uz: "“Telefon o‘chib qoldi” ni so‘zma-so‘z tarjima qilmang. Ayting: My battery is dead / low." },
          },
          {
            wrong: "I am in the internet.", right: "I am online.",
            why: { en: "Say online, or on the internet, not in the internet.", ru: "Говорят online или on the internet, а не in the internet.", uz: "online yoki on the internet deyiladi, in the internet emas." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-tech-e1", kind: "match",
          instr: { en: "Match the word with its meaning.", ru: "Соедините слово с его значением.", uz: "So‘zni ma’nosi bilan moslang." },
          pairs: [
            { en: "charger", m: { en: "it gives power to your phone", ru: "заряжает телефон", uz: "telefonni quvvatlaydi" } },
            { en: "password", m: { en: "a secret word", ru: "секретное слово", uz: "maxfiy so‘z" } },
            { en: "screen", m: { en: "where you see pictures", ru: "где видно изображение", uz: "tasvir ko‘rinadigan joy" } },
            { en: "app", m: { en: "a program on a phone", ru: "программа на телефоне", uz: "telefondagi dastur" } },
            { en: "website", m: { en: "pages on the internet", ru: "страницы в интернете", uz: "internetdagi sahifalar" } },
          ],
          hint: { en: "Think about what each thing does.", ru: "Подумайте, для чего нужна каждая вещь.", uz: "Har bir narsa nima uchun kerakligini o‘ylang." },
          why: { en: "charger = power · password = secret word · screen = pictures · app = program · website = internet pages.", ru: "charger — зарядка · password — пароль · screen — экран · app — приложение · website — сайт.", uz: "charger — zaryadlovchi · password — parol · screen — ekran · app — ilova · website — sayt." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-tech-e2", kind: "mc", instr: CHOOSE,
          prompt: "My phone is dead. I need my ___.",
          options: ["charger", "website", "password"], answer: 0,
          hint: { en: "What gives power to a phone?", ru: "Что заряжает телефон?", uz: "Telefonni nima quvvatlaydi?" },
          why: { en: "A dead phone needs a charger.", ru: "Севшему телефону нужна зарядка — charger.", uz: "O‘chib qolgan telefonga zaryadlovchi — charger kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-tech-e3", kind: "mc", instr: CHOOSE,
          prompt: "I'm putting my holiday photos on the internet. I'm ___ them.",
          options: ["downloading", "uploading", "charging"], answer: 1,
          wrong: { 0: { en: "download = from the internet to you. Here the photos go to the internet.", ru: "download — из интернета к вам. Здесь фото идут в интернет.", uz: "download — internetdan sizga. Bu yerda rasmlar internetga ketyapti." } },
          hint: { en: "up = to the internet, down = from the internet.", ru: "up — в интернет, down — из интернета.", uz: "up — internetga, down — internetdan." },
          why: { en: "From your phone to the internet = upload.", ru: "С телефона в интернет = upload.", uz: "Telefondan internetga = upload." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-tech-e4", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "Can you send me an ___? My address is madina@mail.uz.",
          answer: ["email", "e-mail"],
          tr: { ru: "Можешь прислать мне письмо? Мой адрес madina@mail.uz.", uz: "Menga elektron xat yubora olasanmi? Manzilim madina@mail.uz." },
          hint: { en: "The address has @.", ru: "В адресе есть @.", uz: "Manzilda @ bor." },
          why: { en: "An address with @ is for an email.", ru: "Адрес с @ — для email.", uz: "@ li manzil email uchun." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-tech-e5", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "My phone's ___ is low. Can I use your charger?",
          answer: ["battery"],
          tr: { ru: "У моего телефона садится батарея. Можно взять твою зарядку?", uz: "Telefonimning batareyasi tugayapti. Zaryadlovchingdan foydalansam maylimi?" },
          hint: { en: "It keeps the power in the phone.", ru: "Она хранит заряд в телефоне.", uz: "U telefonda quvvatni saqlaydi." },
          why: { en: "The battery is low → we need a charger.", ru: "Батарея садится → нужна зарядка.", uz: "Batareya tugayapti → zaryadlovchi kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-tech-e6", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "What's the Wi-Fi ___? — It's sunflower25.",
          answer: ["password"],
          tr: { ru: "Какой пароль от Wi-Fi? — sunflower25.", uz: "Wi-Fi paroli qanday? — sunflower25." },
          hint: { en: "A secret word for the Wi-Fi.", ru: "Секретное слово для Wi-Fi.", uz: "Wi-Fi uchun maxfiy so‘z." },
          why: { en: "sunflower25 is the password.", ru: "sunflower25 — это пароль (password).", uz: "sunflower25 — bu parol (password)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-tech-e7", kind: "mc", instr: CHOOSE,
          prompt: "Which verb goes with a message?",
          options: ["make a message", "send a message", "do a message"], answer: 1,
          hint: { en: "You write it and then you…", ru: "Вы пишете его, а потом…", uz: "Uni yozasiz, keyin esa…" },
          why: { en: "We send a message (and send an email).", ru: "Говорят send a message (и send an email).", uz: "send a message deyiladi (send an email ham)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-tech-e8", kind: "fix", instr: FIX,
          sentence: "I am writing a mesage to my sister.", at: 4, answer: ["message"],
          hint: { en: "Check the spelling.", ru: "Проверьте написание.", uz: "Imloni tekshiring." },
          why: { en: "message has two s: m-e-s-s-a-g-e.", ru: "В message две s: m-e-s-s-a-g-e.", uz: "message da ikkita s bor: m-e-s-s-a-g-e." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-tech-e9", kind: "fix", instr: FIX,
          sentence: "I do my homework on my new notebook every evening.", at: 7, answer: ["laptop"],
          hint: { en: "A false friend: it means a small computer here.", ru: "Ложный друг: здесь имеется в виду компьютер.", uz: "Soxta do‘st: bu yerda kompyuter nazarda tutilgan." },
          why: { en: "A small computer is a laptop. A notebook is a paper book.", ru: "Ноутбук — laptop. notebook — бумажная тетрадь.", uz: "Noutbuk — laptop. notebook — qog‘oz daftar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-tech-e10", kind: "order", instr: ORDER,
          words: ["I", "am", "downloading", "a", "new", "app"],
          tr: { ru: "Я скачиваю новое приложение.", uz: "Yangi ilova yuklab olyapman." },
          hint: { en: "I + am + -ing + a + adjective + noun.", ru: "I + am + -ing + a + прилагательное + существительное.", uz: "I + am + -ing + a + sifat + ot." },
          why: { en: "I am downloading a new app.", ru: "I am downloading a new app.", uz: "I am downloading a new app." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-tech-e11", kind: "order", instr: ORDER,
          words: ["She", "is", "sending", "an", "email", "to", "her", "teacher"],
          tr: { ru: "Она отправляет письмо своему учителю.", uz: "U ustoziga elektron xat yuboryapti." },
          hint: { en: "send + an email + to + person.", ru: "send + an email + to + человек.", uz: "send + an email + to + odam." },
          why: { en: "She is sending an email to her teacher.", ru: "She is sending an email to her teacher.", uz: "She is sending an email to her teacher." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-tech-e12", kind: "multi",
          instr: { en: "Choose all the correct answers.", ru: "Выберите все правильные ответы.", uz: "Barcha to‘g‘ri javoblarni tanlang." },
          prompt: "Which things can you charge?",
          options: ["a phone", "a laptop", "a password", "a tablet", "a website"], answer: [0, 1, 3],
          hint: { en: "Which things have a battery?", ru: "У каких вещей есть батарея?", uz: "Qaysi narsalarda batareya bor?" },
          why: { en: "Phones, laptops and tablets have batteries. A password and a website don't.", ru: "У телефона, ноутбука и планшета есть батарея. У пароля и сайта — нет.", uz: "Telefon, noutbuk va planshetda batareya bor. Parol va saytda yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-tech-e13", kind: "listen", instr: LISTEN,
          say: "Hi, Mum. I can't call you now because my battery is low. I'm sending you a message.",
          prompt: "Why can't he call?",
          options: ["His battery is low.", "He has no Wi-Fi.", "He doesn't know the number."], answer: 0,
          hint: { en: "Listen after “because”.", ru: "Слушайте после «because».", uz: "“because” dan keyin quloq soling." },
          why: { en: "…because my battery is low.", ru: "…because my battery is low — потому что садится батарея.", uz: "…because my battery is low — chunki batareyam tugayapti." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-tech-e14", kind: "listen", instr: LISTEN,
          say: "The Wi-Fi in the café isn't working, so Anna is doing her homework offline on her tablet.",
          prompt: "What is Anna using?",
          options: ["Her laptop", "Her tablet", "Her phone"], answer: 1,
          hint: { en: "Listen to the last words.", ru: "Слушайте последние слова.", uz: "Oxirgi so‘zlarga quloq soling." },
          why: { en: "…on her tablet.", ru: "…on her tablet — на планшете.", uz: "…on her tablet — planshetida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-tech-e15", kind: "dict", instr: DICT,
          say: "I'm online at the moment.",
          answer: ["I'm online at the moment.", "I am online at the moment."],
          hint: { en: "Five words. online = on the internet.", ru: "Пять слов. online — в сети.", uz: "Beshta so‘z. online — tarmoqda." },
          why: { en: "I'm online at the moment.", ru: "I'm online at the moment. — Я сейчас в сети.", uz: "I'm online at the moment. — Hozir tarmoqdaman." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat these useful sentences. Say Wi-Fi as “why-fie”.",
          ru: "Послушайте и повторите эти полезные фразы. Wi-Fi произносите «уай-фай».",
          uz: "Ushbu foydali gaplarni tinglang va takrorlang. Wi-Fi ni “vay-fay” deb ayting.",
        },
        lines: [
          { voice: "f", text: "My battery is low. Can I use your charger?", tr: { ru: "У меня садится батарея. Можно взять твою зарядку?", uz: "Batareyam tugayapti. Zaryadlovchingdan foydalansam maylimi?" } },
          { voice: "m", text: "What's the Wi-Fi password?", tr: { ru: "Какой пароль от вай-фая?", uz: "Vay-fay paroli qanday?" } },
          { voice: "f2", text: "I'm sending you a message now.", tr: { ru: "Я отправляю тебе сообщение.", uz: "Hozir senga xabar yuboryapman." } },
          { voice: "m2", text: "Can you send me an email?", tr: { ru: "Можешь прислать мне письмо?", uz: "Menga elektron xat yubora olasanmi?" } },
          { voice: "f", text: "I'm downloading a new app.", tr: { ru: "Я скачиваю новое приложение.", uz: "Yangi ilova yuklab olyapman." } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Write about your phone or laptop. What do you usually do on it? What apps or websites do you like? What are you doing on it today?",
          ru: "Напишите о своём телефоне или ноутбуке. Что вы обычно на нём делаете? Какие приложения или сайты вам нравятся? Что вы делаете на нём сегодня?",
          uz: "Telefoningiz yoki noutbukingiz haqida yozing. Odatda unda nima qilasiz? Qaysi ilova yoki saytlar sizga yoqadi? Bugun unda nima qilyapsiz?",
        },
        tips: [
          { en: "Use word pairs: send a message, download an app, charge my phone.", ru: "Используйте пары слов: send a message, download an app, charge my phone.", uz: "So‘z juftliklarini ishlating: send a message, download an app, charge my phone." },
          { en: "Habits → Present Simple; today → Present Continuous.", ru: "Привычки → Present Simple; сегодня → Present Continuous.", uz: "Odatlar → Present Simple; bugun → Present Continuous." },
        ],
        model: "I have a black phone and an old laptop. I usually send messages to my friends and watch videos on my phone. I like a good English app. Today I am downloading a new game, and my laptop is charging.",
        modelTr: {
          ru: "У меня чёрный телефон и старый ноутбук. Обычно я отправляю сообщения друзьям и смотрю видео на телефоне. Мне нравится одно хорошее приложение для английского. Сегодня я скачиваю новую игру, а мой ноутбук заряжается.",
          uz: "Menda qora telefon va eski noutbuk bor. Odatda do‘stlarimga xabar yuboraman va telefonimda video ko‘raman. Menga bitta yaxshi ingliz tili ilovasi yoqadi. Bugun yangi o‘yin yuklab olyapman, noutbukim esa quvvatlanyapti.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-tech-q1", kind: "mc", instr: CHOOSE,
        prompt: "My phone's battery is low. Where's my ___?",
        options: ["charger", "website", "password"], answer: 0,
        hint: { en: "It gives power.", ru: "Он даёт заряд.", uz: "U quvvat beradi." },
        why: { en: "A low battery needs a charger.", ru: "Севшей батарее нужна зарядка.", uz: "Tugayotgan batareyaga zaryadlovchi kerak." },
      },
      {
        id: "a1-tech-q2", kind: "fill",
        instr: { en: "Write the missing verb with -ing.", ru: "Впишите пропущенный глагол с -ing.", uz: "Tushirib qoldirilgan fe’lni -ing bilan yozing." },
        prompt: "I'm ___ a message to my brother. He's waiting for it.",
        answer: ["sending", "writing"],
        tr: { ru: "Я отправляю сообщение брату. Он его ждёт.", uz: "Akamga xabar yuboryapman. U kutyapti." },
        hint: { en: "What do we do with a message?", ru: "Что мы делаем с сообщением?", uz: "Xabar bilan nima qilamiz?" },
        why: { en: "send a message → I'm sending a message.", ru: "send a message → I'm sending a message.", uz: "send a message → I'm sending a message." },
      },
      {
        id: "a1-tech-q3", kind: "match",
        instr: { en: "Match the verb with its meaning.", ru: "Соедините глагол с его значением.", uz: "Fe’lni ma’nosi bilan moslang." },
        pairs: [
          { en: "download", m: { en: "internet → your device", ru: "интернет → ваше устройство", uz: "internet → qurilmangiz" } },
          { en: "upload", m: { en: "your device → internet", ru: "ваше устройство → интернет", uz: "qurilmangiz → internet" } },
          { en: "charge", m: { en: "give power to a battery", ru: "заряжать батарею", uz: "batareyani quvvatlamoq" } },
        ],
        hint: { en: "down = to you, up = to the internet.", ru: "down — к вам, up — в интернет.", uz: "down — sizga, up — internetga." },
        why: { en: "download = get from the internet; upload = put on the internet; charge = give power.", ru: "download — скачать; upload — загрузить в сеть; charge — зарядить.", uz: "download — yuklab olish; upload — joylash; charge — quvvatlash." },
      },
      {
        id: "a1-tech-q4", kind: "fix", instr: FIX,
        sentence: "Please write your pasword here.", at: 3, answer: ["password"],
        hint: { en: "pass + word.", ru: "pass + word.", uz: "pass + word." },
        why: { en: "password = pass + word: double s.", ru: "password = pass + word: две s.", uz: "password = pass + word: ikkita s." },
      },
      {
        id: "a1-tech-q5", kind: "mc", instr: CHOOSE,
        prompt: "Which word means “connected to the internet”?",
        options: ["online", "screen", "charger"], answer: 0,
        hint: { en: "I'm ___ now.", ru: "I'm ___ now.", uz: "I'm ___ now." },
        why: { en: "online = connected to the internet.", ru: "online — в сети, подключён к интернету.", uz: "online — tarmoqda, internetga ulangan." },
      },
    ],
  },
  {
    id: "a1-phone-call", level: "a1", unit: "a1-u10", title: "A simple phone call",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to make a simple phone call: say who you are, ask for a person, take or leave a message and say you will call back.",
      ru: "Вы сможете сделать простой телефонный звонок: представиться, попросить нужного человека, принять или оставить сообщение и сказать, что перезвоните.",
      uz: "Siz oddiy telefon qo‘ng‘irog‘ini amalga oshira olasiz: o‘zingizni tanishtirish, kerakli odamni so‘rash, xabar qabul qilish yoki qoldirish va qayta qo‘ng‘iroq qilishingizni aytish.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Starting a call", ru: "Как начать разговор", uz: "Qo‘ng‘iroqni qanday boshlash kerak" },
        body: {
          en: "On the phone, people can't see you, so say who you are first. In English we say “This is…”, not “I am…”. Then ask for the person politely with Can I speak to…, please? If you answer the phone and the person is you, say “Speaking.” If you need to go and get someone, say “Just a moment, please.”",
          ru: "По телефону вас не видят, поэтому сначала скажите, кто вы. По-английски говорят «This is…», а не «I am…». Затем вежливо попросите нужного человека: Can I speak to…, please? Если спрашивают вас, ответьте «Speaking» («Я слушаю», «Это я»). Если нужно позвать кого-то, скажите «Just a moment, please» («Минуточку»).",
          uz: "Telefonda sizni ko‘rishmaydi, shuning uchun avval kimligingizni ayting. Ingliz tilida “I am…” emas, “This is…” deyiladi. Keyin kerakli odamni xushmuomalalik bilan so‘rang: Can I speak to…, please? Agar sizni so‘rashsa, “Speaking” (“Men eshitaman”, “Bu menman”) deng. Kimnidir chaqirish kerak bo‘lsa, “Just a moment, please” (“Bir daqiqa”) deng.",
        },
        rules: [
          { en: "Hello, this is Aziz. (NOT Hello, I am Aziz.)", ru: "Hello, this is Aziz. (НЕ Hello, I am Aziz.)", uz: "Hello, this is Aziz. (Hello, I am Aziz — XATO.)" },
          { en: "Can I speak to Madina, please?", ru: "Can I speak to Madina, please? — Можно Мадину, пожалуйста?", uz: "Can I speak to Madina, please? — Madina bilan gaplashsam bo‘ladimi?" },
          { en: "Answers: Speaking. / Just a moment, please. / Who's calling, please?", ru: "Ответы: Speaking. (Это я.) / Just a moment, please. (Минуточку.) / Who's calling, please? (Кто звонит?)", uz: "Javoblar: Speaking. (Bu menman.) / Just a moment, please. (Bir daqiqa.) / Who's calling, please? (Kim qo‘ng‘iroq qilyapti?)" },
        ],
        pattern: "Hello, this is + name. Can I speak to + name, please?",
      },
      {
        t: "explain",
        head: { en: "When the person isn't there", ru: "Когда нужного человека нет", uz: "Kerakli odam bo‘lmasa" },
        body: {
          en: "If the person can't come to the phone, explain with the Present Continuous: He's not here right now. She's having a shower. Then offer to take a message. The caller can leave a message or say I'll call back later. Strategy: speak slowly, spell names letter by letter and say phone numbers in small groups.",
          ru: "Если человек не может подойти, объясните это с помощью Present Continuous: He's not here right now. She's having a shower. Затем предложите принять сообщение. Звонящий может оставить сообщение или сказать I'll call back later (перезвоню позже). Совет: говорите медленно, называйте имена по буквам, а номера телефонов — небольшими группами цифр.",
          uz: "Agar odam telefonga kela olmasa, buni Present Continuous bilan tushuntiring: He's not here right now. She's having a shower. Keyin xabar qabul qilishni taklif qiling. Qo‘ng‘iroq qiluvchi xabar qoldirishi yoki I'll call back later (keyinroq qayta qo‘ng‘iroq qilaman) deyishi mumkin. Maslahat: sekin gapiring, ismlarni harfma-harf ayting, telefon raqamlarini kichik guruhlarga bo‘lib ayting.",
        },
        rules: [
          { en: "Sorry, he's not here right now. / She's busy at the moment.", ru: "Sorry, he's not here right now. (Извините, его сейчас нет.) / She's busy at the moment. (Она сейчас занята.)", uz: "Sorry, he's not here right now. (Kechirasiz, u hozir yo‘q.) / She's busy at the moment. (U hozir band.)" },
          { en: "Can I take a message? (I write it) · Can I leave a message? (you give it)", ru: "Can I take a message? — Что-нибудь передать? (записываю я) · Can I leave a message? — Можно оставить сообщение? (оставляете вы)", uz: "Can I take a message? — Biror narsa yetkazaymi? (men yozib olaman) · Can I leave a message? — Xabar qoldirsam bo‘ladimi? (siz qoldirasiz)" },
          { en: "I'll call back later. · Thanks. Bye!", ru: "I'll call back later. — Я перезвоню позже. · Thanks. Bye! — Спасибо. Пока!", uz: "I'll call back later. — Keyinroq qayta qo‘ng‘iroq qilaman. · Thanks. Bye! — Rahmat. Xayr!" },
          { en: "Don't say “Wait!” — it sounds rude. Say “Just a moment, please.”", ru: "Не говорите «Wait!» — это звучит грубо. Говорите «Just a moment, please».", uz: "“Wait!” demang — qo‘pol eshitiladi. “Just a moment, please” deng." },
        ],
      },
      {
        t: "examples",
        items: [
          {
            en: "Hello, this is Dilnoza.", tr: { ru: "Алло, это Дильноза.", uz: "Allo, bu Dilnoza." }, hl: "this is",
            note: { en: "On the phone: this is + your name.", ru: "По телефону: this is + ваше имя.", uz: "Telefonda: this is + ismingiz." },
          },
          { en: "Can I speak to Mr Karimov, please?", tr: { ru: "Можно поговорить с господином Каримовым, пожалуйста?", uz: "Janob Karimov bilan gaplashsam bo‘ladimi?" }, hl: "Can I speak to" },
          { en: "Speaking.", tr: { ru: "Я слушаю. (Это я.)", uz: "Eshitaman. (Bu menman.)" }, hl: "Speaking" },
          { en: "Who's calling, please?", tr: { ru: "Кто звонит, скажите, пожалуйста?", uz: "Kim qo‘ng‘iroq qilyapti, iltimos?" }, hl: "Who's calling" },
          { en: "Just a moment, please.", tr: { ru: "Минуточку, пожалуйста.", uz: "Bir daqiqa, iltimos." }, hl: "Just a moment" },
          { en: "Sorry, he's not here right now.", tr: { ru: "Извините, его сейчас нет.", uz: "Kechirasiz, u hozir yo‘q." }, hl: "he's not here right now" },
          { en: "She's having a shower at the moment.", tr: { ru: "Она сейчас в душе.", uz: "U hozir dush qabul qilyapti." }, hl: "She's having a shower" },
          { en: "Can I take a message?", tr: { ru: "Что-нибудь передать?", uz: "Biror narsa yetkazaymi?" }, hl: "take a message" },
          {
            en: "Can you tell him Timur called?", tr: { ru: "Передайте ему, пожалуйста, что звонил Тимур.", uz: "Unga Temur qo‘ng‘iroq qilganini aytib qo‘ya olasizmi?" }, hl: "tell him",
            note: { en: "called = past of call. Just learn it as a phrase for now.", ru: "called — прошедшее время от call. Пока просто запомните фразу целиком.", uz: "called — call ning o‘tgan zamon shakli. Hozircha iborani butunligicha yodlang." },
          },
          { en: "OK, thanks. I'll call back later.", tr: { ru: "Хорошо, спасибо. Я перезвоню позже.", uz: "Xo‘p, rahmat. Keyinroq qayta qo‘ng‘iroq qilaman." }, hl: "I'll call back later" },
          { en: "Sorry, I think you have the wrong number.", tr: { ru: "Извините, кажется, вы ошиблись номером.", uz: "Kechirasiz, menimcha, siz noto‘g‘ri raqam terdingiz." }, hl: "wrong number" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "call", ipa: "/kɔːl/", pos: "verb", def: { en: "phone someone", ru: "позвонить кому-то", uz: "kimgadir qo‘ng‘iroq qilmoq" }, tr: { ru: "звонить", uz: "qo‘ng‘iroq qilmoq" }, ex: "I call my grandmother every Sunday.", exTr: { ru: "Я звоню бабушке каждое воскресенье.", uz: "Har yakshanba buvimga qo‘ng‘iroq qilaman." } },
          { w: "call back", ipa: "/ˌkɔːl ˈbæk/", pos: "phrase", def: { en: "phone again later", ru: "позвонить снова позже", uz: "keyinroq yana qo‘ng‘iroq qilmoq" }, tr: { ru: "перезвонить", uz: "qayta qo‘ng‘iroq qilmoq" }, ex: "She's busy. Can you call back in an hour?", exTr: { ru: "Она занята. Можете перезвонить через час?", uz: "U band. Bir soatdan keyin qayta qo‘ng‘iroq qila olasizmi?" } },
          { w: "speak to", ipa: "/ˈspiːk tə/", pos: "phrase", def: { en: "talk with someone", ru: "говорить с кем-то", uz: "kim bilandir gaplashmoq" }, tr: { ru: "поговорить с", uz: "bilan gaplashmoq" }, ex: "Can I speak to Olga, please?", exTr: { ru: "Можно Ольгу, пожалуйста?", uz: "Olga bilan gaplashsam bo‘ladimi?" } },
          { w: "speaking", ipa: "/ˈspiː.kɪŋ/", pos: "phrase", def: { en: "on the phone: “I am the person you want”", ru: "по телефону: «это я, тот, кто вам нужен»", uz: "telefonda: “siz so‘ragan odam menman”" }, tr: { ru: "это я, слушаю", uz: "bu menman" }, ex: "Can I speak to Anna? — Speaking.", exTr: { ru: "Можно Анну? — Это я.", uz: "Anna bilan gaplashsam bo‘ladimi? — Bu menman." } },
          { w: "just a moment", ipa: "/ˌdʒʌst ə ˈməʊ.mənt/", pos: "phrase", def: { en: "please wait a little", ru: "подождите немного", uz: "biroz kuting" }, tr: { ru: "минуточку", uz: "bir daqiqa" }, ex: "Just a moment, please. I'm getting him.", exTr: { ru: "Минуточку, пожалуйста. Сейчас позову его.", uz: "Bir daqiqa, iltimos. Hozir uni chaqiraman." } },
          { w: "hold on", ipa: "/ˌhəʊld ˈɒn/", pos: "phrase", def: { en: "wait on the phone", ru: "подождать у телефона", uz: "telefonda kutib turmoq" }, tr: { ru: "не вешайте трубку", uz: "kutib turing" }, ex: "Hold on, please. She's coming.", exTr: { ru: "Подождите, пожалуйста. Она идёт.", uz: "Kutib turing, iltimos. U kelyapti." } },
          { w: "take a message", ipa: "/ˌteɪk ə ˈmes.ɪdʒ/", pos: "phrase", def: { en: "write down words for another person", ru: "записать слова для другого человека", uz: "boshqa odam uchun so‘zlarni yozib olmoq" }, tr: { ru: "принять сообщение", uz: "xabarni yozib olmoq" }, ex: "He's out. Can I take a message?", exTr: { ru: "Его нет. Что-нибудь передать?", uz: "U yo‘q. Biror narsa yetkazaymi?" } },
          { w: "leave a message", ipa: "/ˌliːv ə ˈmes.ɪdʒ/", pos: "phrase", def: { en: "give words for another person to hear later", ru: "оставить слова, которые человек услышит позже", uz: "keyinroq eshitishi uchun so‘z qoldirmoq" }, tr: { ru: "оставить сообщение", uz: "xabar qoldirmoq" }, ex: "Can I leave a message for Timur?", exTr: { ru: "Можно оставить сообщение для Тимура?", uz: "Temur uchun xabar qoldirsam bo‘ladimi?" } },
          { w: "wrong number", ipa: "/ˌrɒŋ ˈnʌm.bə/", pos: "phrase", def: { en: "a phone number that is not correct", ru: "неправильный номер телефона", uz: "noto‘g‘ri telefon raqami" }, tr: { ru: "не тот номер", uz: "noto‘g‘ri raqam" }, ex: "Sorry, wrong number.", exTr: { ru: "Извините, ошиблись номером.", uz: "Kechirasiz, raqam noto‘g‘ri." } },
          { w: "busy", ipa: "/ˈbɪz.i/", pos: "adjective", def: { en: "with a lot to do; not free", ru: "занятый, не свободный", uz: "ishi ko‘p, bo‘sh emas" }, tr: { ru: "занятой", uz: "band" }, ex: "I'm busy right now. I'll call you later.", exTr: { ru: "Я сейчас занят. Перезвоню позже.", uz: "Hozir bandman. Keyinroq qo‘ng‘iroq qilaman." } },
          { w: "later", ipa: "/ˈleɪ.tə/", pos: "adverb", def: { en: "after now, at another time", ru: "после, в другое время", uz: "keyinroq, boshqa vaqtda" }, tr: { ru: "позже", uz: "keyinroq" }, ex: "See you later!", exTr: { ru: "Увидимся позже!", uz: "Keyinroq ko‘rishamiz!" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Mrs Rahimova", voice: "f2", text: "Hello?", tr: { ru: "Алло?", uz: "Allo?" } },
          { who: "Timur", voice: "m", text: "Hello, this is Timur. Can I speak to Madina, please?", tr: { ru: "Здравствуйте, это Тимур. Можно Мадину, пожалуйста?", uz: "Assalomu alaykum, bu Temur. Madina bilan gaplashsam bo‘ladimi?" } },
          { who: "Mrs Rahimova", voice: "f2", text: "Just a moment, Timur… Sorry, she's not here right now. She's at the gym.", tr: { ru: "Минуточку, Тимур… Извини, её сейчас нет. Она в спортзале.", uz: "Bir daqiqa, Temur… Kechirasan, u hozir yo‘q. U sport zalida." } },
          { who: "Timur", voice: "m", text: "Oh, OK. Can I leave a message?", tr: { ru: "А, понятно. Можно оставить сообщение?", uz: "Ha, tushunarli. Xabar qoldirsam bo‘ladimi?" } },
          { who: "Mrs Rahimova", voice: "f2", text: "Of course.", tr: { ru: "Конечно.", uz: "Albatta." } },
          { who: "Timur", voice: "m", text: "Can you tell her the English class is at five tomorrow?", tr: { ru: "Передайте ей, пожалуйста, что урок английского завтра в пять.", uz: "Unga ertaga ingliz tili darsi soat beshda ekanini aytib qo‘ya olasizmi?" } },
          { who: "Mrs Rahimova", voice: "f2", text: "Yes, no problem.", tr: { ru: "Да, конечно.", uz: "Ha, albatta." } },
          { who: "Timur", voice: "m", text: "Thank you. I'll call back later. Goodbye!", tr: { ru: "Спасибо. Я перезвоню позже. До свидания!", uz: "Rahmat. Keyinroq qayta qo‘ng‘iroq qilaman. Xayr!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Hello, I am Aziz.", right: "Hello, this is Aziz.",
            why: { en: "On the phone, say who you are with “this is”.", ru: "По телефону представляются словами «this is».", uz: "Telefonda o‘zingizni “this is” bilan tanishtirasiz." },
          },
          {
            wrong: "Allo?", right: "Hello?",
            why: { en: "English speakers answer the phone with Hello?", ru: "Англоговорящие отвечают на звонок словом Hello?, а не «Алло».", uz: "Ingliz tilida telefonga “Allo” emas, Hello? deb javob beriladi." },
          },
          {
            wrong: "Wait!", right: "Just a moment, please.",
            why: { en: "“Wait!” sounds like an order. Just a moment, please is polite.", ru: "«Wait!» звучит как приказ. Just a moment, please — вежливо.", uz: "“Wait!” buyruqdek eshitiladi. Just a moment, please — xushmuomala." },
          },
          {
            wrong: "Can I take message?", right: "Can I take a message?",
            why: { en: "message needs the article a.", ru: "Перед message нужен артикль a.", uz: "message oldidan a artikli kerak." },
          },
          {
            wrong: "I call back later.", right: "I'll call back later.",
            why: { en: "For a promise about later, use I'll (I will).", ru: "Для обещания на будущее нужно I'll (I will).", uz: "Keyingi vaqt uchun va’da berishda I'll (I will) ishlatiladi." },
          },
          {
            wrong: "Who are you?", right: "Who's calling, please?",
            why: { en: "“Who are you?” is rude on the phone.", ru: "«Who are you?» по телефону звучит грубо.", uz: "Telefonda “Who are you?” qo‘pol eshitiladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-phone-call-e1", kind: "mc",
          instr: { en: "Choose the best phrase.", ru: "Выберите лучший вариант.", uz: "Eng mos iborani tanlang." },
          prompt: "You call your friend's house. What do you say first?",
          options: ["Hello, this is Anna.", "Hello, I am Anna.", "Allo, Anna here is."], answer: 0,
          wrong: {
            1: { en: "On the phone we say this is, not I am.", ru: "По телефону говорят this is, а не I am.", uz: "Telefonda I am emas, this is deyiladi." },
            2: { en: "Allo is not English, and the word order is wrong.", ru: "Allo — не английское слово, и порядок слов неверный.", uz: "Allo inglizcha emas, so‘z tartibi ham noto‘g‘ri." },
          },
          hint: { en: "this is + name.", ru: "this is + имя.", uz: "this is + ism." },
          why: { en: "Hello, this is Anna. — the normal way to start a call.", ru: "Hello, this is Anna. — обычное начало звонка.", uz: "Hello, this is Anna. — qo‘ng‘iroqning odatiy boshlanishi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-phone-call-e2", kind: "mc",
          instr: { en: "Choose the best reply.", ru: "Выберите лучший ответ.", uz: "Eng mos javobni tanlang." },
          prompt: "Can I speak to Aziz, please? (Aziz isn't at home.)",
          options: ["Sorry, he's not here right now.", "No.", "He not here."], answer: 0,
          wrong: {
            1: { en: "Correct but not polite. Add a full, kind answer.", ru: "Правильно, но невежливо. Ответьте полным, вежливым предложением.", uz: "To‘g‘ri, lekin xushmuomala emas. To‘liq, muloyim javob bering." },
            2: { en: "The verb is missing: he's (he is).", ru: "Не хватает глагола: he's (he is).", uz: "Fe’l yetishmaydi: he's (he is)." },
          },
          hint: { en: "Polite + full sentence.", ru: "Вежливо и полным предложением.", uz: "Xushmuomala va to‘liq gap." },
          why: { en: "Sorry, he's not here right now. — polite and correct.", ru: "Sorry, he's not here right now. — вежливо и правильно.", uz: "Sorry, he's not here right now. — xushmuomala va to‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-phone-call-e3", kind: "match",
          instr: { en: "Match the phrase with its meaning.", ru: "Соедините фразу с её значением.", uz: "Iborani ma’nosi bilan moslang." },
          pairs: [
            { en: "Just a moment.", m: { en: "Please wait a little.", ru: "Подождите немного.", uz: "Biroz kuting." } },
            { en: "Can I take a message?", m: { en: "I can write down your words.", ru: "Я могу записать, что передать.", uz: "So‘zlaringizni yozib olishim mumkin." } },
            { en: "I'll call back later.", m: { en: "I will phone again.", ru: "Я позвоню ещё раз.", uz: "Yana qo‘ng‘iroq qilaman." } },
            { en: "Speaking.", m: { en: "I am the person you want.", ru: "Это я, тот, кто вам нужен.", uz: "Siz so‘ragan odam menman." } },
            { en: "Wrong number.", m: { en: "You called the wrong person.", ru: "Вы попали не туда.", uz: "Siz boshqa odamga qo‘ng‘iroq qildingiz." } },
          ],
          hint: { en: "Think about when people say each phrase.", ru: "Подумайте, когда говорят каждую фразу.", uz: "Har bir ibora qachon aytilishini o‘ylang." },
          why: { en: "These five phrases are the core of a simple phone call.", ru: "Эти пять фраз — основа простого телефонного разговора.", uz: "Bu beshta ibora oddiy telefon suhbatining asosi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-phone-call-e4", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "Hello, ___ is Dilnoza. Can I speak to Olga, please?",
          answer: ["this"],
          tr: { ru: "Здравствуйте, это Дильноза. Можно Ольгу, пожалуйста?", uz: "Assalomu alaykum, bu Dilnoza. Olga bilan gaplashsam bo‘ladimi?" },
          hint: { en: "On the phone: ___ is + name.", ru: "По телефону: ___ is + имя.", uz: "Telefonda: ___ is + ism." },
          why: { en: "Hello, this is Dilnoza.", ru: "Hello, this is Dilnoza. — так представляются по телефону.", uz: "Hello, this is Dilnoza. — telefonda shunday tanishtiriladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-phone-call-e5", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "I'm sorry, she's busy at the moment. Can I take a ___?",
          answer: ["message"],
          tr: { ru: "Извините, она сейчас занята. Что-нибудь передать?", uz: "Kechirasiz, u hozir band. Biror narsa yetkazaymi?" },
          hint: { en: "take a m…", ru: "take a m…", uz: "take a m…" },
          why: { en: "Can I take a message? = I can write it down for her.", ru: "Can I take a message? — Я могу записать для неё.", uz: "Can I take a message? — Uning uchun yozib olishim mumkin." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-phone-call-e6", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "OK, thanks. I'll call ___ later.",
          answer: ["back"],
          tr: { ru: "Хорошо, спасибо. Я перезвоню позже.", uz: "Xo‘p, rahmat. Keyinroq qayta qo‘ng‘iroq qilaman." },
          hint: { en: "call ___ = phone again.", ru: "call ___ = позвонить снова.", uz: "call ___ = yana qo‘ng‘iroq qilmoq." },
          why: { en: "call back = phone again.", ru: "call back — перезвонить.", uz: "call back — qayta qo‘ng‘iroq qilmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-phone-call-e7", kind: "order", instr: ORDER,
          words: ["I'm", "calling", "about", "the", "English", "class"],
          tr: { ru: "Я звоню насчёт урока английского.", uz: "Ingliz tili darsi haqida qo‘ng‘iroq qilyapman." },
          hint: { en: "I'm + calling + about + topic.", ru: "I'm + calling + about + тема.", uz: "I'm + calling + about + mavzu." },
          why: { en: "I'm calling about the English class. — say why you are calling.", ru: "I'm calling about the English class. — так говорят, зачем звонят.", uz: "I'm calling about the English class. — nima uchun qo‘ng‘iroq qilayotganingizni shunday aytasiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-phone-call-e8", kind: "order", instr: ORDER,
          words: ["She's", "having", "a", "shower", "at", "the", "moment"], extra: ["has"],
          tr: { ru: "Она сейчас в душе.", uz: "U hozir dush qabul qilyapti." },
          hint: { en: "Present Continuous. One word is extra.", ru: "Present Continuous. Одно слово лишнее.", uz: "Present Continuous. Bitta so‘z ortiqcha." },
          why: { en: "She's having a shower at the moment. — have a shower is an action, so -ing is fine.", ru: "She's having a shower at the moment. — have a shower — действие, поэтому -ing возможно.", uz: "She's having a shower at the moment. — have a shower harakat, shuning uchun -ing mumkin." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-phone-call-e9", kind: "fix", instr: FIX,
          sentence: "Can I speak at Timur, please?", at: 3, answer: ["to"],
          hint: { en: "speak + which preposition?", ru: "speak + какой предлог?", uz: "speak + qaysi predlog?" },
          why: { en: "speak to someone: Can I speak to Timur, please?", ru: "speak to someone: Can I speak to Timur, please?", uz: "speak to someone: Can I speak to Timur, please?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-phone-call-e10", kind: "fix", instr: FIX,
          sentence: "Thank you. I call back later.", at: 2, answer: ["I'll"],
          hint: { en: "A promise about later.", ru: "Обещание на будущее.", uz: "Kelajak uchun va’da." },
          why: { en: "I'll call back later. — I'll = I will.", ru: "I'll call back later. — I'll = I will.", uz: "I'll call back later. — I'll = I will." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-phone-call-e11", kind: "mc",
          instr: { en: "Choose the polite reply.", ru: "Выберите вежливый ответ.", uz: "Xushmuomala javobni tanlang." },
          prompt: "Someone asks for your father. He is in the next room. You say:",
          options: ["Wait!", "Just a moment, please.", "Who are you?"], answer: 1,
          wrong: {
            0: { en: "Wait! sounds like an order.", ru: "Wait! звучит как приказ.", uz: "Wait! buyruqdek eshitiladi." },
            2: { en: "Who are you? is rude. Say Who's calling, please?", ru: "Who are you? грубо. Скажите Who's calling, please?", uz: "Who are you? qo‘pol. Who's calling, please? deng." },
          },
          hint: { en: "Polite phrase for “wait”.", ru: "Вежливая фраза вместо «подождите».", uz: "“Kuting” ning xushmuomala shakli." },
          why: { en: "Just a moment, please. — polite.", ru: "Just a moment, please. — вежливо.", uz: "Just a moment, please. — xushmuomala." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-phone-call-e12", kind: "listen", instr: LISTEN,
          say: "Hello, this is Olga. Can I speak to Anna, please? — Sorry, Olga, she's not here right now. She's at the bank.",
          prompt: "Where is Anna?",
          options: ["At home", "At the bank", "At work"], answer: 1,
          wrong: { 0: { en: "She's not here — so not at home.", ru: "She's not here — значит, не дома.", uz: "She's not here — demak, uyda emas." } },
          hint: { en: "Listen to the last sentence.", ru: "Слушайте последнее предложение.", uz: "Oxirgi gapga quloq soling." },
          why: { en: "She's at the bank.", ru: "She's at the bank — она в банке.", uz: "She's at the bank — u bankda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-phone-call-e13", kind: "listen", instr: LISTEN,
          say: "Can I leave a message? Please tell Anna the party is on Friday at seven. Thanks!",
          prompt: "What is the message?",
          options: ["The party is on Friday.", "The party is on Saturday.", "Anna must call the bank."], answer: 0,
          hint: { en: "Listen for a day.", ru: "Слушайте день недели.", uz: "Hafta kuniga quloq soling." },
          why: { en: "…the party is on Friday at seven.", ru: "…the party is on Friday at seven — вечеринка в пятницу в семь.", uz: "…the party is on Friday at seven — bazm juma kuni soat yettida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-phone-call-e14", kind: "dict", instr: DICT,
          say: "Can I speak to Timur, please?",
          answer: ["Can I speak to Timur, please?", "Can I speak to Timur please?"],
          hint: { en: "Six words. A polite question.", ru: "Шесть слов. Вежливый вопрос.", uz: "Oltita so‘z. Xushmuomala savol." },
          why: { en: "Can I speak to Timur, please?", ru: "Can I speak to Timur, please? — Можно Тимура, пожалуйста?", uz: "Can I speak to Timur, please? — Temur bilan gaplashsam bo‘ladimi?" },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you are Sara. You call Tom's home, but Tom is not there. Read Sara's lines aloud.",
          ru: "Ролевая игра: вы — Сара. Вы звоните Тому домой, но его нет. Прочитайте вслух реплики Сары.",
          uz: "Rolli o‘yin: siz Sarasiz. Tomning uyiga qo‘ng‘iroq qilasiz, lekin Tom uyda yo‘q. Saraning so‘zlarini ovoz chiqarib o‘qing.",
        },
        lines: [
          { who: "Tom's dad", voice: "m2", text: "Hello?", tr: { ru: "Алло?", uz: "Allo?" } },
          { who: "Sara", voice: "f", text: "Hello, this is Sara. Can I speak to Tom, please?", tr: { ru: "Здравствуйте, это Сара. Можно Тома, пожалуйста?", uz: "Assalomu alaykum, bu Sara. Tom bilan gaplashsam bo‘ladimi?" } },
          { who: "Tom's dad", voice: "m2", text: "Sorry, Sara, he's not here right now. He's playing football.", tr: { ru: "Извини, Сара, его сейчас нет. Он играет в футбол.", uz: "Kechirasan, Sara, u hozir yo‘q. Futbol o‘ynayapti." } },
          { who: "Sara", voice: "f", text: "Oh, OK. Can I leave a message?", tr: { ru: "А, понятно. Можно оставить сообщение?", uz: "Ha, tushunarli. Xabar qoldirsam bo‘ladimi?" } },
          { who: "Tom's dad", voice: "m2", text: "Of course. Just a moment, I need a pen… OK.", tr: { ru: "Конечно. Минуточку, нужна ручка… Готово.", uz: "Albatta. Bir daqiqa, ruchka kerak… Bo‘ldi." } },
          { who: "Sara", voice: "f", text: "Please tell him the test is on Monday. I'll call back later. Thank you! Bye!", tr: { ru: "Передайте ему, пожалуйста, что тест в понедельник. Я перезвоню позже. Спасибо! До свидания!", uz: "Iltimos, unga test dushanba kuni ekanini ayting. Keyinroq qayta qo‘ng‘iroq qilaman. Rahmat! Xayr!" } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "You answer the phone at home. A caller wants to speak to your brother, but he isn't there. Write the dialogue (6–8 short lines): say why he can't come to the phone and take a message.",
          ru: "Вы отвечаете на звонок дома. Звонящий хочет поговорить с вашим братом, но его нет. Напишите диалог (6–8 коротких реплик): объясните, почему он не может подойти, и примите сообщение.",
          uz: "Uyda telefonga javob beryapsiz. Qo‘ng‘iroq qiluvchi akangiz bilan gaplashmoqchi, lekin u uyda yo‘q. Dialog yozing (6–8 ta qisqa gap): nega u telefonga kela olmasligini ayting va xabarni yozib oling.",
        },
        tips: [
          { en: "Use the Present Continuous to explain: He's playing football.", ru: "Объясняйте с помощью Present Continuous: He's playing football.", uz: "Present Continuous bilan tushuntiring: He's playing football." },
          { en: "Use the phone phrases: This is…, Just a moment, Can I take a message?", ru: "Используйте телефонные фразы: This is…, Just a moment, Can I take a message?", uz: "Telefon iboralarini ishlating: This is…, Just a moment, Can I take a message?" },
        ],
        model: "A: Hello? B: Hello, this is Kamol. Can I speak to Bobur, please? A: Sorry, he's not here right now. He's playing football in the park. Can I take a message? B: Yes, please. Tell him the match is on Saturday. A: OK, no problem. B: Thanks. Bye!",
        modelTr: {
          ru: "A: Алло? B: Здравствуйте, это Камол. Можно Бобура, пожалуйста? A: Извините, его сейчас нет. Он играет в футбол в парке. Что-нибудь передать? B: Да, пожалуйста. Скажите ему, что матч в субботу. A: Хорошо, без проблем. B: Спасибо. Пока!",
          uz: "A: Allo? B: Assalomu alaykum, bu Kamol. Bobur bilan gaplashsam bo‘ladimi? A: Kechirasiz, u hozir yo‘q. U bog‘da futbol o‘ynayapti. Biror narsa yetkazaymi? B: Ha, iltimos. Unga o‘yin shanba kuni ekanini ayting. A: Xo‘p, albatta. B: Rahmat. Xayr!",
        },
      },
    ],
    quiz: [
      {
        id: "a1-phone-call-q1", kind: "mc",
        instr: { en: "Choose the best phrase.", ru: "Выберите лучший вариант.", uz: "Eng mos iborani tanlang." },
        prompt: "How do you start a phone call?",
        options: ["Hello, this is Timur.", "Hello, I am Timur speaking you.", "Allo, here Timur."], answer: 0,
        hint: { en: "this is + name.", ru: "this is + имя.", uz: "this is + ism." },
        why: { en: "Hello, this is Timur. — say who you are with this is.", ru: "Hello, this is Timur. — по телефону представляются через this is.", uz: "Hello, this is Timur. — telefonda this is bilan tanishtiriladi." },
      },
      {
        id: "a1-phone-call-q2", kind: "fill",
        instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
        prompt: "Can I ___ to Madina, please?",
        answer: ["speak", "talk"],
        tr: { ru: "Можно Мадину, пожалуйста?", uz: "Madina bilan gaplashsam bo‘ladimi?" },
        hint: { en: "___ to = talk with.", ru: "___ to = поговорить с.", uz: "___ to = bilan gaplashmoq." },
        why: { en: "Can I speak to…, please? — the standard phrase.", ru: "Can I speak to…, please? — стандартная фраза.", uz: "Can I speak to…, please? — odatiy ibora." },
      },
      {
        id: "a1-phone-call-q3", kind: "mc",
        instr: { en: "Choose the best reply.", ru: "Выберите лучший ответ.", uz: "Eng mos javobni tanlang." },
        prompt: "Can I speak to Aziz? (Aziz is at work.)",
        options: ["Sorry, he's not here right now. Can I take a message?", "No Aziz.", "Aziz is not. Bye."], answer: 0,
        hint: { en: "Polite, full sentences, and an offer.", ru: "Вежливо, полными предложениями и с предложением помощи.", uz: "Xushmuomala, to‘liq gaplar va taklif bilan." },
        why: { en: "Explain politely and offer to take a message.", ru: "Вежливо объясните и предложите принять сообщение.", uz: "Muloyimlik bilan tushuntiring va xabarni yozib olishni taklif qiling." },
      },
      {
        id: "a1-phone-call-q4", kind: "fill",
        instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
        prompt: "Just a ___, please. I'm getting her.",
        answer: ["moment", "minute", "second"],
        tr: { ru: "Минуточку, пожалуйста. Сейчас позову её.", uz: "Bir daqiqa, iltimos. Hozir uni chaqiraman." },
        hint: { en: "Please wait a little.", ru: "Подождите немного.", uz: "Biroz kuting." },
        why: { en: "Just a moment, please. — the polite way to say “wait”.", ru: "Just a moment, please. — вежливое «подождите».", uz: "Just a moment, please. — “kuting” ning xushmuomala shakli." },
      },
      {
        id: "a1-phone-call-q5", kind: "order", instr: ORDER,
        words: ["I'm", "calling", "about", "the", "party"],
        tr: { ru: "Я звоню насчёт вечеринки.", uz: "Bazm haqida qo‘ng‘iroq qilyapman." },
        hint: { en: "I'm + calling + about…", ru: "I'm + calling + about…", uz: "I'm + calling + about…" },
        why: { en: "I'm calling about the party.", ru: "I'm calling about the party. — Я звоню насчёт вечеринки.", uz: "I'm calling about the party. — Bazm haqida qo‘ng‘iroq qilyapman." },
      },
    ],
  },
];
