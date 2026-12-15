/* English Academy · unit b1-u17 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import type { L3 } from "../../../types";
import { CHOOSE, CHOOSE_ALL, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

const ONE_WORD: L3 = { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." };
const WORDS: L3 = { en: "Write the missing word or words.", ru: "Впишите пропущенное слово или слова.", uz: "Tushib qolgan so‘z yoki so‘zlarni yozing." };
const MATCH_MEANING: L3 = { en: "Match each expression with its meaning.", ru: "Соедините каждое выражение с его значением.", uz: "Har bir iborani uning ma’nosi bilan moslang." };
const READ_Q: L3 = { en: "Read the text again and choose the answer.", ru: "Прочитайте текст ещё раз и выберите ответ.", uz: "Matnni yana o‘qing va javobni tanlang." };
const BEST: L3 = { en: "Choose the best word for the gap.", ru: "Выберите слово, которое лучше всего подходит в пропуск.", uz: "Bo‘sh joyga eng mos so‘zni tanlang." };

export const LESSONS: ELesson[] = [
  {
    id: "b1-relationship-words", level: "b1", unit: "b1-u17", title: "Relationships",
    mins: 15, skills: ["vocabulary", "speaking", "reading"],
    goal: {
      en: "You will be able to describe the people in your life — a close friend, an acquaintance, a colleague, a relative — and talk about how relationships change: get on well with someone, have a lot in common, fall out, make up, get engaged, get married to someone, split up.",
      ru: "Вы научитесь описывать людей вокруг себя — close friend, acquaintance, colleague, relative — и рассказывать, как меняются отношения: get on well with someone, have a lot in common, fall out, make up, get engaged, get married to someone, split up.",
      uz: "Siz atrofingizdagi odamlarni — close friend, acquaintance, colleague, relative — tasvirlashni va munosabatlar qanday o‘zgarishini aytib berishni o‘rganasiz: get on well with someone, have a lot in common, fall out, make up, get engaged, get married to someone, split up.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "The people in your life", ru: "Люди вокруг вас", uz: "Atrofingizdagi odamlar" },
        body: {
          en: "English has different words for different distances between people. A close friend (or a best friend) is somebody you tell everything to. A friend is somebody you like and see often. An acquaintance is somebody you know a little — you say hello, but you never phone them. A colleague is a person you work with, a classmate is a person you study with, and a relative is any member of your family: an aunt, a cousin, a nephew. In informal British English a mate means a friend. Note that close in close friend is pronounced with /s/ at the end, not /z/.",
          ru: "В английском для разной «дистанции» между людьми есть разные слова. Close friend (или best friend) — близкий друг, которому вы рассказываете всё. Friend — человек, который вам нравится и с которым вы часто видитесь. Acquaintance — знакомый: вы здороваетесь, но никогда не звоните ему. Colleague — коллега по работе, classmate — одноклассник или однокурсник, relative — любой родственник: тётя, двоюродный брат, племянник. В разговорном британском английском mate значит «друг, приятель». Обратите внимание: в close friend слово close произносится с /s/ на конце, а не с /z/.",
          uz: "Ingliz tilida odamlar orasidagi turli «masofa» uchun turli so‘zlar bor. Close friend (yoki best friend) — hamma narsani aytadigan yaqin do‘st. Friend — sizga yoqadigan, tez-tez ko‘rishadigan odam. Acquaintance — tanish: salomlashasiz, lekin hech qachon qo‘ng‘iroq qilmaysiz. Colleague — ish bo‘yicha hamkasb, classmate — sinfdosh yoki guruhdosh, relative — har qanday qarindosh: xola, amakivachcha, jiyan. So‘zlashuv britan ingliz tilida mate «do‘st, o‘rtoq» degani. E’tibor bering: close friend dagi close oxirida /z/ emas, /s/ bilan o‘qiladi.",
        },
        rules: [
          {
            en: "close friend > friend > acquaintance (how well you know the person)",
            ru: "close friend > friend > acquaintance — по тому, насколько хорошо вы знаете человека",
            uz: "close friend > friend > acquaintance — odamni qanchalik yaxshi bilishingizga qarab",
          },
          {
            en: "a colleague = you work together · a classmate = you study together · a relative = family",
            ru: "a colleague — вы вместе работаете · a classmate — вы вместе учитесь · a relative — родственник",
            uz: "a colleague — birga ishlaysiz · a classmate — birga o‘qiysiz · a relative — qarindosh",
          },
          {
            en: "Friendship length uses the present perfect: We have been friends for ten years. (NOT «We are friends ten years».)",
            ru: "Длительность дружбы — через Present Perfect: We have been friends for ten years. (А НЕ «We are friends ten years».)",
            uz: "Do‘stlik muddati Present Perfect bilan beriladi: We have been friends for ten years. («We are friends ten years» EMAS.)",
          },
        ],
        pattern: "a close friend · an old friend · an acquaintance · a colleague · a relative",
      },
      {
        t: "explain",
        head: { en: "How relationships change", ru: "Как меняются отношения", uz: "Munosabatlar qanday o‘zgaradi" },
        body: {
          en: "Most of these expressions need the right preposition, and that preposition is not the same as in Russian or Uzbek. You get on (well) with someone when you like each other and rarely argue. If you have a lot in common, you like the same things. When you argue badly and stop speaking, you fall out with someone; later, if you become friends again, you make up. Couples get engaged to each other, then get married to each other; if it goes wrong, they split up or break up. Two more useful verbs: you trust someone you can believe, and you look up to someone you respect. The famous trap is marry: you marry somebody — no preposition at all.",
          ru: "В большинстве этих выражений важен предлог, и он не совпадает с русским. Get on (well) with somebody — ладить с кем-то, редко ссориться. Have a lot in common — иметь много общего. Если вы сильно поссорились и перестали общаться — fall out with somebody; если потом помирились — make up. Пары get engaged to each other (обручаются), потом get married to each other (женятся); если не получилось — split up или break up (расстаются). Ещё два полезных глагола: trust somebody — доверять кому-то, look up to somebody — уважать, брать пример. Главная ловушка — marry: marry somebody, вообще без предлога.",
          uz: "Bu iboralarning ko‘pida predlog muhim va u o‘zbekchadagi qo‘shimchalarga mos kelmaydi. Get on (well) with somebody — kimdir bilan yaxshi chiqishmoq, kam janjallashmoq. Have a lot in common — ko‘p umumiy narsaga ega bo‘lmoq. Qattiq janjallashib, gaplashmay qo‘ysangiz — fall out with somebody; keyin yarashsangiz — make up. Juftliklar bir-biri bilan get engaged to (unashtiriladi), keyin get married to (turmush quradi); ishlar yurishmasa, split up yoki break up (ajrashadi). Yana ikkita foydali fe’l: trust somebody — ishonmoq, look up to somebody — hurmat qilmoq, o‘rnak olmoq. Asosiy tuzoq — marry: marry somebody, hech qanday predlogsiz.",
        },
        rules: [
          {
            en: "get on well WITH someone · fall out WITH someone · split up WITH someone · have a lot IN common WITH someone",
            ru: "get on well WITH someone · fall out WITH someone · split up WITH someone · have a lot IN common WITH someone",
            uz: "get on well WITH someone · fall out WITH someone · split up WITH someone · have a lot IN common WITH someone",
          },
          {
            en: "get engaged TO someone · get married TO someone (NOT «married with»)",
            ru: "get engaged TO someone · get married TO someone (а НЕ «married with»)",
            uz: "get engaged TO someone · get married TO someone («married with» EMAS)",
          },
          {
            en: "marry someone — no preposition: He married Madina. = He got married to Madina.",
            ru: "marry someone — без предлога: He married Madina. = He got married to Madina.",
            uz: "marry someone — predlogsiz: He married Madina. = He got married to Madina.",
          },
          {
            en: "make up has no object here: They made up. (make up with someone is also possible.)",
            ru: "make up здесь без дополнения: They made up. (Возможно и make up with someone.)",
            uz: "make up bu yerda to‘ldiruvchisiz: They made up. (make up with someone ham bo‘ladi.)",
          },
        ],
        pattern: "meet → get on well with → fall out with → make up · get engaged to → get married to → split up",
      },
      {
        t: "examples",
        items: [
          { en: "I get on really well with my older sister.", tr: { ru: "Я прекрасно лажу со старшей сестрой.", uz: "Opam bilan juda yaxshi chiqishaman." }, hl: "get on really well with" },
          { en: "Aziz and I have a lot in common: we both love chess and old films.", tr: { ru: "У нас с Азизом много общего: мы оба любим шахматы и старые фильмы.", uz: "Aziz bilan ko‘p umumiy narsamiz bor: ikkalamiz ham shaxmat va eski kinolarni yaxshi ko‘ramiz." }, hl: "have a lot in common" },
          {
            en: "She fell out with her best friend over something silly.", tr: { ru: "Она поссорилась с лучшей подругой из-за какой-то глупости.", uz: "U eng yaqin dugonasi bilan arzimas narsa ustida janjallashib qoldi." }, hl: "fell out with",
            note: {
              en: "fall out needs with before the person, and over before the reason.",
              ru: "После fall out нужен with перед человеком и over перед причиной.",
              uz: "fall out dan keyin odam oldidan with, sabab oldidan over keladi.",
            },
          },
          { en: "They didn't speak for a month, but last week they made up.", tr: { ru: "Они месяц не разговаривали, но на прошлой неделе помирились.", uz: "Bir oy gaplashishmadi, lekin o‘tgan hafta yarashib olishdi." }, hl: "made up" },
          { en: "Dilnoza got engaged to a doctor from Samarkand.", tr: { ru: "Дильноза обручилась с врачом из Самарканда.", uz: "Dilnoza Samarqandlik shifokor bilan unashtirildi." }, hl: "got engaged to" },
          { en: "My cousin got married to a girl he met at university.", tr: { ru: "Мой двоюродный брат женился на девушке, с которой познакомился в университете.", uz: "Amakivachcham universitetda tanishgan qiz bilan turmush qurdi." }, hl: "got married to" },
          {
            en: "He married her in a small ceremony in Bukhara.", tr: { ru: "Он женился на ней на небольшой церемонии в Бухаре.", uz: "U unga Buxorodagi kichik marosimda uylandi." }, hl: "married her",
            note: {
              en: "No preposition after marry: marry her, not «marry to her» or «marry with her».",
              ru: "После marry предлога нет: marry her, а не «marry to her» или «marry with her».",
              uz: "marry dan keyin predlog yo‘q: marry her, «marry to her» yoki «marry with her» emas.",
            },
          },
          { en: "After five years together, they split up last spring.", tr: { ru: "После пяти лет вместе они расстались прошлой весной.", uz: "Besh yil birga bo‘lgach, o‘tgan bahorda ajrashishdi." }, hl: "split up" },
          {
            en: "Olga is just an acquaintance — I only know her from the gym.", tr: { ru: "Ольга просто знакомая — я знаю её только по спортзалу.", uz: "Olga shunchaki tanish — men uni faqat sport zalidan bilaman." }, hl: "an acquaintance",
            note: {
              en: "An acquaintance is far less close than a friend. Don't call your best friend an acquaintance.",
              ru: "Acquaintance гораздо дальше, чем friend. Не называйте лучшего друга acquaintance.",
              uz: "Acquaintance friend dan ancha uzoq. Eng yaqin do‘stingizni acquaintance demang.",
            },
          },
          { en: "I look up to my grandmother more than anyone.", tr: { ru: "Я уважаю бабушку больше всех.", uz: "Men buvimni hammadan ko‘proq hurmat qilaman." }, hl: "look up to" },
          { en: "Whatever happens, my parents always support me.", tr: { ru: "Что бы ни случилось, родители всегда меня поддерживают.", uz: "Nima bo‘lmasin, ota-onam meni doim qo‘llab-quvvatlaydi." }, hl: "support me" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "get on with", ipa: "/ˌɡet ˈɒn wɪð/", pos: "phrasal verb",
            def: { en: "to have a friendly relationship with someone", ru: "ладить с кем-то, хорошо общаться", uz: "kimdir bilan yaxshi chiqishmoq" },
            tr: { ru: "ладить с", uz: "chiqishmoq" },
            ex: "Do you get on with your neighbours?", exTr: { ru: "Вы ладите с соседями?", uz: "Qo‘shnilaringiz bilan chiqishasizmi?" },
          },
          {
            w: "fall out", ipa: "/ˌfɔːl ˈaʊt/", pos: "phrasal verb",
            def: { en: "to argue with someone and stop being friendly", ru: "поссориться и перестать общаться", uz: "janjallashib, gaplashmay qo‘ymoq" },
            tr: { ru: "поссориться", uz: "janjallashmoq" },
            ex: "The brothers fell out over their father's house.", exTr: { ru: "Братья поссорились из-за отцовского дома.", uz: "Aka-ukalar otasining uyi ustida janjallashib qolishdi." },
          },
          {
            w: "make up", ipa: "/ˌmeɪk ˈʌp/", pos: "phrasal verb",
            def: { en: "to become friends again after an argument", ru: "помириться после ссоры", uz: "janjaldan keyin yarashmoq" },
            tr: { ru: "помириться", uz: "yarashmoq" },
            ex: "They argue every week and make up the next day.", exTr: { ru: "Они ссорятся каждую неделю и мирятся на следующий день.", uz: "Ular har hafta janjallashib, ertasiga yarashib olishadi." },
          },
          {
            w: "acquaintance", ipa: "/əˈkweɪn.təns/", pos: "noun",
            def: { en: "a person you know a little, but who is not a friend", ru: "человек, которого вы немного знаете, но не друг; знакомый", uz: "siz biroz biladigan, lekin do‘st bo‘lmagan odam; tanish" },
            tr: { ru: "знакомый", uz: "tanish" },
            ex: "He's an acquaintance from my old job.", exTr: { ru: "Он знакомый с моей прежней работы.", uz: "U eski ish joyimdan tanish." },
          },
          {
            w: "colleague", ipa: "/ˈkɒl.iːɡ/", pos: "noun",
            def: { en: "a person you work with", ru: "человек, с которым вы работаете; коллега", uz: "siz bilan birga ishlaydigan odam; hamkasb" },
            tr: { ru: "коллега", uz: "hamkasb" },
            ex: "My colleagues organised a party for my birthday.", exTr: { ru: "Коллеги устроили вечеринку на мой день рождения.", uz: "Hamkasblarim tug‘ilgan kunimga ziyofat uyushtirishdi." },
          },
          {
            w: "relative", ipa: "/ˈrel.ə.tɪv/", pos: "noun",
            def: { en: "a member of your family, near or distant", ru: "член семьи, близкий или дальний; родственник", uz: "yaqin yoki uzoq oila a’zosi; qarindosh" },
            tr: { ru: "родственник", uz: "qarindosh" },
            ex: "All our relatives came to the wedding.", exTr: { ru: "На свадьбу приехали все наши родственники.", uz: "To‘yga barcha qarindoshlarimiz keldi." },
          },
          {
            w: "close friend", ipa: "/ˌkləʊs ˈfrend/", pos: "noun phrase",
            def: { en: "a friend you trust completely and tell everything to", ru: "друг, которому вы полностью доверяете и всё рассказываете; близкий друг", uz: "to‘liq ishonadigan, hamma narsani aytadigan do‘st; yaqin do‘st" },
            tr: { ru: "близкий друг", uz: "yaqin do‘st" },
            ex: "Only two or three close friends know about it.", exTr: { ru: "Об этом знают только два-три близких друга.", uz: "Bu haqda faqat ikki-uchta yaqin do‘stim biladi." },
          },
          {
            w: "get engaged", ipa: "/ˌɡet ɪnˈɡeɪdʒd/", pos: "phrase",
            def: { en: "to agree formally to marry someone", ru: "официально договориться о свадьбе; обручиться", uz: "turmush qurishga rasman kelishmoq; unashtirilmoq" },
            tr: { ru: "обручиться", uz: "unashtirilmoq" },
            ex: "They got engaged after only six months.", exTr: { ru: "Они обручились всего через полгода.", uz: "Ular atigi olti oydan so‘ng unashtirilishdi." },
          },
          {
            w: "marry", ipa: "/ˈmær.i/", pos: "verb",
            def: { en: "to become someone's husband or wife; no preposition follows it", ru: "стать мужем или женой; предлог после него не ставится", uz: "kimningdir eri yoki xotini bo‘lmoq; keyin predlog kelmaydi" },
            tr: { ru: "жениться, выйти замуж", uz: "turmush qurmoq" },
            ex: "She married a man from her village.", exTr: { ru: "Она вышла замуж за человека из своей деревни.", uz: "U o‘z qishlog‘idan bo‘lgan yigitga turmushga chiqdi." },
          },
          {
            w: "split up", ipa: "/ˌsplɪt ˈʌp/", pos: "phrasal verb",
            def: { en: "(of a couple) to end their relationship", ru: "(о паре) расстаться, разойтись", uz: "(juftlik haqida) ajrashmoq, munosabatni tugatmoq" },
            tr: { ru: "расстаться", uz: "ajrashmoq" },
            ex: "They split up but they still work together.", exTr: { ru: "Они расстались, но всё ещё работают вместе.", uz: "Ular ajrashishdi, lekin hamon birga ishlashadi." },
          },
          {
            w: "trust", ipa: "/trʌst/", pos: "verb",
            def: { en: "to believe that someone is honest and will not hurt you", ru: "верить, что человек честен и не подведёт; доверять", uz: "odamning halolligiga va sizni xafa qilmasligiga ishonmoq" },
            tr: { ru: "доверять", uz: "ishonmoq" },
            ex: "I trust her with my phone, my money, everything.", exTr: { ru: "Я доверяю ей телефон, деньги — всё.", uz: "Unga telefonimni ham, pulimni ham, hammasini ishonaman." },
          },
          {
            w: "look up to", ipa: "/ˌlʊk ˈʌp tuː/", pos: "phrasal verb",
            def: { en: "to admire and respect someone", ru: "уважать, брать пример с кого-то", uz: "hurmat qilmoq, o‘rnak olmoq" },
            tr: { ru: "уважать", uz: "hurmat qilmoq" },
            ex: "Young players look up to their captain.", exTr: { ru: "Молодые игроки берут пример с капитана.", uz: "Yosh o‘yinchilar kapitanidan o‘rnak oladi." },
          },
          {
            w: "have a lot in common", ipa: "/həv ə ˌlɒt ɪn ˈkɒm.ən/", pos: "phrase",
            def: { en: "to share interests, ideas or experiences with someone", ru: "иметь много общего: интересы, взгляды, опыт", uz: "qiziqish, qarash yoki tajribada ko‘p umumiylikka ega bo‘lmoq" },
            tr: { ru: "иметь много общего", uz: "ko‘p umumiylik bo‘lmoq" },
            ex: "We have a lot in common, so we never run out of things to say.", exTr: { ru: "У нас много общего, поэтому темы для разговора не кончаются.", uz: "Ko‘p umumiy narsamiz bor, shuning uchun gap mavzusi tugamaydi." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "You look tired, Timur. Is everything all right?", tr: { ru: "Ты выглядишь усталым, Тимур. Всё в порядке?", uz: "Charchaganga o‘xshaysan, Temur. Hammasi joyidami?" } },
          { who: "Timur", voice: "m", text: "Not really. I fell out with my brother on Saturday. We had a stupid argument about money.", tr: { ru: "Не совсем. В субботу поссорился с братом. Была глупая ссора из-за денег.", uz: "Unchamas. Shanba kuni akam bilan janjallashib qoldim. Pul ustida ahmoqona janjal bo‘ldi." } },
          { who: "Olga", voice: "f", text: "But you two always get on so well! You have a lot in common.", tr: { ru: "Но вы же всегда так хорошо ладите! У вас много общего.", uz: "Lekin ikkovingiz doim juda yaxshi chiqishardingiz-ku! Ko‘p umumiy narsangiz bor." } },
          { who: "Timur", voice: "m", text: "I know. He's more than a brother, he's a close friend. That's why it hurts.", tr: { ru: "Знаю. Он мне больше чем брат, он близкий друг. Поэтому и больно.", uz: "Bilaman. U menga akadan ham ko‘proq, u yaqin do‘stim. Shuning uchun ham og‘riyapti." } },
          { who: "Olga", voice: "f", text: "Then phone him tonight and make up. Life is too short.", tr: { ru: "Тогда позвони ему сегодня вечером и помирись. Жизнь слишком коротка.", uz: "Unda bugun kechqurun qo‘ng‘iroq qil va yarashib ol. Hayot juda qisqa." } },
          { who: "Timur", voice: "m", text: "You're right. And next month he gets married to Madina, so I can't miss that.", tr: { ru: "Ты права. И в следующем месяце он женится на Мадине, так что пропустить это я не могу.", uz: "To‘g‘ri aytasan. Keyingi oy u Madinaga uylanadi, buni o‘tkazib yuborolmayman." } },
          { who: "Olga", voice: "f", text: "Exactly. You can't fall out with the groom a month before the wedding.", tr: { ru: "Вот именно. Нельзя ссориться с женихом за месяц до свадьбы.", uz: "Aynan. To‘ydan bir oy oldin kuyov bilan janjallashib bo‘lmaydi." } },
          { who: "Timur", voice: "m", text: "All right, I'll call him. I've always looked up to him, really.", tr: { ru: "Ладно, позвоню. Я ведь всегда им восхищался.", uz: "Mayli, qo‘ng‘iroq qilaman. Men undan doim o‘rnak olganman, rostdan." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "She married with a teacher from Bukhara.", right: "She married a teacher from Bukhara.",
            why: {
              en: "marry takes the person directly: marry somebody. Russian «жениться НА», Uzbek «...ga uylanmoq» add a preposition; English does not.",
              ru: "После marry человек ставится прямо: marry somebody. В русском «жениться НА ком-то» есть предлог, в английском — нет.",
              uz: "marry dan keyin odam to‘g‘ridan-to‘g‘ri keladi: marry somebody. O‘zbekchadagi «...ga uylanmoq» qo‘shimchasi ingliz tilida predlogga aylanmaydi.",
            },
          },
          {
            wrong: "I got married with him in 2019.", right: "I got married to him in 2019.",
            why: {
              en: "The phrase is get married TO somebody. Only use with for the people who were at the wedding with you.",
              ru: "Правильно get married TO somebody. With используется только для тех, кто был с вами на свадьбе.",
              uz: "To‘g‘risi — get married TO somebody. With faqat to‘yda siz bilan birga bo‘lganlar uchun ishlatiladi.",
            },
          },
          {
            wrong: "I get on well my brother.", right: "I get on well with my brother.",
            why: {
              en: "get on (well) always needs with before the person.",
              ru: "После get on (well) перед человеком всегда нужен with.",
              uz: "get on (well) dan keyin odam oldidan doim with keladi.",
            },
          },
          {
            wrong: "We are friends ten years.", right: "We have been friends for ten years.",
            why: {
              en: "A relationship that started in the past and continues now takes the present perfect + for.",
              ru: "Отношения, которые начались в прошлом и продолжаются сейчас, требуют Present Perfect + for.",
              uz: "O‘tmishda boshlanib, hozir ham davom etayotgan munosabat Present Perfect + for bilan beriladi.",
            },
          },
          {
            wrong: "My cousin and me have much in common.", right: "My cousin and I have a lot in common.",
            why: {
              en: "Two things: the subject is my cousin and I, and the fixed phrase is a lot in common, not «much in common».",
              ru: "Две ошибки: подлежащее — my cousin and I, и устойчивая фраза — a lot in common, а не «much in common».",
              uz: "Ikki xato: ega — my cousin and I, barqaror ibora esa a lot in common, «much in common» emas.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-relationship-words-e1", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is correct?",
          options: ["He married a girl from Samarkand.", "He married with a girl from Samarkand.", "He married to a girl from Samarkand.", "He married on a girl from Samarkand."], answer: 0,
          wrong: {
            1: { en: "with is the most common mistake here. marry needs no preposition.", ru: "with — самая частая ошибка здесь. После marry предлог не нужен.", uz: "Bu yerda eng ko‘p uchraydigan xato — with. marry dan keyin predlog kerak emas." },
            2: { en: "to goes with get married to, not with marry.", ru: "to используется в get married to, а не с marry.", uz: "to get married to bilan ishlatiladi, marry bilan emas." },
          },
          hint: { en: "marry + person, with nothing in between.", ru: "marry + человек, без предлога между ними.", uz: "marry + odam, orasida hech narsasiz." },
          why: { en: "marry somebody. If you want a preposition, say got married to a girl from Samarkand.", ru: "marry somebody. Если нужен предлог, скажите got married to a girl from Samarkand.", uz: "marry somebody. Predlog kerak bo‘lsa, got married to a girl from Samarkand deng." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-relationship-words-e2", kind: "mc", instr: CHOOSE,
          prompt: "You say hello to this person at the bus stop, but you have never phoned her. She is…",
          options: ["an acquaintance", "a close friend", "a relative", "a colleague"], answer: 0,
          wrong: { 1: { en: "A close friend is somebody you tell everything to.", ru: "Close friend — это тот, кому вы рассказываете всё.", uz: "Close friend — hamma narsani aytadigan odam." } },
          hint: { en: "You know her only a little.", ru: "Вы знаете её лишь немного.", uz: "Siz uni faqat biroz bilasiz." },
          why: { en: "An acquaintance is somebody you know a little and are not close to.", ru: "Acquaintance — знакомый, с которым вы не близки.", uz: "Acquaintance — siz biroz biladigan, yaqin bo‘lmagan tanish." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-relationship-words-e3", kind: "mc", instr: CHOOSE,
          prompt: "Aziz and Timur argued in May and didn't speak for three months. In August they met and became friends again. In August they…",
          options: ["made up", "fell out", "split up", "got engaged"], answer: 0,
          wrong: { 1: { en: "They fell out in May — that is the argument, not the peace.", ru: "Они fell out в мае — это ссора, а не примирение.", uz: "Ular may oyida fell out qilishgan — bu janjal, yarashish emas." } },
          hint: { en: "Which verb means “become friends again”?", ru: "Какой глагол значит «снова стать друзьями»?", uz: "Qaysi fe’l «yana do‘st bo‘lmoq» degani?" },
          why: { en: "make up = become friends again after an argument.", ru: "make up — помириться после ссоры.", uz: "make up — janjaldan keyin yarashmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-relationship-words-e4", kind: "mc", instr: CHOOSE,
          prompt: "“I really look up to my aunt.” This means…",
          options: ["I admire and respect her.", "I look for her in a crowd.", "I take care of her.", "I am taller than her."], answer: 0,
          wrong: { 2: { en: "Taking care of somebody is look after, not look up to.", ru: "Заботиться — look after, а не look up to.", uz: "G‘amxo‘rlik qilish — look after, look up to emas." } },
          hint: { en: "Think of respect, not of your eyes.", ru: "Думайте об уважении, а не о глазах.", uz: "Ko‘z haqida emas, hurmat haqida o‘ylang." },
          why: { en: "look up to somebody = admire and respect them.", ru: "look up to somebody — восхищаться и уважать.", uz: "look up to somebody — hurmat qilmoq, o‘rnak olmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-relationship-words-e5", kind: "fill", instr: ONE_WORD,
          prompt: "I get on very well ___ my new neighbours.",
          answer: ["with"],
          tr: { ru: "Я очень хорошо лажу с новыми соседями.", uz: "Yangi qo‘shnilarim bilan juda yaxshi chiqishaman." },
          hint: { en: "get on well + ?", ru: "get on well + ?", uz: "get on well + ?" },
          why: { en: "get on (well) with somebody.", ru: "get on (well) with somebody.", uz: "get on (well) with somebody." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-relationship-words-e6", kind: "fill", instr: ONE_WORD,
          prompt: "Dilnoza got engaged ___ Aziz last month.",
          answer: ["to"],
          tr: { ru: "Дильноза обручилась с Азизом в прошлом месяце.", uz: "Dilnoza o‘tgan oy Aziz bilan unashtirildi." },
          hint: { en: "engaged + ? (the same preposition as married)", ru: "engaged + ? (тот же предлог, что и с married)", uz: "engaged + ? (married dagi predlogning o‘zi)" },
          why: { en: "get engaged TO somebody, get married TO somebody.", ru: "get engaged TO somebody, get married TO somebody.", uz: "get engaged TO somebody, get married TO somebody." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-relationship-words-e7", kind: "fill", instr: ONE_WORD,
          prompt: "They had a big argument in May, but they ___ up a week later.",
          answer: ["made"],
          tr: { ru: "В мае они сильно поссорились, но через неделю помирились.", uz: "May oyida qattiq janjallashishdi, lekin bir haftadan keyin yarashib olishdi." },
          hint: { en: "Past simple of make.", ru: "Past Simple от make.", uz: "make fe’lining Past Simple shakli." },
          why: { en: "made up = became friends again. The story is in the past, so use made.", ru: "made up — помирились. История в прошлом, поэтому made.", uz: "made up — yarashishdi. Voqea o‘tmishda, shuning uchun made." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-relationship-words-e8", kind: "fill", instr: ONE_WORD,
          prompt: "My brother and I have a lot ___ common.",
          answer: ["in"],
          tr: { ru: "У нас с братом много общего.", uz: "Akam bilan ko‘p umumiy narsamiz bor." },
          hint: { en: "a lot ___ common", ru: "a lot ___ common", uz: "a lot ___ common" },
          why: { en: "The fixed phrase is have a lot in common (with somebody).", ru: "Устойчивая фраза — have a lot in common (with somebody).", uz: "Barqaror ibora — have a lot in common (with somebody)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-relationship-words-e9", kind: "match", instr: MATCH_MEANING,
          pairs: [
            { en: "an acquaintance", m: { en: "a person you know only a little", ru: "человек, которого вы знаете лишь немного", uz: "siz faqat biroz biladigan odam" } },
            { en: "a colleague", m: { en: "a person you work with", ru: "человек, с которым вы работаете", uz: "siz bilan birga ishlaydigan odam" } },
            { en: "a relative", m: { en: "a member of your family", ru: "член вашей семьи", uz: "oilangiz a’zosi" } },
            { en: "a close friend", m: { en: "a person you trust completely", ru: "человек, которому вы полностью доверяете", uz: "siz to‘liq ishonadigan odam" } },
          ],
          hint: { en: "Think about how well you know each person.", ru: "Подумайте, насколько хорошо вы знаете каждого.", uz: "Har bir odamni qanchalik yaxshi bilishingizni o‘ylang." },
          why: { en: "The four words show four different distances between people.", ru: "Эти четыре слова обозначают разную «дистанцию» между людьми.", uz: "Bu to‘rt so‘z odamlar orasidagi to‘rt xil «masofa»ni bildiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-relationship-words-e10", kind: "order", instr: ORDER,
          words: ["We", "fell", "out", "over", "money."],
          tr: { ru: "Мы поссорились из-за денег.", uz: "Biz pul ustida janjallashib qoldik." },
          hint: { en: "subject + fall out + over + reason", ru: "подлежащее + fall out + over + причина", uz: "ega + fall out + over + sabab" },
          why: { en: "fall out over something = argue about something.", ru: "fall out over something — поссориться из-за чего-то.", uz: "fall out over something — biror narsa ustida janjallashmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-relationship-words-e11", kind: "order", instr: ORDER,
          words: ["My", "little", "brother", "looks", "up", "to", "our", "father."],
          tr: { ru: "Мой младший брат уважает нашего отца и берёт с него пример.", uz: "Kichik ukam otamizdan o‘rnak oladi." },
          hint: { en: "look up to never changes its order.", ru: "Порядок слов в look up to не меняется.", uz: "look up to dagi so‘z tartibi o‘zgarmaydi." },
          why: { en: "look up to is a three-part verb: the object comes after to.", ru: "look up to — трёхчастный глагол: дополнение стоит после to.", uz: "look up to — uch qismli fe’l: to‘ldiruvchi to dan keyin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-relationship-words-e12", kind: "fix", instr: FIX,
          sentence: "She got married with a doctor from Tashkent.", at: 3, answer: ["to"],
          hint: { en: "get married + ?", ru: "get married + ?", uz: "get married + ?" },
          why: { en: "get married TO somebody. with is wrong here.", ru: "get married TO somebody. with здесь неверно.", uz: "get married TO somebody. Bu yerda with noto‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-relationship-words-e13", kind: "fix", instr: FIX,
          sentence: "I get on well about my cousins.", at: 4, answer: ["with"],
          hint: { en: "Which preposition follows get on well?", ru: "Какой предлог идёт после get on well?", uz: "get on well dan keyin qaysi predlog keladi?" },
          why: { en: "get on well WITH somebody.", ru: "get on well WITH somebody.", uz: "get on well WITH somebody." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-relationship-words-e14", kind: "fix", instr: FIX,
          sentence: "They split out after three years together.", at: 2, answer: ["up"],
          hint: { en: "split ___ = end a relationship", ru: "split ___ — расстаться", uz: "split ___ — ajrashmoq" },
          why: { en: "The phrasal verb is split up. split out does not exist.", ru: "Фразовый глагол — split up. split out не существует.", uz: "Frazeologik fe’l — split up. split out yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-relationship-words-e15", kind: "dict", instr: DICT,
          say: "My cousin and I have a lot in common.",
          answer: ["My cousin and I have a lot in common.", "My cousin and I have a lot in common"],
          hint: { en: "Five words after and: I have a lot…", ru: "После and пять слов: I have a lot…", uz: "and dan keyin besh so‘z: I have a lot…" },
          why: { en: "have a lot in common is fixed: a lot, not «much».", ru: "have a lot in common — устойчивое выражение: a lot, а не «much».", uz: "have a lot in common — barqaror ibora: a lot, «much» emas." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat each sentence, then say three of them about real people in your life.",
          ru: "Послушайте и повторите каждое предложение, а затем скажите три из них о реальных людях в вашей жизни.",
          uz: "Har bir gapni tinglang va takrorlang, so‘ng ulardan uchtasini hayotingizdagi haqiqiy odamlar haqida ayting.",
        },
        lines: [
          { voice: "f", text: "I get on really well with my older sister.", tr: { ru: "Я прекрасно лажу со старшей сестрой.", uz: "Opam bilan juda yaxshi chiqishaman." } },
          { voice: "m", text: "We've been close friends since primary school.", tr: { ru: "Мы близкие друзья со времён начальной школы.", uz: "Boshlang‘ich maktabdan beri yaqin do‘stmiz." } },
          { voice: "f2", text: "We fell out last year, but we made up in the end.", tr: { ru: "В прошлом году мы поссорились, но в итоге помирились.", uz: "O‘tgan yili janjallashdik, lekin oxiri yarashib oldik." } },
          { voice: "m2", text: "My cousin got married to a girl from Samarkand.", tr: { ru: "Мой двоюродный брат женился на девушке из Самарканда.", uz: "Amakivachcham Samarqandlik qizga uylandi." } },
          { voice: "f", text: "I look up to my grandmother because she never gives up.", tr: { ru: "Я уважаю бабушку, потому что она никогда не сдаётся.", uz: "Buvimni hurmat qilaman, chunki u hech qachon taslim bo‘lmaydi." } },
        ],
      },
      {
        t: "write", min: 110,
        prompt: {
          en: "Write about one person you get on well with (110–140 words). Say who the person is, how long you have known each other, what you have in common, one time you fell out and what happened next. Use at least six expressions from this lesson.",
          ru: "Напишите о человеке, с которым вы хорошо ладите (110–140 слов). Расскажите, кто он, как давно вы знакомы, что у вас общего, когда вы однажды поссорились и что было потом. Используйте минимум шесть выражений из этого урока.",
          uz: "Siz yaxshi chiqishadigan bir odam haqida yozing (110–140 so‘z). U kimligini, qancha vaqtdan beri tanishligingizni, qanday umumiy narsangiz borligini, bir marta qanday janjallashganingizni va keyin nima bo‘lganini yozing. Bu darsdagi kamida oltita iborani ishlating.",
        },
        tips: [
          { en: "Start with the relationship word: my cousin, a colleague of mine, my closest friend.", ru: "Начните со слова об отношениях: my cousin, a colleague of mine, my closest friend.", uz: "Munosabat so‘zidan boshlang: my cousin, a colleague of mine, my closest friend." },
          { en: "Use the present perfect for how long: We have known each other for nine years.", ru: "Для длительности используйте Present Perfect: We have known each other for nine years.", uz: "Muddat uchun Present Perfect ishlating: We have known each other for nine years." },
          { en: "Check your prepositions: get on WITH, fall out WITH, married TO, a lot IN common.", ru: "Проверьте предлоги: get on WITH, fall out WITH, married TO, a lot IN common.", uz: "Predloglarni tekshiring: get on WITH, fall out WITH, married TO, a lot IN common." },
        ],
        model: "The person I get on best with is my cousin Aziz. We have known each other all our lives, because our mothers are sisters and we grew up in the same street in Tashkent. People say we are more like brothers than relatives, and I think that is true.\n\nWe have a lot in common. We both play football badly, we both love old Uzbek films, and we can talk for hours about nothing. I trust him completely, and he always supports me when things go wrong at university.\n\nWe fell out only once, three years ago, over a bicycle I broke and did not tell him about. We did not speak for two weeks. Then he phoned me on my birthday, we made up, and we have never argued since.",
        modelTr: {
          ru: "Человек, с которым я лажу лучше всего, — мой двоюродный брат Азиз. Мы знаем друг друга всю жизнь, потому что наши мамы — сёстры, и мы выросли на одной улице в Ташкенте. Говорят, что мы больше похожи на братьев, чем на двоюродных, и, по-моему, это правда. У нас много общего. Мы оба плохо играем в футбол, оба любим старые узбекские фильмы и можем часами говорить ни о чём. Я ему полностью доверяю, и он всегда поддерживает меня, когда в университете что-то идёт не так. Поссорились мы всего один раз, три года назад, из-за велосипеда, который я сломал и ничего ему не сказал. Мы не разговаривали две недели. Потом он позвонил мне на день рождения, мы помирились и с тех пор ни разу не ссорились.",
          uz: "Men eng yaxshi chiqishadigan odam — amakivachcham Aziz. Bir umr bir-birimizni bilamiz, chunki onalarimiz opa-singil va biz Toshkentda bir ko‘chada o‘sganmiz. Odamlar bizni qarindoshdan ko‘ra aka-ukaga o‘xshaydi deyishadi, menimcha, bu rost. Ko‘p umumiy narsamiz bor. Ikkalamiz ham futbolni yomon o‘ynaymiz, ikkalamiz ham eski o‘zbek kinolarini yaxshi ko‘ramiz va hech narsa haqida soatlab gaplasha olamiz. Men unga to‘liq ishonaman, u esa universitetda ishlar chappasiga ketganda doim meni qo‘llab-quvvatlaydi. Biz atigi bir marta, uch yil oldin, men sindirib qo‘yib, unga aytmagan velosiped ustida janjallashganmiz. Ikki hafta gaplashmadik. Keyin u tug‘ilgan kunimda qo‘ng‘iroq qildi, yarashib oldik va shundan beri hech qachon janjallashmadik.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-relationship-words-q1", kind: "mc", instr: CHOOSE,
        prompt: "Choose the correct sentence.",
        options: ["They got married to each other in June.", "They got married with each other in June.", "They married to each other in June.", "They got marry each other in June."], answer: 0,
        wrong: { 1: { en: "get married TO, never «with».", ru: "get married TO, а не «with».", uz: "get married TO, «with» emas." } },
        hint: { en: "get married + ?", ru: "get married + ?", uz: "get married + ?" },
        why: { en: "get married TO somebody; marry somebody with no preposition.", ru: "get married TO somebody; marry somebody — без предлога.", uz: "get married TO somebody; marry somebody — predlogsiz." },
      },
      {
        id: "b1-relationship-words-q2", kind: "fill", instr: ONE_WORD,
        prompt: "Sara fell ___ with her flatmate about the washing-up.",
        answer: ["out"],
        tr: { ru: "Сара поссорилась с соседкой по квартире из-за мытья посуды.", uz: "Sara idish yuvish masalasida xonadoshi bilan janjallashib qoldi." },
        hint: { en: "fall ___ with somebody = argue badly", ru: "fall ___ with somebody — сильно поссориться", uz: "fall ___ with somebody — qattiq janjallashmoq" },
        why: { en: "fall out with somebody = argue and stop being friendly.", ru: "fall out with somebody — поссориться и перестать общаться.", uz: "fall out with somebody — janjallashib, gaplashmay qo‘ymoq." },
      },
      {
        id: "b1-relationship-words-q3", kind: "fix", instr: FIX,
        sentence: "I fell out from my best friend in April.", at: 3, answer: ["with"],
        hint: { en: "fall out ___ somebody", ru: "fall out ___ somebody", uz: "fall out ___ somebody" },
        why: { en: "fall out WITH a person (and over a reason).", ru: "fall out WITH — с человеком (и over — из-за причины).", uz: "fall out WITH — odam bilan (sabab uchun esa over)." },
      },
      {
        id: "b1-relationship-words-q4", kind: "mc", instr: BEST,
        prompt: "Rustam is not a friend; he is only an ___ from my gym.",
        options: ["acquaintance", "colleague", "relative", "classmate"], answer: 0,
        wrong: { 1: { en: "A colleague is somebody you work with.", ru: "Colleague — тот, с кем вы работаете.", uz: "Colleague — siz bilan birga ishlaydigan odam." } },
        hint: { en: "Somebody you know only a little.", ru: "Тот, кого вы знаете лишь немного.", uz: "Siz faqat biroz biladigan odam." },
        why: { en: "an acquaintance = somebody you know a little and are not close to.", ru: "an acquaintance — знакомый, с которым вы не близки.", uz: "an acquaintance — yaqin bo‘lmagan tanish." },
      },
      {
        id: "b1-relationship-words-q5", kind: "order", instr: ORDER_Q,
        words: ["Who", "do", "you", "look", "up", "to?"],
        tr: { ru: "Кого вы уважаете и берёте за пример?", uz: "Siz kimdan o‘rnak olasiz?" },
        hint: { en: "Who + do + you + three-part verb", ru: "Who + do + you + трёхчастный глагол", uz: "Who + do + you + uch qismli fe’l" },
        why: { en: "In a wh-question the three-part verb stays together at the end: look up to.", ru: "В вопросе с who трёхчастный глагол остаётся целиком в конце: look up to.", uz: "who bilan savolda uch qismli fe’l oxirida butun holda qoladi: look up to." },
      },
    ],
  },
  {
    id: "b1-behaviour-words", level: "b1", unit: "b1-u17", title: "Behaviour and personality",
    mins: 15, skills: ["vocabulary", "reading", "writing"],
    goal: {
      en: "You will be able to describe what people are like with adjectives such as reliable, considerate, stubborn, easy-going, modest and bad-tempered, avoid the false friends sensitive, sensible and sympathetic, and use behave and behaviour correctly.",
      ru: "Вы научитесь описывать характер людей словами reliable, considerate, stubborn, easy-going, modest, bad-tempered, не путать «ложных друзей» sensitive, sensible и sympathetic и правильно использовать behave и behaviour.",
      uz: "Siz odamlarning fe’l-atvorini reliable, considerate, stubborn, easy-going, modest, bad-tempered kabi so‘zlar bilan tasvirlashni, sensitive, sensible va sympathetic «soxta do‘st» so‘zlarini chalkashtirmaslikni hamda behave va behaviour ni to‘g‘ri ishlatishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "What is he like?", ru: "What is he like? — какой он человек", uz: "What is he like? — u qanday odam" },
        body: {
          en: "To ask about somebody's character, say What is he like? (What does he look like? asks about hair, height and clothes.) Positive adjectives: reliable (you can always depend on them), considerate (they think about other people's feelings), easy-going (nothing makes them nervous), loyal (they never leave a friend), open-minded (they listen to new ideas), modest (they don't talk about how good they are), self-confident (they believe in themselves). Negative ones: stubborn (they never change their mind), arrogant (they think they are better than everybody), bad-tempered (they get angry very quickly), selfish, mean. To make an adjective softer, use a bit or rather: He's a bit stubborn. To make it stronger, use really or very.",
          ru: "Чтобы спросить о характере, говорят What is he like? (А What does he look like? — о внешности: волосы, рост, одежда.) Положительные прилагательные: reliable (надёжный, на него всегда можно положиться), considerate (внимательный к чувствам других), easy-going (спокойный, его ничто не нервирует), loyal (верный), open-minded (открытый новым идеям), modest (скромный), self-confident (уверенный в себе). Отрицательные: stubborn (упрямый), arrogant (высокомерный), bad-tempered (вспыльчивый), selfish (эгоистичный), mean (жадный, недобрый). Смягчить прилагательное помогают a bit и rather: He's a bit stubborn. Усилить — really и very.",
          uz: "Fe’l-atvor haqida so‘rash uchun What is he like? deyiladi. (What does he look like? esa tashqi ko‘rinish — soch, bo‘y, kiyim haqida.) Ijobiy sifatlar: reliable (ishonchli, doim suyanish mumkin), considerate (boshqalarning hissiyotini o‘ylaydigan), easy-going (hech narsa asabini buzmaydigan), loyal (sodiq), open-minded (yangi fikrlarga ochiq), modest (kamtar), self-confident (o‘ziga ishonadigan). Salbiylari: stubborn (qaysar), arrogant (manman), bad-tempered (tez jahli chiqadigan), selfish (xudbin), mean (xasis, qo‘pol). Sifatni yumshatish uchun a bit va rather ishlatiladi: He's a bit stubborn. Kuchaytirish uchun really va very.",
        },
        rules: [
          {
            en: "What is she like? → her character · What does she look like? → her appearance",
            ru: "What is she like? — о характере · What does she look like? — о внешности",
            uz: "What is she like? — fe’l-atvor haqida · What does she look like? — tashqi ko‘rinish haqida",
          },
          {
            en: "a bit / rather + negative adjective (a bit arrogant) · really / very + any adjective",
            ru: "a bit / rather + отрицательное прилагательное (a bit arrogant) · really / very + любое прилагательное",
            uz: "a bit / rather + salbiy sifat (a bit arrogant) · really / very + har qanday sifat",
          },
          {
            en: "Word order: a reliable colleague, a bad-tempered boss (adjective before the noun, with a hyphen in bad-tempered, easy-going, self-confident, open-minded).",
            ru: "Порядок слов: a reliable colleague, a bad-tempered boss (прилагательное перед существительным; дефис в bad-tempered, easy-going, self-confident, open-minded).",
            uz: "So‘z tartibi: a reliable colleague, a bad-tempered boss (sifat otdan oldin; bad-tempered, easy-going, self-confident, open-minded da defis bor).",
          },
        ],
        pattern: "What is he like? — He's quite easy-going but a bit stubborn.",
      },
      {
        t: "explain",
        head: { en: "False friends: sensitive, sensible, sympathetic", ru: "Ложные друзья: sensitive, sensible, sympathetic", uz: "Soxta do‘stlar: sensitive, sensible, sympathetic" },
        body: {
          en: "Three words cause trouble for almost every learner. Sensitive means that feelings affect you strongly — a sensitive child cries easily, and a sensitive subject is one people get upset about. Sensible means the opposite of silly: a sensible decision is a wise, practical one. Sympathetic does NOT mean nice or pleasant; it means showing that you understand somebody's problem and feel sorry for them. If you want to say that a person is nice, say friendly, kind, lovely or pleasant. Finally, behave is the verb (behave well, behave badly, behave yourself!) and behaviour is the noun; it is uncountable in standard English: His behaviour was terrible, not «his behaviours were».",
          ru: "Три слова мешают почти каждому. Sensitive — чувствительный: sensitive child легко плачет, а sensitive subject — тема, которая многих задевает. Sensible — разумный, противоположность глупому: a sensible decision — мудрое, практичное решение. Sympathetic НЕ значит «симпатичный»: это «сочувствующий», тот, кто понимает чужую проблему и жалеет. Если нужно сказать «приятный, милый», говорите friendly, kind, lovely или pleasant. И ещё: behave — глагол (behave well, behave badly, behave yourself!), а behaviour — существительное, причём неисчисляемое: His behaviour was terrible, а не «his behaviours were».",
          uz: "Uchta so‘z deyarli har bir o‘rganuvchiga halaqit beradi. Sensitive — ta’sirchan: sensitive child tez yig‘laydi, sensitive subject esa odamlarni xafa qiladigan mavzu. Sensible — aqlli, «ahmoqona»ning teskarisi: a sensible decision — oqilona, amaliy qaror. Sympathetic «yoqimli» degani EMAS; u «hamdard», ya’ni birovning muammosini tushunadigan va achinadigan degani. «Yoqimli, mehribon» demoqchi bo‘lsangiz, friendly, kind, lovely yoki pleasant deng. Nihoyat, behave — fe’l (behave well, behave badly, behave yourself!), behaviour esa ot va u sanalmaydi: His behaviour was terrible, «his behaviours were» emas.",
        },
        rules: [
          {
            en: "sensitive = feelings are easily hurt · sensible = wise and practical · sympathetic = feeling sorry for someone",
            ru: "sensitive — чувствительный · sensible — разумный · sympathetic — сочувствующий",
            uz: "sensitive — ta’sirchan · sensible — oqilona · sympathetic — hamdard",
          },
          {
            en: "“He is nice” → friendly, kind, pleasant — NOT sympathetic.",
            ru: "«Он приятный человек» → friendly, kind, pleasant — а НЕ sympathetic.",
            uz: "«U yoqimli odam» → friendly, kind, pleasant — sympathetic EMAS.",
          },
          {
            en: "behave (verb) + adverb: behave well / badly. behaviour (noun) is uncountable: good behaviour, his behaviour was…",
            ru: "behave (глагол) + наречие: behave well / badly. behaviour (существительное) неисчисляемое: good behaviour, his behaviour was…",
            uz: "behave (fe’l) + ravish: behave well / badly. behaviour (ot) sanalmaydi: good behaviour, his behaviour was…",
          },
        ],
        pattern: "sensitive ≠ sensible ≠ sympathetic · behave (verb) → behaviour (noun)",
      },
      {
        t: "examples",
        items: [
          { en: "What is your new flatmate like? — Very easy-going.", tr: { ru: "Какой твой новый сосед по квартире? — Очень спокойный.", uz: "Yangi xonadoshing qanday odam? — Juda bosiq." }, hl: "What is your new flatmate like?" },
          { en: "Madina is the most reliable person in our team: if she says nine o'clock, she means nine o'clock.", tr: { ru: "Мадина — самый надёжный человек в нашей команде: если она говорит «в девять», значит в девять.", uz: "Madina jamoamizdagi eng ishonchli odam: u soat to‘qqizda desa, demak to‘qqizda." }, hl: "the most reliable person" },
          { en: "It was very considerate of him to carry my bags.", tr: { ru: "С его стороны было очень предупредительно понести мои сумки.", uz: "Sumkalarimni ko‘tarib bergani uning juda e’tiborli ekanini ko‘rsatdi." }, hl: "considerate" },
          {
            en: "My father is incredibly stubborn — he has never admitted he was wrong.", tr: { ru: "Мой отец невероятно упрям — он никогда не признавал, что был неправ.", uz: "Otam nihoyatda qaysar — u hech qachon xato qilganini tan olmagan." }, hl: "stubborn",
            note: {
              en: "stubborn is usually negative, but among family it can sound half-affectionate.",
              ru: "stubborn обычно негативно, но в семье может звучать почти ласково.",
              uz: "stubborn odatda salbiy, lekin oila ichida deyarli erkalash kabi eshitilishi mumkin.",
            },
          },
          { en: "Timur is self-confident, but he is never arrogant about it.", tr: { ru: "Тимур уверен в себе, но никогда не высокомерен.", uz: "Temur o‘ziga ishonadi, lekin hech qachon manmanlik qilmaydi." }, hl: "never arrogant" },
          { en: "She won three medals and said nothing — she's very modest.", tr: { ru: "Она выиграла три медали и ничего не сказала — она очень скромная.", uz: "U uchta medal olib, hech narsa demadi — u juda kamtar." }, hl: "modest" },
          {
            en: "Don't take it personally; he's just bad-tempered in the morning.", tr: { ru: "Не принимай на свой счёт: он просто вспыльчив по утрам.", uz: "O‘zingga olma: u shunchaki ertalab tez jahli chiqadi." }, hl: "bad-tempered",
            note: {
              en: "bad-tempered describes a person who gets angry quickly, not a person who is angry right now.",
              ru: "bad-tempered — о человеке, который быстро злится, а не о том, кто зол прямо сейчас.",
              uz: "bad-tempered — tez jahli chiqadigan odam haqida, hozir jahli chiqib turgan odam haqida emas.",
            },
          },
          { en: "He's a sensitive boy, so please be careful what you say.", tr: { ru: "Он чувствительный мальчик, поэтому следи за словами.", uz: "U ta’sirchan bola, shuning uchun gapingga ehtiyot bo‘l." }, hl: "sensitive" },
          {
            en: "Taking the train instead of driving was a sensible decision.", tr: { ru: "Поехать поездом, а не за рулём, было разумным решением.", uz: "Mashina haydash o‘rniga poyezdda borish oqilona qaror bo‘ldi." }, hl: "sensible decision",
            note: {
              en: "sensible = wise and practical. It has nothing to do with feelings.",
              ru: "sensible — разумный, практичный. К чувствам отношения не имеет.",
              uz: "sensible — oqilona, amaliy. Hissiyotga aloqasi yo‘q.",
            },
          },
          { en: "Everyone was very sympathetic when my grandfather died.", tr: { ru: "Все очень сочувствовали, когда умер мой дедушка.", uz: "Bobom vafot etganda hamma juda hamdard bo‘ldi." }, hl: "sympathetic" },
          { en: "The teacher said our class's behaviour was much better this term.", tr: { ru: "Учитель сказал, что поведение нашего класса в этой четверти стало гораздо лучше.", uz: "O‘qituvchi bu chorakda sinfimizning xulqi ancha yaxshilanganini aytdi." }, hl: "behaviour was" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "reliable", ipa: "/rɪˈlaɪ.ə.bəl/", pos: "adjective",
            def: { en: "somebody you can depend on; they always do what they promise", ru: "тот, на кого можно положиться; всегда делает обещанное; надёжный", uz: "suyanish mumkin bo‘lgan; va’dasini doim bajaradigan; ishonchli" },
            tr: { ru: "надёжный", uz: "ishonchli" },
            ex: "We need a reliable person to keep the keys.", exTr: { ru: "Нам нужен надёжный человек, чтобы хранить ключи.", uz: "Kalitlarni saqlash uchun ishonchli odam kerak." },
          },
          {
            w: "considerate", ipa: "/kənˈsɪd.ər.ət/", pos: "adjective",
            def: { en: "thinking about other people's feelings and needs", ru: "думающий о чувствах и нуждах других; внимательный", uz: "boshqalarning hissiyoti va ehtiyojini o‘ylaydigan; e’tiborli" },
            tr: { ru: "внимательный", uz: "e’tiborli" },
            ex: "Our neighbours are considerate and never play loud music at night.", exTr: { ru: "Наши соседи внимательны и никогда не включают громкую музыку ночью.", uz: "Qo‘shnilarimiz e’tiborli, kechasi hech qachon baland musiqa qo‘yishmaydi." },
          },
          {
            w: "stubborn", ipa: "/ˈstʌb.ən/", pos: "adjective",
            def: { en: "never changing your mind, even when you are wrong", ru: "не меняющий своего мнения, даже когда неправ; упрямый", uz: "xato bo‘lsa ham fikrini o‘zgartirmaydigan; qaysar" },
            tr: { ru: "упрямый", uz: "qaysar" },
            ex: "He is too stubborn to ask for help.", exTr: { ru: "Он слишком упрям, чтобы попросить помощи.", uz: "U yordam so‘rashga juda qaysar." },
          },
          {
            w: "easy-going", ipa: "/ˌiː.ziˈɡəʊ.ɪŋ/", pos: "adjective",
            def: { en: "relaxed; not easily worried or made angry", ru: "спокойный, расслабленный, которого трудно вывести из себя", uz: "bosiq, osonlikcha xavotirga tushmaydigan yoki jahli chiqmaydigan" },
            tr: { ru: "спокойный", uz: "bosiq" },
            ex: "My uncle is so easy-going that nothing ever worries him.", exTr: { ru: "Мой дядя настолько спокойный, что его ничто не беспокоит.", uz: "Tog‘am shunchalik bosiqki, uni hech narsa xavotirga solmaydi." },
          },
          {
            w: "sensitive", ipa: "/ˈsen.sɪ.tɪv/", pos: "adjective",
            def: { en: "easily hurt or upset; feeling things strongly", ru: "легко обижающийся, остро чувствующий; чувствительный", uz: "tez xafa bo‘ladigan, narsalarni kuchli his qiladigan; ta’sirchan" },
            tr: { ru: "чувствительный", uz: "ta’sirchan" },
            ex: "Don't joke about his height — he's sensitive about it.", exTr: { ru: "Не шути про его рост — он к этому чувствителен.", uz: "Bo‘yi haqida hazil qilma — u bunga ta’sirchan." },
          },
          {
            w: "sensible", ipa: "/ˈsen.sɪ.bəl/", pos: "adjective",
            def: { en: "wise and practical; showing good judgement", ru: "разумный, практичный, со здравым смыслом", uz: "oqilona, amaliy, sog‘lom fikrli" },
            tr: { ru: "разумный", uz: "oqilona" },
            ex: "Wearing boots in this snow was a sensible choice.", exTr: { ru: "Надеть ботинки в такой снег было разумным решением.", uz: "Bunday qorda etik kiyish oqilona tanlov bo‘ldi." },
          },
          {
            w: "sympathetic", ipa: "/ˌsɪm.pəˈθet.ɪk/", pos: "adjective",
            def: { en: "showing that you understand and feel sorry for somebody's problem (NOT “nice”)", ru: "сочувствующий, понимающий чужую беду (а НЕ «симпатичный»)", uz: "birovning muammosini tushunib, achinadigan; hamdard («yoqimli» EMAS)" },
            tr: { ru: "сочувствующий", uz: "hamdard" },
            ex: "My boss was sympathetic when I explained the problem.", exTr: { ru: "Начальник отнёсся с пониманием, когда я объяснил проблему.", uz: "Muammoni tushuntirganimda rahbarim hamdard bo‘ldi." },
          },
          {
            w: "self-confident", ipa: "/ˌself ˈkɒn.fɪ.dənt/", pos: "adjective",
            def: { en: "sure about your own abilities", ru: "уверенный в своих силах", uz: "o‘z kuchiga ishonadigan" },
            tr: { ru: "уверенный в себе", uz: "o‘ziga ishongan" },
            ex: "She is self-confident enough to speak in front of five hundred people.", exTr: { ru: "Она достаточно уверена в себе, чтобы выступать перед пятьюстами людьми.", uz: "U besh yuz kishi oldida gapirishga yetarlicha o‘ziga ishonadi." },
          },
          {
            w: "arrogant", ipa: "/ˈær.ə.ɡənt/", pos: "adjective",
            def: { en: "thinking you are better or more important than other people", ru: "считающий себя лучше и важнее других; высокомерный", uz: "o‘zini boshqalardan ustun deb biladigan; manman" },
            tr: { ru: "высокомерный", uz: "manman" },
            ex: "Nobody likes him because he is arrogant about his money.", exTr: { ru: "Его никто не любит, потому что он высокомерен из-за своих денег.", uz: "Uni hech kim yoqtirmaydi, chunki u pulidan manmanlik qiladi." },
          },
          {
            w: "modest", ipa: "/ˈmɒd.ɪst/", pos: "adjective",
            def: { en: "not talking proudly about what you have done well", ru: "не хвастающийся своими успехами; скромный", uz: "yutuqlari bilan maqtanmaydigan; kamtar" },
            tr: { ru: "скромный", uz: "kamtar" },
            ex: "He is modest about his work, but everybody knows how good it is.", exTr: { ru: "Он скромен в отношении своей работы, но все знают, насколько она хороша.", uz: "U ishi haqida kamtar, lekin uning qanchalik yaxshiligini hamma biladi." },
          },
          {
            w: "bad-tempered", ipa: "/ˌbæd ˈtem.pəd/", pos: "adjective",
            def: { en: "getting angry very easily and often", ru: "легко и часто злящийся; вспыльчивый", uz: "tez-tez va osongina jahli chiqadigan" },
            tr: { ru: "вспыльчивый", uz: "jahldor" },
            ex: "He gets bad-tempered when he is hungry.", exTr: { ru: "Он становится вспыльчивым, когда голоден.", uz: "U och qolganda jahldor bo‘lib qoladi." },
          },
          {
            w: "loyal", ipa: "/ˈlɔɪ.əl/", pos: "adjective",
            def: { en: "always supporting your friends, family or team", ru: "всегда поддерживающий друзей, семью или команду; верный", uz: "do‘stlari, oilasi yoki jamoasini doim qo‘llaydigan; sodiq" },
            tr: { ru: "верный", uz: "sodiq" },
            ex: "She stayed loyal to her friend when everybody else left.", exTr: { ru: "Она осталась верна подруге, когда все остальные ушли.", uz: "Hamma ketganda ham u do‘stiga sodiq qoldi." },
          },
          {
            w: "open-minded", ipa: "/ˌəʊ.pənˈmaɪn.dɪd/", pos: "adjective",
            def: { en: "ready to listen to new ideas and different opinions", ru: "готовый слушать новые идеи и другие мнения", uz: "yangi g‘oyalar va boshqa fikrlarni tinglashga tayyor" },
            tr: { ru: "непредвзятый", uz: "keng fikrli" },
            ex: "Good teachers are open-minded about new methods.", exTr: { ru: "Хорошие учителя непредвзято относятся к новым методам.", uz: "Yaxshi o‘qituvchilar yangi usullarga keng fikr bilan qaraydi." },
          },
          {
            w: "behaviour", ipa: "/bɪˈheɪ.vjər/", pos: "noun (uncountable)",
            def: { en: "the way a person acts; the verb is behave", ru: "то, как человек себя ведёт; глагол — behave", uz: "odamning o‘zini tutishi; fe’li — behave" },
            tr: { ru: "поведение", uz: "xulq" },
            ex: "His behaviour at the party surprised everyone.", exTr: { ru: "Его поведение на вечеринке всех удивило.", uz: "Uning ziyofatdagi xulqi hammani hayratda qoldirdi." },
          },
        ],
      },
      {
        t: "reading", title: "Two brothers, two characters",
        text: "Everyone in our street knows the Yusupov brothers, and everyone says the same thing: how can two boys from one family be so different?\n\nSardor, the older one, is the reliable brother. If he promises to be at the station at seven, he is there at ten to seven with the tickets in his hand. He is quiet and modest; last year he won a national mathematics competition and did not tell anybody for a week. He is also rather sensitive, so his friends are careful with their jokes. The only problem is that he is unbelievably stubborn. When he has decided something, no argument in the world will change his mind.\n\nJasur, the younger one, is completely different. He is the most easy-going person I have ever met: he arrives late, he laughs about it, and somehow nobody can stay angry with him. He is self-confident without being arrogant, and he is open-minded about everything from food to music. On the other hand, he can be bad-tempered in the morning, and he is not always considerate — he borrows things and forgets to give them back.\n\nTheir mother says she stopped worrying about their behaviour years ago. “Sardor will never change his mind,” she laughs, “and Jasur will never change his habits. But they are both loyal, and when one of them is in trouble, the other one is on the bus in ten minutes.”",
        note: {
          en: "Notice how the writer softens negative adjectives: rather sensitive, he can be bad-tempered, not always considerate.",
          ru: "Обратите внимание, как автор смягчает отрицательные прилагательные: rather sensitive, he can be bad-tempered, not always considerate.",
          uz: "Muallif salbiy sifatlarni qanday yumshatishiga e’tibor bering: rather sensitive, he can be bad-tempered, not always considerate.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "My neighbour is very sympathetic — she always smiles and says hello.", right: "My neighbour is very friendly — she always smiles and says hello.",
            why: {
              en: "sympathetic means “feeling sorry for somebody”, not “nice”. For a pleasant person say friendly, kind or lovely.",
              ru: "sympathetic значит «сочувствующий», а не «симпатичный». О приятном человеке говорят friendly, kind, lovely.",
              uz: "sympathetic «hamdard» degani, «yoqimli» emas. Yoqimli odam haqida friendly, kind, lovely deyiladi.",
            },
          },
          {
            wrong: "She is a very sensible girl: she cries at every film.", right: "She is a very sensitive girl: she cries at every film.",
            why: {
              en: "Crying easily is sensitive. sensible means wise and practical.",
              ru: "Легко плакать — это sensitive. sensible значит «разумный».",
              uz: "Tez yig‘lash — sensitive. sensible esa «oqilona» degani.",
            },
          },
          {
            wrong: "The teacher complained about their behaviours.", right: "The teacher complained about their behaviour.",
            why: {
              en: "behaviour is uncountable in standard English: no plural -s and no a behaviour.",
              ru: "behaviour в стандартном английском неисчисляемое: без -s и без a behaviour.",
              uz: "behaviour standart ingliz tilida sanalmaydi: -s qo‘shilmaydi va a behaviour bo‘lmaydi.",
            },
          },
          {
            wrong: "My little cousin behaves bad in shops.", right: "My little cousin behaves badly in shops.",
            why: {
              en: "behave is a verb, so it needs an adverb: behave badly, behave well.",
              ru: "behave — глагол, поэтому нужно наречие: behave badly, behave well.",
              uz: "behave — fe’l, shuning uchun ravish kerak: behave badly, behave well.",
            },
          },
          {
            wrong: "What does your sister like? — She is quiet and loyal.", right: "What is your sister like? — She is quiet and loyal.",
            why: {
              en: "What is she like? asks about character. What does she like? asks about her favourite things.",
              ru: "What is she like? — о характере. What does she like? — о том, что она любит.",
              uz: "What is she like? — fe’l-atvor haqida. What does she like? — u nimani yoqtirishi haqida.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-behaviour-words-e1", kind: "mc", instr: CHOOSE,
          prompt: "Your friend always arrives on time and never forgets a promise. He is…",
          options: ["reliable", "modest", "sensitive", "arrogant"], answer: 0,
          wrong: { 1: { en: "modest is about not boasting, not about keeping promises.", ru: "modest — о том, что человек не хвастается, а не о выполнении обещаний.", uz: "modest — maqtanmaslik haqida, va’dani bajarish haqida emas." } },
          hint: { en: "You can depend on him.", ru: "На него можно положиться.", uz: "Unga suyanish mumkin." },
          why: { en: "reliable = you can always depend on this person.", ru: "reliable — надёжный, на него всегда можно положиться.", uz: "reliable — doim suyanish mumkin bo‘lgan odam." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-behaviour-words-e2", kind: "mc", instr: CHOOSE,
          prompt: "Choose the correct word: Taking an umbrella was a very ___ idea.",
          options: ["sensible", "sensitive", "sympathetic", "modest"], answer: 0,
          wrong: { 1: { en: "sensitive is about feelings, not about wise decisions.", ru: "sensitive — о чувствах, а не о разумных решениях.", uz: "sensitive — hissiyot haqida, oqilona qaror haqida emas." } },
          hint: { en: "wise and practical", ru: "разумный и практичный", uz: "oqilona va amaliy" },
          why: { en: "A sensible idea is a wise, practical one.", ru: "A sensible idea — разумная, практичная идея.", uz: "A sensible idea — oqilona, amaliy g‘oya." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-behaviour-words-e3", kind: "mc", instr: CHOOSE,
          prompt: "You want to say that your new colleague is a pleasant, friendly person. Which word must you NOT use?",
          options: ["sympathetic", "friendly", "kind", "lovely"], answer: 0,
          hint: { en: "One of these means “feeling sorry for you”.", ru: "Одно из этих слов значит «сочувствующий».", uz: "Bulardan biri «hamdard» degani." },
          why: { en: "sympathetic = understanding somebody's problem. It is not a word for “nice”.", ru: "sympathetic — понимающий чужую проблему, а не «приятный».", uz: "sympathetic — birovning muammosini tushunadigan, «yoqimli» emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-behaviour-words-e4", kind: "mc", instr: READ_Q,
          prompt: "According to the text, what is the main problem with Sardor?",
          options: ["He never changes his mind.", "He is often late.", "He boasts about his medals.", "He borrows things and forgets them."], answer: 0,
          wrong: { 3: { en: "That is Jasur, the younger brother.", ru: "Это Джасур, младший брат.", uz: "Bu Jasur, kichik ukasi." } },
          hint: { en: "Look for the word unbelievably.", ru: "Найдите слово unbelievably.", uz: "unbelievably so‘zini toping." },
          why: { en: "The text says he is unbelievably stubborn and no argument will change his mind.", ru: "В тексте сказано, что он невероятно упрям и никакие доводы не изменят его мнения.", uz: "Matnda u nihoyatda qaysar va hech qanday dalil fikrini o‘zgartirmasligi aytilgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-behaviour-words-e5", kind: "mc", instr: READ_Q,
          prompt: "Which sentence about Jasur is true?",
          options: ["He is confident but not arrogant.", "He is quiet and modest.", "He is never bad-tempered.", "He always gives things back."], answer: 0,
          wrong: { 1: { en: "Quiet and modest describes Sardor.", ru: "Тихий и скромный — это про Сардора.", uz: "Kamgap va kamtar — bu Sardor haqida." } },
          hint: { en: "Find the sentence with without being.", ru: "Найдите предложение со словами without being.", uz: "without being so‘zlari bor gapni toping." },
          why: { en: "The text says: He is self-confident without being arrogant.", ru: "В тексте: He is self-confident without being arrogant.", uz: "Matnda: He is self-confident without being arrogant." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-behaviour-words-e6", kind: "fill", instr: ONE_WORD,
          prompt: "My uncle never shouts and nothing worries him. He is very easy-___.",
          answer: ["going"],
          tr: { ru: "Мой дядя никогда не кричит, и его ничто не беспокоит. Он очень спокойный.", uz: "Tog‘am hech qachon baqirmaydi va uni hech narsa xavotirga solmaydi. U juda bosiq." },
          hint: { en: "easy-___ (one word after the hyphen)", ru: "easy-___ (одно слово после дефиса)", uz: "easy-___ (defisdan keyin bitta so‘z)" },
          why: { en: "easy-going = relaxed, hard to worry or annoy.", ru: "easy-going — спокойный, которого трудно встревожить или разозлить.", uz: "easy-going — bosiq, xavotirga solish yoki jahlini chiqarish qiyin." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-behaviour-words-e7", kind: "fill", instr: WORDS,
          prompt: "A: ___ your new boss like? B: Quite strict, but fair.",
          answer: ["What is", "What's", "Whats"],
          tr: { ru: "A: Какой твой новый начальник? B: Довольно строгий, но справедливый.", uz: "A: Yangi rahbaring qanday odam? B: Ancha qattiqqo‘l, lekin adolatli." },
          hint: { en: "Asking about character, not about hobbies.", ru: "Спрашиваем о характере, а не об увлечениях.", uz: "Fe’l-atvor haqida so‘ralyapti, qiziqish haqida emas." },
          why: { en: "What is somebody like? asks about character.", ru: "What is somebody like? — вопрос о характере.", uz: "What is somebody like? — fe’l-atvor haqidagi savol." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-behaviour-words-e8", kind: "fill", instr: ONE_WORD,
          prompt: "The head teacher was not happy with the students' ___ on the bus.",
          answer: ["behaviour", "behavior"],
          tr: { ru: "Директор был недоволен поведением учеников в автобусе.", uz: "Direktor o‘quvchilarning avtobusdagi xulqidan norozi bo‘ldi." },
          hint: { en: "The noun from behave.", ru: "Существительное от behave.", uz: "behave dan yasalgan ot." },
          why: { en: "behaviour is the noun and it has no plural.", ru: "behaviour — существительное, множественного числа у него нет.", uz: "behaviour — ot va uning ko‘pligi yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-behaviour-words-e9", kind: "match", instr: MATCH_MEANING,
          pairs: [
            { en: "arrogant", m: { en: "thinks he is better than everybody", ru: "считает себя лучше всех", uz: "o‘zini hammadan ustun deb biladi" } },
            { en: "modest", m: { en: "never talks proudly about his success", ru: "никогда не хвастается успехами", uz: "yutuqlari bilan hech qachon maqtanmaydi" } },
            { en: "loyal", m: { en: "never leaves his friends", ru: "никогда не бросает друзей", uz: "do‘stlarini hech qachon tashlab ketmaydi" } },
            { en: "bad-tempered", m: { en: "gets angry very quickly", ru: "очень быстро злится", uz: "juda tez jahli chiqadi" } },
            { en: "open-minded", m: { en: "listens to new and different ideas", ru: "слушает новые и другие идеи", uz: "yangi va boshqacha fikrlarni tinglaydi" } },
          ],
          hint: { en: "Two of them are negative.", ru: "Два из них — отрицательные.", uz: "Ulardan ikkitasi salbiy." },
          why: { en: "arrogant and bad-tempered are negative; modest, loyal and open-minded are positive.", ru: "arrogant и bad-tempered — отрицательные; modest, loyal, open-minded — положительные.", uz: "arrogant va bad-tempered — salbiy; modest, loyal, open-minded — ijobiy." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-behaviour-words-e10", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "My sister is a bit stubborn.",
            "His behaviour was terrible.",
            "She behaves very badly in class.",
            "He is very sympathetic: he always tells funny jokes.",
            "The children's behaviours have improved.",
          ],
          answer: [0, 1, 2],
          hint: { en: "Check sympathetic and the plural of behaviour.", ru: "Проверьте sympathetic и множественное число behaviour.", uz: "sympathetic va behaviour ning ko‘pligini tekshiring." },
          why: { en: "sympathetic does not mean funny or nice, and behaviour has no plural.", ru: "sympathetic не значит «весёлый» или «приятный», а у behaviour нет множественного числа.", uz: "sympathetic «kulgili» yoki «yoqimli» degani emas, behaviour ning esa ko‘pligi yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-behaviour-words-e11", kind: "order", instr: ORDER,
          words: ["My", "brother", "is", "the", "most", "stubborn", "person", "I", "know."],
          tr: { ru: "Мой брат — самый упрямый человек, которого я знаю.", uz: "Akam men biladigan eng qaysar odam." },
          hint: { en: "the most + adjective + person + I know", ru: "the most + прилагательное + person + I know", uz: "the most + sifat + person + I know" },
          why: { en: "Long adjectives form the superlative with the most.", ru: "Длинные прилагательные образуют превосходную степень через the most.", uz: "Uzun sifatlar orttirma darajani the most bilan yasaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-behaviour-words-e12", kind: "order", instr: ORDER_Q,
          words: ["What", "is", "your", "new", "flatmate", "like?"],
          tr: { ru: "Какой твой новый сосед по квартире?", uz: "Yangi xonadoshing qanday odam?" },
          hint: { en: "The question about character ends with like.", ru: "Вопрос о характере заканчивается на like.", uz: "Fe’l-atvor haqidagi savol like bilan tugaydi." },
          why: { en: "What + be + person + like? asks about character.", ru: "What + be + человек + like? — вопрос о характере.", uz: "What + be + odam + like? — fe’l-atvor haqidagi savol." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-behaviour-words-e13", kind: "fix", instr: FIX,
          sentence: "She is a very sensible person: sad films always make her cry.", at: 4, answer: ["sensitive"],
          hint: { en: "Crying easily = ?", ru: "Легко плачет = ?", uz: "Tez yig‘laydi = ?" },
          why: { en: "sensitive describes strong feelings; sensible describes wise decisions.", ru: "sensitive — о сильных чувствах; sensible — о разумных решениях.", uz: "sensitive — kuchli hissiyot haqida; sensible — oqilona qaror haqida." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-behaviour-words-e14", kind: "fix", instr: FIX,
          sentence: "My little cousin behaves bad in shops.", at: 4, answer: ["badly"],
          hint: { en: "behave + adverb", ru: "behave + наречие", uz: "behave + ravish" },
          why: { en: "behave is a verb, so the adverb badly is needed.", ru: "behave — глагол, поэтому нужно наречие badly.", uz: "behave — fe’l, shuning uchun badly ravishi kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-behaviour-words-e15", kind: "fix", instr: FIX,
          sentence: "Our neighbours are very sympathetic and often invite us for tea.", at: 4, answer: ["friendly", "kind", "nice", "hospitable"],
          hint: { en: "They are pleasant people, not people who feel sorry for us.", ru: "Они приятные люди, а не те, кто нам сочувствует.", uz: "Ular yoqimli odamlar, bizga achinadiganlar emas." },
          why: { en: "For “nice people” use friendly, kind or nice. sympathetic = feeling sorry for somebody.", ru: "Для «приятных людей» подходят friendly, kind, nice. sympathetic — сочувствующий.", uz: "«Yoqimli odamlar» uchun friendly, kind, nice mos. sympathetic — hamdard." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-behaviour-words-e16", kind: "dict", instr: DICT,
          say: "He is self-confident but never arrogant.",
          answer: ["He is self-confident but never arrogant.", "He is self-confident but never arrogant", "He's self-confident but never arrogant."],
          hint: { en: "Two long adjectives, one with a hyphen.", ru: "Два длинных прилагательных, одно с дефисом.", uz: "Ikkita uzun sifat, biri defis bilan." },
          why: { en: "self-confident is written with a hyphen, and arrogant has a double r: a-r-r-o-g-a-n-t.", ru: "self-confident пишется через дефис, а в arrogant двойная r: a-r-r-o-g-a-n-t.", uz: "self-confident defis bilan yoziladi, arrogant da esa qo‘sh r bor: a-r-r-o-g-a-n-t." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Read the dialogue aloud, taking part B. Then change the adjectives and talk about somebody you really know.",
          ru: "Прочитайте диалог вслух за роль B. Затем замените прилагательные и расскажите о человеке, которого действительно знаете.",
          uz: "Dialogni B rolida ovoz chiqarib o‘qing. So‘ng sifatlarni almashtirib, o‘zingiz tanigan odam haqida gapiring.",
        },
        lines: [
          { who: "A", voice: "f", text: "What's your new flatmate like?", tr: { ru: "Какой твой новый сосед по квартире?", uz: "Yangi xonadoshing qanday odam?" } },
          { who: "B", voice: "m", text: "Really easy-going. Nothing worries him.", tr: { ru: "Очень спокойный. Его ничто не тревожит.", uz: "Juda bosiq. Uni hech narsa xavotirga solmaydi." } },
          { who: "A", voice: "f", text: "Is he reliable, though? Does he pay the rent on time?", tr: { ru: "А он надёжный? Платит за квартиру вовремя?", uz: "Ishonchlimi o‘zi? Ijara haqini o‘z vaqtida to‘laydimi?" } },
          { who: "B", voice: "m", text: "Always. He can be a bit bad-tempered in the morning, but he's very considerate the rest of the day.", tr: { ru: "Всегда. По утрам он бывает немного вспыльчивым, но весь остальной день очень внимателен.", uz: "Doim. Ertalab biroz jahldor bo‘lishi mumkin, lekin kunning qolgan qismida juda e’tiborli." } },
          { who: "A", voice: "f", text: "That sounds better than my last flatmate!", tr: { ru: "Звучит лучше, чем мой прошлый сосед!", uz: "Bu oldingi xonadoshimdan yaxshiroq eshitilyapti!" } },
        ],
      },
      {
        t: "write", min: 110,
        prompt: {
          en: "Describe two people in your family who have very different characters (110–150 words), like the brothers in the text. Use at least six adjectives from this lesson, soften the negative ones (a bit, rather, can be), and finish with one thing they have in common.",
          ru: "Опишите двух членов вашей семьи с очень разными характерами (110–150 слов), как братьев из текста. Используйте минимум шесть прилагательных из урока, смягчайте отрицательные (a bit, rather, can be) и закончите тем, что у них общего.",
          uz: "Oilangizdagi fe’l-atvori juda boshqacha ikki odamni tasvirlang (110–150 so‘z), matndagi aka-ukalar kabi. Darsdagi kamida oltita sifatni ishlating, salbiylarini yumshating (a bit, rather, can be) va ularning bitta umumiy jihati bilan yakunlang.",
        },
        tips: [
          { en: "Give each person a short paragraph, then compare them in the last two sentences.", ru: "Дайте каждому человеку по короткому абзацу, а в последних двух предложениях сравните их.", uz: "Har bir odamga qisqa xatboshi ajrating, oxirgi ikki gapda ularni solishtiring." },
          { en: "Show, don't only tell: He is reliable — if he says seven, he is there at seven.", ru: "Не просто называйте качество, а показывайте: He is reliable — if he says seven, he is there at seven.", uz: "Faqat aytib qo‘ymang, ko‘rsating: He is reliable — if he says seven, he is there at seven." },
          { en: "Check: behaviour (no -s), behaves badly (adverb), sensitive ≠ sensible.", ru: "Проверьте: behaviour (без -s), behaves badly (наречие), sensitive ≠ sensible.", uz: "Tekshiring: behaviour (-s siz), behaves badly (ravish), sensitive ≠ sensible." },
        ],
        model: "My mother and my aunt Nilufar are sisters, but their characters are completely different.\n\nMy mother is the quiet one. She is extremely reliable: if she promises to collect you from the station, she is already waiting when the train arrives. She is modest about everything she does, and she is rather sensitive, so we are careful about jokes at home. Her only weakness is that she can be a bit stubborn — once she has decided something, the discussion is over.\n\nAunt Nilufar is louder and much more easy-going. She is late for every family dinner and laughs about it. She is open-minded about new ideas and self-confident in front of strangers, although she can be bad-tempered when she is tired.\n\nWhat they have in common is that both of them are completely loyal, and neither of them has ever let me down.",
        modelTr: {
          ru: "Моя мама и моя тётя Нилуфар — сёстры, но характеры у них совершенно разные. Мама — тихая. Она крайне надёжна: если обещала встретить тебя на вокзале, она уже ждёт, когда приходит поезд. Она скромна во всём, что делает, и довольно чувствительна, поэтому дома мы осторожны с шутками. Единственный её недостаток — иногда она бывает упрямой: если что-то решила, разговор окончен. Тётя Нилуфар громче и гораздо спокойнее относится к жизни. Она опаздывает на каждый семейный ужин и смеётся над этим. Она открыта новым идеям и уверена в себе среди незнакомых людей, хотя может быть вспыльчивой, когда устала. Общее у них то, что обе абсолютно верны и ни одна из них никогда меня не подводила.",
          uz: "Onam bilan Nilufar xolam opa-singil, lekin fe’l-atvorlari butunlay boshqacha. Onam — kamgapi. U nihoyatda ishonchli: vokzaldan kutib olishga va’da bersa, poyezd kelganda allaqachon kutib turgan bo‘ladi. U qilgan ishlari haqida kamtar va ancha ta’sirchan, shuning uchun uyda hazilga ehtiyot bo‘lamiz. Yagona kamchiligi — u biroz qaysar bo‘lishi mumkin: bir narsani hal qildimi, muhokama tugadi. Nilufar xolam ovozi balandroq va ancha bosiqroq. U har bir oilaviy kechki ovqatga kechikadi va bunga o‘zi kuladi. U yangi g‘oyalarga keng fikrli va notanish odamlar oldida o‘ziga ishonadi, garchi charchaganda jahldor bo‘lsa ham. Ularning umumiy jihati shuki, ikkalasi ham mutlaqo sodiq va hech biri meni hech qachon tashlab ketmagan.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-behaviour-words-q1", kind: "mc", instr: BEST,
        prompt: "Wearing a helmet on a bike is a ___ thing to do.",
        options: ["sensible", "sensitive", "sympathetic", "modest"], answer: 0,
        wrong: { 1: { en: "sensitive is about feelings.", ru: "sensitive — о чувствах.", uz: "sensitive — hissiyot haqida." } },
        hint: { en: "It is a wise, practical choice.", ru: "Это разумный, практичный выбор.", uz: "Bu oqilona, amaliy tanlov." },
        why: { en: "sensible = wise and practical.", ru: "sensible — разумный и практичный.", uz: "sensible — oqilona va amaliy." },
      },
      {
        id: "b1-behaviour-words-q2", kind: "fill", instr: ONE_WORD,
        prompt: "He won the prize but said nothing about it — he's very ___.",
        answer: ["modest"],
        tr: { ru: "Он выиграл приз, но ничего об этом не сказал — он очень скромный.", uz: "U sovrin yutdi, lekin bu haqda hech narsa demadi — u juda kamtar." },
        hint: { en: "The opposite of arrogant.", ru: "Противоположность arrogant.", uz: "arrogant ning teskarisi." },
        why: { en: "A modest person does not talk proudly about success.", ru: "Скромный человек не хвастается успехами.", uz: "Kamtar odam yutuqlari bilan maqtanmaydi." },
      },
      {
        id: "b1-behaviour-words-q3", kind: "fix", instr: FIX,
        sentence: "The teacher wrote about their bad behaviours in the report.", at: 6, answer: ["behaviour", "behavior"],
        hint: { en: "Is behaviour countable?", ru: "behaviour — исчисляемое?", uz: "behaviour sanaladimi?" },
        why: { en: "behaviour is uncountable, so there is no plural -s.", ru: "behaviour неисчисляемое, поэтому -s не нужно.", uz: "behaviour sanalmaydi, shuning uchun -s qo‘yilmaydi." },
      },
      {
        id: "b1-behaviour-words-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which question asks about somebody's character?",
        options: ["What is your teacher like?", "What does your teacher like?", "How is your teacher?", "What does your teacher look like?"], answer: 0,
        wrong: { 3: { en: "This asks about appearance: hair, height, clothes.", ru: "Это вопрос о внешности: волосы, рост, одежда.", uz: "Bu tashqi ko‘rinish haqida: soch, bo‘y, kiyim." },
        },
        hint: { en: "be + person + like", ru: "be + человек + like", uz: "be + odam + like" },
        why: { en: "What is somebody like? = describe their character.", ru: "What is somebody like? — опишите характер.", uz: "What is somebody like? — fe’l-atvorni tasvirlang." },
      },
      {
        id: "b1-behaviour-words-q5", kind: "mc", instr: CHOOSE,
        prompt: "“She listens to opinions she disagrees with.” She is…",
        options: ["open-minded", "stubborn", "arrogant", "bad-tempered"], answer: 0,
        wrong: { 1: { en: "A stubborn person never changes their mind.", ru: "Упрямый человек никогда не меняет мнения.", uz: "Qaysar odam fikrini hech qachon o‘zgartirmaydi." } },
        hint: { en: "Ready for new ideas.", ru: "Готов к новым идеям.", uz: "Yangi g‘oyalarga tayyor." },
        why: { en: "open-minded = ready to listen to new and different ideas.", ru: "open-minded — готовый слушать новые и другие идеи.", uz: "open-minded — yangi va boshqacha fikrlarni tinglashga tayyor." },
      },
    ],
  },
  {
    id: "b1-phrasal2", level: "b1", unit: "b1-u17", title: "Phrasal verbs: separable or not?",
    mins: 20, skills: ["grammar", "vocabulary", "speaking"],
    goal: {
      en: "You will be able to put the object of a phrasal verb in the right place: turn on the radio or turn the radio on, but always turn it on; never separate look after her or get on with him; and handle three-part verbs like look forward to, put up with and run out of.",
      ru: "Вы научитесь ставить дополнение фразового глагола на правильное место: turn on the radio или turn the radio on, но всегда turn it on; не разрывать look after her и get on with him; и справляться с трёхчастными глаголами look forward to, put up with, run out of.",
      uz: "Siz frazeologik fe’l to‘ldiruvchisini to‘g‘ri joyga qo‘yishni o‘rganasiz: turn on the radio yoki turn the radio on, lekin doim turn it on; look after her va get on with him ni ajratmaslikni; hamda look forward to, put up with, run out of kabi uch qismli fe’llar bilan ishlashni.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Separable phrasal verbs: two places for the object", ru: "Разделяемые фразовые глаголы: два места для дополнения", uz: "Ajraladigan frazeologik fe’llar: to‘ldiruvchi uchun ikki joy" },
        body: {
          en: "Many phrasal verbs are made of a verb plus a small word called a particle (on, off, up, down, away, out, in). With a separable verb you have a choice: turn on the radio or turn the radio on — both are correct. But as soon as the object is a pronoun (it, them, him, her, me, us, you), the choice disappears: the pronoun must stand between the verb and the particle. Turn it on. Throw them away. Pick me up. «Turn on it» is impossible, and it is one of the most common mistakes at B1. One more rule: if the object is very long, keep it at the end — Turn off all the lights in the kitchen and the hall, not «Turn all the lights in the kitchen and the hall off».",
          ru: "Многие фразовые глаголы состоят из глагола и маленького слова — частицы (on, off, up, down, away, out, in). У разделяемых глаголов есть выбор: turn on the radio или turn the radio on — верно и так, и так. Но как только дополнение — местоимение (it, them, him, her, me, us, you), выбора нет: местоимение обязано стоять между глаголом и частицей. Turn it on. Throw them away. Pick me up. «Turn on it» невозможно — это одна из самых частых ошибок на уровне B1. Ещё правило: если дополнение очень длинное, оставляйте его в конце — Turn off all the lights in the kitchen and the hall, а не «Turn all the lights in the kitchen and the hall off».",
          uz: "Ko‘p frazeologik fe’llar fe’l va kichik so‘z — zarracha (on, off, up, down, away, out, in) dan iborat. Ajraladigan fe’llarda tanlov bor: turn on the radio yoki turn the radio on — ikkalasi ham to‘g‘ri. Lekin to‘ldiruvchi olmosh bo‘lsa (it, them, him, her, me, us, you), tanlov yo‘qoladi: olmosh fe’l bilan zarracha orasida turishi shart. Turn it on. Throw them away. Pick me up. «Turn on it» mumkin emas — bu B1 darajasidagi eng ko‘p uchraydigan xatolardan biri. Yana bir qoida: to‘ldiruvchi juda uzun bo‘lsa, uni oxirida qoldiring — Turn off all the lights in the kitchen and the hall, «Turn all the lights in the kitchen and the hall off» emas.",
        },
        rules: [
          {
            en: "Noun object → two positions: switch off the light = switch the light off.",
            ru: "Дополнение-существительное → два варианта: switch off the light = switch the light off.",
            uz: "Ot to‘ldiruvchi → ikki variant: switch off the light = switch the light off.",
          },
          {
            en: "Pronoun object → ONE position, in the middle: switch it off. NEVER «switch off it».",
            ru: "Дополнение-местоимение → ОДИН вариант, в середине: switch it off. НИКОГДА «switch off it».",
            uz: "Olmosh to‘ldiruvchi → BITTA variant, o‘rtada: switch it off. «switch off it» HECH QACHON.",
          },
          {
            en: "Common separable verbs: turn on/off, switch on/off, put on, take off, throw away, pick up, fill in, give up, work out, look up (a word), put off, turn down.",
            ru: "Частые разделяемые глаголы: turn on/off, switch on/off, put on, take off, throw away, pick up, fill in, give up, work out, look up (слово), put off, turn down.",
            uz: "Ko‘p uchraydigan ajraladigan fe’llar: turn on/off, switch on/off, put on, take off, throw away, pick up, fill in, give up, work out, look up (so‘zni), put off, turn down.",
          },
        ],
        pattern: "turn on the radio = turn the radio on = turn it on · NOT turn on it",
      },
      {
        t: "explain",
        head: { en: "Inseparable verbs: never break them", ru: "Неразделяемые глаголы: их нельзя разрывать", uz: "Ajralmaydigan fe’llar: ularni buzib bo‘lmaydi" },
        body: {
          en: "Other phrasal verbs cannot be separated at all. Here the small word is really a preposition, and a preposition must stay next to its verb: look after the baby, look after her (never «look her after»). The same goes for get on with somebody, look for something, deal with a problem, take after your mother, come across an old photo. Even a pronoun goes after the whole verb: look after him, get on with them, deal with it. Three-part verbs behave the same way, because they end in a preposition too: look forward to, put up with, run out of, get on with, come up with, get rid of, catch up with. Everything — nouns and pronouns — comes after the last word: I can't put up with it. We've run out of them. And remember that the to in look forward to is a preposition, so a verb after it takes -ing: I'm looking forward to seeing you.",
          ru: "Другие фразовые глаголы разрывать нельзя вообще. Здесь маленькое слово — на самом деле предлог, а предлог должен стоять рядом со своим глаголом: look after the baby, look after her (но никогда «look her after»). То же с get on with somebody, look for something, deal with a problem, take after your mother, come across an old photo. Даже местоимение идёт после всего глагола: look after him, get on with them, deal with it. Трёхчастные глаголы ведут себя так же, ведь они тоже заканчиваются предлогом: look forward to, put up with, run out of, get on with, come up with, get rid of, catch up with. Всё — и существительные, и местоимения — идёт после последнего слова: I can't put up with it. We've run out of them. И помните: to в look forward to — предлог, поэтому глагол после него стоит в форме -ing: I'm looking forward to seeing you.",
          uz: "Boshqa frazeologik fe’llarni umuman ajratib bo‘lmaydi. Bu yerda kichik so‘z aslida predlog va predlog o‘z fe’li yonida turishi kerak: look after the baby, look after her («look her after» hech qachon). get on with somebody, look for something, deal with a problem, take after your mother, come across an old photo ham shunday. Hatto olmosh ham butun fe’ldan keyin keladi: look after him, get on with them, deal with it. Uch qismli fe’llar ham shunday, chunki ular ham predlog bilan tugaydi: look forward to, put up with, run out of, get on with, come up with, get rid of, catch up with. Hamma narsa — ot ham, olmosh ham — oxirgi so‘zdan keyin keladi: I can't put up with it. We've run out of them. Va esda tuting: look forward to dagi to — predlog, shuning uchun undan keyingi fe’l -ing shaklida bo‘ladi: I'm looking forward to seeing you.",
        },
        rules: [
          {
            en: "Inseparable: look after her · get on with him · deal with it · take after my father (object always at the end).",
            ru: "Неразделяемые: look after her · get on with him · deal with it · take after my father (дополнение всегда в конце).",
            uz: "Ajralmaydigan: look after her · get on with him · deal with it · take after my father (to‘ldiruvchi doim oxirida).",
          },
          {
            en: "Three-part verbs: look forward TO, put up WITH, run out OF, come up WITH, get rid OF, catch up WITH.",
            ru: "Трёхчастные: look forward TO, put up WITH, run out OF, come up WITH, get rid OF, catch up WITH.",
            uz: "Uch qismli: look forward TO, put up WITH, run out OF, come up WITH, get rid OF, catch up WITH.",
          },
          {
            en: "look forward to / be used to / get used to + verb-ing, because to is a preposition here.",
            ru: "look forward to / be used to / get used to + глагол-ing, потому что to здесь предлог.",
            uz: "look forward to / be used to / get used to + fe’l-ing, chunki bu yerda to — predlog.",
          },
        ],
        pattern: "look after her · put up with it · look forward to seeing you",
      },
      {
        t: "explain",
        head: { en: "How the dictionary tells you", ru: "Как это показывает словарь", uz: "Lug‘at buni qanday ko‘rsatadi" },
        body: {
          en: "You do not have to guess. Every good learner's dictionary shows the pattern next to the phrasal verb, using sb (somebody) and sth (something). If you see look sth up, the object can go in two places, so the verb is separable. If you see look after sb, the words never come apart. If you see put up with sth, you know it is a three-part verb and everything comes at the end. Some entries also say [T] for transitive (an object is necessary) and [I] for intransitive (no object, like The plane took off). Write new phrasal verbs in your notebook with a pronoun example, not just the dictionary form: turn it down, look after him, put up with it. That way your hand remembers the word order.",
          ru: "Гадать не нужно. Любой хороший учебный словарь показывает модель рядом с фразовым глаголом, используя sb (somebody — кто-то) и sth (something — что-то). Запись look sth up значит, что дополнение можно ставить в двух местах, то есть глагол разделяемый. Запись look after sb значит, что слова не разрываются. Запись put up with sth говорит, что это трёхчастный глагол и всё идёт в конец. Иногда рядом стоит [T] — переходный (дополнение обязательно) и [I] — непереходный (без дополнения, как The plane took off). Записывайте новые фразовые глаголы в тетрадь с примером с местоимением, а не только в словарной форме: turn it down, look after him, put up with it. Так рука запомнит порядок слов.",
          uz: "Taxmin qilish shart emas. Har bir yaxshi o‘quv lug‘ati frazeologik fe’l yonida qolipni sb (somebody — kimdir) va sth (something — nimadir) bilan ko‘rsatadi. look sth up yozuvi to‘ldiruvchini ikki joyga qo‘yish mumkinligini, ya’ni fe’l ajralishini bildiradi. look after sb yozuvi so‘zlar ajralmasligini anglatadi. put up with sth yozuvi esa bu uch qismli fe’l ekanini va hamma narsa oxirga kelishini aytadi. Ba’zi maqolalarda [T] — o‘timli (to‘ldiruvchi shart) va [I] — o‘timsiz (to‘ldiruvchisiz, masalan The plane took off) belgilari ham bo‘ladi. Yangi frazeologik fe’llarni daftaringizga faqat lug‘at shaklida emas, olmoshli misol bilan yozing: turn it down, look after him, put up with it. Shunda qo‘lingiz so‘z tartibini eslab qoladi.",
        },
        rules: [
          {
            en: "look sth up → separable · look after sb → inseparable · put up with sth → three-part",
            ru: "look sth up — разделяемый · look after sb — неразделяемый · put up with sth — трёхчастный",
            uz: "look sth up — ajraladigan · look after sb — ajralmaydigan · put up with sth — uch qismli",
          },
          {
            en: "[T] = needs an object · [I] = no object (The plane took off. She grew up in Bukhara.)",
            ru: "[T] — нужно дополнение · [I] — без дополнения (The plane took off. She grew up in Bukhara.)",
            uz: "[T] — to‘ldiruvchi kerak · [I] — to‘ldiruvchisiz (The plane took off. She grew up in Bukhara.)",
          },
          {
            en: "Learn each verb with a pronoun: turn it off, look after them, put up with it.",
            ru: "Учите каждый глагол с местоимением: turn it off, look after them, put up with it.",
            uz: "Har bir fe’lni olmosh bilan yodlang: turn it off, look after them, put up with it.",
          },
        ],
        pattern: "sth = something · sb = somebody · [T] = transitive · [I] = intransitive",
      },
      {
        t: "examples",
        items: [
          { en: "Could you turn the music down? I'm on the phone.", tr: { ru: "Можешь сделать музыку потише? Я разговариваю по телефону.", uz: "Musiqani pasaytira olasanmi? Men telefonda gaplashyapman." }, hl: "turn the music down" },
          {
            en: "It's too loud — please turn it down.", tr: { ru: "Слишком громко — сделай потише, пожалуйста.", uz: "Juda baland — iltimos, pasaytir." }, hl: "turn it down",
            note: {
              en: "With a pronoun there is only one possible order: turn it down, never «turn down it».",
              ru: "С местоимением возможен только один порядок: turn it down, никогда «turn down it».",
              uz: "Olmosh bilan faqat bitta tartib mumkin: turn it down, «turn down it» hech qachon.",
            },
          },
          { en: "I looked up three new words in my dictionary.", tr: { ru: "Я посмотрел в словаре три новых слова.", uz: "Lug‘atimdan uchta yangi so‘zni qaradim." }, hl: "looked up three new words" },
          { en: "Don't throw those boxes away — we need them for the move.", tr: { ru: "Не выбрасывай те коробки — они нужны нам для переезда.", uz: "U qutilarni tashlab yuborma — ko‘chish uchun kerak bo‘ladi." }, hl: "throw those boxes away" },
          {
            en: "Who is looking after your dog while you are in Moscow?", tr: { ru: "Кто присматривает за твоей собакой, пока ты в Москве?", uz: "Siz Moskvada ekaningizda itingizga kim qaraydi?" }, hl: "looking after your dog",
            note: {
              en: "look after cannot be separated: «looking your dog after» is wrong.",
              ru: "look after нельзя разрывать: «looking your dog after» — ошибка.",
              uz: "look after ni ajratib bo‘lmaydi: «looking your dog after» — xato.",
            },
          },
          { en: "She gets on with everybody in the office.", tr: { ru: "Она ладит со всеми в офисе.", uz: "U ofisdagi hamma bilan chiqishadi." }, hl: "gets on with everybody" },
          { en: "Dilnoza takes after her father: they are both very calm.", tr: { ru: "Дильноза пошла в отца: оба очень спокойные.", uz: "Dilnoza otasiga o‘xshagan: ikkalasi ham juda bosiq." }, hl: "takes after her father" },
          { en: "I can't put up with this noise any longer.", tr: { ru: "Я больше не могу терпеть этот шум.", uz: "Men bu shovqinga endi chiday olmayman." }, hl: "put up with this noise" },
          {
            en: "I'm really looking forward to meeting your parents.", tr: { ru: "Я очень жду встречи с твоими родителями.", uz: "Ota-onang bilan tanishishni juda intiqlik bilan kutyapman." }, hl: "looking forward to meeting",
            note: {
              en: "to here is a preposition, so the verb after it ends in -ing: to meeting, not «to meet».",
              ru: "to здесь — предлог, поэтому глагол после него с -ing: to meeting, а не «to meet».",
              uz: "Bu yerda to — predlog, shuning uchun undan keyingi fe’l -ing bilan: to meeting, «to meet» emas.",
            },
          },
          { en: "We've run out of sugar, so I'll buy some on the way home.", tr: { ru: "У нас кончился сахар, так что я куплю по дороге домой.", uz: "Shakarimiz tugab qolibdi, uyga ketayotib sotib olaman." }, hl: "run out of sugar" },
          { en: "Timur came up with a brilliant idea for the project.", tr: { ru: "Тимур придумал блестящую идею для проекта.", uz: "Temur loyiha uchun ajoyib g‘oya o‘ylab topdi." }, hl: "came up with" },
          { en: "Please fill in this form and give it back to me.", tr: { ru: "Пожалуйста, заполните эту форму и верните мне.", uz: "Iltimos, bu shaklni to‘ldiring va menga qaytaring." }, hl: "fill in this form" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "turn down", ipa: "/ˌtɜːn ˈdaʊn/", pos: "phrasal verb (separable)",
            def: { en: "to make a sound, heat or light weaker; also to say no to an offer", ru: "сделать звук, тепло или свет слабее; также отклонить предложение", uz: "ovoz, issiqlik yoki yorug‘likni pasaytirmoq; shuningdek, taklifni rad etmoq" },
            tr: { ru: "убавить; отклонить", uz: "pasaytirmoq; rad etmoq" },
            ex: "Turn the radio down, please — turn it right down.", exTr: { ru: "Убавь радио, пожалуйста, — сделай совсем тихо.", uz: "Radioni pasaytir, iltimos — butunlay pasaytir." },
          },
          {
            w: "put off", ipa: "/ˌpʊt ˈɒf/", pos: "phrasal verb (separable)",
            def: { en: "to move something to a later time", ru: "перенести на более поздний срок, отложить", uz: "keyinroqqa qoldirmoq, kechiktirmoq" },
            tr: { ru: "отложить", uz: "kechiktirmoq" },
            ex: "They put the meeting off until Friday.", exTr: { ru: "Они перенесли встречу на пятницу.", uz: "Ular uchrashuvni jumagacha qoldirishdi." },
          },
          {
            w: "look up", ipa: "/ˌlʊk ˈʌp/", pos: "phrasal verb (separable)",
            def: { en: "to find information in a dictionary, a book or online", ru: "найти информацию в словаре, книге или в интернете", uz: "lug‘at, kitob yoki internetdan ma’lumot topmoq" },
            tr: { ru: "посмотреть, найти", uz: "qarab topmoq" },
            ex: "If you don't know the word, look it up.", exTr: { ru: "Если не знаешь слово, посмотри его в словаре.", uz: "So‘zni bilmasang, lug‘atdan qarab top." },
          },
          {
            w: "look after", ipa: "/ˌlʊk ˈɑːf.tər/", pos: "phrasal verb (inseparable)",
            def: { en: "to take care of a person, an animal or a thing", ru: "заботиться о человеке, животном или вещи; присматривать", uz: "odam, hayvon yoki narsaga qarab turmoq, g‘amxo‘rlik qilmoq" },
            tr: { ru: "присматривать за", uz: "qaramoq" },
            ex: "My grandmother looked after us every summer.", exTr: { ru: "Бабушка присматривала за нами каждое лето.", uz: "Buvim har yozda bizga qarab turardi." },
          },
          {
            w: "get on with", ipa: "/ˌɡet ˈɒn wɪð/", pos: "phrasal verb (three-part)",
            def: { en: "to have a good relationship with somebody; also to continue doing something", ru: "ладить с кем-то; также продолжать делать что-то", uz: "kimdir bilan yaxshi chiqishmoq; shuningdek, biror ishni davom ettirmoq" },
            tr: { ru: "ладить с", uz: "chiqishmoq" },
            ex: "I get on with him, but we are not close friends.", exTr: { ru: "Я с ним лажу, но мы не близкие друзья.", uz: "Men u bilan chiqishaman, lekin yaqin do‘st emasmiz." },
          },
          {
            w: "put up with", ipa: "/ˌpʊt ˈʌp wɪð/", pos: "phrasal verb (three-part)",
            def: { en: "to accept something unpleasant without complaining", ru: "мириться с чем-то неприятным, терпеть", uz: "yoqimsiz narsaga shikoyatsiz chidamoq" },
            tr: { ru: "терпеть", uz: "chidamoq" },
            ex: "How do you put up with such a long journey every day?", exTr: { ru: "Как ты терпишь такую долгую дорогу каждый день?", uz: "Har kuni shunday uzoq yo‘lga qanday chidaysan?" },
          },
          {
            w: "look forward to", ipa: "/ˌlʊk ˈfɔː.wəd tuː/", pos: "phrasal verb (three-part)",
            def: { en: "to feel happy about something that will happen; + verb-ing", ru: "с радостью ждать чего-то в будущем; + глагол-ing", uz: "kelajakdagi biror narsani intiqlik bilan kutmoq; + fe’l-ing" },
            tr: { ru: "ждать с нетерпением", uz: "intiqlik bilan kutmoq" },
            ex: "We are looking forward to the wedding.", exTr: { ru: "Мы с нетерпением ждём свадьбу.", uz: "To‘yni intiqlik bilan kutyapmiz." },
          },
          {
            w: "run out of", ipa: "/ˌrʌn ˈaʊt əv/", pos: "phrasal verb (three-part)",
            def: { en: "to have no more of something left", ru: "израсходовать всё, остаться без чего-то", uz: "biror narsa tugab qolmoq" },
            tr: { ru: "закончиться", uz: "tugab qolmoq" },
            ex: "We have run out of time.", exTr: { ru: "У нас закончилось время.", uz: "Vaqtimiz tugadi." },
          },
          {
            w: "come up with", ipa: "/ˌkʌm ˈʌp wɪð/", pos: "phrasal verb (three-part)",
            def: { en: "to think of an idea, a plan or an answer", ru: "придумать идею, план или ответ", uz: "g‘oya, reja yoki javob o‘ylab topmoq" },
            tr: { ru: "придумать", uz: "o‘ylab topmoq" },
            ex: "She came up with a way to save money.", exTr: { ru: "Она придумала способ сэкономить.", uz: "U pul tejash yo‘lini o‘ylab topdi." },
          },
          {
            w: "take after", ipa: "/ˌteɪk ˈɑːf.tər/", pos: "phrasal verb (inseparable)",
            def: { en: "to look or behave like an older member of your family", ru: "быть похожим на старшего родственника внешностью или характером", uz: "oilangizdagi kattaroq odamga tashqi ko‘rinishi yoki fe’li bilan o‘xshamoq" },
            tr: { ru: "пойти в (родителя)", uz: "o‘xshamoq" },
            ex: "He takes after his grandfather, not his father.", exTr: { ru: "Он пошёл в дедушку, а не в отца.", uz: "U otasiga emas, bobosiga o‘xshagan." },
          },
          {
            w: "throw away", ipa: "/ˌθrəʊ əˈweɪ/", pos: "phrasal verb (separable)",
            def: { en: "to put something in the bin because you don't want it", ru: "выбросить ненужное в мусор", uz: "keraksiz narsani chiqindiga tashlamoq" },
            tr: { ru: "выбросить", uz: "tashlab yubormoq" },
            ex: "Don't throw it away; I can repair it.", exTr: { ru: "Не выбрасывай это, я могу починить.", uz: "Uni tashlab yuborma, men tuzata olaman." },
          },
          {
            w: "fill in", ipa: "/ˌfɪl ˈɪn/", pos: "phrasal verb (separable)",
            def: { en: "to write the necessary information in the spaces on a form", ru: "вписать нужные сведения в поля бланка; заполнить", uz: "shakldagi bo‘sh joylarga kerakli ma’lumotni yozmoq; to‘ldirmoq" },
            tr: { ru: "заполнить", uz: "to‘ldirmoq" },
            ex: "Fill in your name and date of birth.", exTr: { ru: "Впишите имя и дату рождения.", uz: "Ismingiz va tug‘ilgan sanangizni yozing." },
          },
          {
            w: "give up", ipa: "/ˌɡɪv ˈʌp/", pos: "phrasal verb (separable)",
            def: { en: "to stop doing something, especially a habit", ru: "перестать что-то делать, особенно бросить привычку", uz: "biror ishni, ayniqsa odatni tashlamoq" },
            tr: { ru: "бросить", uz: "tashlamoq" },
            ex: "My father gave up smoking ten years ago.", exTr: { ru: "Мой отец бросил курить десять лет назад.", uz: "Otam o‘n yil oldin chekishni tashlagan." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Sara", voice: "f", text: "Aziz, could you turn the television down? I can't hear myself think.", tr: { ru: "Азиз, можешь сделать телевизор потише? Я собственных мыслей не слышу.", uz: "Aziz, televizorni pasaytira olasanmi? O‘z fikrimni ham eshitolmayapman." } },
          { who: "Aziz", voice: "m", text: "Sorry. There, I've turned it down. What are you working on?", tr: { ru: "Извини. Вот, убавил. Над чем ты работаешь?", uz: "Kechir. Mana, pasaytirdim. Nima ustida ishlayapsan?" } },
          { who: "Sara", voice: "f", text: "A form for the college. I have to fill it in by Monday and I keep putting it off.", tr: { ru: "Форма для колледжа. Надо заполнить её к понедельнику, а я всё откладываю.", uz: "Kollej uchun shakl. Dushanbagacha to‘ldirishim kerak, lekin doim keyinga qoldiryapman." } },
          { who: "Aziz", voice: "m", text: "Do you know all the words? I can look them up for you.", tr: { ru: "Ты все слова знаешь? Могу посмотреть их за тебя.", uz: "Hamma so‘zni bilasanmi? Men ularni qarab beraman." } },
          { who: "Sara", voice: "f", text: "Two of them. And then there's a question about who looks after the children in the family.", tr: { ru: "Два слова не знаю. А ещё там вопрос о том, кто в семье присматривает за детьми.", uz: "Ikkitasini bilmayman. Yana oilada bolalarga kim qarashi haqida savol bor." } },
          { who: "Aziz", voice: "m", text: "That's easy — your mother looks after everyone, including us.", tr: { ru: "Это просто — твоя мама присматривает за всеми, включая нас.", uz: "Bu oson — onang hammaga, shu jumladan bizga ham qaraydi." } },
          { who: "Sara", voice: "f", text: "True. Honestly, I don't know how she puts up with the four of us.", tr: { ru: "Правда. Честно, не знаю, как она нас четверых терпит.", uz: "Rost. Rostini aytsam, u to‘rtalamizga qanday chidashini bilmayman." } },
          { who: "Aziz", voice: "m", text: "Neither do I. Come on, give me the form — I'm looking forward to writing something that isn't homework.", tr: { ru: "Я тоже. Давай сюда форму — с удовольствием напишу что-то, кроме домашки.", uz: "Men ham. Qani, shaklni ber — uy vazifasidan boshqa narsa yozishni intiqlik bilan kutyapman." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "The light is on. Please turn off it.", right: "The light is on. Please turn it off.",
            why: {
              en: "A pronoun object must go between the verb and the particle: turn it off, switch it on, throw them away.",
              ru: "Дополнение-местоимение ставится между глаголом и частицей: turn it off, switch it on, throw them away.",
              uz: "Olmosh to‘ldiruvchi fe’l bilan zarracha orasiga qo‘yiladi: turn it off, switch it on, throw them away.",
            },
          },
          {
            wrong: "I'm looking forward to see you in Tashkent.", right: "I'm looking forward to seeing you in Tashkent.",
            why: {
              en: "In look forward to, the word to is a preposition, so the next verb takes -ing.",
              ru: "В look forward to слово to — предлог, поэтому следующий глагол стоит с -ing.",
              uz: "look forward to dagi to — predlog, shuning uchun keyingi fe’l -ing oladi.",
            },
          },
          {
            wrong: "Who will look the baby after tonight?", right: "Who will look after the baby tonight?",
            why: {
              en: "look after is inseparable: the object always comes after after.",
              ru: "look after неразделяемый: дополнение всегда идёт после after.",
              uz: "look after ajralmaydi: to‘ldiruvchi doim after dan keyin keladi.",
            },
          },
          {
            wrong: "I can't put up his bad manners.", right: "I can't put up with his bad manners.",
            why: {
              en: "put up with has three parts. Without with the verb means something completely different (put up a tent).",
              ru: "put up with состоит из трёх частей. Без with глагол значит совсем другое (put up a tent — поставить палатку).",
              uz: "put up with uch qismdan iborat. with siz fe’l butunlay boshqa ma’no beradi (put up a tent — chodir tikmoq).",
            },
          },
          {
            wrong: "She takes after to her mother.", right: "She takes after her mother.",
            why: {
              en: "take after already ends in a preposition; do not add another one.",
              ru: "take after уже заканчивается предлогом; второй предлог не нужен.",
              uz: "take after allaqachon predlog bilan tugaydi; yana bitta predlog qo‘shilmaydi.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-phrasal2-e1", kind: "mc", instr: CHOOSE,
          prompt: "The radio is too loud. Which sentence is correct?",
          options: ["Please turn it down.", "Please turn down it.", "Please turn down.", "Please it turn down."], answer: 0,
          wrong: { 1: { en: "A pronoun can never follow the particle.", ru: "Местоимение никогда не стоит после частицы.", uz: "Olmosh hech qachon zarrachadan keyin kelmaydi." } },
          hint: { en: "Where does a pronoun go?", ru: "Где стоит местоимение?", uz: "Olmosh qayerda turadi?" },
          why: { en: "With a pronoun the only order is verb + pronoun + particle: turn it down.", ru: "С местоимением единственный порядок — глагол + местоимение + частица: turn it down.", uz: "Olmosh bilan yagona tartib — fe’l + olmosh + zarracha: turn it down." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-phrasal2-e2", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is NOT possible?",
          options: ["Look the baby after, please.", "Look after the baby, please.", "Please look after her.", "Who looks after the baby?"], answer: 0,
          hint: { en: "look after is inseparable.", ru: "look after неразделяемый.", uz: "look after ajralmaydi." },
          why: { en: "look after can never be separated, not even by a short noun.", ru: "look after нельзя разрывать, даже коротким существительным.", uz: "look after ni hech qachon, hatto qisqa ot bilan ham ajratib bo‘lmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-phrasal2-e3", kind: "mc", instr: CHOOSE,
          prompt: "A dictionary says: look sth up. What does this tell you?",
          options: ["The object can go in the middle or at the end.", "The object must go at the end.", "The verb never takes an object.", "The verb has three parts."], answer: 0,
          wrong: { 1: { en: "That pattern would be written look up sth or look after sb.", ru: "Такая модель записывалась бы как look up sth или look after sb.", uz: "Bunday qolip look up sth yoki look after sb shaklida yozilardi." } },
          hint: { en: "sth stands between the two words in the entry.", ru: "sth стоит между двумя словами в словарной записи.", uz: "sth lug‘at yozuvida ikki so‘z orasida turibdi." },
          why: { en: "sth between the verb and the particle means the verb is separable.", ru: "sth между глаголом и частицей означает, что глагол разделяемый.", uz: "Fe’l va zarracha orasidagi sth fe’l ajralishini bildiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-phrasal2-e4", kind: "mc", instr: CHOOSE,
          prompt: "Choose the correct ending: I'm looking forward to ___ my cousins in Samarkand.",
          options: ["seeing", "see", "saw", "be seen"], answer: 0,
          wrong: { 1: { en: "to here is a preposition, not part of an infinitive.", ru: "to здесь — предлог, а не часть инфинитива.", uz: "Bu yerda to — predlog, infinitiv qismi emas." } },
          hint: { en: "Preposition + verb = -ing.", ru: "Предлог + глагол = -ing.", uz: "Predlog + fe’l = -ing." },
          why: { en: "look forward to + verb-ing, like be used to and get used to.", ru: "look forward to + глагол-ing, как be used to и get used to.", uz: "look forward to + fe’l-ing, be used to va get used to kabi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-phrasal2-e5", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "Switch the computer off before you leave.",
            "Switch off the computer before you leave.",
            "Switch it off before you leave.",
            "Switch off it before you leave.",
          ],
          answer: [0, 1, 2],
          hint: { en: "Three are fine; one breaks the pronoun rule.", ru: "Три правильны; одно нарушает правило о местоимении.", uz: "Uchtasi to‘g‘ri; bittasi olmosh qoidasini buzadi." },
          why: { en: "A noun object has two positions, but a pronoun must go in the middle.", ru: "Дополнение-существительное имеет два положения, а местоимение — только в середине.", uz: "Ot to‘ldiruvchining ikki joyi bor, olmosh esa faqat o‘rtada turadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-phrasal2-e6", kind: "fill", instr: ONE_WORD,
          prompt: "I don't know how you put up ___ that noise every night.",
          answer: ["with"],
          tr: { ru: "Не знаю, как ты терпишь этот шум каждую ночь.", uz: "Har kecha bu shovqinga qanday chidashingni bilmayman." },
          hint: { en: "put up ___ something = tolerate it", ru: "put up ___ something — терпеть", uz: "put up ___ something — chidamoq" },
          why: { en: "The three-part verb is put up with.", ru: "Трёхчастный глагол — put up with.", uz: "Uch qismli fe’l — put up with." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-phrasal2-e7", kind: "fill", instr: ONE_WORD,
          prompt: "We've run ___ of bread, so I'll go to the shop.",
          answer: ["out"],
          tr: { ru: "У нас закончился хлеб, так что я схожу в магазин.", uz: "Nonimiz tugab qolibdi, do‘konga boraman." },
          hint: { en: "run ___ of something = have none left", ru: "run ___ of something — не осталось", uz: "run ___ of something — tugab qolmoq" },
          why: { en: "run out of = have no more of something.", ru: "run out of — закончиться, не остаться.", uz: "run out of — tugab qolmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-phrasal2-e8", kind: "fill", instr: WORDS,
          prompt: "A: What shall I do with these old magazines? B: Just ___ away.",
          answer: ["throw them", "throw them all"],
          tr: { ru: "A: Что мне делать с этими старыми журналами? B: Просто выброси их.", uz: "A: Bu eski jurnallarni nima qilay? B: Shunchaki ularni tashlab yubor." },
          hint: { en: "You need a verb and a pronoun before away.", ru: "Перед away нужны глагол и местоимение.", uz: "away dan oldin fe’l va olmosh kerak." },
          why: { en: "throw them away — the pronoun goes between throw and away.", ru: "throw them away — местоимение стоит между throw и away.", uz: "throw them away — olmosh throw bilan away orasida turadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-phrasal2-e9", kind: "match", instr: MATCH_MEANING,
          pairs: [
            { en: "put off", m: { en: "move something to a later time", ru: "перенести на более поздний срок", uz: "keyinroqqa qoldirmoq" } },
            { en: "take after", m: { en: "look or behave like an older relative", ru: "быть похожим на старшего родственника", uz: "kattaroq qarindoshga o‘xshamoq" } },
            { en: "come up with", m: { en: "think of an idea or a plan", ru: "придумать идею или план", uz: "g‘oya yoki reja o‘ylab topmoq" } },
            { en: "give up", m: { en: "stop doing something, especially a habit", ru: "бросить что-то, особенно привычку", uz: "biror ishni, ayniqsa odatni tashlamoq" } },
            { en: "look after", m: { en: "take care of somebody or something", ru: "заботиться о ком-то или чём-то", uz: "kimgadir yoki nimagadir qarab turmoq" } },
          ],
          hint: { en: "Two of them are about family and ideas.", ru: "Два из них о семье и об идеях.", uz: "Ulardan ikkitasi oila va g‘oyalar haqida." },
          why: { en: "Learning the meaning together with the pattern helps you use the verb correctly.", ru: "Учить значение вместе с моделью помогает использовать глагол правильно.", uz: "Ma’noni qolip bilan birga o‘rganish fe’lni to‘g‘ri ishlatishga yordam beradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-phrasal2-e10", kind: "order", instr: ORDER,
          words: ["I", "looked", "it", "up", "in", "a", "dictionary."],
          tr: { ru: "Я посмотрел это в словаре.", uz: "Men buni lug‘atdan qarab topdim." },
          hint: { en: "The pronoun has only one possible place.", ru: "У местоимения только одно возможное место.", uz: "Olmoshning faqat bitta joyi bor." },
          why: { en: "look sth up is separable, and a pronoun must sit in the middle: looked it up.", ru: "look sth up — разделяемый, и местоимение обязано стоять в середине: looked it up.", uz: "look sth up ajraladi va olmosh o‘rtada turishi shart: looked it up." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-phrasal2-e11", kind: "order", instr: ORDER_Q,
          words: ["Who", "looks", "after", "your", "little", "brother?"],
          tr: { ru: "Кто присматривает за твоим младшим братом?", uz: "Kichik ukangga kim qaraydi?" },
          hint: { en: "look after stays together.", ru: "look after не разрывается.", uz: "look after butun holda qoladi." },
          why: { en: "In an inseparable verb the object comes after the preposition.", ru: "В неразделяемом глаголе дополнение идёт после предлога.", uz: "Ajralmaydigan fe’lda to‘ldiruvchi predlogdan keyin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-phrasal2-e12", kind: "fix", instr: FIX,
          sentence: "I'm looking forward to see you next month.", at: 4, answer: ["seeing"],
          hint: { en: "What follows the preposition to?", ru: "Что идёт после предлога to?", uz: "to predlogidan keyin nima keladi?" },
          why: { en: "look forward to + verb-ing: looking forward to seeing you.", ru: "look forward to + глагол-ing: looking forward to seeing you.", uz: "look forward to + fe’l-ing: looking forward to seeing you." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-phrasal2-e13", kind: "fix", instr: FIX,
          sentence: "I can't put up for his loud music.", at: 4, answer: ["with"],
          hint: { en: "put up ___ something", ru: "put up ___ something", uz: "put up ___ something" },
          why: { en: "The third part of this verb is with: put up with.", ru: "Третья часть этого глагола — with: put up with.", uz: "Bu fe’lning uchinchi qismi — with: put up with." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-phrasal2-e14", kind: "fix", instr: FIX,
          sentence: "Who is looking for your dog while you are away?", at: 3, answer: ["after"],
          hint: { en: "Taking care of a dog is not searching for it.", ru: "Присматривать за собакой — не то же самое, что искать её.", uz: "Itga qarab turish uni qidirish emas." },
          why: { en: "look after = take care of. look for = search for.", ru: "look after — присматривать. look for — искать.", uz: "look after — qarab turmoq. look for — qidirmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-phrasal2-e15", kind: "listen", instr: LISTEN,
          say: "Don't throw them away. I can use them for the garden.",
          prompt: "What does the speaker want?",
          options: ["to keep the things", "to buy new things", "to clean the garden", "to give the things to a neighbour"], answer: 0,
          wrong: { 3: { en: "He says he will use them himself, for the garden.", ru: "Он говорит, что сам использует их для сада.", uz: "U ularni bog‘ uchun o‘zi ishlatishini aytyapti." } },
          hint: { en: "Listen for Don't throw them away.", ru: "Слушайте Don't throw them away.", uz: "Don't throw them away ga quloq soling." },
          why: { en: "throw them away = put them in the bin, so “don't throw them away” means keep them.", ru: "throw them away — выбросить, значит «don't throw them away» = сохранить.", uz: "throw them away — tashlab yubormoq, demak «don't throw them away» — saqlab qo‘ymoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-phrasal2-e16", kind: "dict", instr: DICT,
          say: "She gets on well with everyone at work.",
          answer: ["She gets on well with everyone at work.", "She gets on well with everyone at work"],
          hint: { en: "Three small words after gets: on, well, with.", ru: "После gets три маленьких слова: on, well, with.", uz: "gets dan keyin uchta kichik so‘z: on, well, with." },
          why: { en: "get on well with somebody — all three words are needed.", ru: "get on well with somebody — нужны все три слова.", uz: "get on well with somebody — uchala so‘z ham kerak." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Pay attention to the stress: in phrasal verbs the particle is usually stressed (turn it DOWN, throw them aWAY).",
          ru: "Послушайте и повторите. Обратите внимание на ударение: во фразовых глаголах ударение обычно падает на частицу (turn it DOWN, throw them aWAY).",
          uz: "Tinglang va takrorlang. Urg‘uga e’tibor bering: frazeologik fe’llarda odatda zarracha urg‘u oladi (turn it DOWN, throw them aWAY).",
        },
        lines: [
          { voice: "f", text: "It's too loud. Could you turn it down?", tr: { ru: "Слишком громко. Можешь убавить?", uz: "Juda baland. Pasaytira olasanmi?" } },
          { voice: "m", text: "I don't need these papers. I'll throw them away.", tr: { ru: "Эти бумаги мне не нужны. Я их выброшу.", uz: "Bu qog‘ozlar kerak emas. Ularni tashlab yuboraman." } },
          { voice: "f2", text: "Who is going to look after the cat?", tr: { ru: "Кто будет присматривать за кошкой?", uz: "Mushukka kim qaraydi?" } },
          { voice: "m2", text: "I can't put up with this traffic any more.", tr: { ru: "Я больше не могу терпеть эти пробки.", uz: "Men bu tirbandlikka endi chiday olmayman." } },
          { voice: "f", text: "We're looking forward to seeing you in Bukhara.", tr: { ru: "Мы с нетерпением ждём встречи с тобой в Бухаре.", uz: "Buxoroda siz bilan ko‘rishishni intiqlik bilan kutyapmiz." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write a short email (100–130 words) to a friend who is going to stay in your flat for a week. Explain what they must look after, what they can throw away, what they should turn off before they go out, and what you are looking forward to. Use at least six phrasal verbs, including one with a pronoun object (turn it off) and one three-part verb.",
          ru: "Напишите короткое письмо (100–130 слов) другу, который неделю поживёт в вашей квартире. Объясните, за чем нужно присмотреть, что можно выбросить, что выключать перед уходом и чего вы ждёте с нетерпением. Используйте минимум шесть фразовых глаголов, в том числе один с местоимением (turn it off) и один трёхчастный.",
          uz: "Kvartirangizda bir hafta turadigan do‘stingizga qisqa xat yozing (100–130 so‘z). Nimaga qarab turish kerakligini, nimani tashlab yuborish mumkinligini, chiqishdan oldin nimani o‘chirish kerakligini va nimani intiqlik bilan kutayotganingizni tushuntiring. Kamida oltita frazeologik fe’l ishlating, shular ichida bittasi olmoshli (turn it off) va bittasi uch qismli bo‘lsin.",
        },
        tips: [
          { en: "Put the pronoun in the middle: switch it off, throw them away, pick it up.", ru: "Ставьте местоимение в середину: switch it off, throw them away, pick it up.", uz: "Olmoshni o‘rtaga qo‘ying: switch it off, throw them away, pick it up." },
          { en: "Never separate look after, get on with, put up with, deal with.", ru: "Никогда не разрывайте look after, get on with, put up with, deal with.", uz: "look after, get on with, put up with, deal with ni hech qachon ajratmang." },
          { en: "End with I'm looking forward to + verb-ing (hearing from you, seeing you).", ru: "Закончите фразой I'm looking forward to + глагол-ing (hearing from you, seeing you).", uz: "I'm looking forward to + fe’l-ing bilan yakunlang (hearing from you, seeing you)." },
        ],
        model: "Hi Olga,\n\nThanks again for staying in my flat next week. Here are a few things you need to know.\n\nFirst, please look after my cat. Her food is in the cupboard above the fridge, and if you run out of it, there is a small shop on the corner. The old newspapers on the table are rubbish, so just throw them away.\n\nThe heating is a bit strange. If the kitchen gets too hot, turn it down, and please switch all the lights off before you go out. My neighbour Timur is very easy-going, so you will get on with him, but his dog barks at night and you will have to put up with it.\n\nI'm really looking forward to hearing how the week went.\n\nSee you soon,\nAziz",
        modelTr: {
          ru: "Привет, Ольга! Ещё раз спасибо, что поживёшь в моей квартире на следующей неделе. Вот несколько вещей, которые тебе нужно знать. Во-первых, присмотри, пожалуйста, за моей кошкой. Её корм в шкафчике над холодильником, а если он закончится, на углу есть маленький магазин. Старые газеты на столе — мусор, просто выброси их. Отопление немного странное. Если на кухне станет слишком жарко, убавь его, и, пожалуйста, выключай весь свет перед выходом. Мой сосед Тимур очень спокойный, так что вы поладите, но его собака лает по ночам, и с этим придётся мириться. Очень жду рассказа о том, как прошла неделя. До скорого, Азиз.",
          uz: "Salom, Olga! Keyingi hafta kvartiramda turishga rozi bo‘lganing uchun yana rahmat. Mana bilishing kerak bo‘lgan bir nechta narsa. Birinchidan, iltimos, mushugimga qarab tur. Uning yemi muzlatgich tepasidagi javonda, agar tugab qolsa, burchakda kichik do‘kon bor. Stoldagi eski gazetalar axlat, ularni shunchaki tashlab yubor. Isitish tizimi biroz g‘alati. Oshxona juda isib ketsa, uni pasaytir va chiqishdan oldin, iltimos, barcha chiroqlarni o‘chir. Qo‘shnim Temur juda bosiq, u bilan yaxshi chiqishasan, lekin iti kechasi huradi va bunga chidashingga to‘g‘ri keladi. Hafta qanday o‘tganini eshitishni juda intiqlik bilan kutaman. Ko‘rishguncha, Aziz.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-phrasal2-q1", kind: "mc", instr: CHOOSE,
        prompt: "Choose the correct sentence.",
        options: ["I'll pick you up at seven.", "I'll pick up you at seven.", "I'll you pick up at seven.", "I'll pick up at seven you."], answer: 0,
        wrong: { 1: { en: "you is a pronoun, so it cannot follow up.", ru: "you — местоимение, поэтому оно не может стоять после up.", uz: "you — olmosh, shuning uchun u up dan keyin kelolmaydi." } },
        hint: { en: "Pronoun in the middle.", ru: "Местоимение в середине.", uz: "Olmosh o‘rtada." },
        why: { en: "pick sb up is separable, and a pronoun must go between the two parts.", ru: "pick sb up — разделяемый, и местоимение обязано стоять между частями.", uz: "pick sb up ajraladi va olmosh ikki qism orasida turishi shart." },
      },
      {
        id: "b1-phrasal2-q2", kind: "fill", instr: ONE_WORD,
        prompt: "I'm looking forward ___ meeting your family.",
        answer: ["to"],
        tr: { ru: "Я с нетерпением жду знакомства с твоей семьёй.", uz: "Oilang bilan tanishishni intiqlik bilan kutyapman." },
        hint: { en: "look forward + ?", ru: "look forward + ?", uz: "look forward + ?" },
        why: { en: "look forward TO + verb-ing.", ru: "look forward TO + глагол-ing.", uz: "look forward TO + fe’l-ing." },
      },
      {
        id: "b1-phrasal2-q3", kind: "fix", instr: FIX,
        sentence: "We have run out from milk again.", at: 4, answer: ["of"],
        hint: { en: "run out ___ something", ru: "run out ___ something", uz: "run out ___ something" },
        why: { en: "The three-part verb is run out of. from is never used here.", ru: "Трёхчастный глагол — run out of. from здесь не используется.", uz: "Uch qismli fe’l — run out of. Bu yerda from ishlatilmaydi." },
      },
      {
        id: "b1-phrasal2-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which phrasal verb CANNOT be separated?",
        options: ["get on with", "turn down", "throw away", "fill in"], answer: 0,
        wrong: { 1: { en: "turn down is separable: turn the music down, turn it down.", ru: "turn down разделяемый: turn the music down, turn it down.", uz: "turn down ajraladi: turn the music down, turn it down." } },
        hint: { en: "One of them has three parts.", ru: "У одного из них три части.", uz: "Ulardan birining uch qismi bor." },
        why: { en: "get on with is a three-part verb, so the object always comes last.", ru: "get on with — трёхчастный глагол, поэтому дополнение всегда в конце.", uz: "get on with — uch qismli fe’l, shuning uchun to‘ldiruvchi doim oxirida." },
      },
      {
        id: "b1-phrasal2-q5", kind: "order", instr: ORDER,
        words: ["My", "brother", "takes", "after", "our", "grandmother."],
        tr: { ru: "Мой брат пошёл в нашу бабушку.", uz: "Akam buvimizga o‘xshagan." },
        hint: { en: "take after + person, with nothing in between.", ru: "take after + человек, без вставок.", uz: "take after + odam, orasida hech narsasiz." },
        why: { en: "take after is inseparable and needs no extra preposition.", ru: "take after неразделяемый и не требует дополнительного предлога.", uz: "take after ajralmaydi va qo‘shimcha predlog talab qilmaydi." },
      },
    ],
  },
  {
    id: "b1-idioms", level: "b1", unit: "b1-u17", title: "Collocations and everyday idioms",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to use the word partners English really uses (make friends, keep in touch, have a row) and seven everyday idioms about people and feelings — see eye to eye, get cold feet, be over the moon, a pain in the neck, hit it off, break the ice, get on somebody's nerves — and to know when they are too informal.",
      ru: "Вы научитесь использовать устойчивые сочетания, которые действительно употребляются в английском (make friends, keep in touch, have a row), и семь повседневных идиом о людях и чувствах — see eye to eye, get cold feet, be over the moon, a pain in the neck, hit it off, break the ice, get on somebody's nerves — а также понимать, когда они слишком разговорные.",
      uz: "Siz ingliz tilida haqiqatan ishlatiladigan so‘z birikmalarini (make friends, keep in touch, have a row) va odamlar hamda his-tuyg‘ular haqidagi yettita kundalik iborani — see eye to eye, get cold feet, be over the moon, a pain in the neck, hit it off, break the ice, get on somebody's nerves — ishlatishni, shuningdek ular qachon juda so‘zlashuv uslubida ekanini bilishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Collocations: words that live together", ru: "Коллокации: слова, которые живут вместе", uz: "Kollokatsiyalar: birga yashaydigan so‘zlar" },
        body: {
          en: "A collocation is a pair of words that English speakers always put together. You make friends (not «do friends»), you have an argument or a row (not «make an argument»), you keep in touch and then you lose touch, you get to know somebody slowly, you do somebody a favour, and you take somebody's advice. These partners rarely match your own language, so learn the whole phrase, not the single word. A good notebook entry looks like this: have a row (with sb) — informal, = a loud argument. When you are not sure whether two words go together, search for the pair, not for one word on its own.",
          ru: "Коллокация — это пара слов, которые носители английского всегда ставят вместе. Говорят make friends (а не «do friends»), have an argument или have a row (а не «make an argument»), keep in touch, а потом lose touch, get to know somebody (постепенно узнавать человека), do somebody a favour (оказать услугу), take somebody's advice (послушаться совета). Эти «партнёры» редко совпадают с родным языком, поэтому учите фразу целиком, а не отдельное слово. Хорошая запись в тетради выглядит так: have a row (with sb) — разговорное, = громкая ссора. Если не уверены, сочетаются ли два слова, ищите в словаре пару, а не одно слово.",
          uz: "Kollokatsiya — ingliz tilida so‘zlashuvchilar doim birga qo‘yadigan so‘z juftligi. make friends deyiladi («do friends» emas), have an argument yoki have a row («make an argument» emas), keep in touch, keyin esa lose touch, get to know somebody (odamni asta-sekin tanib bormoq), do somebody a favour (xizmat qilmoq), take somebody's advice (maslahatiga quloq solmoq). Bu «juftliklar» ona tilingizdagiga kamdan-kam mos keladi, shuning uchun bitta so‘zni emas, butun iborani yodlang. Daftardagi yaxshi yozuv shunday ko‘rinadi: have a row (with sb) — so‘zlashuv, = baland ovozli janjal. Ikki so‘z birga kelishiga ishonchingiz komil bo‘lmasa, lug‘atdan bitta so‘zni emas, juftlikni qidiring.",
        },
        rules: [
          {
            en: "make friends (with sb) · keep in touch (with sb) · lose touch (with sb) · get to know sb",
            ru: "make friends (with sb) — подружиться · keep in touch (with sb) — поддерживать связь · lose touch (with sb) — потерять связь · get to know sb — узнать человека ближе",
            uz: "make friends (with sb) — do‘stlashmoq · keep in touch (with sb) — aloqada bo‘lmoq · lose touch (with sb) — aloqani yo‘qotmoq · get to know sb — odamni tanib bormoq",
          },
          {
            en: "have an argument / have a row (with sb) · do sb a favour · take sb's advice",
            ru: "have an argument / have a row (with sb) — поссориться · do sb a favour — оказать услугу · take sb's advice — послушаться совета",
            uz: "have an argument / have a row (with sb) — janjallashmoq · do sb a favour — xizmat qilmoq · take sb's advice — maslahatiga quloq solmoq",
          },
          {
            en: "Learn the phrase, not the word: write make friends with, not just friends.",
            ru: "Учите фразу, а не слово: записывайте make friends with, а не просто friends.",
            uz: "So‘zni emas, iborani yodlang: shunchaki friends emas, make friends with deb yozing.",
          },
        ],
        pattern: "make friends · keep in touch · have a row · do sb a favour",
      },
      {
        t: "explain",
        head: { en: "Seven idioms about people — and when to use them", ru: "Семь идиом о людях — и когда их употреблять", uz: "Odamlar haqidagi yettita ibora — va ularni qachon ishlatish kerak" },
        body: {
          en: "An idiom is a group of words with a meaning you cannot guess from the separate words, and you cannot change those words. If two people see eye to eye, they agree. If you get cold feet, you suddenly become too nervous to do something you planned. If you are over the moon, you are extremely happy. A pain in the neck is a person or a thing that annoys you. If two people hit it off, they like each other from the very first minute. To break the ice is to say or do something that makes people relax when they first meet. And if something gets on your nerves, it annoys you again and again. Register matters: all seven are informal and spoken. Use them with friends, in emails to people you know and in speaking exams. Do not put them in a formal essay, a job application or a report — there you write disagree, feel nervous, very pleased, difficult, annoying.",
          ru: "Идиома — это группа слов, значение которой нельзя угадать по отдельным словам, и сами слова менять нельзя. See eye to eye — сходиться во мнениях. Get cold feet — в последний момент испугаться и передумать. Be over the moon — быть вне себя от счастья. A pain in the neck — человек или вещь, которые раздражают. Hit it off — сразу же понравиться друг другу. Break the ice — сказать или сделать что-то, чтобы люди при первом знакомстве расслабились. Get on somebody's nerves — действовать на нервы. Важен и стиль: все семь выражений разговорные. Используйте их с друзьями, в письмах знакомым и на устном экзамене. Не пишите их в формальном эссе, заявлении о приёме на работу или отчёте — там пишут disagree, feel nervous, very pleased, difficult, annoying.",
          uz: "Ibora (idiom) — ma’nosini alohida so‘zlardan taxmin qilib bo‘lmaydigan va so‘zlarini o‘zgartirib bo‘lmaydigan so‘zlar guruhi. See eye to eye — fikri bir joydan chiqmoq. Get cold feet — rejalashtirgan ishni qilishga oxirgi daqiqada yuragi dov bermay qolmoq. Be over the moon — nihoyatda xursand bo‘lmoq. A pain in the neck — jahlingizni chiqaradigan odam yoki narsa. Hit it off — birinchi daqiqadan bir-biriga yoqib qolmoq. Break the ice — birinchi tanishuvda odamlar o‘zini erkin his qilishi uchun biror narsa aytmoq yoki qilmoq. Get on somebody's nerves — asabiga tegmoq. Uslub ham muhim: bu yettala ibora ham so‘zlashuv uslubida. Ularni do‘stlar bilan, tanishlarga yozilgan xatlarda va og‘zaki imtihonda ishlating. Rasmiy inshoda, ishga ariza yoki hisobotda ishlatmang — u yerda disagree, feel nervous, very pleased, difficult, annoying yoziladi.",
        },
        rules: [
          {
            en: "see eye to eye = agree · get cold feet = become nervous and want to stop · be over the moon = be delighted",
            ru: "see eye to eye — сходиться во мнениях · get cold feet — струсить в последний момент · be over the moon — быть в восторге",
            uz: "see eye to eye — fikri bir joydan chiqmoq · get cold feet — oxirgi daqiqada yuragi dov bermay qolmoq · be over the moon — juda xursand bo‘lmoq",
          },
          {
            en: "a pain in the neck = annoying · hit it off = like each other at once · break the ice = make people relax · get on sb's nerves = annoy sb",
            ru: "a pain in the neck — заноза, «головная боль» · hit it off — сразу поладить · break the ice — разрядить обстановку · get on sb's nerves — действовать на нервы",
            uz: "a pain in the neck — jonga tegadigan narsa yoki odam · hit it off — darhol chiqishib ketmoq · break the ice — muhitni yumshatmoq · get on sb's nerves — asabiga tegmoq",
          },
          {
            en: "Never change the words: NOT «see eye in eye», NOT «on the moon», NOT «get on my nerve».",
            ru: "Никогда не меняйте слова: НЕ «see eye in eye», НЕ «on the moon», НЕ «get on my nerve».",
            uz: "So‘zlarni hech qachon o‘zgartirmang: «see eye in eye» EMAS, «on the moon» EMAS, «get on my nerve» EMAS.",
          },
          {
            en: "Informal only. In an essay write: We disagree, she was delighted, the noise was annoying.",
            ru: "Только разговорный стиль. В эссе пишите: We disagree, she was delighted, the noise was annoying.",
            uz: "Faqat so‘zlashuv uslubi. Inshoda shunday yozing: We disagree, she was delighted, the noise was annoying.",
          },
        ],
        pattern: "idiom = fixed words + hidden meaning · informal, spoken English",
      },
      {
        t: "examples",
        items: [
          { en: "My sister and I don't see eye to eye about money.", tr: { ru: "Мы с сестрой не сходимся во мнениях насчёт денег.", uz: "Singlim bilan pul masalasida fikrimiz bir joydan chiqmaydi." }, hl: "see eye to eye" },
          {
            en: "He booked the flight, then got cold feet and stayed at home.", tr: { ru: "Он купил билет на самолёт, потом струсил и остался дома.", uz: "U samolyotga chipta oldi, keyin yuragi dov bermay, uyda qolib ketdi." }, hl: "got cold feet",
            note: {
              en: "get cold feet is always about a plan you already made and are now afraid of.",
              ru: "get cold feet — всегда о плане, который уже сделан и которого теперь боятся.",
              uz: "get cold feet doim allaqachon tuzilgan, endi esa qo‘rqib qolgan reja haqida.",
            },
          },
          { en: "Madina was over the moon when she got the scholarship.", tr: { ru: "Мадина была на седьмом небе, когда получила стипендию.", uz: "Madina stipendiya olganida juda xursand bo‘ldi." }, hl: "over the moon" },
          { en: "Filling in these forms every month is a real pain in the neck.", tr: { ru: "Заполнять эти формы каждый месяц — настоящая морока.", uz: "Har oy bu shakllarni to‘ldirish haqiqatan jonga tegadi." }, hl: "a real pain in the neck" },
          { en: "Olga and my mother hit it off at once and talked for three hours.", tr: { ru: "Ольга и моя мама сразу поладили и проговорили три часа.", uz: "Olga bilan onam darhol chiqishib ketishdi va uch soat gaplashishdi." }, hl: "hit it off" },
          {
            en: "Someone told a joke to break the ice, and everybody relaxed.", tr: { ru: "Кто-то рассказал шутку, чтобы разрядить обстановку, и все расслабились.", uz: "Kimdir muhitni yumshatish uchun hazil aytdi va hamma erkin his qildi." }, hl: "break the ice",
            note: {
              en: "You break the ice at the beginning of a meeting, a party or a lesson.",
              ru: "Лёд разбивают в начале встречи, вечеринки или урока.",
              uz: "Muz boshlanishda — uchrashuv, ziyofat yoki dars boshida sindiriladi.",
            },
          },
          { en: "His habit of checking his phone every minute gets on my nerves.", tr: { ru: "Его привычка проверять телефон каждую минуту действует мне на нервы.", uz: "Uning har daqiqada telefonini tekshirish odati asabimga tegadi." }, hl: "gets on my nerves" },
          { en: "I made friends with my neighbours on the very first day.", tr: { ru: "Я подружился с соседями в первый же день.", uz: "Qo‘shnilarim bilan birinchi kuniyoq do‘stlashib oldim." }, hl: "made friends with" },
          { en: "We still keep in touch, although she moved to Moscow five years ago.", tr: { ru: "Мы всё ещё поддерживаем связь, хотя она уехала в Москву пять лет назад.", uz: "U besh yil oldin Moskvaga ko‘chib ketgan bo‘lsa ham, biz hamon aloqadamiz." }, hl: "keep in touch" },
          {
            en: "Could you do me a favour and feed the cat tomorrow?", tr: { ru: "Можешь оказать мне услугу и покормить кота завтра?", uz: "Menga bir yaxshilik qilib, ertaga mushukni boqib qo‘yolasanmi?" }, hl: "do me a favour",
            note: {
              en: "do somebody a favour, never «make somebody a favour».",
              ru: "do somebody a favour, а не «make somebody a favour».",
              uz: "do somebody a favour, «make somebody a favour» emas.",
            },
          },
          { en: "They had a row about the washing-up and didn't speak all evening.", tr: { ru: "Они поссорились из-за мытья посуды и весь вечер не разговаривали.", uz: "Ular idish yuvish ustida janjallashib, butun oqshom gaplashishmadi." }, hl: "had a row" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "idiom", ipa: "/ˈɪd.i.əm/", pos: "noun",
            def: { en: "a fixed group of words whose meaning is different from the separate words", ru: "устойчивое выражение, значение которого не складывается из отдельных слов", uz: "ma’nosi alohida so‘zlardan kelib chiqmaydigan barqaror ibora" },
            tr: { ru: "идиома", uz: "ibora" },
            ex: "“Break the ice” is an idiom about first meetings.", exTr: { ru: "«Break the ice» — идиома о первом знакомстве.", uz: "«Break the ice» — birinchi tanishuv haqidagi ibora." },
          },
          {
            w: "see eye to eye", ipa: "/ˌsiː aɪ tə ˈaɪ/", pos: "idiom",
            def: { en: "to agree with somebody, especially about something important", ru: "сходиться во мнениях, соглашаться с кем-то", uz: "kimdir bilan fikri bir joydan chiqmoq" },
            tr: { ru: "сходиться во мнениях", uz: "fikri bir joydan chiqmoq" },
            ex: "We don't always see eye to eye, but we respect each other.", exTr: { ru: "Мы не всегда сходимся во мнениях, но уважаем друг друга.", uz: "Fikrimiz doim ham bir joydan chiqavermaydi, lekin bir-birimizni hurmat qilamiz." },
          },
          {
            w: "get cold feet", ipa: "/ˌɡet kəʊld ˈfiːt/", pos: "idiom",
            def: { en: "to become too nervous to do something you have planned", ru: "испугаться и передумать делать то, что было запланировано", uz: "rejalashtirgan ishni qilishga yuragi dov bermay qolmoq" },
            tr: { ru: "струсить", uz: "yuragi dov bermay qolmoq" },
            ex: "She got cold feet an hour before her speech.", exTr: { ru: "Она струсила за час до выступления.", uz: "U nutqidan bir soat oldin yuragi dov bermay qoldi." },
          },
          {
            w: "be over the moon", ipa: "/biː ˌəʊ.və ðə ˈmuːn/", pos: "idiom",
            def: { en: "to be extremely happy about something", ru: "быть вне себя от счастья, в восторге", uz: "biror narsadan nihoyatda xursand bo‘lmoq" },
            tr: { ru: "быть на седьмом небе", uz: "juda xursand bo‘lmoq" },
            ex: "My parents were over the moon about the news.", exTr: { ru: "Мои родители были в восторге от новости.", uz: "Ota-onam bu xabardan juda xursand bo‘lishdi." },
          },
          {
            w: "a pain in the neck", ipa: "/ə ˌpeɪn ɪn ðə ˈnek/", pos: "idiom",
            def: { en: "a person or thing that annoys you (informal)", ru: "человек или вещь, которые раздражают (разговорное)", uz: "jahlingizni chiqaradigan odam yoki narsa (so‘zlashuv)" },
            tr: { ru: "заноза, морока", uz: "jonga tegadigan narsa" },
            ex: "Changing trains twice is a pain in the neck.", exTr: { ru: "Делать две пересадки — та ещё морока.", uz: "Ikki marta poyezd almashtirish jonga tegadi." },
          },
          {
            w: "hit it off", ipa: "/ˌhɪt ɪt ˈɒf/", pos: "idiom",
            def: { en: "to like each other as soon as you meet", ru: "сразу понравиться друг другу, быстро поладить", uz: "tanishishi bilanoq bir-biriga yoqib qolmoq" },
            tr: { ru: "сразу поладить", uz: "darhol chiqishib ketmoq" },
            ex: "I hit it off with my new colleagues immediately.", exTr: { ru: "Я сразу поладил с новыми коллегами.", uz: "Yangi hamkasblarim bilan darhol chiqishib ketdim." },
          },
          {
            w: "break the ice", ipa: "/ˌbreɪk ði ˈaɪs/", pos: "idiom",
            def: { en: "to say or do something that makes people feel relaxed when they first meet", ru: "сказать или сделать что-то, чтобы люди расслабились при первом знакомстве", uz: "birinchi tanishuvda odamlar o‘zini erkin his qilishi uchun biror narsa aytmoq yoki qilmoq" },
            tr: { ru: "разрядить обстановку", uz: "muhitni yumshatmoq" },
            ex: "A simple question about the weather can break the ice.", exTr: { ru: "Простой вопрос о погоде может разрядить обстановку.", uz: "Ob-havo haqidagi oddiy savol muhitni yumshatishi mumkin." },
          },
          {
            w: "get on someone's nerves", ipa: "/ˌɡet ɒn ˈsʌm.wʌnz ˈnɜːvz/", pos: "idiom",
            def: { en: "to annoy somebody, especially by doing something again and again", ru: "действовать кому-то на нервы, особенно повторяющимся действием", uz: "kimningdir asabiga tegmoq, ayniqsa takror-takror qilingan ish bilan" },
            tr: { ru: "действовать на нервы", uz: "asabiga tegmoq" },
            ex: "That song is getting on my nerves.", exTr: { ru: "Эта песня действует мне на нервы.", uz: "Bu qo‘shiq asabimga tegyapti." },
          },
          {
            w: "make friends", ipa: "/ˌmeɪk ˈfrendz/", pos: "collocation",
            def: { en: "to start a friendship with somebody", ru: "подружиться с кем-то", uz: "kimdir bilan do‘stlashmoq" },
            tr: { ru: "подружиться", uz: "do‘stlashmoq" },
            ex: "Children make friends very quickly.", exTr: { ru: "Дети очень быстро заводят друзей.", uz: "Bolalar juda tez do‘stlashib ketadi." },
          },
          {
            w: "keep in touch", ipa: "/ˌkiːp ɪn ˈtʌtʃ/", pos: "collocation",
            def: { en: "to continue writing, phoning or meeting somebody", ru: "продолжать общаться: писать, звонить, встречаться", uz: "yozishib, qo‘ng‘iroq qilib yoki uchrashib turmoq" },
            tr: { ru: "поддерживать связь", uz: "aloqada bo‘lmoq" },
            ex: "Let's keep in touch after the course.", exTr: { ru: "Давай будем на связи после курса.", uz: "Kursdan keyin ham aloqada bo‘laylik." },
          },
          {
            w: "have a row", ipa: "/ˌhæv ə ˈraʊ/", pos: "collocation (informal)",
            def: { en: "to have a loud argument (row here rhymes with “now”)", ru: "громко поссориться (row здесь читается как «рау», в рифму с now)", uz: "baland ovozda janjallashmoq (bu yerda row «rau» kabi, now bilan qofiyadosh)" },
            tr: { ru: "поссориться", uz: "janjallashmoq" },
            ex: "They had a row in the car park.", exTr: { ru: "Они поссорились на парковке.", uz: "Ular avtoturargohda janjallashib qolishdi." },
          },
          {
            w: "do someone a favour", ipa: "/ˌduː ˈsʌm.wʌn ə ˈfeɪ.vər/", pos: "collocation",
            def: { en: "to do something kind to help somebody", ru: "сделать что-то хорошее, чтобы помочь; оказать услугу", uz: "kimgadir yordam berish uchun yaxshilik qilmoq" },
            tr: { ru: "оказать услугу", uz: "yaxshilik qilmoq" },
            ex: "Do me a favour and close the window.", exTr: { ru: "Окажи услугу — закрой окно.", uz: "Bir yaxshilik qil — derazani yop." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "So, how was the first day at the new office?", tr: { ru: "Ну как первый день в новом офисе?", uz: "Xo‘sh, yangi ofisdagi birinchi kun qanday o‘tdi?" } },
          { who: "Dilnoza", voice: "f2", text: "Honestly? This morning I nearly got cold feet and almost phoned to say I was ill.", tr: { ru: "Честно? Утром я чуть не струсила и почти позвонила сказать, что заболела.", uz: "Rostini aytsammi? Ertalab yuragim dov bermay, kasalman deb qo‘ng‘iroq qilishimga sal qoldi." } },
          { who: "Madina", voice: "f", text: "But you went. And?", tr: { ru: "Но ты пошла. И?", uz: "Lekin bordingiz-ku. Keyin-chi?" } },
          { who: "Dilnoza", voice: "f2", text: "And I'm over the moon. I hit it off with the woman who sits next to me — we have a lot in common.", tr: { ru: "И я на седьмом небе. Я сразу поладила с женщиной, которая сидит рядом, — у нас много общего.", uz: "Va men juda xursandman. Yonimda o‘tiradigan ayol bilan darhol chiqishib ketdim — ko‘p umumiy narsamiz bor." } },
          { who: "Madina", voice: "f", text: "That's lucky. A good neighbour at work makes everything easier.", tr: { ru: "Повезло. Хороший сосед по работе всё облегчает.", uz: "Omadingiz bor ekan. Ishda yaxshi qo‘shni hammasini osonlashtiradi." } },
          { who: "Dilnoza", voice: "f2", text: "She broke the ice by asking where I buy my bread. Twenty minutes later we were talking about our families.", tr: { ru: "Она разрядила обстановку вопросом, где я покупаю хлеб. Через двадцать минут мы говорили о семьях.", uz: "U nonni qayerdan olishimni so‘rab, muhitni yumshatdi. Yigirma daqiqadan keyin oilalarimiz haqida gaplashayotgandik." } },
          { who: "Madina", voice: "f", text: "And the boss? Do you think you'll see eye to eye?", tr: { ru: "А начальник? Думаешь, вы сойдётесь во мнениях?", uz: "Rahbar-chi? Fikringiz bir joydan chiqadi deb o‘ylaysizmi?" } },
          { who: "Dilnoza", voice: "f2", text: "Not about everything. He wants a report every Friday, which is going to be a pain in the neck.", tr: { ru: "Не во всём. Он хочет отчёт каждую пятницу — вот это будет морока.", uz: "Hamma narsada emas. U har juma hisobot istaydi, bu esa jonga tegadigan ish bo‘ladi." } },
          { who: "Madina", voice: "f", text: "Every Friday? That would get on my nerves too. But keep in touch and tell me how week two goes.", tr: { ru: "Каждую пятницу? Мне бы это тоже действовало на нервы. Но будь на связи и расскажи, как пройдёт вторая неделя.", uz: "Har jumami? Bu menga ham asab buzardi. Lekin aloqada bo‘ling va ikkinchi hafta qanday o‘tganini aytib bering." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "My brother and I don't see eye in eye.", right: "My brother and I don't see eye to eye.",
            why: {
              en: "The words of an idiom are fixed: eye TO eye. You cannot change the preposition.",
              ru: "Слова в идиоме неизменны: eye TO eye. Менять предлог нельзя.",
              uz: "Iboradagi so‘zlar o‘zgarmas: eye TO eye. Predlogni almashtirib bo‘lmaydi.",
            },
          },
          {
            wrong: "She was on the moon when she heard the news.", right: "She was over the moon when she heard the news.",
            why: {
              en: "The idiom is be OVER the moon. «On the moon» means you are standing on it.",
              ru: "Идиома — be OVER the moon. «On the moon» значило бы «стоять на Луне».",
              uz: "Ibora — be OVER the moon. «On the moon» esa «Oyda turibdi» degani bo‘lardi.",
            },
          },
          {
            wrong: "His questions get on my nerve.", right: "His questions get on my nerves.",
            why: {
              en: "Always plural: get on somebody's nerves.",
              ru: "Всегда во множественном числе: get on somebody's nerves.",
              uz: "Doim ko‘plikda: get on somebody's nerves.",
            },
          },
          {
            wrong: "Can you make me a favour?", right: "Can you do me a favour?",
            why: {
              en: "The collocation is do somebody a favour. make does not work with favour.",
              ru: "Правильное сочетание — do somebody a favour. С favour глагол make не используется.",
              uz: "To‘g‘ri birikma — do somebody a favour. favour bilan make ishlatilmaydi.",
            },
          },
          {
            wrong: "In conclusion, the new law is a pain in the neck for small businesses.", right: "In conclusion, the new law creates serious difficulties for small businesses.",
            why: {
              en: "The meaning is fine, but the register is wrong: idioms like this one do not belong in formal writing.",
              ru: "Смысл верный, но стиль не тот: такие идиомы не место в формальном письме.",
              uz: "Ma’no to‘g‘ri, lekin uslub noto‘g‘ri: bunday iboralar rasmiy yozuvda ishlatilmaydi.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-idioms-e1", kind: "mc", instr: CHOOSE,
          prompt: "“My parents and I don't see eye to eye about my studies.” This means…",
          options: ["We disagree about my studies.", "We never look at each other.", "We have the same plan.", "We study together."], answer: 0,
          wrong: { 2: { en: "That would be “we see eye to eye”, without don't.", ru: "Это было бы «we see eye to eye», без don't.", uz: "Bu «we see eye to eye» bo‘lardi, don't siz." } },
          hint: { en: "eye to eye = the same opinion.", ru: "eye to eye — одинаковое мнение.", uz: "eye to eye — bir xil fikr." },
          why: { en: "see eye to eye = agree; don't see eye to eye = disagree.", ru: "see eye to eye — соглашаться; don't see eye to eye — не соглашаться.", uz: "see eye to eye — rozi bo‘lmoq; don't see eye to eye — rozi bo‘lmaslik." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-idioms-e2", kind: "mc", instr: CHOOSE,
          prompt: "Aziz bought a ticket for the singing competition, but on Saturday morning he decided not to go because he was too nervous. He…",
          options: ["got cold feet", "was over the moon", "broke the ice", "hit it off"], answer: 0,
          wrong: { 1: { en: "be over the moon is about great happiness, not fear.", ru: "be over the moon — о большом счастье, а не о страхе.", uz: "be over the moon — katta xursandchilik haqida, qo‘rquv haqida emas." } },
          hint: { en: "Which idiom is about sudden fear before a plan?", ru: "Какая идиома о внезапном страхе перед задуманным?", uz: "Qaysi ibora rejadan oldingi to‘satdan qo‘rquv haqida?" },
          why: { en: "get cold feet = become too nervous to do what you planned.", ru: "get cold feet — испугаться и передумать.", uz: "get cold feet — yuragi dov bermay qolmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-idioms-e3", kind: "mc", instr: CHOOSE,
          prompt: "You are writing a formal report. Which sentence should you NOT write?",
          options: ["Train delays are a real pain in the neck.", "Train delays cause serious problems.", "Passengers are unhappy about the delays.", "The delays have increased this year."], answer: 0,
          hint: { en: "Think about register, not about meaning.", ru: "Думайте о стиле, а не о смысле.", uz: "Ma’no haqida emas, uslub haqida o‘ylang." },
          why: { en: "a pain in the neck is informal and spoken; a report needs neutral language.", ru: "a pain in the neck — разговорное выражение; в отчёте нужен нейтральный язык.", uz: "a pain in the neck — so‘zlashuv iborasi; hisobotda betaraf til kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-idioms-e4", kind: "mc", instr: CHOOSE,
          prompt: "Complete the collocation: Could you ___ me a favour and post this letter?",
          options: ["do", "make", "give", "take"], answer: 0,
          wrong: { 1: { en: "make is the usual mistake here — favour goes with do.", ru: "make — типичная ошибка здесь: с favour используется do.", uz: "Bu yerda odatiy xato — make; favour bilan do ishlatiladi." } },
          hint: { en: "___ somebody a favour", ru: "___ somebody a favour", uz: "___ somebody a favour" },
          why: { en: "The fixed collocation is do somebody a favour.", ru: "Устойчивое сочетание — do somebody a favour.", uz: "Barqaror birikma — do somebody a favour." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-idioms-e5", kind: "fill", instr: ONE_WORD,
          prompt: "Timur was ___ the moon when his team won the cup.",
          answer: ["over"],
          tr: { ru: "Тимур был на седьмом небе, когда его команда выиграла кубок.", uz: "Jamoasi kubokni yutganda Temur juda xursand bo‘ldi." },
          hint: { en: "Not on, not under.", ru: "Не on и не under.", uz: "on ham, under ham emas." },
          why: { en: "be over the moon = be extremely happy.", ru: "be over the moon — быть в восторге.", uz: "be over the moon — nihoyatda xursand bo‘lmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-idioms-e6", kind: "fill", instr: ONE_WORD,
          prompt: "Somebody told a funny story to break the ___ at the start of the meeting.",
          answer: ["ice"],
          tr: { ru: "Кто-то рассказал смешную историю, чтобы разрядить обстановку в начале встречи.", uz: "Kimdir uchrashuv boshida muhitni yumshatish uchun kulgili voqea aytdi." },
          hint: { en: "Something cold that you break.", ru: "Что-то холодное, что «разбивают».", uz: "«Sindiriladigan» sovuq narsa." },
          why: { en: "break the ice = help people relax when they first meet.", ru: "break the ice — помочь людям расслабиться при первом знакомстве.", uz: "break the ice — birinchi tanishuvda odamlarni erkin his qildirmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-idioms-e7", kind: "fill", instr: WORDS,
          prompt: "We met at a wedding in Samarkand and ___ in touch ever since.",
          answer: ["have kept", "we have kept", "have stayed"],
          tr: { ru: "Мы познакомились на свадьбе в Самарканде и с тех пор поддерживаем связь.", uz: "Biz Samarqanddagi to‘yda tanishdik va o‘shandan beri aloqadamiz." },
          hint: { en: "ever since needs the present perfect.", ru: "ever since требует Present Perfect.", uz: "ever since Present Perfect talab qiladi." },
          why: { en: "keep in touch + present perfect for something that started in the past and continues.", ru: "keep in touch + Present Perfect — действие началось в прошлом и продолжается.", uz: "keep in touch + Present Perfect — o‘tmishda boshlanib, davom etayotgan holat." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-idioms-e8", kind: "match", instr: MATCH_MEANING,
          pairs: [
            { en: "hit it off", m: { en: "like each other immediately", ru: "сразу понравиться друг другу", uz: "darhol bir-biriga yoqib qolmoq" } },
            { en: "get cold feet", m: { en: "become too nervous to go through with a plan", ru: "испугаться и не решиться на задуманное", uz: "rejani amalga oshirishga yuragi dov bermay qolmoq" } },
            { en: "a pain in the neck", m: { en: "something or somebody annoying", ru: "что-то или кто-то раздражающий", uz: "jahlni chiqaradigan narsa yoki odam" } },
            { en: "be over the moon", m: { en: "be extremely happy", ru: "быть в восторге", uz: "nihoyatda xursand bo‘lmoq" } },
            { en: "see eye to eye", m: { en: "agree with somebody", ru: "соглашаться с кем-то", uz: "kimdir bilan fikri bir xil bo‘lmoq" } },
          ],
          hint: { en: "Two of the five are about feelings, two about people, one about agreement.", ru: "Два из пяти о чувствах, два о людях, одно о согласии.", uz: "Beshtadan ikkitasi his-tuyg‘u, ikkitasi odamlar, bittasi kelishuv haqida." },
          why: { en: "The words of an idiom do not explain the meaning, so each one must be learned whole.", ru: "Слова идиомы не объясняют её значение, поэтому каждую надо учить целиком.", uz: "Ibora so‘zlari uning ma’nosini tushuntirmaydi, shuning uchun har birini butunligicha yodlash kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-idioms-e9", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences use the idiom correctly?",
          options: [
            "We don't see eye to eye about politics.",
            "Loud chewing gets on my nerves.",
            "She was over the moon about the job.",
            "He got cold foot before the interview.",
            "Can you make me a favour?",
          ],
          answer: [0, 1, 2],
          hint: { en: "Check the exact words: feet or foot? do or make?", ru: "Проверьте точные слова: feet или foot? do или make?", uz: "Aniq so‘zlarni tekshiring: feet yoki foot? do yoki make?" },
          why: { en: "Idioms and collocations are fixed: get cold feet (plural) and do somebody a favour.", ru: "Идиомы и коллокации неизменны: get cold feet (мн. ч.) и do somebody a favour.", uz: "Iboralar va birikmalar o‘zgarmas: get cold feet (ko‘plikda) va do somebody a favour." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-idioms-e10", kind: "order", instr: ORDER,
          words: ["My", "little", "brother", "gets", "on", "my", "nerves."],
          tr: { ru: "Мой младший брат действует мне на нервы.", uz: "Kichik ukam asabimga tegadi." },
          hint: { en: "get on + possessive + nerves", ru: "get on + притяжательное местоимение + nerves", uz: "get on + egalik olmoshi + nerves" },
          why: { en: "get on somebody's nerves — nerves is always plural.", ru: "get on somebody's nerves — nerves всегда во множественном числе.", uz: "get on somebody's nerves — nerves doim ko‘plikda." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-idioms-e11", kind: "order", instr: ORDER_Q,
          words: ["Do", "you", "see", "eye", "to", "eye", "with", "your", "boss?"],
          tr: { ru: "Вы сходитесь во мнениях с начальником?", uz: "Rahbaringiz bilan fikringiz bir joydan chiqadimi?" },
          hint: { en: "see eye to eye WITH somebody", ru: "see eye to eye WITH somebody", uz: "see eye to eye WITH somebody" },
          why: { en: "The person comes after with: see eye to eye with somebody.", ru: "Человек идёт после with: see eye to eye with somebody.", uz: "Odam with dan keyin keladi: see eye to eye with somebody." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-idioms-e12", kind: "fix", instr: FIX,
          sentence: "We don't see eye in eye about money.", at: 4, answer: ["to"],
          hint: { en: "eye ___ eye", ru: "eye ___ eye", uz: "eye ___ eye" },
          why: { en: "The idiom is see eye to eye; the words never change.", ru: "Идиома — see eye to eye; слова не меняются.", uz: "Ibora — see eye to eye; so‘zlar o‘zgarmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-idioms-e13", kind: "fix", instr: FIX,
          sentence: "His constant questions get on my nerve.", at: 6, answer: ["nerves"],
          hint: { en: "One nerve or many?", ru: "Один нерв или много?", uz: "Bitta asabmi yoki ko‘pmi?" },
          why: { en: "get on somebody's nerves always uses the plural.", ru: "В get on somebody's nerves всегда множественное число.", uz: "get on somebody's nerves da doim ko‘plik ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-idioms-e14", kind: "dict", instr: DICT,
          say: "They hit it off at the very first meeting.",
          answer: ["They hit it off at the very first meeting.", "They hit it off at the very first meeting"],
          hint: { en: "Three short words after They: hit, it, off.", ru: "После They три коротких слова: hit, it, off.", uz: "They dan keyin uchta qisqa so‘z: hit, it, off." },
          why: { en: "hit it off keeps the word it inside the idiom — you cannot leave it out.", ru: "В hit it off слово it — часть идиомы, его нельзя убрать.", uz: "hit it off da it so‘zi iboraning qismi, uni tashlab bo‘lmaydi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then use three of these idioms to talk about real people you know, keeping the words exactly the same.",
          ru: "Послушайте и повторите. Затем расскажите с помощью трёх идиом о реальных знакомых, не меняя в них ни слова.",
          uz: "Tinglang va takrorlang. So‘ng bu iboralardan uchtasini ishlatib, tanigan odamlaringiz haqida gapiring, so‘zlarini aynan saqlagan holda.",
        },
        lines: [
          { voice: "f", text: "We hit it off the moment we met.", tr: { ru: "Мы сразу поладили, как только познакомились.", uz: "Tanishganimiz zahoti chiqishib ketdik." } },
          { voice: "m", text: "I was over the moon when I heard the news.", tr: { ru: "Я был на седьмом небе, когда услышал новость.", uz: "Xabarni eshitganimda juda xursand bo‘ldim." } },
          { voice: "f2", text: "My neighbour's dog gets on my nerves every night.", tr: { ru: "Собака соседа действует мне на нервы каждую ночь.", uz: "Qo‘shnimning iti har kecha asabimga tegadi." } },
          { voice: "m2", text: "We don't always see eye to eye, but we never have a row.", tr: { ru: "Мы не всегда сходимся во мнениях, но никогда не ссоримся.", uz: "Fikrimiz doim ham bir joydan chiqavermaydi, lekin hech qachon janjallashmaymiz." } },
          { voice: "f", text: "Could you do me a favour and keep in touch?", tr: { ru: "Можешь оказать мне услугу и не пропадать?", uz: "Bir yaxshilik qilib, aloqada bo‘lib turolasanmi?" } },
        ],
      },
      {
        t: "write", min: 110,
        prompt: {
          en: "Write an informal message to a friend (110–140 words) about meeting somebody new — at a new school, a new job or a family event. Say how you felt before, how the first conversation started, how you got on, and one thing that annoys you a little. Use at least five idioms or collocations from this lesson.",
          ru: "Напишите неформальное сообщение другу (110–140 слов) о знакомстве с новым человеком — в новой школе, на новой работе или на семейном празднике. Расскажите, что вы чувствовали до, как начался первый разговор, как вы поладили и что вас немного раздражает. Используйте минимум пять идиом или коллокаций из урока.",
          uz: "Do‘stingizga norasmiy xabar yozing (110–140 so‘z): yangi maktab, yangi ish yoki oilaviy tadbirda yangi odam bilan tanishganingiz haqida. Oldin o‘zingizni qanday his qilganingizni, birinchi suhbat qanday boshlanganini, qanday chiqishganingizni va sizni biroz bezovta qiladigan bir narsani yozing. Darsdagi kamida beshta ibora yoki birikmani ishlating.",
        },
        tips: [
          { en: "This is informal writing, so idioms are exactly right here. Save the neutral words for essays.", ru: "Это неформальное письмо, поэтому идиомы здесь уместны. Нейтральные слова оставьте для эссе.", uz: "Bu norasmiy yozuv, shuning uchun iboralar bu yerda o‘rinli. Betaraf so‘zlarni insholar uchun saqlang." },
          { en: "Keep every word of the idiom: over the moon, cold feet, eye to eye, on my nerves.", ru: "Сохраняйте каждое слово идиомы: over the moon, cold feet, eye to eye, on my nerves.", uz: "Iboraning har bir so‘zini saqlang: over the moon, cold feet, eye to eye, on my nerves." },
          { en: "Start with Hi / Hey and finish with Write soon or Let's keep in touch.", ru: "Начните с Hi / Hey, а закончите Write soon или Let's keep in touch.", uz: "Hi / Hey bilan boshlang va Write soon yoki Let's keep in touch bilan yakunlang." },
        ],
        model: "Hi Olga,\n\nI finally started at the language school on Monday, and I have to tell you about it. On Sunday night I nearly got cold feet — I was sure I would be the oldest person in the class and that nobody would talk to me.\n\nIn the end it was fine. The teacher broke the ice by asking everyone to describe their worst journey to work, which made us all laugh. I hit it off with a girl called Nigora who sits next to me; we have a lot in common and we have already made friends with half the class.\n\nThe only pain in the neck is the homework — three hours every evening, which gets on my nerves a bit. But I was over the moon when I understood the whole first lesson.\n\nLet's keep in touch,\nMadina",
        modelTr: {
          ru: "Привет, Ольга! В понедельник я наконец начала учиться в языковой школе и должна тебе об этом рассказать. В воскресенье вечером я чуть не струсила: была уверена, что окажусь самой старшей в группе и со мной никто не будет разговаривать. В итоге всё прошло хорошо. Преподаватель разрядил обстановку, попросив всех описать самую ужасную дорогу на работу, и мы все смеялись. Я сразу поладила с девушкой по имени Нигора, которая сидит рядом; у нас много общего, и мы уже подружились с половиной группы. Единственная морока — домашние задания: по три часа каждый вечер, это немного действует на нервы. Но я была на седьмом небе, когда поняла весь первый урок. Будем на связи, Мадина.",
          uz: "Salom, Olga! Nihoyat dushanba kuni til maktabida o‘qishni boshladim va bu haqda senga aytishim kerak. Yakshanba kechasi yuragim dov bermay qolayozdi — guruhdagi eng kattasi men bo‘laman va men bilan hech kim gaplashmaydi deb o‘ylagandim. Oxir-oqibat hammasi yaxshi bo‘ldi. O‘qituvchi hammadan ishga borgandagi eng yomon yo‘lini aytib berishni so‘rab, muhitni yumshatdi va biz kulib yubordik. Yonimda o‘tiradigan Nigora ismli qiz bilan darhol chiqishib ketdim; ko‘p umumiy narsamiz bor va allaqachon guruhning yarmi bilan do‘stlashib oldik. Yagona jonga tegadigan narsa — uy vazifasi: har kecha uch soat, bu biroz asabimga tegadi. Lekin birinchi darsning hammasini tushunganimda juda xursand bo‘ldim. Aloqada bo‘laylik, Madina.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-idioms-q1", kind: "mc", instr: CHOOSE,
        prompt: "“The two cousins hit it off straight away.” This means…",
        options: ["They liked each other immediately.", "They had a fight.", "They left early.", "They did not speak."], answer: 0,
        wrong: { 1: { en: "hit here has nothing to do with hitting a person.", ru: "hit здесь не имеет отношения к удару.", uz: "Bu yerdagi hit urish bilan bog‘liq emas." } },
        hint: { en: "An idiom about a first meeting.", ru: "Идиома о первом знакомстве.", uz: "Birinchi tanishuv haqidagi ibora." },
        why: { en: "hit it off = like each other from the first minute.", ru: "hit it off — сразу понравиться друг другу.", uz: "hit it off — birinchi daqiqadanoq bir-biriga yoqib qolmoq." },
      },
      {
        id: "b1-idioms-q2", kind: "fill", instr: ONE_WORD,
        prompt: "She got cold ___ and cancelled the interview.",
        answer: ["feet"],
        tr: { ru: "Она струсила и отменила собеседование.", uz: "U yuragi dov bermay, suhbatni bekor qildi." },
        hint: { en: "Plural, not singular.", ru: "Множественное число, не единственное.", uz: "Ko‘plikda, birlikda emas." },
        why: { en: "get cold feet — always feet, never «foot».", ru: "get cold feet — всегда feet, никогда «foot».", uz: "get cold feet — doim feet, hech qachon «foot» emas." },
      },
      {
        id: "b1-idioms-q3", kind: "fix", instr: FIX,
        sentence: "Could you make me a favour and wait here?", at: 2, answer: ["do"],
        hint: { en: "___ somebody a favour", ru: "___ somebody a favour", uz: "___ somebody a favour" },
        why: { en: "The collocation is do somebody a favour.", ru: "Устойчивое сочетание — do somebody a favour.", uz: "Barqaror birikma — do somebody a favour." },
      },
      {
        id: "b1-idioms-q4", kind: "mc", instr: CHOOSE,
        prompt: "In which situation should you avoid idioms like “a pain in the neck”?",
        options: ["a formal letter of application", "a message to a close friend", "a conversation at lunch", "a speaking exam about your family"], answer: 0,
        wrong: { 3: { en: "In a speaking exam natural idioms usually help you.", ru: "На устном экзамене естественные идиомы обычно помогают.", uz: "Og‘zaki imtihonda tabiiy iboralar odatda foyda beradi." } },
        hint: { en: "Which one is formal writing?", ru: "Что из этого — формальное письмо?", uz: "Bulardan qaysi biri rasmiy yozuv?" },
        why: { en: "Idioms of this kind are informal and spoken; a formal application needs neutral language.", ru: "Такие идиомы разговорные; в формальном заявлении нужен нейтральный язык.", uz: "Bunday iboralar so‘zlashuv uslubida; rasmiy arizada betaraf til kerak." },
      },
      {
        id: "b1-idioms-q5", kind: "mc", instr: BEST,
        prompt: "After the exam results, Dilnoza was ___ the moon.",
        options: ["over", "on", "under", "above"], answer: 0,
        wrong: { 3: { en: "above is logical but it is not the idiom.", ru: "above логично, но это не идиома.", uz: "above mantiqiy, lekin bu ibora emas." } },
        hint: { en: "Only one preposition is possible in this idiom.", ru: "В этой идиоме возможен только один предлог.", uz: "Bu iborada faqat bitta predlog mumkin." },
        why: { en: "be over the moon = be extremely happy.", ru: "be over the moon — быть в восторге.", uz: "be over the moon — nihoyatda xursand bo‘lmoq." },
      },
    ],
  },
  {
    id: "b1-people-listen", level: "b1", unit: "b1-u17", title: "Listening: family stories",
    mins: 15, skills: ["listening", "vocabulary", "speaking"],
    goal: {
      en: "You will be able to follow three short monologues in which people describe a relative who shaped them, catch the key facts (who, what, when), and hear the speaker's attitude and feeling — proud, grateful, amused or sad.",
      ru: "Вы научитесь понимать три коротких монолога, в которых люди рассказывают о родственнике, повлиявшем на них, улавливать главные факты (кто, что, когда) и слышать отношение и чувства говорящего — гордость, благодарность, иронию или грусть.",
      uz: "Siz odamlar o‘ziga ta’sir ko‘rsatgan qarindoshi haqida gapiradigan uchta qisqa monologni tushunishni, asosiy faktlarni (kim, nima, qachon) ilg‘ab olishni va so‘zlovchining munosabati hamda hissiyotini — faxr, minnatdorlik, hazil yoki qayg‘uni — eshitishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How a short personal monologue is built", ru: "Как устроен короткий рассказ о себе", uz: "Qisqa shaxsiy hikoya qanday tuzilgan" },
        body: {
          en: "When somebody tells the story of an important person in their life, the monologue almost always follows the same shape. First comes the relationship: my grandfather, my aunt Vera, my older brother. Then comes the time and the situation: when I was eight, after my mother got ill, for three years. Then come one or two concrete memories, usually in the past simple. At the end comes the point — why this person matters now, often in the present: he is still the person I ask for advice. If you know this shape, you can predict what is coming and you do not panic when you miss a word. Before you listen, read the questions; while you listen, write only short notes (who, what, when, feeling); after the first listening, compare and listen again.",
          ru: "Когда человек рассказывает о важном для него человеке, монолог почти всегда строится одинаково. Сначала — степень родства: my grandfather, my aunt Vera, my older brother. Затем время и ситуация: when I was eight, after my mother got ill, for three years. Потом одно-два конкретных воспоминания, обычно в Past Simple. В конце — вывод: почему этот человек важен сейчас, часто в настоящем времени: he is still the person I ask for advice. Если вы знаете эту схему, вы предугадываете, что будет дальше, и не паникуете, пропустив слово. До прослушивания прочитайте вопросы; во время — пишите только короткие пометки (кто, что, когда, чувство); после первого прослушивания сравните и послушайте ещё раз.",
          uz: "Odam o‘zi uchun muhim bo‘lgan inson haqida gapirganda, monolog deyarli doim bir xil tuzilishga ega bo‘ladi. Avval qarindoshlik: my grandfather, my aunt Vera, my older brother. Keyin vaqt va vaziyat: when I was eight, after my mother got ill, for three years. So‘ng bitta-ikkita aniq xotira, odatda Past Simple da. Oxirida xulosa: bu odam nega hozir ham muhim, ko‘pincha hozirgi zamonda: he is still the person I ask for advice. Bu tuzilishni bilsangiz, keyin nima kelishini oldindan sezasiz va bitta so‘zni o‘tkazib yuborsangiz ham sarosimaga tushmaysiz. Tinglashdan oldin savollarni o‘qing; tinglash paytida faqat qisqa belgi qo‘ying (kim, nima, qachon, qanday his); birinchi tinglashdan keyin solishtiring va yana tinglang.",
        },
        rules: [
          {
            en: "Shape: relationship → time and situation → one or two memories → why it matters now.",
            ru: "Схема: родство → время и ситуация → одно-два воспоминания → почему это важно сейчас.",
            uz: "Tuzilish: qarindoshlik → vaqt va vaziyat → bitta-ikkita xotira → nega bu hozir muhim.",
          },
          {
            en: "Note only four things: WHO · WHAT · WHEN · FEELING. Full sentences take too long.",
            ru: "Записывайте только четыре вещи: КТО · ЧТО · КОГДА · ЧУВСТВО. Полные предложения писать некогда.",
            uz: "Faqat to‘rt narsani yozing: KIM · NIMA · QACHON · QANDAY HIS. To‘liq gap yozishga vaqt yetmaydi.",
          },
          {
            en: "Missing one word is normal. Keep listening — the speaker usually says the same idea again in other words.",
            ru: "Пропустить слово — нормально. Слушайте дальше: говорящий обычно повторяет ту же мысль другими словами.",
            uz: "Bitta so‘zni o‘tkazib yuborish normal holat. Tinglashda davom eting: so‘zlovchi odatda o‘sha fikrni boshqa so‘zlar bilan takrorlaydi.",
          },
        ],
        pattern: "WHO → WHEN → WHAT HAPPENED → WHY IT MATTERS",
      },
      {
        t: "explain",
        head: { en: "Hearing attitude and feeling", ru: "Как услышать отношение и чувства", uz: "Munosabat va hissiyotni qanday eshitish" },
        body: {
          en: "Facts are only half of a personal story; the other half is how the speaker feels about them. Listen for three clues. First, the words themselves: I'll never forget, what I admire most, I still miss her, I'm so grateful, to be honest, it still makes me laugh. Second, adjectives with a clear value: strict, generous, patient, stubborn, bad-tempered. Third, the voice: a proud speaker slows down and stresses key words; an amused speaker laughs slightly; a sad speaker goes quieter. Be careful with mixed feelings. Many people describe a difficult relative with love: He was impossible, but I owe him everything. If you only hear impossible, you get the attitude wrong.",
          ru: "Факты — лишь половина личного рассказа; вторая половина — как говорящий к ним относится. Слушайте три подсказки. Во-первых, сами слова: I'll never forget, what I admire most, I still miss her, I'm so grateful, to be honest, it still makes me laugh. Во-вторых, прилагательные с ясной оценкой: strict, generous, patient, stubborn, bad-tempered. В-третьих, голос: гордый говорящий замедляется и выделяет ключевые слова; весёлый слегка смеётся; грустный говорит тише. Осторожнее со смешанными чувствами. Многие говорят о сложном родственнике с любовью: He was impossible, but I owe him everything. Если вы услышите только impossible, вы неверно поймёте отношение.",
          uz: "Faktlar — shaxsiy hikoyaning faqat yarmi; ikkinchi yarmi — so‘zlovchining ularga munosabati. Uchta ishoraga quloq soling. Birinchidan, so‘zlarning o‘ziga: I'll never forget, what I admire most, I still miss her, I'm so grateful, to be honest, it still makes me laugh. Ikkinchidan, aniq baho beruvchi sifatlarga: strict, generous, patient, stubborn, bad-tempered. Uchinchidan, ovozga: faxrlanayotgan so‘zlovchi sekinlashadi va muhim so‘zlarni ajratadi; hazilkash biroz kuladi; qayg‘uli odam pastroq ovozda gapiradi. Aralash his-tuyg‘ularga ehtiyot bo‘ling. Ko‘pchilik murakkab qarindoshi haqida mehr bilan gapiradi: He was impossible, but I owe him everything. Agar faqat impossible ni eshitsangiz, munosabatni noto‘g‘ri tushunasiz.",
        },
        rules: [
          {
            en: "Grateful: I'm so grateful, I owe him everything, thanks to her…",
            ru: "Благодарность: I'm so grateful, I owe him everything, thanks to her…",
            uz: "Minnatdorlik: I'm so grateful, I owe him everything, thanks to her…",
          },
          {
            en: "Proud: what I admire most, she never gave up, he built it himself.",
            ru: "Гордость: what I admire most, she never gave up, he built it himself.",
            uz: "Faxr: what I admire most, she never gave up, he built it himself.",
          },
          {
            en: "Amused: it still makes me laugh, he drove us mad, honestly! · Sad: I still miss…, I wish he could see…",
            ru: "Весёлое, с улыбкой: it still makes me laugh, he drove us mad, honestly! · Грусть: I still miss…, I wish he could see…",
            uz: "Hazil bilan: it still makes me laugh, he drove us mad, honestly! · Qayg‘u: I still miss…, I wish he could see…",
          },
          {
            en: "but after a negative adjective usually turns the whole sentence positive: He was strict, but he was always fair.",
            ru: "but после отрицательного прилагательного обычно делает всё предложение положительным: He was strict, but he was always fair.",
            uz: "Salbiy sifatdan keyingi but odatda butun gapni ijobiy qiladi: He was strict, but he was always fair.",
          },
        ],
        pattern: "fact + feeling word + voice = the speaker's attitude",
      },
      {
        t: "listen", title: "The person who made me who I am",
        intro: {
          en: "Three people answer the same question: “Which relative shaped you most?” Listen for who the person is, what they did, and how the speaker feels about them. The speakers and their stories are invented for this lesson.",
          ru: "Три человека отвечают на один вопрос: «Какой родственник повлиял на вас сильнее всего?» Слушайте, кто этот человек, что он сделал и что говорящий к нему чувствует. Говорящие и их истории придуманы для этого урока.",
          uz: "Uch kishi bir savolga javob beradi: «Qaysi qarindoshingiz sizga eng ko‘p ta’sir qilgan?» Bu odam kimligi, nima qilgani va so‘zlovchi unga nima his qilishiga quloq soling. So‘zlovchilar va ularning hikoyalari shu dars uchun o‘ylab topilgan.",
        },
        lines: [
          {
            who: "Aziz", voice: "m",
            text: "For me it was my grandfather. He drove trains out of Tashkent for thirty-one years, and when I was small he took me to the station almost every Sunday. He was strict — we had to be quiet, we had to be on time, and he never let us touch anything without asking. But he was unbelievably patient. When I broke the radio in his kitchen, he didn't shout; he put it on the table and we repaired it together, piece by piece, over two afternoons. I still fix everything in our flat myself. Honestly, I think I owe him my whole career, because I'm an engineer now.",
            tr: {
              ru: "Для меня это дедушка. Он тридцать один год водил поезда из Ташкента, и, когда я был маленьким, почти каждое воскресенье брал меня на вокзал. Он был строгим: нам надо было вести себя тихо, приходить вовремя, и он никогда не разрешал ничего трогать без спроса. Но он был невероятно терпеливым. Когда я сломал радио у него на кухне, он не кричал: он положил его на стол, и мы чинили его вместе, деталь за деталью, два вечера подряд. Я до сих пор сам чиню всё в нашей квартире. Честно говоря, я думаю, что обязан ему всей своей профессией, ведь сейчас я инженер.",
              uz: "Men uchun bu bobom. U o‘ttiz bir yil Toshkentdan poyezd haydagan va men kichkinaligimda deyarli har yakshanba meni vokzalga olib borardi. U qattiqqo‘l edi: biz jim turishimiz, o‘z vaqtida kelishimiz kerak edi va u so‘ramasdan hech narsaga tegishga ruxsat bermasdi. Lekin u nihoyatda sabrli edi. Men uning oshxonasidagi radioni sindirib qo‘yganimda, u baqirmadi; radioni stolga qo‘ydi va biz uni ikki kun davomida birga, bo‘lak-bo‘lak qilib tuzatdik. Men hozir ham kvartiramizdagi hamma narsani o‘zim tuzataman. Rostini aytsam, butun kasbim uchun undan qarzdorman deb o‘ylayman, chunki men hozir muhandisman.",
            },
          },
          {
            who: "Olga", voice: "f",
            text: "My aunt Vera, definitely. My mother was in hospital for most of one winter, and Aunt Vera moved into our flat and brought up my brother and me for five months. She wasn't rich at all, but she was the most generous person I've ever met — she bought us books instead of sweets, and she sat with me every evening while I did my maths. It was her idea that I should study medicine. I still miss her terribly; she died four years ago. What I admire most is that she never once told us how hard it was for her.",
            tr: {
              ru: "Конечно, тётя Вера. Моя мама почти всю зиму пролежала в больнице, и тётя Вера переехала к нам и пять месяцев растила меня и брата. Она была совсем небогата, но это самый щедрый человек, которого я встречала: она покупала нам книги вместо конфет и каждый вечер сидела со мной, пока я делала математику. Это была её идея, чтобы я пошла в медицину. Мне её ужасно не хватает: она умерла четыре года назад. Больше всего я восхищаюсь тем, что она ни разу не сказала нам, как ей было тяжело.",
              uz: "Albatta, Vera xolam. Onam bir qishning ko‘p qismini kasalxonada o‘tkazdi va Vera xolam bizning uyga ko‘chib kelib, besh oy davomida ukam bilan meni tarbiyaladi. U umuman boy emasdi, lekin men uchratgan eng saxiy odam edi — bizga shirinlik o‘rniga kitob olib berardi va men matematika qilayotganimda har oqshom yonimda o‘tirardi. Tibbiyotga kirishim uning g‘oyasi edi. Men uni hamon qattiq sog‘inaman; u to‘rt yil oldin vafot etdi. Eng ko‘p qoyil qoladigan jihatim — u bizga o‘ziga qanchalik og‘ir bo‘lganini bir marta ham aytmadi.",
            },
          },
          {
            who: "Madina", voice: "f2",
            text: "Mine is my older brother Jahongir, which surprises everybody, because we fought constantly. He's eight years older and incredibly stubborn. When I was fifteen we fell out about my university choice and didn't speak for nearly a year — he thought I was wasting my talent, and I thought he was a pain in the neck. In the end he came to my first exhibition without telling anybody, stood at the back, and bought the smallest painting. It still makes me laugh. We don't see eye to eye about anything, but if I phone him at two in the morning, he answers.",
            tr: {
              ru: "У меня это старший брат Джахонгир, и это всех удивляет, потому что мы постоянно ссорились. Он на восемь лет старше и невероятно упрямый. Когда мне было пятнадцать, мы поссорились из-за выбора университета и почти год не разговаривали: он считал, что я зря трачу свой талант, а я считала его занозой. В итоге он пришёл на мою первую выставку, никому не сказав, встал в дальнем углу и купил самую маленькую картину. Меня это до сих пор смешит. Мы ни в чём не сходимся во мнениях, но если я позвоню ему в два часа ночи, он ответит.",
              uz: "Menikisi — akam Jahongir, bu hammani hayron qoldiradi, chunki biz tinmay janjallashardik. U mendan sakkiz yosh katta va nihoyatda qaysar. O‘n besh yoshimda universitet tanlash masalasida janjallashib, qariyb bir yil gaplashmadik — u mening iste’dodimni behuda sarflayapman deb o‘ylardi, men esa uni jonga tegadigan odam deb bilardim. Oxir-oqibat u hech kimga aytmasdan birinchi ko‘rgazmamga keldi, orqa tomonda turdi va eng kichik suratni sotib oldi. Bu hamon meni kuldiradi. Hech bir masalada fikrimiz bir joydan chiqmaydi, lekin kechasi soat ikkida qo‘ng‘iroq qilsam, u javob beradi.",
            },
          },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "He drove trains out of Tashkent for thirty-one years.", tr: { ru: "Он тридцать один год водил поезда из Ташкента.", uz: "U o‘ttiz bir yil Toshkentdan poyezd haydagan." }, hl: "for thirty-one years" },
          {
            en: "He was strict, but he was unbelievably patient.", tr: { ru: "Он был строгим, но невероятно терпеливым.", uz: "U qattiqqo‘l edi, lekin nihoyatda sabrli edi." }, hl: "strict, but",
            note: {
              en: "but after a negative word usually signals a positive attitude overall.",
              ru: "but после «минусового» слова обычно говорит об общем положительном отношении.",
              uz: "Salbiy so‘zdan keyingi but odatda umumiy ijobiy munosabatni bildiradi.",
            },
          },
          { en: "Honestly, I think I owe him my whole career.", tr: { ru: "Честно говоря, думаю, я обязан ему всей своей карьерой.", uz: "Rostini aytsam, butun kasbim uchun undan qarzdorman deb o‘ylayman." }, hl: "I owe him" },
          { en: "Aunt Vera moved into our flat and brought up my brother and me.", tr: { ru: "Тётя Вера переехала к нам и вырастила меня и брата.", uz: "Vera xolam uyimizga ko‘chib kelib, ukam bilan meni tarbiyaladi." }, hl: "brought up" },
          { en: "She wasn't rich at all, but she was the most generous person I've ever met.", tr: { ru: "Она была совсем небогата, но это самый щедрый человек, которого я встречала.", uz: "U umuman boy emasdi, lekin men uchratgan eng saxiy odam edi." }, hl: "the most generous person" },
          {
            en: "I still miss her terribly.", tr: { ru: "Мне её до сих пор ужасно не хватает.", uz: "Men uni hamon qattiq sog‘inaman." }, hl: "still miss her",
            note: {
              en: "miss takes a direct object: I miss her, not «I miss for her».",
              ru: "После miss идёт прямое дополнение: I miss her, а не «I miss for her».",
              uz: "miss dan keyin to‘g‘ridan-to‘g‘ri to‘ldiruvchi keladi: I miss her, «I miss for her» emas.",
            },
          },
          { en: "What I admire most is that she never complained.", tr: { ru: "Больше всего я восхищаюсь тем, что она никогда не жаловалась.", uz: "Men eng ko‘p qoyil qoladigan jihati — u hech qachon shikoyat qilmagani." }, hl: "What I admire most" },
          { en: "He's eight years older and incredibly stubborn.", tr: { ru: "Он на восемь лет старше и невероятно упрямый.", uz: "U mendan sakkiz yosh katta va nihoyatda qaysar." }, hl: "eight years older" },
          { en: "We fell out about my university choice and didn't speak for nearly a year.", tr: { ru: "Мы поссорились из-за выбора университета и почти год не разговаривали.", uz: "Universitet tanlash masalasida janjallashib, qariyb bir yil gaplashmadik." }, hl: "fell out about" },
          { en: "We don't see eye to eye about anything, but he always answers my calls.", tr: { ru: "Мы ни в чём не сходимся во мнениях, но он всегда отвечает на мои звонки.", uz: "Hech bir masalada fikrimiz bir joydan chiqmaydi, lekin u doim qo‘ng‘irog‘imga javob beradi." }, hl: "see eye to eye" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "strict", ipa: "/strɪkt/", pos: "adjective",
            def: { en: "making people obey rules and not allowing bad behaviour", ru: "требующий соблюдения правил, не допускающий плохого поведения; строгий", uz: "qoidalarga rioya qilishni talab qiladigan, yomon xulqqa yo‘l qo‘ymaydigan; qattiqqo‘l" },
            tr: { ru: "строгий", uz: "qattiqqo‘l" },
            ex: "My grandfather was strict about being on time.", exTr: { ru: "Дедушка был строг насчёт пунктуальности.", uz: "Bobom o‘z vaqtida kelish masalasida qattiqqo‘l edi." },
          },
          {
            w: "patient", ipa: "/ˈpeɪ.ʃənt/", pos: "adjective",
            def: { en: "able to wait or to explain something many times without getting angry", ru: "умеющий ждать или объяснять много раз, не злясь; терпеливый", uz: "kuta oladigan yoki jahli chiqmay ko‘p marta tushuntira oladigan; sabrli" },
            tr: { ru: "терпеливый", uz: "sabrli" },
            ex: "A patient teacher explains the same rule five times.", exTr: { ru: "Терпеливый учитель объясняет одно правило пять раз.", uz: "Sabrli o‘qituvchi bitta qoidani besh marta tushuntiradi." },
          },
          {
            w: "generous", ipa: "/ˈdʒen.ər.əs/", pos: "adjective",
            def: { en: "happy to give money, time or help to other people", ru: "охотно дающий другим деньги, время или помощь; щедрый", uz: "boshqalarga pul, vaqt yoki yordamni bajonidil beradigan; saxiy" },
            tr: { ru: "щедрый", uz: "saxiy" },
            ex: "She was generous with her time, not only with money.", exTr: { ru: "Она была щедра не только деньгами, но и временем.", uz: "U nafaqat puli bilan, balki vaqti bilan ham saxiy edi." },
          },
          {
            w: "bring up", ipa: "/ˌbrɪŋ ˈʌp/", pos: "phrasal verb (separable)",
            def: { en: "to look after a child until he or she is an adult", ru: "растить, воспитывать ребёнка до взрослого возраста", uz: "bolani voyaga yetgunicha tarbiyalamoq" },
            tr: { ru: "воспитывать", uz: "tarbiyalamoq" },
            ex: "Her aunt brought her up after her parents moved abroad.", exTr: { ru: "Тётя воспитала её после того, как родители уехали за границу.", uz: "Ota-onasi chet elga ketgach, uni xolasi tarbiyaladi." },
          },
          {
            w: "admire", ipa: "/ədˈmaɪər/", pos: "verb",
            def: { en: "to respect somebody very much for what they are or what they do", ru: "очень уважать человека за то, какой он или что он делает; восхищаться", uz: "odamni qanday ekani yoki qilgan ishi uchun juda hurmat qilmoq; qoyil qolmoq" },
            tr: { ru: "восхищаться", uz: "qoyil qolmoq" },
            ex: "I admire her for going back to university at forty.", exTr: { ru: "Я восхищаюсь тем, что она вернулась в университет в сорок лет.", uz: "Qirq yoshida universitetga qaytgani uchun unga qoyil qolaman." },
          },
          {
            w: "grateful", ipa: "/ˈɡreɪt.fəl/", pos: "adjective",
            def: { en: "feeling that you want to thank somebody for what they did", ru: "испытывающий желание поблагодарить за сделанное; благодарный", uz: "qilingan yaxshilik uchun rahmat aytgisi keladigan; minnatdor" },
            tr: { ru: "благодарный", uz: "minnatdor" },
            ex: "I'm grateful to my aunt for everything she did.", exTr: { ru: "Я благодарна тёте за всё, что она сделала.", uz: "Xolamga qilgan hamma ishi uchun minnatdorman." },
          },
          {
            w: "owe", ipa: "/əʊ/", pos: "verb",
            def: { en: "to have something only because of somebody's help; also to have to pay money back", ru: "иметь что-то только благодаря чужой помощи; также быть должным деньги", uz: "biror narsaga faqat birovning yordami tufayli ega bo‘lmoq; shuningdek, qarzdor bo‘lmoq" },
            tr: { ru: "быть обязанным", uz: "qarzdor bo‘lmoq" },
            ex: "I owe my grandfather my whole career.", exTr: { ru: "Своей карьерой я обязан дедушке.", uz: "Butun kasbim uchun bobomdan qarzdorman." },
          },
          {
            w: "miss", ipa: "/mɪs/", pos: "verb",
            def: { en: "to feel sad because somebody is not with you any more", ru: "грустить оттого, что человека больше нет рядом; скучать", uz: "odam endi yoningizda yo‘qligidan qayg‘urmoq; sog‘inmoq" },
            tr: { ru: "скучать по", uz: "sog‘inmoq" },
            ex: "I miss my grandmother every single day.", exTr: { ru: "Я скучаю по бабушке каждый день.", uz: "Buvimni har kuni sog‘inaman." },
          },
          {
            w: "complain", ipa: "/kəmˈpleɪn/", pos: "verb",
            def: { en: "to say that you are not happy about something", ru: "говорить, что чем-то недоволен; жаловаться", uz: "biror narsadan norozi ekanini aytmoq; shikoyat qilmoq" },
            tr: { ru: "жаловаться", uz: "shikoyat qilmoq" },
            ex: "She never complained about the extra work.", exTr: { ru: "Она никогда не жаловалась на лишнюю работу.", uz: "U qo‘shimcha ishdan hech qachon shikoyat qilmasdi." },
          },
          {
            w: "exhibition", ipa: "/ˌek.sɪˈbɪʃ.ən/", pos: "noun",
            def: { en: "an event where art or other objects are shown to the public", ru: "мероприятие, где искусство или другие предметы показывают публике; выставка", uz: "san’at asarlari yoki boshqa narsalar omma oldida ko‘rsatiladigan tadbir; ko‘rgazma" },
            tr: { ru: "выставка", uz: "ko‘rgazma" },
            ex: "Her first exhibition was in a small gallery in Bukhara.", exTr: { ru: "Её первая выставка прошла в маленькой галерее в Бухаре.", uz: "Uning birinchi ko‘rgazmasi Buxorodagi kichik galereyada bo‘lgan." },
          },
          {
            w: "role model", ipa: "/ˈrəʊl ˌmɒd.əl/", pos: "noun",
            def: { en: "a person other people try to be like", ru: "человек, на которого другие стараются быть похожими; пример для подражания", uz: "boshqalar o‘xshashga harakat qiladigan odam; o‘rnak" },
            tr: { ru: "пример для подражания", uz: "o‘rnak" },
            ex: "My aunt was my role model long before I understood why.", exTr: { ru: "Тётя была для меня примером задолго до того, как я поняла почему.", uz: "Xolam, nega ekanini tushunishimdan ancha oldin, menga o‘rnak bo‘lgan." },
          },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "My grandfather learned me to repair radios.", right: "My grandfather taught me to repair radios.",
            why: {
              en: "teach = give knowledge to somebody; learn = get knowledge yourself. The teacher teaches, the student learns.",
              ru: "teach — давать знания кому-то; learn — получать знания самому. Учитель teaches, ученик learns.",
              uz: "teach — kimgadir bilim bermoq; learn — o‘zi bilim olmoq. O‘qituvchi teaches, o‘quvchi learns.",
            },
          },
          {
            wrong: "I am very grateful for my aunt.", right: "I am very grateful to my aunt.",
            why: {
              en: "grateful TO a person, grateful FOR a thing: grateful to my aunt for her help.",
              ru: "grateful TO — к человеку, grateful FOR — за что-то: grateful to my aunt for her help.",
              uz: "grateful TO — odamga, grateful FOR — biror narsa uchun: grateful to my aunt for her help.",
            },
          },
          {
            wrong: "She brought up me and my brother.", right: "She brought me and my brother up.",
            why: {
              en: "bring up is separable, so a pronoun object goes in the middle: she brought me up.",
              ru: "bring up разделяемый, поэтому дополнение-местоимение идёт в середину: she brought me up.",
              uz: "bring up ajraladi, shuning uchun olmosh to‘ldiruvchi o‘rtaga qo‘yiladi: she brought me up.",
            },
          },
          {
            wrong: "I miss for my grandfather very much.", right: "I miss my grandfather very much.",
            why: {
              en: "miss needs no preposition: miss somebody, miss home, miss the bus.",
              ru: "После miss предлог не нужен: miss somebody, miss home, miss the bus.",
              uz: "miss dan keyin predlog kerak emas: miss somebody, miss home, miss the bus.",
            },
          },
          {
            wrong: "When I was a child, my aunt used to looked after me.", right: "When I was a child, my aunt used to look after me.",
            why: {
              en: "After used to the verb stays in its base form: used to look, used to live, used to be.",
              ru: "После used to глагол стоит в начальной форме: used to look, used to live, used to be.",
              uz: "used to dan keyin fe’l asosiy shaklda qoladi: used to look, used to live, used to be.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-people-listen-e1", kind: "listen", instr: LISTEN,
          say: "For me it was my grandfather. He drove trains out of Tashkent for thirty-one years.",
          prompt: "What was Aziz's grandfather's job?",
          options: ["He was a train driver.", "He worked in a radio shop.", "He was an engineer.", "He sold tickets at the station."], answer: 0,
          wrong: { 2: { en: "Aziz is the engineer; his grandfather drove trains.", ru: "Инженер — это Азиз; дедушка водил поезда.", uz: "Muhandis — Azizning o‘zi; bobosi poyezd haydagan." } },
          hint: { en: "Listen for drove trains.", ru: "Слушайте drove trains.", uz: "drove trains ga quloq soling." },
          why: { en: "He drove trains out of Tashkent for thirty-one years.", ru: "Он водил поезда из Ташкента тридцать один год.", uz: "U o‘ttiz bir yil Toshkentdan poyezd haydagan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-people-listen-e2", kind: "listen", instr: LISTEN,
          say: "He was strict, but he was unbelievably patient. When I broke the radio in his kitchen, he didn't shout.",
          prompt: "How did the grandfather react when the radio was broken?",
          options: ["He stayed calm and repaired it with Aziz.", "He shouted and sent Aziz home.", "He bought a new radio at once.", "He never mentioned the radio again."], answer: 0,
          wrong: { 1: { en: "The speaker says clearly: he didn't shout.", ru: "Говорящий прямо говорит: he didn't shout.", uz: "So‘zlovchi aniq aytadi: he didn't shout." } },
          hint: { en: "strict BUT patient — what does but tell you?", ru: "strict BUT patient — о чём говорит but?", uz: "strict BUT patient — but nimani bildiradi?" },
          why: { en: "He didn't shout; they repaired the radio together over two afternoons.", ru: "Он не кричал: они чинили радио вместе два вечера.", uz: "U baqirmadi; ular radioni ikki kun davomida birga tuzatishdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-people-listen-e3", kind: "listen", instr: LISTEN,
          say: "Honestly, I think I owe him my whole career, because I'm an engineer now.",
          prompt: "How does Aziz feel about his grandfather?",
          options: ["grateful", "disappointed", "amused", "frightened"], answer: 0,
          wrong: { 2: { en: "Nothing in this part is funny; the tone is serious thanks.", ru: "В этой части нет ничего смешного; тон — серьёзная благодарность.", uz: "Bu qismda kulgili narsa yo‘q; ohang — jiddiy minnatdorlik." } },
          hint: { en: "I owe him… — what feeling is that?", ru: "I owe him… — какое это чувство?", uz: "I owe him… — bu qanday his?" },
          why: { en: "I owe him my whole career expresses gratitude.", ru: "I owe him my whole career выражает благодарность.", uz: "I owe him my whole career minnatdorlikni bildiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-people-listen-e4", kind: "listen", instr: LISTEN,
          say: "My mother was in hospital for most of one winter, and Aunt Vera moved into our flat and brought up my brother and me for five months.",
          prompt: "Why did Aunt Vera move in with the family?",
          options: ["Olga's mother was in hospital.", "Olga's parents were working abroad.", "Aunt Vera had nowhere to live.", "Olga was starting medical school."], answer: 0,
          wrong: { 3: { en: "Medicine came later, and it was Aunt Vera's idea.", ru: "Медицина была позже, и это была идея тёти Веры.", uz: "Tibbiyot keyinroq bo‘lgan va bu Vera xolaning g‘oyasi edi." } },
          hint: { en: "Listen for in hospital.", ru: "Слушайте in hospital.", uz: "in hospital ga quloq soling." },
          why: { en: "Her mother spent most of that winter in hospital, so her aunt came to look after the children.", ru: "Мама почти всю ту зиму провела в больнице, поэтому тётя приехала присматривать за детьми.", uz: "Onasi o‘sha qishning ko‘p qismini kasalxonada o‘tkazdi, shuning uchun xolasi bolalarga qarash uchun keldi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-people-listen-e5", kind: "listen", instr: LISTEN,
          say: "She wasn't rich at all, but she was the most generous person I've ever met. She bought us books instead of sweets.",
          prompt: "What does Olga mean by generous here?",
          options: ["She gave what she had, although she had little.", "She had a lot of money.", "She spent money on expensive sweets.", "She never gave presents."], answer: 0,
          wrong: { 1: { en: "The speaker says the opposite: she wasn't rich at all.", ru: "Говорящая говорит обратное: she wasn't rich at all.", uz: "So‘zlovchi teskarisini aytadi: she wasn't rich at all." } },
          hint: { en: "Listen to the word before but.", ru: "Прислушайтесь к слову перед but.", uz: "but dan oldingi so‘zga quloq soling." },
          why: { en: "Being generous is about giving, not about having money.", ru: "Щедрость — это про то, что человек отдаёт, а не про наличие денег.", uz: "Saxiylik — pulning borligi emas, bera olish haqida." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-people-listen-e6", kind: "listen", instr: LISTEN,
          say: "In the end he came to my first exhibition without telling anybody, stood at the back, and bought the smallest painting. It still makes me laugh.",
          prompt: "What is Madina's attitude to her brother in this part?",
          options: ["warm and amused", "angry and hurt", "completely neutral", "frightened of him"], answer: 0,
          wrong: { 1: { en: "The row was years earlier; here she is laughing about him.", ru: "Ссора была годами раньше; здесь она смеётся, вспоминая о нём.", uz: "Janjal yillar oldin bo‘lgan; bu yerda u uni eslab kulyapti." } },
          hint: { en: "It still makes me laugh tells you the feeling.", ru: "It still makes me laugh подсказывает чувство.", uz: "It still makes me laugh hissiyotni ko‘rsatadi." },
          why: { en: "She remembers a quiet, kind action and laughs about it: warm and amused.", ru: "Она вспоминает тихий добрый поступок и смеётся: тепло и с улыбкой.", uz: "U jimgina qilingan yaxshilikni eslab kuladi: iliq va hazil bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-people-listen-e7", kind: "mc", instr: CHOOSE,
          prompt: "Which speaker talks about somebody who has died?",
          options: ["Olga", "Aziz", "Madina", "None of them"], answer: 0,
          wrong: { 2: { en: "Madina's brother is alive — she can still phone him at night.", ru: "Брат Мадины жив — она может позвонить ему ночью.", uz: "Madinaning akasi tirik — u kechasi ham qo‘ng‘iroq qila oladi." } },
          hint: { en: "Listen for I still miss her terribly.", ru: "Вспомните I still miss her terribly.", uz: "I still miss her terribly ni eslang." },
          why: { en: "Olga says her aunt died four years ago.", ru: "Ольга говорит, что её тётя умерла четыре года назад.", uz: "Olga xolasi to‘rt yil oldin vafot etganini aytadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-people-listen-e8", kind: "mc", instr: CHOOSE,
          prompt: "Why did Madina and her brother stop speaking for almost a year?",
          options: ["They disagreed about which university she should go to.", "He broke one of her paintings.", "He borrowed money and did not give it back.", "She moved to another city."], answer: 0,
          wrong: { 1: { en: "He bought a painting; he did not break one.", ru: "Он купил картину, а не сломал её.", uz: "U suratni sotib oldi, sindirmadi." } },
          hint: { en: "She was fifteen at the time.", ru: "Тогда ей было пятнадцать.", uz: "O‘shanda u o‘n besh yoshda edi." },
          why: { en: "They fell out about her university choice when she was fifteen.", ru: "Они поссорились из-за выбора университета, когда ей было пятнадцать.", uz: "Ular u o‘n besh yoshda bo‘lganda universitet tanlash masalasida janjallashishgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-people-listen-e9", kind: "mc", instr: CHOOSE,
          prompt: "Which words tell you that a speaker respects somebody a lot?",
          options: ["What I admire most is…", "To be honest, I was late.", "It still makes me laugh.", "He's eight years older."], answer: 0,
          wrong: { 2: { en: "That shows amusement, not respect.", ru: "Это показывает веселье, а не уважение.", uz: "Bu hazilni ko‘rsatadi, hurmatni emas." } },
          hint: { en: "Look for the verb admire.", ru: "Найдите глагол admire.", uz: "admire fe’lini toping." },
          why: { en: "admire = respect somebody very much for what they are or do.", ru: "admire — очень уважать человека за то, какой он или что делает.", uz: "admire — odamni qanday ekani yoki qilgan ishi uchun juda hurmat qilmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-people-listen-e10", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which statements about the three speakers are true?",
          options: [
            "Aziz repairs things himself because of his grandfather.",
            "Aunt Vera suggested that Olga should study medicine.",
            "Madina and her brother agree about almost everything.",
            "Aunt Vera looked after the children for five months.",
            "Aziz's grandfather shouted at him about the radio.",
          ],
          answer: [0, 1, 3],
          hint: { en: "Two of the five statements say the opposite of the recording.", ru: "Два из пяти утверждений противоречат записи.", uz: "Beshta fikrdan ikkitasi yozuvdagiga zid." },
          why: { en: "Madina says they don't see eye to eye about anything, and the grandfather didn't shout.", ru: "Мадина говорит, что они ни в чём не сходятся, а дедушка не кричал.", uz: "Madina hech bir masalada fikrlari bir joydan chiqmasligini aytadi, bobo esa baqirmagan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-people-listen-e11", kind: "match", instr: { en: "Match each speaker with the feeling in their story.", ru: "Соедините каждого говорящего с чувством в его рассказе.", uz: "Har bir so‘zlovchini hikoyasidagi his-tuyg‘u bilan moslang." },
          pairs: [
            { en: "Aziz", m: { en: "grateful: he owes his career to this person", ru: "благодарность: этому человеку он обязан профессией", uz: "minnatdorlik: kasbi uchun shu odamdan qarzdor" } },
            { en: "Olga", m: { en: "sad and full of admiration: she still misses her", ru: "грусть и восхищение: ей до сих пор её не хватает", uz: "qayg‘u va qoyil qolish: u hamon uni sog‘inadi" } },
            { en: "Madina", m: { en: "amused: their difficult relationship makes her laugh", ru: "веселье: их непростые отношения её смешат", uz: "hazil: murakkab munosabatlari uni kuldiradi" } },
          ],
          hint: { en: "Think about the last sentence of each monologue.", ru: "Подумайте о последнем предложении каждого монолога.", uz: "Har bir monologning oxirgi gapini o‘ylang." },
          why: { en: "The final sentence usually carries the speaker's attitude.", ru: "Последнее предложение обычно и несёт отношение говорящего.", uz: "Oxirgi gap odatda so‘zlovchining munosabatini tashiydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-people-listen-e12", kind: "dict", instr: DICT,
          say: "He was strict, but he was unbelievably patient.",
          answer: ["He was strict, but he was unbelievably patient.", "He was strict but he was unbelievably patient.", "He was strict, but he was unbelievably patient"],
          hint: { en: "Two adjectives joined by but.", ru: "Два прилагательных, соединённых but.", uz: "but bilan bog‘langan ikkita sifat." },
          why: { en: "but shows the contrast between strict and patient.", ru: "but показывает контраст между strict и patient.", uz: "but strict va patient orasidagi qarama-qarshilikni ko‘rsatadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-people-listen-e13", kind: "dict", instr: DICT,
          say: "She brought my brother and me up for five months.",
          answer: ["She brought my brother and me up for five months.", "She brought my brother and me up for five months"],
          hint: { en: "Where does up go when the object is long?", ru: "Где стоит up, если дополнение длинное?", uz: "To‘ldiruvchi uzun bo‘lsa, up qayerda turadi?" },
          why: { en: "bring up is separable; here the object sits between brought and up.", ru: "bring up разделяемый; здесь дополнение стоит между brought и up.", uz: "bring up ajraladi; bu yerda to‘ldiruvchi brought bilan up orasida turibdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-people-listen-e14", kind: "dict", instr: DICT,
          say: "I am grateful to my aunt for everything she did.",
          answer: ["I am grateful to my aunt for everything she did.", "I'm grateful to my aunt for everything she did.", "I am grateful to my aunt for everything she did"],
          hint: { en: "grateful ___ a person, grateful ___ a thing.", ru: "grateful ___ человеку, grateful ___ за что-то.", uz: "grateful ___ odamga, grateful ___ biror narsa uchun." },
          why: { en: "grateful TO somebody FOR something.", ru: "grateful TO somebody FOR something.", uz: "grateful TO somebody FOR something." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Tell your own family story aloud. First listen and repeat these five sentences, then say a similar story about one of your relatives in under a minute.",
          ru: "Расскажите свою семейную историю вслух. Сначала послушайте и повторите эти пять предложений, а затем расскажите похожую историю об одном из своих родственников меньше чем за минуту.",
          uz: "O‘z oilaviy hikoyangizni ovoz chiqarib aytib bering. Avval bu besh gapni tinglang va takrorlang, so‘ng qarindoshlaringizdan biri haqida shunga o‘xshash hikoyani bir daqiqadan kam vaqtda ayting.",
        },
        lines: [
          { voice: "m", text: "The person who shaped me most was my grandfather.", tr: { ru: "Больше всего на меня повлиял дедушка.", uz: "Menga eng ko‘p ta’sir qilgan odam bobom bo‘lgan." } },
          { voice: "f", text: "When I was eight, he took me to the station every Sunday.", tr: { ru: "Когда мне было восемь, он каждое воскресенье водил меня на вокзал.", uz: "Sakkiz yoshimda u meni har yakshanba vokzalga olib borardi." } },
          { voice: "f2", text: "He was strict, but he never once shouted at me.", tr: { ru: "Он был строгим, но ни разу на меня не накричал.", uz: "U qattiqqo‘l edi, lekin menga bir marta ham baqirmagan." } },
          { voice: "m2", text: "What I admire most is that he never complained.", tr: { ru: "Больше всего я восхищаюсь тем, что он никогда не жаловался.", uz: "Men eng ko‘p qoyil qoladigan jihati — u hech qachon shikoyat qilmagani." } },
          { voice: "m", text: "I'm grateful to him for everything he taught me.", tr: { ru: "Я благодарен ему за всё, чему он меня научил.", uz: "Menga o‘rgatgan hamma narsasi uchun undan minnatdorman." } },
        ],
      },
      {
        t: "write", min: 120,
        prompt: {
          en: "Write your own “family story” (120–160 words) about a relative who shaped you. Follow the shape from the lesson: who the person is, when and in what situation, one concrete memory, and why they matter to you now. Include at least two feeling expressions (I'm grateful to…, what I admire most…, I still miss…) and one phrasal verb such as bring up or look after.",
          ru: "Напишите собственную «семейную историю» (120–160 слов) о родственнике, который на вас повлиял. Следуйте схеме из урока: кто этот человек, когда и в какой ситуации, одно конкретное воспоминание и почему он важен для вас сейчас. Включите минимум два выражения чувств (I'm grateful to…, what I admire most…, I still miss…) и один фразовый глагол, например bring up или look after.",
          uz: "O‘zingizga ta’sir qilgan qarindoshingiz haqida «oilaviy hikoya» yozing (120–160 so‘z). Darsdagi tuzilishga amal qiling: bu odam kim, qachon va qanday vaziyatda, bitta aniq xotira va u hozir nega siz uchun muhim. Kamida ikkita his-tuyg‘u iborasini (I'm grateful to…, what I admire most…, I still miss…) va bring up yoki look after kabi bitta frazeologik fe’lni qo‘shing.",
        },
        tips: [
          { en: "Start with the relationship, not with “I want to write about…”: The person who shaped me most was…", ru: "Начните с родства, а не с «I want to write about…»: The person who shaped me most was…", uz: "«I want to write about…» bilan emas, qarindoshlik bilan boshlang: The person who shaped me most was…" },
          { en: "One concrete memory is worth five general adjectives. Give a day, a place, an object.", ru: "Одно конкретное воспоминание стоит пяти общих прилагательных. Назовите день, место, предмет.", uz: "Bitta aniq xotira beshta umumiy sifatdan qimmatroq. Kun, joy, buyumni ayting." },
          { en: "Check: taught me (not «learned me»), grateful TO a person, miss somebody (no preposition).", ru: "Проверьте: taught me (а не «learned me»), grateful TO — к человеку, miss somebody (без предлога).", uz: "Tekshiring: taught me («learned me» emas), grateful TO — odamga, miss somebody (predlogsiz)." },
        ],
        model: "The person who shaped me most was my grandmother Zulfiya. She looked after my sister and me every summer in Bukhara while our parents worked in Tashkent, and she more or less brought us up between June and September.\n\nShe was not a soft person. She was strict about food, about homework and especially about telling the truth. But she was extremely patient. I remember one afternoon when I was nine and I had broken her favourite cup. I was sure she would shout. Instead she sat down with me, mixed some glue, and we spent an hour putting the pieces back together. The cup is still on her shelf, and you can see every crack.\n\nWhat I admire most is that she never complained about having two noisy children in a small house. I'm grateful to her for teaching me that patience is a kind of strength, and I still miss her voice on the phone.",
        modelTr: {
          ru: "Больше всего на меня повлияла бабушка Зульфия. Она присматривала за мной и сестрой каждое лето в Бухаре, пока родители работали в Ташкенте, и фактически растила нас с июня по сентябрь. Мягким человеком она не была. Она была строга насчёт еды, домашних заданий и особенно правды. Но при этом крайне терпелива. Помню один день, когда мне было девять и я разбил её любимую чашку. Я был уверен, что она закричит. Вместо этого она села рядом, развела клей, и мы целый час собирали осколки. Чашка до сих пор стоит у неё на полке, и видна каждая трещина. Больше всего я восхищаюсь тем, что она ни разу не пожаловалась на двух шумных детей в маленьком доме. Я благодарен ей за то, что она научила меня: терпение — это тоже сила. И мне до сих пор не хватает её голоса в телефоне.",
          uz: "Menga eng ko‘p ta’sir qilgan odam buvim Zulfiya bo‘lgan. Ota-onamiz Toshkentda ishlaganda u har yozda Buxoroda singlim bilan menga qarab turardi va iyundan sentabrgacha bizni deyarli o‘zi tarbiyaladi. U yumshoq odam emasdi. Ovqat, uy vazifasi va ayniqsa rost gapirish masalasida qattiqqo‘l edi. Lekin u nihoyatda sabrli edi. To‘qqiz yoshimda uning sevimli piyolasini sindirib qo‘ygan bir kunni eslayman. Men u baqiradi deb ishongandim. Buning o‘rniga u yonimga o‘tirdi, yelim qordi va biz bir soat davomida bo‘laklarni yopishtirdik. Piyola hamon uning javonida turibdi va har bir darz ko‘rinib turadi. Men eng ko‘p qoyil qoladigan jihati — u kichkina uyda ikkita shovqinli bola borligidan hech qachon shikoyat qilmagani. Sabr ham bir kuch ekanini o‘rgatgani uchun undan minnatdorman va telefonda eshitiladigan ovozini hamon sog‘inaman.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-people-listen-q1", kind: "listen", instr: LISTEN,
        say: "He was strict, but he was unbelievably patient.",
        prompt: "What is the speaker's overall opinion of this person?",
        options: ["mostly positive", "completely negative", "completely neutral", "he has no opinion"], answer: 0,
        wrong: { 1: { en: "but changes the direction: the second half is the real message.", ru: "but меняет направление: главное — вторая половина.", uz: "but yo‘nalishni o‘zgartiradi: asosiy fikr — ikkinchi yarmi." } },
        hint: { en: "Listen to what comes after but.", ru: "Слушайте, что идёт после but.", uz: "but dan keyin nima kelishiga quloq soling." },
        why: { en: "After a negative word, but usually introduces the speaker's real, positive point.", ru: "После «минусового» слова but обычно вводит настоящую, положительную мысль говорящего.", uz: "Salbiy so‘zdan keyin but odatda so‘zlovchining asl, ijobiy fikrini kiritadi." },
      },
      {
        id: "b1-people-listen-q2", kind: "fill", instr: ONE_WORD,
        prompt: "I'm very grateful ___ my aunt for everything she did.",
        answer: ["to"],
        tr: { ru: "Я очень благодарен тёте за всё, что она сделала.", uz: "Xolamga qilgan hamma ishi uchun juda minnatdorman." },
        hint: { en: "grateful ___ a person", ru: "grateful ___ человеку", uz: "grateful ___ odamga" },
        why: { en: "grateful TO somebody FOR something.", ru: "grateful TO somebody FOR something.", uz: "grateful TO somebody FOR something." },
      },
      {
        id: "b1-people-listen-q3", kind: "fix", instr: FIX,
        sentence: "My grandfather learned me how to repair things.", at: 2, answer: ["taught"],
        hint: { en: "Who gives the knowledge?", ru: "Кто передаёт знания?", uz: "Bilimni kim beradi?" },
        why: { en: "The teacher teaches; the student learns. Here the grandfather taught him.", ru: "Учитель teaches, ученик learns. Здесь дедушка taught его.", uz: "O‘qituvchi teaches, o‘quvchi learns. Bu yerda bobosi taught qilgan." },
      },
      {
        id: "b1-people-listen-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which note-taking plan is best for a short personal monologue?",
        options: ["WHO · WHAT · WHEN · FEELING", "every word the speaker says", "only the numbers", "a full translation into your language"], answer: 0,
        wrong: { 1: { en: "There is no time to write full sentences while you listen.", ru: "Записывать всё целиком во время прослушивания некогда.", uz: "Tinglash paytida hamma gapni yozishga vaqt yetmaydi." } },
        hint: { en: "Four short notes are enough.", ru: "Достаточно четырёх коротких пометок.", uz: "To‘rtta qisqa belgi yetarli." },
        why: { en: "Short notes leave your ears free to keep listening.", ru: "Короткие пометки оставляют уши свободными, чтобы слушать дальше.", uz: "Qisqa belgilar quloqlaringizni tinglashda davom etishga bo‘sh qoldiradi." },
      },
      {
        id: "b1-people-listen-q5", kind: "order", instr: ORDER,
        words: ["My", "aunt", "brought", "us", "up."],
        tr: { ru: "Моя тётя нас вырастила.", uz: "Xolam bizni tarbiyalagan." },
        hint: { en: "bring up is separable, and the object is a pronoun.", ru: "bring up разделяемый, а дополнение — местоимение.", uz: "bring up ajraladi, to‘ldiruvchi esa olmosh." },
        why: { en: "A pronoun object must sit between brought and up: brought us up.", ru: "Дополнение-местоимение обязано стоять между brought и up: brought us up.", uz: "Olmosh to‘ldiruvchi brought bilan up orasida turishi shart: brought us up." },
      },
    ],
  },
];
