/* English Academy · unit b1-u1 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "b1-pp", level: "b1", unit: "b1-u1", title: "Present Perfect: life experiences",
    mins: 20, skills: ["grammar", "vocabulary", "listening", "speaking"],
    goal: {
      en: "You will be able to ask and talk about life experiences with the Present Perfect (ever, never, been / gone, the best … I've ever …, It's the first time I've …) and know when to switch to the Past Simple.",
      ru: "Вы научитесь спрашивать и рассказывать о жизненном опыте с помощью Present Perfect (ever, never, been / gone, the best … I've ever …, It's the first time I've …) и поймёте, когда нужно переходить на Past Simple.",
      uz: "Siz Present Perfect yordamida hayotiy tajriba haqida so‘rash va gapirishni o‘rganasiz (ever, never, been / gone, the best … I've ever …, It's the first time I've …) hamda qachon Past Simple zamoniga o‘tish kerakligini bilib olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "The form: have / has + past participle (V3)", ru: "Форма: have / has + третья форма глагола (V3)", uz: "Shakl: have / has + fe’lning uchinchi shakli (V3)" },
        body: {
          en: "The Present Perfect links the past with now. For life experiences it means “at some time in my life up to now” — the exact time is not important or not known: I have visited London. Regular verbs make the past participle with -ed (visit → visited, try → tried, stop → stopped). Irregular verbs have their own V3, and you need to learn them: be → been, go → gone, see → seen, eat → eaten, fly → flown, ride → ridden, win → won.",
          ru: "Present Perfect связывает прошлое с настоящим. Когда мы говорим об опыте, он значит «когда-то в моей жизни до сегодняшнего дня»: точное время не важно или неизвестно: I have visited London. Правильные глаголы образуют третью форму с -ed (visit → visited, try → tried, stop → stopped). У неправильных глаголов своя третья форма, её нужно выучить: be → been, go → gone, see → seen, eat → eaten, fly → flown, ride → ridden, win → won.",
          uz: "Present Perfect o‘tmishni hozirgi payt bilan bog‘laydi. Tajriba haqida gapirganda u “hayotimda hozirgacha qachondir” degan ma’noni beradi: aniq vaqt muhim emas yoki noma’lum: I have visited London. To‘g‘ri fe’llar uchinchi shaklni -ed bilan yasaydi (visit → visited, try → tried, stop → stopped). Noto‘g‘ri fe’llarning o‘z uchinchi shakli bor, ularni yodlash kerak: be → been, go → gone, see → seen, eat → eaten, fly → flown, ride → ridden, win → won.",
        },
        rules: [
          { en: "+ I / you / we / they have ('ve) + V3 · he / she / it has ('s) + V3: She's tried kazy.", ru: "+ I / you / we / they have ('ve) + V3 · he / she / it has ('s) + V3: She's tried kazy.", uz: "+ I / you / we / they have ('ve) + V3 · he / she / it has ('s) + V3: She's tried kazy." },
          { en: "− haven't / hasn't + V3: He hasn't seen the sea. ? Have / Has + subject + V3? Short answers: Yes, I have. / No, she hasn't.", ru: "− haven't / hasn't + V3: He hasn't seen the sea. ? Have / Has + подлежащее + V3? Краткие ответы: Yes, I have. / No, she hasn't.", uz: "− haven't / hasn't + V3: He hasn't seen the sea. ? Have / Has + ega + V3? Qisqa javoblar: Yes, I have. / No, she hasn't." },
          { en: "Careful: 's can be has or is. She's been to Rome = She has been. She's tired = She is tired. If V3 follows, it is has.", ru: "Внимание: 's может означать has или is. She's been to Rome = She has been. She's tired = She is tired. Если дальше идёт V3 — это has.", uz: "Diqqat: 's has yoki is bo‘lishi mumkin. She's been to Rome = She has been. She's tired = She is tired. Undan keyin V3 kelsa, bu has." },
          { en: "Not with a finished time: yesterday, last year, in 2019, two days ago, when I was a child → Past Simple.", ru: "Не употребляется с законченным временем: yesterday, last year, in 2019, two days ago, when I was a child → Past Simple.", uz: "Tugagan vaqt bilan ishlatilmaydi: yesterday, last year, in 2019, two days ago, when I was a child → Past Simple." },
        ],
        pattern: "subject + have / has + (ever / never) + V3",
      },
      {
        t: "explain",
        head: { en: "Talking about experiences: ever, never, times, superlatives, the first time", ru: "Говорим об опыте: ever, never, сколько раз, превосходная степень, the first time", uz: "Tajriba haqida: ever, never, necha marta, orttirma daraja, the first time" },
        body: {
          en: "Ask with Have you ever + V3? (ever = at any time in your life). Answer with Yes, I have / No, I haven't, or with never, which is already negative: I've never seen snow. Say how often with once, twice, three times, many times. After a superlative we use the Present Perfect with ever: It's the best film I've ever seen. And after It's the first / second time … English uses the Present Perfect, not the present: It's the first time I've flown. When the conversation moves to details (when, where, who with, how it was), switch to the Past Simple: I've been to Istanbul. I went there in 2022 and loved it.",
          ru: "Спрашиваем: Have you ever + V3? (ever — «когда-либо в жизни»). Отвечаем: Yes, I have / No, I haven't или со словом never, которое уже является отрицанием: I've never seen snow. Сколько раз: once, twice, three times, many times. После превосходной степени используется Present Perfect с ever: It's the best film I've ever seen («лучший фильм, который я когда-либо видел»). После It's the first / second time … в английском тоже Present Perfect, хотя по-русски мы говорим в настоящем: «Я впервые лечу» → It's the first time I've flown. Когда разговор переходит к деталям (когда, где, с кем, как это было), переходите на Past Simple: I've been to Istanbul. I went there in 2022 and loved it.",
          uz: "So‘roq: Have you ever + V3? (ever — “hayotda qachondir”). Javob: Yes, I have / No, I haven't yoki never bilan; never o‘zi inkor ma’nosiga ega: I've never seen snow. Necha marta: once, twice, three times, many times. Orttirma darajadan keyin ever bilan Present Perfect ishlatiladi: It's the best film I've ever seen (“hayotimda ko‘rgan eng yaxshi film”). It's the first / second time … dan keyin ham Present Perfect keladi, garchi o‘zbekchada hozirgi zamon ishlatsak ham: “Birinchi marta samolyotda uchyapman” → It's the first time I've flown. Suhbat tafsilotlarga o‘tganda (qachon, qayerda, kim bilan, qanday o‘tdi) Past Simple ishlating: I've been to Istanbul. I went there in 2022 and loved it.",
        },
        rules: [
          { en: "Ever and never go between have / has and V3: Have you ever tried…? I've never tried…", ru: "Ever и never стоят между have / has и V3: Have you ever tried…? I've never tried…", uz: "Ever va never have / has bilan V3 orasida turadi: Have you ever tried…? I've never tried…" },
          { en: "No double negative: I've never been (NOT I haven't never been). I haven't ever been is also correct.", ru: "Двойного отрицания нет: I've never been (НЕ I haven't never been). Можно также I haven't ever been.", uz: "Ikki marta inkor bo‘lmaydi: I've never been (I haven't never been EMAS). I haven't ever been ham to‘g‘ri." },
          { en: "the best / worst / most … + noun + I've ever + V3: the most beautiful place I've ever visited.", ru: "the best / worst / most … + существительное + I've ever + V3: the most beautiful place I've ever visited.", uz: "the best / worst / most … + ot + I've ever + V3: the most beautiful place I've ever visited." },
          { en: "It's the first time + subject + have / has + V3: It's the first time she's been abroad.", ru: "It's the first time + подлежащее + have / has + V3: It's the first time she's been abroad.", uz: "It's the first time + ega + have / has + V3: It's the first time she's been abroad." },
        ],
        pattern: "Have you ever + V3? · the best … I've ever + V3 · It's the first time I've + V3",
      },
      {
        t: "explain",
        head: { en: "been or gone?", ru: "been или gone?", uz: "been yoki gone?" },
        body: {
          en: "Go has two past participles in the Present Perfect. Been means the person went somewhere and came back: it is an experience. Gone means the person went and is still there or on the way, so they are not here now. For a visit we say been to a place (not been in): I've been to Bukhara twice.",
          ru: "У глагола go в Present Perfect две «третьи формы». Been значит, что человек куда-то съездил и вернулся: это опыт. Gone значит, что человек уехал и сейчас там или в пути, поэтому его здесь нет. О поездках говорят been to + место (а не been in): I've been to Bukhara twice.",
          uz: "Go fe’lining Present Perfect da ikki xil uchinchi shakli bor. Been — odam biror joyga borib, qaytib kelgan: bu tajriba. Gone — odam ketgan va hozir o‘sha yerda yoki yo‘lda, ya’ni hozir bu yerda emas. Sayohat haqida been to + joy deyiladi (been in emas): I've been to Bukhara twice.",
        },
        rules: [
          { en: "She has been to Paris. = She went there and came back (experience).", ru: "She has been to Paris. — Она была в Париже и вернулась (опыт).", uz: "She has been to Paris. — U Parijda bo‘lgan va qaytib kelgan (tajriba)." },
          { en: "She has gone to Paris. = She is in Paris now or travelling there; she isn't here.", ru: "She has gone to Paris. — Она уехала в Париж и сейчас там или в пути; её здесь нет.", uz: "She has gone to Paris. — U Parijga ketgan, hozir o‘sha yerda yoki yo‘lda; u bu yerda yo‘q." },
          { en: "Have you ever been to …? is the normal experience question. Have you ever gone to …? is unusual.", ru: "Have you ever been to …? — обычный вопрос об опыте. Have you ever gone to …? звучит неестественно.", uz: "Have you ever been to …? — tajriba haqidagi oddiy savol. Have you ever gone to …? g‘alati eshitiladi." },
        ],
        pattern: "been to = went and came back · gone to = is there now",
      },
      {
        t: "examples",
        items: [
          { en: "I've been to Bukhara three times.", tr: { ru: "Я был в Бухаре три раза.", uz: "Men Buxoroda uch marta bo‘lganman." }, hl: "I've been" },
          { en: "Have you ever tried Uzbek plov? — Yes, I have.", tr: { ru: "Ты когда-нибудь пробовал узбекский плов? — Да, пробовал.", uz: "Siz qachondir o‘zbek palovini tatib ko‘rganmisiz? — Ha, ko‘rganman." }, hl: "Have you ever tried" },
          {
            en: "My grandfather has never flown on a plane.", tr: { ru: "Мой дедушка никогда не летал на самолёте.", uz: "Bobom hech qachon samolyotda uchmagan." }, hl: "has never flown",
            note: { en: "fly – flew – flown: an irregular V3.", ru: "fly – flew – flown: неправильная третья форма.", uz: "fly – flew – flown: noto‘g‘ri fe’lning uchinchi shakli." },
          },
          { en: "Has Timur ever ridden a horse? — No, he hasn't.", tr: { ru: "Тимур когда-нибудь ездил верхом на лошади? — Нет.", uz: "Temur qachondir ot minganmi? — Yo‘q, minmagan." }, hl: "Has Timur ever ridden" },
          {
            en: "This is the best film I've ever seen.", tr: { ru: "Это лучший фильм, который я когда-либо видел.", uz: "Bu men ko‘rgan eng yaxshi film." }, hl: "the best film I've ever seen",
            note: { en: "Superlative + noun + I've ever + V3.", ru: "Превосходная степень + существительное + I've ever + V3.", uz: "Orttirma daraja + ot + I've ever + V3." },
          },
          {
            en: "It's the first time I've eaten sushi.", tr: { ru: "Я впервые ем суши.", uz: "Men birinchi marta sushi yeyapman." }, hl: "It's the first time I've eaten",
            note: { en: "Russian and Uzbek use the present here, but English needs the Present Perfect.", ru: "По-русски здесь настоящее время («впервые ем»), а в английском нужен Present Perfect.", uz: "O‘zbekchada bu yerda hozirgi zamon ishlatiladi (“birinchi marta yeyapman”), ingliz tilida esa Present Perfect kerak." },
          },
          { en: "Anna has gone to Moscow. She's coming back on Friday.", tr: { ru: "Анна уехала в Москву. Она вернётся в пятницу.", uz: "Anna Moskvaga ketgan. U juma kuni qaytadi." }, hl: "has gone" },
          { en: "Olga has been to London twice.", tr: { ru: "Ольга была в Лондоне дважды.", uz: "Olga Londonda ikki marta bo‘lgan." }, hl: "has been" },
          { en: "I've never climbed a mountain, but I'd love to.", tr: { ru: "Я никогда не поднимался на гору, но очень хотел бы.", uz: "Men hech qachon toqqa chiqmaganman, lekin juda chiqqim keladi." }, hl: "I've never climbed" },
          { en: "How many countries have you visited?", tr: { ru: "В скольких странах ты побывал?", uz: "Nechta mamlakatda bo‘lgansiz?" }, hl: "have you visited" },
          {
            en: "I've been to Istanbul. I went there in 2022.", tr: { ru: "Я был в Стамбуле. Я ездил туда в 2022 году.", uz: "Men Istanbulda bo‘lganman. U yerga 2022-yilda borganman." }, hl: "went",
            note: { en: "The first sentence is the experience; the second gives a finished time (in 2022), so it needs the Past Simple.", ru: "Первое предложение — опыт; во втором названо законченное время (in 2022), поэтому нужен Past Simple.", uz: "Birinchi gap — tajriba; ikkinchisida tugagan vaqt aytilgan (in 2022), shuning uchun Past Simple kerak." },
          },
          { en: "Dilnoza has won two chess competitions.", tr: { ru: "Дильноза выиграла два шахматных турнира.", uz: "Dilnoza ikkita shaxmat musobaqasida g‘olib bo‘lgan." }, hl: "has won" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "experience", ipa: "/ɪkˈspɪə.ri.əns/", pos: "noun",
            def: { en: "something that happens to you and affects how you think or feel", ru: "то, что произошло с человеком и повлияло на его мысли или чувства", uz: "insonning boshidan o‘tgan va uning fikr-tuyg‘ulariga ta’sir qilgan voqea" },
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
            tr: { ru: "один раз, однажды", uz: "bir marta" },
            ex: "I have been to Moscow only once.",
            exTr: { ru: "Я был в Москве всего один раз.", uz: "Men Moskvada faqat bir marta bo‘lganman." },
          },
          {
            w: "twice", ipa: "/twaɪs/", pos: "adverb",
            def: { en: "two times (we don't usually say “two times” in everyday English)", ru: "два раза (в разговорном английском обычно не говорят “two times”)", uz: "ikki marta (so‘zlashuvda odatda “two times” deyilmaydi)" },
            tr: { ru: "дважды", uz: "ikki marta" },
            ex: "She has failed her driving test twice.",
            exTr: { ru: "Она дважды не сдала экзамен по вождению.", uz: "U haydovchilik imtihonidan ikki marta o‘ta olmagan." },
          },
          {
            w: "try", ipa: "/traɪ/", pos: "verb",
            def: { en: "to do or taste something to find out what it is like", ru: "сделать или попробовать что-то, чтобы узнать, каково это", uz: "qandayligini bilish uchun biror narsani qilib yoki tatib ko‘rmoq" },
            tr: { ru: "пробовать", uz: "sinab ko‘rmoq, tatib ko‘rmoq" },
            ex: "She has never tried Japanese food.",
            exTr: { ru: "Она никогда не пробовала японскую кухню.", uz: "U hech qachon yapon taomlarini tatib ko‘rmagan." },
          },
          {
            w: "achieve", ipa: "/əˈtʃiːv/", pos: "verb",
            def: { en: "to succeed in doing something after working hard", ru: "добиться чего-то после больших усилий", uz: "ko‘p mehnatdan so‘ng biror narsaga erishmoq" },
            tr: { ru: "достигать, добиваться", uz: "erishmoq" },
            ex: "He has achieved a lot in his career.",
            exTr: { ru: "Он многого добился в своей карьере.", uz: "U o‘z faoliyatida ko‘p narsaga erishgan." },
          },
          {
            w: "adventure", ipa: "/ədˈven.tʃə/", pos: "noun",
            def: { en: "an exciting and sometimes dangerous experience", ru: "захватывающее, иногда опасное событие или путешествие", uz: "hayajonli, ba’zan xavfli voqea yoki sayohat" },
            tr: { ru: "приключение", uz: "sarguzasht" },
            ex: "Our trip to the mountains was a real adventure.",
            exTr: { ru: "Наша поездка в горы была настоящим приключением.", uz: "Tog‘ga qilgan sayohatimiz haqiqiy sarguzasht bo‘ldi." },
          },
          {
            w: "unforgettable", ipa: "/ˌʌn.fəˈɡet.ə.bəl/", pos: "adjective",
            def: { en: "so good or special that you will always remember it", ru: "настолько хороший или особенный, что запомнится навсегда", uz: "shunchalik yaxshi yoki alohidaki, umrbod esda qoladi" },
            tr: { ru: "незабываемый", uz: "unutilmas" },
            ex: "The view from the top was unforgettable.",
            exTr: { ru: "Вид с вершины был незабываемым.", uz: "Cho‘qqidan ko‘rinadigan manzara unutilmas edi." },
          },
          {
            w: "take part in", ipa: "/teɪk ˈpɑːt ɪn/", pos: "phrase",
            def: { en: "to do an activity together with other people", ru: "участвовать в чём-то вместе с другими людьми", uz: "boshqalar bilan birga biror tadbirda qatnashmoq" },
            tr: { ru: "участвовать в", uz: "qatnashmoq" },
            ex: "Have you ever taken part in a competition?",
            exTr: { ru: "Ты когда-нибудь участвовал в соревновании?", uz: "Siz qachondir musobaqada qatnashganmisiz?" },
          },
          {
            w: "climb", ipa: "/klaɪm/", pos: "verb",
            def: { en: "to go up something, like a mountain or a tree (the b is silent)", ru: "подниматься наверх, например на гору или дерево (b не произносится)", uz: "biror narsaga, masalan, tog‘ yoki daraxtga chiqmoq (b o‘qilmaydi)" },
            tr: { ru: "подниматься, лезть", uz: "chiqmoq, tirmashmoq" },
            ex: "We have climbed Big Chimgan twice.",
            exTr: { ru: "Мы дважды поднимались на Большой Чимган.", uz: "Biz Katta Chimyonga ikki marta chiqqanmiz." },
          },
          {
            w: "ride", ipa: "/raɪd/", pos: "verb",
            def: { en: "to sit on a horse, camel or bike and control it (ride – rode – ridden)", ru: "ехать верхом на лошади, верблюде или велосипеде (ride – rode – ridden)", uz: "ot, tuya yoki velosipedni minib haydamoq (ride – rode – ridden)" },
            tr: { ru: "ездить верхом, кататься", uz: "minmoq" },
            ex: "I've ridden a camel in the Kyzylkum desert.",
            exTr: { ru: "Я катался на верблюде в пустыне Кызылкум.", uz: "Men Qizilqum cho‘lida tuya minganman." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Aziz", voice: "m", text: "Let's play “Have you ever…?” I ask a question, and you answer honestly.", tr: { ru: "Давай сыграем в «Ты когда-нибудь…?». Я задаю вопрос, а ты честно отвечаешь.", uz: "Keling, “Siz qachondir…?” o‘yinini o‘ynaymiz. Men savol beraman, siz rostini aytasiz." } },
          { who: "Sara", voice: "f", text: "OK! You start.", tr: { ru: "Хорошо! Начинай.", uz: "Mayli! Siz boshlang." } },
          { who: "Aziz", voice: "m", text: "Have you ever eaten horse meat?", tr: { ru: "Ты когда-нибудь ела конину?", uz: "Siz qachondir ot go‘shti yeganmisiz?" } },
          { who: "Sara", voice: "f", text: "No, I haven't. Is it popular here?", tr: { ru: "Нет, не ела. Здесь это популярно?", uz: "Yo‘q, yemaganman. Bu yerda u mashhurmi?" } },
          { who: "Aziz", voice: "m", text: "Yes, we make kazy from it. It's delicious. Your turn.", tr: { ru: "Да, из неё делают казы. Это очень вкусно. Твоя очередь.", uz: "Ha, undan qazi qilamiz. Juda mazali. Endi siz." } },
          { who: "Sara", voice: "f", text: "Have you ever been abroad?", tr: { ru: "Ты когда-нибудь был за границей?", uz: "Siz qachondir chet elda bo‘lganmisiz?" } },
          { who: "Aziz", voice: "m", text: "Yes, I have. I've been to Turkey and Kazakhstan. I went to Almaty last spring with my football team.", tr: { ru: "Да, был. Я был в Турции и Казахстане. Прошлой весной я ездил в Алматы со своей футбольной командой.", uz: "Ha, bo‘lganman. Turkiya va Qozog‘istonda bo‘lganman. O‘tgan bahorda futbol jamoam bilan Olmaotaga borganman." } },
          { who: "Sara", voice: "f", text: "Lucky you! What's the most exciting thing you've ever done?", tr: { ru: "Везёт тебе! Что самое захватывающее ты когда-либо делал?", uz: "Omadingiz bor ekan! Hayotingizda qilgan eng hayajonli ishingiz nima?" } },
          { who: "Aziz", voice: "m", text: "Hmm… I've climbed Big Chimgan. It was hard, but the view was unforgettable. And you?", tr: { ru: "Хм… Я поднимался на Большой Чимган. Было тяжело, но вид был незабываемый. А ты?", uz: "Hmm… Katta Chimyonga chiqqanman. Qiyin bo‘ldi, lekin manzara unutilmas edi. Siz-chi?" } },
          { who: "Sara", voice: "f", text: "I've never climbed a mountain, but I've ridden a camel in Morocco!", tr: { ru: "Я никогда не поднималась на гору, но каталась на верблюде в Марокко!", uz: "Men hech qachon toqqa chiqmaganman, lekin Marokashda tuya minganman!" } },
          { who: "Aziz", voice: "m", text: "Really? That's amazing. By the way, where's your brother?", tr: { ru: "Правда? Это потрясающе. Кстати, а где твой брат?", uz: "Rostdanmi? Ajoyib. Aytgancha, akangiz qayerda?" } },
          { who: "Sara", voice: "f", text: "He's gone to Samarkand for the weekend. It's the first time he's travelled alone.", tr: { ru: "Он уехал в Самарканд на выходные. Он впервые путешествует один.", uz: "U dam olish kunlari uchun Samarqandga ketgan. U birinchi marta yolg‘iz sayohat qilyapti." } },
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
            why: { en: "After have / has, use the past participle (V3), not the past form (V2): see – saw – seen.", ru: "После have / has нужна третья форма глагола (V3), а не вторая: see – saw – seen.", uz: "Have / has dan keyin ikkinchi emas, uchinchi shakl (V3) keladi: see – saw – seen." },
          },
          {
            wrong: "I haven't never been to Japan.", right: "I've never been to Japan.",
            why: { en: "Never is already negative. Use have + never, or haven't + ever — not both negatives.", ru: "Never уже отрицание. В русском «я никогда не был» — два отрицания, а в английском только одно: have + never или haven't + ever.", uz: "Never o‘zi inkor. O‘zbekchada “hech qachon bo‘lmaganman” deymiz, ingliz tilida esa bitta inkor bo‘ladi: have + never yoki haven't + ever." },
          },
          {
            wrong: "It's the first time I visit Bukhara.", right: "It's the first time I've visited Bukhara.",
            why: { en: "After It's the first time, English uses the Present Perfect, even though you are doing it now.", ru: "После It's the first time в английском нужен Present Perfect, хотя по-русски мы говорим «я впервые посещаю».", uz: "It's the first time dan keyin Present Perfect kerak, garchi o‘zbekchada “birinchi marta kelyapman” desak ham." },
          },
          {
            wrong: "This is the most beautiful place I ever saw.", right: "This is the most beautiful place I've ever seen.",
            why: { en: "After a superlative (the best, the most …) we normally use ever + Present Perfect, because we mean “in my whole life up to now”.", ru: "После превосходной степени (the best, the most …) обычно используется ever + Present Perfect: имеется в виду «за всю мою жизнь до сих пор».", uz: "Orttirma darajadan keyin (the best, the most …) odatda ever + Present Perfect ishlatiladi: “hozirgacha butun hayotimda” degan ma’no." },
          },
          {
            wrong: "She has been in London three times.", right: "She has been to London three times.",
            why: { en: "For visits, say been to a place. It means she went there and came back.", ru: "О поездках говорят been to + место: она ездила туда и вернулась.", uz: "Sayohat haqida been to + joy deyiladi: u o‘sha yerga borib, qaytib kelgan." },
          },
        ],
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e1", kind: "match",
          instr: { en: "Match each verb with its past form and past participle (V3).", ru: "Соедините каждый глагол с его второй и третьей формами.", uz: "Har bir fe’lni uning ikkinchi va uchinchi shakllari bilan moslashtiring." },
          pairs: [
            { en: "be", m: { en: "was / were – been", ru: "was / were – been", uz: "was / were – been" } },
            { en: "go", m: { en: "went – gone", ru: "went – gone", uz: "went – gone" } },
            { en: "see", m: { en: "saw – seen", ru: "saw – seen", uz: "saw – seen" } },
            { en: "eat", m: { en: "ate – eaten", ru: "ate – eaten", uz: "ate – eaten" } },
            { en: "fly", m: { en: "flew – flown", ru: "flew – flown", uz: "flew – flown" } },
            { en: "ride", m: { en: "rode – ridden", ru: "rode – ridden", uz: "rode – ridden" } },
          ],
          hint: { en: "The last word in each pair is the form used after have / has.", ru: "Последнее слово в каждой паре — это форма, которая ставится после have / has.", uz: "Har bir juftlikdagi oxirgi so‘z — have / has dan keyin keladigan shakl." },
          why: { en: "be – was / were – been, go – went – gone, see – saw – seen, eat – ate – eaten, fly – flew – flown, ride – rode – ridden.", ru: "be – was / were – been, go – went – gone, see – saw – seen, eat – ate – eaten, fly – flew – flown, ride – rode – ridden.", uz: "be – was / were – been, go – went – gone, see – saw – seen, eat – ate – eaten, fly – flew – flown, ride – rode – ridden." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e2", kind: "fill",
          instr: { en: "Complete the sentence with the Present Perfect.", ru: "Дополните предложение, используя Present Perfect.", uz: "Gapni Present Perfect yordamida to‘ldiring." },
          prompt: "My parents ___ (never / be) to Europe.",
          answer: ["have never been", "'ve never been"],
          tr: { ru: "Мои родители никогда не были в Европе.", uz: "Ota-onam hech qachon Yevropada bo‘lishmagan." },
          hint: { en: "My parents = they. Never goes between have / has and V3.", ru: "My parents = they. Never ставится между have / has и V3.", uz: "My parents = they. Never have / has bilan V3 orasida turadi." },
          why: { en: "They + have + never + been: My parents have never been to Europe. Been is the V3 of be.", ru: "They + have + never + been: My parents have never been to Europe. Been — третья форма глагола be.", uz: "They + have + never + been: My parents have never been to Europe. Been — be fe’lining uchinchi shakli." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e3", kind: "order", instr: ORDER_Q,
          words: ["Have", "you", "ever", "been", "to", "Samarkand?"], extra: ["went"],
          tr: { ru: "Ты когда-нибудь был в Самарканде?", uz: "Siz qachondir Samarqandda bo‘lganmisiz?" },
          hint: { en: "Ever comes after the subject. Which word is V3?", ru: "Ever стоит после подлежащего. Какое слово — третья форма глагола?", uz: "Ever egadan keyin keladi. Qaysi so‘z fe’lning uchinchi shakli?" },
          why: { en: "Have + you + ever + V3: Have you ever been to Samarkand? Went is the Past Simple form, so it cannot follow have.", ru: "Have + you + ever + V3: Have you ever been to Samarkand? Went — форма Past Simple, после have она не ставится.", uz: "Have + you + ever + V3: Have you ever been to Samarkand? Went — Past Simple shakli, u have dan keyin kelmaydi." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e4", kind: "mc", instr: CHOOSE,
          prompt: "Ali ___ his leg when he was ten.",
          options: ["broke", "has broken", "has broke", "breaks"], answer: 0,
          wrong: {
            1: { en: "The Present Perfect cannot be used with a finished time like when he was ten.", ru: "Present Perfect не употребляется с законченным временем, таким как when he was ten.", uz: "Present Perfect when he was ten kabi tugagan vaqt bilan ishlatilmaydi." },
            2: { en: "Broke is not a past participle (the V3 is broken), and the time here is finished anyway.", ru: "Broke — не третья форма (V3 — broken), к тому же время здесь законченное.", uz: "Broke — uchinchi shakl emas (V3 — broken), bundan tashqari bu yerda vaqt tugagan." },
          },
          hint: { en: "Look at the time expression: is that time finished?", ru: "Посмотрите на обстоятельство времени: это время уже закончилось?", uz: "Vaqt ifodasiga qarang: bu vaqt tugaganmi?" },
          why: { en: "When he was ten is a finished time in the past, so we use the Past Simple: broke.", ru: "When he was ten — законченный период в прошлом, поэтому нужен Past Simple: broke.", uz: "When he was ten — o‘tmishdagi tugagan davr, shuning uchun Past Simple ishlatiladi: broke." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e5", kind: "fix", instr: FIX,
          sentence: "She has never ate sushi before.", at: 3, answer: ["eaten"],
          hint: { en: "Check the verb after has never. Is it V2 or V3?", ru: "Проверьте глагол после has never: это вторая или третья форма?", uz: "Has never dan keyingi fe’lni tekshiring: bu ikkinchi shaklmi yoki uchinchi?" },
          why: { en: "Eat – ate – eaten. The Present Perfect needs V3: She has never eaten sushi before.", ru: "Eat – ate – eaten. Для Present Perfect нужна третья форма: She has never eaten sushi before.", uz: "Eat – ate – eaten. Present Perfect uchun uchinchi shakl kerak: She has never eaten sushi before." },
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
          hint: { en: "Look for finished time expressions. Can they go with the Present Perfect?", ru: "Найдите указания на законченное время. Можно ли использовать с ними Present Perfect?", uz: "Tugagan vaqtni bildiruvchi so‘zlarni toping. Ular bilan Present Perfect ishlatish mumkinmi?" },
          why: { en: "In 2018 and last summer are finished times, so those sentences need the Past Simple: I met her in 2018. We visited Khiva last summer.", ru: "In 2018 и last summer — законченное время, поэтому в этих предложениях нужен Past Simple: I met her in 2018. We visited Khiva last summer.", uz: "In 2018 va last summer — tugagan vaqt, shuning uchun bu gaplarda Past Simple kerak: I met her in 2018. We visited Khiva last summer." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e7", kind: "listen", instr: LISTEN,
          say: "I've been to Turkey twice, but I've never been to Egypt. My brother went there last year.",
          prompt: "Who has been to Egypt?",
          options: ["The speaker", "The speaker's brother", "Both of them", "Nobody"], answer: 1,
          hint: { en: "Listen for never and for the Past Simple verb went.", ru: "Обратите внимание на слово never и на глагол в Past Simple — went.", uz: "Never so‘ziga va Past Simple shaklidagi went fe’liga e’tibor bering." },
          why: { en: "The speaker has never been to Egypt, but the speaker's brother went there last year.", ru: "Говорящий никогда не был в Египте (I've never been), а его брат ездил туда в прошлом году (went there last year).", uz: "So‘zlovchi Misrda hech qachon bo‘lmagan (I've never been), akasi esa o‘tgan yili u yerga borgan (went there last year)." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e8", kind: "dict", instr: DICT,
          say: "She has never seen the sea.",
          answer: ["She has never seen the sea.", "She's never seen the sea."],
          hint: { en: "Present Perfect: has + never + the V3 of see.", ru: "Present Perfect: has + never + третья форма глагола see.", uz: "Present Perfect: has + never + see fe’lining uchinchi shakli." },
          why: { en: "See – saw – seen. After has we use the third form: She has never seen the sea.", ru: "See – saw – seen. После has используется третья форма: She has never seen the sea.", uz: "See – saw – seen. Has dan keyin uchinchi shakl ishlatiladi: She has never seen the sea." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e9", kind: "mc", instr: CHOOSE,
          prompt: "Madina isn't at home. She has ___ to the market. She'll be back in an hour.",
          options: ["gone", "been", "went"], answer: 0,
          wrong: {
            1: { en: "Been means she went and came back. But she isn't at home, so she is still at the market.", ru: "Been значит, что она сходила и вернулась. Но её нет дома — значит, она всё ещё на рынке.", uz: "Been — u borib, qaytib kelgan degani. Lekin u uyda yo‘q, demak hali bozorda." },
            2: { en: "Went is V2. After has we need V3.", ru: "Went — вторая форма. После has нужна третья.", uz: "Went — ikkinchi shakl. Has dan keyin uchinchi shakl kerak." },
          },
          hint: { en: "Is Madina here now or not?", ru: "Мадина сейчас здесь или нет?", uz: "Madina hozir shu yerdami yoki yo‘qmi?" },
          why: { en: "She is not here now — she is still at the market — so we use gone: She has gone to the market.", ru: "Её сейчас нет — она всё ещё на рынке, поэтому gone: She has gone to the market.", uz: "U hozir bu yerda emas — hali bozorda, shuning uchun gone: She has gone to the market." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e10", kind: "mc", instr: CHOOSE,
          prompt: "She's tried horse riding twice. Here 's means…",
          options: ["has", "is", "was"], answer: 0,
          wrong: {
            1: { en: "She is tried is not English. 's is is only before an adjective, a noun or -ing.", ru: "She is tried — так нельзя. 's = is только перед прилагательным, существительным или -ing.", uz: "She is tried — noto‘g‘ri. 's = is faqat sifat, ot yoki -ing oldidan." },
          },
          hint: { en: "Look at the next word: tried is V3.", ru: "Посмотрите на следующее слово: tried — это V3.", uz: "Keyingi so‘zga qarang: tried — bu V3." },
          why: { en: "'s + V3 = has + V3 (Present Perfect): She has tried horse riding twice.", ru: "'s + V3 = has + V3 (Present Perfect): She has tried horse riding twice.", uz: "'s + V3 = has + V3 (Present Perfect): She has tried horse riding twice." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e11", kind: "match",
          instr: { en: "Match each sentence with its meaning.", ru: "Соедините каждое предложение с его значением.", uz: "Har bir gapni uning ma’nosi bilan moslashtiring." },
          pairs: [
            { en: "Timur has been to Moscow.", m: { en: "He went there once or more and came back.", ru: "Он ездил туда (один или несколько раз) и вернулся.", uz: "U u yerga (bir yoki bir necha marta) borib, qaytib kelgan." } },
            { en: "Timur has gone to Moscow.", m: { en: "He is in Moscow now or on the way there.", ru: "Он сейчас в Москве или едет туда.", uz: "U hozir Moskvada yoki u yerga ketyapti." } },
            { en: "Timur has never been to Moscow.", m: { en: "He doesn't know Moscow at all.", ru: "Он совсем не знает Москву: ни разу там не был.", uz: "U Moskvani umuman bilmaydi: u yerda bir marta ham bo‘lmagan." } },
            { en: "Timur went to Moscow last year.", m: { en: "We know when his trip happened.", ru: "Мы знаем, когда была поездка.", uz: "Sayohat qachon bo‘lganini bilamiz." } },
          ],
          hint: { en: "been = and came back; gone = is there now; a finished time = Past Simple.", ru: "been — и вернулся; gone — сейчас там; законченное время — Past Simple.", uz: "been — qaytib kelgan; gone — hozir o‘sha yerda; tugagan vaqt — Past Simple." },
          why: { en: "Been to = a visit that is over; gone to = he is away now; never been = no experience; went + last year = a finished time.", ru: "Been to — поездка уже позади; gone to — его сейчас нет; never been — такого опыта нет; went + last year — законченное время.", uz: "Been to — sayohat tugagan; gone to — u hozir yo‘q; never been — bunday tajriba yo‘q; went + last year — tugagan vaqt." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e12", kind: "fill", instr: FILL_VERB,
          prompt: "This is the most interesting book I've ever ___ (read).",
          answer: ["read"],
          tr: { ru: "Это самая интересная книга, которую я когда-либо читал.", uz: "Bu men o‘qigan eng qiziqarli kitob." },
          hint: { en: "Superlative + I've ever + V3. read – read – read (the V2 and V3 sound /red/).", ru: "Превосходная степень + I've ever + V3. read – read – read (вторая и третья формы читаются /red/).", uz: "Orttirma daraja + I've ever + V3. read – read – read (ikkinchi va uchinchi shakllar /red/ deb o‘qiladi)." },
          why: { en: "After I've ever we need V3: the most interesting book I've ever read. The spelling doesn't change, only the sound.", ru: "После I've ever нужна третья форма: the most interesting book I've ever read. Написание не меняется, меняется только произношение.", uz: "I've ever dan keyin V3 kerak: the most interesting book I've ever read. Yozilishi o‘zgarmaydi, faqat talaffuzi o‘zgaradi." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e13", kind: "fill", instr: FILL_VERB,
          prompt: "I'm so nervous! It's the first time I ___ (fly) on a plane.",
          answer: ["have flown", "'ve flown"],
          tr: { ru: "Я так волнуюсь! Я впервые лечу на самолёте.", uz: "Juda hayajondaman! Birinchi marta samolyotda uchyapman." },
          hint: { en: "It's the first time + Present Perfect. fly – flew – flown.", ru: "It's the first time + Present Perfect. fly – flew – flown.", uz: "It's the first time + Present Perfect. fly – flew – flown." },
          why: { en: "English uses the Present Perfect after It's the first time: It's the first time I have flown on a plane — not I fly or I am flying.", ru: "После It's the first time в английском нужен Present Perfect: It's the first time I have flown on a plane, а не I fly или I am flying.", uz: "It's the first time dan keyin Present Perfect kerak: It's the first time I have flown on a plane — I fly yoki I am flying emas." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e14", kind: "order", instr: ORDER_Q,
          words: ["What's", "the", "most", "exciting", "thing", "you've", "ever", "done?"], extra: ["did"],
          tr: { ru: "Что самое захватывающее ты когда-либо делал?", uz: "Hayotingizda qilgan eng hayajonli ishingiz nima?" },
          hint: { en: "What's + the most … + noun + you've ever + V3?", ru: "What's + the most … + существительное + you've ever + V3?", uz: "What's + the most … + ot + you've ever + V3?" },
          why: { en: "A superlative question about experience: What's the most exciting thing you've ever done? Did is not needed: we have you've.", ru: "Вопрос о самом ярком опыте: What's the most exciting thing you've ever done? Did не нужен: у нас уже есть you've.", uz: "Eng yorqin tajriba haqida savol: What's the most exciting thing you've ever done? Did kerak emas: bizda you've bor." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e15", kind: "fix", instr: FIX,
          sentence: "This is the best cake I have ever ate.", at: 8, answer: ["eaten"],
          hint: { en: "After have ever we need V3.", ru: "После have ever нужна третья форма.", uz: "Have ever dan keyin V3 kerak." },
          why: { en: "eat – ate – eaten: This is the best cake I have ever eaten.", ru: "eat – ate – eaten: This is the best cake I have ever eaten.", uz: "eat – ate – eaten: This is the best cake I have ever eaten." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e16", kind: "listen", instr: LISTEN,
          say: "Have I been to Moscow? Yes, twice. The first time was in 2015, with my school, and I went again last winter to visit my aunt.",
          prompt: "How many times has the speaker been to Moscow?",
          options: ["Once", "Twice", "Three times", "Never"], answer: 1,
          wrong: {
            0: { en: "Listen again: the speaker talks about the first time and then about going again.", ru: "Послушайте ещё раз: говорящий рассказывает про первый раз, а потом про ещё одну поездку.", uz: "Yana tinglang: so‘zlovchi birinchi safar va yana bir safar haqida gapiradi." },
          },
          hint: { en: "Listen for twice, the first time and again.", ru: "Обратите внимание на twice, the first time и again.", uz: "Twice, the first time va again so‘zlariga e’tibor bering." },
          why: { en: "The speaker says “Yes, twice”: in 2015 with the school and last winter to visit an aunt. The details use the Past Simple (was, went).", ru: "Говорящий отвечает «Yes, twice»: в 2015 году со школой и прошлой зимой к тёте. Детали — в Past Simple (was, went).", uz: "So‘zlovchi “Yes, twice” deydi: 2015-yilda maktab bilan va o‘tgan qishda xolasinikiga. Tafsilotlar Past Simple da (was, went)." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "b1-pp-e17", kind: "dict", instr: DICT,
          say: "It's the first time I've ridden a camel.",
          answer: ["It's the first time I've ridden a camel.", "It is the first time I have ridden a camel.", "It's the first time I have ridden a camel.", "It is the first time I've ridden a camel."],
          hint: { en: "It's the first time + I've + the V3 of ride.", ru: "It's the first time + I've + третья форма ride.", uz: "It's the first time + I've + ride ning uchinchi shakli." },
          why: { en: "ride – rode – ridden. After It's the first time we use the Present Perfect: I've ridden.", ru: "ride – rode – ridden. После It's the first time используется Present Perfect: I've ridden.", uz: "ride – rode – ridden. It's the first time dan keyin Present Perfect ishlatiladi: I've ridden." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Use the short forms I've, she's, he's — they sound natural. Then answer each question about yourself.",
          ru: "Послушайте и повторите. Используйте краткие формы I've, she's, he's — так звучит естественно. Затем ответьте на каждый вопрос о себе.",
          uz: "Tinglang va takrorlang. I've, she's, he's qisqa shakllaridan foydalaning — bu tabiiy eshitiladi. Keyin har bir savolga o‘zingiz haqingizda javob bering.",
        },
        lines: [
          { voice: "f", text: "Have you ever been abroad?", tr: { ru: "Ты когда-нибудь был за границей?", uz: "Siz qachondir chet elda bo‘lganmisiz?" } },
          { voice: "m", text: "Yes, I've been to Turkey twice.", tr: { ru: "Да, я дважды был в Турции.", uz: "Ha, Turkiyada ikki marta bo‘lganman." } },
          { voice: "f2", text: "I've never ridden a horse, but I'd like to.", tr: { ru: "Я никогда не ездила верхом, но хотела бы.", uz: "Men hech qachon ot minmaganman, lekin minib ko‘rgim keladi." } },
          { voice: "m2", text: "It's the best plov I've ever eaten.", tr: { ru: "Это лучший плов, который я когда-либо ел.", uz: "Bu men yegan eng mazali palov." } },
          { voice: "f", text: "She's gone to Bukhara. It's the first time she's travelled alone.", tr: { ru: "Она уехала в Бухару. Она впервые путешествует одна.", uz: "U Buxoroga ketgan. U birinchi marta yolg‘iz sayohat qilyapti." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write about your life experiences (100–130 words). Include: two things you have done (and one detail about each in the Past Simple), one thing you have never done but would like to do, and “the best … I've ever …”.",
          ru: "Напишите о своём жизненном опыте (100–130 слов). Включите: две вещи, которые вы делали (и одну деталь о каждой в Past Simple), одну вещь, которую вы никогда не делали, но хотели бы, и фразу «the best … I've ever …».",
          uz: "Hayotiy tajribangiz haqida yozing (100–130 so‘z). Quyidagilarni kiriting: qilgan ikkita ishingiz (har biri haqida Past Simple da bitta tafsilot), hech qachon qilmagan, lekin qilishni xohlagan bitta ishingiz va “the best … I've ever …” iborasi.",
        },
        tips: [
          { en: "Start each experience with the Present Perfect, then give details (when, where, with whom) in the Past Simple.", ru: "Начинайте каждый пункт с Present Perfect, а детали (когда, где, с кем) давайте в Past Simple.", uz: "Har bir tajribani Present Perfect bilan boshlang, tafsilotlarni (qachon, qayerda, kim bilan) Past Simple da bering." },
          { en: "Check every V3: been, seen, eaten, flown, ridden, won.", ru: "Проверьте каждую третью форму: been, seen, eaten, flown, ridden, won.", uz: "Har bir V3 ni tekshiring: been, seen, eaten, flown, ridden, won." },
          { en: "Use never without not: I've never tried…", ru: "Never — без not: I've never tried…", uz: "Never ni not siz ishlating: I've never tried…" },
        ],
        model: "I haven't travelled much, but I've had some unforgettable experiences. I've been to Samarkand three times. The last time, I went there with my class in April, and we saw the Registan at night. It was the most beautiful place I've ever visited. I've also taken part in a national chess competition. I played seven games and won four of them, so I was very proud. My grandfather taught me to play when I was six. However, I've never been abroad, and I've never flown on a plane. My dream is to visit Japan one day, because I love Japanese films and I want to try real sushi. Maybe I'll go there after I finish university. What about you? Have you ever been abroad?",
        modelTr: {
          ru: "Я мало путешествовал, но у меня было несколько незабываемых впечатлений. Я был в Самарканде три раза. В последний раз я ездил туда с классом в апреле, и мы видели Регистан ночью. Это было самое красивое место, которое я когда-либо посещал. Ещё я участвовал в национальном шахматном турнире. Я сыграл семь партий и выиграл четыре из них, поэтому очень гордился собой. Дедушка научил меня играть, когда мне было шесть. Однако я никогда не был за границей и никогда не летал на самолёте. Моя мечта — однажды побывать в Японии, потому что я люблю японские фильмы и хочу попробовать настоящие суши. Может быть, я поеду туда после окончания университета. А ты? Ты когда-нибудь был за границей?",
          uz: "Men ko‘p sayohat qilmaganman, lekin bir nechta unutilmas taassurotlarim bor. Samarqandda uch marta bo‘lganman. Oxirgi safar aprel oyida sinfim bilan borganman va Registonni kechasi ko‘rganmiz. Bu men ko‘rgan eng go‘zal joy edi. Shuningdek, respublika shaxmat musobaqasida qatnashganman. Yetti o‘yin o‘ynab, to‘rttasida g‘alaba qozondim, shuning uchun juda faxrlandim. Bobom menga olti yoshimda o‘ynashni o‘rgatgan. Biroq men hech qachon chet elda bo‘lmaganman va samolyotda uchmaganman. Orzuim — bir kun Yaponiyaga borish, chunki men yapon filmlarini yaxshi ko‘raman va haqiqiy sushini tatib ko‘rmoqchiman. Balki universitetni tugatgach, u yerga borarman. Sizchi? Siz qachondir chet elda bo‘lganmisiz?",
        },
      },
    ],
    quiz: [
      {
        id: "b1-pp-q1", kind: "mc", instr: CHOOSE,
        prompt: "___ you ever eaten kazy?",
        options: ["Have", "Did", "Are", "Has"], answer: 0,
        hint: { en: "ever + V3 (eaten) → Present Perfect with you.", ru: "ever + V3 (eaten) → Present Perfect с you.", uz: "ever + V3 (eaten) → you bilan Present Perfect." },
        why: { en: "Have you ever + V3? is the question about experience. Has is for he / she / it.", ru: "Have you ever + V3? — вопрос об опыте. Has используется с he / she / it.", uz: "Have you ever + V3? — tajriba haqidagi savol. Has he / she / it bilan ishlatiladi." },
      },
      {
        id: "b1-pp-q2", kind: "fill", instr: FILL_VERB,
        prompt: "It's the worst film I have ever ___ (see).",
        answer: ["seen"],
        tr: { ru: "Это худший фильм, который я когда-либо видел.", uz: "Bu men ko‘rgan eng yomon film." },
        hint: { en: "see – saw – ?", ru: "see – saw – ?", uz: "see – saw – ?" },
        why: { en: "Superlative + have ever + V3: the worst film I have ever seen.", ru: "Превосходная степень + have ever + V3: the worst film I have ever seen.", uz: "Orttirma daraja + have ever + V3: the worst film I have ever seen." },
      },
      {
        id: "b1-pp-q3", kind: "fix", instr: FIX,
        sentence: "My brother has never rode a horse.", at: 4, answer: ["ridden"],
        hint: { en: "After has never we need V3. ride – rode – ?", ru: "После has never нужна третья форма. ride – rode – ?", uz: "Has never dan keyin V3 kerak. ride – rode – ?" },
        why: { en: "Rode is V2. The Present Perfect needs V3: My brother has never ridden a horse.", ru: "Rode — вторая форма. Для Present Perfect нужна третья: My brother has never ridden a horse.", uz: "Rode — ikkinchi shakl. Present Perfect uchun uchinchi shakl kerak: My brother has never ridden a horse." },
      },
      {
        id: "b1-pp-q4", kind: "mc", instr: CHOOSE,
        prompt: "Where's Olga? — She's ___ to the bank. She'll be back soon.",
        options: ["gone", "been", "go"], answer: 0,
        hint: { en: "Olga is not here now.", ru: "Ольги сейчас здесь нет.", uz: "Olga hozir bu yerda emas." },
        why: { en: "She is at the bank now, so: She's gone to the bank.", ru: "Она сейчас в банке, поэтому: She's gone to the bank.", uz: "U hozir bankda, shuning uchun: She's gone to the bank." },
      },
      {
        id: "b1-pp-q5", kind: "order", instr: ORDER,
        words: ["It's", "the", "first", "time", "I've", "tried", "horse", "meat."],
        tr: { ru: "Я впервые пробую конину.", uz: "Men birinchi marta ot go‘shtini tatib ko‘ryapman." },
        hint: { en: "It's the first time + I've + V3.", ru: "It's the first time + I've + V3.", uz: "It's the first time + I've + V3." },
        why: { en: "It's the first time I've tried horse meat. — Present Perfect after It's the first time.", ru: "It's the first time I've tried horse meat. — Present Perfect после It's the first time.", uz: "It's the first time I've tried horse meat. — It's the first time dan keyin Present Perfect." },
      },
    ],
  },
];
