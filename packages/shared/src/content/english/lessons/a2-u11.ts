/* English Academy · unit a2-u11 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a2-films", level: "a2", unit: "a2-u11", title: "Films, music and TV",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to name types of films and TV programmes, talk about actors, plots, series and songs, and use watch, see and look correctly.",
      ru: "Вы сможете называть жанры фильмов и телепрограмм, говорить об актёрах, сюжете, сериалах и песнях и правильно употреблять watch, see и look.",
      uz: "Siz film va teleko‘rsatuv turlarini nomlay olasiz, aktyorlar, syujet, seriallar va qo‘shiqlar haqida gapira olasiz hamda watch, see va look so‘zlarini to‘g‘ri ishlata olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Talking about films, TV and music", ru: "Как говорить о кино, телевидении и музыке", uz: "Kino, televizor va musiqa haqida qanday gapiriladi" },
        body: {
          en: "Types of film: a comedy (funny), a horror film (scary), an action film (fights, car chases), a cartoon (drawn or computer characters), a documentary (real facts, real people). People: the actor plays a character, the director makes the film. A story has a plot (what happens) and an ending (how it finishes). On TV you watch a series with many episodes on a channel. In music, a singer sings a song, a band plays together, the lyrics are the words of a song, and you can hear a band live at a concert. Useful questions: What kind of films do you like? What is it about? Who is in it? Who sings it?",
          ru: "Жанры фильмов: a comedy — комедия (смешно), a horror film — фильм ужасов (страшно), an action film — боевик (драки, погони), a cartoon — мультфильм, a documentary — документальный фильм (реальные факты и люди). Люди: actor (актёр) играет персонажа, director (режиссёр) снимает фильм. У истории есть plot (сюжет — что происходит) и ending (концовка). По телевизору смотрят series (сериал) из многих episodes (серий) на channel (канале). В музыке singer (певец) поёт song (песню), band (группа) играет вместе, lyrics — слова песни, а живую музыку слушают на concert. Полезные вопросы: What kind of films do you like? What is it about? (О чём он?) Who is in it? (Кто в нём играет?) Who sings it?",
          uz: "Film turlari: a comedy — komediya (kulgili), a horror film — qo‘rqinchli film, an action film — jangari film (urush, quvlash), a cartoon — multfilm, a documentary — hujjatli film (haqiqiy faktlar va odamlar). Odamlar: actor (aktyor) qahramon rolini o‘ynaydi, director (rejissyor) filmni suratga oladi. Hikoyaning plot (syujet — nima bo‘ladi) va ending (yakun) qismi bor. Televizorda channel (kanal)da ko‘p episodes (qism)dan iborat series (serial) ko‘riladi. Musiqada singer (xonanda) song (qo‘shiq) aytadi, band (guruh) birga chaladi, lyrics — qo‘shiq so‘zlari, jonli musiqa esa concert da tinglanadi. Foydali savollar: What kind of films do you like? What is it about? (U nima haqida?) Who is in it? (Unda kim o‘ynaydi?) Who sings it?",
        },
        rules: [
          { en: "a film about + topic: It's a documentary about the Silk Road.", ru: "a film about + тема: It's a documentary about the Silk Road. Не «a film of» и не «tells about».", uz: "a film about + mavzu: It's a documentary about the Silk Road. «a film of» emas." },
          { en: "on TV, on channel 4, on the radio · at the cinema, at a concert.", ru: "on TV, on channel 4, on the radio (по ТВ, по радио) · at the cinema, at a concert (в кино, на концерте).", uz: "on TV, on channel 4, on the radio (televizorda, radioda) · at the cinema, at a concert (kinoteatrda, konsertda)." },
          { en: "listen to + music / a song / the radio. Not: listen music.", ru: "listen to + music / a song / the radio. После listen всегда нужен to: не «listen music».", uz: "listen to + music / a song / the radio. listen dan keyin doim to keladi: «listen music» emas." },
          { en: "In British English a film, in American English a movie. Both are correct.", ru: "В британском английском — a film, в американском — a movie. Оба слова правильные.", uz: "Britaniya ingliz tilida — a film, Amerika ingliz tilida — a movie. Ikkalasi ham to‘g‘ri." },
        ],
        pattern: "What kind of films do you like? · It's a + type + about + topic",
      },
      {
        t: "explain",
        head: { en: "watch, see or look?", ru: "watch, see или look?", uz: "watch, see yoki look?" },
        body: {
          en: "In Russian all three are often «смотреть», and in Uzbek «ko‘rmoq / qaramoq», so learners mix them up. watch = look at something that moves or changes, for some time: watch TV, watch a film, watch a football match. see = notice with your eyes, without trying (I can see the stage), and also go to see a film, a concert or a play (We saw a great film at the cinema). look at = turn your eyes to something, usually something that doesn't move: look at a photo, look at the poster. Strategy: if it moves and you follow it for some time → watch; if it is a photo or a picture → look at; if you just notice it, or it is a trip to the cinema → see.",
          ru: "По-русски все три слова часто переводятся как «смотреть», поэтому их путают. watch — смотреть на то, что движется или меняется, какое-то время: watch TV, watch a film, watch a football match. see — видеть глазами, без усилия (I can see the stage — мне видно сцену), а также сходить на фильм, концерт или спектакль (We saw a great film at the cinema). look at — посмотреть, перевести взгляд на что-то, обычно неподвижное: look at a photo, look at the poster. Стратегия: движется и вы следите какое-то время → watch; фото или картинка → look at; просто заметили, или это поход в кино → see.",
          uz: "O‘zbek tilida bu uchala so‘z ko‘pincha «ko‘rmoq / qaramoq» deb tarjima qilinadi, shuning uchun ular aralashtiriladi. watch — harakatlanayotgan yoki o‘zgarayotgan narsani bir muddat tomosha qilmoq: watch TV, watch a film, watch a football match. see — ko‘z bilan ko‘rmoq, harakat qilmasdan (I can see the stage — sahna ko‘rinyapti), shuningdek kinoga, konsertga yoki spektaklga borib ko‘rmoq (We saw a great film at the cinema). look at — biror narsaga qaramoq, odatda harakatsiz narsaga: look at a photo, look at the poster. Strategiya: harakatlanadi va siz bir muddat kuzatasiz → watch; surat yoki rasm → look at; shunchaki ko‘rib qoldingiz yoki kinoga bordingiz → see.",
        },
        rules: [
          { en: "watch + TV / a film / a match / a series: I watch the news every evening.", ru: "watch + TV / a film / a match / a series: I watch the news every evening.", uz: "watch + TV / a film / a match / a series: I watch the news every evening." },
          { en: "see + a film at the cinema / a concert / a person: Did you see the new film? I saw Madina there.", ru: "see + фильм в кинотеатре / концерт / человека: Did you see the new film? I saw Madina there (я видел там Мадину).", uz: "see + kinoteatrdagi film / konsert / odam: Did you see the new film? I saw Madina there (u yerda Madinani ko‘rdim)." },
          { en: "look at + photo / picture / poster: Look at this photo! — look always needs at before the thing.", ru: "look at + фото / картинка / афиша: Look at this photo! — перед предметом после look всегда нужен at.", uz: "look at + surat / rasm / afisha: Look at this photo! — look dan keyin narsa oldidan doim at keladi." },
          { en: "Not: I look TV. Not: I watched at the screen. Say: I watch TV. I looked at the screen.", ru: "Нельзя: «I look TV», «I watched at the screen». Правильно: I watch TV. I looked at the screen.", uz: "Mumkin emas: «I look TV», «I watched at the screen». To‘g‘ri: I watch TV. I looked at the screen." },
        ],
        pattern: "watch TV / a film · see a film at the cinema · look at a photo",
      },
      {
        t: "examples",
        items: [
          { en: "What kind of films do you like? — I love comedies.", tr: { ru: "Какие фильмы тебе нравятся? — Я обожаю комедии.", uz: "Qanday filmlarni yoqtirasan? — Men komediyalarni juda yaxshi ko‘raman." }, hl: "What kind of films" },
          { en: "My little brother watches cartoons every morning.", tr: { ru: "Мой младший брат каждое утро смотрит мультфильмы.", uz: "Ukam har kuni ertalab multfilm ko‘radi." }, hl: "watches cartoons" },
          { en: "It's a documentary about the old cities of the Silk Road.", tr: { ru: "Это документальный фильм о древних городах Шёлкового пути.", uz: "Bu Buyuk Ipak yo‘lining qadimiy shaharlari haqidagi hujjatli film." }, hl: "a documentary about" },
          {
            en: "I can't watch horror films at night. I can't sleep after them!", tr: { ru: "Я не могу смотреть фильмы ужасов ночью. Потом не могу уснуть!", uz: "Kechasi qo‘rqinchli film ko‘ra olmayman. Keyin uxlay olmayman!" }, hl: "horror films",
            note: { en: "We say a horror film, not «a film of horror».", ru: "Говорят a horror film (фильм ужасов), а не «a film of horror».", uz: "a horror film deyiladi, «a film of horror» emas." },
          },
          { en: "Who is the director of this film?", tr: { ru: "Кто режиссёр этого фильма?", uz: "Bu filmning rejissyori kim?" }, hl: "director" },
          { en: "The plot is simple, but the ending is a big surprise.", tr: { ru: "Сюжет простой, но концовка — большой сюрприз.", uz: "Syujeti oddiy, lekin yakuni katta kutilmagan voqea." }, hl: "the ending" },
          {
            en: "There's a new episode of my favourite series tonight.", tr: { ru: "Сегодня вечером новая серия моего любимого сериала.", uz: "Bugun kechqurun sevimli serialimning yangi qismi bor." }, hl: "episode",
            note: { en: "series is the same in the singular and plural: one series, two series. A Russian «сериал» is a series, not a serial.", ru: "series одинаково в единственном и множественном числе: one series, two series. «Сериал» по-английски — series.", uz: "series birlikda ham, ko‘plikda ham bir xil: one series, two series. «Serial» inglizcha — series." },
          },
          { en: "Which channel is the football on?", tr: { ru: "По какому каналу футбол?", uz: "Futbol qaysi kanalda?" }, hl: "channel" },
          { en: "I know the lyrics of this song by heart.", tr: { ru: "Я знаю слова этой песни наизусть.", uz: "Bu qo‘shiqning so‘zlarini yoddan bilaman." }, hl: "lyrics" },
          { en: "We saw my favourite band at a concert in Tashkent.", tr: { ru: "Мы видели мою любимую группу на концерте в Ташкенте.", uz: "Biz sevimli guruhimni Toshkentdagi konsertda ko‘rdik." }, hl: "saw" },
          {
            en: "Look at this poster! The singer is from Samarkand.", tr: { ru: "Посмотри на эту афишу! Певица из Самарканда.", uz: "Bu afishaga qara! Xonanda Samarqanddan." }, hl: "Look at",
            note: { en: "A poster doesn't move, so we look at it.", ru: "Афиша не движется, поэтому на неё look at.", uz: "Afisha harakatlanmaydi, shuning uchun unga look at qilinadi." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "comedy", ipa: "/ˈkɒm.ə.di/", pos: "noun", def: { en: "a funny film or programme that makes you laugh", ru: "смешной фильм или передача", uz: "kuldiradigan film yoki ko‘rsatuv" }, tr: { ru: "комедия", uz: "komediya" }, ex: "We watched a comedy and laughed all evening.", exTr: { ru: "Мы посмотрели комедию и смеялись весь вечер.", uz: "Biz komediya ko‘rib, butun kechqurun kuldik." } },
          { w: "horror film", ipa: "/ˈhɒr.ə ˌfɪlm/", pos: "noun", def: { en: "a film that tries to make you afraid", ru: "фильм, который старается напугать", uz: "odamni qo‘rqitishga harakat qiladigan film" }, tr: { ru: "фильм ужасов", uz: "qo‘rqinchli film" }, ex: "My sister never watches horror films.", exTr: { ru: "Моя сестра никогда не смотрит фильмы ужасов.", uz: "Opam hech qachon qo‘rqinchli film ko‘rmaydi." } },
          { w: "action film", ipa: "/ˈæk.ʃən ˌfɪlm/", pos: "noun", def: { en: "an exciting film with fights, chases and danger", ru: "захватывающий фильм с драками, погонями и опасностями", uz: "jang, quvlash va xavfli voqealarga boy qiziqarli film" }, tr: { ru: "боевик", uz: "jangari film" }, ex: "Timur loves action films with fast cars.", exTr: { ru: "Тимур обожает боевики с быстрыми машинами.", uz: "Timur tez mashinalar bor jangari filmlarni yaxshi ko‘radi." } },
          { w: "cartoon", ipa: "/kɑːˈtuːn/", pos: "noun", def: { en: "a film with drawn or computer characters, not real actors", ru: "фильм с нарисованными или компьютерными героями", uz: "chizilgan yoki kompyuterda yaratilgan qahramonli film" }, tr: { ru: "мультфильм", uz: "multfilm" }, ex: "Children and adults both like this cartoon.", exTr: { ru: "Этот мультфильм нравится и детям, и взрослым.", uz: "Bu multfilm bolalarga ham, kattalarga ham yoqadi." } },
          { w: "documentary", ipa: "/ˌdɒk.jəˈmen.tər.i/", pos: "noun", def: { en: "a film about real facts, real people or nature", ru: "фильм о реальных фактах, людях или природе", uz: "haqiqiy faktlar, odamlar yoki tabiat haqidagi film" }, tr: { ru: "документальный фильм", uz: "hujjatli film" }, ex: "I watched a documentary about whales.", exTr: { ru: "Я посмотрел документальный фильм о китах.", uz: "Kitlar haqida hujjatli film ko‘rdim." } },
          { w: "actor", ipa: "/ˈæk.tə/", pos: "noun", def: { en: "a person who plays a character in a film or play", ru: "человек, который играет роль в фильме или спектакле", uz: "film yoki spektaklda rol o‘ynaydigan odam" }, tr: { ru: "актёр", uz: "aktyor" }, ex: "Who is your favourite actor?", exTr: { ru: "Кто твой любимый актёр?", uz: "Sevimli aktyoring kim?" } },
          { w: "director", ipa: "/daɪˈrek.tə/", pos: "noun", def: { en: "the person who makes a film and tells the actors what to do", ru: "человек, который снимает фильм и руководит актёрами (режиссёр)", uz: "filmni suratga oladigan va aktyorlarga yo‘l-yo‘riq beradigan odam" }, tr: { ru: "режиссёр", uz: "rejissyor" }, ex: "The director is only twenty-five years old.", exTr: { ru: "Режиссёру всего двадцать пять лет.", uz: "Rejissyor atigi yigirma besh yoshda." } },
          { w: "plot", ipa: "/plɒt/", pos: "noun", def: { en: "the story of a film or book: what happens", ru: "история фильма или книги: что происходит", uz: "film yoki kitob voqealari: nima sodir bo‘ladi" }, tr: { ru: "сюжет", uz: "syujet" }, ex: "The plot is a bit difficult to follow.", exTr: { ru: "За сюжетом немного трудно следить.", uz: "Syujetni kuzatib borish biroz qiyin." } },
          { w: "ending", ipa: "/ˈen.dɪŋ/", pos: "noun", def: { en: "the last part of a story", ru: "последняя часть истории", uz: "hikoyaning oxirgi qismi" }, tr: { ru: "концовка", uz: "yakun, oxiri" }, ex: "I love films with a happy ending.", exTr: { ru: "Я люблю фильмы со счастливым концом.", uz: "Baxtli yakunli filmlarni yaxshi ko‘raman." } },
          { w: "series", ipa: "/ˈsɪə.riːz/", pos: "noun", def: { en: "a TV or online show with the same characters in many parts", ru: "телешоу или онлайн-шоу с одними героями из многих частей (сериал)", uz: "bir xil qahramonlar ishtirok etadigan ko‘p qismli teleko‘rsatuv (serial)" }, tr: { ru: "сериал", uz: "serial" }, ex: "This Turkish series is very popular in Uzbekistan.", exTr: { ru: "Этот турецкий сериал очень популярен в Узбекистане.", uz: "Bu turk seriali O‘zbekistonda juda mashhur." } },
          { w: "episode", ipa: "/ˈep.ɪ.səʊd/", pos: "noun", def: { en: "one part of a series", ru: "одна часть сериала (серия)", uz: "serialning bitta qismi" }, tr: { ru: "серия, эпизод", uz: "qism" }, ex: "I watched three episodes last night.", exTr: { ru: "Вчера вечером я посмотрел три серии.", uz: "Kecha kechqurun uchta qism ko‘rdim." } },
          { w: "channel", ipa: "/ˈtʃæn.əl/", pos: "noun", def: { en: "a TV station, or a group of videos online", ru: "телеканал или канал в интернете", uz: "telekanal yoki internetdagi kanal" }, tr: { ru: "канал", uz: "kanal" }, ex: "The match is on channel two.", exTr: { ru: "Матч идёт по второму каналу.", uz: "O‘yin ikkinchi kanalda." } },
          { w: "band", ipa: "/bænd/", pos: "noun", def: { en: "a group of people who play music together", ru: "группа людей, которые вместе играют музыку", uz: "birga musiqa chaladigan odamlar guruhi" }, tr: { ru: "музыкальная группа", uz: "musiqa guruhi" }, ex: "Aziz plays the guitar in a band.", exTr: { ru: "Азиз играет на гитаре в группе.", uz: "Aziz guruhda gitara chaladi." } },
          { w: "lyrics", ipa: "/ˈlɪr.ɪks/", pos: "noun", def: { en: "the words of a song (always plural)", ru: "слова песни (всегда во множественном числе)", uz: "qo‘shiq so‘zlari (doim ko‘plikda)" }, tr: { ru: "слова песни", uz: "qo‘shiq matni" }, ex: "The lyrics of this song are very sad.", exTr: { ru: "Слова этой песни очень грустные.", uz: "Bu qo‘shiqning so‘zlari juda g‘amgin." } },
          { w: "concert", ipa: "/ˈkɒn.sət/", pos: "noun", def: { en: "a live music show", ru: "живое музыкальное выступление", uz: "jonli musiqa chiqishi" }, tr: { ru: "концерт", uz: "konsert" }, ex: "The concert starts at seven o'clock.", exTr: { ru: "Концерт начинается в семь часов.", uz: "Konsert soat yettida boshlanadi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "Timur, what shall we watch tonight? A film or an episode of our series?", tr: { ru: "Тимур, что посмотрим сегодня вечером? Фильм или серию нашего сериала?", uz: "Timur, bugun kechqurun nima ko‘ramiz? Filmmi yoki serialimizning bir qismimi?" } },
          { who: "Timur", voice: "m", text: "A film. There's a new action film on channel five at nine.", tr: { ru: "Фильм. В девять по пятому каналу новый боевик.", uz: "Film. Soat to‘qqizda beshinchi kanalda yangi jangari film bor." } },
          { who: "Madina", voice: "f", text: "Oh no, not another action film! What about a comedy?", tr: { ru: "О нет, только не очередной боевик! Может, комедию?", uz: "Yo‘q, yana jangari film emas! Komediya-chi?" } },
          { who: "Timur", voice: "m", text: "OK. Look at this list. What's this one about?", tr: { ru: "Ладно. Посмотри на этот список. А этот о чём?", uz: "Mayli. Mana bu ro‘yxatga qara. Bu nima haqida?" } },
          { who: "Madina", voice: "f", text: "It's about a family who travel from Bukhara to London. The director is from Tashkent.", tr: { ru: "О семье, которая едет из Бухары в Лондон. Режиссёр из Ташкента.", uz: "Buxorodan Londonga sayohat qiladigan oila haqida. Rejissyori Toshkentdan." } },
          { who: "Timur", voice: "m", text: "Who's in it?", tr: { ru: "Кто в нём играет?", uz: "Unda kim o‘ynaydi?" } },
          { who: "Madina", voice: "f", text: "Lots of good actors. And the music is by my favourite band!", tr: { ru: "Много хороших актёров. А музыка — моей любимой группы!", uz: "Ko‘p yaxshi aktyorlar. Musiqasi esa sevimli guruhimniki!" } },
          { who: "Timur", voice: "m", text: "The band you saw at the concert last month?", tr: { ru: "Та группа, которую ты видела на концерте в прошлом месяце?", uz: "O‘tgan oy konsertda ko‘rgan guruhingmi?" } },
          { who: "Madina", voice: "f", text: "Yes! I know all the lyrics of their songs. So, the comedy?", tr: { ru: "Да! Я знаю слова всех их песен. Ну что, комедию?", uz: "Ha! Ularning barcha qo‘shiqlari so‘zlarini bilaman. Xo‘sh, komediyami?" } },
          { who: "Timur", voice: "m", text: "Fine. But I'm watching the football tomorrow!", tr: { ru: "Хорошо. Но завтра я смотрю футбол!", uz: "Mayli. Lekin ertaga men futbol ko‘raman!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I look TV every evening.", right: "I watch TV every evening.",
            why: { en: "TV moves and you follow it for some time, so we use watch. look needs at and is for things that don't move.", ru: "Телевизор «движется», и вы смотрите его какое-то время, поэтому watch. look требует at и обычно про неподвижное.", uz: "Televizordagi tasvir harakatlanadi va siz uni bir muddat kuzatasiz, shuning uchun watch. look esa at bilan va asosan harakatsiz narsalarga ishlatiladi." },
          },
          {
            wrong: "Look this photo!", right: "Look at this photo!",
            why: { en: "look + thing always needs at: look at a photo, look at me.", ru: "look + предмет всегда с at: look at a photo, look at me.", uz: "look + narsa doim at bilan: look at a photo, look at me." },
          },
          {
            wrong: "I often listen music in the car.", right: "I often listen to music in the car.",
            why: { en: "In Russian «слушать музыку» has no preposition, but English needs listen to.", ru: "В русском «слушать музыку» без предлога, а в английском обязательно listen to.", uz: "O‘zbek tilida «musiqa tinglamoq» predlogsiz, ingliz tilida esa albatta listen to." },
          },
          {
            wrong: "The film tells about a young singer.", right: "The film is about a young singer.",
            why: { en: "«Фильм рассказывает о…» = The film is about… The verb tell needs a person or a story after it: tell me, tell a story.", ru: "«Фильм рассказывает о…» по-английски The film is about… После tell нужен человек или история: tell me, tell a story.", uz: "«Film … haqida hikoya qiladi» inglizcha The film is about… tell dan keyin odam yoki hikoya keladi: tell me, tell a story." },
          },
          {
            wrong: "Yesterday I watched a multfilm.", right: "Yesterday I watched a cartoon.",
            why: { en: "«мультфильм / multfilm» is cartoon (or animated film) in English.", ru: "«Мультфильм» по-английски — cartoon (или animated film).", uz: "«Multfilm» inglizcha cartoon (yoki animated film)." },
          },
          {
            wrong: "I like this song. The lyric is beautiful.", right: "I like this song. The lyrics are beautiful.",
            why: { en: "We use lyrics (plural) for the words of a song, so the verb is are.", ru: "Слова песни — lyrics (множественное число), поэтому глагол are.", uz: "Qo‘shiq so‘zlari — lyrics (ko‘plik), shuning uchun fe’l are." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-films-e1", kind: "match",
          instr: { en: "Match the types of film with their descriptions.", ru: "Соедините жанры фильмов с описаниями.", uz: "Film turlarini ularning tavsifi bilan moslang." },
          pairs: [
            { en: "comedy", m: { en: "a funny film", ru: "смешной фильм", uz: "kulgili film" } },
            { en: "horror film", m: { en: "a scary film", ru: "страшный фильм", uz: "qo‘rqinchli film" } },
            { en: "cartoon", m: { en: "a film with drawn characters", ru: "фильм с нарисованными героями", uz: "chizilgan qahramonli film" } },
            { en: "documentary", m: { en: "a film about real facts", ru: "фильм о реальных фактах", uz: "haqiqiy faktlar haqidagi film" } },
            { en: "action film", m: { en: "a film with fights and chases", ru: "фильм с драками и погонями", uz: "jang va quvlashlar bor film" } },
          ],
          hint: { en: "Think: funny, scary, drawn, real, fast.", ru: "Подумайте: смешно, страшно, нарисовано, реально, быстро.", uz: "O‘ylang: kulgili, qo‘rqinchli, chizilgan, haqiqiy, tez." },
          why: { en: "comedy = laugh, horror = fear, cartoon = drawn, documentary = real life, action = fights.", ru: "comedy — смех, horror — страх, cartoon — рисунок, documentary — реальная жизнь, action — драки.", uz: "comedy — kulgi, horror — qo‘rquv, cartoon — rasm, documentary — haqiqiy hayot, action — janglar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-films-e2", kind: "match",
          instr: { en: "Match the words with their meanings.", ru: "Соедините слова с их значениями.", uz: "So‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "director", m: { en: "the person who makes the film", ru: "человек, который снимает фильм", uz: "filmni suratga oladigan odam" } },
            { en: "lyrics", m: { en: "the words of a song", ru: "слова песни", uz: "qo‘shiq so‘zlari" } },
            { en: "episode", m: { en: "one part of a series", ru: "одна серия сериала", uz: "serialning bitta qismi" } },
            { en: "channel", m: { en: "a TV station", ru: "телеканал", uz: "telekanal" } },
            { en: "band", m: { en: "a group of musicians", ru: "группа музыкантов", uz: "musiqachilar guruhi" } },
            { en: "plot", m: { en: "what happens in the story", ru: "что происходит в истории", uz: "hikoyada nima sodir bo‘lishi" } },
          ],
          hint: { en: "Two words are about music, two about TV, two about films.", ru: "Два слова — о музыке, два — о ТВ, два — о кино.", uz: "Ikki so‘z musiqa, ikkitasi televizor, ikkitasi kino haqida." },
          why: { en: "director, plot → films; episode, channel → TV; lyrics, band → music.", ru: "director, plot — кино; episode, channel — ТВ; lyrics, band — музыка.", uz: "director, plot — kino; episode, channel — televizor; lyrics, band — musiqa." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-films-e3", kind: "mc", instr: CHOOSE,
          prompt: "A film about the life of snow leopards in the mountains is a ___.",
          options: ["comedy", "documentary", "cartoon", "horror film"], answer: 1,
          wrong: {
            2: { en: "A cartoon has drawn characters. This film shows real animals.", ru: "В мультфильме нарисованные герои, а здесь настоящие животные.", uz: "Multfilmda chizilgan qahramonlar bo‘ladi, bu yerda esa haqiqiy hayvonlar." },
          },
          hint: { en: "Real animals, real facts.", ru: "Настоящие животные, реальные факты.", uz: "Haqiqiy hayvonlar, haqiqiy faktlar." },
          why: { en: "A documentary shows real life and facts.", ru: "Документальный фильм показывает реальную жизнь и факты.", uz: "Hujjatli film haqiqiy hayot va faktlarni ko‘rsatadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-films-e4", kind: "mc", instr: CHOOSE,
          prompt: "I didn't like the ___ of the film. Everybody died in the last ten minutes!",
          options: ["ending", "channel", "actor", "lyrics"], answer: 0,
          hint: { en: "The last ten minutes = the last part.", ru: "Последние десять минут — это последняя часть.", uz: "Oxirgi o‘n daqiqa — oxirgi qism." },
          why: { en: "The ending is the last part of a story.", ru: "Ending — последняя часть истории.", uz: "Ending — hikoyaning oxirgi qismi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-films-e5", kind: "fill",
          instr: { en: "Write the missing word (watch, see or look).", ru: "Впишите пропущенное слово (watch, see или look).", uz: "Tushirib qoldirilgan so‘zni yozing (watch, see yoki look)." },
          prompt: "Shh! I'm ___ the news.",
          answer: ["watching"],
          tr: { ru: "Тише! Я смотрю новости.", uz: "Jim! Men yangiliklarni ko‘ryapman." },
          hint: { en: "The news is on TV and it moves.", ru: "Новости идут по телевизору, картинка движется.", uz: "Yangiliklar televizorda, tasvir harakatlanadi." },
          why: { en: "We watch TV programmes: I'm watching the news.", ru: "Телепередачи watch: I'm watching the news.", uz: "Teleko‘rsatuvlar watch qilinadi: I'm watching the news." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-films-e6", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Look ___ this photo of the band. That's me next to the singer!",
          answer: ["at"],
          tr: { ru: "Посмотри на это фото группы. Это я рядом с певцом!", uz: "Guruhning mana bu suratiga qara. Xonandaning yonidagi menman!" },
          hint: { en: "look + ? + thing", ru: "look + ? + предмет", uz: "look + ? + narsa" },
          why: { en: "look at + photo: look always needs at before the thing.", ru: "look at + фото: перед предметом нужен at.", uz: "look at + surat: narsa oldidan at kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-films-e7", kind: "fill",
          instr: { en: "Write the missing word (watch, see or look).", ru: "Впишите пропущенное слово (watch, see или look).", uz: "Tushirib qoldirilgan so‘zni yozing (watch, see yoki look)." },
          prompt: "I can't ___ the stage. The man in front of me is very tall!",
          answer: ["see"],
          tr: { ru: "Мне не видно сцену. Мужчина передо мной очень высокий!", uz: "Sahnani ko‘ra olmayapman. Oldimdagi odam juda baland bo‘yli!" },
          hint: { en: "It is about being able to notice something with your eyes.", ru: "Речь о том, может ли глаз что-то увидеть.", uz: "Gap ko‘z biror narsani ko‘ra olishi haqida." },
          why: { en: "can see = your eyes can notice it. I can't see the stage.", ru: "can see — глаза могут это увидеть. I can't see the stage.", uz: "can see — ko‘z uni ko‘ra oladi. I can't see the stage." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-films-e8", kind: "mc", instr: CHOOSE,
          prompt: "I ___ Aziz at the cinema yesterday. He was with his sister.",
          options: ["saw", "watched", "looked"], answer: 0,
          wrong: {
            1: { en: "You don't watch a person you just meet. watch = follow something for some time.", ru: "Человека, которого просто встретили, не watch. watch — следить какое-то время.", uz: "Shunchaki uchratgan odamni watch qilmaysiz. watch — bir muddat kuzatmoq." },
            2: { en: "looked needs at, and here the meaning is «noticed / met».", ru: "looked требует at, а здесь значение «увидел, встретил».", uz: "looked at talab qiladi, bu yerda esa ma’no «ko‘rib qoldim»." },
          },
          hint: { en: "You noticed him, you met him.", ru: "Вы его заметили, встретили.", uz: "Siz uni ko‘rib qoldingiz, uchratdingiz." },
          why: { en: "see (saw) = notice or meet a person: I saw Aziz at the cinema.", ru: "see (saw) — увидеть, встретить человека: I saw Aziz at the cinema.", uz: "see (saw) — odamni ko‘rmoq, uchratmoq: I saw Aziz at the cinema." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-films-e9", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "Let's watch a film tonight.",
            "Look at this poster!",
            "I look TV every evening.",
            "Did you see the new film at the cinema?",
            "I watched at the screen for two hours.",
            "I listen to music on the bus.",
          ],
          answer: [0, 1, 3, 5],
          hint: { en: "Check: watch + film/TV, look at + thing, listen to + music.", ru: "Проверьте: watch + фильм/ТВ, look at + предмет, listen to + музыка.", uz: "Tekshiring: watch + film/TV, look at + narsa, listen to + musiqa." },
          why: { en: "I look TV → I watch TV. I watched at the screen → I looked at the screen (or I watched the screen).", ru: "I look TV → I watch TV. I watched at the screen → I looked at the screen (или I watched the screen).", uz: "I look TV → I watch TV. I watched at the screen → I looked at the screen (yoki I watched the screen)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-films-e10", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "This series has ten ___. I watch one every evening.",
          answer: ["episodes"],
          tr: { ru: "В этом сериале десять серий. Я смотрю по одной каждый вечер.", uz: "Bu serialda o‘nta qism bor. Har kuni kechqurun bittadan ko‘raman." },
          hint: { en: "One part of a series is an e…; we need the plural.", ru: "Одна серия — e…; нужно множественное число.", uz: "Serialning bir qismi — e…; ko‘plik shakli kerak." },
          why: { en: "ten episodes: plural after a number.", ru: "ten episodes — после числа множественное число.", uz: "ten episodes — sondan keyin ko‘plik." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-films-e11", kind: "order", instr: ORDER_Q,
          words: ["What", "kind", "of", "films", "do", "you", "like?"],
          tr: { ru: "Какие фильмы тебе нравятся?", uz: "Qanday filmlarni yoqtirasan?" },
          hint: { en: "What kind of + noun + do you + verb?", ru: "What kind of + существительное + do you + глагол?", uz: "What kind of + ot + do you + fe’l?" },
          why: { en: "What kind of films do you like? — a very useful question for small talk.", ru: "What kind of films do you like? — очень полезный вопрос для беседы.", uz: "What kind of films do you like? — suhbat uchun juda foydali savol." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-films-e12", kind: "order", instr: ORDER_Q,
          words: ["Who", "is", "the", "director", "of", "this", "film?"],
          extra: ["does"],
          tr: { ru: "Кто режиссёр этого фильма?", uz: "Bu filmning rejissyori kim?" },
          hint: { en: "Who + is + the person + of + the film?", ru: "Who + is + кто именно + of + фильм?", uz: "Who + is + kim + of + film?" },
          why: { en: "Who is the director of this film? — the verb be, so no does.", ru: "Who is the director of this film? — здесь глагол be, поэтому does не нужен.", uz: "Who is the director of this film? — bu yerda be fe’li, shuning uchun does kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-films-e13", kind: "fix", instr: FIX,
          sentence: "We looked a great film at the cinema last night.",
          at: 1, answer: ["saw", "watched"],
          hint: { en: "look needs at, and a film moves.", ru: "look требует at, а фильм движется.", uz: "look at talab qiladi, film esa harakatlanadi." },
          why: { en: "We saw (or watched) a great film. For a trip to the cinema see is very natural.", ru: "We saw (или watched) a great film. Про поход в кино очень естественно see.", uz: "We saw (yoki watched) a great film. Kinoga borish haqida see juda tabiiy." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-films-e14", kind: "fix", instr: FIX,
          sentence: "Can I watch at your photos from the concert?",
          at: 2, answer: ["look"],
          hint: { en: "Photos don't move.", ru: "Фото не движутся.", uz: "Suratlar harakatlanmaydi." },
          why: { en: "look at + photos: Can I look at your photos?", ru: "look at + фото: Can I look at your photos?", uz: "look at + suratlar: Can I look at your photos?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-films-e15", kind: "listen", instr: LISTEN,
          say: "I don't usually watch horror films. I prefer comedies, because I like to laugh after a long day.",
          prompt: "What kind of films does the speaker prefer?",
          options: ["Horror films", "Comedies", "Documentaries", "Action films"], answer: 1,
          wrong: { 0: { en: "She says she doesn't usually watch them.", ru: "Она говорит, что обычно их не смотрит.", uz: "U ularni odatda ko‘rmasligini aytadi." } },
          hint: { en: "Listen for prefer.", ru: "Слушайте слово prefer.", uz: "prefer so‘zini tinglang." },
          why: { en: "I prefer comedies, because I like to laugh.", ru: "I prefer comedies — она любит смеяться.", uz: "I prefer comedies — u kulishni yaxshi ko‘radi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-films-e16", kind: "dict", instr: DICT,
          say: "We watched a documentary about Samarkand.",
          answer: ["We watched a documentary about Samarkand."],
          hint: { en: "documentary = d-o-c-u-m-e-n-t-a-r-y.", ru: "documentary пишется d-o-c-u-m-e-n-t-a-r-y.", uz: "documentary — d-o-c-u-m-e-n-t-a-r-y." },
          why: { en: "watched (past) + a documentary + about + place.", ru: "watched (прошедшее) + a documentary + about + место.", uz: "watched (o‘tgan zamon) + a documentary + about + joy." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "You are Timur. Madina wants to choose a film. Read Timur's lines aloud. Then try again with your own favourite film.",
          ru: "Вы — Тимур. Мадина хочет выбрать фильм. Прочитайте вслух реплики Тимура. Потом попробуйте ещё раз со своим любимым фильмом.",
          uz: "Siz Timursiz. Madina film tanlamoqchi. Timurning gaplarini ovoz chiqarib o‘qing. Keyin o‘zingizning sevimli filmingiz bilan qaytadan urinib ko‘ring.",
        },
        lines: [
          { who: "Madina", voice: "f", text: "What kind of films do you like?", tr: { ru: "Какие фильмы тебе нравятся?", uz: "Qanday filmlarni yoqtirasan?" } },
          { who: "Timur", voice: "m", text: "I like action films and documentaries.", tr: { ru: "Мне нравятся боевики и документальные фильмы.", uz: "Menga jangari va hujjatli filmlar yoqadi." } },
          { who: "Madina", voice: "f", text: "What's your favourite film?", tr: { ru: "Какой твой любимый фильм?", uz: "Sevimli filming qaysi?" } },
          { who: "Timur", voice: "m", text: "It's an action film about a car race in the desert.", tr: { ru: "Это боевик о гонке на машинах в пустыне.", uz: "Bu cho‘ldagi avtopoyga haqidagi jangari film." } },
          { who: "Madina", voice: "f", text: "Who's in it?", tr: { ru: "Кто в нём играет?", uz: "Unda kim o‘ynaydi?" } },
          { who: "Timur", voice: "m", text: "Lots of famous actors, and the ending is great!", tr: { ru: "Много известных актёров, и концовка отличная!", uz: "Ko‘p mashhur aktyorlar, yakuni esa ajoyib!" } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write about your favourite film, series or band. What kind is it? What is it about, or what songs do they sing? Who is in it? When and how do you watch or listen to it?",
          ru: "Напишите о своём любимом фильме, сериале или группе. Какой это жанр? О чём он или какие песни они поют? Кто в нём играет? Когда и как вы его смотрите или слушаете?",
          uz: "Sevimli filmingiz, serialingiz yoki guruhingiz haqida yozing. U qanday turda? Nima haqida yoki ular qanday qo‘shiqlar aytadi? Unda kim o‘ynaydi? Uni qachon va qanday ko‘rasiz yoki tinglaysiz?",
        },
        tips: [
          { en: "Use It's a … about … and Who is in it.", ru: "Используйте It's a … about … и расскажите, кто в нём играет.", uz: "It's a … about … dan foydalaning va unda kim o‘ynashini ayting." },
          { en: "Check watch / see / look at and listen to.", ru: "Проверьте watch / see / look at и listen to.", uz: "watch / see / look at va listen to ni tekshiring." },
        ],
        model: "My favourite series is a Turkish comedy about a big family in a small town. There are forty episodes, and I watch one every Sunday evening on channel two with my mother. The actors are very funny, and the plot is never boring. I also love the song at the start of each episode. I know all the lyrics, and I sing it with my sister!",
        modelTr: {
          ru: "Мой любимый сериал — турецкая комедия о большой семье в маленьком городке. В нём сорок серий, и я смотрю по одной каждое воскресенье вечером по второму каналу вместе с мамой. Актёры очень смешные, а сюжет никогда не бывает скучным. Ещё я обожаю песню в начале каждой серии. Я знаю все слова и пою её с сестрой!",
          uz: "Mening sevimli serialim — kichik shahardagi katta oila haqidagi turk komediyasi. Unda qirqta qism bor, men har yakshanba kechqurun ikkinchi kanalda onam bilan bittadan qism ko‘raman. Aktyorlar juda kulgili, syujeti esa hech qachon zerikarli emas. Har bir qism boshidagi qo‘shiqni ham juda yaxshi ko‘raman. Uning hamma so‘zlarini bilaman va singlim bilan birga aytaman!",
        },
      },
    ],
    quiz: [
      {
        id: "a2-films-q1", kind: "mc", instr: CHOOSE,
        prompt: "My little sister loves Tom and Jerry. It's her favourite ___.",
        options: ["documentary", "cartoon", "horror film", "concert"], answer: 1,
        hint: { en: "Tom and Jerry are drawn characters.", ru: "Том и Джерри — нарисованные герои.", uz: "Tom va Jerri — chizilgan qahramonlar." },
        why: { en: "A film with drawn characters is a cartoon.", ru: "Фильм с нарисованными героями — cartoon.", uz: "Chizilgan qahramonli film — cartoon." },
      },
      {
        id: "a2-films-q2", kind: "fill", instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "Do you want to ___ the football match on TV with us?",
        answer: ["watch", "see"],
        tr: { ru: "Хочешь посмотреть с нами футбольный матч по телевизору?", uz: "Biz bilan televizorda futbol o‘yinini ko‘rishni xohlaysanmi?" },
        hint: { en: "A match on TV moves for 90 minutes.", ru: "Матч по ТВ идёт 90 минут.", uz: "Televizordagi o‘yin 90 daqiqa davom etadi." },
        why: { en: "watch a match on TV (see is also possible here).", ru: "watch a match on TV (здесь возможно и see).", uz: "watch a match on TV (bu yerda see ham bo‘ladi)." },
      },
      {
        id: "a2-films-q3", kind: "fix", instr: FIX,
        sentence: "My brother looks TV every evening after dinner.",
        at: 2, answer: ["watches"],
        hint: { en: "TV moves and you follow it for some time.", ru: "Изображение на ТВ движется, и вы следите за ним какое-то время.", uz: "Televizordagi tasvir harakatlanadi va siz uni bir muddat kuzatasiz." },
        why: { en: "We watch TV: My brother watches TV every evening.", ru: "Телевизор watch: My brother watches TV every evening.", uz: "Televizor watch qilinadi: My brother watches TV every evening." },
      },
      {
        id: "a2-films-q4", kind: "listen", instr: LISTEN,
        say: "My favourite band is playing a concert in Tashkent on Saturday. I know all the lyrics of their new song.",
        prompt: "What is happening on Saturday?",
        options: ["A new series starts.", "There is a concert.", "A film is on TV.", "The band records a song."], answer: 1,
        hint: { en: "Listen for the word after playing a.", ru: "Слушайте слово после playing a.", uz: "playing a dan keyingi so‘zni tinglang." },
        why: { en: "The band is playing a concert in Tashkent on Saturday.", ru: "В субботу группа даёт концерт в Ташкенте.", uz: "Shanba kuni guruh Toshkentda konsert beradi." },
      },
      {
        id: "a2-films-q5", kind: "mc", instr: CHOOSE,
        prompt: "Choose the correct sentence.",
        options: ["The film tells about a famous singer.", "The film is about a famous singer.", "The film is of a famous singer.", "The film says about a famous singer."], answer: 1,
        hint: { en: "film + be + about", ru: "film + be + about", uz: "film + be + about" },
        why: { en: "The film is about… — not «tells about» or «says about».", ru: "The film is about… — а не «tells about» или «says about».", uz: "The film is about… — «tells about» yoki «says about» emas." },
      },
    ],
  },
  {
    id: "a2-ed-ing", level: "a2", unit: "a2-u11", title: "bored or boring? -ed and -ing",
    mins: 20, skills: ["grammar", "vocabulary", "speaking"],
    goal: {
      en: "You will be able to choose between -ed adjectives (how you feel: bored, interested) and -ing adjectives (what makes you feel it: boring, interesting) and describe films, concerts and days correctly.",
      ru: "Вы научитесь выбирать между прилагательными на -ed (что вы чувствуете: bored, interested) и на -ing (что вызывает это чувство: boring, interesting) и правильно описывать фильмы, концерты и события.",
      uz: "Siz -ed bilan tugaydigan sifatlar (o‘zingiz nimani his qilasiz: bored, interested) va -ing bilan tugaydigan sifatlar (bu hisni nima uyg‘otadi: boring, interesting) orasidan to‘g‘risini tanlay olasiz va filmlar, konsertlar va kunlarni to‘g‘ri tasvirlay olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "-ed = my feeling, -ing = the cause", ru: "-ed — моё чувство, -ing — причина", uz: "-ed — mening hissim, -ing — sababi" },
        body: {
          en: "Many feeling adjectives have two forms. The -ed form tells us how a person feels: I'm bored, she's interested, we were tired. The -ing form describes the thing (or person) that makes us feel like that: the film is boring, the book is interesting, the journey was tiring. So: The film was boring, so I was bored. Big trap for Russian and Uzbek speakers: «мне скучно» or «zerikdim» is I'm bored. If you say I'm boring, it means «я скучный человек, со мной скучно» — not what you want to say!",
          ru: "У многих прилагательных-чувств есть две формы. Форма на -ed говорит, что чувствует человек: I'm bored (мне скучно), she's interested (ей интересно), we were tired (мы устали). Форма на -ing описывает то, что вызывает это чувство: the film is boring (фильм скучный), the book is interesting (книга интересная), the journey was tiring (поездка была утомительной). Итак: The film was boring, so I was bored. Главная ловушка: «мне скучно» — это I'm bored. Если сказать I'm boring, получится «я скучный, со мной скучно» — совсем не то!",
          uz: "His-tuyg‘uni bildiruvchi ko‘p sifatlarning ikki shakli bor. -ed shakli odam nimani his qilayotganini bildiradi: I'm bored (zerikdim), she's interested (unga qiziq), we were tired (charchadik). -ing shakli esa shu hisni keltirib chiqaradigan narsani (yoki odamni) tasvirlaydi: the film is boring (film zerikarli), the book is interesting (kitob qiziqarli), the journey was tiring (sayohat charchatadigan bo‘ldi). Demak: The film was boring, so I was bored. Asosiy tuzoq: «zerikdim» — bu I'm bored. Agar I'm boring desangiz, «men zerikarli odamman» degan ma’no chiqadi — umuman boshqa narsa!",
        },
        rules: [
          { en: "person + be + -ed (feeling): I'm bored. Are you interested? We were surprised.", ru: "человек + be + -ed (чувство): I'm bored. Are you interested? We were surprised.", uz: "odam + be + -ed (his): I'm bored. Are you interested? We were surprised." },
          { en: "thing + be + -ing (cause): The lesson is boring. The news was surprising. It's an exciting film.", ru: "предмет + be + -ing (причина): The lesson is boring. The news was surprising. It's an exciting film.", uz: "narsa + be + -ing (sabab): The lesson is boring. The news was surprising. It's an exciting film." },
          { en: "A person can be -ing too: My uncle is boring = other people feel bored with him.", ru: "Человек тоже может быть -ing: My uncle is boring = с ним скучно другим людям.", uz: "Odam ham -ing bo‘lishi mumkin: My uncle is boring = u bilan boshqalar zerikadi." },
          { en: "Pairs: bored/boring, interested/interesting, tired/tiring, excited/exciting, surprised/surprising, frightened/frightening, disappointed/disappointing, relaxed/relaxing.", ru: "Пары: bored/boring, interested/interesting, tired/tiring, excited/exciting, surprised/surprising, frightened/frightening (испуганный / пугающий), disappointed/disappointing (разочарованный / разочаровывающий), relaxed/relaxing.", uz: "Juftliklar: bored/boring, interested/interesting, tired/tiring, excited/exciting, surprised/surprising, frightened/frightening (qo‘rqqan / qo‘rqinchli), disappointed/disappointing (hafsalasi pir bo‘lgan / hafsalani pir qiladigan), relaxed/relaxing." },
        ],
        pattern: "I'm bored (my feeling) · The film is boring (it makes me feel bored)",
      },
      {
        t: "explain",
        head: { en: "Prepositions, spelling and pronunciation", ru: "Предлоги, правописание и произношение", uz: "Predloglar, imlo va talaffuz" },
        body: {
          en: "-ed adjectives often have a preposition after them: interested in music, excited about the concert, bored with this series, surprised by the ending, frightened of spiders, tired of waiting (= I don't want to wait any more). Spelling: if the verb ends in -e, drop it: excite → excited, exciting; surprise → surprised, surprising. Pronunciation of -ed: /d/ in bored, surprised, frightened; /t/ in relaxed; and an extra syllable /ɪd/ after t or d: interested, excited, disappointed. Strategy: ask yourself «Is this the person's feeling, or the thing that causes it?»",
          ru: "После прилагательных на -ed часто стоит предлог: interested in music (интересуюсь музыкой), excited about the concert (в восторге от предстоящего концерта), bored with this series, surprised by the ending, frightened of spiders (боюсь пауков), tired of waiting (надоело ждать). Правописание: если глагол оканчивается на -e, она выпадает: excite → excited, exciting; surprise → surprised, surprising. Произношение -ed: /d/ в bored, surprised, frightened; /t/ в relaxed; лишний слог /ɪd/ после t или d: interested, excited, disappointed. Стратегия: спросите себя: «Это чувство человека или то, что его вызывает?»",
          uz: "-ed bilan tugaydigan sifatlardan keyin ko‘pincha predlog keladi: interested in music (musiqaga qiziqaman), excited about the concert (konsertni intiqlik bilan kutyapman), bored with this series, surprised by the ending, frightened of spiders (o‘rgimchaklardan qo‘rqaman), tired of waiting (kutishdan charchadim). Imlo: fe’l -e bilan tugasa, u tushib qoladi: excite → excited, exciting; surprise → surprised, surprising. -ed talaffuzi: bored, surprised, frightened so‘zlarida /d/; relaxed da /t/; t yoki d dan keyin qo‘shimcha bo‘g‘in /ɪd/: interested, excited, disappointed. Strategiya: o‘zingizdan so‘rang: «Bu odamning hissimi yoki uni uyg‘otadigan narsami?»",
        },
        rules: [
          { en: "interested in · excited about · bored with · surprised by/at · frightened of · tired of", ru: "interested in · excited about · bored with · surprised by/at · frightened of · tired of", uz: "interested in · excited about · bored with · surprised by/at · frightened of · tired of" },
          { en: "Not: I'm interesting in films. Say: I'm interested in films.", ru: "Нельзя: «I'm interesting in films». Правильно: I'm interested in films.", uz: "Mumkin emas: «I'm interesting in films». To‘g‘ri: I'm interested in films." },
          { en: "interesting has three syllables: IN-tres-ting. interested: IN-tres-tid.", ru: "interesting произносится в три слога: IN-tres-ting. interested: IN-tres-tid.", uz: "interesting uch bo‘g‘in bilan aytiladi: IN-tres-ting. interested: IN-tres-tid." },
        ],
        pattern: "be + interested in / excited about / frightened of + noun",
      },
      {
        t: "examples",
        items: [
          {
            en: "I'm bored. There's nothing good on TV tonight.", tr: { ru: "Мне скучно. Сегодня по телевизору нет ничего хорошего.", uz: "Zerikdim. Bugun kechqurun televizorda yaxshi narsa yo‘q." }, hl: "bored",
            note: { en: "This is how I feel, so -ed.", ru: "Это моё чувство, поэтому -ed.", uz: "Bu mening hissim, shuning uchun -ed." },
          },
          { en: "The film was so boring that I fell asleep.", tr: { ru: "Фильм был таким скучным, что я уснул.", uz: "Film shunchalik zerikarli ediki, uxlab qoldim." }, hl: "boring" },
          { en: "Are you interested in old Uzbek music?", tr: { ru: "Тебе интересна старинная узбекская музыка?", uz: "Qadimiy o‘zbek musiqasiga qiziqasanmi?" }, hl: "interested in" },
          { en: "It's a really interesting documentary about space.", tr: { ru: "Это очень интересный документальный фильм о космосе.", uz: "Bu koinot haqidagi juda qiziqarli hujjatli film." }, hl: "interesting" },
          { en: "The train journey from Moscow was long and tiring.", tr: { ru: "Поездка на поезде из Москвы была долгой и утомительной.", uz: "Moskvadan poyezdda kelish uzoq va charchatadigan bo‘ldi." }, hl: "tiring" },
          { en: "After the concert we were tired but happy.", tr: { ru: "После концерта мы были уставшими, но счастливыми.", uz: "Konsertdan keyin charchagan, lekin xursand edik." }, hl: "tired" },
          { en: "The children are very excited about the new cartoon.", tr: { ru: "Дети в восторге от нового мультфильма.", uz: "Bolalar yangi multfilmni intiqlik bilan kutishyapti." }, hl: "excited about" },
          { en: "Everyone was surprised by the ending.", tr: { ru: "Концовка всех удивила.", uz: "Yakun hammani hayratda qoldirdi." }, hl: "surprised" },
          { en: "My sister is frightened of horror films, but I think they are fun.", tr: { ru: "Моя сестра боится фильмов ужасов, а мне они кажутся забавными.", uz: "Singlim qo‘rqinchli filmlardan qo‘rqadi, men esa ularni qiziqarli deb o‘ylayman." }, hl: "frightened of" },
          { en: "The second season was disappointing. The first was much better.", tr: { ru: "Второй сезон разочаровал. Первый был гораздо лучше.", uz: "Ikkinchi mavsum hafsalani pir qildi. Birinchisi ancha yaxshi edi." }, hl: "disappointing" },
          {
            en: "Our history teacher is never boring. His lessons are amazing!", tr: { ru: "Наш учитель истории никогда не бывает скучным. Его уроки потрясающие!", uz: "Tarix o‘qituvchimiz hech qachon zerikarli emas. Uning darslari ajoyib!" }, hl: "never boring",
            note: { en: "A person can be -ing: he doesn't make us bored.", ru: "Человек тоже может быть -ing: с ним не скучно.", uz: "Odam ham -ing bo‘lishi mumkin: u bilan zerikmaymiz." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "bored", ipa: "/bɔːd/", pos: "adjective", def: { en: "feeling unhappy because nothing interesting is happening", ru: "скучающий: ничего интересного не происходит", uz: "zerikkan: qiziq hech narsa bo‘lmayapti" }, tr: { ru: "скучающий (мне скучно)", uz: "zerikkan" }, ex: "I was bored, so I called Aziz.", exTr: { ru: "Мне было скучно, поэтому я позвонил Азизу.", uz: "Zerikdim, shuning uchun Azizga qo‘ng‘iroq qildim." } },
          { w: "boring", ipa: "/ˈbɔː.rɪŋ/", pos: "adjective", def: { en: "not interesting; it makes you feel bored", ru: "неинтересный; от этого становится скучно", uz: "qiziq emas; odamni zeriktiradi" }, tr: { ru: "скучный", uz: "zerikarli" }, ex: "This series is really boring.", exTr: { ru: "Этот сериал очень скучный.", uz: "Bu serial juda zerikarli." } },
          { w: "interested", ipa: "/ˈɪn.trə.stɪd/", pos: "adjective", def: { en: "wanting to know more about something", ru: "желающий узнать больше; заинтересованный", uz: "ko‘proq bilishni istaydigan; qiziqqan" }, tr: { ru: "заинтересованный", uz: "qiziqqan" }, ex: "Olga is interested in Japanese films.", exTr: { ru: "Ольга интересуется японским кино.", uz: "Olga yapon filmlariga qiziqadi." } },
          { w: "interesting", ipa: "/ˈɪn.trə.stɪŋ/", pos: "adjective", def: { en: "making you want to know more", ru: "вызывающий желание узнать больше", uz: "ko‘proq bilish istagini uyg‘otadigan" }, tr: { ru: "интересный", uz: "qiziqarli" }, ex: "That's an interesting idea.", exTr: { ru: "Это интересная идея.", uz: "Bu qiziqarli fikr." } },
          { w: "tired", ipa: "/taɪəd/", pos: "adjective", def: { en: "needing rest or sleep", ru: "нуждающийся в отдыхе или сне", uz: "dam olish yoki uyquga muhtoj" }, tr: { ru: "уставший", uz: "charchagan" }, ex: "I'm too tired to go to the cinema.", exTr: { ru: "Я слишком устал, чтобы идти в кино.", uz: "Kinoga borishga juda charchaganman." } },
          { w: "tiring", ipa: "/ˈtaɪə.rɪŋ/", pos: "adjective", def: { en: "making you feel tired", ru: "утомляющий", uz: "charchatadigan" }, tr: { ru: "утомительный", uz: "charchatadigan" }, ex: "Working in a film studio is tiring.", exTr: { ru: "Работать на киностудии утомительно.", uz: "Kinostudiyada ishlash charchatadi." } },
          { w: "excited", ipa: "/ɪkˈsaɪ.tɪd/", pos: "adjective", def: { en: "very happy because something good will happen", ru: "радостно взволнованный в ожидании чего-то хорошего", uz: "yaxshi narsa bo‘lishini kutib, hayajonlangan" }, tr: { ru: "взволнованный, в предвкушении", uz: "hayajonlangan" }, ex: "We're excited about our trip to London.", exTr: { ru: "Мы с нетерпением ждём поездки в Лондон.", uz: "Londonga safarimizni intiqlik bilan kutyapmiz." } },
          { w: "exciting", ipa: "/ɪkˈsaɪ.tɪŋ/", pos: "adjective", def: { en: "making you feel excited; full of action", ru: "захватывающий, волнующий", uz: "hayajonli, qiziqarli" }, tr: { ru: "захватывающий", uz: "hayajonli" }, ex: "The match was very exciting.", exTr: { ru: "Матч был очень захватывающим.", uz: "O‘yin juda hayajonli bo‘ldi." } },
          { w: "surprised", ipa: "/səˈpraɪzd/", pos: "adjective", def: { en: "feeling that something is not what you expected", ru: "удивлённый: случилось неожиданное", uz: "hayron: kutilmagan narsa bo‘ldi" }, tr: { ru: "удивлённый", uz: "hayron" }, ex: "I was surprised to see Timur at the concert.", exTr: { ru: "Я удивился, увидев Тимура на концерте.", uz: "Timurni konsertda ko‘rib hayron qoldim." } },
          { w: "surprising", ipa: "/səˈpraɪ.zɪŋ/", pos: "adjective", def: { en: "not expected; it makes you feel surprised", ru: "неожиданный, удивительный", uz: "kutilmagan, hayratlanarli" }, tr: { ru: "удивительный", uz: "kutilmagan" }, ex: "The end of the story is surprising.", exTr: { ru: "Конец истории неожиданный.", uz: "Hikoyaning oxiri kutilmagan." } },
          { w: "frightened", ipa: "/ˈfraɪ.tənd/", pos: "adjective", def: { en: "afraid", ru: "испуганный, боящийся", uz: "qo‘rqqan" }, tr: { ru: "испуганный", uz: "qo‘rqqan" }, ex: "The little boy was frightened of the dark.", exTr: { ru: "Маленький мальчик боялся темноты.", uz: "Kichkina bola qorong‘ilikdan qo‘rqardi." } },
          { w: "frightening", ipa: "/ˈfraɪ.tən.ɪŋ/", pos: "adjective", def: { en: "making you feel afraid", ru: "пугающий, страшный", uz: "qo‘rqituvchi, qo‘rqinchli" }, tr: { ru: "страшный", uz: "qo‘rqinchli" }, ex: "The music in that scene is frightening.", exTr: { ru: "Музыка в этой сцене пугающая.", uz: "O‘sha sahnadagi musiqa qo‘rqinchli." } },
          { w: "disappointed", ipa: "/ˌdɪs.əˈpɔɪn.tɪd/", pos: "adjective", def: { en: "sad because something was not as good as you hoped", ru: "разочарованный: было хуже, чем вы надеялись", uz: "hafsalasi pir bo‘lgan: kutganingizdan yomonroq bo‘ldi" }, tr: { ru: "разочарованный", uz: "hafsalasi pir bo‘lgan" }, ex: "Madina was disappointed with the new album.", exTr: { ru: "Мадина разочаровалась в новом альбоме.", uz: "Madinaning yangi albomdan hafsalasi pir bo‘ldi." } },
          { w: "disappointing", ipa: "/ˌdɪs.əˈpɔɪn.tɪŋ/", pos: "adjective", def: { en: "not as good as you hoped", ru: "хуже, чем ожидалось; разочаровывающий", uz: "kutilganidan yomonroq" }, tr: { ru: "разочаровывающий", uz: "hafsalani pir qiladigan" }, ex: "The weather on our holiday was disappointing.", exTr: { ru: "Погода в отпуске нас разочаровала.", uz: "Ta’tilimizdagi ob-havo hafsalamizni pir qildi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "Aziz, you look tired. Are you OK?", tr: { ru: "Азиз, ты выглядишь уставшим. Всё в порядке?", uz: "Aziz, charchagan ko‘rinasan. Yaxshimisan?" } },
          { who: "Aziz", voice: "m", text: "I'm fine. I just watched a three-hour film. It was so boring!", tr: { ru: "Всё нормально. Я только что посмотрел трёхчасовой фильм. Он был такой скучный!", uz: "Yaxshiman. Hozirgina uch soatlik film ko‘rdim. Shunaqa zerikarli ekan!" } },
          { who: "Olga", voice: "f", text: "Really? Everybody says it's exciting.", tr: { ru: "Правда? Все говорят, что он захватывающий.", uz: "Rostdanmi? Hamma uni hayajonli deyapti-ku." } },
          { who: "Aziz", voice: "m", text: "The first hour was interesting, but then nothing happened. I was bored.", tr: { ru: "Первый час был интересным, а потом ничего не происходило. Мне было скучно.", uz: "Birinchi soati qiziqarli edi, keyin hech narsa bo‘lmadi. Zerikdim." } },
          { who: "Olga", voice: "f", text: "And the ending? I heard it's very surprising.", tr: { ru: "А концовка? Я слышала, она очень неожиданная.", uz: "Yakuni-chi? Juda kutilmagan deb eshitdim." } },
          { who: "Aziz", voice: "m", text: "Yes, I was surprised. But I was also disappointed. I wanted a happy ending.", tr: { ru: "Да, я удивился. Но и разочаровался тоже. Я хотел счастливый конец.", uz: "Ha, hayron qoldim. Lekin hafsalam ham pir bo‘ldi. Baxtli yakun bo‘lishini xohlagandim." } },
          { who: "Olga", voice: "f", text: "Well, I'm excited about the concert on Saturday. Are you interested?", tr: { ru: "Ну а я жду не дождусь концерта в субботу. Тебе интересно?", uz: "Men esa shanbadagi konsertni intiqlik bilan kutyapman. Senga qiziqmi?" } },
          { who: "Aziz", voice: "m", text: "Yes! Live music is never boring.", tr: { ru: "Да! Живая музыка никогда не бывает скучной.", uz: "Ha! Jonli musiqa hech qachon zerikarli bo‘lmaydi." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I'm boring. Let's go for a walk.", right: "I'm bored. Let's go for a walk.",
            why: { en: "«Мне скучно / zerikdim» is about your feeling: I'm bored. I'm boring = «I am a boring person».", ru: "«Мне скучно» — это ваше чувство: I'm bored. I'm boring значит «я скучный человек».", uz: "«Zerikdim» — bu sizning hissingiz: I'm bored. I'm boring esa «men zerikarli odamman» degani." },
          },
          {
            wrong: "I'm interesting in music.", right: "I'm interested in music.",
            why: { en: "Your feeling → -ed: interested in.", ru: "Ваше чувство → -ed: interested in.", uz: "Sizning hissingiz → -ed: interested in." },
          },
          {
            wrong: "The film was very interested.", right: "The film was very interesting.",
            why: { en: "A film doesn't have feelings. It makes you interested, so it is interesting.", ru: "У фильма нет чувств. Он вызывает интерес, значит, он interesting.", uz: "Filmning hissi yo‘q. U qiziqish uyg‘otadi, demak u interesting." },
          },
          {
            wrong: "I was very surprising when I saw her.", right: "I was very surprised when I saw her.",
            why: { en: "I am the person with the feeling → surprised.", ru: "Чувство испытываю я → surprised.", uz: "Hisni men his qilyapman → surprised." },
          },
          {
            wrong: "We were exciting about the concert.", right: "We were excited about the concert.",
            why: { en: "People are excited about something; the concert is exciting.", ru: "Люди excited about чем-то, а сам концерт — exciting.", uz: "Odamlar biror narsadan excited about bo‘ladi, konsertning o‘zi esa exciting." },
          },
          {
            wrong: "The lesson was bored.", right: "The lesson was boring.",
            why: { en: "A lesson can't feel bored. It makes the students bored → boring.", ru: "Урок не может скучать. Он заставляет скучать учеников → boring.", uz: "Dars zerika olmaydi. U o‘quvchilarni zeriktiradi → boring." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-ed-ing-e1", kind: "mc", instr: CHOOSE,
          prompt: "Madina is ___. She can't find anything good on TV.",
          options: ["bored", "boring"], answer: 0,
          wrong: { 1: { en: "Madina is boring = other people feel bored with her. Here we talk about her feeling.", ru: "Madina is boring = с ней скучно другим. А здесь речь о её чувстве.", uz: "Madina is boring = u bilan boshqalar zerikadi. Bu yerda esa uning hissi haqida gap ketyapti." } },
          hint: { en: "Is it her feeling or the thing that causes it?", ru: "Это её чувство или его причина?", uz: "Bu uning hissimi yoki sababimi?" },
          why: { en: "Her feeling → -ed: Madina is bored.", ru: "Её чувство → -ed: Madina is bored.", uz: "Uning hissi → -ed: Madina is bored." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-ing-e2", kind: "mc", instr: CHOOSE,
          prompt: "Timur only talks about cars. He's a bit ___.",
          options: ["bored", "boring"], answer: 1,
          wrong: { 0: { en: "He's bored = he feels bored. But the sentence says other people get bored with him.", ru: "He's bored = ему скучно. А в предложении — другим скучно с ним.", uz: "He's bored = u zerikkan. Gapda esa boshqalar u bilan zerikishi aytilyapti." } },
          hint: { en: "Does Timur feel it, or does he make other people feel it?", ru: "Тимур сам это чувствует или вызывает это чувство у других?", uz: "Timur buni o‘zi his qilyaptimi yoki boshqalarda shu hisni uyg‘otyaptimi?" },
          why: { en: "He makes others bored → he's boring.", ru: "С ним скучно другим → he's boring.", uz: "U bilan boshqalar zerikadi → he's boring." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-ing-e3", kind: "match",
          instr: { en: "Match the feelings with the situations.", ru: "Соедините чувства с ситуациями.", uz: "His-tuyg‘ularni vaziyatlar bilan moslang." },
          pairs: [
            { en: "bored", m: { en: "There is nothing to do.", ru: "Нечего делать.", uz: "Qiladigan ish yo‘q." } },
            { en: "excited", m: { en: "Tomorrow I'm going to a concert!", ru: "Завтра я иду на концерт!", uz: "Ertaga konsertga boraman!" } },
            { en: "surprised", m: { en: "I didn't expect that!", ru: "Я этого не ожидал!", uz: "Buni kutmagandim!" } },
            { en: "frightened", m: { en: "I'm afraid of the dark.", ru: "Я боюсь темноты.", uz: "Qorong‘ilikdan qo‘rqaman." } },
            { en: "disappointed", m: { en: "It wasn't as good as I hoped.", ru: "Было не так хорошо, как я надеялся.", uz: "Kutganimdek yaxshi bo‘lmadi." } },
            { en: "tired", m: { en: "I need to sleep.", ru: "Мне нужно поспать.", uz: "Uxlashim kerak." } },
          ],
          hint: { en: "Imagine how you feel in each situation.", ru: "Представьте, что вы чувствуете в каждой ситуации.", uz: "Har bir vaziyatda nimani his qilishingizni tasavvur qiling." },
          why: { en: "All these -ed adjectives describe a person's feeling.", ru: "Все эти прилагательные на -ed описывают чувство человека.", uz: "Bu -ed sifatlarning hammasi odamning hissini bildiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-ing-e4", kind: "fill",
          instr: { en: "Write the correct form: -ed or -ing.", ru: "Напишите правильную форму: -ed или -ing.", uz: "To‘g‘ri shaklni yozing: -ed yoki -ing." },
          prompt: "The film was three hours long, and nothing happened. It was really ___ (bore).",
          answer: ["boring"],
          tr: { ru: "Фильм шёл три часа, и ничего не происходило. Он был очень скучным.", uz: "Film uch soat davom etdi va hech narsa bo‘lmadi. U juda zerikarli edi." },
          hint: { en: "The subject is the film.", ru: "Подлежащее — фильм.", uz: "Ega — film." },
          why: { en: "A thing that makes you bored → boring.", ru: "Предмет, от которого скучно → boring.", uz: "Zeriktiradigan narsa → boring." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-ing-e5", kind: "fill",
          instr: { en: "Write the correct form: -ed or -ing.", ru: "Напишите правильную форму: -ed или -ing.", uz: "To‘g‘ri shaklni yozing: -ed yoki -ing." },
          prompt: "We were very ___ (excite) when we got tickets for the concert.",
          answer: ["excited"],
          tr: { ru: "Мы были в восторге, когда достали билеты на концерт.", uz: "Konsertga chipta olganimizda juda hayajonlandik." },
          hint: { en: "We = people with a feeling. Remember: excite loses its e.", ru: "We — люди с чувством. Помните: у excite выпадает e.", uz: "We — his-tuyg‘uli odamlar. Esda tuting: excite dagi e tushadi." },
          why: { en: "People's feeling → excited.", ru: "Чувство людей → excited.", uz: "Odamlarning hissi → excited." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-ing-e6", kind: "fill",
          instr: { en: "Write the correct form: -ed or -ing.", ru: "Напишите правильную форму: -ed или -ing.", uz: "To‘g‘ri shaklni yozing: -ed yoki -ing." },
          prompt: "Dilnoza is ___ (interest) in old Uzbek music.",
          answer: ["interested"],
          tr: { ru: "Дилнозе интересна старинная узбекская музыка.", uz: "Dilnoza qadimiy o‘zbek musiqasiga qiziqadi." },
          hint: { en: "be + ___ + in", ru: "be + ___ + in", uz: "be + ___ + in" },
          why: { en: "interested in = her feeling.", ru: "interested in — её чувство.", uz: "interested in — uning hissi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-ing-e7", kind: "fill",
          instr: { en: "Write the correct form: -ed or -ing.", ru: "Напишите правильную форму: -ed или -ing.", uz: "To‘g‘ri shaklni yozing: -ed yoki -ing." },
          prompt: "Twelve hours on a bus from Tashkent to Moscow? That sounds very ___ (tire)!",
          answer: ["tiring"],
          tr: { ru: "Двенадцать часов в автобусе из Ташкента в Москву? Звучит очень утомительно!", uz: "Toshkentdan Moskvaga avtobusda o‘n ikki soatmi? Juda charchatadigan ekan!" },
          hint: { en: "The journey makes you tired.", ru: "Поездка утомляет.", uz: "Sayohat charchatadi." },
          why: { en: "The thing that makes you tired → tiring.", ru: "То, что утомляет → tiring.", uz: "Charchatadigan narsa → tiring." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-ing-e8", kind: "fill",
          instr: { en: "Write the correct form: -ed or -ing.", ru: "Напишите правильную форму: -ed или -ing.", uz: "To‘g‘ri shaklni yozing: -ed yoki -ing." },
          prompt: "I hoped for a great final episode, so I was ___ (disappoint) when it ended like that.",
          answer: ["disappointed"],
          tr: { ru: "Я надеялся на отличную финальную серию, поэтому был разочарован, когда она так закончилась.", uz: "Ajoyib so‘nggi qism kutgandim, shuning uchun u shunday tugaganida hafsalam pir bo‘ldi." },
          hint: { en: "I = a person with a feeling.", ru: "I — человек с чувством.", uz: "I — his-tuyg‘uli odam." },
          why: { en: "My feeling → disappointed.", ru: "Моё чувство → disappointed.", uz: "Mening hissim → disappointed." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-ing-e9", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "I'm bored. Let's do something.",
            "This lesson is very interested.",
            "The news was surprising.",
            "She was excited about the concert.",
            "I'm interesting in films.",
            "That was a tiring day.",
          ],
          answer: [0, 2, 3, 5],
          hint: { en: "People feel → -ed. Things cause feelings → -ing.", ru: "Люди чувствуют → -ed. Вещи вызывают чувства → -ing.", uz: "Odamlar his qiladi → -ed. Narsalar his uyg‘otadi → -ing." },
          why: { en: "The lesson is interesting (not interested); I'm interested in films (not interesting).", ru: "The lesson is interesting (а не interested); I'm interested in films (а не interesting).", uz: "The lesson is interesting (interested emas); I'm interested in films (interesting emas)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-ing-e10", kind: "mc", instr: CHOOSE,
          prompt: "In which word does -ed sound like an extra syllable /ɪd/?",
          options: ["bored", "relaxed", "interested", "surprised"], answer: 2,
          hint: { en: "/ɪd/ comes after the sounds t or d.", ru: "/ɪd/ бывает после звуков t или d.", uz: "/ɪd/ t yoki d tovushlaridan keyin keladi." },
          why: { en: "interest + ed → IN-tres-tid. bored /d/, relaxed /t/, surprised /d/ have no extra syllable.", ru: "interest + ed → IN-tres-tid. В bored /d/, relaxed /t/, surprised /d/ лишнего слога нет.", uz: "interest + ed → IN-tres-tid. bored /d/, relaxed /t/, surprised /d/ da qo‘shimcha bo‘g‘in yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-ing-e11", kind: "fix", instr: FIX,
          sentence: "I am very boring today, so let's go out!",
          at: 3, answer: ["bored"],
          hint: { en: "The speaker is talking about a feeling.", ru: "Говорящий рассказывает о своём чувстве.", uz: "So‘zlovchi o‘z hissi haqida gapiryapti." },
          why: { en: "My feeling → I am bored. I am boring = I am a boring person.", ru: "Моё чувство → I am bored. I am boring = я скучный человек.", uz: "Mening hissim → I am bored. I am boring = men zerikarli odamman." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-ing-e12", kind: "fix", instr: FIX,
          sentence: "The documentary was really interested and I learnt a lot.",
          at: 4, answer: ["interesting"],
          hint: { en: "Can a documentary have feelings?", ru: "Может ли у фильма быть чувство?", uz: "Hujjatli filmning hissi bo‘lishi mumkinmi?" },
          why: { en: "The documentary makes you interested → interesting.", ru: "Фильм вызывает интерес → interesting.", uz: "Film qiziqish uyg‘otadi → interesting." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-ing-e13", kind: "fix", instr: FIX,
          sentence: "Everybody was surprising by the end of the series.",
          at: 2, answer: ["surprised"],
          hint: { en: "Everybody = people, and after it comes by.", ru: "Everybody — люди, а после стоит by.", uz: "Everybody — odamlar, undan keyin by keladi." },
          why: { en: "People were surprised by the end.", ru: "Люди были удивлены концом → surprised by.", uz: "Odamlar yakundan hayron qoldi → surprised by." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-ing-e14", kind: "order", instr: ORDER,
          words: ["Long", "journeys", "make", "me", "tired."],
          extra: ["tiring"],
          tr: { ru: "Долгие поездки меня утомляют.", uz: "Uzoq safarlar meni charchatadi." },
          hint: { en: "something + make + person + -ed", ru: "что-то + make + человек + -ed", uz: "narsa + make + odam + -ed" },
          why: { en: "make me tired: the result is my feeling, so -ed.", ru: "make me tired — результат — моё чувство, поэтому -ed.", uz: "make me tired — natija mening hissim, shuning uchun -ed." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-ing-e15", kind: "order", instr: ORDER_Q,
          words: ["What", "are", "you", "interested", "in?"],
          extra: ["interesting"],
          tr: { ru: "Чем ты интересуешься?", uz: "Nimaga qiziqasan?" },
          hint: { en: "What + are + you + -ed + in?", ru: "What + are + you + -ed + in?", uz: "What + are + you + -ed + in?" },
          why: { en: "What are you interested in? — the preposition goes to the end of the question.", ru: "What are you interested in? — предлог уходит в конец вопроса.", uz: "What are you interested in? — predlog so‘roq gap oxiriga o‘tadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-ing-e16", kind: "listen", instr: LISTEN,
          say: "I was so excited before the concert, but it was disappointing. The sound was terrible and the band only played for forty minutes.",
          prompt: "How did the speaker feel after the concert?",
          options: ["Excited", "Disappointed", "Frightened", "Relaxed"], answer: 1,
          wrong: { 0: { en: "That was before the concert.", ru: "Это было до концерта.", uz: "Bu konsertdan oldin edi." } },
          hint: { en: "Listen for but.", ru: "Слушайте, что идёт после but.", uz: "but dan keyingi qismni tinglang." },
          why: { en: "The concert was disappointing, so the speaker felt disappointed.", ru: "Концерт разочаровал (disappointing), значит, говорящий был disappointed.", uz: "Konsert hafsalani pir qildi (disappointing), demak, so‘zlovchining hafsalasi pir bo‘ldi (disappointed)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-ing-e17", kind: "dict", instr: DICT,
          say: "The lesson wasn't boring at all.",
          answer: ["The lesson wasn't boring at all.", "The lesson was not boring at all."],
          hint: { en: "wasn't = was not. Then -ing or -ed?", ru: "wasn't = was not. Дальше -ing или -ed?", uz: "wasn't = was not. Keyin -ing mi yoki -ed mi?" },
          why: { en: "A lesson causes the feeling → boring. not at all = absolutely not.", ru: "Урок вызывает чувство → boring. not at all = совсем не.", uz: "Dars hisni uyg‘otadi → boring. not at all = umuman emas." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Be careful with the endings: -ed /d/, /t/, /ɪd/ and -ing.",
          ru: "Послушайте и повторите. Следите за окончаниями: -ed /d/, /t/, /ɪd/ и -ing.",
          uz: "Tinglang va takrorlang. Qo‘shimchalarga e’tibor bering: -ed /d/, /t/, /ɪd/ va -ing.",
        },
        lines: [
          { voice: "f", text: "I'm bored. This programme is boring.", tr: { ru: "Мне скучно. Эта передача скучная.", uz: "Zerikdim. Bu ko‘rsatuv zerikarli." } },
          { voice: "m", text: "Are you interested in jazz? It's really interesting.", tr: { ru: "Тебе интересен джаз? Он правда интересный.", uz: "Jazzga qiziqasanmi? U juda qiziqarli." } },
          { voice: "f2", text: "We were excited. The match was exciting.", tr: { ru: "Мы были в восторге. Матч был захватывающим.", uz: "Biz hayajonlandik. O‘yin hayajonli bo‘ldi." } },
          { voice: "m2", text: "I felt relaxed after the relaxing music.", tr: { ru: "После спокойной музыки я расслабился.", uz: "Yoqimli musiqadan keyin o‘zimni yengil his qildim." } },
          { voice: "f", text: "Everyone was surprised. The ending was so surprising!", tr: { ru: "Все удивились. Концовка была такой неожиданной!", uz: "Hamma hayron qoldi. Yakuni shunchalik kutilmagan edi!" } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write about a film, concert or day that was exciting, boring or disappointing. What happened? How did you feel? Use at least four -ed or -ing adjectives.",
          ru: "Напишите о фильме, концерте или дне, который был захватывающим, скучным или разочаровывающим. Что произошло? Что вы чувствовали? Используйте минимум четыре прилагательных на -ed или -ing.",
          uz: "Hayajonli, zerikarli yoki hafsalani pir qilgan film, konsert yoki kun haqida yozing. Nima bo‘ldi? O‘zingizni qanday his qildingiz? Kamida to‘rtta -ed yoki -ing sifatidan foydalaning.",
        },
        tips: [
          { en: "For your feelings use -ed: I was bored / excited / surprised.", ru: "Для своих чувств используйте -ed: I was bored / excited / surprised.", uz: "O‘z hissingiz uchun -ed ishlating: I was bored / excited / surprised." },
          { en: "For the film, concert or day use -ing: It was boring / exciting / surprising.", ru: "Для фильма, концерта или дня — -ing: It was boring / exciting / surprising.", uz: "Film, konsert yoki kun uchun -ing: It was boring / exciting / surprising." },
        ],
        model: "Last month I went to a rock concert in Tashkent with my brother. I was really excited because it was my first concert. But the first hour was disappointing: the sound was bad and we couldn't hear the singer. I was a bit bored. Then my favourite band came on stage, and everything changed. Their show was amazing and very exciting. We sang and danced for two hours. At the end we were tired, but very happy.",
        modelTr: {
          ru: "В прошлом месяце я ходил с братом на рок-концерт в Ташкенте. Я был очень взволнован, потому что это был мой первый концерт. Но первый час разочаровал: звук был плохой, и мы не слышали певца. Мне было немного скучно. Потом на сцену вышла моя любимая группа, и всё изменилось. Их шоу было потрясающим и очень захватывающим. Мы пели и танцевали два часа. В конце мы устали, но были очень счастливы.",
          uz: "O‘tgan oy akam bilan Toshkentdagi rok-konsertga bordim. Juda hayajonlangan edim, chunki bu mening birinchi konsertim edi. Lekin birinchi soat hafsalani pir qildi: ovoz yomon edi va xonandani eshitolmadik. Biroz zerikdim. Keyin sahnaga sevimli guruhim chiqdi va hammasi o‘zgardi. Ularning shousi ajoyib va juda hayajonli bo‘ldi. Ikki soat qo‘shiq aytib, raqs tushdik. Oxirida charchadik, lekin juda xursand edik.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-ed-ing-q1", kind: "mc", instr: CHOOSE,
        prompt: "How do you say «Мне скучно / Zerikdim» in English?",
        options: ["I'm boring.", "I'm bored.", "It's bored.", "Me boring."], answer: 1,
        wrong: { 0: { en: "I'm boring = I am a boring person.", ru: "I'm boring = я скучный человек.", uz: "I'm boring = men zerikarli odamman." } },
        hint: { en: "It is your feeling.", ru: "Это ваше чувство.", uz: "Bu sizning hissingiz." },
        why: { en: "Feeling → -ed: I'm bored.", ru: "Чувство → -ed: I'm bored.", uz: "His → -ed: I'm bored." },
      },
      {
        id: "a2-ed-ing-q2", kind: "fill", instr: { en: "Write the correct form: -ed or -ing.", ru: "Напишите правильную форму: -ed или -ing.", uz: "To‘g‘ri shaklni yozing: -ed yoki -ing." },
        prompt: "The last scene was really ___ (frighten). I closed my eyes!",
        answer: ["frightening"],
        tr: { ru: "Последняя сцена была очень страшной. Я закрыл глаза!", uz: "Oxirgi sahna juda qo‘rqinchli edi. Ko‘zimni yumib oldim!" },
        hint: { en: "The scene makes you afraid.", ru: "Сцена вызывает страх.", uz: "Sahna qo‘rquv uyg‘otadi." },
        why: { en: "The thing that causes fear → frightening.", ru: "То, что пугает → frightening.", uz: "Qo‘rqitadigan narsa → frightening." },
      },
      {
        id: "a2-ed-ing-q3", kind: "fix", instr: FIX,
        sentence: "My brother is very interesting in football.",
        at: 4, answer: ["interested"],
        hint: { en: "be + ? + in", ru: "be + ? + in", uz: "be + ? + in" },
        why: { en: "His feeling → interested in football.", ru: "Его чувство → interested in football.", uz: "Uning hissi → interested in football." },
      },
      {
        id: "a2-ed-ing-q4", kind: "listen", instr: LISTEN,
        say: "The documentary was surprising. I didn't know that people lived in Bukhara two thousand years ago.",
        prompt: "What did the speaker think of the documentary?",
        options: ["It was boring.", "It was surprising.", "It was frightening.", "It was tiring."], answer: 1,
        hint: { en: "Listen to the first sentence.", ru: "Слушайте первое предложение.", uz: "Birinchi gapni tinglang." },
        why: { en: "The documentary was surprising: the speaker learnt something unexpected.", ru: "Фильм был неожиданным: говорящий узнал что-то новое.", uz: "Film kutilmagan bo‘ldi: so‘zlovchi yangi narsa bilib oldi." },
      },
      {
        id: "a2-ed-ing-q5", kind: "order", instr: ORDER_Q,
        words: ["Why", "are", "you", "so", "excited?"],
        extra: ["exciting"],
        tr: { ru: "Почему ты так взволнован?", uz: "Nega bunchalik hayajonlangansan?" },
        hint: { en: "Why + are + you + so + -ed?", ru: "Why + are + you + so + -ed?", uz: "Why + are + you + so + -ed?" },
        why: { en: "Why are you so excited? — your feeling, so -ed.", ru: "Why are you so excited? — чувство, поэтому -ed.", uz: "Why are you so excited? — his, shuning uchun -ed." },
      },
    ],
  },
  {
    id: "a2-review-write", level: "a2", unit: "a2-u11", title: "Writing: a review",
    mins: 25, skills: ["writing", "reading", "vocabulary"],
    goal: {
      en: "You will be able to write a short review of a film or series in four paragraphs: what it is, the plot without spoilers, your opinion and a recommendation.",
      ru: "Вы сможете написать короткий отзыв (рецензию) на фильм или сериал из четырёх абзацев: что это, сюжет без спойлеров, ваше мнение и рекомендация.",
      uz: "Siz film yoki serial haqida to‘rt xatboshidan iborat qisqa taqriz yoza olasiz: bu nima, spoylersiz syujet, fikringiz va tavsiyangiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How a review is built", ru: "Как устроен отзыв", uz: "Taqriz qanday tuziladi" },
        body: {
          en: "A good short review has four paragraphs. 1) Introduction: the title, the type of film or series, and where or when you watched it. 2) The plot: where it is set, who the main characters are and how the story starts. Use the present simple: Bobur finds a map… Don't tell the ending! Telling the ending is a spoiler. 3) Your opinion: what you liked (the acting, the music, the story, the special effects) and what you didn't like. Give reasons with because. 4) Recommendation: who will like it, and a rating, for example four stars out of five.",
          ru: "Хороший короткий отзыв состоит из четырёх абзацев. 1) Вступление: название, жанр фильма или сериала, где или когда вы его смотрели. 2) Сюжет: где происходит действие, кто главные герои и с чего начинается история. Используйте Present Simple: Bobur finds a map… Не рассказывайте концовку! Это spoiler (спойлер). 3) Ваше мнение: что понравилось (игра актёров, музыка, история, спецэффекты) и что нет. Объясняйте причины с помощью because. 4) Рекомендация: кому он понравится, и оценка, например four stars out of five (четыре звезды из пяти).",
          uz: "Yaxshi qisqa taqriz to‘rt xatboshidan iborat. 1) Kirish: nomi, film yoki serial turi, uni qayerda yoki qachon ko‘rganingiz. 2) Syujet: voqealar qayerda bo‘ladi, bosh qahramonlar kim va hikoya qanday boshlanadi. Present Simple dan foydalaning: Bobur finds a map… Yakunini aytmang! Bu spoiler (spoyler) bo‘ladi. 3) Fikringiz: nima yoqdi (aktyorlar o‘yini, musiqa, hikoya, maxsus effektlar) va nima yoqmadi. Sababini because bilan tushuntiring. 4) Tavsiya: u kimga yoqadi va baho, masalan four stars out of five (beshdan to‘rt yulduz).",
        },
        rules: [
          { en: "Paragraph 1: [Title] is a [type] from [year/country]. I watched it [where / when].", ru: "Абзац 1: [Title] is a [type] from [год/страна]. I watched it [где / когда].", uz: "1-xatboshi: [Title] is a [type] from [yil/mamlakat]. I watched it [qayerda / qachon]." },
          { en: "Paragraph 2: It is set in [place]. It's about [character] who… — present simple, no ending.", ru: "Абзац 2: It is set in [место] (действие происходит в…). It's about [герой] who… — Present Simple, без концовки.", uz: "2-xatboshi: It is set in [joy] (voqealar … da bo‘ladi). It's about [qahramon] who… — Present Simple, yakunsiz." },
          { en: "Paragraph 3: The best thing about it is… / I really liked… because… / The only problem is…", ru: "Абзац 3: The best thing about it is… (лучшее в нём…) / I really liked… because… / The only problem is… (единственный минус…)", uz: "3-xatboshi: The best thing about it is… (eng yaxshi tomoni…) / I really liked… because… / The only problem is… (yagona kamchiligi…)" },
          { en: "Paragraph 4: I'd recommend it to anyone who likes… / I give it [number] stars out of five.", ru: "Абзац 4: I'd recommend it to anyone who likes… (советую всем, кто любит…) / I give it [число] stars out of five.", uz: "4-xatboshi: I'd recommend it to anyone who likes… (…ni yaxshi ko‘radigan har kimga tavsiya qilaman) / I give it [son] stars out of five." },
        ],
        pattern: "Introduction → Plot (no spoilers!) → Opinion → Recommendation",
      },
      {
        t: "explain",
        head: { en: "Useful language and linking words", ru: "Полезные фразы и связки", uz: "Foydali iboralar va bog‘lovchilar" },
        body: {
          en: "Make your review interesting with strong adjectives: brilliant, funny, moving (it makes you feel sad or emotional), exciting, slow, disappointing. Join your ideas with and, but, because, so and also. Use who for people: a boy who visits his grandparents. Remember the -ed / -ing rule: the film is exciting, I was excited. To recommend, say I'd recommend it to… or I recommend watching it — not «I recommend you to watch». When you don't recommend it: I don't recommend it. / Don't waste your time.",
          ru: "Сделайте отзыв живым с помощью ярких прилагательных: brilliant (блестящий), funny (смешной), moving (трогательный), exciting, slow (затянутый), disappointing. Соединяйте мысли словами and, but, because, so и also. Для людей используйте who: a boy who visits his grandparents (мальчик, который навещает бабушку и дедушку). Помните правило -ed / -ing: the film is exciting, I was excited. Чтобы порекомендовать, скажите I'd recommend it to… или I recommend watching it — а не «I recommend you to watch». Если не советуете: I don't recommend it. / Don't waste your time (не тратьте время).",
          uz: "Taqrizingizni kuchli sifatlar bilan qiziqarli qiling: brilliant (ajoyib), funny (kulgili), moving (ta’sirli), exciting, slow (cho‘zilib ketgan), disappointing. Fikrlarni and, but, because, so va also bilan bog‘lang. Odamlar uchun who ishlating: a boy who visits his grandparents (bobosi va buvisinikiga boradigan bola). -ed / -ing qoidasini esda tuting: the film is exciting, I was excited. Tavsiya qilish uchun I'd recommend it to… yoki I recommend watching it deng — «I recommend you to watch» emas. Tavsiya qilmasangiz: I don't recommend it. / Don't waste your time (vaqtingizni bekorga sarflamang).",
        },
        rules: [
          { en: "set in + place/time: The film is set in Bukhara in 1920.", ru: "set in + место/время: The film is set in Bukhara in 1920 (действие происходит в Бухаре в 1920 году).", uz: "set in + joy/vaqt: The film is set in Bukhara in 1920 (voqealar 1920-yilda Buxoroda bo‘ladi)." },
          { en: "star (verb): It stars Anna Petrova. = Anna Petrova plays the main character.", ru: "star (глагол): It stars Anna Petrova. = Анна Петрова играет главную роль.", uz: "star (fe’l): It stars Anna Petrova. = Anna Petrova bosh rolni o‘ynaydi." },
          { en: "at the end (of the film) = in the last part. Not: in the end of the film.", ru: "at the end (of the film) = в конце фильма. Не «in the end of the film».", uz: "at the end (of the film) = film oxirida. «in the end of the film» emas." },
          { en: "No spoilers: say It has a surprising ending, not what happens.", ru: "Без спойлеров: скажите It has a surprising ending (у него неожиданная концовка), но не рассказывайте, что происходит.", uz: "Spoylersiz: It has a surprising ending (yakuni kutilmagan) deng, lekin nima bo‘lishini aytmang." },
        ],
        pattern: "It's a + type + about + person + who + verb… · I'd recommend it to anyone who likes…",
      },
      {
        t: "examples",
        items: [
          { en: "Summer in Samarkand is a family comedy from 2025.", tr: { ru: "«Лето в Самарканде» — семейная комедия 2025 года.", uz: "«Samarqanddagi yoz» — 2025-yilgi oilaviy komediya." }, hl: "a family comedy" },
          { en: "The film is set in Moscow in the 1990s.", tr: { ru: "Действие фильма происходит в Москве в 1990-е годы.", uz: "Film voqealari 1990-yillarda Moskvada bo‘lib o‘tadi." }, hl: "is set in" },
          {
            en: "It's about a girl who wants to become a singer.", tr: { ru: "Он о девушке, которая хочет стать певицей.", uz: "U xonanda bo‘lishni istaydigan qiz haqida." }, hl: "who wants",
            note: { en: "who + verb: don't add another she: not «who she wants».", ru: "who + глагол: не добавляйте ещё she — не «who she wants».", uz: "who + fe’l: yana she qo‘shmang — «who she wants» emas." },
          },
          { en: "It stars two young actors from Tashkent.", tr: { ru: "Главные роли в нём играют двое молодых актёров из Ташкента.", uz: "Unda Toshkentlik ikki yosh aktyor bosh rollarni o‘ynaydi." }, hl: "stars" },
          { en: "The best thing about the series is the music.", tr: { ru: "Лучшее в этом сериале — музыка.", uz: "Serialning eng yaxshi tomoni — musiqasi." }, hl: "The best thing about" },
          { en: "The acting is brilliant, but the story is a bit slow.", tr: { ru: "Актёры играют блестяще, но история немного затянута.", uz: "Aktyorlar o‘yini ajoyib, lekin hikoya biroz cho‘zilgan." }, hl: "acting" },
          { en: "The only problem is the special effects. They look cheap.", tr: { ru: "Единственный минус — спецэффекты. Они выглядят дёшево.", uz: "Yagona kamchiligi — maxsus effektlar. Ular arzon ko‘rinadi." }, hl: "The only problem is" },
          {
            en: "It has a moving ending, but I won't tell you what happens.", tr: { ru: "У него трогательная концовка, но я не расскажу, что происходит.", uz: "Uning yakuni ta’sirli, lekin nima bo‘lishini aytmayman." }, hl: "I won't tell you",
            note: { en: "This is how to talk about the ending without a spoiler.", ru: "Так можно сказать о концовке без спойлера.", uz: "Yakun haqida spoylersiz shunday gapirish mumkin." },
          },
          { en: "I'd recommend it to anyone who likes history.", tr: { ru: "Я бы посоветовал его всем, кто любит историю.", uz: "Uni tarixni yaxshi ko‘radigan har kimga tavsiya qilardim." }, hl: "I'd recommend it to" },
          { en: "I give it four stars out of five.", tr: { ru: "Я ставлю ему четыре звезды из пяти.", uz: "Men unga beshdan to‘rt yulduz beraman." }, hl: "out of five" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "review", ipa: "/rɪˈvjuː/", pos: "noun", def: { en: "a short text that gives an opinion about a film, book, etc.", ru: "короткий текст с мнением о фильме, книге и т. п. (отзыв, рецензия)", uz: "film, kitob va hokazo haqida fikr bildiradigan qisqa matn (taqriz, sharh)" }, tr: { ru: "отзыв, рецензия", uz: "taqriz, sharh" }, ex: "I always read reviews before I go to the cinema.", exTr: { ru: "Я всегда читаю отзывы, прежде чем идти в кино.", uz: "Kinoga borishdan oldin doim sharhlarni o‘qiyman." } },
          { w: "set in", ipa: "/ˈset ɪn/", pos: "phrase", def: { en: "happening in a certain place or time (about a story)", ru: "о сюжете: действие происходит в определённом месте или времени", uz: "hikoya haqida: voqealar ma’lum joy yoki vaqtda bo‘ladi" }, tr: { ru: "действие происходит в…", uz: "voqealar … da bo‘ladi" }, ex: "The series is set in London.", exTr: { ru: "Действие сериала происходит в Лондоне.", uz: "Serial voqealari Londonda bo‘ladi." } },
          { w: "character", ipa: "/ˈkær.ək.tə/", pos: "noun", def: { en: "a person in a film, book or series", ru: "персонаж фильма, книги или сериала", uz: "film, kitob yoki serialdagi shaxs" }, tr: { ru: "персонаж, герой", uz: "qahramon, personaj" }, ex: "The grandmother is my favourite character.", exTr: { ru: "Бабушка — мой любимый персонаж.", uz: "Buvijon — mening sevimli qahramonim." } },
          { w: "star", ipa: "/stɑː/", pos: "verb", def: { en: "(of a film) to have someone as the main actor", ru: "о фильме: иметь кого-то в главной роли", uz: "film haqida: kimnidir bosh rolda o‘ynatmoq" }, tr: { ru: "в главной роли", uz: "bosh rolda o‘ynamoq" }, ex: "The film stars a famous singer.", exTr: { ru: "В главной роли в фильме — известная певица.", uz: "Filmda bosh rolni mashhur xonanda o‘ynaydi." } },
          { w: "acting", ipa: "/ˈæk.tɪŋ/", pos: "noun", def: { en: "how well the actors play their characters", ru: "то, как играют актёры", uz: "aktyorlarning o‘ynash mahorati" }, tr: { ru: "актёрская игра", uz: "aktyorlik o‘yini" }, ex: "The acting in this film is excellent.", exTr: { ru: "Актёрская игра в этом фильме превосходна.", uz: "Bu filmdagi aktyorlar o‘yini a’lo darajada." } },
          { w: "scene", ipa: "/siːn/", pos: "noun", def: { en: "one short part of a film in one place", ru: "короткая часть фильма в одном месте (сцена)", uz: "filmning bir joyda bo‘ladigan qisqa qismi (sahna)" }, tr: { ru: "сцена", uz: "sahna, lavha" }, ex: "The wedding scene is very funny.", exTr: { ru: "Сцена свадьбы очень смешная.", uz: "To‘y sahnasi juda kulgili." } },
          { w: "special effects", ipa: "/ˌspeʃ.əl ɪˈfekts/", pos: "noun", def: { en: "pictures and sounds made by computers or tricks in a film", ru: "изображения и звуки, созданные компьютером или с помощью трюков", uz: "kompyuter yoki hiyla bilan yaratilgan tasvir va tovushlar" }, tr: { ru: "спецэффекты", uz: "maxsus effektlar" }, ex: "The special effects in the space scenes are amazing.", exTr: { ru: "Спецэффекты в космических сценах потрясающие.", uz: "Koinot sahnalaridagi maxsus effektlar hayratlanarli." } },
          { w: "soundtrack", ipa: "/ˈsaʊnd.træk/", pos: "noun", def: { en: "the music of a film", ru: "музыка из фильма", uz: "film musiqasi" }, tr: { ru: "саундтрек, музыка к фильму", uz: "film musiqasi" }, ex: "I listen to the soundtrack every day.", exTr: { ru: "Я каждый день слушаю музыку из фильма.", uz: "Film musiqasini har kuni tinglayman." } },
          { w: "spoiler", ipa: "/ˈspɔɪ.lə/", pos: "noun", def: { en: "information that tells you the end or a surprise of a story too early", ru: "информация, которая заранее раскрывает концовку или сюрприз", uz: "yakun yoki kutilmagan voqeani oldindan aytib qo‘yadigan ma’lumot" }, tr: { ru: "спойлер", uz: "spoyler" }, ex: "Don't read the comments. There are spoilers!", exTr: { ru: "Не читай комментарии. Там спойлеры!", uz: "Izohlarni o‘qima. U yerda spoylerlar bor!" } },
          { w: "recommend", ipa: "/ˌrek.əˈmend/", pos: "verb", def: { en: "to say that something is good and people should try it", ru: "сказать, что что-то хорошее и стоит попробовать", uz: "biror narsa yaxshi ekanini va uni sinab ko‘rish kerakligini aytmoq" }, tr: { ru: "рекомендовать, советовать", uz: "tavsiya qilmoq" }, ex: "I recommend this series to all my friends.", exTr: { ru: "Я советую этот сериал всем своим друзьям.", uz: "Bu serialni barcha do‘stlarimga tavsiya qilaman." } },
          { w: "brilliant", ipa: "/ˈbrɪl.jənt/", pos: "adjective", def: { en: "very, very good", ru: "очень-очень хороший, блестящий", uz: "juda-juda yaxshi, ajoyib" }, tr: { ru: "блестящий, отличный", uz: "ajoyib" }, ex: "The main actor is brilliant.", exTr: { ru: "Главный актёр великолепен.", uz: "Bosh rol ijrochisi ajoyib." } },
          { w: "moving", ipa: "/ˈmuː.vɪŋ/", pos: "adjective", def: { en: "making you feel strong emotions, often sadness", ru: "вызывающий сильные чувства, часто грусть; трогательный", uz: "kuchli his, ko‘pincha qayg‘u uyg‘otadigan; ta’sirli" }, tr: { ru: "трогательный", uz: "ta’sirli" }, ex: "It's a moving story about a father and his son.", exTr: { ru: "Это трогательная история об отце и сыне.", uz: "Bu ota va o‘g‘il haqidagi ta’sirli hikoya." } },
          { w: "slow", ipa: "/sləʊ/", pos: "adjective", def: { en: "(of a story) with not much action; it doesn't move fast", ru: "о сюжете: мало действия, затянутый", uz: "hikoya haqida: voqea kam, cho‘zilib ketgan" }, tr: { ru: "медленный, затянутый", uz: "sekin, cho‘zilgan" }, ex: "The first episode is a bit slow.", exTr: { ru: "Первая серия немного затянута.", uz: "Birinchi qism biroz cho‘zilgan." } },
        ],
      },
      {
        t: "reading",
        title: "Review: Summer in Samarkand ★★★★☆",
        text: "Summer in Samarkand is a family comedy from 2025. I watched it at the cinema last weekend with my cousins.\n\nThe film is set in Samarkand during the summer holidays. It's about Bobur, a twelve-year-old boy from London who visits his grandparents for the first time. He doesn't speak Uzbek, so at first he is bored and unhappy. Then he finds an old map in his grandfather's garden, and a funny adventure begins.\n\nThe best thing about the film is the acting. The young actor who plays Bobur is brilliant, and the grandmother is the funniest character. The city looks beautiful, and the soundtrack is great too. The only problem is the middle part, which is a bit slow.\n\nIt has a surprising and moving ending, but I won't tell you what happens: you need to see it! I'd recommend Summer in Samarkand to families and to anyone who likes warm, funny stories. I give it four stars out of five.",
        tr: {
          ru: "«Лето в Самарканде» — семейная комедия 2025 года. Я смотрел её в кинотеатре в прошлые выходные с двоюродными братьями. Действие фильма происходит в Самарканде во время летних каникул. Это история о Бобуре, двенадцатилетнем мальчике из Лондона, который впервые приезжает к бабушке и дедушке. Он не говорит по-узбекски, поэтому сначала ему скучно и грустно. Потом он находит старую карту в саду у дедушки, и начинается весёлое приключение. Лучшее в фильме — игра актёров. Юный актёр в роли Бобура великолепен, а бабушка — самый смешной персонаж. Город выглядит красиво, и музыка тоже отличная. Единственный минус — середина фильма немного затянута. У фильма неожиданная и трогательная концовка, но я не скажу, что происходит: вам нужно это увидеть! Я бы посоветовал «Лето в Самарканде» семьям и всем, кто любит тёплые смешные истории. Ставлю четыре звезды из пяти.",
          uz: "«Samarqanddagi yoz» — 2025-yilgi oilaviy komediya. Uni o‘tgan dam olish kunlari amakivachchalarim bilan kinoteatrda ko‘rdim. Film voqealari yozgi ta’til paytida Samarqandda bo‘lib o‘tadi. Bu Londonlik o‘n ikki yoshli bola Bobur haqida, u birinchi marta bobosi va buvisinikiga keladi. U o‘zbekcha gapirmaydi, shuning uchun avvaliga zerikadi va xafa bo‘ladi. Keyin bobosining bog‘idan eski xarita topadi va kulgili sarguzasht boshlanadi. Filmning eng yaxshi tomoni — aktyorlar o‘yini. Bobur rolini o‘ynagan yosh aktyor ajoyib, buvisi esa eng kulgili qahramon. Shahar chiroyli ko‘rinadi, musiqasi ham zo‘r. Yagona kamchiligi — o‘rta qismi biroz cho‘zilgan. Filmning yakuni kutilmagan va ta’sirli, lekin nima bo‘lishini aytmayman: uni o‘zingiz ko‘rishingiz kerak! «Samarqanddagi yoz»ni oilalarga va iliq, kulgili hikoyalarni yaxshi ko‘radigan har kimga tavsiya qilardim. Unga beshdan to‘rt yulduz beraman.",
        },
        note: {
          en: "Look at the four paragraphs: introduction, plot, opinion, recommendation. The plot is in the present simple, and there are no spoilers.",
          ru: "Обратите внимание на четыре абзаца: вступление, сюжет, мнение, рекомендация. Сюжет — в Present Simple, и спойлеров нет.",
          uz: "To‘rt xatboshiga e’tibor bering: kirish, syujet, fikr, tavsiya. Syujet Present Simple da yozilgan va spoyler yo‘q.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "The film tells about a boy from London.", right: "The film is about a boy from London.",
            why: { en: "«Фильм рассказывает о…» = The film is about… (or The film tells the story of…).", ru: "«Фильм рассказывает о…» = The film is about… (или The film tells the story of…).", uz: "«Film … haqida hikoya qiladi» = The film is about… (yoki The film tells the story of…)." },
          },
          {
            wrong: "I recommend you to watch this film.", right: "I recommend this film. / I recommend watching this film.",
            why: { en: "recommend is not used like advise or want: say recommend + thing or recommend + -ing.", ru: "recommend не строится как «советую тебе посмотреть»: recommend + что-то или recommend + -ing.", uz: "recommend «senga ko‘rishni maslahat beraman» kabi tuzilmaydi: recommend + narsa yoki recommend + -ing." },
          },
          {
            wrong: "In the end of the film, they go back to London.", right: "At the end of the film, they go back to London.",
            why: { en: "at the end of + something. (And maybe this sentence is a spoiler!)", ru: "at the end of + что-то. (А ещё это, возможно, спойлер!)", uz: "at the end of + narsa. (Balki bu gap spoyler hamdir!)" },
          },
          {
            wrong: "It's about a girl who she wants to be a singer.", right: "It's about a girl who wants to be a singer.",
            why: { en: "who already means the girl, so don't add she.", ru: "who уже обозначает девушку, поэтому she не нужно.", uz: "who allaqachon qizni bildiradi, shuning uchun she kerak emas." },
          },
          {
            wrong: "The actors was brilliant.", right: "The actors were brilliant.",
            why: { en: "actors is plural → were.", ru: "actors — множественное число → were.", uz: "actors — ko‘plik → were." },
          },
          {
            wrong: "The film is in Bukhara in 1920.", right: "The film is set in Bukhara in 1920.",
            why: { en: "For the place and time of a story, use be set in.", ru: "О месте и времени действия говорят be set in.", uz: "Voqea joyi va vaqti haqida be set in ishlatiladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-review-write-e1", kind: "match",
          instr: { en: "Match each paragraph of the review with its job.", ru: "Соедините абзацы отзыва с их задачей.", uz: "Taqrizning har bir xatboshisini uning vazifasi bilan moslang." },
          pairs: [
            { en: "Paragraph 1", m: { en: "title, type and when I watched it", ru: "название, жанр и когда я смотрел", uz: "nomi, turi va qachon ko‘rganim" } },
            { en: "Paragraph 2", m: { en: "the place and the start of the story", ru: "место действия и начало истории", uz: "voqea joyi va hikoyaning boshlanishi" } },
            { en: "Paragraph 3", m: { en: "what was good and what was bad", ru: "что было хорошо, а что плохо", uz: "nima yaxshi, nima yomon bo‘lgani" } },
            { en: "Paragraph 4", m: { en: "who should watch it and the stars", ru: "кому стоит посмотреть и оценка в звёздах", uz: "kim ko‘rishi kerak va yulduzlar bahosi" } },
          ],
          hint: { en: "Introduction → plot → opinion → recommendation.", ru: "Вступление → сюжет → мнение → рекомендация.", uz: "Kirish → syujet → fikr → tavsiya." },
          why: { en: "This four-part plan works for any film or series review.", ru: "Этот план из четырёх частей подходит для отзыва на любой фильм или сериал.", uz: "Bu to‘rt qismli reja har qanday film yoki serial taqrizi uchun mos." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-write-e2", kind: "mc", instr: CHOOSE,
          prompt: "What kind of film is Summer in Samarkand?",
          options: ["a horror film", "a documentary", "a family comedy", "an action film"], answer: 2,
          hint: { en: "Look at the first sentence.", ru: "Посмотрите на первое предложение.", uz: "Birinchi gapga qarang." },
          why: { en: "Summer in Samarkand is a family comedy from 2025.", ru: "Summer in Samarkand is a family comedy from 2025.", uz: "Summer in Samarkand is a family comedy from 2025." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-write-e3", kind: "mc", instr: CHOOSE,
          prompt: "Why is Bobur bored and unhappy at first?",
          options: ["He doesn't like his grandparents.", "He doesn't speak Uzbek.", "He lost his map.", "It is too hot in Samarkand."], answer: 1,
          hint: { en: "Find the word so in paragraph 2.", ru: "Найдите слово so во втором абзаце.", uz: "2-xatboshida so so‘zini toping." },
          why: { en: "He doesn't speak Uzbek, so at first he is bored and unhappy.", ru: "Он не говорит по-узбекски, поэтому сначала ему скучно и грустно.", uz: "U o‘zbekcha gapirmaydi, shuning uchun avvaliga zerikadi va xafa bo‘ladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-write-e4", kind: "mc", instr: CHOOSE,
          prompt: "What didn't the writer like?",
          options: ["the acting", "the soundtrack", "the middle part of the film", "the grandmother"], answer: 2,
          wrong: {
            0: { en: "The writer says the acting is the best thing.", ru: "Автор пишет, что игра актёров — лучшее в фильме.", uz: "Muallif aktyorlar o‘yini eng yaxshi tomoni deydi." },
            3: { en: "The grandmother is the funniest character: the writer likes her.", ru: "Бабушка — самый смешной персонаж, она автору нравится.", uz: "Buvi — eng kulgili qahramon, u muallifga yoqadi." },
          },
          hint: { en: "Look for The only problem is…", ru: "Найдите The only problem is…", uz: "The only problem is… ni toping." },
          why: { en: "The only problem is the middle part, which is a bit slow.", ru: "Единственный минус — середина, она немного затянута.", uz: "Yagona kamchiligi — o‘rta qismi, u biroz cho‘zilgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-write-e5", kind: "multi", instr: { en: "Choose all the things the writer tells us.", ru: "Выберите всё, о чём рассказывает автор.", uz: "Muallif aytgan barcha narsalarni tanlang." },
          prompt: "In the review, the writer…",
          options: [
            "says where the film is set.",
            "tells us what happens at the end.",
            "gives a reason why the film is good.",
            "says who will like the film.",
            "gives a rating.",
            "says how much the ticket cost.",
          ],
          answer: [0, 2, 3, 4],
          hint: { en: "A good review has no spoilers.", ru: "В хорошем отзыве нет спойлеров.", uz: "Yaxshi taqrizda spoyler bo‘lmaydi." },
          why: { en: "The writer says the ending is surprising but doesn't tell us what happens. There is nothing about the ticket price.", ru: "Автор говорит, что концовка неожиданная, но не рассказывает, что происходит. О цене билета ничего нет.", uz: "Muallif yakun kutilmagan deydi, lekin nima bo‘lishini aytmaydi. Chipta narxi haqida hech narsa yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-write-e6", kind: "mc", instr: CHOOSE,
          prompt: "Which tense do we usually use to tell the plot in a review?",
          options: ["present simple: Bobur finds a map.", "future: Bobur will find a map.", "present perfect: Bobur has found a map."], answer: 0,
          hint: { en: "Look at paragraph 2 of the model.", ru: "Посмотрите на второй абзац образца.", uz: "Namunaning 2-xatboshisiga qarang." },
          why: { en: "Stories in reviews are usually told in the present simple.", ru: "Сюжет в отзывах обычно пересказывают в Present Simple.", uz: "Taqrizlarda syujet odatda Present Simple da aytiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-write-e7", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "The series is ___ in Tashkent in the 1970s.",
          answer: ["set"],
          tr: { ru: "Действие сериала происходит в Ташкенте в 1970-е.", uz: "Serial voqealari 1970-yillarda Toshkentda bo‘ladi." },
          hint: { en: "be ___ in + place and time", ru: "be ___ in + место и время", uz: "be ___ in + joy va vaqt" },
          why: { en: "be set in = the story happens there.", ru: "be set in = действие происходит там.", uz: "be set in = voqea o‘sha yerda bo‘ladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-write-e8", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "I'd ___ this film to anyone who likes music.",
          answer: ["recommend"],
          tr: { ru: "Я бы посоветовал этот фильм всем, кто любит музыку.", uz: "Bu filmni musiqani yaxshi ko‘radigan har kimga tavsiya qilardim." },
          hint: { en: "To say «it's good, you should see it».", ru: "Глагол со значением «советую посмотреть».", uz: "«Ko‘rishni maslahat beraman» ma’nosidagi fe’l." },
          why: { en: "I'd recommend it to + people.", ru: "I'd recommend it to + люди.", uz: "I'd recommend it to + odamlar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-write-e9", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "It isn't perfect, so I give it three stars ___ of five.",
          answer: ["out"],
          tr: { ru: "Он не идеален, поэтому я ставлю ему три звезды из пяти.", uz: "U mukammal emas, shuning uchun unga beshdan uch yulduz beraman." },
          hint: { en: "three ___ of five", ru: "three ___ of five", uz: "three ___ of five" },
          why: { en: "out of five = from a maximum of five.", ru: "out of five = из пяти возможных.", uz: "out of five = beshtadan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-write-e10", kind: "fix", instr: FIX,
          sentence: "The film tells about a family from Bukhara.",
          at: 2, answer: ["is"],
          hint: { en: "film + be + about", ru: "film + be + about", uz: "film + be + about" },
          why: { en: "The film is about a family from Bukhara.", ru: "The film is about a family from Bukhara.", uz: "The film is about a family from Bukhara." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-write-e11", kind: "fix", instr: FIX,
          sentence: "In the end of the first episode, there is a big surprise.",
          at: 0, answer: ["At"],
          hint: { en: "Which preposition goes with the end of…?", ru: "Какой предлог с the end of…?", uz: "the end of… bilan qaysi predlog keladi?" },
          why: { en: "at the end of + something.", ru: "at the end of + что-то.", uz: "at the end of + narsa." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-write-e12", kind: "fix", instr: FIX,
          sentence: "I recommend this series to anyone who like history.",
          at: 7, answer: ["likes"],
          hint: { en: "anyone = one person (he/she).", ru: "anyone — как один человек (he/she).", uz: "anyone — bitta odam kabi (he/she)." },
          why: { en: "anyone who likes: anyone takes a singular verb with -s.", ru: "anyone who likes: после anyone глагол в единственном числе, с -s.", uz: "anyone who likes: anyone dan keyin fe’l birlikda, -s bilan keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-write-e13", kind: "order", instr: ORDER,
          words: ["It's", "a", "comedy", "about", "a", "family", "from", "Bukhara."],
          tr: { ru: "Это комедия о семье из Бухары.", uz: "Bu Buxorolik oila haqidagi komediya." },
          hint: { en: "It's a + type + about + who.", ru: "It's a + жанр + about + о ком.", uz: "It's a + tur + about + kim haqida." },
          why: { en: "It's a comedy about a family from Bukhara. — a perfect first sentence for paragraph 2.", ru: "It's a comedy about a family from Bukhara. — отличное начало абзаца о сюжете.", uz: "It's a comedy about a family from Bukhara. — syujet xatboshisi uchun ajoyib boshlanish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-write-e14", kind: "listen", instr: LISTEN,
          say: "I saw The Silent River last week. The actors are good, but the plot is very slow and the ending is disappointing. I don't recommend it. Two stars out of five.",
          prompt: "What is the speaker's opinion?",
          options: ["It's brilliant. Watch it!", "It isn't very good. Don't watch it.", "The ending is the best part.", "The actors are terrible."], answer: 1,
          wrong: {
            2: { en: "The speaker says the ending is disappointing.", ru: "Говорящий говорит, что концовка разочаровывает.", uz: "So‘zlovchi yakun hafsalani pir qiladi deydi." },
            3: { en: "The speaker says the actors are good.", ru: "Говорящий говорит, что актёры хорошие.", uz: "So‘zlovchi aktyorlar yaxshi deydi." },
          },
          hint: { en: "Listen for recommend and the stars.", ru: "Слушайте recommend и количество звёзд.", uz: "recommend va yulduzlar sonini tinglang." },
          why: { en: "I don't recommend it. Two stars out of five.", ru: "I don't recommend it — не советует. Две звезды из пяти.", uz: "I don't recommend it — tavsiya qilmaydi. Beshdan ikki yulduz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-write-e15", kind: "dict", instr: DICT,
          say: "I'd recommend it to anyone who likes comedies.",
          answer: ["I'd recommend it to anyone who likes comedies.", "I would recommend it to anyone who likes comedies."],
          hint: { en: "I'd = I would. recommend has one c and two m's.", ru: "I'd = I would. В recommend одна c и две m.", uz: "I'd = I would. recommend da bitta c va ikkita m." },
          why: { en: "A typical last sentence for a review.", ru: "Типичное последнее предложение отзыва.", uz: "Taqrizning odatiy so‘nggi gapi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat these review sentences. Then say them about a film you know.",
          ru: "Послушайте и повторите эти фразы из отзыва. Потом скажите их о фильме, который знаете вы.",
          uz: "Taqrizdagi bu gaplarni tinglang va takrorlang. Keyin ularni o‘zingiz bilgan film haqida ayting.",
        },
        lines: [
          { voice: "f", text: "It's a family comedy from 2025.", tr: { ru: "Это семейная комедия 2025 года.", uz: "Bu 2025-yilgi oilaviy komediya." } },
          { voice: "m", text: "It's set in Samarkand during the summer holidays.", tr: { ru: "Действие происходит в Самарканде во время летних каникул.", uz: "Voqealar yozgi ta’tilda Samarqandda bo‘ladi." } },
          { voice: "f2", text: "The best thing about it is the acting.", tr: { ru: "Лучшее в нём — игра актёров.", uz: "Uning eng yaxshi tomoni — aktyorlar o‘yini." } },
          { voice: "m2", text: "The only problem is that the middle part is slow.", tr: { ru: "Единственный минус — середина затянута.", uz: "Yagona kamchiligi — o‘rta qismi cho‘zilgan." } },
          { voice: "f", text: "I'd recommend it to anyone who likes funny stories.", tr: { ru: "Я бы посоветовал его всем, кто любит смешные истории.", uz: "Uni kulgili hikoyalarni yaxshi ko‘radigan har kimga tavsiya qilardim." } },
        ],
      },
      {
        t: "write", min: 80,
        prompt: {
          en: "Write a review of a film or series you saw recently for a student website. Use four paragraphs: introduction, plot (no spoilers!), your opinion with reasons, and a recommendation with stars out of five.",
          ru: "Напишите для студенческого сайта отзыв о фильме или сериале, который вы недавно посмотрели. Четыре абзаца: вступление, сюжет (без спойлеров!), ваше мнение с причинами и рекомендация с оценкой из пяти звёзд.",
          uz: "Talabalar sayti uchun yaqinda ko‘rgan film yoki serialingiz haqida taqriz yozing. To‘rt xatboshi: kirish, syujet (spoylersiz!), sabablari bilan fikringiz va beshdan yulduzlar bahosi bilan tavsiya.",
        },
        tips: [
          { en: "Tell the plot in the present simple and stop before the ending.", ru: "Пересказывайте сюжет в Present Simple и остановитесь до концовки.", uz: "Syujetni Present Simple da aytib bering va yakunidan oldin to‘xtang." },
          { en: "Give reasons: I liked… because… / The only problem is…", ru: "Объясняйте: I liked… because… / The only problem is…", uz: "Sababini ayting: I liked… because… / The only problem is…" },
          { en: "Use -ing adjectives for the film (exciting, moving) and -ed for your feelings (I was surprised).", ru: "Прилагательные на -ing — о фильме (exciting, moving), на -ed — о ваших чувствах (I was surprised).", uz: "-ing sifatlar — film haqida (exciting, moving), -ed — sizning hissingiz haqida (I was surprised)." },
        ],
        model: "Night Train is a new Russian series about a mystery on a train. I watched all eight episodes online last month.\n\nThe series is set on a train from Moscow to Tashkent. It's about Anna, a young police officer who is travelling home for the holidays. On the first night a famous singer disappears, and Anna has to find her before the train arrives.\n\nThe best thing about Night Train is the plot, because every episode ends with a surprise. The acting is brilliant, and the soundtrack is exciting. The only problem is episode five, which is a bit slow.\n\nThe ending was very surprising, but I won't tell you anything! I'd recommend this series to anyone who likes mysteries. I give it four stars out of five.",
        modelTr: {
          ru: "«Ночной поезд» — новый российский сериал о загадочной истории в поезде. Я посмотрел все восемь серий онлайн в прошлом месяце. Действие сериала происходит в поезде из Москвы в Ташкент. Это история об Анне, молодой сотруднице полиции, которая едет домой на каникулы. В первую же ночь пропадает известная певица, и Анна должна найти её до прибытия поезда. Лучшее в «Ночном поезде» — сюжет, потому что каждая серия заканчивается сюрпризом. Актёры играют блестяще, а музыка захватывающая. Единственный минус — пятая серия, она немного затянута. Концовка меня очень удивила, но я ничего не расскажу! Я бы посоветовал этот сериал всем, кто любит детективы. Ставлю четыре звезды из пяти.",
          uz: "«Tungi poyezd» — poyezddagi sirli voqea haqidagi yangi rus seriali. Uning sakkizta qismini ham o‘tgan oy internetda ko‘rdim. Serial voqealari Moskvadan Toshkentga ketayotgan poyezdda bo‘ladi. Bu ta’tilga uyiga ketayotgan yosh politsiyachi Anna haqida. Birinchi kechasiyoq mashhur xonanda g‘oyib bo‘ladi va Anna uni poyezd yetib kelguncha topishi kerak. «Tungi poyezd»ning eng yaxshi tomoni — syujeti, chunki har bir qism kutilmagan voqea bilan tugaydi. Aktyorlar o‘yini ajoyib, musiqasi hayajonli. Yagona kamchiligi — beshinchi qism, u biroz cho‘zilgan. Yakuni juda kutilmagan bo‘ldi, lekin hech narsa aytmayman! Bu serialni sirli hikoyalarni yaxshi ko‘radigan har kimga tavsiya qilardim. Unga beshdan to‘rt yulduz beraman.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-review-write-q1", kind: "mc", instr: CHOOSE,
        prompt: "What is the best order for the parts of a review?",
        options: [
          "opinion → plot → introduction → recommendation",
          "introduction → plot → opinion → recommendation",
          "recommendation → opinion → plot → introduction",
          "plot → recommendation → introduction → opinion",
        ], answer: 1,
        hint: { en: "Start by saying what the film is.", ru: "Начните с того, что это за фильм.", uz: "Film nima ekanini aytishdan boshlang." },
        why: { en: "Introduction → plot → opinion → recommendation.", ru: "Вступление → сюжет → мнение → рекомендация.", uz: "Kirish → syujet → fikr → tavsiya." },
      },
      {
        id: "a2-review-write-q2", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is a spoiler?",
        options: [
          "The film has a surprising ending.",
          "At the end, Anna finds out that her brother is the thief.",
          "The film is set in Moscow.",
          "The music is brilliant.",
        ], answer: 1,
        hint: { en: "A spoiler tells you the end or the big surprise.", ru: "Спойлер раскрывает концовку или главный сюрприз.", uz: "Spoyler yakunni yoki asosiy kutilmagan voqeani ochib beradi." },
        why: { en: "It tells you what happens at the end. Don't write this in a review!", ru: "Здесь раскрыто, что происходит в конце. Не пишите так в отзыве!", uz: "Bu yerda oxirida nima bo‘lishi aytilgan. Taqrizda bunday yozmang!" },
      },
      {
        id: "a2-review-write-q3", kind: "fill", instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "The story is ___ in a small village near Samarkand.",
        answer: ["set"],
        tr: { ru: "Действие истории происходит в маленьком селе возле Самарканда.", uz: "Hikoya voqealari Samarqand yaqinidagi kichik qishloqda bo‘ladi." },
        hint: { en: "be ___ in + place", ru: "be ___ in + место", uz: "be ___ in + joy" },
        why: { en: "be set in = the story happens in this place.", ru: "be set in = действие происходит в этом месте.", uz: "be set in = voqea shu joyda bo‘ladi." },
      },
      {
        id: "a2-review-write-q4", kind: "fix", instr: FIX,
        sentence: "The actors was brilliant and the music was moving.",
        at: 2, answer: ["were"],
        hint: { en: "actors = more than one.", ru: "actors — больше одного.", uz: "actors — bittadan ko‘p." },
        why: { en: "Plural subject → were.", ru: "Подлежащее во множественном числе → were.", uz: "Ega ko‘plikda → were." },
      },
      {
        id: "a2-review-write-q5", kind: "order", instr: ORDER_Q,
        words: ["What", "is", "the", "series", "about?"],
        tr: { ru: "О чём этот сериал?", uz: "Bu serial nima haqida?" },
        hint: { en: "What + is + the series + about?", ru: "What + is + the series + about?", uz: "What + is + the series + about?" },
        why: { en: "What is it about? — about goes to the end of the question.", ru: "What is it about? — about уходит в конец вопроса.", uz: "What is it about? — about so‘roq gap oxiriga o‘tadi." },
      },
    ],
  },
];
