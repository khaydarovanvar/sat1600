/* English Academy · unit b1-u2 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "b1-pastcont", level: "b1", unit: "b1-u2", title: "Past Continuous",
    mins: 20, skills: ["grammar", "listening", "speaking"],
    goal: {
      en: "You will be able to set the scene of a story, describe actions in progress and interrupted actions with the Past Continuous, choose between it and the Past Simple, and make polite requests with I was wondering if…",
      ru: "Вы научитесь описывать фон истории, действия в процессе и прерванные действия с помощью Past Continuous, выбирать между ним и Past Simple, а также вежливо просить с помощью I was wondering if…",
      uz: "Siz Past Continuous yordamida hikoyaning fonini, davom etayotgan va bo‘lingan harakatlarni tasvirlashni, uni Past Simple bilan farqlashni hamda I was wondering if… orqali muloyim iltimos qilishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "was / were + -ing: the scene of a story", ru: "was / were + -ing: фон истории", uz: "was / were + -ing: hikoyaning foni" },
        body: {
          en: "The Past Continuous describes an action that was in progress at a moment in the past. It does not tell us whether the action finished. In stories we use it for the background — what was happening around the main events: It was a cold evening. Snow was falling and people were hurrying home. Think of it as the camera showing the scene before the action starts.",
          ru: "Past Continuous описывает действие, которое длилось в определённый момент в прошлом. Оно не сообщает, закончилось ли действие. В рассказах это время используют для фона — того, что происходило вокруг главных событий: It was a cold evening. Snow was falling and people were hurrying home. Представьте камеру, которая показывает обстановку до начала действия.",
          uz: "Past Continuous o‘tmishdagi muayyan paytda davom etayotgan harakatni bildiradi. U harakat tugagan-tugamaganini aytmaydi. Hikoyalarda bu zamon fon uchun ishlatiladi — asosiy voqealar atrofida nima bo‘layotganini ko‘rsatadi: It was a cold evening. Snow was falling and people were hurrying home. Buni harakat boshlanishidan oldin manzarani ko‘rsatayotgan kamera deb tasavvur qiling.",
        },
        rules: [
          {
            en: "+ I / he / she / it + was + V-ing; you / we / they + were + V-ing: She was reading. They were waiting.",
            ru: "+ I / he / she / it + was + V-ing; you / we / they + were + V-ing: She was reading. They were waiting.",
            uz: "+ I / he / she / it + was + V-ing; you / we / they + were + V-ing: She was reading. They were waiting.",
          },
          {
            en: "− wasn't / weren't + V-ing: We weren't listening. ? Was / Were + subject + V-ing …? What were you doing at ten?",
            ru: "− wasn't / weren't + V-ing: We weren't listening. ? Was / Were + подлежащее + V-ing …? What were you doing at ten?",
            uz: "− wasn't / weren't + V-ing: We weren't listening. ? Was / Were + ega + V-ing …? What were you doing at ten?",
          },
          {
            en: "An action in progress at a time in the past: At eight o'clock I was having dinner (I started before eight and continued after).",
            ru: "Действие в процессе в определённый момент прошлого: At eight o'clock I was having dinner (начал до восьми и продолжал после).",
            uz: "O‘tmishning muayyan paytida davom etayotgan harakat: At eight o'clock I was having dinner (soat sakkizdan oldin boshlagan va keyin ham davom etgan).",
          },
          {
            en: "Two long actions at the same time, often with while: While I was cooking, my sister was doing her homework.",
            ru: "Два длительных действия одновременно, часто с while: While I was cooking, my sister was doing her homework.",
            uz: "Bir vaqtda sodir bo‘layotgan ikki uzoq harakat, ko‘pincha while bilan: While I was cooking, my sister was doing her homework.",
          },
        ],
        pattern: "I / he / she / it + was + V-ing · you / we / they + were + V-ing",
      },
      {
        t: "explain",
        head: { en: "Interrupted actions, the Past Simple and state verbs", ru: "Прерванные действия, Past Simple и глаголы состояния", uz: "Bo‘lingan harakatlar, Past Simple va holat fe’llari" },
        body: {
          en: "A long action in the Past Continuous is often interrupted by a short action in the Past Simple: I was walking home when it started to rain. Compare: When Dad came home, we were having dinner (dinner had already begun) and When Dad came home, we had dinner (first he came, then we ate). The Past Continuous also makes a request softer and more polite: I was wondering if you could help me sounds kinder than Can you help me?",
          ru: "Длительное действие в Past Continuous часто прерывается коротким действием в Past Simple: I was walking home when it started to rain. Сравните: When Dad came home, we were having dinner (ужин уже начался) и When Dad came home, we had dinner (сначала он пришёл, потом мы поужинали). Кроме того, Past Continuous делает просьбу мягче и вежливее: I was wondering if you could help me звучит деликатнее, чем Can you help me?",
          uz: "Past Continuous dagi uzoq harakat ko‘pincha Past Simple dagi qisqa harakat bilan bo‘linadi: I was walking home when it started to rain. Solishtiring: When Dad came home, we were having dinner (kechki ovqat allaqachon boshlangan edi) va When Dad came home, we had dinner (avval dadam keldi, keyin ovqatlandik). Bundan tashqari, Past Continuous iltimosni yumshoqroq va muloyimroq qiladi: I was wondering if you could help me jumlasi Can you help me? dan ko‘ra odobliroq eshitiladi.",
        },
        rules: [
          {
            en: "Long action (was / were + -ing) + when + short action (Past Simple): I was sleeping when the phone rang.",
            ru: "Длительное действие (was / were + -ing) + when + короткое действие (Past Simple): I was sleeping when the phone rang.",
            uz: "Uzoq harakat (was / were + -ing) + when + qisqa harakat (Past Simple): I was sleeping when the phone rang.",
          },
          {
            en: "while + long action, short action: While we were driving to Samarkand, the car broke down.",
            ru: "while + длительное действие, короткое действие: While we were driving to Samarkand, the car broke down.",
            uz: "while + uzoq harakat, qisqa harakat: While we were driving to Samarkand, the car broke down.",
          },
          {
            en: "When NOT to use it: a list of finished events, one after another, needs the Past Simple: I got up, had breakfast and left.",
            ru: "Когда НЕ использовать: цепочка законченных событий одно за другим требует Past Simple: I got up, had breakfast and left.",
            uz: "Qachon ishlatilMAYDI: ketma-ket sodir bo‘lgan tugallangan voqealar uchun Past Simple kerak: I got up, had breakfast and left.",
          },
          {
            en: "State verbs (know, want, like, love, believe, understand, need, belong, seem) are not normally used in the continuous: I knew the answer, not I was knowing.",
            ru: "Глаголы состояния (know, want, like, love, believe, understand, need, belong, seem) обычно не употребляются в длительной форме: I knew the answer, а не I was knowing.",
            uz: "Holat fe’llari (know, want, like, love, believe, understand, need, belong, seem) odatda davomli shaklda ishlatilmaydi: I knew the answer, I was knowing emas.",
          },
          {
            en: "Polite request: I was wondering if you could … / if I could … (the meaning is present, not past).",
            ru: "Вежливая просьба: I was wondering if you could … / if I could … (смысл относится к настоящему, а не к прошлому).",
            uz: "Muloyim iltimos: I was wondering if you could … / if I could … (ma’no o‘tmishga emas, hozirga tegishli).",
          },
        ],
        pattern: "was / were + V-ing … when + Past Simple",
      },
      {
        t: "examples",
        items: [
          { en: "At nine o'clock last night I was watching a film.", tr: { ru: "Вчера в девять вечера я смотрел фильм.", uz: "Kecha soat to‘qqizda men film ko‘rayotgan edim." }, hl: "was watching" },
          {
            en: "It was raining and the wind was blowing hard.", tr: { ru: "Шёл дождь, и дул сильный ветер.", uz: "Yomg‘ir yog‘ayotgan va kuchli shamol esayotgan edi." }, hl: "was raining",
            note: {
              en: "A typical background: the weather and the scene before the story begins.",
              ru: "Типичный фон: погода и обстановка до начала истории.",
              uz: "Odatiy fon: hikoya boshlanishidan oldingi ob-havo va manzara.",
            },
          },
          {
            en: "I was walking home when I met an old friend.", tr: { ru: "Я шёл домой, когда встретил старого друга.", uz: "Uyga ketayotgan edim, shunda eski do‘stimni uchratib qoldim." }, hl: "was walking",
            note: {
              en: "Long action (was walking) + short action (met).",
              ru: "Длительное действие (was walking) + короткое действие (met).",
              uz: "Uzoq harakat (was walking) + qisqa harakat (met).",
            },
          },
          { en: "While Madina was cooking, Timur was setting the table.", tr: { ru: "Пока Мадина готовила, Тимур накрывал на стол.", uz: "Madina ovqat pishirayotganda, Temur dasturxon tuzayotgan edi." }, hl: "While Madina was cooking" },
          { en: "When the teacher came in, the students were talking.", tr: { ru: "Когда вошёл учитель, ученики разговаривали.", uz: "O‘qituvchi kirganda, o‘quvchilar gaplashayotgan edi." }, hl: "were talking" },
          {
            en: "When the teacher came in, the students stood up.", tr: { ru: "Когда вошёл учитель, ученики встали.", uz: "O‘qituvchi kirganda, o‘quvchilar o‘rnidan turdi." }, hl: "stood up",
            note: {
              en: "Compare with the sentence before: here the actions happen one after the other, so both are Past Simple.",
              ru: "Сравните с предыдущим предложением: здесь действия идут одно за другим, поэтому оба в Past Simple.",
              uz: "Oldingi gap bilan solishtiring: bu yerda harakatlar ketma-ket sodir bo‘ladi, shuning uchun ikkalasi ham Past Simple da.",
            },
          },
          { en: "What were you doing when the lights went out?", tr: { ru: "Что ты делал, когда погас свет?", uz: "Chiroq o‘chganda nima qilayotgan eding?" }, hl: "What were you doing" },
          { en: "We weren't listening, so we didn't hear the announcement.", tr: { ru: "Мы не слушали, поэтому не услышали объявление.", uz: "Biz quloq solmayotgan edik, shuning uchun e’lonni eshitmadik." }, hl: "weren't listening" },
          { en: "I didn't know the way, so I asked a police officer.", tr: { ru: "Я не знал дороги, поэтому спросил полицейского.", uz: "Men yo‘lni bilmasdim, shuning uchun politsiyachidan so‘radim." }, hl: "didn't know" },
          {
            en: "I was wondering if you could lend me your notes.", tr: { ru: "Не мог бы ты одолжить мне свои конспекты?", uz: "Konspektlaringni berib turolmaysanmi, deb so‘ramoqchi edim." }, hl: "I was wondering if",
            note: {
              en: "A polite request about now. Use could after it, not can.",
              ru: "Вежливая просьба о настоящем. После неё используйте could, а не can.",
              uz: "Hozirgi payt haqidagi muloyim iltimos. Undan keyin can emas, could ishlating.",
            },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "suddenly", ipa: "/ˈsʌd.ən.li/", pos: "adverb", def: { en: "quickly and when you do not expect it", ru: "быстро и неожиданно", uz: "tez va kutilmaganda" }, tr: { ru: "внезапно, вдруг", uz: "to‘satdan, birdan" }, ex: "I was reading when suddenly the door opened.", exTr: { ru: "Я читал, когда вдруг открылась дверь.", uz: "Kitob o‘qiyotgan edim, birdan eshik ochildi." } },
          { w: "interrupt", ipa: "/ˌɪn.təˈrʌpt/", pos: "verb", def: { en: "to stop someone who is speaking or doing something", ru: "остановить человека, который говорит или что-то делает", uz: "gapirayotgan yoki biror ish qilayotgan odamni to‘xtatmoq" }, tr: { ru: "прерывать, перебивать", uz: "bo‘lmoq, gapini bo‘lmoq" }, ex: "Sorry to interrupt, but your taxi is here.", exTr: { ru: "Простите, что перебиваю, но ваше такси приехало.", uz: "Gapingizni bo‘lganim uchun uzr, taksingiz keldi." } },
          { w: "notice", ipa: "/ˈnəʊ.tɪs/", pos: "verb", def: { en: "to see or hear something and pay attention to it", ru: "увидеть или услышать что-то и обратить на это внимание", uz: "biror narsani ko‘rib yoki eshitib, unga e’tibor bermoq" }, tr: { ru: "замечать", uz: "payqamoq, sezmoq" }, ex: "While I was waiting for the bus, I noticed a strange man.", exTr: { ru: "Пока я ждал автобус, я заметил странного мужчину.", uz: "Avtobus kutayotganimda, g‘alati bir odamni payqab qoldim." } },
          { w: "crowded", ipa: "/ˈkraʊ.dɪd/", pos: "adjective", def: { en: "full of people", ru: "полный людей", uz: "odamlarga to‘la" }, tr: { ru: "переполненный, людный", uz: "gavjum, odam ko‘p" }, ex: "The market was crowded and everyone was shouting.", exTr: { ru: "На рынке было полно народу, и все кричали.", uz: "Bozor gavjum edi va hamma baqirayotgan edi." } },
          { w: "pour", ipa: "/pɔː/", pos: "verb", def: { en: "(of rain) to fall very heavily", ru: "(о дожде) идти очень сильно", uz: "(yomg‘ir haqida) juda qattiq yog‘moq" }, tr: { ru: "лить (как из ведра)", uz: "quyib yog‘moq" }, ex: "It was pouring when we left the cinema.", exTr: { ru: "Когда мы вышли из кинотеатра, лил дождь.", uz: "Kinoteatrdan chiqqanimizda yomg‘ir quyib yog‘ayotgan edi." } },
          { w: "shine", ipa: "/ʃaɪn/", pos: "verb", def: { en: "to give out bright light (shone, shone)", ru: "ярко светить (shone, shone)", uz: "yorqin nur sochmoq (shone, shone)" }, tr: { ru: "светить, сиять", uz: "charaqlamoq, porlamoq" }, ex: "The sun was shining and the birds were singing.", exTr: { ru: "Светило солнце, и пели птицы.", uz: "Quyosh charaqlab, qushlar sayrayotgan edi." } },
          { w: "wonder", ipa: "/ˈwʌn.də/", pos: "verb", def: { en: "to think about something because you want to know it", ru: "думать о чём-то, потому что хочется это узнать", uz: "biror narsani bilish istagida o‘ylamoq" }, tr: { ru: "интересоваться, задаваться вопросом", uz: "qiziqmoq, o‘ylanib qolmoq" }, ex: "I was wondering if I could leave early today.", exTr: { ru: "Можно ли мне сегодня уйти пораньше?", uz: "Bugun ertaroq ketsam maylimi, deb so‘ramoqchi edim." } },
          { w: "meanwhile", ipa: "/ˈmiːn.waɪl/", pos: "adverb", def: { en: "at the same time, while something else is happening", ru: "в то же время, пока происходит что-то другое", uz: "ayni paytda, boshqa narsa bo‘layotgan vaqtda" }, tr: { ru: "тем временем", uz: "shu orada" }, ex: "Dad was parking the car. Meanwhile, we were buying the tickets.", exTr: { ru: "Папа парковал машину. Тем временем мы покупали билеты.", uz: "Dadam mashinani to‘xtatayotgan edi. Shu orada biz chipta olayotgan edik." } },
          { w: "at that moment", ipa: "/ət ðæt ˈməʊ.mənt/", pos: "phrase", def: { en: "exactly then, at that time", ru: "именно тогда, в то самое время", uz: "aynan o‘sha paytda" }, tr: { ru: "в тот момент", uz: "o‘sha payt, o‘sha zahoti" }, ex: "At that moment, the phone rang.", exTr: { ru: "В тот момент зазвонил телефон.", uz: "O‘sha payt telefon jiringladi." } },
          { w: "drop", ipa: "/drɒp/", pos: "verb", def: { en: "to let something fall by accident", ru: "случайно уронить что-то", uz: "biror narsani bexosdan tushirib yubormoq" }, tr: { ru: "ронять", uz: "tushirib yubormoq" }, ex: "I was carrying the plates when I dropped one.", exTr: { ru: "Я нёс тарелки и уронил одну.", uz: "Likopchalarni ko‘tarib ketayotganimda bittasini tushirib yubordim." } },
          { w: "queue", ipa: "/kjuː/", pos: "noun", def: { en: "a line of people who are waiting for something", ru: "ряд людей, которые чего-то ждут", uz: "biror narsani kutib turgan odamlar qatori" }, tr: { ru: "очередь", uz: "navbat" }, ex: "We were standing in a long queue at the bank.", exTr: { ru: "Мы стояли в длинной очереди в банке.", uz: "Bankda uzun navbatda turgan edik." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "Timur, you look tired. What happened last night?", tr: { ru: "Тимур, ты выглядишь усталым. Что случилось вчера вечером?", uz: "Temur, charchagan ko‘rinasan. Kecha kechqurun nima bo‘ldi?" } },
          { who: "Timur", voice: "m", text: "Oh, it was a strange evening. I was walking home from the gym when it started to pour.", tr: { ru: "Ох, странный был вечер. Я шёл домой из спортзала, когда полил дождь.", uz: "E, g‘alati oqshom bo‘ldi. Sport zalidan uyga ketayotgan edim, birdan yomg‘ir quyib yubordi." } },
          { who: "Madina", voice: "f", text: "Did you have an umbrella?", tr: { ru: "У тебя был зонт?", uz: "Soyabonning bormidi?" } },
          { who: "Timur", voice: "m", text: "No! So I ran into a small café. It was really crowded. People were drinking tea and waiting for the rain to stop.", tr: { ru: "Нет! Поэтому я забежал в маленькое кафе. Там было очень людно. Люди пили чай и ждали, когда кончится дождь.", uz: "Yo‘q! Shuning uchun kichkina kafega yugurib kirdim. U yer juda gavjum edi. Odamlar choy ichib, yomg‘ir to‘xtashini kutayotgan edi." } },
          { who: "Madina", voice: "f", text: "And then?", tr: { ru: "А потом?", uz: "Keyin-chi?" } },
          { who: "Timur", voice: "m", text: "While I was standing in the queue, I noticed my old teacher at a table. She was reading a book.", tr: { ru: "Пока я стоял в очереди, я заметил за столиком свою старую учительницу. Она читала книгу.", uz: "Navbatda turganimda, bir stolda eski o‘qituvchimni ko‘rib qoldim. U kitob o‘qiyotgan edi." } },
          { who: "Madina", voice: "f", text: "Did you talk to her?", tr: { ru: "Ты с ней поговорил?", uz: "U bilan gaplashdingmi?" } },
          { who: "Timur", voice: "m", text: "Yes, we talked for two hours. Meanwhile, the rain stopped, but we didn't notice!", tr: { ru: "Да, мы проговорили два часа. Тем временем дождь кончился, но мы даже не заметили!", uz: "Ha, ikki soat gaplashdik. Shu orada yomg‘ir to‘xtadi, lekin biz sezmay ham qoldik!" } },
          { who: "Madina", voice: "f", text: "That's lovely. By the way, I was wondering if you could lend me your notes from Monday.", tr: { ru: "Как здорово. Кстати, не мог бы ты одолжить мне свои конспекты за понедельник?", uz: "Qanday yaxshi. Aytgancha, dushanbadagi konspektlaringni berib turolmaysanmi?" } },
          { who: "Timur", voice: "m", text: "Of course. I'll bring them tomorrow.", tr: { ru: "Конечно. Завтра принесу.", uz: "Albatta. Ertaga olib kelaman." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "While I walked home, it started to rain.", right: "While I was walking home, it started to rain.",
            why: {
              en: "After while we usually describe a long action in progress, so use was / were + -ing.",
              ru: "После while обычно описывается длительное действие в процессе, поэтому нужно was / were + -ing.",
              uz: "While dan keyin odatda davom etayotgan uzoq harakat tasvirlanadi, shuning uchun was / were + -ing kerak.",
            },
          },
          {
            wrong: "They was playing football.", right: "They were playing football.",
            why: {
              en: "you / we / they → were; I / he / she / it → was. Russian and Uzbek don't have this difference, so check the subject.",
              ru: "you / we / they → were; I / he / she / it → was. В русском такого различия нет, поэтому смотрите на подлежащее.",
              uz: "you / we / they → were; I / he / she / it → was. O‘zbek tilida bunday farq yo‘q, shuning uchun egaga qarang.",
            },
          },
          {
            wrong: "I was knowing the answer.", right: "I knew the answer.",
            why: {
              en: "know is a state verb: it is not used in the continuous. Use the Past Simple.",
              ru: "know — глагол состояния, он не употребляется в длительной форме. Используйте Past Simple.",
              uz: "know — holat fe’li, u davomli shaklda ishlatilmaydi. Past Simple ishlating.",
            },
          },
          {
            wrong: "What you were doing at nine?", right: "What were you doing at nine?",
            why: {
              en: "In questions, was / were comes before the subject: question word + were + you + -ing.",
              ru: "В вопросе was / were стоит перед подлежащим: вопросительное слово + were + you + -ing.",
              uz: "So‘roq gapda was / were egadan oldin keladi: so‘roq so‘zi + were + you + -ing.",
            },
          },
          {
            wrong: "When the phone was ringing, I answered it.", right: "When the phone rang, I answered it.",
            why: {
              en: "Two short actions one after the other: the phone rang, then I answered. Both are Past Simple.",
              ru: "Два коротких действия одно за другим: телефон зазвонил, потом я ответил. Оба в Past Simple.",
              uz: "Ketma-ket ikki qisqa harakat: telefon jiringladi, keyin men javob berdim. Ikkalasi ham Past Simple da.",
            },
          },
          {
            wrong: "I was wondering if you can help me.", right: "I was wondering if you could help me.",
            why: {
              en: "The polite form I was wondering if… goes with could, not can.",
              ru: "Вежливая форма I was wondering if… сочетается с could, а не с can.",
              uz: "I was wondering if… muloyim shakli can bilan emas, could bilan ishlatiladi.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-pastcont-e1", kind: "mc", instr: CHOOSE,
          prompt: "At seven o'clock yesterday evening, we ___ dinner.",
          options: ["were having", "was having", "are having", "have having"], answer: 0,
          wrong: { 1: { en: "we needs were, not was.", ru: "С we нужно were, а не was.", uz: "we bilan was emas, were kerak." } },
          hint: { en: "An action in progress at a past time. Look at the subject: we.", ru: "Действие в процессе в момент в прошлом. Посмотрите на подлежащее: we.", uz: "O‘tmishdagi paytda davom etgan harakat. Egaga qarang: we." },
          why: { en: "we + were + -ing: we were having dinner at seven.", ru: "we + were + -ing: в семь мы ужинали.", uz: "we + were + -ing: soat yettida kechki ovqat qilayotgan edik." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastcont-e2", kind: "mc", instr: CHOOSE,
          prompt: "My brother ___ TV when I came home.",
          options: ["was watching", "were watching", "is watching"], answer: 0,
          hint: { en: "my brother = he.", ru: "my brother = he.", uz: "my brother = he." },
          why: { en: "he + was + -ing: the long action (watching TV) was interrupted when I came home.", ru: "he + was + -ing: длительное действие (смотрел телевизор) прервалось, когда я пришёл.", uz: "he + was + -ing: uzoq harakat (televizor ko‘rish) men kelganimda bo‘lindi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastcont-e3", kind: "fill", instr: FILL_VERB,
          prompt: "Sorry, what did you say? I ___ (not / listen).",
          answer: ["wasn't listening", "was not listening"],
          tr: { ru: "Извини, что ты сказал? Я не слушал.", uz: "Kechirasan, nima deding? Quloq solmayotgan edim." },
          hint: { en: "I + wasn't + -ing.", ru: "I + wasn't + -ing.", uz: "I + wasn't + -ing." },
          why: { en: "Negative Past Continuous: I wasn't (was not) listening.", ru: "Отрицание в Past Continuous: I wasn't (was not) listening.", uz: "Past Continuous inkori: I wasn't (was not) listening." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastcont-e4", kind: "fill", instr: FILL_VERB,
          prompt: "While we ___ (wait) for the bus, it started to snow.",
          answer: ["were waiting"],
          tr: { ru: "Пока мы ждали автобус, пошёл снег.", uz: "Biz avtobus kutayotganimizda qor yog‘a boshladi." },
          hint: { en: "while + a long action in progress.", ru: "while + длительное действие в процессе.", uz: "while + davom etayotgan uzoq harakat." },
          why: { en: "While we were waiting… — the long action; it started to snow — the short one.", ru: "While we were waiting… — длительное действие; it started to snow — короткое.", uz: "While we were waiting… — uzoq harakat; it started to snow — qisqasi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastcont-e5", kind: "fill", instr: FILL_VERB,
          prompt: "I was walking to work when I ___ (see) an accident.",
          answer: ["saw"],
          tr: { ru: "Я шёл на работу, когда увидел аварию.", uz: "Ishga ketayotgan edim, shunda avariyani ko‘rdim." },
          hint: { en: "This is the short action that interrupts.", ru: "Это короткое действие, которое прерывает.", uz: "Bu bo‘luvchi qisqa harakat." },
          why: { en: "The short, sudden action is in the Past Simple: see → saw.", ru: "Короткое внезапное действие стоит в Past Simple: see → saw.", uz: "Qisqa, to‘satdan bo‘lgan harakat Past Simple da: see → saw." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastcont-e6", kind: "fill", instr: FILL_VERB,
          prompt: "When we arrived at the wedding, everyone ___ (dance).",
          answer: ["was dancing"],
          tr: { ru: "Когда мы приехали на свадьбу, все танцевали.", uz: "To‘yga yetib kelganimizda, hamma raqs tushayotgan edi." },
          hint: { en: "everyone is singular: everyone was …", ru: "everyone — единственное число: everyone was …", uz: "everyone birlikda: everyone was …" },
          why: { en: "The dancing started before we arrived and was in progress: everyone was dancing.", ru: "Танцы начались до нашего приезда и продолжались: everyone was dancing.", uz: "Raqs biz kelishimizdan oldin boshlangan va davom etayotgan edi: everyone was dancing." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastcont-e7", kind: "match",
          instr: { en: "Match each sentence with its meaning.", ru: "Соедините каждое предложение с его значением.", uz: "Har bir gapni ma’nosi bilan moslang." },
          pairs: [
            { en: "When Aziz arrived, we were eating.", m: { en: "We started eating before he arrived.", ru: "Мы начали есть до его прихода.", uz: "U kelishidan oldin ovqatlanishni boshlagan edik." } },
            { en: "When Aziz arrived, we ate.", m: { en: "He arrived first, then we ate.", ru: "Сначала он пришёл, потом мы поели.", uz: "Avval u keldi, keyin ovqatlandik." } },
            { en: "While I was cooking, Aziz was cleaning.", m: { en: "Two long actions at the same time.", ru: "Два длительных действия одновременно.", uz: "Bir vaqtdagi ikki uzoq harakat." } },
            { en: "I was cooking when Aziz called.", m: { en: "A short action interrupted a long one.", ru: "Короткое действие прервало длительное.", uz: "Qisqa harakat uzoq harakatni bo‘ldi." } },
          ],
          hint: { en: "Past Continuous = already in progress; Past Simple + Past Simple = one after the other.", ru: "Past Continuous = уже в процессе; Past Simple + Past Simple = одно за другим.", uz: "Past Continuous = allaqachon davom etayotgan; Past Simple + Past Simple = ketma-ket." },
          why: { en: "The tense shows the order: were eating = already in progress; ate = after he arrived.", ru: "Время показывает порядок: were eating — уже ели; ate — поели после его прихода.", uz: "Zamon tartibni ko‘rsatadi: were eating — allaqachon ovqatlanayotgan edik; ate — u kelgandan keyin ovqatlandik." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastcont-e8", kind: "order", instr: ORDER_Q,
          words: ["What", "were", "you", "doing", "at", "midnight?"],
          tr: { ru: "Что ты делал в полночь?", uz: "Yarim tunda nima qilayotgan eding?" },
          hint: { en: "Question word + were + subject + -ing.", ru: "Вопросительное слово + were + подлежащее + -ing.", uz: "So‘roq so‘zi + were + ega + -ing." },
          why: { en: "What were you doing at midnight?", ru: "What were you doing at midnight? — were стоит перед you.", uz: "What were you doing at midnight? — were you dan oldin turadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastcont-e9", kind: "order", instr: ORDER_Q,
          words: ["Why", "was", "she", "crying", "in", "the", "kitchen?"],
          tr: { ru: "Почему она плакала на кухне?", uz: "U nega oshxonada yig‘layotgan edi?" },
          hint: { en: "Why + was + she + -ing …?", ru: "Why + was + she + -ing …?", uz: "Why + was + she + -ing …?" },
          why: { en: "Why was she crying in the kitchen?", ru: "Why was she crying in the kitchen?", uz: "Why was she crying in the kitchen?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastcont-e10", kind: "fix", instr: FIX,
          sentence: "We was sitting in the park when it started to rain.",
          at: 1, answer: ["were"],
          hint: { en: "Check the subject: we.", ru: "Проверьте подлежащее: we.", uz: "Egani tekshiring: we." },
          why: { en: "we → were: We were sitting in the park.", ru: "we → were: We were sitting in the park.", uz: "we → were: We were sitting in the park." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastcont-e11", kind: "fix", instr: FIX,
          sentence: "They were played chess when we came in.",
          at: 2, answer: ["playing"],
          hint: { en: "was / were + which form of the verb?", ru: "was / were + какая форма глагола?", uz: "was / were + fe’lning qaysi shakli?" },
          why: { en: "Past Continuous = were + -ing: They were playing chess.", ru: "Past Continuous = were + -ing: They were playing chess.", uz: "Past Continuous = were + -ing: They were playing chess." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastcont-e12", kind: "fix", instr: FIX,
          sentence: "I was wondering if you can help me with my essay.",
          at: 5, answer: ["could"],
          hint: { en: "The polite phrase needs a softer modal verb.", ru: "Вежливой фразе нужен более мягкий модальный глагол.", uz: "Muloyim iboraga yumshoqroq modal fe’l kerak." },
          why: { en: "I was wondering if you could help me…", ru: "I was wondering if you could help me… — после этой фразы could.", uz: "I was wondering if you could help me… — bu iboradan keyin could keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastcont-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "I was walking home when I saw the accident.",
            "While she was sleeping, the phone rang.",
            "I was understanding everything the teacher said.",
            "When he heard the news, he was calling his mother immediately.",
            "What were they doing at the airport?",
          ],
          answer: [0, 1, 4],
          hint: { en: "Look for state verbs and for actions that happen one after another.", ru: "Ищите глаголы состояния и действия, которые идут одно за другим.", uz: "Holat fe’llarini va ketma-ket bo‘lgan harakatlarni qidiring." },
          why: { en: "understand is a state verb (I understood). He heard the news and then called — two actions in sequence need the Past Simple.", ru: "understand — глагол состояния (I understood). Он услышал новость и потом позвонил — для последовательных действий нужен Past Simple.", uz: "understand — holat fe’li (I understood). U yangilikni eshitdi, keyin qo‘ng‘iroq qildi — ketma-ket harakatlar uchun Past Simple kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastcont-e14", kind: "mc",
          instr: { en: "Choose the most polite request.", ru: "Выберите самую вежливую просьбу.", uz: "Eng muloyim iltimosni tanlang." },
          prompt: "You want to borrow a classmate's dictionary.",
          options: ["I was wondering if I could borrow your dictionary.", "Give me your dictionary.", "I wondered you give me your dictionary."], answer: 0,
          wrong: { 2: { en: "This is not correct English: you need if and could.", ru: "Это неправильно: нужны if и could.", uz: "Bu noto‘g‘ri: if va could kerak." } },
          hint: { en: "Look for was wondering + if + could.", ru: "Ищите was wondering + if + could.", uz: "was wondering + if + could ni qidiring." },
          why: { en: "I was wondering if I could… is a soft, polite way to ask.", ru: "I was wondering if I could… — мягкий и вежливый способ попросить.", uz: "I was wondering if I could… — yumshoq va muloyim iltimos usuli." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastcont-e15", kind: "mc", instr: CHOOSE,
          prompt: "“When I got to the platform, my train was leaving.” What does this mean?",
          options: ["The train was starting to move as I arrived.", "I got on the train and then it left.", "The train left an hour before I arrived."], answer: 0,
          hint: { en: "was leaving = in progress at that moment.", ru: "was leaving = в процессе в тот момент.", uz: "was leaving = o‘sha paytda davom etayotgan." },
          why: { en: "The train's leaving was in progress at the moment I arrived — I probably saw it go.", ru: "Поезд как раз отправлялся в момент моего прихода — я, скорее всего, видел, как он уходит.", uz: "Men yetib kelganimda poyezd jo‘nab ketayotgan edi — ehtimol, uning ketishini ko‘rganman." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastcont-e16", kind: "listen", instr: LISTEN,
          say: "While I was standing in the queue, I noticed my old teacher at a table. She was reading a book.",
          prompt: "What was the teacher doing?",
          options: ["Reading a book", "Standing in the queue", "Drinking tea"], answer: 0,
          wrong: { 1: { en: "Timur was standing in the queue, not the teacher.", ru: "В очереди стоял Тимур, а не учительница.", uz: "Navbatda o‘qituvchi emas, Temur turgan edi." } },
          hint: { en: "Listen to the last sentence.", ru: "Слушайте последнее предложение.", uz: "Oxirgi gapga quloq soling." },
          why: { en: "She was reading a book.", ru: "She was reading a book — она читала книгу.", uz: "She was reading a book — u kitob o‘qiyotgan edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastcont-e17", kind: "listen", instr: LISTEN,
          say: "It was pouring, so I ran into a small café. People were drinking tea and waiting for the rain to stop.",
          prompt: "Why did he go into the café?",
          options: ["It was raining very hard.", "He was hungry.", "He wanted to meet his teacher."], answer: 0,
          hint: { en: "pouring = raining very heavily.", ru: "pouring = идёт очень сильный дождь.", uz: "pouring = juda qattiq yomg‘ir yog‘moqda." },
          why: { en: "It was pouring, so he ran into the café.", ru: "It was pouring — лил дождь, поэтому он забежал в кафе.", uz: "It was pouring — yomg‘ir quyib yog‘ayotgan edi, shuning uchun u kafega kirdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastcont-e18", kind: "dict", instr: DICT,
          say: "While we were waiting for the bus, it started to snow.",
          answer: ["While we were waiting for the bus, it started to snow."],
          hint: { en: "Two parts: the long action, then the short one.", ru: "Две части: длительное действие, потом короткое.", uz: "Ikki qism: uzoq harakat, keyin qisqasi." },
          why: { en: "were waiting = Past Continuous; started = Past Simple.", ru: "were waiting — Past Continuous; started — Past Simple.", uz: "were waiting — Past Continuous; started — Past Simple." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat this story opening. Stress the -ing verbs and pause before Suddenly. Then tell your own opening about a winter evening.",
          ru: "Послушайте и повторите начало истории. Выделяйте голосом глаголы на -ing и сделайте паузу перед Suddenly. Затем придумайте своё начало истории о зимнем вечере.",
          uz: "Hikoya boshlanishini tinglang va takrorlang. -ing li fe’llarni urg‘u bilan ayting va Suddenly dan oldin to‘xtang. Keyin qishki oqshom haqida o‘z hikoyangiz boshlanishini ayting.",
        },
        lines: [
          { voice: "f", text: "It was a cold winter evening in Tashkent.", tr: { ru: "Был холодный зимний вечер в Ташкенте.", uz: "Toshkentda sovuq qishki oqshom edi." } },
          { voice: "f", text: "Snow was falling and the streets were quiet.", tr: { ru: "Падал снег, и на улицах было тихо.", uz: "Qor yog‘ayotgan, ko‘chalar jimjit edi." } },
          { voice: "m", text: "I was walking home from work and thinking about dinner.", tr: { ru: "Я шёл домой с работы и думал об ужине.", uz: "Ishdan uyga qaytib, kechki ovqat haqida o‘ylab ketayotgan edim." } },
          { voice: "m", text: "Suddenly, I heard someone calling my name.", tr: { ru: "Вдруг я услышал, как кто-то зовёт меня по имени.", uz: "Birdan kimdir ismimni chaqirayotganini eshitdim." } },
          { voice: "f2", text: "I turned around and saw my old school friend.", tr: { ru: "Я обернулся и увидел своего старого школьного друга.", uz: "Orqamga o‘girilib, eski maktabdoshimni ko‘rdim." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Describe a moment you remember well: a holiday, a wedding, your first day at school or at work (100–140 words). Start with the background: where you were, the weather, what people were doing. Then say what happened. Use at least five Past Continuous verbs, and when or while.",
          ru: "Опишите момент, который вы хорошо помните: отпуск, свадьбу, первый день в школе или на работе (100–140 слов). Начните с фона: где вы были, какая была погода, что делали люди. Затем расскажите, что произошло. Используйте не менее пяти глаголов в Past Continuous, а также when или while.",
          uz: "Yaxshi eslab qolgan bir lahzangizni tasvirlang: ta’til, to‘y, maktab yoki ishdagi birinchi kuningiz (100–140 so‘z). Fondan boshlang: qayerda edingiz, ob-havo qanday edi, odamlar nima qilayotgan edi. Keyin nima bo‘lganini ayting. Kamida beshta Past Continuous fe’li hamda when yoki while ishlating.",
        },
        tips: [
          { en: "Background first (was / were + -ing), then the events (Past Simple).", ru: "Сначала фон (was / were + -ing), потом события (Past Simple).", uz: "Avval fon (was / were + -ing), keyin voqealar (Past Simple)." },
          { en: "Use while for two long actions and when for the short action that interrupts.", ru: "Используйте while для двух длительных действий и when для короткого, которое прерывает.", uz: "Ikki uzoq harakat uchun while, bo‘luvchi qisqa harakat uchun when ishlating." },
          { en: "Don't use the continuous with know, want, like or understand.", ru: "Не используйте длительную форму с know, want, like, understand.", uz: "know, want, like, understand fe’llarini davomli shaklda ishlatmang." },
        ],
        model: "It was the first day of our holiday in Bukhara. The sun was shining and it was very hot. My family and I were walking through the old city. My father was taking photos, my mother was looking at the beautiful carpets and my little brother was eating an ice cream. While we were standing near the Kalon Minaret, I noticed a group of tourists. They were trying to read a map, but they looked lost. I went over and asked if they needed help. They were from Spain, and they were looking for a good place to eat plov. I took them to our favourite café, and in the end we all had lunch together. We still send each other messages.",
        modelTr: {
          ru: "Это был первый день нашего отпуска в Бухаре. Светило солнце, было очень жарко. Мы с семьёй гуляли по старому городу. Папа фотографировал, мама рассматривала красивые ковры, а младший брат ел мороженое. Пока мы стояли у минарета Калян, я заметил группу туристов. Они пытались разобраться в карте, но выглядели растерянными. Я подошёл и спросил, не нужна ли им помощь. Они были из Испании и искали хорошее место, где можно поесть плов. Я отвёл их в наше любимое кафе, и в итоге мы все вместе пообедали. Мы до сих пор переписываемся.",
          uz: "Bu Buxorodagi ta’tilimizning birinchi kuni edi. Quyosh charaqlab, havo juda issiq edi. Oilam bilan eski shahar bo‘ylab sayr qilayotgan edik. Dadam suratga olayotgan, oyim chiroyli gilamlarni tomosha qilayotgan, ukam esa muzqaymoq yeyayotgan edi. Kalon minorasi yonida turganimizda bir guruh sayyohlarni payqab qoldim. Ular xaritani tushunishga urinishayotgan edi, lekin adashib qolganga o‘xshardi. Oldilariga borib, yordam kerakmi, deb so‘radim. Ular Ispaniyadan edi va palov yeyish uchun yaxshi joy qidirishayotgan edi. Ularni sevimli kafemizga olib bordim va oxirida hammamiz birga tushlik qildik. Hali ham bir-birimizga xabar yozib turamiz.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-pastcont-q1", kind: "mc", instr: CHOOSE,
        prompt: "When I opened the door, my children ___ on the sofa.",
        options: ["were sleeping", "was sleeping", "sleeping"], answer: 0,
        hint: { en: "children = they.", ru: "children = they.", uz: "children = they." },
        why: { en: "they + were + -ing: the sleeping was in progress when I opened the door.", ru: "they + were + -ing: дети спали в тот момент, когда я открыл дверь.", uz: "they + were + -ing: eshikni ochganimda bolalar uxlayotgan edi." },
      },
      {
        id: "b1-pastcont-q2", kind: "fill", instr: FILL_VERB,
        prompt: "I ___ (drive) to work when my phone rang.",
        answer: ["was driving"],
        tr: { ru: "Я ехал на работу, когда зазвонил телефон.", uz: "Ishga mashinada ketayotgan edim, telefonim jiringladi." },
        hint: { en: "The long action that was interrupted.", ru: "Длительное действие, которое прервали.", uz: "Bo‘lingan uzoq harakat." },
        why: { en: "I was driving (long) … when my phone rang (short).", ru: "I was driving (длительное) … when my phone rang (короткое).", uz: "I was driving (uzoq) … when my phone rang (qisqa)." },
      },
      {
        id: "b1-pastcont-q3", kind: "fix", instr: FIX,
        sentence: "What was they doing in the garden?",
        at: 1, answer: ["were"],
        hint: { en: "they → was or were?", ru: "they → was или were?", uz: "they → was yoki were?" },
        why: { en: "What were they doing in the garden?", ru: "What were they doing in the garden? — с they нужно were.", uz: "What were they doing in the garden? — they bilan were kerak." },
      },
      {
        id: "b1-pastcont-q4", kind: "order", instr: ORDER_Q,
        words: ["Who", "were", "you", "talking", "to?"],
        tr: { ru: "С кем ты разговаривал?", uz: "Kim bilan gaplashayotgan eding?" },
        hint: { en: "Who + were + you + -ing + to?", ru: "Who + were + you + -ing + to?", uz: "Who + were + you + -ing + to?" },
        why: { en: "Who were you talking to? The preposition goes at the end.", ru: "Who were you talking to? Предлог стоит в конце.", uz: "Who were you talking to? Predlog oxirida turadi." },
      },
      {
        id: "b1-pastcont-q5", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["I didn't know the answer.", "I wasn't knowing the answer.", "I wasn't know the answer."], answer: 0,
        hint: { en: "know is a state verb.", ru: "know — глагол состояния.", uz: "know — holat fe’li." },
        why: { en: "State verbs use the Past Simple: I didn't know.", ru: "Глаголы состояния используются в Past Simple: I didn't know.", uz: "Holat fe’llari Past Simple da ishlatiladi: I didn't know." },
      },
    ],
  },
  {
    id: "b1-pastperf", level: "b1", unit: "b1-u2", title: "Past Perfect",
    mins: 20, skills: ["grammar", "listening", "writing"],
    goal: {
      en: "You will be able to use the Past Perfect to show that one past action happened before another, use it with by the time, already, before and after, and know when the Past Simple is enough.",
      ru: "Вы научитесь использовать Past Perfect, чтобы показать, что одно действие в прошлом произошло раньше другого, употреблять его с by the time, already, before и after и понимать, когда достаточно Past Simple.",
      uz: "Siz Past Perfect yordamida o‘tmishdagi bir harakat boshqasidan oldin sodir bo‘lganini ko‘rsatishni, uni by the time, already, before va after bilan ishlatishni hamda qachon Past Simple yetarli ekanini bilib olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "had + past participle: the earlier past", ru: "had + причастие прошедшего времени: «предпрошедшее»", uz: "had + fe’lning uchinchi shakli: oldinroq o‘tgan zamon" },
        body: {
          en: "When we tell a story in the past and need to go further back — to something that happened before that moment — we use the Past Perfect: When I got to the station, the train had left. First the train left, then I arrived, so I missed it. The form is the same for every person: had + V3 (the past participle). It is like a flashback in a film.",
          ru: "Когда мы рассказываем о прошлом и нужно вернуться ещё дальше назад — к тому, что случилось до этого момента, — используется Past Perfect: When I got to the station, the train had left. Сначала ушёл поезд, потом пришёл я, поэтому я опоздал. Форма одинакова для всех лиц: had + V3 (третья форма глагола). Это как флешбэк в фильме.",
          uz: "O‘tmish haqida gapirayotganda undan ham oldinroqqa — o‘sha paytdan oldin bo‘lgan voqeaga qaytish kerak bo‘lsa, Past Perfect ishlatiladi: When I got to the station, the train had left. Avval poyezd ketdi, keyin men yetib keldim, shuning uchun ulgurmadim. Shakli barcha shaxslar uchun bir xil: had + V3 (fe’lning uchinchi shakli). Bu filmdagi o‘tmishga qaytish (flešbek) kabi.",
        },
        rules: [
          {
            en: "+ I / you / he / she / we / they + had ('d) + V3: She had forgotten her keys.",
            ru: "+ I / you / he / she / we / they + had ('d) + V3: She had forgotten her keys.",
            uz: "+ I / you / he / she / we / they + had ('d) + V3: She had forgotten her keys.",
          },
          {
            en: "− hadn't (had not) + V3: We hadn't eaten all day. ? Had + subject + V3 …? Had you met him before?",
            ru: "− hadn't (had not) + V3: We hadn't eaten all day. ? Had + подлежащее + V3 …? Had you met him before?",
            uz: "− hadn't (had not) + V3: We hadn't eaten all day. ? Had + ega + V3 …? Had you met him before?",
          },
          {
            en: "'d can mean had or would. Look at the next verb: She'd left (V3 → had left); She'd leave (base form → would leave).",
            ru: "'d может означать had или would. Смотрите на следующий глагол: She'd left (V3 → had left); She'd leave (начальная форма → would leave).",
            uz: "'d had yoki would bo‘lishi mumkin. Keyingi fe’lga qarang: She'd left (V3 → had left); She'd leave (asosiy shakl → would leave).",
          },
          {
            en: "Irregular V3 forms matter here: go – went – gone, see – saw – seen, write – wrote – written, forget – forgot – forgotten.",
            ru: "Здесь важны неправильные формы V3: go – went – gone, see – saw – seen, write – wrote – written, forget – forgot – forgotten.",
            uz: "Bu yerda noto‘g‘ri fe’llarning V3 shakli muhim: go – went – gone, see – saw – seen, write – wrote – written, forget – forgot – forgotten.",
          },
        ],
        pattern: "had + V3 (past participle)",
      },
      {
        t: "explain",
        head: { en: "by the time, already, before, after: when do we need it?", ru: "by the time, already, before, after: когда он нужен?", uz: "by the time, already, before, after: qachon kerak?" },
        body: {
          en: "Use the Past Perfect when the order of events is not clear without it, especially with by the time, already, just, never … before and after verbs like realise, find out and remember. Compare: When I arrived, the film started (I arrived, then it started) and When I arrived, the film had started (it started earlier; I missed the beginning). If you tell the events in the order they happened, or if before / after already show the order, the Past Simple is enough: I locked the door and went to bed. After I locked the door, I went to bed.",
          ru: "Past Perfect нужен, когда без него непонятен порядок событий, особенно с by the time, already, just, never … before и после глаголов realise, find out, remember. Сравните: When I arrived, the film started (я пришёл, потом начался фильм) и When I arrived, the film had started (фильм начался раньше; я пропустил начало). Если вы рассказываете события в том порядке, в котором они происходили, или before / after уже показывают порядок, достаточно Past Simple: I locked the door and went to bed. After I locked the door, I went to bed.",
          uz: "Past Perfect voqealar tartibi usiz tushunarsiz bo‘lganda kerak, ayniqsa by the time, already, just, never … before bilan hamda realise, find out, remember fe’llaridan keyin. Solishtiring: When I arrived, the film started (men keldim, keyin film boshlandi) va When I arrived, the film had started (film oldinroq boshlangan; boshini o‘tkazib yubordim). Agar voqealarni sodir bo‘lgan tartibda aytsangiz yoki before / after tartibni allaqachon ko‘rsatsa, Past Simple yetarli: I locked the door and went to bed. After I locked the door, I went to bed.",
        },
        rules: [
          {
            en: "by the time + Past Simple, … Past Perfect: By the time we got to the cinema, the film had started.",
            ru: "by the time + Past Simple, … Past Perfect: By the time we got to the cinema, the film had started.",
            uz: "by the time + Past Simple, … Past Perfect: By the time we got to the cinema, the film had started.",
          },
          {
            en: "already / just / never go between had and V3: The plane had already landed. I had never seen snow before.",
            ru: "already / just / never стоят между had и V3: The plane had already landed. I had never seen snow before.",
            uz: "already / just / never had bilan V3 orasida turadi: The plane had already landed. I had never seen snow before.",
          },
          {
            en: "After realise, find out, discover, remember, say, tell: I realised I had left my phone in the taxi.",
            ru: "После realise, find out, discover, remember, say, tell: I realised I had left my phone in the taxi.",
            uz: "realise, find out, discover, remember, say, tell dan keyin: I realised I had left my phone in the taxi.",
          },
          {
            en: "When NOT to use it: events told in order (I got up, had a shower and left) and a single past event with a date (I visited Bukhara in 2015, not I had visited).",
            ru: "Когда НЕ использовать: события по порядку (I got up, had a shower and left) и одно событие с датой (I visited Bukhara in 2015, а не I had visited).",
            uz: "Qachon ishlatilMAYDI: tartib bilan aytilgan voqealar (I got up, had a shower and left) va sanasi aytilgan yagona voqea (I visited Bukhara in 2015, I had visited emas).",
          },
        ],
        pattern: "By the time + Past Simple, … had + V3",
      },
      {
        t: "examples",
        items: [
          {
            en: "When I got to the station, the train had left.", tr: { ru: "Когда я добрался до вокзала, поезд уже ушёл.", uz: "Vokzalga yetib kelganimda, poyezd jo‘nab ketgan edi." }, hl: "had left",
            note: { en: "Order: 1) the train left, 2) I got to the station.", ru: "Порядок: 1) поезд ушёл, 2) я пришёл на вокзал.", uz: "Tartib: 1) poyezd ketdi, 2) men vokzalga keldim." },
          },
          { en: "By the time we arrived, the shop had closed.", tr: { ru: "К тому времени, как мы приехали, магазин уже закрылся.", uz: "Biz yetib kelguncha do‘kon yopilib bo‘lgan edi." }, hl: "had closed" },
          { en: "She was nervous because she had never flown before.", tr: { ru: "Она нервничала, потому что никогда раньше не летала.", uz: "U hayajonlanayotgan edi, chunki ilgari hech qachon samolyotda uchmagan edi." }, hl: "had never flown" },
          { en: "I realised I had left my phone in the taxi.", tr: { ru: "Я понял, что оставил телефон в такси.", uz: "Telefonimni taksida qoldirganimni angladim." }, hl: "had left" },
          { en: "Had you met Aziz before the party?", tr: { ru: "Ты был знаком с Азизом до вечеринки?", uz: "Ziyofatdan oldin Aziz bilan tanishmidingiz?" }, hl: "Had you met" },
          { en: "We hadn't eaten all day, so we were very hungry.", tr: { ru: "Мы весь день ничего не ели, поэтому были очень голодны.", uz: "Kun bo‘yi hech narsa yemagan edik, shuning uchun juda och edik." }, hl: "hadn't eaten" },
          {
            en: "When I arrived, the lesson started.", tr: { ru: "Когда я пришёл, урок начался.", uz: "Men kelganimda dars boshlandi." }, hl: "the lesson started",
            note: { en: "Past Simple: I arrived first, then the lesson started. I didn't miss anything.", ru: "Past Simple: сначала пришёл я, потом начался урок. Я ничего не пропустил.", uz: "Past Simple: avval men keldim, keyin dars boshlandi. Hech narsani o‘tkazib yubormadim." },
          },
          {
            en: "When I arrived, the lesson had already started.", tr: { ru: "Когда я пришёл, урок уже начался.", uz: "Men kelganimda dars allaqachon boshlangan edi." }, hl: "had already started",
            note: { en: "Past Perfect: the lesson started first. I was late.", ru: "Past Perfect: сначала начался урок. Я опоздал.", uz: "Past Perfect: avval dars boshlangan. Men kechikdim." },
          },
          {
            en: "After she finished her exams, she went to Samarkand.", tr: { ru: "Закончив экзамены, она поехала в Самарканд.", uz: "Imtihonlarini tugatgach, u Samarqandga ketdi." }, hl: "finished",
            note: { en: "after already shows the order, so the Past Simple is fine (had finished is also correct).", ru: "after уже показывает порядок, поэтому Past Simple подходит (had finished тоже правильно).", uz: "after tartibni allaqachon ko‘rsatadi, shuning uchun Past Simple yetarli (had finished ham to‘g‘ri)." },
          },
          { en: "Olga didn't recognise me because I had changed a lot.", tr: { ru: "Ольга меня не узнала, потому что я сильно изменился.", uz: "Olga meni tanimadi, chunki men ancha o‘zgargan edim." }, hl: "had changed" },
          { en: "They'd just sat down when the lights went out.", tr: { ru: "Они только что сели, как погас свет.", uz: "Ular endigina o‘tirgan edi, chiroq o‘chib qoldi." }, hl: "They'd just sat down" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "realise", ipa: "/ˈrɪə.laɪz/", pos: "verb", def: { en: "to suddenly understand or notice something", ru: "вдруг понять или заметить что-то", uz: "biror narsani birdan tushunib yoki payqab qolmoq" }, tr: { ru: "осознавать, понимать", uz: "anglamoq, tushunib qolmoq" }, ex: "I realised I had forgotten my passport.", exTr: { ru: "Я понял, что забыл паспорт.", uz: "Pasportimni unutganimni angladim." } },
          { w: "by the time", ipa: "/baɪ ðə ˈtaɪm/", pos: "phrase", def: { en: "not later than the moment when something happened", ru: "не позже момента, когда что-то произошло", uz: "biror narsa sodir bo‘lgan paytdan kechikmay" }, tr: { ru: "к тому времени как", uz: "…guncha, …gan vaqtga kelib" }, ex: "By the time the doctor came, the pain had gone.", exTr: { ru: "К тому времени, как пришёл врач, боль уже прошла.", uz: "Shifokor kelguncha og‘riq o‘tib ketgan edi." } },
          { w: "already", ipa: "/ɔːlˈred.i/", pos: "adverb", def: { en: "before now, or before a moment in the past", ru: "раньше, чем сейчас или чем какой-то момент в прошлом", uz: "hozirdan yoki o‘tmishdagi biror paytdan oldin" }, tr: { ru: "уже", uz: "allaqachon" }, ex: "The guests had already gone home.", exTr: { ru: "Гости уже ушли домой.", uz: "Mehmonlar allaqachon uylariga ketib bo‘lgan edi." } },
          { w: "just", ipa: "/dʒʌst/", pos: "adverb", def: { en: "a very short time before", ru: "совсем недавно, только что", uz: "juda qisqa vaqt oldin" }, tr: { ru: "только что", uz: "hozirgina, endigina" }, ex: "We had just finished dinner when the guests arrived.", exTr: { ru: "Мы только что поужинали, когда пришли гости.", uz: "Endigina kechki ovqatni tugatgan edik, mehmonlar kelib qoldi." } },
          { w: "miss", ipa: "/mɪs/", pos: "verb", def: { en: "to be too late for a bus, train, plane or event", ru: "опоздать на автобус, поезд, самолёт или событие", uz: "avtobus, poyezd, samolyot yoki tadbirga kech qolmoq" }, tr: { ru: "опоздать на, пропустить", uz: "ulgurmay qolmoq, o‘tkazib yubormoq" }, ex: "We missed the last bus and had to walk.", exTr: { ru: "Мы опоздали на последний автобус, и пришлось идти пешком.", uz: "Oxirgi avtobusga ulgurmadik va piyoda yurishga majbur bo‘ldik." } },
          { w: "land", ipa: "/lænd/", pos: "verb", def: { en: "(of a plane) to come down to the ground", ru: "(о самолёте) опуститься на землю", uz: "(samolyot haqida) yerga tushmoq" }, tr: { ru: "приземляться", uz: "qo‘nmoq" }, ex: "The plane had landed before the storm started.", exTr: { ru: "Самолёт приземлился до начала бури.", uz: "Samolyot bo‘ron boshlanishidan oldin qo‘nib bo‘lgan edi." } },
          { w: "find out", ipa: "/faɪnd ˈaʊt/", pos: "phrasal verb", def: { en: "to learn a fact that you did not know", ru: "узнать факт, которого вы не знали", uz: "bilmagan narsangizni bilib olmoq" }, tr: { ru: "узнавать, выяснять", uz: "bilib olmoq, aniqlamoq" }, ex: "Later I found out that she had moved to Moscow.", exTr: { ru: "Позже я узнал, что она переехала в Москву.", uz: "Keyinroq uning Moskvaga ko‘chib ketganini bilib oldim." } },
          { w: "recognise", ipa: "/ˈrek.əɡ.naɪz/", pos: "verb", def: { en: "to know someone or something because you have seen them before", ru: "узнать кого-то или что-то, потому что видели раньше", uz: "ilgari ko‘rganingiz uchun kimnidir yoki nimanidir tanimoq" }, tr: { ru: "узнавать (в лицо)", uz: "tanimoq" }, ex: "I didn't recognise him at first.", exTr: { ru: "Сначала я его не узнал.", uz: "Avvaliga uni tanimadim." } },
          { w: "lock", ipa: "/lɒk/", pos: "verb", def: { en: "to close something with a key", ru: "закрыть что-то на ключ", uz: "biror narsani kalit bilan yopmoq" }, tr: { ru: "запирать", uz: "qulflamoq" }, ex: "Had you locked the door before you left?", exTr: { ru: "Ты запер дверь перед уходом?", uz: "Chiqishdan oldin eshikni qulflagan edingmi?" } },
          { w: "sell out", ipa: "/sel ˈaʊt/", pos: "phrasal verb", def: { en: "to be all sold, so there are none left", ru: "быть полностью распроданным", uz: "hammasi sotilib, hech narsa qolmaslik" }, tr: { ru: "распродать(ся)", uz: "sotilib tugamoq" }, ex: "The tickets had sold out by Monday.", exTr: { ru: "К понедельнику билеты были распроданы.", uz: "Dushanbaga kelib chiptalar sotilib tugagan edi." } },
          { w: "wallet", ipa: "/ˈwɒl.ɪt/", pos: "noun", def: { en: "a small flat case for money and cards", ru: "небольшой плоский футляр для денег и карт", uz: "pul va kartalar uchun kichik yassi g‘ilof" }, tr: { ru: "бумажник, кошелёк", uz: "hamyon" }, ex: "He realised that someone had stolen his wallet.", exTr: { ru: "Он понял, что кто-то украл его бумажник.", uz: "U kimdir hamyonini o‘g‘irlaganini angladi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Anna", voice: "f", text: "Aziz, how was the concert on Saturday?", tr: { ru: "Азиз, как прошёл концерт в субботу?", uz: "Aziz, shanba kungi konsert qanday o‘tdi?" } },
          { who: "Aziz", voice: "m", text: "Don't ask! It was a disaster from the start.", tr: { ru: "Даже не спрашивай! С самого начала всё пошло не так.", uz: "So‘rama! Boshidanoq hammasi chappasiga ketdi." } },
          { who: "Anna", voice: "f", text: "Why? What happened?", tr: { ru: "Почему? Что случилось?", uz: "Nega? Nima bo‘ldi?" } },
          { who: "Aziz", voice: "m", text: "Well, I'd bought two tickets a month before. But when I got to the stadium, I realised I had left them at home.", tr: { ru: "Ну, я купил два билета за месяц до этого. Но когда я добрался до стадиона, я понял, что оставил их дома.", uz: "Xullas, ikkita chiptani bir oy oldin sotib olgan edim. Lekin stadionga yetib kelganimda, ularni uyda qoldirganimni angladim." } },
          { who: "Anna", voice: "f", text: "Oh no! Did you go back?", tr: { ru: "О нет! Ты вернулся?", uz: "Voy! Qaytib bordingmi?" } },
          { who: "Aziz", voice: "m", text: "Yes, I took a taxi home and back. But by the time I returned, the concert had already started.", tr: { ru: "Да, я съездил домой и обратно на такси. Но к тому времени, как я вернулся, концерт уже начался.", uz: "Ha, taksida uyga borib keldim. Lekin qaytib kelgunimcha konsert allaqachon boshlangan edi." } },
          { who: "Anna", voice: "f", text: "How much had you missed?", tr: { ru: "Сколько ты пропустил?", uz: "Qanchasini o‘tkazib yuborgan eding?" } },
          { who: "Aziz", voice: "m", text: "About half an hour. And my friend Timur was angry because he had waited outside in the cold.", tr: { ru: "Около получаса. А мой друг Тимур злился, потому что ждал на улице на холоде.", uz: "Yarim soatcha. Do‘stim Temurning esa jahli chiqqan edi, chunki u tashqarida sovuqda kutib turgan edi." } },
          { who: "Anna", voice: "f", text: "Poor Timur! Had he eaten anything?", tr: { ru: "Бедный Тимур! Он хоть что-нибудь ел?", uz: "Bechora Temur! U biror narsa yegan edimi?" } },
          { who: "Aziz", voice: "m", text: "No, he hadn't. So after the concert I bought him the biggest shashlik in Tashkent.", tr: { ru: "Нет. Поэтому после концерта я купил ему самый большой шашлык в Ташкенте.", uz: "Yo‘q, yemagan edi. Shuning uchun konsertdan keyin unga Toshkentdagi eng katta shashlikni olib berdim." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "When I arrived, the train already left.", right: "When I arrived, the train had already left.",
            why: {
              en: "The train left before I arrived, and already shows it: use had + V3.",
              ru: "Поезд ушёл до моего прихода, и already на это указывает: нужно had + V3. В русском одно прошедшее время, а в английском для «более раннего» прошлого есть Past Perfect.",
              uz: "Poyezd men kelishimdan oldin ketgan, already buni ko‘rsatadi: had + V3 kerak. O‘zbek tilida «ketgan edi» shakli bor — inglizchada unga Past Perfect to‘g‘ri keladi.",
            },
          },
          {
            wrong: "She had went home before the rain started.", right: "She had gone home before the rain started.",
            why: {
              en: "After had, use the third form (V3): go – went – gone.",
              ru: "После had нужна третья форма (V3): go – went – gone.",
              uz: "had dan keyin uchinchi shakl (V3) keladi: go – went – gone.",
            },
          },
          {
            wrong: "I had visited Samarkand in 2019.", right: "I visited Samarkand in 2019.",
            why: {
              en: "One finished event with a date, not compared with another past event: the Past Simple is enough.",
              ru: "Одно законченное событие с датой, без сравнения с другим событием в прошлом: достаточно Past Simple.",
              uz: "Sanasi bor, boshqa o‘tgan voqea bilan solishtirilmagan bitta tugallangan voqea: Past Simple yetarli.",
            },
          },
          {
            wrong: "By the time we got there, the film has started.", right: "By the time we got there, the film had started.",
            why: {
              en: "The story is in the past, so the earlier event needs had, not has.",
              ru: "Рассказ в прошлом, поэтому для более раннего события нужно had, а не has.",
              uz: "Hikoya o‘tmishda, shuning uchun oldinroq bo‘lgan voqea uchun has emas, had kerak.",
            },
          },
          {
            wrong: "I got up, I had had breakfast and I had left.", right: "I got up, had breakfast and left.",
            why: {
              en: "Events told in the order they happened: Past Simple only. Don't use the Past Perfect just because it is the past.",
              ru: "События рассказаны по порядку: только Past Simple. Не используйте Past Perfect только потому, что речь о прошлом.",
              uz: "Voqealar sodir bo‘lgan tartibda aytilgan: faqat Past Simple. Faqat o‘tmish bo‘lgani uchun Past Perfect ishlatmang.",
            },
          },
          {
            wrong: "Had you ever saw the sea before that trip?", right: "Had you ever seen the sea before that trip?",
            why: {
              en: "Had + V3: see – saw – seen.",
              ru: "Had + V3: see – saw – seen.",
              uz: "Had + V3: see – saw – seen.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-pastperf-e1", kind: "mc", instr: CHOOSE,
          prompt: "When we got to the airport, our plane ___.",
          options: ["had already left", "has already left", "already leaves"], answer: 0,
          wrong: { 1: { en: "The story is in the past (got), so use had, not has.", ru: "Рассказ в прошлом (got), поэтому had, а не has.", uz: "Hikoya o‘tmishda (got), shuning uchun has emas, had." } },
          hint: { en: "Which happened first: the plane leaving or our arrival?", ru: "Что было раньше: самолёт улетел или мы приехали?", uz: "Qaysi biri oldin bo‘ldi: samolyot uchib ketishimi yoki bizning kelishimiz?" },
          why: { en: "The plane left first → had already left.", ru: "Самолёт улетел раньше → had already left.", uz: "Samolyot oldin uchib ketgan → had already left." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastperf-e2", kind: "mc", instr: CHOOSE,
          prompt: "By the time the police arrived, the thief ___.",
          options: ["had escaped", "escapes", "has escaped"], answer: 0,
          hint: { en: "By the time + past → Past Perfect for the earlier action.", ru: "By the time + прошедшее → Past Perfect для более раннего действия.", uz: "By the time + o‘tgan zamon → oldinroq harakat uchun Past Perfect." },
          why: { en: "The thief escaped before the police arrived: had escaped.", ru: "Вор сбежал до приезда полиции: had escaped.", uz: "O‘g‘ri politsiya kelishidan oldin qochib ketgan: had escaped." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastperf-e3", kind: "fill", instr: FILL_VERB,
          prompt: "I couldn't pay for the taxi because I ___ (forget) my wallet.",
          answer: ["had forgotten", "'d forgotten"],
          tr: { ru: "Я не смог заплатить за такси, потому что забыл бумажник.", uz: "Taksiga pul to‘lay olmadim, chunki hamyonimni unutgan edim." },
          hint: { en: "had + V3 of forget.", ru: "had + V3 глагола forget.", uz: "had + forget fe’lining V3 shakli." },
          why: { en: "forget – forgot – forgotten: I had forgotten my wallet (earlier than the taxi ride).", ru: "forget – forgot – forgotten: I had forgotten my wallet (раньше, чем поездка на такси).", uz: "forget – forgot – forgotten: I had forgotten my wallet (taksidan oldinroq)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastperf-e4", kind: "fill", instr: FILL_VERB,
          prompt: "She was very tired because she ___ (not / sleep) well.",
          answer: ["hadn't slept", "had not slept"],
          tr: { ru: "Она очень устала, потому что плохо спала.", uz: "U juda charchagan edi, chunki yaxshi uxlamagan edi." },
          hint: { en: "Negative: hadn't + V3. sleep – slept – slept.", ru: "Отрицание: hadn't + V3. sleep – slept – slept.", uz: "Inkor: hadn't + V3. sleep – slept – slept." },
          why: { en: "The bad night came before she was tired: she hadn't slept well.", ru: "Плохая ночь была раньше, чем усталость: she hadn't slept well.", uz: "Yomon tun charchoqdan oldin bo‘lgan: she hadn't slept well." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastperf-e5", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "___ you ever been abroad before you moved to London?",
          answer: ["Had"],
          tr: { ru: "Ты когда-нибудь бывал за границей до переезда в Лондон?", uz: "Londonga ko‘chishdan oldin chet elda bo‘lganmiding?" },
          hint: { en: "A Past Perfect question starts with…", ru: "Вопрос в Past Perfect начинается с…", uz: "Past Perfect so‘roq gapi … bilan boshlanadi." },
          why: { en: "Had you ever been…? — experience before a past moment.", ru: "Had you ever been…? — опыт до момента в прошлом.", uz: "Had you ever been…? — o‘tmishdagi paytdan oldingi tajriba." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastperf-e6", kind: "fill", instr: FILL_VERB,
          prompt: "After we ___ (eat) lunch, we went for a walk by the river.",
          answer: ["had eaten", "ate", "'d eaten"],
          tr: { ru: "Пообедав, мы пошли гулять у реки.", uz: "Tushlik qilgach, daryo bo‘yida sayr qilgani chiqdik." },
          hint: { en: "after already shows the order. More than one answer is possible.", ru: "after уже показывает порядок. Возможен не один ответ.", uz: "after tartibni allaqachon ko‘rsatadi. Bir nechta javob mumkin." },
          why: { en: "With after, both ate and had eaten are correct: the word after makes the order clear.", ru: "С after правильно и ate, и had eaten: слово after и так показывает порядок.", uz: "after bilan ate ham, had eaten ham to‘g‘ri: after so‘zi tartibni aniq ko‘rsatadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastperf-e7", kind: "match",
          instr: { en: "Match each sentence with its meaning.", ru: "Соедините каждое предложение с его значением.", uz: "Har bir gapni ma’nosi bilan moslang." },
          pairs: [
            { en: "When I arrived, the film started.", m: { en: "I arrived first, then the film began.", ru: "Сначала пришёл я, потом начался фильм.", uz: "Avval men keldim, keyin film boshlandi." } },
            { en: "When I arrived, the film had started.", m: { en: "The film began before I arrived.", ru: "Фильм начался до моего прихода.", uz: "Film men kelishimdan oldin boshlangan." } },
            { en: "When I arrived, the film was starting.", m: { en: "The film was beginning at that very moment.", ru: "Фильм начинался как раз в тот момент.", uz: "Film aynan o‘sha paytda boshlanayotgan edi." } },
            { en: "By the time I arrived, the film had finished.", m: { en: "I missed the whole film.", ru: "Я пропустил весь фильм.", uz: "Butun filmni o‘tkazib yubordim." } },
          ],
          hint: { en: "Past Simple = after; Past Continuous = at that moment; Past Perfect = before.", ru: "Past Simple = после; Past Continuous = в тот момент; Past Perfect = до.", uz: "Past Simple = keyin; Past Continuous = o‘sha paytda; Past Perfect = oldin." },
          why: { en: "The tense in the main clause shows when the film started compared with my arrival.", ru: "Время в главном предложении показывает, когда начался фильм по сравнению с моим приходом.", uz: "Bosh gapdagi zamon film mening kelishimga nisbatan qachon boshlanganini ko‘rsatadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastperf-e8", kind: "order", instr: ORDER,
          words: ["I", "realised", "that", "I", "had", "lost", "my", "keys."],
          tr: { ru: "Я понял, что потерял ключи.", uz: "Kalitlarimni yo‘qotganimni angladim." },
          hint: { en: "I realised that + Past Perfect.", ru: "I realised that + Past Perfect.", uz: "I realised that + Past Perfect." },
          why: { en: "I realised that I had lost my keys. Losing happened before realising.", ru: "I realised that I had lost my keys. Потеря произошла раньше, чем осознание.", uz: "I realised that I had lost my keys. Yo‘qotish anglashdan oldin bo‘lgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastperf-e9", kind: "order", instr: ORDER_Q,
          words: ["Where", "had", "you", "put", "the", "tickets?"],
          tr: { ru: "Куда ты положил билеты?", uz: "Chiptalarni qayerga qo‘ygan eding?" },
          hint: { en: "Question word + had + subject + V3.", ru: "Вопросительное слово + had + подлежащее + V3.", uz: "So‘roq so‘zi + had + ega + V3." },
          why: { en: "Where had you put the tickets?", ru: "Where had you put the tickets? (put – put – put)", uz: "Where had you put the tickets? (put – put – put)" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastperf-e10", kind: "fix", instr: FIX,
          sentence: "When we got home, someone has broken the window.",
          at: 5, answer: ["had"],
          hint: { en: "The story is in the past.", ru: "Рассказ — в прошлом.", uz: "Hikoya o‘tmishda." },
          why: { en: "someone had broken the window (before we got home).", ru: "someone had broken the window (до того, как мы пришли домой).", uz: "someone had broken the window (biz uyga kelishimizdan oldin)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastperf-e11", kind: "fix", instr: FIX,
          sentence: "She had wrote three emails before lunch.",
          at: 2, answer: ["written"],
          hint: { en: "had + V3: write – wrote – ?", ru: "had + V3: write – wrote – ?", uz: "had + V3: write – wrote – ?" },
          why: { en: "write – wrote – written: She had written three emails.", ru: "write – wrote – written: She had written three emails.", uz: "write – wrote – written: She had written three emails." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastperf-e12", kind: "fix", instr: FIX,
          sentence: "I didn't know him because we had never meet before.",
          at: 8, answer: ["met"],
          hint: { en: "had never + V3.", ru: "had never + V3.", uz: "had never + V3." },
          why: { en: "meet – met – met: we had never met before.", ru: "meet – met – met: we had never met before.", uz: "meet – met – met: we had never met before." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastperf-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "By the time I woke up, everyone had gone out.",
            "I had bought this phone in 2021.",
            "He was hungry because he hadn't had breakfast.",
            "When I opened the fridge, I saw that my brother had eaten the cake.",
            "Yesterday I had got up, had washed and had gone to work.",
          ],
          answer: [0, 2, 3],
          hint: { en: "Past Perfect needs a second, later past event to compare with.", ru: "Для Past Perfect нужно второе, более позднее событие в прошлом.", uz: "Past Perfect uchun ikkinchi, keyinroq bo‘lgan o‘tgan voqea kerak." },
          why: { en: "In 2021 is a single dated event → bought. A list of events in order → got up, washed, went.", ru: "In 2021 — одно событие с датой → bought. Последовательность событий → got up, washed, went.", uz: "In 2021 — sanali bitta voqea → bought. Ketma-ket voqealar → got up, washed, went." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastperf-e14", kind: "mc", instr: CHOOSE,
          prompt: "I got up, had a shower and ___ the house.",
          options: ["left", "had left", "was leaving"], answer: 0,
          wrong: { 1: { en: "The events are already in order, so no Past Perfect is needed.", ru: "События уже идут по порядку, поэтому Past Perfect не нужен.", uz: "Voqealar allaqachon tartib bilan, shuning uchun Past Perfect kerak emas." } },
          hint: { en: "A list of actions, one after another.", ru: "Цепочка действий одно за другим.", uz: "Ketma-ket harakatlar ro‘yxati." },
          why: { en: "got up → had a shower → left: Past Simple for all three.", ru: "got up → had a shower → left: все три в Past Simple.", uz: "got up → had a shower → left: uchalasi ham Past Simple." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastperf-e15", kind: "mc",
          instr: { en: "What does 'd mean here?", ru: "Что здесь означает 'd?", uz: "Bu yerda 'd nimani bildiradi?" },
          prompt: "She'd lost her passport, so she couldn't fly.",
          options: ["had", "would", "did"], answer: 0,
          wrong: { 1: { en: "would is followed by the base form (lose), not lost.", ru: "После would идёт начальная форма (lose), а не lost.", uz: "would dan keyin lost emas, asosiy shakl (lose) keladi." } },
          hint: { en: "Look at the verb after 'd: lost is V3.", ru: "Посмотрите на глагол после 'd: lost — это V3.", uz: "'d dan keyingi fe’lga qarang: lost — V3." },
          why: { en: "'d + V3 = had: She had lost her passport.", ru: "'d + V3 = had: She had lost her passport.", uz: "'d + V3 = had: She had lost her passport." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastperf-e16", kind: "listen", instr: LISTEN,
          say: "When I got to the stadium, I realised I had left the tickets at home.",
          prompt: "Where were the tickets?",
          options: ["At home", "At the stadium", "In the taxi"], answer: 0,
          hint: { en: "Listen after had left.", ru: "Слушайте после had left.", uz: "had left dan keyingi qismga quloq soling." },
          why: { en: "I had left the tickets at home.", ru: "I had left the tickets at home — билеты остались дома.", uz: "I had left the tickets at home — chiptalar uyda qolgan edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastperf-e17", kind: "listen", instr: LISTEN,
          say: "By the time I returned, the concert had already started.",
          prompt: "What happened?",
          options: ["He missed the beginning of the concert.", "He arrived before the concert started.", "The concert was cancelled."], answer: 0,
          wrong: { 1: { en: "had already started = it started before he came back.", ru: "had already started = концерт начался до его возвращения.", uz: "had already started = konsert u qaytishidan oldin boshlangan." } },
          hint: { en: "had already started — before or after he returned?", ru: "had already started — до или после его возвращения?", uz: "had already started — u qaytishidan oldinmi yoki keyinmi?" },
          why: { en: "The concert started first, so he missed the beginning.", ru: "Концерт начался раньше, поэтому он пропустил начало.", uz: "Konsert oldin boshlangan, shuning uchun u boshini o‘tkazib yubordi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-pastperf-e18", kind: "dict", instr: DICT,
          say: "By the time we got to the cinema, the film had started.",
          answer: ["By the time we got to the cinema, the film had started."],
          hint: { en: "By the time + Past Simple, … had + V3.", ru: "By the time + Past Simple, … had + V3.", uz: "By the time + Past Simple, … had + V3." },
          why: { en: "got = Past Simple; had started = Past Perfect (earlier).", ru: "got — Past Simple; had started — Past Perfect (раньше).", uz: "got — Past Simple; had started — Past Perfect (oldinroq)." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Say had in its weak form /həd/ or the short form 'd, and stress the main verb. Then tell a friend about a time you arrived too late.",
          ru: "Послушайте и повторите. Произносите had в слабой форме /həd/ или кратко 'd, а ударение делайте на смысловом глаголе. Затем расскажите другу о случае, когда вы опоздали.",
          uz: "Tinglang va takrorlang. had ni kuchsiz shaklda /həd/ yoki qisqa 'd deb ayting, urg‘uni asosiy fe’lga bering. Keyin do‘stingizga kechikib qolgan bir voqeangiz haqida gapirib bering.",
        },
        lines: [
          { voice: "f", text: "I'd never been to Moscow before.", tr: { ru: "Я никогда раньше не была в Москве.", uz: "Men ilgari hech qachon Moskvada bo‘lmagan edim." } },
          { voice: "f", text: "By the time we landed, it had started to snow.", tr: { ru: "К тому времени, как мы приземлились, пошёл снег.", uz: "Biz qo‘nguncha qor yog‘a boshlagan edi." } },
          { voice: "m", text: "When I got to the hotel, I realised I had left my coat on the plane.", tr: { ru: "Когда я добрался до отеля, я понял, что оставил пальто в самолёте.", uz: "Mehmonxonaga yetib kelganimda, paltomni samolyotda qoldirganimni angladim." } },
          { voice: "m", text: "Luckily, someone had found it and taken it to the desk.", tr: { ru: "К счастью, кто-то его нашёл и отнёс на стойку.", uz: "Baxtimga, kimdir uni topib, qabulxonaga topshirgan edi." } },
          { voice: "f2", text: "By the time I got there, they had already closed.", tr: { ru: "Когда я туда добралась, они уже закрылись.", uz: "U yerga yetib borgunimcha ular allaqachon yopilgan edi." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write about a day when things went wrong because of something that had happened earlier: you had forgotten something, missed something, or someone had already done something (100–140 words). Tell the main events in the Past Simple. Use by the time, already and at least four Past Perfect verbs.",
          ru: "Напишите о дне, когда всё пошло не так из-за того, что случилось раньше: вы что-то забыли, куда-то опоздали или кто-то уже что-то сделал (100–140 слов). Главные события рассказывайте в Past Simple. Используйте by the time, already и не менее четырёх глаголов в Past Perfect.",
          uz: "Oldinroq sodir bo‘lgan voqea tufayli hammasi chappasiga ketgan bir kun haqida yozing: siz nimanidir unutgansiz, nimagadir ulgurmagansiz yoki kimdir allaqachon nimadir qilib qo‘ygan (100–140 so‘z). Asosiy voqealarni Past Simple da ayting. by the time, already va kamida to‘rtta Past Perfect fe’lini ishlating.",
        },
        tips: [
          { en: "Main events in order → Past Simple. Go back in time → had + V3.", ru: "Главные события по порядку → Past Simple. Возврат назад во времени → had + V3.", uz: "Asosiy voqealar tartib bilan → Past Simple. O‘tmishga qaytish → had + V3." },
          { en: "Don't put every verb in the Past Perfect: use it only for the earlier events.", ru: "Не ставьте все глаголы в Past Perfect: только для более ранних событий.", uz: "Hamma fe’lni Past Perfect ga qo‘ymang: faqat oldinroq bo‘lgan voqealar uchun." },
          { en: "Check your V3 forms: gone, forgotten, left, eaten, written.", ru: "Проверьте формы V3: gone, forgotten, left, eaten, written.", uz: "V3 shakllarini tekshiring: gone, forgotten, left, eaten, written." },
        ],
        model: "Last spring I had an important exam at university. The night before, I had studied until two o'clock, so I was very tired in the morning. When I woke up, I realised that my alarm hadn't rung, because my phone had died in the night. By the time I got dressed, it was already half past eight. I ran to the bus stop, but the bus had just left. I took a taxi and arrived at the university at nine. I was sure the exam had already started. Luckily, it hadn't started yet, because the teacher was late too! In the end I passed the exam, but that same afternoon I bought a real alarm clock.",
        modelTr: {
          ru: "Прошлой весной у меня был важный экзамен в университете. Накануне я занимался до двух часов ночи, поэтому утром очень устал. Когда я проснулся, я понял, что будильник не прозвонил, потому что телефон ночью разрядился. К тому времени, как я оделся, было уже полдевятого. Я побежал на остановку, но автобус только что ушёл. Я взял такси и приехал в университет в девять. Я был уверен, что экзамен уже начался. К счастью, он ещё не начался, потому что преподаватель тоже опоздал! В итоге я сдал экзамен, но в тот же день купил настоящий будильник.",
          uz: "O‘tgan bahorda universitetda muhim imtihonim bor edi. Bir kun oldin soat ikkigacha dars qilgan edim, shuning uchun ertalab juda charchagan edim. Uyg‘onganimda budilnik jiringlamaganini angladim, chunki telefonim kechasi o‘chib qolgan edi. Kiyinib bo‘lgunimcha soat allaqachon sakkiz yarim bo‘lgan edi. Bekatga yugurdim, lekin avtobus hozirgina ketib qolgan edi. Taksiga o‘tirib, universitetga soat to‘qqizda yetib keldim. Imtihon allaqachon boshlangan deb o‘yladim. Baxtimga, u hali boshlanmagan edi, chunki o‘qituvchi ham kechikkan edi! Oxir-oqibat imtihondan o‘tdim, lekin o‘sha kuni tushdan keyin haqiqiy budilnik sotib oldim.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-pastperf-q1", kind: "mc", instr: CHOOSE,
        prompt: "When I got home, my parents ___ to bed.",
        options: ["had already gone", "have already gone", "already go"], answer: 0,
        hint: { en: "They went to bed before I got home.", ru: "Они легли спать до моего прихода.", uz: "Ular men kelishimdan oldin yotib qolgan." },
        why: { en: "Earlier past → had + V3: had already gone.", ru: "Более раннее прошлое → had + V3: had already gone.", uz: "Oldinroq o‘tgan → had + V3: had already gone." },
      },
      {
        id: "b1-pastperf-q2", kind: "fill", instr: FILL_VERB,
        prompt: "By the time we arrived, all the tickets ___ (sell) out.",
        answer: ["had sold", "'d sold"],
        tr: { ru: "К тому времени, как мы приехали, все билеты были распроданы.", uz: "Biz yetib kelguncha barcha chiptalar sotilib bo‘lgan edi." },
        hint: { en: "By the time → had + V3.", ru: "By the time → had + V3.", uz: "By the time → had + V3." },
        why: { en: "The tickets sold out before we arrived: had sold out.", ru: "Билеты распродали до нашего приезда: had sold out.", uz: "Chiptalar biz kelishimizdan oldin sotilib tugagan: had sold out." },
      },
      {
        id: "b1-pastperf-q3", kind: "fix", instr: FIX,
        sentence: "She was upset because she had lose her ring.",
        at: 6, answer: ["lost"],
        hint: { en: "had + V3.", ru: "had + V3.", uz: "had + V3." },
        why: { en: "lose – lost – lost: she had lost her ring.", ru: "lose – lost – lost: she had lost her ring.", uz: "lose – lost – lost: she had lost her ring." },
      },
      {
        id: "b1-pastperf-q4", kind: "order", instr: ORDER_Q,
        words: ["Why", "had", "they", "left", "so", "early?"],
        tr: { ru: "Почему они ушли так рано?", uz: "Ular nega shunchalik erta ketib qolgan edi?" },
        hint: { en: "Why + had + subject + V3?", ru: "Why + had + подлежащее + V3?", uz: "Why + had + ega + V3?" },
        why: { en: "Why had they left so early?", ru: "Why had they left so early?", uz: "Why had they left so early?" },
      },
      {
        id: "b1-pastperf-q5", kind: "mc",
        instr: { en: "In which sentence is the Past Perfect correct?", ru: "В каком предложении Past Perfect употреблён правильно?", uz: "Qaysi gapda Past Perfect to‘g‘ri ishlatilgan?" },
        prompt: "Choose one sentence.",
        options: ["I was angry because someone had taken my bike.", "I had got up at seven yesterday.", "We had moved to Tashkent in 2010."], answer: 0,
        hint: { en: "Is there a later past event to compare with?", ru: "Есть ли более позднее событие для сравнения?", uz: "Solishtirish uchun keyinroq bo‘lgan voqea bormi?" },
        why: { en: "Someone took the bike first, then I was angry. The other two are single events: got up, moved.", ru: "Сначала кто-то взял велосипед, потом я разозлился. Остальные — отдельные события: got up, moved.", uz: "Avval kimdir velosipedni olgan, keyin jahlim chiqdi. Qolgan ikkitasi alohida voqealar: got up, moved." },
      },
    ],
  },
  {
    id: "b1-narr", level: "b1", unit: "b1-u2", title: "Narrative tenses",
    mins: 20, skills: ["grammar", "reading", "writing"],
    goal: {
      en: "You will be able to tell a story with the Past Simple, Past Continuous and Past Perfect together, show the sequence of events clearly and avoid the typical tense errors.",
      ru: "Вы научитесь рассказывать историю, используя вместе Past Simple, Past Continuous и Past Perfect, ясно показывать последовательность событий и избегать типичных ошибок во временах.",
      uz: "Siz Past Simple, Past Continuous va Past Perfect ni birga ishlatib hikoya qilishni, voqealar ketma-ketligini aniq ko‘rsatishni va zamonlardagi odatiy xatolardan qochishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Three tenses, three jobs", ru: "Три времени — три задачи", uz: "Uchta zamon — uchta vazifa" },
        body: {
          en: "A good story uses the three past tenses together, and each one has its own job. The Past Simple moves the story forward: it tells the main events in order. The Past Continuous paints the background: what was happening when the story began. The Past Perfect is a flashback: it goes back to something that happened earlier and often explains why. Read: It was getting dark and it was raining (background). I had worked late (flashback), so I was very tired. Suddenly my car stopped (main event).",
          ru: "В хорошей истории три прошедших времени работают вместе, и у каждого своя задача. Past Simple двигает сюжет вперёд: рассказывает главные события по порядку. Past Continuous рисует фон: что происходило, когда началась история. Past Perfect — это флешбэк: он возвращает к тому, что случилось раньше, и часто объясняет причину. Прочитайте: It was getting dark and it was raining (фон). I had worked late (флешбэк), so I was very tired. Suddenly my car stopped (главное событие).",
          uz: "Yaxshi hikoyada uchta o‘tgan zamon birga ishlaydi va har birining o‘z vazifasi bor. Past Simple hikoyani oldinga suradi: asosiy voqealarni tartib bilan aytadi. Past Continuous fonni chizadi: hikoya boshlanganda nima bo‘layotgan edi. Past Perfect — o‘tmishga qaytish (flešbek): u oldinroq sodir bo‘lgan voqeaga qaytadi va ko‘pincha sababini tushuntiradi. O‘qing: It was getting dark and it was raining (fon). I had worked late (flešbek), so I was very tired. Suddenly my car stopped (asosiy voqea).",
        },
        rules: [
          {
            en: "Past Simple = the main events, in order: I opened the door, looked inside and screamed.",
            ru: "Past Simple = главные события по порядку: I opened the door, looked inside and screamed.",
            uz: "Past Simple = asosiy voqealar, tartib bilan: I opened the door, looked inside and screamed.",
          },
          {
            en: "Past Continuous = the background and long actions that get interrupted: The wind was blowing. I was reading when the lights went out.",
            ru: "Past Continuous = фон и длительные действия, которые прерываются: The wind was blowing. I was reading when the lights went out.",
            uz: "Past Continuous = fon va bo‘linadigan uzoq harakatlar: The wind was blowing. I was reading when the lights went out.",
          },
          {
            en: "Past Perfect = earlier events and reasons: I couldn't get in because I had lost my key.",
            ru: "Past Perfect = более ранние события и причины: I couldn't get in because I had lost my key.",
            uz: "Past Perfect = oldinroq bo‘lgan voqealar va sabablar: I couldn't get in because I had lost my key.",
          },
          {
            en: "A typical order: start with the background, then the events; add a flashback only where the reader needs it.",
            ru: "Типичный порядок: сначала фон, потом события; флешбэк добавляйте только там, где он нужен читателю.",
            uz: "Odatiy tartib: avval fon, keyin voqealar; flešbekni faqat o‘quvchiga kerak bo‘lgan joyda qo‘shing.",
          },
        ],
        pattern: "background (was / were + -ing) → events (V2) → flashback (had + V3)",
      },
      {
        t: "explain",
        head: { en: "Sequence words and typical errors", ru: "Слова последовательности и типичные ошибки", uz: "Ketma-ketlik so‘zlari va odatiy xatolar" },
        body: {
          en: "Linkers show the order of events: at first, then, after that, as soon as, when, while, by the time, suddenly, eventually, in the end. In the end means finally, after a long time or many problems; at the end of means at the last part of something (at the end of the film). Typical errors: the Past Continuous for short events (I was opening the door → I opened the door), the Past Perfect for every past action, and the Past Simple where an earlier event needs had (She told me she lost her phone → she had lost her phone).",
          ru: "Слова-связки показывают порядок событий: at first, then, after that, as soon as, when, while, by the time, suddenly, eventually, in the end. In the end значит «в итоге, в конце концов» (после долгого времени или трудностей); at the end of — «в конце чего-то» (at the end of the film). Типичные ошибки: Past Continuous для коротких событий (I was opening the door → I opened the door), Past Perfect для каждого действия в прошлом и Past Simple там, где более раннему событию нужен had (She told me she lost her phone → she had lost her phone).",
          uz: "Bog‘lovchi so‘zlar voqealar tartibini ko‘rsatadi: at first, then, after that, as soon as, when, while, by the time, suddenly, eventually, in the end. In the end — «oxir-oqibat, nihoyat» (uzoq vaqt yoki qiyinchiliklardan so‘ng); at the end of — «biror narsaning oxirida» (at the end of the film). Odatiy xatolar: qisqa voqealar uchun Past Continuous (I was opening the door → I opened the door), har bir o‘tgan harakat uchun Past Perfect va oldinroq voqeaga had kerak bo‘lgan joyda Past Simple (She told me she lost her phone → she had lost her phone).",
        },
        rules: [
          {
            en: "as soon as + Past Simple = immediately after: As soon as I got home, I called my mum.",
            ru: "as soon as + Past Simple = сразу после: As soon as I got home, I called my mum.",
            uz: "as soon as + Past Simple = darhol keyin: As soon as I got home, I called my mum.",
          },
          {
            en: "eventually / in the end = after a long time or many problems: In the end, we found a hotel.",
            ru: "eventually / in the end = после долгого времени или трудностей: In the end, we found a hotel.",
            uz: "eventually / in the end = uzoq vaqt yoki qiyinchiliklardan keyin: In the end, we found a hotel.",
          },
          {
            en: "at the end of + noun: at the end of the story, at the end of the day.",
            ru: "at the end of + существительное: at the end of the story, at the end of the day.",
            uz: "at the end of + ot: at the end of the story, at the end of the day.",
          },
          {
            en: "After said, told, realised, thought, the earlier event goes into the Past Perfect: He said he had seen her.",
            ru: "После said, told, realised, thought более раннее событие ставится в Past Perfect: He said he had seen her.",
            uz: "said, told, realised, thought dan keyin oldinroq voqea Past Perfect da bo‘ladi: He said he had seen her.",
          },
        ],
        pattern: "at first → then → suddenly → as soon as → eventually → in the end",
      },
      {
        t: "examples",
        items: [
          { en: "It was a dark evening and it was snowing heavily.", tr: { ru: "Был тёмный вечер, и шёл сильный снег.", uz: "Qorong‘i oqshom edi, qalin qor yog‘ayotgan edi." }, hl: "was snowing" },
          { en: "I was driving home when my car suddenly stopped.", tr: { ru: "Я ехал домой, когда моя машина вдруг остановилась.", uz: "Uyga mashinada ketayotgan edim, mashinam birdan to‘xtab qoldi." }, hl: "suddenly stopped" },
          {
            en: "I hadn't filled the tank that morning.", tr: { ru: "Утром я не заправил бак.", uz: "O‘sha kuni ertalab bakni to‘ldirmagan edim." }, hl: "hadn't filled",
            note: { en: "A flashback: it explains why the car stopped.", ru: "Флешбэк: объясняет, почему машина остановилась.", uz: "Flešbek: mashina nega to‘xtaganini tushuntiradi." },
          },
          {
            en: "I got out, looked around and called my brother.", tr: { ru: "Я вышел, огляделся и позвонил брату.", uz: "Mashinadan tushdim, atrofga qaradim va akamga qo‘ng‘iroq qildim." }, hl: "got out, looked around and called",
            note: { en: "Main events in order: all Past Simple.", ru: "Главные события по порядку: все в Past Simple.", uz: "Tartib bilan asosiy voqealar: hammasi Past Simple." },
          },
          { en: "While I was waiting for him, a truck stopped next to me.", tr: { ru: "Пока я его ждал, рядом со мной остановился грузовик.", uz: "Uni kutib turganimda, yonimda bir yuk mashinasi to‘xtadi." }, hl: "While I was waiting" },
          { en: "The driver had seen my lights and wanted to help.", tr: { ru: "Водитель увидел мои фары и захотел помочь.", uz: "Haydovchi chiroqlarimni ko‘rgan va yordam bermoqchi edi." }, hl: "had seen" },
          { en: "As soon as he heard my story, he gave me some petrol.", tr: { ru: "Как только он услышал мою историю, он дал мне немного бензина.", uz: "U voqeamni eshitishi bilanoq menga biroz benzin berdi." }, hl: "As soon as" },
          { en: "At first I was scared, but eventually I relaxed.", tr: { ru: "Сначала мне было страшно, но в конце концов я успокоился.", uz: "Avvaliga qo‘rqdim, lekin oxir-oqibat tinchlandim." }, hl: "eventually" },
          { en: "In the end, I got home at midnight.", tr: { ru: "В итоге я добрался домой в полночь.", uz: "Oxiri, uyga yarim tunda yetib keldim." }, hl: "In the end" },
          {
            en: "At the end of the film, everyone was crying.", tr: { ru: "В конце фильма все плакали.", uz: "Filmning oxirida hamma yig‘layotgan edi." }, hl: "At the end of",
            note: { en: "at the end of + noun = the last part of something; in the end = finally.", ru: "at the end of + существительное = последняя часть чего-то; in the end = в итоге.", uz: "at the end of + ot = biror narsaning oxirgi qismi; in the end = oxir-oqibat." },
          },
          { en: "She told me she had lost her phone on the bus.", tr: { ru: "Она сказала мне, что потеряла телефон в автобусе.", uz: "U menga telefonini avtobusda yo‘qotib qo‘yganini aytdi." }, hl: "had lost" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "power cut", ipa: "/ˈpaʊə kʌt/", pos: "noun", def: { en: "a time when there is no electricity", ru: "время, когда нет электричества", uz: "elektr toki bo‘lmagan vaqt" }, tr: { ru: "отключение электричества", uz: "svet o‘chishi" }, ex: "There was a power cut, so we used candles.", exTr: { ru: "Отключили электричество, поэтому мы зажгли свечи.", uz: "Svet o‘chib qoldi, shuning uchun sham yoqdik." } },
          { w: "torch", ipa: "/tɔːtʃ/", pos: "noun", def: { en: "a small electric light that you carry in your hand", ru: "небольшой электрический фонарь, который держат в руке", uz: "qo‘lda olib yuriladigan kichik elektr chiroq" }, tr: { ru: "фонарик", uz: "fonar, qo‘l chirog‘i" }, ex: "She switched on the torch on her phone.", exTr: { ru: "Она включила фонарик на телефоне.", uz: "U telefonidagi fonarni yoqdi." } },
          { w: "candle", ipa: "/ˈkæn.dəl/", pos: "noun", def: { en: "a stick of wax that gives light when it burns", ru: "палочка из воска, которая даёт свет, когда горит", uz: "yonganda yorug‘lik beradigan mum tayoqcha" }, tr: { ru: "свеча", uz: "sham" }, ex: "We lit some candles and told stories.", exTr: { ru: "Мы зажгли свечи и рассказывали истории.", uz: "Bir nechta sham yoqib, hikoyalar aytib berdik." } },
          { w: "knock", ipa: "/nɒk/", pos: "noun / verb", def: { en: "the sound of hitting a door to show you are there", ru: "стук в дверь, чтобы сообщить о своём приходе", uz: "kelganingizni bildirish uchun eshikni taqillatish tovushi" }, tr: { ru: "стук, стучать", uz: "taqillatish, taqillamoq" }, ex: "I heard a knock at the door.", exTr: { ru: "Я услышал стук в дверь.", uz: "Eshik taqillaganini eshitdim." } },
          { w: "freeze", ipa: "/friːz/", pos: "verb", def: { en: "to suddenly stop moving because you are afraid (froze, frozen)", ru: "вдруг замереть от страха (froze, frozen)", uz: "qo‘rquvdan birdan qotib qolmoq (froze, frozen)" }, tr: { ru: "замереть, застыть", uz: "qotib qolmoq" }, ex: "When I heard the noise, I froze.", exTr: { ru: "Услышав шум, я замер.", uz: "Shovqinni eshitib, qotib qoldim." } },
          { w: "promise", ipa: "/ˈprɒm.ɪs/", pos: "verb", def: { en: "to say that you will certainly do something", ru: "сказать, что вы обязательно что-то сделаете", uz: "biror narsani albatta qilishingizni aytmoq" }, tr: { ru: "обещать", uz: "va’da bermoq" }, ex: "They had promised to come back before ten.", exTr: { ru: "Они обещали вернуться до десяти.", uz: "Ular soat o‘ngacha qaytishga va’da bergan edi." } },
          { w: "neighbour", ipa: "/ˈneɪ.bə/", pos: "noun", def: { en: "a person who lives near you", ru: "человек, который живёт рядом с вами", uz: "yaqiningizda yashaydigan odam" }, tr: { ru: "сосед", uz: "qo‘shni" }, ex: "Our neighbour brought us some hot soup.", exTr: { ru: "Наш сосед принёс нам горячий суп.", uz: "Qo‘shnimiz bizga issiq sho‘rva olib keldi." } },
          { w: "at first", ipa: "/ət ˈfɜːst/", pos: "phrase", def: { en: "at the beginning (but later it changed)", ru: "в начале (но потом всё изменилось)", uz: "boshida (lekin keyin o‘zgardi)" }, tr: { ru: "сначала, поначалу", uz: "avvaliga" }, ex: "At first she wasn't worried.", exTr: { ru: "Сначала она не волновалась.", uz: "Avvaliga u xavotirlanmadi." } },
          { w: "as soon as", ipa: "/əz ˈsuːn əz/", pos: "conjunction", def: { en: "immediately after", ru: "сразу после того, как", uz: "darhol keyin" }, tr: { ru: "как только", uz: "…bilanoq, …gan zahoti" }, ex: "As soon as the lights came back, we cheered.", exTr: { ru: "Как только дали свет, мы закричали «ура».", uz: "Svet kelishi bilanoq xursand bo‘lib qichqirdik." } },
          { w: "eventually", ipa: "/ɪˈven.tʃu.ə.li/", pos: "adverb", def: { en: "in the end, after a long time or many problems", ru: "в итоге, после долгого времени или трудностей", uz: "oxir-oqibat, uzoq vaqt yoki qiyinchiliklardan so‘ng" }, tr: { ru: "в конце концов", uz: "oxir-oqibat" }, ex: "We waited for hours, and eventually the bus came.", exTr: { ru: "Мы ждали несколько часов, и в конце концов автобус пришёл.", uz: "Soatlab kutdik va oxir-oqibat avtobus keldi." } },
          { w: "in the end", ipa: "/ɪn ði ˈend/", pos: "phrase", def: { en: "finally, after everything that happened", ru: "в итоге, после всего, что произошло", uz: "oxirida, bo‘lib o‘tgan hamma narsadan so‘ng" }, tr: { ru: "в итоге, в конце концов", uz: "oxiri, nihoyat" }, ex: "In the end, it was the best evening of the holiday.", exTr: { ru: "В итоге это был лучший вечер за все каникулы.", uz: "Oxiri, bu ta’tilning eng yaxshi oqshomi bo‘ldi." } },
        ],
      },
      {
        t: "reading",
        title: "The night the lights went out",
        text: "It was a cold evening in January, and Madina was alone in her grandparents' house in a village near Samarkand. Her grandparents had gone to a wedding in the next village, and they had promised to come back before ten. Outside, the wind was blowing and snow was falling on the empty street.\n\nMadina was sitting by the window and reading a detective story when suddenly all the lights went out. The house was completely dark. At first she wasn't worried, because power cuts were quite common in winter. She found her phone and switched on the torch. Then she realised that the battery was almost empty: she had forgotten to charge it.\n\nWhile she was looking for candles in the kitchen, she heard a knock at the door. Madina froze. Nobody had told her about any visitors. The knock came again, louder this time. “Who is it?” she asked in a quiet voice.\n\n“It's Rustam, your neighbour!” a man answered. Madina opened the door. Rustam was holding a big torch and a box of candles. He had seen that the whole street was dark, and he knew that her grandparents were away.\n\nThey lit the candles together, and a few minutes later Rustam's wife brought a pot of hot soup. Eventually, at about eleven, the lights came back on. As soon as her grandparents got home, Madina told them the whole story. In the end, she decided it was the best evening of her winter holiday.",
        tr: {
          ru: "Был холодный январский вечер, и Мадина была одна в доме бабушки и дедушки в деревне под Самаркандом. Бабушка и дедушка уехали на свадьбу в соседнюю деревню и обещали вернуться до десяти. На улице дул ветер, и на пустую улицу падал снег. Мадина сидела у окна и читала детектив, когда вдруг погас весь свет. В доме стало совершенно темно. Сначала она не волновалась: зимой свет отключали довольно часто. Она нашла телефон и включила фонарик. Потом она поняла, что батарея почти разряжена: она забыла её зарядить. Пока она искала свечи на кухне, она услышала стук в дверь. Мадина замерла. Никто не говорил ей ни о каких гостях. Стук повторился, на этот раз громче. «Кто там?» — спросила она тихим голосом. «Это Рустам, ваш сосед!» — ответил мужчина. Мадина открыла дверь. Рустам держал большой фонарь и коробку свечей. Он увидел, что вся улица без света, и знал, что её бабушки и дедушки нет дома. Они вместе зажгли свечи, а через несколько минут жена Рустама принесла кастрюлю горячего супа. В конце концов, около одиннадцати, свет дали. Как только бабушка с дедушкой вернулись домой, Мадина рассказала им всю историю. В итоге она решила, что это был лучший вечер её зимних каникул.",
          uz: "Yanvarning sovuq oqshomi edi, Madina Samarqand yaqinidagi qishloqda bobosi va buvisining uyida yolg‘iz edi. Bobosi va buvisi qo‘shni qishloqdagi to‘yga ketgan va soat o‘ngacha qaytishga va’da bergan edi. Tashqarida shamol esar, bo‘m-bo‘sh ko‘chaga qor yog‘ayotgan edi. Madina deraza yonida o‘tirib, detektiv kitob o‘qiyotgan edi, birdan hamma chiroqlar o‘chib qoldi. Uy butunlay qorong‘i bo‘ldi. Avvaliga u xavotirlanmadi, chunki qishda svet o‘chishi odatiy hol edi. U telefonini topib, fonarni yoqdi. Keyin batareya deyarli tugab qolganini angladi: uni quvvatlashni unutgan edi. Oshxonada sham qidirayotganida eshik taqilladi. Madina qotib qoldi. Hech kim unga mehmon kelishi haqida aytmagan edi. Eshik yana, bu safar qattiqroq taqilladi. «Kim u?» — deb so‘radi u past ovozda. «Men Rustamman, qo‘shningiz!» — deb javob berdi bir erkak. Madina eshikni ochdi. Rustam qo‘lida katta fonar va bir quti sham ushlab turgan edi. U butun ko‘cha qorong‘i ekanini ko‘rgan va uning bobosi bilan buvisi uyda yo‘qligini bilardi. Ular birga sham yoqishdi, bir necha daqiqadan so‘ng Rustamning xotini bir qozon issiq sho‘rva olib keldi. Oxir-oqibat, soat o‘n birlarda svet keldi. Bobosi va buvisi uyga kelishi bilanoq Madina ularga hammasini gapirib berdi. Oxiri u bu qishki ta’tilining eng yaxshi oqshomi bo‘ldi, degan qarorga keldi.",
        },
        note: {
          en: "Find the three tenses in the story: background (was blowing, was falling), main events (went out, found, heard) and flashbacks (had gone, had forgotten, had seen).",
          ru: "Найдите в рассказе три времени: фон (was blowing, was falling), главные события (went out, found, heard) и флешбэки (had gone, had forgotten, had seen).",
          uz: "Hikoyadan uchta zamonni toping: fon (was blowing, was falling), asosiy voqealar (went out, found, heard) va flešbeklar (had gone, had forgotten, had seen).",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I was opening the door and I was seeing a man.", right: "I opened the door and saw a man.",
            why: {
              en: "Short main events go in the Past Simple. see is also a verb we rarely use in the continuous.",
              ru: "Короткие главные события ставятся в Past Simple. К тому же see почти не употребляется в длительной форме.",
              uz: "Qisqa asosiy voqealar Past Simple da bo‘ladi. Bundan tashqari, see deyarli davomli shaklda ishlatilmaydi.",
            },
          },
          {
            wrong: "While I cooked dinner, the lights went out.", right: "While I was cooking dinner, the lights went out.",
            why: {
              en: "The long background action after while needs the Past Continuous.",
              ru: "Длительное фоновое действие после while требует Past Continuous.",
              uz: "while dan keyingi uzoq fon harakati uchun Past Continuous kerak.",
            },
          },
          {
            wrong: "She told me she lost her keys the day before.", right: "She told me she had lost her keys the day before.",
            why: {
              en: "Losing the keys happened before she told me: use the Past Perfect.",
              ru: "Ключи потерялись раньше, чем она мне сказала: нужен Past Perfect. В русском здесь просто «потеряла».",
              uz: "Kalitlar u menga aytishidan oldin yo‘qolgan: Past Perfect kerak. O‘zbekchada «yo‘qotgan ekan» deyiladi.",
            },
          },
          {
            wrong: "At the end, we found the right street.", right: "In the end, we found the right street.",
            why: {
              en: "in the end = finally, after problems. at the end needs of + noun: at the end of the street.",
              ru: "in the end = в итоге, после трудностей. После at the end нужно of + существительное: at the end of the street.",
              uz: "in the end = oxir-oqibat, qiyinchiliklardan keyin. at the end dan keyin of + ot kerak: at the end of the street.",
            },
          },
          {
            wrong: "When we had arrived, we had put our bags in the room and had gone out.", right: "When we arrived, we put our bags in the room and went out.",
            why: {
              en: "These events are told in order, so the Past Simple is enough. Too much Past Perfect makes a story heavy.",
              ru: "События рассказаны по порядку, поэтому достаточно Past Simple. Слишком много Past Perfect утяжеляет рассказ.",
              uz: "Voqealar tartib bilan aytilgan, shuning uchun Past Simple yetarli. Ortiqcha Past Perfect hikoyani og‘irlashtiradi.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-narr-e1", kind: "mc",
          instr: { en: "Read the story and choose the correct answer.", ru: "Прочитайте рассказ и выберите правильный ответ.", uz: "Hikoyani o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Why was Madina alone in the house?",
          options: ["Her grandparents had gone to a wedding.", "Her grandparents were working late.", "She had moved to the village."], answer: 0,
          hint: { en: "Look at the first paragraph.", ru: "Посмотрите первый абзац.", uz: "Birinchi xatboshiga qarang." },
          why: { en: "Her grandparents had gone to a wedding in the next village.", ru: "Her grandparents had gone to a wedding in the next village — они уехали на свадьбу.", uz: "Her grandparents had gone to a wedding in the next village — ular to‘yga ketgan edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-narr-e2", kind: "mc",
          instr: { en: "Read the story and choose the correct answer.", ru: "Прочитайте рассказ и выберите правильный ответ.", uz: "Hikoyani o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Why couldn't Madina use her phone torch for long?",
          options: ["She had forgotten to charge the phone.", "The torch was broken.", "Rustam had taken her phone."], answer: 0,
          hint: { en: "Find the Past Perfect in the second paragraph.", ru: "Найдите Past Perfect во втором абзаце.", uz: "Ikkinchi xatboshidan Past Perfect ni toping." },
          why: { en: "The battery was almost empty: she had forgotten to charge it.", ru: "Батарея почти села: she had forgotten to charge it.", uz: "Batareya deyarli tugagan edi: she had forgotten to charge it." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-narr-e3", kind: "mc",
          instr: { en: "Read the story and choose the correct answer.", ru: "Прочитайте рассказ и выберите правильный ответ.", uz: "Hikoyani o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Why did Rustam come to the house?",
          options: ["He had seen that the street was dark and knew she was alone.", "Her grandparents had phoned him.", "He wanted to borrow some candles."], answer: 0,
          wrong: { 2: { en: "No — he brought candles; he didn't need them.", ru: "Нет — он сам принёс свечи.", uz: "Yo‘q — u shamlarni o‘zi olib kelgan." } },
          hint: { en: "Look at the fourth paragraph.", ru: "Посмотрите четвёртый абзац.", uz: "To‘rtinchi xatboshiga qarang." },
          why: { en: "He had seen that the whole street was dark, and he knew that her grandparents were away.", ru: "He had seen that the whole street was dark… — он увидел, что света нет, и знал, что она одна.", uz: "He had seen that the whole street was dark… — u svet yo‘qligini ko‘rgan va uning yolg‘izligini bilgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-narr-e4", kind: "multi",
          instr: { en: "Choose all the sentences that are true for the story.", ru: "Выберите все предложения, которые верны для рассказа.", uz: "Hikoyaga mos keladigan barcha gaplarni tanlang." },
          prompt: "Which sentences are true?",
          options: [
            "It was snowing when the lights went out.",
            "Madina was reading when the lights went out.",
            "Madina had invited Rustam earlier that day.",
            "The electricity came back at about eleven.",
            "Her grandparents came home before the lights went out.",
          ],
          answer: [0, 1, 3],
          hint: { en: "Check each detail in the text.", ru: "Проверьте каждую деталь по тексту.", uz: "Har bir tafsilotni matndan tekshiring." },
          why: { en: "Nobody had told her about visitors, so she hadn't invited Rustam. Her grandparents got home after the lights came back.", ru: "Никто не говорил ей о гостях, значит, она не приглашала Рустама. Бабушка с дедушкой вернулись уже после того, как дали свет.", uz: "Hech kim unga mehmon haqida aytmagan, demak, u Rustamni taklif qilmagan. Bobosi va buvisi svet kelgandan keyin qaytdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-narr-e5", kind: "match",
          instr: { en: "Match each sentence from the story with its job.", ru: "Соедините каждое предложение из рассказа с его функцией.", uz: "Hikoyadagi har bir gapni uning vazifasi bilan moslang." },
          pairs: [
            { en: "Snow was falling on the empty street.", m: { en: "background: the scene", ru: "фон: обстановка", uz: "fon: manzara" } },
            { en: "All the lights went out.", m: { en: "a main event in the story", ru: "главное событие истории", uz: "hikoyaning asosiy voqeasi" } },
            { en: "She had forgotten to charge it.", m: { en: "an earlier event (a flashback)", ru: "более раннее событие (флешбэк)", uz: "oldinroq bo‘lgan voqea (flešbek)" } },
            { en: "She was looking for candles when she heard a knock.", m: { en: "a long action interrupted by a short one", ru: "длительное действие, прерванное коротким", uz: "qisqa harakat bo‘lgan uzoq harakat" } },
          ],
          hint: { en: "Look at the tense of each verb.", ru: "Посмотрите на время каждого глагола.", uz: "Har bir fe’lning zamoniga qarang." },
          why: { en: "Past Continuous = background; Past Simple = events; Past Perfect = flashback; Past Continuous + when + Past Simple = interruption.", ru: "Past Continuous = фон; Past Simple = события; Past Perfect = флешбэк; Past Continuous + when + Past Simple = прерывание.", uz: "Past Continuous = fon; Past Simple = voqealar; Past Perfect = flešbek; Past Continuous + when + Past Simple = bo‘linish." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-narr-e6", kind: "mc",
          instr: { en: "Put the events in the order they happened.", ru: "Расставьте события в том порядке, в котором они произошли.", uz: "Voqealarni sodir bo‘lgan tartibda joylashtiring." },
          prompt: "A) Rustam knocked at the door. B) Madina's grandparents left for the wedding. C) The lights went out.",
          options: ["B, C, A", "C, B, A", "A, B, C"], answer: 0,
          hint: { en: "The Past Perfect (had gone) shows the earliest event.", ru: "Past Perfect (had gone) показывает самое раннее событие.", uz: "Past Perfect (had gone) eng oldingi voqeani ko‘rsatadi." },
          why: { en: "First the grandparents had gone, then the lights went out, then Rustam knocked.", ru: "Сначала уехали бабушка с дедушкой, потом погас свет, потом постучал Рустам.", uz: "Avval bobosi va buvisi ketgan, keyin svet o‘chdi, so‘ng Rustam eshikni taqillatdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-narr-e7", kind: "fill", instr: FILL_VERB,
          prompt: "I ___ (walk) through the park when I heard someone shouting.",
          answer: ["was walking"],
          tr: { ru: "Я шёл через парк, когда услышал, как кто-то кричит.", uz: "Parkdan o‘tib ketayotgan edim, kimdir baqirayotganini eshitdim." },
          hint: { en: "The long background action.", ru: "Длительное фоновое действие.", uz: "Uzoq fon harakati." },
          why: { en: "I was walking (background) when I heard (event).", ru: "I was walking (фон) when I heard (событие).", uz: "I was walking (fon) when I heard (voqea)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-narr-e8", kind: "fill", instr: FILL_VERB,
          prompt: "She couldn't open the door because she ___ (lose) her key.",
          answer: ["had lost", "'d lost"],
          tr: { ru: "Она не могла открыть дверь, потому что потеряла ключ.", uz: "U eshikni ocholmadi, chunki kalitini yo‘qotib qo‘ygan edi." },
          hint: { en: "A reason that happened earlier.", ru: "Причина, которая случилась раньше.", uz: "Oldinroq sodir bo‘lgan sabab." },
          why: { en: "She lost the key first → had lost.", ru: "Сначала она потеряла ключ → had lost.", uz: "Avval kalitni yo‘qotgan → had lost." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-narr-e9", kind: "fill", instr: FILL_VERB,
          prompt: "As soon as the rain stopped, we ___ (go) outside.",
          answer: ["went"],
          tr: { ru: "Как только кончился дождь, мы вышли на улицу.", uz: "Yomg‘ir to‘xtashi bilanoq tashqariga chiqdik." },
          hint: { en: "A main event that happened immediately after.", ru: "Главное событие сразу после.", uz: "Darhol keyin sodir bo‘lgan asosiy voqea." },
          why: { en: "as soon as shows the order: the rain stopped → we went outside. Past Simple.", ru: "as soon as показывает порядок: дождь кончился → мы вышли. Past Simple.", uz: "as soon as tartibni ko‘rsatadi: yomg‘ir to‘xtadi → chiqdik. Past Simple." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-narr-e10", kind: "mc", instr: CHOOSE,
          prompt: "We looked everywhere for the keys. ___, we found them in the car.",
          options: ["In the end", "At the end", "At first"], answer: 0,
          wrong: { 1: { en: "At the end needs of + noun (at the end of the day).", ru: "После At the end нужно of + существительное (at the end of the day).", uz: "At the end dan keyin of + ot kerak (at the end of the day)." } },
          hint: { en: "finally, after a long search", ru: "в итоге, после долгих поисков", uz: "uzoq qidiruvdan keyin, nihoyat" },
          why: { en: "In the end = finally, after problems.", ru: "In the end = в итоге, после трудностей.", uz: "In the end = oxir-oqibat, qiyinchiliklardan keyin." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-narr-e11", kind: "fix", instr: FIX,
          sentence: "When I got to the bus stop, the bus has already left.",
          at: 9, answer: ["had"],
          hint: { en: "The story is in the past.", ru: "Рассказ — в прошлом.", uz: "Hikoya o‘tmishda." },
          why: { en: "the bus had already left (before I got there).", ru: "the bus had already left (до того, как я пришёл).", uz: "the bus had already left (men kelishimdan oldin)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-narr-e12", kind: "fix", instr: FIX,
          sentence: "It was raining and the wind were blowing.",
          at: 6, answer: ["was"],
          hint: { en: "the wind = it.", ru: "the wind = it.", uz: "the wind = it." },
          why: { en: "the wind was blowing.", ru: "the wind was blowing — с it нужно was.", uz: "the wind was blowing — it bilan was kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-narr-e13", kind: "fix", instr: FIX,
          sentence: "At the end, we decided to take a taxi.",
          at: 0, answer: ["In"],
          hint: { en: "finally, after thinking about it", ru: "в итоге, после раздумий", uz: "o‘ylab ko‘rgach, oxir-oqibat" },
          why: { en: "In the end = finally. At the end of needs a noun.", ru: "In the end = в итоге. После At the end of нужно существительное.", uz: "In the end = oxir-oqibat. At the end of dan keyin ot kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-narr-e14", kind: "order", instr: ORDER,
          words: ["She", "told", "me", "that", "she", "had", "seen", "a", "ghost."],
          tr: { ru: "Она сказала мне, что видела привидение.", uz: "U menga arvoh ko‘rganini aytdi." },
          hint: { en: "told me that + Past Perfect.", ru: "told me that + Past Perfect.", uz: "told me that + Past Perfect." },
          why: { en: "She told me that she had seen a ghost. Seeing came before telling.", ru: "She told me that she had seen a ghost. Сначала увидела, потом рассказала.", uz: "She told me that she had seen a ghost. Avval ko‘rgan, keyin aytgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-narr-e15", kind: "order", instr: ORDER_Q,
          words: ["Why", "had", "the", "driver", "stopped", "his", "truck?"],
          tr: { ru: "Почему водитель остановил свой грузовик?", uz: "Haydovchi nega yuk mashinasini to‘xtatgan edi?" },
          hint: { en: "Why + had + subject + V3?", ru: "Why + had + подлежащее + V3?", uz: "Why + had + ega + V3?" },
          why: { en: "Why had the driver stopped his truck?", ru: "Why had the driver stopped his truck?", uz: "Why had the driver stopped his truck?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-narr-e16", kind: "listen", instr: LISTEN,
          say: "I was sitting by the window when suddenly all the lights went out. I had forgotten to charge my phone, of course.",
          prompt: "What was the speaker doing when the lights went out?",
          options: ["Sitting by the window", "Charging the phone", "Looking for candles"], answer: 0,
          wrong: { 1: { en: "She had forgotten to charge it — so she wasn't charging it.", ru: "Она забыла его зарядить — значит, не заряжала.", uz: "U telefonni quvvatlashni unutgan — demak, quvvatlamayotgan edi." } },
          hint: { en: "Listen for was + -ing.", ru: "Слушайте was + -ing.", uz: "was + -ing ga quloq soling." },
          why: { en: "I was sitting by the window when the lights went out.", ru: "I was sitting by the window — она сидела у окна.", uz: "I was sitting by the window — u deraza yonida o‘tirgan edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-narr-e17", kind: "dict", instr: DICT,
          say: "As soon as her grandparents got home, Madina told them the whole story.",
          answer: ["As soon as her grandparents got home, Madina told them the whole story."],
          hint: { en: "Two Past Simple verbs: got, told.", ru: "Два глагола в Past Simple: got, told.", uz: "Ikki Past Simple fe’li: got, told." },
          why: { en: "as soon as + Past Simple, Past Simple.", ru: "as soon as + Past Simple, Past Simple.", uz: "as soon as + Past Simple, Past Simple." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat the short version of Madina's story. Then retell it in your own words without looking, using all three tenses.",
          ru: "Послушайте и повторите краткую версию истории Мадины. Затем перескажите её своими словами, не глядя в текст, используя все три времени.",
          uz: "Madina hikoyasining qisqa variantini tinglang va takrorlang. Keyin matnga qaramay, uchala zamonni ishlatib, o‘z so‘zlaringiz bilan qayta gapirib bering.",
        },
        lines: [
          { voice: "f", text: "It was a cold evening and snow was falling.", tr: { ru: "Был холодный вечер, и падал снег.", uz: "Sovuq oqshom edi, qor yog‘ayotgan edi." } },
          { voice: "f", text: "Madina was reading when the lights went out.", tr: { ru: "Мадина читала, когда погас свет.", uz: "Madina kitob o‘qiyotganida svet o‘chib qoldi." } },
          { voice: "f2", text: "She had forgotten to charge her phone.", tr: { ru: "Она забыла зарядить телефон.", uz: "U telefonini quvvatlashni unutgan edi." } },
          { voice: "m", text: "While she was looking for candles, someone knocked at the door.", tr: { ru: "Пока она искала свечи, кто-то постучал в дверь.", uz: "U sham qidirayotganida kimdir eshikni taqillatdi." } },
          { voice: "m", text: "In the end, it was the best evening of her holiday.", tr: { ru: "В итоге это был лучший вечер её каникул.", uz: "Oxiri, bu uning ta’tilidagi eng yaxshi oqshom bo‘ldi." } },
        ],
      },
      {
        t: "write", min: 120,
        prompt: {
          en: "Write a short story (120–180 words) that begins: It was late and everyone was asleep… Use the Past Continuous for the background, the Past Simple for the main events and at least two flashbacks in the Past Perfect. Use at least four linkers: at first, suddenly, as soon as, eventually, in the end.",
          ru: "Напишите небольшой рассказ (120–180 слов), который начинается так: It was late and everyone was asleep… Используйте Past Continuous для фона, Past Simple для главных событий и не менее двух флешбэков в Past Perfect. Употребите не менее четырёх связок: at first, suddenly, as soon as, eventually, in the end.",
          uz: "It was late and everyone was asleep… bilan boshlanadigan qisqa hikoya yozing (120–180 so‘z). Fon uchun Past Continuous, asosiy voqealar uchun Past Simple va kamida ikkita Past Perfect flešbekini ishlating. Kamida to‘rtta bog‘lovchi so‘z qo‘llang: at first, suddenly, as soon as, eventually, in the end.",
        },
        tips: [
          { en: "Paragraph 1: the scene. Paragraph 2: the events. Paragraph 3: the ending.", ru: "Абзац 1: обстановка. Абзац 2: события. Абзац 3: развязка.", uz: "1-xatboshi: manzara. 2-xatboshi: voqealar. 3-xatboshi: yakun." },
          { en: "Use the Past Perfect to explain why something happened.", ru: "Используйте Past Perfect, чтобы объяснить, почему что-то произошло.", uz: "Biror narsa nega sodir bo‘lganini tushuntirish uchun Past Perfect ishlating." },
          { en: "Check: in the end (finally), at the end of + noun.", ru: "Проверьте: in the end (в итоге), at the end of + существительное.", uz: "Tekshiring: in the end (oxir-oqibat), at the end of + ot." },
        ],
        model: "It was late and everyone was asleep. Outside, a strong wind was blowing and a dog was barking somewhere. I was lying in bed, but I couldn't sleep because I had drunk three cups of coffee that evening. Suddenly I heard a noise in the kitchen. At first I thought it was my brother, but then I remembered that he had gone to Tashkent for the weekend. I got up quietly, picked up my phone and walked down the stairs. My heart was beating fast. As soon as I opened the kitchen door, I saw two green eyes in the dark. It was our neighbour's cat! Someone had left the window open, and the cat had come in to look for food. Eventually I gave it some milk and carried it home. In the end, I fell asleep at three in the morning.",
        modelTr: {
          ru: "Было поздно, и все спали. На улице дул сильный ветер, и где-то лаяла собака. Я лежал в кровати, но не мог уснуть, потому что вечером выпил три чашки кофе. Вдруг я услышал шум на кухне. Сначала я подумал, что это брат, но потом вспомнил, что он уехал в Ташкент на выходные. Я тихо встал, взял телефон и спустился по лестнице. Сердце быстро билось. Как только я открыл дверь кухни, я увидел в темноте два зелёных глаза. Это была соседская кошка! Кто-то оставил окно открытым, и кошка забралась, чтобы поискать еду. В конце концов я дал ей молока и отнёс домой. В итоге я уснул в три часа ночи.",
          uz: "Kech edi, hamma uxlayotgan edi. Tashqarida kuchli shamol esar, qayerdadir it hurayotgan edi. Men to‘shakda yotgan edim, lekin uxlay olmasdim, chunki o‘sha kechqurun uch chashka qahva ichgan edim. Birdan oshxonadan shovqin eshitdim. Avvaliga akam deb o‘yladim, lekin keyin u dam olish kunlari uchun Toshkentga ketganini esladim. Sekin turdim, telefonimni oldim va zinadan pastga tushdim. Yuragim tez urayotgan edi. Oshxona eshigini ochishim bilanoq qorong‘ida ikkita yashil ko‘zni ko‘rdim. Bu qo‘shnimizning mushugi edi! Kimdir derazani ochiq qoldirgan, mushuk esa ovqat qidirib kirgan edi. Oxir-oqibat unga biroz sut berdim va uyiga olib bordim. Oxiri tungi soat uchda uxlab qoldim.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-narr-q1", kind: "mc", instr: CHOOSE,
        prompt: "I ___ a shower when someone rang the doorbell.",
        options: ["was having", "had had", "have had"], answer: 0,
        hint: { en: "A long action interrupted by a short one.", ru: "Длительное действие, прерванное коротким.", uz: "Qisqa harakat bo‘lgan uzoq harakat." },
        why: { en: "I was having a shower (in progress) when someone rang (short action).", ru: "I was having a shower (в процессе) when someone rang (короткое действие).", uz: "I was having a shower (davom etayotgan) when someone rang (qisqa harakat)." },
      },
      {
        id: "b1-narr-q2", kind: "mc", instr: CHOOSE,
        prompt: "When I got to the party, Anna wasn't there. She ___ home.",
        options: ["had already gone", "was already going", "already goes"], answer: 0,
        hint: { en: "She left before I arrived.", ru: "Она ушла до моего прихода.", uz: "U men kelishimdan oldin ketgan." },
        why: { en: "Earlier event → Past Perfect: She had already gone home.", ru: "Более раннее событие → Past Perfect: She had already gone home.", uz: "Oldinroq voqea → Past Perfect: She had already gone home." },
      },
      {
        id: "b1-narr-q3", kind: "fill", instr: FILL_VERB,
        prompt: "As soon as I ___ (see) the news, I called my sister.",
        answer: ["saw"],
        tr: { ru: "Как только я увидел новости, я позвонил сестре.", uz: "Yangilikni ko‘rishim bilanoq singlimga qo‘ng‘iroq qildim." },
        hint: { en: "as soon as + Past Simple.", ru: "as soon as + Past Simple.", uz: "as soon as + Past Simple." },
        why: { en: "As soon as I saw the news, I called… — two events in order.", ru: "As soon as I saw the news, I called… — два события по порядку.", uz: "As soon as I saw the news, I called… — tartib bilan ikki voqea." },
      },
      {
        id: "b1-narr-q4", kind: "fix", instr: FIX,
        sentence: "In the end of the lesson, the teacher gave us homework.",
        at: 0, answer: ["At"],
        hint: { en: "… the end of + noun.", ru: "… the end of + существительное.", uz: "… the end of + ot." },
        why: { en: "At the end of the lesson = in the last part of the lesson.", ru: "At the end of the lesson = в конце урока.", uz: "At the end of the lesson = darsning oxirida." },
      },
      {
        id: "b1-narr-q5", kind: "mc", instr: CHOOSE,
        prompt: "Which tense do we usually use for the background of a story?",
        options: ["Past Continuous", "Past Perfect", "Present Simple"], answer: 0,
        hint: { en: "The wind was blowing. Snow was falling.", ru: "The wind was blowing. Snow was falling.", uz: "The wind was blowing. Snow was falling." },
        why: { en: "The Past Continuous paints the scene; the Past Simple tells the events; the Past Perfect goes back in time.", ru: "Past Continuous рисует обстановку; Past Simple рассказывает события; Past Perfect возвращает назад во времени.", uz: "Past Continuous manzarani chizadi; Past Simple voqealarni aytadi; Past Perfect o‘tmishga qaytaradi." },
      },
    ],
  },
  {
    id: "b1-story-listen", level: "b1", unit: "b1-u2", title: "Listening: a story",
    mins: 15, skills: ["listening", "vocabulary", "writing"],
    goal: {
      en: "You will be able to follow a spoken story: the order of events, how the speaker felt at each stage, and the important details.",
      ru: "Вы научитесь понимать рассказ на слух: порядок событий, чувства рассказчика на каждом этапе и важные детали.",
      uz: "Siz og‘zaki hikoyani tinglab tushunishni o‘rganasiz: voqealar tartibi, hikoyachining har bir bosqichdagi his-tuyg‘ulari va muhim tafsilotlar.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How to listen to a story", ru: "Как слушать историю", uz: "Hikoyani qanday tinglash kerak" },
        body: {
          en: "When you listen to a story, you don't need every word. On the first listening, follow the main line: what happened first, next and in the end. Linkers such as at first, then, suddenly, while, by the time and in the end are signposts. On the second listening, catch the details: names, places, times, colours, numbers. Feelings are shown by adjectives (relieved, embarrassed) and by the speaker's voice: it goes up with surprise and slows down with bad news.",
          ru: "Когда вы слушаете историю, не нужно понимать каждое слово. При первом прослушивании следите за главной линией: что случилось сначала, потом и в конце. Связки at first, then, suddenly, while, by the time, in the end — это указатели. При втором прослушивании ловите детали: имена, места, время, цвета, числа. Чувства выражаются прилагательными (relieved, embarrassed) и голосом рассказчика: он повышается от удивления и замедляется на плохих новостях.",
          uz: "Hikoyani tinglaganda har bir so‘zni tushunish shart emas. Birinchi tinglashda asosiy chiziqni kuzating: avval, keyin va oxirida nima bo‘ldi. at first, then, suddenly, while, by the time, in the end kabi bog‘lovchilar — yo‘l ko‘rsatkichlar. Ikkinchi tinglashda tafsilotlarni ilg‘ang: ismlar, joylar, vaqt, ranglar, raqamlar. His-tuyg‘ular sifatlar (relieved, embarrassed) va hikoyachining ovozi orqali bildiriladi: hayratda ovoz ko‘tariladi, yomon xabarda sekinlashadi.",
        },
        rules: [
          {
            en: "Before you listen: read the questions and guess what the story is about.",
            ru: "Перед прослушиванием: прочитайте вопросы и угадайте, о чём история.",
            uz: "Tinglashdan oldin: savollarni o‘qing va hikoya nima haqida ekanini taxmin qiling.",
          },
          {
            en: "First listening: the sequence. Note the linkers and the Past Simple verbs.",
            ru: "Первое прослушивание: последовательность. Отмечайте связки и глаголы в Past Simple.",
            uz: "Birinchi tinglash: ketma-ketlik. Bog‘lovchilar va Past Simple fe’llarini belgilang.",
          },
          {
            en: "Second listening: the details — who, where, when, what colour, how many.",
            ru: "Второе прослушивание: детали — кто, где, когда, какого цвета, сколько.",
            uz: "Ikkinchi tinglash: tafsilotlar — kim, qayerda, qachon, qanday rangda, nechta.",
          },
          {
            en: "Listen for had + V3 (often 'd): it often gives the reason. I panicked because I'd taken the wrong bag.",
            ru: "Ловите had + V3 (часто 'd): так часто называют причину. I panicked because I'd taken the wrong bag.",
            uz: "had + V3 (ko‘pincha 'd) ga e’tibor bering: u ko‘pincha sababni bildiradi. I panicked because I'd taken the wrong bag.",
          },
        ],
        pattern: "1st listening: sequence → 2nd listening: details and feelings",
      },
      {
        t: "explain",
        head: { en: "Words for feelings in stories", ru: "Слова для чувств в историях", uz: "Hikoyalardagi his-tuyg‘u so‘zlari" },
        body: {
          en: "Storytellers say how they felt at each stage. nervous / worried = before something difficult; panic = sudden strong fear; annoyed = a little angry; embarrassed = you feel silly in front of other people; relieved = happy because a problem has ended; amazed = very surprised; grateful = thankful. Remember: -ed adjectives describe how a person feels (I was embarrassed); -ing adjectives describe the thing or situation that causes the feeling (It was embarrassing).",
          ru: "Рассказчики говорят, что чувствовали на каждом этапе. nervous / worried — перед чем-то трудным; panic — внезапный сильный страх; annoyed — раздражённый, немного злой; embarrassed — неловко перед другими людьми; relieved — облегчение, потому что проблема закончилась; amazed — очень удивлён; grateful — благодарен. Запомните: прилагательные на -ed описывают чувства человека (I was embarrassed); на -ing — вещь или ситуацию, которая вызывает чувство (It was embarrassing).",
          uz: "Hikoyachilar har bir bosqichda o‘zlarini qanday his qilganini aytadi. nervous / worried — qiyin narsadan oldin; panic — to‘satdan kuchli qo‘rquv; annoyed — biroz jahli chiqqan; embarrassed — boshqalar oldida noqulay; relieved — muammo tugagani uchun yengil tortgan; amazed — juda hayron; grateful — minnatdor. Esda tuting: -ed bilan tugaydigan sifatlar odamning his-tuyg‘usini bildiradi (I was embarrassed); -ing bilan tugaydiganlari esa shu tuyg‘uni keltirib chiqargan narsa yoki vaziyatni (It was embarrassing).",
        },
        rules: [
          {
            en: "I was relieved when I found my bag. (the problem ended)",
            ru: "I was relieved when I found my bag. (проблема закончилась — облегчение)",
            uz: "I was relieved when I found my bag. (muammo tugadi — yengil tortish)",
          },
          {
            en: "-ed = the person's feeling; -ing = the cause: I was amazed. The story was amazing.",
            ru: "-ed = чувство человека; -ing = причина: I was amazed. The story was amazing.",
            uz: "-ed = odamning tuyg‘usi; -ing = sabab: I was amazed. The story was amazing.",
          },
          {
            en: "Not a false friend: relieved is not relaxed. Relaxed = calm, not worried; relieved = a problem has just ended.",
            ru: "Не путайте: relieved — не relaxed. Relaxed — спокойный, расслабленный; relieved — почувствовал облегчение, потому что проблема только что закончилась.",
            uz: "Adashtirmang: relieved — relaxed emas. Relaxed — xotirjam, bo‘shashgan; relieved — muammo endigina tugagani uchun yengil tortgan.",
          },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "I was so nervous that I couldn't eat breakfast.", tr: { ru: "Я так нервничал, что не мог позавтракать.", uz: "Shunchalik hayajonlandimki, nonushta qila olmadim." }, hl: "nervous" },
          { en: "When I saw the empty seat, I started to panic.", tr: { ru: "Когда я увидел пустое место, я запаниковал.", uz: "Bo‘sh o‘rindiqni ko‘rib, vahimaga tusha boshladim." }, hl: "panic" },
          { en: "I felt really embarrassed because everyone was watching.", tr: { ru: "Мне было очень неловко, потому что все смотрели.", uz: "Juda noqulay bo‘ldim, chunki hamma qarab turgan edi." }, hl: "embarrassed" },
          { en: "She was annoyed because the train was late again.", tr: { ru: "Она была раздражена, потому что поезд снова опаздывал.", uz: "Uning jahli chiqdi, chunki poyezd yana kechikayotgan edi." }, hl: "annoyed" },
          {
            en: "We were relieved when the plane finally landed.", tr: { ru: "Мы вздохнули с облегчением, когда самолёт наконец приземлился.", uz: "Samolyot nihoyat qo‘nganida yengil tortdik." }, hl: "relieved",
            note: { en: "relieved = the worry is over.", ru: "relieved = тревога закончилась.", uz: "relieved = xavotir tugadi." },
          },
          { en: "I was amazed to see my cousin at the airport.", tr: { ru: "Я был поражён, увидев двоюродного брата в аэропорту.", uz: "Aeroportda amakivachchamni ko‘rib, hayratda qoldim." }, hl: "amazed" },
          {
            en: "What a coincidence! We were on the same flight.", tr: { ru: "Какое совпадение! Мы летели одним рейсом.", uz: "Qanday tasodif! Biz bir reysda uchgan ekanmiz." }, hl: "What a coincidence!",
            note: { en: "coincidence = two things happen together by chance, and it is surprising.", ru: "coincidence — две вещи случайно совпали, и это удивительно.", uz: "coincidence — ikki narsaning tasodifan bir vaqtga to‘g‘ri kelishi, va bu hayratlanarli." },
          },
          { en: "Luckily, someone had found my bag.", tr: { ru: "К счастью, кто-то нашёл мою сумку.", uz: "Baxtimga, kimdir sumkamni topib olgan ekan." }, hl: "Luckily" },
          { en: "Unfortunately, the last bus had already left.", tr: { ru: "К сожалению, последний автобус уже ушёл.", uz: "Afsuski, oxirgi avtobus allaqachon ketib bo‘lgan edi." }, hl: "Unfortunately" },
          { en: "I'm so grateful for your help.", tr: { ru: "Я так благодарен за вашу помощь.", uz: "Yordamingiz uchun juda minnatdorman." }, hl: "grateful" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "luggage", ipa: "/ˈlʌɡ.ɪdʒ/", pos: "noun (uncountable)", def: { en: "the bags and suitcases you take on a journey", ru: "сумки и чемоданы, которые берут в поездку", uz: "safarga olinadigan sumka va chamadonlar" }, tr: { ru: "багаж", uz: "yuk, bagaj" }, ex: "My luggage was very heavy.", exTr: { ru: "Мой багаж был очень тяжёлым.", uz: "Yukim juda og‘ir edi." } },
          { w: "identical", ipa: "/aɪˈden.tɪ.kəl/", pos: "adjective", def: { en: "exactly the same", ru: "совершенно одинаковый", uz: "aynan bir xil" }, tr: { ru: "одинаковый, идентичный", uz: "bir xil, aynan o‘xshash" }, ex: "The two suitcases were identical.", exTr: { ru: "Два чемодана были совершенно одинаковыми.", uz: "Ikki chamadon aynan bir xil edi." } },
          { w: "label", ipa: "/ˈleɪ.bəl/", pos: "noun", def: { en: "a small piece of paper on something that gives information about it", ru: "небольшой листок на предмете с информацией о нём", uz: "biror narsa haqida ma’lumot yozilgan kichik qog‘oz" }, tr: { ru: "бирка, ярлык", uz: "yorliq, birka" }, ex: "His name was on the label.", exTr: { ru: "Его имя было на бирке.", uz: "Uning ismi yorliqda yozilgan edi." } },
          { w: "panic", ipa: "/ˈpæn.ɪk/", pos: "verb", def: { en: "to feel sudden fear and not be able to think clearly", ru: "почувствовать внезапный страх и перестать ясно мыслить", uz: "to‘satdan qo‘rqib, aniq fikrlay olmay qolmoq" }, tr: { ru: "паниковать", uz: "vahimaga tushmoq" }, ex: "Don't panic! We'll find your passport.", exTr: { ru: "Не паникуй! Мы найдём твой паспорт.", uz: "Vahima qilma! Pasportingni topamiz." } },
          { w: "annoyed", ipa: "/əˈnɔɪd/", pos: "adjective", def: { en: "a little angry", ru: "немного рассерженный, раздражённый", uz: "biroz jahli chiqqan" }, tr: { ru: "раздражённый", uz: "jahli chiqqan, asabiylashgan" }, ex: "I was annoyed with myself for being late.", exTr: { ru: "Я злился на себя за опоздание.", uz: "Kechikkanim uchun o‘zimdan jahlim chiqdi." } },
          { w: "embarrassed", ipa: "/ɪmˈbær.əst/", pos: "adjective", def: { en: "feeling silly or uncomfortable in front of other people", ru: "чувствующий себя глупо или неловко перед другими", uz: "boshqalar oldida o‘zini noqulay yoki kulgili his qilgan" }, tr: { ru: "смущённый", uz: "uyalgan, xijolat bo‘lgan" }, ex: "He felt embarrassed when he called her by the wrong name.", exTr: { ru: "Ему стало неловко, когда он назвал её чужим именем.", uz: "Uni noto‘g‘ri ism bilan chaqirganida xijolat bo‘ldi." } },
          { w: "relieved", ipa: "/rɪˈliːvd/", pos: "adjective", def: { en: "happy because a problem or worry has ended", ru: "довольный, потому что проблема или тревога закончилась", uz: "muammo yoki xavotir tugagani uchun xursand" }, tr: { ru: "испытывающий облегчение", uz: "yengil tortgan" }, ex: "I was so relieved when I saw my bag.", exTr: { ru: "Я так обрадовался, когда увидел свою сумку.", uz: "Sumkamni ko‘rib, juda yengil tortdim." } },
          { w: "grateful", ipa: "/ˈɡreɪt.fəl/", pos: "adjective", def: { en: "feeling thankful to someone", ru: "чувствующий благодарность", uz: "kimgadir minnatdorlik his qilgan" }, tr: { ru: "благодарный", uz: "minnatdor" }, ex: "We were very grateful to our neighbours.", exTr: { ru: "Мы были очень благодарны соседям.", uz: "Qo‘shnilarimizdan juda minnatdor edik." } },
          { w: "coincidence", ipa: "/kəʊˈɪn.sɪ.dəns/", pos: "noun", def: { en: "a surprising situation when two things happen together by chance", ru: "удивительная ситуация, когда две вещи случайно совпадают", uz: "ikki narsa tasodifan bir vaqtga to‘g‘ri keladigan hayratli holat" }, tr: { ru: "совпадение", uz: "tasodif" }, ex: "What a coincidence! I was born in that hospital too.", exTr: { ru: "Какое совпадение! Я тоже родился в этой больнице.", uz: "Qanday tasodif! Men ham o‘sha shifoxonada tug‘ilganman." } },
          { w: "luckily", ipa: "/ˈlʌk.ɪ.li/", pos: "adverb", def: { en: "used to say that something good happened by chance", ru: "говорят, когда случайно произошло что-то хорошее", uz: "tasodifan yaxshi narsa bo‘lganini aytish uchun ishlatiladi" }, tr: { ru: "к счастью", uz: "baxtga, omadga" }, ex: "Luckily, the taxi driver found my phone.", exTr: { ru: "К счастью, таксист нашёл мой телефон.", uz: "Baxtimga, taksi haydovchisi telefonimni topdi." } },
          { w: "stranger", ipa: "/ˈstreɪn.dʒə/", pos: "noun", def: { en: "a person you do not know", ru: "человек, которого вы не знаете", uz: "siz tanimaydigan odam" }, tr: { ru: "незнакомец", uz: "notanish odam, begona" }, ex: "A stranger helped me with my suitcase.", exTr: { ru: "Незнакомец помог мне с чемоданом.", uz: "Bir notanish odam chamadonimni ko‘tarishga yordam berdi." } },
          { w: "groom", ipa: "/ɡruːm/", pos: "noun", def: { en: "a man on the day of his wedding", ru: "мужчина в день своей свадьбы", uz: "to‘yi bo‘layotgan kundagi yigit" }, tr: { ru: "жених", uz: "kuyov" }, ex: "The groom's uncle gave a funny speech.", exTr: { ru: "Дядя жениха произнёс смешную речь.", uz: "Kuyovning amakisi kulgili nutq so‘zladi." } },
        ],
      },
      {
        t: "listen",
        title: "The wrong suitcase",
        intro: {
          en: "Dilnoza has just come back from her cousin's wedding in Moscow. Listen to her telling her friend Sara about the journey. First listen for the order of events, then listen again for details and feelings.",
          ru: "Дилноза только что вернулась со свадьбы двоюродной сестры в Москве. Послушайте, как она рассказывает подруге Саре о поездке. Сначала следите за порядком событий, затем послушайте ещё раз, обращая внимание на детали и чувства.",
          uz: "Dilnoza Moskvadagi xolavachchasining to‘yidan endigina qaytdi. Uning dugonasi Saraga safar haqida gapirib berayotganini tinglang. Avval voqealar tartibiga, keyin qayta tinglab, tafsilotlar va his-tuyg‘ularga e’tibor bering.",
        },
        lines: [
          { who: "Sara", voice: "f2", text: "Dilnoza! How was Moscow? Did you get to the wedding?", tr: { ru: "Дилноза! Как Москва? Ты успела на свадьбу?", uz: "Dilnoza! Moskva qalay? To‘yga yetib bordingmi?" } },
          { who: "Dilnoza", voice: "f", text: "Oh, Sara, you won't believe it. It was the strangest journey of my life.", tr: { ru: "Ох, Сара, ты не поверишь. Это была самая странная поездка в моей жизни.", uz: "Voy, Sara, ishonmaysan. Bu hayotimdagi eng g‘alati safar bo‘ldi." } },
          { who: "Sara", voice: "f2", text: "Why? What happened?", tr: { ru: "Почему? Что случилось?", uz: "Nega? Nima bo‘ldi?" } },
          { who: "Dilnoza", voice: "f", text: "Well, I was flying from Tashkent on Friday morning. My cousin Olga was getting married on Saturday, and I was carrying her wedding present in my suitcase. It was a beautiful silk scarf from Margilan.", tr: { ru: "Ну, я летела из Ташкента в пятницу утром. Моя двоюродная сестра Ольга выходила замуж в субботу, и я везла ей свадебный подарок в чемодане. Это был красивый шёлковый платок из Маргилана.", uz: "Xullas, juma kuni ertalab Toshkentdan uchayotgan edim. Xolavachcham Olga shanba kuni turmushga chiqayotgan edi va men uning to‘y sovg‘asini chamadonimda olib ketayotgan edim. Bu Marg‘ilondan olingan chiroyli ipak ro‘mol edi." } },
          { who: "Sara", voice: "f2", text: "How lovely.", tr: { ru: "Как мило.", uz: "Qanday yoqimli." } },
          { who: "Dilnoza", voice: "f", text: "The flight was fine. When we landed, I took my suitcase from the belt and went straight to the hotel. But when I opened it, I found men's shirts, a pair of huge shoes and a book in German!", tr: { ru: "Полёт прошёл нормально. Когда мы приземлились, я взяла свой чемодан с ленты и поехала прямо в отель. Но когда я его открыла, я обнаружила мужские рубашки, огромные ботинки и книгу на немецком!", uz: "Parvoz yaxshi o‘tdi. Qo‘nganimizdan keyin chamadonimni lentadan olib, to‘g‘ri mehmonxonaga bordim. Lekin uni ochganimda erkaklar ko‘ylaklari, bir juft ulkan poyabzal va nemischa kitob topdim!" } },
          { who: "Sara", voice: "f2", text: "No way! Someone else's suitcase?", tr: { ru: "Не может быть! Чужой чемодан?", uz: "Bo‘lishi mumkin emas! Birovning chamadonimi?" } },
          { who: "Dilnoza", voice: "f", text: "Exactly. It was identical to mine: the same size, the same dark blue colour. I'd taken the wrong one at the airport. I started to panic. The scarf was in my suitcase, and the wedding was the next day!", tr: { ru: "Именно. Он был точно таким же, как мой: того же размера, того же тёмно-синего цвета. Я взяла в аэропорту не тот чемодан. Я начала паниковать. Платок был в моём чемодане, а свадьба — на следующий день!", uz: "Xuddi shunday. U menikiga aynan o‘xshash edi: o‘lchami ham, to‘q ko‘k rangi ham bir xil. Aeroportda boshqa chamadonni olib qo‘ygan edim. Vahimaga tusha boshladim. Ro‘mol mening chamadonimda edi, to‘y esa ertasi kuni!" } },
          { who: "Sara", voice: "f2", text: "What did you do?", tr: { ru: "И что ты сделала?", uz: "Nima qilding?" } },
          { who: "Dilnoza", voice: "f", text: "I phoned the airport, but nobody answered. I was so annoyed with myself. Then I looked at the label on the suitcase. There was a name, Klaus Weber, and a phone number. So I called him.", tr: { ru: "Я позвонила в аэропорт, но никто не ответил. Я так злилась на себя. Потом я посмотрела на бирку на чемодане. Там было имя — Клаус Вебер — и номер телефона. И я ему позвонила.", uz: "Aeroportga qo‘ng‘iroq qildim, lekin hech kim javob bermadi. O‘zimdan juda jahlim chiqdi. Keyin chamadondagi yorliqqa qaradim. Unda ism — Klaus Veber — va telefon raqami bor edi. Shunda unga qo‘ng‘iroq qildim." } },
          { who: "Sara", voice: "f2", text: "Did he answer?", tr: { ru: "Он ответил?", uz: "U javob berdimi?" } },
          { who: "Dilnoza", voice: "f", text: "Yes, and he was very kind. He'd already noticed the mistake, and he was trying to find me too! He was staying at a hotel near Red Square, so we agreed to meet the next morning.", tr: { ru: "Да, и он был очень любезен. Он уже заметил ошибку и тоже пытался меня найти! Он жил в отеле рядом с Красной площадью, и мы договорились встретиться на следующее утро.", uz: "Ha, u juda xushmuomala ekan. U xatoni allaqachon payqagan va u ham meni qidirayotgan ekan! U Qizil maydon yaqinidagi mehmonxonada turgan edi, shuning uchun ertasi kuni ertalab uchrashishga kelishdik." } },
          { who: "Sara", voice: "f2", text: "So you got your suitcase back. I was so worried for you!", tr: { ru: "Значит, ты получила свой чемодан обратно. Я так за тебя переживала!", uz: "Demak, chamadoningni qaytarib olding. Sen uchun juda xavotir oldim!" } },
          { who: "Dilnoza", voice: "f", text: "Yes, and I was so relieved. But here's the amazing part. At the wedding, I was sitting at my table when a tall man walked in. It was Mr Weber! He was the groom's uncle. He'd been on holiday in Samarkand, so he'd flown to Moscow from Tashkent, just like me.", tr: { ru: "Да, и у меня гора с плеч свалилась. Но вот самое удивительное. На свадьбе я сидела за своим столом, когда вошёл высокий мужчина. Это был господин Вебер! Он оказался дядей жениха. Он отдыхал в Самарканде, поэтому прилетел в Москву из Ташкента — так же, как я.", uz: "Ha, va juda yengil tortdim. Lekin eng qizig‘i oldinda. To‘yda o‘z stolimda o‘tirgan edim, shunda baland bo‘yli bir erkak kirib keldi. Bu janob Veber edi! U kuyovning amakisi ekan. U Samarqandda dam olgan, shuning uchun Moskvaga xuddi men kabi Toshkentdan uchib kelgan ekan." } },
          { who: "Sara", voice: "f2", text: "What a coincidence!", tr: { ru: "Какое совпадение!", uz: "Qanday tasodif!" } },
          { who: "Dilnoza", voice: "f", text: "I know! I felt a bit embarrassed at first, but everyone laughed when we told the story. In the end, he gave the best speech of the evening, all about two blue suitcases.", tr: { ru: "Вот именно! Сначала мне было немного неловко, но все смеялись, когда мы рассказали эту историю. В итоге он произнёс лучшую речь за весь вечер — о двух синих чемоданах.", uz: "Ha-da! Avvaliga biroz xijolat bo‘ldim, lekin voqeani aytib berganimizda hamma kuldi. Oxiri u kechaning eng yaxshi nutqini so‘zladi — ikkita ko‘k chamadon haqida." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I was very interesting in the story.", right: "I was very interested in the story.",
            why: {
              en: "-ed = how a person feels (interested in); -ing = the thing that causes it (an interesting story).",
              ru: "-ed — что чувствует человек (interested in); -ing — то, что вызывает чувство (an interesting story). «Мне интересно» = I'm interested.",
              uz: "-ed — odam nimani his qiladi (interested in); -ing — tuyg‘uni keltirib chiqaradigan narsa (an interesting story). «Menga qiziq» = I'm interested.",
            },
          },
          {
            wrong: "My luggages were very heavy.", right: "My luggage was very heavy.",
            why: {
              en: "luggage is uncountable: no -s and a singular verb. For one item say a suitcase or a bag.",
              ru: "luggage — неисчисляемое существительное: без -s и с глаголом в единственном числе. Об одном предмете говорят a suitcase или a bag.",
              uz: "luggage — sanalmaydigan ot: -s qo‘shilmaydi va fe’l birlikda bo‘ladi. Bitta narsa haqida a suitcase yoki a bag deyiladi.",
            },
          },
          {
            wrong: "His suitcase was the same with mine.", right: "His suitcase was the same as mine.",
            why: {
              en: "We say the same as, not the same with (in Russian «такой же, как», in Uzbek «bilan bir xil» — but English uses as).",
              ru: "Говорят the same as, а не the same with: «такой же, как» = the same as.",
              uz: "the same with emas, the same as deyiladi: o‘zbekchada «bilan bir xil» bo‘lsa ham, inglizchada as ishlatiladi.",
            },
          },
          {
            wrong: "I was relaxed when I found my passport.", right: "I was relieved when I found my passport.",
            why: {
              en: "relieved = happy because a problem has ended. relaxed = calm, resting.",
              ru: "relieved — облегчение, потому что проблема закончилась. relaxed — спокойный, отдыхающий.",
              uz: "relieved — muammo tugagani uchun yengil tortish. relaxed — xotirjam, dam olayotgan.",
            },
          },
          {
            wrong: "Luckily, he has already noticed the mistake.", right: "Luckily, he had already noticed the mistake.",
            why: {
              en: "The story is in the past and he noticed before her call: had already noticed.",
              ru: "История в прошлом, и он заметил ошибку до её звонка: had already noticed.",
              uz: "Hikoya o‘tmishda va u xatoni qo‘ng‘iroqdan oldin payqagan: had already noticed.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-story-listen-e1", kind: "listen", instr: LISTEN,
          say: "My cousin Olga was getting married on Saturday, and I was carrying her wedding present in my suitcase. It was a beautiful silk scarf from Margilan.",
          prompt: "Why was Dilnoza going to Moscow?",
          options: ["For her cousin's wedding", "For a business meeting", "To visit Mr Weber"], answer: 0,
          hint: { en: "Listen for getting married.", ru: "Слушайте getting married.", uz: "getting married ga quloq soling." },
          why: { en: "Her cousin Olga was getting married on Saturday.", ru: "Её двоюродная сестра Ольга выходила замуж в субботу.", uz: "Uning xolavachchasi Olga shanba kuni turmushga chiqayotgan edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-story-listen-e2", kind: "listen", instr: LISTEN,
          say: "My cousin Olga was getting married on Saturday, and I was carrying her wedding present in my suitcase. It was a beautiful silk scarf from Margilan.",
          prompt: "What was the wedding present?",
          options: ["A silk scarf", "A book in German", "A pair of shoes"], answer: 0,
          wrong: {
            1: { en: "The book was in the wrong suitcase.", ru: "Книга была в чужом чемодане.", uz: "Kitob boshqa chamadonda edi." },
            2: { en: "The shoes were in the wrong suitcase.", ru: "Ботинки были в чужом чемодане.", uz: "Poyabzal boshqa chamadonda edi." },
          },
          hint: { en: "It was from Margilan.", ru: "Он был из Маргилана.", uz: "U Marg‘ilondan edi." },
          why: { en: "It was a beautiful silk scarf from Margilan.", ru: "It was a beautiful silk scarf from Margilan — шёлковый платок.", uz: "It was a beautiful silk scarf from Margilan — ipak ro‘mol." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-story-listen-e3", kind: "listen", instr: LISTEN,
          say: "When we landed, I took my suitcase from the belt and went straight to the hotel. But when I opened it, I found men's shirts, a pair of huge shoes and a book in German!",
          prompt: "When did Dilnoza discover the problem?",
          options: ["When she opened the suitcase at the hotel", "When the plane landed", "When she was at passport control"], answer: 0,
          hint: { en: "Listen after But when I opened it.", ru: "Слушайте после But when I opened it.", uz: "But when I opened it dan keyingi qismga quloq soling." },
          why: { en: "She went straight to the hotel, and when she opened it, she found men's shirts.", ru: "Она поехала прямо в отель и, открыв чемодан, нашла мужские рубашки.", uz: "U to‘g‘ri mehmonxonaga bordi va chamadonni ochganda erkaklar ko‘ylaklarini topdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-story-listen-e4", kind: "listen", instr: LISTEN,
          say: "It was identical to mine: the same size, the same dark blue colour. I'd taken the wrong one at the airport. I started to panic.",
          prompt: "What colour were the suitcases?",
          options: ["Dark blue", "Black", "Dark green"], answer: 0,
          hint: { en: "A detail question: listen for a colour.", ru: "Вопрос о детали: слушайте цвет.", uz: "Tafsilot savoli: rangga quloq soling." },
          why: { en: "the same dark blue colour.", ru: "the same dark blue colour — тёмно-синий.", uz: "the same dark blue colour — to‘q ko‘k." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-story-listen-e5", kind: "listen", instr: LISTEN,
          say: "I phoned the airport, but nobody answered. I was so annoyed with myself.",
          prompt: "How did Dilnoza feel after she phoned the airport?",
          options: ["Annoyed with herself", "Relieved", "Amazed"], answer: 0,
          wrong: { 1: { en: "Not yet: the problem hadn't ended.", ru: "Ещё нет: проблема не закончилась.", uz: "Hali emas: muammo tugamagan edi." } },
          hint: { en: "Nobody answered — a good or a bad moment?", ru: "Никто не ответил — хороший или плохой момент?", uz: "Hech kim javob bermadi — yaxshi paytmi yoki yomon?" },
          why: { en: "I was so annoyed with myself.", ru: "I was so annoyed with myself — она злилась на себя.", uz: "I was so annoyed with myself — u o‘zidan jahli chiqqan edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-story-listen-e6", kind: "listen", instr: LISTEN,
          say: "Yes, and he was very kind. He'd already noticed the mistake, and he was trying to find me too!",
          prompt: "What had Mr Weber already done when Dilnoza called?",
          options: ["He had noticed the mistake.", "He had phoned the airport.", "He had opened her suitcase."], answer: 0,
          hint: { en: "Listen for he'd = he had.", ru: "Слушайте he'd = he had.", uz: "he'd = he had ga quloq soling." },
          why: { en: "He'd already noticed the mistake.", ru: "He'd already noticed the mistake — он уже заметил ошибку.", uz: "He'd already noticed the mistake — u xatoni allaqachon payqagan edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-story-listen-e7", kind: "listen", instr: LISTEN,
          say: "At the wedding, I was sitting at my table when a tall man walked in. It was Mr Weber! He was the groom's uncle.",
          prompt: "Who was Mr Weber?",
          options: ["The groom's uncle", "Olga's teacher", "A hotel worker"], answer: 0,
          hint: { en: "Listen to the last sentence.", ru: "Слушайте последнее предложение.", uz: "Oxirgi gapga quloq soling." },
          why: { en: "He was the groom's uncle — that's the coincidence.", ru: "He was the groom's uncle — он был дядей жениха, в этом и совпадение.", uz: "He was the groom's uncle — u kuyovning amakisi edi, tasodif ham shunda." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-story-listen-e8", kind: "mc",
          instr: { en: "Put the events of the story in order.", ru: "Расставьте события истории по порядку.", uz: "Hikoya voqealarini tartib bilan joylashtiring." },
          prompt: "A) She called Mr Weber. B) She opened the wrong suitcase. C) She saw Mr Weber at the wedding. D) She phoned the airport.",
          options: ["B, D, A, C", "D, B, A, C", "B, A, D, C", "A, B, D, C"], answer: 0,
          hint: { en: "Who did she phone first: the airport or Mr Weber?", ru: "Кому она позвонила сначала: в аэропорт или господину Веберу?", uz: "Avval kimga qo‘ng‘iroq qildi: aeroportgami yoki janob Veberga?" },
          why: { en: "She opened the suitcase → phoned the airport (no answer) → called Mr Weber → saw him at the wedding.", ru: "Открыла чемодан → позвонила в аэропорт (не ответили) → позвонила Веберу → увидела его на свадьбе.", uz: "Chamadonni ochdi → aeroportga qo‘ng‘iroq qildi (javob yo‘q) → Veberga qo‘ng‘iroq qildi → uni to‘yda ko‘rdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-story-listen-e9", kind: "multi",
          instr: { en: "Choose all the sentences that are true for the story.", ru: "Выберите все предложения, которые верны для истории.", uz: "Hikoyaga mos keladigan barcha gaplarni tanlang." },
          prompt: "Which sentences are true?",
          options: [
            "The two suitcases were the same colour.",
            "Dilnoza found a phone number on a label.",
            "Mr Weber was angry with Dilnoza.",
            "Dilnoza met Mr Weber again at the wedding.",
            "The airport staff helped her quickly.",
          ],
          answer: [0, 1, 3],
          hint: { en: "Remember: nobody answered at the airport.", ru: "Помните: в аэропорту никто не ответил.", uz: "Esda tuting: aeroportda hech kim javob bermagan." },
          why: { en: "Mr Weber was very kind, not angry, and nobody at the airport answered her call.", ru: "Вебер был очень любезен, а не зол, а в аэропорту никто не ответил на звонок.", uz: "Veber jahldor emas, juda xushmuomala edi, aeroportda esa hech kim qo‘ng‘iroqqa javob bermadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-story-listen-e10", kind: "match",
          instr: { en: "Match each feeling with its meaning.", ru: "Соедините каждое чувство с его значением.", uz: "Har bir tuyg‘uni ma’nosi bilan moslang." },
          pairs: [
            { en: "panic", m: { en: "sudden strong fear", ru: "внезапный сильный страх", uz: "to‘satdan kuchli qo‘rquv" } },
            { en: "relieved", m: { en: "happy because a problem has ended", ru: "рад, что проблема закончилась", uz: "muammo tugaganidan xursand" } },
            { en: "embarrassed", m: { en: "feeling silly in front of people", ru: "неловко перед людьми", uz: "odamlar oldida noqulay" } },
            { en: "annoyed", m: { en: "a little angry", ru: "немного сердитый", uz: "biroz jahli chiqqan" } },
            { en: "grateful", m: { en: "thankful for help", ru: "благодарный за помощь", uz: "yordam uchun minnatdor" } },
          ],
          hint: { en: "Think about Dilnoza's feelings at each stage of the story.", ru: "Вспомните чувства Дилнозы на каждом этапе истории.", uz: "Dilnozaning hikoyaning har bir bosqichidagi tuyg‘ularini eslang." },
          why: { en: "panic → fear; relieved → the problem is over; embarrassed → silly; annoyed → a bit angry; grateful → thankful.", ru: "panic → страх; relieved → проблема позади; embarrassed → неловко; annoyed → немного зол; grateful → благодарен.", uz: "panic → qo‘rquv; relieved → muammo ortda; embarrassed → noqulay; annoyed → biroz jahl; grateful → minnatdor." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-story-listen-e11", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "What a ___! My new neighbour went to the same school as me.",
          answer: ["coincidence"],
          tr: { ru: "Какое совпадение! Мой новый сосед учился в той же школе, что и я.", uz: "Qanday tasodif! Yangi qo‘shnim men bilan bir maktabda o‘qigan ekan." },
          hint: { en: "Two things happen together by chance. It starts with c.", ru: "Две вещи случайно совпали. Слово начинается на c.", uz: "Ikki narsa tasodifan mos keldi. So‘z c harfi bilan boshlanadi." },
          why: { en: "What a coincidence! = how surprising that this happened by chance.", ru: "What a coincidence! = «Какое совпадение!»", uz: "What a coincidence! = «Qanday tasodif!»" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-story-listen-e12", kind: "fill",
          instr: { en: "Write the missing feeling word.", ru: "Впишите пропущенное слово, обозначающее чувство.", uz: "Tushirib qoldirilgan tuyg‘u so‘zini yozing." },
          prompt: "We were very ___ when the doctor said it was nothing serious.",
          answer: ["relieved"],
          tr: { ru: "У нас гора с плеч свалилась, когда врач сказал, что ничего серьёзного.", uz: "Shifokor jiddiy hech narsa yo‘q deganida juda yengil tortdik." },
          hint: { en: "The worry ended. It starts with r.", ru: "Тревога закончилась. Слово начинается на r.", uz: "Xavotir tugadi. So‘z r harfi bilan boshlanadi." },
          why: { en: "relieved = happy because a worry has ended.", ru: "relieved = почувствовали облегчение, потому что тревога закончилась.", uz: "relieved = xavotir tugagani uchun yengil tortgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-story-listen-e13", kind: "mc", instr: CHOOSE,
          prompt: "The ending of the film was really ___. Everyone in the cinema was ___.",
          options: ["amazing / amazed", "amazed / amazing", "amazing / amazing"], answer: 0,
          hint: { en: "-ing for the film, -ed for the people.", ru: "-ing — для фильма, -ed — для людей.", uz: "-ing — film uchun, -ed — odamlar uchun." },
          why: { en: "The ending was amazing (the cause); the people were amazed (their feeling).", ru: "Концовка была amazing (причина); люди были amazed (их чувство).", uz: "Yakun amazing edi (sabab); odamlar amazed edi (ularning tuyg‘usi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-story-listen-e14", kind: "fix", instr: FIX,
          sentence: "I felt very embarrassing when I called her by the wrong name.",
          at: 3, answer: ["embarrassed"],
          hint: { en: "How did I feel? -ed or -ing?", ru: "Что я чувствовал? -ed или -ing?", uz: "Men nimani his qildim? -ed mi yoki -ing?" },
          why: { en: "A person feels embarrassed; a situation is embarrassing.", ru: "Человек чувствует себя embarrassed; ситуация бывает embarrassing.", uz: "Odam embarrassed his qiladi; vaziyat esa embarrassing bo‘ladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-story-listen-e15", kind: "order", instr: ORDER_Q,
          words: ["Why", "did", "Dilnoza", "start", "to", "panic?"],
          tr: { ru: "Почему Дилноза начала паниковать?", uz: "Dilnoza nega vahimaga tusha boshladi?" },
          hint: { en: "Why + did + subject + verb …?", ru: "Why + did + подлежащее + глагол …?", uz: "Why + did + ega + fe’l …?" },
          why: { en: "Why did Dilnoza start to panic? — Because the scarf was in her own suitcase.", ru: "Why did Dilnoza start to panic? — Потому что платок был в её собственном чемодане.", uz: "Why did Dilnoza start to panic? — Chunki ro‘mol o‘zining chamadonida edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-story-listen-e16", kind: "dict", instr: DICT,
          say: "I'd taken the wrong suitcase at the airport.",
          answer: ["I'd taken the wrong suitcase at the airport.", "I had taken the wrong suitcase at the airport."],
          hint: { en: "I'd = I had.", ru: "I'd = I had.", uz: "I'd = I had." },
          why: { en: "I'd taken = I had taken (Past Perfect).", ru: "I'd taken = I had taken (Past Perfect).", uz: "I'd taken = I had taken (Past Perfect)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-story-listen-e17", kind: "dict", instr: DICT,
          say: "In the end, he gave the best speech of the evening.",
          answer: ["In the end, he gave the best speech of the evening."],
          hint: { en: "Start with In the end.", ru: "Начните с In the end.", uz: "In the end bilan boshlang." },
          why: { en: "In the end = finally; gave = Past Simple of give.", ru: "In the end = в итоге; gave — Past Simple от give.", uz: "In the end = oxiri; gave — give ning Past Simple shakli." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat Dilnoza's key lines. Copy her feelings with your voice: surprise, panic, relief. Then retell the whole story in one minute.",
          ru: "Послушайте и повторите главные фразы Дилнозы. Передайте голосом её чувства: удивление, панику, облегчение. Затем перескажите всю историю за одну минуту.",
          uz: "Dilnozaning asosiy gaplarini tinglang va takrorlang. Uning tuyg‘ularini ovozingiz bilan bering: hayrat, vahima, yengil tortish. Keyin butun hikoyani bir daqiqada qayta gapirib bering.",
        },
        lines: [
          { voice: "f", text: "You won't believe it. It was the strangest journey of my life.", tr: { ru: "Ты не поверишь. Это была самая странная поездка в моей жизни.", uz: "Ishonmaysan. Bu hayotimdagi eng g‘alati safar bo‘ldi." } },
          { voice: "f", text: "When I opened it, I found men's shirts and a book in German!", tr: { ru: "Когда я его открыла, я нашла мужские рубашки и книгу на немецком!", uz: "Uni ochganimda erkaklar ko‘ylaklari va nemischa kitob topdim!" } },
          { voice: "f", text: "I'd taken the wrong suitcase at the airport.", tr: { ru: "Я взяла в аэропорту не тот чемодан.", uz: "Aeroportda boshqa chamadonni olib qo‘ygan edim." } },
          { voice: "f", text: "Luckily, he'd already noticed the mistake.", tr: { ru: "К счастью, он уже заметил ошибку.", uz: "Baxtimga, u xatoni allaqachon payqagan edi." } },
          { voice: "f2", text: "What a coincidence!", tr: { ru: "Какое совпадение!", uz: "Qanday tasodif!" } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Retell the story of the two blue suitcases from Mr Weber's point of view (100–140 words). Start: When I opened my suitcase in the hotel, … Say how he felt at each stage.",
          ru: "Перескажите историю о двух синих чемоданах от лица господина Вебера (100–140 слов). Начните так: When I opened my suitcase in the hotel, … Расскажите, что он чувствовал на каждом этапе.",
          uz: "Ikkita ko‘k chamadon haqidagi hikoyani janob Veber nomidan qayta yozing (100–140 so‘z). Bunday boshlang: When I opened my suitcase in the hotel, … Uning har bir bosqichda nimani his qilganini ayting.",
        },
        tips: [
          { en: "Use feeling words: annoyed, worried, relieved, amazed, embarrassed.", ru: "Используйте слова для чувств: annoyed, worried, relieved, amazed, embarrassed.", uz: "Tuyg‘u so‘zlarini ishlating: annoyed, worried, relieved, amazed, embarrassed." },
          { en: "Use the Past Perfect for what had happened earlier: I had taken the wrong suitcase.", ru: "Используйте Past Perfect для того, что случилось раньше: I had taken the wrong suitcase.", uz: "Oldinroq bo‘lgan voqealar uchun Past Perfect ishlating: I had taken the wrong suitcase." },
          { en: "Finish with the coincidence at the wedding.", ru: "Закончите совпадением на свадьбе.", uz: "To‘ydagi tasodif bilan yakunlang." },
        ],
        model: "When I opened my suitcase in the hotel, I couldn't believe my eyes. Instead of my shirts, I found women's clothes and a beautiful silk scarf. I had taken the wrong suitcase at the airport! At first I was annoyed with myself, but then I felt worried for the owner, because the scarf was clearly a present. I was trying to call the airport when my phone rang. It was a young woman called Dilnoza, and she had my suitcase. We met the next morning near Red Square and swapped our bags. I was very relieved. The next evening I went to my nephew's wedding, and guess who was sitting at one of the tables? Dilnoza! It was an amazing coincidence, so I told the whole story in my speech.",
        modelTr: {
          ru: "Когда я открыл свой чемодан в отеле, я не поверил своим глазам. Вместо моих рубашек там была женская одежда и красивый шёлковый платок. Я взял в аэропорту не тот чемодан! Сначала я злился на себя, но потом стал переживать за хозяйку, ведь платок явно был подарком. Я пытался дозвониться в аэропорт, когда зазвонил мой телефон. Это была молодая женщина по имени Дилноза, и мой чемодан был у неё. Мы встретились на следующее утро у Красной площади и поменялись чемоданами. У меня гора с плеч свалилась. На следующий вечер я пошёл на свадьбу племянника — и угадайте, кто сидел за одним из столов? Дилноза! Это было удивительное совпадение, поэтому я рассказал всю историю в своей речи.",
          uz: "Mehmonxonada chamadonimni ochganimda ko‘zlarimga ishonmadim. Ko‘ylaklarim o‘rniga ayollar kiyimlari va chiroyli ipak ro‘mol bor edi. Aeroportda boshqa chamadonni olib qo‘ygan ekanman! Avvaliga o‘zimdan jahlim chiqdi, keyin egasi uchun xavotirlana boshladim, chunki ro‘mol aniq sovg‘a edi. Aeroportga qo‘ng‘iroq qilishga urinayotganimda telefonim jiringladi. Bu Dilnoza ismli yosh ayol edi va mening chamadonim unda edi. Ertasi kuni ertalab Qizil maydon yaqinida uchrashib, chamadonlarimizni almashtirdik. Juda yengil tortdim. Ertasi oqshom jiyanimning to‘yiga bordim va stollardan birida kim o‘tirganini toping-chi? Dilnoza! Bu hayratlanarli tasodif edi, shuning uchun nutqimda butun voqeani aytib berdim.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-story-listen-q1", kind: "listen", instr: LISTEN,
        say: "I was so relieved when I finally saw my bag on the belt.",
        prompt: "How did the speaker feel?",
        options: ["Relieved", "Embarrassed", "Annoyed"], answer: 0,
        hint: { en: "The problem has ended.", ru: "Проблема закончилась.", uz: "Muammo tugadi." },
        why: { en: "I was so relieved — the bag was there.", ru: "I was so relieved — сумка нашлась.", uz: "I was so relieved — sumka topildi." },
      },
      {
        id: "b1-story-listen-q2", kind: "mc", instr: CHOOSE,
        prompt: "In the story, why did Dilnoza panic?",
        options: ["The wedding present was in the other suitcase.", "She had missed her flight.", "She had lost her passport."], answer: 0,
        hint: { en: "What was in her own suitcase?", ru: "Что было в её собственном чемодане?", uz: "Uning o‘z chamadonida nima bor edi?" },
        why: { en: "The scarf was in her suitcase, and the wedding was the next day.", ru: "Платок был в её чемодане, а свадьба — на следующий день.", uz: "Ro‘mol uning chamadonida edi, to‘y esa ertasi kuni." },
      },
      {
        id: "b1-story-listen-q3", kind: "fill",
        instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
        prompt: "The two bags were ___: the same size and the same colour.",
        answer: ["identical"],
        tr: { ru: "Две сумки были одинаковыми: одного размера и одного цвета.", uz: "Ikki sumka bir xil edi: o‘lchami ham, rangi ham bir xil." },
        hint: { en: "exactly the same; it starts with i", ru: "совершенно одинаковые; слово начинается на i", uz: "aynan bir xil; so‘z i harfi bilan boshlanadi" },
        why: { en: "identical = exactly the same.", ru: "identical = совершенно одинаковый.", uz: "identical = aynan bir xil." },
      },
      {
        id: "b1-story-listen-q4", kind: "fix", instr: FIX,
        sentence: "The story was so interested that I listened twice.",
        at: 4, answer: ["interesting"],
        hint: { en: "The story causes the feeling.", ru: "История вызывает чувство.", uz: "Hikoya tuyg‘uni keltirib chiqaradi." },
        why: { en: "A story is interesting; a person is interested.", ru: "История — interesting; человек — interested.", uz: "Hikoya — interesting; odam — interested." },
      },
      {
        id: "b1-story-listen-q5", kind: "dict", instr: DICT,
        say: "In the end, everyone laughed at the story.",
        answer: ["In the end, everyone laughed at the story."],
        hint: { en: "laughed ends in /ft/.", ru: "laughed произносится с /ft/ на конце.", uz: "laughed oxiri /ft/ deb talaffuz qilinadi." },
        why: { en: "In the end, everyone laughed at the story.", ru: "In the end, everyone laughed at the story — в итоге все смеялись.", uz: "In the end, everyone laughed at the story — oxiri hamma kuldi." },
      },
    ],
  },
  {
    id: "b1-storytelling", level: "b1", unit: "b1-u2", title: "Telling a story",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to tell a short personal story in a lively way — with a hook, a clear middle and an ending — and react naturally when someone tells you a story.",
      ru: "Вы научитесь живо рассказывать короткую историю из жизни — с завязкой, понятной серединой и развязкой — и естественно реагировать, когда историю рассказывают вам.",
      uz: "Siz hayotingizdagi qisqa voqeani jonli qilib — qiziqtiruvchi boshlanish, tushunarli o‘rta qism va yakun bilan — aytib berishni hamda sizga hikoya qilishganda tabiiy munosabat bildirishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Telling a story: beginning, middle, end", ru: "Как рассказать историю: начало, середина, конец", uz: "Hikoya qilish: boshlanish, o‘rta, yakun" },
        body: {
          en: "A spoken story about something that happened to you is called an anecdote. It has three parts. Open with a hook, so people want to listen: You'll never guess what happened to me yesterday! Then set the scene: It all started when I was waiting for a bus… Move the story on with So…, Then…, Suddenly… Use Anyway to come back to the main story after a small detail. Finish with the result: In the end…, Luckily…, It turned out that… If the story is getting long, say To cut a long story short… and jump to the end.",
          ru: "Устный рассказ о том, что с вами случилось, называется anecdote (это не обязательно анекдот — просто история из жизни). В нём три части. Начните с «крючка», чтобы людям захотелось слушать: You'll never guess what happened to me yesterday! Затем опишите обстановку: It all started when I was waiting for a bus… Двигайте рассказ дальше с помощью So…, Then…, Suddenly… Словом Anyway возвращайтесь к главной линии после небольшого отступления. Закончите результатом: In the end…, Luckily…, It turned out that… Если история затянулась, скажите To cut a long story short… и переходите к концу.",
          uz: "Boshingizdan o‘tgan voqea haqidagi og‘zaki hikoya inglizchada anecdote deyiladi (bu latifa bo‘lishi shart emas — shunchaki hayotiy voqea). U uch qismdan iborat. Tinglovchini qiziqtiradigan «ilmoq» bilan boshlang: You'll never guess what happened to me yesterday! Keyin vaziyatni tasvirlang: It all started when I was waiting for a bus… Hikoyani So…, Then…, Suddenly… bilan davom ettiring. Kichik chekinishdan keyin asosiy voqeaga qaytish uchun Anyway deng. Natija bilan yakunlang: In the end…, Luckily…, It turned out that… Hikoya cho‘zilib ketsa, To cut a long story short… deb, oxiriga o‘ting.",
        },
        rules: [
          {
            en: "Opening (hook): You'll never guess what happened… / Did I tell you about the time …? / Something funny happened last week.",
            ru: "Начало («крючок»): You'll never guess what happened… / Did I tell you about the time …? / Something funny happened last week.",
            uz: "Boshlanish («ilmoq»): You'll never guess what happened… / Did I tell you about the time …? / Something funny happened last week.",
          },
          {
            en: "The scene: It all started when … / I was … -ing when …",
            ru: "Обстановка: It all started when … / I was … -ing when …",
            uz: "Vaziyat: It all started when … / I was … -ing when …",
          },
          {
            en: "Moving on: So … / Then … / Suddenly … / Anyway, … (back to the main story after a detail).",
            ru: "Развитие: So … / Then … / Suddenly … / Anyway, … (возврат к главной линии после отступления).",
            uz: "Davomi: So … / Then … / Suddenly … / Anyway, … (chekinishdan keyin asosiy voqeaga qaytish).",
          },
          {
            en: "The ending: In the end, … / Luckily, … / It turned out that … / To cut a long story short, …",
            ru: "Концовка: In the end, … / Luckily, … / It turned out that … / To cut a long story short, …",
            uz: "Yakun: In the end, … / Luckily, … / It turned out that … / To cut a long story short, …",
          },
        ],
        pattern: "hook → scene → events → ending",
      },
      {
        t: "explain",
        head: { en: "Being a good listener: reactions", ru: "Как быть хорошим слушателем: реакции", uz: "Yaxshi tinglovchi bo‘lish: munosabat bildirish" },
        body: {
          en: "In English conversation, listeners don't stay silent. They react to show interest and ask for more. Say your reaction with an interested, lively voice: a flat “Really.” sounds bored, but “Really?” with the voice going up sounds interested. Short reactions keep the story going without stopping the speaker. Careful with the grammar: How + adjective (How awful!), What + a + noun (What a coincidence!).",
          ru: "В английском разговоре слушатели не молчат. Они реагируют, чтобы показать интерес, и просят продолжить. Произносите реакции заинтересованным, живым голосом: ровное «Really.» звучит скучающе, а «Really?» с повышением тона — заинтересованно. Короткие реакции поддерживают рассказ и не перебивают говорящего. Следите за грамматикой: How + прилагательное (How awful!), What + a + существительное (What a coincidence!).",
          uz: "Ingliz tilidagi suhbatda tinglovchilar jim turmaydi. Ular qiziqishini ko‘rsatish uchun munosabat bildiradi va davomini so‘raydi. Munosabatni qiziqqan, jonli ovoz bilan ayting: tekis «Really.» zerikkandek eshitiladi, ovoz ko‘tarilgan «Really?» esa qiziqish bildiradi. Qisqa javoblar hikoyani davom ettiradi va gapiruvchini to‘xtatmaydi. Grammatikaga e’tibor bering: How + sifat (How awful!), What + a + ot (What a coincidence!).",
        },
        rules: [
          {
            en: "Surprise: Really? / No way! / You're joking!",
            ru: "Удивление: Really? / No way! / You're joking!",
            uz: "Hayrat: Really? / No way! / You're joking!",
          },
          {
            en: "Bad news: Oh no! / How awful! / Poor you!",
            ru: "Плохие новости: Oh no! / How awful! / Poor you!",
            uz: "Yomon xabar: Oh no! / How awful! / Poor you!",
          },
          {
            en: "Good news or funny moments: Lucky you! / That's great! / How embarrassing!",
            ru: "Хорошие новости или смешные моменты: Lucky you! / That's great! / How embarrassing!",
            uz: "Yaxshi xabar yoki kulgili lahzalar: Lucky you! / That's great! / How embarrassing!",
          },
          {
            en: "Asking for more: What happened next? / Then what? / So what did you do?",
            ru: "Просьба продолжить: What happened next? / Then what? / So what did you do?",
            uz: "Davomini so‘rash: What happened next? / Then what? / So what did you do?",
          },
        ],
        pattern: "How + adjective! · What a + noun!",
      },
      {
        t: "examples",
        items: [
          { en: "You'll never guess what happened to me on Saturday!", tr: { ru: "Ты не поверишь, что со мной случилось в субботу!", uz: "Shanba kuni boshimga nima tushganini tasavvur ham qilolmaysan!" }, hl: "You'll never guess what happened" },
          { en: "Did I tell you about the time I got lost in Moscow?", tr: { ru: "Я тебе рассказывал, как я заблудился в Москве?", uz: "Senga Moskvada adashib qolganimni aytganmidim?" }, hl: "Did I tell you about" },
          { en: "It all started when I was waiting for a taxi.", tr: { ru: "Всё началось, когда я ждал такси.", uz: "Hammasi taksi kutayotganimda boshlandi." }, hl: "It all started when" },
          {
            en: "Anyway, where was I? Oh yes, the taxi never came.", tr: { ru: "Так вот, на чём я остановился? Ах да, такси так и не приехало.", uz: "Xullas, qayerda qoldim? Ha, taksi umuman kelmadi." }, hl: "Anyway",
            note: { en: "Anyway brings the listener back to the main story.", ru: "Anyway возвращает слушателя к главной линии рассказа.", uz: "Anyway tinglovchini asosiy voqeaga qaytaradi." },
          },
          { en: "To cut a long story short, we missed the concert.", tr: { ru: "Короче говоря, мы пропустили концерт.", uz: "Qisqasi, konsertga ulgurmadik." }, hl: "To cut a long story short" },
          {
            en: "It turned out that the man was my teacher's brother.", tr: { ru: "Оказалось, что этот мужчина — брат моего учителя.", uz: "Ma’lum bo‘ldiki, u odam o‘qituvchimning akasi ekan." }, hl: "It turned out that",
            note: { en: "It turned out that = we found out later, and it was a surprise.", ru: "It turned out that = позже выяснилось, и это стало сюрпризом.", uz: "It turned out that = keyinroq ma’lum bo‘ldi va bu kutilmagan edi." },
          },
          { en: "In the end, we all had dinner together.", tr: { ru: "В итоге мы все вместе поужинали.", uz: "Oxiri hammamiz birga kechki ovqat qildik." }, hl: "In the end" },
          { en: "No way! What happened next?", tr: { ru: "Не может быть! А что было дальше?", uz: "Bo‘lishi mumkin emas! Keyin nima bo‘ldi?" }, hl: "What happened next?" },
          { en: "You're joking! Did he really say that?", tr: { ru: "Шутишь! Он правда так сказал?", uz: "Hazillashyapsanmi! U rostdan shunday dedimi?" }, hl: "You're joking!" },
          {
            en: "Oh no! How embarrassing!", tr: { ru: "О нет! Как неловко!", uz: "Voy! Qanday noqulay!" }, hl: "How embarrassing!",
            note: { en: "How + adjective: the situation is embarrassing (not embarrassed).", ru: "How + прилагательное: ситуация embarrassing (а не embarrassed).", uz: "How + sifat: vaziyat embarrassing (embarrassed emas)." },
          },
          { en: "Lucky you! I never win anything.", tr: { ru: "Везёт тебе! Я никогда ничего не выигрываю.", uz: "Omading bor ekan! Men hech qachon hech narsa yutmayman." }, hl: "Lucky you!" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "You'll never guess…", ipa: "/juːl ˈnev.ə ɡes/", pos: "phrase", def: { en: "an exciting way to start a surprising story", ru: "яркий способ начать удивительную историю", uz: "hayratli hikoyani boshlashning qiziqarli usuli" }, tr: { ru: "Ты не поверишь… / Ни за что не угадаешь…", uz: "Tasavvur ham qilolmaysan…" }, ex: "You'll never guess who I met at the bazaar!", exTr: { ru: "Ни за что не угадаешь, кого я встретил на базаре!", uz: "Bozorda kimni uchratganimni hech topolmaysan!" } },
          { w: "It all started when…", ipa: "/ɪt ɔːl ˈstɑː.tɪd wen/", pos: "phrase", def: { en: "used to begin the events of a story", ru: "так начинают рассказывать события истории", uz: "hikoya voqealarini boshlash uchun ishlatiladi" }, tr: { ru: "Всё началось, когда…", uz: "Hammasi … paytda boshlandi" }, ex: "It all started when I lost my keys.", exTr: { ru: "Всё началось, когда я потерял ключи.", uz: "Hammasi kalitlarimni yo‘qotganimda boshlandi." } },
          { w: "anyway", ipa: "/ˈen.i.weɪ/", pos: "adverb", def: { en: "used to go back to the main story or topic", ru: "используется, чтобы вернуться к главной теме", uz: "asosiy mavzuga qaytish uchun ishlatiladi" }, tr: { ru: "в общем, так вот", uz: "xullas, nima bo‘lsa ham" }, ex: "Anyway, we finally found the hotel.", exTr: { ru: "В общем, мы наконец нашли отель.", uz: "Xullas, nihoyat mehmonxonani topdik." } },
          { w: "to cut a long story short", ipa: "/tə ˌkʌt ə lɒŋ ˈstɔː.ri ʃɔːt/", pos: "phrase", def: { en: "used to skip the details and go to the end", ru: "используется, чтобы пропустить подробности и перейти к концу", uz: "tafsilotlarni o‘tkazib, oxiriga o‘tish uchun ishlatiladi" }, tr: { ru: "короче говоря", uz: "qisqasi, gapning qisqasi" }, ex: "To cut a long story short, I got the job.", exTr: { ru: "Короче говоря, меня взяли на работу.", uz: "Qisqasi, meni ishga olishdi." } },
          { w: "it turned out (that)", ipa: "/ɪt tɜːnd ˈaʊt/", pos: "phrase", def: { en: "it became clear later, often as a surprise", ru: "позже стало ясно, часто неожиданно", uz: "keyinroq, ko‘pincha kutilmaganda ma’lum bo‘ldi" }, tr: { ru: "оказалось, что", uz: "ma’lum bo‘ldiki, …ekan" }, ex: "It turned out that the shop was closed.", exTr: { ru: "Оказалось, что магазин закрыт.", uz: "Ma’lum bo‘ldiki, do‘kon yopiq ekan." } },
          { w: "No way!", ipa: "/ˌnəʊ ˈweɪ/", pos: "exclamation", def: { en: "I can't believe it! (informal surprise)", ru: "Не может быть! (разговорное удивление)", uz: "Ishonmayman! (so‘zlashuvdagi hayrat)" }, tr: { ru: "Не может быть!", uz: "Bo‘lishi mumkin emas!" }, ex: "No way! You met the president?", exTr: { ru: "Не может быть! Ты встретил президента?", uz: "Bo‘lishi mumkin emas! Prezidentni uchratdingmi?" } },
          { w: "You're joking!", ipa: "/jɔː ˈdʒəʊ.kɪŋ/", pos: "exclamation", def: { en: "used to show great surprise", ru: "выражает сильное удивление", uz: "katta hayratni bildiradi" }, tr: { ru: "Шутишь!", uz: "Hazillashyapsanmi!" }, ex: "You're joking! He won the lottery?", exTr: { ru: "Шутишь! Он выиграл в лотерею?", uz: "Hazillashyapsanmi! U lotereya yutdimi?" } },
          { w: "What happened next?", ipa: "/ˌwɒt ˈhæp.ənd nekst/", pos: "phrase", def: { en: "a question that asks the speaker to continue", ru: "вопрос, который просит рассказчика продолжить", uz: "hikoyachidan davom ettirishni so‘raydigan savol" }, tr: { ru: "А что было дальше?", uz: "Keyin nima bo‘ldi?" }, ex: "The lights went out? What happened next?", exTr: { ru: "Погас свет? А что было дальше?", uz: "Svet o‘chdimi? Keyin nima bo‘ldi?" } },
          { w: "How embarrassing!", ipa: "/haʊ ɪmˈbær.ə.sɪŋ/", pos: "exclamation", def: { en: "a reaction to a story where someone felt silly", ru: "реакция на историю, где кто-то оказался в неловком положении", uz: "kimdir noqulay ahvolga tushgan hikoyaga munosabat" }, tr: { ru: "Как неловко!", uz: "Qanday noqulay!" }, ex: "You fell in front of the whole class? How embarrassing!", exTr: { ru: "Ты упал перед всем классом? Как неловко!", uz: "Butun sinf oldida yiqildingmi? Qanday noqulay!" } },
          { w: "Lucky you!", ipa: "/ˈlʌk.i juː/", pos: "exclamation", def: { en: "a reaction to someone's good news", ru: "реакция на чью-то хорошую новость", uz: "birovning yaxshi xabariga munosabat" }, tr: { ru: "Везёт тебе!", uz: "Omading bor ekan!" }, ex: "You're going to Paris? Lucky you!", exTr: { ru: "Ты едешь в Париж? Везёт тебе!", uz: "Parijga ketyapsanmi? Omading bor ekan!" } },
          { w: "Poor you!", ipa: "/ˌpɔː ˈjuː/", pos: "exclamation", def: { en: "a reaction that shows you feel sorry for someone", ru: "реакция, показывающая сочувствие", uz: "kimgadir hamdardlik bildiradigan munosabat" }, tr: { ru: "Бедняжка! Сочувствую!", uz: "Bechora! Achinarli!" }, ex: "You waited three hours? Poor you!", exTr: { ru: "Ты ждал три часа? Бедняга!", uz: "Uch soat kutdingmi? Bechora!" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Timur", voice: "m", text: "Olga, you'll never guess what happened to me yesterday!", tr: { ru: "Ольга, ты не поверишь, что со мной вчера случилось!", uz: "Olga, kecha boshimga nima tushganini tasavvur ham qilolmaysan!" } },
          { who: "Olga", voice: "f", text: "What? Tell me!", tr: { ru: "Что? Рассказывай!", uz: "Nima? Gapir!" } },
          { who: "Timur", voice: "m", text: "Well, it all started when I was going up to my dentist on the ninth floor. I got into the lift with an old man and a big dog.", tr: { ru: "Ну, всё началось, когда я поднимался к стоматологу на девятый этаж. Я зашёл в лифт с пожилым мужчиной и большой собакой.", uz: "Xullas, hammasi to‘qqizinchi qavatdagi tish shifokorimga chiqayotganimda boshlandi. Liftga bir keksa kishi va katta it bilan birga kirdim." } },
          { who: "Olga", voice: "f", text: "Oh no, I can guess what happened.", tr: { ru: "О нет, кажется, я догадываюсь, что случилось.", uz: "Voy, nima bo‘lganini taxmin qilyapman." } },
          { who: "Timur", voice: "m", text: "So, between the fifth and sixth floors, the lift suddenly stopped. The lights went out, and the dog started barking.", tr: { ru: "Так вот, между пятым и шестым этажами лифт вдруг остановился. Погас свет, и собака начала лаять.", uz: "Xullas, beshinchi va oltinchi qavatlar orasida lift birdan to‘xtab qoldi. Chiroq o‘chdi va it hura boshladi." } },
          { who: "Olga", voice: "f", text: "No way! What happened next?", tr: { ru: "Не может быть! А что было дальше?", uz: "Bo‘lishi mumkin emas! Keyin nima bo‘ldi?" } },
          { who: "Timur", voice: "m", text: "I pressed the alarm button, but nothing happened. The old man was very calm. He'd been stuck in that lift twice before!", tr: { ru: "Я нажал кнопку вызова, но ничего не произошло. Пожилой мужчина был очень спокоен. Он уже дважды застревал в этом лифте!", uz: "Signal tugmasini bosdim, lekin hech narsa bo‘lmadi. Keksa kishi juda xotirjam edi. U bu liftda ilgari ikki marta qamalib qolgan ekan!" } },
          { who: "Olga", voice: "f", text: "You're joking! How long were you there?", tr: { ru: "Шутишь! И сколько вы там просидели?", uz: "Hazillashyapsanmi! U yerda qancha qoldingiz?" } },
          { who: "Timur", voice: "m", text: "About forty minutes. Anyway, the old man started telling me stories about his life in Bukhara, and the dog fell asleep on my feet.", tr: { ru: "Минут сорок. В общем, старик начал рассказывать мне истории о своей жизни в Бухаре, а собака уснула у меня на ногах.", uz: "Qirq daqiqacha. Xullas, keksa kishi menga Buxorodagi hayoti haqida hikoyalar aytib bera boshladi, it esa oyog‘im ustida uxlab qoldi." } },
          { who: "Olga", voice: "f", text: "That sounds quite nice, actually.", tr: { ru: "Вообще-то звучит довольно мило.", uz: "Aslida bu ancha yoqimli eshitilyapti." } },
          { who: "Timur", voice: "m", text: "It was! To cut a long story short, a mechanic came and opened the doors. And it turned out that the old man was my dentist's father!", tr: { ru: "Так и было! Короче говоря, пришёл механик и открыл двери. И оказалось, что этот старик — отец моего стоматолога!", uz: "Shunday bo‘ldi ham! Qisqasi, mexanik kelib eshiklarni ochdi. Va ma’lum bo‘ldiki, u keksa kishi tish shifokorimning otasi ekan!" } },
          { who: "Olga", voice: "f", text: "What a coincidence! Did you get to your appointment?", tr: { ru: "Какое совпадение! А на приём ты попал?", uz: "Qanday tasodif! Qabulga ulgurdingmi?" } },
          { who: "Timur", voice: "m", text: "Yes, and in the end the dentist didn't charge me anything.", tr: { ru: "Да, и в итоге стоматолог не взял с меня ни копейки.", uz: "Ha, oxiri tish shifokori mendan hech qancha pul olmadi." } },
          { who: "Olga", voice: "f", text: "Lucky you!", tr: { ru: "Везёт же тебе!", uz: "Omading bor ekan!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "How embarrassed! Everyone saw me fall.", right: "How embarrassing! Everyone saw me fall.",
            why: {
              en: "The situation is embarrassing (-ing). Use -ed only for the person: I was embarrassed.",
              ru: "Ситуация — embarrassing (-ing). Форма на -ed — только о человеке: I was embarrassed.",
              uz: "Vaziyat — embarrassing (-ing). -ed shakli faqat odam haqida: I was embarrassed.",
            },
          },
          {
            wrong: "How a coincidence!", right: "What a coincidence!",
            why: {
              en: "What a + noun (What a coincidence!), How + adjective (How strange!).",
              ru: "What a + существительное (What a coincidence!), How + прилагательное (How strange!). По-русски в обоих случаях «Какое…/Как…».",
              uz: "What a + ot (What a coincidence!), How + sifat (How strange!). O‘zbekchada ikkalasi ham «Qanday…» deb tarjima qilinadi.",
            },
          },
          {
            wrong: "It turned out what he was my neighbour.", right: "It turned out that he was my neighbour.",
            why: {
              en: "After it turned out, use that (or nothing), not what. In Russian «что» can be both, but English needs that here.",
              ru: "После it turned out ставится that (или ничего), а не what. Русское «что» здесь переводится как that.",
              uz: "it turned out dan keyin what emas, that (yoki hech narsa) qo‘yiladi.",
            },
          },
          {
            wrong: "You'll never guess what was happened!", right: "You'll never guess what happened!",
            why: {
              en: "happen has no passive form: something happened, not was happened.",
              ru: "У глагола happen нет пассивной формы: something happened, а не was happened.",
              uz: "happen fe’lining majhul shakli yo‘q: something happened, was happened emas.",
            },
          },
          {
            wrong: "I'm so interesting! What happened next?", right: "I'm so interested! What happened next?",
            why: {
              en: "You feel interested; the story is interesting. I'm interesting means people find you interesting.",
              ru: "Вы чувствуете интерес — interested; история — interesting. I'm interesting значит «я интересный человек».",
              uz: "Siz qiziqasiz — interested; hikoya — interesting. I'm interesting «men qiziqarli odamman» degani.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-storytelling-e1", kind: "match",
          instr: { en: "Match each phrase with its job in a story.", ru: "Соедините каждую фразу с её функцией в рассказе.", uz: "Har bir iborani hikoyadagi vazifasi bilan moslang." },
          pairs: [
            { en: "You'll never guess what happened…", m: { en: "starts the story with a hook", ru: "начинает рассказ с «крючка»", uz: "hikoyani «ilmoq» bilan boshlaydi" } },
            { en: "It all started when…", m: { en: "sets the scene", ru: "описывает начальную обстановку", uz: "boshlang‘ich vaziyatni tasvirlaydi" } },
            { en: "Anyway, …", m: { en: "goes back to the main story", ru: "возвращает к главной линии", uz: "asosiy voqeaga qaytaradi" } },
            { en: "To cut a long story short, …", m: { en: "skips the details", ru: "пропускает подробности", uz: "tafsilotlarni o‘tkazib yuboradi" } },
            { en: "It turned out that…", m: { en: "gives a surprising fact found out later", ru: "сообщает удивительный факт, который выяснился позже", uz: "keyinroq ma’lum bo‘lgan hayratli faktni aytadi" } },
          ],
          hint: { en: "Think of the beginning, middle and end of a story.", ru: "Подумайте о начале, середине и конце рассказа.", uz: "Hikoyaning boshi, o‘rtasi va oxirini o‘ylang." },
          why: { en: "Hook → scene → back to the main line → skip details → surprising result.", ru: "«Крючок» → обстановка → возврат к главной линии → пропуск подробностей → неожиданный результат.", uz: "«Ilmoq» → vaziyat → asosiy chiziqqa qaytish → tafsilotlarni qisqartirish → kutilmagan natija." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-storytelling-e2", kind: "mc",
          instr: { en: "Choose the best reaction.", ru: "Выберите лучшую реакцию.", uz: "Eng mos munosabatni tanlang." },
          prompt: "Your friend says: “I left my phone in a taxi, and I'll never see it again.”",
          options: ["Oh no! Poor you!", "Lucky you!", "What a coincidence!"], answer: 0,
          wrong: { 1: { en: "Lucky you! is for good news.", ru: "Lucky you! — для хороших новостей.", uz: "Lucky you! — yaxshi xabar uchun." } },
          hint: { en: "Is this good or bad news?", ru: "Это хорошая или плохая новость?", uz: "Bu yaxshi xabarmi yoki yomon?" },
          why: { en: "Bad news → Oh no! / Poor you!", ru: "Плохая новость → Oh no! / Poor you!", uz: "Yomon xabar → Oh no! / Poor you!" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-storytelling-e3", kind: "mc",
          instr: { en: "Choose the best reaction.", ru: "Выберите лучшую реакцию.", uz: "Eng mos munosabatni tanlang." },
          prompt: "Your friend says: “I won two tickets to the football final!”",
          options: ["Lucky you!", "How awful!", "Poor you!"], answer: 0,
          hint: { en: "Good news!", ru: "Хорошая новость!", uz: "Yaxshi xabar!" },
          why: { en: "Good news → Lucky you!", ru: "Хорошая новость → Lucky you!", uz: "Yaxshi xabar → Lucky you!" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-storytelling-e4", kind: "mc",
          instr: { en: "Choose the best reaction.", ru: "Выберите лучшую реакцию.", uz: "Eng mos munosabatni tanlang." },
          prompt: "Your friend says: “And then I realised I was wearing two different shoes at the meeting.”",
          options: ["How embarrassing!", "How embarrassed!", "Lucky you!"], answer: 0,
          wrong: { 1: { en: "The situation is embarrassing; a person is embarrassed.", ru: "Ситуация — embarrassing; человек — embarrassed.", uz: "Vaziyat — embarrassing; odam — embarrassed." } },
          hint: { en: "How + -ing adjective for a situation.", ru: "How + прилагательное на -ing для ситуации.", uz: "Vaziyat uchun How + -ing sifat." },
          why: { en: "How embarrassing! — the situation made him feel silly.", ru: "How embarrassing! — ситуация была неловкой.", uz: "How embarrassing! — vaziyat noqulay edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-storytelling-e5", kind: "mc",
          instr: { en: "Choose the best reaction.", ru: "Выберите лучшую реакцию.", uz: "Eng mos munosabatni tanlang." },
          prompt: "Your friend says: “The woman next to me on the plane was from my grandmother's village!”",
          options: ["What a coincidence!", "How a coincidence!", "Poor you!"], answer: 0,
          wrong: { 1: { en: "coincidence is a noun: What a + noun.", ru: "coincidence — существительное: What a + существительное.", uz: "coincidence — ot: What a + ot." } },
          hint: { en: "What a + noun!", ru: "What a + существительное!", uz: "What a + ot!" },
          why: { en: "What a coincidence! — two things happened together by chance.", ru: "What a coincidence! — две вещи случайно совпали.", uz: "What a coincidence! — ikki narsa tasodifan mos keldi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-storytelling-e6", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "You'll never ___ what happened to me today!",
          answer: ["guess"],
          tr: { ru: "Ты ни за что не угадаешь, что со мной сегодня случилось!", uz: "Bugun boshimga nima tushganini hech topolmaysan!" },
          hint: { en: "a verb: to give an answer without knowing", ru: "глагол: ответить наугад, не зная", uz: "fe’l: bilmay turib javob topishga urinmoq" },
          why: { en: "You'll never guess… is a common story opener.", ru: "You'll never guess… — типичное начало истории.", uz: "You'll never guess… — hikoyaning odatiy boshlanishi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-storytelling-e7", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "It turned ___ that the man was a famous singer.",
          answer: ["out"],
          tr: { ru: "Оказалось, что этот мужчина — известный певец.", uz: "Ma’lum bo‘ldiki, u odam mashhur xonanda ekan." },
          hint: { en: "turn + a small word = become clear later", ru: "turn + короткое слово = выясниться позже", uz: "turn + kichik so‘z = keyinroq ma’lum bo‘lmoq" },
          why: { en: "It turned out that… = we found out later.", ru: "It turned out that… = позже выяснилось.", uz: "It turned out that… = keyinroq ma’lum bo‘ldi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-storytelling-e8", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "To cut a long story ___, we got home at three in the morning.",
          answer: ["short"],
          tr: { ru: "Короче говоря, мы вернулись домой в три часа ночи.", uz: "Qisqasi, uyga tungi soat uchda qaytdik." },
          hint: { en: "the opposite of long", ru: "противоположность long", uz: "long so‘zining zidi" },
          why: { en: "To cut a long story short = I'll skip the details.", ru: "To cut a long story short = опущу подробности.", uz: "To cut a long story short = tafsilotlarni qisqartiraman." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-storytelling-e9", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "Really? I'm listening! What happened ___?",
          answer: ["next"],
          tr: { ru: "Правда? Я слушаю! А что было дальше?", uz: "Rostdanmi? Eshityapman! Keyin nima bo‘ldi?" },
          hint: { en: "after that", ru: "после этого", uz: "shundan keyin" },
          why: { en: "What happened next? asks the speaker to continue.", ru: "What happened next? просит рассказчика продолжить.", uz: "What happened next? hikoyachidan davom ettirishni so‘raydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-storytelling-e10", kind: "order", instr: ORDER,
          words: ["It", "all", "started", "when", "I", "lost", "my", "phone."],
          tr: { ru: "Всё началось, когда я потерял телефон.", uz: "Hammasi telefonimni yo‘qotganimda boshlandi." },
          hint: { en: "It all started + when + Past Simple.", ru: "It all started + when + Past Simple.", uz: "It all started + when + Past Simple." },
          why: { en: "It all started when I lost my phone.", ru: "It all started when I lost my phone.", uz: "It all started when I lost my phone." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-storytelling-e11", kind: "order", instr: ORDER_Q,
          words: ["So", "what", "did", "you", "do?"],
          tr: { ru: "И что же ты сделал?", uz: "Xo‘sh, nima qilding?" },
          hint: { en: "So + what + did + you + verb?", ru: "So + what + did + you + глагол?", uz: "So + what + did + you + fe’l?" },
          why: { en: "So what did you do? — a natural way to ask for more.", ru: "So what did you do? — естественный способ попросить продолжить.", uz: "So what did you do? — davomini so‘rashning tabiiy usuli." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-storytelling-e12", kind: "fix", instr: FIX,
          sentence: "It turned out what she was my cousin's teacher.",
          at: 3, answer: ["that"],
          hint: { en: "it turned out + ?", ru: "it turned out + ?", uz: "it turned out + ?" },
          why: { en: "It turned out that she was my cousin's teacher.", ru: "It turned out that she was my cousin's teacher — после turned out нужно that.", uz: "It turned out that she was my cousin's teacher — turned out dan keyin that kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-storytelling-e13", kind: "fix", instr: FIX,
          sentence: "I was so interesting in his story that I forgot my coffee.",
          at: 3, answer: ["interested"],
          hint: { en: "How did I feel?", ru: "Что я чувствовал?", uz: "Men nimani his qildim?" },
          why: { en: "I was interested in his story; his story was interesting.", ru: "I was interested in his story; его история была interesting.", uz: "I was interested in his story; uning hikoyasi interesting edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-storytelling-e14", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Your friend is telling you a story. Which reactions show interest?",
          options: ["Really? Then what?", "No way! What happened next?", "OK. Whatever.", "You're joking! What did you do?", "I don't care."],
          answer: [0, 1, 3],
          hint: { en: "Good listeners react and ask for more.", ru: "Хорошие слушатели реагируют и просят продолжить.", uz: "Yaxshi tinglovchilar munosabat bildiradi va davomini so‘raydi." },
          why: { en: "Really? / No way! / You're joking! plus a question keep the story going. The others sound rude.", ru: "Really? / No way! / You're joking! плюс вопрос поддерживают рассказ. Остальные звучат грубо.", uz: "Really? / No way! / You're joking! va savol hikoyani davom ettiradi. Qolganlari qo‘pol eshitiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-storytelling-e15", kind: "mc",
          instr: { en: "Put the parts of the story in order.", ru: "Расставьте части рассказа по порядку.", uz: "Hikoya qismlarini tartib bilan joylashtiring." },
          prompt: "A) In the end, the dentist didn't charge me. B) You'll never guess what happened! C) It all started when I got into the lift.",
          options: ["B, C, A", "C, B, A", "B, A, C"], answer: 0,
          hint: { en: "hook → scene → ending", ru: "«крючок» → обстановка → концовка", uz: "«ilmoq» → vaziyat → yakun" },
          why: { en: "B (hook), C (scene), A (ending).", ru: "B («крючок»), C (обстановка), A (концовка).", uz: "B («ilmoq»), C (vaziyat), A (yakun)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-storytelling-e16", kind: "listen", instr: LISTEN,
          say: "Anyway, the old man started telling me stories about his life in Bukhara, and the dog fell asleep on my feet.",
          prompt: "What did the dog do?",
          options: ["It fell asleep.", "It barked at the mechanic.", "It ran away."], answer: 0,
          hint: { en: "Listen to the end of the sentence.", ru: "Слушайте конец предложения.", uz: "Gapning oxiriga quloq soling." },
          why: { en: "…the dog fell asleep on my feet.", ru: "…the dog fell asleep on my feet — собака уснула у него на ногах.", uz: "…the dog fell asleep on my feet — it uning oyog‘i ustida uxlab qoldi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-storytelling-e17", kind: "listen", instr: LISTEN,
          say: "To cut a long story short, a mechanic came and opened the doors. And it turned out that the old man was my dentist's father!",
          prompt: "Who was the old man?",
          options: ["The dentist's father", "A mechanic", "Timur's neighbour"], answer: 0,
          hint: { en: "Listen after it turned out that.", ru: "Слушайте после it turned out that.", uz: "it turned out that dan keyingi qismga quloq soling." },
          why: { en: "It turned out that the old man was my dentist's father.", ru: "Оказалось, что старик — отец стоматолога.", uz: "Ma’lum bo‘ldiki, keksa kishi tish shifokorining otasi ekan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-storytelling-e18", kind: "dict", instr: DICT,
          say: "You'll never guess what happened to me yesterday!",
          answer: ["You'll never guess what happened to me yesterday!", "You will never guess what happened to me yesterday!"],
          hint: { en: "You'll = You will.", ru: "You'll = You will.", uz: "You'll = You will." },
          why: { en: "A typical opening line for a story.", ru: "Типичная первая фраза рассказа.", uz: "Hikoyaning odatiy birinchi gapi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat these reactions. Copy the voice: it goes up for surprise and down for bad news. Then ask a friend to tell you a story and react at least four times.",
          ru: "Послушайте и повторите эти реакции. Копируйте интонацию: голос повышается от удивления и понижается на плохих новостях. Затем попросите друга рассказать историю и отреагируйте не менее четырёх раз.",
          uz: "Bu munosabat iboralarini tinglang va takrorlang. Ohangni takrorlang: hayratda ovoz ko‘tariladi, yomon xabarda pasayadi. Keyin do‘stingizdan biror voqeani aytib berishini so‘rang va kamida to‘rt marta munosabat bildiring.",
        },
        lines: [
          { voice: "f", text: "No way!", tr: { ru: "Не может быть!", uz: "Bo‘lishi mumkin emas!" } },
          { voice: "m", text: "You're joking!", tr: { ru: "Шутишь!", uz: "Hazillashyapsanmi!" } },
          { voice: "f2", text: "Oh no! What happened next?", tr: { ru: "О нет! А что было дальше?", uz: "Voy! Keyin nima bo‘ldi?" } },
          { voice: "m2", text: "How embarrassing!", tr: { ru: "Как неловко!", uz: "Qanday noqulay!" } },
          { voice: "f", text: "What a coincidence!", tr: { ru: "Какое совпадение!", uz: "Qanday tasodif!" } },
          { voice: "m", text: "Lucky you!", tr: { ru: "Везёт тебе!", uz: "Omading bor ekan!" } },
        ],
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play. You are Aziz. Read Aziz's lines aloud and tell Sara your story with feeling; pause after each line so she can react. Then tell a true story of your own using the same phrases.",
          ru: "Ролевая игра. Вы — Азиз. Читайте реплики Азиза вслух и рассказывайте Саре историю с выражением; делайте паузу после каждой фразы, чтобы она могла отреагировать. Затем расскажите свою настоящую историю, используя те же фразы.",
          uz: "Rolli o‘yin. Siz Azizsiz. Azizning gaplarini ovoz chiqarib o‘qing va Saraga voqeani hissiyot bilan aytib bering; u munosabat bildirishi uchun har bir gapdan keyin to‘xtang. Keyin xuddi shu iboralar bilan o‘zingizning haqiqiy voqeangizni aytib bering.",
        },
        lines: [
          { who: "Aziz", voice: "m", text: "Did I tell you about the time I fell asleep on the bus?", tr: { ru: "Я тебе рассказывал, как уснул в автобусе?", uz: "Senga avtobusda uxlab qolganimni aytganmidim?" } },
          { who: "Sara", voice: "f", text: "No! What happened?", tr: { ru: "Нет! Что случилось?", uz: "Yo‘q! Nima bo‘ldi?" } },
          { who: "Aziz", voice: "m", text: "It all started when I was coming home after a night shift. I was really tired.", tr: { ru: "Всё началось, когда я возвращался домой после ночной смены. Я очень устал.", uz: "Hammasi tungi smenadan keyin uyga qaytayotganimda boshlandi. Juda charchagan edim." } },
          { who: "Sara", voice: "f", text: "Oh no, I can guess the rest!", tr: { ru: "О нет, дальше я догадываюсь!", uz: "Voy, qolganini taxmin qilyapman!" } },
          { who: "Aziz", voice: "m", text: "So I sat down and closed my eyes for a second. When I opened them, the bus was in a completely different part of the city.", tr: { ru: "Так вот, я сел и закрыл глаза на секунду. Когда я их открыл, автобус был в совершенно другой части города.", uz: "Xullas, o‘tirdim va bir soniyaga ko‘zimni yumdim. Ochganimda avtobus shaharning butunlay boshqa qismida edi." } },
          { who: "Sara", voice: "f", text: "No way! Then what?", tr: { ru: "Не может быть! А потом?", uz: "Bo‘lishi mumkin emas! Keyin-chi?" } },
          { who: "Aziz", voice: "m", text: "Anyway, I went to the driver. It turned out that I had slept through the whole route twice!", tr: { ru: "В общем, я подошёл к водителю. Оказалось, что я проспал весь маршрут дважды!", uz: "Xullas, haydovchining oldiga bordim. Ma’lum bo‘ldiki, butun yo‘nalishni ikki marta uxlab o‘tkazib yuborgan ekanman!" } },
          { who: "Sara", voice: "f", text: "You're joking! How did you get home?", tr: { ru: "Шутишь! И как ты добрался домой?", uz: "Hazillashyapsanmi! Uyga qanday yetib bording?" } },
          { who: "Aziz", voice: "m", text: "To cut a long story short, the driver was going back to the bus station near my house, so he took me. In the end, I got home just in time for breakfast.", tr: { ru: "Короче говоря, водитель возвращался в автопарк рядом с моим домом и довёз меня. В итоге я добрался домой как раз к завтраку.", uz: "Qisqasi, haydovchi uyim yaqinidagi avtobus bekatiga qaytayotgan ekan, meni ham olib ketdi. Oxiri uyga roppa-rosa nonushtaga yetib keldim." } },
          { who: "Sara", voice: "f", text: "Lucky you!", tr: { ru: "Везёт тебе!", uz: "Omading bor ekan!" } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write a story you could tell a friend (100–150 words) about something funny, embarrassing or lucky that happened to you or someone you know. Start with a hook, use It all started when…, at least two other storytelling phrases (Anyway, To cut a long story short, It turned out that…) and finish with In the end…",
          ru: "Напишите историю, которую вы могли бы рассказать другу (100–150 слов), о чём-то смешном, неловком или удачном, что случилось с вами или вашим знакомым. Начните с «крючка», используйте It all started when…, ещё не менее двух фраз рассказчика (Anyway, To cut a long story short, It turned out that…) и закончите с In the end…",
          uz: "Do‘stingizga aytib berishingiz mumkin bo‘lgan hikoya yozing (100–150 so‘z): siz yoki tanishingiz bilan bo‘lgan kulgili, noqulay yoki omadli voqea haqida. «Ilmoq» bilan boshlang, It all started when… va yana kamida ikkita hikoyachi iborasini (Anyway, To cut a long story short, It turned out that…) ishlating hamda In the end… bilan yakunlang.",
        },
        tips: [
          { en: "Use the three narrative tenses: background, events, flashbacks.", ru: "Используйте три повествовательных времени: фон, события, флешбэки.", uz: "Uchta hikoya zamonini ishlating: fon, voqealar, flešbeklar." },
          { en: "Keep the best surprise for the end: It turned out that…", ru: "Самый большой сюрприз оставьте на конец: It turned out that…", uz: "Eng katta kutilmagan narsani oxiriga qoldiring: It turned out that…" },
          { en: "Write as you speak: short sentences, a lively tone.", ru: "Пишите так, как говорите: короткие предложения, живой тон.", uz: "Qanday gapirsangiz, shunday yozing: qisqa gaplar, jonli ohang." },
        ],
        model: "You'll never guess what happened to me last summer! It all started when my friends and I went to Chimgan for the weekend. We were walking in the mountains when it suddenly started to rain. We had left our jackets in the car, so we ran into a small café near the path. The owner was a friendly old woman, and she brought us hot tea and fresh bread. Anyway, while we were drinking our tea, she looked at me and asked, “Are you Bahodir's grandson?” It turned out that she had studied at school with my grandfather fifty years before! To cut a long story short, she told us funny stories about him all afternoon. In the end, she didn't let us pay, and my grandfather phoned her the very next day.",
        modelTr: {
          ru: "Ни за что не угадаешь, что со мной случилось прошлым летом! Всё началось, когда мы с друзьями поехали на выходные в Чимган. Мы гуляли в горах, когда вдруг пошёл дождь. Куртки мы оставили в машине, поэтому забежали в маленькое кафе у тропинки. Хозяйкой была приветливая пожилая женщина, и она принесла нам горячий чай и свежий хлеб. В общем, пока мы пили чай, она посмотрела на меня и спросила: «Ты внук Баходира?» Оказалось, что пятьдесят лет назад она училась в школе вместе с моим дедушкой! Короче говоря, весь день она рассказывала нам смешные истории о нём. В итоге она не взяла с нас денег, а дедушка позвонил ей на следующий же день.",
          uz: "O‘tgan yozda boshimga nima tushganini hech topolmaysan! Hammasi do‘stlarim bilan dam olish kunlari Chimyonga borganimizda boshlandi. Tog‘da sayr qilib yurgan edik, birdan yomg‘ir yog‘a boshladi. Kurtkalarimizni mashinada qoldirgan edik, shuning uchun so‘qmoq yonidagi kichkina kafega yugurib kirdik. Kafe egasi xushmuomala keksa ayol ekan, u bizga issiq choy va yangi non olib keldi. Xullas, choy ichib o‘tirganimizda, u menga qarab: «Sen Bahodirning nevarasimisan?» — deb so‘radi. Ma’lum bo‘ldiki, u ellik yil oldin bobom bilan bir maktabda o‘qigan ekan! Qisqasi, u kun bo‘yi bizga bobom haqida kulgili voqealarni aytib berdi. Oxiri u bizdan pul olmadi, bobom esa ertasi kuniyoq unga qo‘ng‘iroq qildi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-storytelling-q1", kind: "mc",
        instr: { en: "Choose the best reaction.", ru: "Выберите лучшую реакцию.", uz: "Eng mos munosabatni tanlang." },
        prompt: "Your friend says: “I lost my wallet on the metro this morning.”",
        options: ["Oh no! What did you do?", "Lucky you!", "What a coincidence!"], answer: 0,
        hint: { en: "Bad news + a question.", ru: "Плохая новость + вопрос.", uz: "Yomon xabar + savol." },
        why: { en: "Oh no! shows you feel sorry, and the question asks for more.", ru: "Oh no! выражает сочувствие, а вопрос просит продолжить.", uz: "Oh no! hamdardlik bildiradi, savol esa davomini so‘raydi." },
      },
      {
        id: "b1-storytelling-q2", kind: "fill",
        instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
        prompt: "It ___ out that the hotel was closed for repairs.",
        answer: ["turned"],
        tr: { ru: "Оказалось, что отель закрыт на ремонт.", uz: "Ma’lum bo‘ldiki, mehmonxona ta’mirga yopilgan ekan." },
        hint: { en: "It ___ out that… = we found out later.", ru: "It ___ out that… = позже выяснилось.", uz: "It ___ out that… = keyinroq ma’lum bo‘ldi." },
        why: { en: "It turned out that… = it became clear later.", ru: "It turned out that… = оказалось, что…", uz: "It turned out that… = ma’lum bo‘ldiki…" },
      },
      {
        id: "b1-storytelling-q3", kind: "mc", instr: CHOOSE,
        prompt: "Which phrase skips the details and goes to the end of the story?",
        options: ["To cut a long story short", "It all started when", "You'll never guess"], answer: 0,
        hint: { en: "cut + short", ru: "cut + short", uz: "cut + short" },
        why: { en: "To cut a long story short = I'll skip the details.", ru: "To cut a long story short = опущу подробности.", uz: "To cut a long story short = tafsilotlarni qisqartiraman." },
      },
      {
        id: "b1-storytelling-q4", kind: "fix", instr: FIX,
        sentence: "You'll never guess who I meet at the airport yesterday!",
        at: 5, answer: ["met"],
        hint: { en: "yesterday → past.", ru: "yesterday → прошедшее время.", uz: "yesterday → o‘tgan zamon." },
        why: { en: "You'll never guess who I met at the airport yesterday!", ru: "…who I met… — meet → met (Past Simple).", uz: "…who I met… — meet → met (Past Simple)." },
      },
      {
        id: "b1-storytelling-q5", kind: "order", instr: ORDER_Q,
        words: ["So", "what", "happened", "in", "the", "end?"],
        tr: { ru: "И чем всё закончилось?", uz: "Xo‘sh, oxiri nima bo‘ldi?" },
        hint: { en: "what is the subject here, so no did.", ru: "what здесь подлежащее, поэтому did не нужен.", uz: "Bu yerda what ega, shuning uchun did kerak emas." },
        why: { en: "So what happened in the end? — a subject question: no did.", ru: "So what happened in the end? — вопрос к подлежащему: без did.", uz: "So what happened in the end? — egaga savol: did siz." },
      },
    ],
  },
];
