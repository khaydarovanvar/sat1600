/* English Academy · unit b1-u5 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "b1-cond2", level: "b1", unit: "b1-u5", title: "Second conditional",
    mins: 20, skills: ["grammar", "vocabulary", "listening"],
    goal: {
      en: "You will be able to talk about imagined, unreal or unlikely situations with if + past simple and would, give advice with If I were you, and choose between the first and the second conditional.",
      ru: "Вы научитесь говорить о воображаемых, нереальных или маловероятных ситуациях с помощью if + Past Simple и would, давать советы с If I were you и выбирать между первым и вторым условным.",
      uz: "Siz if + Past Simple va would yordamida xayoliy, haqiqiy bo‘lmagan yoki ehtimoli kam vaziyatlar haqida gapirishni, If I were you bilan maslahat berishni hamda birinchi va ikkinchi tur shart gaplar orasida tanlashni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "If + past simple, would + verb", ru: "If + Past Simple, would + глагол", uz: "If + Past Simple, would + fe’l" },
        body: {
          en: "We use the second conditional to imagine a situation that is not true now, or that probably won't happen in the future. The verb after if is in the past simple, but the meaning is NOT past: it is present or future. In the other part we use would + the base verb. If I had a car, I would drive to work. (I don't have a car.) If I won the lottery, I'd travel round the world. (I probably won't win.) Instead of would you can use could (= would be able to) or might (= would perhaps).",
          ru: "Второе условное (second conditional) используется, чтобы представить ситуацию, которая сейчас не соответствует действительности или вряд ли случится в будущем. Глагол после if стоит в Past Simple, но смысл НЕ прошедший: речь о настоящем или будущем. В другой части используется would + начальная форма глагола. If I had a car, I would drive to work (Если бы у меня была машина, я бы ездил на работу на ней — но машины нет). If I won the lottery, I'd travel round the world (Если бы я выиграл в лотерею, я бы поехал в кругосветное путешествие — но это вряд ли). Вместо would можно сказать could (= смог бы) или might (= возможно, бы).",
          uz: "Ikkinchi tur shart gap (second conditional) hozir haqiqatga to‘g‘ri kelmaydigan yoki kelajakda bo‘lishi qiyin bo‘lgan vaziyatni tasavvur qilish uchun ishlatiladi. If dan keyingi fe’l Past Simple da bo‘ladi, lekin ma’nosi o‘tgan zamon EMAS: gap hozirgi yoki kelajak haqida. Ikkinchi qismda would + fe’lning asosiy shakli ishlatiladi. If I had a car, I would drive to work (Mashinam bo‘lganida, ishga mashinada borardim — lekin mashinam yo‘q). If I won the lottery, I'd travel round the world (Lotereyada yutsam edi, dunyo bo‘ylab sayohat qilardim — lekin bu dargumon). Would o‘rniga could (= qila olardim) yoki might (= balki … qilardim) ham ishlatish mumkin.",
        },
        rules: [
          { en: "+ If I had more time, I would learn to play the guitar.", ru: "+ If I had more time, I would learn to play the guitar.", uz: "+ If I had more time, I would learn to play the guitar." },
          { en: "− If she didn't live so far away, we would see her more often. / I wouldn't buy that phone.", ru: "− If she didn't live so far away, we would see her more often. / I wouldn't buy that phone.", uz: "− If she didn't live so far away, we would see her more often. / I wouldn't buy that phone." },
          { en: "? What would you do if you found a lot of money? Would you tell the police?", ru: "? What would you do if you found a lot of money? Would you tell the police?", uz: "? What would you do if you found a lot of money? Would you tell the police?" },
          { en: "Short form: would → 'd (I'd, you'd, she'd); would not → wouldn't.", ru: "Краткая форма: would → 'd (I'd, you'd, she'd); would not → wouldn't.", uz: "Qisqa shakl: would → 'd (I'd, you'd, she'd); would not → wouldn't." },
          { en: "could / might: If I spoke Chinese, I could work in Beijing. If you asked him, he might say yes.", ru: "could / might: If I spoke Chinese, I could work in Beijing. If you asked him, he might say yes.", uz: "could / might: If I spoke Chinese, I could work in Beijing. If you asked him, he might say yes." },
        ],
        pattern: "If + past simple, would / could / might + base verb",
      },
      {
        t: "explain",
        head: { en: "If I were you… and never would after if", ru: "If I were you… и никогда would после if", uz: "If I were you… va if dan keyin hech qachon would emas" },
        body: {
          en: "With be, we often use were for all persons in the second conditional: If I were rich…, If she were here… In everyday speech people also say was (If I was rich), but If I were you is a fixed phrase for giving advice: If I were you, I'd call her. The most important rule: would goes in the result part, NOT in the if-part. If I would have… is wrong. As in other conditionals, put a comma when the if-part comes first; no comma when it comes second.",
          ru: "С глаголом be во втором условном часто используется were для всех лиц: If I were rich…, If she were here… В разговорной речи говорят и was (If I was rich), но If I were you — это устойчивая фраза для совета: If I were you, I'd call her (На твоём месте я бы ей позвонил). Самое важное правило: would ставится в части с результатом, а НЕ в части с if. If I would have… — ошибка (в русском «бы» есть в обеих частях, а в английском — только в одной!). Как и в других условных предложениях, запятая ставится, если часть с if стоит первой; если второй — запятой нет.",
          uz: "Be fe’li bilan ikkinchi tur shart gapda ko‘pincha barcha shaxslar uchun were ishlatiladi: If I were rich…, If she were here… So‘zlashuvda was ham deyiladi (If I was rich), lekin If I were you — maslahat berish uchun turg‘un ibora: If I were you, I'd call her (Sening o‘rningda bo‘lsam, unga qo‘ng‘iroq qilardim). Eng muhim qoida: would natija qismida turadi, if qismida EMAS. If I would have… — xato. Boshqa shart gaplardagi kabi, if qismi birinchi kelsa vergul qo‘yiladi; ikkinchi kelsa — vergul yo‘q.",
        },
        rules: [
          { en: "be → were for all persons: If he were taller, he would play basketball.", ru: "be → were для всех лиц: If he were taller, he would play basketball.", uz: "be → barcha shaxslar uchun were: If he were taller, he would play basketball." },
          { en: "Advice: If I were you, I'd (I would) / I wouldn't… If I were you, I wouldn't lend him money.", ru: "Совет: If I were you, I'd (I would) / I wouldn't… If I were you, I wouldn't lend him money.", uz: "Maslahat: If I were you, I'd (I would) / I wouldn't… If I were you, I wouldn't lend him money." },
          { en: "NOT If I would know… → If I knew the answer, I would tell you.", ru: "НЕ If I would know… → If I knew the answer, I would tell you.", uz: "If I would know… — XATO → If I knew the answer, I would tell you." },
          { en: "Comma: If I had time, I'd help. · I'd help if I had time.", ru: "Запятая: If I had time, I'd help. · I'd help if I had time.", uz: "Vergul: If I had time, I'd help. · I'd help if I had time." },
        ],
        pattern: "If I were you, I'd / I wouldn't + verb",
      },
      {
        t: "explain",
        head: { en: "First or second conditional? It depends how likely it is", ru: "Первое или второе условное? Зависит от вероятности", uz: "Birinchi yoki ikkinchi tur? Ehtimolga bog‘liq" },
        body: {
          en: "Both conditionals can talk about the future. The difference is how real the situation feels to the speaker. First conditional (if + present, will): a real possibility. If it rains tomorrow, I'll stay at home. Second conditional (if + past, would): imagined, impossible now, or very unlikely. If it snowed in July, I'd be very surprised. Compare: If I have time tonight, I'll call you (maybe I will have time) and If I had time, I'd call you more often (but I don't have time). Do NOT use the second conditional for things that are always true (that is the zero conditional) or for real plans.",
          ru: "Оба условных предложения могут говорить о будущем. Разница в том, насколько реальной ситуация кажется говорящему. Первое условное (if + настоящее время, will): реальная возможность. If it rains tomorrow, I'll stay at home. Второе условное (if + прошедшее время, would): воображаемое, невозможное сейчас или очень маловероятное. If it snowed in July, I'd be very surprised. Сравните: If I have time tonight, I'll call you (может быть, время будет) и If I had time, I'd call you more often (но времени нет). НЕ используйте второе условное для того, что верно всегда (это нулевое условное), и для реальных планов.",
          uz: "Ikkala shart gap ham kelajak haqida gapira oladi. Farq — vaziyat so‘zlovchiga qanchalik haqiqiy tuyulishida. Birinchi tur (if + hozirgi zamon, will): haqiqiy imkoniyat. If it rains tomorrow, I'll stay at home. Ikkinchi tur (if + o‘tgan zamon, would): xayoliy, hozir imkonsiz yoki ehtimoli juda kam. If it snowed in July, I'd be very surprised. Solishtiring: If I have time tonight, I'll call you (balki vaqtim bo‘lar) va If I had time, I'd call you more often (lekin vaqtim yo‘q). Doim to‘g‘ri bo‘ladigan narsalar (bu nol shart gap) va haqiqiy rejalar uchun ikkinchi tur ishlatilMAYDI.",
        },
        rules: [
          { en: "Real / possible → if + present, will: If I pass the exam, I'll celebrate.", ru: "Реально / возможно → if + настоящее, will: If I pass the exam, I'll celebrate.", uz: "Haqiqiy / mumkin → if + hozirgi zamon, will: If I pass the exam, I'll celebrate." },
          { en: "Imagined / unlikely → if + past, would: If I became president, I'd make school free for everyone.", ru: "Воображаемое / маловероятное → if + прошедшее, would: If I became president, I'd make school free for everyone.", uz: "Xayoliy / ehtimoli kam → if + o‘tgan zamon, would: If I became president, I'd make school free for everyone." },
          { en: "The same situation can be either: the speaker chooses. If I see Aziz, I'll tell him (I often see him). If I saw a lion in the street, I'd run (very unlikely).", ru: "Одна и та же ситуация может быть любой: выбирает говорящий. If I see Aziz, I'll tell him (я его часто вижу). If I saw a lion in the street, I'd run (очень маловероятно).", uz: "Bitta vaziyat ikkalasi ham bo‘lishi mumkin: so‘zlovchi tanlaydi. If I see Aziz, I'll tell him (uni tez-tez ko‘raman). If I saw a lion in the street, I'd run (ehtimoli juda kam)." },
        ],
        pattern: "possible → if + present, will · unlikely → if + past, would",
      },
      {
        t: "examples",
        items: [
          {
            en: "If I had more free time, I would learn to play the dutar.", tr: { ru: "Если бы у меня было больше свободного времени, я бы научился играть на дутаре.", uz: "Bo‘sh vaqtim ko‘proq bo‘lganida, dutor chalishni o‘rganardim." }, hl: "If I had more free time",
            note: { en: "had is past in form, but the meaning is present: I don't have much free time now.", ru: "had — форма прошедшего времени, но смысл настоящий: сейчас у меня мало свободного времени.", uz: "had — o‘tgan zamon shakli, lekin ma’no hozirgi: hozir bo‘sh vaqtim kam." },
          },
          { en: "If we lived in Samarkand, we would visit the Registan every weekend.", tr: { ru: "Если бы мы жили в Самарканде, мы бы каждые выходные ходили на Регистан.", uz: "Samarqandda yashaganimizda, har dam olish kuni Registonga borardik." }, hl: "we would visit" },
          { en: "What would you do if you won a million dollars?", tr: { ru: "Что бы ты сделал, если бы выиграл миллион долларов?", uz: "Million dollar yutib olsang, nima qilarding?" }, hl: "What would you do" },
          {
            en: "If I were you, I'd talk to your teacher about it.", tr: { ru: "На твоём месте я бы поговорил об этом с учителем.", uz: "Sening o‘rningda bo‘lsam, bu haqda o‘qituvching bilan gaplashardim." }, hl: "If I were you, I'd",
            note: { en: "A polite, friendly way to give advice.", ru: "Вежливый, дружеский способ дать совет.", uz: "Maslahat berishning xushmuomala, do‘stona usuli." },
          },
          { en: "She wouldn't feel so tired if she went to bed earlier.", tr: { ru: "Она бы не чувствовала себя такой уставшей, если бы ложилась спать раньше.", uz: "Ertaroq yotganida, u bunchalik charchamas edi." }, hl: "wouldn't feel" },
          { en: "If Timur didn't spend so much money on games, he could buy a new bike.", tr: { ru: "Если бы Тимур не тратил столько денег на игры, он мог бы купить новый велосипед.", uz: "Temur o‘yinlarga shuncha pul sarflamaganida, yangi velosiped sotib ola olardi." }, hl: "he could buy" },
          { en: "If it were warmer, we could have lunch in the garden.", tr: { ru: "Если бы было теплее, мы могли бы пообедать в саду.", uz: "Havo issiqroq bo‘lganida, bog‘da tushlik qila olardik." }, hl: "If it were warmer" },
          { en: "Would you move abroad if you got a good job offer?", tr: { ru: "Ты бы переехал за границу, если бы получил хорошее предложение о работе?", uz: "Yaxshi ish taklifi olsang, chet elga ko‘chib ketarmiding?" }, hl: "Would you move abroad" },
          {
            en: "If I see Madina tomorrow, I'll give her your message.", tr: { ru: "Если я увижу Мадину завтра, я передам ей твоё сообщение.", uz: "Ertaga Madinani ko‘rsam, unga xabaringni yetkazaman." }, hl: "If I see Madina tomorrow, I'll",
            note: { en: "First conditional: I will probably see her, so it is a real possibility.", ru: "Первое условное: я, скорее всего, её увижу — это реальная возможность.", uz: "Birinchi tur: men uni katta ehtimol bilan ko‘raman — bu haqiqiy imkoniyat." },
          },
          { en: "If I could fly, I'd go to London for breakfast and back for dinner.", tr: { ru: "Если бы я умел летать, я бы летал в Лондон на завтрак и возвращался к ужину.", uz: "Ucha olganimda, nonushtaga Londonga borib, kechki ovqatga qaytib kelardim." }, hl: "If I could fly" },
          { en: "You might get the job if you applied.", tr: { ru: "Возможно, ты бы получил эту работу, если бы подал заявку.", uz: "Ariza topshirganingda, balki o‘sha ishni olarding." }, hl: "You might get the job" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "imagine", ipa: "/ɪˈmædʒ.ɪn/", pos: "verb", def: { en: "to make a picture of something in your mind", ru: "представлять что-то в уме", uz: "biror narsani xayolan ko‘z oldiga keltirmoq" }, tr: { ru: "представлять", uz: "tasavvur qilmoq" }, ex: "Imagine you could live anywhere in the world.", exTr: { ru: "Представь, что ты мог бы жить в любой точке мира.", uz: "Dunyoning istalgan joyida yashay olishingni tasavvur qil." } },
          { w: "afford", ipa: "/əˈfɔːd/", pos: "verb", def: { en: "to have enough money to buy or do something", ru: "иметь достаточно денег, чтобы что-то купить или сделать", uz: "biror narsani sotib olish yoki qilish uchun yetarli pulga ega bo‘lmoq" }, tr: { ru: "позволить себе", uz: "qurbi yetmoq" }, ex: "If I could afford it, I'd buy a flat in the city centre.", exTr: { ru: "Если бы я мог себе это позволить, я бы купил квартиру в центре города.", uz: "Qurbim yetganida, shahar markazidan kvartira olardim." } },
          { w: "win the lottery", ipa: "/wɪn ðə ˈlɒt.ər.i/", pos: "phrase", def: { en: "to get a lot of money in a game of chance with tickets", ru: "выиграть много денег в лотерею", uz: "chiptali tasodif o‘yinida ko‘p pul yutib olmoq" }, tr: { ru: "выиграть в лотерею", uz: "lotereyada yutmoq" }, ex: "What would you buy first if you won the lottery?", exTr: { ru: "Что бы ты купил первым делом, если бы выиграл в лотерею?", uz: "Lotereyada yutsang, birinchi navbatda nima sotib olarding?" } },
          { w: "unlikely", ipa: "/ʌnˈlaɪ.kli/", pos: "adjective", def: { en: "probably not going to happen", ru: "который, скорее всего, не произойдёт", uz: "katta ehtimol bilan sodir bo‘lmaydigan" }, tr: { ru: "маловероятный", uz: "ehtimoli kam" }, ex: "It's unlikely that it will snow in Tashkent in May.", exTr: { ru: "Маловероятно, что в мае в Ташкенте пойдёт снег.", uz: "Mayda Toshkentda qor yog‘ishi dargumon." } },
          { w: "situation", ipa: "/ˌsɪtʃ.uˈeɪ.ʃən/", pos: "noun", def: { en: "what is happening at a particular time and place", ru: "то, что происходит в определённое время и в определённом месте", uz: "ma’lum vaqt va joyda sodir bo‘layotgan narsa" }, tr: { ru: "ситуация", uz: "vaziyat" }, ex: "What would you do in my situation?", exTr: { ru: "Что бы ты сделал в моей ситуации?", uz: "Mening vaziyatimda nima qilarding?" } },
          { w: "invisible", ipa: "/ɪnˈvɪz.ə.bəl/", pos: "adjective", def: { en: "impossible to see", ru: "который невозможно увидеть", uz: "ko‘rib bo‘lmaydigan" }, tr: { ru: "невидимый", uz: "ko‘rinmas" }, ex: "If I were invisible for a day, I'd go to a concert for free.", exTr: { ru: "Если бы я был невидимым один день, я бы бесплатно сходил на концерт.", uz: "Bir kun ko‘rinmas bo‘lganimda, konsertga tekin borardim." } },
          { w: "superpower", ipa: "/ˈsuː.pəˌpaʊ.ər/", pos: "noun", def: { en: "a special ability that normal people don't have, like flying", ru: "особая способность, которой нет у обычных людей, например, умение летать", uz: "oddiy odamlarda bo‘lmagan maxsus qobiliyat, masalan, uchish" }, tr: { ru: "суперспособность", uz: "g‘ayrioddiy qobiliyat" }, ex: "Which superpower would you choose?", exTr: { ru: "Какую суперспособность ты бы выбрал?", uz: "Qaysi g‘ayrioddiy qobiliyatni tanlarding?" } },
          { w: "move abroad", ipa: "/muːv əˈbrɔːd/", pos: "phrase", def: { en: "to go to live in another country", ru: "уехать жить в другую страну", uz: "boshqa mamlakatga yashashga ketmoq" }, tr: { ru: "переехать за границу", uz: "chet elga ko‘chmoq" }, ex: "My cousin moved abroad last year and now lives in Seoul.", exTr: { ru: "Мой двоюродный брат в прошлом году переехал за границу и теперь живёт в Сеуле.", uz: "Amakivachcham o‘tgan yili chet elga ko‘chib ketdi, hozir Seulda yashaydi." } },
          { w: "lend", ipa: "/lend/", pos: "verb", def: { en: "to give something to someone for a short time; they give it back later", ru: "давать что-то кому-то на время, потом это возвращают", uz: "biror narsani vaqtincha bermoq; keyin qaytariladi" }, tr: { ru: "одалживать (кому-то)", uz: "qarzga bermoq" }, ex: "Could you lend me your charger for an hour?", exTr: { ru: "Можешь одолжить мне зарядку на час?", uz: "Zaryadlovchingni bir soatga berib turolmaysanmi?" } },
          { w: "spare", ipa: "/speər/", pos: "adjective", def: { en: "extra, not being used; spare time = free time", ru: "лишний, свободный, запасной; spare time = свободное время", uz: "ortiqcha, bo‘sh, zaxira; spare time = bo‘sh vaqt" }, tr: { ru: "свободный, запасной", uz: "bo‘sh, zaxira" }, ex: "If I had more spare time, I'd read more books.", exTr: { ru: "Если бы у меня было больше свободного времени, я бы читал больше книг.", uz: "Bo‘sh vaqtim ko‘proq bo‘lganida, ko‘proq kitob o‘qirdim." } },
          { w: "apply", ipa: "/əˈplaɪ/", pos: "verb", def: { en: "to ask formally for a job, a place at university, etc.", ru: "официально просить о работе, месте в университете и т. п.", uz: "ish, universitetdagi o‘rin va hokazo uchun rasmiy ravishda so‘ramoq" }, tr: { ru: "подавать заявку", uz: "ariza topshirmoq" }, ex: "She applied for a job at a bank in Tashkent.", exTr: { ru: "Она подала заявку на работу в банке в Ташкенте.", uz: "U Toshkentdagi bankka ishga ariza topshirdi." } },
          { w: "surprised", ipa: "/səˈpraɪzd/", pos: "adjective", def: { en: "feeling that something is unexpected", ru: "чувствующий, что что-то неожиданно", uz: "biror narsa kutilmaganini his qilgan" }, tr: { ru: "удивлённый", uz: "hayron" }, ex: "I'd be very surprised if he came on time.", exTr: { ru: "Я бы очень удивился, если бы он пришёл вовремя.", uz: "U vaqtida kelsa, juda hayron bo‘lardim." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "Aziz, imagine you won the lottery tomorrow. What would you do first?", tr: { ru: "Азиз, представь, что ты завтра выиграл в лотерею. Что бы ты сделал первым делом?", uz: "Aziz, ertaga lotereyada yutib olding deb tasavvur qil. Birinchi navbatda nima qilarding?" } },
          { who: "Aziz", voice: "m", text: "Easy. I'd buy my parents a house with a big garden. They've always wanted one.", tr: { ru: "Легко. Я бы купил родителям дом с большим садом. Они всегда о таком мечтали.", uz: "Oson. Ota-onamga katta bog‘li uy olib berardim. Ular doim shunday uyni orzu qilishgan." } },
          { who: "Madina", voice: "f", text: "That's sweet. Would you stop working?", tr: { ru: "Как мило. А ты бы перестал работать?", uz: "Qanday yoqimli. Ishlashni to‘xtatarmiding?" } },
          { who: "Aziz", voice: "m", text: "No, I wouldn't. I'd get bored at home. But if I had enough money, I'd start my own business.", tr: { ru: "Нет. Мне бы стало скучно дома. Но если бы у меня было достаточно денег, я бы открыл своё дело.", uz: "Yo‘q. Uyda zerikib qolardim. Lekin pulim yetarli bo‘lganida, o‘z biznesimni ochardim." } },
          { who: "Madina", voice: "f", text: "What kind of business?", tr: { ru: "Какое дело?", uz: "Qanday biznes?" } },
          { who: "Aziz", voice: "m", text: "A small café near the university. And you? What would you do if you were a millionaire?", tr: { ru: "Маленькое кафе рядом с университетом. А ты? Что бы ты сделала, если бы была миллионершей?", uz: "Universitet yonida kichik qahvaxona. Sen-chi? Millioner bo‘lganingda nima qilarding?" } },
          { who: "Madina", voice: "f", text: "I'd travel. If I could afford it, I'd visit a new country every month.", tr: { ru: "Я бы путешествовала. Если бы я могла себе это позволить, я бы каждый месяц ездила в новую страну.", uz: "Sayohat qilardim. Qurbim yetganida, har oy yangi mamlakatga borardim." } },
          { who: "Aziz", voice: "m", text: "Well, the lottery is very unlikely. But if you save some money this year, you can visit one country.", tr: { ru: "Ну, лотерея — это очень маловероятно. Но если ты в этом году накопишь немного денег, ты сможешь съездить в одну страну.", uz: "Xo‘sh, lotereya juda dargumon. Lekin bu yil biroz pul yig‘sang, bitta mamlakatga borishing mumkin." } },
          { who: "Madina", voice: "f", text: "True. If I save enough, I'll go to Istanbul in the summer!", tr: { ru: "Правда. Если накоплю достаточно, летом поеду в Стамбул!", uz: "To‘g‘ri. Yetarlicha yig‘sam, yozda Istanbulga boraman!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "If I would have a car, I would drive you home.", right: "If I had a car, I would drive you home.",
            why: { en: "No would in the if-part. Use the past simple after if: If I had… In Russian «бы» goes in both parts, but in English would goes only in the result part.", ru: "В части с if would не ставится. После if — Past Simple: If I had… В русском «бы» есть в обеих частях, а в английском would — только в части с результатом.", uz: "If qismida would ishlatilmaydi. If dan keyin Past Simple: If I had… Ingliz tilida would faqat natija qismida bo‘ladi." },
          },
          {
            wrong: "If I knew her number, I will call her.", right: "If I knew her number, I would call her.",
            why: { en: "Don't mix the conditionals: past after if goes with would, not will.", ru: "Не смешивайте типы условных: прошедшее после if сочетается с would, а не с will.", uz: "Shart gap turlarini aralashtirmang: if dan keyingi o‘tgan zamon will bilan emas, would bilan keladi." },
          },
          {
            wrong: "If I were you, I would to call him.", right: "If I were you, I would call him.",
            why: { en: "would + base verb without to: would call, would go.", ru: "would + начальная форма глагола без to: would call, would go.", uz: "would + to siz asosiy fe’l: would call, would go." },
          },
          {
            wrong: "If she has more money, she would buy a new phone.", right: "If she had more money, she would buy a new phone.",
            why: { en: "For an unreal present, the if-part is in the past simple: had, not has.", ru: "Для нереального настоящего в части с if нужен Past Simple: had, а не has.", uz: "Haqiqiy bo‘lmagan hozirgi vaziyat uchun if qismida Past Simple kerak: has emas, had." },
          },
          {
            wrong: "If it will rain tomorrow, I'd stay at home.", right: "If it rains tomorrow, I'll stay at home.",
            why: { en: "Rain tomorrow is a real possibility, so use the first conditional, and never will after if.", ru: "Дождь завтра — реальная возможность, поэтому нужно первое условное; и никогда will после if.", uz: "Ertaga yomg‘ir yog‘ishi — haqiqiy imkoniyat, shuning uchun birinchi tur kerak; va if dan keyin hech qachon will emas." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-cond2-e1", kind: "mc", instr: CHOOSE,
          prompt: "If I ___ more money, I would buy a new laptop.",
          options: ["had", "have", "would have"], answer: 0,
          wrong: {
            1: { en: "have is present: it doesn't go with would.", ru: "have — настоящее время, оно не сочетается с would.", uz: "have — hozirgi zamon, u would bilan kelmaydi." },
            2: { en: "Never would in the if-part.", ru: "В части с if would не бывает.", uz: "If qismida hech qachon would bo‘lmaydi." },
          },
          hint: { en: "if + past simple.", ru: "if + Past Simple.", uz: "if + Past Simple." },
          why: { en: "Second conditional: If I had more money (but I don't), I would buy…", ru: "Второе условное: If I had more money (но денег нет), I would buy…", uz: "Ikkinchi tur: If I had more money (lekin pulim yo‘q), I would buy…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-cond2-e2", kind: "mc", instr: CHOOSE,
          prompt: "If Dilnoza won the competition, she ___ to Paris.",
          options: ["would go", "will go", "went"], answer: 0,
          wrong: {
            1: { en: "won (past) after if goes with would, not will.", ru: "won (прошедшее) после if сочетается с would, а не с will.", uz: "if dan keyingi won (o‘tgan zamon) will bilan emas, would bilan keladi." },
            2: { en: "The result part needs would + verb.", ru: "В части с результатом нужно would + глагол.", uz: "Natija qismida would + fe’l kerak." },
          },
          hint: { en: "Result part: would + base verb.", ru: "Часть с результатом: would + начальная форма.", uz: "Natija qismi: would + asosiy fe’l." },
          why: { en: "If + past simple (won), would + base verb (would go).", ru: "If + Past Simple (won), would + начальная форма (would go).", uz: "If + Past Simple (won), would + asosiy fe’l (would go)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-cond2-e3", kind: "fill", instr: FILL_VERB,
          prompt: "If my grandparents ___ (live) closer, we would visit them every Sunday.",
          answer: ["lived"],
          tr: { ru: "Если бы бабушка с дедушкой жили ближе, мы бы навещали их каждое воскресенье.", uz: "Buvam va bobom yaqinroq yashaganida, ularnikiga har yakshanba borardik." },
          hint: { en: "The if-part: past simple.", ru: "Часть с if: Past Simple.", uz: "If qismi: Past Simple." },
          why: { en: "They don't live close, so it is unreal: If my grandparents lived closer…", ru: "Они живут далеко, значит, ситуация нереальная: If my grandparents lived closer…", uz: "Ular uzoqda yashaydi, demak vaziyat haqiqiy emas: If my grandparents lived closer…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-cond2-e4", kind: "fill", instr: FILL_VERB,
          prompt: "Don't worry about the exam. I ___ (not / worry) if I were you.",
          answer: ["wouldn't worry", "would not worry"],
          tr: { ru: "Не переживай из-за экзамена. На твоём месте я бы не волновался.", uz: "Imtihondan xavotir olma. Sening o‘rningda bo‘lsam, xavotir olmasdim." },
          hint: { en: "Negative: wouldn't + verb.", ru: "Отрицание: wouldn't + глагол.", uz: "Inkor: wouldn't + fe’l." },
          why: { en: "Advice with If I were you: I wouldn't worry.", ru: "Совет с If I were you: I wouldn't worry.", uz: "If I were you bilan maslahat: I wouldn't worry." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-cond2-e5", kind: "fill", instr: FILL_VERB,
          prompt: "If I ___ (be) you, I would ask for help.",
          answer: ["were"],
          tr: { ru: "На твоём месте я бы попросил о помощи.", uz: "Sening o‘rningda bo‘lsam, yordam so‘rardim." },
          hint: { en: "A fixed phrase for advice: If I ___ you.", ru: "Устойчивая фраза для совета: If I ___ you.", uz: "Maslahat uchun turg‘un ibora: If I ___ you." },
          why: { en: "If I were you is the standard phrase for advice: were, even with I.", ru: "If I were you — стандартная фраза для совета: were, даже с I.", uz: "If I were you — maslahat uchun standart ibora: I bilan ham were." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-cond2-e6", kind: "fill", instr: FILL_VERB,
          prompt: "If you asked him nicely, he ___ (might / help) you.",
          answer: ["might help"],
          tr: { ru: "Если бы ты вежливо его попросил, он, возможно, помог бы тебе.", uz: "Undan muloyimlik bilan so‘rasang, balki senga yordam berardi." },
          hint: { en: "might + base verb.", ru: "might + начальная форма.", uz: "might + asosiy fe’l." },
          why: { en: "might = would perhaps: he might help you.", ru: "might = возможно, бы: he might help you.", uz: "might = balki … qilardi: he might help you." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-cond2-e7", kind: "match",
          instr: { en: "Match the beginnings with the endings.", ru: "Соедините начала предложений с окончаниями.", uz: "Gaplarning boshini oxiri bilan moslang." },
          pairs: [
            { en: "If I were invisible for a day,", m: { en: "…I'd go to a concert for free.", ru: "…я бы бесплатно сходил на концерт.", uz: "…konsertga tekin borardim." } },
            { en: "If I spoke perfect Chinese,", m: { en: "…I could work in Beijing.", ru: "…я мог бы работать в Пекине.", uz: "…Pekinda ishlay olardim." } },
            { en: "If my phone weren't so old,", m: { en: "…I wouldn't need a new one.", ru: "…мне бы не нужен был новый.", uz: "…yangisi kerak bo‘lmasdi." } },
            { en: "If we had a bigger flat,", m: { en: "…we could have a dog.", ru: "…мы могли бы завести собаку.", uz: "…it boqa olardik." } },
          ],
          hint: { en: "Find the result that makes sense.", ru: "Найдите логичный результат.", uz: "Mantiqiy natijani toping." },
          why: { en: "Each sentence is if + past, would / could + verb, and the result follows logically from the condition.", ru: "Каждое предложение — if + прошедшее, would / could + глагол, и результат логически следует из условия.", uz: "Har bir gap — if + o‘tgan zamon, would / could + fe’l, natija shartdan mantiqan kelib chiqadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-cond2-e8", kind: "order", instr: ORDER_Q,
          words: ["What", "would", "you", "do", "if", "you", "saw", "a", "ghost?"],
          tr: { ru: "Что бы ты сделал, если бы увидел привидение?", uz: "Arvoh ko‘rsang, nima qilarding?" },
          hint: { en: "Start with What would you do…", ru: "Начните с What would you do…", uz: "What would you do… bilan boshlang." },
          why: { en: "Question in the result part (What would you do), then if + past simple (if you saw).", ru: "Вопрос в части с результатом (What would you do), затем if + Past Simple (if you saw).", uz: "Savol natija qismida (What would you do), keyin if + Past Simple (if you saw)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-cond2-e9", kind: "order", instr: ORDER,
          words: ["If", "I", "were", "you,", "I'd", "apologise", "to", "her."],
          tr: { ru: "На твоём месте я бы перед ней извинился.", uz: "Sening o‘rningda bo‘lsam, undan uzr so‘rardim." },
          hint: { en: "If I were you, + advice.", ru: "If I were you, + совет.", uz: "If I were you, + maslahat." },
          why: { en: "If I were you, I'd + verb is the usual way to give advice.", ru: "If I were you, I'd + глагол — обычный способ дать совет.", uz: "If I were you, I'd + fe’l — maslahat berishning odatiy usuli." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-cond2-e10", kind: "fix", instr: FIX,
          sentence: "If I knew his number, I will call him.", at: 6, answer: ["would"],
          hint: { en: "knew is past. What goes with it?", ru: "knew — прошедшее время. Что с ним сочетается?", uz: "knew — o‘tgan zamon. U bilan nima keladi?" },
          why: { en: "If + past simple, would + verb: I would call him.", ru: "If + Past Simple, would + глагол: I would call him.", uz: "If + Past Simple, would + fe’l: I would call him." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-cond2-e11", kind: "fix", instr: FIX,
          sentence: "If she has more free time, she would learn Spanish.", at: 2, answer: ["had"],
          hint: { en: "Look at the verb after if.", ru: "Посмотрите на глагол после if.", uz: "If dan keyingi fe’lga qarang." },
          why: { en: "With would in the result, the if-part needs the past simple: If she had more free time…", ru: "Если в результате would, в части с if нужен Past Simple: If she had more free time…", uz: "Natijada would bo‘lsa, if qismida Past Simple kerak: If she had more free time…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-cond2-e12", kind: "fix", instr: FIX,
          sentence: "If we lived in Bukhara, we would visits the old city every week.", at: 7, answer: ["visit"],
          hint: { en: "What form comes after would?", ru: "Какая форма идёт после would?", uz: "Would dan keyin qaysi shakl keladi?" },
          why: { en: "would + base verb, with no -s: we would visit.", ru: "would + начальная форма, без -s: we would visit.", uz: "would + asosiy fe’l, -s siz: we would visit." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-cond2-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "If I had a dog, I would take it for a walk every morning.",
            "If I would have a dog, I would take it for a walk every morning.",
            "I'd buy a bigger flat if I could afford it.",
            "If he were here, he will help us.",
            "If you asked me, I might say yes.",
          ],
          answer: [0, 2, 4],
          hint: { en: "Past after if, would / could / might in the result.", ru: "Прошедшее после if, would / could / might в результате.", uz: "If dan keyin o‘tgan zamon, natijada would / could / might." },
          why: { en: "1, 3 and 5 are correct. 2 has would after if. 4 mixes were with will: it should be he would help us.", ru: "Верны 1, 3 и 5. Во 2 would после if. В 4 смешаны were и will: нужно he would help us.", uz: "1, 3 va 5 to‘g‘ri. 2 da if dan keyin would bor. 4 da were va will aralashgan: he would help us bo‘lishi kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-cond2-e14", kind: "mc", instr: CHOOSE,
          prompt: "Which speaker thinks it will probably NOT happen?",
          options: ["If I become a famous singer, I'll buy you a car.", "If I became a famous singer, I'd buy you a car."], answer: 1,
          wrong: {
            0: { en: "become … I'll = first conditional: the speaker thinks it is a real possibility.", ru: "become … I'll = первое условное: говорящий считает это реальной возможностью.", uz: "become … I'll = birinchi tur: so‘zlovchi buni haqiqiy imkoniyat deb hisoblaydi." },
          },
          hint: { en: "Past + would = imagined or unlikely.", ru: "Прошедшее + would = воображаемое или маловероятное.", uz: "O‘tgan zamon + would = xayoliy yoki ehtimoli kam." },
          why: { en: "If I became…, I'd… shows the speaker is only imagining it.", ru: "If I became…, I'd… показывает, что говорящий только представляет это.", uz: "If I became…, I'd… so‘zlovchi buni faqat tasavvur qilayotganini ko‘rsatadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-cond2-e15", kind: "mc", instr: CHOOSE,
          prompt: "I've got an important exam on Friday. If I ___ it, I'll have a big party.",
          options: ["pass", "passed", "would pass"], answer: 0,
          wrong: {
            1: { en: "The result uses I'll (will), so this is the first conditional: present after if.", ru: "В результате I'll (will), значит, это первое условное: после if настоящее время.", uz: "Natijada I'll (will) bor, demak bu birinchi tur: if dan keyin hozirgi zamon." },
            2: { en: "Never would after if.", ru: "После if would не ставится.", uz: "If dan keyin would qo‘yilmaydi." },
          },
          hint: { en: "A real exam, a real possibility. Look at I'll.", ru: "Настоящий экзамен — реальная возможность. Посмотрите на I'll.", uz: "Haqiqiy imtihon — haqiqiy imkoniyat. I'll ga qarang." },
          why: { en: "The exam is real and passing is possible: If I pass it, I'll have a party (first conditional).", ru: "Экзамен реальный, сдать его возможно: If I pass it, I'll have a party (первое условное).", uz: "Imtihon haqiqiy, uni topshirish mumkin: If I pass it, I'll have a party (birinchi tur)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-cond2-e16", kind: "listen", instr: LISTEN,
          say: "If I had a free weekend, I'd go to the mountains with my friends. But I have to work on Saturday.",
          prompt: "Is the speaker going to the mountains this weekend?",
          options: ["No, because the speaker has to work.", "Yes, with friends.", "Yes, but only on Sunday."], answer: 0,
          wrong: {
            1: { en: "I'd go = only imagined. Listen to the last sentence.", ru: "I'd go — только воображаемое. Послушайте последнее предложение.", uz: "I'd go — faqat xayoliy. Oxirgi gapni tinglang." },
          },
          hint: { en: "If I had… = I don't have.", ru: "If I had… = у меня нет.", uz: "If I had… = menda yo‘q." },
          why: { en: "If I had a free weekend means the weekend is not free: the speaker has to work.", ru: "If I had a free weekend значит, что выходные не свободны: говорящему нужно работать.", uz: "If I had a free weekend dam olish kunlari bo‘sh emasligini bildiradi: so‘zlovchi ishlashi kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-cond2-e17", kind: "listen", instr: LISTEN,
          say: "If my brother didn't work so much, he would be much happier.",
          prompt: "What is true about the brother?",
          options: ["He works a lot and he isn't very happy.", "He doesn't work much.", "He is very happy at work."], answer: 0,
          hint: { en: "Unreal: the opposite of the if-part is true.", ru: "Нереальное: на самом деле верно обратное части с if.", uz: "Haqiqiy emas: aslida if qismining aksi to‘g‘ri." },
          why: { en: "If he didn't work so much = in reality he works a lot; he would be happier = now he isn't very happy.", ru: "If he didn't work so much = на самом деле он много работает; he would be happier = сейчас он не очень счастлив.", uz: "If he didn't work so much = aslida u ko‘p ishlaydi; he would be happier = hozir u unchalik baxtli emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-cond2-e18", kind: "dict", instr: DICT,
          say: "What would you do if you lost your phone?",
          answer: ["What would you do if you lost your phone?"],
          hint: { en: "Nine words. It's a question.", ru: "Девять слов. Это вопрос.", uz: "To‘qqizta so‘z. Bu savol." },
          why: { en: "What would you do + if + past simple (lost).", ru: "What would you do + if + Past Simple (lost).", uz: "What would you do + if + Past Simple (lost)." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Say would as the short form 'd where you hear it, and let your voice go up a little at the comma.",
          ru: "Послушайте и повторите. Где слышите краткую форму 'd, произносите её, а на запятой слегка повышайте голос.",
          uz: "Tinglang va takrorlang. Qisqa 'd shaklini eshitgan joyda shunday ayting, vergulda ovozingizni biroz ko‘taring.",
        },
        lines: [
          { voice: "f", text: "If I had more free time, I'd learn to play the dutar.", tr: { ru: "Если бы у меня было больше свободного времени, я бы научилась играть на дутаре.", uz: "Bo‘sh vaqtim ko‘proq bo‘lganida, dutor chalishni o‘rganardim." } },
          { voice: "m", text: "What would you do if you won the lottery?", tr: { ru: "Что бы ты сделал, если бы выиграл в лотерею?", uz: "Lotereyada yutsang, nima qilarding?" } },
          { voice: "f2", text: "If I were you, I wouldn't worry about it.", tr: { ru: "На твоём месте я бы об этом не волновалась.", uz: "Sening o‘rningda bo‘lsam, bu haqda xavotir olmasdim." } },
          { voice: "m2", text: "If we lived by the sea, we'd swim every day.", tr: { ru: "Если бы мы жили у моря, мы бы плавали каждый день.", uz: "Dengiz bo‘yida yashaganimizda, har kuni suzardik." } },
          { voice: "f", text: "I'd buy a bigger flat if I could afford it.", tr: { ru: "Я бы купила квартиру побольше, если бы могла себе это позволить.", uz: "Qurbim yetganida, kattaroq kvartira olardim." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Answer the question: What would your life be like if you lived in another country? Choose a country and write about where you would live, what you would do every day, what you would miss and what would be difficult. Use at least five second-conditional sentences.",
          ru: "Ответьте на вопрос: какой была бы ваша жизнь, если бы вы жили в другой стране? Выберите страну и напишите, где бы вы жили, чем бы занимались каждый день, по чему скучали бы и что было бы трудно. Используйте не меньше пяти предложений во втором условном.",
          uz: "Savolga javob bering: boshqa mamlakatda yashaganingizda hayotingiz qanday bo‘lardi? Mamlakat tanlang va qayerda yashashingiz, har kuni nima qilishingiz, nimani sog‘inishingiz va nima qiyin bo‘lishi haqida yozing. Kamida beshta ikkinchi tur shart gap ishlating.",
        },
        tips: [
          { en: "Past simple after if, would / could / might + verb in the other part.", ru: "После if — Past Simple, в другой части — would / could / might + глагол.", uz: "If dan keyin Past Simple, ikkinchi qismda would / could / might + fe’l." },
          { en: "You don't need if in every sentence: once the situation is clear, just continue with would (I'd live…, I'd miss…).", ru: "Не нужно if в каждом предложении: когда ситуация понятна, просто продолжайте с would (I'd live…, I'd miss…).", uz: "Har bir gapda if shart emas: vaziyat tushunarli bo‘lgach, would bilan davom eting (I'd live…, I'd miss…)." },
          { en: "Use I'd and wouldn't to sound natural.", ru: "Используйте I'd и wouldn't, чтобы звучать естественно.", uz: "Tabiiy eshitilishi uchun I'd va wouldn't ishlating." },
        ],
        model: "If I lived in another country, I would choose Japan. I'd live in a small flat in Osaka, because it would be cheaper than Tokyo. If I worked there, I would probably teach Russian or English at a language school. Every morning I'd take the train to work, and in the evenings I would try different kinds of food. At the weekends I could visit temples and old gardens. Of course, life wouldn't be easy. If I didn't speak Japanese, I would feel lonely at first, so I would take lessons. I would miss my family and my mother's plov a lot. But if my friends came to visit me, I'd show them everything!",
        modelTr: {
          ru: "Если бы я жил в другой стране, я бы выбрал Японию. Я бы жил в маленькой квартире в Осаке, потому что там было бы дешевле, чем в Токио. Если бы я там работал, я бы, наверное, преподавал русский или английский в языковой школе. Каждое утро я бы ездил на работу на поезде, а по вечерам пробовал бы разную еду. По выходным я мог бы посещать храмы и старинные сады. Конечно, жизнь была бы нелёгкой. Если бы я не говорил по-японски, мне бы сначала было одиноко, поэтому я бы ходил на уроки. Я бы очень скучал по семье и по маминому плову. Но если бы друзья приехали ко мне в гости, я бы им всё показал!",
          uz: "Boshqa mamlakatda yashaganimda, Yaponiyani tanlardim. Osakadagi kichkina kvartirada yashardim, chunki u yer Tokiodan arzonroq bo‘lardi. U yerda ishlaganimda, ehtimol, til maktabida rus yoki ingliz tilidan dars berardim. Har kuni ertalab ishga poyezdda borardim, kechqurunlari esa turli taomlarni tatib ko‘rardim. Dam olish kunlari ibodatxonalar va qadimiy bog‘larga borishim mumkin edi. Albatta, hayot oson bo‘lmasdi. Yapon tilida gapirmaganimda, avvaliga o‘zimni yolg‘iz his qilardim, shuning uchun darslarga qatnardim. Oilamni va onamning palovini juda sog‘inardim. Lekin do‘stlarim mehmonga kelganida, ularga hamma narsani ko‘rsatardim!",
        },
      },
    ],
    quiz: [
      {
        id: "b1-cond2-q1", kind: "mc", instr: CHOOSE,
        prompt: "If I ___ a superpower, I would choose to fly.",
        options: ["had", "have", "would have", "will have"], answer: 0,
        hint: { en: "if + past simple.", ru: "if + Past Simple.", uz: "if + Past Simple." },
        why: { en: "Second conditional: If I had a superpower, I would…", ru: "Второе условное: If I had a superpower, I would…", uz: "Ikkinchi tur: If I had a superpower, I would…" },
      },
      {
        id: "b1-cond2-q2", kind: "fill", instr: FILL_VERB,
        prompt: "If Olga were here, she ___ (know) what to do.",
        answer: ["would know", "'d know"],
        tr: { ru: "Если бы Ольга была здесь, она бы знала, что делать.", uz: "Olga shu yerda bo‘lganida, nima qilishni bilardi." },
        hint: { en: "Result part: would + verb.", ru: "Часть с результатом: would + глагол.", uz: "Natija qismi: would + fe’l." },
        why: { en: "If + were, would + base verb: she would know.", ru: "If + were, would + начальная форма: she would know.", uz: "If + were, would + asosiy fe’l: she would know." },
      },
      {
        id: "b1-cond2-q3", kind: "fix", instr: FIX,
        sentence: "If I have enough money, I'd buy a new bike.", at: 2, answer: ["had"],
        hint: { en: "I'd = I would. What tense goes after if?", ru: "I'd = I would. Какое время нужно после if?", uz: "I'd = I would. If dan keyin qaysi zamon kerak?" },
        why: { en: "With I'd (would) in the result, the if-part needs the past simple: If I had enough money…", ru: "Если в результате I'd (would), в части с if нужен Past Simple: If I had enough money…", uz: "Natijada I'd (would) bo‘lsa, if qismida Past Simple kerak: If I had enough money…" },
      },
      {
        id: "b1-cond2-q4", kind: "mc", instr: CHOOSE,
        prompt: "Aziz is a student with no money. Which is better?",
        options: ["If I had a lot of money, I'd buy a sports car.", "If I have a lot of money, I'll buy a sports car."], answer: 0,
        hint: { en: "Is it real for him now?", ru: "Это реально для него сейчас?", uz: "Bu hozir u uchun haqiqiymi?" },
        why: { en: "It is not his real situation, so the second conditional fits: If I had…, I'd…", ru: "Это не его реальная ситуация, поэтому подходит второе условное: If I had…, I'd…", uz: "Bu uning haqiqiy vaziyati emas, shuning uchun ikkinchi tur mos: If I had…, I'd…" },
      },
      {
        id: "b1-cond2-q5", kind: "order", instr: ORDER_Q,
        words: ["Where", "would", "you", "live", "if", "you", "could", "choose?"],
        tr: { ru: "Где бы ты жил, если бы мог выбирать?", uz: "Tanlay olganingda, qayerda yasharding?" },
        hint: { en: "Where would you…", ru: "Where would you…", uz: "Where would you…" },
        why: { en: "Wh-word + would + subject + verb, then if + past (could).", ru: "Вопросительное слово + would + подлежащее + глагол, затем if + прошедшее (could).", uz: "So‘roq so‘zi + would + ega + fe’l, keyin if + o‘tgan zamon (could)." },
      },
    ],
  },
  {
    id: "b1-unless", level: "b1", unit: "b1-u5", title: "unless, in case, as long as",
    mins: 20, skills: ["grammar", "vocabulary", "listening"],
    goal: {
      en: "You will be able to use unless (= if … not), in case (for a precaution) and as long as / provided that (= only if) correctly, with the right tense after them.",
      ru: "Вы научитесь правильно употреблять unless (= если не), in case (на случай, если — для предосторожности) и as long as / provided that (= только если), а также выбирать правильное время после них.",
      uz: "Siz unless (= agar … bo‘lmasa), in case (ehtiyot chorasi uchun) va as long as / provided that (= faqat … bo‘lsa) ni to‘g‘ri ishlatishni hamda ulardan keyin to‘g‘ri zamonni tanlashni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "unless = if … not", ru: "unless = если не", uz: "unless = agar … bo‘lmasa" },
        body: {
          en: "Unless means if … not. You'll miss the bus unless you hurry = You'll miss the bus if you don't hurry. Unless is already negative, so the verb after it is normally positive: unless you hurry, NOT unless you don't hurry. Like if, unless is followed by the present simple when we talk about the future (no will). Unless also works in the second conditional: I wouldn't call him at midnight unless it was very important.",
          ru: "Unless значит «если не». You'll miss the bus unless you hurry = You'll miss the bus if you don't hurry (Ты опоздаешь на автобус, если не поторопишься). Unless уже содержит отрицание, поэтому глагол после него обычно утвердительный: unless you hurry, а НЕ unless you don't hurry. Как и после if, после unless для будущего используется Present Simple (без will). Unless работает и во втором условном: I wouldn't call him at midnight unless it was very important (Я бы не стал звонить ему в полночь, если бы это не было очень важно).",
          uz: "Unless — «agar … bo‘lmasa» degani. You'll miss the bus unless you hurry = You'll miss the bus if you don't hurry (Shoshilmasang, avtobusga ulgurmaysan). Unless ning o‘zida inkor bor, shuning uchun undan keyingi fe’l odatda bo‘lishli bo‘ladi: unless you hurry, unless you don't hurry — XATO. If kabi, unless dan keyin ham kelajak haqida gapirganda Present Simple ishlatiladi (will siz). Unless ikkinchi tur shart gapda ham ishlaydi: I wouldn't call him at midnight unless it was very important (Juda muhim bo‘lmasa, unga yarim kechada qo‘ng‘iroq qilmasdim).",
        },
        rules: [
          { en: "unless + positive verb = if + negative verb: Unless it rains = If it doesn't rain.", ru: "unless + утвердительный глагол = if + отрицательный: Unless it rains = If it doesn't rain.", uz: "unless + bo‘lishli fe’l = if + inkor fe’l: Unless it rains = If it doesn't rain." },
          { en: "Future meaning → present simple after unless: We'll go to the park unless it rains.", ru: "Значение будущего → после unless Present Simple: We'll go to the park unless it rains.", uz: "Kelajak ma’nosi → unless dan keyin Present Simple: We'll go to the park unless it rains." },
          { en: "Common with warnings: Don't call me unless it's urgent. You won't pass unless you study.", ru: "Часто в предупреждениях: Don't call me unless it's urgent. You won't pass unless you study.", uz: "Ko‘pincha ogohlantirishlarda: Don't call me unless it's urgent. You won't pass unless you study." },
        ],
        pattern: "… unless + present simple (= if … don't / doesn't)",
      },
      {
        t: "explain",
        head: { en: "in case: just to be safe (NOT the same as if)", ru: "in case: на всякий случай (это НЕ if)", uz: "in case: har ehtimolga qarshi (bu if EMAS)" },
        body: {
          en: "We use in case for a precaution: we do something now because something might happen later. Take an umbrella in case it rains = take it now, because it might rain. Compare: I'll take an umbrella if it rains = I'll take it only if it is raining when I leave. Russian «на случай, если» is a good translation, but «в случае если» often means if. After in case we use the present simple for the future, never will. In case of + noun is a formal phrase on signs: In case of fire, use the stairs.",
          ru: "In case используется для предосторожности: мы делаем что-то сейчас, потому что позже что-то может случиться. Take an umbrella in case it rains = возьми зонт сейчас, потому что может пойти дождь. Сравните: I'll take an umbrella if it rains = я возьму зонт, только если дождь будет идти, когда я выхожу. Хороший перевод — «на всякий случай / на случай, если»; а вот «в случае если» обычно означает if. После in case для будущего используется Present Simple, а не will. In case of + существительное — официальное выражение на табличках: In case of fire, use the stairs (В случае пожара пользуйтесь лестницей).",
          uz: "In case ehtiyot chorasi uchun ishlatiladi: keyinroq biror narsa bo‘lishi mumkinligi sababli hozir biror ish qilamiz. Take an umbrella in case it rains = soyabonni hozir ol, chunki yomg‘ir yog‘ishi mumkin. Solishtiring: I'll take an umbrella if it rains = chiqayotganimda yomg‘ir yog‘ayotgan bo‘lsagina soyabon olaman. Yaxshi tarjimasi — «har ehtimolga qarshi, … bo‘lib qolsa deb». In case dan keyin kelajak uchun will emas, Present Simple ishlatiladi. In case of + ot — e’lonlardagi rasmiy ibora: In case of fire, use the stairs (Yong‘in chiqqanda zinadan foydalaning).",
        },
        rules: [
          { en: "in case + present simple = because it might happen: I'll write down the address in case I forget it.", ru: "in case + Present Simple = потому что это может случиться: I'll write down the address in case I forget it.", uz: "in case + Present Simple = chunki bu bo‘lishi mumkin: I'll write down the address in case I forget it." },
          { en: "in case ≠ if: Call me if you need help (NOT in case you need help).", ru: "in case ≠ if: Call me if you need help (НЕ in case you need help).", uz: "in case ≠ if: Call me if you need help (in case you need help — XATO)." },
          { en: "In case of + noun (formal): In case of emergency, call 112.", ru: "In case of + существительное (официально): In case of emergency, call 112.", uz: "In case of + ot (rasmiy): In case of emergency, call 112." },
        ],
        pattern: "do something now + in case + present simple",
      },
      {
        t: "explain",
        head: { en: "as long as / provided (that) = only if", ru: "as long as / provided (that) = только если", uz: "as long as / provided (that) = faqat … bo‘lsa" },
        body: {
          en: "As long as and provided (that) mean only if, on condition that. They often give permission with a condition: You can borrow my car as long as you bring it back by six. Provided that is more formal and common in rules and contracts; so long as and providing are also possible. Again, use the present simple for the future: as long as you are back by ten, NOT as long as you will be back. Don't confuse as long as (condition) with as long as meaning the same length: This bridge is as long as that one.",
          ru: "As long as и provided (that) значат «только если, при условии что». Часто с их помощью дают разрешение с условием: You can borrow my car as long as you bring it back by six (Можешь взять мою машину, если вернёшь её к шести). Provided that — более официальное, встречается в правилах и договорах; возможны также so long as и providing. И здесь для будущего — Present Simple: as long as you are back by ten, а НЕ as long as you will be back. Не путайте as long as (условие) и as long as в сравнении (такой же длины): This bridge is as long as that one.",
          uz: "As long as va provided (that) — «faqat … bo‘lsa, … sharti bilan» degani. Ko‘pincha ular yordamida shartli ruxsat beriladi: You can borrow my car as long as you bring it back by six (Soat oltigacha qaytarsang, mashinamni olishing mumkin). Provided that — rasmiyroq, qoidalar va shartnomalarda uchraydi; so long as va providing ham mumkin. Bu yerda ham kelajak uchun Present Simple: as long as you are back by ten, as long as you will be back — XATO. As long as (shart) ni taqqoslashdagi as long as (bir xil uzunlikda) bilan adashtirmang: This bridge is as long as that one.",
        },
        rules: [
          { en: "Permission + condition: You can go out as long as you finish your homework first.", ru: "Разрешение + условие: You can go out as long as you finish your homework first.", uz: "Ruxsat + shart: You can go out as long as you finish your homework first." },
          { en: "Formal: Students may use the library provided (that) they show their card.", ru: "Официально: Students may use the library provided (that) they show their card.", uz: "Rasmiy: Students may use the library provided (that) they show their card." },
          { en: "No will after unless, in case, as long as, provided: …as long as you are careful.", ru: "Никакого will после unless, in case, as long as, provided: …as long as you are careful.", uz: "unless, in case, as long as, provided dan keyin will yo‘q: …as long as you are careful." },
        ],
        pattern: "… as long as / provided (that) + present simple",
      },
      {
        t: "examples",
        items: [
          { en: "You'll miss the train unless you leave now.", tr: { ru: "Ты опоздаешь на поезд, если не выйдешь сейчас.", uz: "Hozir chiqmasang, poyezdga ulgurmaysan." }, hl: "unless you leave now" },
          {
            en: "Don't call me after ten unless it's urgent.", tr: { ru: "Не звони мне после десяти, если это не срочно.", uz: "Shoshilinch bo‘lmasa, o‘ndan keyin qo‘ng‘iroq qilma." }, hl: "unless it's urgent",
            note: { en: "unless it's urgent = if it isn't urgent.", ru: "unless it's urgent = if it isn't urgent (если это не срочно).", uz: "unless it's urgent = if it isn't urgent (shoshilinch bo‘lmasa)." },
          },
          { en: "We'll have dinner on the terrace unless it gets too cold.", tr: { ru: "Мы поужинаем на террасе, если не станет слишком холодно.", uz: "Havo juda sovib ketmasa, kechki ovqatni ayvonda yeymiz." }, hl: "unless it gets too cold" },
          {
            en: "Take a jacket in case it gets cold in the evening.", tr: { ru: "Возьми куртку на случай, если вечером станет холодно.", uz: "Kechqurun sovuq bo‘lib qolsa deb, kurtka olib ol." }, hl: "in case it gets cold",
            note: { en: "You take the jacket now, before you know if it will be cold.", ru: "Куртку берут сейчас, ещё не зная, будет ли холодно.", uz: "Kurtkani hozir olasan, sovuq bo‘lish-bo‘lmasligini bilmasdan oldin." },
          },
          { en: "I always keep some cash in my wallet in case the card machine doesn't work.", tr: { ru: "Я всегда держу в кошельке немного наличных на случай, если терминал не будет работать.", uz: "Karta terminali ishlamay qolsa deb, hamyonimda doim biroz naqd pul saqlayman." }, hl: "in case the card machine doesn't work" },
          { en: "Write down my number in case you get lost.", tr: { ru: "Запиши мой номер на случай, если заблудишься.", uz: "Adashib qolsang deb, raqamimni yozib ol." }, hl: "in case you get lost" },
          { en: "In case of fire, do not use the lift.", tr: { ru: "В случае пожара не пользуйтесь лифтом.", uz: "Yong‘in chiqqanda liftdan foydalanmang." }, hl: "In case of fire" },
          {
            en: "You can borrow my bike as long as you bring it back tomorrow.", tr: { ru: "Можешь взять мой велосипед, если вернёшь его завтра.", uz: "Ertaga qaytarsang, velosipedimni olishing mumkin." }, hl: "as long as you bring it back",
            note: { en: "Present simple (bring), not will bring, even though it's about tomorrow.", ru: "Present Simple (bring), а не will bring, хотя речь о завтрашнем дне.", uz: "Ertangi kun haqida bo‘lsa ham, will bring emas, Present Simple (bring)." },
          },
          { en: "Provided that the weather is good, the concert will take place in the park.", tr: { ru: "При условии хорошей погоды концерт пройдёт в парке.", uz: "Ob-havo yaxshi bo‘lsa, konsert bog‘da bo‘lib o‘tadi." }, hl: "Provided that the weather is good" },
          { en: "I don't mind what we eat as long as it isn't too spicy.", tr: { ru: "Мне всё равно, что мы будем есть, лишь бы не слишком острое.", uz: "Juda achchiq bo‘lmasa bo‘ldi, nima yeyishimiz menga farqi yo‘q." }, hl: "as long as it isn't too spicy" },
          { en: "I wouldn't wake him up unless there was a real emergency.", tr: { ru: "Я бы не стал его будить, если бы не было настоящей чрезвычайной ситуации.", uz: "Haqiqiy favqulodda holat bo‘lmasa, uni uyg‘otmasdim." }, hl: "unless there was a real emergency" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "unless", ipa: "/ənˈles/", pos: "conjunction", def: { en: "if … not; except if", ru: "если не; кроме случая, когда", uz: "agar … bo‘lmasa; … bo‘lmagan holda" }, tr: { ru: "если не", uz: "… bo‘lmasa" }, ex: "I'll be there at eight unless my bus is late.", exTr: { ru: "Я буду там в восемь, если мой автобус не опоздает.", uz: "Avtobusim kechikmasa, soat sakkizda u yerda bo‘laman." } },
          { w: "in case", ipa: "/ɪn keɪs/", pos: "phrase", def: { en: "because something might happen; as a precaution", ru: "потому что что-то может случиться; на всякий случай", uz: "chunki biror narsa bo‘lishi mumkin; har ehtimolga qarshi" }, tr: { ru: "на случай, если", uz: "… bo‘lib qolsa deb" }, ex: "Take some water in case you get thirsty.", exTr: { ru: "Возьми воды на случай, если захочешь пить.", uz: "Chanqab qolsang deb, suv olib ol." } },
          { w: "as long as", ipa: "/əz ˈlɒŋ əz/", pos: "phrase", def: { en: "only if; on condition that", ru: "только если; при условии что", uz: "faqat … bo‘lsa; … sharti bilan" }, tr: { ru: "при условии что", uz: "… sharti bilan" }, ex: "You can watch TV as long as you turn it down.", exTr: { ru: "Можешь смотреть телевизор, если сделаешь потише.", uz: "Ovozini pasaytirsang, televizor ko‘rishing mumkin." } },
          { w: "provided (that)", ipa: "/prəˈvaɪ.dɪd ðæt/", pos: "conjunction", def: { en: "only if (more formal than as long as)", ru: "только если, при условии что (официальнее, чем as long as)", uz: "faqat … bo‘lsa (as long as dan rasmiyroq)" }, tr: { ru: "при условии что", uz: "… sharti bilan" }, ex: "You can enter the exam room provided that you have your passport.", exTr: { ru: "Вы можете войти в экзаменационный зал при условии, что у вас есть паспорт.", uz: "Pasportingiz bo‘lsa, imtihon xonasiga kirishingiz mumkin." } },
          { w: "precaution", ipa: "/prɪˈkɔː.ʃən/", pos: "noun", def: { en: "something you do to stop a bad thing from happening", ru: "то, что делают, чтобы предотвратить что-то плохое", uz: "yomon narsaning oldini olish uchun qilinadigan ish" }, tr: { ru: "мера предосторожности", uz: "ehtiyot chorasi" }, ex: "As a precaution, I always save my work twice.", exTr: { ru: "На всякий случай я всегда сохраняю работу дважды.", uz: "Ehtiyot chorasi sifatida ishimni doim ikki marta saqlayman." } },
          { w: "urgent", ipa: "/ˈɜː.dʒənt/", pos: "adjective", def: { en: "very important and needing action now", ru: "очень важный и требующий действий немедленно", uz: "juda muhim va darhol harakat talab qiladigan" }, tr: { ru: "срочный", uz: "shoshilinch" }, ex: "Sorry to call so late, but it's urgent.", exTr: { ru: "Извини, что звоню так поздно, но это срочно.", uz: "Kech qo‘ng‘iroq qilganim uchun uzr, lekin bu shoshilinch." } },
          { w: "emergency", ipa: "/ɪˈmɜː.dʒən.si/", pos: "noun", def: { en: "a sudden dangerous situation that needs fast help", ru: "внезапная опасная ситуация, требующая быстрой помощи", uz: "tezkor yordam talab qiladigan to‘satdan yuz bergan xavfli vaziyat" }, tr: { ru: "чрезвычайная ситуация", uz: "favqulodda holat" }, ex: "In an emergency, call 112.", exTr: { ru: "В экстренной ситуации звоните 112.", uz: "Favqulodda holatda 112 ga qo‘ng‘iroq qiling." } },
          { w: "power bank", ipa: "/ˈpaʊə bæŋk/", pos: "noun", def: { en: "a small battery you carry to charge your phone", ru: "небольшой аккумулятор, чтобы заряжать телефон в дороге", uz: "telefonni yo‘lda quvvatlash uchun kichik batareya" }, tr: { ru: "пауэрбанк", uz: "powerbank" }, ex: "Take a power bank in case your phone dies.", exTr: { ru: "Возьми пауэрбанк на случай, если телефон разрядится.", uz: "Telefoning o‘chib qolsa deb, powerbank olib ol." } },
          { w: "borrow", ipa: "/ˈbɒr.əʊ/", pos: "verb", def: { en: "to take something from someone for a short time and give it back later", ru: "брать что-то у кого-то на время и потом возвращать", uz: "biror narsani birovdan vaqtincha olib, keyin qaytarmoq" }, tr: { ru: "брать взаймы", uz: "qarzga olmoq" }, ex: "Can I borrow your notes from yesterday's lesson?", exTr: { ru: "Можно взять твои записи со вчерашнего урока?", uz: "Kechagi darsdagi yozuvlaringni olib tursam bo‘ladimi?" } },
          { w: "forecast", ipa: "/ˈfɔː.kɑːst/", pos: "noun", def: { en: "what experts say the weather will be like", ru: "то, какой, по словам специалистов, будет погода", uz: "mutaxassislar aytgan kelgusi ob-havo" }, tr: { ru: "прогноз", uz: "prognoz" }, ex: "The forecast says it might snow in Chimgan.", exTr: { ru: "По прогнозу в Чимгане может пойти снег.", uz: "Prognozga ko‘ra, Chimyonda qor yog‘ishi mumkin." } },
          { w: "first-aid kit", ipa: "/ˌfɜːst ˈeɪd kɪt/", pos: "noun", def: { en: "a small box with plasters, bandages and medicine", ru: "небольшая коробка с пластырями, бинтами и лекарствами", uz: "plastir, bint va dorilar solingan kichik quti" }, tr: { ru: "аптечка", uz: "dori qutisi" }, ex: "We always carry a first-aid kit in the car.", exTr: { ru: "Мы всегда возим аптечку в машине.", uz: "Mashinada doim dori qutisini olib yuramiz." } },
          { w: "permission", ipa: "/pəˈmɪʃ.ən/", pos: "noun", def: { en: "when someone says you are allowed to do something", ru: "когда кто-то говорит, что вам можно что-то сделать", uz: "kimdir sizga biror narsa qilishga ruxsat berganda" }, tr: { ru: "разрешение", uz: "ruxsat" }, ex: "You need your parents' permission to go on the trip.", exTr: { ru: "Для поездки тебе нужно разрешение родителей.", uz: "Sayohatga borish uchun ota-onangning ruxsati kerak." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Dilnoza", voice: "f", text: "Dad, my friends are going hiking in Chimgan on Saturday. Can I go with them?", tr: { ru: "Пап, мои друзья в субботу идут в поход в Чимган. Можно мне с ними?", uz: "Dada, do‘stlarim shanba kuni Chimyonga piyoda sayohatga borishyapti. Men ham ular bilan borsam bo‘ladimi?" } },
          { who: "Father", voice: "m", text: "You can go as long as you're back before dark.", tr: { ru: "Можешь пойти, если вернёшься до темноты.", uz: "Qorong‘i tushmasdan qaytsang, borishing mumkin." } },
          { who: "Dilnoza", voice: "f", text: "Of course. We'll leave at seven, unless the weather is terrible.", tr: { ru: "Конечно. Мы выйдем в семь, если погода не будет ужасной.", uz: "Albatta. Havo juda yomon bo‘lmasa, soat yettida yo‘lga chiqamiz." } },
          { who: "Father", voice: "m", text: "The forecast says it might rain in the afternoon. Take your raincoat in case it does.", tr: { ru: "По прогнозу днём может пойти дождь. Возьми дождевик на случай, если пойдёт.", uz: "Prognozga ko‘ra, tushdan keyin yomg‘ir yog‘ishi mumkin. Yog‘ib qolsa deb, yomg‘irpo‘shingni ol." } },
          { who: "Dilnoza", voice: "f", text: "OK. Anything else?", tr: { ru: "Хорошо. Что-нибудь ещё?", uz: "Xo‘p. Yana nimadir?" } },
          { who: "Father", voice: "m", text: "Take the power bank in case your phone dies. And don't climb anything dangerous.", tr: { ru: "Возьми пауэрбанк на случай, если телефон разрядится. И не лезь никуда опасно.", uz: "Telefoning o‘chib qolsa deb, powerbankni ol. Va xavfli joylarga chiqma." } },
          { who: "Dilnoza", voice: "f", text: "I won't. Timur's brother is a guide, so we'll be fine provided we stay with him.", tr: { ru: "Не буду. Брат Тимура — гид, так что всё будет хорошо, если мы будем держаться рядом с ним.", uz: "Chiqmayman. Temurning akasi gid, shuning uchun u bilan birga bo‘lsak, hammasi yaxshi bo‘ladi." } },
          { who: "Father", voice: "m", text: "Good. And call me when you get there. Don't call during the walk unless there's a problem.", tr: { ru: "Хорошо. И позвони, когда доберётесь. Во время похода не звони, если только не будет проблем.", uz: "Yaxshi. U yerga yetib borganingda qo‘ng‘iroq qil. Muammo bo‘lmasa, yurish paytida qo‘ng‘iroq qilma." } },
          { who: "Dilnoza", voice: "f", text: "Deal. Thanks, Dad!", tr: { ru: "Договорились. Спасибо, пап!", uz: "Kelishdik. Rahmat, dada!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Unless you don't hurry, you'll miss the bus.", right: "Unless you hurry, you'll miss the bus.",
            why: { en: "Unless already means if not, so don't add another not: unless you hurry = if you don't hurry.", ru: "Unless уже значит «если не», поэтому второе отрицание не нужно: unless you hurry = if you don't hurry.", uz: "Unless ning o‘zi «agar … bo‘lmasa» degani, shuning uchun yana inkor qo‘shilmaydi: unless you hurry = if you don't hurry." },
          },
          {
            wrong: "Take a coat in case it will be cold.", right: "Take a coat in case it is cold.",
            why: { en: "No will after in case: use the present simple for the future.", ru: "После in case не ставится will: для будущего используется Present Simple.", uz: "In case dan keyin will qo‘yilmaydi: kelajak uchun Present Simple ishlatiladi." },
          },
          {
            wrong: "Call me in case you need anything.", right: "Call me if you need anything.",
            why: { en: "Calling only happens when you need something, so this is a condition: if. In case is for a precaution you take now («в случае если» usually = if).", ru: "Звонить нужно, только если что-то понадобится, — это условие: if. In case — для предосторожности, которую принимают заранее («в случае если» обычно = if).", uz: "Qo‘ng‘iroq faqat biror narsa kerak bo‘lganda qilinadi — bu shart: if. In case esa oldindan ko‘riladigan ehtiyot chorasi uchun." },
          },
          {
            wrong: "You can go out as long as you will be home by ten.", right: "You can go out as long as you are home by ten.",
            why: { en: "No will after as long as: …as long as you are home by ten.", ru: "После as long as will не ставится: …as long as you are home by ten.", uz: "As long as dan keyin will qo‘yilmaydi: …as long as you are home by ten." },
          },
          {
            wrong: "I won't go to the party unless you don't come with me.", right: "I won't go to the party unless you come with me.",
            why: { en: "Double negative: unless + a positive verb (unless you come = if you don't come).", ru: "Двойное отрицание: после unless — утвердительный глагол (unless you come = if you don't come).", uz: "Ikki marta inkor: unless dan keyin bo‘lishli fe’l (unless you come = if you don't come)." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-unless-e1", kind: "mc", instr: CHOOSE,
          prompt: "You'll be late ___ you leave right now.",
          options: ["unless", "in case", "as long as"], answer: 0,
          wrong: {
            1: { en: "in case = as a precaution; that doesn't make sense here.", ru: "in case = на всякий случай; здесь это не имеет смысла.", uz: "in case = har ehtimolga qarshi; bu yerda ma’no chiqmaydi." },
            2: { en: "as long as = only if: 'late only if you leave now' is not logical.", ru: "as long as = только если: «опоздаешь, только если выйдешь сейчас» — нелогично.", uz: "as long as = faqat … bo‘lsa: «hozir chiqsang kechikasan» — mantiqsiz." },
          },
          hint: { en: "= if you don't leave right now.", ru: "= если ты не выйдешь прямо сейчас.", uz: "= agar hozir chiqmasang." },
          why: { en: "unless you leave = if you don't leave: You'll be late unless you leave right now.", ru: "unless you leave = if you don't leave: You'll be late unless you leave right now.", uz: "unless you leave = if you don't leave: You'll be late unless you leave right now." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-unless-e2", kind: "mc", instr: CHOOSE,
          prompt: "Take some water with you ___ you get thirsty on the way.",
          options: ["in case", "unless", "as long as"], answer: 0,
          wrong: {
            1: { en: "unless = if … not: 'take water if you don't get thirsty' is strange.", ru: "unless = если не: «возьми воду, если не захочешь пить» — странно.", uz: "unless = … bo‘lmasa: «chanqamasang, suv ol» — g‘alati." },
          },
          hint: { en: "You take the water now, just to be safe.", ru: "Воду берут сейчас, на всякий случай.", uz: "Suvni hozir, har ehtimolga qarshi olasan." },
          why: { en: "A precaution → in case: take it now because you might get thirsty.", ru: "Предосторожность → in case: возьми сейчас, потому что можешь захотеть пить.", uz: "Ehtiyot chorasi → in case: hozir ol, chunki chanqab qolishing mumkin." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-unless-e3", kind: "mc", instr: CHOOSE,
          prompt: "You can use my laptop ___ you're careful with it.",
          options: ["as long as", "unless", "in case"], answer: 0,
          wrong: {
            1: { en: "unless you're careful = if you aren't careful. Not logical.", ru: "unless you're careful = если ты не будешь аккуратен. Нелогично.", uz: "unless you're careful = ehtiyot bo‘lmasang. Mantiqsiz." },
          },
          hint: { en: "Permission with a condition.", ru: "Разрешение с условием.", uz: "Shartli ruxsat." },
          why: { en: "as long as = only if: permission with a condition.", ru: "as long as = только если: разрешение с условием.", uz: "as long as = faqat … bo‘lsa: shartli ruxsat." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-unless-e4", kind: "match",
          instr: { en: "Match each word or phrase with its meaning.", ru: "Соедините каждое слово или выражение с его значением.", uz: "Har bir so‘z yoki iborani ma’nosi bilan moslang." },
          pairs: [
            { en: "unless", m: { en: "if … not", ru: "если не", uz: "agar … bo‘lmasa" } },
            { en: "in case", m: { en: "because something might happen", ru: "потому что что-то может случиться", uz: "chunki biror narsa bo‘lishi mumkin" } },
            { en: "as long as", m: { en: "only if", ru: "только если", uz: "faqat … bo‘lsa" } },
            { en: "provided that", m: { en: "only if (formal)", ru: "только если (официально)", uz: "faqat … bo‘lsa (rasmiy)" } },
            { en: "in case of", m: { en: "if there is (on signs)", ru: "в случае (на табличках)", uz: "… bo‘lganda (e’lonlarda)" } },
          ],
          hint: { en: "Two of them mean almost the same; one is more formal.", ru: "Два из них значат почти одно и то же; одно — официальнее.", uz: "Ulardan ikkitasi deyarli bir xil ma’noda; biri rasmiyroq." },
          why: { en: "unless = if not; in case = precaution; as long as / provided that = only if; in case of + noun = if there is.", ru: "unless = если не; in case = на всякий случай; as long as / provided that = только если; in case of + существительное = в случае.", uz: "unless = … bo‘lmasa; in case = har ehtimolga qarshi; as long as / provided that = faqat … bo‘lsa; in case of + ot = … bo‘lganda." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-unless-e5", kind: "fill",
          instr: { en: "Write unless, in case or as long as.", ru: "Напишите unless, in case или as long as.", uz: "unless, in case yoki as long as ni yozing." },
          prompt: "Write down my address ___ you forget it.",
          answer: ["in case"],
          tr: { ru: "Запиши мой адрес на случай, если забудешь его.", uz: "Unutib qo‘ysang deb, manzilimni yozib ol." },
          hint: { en: "Do it now, just to be safe.", ru: "Сделай это сейчас, на всякий случай.", uz: "Buni hozir, har ehtimolga qarshi qil." },
          why: { en: "Writing it down is a precaution: in case you forget it.", ru: "Записать адрес — это предосторожность: in case you forget it.", uz: "Manzilni yozib olish — ehtiyot chorasi: in case you forget it." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-unless-e6", kind: "fill",
          instr: { en: "Write unless, in case or as long as.", ru: "Напишите unless, in case или as long as.", uz: "unless, in case yoki as long as ni yozing." },
          prompt: "I'll lend you the money ___ you pay me back next week.",
          answer: ["as long as", "so long as", "provided", "provided that", "providing"],
          tr: { ru: "Я одолжу тебе деньги при условии, что ты вернёшь их на следующей неделе.", uz: "Keyingi hafta qaytarsang, senga pul qarz beraman." },
          hint: { en: "Only on this condition.", ru: "Только при этом условии.", uz: "Faqat shu shart bilan." },
          why: { en: "A condition for permission: as long as you pay me back.", ru: "Условие для разрешения: as long as you pay me back.", uz: "Ruxsat uchun shart: as long as you pay me back." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-unless-e7", kind: "fill",
          instr: { en: "Write unless, in case or as long as.", ru: "Напишите unless, in case или as long as.", uz: "unless, in case yoki as long as ni yozing." },
          prompt: "The doctor won't see you ___ you have an appointment.",
          answer: ["unless"],
          tr: { ru: "Врач не примет вас, если у вас нет записи.", uz: "Qabulga yozilmagan bo‘lsangiz, shifokor sizni qabul qilmaydi." },
          hint: { en: "= if you don't have an appointment.", ru: "= если у вас нет записи.", uz: "= agar qabulga yozilmagan bo‘lsangiz." },
          why: { en: "won't … unless you have = won't … if you don't have.", ru: "won't … unless you have = won't … if you don't have.", uz: "won't … unless you have = won't … if you don't have." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-unless-e8", kind: "fill", instr: FILL_VERB,
          prompt: "Take a jacket in case it ___ (get) cold tonight.",
          answer: ["gets"],
          tr: { ru: "Возьми куртку на случай, если вечером похолодает.", uz: "Kechqurun sovuq bo‘lib qolsa deb, kurtka ol." },
          hint: { en: "No will after in case. it → -s.", ru: "После in case нет will. it → -s.", uz: "In case dan keyin will yo‘q. it → -s." },
          why: { en: "in case + present simple: in case it gets cold.", ru: "in case + Present Simple: in case it gets cold.", uz: "in case + Present Simple: in case it gets cold." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-unless-e9", kind: "fill", instr: FILL_VERB,
          prompt: "We'll go to the lake tomorrow unless it ___ (rain).",
          answer: ["rains"],
          tr: { ru: "Завтра мы поедем на озеро, если не будет дождя.", uz: "Yomg‘ir yog‘masa, ertaga ko‘lga boramiz." },
          hint: { en: "Present simple, positive: unless already means not.", ru: "Present Simple, утвердительная форма: unless уже значит «не».", uz: "Present Simple, bo‘lishli shakl: unless ning o‘zida «emas» bor." },
          why: { en: "unless it rains = if it doesn't rain; present simple for the future.", ru: "unless it rains = if it doesn't rain; Present Simple для будущего.", uz: "unless it rains = if it doesn't rain; kelajak uchun Present Simple." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-unless-e10", kind: "order", instr: ORDER,
          words: ["Take", "an", "umbrella", "in", "case", "it", "rains."],
          tr: { ru: "Возьми зонт на случай, если пойдёт дождь.", uz: "Yomg‘ir yog‘ib qolsa deb, soyabon ol." },
          hint: { en: "Start with the instruction: Take…", ru: "Начните с указания: Take…", uz: "Ko‘rsatma bilan boshlang: Take…" },
          why: { en: "Action now + in case + present simple.", ru: "Действие сейчас + in case + Present Simple.", uz: "Hozirgi harakat + in case + Present Simple." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-unless-e11", kind: "order", instr: ORDER,
          words: ["I'll", "lend", "you", "my", "car", "as", "long", "as", "you", "drive", "carefully."],
          tr: { ru: "Я одолжу тебе машину при условии, что ты будешь ездить осторожно.", uz: "Ehtiyot bo‘lib haydasang, senga mashinamni berib turaman." },
          hint: { en: "Promise first, then the condition.", ru: "Сначала обещание, затем условие.", uz: "Avval va’da, keyin shart." },
          why: { en: "I'll lend you my car + as long as + present simple.", ru: "I'll lend you my car + as long as + Present Simple.", uz: "I'll lend you my car + as long as + Present Simple." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-unless-e12", kind: "fix", instr: FIX,
          sentence: "Unless you don't hurry, you'll miss the bus.", at: 0, answer: ["If"],
          hint: { en: "There are two negatives. Change the first word.", ru: "Здесь два отрицания. Измените первое слово.", uz: "Bu yerda ikkita inkor bor. Birinchi so‘zni o‘zgartiring." },
          why: { en: "With don't, you need if: If you don't hurry… (or: Unless you hurry…).", ru: "С don't нужно if: If you don't hurry… (или: Unless you hurry…).", uz: "Don't bilan if kerak: If you don't hurry… (yoki: Unless you hurry…)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-unless-e13", kind: "fix", instr: FIX,
          sentence: "You won't pass the exam if you study harder.", at: 5, answer: ["unless"],
          hint: { en: "Studying harder helps! The meaning is wrong.", ru: "Больше заниматься — полезно! Смысл неверный.", uz: "Ko‘proq o‘qish foydali! Ma’no noto‘g‘ri." },
          why: { en: "You won't pass unless you study harder = if you don't study harder.", ru: "You won't pass unless you study harder = если не будешь заниматься больше.", uz: "You won't pass unless you study harder = ko‘proq o‘qimasang." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-unless-e14", kind: "fix", instr: FIX,
          sentence: "You can go to the party unless you are back by eleven.", at: 6, answer: ["provided", "providing", "if"],
          hint: { en: "The father gives permission with a condition. Use one word.", ru: "Отец даёт разрешение с условием. Одно слово.", uz: "Ota shartli ruxsat beryapti. Bitta so‘z." },
          why: { en: "Permission + condition: …provided you are back by eleven (= as long as).", ru: "Разрешение + условие: …provided you are back by eleven (= as long as).", uz: "Ruxsat + shart: …provided you are back by eleven (= as long as)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-unless-e15", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "I'll take my charger in case my phone battery dies.",
            "Let's leave early in case there will be traffic.",
            "Don't touch the cake unless I say so.",
            "You can stay with us as long as you don't mind sleeping on the sofa.",
            "Call me in case you have any questions.",
          ],
          answer: [0, 2, 3],
          hint: { en: "Check for will, and check that in case is really a precaution.", ru: "Проверьте will и то, действительно ли in case выражает предосторожность.", uz: "Will ni tekshiring va in case haqiqatan ehtiyot chorasimi, tekshiring." },
          why: { en: "1, 3 and 4 are correct. 2 needs in case there is traffic (no will). 5 should be if you have any questions.", ru: "Верны 1, 3 и 4. Во 2 нужно in case there is traffic (без will). В 5 нужно if you have any questions.", uz: "1, 3 va 4 to‘g‘ri. 2 da in case there is traffic kerak (will siz). 5 da if you have any questions bo‘lishi kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-unless-e16", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence means: I will put the umbrella in my bag now, before I know the weather?",
          options: ["I'll take an umbrella in case it rains.", "I'll take an umbrella if it rains."], answer: 0,
          wrong: {
            1: { en: "if it rains = only if it is raining. If not, no umbrella.", ru: "if it rains = только если пойдёт дождь. Если нет — без зонта.", uz: "if it rains = faqat yomg‘ir yog‘sa. Yog‘masa — soyabonsiz." },
          },
          hint: { en: "Which one is a precaution?", ru: "Какое из них — предосторожность?", uz: "Qaysi biri ehtiyot chorasi?" },
          why: { en: "in case = take it anyway, just to be safe. if = take it only when it rains.", ru: "in case = взять в любом случае, на всякий случай. if = взять, только если идёт дождь.", uz: "in case = har holda olish, ehtiyot uchun. if = faqat yomg‘ir yog‘sa olish." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-unless-e17", kind: "listen", instr: LISTEN,
          say: "You can borrow my laptop as long as you give it back before Friday. I need it for work on Friday morning.",
          prompt: "What is the condition?",
          options: ["The laptop must come back before Friday.", "The laptop must not leave the house.", "The friend can keep it until the weekend."], answer: 0,
          hint: { en: "Listen after as long as.", ru: "Слушайте, что идёт после as long as.", uz: "As long as dan keyingi qismni tinglang." },
          why: { en: "as long as you give it back before Friday: that is the only condition.", ru: "as long as you give it back before Friday — это единственное условие.", uz: "as long as you give it back before Friday — yagona shart shu." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-unless-e18", kind: "listen", instr: LISTEN,
          say: "I always keep a little money in my phone case in case I lose my wallet.",
          prompt: "Why does the speaker keep money in the phone case?",
          options: ["To be safe if the wallet gets lost.", "Because the wallet is already lost.", "Because the phone is expensive."], answer: 0,
          wrong: {
            1: { en: "in case = it might happen, it hasn't happened yet.", ru: "in case = это может случиться, но ещё не случилось.", uz: "in case = bu bo‘lishi mumkin, lekin hali bo‘lmagan." },
          },
          hint: { en: "in case = a precaution.", ru: "in case = предосторожность.", uz: "in case = ehtiyot chorasi." },
          why: { en: "The money is a precaution: the wallet might get lost one day.", ru: "Деньги — это предосторожность: кошелёк может однажды потеряться.", uz: "Pul — ehtiyot chorasi: hamyon bir kun yo‘qolib qolishi mumkin." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-unless-e19", kind: "dict", instr: DICT,
          say: "Don't open the door unless you know who it is.",
          answer: ["Don't open the door unless you know who it is.", "Do not open the door unless you know who it is."],
          hint: { en: "Ten words. A warning.", ru: "Десять слов. Предупреждение.", uz: "O‘nta so‘z. Ogohlantirish." },
          why: { en: "unless you know = if you don't know.", ru: "unless you know = если ты не знаешь.", uz: "unless you know = agar bilmasang." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Notice that unless is stressed on the second syllable: un-LESS.",
          ru: "Послушайте и повторите. Обратите внимание: в unless ударение на втором слоге — un-LESS.",
          uz: "Tinglang va takrorlang. E’tibor bering: unless da urg‘u ikkinchi bo‘g‘inga tushadi — un-LESS.",
        },
        lines: [
          { voice: "m", text: "You'll miss the train unless you leave now.", tr: { ru: "Ты опоздаешь на поезд, если не выйдешь сейчас.", uz: "Hozir chiqmasang, poyezdga ulgurmaysan." } },
          { voice: "f", text: "Take a jacket in case it gets cold.", tr: { ru: "Возьми куртку на случай, если похолодает.", uz: "Sovuq bo‘lib qolsa deb, kurtka ol." } },
          { voice: "m2", text: "You can borrow my bike as long as you bring it back tomorrow.", tr: { ru: "Можешь взять мой велосипед, если вернёшь его завтра.", uz: "Ertaga qaytarsang, velosipedimni olishing mumkin." } },
          { voice: "f2", text: "Don't call me after ten unless it's urgent.", tr: { ru: "Не звони мне после десяти, если это не срочно.", uz: "Shoshilinch bo‘lmasa, o‘ndan keyin qo‘ng‘iroq qilma." } },
          { voice: "m", text: "Write down my number in case you get lost.", tr: { ru: "Запиши мой номер на случай, если заблудишься.", uz: "Adashib qolsang deb, raqamimni yozib ol." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "A friend is going to stay in your flat for a week while you are away. Write a note with instructions and house rules. Use unless, in case and as long as (or provided that) at least twice each.",
          ru: "Друг поживёт в вашей квартире неделю, пока вас не будет. Напишите записку с инструкциями и правилами. Используйте unless, in case и as long as (или provided that) хотя бы по два раза.",
          uz: "Siz yo‘qligingizda do‘stingiz bir hafta kvartirangizda yashaydi. Ko‘rsatmalar va uy qoidalari bilan xat yozing. unless, in case va as long as (yoki provided that) ni kamida ikki martadan ishlating.",
        },
        tips: [
          { en: "Present simple after unless, in case and as long as, even for the future.", ru: "После unless, in case и as long as — Present Simple, даже для будущего.", uz: "unless, in case va as long as dan keyin kelajak uchun ham Present Simple." },
          { en: "Use in case only for precautions (things you do or prepare now).", ru: "Используйте in case только для предосторожностей (то, что делают или готовят заранее).", uz: "In case ni faqat ehtiyot choralari uchun ishlating (oldindan qilinadigan ishlar)." },
          { en: "Use if for normal conditions: Call me if you have a problem.", ru: "Для обычных условий используйте if: Call me if you have a problem.", uz: "Oddiy shartlar uchun if ishlating: Call me if you have a problem." },
        ],
        model: "Hi Sara! Welcome to my flat. Here are a few things you need to know. The keys are on the table, and there is a spare key under the plant in case you lose them. You can use my laptop as long as you don't install any games on it. Please water the plants on the balcony every two days unless it rains. There is a first-aid kit in the bathroom in case you need it. You can invite friends provided that they leave before eleven, because the neighbours go to bed early. Don't open the door to strangers unless they show you an ID card. Call me if you have any problems. Enjoy your week!",
        modelTr: {
          ru: "Привет, Сара! Добро пожаловать в мою квартиру. Вот несколько вещей, которые тебе нужно знать. Ключи на столе, а под цветком лежит запасной ключ на случай, если ты их потеряешь. Можешь пользоваться моим ноутбуком, только не устанавливай на него игры. Пожалуйста, поливай растения на балконе каждые два дня, если не будет дождя. В ванной есть аптечка на всякий случай. Можешь приглашать друзей при условии, что они уйдут до одиннадцати, потому что соседи рано ложатся спать. Не открывай дверь незнакомцам, если они не покажут удостоверение. Звони мне, если будут проблемы. Хорошей недели!",
          uz: "Salom, Sara! Kvartiramga xush kelibsan. Bilishing kerak bo‘lgan bir nechta narsa bor. Kalitlar stol ustida, ularni yo‘qotib qo‘ysang deb, gul tagida zaxira kalit bor. Noutbukimdan foydalanishing mumkin, faqat unga o‘yin o‘rnatma. Yomg‘ir yog‘masa, balkondagi o‘simliklarni har ikki kunda sug‘or. Kerak bo‘lib qolsa deb, hammomda dori qutisi bor. Do‘stlaringni taklif qilishing mumkin, faqat ular soat o‘n birdan oldin ketishsin, chunki qo‘shnilar erta yotishadi. Notanish odamlar shaxsiy guvohnomasini ko‘rsatmasa, eshikni ochma. Muammo bo‘lsa, menga qo‘ng‘iroq qil. Haftang yaxshi o‘tsin!",
        },
      },
    ],
    quiz: [
      {
        id: "b1-unless-q1", kind: "mc", instr: CHOOSE,
        prompt: "I won't go to the cinema ___ you come with me.",
        options: ["unless", "in case", "as long as"], answer: 0,
        hint: { en: "= if you don't come with me.", ru: "= если ты не пойдёшь со мной.", uz: "= agar men bilan bormasang." },
        why: { en: "won't … unless you come = won't … if you don't come.", ru: "won't … unless you come = won't … if you don't come.", uz: "won't … unless you come = won't … if you don't come." },
      },
      {
        id: "b1-unless-q2", kind: "mc", instr: CHOOSE,
        prompt: "I'll make some extra food ___ more guests arrive.",
        options: ["in case", "unless", "provided that"], answer: 0,
        hint: { en: "Extra food now, just to be safe.", ru: "Дополнительная еда сейчас, на всякий случай.", uz: "Qo‘shimcha ovqat hozir, har ehtimolga qarshi." },
        why: { en: "A precaution: in case more guests arrive.", ru: "Предосторожность: in case more guests arrive.", uz: "Ehtiyot chorasi: in case more guests arrive." },
      },
      {
        id: "b1-unless-q3", kind: "fill", instr: FILL_VERB,
        prompt: "You can watch the film as long as you ___ (finish) your homework first.",
        answer: ["finish"],
        tr: { ru: "Можешь посмотреть фильм, если сначала закончишь домашнее задание.", uz: "Avval uy vazifangni tugatsang, filmni ko‘rishing mumkin." },
        hint: { en: "No will after as long as.", ru: "После as long as нет will.", uz: "As long as dan keyin will yo‘q." },
        why: { en: "as long as + present simple: as long as you finish.", ru: "as long as + Present Simple: as long as you finish.", uz: "as long as + Present Simple: as long as you finish." },
      },
      {
        id: "b1-unless-q4", kind: "fix", instr: FIX,
        sentence: "Visitors can't enter the museum if they have a ticket.", at: 5, answer: ["unless"],
        hint: { en: "The meaning is wrong: a ticket lets you in.", ru: "Смысл неверный: билет как раз даёт право войти.", uz: "Ma’no noto‘g‘ri: chipta bilan kirish mumkin-ku." },
        why: { en: "Visitors can't enter unless they have a ticket = if they don't have a ticket.", ru: "Visitors can't enter unless they have a ticket = если у них нет билета.", uz: "Visitors can't enter unless they have a ticket = agar chiptasi bo‘lmasa." },
      },
      {
        id: "b1-unless-q5", kind: "multi", instr: CHOOSE_ALL,
        prompt: "Which sentences mean 'Come to my party only if you bring a dish'?",
        options: ["You can come as long as you bring a dish.", "You can come provided that you bring a dish.", "You can come in case you bring a dish.", "You can't come unless you bring a dish."],
        answer: [0, 1, 3],
        hint: { en: "Three of them express a condition.", ru: "Три из них выражают условие.", uz: "Ulardan uchtasi shartni bildiradi." },
        why: { en: "as long as, provided that and can't … unless all mean only if. in case is for a precaution, not a condition.", ru: "as long as, provided that и can't … unless значат «только если». in case — для предосторожности, а не условия.", uz: "as long as, provided that va can't … unless — barchasi «faqat … bo‘lsa» degani. in case esa shart emas, ehtiyot chorasi uchun." },
      },
    ],
  },
  {
    id: "b1-wish", level: "b1", unit: "b1-u5", title: "wish: present wishes",
    mins: 20, skills: ["grammar", "vocabulary", "listening"],
    goal: {
      en: "You will be able to say what you would like to be different in your life now with I wish + past simple, I wish I could and I wish + were, and choose correctly between wish and hope.",
      ru: "Вы научитесь говорить о том, что хотели бы изменить в своей жизни сейчас, с помощью I wish + Past Simple, I wish I could и I wish + were, и правильно выбирать между wish и hope.",
      uz: "Siz I wish + Past Simple, I wish I could va I wish + were yordamida hozirgi hayotingizda nimani o‘zgartirishni xohlashingiz haqida gapirishni hamda wish va hope orasida to‘g‘ri tanlashni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "I wish + past simple = I'd like the present to be different", ru: "I wish + Past Simple = хочу, чтобы сейчас было иначе", uz: "I wish + Past Simple = hozirgi holat boshqacha bo‘lishini istayman" },
        body: {
          en: "We use I wish to talk about a present situation that we are not happy with and would like to be different. After wish we use the past simple, but the meaning is present, just like in the second conditional. I wish I had more time. (I don't have much time.) I wish I lived near the sea. (I live far from the sea.) For a negative wish, use didn't: I wish I didn't have to get up so early. (I have to get up early.) The real situation is always the opposite of the wish.",
          ru: "I wish используется, чтобы сказать о ситуации в настоящем, которая нам не нравится и которую мы хотели бы изменить. После wish ставится Past Simple, но смысл настоящий — так же, как во втором условном. I wish I had more time (Жаль, что у меня мало времени / Хотел бы я, чтобы у меня было больше времени). I wish I lived near the sea (Жаль, что я не живу у моря). Для отрицательного желания используйте didn't: I wish I didn't have to get up so early (Жаль, что мне приходится так рано вставать). Реальная ситуация всегда противоположна желанию. По-русски часто удобно переводить через «жаль, что…» с обратным смыслом.",
          uz: "I wish bizga yoqmaydigan va o‘zgarishini istaydigan hozirgi vaziyat haqida gapirish uchun ishlatiladi. Wish dan keyin Past Simple ishlatiladi, lekin ma’no hozirgi — xuddi ikkinchi tur shart gapdagidek. I wish I had more time (Qani endi vaqtim ko‘proq bo‘lsa — vaqtim kam). I wish I lived near the sea (Qani endi dengiz yonida yashasam — men dengizdan uzoqda yashayman). Inkor istak uchun didn't ishlatiladi: I wish I didn't have to get up so early (Qani endi bunchalik erta turmasam — erta turishim kerak). Haqiqiy vaziyat doim istakning aksi bo‘ladi. O‘zbek tilida ko‘pincha «qani endi…», «… bo‘lsa edi» deb tarjima qilinadi.",
        },
        rules: [
          { en: "I wish + past simple: I wish I knew the answer. (I don't know it.)", ru: "I wish + Past Simple: I wish I knew the answer. (Я не знаю ответа.)", uz: "I wish + Past Simple: I wish I knew the answer. (Javobni bilmayman.)" },
          { en: "Negative: I wish + didn't: I wish it didn't rain so much here. (It rains a lot.)", ru: "Отрицание: I wish + didn't: I wish it didn't rain so much here. (Здесь много дождей.)", uz: "Inkor: I wish + didn't: I wish it didn't rain so much here. (Bu yerda yomg‘ir ko‘p yog‘adi.)" },
          { en: "About other people: I wish my brother tidied his room. She wishes she had a sister.", ru: "О других людях: I wish my brother tidied his room. She wishes she had a sister.", uz: "Boshqalar haqida: I wish my brother tidied his room. She wishes she had a sister." },
        ],
        pattern: "wish + subject + past simple (present meaning)",
      },
      {
        t: "explain",
        head: { en: "I wish I could… · I wish I were… · If only…", ru: "I wish I could… · I wish I were… · If only…", uz: "I wish I could… · I wish I were… · If only…" },
        body: {
          en: "For ability, use could + base verb: I wish I could drive. (I can't drive.) With be, were is used for all persons, especially in writing: I wish I were taller. I wish it were Friday. In conversation many people say was (I wish it was Friday), and that is also acceptable. If only is a stronger, more emotional way to say I wish, often with an exclamation mark: If only I had a car! If only it were summer!",
          ru: "Для умения или возможности используйте could + начальная форма: I wish I could drive (Жаль, что я не умею водить). С глаголом be для всех лиц используется were, особенно в письменной речи: I wish I were taller. I wish it were Friday. В разговоре многие говорят was (I wish it was Friday), и это тоже допустимо. If only — более сильный, эмоциональный вариант I wish, часто с восклицательным знаком: If only I had a car! (Эх, если бы у меня была машина!) If only it were summer!",
          uz: "Qobiliyat yoki imkoniyat uchun could + asosiy fe’l ishlatiladi: I wish I could drive (Qani endi mashina hayday olsam — hayday olmayman). Be fe’li bilan barcha shaxslar uchun were ishlatiladi, ayniqsa yozma nutqda: I wish I were taller. I wish it were Friday. So‘zlashuvda ko‘pchilik was deydi (I wish it was Friday), bu ham qabul qilinadi. If only — I wish ning kuchliroq, his-hayajonli shakli, ko‘pincha undov belgisi bilan: If only I had a car! (Qani endi mashinam bo‘lsa!) If only it were summer!",
        },
        rules: [
          { en: "can → could: I wish I could speak Korean. I wish we could stay longer.", ru: "can → could: I wish I could speak Korean. I wish we could stay longer.", uz: "can → could: I wish I could speak Korean. I wish we could stay longer." },
          { en: "am / is / are → were: I wish I were more confident. I wish my room were bigger.", ru: "am / is / are → were: I wish I were more confident. I wish my room were bigger.", uz: "am / is / are → were: I wish I were more confident. I wish my room were bigger." },
          { en: "If only + past = a strong wish: If only I didn't have so much homework!", ru: "If only + прошедшее = сильное желание: If only I didn't have so much homework!", uz: "If only + o‘tgan zamon = kuchli istak: If only I didn't have so much homework!" },
        ],
        pattern: "I wish I could + verb · I wish + were · If only + past simple!",
      },
      {
        t: "explain",
        head: { en: "wish or hope? And when NOT to use wish + past", ru: "wish или hope? И когда НЕ нужно wish + прошедшее", uz: "wish yoki hope? Va wish + o‘tgan zamon qachon ishlatilMAYDI" },
        body: {
          en: "Use wish for things that are not true or are impossible now. Use hope for things that are possible and may really happen: I hope you pass your exam (it's possible), NOT I wish you pass. After hope we use the present or will. Don't use a present tense after wish: I wish I have… and I wish I can… are wrong. Also don't say I wish I would…: for your own wishes use the past or could. One more use: wish + person + noun is a polite greeting: I wish you good luck. We wish you a happy birthday! Wishes about the past (I wish I had studied harder) are a different structure; you will learn them later.",
          ru: "Wish используется для того, что сейчас не является правдой или невозможно. Hope — для того, что возможно и может действительно случиться: I hope you pass your exam (Надеюсь, ты сдашь экзамен — это возможно), а НЕ I wish you pass. После hope используется настоящее время или will. После wish не ставится настоящее время: I wish I have… и I wish I can… — ошибки. Также не говорите I wish I would…: для своих желаний используйте прошедшее время или could. Ещё одно употребление: wish + человек + существительное — вежливое пожелание: I wish you good luck. We wish you a happy birthday! Сожаления о прошлом (I wish I had studied harder) — это другая конструкция, её вы изучите позже.",
          uz: "Wish hozir haqiqat bo‘lmagan yoki imkonsiz narsalar uchun ishlatiladi. Hope — mumkin bo‘lgan va haqiqatan sodir bo‘lishi mumkin narsalar uchun: I hope you pass your exam (Imtihondan o‘tasan deb umid qilaman — bu mumkin), I wish you pass — XATO. Hope dan keyin hozirgi zamon yoki will ishlatiladi. Wish dan keyin hozirgi zamon qo‘yilmaydi: I wish I have… va I wish I can… — xato. I wish I would… ham demang: o‘zingizning istaklaringiz uchun o‘tgan zamon yoki could ishlating. Yana bir qo‘llanish: wish + shaxs + ot — xushmuomala tilak: I wish you good luck. We wish you a happy birthday! O‘tmish haqidagi afsuslar (I wish I had studied harder) — boshqa qurilma, uni keyinroq o‘rganasiz.",
        },
        rules: [
          { en: "Possible → hope + present / will: I hope it's sunny tomorrow.", ru: "Возможно → hope + настоящее / will: I hope it's sunny tomorrow.", uz: "Mumkin → hope + hozirgi zamon / will: I hope it's sunny tomorrow." },
          { en: "Not true now / impossible → wish + past: I wish it were sunny today. (It's raining.)", ru: "Неправда сейчас / невозможно → wish + прошедшее: I wish it were sunny today. (Идёт дождь.)", uz: "Hozir haqiqat emas / imkonsiz → wish + o‘tgan zamon: I wish it were sunny today. (Yomg‘ir yog‘yapti.)" },
          { en: "NOT I wish I have / I wish I can / I wish I would → I wish I had / I wish I could.", ru: "НЕ I wish I have / I wish I can / I wish I would → I wish I had / I wish I could.", uz: "I wish I have / I wish I can / I wish I would — XATO → I wish I had / I wish I could." },
          { en: "Greetings: wish + person + noun: I wish you a safe journey.", ru: "Пожелания: wish + человек + существительное: I wish you a safe journey.", uz: "Tilaklar: wish + shaxs + ot: I wish you a safe journey." },
        ],
        pattern: "hope + present (possible) · wish + past (not true now)",
      },
      {
        t: "examples",
        items: [
          {
            en: "I wish I had more time to see my friends.", tr: { ru: "Жаль, что у меня мало времени на встречи с друзьями.", uz: "Qani endi do‘stlarim bilan ko‘rishishga vaqtim ko‘proq bo‘lsa." }, hl: "I wish I had",
            note: { en: "Reality: I don't have much time.", ru: "Реальность: времени у меня мало.", uz: "Haqiqat: vaqtim kam." },
          },
          { en: "I wish I lived closer to my university.", tr: { ru: "Жаль, что я живу далеко от университета.", uz: "Qani endi universitetimga yaqinroq yashasam." }, hl: "I wish I lived" },
          { en: "I wish I didn't have to work on Saturdays.", tr: { ru: "Жаль, что мне приходится работать по субботам.", uz: "Qani endi shanba kunlari ishlamasam." }, hl: "didn't have to" },
          { en: "I wish I could speak English fluently.", tr: { ru: "Жаль, что я не говорю по-английски свободно.", uz: "Qani endi inglizcha erkin gapira olsam." }, hl: "I wish I could" },
          { en: "Madina wishes she were more confident in class.", tr: { ru: "Мадине хотелось бы быть увереннее на занятиях.", uz: "Madina darsda o‘ziga ko‘proq ishonsa edi, deb orzu qiladi." }, hl: "wishes she were" },
          { en: "I wish my little brother didn't play computer games all day.", tr: { ru: "Жаль, что мой младший брат целыми днями играет в компьютерные игры.", uz: "Qani endi ukam kun bo‘yi kompyuter o‘yini o‘ynamasa." }, hl: "didn't play" },
          {
            en: "If only it were the weekend!", tr: { ru: "Эх, если бы сейчас были выходные!", uz: "Qani endi hozir dam olish kuni bo‘lsa!" }, hl: "If only it were",
            note: { en: "If only = a stronger, more emotional wish.", ru: "If only = более сильное, эмоциональное желание.", uz: "If only = kuchliroq, his-hayajonli istak." },
          },
          { en: "I wish the bus weren't so crowded in the morning.", tr: { ru: "Жаль, что утром автобус такой переполненный.", uz: "Qani endi ertalab avtobus bunchalik tiqilinch bo‘lmasa." }, hl: "weren't so crowded" },
          {
            en: "I hope you get the job!", tr: { ru: "Надеюсь, ты получишь эту работу!", uz: "Umid qilamanki, o‘sha ishni olasan!" }, hl: "I hope you get",
            note: { en: "Possible in the future → hope, not wish.", ru: "Возможно в будущем → hope, а не wish.", uz: "Kelajakda mumkin → wish emas, hope." },
          },
          { en: "We wish you a happy birthday and lots of luck!", tr: { ru: "Желаем тебе счастливого дня рождения и удачи!", uz: "Senga tug‘ilgan kuning muborak bo‘lsin, omad tilaymiz!" }, hl: "We wish you a happy birthday" },
          { en: "Do you ever wish you were a child again?", tr: { ru: "Тебе когда-нибудь хочется снова стать ребёнком?", uz: "Hech qachon yana bola bo‘lishni xohlaysanmi?" }, hl: "wish you were" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "wish", ipa: "/wɪʃ/", pos: "verb", def: { en: "to want something that is not true or not possible now", ru: "хотеть того, что сейчас не является правдой или невозможно", uz: "hozir haqiqat bo‘lmagan yoki imkonsiz narsani xohlamoq" }, tr: { ru: "желать, жалеть что не…", uz: "istamoq, orzu qilmoq" }, ex: "I wish I knew more people in this city.", exTr: { ru: "Жаль, что я знаю так мало людей в этом городе.", uz: "Qani endi bu shaharda ko‘proq odamni tanisam." } },
          { w: "if only", ipa: "/ɪf ˈəʊn.li/", pos: "phrase", def: { en: "a strong way to say I wish", ru: "сильный способ сказать I wish", uz: "I wish ni kuchli ifodalash usuli" }, tr: { ru: "если бы только", uz: "qani endi" }, ex: "If only I could stay in bed today!", exTr: { ru: "Эх, если бы я мог сегодня остаться в постели!", uz: "Qani endi bugun to‘shakda qola olsam!" } },
          { w: "hope", ipa: "/həʊp/", pos: "verb", def: { en: "to want something that is possible to happen", ru: "хотеть того, что вполне может случиться", uz: "sodir bo‘lishi mumkin bo‘lgan narsani xohlamoq" }, tr: { ru: "надеяться", uz: "umid qilmoq" }, ex: "I hope the weather is good for your trip.", exTr: { ru: "Надеюсь, погода будет хорошей для твоей поездки.", uz: "Sayohatingga ob-havo yaxshi bo‘ladi, deb umid qilaman." } },
          { w: "homesick", ipa: "/ˈhəʊm.sɪk/", pos: "adjective", def: { en: "sad because you are far from home and family", ru: "грустный, потому что вы далеко от дома и семьи", uz: "uydan va oiladan uzoqda bo‘lgani uchun g‘amgin" }, tr: { ru: "тоскующий по дому", uz: "uyni sog‘ingan" }, ex: "In his first month in Moscow, Timur was very homesick.", exTr: { ru: "В первый месяц в Москве Тимур очень скучал по дому.", uz: "Moskvadagi birinchi oyida Temur uyini juda sog‘indi." } },
          { w: "commute", ipa: "/kəˈmjuːt/", pos: "noun", def: { en: "the journey to work or school every day", ru: "ежедневная дорога на работу или учёбу", uz: "har kuni ishga yoki o‘qishga boradigan yo‘l" }, tr: { ru: "дорога на работу", uz: "ishga qatnov" }, ex: "My commute takes an hour each way.", exTr: { ru: "Дорога на работу занимает у меня час в одну сторону.", uz: "Ishga qatnovim bir tomonga bir soat oladi." } },
          { w: "crowded", ipa: "/ˈkraʊ.dɪd/", pos: "adjective", def: { en: "full of people", ru: "заполненный людьми", uz: "odamlarga to‘la" }, tr: { ru: "переполненный", uz: "tiqilinch, gavjum" }, ex: "The metro is always crowded at eight o'clock.", exTr: { ru: "В восемь часов метро всегда переполнено.", uz: "Soat sakkizda metro doim tiqilinch bo‘ladi." } },
          { w: "fluently", ipa: "/ˈfluː.ənt.li/", pos: "adverb", def: { en: "easily and well, without stopping (about speaking a language)", ru: "легко и хорошо, без остановок (о владении языком)", uz: "oson va yaxshi, to‘xtamasdan (til haqida)" }, tr: { ru: "свободно, бегло", uz: "erkin, ravon" }, ex: "Anna speaks three languages fluently.", exTr: { ru: "Анна свободно говорит на трёх языках.", uz: "Anna uchta tilda erkin gapiradi." } },
          { w: "confident", ipa: "/ˈkɒn.fɪ.dənt/", pos: "adjective", def: { en: "sure that you can do things well", ru: "уверенный, что можешь делать что-то хорошо", uz: "ishlarni yaxshi qila olishiga ishongan" }, tr: { ru: "уверенный", uz: "o‘ziga ishongan" }, ex: "She feels more confident when she has practised.", exTr: { ru: "Она чувствует себя увереннее, когда потренируется.", uz: "Mashq qilib olganda u o‘ziga ko‘proq ishonadi." } },
          { w: "shy", ipa: "/ʃaɪ/", pos: "adjective", def: { en: "nervous about talking to people you don't know", ru: "стесняющийся говорить с незнакомыми людьми", uz: "notanish odamlar bilan gaplashishdan uyaladigan" }, tr: { ru: "застенчивый", uz: "uyatchan" }, ex: "I was very shy at my new school.", exTr: { ru: "В новой школе я очень стеснялся.", uz: "Yangi maktabimda juda uyatchan edim." } },
          { w: "flatmate", ipa: "/ˈflæt.meɪt/", pos: "noun", def: { en: "a person who shares a flat with you", ru: "человек, с которым вы вместе снимаете квартиру", uz: "siz bilan bir kvartirada yashaydigan odam" }, tr: { ru: "сосед по квартире", uz: "kvartiradosh" }, ex: "My flatmate cooks amazing plov.", exTr: { ru: "Мой сосед по квартире готовит потрясающий плов.", uz: "Kvartiradoshim ajoyib palov pishiradi." } },
          { w: "noisy", ipa: "/ˈnɔɪ.zi/", pos: "adjective", def: { en: "making a lot of loud sounds", ru: "производящий много громких звуков", uz: "ko‘p baland tovush chiqaradigan" }, tr: { ru: "шумный", uz: "shovqinli" }, ex: "I wish our street weren't so noisy at night.", exTr: { ru: "Жаль, что на нашей улице так шумно ночью.", uz: "Qani endi ko‘chamiz kechasi bunchalik shovqinli bo‘lmasa." } },
          { w: "miss", ipa: "/mɪs/", pos: "verb", def: { en: "to feel sad because someone or something is not with you", ru: "грустить, потому что кого-то или чего-то нет рядом", uz: "kimdir yoki nimadir yoningizda yo‘qligidan g‘amgin bo‘lmoq" }, tr: { ru: "скучать", uz: "sog‘inmoq" }, ex: "I miss my grandmother's cooking.", exTr: { ru: "Я скучаю по бабушкиной стряпне.", uz: "Buvimning taomlarini sog‘inaman." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "Timur! How's life in Moscow? You look tired.", tr: { ru: "Тимур! Как жизнь в Москве? Ты выглядишь уставшим.", uz: "Temur! Moskvada hayot qalay? Charchagan ko‘rinasan." } },
          { who: "Timur", voice: "m", text: "I am. My commute is terrible. I wish I lived closer to the university.", tr: { ru: "Так и есть. Дорога на учёбу ужасная. Жаль, что я живу далеко от университета.", uz: "Ha, charchadim. Qatnovim dahshat. Qani endi universitetga yaqinroq yashasam." } },
          { who: "Madina", voice: "f", text: "How long does it take?", tr: { ru: "Сколько времени занимает дорога?", uz: "Qancha vaqt ketadi?" } },
          { who: "Timur", voice: "m", text: "An hour and a half. And the metro is so crowded. I wish I had a bike, but it's too cold for cycling now.", tr: { ru: "Полтора часа. И в метро такая толкучка. Хотел бы я велосипед, но сейчас слишком холодно, чтобы кататься.", uz: "Bir yarim soat. Metro esa juda tiqilinch. Qani endi velosipedim bo‘lsa, lekin hozir velosipedda yurish uchun juda sovuq." } },
          { who: "Madina", voice: "f", text: "Are you homesick?", tr: { ru: "Скучаешь по дому?", uz: "Uyni sog‘indingmi?" } },
          { who: "Timur", voice: "m", text: "A bit. I miss Mum's cooking. If only I could cook like her!", tr: { ru: "Немного. Скучаю по маминой еде. Эх, если бы я умел готовить, как она!", uz: "Biroz. Oyimning taomlarini sog‘indim. Qani endi u kishidek ovqat pishira olsam!" } },
          { who: "Madina", voice: "f", text: "I'll send you her plov recipe. What about your flatmate?", tr: { ru: "Пришлю тебе её рецепт плова. А как твой сосед по квартире?", uz: "Senga uning palov retseptini yuboraman. Kvartiradoshing-chi?" } },
          { who: "Timur", voice: "m", text: "He's nice, but I wish he weren't so noisy at night. He plays the guitar until two!", tr: { ru: "Он хороший, но жаль, что он так шумит по ночам. Он играет на гитаре до двух!", uz: "U yaxshi, lekin qani endi kechasi bunchalik shovqin qilmasa. U soat ikkigacha gitara chaladi!" } },
          { who: "Madina", voice: "f", text: "Poor you! Well, I hope your exams go well next week.", tr: { ru: "Бедняга! Что ж, надеюсь, экзамены на следующей неделе пройдут хорошо.", uz: "Bechora! Mayli, keyingi haftadagi imtihonlaring yaxshi o‘tadi, deb umid qilaman." } },
          { who: "Timur", voice: "m", text: "Thanks. I wish you were here, sis.", tr: { ru: "Спасибо. Жаль, что тебя здесь нет, сестрёнка.", uz: "Rahmat. Qani endi shu yerda bo‘lsang, singlim." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I wish I have more money.", right: "I wish I had more money.",
            why: { en: "After wish, use the past simple for a present wish: had, not have.", ru: "После wish для желания о настоящем используется Past Simple: had, а не have.", uz: "Wish dan keyin hozirgi istak uchun Past Simple ishlatiladi: have emas, had." },
          },
          {
            wrong: "I wish I can drive.", right: "I wish I could drive.",
            why: { en: "can becomes could after wish.", ru: "После wish can превращается в could.", uz: "Wish dan keyin can — could ga aylanadi." },
          },
          {
            wrong: "I wish you pass your exam!", right: "I hope you pass your exam!",
            why: { en: "Passing is possible, so use hope. wish + past is for things that are not true now. (Russian желаю удачи = I wish you good luck, with a noun.)", ru: "Сдать экзамен возможно, поэтому нужно hope. wish + прошедшее — для того, что сейчас неправда. («Желаю удачи» = I wish you good luck — с существительным.)", uz: "Imtihondan o‘tish mumkin, shuning uchun hope kerak. wish + o‘tgan zamon — hozir haqiqat bo‘lmagan narsalar uchun. («Omad tilayman» = I wish you good luck — ot bilan.)" },
          },
          {
            wrong: "I wish I would be taller.", right: "I wish I were taller.",
            why: { en: "Don't use would for your own wishes. With be, use were (or was in conversation).", ru: "Не используйте would в желаниях о себе. С be — were (в разговоре и was).", uz: "O‘zingiz haqidagi istaklarda would ishlatmang. Be bilan — were (so‘zlashuvda was ham)." },
          },
          {
            wrong: "I wish I don't have to get up so early.", right: "I wish I didn't have to get up so early.",
            why: { en: "Negative wish: didn't + verb, not don't.", ru: "Отрицательное желание: didn't + глагол, а не don't.", uz: "Inkor istak: don't emas, didn't + fe’l." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-wish-e1", kind: "mc", instr: CHOOSE,
          prompt: "I wish I ___ more free time.",
          options: ["had", "have", "will have"], answer: 0,
          wrong: {
            1: { en: "After wish, use the past simple, not the present.", ru: "После wish нужен Past Simple, а не настоящее время.", uz: "Wish dan keyin hozirgi zamon emas, Past Simple kerak." },
            2: { en: "No will after wish.", ru: "После wish нет will.", uz: "Wish dan keyin will yo‘q." },
          },
          hint: { en: "wish + past simple.", ru: "wish + Past Simple.", uz: "wish + Past Simple." },
          why: { en: "I wish I had more free time (but I don't).", ru: "I wish I had more free time (но времени нет).", uz: "I wish I had more free time (lekin vaqtim yo‘q)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-wish-e2", kind: "mc", instr: CHOOSE,
          prompt: "I wish I ___ swim. Everyone goes to the pool without me.",
          options: ["could", "can", "would"], answer: 0,
          wrong: {
            1: { en: "can becomes could after wish.", ru: "После wish can становится could.", uz: "Wish dan keyin can — could bo‘ladi." },
            2: { en: "Don't use would for your own wishes.", ru: "Не используйте would в желаниях о себе.", uz: "O‘z istaklaringizda would ishlatmang." },
          },
          hint: { en: "Ability: can → ?", ru: "Умение: can → ?", uz: "Qobiliyat: can → ?" },
          why: { en: "For ability, I wish I could + verb: I wish I could swim.", ru: "Для умения: I wish I could + глагол: I wish I could swim.", uz: "Qobiliyat uchun: I wish I could + fe’l: I wish I could swim." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-wish-e3", kind: "mc", instr: CHOOSE,
          prompt: "Your friend has a job interview tomorrow. You say: \"I ___ it goes well!\"",
          options: ["hope", "wish"], answer: 0,
          wrong: {
            1: { en: "The interview can really go well, so it's hope + present.", ru: "Собеседование действительно может пройти хорошо, поэтому hope + настоящее.", uz: "Suhbat haqiqatan yaxshi o‘tishi mumkin, shuning uchun hope + hozirgi zamon." },
          },
          hint: { en: "Is it possible? Look at goes (present).", ru: "Это возможно? Посмотрите на goes (настоящее).", uz: "Bu mumkinmi? goes ga qarang (hozirgi zamon)." },
          why: { en: "For possible future events, use hope: I hope it goes well.", ru: "Для возможных событий в будущем — hope: I hope it goes well.", uz: "Kelajakdagi mumkin bo‘lgan voqealar uchun hope: I hope it goes well." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-wish-e4", kind: "mc", instr: CHOOSE,
          prompt: "\"I wish I were taller.\" What is true?",
          options: ["The speaker is not very tall.", "The speaker is very tall.", "The speaker will grow next year."], answer: 0,
          hint: { en: "The reality is the opposite of the wish.", ru: "Реальность противоположна желанию.", uz: "Haqiqat istakning aksi." },
          why: { en: "I wish I were taller = I'm not tall, and I'm not happy about it.", ru: "I wish I were taller = я невысокий, и мне это не нравится.", uz: "I wish I were taller = men baland bo‘yli emasman va bundan noroziman." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-wish-e5", kind: "fill", instr: FILL_VERB,
          prompt: "I wish we ___ (live) closer to the city centre.",
          answer: ["lived"],
          tr: { ru: "Жаль, что мы живём далеко от центра города.", uz: "Qani endi shahar markaziga yaqinroq yashasak." },
          hint: { en: "wish + past simple.", ru: "wish + Past Simple.", uz: "wish + Past Simple." },
          why: { en: "Present situation, past form: I wish we lived closer.", ru: "Ситуация в настоящем, форма прошедшего: I wish we lived closer.", uz: "Hozirgi vaziyat, o‘tgan zamon shakli: I wish we lived closer." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-wish-e6", kind: "fill", instr: FILL_VERB,
          prompt: "I wish I ___ (not / have) to get up at six every day.",
          answer: ["didn't have", "did not have"],
          tr: { ru: "Жаль, что мне приходится вставать в шесть каждый день.", uz: "Qani endi har kuni soat oltida turmasam." },
          hint: { en: "Negative past: didn't + verb.", ru: "Отрицание в прошедшем: didn't + глагол.", uz: "O‘tgan zamonda inkor: didn't + fe’l." },
          why: { en: "I have to get up early (reality) → I wish I didn't have to.", ru: "Мне приходится рано вставать (реальность) → I wish I didn't have to.", uz: "Erta turishim kerak (haqiqat) → I wish I didn't have to." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-wish-e7", kind: "fill", instr: FILL_VERB,
          prompt: "Olga wishes she ___ (can) speak Uzbek with her neighbours.",
          answer: ["could"],
          tr: { ru: "Ольге хотелось бы уметь говорить по-узбекски с соседями.", uz: "Olga qo‘shnilari bilan o‘zbekcha gaplasha olishni xohlaydi." },
          hint: { en: "can → could.", ru: "can → could.", uz: "can → could." },
          why: { en: "Ability after wish: she wishes she could speak…", ru: "Умение после wish: she wishes she could speak…", uz: "Wish dan keyin qobiliyat: she wishes she could speak…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-wish-e8", kind: "fill", instr: FILL_VERB,
          prompt: "I wish my room ___ (be) a bit bigger.",
          answer: ["were", "was"],
          tr: { ru: "Хотелось бы, чтобы моя комната была немного больше.", uz: "Qani endi xonam biroz kattaroq bo‘lsa." },
          hint: { en: "be after wish: were (or was in conversation).", ru: "be после wish: were (в разговоре — was).", uz: "Wish dan keyin be: were (so‘zlashuvda was)." },
          why: { en: "I wish my room were bigger. Were is better in writing; was is common in speech.", ru: "I wish my room were bigger. Were лучше на письме; was часто в устной речи.", uz: "I wish my room were bigger. Yozuvda were yaxshiroq; og‘zaki nutqda was ko‘p ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-wish-e9", kind: "match",
          instr: { en: "Match each situation with the wish.", ru: "Соедините каждую ситуацию с желанием.", uz: "Har bir vaziyatni istak bilan moslang." },
          pairs: [
            { en: "I can't drive.", m: { en: "I wish I could drive.", ru: "Жаль, что я не умею водить.", uz: "Qani endi mashina hayday olsam." } },
            { en: "I'm very shy.", m: { en: "I wish I were more confident.", ru: "Хотел бы я быть увереннее.", uz: "Qani endi o‘zimga ko‘proq ishonsam." } },
            { en: "My job is boring.", m: { en: "I wish I had a more interesting job.", ru: "Хотел бы я работу поинтереснее.", uz: "Qani endi qiziqroq ishim bo‘lsa." } },
            { en: "It rains a lot here.", m: { en: "I wish it didn't rain so much.", ru: "Жаль, что здесь так много дождей.", uz: "Qani endi bunchalik ko‘p yomg‘ir yog‘masa." } },
          ],
          hint: { en: "The wish is the opposite of the situation.", ru: "Желание противоположно ситуации.", uz: "Istak vaziyatning aksi." },
          why: { en: "can't → could; am shy → were more confident; boring job → had a more interesting job; rains → didn't rain.", ru: "can't → could; застенчивый → were more confident; скучная работа → had a more interesting job; rains → didn't rain.", uz: "can't → could; uyatchan → were more confident; zerikarli ish → had a more interesting job; rains → didn't rain." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-wish-e10", kind: "order", instr: ORDER,
          words: ["I", "wish", "I", "could", "speak", "English", "fluently."],
          tr: { ru: "Жаль, что я не говорю по-английски свободно.", uz: "Qani endi inglizcha erkin gapira olsam." },
          hint: { en: "I wish I could + verb + …", ru: "I wish I could + глагол + …", uz: "I wish I could + fe’l + …" },
          why: { en: "I wish I could + base verb; the adverb fluently goes after the object.", ru: "I wish I could + начальная форма; наречие fluently стоит после дополнения.", uz: "I wish I could + asosiy fe’l; fluently ravishi to‘ldiruvchidan keyin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-wish-e11", kind: "order", instr: ORDER,
          words: ["If", "only", "I", "didn't", "have", "so", "much", "homework!"],
          tr: { ru: "Эх, если бы у меня не было столько домашки!", uz: "Qani endi shuncha uy vazifam bo‘lmasa!" },
          hint: { en: "Start with If only…", ru: "Начните с If only…", uz: "If only… bilan boshlang." },
          why: { en: "If only + past simple (negative: didn't have) = a strong wish.", ru: "If only + Past Simple (отрицание: didn't have) = сильное желание.", uz: "If only + Past Simple (inkor: didn't have) = kuchli istak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-wish-e12", kind: "fix", instr: FIX,
          sentence: "I wish I have a bigger room.", at: 3, answer: ["had"],
          hint: { en: "Which tense comes after wish?", ru: "Какое время идёт после wish?", uz: "Wish dan keyin qaysi zamon keladi?" },
          why: { en: "wish + past simple: I wish I had a bigger room.", ru: "wish + Past Simple: I wish I had a bigger room.", uz: "wish + Past Simple: I wish I had a bigger room." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-wish-e13", kind: "fix", instr: FIX,
          sentence: "Aziz wishes he can play the guitar like his brother.", at: 3, answer: ["could"],
          hint: { en: "Ability after wish.", ru: "Умение после wish.", uz: "Wish dan keyin qobiliyat." },
          why: { en: "can → could after wish: he wishes he could play…", ru: "После wish can → could: he wishes he could play…", uz: "Wish dan keyin can → could: he wishes he could play…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-wish-e14", kind: "fix", instr: FIX,
          sentence: "Good luck tomorrow! I wish you win the match.", at: 4, answer: ["hope"],
          hint: { en: "Winning is possible.", ru: "Победа возможна.", uz: "G‘alaba qilish mumkin." },
          why: { en: "For a possible future result use hope: I hope you win the match.", ru: "Для возможного результата в будущем — hope: I hope you win the match.", uz: "Kelajakdagi mumkin bo‘lgan natija uchun hope: I hope you win the match." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-wish-e15", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "I wish I knew the answer.",
            "I wish I would live in London.",
            "If only it were summer!",
            "I wish my neighbours didn't shout so much.",
            "I wish it isn't so cold today.",
          ],
          answer: [0, 2, 3],
          hint: { en: "Past after wish and if only; no would for yourself.", ru: "После wish и if only — прошедшее; никакого would о себе.", uz: "Wish va if only dan keyin — o‘tgan zamon; o‘zingiz haqida would yo‘q." },
          why: { en: "1, 3 and 4 are correct. 2 should be I wish I lived. 5 should be I wish it weren't (wasn't).", ru: "Верны 1, 3 и 4. Во 2 нужно I wish I lived. В 5 нужно I wish it weren't (wasn't).", uz: "1, 3 va 4 to‘g‘ri. 2 da I wish I lived bo‘lishi kerak. 5 da I wish it weren't (wasn't) bo‘lishi kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-wish-e16", kind: "listen", instr: LISTEN,
          say: "I wish I lived closer to my university. It takes me an hour and a half to get there every morning.",
          prompt: "What is the speaker's problem?",
          options: ["The journey to university is very long.", "The university is too expensive.", "The speaker lives next to the university."], answer: 0,
          wrong: {
            2: { en: "I wish I lived closer = the speaker lives far away.", ru: "I wish I lived closer = говорящий живёт далеко.", uz: "I wish I lived closer = so‘zlovchi uzoqda yashaydi." },
          },
          hint: { en: "Listen for the time.", ru: "Обратите внимание на время в пути.", uz: "Yo‘l vaqtiga quloq soling." },
          why: { en: "An hour and a half every morning: the commute is long, so the speaker wishes they lived closer.", ru: "Полтора часа каждое утро: дорога долгая, поэтому говорящий хотел бы жить ближе.", uz: "Har kuni ertalab bir yarim soat: yo‘l uzoq, shuning uchun so‘zlovchi yaqinroq yashashni xohlaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-wish-e17", kind: "listen", instr: LISTEN,
          say: "My flatmate is really kind, but I wish he didn't play music so loudly at night.",
          prompt: "What would the speaker like to change?",
          options: ["The loud music at night.", "The flatmate's personality.", "The kind of music the flatmate likes."], answer: 0,
          hint: { en: "Listen after but I wish…", ru: "Слушайте, что идёт после but I wish…", uz: "but I wish… dan keyingi qismni tinglang." },
          why: { en: "He is kind (no problem), but the speaker wishes he didn't play music so loudly at night.", ru: "Он добрый (тут проблем нет), но говорящий хотел бы, чтобы он не включал музыку так громко ночью.", uz: "U mehribon (muammo yo‘q), lekin so‘zlovchi u kechasi musiqani bunchalik baland qo‘ymasligini xohlaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-wish-e18", kind: "dict", instr: DICT,
          say: "I wish I had more time to read.",
          answer: ["I wish I had more time to read."],
          hint: { en: "Eight words.", ru: "Восемь слов.", uz: "Sakkizta so‘z." },
          why: { en: "I wish + past simple (had) for a present situation.", ru: "I wish + Past Simple (had) для ситуации в настоящем.", uz: "Hozirgi vaziyat uchun I wish + Past Simple (had)." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. In I wish, the stress falls on wish and on the important word after it: I WISH I had more TIME.",
          ru: "Послушайте и повторите. В I wish ударение падает на wish и на важное слово после него: I WISH I had more TIME.",
          uz: "Tinglang va takrorlang. I wish da urg‘u wish ga va undan keyingi muhim so‘zga tushadi: I WISH I had more TIME.",
        },
        lines: [
          { voice: "f", text: "I wish I had more time to see my friends.", tr: { ru: "Жаль, что у меня мало времени на встречи с друзьями.", uz: "Qani endi do‘stlarim bilan ko‘rishishga vaqtim ko‘proq bo‘lsa." } },
          { voice: "m", text: "I wish I could speak English fluently.", tr: { ru: "Жаль, что я не говорю по-английски свободно.", uz: "Qani endi inglizcha erkin gapira olsam." } },
          { voice: "f2", text: "I wish the bus weren't so crowded.", tr: { ru: "Жаль, что автобус такой переполненный.", uz: "Qani endi avtobus bunchalik tiqilinch bo‘lmasa." } },
          { voice: "m2", text: "If only it were the weekend!", tr: { ru: "Эх, если бы сейчас были выходные!", uz: "Qani endi hozir dam olish kuni bo‘lsa!" } },
          { voice: "f", text: "I hope you get the job!", tr: { ru: "Надеюсь, ты получишь эту работу!", uz: "Umid qilamanki, o‘sha ishni olasan!" } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write a short blog post: three things in my life I wish were different. For each one, describe the real situation, write your wish, and say what you would do if it were different.",
          ru: "Напишите короткий пост для блога: три вещи в моей жизни, которые я хотел бы изменить. Для каждой опишите реальную ситуацию, напишите своё желание и скажите, что бы вы делали, если бы всё было иначе.",
          uz: "Qisqa blog posti yozing: hayotimdagi boshqacha bo‘lishini istaydigan uchta narsa. Har biri uchun haqiqiy vaziyatni tasvirlang, istagingizni yozing va agar boshqacha bo‘lganida nima qilishingizni ayting.",
        },
        tips: [
          { en: "Reality (present) → wish (past): I live far away → I wish I lived closer.", ru: "Реальность (настоящее) → желание (прошедшее): I live far away → I wish I lived closer.", uz: "Haqiqat (hozirgi zamon) → istak (o‘tgan zamon): I live far away → I wish I lived closer." },
          { en: "Use could for ability and were with be.", ru: "Используйте could для умения и were с be.", uz: "Qobiliyat uchun could, be bilan were ishlating." },
          { en: "Add a second-conditional sentence: If I lived closer, I'd sleep longer.", ru: "Добавьте предложение во втором условном: If I lived closer, I'd sleep longer.", uz: "Ikkinchi tur shart gap qo‘shing: If I lived closer, I'd sleep longer." },
        ],
        model: "Three things I wish were different. First, I live in a village outside Tashkent, and my commute to college takes almost two hours. I wish I lived in the city. If I lived closer, I would sleep longer and have more time for sport. Second, I can't drive. I wish I could, because then I could take my grandmother to the market on Sundays. My father says he will teach me next summer, so I hope that happens. Third, I'm quite shy. I wish I were more confident, especially in English lessons. If I were braver, I would speak more in class and make more mistakes, and that is how you learn!",
        modelTr: {
          ru: "Три вещи, которые я хотел бы изменить. Во-первых, я живу в посёлке под Ташкентом, и дорога до колледжа занимает почти два часа. Жаль, что я не живу в городе. Если бы я жил ближе, я бы дольше спал и у меня было бы больше времени на спорт. Во-вторых, я не умею водить. Жаль, потому что тогда я мог бы возить бабушку на рынок по воскресеньям. Папа говорит, что научит меня следующим летом, так что надеюсь, так и будет. В-третьих, я довольно застенчивый. Хотел бы я быть увереннее, особенно на уроках английского. Если бы я был смелее, я бы больше говорил на занятиях и делал больше ошибок — а именно так и учатся!",
          uz: "Boshqacha bo‘lishini istaydigan uchta narsa. Birinchidan, men Toshkent yonidagi qishloqda yashayman va kollejga qatnovim qariyb ikki soat oladi. Qani endi shaharda yashasam. Yaqinroq yashaganimda, ko‘proq uxlardim va sportga ko‘proq vaqtim bo‘lardi. Ikkinchidan, men mashina hayday olmayman. Qani endi hayday olsam, chunki unda yakshanba kunlari buvimni bozorga olib bora olardim. Dadam keyingi yozda o‘rgatishini aytyapti, shunday bo‘ladi deb umid qilaman. Uchinchidan, men ancha uyatchanman. Qani endi o‘zimga ko‘proq ishonsam, ayniqsa ingliz tili darslarida. Jasurroq bo‘lganimda, darsda ko‘proq gapirardim va ko‘proq xato qilardim — o‘rganish aynan shunday bo‘ladi!",
        },
      },
    ],
    quiz: [
      {
        id: "b1-wish-q1", kind: "mc", instr: CHOOSE,
        prompt: "I wish I ___ the answer, but I have no idea.",
        options: ["knew", "know", "will know", "would know"], answer: 0,
        hint: { en: "wish + past simple.", ru: "wish + Past Simple.", uz: "wish + Past Simple." },
        why: { en: "I wish I knew = I don't know.", ru: "I wish I knew = я не знаю.", uz: "I wish I knew = bilmayman." },
      },
      {
        id: "b1-wish-q2", kind: "fill", instr: FILL_VERB,
        prompt: "I wish I ___ (not / be) so tired all the time.",
        answer: ["weren't", "were not", "wasn't", "was not"],
        tr: { ru: "Жаль, что я всё время такой уставший.", uz: "Qani endi doim bunchalik charchagan bo‘lmasam." },
        hint: { en: "be → were (negative: weren't).", ru: "be → were (отрицание: weren't).", uz: "be → were (inkor: weren't)." },
        why: { en: "I wish I weren't (wasn't) so tired: the reality is that I am tired.", ru: "I wish I weren't (wasn't) so tired: на самом деле я устал.", uz: "I wish I weren't (wasn't) so tired: aslida men charchaganman." },
      },
      {
        id: "b1-wish-q3", kind: "mc", instr: CHOOSE,
        prompt: "It's your sister's wedding next week. You say: \"I ___ the weather is good!\"",
        options: ["hope", "wish"], answer: 0,
        hint: { en: "Is it possible?", ru: "Это возможно?", uz: "Bu mumkinmi?" },
        why: { en: "Good weather next week is possible, so hope + present.", ru: "Хорошая погода на следующей неделе возможна, поэтому hope + настоящее.", uz: "Keyingi hafta yaxshi ob-havo bo‘lishi mumkin, shuning uchun hope + hozirgi zamon." },
      },
      {
        id: "b1-wish-q4", kind: "fix", instr: FIX,
        sentence: "I wish I don't have so many exams this month.", at: 3, answer: ["didn't"],
        hint: { en: "Negative after wish.", ru: "Отрицание после wish.", uz: "Wish dan keyin inkor." },
        why: { en: "wish + didn't: I wish I didn't have so many exams.", ru: "wish + didn't: I wish I didn't have so many exams.", uz: "wish + didn't: I wish I didn't have so many exams." },
      },
      {
        id: "b1-wish-q5", kind: "order", instr: ORDER,
        words: ["She", "wishes", "she", "could", "visit", "her", "family", "more", "often."],
        tr: { ru: "Ей хотелось бы чаще навещать семью.", uz: "U oilasini tez-tez ziyorat qila olishni xohlaydi." },
        hint: { en: "She wishes she could + verb…", ru: "She wishes she could + глагол…", uz: "She wishes she could + fe’l…" },
        why: { en: "wishes (with -s for she) + she could + base verb.", ru: "wishes (с -s для she) + she could + начальная форма.", uz: "wishes (she uchun -s bilan) + she could + asosiy fe’l." },
      },
    ],
  },
  {
    id: "b1-dilemma-speak", level: "b1", unit: "b1-u5", title: "Speaking: what would you do?",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to answer 'What would you do if…?' questions about moral dilemmas, explain your reasons, say when your answer would be different, and react to other people's answers.",
      ru: "Вы научитесь отвечать на вопросы «Что бы ты сделал, если бы…?» о моральных дилеммах, объяснять свои причины, говорить, когда ваш ответ был бы другим, и реагировать на ответы других.",
      uz: "Siz axloqiy dilemmalar haqidagi «Agar … bo‘lsa, nima qilarding?» savollariga javob berishni, sabablaringizni tushuntirishni, javobingiz qachon boshqacha bo‘lishini aytishni va boshqalarning javoblariga munosabat bildirishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Giving your answer: sure, not sure, or thinking", ru: "Как дать ответ: уверенно, неуверенно или подумав", uz: "Javob berish: ishonch bilan, ikkilanib yoki o‘ylab" },
        body: {
          en: "A dilemma is a difficult situation where you have to choose between two things, and neither choice is perfect. When someone asks What would you do if…?, answer with would ('d), not will, because the situation is imagined. Show how sure you are: definitely (100% sure), probably (quite sure), I don't think I'd (probably not). If you need a moment, it's fine to say so in English instead of being silent: That's a tough one. Let me think…",
          ru: "Дилемма — это трудная ситуация, в которой нужно выбрать между двумя вариантами, и ни один из них не идеален. Когда вас спрашивают What would you do if…?, отвечайте с would ('d), а не will, потому что ситуация воображаемая. Покажите, насколько вы уверены: definitely (уверен на 100%), probably (скорее всего), I don't think I'd (скорее нет; заметьте: в английском отрицание ставится в think, а не в I'd). Если нужно подумать, лучше сказать это по-английски, чем молчать: That's a tough one. Let me think… (Сложный вопрос. Дай подумать…)",
          uz: "Dilemma — ikki narsa orasida tanlash kerak bo‘lgan va hech bir tanlov mukammal bo‘lmagan qiyin vaziyat. Sizdan What would you do if…? deb so‘rashganda, will emas, would ('d) bilan javob bering, chunki vaziyat xayoliy. Qanchalik ishonchingiz komil ekanini ko‘rsating: definitely (100% ishonch), probably (ehtimol), I don't think I'd (ehtimol yo‘q; e’tibor bering: inglizchada inkor think da bo‘ladi, I'd da emas). Agar o‘ylash kerak bo‘lsa, jim turishdan ko‘ra buni inglizcha aytish yaxshiroq: That's a tough one. Let me think… (Qiyin savol. O‘ylab ko‘ray…)",
        },
        rules: [
          { en: "Sure: I'd definitely… / I definitely wouldn't… / Of course I'd…", ru: "Уверенно: I'd definitely… / I definitely wouldn't… / Of course I'd…", uz: "Ishonch bilan: I'd definitely… / I definitely wouldn't… / Of course I'd…" },
          { en: "Quite sure: I think I'd… / I'd probably… / I don't think I'd…", ru: "Почти уверенно: I think I'd… / I'd probably… / I don't think I'd…", uz: "Deyarli ishonch bilan: I think I'd… / I'd probably… / I don't think I'd…" },
          { en: "Not sure: It depends (on…). / I'm not sure. Maybe I'd…", ru: "Неуверенно: It depends (on…). / I'm not sure. Maybe I'd…", uz: "Ikkilanib: It depends (on…). / I'm not sure. Maybe I'd…" },
          { en: "Thinking time: That's a tough one. / Let me think… / Good question!", ru: "Время подумать: That's a tough one. / Let me think… / Good question!", uz: "O‘ylash uchun vaqt: That's a tough one. / Let me think… / Good question!" },
        ],
        pattern: "I'd definitely / probably… · I don't think I'd… · It depends on…",
      },
      {
        t: "explain",
        head: { en: "Justifying and reacting", ru: "Как обосновать ответ и отреагировать", uz: "Javobni asoslash va munosabat bildirish" },
        body: {
          en: "A one-word answer is not enough in a discussion: always give a reason. Use because, the thing is…, or describe how you would feel: I'd feel guilty if I didn't… You can also show both sides: On the one hand…, on the other hand… When others answer, react: agree (Me too. / So would I.), disagree politely (Really? I don't think I would.), or ask for more (Would you really? Why?).",
          ru: "В обсуждении ответа из одного слова недостаточно: всегда объясняйте причину. Используйте because, the thing is… (дело в том, что…) или опишите, что бы вы чувствовали: I'd feel guilty if I didn't… (Мне было бы стыдно, если бы я этого не сделал). Можно показать обе стороны: On the one hand…, on the other hand… (С одной стороны…, с другой стороны…). Когда отвечают другие, реагируйте: соглашайтесь (Me too. / So would I.), вежливо не соглашайтесь (Really? I don't think I would.) или просите подробностей (Would you really? Why?).",
          uz: "Muhokamada bir so‘zli javob yetarli emas: doim sabab keltiring. because, the thing is… (gap shundaki…) dan foydalaning yoki o‘zingizni qanday his qilishingizni ayting: I'd feel guilty if I didn't… (Agar buni qilmasam, o‘zimni aybdor his qilardim). Ikkala tomonni ham ko‘rsatish mumkin: On the one hand…, on the other hand… (Bir tomondan…, boshqa tomondan…). Boshqalar javob berganda munosabat bildiring: rozilik (Me too. / So would I.), xushmuomala norozilik (Really? I don't think I would.) yoki batafsilroq so‘rash (Would you really? Why?).",
        },
        rules: [
          { en: "Reason: …because the owner might need it. / The thing is, …", ru: "Причина: …because the owner might need it. / The thing is, …", uz: "Sabab: …because the owner might need it. / The thing is, …" },
          { en: "Feelings: I'd feel bad / guilty / embarrassed if I…", ru: "Чувства: I'd feel bad / guilty / embarrassed if I…", uz: "His-tuyg‘ular: I'd feel bad / guilty / embarrassed if I…" },
          { en: "Agree: Me too. / So would I. / Neither would I. (after a negative)", ru: "Согласие: Me too. / So would I. / Neither would I. (после отрицания)", uz: "Rozilik: Me too. / So would I. / Neither would I. (inkordan keyin)" },
          { en: "Disagree politely: Really? I don't think I would. / I see your point, but…", ru: "Вежливое несогласие: Really? I don't think I would. / I see your point, but…", uz: "Xushmuomala norozilik: Really? I don't think I would. / I see your point, but…" },
        ],
        pattern: "answer + because / the thing is… + I'd feel… if…",
      },
      {
        t: "explain",
        head: { en: "Strategy: Answer, Reason, Condition", ru: "Стратегия: ответ, причина, условие", uz: "Strategiya: javob, sabab, shart" },
        body: {
          en: "Build a strong answer in three steps. 1) Answer: say clearly what you would do. 2) Reason: say why. 3) Condition: say when your answer would be different, with unless, as long as or it depends: I'd hand it in to the police, because the owner might be looking for it. But if there were an address inside, I'd take it back myself. Pronunciation: I'd sounds like /aɪd/, and in wouldn't /ˈwʊd.ənt/ the l is silent.",
          ru: "Стройте сильный ответ в три шага. 1) Ответ: чётко скажите, что бы вы сделали. 2) Причина: скажите почему. 3) Условие: скажите, когда ваш ответ был бы другим, с помощью unless, as long as или it depends: I'd hand it in to the police, because the owner might be looking for it. But if there were an address inside, I'd take it back myself. Произношение: I'd звучит как /aɪd/, а в wouldn't /ˈwʊd.ənt/ буква l не читается.",
          uz: "Kuchli javobni uch qadamda tuzing. 1) Javob: nima qilishingizni aniq ayting. 2) Sabab: nima uchunligini ayting. 3) Shart: javobingiz qachon boshqacha bo‘lishini unless, as long as yoki it depends bilan ayting: I'd hand it in to the police, because the owner might be looking for it. But if there were an address inside, I'd take it back myself. Talaffuz: I'd /aɪd/ deb o‘qiladi, wouldn't /ˈwʊd.ənt/ da esa l harfi o‘qilmaydi.",
        },
        rules: [
          { en: "1 Answer: I'd tell the cashier.", ru: "1 Ответ: I'd tell the cashier.", uz: "1 Javob: I'd tell the cashier." },
          { en: "2 Reason: The thing is, she might have to pay for the mistake.", ru: "2 Причина: The thing is, she might have to pay for the mistake.", uz: "2 Sabab: The thing is, she might have to pay for the mistake." },
          { en: "3 Condition: …unless it was only a few cents.", ru: "3 Условие: …unless it was only a few cents.", uz: "3 Shart: …unless it was only a few cents." },
        ],
        pattern: "Answer → Reason → Condition",
      },
      {
        t: "examples",
        items: [
          { en: "I'd definitely hand it in to the police.", tr: { ru: "Я бы точно сдал его в полицию.", uz: "Men uni albatta politsiyaga topshirardim." }, hl: "I'd definitely" },
          {
            en: "I don't think I'd tell her the truth.", tr: { ru: "Думаю, я бы не сказал ей правду.", uz: "Menimcha, unga haqiqatni aytmasdim." }, hl: "I don't think I'd",
            note: { en: "English puts the negative on think: I don't think I'd…, not I think I wouldn't (possible, but less natural).", ru: "В английском отрицание обычно ставится в think: I don't think I'd…, а не I think I wouldn't (возможно, но менее естественно).", uz: "Inglizchada inkor odatda think ga qo‘yiladi: I don't think I'd…, I think I wouldn't emas (mumkin, lekin kamroq tabiiy)." },
          },
          { en: "That's a tough one. Let me think.", tr: { ru: "Это сложный вопрос. Дай подумать.", uz: "Bu qiyin savol. O‘ylab ko‘ray." }, hl: "That's a tough one" },
          { en: "It depends on how much money was in the wallet.", tr: { ru: "Это зависит от того, сколько денег было в кошельке.", uz: "Bu hamyonda qancha pul borligiga bog‘liq." }, hl: "It depends on" },
          { en: "I'd feel guilty if I kept the money.", tr: { ru: "Мне было бы стыдно, если бы я оставил деньги себе.", uz: "Pulni o‘zimga olib qolsam, o‘zimni aybdor his qilardim." }, hl: "I'd feel guilty" },
          {
            en: "The thing is, the owner might really need it.", tr: { ru: "Дело в том, что владельцу это может быть очень нужно.", uz: "Gap shundaki, egasiga bu juda kerak bo‘lishi mumkin." }, hl: "The thing is",
            note: { en: "The thing is… introduces the main reason.", ru: "The thing is… вводит главную причину.", uz: "The thing is… asosiy sababni kiritadi." },
          },
          { en: "On the one hand, I want to help my friend. On the other hand, cheating is wrong.", tr: { ru: "С одной стороны, я хочу помочь другу. С другой стороны, списывать — это неправильно.", uz: "Bir tomondan, do‘stimga yordam bergim keladi. Boshqa tomondan, ko‘chirish noto‘g‘ri." }, hl: "On the one hand" },
          { en: "I'd probably say nothing, unless she asked me directly.", tr: { ru: "Я бы, наверное, ничего не сказал, если бы она не спросила меня прямо.", uz: "Ehtimol, hech narsa demasdim, agar u mendan to‘g‘ridan-to‘g‘ri so‘ramasa." }, hl: "unless she asked me directly" },
          {
            en: "Really? I don't think I would.", tr: { ru: "Правда? Не думаю, что я бы так сделал.", uz: "Rostdanmi? Men bunday qilmasdim, deb o‘ylayman." }, hl: "I don't think I would",
            note: { en: "A polite way to disagree. Short answers end with would, not 'd.", ru: "Вежливый способ не согласиться. Краткие ответы заканчиваются на would, а не на 'd.", uz: "Rozi bo‘lmaslikning xushmuomala usuli. Qisqa javoblar 'd bilan emas, would bilan tugaydi." },
          },
          { en: "So would I. I'd do exactly the same.", tr: { ru: "Я тоже. Я бы сделал точно так же.", uz: "Men ham. Men ham aynan shunday qilardim." }, hl: "So would I" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "dilemma", ipa: "/dɪˈlem.ə/", pos: "noun", def: { en: "a situation where you must make a difficult choice", ru: "ситуация, в которой нужно сделать трудный выбор", uz: "qiyin tanlov qilish kerak bo‘lgan vaziyat" }, tr: { ru: "дилемма", uz: "dilemma, qiyin tanlov" }, ex: "Here's a dilemma: your friend asks you to lie for him.", exTr: { ru: "Вот дилемма: друг просит тебя солгать ради него.", uz: "Mana bir dilemma: do‘sting sendan u uchun yolg‘on gapirishni so‘raydi." } },
          { w: "honest", ipa: "/ˈɒn.ɪst/", pos: "adjective", def: { en: "telling the truth; not stealing or cheating", ru: "говорящий правду; не ворующий и не обманывающий", uz: "haqiqatni gapiradigan; o‘g‘irlik yoki aldov qilmaydigan" }, tr: { ru: "честный", uz: "halol, rostgo‘y" }, ex: "To be honest, I don't like the new design.", exTr: { ru: "Честно говоря, мне не нравится новый дизайн.", uz: "Rostini aytsam, yangi dizayn menga yoqmaydi." } },
          { w: "wallet", ipa: "/ˈwɒl.ɪt/", pos: "noun", def: { en: "a small flat case for money and cards", ru: "небольшой плоский футляр для денег и карт", uz: "pul va kartalar uchun kichik yassi g‘ilof" }, tr: { ru: "бумажник, кошелёк", uz: "hamyon" }, ex: "I found a wallet on the bus this morning.", exTr: { ru: "Сегодня утром я нашёл кошелёк в автобусе.", uz: "Bugun ertalab avtobusda hamyon topib oldim." } },
          { w: "hand in", ipa: "/hænd ˈɪn/", pos: "phrasal verb", def: { en: "to give something to a person in charge (the police, a teacher)", ru: "отдать что-то ответственному лицу (полиции, учителю)", uz: "biror narsani mas’ul shaxsga (politsiya, o‘qituvchi) topshirmoq" }, tr: { ru: "сдать", uz: "topshirmoq" }, ex: "She handed the phone in at the reception desk.", exTr: { ru: "Она сдала телефон на стойку регистрации.", uz: "U telefonni qabulxonaga topshirdi." } },
          { w: "owner", ipa: "/ˈəʊ.nər/", pos: "noun", def: { en: "the person something belongs to", ru: "человек, которому что-то принадлежит", uz: "biror narsa tegishli bo‘lgan odam" }, tr: { ru: "владелец", uz: "egasi" }, ex: "The owner of the dog thanked us.", exTr: { ru: "Хозяин собаки поблагодарил нас.", uz: "Itning egasi bizga rahmat aytdi." } },
          { w: "reward", ipa: "/rɪˈwɔːd/", pos: "noun", def: { en: "something (often money) you get for doing something good", ru: "то, что (часто деньги) получают за хороший поступок", uz: "yaxshi ish uchun beriladigan narsa (ko‘pincha pul)" }, tr: { ru: "вознаграждение", uz: "mukofot" }, ex: "The family offered a reward for their lost cat.", exTr: { ru: "Семья предложила вознаграждение за пропавшую кошку.", uz: "Oila yo‘qolgan mushuki uchun mukofot taklif qildi." } },
          { w: "guilty", ipa: "/ˈɡɪl.ti/", pos: "adjective", def: { en: "feeling bad because you did something wrong", ru: "чувствующий вину, потому что поступил плохо", uz: "noto‘g‘ri ish qilgani uchun o‘zini yomon his qiladigan" }, tr: { ru: "виноватый", uz: "aybdor" }, ex: "I felt guilty because I forgot her birthday.", exTr: { ru: "Мне было стыдно, потому что я забыл про её день рождения.", uz: "Uning tug‘ilgan kunini unutganim uchun o‘zimni aybdor his qildim." } },
          { w: "tough", ipa: "/tʌf/", pos: "adjective", def: { en: "difficult (tough question, tough decision)", ru: "трудный (tough question, tough decision)", uz: "qiyin (tough question, tough decision)" }, tr: { ru: "трудный", uz: "qiyin" }, ex: "Choosing a university is a tough decision.", exTr: { ru: "Выбор университета — трудное решение.", uz: "Universitet tanlash — qiyin qaror." } },
          { w: "depend on", ipa: "/dɪˈpend ɒn/", pos: "verb", def: { en: "to change because of something else; used in It depends on…", ru: "зависеть от чего-то; используется в It depends on…", uz: "boshqa narsaga qarab o‘zgarmoq; It depends on… da ishlatiladi" }, tr: { ru: "зависеть от", uz: "bog‘liq bo‘lmoq" }, ex: "Our plans depend on the weather.", exTr: { ru: "Наши планы зависят от погоды.", uz: "Rejalarimiz ob-havoga bog‘liq." } },
          { w: "cheat", ipa: "/tʃiːt/", pos: "verb", def: { en: "to break the rules to win or get a good mark", ru: "нарушать правила, чтобы выиграть или получить хорошую оценку", uz: "yutish yoki yaxshi baho olish uchun qoidani buzmoq" }, tr: { ru: "списывать, жульничать", uz: "ko‘chirmoq, aldamoq" }, ex: "He was caught cheating in the maths test.", exTr: { ru: "Его поймали на списывании на контрольной по математике.", uz: "U matematika testida ko‘chirayotganda ushlandi." } },
          { w: "change", ipa: "/tʃeɪndʒ/", pos: "noun", def: { en: "the money you get back when you pay more than the price", ru: "деньги, которые вам возвращают, если вы заплатили больше цены", uz: "narxdan ko‘p to‘laganingizda qaytariladigan pul" }, tr: { ru: "сдача", uz: "qaytim" }, ex: "The cashier gave me the wrong change.", exTr: { ru: "Кассир дал мне неправильную сдачу.", uz: "Kassir menga noto‘g‘ri qaytim berdi." } },
          { w: "admit", ipa: "/ədˈmɪt/", pos: "verb", def: { en: "to agree that something bad is true, often that you did it", ru: "признать, что что-то плохое — правда (часто — что это сделали вы)", uz: "yomon narsa haqiqat ekanini tan olmoq (ko‘pincha o‘zi qilganini)" }, tr: { ru: "признавать", uz: "tan olmoq" }, ex: "He admitted that he broke the window.", exTr: { ru: "Он признал, что разбил окно.", uz: "U derazani o‘zi sindirganini tan oldi." } },
        ],
      },
      {
        t: "listen",
        title: "The 'What would you do?' quiz",
        intro: {
          en: "Anna and Timur are doing a quiz from a magazine. Listen to how they answer each dilemma, give reasons and react to each other.",
          ru: "Анна и Тимур проходят тест из журнала. Послушайте, как они отвечают на каждую дилемму, объясняют причины и реагируют друг на друга.",
          uz: "Anna va Temur jurnaldagi testni yechishyapti. Ular har bir dilemmaga qanday javob berishini, sabab keltirishini va bir-biriga munosabat bildirishini tinglang.",
        },
        lines: [
          { who: "Anna", voice: "f", text: "OK, Timur, question one. What would you do if you found a wallet in the street with two hundred dollars in it?", tr: { ru: "Итак, Тимур, вопрос первый. Что бы ты сделал, если бы нашёл на улице кошелёк с двумястами долларами?", uz: "Xo‘sh, Temur, birinchi savol. Ko‘chada ichida ikki yuz dollar bor hamyon topib olsang, nima qilarding?" } },
          { who: "Timur", voice: "m", text: "That's easy. I'd hand it in to the police. If I kept the money, I'd feel guilty for weeks.", tr: { ru: "Это легко. Я бы сдал его в полицию. Если бы я оставил деньги себе, меня бы неделями мучила совесть.", uz: "Bu oson. Uni politsiyaga topshirardim. Pulni o‘zimga olib qolsam, haftalab o‘zimni aybdor his qilardim." } },
          { who: "Anna", voice: "f", text: "Really? Even if there was no name inside?", tr: { ru: "Правда? Даже если внутри не было бы имени?", uz: "Rostdanmi? Ichida ism bo‘lmasa ham-mi?" } },
          { who: "Timur", voice: "m", text: "Yes. The owner might go to the police to look for it. What about you?", tr: { ru: "Да. Владелец может обратиться в полицию, чтобы найти его. А ты?", uz: "Ha. Egasi uni qidirib politsiyaga borishi mumkin. Sen-chi?" } },
          { who: "Anna", voice: "f", text: "I think I'd look for an ID card first. If I found an address, I'd take it back myself. The owner might even give me a reward!", tr: { ru: "Думаю, сначала я бы поискала удостоверение личности. Если бы нашла адрес, отнесла бы сама. Владелец мог бы даже дать мне вознаграждение!", uz: "Menimcha, avval shaxsiy guvohnomani qidirardim. Manzil topsam, o‘zim olib borardim. Egasi hatto menga mukofot berishi mumkin!" } },
          { who: "Timur", voice: "m", text: "Ha! OK, my turn. A cashier gives you ten dollars too much change. Would you tell her?", tr: { ru: "Ха! Ладно, моя очередь. Кассир даёт тебе на десять долларов больше сдачи. Ты бы ей сказала?", uz: "Ha! Mayli, mening navbatim. Kassir senga o‘n dollar ortiqcha qaytim beradi. Unga aytarmiding?" } },
          { who: "Anna", voice: "f", text: "Definitely. The thing is, she might have to pay for the mistake herself. That's not fair.", tr: { ru: "Обязательно. Дело в том, что ей, возможно, придётся заплатить за ошибку из своего кармана. Это нечестно.", uz: "Albatta. Gap shundaki, xato uchun u o‘z cho‘ntagidan to‘lashi mumkin. Bu adolatdan emas." } },
          { who: "Timur", voice: "m", text: "So would I. Next one: your best friend gets a terrible haircut and asks what you think.", tr: { ru: "Я бы тоже. Следующий: твоя лучшая подруга сделала ужасную стрижку и спрашивает твоё мнение.", uz: "Men ham aytardim. Keyingisi: eng yaqin dugonang dahshatli soch turmagi qildiradi va fikringni so‘raydi." } },
          { who: "Anna", voice: "f", text: "Oh, that's a tough one. I don't think I'd tell her the truth. I'd probably say it looks different… and that hair grows!", tr: { ru: "Ох, это сложный вопрос. Думаю, я бы не сказала ей правду. Наверное, сказала бы, что выглядит необычно… и что волосы отрастают!", uz: "Voy, bu qiyin savol. Menimcha, unga haqiqatni aytmasdim. Ehtimol, boshqacha ko‘rinyapti derdim… va soch o‘sadi derdim!" } },
          { who: "Timur", voice: "m", text: "I'd be honest, but kind. I'd say it's not my favourite, but it suits her face.", tr: { ru: "Я бы был честным, но добрым. Я бы сказал, что это не моя любимая стрижка, но ей идёт к лицу.", uz: "Men rostgo‘y, lekin mehribon bo‘lardim. Bu menga unchalik yoqmadi, lekin yuzingga yarashibdi derdim." } },
          { who: "Anna", voice: "f", text: "Last one. You see a classmate cheating in an exam.", tr: { ru: "Последний. Ты видишь, как одноклассник списывает на экзамене.", uz: "Oxirgisi. Sinfdoshingning imtihonda ko‘chirayotganini ko‘rasan." } },
          { who: "Timur", voice: "m", text: "It depends. If it were a small test, I wouldn't say anything. But if it were a final exam, I might tell the teacher.", tr: { ru: "Зависит от ситуации. Если бы это была небольшая контрольная, я бы ничего не сказал. Но если бы это был выпускной экзамен, я мог бы сказать учителю.", uz: "Vaziyatga bog‘liq. Kichik test bo‘lsa, hech narsa demasdim. Lekin yakuniy imtihon bo‘lsa, o‘qituvchiga aytishim mumkin edi." } },
          { who: "Anna", voice: "f", text: "Hmm, I don't think I would. I'd talk to my classmate after the exam instead.", tr: { ru: "Хм, я бы, наверное, не стала. Вместо этого я бы поговорила с одноклассником после экзамена.", uz: "Hmm, men bunday qilmasdim. Buning o‘rniga imtihondan keyin sinfdoshim bilan gaplashardim." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "If I would find a wallet, I'd keep it.", right: "If I found a wallet, I'd keep it.",
            why: { en: "Past simple after if, would only in the result: If I found…, I'd…", ru: "После if — Past Simple, would — только в результате: If I found…, I'd…", uz: "If dan keyin Past Simple, would faqat natijada: If I found…, I'd…" },
          },
          {
            wrong: "I would felt guilty.", right: "I would feel guilty.",
            why: { en: "would + base verb: would feel, not would felt.", ru: "would + начальная форма: would feel, а не would felt.", uz: "would + asosiy fe’l: would felt emas, would feel." },
          },
          {
            wrong: "It depends of the situation.", right: "It depends on the situation.",
            why: { en: "depend on, not of (Russian «зависит от» leads to this mistake).", ru: "depend on, а не of (ошибка из-за русского «зависит от»).", uz: "depend of emas, depend on." },
          },
          {
            wrong: "I'd say her the truth.", right: "I'd tell her the truth.",
            why: { en: "tell + person + the truth; say doesn't take a person directly (say something TO someone).", ru: "tell + человек + the truth; после say человек сразу не ставится (say something TO someone).", uz: "tell + shaxs + the truth; say dan keyin shaxs to‘g‘ridan-to‘g‘ri kelmaydi (say something TO someone)." },
          },
          {
            wrong: "I'd give it to police.", right: "I'd give it to the police.",
            why: { en: "We always say the police.", ru: "Всегда говорят the police (с артиклем).", uz: "Doim the police deyiladi (artikl bilan)." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-dilemma-speak-e1", kind: "listen", instr: LISTEN,
          say: "That's easy. I'd hand it in to the police. If I kept the money, I'd feel guilty for weeks.",
          prompt: "What would Timur do with the wallet, and why?",
          options: ["Give it to the police, because he'd feel bad if he kept the money.", "Keep the money, because nobody would know.", "Look for the owner's address himself."], answer: 0,
          wrong: {
            2: { en: "That is Anna's answer, not Timur's.", ru: "Это ответ Анны, а не Тимура.", uz: "Bu Annaning javobi, Temurniki emas." },
          },
          hint: { en: "Listen for hand in and guilty.", ru: "Обратите внимание на hand in и guilty.", uz: "hand in va guilty so‘zlariga quloq soling." },
          why: { en: "The text says: I'd hand it in to the police. If I kept the money, I'd feel guilty.", ru: "В тексте: I'd hand it in to the police. If I kept the money, I'd feel guilty.", uz: "Matnda shunday deyilgan: I'd hand it in to the police. If I kept the money, I'd feel guilty." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-dilemma-speak-e2", kind: "listen", instr: LISTEN,
          say: "I think I'd look for an ID card first. If I found an address, I'd take it back myself. The owner might even give me a reward!",
          prompt: "What would Anna do first?",
          options: ["Look for an ID card.", "Call the police.", "Ask for a reward."], answer: 0,
          hint: { en: "Listen for first.", ru: "Обратите внимание на слово first.", uz: "first so‘ziga quloq soling." },
          why: { en: "I think I'd look for an ID card first.", ru: "I think I'd look for an ID card first — сначала поискала бы удостоверение.", uz: "I think I'd look for an ID card first — avval guvohnomani qidirardi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-dilemma-speak-e3", kind: "listen", instr: LISTEN,
          say: "Definitely. The thing is, she might have to pay for the mistake herself. That's not fair.",
          prompt: "Why would Anna tell the cashier about the extra change?",
          options: ["The cashier might lose her own money.", "Anna wants to be a cashier.", "The shop has cameras."], answer: 0,
          hint: { en: "Listen after The thing is…", ru: "Слушайте, что идёт после The thing is…", uz: "The thing is… dan keyingi qismni tinglang." },
          why: { en: "She might have to pay for the mistake herself = she might lose her own money.", ru: "Ей, возможно, придётся заплатить за ошибку самой = она может потерять свои деньги.", uz: "U xato uchun o‘zi to‘lashi mumkin = o‘z pulini yo‘qotishi mumkin." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-dilemma-speak-e4", kind: "listen", instr: LISTEN,
          say: "Oh, that's a tough one. I don't think I'd tell her the truth. I'd probably say it looks different, and that hair grows!",
          prompt: "Would Anna tell her friend that the haircut is terrible?",
          options: ["Probably not.", "Yes, definitely.", "Only if her friend cried."], answer: 0,
          wrong: {
            1: { en: "I don't think I'd tell her the truth = probably not.", ru: "I don't think I'd tell her the truth = скорее нет.", uz: "I don't think I'd tell her the truth = ehtimol yo‘q." },
          },
          hint: { en: "I don't think I'd…", ru: "I don't think I'd…", uz: "I don't think I'd…" },
          why: { en: "She doesn't think she'd tell the truth; she'd say something kind instead.", ru: "Она думает, что не сказала бы правду; вместо этого сказала бы что-то доброе.", uz: "U haqiqatni aytmaydi deb o‘ylaydi; buning o‘rniga yoqimli gap aytardi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-dilemma-speak-e5", kind: "listen", instr: LISTEN,
          say: "It depends. If it were a small test, I wouldn't say anything. But if it were a final exam, I might tell the teacher.",
          prompt: "When might Timur tell the teacher about the cheating?",
          options: ["If it were a final exam.", "If it were a small test.", "Never."], answer: 0,
          hint: { en: "His answer depends on the type of exam.", ru: "Его ответ зависит от типа экзамена.", uz: "Uning javobi imtihon turiga bog‘liq." },
          why: { en: "Small test → he wouldn't say anything; final exam → he might tell the teacher.", ru: "Небольшая контрольная → ничего бы не сказал; выпускной экзамен → мог бы сказать учителю.", uz: "Kichik test → hech narsa demasdi; yakuniy imtihon → o‘qituvchiga aytishi mumkin." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-dilemma-speak-e6", kind: "match",
          instr: { en: "Match each phrase with what it does.", ru: "Соедините каждую фразу с её функцией.", uz: "Har bir iborani vazifasi bilan moslang." },
          pairs: [
            { en: "I'd definitely…", m: { en: "giving a sure answer", ru: "уверенный ответ", uz: "ishonchli javob" } },
            { en: "That's a tough one. Let me think.", m: { en: "getting time to think", ru: "выиграть время подумать", uz: "o‘ylash uchun vaqt olish" } },
            { en: "The thing is, …", m: { en: "giving the main reason", ru: "главная причина", uz: "asosiy sababni aytish" } },
            { en: "Really? I don't think I would.", m: { en: "disagreeing politely", ru: "вежливое несогласие", uz: "xushmuomala norozilik" } },
            { en: "It depends on…", m: { en: "saying your answer has a condition", ru: "ответ с условием", uz: "javobning sharti borligini aytish" } },
          ],
          hint: { en: "Think about when you would use each one.", ru: "Подумайте, когда вы бы использовали каждую фразу.", uz: "Har birini qachon ishlatishingizni o‘ylang." },
          why: { en: "These phrases help you answer, think, justify, react and add conditions in a discussion.", ru: "Эти фразы помогают отвечать, думать, обосновывать, реагировать и добавлять условия в обсуждении.", uz: "Bu iboralar muhokamada javob berish, o‘ylash, asoslash, munosabat bildirish va shart qo‘shishga yordam beradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-dilemma-speak-e7", kind: "mc", instr: CHOOSE,
          prompt: "\"What would you do if a shop assistant gave you too much change?\" Which answer is the best?",
          options: [
            "I'd tell her, because she might have to pay for the mistake. Unless it was just a few cents!",
            "I will tell her.",
            "Yes.",
            "I'd told her because honest.",
          ], answer: 0,
          wrong: {
            1: { en: "Imagined situation → would, not will. And there's no reason.", ru: "Воображаемая ситуация → would, а не will. И нет причины.", uz: "Xayoliy vaziyat → will emas, would. Sabab ham yo‘q." },
            3: { en: "would + base verb (tell), and because + a full sentence (I'm honest).", ru: "would + начальная форма (tell), а после because — полное предложение (I'm honest).", uz: "would + asosiy fe’l (tell), because dan keyin to‘liq gap (I'm honest)." },
          },
          hint: { en: "Answer + reason + condition.", ru: "Ответ + причина + условие.", uz: "Javob + sabab + shart." },
          why: { en: "The first answer uses would, gives a reason and adds a condition with unless.", ru: "В первом ответе есть would, причина и условие с unless.", uz: "Birinchi javobda would, sabab va unless bilan shart bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-dilemma-speak-e8", kind: "fill",
          instr: { en: "Complete with one word from the lesson.", ru: "Дополните одним словом из урока.", uz: "Darsdagi bitta so‘z bilan to‘ldiring." },
          prompt: "If I kept the money, I'd feel ___.",
          answer: ["guilty", "bad", "terrible", "awful"],
          tr: { ru: "Если бы я оставил деньги себе, мне было бы стыдно.", uz: "Pulni o‘zimga olib qolsam, o‘zimni aybdor his qilardim." },
          hint: { en: "How do you feel when you do something wrong?", ru: "Что вы чувствуете, когда поступаете плохо?", uz: "Noto‘g‘ri ish qilganingizda o‘zingizni qanday his qilasiz?" },
          why: { en: "I'd feel guilty = I'd feel bad because I did something wrong.", ru: "I'd feel guilty = мне было бы плохо, потому что я поступил неправильно.", uz: "I'd feel guilty = noto‘g‘ri ish qilganim uchun o‘zimni yomon his qilardim." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-dilemma-speak-e9", kind: "fill",
          instr: { en: "Complete with one word from the lesson.", ru: "Дополните одним словом из урока.", uz: "Darsdagi bitta so‘z bilan to‘ldiring." },
          prompt: "If I found a phone on the bus, I'd ___ it in to the driver.",
          answer: ["hand"],
          tr: { ru: "Если бы я нашёл телефон в автобусе, я бы отдал его водителю.", uz: "Avtobusda telefon topib olsam, uni haydovchiga topshirardim." },
          hint: { en: "A phrasal verb: ___ in.", ru: "Фразовый глагол: ___ in.", uz: "Frazali fe’l: ___ in." },
          why: { en: "hand something in = give it to a person in charge.", ru: "hand something in = отдать ответственному лицу.", uz: "hand something in = mas’ul shaxsga topshirmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-dilemma-speak-e10", kind: "fill",
          instr: { en: "Complete with one word from the lesson.", ru: "Дополните одним словом из урока.", uz: "Darsdagi bitta so‘z bilan to‘ldiring." },
          prompt: "Would I tell the teacher? Well, it ___ on the situation.",
          answer: ["depends"],
          tr: { ru: "Сказал бы я учителю? Ну, это зависит от ситуации.", uz: "O‘qituvchiga aytarmidim? Xo‘sh, bu vaziyatga bog‘liq." },
          hint: { en: "it + verb with -s + on.", ru: "it + глагол с -s + on.", uz: "it + -s li fe’l + on." },
          why: { en: "It depends on… = my answer changes in different situations.", ru: "It depends on… = мой ответ меняется в разных ситуациях.", uz: "It depends on… = javobim turli vaziyatlarda o‘zgaradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-dilemma-speak-e11", kind: "order", instr: ORDER,
          words: ["I", "don't", "think", "I'd", "tell", "her", "the", "truth."],
          tr: { ru: "Думаю, я бы не сказал ей правду.", uz: "Menimcha, unga haqiqatni aytmasdim." },
          hint: { en: "The negative goes with think.", ru: "Отрицание ставится с think.", uz: "Inkor think bilan keladi." },
          why: { en: "I don't think I'd + verb is the natural way to give a 'probably not' answer.", ru: "I don't think I'd + глагол — естественный способ сказать «скорее нет».", uz: "I don't think I'd + fe’l — «ehtimol yo‘q» deyishning tabiiy usuli." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-dilemma-speak-e12", kind: "order", instr: ORDER,
          words: ["If", "I", "kept", "the", "money,", "I'd", "feel", "guilty."],
          tr: { ru: "Если бы я оставил деньги себе, мне было бы стыдно.", uz: "Pulni o‘zimga olib qolsam, o‘zimni aybdor his qilardim." },
          hint: { en: "If + past, I'd + verb.", ru: "If + прошедшее, I'd + глагол.", uz: "If + o‘tgan zamon, I'd + fe’l." },
          why: { en: "A reason with feelings in the second conditional: If I kept the money, I'd feel guilty.", ru: "Причина через чувства во втором условном: If I kept the money, I'd feel guilty.", uz: "Ikkinchi tur shart gapda his-tuyg‘u orqali sabab: If I kept the money, I'd feel guilty." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-dilemma-speak-e13", kind: "fix", instr: FIX,
          sentence: "I would definitely told the cashier about the mistake.", at: 3, answer: ["tell"],
          hint: { en: "What form comes after would?", ru: "Какая форма идёт после would?", uz: "Would dan keyin qaysi shakl keladi?" },
          why: { en: "would + base verb: I would definitely tell…", ru: "would + начальная форма: I would definitely tell…", uz: "would + asosiy fe’l: I would definitely tell…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-dilemma-speak-e14", kind: "fix", instr: FIX,
          sentence: "If I see someone cheating in a final exam, I'd tell the teacher.", at: 2, answer: ["saw"],
          hint: { en: "Look at I'd in the result.", ru: "Посмотрите на I'd в части с результатом.", uz: "Natijadagi I'd ga qarang." },
          why: { en: "I'd (would) in the result → past simple after if: If I saw…", ru: "I'd (would) в результате → после if Past Simple: If I saw…", uz: "Natijada I'd (would) → if dan keyin Past Simple: If I saw…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-dilemma-speak-e15", kind: "fix", instr: FIX,
          sentence: "It depends of how much money is in the wallet.", at: 2, answer: ["on"],
          hint: { en: "Which preposition goes with depend?", ru: "Какой предлог идёт с depend?", uz: "Depend bilan qaysi predlog keladi?" },
          why: { en: "depend on, not of: It depends on how much money…", ru: "depend on, а не of: It depends on how much money…", uz: "depend of emas, depend on: It depends on how much money…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-dilemma-speak-e16", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which phrases can you use to give a REASON for your answer?",
          options: ["The thing is, …", "I'd feel bad if I didn't…", "…because the owner might need it.", "Let me think…", "So would I."],
          answer: [0, 1, 2],
          hint: { en: "Two of the phrases do something else.", ru: "Две фразы выполняют другую функцию.", uz: "Ikkita ibora boshqa vazifani bajaradi." },
          why: { en: "The thing is, I'd feel bad if… and because… give reasons. Let me think buys time; So would I agrees.", ru: "The thing is, I'd feel bad if… и because… дают причину. Let me think — выиграть время; So would I — согласие.", uz: "The thing is, I'd feel bad if… va because… sabab beradi. Let me think — vaqt olish; So would I — rozilik." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-dilemma-speak-e17", kind: "mc", instr: CHOOSE,
          prompt: "Your friend says: \"I wouldn't tell anyone.\" You feel the same. What do you say?",
          options: ["Neither would I.", "So would I.", "Me neither would."], answer: 0,
          wrong: {
            1: { en: "So would I agrees with a positive sentence. After wouldn't, use Neither would I.", ru: "So would I — согласие с утверждением. После wouldn't — Neither would I.", uz: "So would I — bo‘lishli gapga rozilik. wouldn't dan keyin — Neither would I." },
          },
          hint: { en: "Agreeing with a negative.", ru: "Согласие с отрицанием.", uz: "Inkor gapga rozilik." },
          why: { en: "Agree with a negative: Neither would I (or Me neither).", ru: "Согласие с отрицанием: Neither would I (или Me neither).", uz: "Inkor gapga rozilik: Neither would I (yoki Me neither)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-dilemma-speak-e18", kind: "dict", instr: DICT,
          say: "That's a tough one. Let me think.",
          answer: ["That's a tough one. Let me think.", "That is a tough one. Let me think."],
          hint: { en: "Two short sentences, seven words.", ru: "Два коротких предложения, семь слов.", uz: "Ikkita qisqa gap, yettita so‘z." },
          why: { en: "A useful phrase to get time to think before you answer.", ru: "Полезная фраза, чтобы выиграть время перед ответом.", uz: "Javob berishdan oldin o‘ylash uchun vaqt olishga foydali ibora." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat these useful phrases. Say I'd as one sound /aɪd/ and don't pronounce the l in wouldn't.",
          ru: "Послушайте и повторите полезные фразы. Произносите I'd как один звук /aɪd/ и не произносите l в wouldn't.",
          uz: "Foydali iboralarni tinglang va takrorlang. I'd ni bitta tovush /aɪd/ deb ayting, wouldn't dagi l ni talaffuz qilmang.",
        },
        lines: [
          { voice: "m", text: "That's a tough one. Let me think.", tr: { ru: "Это сложный вопрос. Дай подумать.", uz: "Bu qiyin savol. O‘ylab ko‘ray." } },
          { voice: "f", text: "I'd definitely hand it in to the police.", tr: { ru: "Я бы точно сдала его в полицию.", uz: "Men uni albatta politsiyaga topshirardim." } },
          { voice: "m2", text: "I don't think I'd tell her the truth.", tr: { ru: "Думаю, я бы не сказал ей правду.", uz: "Menimcha, unga haqiqatni aytmasdim." } },
          { voice: "f2", text: "The thing is, I'd feel guilty if I kept it.", tr: { ru: "Дело в том, что мне было бы стыдно, если бы я оставила это себе.", uz: "Gap shundaki, uni o‘zimga olib qolsam, o‘zimni aybdor his qilardim." } },
          { voice: "m", text: "Really? I don't think I would.", tr: { ru: "Правда? Не думаю, что я бы так сделал.", uz: "Rostdanmi? Men bunday qilmasdim, deb o‘ylayman." } },
          { voice: "f", text: "It depends on the situation.", tr: { ru: "Это зависит от ситуации.", uz: "Bu vaziyatga bog‘liq." } },
        ],
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you are Aziz. Your friend Sara asks you a dilemma question. Read Aziz's lines aloud: answer, give a reason and add a condition. Then try again with your own answer.",
          ru: "Ролевая игра: вы — Азиз. Ваша подруга Сара задаёт вам вопрос-дилемму. Прочитайте вслух реплики Азиза: ответьте, объясните причину и добавьте условие. Потом попробуйте ещё раз со своим ответом.",
          uz: "Rolli o‘yin: siz Azizsiz. Dugonangiz Sara sizga dilemma savolini beradi. Azizning gaplarini ovoz chiqarib o‘qing: javob bering, sabab keltiring va shart qo‘shing. Keyin o‘z javobingiz bilan yana urinib ko‘ring.",
        },
        lines: [
          { who: "Sara", voice: "f", text: "Aziz, what would you do if your best friend asked you to lie to his parents for him?", tr: { ru: "Азиз, что бы ты сделал, если бы лучший друг попросил тебя соврать за него его родителям?", uz: "Aziz, eng yaqin do‘sting sendan u uchun ota-onasiga yolg‘on gapirishni so‘rasa, nima qilarding?" } },
          { who: "Aziz", voice: "m", text: "Hmm, that's a tough one. I don't think I'd do it.", tr: { ru: "Хм, это сложный вопрос. Думаю, я бы этого не сделал.", uz: "Hmm, bu qiyin savol. Menimcha, buni qilmasdim." } },
          { who: "Sara", voice: "f", text: "Really? Why not?", tr: { ru: "Правда? Почему?", uz: "Rostdanmi? Nega?" } },
          { who: "Aziz", voice: "m", text: "The thing is, his parents trust me. I'd feel terrible if they found out.", tr: { ru: "Дело в том, что его родители мне доверяют. Мне было бы ужасно, если бы они узнали.", uz: "Gap shundaki, uning ota-onasi menga ishonadi. Agar ular bilib qolishsa, o‘zimni juda yomon his qilardim." } },
          { who: "Sara", voice: "f", text: "Is there any situation when you would lie for him?", tr: { ru: "Есть ли ситуация, в которой ты бы соврал за него?", uz: "U uchun yolg‘on gapiradigan biror vaziyat bormi?" } },
          { who: "Aziz", voice: "m", text: "It depends. I might do it if it were a surprise party for them!", tr: { ru: "Зависит от ситуации. Может быть, если бы это была вечеринка-сюрприз для них!", uz: "Vaziyatga bog‘liq. Agar bu ular uchun syurpriz bazm bo‘lsa, balki qilardim!" } },
          { who: "Sara", voice: "f", text: "Ha! So would I.", tr: { ru: "Ха! Я бы тоже.", uz: "Ha! Men ham." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Choose one dilemma from the lesson (the wallet, the extra change, the haircut or the cheating classmate) and write your answer for the class discussion board. Say what you would do, give at least two reasons, and say when your answer would be different.",
          ru: "Выберите одну дилемму из урока (кошелёк, лишняя сдача, стрижка или одноклассник, который списывает) и напишите свой ответ для классного форума. Скажите, что бы вы сделали, приведите хотя бы две причины и скажите, когда ваш ответ был бы другим.",
          uz: "Darsdagi dilemmalardan birini tanlang (hamyon, ortiqcha qaytim, soch turmagi yoki ko‘chirayotgan sinfdosh) va sinf muhokama sahifasi uchun javobingizni yozing. Nima qilishingizni ayting, kamida ikkita sabab keltiring va javobingiz qachon boshqacha bo‘lishini ayting.",
        },
        tips: [
          { en: "Follow the strategy: Answer → Reason → Condition.", ru: "Следуйте стратегии: ответ → причина → условие.", uz: "Strategiyaga amal qiling: javob → sabab → shart." },
          { en: "Use would / 'd for your answer, not will.", ru: "Для ответа используйте would / 'd, а не will.", uz: "Javob uchun will emas, would / 'd ishlating." },
          { en: "Use at least two phrases from the lesson: The thing is…, I'd feel… if…, It depends on…, unless…", ru: "Используйте не меньше двух фраз из урока: The thing is…, I'd feel… if…, It depends on…, unless…", uz: "Darsdagi kamida ikkita iborani ishlating: The thing is…, I'd feel… if…, It depends on…, unless…" },
        ],
        model: "The wallet dilemma is a tough one, but I think I'd try to find the owner myself. First, I'd look inside for an ID card or a business card. If I found a phone number, I'd call the person and meet them in a café. The thing is, the police are very busy, and the owner might not think of going there. Also, I'd feel guilty if I kept even one dollar, because it might be someone's rent money. However, my answer would be different if there were no name or number inside. In that case, I'd hand it in to the police station near my home, as long as it was open.",
        modelTr: {
          ru: "Дилемма с кошельком — непростая, но, думаю, я бы попытался найти владельца сам. Сначала я бы поискал внутри удостоверение или визитку. Если бы я нашёл номер телефона, я бы позвонил этому человеку и встретился с ним в кафе. Дело в том, что полиция очень занята, а владелец может и не подумать туда обратиться. Кроме того, мне было бы стыдно, если бы я оставил себе хоть один доллар, ведь это могут быть чьи-то деньги на аренду. Однако мой ответ был бы другим, если бы внутри не было ни имени, ни номера. В таком случае я бы сдал кошелёк в отделение полиции рядом с домом, если оно было бы открыто.",
          uz: "Hamyon dilemmasi qiyin, lekin menimcha, egasini o‘zim topishga harakat qilardim. Avval ichidan shaxsiy guvohnoma yoki vizitka qidirardim. Telefon raqamini topsam, o‘sha odamga qo‘ng‘iroq qilib, u bilan qahvaxonada uchrashardim. Gap shundaki, politsiya juda band, egasi esa u yerga borishni o‘ylamasligi mumkin. Bundan tashqari, bir dollarni ham o‘zimga olib qolsam, o‘zimni aybdor his qilardim, chunki bu kimningdir ijara puli bo‘lishi mumkin. Biroq, agar ichida ism ham, raqam ham bo‘lmasa, javobim boshqacha bo‘lardi. Bunday holda, agar ochiq bo‘lsa, hamyonni uyim yaqinidagi politsiya bo‘limiga topshirardim.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-dilemma-speak-q1", kind: "mc", instr: CHOOSE,
        prompt: "Someone asks: \"What would you do if you saw your neighbour's car being stolen?\" Which is the best start?",
        options: ["I'd definitely call the police.", "I will call the police.", "I call police."], answer: 0,
        hint: { en: "Imagined situation → would.", ru: "Воображаемая ситуация → would.", uz: "Xayoliy vaziyat → would." },
        why: { en: "A hypothetical question needs a would answer: I'd definitely call the police.", ru: "На гипотетический вопрос отвечают с would: I'd definitely call the police.", uz: "Taxminiy savolga would bilan javob beriladi: I'd definitely call the police." },
      },
      {
        id: "b1-dilemma-speak-q2", kind: "fill",
        instr: { en: "Complete with one word from the lesson.", ru: "Дополните одним словом из урока.", uz: "Darsdagi bitta so‘z bilan to‘ldiring." },
        prompt: "That's a ___ one. Let me think.",
        answer: ["tough", "difficult", "hard", "good"],
        tr: { ru: "Это сложный вопрос. Дай подумать.", uz: "Bu qiyin savol. O‘ylab ko‘ray." },
        hint: { en: "= difficult.", ru: "= трудный.", uz: "= qiyin." },
        why: { en: "That's a tough one = that's a difficult question.", ru: "That's a tough one = это трудный вопрос.", uz: "That's a tough one = bu qiyin savol." },
      },
      {
        id: "b1-dilemma-speak-q3", kind: "fix", instr: FIX,
        sentence: "I'd say him the truth, but kindly.", at: 1, answer: ["tell"],
        hint: { en: "say or tell + person?", ru: "say или tell + человек?", uz: "say yoki tell + shaxs?" },
        why: { en: "tell + person + the truth: I'd tell him the truth.", ru: "tell + человек + the truth: I'd tell him the truth.", uz: "tell + shaxs + the truth: I'd tell him the truth." },
      },
      {
        id: "b1-dilemma-speak-q4", kind: "listen", instr: LISTEN,
        say: "On the one hand, I want to help my friend. On the other hand, I'd feel terrible if the teacher found out. So I don't think I'd let him copy my homework.",
        prompt: "What would the speaker do?",
        options: ["Not let the friend copy the homework.", "Let the friend copy the homework.", "Tell the teacher immediately."], answer: 0,
        hint: { en: "Listen to the last sentence.", ru: "Послушайте последнее предложение.", uz: "Oxirgi gapni tinglang." },
        why: { en: "So I don't think I'd let him copy = probably not.", ru: "So I don't think I'd let him copy = скорее нет.", uz: "So I don't think I'd let him copy = ehtimol yo‘q." },
      },
      {
        id: "b1-dilemma-speak-q5", kind: "order", instr: ORDER,
        words: ["I'd", "feel", "terrible", "if", "they", "found", "out."],
        tr: { ru: "Мне было бы ужасно, если бы они узнали.", uz: "Agar ular bilib qolishsa, o‘zimni juda yomon his qilardim." },
        hint: { en: "Start with I'd feel…", ru: "Начните с I'd feel…", uz: "I'd feel… bilan boshlang." },
        why: { en: "I'd + verb, then if + past simple (found out).", ru: "I'd + глагол, затем if + Past Simple (found out).", uz: "I'd + fe’l, keyin if + Past Simple (found out)." },
      },
    ],
  },
  {
    id: "b1-advice-col", level: "b1", unit: "b1-u5", title: "Reading: an advice column",
    mins: 20, skills: ["reading", "vocabulary", "writing"],
    goal: {
      en: "You will be able to read a letter to an advice column and the reply, understand the main problem and the advice, find feelings that are not said directly, and use advice language in your own reply.",
      ru: "Вы научитесь читать письмо в колонку советов и ответ на него, понимать главную проблему и советы, находить чувства, о которых не сказано прямо, и использовать язык советов в собственном ответе.",
      uz: "Siz maslahat rukniga yozilgan xatni va unga javobni o‘qishni, asosiy muammo va maslahatlarni tushunishni, to‘g‘ridan-to‘g‘ri aytilmagan his-tuyg‘ularni topishni hamda o‘z javobingizda maslahat tilidan foydalanishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "What is an advice column?", ru: "Что такое колонка советов?", uz: "Maslahat rukni nima?" },
        body: {
          en: "An advice column is a regular part of a magazine, newspaper or website. A reader writes a letter about a personal problem, often without their full name, and an expert (the columnist) writes a reply. The letter usually goes: situation → problem → feelings → question (What should I do?). The writer often uses I wish… and the second conditional (If I did this, I would…) to describe what they want and what they are afraid of. The reply usually goes: sympathy → advice → reasons → encouragement (Good luck!).",
          ru: "Колонка советов — постоянный раздел журнала, газеты или сайта. Читатель пишет письмо о личной проблеме, часто без полного имени, а специалист (автор колонки) пишет ответ. Письмо обычно строится так: ситуация → проблема → чувства → вопрос (What should I do? — Что мне делать?). Автор письма часто использует I wish… и второе условное (If I did this, I would…), чтобы описать, чего он хочет и чего боится. Ответ обычно строится так: сочувствие → советы → причины → поддержка (Good luck!).",
          uz: "Maslahat rukni — jurnal, gazeta yoki saytning doimiy bo‘limi. O‘quvchi shaxsiy muammosi haqida xat yozadi, ko‘pincha to‘liq ismisiz, mutaxassis (rukn muallifi) esa javob yozadi. Xat odatda shunday tuziladi: vaziyat → muammo → his-tuyg‘ular → savol (What should I do? — Nima qilay?). Xat muallifi nimani xohlashi va nimadan qo‘rqishini tasvirlash uchun ko‘pincha I wish… va ikkinchi tur shart gapdan (If I did this, I would…) foydalanadi. Javob odatda shunday tuziladi: hamdardlik → maslahatlar → sabablar → dalda (Good luck!).",
        },
        rules: [
          { en: "Letter: situation → problem → feelings (I wish…, I'm afraid…, If I…, I'd…) → What should I do?", ru: "Письмо: ситуация → проблема → чувства (I wish…, I'm afraid…, If I…, I'd…) → What should I do?", uz: "Xat: vaziyat → muammo → his-tuyg‘ular (I wish…, I'm afraid…, If I…, I'd…) → What should I do?" },
          { en: "Reply: sympathy (You are not alone) → advice → reasons → encouragement (Good luck!).", ru: "Ответ: сочувствие (You are not alone) → советы → причины → поддержка (Good luck!).", uz: "Javob: hamdardlik (You are not alone) → maslahatlar → sabablar → dalda (Good luck!)." },
        ],
        pattern: "Letter: problem + feelings + question · Reply: sympathy + advice + reasons",
      },
      {
        t: "explain",
        head: { en: "Advice language: from strong to soft", ru: "Язык советов: от сильного к мягкому", uz: "Maslahat tili: kuchlidan yumshoqqa" },
        body: {
          en: "There are many ways to give advice. Some are strong and direct, others are soft and polite. Columnists usually choose softer forms, because they don't know the reader personally. Notice the grammar after each phrase: should, could and Why don't you are followed by the base verb; Have you thought about and Try are followed by -ing. Also note: advice is an uncountable noun (some advice, a piece of advice), and the verb is advise /ədˈvaɪz/.",
          ru: "Дать совет можно разными способами. Некоторые сильные и прямые, другие — мягкие и вежливые. Авторы колонок обычно выбирают более мягкие формы, потому что не знают читателя лично. Обратите внимание на грамматику после каждой фразы: после should, could и Why don't you — начальная форма глагола; после Have you thought about и Try — форма на -ing. И ещё: advice — неисчисляемое существительное (some advice, a piece of advice — не an advice!), а глагол — advise /ədˈvaɪz/.",
          uz: "Maslahat berishning ko‘p usuli bor. Ba’zilari kuchli va to‘g‘ridan-to‘g‘ri, boshqalari yumshoq va xushmuomala. Rukn mualliflari odatda yumshoqroq shakllarni tanlaydi, chunki o‘quvchini shaxsan tanimaydi. Har bir iboradan keyingi grammatikaga e’tibor bering: should, could va Why don't you dan keyin asosiy fe’l; Have you thought about va Try dan keyin -ing shakli keladi. Yana: advice — sanalmaydigan ot (some advice, a piece of advice; an advice — XATO), fe’l esa advise /ədˈvaɪz/.",
        },
        rules: [
          { en: "Strong: You should / shouldn't + verb. You'd better + verb.", ru: "Сильно: You should / shouldn't + глагол. You'd better + глагол.", uz: "Kuchli: You should / shouldn't + fe’l. You'd better + fe’l." },
          { en: "Friendly: If I were you, I'd… · Why don't you + verb…?", ru: "Дружески: If I were you, I'd… · Why don't you + глагол…?", uz: "Do‘stona: If I were you, I'd… · Why don't you + fe’l…?" },
          { en: "Soft: You could + verb. · It might be a good idea to + verb. · Have you thought about + -ing? · Try + -ing.", ru: "Мягко: You could + глагол. · It might be a good idea to + глагол. · Have you thought about + -ing? · Try + -ing.", uz: "Yumshoq: You could + fe’l. · It might be a good idea to + fe’l. · Have you thought about + -ing? · Try + -ing." },
        ],
        pattern: "should / could / Why don't you + verb · Have you thought about / Try + -ing",
      },
      {
        t: "explain",
        head: { en: "Reading strategy: reading between the lines", ru: "Стратегия чтения: читать между строк", uz: "O‘qish strategiyasi: satrlar orasini o‘qish" },
        body: {
          en: "Writers don't always say their feelings directly. Inference questions ask what the writer thinks or feels, even when it isn't written in exactly those words. Look for clues: I wish… shows what the writer wants but doesn't have; I'm afraid… and If I…, I would feel terrible show worries; words like really, even and just show strong feelings. Always choose the answer that the text supports, not the one you personally agree with. Steps: 1) read the question; 2) find the part of the text it is about; 3) read the sentences before and after; 4) check each option against the text.",
          ru: "Авторы не всегда прямо говорят о своих чувствах. Вопросы на вывод (inference) спрашивают, что автор думает или чувствует, даже если это не написано именно такими словами. Ищите подсказки: I wish… показывает, чего автор хочет, но не имеет; I'm afraid… и If I…, I would feel terrible показывают тревоги; слова really, even и just показывают сильные чувства. Всегда выбирайте ответ, который подтверждается текстом, а не тот, с которым вы лично согласны. Шаги: 1) прочитайте вопрос; 2) найдите часть текста, о которой он; 3) прочитайте предложения до и после; 4) сверьте каждый вариант с текстом.",
          uz: "Mualliflar har doim ham his-tuyg‘ularini to‘g‘ridan-to‘g‘ri aytmaydi. Xulosa (inference) savollari, aynan shu so‘zlar bilan yozilmagan bo‘lsa ham, muallif nima o‘ylashi yoki his qilishini so‘raydi. Ishoralarni qidiring: I wish… muallif nimani xohlashini, lekin unda yo‘qligini ko‘rsatadi; I'm afraid… va If I…, I would feel terrible xavotirlarni ko‘rsatadi; really, even va just kabi so‘zlar kuchli his-tuyg‘ularni bildiradi. Doim matn tasdiqlaydigan javobni tanlang, o‘zingiz rozi bo‘lgan javobni emas. Qadamlar: 1) savolni o‘qing; 2) u matnning qaysi qismiga tegishli ekanini toping; 3) oldingi va keyingi gaplarni o‘qing; 4) har bir variantni matn bilan solishtiring.",
        },
        rules: [
          { en: "I wish I had… = I don't have it, and I want it.", ru: "I wish I had… = у меня этого нет, а я хочу.", uz: "I wish I had… = menda bu yo‘q, lekin xohlayman." },
          { en: "I'm afraid I would… = a worry about the future.", ru: "I'm afraid I would… = тревога о будущем.", uz: "I'm afraid I would… = kelajak haqidagi xavotir." },
          { en: "Choose what the text says or clearly suggests, not what you think.", ru: "Выбирайте то, что текст говорит или явно подразумевает, а не то, что думаете вы.", uz: "Siz o‘ylaganni emas, matn aytgan yoki aniq ishora qilganini tanlang." },
        ],
        pattern: "question → find the place → read around it → check the options",
      },
      {
        t: "examples",
        items: [
          { en: "I wish I had the courage to tell my parents how I feel.", tr: { ru: "Жаль, что у меня не хватает смелости сказать родителям, что я чувствую.", uz: "Qani endi ota-onamga nimalarni his qilayotganimni aytishga jur’atim yetsa." }, hl: "I wish I had the courage" },
          {
            en: "I'm afraid I would disappoint him.", tr: { ru: "Я боюсь, что разочарую его.", uz: "Uning hafsalasini pir qilib qo‘yishdan qo‘rqaman." }, hl: "I'm afraid I would",
            note: { en: "A worry about an imagined result: inference clue.", ru: "Тревога о воображаемом результате — подсказка для вывода.", uz: "Xayoliy natija haqidagi xavotir — xulosa uchun ishora." },
          },
          { en: "What should I do?", tr: { ru: "Что мне делать?", uz: "Nima qilsam bo‘ladi?" }, hl: "What should I do?" },
          { en: "If I were you, I wouldn't leave university tomorrow.", tr: { ru: "На твоём месте я бы не бросал университет завтра же.", uz: "Sening o‘rningda bo‘lsam, ertagayoq universitetni tashlab ketmasdim." }, hl: "If I were you, I wouldn't" },
          { en: "Why don't you talk to your parents calmly?", tr: { ru: "Почему бы тебе спокойно не поговорить с родителями?", uz: "Nega ota-onang bilan xotirjam gaplashib ko‘rmaysan?" }, hl: "Why don't you talk" },
          { en: "You could also look for a compromise.", tr: { ru: "Ещё ты могла бы поискать компромисс.", uz: "Shuningdek, murosa yo‘lini izlashing mumkin." }, hl: "You could also look" },
          { en: "It might be a good idea to speak to a career adviser.", tr: { ru: "Возможно, стоит поговорить с консультантом по профориентации.", uz: "Kasbga yo‘naltirish maslahatchisi bilan gaplashish yaxshi fikr bo‘lishi mumkin." }, hl: "It might be a good idea to" },
          {
            en: "Have you thought about taking an online design course?", tr: { ru: "Ты не думала пройти онлайн-курс по дизайну?", uz: "Onlayn dizayn kursida o‘qishni o‘ylab ko‘rganmisan?" }, hl: "Have you thought about taking",
            note: { en: "about + -ing (taking), not about + base verb.", ru: "about + -ing (taking), а не about + начальная форма.", uz: "about + -ing (taking), about + asosiy fe’l emas." },
          },
          { en: "You shouldn't make any quick decisions.", tr: { ru: "Тебе не стоит принимать поспешных решений.", uz: "Shoshilinch qarorlar qabul qilmasliging kerak." }, hl: "You shouldn't make" },
          { en: "Thank you for your honest letter. You are not alone.", tr: { ru: "Спасибо за твоё честное письмо. Ты не одна.", uz: "Samimiy xating uchun rahmat. Sen yolg‘iz emassan." }, hl: "You are not alone" },
          { en: "She gave me a very useful piece of advice.", tr: { ru: "Она дала мне очень полезный совет.", uz: "U menga juda foydali maslahat berdi." }, hl: "a very useful piece of advice" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "advice column", ipa: "/ədˈvaɪs ˌkɒl.əm/", pos: "noun", def: { en: "a part of a magazine or website where an expert answers readers' problems", ru: "раздел журнала или сайта, где специалист отвечает на проблемы читателей", uz: "mutaxassis o‘quvchilarning muammolariga javob beradigan jurnal yoki sayt bo‘limi" }, tr: { ru: "колонка советов", uz: "maslahat rukni" }, ex: "My aunt reads the advice column every Sunday.", exTr: { ru: "Моя тётя каждое воскресенье читает колонку советов.", uz: "Xolam har yakshanba maslahat ruknini o‘qiydi." } },
          { w: "courage", ipa: "/ˈkʌr.ɪdʒ/", pos: "noun", def: { en: "the ability to do something difficult or frightening", ru: "способность сделать что-то трудное или страшное", uz: "qiyin yoki qo‘rqinchli ishni qila olish qobiliyati" }, tr: { ru: "смелость", uz: "jasorat, jur’at" }, ex: "It takes courage to say 'I was wrong'.", exTr: { ru: "Нужна смелость, чтобы сказать «я был неправ».", uz: "«Men xato qildim» deyish uchun jasorat kerak." } },
          { w: "disappoint", ipa: "/ˌdɪs.əˈpɔɪnt/", pos: "verb", def: { en: "to make someone sad because you are not as good as they hoped", ru: "огорчить кого-то тем, что вы не оправдали ожиданий", uz: "kimningdir umidini oqlamay, uni xafa qilmoq" }, tr: { ru: "разочаровывать", uz: "hafsalasini pir qilmoq" }, ex: "I don't want to disappoint my teacher.", exTr: { ru: "Я не хочу разочаровать своего учителя.", uz: "O‘qituvchimning hafsalasini pir qilishni istamayman." } },
          { w: "well-paid", ipa: "/ˌwel ˈpeɪd/", pos: "adjective", def: { en: "giving a lot of money for the work", ru: "за который хорошо платят", uz: "yaxshi maosh to‘lanadigan" }, tr: { ru: "высокооплачиваемый", uz: "yaxshi maoshli" }, ex: "He has a well-paid job at a bank.", exTr: { ru: "У него высокооплачиваемая работа в банке.", uz: "Uning bankda yaxshi maoshli ishi bor." } },
          { w: "compromise", ipa: "/ˈkɒm.prə.maɪz/", pos: "noun", def: { en: "an agreement where each person gets part of what they want", ru: "соглашение, при котором каждый получает часть того, что хочет", uz: "har kim xohlaganining bir qismini oladigan kelishuv" }, tr: { ru: "компромисс", uz: "murosa" }, ex: "We wanted different films, so we found a compromise: a comedy.", exTr: { ru: "Мы хотели разные фильмы, поэтому нашли компромисс — комедию.", uz: "Biz turli filmlarni xohladik, shuning uchun murosa topdik — komediya." } },
          { w: "portfolio", ipa: "/pɔːtˈfəʊ.li.əʊ/", pos: "noun", def: { en: "a collection of your best work to show to others", ru: "собрание ваших лучших работ, чтобы показывать другим", uz: "boshqalarga ko‘rsatish uchun eng yaxshi ishlaringiz to‘plami" }, tr: { ru: "портфолио", uz: "portfolio" }, ex: "Designers usually show their portfolio at an interview.", exTr: { ru: "Дизайнеры обычно показывают портфолио на собеседовании.", uz: "Dizaynerlar odatda suhbatda portfoliosini ko‘rsatadi." } },
          { w: "degree", ipa: "/dɪˈɡriː/", pos: "noun", def: { en: "the qualification you get when you finish university", ru: "квалификация, которую получают по окончании университета", uz: "universitetni tugatganda olinadigan malaka" }, tr: { ru: "диплом, учёная степень", uz: "diplom, daraja" }, ex: "She has a degree in economics.", exTr: { ru: "У неё диплом по экономике.", uz: "Uning iqtisodiyot bo‘yicha diplomi bor." } },
          { w: "calmly", ipa: "/ˈkɑːm.li/", pos: "adverb", def: { en: "in a quiet, relaxed way, without getting angry or upset", ru: "спокойно, не злясь и не расстраиваясь", uz: "jahl qilmasdan va xafa bo‘lmasdan, xotirjam" }, tr: { ru: "спокойно", uz: "xotirjam" }, ex: "He explained the problem calmly.", exTr: { ru: "Он спокойно объяснил проблему.", uz: "U muammoni xotirjam tushuntirdi." } },
          { w: "understanding", ipa: "/ˌʌn.dəˈstæn.dɪŋ/", pos: "adjective", def: { en: "kind and ready to accept other people's feelings", ru: "добрый и готовый принять чувства других", uz: "mehribon va boshqalarning his-tuyg‘ularini qabul qilishga tayyor" }, tr: { ru: "понимающий", uz: "tushunadigan, bag‘rikeng" }, ex: "My boss was very understanding when my son was ill.", exTr: { ru: "Мой начальник отнёсся с большим пониманием, когда мой сын болел.", uz: "O‘g‘lim kasal bo‘lganda boshlig‘im juda tushunib munosabatda bo‘ldi." } },
          { w: "advise", ipa: "/ədˈvaɪz/", pos: "verb", def: { en: "to tell someone what you think they should do (the noun is advice /ədˈvaɪs/)", ru: "советовать (существительное — advice /ədˈvaɪs/)", uz: "maslahat bermoq (oti — advice /ədˈvaɪs/)" }, tr: { ru: "советовать", uz: "maslahat bermoq" }, ex: "The doctor advised me to rest.", exTr: { ru: "Врач посоветовал мне отдохнуть.", uz: "Shifokor menga dam olishni maslahat berdi." } },
          { w: "after all", ipa: "/ˌɑːf.tər ˈɔːl/", pos: "phrase", def: { en: "in the end, although you didn't expect it", ru: "в конце концов, всё-таки (вопреки ожиданиям)", uz: "oxir-oqibat, kutilmaganda bo‘lsa ham" }, tr: { ru: "всё-таки", uz: "baribir, oxir-oqibat" }, ex: "I thought the test would be hard, but it was easy after all.", exTr: { ru: "Я думал, что тест будет трудным, но он оказался всё-таки лёгким.", uz: "Test qiyin bo‘ladi deb o‘ylagandim, lekin baribir oson ekan." } },
          { w: "encourage", ipa: "/ɪnˈkʌr.ɪdʒ/", pos: "verb", def: { en: "to give someone confidence or hope", ru: "придавать кому-то уверенность или надежду", uz: "kimgadir ishonch yoki umid bag‘ishlamoq" }, tr: { ru: "поддерживать, ободрять", uz: "dalda bermoq" }, ex: "My teacher encouraged me to enter the competition.", exTr: { ru: "Учитель убедил меня участвовать в конкурсе.", uz: "O‘qituvchim meni tanlovda qatnashishga dalda berdi." } },
        ],
      },
      {
        t: "reading",
        title: "Ask Dilya: \"I'm studying the wrong subject\"",
        text: "Dear Dilya,\nI'm nineteen and in my second year of economics at a university in Tashkent. My parents chose this subject for me because they believe it will lead to a safe, well-paid job. The problem is that I find it really boring. What I love is design. I spend every free evening making logos and posters for friends, and I've even sold a few online.\n\nI wish I had the courage to tell my parents how I feel. My father works very hard to pay for my studies, and I'm afraid I would disappoint him. If I left university now, I would feel terrible about all the money he has spent. But if I stayed, I'd spend three more years on something I don't care about. Sometimes I wish I could just start again.\n\nWhat should I do?\nKamola, Tashkent",
        tr: {
          ru: "Дорогая Диля!\nМне девятнадцать лет, я учусь на втором курсе экономического факультета в одном из университетов Ташкента. Эту специальность выбрали для меня родители, потому что считают, что она приведёт к надёжной, хорошо оплачиваемой работе. Проблема в том, что мне это очень скучно. Я люблю дизайн. Каждый свободный вечер я делаю логотипы и плакаты для друзей, а несколько работ даже продала в интернете.\n\nЖаль, что мне не хватает смелости сказать родителям, что я чувствую. Папа очень много работает, чтобы оплачивать мою учёбу, и я боюсь его разочаровать. Если бы я сейчас ушла из университета, мне было бы ужасно стыдно за все деньги, которые он потратил. Но если бы я осталась, я бы потратила ещё три года на то, что мне неинтересно. Иногда мне хочется просто начать всё сначала.\n\nЧто мне делать?\nКамола, Ташкент",
          uz: "Hurmatli Dilya!\nMen o‘n to‘qqiz yoshdaman va Toshkentdagi universitetlardan birida iqtisodiyot bo‘yicha ikkinchi kursda o‘qiyman. Bu yo‘nalishni men uchun ota-onam tanlagan, chunki ular bu ishonchli va yaxshi maoshli ishga olib boradi, deb hisoblashadi. Muammo shundaki, bu menga juda zerikarli. Men dizaynni yaxshi ko‘raman. Har bo‘sh oqshomni do‘stlarim uchun logotip va plakatlar tayyorlashga sarflayman, hatto bir nechtasini internetda sotganman ham.\n\nQani endi ota-onamga nimalarni his qilayotganimni aytishga jur’atim yetsa. Dadam o‘qishim uchun to‘lash maqsadida juda ko‘p ishlaydi va uning hafsalasini pir qilishdan qo‘rqaman. Agar hozir universitetni tashlab ketsam, u sarflagan barcha pul uchun o‘zimni juda yomon his qilardim. Lekin qolsam, menga qiziq bo‘lmagan narsaga yana uch yil sarflardim. Ba’zan shunchaki hammasini boshidan boshlashni xohlayman.\n\nNima qilsam bo‘ladi?\nKamola, Toshkent",
        },
      },
      {
        t: "reading",
        title: "Dilya replies",
        text: "Dear Kamola,\nThank you for your honest letter. Many students feel the same way, so you are not alone.\n\nFirst of all, don't make any quick decisions. If I were you, I wouldn't leave university tomorrow. Instead, why don't you talk to your parents calmly? Show them your logos and posters, and tell them about the work you have sold online. They might be more understanding than you think. Most parents simply want their children to be safe and happy, so you need to show them that design can be a real job.\n\nYou could also look for a compromise. Is there a design or marketing course at your university? Many companies need people who understand both business and design, so economics might be useful after all.\n\nFinally, keep building your portfolio. If you had a strong portfolio, it would be much easier to find design work in the future, whatever your degree.\n\nGood luck!\nDilya",
        tr: {
          ru: "Дорогая Камола!\nСпасибо за твоё честное письмо. Многие студенты чувствуют то же самое, так что ты не одна.\n\nПрежде всего, не принимай поспешных решений. На твоём месте я бы не бросала университет завтра же. Вместо этого почему бы тебе спокойно не поговорить с родителями? Покажи им свои логотипы и плакаты и расскажи о работах, которые ты продала в интернете. Возможно, они поймут тебя лучше, чем ты думаешь. Большинство родителей просто хотят, чтобы их дети были в безопасности и счастливы, поэтому тебе нужно показать им, что дизайн может быть настоящей профессией.\n\nЕщё ты могла бы поискать компромисс. Есть ли в твоём университете курс по дизайну или маркетингу? Многим компаниям нужны люди, которые разбираются и в бизнесе, и в дизайне, так что экономика, возможно, всё-таки пригодится.\n\nИ наконец, продолжай пополнять своё портфолио. Если бы у тебя было сильное портфолио, тебе было бы гораздо легче найти работу в дизайне в будущем, какой бы диплом у тебя ни был.\n\nУдачи!\nДиля",
          uz: "Hurmatli Kamola!\nSamimiy xating uchun rahmat. Ko‘p talabalar ham xuddi shunday his qiladi, shuning uchun sen yolg‘iz emassan.\n\nAvvalo, shoshilinch qarorlar qabul qilma. Sening o‘rningda bo‘lsam, ertagayoq universitetni tashlab ketmasdim. Buning o‘rniga nega ota-onang bilan xotirjam gaplashib ko‘rmaysan? Ularga logotip va plakatlaringni ko‘rsat, internetda sotgan ishlaring haqida aytib ber. Ehtimol, ular sen o‘ylagandan ko‘ra ko‘proq tushunar. Aksariyat ota-onalar shunchaki farzandlari xavfsiz va baxtli bo‘lishini xohlaydi, shuning uchun ularga dizayn haqiqiy kasb bo‘la olishini ko‘rsatishing kerak.\n\nShuningdek, murosa yo‘lini izlashing mumkin. Universitetingda dizayn yoki marketing kursi bormi? Ko‘p kompaniyalarga ham biznesni, ham dizaynni tushunadigan odamlar kerak, shuning uchun iqtisodiyot baribir foydali bo‘lib chiqishi mumkin.\n\nVa nihoyat, portfoliongni to‘ldirishda davom et. Kuchli portfolioning bo‘lganida, kelajakda diploming qanday bo‘lishidan qat’i nazar, dizayn sohasida ish topish ancha oson bo‘lardi.\n\nOmad!\nDilya",
        },
        note: {
          en: "Notice how Dilya starts with sympathy, gives three pieces of advice (First of all… You could also… Finally…), and ends with encouragement.",
          ru: "Обратите внимание: Диля начинает с сочувствия, даёт три совета (First of all… You could also… Finally…) и заканчивает поддержкой.",
          uz: "E’tibor bering: Dilya hamdardlik bilan boshlaydi, uchta maslahat beradi (First of all… You could also… Finally…) va dalda bilan tugatadi.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "She gave me an advice.", right: "She gave me some advice. / She gave me a piece of advice.",
            why: { en: "advice is uncountable: no a / an, no plural advices.", ru: "advice — неисчисляемое: без a / an и без формы advices (в отличие от русского «совет»).", uz: "advice — sanalmaydigan ot: a / an siz va advices shaklisiz." },
          },
          {
            wrong: "I advice you to talk to your parents.", right: "I advise you to talk to your parents.",
            why: { en: "The verb is advise /z/; the noun is advice /s/.", ru: "Глагол — advise /z/; существительное — advice /s/.", uz: "Fe’l — advise /z/; ot — advice /s/." },
          },
          {
            wrong: "Why don't you to talk to them?", right: "Why don't you talk to them?",
            why: { en: "Why don't you + base verb, without to.", ru: "Why don't you + начальная форма, без to.", uz: "Why don't you + to siz asosiy fe’l." },
          },
          {
            wrong: "Have you thought about take a design course?", right: "Have you thought about taking a design course?",
            why: { en: "After a preposition (about), use the -ing form.", ru: "После предлога (about) используется форма на -ing.", uz: "Predlogdan (about) keyin -ing shakli ishlatiladi." },
          },
          {
            wrong: "You should to leave university.", right: "You should leave university.",
            why: { en: "should + base verb, no to.", ru: "should + начальная форма, без to.", uz: "should + to siz asosiy fe’l." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-advice-col-e1", kind: "mc",
          instr: { en: "Read Kamola's letter and choose the correct answer.", ru: "Прочитайте письмо Камолы и выберите правильный ответ.", uz: "Kamolaning xatini o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Why is Kamola studying economics?",
          options: ["Her parents chose it because they think it leads to a good job.", "She loves numbers and business.", "It was the only subject at her university."], answer: 0,
          wrong: {
            1: { en: "She says she finds it really boring.", ru: "Она пишет, что ей это очень скучно.", uz: "U bu juda zerikarli ekanini yozadi." },
          },
          hint: { en: "Look at the second sentence of the letter.", ru: "Посмотрите на второе предложение письма.", uz: "Xatning ikkinchi gapiga qarang." },
          why: { en: "The text says: My parents chose this subject for me because they believe it will lead to a safe, well-paid job.", ru: "В тексте: My parents chose this subject for me because they believe it will lead to a safe, well-paid job.", uz: "Matnda shunday deyilgan: My parents chose this subject for me because they believe it will lead to a safe, well-paid job." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-advice-col-e2", kind: "mc",
          instr: { en: "Read Kamola's letter and choose the correct answer.", ru: "Прочитайте письмо Камолы и выберите правильный ответ.", uz: "Kamolaning xatini o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "What does Kamola do in her free time?",
          options: ["She designs logos and posters.", "She works in her father's office.", "She studies for her economics exams."], answer: 0,
          hint: { en: "Find every free evening.", ru: "Найдите every free evening.", uz: "every free evening ni toping." },
          why: { en: "The text says: I spend every free evening making logos and posters for friends.", ru: "В тексте: I spend every free evening making logos and posters for friends.", uz: "Matnda shunday deyilgan: I spend every free evening making logos and posters for friends." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-advice-col-e3", kind: "mc",
          instr: { en: "Read between the lines. Choose the best answer.", ru: "Читайте между строк. Выберите лучший ответ.", uz: "Satrlar orasini o‘qing. Eng yaxshi javobni tanlang." },
          prompt: "How does Kamola feel about her father?",
          options: ["She loves and respects him and doesn't want to upset him.", "She is angry with him for choosing her subject.", "She thinks he doesn't care about her."], answer: 0,
          wrong: {
            1: { en: "She never says she is angry. She worries about disappointing him.", ru: "Она нигде не говорит, что злится. Она боится его разочаровать.", uz: "U hech qayerda jahli chiqqanini aytmaydi. U dadasining hafsalasini pir qilishdan qo‘rqadi." },
            2: { en: "He works very hard to pay for her studies, so he clearly cares.", ru: "Он очень много работает, чтобы оплачивать её учёбу, значит, ему не всё равно.", uz: "U qizining o‘qishi uchun juda ko‘p ishlaydi, demak, unga befarq emas." },
          },
          hint: { en: "Look for I'm afraid… and feel terrible.", ru: "Найдите I'm afraid… и feel terrible.", uz: "I'm afraid… va feel terrible ni toping." },
          why: { en: "She is afraid to disappoint him and would feel terrible about his money: she loves him and doesn't want to hurt him.", ru: "Она боится его разочаровать и переживала бы из-за его денег: она его любит и не хочет огорчать.", uz: "U dadasining hafsalasini pir qilishdan qo‘rqadi va uning puli uchun o‘zini yomon his qilardi: u dadasini yaxshi ko‘radi va xafa qilishni istamaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-advice-col-e4", kind: "multi",
          instr: { en: "Choose all the sentences that are true according to the letter.", ru: "Выберите все предложения, которые верны согласно письму.", uz: "Xatga ko‘ra to‘g‘ri bo‘lgan barcha gaplarni tanlang." },
          prompt: "According to Kamola's letter…",
          options: [
            "she has already earned some money from design.",
            "she has told her parents that she wants to study design.",
            "she has three more years of university if she stays.",
            "she has decided to leave university.",
            "her father pays for her studies.",
          ],
          answer: [0, 2, 4],
          hint: { en: "Check each option carefully. I wish I had the courage… = she hasn't done it.", ru: "Проверьте каждый вариант. I wish I had the courage… = она этого не сделала.", uz: "Har bir variantni tekshiring. I wish I had the courage… = u buni qilmagan." },
          why: { en: "1 (I've even sold a few online), 3 (three more years) and 5 (my father works… to pay for my studies) are true. She hasn't told her parents (I wish I had the courage), and she hasn't decided (What should I do?).", ru: "Верны 1 (I've even sold a few online), 3 (three more years) и 5 (my father works… to pay for my studies). Родителям она не сказала (I wish I had the courage) и ничего не решила (What should I do?).", uz: "1 (I've even sold a few online), 3 (three more years) va 5 (my father works… to pay for my studies) to‘g‘ri. U ota-onasiga aytmagan (I wish I had the courage) va hali qaror qilmagan (What should I do?)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-advice-col-e5", kind: "mc",
          instr: { en: "Read Dilya's reply and choose the correct answer.", ru: "Прочитайте ответ Дили и выберите правильный ответ.", uz: "Dilyaning javobini o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "What is Dilya's FIRST piece of advice?",
          options: ["Don't leave university in a hurry.", "Change to a design course immediately.", "Stop making logos and focus on economics."], answer: 0,
          hint: { en: "Find First of all.", ru: "Найдите First of all.", uz: "First of all ni toping." },
          why: { en: "The text says: First of all, don't make any quick decisions. If I were you, I wouldn't leave university tomorrow.", ru: "В тексте: First of all, don't make any quick decisions. If I were you, I wouldn't leave university tomorrow.", uz: "Matnda shunday deyilgan: First of all, don't make any quick decisions. If I were you, I wouldn't leave university tomorrow." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-advice-col-e6", kind: "mc",
          instr: { en: "Read between the lines. Choose the best answer.", ru: "Читайте между строк. Выберите лучший ответ.", uz: "Satrlar orasini o‘qing. Eng yaxshi javobni tanlang." },
          prompt: "Why does Dilya tell Kamola to mention the work she has sold online?",
          options: ["To show her parents that design can earn money.", "To ask her parents for more money.", "To prove that she doesn't need university."], answer: 0,
          wrong: {
            2: { en: "Dilya says she shouldn't leave university tomorrow.", ru: "Диля как раз советует не бросать университет завтра же.", uz: "Dilya aksincha, ertagayoq universitetni tashlamaslikni maslahat beradi." },
          },
          hint: { en: "Read the sentence about what parents want.", ru: "Прочитайте предложение о том, чего хотят родители.", uz: "Ota-onalar nimani xohlashi haqidagi gapni o‘qing." },
          why: { en: "Parents want their children to be safe, so Kamola should show them that design can be a real job, and selling work proves it.", ru: "Родители хотят, чтобы дети были в безопасности, поэтому Камоле нужно показать, что дизайн — это настоящая профессия, а проданные работы это доказывают.", uz: "Ota-onalar farzandlari xavfsiz bo‘lishini xohlaydi, shuning uchun Kamola dizayn haqiqiy kasb ekanini ko‘rsatishi kerak, sotilgan ishlar esa buni isbotlaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-advice-col-e7", kind: "mc",
          instr: { en: "Choose the meaning from the text.", ru: "Выберите значение по тексту.", uz: "Matndan ma’nosini tanlang." },
          prompt: "\"…so economics might be useful after all.\" Here, after all means…",
          options: ["although Kamola didn't expect it", "after she finishes university", "after all the other subjects"], answer: 0,
          hint: { en: "Kamola thinks economics is useless for her. Dilya suggests something different.", ru: "Камола считает экономику бесполезной для себя. Диля предполагает иное.", uz: "Kamola iqtisodiyotni o‘zi uchun foydasiz deb hisoblaydi. Dilya boshqacha fikrni bildiradi." },
          why: { en: "after all = in the end, despite what she thought before: economics might be useful for a designer.", ru: "after all = всё-таки, вопреки тому, что она думала: экономика может пригодиться дизайнеру.", uz: "after all = baribir, u o‘ylaganiga qaramay: iqtisodiyot dizaynerga foydali bo‘lishi mumkin." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-advice-col-e8", kind: "match",
          instr: { en: "Match each part of Dilya's reply with its purpose.", ru: "Соедините каждую часть ответа Дили с её целью.", uz: "Dilya javobining har bir qismini maqsadi bilan moslang." },
          pairs: [
            { en: "Many students feel the same way, so you are not alone.", m: { en: "showing sympathy", ru: "проявить сочувствие", uz: "hamdardlik bildirish" } },
            { en: "Why don't you talk to your parents calmly?", m: { en: "the main advice", ru: "главный совет", uz: "asosiy maslahat" } },
            { en: "You could also look for a compromise.", m: { en: "another possible solution", ru: "ещё одно возможное решение", uz: "yana bir mumkin yechim" } },
            { en: "Finally, keep building your portfolio.", m: { en: "advice for the future", ru: "совет на будущее", uz: "kelajak uchun maslahat" } },
            { en: "Good luck!", m: { en: "encouragement", ru: "поддержка", uz: "dalda" } },
          ],
          hint: { en: "Remember the structure: sympathy → advice → encouragement.", ru: "Вспомните структуру: сочувствие → советы → поддержка.", uz: "Tuzilishni eslang: hamdardlik → maslahatlar → dalda." },
          why: { en: "A good reply starts with sympathy, gives clear advice (main, alternative, future) and ends with encouragement.", ru: "Хороший ответ начинается с сочувствия, даёт чёткие советы (главный, альтернативный, на будущее) и заканчивается поддержкой.", uz: "Yaxshi javob hamdardlik bilan boshlanadi, aniq maslahatlar beradi (asosiy, muqobil, kelajak uchun) va dalda bilan tugaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-advice-col-e9", kind: "match",
          instr: { en: "Match the words from the texts with their meanings.", ru: "Соедините слова из текстов с их значениями.", uz: "Matnlardagi so‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "courage", m: { en: "being brave enough to do something difficult", ru: "смелость сделать что-то трудное", uz: "qiyin ishni qilishga jur’at" } },
            { en: "disappoint", m: { en: "make someone sad by not doing what they hoped", ru: "огорчить, не оправдав ожиданий", uz: "umidini oqlamay xafa qilmoq" } },
            { en: "compromise", m: { en: "a solution where both sides get something", ru: "решение, при котором обе стороны что-то получают", uz: "ikki tomon ham nimadir oladigan yechim" } },
            { en: "portfolio", m: { en: "a collection of your best work", ru: "собрание ваших лучших работ", uz: "eng yaxshi ishlaringiz to‘plami" } },
            { en: "well-paid", m: { en: "giving a good salary", ru: "с хорошей зарплатой", uz: "yaxshi maoshli" } },
          ],
          hint: { en: "Find each word in the texts and read the sentence around it.", ru: "Найдите каждое слово в текстах и прочитайте предложение вокруг него.", uz: "Har bir so‘zni matnlardan toping va atrofidagi gapni o‘qing." },
          why: { en: "courage = bravery; disappoint = not meet hopes; compromise = middle solution; portfolio = best work; well-paid = good salary.", ru: "courage = смелость; disappoint = не оправдать надежд; compromise = промежуточное решение; portfolio = лучшие работы; well-paid = хорошо оплачиваемый.", uz: "courage = jasorat; disappoint = umidni oqlamaslik; compromise = o‘rtacha yechim; portfolio = eng yaxshi ishlar; well-paid = yaxshi maoshli." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-advice-col-e10", kind: "fill", instr: FILL_VERB,
          prompt: "I wish I ___ (have) the courage to tell my parents how I feel.",
          answer: ["had"],
          tr: { ru: "Жаль, что у меня не хватает смелости сказать родителям, что я чувствую.", uz: "Qani endi ota-onamga nimalarni his qilayotganimni aytishga jur’atim yetsa." },
          hint: { en: "wish + past simple.", ru: "wish + Past Simple.", uz: "wish + Past Simple." },
          why: { en: "A present wish: I wish I had the courage (I don't have it now).", ru: "Желание о настоящем: I wish I had the courage (сейчас смелости нет).", uz: "Hozirgi istak: I wish I had the courage (hozir jur’atim yo‘q)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-advice-col-e11", kind: "fill", instr: FILL_VERB,
          prompt: "If I ___ (leave) university now, I would feel terrible.",
          answer: ["left"],
          tr: { ru: "Если бы я сейчас ушла из университета, мне было бы ужасно.", uz: "Agar hozir universitetni tashlab ketsam, o‘zimni juda yomon his qilardim." },
          hint: { en: "Second conditional: if + past.", ru: "Второе условное: if + прошедшее.", uz: "Ikkinchi tur: if + o‘tgan zamon." },
          why: { en: "An imagined situation: If I left…, I would feel… (leave → left).", ru: "Воображаемая ситуация: If I left…, I would feel… (leave → left).", uz: "Xayoliy vaziyat: If I left…, I would feel… (leave → left)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-advice-col-e12", kind: "fill",
          instr: { en: "Write advice or advise.", ru: "Напишите advice или advise.", uz: "advice yoki advise ni yozing." },
          prompt: "Thank you for your ___. I'll talk to my parents this weekend.",
          answer: ["advice"],
          tr: { ru: "Спасибо за совет. Я поговорю с родителями в эти выходные.", uz: "Maslahating uchun rahmat. Shu dam olish kunlari ota-onam bilan gaplashaman." },
          hint: { en: "After your we need a noun.", ru: "После your нужно существительное.", uz: "your dan keyin ot kerak." },
          why: { en: "advice (with c) is the noun: your advice. advise (with s) is the verb.", ru: "advice (с c) — существительное: your advice. advise (с s) — глагол.", uz: "advice (c bilan) — ot: your advice. advise (s bilan) — fe’l." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-advice-col-e13", kind: "order", instr: ORDER_Q,
          words: ["Why", "don't", "you", "talk", "to", "your", "parents?"],
          tr: { ru: "Почему бы тебе не поговорить с родителями?", uz: "Nega ota-onang bilan gaplashib ko‘rmaysan?" },
          hint: { en: "Why don't you + verb…?", ru: "Why don't you + глагол…?", uz: "Why don't you + fe’l…?" },
          why: { en: "Why don't you + base verb is a friendly way to give advice.", ru: "Why don't you + начальная форма — дружеский способ дать совет.", uz: "Why don't you + asosiy fe’l — maslahat berishning do‘stona usuli." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-advice-col-e14", kind: "fix", instr: FIX,
          sentence: "Have you thought about take an online design course?", at: 4, answer: ["taking"],
          hint: { en: "What form comes after about?", ru: "Какая форма идёт после about?", uz: "About dan keyin qaysi shakl keladi?" },
          why: { en: "Have you thought about + -ing: about taking.", ru: "Have you thought about + -ing: about taking.", uz: "Have you thought about + -ing: about taking." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-advice-col-e15", kind: "fix", instr: FIX,
          sentence: "My teacher gave me a very good advice about my studies.", at: 4, answer: ["some"],
          hint: { en: "advice is uncountable.", ru: "advice — неисчисляемое.", uz: "advice — sanalmaydigan ot." },
          why: { en: "No a with advice: some very good advice (or a very good piece of advice).", ru: "С advice нельзя a: some very good advice (или a very good piece of advice).", uz: "advice bilan a ishlatilmaydi: some very good advice (yoki a very good piece of advice)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-advice-col-e16", kind: "mc", instr: CHOOSE,
          prompt: "Which piece of advice is the STRONGEST?",
          options: ["You'd better talk to them today.", "You could talk to them.", "Have you thought about talking to them?", "It might be a good idea to talk to them."], answer: 0,
          hint: { en: "One of them sounds almost like a warning.", ru: "Одна из фраз звучит почти как предупреждение.", uz: "Ulardan biri deyarli ogohlantirishdek eshitiladi." },
          why: { en: "You'd better is very strong (if you don't, there may be a problem). The others are soft suggestions.", ru: "You'd better — очень сильный совет (если не сделаешь, может быть проблема). Остальные — мягкие предложения.", uz: "You'd better — juda kuchli maslahat (qilmasang, muammo bo‘lishi mumkin). Qolganlari — yumshoq takliflar." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-advice-col-e17", kind: "listen", instr: LISTEN,
          say: "Finally, keep building your portfolio. If you had a strong portfolio, it would be much easier to find design work in the future, whatever your degree.",
          prompt: "According to Dilya, what would help Kamola find design work?",
          options: ["A strong portfolio.", "A degree in design.", "Leaving university now."], answer: 0,
          wrong: {
            1: { en: "whatever your degree = the degree is not the most important thing.", ru: "whatever your degree = диплом здесь не главное.", uz: "whatever your degree = diplom bu yerda asosiy narsa emas." },
          },
          hint: { en: "Listen for If you had…", ru: "Слушайте If you had…", uz: "If you had… ga quloq soling." },
          why: { en: "The text says: If you had a strong portfolio, it would be much easier to find design work.", ru: "В тексте: If you had a strong portfolio, it would be much easier to find design work.", uz: "Matnda shunday deyilgan: If you had a strong portfolio, it would be much easier to find design work." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-advice-col-e18", kind: "dict", instr: DICT,
          say: "If I were you, I wouldn't leave university tomorrow.",
          answer: ["If I were you, I wouldn't leave university tomorrow.", "If I were you, I would not leave university tomorrow."],
          hint: { en: "Nine words. Comma after you.", ru: "Девять слов. Запятая после you.", uz: "To‘qqizta so‘z. you dan keyin vergul." },
          why: { en: "If I were you, I wouldn't + verb: friendly negative advice.", ru: "If I were you, I wouldn't + глагол: дружеский совет «не делать».", uz: "If I were you, I wouldn't + fe’l: «qilma» degan do‘stona maslahat." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat these advice phrases. Use a warm, friendly voice, as if you were talking to a friend with a problem.",
          ru: "Послушайте и повторите фразы-советы. Говорите тепло и дружелюбно, как будто разговариваете с другом, у которого проблема.",
          uz: "Maslahat iboralarini tinglang va takrorlang. Xuddi muammosi bor do‘stingiz bilan gaplashayotgandek iliq va samimiy ovozda gapiring.",
        },
        lines: [
          { voice: "f", text: "Thank you for your honest letter. You are not alone.", tr: { ru: "Спасибо за твоё честное письмо. Ты не одна.", uz: "Samimiy xating uchun rahmat. Sen yolg‘iz emassan." } },
          { voice: "f2", text: "If I were you, I wouldn't make any quick decisions.", tr: { ru: "На твоём месте я бы не принимала поспешных решений.", uz: "Sening o‘rningda bo‘lsam, shoshilinch qaror qabul qilmasdim." } },
          { voice: "m", text: "Why don't you talk to your parents calmly?", tr: { ru: "Почему бы тебе спокойно не поговорить с родителями?", uz: "Nega ota-onang bilan xotirjam gaplashib ko‘rmaysan?" } },
          { voice: "m2", text: "Have you thought about taking an online course?", tr: { ru: "Ты не думал пройти онлайн-курс?", uz: "Onlayn kursda o‘qishni o‘ylab ko‘rganmisan?" } },
          { voice: "f", text: "It might be a good idea to look for a compromise.", tr: { ru: "Возможно, стоит поискать компромисс.", uz: "Murosa yo‘lini izlash yaxshi fikr bo‘lishi mumkin." } },
        ],
      },
      {
        t: "write", min: 120,
        prompt: {
          en: "You are the columnist. Reply to this letter: \"Dear Dilya, I've just moved to a new city for work. I don't know anyone here, and I spend every evening alone in my flat. I wish I had some friends, but I'm quite shy. What should I do? Timur, Samarkand.\" Start with sympathy, give at least three pieces of advice with different phrases, give reasons, and end with encouragement.",
          ru: "Вы — автор колонки. Ответьте на это письмо: «Дорогая Диля, я недавно переехал в новый город по работе. Я никого здесь не знаю и каждый вечер провожу один в квартире. Хотел бы я иметь друзей, но я довольно застенчивый. Что мне делать? Тимур, Самарканд». Начните с сочувствия, дайте не меньше трёх советов разными фразами, объясните причины и закончите поддержкой.",
          uz: "Siz rukn muallifisiz. Bu xatga javob yozing: «Hurmatli Dilya, men yaqinda ish uchun yangi shaharga ko‘chib keldim. Bu yerda hech kimni tanimayman va har oqshomni kvartiramda yolg‘iz o‘tkazaman. Qani endi do‘stlarim bo‘lsa, lekin men ancha uyatchanman. Nima qilsam bo‘ladi? Temur, Samarqand». Hamdardlik bilan boshlang, turli iboralar bilan kamida uchta maslahat bering, sabablarini keltiring va dalda bilan tugating.",
        },
        tips: [
          { en: "Use different advice phrases: If I were you, I'd…, Why don't you…?, You could…, Have you thought about + -ing?", ru: "Используйте разные фразы-советы: If I were you, I'd…, Why don't you…?, You could…, Have you thought about + -ing?", uz: "Turli maslahat iboralarini ishlating: If I were you, I'd…, Why don't you…?, You could…, Have you thought about + -ing?" },
          { en: "Organise your advice: First of all… · You could also… · Finally…", ru: "Упорядочьте советы: First of all… · You could also… · Finally…", uz: "Maslahatlarni tartibga soling: First of all… · You could also… · Finally…" },
          { en: "Add a second-conditional reason: If you joined a club, you would meet people who like the same things.", ru: "Добавьте причину во втором условном: If you joined a club, you would meet people who like the same things.", uz: "Ikkinchi tur shart gap bilan sabab qo‘shing: If you joined a club, you would meet people who like the same things." },
        ],
        model: "Dear Timur,\nThank you for your letter. Moving to a new city is exciting, but it can also be lonely, so your feelings are completely normal.\nFirst of all, why don't you talk to your colleagues? You could invite one or two of them for lunch or a cup of tea after work. Shy people often find it easier to talk to one person than to a big group.\nHave you thought about joining a club or a class? If you joined a football team or a language course, you would meet people who like the same things as you, and you would have something to talk about.\nFinally, if I were you, I wouldn't stay at home every evening. Even a walk in the park or a visit to a café can help.\nGood luck. I'm sure you'll find friends soon!\nDilya",
        modelTr: {
          ru: "Дорогой Тимур!\nСпасибо за письмо. Переезд в новый город — это интересно, но может быть и одиноко, так что твои чувства совершенно нормальны.\nПрежде всего, почему бы тебе не поговорить с коллегами? Ты мог бы пригласить одного-двух из них на обед или на чай после работы. Застенчивым людям часто легче разговаривать с одним человеком, чем с большой компанией.\nТы не думал вступить в клуб или записаться на занятия? Если бы ты пошёл в футбольную команду или на языковые курсы, ты бы познакомился с людьми, которым нравится то же, что и тебе, и вам было бы о чём поговорить.\nИ наконец, на твоём месте я бы не сидела дома каждый вечер. Даже прогулка в парке или поход в кафе может помочь.\nУдачи. Я уверена, что скоро ты найдёшь друзей!\nДиля",
          uz: "Hurmatli Temur!\nXating uchun rahmat. Yangi shaharga ko‘chish qiziqarli, lekin yolg‘izlik ham keltirishi mumkin, shuning uchun his-tuyg‘ularing mutlaqo normal.\nAvvalo, nega hamkasblaring bilan gaplashib ko‘rmaysan? Ulardan bir-ikkitasini tushlikka yoki ishdan keyin choyga taklif qilishing mumkin. Uyatchan odamlarga katta guruhdan ko‘ra bitta odam bilan gaplashish ko‘pincha osonroq bo‘ladi.\nBiror klub yoki mashg‘ulotga qo‘shilishni o‘ylab ko‘rganmisan? Futbol jamoasiga yoki til kursiga qo‘shilsang, sen bilan bir xil narsalarni yoqtiradigan odamlar bilan tanishar va gaplashadigan mavzuyingiz bo‘lardi.\nVa nihoyat, sening o‘rningda bo‘lsam, har oqshom uyda o‘tirmasdim. Hatto bog‘da sayr qilish yoki qahvaxonaga borish ham yordam berishi mumkin.\nOmad. Ishonamanki, tez orada do‘stlar topasan!\nDilya",
        },
      },
    ],
    quiz: [
      {
        id: "b1-advice-col-q1", kind: "mc",
        instr: { en: "Choose the correct answer about the texts.", ru: "Выберите правильный ответ по текстам.", uz: "Matnlar bo‘yicha to‘g‘ri javobni tanlang." },
        prompt: "What is Kamola's main problem?",
        options: ["She studies a subject she doesn't enjoy and is afraid to tell her parents.", "She has no money to pay for university.", "Her design work isn't good enough to sell."], answer: 0,
        hint: { en: "Think about the whole letter, not one detail.", ru: "Подумайте о письме в целом, а не об одной детали.", uz: "Bitta tafsilot emas, butun xat haqida o‘ylang." },
        why: { en: "She finds economics boring, loves design, and wishes she had the courage to tell her parents.", ru: "Ей скучна экономика, она любит дизайн и жалеет, что ей не хватает смелости сказать родителям.", uz: "Unga iqtisodiyot zerikarli, u dizaynni yaxshi ko‘radi va ota-onasiga aytishga jur’ati yetmaydi." },
      },
      {
        id: "b1-advice-col-q2", kind: "mc",
        instr: { en: "Read between the lines. Choose the best answer.", ru: "Читайте между строк. Выберите лучший ответ.", uz: "Satrlar orasini o‘qing. Eng yaxshi javobni tanlang." },
        prompt: "What does Dilya think about Kamola's parents?",
        options: ["They probably want the best for her and might understand.", "They are wrong and Kamola should ignore them.", "They will never accept design as a job."], answer: 0,
        hint: { en: "Find They might be more understanding…", ru: "Найдите They might be more understanding…", uz: "They might be more understanding… ni toping." },
        why: { en: "The text says: Most parents simply want their children to be safe and happy… They might be more understanding than you think.", ru: "В тексте: Most parents simply want their children to be safe and happy… They might be more understanding than you think.", uz: "Matnda shunday deyilgan: Most parents simply want their children to be safe and happy… They might be more understanding than you think." },
      },
      {
        id: "b1-advice-col-q3", kind: "fill",
        instr: { en: "Write advice or advise.", ru: "Напишите advice или advise.", uz: "advice yoki advise ni yozing." },
        prompt: "I'd ___ you to wait until the end of the year.",
        answer: ["advise"],
        tr: { ru: "Я бы посоветовал тебе подождать до конца года.", uz: "Senga yil oxirigacha kutishni maslahat berardim." },
        hint: { en: "After I'd we need a verb.", ru: "После I'd нужен глагол.", uz: "I'd dan keyin fe’l kerak." },
        why: { en: "advise (with s) is the verb: I'd advise you to…", ru: "advise (с s) — глагол: I'd advise you to…", uz: "advise (s bilan) — fe’l: I'd advise you to…" },
      },
      {
        id: "b1-advice-col-q4", kind: "fix", instr: FIX,
        sentence: "Why don't you showing your parents your posters?", at: 3, answer: ["show"],
        hint: { en: "Why don't you + ?", ru: "Why don't you + ?", uz: "Why don't you + ?" },
        why: { en: "Why don't you + base verb: Why don't you show…?", ru: "Why don't you + начальная форма: Why don't you show…?", uz: "Why don't you + asosiy fe’l: Why don't you show…?" },
      },
      {
        id: "b1-advice-col-q5", kind: "multi", instr: CHOOSE_ALL,
        prompt: "Which sentences give advice correctly?",
        options: ["If I were you, I'd join a club.", "You could try talking to your boss.", "Why don't you to call her?", "Have you thought about moving?", "You should to rest more."],
        answer: [0, 1, 3],
        hint: { en: "Check the verb form after each phrase.", ru: "Проверьте форму глагола после каждой фразы.", uz: "Har bir iboradan keyingi fe’l shaklini tekshiring." },
        why: { en: "1, 2 and 4 are correct. 3 and 5 need the base verb without to: Why don't you call her? You should rest more.", ru: "Верны 1, 2 и 4. В 3 и 5 нужна начальная форма без to: Why don't you call her? You should rest more.", uz: "1, 2 va 4 to‘g‘ri. 3 va 5 da to siz asosiy fe’l kerak: Why don't you call her? You should rest more." },
      },
    ],
  },
];
