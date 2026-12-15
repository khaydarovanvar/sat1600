/* English Academy · unit a2-u1 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a2-past", level: "a2", unit: "a2-u1", title: "Past Simple: regular and irregular verbs",
    mins: 20, skills: ["grammar", "vocabulary", "pronunciation", "listening"],
    goal: {
      en: "You will be able to talk about finished events in the past with regular and irregular verbs, spell the -ed ending correctly and pronounce it in three ways.",
      ru: "Вы сможете рассказывать о завершённых событиях в прошлом с правильными и неправильными глаголами, правильно писать окончание -ed и произносить его тремя способами.",
      uz: "Siz to‘g‘ri va noto‘g‘ri fe’llar yordamida o‘tmishda tugagan voqealar haqida gapira olasiz, -ed qo‘shimchasini to‘g‘ri yozasiz va uni uch xil talaffuz qilasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "When do we use the Past Simple?", ru: "Когда используется Past Simple?", uz: "Past Simple qachon ishlatiladi?" },
        body: {
          en: "We use the Past Simple for actions that started and finished in the past, at a time that is finished too: yesterday, last week, two days ago, in 2020. The time is often said, or it is clear from the story. The verb has ONE past form for all persons: I worked, she worked, they worked. There is no -s for he/she/it in the past.",
          ru: "Past Simple используется для действий, которые начались и закончились в прошлом, в период времени, который тоже закончился: yesterday, last week, two days ago, in 2020. Время часто названо или понятно из рассказа. У глагола ОДНА форма прошедшего времени для всех лиц: I worked, she worked, they worked. В отличие от русского, нет родов (работал / работала) и нет -s для he/she/it.",
          uz: "Past Simple o‘tmishda boshlanib, o‘tmishda tugagan harakatlar uchun ishlatiladi; vaqtning o‘zi ham tugagan bo‘ladi: yesterday, last week, two days ago, in 2020. Vaqt ko‘pincha aytiladi yoki hikoyadan tushunarli bo‘ladi. Fe’lning barcha shaxslar uchun BITTA o‘tgan zamon shakli bor: I worked, she worked, they worked. O‘zbek tilidagi kabi shaxs qo‘shimchalari (ishladim, ishlading, ishladi) yo‘q, he/she/it uchun -s ham qo‘shilmaydi.",
        },
        rules: [
          {
            en: "Finished action, finished time: I called my grandmother yesterday.",
            ru: "Законченное действие в законченное время: I called my grandmother yesterday.",
            uz: "Tugagan harakat, tugagan vaqt: I called my grandmother yesterday.",
          },
          {
            en: "A list of actions in a story, one after another: I got up, had a shower and left.",
            ru: "Цепочка действий в рассказе, одно за другим: I got up, had a shower and left.",
            uz: "Hikoyada ketma-ket bo‘lgan harakatlar: I got up, had a shower and left.",
          },
          {
            en: "A situation that is not true now: I lived in Bukhara (now I live in Tashkent).",
            ru: "Ситуация, которая сейчас уже не так: I lived in Bukhara (сейчас я живу в Ташкенте).",
            uz: "Hozir endi to‘g‘ri bo‘lmagan holat: I lived in Bukhara (hozir Toshkentda yashayman).",
          },
          {
            en: "NOT for now or for habits today: I live in Tashkent (not I lived), I usually walk to work.",
            ru: "НЕ для того, что происходит сейчас или регулярно сегодня: I live in Tashkent (а не I lived), I usually walk to work.",
            uz: "Hozirgi holat yoki bugungi odatlar uchun EMAS: I live in Tashkent (I lived emas), I usually walk to work.",
          },
          {
            en: "In positive sentences there is no helper verb: I went (NOT I did went, NOT I was go).",
            ru: "В утвердительных предложениях вспомогательный глагол не нужен: I went (НЕ I did went, НЕ I was go).",
            uz: "Bo‘lishli gapda yordamchi fe’l kerak emas: I went (I did went ham, I was go ham XATO).",
          },
        ],
        pattern: "I / you / he / she / it / we / they + worked / went",
      },
      {
        t: "explain",
        head: { en: "Regular verbs: spelling and pronunciation of -ed", ru: "Правильные глаголы: написание и произношение -ed", uz: "To‘g‘ri fe’llar: -ed ning yozilishi va talaffuzi" },
        body: {
          en: "Regular verbs add -ed. The spelling has four small rules. The pronunciation has three sounds: /t/, /d/ and /ɪd/. Only verbs that end in a t or d sound get an extra syllable /ɪd/: want-ed, need-ed. In all other verbs -ed is NOT a new syllable: worked is one syllable /wɜːkt/, not “work-ed”.",
          ru: "Правильные глаголы получают окончание -ed. Для написания есть четыре небольших правила. Произносится -ed тремя способами: /t/, /d/ и /ɪd/. Лишний слог /ɪd/ появляется только у глаголов, которые оканчиваются на звук t или d: want-ed, need-ed. В остальных глаголах -ed НЕ образует новый слог: worked — это один слог /wɜːkt/, а не «ворк-ед».",
          uz: "To‘g‘ri fe’llarga -ed qo‘shiladi. Yozilishi uchun to‘rtta kichik qoida bor. Talaffuzi esa uch xil: /t/, /d/ va /ɪd/. Faqat t yoki d tovushi bilan tugaydigan fe’llarda qo‘shimcha bo‘g‘in /ɪd/ paydo bo‘ladi: want-ed, need-ed. Boshqa fe’llarda -ed yangi bo‘g‘in EMAS: worked bitta bo‘g‘in /wɜːkt/, “vork-ed” emas.",
        },
        rules: [
          {
            en: "Most verbs: + -ed: work → worked, clean → cleaned. Verbs ending in -e: + -d: live → lived, decide → decided.",
            ru: "Большинство глаголов: + -ed: work → worked, clean → cleaned. Глаголы на -e: + -d: live → lived, decide → decided.",
            uz: "Ko‘pchilik fe’llar: + -ed: work → worked, clean → cleaned. -e bilan tugaganlar: + -d: live → lived, decide → decided.",
          },
          {
            en: "Consonant + y → -ied: study → studied, try → tried. Vowel + y stays: play → played, stay → stayed, enjoy → enjoyed.",
            ru: "Согласная + y → -ied: study → studied, try → tried. Гласная + y не меняется: play → played, stay → stayed, enjoy → enjoyed.",
            uz: "Undosh + y → -ied: study → studied, try → tried. Unli + y o‘zgarmaydi: play → played, stay → stayed, enjoy → enjoyed.",
          },
          {
            en: "One vowel + one consonant at the end of a short, stressed verb: double the consonant: stop → stopped, plan → planned. But visit → visited, open → opened (the stress is not at the end).",
            ru: "Короткий ударный глагол на одну гласную + одну согласную: согласная удваивается: stop → stopped, plan → planned. Но visit → visited, open → opened (ударение не на последнем слоге).",
            uz: "Qisqa, urg‘uli fe’l bitta unli + bitta undosh bilan tugasa, undosh ikkilanadi: stop → stopped, plan → planned. Lekin visit → visited, open → opened (urg‘u oxirgi bo‘g‘inda emas).",
          },
          {
            en: "/t/ after the sounds p, k, s, sh, ch, f: stopped, worked, washed, watched.",
            ru: "/t/ после глухих звуков p, k, s, sh, ch, f: stopped, worked, washed, watched.",
            uz: "/t/ jarangsiz p, k, s, sh, ch, f tovushlaridan keyin: stopped, worked, washed, watched.",
          },
          {
            en: "/d/ after vowels and other voiced sounds: played, lived, cleaned, called.",
            ru: "/d/ после гласных и других звонких звуков: played, lived, cleaned, called.",
            uz: "/d/ unlilar va boshqa jarangli tovushlardan keyin: played, lived, cleaned, called.",
          },
          {
            en: "/ɪd/ (an extra syllable) only after t and d: wanted, visited, needed, decided.",
            ru: "/ɪd/ (дополнительный слог) — только после t и d: wanted, visited, needed, decided.",
            uz: "/ɪd/ (qo‘shimcha bo‘g‘in) — faqat t va d dan keyin: wanted, visited, needed, decided.",
          },
        ],
        pattern: "work → worked /t/ · play → played /d/ · want → wanted /ɪd/",
      },
      {
        t: "explain",
        head: { en: "Irregular verbs: a special past form", ru: "Неправильные глаголы: особая форма прошедшего времени", uz: "Noto‘g‘ri fe’llar: o‘ziga xos o‘tgan zamon shakli" },
        body: {
          en: "Many of the most common verbs are irregular: they do not add -ed, they have their own past form. You must learn these by heart, but the good news is that a small group of verbs does most of the work. Start with these twelve. The form is still the same for all persons: I went, she went, they went.",
          ru: "Многие самые частотные глаголы — неправильные: они не получают -ed, у них своя форма прошедшего времени. Их нужно выучить наизусть, но хорошая новость в том, что небольшая группа глаголов покрывает большую часть речи. Начните с этих двенадцати. Форма тоже одна для всех лиц: I went, she went, they went.",
          uz: "Eng ko‘p ishlatiladigan fe’llarning ko‘pi noto‘g‘ri fe’llardir: ularga -ed qo‘shilmaydi, ularning o‘z o‘tgan zamon shakli bor. Ularni yod olish kerak, lekin yaxshi tomoni shundaki, kichik bir guruh fe’llar nutqning katta qismini qamrab oladi. Mana shu o‘n ikkitasidan boshlang. Shakl barcha shaxslar uchun yana bir xil: I went, she went, they went.",
        },
        rules: [
          {
            en: "be → was / were · have → had · go → went · do → did",
            ru: "be → was / were · have → had · go → went · do → did",
            uz: "be → was / were · have → had · go → went · do → did",
          },
          {
            en: "get → got · make → made · see → saw · come → came",
            ru: "get → got · make → made · see → saw · come → came",
            uz: "get → got · make → made · see → saw · come → came",
          },
          {
            en: "eat → ate · buy → bought · take → took · say → said",
            ru: "eat → ate · buy → bought · take → took · say → said",
            uz: "eat → ate · buy → bought · take → took · say → said",
          },
          {
            en: "Never add -ed to an irregular verb: goed, buyed, eated are wrong. You will learn more irregular verbs, in groups, in the lesson “Irregular verbs in action”.",
            ru: "Никогда не добавляйте -ed к неправильному глаголу: goed, buyed, eated — ошибки. Больше неправильных глаголов, по группам, — в уроке «Irregular verbs in action».",
            uz: "Noto‘g‘ri fe’lga hech qachon -ed qo‘shmang: goed, buyed, eated — xato. Ko‘proq noto‘g‘ri fe’llarni guruhlab “Irregular verbs in action” darsida o‘rganasiz.",
          },
        ],
        pattern: "go → went · see → saw · have → had · buy → bought",
      },
      {
        t: "examples",
        items: [
          { en: "I cleaned my room yesterday.", tr: { ru: "Вчера я убрал свою комнату.", uz: "Kecha xonamni yig‘ishtirdim." }, hl: "cleaned" },
          {
            en: "My sister studied English at university.", tr: { ru: "Моя сестра изучала английский в университете.", uz: "Opam universitetda ingliz tilini o‘rgangan." }, hl: "studied",
            note: { en: "study → studied: consonant + y changes to -ied.", ru: "study → studied: согласная + y меняется на -ied.", uz: "study → studied: undosh + y o‘rniga -ied yoziladi." },
          },
          {
            en: "We stayed with my uncle in Samarkand.", tr: { ru: "Мы останавливались у дяди в Самарканде.", uz: "Biz Samarqandda amakimnikida turdik." }, hl: "stayed",
            note: { en: "stay → stayed: vowel + y keeps the y.", ru: "stay → stayed: после гласной y сохраняется.", uz: "stay → stayed: unlidan keyin y saqlanadi." },
          },
          {
            en: "The taxi stopped in front of the hotel.", tr: { ru: "Такси остановилось перед гостиницей.", uz: "Taksi mehmonxona oldida to‘xtadi." }, hl: "stopped",
            note: { en: "stop → stopped: the p is doubled, and -ed sounds like /t/.", ru: "stop → stopped: p удваивается, а -ed звучит как /t/.", uz: "stop → stopped: p ikkilanadi, -ed esa /t/ kabi eshitiladi." },
          },
          { en: "Timur wanted a new bike for his birthday.", tr: { ru: "Тимур хотел новый велосипед на день рождения.", uz: "Temur tug‘ilgan kuniga yangi velosiped xohladi." }, hl: "wanted" },
          { en: "Anna lived in London for three years.", tr: { ru: "Анна жила в Лондоне три года.", uz: "Anna uch yil Londonda yashadi." }, hl: "lived" },
          { en: "We went to Bukhara last spring.", tr: { ru: "Прошлой весной мы ездили в Бухару.", uz: "O‘tgan bahorda Buxoroga bordik." }, hl: "went" },
          { en: "Madina had plov with her family on Sunday.", tr: { ru: "В воскресенье Мадина ела плов с семьёй.", uz: "Yakshanba kuni Madina oilasi bilan palov yedi." }, hl: "had" },
          { en: "I saw Aziz at the bus stop this morning.", tr: { ru: "Сегодня утром я видел Азиза на остановке.", uz: "Bugun ertalab Azizni bekatda ko‘rdim." }, hl: "saw" },
          { en: "They bought the tickets online and came by train.", tr: { ru: "Они купили билеты онлайн и приехали на поезде.", uz: "Ular chiptalarni internetda sotib olishdi va poyezdda kelishdi." }, hl: "bought" },
          {
            en: "Tom got up at six, had a shower and left the house.", tr: { ru: "Том встал в шесть, принял душ и вышел из дома.", uz: "Tom oltida turdi, dush qabul qildi va uydan chiqdi." }, hl: "had a shower and left",
            note: { en: "A story: several actions one after another, all in the Past Simple.", ru: "Рассказ: несколько действий одно за другим, все в Past Simple.", uz: "Hikoya: bir nechta ketma-ket harakat, hammasi Past Simple da." },
          },
          { en: "My grandfather made this table forty years ago.", tr: { ru: "Мой дедушка сделал этот стол сорок лет назад.", uz: "Bu stolni bobom qirq yil oldin yasagan." }, hl: "made" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "yesterday", ipa: "/ˈjestədeɪ/", pos: "adverb",
            def: { en: "on the day before today", ru: "в день перед сегодняшним", uz: "bugundan oldingi kunda" },
            tr: { ru: "вчера", uz: "kecha" },
            ex: "I called my grandmother yesterday.",
            exTr: { ru: "Вчера я позвонил бабушке.", uz: "Kecha buvimga qo‘ng‘iroq qildim." },
          },
          {
            w: "ago", ipa: "/əˈɡəʊ/", pos: "adverb",
            def: {
              en: "before now; it comes after a period of time: two days ago",
              ru: "тому назад; ставится после периода времени: two days ago",
              uz: "hozirdan oldin; vaqt oralig‘idan keyin keladi: two days ago",
            },
            tr: { ru: "назад, тому назад", uz: "oldin, avval" },
            ex: "They moved to Tashkent five years ago.",
            exTr: { ru: "Они переехали в Ташкент пять лет назад.", uz: "Ular besh yil oldin Toshkentga ko‘chib kelishdi." },
          },
          {
            w: "buy", ipa: "/baɪ/", pos: "verb",
            def: {
              en: "to get something by paying money for it (past form: bought)",
              ru: "получить что-то, заплатив за это деньги (прошедшая форма: bought)",
              uz: "pul to‘lab biror narsa olmoq (o‘tgan zamon shakli: bought)",
            },
            tr: { ru: "покупать", uz: "sotib olmoq" },
            ex: "She bought a new phone last week.",
            exTr: { ru: "На прошлой неделе она купила новый телефон.", uz: "U o‘tgan hafta yangi telefon sotib oldi." },
          },
          {
            w: "trip", ipa: "/trɪp/", pos: "noun",
            def: { en: "a journey to a place and back again", ru: "поездка куда-либо и обратно", uz: "biror joyga borib qaytish" },
            tr: { ru: "поездка", uz: "sayohat, safar" },
            ex: "We had a great trip to Bukhara last summer.",
            exTr: { ru: "Прошлым летом мы отлично съездили в Бухару.", uz: "O‘tgan yozda Buxoroga ajoyib sayohat qildik." },
          },
          {
            w: "arrive", ipa: "/əˈraɪv/", pos: "verb",
            def: { en: "to reach a place at the end of a journey (past: arrived)", ru: "добраться до места в конце пути (прош.: arrived)", uz: "yo‘l oxirida manzilga yetib kelmoq (o‘tgan zamon: arrived)" },
            tr: { ru: "прибывать, приезжать", uz: "yetib kelmoq" },
            ex: "The train arrived ten minutes late.",
            exTr: { ru: "Поезд прибыл с опозданием на десять минут.", uz: "Poyezd o‘n daqiqa kechikib yetib keldi." },
          },
          {
            w: "visit", ipa: "/ˈvɪzɪt/", pos: "verb",
            def: { en: "to go and see a person or a place (past: visited, with /ɪd/)", ru: "навещать человека или посещать место (прош.: visited, с /ɪd/)", uz: "biror kishini yo‘qlamoq yoki joyga bormoq (o‘tgan zamon: visited, /ɪd/ bilan)" },
            tr: { ru: "навещать, посещать", uz: "ziyorat qilmoq, borib ko‘rmoq" },
            ex: "We visited our grandparents in Fergana.",
            exTr: { ru: "Мы навестили бабушку с дедушкой в Фергане.", uz: "Farg‘onadagi buvi-bobomiznikiga bordik." },
          },
          {
            w: "stay", ipa: "/steɪ/", pos: "verb",
            def: { en: "to live in a place for a short time, or to not leave (past: stayed)", ru: "жить где-то недолго или оставаться на месте (прош.: stayed)", uz: "biror joyda qisqa vaqt yashamoq yoki ketmay qolmoq (o‘tgan zamon: stayed)" },
            tr: { ru: "оставаться, останавливаться", uz: "qolmoq, turmoq" },
            ex: "I stayed at home because it rained.",
            exTr: { ru: "Я остался дома, потому что шёл дождь.", uz: "Yomg‘ir yog‘gani uchun uyda qoldim." },
          },
          {
            w: "enjoy", ipa: "/ɪnˈdʒɔɪ/", pos: "verb",
            def: { en: "to like doing something and feel happy (past: enjoyed)", ru: "получать удовольствие от чего-то (прош.: enjoyed)", uz: "biror narsadan zavq olmoq (o‘tgan zamon: enjoyed)" },
            tr: { ru: "наслаждаться, нравиться", uz: "zavqlanmoq, yoqmoq" },
            ex: "We really enjoyed the concert.",
            exTr: { ru: "Нам очень понравился концерт.", uz: "Konsert bizga juda yoqdi." },
          },
          {
            w: "decide", ipa: "/dɪˈsaɪd/", pos: "verb",
            def: { en: "to choose what to do after thinking (past: decided, with /ɪd/)", ru: "выбрать, что делать, подумав (прош.: decided, с /ɪd/)", uz: "o‘ylab, nima qilishni tanlamoq (o‘tgan zamon: decided, /ɪd/ bilan)" },
            tr: { ru: "решать", uz: "qaror qilmoq" },
            ex: "Olga decided to learn Spanish.",
            exTr: { ru: "Ольга решила учить испанский.", uz: "Olga ispan tilini o‘rganishga qaror qildi." },
          },
          {
            w: "leave", ipa: "/liːv/", pos: "verb",
            def: { en: "to go away from a place (past: left)", ru: "уходить, уезжать откуда-то (прош.: left)", uz: "biror joydan ketmoq (o‘tgan zamon: left)" },
            tr: { ru: "уходить, уезжать", uz: "ketmoq, chiqib ketmoq" },
            ex: "He left the office at six.",
            exTr: { ru: "Он ушёл из офиса в шесть.", uz: "U ishxonadan oltida chiqib ketdi." },
          },
          {
            w: "move", ipa: "/muːv/", pos: "verb",
            def: { en: "to go to live in a new place (past: moved)", ru: "переехать жить в новое место (прош.: moved)", uz: "yangi joyga yashash uchun ko‘chmoq (o‘tgan zamon: moved)" },
            tr: { ru: "переезжать", uz: "ko‘chmoq" },
            ex: "My family moved to Moscow in 2015.",
            exTr: { ru: "Моя семья переехала в Москву в 2015 году.", uz: "Oilam 2015-yilda Moskvaga ko‘chib o‘tdi." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "Hi, Aziz! You look happy. How was your holiday?", tr: { ru: "Привет, Азиз! Ты выглядишь довольным. Как прошли каникулы?", uz: "Salom, Aziz! Xursand ko‘rinasan. Ta’tiling qanday o‘tdi?" } },
          { who: "Aziz", voice: "m", text: "It was great! I visited my cousins in Samarkand.", tr: { ru: "Отлично! Я навестил двоюродных братьев в Самарканде.", uz: "Ajoyib! Samarqanddagi amakivachchalarimnikiga bordim." } },
          { who: "Olga", voice: "f", text: "Lovely! Tell me more.", tr: { ru: "Здорово! Расскажи подробнее.", uz: "Zo‘r! Batafsilroq gapirib ber." } },
          { who: "Aziz", voice: "m", text: "Well, I took the fast train. It arrived in just two hours.", tr: { ru: "Ну, я поехал на скоростном поезде. Он доехал всего за два часа.", uz: "Xullas, tezyurar poyezdda ketdim. U atigi ikki soatda yetib bordi." } },
          { who: "Aziz", voice: "m", text: "We walked around the Registan, and I bought some famous Samarkand bread for my mum.", tr: { ru: "Мы гуляли по Регистану, и я купил маме знаменитые самаркандские лепёшки.", uz: "Registonni aylandik, oyimga mashhur Samarqand nonidan sotib oldim." } },
          { who: "Olga", voice: "f", text: "Sounds wonderful. I stayed at home and studied for my exams.", tr: { ru: "Звучит чудесно. А я сидела дома и готовилась к экзаменам.", uz: "Ajoyib eshitiladi. Men esa uyda qolib, imtihonlarga tayyorlandim." } },
          { who: "Aziz", voice: "m", text: "Poor you! But you finished them, right?", tr: { ru: "Бедняжка! Но ты же их сдала?", uz: "Sho‘rlik! Lekin hammasini topshirib bo‘lding-ku, to‘g‘rimi?" } },
          { who: "Olga", voice: "f", text: "Yes! I passed all of them, and then I slept for twelve hours!", tr: { ru: "Да! Я сдала все, а потом проспала двенадцать часов!", uz: "Ha! Hammasidan o‘tdim, keyin esa o‘n ikki soat uxladim!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Yesterday I go to the bazaar with my mother.", right: "Yesterday I went to the bazaar with my mother.",
            why: {
              en: "Yesterday is finished time, so the verb must be in the past: go → went. The time word alone is not enough.",
              ru: "Yesterday — прошедшее время, поэтому глагол тоже должен быть в прошедшем: go → went. Одного слова yesterday недостаточно.",
              uz: "Yesterday — o‘tgan vaqt, shuning uchun fe’l ham o‘tgan zamonda bo‘lishi kerak: go → went. Birgina yesterday so‘zi yetarli emas.",
            },
          },
          {
            wrong: "We buyed a cake for her birthday.", right: "We bought a cake for her birthday.",
            why: {
              en: "Buy is irregular: its past form is bought, not buyed.",
              ru: "Buy — неправильный глагол: его форма прошедшего времени bought, а не buyed.",
              uz: "Buy — noto‘g‘ri fe’l: uning o‘tgan zamon shakli buyed emas, bought.",
            },
          },
          {
            wrong: "I was go to the cinema on Saturday.", right: "I went to the cinema on Saturday.",
            why: {
              en: "Was is not a helper for other verbs in the Past Simple. Use only the past form: went.",
              ru: "Was не служит вспомогательным глаголом для других глаголов в Past Simple. Нужна только форма прошедшего времени: went.",
              uz: "Was Past Simple da boshqa fe’llar uchun yordamchi emas. Faqat o‘tgan zamon shakli kerak: went.",
            },
          },
          {
            wrong: "She studyed all night.", right: "She studied all night.",
            why: {
              en: "Consonant + y: change y to i and add -ed: studied. Keep y only after a vowel: played.",
              ru: "Согласная + y: меняем y на i и добавляем -ed: studied. y сохраняется только после гласной: played.",
              uz: "Undosh + y: y ni i ga almashtirib -ed qo‘shamiz: studied. y faqat unlidan keyin saqlanadi: played.",
            },
          },
          {
            wrong: "The car stoped at the traffic lights.", right: "The car stopped at the traffic lights.",
            why: {
              en: "Short verbs ending in one vowel + one consonant double the last letter: stop → stopped.",
              ru: "Короткие глаголы на одну гласную + одну согласную удваивают последнюю букву: stop → stopped.",
              uz: "Bitta unli + bitta undosh bilan tugaydigan qisqa fe’llarda oxirgi harf ikkilanadi: stop → stopped.",
            },
          },
        ],
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e1", kind: "match",
          instr: {
            en: "Match each verb with its past form.",
            ru: "Соедините каждый глагол с его формой прошедшего времени.",
            uz: "Har bir fe’lni uning o‘tgan zamon shakli bilan moslashtiring.",
          },
          pairs: [
            { en: "go", m: { en: "went", ru: "went", uz: "went" } },
            { en: "see", m: { en: "saw", ru: "saw", uz: "saw" } },
            { en: "have", m: { en: "had", ru: "had", uz: "had" } },
            { en: "eat", m: { en: "ate", ru: "ate", uz: "ate" } },
            { en: "buy", m: { en: "bought", ru: "bought", uz: "bought" } },
          ],
          hint: {
            en: "These verbs are irregular: they do not take -ed.",
            ru: "Это неправильные глаголы: они не получают -ed.",
            uz: "Bular noto‘g‘ri fe’llar: ularga -ed qo‘shilmaydi.",
          },
          why: {
            en: "go → went, see → saw, have → had, eat → ate, buy → bought. Irregular past forms must be learned by heart.",
            ru: "go → went, see → saw, have → had, eat → ate, buy → bought. Формы неправильных глаголов нужно выучить наизусть.",
            uz: "go → went, see → saw, have → had, eat → ate, buy → bought. Noto‘g‘ri fe’llarning shakllarini yod olish kerak.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e2", kind: "mc", instr: CHOOSE,
          prompt: "Last summer we ___ to the mountains.",
          options: ["go", "goes", "went", "goed"], answer: 2,
          wrong: {
            0: {
              en: "Go is the present form, but last summer is in the past.",
              ru: "Go — форма настоящего времени, а last summer — это прошлое.",
              uz: "Go — hozirgi zamon shakli, last summer esa o‘tgan vaqt.",
            },
            3: {
              en: "Go is irregular, so we cannot add -ed.",
              ru: "Go — неправильный глагол, к нему нельзя добавить -ed.",
              uz: "Go — noto‘g‘ri fe’l, unga -ed qo‘shib bo‘lmaydi.",
            },
          },
          hint: {
            en: "Last summer is in the past. Is go regular or irregular?",
            ru: "Last summer — это прошлое. Go — правильный или неправильный глагол?",
            uz: "Last summer — o‘tgan vaqt. Go to‘g‘ri fe’lmi yoki noto‘g‘ri?",
          },
          why: {
            en: "Last summer is a finished time, so we need the Past Simple. Go is irregular: go → went.",
            ru: "Last summer — законченное время, поэтому нужен Past Simple. Go — неправильный глагол: go → went.",
            uz: "Last summer — tugagan vaqt, shuning uchun Past Simple kerak. Go — noto‘g‘ri fe’l: go → went.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e3", kind: "fill", instr: FILL_VERB,
          prompt: "She ___ (study) for three hours yesterday.",
          answer: ["studied"],
          tr: { ru: "Вчера она занималась три часа.", uz: "Kecha u uch soat dars tayyorladi." },
          hint: {
            en: "Yesterday tells you the tense. Look at the last two letters of study.",
            ru: "Yesterday подсказывает время. Посмотрите на две последние буквы глагола study.",
            uz: "Yesterday zamonni ko‘rsatadi. Study fe’lining oxirgi ikki harfiga qarang.",
          },
          why: {
            en: "Yesterday → Past Simple. Study ends in a consonant + y, so y changes to i: studied.",
            ru: "Yesterday → Past Simple. Study оканчивается на согласную + y, поэтому y меняется на i: studied.",
            uz: "Yesterday → Past Simple. Study undosh + y bilan tugaydi, shuning uchun y i ga almashadi: studied.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e9", kind: "fill", instr: FILL_VERB,
          prompt: "We ___ (stay) with our grandparents in July.",
          answer: ["stayed"],
          tr: { ru: "В июле мы гостили у бабушки и дедушки.", uz: "Iyulda buvi-bobomiznikida turdik." },
          hint: {
            en: "The letter before y is a vowel (a).",
            ru: "Перед y стоит гласная (a).",
            uz: "y dan oldin unli harf (a) turibdi.",
          },
          why: {
            en: "Vowel + y keeps the y: stay → stayed (like play → played).",
            ru: "После гласной y сохраняется: stay → stayed (как play → played).",
            uz: "Unlidan keyin y saqlanadi: stay → stayed (play → played kabi).",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e10", kind: "fill", instr: FILL_VERB,
          prompt: "We ___ (plan) our trip to Khiva for weeks.",
          answer: ["planned"],
          tr: { ru: "Мы несколько недель планировали поездку в Хиву.", uz: "Xivaga safarimizni bir necha hafta rejalashtirdik." },
          hint: {
            en: "plan = one vowel + one consonant at the end. What happens to the n?",
            ru: "plan оканчивается на одну гласную + одну согласную. Что происходит с n?",
            uz: "plan bitta unli + bitta undosh bilan tugaydi. n bilan nima bo‘ladi?",
          },
          why: {
            en: "Short verb, one vowel + one consonant: double it: plan → planned.",
            ru: "Короткий глагол на одну гласную + одну согласную: согласная удваивается: plan → planned.",
            uz: "Qisqa fe’l, bitta unli + bitta undosh: undosh ikkilanadi: plan → planned.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e11", kind: "match",
          instr: {
            en: "Match each verb with the sound of its -ed ending.",
            ru: "Соедините каждый глагол с тем, как звучит его окончание -ed.",
            uz: "Har bir fe’lni -ed qo‘shimchasining talaffuzi bilan moslashtiring.",
          },
          pairs: [
            { en: "walked", m: { en: "/t/ — walkt", ru: "/t/ — walkt", uz: "/t/ — walkt" } },
            { en: "played", m: { en: "/d/ — playd", ru: "/d/ — playd", uz: "/d/ — playd" } },
            { en: "needed", m: { en: "/ɪd/ — need-id (extra syllable)", ru: "/ɪd/ — need-id (лишний слог)", uz: "/ɪd/ — need-id (qo‘shimcha bo‘g‘in)" } },
          ],
          hint: {
            en: "Only verbs ending in t or d get an extra syllable.",
            ru: "Лишний слог появляется только после t или d.",
            uz: "Qo‘shimcha bo‘g‘in faqat t yoki d dan keyin paydo bo‘ladi.",
          },
          why: {
            en: "walk ends in /k/ (voiceless) → /t/; play ends in a vowel → /d/; need ends in /d/ → /ɪd/.",
            ru: "walk оканчивается на глухой /k/ → /t/; play — на гласный → /d/; need — на /d/ → /ɪd/.",
            uz: "walk jarangsiz /k/ bilan tugaydi → /t/; play unli bilan → /d/; need /d/ bilan → /ɪd/.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e12", kind: "mc",
          instr: { en: "Choose the verb where -ed is an extra syllable.", ru: "Выберите глагол, в котором -ed образует отдельный слог.", uz: "-ed alohida bo‘g‘in bo‘ladigan fe’lni tanlang." },
          prompt: "Which past form has an extra syllable /ɪd/?",
          options: ["watched", "visited", "cleaned", "stopped"], answer: 1,
          wrong: {
            0: { en: "watch ends in /tʃ/, so -ed is /t/: watcht — one syllable.", ru: "watch оканчивается на /tʃ/, поэтому -ed звучит как /t/: watcht — один слог.", uz: "watch /tʃ/ bilan tugaydi, shuning uchun -ed /t/ bo‘ladi: watcht — bitta bo‘g‘in." },
            3: { en: "stop ends in /p/, so -ed is /t/: stopt.", ru: "stop оканчивается на /p/, поэтому -ed звучит как /t/: stopt.", uz: "stop /p/ bilan tugaydi, shuning uchun -ed /t/ bo‘ladi: stopt." },
          },
          hint: {
            en: "Look for a verb that ends in t or d.",
            ru: "Найдите глагол, который оканчивается на t или d.",
            uz: "t yoki d bilan tugaydigan fe’lni toping.",
          },
          why: {
            en: "visit ends in t, so we say vi-si-tid /ˈvɪzɪtɪd/. The others add only a /t/ or /d/ sound.",
            ru: "visit оканчивается на t, поэтому говорим vi-si-tid /ˈvɪzɪtɪd/. В остальных добавляется только звук /t/ или /d/.",
            uz: "visit t bilan tugaydi, shuning uchun vi-si-tid /ˈvɪzɪtɪd/ deymiz. Qolganlarida faqat /t/ yoki /d/ tovushi qo‘shiladi.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e13", kind: "fill", instr: FILL_VERB,
          prompt: "Madina ___ (make) a big cake for her mum's birthday.",
          answer: ["made"],
          tr: { ru: "Мадина испекла большой торт на день рождения мамы.", uz: "Madina oyisining tug‘ilgan kuniga katta tort tayyorladi." },
          hint: {
            en: "Make is irregular. It is one of the twelve verbs in this lesson.",
            ru: "Make — неправильный глагол, один из двенадцати в этом уроке.",
            uz: "Make — noto‘g‘ri fe’l, bu darsdagi o‘n ikkita fe’ldan biri.",
          },
          why: {
            en: "make → made. Never “maked”.",
            ru: "make → made. Никогда не «maked».",
            uz: "make → made. Hech qachon “maked” emas.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e14", kind: "mc", instr: CHOOSE,
          prompt: "I ___ in Bukhara when I was a child, but now I live in Tashkent.",
          options: ["live", "lived", "was live", "living"], answer: 1,
          wrong: {
            0: { en: "Live is for now. Your childhood is finished.", ru: "Live — про настоящее. А детство уже прошло.", uz: "Live — hozir uchun. Bolalik esa o‘tib ketgan." },
            2: { en: "Do not put was before another verb. Use one past form: lived.", ru: "Не ставьте was перед другим глаголом. Нужна одна форма: lived.", uz: "Boshqa fe’ldan oldin was qo‘ymang. Bitta shakl kerak: lived." },
          },
          hint: {
            en: "It was true before, but it is not true now.",
            ru: "Раньше это было так, а сейчас уже нет.",
            uz: "Avval shunday edi, hozir esa unday emas.",
          },
          why: {
            en: "A finished situation (when I was a child) → Past Simple: lived. Now → Present Simple: live.",
            ru: "Законченная ситуация (when I was a child) → Past Simple: lived. Сейчас → Present Simple: live.",
            uz: "Tugagan holat (when I was a child) → Past Simple: lived. Hozir → Present Simple: live.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e15", kind: "fix", instr: FIX,
          sentence: "Yesterday I go to the bazaar with my mother.", at: 2, answer: ["went"],
          hint: {
            en: "Look at the first word. Which verb does not match it?",
            ru: "Посмотрите на первое слово. Какой глагол с ним не сочетается?",
            uz: "Birinchi so‘zga qarang. Qaysi fe’l unga mos emas?",
          },
          why: {
            en: "Yesterday is in the past, so go → went: Yesterday I went to the bazaar with my mother.",
            ru: "Yesterday — прошлое, поэтому go → went: Yesterday I went to the bazaar with my mother.",
            uz: "Yesterday — o‘tgan vaqt, shuning uchun go → went: Yesterday I went to the bazaar with my mother.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e16", kind: "fix", instr: FIX,
          sentence: "The driver stoped the car near the park.", at: 2, answer: ["stopped"],
          hint: {
            en: "Check the spelling of the past verb.",
            ru: "Проверьте написание глагола в прошедшем времени.",
            uz: "O‘tgan zamondagi fe’lning yozilishini tekshiring.",
          },
          why: {
            en: "stop = one vowel + one consonant, so the p is doubled: stopped.",
            ru: "stop — одна гласная + одна согласная, поэтому p удваивается: stopped.",
            uz: "stop — bitta unli + bitta undosh, shuning uchun p ikkilanadi: stopped.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e6", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "We studyed English last night.",
            "He played chess with his friend yesterday.",
            "My brother buyed a new phone.",
            "They saw the match on TV.",
            "I ate plov two days ago.",
          ],
          answer: [1, 3, 4],
          hint: {
            en: "Check the spelling of -ed and the irregular verbs.",
            ru: "Проверьте написание -ed и неправильные глаголы.",
            uz: "-ed ning yozilishini va noto‘g‘ri fe’llarni tekshiring.",
          },
          why: {
            en: "Study → studied (consonant + y → -ied) and buy → bought (irregular). The other sentences are correct.",
            ru: "Study → studied (согласная + y → -ied), buy → bought (неправильный глагол). Остальные предложения правильные.",
            uz: "Study → studied (undosh + y → -ied), buy → bought (noto‘g‘ri fe’l). Qolgan gaplar to‘g‘ri.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e17", kind: "order", instr: ORDER,
          words: ["Aziz", "made", "a", "big", "breakfast", "for", "his", "family."], extra: ["maked"],
          tr: { ru: "Азиз приготовил большой завтрак для своей семьи.", uz: "Aziz oilasi uchun katta nonushta tayyorladi." },
          hint: {
            en: "Subject + past verb + what + for whom. One word is extra.",
            ru: "Подлежащее + глагол в прошедшем + что + для кого. Одно слово лишнее.",
            uz: "Ega + o‘tgan zamondagi fe’l + nima + kim uchun. Bitta so‘z ortiqcha.",
          },
          why: {
            en: "Aziz made a big breakfast for his family. “maked” is wrong: make → made.",
            ru: "Aziz made a big breakfast for his family. «maked» — ошибка: make → made.",
            uz: "Aziz made a big breakfast for his family. “maked” xato: make → made.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e18", kind: "listen", instr: LISTEN,
          say: "Last Saturday Dilnoza cleaned the flat in the morning, and in the afternoon she went to the cinema with Olga.",
          prompt: "What did Dilnoza do in the afternoon?",
          options: ["She cleaned the flat.", "She went to the cinema.", "She visited her grandmother.", "She stayed at home."], answer: 1,
          wrong: {
            0: { en: "She did that in the morning.", ru: "Это она делала утром.", uz: "Buni u ertalab qildi." },
          },
          hint: {
            en: "Listen for “in the afternoon”.",
            ru: "Обратите внимание на слова in the afternoon.",
            uz: "“in the afternoon” so‘zlariga quloq soling.",
          },
          why: {
            en: "In the morning she cleaned the flat; in the afternoon she went to the cinema with Olga.",
            ru: "Утром она убрала квартиру, а днём пошла в кино с Ольгой.",
            uz: "Ertalab u kvartirani yig‘ishtirdi, tushdan keyin esa Olga bilan kinoga bordi.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e7", kind: "listen", instr: LISTEN,
          say: "Yesterday I got up late and missed the bus, so I took a taxi to work.",
          prompt: "How did the speaker get to work?",
          options: ["By bus", "By taxi", "On foot", "By metro"], answer: 1,
          hint: {
            en: "The speaker missed something. What did they use instead?",
            ru: "Говорящий на что-то опоздал. На чём он поехал вместо этого?",
            uz: "So‘zlovchi nimagadir ulgurmadi. Uning o‘rniga nimada ketdi?",
          },
          why: {
            en: "The speaker missed the bus, so they took a taxi.",
            ru: "Говорящий опоздал на автобус (missed the bus), поэтому поехал на такси (took a taxi).",
            uz: "So‘zlovchi avtobusga ulgurmadi (missed the bus), shuning uchun taksida ketdi (took a taxi).",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e8", kind: "dict", instr: DICT,
          say: "We went to the park last Sunday.",
          answer: ["We went to the park last Sunday."],
          hint: {
            en: "Go is irregular. What is its past form?",
            ru: "Go — неправильный глагол. Какая у него форма прошедшего времени?",
            uz: "Go — noto‘g‘ri fe’l. Uning o‘tgan zamon shakli qanday?",
          },
          why: {
            en: "Last Sunday is a finished time, so we use went, the past form of go.",
            ru: "Last Sunday — законченное время, поэтому используем went — форму прошедшего времени глагола go.",
            uz: "Last Sunday — tugagan vaqt, shuning uchun go fe’lining o‘tgan zamon shakli went ishlatiladi.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e19", kind: "dict", instr: DICT,
          say: "My sister stayed at home and watched a film.",
          answer: ["My sister stayed at home and watched a film."],
          hint: {
            en: "Two regular verbs. Both end in -ed, but you hear /d/ and /t/.",
            ru: "Два правильных глагола. Оба на -ed, но слышны /d/ и /t/.",
            uz: "Ikkita to‘g‘ri fe’l. Ikkalasi -ed bilan, lekin /d/ va /t/ eshitiladi.",
          },
          why: {
            en: "stayed /steɪd/ and watched /wɒtʃt/: the sound is different, but the spelling is always -ed.",
            ru: "stayed /steɪd/ и watched /wɒtʃt/: звучат по-разному, но пишутся всегда с -ed.",
            uz: "stayed /steɪd/ va watched /wɒtʃt/: talaffuzi har xil, lekin doim -ed bilan yoziladi.",
          },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Say -ed as /t/, /d/ or /ɪd/ — do not add an extra syllable where there is none.",
          ru: "Послушайте и повторите. Произносите -ed как /t/, /d/ или /ɪd/ — не добавляйте лишний слог там, где его нет.",
          uz: "Tinglang va takrorlang. -ed ni /t/, /d/ yoki /ɪd/ deb talaffuz qiling — kerak bo‘lmagan joyda qo‘shimcha bo‘g‘in qo‘shmang.",
        },
        lines: [
          { voice: "f", text: "I worked late and walked home.", tr: { ru: "Я работала допоздна и пошла домой пешком.", uz: "Kech soatgacha ishladim va uyga piyoda qaytdim." } },
          { voice: "m", text: "We played football and stayed in the park.", tr: { ru: "Мы играли в футбол и остались в парке.", uz: "Futbol o‘ynadik va bog‘da qoldik." } },
          { voice: "f2", text: "She wanted to visit her aunt, so she visited her on Friday.", tr: { ru: "Она хотела навестить тётю, поэтому навестила её в пятницу.", uz: "U xolasini ko‘rgisi keldi, shuning uchun juma kuni uning oldiga bordi." } },
          { voice: "m2", text: "I went to the market and bought some fruit.", tr: { ru: "Я сходил на рынок и купил фруктов.", uz: "Bozorga bordim va meva sotib oldim." } },
          { voice: "f", text: "Then I came home and made dinner.", tr: { ru: "Потом я пришла домой и приготовила ужин.", uz: "Keyin uyga kelib, kechki ovqat tayyorladim." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write about a special day or a short trip you remember (50–70 words). Use at least four regular verbs and four irregular verbs.",
          ru: "Напишите об особенном дне или короткой поездке, которые вы помните (50–70 слов). Используйте минимум четыре правильных и четыре неправильных глагола.",
          uz: "Esingizda qolgan maxsus kun yoki qisqa safar haqida yozing (50–70 so‘z). Kamida to‘rtta to‘g‘ri va to‘rtta noto‘g‘ri fe’l ishlating.",
        },
        tips: [
          { en: "Say when it happened first: Last summer… / Two years ago…", ru: "Сначала скажите, когда это было: Last summer… / Two years ago…", uz: "Avval qachon bo‘lganini ayting: Last summer… / Two years ago…" },
          { en: "Check every verb: -ed, or an irregular form?", ru: "Проверьте каждый глагол: -ed или неправильная форма?", uz: "Har bir fe’lni tekshiring: -ed mi yoki noto‘g‘ri shaklmi?" },
          { en: "Connect actions with and, then, and so.", ru: "Соединяйте действия словами and, then и so.", uz: "Harakatlarni and, then va so bilan bog‘lang." },
        ],
        model: "Last summer my family and I went to Khiva for three days. We stayed in a small hotel near the old city. On the first day we walked along the city walls and visited a beautiful mosque. My little brother wanted to climb a tower, so we climbed it together. In the evening we ate delicious shivit oshi and I bought a hat for my father. I really enjoyed the trip.",
        modelTr: {
          ru: "Прошлым летом мы с семьёй на три дня ездили в Хиву. Мы жили в маленькой гостинице рядом со старым городом. В первый день мы гуляли по городским стенам и посетили красивую мечеть. Мой младший брат хотел подняться на башню, и мы поднялись вместе. Вечером мы ели вкусный шивит оши, а я купил шапку для папы. Мне очень понравилась поездка.",
          uz: "O‘tgan yozda oilam bilan uch kunga Xivaga bordik. Eski shahar yaqinidagi kichik mehmonxonada turdik. Birinchi kuni shahar devorlari bo‘ylab yurdik va chiroyli masjidni ziyorat qildik. Ukam minoraga chiqmoqchi edi, shuning uchun birga chiqdik. Kechqurun mazali shivit oshi yedik, men esa dadamga do‘ppi sotib oldim. Safar menga juda yoqdi.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-past-q1", kind: "mc", instr: CHOOSE,
        prompt: "It was hot, so Olga ___ the window.",
        options: ["open", "opened", "openned", "was open"], answer: 1,
        hint: { en: "open is stressed on the first syllable: O-pen.", ru: "В open ударение на первом слоге: O-pen.", uz: "open da urg‘u birinchi bo‘g‘inda: O-pen." },
        why: { en: "open → opened. The n is not doubled because the stress is not at the end.", ru: "open → opened. n не удваивается, потому что ударение не на последнем слоге.", uz: "open → opened. Urg‘u oxirida bo‘lmagani uchun n ikkilanmaydi." },
      },
      {
        id: "a2-past-q2", kind: "fill", instr: FILL_VERB,
        prompt: "They ___ (try) the new café near the station.",
        answer: ["tried"],
        tr: { ru: "Они попробовали новое кафе возле вокзала.", uz: "Ular vokzal yonidagi yangi kafeni sinab ko‘rishdi." },
        hint: { en: "Consonant + y.", ru: "Согласная + y.", uz: "Undosh + y." },
        why: { en: "try → tried: y changes to i after a consonant.", ru: "try → tried: после согласной y меняется на i.", uz: "try → tried: undoshdan keyin y i ga almashadi." },
      },
      {
        id: "a2-past-q3", kind: "mc",
        instr: { en: "Choose the verb where -ed is an extra syllable.", ru: "Выберите глагол, в котором -ed образует отдельный слог.", uz: "-ed alohida bo‘g‘in bo‘ladigan fe’lni tanlang." },
        prompt: "Which past form has the sound /ɪd/ at the end?",
        options: ["looked", "decided", "enjoyed"], answer: 1,
        hint: { en: "Which verb ends in t or d?", ru: "Какой глагол оканчивается на t или d?", uz: "Qaysi fe’l t yoki d bilan tugaydi?" },
        why: { en: "decide ends in /d/, so decided = de-ci-did. looked ends in /t/, enjoyed in /d/.", ru: "decide оканчивается на /d/, поэтому decided = de-ci-did. В looked слышно /t/, в enjoyed — /d/.", uz: "decide /d/ bilan tugaydi, shuning uchun decided = de-ci-did. looked da /t/, enjoyed da /d/ eshitiladi." },
      },
      {
        id: "a2-past-q4", kind: "fix", instr: FIX,
        sentence: "We eated plov at my aunt's house.", at: 1, answer: ["ate", "had"],
        hint: { en: "Eat is irregular.", ru: "Eat — неправильный глагол.", uz: "Eat — noto‘g‘ri fe’l." },
        why: { en: "eat → ate: We ate plov at my aunt's house.", ru: "eat → ate — неправильный глагол: We ate plov at my aunt's house.", uz: "eat → ate — noto‘g‘ri fe’l: We ate plov at my aunt's house." },
      },
      {
        id: "a2-past-q5", kind: "order", instr: ORDER,
        words: ["My", "parents", "bought", "a", "new", "car."], extra: ["buyed"],
        tr: { ru: "Мои родители купили новую машину.", uz: "Ota-onam yangi mashina sotib olishdi." },
        hint: { en: "One word is extra — which past form of buy is right?", ru: "Одно слово лишнее — какая форма buy правильная?", uz: "Bitta so‘z ortiqcha — buy ning qaysi shakli to‘g‘ri?" },
        why: { en: "My parents bought a new car. buy → bought, never buyed.", ru: "My parents bought a new car. buy → bought, а не buyed.", uz: "My parents bought a new car. buy → bought, buyed emas." },
      },
    ],
  },
  {
    id: "a2-pastq", level: "a2", unit: "a2-u1", title: "Past Simple: questions and negatives",
    mins: 20, skills: ["grammar", "speaking", "listening"],
    goal: {
      en: "You will be able to say what did NOT happen with didn't, ask yes/no questions with Did…? and give short answers, and ask wh-questions, including questions like Who called?",
      ru: "Вы сможете говорить, чего НЕ было, с помощью didn't, задавать общие вопросы с Did…? и давать краткие ответы, а также задавать специальные вопросы, включая вопросы типа Who called?",
      uz: "Siz didn't yordamida nima bo‘lMAganini ayta olasiz, Did…? bilan umumiy savol berib, qisqa javob qaytara olasiz hamda maxsus savollar, jumladan Who called? kabi savollar tuza olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Negatives: didn't + base verb", ru: "Отрицание: didn't + начальная форма", uz: "Inkor: didn't + fe’lning boshlang‘ich shakli" },
        body: {
          en: "To make a negative in the Past Simple, put didn't (did not) before the verb. Did already shows the past, so the main verb goes back to its base form: I didn't go (NOT I didn't went). It is the same for all persons. The verb be is different: it has its own negatives, wasn't and weren't, without did.",
          ru: "Чтобы построить отрицание в Past Simple, поставьте didn't (did not) перед глаголом. Did уже показывает прошедшее время, поэтому основной глагол возвращается в начальную форму: I didn't go (НЕ I didn't went). Для всех лиц форма одна. Глагол be — исключение: у него свои отрицания wasn't и weren't, без did.",
          uz: "Past Simple da inkor gap tuzish uchun fe’ldan oldin didn't (did not) qo‘yiladi. Did o‘tgan zamonni allaqachon ko‘rsatadi, shuning uchun asosiy fe’l boshlang‘ich shaklga qaytadi: I didn't go (I didn't went — XATO). Barcha shaxslar uchun bir xil. Be fe’li bundan mustasno: uning o‘z inkor shakllari bor — wasn't va weren't, did ishlatilmaydi.",
        },
        rules: [
          {
            en: "+  She went to the party.   −  She didn't go to the party.",
            ru: "+  She went to the party.   −  She didn't go to the party.",
            uz: "+  She went to the party.   −  She didn't go to the party.",
          },
          {
            en: "didn't = did not. In speaking we nearly always say didn't.",
            ru: "didn't = did not. В разговорной речи почти всегда говорят didn't.",
            uz: "didn't = did not. Og‘zaki nutqda deyarli doim didn't deyiladi.",
          },
          {
            en: "be: I wasn't at home. They weren't tired. (NOT I didn't be, NOT I didn't tired.)",
            ru: "be: I wasn't at home. They weren't tired. (НЕ I didn't be, НЕ I didn't tired.)",
            uz: "be: I wasn't at home. They weren't tired. (I didn't be ham, I didn't tired ham XATO.)",
          },
          {
            en: "Do not use was with other verbs: I didn't go (NOT I wasn't go).",
            ru: "Не используйте was с другими глаголами: I didn't go (НЕ I wasn't go).",
            uz: "Was ni boshqa fe’llar bilan ishlatmang: I didn't go (I wasn't go — XATO).",
          },
        ],
        pattern: "subject + didn't + base verb",
      },
      {
        t: "explain",
        head: { en: "Yes/no questions and short answers", ru: "Общие вопросы и краткие ответы", uz: "Umumiy savollar va qisqa javoblar" },
        body: {
          en: "In Russian and Uzbek you can make a question with your voice or with -mi: «Ты ходил?», «Bordingmi?». In English you need Did at the start: Did + subject + base verb? Answer with a short answer: Yes, I did. / No, I didn't. Do not repeat the main verb in a short answer. With be, the question starts with Was / Were.",
          ru: "В русском вопрос можно задать одной интонацией: «Ты ходил?» В английском нужен Did в начале: Did + подлежащее + начальная форма? Отвечают кратко: Yes, I did. / No, I didn't. Основной глагол в кратком ответе не повторяют. С be вопрос начинается с Was / Were.",
          uz: "O‘zbek tilida savol -mi bilan yoki ohang bilan tuziladi: «Bordingmi?». Ingliz tilida esa gap boshida Did kerak: Did + ega + boshlang‘ich shakl? Qisqa javob beriladi: Yes, I did. / No, I didn't. Qisqa javobda asosiy fe’l takrorlanmaydi. Be bilan savol Was / Were bilan boshlanadi.",
        },
        rules: [
          {
            en: "?  Did you see the match?  —  Yes, I did. / No, I didn't.",
            ru: "?  Did you see the match?  —  Yes, I did. / No, I didn't.",
            uz: "?  Did you see the match?  —  Yes, I did. / No, I didn't.",
          },
          {
            en: "Did is the same for everyone: Did she…? Did they…? (NOT Does she… for the past.)",
            ru: "Did одинаков для всех: Did she…? Did they…? (НЕ Does she… для прошлого.)",
            uz: "Did hamma uchun bir xil: Did she…? Did they…? (O‘tgan zamon uchun Does she… emas.)",
          },
          {
            en: "be: Were you at home? — Yes, I was. / No, I wasn't.",
            ru: "be: Were you at home? — Yes, I was. / No, I wasn't.",
            uz: "be: Were you at home? — Yes, I was. / No, I wasn't.",
          },
          {
            en: "Your voice goes up at the end of a yes/no question: Did you like it? ↗",
            ru: "В общем вопросе голос в конце поднимается: Did you like it? ↗",
            uz: "Umumiy savolda ovoz oxirida ko‘tariladi: Did you like it? ↗",
          },
        ],
        pattern: "Did + subject + base verb …?  ·  Yes, I did. / No, I didn't.",
      },
      {
        t: "explain",
        head: { en: "Wh-questions and subject questions", ru: "Специальные вопросы и вопросы к подлежащему", uz: "Maxsus savollar va egaga beriladigan savollar" },
        body: {
          en: "For most wh-questions, put the question word before did: Where did you go? What did she buy? But when who or what is the SUBJECT (the person or thing that did the action), there is no did and the verb is in the past form: Who called you? What happened? Compare: Who did you call? (you called someone) and Who called you? (someone called you).",
          ru: "В большинстве специальных вопросов вопросительное слово ставится перед did: Where did you go? What did she buy? Но если who или what — это ПОДЛЕЖАЩЕЕ (тот, кто совершил действие), did не нужен, а глагол стоит в прошедшей форме: Who called you? (Кто тебе звонил?) What happened? (Что случилось?) Сравните: Who did you call? (Кому ты звонил?) и Who called you? (Кто тебе звонил?).",
          uz: "Ko‘pchilik maxsus savollarda so‘roq so‘zi did dan oldin keladi: Where did you go? What did she buy? Lekin who yoki what gapning EGASI bo‘lsa (ya’ni harakatni bajargan kishi yoki narsa), did ishlatilmaydi va fe’l o‘tgan zamon shaklida bo‘ladi: Who called you? (Senga kim qo‘ng‘iroq qildi?) What happened? (Nima bo‘ldi?) Solishtiring: Who did you call? (Sen kimga qo‘ng‘iroq qilding?) va Who called you? (Senga kim qo‘ng‘iroq qildi?).",
        },
        rules: [
          {
            en: "Question word + did + subject + base verb: When did they arrive? Why did you leave?",
            ru: "Вопросительное слово + did + подлежащее + начальная форма: When did they arrive? Why did you leave?",
            uz: "So‘roq so‘zi + did + ega + boshlang‘ich shakl: When did they arrive? Why did you leave?",
          },
          {
            en: "Who / What as subject + past verb (no did): Who won the match? What happened?",
            ru: "Who / What как подлежащее + глагол в прошедшем (без did): Who won the match? What happened?",
            uz: "Who / What ega bo‘lsa + o‘tgan zamon fe’li (did siz): Who won the match? What happened?",
          },
          {
            en: "Negative questions: Why didn't you come? (didn't goes before the subject).",
            ru: "Отрицательные вопросы: Why didn't you come? (didn't ставится перед подлежащим).",
            uz: "Inkor savollar: Why didn't you come? (didn't egadan oldin keladi).",
          },
        ],
        pattern: "Where did you go?  ·  Who went? (no did)",
      },
      {
        t: "examples",
        items: [
          { en: "I didn't go to school yesterday — I was ill.", tr: { ru: "Вчера я не ходил в школу — я болел.", uz: "Kecha maktabga bormadim — kasal edim." }, hl: "didn't go" },
          { en: "Timur didn't call me last night.", tr: { ru: "Тимур не позвонил мне вчера вечером.", uz: "Temur kecha kechqurun menga qo‘ng‘iroq qilmadi." }, hl: "didn't call" },
          {
            en: "We didn't have time for breakfast.", tr: { ru: "У нас не было времени позавтракать.", uz: "Nonushtaga vaqtimiz bo‘lmadi." }, hl: "didn't have",
            note: { en: "didn't + have, not had.", ru: "didn't + have, а не had.", uz: "didn't + have, had emas." },
          },
          {
            en: "I wasn't at home, so I didn't hear the phone.", tr: { ru: "Меня не было дома, поэтому я не слышал телефон.", uz: "Uyda yo‘q edim, shuning uchun telefonni eshitmadim." }, hl: "wasn't",
            note: { en: "be → wasn't (no did). Other verbs → didn't.", ru: "be → wasn't (без did). Другие глаголы → didn't.", uz: "be → wasn't (did siz). Boshqa fe’llar → didn't." },
          },
          { en: "Did you watch the match on Saturday? — Yes, I did.", tr: { ru: "Ты смотрел матч в субботу? — Да, смотрел.", uz: "Shanba kuni o‘yinni ko‘rdingmi? — Ha, ko‘rdim." }, hl: "Did you watch" },
          { en: "Did Olga pass her exam? — No, she didn't.", tr: { ru: "Ольга сдала экзамен? — Нет, не сдала.", uz: "Olga imtihondan o‘tdimi? — Yo‘q, o‘tmadi." }, hl: "No, she didn't" },
          { en: "Where did you buy that jacket?", tr: { ru: "Где ты купил эту куртку?", uz: "U kurtkani qayerdan sotib olding?" }, hl: "Where did you buy" },
          { en: "What time did the train arrive?", tr: { ru: "Во сколько прибыл поезд?", uz: "Poyezd soat nechada yetib keldi?" }, hl: "did the train arrive" },
          { en: "Why didn't you come to the party?", tr: { ru: "Почему ты не пришёл на вечеринку?", uz: "Nega bazmga kelmading?" }, hl: "Why didn't you come" },
          {
            en: "Who called you this morning?", tr: { ru: "Кто тебе звонил сегодня утром?", uz: "Bugun ertalab senga kim qo‘ng‘iroq qildi?" }, hl: "Who called",
            note: { en: "Who is the subject (the person who called), so there is no did.", ru: "Who — подлежащее (тот, кто звонил), поэтому did не нужен.", uz: "Who — ega (qo‘ng‘iroq qilgan kishi), shuning uchun did kerak emas." },
          },
          {
            en: "Who did you see at the wedding?", tr: { ru: "Кого ты видел на свадьбе?", uz: "To‘yda kimni ko‘rding?" }, hl: "Who did you see",
            note: { en: "Here you are the subject: you saw someone. So we need did.", ru: "Здесь подлежащее — you: ты кого-то видел. Поэтому нужен did.", uz: "Bu yerda ega — you: sen kimnidir ko‘rding. Shuning uchun did kerak." },
          },
          { en: "What happened to your phone?", tr: { ru: "Что случилось с твоим телефоном?", uz: "Telefoningga nima bo‘ldi?" }, hl: "What happened" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "happen", ipa: "/ˈhæpən/", pos: "verb",
            def: { en: "to take place, often by chance (past: happened)", ru: "происходить, случаться (прош.: happened)", uz: "sodir bo‘lmoq, yuz bermoq (o‘tgan zamon: happened)" },
            tr: { ru: "случаться", uz: "sodir bo‘lmoq" },
            ex: "What happened at the meeting?",
            exTr: { ru: "Что случилось на собрании?", uz: "Yig‘ilishda nima bo‘ldi?" },
          },
          {
            w: "pass", ipa: "/pɑːs/", pos: "verb",
            def: { en: "to get a good enough result in an exam (past: passed)", ru: "сдать экзамен, получить достаточный результат (прош.: passed)", uz: "imtihondan o‘tmoq, yetarli natija olmoq (o‘tgan zamon: passed)" },
            tr: { ru: "сдать (экзамен)", uz: "topshirmoq, o‘tmoq" },
            ex: "Did you pass your driving test?",
            exTr: { ru: "Ты сдал экзамен по вождению?", uz: "Haydovchilik imtihonidan o‘tdingmi?" },
          },
          {
            w: "fail", ipa: "/feɪl/", pos: "verb",
            def: { en: "to not pass an exam (past: failed)", ru: "не сдать экзамен, провалить (прош.: failed)", uz: "imtihondan o‘ta olmaslik, yiqilmoq (o‘tgan zamon: failed)" },
            tr: { ru: "провалить", uz: "yiqilmoq (imtihondan)" },
            ex: "He failed the maths test, but he didn't give up.",
            exTr: { ru: "Он провалил тест по математике, но не сдался.", uz: "U matematika testidan yiqildi, lekin taslim bo‘lmadi." },
          },
          {
            w: "miss", ipa: "/mɪs/", pos: "verb",
            def: { en: "to be too late for a bus, train or plane (past: missed)", ru: "опоздать на автобус, поезд или самолёт (прош.: missed)", uz: "avtobus, poyezd yoki samolyotga kechikib qolmoq (o‘tgan zamon: missed)" },
            tr: { ru: "опоздать на, пропустить", uz: "ulgurmay qolmoq" },
            ex: "I missed the last bus and walked home.",
            exTr: { ru: "Я опоздал на последний автобус и пошёл домой пешком.", uz: "Oxirgi avtobusga ulgurmay, uyga piyoda bordim." },
          },
          {
            w: "forget", ipa: "/fəˈɡet/", pos: "verb",
            def: { en: "to not remember something (past: forgot)", ru: "не вспомнить, забыть (прош.: forgot)", uz: "esdan chiqarmoq (o‘tgan zamon: forgot)" },
            tr: { ru: "забывать", uz: "unutmoq" },
            ex: "I didn't forget your birthday!",
            exTr: { ru: "Я не забыл про твой день рождения!", uz: "Tug‘ilgan kuningni unutmadim!" },
          },
          {
            w: "lose", ipa: "/luːz/", pos: "verb",
            def: { en: "to not have something any more because you can't find it (past: lost)", ru: "потерять что-то (прош.: lost)", uz: "biror narsani yo‘qotmoq (o‘tgan zamon: lost)" },
            tr: { ru: "терять", uz: "yo‘qotmoq" },
            ex: "Where did you lose your keys?",
            exTr: { ru: "Где ты потерял ключи?", uz: "Kalitlaringni qayerda yo‘qotding?" },
          },
          {
            w: "invite", ipa: "/ɪnˈvaɪt/", pos: "verb",
            def: { en: "to ask someone to come to an event (past: invited)", ru: "позвать кого-то на мероприятие (прош.: invited)", uz: "kimnidir tadbirga chaqirmoq (o‘tgan zamon: invited)" },
            tr: { ru: "приглашать", uz: "taklif qilmoq" },
            ex: "Who did you invite to your party?",
            exTr: { ru: "Кого ты пригласил на вечеринку?", uz: "Bazmingga kimlarni taklif qilding?" },
          },
          {
            w: "answer", ipa: "/ˈɑːnsə/", pos: "verb",
            def: { en: "to reply to a question, a message or the phone (past: answered)", ru: "ответить на вопрос, сообщение или звонок (прош.: answered)", uz: "savol, xabar yoki qo‘ng‘iroqqa javob bermoq (o‘tgan zamon: answered)" },
            tr: { ru: "отвечать", uz: "javob bermoq" },
            ex: "Why didn't you answer my message?",
            exTr: { ru: "Почему ты не ответил на моё сообщение?", uz: "Nega xabarimga javob bermading?" },
          },
          {
            w: "hear", ipa: "/hɪə/", pos: "verb",
            def: { en: "to get sounds with your ears (past: heard /hɜːd/)", ru: "воспринимать звуки ушами (прош.: heard /hɜːd/)", uz: "quloq bilan tovushni qabul qilmoq (o‘tgan zamon: heard /hɜːd/)" },
            tr: { ru: "слышать", uz: "eshitmoq" },
            ex: "Did you hear the news?",
            exTr: { ru: "Ты слышал новости?", uz: "Yangilikni eshitdingmi?" },
          },
          {
            w: "wedding", ipa: "/ˈwedɪŋ/", pos: "noun",
            def: { en: "a ceremony and party when two people get married", ru: "церемония и праздник, когда двое вступают в брак", uz: "ikki kishi turmush qurganda o‘tkaziladigan marosim va bazm" },
            tr: { ru: "свадьба", uz: "to‘y" },
            ex: "We danced all night at my cousin's wedding.",
            exTr: { ru: "Мы всю ночь танцевали на свадьбе моего двоюродного брата.", uz: "Amakivachchamning to‘yida tun bo‘yi raqsga tushdik." },
          },
          {
            w: "ill", ipa: "/ɪl/", pos: "adjective",
            def: { en: "not well, sick", ru: "нездоровый, больной", uz: "betob, kasal" },
            tr: { ru: "больной", uz: "kasal" },
            ex: "She was ill, so she didn't come to work.",
            exTr: { ru: "Она болела, поэтому не пришла на работу.", uz: "U kasal edi, shuning uchun ishga kelmadi." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "Timur, did you go to Anna's birthday party on Saturday?", tr: { ru: "Тимур, ты ходил на день рождения Анны в субботу?", uz: "Temur, shanba kuni Annaning tug‘ilgan kuniga bordingmi?" } },
          { who: "Timur", voice: "m", text: "No, I didn't. I wasn't well.", tr: { ru: "Нет, не ходил. Я плохо себя чувствовал.", uz: "Yo‘q, bormadim. Mazam yo‘q edi." } },
          { who: "Madina", voice: "f", text: "Oh no! What happened?", tr: { ru: "Ой! Что случилось?", uz: "Voy! Nima bo‘ldi?" } },
          { who: "Timur", voice: "m", text: "I ate some bad fish on Friday, and I didn't sleep all night.", tr: { ru: "В пятницу я съел несвежую рыбу и всю ночь не спал.", uz: "Juma kuni buzilgan baliq yeb qo‘ydim va tun bo‘yi uxlamadim." } },
          { who: "Madina", voice: "f", text: "Poor you! Did you see a doctor?", tr: { ru: "Бедняга! Ты ходил к врачу?", uz: "Bechora! Shifokorga uchradingmi?" } },
          { who: "Timur", voice: "m", text: "Yes, I did. She gave me some medicine. So who went to the party?", tr: { ru: "Да. Она дала мне лекарство. Ну а кто пошёл на вечеринку?", uz: "Ha. U menga dori berdi. Xo‘sh, bazmga kimlar bordi?" } },
          { who: "Madina", voice: "f", text: "Everyone! Olga, Aziz, Sara… We danced until midnight.", tr: { ru: "Все! Ольга, Азиз, Сара… Мы танцевали до полуночи.", uz: "Hamma! Olga, Aziz, Sara… Yarim tungacha raqsga tushdik." } },
          { who: "Timur", voice: "m", text: "Did Anna like my present? I sent it with Aziz.", tr: { ru: "Анне понравился мой подарок? Я передал его через Азиза.", uz: "Anna sovg‘amni yoqtirdimi? Uni Aziz orqali yubordim." } },
          { who: "Madina", voice: "f", text: "Yes, she did! She loved it.", tr: { ru: "Да! Он ей очень понравился.", uz: "Ha! Unga juda yoqdi." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I didn't went to the party.", right: "I didn't go to the party.",
            why: {
              en: "After didn't, use the base verb. Did already shows the past.",
              ru: "После didn't глагол стоит в начальной форме — прошедшее время уже показано словом did.",
              uz: "Didn't dan keyin fe’l boshlang‘ich shaklda bo‘ladi — o‘tgan zamonni did allaqachon ko‘rsatgan.",
            },
          },
          {
            wrong: "Did you saw Aziz yesterday?", right: "Did you see Aziz yesterday?",
            why: {
              en: "Only ONE past form in a question: did. The main verb stays in the base form: see.",
              ru: "В вопросе только ОДНА форма прошедшего времени — did. Основной глагол остаётся в начальной форме: see.",
              uz: "Savolda faqat BITTA o‘tgan zamon shakli bo‘ladi — did. Asosiy fe’l boshlang‘ich shaklda qoladi: see.",
            },
          },
          {
            wrong: "You went to the market yesterday?", right: "Did you go to the market yesterday?",
            why: {
              en: "In Russian and Uzbek the voice or -mi makes the question. In English a normal question needs Did at the start.",
              ru: "В русском вопрос создаёт интонация. В английском обычному вопросу нужен Did в начале.",
              uz: "O‘zbek tilida savolni -mi yoki ohang yasaydi. Ingliz tilida oddiy savol boshida Did bo‘lishi kerak.",
            },
          },
          {
            wrong: "Where you bought this bag?", right: "Where did you buy this bag?",
            why: {
              en: "Wh-question: question word + did + subject + base verb.",
              ru: "Специальный вопрос: вопросительное слово + did + подлежащее + начальная форма.",
              uz: "Maxsus savol: so‘roq so‘zi + did + ega + boshlang‘ich shakl.",
            },
          },
          {
            wrong: "Who did call you?", right: "Who called you?",
            why: {
              en: "Who is the subject here (the person who called), so we do not use did: Who called you?",
              ru: "Здесь who — подлежащее (тот, кто звонил), поэтому did не нужен: Who called you?",
              uz: "Bu yerda who — ega (qo‘ng‘iroq qilgan kishi), shuning uchun did ishlatilmaydi: Who called you?",
            },
          },
          {
            wrong: "I wasn't go to work on Monday.", right: "I didn't go to work on Monday.",
            why: {
              en: "Wasn't is only for be (I wasn't at work). For other verbs, use didn't + base verb.",
              ru: "Wasn't — только для be (I wasn't at work). С другими глаголами — didn't + начальная форма.",
              uz: "Wasn't faqat be uchun (I wasn't at work). Boshqa fe’llar bilan — didn't + boshlang‘ich shakl.",
            },
          },
        ],
      },
      {
        t: "ex",
        ex: {
          id: "a2-pastq-e1", kind: "mc", instr: CHOOSE,
          prompt: "She ___ to work yesterday because she was ill.",
          options: ["didn't went", "didn't go", "not went", "doesn't go"], answer: 1,
          wrong: {
            0: { en: "After didn't, the verb goes back to the base form: go.", ru: "После didn't глагол возвращается в начальную форму: go.", uz: "Didn't dan keyin fe’l boshlang‘ich shaklga qaytadi: go." },
            2: { en: "English needs a helper verb for negatives: didn't.", ru: "В английском для отрицания нужен вспомогательный глагол: didn't.", uz: "Ingliz tilida inkor uchun yordamchi fe’l kerak: didn't." },
            3: { en: "Doesn't is for the present. Yesterday is the past.", ru: "Doesn't — для настоящего времени. Yesterday — прошлое.", uz: "Doesn't — hozirgi zamon uchun. Yesterday — o‘tgan vaqt." },
          },
          hint: { en: "didn't + which form of the verb?", ru: "didn't + какая форма глагола?", uz: "didn't + fe’lning qaysi shakli?" },
          why: { en: "Past negative: didn't + base verb: She didn't go to work.", ru: "Отрицание в прошедшем: didn't + начальная форма: She didn't go to work.", uz: "O‘tgan zamonda inkor: didn't + boshlang‘ich shakl: She didn't go to work." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-pastq-e2", kind: "fill",
          instr: { en: "Make the verb negative.", ru: "Поставьте глагол в отрицательную форму.", uz: "Fe’lni inkor shaklga qo‘ying." },
          prompt: "We ___ (watch) TV last night. We read books.",
          answer: ["didn't watch", "did not watch"],
          tr: { ru: "Вчера вечером мы не смотрели телевизор. Мы читали книги.", uz: "Kecha kechqurun televizor ko‘rmadik. Kitob o‘qidik." },
          hint: { en: "didn't + base verb. No -ed!", ru: "didn't + начальная форма. Без -ed!", uz: "didn't + boshlang‘ich shakl. -ed siz!" },
          why: { en: "We didn't watch TV. The -ed goes away after didn't.", ru: "We didn't watch TV. После didn't окончание -ed исчезает.", uz: "We didn't watch TV. Didn't dan keyin -ed tushib qoladi." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-pastq-e3", kind: "fill", instr: FILL_VERB,
          prompt: "Did you ___ (enjoy) the concert last night?",
          answer: ["enjoy"],
          tr: { ru: "Тебе понравился концерт вчера вечером?", uz: "Kechagi konsert senga yoqdimi?" },
          hint: { en: "The question already has Did.", ru: "В вопросе уже есть Did.", uz: "Savolda Did allaqachon bor." },
          why: { en: "Did + subject + base verb: Did you enjoy…? (not enjoyed).", ru: "Did + подлежащее + начальная форма: Did you enjoy…? (а не enjoyed).", uz: "Did + ega + boshlang‘ich shakl: Did you enjoy…? (enjoyed emas)." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-pastq-e4", kind: "mc", instr: CHOOSE,
          prompt: "Did Aziz call you? — Yes, he ___.",
          options: ["did", "called", "does", "was"], answer: 0,
          wrong: {
            1: { en: "A short answer repeats the helper verb, not the main verb.", ru: "В кратком ответе повторяют вспомогательный глагол, а не основной.", uz: "Qisqa javobda asosiy fe’l emas, yordamchi fe’l takrorlanadi." },
            3: { en: "The question uses did, so the short answer uses did too.", ru: "Вопрос построен с did, значит и краткий ответ — с did.", uz: "Savol did bilan tuzilgan, demak qisqa javob ham did bilan." },
          },
          hint: { en: "Look at the first word of the question.", ru: "Посмотрите на первое слово вопроса.", uz: "Savolning birinchi so‘ziga qarang." },
          why: { en: "Did…? → Yes, he did. / No, he didn't.", ru: "Вопрос с Did…? → краткий ответ: Yes, he did. / No, he didn't.", uz: "Did…? → Yes, he did. / No, he didn't." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-pastq-e5", kind: "match",
          instr: { en: "Match each question with the best answer.", ru: "Соедините каждый вопрос с подходящим ответом.", uz: "Har bir savolni mos javob bilan moslashtiring." },
          pairs: [
            { en: "Did you like the film?", m: { en: "Yes, I did. It was great.", ru: "Yes, I did. It was great.", uz: "Yes, I did. It was great." } },
            { en: "Where did you go?", m: { en: "To the mountains.", ru: "To the mountains.", uz: "To the mountains." } },
            { en: "When did you arrive?", m: { en: "Two hours ago.", ru: "Two hours ago.", uz: "Two hours ago." } },
            { en: "Who did you go with?", m: { en: "With my cousin.", ru: "With my cousin.", uz: "With my cousin." } },
            { en: "What did you buy?", m: { en: "A new jacket.", ru: "A new jacket.", uz: "A new jacket." } },
            { en: "Why did you leave early?", m: { en: "Because I was tired.", ru: "Because I was tired.", uz: "Because I was tired." } },
          ],
          hint: { en: "Where → a place, When → a time, Who → a person, Why → because…", ru: "Where → место, When → время, Who → человек, Why → because…", uz: "Where → joy, When → vaqt, Who → shaxs, Why → because…" },
          why: { en: "A yes/no question gets Yes/No; a wh-question gets information: place, time, person, thing or reason.", ru: "На общий вопрос отвечают Yes/No, на специальный — информацией: место, время, человек, вещь или причина.", uz: "Umumiy savolga Yes/No bilan, maxsus savolga esa ma’lumot bilan javob beriladi: joy, vaqt, shaxs, narsa yoki sabab." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-pastq-e6", kind: "order", instr: ORDER_Q,
          words: ["Where", "did", "you", "buy", "these", "shoes?"], extra: ["bought"],
          tr: { ru: "Где ты купил эти туфли?", uz: "Bu tuflini qayerdan sotib olding?" },
          hint: { en: "Question word + did + subject + base verb. One word is extra.", ru: "Вопросительное слово + did + подлежащее + начальная форма. Одно слово лишнее.", uz: "So‘roq so‘zi + did + ega + boshlang‘ich shakl. Bitta so‘z ortiqcha." },
          why: { en: "Where did you buy these shoes? After did we use buy, not bought.", ru: "Where did you buy these shoes? После did — buy, а не bought.", uz: "Where did you buy these shoes? Did dan keyin bought emas, buy." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-pastq-e7", kind: "order", instr: ORDER_Q,
          words: ["What", "time", "did", "the", "film", "start?"], extra: ["started"],
          tr: { ru: "Во сколько начался фильм?", uz: "Film soat nechada boshlandi?" },
          hint: { en: "What time + did + subject + verb. One word is extra.", ru: "What time + did + подлежащее + глагол. Одно слово лишнее.", uz: "What time + did + ega + fe’l. Bitta so‘z ortiqcha." },
          why: { en: "What time did the film start? — the film is the subject; start stays in the base form.", ru: "What time did the film start? — the film — подлежащее, start остаётся в начальной форме.", uz: "What time did the film start? — the film — ega, start boshlang‘ich shaklda qoladi." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-pastq-e8", kind: "fill",
          instr: { en: "Write the question word.", ru: "Впишите вопросительное слово.", uz: "So‘roq so‘zini yozing." },
          prompt: "___ did you go to Samarkand? — Last summer.",
          answer: ["When"],
          tr: { ru: "Когда ты ездил в Самарканд? — Прошлым летом.", uz: "Samarqandga qachon borgansan? — O‘tgan yozda." },
          hint: { en: "The answer is a time.", ru: "Ответ — это время.", uz: "Javob — vaqt." },
          why: { en: "Last summer answers the question When…?", ru: "Last summer — ответ на вопрос When…? (Когда?)", uz: "Last summer — When…? (Qachon?) savoliga javob." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-pastq-e9", kind: "mc", instr: CHOOSE,
          prompt: "Someone ate my sandwich! ___ my sandwich?",
          options: ["Who ate", "Who did eat", "Who did ate", "Who eats"], answer: 0,
          wrong: {
            1: { en: "Who is the subject (the person who ate), so we don't need did.", ru: "Who — подлежащее (тот, кто съел), поэтому did не нужен.", uz: "Who — ega (yegan kishi), shuning uchun did kerak emas." },
            2: { en: "Two past forms together (did + ate) are always wrong.", ru: "Две формы прошедшего времени подряд (did + ate) — всегда ошибка.", uz: "Ikkita o‘tgan zamon shakli birga (did + ate) har doim xato." },
            3: { en: "Eats is the present. It happened in the past.", ru: "Eats — настоящее время, а это уже случилось.", uz: "Eats — hozirgi zamon, bu esa allaqachon bo‘lib o‘tgan." },
          },
          hint: { en: "We don't know the person who did the action. Is who the subject?", ru: "Мы не знаем, кто совершил действие. Who — подлежащее?", uz: "Harakatni kim qilganini bilmaymiz. Who — egami?" },
          why: { en: "Subject question: Who + past verb: Who ate my sandwich?", ru: "Вопрос к подлежащему: Who + глагол в прошедшем: Who ate my sandwich?", uz: "Egaga savol: Who + o‘tgan zamon fe’li: Who ate my sandwich?" },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-pastq-e10", kind: "mc",
          instr: { en: "Choose the correct question.", ru: "Выберите правильный вопрос.", uz: "To‘g‘ri savolni tanlang." },
          prompt: "Madina visited somebody on Sunday. You want to know WHO she visited. You ask:",
          options: ["Who visited Madina?", "Who did Madina visit?", "Who Madina visited?"], answer: 1,
          wrong: {
            0: { en: "This asks about the visitor — the person who came to Madina.", ru: "Это вопрос о том, кто пришёл к Мадине.", uz: "Bu Madinaning oldiga kim kelgani haqida savol." },
            2: { en: "Madina is the subject, so we need did: Who did Madina visit?", ru: "Подлежащее — Madina, поэтому нужен did: Who did Madina visit?", uz: "Ega — Madina, shuning uchun did kerak: Who did Madina visit?" },
          },
          hint: { en: "Madina did the action. Who is the object.", ru: "Действие совершила Мадина. Who — дополнение.", uz: "Harakatni Madina bajargan. Who — to‘ldiruvchi." },
          why: { en: "Madina visited someone → Who did Madina visit? Madina is the subject, so we need did.", ru: "Мадина навестила кого-то → Who did Madina visit? (Кого навестила Мадина?)", uz: "Madina kimnidir yo‘qladi → Who did Madina visit? (Madina kimni yo‘qladi?)" },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-pastq-e11", kind: "fill",
          instr: { en: "Write one verb in the correct form.", ru: "Напишите один глагол в правильной форме.", uz: "Bitta fe’lni to‘g‘ri shaklda yozing." },
          prompt: "What ___ (happen) at school today? You look upset.",
          answer: ["happened"],
          tr: { ru: "Что случилось сегодня в школе? Ты выглядишь расстроенным.", uz: "Bugun maktabda nima bo‘ldi? Xafa ko‘rinasan." },
          hint: { en: "What is the subject here. No did.", ru: "Здесь what — подлежащее. Без did.", uz: "Bu yerda what — ega. Did siz." },
          why: { en: "What happened? — what is the subject, so the verb is in the past form, without did.", ru: "What happened? — what является подлежащим, поэтому глагол в прошедшей форме, без did.", uz: "What happened? — what ega, shuning uchun fe’l o‘tgan zamon shaklida, did siz." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-pastq-e12", kind: "fix", instr: FIX,
          sentence: "I didn't went to school on Monday.", at: 2, answer: ["go"],
          hint: { en: "How many past forms does the sentence have?", ru: "Сколько форм прошедшего времени в предложении?", uz: "Gapda nechta o‘tgan zamon shakli bor?" },
          why: { en: "didn't + base verb: I didn't go to school on Monday.", ru: "didn't + начальная форма: I didn't go to school on Monday.", uz: "didn't + boshlang‘ich shakl: I didn't go to school on Monday." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-pastq-e13", kind: "fix", instr: FIX,
          sentence: "Did your brother passed his driving test?", at: 3, answer: ["pass"],
          hint: { en: "The question starts with Did. Check the main verb.", ru: "Вопрос начинается с Did. Проверьте основной глагол.", uz: "Savol Did bilan boshlanadi. Asosiy fe’lni tekshiring." },
          why: { en: "Did + subject + base verb: Did your brother pass his driving test?", ru: "Did + подлежащее + начальная форма: Did your brother pass his driving test?", uz: "Did + ega + boshlang‘ich shakl: Did your brother pass his driving test?" },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-pastq-e14", kind: "fix", instr: FIX,
          sentence: "She wasn't go to school yesterday.", at: 1, answer: ["didn't", "couldn't"],
          hint: { en: "Go is not be. Which helper do we use with normal verbs?", ru: "Go — это не be. Какой вспомогательный глагол нужен с обычными глаголами?", uz: "Go — be emas. Oddiy fe’llar bilan qaysi yordamchi fe’l ishlatiladi?" },
          why: { en: "Wasn't is only for be. With go, use didn't: She didn't go to school yesterday.", ru: "Wasn't — только для be. С go нужно didn't: She didn't go to school yesterday.", uz: "Wasn't faqat be uchun. Go bilan didn't ishlatiladi: She didn't go to school yesterday." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-pastq-e15", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "Did you see Olga yesterday?",
            "He didn't finished his homework.",
            "Who told you the news?",
            "Where you went on Sunday?",
            "They weren't at home last night.",
          ],
          answer: [0, 2, 4],
          hint: { en: "Check: did + base verb, did in wh-questions, no did in subject questions, wasn't/weren't with be.", ru: "Проверьте: did + начальная форма, did в специальных вопросах, без did в вопросах к подлежащему, wasn't/weren't с be.", uz: "Tekshiring: did + boshlang‘ich shakl, maxsus savolda did, egaga savolda did yo‘q, be bilan wasn't/weren't." },
          why: {
            en: "He didn't finish (base verb after didn't). Where did you go on Sunday? (did is missing). The other three are correct.",
            ru: "He didn't finish (после didn't — начальная форма). Where did you go on Sunday? (пропущен did). Остальные три правильные.",
            uz: "He didn't finish (didn't dan keyin boshlang‘ich shakl). Where did you go on Sunday? (did tushib qolgan). Qolgan uchtasi to‘g‘ri.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-pastq-e16", kind: "listen", instr: LISTEN,
          say: "I didn't go to the gym yesterday because it rained all day, so I stayed at home and read a book.",
          prompt: "Why didn't the speaker go to the gym?",
          options: ["Because it rained", "Because she was ill", "Because the gym was closed", "Because she wanted to read"], answer: 0,
          hint: { en: "Listen for the word because.", ru: "Обратите внимание на слово because.", uz: "because so‘ziga quloq soling." },
          why: { en: "She didn't go because it rained all day. She read a book at home after that.", ru: "Она не пошла, потому что весь день шёл дождь. Книгу она читала уже дома.", uz: "U bormadi, chunki kun bo‘yi yomg‘ir yog‘di. Kitobni esa uyda o‘qidi." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-pastq-e17", kind: "listen", instr: LISTEN,
          say: "Who made this cake? It's delicious! — Madina did. She got up early this morning and made it for us.",
          prompt: "Who made the cake?",
          options: ["Madina", "The first speaker", "Madina's mother", "Nobody knows"], answer: 0,
          hint: { en: "Listen to the short answer: … did.", ru: "Слушайте краткий ответ: … did.", uz: "Qisqa javobga quloq soling: … did." },
          why: { en: "Who made this cake? — Madina did. A short answer to a subject question: name + did.", ru: "Who made this cake? — Madina did. Краткий ответ на вопрос к подлежащему: имя + did.", uz: "Who made this cake? — Madina did. Egaga savolga qisqa javob: ism + did." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-pastq-e18", kind: "dict", instr: DICT,
          say: "Why didn't you answer my message?",
          answer: ["Why didn't you answer my message?", "Why did you not answer my message?"],
          hint: { en: "A negative question: Why + didn't + you + base verb.", ru: "Отрицательный вопрос: Why + didn't + you + начальная форма.", uz: "Inkor savol: Why + didn't + you + boshlang‘ich shakl." },
          why: { en: "Why didn't you answer my message? — answer stays in the base form after didn't.", ru: "Why didn't you answer my message? — после didn't answer остаётся в начальной форме.", uz: "Why didn't you answer my message? — didn't dan keyin answer boshlang‘ich shaklda qoladi." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Read the dialogue aloud. You are Sara: answer Tom's questions. Make your voice go up in yes/no questions.",
          ru: "Прочитайте диалог вслух. Вы — Сара: отвечайте на вопросы Тома. В общих вопросах поднимайте голос в конце.",
          uz: "Dialogni ovoz chiqarib o‘qing. Siz — Sara: Tomning savollariga javob bering. Umumiy savollarda ovozingizni oxirida ko‘taring.",
        },
        lines: [
          { who: "Tom", voice: "m", text: "Did you go to the bazaar this morning?", tr: { ru: "Ты ходила на базар сегодня утром?", uz: "Bugun ertalab bozorga bordingmi?" } },
          { who: "Sara", voice: "f", text: "Yes, I did. I bought some fruit and bread.", tr: { ru: "Да. Я купила фруктов и хлеба.", uz: "Ha. Meva va non sotib oldim." } },
          { who: "Tom", voice: "m", text: "Did you buy any tomatoes?", tr: { ru: "А помидоры купила?", uz: "Pomidor ham oldingmi?" } },
          { who: "Sara", voice: "f", text: "No, I didn't. They were too expensive.", tr: { ru: "Нет, не купила. Они были слишком дорогие.", uz: "Yo‘q, olmadim. Juda qimmat edi." } },
          { who: "Tom", voice: "m", text: "Who did you meet there?", tr: { ru: "Кого ты там встретила?", uz: "U yerda kimni uchratding?" } },
          { who: "Sara", voice: "f", text: "I met Dilnoza. She didn't recognise me at first!", tr: { ru: "Я встретила Дилнозу. Она меня сначала не узнала!", uz: "Dilnozani uchratdim. U meni avvaliga tanimadi!" } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write about a day when things went wrong (50–70 words). Say what you didn't do, and write three questions a friend could ask you about it.",
          ru: "Напишите о дне, когда всё пошло не так (50–70 слов). Скажите, чего вы не сделали, и напишите три вопроса, которые мог бы задать вам друг.",
          uz: "Hamma narsa noto‘g‘ri ketgan kun haqida yozing (50–70 so‘z). Nima qilmaganingizni ayting va do‘stingiz bu haqda sizga berishi mumkin bo‘lgan uchta savol yozing.",
        },
        tips: [
          { en: "didn't + base verb: I didn't hear the alarm.", ru: "didn't + начальная форма: I didn't hear the alarm.", uz: "didn't + boshlang‘ich shakl: I didn't hear the alarm." },
          { en: "Use one subject question: Who helped you? / What happened next?", ru: "Используйте один вопрос к подлежащему: Who helped you? / What happened next?", uz: "Egaga beriladigan bitta savol ishlating: Who helped you? / What happened next?" },
        ],
        model: "Last Monday was a terrible day. I didn't hear my alarm, so I got up late. I didn't have breakfast and I missed the bus. At work I didn't have my laptop because I forgot it at home. My friend asked me: \"Did you call your boss? What happened after that? Who helped you?\" My colleague Aziz helped me, and the day ended well.",
        modelTr: {
          ru: "Прошлый понедельник был ужасным днём. Я не услышал будильник и поэтому встал поздно. Я не позавтракал и опоздал на автобус. На работе у меня не было ноутбука, потому что я забыл его дома. Мой друг спросил: «Ты позвонил начальнику? Что было потом? Кто тебе помог?» Мне помог коллега Азиз, и день закончился хорошо.",
          uz: "O‘tgan dushanba dahshatli kun bo‘ldi. Budilnikni eshitmadim, shuning uchun kech turdim. Nonushta qilmadim va avtobusga ulgurmadim. Ishda noutbukim yo‘q edi, chunki uni uyda unutib qoldirgandim. Do‘stim mendan so‘radi: «Rahbaringga qo‘ng‘iroq qildingmi? Keyin nima bo‘ldi? Senga kim yordam berdi?» Menga hamkasbim Aziz yordam berdi va kun yaxshi tugadi.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-pastq-q1", kind: "mc", instr: CHOOSE,
        prompt: "We ___ to the cinema last night. We stayed at home.",
        options: ["didn't go", "didn't went", "don't go", "not went"], answer: 0,
        hint: { en: "Past negative: didn't + ?", ru: "Отрицание в прошедшем: didn't + ?", uz: "O‘tgan zamon inkori: didn't + ?" },
        why: { en: "didn't + base verb: We didn't go to the cinema.", ru: "didn't + начальная форма: We didn't go to the cinema.", uz: "didn't + boshlang‘ich shakl: We didn't go to the cinema." },
      },
      {
        id: "a2-pastq-q2", kind: "mc", instr: CHOOSE,
        prompt: "Did Sara and Tom come to the wedding? — No, they ___.",
        options: ["didn't", "don't", "weren't", "not"], answer: 0,
        hint: { en: "The question starts with Did.", ru: "Вопрос начинается с Did.", uz: "Savol Did bilan boshlanadi." },
        why: { en: "Did…? → No, they didn't.", ru: "Did…? → No, they didn't.", uz: "Did…? → No, they didn't." },
      },
      {
        id: "a2-pastq-q3", kind: "order", instr: ORDER_Q,
        words: ["What", "did", "your", "sister", "buy?"], extra: ["bought"],
        tr: { ru: "Что купила твоя сестра?", uz: "Opang nima sotib oldi?" },
        hint: { en: "What + did + subject + base verb. One word is extra.", ru: "What + did + подлежащее + начальная форма. Одно слово лишнее.", uz: "What + did + ega + boshlang‘ich shakl. Bitta so‘z ortiqcha." },
        why: { en: "What did your sister buy? — buy, not bought, after did.", ru: "What did your sister buy? — после did buy, а не bought.", uz: "What did your sister buy? — did dan keyin bought emas, buy." },
      },
      {
        id: "a2-pastq-q4", kind: "fix", instr: FIX,
        sentence: "Did she went to the bank?", at: 2, answer: ["go"],
        hint: { en: "One past form is enough.", ru: "Одной формы прошедшего времени достаточно.", uz: "Bitta o‘tgan zamon shakli yetarli." },
        why: { en: "Did she go to the bank? — did + base verb.", ru: "Did she go to the bank? — did + начальная форма.", uz: "Did she go to the bank? — did + boshlang‘ich shakl." },
      },
      {
        id: "a2-pastq-q5", kind: "mc", instr: CHOOSE,
        prompt: "___ the window? — Tom did. He's very sorry.",
        options: ["Who broke", "Who did broke", "Who broken"], answer: 0,
        hint: { en: "We want to know the person who did it.", ru: "Мы хотим узнать, кто это сделал.", uz: "Buni kim qilganini bilmoqchimiz." },
        why: { en: "Subject question, no did: Who broke the window? — Tom did.", ru: "Вопрос к подлежащему, без did: Who broke the window? — Tom did.", uz: "Egaga savol, did siz: Who broke the window? — Tom did." },
      },
    ],
  },
  {
    id: "a2-ago", level: "a2", unit: "a2-u1", title: "Time expressions: ago, last, yesterday",
    mins: 20, skills: ["grammar", "vocabulary", "reading"],
    goal: {
      en: "You will be able to say exactly when something happened: two days ago, last week, yesterday morning, last night, in 2019, on Friday, when I was a child.",
      ru: "Вы сможете точно сказать, когда что-то произошло: two days ago, last week, yesterday morning, last night, in 2019, on Friday, when I was a child.",
      uz: "Siz biror voqea aynan qachon bo‘lganini ayta olasiz: two days ago, last week, yesterday morning, last night, in 2019, on Friday, when I was a child.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "ago: a period of time + ago", ru: "ago: период времени + ago", uz: "ago: vaqt oralig‘i + ago" },
        body: {
          en: "Ago means “before now”. It always comes AFTER the period of time: two days ago, ten minutes ago, a long time ago. Russian «два дня назад» and Uzbek «ikki kun oldin» have the same word order, so just put ago where you put назад or oldin. But don't translate oldin as before: “before two days” is wrong. We use ago with the Past Simple. To ask, say: How long ago did you…?",
          ru: "Ago значит «тому назад». Оно всегда стоит ПОСЛЕ периода времени: two days ago, ten minutes ago, a long time ago. В русском «два дня назад» порядок слов такой же — просто ставьте ago туда, где стоит «назад». Не переводите «назад» / «до» как before: “before two days” — ошибка. Ago используется с Past Simple. Вопрос: How long ago did you…? (Как давно ты…?)",
          uz: "Ago “hozirdan oldin” degani. U doim vaqt oralig‘idan KEYIN keladi: two days ago, ten minutes ago, a long time ago. O‘zbekcha «ikki kun oldin» da so‘z tartibi xuddi shunday — ago ni oldin turgan joyga qo‘ying. Faqat oldin ni before deb tarjima qilmang: “before two days” — xato. Ago Past Simple bilan ishlatiladi. Savol: How long ago did you…? (Qancha vaqt oldin…?)",
        },
        rules: [
          {
            en: "number + minutes / hours / days / weeks / months / years + ago: three years ago.",
            ru: "число + minutes / hours / days / weeks / months / years + ago: three years ago.",
            uz: "son + minutes / hours / days / weeks / months / years + ago: three years ago.",
          },
          {
            en: "a / an for one: a week ago, an hour ago, a long time ago.",
            ru: "a / an вместо «один»: a week ago, an hour ago, a long time ago.",
            uz: "“bir” o‘rniga a / an: a week ago, an hour ago, a long time ago.",
          },
          {
            en: "ago counts back from NOW. later counts forward from a moment in the story: She moved in 1970. Two years later, she got married.",
            ru: "ago отсчитывает назад от СЕЙЧАС. later — вперёд от момента в рассказе: She moved in 1970. Two years later, she got married.",
            uz: "ago HOZIRDAN orqaga sanaydi. later esa hikoyadagi bir paytdan oldinga: She moved in 1970. Two years later, she got married.",
          },
        ],
        pattern: "two days ago · an hour ago · How long ago did you…?",
      },
      {
        t: "explain",
        head: { en: "last, yesterday, this", ru: "last, yesterday, this", uz: "last, yesterday, this" },
        body: {
          en: "Last means “the one before this one”: last week, last month, last year, last Monday, last summer. Don't put the or a preposition before it: “in last week”, “on last Monday” and “the last year” are wrong. Yesterday goes with parts of the day: yesterday morning, yesterday afternoon, yesterday evening, but we say last night (NOT yesterday night). For two days before today, say the day before yesterday.",
          ru: "Last значит «предыдущий»: last week, last month, last year, last Monday, last summer. Перед ним не ставится ни the, ни предлог. В русском «НА прошлой неделе», «В прошлом году» есть предлог, а в английском нет: “in last week”, “on last Monday”, “the last year” — ошибки. Yesterday сочетается с частями дня: yesterday morning, yesterday afternoon, yesterday evening, но «вчера ночью / вчера вечером» чаще всего — last night (НЕ yesterday night). «Позавчера» — the day before yesterday.",
          uz: "Last “oldingi, o‘tgan” degani: last week, last month, last year, last Monday, last summer. Undan oldin the ham, predlog ham qo‘yilmaydi: “in last week”, “on last Monday”, “the last year” — xato. O‘zbekchadagi “o‘tgan hafta” kabi, to‘g‘ridan-to‘g‘ri last week deyiladi. Yesterday kun qismlari bilan keladi: yesterday morning, yesterday afternoon, yesterday evening, lekin “kecha kechasi / kecha kechqurun” uchun last night deyiladi (yesterday night emas). “O‘tgan kuni” (kechadan oldingi kun) — the day before yesterday.",
        },
        rules: [
          {
            en: "last + week / month / year / Monday / summer / night — no the, no in / on.",
            ru: "last + week / month / year / Monday / summer / night — без the, без in / on.",
            uz: "last + week / month / year / Monday / summer / night — the siz, in / on siz.",
          },
          {
            en: "yesterday + morning / afternoon / evening. But: last night.",
            ru: "yesterday + morning / afternoon / evening. Но: last night.",
            uz: "yesterday + morning / afternoon / evening. Lekin: last night.",
          },
          {
            en: "this morning / this afternoon = earlier today (it is finished, so use the Past Simple): I saw him this morning.",
            ru: "this morning / this afternoon = раньше сегодня (если это время уже прошло — Past Simple): I saw him this morning.",
            uz: "this morning / this afternoon = bugun, avvalroq (vaqt o‘tib ketgan bo‘lsa — Past Simple): I saw him this morning.",
          },
        ],
        pattern: "last week · yesterday morning · last night · the day before yesterday",
      },
      {
        t: "explain",
        head: { en: "in, on, at and when…", ru: "in, on, at и when…", uz: "in, on, at va when…" },
        body: {
          en: "For other past times, use the same prepositions as always: in + year / month / season / decade, on + day / date, at + clock time. To talk about a period of your life, use when + was: when I was a child, when I was ten. Time phrases usually go at the end of the sentence, but you can also start with them: Two years ago, we moved to Moscow.",
          ru: "Для других моментов в прошлом используйте те же предлоги, что и всегда: in + год / месяц / время года / десятилетие, on + день / дата, at + время на часах. Чтобы говорить о периоде жизни, используйте when + was: when I was a child (когда я был ребёнком), when I was ten. Выражения времени обычно стоят в конце предложения, но могут стоять и в начале: Two years ago, we moved to Moscow.",
          uz: "O‘tmishdagi boshqa vaqtlar uchun odatdagi predloglar ishlatiladi: in + yil / oy / fasl / o‘n yillik, on + kun / sana, at + soat. Hayotingizdagi bir davr haqida gapirish uchun when + was ishlatiladi: when I was a child (bolaligimda), when I was ten (o‘n yoshligimda). Vaqt iboralari odatda gap oxirida turadi, lekin gap boshida ham kelishi mumkin: Two years ago, we moved to Moscow.",
        },
        rules: [
          {
            en: "in 2019 · in May · in the summer · in the 1990s",
            ru: "in 2019 · in May · in the summer · in the 1990s",
            uz: "in 2019 · in May · in the summer · in the 1990s",
          },
          {
            en: "on Monday · on 5 May · on my birthday · at six o'clock",
            ru: "on Monday · on 5 May · on my birthday · at six o'clock",
            uz: "on Monday · on 5 May · on my birthday · at six o'clock",
          },
          {
            en: "be born: I was born in 2008 (NOT I born, NOT I am born).",
            ru: "be born: I was born in 2008 — «я родился» (НЕ I born, НЕ I am born).",
            uz: "be born: I was born in 2008 — “men tug‘ilganman” (I born ham, I am born ham XATO).",
          },
        ],
        pattern: "in 2019 · on Monday · at six · when I was ten",
      },
      {
        t: "examples",
        items: [
          { en: "I moved to Tashkent three years ago.", tr: { ru: "Я переехал в Ташкент три года назад.", uz: "Uch yil oldin Toshkentga ko‘chib keldim." }, hl: "three years ago" },
          { en: "The film started ten minutes ago.", tr: { ru: "Фильм начался десять минут назад.", uz: "Film o‘n daqiqa oldin boshlandi." }, hl: "ten minutes ago" },
          {
            en: "We went to the mountains last summer.", tr: { ru: "Прошлым летом мы ездили в горы.", uz: "O‘tgan yozda tog‘ga bordik." }, hl: "last summer",
            note: { en: "No in, no the: last summer.", ru: "Без in и без the: last summer.", uz: "in ham, the ham yo‘q: last summer." },
          },
          {
            en: "Anna called me last night.", tr: { ru: "Анна позвонила мне вчера вечером.", uz: "Anna kecha kechqurun menga qo‘ng‘iroq qildi." }, hl: "last night",
            note: { en: "last night, NOT yesterday night.", ru: "last night, а НЕ yesterday night.", uz: "last night, yesterday night EMAS." },
          },
          { en: "Did you see Timur yesterday afternoon?", tr: { ru: "Ты видел Тимура вчера днём?", uz: "Kecha tushdan keyin Temurni ko‘rdingmi?" }, hl: "yesterday afternoon" },
          { en: "I saw Aziz the day before yesterday.", tr: { ru: "Я видел Азиза позавчера.", uz: "Azizni o‘tgan kuni ko‘rdim." }, hl: "the day before yesterday" },
          {
            en: "This morning I had breakfast at seven.", tr: { ru: "Сегодня утром я позавтракал в семь.", uz: "Bugun ertalab soat yettida nonushta qildim." }, hl: "This morning",
            note: { en: "The morning is over, so we use the Past Simple.", ru: "Утро уже прошло, поэтому Past Simple.", uz: "Ertalab o‘tib ketgan, shuning uchun Past Simple." },
          },
          { en: "My parents got married in 1999.", tr: { ru: "Мои родители поженились в 1999 году.", uz: "Ota-onam 1999-yilda turmush qurishgan." }, hl: "in 1999" },
          { en: "My grandfather was born in the 1950s.", tr: { ru: "Мой дедушка родился в 1950-х.", uz: "Bobom 1950-yillarda tug‘ilgan." }, hl: "in the 1950s" },
          { en: "Olga arrived on Friday evening.", tr: { ru: "Ольга приехала в пятницу вечером.", uz: "Olga juma kuni kechqurun yetib keldi." }, hl: "on Friday evening" },
          { en: "I started school when I was six.", tr: { ru: "Я пошёл в школу, когда мне было шесть.", uz: "Olti yoshimda maktabga borganman." }, hl: "when I was six" },
          { en: "A long time ago, people crossed the desert by camel.", tr: { ru: "Давным-давно люди пересекали пустыню на верблюдах.", uz: "Qadim zamonlarda odamlar sahroni tuyada kesib o‘tishgan." }, hl: "A long time ago" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "last", ipa: "/lɑːst/", pos: "adjective",
            def: { en: "the one before this one: last week = the week before this week", ru: "предыдущий: last week = неделя перед этой", uz: "oldingi, o‘tgan: last week = shu haftadan oldingi hafta" },
            tr: { ru: "прошлый", uz: "o‘tgan" },
            ex: "We had a test last Tuesday.",
            exTr: { ru: "В прошлый вторник у нас была контрольная.", uz: "O‘tgan seshanba kuni bizda nazorat ishi bo‘ldi." },
          },
          {
            w: "last night", ipa: "/ˌlɑːst ˈnaɪt/", pos: "phrase",
            def: { en: "yesterday evening or during the night", ru: "вчера вечером или прошлой ночью", uz: "kecha kechqurun yoki o‘tgan tunda" },
            tr: { ru: "вчера вечером, прошлой ночью", uz: "kecha kechqurun, kechasi" },
            ex: "I didn't sleep well last night.",
            exTr: { ru: "Я плохо спал прошлой ночью.", uz: "Kecha kechasi yaxshi uxlay olmadim." },
          },
          {
            w: "the day before yesterday", ipa: "/ðə ˌdeɪ bɪˌfɔː ˈjestədeɪ/", pos: "phrase",
            def: { en: "two days before today", ru: "за два дня до сегодня", uz: "bugundan ikki kun oldin" },
            tr: { ru: "позавчера", uz: "o‘tgan kuni" },
            ex: "The parcel arrived the day before yesterday.",
            exTr: { ru: "Посылка пришла позавчера.", uz: "Posilka o‘tgan kuni keldi." },
          },
          {
            w: "the other day", ipa: "/ði ˈʌðə deɪ/", pos: "phrase",
            def: { en: "a few days ago (we don't say exactly when)", ru: "на днях, несколько дней назад (без точной даты)", uz: "yaqinda, bir necha kun oldin (aniq vaqtsiz)" },
            tr: { ru: "на днях", uz: "yaqinda, bir kuni" },
            ex: "I met your brother the other day.",
            exTr: { ru: "На днях я встретил твоего брата.", uz: "Yaqinda akangni uchratdim." },
          },
          {
            w: "a long time ago", ipa: "/ə ˌlɒŋ taɪm əˈɡəʊ/", pos: "phrase",
            def: { en: "many years before now", ru: "много лет назад", uz: "ko‘p yillar oldin" },
            tr: { ru: "давно, давным-давно", uz: "ancha oldin, qadimda" },
            ex: "I read that book a long time ago.",
            exTr: { ru: "Я читал эту книгу очень давно.", uz: "U kitobni ancha oldin o‘qiganman." },
          },
          {
            w: "later", ipa: "/ˈleɪtə/", pos: "adverb",
            def: { en: "after the time you are talking about: two years later", ru: "после того момента, о котором идёт речь: two years later — два года спустя", uz: "gap ketayotgan vaqtdan keyin: two years later — ikki yildan keyin" },
            tr: { ru: "позже, спустя", uz: "keyin, keyinroq" },
            ex: "They met in May and got married a year later.",
            exTr: { ru: "Они познакомились в мае и поженились год спустя.", uz: "Ular mayda tanishib, bir yildan keyin turmush qurishdi." },
          },
          {
            w: "be born", ipa: "/bi ˈbɔːn/", pos: "verb phrase",
            def: { en: "to come into the world as a baby (past: was / were born)", ru: "появиться на свет (прош.: was / were born)", uz: "dunyoga kelmoq (o‘tgan zamon: was / were born)" },
            tr: { ru: "родиться", uz: "tug‘ilmoq" },
            ex: "I was born in Namangan in 2009.",
            exTr: { ru: "Я родился в Намангане в 2009 году.", uz: "Men 2009-yilda Namanganda tug‘ilganman." },
          },
          {
            w: "grow up", ipa: "/ˌɡrəʊ ˈʌp/", pos: "phrasal verb",
            def: { en: "to change from a child into an adult (past: grew up)", ru: "вырасти, провести детство (прош.: grew up)", uz: "ulg‘aymoq, bolaligi o‘tmoq (o‘tgan zamon: grew up)" },
            tr: { ru: "вырасти", uz: "katta bo‘lmoq" },
            ex: "My father grew up in a village near Andijan.",
            exTr: { ru: "Мой отец вырос в деревне под Андижаном.", uz: "Dadam Andijon yaqinidagi qishloqda katta bo‘lgan." },
          },
          {
            w: "childhood", ipa: "/ˈtʃaɪldhʊd/", pos: "noun",
            def: { en: "the time when you were a child", ru: "время, когда вы были ребёнком", uz: "bola bo‘lgan davringiz" },
            tr: { ru: "детство", uz: "bolalik" },
            ex: "I had a happy childhood in Samarkand.",
            exTr: { ru: "У меня было счастливое детство в Самарканде.", uz: "Samarqandda baxtli bolalik o‘tkazganman." },
          },
          {
            w: "get married", ipa: "/ˌɡet ˈmærid/", pos: "verb phrase",
            def: { en: "to become husband and wife (past: got married)", ru: "стать мужем и женой (прош.: got married)", uz: "er-xotin bo‘lmoq (o‘tgan zamon: got married)" },
            tr: { ru: "пожениться, выйти замуж", uz: "turmush qurmoq" },
            ex: "My sister got married last autumn.",
            exTr: { ru: "Моя сестра вышла замуж прошлой осенью.", uz: "Opam o‘tgan kuzda turmushga chiqdi." },
          },
          {
            w: "decade", ipa: "/ˈdekeɪd/", pos: "noun",
            def: { en: "a period of ten years", ru: "период в десять лет", uz: "o‘n yillik davr" },
            tr: { ru: "десятилетие", uz: "o‘n yillik" },
            ex: "The city changed a lot in the last decade.",
            exTr: { ru: "За последнее десятилетие город сильно изменился.", uz: "So‘nggi o‘n yilda shahar ancha o‘zgardi." },
          },
          {
            w: "century", ipa: "/ˈsentʃəri/", pos: "noun",
            def: { en: "a period of one hundred years", ru: "период в сто лет", uz: "yuz yillik davr" },
            tr: { ru: "век, столетие", uz: "asr" },
            ex: "This mosque was built in the 15th century.",
            exTr: { ru: "Эта мечеть была построена в XV веке.", uz: "Bu masjid XV asrda qurilgan." },
          },
        ],
      },
      {
        t: "reading",
        title: "My grandmother's story",
        text: "My grandmother, Saodat, was born in a small village near Fergana in 1952. She grew up in a big family with six brothers and sisters. When she was seven, she started school. The school was five kilometres from her house, so she walked there every day. In 1970 she moved to Tashkent and studied to be a teacher. Two years later, she met my grandfather at a friend's wedding, and they got married in 1973. My grandmother taught maths for more than forty years. She stopped working twelve years ago, but she still helps the children in our street with their homework. Last month the whole family came to her house for her birthday, and she cooked plov for thirty people! The day before yesterday I visited her again, and she told me all these stories.",
        tr: {
          ru: "Моя бабушка, Саодат, родилась в маленькой деревне под Ферганой в 1952 году. Она выросла в большой семье с шестью братьями и сёстрами. Когда ей было семь, она пошла в школу. Школа была в пяти километрах от её дома, поэтому она каждый день ходила туда пешком. В 1970 году она переехала в Ташкент и училась на учителя. Два года спустя она познакомилась с моим дедушкой на свадьбе у подруги, и в 1973 году они поженились. Бабушка преподавала математику больше сорока лет. Она перестала работать двенадцать лет назад, но до сих пор помогает детям с нашей улицы с домашним заданием. В прошлом месяце вся семья собралась у неё дома на её день рождения, и она приготовила плов на тридцать человек! Позавчера я снова навестил её, и она рассказала мне все эти истории.",
          uz: "Buvim Saodat 1952-yilda Farg‘ona yaqinidagi kichik qishloqda tug‘ilgan. U olti aka-uka va opa-singilli katta oilada o‘sgan. Yetti yoshida maktabga borgan. Maktab uyidan besh kilometr uzoqda edi, shuning uchun u har kuni u yerga piyoda borardi. 1970-yilda u Toshkentga ko‘chib kelib, o‘qituvchilikka o‘qidi. Ikki yildan keyin dugonasining to‘yida bobom bilan tanishdi va 1973-yilda ular turmush qurishdi. Buvim qirq yildan ko‘proq matematikadan dars berdi. U o‘n ikki yil oldin ishlashni to‘xtatdi, lekin hali ham ko‘chamizdagi bolalarga uy vazifasida yordam beradi. O‘tgan oy butun oila uning tug‘ilgan kuniga uyiga yig‘ildi va u o‘ttiz kishiga palov damladi! O‘tgan kuni men uni yana yo‘qlab bordim va u menga bularning hammasini aytib berdi.",
        },
        note: {
          en: "Find all the time expressions: in 1952, when she was seven, two years later, twelve years ago, last month, the day before yesterday. Which ones count back from now?",
          ru: "Найдите все выражения времени: in 1952, when she was seven, two years later, twelve years ago, last month, the day before yesterday. Какие из них отсчитывают время назад от сегодняшнего дня?",
          uz: "Barcha vaqt iboralarini toping: in 1952, when she was seven, two years later, twelve years ago, last month, the day before yesterday. Ulardan qaysilari bugundan orqaga sanaydi?",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I saw him before two days.", right: "I saw him two days ago.",
            why: {
              en: "Period of time + ago. Don't translate «назад / oldin» as before + a period.",
              ru: "Период времени + ago. Не переводите «назад» как before + период: «два дня назад» = two days ago.",
              uz: "Vaqt oralig‘i + ago. “Oldin” ni before + vaqt deb tarjima qilmang: “ikki kun oldin” = two days ago.",
            },
          },
          {
            wrong: "She arrived ago two hours.", right: "She arrived two hours ago.",
            why: {
              en: "Ago always comes AFTER the period of time, like назад and oldin.",
              ru: "Ago всегда стоит ПОСЛЕ периода времени — как «назад».",
              uz: "Ago doim vaqt oralig‘idan KEYIN keladi — xuddi “oldin” kabi.",
            },
          },
          {
            wrong: "We went to Moscow in the last year.", right: "We went to Moscow last year.",
            why: {
              en: "No preposition and no the before last: last year, last week, last Monday.",
              ru: "Перед last не нужны ни предлог, ни the: last year, last week, last Monday — хотя по-русски «В прошлом году».",
              uz: "Last dan oldin predlog ham, the ham kerak emas: last year, last week, last Monday.",
            },
          },
          {
            wrong: "I called you yesterday night.", right: "I called you last night.",
            why: {
              en: "We say yesterday morning / afternoon / evening, but last night.",
              ru: "Говорят yesterday morning / afternoon / evening, но «вчера вечером / ночью» — last night.",
              uz: "yesterday morning / afternoon / evening deyiladi, lekin “kecha kechasi” — last night.",
            },
          },
          {
            wrong: "I born in 2008.", right: "I was born in 2008.",
            why: {
              en: "Be born needs was / were: I was born, they were born.",
              ru: "В be born нужен глагол was / were: I was born (я родился), they were born.",
              uz: "Be born da was / were kerak: I was born (men tug‘ilganman), they were born.",
            },
          },
          {
            wrong: "My brother was born on 2015.", right: "My brother was born in 2015.",
            why: {
              en: "Years take in: in 2015. On is for days and dates: on Monday, on 5 May.",
              ru: "С годами — in: in 2015. On — для дней и дат: on Monday, on 5 May.",
              uz: "Yil bilan in: in 2015. On — kun va sanalar uchun: on Monday, on 5 May.",
            },
          },
        ],
      },
      {
        t: "ex",
        ex: {
          id: "a2-ago-e1", kind: "mc", instr: CHOOSE,
          prompt: "I visited my aunt in Bukhara two weeks ___.",
          options: ["ago", "last", "yesterday"], answer: 0,
          wrong: {
            1: { en: "Last goes BEFORE the time word: last week. It doesn't follow two weeks.", ru: "Last ставится ПЕРЕД словом времени: last week. После two weeks оно не стоит.", uz: "Last vaqt so‘zidan OLDIN keladi: last week. Two weeks dan keyin kelmaydi." },
          },
          hint: { en: "Period of time + ?", ru: "Период времени + ?", uz: "Vaqt oralig‘i + ?" },
          why: { en: "two weeks + ago: the period first, then ago.", ru: "two weeks + ago = две недели назад.", uz: "two weeks + ago = ikki hafta oldin." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-ago-e2", kind: "mc", instr: CHOOSE,
          prompt: "We had a maths test ___ Monday.",
          options: ["last", "the last", "in last", "on last"], answer: 0,
          wrong: {
            1: { en: "No the before last + day.", ru: "Перед last + день the не нужен.", uz: "last + kun oldidan the kerak emas." },
            2: { en: "No preposition before last.", ru: "Перед last предлог не нужен.", uz: "last dan oldin predlog kerak emas." },
            3: { en: "We say on Monday, but last Monday — without on.", ru: "Говорят on Monday, но last Monday — без on.", uz: "on Monday deyiladi, lekin last Monday — on siz." },
          },
          hint: { en: "Last needs no little words before it.", ru: "Перед last не нужны никакие служебные слова.", uz: "Last dan oldin hech qanday yordamchi so‘z kerak emas." },
          why: { en: "last Monday — no the, no on.", ru: "last Monday — без the и без on.", uz: "last Monday — the siz va on siz." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-ago-e3", kind: "match",
          instr: { en: "Match each expression with its meaning.", ru: "Соедините каждое выражение с его значением.", uz: "Har bir iborani ma’nosi bilan moslashtiring." },
          pairs: [
            { en: "the day before yesterday", m: { en: "two days before today", ru: "позавчера", uz: "o‘tgan kuni (kechadan oldingi kun)" } },
            { en: "last night", m: { en: "yesterday evening or night", ru: "вчера вечером / ночью", uz: "kecha kechqurun / kechasi" } },
            { en: "yesterday morning", m: { en: "the morning of the day before today", ru: "вчера утром", uz: "kecha ertalab" } },
            { en: "a week ago", m: { en: "seven days before now", ru: "неделю назад", uz: "bir hafta oldin" } },
            { en: "last year", m: { en: "the year before this one", ru: "в прошлом году", uz: "o‘tgan yili" } },
            { en: "this morning", m: { en: "the morning of today", ru: "сегодня утром", uz: "bugun ertalab" } },
          ],
          hint: { en: "Last = the one before. This = today's.", ru: "Last = предыдущий. This = сегодняшний.", uz: "Last = oldingi. This = bugungi." },
          why: { en: "Remember: last night (not yesterday night), and the day before yesterday = two days ago.", ru: "Запомните: last night (а не yesterday night), а the day before yesterday = two days ago (позавчера).", uz: "Eslab qoling: last night (yesterday night emas), the day before yesterday = two days ago." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-ago-e4", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Anna called me late last ___, at about eleven o'clock.",
          answer: ["night"],
          tr: { ru: "Анна позвонила мне вчера поздно вечером, около одиннадцати.", uz: "Anna kecha kechasi, soat o‘n birlarda menga qo‘ng‘iroq qildi." },
          hint: { en: "Eleven o'clock in the evening, yesterday.", ru: "Одиннадцать вечера, вчера.", uz: "Kecha, kechki soat o‘n bir." },
          why: { en: "Yesterday, late in the evening = last night.", ru: "Вчера поздно вечером = last night.", uz: "Kecha kech kechqurun = last night." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-ago-e5", kind: "mc",
          instr: { en: "Choose the correct preposition.", ru: "Выберите правильный предлог.", uz: "To‘g‘ri predlogni tanlang." },
          prompt: "My brother was born ___ 2010.",
          options: ["in", "on", "at"], answer: 0,
          hint: { en: "A year.", ru: "Год.", uz: "Yil." },
          why: { en: "in + year: in 2010.", ru: "in + год: in 2010.", uz: "in + yil: in 2010." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-ago-e6", kind: "mc",
          instr: { en: "Choose the correct preposition.", ru: "Выберите правильный предлог.", uz: "To‘g‘ri predlogni tanlang." },
          prompt: "Olga arrived ___ Friday evening.",
          options: ["on", "in", "at"], answer: 0,
          wrong: {
            1: { en: "We say in the evening, but with a day it becomes on: on Friday evening.", ru: "Говорят in the evening, но с днём недели — on: on Friday evening.", uz: "in the evening deyiladi, lekin hafta kuni bilan on bo‘ladi: on Friday evening." },
          },
          hint: { en: "The most important word is Friday — a day.", ru: "Главное слово — Friday, день недели.", uz: "Asosiy so‘z — Friday, hafta kuni." },
          why: { en: "on + day (also day + part of the day): on Friday evening.", ru: "on + день (также день + часть дня): on Friday evening.", uz: "on + kun (kun + kun qismi ham): on Friday evening." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-ago-e7", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "I started learning English when I ___ nine.",
          answer: ["was"],
          tr: { ru: "Я начал учить английский, когда мне было девять.", uz: "To‘qqiz yoshimda ingliz tilini o‘rgana boshlaganman." },
          hint: { en: "when I + be (past) + age.", ru: "when I + be (в прошедшем) + возраст.", uz: "when I + be (o‘tgan zamon) + yosh." },
          why: { en: "when I was nine — age with be, in the past: was.", ru: "when I was nine — возраст выражается через be, в прошедшем: was. Не «I had nine».", uz: "when I was nine — yosh be bilan aytiladi, o‘tgan zamonda: was." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-ago-e8", kind: "mc", instr: CHOOSE,
          prompt: "I saw him ___ — seven days before today.",
          options: ["a week ago", "ago a week", "before a week", "a week later"], answer: 0,
          wrong: {
            1: { en: "Ago comes after the period of time.", ru: "Ago стоит после периода времени.", uz: "Ago vaqt oralig‘idan keyin keladi." },
            2: { en: "Before + period is a translation mistake. Use ago.", ru: "Before + период — ошибка перевода. Нужно ago.", uz: "Before + vaqt — tarjima xatosi. Ago kerak." },
            3: { en: "Later counts forward from a moment in a story, not back from now.", ru: "Later отсчитывает вперёд от момента в рассказе, а не назад от сейчас.", uz: "Later hikoyadagi paytdan oldinga sanaydi, hozirdan orqaga emas." },
          },
          hint: { en: "Same word order as назад / oldin.", ru: "Порядок слов как в «неделю назад».", uz: "So‘z tartibi “bir hafta oldin” dagidek." },
          why: { en: "a week ago — a period + ago.", ru: "a week ago — период + ago.", uz: "a week ago — vaqt oralig‘i + ago." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-ago-e9", kind: "fix", instr: FIX,
          sentence: "I called you yesterday night.", at: 3, answer: ["last"],
          hint: { en: "Yesterday + morning / afternoon / evening is fine. And the night?", ru: "Yesterday + morning / afternoon / evening — правильно. А с night?", uz: "Yesterday + morning / afternoon / evening to‘g‘ri. Night bilan-chi?" },
          why: { en: "We say last night: I called you last night.", ru: "Правильно last night: I called you last night.", uz: "To‘g‘risi last night: I called you last night." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-ago-e10", kind: "fix", instr: FIX,
          sentence: "My sister was born on 2015.", at: 4, answer: ["in"],
          hint: { en: "Which preposition goes with years?", ru: "Какой предлог употребляется с годами?", uz: "Yillar bilan qaysi predlog ishlatiladi?" },
          why: { en: "in + year: My sister was born in 2015.", ru: "in + год: My sister was born in 2015.", uz: "in + yil: My sister was born in 2015." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-ago-e11", kind: "fix", instr: FIX,
          sentence: "I finished school two years before.", at: 5, answer: ["ago"],
          hint: { en: "Count back from now.", ru: "Отсчитываем назад от сегодняшнего дня.", uz: "Bugundan orqaga sanaymiz." },
          why: { en: "From now → ago: I finished school two years ago.", ru: "От сегодняшнего дня → ago: I finished school two years ago.", uz: "Hozirdan → ago: I finished school two years ago." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-ago-e12", kind: "order", instr: ORDER_Q,
          words: ["How", "long", "ago", "did", "you", "move", "here?"], extra: ["before"],
          tr: { ru: "Как давно ты сюда переехал?", uz: "Bu yerga qancha vaqt oldin ko‘chib kelgansan?" },
          hint: { en: "How long ago + did + you + verb. One word is extra.", ru: "How long ago + did + you + глагол. Одно слово лишнее.", uz: "How long ago + did + you + fe’l. Bitta so‘z ortiqcha." },
          why: { en: "How long ago did you move here? — the answer will be like: Five years ago.", ru: "How long ago did you move here? — ответ будет вроде: Five years ago.", uz: "How long ago did you move here? — javob shunday bo‘ladi: Five years ago." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-ago-e13", kind: "order", instr: ORDER_Q,
          words: ["When", "did", "your", "parents", "get", "married?"], extra: ["got"],
          tr: { ru: "Когда поженились твои родители?", uz: "Ota-onang qachon turmush qurishgan?" },
          hint: { en: "When + did + subject + base verb. One word is extra.", ru: "When + did + подлежащее + начальная форма. Одно слово лишнее.", uz: "When + did + ega + boshlang‘ich shakl. Bitta so‘z ortiqcha." },
          why: { en: "When did your parents get married? — get, not got, after did.", ru: "When did your parents get married? — после did get, а не got.", uz: "When did your parents get married? — did dan keyin got emas, get." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-ago-e14", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "I saw her last Tuesday.",
            "We moved here in last year.",
            "He phoned an hour ago.",
            "They arrived yesterday night.",
            "I was born in 2009.",
            "We met in the summer of 2021.",
          ],
          answer: [0, 2, 4, 5],
          hint: { en: "Check: no preposition before last, and last night (not yesterday night).", ru: "Проверьте: перед last нет предлога, и last night (не yesterday night).", uz: "Tekshiring: last dan oldin predlog yo‘q, last night (yesterday night emas)." },
          why: {
            en: "We moved here last year (no in). They arrived last night (not yesterday night). The others are correct.",
            ru: "We moved here last year (без in). They arrived last night (а не yesterday night). Остальные правильные.",
            uz: "We moved here last year (in siz). They arrived last night (yesterday night emas). Qolganlari to‘g‘ri.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-ago-e15", kind: "mc",
          instr: { en: "Read the text again and choose the correct answer.", ru: "Ещё раз прочитайте текст и выберите правильный ответ.", uz: "Matnni yana o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "When did Saodat move to Tashkent?",
          options: ["In 1952", "In 1970", "In 1973", "Twelve years ago"], answer: 1,
          wrong: {
            0: { en: "1952 is the year she was born.", ru: "1952 — год её рождения.", uz: "1952 — u tug‘ilgan yil." },
            2: { en: "1973 is when she got married.", ru: "В 1973 году она вышла замуж.", uz: "1973-yilda u turmushga chiqqan." },
          },
          hint: { en: "Find the sentence with moved.", ru: "Найдите предложение со словом moved.", uz: "moved so‘zi bor gapni toping." },
          why: { en: "In 1970 she moved to Tashkent and studied to be a teacher.", ru: "In 1970 she moved to Tashkent — в 1970 году она переехала в Ташкент.", uz: "In 1970 she moved to Tashkent — 1970-yilda u Toshkentga ko‘chib kelgan." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-ago-e16", kind: "mc",
          instr: { en: "Read the text again and choose the correct answer.", ru: "Ещё раз прочитайте текст и выберите правильный ответ.", uz: "Matnni yana o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "When did Saodat meet her husband?",
          options: ["In 1972", "In 1970", "Twelve years ago", "Last month"], answer: 0,
          hint: { en: "She moved in 1970. Two years later…", ru: "Она переехала в 1970 году. Two years later…", uz: "U 1970-yilda ko‘chib kelgan. Two years later…" },
          why: { en: "Two years later = two years after 1970, so 1972. Later counts from a moment in the story, not from now.", ru: "Two years later = через два года после 1970, то есть в 1972. Later отсчитывает от момента в рассказе, а не от сегодня.", uz: "Two years later = 1970-yildan ikki yil keyin, ya’ni 1972. Later bugundan emas, hikoyadagi paytdan sanaydi." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-ago-e17", kind: "listen", instr: LISTEN,
          say: "I last saw my cousin Dilnoza three years ago, at her wedding in Namangan. We talked on the phone the day before yesterday.",
          prompt: "When did the speaker last see Dilnoza?",
          options: ["Three years ago", "The day before yesterday", "Last year", "Three days ago"], answer: 0,
          wrong: {
            1: { en: "That is when they talked on the phone, not when they saw each other.", ru: "Тогда они говорили по телефону, а не виделись.", uz: "O‘shanda ular telefonda gaplashishgan, ko‘rishmagan." },
          },
          hint: { en: "Listen for saw, not talked.", ru: "Слушайте глагол saw, а не talked.", uz: "talked emas, saw fe’liga quloq soling." },
          why: { en: "I last saw my cousin three years ago, at her wedding.", ru: "I last saw my cousin three years ago — в последний раз видел три года назад, на её свадьбе.", uz: "I last saw my cousin three years ago — oxirgi marta uch yil oldin, uning to‘yida ko‘rgan." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-ago-e18", kind: "dict", instr: DICT,
          say: "We got married five years ago.",
          answer: ["We got married five years ago.", "We got married 5 years ago."],
          hint: { en: "got married + a period + ago.", ru: "got married + период + ago.", uz: "got married + vaqt oralig‘i + ago." },
          why: { en: "We got married five years ago. — ago at the end, after five years.", ru: "We got married five years ago. — ago в конце, после five years.", uz: "We got married five years ago. — ago oxirida, five years dan keyin." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then say each sentence again with true information about you.",
          ru: "Послушайте и повторите. Затем скажите каждое предложение ещё раз, но с правдивой информацией о себе.",
          uz: "Tinglang va takrorlang. Keyin har bir gapni o‘zingiz haqidagi haqiqiy ma’lumot bilan yana ayting.",
        },
        lines: [
          { voice: "f", text: "I was born in Samarkand in 2008.", tr: { ru: "Я родилась в Самарканде в 2008 году.", uz: "Men 2008-yilda Samarqandda tug‘ilganman." } },
          { voice: "m", text: "I started school when I was seven.", tr: { ru: "Я пошёл в школу в семь лет.", uz: "Yetti yoshimda maktabga borganman." } },
          { voice: "f2", text: "We moved to Tashkent four years ago.", tr: { ru: "Мы переехали в Ташкент четыре года назад.", uz: "To‘rt yil oldin Toshkentga ko‘chib keldik." } },
          { voice: "m2", text: "Last summer I went to the mountains with my friends.", tr: { ru: "Прошлым летом я ездил в горы с друзьями.", uz: "O‘tgan yozda do‘stlarim bilan tog‘ga bordim." } },
          { voice: "f", text: "Last night I went to bed at eleven.", tr: { ru: "Вчера я лёг спать в одиннадцать.", uz: "Kecha soat o‘n birda uxlagani yotdim." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write a short timeline of your life or the life of someone in your family (50–80 words). Use at least five different time expressions: in…, when I was…, … ago, last…, yesterday / last night.",
          ru: "Напишите короткую «хронологию» своей жизни или жизни кого-то из семьи (50–80 слов). Используйте минимум пять разных выражений времени: in…, when I was…, … ago, last…, yesterday / last night.",
          uz: "O‘z hayotingiz yoki oila a’zolaringizdan birining hayoti haqida qisqa xronologiya yozing (50–80 so‘z). Kamida beshta turli vaqt iborasini ishlating: in…, when I was…, … ago, last…, yesterday / last night.",
        },
        tips: [
          { en: "Start with: I was born in…", ru: "Начните с: I was born in…", uz: "Shunday boshlang: I was born in…" },
          { en: "ago after the period: three years ago.", ru: "ago после периода: three years ago.", uz: "ago vaqt oralig‘idan keyin: three years ago." },
          { en: "No the and no preposition before last.", ru: "Перед last — ни the, ни предлога.", uz: "last dan oldin the ham, predlog ham yo‘q." },
        ],
        model: "I was born in Andijan in 2009. When I was five, my family moved to Tashkent because my father found a new job there. I started school in 2016. Three years ago I began to learn English, and last year I passed my first English exam. Last summer I visited my grandparents in Andijan again. Yesterday I called my grandmother, and last night I wrote this text.",
        modelTr: {
          ru: "Я родился в Андижане в 2009 году. Когда мне было пять, наша семья переехала в Ташкент, потому что папа нашёл там новую работу. В школу я пошёл в 2016 году. Три года назад я начал учить английский, а в прошлом году сдал свой первый экзамен по английскому. Прошлым летом я снова навестил бабушку и дедушку в Андижане. Вчера я позвонил бабушке, а вчера вечером написал этот текст.",
          uz: "Men 2009-yilda Andijonda tug‘ilganman. Besh yoshligimda oilamiz Toshkentga ko‘chib keldi, chunki dadam u yerda yangi ish topdi. 2016-yilda maktabga bordim. Uch yil oldin ingliz tilini o‘rgana boshladim, o‘tgan yili esa birinchi ingliz tili imtihonimdan o‘tdim. O‘tgan yozda Andijondagi buvi-bobomnikiga yana bordim. Kecha buvimga qo‘ng‘iroq qildim, kecha kechqurun esa shu matnni yozdim.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-ago-q1", kind: "mc", instr: CHOOSE,
        prompt: "They got married ___.",
        options: ["ten years ago", "before ten years", "ago ten years"], answer: 0,
        hint: { en: "Period + ago.", ru: "Период + ago.", uz: "Vaqt oralig‘i + ago." },
        why: { en: "ten years ago — ago always follows the period of time.", ru: "ten years ago — ago всегда стоит после периода времени.", uz: "ten years ago — ago doim vaqt oralig‘idan keyin keladi." },
      },
      {
        id: "a2-ago-q2", kind: "mc", instr: CHOOSE,
        prompt: "I didn't sleep well ___.",
        options: ["last night", "yesterday night", "the last night"], answer: 0,
        hint: { en: "Night is special.", ru: "С night — особый случай.", uz: "Night — alohida holat." },
        why: { en: "We say last night, not yesterday night.", ru: "Говорят last night, а не yesterday night.", uz: "last night deyiladi, yesterday night emas." },
      },
      {
        id: "a2-ago-q3", kind: "fill",
        instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushib qolgan predlogni yozing." },
        prompt: "My grandfather was born ___ 1948.",
        answer: ["in"],
        tr: { ru: "Мой дедушка родился в 1948 году.", uz: "Bobom 1948-yilda tug‘ilgan." },
        hint: { en: "A year.", ru: "Год.", uz: "Yil." },
        why: { en: "in + year: in 1948.", ru: "in + год: in 1948.", uz: "in + yil: in 1948." },
      },
      {
        id: "a2-ago-q4", kind: "fix", instr: FIX,
        sentence: "My father was born at 1975.", at: 4, answer: ["in"],
        hint: { en: "At is for clock times.", ru: "At — для времени на часах.", uz: "At — soat uchun." },
        why: { en: "Years take in: My father was born in 1975.", ru: "С годами — in: My father was born in 1975.", uz: "Yil bilan in: My father was born in 1975." },
      },
      {
        id: "a2-ago-q5", kind: "order", instr: ORDER_Q,
        words: ["When", "did", "you", "start", "school?"], extra: ["started"],
        tr: { ru: "Когда ты пошёл в школу?", uz: "Maktabga qachon borgansan?" },
        hint: { en: "When + did + you + base verb.", ru: "When + did + you + начальная форма.", uz: "When + did + you + boshlang‘ich shakl." },
        why: { en: "When did you start school? — When I was six. / In 2015.", ru: "When did you start school? — после did начальная форма start. Ответ: When I was six. / In 2015.", uz: "When did you start school? — did dan keyin boshlang‘ich shakl start. Javob: When I was six. / In 2015." },
      },
    ],
  },
  {
    id: "a2-irreg", level: "a2", unit: "a2-u1", title: "Irregular verbs in action",
    mins: 20, skills: ["grammar", "vocabulary", "pronunciation", "reading"],
    goal: {
      en: "You will know about 40 of the most common irregular verbs, learn them in groups that sound alike, spell them correctly and pronounce the tricky ones: said, read, bought, knew.",
      ru: "Вы будете знать около 40 самых частотных неправильных глаголов, учить их группами, которые звучат похоже, правильно писать их и произносить сложные формы: said, read, bought, knew.",
      uz: "Siz eng ko‘p ishlatiladigan 40 ga yaqin noto‘g‘ri fe’lni bilib olasiz, ularni o‘xshash eshitiladigan guruhlar bo‘yicha o‘rganasiz, to‘g‘ri yozasiz va qiyin shakllarni to‘g‘ri talaffuz qilasiz: said, read, bought, knew.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Learn irregular verbs in groups", ru: "Учите неправильные глаголы группами", uz: "Noto‘g‘ri fe’llarni guruhlab o‘rganing" },
        body: {
          en: "Irregular verbs look random, but many of them follow small patterns. It is much easier to remember a group that sounds the same (bought, brought, thought, caught, taught) than forty separate words. Say each group aloud like a little song. Here are the main groups of the most common irregular verbs.",
          ru: "Неправильные глаголы кажутся хаотичными, но многие из них подчиняются небольшим закономерностям. Группу, которая звучит одинаково (bought, brought, thought, caught, taught), запомнить намного легче, чем сорок отдельных слов. Проговаривайте каждую группу вслух, как маленькую песенку. Вот основные группы самых частотных неправильных глаголов.",
          uz: "Noto‘g‘ri fe’llar tartibsiz ko‘rinadi, lekin ularning ko‘pi kichik qoliplarga bo‘ysunadi. Bir xil eshitiladigan guruhni (bought, brought, thought, caught, taught) eslab qolish qirqta alohida so‘zdan ancha oson. Har bir guruhni kichik qo‘shiqdek ovoz chiqarib ayting. Mana eng ko‘p ishlatiladigan noto‘g‘ri fe’llarning asosiy guruhlari.",
        },
        rules: [
          {
            en: "1. No change: put → put, cut → cut, let → let, cost → cost, read → read (but it sounds /red/).",
            ru: "1. Без изменений: put → put, cut → cut, let → let, cost → cost, read → read (но звучит /red/).",
            uz: "1. O‘zgarmaydi: put → put, cut → cut, let → let, cost → cost, read → read (lekin /red/ deb o‘qiladi).",
          },
          {
            en: "2. -ought / -aught /ɔːt/: buy → bought, bring → brought, think → thought, catch → caught, teach → taught.",
            ru: "2. -ought / -aught /ɔːt/: buy → bought, bring → brought, think → thought, catch → caught, teach → taught.",
            uz: "2. -ought / -aught /ɔːt/: buy → bought, bring → brought, think → thought, catch → caught, teach → taught.",
          },
          {
            en: "3. i → a: begin → began, drink → drank, swim → swam, sing → sang, sit → sat, give → gave.",
            ru: "3. i → a: begin → began, drink → drank, swim → swam, sing → sang, sit → sat, give → gave.",
            uz: "3. i → a: begin → began, drink → drank, swim → swam, sing → sang, sit → sat, give → gave.",
          },
          {
            en: "4. -ew /uː/: know → knew, grow → grew, throw → threw, fly → flew, draw → drew.",
            ru: "4. -ew /uː/: know → knew, grow → grew, throw → threw, fly → flew, draw → drew.",
            uz: "4. -ew /uː/: know → knew, grow → grew, throw → threw, fly → flew, draw → drew.",
          },
          {
            en: "5. Long ee → short e (+ t): sleep → slept, keep → kept, feel → felt, meet → met, leave → left.",
            ru: "5. Долгий ee → краткий e (+ t): sleep → slept, keep → kept, feel → felt, meet → met, leave → left.",
            uz: "5. Cho‘ziq ee → qisqa e (+ t): sleep → slept, keep → kept, feel → felt, meet → met, leave → left.",
          },
          {
            en: "6. d → t: send → sent, spend → spent, build → built, lend → lent.",
            ru: "6. d → t: send → sent, spend → spent, build → built, lend → lent.",
            uz: "6. d → t: send → sent, spend → spent, build → built, lend → lent.",
          },
          {
            en: "7. → o: write → wrote, drive → drove, speak → spoke, break → broke, wake → woke, choose → chose, sell → sold, tell → told.",
            ru: "7. → o: write → wrote, drive → drove, speak → spoke, break → broke, wake → woke, choose → chose, sell → sold, tell → told.",
            uz: "7. → o: write → wrote, drive → drove, speak → spoke, break → broke, wake → woke, choose → chose, sell → sold, tell → told.",
          },
          {
            en: "8. Learn these alone: go → went, see → saw, eat → ate, come → came, take → took, find → found, lose → lost, win → won, run → ran, get → got, wear → wore, hear → heard, say → said, make → made, pay → paid.",
            ru: "8. Эти учите отдельно: go → went, see → saw, eat → ate, come → came, take → took, find → found, lose → lost, win → won, run → ran, get → got, wear → wore, hear → heard, say → said, make → made, pay → paid.",
            uz: "8. Bularni alohida yodlang: go → went, see → saw, eat → ate, come → came, take → took, find → found, lose → lost, win → won, run → ran, get → got, wear → wore, hear → heard, say → said, make → made, pay → paid.",
          },
        ],
        pattern: "bought · brought · thought · caught · taught — all /ɔːt/",
      },
      {
        t: "explain",
        head: { en: "Spelling and pronunciation traps", ru: "Ловушки в написании и произношении", uz: "Yozilish va talaffuzdagi tuzoqlar" },
        body: {
          en: "Some past forms are not pronounced the way they are written. In -ought / -aught the letters gh are silent. In knew and wrote the first letter is silent. Some pairs look or sound similar but are different verbs: be careful with them.",
          ru: "Некоторые формы произносятся не так, как пишутся. В -ought / -aught буквы gh не читаются. В knew и wrote не читается первая буква. Некоторые пары выглядят или звучат похоже, но это разные глаголы — будьте внимательны.",
          uz: "Ba’zi shakllar yozilishidagidek o‘qilmaydi. -ought / -aught da gh harflari o‘qilmaydi. knew va wrote da birinchi harf o‘qilmaydi. Ba’zi juftliklar ko‘rinishi yoki talaffuzi bilan o‘xshash, lekin ular boshqa-boshqa fe’llar — ehtiyot bo‘ling.",
        },
        rules: [
          {
            en: "said /sed/ (not /seɪd/) · read /red/ · heard /hɜːd/ · ate /et/ or /eɪt/ · meant /ment/",
            ru: "said /sed/ (не /seɪd/) · read /red/ · heard /hɜːd/ · ate /et/ или /eɪt/ · meant /ment/",
            uz: "said /sed/ (/seɪd/ emas) · read /red/ · heard /hɜːd/ · ate /et/ yoki /eɪt/ · meant /ment/",
          },
          {
            en: "Silent letters: bought /bɔːt/, knew /njuː/ (= new), wrote /rəʊt/. won /wʌn/ sounds like one.",
            ru: "Немые буквы: bought /bɔːt/, knew /njuː/ (= new), wrote /rəʊt/. won /wʌn/ звучит как one.",
            uz: "O‘qilmaydigan harflar: bought /bɔːt/, knew /njuː/ (= new), wrote /rəʊt/. won /wʌn/ xuddi one kabi o‘qiladi.",
          },
          {
            en: "Don't mix: bought (buy = pay) / brought (bring = carry); thought (think) / taught (teach); felt (feel) / fell (fall); left (leave) / lived (live).",
            ru: "Не путайте: bought (buy — купить) / brought (bring — принести); thought (think) / taught (teach); felt (feel) / fell (fall — упасть); left (leave — уйти) / lived (live — жить).",
            uz: "Adashtirmang: bought (buy — sotib olmoq) / brought (bring — olib kelmoq); thought (think) / taught (teach); felt (feel) / fell (fall — yiqilmoq); left (leave — ketmoq) / lived (live — yashamoq).",
          },
        ],
        pattern: "said /sed/ · read /red/ · bought /bɔːt/ · knew /njuː/",
      },
      {
        t: "explain",
        head: { en: "When NOT to use the past form", ru: "Когда форма прошедшего времени НЕ нужна", uz: "O‘tgan zamon shakli qachon KERAK EMAS" },
        body: {
          en: "The past form is only for positive Past Simple sentences. After did / didn't, to, and can / could we use the base form. Also, many verbs have a third form (gone, seen, eaten) — it is used in other tenses that you will learn later. In the Past Simple, use only the second form: I went, I saw (NOT I gone, I seen).",
          ru: "Форма прошедшего времени нужна только в утвердительных предложениях Past Simple. После did / didn't, to и can / could ставится начальная форма. Кроме того, у многих глаголов есть третья форма (gone, seen, eaten) — она используется в других временах, которые вы изучите позже. В Past Simple — только вторая форма: I went, I saw (НЕ I gone, I seen).",
          uz: "O‘tgan zamon shakli faqat bo‘lishli Past Simple gaplarida ishlatiladi. did / didn't, to va can / could dan keyin boshlang‘ich shakl keladi. Bundan tashqari, ko‘p fe’llarning uchinchi shakli bor (gone, seen, eaten) — u keyinroq o‘rganadigan boshqa zamonlarda ishlatiladi. Past Simple da faqat ikkinchi shakl: I went, I saw (I gone, I seen — XATO).",
        },
        rules: [
          {
            en: "didn't / did + base: I didn't buy it. Did you bring it?",
            ru: "didn't / did + начальная форма: I didn't buy it. Did you bring it?",
            uz: "didn't / did + boshlang‘ich shakl: I didn't buy it. Did you bring it?",
          },
          {
            en: "to + base: I wanted to buy a present (NOT to bought).",
            ru: "to + начальная форма: I wanted to buy a present (НЕ to bought).",
            uz: "to + boshlang‘ich shakl: I wanted to buy a present (to bought emas).",
          },
          {
            en: "Past Simple = 2nd form: go – went – gone → I went yesterday.",
            ru: "Past Simple = вторая форма: go – went – gone → I went yesterday.",
            uz: "Past Simple = ikkinchi shakl: go – went – gone → I went yesterday.",
          },
        ],
        pattern: "I bought it. · I didn't buy it. · I wanted to buy it.",
      },
      {
        t: "examples",
        items: [
          {
            en: "I bought a present and brought it to the party.", tr: { ru: "Я купил подарок и принёс его на вечеринку.", uz: "Sovg‘a sotib oldim va uni bazmga olib keldim." }, hl: "brought",
            note: { en: "buy → bought (paid for it), bring → brought (carried it with me).", ru: "buy → bought (купил), bring → brought (принёс с собой).", uz: "buy → bought (sotib oldi), bring → brought (o‘zi bilan olib keldi)." },
          },
          { en: "Our teacher taught us a new song.", tr: { ru: "Наша учительница научила нас новой песне.", uz: "O‘qituvchimiz bizga yangi qo‘shiq o‘rgatdi." }, hl: "taught" },
          { en: "I thought about you yesterday.", tr: { ru: "Я думал о тебе вчера.", uz: "Kecha seni o‘yladim." }, hl: "thought" },
          { en: "The children swam in the lake all afternoon.", tr: { ru: "Дети весь день плавали в озере.", uz: "Bolalar tushdan keyin bo‘yi ko‘lda suzishdi." }, hl: "swam" },
          { en: "The lesson began at nine.", tr: { ru: "Урок начался в девять.", uz: "Dars soat to‘qqizda boshlandi." }, hl: "began" },
          {
            en: "I knew the answer, but I forgot it!", tr: { ru: "Я знал ответ, но забыл его!", uz: "Javobni bilardim, lekin esimdan chiqdi!" }, hl: "knew",
            note: { en: "knew sounds exactly like new: the k is silent.", ru: "knew звучит точно как new: k не читается.", uz: "knew xuddi new kabi o‘qiladi: k o‘qilmaydi." },
          },
          { en: "We flew from Tashkent to Istanbul.", tr: { ru: "Мы летели из Ташкента в Стамбул.", uz: "Toshkentdan Istanbulga uchib bordik." }, hl: "flew" },
          { en: "I slept badly and felt tired all day.", tr: { ru: "Я плохо спал и весь день чувствовал усталость.", uz: "Yomon uxladim va kun bo‘yi charchoq his qildim." }, hl: "slept badly and felt" },
          { en: "Timur spent all his money on a new phone.", tr: { ru: "Тимур потратил все деньги на новый телефон.", uz: "Temur bor pulini yangi telefonga sarfladi." }, hl: "spent" },
          { en: "She wrote a long letter to her grandmother.", tr: { ru: "Она написала длинное письмо бабушке.", uz: "U buvisiga uzun xat yozdi." }, hl: "wrote" },
          {
            en: "Aziz read the whole book in two days.", tr: { ru: "Азиз прочитал всю книгу за два дня.", uz: "Aziz butun kitobni ikki kunda o‘qib chiqdi." }, hl: "read",
            note: { en: "Past read is spelled like the present, but sounds like red.", ru: "read в прошедшем пишется так же, как в настоящем, но звучит как red.", uz: "O‘tgan zamondagi read hozirgi zamondagidek yoziladi, lekin red kabi o‘qiladi." },
          },
          {
            en: "He said goodbye and left.", tr: { ru: "Он попрощался и ушёл.", uz: "U xayrlashdi va chiqib ketdi." }, hl: "said",
            note: { en: "said = /sed/, and left is the past of leave.", ru: "said = /sed/, а left — прошедшая форма leave.", uz: "said = /sed/, left esa leave ning o‘tgan zamon shakli." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "bring", ipa: "/brɪŋ/", pos: "verb",
            def: { en: "to carry something or come with someone to a place (past: brought /brɔːt/)", ru: "принести что-то или привести кого-то (прош.: brought /brɔːt/)", uz: "biror narsani olib kelmoq yoki kimnidir boshlab kelmoq (o‘tgan zamon: brought /brɔːt/)" },
            tr: { ru: "приносить", uz: "olib kelmoq" },
            ex: "My aunt brought a big bag of apples.",
            exTr: { ru: "Тётя принесла большой пакет яблок.", uz: "Xolam katta xalta olma olib keldi." },
          },
          {
            w: "think", ipa: "/θɪŋk/", pos: "verb",
            def: { en: "to use your mind; to have an opinion (past: thought /θɔːt/)", ru: "думать; иметь мнение (прош.: thought /θɔːt/)", uz: "o‘ylamoq; fikrga ega bo‘lmoq (o‘tgan zamon: thought /θɔːt/)" },
            tr: { ru: "думать", uz: "o‘ylamoq" },
            ex: "I thought the film was boring.",
            exTr: { ru: "Мне показалось, что фильм скучный.", uz: "Film zerikarli deb o‘yladim." },
          },
          {
            w: "teach", ipa: "/tiːtʃ/", pos: "verb",
            def: { en: "to help someone learn something (past: taught /tɔːt/)", ru: "помогать кому-то чему-то научиться (прош.: taught /tɔːt/)", uz: "kimgadir biror narsani o‘rgatmoq (o‘tgan zamon: taught /tɔːt/)" },
            tr: { ru: "учить, преподавать", uz: "o‘rgatmoq, dars bermoq" },
            ex: "My father taught me to ride a bike.",
            exTr: { ru: "Папа научил меня кататься на велосипеде.", uz: "Dadam menga velosiped haydashni o‘rgatgan." },
          },
          {
            w: "catch", ipa: "/kætʃ/", pos: "verb",
            def: { en: "to take something that is moving; to get on a bus or train (past: caught /kɔːt/)", ru: "поймать; успеть на автобус или поезд (прош.: caught /kɔːt/)", uz: "tutib olmoq; avtobus yoki poyezdga ulgurmoq (o‘tgan zamon: caught /kɔːt/)" },
            tr: { ru: "ловить, успеть на", uz: "tutmoq, ulgurmoq" },
            ex: "We caught the last train home.",
            exTr: { ru: "Мы успели на последний поезд домой.", uz: "Uyga ketadigan oxirgi poyezdga ulgurdik." },
          },
          {
            w: "begin", ipa: "/bɪˈɡɪn/", pos: "verb",
            def: { en: "to start (past: began /bɪˈɡæn/)", ru: "начинать(ся) (прош.: began /bɪˈɡæn/)", uz: "boshlamoq, boshlanmoq (o‘tgan zamon: began /bɪˈɡæn/)" },
            tr: { ru: "начинать", uz: "boshlamoq" },
            ex: "It began to rain in the evening.",
            exTr: { ru: "Вечером начался дождь.", uz: "Kechqurun yomg‘ir yog‘a boshladi." },
          },
          {
            w: "swim", ipa: "/swɪm/", pos: "verb",
            def: { en: "to move through water using your arms and legs (past: swam /swæm/)", ru: "двигаться в воде с помощью рук и ног (прош.: swam /swæm/)", uz: "qo‘l va oyoqlar yordamida suvda harakatlanmoq (o‘tgan zamon: swam /swæm/)" },
            tr: { ru: "плавать", uz: "suzmoq" },
            ex: "We swam in the Charvak lake last summer.",
            exTr: { ru: "Прошлым летом мы плавали в Чарвакском водохранилище.", uz: "O‘tgan yozda Chorvoq ko‘lida suzdik." },
          },
          {
            w: "know", ipa: "/nəʊ/", pos: "verb",
            def: { en: "to have information in your head (past: knew /njuː/)", ru: "иметь информацию, знать (прош.: knew /njuː/)", uz: "biror ma’lumotga ega bo‘lmoq, bilmoq (o‘tgan zamon: knew /njuː/)" },
            tr: { ru: "знать", uz: "bilmoq" },
            ex: "Nobody knew the answer.",
            exTr: { ru: "Никто не знал ответа.", uz: "Hech kim javobni bilmasdi." },
          },
          {
            w: "fly", ipa: "/flaɪ/", pos: "verb",
            def: { en: "to travel by plane; to move through the air (past: flew /fluː/)", ru: "лететь самолётом; летать (прош.: flew /fluː/)", uz: "samolyotda uchmoq; havoda uchmoq (o‘tgan zamon: flew /fluː/)" },
            tr: { ru: "летать", uz: "uchmoq" },
            ex: "My uncle flew to Moscow on Monday.",
            exTr: { ru: "Мой дядя улетел в Москву в понедельник.", uz: "Amakim dushanba kuni Moskvaga uchib ketdi." },
          },
          {
            w: "sleep", ipa: "/sliːp/", pos: "verb",
            def: { en: "to rest with your eyes closed at night (past: slept /slept/)", ru: "спать (прош.: slept /slept/)", uz: "uxlamoq (o‘tgan zamon: slept /slept/)" },
            tr: { ru: "спать", uz: "uxlamoq" },
            ex: "The baby slept for ten hours.",
            exTr: { ru: "Малыш спал десять часов.", uz: "Chaqaloq o‘n soat uxladi." },
          },
          {
            w: "feel", ipa: "/fiːl/", pos: "verb",
            def: { en: "to have an emotion or a feeling in your body (past: felt /felt/)", ru: "чувствовать, ощущать (прош.: felt /felt/)", uz: "his qilmoq, sezmoq (o‘tgan zamon: felt /felt/)" },
            tr: { ru: "чувствовать", uz: "his qilmoq" },
            ex: "I felt nervous before the exam.",
            exTr: { ru: "Перед экзаменом я нервничал.", uz: "Imtihon oldidan hayajonlandim." },
          },
          {
            w: "spend", ipa: "/spend/", pos: "verb",
            def: { en: "to use money or time (past: spent /spent/)", ru: "тратить деньги или проводить время (прош.: spent /spent/)", uz: "pul sarflamoq yoki vaqt o‘tkazmoq (o‘tgan zamon: spent /spent/)" },
            tr: { ru: "тратить, проводить", uz: "sarflamoq, o‘tkazmoq" },
            ex: "We spent the weekend in Chimgan.",
            exTr: { ru: "Мы провели выходные в Чимгане.", uz: "Dam olish kunlarini Chimyonda o‘tkazdik." },
          },
          {
            w: "wear", ipa: "/weə/", pos: "verb",
            def: { en: "to have clothes on your body (past: wore /wɔː/)", ru: "носить одежду, быть одетым (прош.: wore /wɔː/)", uz: "kiyim kiymoq, kiyib yurmoq (o‘tgan zamon: wore /wɔː/)" },
            tr: { ru: "носить (одежду)", uz: "kiymoq" },
            ex: "She wore a beautiful atlas dress at the wedding.",
            exTr: { ru: "На свадьбе она была в красивом платье из атласа.", uz: "U to‘yda chiroyli atlas ko‘ylak kiydi." },
          },
          {
            w: "break", ipa: "/breɪk/", pos: "verb",
            def: { en: "to make something go into pieces or stop working (past: broke /brəʊk/)", ru: "разбить, сломать (прош.: broke /brəʊk/)", uz: "sindirmoq, buzmoq (o‘tgan zamon: broke /brəʊk/)" },
            tr: { ru: "ломать, разбивать", uz: "sindirmoq" },
            ex: "I broke my favourite cup this morning.",
            exTr: { ru: "Сегодня утром я разбил свою любимую чашку.", uz: "Bugun ertalab sevimli piyolamni sindirib qo‘ydim." },
          },
        ],
      },
      {
        t: "reading",
        title: "Olga's diary: a strange day",
        text: "Dear diary, today was a strange day. My alarm clock broke in the night, so I woke up late. I didn't have time for breakfast. I only drank a glass of water and ran to the bus stop, but the bus left without me. I took a taxi and spent half of my money! At work I forgot my password and lost an hour. At lunch I sat alone and thought about my terrible morning. But then everything changed. My friend Dilnoza rang and said, “Come to my place tonight!” I went to her flat at seven. She made lagman, and her brother brought a big cake. We sang songs and told funny stories. I came home at eleven and felt very happy. Then I slept like a baby.",
        tr: {
          ru: "Дорогой дневник, сегодня был странный день. Ночью сломался мой будильник, поэтому я проснулась поздно. У меня не было времени на завтрак. Я только выпила стакан воды и побежала на остановку, но автобус уехал без меня. Я взяла такси и потратила половину денег! На работе я забыла пароль и потеряла час. За обедом я сидела одна и думала о своём ужасном утре. Но потом всё изменилось. Позвонила моя подруга Дилноза и сказала: «Приходи ко мне сегодня вечером!» Я пришла к ней в семь. Она приготовила лагман, а её брат принёс большой торт. Мы пели песни и рассказывали смешные истории. Я вернулась домой в одиннадцать и была очень счастлива. А потом спала как младенец.",
          uz: "Aziz kundalik, bugun g‘alati kun bo‘ldi. Kechasi budilnigim buzilib qoldi, shuning uchun kech uyg‘ondim. Nonushtaga vaqtim bo‘lmadi. Faqat bir stakan suv ichdim va bekatga yugurdim, lekin avtobus mensiz ketib qoldi. Taksiga o‘tirdim va pulimning yarmini sarfladim! Ishda parolimni unutib, bir soat vaqt yo‘qotdim. Tushlikda yolg‘iz o‘tirib, dahshatli tongim haqida o‘yladim. Lekin keyin hammasi o‘zgardi. Dugonam Dilnoza qo‘ng‘iroq qilib: «Bugun kechqurun menikiga kel!» dedi. Soat yettida uning uyiga bordim. U lag‘mon tayyorladi, akasi esa katta tort olib keldi. Qo‘shiq aytdik va kulgili voqealarni gapirib berdik. Uyga soat o‘n birda qaytdim va o‘zimni juda baxtli his qildim. Keyin chaqaloqdek uxladim.",
        },
        note: {
          en: "Find 20 irregular past forms in the diary (broke, woke, drank, ran, left…). Which group from the lesson does each one belong to?",
          ru: "Найдите в дневнике 20 форм неправильных глаголов (broke, woke, drank, ran, left…). К какой группе из урока относится каждая?",
          uz: "Kundalikdan 20 ta noto‘g‘ri fe’l shaklini toping (broke, woke, drank, ran, left…). Har biri darsdagi qaysi guruhga kiradi?",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "He brang a cake to the party.", right: "He brought a cake to the party.",
            why: {
              en: "Bring is not like sing → sang. It belongs to the -ought group: bring → brought.",
              ru: "Bring спрягается не как sing → sang. Он из группы -ought: bring → brought.",
              uz: "Bring sing → sang kabi o‘zgarmaydi. U -ought guruhiga kiradi: bring → brought.",
            },
          },
          {
            wrong: "I thinked about it all night.", right: "I thought about it all night.",
            why: {
              en: "Think is irregular: think → thought /θɔːt/.",
              ru: "Think — неправильный глагол: think → thought /θɔːt/.",
              uz: "Think — noto‘g‘ri fe’l: think → thought /θɔːt/.",
            },
          },
          {
            wrong: "Our teacher teached us a new rule.", right: "Our teacher taught us a new rule.",
            why: {
              en: "teach → taught. Don't mix it up with thought (think).",
              ru: "teach → taught. Не путайте с thought (think).",
              uz: "teach → taught. thought (think) bilan adashtirmang.",
            },
          },
          {
            wrong: "Yesterday I readed a good book.", right: "Yesterday I read a good book.",
            why: {
              en: "read → read: the spelling doesn't change, only the sound: /riːd/ → /red/.",
              ru: "read → read: написание не меняется, меняется только звук: /riːd/ → /red/.",
              uz: "read → read: yozilishi o‘zgarmaydi, faqat talaffuzi: /riːd/ → /red/.",
            },
          },
          {
            wrong: "I gone to the shop an hour ago.", right: "I went to the shop an hour ago.",
            why: {
              en: "Gone is the third form; it is not used alone in the Past Simple. Use the second form: went.",
              ru: "Gone — третья форма, в Past Simple сама по себе не используется. Нужна вторая форма: went.",
              uz: "Gone — uchinchi shakl, Past Simple da yolg‘iz ishlatilmaydi. Ikkinchi shakl kerak: went.",
            },
          },
          {
            wrong: "I lived home at eight and caught the bus.", right: "I left home at eight and caught the bus.",
            why: {
              en: "Lived is the past of live (жить / yashamoq). To go away = leave → left.",
              ru: "Lived — прошедшая форма live (жить). «Уйти, выйти» = leave → left.",
              uz: "Lived — live (yashamoq) ning o‘tgan zamon shakli. “Ketmoq, chiqmoq” = leave → left.",
            },
          },
        ],
      },
      {
        t: "ex",
        ex: {
          id: "a2-irreg-e1", kind: "match",
          instr: { en: "Match the verbs from the -ought / -aught group.", ru: "Соедините глаголы из группы -ought / -aught.", uz: "-ought / -aught guruhidagi fe’llarni moslashtiring." },
          pairs: [
            { en: "bring", m: { en: "brought", ru: "brought", uz: "brought" } },
            { en: "catch", m: { en: "caught", ru: "caught", uz: "caught" } },
            { en: "think", m: { en: "thought", ru: "thought", uz: "thought" } },
            { en: "teach", m: { en: "taught", ru: "taught", uz: "taught" } },
            { en: "buy", m: { en: "bought", ru: "bought", uz: "bought" } },
          ],
          hint: { en: "Verbs with a, like catch and teach, get -aught. The others get -ought.", ru: "Глаголы с a, как catch и teach, получают -aught. Остальные — -ought.", uz: "catch va teach kabi a li fe’llar -aught oladi. Qolganlari -ought." },
          why: { en: "All five past forms rhyme: /ɔːt/. Spelling: catch → caught, teach → taught; bring → brought, think → thought, buy → bought.", ru: "Все пять форм рифмуются: /ɔːt/. Написание: catch → caught, teach → taught; bring → brought, think → thought, buy → bought.", uz: "Beshala shakl qofiyadosh: /ɔːt/. Yozilishi: catch → caught, teach → taught; bring → brought, think → thought, buy → bought." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-irreg-e2", kind: "match",
          instr: { en: "Match the verbs from the i → a group.", ru: "Соедините глаголы из группы i → a.", uz: "i → a guruhidagi fe’llarni moslashtiring." },
          pairs: [
            { en: "begin", m: { en: "began", ru: "began", uz: "began" } },
            { en: "swim", m: { en: "swam", ru: "swam", uz: "swam" } },
            { en: "drink", m: { en: "drank", ru: "drank", uz: "drank" } },
            { en: "sing", m: { en: "sang", ru: "sang", uz: "sang" } },
            { en: "sit", m: { en: "sat", ru: "sat", uz: "sat" } },
          ],
          hint: { en: "Change the i to a.", ru: "Замените i на a.", uz: "i ni a ga almashtiring." },
          why: { en: "begin → began, swim → swam, drink → drank, sing → sang, sit → sat.", ru: "begin → began, swim → swam, drink → drank, sing → sang, sit → sat — гласная i меняется на a.", uz: "begin → began, swim → swam, drink → drank, sing → sang, sit → sat — i unlisi a ga almashadi." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-irreg-e3", kind: "mc", instr: CHOOSE,
          prompt: "Which verb does NOT change in the past?",
          options: ["put", "take", "make", "write"], answer: 0,
          hint: { en: "Group 1 in the lesson.", ru: "Группа 1 в уроке.", uz: "Darsdagi 1-guruh." },
          why: { en: "put → put. The others change: took, made, wrote.", ru: "put → put. Остальные меняются: took, made, wrote.", uz: "put → put. Qolganlari o‘zgaradi: took, made, wrote." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-irreg-e4", kind: "mc", instr: CHOOSE,
          prompt: "Which past form does NOT rhyme with taught?",
          options: ["bought", "caught", "thought", "wrote"], answer: 3,
          hint: { en: "Three of them end in /ɔːt/.", ru: "Три из них оканчиваются на /ɔːt/.", uz: "Ulardan uchtasi /ɔːt/ bilan tugaydi." },
          why: { en: "wrote is /rəʊt/. bought, caught, thought and taught all end in /ɔːt/.", ru: "wrote — /rəʊt/. bought, caught, thought и taught оканчиваются на /ɔːt/.", uz: "wrote — /rəʊt/. bought, caught, thought va taught /ɔːt/ bilan tugaydi." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-irreg-e5", kind: "fill", instr: FILL_VERB,
          prompt: "We ___ (fly) to Moscow last winter.",
          answer: ["flew"],
          tr: { ru: "Прошлой зимой мы летали в Москву.", uz: "O‘tgan qishda Moskvaga uchib bordik." },
          hint: { en: "The -ew group: know → knew, grow → grew…", ru: "Группа -ew: know → knew, grow → grew…", uz: "-ew guruhi: know → knew, grow → grew…" },
          why: { en: "fly → flew /fluː/.", ru: "fly → flew /fluː/.", uz: "fly → flew /fluː/." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-irreg-e6", kind: "fill", instr: FILL_VERB,
          prompt: "She ___ (sleep) for ten hours after the long trip.",
          answer: ["slept"],
          tr: { ru: "После долгой поездки она проспала десять часов.", uz: "Uzoq safardan keyin u o‘n soat uxladi." },
          hint: { en: "Long ee becomes short e, and add t.", ru: "Долгий ee становится кратким e, плюс t.", uz: "Cho‘ziq ee qisqa e ga aylanadi va t qo‘shiladi." },
          why: { en: "sleep → slept, like keep → kept.", ru: "sleep → slept, как keep → kept.", uz: "sleep → slept, keep → kept kabi." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-irreg-e7", kind: "fill", instr: FILL_VERB,
          prompt: "I ___ (spend) the whole weekend at my grandparents' house.",
          answer: ["spent"],
          tr: { ru: "Я провёл все выходные у бабушки с дедушкой.", uz: "Butun dam olish kunlarini buvi-bobomnikida o‘tkazdim." },
          hint: { en: "d → t.", ru: "d → t.", uz: "d → t." },
          why: { en: "spend → spent, like send → sent and build → built.", ru: "spend → spent, как send → sent и build → built.", uz: "spend → spent, send → sent va build → built kabi." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-irreg-e8", kind: "mc", instr: CHOOSE,
          prompt: "I ___ my umbrella at home, so I got wet.",
          options: ["left", "lived", "leaved"], answer: 0,
          wrong: {
            1: { en: "lived = the past of live (to have your home somewhere).", ru: "lived — прошедшая форма live (жить).", uz: "lived — live (yashamoq) ning o‘tgan zamon shakli." },
            2: { en: "Leave is irregular: no -ed.", ru: "Leave — неправильный глагол: без -ed.", uz: "Leave — noto‘g‘ri fe’l: -ed qo‘shilmaydi." },
          },
          hint: { en: "I didn't take it — it stayed at home.", ru: "Я его не взял — он остался дома.", uz: "Uni olmadim — u uyda qoldi." },
          why: { en: "leave something at home → left: I left my umbrella at home.", ru: "Оставить что-то дома — leave → left: I left my umbrella at home.", uz: "Biror narsani uyda qoldirmoq — leave → left: I left my umbrella at home." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-irreg-e9", kind: "mc", instr: CHOOSE,
          prompt: "Aziz came to dinner and ___ a cake with him.",
          options: ["brought", "bought", "brang"], answer: 0,
          wrong: {
            1: { en: "bought = paid money for it (buy). Here he carried it with him: bring.", ru: "bought — заплатил за него (buy). Здесь он принёс его с собой: bring.", uz: "bought — pul to‘lab oldi (buy). Bu yerda u o‘zi bilan olib keldi: bring." },
            2: { en: "Bring is in the -ought group, not like sing → sang.", ru: "Bring — из группы -ought, а не как sing → sang.", uz: "Bring -ought guruhiga kiradi, sing → sang kabi emas." },
          },
          hint: { en: "“with him” — he carried it to the dinner.", ru: "“with him” — он принёс его с собой на ужин.", uz: "“with him” — u uni kechki ovqatga o‘zi bilan olib keldi." },
          why: { en: "bring → brought: he carried the cake with him.", ru: "bring → brought: он принёс торт с собой.", uz: "bring → brought: u tortni o‘zi bilan olib keldi." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-irreg-e10", kind: "mc",
          instr: { en: "Choose the correct pronunciation.", ru: "Выберите правильное произношение.", uz: "To‘g‘ri talaffuzni tanlang." },
          prompt: "Yesterday I read a story. The word read here sounds like…",
          options: ["red", "reed", "road"], answer: 0,
          wrong: {
            1: { en: "/riːd/ is the present: I read every day.", ru: "/riːd/ — это настоящее время: I read every day.", uz: "/riːd/ — hozirgi zamon: I read every day." },
          },
          hint: { en: "It is the past form.", ru: "Это форма прошедшего времени.", uz: "Bu o‘tgan zamon shakli." },
          why: { en: "Past read /red/ sounds like the colour red.", ru: "read в прошедшем — /red/, как цвет red.", uz: "O‘tgan zamondagi read — /red/, red (qizil) rangi kabi." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-irreg-e11", kind: "fix", instr: FIX,
          sentence: "Our teacher teached us a new word today.", at: 2, answer: ["taught"],
          hint: { en: "teach is irregular.", ru: "teach — неправильный глагол.", uz: "teach — noto‘g‘ri fe’l." },
          why: { en: "teach → taught: Our teacher taught us a new word today.", ru: "teach → taught (неправильный глагол): Our teacher taught us a new word today.", uz: "teach → taught (noto‘g‘ri fe’l): Our teacher taught us a new word today." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-irreg-e12", kind: "fix", instr: FIX,
          sentence: "I thinked about my holiday all day.", at: 1, answer: ["thought"],
          hint: { en: "The -ought group.", ru: "Группа -ought.", uz: "-ought guruhi." },
          why: { en: "think → thought: I thought about my holiday all day.", ru: "think → thought (группа -ought): I thought about my holiday all day.", uz: "think → thought (-ought guruhi): I thought about my holiday all day." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-irreg-e13", kind: "fix", instr: FIX,
          sentence: "Yesterday I readed a funny story.", at: 2, answer: ["read"],
          hint: { en: "This verb does not change its spelling.", ru: "Написание этого глагола не меняется.", uz: "Bu fe’lning yozilishi o‘zgarmaydi." },
          why: { en: "read → read (/red/): Yesterday I read a funny story.", ru: "read → read — пишется так же, звучит /red/: Yesterday I read a funny story.", uz: "read → read — yozilishi bir xil, /red/ deb o‘qiladi: Yesterday I read a funny story." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-irreg-e14", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "She wore a beautiful dress.",
            "We catched a big fish.",
            "He won the chess match.",
            "I knowed the answer.",
            "They sold their old car.",
            "The cup breaked on the floor.",
          ],
          answer: [0, 2, 4],
          hint: { en: "Irregular verbs never take -ed.", ru: "Неправильные глаголы никогда не получают -ed.", uz: "Noto‘g‘ri fe’llarga hech qachon -ed qo‘shilmaydi." },
          why: {
            en: "catch → caught, know → knew, break → broke. wore, won and sold are correct.",
            ru: "catch → caught, know → knew, break → broke. wore, won и sold — правильно.",
            uz: "catch → caught, know → knew, break → broke. wore, won va sold — to‘g‘ri.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-irreg-e15", kind: "mc",
          instr: { en: "Read the diary again and choose the correct answer.", ru: "Ещё раз прочитайте дневник и выберите правильный ответ.", uz: "Kundalikni yana o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Why did Olga take a taxi?",
          options: ["Because the bus left without her.", "Because her alarm clock broke.", "Because she was late for lunch.", "Because Dilnoza called her."], answer: 0,
          wrong: {
            1: { en: "That is why she woke up late, not why she took a taxi.", ru: "Из-за этого она проснулась поздно, но такси взяла по другой причине.", uz: "Shuning uchun u kech uyg‘ondi, lekin taksiga boshqa sabab bilan o‘tirdi." },
          },
          hint: { en: "Look at the sentence before “I took a taxi”.", ru: "Посмотрите на предложение перед “I took a taxi”.", uz: "“I took a taxi” dan oldingi gapga qarang." },
          why: { en: "She ran to the bus stop, but the bus left without her, so she took a taxi.", ru: "Она побежала на остановку, но автобус уехал без неё, поэтому она взяла такси.", uz: "U bekatga yugurdi, lekin avtobus usiz ketib qoldi, shuning uchun taksiga o‘tirdi." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-irreg-e16", kind: "fill",
          instr: { en: "Complete the sentence about the diary with a past verb.", ru: "Дополните предложение о дневнике глаголом в прошедшем времени.", uz: "Kundalik haqidagi gapni o‘tgan zamon fe’li bilan to‘ldiring." },
          prompt: "Dilnoza's brother ___ a big cake.",
          answer: ["brought"],
          tr: { ru: "Брат Дилнозы принёс большой торт.", uz: "Dilnozaning akasi katta tort olib keldi." },
          hint: { en: "He carried it to the flat: bring → ?", ru: "Он принёс его в квартиру: bring → ?", uz: "U uni uyga olib keldi: bring → ?" },
          why: { en: "Her brother brought a big cake — bring → brought.", ru: "Её брат принёс большой торт: bring → brought.", uz: "Uning akasi katta tort olib keldi: bring → brought." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-irreg-e17", kind: "order",
          instr: { en: "Put the words in order to make a question. One word is extra.", ru: "Составьте вопрос. Одно слово лишнее.", uz: "So‘zlardan savol tuzing. Bitta so‘z ortiqcha." },
          words: ["Who", "taught", "you", "to", "swim?"], extra: ["teached"],
          tr: { ru: "Кто научил тебя плавать?", uz: "Senga suzishni kim o‘rgatgan?" },
          hint: { en: "Who is the subject: Who + past verb + you…", ru: "Who — подлежащее: Who + глагол в прошедшем + you…", uz: "Who — ega: Who + o‘tgan zamon fe’li + you…" },
          why: { en: "Who taught you to swim? — a subject question with the past form taught (not teached); after to, swim stays in the base form.", ru: "Who taught you to swim? — вопрос к подлежащему с формой taught (не teached); после to — начальная форма swim.", uz: "Who taught you to swim? — taught shakli bilan egaga savol (teached emas); to dan keyin boshlang‘ich shakl swim." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-irreg-e18", kind: "listen", instr: LISTEN,
          say: "Last night I wrote three emails, read a chapter of my book and went to bed at ten.",
          prompt: "What did the speaker NOT do last night?",
          options: ["Wrote emails", "Read a book", "Watched TV", "Went to bed at ten"], answer: 2,
          hint: { en: "Listen for three actions. Which one is missing?", ru: "Слушайте три действия. Какого нет?", uz: "Uchta harakatni tinglang. Qaysi biri yo‘q?" },
          why: { en: "The speaker wrote, read and went to bed. There is nothing about TV.", ru: "Говорящий писал письма, читал и лёг спать. О телевизоре ничего не сказано.", uz: "So‘zlovchi xat yozdi, kitob o‘qidi va uxlagani yotdi. Televizor haqida hech narsa aytilmadi." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-irreg-e19", kind: "dict", instr: DICT,
          say: "We caught the last train home.",
          answer: ["We caught the last train home."],
          hint: { en: "catch → c-a-u-g-h-t.", ru: "catch → c-a-u-g-h-t.", uz: "catch → c-a-u-g-h-t." },
          why: { en: "caught /kɔːt/ — the gh is silent.", ru: "caught /kɔːt/ — gh не читается.", uz: "caught /kɔːt/ — gh o‘qilmaydi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Pay attention to the vowel sounds — each line uses one group of irregular verbs.",
          ru: "Послушайте и повторите. Следите за гласными звуками — в каждой строке одна группа неправильных глаголов.",
          uz: "Tinglang va takrorlang. Unli tovushlarga e’tibor bering — har bir qatorda noto‘g‘ri fe’llarning bitta guruhi bor.",
        },
        lines: [
          { voice: "f", text: "I bought it, I brought it, and I thought about it.", tr: { ru: "Я купила это, принесла и подумала об этом.", uz: "Uni sotib oldim, olib keldim va u haqida o‘yladim." } },
          { voice: "m", text: "We swam, we sang, and then we sat in the sun.", tr: { ru: "Мы плавали, пели, а потом сидели на солнце.", uz: "Suzdik, qo‘shiq aytdik, keyin quyoshda o‘tirdik." } },
          { voice: "f2", text: "I knew the way, so we flew to Bukhara.", tr: { ru: "Я знала дорогу, поэтому мы полетели в Бухару.", uz: "Yo‘lni bilardim, shuning uchun Buxoroga uchib bordik." } },
          { voice: "m2", text: "I slept well and felt great when I left home.", tr: { ru: "Я хорошо выспался и отлично себя чувствовал, когда вышел из дома.", uz: "Yaxshi uxladim va uydan chiqqanimda o‘zimni a’lo his qildim." } },
          { voice: "f", text: "She said she read the book in a day.", tr: { ru: "Она сказала, что прочитала книгу за день.", uz: "U kitobni bir kunda o‘qib chiqqanini aytdi." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write a diary entry about a busy or strange day (50–80 words), like Olga's. Use at least eight different irregular verbs.",
          ru: "Напишите запись в дневнике о насыщенном или странном дне (50–80 слов), как у Ольги. Используйте минимум восемь разных неправильных глаголов.",
          uz: "Olganikiga o‘xshab, serg‘alva yoki g‘alati kun haqida kundalikka yozuv yozing (50–80 so‘z). Kamida sakkizta turli noto‘g‘ri fe’l ishlating.",
        },
        tips: [
          { en: "Start with: Dear diary, today was…", ru: "Начните с: Dear diary, today was…", uz: "Shunday boshlang: Dear diary, today was…" },
          { en: "Check each verb against the groups in the lesson.", ru: "Сверяйте каждый глагол с группами из урока.", uz: "Har bir fe’lni darsdagi guruhlar bilan solishtiring." },
          { en: "Negatives use didn't + base verb: I didn't eat.", ru: "Отрицание — didn't + начальная форма: I didn't eat.", uz: "Inkor — didn't + boshlang‘ich shakl: I didn't eat." },
        ],
        model: "Dear diary, today was very busy. I woke up at six and drank a cup of tea. Then I drove my little sister to school. At work I wrote ten emails and spoke to three clients. At lunch I met Timur, and he told me some great news: he won a prize! In the evening I bought some flowers for my mum and brought them home. She felt so happy. I slept very well.",
        modelTr: {
          ru: "Дорогой дневник, сегодня был очень насыщенный день. Я проснулся в шесть и выпил чашку чая. Потом отвёз младшую сестру в школу. На работе я написал десять писем и поговорил с тремя клиентами. В обед я встретил Тимура, и он рассказал мне отличную новость: он выиграл приз! Вечером я купил цветы для мамы и принёс их домой. Она была так рада. Я очень хорошо спал.",
          uz: "Aziz kundalik, bugun juda band kun bo‘ldi. Oltida uyg‘ondim va bir piyola choy ichdim. Keyin singlimni mashinada maktabga olib bordim. Ishda o‘nta xat yozdim va uchta mijoz bilan gaplashdim. Tushlikda Temurni uchratdim, u menga ajoyib yangilik aytdi: u sovrin yutibdi! Kechqurun oyimga gul sotib oldim va uyga olib keldim. Oyim juda xursand bo‘ldi. Juda yaxshi uxladim.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-irreg-q1", kind: "mc", instr: CHOOSE,
        prompt: "Madina ___ a beautiful song at the concert.",
        options: ["sang", "sung", "singed"], answer: 0,
        hint: { en: "The i → a group.", ru: "Группа i → a.", uz: "i → a guruhi." },
        why: { en: "sing → sang (Past Simple). Sung is the third form.", ru: "sing → sang (Past Simple). Sung — третья форма.", uz: "sing → sang (Past Simple). Sung — uchinchi shakl." },
      },
      {
        id: "a2-irreg-q2", kind: "fill", instr: FILL_VERB,
        prompt: "They ___ (build) a new school in our village last year.",
        answer: ["built"],
        tr: { ru: "В прошлом году в нашей деревне построили новую школу.", uz: "O‘tgan yili qishlog‘imizda yangi maktab qurishdi." },
        hint: { en: "d → t, and the spelling has a u.", ru: "d → t, а в написании есть u.", uz: "d → t, yozilishida u bor." },
        why: { en: "build → built /bɪlt/.", ru: "build → built /bɪlt/.", uz: "build → built /bɪlt/." },
      },
      {
        id: "a2-irreg-q3", kind: "mc",
        instr: { en: "Choose the word that is spelled wrong.", ru: "Выберите слово с ошибкой в написании.", uz: "Noto‘g‘ri yozilgan so‘zni tanlang." },
        prompt: "Which past form is wrong?",
        options: ["brought", "thought", "caught", "teached"], answer: 3,
        hint: { en: "Irregular verbs never take -ed.", ru: "Неправильные глаголы не получают -ed.", uz: "Noto‘g‘ri fe’llar -ed olmaydi." },
        why: { en: "teach → taught, not teached.", ru: "teach → taught, а не teached.", uz: "teach → taught, teached emas." },
      },
      {
        id: "a2-irreg-q4", kind: "fix", instr: FIX,
        sentence: "He losed his keys on the bus.", at: 1, answer: ["lost", "left"],
        hint: { en: "lose is irregular.", ru: "lose — неправильный глагол.", uz: "lose — noto‘g‘ri fe’l." },
        why: { en: "lose → lost: He lost his keys on the bus.", ru: "lose → lost (неправильный глагол): He lost his keys on the bus.", uz: "lose → lost (noto‘g‘ri fe’l): He lost his keys on the bus." },
      },
      {
        id: "a2-irreg-q5", kind: "mc", instr: CHOOSE,
        prompt: "We ___ our friends at the airport and drove them home.",
        options: ["met", "meeted", "meet"], answer: 0,
        hint: { en: "Long ee → short e.", ru: "Долгий ee → краткий e.", uz: "Cho‘ziq ee → qisqa e." },
        why: { en: "meet → met. The sentence is about the past (drove).", ru: "meet → met. Предложение о прошлом (drove).", uz: "meet → met. Gap o‘tmish haqida (drove)." },
      },
    ],
  },
  {
    id: "a2-weekend-speak", level: "a2", unit: "a2-u1", title: "Speaking: last weekend",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to talk about your last weekend for one or two minutes, put events in order with first, then, after that and finally, and ask friends about their weekend and react with Really? That sounds fun!",
      ru: "Вы сможете одну-две минуты рассказывать о прошедших выходных, выстраивать события по порядку с помощью first, then, after that и finally, а также расспрашивать друзей об их выходных и реагировать: Really? That sounds fun!",
      uz: "Siz o‘tgan dam olish kunlaringiz haqida bir-ikki daqiqa gapira olasiz, voqealarni first, then, after that va finally yordamida tartib bilan aytasiz, do‘stlaringizdan dam olish kunlari haqida so‘rab, Really? That sounds fun! kabi iboralar bilan munosabat bildirasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Tell the story of your weekend", ru: "Расскажите историю своих выходных", uz: "Dam olish kunlaringiz hikoyasini aytib bering" },
        body: {
          en: "A good weekend story has a beginning, a middle and an end. Start with one sentence about the whole weekend. Then tell three or four events in order, using sequencing words. Add a detail to each event: where, who with, how it was. Finish with how you felt. All the verbs are in the Past Simple.",
          ru: "У хорошего рассказа о выходных есть начало, середина и конец. Начните с одной фразы обо всех выходных. Затем расскажите о трёх-четырёх событиях по порядку, используя слова-связки. К каждому событию добавьте деталь: где, с кем, как это было. Закончите тем, что вы чувствовали. Все глаголы — в Past Simple.",
          uz: "Dam olish kunlari haqidagi yaxshi hikoyaning boshi, o‘rtasi va oxiri bo‘ladi. Butun dam olish kunlari haqida bitta gap bilan boshlang. Keyin uch-to‘rtta voqeani bog‘lovchi so‘zlar yordamida tartib bilan aytib bering. Har bir voqeaga tafsilot qo‘shing: qayerda, kim bilan, qanday o‘tdi. Oxirida nimani his qilganingizni ayting. Barcha fe’llar Past Simple da bo‘ladi.",
        },
        rules: [
          {
            en: "Start: My weekend was great / quiet / really busy.",
            ru: "Начало: My weekend was great / quiet / really busy.",
            uz: "Boshlanishi: My weekend was great / quiet / really busy.",
          },
          {
            en: "Middle: First, … Then … After that, … Later, … — one event in each sentence.",
            ru: "Середина: First, … Then … After that, … Later, … — по одному событию в предложении.",
            uz: "O‘rtasi: First, … Then … After that, … Later, … — har bir gapda bitta voqea.",
          },
          {
            en: "End: Finally, … / In the end, … + a feeling: I was tired but happy.",
            ru: "Конец: Finally, … / In the end, … + чувство: I was tired but happy.",
            uz: "Oxiri: Finally, … / In the end, … + his-tuyg‘u: I was tired but happy.",
          },
          {
            en: "Say After that (= next), not just After: After that, we went home. (After alone needs an action: After lunch, we went home.)",
            ru: "Говорите After that (= после этого), а не просто After: After that, we went home. (Одному After нужно действие: After lunch, we went home.)",
            uz: "Faqat After emas, After that (= shundan keyin) deng: After that, we went home. (Yolg‘iz After dan keyin harakat kerak: After lunch, we went home.)",
          },
        ],
        pattern: "My weekend was… → First, … → Then … → After that, … → Finally, … → I felt…",
      },
      {
        t: "explain",
        head: { en: "Ask, listen and react", ru: "Спрашивайте, слушайте и реагируйте", uz: "So‘rang, tinglang va munosabat bildiring" },
        body: {
          en: "A conversation is not two speeches. When your friend tells you about their weekend, show interest: react with a short phrase, then ask another question. In Russian and Uzbek we often just say «Да?» or «Shundaymi?», but English speakers react more with their voice and with phrases like That sounds fun! Your voice goes up on Really? ↗",
          ru: "Разговор — это не два монолога. Когда друг рассказывает о выходных, проявляйте интерес: отреагируйте короткой фразой, а потом задайте ещё вопрос. По-русски мы часто просто говорим «Да?», а англоговорящие реагируют выразительнее — голосом и фразами вроде That sounds fun! На Really? голос поднимается ↗.",
          uz: "Suhbat — bu ikkita nutq emas. Do‘stingiz dam olish kunlari haqida gapirganda qiziqish bildiring: qisqa ibora bilan munosabat bildiring, keyin yana savol bering. O‘zbek tilida ko‘pincha shunchaki «Shundaymi?» deymiz, inglizlar esa ovoz ohangi va That sounds fun! kabi iboralar bilan ko‘proq munosabat bildiradi. Really? da ovoz ko‘tariladi ↗.",
        },
        rules: [
          {
            en: "Questions: How was your weekend? Did you do anything special? What did you do on Saturday? Who did you go with?",
            ru: "Вопросы: How was your weekend? Did you do anything special? What did you do on Saturday? Who did you go with?",
            uz: "Savollar: How was your weekend? Did you do anything special? What did you do on Saturday? Who did you go with?",
          },
          {
            en: "Good news: Really? That sounds fun! · How nice! · Lucky you! · Wow, well done!",
            ru: "Хорошие новости: Really? That sounds fun! · How nice! · Lucky you! · Wow, well done!",
            uz: "Yaxshi xabar: Really? That sounds fun! · How nice! · Lucky you! · Wow, well done!",
          },
          {
            en: "Bad news: Oh no! · Poor you! · That sounds terrible. · I'm sorry to hear that.",
            ru: "Плохие новости: Oh no! · Poor you! · That sounds terrible. · I'm sorry to hear that.",
            uz: "Yomon xabar: Oh no! · Poor you! · That sounds terrible. · I'm sorry to hear that.",
          },
          {
            en: "sounds + adjective: That sounds fun / great / boring. fun = enjoyable; funny = it makes you laugh.",
            ru: "sounds + прилагательное: That sounds fun / great / boring. fun — весёлый, приятный; funny — смешной.",
            uz: "sounds + sifat: That sounds fun / great / boring. fun — maroqli, qiziqarli; funny — kulgili.",
          },
        ],
        pattern: "News → reaction (Really? That sounds fun!) → new question (Who did you go with?)",
      },
      {
        t: "explain",
        head: { en: "Strategy: speaking for one or two minutes", ru: "Стратегия: говорим одну-две минуты", uz: "Strategiya: bir-ikki daqiqa gapirish" },
        body: {
          en: "Before you speak, write four or five key words on paper (Saturday – bazaar – plov – park – tired). Don't write full sentences, and don't try to remember a text. Speak slowly, look at your key words and keep going: if you make a small mistake, don't stop. If you did nothing special, that is fine too: Nothing special — I just stayed at home and relaxed.",
          ru: "Перед тем как говорить, запишите на бумаге четыре-пять ключевых слов (Saturday – bazaar – plov – park – tired). Не пишите целые предложения и не заучивайте текст. Говорите медленно, смотрите на ключевые слова и продолжайте: если сделали небольшую ошибку — не останавливайтесь. Если ничего особенного не было, это тоже нормально: Nothing special — I just stayed at home and relaxed.",
          uz: "Gapirishdan oldin qog‘ozga to‘rt-beshta kalit so‘z yozing (Saturday – bazaar – plov – park – tired). To‘liq gaplarni yozmang va matnni yodlamang. Sekin gapiring, kalit so‘zlarga qarang va davom eting: kichik xato qilsangiz, to‘xtamang. Agar hech qanday maxsus ish qilmagan bo‘lsangiz, bu ham joyida: Nothing special — I just stayed at home and relaxed.",
        },
        rules: [
          {
            en: "Choose 3–4 events, not 15. Details make a story interesting, not a long list.",
            ru: "Выберите 3–4 события, а не 15. Интересным рассказ делают детали, а не длинный список.",
            uz: "15 ta emas, 3–4 ta voqeani tanlang. Hikoyani uzun ro‘yxat emas, tafsilotlar qiziqarli qiladi.",
          },
          {
            en: "Check your verbs: every action is in the past: I went, we had, it was.",
            ru: "Проверяйте глаголы: каждое действие — в прошедшем времени: I went, we had, it was.",
            uz: "Fe’llarni tekshiring: har bir harakat o‘tgan zamonda: I went, we had, it was.",
          },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "My weekend was really busy.", tr: { ru: "Мои выходные были очень насыщенными.", uz: "Dam olish kunlarim juda band o‘tdi." }, hl: "was really busy" },
          { en: "First, I went to the bazaar with my mum.", tr: { ru: "Сначала я сходил с мамой на базар.", uz: "Avval oyim bilan bozorga bordim." }, hl: "First," },
          { en: "Then we cooked plov for the whole family.", tr: { ru: "Потом мы приготовили плов для всей семьи.", uz: "Keyin butun oila uchun palov damladik." }, hl: "Then" },
          {
            en: "After that, I met my friends in the park.", tr: { ru: "После этого я встретился с друзьями в парке.", uz: "Shundan keyin do‘stlarim bilan bog‘da uchrashdim." }, hl: "After that,",
            note: { en: "After that = next. Don't drop that.", ru: "After that = после этого. Не теряйте that.", uz: "After that = shundan keyin. that ni tushirib qoldirmang." },
          },
          { en: "Finally, I went to bed at midnight — I was exhausted!", tr: { ru: "Наконец, я лёг спать в полночь — я был без сил!", uz: "Nihoyat, yarim tunda uxlagani yotdim — juda charchagan edim!" }, hl: "Finally," },
          { en: "How was your weekend?", tr: { ru: "Как прошли твои выходные?", uz: "Dam olish kunlaring qanday o‘tdi?" }, hl: "How was your weekend?" },
          { en: "Did you do anything special?", tr: { ru: "Ты делал что-нибудь особенное?", uz: "Biror maxsus ish qildingmi?" }, hl: "anything special" },
          {
            en: "Really? That sounds fun!", tr: { ru: "Правда? Звучит здорово!", uz: "Rostdanmi? Qiziq ekan!" }, hl: "That sounds fun!",
            note: { en: "Your voice goes up on Really? ↗", ru: "На Really? голос поднимается ↗", uz: "Really? da ovoz ko‘tariladi ↗" },
          },
          { en: "Oh no! That sounds terrible.", tr: { ru: "Ой, нет! Звучит ужасно.", uz: "Voy! Dahshat-ku." }, hl: "That sounds terrible." },
          { en: "Lucky you! I had to work all weekend.", tr: { ru: "Везёт тебе! А мне пришлось работать все выходные.", uz: "Baxtingni qara! Men esa dam olish kunlari bo‘yi ishladim." }, hl: "Lucky you!" },
          {
            en: "Nothing special. I just stayed at home and relaxed.", tr: { ru: "Ничего особенного. Просто сидел дома и отдыхал.", uz: "Hech narsa qilmadim. Shunchaki uyda dam oldim." }, hl: "Nothing special.",
            note: { en: "A good answer when your weekend was quiet.", ru: "Хороший ответ, если выходные прошли спокойно.", uz: "Dam olish kunlari tinch o‘tgan bo‘lsa, yaxshi javob." },
          },
          { en: "Who did you go with?", tr: { ru: "С кем ты ходил?", uz: "Kim bilan bording?" }, hl: "Who did you go with?" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "sleep in", ipa: "/ˌsliːp ˈɪn/", pos: "phrasal verb",
            def: { en: "to sleep later than usual in the morning (past: slept in)", ru: "поспать утром дольше обычного (прош.: slept in)", uz: "ertalab odatdagidan uzoqroq uxlamoq (o‘tgan zamon: slept in)" },
            tr: { ru: "отоспаться, поспать подольше", uz: "uzoqroq uxlamoq" },
            ex: "On Sunday I slept in until ten.",
            exTr: { ru: "В воскресенье я спал до десяти.", uz: "Yakshanba kuni soat o‘ngacha uxladim." },
          },
          {
            w: "tidy up", ipa: "/ˌtaɪdi ˈʌp/", pos: "phrasal verb",
            def: { en: "to put things in their places and make a room clean (past: tidied up)", ru: "навести порядок, прибраться (прош.: tidied up)", uz: "narsalarni joyiga qo‘yib, xonani tartibga keltirmoq (o‘tgan zamon: tidied up)" },
            tr: { ru: "прибираться", uz: "yig‘ishtirmoq" },
            ex: "We tidied up the flat before the guests came.",
            exTr: { ru: "Мы прибрались в квартире до прихода гостей.", uz: "Mehmonlar kelishidan oldin uyni yig‘ishtirdik." },
          },
          {
            w: "relatives", ipa: "/ˈrelətɪvz/", pos: "noun (plural)",
            def: { en: "people in your family: aunts, uncles, cousins and so on", ru: "члены семьи: тёти, дяди, двоюродные братья и сёстры и т. д.", uz: "oila a’zolari, qarindoshlar: xolalar, amakilar, amakivachchalar va h.k." },
            tr: { ru: "родственники", uz: "qarindoshlar" },
            ex: "On Saturday we visited our relatives in Jizzakh.",
            exTr: { ru: "В субботу мы навестили родственников в Джизаке.", uz: "Shanba kuni Jizzaxdagi qarindoshlarimiznikiga bordik." },
          },
          {
            w: "go for a walk", ipa: "/ˌɡəʊ fər ə ˈwɔːk/", pos: "phrase",
            def: { en: "to walk somewhere for pleasure (past: went for a walk)", ru: "пойти погулять (прош.: went for a walk)", uz: "sayr qilishga chiqmoq (o‘tgan zamon: went for a walk)" },
            tr: { ru: "пойти погулять", uz: "sayrga chiqmoq" },
            ex: "After lunch we went for a walk by the river.",
            exTr: { ru: "После обеда мы пошли погулять у реки.", uz: "Tushlikdan keyin daryo bo‘yida sayr qildik." },
          },
          {
            w: "have a picnic", ipa: "/ˌhæv ə ˈpɪknɪk/", pos: "phrase",
            def: { en: "to eat a meal outside, in a park or the countryside (past: had a picnic)", ru: "устроить пикник, поесть на природе (прош.: had a picnic)", uz: "tabiat qo‘ynida ovqatlanmoq, piknik qilmoq (o‘tgan zamon: had a picnic)" },
            tr: { ru: "устроить пикник", uz: "piknik qilmoq" },
            ex: "We had a picnic in the mountains.",
            exTr: { ru: "Мы устроили пикник в горах.", uz: "Tog‘da piknik qildik." },
          },
          {
            w: "hang out", ipa: "/ˌhæŋ ˈaʊt/", pos: "phrasal verb",
            def: { en: "to spend free time with friends, informal (past: hung out)", ru: "проводить время с друзьями, тусоваться — разг. (прош.: hung out)", uz: "do‘stlar bilan bo‘sh vaqt o‘tkazmoq — so‘zlashuvda (o‘tgan zamon: hung out)" },
            tr: { ru: "тусоваться, проводить время", uz: "vaqt o‘tkazmoq, aylanmoq" },
            ex: "I hung out with my friends at the shopping centre.",
            exTr: { ru: "Я тусовался с друзьями в торговом центре.", uz: "Do‘stlarim bilan savdo markazida vaqt o‘tkazdim." },
          },
          {
            w: "relax", ipa: "/rɪˈlæks/", pos: "verb",
            def: { en: "to rest and not worry about anything (past: relaxed)", ru: "отдыхать, расслабляться (прош.: relaxed)", uz: "dam olmoq, hordiq chiqarmoq (o‘tgan zamon: relaxed)" },
            tr: { ru: "отдыхать, расслабляться", uz: "dam olmoq" },
            ex: "On Sunday I just relaxed and read a book.",
            exTr: { ru: "В воскресенье я просто отдыхал и читал книгу.", uz: "Yakshanba kuni shunchaki dam olib, kitob o‘qidim." },
          },
          {
            w: "amazing", ipa: "/əˈmeɪzɪŋ/", pos: "adjective",
            def: { en: "very, very good", ru: "потрясающий, очень-очень хороший", uz: "ajoyib, juda zo‘r" },
            tr: { ru: "потрясающий", uz: "ajoyib" },
            ex: "The view from the mountain was amazing.",
            exTr: { ru: "Вид с горы был потрясающий.", uz: "Tog‘dan ko‘rinish ajoyib edi." },
          },
          {
            w: "boring", ipa: "/ˈbɔːrɪŋ/", pos: "adjective",
            def: { en: "not interesting at all", ru: "совсем неинтересный", uz: "umuman qiziq emas" },
            tr: { ru: "скучный", uz: "zerikarli" },
            ex: "My Saturday was boring — I did homework all day.",
            exTr: { ru: "Моя суббота была скучной — я весь день делал уроки.", uz: "Shanbam zerikarli o‘tdi — kun bo‘yi uy vazifasi qildim." },
          },
          {
            w: "exhausted", ipa: "/ɪɡˈzɔːstɪd/", pos: "adjective",
            def: { en: "very, very tired", ru: "очень сильно уставший", uz: "juda qattiq charchagan" },
            tr: { ru: "измотанный, без сил", uz: "holdan toygan" },
            ex: "After the football match I was exhausted.",
            exTr: { ru: "После футбольного матча я был без сил.", uz: "Futbol o‘yinidan keyin holdan toydim." },
          },
          {
            w: "fun", ipa: "/fʌn/", pos: "adjective / noun",
            def: { en: "enjoyable; something you like doing (not the same as funny = it makes you laugh)", ru: "весёлый, приятный; то, что приятно делать (не путать с funny — смешной)", uz: "maroqli, qiziqarli; qilish yoqimli bo‘lgan narsa (funny — kulgili bilan adashtirmang)" },
            tr: { ru: "весёлый, весело", uz: "maroqli, qiziqarli" },
            ex: "The party was really fun.",
            exTr: { ru: "Вечеринка была очень весёлой.", uz: "Bazm juda maroqli o‘tdi." },
          },
          {
            w: "finally", ipa: "/ˈfaɪnəli/", pos: "adverb",
            def: { en: "used to introduce the last thing in a list or story", ru: "наконец, в конце — вводит последнее событие", uz: "nihoyat, oxirida — oxirgi voqeani kiritadi" },
            tr: { ru: "наконец", uz: "nihoyat" },
            ex: "Finally, we came home at nine.",
            exTr: { ru: "Наконец, мы вернулись домой в девять.", uz: "Nihoyat, soat to‘qqizda uyga qaytdik." },
          },
        ],
      },
      {
        t: "listen",
        title: "Madina's weekend",
        intro: {
          en: "Listen to Madina talking about her weekend. Listen for the sequencing words (first, then, after that, finally) and the past verbs. Then answer the questions.",
          ru: "Послушайте, как Мадина рассказывает о своих выходных. Обратите внимание на слова-связки (first, then, after that, finally) и глаголы в прошедшем времени. Затем ответьте на вопросы.",
          uz: "Madinaning dam olish kunlari haqidagi hikoyasini tinglang. Bog‘lovchi so‘zlarga (first, then, after that, finally) va o‘tgan zamon fe’llariga e’tibor bering. Keyin savollarga javob bering.",
        },
        lines: [
          { who: "Madina", voice: "f", text: "Hi! I'd like to tell you about my weekend. It was busy, but really fun.", tr: { ru: "Привет! Хочу рассказать вам о своих выходных. Они были насыщенными, но очень весёлыми.", uz: "Salom! Sizga dam olish kunlarim haqida gapirib bermoqchiman. Ular band, lekin juda maroqli o‘tdi." } },
          { who: "Madina", voice: "f", text: "On Saturday morning I slept in until ten. That was amazing!", tr: { ru: "В субботу утром я спала до десяти. Это было потрясающе!", uz: "Shanba kuni ertalab soat o‘ngacha uxladim. Bu ajoyib edi!" } },
          { who: "Madina", voice: "f", text: "First, I had a big breakfast with my family. Then I helped my mum tidy up the flat.", tr: { ru: "Сначала я плотно позавтракала с семьёй. Потом помогла маме прибраться в квартире.", uz: "Avval oilam bilan to‘yib nonushta qildim. Keyin oyimga uyni yig‘ishtirishga yordam berdim." } },
          { who: "Madina", voice: "f", text: "After that, I met my friend Olga, and we went for a walk in the Japanese Garden. We took lots of photos and had ice cream.", tr: { ru: "После этого я встретилась с подругой Ольгой, и мы пошли гулять в Японский сад. Мы сделали много фотографий и ели мороженое.", uz: "Shundan keyin dugonam Olga bilan uchrashdim va Yapon bog‘ida sayr qildik. Ko‘p rasmga tushdik va muzqaymoq yedik." } },
          { who: "Madina", voice: "f", text: "On Sunday we visited our relatives in Chirchiq. My aunt made manti, and my little cousins showed me their new kittens.", tr: { ru: "В воскресенье мы навестили родственников в Чирчике. Тётя приготовила манты, а младшие двоюродные братья показали мне своих новых котят.", uz: "Yakshanba kuni Chirchiqdagi qarindoshlarimiznikiga bordik. Xolam manti qildi, kichkina xolavachchalarim esa menga yangi mushukchalarini ko‘rsatishdi." } },
          { who: "Madina", voice: "f", text: "We came back home at about eight in the evening.", tr: { ru: "Мы вернулись домой примерно в восемь вечера.", uz: "Kechki soat sakkizlarda uyga qaytdik." } },
          { who: "Madina", voice: "f", text: "Finally, I did my homework and went to bed early. I was exhausted, but happy!", tr: { ru: "Наконец, я сделала домашнее задание и рано легла спать. Я была без сил, но счастлива!", uz: "Nihoyat, uy vazifamni qildim va erta yotdim. Juda charchagan, lekin baxtli edim!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "It was a very funny weekend.", right: "It was a really fun weekend.",
            why: {
              en: "fun = enjoyable. funny = it makes you laugh. A good weekend is fun.",
              ru: "fun — весёлый, приятный. funny — смешной. Хорошие выходные — fun.",
              uz: "fun — maroqli, yoqimli. funny — kulgili. Yaxshi dam olish kunlari — fun.",
            },
          },
          {
            wrong: "After I went to the cinema.", right: "After that, I went to the cinema.",
            why: {
              en: "To say “next”, use After that (or Then). After alone needs something after it: After lunch, …",
              ru: "Чтобы сказать «после этого», используйте After that (или Then). Одному After нужно продолжение: After lunch, …",
              uz: "“Shundan keyin” deyish uchun After that (yoki Then) ishlating. Yolg‘iz After dan keyin nimadir kelishi kerak: After lunch, …",
            },
          },
          {
            wrong: "Yesterday I go to the park with my friends.", right: "Yesterday I went to the park with my friends.",
            why: {
              en: "When we speak fast, it is easy to forget the past form. The weekend is finished: went.",
              ru: "Когда говоришь быстро, легко забыть про прошедшее время. Выходные уже прошли: went.",
              uz: "Tez gapirganda o‘tgan zamonni unutish oson. Dam olish kunlari o‘tib ketgan: went.",
            },
          },
          {
            wrong: "What you did on Sunday?", right: "What did you do on Sunday?",
            why: {
              en: "Wh-questions need did + base verb: What did you do…?",
              ru: "Специальному вопросу нужен did + начальная форма: What did you do…?",
              uz: "Maxsus savolda did + boshlang‘ich shakl kerak: What did you do…?",
            },
          },
          {
            wrong: "I was at home and was relax.", right: "I stayed at home and relaxed.",
            why: {
              en: "Don't use was + verb. Relax is a normal verb: relaxed.",
              ru: "Не используйте was + глагол. Relax — обычный глагол: relaxed.",
              uz: "was + fe’l ishlatmang. Relax — oddiy fe’l: relaxed.",
            },
          },
          {
            wrong: "How was you weekend?", right: "How was your weekend?",
            why: {
              en: "you is the person; your shows that something belongs to you. Before a noun, use your.",
              ru: "you — ты, your — твой. Перед существительным нужно your.",
              uz: "you — sen, your — sening. Ot oldidan your kerak.",
            },
          },
        ],
      },
      {
        t: "ex",
        ex: {
          id: "a2-weekend-speak-e1", kind: "listen", instr: LISTEN,
          say: "On Saturday morning I slept in until ten. That was amazing!",
          prompt: "What did Madina do on Saturday morning?",
          options: ["She slept late.", "She went to the bazaar.", "She tidied up.", "She met Olga."], answer: 0,
          hint: { en: "sleep in = sleep later than usual.", ru: "sleep in = поспать дольше обычного.", uz: "sleep in = odatdagidan uzoqroq uxlamoq." },
          why: { en: "She slept in until ten — she slept late.", ru: "She slept in until ten — она спала до десяти, то есть дольше обычного.", uz: "She slept in until ten — u soat o‘ngacha, ya’ni odatdagidan uzoqroq uxladi." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-weekend-speak-e2", kind: "mc",
          instr: { en: "Think about Madina's talk and choose the correct answer.", ru: "Вспомните рассказ Мадины и выберите правильный ответ.", uz: "Madinaning hikoyasini eslang va to‘g‘ri javobni tanlang." },
          prompt: "What did Madina do FIRST after she got up on Saturday?",
          options: ["She had a big breakfast.", "She tidied up the flat.", "She went for a walk."], answer: 0,
          hint: { en: "Listen for the word First.", ru: "Вспомните слово First.", uz: "First so‘zini eslang." },
          why: { en: "First, I had a big breakfast. Then I helped my mum tidy up. After that, I met Olga.", ru: "First — завтрак, Then — уборка, After that — встреча с Ольгой.", uz: "First — nonushta, Then — yig‘ishtirish, After that — Olga bilan uchrashuv." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-weekend-speak-e3", kind: "mc",
          instr: { en: "Think about Madina's talk and choose the correct answer.", ru: "Вспомните рассказ Мадины и выберите правильный ответ.", uz: "Madinaning hikoyasini eslang va to‘g‘ri javobni tanlang." },
          prompt: "Who did Madina go for a walk with?",
          options: ["Olga", "Her mum", "Her cousins", "Her aunt"], answer: 0,
          hint: { en: "Where did they go? The Japanese Garden. With who?", ru: "Куда они пошли? В Японский сад. С кем?", uz: "Ular qayerga bordi? Yapon bog‘iga. Kim bilan?" },
          why: { en: "I met my friend Olga, and we went for a walk in the Japanese Garden.", ru: "I met my friend Olga, and we went for a walk — она гуляла с подругой Ольгой.", uz: "I met my friend Olga, and we went for a walk — u dugonasi Olga bilan sayr qildi." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-weekend-speak-e4", kind: "listen", instr: LISTEN,
          say: "On Sunday we visited our relatives in Chirchiq. My aunt made manti, and my little cousins showed me their new kittens.",
          prompt: "What did Madina's aunt make?",
          options: ["Manti", "Plov", "Lagman", "Ice cream"], answer: 0,
          hint: { en: "Listen for “My aunt made…”.", ru: "Слушайте “My aunt made…”.", uz: "“My aunt made…” ga quloq soling." },
          why: { en: "My aunt made manti. The ice cream was on Saturday, with Olga.", ru: "My aunt made manti — тётя приготовила манты. Мороженое было в субботу, с Ольгой.", uz: "My aunt made manti — xolasi manti qildi. Muzqaymoq shanba kuni, Olga bilan edi." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-weekend-speak-e5", kind: "match",
          instr: { en: "Match the news with the best reaction.", ru: "Соедините новость с самой подходящей реакцией.", uz: "Xabarni eng mos munosabat bilan moslashtiring." },
          pairs: [
            { en: "I won a chess tournament!", m: { en: "Wow, well done!", ru: "Wow, well done!", uz: "Wow, well done!" } },
            { en: "I lost my phone on the bus.", m: { en: "Oh no! That's terrible.", ru: "Oh no! That's terrible.", uz: "Oh no! That's terrible." } },
            { en: "We had a picnic by the river.", m: { en: "That sounds lovely!", ru: "That sounds lovely!", uz: "That sounds lovely!" } },
            { en: "I went to Istanbul for the weekend.", m: { en: "Lucky you!", ru: "Lucky you!", uz: "Lucky you!" } },
            { en: "I cleaned the flat all weekend.", m: { en: "That sounds tiring.", ru: "That sounds tiring.", uz: "That sounds tiring." } },
          ],
          hint: { en: "Is the news good or bad? Is it a success, a nice time, or hard work?", ru: "Новость хорошая или плохая? Это успех, приятное время или тяжёлая работа?", uz: "Xabar yaxshimi yoki yomonmi? Bu yutuqmi, yoqimli vaqtmi yoki og‘ir ishmi?" },
          why: { en: "A success → Well done! Bad news → Oh no! A nice time → That sounds lovely! A trip → Lucky you! Hard work → That sounds tiring.", ru: "Успех → Well done! Плохая новость → Oh no! Приятное время → That sounds lovely! Поездка → Lucky you! (Везёт тебе!) Тяжёлая работа → That sounds tiring.", uz: "Yutuq → Well done! Yomon xabar → Oh no! Yoqimli vaqt → That sounds lovely! Sayohat → Lucky you! (Baxtingni qara!) Og‘ir ish → That sounds tiring." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-weekend-speak-e6", kind: "mc", instr: CHOOSE,
          prompt: "Friend: “We went to the water park on Sunday.” You: “Really? That sounds ___!”",
          options: ["fun", "funny", "a fun"], answer: 0,
          wrong: {
            1: { en: "funny = it makes you laugh. A water park is enjoyable: fun.", ru: "funny — смешной. Аквапарк — это весело и приятно: fun.", uz: "funny — kulgili. Akvapark maroqli: fun." },
            2: { en: "After sounds we use an adjective, without a.", ru: "После sounds — прилагательное, без a.", uz: "sounds dan keyin a siz sifat keladi." },
          },
          hint: { en: "sounds + adjective. Enjoyable or making you laugh?", ru: "sounds + прилагательное. Приятный или смешной?", uz: "sounds + sifat. Maroqlimi yoki kulgilimi?" },
          why: { en: "That sounds fun! — fun means enjoyable.", ru: "That sounds fun! — fun значит «весело, здорово».", uz: "That sounds fun! — fun “maroqli, zo‘r” degani." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-weekend-speak-e7", kind: "fill",
          instr: { en: "Write the missing question word.", ru: "Впишите пропущенное вопросительное слово.", uz: "Tushib qolgan so‘roq so‘zini yozing." },
          prompt: "___ was your weekend? — It was great, thanks!",
          answer: ["How"],
          tr: { ru: "Как прошли твои выходные? — Отлично, спасибо!", uz: "Dam olish kunlaring qanday o‘tdi? — Zo‘r, rahmat!" },
          hint: { en: "The answer describes the weekend: great.", ru: "Ответ описывает выходные: great.", uz: "Javob dam olish kunlarini tasvirlaydi: great." },
          why: { en: "How was your weekend? is the most common question on Monday morning.", ru: "How was your weekend? — самый частый вопрос в понедельник утром.", uz: "How was your weekend? — dushanba ertalab eng ko‘p beriladigan savol." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-weekend-speak-e8", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Did you do ___ special at the weekend?",
          answer: ["anything"],
          tr: { ru: "Ты делал что-нибудь особенное на выходных?", uz: "Dam olish kunlari biror maxsus ish qildingmi?" },
          hint: { en: "In questions we use any-: any…?", ru: "В вопросах используем any-: any…?", uz: "Savollarda any- ishlatamiz: any…?" },
          why: { en: "Did you do anything special? — anything in questions, something in positive sentences.", ru: "Did you do anything special? — в вопросах anything, в утвердительных предложениях something.", uz: "Did you do anything special? — savolda anything, bo‘lishli gapda something." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-weekend-speak-e9", kind: "order", instr: ORDER_Q,
          words: ["Who", "did", "you", "go", "with?"], extra: ["went"],
          tr: { ru: "С кем ты ходил?", uz: "Kim bilan bording?" },
          hint: { en: "Who + did + you + base verb + with?", ru: "Who + did + you + начальная форма + with?", uz: "Who + did + you + boshlang‘ich shakl + with?" },
          why: { en: "Who did you go with? — in English the preposition (with) often goes at the end of the question.", ru: "Who did you go with? — в английском предлог (with) часто стоит в конце вопроса, а в русском — в начале: «С кем…?»", uz: "Who did you go with? — ingliz tilida predlog (with) ko‘pincha savol oxirida turadi." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-weekend-speak-e10", kind: "order", instr: ORDER_Q,
          words: ["Where", "did", "you", "have", "lunch?"], extra: ["had"],
          tr: { ru: "Где ты обедал?", uz: "Qayerda tushlik qilding?" },
          hint: { en: "Where + did + you + base verb.", ru: "Where + did + you + начальная форма.", uz: "Where + did + you + boshlang‘ich shakl." },
          why: { en: "Where did you have lunch? — have, not had, after did.", ru: "Where did you have lunch? — после did have, а не had.", uz: "Where did you have lunch? — did dan keyin had emas, have." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-weekend-speak-e11", kind: "mc", instr: CHOOSE,
          prompt: "First, I had breakfast. ___, I went to the gym. Finally, I came home and slept.",
          options: ["Then", "First", "Finally"], answer: 0,
          wrong: {
            1: { en: "First is already used for the first action.", ru: "First уже использован для первого действия.", uz: "First birinchi harakat uchun allaqachon ishlatilgan." },
            2: { en: "Finally is for the last action, and it is already at the end.", ru: "Finally — для последнего действия, и оно уже стоит в конце.", uz: "Finally — oxirgi harakat uchun, u allaqachon oxirida turibdi." },
          },
          hint: { en: "This is the middle of the story.", ru: "Это середина рассказа.", uz: "Bu hikoyaning o‘rtasi." },
          why: { en: "First → Then → Finally: the middle action takes Then (or After that).", ru: "First → Then → Finally: для среднего действия — Then (или After that).", uz: "First → Then → Finally: o‘rtadagi harakat uchun — Then (yoki After that)." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-weekend-speak-e12", kind: "fix", instr: FIX,
          sentence: "After that, I go to the cinema with my brother.", at: 3, answer: ["went"],
          hint: { en: "This happened last weekend.", ru: "Это было на прошлых выходных.", uz: "Bu o‘tgan dam olish kunlari bo‘lgan." },
          why: { en: "The weekend is finished: After that, I went to the cinema with my brother.", ru: "Выходные прошли: After that, I went to the cinema with my brother.", uz: "Dam olish kunlari o‘tgan: After that, I went to the cinema with my brother." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-weekend-speak-e13", kind: "fix", instr: FIX,
          sentence: "On Sunday I visit my relatives in Chirchiq.", at: 3, answer: ["visited", "saw"],
          hint: { en: "Last Sunday is in the past.", ru: "Прошлое воскресенье — это прошлое.", uz: "O‘tgan yakshanba — o‘tgan vaqt." },
          why: { en: "visit → visited (with /ɪd/): On Sunday I visited my relatives in Chirchiq.", ru: "visit → visited (с /ɪd/): On Sunday I visited my relatives in Chirchiq.", uz: "visit → visited (/ɪd/ bilan): On Sunday I visited my relatives in Chirchiq." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-weekend-speak-e14", kind: "multi",
          instr: { en: "Choose all the friendly, correct reactions.", ru: "Выберите все дружелюбные и правильные реакции.", uz: "Barcha samimiy va to‘g‘ri munosabatlarni tanlang." },
          prompt: "Your friend says: “I climbed Big Chimgan on Saturday!” What can you say?",
          options: ["Really? That sounds amazing!", "Wow, well done!", "That sounds funny.", "Poor you!", "How long did it take?"], answer: [0, 1, 4],
          hint: { en: "It is good news. A question also shows interest.", ru: "Это хорошая новость. Вопрос тоже показывает интерес.", uz: "Bu yaxshi xabar. Savol ham qiziqish bildiradi." },
          why: { en: "Amazing! / Well done! are good reactions, and a follow-up question keeps the talk going. Funny = it makes you laugh; Poor you is for bad news.", ru: "Amazing! / Well done! — хорошие реакции, а уточняющий вопрос поддерживает разговор. Funny — смешной; Poor you — для плохих новостей.", uz: "Amazing! / Well done! — yaxshi munosabat, qo‘shimcha savol esa suhbatni davom ettiradi. Funny — kulgili; Poor you — yomon xabar uchun." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-weekend-speak-e15", kind: "listen", instr: LISTEN,
          say: "How was your weekend, Tom? — Not great, actually. I was ill, so I stayed in bed.",
          prompt: "What is the best reaction to Tom?",
          options: ["Oh no! I'm sorry to hear that.", "Lucky you!", "That sounds fun!"], answer: 0,
          wrong: {
            1: { en: "Lucky you is for good news.", ru: "Lucky you — для хороших новостей.", uz: "Lucky you — yaxshi xabar uchun." },
            2: { en: "Being ill is not fun!", ru: "Болеть — это совсем не весело!", uz: "Kasal bo‘lish umuman maroqli emas!" },
          },
          hint: { en: "Is Tom's news good or bad?", ru: "У Тома хорошая или плохая новость?", uz: "Tomning xabari yaxshimi yoki yomonmi?" },
          why: { en: "Tom was ill — bad news. React with Oh no! I'm sorry to hear that.", ru: "Том болел — плохая новость. Реагируем: Oh no! I'm sorry to hear that.", uz: "Tom kasal bo‘lgan — yomon xabar. Munosabat: Oh no! I'm sorry to hear that." },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-weekend-speak-e16", kind: "dict", instr: DICT,
          say: "Then we went for a walk in the park.",
          answer: ["Then we went for a walk in the park."],
          hint: { en: "go for a walk → went for a walk.", ru: "Пойти погулять: go for a walk → went for a walk.", uz: "Sayrga chiqmoq: go for a walk → went for a walk." },
          why: { en: "Then we went for a walk in the park. — Then starts the next event.", ru: "Then we went for a walk in the park. — Then вводит следующее событие.", uz: "Then we went for a walk in the park. — Then keyingi voqeani boshlaydi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat Madina's sentences. Copy the pauses after First, Then, After that and Finally.",
          ru: "Послушайте и повторите фразы Мадины. Повторяйте паузы после First, Then, After that и Finally.",
          uz: "Madinaning gaplarini tinglang va takrorlang. First, Then, After that va Finally dan keyingi to‘xtamlarni takrorlang.",
        },
        lines: [
          { voice: "f", text: "My weekend was busy, but really fun.", tr: { ru: "Мои выходные были насыщенными, но очень весёлыми.", uz: "Dam olish kunlarim band, lekin juda maroqli o‘tdi." } },
          { voice: "f", text: "First, I had a big breakfast with my family.", tr: { ru: "Сначала я плотно позавтракала с семьёй.", uz: "Avval oilam bilan to‘yib nonushta qildim." } },
          { voice: "f", text: "Then I helped my mum tidy up the flat.", tr: { ru: "Потом я помогла маме прибраться в квартире.", uz: "Keyin oyimga uyni yig‘ishtirishga yordam berdim." } },
          { voice: "f", text: "After that, I went for a walk with Olga.", tr: { ru: "После этого я пошла гулять с Ольгой.", uz: "Shundan keyin Olga bilan sayr qildim." } },
          { voice: "f", text: "Finally, I went to bed early. I was exhausted, but happy!", tr: { ru: "Наконец, я рано легла спать. Я была без сил, но счастлива!", uz: "Nihoyat, erta yotdim. Juda charchagan, lekin baxtli edim!" } },
        ],
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you are Sara. Read Sara's lines aloud and react to Aziz with feeling. Then do it again and talk about YOUR real weekend for one or two minutes.",
          ru: "Ролевая игра: вы — Сара. Прочитайте реплики Сары вслух и эмоционально реагируйте на слова Азиза. Затем повторите и расскажите о СВОИХ настоящих выходных в течение одной-двух минут.",
          uz: "Rolli o‘yin: siz — Sarasiz. Saraning gaplarini ovoz chiqarib o‘qing va Azizga hissiyot bilan munosabat bildiring. Keyin yana bir bor bajaring va O‘Z haqiqiy dam olish kunlaringiz haqida bir-ikki daqiqa gapiring.",
        },
        lines: [
          { who: "Aziz", voice: "m", text: "Hi, Sara! How was your weekend?", tr: { ru: "Привет, Сара! Как прошли выходные?", uz: "Salom, Sara! Dam olish kunlaring qanday o‘tdi?" } },
          { who: "Sara", voice: "f", text: "It was great, thanks! I went to Samarkand with my family.", tr: { ru: "Отлично, спасибо! Я ездила в Самарканд с семьёй.", uz: "Zo‘r, rahmat! Oilam bilan Samarqandga bordim." } },
          { who: "Aziz", voice: "m", text: "Really? That sounds amazing! What did you do there?", tr: { ru: "Правда? Звучит потрясающе! Что вы там делали?", uz: "Rostdanmi? Ajoyib-ku! U yerda nima qildingiz?" } },
          { who: "Sara", voice: "f", text: "First, we visited the Registan. Then we had lunch in a little café near Siab Bazaar.", tr: { ru: "Сначала мы посетили Регистан. Потом пообедали в маленьком кафе возле Сиабского базара.", uz: "Avval Registonni ziyorat qildik. Keyin Siyob bozori yonidagi kichkina kafeda tushlik qildik." } },
          { who: "Aziz", voice: "m", text: "Lucky you! Did you buy anything?", tr: { ru: "Везёт тебе! Купила что-нибудь?", uz: "Baxtingni qara! Biror narsa oldingmi?" } },
          { who: "Sara", voice: "f", text: "Yes, I did. I bought some bread and a beautiful scarf. And you? Did you do anything special?", tr: { ru: "Да. Я купила хлеб и красивый платок. А ты? Делал что-нибудь особенное?", uz: "Ha. Non va chiroyli ro‘mol sotib oldim. Sen-chi? Biror maxsus ish qildingmi?" } },
          { who: "Aziz", voice: "m", text: "Not really. I stayed at home and tidied up. It was boring!", tr: { ru: "Не особо. Сидел дома и прибирался. Было скучно!", uz: "Unchalik emas. Uyda qolib, yig‘ishtirdim. Zerikarli bo‘ldi!" } },
          { who: "Sara", voice: "f", text: "Oh well. Maybe next weekend we can all go for a picnic!", tr: { ru: "Ну ничего. Может, в следующие выходные мы все вместе устроим пикник!", uz: "Mayli. Balki keyingi dam olish kunlari hammamiz piknikka borarmiz!" } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Prepare your talk: write about your last weekend (50–80 words). Use First, Then, After that and Finally, at least six past verbs, and finish with how you felt. Then say it aloud without reading.",
          ru: "Подготовьте рассказ: напишите о своих прошедших выходных (50–80 слов). Используйте First, Then, After that и Finally, минимум шесть глаголов в прошедшем времени и закончите тем, что вы чувствовали. Затем расскажите это вслух, не читая.",
          uz: "Hikoyangizni tayyorlang: o‘tgan dam olish kunlaringiz haqida yozing (50–80 so‘z). First, Then, After that va Finally, kamida oltita o‘tgan zamon fe’lini ishlating va oxirida nimani his qilganingizni ayting. Keyin uni o‘qimasdan ovoz chiqarib aytib bering.",
        },
        tips: [
          { en: "One sentence about the whole weekend first: My weekend was quiet / busy / great.", ru: "Сначала одна фраза обо всех выходных: My weekend was quiet / busy / great.", uz: "Avval butun dam olish kunlari haqida bitta gap: My weekend was quiet / busy / great." },
          { en: "Add who and where: with my cousin, in the park.", ru: "Добавьте, с кем и где: with my cousin, in the park.", uz: "Kim bilan va qayerda ekanini qo‘shing: with my cousin, in the park." },
          { en: "Then make 4–5 key words and practise speaking from them.", ru: "Потом выпишите 4–5 ключевых слов и потренируйтесь говорить по ним.", uz: "Keyin 4–5 kalit so‘z yozib oling va ularga qarab gapirishni mashq qiling." },
        ],
        model: "My weekend was quiet, but nice. On Saturday I slept in until nine. First, I had breakfast with my parents. Then I helped my father in the garden. After that, I hung out with my friends at the shopping centre, and we watched a funny film. On Sunday my aunt came to visit us and brought a big cake. Finally, I did my homework and went to bed early. I felt relaxed and happy.",
        modelTr: {
          ru: "Мои выходные прошли спокойно, но приятно. В субботу я спал до девяти. Сначала я позавтракал с родителями. Потом помог папе в саду. После этого я проводил время с друзьями в торговом центре, и мы посмотрели смешной фильм. В воскресенье к нам приехала тётя и привезла большой торт. Наконец, я сделал уроки и рано лёг спать. Я чувствовал себя отдохнувшим и счастливым.",
          uz: "Dam olish kunlarim tinch, lekin yoqimli o‘tdi. Shanba kuni soat to‘qqizgacha uxladim. Avval ota-onam bilan nonushta qildim. Keyin dadamga bog‘da yordam berdim. Shundan keyin do‘stlarim bilan savdo markazida vaqt o‘tkazdim va kulgili film ko‘rdik. Yakshanba kuni xolam bizni yo‘qlab keldi va katta tort olib keldi. Nihoyat, uy vazifamni qildim va erta yotdim. O‘zimni yengil va baxtli his qildim.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-weekend-speak-q1", kind: "mc", instr: CHOOSE,
        prompt: "How was your weekend? — ___",
        options: ["It was great, thanks!", "It is great, thanks!", "Yes, I did."], answer: 0,
        hint: { en: "The weekend is finished. And this is not a yes/no question.", ru: "Выходные уже прошли. И это не общий вопрос.", uz: "Dam olish kunlari o‘tgan. Bu umumiy savol ham emas." },
        why: { en: "How was…? → It was great. Yes, I did answers a Did…? question.", ru: "How was…? → It was great. Yes, I did — ответ на вопрос Did…?", uz: "How was…? → It was great. Yes, I did — Did…? savoliga javob." },
      },
      {
        id: "a2-weekend-speak-q2", kind: "mc",
        instr: { en: "Choose the best reaction.", ru: "Выберите лучшую реакцию.", uz: "Eng mos munosabatni tanlang." },
        prompt: "“Our team won the football match on Sunday!”",
        options: ["Wow, well done! That's great!", "Oh no! Poor you.", "That sounds boring."], answer: 0,
        hint: { en: "Good news!", ru: "Хорошая новость!", uz: "Yaxshi xabar!" },
        why: { en: "A win is good news: Well done! That's great!", ru: "Победа — хорошая новость: Well done! That's great!", uz: "G‘alaba — yaxshi xabar: Well done! That's great!" },
      },
      {
        id: "a2-weekend-speak-q3", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "First, I cleaned my room. After ___, I went shopping.",
        answer: ["that"],
        tr: { ru: "Сначала я убрал комнату. После этого пошёл по магазинам.", uz: "Avval xonamni yig‘ishtirdim. Shundan keyin xarid qilgani bordim." },
        hint: { en: "After ___ = next.", ru: "After ___ = после этого.", uz: "After ___ = shundan keyin." },
        why: { en: "After that = next. After alone is not enough.", ru: "After that = после этого. Одного After недостаточно.", uz: "After that = shundan keyin. Yolg‘iz After yetarli emas." },
      },
      {
        id: "a2-weekend-speak-q4", kind: "fix", instr: FIX,
        sentence: "Did you went anywhere nice?", at: 2, answer: ["go"],
        hint: { en: "Did + base verb.", ru: "Did + начальная форма.", uz: "Did + boshlang‘ich shakl." },
        why: { en: "Did you go anywhere nice? — go, not went, after did.", ru: "Did you go anywhere nice? — после did go, а не went.", uz: "Did you go anywhere nice? — did dan keyin went emas, go." },
      },
      {
        id: "a2-weekend-speak-q5", kind: "order", instr: ORDER_Q,
        words: ["How", "was", "your", "weekend?"], extra: ["you"],
        tr: { ru: "Как прошли твои выходные?", uz: "Dam olish kunlaring qanday o‘tdi?" },
        hint: { en: "How + was + your + …? One word is extra.", ru: "How + was + your + …? Одно слово лишнее.", uz: "How + was + your + …? Bitta so‘z ortiqcha." },
        why: { en: "How was your weekend? — your (not you) before a noun.", ru: "How was your weekend? — перед существительным your (а не you).", uz: "How was your weekend? — ot oldidan your (you emas)." },
      },
    ],
  },
];
