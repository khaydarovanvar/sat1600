/* English Academy · unit b1-u3 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "b1-usedto-would", level: "b1", unit: "b1-u3", title: "used to and would",
    mins: 20, skills: ["grammar", "listening", "writing"],
    goal: {
      en: "You will be able to talk about past habits and past states with used to and would, use didn't use to and Did you use to…? correctly, and know when would is NOT possible.",
      ru: "Вы научитесь рассказывать о привычках и состояниях в прошлом с помощью used to и would, правильно употреблять didn't use to и Did you use to…?, а также поймёте, когда would использовать НЕЛЬЗЯ.",
      uz: "Siz used to va would yordamida o‘tmishdagi odatlar va holatlar haqida gapirishni, didn't use to va Did you use to…? shakllarini to‘g‘ri ishlatishni o‘rganasiz hamda would qachon ishlatilMASligini bilib olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "used to + base verb: it was true, but not now", ru: "used to + начальная форма: так было, но теперь нет", uz: "used to + fe’lning asosiy shakli: shunday edi, lekin hozir emas" },
        body: {
          en: "We use used to + the base verb for past habits (things we did again and again) and past states (things that were true for a long time) that are no longer true. I used to play football every day (a habit — I don't now). We used to live in Bukhara (a state — we live somewhere else now). Used to has no present form: for habits now, use the Present Simple with usually. It is pronounced /ˈjuːs.tə/, with an s sound, not a z sound.",
          ru: "Used to + начальная форма глагола описывает привычки в прошлом (то, что делали много раз) и состояния в прошлом (то, что долго было правдой), которых сейчас уже нет. В русском это часто передаётся словом «раньше»: I used to play football every day — раньше я каждый день играл в футбол (сейчас нет). We used to live in Bukhara — раньше мы жили в Бухаре. У used to нет формы настоящего времени: о привычках сейчас говорят в Present Simple с usually. Произносится /ˈjuːs.tə/ — со звуком «с», а не «з».",
          uz: "Used to + fe’lning asosiy shakli o‘tmishdagi odatlarni (ko‘p marta qilingan ishlarni) va o‘tmishdagi holatlarni (uzoq vaqt to‘g‘ri bo‘lgan narsalarni) bildiradi, ular hozir endi yo‘q. O‘zbek tilida bu ko‘pincha “ilgari …ar edim” shakliga to‘g‘ri keladi: I used to play football every day — ilgari har kuni futbol o‘ynar edim (hozir o‘ynamayman). We used to live in Bukhara — ilgari Buxoroda yashar edik. Used to ning hozirgi zamon shakli yo‘q: hozirgi odatlar uchun usually bilan Present Simple ishlatiladi. Talaffuzi /ˈjuːs.tə/ — “z” emas, “s” tovushi bilan.",
        },
        rules: [
          {
            en: "+ I / you / he / she / we / they + used to + verb: She used to wear glasses.",
            ru: "+ I / you / he / she / we / they + used to + глагол (форма одна для всех лиц): She used to wear glasses.",
            uz: "+ I / you / he / she / we / they + used to + fe’l (barcha shaxslar uchun bir xil): She used to wear glasses.",
          },
          {
            en: "− didn't use to + verb (no -d after did!): I didn't use to like coffee. You can also say: I never used to like coffee.",
            ru: "− didn't use to + глагол (после did буква -d пропадает!): I didn't use to like coffee. Можно также: I never used to like coffee.",
            uz: "− didn't use to + fe’l (did dan keyin -d yo‘qoladi!): I didn't use to like coffee. Shunday ham deyish mumkin: I never used to like coffee.",
          },
          {
            en: "? Did + subject + use to + verb …?: Did you use to walk to school? — Yes, I did. / No, I didn't.",
            ru: "? Did + подлежащее + use to + глагол …?: Did you use to walk to school? — Yes, I did. / No, I didn't.",
            uz: "? Did + ega + use to + fe’l …?: Did you use to walk to school? — Yes, I did. / No, I didn't.",
          },
          {
            en: "NOT for one action or an exact number of times: I went to Moscow in 2019 (not I used to go to Moscow in 2019).",
            ru: "НЕ для однократного действия или точного числа раз: I went to Moscow in 2019 (а не I used to go to Moscow in 2019).",
            uz: "Bir martalik ish yoki aniq necha marta bo‘lgani uchun EMAS: I went to Moscow in 2019 (I used to go to Moscow in 2019 emas).",
          },
        ],
        pattern: "used to + verb · didn't use to + verb · Did … use to + verb?",
      },
      {
        t: "explain",
        head: { en: "would: repeated actions in a story about the past", ru: "would: повторяющиеся действия в рассказе о прошлом", uz: "would: o‘tmish haqidagi hikoyada takrorlangan ishlar" },
        body: {
          en: "Would + base verb can also describe repeated past actions. It sounds warm and nostalgic, so it is common when people tell stories about their childhood. Usually the speaker first sets the scene with used to or a time phrase (When I was a child…, Every summer…), and then continues with would: Every summer we used to go to my grandparents' village. We would swim in the river and my grandfather would tell us stories. BUT would is only for actions. For states — be, have (= own), live, like, love, know, believe, think (= believe) — you must use used to or the Past Simple. I used to have a bike, NOT I would have a bike.",
          ru: "Would + начальная форма тоже описывает повторяющиеся действия в прошлом. Это звучит тепло и ностальгически, как русское «бывало»: так часто рассказывают о детстве. Обычно сначала задают картину с помощью used to или выражения времени (When I was a child…, Every summer…), а потом продолжают с would: Every summer we used to go to my grandparents' village. We would swim in the river and my grandfather would tell us stories. НО would — только для действий. Для состояний — be, have (= иметь), live, like, love, know, believe, think (= считать) — нужен used to или Past Simple. I used to have a bike, а НЕ I would have a bike.",
          uz: "Would + fe’lning asosiy shakli ham o‘tmishda takrorlangan ishlarni bildiradi. U iliq, sog‘inch bilan eslash ohangiga ega, shuning uchun bolalik haqidagi hikoyalarda ko‘p ishlatiladi. Odatda avval used to yoki vaqt iborasi bilan manzara chiziladi (When I was a child…, Every summer…), keyin would bilan davom ettiriladi: Every summer we used to go to my grandparents' village. We would swim in the river and my grandfather would tell us stories. LEKIN would faqat harakatlar uchun. Holatlar uchun — be, have (= ega bo‘lmoq), live, like, love, know, believe, think (= deb hisoblamoq) — used to yoki Past Simple kerak. I used to have a bike to‘g‘ri, I would have a bike esa XATO.",
        },
        rules: [
          {
            en: "Actions (play, go, cook, tell, swim, visit): used to ✔ would ✔ — We would play outside until dark.",
            ru: "Действия (play, go, cook, tell, swim, visit): used to ✔ would ✔ — We would play outside until dark.",
            uz: "Harakatlar (play, go, cook, tell, swim, visit): used to ✔ would ✔ — We would play outside until dark.",
          },
          {
            en: "States (be, have, live, like, love, know): used to ✔ would ✘ — He used to be very shy.",
            ru: "Состояния (be, have, live, like, love, know): used to ✔ would ✘ — He used to be very shy.",
            uz: "Holatlar (be, have, live, like, love, know): used to ✔ would ✘ — He used to be very shy.",
          },
          {
            en: "In speech, would is often short: we'd, she'd, they'd. We'd sit in the yard for hours.",
            ru: "В речи would часто сокращается: we'd, she'd, they'd. We'd sit in the yard for hours.",
            uz: "Og‘zaki nutqda would ko‘pincha qisqartiriladi: we'd, she'd, they'd. We'd sit in the yard for hours.",
          },
          {
            en: "Questions and negatives about past habits normally use used to, not would: Did you use to…? not Would you…?",
            ru: "В вопросах и отрицаниях о прошлых привычках обычно используют used to, а не would: Did you use to…?, а не Would you…?",
            uz: "O‘tmishdagi odatlar haqidagi so‘roq va inkor gaplarda odatda would emas, used to ishlatiladi: Would you…? emas, Did you use to…?",
          },
          {
            en: "The Past Simple is always possible too: Every summer we went to the village.",
            ru: "Past Simple тоже всегда возможен: Every summer we went to the village.",
            uz: "Past Simple ham doim ishlatilishi mumkin: Every summer we went to the village.",
          },
        ],
        pattern: "action → used to / would · state → used to only",
      },
      {
        t: "examples",
        items: [
          { en: "I used to play football in the street every evening.", tr: { ru: "Раньше я каждый вечер играл в футбол на улице.", uz: "Ilgari har kuni kechqurun ko‘chada futbol o‘ynar edim." }, hl: "used to play" },
          {
            en: "We used to live in a small flat near Chorsu Bazaar.", tr: { ru: "Раньше мы жили в маленькой квартире рядом с базаром Чорсу.", uz: "Ilgari Chorsu bozori yaqinidagi kichkina kvartirada yashar edik." }, hl: "used to live",
            note: { en: "live is a state, so would is not possible here.", ru: "live — состояние, поэтому would здесь невозможен.", uz: "live — holat, shuning uchun bu yerda would ishlatib bo‘lmaydi." },
          },
          { en: "My grandmother would bake bread in the tandoor every Friday.", tr: { ru: "Бабушка, бывало, каждую пятницу пекла хлеб в тандыре.", uz: "Buvim har juma kuni tandirda non yopar edilar." }, hl: "would bake" },
          { en: "I didn't use to like vegetables, but now I eat them every day.", tr: { ru: "Раньше я не любил овощи, а теперь ем их каждый день.", uz: "Ilgari sabzavotlarni yoqtirmas edim, endi esa ularni har kuni yeyman." }, hl: "didn't use to like" },
          { en: "Did you use to walk to school when you were little?", tr: { ru: "Ты в детстве ходил в школу пешком?", uz: "Kichikligingda maktabga piyoda borarmiding?" }, hl: "Did you use to walk" },
          {
            en: "When we were children, we'd play outside until it got dark.", tr: { ru: "Когда мы были детьми, мы, бывало, играли на улице до темноты.", uz: "Bolaligimizda qorong‘i tushguncha tashqarida o‘ynar edik." }, hl: "we'd play",
            note: { en: "we'd = we would. In a story, it shows a repeated action.", ru: "we'd = we would. В рассказе это повторяющееся действие.", uz: "we'd = we would. Hikoyada bu takrorlangan harakatni bildiradi." },
          },
          { en: "My father used to be very strict, but he's much calmer now.", tr: { ru: "Раньше мой отец был очень строгим, но сейчас он гораздо спокойнее.", uz: "Ilgari otam juda qattiqqo‘l edilar, lekin hozir ancha yumshoq bo‘lib qolganlar." }, hl: "used to be" },
          { en: "Anna never used to drink tea. Now she can't live without it.", tr: { ru: "Раньше Анна никогда не пила чай. Теперь она не может без него жить.", uz: "Anna ilgari hech choy ichmas edi. Endi esa usiz yashay olmaydi." }, hl: "never used to drink" },
          {
            en: "I used to have long hair at school.", tr: { ru: "В школе у меня были длинные волосы.", uz: "Maktabda sochim uzun edi." }, hl: "used to have",
            note: { en: "have = own / possess: a state. NOT I would have long hair.", ru: "have = иметь: это состояние. НЕ I would have long hair.", uz: "have = ega bo‘lmoq: bu holat. I would have long hair — XATO." },
          },
          { en: "On Sundays my uncle would take us to the zoo and buy us ice cream.", tr: { ru: "По воскресеньям дядя, бывало, водил нас в зоопарк и покупал нам мороженое.", uz: "Yakshanba kunlari tog‘am bizni hayvonot bog‘iga olib borib, muzqaymoq olib berar edilar." }, hl: "would take" },
          { en: "I usually get up at seven. (now — not used to)", tr: { ru: "Обычно я встаю в семь. (сейчас — не used to)", uz: "Odatda soat yettida turaman. (hozir — used to emas)" }, hl: "usually get up" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "childhood", ipa: "/ˈtʃaɪld.hʊd/", pos: "noun",
            def: { en: "the time of your life when you are a child", ru: "время жизни, когда человек был ребёнком", uz: "insonning bolalik davri" },
            tr: { ru: "детство", uz: "bolalik" },
            ex: "I spent my childhood in Namangan.",
            exTr: { ru: "Я провёл детство в Намангане.", uz: "Bolaligim Namanganda o‘tgan." },
          },
          {
            w: "habit", ipa: "/ˈhæb.ɪt/", pos: "noun",
            def: { en: "something you do often, almost without thinking", ru: "то, что вы делаете часто, почти не задумываясь", uz: "deyarli o‘ylamasdan tez-tez qiladigan ishingiz" },
            tr: { ru: "привычка", uz: "odat" },
            ex: "Reading before bed is a good habit.",
            exTr: { ru: "Читать перед сном — хорошая привычка.", uz: "Uxlashdan oldin kitob o‘qish — yaxshi odat." },
          },
          {
            w: "back then", ipa: "/ˌbæk ˈðen/", pos: "phrase",
            def: { en: "at that time in the past", ru: "в то время, тогда (в прошлом)", uz: "o‘sha paytda, u vaqtlarda (o‘tmishda)" },
            tr: { ru: "тогда, в те времена", uz: "u paytlarda" },
            ex: "Back then, nobody had a mobile phone.",
            exTr: { ru: "Тогда ни у кого не было мобильного телефона.", uz: "U paytlarda hech kimda mobil telefon yo‘q edi." },
          },
          {
            w: "nowadays", ipa: "/ˈnaʊ.ə.deɪz/", pos: "adverb",
            def: { en: "at the present time, compared with the past", ru: "в наше время, в отличие от прошлого", uz: "hozirgi kunda, o‘tmishga qaraganda" },
            tr: { ru: "в наши дни", uz: "hozirgi kunda" },
            ex: "Nowadays most people pay by card.",
            exTr: { ru: "В наши дни большинство людей платит картой.", uz: "Hozirgi kunda ko‘pchilik karta orqali to‘laydi." },
          },
          {
            w: "not any more", ipa: "/nɒt ˌen.i ˈmɔː/", pos: "phrase",
            def: { en: "used to show that something has stopped", ru: "показывает, что что-то прекратилось; «больше не»", uz: "biror narsa to‘xtaganini bildiradi; “endi … emas”" },
            tr: { ru: "больше не", uz: "endi … emas" },
            ex: "I don't play the piano any more.",
            exTr: { ru: "Я больше не играю на пианино.", uz: "Endi pianino chalmayman." },
          },
          {
            w: "gather", ipa: "/ˈɡæð.ə/", pos: "verb",
            def: { en: "to come together in one place as a group", ru: "собираться вместе в одном месте", uz: "bir joyga to‘planmoq, yig‘ilmoq" },
            tr: { ru: "собираться", uz: "yig‘ilmoq" },
            ex: "The whole family would gather for dinner on Fridays.",
            exTr: { ru: "По пятницам вся семья, бывало, собиралась на ужин.", uz: "Juma kunlari butun oila kechki ovqatga yig‘ilar edi." },
          },
          {
            w: "neighbourhood", ipa: "/ˈneɪ.bə.hʊd/", pos: "noun",
            def: { en: "the area of a town where you live and the people in it", ru: "район города, где вы живёте, и люди, которые там живут", uz: "shaharda siz yashaydigan hudud va undagi odamlar; mahalla" },
            tr: { ru: "район, округа", uz: "mahalla, atrof" },
            ex: "Everybody in our neighbourhood knew each other.",
            exTr: { ru: "В нашем районе все знали друг друга.", uz: "Mahallamizda hamma bir-birini tanirdi." },
          },
          {
            w: "chore", ipa: "/tʃɔː/", pos: "noun",
            def: { en: "a small job you have to do regularly at home, like washing the dishes", ru: "небольшая обязанность по дому, которую надо делать регулярно (например, мыть посуду)", uz: "uyda muntazam bajarish kerak bo‘lgan kichik ish (masalan, idish yuvish)" },
            tr: { ru: "домашняя обязанность", uz: "uy yumushi" },
            ex: "My chore was to bring water from the well.",
            exTr: { ru: "Моей обязанностью было носить воду из колодца.", uz: "Mening yumushim quduqdan suv tashish edi." },
          },
          {
            w: "strict", ipa: "/strɪkt/", pos: "adjective",
            def: { en: "making people follow rules and behave well", ru: "требующий соблюдения правил и хорошего поведения", uz: "qoidalarga rioya qilishni va o‘zini yaxshi tutishni talab qiladigan" },
            tr: { ru: "строгий", uz: "qattiqqo‘l" },
            ex: "Our maths teacher used to be very strict.",
            exTr: { ru: "Наш учитель математики раньше был очень строгим.", uz: "Matematika o‘qituvchimiz ilgari juda qattiqqo‘l edi." },
          },
          {
            w: "miss", ipa: "/mɪs/", pos: "verb",
            def: { en: "to feel sad because you no longer have someone or something", ru: "скучать, грустить о том, чего больше нет", uz: "endi yo‘q bo‘lgan kishi yoki narsani sog‘inmoq" },
            tr: { ru: "скучать по", uz: "sog‘inmoq" },
            ex: "I really miss those long summer evenings.",
            exTr: { ru: "Я очень скучаю по тем долгим летним вечерам.", uz: "O‘sha uzun yozgi oqshomlarni juda sog‘inaman." },
          },
          {
            w: "memory", ipa: "/ˈmem.ər.i/", pos: "noun",
            def: { en: "something you remember from the past", ru: "то, что вы помните из прошлого", uz: "o‘tmishdan eslab qolgan narsangiz" },
            tr: { ru: "воспоминание", uz: "xotira" },
            ex: "My best childhood memory is our trip to Chimgan.",
            exTr: { ru: "Моё лучшее детское воспоминание — наша поездка в Чимган.", uz: "Bolaligimdagi eng yaxshi xotiram — Chimyonga qilgan sayohatimiz." },
          },
        ],
      },
      {
        t: "listen",
        title: "Grandma remembers",
        intro: {
          en: "Madina asks her grandmother about her childhood in Samarkand. Listen and notice when Grandma uses used to and when she uses would. Then answer the questions.",
          ru: "Мадина расспрашивает бабушку о её детстве в Самарканде. Послушайте и обратите внимание, когда бабушка говорит used to, а когда would. Затем ответьте на вопросы.",
          uz: "Madina buvisidan Samarqanddagi bolaligi haqida so‘rayapti. Tinglang va buvi qachon used to, qachon would ishlatayotganiga e’tibor bering. Keyin savollarga javob bering.",
        },
        lines: [
          { who: "Madina", voice: "f", text: "Grandma, what was life like when you were a child?", tr: { ru: "Бабушка, какой была жизнь, когда ты была маленькой?", uz: "Buvijon, siz bolaligingizda hayot qanday edi?" } },
          { who: "Grandma", voice: "f2", text: "Oh, it was very different. We used to live in a small house in Samarkand, near the old bazaar. We didn't have a television, so in the evenings we would sit in the yard and tell stories.", tr: { ru: "Ох, всё было совсем по-другому. Мы жили в маленьком доме в Самарканде, рядом со старым базаром. Телевизора у нас не было, поэтому по вечерам мы сидели во дворе и рассказывали истории.", uz: "Oh, hammasi boshqacha edi. Samarqandda, eski bozor yonidagi kichkina uyda yashar edik. Televizorimiz yo‘q edi, shuning uchun kechqurunlari hovlida o‘tirib, hikoyalar aytar edik." } },
          { who: "Madina", voice: "f", text: "Did you use to walk to school?", tr: { ru: "Ты ходила в школу пешком?", uz: "Maktabga piyoda borarmidingiz?" } },
          { who: "Grandma", voice: "f2", text: "Yes, every day. It was three kilometres! In winter my father would walk with me, because the road was dark in the morning.", tr: { ru: "Да, каждый день. Это было три километра! Зимой отец, бывало, провожал меня, потому что утром на дороге было темно.", uz: "Ha, har kuni. Uch kilometr edi! Qishda otam men bilan birga borar edilar, chunki ertalab yo‘l qorong‘i bo‘lardi." } },
          { who: "Madina", voice: "f", text: "And what did you use to do at the weekend?", tr: { ru: "А что ты обычно делала по выходным?", uz: "Dam olish kunlari-chi, nima qilar edingiz?" } },
          { who: "Grandma", voice: "f2", text: "On Fridays my mother would bake bread in the tandoor, and all the children in the street would come and wait for the first hot loaf. I used to love that smell.", tr: { ru: "По пятницам мама пекла хлеб в тандыре, и все дети с нашей улицы приходили и ждали первую горячую лепёшку. Я так любила этот запах.", uz: "Juma kunlari onam tandirda non yopar edilar, ko‘chamizdagi hamma bolalar kelib, birinchi issiq nonni kutishar edi. O‘sha hidni juda yaxshi ko‘rar edim." } },
          { who: "Madina", voice: "f", text: "Do you still bake bread?", tr: { ru: "А ты до сих пор печёшь хлеб?", uz: "Hozir ham non yopasizmi?" } },
          { who: "Grandma", voice: "f2", text: "Not any more. My knees are too old for the tandoor! But you can learn, and then you can bake for me.", tr: { ru: "Уже нет. Мои колени слишком старые для тандыра! Но ты можешь научиться, и тогда будешь печь для меня.", uz: "Endi yo‘q. Tizzalarim tandir uchun qarib qolgan! Lekin sen o‘rganishing mumkin, keyin menga non yopib berasan." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "When I was ten, I would have a red bike.", right: "When I was ten, I used to have a red bike.",
            why: {
              en: "have (= own) is a state. Would is only for repeated actions, so use used to (or had).",
              ru: "have (= иметь) — состояние. Would используется только для повторяющихся действий, поэтому нужно used to (или had).",
              uz: "have (= ega bo‘lmoq) — holat. Would faqat takrorlangan harakatlar uchun, shuning uchun used to (yoki had) kerak.",
            },
          },
          {
            wrong: "I didn't used to like fish.", right: "I didn't use to like fish.",
            why: {
              en: "After did / didn't, the verb is in the base form: use, not used. (It sounds the same, but the spelling is different.)",
              ru: "После did / didn't глагол стоит в начальной форме: use, а не used. (Звучит одинаково, но пишется по-разному.)",
              uz: "did / didn't dan keyin fe’l asosiy shaklda keladi: used emas, use. (Eshitilishi bir xil, lekin yozilishi har xil.)",
            },
          },
          {
            wrong: "Did you used to play chess?", right: "Did you use to play chess?",
            why: {
              en: "The same rule in questions: Did + use to, without -d.",
              ru: "То же правило в вопросах: Did + use to, без -d.",
              uz: "So‘roq gapda ham shu qoida: Did + use to, -d siz.",
            },
          },
          {
            wrong: "I use to get up at six every day.", right: "I usually get up at six every day.",
            why: {
              en: "Used to is only for the past. For a habit now, use usually + the Present Simple. Russian speakers sometimes translate «обычно» as use to — don't.",
              ru: "Used to — только о прошлом. О привычке сейчас говорят usually + Present Simple. Не переводите «обычно» как use to.",
              uz: "Used to faqat o‘tmish uchun. Hozirgi odat uchun usually + Present Simple ishlatiladi. “Odatda” so‘zini use to deb tarjima qilmang.",
            },
          },
          {
            wrong: "I used to go to Istanbul last summer.", right: "I went to Istanbul last summer.",
            why: {
              en: "One trip at one time is a single event, not a habit. Use the Past Simple.",
              ru: "Одна поездка в конкретное время — это единичное событие, а не привычка. Нужен Past Simple.",
              uz: "Aniq vaqtdagi bitta sayohat — bu odat emas, bir martalik voqea. Past Simple kerak.",
            },
          },
          {
            wrong: "We would live in a village.", right: "We used to live in a village.",
            why: {
              en: "live is a state (it doesn't happen again and again), so would is wrong here.",
              ru: "live — состояние (оно не повторяется много раз), поэтому would здесь ошибочно.",
              uz: "live — holat (u qayta-qayta sodir bo‘lmaydi), shuning uchun bu yerda would xato.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-usedto-would-e1", kind: "mc", instr: CHOOSE,
          prompt: "When I was a child, I ___ in a village near Fergana.",
          options: ["used to live", "would live", "use to live"], answer: 0,
          wrong: {
            1: { en: "live is a state, so would is not possible.", ru: "live — состояние, поэтому would невозможен.", uz: "live — holat, shuning uchun would ishlatilmaydi." },
            2: { en: "In a positive sentence about the past it is used to, with -d.", ru: "В утвердительном предложении о прошлом — used to, с -d.", uz: "O‘tmish haqidagi bo‘lishli gapda — used to, -d bilan." },
          },
          hint: { en: "Is live an action or a state?", ru: "live — это действие или состояние?", uz: "live — harakatmi yoki holatmi?" },
          why: { en: "For a past state that is not true now, use used to: I used to live in a village.", ru: "Для прошлого состояния, которого сейчас нет, используйте used to: I used to live in a village.", uz: "Hozir yo‘q bo‘lgan o‘tmishdagi holat uchun used to ishlatiladi: I used to live in a village." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-usedto-would-e2", kind: "mc", instr: CHOOSE,
          prompt: "Every summer my cousins and I ___ swim in the river all day.",
          options: ["would", "were", "use to"], answer: 0,
          hint: { en: "A repeated action in a story about the past.", ru: "Повторяющееся действие в рассказе о прошлом.", uz: "O‘tmish haqidagi hikoyada takrorlangan harakat." },
          why: { en: "swim is an action that happened again and again, so would + swim is correct (used to swim is also fine).", ru: "swim — действие, которое повторялось, поэтому would + swim верно (used to swim тоже возможно).", uz: "swim — takrorlangan harakat, shuning uchun would + swim to‘g‘ri (used to swim ham bo‘ladi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-usedto-would-e3", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "My grandfather would tell us stories every evening.",
            "We would have a big dog called Bars.",
            "I used to know all my neighbours.",
            "She didn't use to drink coffee.",
            "Did you used to play football?",
          ],
          answer: [0, 2, 3],
          hint: { en: "Check two things: action or state? and did + use (no -d).", ru: "Проверьте две вещи: действие или состояние? и did + use (без -d).", uz: "Ikki narsani tekshiring: harakatmi yoki holatmi? va did + use (-d siz)." },
          why: {
            en: "1, 3 and 4 are correct. 2 is wrong because have is a state (we used to have a dog). 5 is wrong: Did you use to play…?",
            ru: "Верны 1, 3 и 4. 2 — ошибка, так как have — состояние (we used to have a dog). 5 — ошибка: Did you use to play…?",
            uz: "1, 3 va 4 to‘g‘ri. 2 xato, chunki have — holat (we used to have a dog). 5 xato: Did you use to play…?",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-usedto-would-e4", kind: "fill",
          instr: { en: "Write the negative form of used to (two or three words).", ru: "Напишите отрицательную форму used to (два-три слова).", uz: "used to ning inkor shaklini yozing (ikki-uch so‘z)." },
          prompt: "I ___ like fish, but now it's my favourite food.",
          answer: ["didn't use to", "did not use to", "never used to"],
          tr: { ru: "Раньше я не любил рыбу, а теперь это моя любимая еда.", uz: "Ilgari baliqni yoqtirmas edim, endi esa bu mening eng sevimli taomim." },
          hint: { en: "did + not + use to (no -d).", ru: "did + not + use to (без -d).", uz: "did + not + use to (-d siz)." },
          why: { en: "I didn't use to like fish (or I never used to like fish).", ru: "I didn't use to like fish (или I never used to like fish).", uz: "I didn't use to like fish (yoki I never used to like fish)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-usedto-would-e5", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "___ you use to wear a uniform at school?",
          answer: ["Did"],
          tr: { ru: "Ты в школе носил форму?", uz: "Maktabda forma kiyarmiding?" },
          hint: { en: "A past question needs an auxiliary verb.", ru: "Вопросу о прошлом нужен вспомогательный глагол.", uz: "O‘tmish haqidagi savolga yordamchi fe’l kerak." },
          why: { en: "Did you use to wear a uniform? — Did + subject + use to + verb.", ru: "Did you use to wear a uniform? — Did + подлежащее + use to + глагол.", uz: "Did you use to wear a uniform? — Did + ega + use to + fe’l." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-usedto-would-e6", kind: "fill",
          instr: { en: "Write used to + the verb in brackets.", ru: "Напишите used to + глагол в скобках.", uz: "used to + qavs ichidagi fe’lni yozing." },
          prompt: "My brother ___ (be) very shy, but now he talks to everybody.",
          answer: ["used to be"],
          tr: { ru: "Раньше мой брат был очень застенчивым, а теперь разговаривает со всеми.", uz: "Ukam ilgari juda uyatchan edi, endi esa hamma bilan gaplashadi." },
          hint: { en: "be is a state.", ru: "be — состояние.", uz: "be — holat." },
          why: { en: "My brother used to be very shy. Would be is not possible for a past state.", ru: "My brother used to be very shy. Для прошлого состояния would be невозможно.", uz: "My brother used to be very shy. O‘tmishdagi holat uchun would be ishlatilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-usedto-would-e7", kind: "fill",
          instr: { en: "Write used to or would + the verb. If both are correct, either answer is accepted.", ru: "Напишите used to или would + глагол. Если верны оба варианта, засчитывается любой.", uz: "used to yoki would + fe’lni yozing. Ikkalasi ham to‘g‘ri bo‘lsa, istalgani qabul qilinadi." },
          prompt: "Before mobile phones, people ___ (write) letters to their friends.",
          answer: ["used to write", "would write"],
          tr: { ru: "До мобильных телефонов люди писали друзьям письма.", uz: "Mobil telefonlardan oldin odamlar do‘stlariga xat yozishar edi." },
          hint: { en: "write is an action. Both forms are possible.", ru: "write — действие. Возможны обе формы.", uz: "write — harakat. Ikkala shakl ham mumkin." },
          why: { en: "A repeated past action: people used to write / would write letters.", ru: "Повторяющееся действие в прошлом: people used to write / would write letters.", uz: "O‘tmishdagi takrorlangan harakat: people used to write / would write letters." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-usedto-would-e8", kind: "order", instr: ORDER_Q,
          words: ["What", "did", "you", "use", "to", "do", "after", "school?"],
          extra: ["used"],
          tr: { ru: "Чем ты обычно занимался после школы?", uz: "Maktabdan keyin nima qilar eding?" },
          hint: { en: "What + did + you + use to + verb…?", ru: "What + did + you + use to + глагол…?", uz: "What + did + you + use to + fe’l…?" },
          why: { en: "What did you use to do after school? — use, not used, after did.", ru: "What did you use to do after school? — после did пишем use, а не used.", uz: "What did you use to do after school? — did dan keyin used emas, use." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-usedto-would-e9", kind: "order", instr: ORDER,
          words: ["My", "grandfather", "used", "to", "tell", "us", "funny", "stories."],
          tr: { ru: "Дедушка, бывало, рассказывал нам смешные истории.", uz: "Bobom bizga kulgili hikoyalar aytib berar edilar." },
          hint: { en: "Subject + used to + verb + us + what.", ru: "Подлежащее + used to + глагол + us + что.", uz: "Ega + used to + fe’l + us + nima." },
          why: { en: "My grandfather used to tell us funny stories. (tell + person + thing)", ru: "My grandfather used to tell us funny stories. (tell + кому + что)", uz: "My grandfather used to tell us funny stories. (tell + kimga + nima)" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-usedto-would-e10", kind: "fix", instr: FIX,
          sentence: "I didn't used to enjoy reading.", at: 2, answer: ["use"],
          hint: { en: "Look at the word after didn't.", ru: "Посмотрите на слово после didn't.", uz: "didn't dan keyingi so‘zga qarang." },
          why: { en: "didn't + base form: I didn't use to enjoy reading.", ru: "didn't + начальная форма: I didn't use to enjoy reading.", uz: "didn't + asosiy shakl: I didn't use to enjoy reading." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-usedto-would-e11", kind: "fix", instr: FIX,
          sentence: "When I was at school, I use to get up at six.", at: 6, answer: ["used"],
          hint: { en: "It is about the past and it is a positive sentence.", ru: "Речь о прошлом, и предложение утвердительное.", uz: "Gap o‘tmish haqida va bo‘lishli gap." },
          why: { en: "Positive past form: I used to get up at six.", ru: "Утвердительная форма прошлого: I used to get up at six.", uz: "O‘tmishdagi bo‘lishli shakl: I used to get up at six." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-usedto-would-e12", kind: "fix", instr: FIX,
          sentence: "Every evening my father would reads the newspaper aloud.", at: 5, answer: ["read"],
          hint: { en: "would + base verb, no -s.", ru: "would + начальная форма, без -s.", uz: "would + asosiy shakl, -s siz." },
          why: { en: "Every evening my father would read the newspaper aloud.", ru: "Every evening my father would read the newspaper aloud — после would нет -s.", uz: "Every evening my father would read the newspaper aloud — would dan keyin -s qo‘shilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-usedto-would-e13", kind: "match",
          instr: { en: "Match each form with its use.", ru: "Соедините каждую форму с её значением.", uz: "Har bir shaklni uning ishlatilishi bilan moslang." },
          pairs: [
            { en: "We used to live in Bukhara.", m: { en: "a past state, not true now", ru: "состояние в прошлом, сейчас уже не так", uz: "o‘tmishdagi holat, hozir unday emas" } },
            { en: "We'd swim in the river every day.", m: { en: "a repeated action in a nostalgic story", ru: "повторяющееся действие в ностальгическом рассказе", uz: "sog‘inch bilan aytilgan hikoyadagi takrorlangan harakat" } },
            { en: "I usually walk to work.", m: { en: "a habit now", ru: "привычка сейчас", uz: "hozirgi odat" } },
            { en: "I went to Moscow in 2019.", m: { en: "one finished event", ru: "одно законченное событие", uz: "bitta tugagan voqea" } },
            { en: "I didn't use to like tea.", m: { en: "a past state, negative", ru: "состояние в прошлом, отрицание", uz: "o‘tmishdagi holat, inkor" } },
          ],
          hint: { en: "Think: past or now? once or many times? action or state?", ru: "Подумайте: прошлое или сейчас? один раз или много? действие или состояние?", uz: "O‘ylang: o‘tmishmi yoki hozirmi? bir martami yoki ko‘p? harakatmi yoki holat?" },
          why: { en: "used to = past habits and states; would = repeated past actions; usually + present = now; Past Simple = one event.", ru: "used to — прошлые привычки и состояния; would — повторяющиеся действия в прошлом; usually + настоящее — сейчас; Past Simple — одно событие.", uz: "used to — o‘tmishdagi odatlar va holatlar; would — o‘tmishda takrorlangan harakatlar; usually + hozirgi zamon — hozir; Past Simple — bitta voqea." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-usedto-would-e14", kind: "listen", instr: LISTEN,
          say: "We didn't have a television, so in the evenings we would sit in the yard and tell stories.",
          prompt: "What did Grandma's family do in the evenings?",
          options: ["They sat in the yard and told stories.", "They watched television.", "They went to the bazaar."], answer: 0,
          wrong: {
            1: { en: "Listen again: they didn't have a television.", ru: "Послушайте ещё раз: телевизора у них не было.", uz: "Yana tinglang: ularda televizor yo‘q edi." },
          },
          hint: { en: "Listen after “in the evenings we would…”.", ru: "Слушайте после «in the evenings we would…».", uz: "«in the evenings we would…» dan keyingi qismga quloq soling." },
          why: { en: "…in the evenings we would sit in the yard and tell stories.", ru: "…in the evenings we would sit in the yard and tell stories — по вечерам сидели во дворе и рассказывали истории.", uz: "…in the evenings we would sit in the yard and tell stories — kechqurunlari hovlida o‘tirib hikoya aytishardi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-usedto-would-e15", kind: "listen", instr: LISTEN,
          say: "In winter my father would walk with me, because the road was dark in the morning.",
          prompt: "Why did her father walk with her in winter?",
          options: ["Because the road was dark.", "Because the school was far.", "Because it was very cold."], answer: 0,
          hint: { en: "Listen for because.", ru: "Слушайте, что идёт после because.", uz: "because dan keyingi qismga quloq soling." },
          why: { en: "…because the road was dark in the morning.", ru: "…because the road was dark in the morning — утром на дороге было темно.", uz: "…because the road was dark in the morning — ertalab yo‘l qorong‘i edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-usedto-would-e16", kind: "listen", instr: LISTEN,
          say: "Do you still bake bread? — Not any more. My knees are too old for the tandoor!",
          prompt: "Does Grandma bake bread now?",
          options: ["No, she doesn't.", "Yes, every Friday.", "Yes, with Madina."], answer: 0,
          hint: { en: "Not any more = she stopped.", ru: "Not any more = она перестала.", uz: "Not any more = u to‘xtatgan." },
          why: { en: "Not any more means she used to bake bread, but she doesn't now.", ru: "Not any more значит, что раньше она пекла хлеб, а теперь нет.", uz: "Not any more — ilgari non yopgan, hozir yopmaydi degani." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-usedto-would-e17", kind: "dict", instr: DICT,
          say: "We used to live near the old bazaar.",
          answer: ["We used to live near the old bazaar."],
          hint: { en: "Eight words. used to sounds like /ˈjuːs.tə/.", ru: "Восемь слов. used to звучит как /ˈjuːs.tə/.", uz: "Sakkiz so‘z. used to /ˈjuːs.tə/ kabi eshitiladi." },
          why: { en: "We used to live near the old bazaar. — a past state, so used to.", ru: "We used to live near the old bazaar. — прошлое состояние, поэтому used to.", uz: "We used to live near the old bazaar. — o‘tmishdagi holat, shuning uchun used to." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat this short memory. Say used to as /ˈjuːs.tə/ and use the short form we'd. Then tell the same story about your own childhood.",
          ru: "Послушайте и повторите это короткое воспоминание. Произносите used to как /ˈjuːs.tə/ и используйте сокращение we'd. Затем расскажите такую же историю о своём детстве.",
          uz: "Bu qisqa xotirani tinglang va takrorlang. used to ni /ˈjuːs.tə/ deb talaffuz qiling va we'd qisqa shaklini ishlating. Keyin xuddi shunday hikoyani o‘z bolaligingiz haqida aytib bering.",
        },
        lines: [
          { voice: "f", text: "When I was little, we used to spend every summer in my grandparents' village.", tr: { ru: "Когда я был маленьким, мы каждое лето проводили в деревне у бабушки с дедушкой.", uz: "Kichikligimda har yozni bobom va buvimning qishlog‘ida o‘tkazar edik." } },
          { voice: "m", text: "We'd wake up early and run to the river.", tr: { ru: "Мы, бывало, вставали рано и бежали к реке.", uz: "Erta uyg‘onib, daryoga yugurar edik." } },
          { voice: "f2", text: "My grandmother would make fresh bread for breakfast.", tr: { ru: "Бабушка пекла свежий хлеб на завтрак.", uz: "Buvim nonushtaga yangi non yopar edilar." } },
          { voice: "m2", text: "I didn't use to like the long drive, but I loved the village.", tr: { ru: "Я не любил долгую дорогу, но обожал деревню.", uz: "Uzoq yo‘lni yoqtirmas edim, lekin qishloqni juda yaxshi ko‘rardim." } },
          { voice: "f", text: "I really miss those summers.", tr: { ru: "Я очень скучаю по тому лету.", uz: "O‘sha yozlarni juda sog‘inaman." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write a paragraph (100–130 words) about your childhood. Start with used to to set the scene, then continue with would for repeated actions. Include at least one thing you didn't use to do and one thing you don't do any more.",
          ru: "Напишите абзац (100–130 слов) о своём детстве. Начните с used to, чтобы описать обстановку, затем продолжите с would для повторяющихся действий. Упомяните хотя бы одну вещь, которую вы раньше не делали (didn't use to), и одну, которую больше не делаете (not any more).",
          uz: "Bolaligingiz haqida bir xatboshi (100–130 so‘z) yozing. Manzarani chizish uchun used to bilan boshlang, keyin takrorlangan ishlar uchun would bilan davom eting. Kamida bitta ilgari qilmagan ishingiz (didn't use to) va bitta endi qilmaydigan ishingiz (not any more) haqida yozing.",
        },
        tips: [
          { en: "States (be, have, live, like, know) → used to only. Actions → used to or would.", ru: "Состояния (be, have, live, like, know) → только used to. Действия → used to или would.", uz: "Holatlar (be, have, live, like, know) → faqat used to. Harakatlar → used to yoki would." },
          { en: "Don't use would in every sentence: mix it with used to and the Past Simple.", ru: "Не ставьте would в каждое предложение: чередуйте его с used to и Past Simple.", uz: "Har bir gapda would ishlatmang: uni used to va Past Simple bilan aralashtiring." },
          { en: "End with how you feel now: I really miss… / I'm glad that…", ru: "Закончите тем, что вы чувствуете сейчас: I really miss… / I'm glad that…", uz: "Hozirgi his-tuyg‘ularingiz bilan yakunlang: I really miss… / I'm glad that…" },
        ],
        model: "When I was a child, my family used to live in a small house in Andijan. We didn't have a computer, so my brother and I used to spend most of our free time outside. After school we would meet our friends in the street and play football until it got dark. On Sundays my father would take us to the market, and he would always buy us hot samsa. I didn't use to like reading, and my mother was quite strict about it, so she would make me read for half an hour every evening. Now I love books! We don't live in that house any more, and I don't play football in the street any more, but I really miss those simple, happy days.",
        modelTr: {
          ru: "Когда я был ребёнком, моя семья жила в маленьком доме в Андижане. У нас не было компьютера, поэтому мы с братом проводили большую часть свободного времени на улице. После школы мы встречались с друзьями на улице и играли в футбол до темноты. По воскресеньям отец водил нас на рынок и всегда покупал нам горячую самсу. Раньше я не любил читать, а мама была довольно строгой в этом вопросе, поэтому каждый вечер заставляла меня читать по полчаса. Теперь я обожаю книги! Мы больше не живём в том доме, и я больше не играю в футбол на улице, но я очень скучаю по тем простым, счастливым дням.",
          uz: "Bolaligimda oilam Andijondagi kichkina uyda yashar edi. Kompyuterimiz yo‘q edi, shuning uchun akam bilan bo‘sh vaqtimizning ko‘p qismini tashqarida o‘tkazar edik. Maktabdan keyin ko‘chada do‘stlarimiz bilan uchrashib, qorong‘i tushguncha futbol o‘ynar edik. Yakshanba kunlari otam bizni bozorga olib borar va har doim issiq somsa olib berar edilar. Ilgari kitob o‘qishni yoqtirmas edim, onam esa bu borada ancha qattiqqo‘l edilar, shuning uchun har kuni kechqurun yarim soat kitob o‘qitar edilar. Endi kitoblarni juda yaxshi ko‘raman! Biz endi u uyda yashamaymiz, men ham endi ko‘chada futbol o‘ynamayman, lekin o‘sha oddiy, baxtli kunlarni juda sog‘inaman.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-usedto-would-q1", kind: "mc", instr: CHOOSE,
        prompt: "I ___ a cat called Mosh when I was small.",
        options: ["used to have", "would have", "use to have"], answer: 0,
        wrong: {
          1: { en: "have (= own) is a state, so would is not possible.", ru: "have (= иметь) — состояние, поэтому would невозможен.", uz: "have (= ega bo‘lmoq) — holat, shuning uchun would ishlatilmaydi." },
        },
        hint: { en: "Action or state?", ru: "Действие или состояние?", uz: "Harakatmi yoki holat?" },
        why: { en: "I used to have a cat. have = state → used to only.", ru: "I used to have a cat. have — состояние → только used to.", uz: "I used to have a cat. have — holat → faqat used to." },
      },
      {
        id: "b1-usedto-would-q2", kind: "fill",
        instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
        prompt: "Did your parents ___ to work on Saturdays?",
        answer: ["use"],
        tr: { ru: "Твои родители раньше работали по субботам?", uz: "Ota-onang ilgari shanba kunlari ishlashar edimi?" },
        hint: { en: "After Did: base form.", ru: "После Did — начальная форма.", uz: "Did dan keyin — asosiy shakl." },
        why: { en: "Did your parents use to work on Saturdays?", ru: "Did your parents use to work on Saturdays? — после Did пишем use.", uz: "Did your parents use to work on Saturdays? — Did dan keyin use yoziladi." },
      },
      {
        id: "b1-usedto-would-q3", kind: "multi", instr: CHOOSE_ALL,
        prompt: "Which sentences are correct?",
        options: [
          "We would visit our aunt every Sunday.",
          "He would be a teacher before he retired.",
          "I didn't use to eat breakfast.",
          "I use to drink green tea every morning.",
        ],
        answer: [0, 2],
        hint: { en: "would = actions only; used to = past only.", ru: "would — только действия; used to — только прошлое.", uz: "would — faqat harakatlar; used to — faqat o‘tmish." },
        why: { en: "1 and 3 are correct. 2: be is a state (He used to be a teacher). 4: for now say I usually drink…", ru: "Верны 1 и 3. 2: be — состояние (He used to be a teacher). 4: о настоящем говорят I usually drink…", uz: "1 va 3 to‘g‘ri. 2: be — holat (He used to be a teacher). 4: hozir uchun I usually drink… deyiladi." },
      },
      {
        id: "b1-usedto-would-q4", kind: "fix", instr: FIX,
        sentence: "My sister used to goes to dance classes.", at: 4, answer: ["go"],
        hint: { en: "used to + base verb.", ru: "used to + начальная форма.", uz: "used to + asosiy shakl." },
        why: { en: "My sister used to go to dance classes. No -s after used to.", ru: "My sister used to go to dance classes. После used to -s не ставится.", uz: "My sister used to go to dance classes. used to dan keyin -s qo‘shilmaydi." },
      },
      {
        id: "b1-usedto-would-q5", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence talks about ONE event, not a habit?",
        options: ["I visited Khiva in 2021.", "I used to visit Khiva every spring.", "We'd visit Khiva every spring."], answer: 0,
        hint: { en: "Look for a single finished time.", ru: "Ищите одно конкретное законченное время.", uz: "Bitta aniq tugagan vaqtni qidiring." },
        why: { en: "in 2021 = one trip → Past Simple. The other two describe a repeated habit.", ru: "in 2021 — одна поездка → Past Simple. Два других предложения описывают повторяющуюся привычку.", uz: "in 2021 — bitta sayohat → Past Simple. Qolgan ikkitasi takrorlangan odatni bildiradi." },
      },
    ],
  },
  {
    id: "b1-be-used-to", level: "b1", unit: "b1-u3", title: "be used to and get used to",
    mins: 20, skills: ["grammar", "vocabulary", "speaking"],
    goal: {
      en: "You will be able to say what feels normal to you (be used to) and how you adapt to something new (get used to), and you will never confuse them with used to + verb.",
      ru: "Вы научитесь говорить о том, к чему вы привыкли (be used to) и как привыкаете к новому (get used to), и перестанете путать эти конструкции с used to + глагол.",
      uz: "Siz o‘zingiz ko‘nikkan narsalar (be used to) va yangi narsaga qanday ko‘nikayotganingiz (get used to) haqida gapirishni o‘rganasiz hamda ularni used to + fe’l bilan adashtirmaysiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Three forms that look almost the same", ru: "Три формы, которые выглядят почти одинаково", uz: "Deyarli bir xil ko‘rinadigan uchta shakl" },
        body: {
          en: "Used to + verb (Lesson 1) is about the past: I used to live in Moscow (I don't now). Be used to + noun / -ing means “something is normal for me, it isn't strange or difficult”: I'm used to the cold (it doesn't bother me). Get used to + noun / -ing is the process of changing: something was strange, and step by step it becomes normal: I'm getting used to the cold. In Russian, be used to is «привык(ла)», get used to is «привыкать / привыкнуть». In Uzbek, be used to is “ko‘nikkan bo‘lmoq / o‘rganib qolgan bo‘lmoq”, and get used to is “ko‘nikmoq / o‘rganib qolmoq”.",
          ru: "Used to + глагол (урок 1) — о прошлом: I used to live in Moscow (раньше жил, сейчас нет). Be used to + существительное / -ing значит «для меня это нормально, не странно и не трудно»: I'm used to the cold — я привык к холоду, он мне не мешает. Get used to + существительное / -ing — это процесс: что-то было непривычным и постепенно становится нормальным: I'm getting used to the cold — я привыкаю к холоду. Итак: be used to = «привык», get used to = «привыкать / привыкнуть».",
          uz: "Used to + fe’l (1-dars) o‘tmish haqida: I used to live in Moscow (ilgari yashaganman, hozir emas). Be used to + ot / -ing “bu men uchun odatiy, g‘alati yoki qiyin emas” degani: I'm used to the cold — sovuqqa ko‘nikkanman, u menga xalaqit bermaydi. Get used to + ot / -ing — bu jarayon: nimadir g‘alati edi, asta-sekin odatiy bo‘lib qoladi: I'm getting used to the cold — sovuqqa ko‘nikyapman. Demak: be used to = “ko‘nikkan, o‘rganib qolgan”, get used to = “ko‘nikmoq, o‘rganib qolmoq”.",
        },
        rules: [
          {
            en: "used to + base verb = past habit / state: I used to drive. (I don't drive now.)",
            ru: "used to + начальная форма = привычка / состояние в прошлом: I used to drive. (Сейчас я не вожу.)",
            uz: "used to + asosiy shakl = o‘tmishdagi odat / holat: I used to drive. (Hozir mashina haydamayman.)",
          },
          {
            en: "be used to + noun / -ing = it is normal for me (now, or then): I'm used to driving in Tashkent.",
            ru: "be used to + существительное / -ing = для меня это привычно (сейчас или тогда): I'm used to driving in Tashkent.",
            uz: "be used to + ot / -ing = bu men uchun odatiy (hozir yoki o‘shanda): I'm used to driving in Tashkent.",
          },
          {
            en: "get used to + noun / -ing = become used to it, slowly: I got used to driving on the left after a month.",
            ru: "get used to + существительное / -ing = постепенно привыкнуть: I got used to driving on the left after a month.",
            uz: "get used to + ot / -ing = asta-sekin ko‘nikmoq: I got used to driving on the left after a month.",
          },
          {
            en: "Negative and questions: I'm not used to… · Are you used to…? · I can't get used to… · Have you got used to…?",
            ru: "Отрицания и вопросы: I'm not used to… · Are you used to…? · I can't get used to… (никак не привыкну) · Have you got used to…?",
            uz: "Inkor va so‘roq: I'm not used to… · Are you used to…? · I can't get used to… (hech ko‘nika olmayapman) · Have you got used to…?",
          },
        ],
        pattern: "used to + verb ≠ be / get used to + noun / verb-ing",
      },
      {
        t: "explain",
        head: { en: "Why -ing? Because to is a preposition here", ru: "Почему -ing? Потому что to здесь — предлог", uz: "Nega -ing? Chunki bu yerda to — predlog" },
        body: {
          en: "In be used to and get used to, the word to is a preposition (like to in I look forward to). After a preposition, English needs a noun, a pronoun or a verb + -ing — never the base verb. So: I'm used to getting up early, NOT I'm used to get up early. This is the classic mistake for Russian and Uzbek speakers, because «привык вставать» and “turishga ko‘nikkan” look like an infinitive. Be and get change for the tense: I was used to…, I'll get used to…, I've got used to…, I'm getting used to…",
          ru: "В be used to и get used to слово to — предлог (как в I look forward to). После предлога в английском нужно существительное, местоимение или глагол с -ing, но никогда не начальная форма. Поэтому: I'm used to getting up early, а НЕ I'm used to get up early. Это классическая ошибка русскоговорящих: «привык вставать» — в русском инфинитив, а в английском -ing. Be и get меняются по временам: I was used to…, I'll get used to…, I've got used to…, I'm getting used to…",
          uz: "Be used to va get used to da to so‘zi — predlog (I look forward to dagi to kabi). Predlogdan keyin ingliz tilida ot, olmosh yoki -ing qo‘shilgan fe’l keladi, hech qachon asosiy shakl emas. Demak: I'm used to getting up early to‘g‘ri, I'm used to get up early esa XATO. Bu o‘zbek va rus tilida so‘zlashuvchilarning klassik xatosi. Be va get zamonga qarab o‘zgaradi: I was used to…, I'll get used to…, I've got used to…, I'm getting used to…",
        },
        rules: [
          {
            en: "be / get used to + noun: I'm used to the noise. · You'll get used to the food.",
            ru: "be / get used to + существительное: I'm used to the noise. · You'll get used to the food.",
            uz: "be / get used to + ot: I'm used to the noise. · You'll get used to the food.",
          },
          {
            en: "be / get used to + pronoun: Don't worry, you'll get used to it.",
            ru: "be / get used to + местоимение: Don't worry, you'll get used to it. (Не волнуйся, привыкнешь.)",
            uz: "be / get used to + olmosh: Don't worry, you'll get used to it. (Xavotir olma, ko‘nikasan.)",
          },
          {
            en: "be / get used to + verb-ing: She isn't used to working at night.",
            ru: "be / get used to + глагол с -ing: She isn't used to working at night.",
            uz: "be / get used to + -ing li fe’l: She isn't used to working at night.",
          },
          {
            en: "Don't forget be: I'm used to it, NOT I used to it.",
            ru: "Не забывайте be: I'm used to it, а НЕ I used to it.",
            uz: "be ni unutmang: I'm used to it to‘g‘ri, I used to it — XATO.",
          },
        ],
        pattern: "am / is / are / was / were / get / got + used to + noun / -ing",
      },
      {
        t: "examples",
        items: [
          { en: "I'm used to getting up at six, so early lessons are easy for me.", tr: { ru: "Я привык вставать в шесть, поэтому ранние уроки для меня — не проблема.", uz: "Soat oltida turishga o‘rganib qolganman, shuning uchun erta darslar men uchun oson." }, hl: "I'm used to getting up" },
          {
            en: "Olga isn't used to the hot summers in Tashkent yet.", tr: { ru: "Ольга ещё не привыкла к жаркому лету в Ташкенте.", uz: "Olga Toshkentning issiq yoziga hali ko‘nikmagan." }, hl: "isn't used to",
          },
          {
            en: "Don't worry about the new job. You'll soon get used to it.", tr: { ru: "Не переживай из-за новой работы. Скоро привыкнешь.", uz: "Yangi ish haqida xavotir olma. Tez orada ko‘nikib ketasan." }, hl: "get used to it",
            note: { en: "get used to it = a very common, friendly phrase.", ru: "get used to it — очень частая дружеская фраза: «привыкнешь».", uz: "get used to it — juda ko‘p ishlatiladigan samimiy ibora: “ko‘nikasan”." },
          },
          { en: "Timur is getting used to living alone in Moscow.", tr: { ru: "Тимур привыкает жить один в Москве.", uz: "Temur Moskvada yolg‘iz yashashga ko‘nikyapti." }, hl: "is getting used to living" },
          {
            en: "It took me a month to get used to the new timetable.", tr: { ru: "Мне понадобился месяц, чтобы привыкнуть к новому расписанию.", uz: "Yangi dars jadvaliga ko‘nikishim uchun bir oy kerak bo‘ldi." }, hl: "to get used to",
          },
          { en: "Have you got used to wearing glasses?", tr: { ru: "Ты уже привык носить очки?", uz: "Ko‘zoynak taqishga ko‘nikdingmi?" }, hl: "got used to wearing" },
          {
            en: "I can't get used to this cold weather!", tr: { ru: "Я никак не могу привыкнуть к этой холодной погоде!", uz: "Bu sovuq havoga hech ko‘nika olmayapman!" }, hl: "can't get used to",
          },
          {
            en: "My grandfather was used to hard work because he grew up on a farm.", tr: { ru: "Дедушка был привычен к тяжёлой работе, потому что вырос на ферме.", uz: "Bobom og‘ir mehnatga o‘rganib qolgan edilar, chunki fermada o‘sganlar." }, hl: "was used to hard work",
            note: { en: "was used to = it was normal for him then. Don't confuse with used to work.", ru: "was used to — тогда это было для него привычно. Не путайте с used to work (раньше работал).", uz: "was used to — o‘shanda bu u uchun odatiy edi. used to work (ilgari ishlar edi) bilan adashtirmang." },
          },
          {
            en: "I used to drive to work, but now I take the metro.", tr: { ru: "Раньше я ездил на работу на машине, а теперь езжу на метро.", uz: "Ilgari ishga mashinada borar edim, endi esa metroda boraman." }, hl: "used to drive",
            note: { en: "No be → a past habit, not “accustomed”.", ru: "Без be → привычка в прошлом, а не «привык».", uz: "be yo‘q → o‘tmishdagi odat, “ko‘nikkan” emas." },
          },
          { en: "Sara is used to driving in London, so Tashkent traffic doesn't scare her.", tr: { ru: "Сара привыкла водить машину в Лондоне, поэтому ташкентские пробки её не пугают.", uz: "Sara Londonda mashina haydashga o‘rganib qolgan, shuning uchun Toshkentdagi tirbandlik uni qo‘rqitmaydi." }, hl: "is used to driving" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "get used to", ipa: "/ɡet ˈjuːst tə/", pos: "phrase",
            def: { en: "to slowly start to feel that something new is normal", ru: "постепенно начать воспринимать что-то новое как нормальное; привыкнуть", uz: "yangi narsani asta-sekin odatiy deb his qila boshlamoq; ko‘nikmoq" },
            tr: { ru: "привыкать, привыкнуть", uz: "ko‘nikmoq" },
            ex: "You'll get used to the noise of the city.",
            exTr: { ru: "Ты привыкнешь к шуму города.", uz: "Shahar shovqiniga ko‘nikasan." },
          },
          {
            w: "be used to", ipa: "/bi ˈjuːst tə/", pos: "phrase",
            def: { en: "to know something well, so it is not strange or difficult for you", ru: "хорошо знать что-то, так что это не кажется странным или трудным; быть привыкшим", uz: "biror narsani yaxshi bilmoq, u siz uchun g‘alati yoki qiyin emas; ko‘nikkan bo‘lmoq" },
            tr: { ru: "быть привыкшим", uz: "ko‘nikkan bo‘lmoq" },
            ex: "I'm used to spicy food.",
            exTr: { ru: "Я привык к острой еде.", uz: "Achchiq taomga o‘rganib qolganman." },
          },
          {
            w: "at first", ipa: "/ət ˈfɜːst/", pos: "phrase",
            def: { en: "at the beginning (but later it changed)", ru: "сначала (но потом всё изменилось)", uz: "dastlab, avvaliga (keyin esa o‘zgargan)" },
            tr: { ru: "сначала", uz: "avvaliga" },
            ex: "At first the city seemed huge, but now I know it well.",
            exTr: { ru: "Сначала город казался огромным, а теперь я хорошо его знаю.", uz: "Avvaliga shahar juda katta tuyulgan edi, endi esa uni yaxshi bilaman." },
          },
          {
            w: "strange", ipa: "/streɪndʒ/", pos: "adjective",
            def: { en: "unusual and difficult to understand", ru: "необычный, непонятный", uz: "g‘ayrioddiy va tushunish qiyin" },
            tr: { ru: "странный", uz: "g‘alati" },
            ex: "Eating dinner at five o'clock felt strange to me.",
            exTr: { ru: "Ужинать в пять часов мне казалось странным.", uz: "Soat beshda kechki ovqat yeyish menga g‘alati tuyuldi." },
          },
          {
            w: "adapt", ipa: "/əˈdæpt/", pos: "verb",
            def: { en: "to change your behaviour so that you can live well in a new situation", ru: "изменить своё поведение, чтобы хорошо жить в новой ситуации; приспособиться", uz: "yangi vaziyatda yaxshi yashash uchun o‘z xatti-harakatini o‘zgartirmoq; moslashmoq" },
            tr: { ru: "приспосабливаться", uz: "moslashmoq" },
            ex: "Children adapt to a new school very quickly.",
            exTr: { ru: "Дети очень быстро приспосабливаются к новой школе.", uz: "Bolalar yangi maktabga juda tez moslashadi." },
          },
          {
            w: "homesick", ipa: "/ˈhəʊm.sɪk/", pos: "adjective",
            def: { en: "sad because you are far from your home and family", ru: "грустный из-за того, что вы далеко от дома и семьи", uz: "uydan va oiladan uzoqda bo‘lgani uchun g‘amgin" },
            tr: { ru: "тоскующий по дому", uz: "uyni sog‘ingan" },
            ex: "Aziz felt homesick during his first month in Seoul.",
            exTr: { ru: "В первый месяц в Сеуле Азиз скучал по дому.", uz: "Aziz Seuldagi birinchi oyida uyini sog‘indi." },
          },
          {
            w: "climate", ipa: "/ˈklaɪ.mət/", pos: "noun",
            def: { en: "the usual weather in a place", ru: "обычная погода в каком-либо месте", uz: "biror joyning odatiy ob-havosi" },
            tr: { ru: "климат", uz: "iqlim" },
            ex: "It isn't easy to get used to a new climate.",
            exTr: { ru: "Привыкнуть к новому климату нелегко.", uz: "Yangi iqlimga ko‘nikish oson emas." },
          },
          {
            w: "routine", ipa: "/ruːˈtiːn/", pos: "noun",
            def: { en: "the things you usually do every day, in the same order", ru: "то, что вы обычно делаете каждый день в одном порядке; распорядок", uz: "har kuni bir xil tartibda qiladigan ishlaringiz; kun tartibi" },
            tr: { ru: "распорядок дня", uz: "kundalik tartib" },
            ex: "I'm getting used to my new morning routine.",
            exTr: { ru: "Я привыкаю к своему новому утреннему распорядку.", uz: "Yangi ertalabki tartibimga ko‘nikyapman." },
          },
          {
            w: "gradually", ipa: "/ˈɡrædʒ.u.ə.li/", pos: "adverb",
            def: { en: "slowly, a little at a time", ru: "медленно, понемногу", uz: "sekin-asta, oz-ozdan" },
            tr: { ru: "постепенно", uz: "asta-sekin" },
            ex: "Gradually, I got used to the long winters.",
            exTr: { ru: "Постепенно я привык к долгим зимам.", uz: "Asta-sekin uzun qishlarga ko‘nikdim." },
          },
          {
            w: "culture shock", ipa: "/ˈkʌl.tʃə ʃɒk/", pos: "noun",
            def: { en: "the confused feeling you have when you first live in a very different country", ru: "растерянность, которую испытываешь, когда впервые живёшь в совсем другой стране", uz: "juda boshqacha mamlakatda birinchi marta yashaganda paydo bo‘ladigan sarosimalik" },
            tr: { ru: "культурный шок", uz: "madaniy shok" },
            ex: "Many students have culture shock in their first year abroad.",
            exTr: { ru: "Многие студенты испытывают культурный шок в первый год за границей.", uz: "Ko‘p talabalar chet eldagi birinchi yilida madaniy shokni boshdan kechiradi." },
          },
          {
            w: "traffic", ipa: "/ˈtræf.ɪk/", pos: "noun",
            def: { en: "the cars, buses and other vehicles on the road", ru: "машины, автобусы и другой транспорт на дороге; дорожное движение", uz: "yo‘ldagi mashinalar, avtobuslar va boshqa transport; yo‘l harakati" },
            tr: { ru: "движение, пробки", uz: "yo‘l harakati, tirbandlik" },
            ex: "I'm not used to so much traffic.",
            exTr: { ru: "Я не привык к такому плотному движению.", uz: "Bunchalik tirbandlikka o‘rganmaganman." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Dilnoza", voice: "f", text: "So, Olga, you've been in Tashkent for three months now. How's it going?", tr: { ru: "Итак, Ольга, ты уже три месяца в Ташкенте. Как дела?", uz: "Xo‘sh, Olga, Toshkentda yashayotganingizga uch oy bo‘ldi. Ishlar qalay?" } },
          { who: "Olga", voice: "f2", text: "Really well, thanks. At first everything was strange, but I'm getting used to it.", tr: { ru: "Очень хорошо, спасибо. Сначала всё было странным, но я привыкаю.", uz: "Juda yaxshi, rahmat. Avvaliga hammasi g‘alati edi, lekin ko‘nikyapman." } },
          { who: "Dilnoza", voice: "f", text: "What was the hardest thing?", tr: { ru: "Что было труднее всего?", uz: "Eng qiyini nima bo‘ldi?" } },
          { who: "Olga", voice: "f2", text: "The heat! In Saint Petersburg I was used to cool summers. Here it's forty degrees in July!", tr: { ru: "Жара! В Санкт-Петербурге я привыкла к прохладному лету. А здесь в июле сорок градусов!", uz: "Jazirama! Sankt-Peterburgda salqin yozga o‘rganib qolgan edim. Bu yerda esa iyulda qirq daraja!" } },
          { who: "Dilnoza", voice: "f", text: "Ha! We're used to it. And the food?", tr: { ru: "Ха! А мы привыкли. А еда?", uz: "Ha-ha! Biz ko‘nikkanmiz. Ovqatlar-chi?" } },
          { who: "Olga", voice: "f2", text: "I love it, but I'm not used to eating such big lunches. After plov, I just want to sleep!", tr: { ru: "Обожаю, но я не привыкла так плотно обедать. После плова мне просто хочется спать!", uz: "Juda yoqadi, lekin bunchalik to‘yib tushlik qilishga o‘rganmaganman. Palovdan keyin faqat uxlagim keladi!" } },
          { who: "Dilnoza", voice: "f", text: "Don't worry, you'll get used to that too. What about the people?", tr: { ru: "Не переживай, к этому тоже привыкнешь. А люди?", uz: "Xavotir olmang, bunga ham ko‘nikasiz. Odamlar-chi?" } },
          { who: "Olga", voice: "f2", text: "Everyone is so friendly. I used to feel homesick in the evenings, but now my neighbours invite me for tea all the time.", tr: { ru: "Все такие дружелюбные. Раньше по вечерам я скучала по дому, а теперь соседи всё время зовут меня на чай.", uz: "Hamma juda samimiy. Ilgari kechqurunlari uyimni sog‘inardim, endi esa qo‘shnilarim meni doim choyga taklif qilishadi." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I'm used to get up early.", right: "I'm used to getting up early.",
            why: {
              en: "to is a preposition here, so the verb needs -ing. Russian «привык вставать» uses an infinitive, but English doesn't.",
              ru: "to здесь — предлог, поэтому глагол нужен с -ing. В русском «привык вставать» — инфинитив, а в английском так нельзя.",
              uz: "to bu yerda predlog, shuning uchun fe’lga -ing qo‘shiladi. O‘zbekcha “turishga ko‘nikkan” ni so‘zma-so‘z tarjima qilmang.",
            },
          },
          {
            wrong: "I used to the cold now.", right: "I'm used to the cold now.",
            why: {
              en: "Without be, used to means a past habit. For “I am accustomed”, you need am / is / are.",
              ru: "Без be used to означает привычку в прошлом. Чтобы сказать «я привык», нужен am / is / are.",
              uz: "be siz used to o‘tmishdagi odatni bildiradi. “Ko‘nikkanman” deyish uchun am / is / are kerak.",
            },
          },
          {
            wrong: "I can't get use to the noise.", right: "I can't get used to the noise.",
            why: {
              en: "The phrase is always get used to, with -d, even after can't.",
              ru: "Фраза всегда get used to, с -d, даже после can't.",
              uz: "Ibora har doim get used to, -d bilan, hatto can't dan keyin ham.",
            },
          },
          {
            wrong: "She is getting used to live alone.", right: "She is getting used to living alone.",
            why: {
              en: "get used to + verb-ing, not the base verb.",
              ru: "get used to + глагол с -ing, а не начальная форма.",
              uz: "get used to + -ing li fe’l, asosiy shakl emas.",
            },
          },
          {
            wrong: "At first I wasn't used to the food, but now I'm used it.", right: "At first I wasn't used to the food, but now I'm used to it.",
            why: {
              en: "Don't drop to: be used to it.",
              ru: "Не теряйте to: be used to it.",
              uz: "to ni tushirib qoldirmang: be used to it.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-be-used-to-e1", kind: "mc", instr: CHOOSE,
          prompt: "“I'm used to the noise.” This means…",
          options: ["The noise doesn't bother me. It's normal for me.", "There was noise in the past, but not now.", "I am starting to like the noise."], answer: 0,
          wrong: {
            1: { en: "That is used to + verb (a past habit). Here we have be used to.", ru: "Это значение used to + глагол (прошлая привычка). Здесь — be used to.", uz: "Bu used to + fe’l ma’nosi (o‘tmishdagi odat). Bu yerda esa be used to." },
          },
          hint: { en: "be used to = accustomed.", ru: "be used to = привык.", uz: "be used to = ko‘nikkan." },
          why: { en: "be used to something = it is normal and not difficult for you.", ru: "be used to something — это для вас нормально и не трудно.", uz: "be used to something — bu siz uchun odatiy va qiyin emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-be-used-to-e2", kind: "mc", instr: CHOOSE,
          prompt: "Aziz moved to Seoul last month. He ___ the food yet.",
          options: ["isn't used to", "didn't use to", "doesn't use to"], answer: 0,
          hint: { en: "Is it normal for him now?", ru: "Это для него сейчас привычно?", uz: "Hozir bu u uchun odatiymi?" },
          why: { en: "He isn't used to the food yet = it is still new and strange for him.", ru: "He isn't used to the food yet — еда для него пока новая и непривычная.", uz: "He isn't used to the food yet — ovqat u uchun hali yangi va g‘alati." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-be-used-to-e3", kind: "mc", instr: CHOOSE,
          prompt: "I've never worked at night, so I'm not used to ___ late.",
          options: ["staying up", "stay up", "stayed up"], answer: 0,
          hint: { en: "to is a preposition here.", ru: "to здесь — предлог.", uz: "to bu yerda — predlog." },
          why: { en: "be used to + verb-ing: I'm not used to staying up late.", ru: "be used to + глагол с -ing: I'm not used to staying up late.", uz: "be used to + -ing li fe’l: I'm not used to staying up late." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-be-used-to-e4", kind: "match",
          instr: { en: "Match the sentence with its meaning.", ru: "Соедините предложение с его значением.", uz: "Gapni uning ma’nosi bilan moslang." },
          pairs: [
            { en: "I used to drive a lot.", m: { en: "I drove a lot in the past, but I don't now.", ru: "Раньше я много водил, а сейчас нет.", uz: "Ilgari ko‘p mashina haydar edim, hozir esa yo‘q." } },
            { en: "I'm used to driving a lot.", m: { en: "Driving a lot is normal for me.", ru: "Много водить для меня привычно.", uz: "Ko‘p mashina haydash men uchun odatiy." } },
            { en: "I'm getting used to driving a lot.", m: { en: "It's becoming normal for me, step by step.", ru: "Это постепенно становится для меня привычным.", uz: "Bu asta-sekin men uchun odatiy bo‘lib bormoqda." } },
            { en: "I can't get used to driving a lot.", m: { en: "It's still difficult, and it isn't getting easier.", ru: "Мне всё ещё тяжело, и легче не становится.", uz: "Bu hali ham qiyin va osonlashmayapti." } },
          ],
          hint: { en: "Look for be, get and can't.", ru: "Обратите внимание на be, get и can't.", uz: "be, get va can't so‘zlariga e’tibor bering." },
          why: { en: "used to + verb = past; be used to = normal now; getting used to = in the process; can't get used to = it isn't working.", ru: "used to + глагол — прошлое; be used to — привычно сейчас; getting used to — в процессе; can't get used to — никак не получается привыкнуть.", uz: "used to + fe’l — o‘tmish; be used to — hozir odatiy; getting used to — jarayonda; can't get used to — ko‘nika olmayapti." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-be-used-to-e5", kind: "fill", instr: FILL_VERB,
          prompt: "Olga was used to ___ (wear) a warm coat in October.",
          answer: ["wearing"],
          tr: { ru: "Ольга привыкла носить тёплое пальто в октябре.", uz: "Olga oktyabrda issiq palto kiyishga o‘rganib qolgan edi." },
          hint: { en: "be used to + ?", ru: "be used to + ?", uz: "be used to + ?" },
          why: { en: "was used to + verb-ing: was used to wearing.", ru: "was used to + глагол с -ing: was used to wearing.", uz: "was used to + -ing li fe’l: was used to wearing." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-be-used-to-e6", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "Don't worry about the new school. You'll soon ___ used to it.",
          answer: ["get"],
          tr: { ru: "Не переживай из-за новой школы. Скоро привыкнешь.", uz: "Yangi maktab haqida xavotir olma. Tez orada ko‘nikib ketasan." },
          hint: { en: "A process in the future.", ru: "Процесс в будущем.", uz: "Kelajakdagi jarayon." },
          why: { en: "You'll get used to it = you will become comfortable with it.", ru: "You'll get used to it — ты привыкнешь.", uz: "You'll get used to it — ko‘nikasan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-be-used-to-e7", kind: "fill",
          instr: { en: "Write the correct form of be (one word).", ru: "Напишите правильную форму be (одно слово).", uz: "be ning to‘g‘ri shaklini yozing (bitta so‘z)." },
          prompt: "My parents ___ used to the hot climate, because they grew up in Termez.",
          answer: ["are", "were"],
          tr: { ru: "Мои родители привыкли к жаркому климату, потому что выросли в Термезе.", uz: "Ota-onam issiq iqlimga o‘rganib qolgan, chunki ular Termizda o‘sgan." },
          hint: { en: "Subject: my parents (plural).", ru: "Подлежащее: my parents (множественное число).", uz: "Ega: my parents (ko‘plik)." },
          why: { en: "My parents are used to the hot climate (were is also possible if we mean the past).", ru: "My parents are used to the hot climate (were тоже возможно, если речь о прошлом).", uz: "My parents are used to the hot climate (o‘tmish nazarda tutilsa, were ham bo‘ladi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-be-used-to-e8", kind: "fill", instr: FILL_VERB,
          prompt: "Timur is slowly getting used to ___ (cook) for himself.",
          answer: ["cooking"],
          tr: { ru: "Тимур постепенно привыкает сам себе готовить.", uz: "Temur o‘ziga o‘zi ovqat pishirishga asta-sekin ko‘nikyapti." },
          hint: { en: "getting used to + verb-ing.", ru: "getting used to + глагол с -ing.", uz: "getting used to + -ing li fe’l." },
          why: { en: "Timur is getting used to cooking for himself.", ru: "Timur is getting used to cooking for himself — после to нужно -ing.", uz: "Timur is getting used to cooking for himself — to dan keyin -ing kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-be-used-to-e9", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "I'm used to working from home.",
            "She can't get used to the noise.",
            "We used to the cold weather now.",
            "He is getting used to speak English all day.",
            "I used to play the violin when I was ten.",
          ],
          answer: [0, 1, 4],
          hint: { en: "Check: is there be or get? Is there -ing after to?", ru: "Проверьте: есть ли be или get? Есть ли -ing после to?", uz: "Tekshiring: be yoki get bormi? to dan keyin -ing bormi?" },
          why: {
            en: "1, 2 and 5 are correct. 3 needs be (We're used to…). 4 needs -ing (getting used to speaking).",
            ru: "Верны 1, 2 и 5. В 3 нужно be (We're used to…). В 4 нужно -ing (getting used to speaking).",
            uz: "1, 2 va 5 to‘g‘ri. 3 da be kerak (We're used to…). 4 da -ing kerak (getting used to speaking).",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-be-used-to-e10", kind: "fix", instr: FIX,
          sentence: "I'm used to get up at six every morning.", at: 3, answer: ["getting"],
          hint: { en: "What comes after the preposition to?", ru: "Что идёт после предлога to?", uz: "to predlogidan keyin nima keladi?" },
          why: { en: "I'm used to getting up at six every morning.", ru: "I'm used to getting up at six every morning — после be used to нужен -ing.", uz: "I'm used to getting up at six every morning — be used to dan keyin -ing kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-be-used-to-e11", kind: "fix", instr: FIX,
          sentence: "She can't get use to the spicy food.", at: 3, answer: ["used"],
          hint: { en: "The phrase is get ___ to.", ru: "Фраза: get ___ to.", uz: "Ibora: get ___ to." },
          why: { en: "get used to — always with -d.", ru: "get used to — всегда с -d.", uz: "get used to — doim -d bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-be-used-to-e12", kind: "fix", instr: FIX,
          sentence: "My brother is used to live alone now.", at: 5, answer: ["living"],
          hint: { en: "be used to + verb-ing.", ru: "be used to + глагол с -ing.", uz: "be used to + -ing li fe’l." },
          why: { en: "My brother is used to living alone now.", ru: "My brother is used to living alone now — брат привык жить один.", uz: "My brother is used to living alone now — akam yolg‘iz yashashga ko‘nikkan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-be-used-to-e13", kind: "order", instr: ORDER,
          words: ["It", "took", "me", "a", "month", "to", "get", "used", "to", "the", "noise."],
          tr: { ru: "Мне понадобился месяц, чтобы привыкнуть к шуму.", uz: "Shovqinga ko‘nikishim uchun bir oy kerak bo‘ldi." },
          hint: { en: "It took me + time + to get used to + noun.", ru: "It took me + время + to get used to + существительное.", uz: "It took me + vaqt + to get used to + ot." },
          why: { en: "It took me a month to get used to the noise.", ru: "It took me a month to get used to the noise. — мне понадобился месяц, чтобы привыкнуть.", uz: "It took me a month to get used to the noise." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-be-used-to-e14", kind: "order", instr: ORDER_Q,
          words: ["How", "are", "you", "getting", "used", "to", "life", "in", "London?"],
          tr: { ru: "Как ты привыкаешь к жизни в Лондоне?", uz: "Londondagi hayotga qanday ko‘nikyapsan?" },
          hint: { en: "How + are + you + getting used to…?", ru: "Порядок: How + are + you + getting used to…?", uz: "How + are + you + getting used to…?" },
          why: { en: "How are you getting used to life in London?", ru: "How are you getting used to life in London? — вопрос о процессе привыкания.", uz: "How are you getting used to life in London? — ko‘nikish jarayoni haqida savol." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-be-used-to-e15", kind: "mc",
          instr: { en: "Read the dialogue again and choose the correct answer.", ru: "Ещё раз прочитайте диалог и выберите правильный ответ.", uz: "Dialogni qayta o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Why does Olga find the summer in Tashkent difficult?",
          options: ["She was used to cool summers in Saint Petersburg.", "She used to live in a hot country.", "She doesn't like plov."], answer: 0,
          hint: { en: "Find “I was used to…”.", ru: "Найдите «I was used to…».", uz: "«I was used to…» ni toping." },
          why: { en: "“In Saint Petersburg I was used to cool summers.” Forty degrees is new for her.", ru: "«In Saint Petersburg I was used to cool summers» — сорок градусов для неё непривычны.", uz: "«In Saint Petersburg I was used to cool summers» — qirq daraja u uchun yangi narsa." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-be-used-to-e16", kind: "listen", instr: LISTEN,
          say: "I used to feel homesick in the evenings, but now my neighbours invite me for tea all the time.",
          prompt: "How does Olga feel in the evenings now?",
          options: ["Better: her neighbours invite her for tea.", "Homesick, like before.", "Tired after big lunches."], answer: 0,
          wrong: {
            1: { en: "used to feel homesick = in the past, not now.", ru: "used to feel homesick — так было раньше, а не сейчас.", uz: "used to feel homesick — bu ilgari edi, hozir emas." },
          },
          hint: { en: "used to = before; now = …?", ru: "used to — раньше; now — …?", uz: "used to — ilgari; now — …?" },
          why: { en: "She used to feel homesick (past), but now her neighbours invite her for tea.", ru: "Раньше она скучала по дому (used to), а теперь соседи зовут её на чай.", uz: "Ilgari u uyini sog‘inardi (used to), endi esa qo‘shnilari uni choyga taklif qilishadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-be-used-to-e17", kind: "dict", instr: DICT,
          say: "Don't worry, you'll get used to it.",
          answer: ["Don't worry, you'll get used to it.", "Do not worry, you will get used to it.", "Don't worry, you will get used to it."],
          hint: { en: "Seven words with two short forms.", ru: "Семь слов, две краткие формы.", uz: "Yetti so‘z, ikkita qisqa shakl." },
          why: { en: "Don't worry, you'll get used to it. — a friendly thing to say to someone in a new situation.", ru: "Don't worry, you'll get used to it. — дружеская фраза для человека в новой ситуации.", uz: "Don't worry, you'll get used to it. — yangi vaziyatdagi odamga aytiladigan samimiy ibora." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play. You are Olga. Read Olga's lines aloud. Then change the answers: imagine you have just moved to a new city or country. What are you used to? What are you getting used to? What can't you get used to?",
          ru: "Ролевая игра. Вы — Ольга. Читайте её реплики вслух. Затем измените ответы: представьте, что вы только что переехали в новый город или страну. К чему вы привыкли? К чему привыкаете? К чему никак не можете привыкнуть?",
          uz: "Rolli o‘yin. Siz Olgasiz. Olganing gaplarini ovoz chiqarib o‘qing. Keyin javoblarni o‘zgartiring: tasavvur qiling, siz yangi shahar yoki mamlakatga endigina ko‘chib keldingiz. Nimaga ko‘nikkansiz? Nimaga ko‘nikyapsiz? Nimaga hech ko‘nika olmayapsiz?",
        },
        lines: [
          { who: "Dilnoza", voice: "f", text: "How are you getting used to life here?", tr: { ru: "Как ты привыкаешь к здешней жизни?", uz: "Bu yerdagi hayotga qanday ko‘nikyapsiz?" } },
          { who: "Olga", voice: "f2", text: "Quite well. At first it was strange, but now I'm used to the traffic.", tr: { ru: "Неплохо. Сначала было странно, но теперь я привыкла к движению на дорогах.", uz: "Yomon emas. Avvaliga g‘alati edi, lekin endi tirbandlikka ko‘nikdim." } },
          { who: "Dilnoza", voice: "f", text: "Is there anything you can't get used to?", tr: { ru: "А есть что-то, к чему ты никак не можешь привыкнуть?", uz: "Hech ko‘nika olmayotgan narsangiz bormi?" } },
          { who: "Olga", voice: "f2", text: "The heat in July! I'm not used to forty degrees.", tr: { ru: "Жара в июле! Я не привыкла к сорока градусам.", uz: "Iyuldagi jazirama! Qirq darajaga o‘rganmaganman." } },
          { who: "Dilnoza", voice: "f", text: "Don't worry. After two summers, you'll get used to it.", tr: { ru: "Не переживай. Пара таких лет — и привыкнешь.", uz: "Xavotir olmang. Ikki yozdan keyin ko‘nikasiz." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write a message (100–130 words) to a friend about a big change in your life (a new school, job, city or flat). Say what was strange at first, what you are getting used to, what you are already used to, and one thing you can't get used to.",
          ru: "Напишите сообщение другу (100–130 слов) о большой перемене в вашей жизни (новая школа, работа, город или квартира). Расскажите, что сначала казалось странным, к чему вы привыкаете, к чему уже привыкли и к чему никак не можете привыкнуть.",
          uz: "Do‘stingizga hayotingizdagi katta o‘zgarish (yangi maktab, ish, shahar yoki kvartira) haqida xabar yozing (100–130 so‘z). Avvaliga nima g‘alati tuyulgani, nimaga ko‘nikayotganingiz, nimaga allaqachon ko‘nikkaningiz va nimaga hech ko‘nika olmayotganingizni yozing.",
        },
        tips: [
          { en: "After be / get used to: noun or verb-ing (I'm used to walking).", ru: "После be / get used to: существительное или глагол с -ing (I'm used to walking).", uz: "be / get used to dan keyin: ot yoki -ing li fe’l (I'm used to walking)." },
          { en: "Use at first… but now… to show the change.", ru: "Используйте at first… but now…, чтобы показать перемену.", uz: "O‘zgarishni ko‘rsatish uchun at first… but now… dan foydalaning." },
          { en: "You can add one used to + verb for your old life: I used to walk to school.", ru: "Можно добавить used to + глагол о прежней жизни: I used to walk to school.", uz: "Eski hayotingiz haqida used to + fe’l qo‘shishingiz mumkin: I used to walk to school." },
        ],
        model: "Hi Kamila! Sorry I haven't written for so long. I started my new job in Samarkand three weeks ago, and life is very different now. At first everything was strange. In Tashkent I used to take the metro everywhere, but here there is no metro, so I'm getting used to taking buses. I'm already used to the quiet streets, and I love walking to the Registan after work. My colleagues are really friendly, and they always invite me for lunch. The only thing I can't get used to is getting up at six! My office opens at eight, and I'm not used to such early mornings. I hope I'll get used to it soon. Come and visit me! Love, Nilufar",
        modelTr: {
          ru: "Привет, Камила! Извини, что так долго не писала. Три недели назад я начала работать на новом месте в Самарканде, и жизнь теперь совсем другая. Сначала всё было странным. В Ташкенте я везде ездила на метро, а здесь метро нет, поэтому привыкаю ездить на автобусах. К тихим улицам я уже привыкла и обожаю гулять до Регистана после работы. Коллеги очень дружелюбные и всегда зовут меня на обед. Единственное, к чему я никак не могу привыкнуть, — вставать в шесть! Мой офис открывается в восемь, а я не привыкла к таким ранним утрам. Надеюсь, скоро привыкну. Приезжай ко мне в гости! Целую, Нилуфар",
          uz: "Salom, Kamila! Uzoq vaqt yozmaganim uchun kechir. Uch hafta oldin Samarqanddagi yangi ishimni boshladim va hayot endi butunlay boshqacha. Avvaliga hammasi g‘alati edi. Toshkentda hamma joyga metroda borar edim, bu yerda esa metro yo‘q, shuning uchun avtobusda yurishga ko‘nikyapman. Tinch ko‘chalarga allaqachon ko‘nikdim va ishdan keyin Registongacha piyoda yurishni juda yaxshi ko‘raman. Hamkasblarim juda samimiy, meni doim tushlikka taklif qilishadi. Hech ko‘nika olmayotgan yagona narsa — soat oltida turish! Ofisim sakkizda ochiladi, men esa bunday erta tonglarga o‘rganmaganman. Umid qilamanki, tez orada ko‘nikaman. Mehmonga kel! Mehr bilan, Nilufar",
        },
      },
    ],
    quiz: [
      {
        id: "b1-be-used-to-q1", kind: "mc", instr: CHOOSE,
        prompt: "I've lived in Moscow for ten years, so I ___ the cold winters.",
        options: ["am used to", "used to", "use to"], answer: 0,
        wrong: {
          1: { en: "used to + verb is a past habit. Here you need be used to + noun.", ru: "used to + глагол — привычка в прошлом. Здесь нужно be used to + существительное.", uz: "used to + fe’l — o‘tmishdagi odat. Bu yerda be used to + ot kerak." },
        },
        hint: { en: "The cold winters are normal for me.", ru: "Холодные зимы для меня привычны.", uz: "Sovuq qishlar men uchun odatiy." },
        why: { en: "I am used to the cold winters = they are normal for me.", ru: "I am used to the cold winters — я привык к холодным зимам.", uz: "I am used to the cold winters — sovuq qishlarga o‘rganib qolganman." },
      },
      {
        id: "b1-be-used-to-q2", kind: "fill", instr: FILL_VERB,
        prompt: "You'll soon get used to ___ (speak) English at work.",
        answer: ["speaking"],
        tr: { ru: "Ты скоро привыкнешь говорить на работе по-английски.", uz: "Ishda ingliz tilida gapirishga tez orada ko‘nikasan." },
        hint: { en: "get used to + verb-ing.", ru: "get used to + глагол с -ing.", uz: "get used to + -ing li fe’l." },
        why: { en: "get used to speaking — to is a preposition.", ru: "get used to speaking — to здесь предлог.", uz: "get used to speaking — bu yerda to predlog." },
      },
      {
        id: "b1-be-used-to-q3", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence means “I did this in the past, but I don't now”?",
        options: ["I used to work at night.", "I'm used to working at night.", "I'm getting used to working at night."], answer: 0,
        hint: { en: "No be, no get.", ru: "Без be и без get.", uz: "be ham, get ham yo‘q." },
        why: { en: "used to + base verb = a past habit that has stopped.", ru: "used to + начальная форма — прошлая привычка, которой больше нет.", uz: "used to + asosiy shakl — to‘xtagan o‘tmishdagi odat." },
      },
      {
        id: "b1-be-used-to-q4", kind: "fix", instr: FIX,
        sentence: "Are you getting use to your new flat?", at: 3, answer: ["used"],
        hint: { en: "The phrase is get ___ to.", ru: "Фраза: get ___ to.", uz: "Ibora: get ___ to." },
        why: { en: "Are you getting used to your new flat? — always used, with -d.", ru: "Are you getting used to your new flat? — всегда used, с -d.", uz: "Are you getting used to your new flat? — doim used, -d bilan." },
      },
      {
        id: "b1-be-used-to-q5", kind: "multi", instr: CHOOSE_ALL,
        prompt: "Which sentences are correct?",
        options: [
          "It took her a year to get used to the climate.",
          "I'm not used to eat so late.",
          "Are you used to driving in the city?",
          "He can't get used to his new boss.",
        ],
        answer: [0, 2, 3],
        hint: { en: "Look at the word after to.", ru: "Посмотрите на слово после to.", uz: "to dan keyingi so‘zga qarang." },
        why: { en: "1, 3 and 4 are correct. 2 needs -ing: I'm not used to eating so late.", ru: "Верны 1, 3 и 4. Во 2 нужен -ing: I'm not used to eating so late.", uz: "1, 3 va 4 to‘g‘ri. 2 da -ing kerak: I'm not used to eating so late." },
      },
    ],
  },
  {
    id: "b1-habits-read", level: "b1", unit: "b1-u3", title: "Reading: changing habits",
    mins: 20, skills: ["reading", "vocabulary", "grammar"],
    goal: {
      en: "You will be able to read a 300-word magazine article about changing habits, find the main idea and details, make inferences, and work out new words from context.",
      ru: "Вы научитесь читать журнальную статью объёмом около 300 слов об изменении привычек: находить главную мысль и детали, делать выводы и догадываться о значении новых слов по контексту.",
      uz: "Siz o‘zgarayotgan odatlar haqidagi 300 so‘zlik jurnal maqolasini o‘qishni, asosiy fikr va tafsilotlarni topishni, xulosa chiqarishni hamda yangi so‘zlar ma’nosini kontekstdan topishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How to read an article: skim, scan, guess, infer", ru: "Как читать статью: просмотр, поиск, догадка, вывод", uz: "Maqolani qanday o‘qish kerak: ko‘z yugurtirish, qidirish, taxmin qilish, xulosa chiqarish" },
        body: {
          en: "Don't try to understand every word the first time. First skim: read the title, the first and the last paragraph, and the first sentence of each paragraph. This gives you the main idea in one minute. Then read the questions and scan: move your eyes quickly through the text to find names, numbers and key words. When you meet a new word, don't stop at once: look at the words around it. Some questions ask you to infer — to understand something the writer means but doesn't say directly. For these, always find a sentence in the text that supports your answer.",
          ru: "Не пытайтесь понять каждое слово с первого раза. Сначала просмотрите текст (skim): прочитайте заголовок, первый и последний абзацы и первое предложение каждого абзаца. Так за минуту вы поймёте главную мысль. Затем прочитайте вопросы и ищите (scan): быстро пробегайте текст глазами в поисках имён, чисел и ключевых слов. Встретив новое слово, не останавливайтесь сразу: посмотрите на слова вокруг него. Некоторые вопросы требуют вывода (infer) — понять то, что автор имеет в виду, но прямо не говорит. Для таких вопросов всегда находите в тексте предложение, которое подтверждает ваш ответ.",
          uz: "Birinchi o‘qishdayoq har bir so‘zni tushunishga urinmang. Avval ko‘z yugurtiring (skim): sarlavhani, birinchi va oxirgi xatboshini hamda har bir xatboshining birinchi gapini o‘qing. Shunda bir daqiqada asosiy fikrni tushunasiz. Keyin savollarni o‘qing va qidiring (scan): ismlar, raqamlar va kalit so‘zlarni topish uchun matnni tez ko‘zdan kechiring. Yangi so‘zga duch kelsangiz, darhol to‘xtamang: uning atrofidagi so‘zlarga qarang. Ba’zi savollar xulosa chiqarishni (infer) talab qiladi — muallif to‘g‘ridan-to‘g‘ri aytmagan, lekin nazarda tutgan narsani tushunish. Bunday savollarda javobingizni tasdiqlaydigan gapni matndan albatta toping.",
        },
        rules: [
          {
            en: "Skim for the main idea: title + first and last paragraphs + first sentence of each paragraph.",
            ru: "Просмотр для главной мысли: заголовок + первый и последний абзацы + первое предложение каждого абзаца.",
            uz: "Asosiy fikr uchun ko‘z yugurtirish: sarlavha + birinchi va oxirgi xatboshi + har bir xatboshining birinchi gapi.",
          },
          {
            en: "Scan for details: look for the key word from the question (Friday, Moscow, phones…).",
            ru: "Поиск деталей: ищите ключевое слово из вопроса (Friday, Moscow, phones…).",
            uz: "Tafsilotlarni qidirish: savoldagi kalit so‘zni izlang (Friday, Moscow, phones…).",
          },
          {
            en: "New word? Ask: Is it a noun, verb or adjective? Is the meaning positive or negative? What do the next words explain?",
            ru: "Новое слово? Спросите себя: это существительное, глагол или прилагательное? Значение положительное или отрицательное? Что объясняют следующие слова?",
            uz: "Yangi so‘zmi? O‘zingizdan so‘rang: bu ot, fe’l yoki sifatmi? Ma’nosi ijobiymi yoki salbiy? Keyingi so‘zlar nimani tushuntiradi?",
          },
          {
            en: "True / False / Not given: False = the text says the opposite. Not given = the text says nothing about it.",
            ru: "True / False / Not given: False — в тексте сказано обратное. Not given — в тексте об этом ничего не сказано.",
            uz: "True / False / Not given: False — matnda buning teskarisi aytilgan. Not given — matnda bu haqda hech narsa aytilmagan.",
          },
        ],
        pattern: "skim → read the questions → scan → check the evidence",
      },
      {
        t: "explain",
        head: { en: "Language for then and now", ru: "Лексика для «тогда и сейчас»", uz: "“O‘shanda va hozir” uchun iboralar" },
        body: {
          en: "Articles about change use the same small set of words again and again. Notice them while you read: they show you where the writer moves from the past to the present, and where the writer changes their opinion.",
          ru: "В статьях о переменах снова и снова встречается один и тот же небольшой набор слов. Замечайте их при чтении: они показывают, где автор переходит от прошлого к настоящему и где меняет точку зрения.",
          uz: "O‘zgarishlar haqidagi maqolalarda bir xil so‘zlar qayta-qayta ishlatiladi. O‘qiyotganda ularga e’tibor bering: ular muallif qayerda o‘tmishdan hozirgi kunga o‘tayotgani va qayerda fikrini o‘zgartirayotganini ko‘rsatadi.",
        },
        rules: [
          {
            en: "The past: in the old days, back then, in the past, used to / would + verb.",
            ru: "Прошлое: in the old days, back then, in the past, used to / would + глагол.",
            uz: "O‘tmish: in the old days, back then, in the past, used to / would + fe’l.",
          },
          {
            en: "The change: things began to change, first… then…, at first… but gradually…",
            ru: "Перемена: things began to change, first… then…, at first… but gradually…",
            uz: "O‘zgarish: things began to change, first… then…, at first… but gradually…",
          },
          {
            en: "The present: now, nowadays, these days, not … any more.",
            ru: "Настоящее: now, nowadays, these days, not … any more.",
            uz: "Hozirgi kun: now, nowadays, these days, not … any more.",
          },
          {
            en: "The other side: of course…, but…; instead of + noun / -ing.",
            ru: "Другая сторона: of course…, but… (конечно…, но…); instead of + существительное / -ing (вместо).",
            uz: "Boshqa tomon: of course…, but… (albatta…, lekin…); instead of + ot / -ing (o‘rniga).",
          },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "We would sit in the yard, drink green tea and talk for hours.", tr: { ru: "Мы, бывало, сидели во дворе, пили зелёный чай и часами разговаривали.", uz: "Hovlida o‘tirib, ko‘k choy ichib, soatlab suhbatlashar edik." }, hl: "would sit" },
          { en: "About twenty-five years ago, things began to change.", tr: { ru: "Примерно двадцать пять лет назад всё начало меняться.", uz: "Taxminan yigirma besh yil oldin hammasi o‘zgara boshladi." }, hl: "things began to change" },
          {
            en: "They looked at the screen instead of at each other.", tr: { ru: "Они смотрели на экран, а не друг на друга.", uz: "Ular bir-birlariga emas, ekranga qarashardi." }, hl: "instead of",
            note: { en: "instead of = in the place of. After it: a noun, a pronoun or verb-ing.", ru: "instead of = вместо. После него: существительное, местоимение или глагол с -ing.", uz: "instead of = o‘rniga. Undan keyin: ot, olmosh yoki -ing li fe’l." },
          },
          { en: "Of course, phones are not all bad.", tr: { ru: "Конечно, телефоны — это не только плохо.", uz: "Albatta, telefonlarning hammasi ham yomon emas." }, hl: "Of course" },
          { en: "Video calls were impossible in the past.", tr: { ru: "В прошлом видеозвонки были невозможны.", uz: "O‘tmishda video qo‘ng‘iroqlar imkonsiz edi." }, hl: "in the past" },
          { en: "Children are getting used to living in two worlds at the same time.", tr: { ru: "Дети привыкают жить в двух мирах одновременно.", uz: "Bolalar bir vaqtning o‘zida ikki dunyoda yashashga ko‘nikib qolishmoqda." }, hl: "getting used to living" },
          { en: "At first it was difficult, but gradually we got used to it.", tr: { ru: "Сначала было трудно, но постепенно мы привыкли.", uz: "Avvaliga qiyin edi, lekin asta-sekin ko‘nikdik." }, hl: "At first" },
          {
            en: "Now Friday is the evening we all look forward to.", tr: { ru: "Теперь пятница — это вечер, которого мы все ждём с нетерпением.", uz: "Endi juma — barchamiz intiqlik bilan kutadigan oqshom." }, hl: "look forward to",
            note: { en: "look forward to + noun / -ing, like be used to.", ru: "look forward to + существительное / -ing, как и be used to.", uz: "look forward to + ot / -ing, xuddi be used to kabi." },
          },
          { en: "Sometimes the neighbours come over, just like in the old days.", tr: { ru: "Иногда приходят соседи, совсем как в старые времена.", uz: "Ba’zan qo‘shnilar kelishadi, xuddi eski zamonlardagidek." }, hl: "just like in the old days" },
          {
            en: "Some habits are worth bringing back.", tr: { ru: "Некоторые привычки стоит вернуть.", uz: "Ba’zi odatlarni qaytarishga arziydi." }, hl: "worth bringing back",
            note: { en: "be worth + verb-ing = it is a good idea to do it.", ru: "be worth + глагол с -ing = это стоит сделать.", uz: "be worth + -ing li fe’l = buni qilishga arziydi." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "sori", ipa: "/ˈsɒr.i/", pos: "noun",
            def: { en: "a wide wooden platform in a yard where people sit, eat and drink tea (Uzbek word; also called a tapchan)", ru: "широкий деревянный помост во дворе, где сидят, едят и пьют чай (узбекское слово; также топчан)", uz: "hovlidagi keng yog‘och supa, unda o‘tirib ovqatlanishadi va choy ichishadi (so‘ri)" },
            tr: { ru: "топчан, сури", uz: "so‘ri" },
            ex: "In summer we would have dinner on the sori.",
            exTr: { ru: "Летом мы, бывало, ужинали на топчане.", uz: "Yozda so‘rida kechki ovqat qilar edik." },
          },
          {
            w: "screen", ipa: "/skriːn/", pos: "noun",
            def: { en: "the flat glass part of a TV, computer or phone where you see pictures", ru: "плоская стеклянная часть телевизора, компьютера или телефона, на которой видно изображение", uz: "televizor, kompyuter yoki telefonning tasvir ko‘rinadigan tekis shisha qismi" },
            tr: { ru: "экран", uz: "ekran" },
            ex: "Children spend too much time in front of a screen.",
            exTr: { ru: "Дети проводят слишком много времени перед экраном.", uz: "Bolalar ekran oldida juda ko‘p vaqt o‘tkazishadi." },
          },
          {
            w: "instead of", ipa: "/ɪnˈsted əv/", pos: "preposition",
            def: { en: "in the place of someone or something", ru: "вместо кого-то или чего-то", uz: "kimningdir yoki nimaningdir o‘rniga" },
            tr: { ru: "вместо", uz: "o‘rniga" },
            ex: "Let's walk instead of taking a taxi.",
            exTr: { ru: "Давай пойдём пешком, а не поедем на такси.", uz: "Taksiga o‘tirish o‘rniga piyoda boraylik." },
          },
          {
            w: "impossible", ipa: "/ɪmˈpɒs.ə.bəl/", pos: "adjective",
            def: { en: "that cannot happen or cannot be done", ru: "то, что не может произойти или быть сделано", uz: "sodir bo‘lishi yoki qilinishi mumkin bo‘lmagan" },
            tr: { ru: "невозможный", uz: "imkonsiz" },
            ex: "Without a map, it was impossible to find the house.",
            exTr: { ru: "Без карты найти дом было невозможно.", uz: "Xaritasiz uyni topish imkonsiz edi." },
          },
          {
            w: "present", ipa: "/ˈprez.ənt/", pos: "adjective",
            def: { en: "in a place, and paying attention to what is happening there", ru: "находящийся где-то и обращающий внимание на происходящее; присутствующий", uz: "biror joyda bo‘lgan va u yerda bo‘layotgan narsaga e’tibor qaratgan; hozir bo‘lgan" },
            tr: { ru: "присутствующий", uz: "hozir, ishtirok etayotgan" },
            ex: "He was at the table, but he wasn't really present.",
            exTr: { ru: "Он сидел за столом, но мыслями был не здесь.", uz: "U dasturxon atrofida edi, lekin xayoli boshqa yerda edi." },
          },
          {
            w: "experiment", ipa: "/ɪkˈsper.ɪ.mənt/", pos: "noun",
            def: { en: "trying something new to see what happens", ru: "попытка сделать что-то новое, чтобы посмотреть, что получится; эксперимент", uz: "nima bo‘lishini ko‘rish uchun yangi narsani sinab ko‘rish; tajriba" },
            tr: { ru: "эксперимент", uz: "tajriba, eksperiment" },
            ex: "As an experiment, I didn't use social media for a week.",
            exTr: { ru: "В качестве эксперимента я неделю не заходил в соцсети.", uz: "Tajriba sifatida bir hafta ijtimoiy tarmoqlardan foydalanmadim." },
          },
          {
            w: "nervous", ipa: "/ˈnɜː.vəs/", pos: "adjective",
            def: { en: "a little worried or afraid", ru: "немного обеспокоенный или испуганный", uz: "biroz xavotirli yoki qo‘rqib turgan" },
            tr: { ru: "нервный, взволнованный", uz: "hayajonli, asabiy" },
            ex: "I was nervous before my first English exam.",
            exTr: { ru: "Я волновался перед первым экзаменом по английскому.", uz: "Birinchi ingliz tili imtihonimdan oldin hayajonlandim." },
          },
          {
            w: "look forward to", ipa: "/lʊk ˈfɔː.wəd tə/", pos: "phrase",
            def: { en: "to feel happy about something that is going to happen", ru: "радостно ждать того, что должно произойти", uz: "bo‘ladigan narsani xursandchilik bilan kutmoq" },
            tr: { ru: "ждать с нетерпением", uz: "intiqlik bilan kutmoq" },
            ex: "I'm looking forward to the holidays.",
            exTr: { ru: "Я с нетерпением жду каникул.", uz: "Ta’tilni intiqlik bilan kutyapman." },
          },
          {
            w: "board game", ipa: "/ˈbɔːd ɡeɪm/", pos: "noun",
            def: { en: "a game like chess that you play on a board on a table", ru: "игра вроде шахмат, в которую играют на доске за столом; настольная игра", uz: "shaxmat kabi stol ustidagi taxtada o‘ynaladigan o‘yin" },
            tr: { ru: "настольная игра", uz: "stol o‘yini" },
            ex: "On rainy days we play board games.",
            exTr: { ru: "В дождливые дни мы играем в настольные игры.", uz: "Yomg‘irli kunlarda stol o‘yinlarini o‘ynaymiz." },
          },
          {
            w: "worth", ipa: "/wɜːθ/", pos: "adjective",
            def: { en: "good or useful enough to do (be worth + verb-ing)", ru: "достаточно хороший или полезный, чтобы это сделать (be worth + глагол с -ing); стоящий", uz: "qilishga arziydigan darajada yaxshi yoki foydali (be worth + -ing li fe’l)" },
            tr: { ru: "стоящий", uz: "arziydigan" },
            ex: "The museum is worth visiting.",
            exTr: { ru: "Этот музей стоит посетить.", uz: "Bu muzeyni ko‘rishga arziydi." },
          },
          {
            w: "come over", ipa: "/kʌm ˈəʊ.və/", pos: "phrasal verb",
            def: { en: "to visit someone at their home", ru: "прийти к кому-то в гости домой", uz: "kimningdir uyiga mehmonga kelmoq" },
            tr: { ru: "заходить в гости", uz: "mehmonga kelmoq" },
            ex: "Why don't you come over for dinner on Saturday?",
            exTr: { ru: "Почему бы тебе не зайти к нам на ужин в субботу?", uz: "Shanba kuni kechki ovqatga kelmaysanmi?" },
          },
        ],
      },
      {
        t: "reading",
        title: "The evenings we lost — and found again",
        text: "When my grandfather Rustam talks about his childhood in Jizzakh, he always starts with the evenings. “After dinner, nobody went anywhere,” he says. “We would sit on the big wooden sori in the yard, drink green tea and talk for hours. My father used to tell us stories about his army days, and the neighbours would often join us.”\n\nAbout twenty-five years ago, things began to change. First came satellite television with dozens of channels. Families still sat together, but now they looked at the screen instead of at each other. Then, about ten years ago, smartphones arrived, and the change became much bigger. My grandfather remembers one evening very clearly: “Eight people were sitting at the table, and seven of them were looking at their phones. I was the only one who was talking — to myself!”\n\nOf course, phones are not all bad. My aunt in Moscow sees her grandchildren on video calls every week, which was impossible in the past. My cousin learned to cook plov from an online video. But many parents worry that their children are getting used to living in two worlds at the same time and are only half present in each one.\n\nLast year my family decided to try an experiment. Every Friday evening, we put all our phones in a basket by the door. At first it was difficult. My younger brother kept asking what time it was, and my mother was nervous that she was missing important messages. But gradually we got used to it. Now Friday is the evening we all look forward to. We play board games, my grandfather tells his old stories, and sometimes the neighbours come over, just like in the old days.\n\n“You see,” my grandfather said last week with a smile, “some habits are worth bringing back.”",
        tr: {
          ru: "Когда мой дедушка Рустам рассказывает о своём детстве в Джизаке, он всегда начинает с вечеров. «После ужина никто никуда не уходил, — говорит он. — Мы сидели на большом деревянном топчане во дворе, пили зелёный чай и часами разговаривали. Отец рассказывал нам истории о своей службе в армии, а соседи часто к нам присоединялись».\n\nПримерно двадцать пять лет назад всё начало меняться. Сначала появилось спутниковое телевидение с десятками каналов. Семьи по-прежнему сидели вместе, но теперь смотрели на экран, а не друг на друга. Потом, лет десять назад, появились смартфоны, и перемены стали гораздо сильнее. Дедушка хорошо помнит один вечер: «За столом сидели восемь человек, и семеро из них смотрели в телефоны. Разговаривал только я — сам с собой!»\n\nКонечно, телефоны — это не только плохо. Моя тётя в Москве каждую неделю видит внуков по видеосвязи, что раньше было невозможно. Мой двоюродный брат научился готовить плов по видео из интернета. Но многие родители беспокоятся, что их дети привыкают жить в двух мирах одновременно и в каждом из них присутствуют лишь наполовину.\n\nВ прошлом году наша семья решила провести эксперимент. Каждую пятницу вечером мы кладём все телефоны в корзину у двери. Сначала было трудно. Младший брат постоянно спрашивал, который час, а мама нервничала, что пропускает важные сообщения. Но постепенно мы привыкли. Теперь пятница — это вечер, которого мы все ждём. Мы играем в настольные игры, дедушка рассказывает свои старые истории, а иногда заходят соседи — совсем как в старые времена.\n\n«Видишь, — сказал мне дедушка на прошлой неделе с улыбкой, — некоторые привычки стоит вернуть».",
          uz: "Bobom Rustam Jizzaxdagi bolaligi haqida gapirganda, har doim oqshomlardan boshlaydilar. “Kechki ovqatdan keyin hech kim hech qayerga ketmas edi, — deydilar u kishi. — Hovlidagi katta yog‘och so‘rida o‘tirib, ko‘k choy ichar va soatlab suhbatlashar edik. Otam bizga harbiy xizmatdagi kunlari haqida hikoyalar aytib berar, qo‘shnilar ham tez-tez bizga qo‘shilishar edi.”\n\nTaxminan yigirma besh yil oldin hammasi o‘zgara boshladi. Avval o‘nlab kanalli sun’iy yo‘ldosh televideniyesi paydo bo‘ldi. Oilalar hamon birga o‘tirishar, lekin endi bir-birlariga emas, ekranga qarashar edi. Keyin, taxminan o‘n yil oldin, smartfonlar paydo bo‘ldi va o‘zgarish ancha kuchaydi. Bobom bir oqshomni juda aniq eslaydilar: “Dasturxon atrofida sakkiz kishi o‘tirgan edi, ulardan yettitasi telefoniga qarab o‘tirardi. Faqat men gapirayotgan edim — o‘zim bilan o‘zim!”\n\nAlbatta, telefonlarning hammasi ham yomon emas. Moskvadagi xolam har hafta nevaralarini video qo‘ng‘iroq orqali ko‘radilar, o‘tmishda bu imkonsiz edi. Amakivachcham internetdagi videodan palov pishirishni o‘rgandi. Lekin ko‘p ota-onalar farzandlari bir vaqtning o‘zida ikki dunyoda yashashga ko‘nikib qolayotganidan va ularning har birida faqat yarim-yorti hozir bo‘layotganidan xavotirda.\n\nO‘tgan yili oilamiz bir tajriba o‘tkazishga qaror qildi. Har juma kuni kechqurun barcha telefonlarimizni eshik yonidagi savatga solib qo‘yamiz. Avvaliga qiyin bo‘ldi. Ukam tinmay soat necha bo‘lganini so‘rardi, onam esa muhim xabarlarni o‘tkazib yuborayotganidan xavotirlanardilar. Lekin asta-sekin ko‘nikdik. Endi juma — barchamiz intiqlik bilan kutadigan oqshom. Stol o‘yinlarini o‘ynaymiz, bobom eski hikoyalarini aytib beradilar, ba’zan esa qo‘shnilar kelishadi — xuddi eski zamonlardagidek.\n\n“Ko‘rdingmi, — dedilar bobom o‘tgan hafta jilmayib, — ba’zi odatlarni qaytarishga arziydi.”",
        },
        note: {
          en: "Read the article once quickly for the main idea (2 minutes). Then read the questions and go back to the text for the details.",
          ru: "Сначала быстро прочитайте статью, чтобы понять главную мысль (2 минуты). Затем прочитайте вопросы и вернитесь к тексту за деталями.",
          uz: "Avval asosiy fikrni tushunish uchun maqolani tez o‘qib chiqing (2 daqiqa). Keyin savollarni o‘qing va tafsilotlar uchun matnga qayting.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I look forward to see my grandparents.", right: "I look forward to seeing my grandparents.",
            why: {
              en: "In look forward to, to is a preposition (like in be used to), so use verb-ing.",
              ru: "В look forward to слово to — предлог (как в be used to), поэтому нужен глагол с -ing.",
              uz: "look forward to da to — predlog (be used to dagi kabi), shuning uchun -ing li fe’l kerak.",
            },
          },
          {
            wrong: "This habit is worth to bring back.", right: "This habit is worth bringing back.",
            why: {
              en: "be worth + verb-ing. Russian «стоит вернуть» has an infinitive, English doesn't.",
              ru: "be worth + глагол с -ing. В русском «стоит вернуть» — инфинитив, а в английском -ing.",
              uz: "be worth + -ing li fe’l. “Qaytarishga arziydi” ni so‘zma-so‘z tarjima qilmang.",
            },
          },
          {
            wrong: "They looked at their phones instead of talk.", right: "They looked at their phones instead of talking.",
            why: {
              en: "instead of is a preposition too: instead of + noun or verb-ing.",
              ru: "instead of — тоже предлог: instead of + существительное или глагол с -ing.",
              uz: "instead of ham predlog: instead of + ot yoki -ing li fe’l.",
            },
          },
          {
            wrong: "My grandfather remembers very clearly one evening.", right: "My grandfather remembers one evening very clearly.",
            why: {
              en: "In English, don't put an adverb between the verb and its object: verb + object + adverb.",
              ru: "В английском наречие не ставят между глаголом и дополнением: глагол + дополнение + наречие.",
              uz: "Ingliz tilida ravish fe’l bilan to‘ldiruvchi orasiga qo‘yilmaydi: fe’l + to‘ldiruvchi + ravish.",
            },
          },
          {
            wrong: "In the past, people would have more free time.", right: "In the past, people used to have more free time.",
            why: {
              en: "have (= possess) is a state, so would is not possible. Use used to or had.",
              ru: "have (= иметь) — состояние, поэтому would невозможен. Нужно used to или had.",
              uz: "have (= ega bo‘lmoq) — holat, shuning uchun would ishlatilmaydi. used to yoki had kerak.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-habits-read-e1", kind: "mc",
          instr: { en: "Skim the article. Choose the main idea.", ru: "Просмотрите статью. Выберите главную мысль.", uz: "Maqolaga ko‘z yugurting. Asosiy fikrni tanlang." },
          prompt: "What is the article mainly about?",
          options: [
            "How technology changed family evenings, and how one family brought the old habit back",
            "Why smartphones are bad for children's eyes",
            "The history of television in Uzbekistan",
            "How to cook plov from an online video",
          ],
          answer: 0,
          wrong: {
            3: { en: "This is only one small detail in paragraph 3.", ru: "Это лишь одна небольшая деталь из третьего абзаца.", uz: "Bu 3-xatboshidagi kichik bir tafsilot, xolos." },
          },
          hint: { en: "Read the title and the first and last paragraphs.", ru: "Прочитайте заголовок, первый и последний абзацы.", uz: "Sarlavhani, birinchi va oxirgi xatboshini o‘qing." },
          why: { en: "The article moves from old evenings → TV and phones → a Friday experiment that brought the old evenings back.", ru: "Статья идёт от прежних вечеров → к телевизору и телефонам → к пятничному эксперименту, который вернул старые вечера.", uz: "Maqola eski oqshomlardan → televizor va telefonlarga → eski oqshomlarni qaytargan juma tajribasiga o‘tadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habits-read-e2", kind: "mc",
          instr: { en: "Scan the article and choose the correct answer.", ru: "Найдите ответ в статье и выберите его.", uz: "Maqoladan javobni topib, to‘g‘risini tanlang." },
          prompt: "What did the grandfather's family use to do after dinner?",
          options: ["They sat in the yard, drank tea and talked.", "They watched satellite TV.", "They visited the neighbours' houses.", "They played board games."], answer: 0,
          hint: { en: "Look at paragraph 1.", ru: "Посмотрите первый абзац.", uz: "1-xatboshiga qarang." },
          why: { en: "“We would sit on the big wooden sori in the yard, drink green tea and talk for hours.”", ru: "В первом абзаце: «We would sit on the big wooden sori in the yard, drink green tea and talk for hours.»", uz: "«We would sit on the big wooden sori in the yard, drink green tea and talk for hours.»" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habits-read-e3", kind: "mc",
          instr: { en: "Scan the article and choose the correct answer.", ru: "Найдите ответ в статье и выберите его.", uz: "Maqoladan javobni topib, to‘g‘risini tanlang." },
          prompt: "Which came first, according to the article?",
          options: ["Satellite television", "Smartphones", "Video calls"], answer: 0,
          hint: { en: "Look for First came… and Then…", ru: "Найдите First came… и Then…", uz: "First came… va Then… ni toping." },
          why: { en: "“First came satellite television… Then, about ten years ago, smartphones arrived.”", ru: "«First came satellite television… Then, about ten years ago, smartphones arrived» — сначала спутниковое ТВ, потом смартфоны.", uz: "«First came satellite television… Then, about ten years ago, smartphones arrived» — avval sun’iy yo‘ldosh televideniyesi, keyin smartfonlar." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habits-read-e4", kind: "mc",
          instr: { en: "What can you infer? Choose the best answer.", ru: "Какой вывод можно сделать? Выберите лучший ответ.", uz: "Qanday xulosa chiqarish mumkin? Eng yaxshi javobni tanlang." },
          prompt: "“I was the only one who was talking — to myself!” What does the grandfather mean?",
          options: ["Nobody was listening to him.", "He likes talking to himself.", "He was telling the family a story and they loved it.", "He was talking on the phone."], answer: 0,
          wrong: {
            1: { en: "He is making a joke. He doesn't really enjoy it.", ru: "Он шутит. На самом деле ему это не нравится.", uz: "U hazillashyapti. Aslida bu unga yoqmaydi." },
          },
          hint: { en: "The other seven people were looking at their phones.", ru: "Остальные семеро смотрели в телефоны.", uz: "Qolgan yetti kishi telefoniga qarab o‘tirgan edi." },
          why: { en: "Everyone was looking at their phones, so in fact nobody was listening. The writer doesn't say this directly: we infer it.", ru: "Все смотрели в телефоны, значит, его никто не слушал. Автор не говорит это прямо — мы делаем вывод.", uz: "Hamma telefoniga qarab o‘tirgan, demak, uni hech kim tinglamagan. Muallif buni to‘g‘ridan-to‘g‘ri aytmaydi — biz xulosa chiqaramiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habits-read-e5", kind: "multi",
          instr: { en: "Choose all the good things about phones that the writer mentions.", ru: "Выберите все плюсы телефонов, которые упоминает автор.", uz: "Muallif tilga olgan telefonlarning barcha yaxshi tomonlarini tanlang." },
          prompt: "According to paragraph 3, phones…",
          options: [
            "let the aunt see her grandchildren every week.",
            "helped the cousin learn to cook plov.",
            "help children sleep better.",
            "bring the neighbours together.",
          ],
          answer: [0, 1],
          hint: { en: "Paragraph 3 starts with “Of course, phones are not all bad.”", ru: "Третий абзац начинается с «Of course, phones are not all bad.»", uz: "3-xatboshi «Of course, phones are not all bad.» bilan boshlanadi." },
          why: { en: "Only the video calls and the plov video are mentioned. Sleep is not mentioned, and the neighbours come back only when the phones are in the basket.", ru: "Упомянуты только видеозвонки и видео о плове. О сне ничего нет, а соседи возвращаются, только когда телефоны лежат в корзине.", uz: "Faqat video qo‘ng‘iroqlar va palov videosi tilga olingan. Uyqu haqida gap yo‘q, qo‘shnilar esa faqat telefonlar savatda bo‘lganda kelishadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habits-read-e6", kind: "mc",
          instr: { en: "True, False or Not given?", ru: "Верно, неверно или не сказано?", uz: "To‘g‘ri, noto‘g‘ri yoki aytilmagan?" },
          prompt: "The family's phone-free evening is on Sunday.",
          options: ["True", "False", "Not given"], answer: 1,
          hint: { en: "Scan for the day of the week.", ru: "Найдите в тексте день недели.", uz: "Matndan hafta kunini qidiring." },
          why: { en: "False: “Every Friday evening, we put all our phones in a basket.”", ru: "Неверно: «Every Friday evening, we put all our phones in a basket» — по пятницам.", uz: "Noto‘g‘ri: «Every Friday evening, we put all our phones in a basket» — juma kunlari." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habits-read-e7", kind: "mc",
          instr: { en: "True, False or Not given?", ru: "Верно, неверно или не сказано?", uz: "To‘g‘ri, noto‘g‘ri yoki aytilmagan?" },
          prompt: "The grandfather has his own smartphone.",
          options: ["True", "False", "Not given"], answer: 2,
          wrong: {
            1: { en: "The text doesn't say that he hasn't got one. It says nothing about it.", ru: "В тексте не сказано, что у него нет телефона. Об этом вообще ничего не сказано.", uz: "Matnda uning telefoni yo‘qligi aytilmagan. Bu haqda umuman gap yo‘q." },
          },
          hint: { en: "Is there any sentence about the grandfather's own phone?", ru: "Есть ли предложение о собственном телефоне дедушки?", uz: "Bobomning o‘z telefoni haqida gap bormi?" },
          why: { en: "Not given: the article never says if he has a smartphone or not.", ru: "Не сказано: в статье нигде не говорится, есть ли у него смартфон.", uz: "Aytilmagan: maqolada uning smartfoni bor-yo‘qligi aytilmagan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habits-read-e8", kind: "mc",
          instr: { en: "Guess the meaning from context.", ru: "Догадайтесь о значении по контексту.", uz: "Ma’nosini kontekstdan toping." },
          prompt: "Children are “only half present in each one”. This means they…",
          options: ["don't give full attention to either world.", "are at home only half of the day.", "get half of their presents online."], answer: 0,
          wrong: {
            2: { en: "Here present is an adjective (= here, paying attention), not a noun (= a gift).", ru: "Здесь present — прилагательное (= присутствующий, внимательный), а не существительное (= подарок).", uz: "Bu yerda present — sifat (= hozir bo‘lgan, e’tiborli), ot (= sovg‘a) emas." },
          },
          hint: { en: "two worlds = real life and the phone.", ru: "two worlds = реальная жизнь и телефон.", uz: "two worlds = haqiqiy hayot va telefon." },
          why: { en: "They live in two worlds at once, so their attention is split: they are not fully in either one.", ru: "Они живут в двух мирах сразу, и их внимание разделено: ни в одном мире они не присутствуют полностью.", uz: "Ular bir vaqtda ikki dunyoda yashaydi, diqqati bo‘linib ketadi: hech birida to‘liq hozir emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habits-read-e9", kind: "mc",
          instr: { en: "What can you infer? Choose the best answer.", ru: "Какой вывод можно сделать? Выберите лучший ответ.", uz: "Qanday xulosa chiqarish mumkin? Eng yaxshi javobni tanlang." },
          prompt: "How does the grandfather feel about the Friday experiment?",
          options: ["Happy — he thinks it was a good idea.", "Angry — he misses his phone.", "Nervous — he is worried about messages."], answer: 0,
          wrong: {
            2: { en: "It was the mother who was nervous about messages.", ru: "Из-за сообщений нервничала мама, а не дедушка.", uz: "Xabarlar haqida bobo emas, ona xavotirlangan." },
          },
          hint: { en: "Look at the last paragraph: with a smile…", ru: "Посмотрите последний абзац: with a smile…", uz: "Oxirgi xatboshiga qarang: with a smile…" },
          why: { en: "He smiles and says some habits are worth bringing back, so he is pleased.", ru: "Он улыбается и говорит, что некоторые привычки стоит вернуть, — значит, он доволен.", uz: "U jilmayib, ba’zi odatlarni qaytarishga arziydi, deydi — demak, u mamnun." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habits-read-e10", kind: "match",
          instr: { en: "Match the words from the article with their meanings.", ru: "Соедините слова из статьи с их значениями.", uz: "Maqoladagi so‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "experiment", m: { en: "trying something new to see what happens", ru: "попытка сделать что-то новое, чтобы посмотреть, что выйдет", uz: "nima bo‘lishini ko‘rish uchun yangi narsani sinash" } },
            { en: "gradually", m: { en: "slowly, step by step", ru: "медленно, шаг за шагом", uz: "sekin-asta, qadam-baqadam" } },
            { en: "look forward to", m: { en: "feel happy about something in the future", ru: "радостно ждать чего-то в будущем", uz: "kelajakdagi narsani xursand bo‘lib kutmoq" } },
            { en: "come over", m: { en: "visit someone's home", ru: "прийти к кому-то в гости", uz: "kimningdir uyiga mehmonga kelmoq" } },
            { en: "worth", m: { en: "good enough to do", ru: "достаточно хороший, чтобы это сделать", uz: "qilishga arziydigan" } },
          ],
          hint: { en: "Find each word in the text and read the sentence around it.", ru: "Найдите каждое слово в тексте и прочитайте предложение вокруг него.", uz: "Har bir so‘zni matndan topib, atrofidagi gapni o‘qing." },
          why: { en: "The context helps: “At first it was difficult. But gradually we got used to it” → gradually = step by step.", ru: "Помогает контекст: «At first it was difficult. But gradually we got used to it» → gradually = шаг за шагом.", uz: "Kontekst yordam beradi: «At first it was difficult. But gradually we got used to it» → gradually = qadam-baqadam." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habits-read-e11", kind: "fill",
          instr: { en: "Complete the sentence with one word from the article.", ru: "Дополните предложение одним словом из статьи.", uz: "Gapni maqoladagi bitta so‘z bilan to‘ldiring." },
          prompt: "Every Friday evening, the family puts all their phones in a ___ by the door.",
          answer: ["basket"],
          tr: { ru: "Каждую пятницу вечером семья кладёт все телефоны в корзину у двери.", uz: "Har juma kuni kechqurun oila barcha telefonlarini eshik yonidagi savatga soladi." },
          hint: { en: "Paragraph 4.", ru: "Четвёртый абзац.", uz: "4-xatboshi." },
          why: { en: "“…we put all our phones in a basket by the door.”", ru: "«…we put all our phones in a basket by the door» — в корзину.", uz: "«…we put all our phones in a basket by the door» — savatga." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habits-read-e12", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "At first it was difficult, but gradually we got ___ to it.",
          answer: ["used"],
          tr: { ru: "Сначала было трудно, но постепенно мы привыкли.", uz: "Avvaliga qiyin edi, lekin asta-sekin ko‘nikdik." },
          hint: { en: "get ___ to = привыкнуть / ko‘nikmoq.", ru: "get ___ to = привыкнуть.", uz: "get ___ to = ko‘nikmoq." },
          why: { en: "got used to it = it became normal for us.", ru: "got used to it — мы привыкли, это стало нормой.", uz: "got used to it — ko‘nikdik, odatiy bo‘lib qoldi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habits-read-e13", kind: "order", instr: ORDER_Q,
          words: ["Why", "did", "the", "family", "put", "their", "phones", "in", "a", "basket?"],
          tr: { ru: "Почему семья складывала телефоны в корзину?", uz: "Nega oila telefonlarini savatga solardi?" },
          hint: { en: "Why + did + subject + verb…?", ru: "Why + did + подлежащее + глагол…?", uz: "Why + did + ega + fe’l…?" },
          why: { en: "Why did the family put their phones in a basket? — to spend the evening together.", ru: "Why did the family put their phones in a basket? — чтобы провести вечер вместе.", uz: "Why did the family put their phones in a basket? — kechni birga o‘tkazish uchun." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habits-read-e14", kind: "fix", instr: FIX,
          sentence: "We would sit in the yard and talked for hours.", at: 7, answer: ["talk"],
          hint: { en: "would + sit … and + ?", ru: "would + sit … and + ?", uz: "would + sit … and + ?" },
          why: { en: "Both verbs follow would, so both are base forms: would sit … and talk.", ru: "Оба глагола зависят от would, поэтому оба в начальной форме: would sit … and talk.", uz: "Ikkala fe’l ham would ga bog‘liq, shuning uchun ikkalasi ham asosiy shaklda: would sit … and talk." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habits-read-e15", kind: "fix", instr: FIX,
          sentence: "My younger brother kept ask what time it was.", at: 4, answer: ["asking"],
          hint: { en: "keep (kept) + verb-ing = do something again and again.", ru: "keep (kept) + глагол с -ing = делать что-то снова и снова.", uz: "keep (kept) + -ing li fe’l = biror ishni qayta-qayta qilmoq." },
          why: { en: "My younger brother kept asking what time it was. — he asked again and again.", ru: "My younger brother kept asking what time it was. — он постоянно спрашивал.", uz: "My younger brother kept asking what time it was. — u tinmay so‘rardi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habits-read-e16", kind: "dict", instr: DICT,
          say: "Some habits are worth bringing back.",
          answer: ["Some habits are worth bringing back."],
          hint: { en: "Six words. worth + -ing.", ru: "Шесть слов. worth + -ing.", uz: "Olti so‘z. worth + -ing." },
          why: { en: "The grandfather's last words — the message of the whole article.", ru: "Последние слова дедушки — главная мысль всей статьи.", uz: "Bobomning so‘nggi so‘zlari — butun maqolaning asosiy g‘oyasi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat these sentences from the article. Then tell a partner in your own words: what did the family use to do, what changed, and what do they do now?",
          ru: "Послушайте и повторите эти предложения из статьи. Затем своими словами расскажите партнёру: что семья делала раньше, что изменилось и что они делают сейчас?",
          uz: "Maqoladagi bu gaplarni tinglang va takrorlang. Keyin o‘z so‘zlaringiz bilan sherigingizga aytib bering: oila ilgari nima qilardi, nima o‘zgardi va hozir nima qilishadi?",
        },
        lines: [
          { voice: "m", text: "After dinner, nobody went anywhere.", tr: { ru: "После ужина никто никуда не уходил.", uz: "Kechki ovqatdan keyin hech kim hech qayerga ketmas edi." } },
          { voice: "m2", text: "We would sit in the yard, drink green tea and talk for hours.", tr: { ru: "Мы сидели во дворе, пили зелёный чай и часами разговаривали.", uz: "Hovlida o‘tirib, ko‘k choy ichib, soatlab suhbatlashar edik." } },
          { voice: "f", text: "Families still sat together, but now they looked at the screen.", tr: { ru: "Семьи всё ещё сидели вместе, но теперь смотрели на экран.", uz: "Oilalar hamon birga o‘tirishar, lekin endi ekranga qarashar edi." } },
          { voice: "f2", text: "At first it was difficult, but gradually we got used to it.", tr: { ru: "Сначала было трудно, но постепенно мы привыкли.", uz: "Avvaliga qiyin edi, lekin asta-sekin ko‘nikdik." } },
          { voice: "m", text: "Some habits are worth bringing back.", tr: { ru: "Некоторые привычки стоит вернуть.", uz: "Ba’zi odatlarni qaytarishga arziydi." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write a paragraph (100–130 words) about a habit in your family that has changed. What did people use to do? What changed, and why? Is the change good or bad? Use at least three then-and-now phrases from the lesson.",
          ru: "Напишите абзац (100–130 слов) о привычке в вашей семье, которая изменилась. Что люди делали раньше? Что изменилось и почему? Это хорошая перемена или плохая? Используйте хотя бы три выражения «тогда и сейчас» из урока.",
          uz: "Oilangizda o‘zgargan bir odat haqida xatboshi yozing (100–130 so‘z). Ilgari odamlar nima qilishardi? Nima o‘zgardi va nega? Bu o‘zgarish yaxshimi yoki yomonmi? Darsdagi kamida uchta “o‘shanda va hozir” iborasidan foydalaning.",
        },
        tips: [
          { en: "Past habits: used to / would. The change: at first… but gradually… Now: nowadays, these days.", ru: "Прошлые привычки: used to / would. Перемена: at first… but gradually… Сейчас: nowadays, these days.", uz: "O‘tmishdagi odatlar: used to / would. O‘zgarish: at first… but gradually… Hozir: nowadays, these days." },
          { en: "Show both sides: Of course, … but …", ru: "Покажите обе стороны: Of course, … but …", uz: "Ikkala tomonni ko‘rsating: Of course, … but …" },
        ],
        model: "In the old days, my family used to eat breakfast together every morning. My mother would make fried eggs and hot tea, and my father would read us the news from the newspaper. About five years ago, things began to change. My parents started working longer hours, and my sister and I had lessons very early, so nowadays everybody eats at a different time. Usually we just grab a piece of bread and run. Of course, this saves time, but I think we have lost something important. At the weekend, however, we still have a big family breakfast, and I always look forward to it. Maybe one day we will bring back our old habit every day.",
        modelTr: {
          ru: "Раньше наша семья каждое утро завтракала вместе. Мама готовила яичницу и горячий чай, а папа читал нам новости из газеты. Лет пять назад всё начало меняться. Родители стали работать дольше, а у нас с сестрой уроки начинались очень рано, поэтому теперь все едят в разное время. Обычно мы просто хватаем кусок хлеба и убегаем. Конечно, это экономит время, но, по-моему, мы потеряли что-то важное. Однако по выходным у нас всё ещё большой семейный завтрак, и я всегда жду его с нетерпением. Может быть, однажды мы вернём нашу старую привычку на каждый день.",
          uz: "Ilgari oilamiz har kuni ertalab birga nonushta qilar edi. Onam tuxum qovurib, issiq choy damlar, otam esa bizga gazetadan yangiliklarni o‘qib berar edilar. Taxminan besh yil oldin hammasi o‘zgara boshladi. Ota-onam ko‘proq ishlay boshlashdi, opam bilan mening darslarim esa juda erta boshlanardi, shuning uchun hozirgi kunda hamma har xil vaqtda ovqatlanadi. Odatda bir burda non olib, yugurib chiqib ketamiz. Albatta, bu vaqtni tejaydi, lekin menimcha, biz muhim bir narsani yo‘qotdik. Biroq dam olish kunlari hamon katta oilaviy nonushta qilamiz va men uni doim intiqlik bilan kutaman. Balki bir kun kelib eski odatimizni har kunga qaytararmiz.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-habits-read-q1", kind: "mc",
        instr: { en: "Choose the correct answer about the article.", ru: "Выберите правильный ответ по статье.", uz: "Maqola bo‘yicha to‘g‘ri javobni tanlang." },
        prompt: "Where does the writer's aunt live?",
        options: ["In Moscow", "In Jizzakh", "In Tashkent"], answer: 0,
        hint: { en: "Scan paragraph 3 for a city.", ru: "Найдите название города в третьем абзаце.", uz: "3-xatboshidan shahar nomini qidiring." },
        why: { en: "“My aunt in Moscow sees her grandchildren on video calls every week.”", ru: "«My aunt in Moscow…» — тётя живёт в Москве.", uz: "«My aunt in Moscow…» — xola Moskvada yashaydi." },
      },
      {
        id: "b1-habits-read-q2", kind: "mc",
        instr: { en: "True, False or Not given?", ru: "Верно, неверно или не сказано?", uz: "To‘g‘ri, noto‘g‘ri yoki aytilmagan?" },
        prompt: "At first, the Friday experiment was easy for the whole family.",
        options: ["True", "False", "Not given"], answer: 1,
        hint: { en: "Look for At first…", ru: "Найдите At first…", uz: "At first… ni toping." },
        why: { en: "False: “At first it was difficult.”", ru: "Неверно: «At first it was difficult» — сначала было трудно.", uz: "Noto‘g‘ri: «At first it was difficult» — avvaliga qiyin bo‘lgan." },
      },
      {
        id: "b1-habits-read-q3", kind: "fill",
        instr: { en: "Write one word from the article.", ru: "Напишите одно слово из статьи.", uz: "Maqoladan bitta so‘z yozing." },
        prompt: "They looked at the screen ___ of at each other.",
        answer: ["instead"],
        tr: { ru: "Они смотрели на экран, а не друг на друга.", uz: "Ular bir-birlariga emas, ekranga qarashardi." },
        hint: { en: "___ of = in the place of.", ru: "___ of = вместо.", uz: "___ of = o‘rniga." },
        why: { en: "instead of = in the place of.", ru: "instead of = вместо.", uz: "instead of = o‘rniga." },
      },
      {
        id: "b1-habits-read-q4", kind: "mc", instr: CHOOSE,
        prompt: "I'm really looking forward to ___ my cousins in the summer.",
        options: ["seeing", "see", "saw"], answer: 0,
        hint: { en: "to is a preposition here.", ru: "to здесь — предлог.", uz: "to bu yerda — predlog." },
        why: { en: "look forward to + verb-ing: looking forward to seeing.", ru: "look forward to + глагол с -ing: looking forward to seeing.", uz: "look forward to + -ing li fe’l: looking forward to seeing." },
      },
      {
        id: "b1-habits-read-q5", kind: "mc",
        instr: { en: "What can you infer? Choose the best answer.", ru: "Какой вывод можно сделать? Выберите лучший ответ.", uz: "Qanday xulosa chiqarish mumkin? Eng yaxshi javobni tanlang." },
        prompt: "What is the writer's opinion of phones?",
        options: ["They are useful, but they shouldn't replace time together.", "They are completely bad and should be banned.", "They are more important than family."], answer: 0,
        hint: { en: "Paragraph 3 shows good points; paragraph 4 shows a solution.", ru: "В третьем абзаце — плюсы, в четвёртом — решение.", uz: "3-xatboshida yaxshi tomonlari, 4-xatboshida yechim berilgan." },
        why: { en: "The writer says phones are not all bad, but the family still chooses phone-free evenings.", ru: "Автор признаёт, что телефоны — это не только плохо, но семья всё равно выбирает вечера без телефонов.", uz: "Muallif telefonlarning hammasi ham yomon emasligini tan oladi, lekin oila baribir telefonsiz oqshomlarni tanlaydi." },
      },
    ],
  },
  {
    id: "b1-life-speak", level: "b1", unit: "b1-u3", title: "Speaking: your past and present",
    mins: 15, skills: ["speaking", "listening", "grammar"],
    goal: {
      en: "You will be able to give a short, well-organised talk comparing your life then and now, using used to, would, still, any more and be used to, and answer follow-up questions.",
      ru: "Вы научитесь делать короткое, хорошо построенное выступление, сравнивая свою жизнь тогда и сейчас, с помощью used to, would, still, any more и be used to, а также отвечать на уточняющие вопросы.",
      uz: "Siz used to, would, still, any more va be used to yordamida hayotingizni o‘shanda va hozir taqqoslab, qisqa va tartibli nutq so‘zlashni hamda qo‘shimcha savollarga javob berishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "A simple plan for a then-and-now talk", ru: "Простой план для рассказа «тогда и сейчас»", uz: "“O‘shanda va hozir” nutqi uchun oddiy reja" },
        body: {
          en: "When someone asks “How is your life different now?”, don't just list facts. Use a four-step plan. 1) Then: choose a time (When I was fourteen…, At school…) and describe it with used to and would. 2) Now: contrast it with nowadays, these days or now I… 3) What hasn't changed: I still… 4) Your feeling: I miss…, I prefer…, I'm glad that…, I'm used to… now. Give one or two details or examples for each step: details make a talk interesting.",
          ru: "Когда вас спрашивают «How is your life different now?», не перечисляйте просто факты. Используйте план из четырёх шагов. 1) Тогда: выберите период (When I was fourteen…, At school…) и опишите его с used to и would. 2) Сейчас: противопоставьте с помощью nowadays, these days или now I… 3) Что не изменилось: I still… 4) Ваше отношение: I miss…, I prefer…, I'm glad that…, I'm used to… now. Добавьте к каждому шагу одну-две детали или пример: именно детали делают рассказ интересным.",
          uz: "Sizdan “How is your life different now?” deb so‘rashganda, faqat faktlarni sanab o‘tmang. To‘rt bosqichli rejadan foydalaning. 1) O‘shanda: biror davrni tanlang (When I was fourteen…, At school…) va uni used to va would bilan tasvirlang. 2) Hozir: nowadays, these days yoki now I… bilan taqqoslang. 3) Nima o‘zgarmagan: I still… 4) His-tuyg‘ularingiz: I miss…, I prefer…, I'm glad that…, I'm used to… now. Har bir bosqichga bir-ikkita tafsilot yoki misol qo‘shing: nutqni aynan tafsilotlar qiziqarli qiladi.",
        },
        rules: [
          {
            en: "Then: When I was a child, I used to… · Back then, we would… · I didn't use to…",
            ru: "Тогда: When I was a child, I used to… · Back then, we would… · I didn't use to…",
            uz: "O‘shanda: When I was a child, I used to… · Back then, we would… · I didn't use to…",
          },
          {
            en: "Now: Nowadays I… · These days I… · Now I… instead.",
            ru: "Сейчас: Nowadays I… · These days I… · Now I… instead (вместо этого).",
            uz: "Hozir: Nowadays I… · These days I… · Now I… instead (buning o‘rniga).",
          },
          {
            en: "No change: I still… · …hasn't changed at all.",
            ru: "Без изменений: I still… (я всё ещё…) · …hasn't changed at all.",
            uz: "O‘zgarishsiz: I still… (men hamon…) · …hasn't changed at all.",
          },
          {
            en: "Feelings: I really miss… · I'm glad that… · I'm used to… now · I prefer my life now because…",
            ru: "Чувства: I really miss… · I'm glad that… · I'm used to… now · I prefer my life now because…",
            uz: "His-tuyg‘ular: I really miss… · I'm glad that… · I'm used to… now · I prefer my life now because…",
          },
        ],
        pattern: "then → now → still the same → how I feel",
      },
      {
        t: "explain",
        head: { en: "still, any more, no longer — and buying time", ru: "still, any more, no longer — и как выиграть время", uz: "still, any more, no longer — va o‘ylash uchun vaqt yutish" },
        body: {
          en: "Three small words show change. Still = the situation continues; it goes before the main verb but after be: I still play football. She is still shy. Not … any more = it has stopped; any more goes at the end: I don't play computer games any more. No longer means the same but is more formal; it goes before the main verb, and the verb is positive: I no longer live there. When you need a moment to think in a conversation, don't go silent: use a natural phrase like Well…, Let me think… or That's a good question.",
          ru: "Три маленьких слова показывают перемену. Still = ситуация продолжается; ставится перед смысловым глаголом, но после be: I still play football. She is still shy. Not … any more = это прекратилось; any more ставится в конце: I don't play computer games any more. No longer значит то же самое, но звучит официальнее; ставится перед смысловым глаголом, а глагол — в утвердительной форме: I no longer live there. Если в разговоре нужно подумать, не молчите: используйте естественные фразы — Well…, Let me think…, That's a good question.",
          uz: "Uchta kichik so‘z o‘zgarishni ko‘rsatadi. Still = holat davom etyapti; asosiy fe’ldan oldin, lekin be dan keyin keladi: I still play football. She is still shy. Not … any more = bu to‘xtagan; any more gap oxirida keladi: I don't play computer games any more. No longer ham shu ma’noni bildiradi, lekin rasmiyroq; asosiy fe’ldan oldin keladi va fe’l bo‘lishli shaklda bo‘ladi: I no longer live there. Suhbatda o‘ylab olish kerak bo‘lsa, jim qolmang: Well…, Let me think…, That's a good question kabi tabiiy iboralardan foydalaning.",
        },
        rules: [
          {
            en: "still + main verb: I still call my grandmother every Sunday. · be + still: He's still at school.",
            ru: "still + смысловой глагол: I still call my grandmother every Sunday. · be + still: He's still at school.",
            uz: "still + asosiy fe’l: I still call my grandmother every Sunday. · be + still: He's still at school.",
          },
          {
            en: "not … any more (at the end): We don't live there any more. (also written anymore)",
            ru: "not … any more (в конце): We don't live there any more. (пишут также anymore)",
            uz: "not … any more (oxirida): We don't live there any more. (anymore deb ham yoziladi)",
          },
          {
            en: "no longer + positive verb: I no longer eat meat. NOT I no longer don't eat meat.",
            ru: "no longer + утвердительный глагол: I no longer eat meat. НЕ I no longer don't eat meat.",
            uz: "no longer + bo‘lishli fe’l: I no longer eat meat. I no longer don't eat meat — XATO.",
          },
          {
            en: "Buying time: Well… · Let me think… · That's a good question. · Hmm, it's hard to say.",
            ru: "Выиграть время: Well… · Let me think… (Дайте подумать…) · That's a good question. · Hmm, it's hard to say.",
            uz: "Vaqt yutish: Well… · Let me think… (O‘ylab ko‘ray…) · That's a good question. · Hmm, it's hard to say.",
          },
        ],
        pattern: "I still + verb · I don't + verb … any more · I no longer + verb",
      },
      {
        t: "examples",
        items: [
          { en: "When I was fourteen, I used to live with my parents in Navoi.", tr: { ru: "Когда мне было четырнадцать, я жил с родителями в Навои.", uz: "O‘n to‘rt yoshimda ota-onam bilan Navoiyda yashar edim." }, hl: "used to live" },
          { en: "My mum would cook for me every day.", tr: { ru: "Мама каждый день мне готовила.", uz: "Onam har kuni menga ovqat pishirib berar edilar." }, hl: "would cook" },
          { en: "Nowadays I share a flat with two friends in Tashkent.", tr: { ru: "Сейчас я снимаю квартиру с двумя друзьями в Ташкенте.", uz: "Hozir Toshkentda ikki do‘stim bilan bitta kvartirada yashayman." }, hl: "Nowadays" },
          {
            en: "I don't play computer games any more.", tr: { ru: "Я больше не играю в компьютерные игры.", uz: "Endi kompyuter o‘yinlarini o‘ynamayman." }, hl: "any more",
            note: { en: "any more goes at the end of the sentence.", ru: "any more ставится в конце предложения.", uz: "any more gapning oxirida keladi." },
          },
          { en: "These days I go to the gym three times a week instead.", tr: { ru: "Теперь я вместо этого хожу в спортзал три раза в неделю.", uz: "Hozir buning o‘rniga haftasiga uch marta sport zaliga boraman." }, hl: "instead" },
          {
            en: "I still call my grandmother every Sunday.", tr: { ru: "Я по-прежнему звоню бабушке каждое воскресенье.", uz: "Hamon har yakshanba buvimga qo‘ng‘iroq qilaman." }, hl: "still call",
            note: { en: "still goes before the main verb.", ru: "still ставится перед смысловым глаголом.", uz: "still asosiy fe’ldan oldin keladi." },
          },
          { en: "I no longer live with my parents.", tr: { ru: "Я больше не живу с родителями.", uz: "Endi ota-onam bilan yashamayman." }, hl: "no longer live" },
          { en: "I'm used to being independent now, and I like it.", tr: { ru: "Теперь я привык к самостоятельности, и мне это нравится.", uz: "Endi mustaqil bo‘lishga ko‘nikkanman va bu menga yoqadi." }, hl: "I'm used to being" },
          { en: "Well, that's a hard question. Let me think…", tr: { ru: "Ну, это трудный вопрос. Дайте подумать…", uz: "Xo‘sh, bu qiyin savol. O‘ylab ko‘ray…" }, hl: "Let me think" },
          { en: "I really miss my mum's cooking, but I prefer my life now.", tr: { ru: "Я очень скучаю по маминой еде, но мне больше нравится моя нынешняя жизнь.", uz: "Onamning pishirgan ovqatlarini juda sog‘inaman, lekin hozirgi hayotim menga ko‘proq yoqadi." }, hl: "I really miss" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "completely", ipa: "/kəmˈpliːt.li/", pos: "adverb",
            def: { en: "totally, in every way", ru: "полностью, во всех отношениях", uz: "butunlay, har jihatdan" },
            tr: { ru: "совершенно", uz: "butunlay" },
            ex: "My life is completely different now.",
            exTr: { ru: "Моя жизнь теперь совершенно другая.", uz: "Hayotim endi butunlay boshqacha." },
          },
          {
            w: "independent", ipa: "/ˌɪn.dɪˈpen.dənt/", pos: "adjective",
            def: { en: "not needing other people to help you or pay for you", ru: "не нуждающийся в том, чтобы другие помогали или платили за тебя", uz: "boshqalarning yordamiga yoki pul to‘lashiga muhtoj bo‘lmagan" },
            tr: { ru: "самостоятельный, независимый", uz: "mustaqil" },
            ex: "Living alone made me more independent.",
            exTr: { ru: "Жизнь в одиночку сделала меня самостоятельнее.", uz: "Yolg‘iz yashash meni mustaqilroq qildi." },
          },
          {
            w: "share", ipa: "/ʃeə/", pos: "verb",
            def: { en: "to have or use something together with other people", ru: "иметь или использовать что-то вместе с другими людьми", uz: "biror narsaga boshqalar bilan birga ega bo‘lmoq yoki undan birga foydalanmoq" },
            tr: { ru: "делить, совместно пользоваться", uz: "bo‘lishmoq, birga foydalanmoq" },
            ex: "I share a room with my brother.",
            exTr: { ru: "Я живу в одной комнате с братом.", uz: "Ukam bilan bitta xonada yashayman." },
          },
          {
            w: "still", ipa: "/stɪl/", pos: "adverb",
            def: { en: "continuing until now; not stopped", ru: "до сих пор, всё ещё; не прекратилось", uz: "hozirgacha davom etayotgan; to‘xtamagan" },
            tr: { ru: "всё ещё, до сих пор", uz: "hamon, hali ham" },
            ex: "Do you still live in Chilanzar?",
            exTr: { ru: "Ты всё ещё живёшь на Чиланзаре?", uz: "Hali ham Chilonzorda yashaysanmi?" },
          },
          {
            w: "no longer", ipa: "/nəʊ ˈlɒŋ.ɡə/", pos: "adverb",
            def: { en: "not now, although it was true in the past (more formal than not any more)", ru: "уже не, хотя раньше было так (официальнее, чем not any more)", uz: "endi emas, garchi ilgari shunday bo‘lgan bo‘lsa ham (not any more dan rasmiyroq)" },
            tr: { ru: "больше не", uz: "endi … emas" },
            ex: "This shop no longer sells newspapers.",
            exTr: { ru: "Этот магазин больше не продаёт газеты.", uz: "Bu do‘kon endi gazeta sotmaydi." },
          },
          {
            w: "give up", ipa: "/ɡɪv ˈʌp/", pos: "phrasal verb",
            def: { en: "to stop doing something you did regularly", ru: "перестать делать то, что вы делали регулярно; бросить", uz: "muntazam qilib kelgan ishni to‘xtatmoq; tashlamoq" },
            tr: { ru: "бросить", uz: "tashlamoq, voz kechmoq" },
            ex: "I gave up the piano when I was twelve.",
            exTr: { ru: "Я бросил пианино в двенадцать лет.", uz: "O‘n ikki yoshimda pianinoni tashladim." },
          },
          {
            w: "take up", ipa: "/teɪk ˈʌp/", pos: "phrasal verb",
            def: { en: "to start a new hobby or activity", ru: "начать заниматься новым хобби или делом", uz: "yangi mashg‘ulot yoki sevimli ishni boshlamoq" },
            tr: { ru: "начать заниматься", uz: "shug‘ullana boshlamoq" },
            ex: "Last year I took up running.",
            exTr: { ru: "В прошлом году я начал бегать.", uz: "O‘tgan yili yugurish bilan shug‘ullana boshladim." },
          },
          {
            w: "prefer", ipa: "/prɪˈfɜː/", pos: "verb",
            def: { en: "to like one thing more than another", ru: "любить одно больше, чем другое; предпочитать", uz: "bir narsani boshqasidan ko‘proq yoqtirmoq" },
            tr: { ru: "предпочитать", uz: "afzal ko‘rmoq" },
            ex: "I prefer my life now to my life at school.",
            exTr: { ru: "Мне больше нравится моя нынешняя жизнь, чем школьная.", uz: "Hozirgi hayotimni maktabdagi hayotimdan afzal ko‘raman." },
          },
          {
            w: "free time", ipa: "/ˌfriː ˈtaɪm/", pos: "noun",
            def: { en: "time when you are not working or studying", ru: "время, когда вы не работаете и не учитесь", uz: "ishlamaydigan yoki o‘qimaydigan vaqtingiz" },
            tr: { ru: "свободное время", uz: "bo‘sh vaqt" },
            ex: "What did you use to do in your free time?",
            exTr: { ru: "Чем ты раньше занимался в свободное время?", uz: "Ilgari bo‘sh vaqtingda nima qilar eding?" },
          },
          {
            w: "responsibility", ipa: "/rɪˌspɒn.səˈbɪl.ə.ti/", pos: "noun",
            def: { en: "something that is your job or duty to do", ru: "то, за что вы отвечаете и что обязаны делать", uz: "siz javobgar bo‘lgan va bajarishingiz kerak bo‘lgan ish" },
            tr: { ru: "ответственность, обязанность", uz: "mas’uliyat" },
            ex: "Now I have more responsibilities at work.",
            exTr: { ru: "Теперь у меня больше обязанностей на работе.", uz: "Endi ishda mas’uliyatim ko‘proq." },
          },
        ],
      },
      {
        t: "listen",
        title: "Aziz: then and now",
        intro: {
          en: "Listen to Aziz, 24, talking about how his life has changed since he was fourteen. Notice how he organises his answer: then → now → still the same → his feelings.",
          ru: "Послушайте Азиза (24 года): он рассказывает, как изменилась его жизнь с тех пор, когда ему было четырнадцать. Обратите внимание, как он строит ответ: тогда → сейчас → что не изменилось → его чувства.",
          uz: "24 yoshli Azizni tinglang: u o‘n to‘rt yoshidan beri hayoti qanday o‘zgarganini aytib beryapti. U javobini qanday tuzayotganiga e’tibor bering: o‘shanda → hozir → o‘zgarmagan narsalar → his-tuyg‘ulari.",
        },
        lines: [
          { who: "Interviewer", voice: "f", text: "Aziz, how is your life different now from when you were fourteen?", tr: { ru: "Азиз, чем твоя жизнь сейчас отличается от той, что была, когда тебе было четырнадцать?", uz: "Aziz, hozirgi hayoting o‘n to‘rt yoshingdagidan nimasi bilan farq qiladi?" } },
          { who: "Aziz", voice: "m", text: "Oh, it's completely different. When I was fourteen, I used to live with my parents in Navoi. I didn't have to think about money, and my mum would cook for me every day. Nowadays I share a flat in Tashkent with two friends, so I do all my own cooking. At first I could only make fried eggs, but I'm getting better!", tr: { ru: "О, совершенно другая. Когда мне было четырнадцать, я жил с родителями в Навои. Мне не нужно было думать о деньгах, а мама каждый день мне готовила. Сейчас я снимаю квартиру в Ташкенте с двумя друзьями, поэтому готовлю себе сам. Сначала я умел делать только яичницу, но у меня уже получается лучше!", uz: "Oh, butunlay boshqacha. O‘n to‘rt yoshimda ota-onam bilan Navoiyda yashar edim. Pul haqida o‘ylashim shart emas edi, onam esa har kuni menga ovqat pishirib berardilar. Hozir Toshkentda ikki do‘stim bilan bitta kvartirada yashayman, shuning uchun ovqatni o‘zim pishiraman. Avvaliga faqat tuxum qovura olardim, lekin borgan sari yaxshiroq pishiryapman!" } },
          { who: "Interviewer", voice: "f", text: "What about your free time?", tr: { ru: "А как насчёт свободного времени?", uz: "Bo‘sh vaqting-chi?" } },
          { who: "Aziz", voice: "m", text: "Back then, I used to play computer games for hours. I don't play them any more — I just don't have time. These days I go to the gym three times a week instead. I never used to do any sport, so that's a big change.", tr: { ru: "Тогда я часами играл в компьютерные игры. Сейчас я больше в них не играю — просто нет времени. Теперь вместо этого я хожу в спортзал три раза в неделю. Раньше я вообще не занимался спортом, так что это большая перемена.", uz: "U paytlarda soatlab kompyuter o‘yinlarini o‘ynar edim. Endi ularni o‘ynamayman — shunchaki vaqtim yo‘q. Hozir buning o‘rniga haftasiga uch marta sport zaliga boraman. Ilgari umuman sport bilan shug‘ullanmas edim, shuning uchun bu katta o‘zgarish." } },
          { who: "Interviewer", voice: "f", text: "Is there anything that hasn't changed?", tr: { ru: "Есть что-то, что не изменилось?", uz: "O‘zgarmagan narsa bormi?" } },
          { who: "Aziz", voice: "m", text: "Well, I still love football, and I still call my grandmother every Sunday. Some things never change!", tr: { ru: "Ну, я по-прежнему люблю футбол и по-прежнему звоню бабушке каждое воскресенье. Некоторые вещи не меняются!", uz: "Xo‘sh, hamon futbolni yaxshi ko‘raman va hamon har yakshanba buvimga qo‘ng‘iroq qilaman. Ba’zi narsalar hech qachon o‘zgarmaydi!" } },
          { who: "Interviewer", voice: "f", text: "So which life do you prefer?", tr: { ru: "Так какая жизнь тебе больше нравится?", uz: "Xo‘sh, qaysi hayot senga ko‘proq yoqadi?" } },
          { who: "Aziz", voice: "m", text: "Hmm, that's a hard question. Let me think… I really miss my mum's cooking, of course. But I'm used to being independent now, and I like it. So I think I prefer my life now.", tr: { ru: "Хм, трудный вопрос. Дайте подумать… Конечно, я очень скучаю по маминой еде. Но теперь я привык к самостоятельности, и мне это нравится. Так что, думаю, мне больше нравится моя жизнь сейчас.", uz: "Hmm, bu qiyin savol. O‘ylab ko‘ray… Albatta, onamning ovqatlarini juda sog‘inaman. Lekin endi mustaqil bo‘lishga ko‘nikkanman va bu menga yoqadi. Shuning uchun, menimcha, hozirgi hayotimni afzal ko‘raman." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I play still football every weekend.", right: "I still play football every weekend.",
            why: {
              en: "still goes before the main verb (but after be): I still play.",
              ru: "still ставится перед смысловым глаголом (но после be): I still play.",
              uz: "still asosiy fe’ldan oldin (lekin be dan keyin) keladi: I still play.",
            },
          },
          {
            wrong: "I don't play computer games no more.", right: "I don't play computer games any more.",
            why: {
              en: "No double negative in English: don't … any more. Russian «больше не» and Uzbek “endi …maydi” have one negative, so English has one too.",
              ru: "В английском нет двойного отрицания: don't … any more (а не no more).",
              uz: "Ingliz tilida ikki marta inkor ishlatilmaydi: don't … any more (no more emas).",
            },
          },
          {
            wrong: "I no longer don't live with my parents.", right: "I no longer live with my parents.",
            why: {
              en: "no longer is already negative, so the verb stays positive.",
              ru: "no longer уже содержит отрицание, поэтому глагол остаётся утвердительным.",
              uz: "no longer o‘zi inkor ma’noga ega, shuning uchun fe’l bo‘lishli shaklda qoladi.",
            },
          },
          {
            wrong: "I'm used to be independent now.", right: "I'm used to being independent now.",
            why: {
              en: "be used to + verb-ing (Lesson 2): being.",
              ru: "be used to + глагол с -ing (урок 2): being.",
              uz: "be used to + -ing li fe’l (2-dars): being.",
            },
          },
          {
            wrong: "Before I was living in Navoi.", right: "I used to live in Navoi. / Before, I lived in Navoi.",
            why: {
              en: "For a long past situation, use used to or the Past Simple, not the Past Continuous. Russian «раньше жил» is not was living.",
              ru: "Для длительной ситуации в прошлом используйте used to или Past Simple, а не Past Continuous. «Раньше жил» — это не was living.",
              uz: "O‘tmishdagi uzoq davom etgan holat uchun Past Continuous emas, used to yoki Past Simple ishlating. “Ilgari yashar edim” — bu was living emas.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-life-speak-e1", kind: "listen", instr: LISTEN,
          say: "When I was fourteen, I used to live with my parents in Navoi. I didn't have to think about money, and my mum would cook for me every day.",
          prompt: "Where did Aziz use to live?",
          options: ["In Navoi, with his parents", "In Tashkent, with two friends", "In Navoi, with his grandmother"], answer: 0,
          wrong: {
            1: { en: "That is where he lives now.", ru: "Там он живёт сейчас.", uz: "U hozir o‘sha yerda yashaydi." },
          },
          hint: { en: "Listen for used to live.", ru: "Слушайте used to live.", uz: "used to live ga quloq soling." },
          why: { en: "“I used to live with my parents in Navoi.”", ru: "«I used to live with my parents in Navoi» — раньше жил с родителями в Навои.", uz: "«I used to live with my parents in Navoi» — ilgari ota-onasi bilan Navoiyda yashagan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-life-speak-e2", kind: "listen", instr: LISTEN,
          say: "Back then, I used to play computer games for hours. I don't play them any more. These days I go to the gym three times a week instead.",
          prompt: "What does Aziz do in his free time now?",
          options: ["He goes to the gym.", "He plays computer games.", "He cooks fried eggs."], answer: 0,
          wrong: {
            1: { en: "He doesn't play them any more.", ru: "Он больше в них не играет.", uz: "U endi ularni o‘ynamaydi." },
          },
          hint: { en: "Listen after These days…", ru: "Слушайте после These days…", uz: "These days… dan keyingi qismga quloq soling." },
          why: { en: "“These days I go to the gym three times a week instead.”", ru: "«These days I go to the gym three times a week instead» — теперь он ходит в спортзал.", uz: "«These days I go to the gym three times a week instead» — hozir sport zaliga boradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-life-speak-e3", kind: "listen", instr: LISTEN,
          say: "Well, I still love football, and I still call my grandmother every Sunday.",
          prompt: "What hasn't changed for Aziz?",
          options: ["He still calls his grandmother every Sunday.", "He still lives in Navoi.", "He still plays computer games."], answer: 0,
          hint: { en: "Listen for still.", ru: "Слушайте still.", uz: "still ga quloq soling." },
          why: { en: "still = no change: he still loves football and still calls his grandmother.", ru: "still — без изменений: он по-прежнему любит футбол и звонит бабушке.", uz: "still — o‘zgarishsiz: u hamon futbolni yaxshi ko‘radi va buvisiga qo‘ng‘iroq qiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-life-speak-e4", kind: "listen", instr: LISTEN,
          say: "I really miss my mum's cooking, of course. But I'm used to being independent now, and I like it. So I think I prefer my life now.",
          prompt: "Which life does Aziz prefer, and why?",
          options: ["His life now, because he likes being independent", "His life at fourteen, because of his mum's cooking", "He doesn't know."], answer: 0,
          wrong: {
            1: { en: "He misses the cooking, but listen to the end: So I think I prefer…", ru: "Он скучает по еде, но дослушайте до конца: So I think I prefer…", uz: "U ovqatni sog‘inadi, lekin oxirigacha tinglang: So I think I prefer…" },
          },
          hint: { en: "The last sentence gives his final answer.", ru: "Последнее предложение — его окончательный ответ.", uz: "Oxirgi gap — uning yakuniy javobi." },
          why: { en: "He is used to being independent and likes it, so he prefers his life now.", ru: "Он привык к самостоятельности и ему это нравится, поэтому он выбирает нынешнюю жизнь.", uz: "U mustaqil bo‘lishga ko‘nikkan va bu unga yoqadi, shuning uchun hozirgi hayotini afzal ko‘radi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-life-speak-e5", kind: "match",
          instr: { en: "Match each phrase with what it does in a talk.", ru: "Соедините каждую фразу с её ролью в рассказе.", uz: "Har bir iborani nutqdagi vazifasi bilan moslang." },
          pairs: [
            { en: "Back then, I used to…", m: { en: "describes the past", ru: "описывает прошлое", uz: "o‘tmishni tasvirlaydi" } },
            { en: "These days I…", m: { en: "describes the present", ru: "описывает настоящее", uz: "hozirgi kunni tasvirlaydi" } },
            { en: "I still…", m: { en: "says what hasn't changed", ru: "говорит о том, что не изменилось", uz: "o‘zgarmagan narsani aytadi" } },
            { en: "I really miss…", m: { en: "gives a feeling about the past", ru: "выражает чувство о прошлом", uz: "o‘tmishga nisbatan his-tuyg‘uni bildiradi" } },
            { en: "Let me think…", m: { en: "gives you time to think", ru: "даёт время подумать", uz: "o‘ylash uchun vaqt beradi" } },
          ],
          hint: { en: "Remember the plan: then → now → still → feelings.", ru: "Вспомните план: тогда → сейчас → still → чувства.", uz: "Rejani eslang: o‘shanda → hozir → still → his-tuyg‘ular." },
          why: { en: "These phrases are the skeleton of a good then-and-now talk.", ru: "Эти фразы — каркас хорошего рассказа «тогда и сейчас».", uz: "Bu iboralar yaxshi “o‘shanda va hozir” nutqining asosi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-life-speak-e6", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is correct?",
          options: ["I still call my grandmother every Sunday.", "I call still my grandmother every Sunday.", "I call my grandmother still every Sunday."], answer: 0,
          hint: { en: "still + main verb.", ru: "still + смысловой глагол.", uz: "still + asosiy fe’l." },
          why: { en: "still goes before the main verb: I still call…", ru: "still ставится перед смысловым глаголом: I still call…", uz: "still asosiy fe’ldan oldin keladi: I still call…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-life-speak-e7", kind: "fill",
          instr: { en: "Write the missing words (two words, or one).", ru: "Впишите пропущенные слова (два слова или одно).", uz: "Tushirib qoldirilgan so‘zlarni yozing (ikki yoki bitta so‘z)." },
          prompt: "I used to watch cartoons every morning, but I don't watch them ___.",
          answer: ["any more", "anymore"],
          tr: { ru: "Раньше я каждое утро смотрел мультфильмы, но больше их не смотрю.", uz: "Ilgari har kuni ertalab multfilm ko‘rar edim, lekin endi ko‘rmayman." },
          hint: { en: "not … ___ = it has stopped.", ru: "not … ___ = это прекратилось.", uz: "not … ___ = bu to‘xtagan." },
          why: { en: "I don't watch them any more. (anymore is also correct)", ru: "I don't watch them any more. (anymore тоже верно)", uz: "I don't watch them any more. (anymore ham to‘g‘ri)" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-life-speak-e8", kind: "fill",
          instr: { en: "Write one word that means “at the present time”.", ru: "Напишите одно слово со значением «в наше время».", uz: "“Hozirgi kunda” ma’nosidagi bitta so‘zni yozing." },
          prompt: "When I was at school, I used to walk everywhere. ___, I drive to work.",
          answer: ["Nowadays", "Now"],
          tr: { ru: "Когда я учился в школе, я везде ходил пешком. Теперь я езжу на работу на машине.", uz: "Maktabda o‘qiganimda hamma joyga piyoda yurar edim. Hozir esa ishga mashinada boraman." },
          hint: { en: "now + a… + days", ru: "now + a… + days", uz: "now + a… + days" },
          why: { en: "Nowadays = these days, at the present time.", ru: "Nowadays = в наши дни, сейчас.", uz: "Nowadays = hozirgi kunda, hozir." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-life-speak-e9", kind: "fix", instr: FIX,
          sentence: "I still love football, but I don't play it no more.", at: 9, answer: ["any"],
          hint: { en: "One negative is enough.", ru: "Одного отрицания достаточно.", uz: "Bitta inkor yetarli." },
          why: { en: "don't … any more: I don't play it any more.", ru: "Одно отрицание: I don't play it any more.", uz: "don't … any more: I don't play it any more." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-life-speak-e10", kind: "fix", instr: FIX,
          sentence: "I'm used to be independent now.", at: 3, answer: ["being"],
          hint: { en: "be used to + verb-ing.", ru: "be used to + глагол с -ing.", uz: "be used to + -ing li fe’l." },
          why: { en: "I'm used to being independent now.", ru: "I'm used to being independent now — привык быть самостоятельным.", uz: "I'm used to being independent now — mustaqil bo‘lishga ko‘nikkanman." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-life-speak-e11", kind: "fix", instr: FIX,
          sentence: "At school I never use to do any sport.", at: 4, answer: ["used"],
          hint: { en: "never + used to (positive form, with -d).", ru: "never + used to (утвердительная форма, с -d).", uz: "never + used to (bo‘lishli shakl, -d bilan)." },
          why: { en: "At school I never used to do any sport. never is not did, so we keep used.", ru: "At school I never used to do any sport. never — это не did, поэтому used сохраняет -d.", uz: "At school I never used to do any sport. never — did emas, shuning uchun used -d bilan qoladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-life-speak-e12", kind: "multi",
          instr: { en: "Choose all the good answers to the question.", ru: "Выберите все подходящие ответы на вопрос.", uz: "Savolga barcha mos javoblarni tanlang." },
          prompt: "Do you still play the piano?",
          options: [
            "No, not any more. I gave it up two years ago.",
            "Yes, I still play every weekend.",
            "No, I no longer play.",
            "Yes, I used to play now.",
            "No, I don't play it no more.",
          ],
          answer: [0, 1, 2],
          hint: { en: "Check the grammar of each answer.", ru: "Проверьте грамматику каждого ответа.", uz: "Har bir javobning grammatikasini tekshiring." },
          why: { en: "1, 2 and 3 are correct. 4: used to is only for the past. 5: double negative — say any more.", ru: "Верны 1, 2 и 3. 4: used to — только о прошлом. 5: двойное отрицание — нужно any more.", uz: "1, 2 va 3 to‘g‘ri. 4: used to faqat o‘tmish uchun. 5: ikki marta inkor — any more kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-life-speak-e13", kind: "order", instr: ORDER_Q,
          words: ["What", "has", "changed", "most", "in", "your", "life?"],
          tr: { ru: "Что больше всего изменилось в твоей жизни?", uz: "Hayotingda eng ko‘p nima o‘zgardi?" },
          hint: { en: "What (subject) + has + changed…", ru: "What (подлежащее) + has + changed…", uz: "What (ega) + has + changed…" },
          why: { en: "What has changed most in your life? — a great question to start a then-and-now conversation.", ru: "What has changed most in your life? — отличный вопрос, чтобы начать разговор «тогда и сейчас».", uz: "What has changed most in your life? — “o‘shanda va hozir” suhbatini boshlash uchun ajoyib savol." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-life-speak-e14", kind: "mc",
          instr: { en: "Choose the best reply.", ru: "Выберите лучший ответ.", uz: "Eng yaxshi javobni tanlang." },
          prompt: "Someone asks you a difficult question: “Were you happier as a child?” You need a moment.",
          options: ["Hmm, that's a good question. Let me think…", "Repeat, please, the question.", "I don't understand English."], answer: 0,
          hint: { en: "Don't stay silent: buy time politely.", ru: "Не молчите: вежливо выиграйте время.", uz: "Jim qolmang: muloyimlik bilan vaqt yuting." },
          why: { en: "Phrases like That's a good question and Let me think sound natural and give you time.", ru: "Фразы That's a good question и Let me think звучат естественно и дают время подумать.", uz: "That's a good question va Let me think kabi iboralar tabiiy eshitiladi va o‘ylash uchun vaqt beradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-life-speak-e15", kind: "dict", instr: DICT,
          say: "I'm used to being independent now.",
          answer: ["I'm used to being independent now.", "I am used to being independent now."],
          hint: { en: "Six words. used to + -ing.", ru: "Шесть слов. used to + -ing.", uz: "Olti so‘z. used to + -ing." },
          why: { en: "I'm used to being independent now. — be used to + being.", ru: "I'm used to being independent now. — после be used to нужен being.", uz: "I'm used to being independent now. — be used to + being." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat Aziz's key sentences. Copy his rhythm: stress the important words (FOURteen, NAvoi, STILL, MISS).",
          ru: "Послушайте и повторите ключевые фразы Азиза. Копируйте его ритм: выделяйте ударением важные слова (FOURteen, NAvoi, STILL, MISS).",
          uz: "Azizning asosiy gaplarini tinglang va takrorlang. Uning ritmini takrorlang: muhim so‘zlarni urg‘u bilan ayting (FOURteen, NAvoi, STILL, MISS).",
        },
        lines: [
          { voice: "m", text: "When I was fourteen, I used to live with my parents in Navoi.", tr: { ru: "Когда мне было четырнадцать, я жил с родителями в Навои.", uz: "O‘n to‘rt yoshimda ota-onam bilan Navoiyda yashar edim." } },
          { voice: "m", text: "Back then, I used to play computer games for hours.", tr: { ru: "Тогда я часами играл в компьютерные игры.", uz: "U paytlarda soatlab kompyuter o‘yinlarini o‘ynar edim." } },
          { voice: "m", text: "These days I go to the gym three times a week instead.", tr: { ru: "Теперь вместо этого я хожу в спортзал три раза в неделю.", uz: "Hozir buning o‘rniga haftasiga uch marta sport zaliga boraman." } },
          { voice: "m", text: "I still call my grandmother every Sunday.", tr: { ru: "Я по-прежнему звоню бабушке каждое воскресенье.", uz: "Hamon har yakshanba buvimga qo‘ng‘iroq qilaman." } },
          { voice: "m", text: "I really miss my mum's cooking, but I prefer my life now.", tr: { ru: "Я очень скучаю по маминой еде, но мне больше нравится моя жизнь сейчас.", uz: "Onamning ovqatlarini juda sog‘inaman, lekin hozirgi hayotimni afzal ko‘raman." } },
        ],
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play. You are Madina. Read her answers aloud to Tom's questions. Then answer the same questions about YOUR life, using the four-step plan.",
          ru: "Ролевая игра. Вы — Мадина. Прочитайте вслух её ответы на вопросы Тома. Затем ответьте на те же вопросы о СВОЕЙ жизни по плану из четырёх шагов.",
          uz: "Rolli o‘yin. Siz Madinasiz. Uning Tomning savollariga javoblarini ovoz chiqarib o‘qing. Keyin xuddi shu savollarga to‘rt bosqichli reja asosida O‘Z hayotingiz haqida javob bering.",
        },
        lines: [
          { who: "Tom", voice: "m2", text: "Madina, what did you use to do after school when you were ten?", tr: { ru: "Мадина, чем ты обычно занималась после школы, когда тебе было десять?", uz: "Madina, o‘n yoshingda maktabdan keyin nima qilar eding?" } },
          { who: "Madina", voice: "f", text: "I used to go to my grandmother's house. She would give me tea and help me with my homework.", tr: { ru: "Я ходила к бабушке. Она поила меня чаем и помогала с домашним заданием.", uz: "Buvimnikiga borar edim. Ular menga choy berib, uy vazifamga yordam berar edilar." } },
          { who: "Tom", voice: "m2", text: "And what do you do now?", tr: { ru: "А что ты делаешь сейчас?", uz: "Hozir-chi, nima qilasan?" } },
          { who: "Madina", voice: "f", text: "These days I work in an office, so I don't have much free time any more. But I still visit my grandmother every Saturday.", tr: { ru: "Сейчас я работаю в офисе, поэтому свободного времени у меня почти не осталось. Но я по-прежнему навещаю бабушку каждую субботу.", uz: "Hozir ofisda ishlayman, shuning uchun endi bo‘sh vaqtim ko‘p emas. Lekin hamon har shanba buvimni ko‘rgani boraman." } },
          { who: "Tom", voice: "m2", text: "Do you miss being a child?", tr: { ru: "Ты скучаешь по детству?", uz: "Bolalikni sog‘inasanmi?" } },
          { who: "Madina", voice: "f", text: "Well, let me think… Sometimes I do. But I'm used to having my own money now, and I like that!", tr: { ru: "Ну, дай подумать… Иногда да. Но теперь я привыкла иметь свои деньги, и мне это нравится!", uz: "Xo‘sh, o‘ylab ko‘ray… Ba’zan sog‘inaman. Lekin endi o‘z pulim bo‘lishiga ko‘nikkanman va bu menga yoqadi!" } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Prepare your own one-minute talk: “My life then and now”. Write it out (100–130 words) using the four-step plan, then practise saying it aloud without reading.",
          ru: "Подготовьте собственный рассказ на одну минуту: «Моя жизнь тогда и сейчас». Напишите его (100–130 слов) по плану из четырёх шагов, а затем потренируйтесь рассказывать вслух, не читая.",
          uz: "Bir daqiqalik o‘z nutqingizni tayyorlang: “Hayotim o‘shanda va hozir”. Uni to‘rt bosqichli reja asosida yozing (100–130 so‘z), keyin o‘qimasdan ovoz chiqarib aytishni mashq qiling.",
        },
        tips: [
          { en: "Choose one clear time in the past: When I was ten… / At school…", ru: "Выберите один чёткий период в прошлом: When I was ten… / At school…", uz: "O‘tmishdan bitta aniq davrni tanlang: When I was ten… / At school…" },
          { en: "Use still and any more at least once each.", ru: "Используйте still и any more хотя бы по одному разу.", uz: "still va any more ni kamida bir martadan ishlating." },
          { en: "Finish with your feeling: I miss… / I prefer… / I'm glad…", ru: "Закончите своими чувствами: I miss… / I prefer… / I'm glad…", uz: "His-tuyg‘ularingiz bilan yakunlang: I miss… / I prefer… / I'm glad…" },
        ],
        model: "My life now is very different from my life ten years ago. When I was twelve, I used to live in a small village near Urgench with my big family. Every morning my grandfather would wake me up at six to help him with the cows. I didn't use to like that at all! Nowadays I study at university in Tashkent, and I live in a student dormitory. I don't get up at six any more, and I don't have any animals. These days I spend most of my time in the library or online. Some things haven't changed, though. I still love my grandfather's stories, and I still call him every week. Honestly, I miss the village a lot, but I'm used to city life now, and I'm glad I came here.",
        modelTr: {
          ru: "Моя жизнь сейчас сильно отличается от той, что была десять лет назад. Когда мне было двенадцать, я жил с большой семьёй в маленькой деревне под Ургенчем. Каждое утро дедушка будил меня в шесть, чтобы я помогал ему с коровами. Мне это совсем не нравилось! Сейчас я учусь в университете в Ташкенте и живу в студенческом общежитии. Я больше не встаю в шесть, и у меня нет никаких животных. Теперь я провожу большую часть времени в библиотеке или в интернете. Но кое-что не изменилось. Я по-прежнему люблю дедушкины истории и всё так же звоню ему каждую неделю. Честно говоря, я очень скучаю по деревне, но теперь я привык к городской жизни и рад, что приехал сюда.",
          uz: "Hozirgi hayotim o‘n yil oldingi hayotimdan juda farq qiladi. O‘n ikki yoshimda katta oilam bilan Urganch yaqinidagi kichik qishloqda yashar edim. Har kuni ertalab bobom sigirlarga qarashishim uchun meni soat oltida uyg‘otar edilar. Bu menga umuman yoqmas edi! Hozir Toshkentdagi universitetda o‘qiyman va talabalar yotoqxonasida yashayman. Endi soat oltida turmayman, hech qanday hayvonim ham yo‘q. Hozir vaqtimning ko‘p qismini kutubxonada yoki internetda o‘tkazaman. Lekin ba’zi narsalar o‘zgarmagan. Hamon bobomning hikoyalarini yaxshi ko‘raman va hamon har hafta ularga qo‘ng‘iroq qilaman. Rostini aytsam, qishloqni juda sog‘inaman, lekin endi shahar hayotiga ko‘nikkanman va bu yerga kelganimdan xursandman.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-life-speak-q1", kind: "mc", instr: CHOOSE,
        prompt: "We moved to Tashkent in 2015, so we ___ in Bukhara any more.",
        options: ["don't live", "still live", "used to live"], answer: 0,
        hint: { en: "any more needs a negative verb.", ru: "any more требует отрицательного глагола.", uz: "any more inkor fe’lni talab qiladi." },
        why: { en: "We don't live in Bukhara any more = we lived there before, but not now.", ru: "We don't live in Bukhara any more — раньше жили, а теперь нет.", uz: "We don't live in Bukhara any more — ilgari yashaganmiz, hozir emas." },
      },
      {
        id: "b1-life-speak-q2", kind: "fill",
        instr: { en: "Write one word: the situation continues.", ru: "Напишите одно слово: ситуация продолжается.", uz: "Bitta so‘z yozing: holat davom etyapti." },
        prompt: "I moved to Moscow, but I ___ speak Uzbek with my parents every day.",
        answer: ["still"],
        tr: { ru: "Я переехал в Москву, но всё ещё каждый день говорю с родителями по-узбекски.", uz: "Moskvaga ko‘chib keldim, lekin hamon har kuni ota-onam bilan o‘zbekcha gaplashaman." },
        hint: { en: "= всё ещё / hamon.", ru: "= всё ещё.", uz: "= hamon." },
        why: { en: "still + main verb: I still speak…", ru: "still + смысловой глагол: I still speak…", uz: "still + asosiy fe’l: I still speak…" },
      },
      {
        id: "b1-life-speak-q3", kind: "order", instr: ORDER,
        words: ["My", "grandfather", "still", "tells", "us", "old", "stories."],
        tr: { ru: "Дедушка до сих пор рассказывает нам старые истории.", uz: "Bobom hamon bizga eski hikoyalarni aytib beradilar." },
        hint: { en: "still goes before the main verb.", ru: "still ставится перед смысловым глаголом.", uz: "still asosiy fe’ldan oldin keladi." },
        why: { en: "My grandfather still tells us old stories. — still + tells.", ru: "My grandfather still tells us old stories. — still перед tells.", uz: "My grandfather still tells us old stories. — still + tells." },
      },
      {
        id: "b1-life-speak-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which is the best order for a then-and-now talk?",
        options: ["then → now → what's the same → my feelings", "my feelings → then → now", "now → now → now"], answer: 0,
        hint: { en: "Remember Aziz's talk.", ru: "Вспомните рассказ Азиза.", uz: "Azizning nutqini eslang." },
        why: { en: "Start in the past, move to the present, say what hasn't changed, and finish with your feelings.", ru: "Начните с прошлого, перейдите к настоящему, скажите, что не изменилось, и закончите своими чувствами.", uz: "O‘tmishdan boshlang, hozirgi kunga o‘ting, nima o‘zgarmaganini ayting va his-tuyg‘ularingiz bilan yakunlang." },
      },
      {
        id: "b1-life-speak-q5", kind: "listen", instr: LISTEN,
        say: "I never used to do any sport, so that's a big change.",
        prompt: "What does the speaker mean?",
        options: ["He didn't do sport in the past, but he does now.", "He has never done any sport.", "He did a lot of sport in the past."], answer: 0,
        wrong: {
          1: { en: "never used to = not in the past. That's a big change → he does sport now.", ru: "never used to — не делал в прошлом. That's a big change → сейчас занимается.", uz: "never used to — o‘tmishda qilmagan. That's a big change → hozir shug‘ullanadi." },
        },
        hint: { en: "never used to + a big change.", ru: "never used to + большая перемена.", uz: "never used to + katta o‘zgarish." },
        why: { en: "never used to = didn't use to; “a big change” tells us he does sport now.", ru: "never used to = didn't use to; «a big change» говорит о том, что теперь он занимается спортом.", uz: "never used to = didn't use to; «a big change» endi sport bilan shug‘ullanayotganini bildiradi." },
      },
    ],
  },
  {
    id: "b1-article-write", level: "b1", unit: "b1-u3", title: "Writing: an article",
    mins: 25, skills: ["writing", "reading", "grammar"],
    goal: {
      en: "You will be able to write a 150–200-word magazine article about how something has changed, with a catchy title, an opening that speaks to the reader, clear paragraphs and a conclusion that asks the reader to think or act.",
      ru: "Вы научитесь писать журнальную статью на 150–200 слов о том, как что-то изменилось: с ярким заголовком, вступлением, обращённым к читателю, чёткими абзацами и заключением, которое побуждает читателя задуматься или действовать.",
      uz: "Siz biror narsa qanday o‘zgargani haqida 150–200 so‘zlik jurnal maqolasini yozishni o‘rganasiz: e’tiborni tortuvchi sarlavha, o‘quvchiga murojaat qiluvchi kirish, aniq xatboshilar va o‘quvchini o‘ylashga yoki harakat qilishga undaydigan xulosa bilan.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "What makes a good magazine article", ru: "Из чего состоит хорошая журнальная статья", uz: "Yaxshi jurnal maqolasi nimalardan iborat" },
        body: {
          en: "An article is written for readers of a magazine, a school newspaper or a website. Readers can stop reading at any moment, so your job is to catch their attention and keep it. Start with a catchy title: a question, a surprising idea or a short, strong phrase. In the opening paragraph, speak directly to the reader — ask a question (Do you remember…? When did you last…?) or give a surprising fact. Then write two or three body paragraphs, each with one main idea and a topic sentence at the start. Finish with a conclusion that gives your opinion and talks to the reader again: What about you? Why not…? Next time you…",
          ru: "Статью пишут для читателей журнала, школьной газеты или сайта. Читатель может бросить чтение в любой момент, поэтому ваша задача — привлечь и удержать его внимание. Начните с яркого заголовка: вопроса, неожиданной мысли или короткой сильной фразы. Во вступлении обратитесь к читателю напрямую — задайте вопрос (Do you remember…? When did you last…?) или приведите удивительный факт. Затем напишите два-три абзаца основной части, в каждом — одна главная мысль и тематическое предложение в начале. Закончите заключением, где вы высказываете своё мнение и снова обращаетесь к читателю: What about you? Why not…? Next time you…",
          uz: "Maqola jurnal, maktab gazetasi yoki veb-sayt o‘quvchilari uchun yoziladi. O‘quvchi istalgan paytda o‘qishni to‘xtatishi mumkin, shuning uchun sizning vazifangiz — uning e’tiborini tortish va ushlab turish. E’tiborni tortuvchi sarlavha bilan boshlang: savol, kutilmagan fikr yoki qisqa, kuchli ibora. Kirish qismida o‘quvchiga to‘g‘ridan-to‘g‘ri murojaat qiling — savol bering (Do you remember…? When did you last…?) yoki hayratlanarli fakt keltiring. Keyin asosiy qismning ikki-uchta xatboshisini yozing, har birida bitta asosiy fikr va boshida mavzu gapi bo‘lsin. Fikringizni bildiradigan va yana o‘quvchiga murojaat qiladigan xulosa bilan yakunlang: What about you? Why not…? Next time you…",
        },
        rules: [
          {
            en: "Title: short and catchy — Whatever happened to letters? · Do you still go to the bazaar?",
            ru: "Заголовок: короткий и яркий — Whatever happened to letters? · Do you still go to the bazaar?",
            uz: "Sarlavha: qisqa va e’tiborni tortuvchi — Whatever happened to letters? · Do you still go to the bazaar?",
          },
          {
            en: "Opening: talk to the reader — When did you last…? · Do you remember…? · Imagine…",
            ru: "Вступление: обратитесь к читателю — When did you last…? · Do you remember…? · Imagine… (Представьте…)",
            uz: "Kirish: o‘quvchiga murojaat qiling — When did you last…? · Do you remember…? · Imagine… (Tasavvur qiling…)",
          },
          {
            en: "Body: one idea per paragraph; topic sentence first — In my parents' time, … · Nowadays, … · Something else has changed, too.",
            ru: "Основная часть: одна мысль в абзаце; тематическое предложение в начале — In my parents' time, … · Nowadays, … · Something else has changed, too.",
            uz: "Asosiy qism: har bir xatboshida bitta fikr; mavzu gapi boshida — In my parents' time, … · Nowadays, … · Something else has changed, too.",
          },
          {
            en: "Conclusion: your opinion + a question or advice to the reader — So, … What about you? · Why not try…?",
            ru: "Заключение: ваше мнение + вопрос или совет читателю — So, … What about you? · Why not try…?",
            uz: "Xulosa: fikringiz + o‘quvchiga savol yoki maslahat — So, … What about you? · Why not try…?",
          },
        ],
        pattern: "title → opening (talk to the reader) → 2–3 body paragraphs → conclusion (talk to the reader again)",
      },
      {
        t: "explain",
        head: { en: "The style: friendly, lively, but correct", ru: "Стиль: дружелюбный, живой, но грамотный", uz: "Uslub: samimiy, jonli, lekin to‘g‘ri" },
        body: {
          en: "An article is less formal than an essay and very different from a formal letter. Use you, ask questions, give personal examples and include a short quotation (“Waiting was half the pleasure,” she says). Contractions (don't, it's) are fine. Use linking words to guide the reader between then and now: in the past, back then, nowadays, these days, however, of course, on the other hand, so. Don't write Dear reader or Yours sincerely — an article is not a letter — and don't just give a list of facts.",
          ru: "Статья менее официальна, чем эссе, и сильно отличается от официального письма. Обращайтесь к читателю на you, задавайте вопросы, приводите личные примеры и короткие цитаты («Waiting was half the pleasure,» she says). Сокращения (don't, it's) допустимы. Используйте связующие слова, чтобы вести читателя между «тогда» и «сейчас»: in the past, back then, nowadays, these days, however, of course, on the other hand, so. Не пишите Dear reader или Yours sincerely — статья не письмо — и не ограничивайтесь списком фактов.",
          uz: "Maqola insholarga qaraganda kamroq rasmiy va rasmiy xatdan juda farq qiladi. O‘quvchiga you deb murojaat qiling, savollar bering, shaxsiy misollar va qisqa iqtibos keltiring («Waiting was half the pleasure,» she says). Qisqartmalar (don't, it's) ishlatsa bo‘ladi. O‘quvchini “o‘shanda” va “hozir” o‘rtasida yo‘naltirish uchun bog‘lovchi so‘zlardan foydalaning: in the past, back then, nowadays, these days, however, of course, on the other hand, so. Dear reader yoki Yours sincerely deb yozmang — maqola xat emas — va faqat faktlar ro‘yxatini bermang.",
        },
        rules: [
          {
            en: "Contrast: However, … · On the other hand, … · Of course, …, but …",
            ru: "Противопоставление: However, … (Однако…) · On the other hand, … (С другой стороны…) · Of course, …, but …",
            uz: "Qarama-qarshilik: However, … (Biroq…) · On the other hand, … (Boshqa tomondan…) · Of course, …, but …",
          },
          {
            en: "Then and now: In the past / Back then + used to, would · Nowadays / These days + Present Simple",
            ru: "Тогда и сейчас: In the past / Back then + used to, would · Nowadays / These days + Present Simple",
            uz: "O‘shanda va hozir: In the past / Back then + used to, would · Nowadays / These days + Present Simple",
          },
          {
            en: "Talking to the reader: Have you ever…? · You probably… · Why not…? · What do you think?",
            ru: "Обращение к читателю: Have you ever…? · You probably… · Why not…? (Почему бы не…?) · What do you think?",
            uz: "O‘quvchiga murojaat: Have you ever…? · You probably… · Why not…? (Nega … qilib ko‘rmaysiz?) · What do you think?",
          },
          {
            en: "Not in an article: Dear reader, … · Yours faithfully · I am writing to inform you…",
            ru: "Не для статьи: Dear reader, … · Yours faithfully · I am writing to inform you…",
            uz: "Maqolaga mos emas: Dear reader, … · Yours faithfully · I am writing to inform you…",
          },
        ],
      },
      {
        t: "examples",
        items: [
          {
            en: "When did you last write a real letter?", tr: { ru: "Когда вы в последний раз писали настоящее письмо?", uz: "Oxirgi marta qachon haqiqiy xat yozgansiz?" }, hl: "When did you last",
            note: { en: "A question in the first line makes the reader think about their own life.", ru: "Вопрос в первой строке заставляет читателя задуматься о собственной жизни.", uz: "Birinchi qatordagi savol o‘quvchini o‘z hayoti haqida o‘ylashga majbur qiladi." },
          },
          { en: "If you are under twenty-five, the answer is probably “never”.", tr: { ru: "Если вам меньше двадцати пяти, ответ, скорее всего, «никогда».", uz: "Agar yoshingiz yigirma beshdan kichik bo‘lsa, javob, ehtimol, “hech qachon”." }, hl: "If you are under twenty-five" },
          { en: "In my parents' time, letters were the main way to stay in touch.", tr: { ru: "Во времена моих родителей письма были главным способом поддерживать связь.", uz: "Ota-onam zamonida xatlar aloqani saqlashning asosiy usuli edi." }, hl: "In my parents' time" },
          { en: "She would choose beautiful paper and fill four or five pages.", tr: { ru: "Она выбирала красивую бумагу и исписывала четыре-пять страниц.", uz: "U chiroyli qog‘oz tanlab, to‘rt-besh sahifa yozar edi." }, hl: "would choose" },
          {
            en: "“Waiting was half the pleasure,” she says.", tr: { ru: "«Ожидание было половиной удовольствия», — говорит она.", uz: "“Kutishning o‘zi yarim lazzat edi,” — deydi u." }, hl: "she says",
            note: { en: "A short quotation makes an article lively and real.", ru: "Короткая цитата делает статью живой и правдоподобной.", uz: "Qisqa iqtibos maqolani jonli va hayotiy qiladi." },
          },
          { en: "Nowadays, of course, we send messages instead.", tr: { ru: "Сейчас, конечно, мы вместо этого отправляем сообщения.", uz: "Hozirgi kunda, albatta, buning o‘rniga xabar yuboramiz." }, hl: "Nowadays, of course," },
          { en: "However, our messages are usually short, and we forget them quickly.", tr: { ru: "Однако наши сообщения обычно короткие, и мы быстро их забываем.", uz: "Biroq xabarlarimiz odatda qisqa bo‘ladi va biz ularni tez unutamiz." }, hl: "However," },
          { en: "Something else has changed, too.", tr: { ru: "Изменилось и кое-что ещё.", uz: "Yana bir narsa ham o‘zgardi." }, hl: "Something else has changed" },
          {
            en: "So why not try it just once?", tr: { ru: "Так почему бы не попробовать хотя бы раз?", uz: "Xo‘sh, nega hech bo‘lmasa bir marta sinab ko‘rmaslik kerak?" }, hl: "why not try",
            note: { en: "Why not + base verb = a friendly suggestion to the reader.", ru: "Why not + начальная форма = дружеское предложение читателю.", uz: "Why not + asosiy shakl = o‘quvchiga samimiy taklif." },
          },
          { en: "What about you? When will you pick up a pen?", tr: { ru: "А вы? Когда вы возьмёте в руки ручку?", uz: "Siz-chi? Qachon qo‘lingizga qalam olasiz?" }, hl: "What about you?" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "article", ipa: "/ˈɑː.tɪ.kəl/", pos: "noun",
            def: { en: "a piece of writing in a magazine, newspaper or on a website", ru: "текст в журнале, газете или на сайте; статья", uz: "jurnal, gazeta yoki veb-saytdagi yozma matn; maqola" },
            tr: { ru: "статья", uz: "maqola" },
            ex: "I read an interesting article about life in the 1980s.",
            exTr: { ru: "Я прочитал интересную статью о жизни в 1980-х.", uz: "1980-yillardagi hayot haqida qiziqarli maqola o‘qidim." },
          },
          {
            w: "catchy", ipa: "/ˈkætʃ.i/", pos: "adjective",
            def: { en: "easy to remember and interesting (a title, a song)", ru: "легко запоминающийся и интересный (заголовок, песня)", uz: "esda oson qoladigan va qiziqarli (sarlavha, qo‘shiq)" },
            tr: { ru: "броский, цепляющий", uz: "e’tiborni tortuvchi" },
            ex: "Give your article a catchy title.",
            exTr: { ru: "Придумайте для статьи цепляющий заголовок.", uz: "Maqolangizga e’tiborni tortuvchi sarlavha qo‘ying." },
          },
          {
            w: "reader", ipa: "/ˈriː.də/", pos: "noun",
            def: { en: "a person who reads a magazine, book or website", ru: "человек, который читает журнал, книгу или сайт", uz: "jurnal, kitob yoki saytni o‘qiydigan odam" },
            tr: { ru: "читатель", uz: "o‘quvchi, kitobxon" },
            ex: "A good opening question makes the reader think.",
            exTr: { ru: "Хороший вопрос во вступлении заставляет читателя задуматься.", uz: "Kirishdagi yaxshi savol o‘quvchini o‘ylantiradi." },
          },
          {
            w: "paragraph", ipa: "/ˈpær.ə.ɡrɑːf/", pos: "noun",
            def: { en: "a part of a text that starts on a new line and has one main idea", ru: "часть текста, которая начинается с новой строки и содержит одну главную мысль; абзац", uz: "yangi qatordan boshlanadigan va bitta asosiy fikrga ega matn qismi; xatboshi" },
            tr: { ru: "абзац", uz: "xatboshi" },
            ex: "Each paragraph should have one main idea.",
            exTr: { ru: "В каждом абзаце должна быть одна главная мысль.", uz: "Har bir xatboshida bitta asosiy fikr bo‘lishi kerak." },
          },
          {
            w: "conclusion", ipa: "/kənˈkluː.ʒən/", pos: "noun",
            def: { en: "the last part of a piece of writing, where you finish your ideas", ru: "последняя часть текста, где вы подводите итог; заключение", uz: "matnning fikrlar yakunlanadigan oxirgi qismi; xulosa" },
            tr: { ru: "заключение", uz: "xulosa" },
            ex: "In the conclusion, ask the reader a question.",
            exTr: { ru: "В заключении задайте читателю вопрос.", uz: "Xulosada o‘quvchiga savol bering." },
          },
          {
            w: "stay in touch", ipa: "/ˌsteɪ ɪn ˈtʌtʃ/", pos: "phrase",
            def: { en: "to keep talking or writing to someone who is far away", ru: "продолжать общаться или переписываться с тем, кто далеко; поддерживать связь", uz: "uzoqdagi odam bilan gaplashishda yoki yozishishda davom etmoq; aloqani saqlamoq" },
            tr: { ru: "поддерживать связь", uz: "aloqada bo‘lmoq" },
            ex: "We still stay in touch after twenty years.",
            exTr: { ru: "Мы до сих пор поддерживаем связь спустя двадцать лет.", uz: "Yigirma yildan keyin ham aloqadamiz." },
          },
          {
            w: "reply", ipa: "/rɪˈplaɪ/", pos: "noun",
            def: { en: "an answer to a letter or message", ru: "ответ на письмо или сообщение", uz: "xat yoki xabarga javob" },
            tr: { ru: "ответ", uz: "javob" },
            ex: "I sent her a message, but I haven't had a reply.",
            exTr: { ru: "Я отправил ей сообщение, но ответа пока нет.", uz: "Unga xabar yubordim, lekin hali javob olmadim." },
          },
          {
            w: "handwriting", ipa: "/ˈhændˌraɪ.tɪŋ/", pos: "noun",
            def: { en: "the way a person writes with a pen or pencil", ru: "то, как человек пишет ручкой или карандашом; почерк", uz: "insonning ruchka yoki qalam bilan yozish tarzi; husnixat" },
            tr: { ru: "почерк", uz: "dastxat, husnixat" },
            ex: "My grandfather has beautiful handwriting.",
            exTr: { ru: "У моего дедушки красивый почерк.", uz: "Bobomning dastxati chiroyli." },
          },
          {
            w: "envelope", ipa: "/ˈen.və.ləʊp/", pos: "noun",
            def: { en: "a paper cover that you put a letter in", ru: "бумажный пакет, в который кладут письмо; конверт", uz: "xat solinadigan qog‘oz g‘ilof; konvert" },
            tr: { ru: "конверт", uz: "konvert" },
            ex: "She wrote the address on the envelope.",
            exTr: { ru: "Она написала адрес на конверте.", uz: "U manzilni konvertga yozdi." },
          },
          {
            w: "convenient", ipa: "/kənˈviː.ni.ənt/", pos: "adjective",
            def: { en: "easy to use and good for your plans", ru: "удобный, подходящий для ваших планов", uz: "foydalanish oson va rejalaringizga mos" },
            tr: { ru: "удобный", uz: "qulay" },
            ex: "Online shopping is fast and convenient.",
            exTr: { ru: "Покупки в интернете — это быстро и удобно.", uz: "Onlayn xarid tez va qulay." },
          },
          {
            w: "time capsule", ipa: "/ˈtaɪm ˌkæp.sjuːl/", pos: "noun",
            def: { en: "a box of things from today, closed and opened many years later", ru: "коробка с вещами из настоящего, которую закрывают и открывают через много лет; капсула времени", uz: "bugungi narsalar solinib yopiladigan va ko‘p yillardan keyin ochiladigan quti" },
            tr: { ru: "капсула времени", uz: "vaqt kapsulasi" },
            ex: "Old photos are like a time capsule.",
            exTr: { ru: "Старые фотографии похожи на капсулу времени.", uz: "Eski suratlar vaqt kapsulasiga o‘xshaydi." },
          },
        ],
      },
      {
        t: "reading",
        title: "Whatever happened to letters?",
        text: "When did you last write a real letter — with a pen, on paper, in an envelope? If you are under twenty-five, the answer is probably “never”. But not so long ago, letters were part of everyone's life.\n\nIn my parents' time, letters were the main way to stay in touch. My mother used to write to her best friend in Kazan every month. She would choose beautiful paper, fill four or five pages and then wait weeks for a reply. “Waiting was half the pleasure,” she says. People used to keep their letters in boxes for years, and reading them again was like opening a time capsule.\n\nNowadays, of course, we send messages instead. They are fast, free and easy. I can chat with my cousin in Seoul at midnight and get an answer in seconds. However, our messages are usually short, and we forget them quickly. Who reads their old chats again?\n\nSomething else has changed, too. Because we type everything, many young people are not used to writing by hand any more. My little brother finds it hard to write more than one page in an exam, and his handwriting is getting worse every year.\n\nSo should we all go back to pen and paper? Probably not — I don't want to wait three weeks for news from my friends! But why not try it just once? Next time someone you love has a birthday, write them a real letter. I promise they will keep it much longer than any message.\n\nWhat about you? When will you pick up a pen?",
        tr: {
          ru: "Когда вы в последний раз писали настоящее письмо — ручкой, на бумаге, в конверте? Если вам меньше двадцати пяти, ответ, скорее всего, «никогда». А ведь не так давно письма были частью жизни каждого.\n\nВо времена моих родителей письма были главным способом поддерживать связь. Моя мама каждый месяц писала лучшей подруге в Казань. Она выбирала красивую бумагу, исписывала четыре-пять страниц, а потом неделями ждала ответа. «Ожидание было половиной удовольствия», — говорит она. Люди годами хранили письма в коробках, и перечитывать их было всё равно что открывать капсулу времени.\n\nСейчас, конечно, мы вместо этого отправляем сообщения. Это быстро, бесплатно и просто. Я могу переписываться с двоюродным братом в Сеуле в полночь и получить ответ за несколько секунд. Однако наши сообщения обычно короткие, и мы быстро их забываем. Кто перечитывает свои старые чаты?\n\nИзменилось и кое-что ещё. Поскольку мы всё печатаем, многие молодые люди больше не привыкли писать от руки. Моему младшему брату трудно написать на экзамене больше одной страницы, а его почерк с каждым годом становится всё хуже.\n\nТак что же, всем вернуться к ручке и бумаге? Наверное, нет — я не хочу ждать новостей от друзей по три недели! Но почему бы не попробовать хотя бы раз? Когда в следующий раз у кого-то из ваших близких будет день рождения, напишите ему настоящее письмо. Обещаю, он сохранит его гораздо дольше, чем любое сообщение.\n\nА вы? Когда вы возьмёте в руки ручку?",
          uz: "Oxirgi marta qachon haqiqiy xat yozgansiz — ruchka bilan, qog‘ozga, konvertga solib? Agar yoshingiz yigirma beshdan kichik bo‘lsa, javob, ehtimol, “hech qachon”. Holbuki, yaqin-yaqingacha xatlar har bir insonning hayotining bir qismi edi.\n\nOta-onam zamonida xatlar aloqani saqlashning asosiy usuli edi. Onam har oy Qozondagi eng yaqin dugonasiga xat yozar edilar. Chiroyli qog‘oz tanlab, to‘rt-besh sahifa yozar, keyin javobni haftalab kutar edilar. “Kutishning o‘zi yarim lazzat edi,” — deydilar u kishi. Odamlar xatlarini yillab qutilarda saqlashar, ularni qayta o‘qish esa vaqt kapsulasini ochishdek edi.\n\nHozirgi kunda, albatta, buning o‘rniga xabar yuboramiz. Bu tez, bepul va oson. Seuldagi amakivachcham bilan yarim tunda yozishib, bir necha soniyada javob olishim mumkin. Biroq xabarlarimiz odatda qisqa bo‘ladi va biz ularni tez unutamiz. Kim eski chatlarini qayta o‘qiydi?\n\nYana bir narsa ham o‘zgardi. Hamma narsani klaviaturada yozganimiz uchun ko‘p yoshlar endi qo‘lda yozishga o‘rganmagan. Ukamga imtihonda bir sahifadan ko‘p yozish qiyin, dastxati esa yildan-yilga yomonlashyapti.\n\nXo‘sh, hammamiz ruchka va qog‘ozga qaytishimiz kerakmi? Ehtimol, yo‘q — do‘stlarimdan yangilikni uch hafta kutishni xohlamayman! Lekin nega hech bo‘lmasa bir marta sinab ko‘rmaslik kerak? Keyingi safar yaqin insoningizning tug‘ilgan kuni bo‘lganda, unga haqiqiy xat yozing. Va’da beraman, u bu xatni har qanday xabardan ancha uzoq saqlaydi.\n\nSiz-chi? Qachon qo‘lingizga qalam olasiz?",
        },
        note: {
          en: "This is a model article. Look at its parts: the question title, the opening question to the reader, three body paragraphs (past, present, another change) and a conclusion with advice and a final question.",
          ru: "Это образец статьи. Обратите внимание на её части: заголовок-вопрос, вступительный вопрос к читателю, три абзаца основной части (прошлое, настоящее, ещё одна перемена) и заключение с советом и финальным вопросом.",
          uz: "Bu namunaviy maqola. Uning qismlariga e’tibor bering: savol shaklidagi sarlavha, o‘quvchiga kirish savoli, asosiy qismning uchta xatboshisi (o‘tmish, hozirgi kun, yana bir o‘zgarish) va maslahat hamda yakuniy savolli xulosa.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "In nowadays, people rarely write letters.", right: "Nowadays, people rarely write letters.",
            why: {
              en: "Nowadays is one word and needs no preposition. Don't translate «в наши дни» / “hozirgi kunlarda” word for word.",
              ru: "Nowadays — одно слово, предлог не нужен. Не переводите «в наши дни» дословно.",
              uz: "Nowadays — bitta so‘z, predlog kerak emas. “Hozirgi kunlarda” ni so‘zma-so‘z tarjima qilmang.",
            },
          },
          {
            wrong: "How do you think, should we go back to letters?", right: "What do you think? Should we go back to letters?",
            why: {
              en: "In English we ask What do you think?, not How do you think? (Russian «Как вы думаете?»).",
              ru: "По-английски спрашивают What do you think?, а не How do you think? («Как вы думаете?»).",
              uz: "Ingliz tilida How do you think? emas, What do you think? deb so‘raladi.",
            },
          },
          {
            wrong: "Comparing with the past, life is much faster now.", right: "Compared with the past, life is much faster now.",
            why: {
              en: "The fixed phrase is compared with / compared to (past participle).",
              ru: "Устойчивое выражение — compared with / compared to (причастие прошедшего времени), а не comparing.",
              uz: "Turg‘un ibora — compared with / compared to (o‘tgan zamon sifatdoshi), comparing emas.",
            },
          },
          {
            wrong: "In the past, people were writing letters every week.", right: "In the past, people used to write letters every week.",
            why: {
              en: "For past habits, use used to, would or the Past Simple — not the Past Continuous. Russian imperfective «писали» is not were writing.",
              ru: "Для прошлых привычек используйте used to, would или Past Simple, а не Past Continuous. Несовершенный вид «писали» — это не were writing.",
              uz: "O‘tmishdagi odatlar uchun Past Continuous emas, used to, would yoki Past Simple ishlating.",
            },
          },
          {
            wrong: "Nowadays everybody have a smartphone.", right: "Nowadays everybody has a smartphone.",
            why: {
              en: "everybody / everyone is singular in English: everybody has, everybody knows.",
              ru: "everybody / everyone в английском — единственное число: everybody has, everybody knows.",
              uz: "everybody / everyone ingliz tilida birlikda: everybody has, everybody knows.",
            },
          },
          {
            wrong: "Dear readers! In this article I will write about letters.", right: "When did you last write a real letter?",
            why: {
              en: "An article is not a letter or a school essay. Start with something that catches the reader's attention, not with an announcement.",
              ru: "Статья — это не письмо и не школьное сочинение. Начните с того, что привлечёт внимание читателя, а не с объявления темы.",
              uz: "Maqola xat ham, maktab inshosi ham emas. Mavzuni e’lon qilish bilan emas, o‘quvchi e’tiborini tortadigan narsa bilan boshlang.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-article-write-e1", kind: "mc", instr: CHOOSE,
          prompt: "Why does the article begin with “When did you last write a real letter?”",
          options: ["To make the reader think about their own life and want to read on", "Because the writer doesn't know the answer", "To give information about the history of letters"], answer: 0,
          hint: { en: "Think about the reader.", ru: "Подумайте о читателе.", uz: "O‘quvchi haqida o‘ylang." },
          why: { en: "An opening question involves the reader at once — it is a hook.", ru: "Вопрос во вступлении сразу вовлекает читателя — это «крючок».", uz: "Kirishdagi savol o‘quvchini darhol jalb qiladi — bu “ilmoq”." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-write-e2", kind: "mc", instr: CHOOSE,
          prompt: "Which is the best title for a magazine article about how shopping has changed?",
          options: ["Do you still go to the bazaar?", "Shopping.", "An article about shopping in the past and shopping now", "Dear Sir or Madam"], answer: 0,
          wrong: {
            2: { en: "Too long and boring: it describes the article instead of catching attention.", ru: "Слишком длинно и скучно: описывает статью, а не привлекает внимание.", uz: "Juda uzun va zerikarli: e’tiborni tortish o‘rniga maqolani tasvirlaydi." },
            3: { en: "This is the start of a formal letter, not a title.", ru: "Это начало официального письма, а не заголовок.", uz: "Bu rasmiy xatning boshlanishi, sarlavha emas." },
          },
          hint: { en: "Short, catchy and talking to the reader.", ru: "Короткий, яркий и обращённый к читателю.", uz: "Qisqa, e’tiborni tortuvchi va o‘quvchiga qaratilgan." },
          why: { en: "A question title is short, catchy and makes the reader curious.", ru: "Заголовок-вопрос короткий, яркий и вызывает любопытство.", uz: "Savol shaklidagi sarlavha qisqa, e’tiborni tortadi va qiziqish uyg‘otadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-write-e3", kind: "match",
          instr: { en: "Match each paragraph of the model article with its job.", ru: "Соедините каждый абзац образца статьи с его задачей.", uz: "Namunaviy maqolaning har bir xatboshisini uning vazifasi bilan moslang." },
          pairs: [
            { en: "Paragraph 1", m: { en: "catches the reader's attention with a question", ru: "привлекает внимание читателя вопросом", uz: "savol bilan o‘quvchi e’tiborini tortadi" } },
            { en: "Paragraph 2", m: { en: "describes the past (used to, would)", ru: "описывает прошлое (used to, would)", uz: "o‘tmishni tasvirlaydi (used to, would)" } },
            { en: "Paragraph 3", m: { en: "describes the present: good and bad points", ru: "описывает настоящее: плюсы и минусы", uz: "hozirgi kunni tasvirlaydi: yaxshi va yomon tomonlari" } },
            { en: "Paragraph 4", m: { en: "adds another change: handwriting", ru: "добавляет ещё одну перемену: почерк", uz: "yana bir o‘zgarishni qo‘shadi: dastxat" } },
            { en: "Paragraphs 5–6", m: { en: "give the writer's opinion and advice, and ask the reader", ru: "дают мнение и совет автора и обращаются к читателю", uz: "muallifning fikri va maslahatini beradi hamda o‘quvchiga murojaat qiladi" } },
          ],
          hint: { en: "Read the first sentence of each paragraph.", ru: "Прочитайте первое предложение каждого абзаца.", uz: "Har bir xatboshining birinchi gapini o‘qing." },
          why: { en: "Opening → past → present → another change → conclusion: a clear, easy-to-follow structure.", ru: "Вступление → прошлое → настоящее → ещё одна перемена → заключение: ясная и понятная структура.", uz: "Kirish → o‘tmish → hozirgi kun → yana bir o‘zgarish → xulosa: aniq va tushunarli tuzilma." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-write-e4", kind: "mc",
          instr: { en: "Read the model article and choose the correct answer.", ru: "Прочитайте образец статьи и выберите правильный ответ.", uz: "Namunaviy maqolani o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "How often did the writer's mother write to her friend?",
          options: ["Every month", "Every week", "Every year"], answer: 0,
          hint: { en: "Paragraph 2.", ru: "Второй абзац.", uz: "2-xatboshi." },
          why: { en: "“My mother used to write to her best friend in Kazan every month.”", ru: "«…every month» — каждый месяц.", uz: "«…every month» — har oy." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-write-e5", kind: "multi",
          instr: { en: "Choose all the good ways to end a magazine article.", ru: "Выберите все удачные способы закончить журнальную статью.", uz: "Jurnal maqolasini yakunlashning barcha yaxshi usullarini tanlang." },
          prompt: "Which endings work well?",
          options: [
            "What about you? Will you try it this week?",
            "So why not give it a try?",
            "Yours faithfully, Dilnoza",
            "Thank you for your attention.",
            "Next time you go shopping, visit a bazaar. You won't regret it!",
          ],
          answer: [0, 1, 4],
          hint: { en: "An article ends by talking to the reader — not like a letter or a presentation.", ru: "Статья заканчивается обращением к читателю — не как письмо или презентация.", uz: "Maqola o‘quvchiga murojaat bilan tugaydi — xat yoki taqdimot kabi emas." },
          why: { en: "1, 2 and 5 talk to the reader. Yours faithfully ends a formal letter; Thank you for your attention ends a presentation.", ru: "1, 2 и 5 обращаются к читателю. Yours faithfully — конец официального письма, Thank you for your attention — конец презентации.", uz: "1, 2 va 5 o‘quvchiga murojaat qiladi. Yours faithfully — rasmiy xat oxiri, Thank you for your attention — taqdimot oxiri." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-write-e6", kind: "fill",
          instr: { en: "Write a linking word that shows contrast.", ru: "Напишите связующее слово, выражающее противопоставление.", uz: "Qarama-qarshilikni bildiruvchi bog‘lovchi so‘zni yozing." },
          prompt: "Messages are fast and free. ___, they are usually short and quickly forgotten.",
          answer: ["However"],
          tr: { ru: "Сообщения быстрые и бесплатные. Однако они обычно короткие и быстро забываются.", uz: "Xabarlar tez va bepul. Biroq ular odatda qisqa va tez unutiladi." },
          hint: { en: "One word, used in the model article, followed by a comma.", ru: "Одно слово из образца статьи, после него запятая.", uz: "Namunaviy maqoladagi bitta so‘z, undan keyin vergul." },
          why: { en: "However, … introduces the other side.", ru: "However, … (однако) вводит другую сторону.", uz: "However, … (biroq) boshqa tomonni kiritadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-write-e7", kind: "fill",
          instr: { en: "Write used to or would + the verb. If both are correct, either answer is accepted.", ru: "Напишите used to или would + глагол. Если верны оба варианта, засчитывается любой.", uz: "used to yoki would + fe’lni yozing. Ikkalasi ham to‘g‘ri bo‘lsa, istalgani qabul qilinadi." },
          prompt: "In my parents' time, people ___ (keep) their letters in boxes for years.",
          answer: ["used to keep", "would keep"],
          tr: { ru: "Во времена моих родителей люди годами хранили письма в коробках.", uz: "Ota-onam zamonida odamlar xatlarini yillab qutilarda saqlashar edi." },
          hint: { en: "A repeated past habit.", ru: "Повторяющаяся привычка в прошлом.", uz: "O‘tmishda takrorlangan odat." },
          why: { en: "keep letters is a repeated action here, so used to keep and would keep are both fine.", ru: "Хранить письма — здесь повторяющееся действие, поэтому подходят и used to keep, и would keep.", uz: "Xat saqlash bu yerda takrorlangan harakat, shuning uchun used to keep ham, would keep ham to‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-write-e8", kind: "fix", instr: FIX,
          sentence: "Compare with the past, life is much faster now.", at: 0, answer: ["Compared"],
          hint: { en: "The fixed phrase is ___ with / to.", ru: "Устойчивое выражение: ___ with / to.", uz: "Turg‘un ibora: ___ with / to." },
          why: { en: "Compared with the past, life is much faster now.", ru: "Compared with the past… — «по сравнению с прошлым».", uz: "Compared with the past… — “o‘tmishga qaraganda”." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-write-e9", kind: "fix", instr: FIX,
          sentence: "How do you think? Should we go back to letters?", at: 0, answer: ["What"],
          hint: { en: "Asking for an opinion: ___ do you think?", ru: "Спросить мнение: ___ do you think?", uz: "Fikr so‘rash: ___ do you think?" },
          why: { en: "What do you think? — not How (Russian «Как вы думаете?»).", ru: "What do you think? — а не How («Как вы думаете?»).", uz: "What do you think? — How emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-write-e10", kind: "fix", instr: FIX,
          sentence: "Many teenagers are not used to write by hand.", at: 6, answer: ["writing"],
          hint: { en: "be used to + ?", ru: "be used to + ?", uz: "be used to + ?" },
          why: { en: "Many teenagers are not used to writing by hand.", ru: "Many teenagers are not used to writing by hand — после be used to нужен -ing.", uz: "Many teenagers are not used to writing by hand — be used to dan keyin -ing kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-write-e11", kind: "fix", instr: FIX,
          sentence: "Nowadays everybody have a phone in their pocket.", at: 2, answer: ["has"],
          hint: { en: "everybody is singular.", ru: "everybody — единственное число.", uz: "everybody — birlik." },
          why: { en: "Nowadays everybody has a phone in their pocket.", ru: "Nowadays everybody has a phone… — everybody требует has.", uz: "Nowadays everybody has a phone… — everybody bilan has ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-write-e12", kind: "order", instr: ORDER_Q,
          words: ["Why", "not", "write", "them", "a", "real", "letter?"],
          tr: { ru: "Почему бы не написать им настоящее письмо?", uz: "Nega ularga haqiqiy xat yozmaslik kerak?" },
          hint: { en: "Why not + base verb + person + thing?", ru: "Why not + начальная форма + кому + что?", uz: "Why not + asosiy shakl + kimga + nima?" },
          why: { en: "Why not write them a real letter? — a friendly suggestion for the conclusion.", ru: "Why not write them a real letter? — дружеское предложение для заключения.", uz: "Why not write them a real letter? — xulosa uchun samimiy taklif." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-write-e13", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is TOO FORMAL for a magazine article?",
          options: [
            "I am writing to inform you that letters are no longer popular.",
            "Who reads their old chats again?",
            "My little brother finds it hard to write more than one page.",
          ],
          answer: 0,
          hint: { en: "Which sentence sounds like a letter from a bank?", ru: "Какое предложение звучит как письмо из банка?", uz: "Qaysi gap bankdan kelgan xatga o‘xshaydi?" },
          why: { en: "I am writing to inform you… is for formal letters. Articles sound friendly and personal.", ru: "I am writing to inform you… — фраза официальных писем. Статьи звучат дружелюбно и лично.", uz: "I am writing to inform you… — rasmiy xatlar iborasi. Maqolalar samimiy va shaxsiy eshitiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-write-e14", kind: "multi",
          instr: { en: "Which features does the model article have? Choose all that are true.", ru: "Какие особенности есть в образце статьи? Выберите все верные.", uz: "Namunaviy maqolada qaysi xususiyatlar bor? Barcha to‘g‘rilarini tanlang." },
          prompt: "The model article…",
          options: [
            "has a question as its title.",
            "starts with a question to the reader.",
            "includes a short quotation from a real person.",
            "gives a list of statistics.",
            "ends with a question to the reader.",
            "starts with Dear reader.",
          ],
          answer: [0, 1, 2, 4],
          hint: { en: "Look at the title, the first line, paragraph 2 and the last line.", ru: "Посмотрите на заголовок, первую строку, второй абзац и последнюю строку.", uz: "Sarlavhaga, birinchi qatorga, 2-xatboshiga va oxirgi qatorga qarang." },
          why: { en: "It has a question title, an opening question, the mother's quotation and a final question. There are no statistics and no Dear reader.", ru: "Есть заголовок-вопрос, вопрос во вступлении, цитата мамы и финальный вопрос. Статистики и Dear reader нет.", uz: "Savol shaklidagi sarlavha, kirish savoli, onaning iqtibosi va yakuniy savol bor. Statistika va Dear reader yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-write-e15", kind: "mc", instr: CHOOSE,
          prompt: "Choose the best opening for an article called “Do you still go to the bazaar?”",
          options: [
            "Do you remember the last time you bought something at the bazaar?",
            "In this article I will write about bazaars and online shops.",
            "Bazaars are places. Online shops are websites.",
          ],
          answer: 0,
          wrong: {
            1: { en: "This announces the topic, but it doesn't catch the reader's attention.", ru: "Это объявляет тему, но не привлекает внимание читателя.", uz: "Bu mavzuni e’lon qiladi, lekin o‘quvchi e’tiborini tortmaydi." },
          },
          hint: { en: "Talk to the reader.", ru: "Обратитесь к читателю.", uz: "O‘quvchiga murojaat qiling." },
          why: { en: "Do you remember…? speaks to the reader and makes them think of their own experience.", ru: "Do you remember…? обращается к читателю и заставляет вспомнить собственный опыт.", uz: "Do you remember…? o‘quvchiga murojaat qiladi va o‘z tajribasini eslashga undaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-write-e16", kind: "dict", instr: DICT,
          say: "Why not give it a try?",
          answer: ["Why not give it a try?"],
          hint: { en: "Six words — a suggestion.", ru: "Шесть слов — предложение что-то сделать.", uz: "Olti so‘z — taklif." },
          why: { en: "Why not give it a try? — a great last line for an article.", ru: "Why not give it a try? — отличная последняя фраза для статьи.", uz: "Why not give it a try? — maqola uchun ajoyib yakuniy jumla." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Read these lines from the article aloud after the speaker. Let your voice go up or down naturally on the questions — they talk to the reader. Then say your own opening question for an article about how something has changed.",
          ru: "Прочитайте вслух за диктором эти строки из статьи. Пусть голос естественно повышается или понижается в вопросах — они обращены к читателю. Затем произнесите свой вступительный вопрос для статьи о том, как что-то изменилось.",
          uz: "Maqoladagi bu qatorlarni diktordan keyin ovoz chiqarib o‘qing. Savollarda ovozingiz tabiiy ko‘tarilsin yoki pasaysin — ular o‘quvchiga qaratilgan. Keyin biror narsa qanday o‘zgargani haqidagi maqola uchun o‘z kirish savolingizni ayting.",
        },
        lines: [
          { voice: "f", text: "When did you last write a real letter?", tr: { ru: "Когда вы в последний раз писали настоящее письмо?", uz: "Oxirgi marta qachon haqiqiy xat yozgansiz?" } },
          { voice: "f", text: "If you are under twenty-five, the answer is probably “never”.", tr: { ru: "Если вам меньше двадцати пяти, ответ, скорее всего, «никогда».", uz: "Agar yoshingiz yigirma beshdan kichik bo‘lsa, javob, ehtimol, “hech qachon”." } },
          { voice: "f2", text: "Nowadays, of course, we send messages instead.", tr: { ru: "Сейчас, конечно, мы вместо этого отправляем сообщения.", uz: "Hozirgi kunda, albatta, buning o‘rniga xabar yuboramiz." } },
          { voice: "f2", text: "So why not try it just once?", tr: { ru: "Так почему бы не попробовать хотя бы раз?", uz: "Xo‘sh, nega hech bo‘lmasa bir marta sinab ko‘rmaslik kerak?" } },
          { voice: "f", text: "What about you? When will you pick up a pen?", tr: { ru: "А вы? Когда вы возьмёте в руки ручку?", uz: "Siz-chi? Qachon qo‘lingizga qalam olasiz?" } },
        ],
      },
      {
        t: "write", min: 150,
        prompt: {
          en: "A student magazine is looking for articles called “Then and now”. Write an article (150–200 words) about how one part of life has changed in your town or family (shopping, games, school, transport, weddings, holidays…). Include a catchy title, an opening question, two or three body paragraphs and a conclusion that talks to the reader.",
          ru: "Студенческий журнал принимает статьи под рубрикой «Тогда и сейчас». Напишите статью (150–200 слов) о том, как изменилась какая-то сторона жизни в вашем городе или семье (покупки, игры, школа, транспорт, свадьбы, праздники…). Нужны яркий заголовок, вступительный вопрос, два-три абзаца основной части и заключение с обращением к читателю.",
          uz: "Talabalar jurnali “O‘shanda va hozir” ruknida maqolalar qabul qilmoqda. Shahringiz yoki oilangizda hayotning biror jihati qanday o‘zgargani haqida maqola yozing (150–200 so‘z): xaridlar, o‘yinlar, maktab, transport, to‘ylar, bayramlar… E’tiborni tortuvchi sarlavha, kirish savoli, asosiy qismning ikki-uchta xatboshisi va o‘quvchiga murojaat qiluvchi xulosa bo‘lsin.",
        },
        tips: [
          { en: "Past paragraph: used to / would. Present paragraph: nowadays / these days + Present Simple.", ru: "Абзац о прошлом: used to / would. Абзац о настоящем: nowadays / these days + Present Simple.", uz: "O‘tmish haqidagi xatboshi: used to / would. Hozir haqidagi xatboshi: nowadays / these days + Present Simple." },
          { en: "Give both sides with However, … or Of course, …, but …", ru: "Покажите обе стороны с помощью However, … или Of course, …, but …", uz: "However, … yoki Of course, …, but … yordamida ikkala tomonni ko‘rsating." },
          { en: "Add a personal example or a short quotation from a family member.", ru: "Добавьте личный пример или короткую цитату кого-то из семьи.", uz: "Shaxsiy misol yoki oila a’zolaringizdan birining qisqa iqtibosini qo‘shing." },
        ],
        model: "Do you still go to the bazaar?\n\nDo you remember the last time you bought something at the bazaar? For my grandmother, the answer is easy: this morning! But for many young people in Tashkent, shopping has changed completely.\n\nWhen I was a child, my mother used to take me to Chorsu Bazaar every Sunday. She would talk to the sellers, taste everything and argue about prices for ages. I didn't use to enjoy it, because it took hours, but I loved the noise, the colours and the smell of fresh bread.\n\nNowadays, people of my age buy almost everything online. You open an app, choose what you need, and the next day it arrives at your door. It is fast and convenient, and you don't have to carry heavy bags. However, you can't touch or taste anything, and you never meet the person who grew your tomatoes.\n\nOf course, online shopping saves a lot of time, and I'm used to it now. But I still go to the bazaar with my grandmother once a month, and I always look forward to it.\n\nSo why not put your phone away this weekend and visit your local bazaar? You might be surprised how much you enjoy it!",
        modelTr: {
          ru: "Вы всё ещё ходите на базар?\n\nПомните, когда вы в последний раз что-то покупали на базаре? Для моей бабушки ответ прост: сегодня утром! Но для многих молодых людей в Ташкенте покупки совершенно изменились.\n\nКогда я был ребёнком, мама каждое воскресенье водила меня на базар Чорсу. Она разговаривала с продавцами, всё пробовала и подолгу торговалась. Мне это не очень нравилось, потому что занимало несколько часов, но я любил шум, краски и запах свежего хлеба.\n\nСейчас люди моего возраста покупают почти всё в интернете. Открываешь приложение, выбираешь, что нужно, и на следующий день это уже у твоей двери. Это быстро и удобно, и не нужно носить тяжёлые сумки. Однако ничего нельзя потрогать или попробовать, и ты никогда не встретишь человека, который вырастил твои помидоры.\n\nКонечно, покупки в интернете экономят много времени, и я к ним уже привык. Но раз в месяц я по-прежнему хожу на базар с бабушкой и всегда жду этого с нетерпением.\n\nТак почему бы в эти выходные не отложить телефон и не сходить на ближайший базар? Возможно, вы удивитесь, как вам там понравится!",
          uz: "Hali ham bozorga borasizmi?\n\nOxirgi marta bozordan qachon biror narsa sotib olganingizni eslaysizmi? Buvim uchun javob oson: bugun ertalab! Lekin Toshkentdagi ko‘plab yoshlar uchun xarid qilish butunlay o‘zgarib ketdi.\n\nBolaligimda onam meni har yakshanba Chorsu bozoriga olib borar edilar. Sotuvchilar bilan gaplashar, hamma narsani tatib ko‘rar va uzoq savdolashar edilar. Bu menga unchalik yoqmas edi, chunki soatlab vaqt olardi, lekin shovqinni, ranglarni va yangi uzilgan nonning hidini yaxshi ko‘rardim.\n\nHozirgi kunda mening tengdoshlarim deyarli hamma narsani onlayn sotib olishadi. Ilovani ochasiz, keraklisini tanlaysiz va ertasi kuni u eshigingiz oldida bo‘ladi. Bu tez va qulay, og‘ir sumkalarni ko‘tarib yurish ham shart emas. Biroq hech narsani ushlab yoki tatib ko‘ra olmaysiz va pomidoringizni yetishtirgan odamni hech qachon uchratmaysiz.\n\nAlbatta, onlayn xarid ko‘p vaqtni tejaydi va men bunga allaqachon ko‘nikkanman. Lekin hamon oyda bir marta buvim bilan bozorga boraman va buni doim intiqlik bilan kutaman.\n\nXo‘sh, nega shu dam olish kunlari telefonni bir chetga qo‘yib, yaqindagi bozorga bormaysiz? Ehtimol, bu sizga qanchalik yoqishidan hayron qolarsiz!",
        },
      },
    ],
    quiz: [
      {
        id: "b1-article-write-q1", kind: "mc", instr: CHOOSE,
        prompt: "What should the opening paragraph of a magazine article do?",
        options: ["Catch the reader's attention, for example with a question", "Give all the facts and numbers", "Say Dear reader and introduce yourself"], answer: 0,
        hint: { en: "Readers can stop reading at any moment.", ru: "Читатель может бросить чтение в любой момент.", uz: "O‘quvchi istalgan paytda o‘qishni to‘xtatishi mumkin." },
        why: { en: "The opening must hook the reader: a question, a surprising fact or an Imagine…", ru: "Вступление должно «зацепить» читателя: вопрос, удивительный факт или Imagine…", uz: "Kirish o‘quvchini “ilintirishi” kerak: savol, hayratlanarli fakt yoki Imagine…" },
      },
      {
        id: "b1-article-write-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Напишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "___ do you think? Is life better now than in the past?",
        answer: ["What"],
        tr: { ru: "Как вы думаете? Сейчас жизнь лучше, чем в прошлом?", uz: "Siz nima deb o‘ylaysiz? Hozir hayot o‘tmishdagidan yaxshiroqmi?" },
        hint: { en: "Not How!", ru: "Не How!", uz: "How emas!" },
        why: { en: "What do you think? — asking the reader's opinion.", ru: "What do you think? — так спрашивают мнение читателя.", uz: "What do you think? — o‘quvchining fikrini so‘rash." },
      },
      {
        id: "b1-article-write-q3", kind: "mc", instr: CHOOSE,
        prompt: "Which linking word best introduces the other side of an argument?",
        options: ["However,", "Because", "Then"], answer: 0,
        hint: { en: "Contrast.", ru: "Противопоставление.", uz: "Qarama-qarshilik." },
        why: { en: "However, … shows contrast with the previous sentence.", ru: "However, … показывает противопоставление предыдущему предложению.", uz: "However, … oldingi gapga qarama-qarshilikni ko‘rsatadi." },
      },
      {
        id: "b1-article-write-q4", kind: "fix", instr: FIX,
        sentence: "Back then, my grandparents use to live in a small village.", at: 4, answer: ["used"],
        hint: { en: "A positive sentence about the past.", ru: "Утвердительное предложение о прошлом.", uz: "O‘tmish haqidagi bo‘lishli gap." },
        why: { en: "Back then, my grandparents used to live in a small village. (live is a state, so would is not possible.)", ru: "Back then, my grandparents used to live in a small village. (live — состояние, поэтому would невозможен.)", uz: "Back then, my grandparents used to live in a small village. (live — holat, shuning uchun would ishlatilmaydi.)" },
      },
      {
        id: "b1-article-write-q5", kind: "multi",
        instr: { en: "Choose all the things a good magazine article usually has.", ru: "Выберите всё, что обычно есть в хорошей журнальной статье.", uz: "Yaxshi jurnal maqolasida odatda bo‘ladigan barcha narsalarni tanlang." },
        prompt: "A good article has…",
        options: ["a catchy title", "paragraphs with one main idea each", "Yours sincerely at the end", "a conclusion that talks to the reader"],
        answer: [0, 1, 3],
        hint: { en: "Which one belongs to a formal letter?", ru: "Что относится к официальному письму?", uz: "Qaysi biri rasmiy xatga tegishli?" },
        why: { en: "Title, clear paragraphs and a conclusion for the reader. Yours sincerely ends a letter, not an article.", ru: "Заголовок, чёткие абзацы и заключение для читателя. Yours sincerely — концовка письма, а не статьи.", uz: "Sarlavha, aniq xatboshilar va o‘quvchiga qaratilgan xulosa. Yours sincerely — maqola emas, xat oxiri." },
      },
    ],
  },
];
