/* English Academy · unit a2-u4 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a2-pp-ever", level: "a2", unit: "a2-u4", title: "Present Perfect: ever and never",
    mins: 20, skills: ["grammar", "vocabulary", "listening"],
    goal: {
      en: "You will be able to talk about your life experiences with the Present Perfect (I have been…, I have never seen…), ask Have you ever…? and choose between been and gone.",
      ru: "Вы сможете рассказывать о своём жизненном опыте с помощью Present Perfect (I have been…, I have never seen…), задавать вопрос Have you ever…? и различать been и gone.",
      uz: "Siz Present Perfect yordamida hayotiy tajribangiz haqida gapira olasiz (I have been…, I have never seen…), Have you ever…? savolini bera olasiz hamda been va gone ni farqlay olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "have / has + past participle", ru: "have / has + причастие прошедшего времени", uz: "have / has + fe’lning uchinchi shakli" },
        body: {
          en: "We use the Present Perfect to talk about experiences: things that happened at some time in your life, up to now. We do NOT say when they happened — the time is not important, the experience is. Form: have or has + the past participle (the 3rd form of the verb). In speaking we usually use short forms: I've, she's, haven't, hasn't.",
          ru: "Present Perfect используется, чтобы говорить об опыте: о том, что случалось когда-либо в вашей жизни до настоящего момента. Мы НЕ называем, когда это было: важно не время, а сам факт опыта. В русском языке такого времени нет: «Я был в Лондоне» по-английски может быть и I have been to London (опыт, время не важно), и I was in London last year (конкретное прошлое). Форма: have или has + причастие прошедшего времени (третья форма глагола, V3). В речи обычно используются сокращения: I've, she's, haven't, hasn't.",
          uz: "Present Perfect tajriba haqida gapirish uchun ishlatiladi: hayotingizda hozirgacha qachondir bo‘lgan ishlar haqida. Qachon bo‘lgani AYTILMAYDI: vaqt emas, tajribaning o‘zi muhim. O‘zbek tilidagi “Londonda bo‘lganman”, “palov yeganman” shakli bu ma’noga juda yaqin, lekin ingliz tilida albatta have yoki has kerak. Shakl: have yoki has + fe’lning uchinchi shakli (V3, past participle). Og‘zaki nutqda odatda qisqa shakllar ishlatiladi: I've, she's, haven't, hasn't.",
        },
        rules: [
          { en: "+ I / you / we / they have ('ve) + V3: I've visited Bukhara. · He / she / it has ('s) + V3: She's seen the film.", ru: "+ I / you / we / they have ('ve) + V3: I've visited Bukhara. · He / she / it has ('s) + V3: She's seen the film.", uz: "+ I / you / we / they have ('ve) + V3: I've visited Bukhara. · He / she / it has ('s) + V3: She's seen the film." },
          { en: "− haven't / hasn't + V3: We haven't tried it. He hasn't met her.", ru: "− haven't / hasn't + V3: We haven't tried it. He hasn't met her.", uz: "− haven't / hasn't + V3: We haven't tried it. He hasn't met her." },
          { en: "? Have / Has + subject + V3? — Have you tried it? Yes, I have. / No, I haven't.", ru: "? Have / Has + подлежащее + V3? — Have you tried it? Краткий ответ: Yes, I have. / No, I haven't.", uz: "? Have / Has + ega + V3? — Have you tried it? Qisqa javob: Yes, I have. / No, I haven't." },
          { en: "Do NOT use it with a finished time (yesterday, last year, in 2020, ago). Then use the Past Simple: I was in London last year.", ru: "НЕ используйте его с законченным временем (yesterday, last year, in 2020, ago). Тогда нужен Past Simple: I was in London last year.", uz: "Uni tugagan vaqt bilan (yesterday, last year, in 2020, ago) ISHLATMANG. Bunda Past Simple kerak: I was in London last year." },
        ],
        pattern: "I / you / we / they + have + V3 · he / she / it + has + V3",
      },
      {
        t: "explain",
        head: { en: "The past participle (V3)", ru: "Причастие прошедшего времени (V3)", uz: "Fe’lning uchinchi shakli (V3)" },
        body: {
          en: "For regular verbs the past participle is the same as the Past Simple: visit → visited → visited, try → tried → tried. Irregular verbs have three forms, and you must learn the third one. Many are new: see → saw → seen, eat → ate → eaten. Never use the Past Simple form after have: I have seen (NOT I have saw).",
          ru: "У правильных глаголов причастие совпадает с формой Past Simple: visit → visited → visited, try → tried → tried. У неправильных глаголов три формы, и третью нужно выучить. Часто она новая: see → saw → seen, eat → ate → eaten. После have никогда не ставьте форму Past Simple: I have seen (а НЕ I have saw).",
          uz: "To‘g‘ri fe’llarda uchinchi shakl Past Simple shakli bilan bir xil: visit → visited → visited, try → tried → tried. Noto‘g‘ri fe’llarning uchta shakli bor va uchinchisini yodlash kerak. Ko‘pincha u yangi shakl bo‘ladi: see → saw → seen, eat → ate → eaten. have dan keyin hech qachon Past Simple shaklini qo‘ymang: I have seen (I have saw — XATO).",
        },
        rules: [
          { en: "be → was / were → been · see → saw → seen · eat → ate → eaten · write → wrote → written", ru: "be → was / were → been · see → saw → seen · eat → ate → eaten · write → wrote → written", uz: "be → was / were → been · see → saw → seen · eat → ate → eaten · write → wrote → written" },
          { en: "go → went → gone · do → did → done · fly → flew → flown · ride → rode → ridden · drive → drove → driven", ru: "go → went → gone · do → did → done · fly → flew → flown · ride → rode → ridden · drive → drove → driven", uz: "go → went → gone · do → did → done · fly → flew → flown · ride → rode → ridden · drive → drove → driven" },
          { en: "Same 2nd and 3rd form: meet → met → met · buy → bought → bought · have → had → had · lose → lost → lost", ru: "2-я и 3-я формы совпадают: meet → met → met · buy → bought → bought · have → had → had · lose → lost → lost", uz: "2- va 3-shakllar bir xil: meet → met → met · buy → bought → bought · have → had → had · lose → lost → lost" },
        ],
        pattern: "base → past → past participle (V1 → V2 → V3)",
      },
      {
        t: "explain",
        head: { en: "ever, never, and been or gone?", ru: "ever, never и been или gone?", uz: "ever, never hamda been yoki gone?" },
        body: {
          en: "Ever means “at any time in your life”. We use it in questions: Have you ever ridden a camel? Never means “not at any time”. It is already negative, so we don't add not: I've never ridden a camel. Both go between have/has and the participle. Be careful with go: has been to = went there and came back (an experience); has gone to = went there and is there now.",
          ru: "Ever значит «когда-либо в жизни». Его используют в вопросах: Have you ever ridden a camel? — Ты когда-нибудь катался на верблюде? Never значит «никогда». Это уже отрицание, поэтому not не нужно: I've never ridden a camel. Оба слова стоят между have/has и причастием. Осторожно с go: has been to — съездил и вернулся (опыт); has gone to — уехал и сейчас там.",
          uz: "Ever “hayotda qachondir” degan ma’noni bildiradi. U so‘roq gaplarda ishlatiladi: Have you ever ridden a camel? — Hech tuyaga minganmisan? Never — “hech qachon”. U o‘zi inkor, shuning uchun not qo‘shilmaydi: I've never ridden a camel. Ikkalasi ham have/has va uchinchi shakl orasida turadi. go bilan ehtiyot bo‘ling: has been to — borib, qaytib kelgan (tajriba); has gone to — ketgan va hozir o‘sha yerda.",
        },
        rules: [
          { en: "Have you ever + V3? — Yes, I have. / Yes, once. / No, I haven't. / No, never.", ru: "Have you ever + V3? — Yes, I have. / Yes, once. / No, I haven't. / No, never.", uz: "Have you ever + V3? — Yes, I have. / Yes, once. / No, I haven't. / No, never." },
          { en: "Don't use ever in positive statements: I've been to Moscow (NOT I've ever been to Moscow).", ru: "В утвердительных предложениях ever не ставится: I've been to Moscow (НЕ I've ever been to Moscow).", uz: "Bo‘lishli gapda ever ishlatilmaydi: I've been to Moscow (I've ever been to Moscow — XATO)." },
          { en: "She has been to Samarkand. (She is back.) · She has gone to Samarkand. (She is there now.)", ru: "She has been to Samarkand. (Она вернулась.) · She has gone to Samarkand. (Она сейчас там.)", uz: "She has been to Samarkand. (U qaytib kelgan.) · She has gone to Samarkand. (U hozir o‘sha yerda.)" },
        ],
        pattern: "have / has + ever / never + V3",
      },
      {
        t: "examples",
        items: [
          { en: "I have visited Samarkand three times.", tr: { ru: "Я был в Самарканде три раза.", uz: "Men Samarqandga uch marta borganman." }, hl: "have visited" },
          { en: "She has seen this film twice.", tr: { ru: "Она смотрела этот фильм дважды.", uz: "U bu filmni ikki marta ko‘rgan." }, hl: "has seen" },
          {
            en: "Have you ever eaten sushi?", tr: { ru: "Ты когда-нибудь ел суши?", uz: "Hech sushi yeganmisan?" }, hl: "Have you ever eaten",
            note: { en: "ever = at any time in your life. It goes before the participle.", ru: "ever = когда-либо в жизни. Стоит перед причастием.", uz: "ever = hayotda qachondir. Uchinchi shakldan oldin turadi." },
          },
          { en: "I've never written a letter by hand.", tr: { ru: "Я никогда не писал письмо от руки.", uz: "Men hech qachon qo‘lda xat yozmaganman." }, hl: "I've never written" },
          { en: "My grandfather has never flown on a plane.", tr: { ru: "Мой дедушка никогда не летал на самолёте.", uz: "Bobom hech qachon samolyotda uchmagan." }, hl: "has never flown" },
          { en: "Has Timur ever been to London?", tr: { ru: "Тимур когда-нибудь был в Лондоне?", uz: "Temur hech Londonda bo‘lganmi?" }, hl: "Has Timur ever been" },
          { en: "We haven't tried Korean food.", tr: { ru: "Мы не пробовали корейскую еду.", uz: "Biz koreys taomini tatib ko‘rmaganmiz." }, hl: "haven't tried" },
          {
            en: "Madina has been to Moscow. She liked it a lot.", tr: { ru: "Мадина была в Москве. Ей очень понравилось.", uz: "Madina Moskvada bo‘lgan. Unga juda yoqqan." }, hl: "has been to",
            note: { en: "been to = she went there and came back.", ru: "been to = она съездила туда и вернулась.", uz: "been to = u u yerga borib, qaytib kelgan." },
          },
          {
            en: "Aziz has gone to Bukhara. He's there now.", tr: { ru: "Азиз уехал в Бухару. Он сейчас там.", uz: "Aziz Buxoroga ketgan. U hozir o‘sha yerda." }, hl: "has gone to",
            note: { en: "gone to = he went there and he is still there.", ru: "gone to = он уехал туда и всё ещё там.", uz: "gone to = u ketgan va hali ham o‘sha yerda." },
          },
          { en: "They've met a famous footballer.", tr: { ru: "Они встречали знаменитого футболиста.", uz: "Ular mashhur futbolchi bilan uchrashishgan." }, hl: "They've met" },
          { en: "Have you ever ridden a camel? — Yes, I have.", tr: { ru: "Ты когда-нибудь катался на верблюде? — Да.", uz: "Hech tuyaga minganmisan? — Ha, minganman." }, hl: "Yes, I have." },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "ever", ipa: "/ˈev.ə/", pos: "adverb", def: { en: "at any time (in questions)", ru: "когда-либо (в вопросах)", uz: "qachondir, biror marta (so‘roq gapda)" }, tr: { ru: "когда-нибудь", uz: "qachondir" }, ex: "Have you ever seen snow in Tashkent?", exTr: { ru: "Ты когда-нибудь видел снег в Ташкенте?", uz: "Toshkentda hech qor ko‘rganmisan?" } },
          { w: "experience", ipa: "/ɪkˈspɪə.ri.əns/", pos: "noun", def: { en: "something that happened to you", ru: "то, что с вами случилось; опыт", uz: "boshingizdan o‘tgan narsa; tajriba" }, tr: { ru: "опыт, впечатление", uz: "tajriba" }, ex: "Flying for the first time was a great experience.", exTr: { ru: "Первый полёт был отличным впечатлением.", uz: "Birinchi marta uchish ajoyib tajriba bo‘ldi." } },
          { w: "been", ipa: "/biːn/", pos: "verb (V3 of be)", def: { en: "past participle of be; been to = visited", ru: "3-я форма be; been to = побывал где-то", uz: "be ning 3-shakli; been to = biror joyda bo‘lgan" }, tr: { ru: "был, побывал", uz: "bo‘lgan" }, ex: "I've been to Khiva twice.", exTr: { ru: "Я был в Хиве два раза.", uz: "Men Xivada ikki marta bo‘lganman." } },
          { w: "gone", ipa: "/ɡɒn/", pos: "verb (V3 of go)", def: { en: "past participle of go; gone to = is there now", ru: "3-я форма go; gone to = уехал и сейчас там", uz: "go ning 3-shakli; gone to = ketgan, hozir o‘sha yerda" }, tr: { ru: "ушёл, уехал", uz: "ketgan" }, ex: "Dad isn't here. He's gone to work.", exTr: { ru: "Папы нет. Он ушёл на работу.", uz: "Dadam yo‘qlar. Ishga ketganlar." } },
          { w: "seen", ipa: "/siːn/", pos: "verb (V3 of see)", def: { en: "past participle of see", ru: "3-я форма глагола see", uz: "see fe’lining 3-shakli" }, tr: { ru: "видел", uz: "ko‘rgan" }, ex: "Have you seen the new museum?", exTr: { ru: "Ты видел новый музей?", uz: "Yangi muzeyni ko‘rganmisan?" } },
          { w: "eaten", ipa: "/ˈiː.tən/", pos: "verb (V3 of eat)", def: { en: "past participle of eat", ru: "3-я форма глагола eat", uz: "eat fe’lining 3-shakli" }, tr: { ru: "ел", uz: "yegan" }, ex: "I've never eaten horse meat.", exTr: { ru: "Я никогда не ел конину.", uz: "Men hech qachon ot go‘shti yemaganman." } },
          { w: "written", ipa: "/ˈrɪt.ən/", pos: "verb (V3 of write)", def: { en: "past participle of write", ru: "3-я форма глагола write", uz: "write fe’lining 3-shakli" }, tr: { ru: "написал", uz: "yozgan" }, ex: "She has written two books.", exTr: { ru: "Она написала две книги.", uz: "U ikkita kitob yozgan." } },
          { w: "flown", ipa: "/fləʊn/", pos: "verb (V3 of fly)", def: { en: "past participle of fly", ru: "3-я форма глагола fly", uz: "fly fe’lining 3-shakli" }, tr: { ru: "летал", uz: "uchgan" }, ex: "Have you ever flown to Dubai?", exTr: { ru: "Ты когда-нибудь летал в Дубай?", uz: "Hech Dubayga uchganmisan?" } },
          { w: "ridden", ipa: "/ˈrɪd.ən/", pos: "verb (V3 of ride)", def: { en: "past participle of ride (a horse, a bike)", ru: "3-я форма ride (ездить верхом, на велосипеде)", uz: "ride ning 3-shakli (otga, velosipedga minmoq)" }, tr: { ru: "ездил верхом", uz: "mingan" }, ex: "My little sister has never ridden a bike.", exTr: { ru: "Моя младшая сестра никогда не каталась на велосипеде.", uz: "Singlim hech qachon velosiped haydamagan." } },
          { w: "met", ipa: "/met/", pos: "verb (V2/V3 of meet)", def: { en: "past and past participle of meet", ru: "2-я и 3-я форма глагола meet", uz: "meet fe’lining 2- va 3-shakli" }, tr: { ru: "встречал", uz: "uchrashgan" }, ex: "I've met her parents.", exTr: { ru: "Я знаком с её родителями.", uz: "Men uning ota-onasi bilan tanishganman." } },
          { w: "camel", ipa: "/ˈkæm.əl/", pos: "noun", def: { en: "a desert animal with one or two humps", ru: "животное пустыни с одним или двумя горбами", uz: "bir yoki ikki o‘rkachli cho‘l hayvoni" }, tr: { ru: "верблюд", uz: "tuya" }, ex: "Tourists can ride camels near Bukhara.", exTr: { ru: "Туристы могут покататься на верблюдах возле Бухары.", uz: "Sayyohlar Buxoro yaqinida tuyaga minishlari mumkin." } },
          { w: "famous", ipa: "/ˈfeɪ.məs/", pos: "adjective", def: { en: "known by many people", ru: "известный многим людям", uz: "ko‘pchilikka tanish" }, tr: { ru: "знаменитый", uz: "mashhur" }, ex: "Have you ever met a famous person?", exTr: { ru: "Ты когда-нибудь встречал знаменитость?", uz: "Hech mashhur odam bilan uchrashganmisan?" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Dilnoza", voice: "f", text: "Tom, you've been in Tashkent for a month now. Have you ever been to Samarkand?", tr: { ru: "Том, ты уже месяц в Ташкенте. Ты когда-нибудь был в Самарканде?", uz: "Tom, Toshkentga kelganingga bir oy bo‘ldi. Hech Samarqandda bo‘lganmisan?" } },
          { who: "Tom", voice: "m", text: "No, I haven't. But I've seen a lot of photos of the Registan.", tr: { ru: "Нет. Но я видел много фотографий Регистана.", uz: "Yo‘q, bo‘lmaganman. Lekin Registonning ko‘p suratlarini ko‘rganman." } },
          { who: "Dilnoza", voice: "f", text: "And have you tried plov?", tr: { ru: "А плов ты пробовал?", uz: "Palovni tatib ko‘rganmisan?" } },
          { who: "Tom", voice: "m", text: "Yes, I have! I've eaten it three times this week.", tr: { ru: "Да! Я ел его уже три раза на этой неделе.", uz: "Ha! Shu hafta uch marta yedim." } },
          { who: "Dilnoza", voice: "f", text: "Ha! Have you ever ridden a camel?", tr: { ru: "Ха! А ты когда-нибудь катался на верблюде?", uz: "Ha-ha! Hech tuyaga minganmisan?" } },
          { who: "Tom", voice: "m", text: "No, never. Have you?", tr: { ru: "Нет, никогда. А ты?", uz: "Yo‘q, hech qachon. Sen-chi?" } },
          { who: "Dilnoza", voice: "f", text: "Yes, once, near Bukhara. My brother has ridden one too, but he was scared!", tr: { ru: "Да, один раз, возле Бухары. Мой брат тоже катался, но ему было страшно!", uz: "Ha, bir marta, Buxoro yaqinida. Akam ham mingan, lekin u qo‘rqib ketgan!" } },
          { who: "Tom", voice: "m", text: "Where is your brother now?", tr: { ru: "А где сейчас твой брат?", uz: "Akang hozir qayerda?" } },
          { who: "Dilnoza", voice: "f", text: "He's gone to Moscow. He's studying there.", tr: { ru: "Он уехал в Москву. Он там учится.", uz: "U Moskvaga ketgan. U yerda o‘qiyapti." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I have saw this film.", right: "I have seen this film.",
            why: { en: "After have/has use the 3rd form (seen), not the past form (saw).", ru: "После have/has нужна третья форма (seen), а не форма прошедшего времени (saw).", uz: "have/has dan keyin 3-shakl (seen) keladi, o‘tgan zamon shakli (saw) emas." },
          },
          {
            wrong: "I have been in London last year.", right: "I was in London last year.",
            why: { en: "last year is a finished time, so use the Past Simple. In Russian and Uzbek one past form works for both — in English it doesn't.", ru: "last year — законченное время, поэтому нужен Past Simple. В русском одно прошедшее время для обоих случаев, а в английском — разные.", uz: "last year — tugagan vaqt, shuning uchun Past Simple kerak. Ingliz tilida bu ikki holat uchun turli zamonlar ishlatiladi." },
          },
          {
            wrong: "She have never eaten sushi.", right: "She has never eaten sushi.",
            why: { en: "he / she / it + has, not have.", ru: "he / she / it + has, а не have.", uz: "he / she / it + has, have emas." },
          },
          {
            wrong: "I haven't never ridden a horse.", right: "I have never ridden a horse.",
            why: { en: "never is already negative. In Russian (никогда не) and Uzbek (hech qachon …-magan) there are two negatives, but English uses only one.", ru: "never — уже отрицание. В русском «никогда не» — два отрицания, а в английском только одно.", uz: "never o‘zi inkor. O‘zbek tilida “hech qachon …-magan” — ikki inkor, ingliz tilida esa faqat bitta." },
          },
          {
            wrong: "He has gone to Paris many times.", right: "He has been to Paris many times.",
            why: { en: "For visits (you went and came back) use been to. gone to means he is there now.", ru: "Для поездок (съездил и вернулся) используйте been to. gone to значит, что он сейчас там.", uz: "Borib-kelgan safarlar uchun been to ishlatiladi. gone to esa u hozir o‘sha yerda ekanini bildiradi." },
          },
          {
            wrong: "I've ever been to Moscow.", right: "I've been to Moscow.",
            why: { en: "ever is for questions (and with never). Don't put it in a positive statement.", ru: "ever используется в вопросах. В утвердительное предложение его не ставят.", uz: "ever so‘roq gapda ishlatiladi. Bo‘lishli gapga u qo‘yilmaydi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-pp-ever-e1", kind: "mc", instr: CHOOSE,
          prompt: "My sister ___ to Bukhara three times.",
          options: ["has been", "have been", "has be"], answer: 0,
          wrong: {
            1: { en: "My sister = she → has.", ru: "My sister = she → has.", uz: "My sister = she → has." },
            2: { en: "After has we need the 3rd form: been.", ru: "После has нужна третья форма: been.", uz: "has dan keyin 3-shakl kerak: been." },
          },
          hint: { en: "she → has + V3.", ru: "she → has + V3.", uz: "she → has + V3." },
          why: { en: "My sister is she, so has + the 3rd form of be: has been.", ru: "My sister — это she, поэтому has + третья форма be: has been.", uz: "My sister — bu she, shuning uchun has + be ning 3-shakli: has been." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-ever-e2", kind: "match",
          instr: { en: "Match the verb with its past participle (V3).", ru: "Соедините глагол с его третьей формой (V3).", uz: "Fe’lni uning uchinchi shakli (V3) bilan moslang." },
          pairs: [
            { en: "see", m: { en: "seen", ru: "seen", uz: "seen" } },
            { en: "eat", m: { en: "eaten", ru: "eaten", uz: "eaten" } },
            { en: "write", m: { en: "written", ru: "written", uz: "written" } },
            { en: "fly", m: { en: "flown", ru: "flown", uz: "flown" } },
            { en: "be", m: { en: "been", ru: "been", uz: "been" } },
          ],
          hint: { en: "Many of these participles end in -n.", ru: "Многие из этих причастий оканчиваются на -n.", uz: "Bu shakllarning ko‘pi -n bilan tugaydi." },
          why: { en: "see → seen, eat → eaten, write → written, fly → flown, be → been.", ru: "see → seen, eat → eaten, write → written, fly → flown, be → been.", uz: "see → seen, eat → eaten, write → written, fly → flown, be → been." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-ever-e3", kind: "fill", instr: FILL_VERB,
          prompt: "Have you ever ___ (eat) Japanese food?",
          answer: ["eaten"],
          tr: { ru: "Ты когда-нибудь ел японскую еду?", uz: "Hech yapon taomini yeganmisan?" },
          hint: { en: "eat → ate → ?", ru: "eat → ate → ?", uz: "eat → ate → ?" },
          why: { en: "After Have you ever we need V3: eat → ate → eaten.", ru: "После Have you ever нужна третья форма: eat → ate → eaten.", uz: "Have you ever dan keyin 3-shakl kerak: eat → ate → eaten." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-ever-e4", kind: "fill",
          instr: { en: "Write have or has.", ru: "Впишите have или has.", uz: "have yoki has ni yozing." },
          prompt: "My grandparents ___ never flown on a plane.",
          answer: ["have"],
          tr: { ru: "Мои бабушка и дедушка никогда не летали на самолёте.", uz: "Buvim va bobom hech qachon samolyotda uchmaganlar." },
          hint: { en: "grandparents = they.", ru: "grandparents = they.", uz: "grandparents = they." },
          why: { en: "My grandparents = they → have: They have never flown.", ru: "My grandparents = they → have: They have never flown.", uz: "My grandparents = they → have: They have never flown." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-ever-e5", kind: "fill", instr: FILL_VERB,
          prompt: "Sorry, I ___ (not / see) your message.",
          answer: ["haven't seen", "have not seen"],
          tr: { ru: "Извини, я не видел твоё сообщение.", uz: "Kechirasan, xabaringni ko‘rmadim." },
          hint: { en: "Negative: haven't + V3.", ru: "Отрицание: haven't + V3.", uz: "Inkor: haven't + V3." },
          why: { en: "I + haven't + seen: I haven't seen your message.", ru: "I + haven't + seen: I haven't seen your message.", uz: "I + haven't + seen: I haven't seen your message." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-ever-e6", kind: "order", instr: ORDER_Q,
          words: ["Have", "you", "ever", "been", "to", "Moscow?"],
          tr: { ru: "Ты когда-нибудь был в Москве?", uz: "Hech Moskvada bo‘lganmisan?" },
          hint: { en: "Have + you + ever + V3…", ru: "Have + you + ever + V3…", uz: "Have + you + ever + V3…" },
          why: { en: "Question: Have + subject + ever + been to + place: Have you ever been to Moscow?", ru: "Вопрос: Have + подлежащее + ever + been to + место: Have you ever been to Moscow?", uz: "So‘roq: Have + ega + ever + been to + joy: Have you ever been to Moscow?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-ever-e7", kind: "order", instr: ORDER_Q,
          words: ["Which", "countries", "have", "you", "visited?"], extra: ["did"],
          tr: { ru: "В каких странах ты побывал?", uz: "Qaysi mamlakatlarda bo‘lgansan?" },
          hint: { en: "Which countries + have + you + V3? One word is extra.", ru: "Which countries + have + you + V3? Одно слово лишнее.", uz: "Which countries + have + you + V3? Bitta so‘z ortiqcha." },
          why: { en: "Which countries have you visited? — no time is given, so Present Perfect; did is extra.", ru: "Which countries have you visited? — время не названо, поэтому Present Perfect; did лишнее.", uz: "Which countries have you visited? — vaqt aytilmagan, shuning uchun Present Perfect; did ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-ever-e8", kind: "fix", instr: FIX,
          sentence: "I have never ate sushi.", at: 3, answer: ["eaten"],
          hint: { en: "Check the verb after have never.", ru: "Проверьте глагол после have never.", uz: "have never dan keyingi fe’lni tekshiring." },
          why: { en: "ate is the past form. After have we need V3: I have never eaten sushi.", ru: "ate — форма прошедшего времени. После have нужна V3: I have never eaten sushi.", uz: "ate — o‘tgan zamon shakli. have dan keyin V3 kerak: I have never eaten sushi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-ever-e9", kind: "fix", instr: FIX,
          sentence: "Olga have been to Samarkand twice.", at: 1, answer: ["has"],
          hint: { en: "Olga = she.", ru: "Olga = she.", uz: "Olga = she." },
          why: { en: "With she we use has: Olga has been to Samarkand twice.", ru: "С she используется has: Olga has been to Samarkand twice.", uz: "she bilan has ishlatiladi: Olga has been to Samarkand twice." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-ever-e10", kind: "mc", instr: CHOOSE,
          prompt: "Aziz isn't at home. He has ___ to the shop.",
          options: ["been", "gone"], answer: 1,
          wrong: { 0: { en: "been to = he went and came back. But he isn't at home — he is still at the shop.", ru: "been to = сходил и вернулся. Но его нет дома — он ещё в магазине.", uz: "been to = borib, qaytib kelgan. Lekin u uyda yo‘q — hali do‘konda." } },
          hint: { en: "Is Aziz back or still there?", ru: "Азиз вернулся или ещё там?", uz: "Aziz qaytdimi yoki hali o‘sha yerdami?" },
          why: { en: "He is not at home, so he is at the shop now: He has gone to the shop.", ru: "Его нет дома, значит он сейчас в магазине: He has gone to the shop.", uz: "U uyda yo‘q, demak hozir do‘konda: He has gone to the shop." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-ever-e11", kind: "mc", instr: CHOOSE,
          prompt: "Madina ___ to Moscow twice. She loved it both times.",
          options: ["has gone", "has been"], answer: 1,
          wrong: { 0: { en: "gone = she is there now. Here she is talking about two visits — she came back.", ru: "gone = она сейчас там. Здесь речь о двух поездках — она вернулась.", uz: "gone = u hozir o‘sha yerda. Bu yerda ikki safar haqida gap ketyapti — u qaytgan." } },
          hint: { en: "Two visits = experience.", ru: "Две поездки = опыт.", uz: "Ikki safar = tajriba." },
          why: { en: "For visits and experiences use been to: Madina has been to Moscow twice.", ru: "Для поездок и опыта используется been to: Madina has been to Moscow twice.", uz: "Safar va tajriba uchun been to ishlatiladi: Madina has been to Moscow twice." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-ever-e12", kind: "mc", instr: CHOOSE,
          prompt: "Have you ever been to Bukhara? — Yes, I ___.",
          options: ["have", "did", "been"], answer: 0,
          wrong: {
            1: { en: "The question uses have, so the short answer uses have too.", ru: "В вопросе have, значит и в кратком ответе have.", uz: "Savolda have bor, demak qisqa javobda ham have." },
            2: { en: "Short answers don't use the participle: Yes, I have.", ru: "В кратком ответе причастие не повторяется: Yes, I have.", uz: "Qisqa javobda uchinchi shakl takrorlanmaydi: Yes, I have." },
          },
          hint: { en: "Repeat the helping verb from the question.", ru: "Повторите вспомогательный глагол из вопроса.", uz: "Savoldagi yordamchi fe’lni takrorlang." },
          why: { en: "Have you…? → Yes, I have. / No, I haven't.", ru: "Have you…? → Yes, I have. / No, I haven't.", uz: "Have you…? → Yes, I have. / No, I haven't." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-ever-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I have never seen snow.", "Have you ever tried kumis?", "She has went to London.", "We have ever been to Paris.", "He hasn't written to me."],
          answer: [0, 1, 4],
          hint: { en: "Check the V3 form and where ever is used.", ru: "Проверьте форму V3 и где стоит ever.", uz: "V3 shaklini va ever qayerda ishlatilganini tekshiring." },
          why: {
            en: "went is not V3 (it should be gone or been), and ever is not used in positive statements (We have been to Paris). The other three are correct.",
            ru: "went — не третья форма (нужно gone или been), а ever не ставится в утвердительном предложении (We have been to Paris). Остальные три правильные.",
            uz: "went — 3-shakl emas (gone yoki been bo‘lishi kerak), ever esa bo‘lishli gapda ishlatilmaydi (We have been to Paris). Qolgan uchtasi to‘g‘ri.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-ever-e14", kind: "listen", instr: LISTEN,
          say: "I've been to Moscow and Saint Petersburg, but I've never been to London.",
          prompt: "Which city has the speaker NOT visited?",
          options: ["Moscow", "Saint Petersburg", "London"], answer: 2,
          wrong: { 0: { en: "Listen again: I've been to Moscow.", ru: "Послушайте ещё раз: I've been to Moscow.", uz: "Yana tinglang: I've been to Moscow." } },
          hint: { en: "Listen for never.", ru: "Слушайте слово never.", uz: "never so‘ziga quloq soling." },
          why: { en: "I've never been to London — the speaker has not visited London.", ru: "I've never been to London — в Лондоне говорящий не был.", uz: "I've never been to London — so‘zlovchi Londonda bo‘lmagan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-ever-e15", kind: "listen", instr: LISTEN,
          say: "My brother has never driven a car, but he has ridden a horse many times.",
          prompt: "What has the brother done?",
          options: ["He has driven a car.", "He has ridden a horse.", "Both."], answer: 1,
          hint: { en: "One verb has never, the other doesn't.", ru: "Перед одним глаголом never, перед другим нет.", uz: "Bitta fe’l oldida never bor, ikkinchisida yo‘q." },
          why: { en: "He has never driven a car, but he has ridden a horse many times.", ru: "Машину он никогда не водил, а на лошади ездил много раз.", uz: "U hech qachon mashina haydamagan, lekin otga ko‘p marta mingan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-ever-e16", kind: "dict", instr: DICT,
          say: "Have you ever eaten plov?",
          answer: ["Have you ever eaten plov?"],
          hint: { en: "Five words. A question with ever.", ru: "Пять слов. Вопрос с ever.", uz: "Besh so‘z. ever bilan savol." },
          why: { en: "Have you ever eaten plov? — Have + you + ever + V3.", ru: "Have you ever eaten plov? — Have + you + ever + V3.", uz: "Have you ever eaten plov? — Have + you + ever + V3." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-ever-e17", kind: "dict", instr: DICT,
          say: "She's never written a letter.",
          answer: ["She's never written a letter.", "She has never written a letter."],
          hint: { en: "She's = She has. Then never + V3.", ru: "She's = She has. Потом never + V3.", uz: "She's = She has. Keyin never + V3." },
          why: { en: "She's never written a letter. — She's here means She has.", ru: "She's never written a letter. — She's здесь означает She has.", uz: "She's never written a letter. — Bu yerda She's = She has." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat each sentence aloud. Then say it again with your own true information.",
          ru: "Послушайте и повторите каждое предложение вслух. Затем скажите его ещё раз, но уже правду о себе.",
          uz: "Har bir gapni tinglang va ovoz chiqarib takrorlang. Keyin uni o‘zingiz haqidagi haqiqat bilan qayta ayting.",
        },
        lines: [
          { voice: "f", text: "I've been to Samarkand twice.", tr: { ru: "Я был в Самарканде дважды.", uz: "Men Samarqandda ikki marta bo‘lganman." } },
          { voice: "m", text: "I've never ridden a camel.", tr: { ru: "Я никогда не катался на верблюде.", uz: "Men hech qachon tuyaga minmaganman." } },
          { voice: "f2", text: "Have you ever flown on a plane?", tr: { ru: "Ты когда-нибудь летал на самолёте?", uz: "Hech samolyotda uchganmisan?" } },
          { voice: "m2", text: "Yes, I have. I've flown to Moscow.", tr: { ru: "Да. Я летал в Москву.", uz: "Ha, uchganman. Moskvaga uchganman." } },
          { voice: "f", text: "My best friend has met a famous singer.", tr: { ru: "Мой лучший друг встречал знаменитую певицу.", uz: "Eng yaqin do‘stim mashhur qo‘shiqchi bilan uchrashgan." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write about your experiences. Write 3 things you have done in your life and 2 things you have never done. Add one detail to each sentence (how many times, who with, how it felt).",
          ru: "Напишите о своём опыте: 3 вещи, которые вы делали в жизни, и 2 вещи, которых вы никогда не делали. Добавьте к каждому предложению деталь (сколько раз, с кем, какие впечатления).",
          uz: "Tajribangiz haqida yozing: hayotingizda qilgan 3 ta ish va hech qachon qilmagan 2 ta ish. Har bir gapga bitta tafsilot qo‘shing (necha marta, kim bilan, qanday taassurot).",
        },
        tips: [
          { en: "Don't say when: I've been to Khiva (no last year).", ru: "Не называйте время: I've been to Khiva (без last year).", uz: "Vaqtni aytmang: I've been to Khiva (last year siz)." },
          { en: "Check every V3: seen, eaten, written, flown, ridden.", ru: "Проверьте каждую V3: seen, eaten, written, flown, ridden.", uz: "Har bir V3 ni tekshiring: seen, eaten, written, flown, ridden." },
          { en: "never + positive verb: I've never…, not I haven't never….", ru: "never + утвердительный глагол: I've never…, а не I haven't never….", uz: "never + bo‘lishli fe’l: I've never…, I haven't never… emas." },
        ],
        model: "I have been to Samarkand three times, and I want to go again because the old city is beautiful. I have flown on a plane once, with my father. I have met a famous footballer at a hotel in Tashkent. I have never ridden a camel, but my brother has. I have never eaten sushi because I don't like fish.",
        modelTr: {
          ru: "Я был в Самарканде три раза и хочу поехать снова, потому что старый город очень красивый. Я летал на самолёте один раз, с папой. Я встречал знаменитого футболиста в гостинице в Ташкенте. Я никогда не катался на верблюде, а мой брат катался. Я никогда не ел суши, потому что не люблю рыбу.",
          uz: "Men Samarqandda uch marta bo‘lganman va yana borishni xohlayman, chunki eski shahar juda chiroyli. Samolyotda bir marta, dadam bilan uchganman. Toshkentdagi mehmonxonada mashhur futbolchi bilan uchrashganman. Men hech qachon tuyaga minmaganman, akam esa mingan. Hech qachon sushi yemaganman, chunki baliqni yoqtirmayman.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-pp-ever-q1", kind: "mc", instr: CHOOSE,
        prompt: "We ___ this museum before.",
        options: ["have visit", "have visited", "has visited"], answer: 1,
        hint: { en: "we → have + V3.", ru: "we → have + V3.", uz: "we → have + V3." },
        why: { en: "we + have + V3 (visited): We have visited this museum before.", ru: "we + have + V3 (visited): We have visited this museum before.", uz: "we + have + V3 (visited): We have visited this museum before." },
      },
      {
        id: "a2-pp-ever-q2", kind: "fill", instr: FILL_VERB,
        prompt: "Has your father ever ___ (write) a poem?",
        answer: ["written"],
        tr: { ru: "Твой папа когда-нибудь писал стихотворение?", uz: "Dadang hech she’r yozganmi?" },
        hint: { en: "write → wrote → ?", ru: "write → wrote → ?", uz: "write → wrote → ?" },
        why: { en: "write → wrote → written (double t).", ru: "write → wrote → written (с двумя t).", uz: "write → wrote → written (ikkita t bilan)." },
      },
      {
        id: "a2-pp-ever-q3", kind: "fix", instr: FIX,
        sentence: "My parents has never flown to Dubai.", at: 2, answer: ["have"],
        hint: { en: "My parents = they.", ru: "My parents = they.", uz: "My parents = they." },
        why: { en: "they → have: My parents have never flown to Dubai.", ru: "they → have: My parents have never flown to Dubai.", uz: "they → have: My parents have never flown to Dubai." },
      },
      {
        id: "a2-pp-ever-q4", kind: "order", instr: ORDER_Q,
        words: ["Has", "Anna", "ever", "seen", "the", "Registan?"],
        tr: { ru: "Анна когда-нибудь видела Регистан?", uz: "Anna hech Registonni ko‘rganmi?" },
        hint: { en: "Has + name + ever + V3…", ru: "Has + имя + ever + V3…", uz: "Has + ism + ever + V3…" },
        why: { en: "Has Anna ever seen the Registan? — Has for she, ever before the participle.", ru: "Has Anna ever seen the Registan? — Has для she, ever перед причастием.", uz: "Has Anna ever seen the Registan? — she uchun Has, ever uchinchi shakldan oldin." },
      },
      {
        id: "a2-pp-ever-q5", kind: "mc", instr: CHOOSE,
        prompt: "Mum isn't here. She ___ to the bazaar.",
        options: ["has been", "has gone", "have gone"], answer: 1,
        hint: { en: "She is at the bazaar now.", ru: "Она сейчас на базаре.", uz: "U hozir bozorda." },
        why: { en: "She isn't here — she is at the bazaar now: She has gone to the bazaar.", ru: "Её нет — она сейчас на базаре: She has gone to the bazaar.", uz: "U bu yerda yo‘q — hozir bozorda: She has gone to the bazaar." },
      },
    ],
  },
  {
    id: "a2-pp-just", level: "a2", unit: "a2-u4", title: "just, already, yet",
    mins: 20, skills: ["grammar", "listening", "vocabulary"],
    goal: {
      en: "You will be able to give recent news with just, say what you have already done, and ask and say what you haven't done yet — with each word in the right place.",
      ru: "Вы сможете сообщать свежие новости с just, говорить, что вы уже сделали (already), и спрашивать и говорить о том, что ещё не сделано (yet), ставя каждое слово на правильное место.",
      uz: "Siz just bilan yangi xabarlarni ayta olasiz, already bilan nima qilib bo‘lganingizni va yet bilan nima hali qilinmaganini so‘ray va ayta olasiz — har bir so‘zni to‘g‘ri joyga qo‘yib.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "just and already: in the middle", ru: "just и already: в середине", uz: "just va already: o‘rtada" },
        body: {
          en: "The Present Perfect is also used for recent actions that matter now. just means “a very short time ago”: I've just had lunch (so I'm not hungry now). already means “before now” or “earlier than we expected”: She's already done her homework. Both words go between have/has and the past participle.",
          ru: "Present Perfect используется и для недавних действий, результат которых важен сейчас. just значит «только что»: I've just had lunch — я только что пообедал (поэтому сейчас не голоден). already значит «уже», часто «раньше, чем ожидали»: She's already done her homework — она уже сделала домашнее задание. Оба слова стоят между have/has и причастием.",
          uz: "Present Perfect natijasi hozir muhim bo‘lgan yaqindagi ishlar uchun ham ishlatiladi. just — “hozirgina”: I've just had lunch — hozirgina tushlik qildim (shuning uchun hozir och emasman). already — “allaqachon”, ko‘pincha “kutilganidan oldinroq”: She's already done her homework — u uy vazifasini allaqachon qilib bo‘ldi. Ikkala so‘z ham have/has va uchinchi shakl orasida turadi.",
        },
        rules: [
          { en: "have / has + just + V3: The bus has just left.", ru: "have / has + just + V3: The bus has just left. — Автобус только что ушёл.", uz: "have / has + just + V3: The bus has just left. — Avtobus hozirgina ketdi." },
          { en: "have / has + already + V3: I've already paid.", ru: "have / has + already + V3: I've already paid. — Я уже заплатил.", uz: "have / has + already + V3: I've already paid. — Men allaqachon to‘lab bo‘ldim." },
          { en: "Use just to give news: Guess what? Timur has just passed his driving test!", ru: "just используют для новостей: Guess what? Timur has just passed his driving test! — Представляешь? Тимур только что сдал на права!", uz: "just yangilik aytishda ishlatiladi: Guess what? Timur has just passed his driving test! — Bilasanmi? Temur hozirgina haydovchilik imtihonidan o‘tdi!" },
        ],
        pattern: "have / has + just / already + V3",
      },
      {
        t: "explain",
        head: { en: "yet: at the end, in negatives and questions", ru: "yet: в конце, в отрицаниях и вопросах", uz: "yet: oxirida, inkor va so‘roq gaplarda" },
        body: {
          en: "yet means “until now”. We use it only in negatives and questions, and it goes at the END of the sentence. In negatives it means “not done, but we expect it soon”: I haven't finished yet. In questions it means “Is it done now?”: Have you finished yet? A short answer is: Not yet. In positive sentences use already, not yet. Note: Americans sometimes say I just ate or I already paid, but in this course we use the Present Perfect with these words.",
          ru: "yet значит «пока ещё / уже (к этому моменту)». Его используют только в отрицаниях и вопросах, и он стоит в КОНЦЕ предложения. В отрицании: «ещё не сделано, но скоро будет»: I haven't finished yet — я ещё не закончил. В вопросе: «уже сделано?»: Have you finished yet? — Ты уже закончил? Краткий ответ: Not yet. — Ещё нет. В утвердительных предложениях нужно already, а не yet. Обратите внимание: и «уже» в вопросе (yet), и «уже» в утверждении (already) по-русски одно слово — по-английски разные. Американцы иногда говорят I just ate, I already paid, но в этом курсе мы используем Present Perfect.",
          uz: "yet — “hali / allaqachon (shu paytgacha)”. U faqat inkor va so‘roq gaplarda ishlatiladi va gapning OXIRIDA turadi. Inkorda: “hali qilinmagan, lekin tez orada qilinadi”: I haven't finished yet — hali tugatmadim. So‘roqda: “qilib bo‘ldingmi?”: Have you finished yet? — Tugatdingmi? Qisqa javob: Not yet. — Hali yo‘q. Bo‘lishli gapda yet emas, already ishlatiladi. Amerikaliklar ba’zan I just ate, I already paid deyishadi, lekin bu kursda biz Present Perfect ishlatamiz.",
        },
        rules: [
          { en: "− haven't / hasn't + V3 … yet: We haven't eaten yet.", ru: "− haven't / hasn't + V3 … yet: We haven't eaten yet. — Мы ещё не ели.", uz: "− haven't / hasn't + V3 … yet: We haven't eaten yet. — Biz hali ovqatlanmadik." },
          { en: "? Have / Has + subject + V3 … yet? — Has the parcel arrived yet?", ru: "? Have / Has + подлежащее + V3 … yet? — Has the parcel arrived yet? — Посылка уже пришла?", uz: "? Have / Has + ega + V3 … yet? — Has the parcel arrived yet? — Posilka keldimi?" },
          { en: "Short answers: Yes, I've just finished. / Yes, already. / No, not yet.", ru: "Краткие ответы: Yes, I've just finished. / Yes, already. / No, not yet.", uz: "Qisqa javoblar: Yes, I've just finished. / Yes, already. / No, not yet." },
        ],
        pattern: "haven't / hasn't + V3 … yet · Have / Has … V3 … yet?",
      },
      {
        t: "examples",
        items: [
          { en: "I've just had lunch, so I'm not hungry.", tr: { ru: "Я только что пообедал, поэтому не голоден.", uz: "Hozirgina tushlik qildim, shuning uchun och emasman." }, hl: "I've just had" },
          { en: "Hurry! The bus has just left.", tr: { ru: "Скорее! Автобус только что ушёл.", uz: "Tezroq! Avtobus hozirgina ketdi." }, hl: "has just left" },
          { en: "Madina has already done her homework.", tr: { ru: "Мадина уже сделала домашнее задание.", uz: "Madina uy vazifasini allaqachon qilib bo‘ldi." }, hl: "has already done" },
          {
            en: "I've already seen this film. Let's watch something else.", tr: { ru: "Я уже смотрел этот фильм. Давай посмотрим что-нибудь другое.", uz: "Bu filmni allaqachon ko‘rganman. Boshqa narsa ko‘raylik." }, hl: "I've already seen",
            note: { en: "already: it happened before now, so there is a result now.", ru: "already: это уже случилось, и сейчас есть результат.", uz: "already: bu allaqachon bo‘lgan, hozir natijasi bor." },
          },
          { en: "We haven't eaten yet.", tr: { ru: "Мы ещё не ели.", uz: "Biz hali ovqatlanmadik." }, hl: "haven't eaten yet" },
          {
            en: "Has the parcel arrived yet?", tr: { ru: "Посылка уже пришла?", uz: "Posilka keldimi?" }, hl: "arrived yet",
            note: { en: "In questions yet = “by now”. It goes at the end.", ru: "В вопросе yet = «уже (к этому моменту)». Стоит в конце.", uz: "So‘roq gapda yet = “shu paytgacha”. Oxirida turadi." },
          },
          { en: "Have you finished your essay? — No, not yet.", tr: { ru: "Ты закончил сочинение? — Нет, ещё нет.", uz: "Inshoingni tugatdingmi? — Yo‘q, hali emas." }, hl: "not yet" },
          {
            en: "Guess what? Timur has just passed his driving test!", tr: { ru: "Представляешь? Тимур только что сдал на права!", uz: "Bilasanmi? Temur hozirgina haydovchilik imtihonidan o‘tdi!" }, hl: "has just passed",
            note: { en: "just is perfect for giving fresh news.", ru: "just отлично подходит для свежих новостей.", uz: "just yangi xabar aytish uchun juda mos." },
          },
          { en: "Olga has already booked the tickets.", tr: { ru: "Ольга уже забронировала билеты.", uz: "Olga chiptalarni allaqachon band qilib qo‘ydi." }, hl: "has already booked" },
          { en: "The film hasn't started yet.", tr: { ru: "Фильм ещё не начался.", uz: "Film hali boshlanmadi." }, hl: "hasn't started yet" },
          { en: "Have you replied to Anna yet?", tr: { ru: "Ты уже ответил Анне?", uz: "Annaga javob yozdingmi?" }, hl: "replied to Anna yet" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "just", ipa: "/dʒʌst/", pos: "adverb", def: { en: "a very short time ago", ru: "совсем недавно, только что", uz: "juda qisqa vaqt oldin" }, tr: { ru: "только что", uz: "hozirgina" }, ex: "Dad has just come home.", exTr: { ru: "Папа только что пришёл домой.", uz: "Dadam hozirgina uyga keldilar." } },
          { w: "already", ipa: "/ɔːlˈred.i/", pos: "adverb", def: { en: "before now; earlier than expected", ru: "до этого момента; раньше, чем ожидали", uz: "hozirgacha; kutilganidan oldin" }, tr: { ru: "уже", uz: "allaqachon" }, ex: "I've already cleaned the kitchen.", exTr: { ru: "Я уже убрал кухню.", uz: "Oshxonani allaqachon tozalab bo‘ldim." } },
          { w: "yet", ipa: "/jet/", pos: "adverb", def: { en: "until now (in negatives and questions)", ru: "к этому моменту (в отрицаниях и вопросах)", uz: "shu paytgacha (inkor va so‘roq gaplarda)" }, tr: { ru: "ещё (не); уже (в вопросе)", uz: "hali; allaqachon (savolda)" }, ex: "I haven't packed my bag yet.", exTr: { ru: "Я ещё не собрал сумку.", uz: "Sumkamni hali yig‘madim." } },
          { w: "finish", ipa: "/ˈfɪn.ɪʃ/", pos: "verb", def: { en: "come to the end of something", ru: "дойти до конца чего-то", uz: "biror ishni oxiriga yetkazmoq" }, tr: { ru: "заканчивать", uz: "tugatmoq" }, ex: "Have you finished your tea?", exTr: { ru: "Ты допил чай?", uz: "Choyingni ichib bo‘ldingmi?" } },
          { w: "pass (an exam)", ipa: "/pɑːs/", pos: "verb", def: { en: "get a good enough result in a test", ru: "получить достаточный результат на экзамене", uz: "imtihondan yetarli natija olmoq" }, tr: { ru: "сдать (экзамен)", uz: "(imtihondan) o‘tmoq" }, ex: "She has just passed her English exam.", exTr: { ru: "Она только что сдала экзамен по английскому.", uz: "U hozirgina ingliz tili imtihonidan o‘tdi." } },
          { w: "parcel", ipa: "/ˈpɑː.səl/", pos: "noun", def: { en: "a box or packet you send by post", ru: "коробка или пакет, который отправляют почтой", uz: "pochta orqali yuboriladigan quti yoki o‘ram" }, tr: { ru: "посылка", uz: "posilka" }, ex: "Your parcel has arrived.", exTr: { ru: "Твоя посылка пришла.", uz: "Posilkang keldi." } },
          { w: "pack", ipa: "/pæk/", pos: "verb", def: { en: "put your things in a bag for a trip", ru: "сложить вещи в сумку для поездки", uz: "safar uchun narsalarni sumkaga joylamoq" }, tr: { ru: "собирать (вещи)", uz: "yig‘moq, joylamoq" }, ex: "Have you packed your suitcase yet?", exTr: { ru: "Ты уже собрал чемодан?", uz: "Chamadoningni yig‘dingmi?" } },
          { w: "tidy", ipa: "/ˈtaɪ.di/", pos: "verb", def: { en: "make a room clean and in order", ru: "навести порядок в комнате", uz: "xonani tartibga keltirmoq" }, tr: { ru: "убирать", uz: "yig‘ishtirmoq" }, ex: "I've just tidied my room.", exTr: { ru: "Я только что убрался в комнате.", uz: "Xonamni hozirgina yig‘ishtirdim." } },
          { w: "reply", ipa: "/rɪˈplaɪ/", pos: "verb", def: { en: "answer a message or a letter", ru: "ответить на сообщение или письмо", uz: "xabar yoki xatga javob bermoq" }, tr: { ru: "отвечать", uz: "javob bermoq" }, ex: "He hasn't replied to my email yet.", exTr: { ru: "Он ещё не ответил на моё письмо.", uz: "U hali xatimga javob bermadi." } },
          { w: "news", ipa: "/njuːz/", pos: "noun (uncountable)", def: { en: "new information; always singular: The news is good.", ru: "новая информация; всегда в единственном числе: The news is good.", uz: "yangi ma’lumot; doim birlikda: The news is good." }, tr: { ru: "новости, новость", uz: "yangilik" }, ex: "I've got some good news!", exTr: { ru: "У меня хорошие новости!", uz: "Menda yaxshi yangilik bor!" } },
          { w: "guess", ipa: "/ɡes/", pos: "verb", def: { en: "try to give an answer when you don't know; Guess what? = I have news", ru: "пытаться угадать; Guess what? = у меня новость", uz: "taxmin qilmoq; Guess what? = menda yangilik bor" }, tr: { ru: "угадывать", uz: "topmoq, taxmin qilmoq" }, ex: "Guess what? I've just found my old phone!", exTr: { ru: "Представляешь? Я только что нашёл свой старый телефон!", uz: "Bilasanmi? Eski telefonimni hozirgina topdim!" } },
          { w: "invite", ipa: "/ɪnˈvaɪt/", pos: "verb", def: { en: "ask someone to come to an event", ru: "попросить кого-то прийти на событие", uz: "kimnidir tadbirga kelishga chaqirmoq" }, tr: { ru: "приглашать", uz: "taklif qilmoq" }, ex: "Have you invited Aziz to the party yet?", exTr: { ru: "Ты уже пригласил Азиза на вечеринку?", uz: "Azizni ziyofatga taklif qildingmi?" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "Timur, our train to Samarkand leaves at seven tomorrow. Have you packed your bag yet?", tr: { ru: "Тимур, наш поезд в Самарканд отправляется завтра в семь. Ты уже собрал сумку?", uz: "Temur, Samarqandga poyezdimiz ertaga soat yettida jo‘naydi. Sumkangni yig‘dingmi?" } },
          { who: "Timur", voice: "m", text: "Yes, Mum. I've already packed it.", tr: { ru: "Да, мама. Я уже собрал.", uz: "Ha, oyi. Allaqachon yig‘ib qo‘ydim." } },
          { who: "Olga", voice: "f", text: "Good. Have you printed the tickets?", tr: { ru: "Хорошо. А билеты ты распечатал?", uz: "Yaxshi. Chiptalarni chop etdingmi?" } },
          { who: "Timur", voice: "m", text: "No, not yet. I'll do it after dinner.", tr: { ru: "Нет, ещё нет. Сделаю после ужина.", uz: "Yo‘q, hali emas. Kechki ovqatdan keyin qilaman." } },
          { who: "Olga", voice: "f", text: "Has Grandma called?", tr: { ru: "Бабушка звонила?", uz: "Buving qo‘ng‘iroq qildilarmi?" } },
          { who: "Timur", voice: "m", text: "Yes, she's just called. She's already cooked plov for us!", tr: { ru: "Да, только что звонила. Она уже приготовила для нас плов!", uz: "Ha, hozirgina qo‘ng‘iroq qildilar. Biz uchun allaqachon palov pishirib qo‘yibdilar!" } },
          { who: "Olga", voice: "f", text: "Wonderful! And your sister? Has she come home yet?", tr: { ru: "Чудесно! А твоя сестра? Она уже пришла домой?", uz: "Ajoyib! Singling-chi? U uyga keldimi?" } },
          { who: "Timur", voice: "m", text: "No, she hasn't come back yet… Oh, wait, that's the door. She's just arrived!", tr: { ru: "Нет, она ещё не вернулась… Ой, подожди, это дверь. Она только что пришла!", uz: "Yo‘q, hali qaytmadi… Voy, to‘xta, eshik ochildi. U hozirgina keldi!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I've finished yet.", right: "I've already finished.",
            why: { en: "yet is only for negatives and questions. In positive sentences use already.", ru: "yet — только для отрицаний и вопросов. В утвердительном предложении нужно already.", uz: "yet faqat inkor va so‘roq gaplar uchun. Bo‘lishli gapda already ishlatiladi." },
          },
          {
            wrong: "I have just ate.", right: "I have just eaten.",
            why: { en: "After have + just we still need V3: eaten, not ate.", ru: "После have + just всё равно нужна V3: eaten, а не ate.", uz: "have + just dan keyin ham V3 kerak: ate emas, eaten." },
          },
          {
            wrong: "I just have arrived.", right: "I have just arrived.",
            why: { en: "just goes between have and the participle: have just arrived.", ru: "just стоит между have и причастием: have just arrived.", uz: "just have va uchinchi shakl orasida turadi: have just arrived." },
          },
          {
            wrong: "Have you seen yet the new film?", right: "Have you seen the new film yet?",
            why: { en: "yet goes at the very end of the sentence, after the object.", ru: "yet ставится в самом конце предложения, после дополнения.", uz: "yet gapning eng oxirida, to‘ldiruvchidan keyin turadi." },
          },
          {
            wrong: "I already ate, thanks.", right: "I've already eaten, thanks.",
            why: { en: "Russian «я уже поел» and Uzbek “allaqachon yedim” are past forms, but in British English we use the Present Perfect with already.", ru: "«Я уже поел» по-русски — прошедшее время, но в британском английском с already используется Present Perfect.", uz: "“Allaqachon yedim” o‘tgan zamonda, lekin Britaniya ingliz tilida already bilan Present Perfect ishlatiladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-pp-just-e1", kind: "mc", instr: CHOOSE,
          prompt: "I'm not hungry. I've ___ had lunch.",
          options: ["just", "yet", "ever"], answer: 0,
          wrong: {
            1: { en: "yet is for negatives and questions, and it goes at the end.", ru: "yet — для отрицаний и вопросов, и он стоит в конце.", uz: "yet inkor va so‘roq gaplar uchun, u oxirida turadi." },
            2: { en: "ever is for questions about life experience.", ru: "ever — для вопросов о жизненном опыте.", uz: "ever hayotiy tajriba haqidagi savollar uchun." },
          },
          hint: { en: "A very short time ago.", ru: "Совсем недавно.", uz: "Juda qisqa vaqt oldin." },
          why: { en: "I've just had lunch = a few minutes ago, so I'm not hungry now.", ru: "I've just had lunch = несколько минут назад, поэтому сейчас я не голоден.", uz: "I've just had lunch = bir necha daqiqa oldin, shuning uchun hozir och emasman." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-just-e2", kind: "mc", instr: CHOOSE,
          prompt: "No, I haven't done my homework ___.",
          options: ["already", "yet", "just"], answer: 1,
          wrong: {
            0: { en: "already is for positive sentences.", ru: "already — для утвердительных предложений.", uz: "already bo‘lishli gaplar uchun." },
            2: { en: "just goes before the participle, not at the end.", ru: "just ставится перед причастием, а не в конце.", uz: "just uchinchi shakldan oldin turadi, oxirida emas." },
          },
          hint: { en: "A negative sentence, and the word is at the end.", ru: "Отрицательное предложение, и слово в конце.", uz: "Inkor gap, so‘z oxirida." },
          why: { en: "Negative + end of the sentence → yet: I haven't done my homework yet.", ru: "Отрицание + конец предложения → yet: I haven't done my homework yet.", uz: "Inkor + gap oxiri → yet: I haven't done my homework yet." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-just-e3", kind: "fill",
          instr: { en: "Write have or has.", ru: "Впишите have или has.", uz: "have yoki has ni yozing." },
          prompt: "Run! The train ___ just arrived.",
          answer: ["has"],
          tr: { ru: "Беги! Поезд только что прибыл.", uz: "Yugur! Poyezd hozirgina keldi." },
          hint: { en: "The train = it.", ru: "The train = it.", uz: "The train = it." },
          why: { en: "it → has: The train has just arrived.", ru: "it → has: The train has just arrived.", uz: "it → has: The train has just arrived." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-just-e4", kind: "fill",
          instr: { en: "Write just, already or yet.", ru: "Впишите just, already или yet.", uz: "just, already yoki yet ni yozing." },
          prompt: "We haven't decided where to go ___.",
          answer: ["yet"],
          tr: { ru: "Мы ещё не решили, куда поехать.", uz: "Qayerga borishni hali hal qilmadik." },
          hint: { en: "Negative sentence, end position.", ru: "Отрицание, место в конце.", uz: "Inkor gap, oxirgi o‘rin." },
          why: { en: "In a negative, at the end: We haven't decided yet.", ru: "В отрицании, в конце: We haven't decided yet.", uz: "Inkorda, oxirida: We haven't decided yet." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-just-e5", kind: "fill", instr: FILL_VERB,
          prompt: "Don't worry, Olga has already ___ (buy) the tickets.",
          answer: ["bought"],
          tr: { ru: "Не волнуйся, Ольга уже купила билеты.", uz: "Xavotir olma, Olga chiptalarni allaqachon sotib oldi." },
          hint: { en: "buy → bought → ?", ru: "buy → bought → ?", uz: "buy → bought → ?" },
          why: { en: "buy → bought → bought. The 2nd and 3rd forms are the same.", ru: "buy → bought → bought. 2-я и 3-я формы совпадают.", uz: "buy → bought → bought. 2- va 3-shakllar bir xil." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-just-e6", kind: "fill", instr: FILL_VERB,
          prompt: "I ___ (just / send) you the photos.",
          answer: ["have just sent", "'ve just sent", "ve just sent"],
          tr: { ru: "Я только что отправил тебе фотографии.", uz: "Senga suratlarni hozirgina yubordim." },
          hint: { en: "have + just + V3. send → sent → sent.", ru: "have + just + V3. send → sent → sent.", uz: "have + just + V3. send → sent → sent." },
          why: { en: "I have just sent you the photos. — just between have and sent.", ru: "I have just sent you the photos. — just между have и sent.", uz: "I have just sent you the photos. — just have va sent orasida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-just-e7", kind: "order", instr: ORDER_Q,
          words: ["Have", "you", "finished", "your", "essay", "yet?"],
          tr: { ru: "Ты уже закончил сочинение?", uz: "Inshoingni tugatdingmi?" },
          hint: { en: "yet goes at the end.", ru: "yet стоит в конце.", uz: "yet oxirida turadi." },
          why: { en: "Have + you + V3 + object + yet? — Have you finished your essay yet?", ru: "Have + you + V3 + дополнение + yet? — Have you finished your essay yet?", uz: "Have + you + V3 + to‘ldiruvchi + yet? — Have you finished your essay yet?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-just-e8", kind: "order", instr: ORDER_Q,
          words: ["Why", "haven't", "you", "replied", "yet?"],
          tr: { ru: "Почему ты ещё не ответил?", uz: "Nega hali javob bermading?" },
          hint: { en: "Why + haven't + you + V3 + yet?", ru: "Why + haven't + you + V3 + yet?", uz: "Why + haven't + you + V3 + yet?" },
          why: { en: "Why haven't you replied yet? — yet at the end of a negative question.", ru: "Why haven't you replied yet? — yet в конце отрицательного вопроса.", uz: "Why haven't you replied yet? — inkor savolning oxirida yet." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-just-e9", kind: "match",
          instr: { en: "Match the word with its meaning.", ru: "Соедините слово с его значением.", uz: "So‘zni ma’nosi bilan moslang." },
          pairs: [
            { en: "just", m: { en: "a very short time ago", ru: "только что", uz: "hozirgina" } },
            { en: "already", m: { en: "before now, maybe earlier than expected", ru: "уже (раньше, чем ожидали)", uz: "allaqachon (kutilganidan oldin)" } },
            { en: "yet", m: { en: "until now (in negatives and questions)", ru: "ещё / уже (в отрицаниях и вопросах)", uz: "hali / -mi? (inkor va so‘roqda)" } },
            { en: "not yet", m: { en: "no, but soon", ru: "ещё нет, но скоро", uz: "hali yo‘q, lekin tez orada" } },
          ],
          hint: { en: "Think of the lesson examples.", ru: "Вспомните примеры из урока.", uz: "Darsdagi misollarni eslang." },
          why: { en: "just = a moment ago · already = before now · yet = until now (− / ?) · not yet = no, but soon.", ru: "just = только что · already = уже · yet = к этому моменту (− / ?) · not yet = ещё нет.", uz: "just = hozirgina · already = allaqachon · yet = shu paytgacha (− / ?) · not yet = hali yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-just-e10", kind: "fix", instr: FIX,
          sentence: "I have yet finished my project.", at: 2, answer: ["already", "just"],
          hint: { en: "This is a positive sentence.", ru: "Это утвердительное предложение.", uz: "Bu bo‘lishli gap." },
          why: { en: "yet can't be used in a positive sentence. Use already (or just): I have already finished my project.", ru: "yet нельзя в утвердительном предложении. Нужно already (или just): I have already finished my project.", uz: "Bo‘lishli gapda yet ishlatilmaydi. already (yoki just) kerak: I have already finished my project." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-just-e11", kind: "fix", instr: FIX,
          sentence: "She hasn't called me already.", at: 4, answer: ["yet"],
          hint: { en: "Negative sentence, last word.", ru: "Отрицание, последнее слово.", uz: "Inkor gap, oxirgi so‘z." },
          why: { en: "In negatives we use yet at the end: She hasn't called me yet.", ru: "В отрицании в конце используется yet: She hasn't called me yet.", uz: "Inkor gapda oxirida yet ishlatiladi: She hasn't called me yet." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-just-e12", kind: "fix", instr: FIX,
          sentence: "We have just came home.", at: 3, answer: ["come"],
          hint: { en: "come → came → ?", ru: "come → came → ?", uz: "come → came → ?" },
          why: { en: "come → came → come. After have we need V3: We have just come home.", ru: "come → came → come. После have нужна V3: We have just come home.", uz: "come → came → come. have dan keyin V3 kerak: We have just come home." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-just-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I've already paid.", "Has she called yet?", "They've just arrived.", "I've seen yet that film.", "We have just went out."],
          answer: [0, 1, 2],
          hint: { en: "Check the position of yet and the V3 forms.", ru: "Проверьте место yet и формы V3.", uz: "yet ning o‘rnini va V3 shakllarini tekshiring." },
          why: {
            en: "yet can't be in a positive sentence (I've already seen that film), and went is not V3 (We have just gone out). The first three are correct.",
            ru: "yet не может стоять в утвердительном предложении (I've already seen that film), а went — не V3 (We have just gone out). Первые три правильные.",
            uz: "yet bo‘lishli gapda bo‘lmaydi (I've already seen that film), went esa V3 emas (We have just gone out). Birinchi uchtasi to‘g‘ri.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-just-e14", kind: "listen", instr: LISTEN,
          say: "Sorry, I can't come out now. I haven't finished my work yet.",
          prompt: "Has the speaker finished work?",
          options: ["Yes, just now.", "No, not yet.", "Yes, already."], answer: 1,
          hint: { en: "Listen for haven't … yet.", ru: "Слушайте haven't … yet.", uz: "haven't … yet ga quloq soling." },
          why: { en: "I haven't finished my work yet = not yet.", ru: "I haven't finished my work yet = ещё нет.", uz: "I haven't finished my work yet = hali yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-just-e15", kind: "listen", instr: LISTEN,
          say: "Good news! Madina has just passed her English exam.",
          prompt: "When did Madina pass the exam?",
          options: ["A very short time ago.", "Last year.", "She hasn't passed it yet."], answer: 0,
          wrong: { 2: { en: "She has passed it — the sentence is positive.", ru: "Она сдала — предложение утвердительное.", uz: "U o‘tgan — gap bo‘lishli." } },
          hint: { en: "Listen for just.", ru: "Слушайте слово just.", uz: "just so‘ziga quloq soling." },
          why: { en: "has just passed = a very short time ago. It is fresh news.", ru: "has just passed = только что. Это свежая новость.", uz: "has just passed = hozirgina. Bu yangi xabar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-just-e16", kind: "dict", instr: DICT,
          say: "I've just sent you a message.",
          answer: ["I've just sent you a message.", "I have just sent you a message."],
          hint: { en: "I've = I have. Then just + V3.", ru: "I've = I have. Потом just + V3.", uz: "I've = I have. Keyin just + V3." },
          why: { en: "I've just sent you a message. — send → sent → sent.", ru: "I've just sent you a message. — send → sent → sent.", uz: "I've just sent you a message. — send → sent → sent." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Notice where just, already and yet are. Then give your own news: I've just…",
          ru: "Послушайте и повторите. Обратите внимание, где стоят just, already и yet. Затем расскажите свою новость: I've just…",
          uz: "Tinglang va takrorlang. just, already va yet qayerda turganiga e’tibor bering. Keyin o‘z yangiligingizni ayting: I've just…",
        },
        lines: [
          { voice: "f", text: "Guess what? I've just found a new job!", tr: { ru: "Представляешь? Я только что нашла новую работу!", uz: "Bilasanmi? Hozirgina yangi ish topdim!" } },
          { voice: "m", text: "Have you told your parents yet?", tr: { ru: "Ты уже сказала родителям?", uz: "Ota-onangga aytdingmi?" } },
          { voice: "f", text: "Yes, I've already called them.", tr: { ru: "Да, я уже им позвонила.", uz: "Ha, ularga allaqachon qo‘ng‘iroq qildim." } },
          { voice: "m2", text: "I haven't done my homework yet.", tr: { ru: "Я ещё не сделал домашнее задание.", uz: "Uy vazifamni hali qilmadim." } },
          { voice: "f2", text: "The film has just started. Sit down!", tr: { ru: "Фильм только что начался. Садись!", uz: "Film hozirgina boshlandi. O‘tir!" } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "You are going on a trip tomorrow. Write a message to a friend: what you have already done, what you have just done and what you haven't done yet.",
          ru: "Завтра вы уезжаете в поездку. Напишите сообщение другу: что вы уже сделали, что только что сделали и чего ещё не сделали.",
          uz: "Ertaga safarga ketyapsiz. Do‘stingizga xabar yozing: nimalarni allaqachon qildingiz, nimani hozirgina qildingiz va nimani hali qilmadingiz.",
        },
        tips: [
          { en: "just and already go before the V3; yet goes at the end.", ru: "just и already стоят перед V3; yet — в конце.", uz: "just va already V3 dan oldin; yet oxirida." },
          { en: "Use yet only in negatives and questions.", ru: "yet — только в отрицаниях и вопросах.", uz: "yet faqat inkor va so‘roq gaplarda." },
          { en: "End with a question to your friend: Have you … yet?", ru: "Закончите вопросом другу: Have you … yet?", uz: "Do‘stingizga savol bilan tugating: Have you … yet?" },
        ],
        model: "Hi Sara! Our train to Bukhara leaves at eight tomorrow, and I'm so excited. I've already packed my suitcase and I've just printed our tickets. Mum has already made sandwiches for the journey. But I haven't charged my phone yet, and I haven't found my sunglasses yet! Have you checked the weather in Bukhara yet? See you at the station!",
        modelTr: {
          ru: "Привет, Сара! Наш поезд в Бухару отправляется завтра в восемь, и я в восторге. Я уже собрала чемодан и только что распечатала наши билеты. Мама уже сделала бутерброды в дорогу. Но я ещё не зарядила телефон и ещё не нашла свои солнечные очки! Ты уже посмотрела погоду в Бухаре? Увидимся на вокзале!",
          uz: "Salom, Sara! Buxoroga poyezdimiz ertaga soat sakkizda jo‘naydi, juda hayajondaman. Chamadonimni allaqachon yig‘ib qo‘ydim va chiptalarimizni hozirgina chop etdim. Oyim yo‘l uchun allaqachon buterbrod tayyorlab qo‘ydilar. Lekin telefonimni hali quvvatlamadim va quyosh ko‘zoynagimni hali topmadim! Buxorodagi ob-havoni ko‘rdingmi? Vokzalda ko‘rishamiz!",
        },
      },
    ],
    quiz: [
      {
        id: "a2-pp-just-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["I have already finished.", "I already have finished yet.", "I have finished yet."], answer: 0,
        hint: { en: "Positive sentence: already between have and V3.", ru: "Утверждение: already между have и V3.", uz: "Bo‘lishli gap: already have va V3 orasida." },
        why: { en: "I have already finished. — yet is not used in positive sentences.", ru: "I have already finished. — yet не используется в утвердительных предложениях.", uz: "I have already finished. — yet bo‘lishli gapda ishlatilmaydi." },
      },
      {
        id: "a2-pp-just-q2", kind: "fill",
        instr: { en: "Write just, already or yet.", ru: "Впишите just, already или yet.", uz: "just, already yoki yet ni yozing." },
        prompt: "Has the lesson started ___?",
        answer: ["yet"],
        tr: { ru: "Урок уже начался?", uz: "Dars boshlandimi?" },
        hint: { en: "A question, word at the end.", ru: "Вопрос, слово в конце.", uz: "Savol, so‘z oxirida." },
        why: { en: "In questions, yet goes at the end: Has the lesson started yet?", ru: "В вопросах yet стоит в конце: Has the lesson started yet?", uz: "So‘roq gapda yet oxirida turadi: Has the lesson started yet?" },
      },
      {
        id: "a2-pp-just-q3", kind: "order", instr: ORDER_Q,
        words: ["What", "have", "you", "just", "bought?"],
        tr: { ru: "Что ты только что купил?", uz: "Hozirgina nima sotib olding?" },
        hint: { en: "What + have + you + just + V3?", ru: "What + have + you + just + V3?", uz: "What + have + you + just + V3?" },
        why: { en: "What have you just bought? — just between have/subject and V3.", ru: "What have you just bought? — just перед V3.", uz: "What have you just bought? — just V3 dan oldin." },
      },
      {
        id: "a2-pp-just-q4", kind: "fix", instr: FIX,
        sentence: "Tom has just wrote to me.", at: 3, answer: ["written"],
        hint: { en: "write → wrote → ?", ru: "write → wrote → ?", uz: "write → wrote → ?" },
        why: { en: "After has we need V3: Tom has just written to me.", ru: "После has нужна V3: Tom has just written to me.", uz: "has dan keyin V3 kerak: Tom has just written to me." },
      },
      {
        id: "a2-pp-just-q5", kind: "mc", instr: CHOOSE,
        prompt: "Is dinner ready? — Not ___. Five more minutes!",
        options: ["already", "yet", "just"], answer: 1,
        hint: { en: "Short answer: Not …", ru: "Краткий ответ: Not …", uz: "Qisqa javob: Not …" },
        why: { en: "Not yet = no, but soon.", ru: "Not yet = ещё нет, но скоро.", uz: "Not yet = hali yo‘q, lekin tez orada." },
      },
    ],
  },
  {
    id: "a2-pp-vs-past", level: "a2", unit: "a2-u4", title: "Present Perfect or Past Simple?",
    mins: 20, skills: ["grammar", "listening", "speaking"],
    goal: {
      en: "You will be able to choose between the Present Perfect and the Past Simple, and to keep a conversation going: start with Have you ever…? and ask follow-up questions in the Past Simple.",
      ru: "Вы научитесь выбирать между Present Perfect и Past Simple и поддерживать разговор: начинать с Have you ever…? и задавать уточняющие вопросы в Past Simple.",
      uz: "Siz Present Perfect va Past Simple orasida to‘g‘ri tanlov qila olasiz hamda suhbatni davom ettira olasiz: Have you ever…? bilan boshlab, Past Simple da qo‘shimcha savollar berasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Finished time or no time?", ru: "Законченное время или время не названо?", uz: "Tugagan vaqtmi yoki vaqt aytilmaganmi?" },
        body: {
          en: "Ask yourself: do I say WHEN it happened? If you say a finished time — yesterday, last week, in 2020, two years ago, when I was a child — use the Past Simple. If you don't say when (only that it happened in your life), or the time period is not finished (today, this week, this year), use the Present Perfect. Russian has one past tense for both («Я видел этот фильм»), so ask the WHEN question every time. Uzbek is closer: “ko‘rganman” (experience) is like the Present Perfect, and “kecha ko‘rdim” is like the Past Simple.",
          ru: "Спросите себя: называю ли я, КОГДА это случилось? Если называете законченное время — yesterday, last week, in 2020, two years ago, when I was a child, — нужен Past Simple. Если время не названо (важно только, что это было в жизни) или период ещё не закончился (today, this week, this year), нужен Present Perfect. В русском одно прошедшее время для обоих случаев («Я видел этот фильм»), поэтому каждый раз задавайте себе вопрос «КОГДА?».",
          uz: "O‘zingizdan so‘rang: bu QACHON bo‘lganini aytyapmanmi? Agar tugagan vaqt aytilsa — yesterday, last week, in 2020, two years ago, when I was a child — Past Simple ishlatiladi. Agar vaqt aytilmasa (faqat hayotda bo‘lgani muhim) yoki davr hali tugamagan bo‘lsa (today, this week, this year), Present Perfect ishlatiladi. O‘zbek tilida bu farq bor: “ko‘rganman” (tajriba) Present Perfect ga, “kecha ko‘rdim” esa Past Simple ga o‘xshaydi.",
        },
        rules: [
          { en: "Past Simple + finished time: I went to Samarkand last summer. She lost her phone yesterday.", ru: "Past Simple + законченное время: I went to Samarkand last summer. She lost her phone yesterday.", uz: "Past Simple + tugagan vaqt: I went to Samarkand last summer. She lost her phone yesterday." },
          { en: "Present Perfect + no time / life up to now: I've been to Samarkand. Have you ever seen the sea?", ru: "Present Perfect + время не названо / вся жизнь до сих пор: I've been to Samarkand. Have you ever seen the sea?", uz: "Present Perfect + vaqt aytilmagan / hozirgacha butun hayot: I've been to Samarkand. Have you ever seen the sea?" },
          { en: "Present Perfect + unfinished time: I've drunk three cups of tea today. We've had two tests this week.", ru: "Present Perfect + незаконченный период: I've drunk three cups of tea today. We've had two tests this week.", uz: "Present Perfect + tugamagan davr: I've drunk three cups of tea today. We've had two tests this week." },
          { en: "A person's finished life → Past Simple: Alisher Navoi wrote many poems.", ru: "Жизнь человека уже закончилась → Past Simple: Alisher Navoi wrote many poems.", uz: "Inson hayoti tugagan → Past Simple: Alisher Navoi wrote many poems." },
        ],
        pattern: "yesterday / last… / …ago / in 2020 / When…? → Past Simple · ever / never / just / already / yet / today / this week → Present Perfect",
      },
      {
        t: "explain",
        head: { en: "The conversation switch", ru: "Переключение в разговоре", uz: "Suhbatda almashish" },
        body: {
          en: "In real conversations we often start with the Present Perfect to ask about the experience in general. When the answer is yes, we switch to the Past Simple to ask about the details: when, where, who with, what happened. A question with When…? is ALWAYS in the Past Simple, because the answer is a finished time.",
          ru: "В живом разговоре мы часто начинаем с Present Perfect, чтобы спросить об опыте в целом. Если ответ «да», переходим на Past Simple, чтобы расспросить о деталях: когда, где, с кем, что случилось. Вопрос с When…? ВСЕГДА в Past Simple, потому что ответ — это законченное время.",
          uz: "Jonli suhbatda ko‘pincha tajriba haqida umumiy so‘rash uchun Present Perfect bilan boshlaymiz. Javob “ha” bo‘lsa, tafsilotlarni so‘rash uchun Past Simple ga o‘tamiz: qachon, qayerda, kim bilan, nima bo‘ldi. When…? bilan savol DOIM Past Simple da bo‘ladi, chunki javob — tugagan vaqt.",
        },
        rules: [
          { en: "A: Have you been to Samarkand? B: Yes, I have. A: When did you go? B: I went last spring.", ru: "A: Have you been to Samarkand? B: Yes, I have. A: When did you go? B: I went last spring.", uz: "A: Have you been to Samarkand? B: Yes, I have. A: When did you go? B: I went last spring." },
          { en: "Follow-up questions: When did you…? Where did you stay? Who did you go with? Did you like it? What was it like?", ru: "Уточняющие вопросы: When did you…? Where did you stay? Who did you go with? Did you like it? What was it like?", uz: "Qo‘shimcha savollar: When did you…? Where did you stay? Who did you go with? Did you like it? What was it like?" },
          { en: "NOT: When have you been there? → When did you go there?", ru: "НЕ: When have you been there? → When did you go there?", uz: "XATO: When have you been there? → To‘g‘ri: When did you go there?" },
        ],
        pattern: "Have you ever…? → Yes, I have. → When / Where / Who … did you…?",
      },
      {
        t: "examples",
        items: [
          { en: "I've been to Samarkand.", tr: { ru: "Я был в Самарканде.", uz: "Men Samarqandda bo‘lganman." }, hl: "I've been" },
          {
            en: "I went there last summer.", tr: { ru: "Я ездил туда прошлым летом.", uz: "U yerga o‘tgan yozda borgandim." }, hl: "went there last summer",
            note: { en: "last summer = finished time → Past Simple.", ru: "last summer — законченное время → Past Simple.", uz: "last summer — tugagan vaqt → Past Simple." },
          },
          { en: "Have you ever met a famous person? — Yes, I met a famous singer in 2022.", tr: { ru: "Ты когда-нибудь встречал знаменитость? — Да, я встретил известную певицу в 2022 году.", uz: "Hech mashhur odam bilan uchrashganmisan? — Ha, 2022-yilda mashhur qo‘shiqchi bilan uchrashdim." }, hl: "I met a famous singer in 2022" },
          { en: "Oh no! I've lost my keys.", tr: { ru: "О нет! Я потерял ключи.", uz: "Voy! Kalitlarimni yo‘qotib qo‘ydim." }, hl: "I've lost" },
          { en: "She lost her phone yesterday, but she found it in the evening.", tr: { ru: "Она потеряла телефон вчера, но вечером нашла его.", uz: "U kecha telefonini yo‘qotdi, lekin kechqurun topib oldi." }, hl: "lost her phone yesterday" },
          {
            en: "When did you arrive?", tr: { ru: "Когда ты приехал?", uz: "Qachon kelding?" }, hl: "When did you arrive",
            note: { en: "When…? → always Past Simple.", ru: "When…? → всегда Past Simple.", uz: "When…? → doim Past Simple." },
          },
          {
            en: "We've visited three museums this week.", tr: { ru: "На этой неделе мы посетили три музея.", uz: "Shu hafta uchta muzeyga bordik." }, hl: "this week",
            note: { en: "this week is not finished yet → Present Perfect.", ru: "this week ещё не закончилась → Present Perfect.", uz: "this week hali tugamagan → Present Perfect." },
          },
          { en: "Alisher Navoi wrote many beautiful poems.", tr: { ru: "Алишер Навои написал много прекрасных стихов.", uz: "Alisher Navoiy ko‘plab go‘zal she’rlar yozgan." }, hl: "wrote" },
          { en: "My grandmother has never used a computer.", tr: { ru: "Моя бабушка никогда не пользовалась компьютером.", uz: "Buvim hech qachon kompyuterdan foydalanmaganlar." }, hl: "has never used" },
          { en: "I saw Tom two days ago.", tr: { ru: "Я видел Тома два дня назад.", uz: "Tomni ikki kun oldin ko‘rdim." }, hl: "two days ago" },
          { en: "Have you had breakfast? — Yes, I had it at seven.", tr: { ru: "Ты завтракал? — Да, в семь.", uz: "Nonushta qildingmi? — Ha, soat yettida qildim." }, hl: "I had it at seven" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "ago", ipa: "/əˈɡəʊ/", pos: "adverb", def: { en: "back from now: two days ago (Past Simple only)", ru: "тому назад: two days ago (только с Past Simple)", uz: "hozirdan oldin: two days ago (faqat Past Simple bilan)" }, tr: { ru: "назад", uz: "oldin" }, ex: "We moved to Tashkent five years ago.", exTr: { ru: "Мы переехали в Ташкент пять лет назад.", uz: "Biz besh yil oldin Toshkentga ko‘chib keldik." } },
          { w: "last", ipa: "/lɑːst/", pos: "adjective", def: { en: "the one before this: last week, last year (no the, no in)", ru: "прошлый: last week, last year (без the и без in)", uz: "o‘tgan: last week, last year (the va in siz)" }, tr: { ru: "прошлый", uz: "o‘tgan" }, ex: "I visited my uncle last month.", exTr: { ru: "Я навестил дядю в прошлом месяце.", uz: "O‘tgan oy amakimnikiga bordim." } },
          { w: "recently", ipa: "/ˈriː.sənt.li/", pos: "adverb", def: { en: "not long ago", ru: "не так давно", uz: "yaqinda, ko‘p o‘tmay" }, tr: { ru: "недавно", uz: "yaqinda" }, ex: "Have you read any good books recently?", exTr: { ru: "Ты читал недавно какие-нибудь хорошие книги?", uz: "Yaqinda yaxshi kitob o‘qidingmi?" } },
          { w: "so far", ipa: "/səʊ ˈfɑː/", pos: "phrase", def: { en: "until now", ru: "до сих пор, пока что", uz: "hozircha, shu paytgacha" }, tr: { ru: "пока что", uz: "hozircha" }, ex: "I've learned forty new words so far.", exTr: { ru: "Пока что я выучил сорок новых слов.", uz: "Hozircha qirqta yangi so‘z o‘rgandim." } },
          { w: "several times", ipa: "/ˈsev.rəl taɪmz/", pos: "phrase", def: { en: "more than two times, but not many", ru: "больше двух раз, но не очень много", uz: "ikkidan ko‘p, lekin unchalik ko‘p emas" }, tr: { ru: "несколько раз", uz: "bir necha marta" }, ex: "I've watched this film several times.", exTr: { ru: "Я смотрел этот фильм несколько раз.", uz: "Bu filmni bir necha marta ko‘rganman." } },
          { w: "lose", ipa: "/luːz/", pos: "verb", def: { en: "not know where something is; lose → lost → lost", ru: "не знать, где вещь; lose → lost → lost", uz: "narsa qayerdaligini bilmay qolmoq; lose → lost → lost" }, tr: { ru: "терять", uz: "yo‘qotmoq" }, ex: "I've lost my glasses again!", exTr: { ru: "Я опять потерял очки!", uz: "Ko‘zoynagimni yana yo‘qotib qo‘ydim!" } },
          { w: "find", ipa: "/faɪnd/", pos: "verb", def: { en: "see something you were looking for; find → found → found", ru: "обнаружить то, что искали; find → found → found", uz: "qidirgan narsani topmoq; find → found → found" }, tr: { ru: "находить", uz: "topmoq" }, ex: "Have you found your passport?", exTr: { ru: "Ты нашёл свой паспорт?", uz: "Pasportingni topdingmi?" } },
          { w: "museum", ipa: "/mjuːˈziː.əm/", pos: "noun", def: { en: "a building where you can see old or interesting things", ru: "здание, где можно увидеть старинные или интересные вещи", uz: "eski yoki qiziqarli narsalar ko‘rsatiladigan bino" }, tr: { ru: "музей", uz: "muzey" }, ex: "We went to the history museum on Sunday.", exTr: { ru: "В воскресенье мы ходили в исторический музей.", uz: "Yakshanba kuni tarix muzeyiga bordik." } },
          { w: "concert", ipa: "/ˈkɒn.sət/", pos: "noun", def: { en: "a show where people play music", ru: "выступление, на котором исполняют музыку", uz: "musiqa ijro etiladigan tomosha" }, tr: { ru: "концерт", uz: "konsert" }, ex: "Have you ever been to a rock concert?", exTr: { ru: "Ты когда-нибудь был на рок-концерте?", uz: "Hech rok konsertida bo‘lganmisan?" } },
          { w: "poem", ipa: "/ˈpəʊ.ɪm/", pos: "noun", def: { en: "a short text written in lines, often with rhyme", ru: "текст, написанный строками, часто в рифму", uz: "satrlarga bo‘lib, ko‘pincha qofiya bilan yozilgan matn" }, tr: { ru: "стихотворение", uz: "she’r" }, ex: "My sister wrote a poem for Mum's birthday.", exTr: { ru: "Моя сестра написала стихотворение на мамин день рождения.", uz: "Singlim oyimning tug‘ilgan kuniga she’r yozdi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Aziz", voice: "m", text: "Sara, have you ever been to a concert in Tashkent?", tr: { ru: "Сара, ты когда-нибудь была на концерте в Ташкенте?", uz: "Sara, Toshkentda hech konsertga borganmisan?" } },
          { who: "Sara", voice: "f", text: "Yes, I have. I've been to two concerts here.", tr: { ru: "Да. Я была здесь на двух концертах.", uz: "Ha, borganman. Bu yerda ikkita konsertda bo‘lganman." } },
          { who: "Aziz", voice: "m", text: "Really? When did you go?", tr: { ru: "Правда? Когда ты ходила?", uz: "Rostdanmi? Qachon borganding?" } },
          { who: "Sara", voice: "f", text: "The first one was in May, and the second one was last Friday.", tr: { ru: "Первый был в мае, а второй — в прошлую пятницу.", uz: "Birinchisi mayda, ikkinchisi o‘tgan juma kuni edi." } },
          { who: "Aziz", voice: "m", text: "Who did you see last Friday?", tr: { ru: "Кого ты слушала в прошлую пятницу?", uz: "O‘tgan juma kimni tomosha qilding?" } },
          { who: "Sara", voice: "f", text: "A jazz band from Moscow. They played for three hours. It was amazing!", tr: { ru: "Джаз-группу из Москвы. Они играли три часа. Было потрясающе!", uz: "Moskvadan kelgan jaz guruhini. Ular uch soat chalishdi. Ajoyib bo‘ldi!" } },
          { who: "Aziz", voice: "m", text: "I've never been to a jazz concert.", tr: { ru: "Я никогда не был на джазовом концерте.", uz: "Men hech qachon jaz konsertida bo‘lmaganman." } },
          { who: "Sara", voice: "f", text: "There's another one next month. Let's go together!", tr: { ru: "В следующем месяце будет ещё один. Пойдём вместе!", uz: "Keyingi oy yana bittasi bo‘ladi. Birga boraylik!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I have seen him yesterday.", right: "I saw him yesterday.",
            why: { en: "yesterday is a finished time → Past Simple. The Present Perfect never goes with yesterday, ago or last….", ru: "yesterday — законченное время → Past Simple. Present Perfect никогда не употребляется с yesterday, ago, last….", uz: "yesterday — tugagan vaqt → Past Simple. Present Perfect hech qachon yesterday, ago, last… bilan ishlatilmaydi." },
          },
          {
            wrong: "When have you arrived?", right: "When did you arrive?",
            why: { en: "A When…? question asks for a finished time, so it is always Past Simple.", ru: "Вопрос When…? спрашивает о законченном времени, поэтому всегда Past Simple.", uz: "When…? savoli tugagan vaqtni so‘raydi, shuning uchun doim Past Simple." },
          },
          {
            wrong: "I have been to Bukhara in 2019.", right: "I went to Bukhara in 2019.",
            why: { en: "in 2019 is a finished time. Say the year → use the Past Simple.", ru: "in 2019 — законченное время. Назвали год → Past Simple.", uz: "in 2019 — tugagan vaqt. Yil aytilsa → Past Simple." },
          },
          {
            wrong: "Have you been to Khiva? — Yes, I have. I have gone there last year.", right: "Have you been to Khiva? — Yes, I have. I went there last year.",
            why: { en: "After the first answer, switch to the Past Simple for the details.", ru: "После первого ответа переходите на Past Simple, чтобы рассказать детали.", uz: "Birinchi javobdan keyin tafsilotlar uchun Past Simple ga o‘ting." },
          },
          {
            wrong: "Alisher Navoi has written many poems.", right: "Alisher Navoi wrote many poems.",
            why: { en: "Navoi lived in the 15th century — his life is finished, so use the Past Simple.", ru: "Навои жил в XV веке — его жизнь закончилась, поэтому Past Simple.", uz: "Navoiy XV asrda yashagan — uning hayoti tugagan, shuning uchun Past Simple." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-pp-vs-past-e1", kind: "mc", instr: CHOOSE,
          prompt: "I ___ Samarkand last year.",
          options: ["visited", "have visited"], answer: 0,
          wrong: { 1: { en: "last year is a finished time — no Present Perfect.", ru: "last year — законченное время, Present Perfect нельзя.", uz: "last year — tugagan vaqt, Present Perfect bo‘lmaydi." } },
          hint: { en: "Look for a time word.", ru: "Найдите слово времени.", uz: "Vaqt so‘zini toping." },
          why: { en: "last year = finished time → Past Simple: I visited Samarkand last year.", ru: "last year — законченное время → Past Simple: I visited Samarkand last year.", uz: "last year — tugagan vaqt → Past Simple: I visited Samarkand last year." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-vs-past-e2", kind: "mc", instr: CHOOSE,
          prompt: "___ you ever ___ to Samarkand?",
          options: ["Have / been", "Did / be", "Did / went"], answer: 0,
          wrong: {
            1: { en: "ever + life experience → Present Perfect, not did.", ru: "ever + жизненный опыт → Present Perfect, а не did.", uz: "ever + hayotiy tajriba → Present Perfect, did emas." },
            2: { en: "After did we never use went — and here we need the Present Perfect.", ru: "После did никогда не ставят went, а здесь вообще нужен Present Perfect.", uz: "did dan keyin went qo‘yilmaydi, bu yerda esa Present Perfect kerak." },
          },
          hint: { en: "ever = in your life, no time.", ru: "ever = за всю жизнь, без времени.", uz: "ever = hayot davomida, vaqtsiz." },
          why: { en: "Have you ever been to Samarkand? — experience, no time → Present Perfect.", ru: "Have you ever been to Samarkand? — опыт, время не названо → Present Perfect.", uz: "Have you ever been to Samarkand? — tajriba, vaqt aytilmagan → Present Perfect." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-vs-past-e3", kind: "multi",
          instr: { en: "Choose all the time words that need the Past Simple.", ru: "Выберите все слова времени, которым нужен Past Simple.", uz: "Past Simple talab qiladigan barcha vaqt so‘zlarini tanlang." },
          prompt: "Which time words go with the Past Simple?",
          options: ["yesterday", "ever", "two years ago", "in 2019", "never", "just"],
          answer: [0, 2, 3],
          hint: { en: "Which ones name a finished time?", ru: "Какие из них называют законченное время?", uz: "Qaysilari tugagan vaqtni bildiradi?" },
          why: { en: "yesterday, two years ago and in 2019 are finished times → Past Simple. ever, never and just go with the Present Perfect.", ru: "yesterday, two years ago и in 2019 — законченное время → Past Simple. ever, never и just — с Present Perfect.", uz: "yesterday, two years ago va in 2019 — tugagan vaqt → Past Simple. ever, never va just Present Perfect bilan keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-vs-past-e4", kind: "match",
          instr: { en: "Match each question with the best answer.", ru: "Соедините каждый вопрос с подходящим ответом.", uz: "Har bir savolni mos javob bilan bog‘lang." },
          pairs: [
            { en: "Have you ever been to London?", m: { en: "Yes, I have. Once.", ru: "Yes, I have. Once. — Да, один раз.", uz: "Yes, I have. Once. — Ha, bir marta." } },
            { en: "When did you go?", m: { en: "Two years ago.", ru: "Two years ago. — Два года назад.", uz: "Two years ago. — Ikki yil oldin." } },
            { en: "Who did you go with?", m: { en: "With my parents.", ru: "With my parents. — С родителями.", uz: "With my parents. — Ota-onam bilan." } },
            { en: "Did you like it?", m: { en: "Yes, I loved it!", ru: "Yes, I loved it! — Да, очень!", uz: "Yes, I loved it! — Ha, juda yoqdi!" } },
          ],
          hint: { en: "When → a time, Who → people.", ru: "When → время, Who → люди.", uz: "When → vaqt, Who → odamlar." },
          why: { en: "The first question is Present Perfect (experience). The follow-ups are Past Simple and ask for details.", ru: "Первый вопрос — в Present Perfect (опыт). Уточняющие — в Past Simple и спрашивают о деталях.", uz: "Birinchi savol Present Perfect da (tajriba). Qo‘shimcha savollar Past Simple da va tafsilotlarni so‘raydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-vs-past-e5", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Have you been to Bukhara? — Yes, I went there two years ___.",
          answer: ["ago"],
          tr: { ru: "Ты был в Бухаре? — Да, я ездил туда два года назад.", uz: "Buxoroda bo‘lganmisan? — Ha, ikki yil oldin borgandim." },
          hint: { en: "two years … = back from now.", ru: "two years … = тому назад.", uz: "two years … = hozirdan oldin." },
          why: { en: "two years ago — ago comes after the period and needs the Past Simple (went).", ru: "two years ago — ago стоит после периода и требует Past Simple (went).", uz: "two years ago — ago davrdan keyin keladi va Past Simple (went) talab qiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-vs-past-e6", kind: "fill", instr: FILL_VERB,
          prompt: "Timur ___ (lose) his keys yesterday.",
          answer: ["lost"],
          tr: { ru: "Тимур вчера потерял ключи.", uz: "Temur kecha kalitlarini yo‘qotdi." },
          hint: { en: "yesterday → Past Simple.", ru: "yesterday → Past Simple.", uz: "yesterday → Past Simple." },
          why: { en: "yesterday is finished, so the Past Simple: lost.", ru: "yesterday — законченное время, поэтому Past Simple: lost.", uz: "yesterday tugagan, shuning uchun Past Simple: lost." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-vs-past-e7", kind: "fill", instr: FILL_VERB,
          prompt: "This winter it ___ (not / snow) in Tashkent yet.",
          answer: ["hasn't snowed", "has not snowed"],
          tr: { ru: "Этой зимой в Ташкенте ещё не было снега.", uz: "Bu qish Toshkentga hali qor yog‘madi." },
          hint: { en: "this winter is not finished, and there is yet.", ru: "this winter ещё не закончилась, и есть yet.", uz: "this winter hali tugamagan, yet ham bor." },
          why: { en: "Unfinished time + yet → Present Perfect: it hasn't snowed yet.", ru: "Незаконченный период + yet → Present Perfect: it hasn't snowed yet.", uz: "Tugamagan davr + yet → Present Perfect: it hasn't snowed yet." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-vs-past-e8", kind: "fill",
          instr: { en: "Write the missing helping verb.", ru: "Впишите пропущенный вспомогательный глагол.", uz: "Tushib qolgan yordamchi fe’lni yozing." },
          prompt: "When ___ you arrive in London?",
          answer: ["did"],
          tr: { ru: "Когда ты приехал в Лондон?", uz: "Londonga qachon kelding?" },
          hint: { en: "When…? → Past Simple.", ru: "When…? → Past Simple.", uz: "When…? → Past Simple." },
          why: { en: "When questions use the Past Simple: When did you arrive?", ru: "Вопросы с When — в Past Simple: When did you arrive?", uz: "When savollari Past Simple da: When did you arrive?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-vs-past-e9", kind: "order", instr: ORDER_Q,
          words: ["When", "did", "you", "go", "to", "Bukhara?"], extra: ["have", "gone"],
          tr: { ru: "Когда ты ездил в Бухару?", uz: "Buxoroga qachon borgansan?" },
          hint: { en: "When + did + you + base verb. Two words are extra.", ru: "When + did + you + начальная форма. Два слова лишние.", uz: "When + did + you + boshlang‘ich shakl. Ikki so‘z ortiqcha." },
          why: { en: "When did you go to Bukhara? — have and gone are extra: When…? needs the Past Simple.", ru: "When did you go to Bukhara? — have и gone лишние: When…? требует Past Simple.", uz: "When did you go to Bukhara? — have va gone ortiqcha: When…? Past Simple talab qiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-vs-past-e10", kind: "order", instr: ORDER_Q,
          words: ["How", "many", "countries", "have", "you", "visited?"], extra: ["did"],
          tr: { ru: "В скольких странах ты побывал?", uz: "Nechta mamlakatda bo‘lgansan?" },
          hint: { en: "Your whole life, no time → Present Perfect. One word is extra.", ru: "Вся жизнь, время не названо → Present Perfect. Одно слово лишнее.", uz: "Butun hayot, vaqt aytilmagan → Present Perfect. Bitta so‘z ortiqcha." },
          why: { en: "How many countries have you visited? — up to now, so Present Perfect; did is extra.", ru: "How many countries have you visited? — до настоящего момента, поэтому Present Perfect; did лишнее.", uz: "How many countries have you visited? — hozirgacha, shuning uchun Present Perfect; did ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-vs-past-e11", kind: "fix", instr: FIX,
          sentence: "I visit Bukhara two years ago.", at: 1, answer: ["visited"],
          hint: { en: "two years ago → which tense?", ru: "two years ago → какое время?", uz: "two years ago → qaysi zamon?" },
          why: { en: "ago = finished time → Past Simple: I visited Bukhara two years ago.", ru: "ago — законченное время → Past Simple: I visited Bukhara two years ago.", uz: "ago — tugagan vaqt → Past Simple: I visited Bukhara two years ago." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-vs-past-e12", kind: "fix", instr: FIX,
          sentence: "When did you arrived in Moscow?", at: 3, answer: ["arrive"],
          hint: { en: "After did, the base form.", ru: "После did — начальная форма.", uz: "did dan keyin boshlang‘ich shakl." },
          why: { en: "did already shows the past, so the verb is the base form: When did you arrive in Moscow?", ru: "did уже показывает прошедшее, поэтому глагол в начальной форме: When did you arrive in Moscow?", uz: "did o‘tgan zamonni ko‘rsatadi, shuning uchun fe’l boshlang‘ich shaklda: When did you arrive in Moscow?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-vs-past-e13", kind: "mc", instr: CHOOSE,
          prompt: "A: Have you ever been to a football match? B: Yes, I have. A: When ___?",
          options: ["did you go", "have you gone", "do you go"], answer: 0,
          wrong: {
            1: { en: "When…? needs the Past Simple.", ru: "When…? требует Past Simple.", uz: "When…? Past Simple talab qiladi." },
            2: { en: "do you go is about habits now, not one past visit.", ru: "do you go — о привычках сейчас, а не об одной поездке в прошлом.", uz: "do you go — hozirgi odatlar haqida, o‘tgan bitta safar haqida emas." },
          },
          hint: { en: "The follow-up question asks for details.", ru: "Уточняющий вопрос спрашивает о деталях.", uz: "Qo‘shimcha savol tafsilotni so‘raydi." },
          why: { en: "After Yes, I have we switch to the Past Simple: When did you go?", ru: "После Yes, I have переходим на Past Simple: When did you go?", uz: "Yes, I have dan keyin Past Simple ga o‘tamiz: When did you go?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-vs-past-e14", kind: "listen", instr: LISTEN,
          say: "I've been to London twice. The first time was in 2018, and the second time was last spring.",
          prompt: "When did the speaker go to London the second time?",
          options: ["In 2018", "Last spring", "Never"], answer: 1,
          wrong: { 0: { en: "2018 was the first time.", ru: "2018 — это первый раз.", uz: "2018 — birinchi marta." } },
          hint: { en: "Listen for “the second time”.", ru: "Слушайте the second time.", uz: "the second time ga quloq soling." },
          why: { en: "The second time was last spring.", ru: "Второй раз был прошлой весной.", uz: "Ikkinchi marta o‘tgan bahorda bo‘lgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-vs-past-e15", kind: "listen", instr: LISTEN,
          say: "Tom has lost his passport. He can't find it anywhere.",
          prompt: "Does Tom have his passport now?",
          options: ["Yes, he found it.", "No, he doesn't.", "He never had one."], answer: 1,
          hint: { en: "has lost = the result is now.", ru: "has lost = результат сейчас.", uz: "has lost = natija hozir." },
          why: { en: "has lost + can't find it = he doesn't have it now.", ru: "has lost + can't find it = сейчас у него паспорта нет.", uz: "has lost + can't find it = hozir pasporti yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-pp-vs-past-e16", kind: "dict", instr: DICT,
          say: "When did you go to Samarkand?",
          answer: ["When did you go to Samarkand?"],
          hint: { en: "Six words. When + did…", ru: "Шесть слов. When + did…", uz: "Olti so‘z. When + did…" },
          why: { en: "When did you go to Samarkand? — a follow-up question in the Past Simple.", ru: "When did you go to Samarkand? — уточняющий вопрос в Past Simple.", uz: "When did you go to Samarkand? — Past Simple dagi qo‘shimcha savol." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "A friend asks about a trip. Read the “You” part aloud. Notice the switch: Present Perfect first, then Past Simple. Then answer again about a real trip.",
          ru: "Друг расспрашивает вас о поездке. Прочитайте вслух реплики «You». Обратите внимание на переход: сначала Present Perfect, потом Past Simple. Затем ответьте ещё раз о реальной поездке.",
          uz: "Do‘stingiz safar haqida so‘rayapti. «You» qismini ovoz chiqarib o‘qing. O‘tishga e’tibor bering: avval Present Perfect, keyin Past Simple. Keyin haqiqiy safaringiz haqida qayta javob bering.",
        },
        lines: [
          { who: "Friend", voice: "f", text: "Have you ever been to Khiva?", tr: { ru: "Ты когда-нибудь был в Хиве?", uz: "Hech Xivada bo‘lganmisan?" } },
          { who: "You", voice: "m", text: "Yes, I have. I've been there once.", tr: { ru: "Да. Я был там один раз.", uz: "Ha, bo‘lganman. U yerda bir marta bo‘lganman." } },
          { who: "Friend", voice: "f", text: "When did you go?", tr: { ru: "Когда ты ездил?", uz: "Qachon borganding?" } },
          { who: "You", voice: "m", text: "I went in October, with my class.", tr: { ru: "В октябре, с классом.", uz: "Oktyabrda, sinfim bilan borgandim." } },
          { who: "Friend", voice: "f", text: "Did you like it?", tr: { ru: "Тебе понравилось?", uz: "Senga yoqdimi?" } },
          { who: "You", voice: "m", text: "Yes, I loved it. We walked around the old city all day.", tr: { ru: "Да, очень. Мы весь день гуляли по старому городу.", uz: "Ha, juda yoqdi. Kun bo‘yi eski shaharni aylandik." } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Write about a place you have been to. Start with the Present Perfect (I've been to…, I've visited it … times), then give the details in the Past Simple: when you went, who with, what you did and what it was like.",
          ru: "Напишите о месте, где вы побывали. Начните с Present Perfect (I've been to…, I've visited it … times), затем расскажите детали в Past Simple: когда ездили, с кем, что делали и какие впечатления.",
          uz: "Siz bo‘lgan joy haqida yozing. Present Perfect bilan boshlang (I've been to…, I've visited it … times), keyin tafsilotlarni Past Simple da yozing: qachon borgansiz, kim bilan, nima qilgansiz va qanday taassurot qoldirgan.",
        },
        tips: [
          { en: "General first (Present Perfect), details after (Past Simple).", ru: "Сначала общее (Present Perfect), потом детали (Past Simple).", uz: "Avval umumiy (Present Perfect), keyin tafsilotlar (Past Simple)." },
          { en: "Every sentence with last…, ago, in + year → Past Simple.", ru: "Каждое предложение с last…, ago, in + год → Past Simple.", uz: "last…, ago, in + yil bor har bir gap → Past Simple." },
        ],
        model: "I've been to Samarkand three times, and I've seen almost all the famous places there. The last time I went was two years ago, with my uncle and my cousins. We travelled by the fast train, and the journey took only two hours. On the first day we visited the Registan and took a lot of photos. In the evening we ate plov at a small café. It was a wonderful trip, and I want to go again.",
        modelTr: {
          ru: "Я был в Самарканде три раза и видел там почти все знаменитые места. Последний раз я ездил туда два года назад с дядей и двоюродными братьями. Мы ехали на скоростном поезде, и дорога заняла всего два часа. В первый день мы посетили Регистан и сделали много фотографий. Вечером мы ели плов в маленьком кафе. Это была чудесная поездка, и я хочу поехать снова.",
          uz: "Men Samarqandda uch marta bo‘lganman va u yerdagi deyarli barcha mashhur joylarni ko‘rganman. Oxirgi marta ikki yil oldin amakim va amakivachchalarim bilan borgandim. Tezyurar poyezdda bordik, yo‘l bor-yo‘g‘i ikki soat davom etdi. Birinchi kuni Registonga bordik va ko‘p suratga tushdik. Kechqurun kichik kafeda palov yedik. Bu ajoyib safar bo‘ldi, yana borishni xohlayman.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-pp-vs-past-q1", kind: "mc", instr: CHOOSE,
        prompt: "We ___ to the cinema last night.",
        options: ["have gone", "went", "have been"], answer: 1,
        hint: { en: "last night = finished.", ru: "last night — законченное время.", uz: "last night — tugagan vaqt." },
        why: { en: "last night → Past Simple: We went to the cinema last night.", ru: "last night → Past Simple: We went to the cinema last night.", uz: "last night → Past Simple: We went to the cinema last night." },
      },
      {
        id: "a2-pp-vs-past-q2", kind: "mc", instr: CHOOSE,
        prompt: "I ___ this book three times. I love it!",
        options: ["have read", "has read", "read yesterday"], answer: 0,
        hint: { en: "Experience, no time given.", ru: "Опыт, время не названо.", uz: "Tajriba, vaqt aytilmagan." },
        why: { en: "Three times in my life, no time → Present Perfect: I have read this book three times.", ru: "Три раза за жизнь, время не названо → Present Perfect: I have read this book three times.", uz: "Hayotda uch marta, vaqt aytilmagan → Present Perfect: I have read this book three times." },
      },
      {
        id: "a2-pp-vs-past-q3", kind: "fill", instr: FILL_VERB,
        prompt: "Have you seen Aziz today? — Yes, I ___ (see) him an hour ago.",
        answer: ["saw"],
        tr: { ru: "Ты видел Азиза сегодня? — Да, я видел его час назад.", uz: "Bugun Azizni ko‘rdingmi? — Ha, uni bir soat oldin ko‘rdim." },
        hint: { en: "an hour ago → ?", ru: "an hour ago → ?", uz: "an hour ago → ?" },
        why: { en: "ago → Past Simple: I saw him an hour ago.", ru: "ago → Past Simple: I saw him an hour ago.", uz: "ago → Past Simple: I saw him an hour ago." },
      },
      {
        id: "a2-pp-vs-past-q4", kind: "order", instr: ORDER_Q,
        words: ["Where", "did", "you", "stay?"], extra: ["have"],
        tr: { ru: "Где ты останавливался?", uz: "Qayerda turding?" },
        hint: { en: "A follow-up question about one trip.", ru: "Уточняющий вопрос об одной поездке.", uz: "Bitta safar haqida qo‘shimcha savol." },
        why: { en: "Details of a past trip → Past Simple: Where did you stay?", ru: "Детали прошлой поездки → Past Simple: Where did you stay?", uz: "O‘tgan safar tafsilotlari → Past Simple: Where did you stay?" },
      },
      {
        id: "a2-pp-vs-past-q5", kind: "fix", instr: FIX,
        sentence: "When did you started learning English?", at: 3, answer: ["start"],
        hint: { en: "After did, the base form.", ru: "После did — начальная форма.", uz: "did dan keyin boshlang‘ich shakl." },
        why: { en: "When…? questions use the Past Simple: When did you start learning English?", ru: "Вопросы с When…? — в Past Simple: When did you start learning English?", uz: "When…? savollari Past Simple da: When did you start learning English?" },
      },
    ],
  },
  {
    id: "a2-been-speak", level: "a2", unit: "a2-u4", title: "Speaking: Have you ever…?",
    mins: 15, skills: ["speaking", "listening", "grammar"],
    goal: {
      en: "You will be able to ask people about their experiences, answer naturally (Yes, once. / No, never.), keep the conversation going with follow-up questions and react with Really? / Me too! / Me neither.",
      ru: "Вы сможете расспрашивать людей об их опыте, естественно отвечать (Yes, once. / No, never.), поддерживать разговор уточняющими вопросами и реагировать: Really? / Me too! / Me neither.",
      uz: "Siz odamlardan tajribalari haqida so‘ray olasiz, tabiiy javob bera olasiz (Yes, once. / No, never.), qo‘shimcha savollar bilan suhbatni davom ettira olasiz va Really? / Me too! / Me neither. bilan munosabat bildira olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Asking and answering", ru: "Спрашиваем и отвечаем", uz: "So‘rash va javob berish" },
        body: {
          en: "To start, ask Have you ever + V3? A one-word answer (Yes. / No.) sounds unfriendly, so give a short answer and one detail. You can say how many times (once, twice, a few times, many times) or add Not yet, but I'd like to. In the game “Find someone who…” you walk around and ask everyone the same question until someone says yes — then you ask more.",
          ru: "Начните с вопроса Have you ever + V3? Ответ одним словом (Yes. / No.) звучит недружелюбно, поэтому дайте краткий ответ и одну деталь. Можно сказать, сколько раз (once — один раз, twice — дважды, a few times — несколько раз, many times — много раз), или ответить Not yet, but I'd like to — ещё нет, но хотел бы. В игре «Найди того, кто…» (Find someone who…) вы задаёте всем один и тот же вопрос, пока кто-то не ответит «да», — и тогда расспрашиваете подробнее.",
          uz: "Have you ever + V3? savoli bilan boshlang. Bir so‘zli javob (Yes. / No.) sovuq eshitiladi, shuning uchun qisqa javob va bitta tafsilot bering. Necha marta ekanini aytish mumkin (once — bir marta, twice — ikki marta, a few times — bir necha marta, many times — ko‘p marta) yoki Not yet, but I'd like to — hali yo‘q, lekin xohlardim, deb javob bering. “Find someone who…” (… qilgan odamni top) o‘yinida hammaga bir xil savol berasiz, kimdir “ha” demaguncha — keyin batafsil so‘raysiz.",
        },
        rules: [
          { en: "Yes: Yes, I have. · Yes, once. · Yes, a few times. · Yes, many times!", ru: "Да: Yes, I have. · Yes, once. · Yes, a few times. · Yes, many times!", uz: "Ha: Yes, I have. · Yes, once. · Yes, a few times. · Yes, many times!" },
          { en: "No: No, I haven't. · No, never. · Not yet, but I'd like to.", ru: "Нет: No, I haven't. · No, never. · Not yet, but I'd like to.", uz: "Yo‘q: No, I haven't. · No, never. · Not yet, but I'd like to." },
          { en: "Answer, then ask back: No, never. Have you? / What about you?", ru: "Ответьте и спросите в ответ: No, never. Have you? / What about you?", uz: "Javob bering va qaytarib so‘rang: No, never. Have you? / What about you?" },
        ],
        pattern: "Have you ever + V3? → Yes, once. / No, never. → Have you?",
      },
      {
        t: "explain",
        head: { en: "Follow-up questions and reactions", ru: "Уточняющие вопросы и реакции", uz: "Qo‘shimcha savollar va munosabat" },
        body: {
          en: "When someone says yes, show interest. React first (Really? Wow! Lucky you!), then ask a follow-up question in the Past Simple: When did you…? Where did you…? Who were you with? Did you enjoy it? To ask for a description say What was it like? (NOT How was it like?). Agree with Me too! after a positive sentence and Me neither. after a negative one.",
          ru: "Когда собеседник отвечает «да», проявите интерес. Сначала реакция (Really? — Правда? Wow! — Ого! Lucky you! — Везёт тебе!), затем уточняющий вопрос в Past Simple: When did you…? Where did you…? Who were you with? Did you enjoy it? Чтобы попросить описание, скажите What was it like? — «Ну и как это было?» (НЕ How was it like? — это калька с русского). Соглашайтесь с Me too! после утверждения и Me neither. после отрицания («Я тоже не…»).",
          uz: "Suhbatdosh “ha” desa, qiziqish bildiring. Avval munosabat (Really? — Rostdanmi? Wow! — Voy! Lucky you! — Omading bor ekan!), keyin Past Simple da qo‘shimcha savol: When did you…? Where did you…? Who were you with? Did you enjoy it? Tavsif so‘rash uchun What was it like? deng — “Qanaqa edi?” (How was it like? — XATO). Bo‘lishli gapga Me too! (Men ham!), inkor gapga Me neither. (Men ham yo‘q.) bilan qo‘shiling.",
        },
        rules: [
          { en: "React: Really? · Wow! · Lucky you! · That sounds great! · Oh no!", ru: "Реакция: Really? · Wow! · Lucky you! · That sounds great! · Oh no!", uz: "Munosabat: Really? · Wow! · Lucky you! · That sounds great! · Oh no!" },
          { en: "Follow up (Past Simple): When did you go? · Who were you with? · Did you enjoy it? · What was it like?", ru: "Уточнение (Past Simple): When did you go? · Who were you with? · Did you enjoy it? · What was it like?", uz: "Qo‘shimcha savol (Past Simple): When did you go? · Who were you with? · Did you enjoy it? · What was it like?" },
          { en: "I've tried it. — Me too! · I've never tried it. — Me neither.", ru: "I've tried it. — Me too! (Я тоже!) · I've never tried it. — Me neither. (Я тоже нет.)", uz: "I've tried it. — Me too! (Men ham!) · I've never tried it. — Me neither. (Men ham yo‘q.)" },
        ],
        pattern: "Have you ever…? → Yes! → Really? + When / Where / Who … did…? → What was it like?",
      },
      {
        t: "explain",
        head: { en: "Sound natural: weak forms", ru: "Звучите естественно: слабые формы", uz: "Tabiiy eshitilish: kuchsiz shakllar" },
        body: {
          en: "In fast speech have in questions is weak: Have you ever… sounds like /həv juː ˈevə/. In statements we use short forms: I've, she's, we've, haven't. Stress the important words: Have you EVER RIDDEN a CAMEL? In the short answer have is strong: Yes, I HAVE.",
          ru: "В быстрой речи have в вопросе произносится слабо: Have you ever… звучит как /həv juː ˈevə/. В утверждениях используются сокращения: I've, she's, we've, haven't. Ударение падает на важные слова: Have you EVER RIDDEN a CAMEL? В кратком ответе have звучит полностью и с ударением: Yes, I HAVE.",
          uz: "Tez nutqda savoldagi have kuchsiz talaffuz qilinadi: Have you ever… /həv juː ˈevə/ kabi eshitiladi. Darak gaplarda qisqa shakllar ishlatiladi: I've, she's, we've, haven't. Urg‘u muhim so‘zlarga tushadi: Have you EVER RIDDEN a CAMEL? Qisqa javobda have to‘liq va urg‘u bilan aytiladi: Yes, I HAVE.",
        },
        rules: [
          { en: "Question: weak have /həv/. Short answer: strong have /hæv/.", ru: "Вопрос: слабое have /həv/. Краткий ответ: сильное have /hæv/.", uz: "Savol: kuchsiz have /həv/. Qisqa javob: kuchli have /hæv/." },
          { en: "Never use the short form at the end: Yes, I have. (NOT Yes, I've.)", ru: "В конце предложения сокращение нельзя: Yes, I have. (НЕ Yes, I've.)", uz: "Gap oxirida qisqa shakl ishlatilmaydi: Yes, I have. (Yes, I've — XATO.)" },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "Have you ever been on TV?", tr: { ru: "Тебя когда-нибудь показывали по телевизору?", uz: "Hech televizorga chiqqanmisan?" }, hl: "Have you ever been" },
          { en: "Yes, once. It was a children's quiz show.", tr: { ru: "Да, один раз. Это была детская викторина.", uz: "Ha, bir marta. Bolalar viktorinasi edi." }, hl: "Yes, once." },
          { en: "No, never. Have you?", tr: { ru: "Нет, никогда. А ты?", uz: "Yo‘q, hech qachon. Sen-chi?" }, hl: "Have you?" },
          { en: "Not yet, but I'd like to.", tr: { ru: "Ещё нет, но хотел бы.", uz: "Hali yo‘q, lekin xohlardim." }, hl: "Not yet" },
          {
            en: "Really? What was it like?", tr: { ru: "Правда? Ну и как это было?", uz: "Rostdanmi? Qanaqa edi?" }, hl: "What was it like?",
            note: { en: "What was it like? = Describe it, please. Not How was it like?", ru: "What was it like? = Опиши, пожалуйста. Не How was it like?", uz: "What was it like? = Tasvirlab ber. How was it like? emas." },
          },
          { en: "Who were you with?", tr: { ru: "С кем ты был?", uz: "Kim bilan eding?" }, hl: "Who were you with?" },
          { en: "Did you enjoy it?", tr: { ru: "Тебе понравилось?", uz: "Senga yoqdimi?" }, hl: "Did you enjoy it?" },
          { en: "You've met Messi? Lucky you!", tr: { ru: "Ты встречал Месси? Везёт тебе!", uz: "Messi bilan uchrashganmisan? Omading bor ekan!" }, hl: "Lucky you!" },
          {
            en: "I've never tried skiing. — Me neither.", tr: { ru: "Я никогда не катался на лыжах. — Я тоже.", uz: "Men hech qachon chang‘i uchmaganman. — Men ham." }, hl: "Me neither.",
            note: { en: "After a negative sentence: Me neither (NOT Me too).", ru: "После отрицания: Me neither (НЕ Me too). По-русски тоже «Я тоже», но по-английски — разные фразы.", uz: "Inkor gapdan keyin: Me neither (Me too emas). O‘zbekcha ikkalasi ham “Men ham”, lekin inglizchada farqli." },
          },
          { en: "I've been to Istanbul. — Me too!", tr: { ru: "Я был в Стамбуле. — Я тоже!", uz: "Men Istanbulda bo‘lganman. — Men ham!" }, hl: "Me too!" },
          { en: "How many times have you done it?", tr: { ru: "Сколько раз ты это делал?", uz: "Buni necha marta qilgansan?" }, hl: "How many times" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "Me too.", ipa: "/miː ˈtuː/", pos: "phrase", def: { en: "I agree; the same is true for me (after a positive sentence)", ru: "со мной так же (после утвердительного предложения)", uz: "menda ham shunday (bo‘lishli gapdan keyin)" }, tr: { ru: "Я тоже.", uz: "Men ham." }, ex: "I've been to Khiva. — Me too!", exTr: { ru: "Я был в Хиве. — Я тоже!", uz: "Men Xivada bo‘lganman. — Men ham!" } },
          { w: "Me neither.", ipa: "/miː ˈnaɪ.ðə/", pos: "phrase", def: { en: "the same is true for me (after a negative sentence)", ru: "со мной так же (после отрицания)", uz: "menda ham shunday (inkor gapdan keyin)" }, tr: { ru: "Я тоже нет.", uz: "Men ham yo‘q." }, ex: "I've never seen a whale. — Me neither.", exTr: { ru: "Я никогда не видел кита. — Я тоже.", uz: "Men hech qachon kit ko‘rmaganman. — Men ham." } },
          { w: "Lucky you!", ipa: "/ˈlʌk.i juː/", pos: "phrase", def: { en: "you are lucky; I'd like that too", ru: "тебе повезло; я бы тоже хотел", uz: "omading bor; men ham xohlardim" }, tr: { ru: "Везёт тебе!", uz: "Omading bor ekan!" }, ex: "You've been to Japan? Lucky you!", exTr: { ru: "Ты был в Японии? Везёт тебе!", uz: "Yaponiyada bo‘lganmisan? Omading bor ekan!" } },
          { w: "What was it like?", ipa: "/ˌwɒt wəz ɪt ˈlaɪk/", pos: "phrase", def: { en: "please describe it", ru: "опиши, каким это было", uz: "qanday bo‘lganini tasvirlab ber" }, tr: { ru: "Ну и как это было?", uz: "Qanaqa edi?" }, ex: "You flew in a balloon? What was it like?", exTr: { ru: "Ты летал на воздушном шаре? И как это было?", uz: "Havo sharida uchdingmi? Qanaqa edi?" } },
          { w: "a few times", ipa: "/ə fjuː ˈtaɪmz/", pos: "phrase", def: { en: "three or four times, not many", ru: "три-четыре раза, не много", uz: "uch-to‘rt marta, ko‘p emas" }, tr: { ru: "несколько раз", uz: "bir necha marta" }, ex: "I've been to that café a few times.", exTr: { ru: "Я был в этом кафе несколько раз.", uz: "U kafeda bir necha marta bo‘lganman." } },
          { w: "won", ipa: "/wʌn/", pos: "verb (V2/V3 of win)", def: { en: "past and past participle of win", ru: "2-я и 3-я форма глагола win", uz: "win fe’lining 2- va 3-shakli" }, tr: { ru: "выиграл", uz: "yutgan" }, ex: "Have you ever won a competition?", exTr: { ru: "Ты когда-нибудь побеждал в соревновании?", uz: "Hech musobaqada g‘olib bo‘lganmisan?" } },
          { w: "prize", ipa: "/praɪz/", pos: "noun", def: { en: "something you get when you win", ru: "то, что получают за победу", uz: "g‘alaba uchun beriladigan narsa" }, tr: { ru: "приз", uz: "sovrin" }, ex: "She has won first prize twice.", exTr: { ru: "Она дважды получала первый приз.", uz: "U ikki marta birinchi sovrinni yutgan." } },
          { w: "sung", ipa: "/sʌŋ/", pos: "verb (V3 of sing)", def: { en: "past participle of sing (sing → sang → sung)", ru: "3-я форма sing (sing → sang → sung)", uz: "sing ning 3-shakli (sing → sang → sung)" }, tr: { ru: "пел", uz: "kuylagan" }, ex: "Have you ever sung karaoke?", exTr: { ru: "Ты когда-нибудь пел караоке?", uz: "Hech karaoke kuylaganmisan?" } },
          { w: "stage", ipa: "/steɪdʒ/", pos: "noun", def: { en: "the high place where people perform in a theatre or concert", ru: "возвышение, где выступают в театре или на концерте", uz: "teatr yoki konsertda chiqish qilinadigan baland joy" }, tr: { ru: "сцена", uz: "sahna" }, ex: "I was nervous on the stage.", exTr: { ru: "Я волновался на сцене.", uz: "Sahnada hayajonlandim." } },
          { w: "broken", ipa: "/ˈbrəʊ.kən/", pos: "verb (V3 of break)", def: { en: "past participle of break (break → broke → broken)", ru: "3-я форма break (break → broke → broken)", uz: "break ning 3-shakli (break → broke → broken)" }, tr: { ru: "сломал", uz: "sindirgan" }, ex: "Have you ever broken your arm?", exTr: { ru: "Ты когда-нибудь ломал руку?", uz: "Hech qo‘lingni sindirganmisan?" } },
          { w: "climb", ipa: "/klaɪm/", pos: "verb", def: { en: "go up a mountain, a tree or stairs", ru: "подниматься на гору, дерево, по лестнице", uz: "tog‘ga, daraxtga yoki zinaga chiqmoq" }, tr: { ru: "взбираться", uz: "chiqmoq, tirmashmoq" }, ex: "We've climbed Big Chimgan twice.", exTr: { ru: "Мы дважды поднимались на Большой Чимган.", uz: "Biz Katta Chimyonga ikki marta chiqqanmiz." } },
          { w: "nervous", ipa: "/ˈnɜː.vəs/", pos: "adjective", def: { en: "a little afraid before something important", ru: "немного боящийся перед чем-то важным", uz: "muhim ish oldidan biroz qo‘rqayotgan" }, tr: { ru: "взволнованный, нервный", uz: "hayajonlangan" }, ex: "I was very nervous before the exam.", exTr: { ru: "Я очень волновался перед экзаменом.", uz: "Imtihon oldidan juda hayajonlandim." } },
        ],
      },
      {
        t: "listen", title: "A school radio interview",
        intro: {
          en: "Anna works for the school radio. She interviews Timur about his experiences. Listen for the short answers and the follow-up questions. Answer the questions before you read the transcript.",
          ru: "Анна работает на школьном радио. Она берёт интервью у Тимура о его опыте. Обратите внимание на краткие ответы и уточняющие вопросы. Ответьте на вопросы, прежде чем читать текст.",
          uz: "Anna maktab radiosida ishlaydi. U Temurdan tajribalari haqida intervyu oladi. Qisqa javoblar va qo‘shimcha savollarga e’tibor bering. Matnni o‘qishdan oldin savollarga javob bering.",
        },
        lines: [
          { who: "Anna", voice: "f", text: "Timur, have you ever won a prize?", tr: { ru: "Тимур, ты когда-нибудь получал приз?", uz: "Temur, hech sovrin yutganmisan?" } },
          { who: "Timur", voice: "m", text: "Yes, I have. I won a chess competition at school.", tr: { ru: "Да. Я выиграл шахматный турнир в школе.", uz: "Ha, yutganman. Maktabda shaxmat musobaqasida g‘olib bo‘ldim." } },
          { who: "Anna", voice: "f", text: "Really? When did you win it?", tr: { ru: "Правда? Когда ты его выиграл?", uz: "Rostdanmi? Qachon yutding?" } },
          { who: "Timur", voice: "m", text: "Two years ago, when I was fifteen.", tr: { ru: "Два года назад, когда мне было пятнадцать.", uz: "Ikki yil oldin, o‘n besh yoshligimda." } },
          { who: "Anna", voice: "f", text: "Lucky you! What was the prize?", tr: { ru: "Везёт тебе! А какой был приз?", uz: "Omading bor ekan! Sovrin nima edi?" } },
          { who: "Timur", voice: "m", text: "A big book about chess and a medal.", tr: { ru: "Большая книга о шахматах и медаль.", uz: "Shaxmat haqida katta kitob va medal." } },
          { who: "Anna", voice: "f", text: "Have you ever sung on a stage?", tr: { ru: "А ты когда-нибудь пел на сцене?", uz: "Hech sahnada qo‘shiq aytganmisan?" } },
          { who: "Timur", voice: "m", text: "No, never! I'm a terrible singer. Have you?", tr: { ru: "Нет, никогда! Я ужасно пою. А ты?", uz: "Yo‘q, hech qachon! Men juda yomon kuylayman. Sen-chi?" } },
          { who: "Anna", voice: "f", text: "Yes, once, at my sister's wedding. I was very nervous!", tr: { ru: "Да, один раз, на свадьбе сестры. Я очень волновалась!", uz: "Ha, bir marta, opamning to‘yida. Juda hayajonlangandim!" } },
          { who: "Timur", voice: "m", text: "What about mountains? Have you ever climbed Big Chimgan?", tr: { ru: "А горы? Ты когда-нибудь поднималась на Большой Чимган?", uz: "Tog‘lar-chi? Hech Katta Chimyonga chiqqanmisan?" } },
          { who: "Anna", voice: "f", text: "Not yet, but I'd like to. Maybe next summer.", tr: { ru: "Ещё нет, но хотела бы. Может быть, следующим летом.", uz: "Hali yo‘q, lekin xohlardim. Balki kelasi yoz." } },
          { who: "Timur", voice: "m", text: "Me too! I've never been to the top.", tr: { ru: "Я тоже! Я никогда не был на вершине.", uz: "Men ham! Hech qachon cho‘qqisiga chiqmaganman." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Have you ever been to Samarkand? — Yes, I was.", right: "Have you ever been to Samarkand? — Yes, I have.",
            why: { en: "The short answer repeats the helping verb of the question: Have you…? → Yes, I have.", ru: "Краткий ответ повторяет вспомогательный глагол вопроса: Have you…? → Yes, I have.", uz: "Qisqa javob savoldagi yordamchi fe’lni takrorlaydi: Have you…? → Yes, I have." },
          },
          {
            wrong: "I've never eaten sushi. — Me too.", right: "I've never eaten sushi. — Me neither.",
            why: { en: "After a negative sentence use Me neither. In Russian and Uzbek it's the same phrase («Я тоже» / “Men ham”), in English it isn't.", ru: "После отрицания — Me neither. По-русски в обоих случаях «Я тоже», а по-английски нет.", uz: "Inkor gapdan keyin Me neither. O‘zbekchada ikkalasi ham “Men ham”, inglizchada esa yo‘q." },
          },
          {
            wrong: "How was it like?", right: "What was it like?",
            why: { en: "Russian «Как это было?» makes people say How… like. In English it's What… like? or How was it? (without like).", ru: "Из-за «Как это было?» хочется сказать How… like. По-английски: What was it like? или How was it? (без like).", uz: "“Qanday bo‘ldi?” dan How… like deyishga moyillik bor. Inglizchada: What was it like? yoki How was it? (like siz)." },
          },
          {
            wrong: "When have you been there?", right: "When did you go there?",
            why: { en: "Follow-up questions about time are in the Past Simple.", ru: "Уточняющие вопросы о времени — в Past Simple.", uz: "Vaqt haqidagi qo‘shimcha savollar Past Simple da bo‘ladi." },
          },
          {
            wrong: "Yes, I've.", right: "Yes, I have.",
            why: { en: "Don't use the short form at the end of a short answer.", ru: "В конце краткого ответа сокращение не используется.", uz: "Qisqa javob oxirida qisqartma ishlatilmaydi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-been-speak-e1", kind: "listen", instr: LISTEN,
          say: "Have you ever won a prize? Yes, I have. I won a chess competition at school.",
          prompt: "What did Timur win?",
          options: ["A chess competition", "A singing competition", "A football match"], answer: 0,
          hint: { en: "Listen for the game.", ru: "Слушайте название игры.", uz: "O‘yin nomiga quloq soling." },
          why: { en: "I won a chess competition at school.", ru: "I won a chess competition at school. — Он выиграл шахматный турнир.", uz: "I won a chess competition at school. — U shaxmat musobaqasida g‘olib bo‘lgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-been-speak-e2", kind: "listen", instr: LISTEN,
          say: "When did you win it? Two years ago, when I was fifteen.",
          prompt: "How old is Timur now?",
          options: ["Fifteen", "Seventeen", "Thirteen"], answer: 1,
          wrong: { 0: { en: "He was fifteen two years ago. Add two years.", ru: "Пятнадцать ему было два года назад. Прибавьте два года.", uz: "O‘n besh yoshda ikki yil oldin bo‘lgan. Ikki yil qo‘shing." } },
          hint: { en: "fifteen + two years.", ru: "пятнадцать + два года.", uz: "o‘n besh + ikki yil." },
          why: { en: "Two years ago he was fifteen, so now he is seventeen.", ru: "Два года назад ему было пятнадцать, значит, сейчас семнадцать.", uz: "Ikki yil oldin u o‘n beshda edi, demak hozir o‘n yettida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-been-speak-e3", kind: "listen", instr: LISTEN,
          say: "Yes, once, at my sister's wedding. I was very nervous!",
          prompt: "How did Anna feel when she sang?",
          options: ["Bored", "Nervous", "Angry"], answer: 1,
          hint: { en: "Listen to the last sentence.", ru: "Послушайте последнее предложение.", uz: "Oxirgi gapni tinglang." },
          why: { en: "I was very nervous — a little afraid.", ru: "I was very nervous — она очень волновалась.", uz: "I was very nervous — u juda hayajonlangan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-been-speak-e4", kind: "listen", instr: LISTEN,
          say: "Have you ever climbed Big Chimgan? Not yet, but I'd like to. Maybe next summer.",
          prompt: "Has Anna climbed Big Chimgan?",
          options: ["Yes, last summer.", "No, but she wants to.", "Yes, many times."], answer: 1,
          hint: { en: "Not yet = ?", ru: "Not yet = ?", uz: "Not yet = ?" },
          why: { en: "Not yet, but I'd like to = no, but she wants to.", ru: "Not yet, but I'd like to = ещё нет, но хочет.", uz: "Not yet, but I'd like to = hali yo‘q, lekin xohlaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-been-speak-e5", kind: "mc", instr: CHOOSE,
          prompt: "Have you ever ridden a horse? — ___",
          options: ["Yes, I did.", "Yes, once.", "Yes, I ridden."], answer: 1,
          wrong: {
            0: { en: "The question has have, not did.", ru: "В вопросе have, а не did.", uz: "Savolda did emas, have bor." },
            2: { en: "A participle can't stand alone without have.", ru: "Причастие не может стоять без have.", uz: "Uchinchi shakl have siz turolmaydi." },
          },
          hint: { en: "A short, natural answer with a number of times.", ru: "Краткий естественный ответ с количеством раз.", uz: "Necha marta ekanini aytuvchi qisqa, tabiiy javob." },
          why: { en: "Yes, once. — a short and natural answer.", ru: "Yes, once. — краткий и естественный ответ.", uz: "Yes, once. — qisqa va tabiiy javob." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-been-speak-e6", kind: "mc", instr: CHOOSE,
          prompt: "A: I've never eaten snails. B: ___ I don't want to try them!",
          options: ["Me neither.", "Me too.", "Lucky you!"], answer: 0,
          wrong: {
            1: { en: "A's sentence is negative (never), so Me too doesn't fit.", ru: "Фраза A отрицательная (never), поэтому Me too не подходит.", uz: "A ning gapi inkor (never), shuning uchun Me too mos emas." },
            2: { en: "Lucky you! is for good experiences.", ru: "Lucky you! — для приятного опыта.", uz: "Lucky you! yoqimli tajribalar uchun." },
          },
          hint: { en: "never = negative.", ru: "never = отрицание.", uz: "never = inkor." },
          why: { en: "Agree with a negative sentence: Me neither.", ru: "Согласие с отрицанием: Me neither.", uz: "Inkor gapga qo‘shilish: Me neither." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-been-speak-e7", kind: "match",
          instr: { en: "Match the follow-up question with what it asks about.", ru: "Соедините уточняющий вопрос с тем, о чём он спрашивает.", uz: "Qo‘shimcha savolni u nimani so‘rashi bilan moslang." },
          pairs: [
            { en: "When did you go?", m: { en: "the time", ru: "время", uz: "vaqt" } },
            { en: "Who were you with?", m: { en: "the people", ru: "люди", uz: "odamlar" } },
            { en: "What was it like?", m: { en: "a description", ru: "описание", uz: "tavsif" } },
            { en: "Did you enjoy it?", m: { en: "feelings", ru: "чувства", uz: "his-tuyg‘ular" } },
            { en: "Where did you stay?", m: { en: "the place", ru: "место", uz: "joy" } },
          ],
          hint: { en: "Look at the question word.", ru: "Посмотрите на вопросительное слово.", uz: "So‘roq so‘ziga qarang." },
          why: { en: "When → time · Who → people · What was it like → description · Did you enjoy → feelings · Where → place.", ru: "When → время · Who → люди · What was it like → описание · Did you enjoy → чувства · Where → место.", uz: "When → vaqt · Who → odamlar · What was it like → tavsif · Did you enjoy → his-tuyg‘ular · Where → joy." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-been-speak-e8", kind: "fill",
          instr: { en: "Complete the answer.", ru: "Дополните ответ.", uz: "Javobni to‘ldiring." },
          prompt: "Have you ever been to India? — No, ___. But I'd like to go one day.",
          answer: ["never", "I haven't", "I have not"],
          tr: { ru: "Ты когда-нибудь был в Индии? — Нет, никогда. Но я хотел бы когда-нибудь поехать.", uz: "Hech Hindistonda bo‘lganmisan? — Yo‘q, hech qachon. Lekin bir kun borishni xohlardim." },
          hint: { en: "No, n…  (or No, I …)", ru: "No, n… (или No, I …)", uz: "No, n… (yoki No, I …)" },
          why: { en: "No, never. or No, I haven't. Both are good short answers.", ru: "No, never. или No, I haven't. — оба кратких ответа правильные.", uz: "No, never. yoki No, I haven't. — ikkalasi ham to‘g‘ri qisqa javob." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-been-speak-e9", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "What ___ it like? — It was amazing!",
          answer: ["was"],
          tr: { ru: "Ну и как это было? — Потрясающе!", uz: "Qanaqa edi? — Ajoyib edi!" },
          hint: { en: "The answer says It was…", ru: "В ответе It was…", uz: "Javobda It was… bor." },
          why: { en: "What was it like? — asks for a description of a past experience.", ru: "What was it like? — просит описать прошлый опыт.", uz: "What was it like? — o‘tgan tajribani tasvirlashni so‘raydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-been-speak-e10", kind: "order", instr: ORDER_Q,
          words: ["Who", "did", "you", "go", "with?"],
          tr: { ru: "С кем ты ездил?", uz: "Kim bilan borgansan?" },
          hint: { en: "Who + did + you + verb + with?", ru: "Who + did + you + глагол + with?", uz: "Who + did + you + fe’l + with?" },
          why: { en: "Who did you go with? — with goes at the end in English.", ru: "Who did you go with? — в английском with стоит в конце.", uz: "Who did you go with? — inglizchada with oxirida turadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-been-speak-e11", kind: "order", instr: ORDER_Q,
          words: ["How", "many", "times", "have", "you", "been", "there?"],
          tr: { ru: "Сколько раз ты там был?", uz: "U yerda necha marta bo‘lgansan?" },
          hint: { en: "How many times + have + you + V3…", ru: "How many times + have + you + V3…", uz: "How many times + have + you + V3…" },
          why: { en: "How many times have you been there? — up to now → Present Perfect.", ru: "How many times have you been there? — до настоящего момента → Present Perfect.", uz: "How many times have you been there? — hozirgacha → Present Perfect." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-been-speak-e12", kind: "fix", instr: FIX,
          sentence: "Have you ever sang on a stage?", at: 3, answer: ["sung"],
          hint: { en: "sing → sang → ?", ru: "sing → sang → ?", uz: "sing → sang → ?" },
          why: { en: "After have we need V3: sing → sang → sung.", ru: "После have нужна V3: sing → sang → sung.", uz: "have dan keyin V3 kerak: sing → sang → sung." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-been-speak-e13", kind: "fix", instr: FIX,
          sentence: "Yes, I have. I go there last summer.", at: 4, answer: ["went"],
          hint: { en: "last summer → ?", ru: "last summer → ?", uz: "last summer → ?" },
          why: { en: "The detail has a finished time, so the Past Simple: I went there last summer.", ru: "В уточнении есть законченное время, поэтому Past Simple: I went there last summer.", uz: "Tafsilotda tugagan vaqt bor, shuning uchun Past Simple: I went there last summer." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-been-speak-e14", kind: "multi",
          instr: { en: "Choose all the good answers.", ru: "Выберите все подходящие ответы.", uz: "Barcha mos javoblarni tanlang." },
          prompt: "Have you ever been abroad?",
          options: ["Yes, twice.", "Yes, I was.", "No, never.", "No, I didn't.", "No, I haven't.", "Not yet, but I'd like to."],
          answer: [0, 2, 4, 5],
          hint: { en: "The question has have — not was or did.", ru: "В вопросе have — не was и не did.", uz: "Savolda have bor — was ham, did ham emas." },
          why: { en: "Yes, twice. / No, never. / No, I haven't. / Not yet, but I'd like to. are all good. Yes, I was and No, I didn't don't match Have you…?", ru: "Yes, twice. / No, never. / No, I haven't. / Not yet, but I'd like to. — подходят. Yes, I was и No, I didn't не подходят к Have you…?", uz: "Yes, twice. / No, never. / No, I haven't. / Not yet, but I'd like to. — mos. Yes, I was va No, I didn't esa Have you…? ga mos emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-been-speak-e15", kind: "dict", instr: DICT,
          say: "Have you ever climbed a mountain?",
          answer: ["Have you ever climbed a mountain?"],
          hint: { en: "Six words. climb + -ed.", ru: "Шесть слов. climb + -ed.", uz: "Olti so‘z. climb + -ed." },
          why: { en: "Have you ever climbed a mountain? — climb is regular: climbed.", ru: "Have you ever climbed a mountain? — climb — правильный глагол: climbed.", uz: "Have you ever climbed a mountain? — climb to‘g‘ri fe’l: climbed." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat with the right rhythm: weak have in questions, strong have in short answers.",
          ru: "Послушайте и повторите с правильным ритмом: слабое have в вопросах, сильное have в кратких ответах.",
          uz: "To‘g‘ri ritm bilan tinglang va takrorlang: savollarda kuchsiz have, qisqa javoblarda kuchli have.",
        },
        lines: [
          { voice: "f", text: "Have you ever broken your arm?", tr: { ru: "Ты когда-нибудь ломал руку?", uz: "Hech qo‘lingni sindirganmisan?" } },
          { voice: "m", text: "Yes, I have. I fell off my bike.", tr: { ru: "Да. Я упал с велосипеда.", uz: "Ha, sindirganman. Velosipeddan yiqilib tushdim." } },
          { voice: "f", text: "Really? When did it happen?", tr: { ru: "Правда? Когда это случилось?", uz: "Rostdanmi? Qachon bo‘lgan?" } },
          { voice: "m2", text: "I've never been on TV. — Me neither.", tr: { ru: "Меня никогда не показывали по телевизору. — Меня тоже.", uz: "Men hech qachon televizorga chiqmaganman. — Men ham." } },
          { voice: "f2", text: "You've met a famous singer? Lucky you! What was it like?", tr: { ru: "Ты встречал известную певицу? Везёт тебе! И как это было?", uz: "Mashhur qo‘shiqchi bilan uchrashganmisan? Omading bor ekan! Qanaqa edi?" } },
        ],
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Find someone who… A classmate asks you questions. Read the “You” part aloud, then play again with your own true answers and ask one question back.",
          ru: "«Найди того, кто…». Одноклассник задаёт вам вопросы. Прочитайте вслух реплики «You», затем повторите диалог, отвечая правду о себе, и задайте встречный вопрос.",
          uz: "“… qilgan odamni top”. Sinfdoshingiz sizga savollar beradi. «You» qismini ovoz chiqarib o‘qing, keyin o‘zingiz haqingizdagi haqiqiy javoblar bilan qayta o‘ynang va bitta savolni qaytarib bering.",
        },
        lines: [
          { who: "Classmate", voice: "f", text: "Have you ever flown on a plane?", tr: { ru: "Ты когда-нибудь летал на самолёте?", uz: "Hech samolyotda uchganmisan?" } },
          { who: "You", voice: "m", text: "Yes, a few times.", tr: { ru: "Да, несколько раз.", uz: "Ha, bir necha marta." } },
          { who: "Classmate", voice: "f", text: "Where did you fly to the last time?", tr: { ru: "Куда ты летал в последний раз?", uz: "Oxirgi marta qayerga uchgansan?" } },
          { who: "You", voice: "m", text: "I flew to Moscow last winter to visit my aunt.", tr: { ru: "Прошлой зимой я летал в Москву навестить тётю.", uz: "O‘tgan qish xolamnikiga Moskvaga uchdim." } },
          { who: "Classmate", voice: "f", text: "What was it like?", tr: { ru: "И как это было?", uz: "Qanaqa edi?" } },
          { who: "You", voice: "m", text: "It was cold but beautiful. Have you ever been to Moscow?", tr: { ru: "Было холодно, но красиво. А ты когда-нибудь был в Москве?", uz: "Sovuq, lekin chiroyli edi. Sen hech Moskvada bo‘lganmisan?" } },
          { who: "Classmate", voice: "f", text: "No, never. But I'd like to!", tr: { ru: "Нет, никогда. Но хотела бы!", uz: "Yo‘q, hech qachon. Lekin xohlardim!" } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write five Have you ever…? questions for a “Find someone who…” game. Then imagine a classmate answered yes to one of them: write a short report with the details (when, where, who with, what it was like).",
          ru: "Напишите пять вопросов Have you ever…? для игры «Найди того, кто…». Затем представьте, что одноклассник ответил «да» на один из них: напишите короткий рассказ с деталями (когда, где, с кем, как это было).",
          uz: "“… qilgan odamni top” o‘yini uchun beshta Have you ever…? savol yozing. Keyin sinfdoshingiz ulardan biriga “ha” deb javob berdi deb tasavvur qiling: tafsilotlar bilan qisqa hisobot yozing (qachon, qayerda, kim bilan, qanday bo‘lgan).",
        },
        tips: [
          { en: "Questions: Have you ever + V3? Report: details in the Past Simple.", ru: "Вопросы: Have you ever + V3? Рассказ: детали в Past Simple.", uz: "Savollar: Have you ever + V3? Hisobot: tafsilotlar Past Simple da." },
          { en: "For he/she in the report: Madina has… (not have).", ru: "В рассказе о he/she: Madina has… (не have).", uz: "Hisobotda he/she uchun: Madina has… (have emas)." },
        ],
        model: "Have you ever ridden a camel? Have you ever won a prize? Have you ever sung on a stage? Have you ever broken your leg? Have you ever met a famous person? Madina has met a famous person! She met a famous Uzbek singer at Tashkent airport last year. She was with her mother. She asked for a photo and the singer said yes. Madina says it was the best day of her life.",
        modelTr: {
          ru: "Ты когда-нибудь катался на верблюде? Ты когда-нибудь выигрывал приз? Ты когда-нибудь пел на сцене? Ты когда-нибудь ломал ногу? Ты когда-нибудь встречал знаменитость? Мадина встречала знаменитость! В прошлом году она встретила известную узбекскую певицу в ташкентском аэропорту. Она была с мамой. Она попросила сфотографироваться, и певица согласилась. Мадина говорит, что это был лучший день в её жизни.",
          uz: "Hech tuyaga minganmisan? Hech sovrin yutganmisan? Hech sahnada qo‘shiq aytganmisan? Hech oyog‘ingni sindirganmisan? Hech mashhur odam bilan uchrashganmisan? Madina mashhur odam bilan uchrashgan! U o‘tgan yili Toshkent aeroportida mashhur o‘zbek qo‘shiqchisini uchratdi. U oyisi bilan edi. U suratga tushishni so‘radi va qo‘shiqchi rozi bo‘ldi. Madina bu hayotidagi eng yaxshi kun bo‘lganini aytadi.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-been-speak-q1", kind: "mc", instr: CHOOSE,
        prompt: "Have you ever broken a window? — ___",
        options: ["No, never.", "No, I didn't.", "No, I haven't broken."], answer: 0,
        hint: { en: "A short natural answer.", ru: "Краткий естественный ответ.", uz: "Qisqa tabiiy javob." },
        why: { en: "No, never. (or No, I haven't.) — didn't doesn't match Have you…?", ru: "No, never. (или No, I haven't.) — didn't не подходит к Have you…?", uz: "No, never. (yoki No, I haven't.) — didn't Have you…? ga mos emas." },
      },
      {
        id: "a2-been-speak-q2", kind: "mc", instr: CHOOSE,
        prompt: "A: I've been to Istanbul. B: ___ It's a beautiful city.",
        options: ["Me neither.", "Me too!", "Not yet."], answer: 1,
        hint: { en: "A's sentence is positive.", ru: "Фраза A утвердительная.", uz: "A ning gapi bo‘lishli." },
        why: { en: "Agree with a positive sentence: Me too!", ru: "Согласие с утверждением: Me too!", uz: "Bo‘lishli gapga qo‘shilish: Me too!" },
      },
      {
        id: "a2-been-speak-q3", kind: "fix", instr: FIX,
        sentence: "How was it like?", at: 0, answer: ["What"],
        hint: { en: "The question word is wrong.", ru: "Неверное вопросительное слово.", uz: "So‘roq so‘zi noto‘g‘ri." },
        why: { en: "With like we say What: What was it like?", ru: "С like говорят What: What was it like?", uz: "like bilan What ishlatiladi: What was it like?" },
      },
      {
        id: "a2-been-speak-q4", kind: "order", instr: ORDER_Q,
        words: ["What", "was", "it", "like?"],
        tr: { ru: "Ну и как это было?", uz: "Qanaqa edi?" },
        hint: { en: "Four words, like at the end.", ru: "Четыре слова, like в конце.", uz: "To‘rt so‘z, like oxirida." },
        why: { en: "What was it like? — the question for a description.", ru: "What was it like? — вопрос, чтобы попросить описание.", uz: "What was it like? — tavsif so‘rash uchun savol." },
      },
      {
        id: "a2-been-speak-q5", kind: "fill",
        instr: { en: "Write the short answer word.", ru: "Впишите слово для краткого ответа.", uz: "Qisqa javob uchun so‘zni yozing." },
        prompt: "Has your brother ever won a prize? — Yes, he ___.",
        answer: ["has"],
        tr: { ru: "Твой брат когда-нибудь получал приз? — Да.", uz: "Akang hech sovrin yutganmi? — Ha, yutgan." },
        hint: { en: "Repeat the helping verb from the question.", ru: "Повторите вспомогательный глагол из вопроса.", uz: "Savoldagi yordamchi fe’lni takrorlang." },
        why: { en: "Has he…? → Yes, he has.", ru: "Has he…? → Yes, he has.", uz: "Has he…? → Yes, he has." },
      },
    ],
  },
  {
    id: "a2-travel-words", level: "a2", unit: "a2-u4", title: "Travel and holidays",
    mins: 15, skills: ["vocabulary", "reading", "writing"],
    goal: {
      en: "You will be able to talk about trips and holidays with the right words: journey, trip and travel, book a flight, check in, boarding pass, delay, luggage, go sightseeing, abroad, guidebook and accommodation.",
      ru: "Вы сможете говорить о поездках и отпуске, используя правильные слова: journey, trip и travel, book a flight, check in, boarding pass, delay, luggage, go sightseeing, abroad, guidebook и accommodation.",
      uz: "Siz safar va ta’til haqida to‘g‘ri so‘zlar bilan gapira olasiz: journey, trip va travel, book a flight, check in, boarding pass, delay, luggage, go sightseeing, abroad, guidebook va accommodation.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "travel, trip or journey?", ru: "travel, trip или journey?", uz: "travel, trip yoki journey?" },
        body: {
          en: "These three words all translate as «поездка / путешествие» or “safar / sayohat”, but English uses them differently. travel is usually a verb: I love travelling. As a noun it means travelling in general and it is uncountable — never say a travel. A trip is a visit to a place and back again: a school trip, a business trip, a day trip to Chimgan. A journey is the time you spend going from one place to another: The journey took five hours.",
          ru: "Все три слова переводятся как «поездка / путешествие», но в английском они употребляются по-разному. travel — обычно глагол: I love travelling. Как существительное оно означает путешествия вообще и неисчисляемо — нельзя сказать a travel. trip — поездка куда-то и обратно: a school trip (школьная экскурсия), a business trip (командировка), a day trip to Chimgan (однодневная поездка в Чимган). journey — сама дорога, путь из одного места в другое: The journey took five hours. — Дорога заняла пять часов.",
          uz: "Uchala so‘z ham “safar / sayohat” deb tarjima qilinadi, lekin ingliz tilida turlicha ishlatiladi. travel — odatda fe’l: I love travelling. Ot sifatida umuman sayohatni bildiradi va sanalmaydi — a travel deyilmaydi. trip — biror joyga borib-kelish: a school trip (maktab ekskursiyasi), a business trip (xizmat safari), a day trip to Chimgan (Chimyonga bir kunlik safar). journey — bir joydan boshqasiga borish yo‘li: The journey took five hours. — Yo‘l besh soat davom etdi.",
        },
        rules: [
          { en: "travel (verb): We travelled by train. · NOT a travel.", ru: "travel (глагол): We travelled by train. · НЕ a travel.", uz: "travel (fe’l): We travelled by train. · a travel — XATO." },
          { en: "trip (there and back): go on a trip · How was your trip?", ru: "trip (туда и обратно): go on a trip · How was your trip? — Как съездил?", uz: "trip (borib-kelish): go on a trip · How was your trip? — Safaring qanday o‘tdi?" },
          { en: "journey (the time on the road): a long journey · The journey was tiring.", ru: "journey (время в дороге): a long journey · The journey was tiring.", uz: "journey (yo‘lda o‘tgan vaqt): a long journey · The journey was tiring." },
        ],
        pattern: "travel = verb · a trip = there and back · a journey = on the way",
      },
      {
        t: "explain",
        head: { en: "At the airport and on holiday", ru: "В аэропорту и в отпуске", uz: "Aeroportda va ta’tilda" },
        body: {
          en: "Learn these words in phrases, not alone. Before the trip you book a flight and accommodation (a hotel, a hostel or a guesthouse). At the airport you check in, drop your luggage and get a boarding pass. Sometimes there is a delay — the flight is delayed. On holiday you go sightseeing with a guidebook. Two words need special care: abroad has NO to (go abroad, live abroad), and luggage and accommodation are uncountable — no -s and no a.",
          ru: "Учите эти слова во фразах, а не по одному. До поездки вы бронируете (book) билет на рейс и жильё (accommodation: отель, хостел или гостевой дом). В аэропорту вы регистрируетесь (check in), сдаёте багаж (luggage) и получаете посадочный талон (boarding pass). Иногда бывает задержка (delay) — рейс задерживается (is delayed). В отпуске вы осматриваете достопримечательности (go sightseeing) с путеводителем (guidebook). Два момента особенно важны: после abroad НЕ ставится to (go abroad, live abroad — «за границу», «за границей»), а luggage и accommodation — неисчисляемые: без -s и без a.",
          uz: "Bu so‘zlarni alohida emas, iboralar ichida o‘rganing. Safardan oldin parvozga chipta (book a flight) va turar joy (accommodation: mehmonxona, hostel yoki mehmon uyi) band qilasiz. Aeroportda ro‘yxatdan o‘tasiz (check in), yukingizni (luggage) topshirasiz va bortga chiqish talonini (boarding pass) olasiz. Ba’zan kechikish (delay) bo‘ladi — reys kechikadi (is delayed). Ta’tilda sayohatchilar qo‘llanmasi (guidebook) bilan diqqatga sazovor joylarni tomosha qilasiz (go sightseeing). Ikki narsaga alohida e’tibor bering: abroad dan oldin to QO‘YILMAYDI (go abroad — chet elga bormoq, live abroad — chet elda yashamoq), luggage va accommodation esa sanalmaydigan otlar: -s va a qo‘shilmaydi.",
        },
        rules: [
          { en: "book a flight / a hotel / a table · check in at the airport / at the hotel", ru: "book a flight / a hotel / a table · check in at the airport / at the hotel", uz: "book a flight / a hotel / a table · check in at the airport / at the hotel" },
          { en: "go abroad · travel abroad · live abroad (NOT to abroad)", ru: "go abroad · travel abroad · live abroad (НЕ to abroad)", uz: "go abroad · travel abroad · live abroad (to abroad — XATO)" },
          { en: "luggage, accommodation = uncountable: How much luggage? · two bags / two suitcases (NOT two luggages)", ru: "luggage, accommodation — неисчисляемые: How much luggage? · two bags / two suitcases (НЕ two luggages)", uz: "luggage, accommodation — sanalmaydi: How much luggage? · two bags / two suitcases (two luggages — XATO)" },
          { en: "a delay (noun) · The flight is delayed by two hours. · go sightseeing", ru: "a delay (существительное) · The flight is delayed by two hours. · go sightseeing", uz: "a delay (ot) · The flight is delayed by two hours. · go sightseeing" },
        ],
        pattern: "book → check in → boarding pass → (delay) → journey → accommodation → go sightseeing",
      },
      {
        t: "examples",
        items: [
          { en: "We booked our flight to Istanbul online.", tr: { ru: "Мы забронировали билеты на рейс в Стамбул онлайн.", uz: "Istanbulga parvoz chiptasini onlayn band qildik." }, hl: "booked our flight" },
          { en: "You need to check in two hours before the flight.", tr: { ru: "Нужно зарегистрироваться за два часа до вылета.", uz: "Parvozdan ikki soat oldin ro‘yxatdan o‘tish kerak." }, hl: "check in" },
          { en: "Can I see your boarding pass, please?", tr: { ru: "Можно ваш посадочный талон, пожалуйста?", uz: "Bortga chiqish taloningizni ko‘rsam bo‘ladimi?" }, hl: "boarding pass" },
          { en: "Our flight was delayed by two hours.", tr: { ru: "Наш рейс задержали на два часа.", uz: "Reysimiz ikki soatga kechikdi." }, hl: "delayed" },
          {
            en: "How much luggage have you got?", tr: { ru: "Сколько у вас багажа?", uz: "Qancha yukingiz bor?" }, hl: "luggage",
            note: { en: "luggage is uncountable: How much, not How many.", ru: "luggage — неисчисляемое: How much, а не How many.", uz: "luggage sanalmaydi: How many emas, How much." },
          },
          {
            en: "Have you ever been abroad?", tr: { ru: "Ты когда-нибудь был за границей?", uz: "Hech chet elda bo‘lganmisan?" }, hl: "been abroad",
            note: { en: "abroad = to or in another country. No to, no in.", ru: "abroad = за границу / за границей. Без to и без in.", uz: "abroad = chet elga / chet elda. to ham, in ham kerak emas." },
          },
          { en: "The journey from Tashkent to Bukhara took four hours by train.", tr: { ru: "Дорога из Ташкента в Бухару на поезде заняла четыре часа.", uz: "Toshkentdan Buxoroga poyezdda yo‘l to‘rt soat davom etdi." }, hl: "journey" },
          { en: "Last spring we went on a school trip to Samarkand.", tr: { ru: "Прошлой весной мы ездили на школьную экскурсию в Самарканд.", uz: "O‘tgan bahorda Samarqandga maktab ekskursiyasiga bordik." }, hl: "school trip" },
          { en: "My aunt loves travelling, but she hates packing.", tr: { ru: "Моя тётя обожает путешествовать, но терпеть не может собирать вещи.", uz: "Xolam sayohat qilishni yaxshi ko‘radi, lekin narsalarini yig‘ishni yomon ko‘radi." }, hl: "travelling" },
          { en: "On the first day we went sightseeing in the old city.", tr: { ru: "В первый день мы осматривали достопримечательности старого города.", uz: "Birinchi kuni eski shahardagi diqqatga sazovor joylarni tomosha qildik." }, hl: "went sightseeing" },
          { en: "Our guidebook says the museum is closed on Mondays.", tr: { ru: "В нашем путеводителе написано, что по понедельникам музей закрыт.", uz: "Qo‘llanmamizda yozilishicha, muzey dushanba kunlari yopiq." }, hl: "guidebook" },
          {
            en: "We found cheap accommodation near the station.", tr: { ru: "Мы нашли недорогое жильё возле вокзала.", uz: "Vokzal yaqinida arzon turar joy topdik." }, hl: "accommodation",
            note: { en: "No a and no -s: cheap accommodation.", ru: "Без a и без -s: cheap accommodation.", uz: "a va -s siz: cheap accommodation." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "travel", ipa: "/ˈtræv.əl/", pos: "verb", def: { en: "go from place to place, often far", ru: "ездить из одного места в другое, часто далеко", uz: "bir joydan boshqasiga, ko‘pincha uzoqqa bormoq" }, tr: { ru: "путешествовать", uz: "sayohat qilmoq" }, ex: "I'd like to travel around the world.", exTr: { ru: "Я хотел бы путешествовать по всему миру.", uz: "Butun dunyo bo‘ylab sayohat qilishni xohlardim." } },
          { w: "trip", ipa: "/trɪp/", pos: "noun", def: { en: "a visit to a place and back again", ru: "поездка куда-то и обратно", uz: "biror joyga borib-kelish" }, tr: { ru: "поездка", uz: "safar" }, ex: "We went on a day trip to Chimgan.", exTr: { ru: "Мы съездили на один день в Чимган.", uz: "Chimyonga bir kunlik safarga bordik." } },
          { w: "journey", ipa: "/ˈdʒɜː.ni/", pos: "noun", def: { en: "going from one place to another; the time on the road", ru: "путь из одного места в другое; время в дороге", uz: "bir joydan boshqasiga borish; yo‘lda o‘tgan vaqt" }, tr: { ru: "дорога, путь", uz: "yo‘l, safar" }, ex: "The journey to Khiva was long but interesting.", exTr: { ru: "Дорога в Хиву была долгой, но интересной.", uz: "Xivaga yo‘l uzoq, lekin qiziqarli bo‘ldi." } },
          { w: "book", ipa: "/bʊk/", pos: "verb", def: { en: "ask for a ticket, a room or a table before you go", ru: "заранее заказать билет, номер или столик", uz: "chipta, xona yoki stolni oldindan buyurtma qilmoq" }, tr: { ru: "бронировать", uz: "band qilmoq" }, ex: "Have you booked a hotel yet?", exTr: { ru: "Ты уже забронировал гостиницу?", uz: "Mehmonxona band qildingmi?" } },
          { w: "flight", ipa: "/flaɪt/", pos: "noun", def: { en: "a journey by plane", ru: "перелёт на самолёте; рейс", uz: "samolyotda uchish; reys" }, tr: { ru: "рейс, перелёт", uz: "parvoz, reys" }, ex: "The flight to Moscow takes about four hours.", exTr: { ru: "Перелёт в Москву занимает около четырёх часов.", uz: "Moskvaga parvoz taxminan to‘rt soat davom etadi." } },
          { w: "check in", ipa: "/ˌtʃek ˈɪn/", pos: "phrasal verb", def: { en: "show your ticket and give your bags at the airport; say you have arrived at a hotel", ru: "зарегистрироваться на рейс в аэропорту или заселиться в гостиницу", uz: "aeroportda reysga ro‘yxatdan o‘tmoq yoki mehmonxonaga joylashmoq" }, tr: { ru: "регистрироваться", uz: "ro‘yxatdan o‘tmoq" }, ex: "We checked in at the hotel at three.", exTr: { ru: "Мы заселились в гостиницу в три.", uz: "Mehmonxonaga soat uchda joylashdik." } },
          { w: "boarding pass", ipa: "/ˈbɔː.dɪŋ pɑːs/", pos: "noun", def: { en: "the card you show to get on the plane", ru: "карточка, которую показывают при посадке в самолёт", uz: "samolyotga chiqishda ko‘rsatiladigan karta" }, tr: { ru: "посадочный талон", uz: "bortga chiqish taloni" }, ex: "I printed my boarding pass at home.", exTr: { ru: "Я распечатал посадочный талон дома.", uz: "Bortga chiqish talonimni uyda chop etdim." } },
          { w: "delay", ipa: "/dɪˈleɪ/", pos: "noun / verb", def: { en: "when something happens later than planned", ru: "когда что-то происходит позже, чем планировалось", uz: "biror narsa rejalashtirilganidan kechroq bo‘lishi" }, tr: { ru: "задержка; задерживать", uz: "kechikish; kechiktirmoq" }, ex: "Sorry for the delay!", exTr: { ru: "Извините за задержку!", uz: "Kechikish uchun uzr!" } },
          { w: "luggage", ipa: "/ˈlʌɡ.ɪdʒ/", pos: "noun (uncountable)", def: { en: "the bags and suitcases you take on a trip", ru: "сумки и чемоданы, которые берут в поездку", uz: "safarga olinadigan sumka va chamadonlar" }, tr: { ru: "багаж", uz: "yuk, bagaj" }, ex: "We didn't take much luggage.", exTr: { ru: "Мы взяли немного багажа.", uz: "Ko‘p yuk olmadik." } },
          { w: "suitcase", ipa: "/ˈsuːt.keɪs/", pos: "noun", def: { en: "a big box-like bag for clothes on a trip", ru: "большая сумка-коробка для одежды в поездке", uz: "safarda kiyim solinadigan katta quti shaklidagi sumka" }, tr: { ru: "чемодан", uz: "chamadon" }, ex: "My suitcase is too heavy!", exTr: { ru: "Мой чемодан слишком тяжёлый!", uz: "Chamadonim juda og‘ir!" } },
          { w: "sightseeing", ipa: "/ˈsaɪtˌsiː.ɪŋ/", pos: "noun", def: { en: "visiting famous places as a tourist", ru: "посещение знаменитых мест в качестве туриста", uz: "sayyoh sifatida mashhur joylarni ko‘rish" }, tr: { ru: "осмотр достопримечательностей", uz: "diqqatga sazovor joylarni tomosha qilish" }, ex: "We went sightseeing in Khiva.", exTr: { ru: "Мы осматривали достопримечательности в Хиве.", uz: "Xivada diqqatga sazovor joylarni tomosha qildik." } },
          { w: "abroad", ipa: "/əˈbrɔːd/", pos: "adverb", def: { en: "in or to another country (no to before it)", ru: "за границей / за границу (без to)", uz: "chet elda / chet elga (oldidan to qo‘yilmaydi)" }, tr: { ru: "за границей, за границу", uz: "chet elda, chet elga" }, ex: "My cousin studies abroad.", exTr: { ru: "Мой двоюродный брат учится за границей.", uz: "Amakivachcham chet elda o‘qiydi." } },
          { w: "guidebook", ipa: "/ˈɡaɪd.bʊk/", pos: "noun", def: { en: "a book with information for tourists", ru: "книга с информацией для туристов", uz: "sayyohlar uchun ma’lumotli kitob" }, tr: { ru: "путеводитель", uz: "sayyohlik qo‘llanmasi" }, ex: "The guidebook has a map of the old city.", exTr: { ru: "В путеводителе есть карта старого города.", uz: "Qo‘llanmada eski shahar xaritasi bor." } },
          { w: "accommodation", ipa: "/əˌkɒm.əˈdeɪ.ʃən/", pos: "noun (uncountable)", def: { en: "a place to stay: a hotel, a hostel, a guesthouse", ru: "место, где остановиться: отель, хостел, гостевой дом", uz: "to‘xtash joyi: mehmonxona, hostel, mehmon uyi" }, tr: { ru: "жильё", uz: "turar joy" }, ex: "Accommodation in the city centre is expensive.", exTr: { ru: "Жильё в центре города дорогое.", uz: "Shahar markazida turar joy qimmat." } },
        ],
      },
      {
        t: "reading", title: "My first trip abroad",
        text: "My name is Dilnoza and I'm from Tashkent. I have travelled a lot in Uzbekistan, but last spring I went abroad for the first time. My sister and I booked a flight to Istanbul three months before the trip, so the tickets were cheap. On the day, we checked in online and printed our boarding passes at home. Unfortunately, our flight was delayed by two hours, so we sat in a café at the airport and read our guidebook. The journey took about four hours. Our accommodation was a small guesthouse near the old city. We didn't take much luggage — just one small suitcase each. We went sightseeing every day and visited a lot of mosques, markets and museums. I have been to many beautiful places, but Istanbul is one of my favourites. I haven't been to Europe yet, but I hope to go to Rome next year.",
        tr: {
          ru: "Меня зовут Дильноза, я из Ташкента. Я много путешествовала по Узбекистану, но прошлой весной впервые поехала за границу. Мы с сестрой забронировали билеты на рейс в Стамбул за три месяца до поездки, поэтому билеты были дешёвыми. В день вылета мы зарегистрировались онлайн и распечатали посадочные талоны дома. К сожалению, наш рейс задержали на два часа, поэтому мы сидели в кафе в аэропорту и читали путеводитель. Дорога заняла около четырёх часов. Мы жили в маленьком гостевом доме возле старого города. Мы взяли немного багажа — по одному маленькому чемодану. Каждый день мы осматривали достопримечательности и посетили много мечетей, рынков и музеев. Я была во многих красивых местах, но Стамбул — одно из моих любимых. В Европе я ещё не была, но надеюсь поехать в Рим в следующем году.",
          uz: "Mening ismim Dilnoza, men Toshkentdanman. O‘zbekiston bo‘ylab ko‘p sayohat qilganman, lekin o‘tgan bahorda birinchi marta chet elga bordim. Opam bilan Istanbulga parvoz chiptalarini safardan uch oy oldin band qildik, shuning uchun chiptalar arzon edi. Uchish kuni onlayn ro‘yxatdan o‘tdik va bortga chiqish talonlarimizni uyda chop etdik. Afsuski, reysimiz ikki soatga kechikdi, shuning uchun aeroportdagi kafeda o‘tirib, qo‘llanmamizni o‘qidik. Yo‘l taxminan to‘rt soat davom etdi. Eski shahar yaqinidagi kichkina mehmon uyida turdik. Ko‘p yuk olmadik — har birimizda bittadan kichik chamadon. Har kuni diqqatga sazovor joylarni tomosha qildik va ko‘plab masjidlar, bozorlar va muzeylarga bordik. Men ko‘p go‘zal joylarda bo‘lganman, lekin Istanbul eng sevimli shaharlarimdan biri. Yevropada hali bo‘lmaganman, lekin kelasi yili Rimga borishga umid qilaman.",
        },
        note: {
          en: "Notice the tenses: I have travelled / I have been (experience, no time) and last spring I went / we booked (finished time).",
          ru: "Обратите внимание на времена: I have travelled / I have been (опыт, время не названо) и last spring I went / we booked (законченное время).",
          uz: "Zamonlarga e’tibor bering: I have travelled / I have been (tajriba, vaqt aytilmagan) va last spring I went / we booked (tugagan vaqt).",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I want to go to abroad.", right: "I want to go abroad.",
            why: { en: "abroad already means “to another country”. Don't put to or in before it.", ru: "abroad уже значит «за границу». to или in перед ним не ставятся.", uz: "abroad o‘zi “chet elga” degani. Oldidan to yoki in qo‘yilmaydi." },
          },
          {
            wrong: "I have three luggages.", right: "I have three bags.",
            why: { en: "luggage is uncountable — no -s. Count bags or suitcases instead.", ru: "luggage — неисчисляемое, без -s. Считайте сумки (bags) или чемоданы (suitcases).", uz: "luggage sanalmaydi — -s qo‘shilmaydi. Buning o‘rniga bags yoki suitcases ni sanang." },
          },
          {
            wrong: "How was your travel?", right: "How was your trip?",
            why: { en: "For one visit somewhere and back, say trip. travel is mostly a verb.", ru: "Об одной поездке туда и обратно говорят trip. travel — в основном глагол.", uz: "Bitta borib-kelish safari uchun trip deyiladi. travel asosan fe’l." },
          },
          {
            wrong: "We found a good accommodation.", right: "We found good accommodation.",
            why: { en: "accommodation is uncountable in British English: no a. You can say a good hotel or a nice place to stay.", ru: "В британском английском accommodation неисчисляемое: без a. Можно сказать a good hotel или a nice place to stay.", uz: "Britaniya ingliz tilida accommodation sanalmaydi: a qo‘yilmaydi. a good hotel yoki a nice place to stay deyish mumkin." },
          },
          {
            wrong: "Our flight was late on two hours.", right: "Our flight was delayed by two hours.",
            why: { en: "In English: delayed by + time. «Опоздал на два часа» / “ikki soatga kechikdi” → delayed by two hours.", ru: "По-английски: delayed by + время. «Задержали на два часа» → delayed by two hours.", uz: "Inglizchada: delayed by + vaqt. “Ikki soatga kechikdi” → delayed by two hours." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-travel-words-e1", kind: "mc", instr: CHOOSE,
          prompt: "We went on a school ___ to Samarkand last week.",
          options: ["travel", "trip", "sightseeing"], answer: 1,
          wrong: {
            0: { en: "travel is a verb or an uncountable noun — not a school travel.", ru: "travel — глагол или неисчисляемое существительное; a school travel не говорят.", uz: "travel — fe’l yoki sanalmaydigan ot; a school travel deyilmaydi." },
            2: { en: "sightseeing is what you do there, not the trip itself.", ru: "sightseeing — то, чем занимаются на месте, а не сама поездка.", uz: "sightseeing — u yerda qilinadigan ish, safarning o‘zi emas." },
          },
          hint: { en: "A visit there and back.", ru: "Поездка туда и обратно.", uz: "Borib-kelish." },
          why: { en: "a school trip = a visit with your class to a place and back.", ru: "a school trip — школьная экскурсия, поездка с классом туда и обратно.", uz: "a school trip — sinf bilan biror joyga borib-kelish, maktab ekskursiyasi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-words-e2", kind: "mc", instr: CHOOSE,
          prompt: "My brother works ___.",
          options: ["abroad", "to abroad", "in abroad"], answer: 0,
          wrong: {
            1: { en: "No to before abroad.", ru: "Перед abroad не ставится to.", uz: "abroad dan oldin to qo‘yilmaydi." },
            2: { en: "No in before abroad.", ru: "Перед abroad не ставится in.", uz: "abroad dan oldin in qo‘yilmaydi." },
          },
          hint: { en: "abroad needs no preposition.", ru: "abroad не требует предлога.", uz: "abroad predlog talab qilmaydi." },
          why: { en: "works abroad = works in another country.", ru: "works abroad — работает за границей.", uz: "works abroad — chet elda ishlaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-words-e3", kind: "match",
          instr: { en: "Match the word with its meaning.", ru: "Соедините слово с его значением.", uz: "So‘zni ma’nosi bilan moslang." },
          pairs: [
            { en: "boarding pass", m: { en: "the card you show to get on the plane", ru: "посадочный талон", uz: "bortga chiqish taloni" } },
            { en: "delay", m: { en: "when something happens later than planned", ru: "задержка", uz: "kechikish" } },
            { en: "accommodation", m: { en: "a place to stay", ru: "жильё, место, где остановиться", uz: "turar joy" } },
            { en: "guidebook", m: { en: "a book with information for tourists", ru: "путеводитель", uz: "sayyohlik qo‘llanmasi" } },
            { en: "sightseeing", m: { en: "visiting famous places", ru: "осмотр достопримечательностей", uz: "diqqatga sazovor joylarni tomosha qilish" } },
          ],
          hint: { en: "Think of the lesson examples.", ru: "Вспомните примеры из урока.", uz: "Darsdagi misollarni eslang." },
          why: { en: "boarding pass → plane card · delay → later than planned · accommodation → a place to stay · guidebook → tourist book · sightseeing → visiting famous places.", ru: "boarding pass — посадочный талон · delay — задержка · accommodation — жильё · guidebook — путеводитель · sightseeing — осмотр достопримечательностей.", uz: "boarding pass — bortga chiqish taloni · delay — kechikish · accommodation — turar joy · guidebook — qo‘llanma · sightseeing — diqqatga sazovor joylarni ko‘rish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-words-e4", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
          prompt: "How much ___ have you got? — Just one small bag.",
          answer: ["luggage", "baggage"],
          tr: { ru: "Сколько у вас багажа? — Только одна маленькая сумка.", uz: "Qancha yukingiz bor? — Faqat bitta kichik sumka." },
          hint: { en: "An uncountable word for bags and suitcases.", ru: "Неисчисляемое слово для сумок и чемоданов.", uz: "Sumka va chamadonlar uchun sanalmaydigan so‘z." },
          why: { en: "How much luggage…? — luggage is uncountable, so How much.", ru: "How much luggage…? — luggage неисчисляемое, поэтому How much.", uz: "How much luggage…? — luggage sanalmaydi, shuning uchun How much." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-words-e5", kind: "fill", instr: FILL_VERB,
          prompt: "Have you ___ (book) a hotel yet? — Yes, I booked it yesterday.",
          answer: ["booked"],
          tr: { ru: "Ты уже забронировал гостиницу? — Да, вчера.", uz: "Mehmonxona band qildingmi? — Ha, kecha band qildim." },
          hint: { en: "have + V3. book is regular.", ru: "have + V3. book — правильный глагол.", uz: "have + V3. book — to‘g‘ri fe’l." },
          why: { en: "Have you booked…? — book → booked → booked.", ru: "Have you booked…? — book → booked → booked.", uz: "Have you booked…? — book → booked → booked." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-words-e6", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
          prompt: "The ___ from Tashkent to Nukus by train takes about twenty hours.",
          answer: ["journey", "trip"],
          tr: { ru: "Дорога из Ташкента в Нукус на поезде занимает около двадцати часов.", uz: "Toshkentdan Nukusga poyezdda yo‘l taxminan yigirma soat davom etadi." },
          hint: { en: "The time on the road from one place to another.", ru: "Время в дороге из одного места в другое.", uz: "Bir joydan boshqasiga yo‘lda o‘tgan vaqt." },
          why: { en: "journey = going from one place to another: The journey takes twenty hours.", ru: "journey — путь из одного места в другое: The journey takes twenty hours.", uz: "journey — bir joydan boshqasiga borish: The journey takes twenty hours." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-words-e7", kind: "order", instr: ORDER_Q,
          words: ["Where", "can", "we", "check", "in?"],
          tr: { ru: "Где мы можем зарегистрироваться?", uz: "Qayerda ro‘yxatdan o‘tsak bo‘ladi?" },
          hint: { en: "check in stays together at the end.", ru: "check in стоит вместе в конце.", uz: "check in birga, oxirida turadi." },
          why: { en: "Where can we check in? — Where + can + subject + verb.", ru: "Where can we check in? — Where + can + подлежащее + глагол.", uz: "Where can we check in? — Where + can + ega + fe’l." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-words-e8", kind: "order", instr: ORDER_Q,
          words: ["Have", "you", "ever", "travelled", "abroad?"], extra: ["to"],
          tr: { ru: "Ты когда-нибудь ездил за границу?", uz: "Hech chet elga sayohat qilganmisan?" },
          hint: { en: "One word is extra. Remember: abroad has no preposition.", ru: "Одно слово лишнее. Помните: с abroad нет предлога.", uz: "Bitta so‘z ortiqcha. Esda tuting: abroad predlogsiz." },
          why: { en: "Have you ever travelled abroad? — to is extra.", ru: "Have you ever travelled abroad? — to лишнее.", uz: "Have you ever travelled abroad? — to ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-words-e9", kind: "fix", instr: FIX,
          sentence: "We have a lot of luggages.", at: 5, answer: ["luggage", "bags", "suitcases"],
          hint: { en: "An uncountable noun.", ru: "Неисчисляемое существительное.", uz: "Sanalmaydigan ot." },
          why: { en: "luggage has no plural: We have a lot of luggage.", ru: "У luggage нет множественного числа: We have a lot of luggage.", uz: "luggage ko‘plik shakliga ega emas: We have a lot of luggage." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-words-e10", kind: "fix", instr: FIX,
          sentence: "We had a wonderful travel to Bukhara.", at: 4, answer: ["trip", "journey"],
          hint: { en: "travel isn't used with a.", ru: "travel не употребляется с a.", uz: "travel a bilan ishlatilmaydi." },
          why: { en: "a travel is wrong. Say a trip (or a journey): We had a wonderful trip to Bukhara.", ru: "a travel — ошибка. Нужно a trip (или a journey): We had a wonderful trip to Bukhara.", uz: "a travel — xato. a trip (yoki a journey) deyiladi: We had a wonderful trip to Bukhara." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-words-e11", kind: "fix", instr: FIX,
          sentence: "Our flight was delay by two hours.", at: 3, answer: ["delayed"],
          hint: { en: "was + V3.", ru: "was + V3.", uz: "was + V3." },
          why: { en: "The flight was delayed by two hours. — delayed, not delay.", ru: "The flight was delayed by two hours. — delayed, а не delay.", uz: "The flight was delayed by two hours. — delay emas, delayed." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-words-e12", kind: "mc",
          instr: { en: "Read “My first trip abroad” and answer.", ru: "Прочитайте текст «My first trip abroad» и ответьте.", uz: "“My first trip abroad” matnini o‘qing va javob bering." },
          prompt: "When did Dilnoza go abroad for the first time?",
          options: ["Last spring", "Three months ago", "Next year"], answer: 0,
          wrong: { 1: { en: "Three months before the trip they booked the flight.", ru: "За три месяца до поездки они забронировали билеты.", uz: "Safardan uch oy oldin ular chiptani band qilishgan." } },
          hint: { en: "Look at the second sentence.", ru: "Посмотрите на второе предложение.", uz: "Ikkinchi gapga qarang." },
          why: { en: "…but last spring I went abroad for the first time.", ru: "…but last spring I went abroad for the first time. — прошлой весной.", uz: "…but last spring I went abroad for the first time. — o‘tgan bahorda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-words-e13", kind: "mc",
          instr: { en: "Read the text again and answer.", ru: "Прочитайте текст ещё раз и ответьте.", uz: "Matnni yana o‘qing va javob bering." },
          prompt: "Why did they read the guidebook at the airport?",
          options: ["Their flight was delayed.", "They didn't have boarding passes.", "The café was closed."], answer: 0,
          hint: { en: "Find the word Unfortunately.", ru: "Найдите слово Unfortunately.", uz: "Unfortunately so‘zini toping." },
          why: { en: "Our flight was delayed by two hours, so we… read our guidebook.", ru: "Рейс задержали на два часа, поэтому они читали путеводитель.", uz: "Reys ikki soatga kechikdi, shuning uchun ular qo‘llanmani o‘qishdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-words-e14", kind: "multi",
          instr: { en: "Choose all the sentences that are true for the text.", ru: "Выберите все предложения, которые соответствуют тексту.", uz: "Matnga mos keladigan barcha gaplarni tanlang." },
          prompt: "Which sentences are true?",
          options: ["They booked the flight early.", "They took a lot of luggage.", "They stayed in a guesthouse.", "Dilnoza has been to Rome."],
          answer: [0, 2],
          hint: { en: "Check luggage and the last sentence of the text.", ru: "Проверьте, что сказано о багаже и в последнем предложении.", uz: "Yuk haqida va matnning oxirgi gapini tekshiring." },
          why: { en: "They booked three months before and stayed in a small guesthouse. They didn't take much luggage, and she hasn't been to Europe yet.", ru: "Они забронировали за три месяца и жили в гостевом доме. Багажа было мало, а в Европе она ещё не была.", uz: "Ular uch oy oldin band qilishgan va mehmon uyida turishgan. Yuk kam edi, Yevropada esa u hali bo‘lmagan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-words-e15", kind: "listen", instr: LISTEN,
          say: "Attention, please. Flight two seven one to London is delayed by forty minutes. Please go to gate five.",
          prompt: "What is the problem with the flight to London?",
          options: ["It is late.", "It is cancelled.", "The gate is closed."], answer: 0,
          hint: { en: "Listen for delayed.", ru: "Слушайте слово delayed.", uz: "delayed so‘ziga quloq soling." },
          why: { en: "The flight is delayed by forty minutes — it will be late.", ru: "Рейс задерживается на сорок минут — он вылетит позже.", uz: "Reys qirq daqiqaga kechikmoqda — kechroq uchadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-words-e16", kind: "dict", instr: DICT,
          say: "Can I see your boarding pass, please?",
          answer: ["Can I see your boarding pass, please?", "Can I see your boarding pass please?"],
          hint: { en: "Seven words. boarding pass = two words.", ru: "Семь слов. boarding pass — два слова.", uz: "Yetti so‘z. boarding pass — ikki so‘z." },
          why: { en: "Can I see your boarding pass, please? — a polite request at the gate.", ru: "Can I see your boarding pass, please? — вежливая просьба у выхода на посадку.", uz: "Can I see your boarding pass, please? — chiqish eshigidagi muloyim so‘rov." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Your friend has just come back from a trip. Read the “You” part aloud and ask the questions. Then talk about a real trip with a partner.",
          ru: "Ваш друг только что вернулся из поездки. Прочитайте вслух реплики «You» и задайте вопросы. Затем поговорите с партнёром о реальной поездке.",
          uz: "Do‘stingiz safardan hozirgina qaytdi. «You» qismini ovoz chiqarib o‘qing va savollarni bering. Keyin sherigingiz bilan haqiqiy safar haqida gaplashing.",
        },
        lines: [
          { who: "You", voice: "m", text: "Welcome back! How was your trip?", tr: { ru: "С возвращением! Как съездила?", uz: "Xush kelibsan! Safaring qanday o‘tdi?" } },
          { who: "Friend", voice: "f", text: "Great, thanks! But the journey was long. Our flight was delayed.", tr: { ru: "Отлично, спасибо! Но дорога была долгой. Наш рейс задержали.", uz: "Zo‘r, rahmat! Lekin yo‘l uzoq bo‘ldi. Reysimiz kechikdi." } },
          { who: "You", voice: "m", text: "Oh no! Where did you stay?", tr: { ru: "Ой! А где вы жили?", uz: "Voy! Qayerda turdinglar?" } },
          { who: "Friend", voice: "f", text: "We found cheap accommodation near the beach.", tr: { ru: "Мы нашли недорогое жильё рядом с пляжем.", uz: "Plyaj yaqinida arzon turar joy topdik." } },
          { who: "You", voice: "m", text: "Did you go sightseeing?", tr: { ru: "Вы осматривали достопримечательности?", uz: "Diqqatga sazovor joylarni tomosha qildinglarmi?" } },
          { who: "Friend", voice: "f", text: "Yes, every day. Have you ever been abroad?", tr: { ru: "Да, каждый день. А ты когда-нибудь был за границей?", uz: "Ha, har kuni. Sen hech chet elda bo‘lganmisan?" } },
          { who: "You", voice: "m", text: "Not yet, but I'd like to go to Turkey next summer.", tr: { ru: "Ещё нет, но я хотел бы поехать в Турцию следующим летом.", uz: "Hali yo‘q, lekin kelasi yoz Turkiyaga borishni xohlardim." } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Write about a trip you have taken (or a dream trip). Use at least six words from this lesson: how you travelled, the journey, your luggage, your accommodation and the sightseeing.",
          ru: "Напишите о поездке, в которой вы были (или о поездке мечты). Используйте не меньше шести слов из урока: как вы ехали, дорога, багаж, жильё и осмотр достопримечательностей.",
          uz: "Siz qilgan safar (yoki orzuingizdagi safar) haqida yozing. Darsdan kamida oltita so‘z ishlating: qanday borgansiz, yo‘l, yuk, turar joy va diqqatga sazovor joylarni tomosha qilish.",
        },
        tips: [
          { en: "go abroad (no to) · How much luggage? · cheap accommodation (no a).", ru: "go abroad (без to) · How much luggage? · cheap accommodation (без a).", uz: "go abroad (to siz) · How much luggage? · cheap accommodation (a siz)." },
          { en: "Finished time → Past Simple: Last summer we went…", ru: "Законченное время → Past Simple: Last summer we went…", uz: "Tugagan vaqt → Past Simple: Last summer we went…" },
          { en: "End with an experience: I've never… / I haven't … yet.", ru: "Закончите опытом: I've never… / I haven't … yet.", uz: "Tajriba bilan tugating: I've never… / I haven't … yet." },
        ],
        model: "Last summer my family and I went on a trip to Khiva. My father booked the train tickets a month before, and the journey took about fourteen hours. We didn't take much luggage, just two suitcases. Our accommodation was a small hotel inside the old city walls. Every morning we went sightseeing with a guidebook, and in the evenings we walked on the city walls. I haven't been abroad yet, but Khiva felt like another world!",
        modelTr: {
          ru: "Прошлым летом мы с семьёй съездили в Хиву. Папа забронировал билеты на поезд за месяц, и дорога заняла около четырнадцати часов. Мы взяли немного багажа — всего два чемодана. Мы жили в маленькой гостинице внутри стен старого города. Каждое утро мы осматривали достопримечательности с путеводителем, а по вечерам гуляли по городским стенам. Я ещё не был за границей, но Хива показалась мне другим миром!",
          uz: "O‘tgan yozda oilam bilan Xivaga safarga bordik. Dadam poyezd chiptalarini bir oy oldin band qildilar, yo‘l taxminan o‘n to‘rt soat davom etdi. Ko‘p yuk olmadik, faqat ikkita chamadon. Eski shahar devorlari ichidagi kichik mehmonxonada turdik. Har kuni ertalab qo‘llanma bilan diqqatga sazovor joylarni tomosha qildik, kechqurunlari esa shahar devorlari ustida sayr qildik. Men hali chet elda bo‘lmaganman, lekin Xiva menga boshqa dunyodek tuyuldi!",
        },
      },
    ],
    quiz: [
      {
        id: "a2-travel-words-q1", kind: "mc", instr: CHOOSE,
        prompt: "Before you get on the plane, you show your ___.",
        options: ["guidebook", "boarding pass", "accommodation"], answer: 1,
        hint: { en: "A card for the plane.", ru: "Карточка для посадки в самолёт.", uz: "Samolyotga chiqish uchun karta." },
        why: { en: "You show your boarding pass to get on the plane.", ru: "Чтобы сесть в самолёт, показывают посадочный талон — boarding pass.", uz: "Samolyotga chiqish uchun boarding pass ko‘rsatiladi." },
      },
      {
        id: "a2-travel-words-q2", kind: "fix", instr: FIX,
        sentence: "How many luggage do you have?", at: 1, answer: ["much"],
        hint: { en: "luggage is uncountable.", ru: "luggage — неисчисляемое.", uz: "luggage sanalmaydi." },
        why: { en: "With uncountable nouns ask How much: How much luggage do you have?", ru: "С неисчисляемыми существительными спрашивают How much: How much luggage do you have?", uz: "Sanalmaydigan otlar bilan How much so‘raladi: How much luggage do you have?" },
      },
      {
        id: "a2-travel-words-q3", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "The tourists went ___ in the old city all morning.",
        answer: ["sightseeing"],
        tr: { ru: "Всё утро туристы осматривали достопримечательности старого города.", uz: "Sayyohlar ertalab bo‘yi eski shahardagi diqqatga sazovor joylarni tomosha qilishdi." },
        hint: { en: "go + …ing: visiting famous places.", ru: "go + …ing: осмотр знаменитых мест.", uz: "go + …ing: mashhur joylarni ko‘rish." },
        why: { en: "go sightseeing = visit famous places as a tourist.", ru: "go sightseeing — осматривать достопримечательности.", uz: "go sightseeing — diqqatga sazovor joylarni tomosha qilmoq." },
      },
      {
        id: "a2-travel-words-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["We have two luggages.", "We have two suitcases.", "We have a luggage."], answer: 1,
        hint: { en: "luggage is uncountable.", ru: "luggage — неисчисляемое.", uz: "luggage sanalmaydi." },
        why: { en: "luggage has no plural and no a. Count suitcases or bags: We have two suitcases.", ru: "У luggage нет множественного числа и артикля a. Считаем чемоданы: We have two suitcases.", uz: "luggage ko‘plik va a olmaydi. Chamadonlarni sanaymiz: We have two suitcases." },
      },
      {
        id: "a2-travel-words-q5", kind: "order", instr: ORDER_Q,
        words: ["How", "long", "did", "the", "journey", "take?"],
        tr: { ru: "Сколько времени заняла дорога?", uz: "Yo‘l qancha vaqt oldi?" },
        hint: { en: "How long + did + the journey + take?", ru: "How long + did + the journey + take?", uz: "How long + did + the journey + take?" },
        why: { en: "How long did the journey take? — journey = the time on the road.", ru: "How long did the journey take? — journey = время в дороге.", uz: "How long did the journey take? — journey = yo‘lda o‘tgan vaqt." },
      },
    ],
  },
];
