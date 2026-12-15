/* English Academy lessons for level B1. Loaded lazily - see content/english/index.ts.
   Target content is always English and original; explanations, hints and feedback are in EN, RU and UZ (drafts for native review). */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [


  /* ====================================================================================
     B1 · Present Perfect: life experiences
     ==================================================================================== */
  {
    id: "b1-pp", level: "b1", unit: "b1-u1", title: "Present Perfect: life experiences",
    mins: 18, skills: ["grammar", "vocabulary", "listening"],
    goal: {
      en: "You will be able to talk about your life experiences with the Present Perfect and know when to switch to the Past Simple.",
      ru: "Вы сможете рассказывать о своём жизненном опыте с помощью Present Perfect и понимать, когда нужно перейти на Past Simple.",
      uz: "Siz Present Perfect yordamida hayotiy tajribangiz haqida gapira olasiz va qachon Past Simple zamoniga o‘tish kerakligini bilasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "have / has + past participle", ru: "have / has + третья форма глагола", uz: "have / has + fe’lning uchinchi shakli" },
        body: {
          en: "The Present Perfect connects the past with the present. We use it for life experiences up to now, when the exact time is not important or not known: I have visited London. It is formed with have / has + the past participle (V3): regular verbs add -ed (visited), and irregular verbs have their own form (seen, been, eaten).",
          ru: "Present Perfect связывает прошлое с настоящим. Его используют, чтобы рассказать о жизненном опыте до настоящего момента, когда точное время не важно или неизвестно: I have visited London. Это время образуется так: have / has + причастие прошедшего времени (третья форма глагола, V3); у правильных глаголов она оканчивается на -ed (visited), а у неправильных — особая (seen, been, eaten).",
          uz: "Present Perfect o‘tmishni hozirgi payt bilan bog‘laydi. U hozirgacha bo‘lgan hayotiy tajriba haqida, aniq vaqt muhim bo‘lmaganda yoki noma’lum bo‘lganda ishlatiladi: I have visited London. Bu zamon have / has + fe’lning uchinchi shakli (V3) orqali yasaladi: to‘g‘ri fe’llarga -ed qo‘shiladi (visited), noto‘g‘ri fe’llarning esa o‘z shakli bor (seen, been, eaten).",
        },
        rules: [
          {
            en: "I / you / we / they + have ('ve) + V3: They have seen this film.",
            ru: "I / you / we / they + have (сокращённо 've) + V3: They have seen this film.",
            uz: "I / you / we / they + have (qisqartmasi 've) + V3: They have seen this film.",
          },
          {
            en: "He / she / it + has ('s) + V3: She has finished her homework.",
            ru: "He / she / it + has (сокращённо 's) + V3: She has finished her homework.",
            uz: "He / she / it + has (qisqartmasi 's) + V3: She has finished her homework.",
          },
          {
            en: "Negative: haven't / hasn't + V3. Question: Have / Has + subject + V3 …?",
            ru: "Отрицание: haven't / hasn't + V3. Вопрос: Have / Has + подлежащее + V3 …?",
            uz: "Inkor: haven't / hasn't + V3. So‘roq: Have / Has + ega + V3 …?",
          },
          {
            en: "With for or since, it describes a situation that started in the past and is still true: We have lived here for five years.",
            ru: "С for или since это время описывает ситуацию, которая началась в прошлом и продолжается сейчас: We have lived here for five years.",
            uz: "For yoki since bilan u o‘tmishda boshlanib, hozir ham davom etayotgan holatni bildiradi: We have lived here for five years.",
          },
        ],
        pattern: "have / has + V3",
      },
      {
        t: "explain",
        head: { en: "Experiences: ever, never, been or gone", ru: "Опыт: ever, never, been или gone", uz: "Tajriba: ever, never, been yoki gone" },
        body: {
          en: "To ask about someone's experience, use Have you ever + V3 …? (ever = at any time in your life). Never means “not at any time” and is already negative: I have never seen snow. As soon as you mention a finished time (yesterday, last year, in 2019, when I was a child), switch to the Past Simple: I have been to Istanbul. I went there in 2022.",
          ru: "Чтобы спросить о чьём-то опыте, используйте Have you ever + V3 …? (ever — «когда-либо в жизни»). Never значит «никогда» и уже содержит отрицание: I have never seen snow. Как только вы называете законченное время (yesterday, last year, in 2019, when I was a child), переходите на Past Simple: I have been to Istanbul. I went there in 2022.",
          uz: "Birovning tajribasi haqida so‘rash uchun Have you ever + V3 …? qolipi ishlatiladi (ever — “hayotda qachondir”). Never “hech qachon” degan ma’noni bildiradi va o‘zi inkor ma’nosiga ega: I have never seen snow. Tugagan vaqt aytilishi bilanoq (yesterday, last year, in 2019, when I was a child) Past Simple zamoni ishlatiladi: I have been to Istanbul. I went there in 2022.",
        },
        rules: [
          {
            en: "Ever goes between the subject and V3: Have you ever eaten sushi?",
            ru: "Ever ставится между подлежащим и V3: Have you ever eaten sushi?",
            uz: "Ever ega bilan V3 orasida turadi: Have you ever eaten sushi?",
          },
          {
            en: "Never + a positive verb, no double negative: I have never been there (not I haven't never been there).",
            ru: "Never + утвердительная форма, без двойного отрицания: I have never been there (а не I haven't never been there).",
            uz: "Never + tasdiq shakl, inkor ikki marta ishlatilmaydi: I have never been there (I haven't never been there emas).",
          },
          {
            en: "Been or gone: She has been to Paris = she went and came back. She has gone to Paris = she is there now.",
            ru: "Been или gone: She has been to Paris — она там была и вернулась. She has gone to Paris — она уехала в Париж и сейчас там.",
            uz: "Been yoki gone: She has been to Paris — u Parijda bo‘lgan va qaytib kelgan. She has gone to Paris — u Parijga ketgan va hozir o‘sha yerda.",
          },
          {
            en: "A finished time (yesterday, last week, in 2020, two years ago) → Past Simple, not Present Perfect.",
            ru: "Законченное время (yesterday, last week, in 2020, two years ago) → Past Simple, а не Present Perfect.",
            uz: "Tugagan vaqt (yesterday, last week, in 2020, two years ago) → Present Perfect emas, Past Simple.",
          },
        ],
        pattern: "Have you ever + V3 … ?",
      },
      {
        t: "examples",
        items: [
          { en: "I have visited London.", tr: { ru: "Я был в Лондоне.", uz: "Men Londonda bo‘lganman." }, hl: "have visited" },
          {
            en: "She has finished her homework.", tr: { ru: "Она уже сделала домашнее задание.", uz: "U uy vazifasini tugatib bo‘ldi." }, hl: "has finished",
            note: {
              en: "The result matters now: the homework is done.",
              ru: "Важен результат сейчас: задание готово.",
              uz: "Hozirgi natija muhim: vazifa tayyor.",
            },
          },
          {
            en: "We have lived here for five years.", tr: { ru: "Мы живём здесь уже пять лет.", uz: "Biz bu yerda besh yildan beri yashaymiz." }, hl: "have lived",
            note: {
              en: "We still live here. Russian and Uzbek use the present tense here, but English needs the Present Perfect.",
              ru: "Мы до сих пор здесь живём. В русском здесь настоящее время, а в английском нужен Present Perfect.",
              uz: "Biz hali ham shu yerda yashaymiz. O‘zbek tilida bu yerda hozirgi zamon ishlatiladi, ingliz tilida esa Present Perfect kerak.",
            },
          },
          {
            en: "Have you ever tried Uzbek plov? — Yes, I have.",
            tr: { ru: "Ты когда-нибудь пробовал узбекский плов? — Да, пробовал.", uz: "Siz qachondir o‘zbek palovini tatib ko‘rganmisiz? — Ha, tatib ko‘rganman." },
            hl: "Have you ever tried",
          },
          {
            en: "My grandfather has never flown on a plane.", tr: { ru: "Мой дедушка никогда не летал на самолёте.", uz: "Bobom hech qachon samolyotda uchmagan." }, hl: "has never flown",
            note: {
              en: "fly – flew – flown: an irregular V3.",
              ru: "fly – flew – flown: неправильная третья форма.",
              uz: "fly – flew – flown: noto‘g‘ri fe’lning uchinchi shakli.",
            },
          },
          {
            en: "I have been to Istanbul. I went there in 2022.", tr: { ru: "Я был в Стамбуле. Я ездил туда в 2022 году.", uz: "Men Istanbulda bo‘lganman. U yerga 2022-yilda bordim." }, hl: "went",
            note: {
              en: "A finished time (in 2022) needs the Past Simple.",
              ru: "Конкретное законченное время (in 2022) требует Past Simple.",
              uz: "Aniq tugagan vaqt (in 2022) aytilganda Past Simple ishlatiladi.",
            },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "experience", ipa: "/ɪkˈspɪəriəns/", pos: "noun",
            def: {
              en: "something that happens to you and affects how you think or feel",
              ru: "то, что произошло с человеком и повлияло на его мысли или чувства",
              uz: "insonning boshidan o‘tgan va uning fikr-tuyg‘ulariga ta’sir qilgan voqea",
            },
            tr: { ru: "опыт, впечатление", uz: "tajriba, taassurot" },
            ex: "Working as a volunteer has been a great experience for me.",
            exTr: { ru: "Работа волонтёром стала для меня прекрасным опытом.", uz: "Ko‘ngilli bo‘lib ishlash men uchun ajoyib tajriba bo‘ldi." },
          },
          {
            w: "abroad", ipa: "/əˈbrɔːd/", pos: "adverb",
            def: { en: "in or to another country", ru: "в другой стране или в другую страну", uz: "boshqa mamlakatda yoki boshqa mamlakatga" },
            tr: { ru: "за границей, за границу", uz: "chet elda, chet elga" },
            ex: "Have you ever studied abroad?",
            exTr: { ru: "Ты когда-нибудь учился за границей?", uz: "Siz qachondir chet elda o‘qiganmisiz?" },
          },
          {
            w: "once", ipa: "/wʌns/", pos: "adverb",
            def: { en: "one time only", ru: "только один раз", uz: "faqat bir marta" },
            tr: { ru: "один раз, однажды", uz: "bir marta, bir safar" },
            ex: "I have been to Moscow only once.",
            exTr: { ru: "Я был в Москве всего один раз.", uz: "Men Moskvada faqat bir marta bo‘lganman." },
          },
          {
            w: "try", ipa: "/traɪ/", pos: "verb",
            def: {
              en: "to do or taste something to find out what it is like",
              ru: "сделать или попробовать что-то, чтобы узнать, каково это",
              uz: "qandayligini bilish uchun biror narsani qilib yoki tatib ko‘rmoq",
            },
            tr: { ru: "пробовать", uz: "sinab ko‘rmoq, tatib ko‘rmoq" },
            ex: "She has never tried Japanese food.",
            exTr: { ru: "Она никогда не пробовала японскую кухню.", uz: "U hech qachon yapon taomlarini tatib ko‘rmagan." },
          },
          {
            w: "achieve", ipa: "/əˈtʃiːv/", pos: "verb",
            def: {
              en: "to succeed in doing something after working hard",
              ru: "добиться чего-то после больших усилий",
              uz: "ko‘p mehnatdan so‘ng biror narsaga erishmoq",
            },
            tr: { ru: "достигать, добиваться", uz: "erishmoq" },
            ex: "He has achieved a lot in his career.",
            exTr: { ru: "Он многого добился в своей карьере.", uz: "U o‘z faoliyatida ko‘p narsaga erishgan." },
          },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I have seen him yesterday.", right: "I saw him yesterday.",
            why: {
              en: "Yesterday is a finished time, so the Present Perfect is not possible. Use the Past Simple.",
              ru: "Yesterday — законченное время, поэтому Present Perfect невозможен, нужен Past Simple. В русском одно прошедшее время, а в английском выбор зависит от того, названо ли законченное время.",
              uz: "Yesterday — tugagan vaqt, shuning uchun Present Perfect ishlatilmaydi, Past Simple kerak. Ingliz tilida zamon tanlovi tugagan vaqt aytilgan-aytilmaganiga bog‘liq.",
            },
          },
          {
            wrong: "Have you ever saw a whale?", right: "Have you ever seen a whale?",
            why: {
              en: "After have / has, use the past participle (V3), not the past form: see – saw – seen.",
              ru: "После have / has нужна третья форма глагола (V3), а не вторая: see – saw – seen.",
              uz: "Have / has dan keyin ikkinchi emas, uchinchi shakl (V3) keladi: see – saw – seen.",
            },
          },
          {
            wrong: "We live here for five years.", right: "We have lived here for five years.",
            why: {
              en: "For a situation that started in the past and continues now, use the Present Perfect with for, not the Present Simple.",
              ru: "По-русски мы говорим «живём уже пять лет» (настоящее время), но в английском для ситуации, которая началась в прошлом и продолжается, нужен Present Perfect.",
              uz: "O‘zbekchada “besh yildan beri yashaymiz” deymiz (hozirgi zamon), lekin ingliz tilida o‘tmishda boshlanib, hozir ham davom etayotgan holat uchun Present Perfect kerak.",
            },
          },
        ],
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e1", kind: "match",
          instr: {
            en: "Match each verb with its past form and past participle (V3).",
            ru: "Соедините каждый глагол с его второй и третьей формами.",
            uz: "Har bir fe’lni uning ikkinchi va uchinchi shakllari bilan moslashtiring.",
          },
          pairs: [
            { en: "be", m: { en: "was / were – been", ru: "was / were – been", uz: "was / were – been" } },
            { en: "go", m: { en: "went – gone", ru: "went – gone", uz: "went – gone" } },
            { en: "see", m: { en: "saw – seen", ru: "saw – seen", uz: "saw – seen" } },
            { en: "eat", m: { en: "ate – eaten", ru: "ate – eaten", uz: "ate – eaten" } },
            { en: "write", m: { en: "wrote – written", ru: "wrote – written", uz: "wrote – written" } },
          ],
          hint: {
            en: "The last word in each pair is the form used after have / has.",
            ru: "Последнее слово в каждой паре — это форма, которая ставится после have / has.",
            uz: "Har bir juftlikdagi oxirgi so‘z — have / has dan keyin keladigan shakl.",
          },
          why: {
            en: "The three forms: be – was / were – been, go – went – gone, see – saw – seen, eat – ate – eaten, write – wrote – written.",
            ru: "Три формы: be – was / were – been, go – went – gone, see – saw – seen, eat – ate – eaten, write – wrote – written.",
            uz: "Uch shakl: be – was / were – been, go – went – gone, see – saw – seen, eat – ate – eaten, write – wrote – written.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e2", kind: "fill",
          instr: {
            en: "Complete the sentence with the Present Perfect.",
            ru: "Дополните предложение, используя Present Perfect.",
            uz: "Gapni Present Perfect yordamida to‘ldiring.",
          },
          prompt: "My parents ___ (never / be) to Europe.",
          answer: ["have never been"],
          tr: { ru: "Мои родители никогда не были в Европе.", uz: "Ota-onam hech qachon Yevropada bo‘lishmagan." },
          hint: {
            en: "My parents = they. Never goes between have / has and V3.",
            ru: "My parents = they. Never ставится между have / has и V3.",
            uz: "My parents = they. Never have / has bilan V3 orasida turadi.",
          },
          why: {
            en: "They + have + never + been: My parents have never been to Europe. Been is the V3 of be.",
            ru: "They + have + never + been: My parents have never been to Europe. Been — третья форма глагола be.",
            uz: "They + have + never + been: My parents have never been to Europe. Been — be fe’lining uchinchi shakli.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e3", kind: "order", instr: ORDER_Q,
          words: ["Have", "you", "ever", "been", "to", "Samarkand"], extra: ["went"],
          tr: { ru: "Ты когда-нибудь был в Самарканде?", uz: "Siz qachondir Samarqandda bo‘lganmisiz?" },
          hint: {
            en: "Ever comes after the subject. Which word is V3?",
            ru: "Ever стоит после подлежащего. Какое слово — третья форма глагола?",
            uz: "Ever egadan keyin keladi. Qaysi so‘z fe’lning uchinchi shakli?",
          },
          why: {
            en: "Have + you + ever + V3: Have you ever been to Samarkand? Went is the Past Simple form, so it cannot follow have.",
            ru: "Have + you + ever + V3: Have you ever been to Samarkand? Went — форма Past Simple, после have она не ставится.",
            uz: "Have + you + ever + V3: Have you ever been to Samarkand? Went — Past Simple shakli, u have dan keyin kelmaydi.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e4", kind: "mc", instr: CHOOSE,
          prompt: "Ali ___ his leg when he was ten.",
          options: ["broke", "has broken", "has broke", "breaks"], answer: 0,
          wrong: {
            1: {
              en: "The Present Perfect cannot be used with a finished time like when he was ten.",
              ru: "Present Perfect не употребляется с законченным временем, таким как when he was ten.",
              uz: "Present Perfect when he was ten kabi tugagan vaqt bilan ishlatilmaydi.",
            },
            2: {
              en: "Broke is not a past participle (the V3 is broken), and the time here is finished anyway.",
              ru: "Broke — не третья форма (V3 — broken), к тому же время здесь законченное.",
              uz: "Broke — uchinchi shakl emas (V3 — broken), bundan tashqari bu yerda vaqt tugagan.",
            },
          },
          hint: {
            en: "Look at the time expression: is that time finished?",
            ru: "Посмотрите на обстоятельство времени: это время уже закончилось?",
            uz: "Vaqt ifodasiga qarang: bu vaqt tugaganmi?",
          },
          why: {
            en: "When he was ten is a finished time in the past, so we use the Past Simple: broke.",
            ru: "When he was ten — законченный период в прошлом, поэтому нужен Past Simple: broke.",
            uz: "When he was ten — o‘tmishdagi tugagan davr, shuning uchun Past Simple ishlatiladi: broke.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e5", kind: "fix", instr: FIX,
          sentence: "She has never ate sushi before.", at: 3, answer: ["eaten"],
          hint: {
            en: "Check the verb after has never. Is it V2 or V3?",
            ru: "Проверьте глагол после has never: это вторая или третья форма?",
            uz: "Has never dan keyingi fe’lni tekshiring: bu ikkinchi shaklmi yoki uchinchi?",
          },
          why: {
            en: "Eat – ate – eaten. The Present Perfect needs V3: She has never eaten sushi before.",
            ru: "Eat – ate – eaten. Для Present Perfect нужна третья форма: She has never eaten sushi before.",
            uz: "Eat – ate – eaten. Present Perfect uchun uchinchi shakl kerak: She has never eaten sushi before.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e6", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "I have met her in 2018.",
            "Have you ever been to Japan?",
            "She has gone to the shop, so she isn't here now.",
            "We have visited Khiva last summer.",
            "He has never driven a car.",
          ],
          answer: [1, 2, 4],
          hint: {
            en: "Look for finished time expressions. Can they go with the Present Perfect?",
            ru: "Найдите указания на законченное время. Можно ли использовать с ними Present Perfect?",
            uz: "Tugagan vaqtni bildiruvchi so‘zlarni toping. Ular bilan Present Perfect ishlatish mumkinmi?",
          },
          why: {
            en: "In 2018 and last summer are finished times, so those sentences need the Past Simple: I met her in 2018. We visited Khiva last summer.",
            ru: "In 2018 и last summer — законченное время, поэтому в этих предложениях нужен Past Simple: I met her in 2018. We visited Khiva last summer.",
            uz: "In 2018 va last summer — tugagan vaqt, shuning uchun bu gaplarda Past Simple kerak: I met her in 2018. We visited Khiva last summer.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e7", kind: "listen", instr: LISTEN,
          say: "I've been to Turkey twice, but I've never been to Egypt. My brother went there last year.",
          prompt: "Who has been to Egypt?",
          options: ["The speaker", "The speaker's brother", "Both of them", "Nobody"], answer: 1,
          hint: {
            en: "Listen for never and for the Past Simple verb went.",
            ru: "Обратите внимание на слово never и на глагол в Past Simple — went.",
            uz: "Never so‘ziga va Past Simple shaklidagi went fe’liga e’tibor bering.",
          },
          why: {
            en: "The speaker has never been to Egypt, but the speaker's brother went there last year.",
            ru: "Говорящий никогда не был в Египте (I've never been), а его брат ездил туда в прошлом году (went there last year).",
            uz: "So‘zlovchi Misrda hech qachon bo‘lmagan (I've never been), akasi esa o‘tgan yili u yerga borgan (went there last year).",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e8", kind: "dict", instr: DICT,
          say: "She has never seen the sea.",
          answer: ["She has never seen the sea.", "She's never seen the sea."],
          hint: {
            en: "Present Perfect: has + never + the V3 of see.",
            ru: "Present Perfect: has + never + третья форма глагола see.",
            uz: "Present Perfect: has + never + see fe’lining uchinchi shakli.",
          },
          why: {
            en: "See – saw – seen. After has we use the third form: She has never seen the sea.",
            ru: "See – saw – seen. После has используется третья форма: She has never seen the sea.",
            uz: "See – saw – seen. Has dan keyin uchinchi shakl ishlatiladi: She has never seen the sea.",
          },
        },
      },
    ],
  },
];
