/* English Academy · unit a2-u17 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a2-ed-endings", level: "a2", unit: "a2-u17", title: "-ed endings: /t/ /d/ /ɪd/",
    mins: 15, skills: ["pronunciation", "listening", "speaking"],
    goal: {
      en: "You will be able to pronounce the -ed ending of regular past verbs in three ways — /t/, /d/ and /ɪd/ — and add an extra syllable only when the verb ends in a t or d sound.",
      ru: "Вы научитесь произносить окончание -ed у правильных глаголов в прошедшем времени тремя способами — /t/, /d/ и /ɪd/ — и добавлять лишний слог только тогда, когда глагол заканчивается на звук t или d.",
      uz: "Siz to‘g‘ri fe’llarning o‘tgan zamondagi -ed qo‘shimchasini uch xil — /t/, /d/ va /ɪd/ — talaffuz qilishni va faqat fe’l t yoki d tovushi bilan tugaganda qo‘shimcha bo‘g‘in qo‘shishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "One spelling, three sounds", ru: "Одно написание — три звука", uz: "Bitta yozuv — uchta tovush" },
        body: {
          en: "Regular verbs always add -ed in writing: worked, played, wanted. But we say -ed in three different ways. The choice depends on the LAST SOUND of the verb. Most of the time -ed is just one consonant: /t/ or /d/. Only after a t or d sound do we get a new syllable /ɪd/.",
          ru: "На письме правильные глаголы всегда получают -ed: worked, played, wanted. Но произносится -ed тремя разными способами. Выбор зависит от ПОСЛЕДНЕГО ЗВУКА глагола. Чаще всего -ed — это всего один согласный: /t/ или /d/. Новый слог /ɪd/ появляется только после звуков t или d.",
          uz: "Yozuvda to‘g‘ri fe’llar doim -ed oladi: worked, played, wanted. Lekin -ed uch xil talaffuz qilinadi. Tanlov fe’lning OXIRGI TOVUSHIGA bog‘liq. Ko‘pincha -ed bor-yo‘g‘i bitta undosh: /t/ yoki /d/. Yangi /ɪd/ bo‘g‘ini faqat t yoki d tovushidan keyin paydo bo‘ladi.",
        },
        rules: [
          { en: "After /t/ or /d/ → /ɪd/, one extra syllable: wanted /ˈwɒntɪd/, needed /ˈniːdɪd/, visited, decided.", ru: "После /t/ или /d/ → /ɪd/, один дополнительный слог: wanted /ˈwɒntɪd/, needed /ˈniːdɪd/, visited, decided.", uz: "/t/ yoki /d/ dan keyin → /ɪd/, bitta qo‘shimcha bo‘g‘in: wanted /ˈwɒntɪd/, needed /ˈniːdɪd/, visited, decided." },
          { en: "After voiceless sounds /p k f s ʃ tʃ/ → /t/: stopped /stɒpt/, worked /wɜːkt/, laughed /lɑːft/, kissed, washed, watched.", ru: "После глухих звуков /p k f s ʃ tʃ/ → /t/: stopped /stɒpt/, worked /wɜːkt/, laughed /lɑːft/, kissed, washed, watched.", uz: "Jarangsiz tovushlar /p k f s ʃ tʃ/ dan keyin → /t/: stopped /stɒpt/, worked /wɜːkt/, laughed /lɑːft/, kissed, washed, watched." },
          { en: "After vowels and voiced sounds /b g v z m n l r dʒ/ → /d/: played /pleɪd/, lived /lɪvd/, cleaned /kliːnd/, called, opened.", ru: "После гласных и звонких звуков /b g v z m n l r dʒ/ → /d/: played /pleɪd/, lived /lɪvd/, cleaned /kliːnd/, called, opened.", uz: "Unlilar va jarangli tovushlar /b g v z m n l r dʒ/ dan keyin → /d/: played /pleɪd/, lived /lɪvd/, cleaned /kliːnd/, called, opened." },
        ],
        pattern: "t, d → /ɪd/ (+1 syllable) · p, k, f, s, sh, ch → /t/ · vowels and other voiced sounds → /d/",
      },
      {
        t: "explain",
        head: { en: "Listen to the sound, not the letter", ru: "Слушайте звук, а не букву", uz: "Harfga emas, tovushga quloq soling" },
        body: {
          en: "Check the last SOUND, not the last letter. like ends in the letter e, but the sound is /k/, so liked = /laɪkt/. fix ends in /ks/, so fixed = /fɪkst/. To feel the difference between voiced and voiceless sounds, put your hand on your throat: with /v/ or /z/ it shakes, with /f/ or /s/ it does not. A very common error for Russian and Uzbek speakers is to say every -ed as a full syllable: “work-ed”, “stop-ped”. That sounds strange and slow. worked has ONE syllable. Another error comes from your own language: Russian and Uzbek turn a final voiced consonant into a voiceless one (хлеб → “хлеп”, kitob → “kitop”). In English keep the /d/ in lived and played soft and voiced.",
          ru: "Проверяйте последний ЗВУК, а не последнюю букву. like заканчивается на букву e, но звук там /k/, поэтому liked = /laɪkt/. fix заканчивается на /ks/, поэтому fixed = /fɪkst/. Чтобы почувствовать разницу между звонкими и глухими звуками, положите руку на горло: на /v/ или /z/ оно дрожит, на /f/ или /s/ — нет. Очень частая ошибка русскоязычных — произносить каждое -ed как отдельный слог: «ворк-ед», «стоп-пед». Это звучит странно и медленно. В worked ОДИН слог. Ещё одна ошибка идёт из родного языка: в русском звонкий согласный в конце слова оглушается (хлеб → «хлеп»). В английском /d/ в lived и played остаётся звонким и мягким.",
          uz: "Oxirgi harfni emas, oxirgi TOVUSHNI tekshiring. like e harfi bilan tugaydi, lekin tovush /k/, shuning uchun liked = /laɪkt/. fix /ks/ bilan tugaydi, shuning uchun fixed = /fɪkst/. Jarangli va jarangsiz tovush farqini sezish uchun qo‘lingizni tomog‘ingizga qo‘ying: /v/ yoki /z/ da u titraydi, /f/ yoki /s/ da titramaydi. O‘zbek tilida so‘zlashuvchilarning juda keng tarqalgan xatosi — har bir -ed ni alohida bo‘g‘in qilib aytish: “vork-ed”, “stop-ped”. Bu g‘alati va sekin eshitiladi. worked da BITTA bo‘g‘in bor. Yana bir xato ona tilidan keladi: o‘zbek tilida so‘z oxiridagi jarangli undosh jarangsizlashadi (kitob → “kitop”). Ingliz tilida lived va played dagi /d/ ni jarangli va yumshoq saqlang.",
        },
        rules: [
          { en: "Count syllables: work → worked (1 → 1), want → wanted (1 → 2).", ru: "Считайте слоги: work → worked (1 → 1), want → wanted (1 → 2).", uz: "Bo‘g‘inlarni sanang: work → worked (1 → 1), want → wanted (1 → 2)." },
          { en: "The silent e does not count: liked /laɪkt/, hoped /həʊpt/, used /juːzd/.", ru: "Немая e не считается: liked /laɪkt/, hoped /həʊpt/, used /juːzd/.", uz: "O‘qilmaydigan e hisobga olinmaydi: liked /laɪkt/, hoped /həʊpt/, used /juːzd/." },
          { en: "The same rule works for -ed adjectives: tired /ˈtaɪəd/, bored /bɔːd/, interested /ˈɪntrəstɪd/.", ru: "То же правило работает для прилагательных на -ed: tired /ˈtaɪəd/, bored /bɔːd/, interested /ˈɪntrəstɪd/.", uz: "Xuddi shu qoida -ed bilan tugaydigan sifatlarga ham tegishli: tired /ˈtaɪəd/, bored /bɔːd/, interested /ˈɪntrəstɪd/." },
          { en: "Not for irregular verbs: went, saw, took have no -ed at all.", ru: "Не относится к неправильным глаголам: у went, saw, took вообще нет -ed.", uz: "Noto‘g‘ri fe’llarga tegishli emas: went, saw, took da umuman -ed yo‘q." },
        ],
      },
      {
        t: "examples",
        items: [
          {
            en: "I worked late yesterday.", tr: { ru: "Вчера я работал допоздна.", uz: "Kecha men kechgacha ishladim." }, hl: "worked",
            note: { en: "One syllable: /wɜːkt/, not “work-ed”.", ru: "Один слог: /wɜːkt/, а не «ворк-ед».", uz: "Bitta bo‘g‘in: /wɜːkt/, “vork-ed” emas." },
          },
          { en: "We played football after school.", tr: { ru: "Мы играли в футбол после школы.", uz: "Biz maktabdan keyin futbol o‘ynadik." }, hl: "played" },
          {
            en: "She wanted a cup of tea.", tr: { ru: "Она хотела чашку чая.", uz: "U bir piyola choy xohladi." }, hl: "wanted",
            note: { en: "want ends in /t/, so -ed is a new syllable: WAN-tid.", ru: "want заканчивается на /t/, поэтому -ed — новый слог: WAN-tid.", uz: "want /t/ bilan tugaydi, shuning uchun -ed yangi bo‘g‘in: WAN-tid." },
          },
          { en: "Timur washed the dishes after dinner.", tr: { ru: "Тимур помыл посуду после ужина.", uz: "Temur kechki ovqatdan keyin idishlarni yuvdi." }, hl: "washed" },
          {
            en: "They lived in Samarkand for ten years.", tr: { ru: "Они жили в Самарканде десять лет.", uz: "Ular o‘n yil Samarqandda yashashdi." }, hl: "lived",
            note: { en: "/lɪvd/ with a voiced /d/ — not “livt”.", ru: "/lɪvd/ со звонким /d/ — не «ливт».", uz: "/lɪvd/ jarangli /d/ bilan — “livt” emas." },
          },
          { en: "Madina needed help with her homework.", tr: { ru: "Мадине нужна была помощь с домашним заданием.", uz: "Madinaga uy vazifasida yordam kerak edi." }, hl: "needed" },
          { en: "He laughed at my joke.", tr: { ru: "Он посмеялся над моей шуткой.", uz: "U mening hazilimga kuldi." }, hl: "laughed" },
          { en: "The bank opened at nine o'clock.", tr: { ru: "Банк открылся в девять часов.", uz: "Bank soat to‘qqizda ochildi." }, hl: "opened" },
          { en: "We visited Bukhara last summer.", tr: { ru: "Прошлым летом мы съездили в Бухару.", uz: "O‘tgan yozda biz Buxoroga bordik." }, hl: "visited" },
          { en: "I liked the film, but Anna hated it.", tr: { ru: "Мне фильм понравился, а Анне — нет, он ей ужасно не понравился.", uz: "Menga film yoqdi, lekin Anna uni yomon ko‘rdi." }, hl: "liked" },
          { en: "Olga finished her work and relaxed.", tr: { ru: "Ольга закончила работу и отдохнула.", uz: "Olga ishini tugatib, dam oldi." }, hl: "finished" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "worked", ipa: "/wɜːkt/", pos: "verb (past)", def: { en: "past of work; ends in /t/, one syllable", ru: "прошедшее время от work; на конце /t/, один слог", uz: "work ning o‘tgan zamoni; oxiri /t/, bitta bo‘g‘in" }, tr: { ru: "работал", uz: "ishladi" }, ex: "My father worked in a bank.", exTr: { ru: "Мой отец работал в банке.", uz: "Otam bankda ishlagan." } },
          { w: "played", ipa: "/pleɪd/", pos: "verb (past)", def: { en: "past of play; ends in /d/ after a vowel", ru: "прошедшее время от play; на конце /d/ после гласного", uz: "play ning o‘tgan zamoni; unlidan keyin /d/" }, tr: { ru: "играл", uz: "o‘ynadi" }, ex: "The children played in the yard.", exTr: { ru: "Дети играли во дворе.", uz: "Bolalar hovlida o‘ynashdi." } },
          { w: "wanted", ipa: "/ˈwɒntɪd/", pos: "verb (past)", def: { en: "past of want; /ɪd/ after t, two syllables", ru: "прошедшее время от want; /ɪd/ после t, два слога", uz: "want ning o‘tgan zamoni; t dan keyin /ɪd/, ikki bo‘g‘in" }, tr: { ru: "хотел", uz: "xohladi" }, ex: "I wanted a new bike.", exTr: { ru: "Я хотел новый велосипед.", uz: "Men yangi velosiped xohlardim." } },
          { w: "needed", ipa: "/ˈniːdɪd/", pos: "verb (past)", def: { en: "past of need; /ɪd/ after d, two syllables", ru: "прошедшее время от need; /ɪd/ после d, два слога", uz: "need ning o‘tgan zamoni; d dan keyin /ɪd/, ikki bo‘g‘in" }, tr: { ru: "нуждался", uz: "kerak edi" }, ex: "We needed more time.", exTr: { ru: "Нам нужно было больше времени.", uz: "Bizga ko‘proq vaqt kerak edi." } },
          { w: "watched", ipa: "/wɒtʃt/", pos: "verb (past)", def: { en: "past of watch; ends in /t/ after /tʃ/", ru: "прошедшее время от watch; /t/ после /tʃ/", uz: "watch ning o‘tgan zamoni; /tʃ/ dan keyin /t/" }, tr: { ru: "смотрел", uz: "tomosha qildi" }, ex: "We watched the match on TV.", exTr: { ru: "Мы смотрели матч по телевизору.", uz: "Biz o‘yinni televizorda tomosha qildik." } },
          { w: "lived", ipa: "/lɪvd/", pos: "verb (past)", def: { en: "past of live; ends in a voiced /d/ after /v/", ru: "прошедшее время от live; звонкий /d/ после /v/", uz: "live ning o‘tgan zamoni; /v/ dan keyin jarangli /d/" }, tr: { ru: "жил", uz: "yashadi" }, ex: "My grandparents lived in a village.", exTr: { ru: "Мои бабушка и дедушка жили в деревне.", uz: "Buvim va bobom qishloqda yashashgan." } },
          { w: "stopped", ipa: "/stɒpt/", pos: "verb (past)", def: { en: "past of stop; ends in /t/ after /p/", ru: "прошедшее время от stop; /t/ после /p/", uz: "stop ning o‘tgan zamoni; /p/ dan keyin /t/" }, tr: { ru: "остановился", uz: "to‘xtadi" }, ex: "The bus stopped near the school.", exTr: { ru: "Автобус остановился возле школы.", uz: "Avtobus maktab yonida to‘xtadi." } },
          { w: "cleaned", ipa: "/kliːnd/", pos: "verb (past)", def: { en: "past of clean; ends in /d/ after /n/", ru: "прошедшее время от clean; /d/ после /n/", uz: "clean ning o‘tgan zamoni; /n/ dan keyin /d/" }, tr: { ru: "убрал", uz: "tozaladi" }, ex: "I cleaned my room on Sunday.", exTr: { ru: "В воскресенье я убрал свою комнату.", uz: "Yakshanba kuni xonamni tozaladim." } },
          { w: "decided", ipa: "/dɪˈsaɪdɪd/", pos: "verb (past)", def: { en: "past of decide; /ɪd/ after d, three syllables", ru: "прошедшее время от decide; /ɪd/ после d, три слога", uz: "decide ning o‘tgan zamoni; d dan keyin /ɪd/, uch bo‘g‘in" }, tr: { ru: "решил", uz: "qaror qildi" }, ex: "She decided to learn Spanish.", exTr: { ru: "Она решила выучить испанский.", uz: "U ispan tilini o‘rganishga qaror qildi." } },
          { w: "laughed", ipa: "/lɑːft/", pos: "verb (past)", def: { en: "past of laugh; gh sounds /f/, so -ed is /t/", ru: "прошедшее время от laugh; gh звучит как /f/, поэтому -ed — /t/", uz: "laugh ning o‘tgan zamoni; gh /f/ deb o‘qiladi, shuning uchun -ed — /t/" }, tr: { ru: "смеялся", uz: "kuldi" }, ex: "Everybody laughed at the story.", exTr: { ru: "Все смеялись над историей.", uz: "Hamma hikoyaga kuldi." } },
          { w: "finished", ipa: "/ˈfɪnɪʃt/", pos: "verb (past)", def: { en: "past of finish; ends in /t/ after /ʃ/, two syllables", ru: "прошедшее время от finish; /t/ после /ʃ/, два слога", uz: "finish ning o‘tgan zamoni; /ʃ/ dan keyin /t/, ikki bo‘g‘in" }, tr: { ru: "закончил", uz: "tugatdi" }, ex: "The lesson finished at three.", exTr: { ru: "Урок закончился в три.", uz: "Dars soat uchda tugadi." } },
          { w: "syllable", ipa: "/ˈsɪləbl/", pos: "noun", def: { en: "a part of a word with one vowel sound: wan-ted has two", ru: "слог: часть слова с одним гласным звуком; в wan-ted их два", uz: "bo‘g‘in: bitta unli tovushli so‘z qismi; wan-ted da ikkita" }, tr: { ru: "слог", uz: "bo‘g‘in" }, ex: "The word worked has one syllable.", exTr: { ru: "В слове worked один слог.", uz: "worked so‘zida bitta bo‘g‘in bor." } },
        ],
      },
      {
        t: "listen", title: "Aziz's Saturday",
        intro: {
          en: "Aziz talks about last Saturday. Listen for the -ed verbs: which ones have an extra syllable?",
          ru: "Азиз рассказывает о прошлой субботе. Слушайте глаголы на -ed: в каких из них есть дополнительный слог?",
          uz: "Aziz o‘tgan shanba haqida gapiradi. -ed li fe’llarga quloq soling: qaysilarida qo‘shimcha bo‘g‘in bor?",
        },
        lines: [
          { who: "Aziz", voice: "m", text: "Last Saturday I helped my dad in the garden.", tr: { ru: "В прошлую субботу я помогал папе в саду.", uz: "O‘tgan shanba men dadamga bog‘da yordam berdim." } },
          { who: "Aziz", voice: "m", text: "We planted three apple trees and watered the flowers.", tr: { ru: "Мы посадили три яблони и полили цветы.", uz: "Biz uchta olma daraxti ekdik va gullarni sug‘ordik." } },
          { who: "Aziz", voice: "m", text: "After lunch I called my friend Timur.", tr: { ru: "После обеда я позвонил другу Тимуру.", uz: "Tushlikdan keyin do‘stim Temurga qo‘ng‘iroq qildim." } },
          { who: "Aziz", voice: "m", text: "We walked to the park and played football until five.", tr: { ru: "Мы пошли пешком в парк и играли в футбол до пяти.", uz: "Biz parkka piyoda bordik va beshgacha futbol o‘ynadik." } },
          { who: "Aziz", voice: "m", text: "In the evening I watched a film, but I hated the ending.", tr: { ru: "Вечером я посмотрел фильм, но концовка мне ужасно не понравилась.", uz: "Kechqurun film ko‘rdim, lekin oxiri menga umuman yoqmadi." } },
          { who: "Aziz", voice: "m", text: "I was so tired. I needed a long sleep!", tr: { ru: "Я так устал. Мне нужно было долго поспать!", uz: "Juda charchadim. Uzoq uxlashim kerak edi!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I worked /ˈwɜːkɪd/ all day.", right: "I worked /wɜːkt/ all day.",
            why: { en: "work ends in /k/, so -ed is only /t/. No extra syllable: worked is one syllable.", ru: "work заканчивается на /k/, поэтому -ed — это только /t/. Лишнего слога нет: в worked один слог.", uz: "work /k/ bilan tugaydi, shuning uchun -ed faqat /t/. Qo‘shimcha bo‘g‘in yo‘q: worked bitta bo‘g‘in." },
          },
          {
            wrong: "She wanted /wɒntd/ a new phone.", right: "She wanted /ˈwɒntɪd/ a new phone.",
            why: { en: "After a t sound you need the extra syllable /ɪd/. /tt/ or /td/ is impossible to hear.", ru: "После звука t нужен дополнительный слог /ɪd/. /tt/ или /td/ невозможно расслышать.", uz: "t tovushidan keyin qo‘shimcha /ɪd/ bo‘g‘ini kerak. /tt/ yoki /td/ ni eshitib bo‘lmaydi." },
          },
          {
            wrong: "We lived /lɪvt/ in Tashkent.", right: "We lived /lɪvd/ in Tashkent.",
            why: { en: "Do not make the final /d/ voiceless as in your own language. After /v/ the ending is a voiced /d/.", ru: "Не оглушайте конечный /d/, как в русском. После /v/ окончание — звонкий /d/.", uz: "Oxirgi /d/ ni ona tilingizdagidek jarangsizlashtirmang. /v/ dan keyin qo‘shimcha — jarangli /d/." },
          },
          {
            wrong: "He liked /ˈlaɪkɪd/ the song.", right: "He liked /laɪkt/ the song.",
            why: { en: "The letter e in like is silent. The last sound is /k/, so -ed = /t/.", ru: "Буква e в like не читается. Последний звук — /k/, поэтому -ed = /t/.", uz: "like dagi e harfi o‘qilmaydi. Oxirgi tovush — /k/, shuning uchun -ed = /t/." },
          },
          {
            wrong: "Yesterday I ask my teacher.", right: "Yesterday I asked /ɑːskt/ my teacher.",
            why: { en: "Do not drop the ending because /skt/ is hard. The small /t/ is what makes the verb past.", ru: "Не выбрасывайте окончание, даже если /skt/ трудно произнести. Именно этот маленький /t/ показывает прошедшее время.", uz: "/skt/ ni aytish qiyin bo‘lsa ham, qo‘shimchani tashlab ketmang. Aynan shu kichik /t/ o‘tgan zamonni bildiradi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-ed-endings-e1", kind: "mc", instr: CHOOSE,
          prompt: "How many syllables does worked have?",
          options: ["one: /wɜːkt/", "two: /ˈwɜːkɪd/"], answer: 0,
          wrong: { 1: { en: "That is the typical mistake. work ends in /k/, so -ed is not a new syllable.", ru: "Это типичная ошибка. work заканчивается на /k/, поэтому -ed не образует новый слог.", uz: "Bu odatiy xato. work /k/ bilan tugaydi, shuning uchun -ed yangi bo‘g‘in hosil qilmaydi." } },
          hint: { en: "Does work end in t or d?", ru: "work заканчивается на t или d?", uz: "work t yoki d bilan tugaydimi?" },
          why: { en: "Only verbs ending in a t or d sound get the extra syllable /ɪd/. worked = /wɜːkt/, one syllable.", ru: "Дополнительный слог /ɪd/ получают только глаголы на звук t или d. worked = /wɜːkt/, один слог.", uz: "Qo‘shimcha /ɪd/ bo‘g‘inini faqat t yoki d tovushi bilan tugaydigan fe’llar oladi. worked = /wɜːkt/, bitta bo‘g‘in." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-endings-e2", kind: "multi",
          instr: { en: "Choose all the verbs with an extra syllable /ɪd/.", ru: "Выберите все глаголы с дополнительным слогом /ɪd/.", uz: "Qo‘shimcha /ɪd/ bo‘g‘ini bor barcha fe’llarni tanlang." },
          prompt: "Which past forms have an extra syllable /ɪd/?",
          options: ["wanted", "worked", "needed", "visited", "played", "liked"], answer: [0, 2, 3],
          hint: { en: "Look at the verb without -ed: does it end in t or d?", ru: "Посмотрите на глагол без -ed: он заканчивается на t или d?", uz: "Fe’lga -ed siz qarang: u t yoki d bilan tugaydimi?" },
          why: { en: "want, need and visit end in /t/ or /d/ → /ɪd/. work and like end in /k/ → /t/; play ends in a vowel → /d/.", ru: "want, need и visit заканчиваются на /t/ или /d/ → /ɪd/. work и like заканчиваются на /k/ → /t/; play — на гласный → /d/.", uz: "want, need va visit /t/ yoki /d/ bilan tugaydi → /ɪd/. work va like /k/ bilan tugaydi → /t/; play unli bilan tugaydi → /d/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-endings-e3", kind: "match",
          instr: { en: "Match each verb with its -ed sound and the reason.", ru: "Соедините каждый глагол с его звуком -ed и причиной.", uz: "Har bir fe’lni uning -ed tovushi va sababi bilan moslang." },
          pairs: [
            { en: "decided", m: { en: "/ɪd/ — the verb ends in a d sound", ru: "/ɪd/ — глагол заканчивается на звук d", uz: "/ɪd/ — fe’l d tovushi bilan tugaydi" } },
            { en: "kissed", m: { en: "/t/ — after the voiceless /s/", ru: "/t/ — после глухого /s/", uz: "/t/ — jarangsiz /s/ dan keyin" } },
            { en: "played", m: { en: "/d/ — after a vowel sound", ru: "/d/ — после гласного звука", uz: "/d/ — unli tovushdan keyin" } },
            { en: "called", m: { en: "/d/ — after the voiced /l/", ru: "/d/ — после звонкого /l/", uz: "/d/ — jarangli /l/ dan keyin" } },
            { en: "laughed", m: { en: "/t/ — gh sounds /f/", ru: "/t/ — gh звучит как /f/", uz: "/t/ — gh /f/ deb o‘qiladi" } },
          ],
          hint: { en: "Say each verb without -ed and listen to its last sound.", ru: "Произнесите каждый глагол без -ed и прислушайтесь к последнему звуку.", uz: "Har bir fe’lni -ed siz ayting va oxirgi tovushiga quloq soling." },
          why: { en: "t/d → /ɪd/; voiceless sounds (s, f…) → /t/; vowels and voiced sounds (l, n…) → /d/.", ru: "t/d → /ɪd/; глухие звуки (s, f…) → /t/; гласные и звонкие (l, n…) → /d/.", uz: "t/d → /ɪd/; jarangsiz tovushlar (s, f…) → /t/; unlilar va jarangli tovushlar (l, n…) → /d/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-endings-e4", kind: "mc", instr: CHOOSE,
          prompt: "liked ends with the sound…",
          options: ["/t/", "/d/", "/ɪd/"], answer: 0,
          wrong: {
            1: { en: "/k/ is voiceless, so the ending is voiceless too.", ru: "/k/ глухой, поэтому и окончание глухое.", uz: "/k/ jarangsiz, shuning uchun qo‘shimcha ham jarangsiz." },
            2: { en: "The e is silent — like does not end in a t or d sound.", ru: "e не читается — like не заканчивается на звук t или d.", uz: "e o‘qilmaydi — like t yoki d tovushi bilan tugamaydi." },
          },
          hint: { en: "like = /laɪk/. What is the last sound?", ru: "like = /laɪk/. Какой последний звук?", uz: "like = /laɪk/. Oxirgi tovush qaysi?" },
          why: { en: "like ends in the voiceless /k/, so liked = /laɪkt/.", ru: "like заканчивается на глухой /k/, поэтому liked = /laɪkt/.", uz: "like jarangsiz /k/ bilan tugaydi, shuning uchun liked = /laɪkt/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-endings-e5", kind: "fill",
          instr: { en: "Write the ending sound: t, d or id.", ru: "Напишите звук окончания: t, d или id.", uz: "Qo‘shimcha tovushini yozing: t, d yoki id." },
          prompt: "stopped ends with the sound /___/.",
          answer: ["t", "/t/"],
          hint: { en: "stop ends in /p/. Is /p/ voiced or voiceless?", ru: "stop заканчивается на /p/. /p/ звонкий или глухой?", uz: "stop /p/ bilan tugaydi. /p/ jaranglimi yoki jarangsiz?" },
          why: { en: "/p/ is voiceless → /t/: stopped = /stɒpt/, one syllable.", ru: "/p/ глухой → /t/: stopped = /stɒpt/, один слог.", uz: "/p/ jarangsiz → /t/: stopped = /stɒpt/, bitta bo‘g‘in." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-endings-e6", kind: "fill",
          instr: { en: "Write the ending sound: t, d or id.", ru: "Напишите звук окончания: t, d или id.", uz: "Qo‘shimcha tovushini yozing: t, d yoki id." },
          prompt: "cleaned ends with the sound /___/.",
          answer: ["d", "/d/"],
          hint: { en: "clean ends in /n/ — a voiced sound.", ru: "clean заканчивается на /n/ — звонкий звук.", uz: "clean /n/ bilan tugaydi — jarangli tovush." },
          why: { en: "After the voiced /n/ the ending is /d/: cleaned = /kliːnd/.", ru: "После звонкого /n/ окончание — /d/: cleaned = /kliːnd/.", uz: "Jarangli /n/ dan keyin qo‘shimcha — /d/: cleaned = /kliːnd/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-endings-e7", kind: "listen", instr: LISTEN,
          say: "We walked to the park.",
          prompt: "How does walked end?",
          options: ["/t/ — one syllable", "/ɪd/ — two syllables", "/d/ — one syllable"], answer: 0,
          wrong: { 1: { en: "walk ends in /k/, not t or d — no extra syllable.", ru: "walk заканчивается на /k/, а не на t или d — лишнего слога нет.", uz: "walk /k/ bilan tugaydi, t yoki d bilan emas — qo‘shimcha bo‘g‘in yo‘q." } },
          hint: { en: "The l in walk is silent: /wɔːk/.", ru: "l в walk не читается: /wɔːk/.", uz: "walk dagi l o‘qilmaydi: /wɔːk/." },
          why: { en: "walk ends in the voiceless /k/, so walked = /wɔːkt/, one syllable.", ru: "walk заканчивается на глухой /k/, поэтому walked = /wɔːkt/, один слог.", uz: "walk jarangsiz /k/ bilan tugaydi, shuning uchun walked = /wɔːkt/, bitta bo‘g‘in." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-endings-e8", kind: "listen",
          instr: { en: "Listen. Which sentence did you hear?", ru: "Послушайте. Какое предложение вы услышали?", uz: "Tinglang. Qaysi gapni eshitdingiz?" },
          say: "I wanted to go home.",
          prompt: "Which sentence did you hear?",
          options: ["I want to go home.", "I wanted to go home."], answer: 1,
          wrong: { 0: { en: "Listen again: there is an extra syllable — WAN-tid.", ru: "Послушайте ещё раз: там есть лишний слог — WAN-tid.", uz: "Yana tinglang: u yerda qo‘shimcha bo‘g‘in bor — WAN-tid." } },
          hint: { en: "Count the syllables in the verb.", ru: "Посчитайте слоги в глаголе.", uz: "Fe’ldagi bo‘g‘inlarni sanang." },
          why: { en: "With want, the extra syllable /ɪd/ is the only sign of the past. If you skip it, people hear the present.", ru: "У want лишний слог /ɪd/ — единственный признак прошедшего времени. Если его пропустить, вас поймут как настоящее время.", uz: "want da qo‘shimcha /ɪd/ bo‘g‘ini — o‘tgan zamonning yagona belgisi. Uni tashlab ketsangiz, sizni hozirgi zamon deb tushunishadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-endings-e9", kind: "listen", instr: LISTEN,
          say: "We planted three apple trees and watered the flowers.",
          prompt: "What did Aziz and his dad plant?",
          options: ["three apple trees", "some flowers", "three vegetables"], answer: 0,
          hint: { en: "planted — what comes after it?", ru: "planted — что идёт после этого слова?", uz: "planted — undan keyin nima keladi?" },
          why: { en: "They planted three apple trees; the flowers were only watered. planted = /ˈplɑːntɪd/, with /ɪd/ after t.", ru: "Они посадили три яблони, а цветы только полили. planted = /ˈplɑːntɪd/, с /ɪd/ после t.", uz: "Ular uchta olma daraxti ekishdi, gullarni esa faqat sug‘orishdi. planted = /ˈplɑːntɪd/, t dan keyin /ɪd/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-endings-e10", kind: "listen", instr: LISTEN,
          say: "In the evening I watched a film, but I hated the ending.",
          prompt: "Did Aziz like the end of the film?",
          options: ["No, he hated it.", "Yes, he loved it.", "He didn't watch it."], answer: 0,
          hint: { en: "Listen for hated — two syllables: HAY-tid.", ru: "Слушайте hated — два слога: HAY-tid.", uz: "hated ga quloq soling — ikki bo‘g‘in: HAY-tid." },
          why: { en: "He watched /wɒtʃt/ the film but hated /ˈheɪtɪd/ the ending.", ru: "Он посмотрел /wɒtʃt/ фильм, но концовка ему ужасно не понравилась — hated /ˈheɪtɪd/.", uz: "U filmni ko‘rdi /wɒtʃt/, lekin oxiri unga umuman yoqmadi — hated /ˈheɪtɪd/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-endings-e11", kind: "mc",
          instr: { en: "Find the odd one out.", ru: "Найдите лишнее.", uz: "Ortiqchasini toping." },
          prompt: "Which verb has a DIFFERENT -ed sound from the others?",
          options: ["stopped", "washed", "played", "kissed"], answer: 2,
          hint: { en: "Three of them end in /t/.", ru: "Три из них заканчиваются на /t/.", uz: "Ulardan uchtasi /t/ bilan tugaydi." },
          why: { en: "stopped, washed, kissed end in /t/ (after /p ʃ s/). played ends in /d/ after a vowel.", ru: "stopped, washed, kissed заканчиваются на /t/ (после /p ʃ s/). played — на /d/ после гласного.", uz: "stopped, washed, kissed /t/ bilan tugaydi (/p ʃ s/ dan keyin). played esa unlidan keyin /d/ bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-endings-e12", kind: "multi",
          instr: { en: "Choose all the verbs that end in /d/.", ru: "Выберите все глаголы, которые заканчиваются на /d/.", uz: "/d/ bilan tugaydigan barcha fe’llarni tanlang." },
          prompt: "Which past forms end in the sound /d/?",
          options: ["cleaned", "called", "jumped", "opened", "fixed"], answer: [0, 1, 3],
          hint: { en: "/d/ comes after vowels and voiced sounds like /n/ and /l/.", ru: "/d/ бывает после гласных и звонких звуков, например /n/ и /l/.", uz: "/d/ unlilar va /n/, /l/ kabi jarangli tovushlardan keyin keladi." },
          why: { en: "clean, call, open end in voiced /n/ or /l/ → /d/. jump (/p/) and fix (/s/) end in voiceless sounds → /t/.", ru: "clean, call, open заканчиваются на звонкие /n/ или /l/ → /d/. jump (/p/) и fix (/s/) — на глухие → /t/.", uz: "clean, call, open jarangli /n/ yoki /l/ bilan tugaydi → /d/. jump (/p/) va fix (/s/) jarangsiz bilan → /t/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-endings-e13", kind: "fix", instr: FIX,
          sentence: "Yesterday I ask my teacher about the test.", at: 2, answer: ["asked"],
          hint: { en: "Yesterday = past. Do not drop the small /t/.", ru: "Yesterday = прошлое. Не теряйте маленький /t/.", uz: "Yesterday = o‘tmish. Kichik /t/ ni yo‘qotmang." },
          why: { en: "asked /ɑːskt/: the final /t/ is hard to say, but it shows the past. Yesterday I asked my teacher about the test.", ru: "asked /ɑːskt/: конечный /t/ трудно произнести, но он показывает прошедшее время. Yesterday I asked my teacher about the test.", uz: "asked /ɑːskt/: oxirgi /t/ ni aytish qiyin, lekin u o‘tgan zamonni ko‘rsatadi. Yesterday I asked my teacher about the test." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-endings-e14", kind: "order", instr: ORDER_Q,
          words: ["When", "did", "the", "film", "start?"], extra: ["started"],
          tr: { ru: "Когда начался фильм?", uz: "Film qachon boshlandi?" },
          hint: { en: "After did, the verb has no -ed. One word is extra.", ru: "После did глагол без -ed. Одно слово лишнее.", uz: "did dan keyin fe’l -ed siz bo‘ladi. Bitta so‘z ortiqcha." },
          why: { en: "When did the film start? — did already shows the past, so start stays without -ed (and without /ɪd/).", ru: "When did the film start? — did уже показывает прошедшее время, поэтому start остаётся без -ed (и без /ɪd/).", uz: "When did the film start? — did o‘tgan zamonni allaqachon ko‘rsatadi, shuning uchun start -ed siz (va /ɪd/ siz) qoladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-endings-e15", kind: "dict", instr: DICT,
          say: "We visited our grandparents and played games.",
          answer: ["We visited our grandparents and played games.", "We visited our grandparents and played games"],
          hint: { en: "Two -ed verbs: one with /ɪd/, one with /d/.", ru: "Два глагола на -ed: один с /ɪd/, другой с /d/.", uz: "Ikkita -ed li fe’l: biri /ɪd/ bilan, biri /d/ bilan." },
          why: { en: "visited /ˈvɪzɪtɪd/ (after t → /ɪd/), played /pleɪd/ (after a vowel → /d/).", ru: "visited /ˈvɪzɪtɪd/ (после t → /ɪd/), played /pleɪd/ (после гласного → /d/).", uz: "visited /ˈvɪzɪtɪd/ (t dan keyin → /ɪd/), played /pleɪd/ (unlidan keyin → /d/)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-ed-endings-e16", kind: "dict", instr: DICT,
          say: "She decided to stay at home and watched a film.",
          answer: ["She decided to stay at home and watched a film.", "She decided to stay at home and watched a film"],
          hint: { en: "decided has three syllables; watched has one.", ru: "В decided три слога, в watched — один.", uz: "decided da uchta bo‘g‘in, watched da bitta." },
          why: { en: "decided /dɪˈsaɪdɪd/ — /ɪd/ after d; watched /wɒtʃt/ — /t/ after /tʃ/.", ru: "decided /dɪˈsaɪdɪd/ — /ɪd/ после d; watched /wɒtʃt/ — /t/ после /tʃ/.", uz: "decided /dɪˈsaɪdɪd/ — d dan keyin /ɪd/; watched /wɒtʃt/ — /tʃ/ dan keyin /t/." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Keep /t/ and /d/ short and add a syllable only in wanted, needed, visited and decided.",
          ru: "Послушайте и повторите. Произносите /t/ и /d/ коротко и добавляйте слог только в wanted, needed, visited и decided.",
          uz: "Tinglang va takrorlang. /t/ va /d/ ni qisqa ayting, bo‘g‘inni faqat wanted, needed, visited va decided da qo‘shing.",
        },
        lines: [
          { voice: "f", text: "I worked, I walked, I watched.", tr: { ru: "Я работал, я гулял, я смотрел.", uz: "Ishladim, sayr qildim, tomosha qildim." } },
          { voice: "m", text: "We played, we cleaned, we lived.", tr: { ru: "Мы играли, мы убирали, мы жили.", uz: "O‘ynadik, tozaladik, yashadik." } },
          { voice: "f2", text: "She wanted, she needed, she decided.", tr: { ru: "Она хотела, она нуждалась, она решила.", uz: "U xohladi, unga kerak bo‘ldi, u qaror qildi." } },
          { voice: "m2", text: "We visited Bukhara and stayed in a small hotel.", tr: { ru: "Мы съездили в Бухару и остановились в маленькой гостинице.", uz: "Biz Buxoroga bordik va kichik mehmonxonada qoldik." } },
          { voice: "f", text: "He finished work, cooked dinner and relaxed.", tr: { ru: "Он закончил работу, приготовил ужин и отдохнул.", uz: "U ishni tugatdi, kechki ovqat pishirdi va dam oldi." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write about last weekend (50–70 words). Use at least eight regular verbs with -ed. Then read your text aloud and write t, d or id above each ending.",
          ru: "Напишите о прошлых выходных (50–70 слов). Используйте не меньше восьми правильных глаголов на -ed. Потом прочитайте текст вслух и надпишите над каждым окончанием t, d или id.",
          uz: "O‘tgan dam olish kunlari haqida yozing (50–70 so‘z). Kamida sakkizta -ed li to‘g‘ri fe’l ishlating. Keyin matnni ovoz chiqarib o‘qing va har bir qo‘shimcha ustiga t, d yoki id deb yozing.",
        },
        tips: [
          { en: "Use verbs from all three groups: worked (t), played (d), visited (id).", ru: "Используйте глаголы всех трёх групп: worked (t), played (d), visited (id).", uz: "Uchala guruhdan fe’l ishlating: worked (t), played (d), visited (id)." },
          { en: "Say the verb without -ed first, then add the ending.", ru: "Сначала произнесите глагол без -ed, потом добавьте окончание.", uz: "Avval fe’lni -ed siz ayting, keyin qo‘shimchani qo‘shing." },
          { en: "Irregular verbs (went, saw) are fine, but they do not count.", ru: "Неправильные глаголы (went, saw) использовать можно, но они не считаются.", uz: "Noto‘g‘ri fe’llar (went, saw) ishlatish mumkin, lekin ular hisobga olinmaydi." },
        ],
        model: "On Saturday morning I cleaned my room and helped my mother in the kitchen. We cooked plov for the whole family. In the afternoon my cousin Timur visited us. We played chess and talked for hours. He wanted to watch a film, so we watched a comedy and laughed a lot. On Sunday I finished my homework and relaxed. I needed a quiet day!",
        modelTr: {
          ru: "В субботу утром я убрал свою комнату и помог маме на кухне. Мы приготовили плов для всей семьи. Днём к нам пришёл мой двоюродный брат Тимур. Мы играли в шахматы и разговаривали несколько часов. Он хотел посмотреть фильм, поэтому мы посмотрели комедию и много смеялись. В воскресенье я закончил домашнее задание и отдохнул. Мне был нужен спокойный день!",
          uz: "Shanba kuni ertalab xonamni tozaladim va oshxonada onamga yordam berdim. Butun oila uchun palov pishirdik. Tushdan keyin amakivachcham Temur bizga mehmonga keldi. Biz shaxmat o‘ynadik va soatlab suhbatlashdik. U film ko‘rmoqchi edi, shuning uchun komediya ko‘rdik va ko‘p kuldik. Yakshanba kuni uy vazifamni tugatdim va dam oldim. Menga tinch kun kerak edi!",
        },
      },
    ],
    quiz: [
      {
        id: "a2-ed-endings-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which word has THREE syllables?",
        options: ["decided", "finished", "watched"], answer: 0,
        hint: { en: "Which verb ends in a d sound before -ed?", ru: "Какой глагол перед -ed заканчивается на звук d?", uz: "Qaysi fe’l -ed dan oldin d tovushi bilan tugaydi?" },
        why: { en: "de-ci-ded: decide ends in /d/, so -ed adds a syllable. fi-nished has two, watched has one.", ru: "de-ci-ded: decide заканчивается на /d/, поэтому -ed добавляет слог. В fi-nished два слога, в watched — один.", uz: "de-ci-ded: decide /d/ bilan tugaydi, shuning uchun -ed bo‘g‘in qo‘shadi. fi-nished da ikkita, watched da bitta bo‘g‘in." },
      },
      {
        id: "a2-ed-endings-q2", kind: "listen", instr: LISTEN,
        say: "The lesson started at eight.",
        prompt: "How does started end?",
        options: ["/ɪd/ — an extra syllable", "/t/ — no extra syllable", "/d/ — no extra syllable"], answer: 0,
        hint: { en: "start ends in /t/.", ru: "start заканчивается на /t/.", uz: "start /t/ bilan tugaydi." },
        why: { en: "After /t/ we need /ɪd/: started = /ˈstɑːtɪd/, two syllables.", ru: "После /t/ нужен /ɪd/: started = /ˈstɑːtɪd/, два слога.", uz: "/t/ dan keyin /ɪd/ kerak: started = /ˈstɑːtɪd/, ikki bo‘g‘in." },
      },
      {
        id: "a2-ed-endings-q3", kind: "fill",
        instr: { en: "Write the ending sound: t, d or id.", ru: "Напишите звук окончания: t, d или id.", uz: "Qo‘shimcha tovushini yozing: t, d yoki id." },
        prompt: "hoped ends with the sound /___/.",
        answer: ["t", "/t/"],
        hint: { en: "The e is silent: hope = /həʊp/.", ru: "e не читается: hope = /həʊp/.", uz: "e o‘qilmaydi: hope = /həʊp/." },
        why: { en: "hope ends in the voiceless /p/ → hoped = /həʊpt/.", ru: "hope заканчивается на глухой /p/ → hoped = /həʊpt/.", uz: "hope jarangsiz /p/ bilan tugaydi → hoped = /həʊpt/." },
      },
      {
        id: "a2-ed-endings-q4", kind: "fix", instr: FIX,
        sentence: "Last night we watch a funny film.", at: 3, answer: ["watched"],
        hint: { en: "Last night = past.", ru: "Last night = прошлое.", uz: "Last night = o‘tmish." },
        why: { en: "Last night we watched /wɒtʃt/ a funny film. Say the short /t/ at the end.", ru: "Last night we watched /wɒtʃt/ a funny film. Произнесите короткий /t/ в конце.", uz: "Last night we watched /wɒtʃt/ a funny film. Oxiridagi qisqa /t/ ni ayting." },
      },
      {
        id: "a2-ed-endings-q5", kind: "multi",
        instr: { en: "Choose all the verbs that end in /t/.", ru: "Выберите все глаголы, которые заканчиваются на /t/.", uz: "/t/ bilan tugaydigan barcha fe’llarni tanlang." },
        prompt: "Which past forms end in /t/?",
        options: ["washed", "cooked", "rained", "helped", "ended"], answer: [0, 1, 3],
        hint: { en: "/t/ after voiceless sounds: /ʃ/, /k/, /p/.", ru: "/t/ — после глухих звуков: /ʃ/, /k/, /p/.", uz: "/t/ — jarangsiz tovushlardan keyin: /ʃ/, /k/, /p/." },
        why: { en: "washed /wɒʃt/, cooked /kʊkt/, helped /helpt/. rained = /d/ after /n/; ended = /ɪd/ after /d/.", ru: "washed /wɒʃt/, cooked /kʊkt/, helped /helpt/. rained — /d/ после /n/; ended — /ɪd/ после /d/.", uz: "washed /wɒʃt/, cooked /kʊkt/, helped /helpt/. rained — /n/ dan keyin /d/; ended — /d/ dan keyin /ɪd/." },
      },
    ],
  },
  {
    id: "a2-weak", level: "a2", unit: "a2-u17", title: "Weak forms and contractions",
    mins: 15, skills: ["pronunciation", "listening", "speaking"],
    goal: {
      en: "You will be able to hear and say the weak forms of small words (to, of, for, and, a, was, were, can), know when they become strong, and use natural contractions like I'm and they're.",
      ru: "Вы научитесь слышать и произносить слабые формы служебных слов (to, of, for, and, a, was, were, can), узнаете, когда они становятся сильными, и будете естественно использовать сокращения вроде I'm и they're.",
      uz: "Siz kichik yordamchi so‘zlarning (to, of, for, and, a, was, were, can) kuchsiz shakllarini eshitish va aytishni, ular qachon kuchli bo‘lishini bilib olasiz hamda I'm va they're kabi qisqartmalarni tabiiy ishlatasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Small words are weak", ru: "Маленькие слова — слабые", uz: "Kichik so‘zlar — kuchsiz" },
        body: {
          en: "In an English sentence the important words (nouns, main verbs, adjectives) are stressed and clear. The small grammar words between them are said quickly and quietly. Their vowel usually becomes the short sound /ə/ (schwa). This is called a weak form. That is why English sounds like “da-DA-da-DA”, not “DA-DA-DA-DA”. If you say every small word fully, your English sounds slow and robotic — and you will not understand native speakers who use weak forms all the time.",
          ru: "В английском предложении важные слова (существительные, смысловые глаголы, прилагательные) ударные и чёткие. Маленькие служебные слова между ними произносятся быстро и тихо. Их гласный обычно превращается в короткий звук /ə/ (шва). Это называется слабой формой. Поэтому английская речь звучит как «да-ДА-да-ДА», а не «ДА-ДА-ДА-ДА». Если произносить каждое служебное слово полностью, ваш английский звучит медленно и «по-роботски» — и вы не будете понимать носителей, которые постоянно используют слабые формы.",
          uz: "Ingliz gapida muhim so‘zlar (otlar, asosiy fe’llar, sifatlar) urg‘uli va aniq aytiladi. Ular orasidagi kichik grammatik so‘zlar tez va past ovozda aytiladi. Ulardagi unli odatda qisqa /ə/ (shva) tovushiga aylanadi. Bu kuchsiz shakl deyiladi. Shuning uchun inglizcha nutq “da-DA-da-DA” kabi eshitiladi, “DA-DA-DA-DA” kabi emas. Har bir kichik so‘zni to‘liq aytsangiz, ingliz tilingiz sekin va “robotday” eshitiladi — va kuchsiz shakllarni doim ishlatadigan ingliz tilida so‘zlashuvchilarni tushunmaysiz.",
        },
        rules: [
          { en: "to /tə/ · of /əv/ · for /fə/ · and /ən/ · a /ə/", ru: "to /tə/ · of /əv/ · for /fə/ · and /ən/ · a /ə/", uz: "to /tə/ · of /əv/ · for /fə/ · and /ən/ · a /ə/" },
          { en: "was /wəz/ · were /wə/ · can /kən/ · from /frəm/", ru: "was /wəz/ · were /wə/ · can /kən/ · from /frəm/", uz: "was /wəz/ · were /wə/ · can /kən/ · from /frəm/" },
          { en: "Stress the content words: I WANT to GO to the SHOP.", ru: "Ударяйте знаменательные слова: I WANT to GO to the SHOP.", uz: "Mazmunli so‘zlarga urg‘u bering: I WANT to GO to the SHOP." },
        ],
        pattern: "a CUP of TEA = /ə ˈkʌp əv ˈtiː/",
      },
      {
        t: "explain",
        head: { en: "When the strong form comes back", ru: "Когда возвращается сильная форма", uz: "Kuchli shakl qachon qaytadi" },
        body: {
          en: "Do not use the weak form everywhere. The small word is strong (full vowel) in three cases: at the end of a sentence, when you stress it to show contrast, and when it is said alone. Negative forms are always strong: can't /kɑːnt/ is long and clear. In fact, the vowel is how we hear the difference: I can swim /kən/ — short and weak; I can't swim /kɑːnt/ — long and strong.",
          ru: "Не используйте слабую форму везде. Служебное слово становится сильным (с полным гласным) в трёх случаях: в конце предложения, когда на нём логическое ударение (противопоставление) и когда его произносят отдельно. Отрицательные формы всегда сильные: can't /kɑːnt/ — долгий и чёткий. Именно по гласному мы различаем: I can swim /kən/ — коротко и слабо; I can't swim /kɑːnt/ — долго и сильно.",
          uz: "Kuchsiz shaklni hamma joyda ishlatmang. Kichik so‘z uch holatda kuchli (to‘liq unli bilan) aytiladi: gap oxirida, qarama-qarshilikni ko‘rsatish uchun urg‘u berilganda va yolg‘iz aytilganda. Inkor shakllar doim kuchli: can't /kɑːnt/ — cho‘ziq va aniq. Aslida farqni aynan unli orqali eshitamiz: I can swim /kən/ — qisqa va kuchsiz; I can't swim /kɑːnt/ — cho‘ziq va kuchli.",
        },
        rules: [
          { en: "At the end: Where are you from? /frɒm/ · Who is it for? /fɔː/ · Yes, I can. /kæn/ · Yes, it was. /wɒz/", ru: "В конце: Where are you from? /frɒm/ · Who is it for? /fɔː/ · Yes, I can. /kæn/ · Yes, it was. /wɒz/", uz: "Oxirida: Where are you from? /frɒm/ · Who is it for? /fɔː/ · Yes, I can. /kæn/ · Yes, it was. /wɒz/" },
          { en: "For contrast: It's not FROM Anna, it's FOR Anna.", ru: "Для противопоставления: It's not FROM Anna, it's FOR Anna.", uz: "Qarama-qarshilik uchun: It's not FROM Anna, it's FOR Anna." },
          { en: "Negatives are strong: can't /kɑːnt/, wasn't /ˈwɒznt/, weren't /wɜːnt/.", ru: "Отрицания сильные: can't /kɑːnt/, wasn't /ˈwɒznt/, weren't /wɜːnt/.", uz: "Inkor shakllar kuchli: can't /kɑːnt/, wasn't /ˈwɒznt/, weren't /wɜːnt/." },
        ],
        pattern: "I can SWIM /kən/ ↔ I CAN'T swim /kɑːnt/",
      },
      {
        t: "explain",
        head: { en: "Contractions", ru: "Сокращения", uz: "Qisqartmalar" },
        body: {
          en: "Contractions are the written form of weak speech: I am → I'm, she is → she's, they are → they're, I will → I'll, do not → don't. In everyday speech and friendly messages we almost always use them. But there is one important rule: do NOT contract at the end of a short answer. Say “Yes, I am.” and “Yes, she is.”, never “Yes, I'm.” or “Yes, she's.” — the last word must be strong.",
          ru: "Сокращения — это письменная форма слабой речи: I am → I'm, she is → she's, they are → they're, I will → I'll, do not → don't. В повседневной речи и дружеских сообщениях мы почти всегда их используем. Но есть важное правило: НЕ сокращайте в конце краткого ответа. Говорите «Yes, I am.» и «Yes, she is.», но никогда «Yes, I'm.» или «Yes, she's.» — последнее слово должно быть сильным.",
          uz: "Qisqartmalar — kuchsiz nutqning yozma shakli: I am → I'm, she is → she's, they are → they're, I will → I'll, do not → don't. Kundalik nutqda va do‘stona xabarlarda ularni deyarli doim ishlatamiz. Lekin bitta muhim qoida bor: qisqa javob oxirida qisqartirMANG. “Yes, I am.” va “Yes, she is.” deng, hech qachon “Yes, I'm.” yoki “Yes, she's.” demang — oxirgi so‘z kuchli bo‘lishi kerak.",
        },
        rules: [
          { en: "I'm /aɪm/ · you're /jɔː/ · he's /hiːz/ · we're /wɪə/ · they're /ðeə/ · it's /ɪts/", ru: "I'm /aɪm/ · you're /jɔː/ · he's /hiːz/ · we're /wɪə/ · they're /ðeə/ · it's /ɪts/", uz: "I'm /aɪm/ · you're /jɔː/ · he's /hiːz/ · we're /wɪə/ · they're /ðeə/ · it's /ɪts/" },
          { en: "Short answers: Yes, I am. / Yes, they are. — no contraction at the end.", ru: "Краткие ответы: Yes, I am. / Yes, they are. — без сокращения в конце.", uz: "Qisqa javoblar: Yes, I am. / Yes, they are. — oxirida qisqartma yo‘q." },
          { en: "Negative short answers can contract: No, I'm not. / No, they aren't.", ru: "Отрицательные краткие ответы можно сокращать: No, I'm not. / No, they aren't.", uz: "Inkor qisqa javoblarni qisqartirish mumkin: No, I'm not. / No, they aren't." },
        ],
      },
      {
        t: "examples",
        items: [
          {
            en: "I want to go home.", tr: { ru: "Я хочу пойти домой.", uz: "Men uyga ketmoqchiman." }, hl: "to",
            note: { en: "to = /tə/, very short.", ru: "to = /tə/, очень коротко.", uz: "to = /tə/, juda qisqa." },
          },
          { en: "Can I have a cup of tea?", tr: { ru: "Можно мне чашку чая?", uz: "Menga bir piyola choy bera olasizmi?" }, hl: "a cup of tea" },
          { en: "This present is for you.", tr: { ru: "Этот подарок для тебя.", uz: "Bu sovg‘a senga." }, hl: "for" },
          { en: "Plov is made with rice and meat.", tr: { ru: "Плов готовят из риса и мяса.", uz: "Palov guruch va go‘shtdan tayyorlanadi." }, hl: "and" },
          { en: "She was at home yesterday.", tr: { ru: "Вчера она была дома.", uz: "Kecha u uyda edi." }, hl: "was" },
          { en: "They were tired after the trip.", tr: { ru: "После поездки они устали.", uz: "Sayohatdan keyin ular charchagan edi." }, hl: "were" },
          { en: "I can speak three languages.", tr: { ru: "Я говорю на трёх языках.", uz: "Men uchta tilda gapira olaman." }, hl: "can" },
          {
            en: "I can't speak Chinese.", tr: { ru: "Я не говорю по-китайски.", uz: "Men xitoycha gapira olmayman." }, hl: "can't",
            note: { en: "can't is always strong: /kɑːnt/.", ru: "can't всегда сильное: /kɑːnt/.", uz: "can't doim kuchli: /kɑːnt/." },
          },
          {
            en: "Can you swim? — Yes, I can.", tr: { ru: "Ты умеешь плавать? — Да, умею.", uz: "Suza olasanmi? — Ha, olaman." }, hl: "Yes, I can.",
            note: { en: "At the end can is strong: /kæn/.", ru: "В конце can сильное: /kæn/.", uz: "Oxirida can kuchli: /kæn/." },
          },
          { en: "Who is this letter for?", tr: { ru: "Для кого это письмо?", uz: "Bu xat kim uchun?" }, hl: "for?" },
          { en: "I'm from Tashkent, and she's from Moscow.", tr: { ru: "Я из Ташкента, а она из Москвы.", uz: "Men Toshkentdanman, u esa Moskvadan." }, hl: "I'm" },
          { en: "Were you at school? — Yes, we were.", tr: { ru: "Вы были в школе? — Да, были.", uz: "Maktabda edinglarmi? — Ha, edik." }, hl: "Yes, we were." },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "to", ipa: "/tə/", pos: "preposition", def: { en: "weak /tə/ before a consonant; strong /tuː/ at the end", ru: "слабая форма /tə/ перед согласным; сильная /tuː/ в конце", uz: "undosh oldidan kuchsiz /tə/; oxirida kuchli /tuː/" }, tr: { ru: "к, в; частица инфинитива", uz: "-ga; infinitiv yuklamasi" }, ex: "I need to go to the bank.", exTr: { ru: "Мне нужно сходить в банк.", uz: "Bankka borishim kerak." } },
          { w: "of", ipa: "/əv/", pos: "preposition", def: { en: "weak /əv/; it ends in /v/, not /f/", ru: "слабая форма /əv/; на конце /v/, а не /f/", uz: "kuchsiz /əv/; oxirida /f/ emas, /v/" }, tr: { ru: "из, (родительный падеж)", uz: "-ning, -dan" }, ex: "a bottle of water", exTr: { ru: "бутылка воды", uz: "bir shisha suv" } },
          { w: "for", ipa: "/fə/", pos: "preposition", def: { en: "weak /fə/; strong /fɔː/ at the end of a question", ru: "слабая /fə/; сильная /fɔː/ в конце вопроса", uz: "kuchsiz /fə/; savol oxirida kuchli /fɔː/" }, tr: { ru: "для", uz: "uchun" }, ex: "Thanks for your help.", exTr: { ru: "Спасибо за помощь.", uz: "Yordamingiz uchun rahmat." } },
          { w: "and", ipa: "/ən/", pos: "conjunction", def: { en: "weak /ən/ or even /n/: fish 'n' chips", ru: "слабая /ən/ или даже /n/: fish 'n' chips", uz: "kuchsiz /ən/ yoki hatto /n/: fish 'n' chips" }, tr: { ru: "и", uz: "va" }, ex: "bread and butter", exTr: { ru: "хлеб с маслом", uz: "non va sariyog‘" } },
          { w: "a", ipa: "/ə/", pos: "article", def: { en: "almost always /ə/, not /eɪ/", ru: "почти всегда /ə/, а не /eɪ/", uz: "deyarli doim /ə/, /eɪ/ emas" }, tr: { ru: "неопределённый артикль", uz: "noaniq artikl" }, ex: "I've got a sister.", exTr: { ru: "У меня есть сестра.", uz: "Mening singlim bor." } },
          { w: "was", ipa: "/wəz/", pos: "verb", def: { en: "weak /wəz/; strong /wɒz/ at the end or in wasn't", ru: "слабая /wəz/; сильная /wɒz/ в конце или в wasn't", uz: "kuchsiz /wəz/; oxirida yoki wasn't da kuchli /wɒz/" }, tr: { ru: "был, была", uz: "edi" }, ex: "It was a long day.", exTr: { ru: "Это был длинный день.", uz: "Bu uzoq kun edi." } },
          { w: "were", ipa: "/wə/", pos: "verb", def: { en: "weak /wə/; strong /wɜː/ at the end", ru: "слабая /wə/; сильная /wɜː/ в конце", uz: "kuchsiz /wə/; oxirida kuchli /wɜː/" }, tr: { ru: "были", uz: "edi(lar)" }, ex: "We were in Samarkand last week.", exTr: { ru: "На прошлой неделе мы были в Самарканде.", uz: "O‘tgan hafta biz Samarqandda edik." } },
          { w: "can", ipa: "/kən/", pos: "modal verb", def: { en: "weak /kən/; strong /kæn/ at the end", ru: "слабая /kən/; сильная /kæn/ в конце", uz: "kuchsiz /kən/; oxirida kuchli /kæn/" }, tr: { ru: "мочь, уметь", uz: "qila olmoq" }, ex: "She can drive.", exTr: { ru: "Она умеет водить машину.", uz: "U mashina hayday oladi." } },
          { w: "can't", ipa: "/kɑːnt/", pos: "modal verb", def: { en: "can not; always strong and long", ru: "не могу/не умею; всегда сильное и долгое", uz: "qila olmaslik; doim kuchli va cho‘ziq" }, tr: { ru: "не может", uz: "qila olmaydi" }, ex: "I can't find my keys.", exTr: { ru: "Я не могу найти ключи.", uz: "Kalitlarimni topa olmayapman." } },
          { w: "from", ipa: "/frəm/", pos: "preposition", def: { en: "weak /frəm/; strong /frɒm/ at the end", ru: "слабая /frəm/; сильная /frɒm/ в конце", uz: "kuchsiz /frəm/; oxirida kuchli /frɒm/" }, tr: { ru: "из, от", uz: "-dan" }, ex: "Where are you from?", exTr: { ru: "Откуда вы?", uz: "Qayerdansiz?" } },
          { w: "weak form", ipa: "/ˈwiːk fɔːm/", pos: "noun", def: { en: "the short, quiet way to say a small word, often with /ə/", ru: "слабая форма: короткое, тихое произношение служебного слова, часто с /ə/", uz: "kuchsiz shakl: kichik so‘zni qisqa, past aytish, ko‘pincha /ə/ bilan" }, tr: { ru: "слабая форма", uz: "kuchsiz shakl" }, ex: "to has a weak form: /tə/.", exTr: { ru: "У to есть слабая форма: /tə/.", uz: "to ning kuchsiz shakli bor: /tə/." } },
          { w: "contraction", ipa: "/kənˈtrækʃn/", pos: "noun", def: { en: "a short form with an apostrophe: I'm, don't", ru: "сокращённая форма с апострофом: I'm, don't", uz: "apostrofli qisqa shakl: I'm, don't" }, tr: { ru: "сокращение", uz: "qisqartma" }, ex: "We're is a contraction of we are.", exTr: { ru: "We're — сокращение от we are.", uz: "We're — we are ning qisqartmasi." } },
          { w: "stress", ipa: "/stres/", pos: "noun", def: { en: "saying a word or syllable louder and longer", ru: "ударение: произнесение слова или слога громче и дольше", uz: "urg‘u: so‘z yoki bo‘g‘inni balandroq va cho‘zibroq aytish" }, tr: { ru: "ударение", uz: "urg‘u" }, ex: "Put the stress on the important words.", exTr: { ru: "Ставьте ударение на важные слова.", uz: "Muhim so‘zlarga urg‘u bering." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Tom", voice: "m", text: "Hi, Madina! What can I get for you?", tr: { ru: "Привет, Мадина! Что тебе принести?", uz: "Salom, Madina! Senga nima olib kelay?" } },
          { who: "Madina", voice: "f", text: "A cup of tea and a piece of cake, please.", tr: { ru: "Чашку чая и кусок торта, пожалуйста.", uz: "Bir piyola choy va bir bo‘lak tort, iltimos." } },
          { who: "Tom", voice: "m", text: "Was the cake good last time?", tr: { ru: "Торт в прошлый раз был вкусный?", uz: "O‘tgan safar tort mazali edimi?" } },
          { who: "Madina", voice: "f", text: "Yes, it was! It was the best in town.", tr: { ru: "Да! Лучший в городе.", uz: "Ha, shunday! Shahardagi eng zo‘ri edi." } },
          { who: "Tom", voice: "m", text: "Where were you yesterday? We were all at Olga's party.", tr: { ru: "Где ты была вчера? Мы все были на вечеринке у Ольги.", uz: "Kecha qayerda eding? Hammamiz Olganing bazmida edik." } },
          { who: "Madina", voice: "f", text: "I had to stay at home. I was so tired.", tr: { ru: "Мне пришлось остаться дома. Я очень устала.", uz: "Uyda qolishimga to‘g‘ri keldi. Juda charchagan edim." } },
          { who: "Tom", voice: "m", text: "Can you come next time?", tr: { ru: "А в следующий раз сможешь прийти?", uz: "Keyingi safar kela olasanmi?" } },
          { who: "Madina", voice: "f", text: "Yes, I can. I'm free on Saturdays.", tr: { ru: "Да, смогу. По субботам я свободна.", uz: "Ha, kela olaman. Shanba kunlari bo‘shman." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I can /kæn/ swim. (every can strong)", right: "I can /kən/ swim.",
            why: { en: "In a positive sentence can is weak. A strong /kæn/ in the middle can sound like can't to the listener.", ru: "В утвердительном предложении can слабое. Сильное /kæn/ в середине фразы слушатель может принять за can't.", uz: "Bo‘lishli gapda can kuchsiz. Gap o‘rtasidagi kuchli /kæn/ ni tinglovchi can't deb o‘ylashi mumkin." },
          },
          {
            wrong: "Are you ready? — Yes, I'm.", right: "Are you ready? — Yes, I am.",
            why: { en: "No contractions at the end of a short answer: the last word must be strong.", ru: "В конце краткого ответа сокращение невозможно: последнее слово должно быть сильным.", uz: "Qisqa javob oxirida qisqartma bo‘lmaydi: oxirgi so‘z kuchli bo‘lishi kerak." },
          },
          {
            wrong: "a cup /ɒf/ tea", right: "a cup of /əv/ tea",
            why: { en: "of ends in /v/, not /f/ (off is a different word). In speech it is a short /əv/.", ru: "of заканчивается на /v/, а не на /f/ (off — другое слово). В речи это короткое /əv/.", uz: "of /f/ bilan emas, /v/ bilan tugaydi (off — boshqa so‘z). Nutqda bu qisqa /əv/." },
          },
          {
            wrong: "Where are you from /frəm/?", right: "Where are you from /frɒm/?",
            why: { en: "At the end of a sentence the small word is strong.", ru: "В конце предложения служебное слово сильное.", uz: "Gap oxirida kichik so‘z kuchli bo‘ladi." },
          },
          {
            wrong: "I WAS AT HOME WITH MY SON. (all words equal)", right: "I was at HOME with my SON.",
            why: { en: "Russian and Uzbek give every word a full vowel. In English only the content words are stressed; the rest are weak.", ru: "В русском каждое слово звучит с полным гласным. В английском ударны только знаменательные слова, остальные — слабые.", uz: "O‘zbek tilida har bir so‘z to‘liq unli bilan aytiladi. Ingliz tilida faqat mazmunli so‘zlar urg‘uli, qolganlari kuchsiz." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-weak-e1", kind: "mc", instr: CHOOSE,
          prompt: "In “a cup of tea”, how is of usually pronounced?",
          options: ["/əv/", "/ɒf/", "/ɔːf/"], answer: 0,
          wrong: { 1: { en: "/ɒf/ is the word off. of ends in /v/.", ru: "/ɒf/ — это слово off. of заканчивается на /v/.", uz: "/ɒf/ — bu off so‘zi. of /v/ bilan tugaydi." } },
          hint: { en: "It is a small word in the middle of a phrase.", ru: "Это маленькое слово в середине фразы.", uz: "Bu ibora o‘rtasidagi kichik so‘z." },
          why: { en: "In the middle of a phrase of is weak: /ə ˈkʌp əv ˈtiː/.", ru: "В середине фразы of слабое: /ə ˈkʌp əv ˈtiː/.", uz: "Ibora o‘rtasida of kuchsiz: /ə ˈkʌp əv ˈtiː/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weak-e2", kind: "mc", instr: CHOOSE,
          prompt: "In which sentence is can STRONG /kæn/?",
          options: ["I can swim.", "Can you help me?", "Yes, I can."], answer: 2,
          wrong: {
            0: { en: "In the middle of a positive sentence can is weak /kən/.", ru: "В середине утвердительного предложения can слабое /kən/.", uz: "Bo‘lishli gap o‘rtasida can kuchsiz /kən/." },
            1: { en: "At the start of a question can is usually weak too.", ru: "В начале вопроса can обычно тоже слабое.", uz: "Savol boshida ham can odatda kuchsiz." },
          },
          hint: { en: "Where in the sentence is it?", ru: "Где оно стоит в предложении?", uz: "U gapning qayerida turibdi?" },
          why: { en: "At the end of a short answer can is strong: Yes, I can /kæn/.", ru: "В конце краткого ответа can сильное: Yes, I can /kæn/.", uz: "Qisqa javob oxirida can kuchli: Yes, I can /kæn/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weak-e3", kind: "multi",
          instr: { en: "Choose all the sentences where for is strong /fɔː/.", ru: "Выберите все предложения, где for сильное /fɔː/.", uz: "for kuchli /fɔː/ bo‘lgan barcha gaplarni tanlang." },
          prompt: "Where is for strong?",
          options: ["This is for you.", "Who is it for?", "Thanks for the gift.", "What is this button for?"], answer: [1, 3],
          hint: { en: "Look at the end of each sentence.", ru: "Посмотрите на конец каждого предложения.", uz: "Har bir gapning oxiriga qarang." },
          why: { en: "for is strong at the end: Who is it for? / What is this button for? In the middle it is weak /fə/.", ru: "for сильное в конце: Who is it for? / What is this button for? В середине — слабое /fə/.", uz: "for oxirida kuchli: Who is it for? / What is this button for? O‘rtada esa kuchsiz /fə/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weak-e4", kind: "match",
          instr: { en: "Match each word with its weak form.", ru: "Соедините каждое слово с его слабой формой.", uz: "Har bir so‘zni uning kuchsiz shakli bilan moslang." },
          pairs: [
            { en: "to", m: { en: "/tə/", ru: "/tə/", uz: "/tə/" } },
            { en: "of", m: { en: "/əv/", ru: "/əv/", uz: "/əv/" } },
            { en: "for", m: { en: "/fə/", ru: "/fə/", uz: "/fə/" } },
            { en: "and", m: { en: "/ən/", ru: "/ən/", uz: "/ən/" } },
            { en: "was", m: { en: "/wəz/", ru: "/wəz/", uz: "/wəz/" } },
            { en: "were", m: { en: "/wə/", ru: "/wə/", uz: "/wə/" } },
          ],
          hint: { en: "In every weak form the vowel is /ə/.", ru: "Во всех слабых формах гласный — /ə/.", uz: "Barcha kuchsiz shakllarda unli — /ə/." },
          why: { en: "The vowel becomes /ə/ and the consonants stay: to /tə/, of /əv/, for /fə/, and /ən/, was /wəz/, were /wə/.", ru: "Гласный превращается в /ə/, согласные остаются: to /tə/, of /əv/, for /fə/, and /ən/, was /wəz/, were /wə/.", uz: "Unli /ə/ ga aylanadi, undoshlar qoladi: to /tə/, of /əv/, for /fə/, and /ən/, was /wəz/, were /wə/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weak-e5", kind: "listen",
          instr: { en: "Listen. Did you hear can or can't?", ru: "Послушайте. Вы услышали can или can't?", uz: "Tinglang. can ni eshitdingizmi yoki can't ni?" },
          say: "I can swim very well.",
          prompt: "What did the speaker say?",
          options: ["can — I am able to swim", "can't — I am not able to swim"], answer: 0,
          hint: { en: "can't is long and strong; can is short.", ru: "can't — долгое и сильное; can — короткое.", uz: "can't — cho‘ziq va kuchli; can — qisqa." },
          why: { en: "The speaker said can — short and weak, and the stress goes on swim.", ru: "Прозвучало can — коротко и слабо, а ударение падает на swim.", uz: "can aytildi — qisqa va kuchsiz, urg‘u esa swim ga tushadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weak-e6", kind: "listen",
          instr: { en: "Listen. Did you hear can or can't?", ru: "Послушайте. Вы услышали can или can't?", uz: "Tinglang. can ni eshitdingizmi yoki can't ni?" },
          say: "Sorry, she can't come today.",
          prompt: "Is she coming today?",
          options: ["No — she can't come.", "Yes — she can come."], answer: 0,
          hint: { en: "Listen for a long, strong vowel and a /t/.", ru: "Слушайте долгий сильный гласный и /t/.", uz: "Cho‘ziq kuchli unli va /t/ ga quloq soling." },
          why: { en: "can't /kɑːnt/ is strong and long. Also, Sorry at the start tells you it is bad news.", ru: "can't /kɑːnt/ сильное и долгое. К тому же Sorry в начале подсказывает, что новость плохая.", uz: "can't /kɑːnt/ kuchli va cho‘ziq. Bundan tashqari, boshidagi Sorry yomon xabar ekanini bildiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weak-e7", kind: "fill",
          instr: { en: "Write the contraction.", ru: "Напишите сокращённую форму.", uz: "Qisqartmani yozing." },
          prompt: "They are at school. → ___ at school.",
          answer: ["They're"],
          hint: { en: "they + are → one word with an apostrophe.", ru: "they + are → одно слово с апострофом.", uz: "they + are → apostrofli bitta so‘z." },
          why: { en: "They are → They're /ðeə/. It sounds the same as their and there.", ru: "They are → They're /ðeə/. Звучит так же, как their и there.", uz: "They are → They're /ðeə/. U their va there bilan bir xil eshitiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weak-e8", kind: "fill",
          instr: { en: "Complete the short answer with one word.", ru: "Дополните краткий ответ одним словом.", uz: "Qisqa javobni bitta so‘z bilan to‘ldiring." },
          prompt: "Is Timur your brother? — Yes, he ___.",
          answer: ["is"],
          tr: { ru: "Тимур твой брат? — Да.", uz: "Temur sening akangmi? — Ha." },
          hint: { en: "No contraction at the end of a short answer.", ru: "В конце краткого ответа сокращения нет.", uz: "Qisqa javob oxirida qisqartma bo‘lmaydi." },
          why: { en: "Yes, he is. — not “Yes, he's.” The last word is strong /ɪz/.", ru: "Yes, he is. — а не «Yes, he's». Последнее слово сильное /ɪz/.", uz: "Yes, he is. — “Yes, he's” emas. Oxirgi so‘z kuchli /ɪz/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weak-e9", kind: "fix", instr: FIX,
          sentence: "I'd like a cup off tea, please.", at: 4, answer: ["of"],
          hint: { en: "Two similar words: of (a cup of…) and off (turn off).", ru: "Два похожих слова: одно значит «(чего)», другое — «выкл., прочь».", uz: "Ikki o‘xshash so‘z: biri “-ning/-dan”, ikkinchisi “o‘chiq, nari”." },
          why: { en: "a cup of tea. Weak of /əv/ is easy to confuse with off /ɒf/ when you write what you hear.", ru: "a cup of tea. Слабое of /əv/ легко спутать с off /ɒf/, когда записываешь на слух.", uz: "a cup of tea. Eshitganni yozganda kuchsiz of /əv/ ni off /ɒf/ bilan adashtirish oson." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weak-e10", kind: "fix", instr: FIX,
          sentence: "We was at the cinema last night.", at: 1, answer: ["were"],
          hint: { en: "Weak /wəz/ and /wə/ sound similar. Which one goes with we?", ru: "Слабые /wəz/ и /wə/ звучат похоже. Какое нужно с we?", uz: "Kuchsiz /wəz/ va /wə/ o‘xshash eshitiladi. we bilan qaysi biri?" },
          why: { en: "we → were /wə/: We were at the cinema last night.", ru: "С we нужно were /wə/: We were at the cinema last night.", uz: "we bilan were /wə/ ishlatiladi: We were at the cinema last night." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weak-e11", kind: "listen", instr: LISTEN,
          say: "I had to stay at home. I was so tired.",
          prompt: "Why didn't Madina go to the party?",
          options: ["She was tired.", "She was ill.", "She was at work."], answer: 0,
          hint: { en: "Listen to the second sentence.", ru: "Слушайте второе предложение.", uz: "Ikkinchi gapga quloq soling." },
          why: { en: "I was /wəz/ so tired — was is weak, tired is stressed.", ru: "I was /wəz/ so tired — was слабое, ударение на tired.", uz: "I was /wəz/ so tired — was kuchsiz, urg‘u tired da." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weak-e12", kind: "dict", instr: DICT,
          say: "I was at home with my family.",
          answer: ["I was at home with my family.", "I was at home with my family"],
          hint: { en: "Seven words. was and at are weak.", ru: "Семь слов. was и at слабые.", uz: "Yettita so‘z. was va at kuchsiz." },
          why: { en: "I was at HOME with my FAMily — the small words are quick: /wəz ət/.", ru: "I was at HOME with my FAMily — маленькие слова быстрые: /wəz ət/.", uz: "I was at HOME with my FAMily — kichik so‘zlar tez aytiladi: /wəz ət/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weak-e13", kind: "dict", instr: DICT,
          say: "Can I have a glass of water, please?",
          answer: ["Can I have a glass of water, please?", "Can I have a glass of water please"],
          hint: { en: "Listen for a /ə/ and of /əv/ before water.", ru: "Слушайте a /ə/ и of /əv/ перед water.", uz: "water dan oldingi a /ə/ va of /əv/ ga quloq soling." },
          why: { en: "/kən aɪ hæv ə ˈɡlɑːs əv ˈwɔːtə/ — can, a and of are all weak.", ru: "/kən aɪ hæv ə ˈɡlɑːs əv ˈwɔːtə/ — can, a и of все слабые.", uz: "/kən aɪ hæv ə ˈɡlɑːs əv ˈwɔːtə/ — can, a va of hammasi kuchsiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weak-e14", kind: "order", instr: ORDER_Q,
          words: ["Where", "does", "your", "friend", "come", "from?"],
          tr: { ru: "Откуда твой друг?", uz: "Do‘sting qayerdan?" },
          hint: { en: "Start with Where; from goes at the end.", ru: "Начните с Where; from стоит в конце.", uz: "Where dan boshlang; from oxirida turadi." },
          why: { en: "Where does your friend come from? — from is at the end, so it is strong /frɒm/.", ru: "Where does your friend come from? — from в конце, поэтому сильное /frɒm/.", uz: "Where does your friend come from? — from oxirida, shuning uchun kuchli /frɒm/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weak-e15", kind: "mc", instr: CHOOSE,
          prompt: "“I want to go to the shop.” Which words carry the stress?",
          options: ["want, go, shop", "I, to, the", "every word equally"], answer: 0,
          wrong: { 2: { en: "That is the robotic way. English stresses only the content words.", ru: "Так звучит «робот». В английском ударны только знаменательные слова.", uz: "Bu “robot” uslubi. Ingliz tilida faqat mazmunli so‘zlar urg‘uli." } },
          hint: { en: "Content words: verbs and nouns with meaning.", ru: "Знаменательные слова: глаголы и существительные со смыслом.", uz: "Mazmunli so‘zlar: ma’noli fe’llar va otlar." },
          why: { en: "I WANT to GO to the SHOP: to and the are weak /tə/ /ðə/.", ru: "I WANT to GO to the SHOP: to и the слабые /tə/ /ðə/.", uz: "I WANT to GO to the SHOP: to va the kuchsiz /tə/ /ðə/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-weak-e16", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences use contractions correctly?",
          options: ["I'm tired.", "Yes, I'm.", "She's my sister.", "Yes, they're.", "No, we aren't."], answer: [0, 2, 4],
          hint: { en: "Contractions are fine everywhere except at the end of a positive short answer.", ru: "Сокращения возможны везде, кроме конца утвердительного краткого ответа.", uz: "Qisqartmalar hamma joyda mumkin, faqat bo‘lishli qisqa javob oxirida emas." },
          why: { en: "Yes, I'm. and Yes, they're. are wrong: say Yes, I am. / Yes, they are. Negative short answers can contract: No, we aren't.", ru: "Yes, I'm. и Yes, they're. — ошибки: нужно Yes, I am. / Yes, they are. Отрицательные краткие ответы сокращать можно: No, we aren't.", uz: "Yes, I'm. va Yes, they're. — xato: Yes, I am. / Yes, they are. deyiladi. Inkor qisqa javoblarni qisqartirish mumkin: No, we aren't." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Make the small words short and quiet, and the important words clear and long.",
          ru: "Послушайте и повторите. Маленькие слова — коротко и тихо, важные — чётко и протяжно.",
          uz: "Tinglang va takrorlang. Kichik so‘zlarni qisqa va past, muhim so‘zlarni aniq va cho‘zib ayting.",
        },
        lines: [
          { voice: "f", text: "A cup of tea and a piece of cake.", tr: { ru: "Чашка чая и кусок торта.", uz: "Bir piyola choy va bir bo‘lak tort." } },
          { voice: "m", text: "I want to go to the shop.", tr: { ru: "Я хочу сходить в магазин.", uz: "Men do‘konga bormoqchiman." } },
          { voice: "f2", text: "She was at home, and we were at school.", tr: { ru: "Она была дома, а мы были в школе.", uz: "U uyda edi, biz esa maktabda edik." } },
          { voice: "m2", text: "I can swim, but I can't dive.", tr: { ru: "Я умею плавать, но не умею нырять.", uz: "Men suza olaman, lekin sho‘ng‘iy olmayman." } },
          { voice: "f", text: "Who is it for? It's for my mother.", tr: { ru: "Для кого это? Это для моей мамы.", uz: "Bu kim uchun? Bu onam uchun." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write a short café dialogue (50–70 words) between you and a friend. Use contractions (I'm, it's, can't…), at least one short answer like “Yes, I am.”, and phrases with of, for and to. Then read it aloud with weak forms.",
          ru: "Напишите короткий диалог в кафе (50–70 слов) между вами и другом. Используйте сокращения (I'm, it's, can't…), хотя бы один краткий ответ вроде «Yes, I am.» и фразы с of, for и to. Потом прочитайте его вслух со слабыми формами.",
          uz: "Siz va do‘stingiz o‘rtasida kafeda bo‘ladigan qisqa dialog yozing (50–70 so‘z). Qisqartmalar (I'm, it's, can't…), kamida bitta “Yes, I am.” kabi qisqa javob va of, for, to bilan iboralar ishlating. Keyin uni kuchsiz shakllar bilan ovoz chiqarib o‘qing.",
        },
        tips: [
          { en: "Contract in the middle: I'm hungry. Not at the end: Yes, I am.", ru: "Сокращайте в середине: I'm hungry. Но не в конце: Yes, I am.", uz: "O‘rtada qisqartiring: I'm hungry. Oxirida emas: Yes, I am." },
          { en: "Mark the stressed words in CAPITALS before you read it aloud.", ru: "Перед чтением вслух выделите ударные слова ЗАГЛАВНЫМИ буквами.", uz: "Ovoz chiqarib o‘qishdan oldin urg‘uli so‘zlarni KATTA harflar bilan belgilang." },
        ],
        model: "Anna: Hi, Aziz! Are you hungry? Aziz: Yes, I am. I'd like a bowl of soup and a cup of coffee. Anna: Good idea. I can't eat much, so I'll have a glass of juice. Aziz: Is this table free? Anna: Yes, it is. Let's sit here. Aziz: Who is the cake for? Anna: It's for my sister. It's her birthday today, and I want to surprise her.",
        modelTr: {
          ru: "Анна: Привет, Азиз! Ты голоден? Азиз: Да. Я бы взял тарелку супа и чашку кофе. Анна: Хорошая идея. Я много есть не могу, поэтому возьму стакан сока. Азиз: Этот столик свободен? Анна: Да. Давай сядем здесь. Азиз: Для кого торт? Анна: Для моей сестры. У неё сегодня день рождения, и я хочу сделать ей сюрприз.",
          uz: "Anna: Salom, Aziz! Qorning ochmi? Aziz: Ha. Bir kosa sho‘rva va bir piyola qahva olardim. Anna: Yaxshi fikr. Men ko‘p yeya olmayman, shuning uchun bir stakan sharbat olaman. Aziz: Bu stol bo‘shmi? Anna: Ha. Shu yerga o‘tiraylik. Aziz: Tort kim uchun? Anna: Singlim uchun. Bugun uning tug‘ilgan kuni, men uni hayratda qoldirmoqchiman.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-weak-q1", kind: "mc", instr: CHOOSE,
        prompt: "What is the usual weak form of to before a consonant (to go, to the shop)?",
        options: ["/tə/", "/tuː/", "/təʊ/"], answer: 0,
        hint: { en: "Weak forms use the schwa /ə/.", ru: "В слабых формах звучит шва /ə/.", uz: "Kuchsiz shakllarda shva /ə/ eshitiladi." },
        why: { en: "to is /tə/ in the middle of a sentence; /tuː/ is the strong form.", ru: "В середине предложения to — /tə/; /tuː/ — сильная форма.", uz: "Gap o‘rtasida to — /tə/; /tuː/ — kuchli shakl." },
      },
      {
        id: "a2-weak-q2", kind: "mc", instr: CHOOSE,
        prompt: "In which sentence is was STRONG /wɒz/?",
        options: ["I was late.", "Was it good? — Yes, it was.", "He was at work."], answer: 1,
        hint: { en: "Look for was at the end.", ru: "Ищите was в конце.", uz: "Oxiridagi was ni qidiring." },
        why: { en: "Yes, it was. — at the end was is strong. In the other sentences it is weak /wəz/.", ru: "Yes, it was. — в конце was сильное. В остальных предложениях оно слабое /wəz/.", uz: "Yes, it was. — oxirida was kuchli. Boshqa gaplarda u kuchsiz /wəz/." },
      },
      {
        id: "a2-weak-q3", kind: "fill",
        instr: { en: "Write the contraction.", ru: "Напишите сокращённую форму.", uz: "Qisqartmani yozing." },
        prompt: "We are ready. → ___ ready.",
        answer: ["We're"],
        hint: { en: "we + are", ru: "we + are", uz: "we + are" },
        why: { en: "We are → We're /wɪə/.", ru: "We are → We're /wɪə/.", uz: "We are → We're /wɪə/." },
      },
      {
        id: "a2-weak-q4", kind: "listen",
        instr: { en: "Listen. Did you hear can or can't?", ru: "Послушайте. Вы услышали can или can't?", uz: "Tinglang. can ni eshitdingizmi yoki can't ni?" },
        say: "My brother can't drive a car.",
        prompt: "Can the brother drive?",
        options: ["No, he can't.", "Yes, he can."], answer: 0,
        hint: { en: "Long vowel and a /t/ = negative.", ru: "Долгий гласный и /t/ = отрицание.", uz: "Cho‘ziq unli va /t/ = inkor." },
        why: { en: "can't /kɑːnt/ — long and strong. He is not able to drive.", ru: "can't /kɑːnt/ — долгое и сильное. Он не умеет водить.", uz: "can't /kɑːnt/ — cho‘ziq va kuchli. U mashina hayday olmaydi." },
      },
      {
        id: "a2-weak-q5", kind: "multi",
        instr: { en: "Choose all the words that are usually weak in a sentence.", ru: "Выберите все слова, которые в предложении обычно слабые.", uz: "Gapda odatda kuchsiz bo‘ladigan barcha so‘zlarni tanlang." },
        prompt: "Which words are usually weak?",
        options: ["and", "house", "of", "beautiful", "a", "run"], answer: [0, 2, 4],
        hint: { en: "Small grammar words are weak; words with meaning are stressed.", ru: "Маленькие служебные слова слабые; слова со смыслом — ударные.", uz: "Kichik grammatik so‘zlar kuchsiz; ma’noli so‘zlar urg‘uli." },
        why: { en: "and /ən/, of /əv/, a /ə/ are grammar words. house, beautiful and run are content words — they are stressed.", ru: "and /ən/, of /əv/, a /ə/ — служебные слова. house, beautiful и run — знаменательные, они ударные.", uz: "and /ən/, of /əv/, a /ə/ — grammatik so‘zlar. house, beautiful va run — mazmunli so‘zlar, ular urg‘uli." },
      },
    ],
  },
  {
    id: "a2-linking", level: "a2", unit: "a2-u17", title: "Linking words together",
    mins: 15, skills: ["pronunciation", "listening", "speaking"],
    goal: {
      en: "You will be able to join words together smoothly: a consonant to a vowel (pick it up), and a vowel to a vowel with a small /j/, /w/ or /r/ (I am, go out, far away). You will also understand fast speech better.",
      ru: "Вы научитесь плавно соединять слова: согласный с гласным (pick it up) и гласный с гласным через маленький звук /j/, /w/ или /r/ (I am, go out, far away). Вы также будете лучше понимать быструю речь.",
      uz: "Siz so‘zlarni ravon bog‘lashni o‘rganasiz: undoshni unli bilan (pick it up) va unlini unli bilan kichik /j/, /w/ yoki /r/ orqali (I am, go out, far away). Shuningdek, tez nutqni yaxshiroq tushunasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Consonant + vowel: one chain", ru: "Согласный + гласный: одна цепочка", uz: "Undosh + unli: bitta zanjir" },
        body: {
          en: "In writing, words have spaces between them. In speech, they do not. When one word ends in a consonant sound and the next word starts with a vowel sound, the consonant moves to the next word. pick it up sounds like “pi-ki-tup”. an apple sounds like “a-napple”. turn it off sounds like “tur-ni-toff”. This is why fast English can sound like one long word — and why you sometimes cannot find a word you know in what you hear.",
          ru: "На письме между словами есть пробелы, в речи — нет. Когда одно слово заканчивается на согласный звук, а следующее начинается с гласного, согласный «переходит» к следующему слову. pick it up звучит как «пи-ки-тап». an apple — как «э-нэпл». turn it off — как «тё-ни-тоф». Поэтому быстрая английская речь может звучать как одно длинное слово — и поэтому вы иногда не узнаёте на слух знакомое слово.",
          uz: "Yozuvda so‘zlar orasida bo‘sh joy bor, nutqda esa yo‘q. Bir so‘z undosh tovush bilan tugab, keyingisi unli tovush bilan boshlansa, undosh keyingi so‘zga “o‘tib ketadi”. pick it up “pi-ki-tap” kabi eshitiladi. an apple — “e-nepl” kabi. turn it off — “tyo-ni-tof” kabi. Shuning uchun tez inglizcha nutq bitta uzun so‘zdek eshitilishi mumkin — va shuning uchun ba’zan tanish so‘zni eshitib tanimaysiz.",
        },
        rules: [
          { en: "Consonant + vowel → join: look‿at, get‿up, come‿in, an‿hour.", ru: "Согласный + гласный → соединяем: look‿at, get‿up, come‿in, an‿hour.", uz: "Undosh + unli → bog‘lanadi: look‿at, get‿up, come‿in, an‿hour." },
          { en: "It is the SOUND that counts: an hour /ə ˈnaʊə/ — the h is silent, so n links to the vowel.", ru: "Важен ЗВУК: an hour /ə ˈnaʊə/ — h не читается, поэтому n соединяется с гласным.", uz: "TOVUSH muhim: an hour /ə ˈnaʊə/ — h o‘qilmaydi, shuning uchun n unli bilan bog‘lanadi." },
          { en: "Do not put a stop or a small “ы” sound between the words.", ru: "Не делайте паузу и не вставляйте «ы» между словами.", uz: "So‘zlar orasida to‘xtamang va “i” tovushini qo‘shmang." },
        ],
        pattern: "pick‿it‿up = /pɪ kɪ tʌp/ · turn‿it‿off = /tɜː nɪ tɒf/",
      },
      {
        t: "explain",
        head: { en: "Vowel + vowel: a small /j/, /w/ or /r/", ru: "Гласный + гласный: маленький /j/, /w/ или /r/", uz: "Unli + unli: kichik /j/, /w/ yoki /r/" },
        body: {
          en: "When one word ends in a vowel and the next starts with a vowel, English adds a tiny sound to connect them. After /iː/, /eɪ/, /aɪ/, /ɔɪ/ we add /j/: I am → “I-yam”, see it → “see-yit”. After /uː/, /əʊ/, /aʊ/ we add /w/: go out → “go-wout”, two eggs → “two-weggs”. In British English the letter r at the end of a word is usually silent: far = /fɑː/. But when the next word starts with a vowel, the r comes back: far away /fɑː rəˈweɪ/, four apples, where is. Russian and Uzbek speakers often make a hard stop between two vowels or pause after every word. Try to keep the voice going.",
          ru: "Когда одно слово заканчивается на гласный, а следующее начинается с гласного, в английском между ними появляется маленький связующий звук. После /iː/, /eɪ/, /aɪ/, /ɔɪ/ добавляется /j/: I am → «ай-йэм», see it → «си-йит». После /uː/, /əʊ/, /aʊ/ — /w/: go out → «гоу-ваут», two eggs → «ту-вэгз». В британском английском буква r в конце слова обычно не читается: far = /fɑː/. Но если следующее слово начинается с гласного, r возвращается: far away /fɑː rəˈweɪ/, four apples, where is. Русскоязычные часто делают резкую остановку между двумя гласными или паузу после каждого слова. Старайтесь вести голос без остановок.",
          uz: "Bir so‘z unli bilan tugab, keyingisi unli bilan boshlansa, ingliz tilida ular orasiga kichik bog‘lovchi tovush qo‘shiladi. /iː/, /eɪ/, /aɪ/, /ɔɪ/ dan keyin /j/ qo‘shiladi: I am → “ay-yem”, see it → “si-yit”. /uː/, /əʊ/, /aʊ/ dan keyin — /w/: go out → “gou-vaut”, two eggs → “tu-vegz”. Britaniya inglizchasida so‘z oxiridagi r harfi odatda o‘qilmaydi: far = /fɑː/. Lekin keyingi so‘z unli bilan boshlansa, r qaytadi: far away /fɑː rəˈweɪ/, four apples, where is. O‘zbek tilida so‘zlashuvchilar ko‘pincha ikki unli orasida keskin to‘xtaydi yoki har bir so‘zdan keyin pauza qiladi. Ovozni uzmasdan davom ettirishga harakat qiling.",
        },
        rules: [
          { en: "/j/ link after i-type vowels: I‿am, she‿is, the end /ðiː jend/, say‿it.", ru: "Связка /j/ после «и»-образных гласных: I‿am, she‿is, the end /ðiː jend/, say‿it.", uz: "“i” tipidagi unlilardan keyin /j/ bog‘lovchi: I‿am, she‿is, the end /ðiː jend/, say‿it." },
          { en: "/w/ link after u-type vowels: go‿out, do‿it, two‿eggs, how‿are you.", ru: "Связка /w/ после «у»-образных гласных: go‿out, do‿it, two‿eggs, how‿are you.", uz: "“u” tipidagi unlilardan keyin /w/ bog‘lovchi: go‿out, do‿it, two‿eggs, how‿are you." },
          { en: "Linking /r/: far‿away, four‿apples, where‿is, my sister‿is. But far from — no r.", ru: "Связующий /r/: far‿away, four‿apples, where‿is, my sister‿is. Но far from — без r.", uz: "Bog‘lovchi /r/: far‿away, four‿apples, where‿is, my sister‿is. Lekin far from — r siz." },
          { en: "Do NOT link across a full stop or a comma: I'm late. | Open the door!", ru: "НЕ соединяйте через точку или запятую: I'm late. | Open the door!", uz: "Nuqta yoki vergul orqali BOG‘LAMANG: I'm late. | Open the door!" },
        ],
        pattern: "I‿/j/‿am · go‿/w/‿out · far‿/r/‿away",
      },
      {
        t: "examples",
        items: [
          {
            en: "Pick it up, please.", tr: { ru: "Подними это, пожалуйста.", uz: "Iltimos, uni ko‘tar." }, hl: "Pick it up",
            note: { en: "Sounds like one word: /pɪkɪˈtʌp/.", ru: "Звучит как одно слово: /pɪkɪˈtʌp/.", uz: "Bitta so‘zdek eshitiladi: /pɪkɪˈtʌp/." },
          },
          { en: "I'd like an apple.", tr: { ru: "Я бы съел яблоко.", uz: "Bir dona olma yemoqchiman." }, hl: "an apple" },
          { en: "Turn it off before you go.", tr: { ru: "Выключи это, прежде чем уйти.", uz: "Ketishdan oldin uni o‘chir." }, hl: "Turn it off" },
          { en: "I get up at seven.", tr: { ru: "Я встаю в семь.", uz: "Men soat yettida turaman." }, hl: "get up at" },
          { en: "Look at this photo!", tr: { ru: "Посмотри на это фото!", uz: "Bu suratga qara!" }, hl: "Look at" },
          {
            en: "I am from Uzbekistan.", tr: { ru: "Я из Узбекистана.", uz: "Men O‘zbekistondanman." }, hl: "I am",
            note: { en: "A small /j/ joins I and am: “I-yam”.", ru: "Маленький /j/ соединяет I и am: «ай-йэм».", uz: "Kichik /j/ I va am ni bog‘laydi: “ay-yem”." },
          },
          {
            en: "Let's go out tonight.", tr: { ru: "Давай сходим куда-нибудь сегодня вечером.", uz: "Bugun kechqurun biror joyga chiqaylik." }, hl: "go out",
            note: { en: "A small /w/: “go-wout”.", ru: "Маленький /w/: «гоу-ваут».", uz: "Kichik /w/: “gou-vaut”." },
          },
          {
            en: "My flat is far away from the centre.", tr: { ru: "Моя квартира далеко от центра.", uz: "Kvartiram markazdan uzoqda." }, hl: "far away",
            note: { en: "The r is pronounced here because a vowel follows: /fɑː rəˈweɪ/.", ru: "Здесь r произносится, потому что дальше идёт гласный: /fɑː rəˈweɪ/.", uz: "Bu yerda r aytiladi, chunki keyin unli keladi: /fɑː rəˈweɪ/." },
          },
          { en: "Where is the station?", tr: { ru: "Где вокзал?", uz: "Vokzal qayerda?" }, hl: "Where is" },
          { en: "Two eggs and a coffee, please.", tr: { ru: "Два яйца и кофе, пожалуйста.", uz: "Ikkita tuxum va bitta qahva, iltimos." }, hl: "Two eggs" },
          { en: "Come in and sit down.", tr: { ru: "Входи и садись.", uz: "Kir va o‘tir." }, hl: "Come in and" },
          { en: "We waited for an hour.", tr: { ru: "Мы ждали час.", uz: "Biz bir soat kutdik." }, hl: "an hour" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "pick up", ipa: "/ˌpɪk ˈʌp/", pos: "phrasal verb", def: { en: "to take something from the floor or a table", ru: "поднять что-то с пола или со стола", uz: "biror narsani poldan yoki stoldan olmoq" }, tr: { ru: "поднять", uz: "ko‘tarib olmoq" }, ex: "Can you pick up the pen?", exTr: { ru: "Можешь поднять ручку?", uz: "Ruchkani olib bera olasanmi?" } },
          { w: "turn off", ipa: "/ˌtɜːn ˈɒf/", pos: "phrasal verb", def: { en: "to stop a machine or a light", ru: "выключить прибор или свет", uz: "asbob yoki chiroqni o‘chirmoq" }, tr: { ru: "выключить", uz: "o‘chirmoq" }, ex: "Turn off the TV, please.", exTr: { ru: "Выключи телевизор, пожалуйста.", uz: "Iltimos, televizorni o‘chir." } },
          { w: "get up", ipa: "/ˌɡet ˈʌp/", pos: "phrasal verb", def: { en: "to leave your bed in the morning", ru: "вставать с постели утром", uz: "ertalab o‘rindan turmoq" }, tr: { ru: "вставать", uz: "turmoq" }, ex: "I get up at six on weekdays.", exTr: { ru: "По будням я встаю в шесть.", uz: "Ish kunlari soat oltida turaman." } },
          { w: "look at", ipa: "/ˈlʊk ət/", pos: "phrasal verb", def: { en: "to turn your eyes to something", ru: "посмотреть на что-то", uz: "biror narsaga qaramoq" }, tr: { ru: "смотреть на", uz: "qaramoq" }, ex: "Look at the board, please.", exTr: { ru: "Посмотрите на доску, пожалуйста.", uz: "Iltimos, doskaga qarang." } },
          { w: "go out", ipa: "/ˌɡəʊ ˈaʊt/", pos: "phrasal verb", def: { en: "to leave home to have fun", ru: "выйти из дома, чтобы развлечься", uz: "dam olish uchun uydan chiqmoq" }, tr: { ru: "выходить, гулять", uz: "sayrga chiqmoq" }, ex: "We often go out on Fridays.", exTr: { ru: "Мы часто выходим куда-нибудь по пятницам.", uz: "Biz juma kunlari tez-tez sayrga chiqamiz." } },
          { w: "come in", ipa: "/ˌkʌm ˈɪn/", pos: "phrasal verb", def: { en: "to enter a room or a house", ru: "войти в комнату или дом", uz: "xona yoki uyga kirmoq" }, tr: { ru: "входить", uz: "kirmoq" }, ex: "Come in! The door is open.", exTr: { ru: "Входи! Дверь открыта.", uz: "Kiring! Eshik ochiq." } },
          { w: "put on", ipa: "/ˌpʊt ˈɒn/", pos: "phrasal verb", def: { en: "to start wearing clothes", ru: "надеть одежду", uz: "kiyim kiymoq" }, tr: { ru: "надевать", uz: "kiymoq" }, ex: "Put on your coat — it's cold.", exTr: { ru: "Надень пальто — холодно.", uz: "Paltoyingni kiy — sovuq." } },
          { w: "far away", ipa: "/ˌfɑːr əˈweɪ/", pos: "phrase", def: { en: "at a long distance; the r links to away", ru: "далеко; r связывается с away", uz: "uzoqda; r away bilan bog‘lanadi" }, tr: { ru: "далеко", uz: "uzoqda" }, ex: "My school isn't far away.", exTr: { ru: "Моя школа недалеко.", uz: "Maktabim uzoq emas." } },
          { w: "an hour", ipa: "/ən ˈaʊə/", pos: "phrase", def: { en: "60 minutes; h is silent, so we say an and link the n", ru: "60 минут; h не читается, поэтому an и связка n", uz: "60 daqiqa; h o‘qilmaydi, shuning uchun an va n bog‘lanadi" }, tr: { ru: "час", uz: "bir soat" }, ex: "The lesson is an hour long.", exTr: { ru: "Урок длится час.", uz: "Dars bir soat davom etadi." } },
          { w: "a lot of", ipa: "/ə ˈlɒt əv/", pos: "phrase", def: { en: "many or much; sounds like “a-lo-tov”", ru: "много; звучит как «э-ло-тов»", uz: "ko‘p; “e-lo-tov” kabi eshitiladi" }, tr: { ru: "много", uz: "ko‘p" }, ex: "She has a lot of friends.", exTr: { ru: "У неё много друзей.", uz: "Uning do‘stlari ko‘p." } },
          { w: "check in", ipa: "/ˌtʃek ˈɪn/", pos: "phrasal verb", def: { en: "to say you have arrived at a hotel or airport", ru: "зарегистрироваться в гостинице или аэропорту", uz: "mehmonxona yoki aeroportda ro‘yxatdan o‘tmoq" }, tr: { ru: "регистрироваться", uz: "ro‘yxatdan o‘tmoq" }, ex: "We checked in at the hotel at noon.", exTr: { ru: "Мы заселились в гостиницу в полдень.", uz: "Biz tushda mehmonxonaga joylashdik." } },
          { w: "linking", ipa: "/ˈlɪŋkɪŋ/", pos: "noun", def: { en: "joining the end of one word to the start of the next", ru: "связывание конца одного слова с началом следующего", uz: "bir so‘z oxirini keyingisining boshi bilan bog‘lash" }, tr: { ru: "связывание", uz: "bog‘lash" }, ex: "Linking makes your English smooth.", exTr: { ru: "Связывание делает вашу речь плавной.", uz: "Bog‘lash ingliz tilingizni ravon qiladi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Mum", voice: "f", text: "Timur, get up! It's eight o'clock.", tr: { ru: "Тимур, вставай! Уже восемь часов.", uz: "Temur, tur! Soat sakkiz bo‘ldi." } },
          { who: "Timur", voice: "m", text: "Is it? Oh no, I'm late again!", tr: { ru: "Правда? О нет, я опять опаздываю!", uz: "Rostdanmi? Voy, yana kechikyapman!" } },
          { who: "Mum", voice: "f", text: "Put on your coat. It's cold outside.", tr: { ru: "Надень пальто. На улице холодно.", uz: "Paltoyingni kiy. Tashqarida sovuq." } },
          { who: "Timur", voice: "m", text: "Where is my phone? I can't find it anywhere.", tr: { ru: "Где мой телефон? Нигде не могу найти.", uz: "Telefonim qayerda? Hech qayerdan topa olmayapman." } },
          { who: "Mum", voice: "f", text: "It's on the table. Pick it up and go!", tr: { ru: "Он на столе. Бери его и иди!", uz: "Stol ustida. Olib, jo‘nab qol!" } },
          { who: "Timur", voice: "m", text: "Thanks, Mum. I'll call you after school.", tr: { ru: "Спасибо, мам. Позвоню тебе после школы.", uz: "Rahmat, oyi. Maktabdan keyin qo‘ng‘iroq qilaman." } },
          { who: "Mum", voice: "f", text: "And turn off the light in your room!", tr: { ru: "И выключи свет в своей комнате!", uz: "Xonangdagi chiroqni ham o‘chir!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Pick | it | up. (a stop after every word)", right: "Pick‿it‿up. /pɪ kɪ ˈtʌp/",
            why: { en: "Join the consonant to the next vowel. Stopping after each word sounds slow and unnatural.", ru: "Соединяйте согласный со следующим гласным. Остановки после каждого слова звучат медленно и неестественно.", uz: "Undoshni keyingi unli bilan bog‘lang. Har bir so‘zdan keyin to‘xtash sekin va g‘ayritabiiy eshitiladi." },
          },
          {
            wrong: "I ate a apple.", right: "I ate an‿apple. /ə ˈnæpl/",
            why: { en: "Before a vowel sound use an. The n is there to link the two vowels.", ru: "Перед гласным звуком нужен an. n как раз и нужен, чтобы связать два гласных.", uz: "Unli tovush oldidan an ishlatiladi. n aynan ikki unlini bog‘lash uchun kerak." },
          },
          {
            wrong: "I | am ready. (a hard stop between I and am)", right: "I‿/j/‿am ready.",
            why: { en: "Between two vowels English adds a soft /j/ or /w/, not a stop.", ru: "Между двумя гласными в английском появляется мягкий /j/ или /w/, а не остановка.", uz: "Ikki unli orasida ingliz tilida to‘xtash emas, yumshoq /j/ yoki /w/ paydo bo‘ladi." },
          },
          {
            wrong: "far away /fɑː | əˈweɪ/", right: "far away /fɑː rəˈweɪ/",
            why: { en: "In British English the silent r comes back before a vowel.", ru: "В британском английском немая r возвращается перед гласным.", uz: "Britaniya inglizchasida o‘qilmaydigan r unli oldidan qaytadi." },
          },
          {
            wrong: "an hour /ən ˈhaʊə/", right: "an hour /ə ˈnaʊə/",
            why: { en: "The h in hour is silent, so hour starts with a vowel and the n links to it.", ru: "h в hour не читается, поэтому hour начинается с гласного, и n связывается с ним.", uz: "hour dagi h o‘qilmaydi, shuning uchun hour unli bilan boshlanadi va n unga bog‘lanadi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-linking-e1", kind: "mc", instr: CHOOSE,
          prompt: "How do we say “an apple” in natural speech?",
          options: ["/ə ˈnæpl/ — the n moves to apple", "/ən | ˈæpl/ — with a stop in the middle", "/ə ˈæpl/ — without the n"], answer: 0,
          wrong: {
            1: { en: "No stop: the n joins the vowel of apple.", ru: "Без остановки: n соединяется с гласным в apple.", uz: "To‘xtamasdan: n apple dagi unli bilan bog‘lanadi." },
            2: { en: "The n must stay — it links the two words.", ru: "n должен остаться — он связывает два слова.", uz: "n qolishi kerak — u ikki so‘zni bog‘laydi." },
          },
          hint: { en: "Consonant + vowel → join.", ru: "Согласный + гласный → соединяем.", uz: "Undosh + unli → bog‘lanadi." },
          why: { en: "an ends in a consonant, apple starts with a vowel, so they join: “a-napple”.", ru: "an заканчивается на согласный, apple начинается с гласного, поэтому они сливаются: «э-нэпл».", uz: "an undosh bilan tugaydi, apple unli bilan boshlanadi, shuning uchun ular qo‘shiladi: “e-nepl”." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-linking-e2", kind: "mc", instr: CHOOSE,
          prompt: "Which small sound links “I am”?",
          options: ["/j/", "/w/", "/r/"], answer: 0,
          hint: { en: "I ends in /aɪ/ — an i-type sound.", ru: "I заканчивается на /aɪ/ — звук типа «и».", uz: "I /aɪ/ bilan tugaydi — “i” tipidagi tovush." },
          why: { en: "After /aɪ/ we add /j/: I am → “I-yam”.", ru: "После /aɪ/ добавляем /j/: I am → «ай-йэм».", uz: "/aɪ/ dan keyin /j/ qo‘shamiz: I am → “ay-yem”." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-linking-e3", kind: "match",
          instr: { en: "Match each phrase with the way it links.", ru: "Соедините каждую фразу со способом связывания.", uz: "Har bir iborani bog‘lanish usuli bilan moslang." },
          pairs: [
            { en: "go out", m: { en: "a small /w/ between the vowels", ru: "маленький /w/ между гласными", uz: "unlilar orasida kichik /w/" } },
            { en: "she is", m: { en: "a small /j/ between the vowels", ru: "маленький /j/ между гласными", uz: "unlilar orasida kichik /j/" } },
            { en: "four apples", m: { en: "the silent r is pronounced", ru: "немая r произносится", uz: "o‘qilmaydigan r aytiladi" } },
            { en: "look at", m: { en: "the consonant moves to the vowel", ru: "согласный переходит к гласному", uz: "undosh unliga o‘tadi" } },
          ],
          hint: { en: "Look at the end of the first word and the start of the second.", ru: "Посмотрите на конец первого слова и начало второго.", uz: "Birinchi so‘zning oxiri va ikkinchisining boshiga qarang." },
          why: { en: "go‿/w/‿out · she‿/j/‿is · four‿/r/‿apples · loo‿kat.", ru: "go‿/w/‿out · she‿/j/‿is · four‿/r/‿apples · loo‿kat.", uz: "go‿/w/‿out · she‿/j/‿is · four‿/r/‿apples · loo‿kat." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-linking-e4", kind: "multi",
          instr: { en: "Choose all the phrases where you pronounce the r (British English).", ru: "Выберите все фразы, где r произносится (британский английский).", uz: "r aytiladigan barcha iboralarni tanlang (Britaniya inglizchasi)." },
          prompt: "Where do you say the r?",
          options: ["far away", "far from home", "four apples", "four books", "Where is it?"], answer: [0, 2, 4],
          hint: { en: "The r comes back only before a vowel.", ru: "r возвращается только перед гласным.", uz: "r faqat unli oldidan qaytadi." },
          why: { en: "far‿away, four‿apples, where‿is: a vowel follows. Before from and books (consonants) the r stays silent.", ru: "far‿away, four‿apples, where‿is: дальше гласный. Перед from и books (согласные) r не читается.", uz: "far‿away, four‿apples, where‿is: keyin unli keladi. from va books (undoshlar) oldidan r o‘qilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-linking-e5", kind: "multi",
          instr: { en: "Choose all the phrases that link with /w/.", ru: "Выберите все фразы, которые связываются через /w/.", uz: "/w/ orqali bog‘lanadigan barcha iboralarni tanlang." },
          prompt: "Which phrases have a small /w/?",
          options: ["go out", "two eggs", "I am", "say it", "do it"], answer: [0, 1, 4],
          hint: { en: "/w/ comes after u-type vowels: go, two, do.", ru: "/w/ появляется после «у»-образных гласных: go, two, do.", uz: "/w/ “u” tipidagi unlilardan keyin keladi: go, two, do." },
          why: { en: "go‿/w/‿out, two‿/w/‿eggs, do‿/w/‿it. I am and say it link with /j/.", ru: "go‿/w/‿out, two‿/w/‿eggs, do‿/w/‿it. I am и say it связываются через /j/.", uz: "go‿/w/‿out, two‿/w/‿eggs, do‿/w/‿it. I am va say it /j/ orqali bog‘lanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-linking-e6", kind: "fill",
          instr: { en: "Write the linking sound: j, w or r.", ru: "Напишите связующий звук: j, w или r.", uz: "Bog‘lovchi tovushni yozing: j, w yoki r." },
          prompt: "“Where is” links with the sound /___/.",
          answer: ["r", "/r/"],
          hint: { en: "Where ends in the letter r.", ru: "Where заканчивается на букву r.", uz: "Where r harfi bilan tugaydi." },
          why: { en: "where is /weə rɪz/: the silent r of where comes back before the vowel of is.", ru: "where is /weə rɪz/: немая r в where возвращается перед гласным в is.", uz: "where is /weə rɪz/: where dagi o‘qilmaydigan r is dagi unli oldidan qaytadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-linking-e7", kind: "listen",
          instr: { en: "Listen. Which phrase did you hear?", ru: "Послушайте. Какую фразу вы услышали?", uz: "Tinglang. Qaysi iborani eshitdingiz?" },
          say: "Pick it up.",
          prompt: "What did you hear?",
          options: ["Pick it up.", "Pick up.", "Pick a cup."], answer: 0,
          hint: { en: "Three small words, joined into one chain.", ru: "Три маленьких слова, слитых в одну цепочку.", uz: "Bitta zanjirga qo‘shilgan uchta kichik so‘z." },
          why: { en: "/pɪ kɪ tʌp/ — the k joins it, and the t joins up. It sounds like one word.", ru: "/pɪ kɪ tʌp/ — k соединяется с it, t — с up. Звучит как одно слово.", uz: "/pɪ kɪ tʌp/ — k it bilan, t up bilan bog‘lanadi. Bitta so‘zdek eshitiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-linking-e8", kind: "listen",
          instr: { en: "Listen. Which phrase did you hear?", ru: "Послушайте. Какую фразу вы услышали?", uz: "Tinglang. Qaysi iborani eshitdingiz?" },
          say: "Turn it off, please.",
          prompt: "What did you hear?",
          options: ["Turn it off, please.", "Turn it on, please.", "Turn off, please."], answer: 0,
          hint: { en: "Listen to the end: /tɒf/ or /tɒn/?", ru: "Слушайте конец: /tɒf/ или /tɒn/?", uz: "Oxiriga quloq soling: /tɒf/ mi yoki /tɒn/ mi?" },
          why: { en: "“tur-ni-toff”: turn‿it‿off. The last link /tɒf/ tells you it is off.", ru: "«тё-ни-тоф»: turn‿it‿off. Последняя связка /tɒf/ показывает, что это off.", uz: "“tyo-ni-tof”: turn‿it‿off. Oxirgi bog‘lanish /tɒf/ bu off ekanini ko‘rsatadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-linking-e9", kind: "listen", instr: LISTEN,
          say: "Put on your coat. It's cold outside.",
          prompt: "What does Mum tell Timur to do?",
          options: ["wear his coat", "take off his coat", "stay inside"], answer: 0,
          hint: { en: "put on = start wearing. Listen for “pu-ton”.", ru: "put on = надеть. Слушайте «пу-тон».", uz: "put on = kiymoq. “pu-ton” ga quloq soling." },
          why: { en: "Put‿on your coat — /pʊ tɒn/. It's cold, so he must wear his coat.", ru: "Put‿on your coat — /pʊ tɒn/. Холодно, поэтому нужно надеть пальто.", uz: "Put‿on your coat — /pʊ tɒn/. Sovuq, shuning uchun paltosini kiyishi kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-linking-e10", kind: "listen", instr: LISTEN,
          say: "Where is my phone? I can't find it anywhere.",
          prompt: "What can't Timur find?",
          options: ["his phone", "his coat", "his bag"], answer: 0,
          hint: { en: "Listen for “where-ris”.", ru: "Слушайте «уэ-рыз».", uz: "“ue-riz” ga quloq soling." },
          why: { en: "Where‿is my phone? — the r links: /weə rɪz/. find‿it‿anywhere is also linked.", ru: "Where‿is my phone? — r связывает: /weə rɪz/. find‿it‿anywhere тоже слито.", uz: "Where‿is my phone? — r bog‘laydi: /weə rɪz/. find‿it‿anywhere ham qo‘shilib aytiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-linking-e11", kind: "dict", instr: DICT,
          say: "Get up and put on your coat.",
          answer: ["Get up and put on your coat.", "Get up and put on your coat"],
          hint: { en: "Seven words. Two phrasal verbs.", ru: "Семь слов. Два фразовых глагола.", uz: "Yettita so‘z. Ikkita frazali fe’l." },
          why: { en: "ge‿tu‿pand pu‿ton your coat — the linking hides the word borders.", ru: "ge‿tu‿pand pu‿ton your coat — связывание скрывает границы слов.", uz: "ge‿tu‿pand pu‿ton your coat — bog‘lanish so‘z chegaralarini yashiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-linking-e12", kind: "dict", instr: DICT,
          say: "Let's go out for an hour.",
          answer: ["Let's go out for an hour.", "Let's go out for an hour", "Let us go out for an hour."],
          hint: { en: "go‿/w/‿out and a‿n‿hour.", ru: "go‿/w/‿out и a‿n‿hour.", uz: "go‿/w/‿out va a‿n‿hour." },
          why: { en: "go out links with /w/; an hour sounds like “a-nour” because h is silent.", ru: "go out связывается через /w/; an hour звучит как «э-нау-э», потому что h не читается.", uz: "go out /w/ orqali bog‘lanadi; an hour “e-nau-e” kabi eshitiladi, chunki h o‘qilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-linking-e13", kind: "fix", instr: FIX,
          sentence: "My uncle is a honest man.", at: 3, answer: ["an"],
          hint: { en: "Is the h in honest pronounced?", ru: "Читается ли h в honest?", uz: "honest dagi h o‘qiladimi?" },
          why: { en: "honest /ˈɒnɪst/ starts with a vowel sound, so we say an and link: a‿nhonest man.", ru: "honest /ˈɒnɪst/ начинается с гласного звука, поэтому нужно an со связкой: a‿nhonest man.", uz: "honest /ˈɒnɪst/ unli tovush bilan boshlanadi, shuning uchun an ishlatiladi va bog‘lanadi: a‿nhonest man." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-linking-e14", kind: "order", instr: ORDER_Q,
          words: ["Where", "do", "we", "get", "off?"],
          tr: { ru: "Где нам выходить?", uz: "Qayerda tushamiz?" },
          hint: { en: "Question word + do + subject + verb + off.", ru: "Вопросительное слово + do + подлежащее + глагол + off.", uz: "So‘roq so‘zi + do + ega + fe’l + off." },
          why: { en: "Where do we get off? — and the end is linked: “ge-toff”.", ru: "Where do we get off? — а конец сливается: «ге-тоф».", uz: "Where do we get off? — oxiri qo‘shilib aytiladi: “ge-tof”." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-linking-e15", kind: "mc", instr: CHOOSE,
          prompt: "Where do we NOT link sounds?",
          options: ["across a full stop: I'm late. Open the door!", "between pick and it", "between far and away"], answer: 0,
          hint: { en: "A full stop means a short pause.", ru: "Точка означает короткую паузу.", uz: "Nuqta qisqa pauzani bildiradi." },
          why: { en: "We link inside a phrase, not across a full stop or a comma, where we pause.", ru: "Мы связываем слова внутри фразы, но не через точку или запятую, где делаем паузу.", uz: "So‘zlarni ibora ichida bog‘laymiz, pauza qilinadigan nuqta yoki vergul orqali emas." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Do not stop between the words — say each line like one long word.",
          ru: "Послушайте и повторите. Не останавливайтесь между словами — произносите каждую строку как одно длинное слово.",
          uz: "Tinglang va takrorlang. So‘zlar orasida to‘xtamang — har bir qatorni bitta uzun so‘zdek ayting.",
        },
        lines: [
          { voice: "f", text: "Pick it up and put it on the table.", tr: { ru: "Подними это и положи на стол.", uz: "Uni ko‘tar va stol ustiga qo‘y." } },
          { voice: "m", text: "Turn it off and go out.", tr: { ru: "Выключи это и выходи.", uz: "Uni o‘chir va tashqariga chiq." } },
          { voice: "f2", text: "I am at home all evening.", tr: { ru: "Я дома весь вечер.", uz: "Butun kechqurun uydaman." } },
          { voice: "m2", text: "My sister is far away in another city.", tr: { ru: "Моя сестра далеко, в другом городе.", uz: "Opam uzoqda, boshqa shaharda." } },
          { voice: "f", text: "Two eggs and an orange juice, please.", tr: { ru: "Два яйца и апельсиновый сок, пожалуйста.", uz: "Ikkita tuxum va apelsin sharbati, iltimos." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write about your morning routine (50–70 words). Use at least five phrasal verbs or phrases that link: get up, put on, pick up, turn off, go out, an hour, a lot of… Then draw ‿ between the linked words and read it aloud.",
          ru: "Опишите своё утро (50–70 слов). Используйте не меньше пяти фразовых глаголов или выражений со связыванием: get up, put on, pick up, turn off, go out, an hour, a lot of… Потом нарисуйте ‿ между связанными словами и прочитайте текст вслух.",
          uz: "Ertalabki tartibingiz haqida yozing (50–70 so‘z). Kamida beshta bog‘lanadigan frazali fe’l yoki ibora ishlating: get up, put on, pick up, turn off, go out, an hour, a lot of… Keyin bog‘langan so‘zlar orasiga ‿ belgisini chizing va matnni ovoz chiqarib o‘qing.",
        },
        tips: [
          { en: "Look for a consonant at the end of a word and a vowel at the start of the next.", ru: "Ищите согласный в конце слова и гласный в начале следующего.", uz: "So‘z oxiridagi undosh va keyingi so‘z boshidagi unlini qidiring." },
          { en: "Read each sentence slowly first, then faster without stopping.", ru: "Сначала читайте каждое предложение медленно, потом быстрее и без остановок.", uz: "Avval har bir gapni sekin, keyin to‘xtamasdan tezroq o‘qing." },
        ],
        model: "I get up at half past six. First I turn off my alarm and open the window. Then I put on my school uniform and eat an egg and a piece of bread. I always drink a lot of tea. At seven I pick up my bag and go out. The bus takes about an hour, so I listen to English on my phone.",
        modelTr: {
          ru: "Я встаю в половине седьмого. Сначала выключаю будильник и открываю окно. Потом надеваю школьную форму и ем яйцо и кусок хлеба. Я всегда пью много чая. В семь я беру сумку и выхожу. Автобус едет около часа, поэтому я слушаю английский в телефоне.",
          uz: "Men soat olti yarimda turaman. Avval budilnikni o‘chirib, derazani ochaman. Keyin maktab formamni kiyaman va bitta tuxum bilan bir bo‘lak non yeyman. Doim ko‘p choy ichaman. Soat yettida sumkamni olib, uydan chiqaman. Avtobusda taxminan bir soat yuraman, shuning uchun telefonimda ingliz tilini tinglayman.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-linking-q1", kind: "mc", instr: CHOOSE,
        prompt: "In British English, do you pronounce the r in “four eggs”?",
        options: ["yes: /fɔː reɡz/", "no: /fɔː eɡz/"], answer: 0,
        hint: { en: "What sound does eggs start with?", ru: "С какого звука начинается eggs?", uz: "eggs qaysi tovush bilan boshlanadi?" },
        why: { en: "eggs starts with a vowel, so the linking r comes back: four‿eggs.", ru: "eggs начинается с гласного, поэтому связующий r возвращается: four‿eggs.", uz: "eggs unli bilan boshlanadi, shuning uchun bog‘lovchi r qaytadi: four‿eggs." },
      },
      {
        id: "a2-linking-q2", kind: "listen",
        instr: { en: "Listen. Which sentence did you hear?", ru: "Послушайте. Какое предложение вы услышали?", uz: "Tinglang. Qaysi gapni eshitdingiz?" },
        say: "Come in and sit down.",
        prompt: "What did you hear?",
        options: ["Come in and sit down.", "Come on and sit down.", "Come and sit down."], answer: 0,
        hint: { en: "“ku-mi-nand” — three linked words.", ru: "«ка-ми-нэнд» — три слитых слова.", uz: "“ka-mi-nend” — uchta qo‘shilgan so‘z." },
        why: { en: "come‿in‿and: m joins in, n joins and.", ru: "come‿in‿and: m соединяется с in, n — с and.", uz: "come‿in‿and: m in bilan, n and bilan bog‘lanadi." },
      },
      {
        id: "a2-linking-q3", kind: "fill",
        instr: { en: "Write the linking sound: j, w or r.", ru: "Напишите связующий звук: j, w или r.", uz: "Bog‘lovchi tovushni yozing: j, w yoki r." },
        prompt: "“I am” links with the sound /___/.",
        answer: ["j", "/j/", "y"],
        hint: { en: "I ends in /aɪ/.", ru: "I заканчивается на /aɪ/.", uz: "I /aɪ/ bilan tugaydi." },
        why: { en: "After /aɪ/ comes a small /j/: “I-yam”.", ru: "После /aɪ/ появляется маленький /j/: «ай-йэм».", uz: "/aɪ/ dan keyin kichik /j/ keladi: “ay-yem”." },
      },
      {
        id: "a2-linking-q4", kind: "multi",
        instr: { en: "Choose all the phrases that join a consonant to a vowel.", ru: "Выберите все фразы, где согласный соединяется с гласным.", uz: "Undosh unli bilan bog‘lanadigan barcha iboralarni tanlang." },
        prompt: "Which phrases link consonant + vowel?",
        options: ["look at", "get up", "big dog", "black cat", "an egg"], answer: [0, 1, 4],
        hint: { en: "The second word must start with a vowel sound.", ru: "Второе слово должно начинаться с гласного звука.", uz: "Ikkinchi so‘z unli tovush bilan boshlanishi kerak." },
        why: { en: "loo‿kat, ge‿tup, a‿negg. dog and cat start with consonants.", ru: "loo‿kat, ge‿tup, a‿negg. dog и cat начинаются с согласных.", uz: "loo‿kat, ge‿tup, a‿negg. dog va cat undosh bilan boshlanadi." },
      },
      {
        id: "a2-linking-q5", kind: "dict", instr: DICT,
        say: "I am at home all evening.",
        answer: ["I am at home all evening.", "I am at home all evening", "I'm at home all evening."],
        hint: { en: "I‿am‿at: a /j/ link, then m joins at.", ru: "I‿am‿at: связка /j/, затем m соединяется с at.", uz: "I‿am‿at: /j/ bog‘lanishi, keyin m at bilan qo‘shiladi." },
        why: { en: "“I-ya-mat home” — linking makes the first three words one chain.", ru: "«ай-йэ-мэт хоум» — связывание делает первые три слова одной цепочкой.", uz: "“ay-ye-met houm” — bog‘lanish dastlabki uchta so‘zni bitta zanjirga aylantiradi." },
      },
    ],
  },
  {
    id: "a2-schwa", level: "a2", unit: "a2-u17", title: "The schwa and /ʌ/ /ɑː/",
    mins: 15, skills: ["pronunciation", "listening", "vocabulary"],
    goal: {
      en: "You will be able to hear and say the schwa /ə/ — the most common sound in English — in unstressed syllables (about, teacher, doctor), and to tell the short /ʌ/ from the long /ɑː/ (cut — cart, much — March).",
      ru: "Вы научитесь слышать и произносить шва /ə/ — самый частый звук английского языка — в безударных слогах (about, teacher, doctor) и различать краткий /ʌ/ и долгий /ɑː/ (cut — cart, much — March).",
      uz: "Siz ingliz tilidagi eng ko‘p uchraydigan tovush — shva /ə/ ni urg‘usiz bo‘g‘inlarda (about, teacher, doctor) eshitish va aytishni hamda qisqa /ʌ/ ni cho‘ziq /ɑː/ dan farqlashni (cut — cart, much — March) o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "The schwa /ə/: the lazy vowel", ru: "Шва /ə/: «ленивый» гласный", uz: "Shva /ə/: “dangasa” unli" },
        body: {
          en: "The schwa /ə/ is a very short, relaxed “uh” sound. Your mouth and tongue do almost nothing. It is the most common sound in English, and it appears only in UNSTRESSED syllables. Any vowel letter can be a schwa: a in about, er in teacher, or in doctor, o in today, ou in famous, u in Saturday. The spelling does not show it — you have to know where the stress is. If you read the letters one by one, “doc-TOR”, “tea-CHER”, your English sounds foreign. Russian speakers already reduce vowels (молоко sounds like “məla-KO”), so use that habit. Uzbek has no reduction, so Uzbek speakers must practise relaxing the unstressed vowels.",
          ru: "Шва /ə/ — очень короткий расслабленный звук, похожий на безударное «э/а». Рот и язык почти ничего не делают. Это самый частый звук в английском, и он бывает только в БЕЗУДАРНЫХ слогах. Шва может скрываться за любой гласной буквой: a в about, er в teacher, or в doctor, o в today, ou в famous, ur в Saturday. Написание его не показывает — нужно знать, где ударение. Если читать буквы по отдельности, «док-ТОР», «ти-ЧЕР», английский звучит с сильным акцентом. В русском мы тоже редуцируем гласные (молоко звучит как «мəлако») — используйте эту привычку.",
          uz: "Shva /ə/ — juda qisqa, bo‘shashgan “ə” tovushi. Og‘iz va til deyarli harakat qilmaydi. Bu ingliz tilidagi eng ko‘p uchraydigan tovush va u faqat URG‘USIZ bo‘g‘inlarda keladi. Har qanday unli harf shva bo‘lishi mumkin: about dagi a, teacher dagi er, doctor dagi or, today dagi o, famous dagi ou, Saturday dagi ur. Yozuv buni ko‘rsatmaydi — urg‘u qayerda ekanini bilish kerak. O‘zbek tilida unlilar yozilganidek o‘qiladi va qisqarmaydi, shuning uchun “dok-TOR”, “ti-CHER” deb aytish odatiy xato. Urg‘usiz unlilarni bo‘shashtirib aytishni mashq qiling.",
        },
        rules: [
          { en: "Stressed syllable = full, clear vowel. Unstressed syllable = often /ə/.", ru: "Ударный слог — полный, чёткий гласный. Безударный — часто /ə/.", uz: "Urg‘uli bo‘g‘in — to‘liq, aniq unli. Urg‘usiz bo‘g‘in — ko‘pincha /ə/." },
          { en: "about /əˈbaʊt/ · banana /bəˈnɑːnə/ · today /təˈdeɪ/ · computer /kəmˈpjuːtə/", ru: "about /əˈbaʊt/ · banana /bəˈnɑːnə/ · today /təˈdeɪ/ · computer /kəmˈpjuːtə/", uz: "about /əˈbaʊt/ · banana /bəˈnɑːnə/ · today /təˈdeɪ/ · computer /kəmˈpjuːtə/" },
          { en: "-er, -or, -ar at the end in British English = /ə/: teacher, doctor, sugar.", ru: "-er, -or, -ar на конце в британском английском = /ə/: teacher, doctor, sugar.", uz: "Britaniya inglizchasida oxiridagi -er, -or, -ar = /ə/: teacher, doctor, sugar." },
          { en: "Never put a schwa in the stressed syllable: baNAna, not “bəNəna”.", ru: "Никогда не ставьте шва в ударный слог: baNAna, а не «бəНəна».", uz: "Urg‘uli bo‘g‘inga hech qachon shva qo‘ymang: baNAna, “bəNəna” emas." },
        ],
        pattern: "ba-NA-na = /bə ˈnɑː nə/ · DOC-tor = /ˈdɒk tə/",
      },
      {
        t: "explain",
        head: { en: "Short /ʌ/ and long /ɑː/", ru: "Краткий /ʌ/ и долгий /ɑː/", uz: "Qisqa /ʌ/ va cho‘ziq /ɑː/" },
        body: {
          en: "/ʌ/ is short and quick, with the mouth half open — like a short Russian or Uzbek “a” said fast: cut, much, sun, cup. It is often spelt u or o: love, mother, money, come, son. /ɑː/ is long, with the mouth wide open and the tongue low — like the “aaah” you say at the doctor: car, park, father, March. In British English it is often spelt ar, and the r is silent. So in cut /kʌt/ and cart /kɑːt/ the only difference is the LENGTH and openness of the vowel. If you make cut long, people hear cart; if you say cup as /kɑːp/, they hear carp — a kind of fish!",
          ru: "/ʌ/ — краткий и быстрый, рот приоткрыт — похож на короткое русское «а», сказанное быстро: cut, much, sun, cup. Часто пишется через u или o: love, mother, money, come, son. /ɑː/ — долгий, рот широко открыт, язык низко — как «а-а-а», которое говорят у врача: car, park, father, March. В британском английском он часто пишется ar, а r не читается. Поэтому в cut /kʌt/ и cart /kɑːt/ разница только в ДЛИНЕ и открытости гласного. Если сказать cut долго, услышат cart; если сказать cup как /kɑːp/, услышат carp — карп, рыба!",
          uz: "/ʌ/ — qisqa va tez, og‘iz yarim ochiq — tez aytilgan qisqa “a” ga o‘xshaydi: cut, much, sun, cup. Ko‘pincha u yoki o harfi bilan yoziladi: love, mother, money, come, son. /ɑː/ — cho‘ziq, og‘iz keng ochiq, til pastda — shifokor oldida aytiladigan “a-a-a” kabi: car, park, father, March. Britaniya inglizchasida u ko‘pincha ar bilan yoziladi va r o‘qilmaydi. Shuning uchun cut /kʌt/ va cart /kɑːt/ orasidagi yagona farq — unlining UZUNLIGI va ochiqligi. cut ni cho‘zib aytsangiz, cart deb eshitishadi; cup ni /kɑːp/ desangiz, carp — zog‘ora baliq deb eshitishadi!",
        },
        rules: [
          { en: "/ʌ/ — short: cut, much, hut, cup, come, love, money, brother, London.", ru: "/ʌ/ — краткий: cut, much, hut, cup, come, love, money, brother, London.", uz: "/ʌ/ — qisqa: cut, much, hut, cup, come, love, money, brother, London." },
          { en: "/ɑː/ — long: cart, March, heart, car, park, father, class, calm.", ru: "/ɑː/ — долгий: cart, March, heart, car, park, father, class, calm.", uz: "/ɑː/ — cho‘ziq: cart, March, heart, car, park, father, class, calm." },
          { en: "Minimal pairs: cut — cart · much — March · hut — heart · come — calm.", ru: "Минимальные пары: cut — cart · much — March · hut — heart · come — calm.", uz: "Minimal juftliklar: cut — cart · much — March · hut — heart · come — calm." },
          { en: "Do not read o in come, love, mother as /ɒ/: it is /ʌ/.", ru: "Не читайте o в come, love, mother как /ɒ/ («о»): это /ʌ/.", uz: "come, love, mother dagi o ni /ɒ/ (“o”) deb o‘qimang: bu /ʌ/." },
        ],
        pattern: "cut /kʌt/ (short) ↔ cart /kɑːt/ (long)",
      },
      {
        t: "examples",
        items: [
          { en: "Tell me about your weekend.", tr: { ru: "Расскажи мне о своих выходных.", uz: "Dam olish kunlaring haqida gapirib ber." }, hl: "about" },
          {
            en: "My mother is a doctor.", tr: { ru: "Моя мама — врач.", uz: "Onam shifokor." }, hl: "doctor",
            note: { en: "DOC-tə: the or at the end is a schwa.", ru: "DOC-tə: or в конце — шва.", uz: "DOC-tə: oxiridagi or — shva." },
          },
          { en: "Our teacher is from London.", tr: { ru: "Наш учитель из Лондона.", uz: "O‘qituvchimiz Londondan." }, hl: "teacher" },
          {
            en: "I bought a banana and a lemon.", tr: { ru: "Я купил банан и лимон.", uz: "Men bitta banan va bitta limon sotib oldim." }, hl: "banana",
            note: { en: "Two schwas: /bəˈnɑːnə/. Only the middle a is clear.", ru: "Две шва: /bəˈnɑːnə/. Чётко звучит только средняя a.", uz: "Ikkita shva: /bəˈnɑːnə/. Faqat o‘rtadagi a aniq aytiladi." },
          },
          { en: "The computer is on the desk.", tr: { ru: "Компьютер стоит на столе.", uz: "Kompyuter stol ustida." }, hl: "computer" },
          { en: "We have a test today.", tr: { ru: "Сегодня у нас тест.", uz: "Bugun bizda test bor." }, hl: "today" },
          { en: "Cut the bread, please.", tr: { ru: "Нарежь хлеб, пожалуйста.", uz: "Iltimos, nonni kes." }, hl: "Cut" },
          { en: "Park the car near the gate.", tr: { ru: "Поставь машину у ворот.", uz: "Mashinani darvoza yonida qo‘y." }, hl: "Park the car" },
          { en: "I don't have much money.", tr: { ru: "У меня не так много денег.", uz: "Pulim unchalik ko‘p emas." }, hl: "much money" },
          {
            en: "My birthday is in March.", tr: { ru: "Мой день рождения в марте.", uz: "Tug‘ilgan kunim mart oyida." }, hl: "March",
            note: { en: "Long /ɑː/, silent r: /mɑːtʃ/.", ru: "Долгий /ɑː/, r не читается: /mɑːtʃ/.", uz: "Cho‘ziq /ɑː/, r o‘qilmaydi: /mɑːtʃ/." },
          },
          { en: "My brother loves his garden.", tr: { ru: "Мой брат любит свой сад.", uz: "Akam bog‘ini yaxshi ko‘radi." }, hl: "brother loves" },
          { en: "Can I have a cup of tea?", tr: { ru: "Можно мне чашку чая?", uz: "Bir piyola choy bera olasizmi?" }, hl: "cup" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "about", ipa: "/əˈbaʊt/", pos: "preposition", def: { en: "on the subject of; first a = schwa", ru: "о, про; первая a = шва", uz: "haqida; birinchi a = shva" }, tr: { ru: "о, про", uz: "haqida" }, ex: "This book is about Samarkand.", exTr: { ru: "Эта книга о Самарканде.", uz: "Bu kitob Samarqand haqida." } },
          { w: "banana", ipa: "/bəˈnɑːnə/", pos: "noun", def: { en: "a long yellow fruit; schwa – long a – schwa", ru: "длинный жёлтый фрукт; шва – долгое a – шва", uz: "uzun sariq meva; shva – cho‘ziq a – shva" }, tr: { ru: "банан", uz: "banan" }, ex: "Monkeys love bananas.", exTr: { ru: "Обезьяны любят бананы.", uz: "Maymunlar bananni yaxshi ko‘radi." } },
          { w: "teacher", ipa: "/ˈtiːtʃə/", pos: "noun", def: { en: "a person who teaches; -er = /ə/", ru: "учитель; -er = /ə/", uz: "o‘qituvchi; -er = /ə/" }, tr: { ru: "учитель", uz: "o‘qituvchi" }, ex: "Our teacher speaks three languages.", exTr: { ru: "Наш учитель говорит на трёх языках.", uz: "O‘qituvchimiz uch tilda gapiradi." } },
          { w: "doctor", ipa: "/ˈdɒktə/", pos: "noun", def: { en: "a person who helps ill people; -or = /ə/", ru: "врач; -or = /ə/", uz: "shifokor; -or = /ə/" }, tr: { ru: "врач", uz: "shifokor" }, ex: "You should see a doctor.", exTr: { ru: "Тебе стоит сходить к врачу.", uz: "Shifokorga ko‘rinishing kerak." } },
          { w: "computer", ipa: "/kəmˈpjuːtə/", pos: "noun", def: { en: "a machine for work and the internet; two schwas", ru: "компьютер; две шва", uz: "kompyuter; ikkita shva" }, tr: { ru: "компьютер", uz: "kompyuter" }, ex: "My computer is very slow.", exTr: { ru: "Мой компьютер очень медленный.", uz: "Kompyuterim juda sekin." } },
          { w: "today", ipa: "/təˈdeɪ/", pos: "adverb", def: { en: "on this day; to = /tə/", ru: "сегодня; to = /tə/", uz: "bugun; to = /tə/" }, tr: { ru: "сегодня", uz: "bugun" }, ex: "It's sunny today.", exTr: { ru: "Сегодня солнечно.", uz: "Bugun quyoshli." } },
          { w: "cut", ipa: "/kʌt/", pos: "verb", def: { en: "to make pieces with a knife; short /ʌ/", ru: "резать ножом; краткий /ʌ/", uz: "pichoq bilan kesmoq; qisqa /ʌ/" }, tr: { ru: "резать", uz: "kesmoq" }, ex: "Cut the cake into eight pieces.", exTr: { ru: "Разрежь торт на восемь кусков.", uz: "Tortni sakkiz bo‘lakka kes." } },
          { w: "cart", ipa: "/kɑːt/", pos: "noun", def: { en: "a small vehicle you push or a horse pulls; long /ɑː/", ru: "тележка или повозка; долгий /ɑː/", uz: "arava yoki aravacha; cho‘ziq /ɑː/" }, tr: { ru: "тележка, повозка", uz: "arava" }, ex: "The old man sold melons from a cart.", exTr: { ru: "Старик продавал дыни с повозки.", uz: "Chol aravadan qovun sotardi." } },
          { w: "much", ipa: "/mʌtʃ/", pos: "determiner", def: { en: "a lot of (with uncountable nouns); short /ʌ/", ru: "много (с неисчисляемыми); краткий /ʌ/", uz: "ko‘p (sanalmaydigan otlar bilan); qisqa /ʌ/" }, tr: { ru: "много", uz: "ko‘p" }, ex: "How much is this?", exTr: { ru: "Сколько это стоит?", uz: "Bu qancha turadi?" } },
          { w: "March", ipa: "/mɑːtʃ/", pos: "noun", def: { en: "the third month; long /ɑː/, silent r", ru: "третий месяц, март; долгий /ɑː/, r не читается", uz: "uchinchi oy, mart; cho‘ziq /ɑː/, r o‘qilmaydi" }, tr: { ru: "март", uz: "mart" }, ex: "Navruz is in March.", exTr: { ru: "Навруз — в марте.", uz: "Navro‘z mart oyida." } },
          { w: "cup", ipa: "/kʌp/", pos: "noun", def: { en: "a small bowl with a handle for drinks; short /ʌ/", ru: "чашка; краткий /ʌ/", uz: "piyola, chashka; qisqa /ʌ/" }, tr: { ru: "чашка", uz: "chashka" }, ex: "This cup is from Rishtan.", exTr: { ru: "Эта чашка из Риштана.", uz: "Bu chashka Rishtondan." } },
          { w: "heart", ipa: "/hɑːt/", pos: "noun", def: { en: "the organ that pumps blood; long /ɑː/", ru: "сердце; долгий /ɑː/", uz: "yurak; cho‘ziq /ɑː/" }, tr: { ru: "сердце", uz: "yurak" }, ex: "Her heart was beating fast.", exTr: { ru: "Её сердце быстро билось.", uz: "Uning yuragi tez urardi." } },
          { w: "schwa", ipa: "/ʃwɑː/", pos: "noun", def: { en: "the short, relaxed vowel /ə/ in unstressed syllables", ru: "краткий расслабленный гласный /ə/ в безударных слогах", uz: "urg‘usiz bo‘g‘inlardagi qisqa, bo‘shashgan /ə/ unlisi" }, tr: { ru: "шва", uz: "shva" }, ex: "The word sofa ends in a schwa.", exTr: { ru: "Слово sofa заканчивается на шва.", uz: "sofa so‘zi shva bilan tugaydi." } },
        ],
      },
      {
        t: "listen", title: "A trip to the market",
        intro: {
          en: "Dilnoza's mother asks her to go to the market. Listen for the short /ʌ/ (cup, butter, much) and the long /ɑː/ (far, car, park).",
          ru: "Мама просит Дилнозу сходить на рынок. Слушайте краткий /ʌ/ (cup, butter, much) и долгий /ɑː/ (far, car, park).",
          uz: "Dilnozaning onasi undan bozorga borib kelishni so‘raydi. Qisqa /ʌ/ (cup, butter, much) va cho‘ziq /ɑː/ (far, car, park) ga quloq soling.",
        },
        lines: [
          { who: "Mum", voice: "f", text: "Dilnoza, can you go to the market for me?", tr: { ru: "Дилноза, можешь сходить для меня на рынок?", uz: "Dilnoza, men uchun bozorga borib kela olasanmi?" } },
          { who: "Dilnoza", voice: "f2", text: "Of course. What do we need?", tr: { ru: "Конечно. Что нам нужно?", uz: "Albatta. Bizga nima kerak?" } },
          { who: "Mum", voice: "f", text: "Six bananas, two lemons and some butter.", tr: { ru: "Шесть бананов, два лимона и немного масла.", uz: "Oltita banan, ikkita limon va ozgina sariyog‘." } },
          { who: "Mum", voice: "f", text: "And a new cup for your father. He broke his cup this morning.", tr: { ru: "И новую чашку для папы. Он разбил свою чашку сегодня утром.", uz: "Dadang uchun yangi chashka ham ol. U bugun ertalab chashkasini sindirib qo‘ydi." } },
          { who: "Dilnoza", voice: "f2", text: "Is it far? Can I take the car?", tr: { ru: "Это далеко? Можно взять машину?", uz: "Uzoqmi? Mashinani olsam bo‘ladimi?" } },
          { who: "Mum", voice: "f", text: "No, it isn't far. Walk across the park. It's only ten minutes.", tr: { ru: "Нет, это недалеко. Иди через парк. Всего десять минут.", uz: "Yo‘q, uzoq emas. Park orqali piyoda bor. Atigi o‘n daqiqa." } },
          { who: "Dilnoza", voice: "f2", text: "OK. Have we got enough money?", tr: { ru: "Хорошо. Нам хватит денег?", uz: "Mayli. Pulimiz yetadimi?" } },
          { who: "Mum", voice: "f", text: "Yes. Take the money from my bag. Thank you, my love!", tr: { ru: "Да. Возьми деньги из моей сумки. Спасибо, милая!", uz: "Ha. Pulni sumkamdan ol. Rahmat, jonim!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "doctor /ˈdɒktɒr/", right: "doctor /ˈdɒktə/",
            why: { en: "Do not read the letters. The unstressed -or is a schwa, and in British English the r is silent.", ru: "Не читайте по буквам. Безударное -or — это шва, а r в британском английском не читается.", uz: "Harfma-harf o‘qimang. Urg‘usiz -or — shva, Britaniya inglizchasida r o‘qilmaydi." },
          },
          {
            wrong: "banana /baˈnana/", right: "banana /bəˈnɑːnə/",
            why: { en: "Only the stressed middle a is a full vowel. The first and last a are schwas.", ru: "Полный гласный — только ударная средняя a. Первая и последняя a — шва.", uz: "Faqat urg‘uli o‘rtadagi a to‘liq unli. Birinchi va oxirgi a — shva." },
          },
          {
            wrong: "teacher /ˈtiːtʃer/", right: "teacher /ˈtiːtʃə/",
            why: { en: "-er at the end of a word is just /ə/ in British English — no “e”, no r.", ru: "-er в конце слова в британском английском — просто /ə/: без «е» и без r.", uz: "Britaniya inglizchasida so‘z oxiridagi -er — shunchaki /ə/: “e” ham, r ham yo‘q." },
          },
          {
            wrong: "Can I have a /kɑːp/ of tea?", right: "Can I have a cup /kʌp/ of tea?",
            why: { en: "A long /ɑː/ changes the word: /kɑːp/ is carp, a fish. cup has a short /ʌ/.", ru: "Долгий /ɑː/ меняет слово: /kɑːp/ — это carp, карп. В cup краткий /ʌ/.", uz: "Cho‘ziq /ɑː/ so‘zni o‘zgartiradi: /kɑːp/ — bu carp, zog‘ora baliq. cup da qisqa /ʌ/." },
          },
          {
            wrong: "My mother /ˈmɒðer/ loves /lɒvz/ money /ˈmɒni/.", right: "My mother /ˈmʌðə/ loves /lʌvz/ money /ˈmʌni/.",
            why: { en: "In many common words the letter o is /ʌ/, not /ɒ/: mother, love, money, come, son, London.", ru: "Во многих частых словах буква o читается как /ʌ/, а не /ɒ/: mother, love, money, come, son, London.", uz: "Ko‘p uchraydigan so‘zlarda o harfi /ɒ/ emas, /ʌ/ deb o‘qiladi: mother, love, money, come, son, London." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-schwa-e1", kind: "mc", instr: CHOOSE,
          prompt: "Where is the schwa in about /əˈbaʊt/?",
          options: ["in the first syllable: a-", "in the second syllable: -bout"], answer: 0,
          hint: { en: "The schwa is never stressed. Where is the stress?", ru: "Шва никогда не бывает ударной. Где ударение?", uz: "Shva hech qachon urg‘uli bo‘lmaydi. Urg‘u qayerda?" },
          why: { en: "a-BOUT: the stress is on -bout, so the first a is a schwa /ə/.", ru: "a-BOUT: ударение на -bout, поэтому первая a — шва /ə/.", uz: "a-BOUT: urg‘u -bout da, shuning uchun birinchi a — shva /ə/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-schwa-e2", kind: "multi",
          instr: { en: "Choose all the words with a schwa /ə/.", ru: "Выберите все слова со шва /ə/.", uz: "Shva /ə/ bor barcha so‘zlarni tanlang." },
          prompt: "Which words have a schwa?",
          options: ["teacher", "cat", "doctor", "sun", "computer", "bed"], answer: [0, 2, 4],
          hint: { en: "A schwa needs an unstressed syllable — so the word needs at least two syllables.", ru: "Шва бывает в безударном слоге — значит, в слове должно быть хотя бы два слога.", uz: "Shva urg‘usiz bo‘g‘inda bo‘ladi — demak, so‘zda kamida ikki bo‘g‘in bo‘lishi kerak." },
          why: { en: "TEA-chə, DOC-tə, kəm-PU-tə. cat, sun and bed have one stressed syllable — no schwa.", ru: "TEA-chə, DOC-tə, kəm-PU-tə. В cat, sun и bed один ударный слог — шва нет.", uz: "TEA-chə, DOC-tə, kəm-PU-tə. cat, sun va bed da bitta urg‘uli bo‘g‘in — shva yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-schwa-e3", kind: "mc", instr: CHOOSE,
          prompt: "How many schwas are there in banana?",
          options: ["one", "two", "three"], answer: 1,
          wrong: { 2: { en: "The stressed middle a is a full /ɑː/, never a schwa.", ru: "Ударная средняя a — полный /ɑː/, а не шва.", uz: "Urg‘uli o‘rtadagi a — to‘liq /ɑː/, shva emas." } },
          hint: { en: "ba-NA-na: which syllable is stressed?", ru: "ba-NA-na: какой слог ударный?", uz: "ba-NA-na: qaysi bo‘g‘in urg‘uli?" },
          why: { en: "/bəˈnɑːnə/: the first and the last a are schwas; the middle one is stressed.", ru: "/bəˈnɑːnə/: первая и последняя a — шва; средняя — ударная.", uz: "/bəˈnɑːnə/: birinchi va oxirgi a — shva; o‘rtadagisi urg‘uli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-schwa-e4", kind: "match",
          instr: { en: "Match each word with the letters that make the schwa.", ru: "Соедините каждое слово с буквами, которые дают шва.", uz: "Har bir so‘zni shva hosil qiluvchi harflar bilan moslang." },
          pairs: [
            { en: "about", m: { en: "the letter a at the start", ru: "буква a в начале", uz: "boshidagi a harfi" } },
            { en: "doctor", m: { en: "the letters or", ru: "буквы or", uz: "or harflari" } },
            { en: "teacher", m: { en: "the letters er", ru: "буквы er", uz: "er harflari" } },
            { en: "famous", m: { en: "the letters ou", ru: "буквы ou", uz: "ou harflari" } },
            { en: "lemon", m: { en: "the letter o", ru: "буква o", uz: "o harfi" } },
          ],
          hint: { en: "Find the unstressed syllable in each word.", ru: "Найдите безударный слог в каждом слове.", uz: "Har bir so‘zdagi urg‘usiz bo‘g‘inni toping." },
          why: { en: "/əˈbaʊt/, /ˈdɒktə/, /ˈtiːtʃə/, /ˈfeɪməs/, /ˈlemən/ — five different spellings, one sound.", ru: "/əˈbaʊt/, /ˈdɒktə/, /ˈtiːtʃə/, /ˈfeɪməs/, /ˈlemən/ — пять разных написаний, один звук.", uz: "/əˈbaʊt/, /ˈdɒktə/, /ˈtiːtʃə/, /ˈfeɪməs/, /ˈlemən/ — beshta turli yozuv, bitta tovush." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-schwa-e5", kind: "fill",
          instr: { en: "Write the name of the sound.", ru: "Напишите название звука.", uz: "Tovush nomini yozing." },
          prompt: "The most common vowel sound in English, /ə/, is called the ___.",
          answer: ["schwa"],
          hint: { en: "It is a short word that starts with sch-.", ru: "Короткое слово, начинается с sch-.", uz: "sch- bilan boshlanadigan qisqa so‘z." },
          why: { en: "schwa /ʃwɑː/ — the relaxed vowel in unstressed syllables.", ru: "schwa /ʃwɑː/ — расслабленный гласный в безударных слогах.", uz: "schwa /ʃwɑː/ — urg‘usiz bo‘g‘inlardagi bo‘shashgan unli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-schwa-e6", kind: "listen",
          instr: { en: "Listen. Which word did you hear?", ru: "Послушайте. Какое слово вы услышали?", uz: "Tinglang. Qaysi so‘zni eshitdingiz?" },
          say: "The word is cart.",
          prompt: "Which word did you hear?",
          options: ["cut /kʌt/", "cart /kɑːt/"], answer: 1,
          hint: { en: "Short or long vowel?", ru: "Краткий или долгий гласный?", uz: "Qisqa unlimi yoki cho‘ziq?" },
          why: { en: "cart has a long, open /ɑː/. cut is short.", ru: "В cart долгий открытый /ɑː/. cut — краткий.", uz: "cart da cho‘ziq, ochiq /ɑː/. cut — qisqa." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-schwa-e7", kind: "listen",
          instr: { en: "Listen. Which word did you hear?", ru: "Послушайте. Какое слово вы услышали?", uz: "Tinglang. Qaysi so‘zni eshitdingiz?" },
          say: "The word is much.",
          prompt: "Which word did you hear?",
          options: ["much /mʌtʃ/", "March /mɑːtʃ/"], answer: 0,
          hint: { en: "Short or long vowel?", ru: "Краткий или долгий гласный?", uz: "Qisqa unlimi yoki cho‘ziq?" },
          why: { en: "much has a short /ʌ/. March has a long /ɑː/.", ru: "В much краткий /ʌ/. В March — долгий /ɑː/.", uz: "much da qisqa /ʌ/. March da — cho‘ziq /ɑː/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-schwa-e8", kind: "listen",
          instr: { en: "Listen. Which word did you hear?", ru: "Послушайте. Какое слово вы услышали?", uz: "Tinglang. Qaysi so‘zni eshitdingiz?" },
          say: "The word is heart.",
          prompt: "Which word did you hear?",
          options: ["hut /hʌt/", "heart /hɑːt/"], answer: 1,
          hint: { en: "Short or long vowel?", ru: "Краткий или долгий гласный?", uz: "Qisqa unlimi yoki cho‘ziq?" },
          why: { en: "heart /hɑːt/ — long. The ea spelling is unusual, but the sound is the same as in car.", ru: "heart /hɑːt/ — долгий. Написание ea необычное, но звук тот же, что в car.", uz: "heart /hɑːt/ — cho‘ziq. ea yozuvi g‘ayrioddiy, lekin tovush car dagi bilan bir xil." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-schwa-e9", kind: "multi",
          instr: { en: "Choose all the words with the short /ʌ/.", ru: "Выберите все слова с кратким /ʌ/.", uz: "Qisqa /ʌ/ bor barcha so‘zlarni tanlang." },
          prompt: "Which words have /ʌ/?",
          options: ["sun", "car", "money", "father", "mother", "park"], answer: [0, 2, 4],
          hint: { en: "Two of them are spelt with o!", ru: "Два из них пишутся через o!", uz: "Ulardan ikkitasi o bilan yoziladi!" },
          why: { en: "sun /sʌn/, money /ˈmʌni/, mother /ˈmʌðə/. car, father, park have the long /ɑː/.", ru: "sun /sʌn/, money /ˈmʌni/, mother /ˈmʌðə/. В car, father, park — долгий /ɑː/.", uz: "sun /sʌn/, money /ˈmʌni/, mother /ˈmʌðə/. car, father, park da — cho‘ziq /ɑː/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-schwa-e10", kind: "listen", instr: LISTEN,
          say: "Six bananas, two lemons and some butter.",
          prompt: "How many bananas does Dilnoza need to buy?",
          options: ["six", "two", "ten"], answer: 0,
          hint: { en: "Listen for the number before bananas.", ru: "Слушайте число перед bananas.", uz: "bananas dan oldingi songa quloq soling." },
          why: { en: "Six bananas /bəˈnɑːnəz/; two is the number of lemons.", ru: "Six bananas /bəˈnɑːnəz/; two — это количество лимонов.", uz: "Six bananas /bəˈnɑːnəz/; two — limonlar soni." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-schwa-e11", kind: "listen", instr: LISTEN,
          say: "No, it isn't far. Walk across the park. It's only ten minutes.",
          prompt: "How will Dilnoza get to the market?",
          options: ["on foot, across the park", "by car", "by bus"], answer: 0,
          wrong: { 1: { en: "She asked about the car, but Mum said no.", ru: "Она спросила про машину, но мама сказала «нет».", uz: "U mashina haqida so‘radi, lekin onasi “yo‘q” dedi." } },
          hint: { en: "Listen for walk and park.", ru: "Слушайте walk и park.", uz: "walk va park ga quloq soling." },
          why: { en: "Walk across the park — far, park and car all have the long /ɑː/.", ru: "Walk across the park — в far, park и car долгий /ɑː/.", uz: "Walk across the park — far, park va car da cho‘ziq /ɑː/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-schwa-e12", kind: "fix", instr: FIX,
          sentence: "Can I have a carp of tea, please?", at: 4, answer: ["cup"],
          hint: { en: "You drink tea from it — short vowel.", ru: "Из этого пьют чай — краткий гласный.", uz: "Undan choy ichiladi — qisqa unli." },
          why: { en: "a cup /kʌp/ of tea. carp /kɑːp/ is a fish — the long vowel changes the word.", ru: "a cup /kʌp/ of tea. carp /kɑːp/ — это рыба: долгий гласный меняет слово.", uz: "a cup /kʌp/ of tea. carp /kɑːp/ — baliq: cho‘ziq unli so‘zni o‘zgartiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-schwa-e13", kind: "fix", instr: FIX,
          sentence: "Navruz is in much, on the twenty-first.", at: 3, answer: ["March"],
          hint: { en: "A month with a long /ɑː/.", ru: "Месяц с долгим /ɑː/.", uz: "Cho‘ziq /ɑː/ li oy." },
          why: { en: "Navruz is in March /mɑːtʃ/. much /mʌtʃ/ is short and means “a lot”.", ru: "Navruz is in March /mɑːtʃ/. much /mʌtʃ/ — краткое, значит «много».", uz: "Navruz is in March /mɑːtʃ/. much /mʌtʃ/ — qisqa, “ko‘p” degani." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-schwa-e14", kind: "order", instr: ORDER_Q,
          words: ["How", "much", "money", "does", "your", "brother", "need?"],
          tr: { ru: "Сколько денег нужно твоему брату?", uz: "Akangga qancha pul kerak?" },
          hint: { en: "How much + noun + does + subject + verb?", ru: "How much + существительное + does + подлежащее + глагол?", uz: "How much + ot + does + ega + fe’l?" },
          why: { en: "How much money does your brother need? — four /ʌ/ sounds: much, money, does, brother.", ru: "How much money does your brother need? — четыре звука /ʌ/: much, money, does, brother.", uz: "How much money does your brother need? — to‘rtta /ʌ/ tovushi: much, money, does, brother." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-schwa-e15", kind: "dict", instr: DICT,
          say: "My mother is a doctor in Tashkent.",
          answer: ["My mother is a doctor in Tashkent.", "My mother is a doctor in Tashkent"],
          hint: { en: "mother /ˈmʌðə/ and doctor /ˈdɒktə/ both end in a schwa.", ru: "mother /ˈmʌðə/ и doctor /ˈdɒktə/ оба заканчиваются на шва.", uz: "mother /ˈmʌðə/ va doctor /ˈdɒktə/ ikkalasi shva bilan tugaydi." },
          why: { en: "The schwas: moth-ə, ə (a), doc-tə. You hear /ə/ three times.", ru: "Шва: moth-ə, ə (a), doc-tə. /ə/ звучит три раза.", uz: "Shvalar: moth-ə, ə (a), doc-tə. /ə/ uch marta eshitiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-schwa-e16", kind: "mc",
          instr: { en: "Find the odd one out.", ru: "Найдите лишнее.", uz: "Ortiqchasini toping." },
          prompt: "Which word has a DIFFERENT vowel sound?",
          options: ["love", "money", "father", "son"], answer: 2,
          hint: { en: "Three of them have the short /ʌ/.", ru: "В трёх из них краткий /ʌ/.", uz: "Ulardan uchtasida qisqa /ʌ/." },
          why: { en: "love, money, son have /ʌ/. father has the long /ɑː/.", ru: "В love, money, son — /ʌ/. В father — долгий /ɑː/.", uz: "love, money, son da — /ʌ/. father da — cho‘ziq /ɑː/." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Keep the unstressed vowels short and lazy (/ə/), make /ʌ/ quick and /ɑː/ long.",
          ru: "Послушайте и повторите. Безударные гласные — коротко и «лениво» (/ə/), /ʌ/ — быстро, /ɑː/ — протяжно.",
          uz: "Tinglang va takrorlang. Urg‘usiz unlilarni qisqa va bo‘shashgan (/ə/), /ʌ/ ni tez, /ɑː/ ni cho‘zib ayting.",
        },
        lines: [
          { voice: "f", text: "a banana, a lemon and a tomato", tr: { ru: "банан, лимон и помидор", uz: "banan, limon va pomidor" } },
          { voice: "m", text: "My brother is a doctor in London.", tr: { ru: "Мой брат — врач в Лондоне.", uz: "Akam Londonda shifokor." } },
          { voice: "f2", text: "Cut the cake, then park the car.", tr: { ru: "Разрежь торт, потом поставь машину.", uz: "Tortni kes, keyin mashinani qo‘y." } },
          { voice: "m2", text: "Not much in March, but a lot in summer.", tr: { ru: "В марте немного, зато летом много.", uz: "Martda ko‘p emas, lekin yozda ko‘p." } },
          { voice: "f", text: "My mother loves a cup of tea after dinner.", tr: { ru: "Моя мама любит выпить чашку чая после ужина.", uz: "Onam kechki ovqatdan keyin bir chashka choy ichishni yaxshi ko‘radi." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write about your family and their jobs (50–70 words). Use at least six words with a schwa (teacher, doctor, mother, computer, about…) and three words with /ʌ/ or /ɑː/. Then underline every schwa and read the text aloud.",
          ru: "Напишите о своей семье и о том, кем работают её члены (50–70 слов). Используйте не меньше шести слов со шва (teacher, doctor, mother, computer, about…) и три слова с /ʌ/ или /ɑː/. Потом подчеркните все шва и прочитайте текст вслух.",
          uz: "Oilangiz va ularning kasblari haqida yozing (50–70 so‘z). Kamida oltita shvali so‘z (teacher, doctor, mother, computer, about…) va /ʌ/ yoki /ɑː/ li uchta so‘z ishlating. Keyin barcha shvalarning tagiga chizing va matnni ovoz chiqarib o‘qing.",
        },
        tips: [
          { en: "Jobs ending in -er and -or are full of schwas: teacher, driver, doctor, actor.", ru: "Профессии на -er и -or полны шва: teacher, driver, doctor, actor.", uz: "-er va -or bilan tugaydigan kasblar shvaga to‘la: teacher, driver, doctor, actor." },
          { en: "Check the stress in a dictionary — the schwa is never in the stressed syllable.", ru: "Проверьте ударение по словарю — шва никогда не бывает в ударном слоге.", uz: "Urg‘uni lug‘atdan tekshiring — shva hech qachon urg‘uli bo‘g‘inda bo‘lmaydi." },
        ],
        model: "There are five people in my family. My father is a computer engineer, and my mother is a doctor at a hospital in the centre of Tashkent. My brother Aziz is a teacher of English. My sister is at university; she wants to be a lawyer. I love my family very much. In summer we often have dinner together in our garden.",
        modelTr: {
          ru: "В моей семье пять человек. Мой отец — инженер-программист, а мама — врач в больнице в центре Ташкента. Мой брат Азиз — учитель английского. Сестра учится в университете; она хочет стать юристом. Я очень люблю свою семью. Летом мы часто ужинаем все вместе в нашем саду.",
          uz: "Oilamizda besh kishi bor. Dadam kompyuter muhandisi, onam esa Toshkent markazidagi shifoxonada shifokor. Akam Aziz ingliz tili o‘qituvchisi. Opam universitetda o‘qiydi; u huquqshunos bo‘lmoqchi. Men oilamni juda yaxshi ko‘raman. Yozda ko‘pincha bog‘imizda birga kechki ovqat qilamiz.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-schwa-q1", kind: "mc", instr: CHOOSE,
        prompt: "computer — which syllable is stressed?",
        options: ["1st syllable: COM-pu-ter", "2nd syllable: com-PU-ter", "3rd syllable: com-pu-TER"], answer: 1,
        hint: { en: "The other two syllables are schwas: /kəmˈpjuːtə/.", ru: "Два других слога — шва: /kəmˈpjuːtə/.", uz: "Qolgan ikki bo‘g‘in — shva: /kəmˈpjuːtə/." },
        why: { en: "kəm-PU-tə: the stress is on -pu-, and the first and last syllables have a schwa.", ru: "kəm-PU-tə: ударение на -pu-, а в первом и последнем слогах шва.", uz: "kəm-PU-tə: urg‘u -pu- da, birinchi va oxirgi bo‘g‘inlarda shva." },
      },
      {
        id: "a2-schwa-q2", kind: "multi",
        instr: { en: "Choose all the words with a schwa /ə/.", ru: "Выберите все слова со шва /ə/.", uz: "Shva /ə/ bor barcha so‘zlarni tanlang." },
        prompt: "Which words have a schwa?",
        options: ["sofa", "dog", "address", "sun"], answer: [0, 2],
        hint: { en: "Look for words with an unstressed syllable.", ru: "Ищите слова с безударным слогом.", uz: "Urg‘usiz bo‘g‘inli so‘zlarni qidiring." },
        why: { en: "SO-fə /ˈsəʊfə/ and ə-DRESS /əˈdres/. dog and sun have one stressed syllable.", ru: "SO-fə /ˈsəʊfə/ и ə-DRESS /əˈdres/. В dog и sun один ударный слог.", uz: "SO-fə /ˈsəʊfə/ va ə-DRESS /əˈdres/. dog va sun da bitta urg‘uli bo‘g‘in." },
      },
      {
        id: "a2-schwa-q3", kind: "listen",
        instr: { en: "Listen. Which word did you hear?", ru: "Послушайте. Какое слово вы услышали?", uz: "Tinglang. Qaysi so‘zni eshitdingiz?" },
        say: "The word is calm.",
        prompt: "Which word did you hear?",
        options: ["come /kʌm/", "calm /kɑːm/"], answer: 1,
        hint: { en: "Short or long vowel? (The l in calm is silent.)", ru: "Краткий или долгий гласный? (l в calm не читается.)", uz: "Qisqa unlimi yoki cho‘ziq? (calm dagi l o‘qilmaydi.)" },
        why: { en: "calm /kɑːm/ — long /ɑː/; come /kʌm/ — short /ʌ/.", ru: "calm /kɑːm/ — долгий /ɑː/; come /kʌm/ — краткий /ʌ/.", uz: "calm /kɑːm/ — cho‘ziq /ɑː/; come /kʌm/ — qisqa /ʌ/." },
      },
      {
        id: "a2-schwa-q4", kind: "mc",
        instr: { en: "Find the odd one out.", ru: "Найдите лишнее.", uz: "Ortiqchasini toping." },
        prompt: "Which word does NOT have the long /ɑː/?",
        options: ["park", "heart", "cup", "father"], answer: 2,
        hint: { en: "One word is short.", ru: "Одно слово краткое.", uz: "Bitta so‘z qisqa." },
        why: { en: "cup /kʌp/ has the short /ʌ/. park, heart, father have the long /ɑː/.", ru: "В cup /kʌp/ краткий /ʌ/. В park, heart, father — долгий /ɑː/.", uz: "cup /kʌp/ da qisqa /ʌ/. park, heart, father da — cho‘ziq /ɑː/." },
      },
      {
        id: "a2-schwa-q5", kind: "dict", instr: DICT,
        say: "I want a cup of tea and a banana.",
        answer: ["I want a cup of tea and a banana.", "I want a cup of tea and a banana"],
        hint: { en: "cup has a short /ʌ/; banana has two schwas.", ru: "В cup краткий /ʌ/; в banana две шва.", uz: "cup da qisqa /ʌ/; banana da ikkita shva." },
        why: { en: "/aɪ wɒnt ə kʌp əv tiː ən ə bəˈnɑːnə/ — count the schwas: there are six!", ru: "/aɪ wɒnt ə kʌp əv tiː ən ə bəˈnɑːnə/ — посчитайте шва: их шесть!", uz: "/aɪ wɒnt ə kʌp əv tiː ən ə bəˈnɑːnə/ — shvalarni sanang: oltita!" },
      },
    ],
  },
  {
    id: "a2-compound-stress", level: "a2", unit: "a2-u17", title: "Stress in compound nouns",
    mins: 15, skills: ["pronunciation", "vocabulary", "speaking"],
    goal: {
      en: "You will be able to put the stress on the first part of compound nouns (BUS stop, TOOTHbrush, POST office), hear the difference between a compound and an adjective + noun (a BLACKbird — a black BIRD), and stress common two-syllable words correctly.",
      ru: "Вы научитесь ставить ударение на первую часть сложных существительных (BUS stop, TOOTHbrush, POST office), слышать разницу между сложным словом и сочетанием прилагательное + существительное (a BLACKbird — a black BIRD) и правильно ставить ударение в частых двусложных словах.",
      uz: "Siz qo‘shma otlarda urg‘uni birinchi qismga qo‘yishni (BUS stop, TOOTHbrush, POST office), qo‘shma ot va sifat + ot birikmasi orasidagi farqni eshitishni (a BLACKbird — a black BIRD) hamda ko‘p uchraydigan ikki bo‘g‘inli so‘zlarda urg‘uni to‘g‘ri qo‘yishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Compound nouns: stress the FIRST part", ru: "Сложные существительные: ударение на ПЕРВУЮ часть", uz: "Qo‘shma otlar: urg‘u BIRINCHI qismda" },
        body: {
          en: "A compound noun is two words that together name one thing: bus + stop = bus stop, tooth + brush = toothbrush. It can be written as one word (bedroom), two words (post office) or with a hyphen (T-shirt) — the spelling does not matter. In almost all compound nouns the main stress is on the FIRST part: BUS stop, TOOTHbrush, BEDroom, POST office, CLASSroom, CAR park, SWIMming pool, PHONE number. The second part is quieter and lower. Russian and Uzbek speakers often stress both parts equally, or stress the second part, which makes the word harder to recognise.",
          ru: "Сложное существительное — это два слова, которые вместе называют один предмет: bus + stop = bus stop (остановка), tooth + brush = toothbrush (зубная щётка). Оно может писаться слитно (bedroom), раздельно (post office) или через дефис (T-shirt) — написание не важно. Почти во всех сложных существительных главное ударение падает на ПЕРВУЮ часть: BUS stop, TOOTHbrush, BEDroom, POST office, CLASSroom, CAR park, SWIMming pool, PHONE number. Вторая часть звучит тише и ниже. Русскоязычные часто ударяют обе части одинаково или вторую часть — и слово становится труднее узнать.",
          uz: "Qo‘shma ot — birgalikda bitta narsani bildiruvchi ikki so‘z: bus + stop = bus stop (bekat), tooth + brush = toothbrush (tish cho‘tkasi). U qo‘shib (bedroom), alohida (post office) yoki chiziqcha bilan (T-shirt) yozilishi mumkin — yozuv ahamiyatsiz. Deyarli barcha qo‘shma otlarda asosiy urg‘u BIRINCHI qismga tushadi: BUS stop, TOOTHbrush, BEDroom, POST office, CLASSroom, CAR park, SWIMming pool, PHONE number. Ikkinchi qism pastroq va sekinroq aytiladi. O‘zbek tilida so‘zlashuvchilar ko‘pincha ikkala qismga teng urg‘u beradi yoki ikkinchi qismga urg‘u qo‘yadi — natijada so‘zni tanish qiyinlashadi.",
        },
        rules: [
          { en: "noun + noun = one thing → stress the first part: BUS stop, BIRTHday cake, FOOTball.", ru: "существительное + существительное = один предмет → ударение на первую часть: BUS stop, BIRTHday cake, FOOTball.", uz: "ot + ot = bitta narsa → urg‘u birinchi qismda: BUS stop, BIRTHday cake, FOOTball." },
          { en: "One word, two words or a hyphen — the stress is the same: BEDroom, POST office, T-shirt.", ru: "Слитно, раздельно или через дефис — ударение одинаковое: BEDroom, POST office, T-shirt.", uz: "Qo‘shib, alohida yoki chiziqcha bilan — urg‘u bir xil: BEDroom, POST office, T-shirt." },
          { en: "-ing + noun works the same: SWIMming pool, WAITing room, SHOPping centre.", ru: "-ing + существительное — так же: SWIMming pool, WAITing room, SHOPping centre.", uz: "-ing + ot ham xuddi shunday: SWIMming pool, WAITing room, SHOPping centre." },
        ],
        pattern: "COMPOUND: BUS stop · TOOTHbrush · POST office",
      },
      {
        t: "explain",
        head: { en: "Adjective + noun: stress the noun", ru: "Прилагательное + существительное: ударение на существительное", uz: "Sifat + ot: urg‘u otda" },
        body: {
          en: "When an adjective simply describes a noun, both words are clear, but the main stress goes on the NOUN: a black BIRD (any bird that is black), a big ROOM, a new BRUSH. Sometimes the same two words can be a compound OR adjective + noun, and the stress changes the meaning. A BLACKbird is one kind of bird (the female is actually brown!). A GREENhouse is a glass building for plants; a green HOUSE is a house painted green. In both, the stress tells the listener what you mean.",
          ru: "Когда прилагательное просто описывает существительное, оба слова звучат чётко, но главное ударение падает на СУЩЕСТВИТЕЛЬНОЕ: a black BIRD (любая чёрная птица), a big ROOM, a new BRUSH. Иногда одни и те же два слова могут быть и сложным словом, и сочетанием прилагательного с существительным, — и ударение меняет смысл. A BLACKbird — это определённый вид птицы, чёрный дрозд (самка у него вообще коричневая!). A GREENhouse — теплица; a green HOUSE — дом, покрашенный в зелёный цвет. Ударение подсказывает слушателю, что вы имеете в виду.",
          uz: "Sifat shunchaki otni tasvirlaganda, ikkala so‘z ham aniq aytiladi, lekin asosiy urg‘u OTGA tushadi: a black BIRD (har qanday qora qush), a big ROOM, a new BRUSH. Ba’zan aynan bir xil ikki so‘z ham qo‘shma ot, ham sifat + ot bo‘lishi mumkin — va urg‘u ma’noni o‘zgartiradi. A BLACKbird — qushning bitta turi, qoraqush (urg‘ochisi esa umuman jigarrang!). A GREENhouse — issiqxona; a green HOUSE — yashil rangga bo‘yalgan uy. Urg‘u tinglovchiga nimani nazarda tutayotganingizni bildiradi.",
        },
        rules: [
          { en: "a BLACKbird (a kind of bird) ↔ a black BIRD (a bird that is black)", ru: "a BLACKbird (вид птицы, дрозд) ↔ a black BIRD (птица чёрного цвета)", uz: "a BLACKbird (qush turi, qoraqush) ↔ a black BIRD (qora rangli qush)" },
          { en: "a GREENhouse (for plants) ↔ a green HOUSE (a house painted green)", ru: "a GREENhouse (теплица) ↔ a green HOUSE (зелёный дом)", uz: "a GREENhouse (issiqxona) ↔ a green HOUSE (yashil uy)" },
          { en: "Don't stress both parts of a compound equally: not “BUS STOP”, but “BUS stop”.", ru: "Не ударяйте обе части сложного слова одинаково: не «BUS STOP», а «BUS stop».", uz: "Qo‘shma otning ikkala qismiga teng urg‘u bermang: “BUS STOP” emas, “BUS stop”." },
        ],
        pattern: "compound: BLACKbird · adjective + noun: black BIRD",
      },
      {
        t: "explain",
        head: { en: "A note on two-syllable words", ru: "Заметка о двусложных словах", uz: "Ikki bo‘g‘inli so‘zlar haqida eslatma" },
        body: {
          en: "Most two-syllable nouns and adjectives are stressed on the FIRST syllable: TEAcher, WINdow, HAPpy, MONey. Many two-syllable verbs are stressed on the SECOND syllable: deCIDE, beGIN, reLAX, forGET. A few words change stress when they change their job: a PREsent (a gift) — to preSENT (to show); a REcord (noun) — to reCORD (verb). These are tendencies, not laws: always check new words in a dictionary.",
          ru: "Большинство двусложных существительных и прилагательных имеют ударение на ПЕРВОМ слоге: TEAcher, WINdow, HAPpy, MONey. Многие двусложные глаголы — на ВТОРОМ: deCIDE, beGIN, reLAX, forGET. Некоторые слова меняют ударение вместе с частью речи: a PREsent (подарок) — to preSENT (представлять); a REcord (запись) — to reCORD (записывать). Это тенденции, а не законы: новые слова всегда проверяйте по словарю.",
          uz: "Ko‘pchilik ikki bo‘g‘inli otlar va sifatlarda urg‘u BIRINCHI bo‘g‘inda: TEAcher, WINdow, HAPpy, MONey. Ko‘p ikki bo‘g‘inli fe’llarda esa — IKKINCHI bo‘g‘inda: deCIDE, beGIN, reLAX, forGET. Ba’zi so‘zlar so‘z turkumi o‘zgarganda urg‘usini ham o‘zgartiradi: a PREsent (sovg‘a) — to preSENT (taqdim etmoq); a REcord (yozuv) — to reCORD (yozib olmoq). Bular qonun emas, tendensiya: yangi so‘zlarni doim lug‘atdan tekshiring.",
        },
        rules: [
          { en: "Nouns and adjectives: usually 1st syllable — TEAcher, HAPpy.", ru: "Существительные и прилагательные: обычно 1-й слог — TEAcher, HAPpy.", uz: "Otlar va sifatlar: odatda 1-bo‘g‘in — TEAcher, HAPpy." },
          { en: "Verbs: often 2nd syllable — deCIDE, reLAX.", ru: "Глаголы: часто 2-й слог — deCIDE, reLAX.", uz: "Fe’llar: ko‘pincha 2-bo‘g‘in — deCIDE, reLAX." },
          { en: "PREsent / preSENT, REcord / reCORD: noun first, verb second.", ru: "PREsent / preSENT, REcord / reCORD: существительное — на первый, глагол — на второй.", uz: "PREsent / preSENT, REcord / reCORD: ot — birinchi, fe’l — ikkinchi bo‘g‘inda." },
        ],
      },
      {
        t: "examples",
        items: [
          {
            en: "Wait for me at the bus stop.", tr: { ru: "Подожди меня на остановке.", uz: "Meni bekatda kut." }, hl: "bus stop",
            note: { en: "BUS stop: bus is louder and higher.", ru: "BUS stop: bus громче и выше.", uz: "BUS stop: bus balandroq va yuqoriroq." },
          },
          { en: "I need a new toothbrush.", tr: { ru: "Мне нужна новая зубная щётка.", uz: "Menga yangi tish cho‘tkasi kerak." }, hl: "toothbrush" },
          { en: "Our flat has two bedrooms.", tr: { ru: "В нашей квартире две спальни.", uz: "Kvartiramizda ikkita yotoqxona bor." }, hl: "bedrooms" },
          { en: "Is there a post office near here?", tr: { ru: "Здесь поблизости есть почта?", uz: "Bu yaqinda pochta bormi?" }, hl: "post office" },
          { en: "I left my phone in the classroom.", tr: { ru: "Я оставил телефон в классе.", uz: "Telefonimni sinfxonada qoldirdim." }, hl: "classroom" },
          { en: "Let's meet at the car park.", tr: { ru: "Давай встретимся на парковке.", uz: "Avtoturargohda uchrashaylik." }, hl: "car park" },
          {
            en: "There is a black bird on the roof.", tr: { ru: "На крыше сидит чёрная птица.", uz: "Tomda qora qush bor." }, hl: "black bird",
            note: { en: "Adjective + noun: black BIRD — any bird that is black.", ru: "Прилагательное + существительное: black BIRD — любая чёрная птица.", uz: "Sifat + ot: black BIRD — har qanday qora qush." },
          },
          {
            en: "A blackbird is singing in the garden.", tr: { ru: "В саду поёт чёрный дрозд.", uz: "Bog‘da qoraqush sayrayapti." }, hl: "blackbird",
            note: { en: "Compound: BLACKbird — a kind of bird.", ru: "Сложное слово: BLACKbird — вид птицы.", uz: "Qo‘shma ot: BLACKbird — qush turi." },
          },
          { en: "My grandmother grows tomatoes in a greenhouse.", tr: { ru: "Моя бабушка выращивает помидоры в теплице.", uz: "Buvim issiqxonada pomidor yetishtiradi." }, hl: "greenhouse" },
          { en: "Did you do your homework?", tr: { ru: "Ты сделал домашнее задание?", uz: "Uy vazifangni qildingmi?" }, hl: "homework" },
          {
            en: "Thank you for the present!", tr: { ru: "Спасибо за подарок!", uz: "Sovg‘a uchun rahmat!" }, hl: "present",
            note: { en: "Noun: PREsent.", ru: "Существительное: PREsent.", uz: "Ot: PREsent." },
          },
          { en: "Can I record our lesson?", tr: { ru: "Можно мне записать наш урок?", uz: "Darsimizni yozib olsam maylimi?" }, hl: "record" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "bus stop", ipa: "/ˈbʌs stɒp/", pos: "noun", def: { en: "a place where the bus stops for people; stress: BUS stop", ru: "автобусная остановка; ударение: BUS stop", uz: "avtobus bekati; urg‘u: BUS stop" }, tr: { ru: "автобусная остановка", uz: "avtobus bekati" }, ex: "The bus stop is next to the bank.", exTr: { ru: "Остановка рядом с банком.", uz: "Bekat bank yonida." } },
          { w: "toothbrush", ipa: "/ˈtuːθbrʌʃ/", pos: "noun", def: { en: "a small brush for your teeth; stress: TOOTHbrush", ru: "зубная щётка; ударение: TOOTHbrush", uz: "tish cho‘tkasi; urg‘u: TOOTHbrush" }, tr: { ru: "зубная щётка", uz: "tish cho‘tkasi" }, ex: "Don't forget your toothbrush!", exTr: { ru: "Не забудь зубную щётку!", uz: "Tish cho‘tkangni unutma!" } },
          { w: "bedroom", ipa: "/ˈbedruːm/", pos: "noun", def: { en: "a room for sleeping; stress: BEDroom", ru: "спальня; ударение: BEDroom", uz: "yotoqxona; urg‘u: BEDroom" }, tr: { ru: "спальня", uz: "yotoqxona" }, ex: "My bedroom is small but cosy.", exTr: { ru: "Моя спальня маленькая, но уютная.", uz: "Yotoqxonam kichik, lekin shinam." } },
          { w: "post office", ipa: "/ˈpəʊst ɒfɪs/", pos: "noun", def: { en: "a place where you send letters and parcels; stress: POST office", ru: "почта, почтовое отделение; ударение: POST office", uz: "pochta bo‘limi; urg‘u: POST office" }, tr: { ru: "почта", uz: "pochta" }, ex: "I sent the parcel from the post office.", exTr: { ru: "Я отправил посылку с почты.", uz: "Posilkani pochtadan jo‘natdim." } },
          { w: "classroom", ipa: "/ˈklɑːsruːm/", pos: "noun", def: { en: "a room where lessons happen; stress: CLASSroom", ru: "классная комната; ударение: CLASSroom", uz: "sinfxona; urg‘u: CLASSroom" }, tr: { ru: "класс (комната)", uz: "sinfxona" }, ex: "Our classroom has big windows.", exTr: { ru: "В нашем классе большие окна.", uz: "Sinfxonamizning derazalari katta." } },
          { w: "car park", ipa: "/ˈkɑː pɑːk/", pos: "noun", def: { en: "a place to leave cars; stress: CAR park", ru: "парковка, стоянка; ударение: CAR park", uz: "avtoturargoh; urg‘u: CAR park" }, tr: { ru: "парковка", uz: "avtoturargoh" }, ex: "The car park is full.", exTr: { ru: "Парковка заполнена.", uz: "Avtoturargoh to‘la." } },
          { w: "swimming pool", ipa: "/ˈswɪmɪŋ puːl/", pos: "noun", def: { en: "a large pool of water for swimming; stress: SWIMming pool", ru: "бассейн; ударение: SWIMming pool", uz: "suzish havzasi; urg‘u: SWIMming pool" }, tr: { ru: "бассейн", uz: "basseyn" }, ex: "The hotel has a swimming pool.", exTr: { ru: "В гостинице есть бассейн.", uz: "Mehmonxonada basseyn bor." } },
          { w: "phone number", ipa: "/ˈfəʊn nʌmbə/", pos: "noun", def: { en: "the number you call; stress: PHONE number", ru: "номер телефона; ударение: PHONE number", uz: "telefon raqami; urg‘u: PHONE number" }, tr: { ru: "номер телефона", uz: "telefon raqami" }, ex: "Can I have your phone number?", exTr: { ru: "Можно твой номер телефона?", uz: "Telefon raqamingni bera olasanmi?" } },
          { w: "blackbird", ipa: "/ˈblækbɜːd/", pos: "noun", def: { en: "a common European bird; stress: BLACKbird", ru: "чёрный дрозд; ударение: BLACKbird", uz: "qoraqush (Yevropa qushi); urg‘u: BLACKbird" }, tr: { ru: "чёрный дрозд", uz: "qoraqush" }, ex: "A blackbird built a nest in our tree.", exTr: { ru: "Чёрный дрозд свил гнездо на нашем дереве.", uz: "Qoraqush daraxtimizga in qurdi." } },
          { w: "greenhouse", ipa: "/ˈɡriːnhaʊs/", pos: "noun", def: { en: "a glass building for growing plants; stress: GREENhouse", ru: "теплица; ударение: GREENhouse", uz: "issiqxona; urg‘u: GREENhouse" }, tr: { ru: "теплица", uz: "issiqxona" }, ex: "We grow cucumbers in the greenhouse.", exTr: { ru: "Мы выращиваем огурцы в теплице.", uz: "Biz issiqxonada bodring yetishtiramiz." } },
          { w: "birthday cake", ipa: "/ˈbɜːθdeɪ keɪk/", pos: "noun", def: { en: "a cake for someone's birthday; stress: BIRTHday cake", ru: "торт на день рождения; ударение: BIRTHday cake", uz: "tug‘ilgan kun torti; urg‘u: BIRTHday cake" }, tr: { ru: "праздничный торт", uz: "tug‘ilgan kun torti" }, ex: "Mum made a chocolate birthday cake.", exTr: { ru: "Мама испекла шоколадный торт на день рождения.", uz: "Onam shokoladli tug‘ilgan kun torti pishirdi." } },
          { w: "compound", ipa: "/ˈkɒmpaʊnd/", pos: "noun", def: { en: "a word made of two words: bus stop, bedroom", ru: "сложное слово из двух слов: bus stop, bedroom", uz: "ikki so‘zdan tuzilgan qo‘shma so‘z: bus stop, bedroom" }, tr: { ru: "сложное слово", uz: "qo‘shma so‘z" }, ex: "Football is a compound.", exTr: { ru: "Football — сложное слово.", uz: "Football — qo‘shma so‘z." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Anna", voice: "f", text: "Excuse me, is there a post office near here?", tr: { ru: "Извините, здесь поблизости есть почта?", uz: "Kechirasiz, bu yaqinda pochta bormi?" } },
          { who: "Aziz", voice: "m", text: "Yes, there is. Go past the bus stop and turn left.", tr: { ru: "Да, есть. Пройдите мимо остановки и поверните налево.", uz: "Ha, bor. Bekatdan o‘tib, chapga buriling." } },
          { who: "Anna", voice: "f", text: "Past the bus stop, then left. And then?", tr: { ru: "Мимо остановки, потом налево. А дальше?", uz: "Bekatdan o‘tib, keyin chapga. Keyin-chi?" } },
          { who: "Aziz", voice: "m", text: "It's next to the bookshop, opposite the car park.", tr: { ru: "Она рядом с книжным магазином, напротив парковки.", uz: "U kitob do‘koni yonida, avtoturargoh qarshisida." } },
          { who: "Anna", voice: "f", text: "Great. Is there a swimming pool in this area too?", tr: { ru: "Отлично. А бассейн в этом районе тоже есть?", uz: "Zo‘r. Bu hududda basseyn ham bormi?" } },
          { who: "Aziz", voice: "m", text: "Yes, behind the football stadium. It's a five-minute walk.", tr: { ru: "Да, за футбольным стадионом. Пять минут пешком.", uz: "Ha, futbol stadioni orqasida. Piyoda besh daqiqa." } },
          { who: "Anna", voice: "f", text: "Thank you so much!", tr: { ru: "Большое спасибо!", uz: "Katta rahmat!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Where is the bus STOP?", right: "Where is the BUS stop?",
            why: { en: "In a compound noun the first part is stressed.", ru: "В сложном существительном ударение на первой части.", uz: "Qo‘shma otda urg‘u birinchi qismda bo‘ladi." },
          },
          {
            wrong: "I need to go to the post OFfice.", right: "I need to go to the POST office.",
            why: { en: "post office is one place, so the stress is on POST.", ru: "post office — одно место, поэтому ударение на POST.", uz: "post office — bitta joy, shuning uchun urg‘u POST da." },
          },
          {
            wrong: "I saw a BLACKbird — a big black crow.", right: "I saw a black BIRD — a big black crow.",
            why: { en: "A crow is not a blackbird. For any bird that is black, stress the noun: a black BIRD.", ru: "Ворона — не дрозд. Если птица просто чёрная, ударяйте существительное: a black BIRD.", uz: "Qarg‘a — qoraqush emas. Qush shunchaki qora bo‘lsa, otga urg‘u bering: a black BIRD." },
          },
          {
            wrong: "This is a preSENT for you.", right: "This is a PREsent for you.",
            why: { en: "present as a noun (a gift) is stressed on the first syllable. preSENT is the verb.", ru: "present-существительное (подарок) имеет ударение на первом слоге. preSENT — это глагол.", uz: "present ot (sovg‘a) bo‘lsa, urg‘u birinchi bo‘g‘inda. preSENT — fe’l." },
          },
          {
            wrong: "TOOTH BRUSH (two strong parts with a pause)", right: "TOOTHbrush (one word, the first part strong)",
            why: { en: "A compound sounds like one word: the second part is short and low, with no pause.", ru: "Сложное слово звучит как одно слово: вторая часть короткая и низкая, без паузы.", uz: "Qo‘shma ot bitta so‘zdek eshitiladi: ikkinchi qism qisqa va past, pauzasiz." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-compound-stress-e1", kind: "mc", instr: CHOOSE,
          prompt: "bus stop — where is the main stress?",
          options: ["on the 1st part: BUS stop", "on the 2nd part: bus STOP"], answer: 0,
          wrong: { 1: { en: "This is the typical mistake. bus stop is one thing — a compound.", ru: "Это типичная ошибка. bus stop — один предмет, сложное слово.", uz: "Bu odatiy xato. bus stop — bitta narsa, qo‘shma ot." } },
          hint: { en: "Is it one thing or a description?", ru: "Это один предмет или описание?", uz: "Bu bitta narsami yoki tavsifmi?" },
          why: { en: "Compound nouns are stressed on the first part: BUS stop.", ru: "В сложных существительных ударение на первой части: BUS stop.", uz: "Qo‘shma otlarda urg‘u birinchi qismda: BUS stop." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compound-stress-e2", kind: "multi",
          instr: { en: "Choose all the phrases with the main stress on the FIRST word.", ru: "Выберите все сочетания с главным ударением на ПЕРВОМ слове.", uz: "Asosiy urg‘u BIRINCHI so‘zda bo‘lgan barcha birikmalarni tanlang." },
          prompt: "Which have the stress on the first part?",
          options: ["bedroom", "car park", "a big room", "classroom", "a red car"], answer: [0, 1, 3],
          hint: { en: "Find the compounds. Adjective + noun is stressed on the noun.", ru: "Найдите сложные слова. Прилагательное + существительное — ударение на существительном.", uz: "Qo‘shma otlarni toping. Sifat + ot — urg‘u otda." },
          why: { en: "BEDroom, CAR park, CLASSroom are compounds. a big ROOM and a red CAR are adjective + noun.", ru: "BEDroom, CAR park, CLASSroom — сложные слова. a big ROOM и a red CAR — прилагательное + существительное.", uz: "BEDroom, CAR park, CLASSroom — qo‘shma otlar. a big ROOM va a red CAR — sifat + ot." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compound-stress-e3", kind: "match",
          instr: { en: "Match each phrase with its meaning.", ru: "Соедините каждое сочетание с его значением.", uz: "Har bir birikmani ma’nosi bilan moslang." },
          pairs: [
            { en: "a blackbird (BLACK-bird)", m: { en: "one kind of bird", ru: "определённый вид птицы (дрозд)", uz: "qushning bitta turi (qoraqush)" } },
            { en: "a black bird (black BIRD)", m: { en: "any bird that is black", ru: "любая птица чёрного цвета", uz: "har qanday qora rangli qush" } },
            { en: "a greenhouse (GREEN-house)", m: { en: "a glass building for plants", ru: "стеклянное здание для растений (теплица)", uz: "o‘simliklar uchun shisha bino (issiqxona)" } },
            { en: "a green house (green HOUSE)", m: { en: "a house painted green", ru: "дом, покрашенный в зелёный", uz: "yashil rangga bo‘yalgan uy" } },
          ],
          hint: { en: "Stress on the first part = one special thing (a compound).", ru: "Ударение на первой части = один особый предмет (сложное слово).", uz: "Birinchi qismda urg‘u = bitta maxsus narsa (qo‘shma ot)." },
          why: { en: "Compounds (BLACKbird, GREENhouse) name a special thing. Adjective + noun (black BIRD, green HOUSE) only describes.", ru: "Сложные слова (BLACKbird, GREENhouse) называют особый предмет. Прилагательное + существительное (black BIRD, green HOUSE) только описывает.", uz: "Qo‘shma otlar (BLACKbird, GREENhouse) maxsus narsani nomlaydi. Sifat + ot (black BIRD, green HOUSE) faqat tasvirlaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compound-stress-e4", kind: "fill",
          instr: { en: "Write the compound noun (one word).", ru: "Напишите сложное существительное (одно слово).", uz: "Qo‘shma otni yozing (bitta so‘z)." },
          prompt: "A room where you sleep is a ___.",
          answer: ["bedroom"],
          hint: { en: "bed + room", ru: "bed + room", uz: "bed + room" },
          why: { en: "bedroom /ˈbedruːm/ — stress on BED.", ru: "bedroom /ˈbedruːm/ — ударение на BED.", uz: "bedroom /ˈbedruːm/ — urg‘u BED da." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compound-stress-e5", kind: "fill",
          instr: { en: "Write the compound noun (one word).", ru: "Напишите сложное существительное (одно слово).", uz: "Qo‘shma otni yozing (bitta so‘z)." },
          prompt: "You clean your teeth with a ___.",
          answer: ["toothbrush"],
          hint: { en: "tooth + brush", ru: "tooth + brush", uz: "tooth + brush" },
          why: { en: "toothbrush /ˈtuːθbrʌʃ/ — stress on TOOTH.", ru: "toothbrush /ˈtuːθbrʌʃ/ — ударение на TOOTH.", uz: "toothbrush /ˈtuːθbrʌʃ/ — urg‘u TOOTH da." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compound-stress-e6", kind: "listen", instr: LISTEN,
          say: "Go past the bus stop and turn left.",
          prompt: "Where should Anna turn left?",
          options: ["after the bus stop", "at the car park", "at the bookshop"], answer: 0,
          hint: { en: "Listen for “past the BUS stop”.", ru: "Слушайте «past the BUS stop».", uz: "“past the BUS stop” ga quloq soling." },
          why: { en: "Go past the BUS stop and turn left — so she turns after the bus stop.", ru: "Go past the BUS stop and turn left — значит, поворачивать нужно после остановки.", uz: "Go past the BUS stop and turn left — demak, bekatdan keyin burilish kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compound-stress-e7", kind: "listen", instr: LISTEN,
          say: "It's next to the bookshop, opposite the car park.",
          prompt: "What is opposite the post office?",
          options: ["the car park", "the bookshop", "the bus stop"], answer: 0,
          wrong: { 1: { en: "The bookshop is next to it, not opposite.", ru: "Книжный магазин рядом, а не напротив.", uz: "Kitob do‘koni yonida, qarshisida emas." } },
          hint: { en: "opposite = on the other side of the street.", ru: "opposite = напротив, на другой стороне улицы.", uz: "opposite = qarshisida, ko‘chaning narigi tomonida." },
          why: { en: "Next to the BOOKshop, opposite the CAR park — two compounds, both stressed on the first part.", ru: "Next to the BOOKshop, opposite the CAR park — два сложных слова, оба с ударением на первой части.", uz: "Next to the BOOKshop, opposite the CAR park — ikkita qo‘shma ot, ikkalasida ham urg‘u birinchi qismda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compound-stress-e8", kind: "mc", instr: CHOOSE,
          prompt: "“Thank you for the present!” — How do you stress present here?",
          options: ["PRE-sent (1st syllable)", "pre-SENT (2nd syllable)"], answer: 0,
          wrong: { 1: { en: "pre-SENT is the verb “to show”. Here it is a noun — a gift.", ru: "pre-SENT — глагол «представлять». Здесь это существительное — подарок.", uz: "pre-SENT — “taqdim etmoq” fe’li. Bu yerda u ot — sovg‘a." } },
          hint: { en: "the present = a thing — a noun.", ru: "the present = предмет — существительное.", uz: "the present = narsa — ot." },
          why: { en: "Two-syllable nouns are usually stressed on the first syllable: a PREsent.", ru: "Двусложные существительные обычно ударны на первом слоге: a PREsent.", uz: "Ikki bo‘g‘inli otlarda urg‘u odatda birinchi bo‘g‘inda: a PREsent." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compound-stress-e9", kind: "mc", instr: CHOOSE,
          prompt: "“Can I record our lesson?” — How do you stress record here?",
          options: ["RE-cord (1st syllable)", "re-CORD (2nd syllable)"], answer: 1,
          hint: { en: "Can I … ? — here record is a verb.", ru: "Can I … ? — здесь record — глагол.", uz: "Can I … ? — bu yerda record — fe’l." },
          why: { en: "The verb is reCORD; the noun is a REcord.", ru: "Глагол — reCORD; существительное — a REcord.", uz: "Fe’l — reCORD; ot — a REcord." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compound-stress-e10", kind: "multi",
          instr: { en: "Choose all the words stressed on the SECOND syllable.", ru: "Выберите все слова с ударением на ВТОРОМ слоге.", uz: "Urg‘u IKKINCHI bo‘g‘inda bo‘lgan barcha so‘zlarni tanlang." },
          prompt: "Which words are stressed on the 2nd syllable?",
          options: ["begin", "teacher", "relax", "window", "decide", "happy"], answer: [0, 2, 4],
          hint: { en: "Three verbs, two nouns, one adjective.", ru: "Три глагола, два существительных, одно прилагательное.", uz: "Uchta fe’l, ikkita ot, bitta sifat." },
          why: { en: "The verbs beGIN, reLAX, deCIDE. The noun and adjective forms TEAcher, WINdow, HAPpy are stressed on the 1st syllable.", ru: "Глаголы beGIN, reLAX, deCIDE. Существительные и прилагательное TEAcher, WINdow, HAPpy — с ударением на 1-м слоге.", uz: "Fe’llar: beGIN, reLAX, deCIDE. Otlar va sifat TEAcher, WINdow, HAPpy — urg‘u 1-bo‘g‘inda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compound-stress-e11", kind: "fix", instr: FIX,
          sentence: "I need to send a letter. Where is the post bank?", at: 10, answer: ["office"],
          hint: { en: "The place for letters and parcels.", ru: "Место для писем и посылок.", uz: "Xat va posilkalar uchun joy." },
          why: { en: "Where is the POST office? — a compound noun, stressed on POST.", ru: "Where is the POST office? — сложное существительное с ударением на POST.", uz: "Where is the POST office? — qo‘shma ot, urg‘u POST da." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compound-stress-e12", kind: "order", instr: ORDER_Q,
          words: ["Where", "is", "the", "nearest", "bus", "stop?"],
          tr: { ru: "Где ближайшая автобусная остановка?", uz: "Eng yaqin avtobus bekati qayerda?" },
          hint: { en: "bus stop stays together at the end.", ru: "bus stop стоит вместе в конце.", uz: "bus stop oxirida birga turadi." },
          why: { en: "Where is the nearest BUS stop? — nearest is an adjective before the compound.", ru: "Where is the nearest BUS stop? — nearest — прилагательное перед сложным словом.", uz: "Where is the nearest BUS stop? — nearest — qo‘shma ot oldidagi sifat." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compound-stress-e13", kind: "dict", instr: DICT,
          say: "Is there a post office near the bus stop?",
          answer: ["Is there a post office near the bus stop?", "Is there a post office near the bus stop"],
          hint: { en: "Two compounds: POST office and BUS stop.", ru: "Два сложных слова: POST office и BUS stop.", uz: "Ikkita qo‘shma ot: POST office va BUS stop." },
          why: { en: "Is there a POST office near the BUS stop? — post office and bus stop are written as two words.", ru: "Is there a POST office near the BUS stop? — post office и bus stop пишутся раздельно.", uz: "Is there a POST office near the BUS stop? — post office va bus stop alohida yoziladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compound-stress-e14", kind: "dict", instr: DICT,
          say: "My sister is in the swimming pool.",
          answer: ["My sister is in the swimming pool.", "My sister is in the swimming pool"],
          hint: { en: "SWIMming pool — two words.", ru: "SWIMming pool — два слова.", uz: "SWIMming pool — ikki so‘z." },
          why: { en: "-ing + noun compounds are stressed on the first part: SWIMming pool.", ru: "Сложные слова -ing + существительное ударны на первой части: SWIMming pool.", uz: "-ing + ot qo‘shma otlarida urg‘u birinchi qismda: SWIMming pool." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compound-stress-e15", kind: "mc", instr: CHOOSE,
          prompt: "Your grandmother grows tomatoes in a glass building. You say: “She has a …”",
          options: ["GREENhouse (stress on green)", "green HOUSE (stress on house)"], answer: 0,
          wrong: { 1: { en: "green HOUSE is just a house painted green.", ru: "green HOUSE — просто дом зелёного цвета.", uz: "green HOUSE — shunchaki yashil rangli uy." } },
          hint: { en: "A special building = a compound.", ru: "Особое здание = сложное слово.", uz: "Maxsus bino = qo‘shma ot." },
          why: { en: "A glass building for plants is a GREENhouse — a compound, stressed on the first part.", ru: "Стеклянное здание для растений — GREENhouse, сложное слово с ударением на первой части.", uz: "O‘simliklar uchun shisha bino — GREENhouse, urg‘u birinchi qismda bo‘lgan qo‘shma ot." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compound-stress-e16", kind: "fill",
          instr: { en: "Write the missing word to make a compound.", ru: "Впишите недостающее слово, чтобы получилось сложное существительное.", uz: "Qo‘shma ot hosil qilish uchun tushib qolgan so‘zni yozing." },
          prompt: "Can I have your phone ___? I'll call you tonight.",
          answer: ["number"],
          tr: { ru: "Можно твой номер телефона? Я позвоню тебе вечером.", uz: "Telefon raqamingni bera olasanmi? Bugun kechqurun qo‘ng‘iroq qilaman." },
          hint: { en: "Something with digits that you call.", ru: "Набор цифр, по которому звонят.", uz: "Qo‘ng‘iroq qilinadigan raqamlar." },
          why: { en: "PHONE number — the stress is on PHONE, not on number.", ru: "PHONE number — ударение на PHONE, а не на number.", uz: "PHONE number — urg‘u number da emas, PHONE da." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Read the dialogue aloud. You are Anna: ask for directions. Stress the first part of every compound: POST office, BUS stop, CAR park, SWIMming pool.",
          ru: "Прочитайте диалог вслух. Вы — Анна: спрашиваете дорогу. Ударяйте первую часть каждого сложного слова: POST office, BUS stop, CAR park, SWIMming pool.",
          uz: "Dialogni ovoz chiqarib o‘qing. Siz — Anna: yo‘l so‘rayapsiz. Har bir qo‘shma otning birinchi qismiga urg‘u bering: POST office, BUS stop, CAR park, SWIMming pool.",
        },
        lines: [
          { who: "Anna", voice: "f", text: "Excuse me, where's the nearest post office?", tr: { ru: "Извините, где ближайшая почта?", uz: "Kechirasiz, eng yaqin pochta qayerda?" } },
          { who: "Aziz", voice: "m", text: "Go past the bus stop and turn right at the car park.", tr: { ru: "Пройдите мимо остановки и у парковки поверните направо.", uz: "Bekatdan o‘ting va avtoturargohda o‘ngga buriling." } },
          { who: "Anna", voice: "f", text: "Is it near the bookshop?", tr: { ru: "Это рядом с книжным магазином?", uz: "U kitob do‘koni yaqinidami?" } },
          { who: "Aziz", voice: "m", text: "Yes, it's between the bookshop and the swimming pool.", tr: { ru: "Да, между книжным магазином и бассейном.", uz: "Ha, kitob do‘koni bilan basseyn o‘rtasida." } },
          { who: "Anna", voice: "f", text: "Thanks! Can I have your phone number, just in case?", tr: { ru: "Спасибо! Можно ваш номер телефона, на всякий случай?", uz: "Rahmat! Har ehtimolga qarshi telefon raqamingizni bera olasizmi?" } },
          { who: "Aziz", voice: "m", text: "Sure. And there's a good coffee shop next door!", tr: { ru: "Конечно. А по соседству есть хорошая кофейня!", uz: "Albatta. Yonida yaxshi qahvaxona ham bor!" } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Describe your neighbourhood or your home (50–70 words). Use at least six compound nouns (bus stop, car park, bedroom, post office, swimming pool…). Then read your text aloud and stress the first part of each compound.",
          ru: "Опишите свой район или дом (50–70 слов). Используйте не меньше шести сложных существительных (bus stop, car park, bedroom, post office, swimming pool…). Потом прочитайте текст вслух, ударяя первую часть каждого сложного слова.",
          uz: "Mahallangiz yoki uyingizni tasvirlab bering (50–70 so‘z). Kamida oltita qo‘shma ot ishlating (bus stop, car park, bedroom, post office, swimming pool…). Keyin matnni ovoz chiqarib o‘qing va har bir qo‘shma otning birinchi qismiga urg‘u bering.",
        },
        tips: [
          { en: "Underline the first part of each compound before you read: BUS stop.", ru: "Перед чтением подчеркните первую часть каждого сложного слова: BUS stop.", uz: "O‘qishdan oldin har bir qo‘shma otning birinchi qismining tagiga chizing: BUS stop." },
          { en: "Adjectives before a compound do not change its stress: a new BUS stop.", ru: "Прилагательное перед сложным словом не меняет его ударение: a new BUS stop.", uz: "Qo‘shma ot oldidagi sifat uning urg‘usini o‘zgartirmaydi: a new BUS stop." },
        ],
        model: "I live in a flat on the fourth floor. It has two bedrooms, a small kitchen and a bathroom. From my window I can see a bus stop and a big car park. Next to our building there is a bookshop and a post office. My favourite place is the swimming pool near the football stadium. I go there every weekend with my friends.",
        modelTr: {
          ru: "Я живу в квартире на четвёртом этаже. В ней две спальни, маленькая кухня и ванная. Из окна мне видна автобусная остановка и большая парковка. Рядом с нашим домом есть книжный магазин и почта. Моё любимое место — бассейн около футбольного стадиона. Я хожу туда каждые выходные с друзьями.",
          uz: "Men to‘rtinchi qavatdagi kvartirada yashayman. Unda ikkita yotoqxona, kichik oshxona va hammom bor. Derazamdan avtobus bekati va katta avtoturargoh ko‘rinadi. Binomiz yonida kitob do‘koni va pochta bor. Eng yoqtirgan joyim — futbol stadioni yaqinidagi basseyn. Men u yerga har dam olish kuni do‘stlarim bilan boraman.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-compound-stress-q1", kind: "mc", instr: CHOOSE,
        prompt: "classroom — where is the stress?",
        options: ["on the 1st part: CLASSroom", "on the 2nd part: classROOM"], answer: 0,
        hint: { en: "It is a compound noun.", ru: "Это сложное существительное.", uz: "Bu qo‘shma ot." },
        why: { en: "CLASSroom: compound nouns are stressed on the first part.", ru: "CLASSroom: в сложных существительных ударение на первой части.", uz: "CLASSroom: qo‘shma otlarda urg‘u birinchi qismda." },
      },
      {
        id: "a2-compound-stress-q2", kind: "mc", instr: CHOOSE,
        prompt: "You see a big black crow on the roof. You say: “There's a …”",
        options: ["black BIRD (stress on bird)", "BLACKbird (stress on black)"], answer: 0,
        wrong: { 1: { en: "A BLACKbird is a special kind of bird, not a crow.", ru: "BLACKbird — особый вид птицы (дрозд), а не ворона.", uz: "BLACKbird — maxsus qush turi (qoraqush), qarg‘a emas." } },
        hint: { en: "You are only describing its colour.", ru: "Вы только описываете цвет.", uz: "Siz faqat rangini tasvirlayapsiz." },
        why: { en: "Adjective + noun: a black BIRD — the noun gets the main stress.", ru: "Прилагательное + существительное: a black BIRD — главное ударение на существительном.", uz: "Sifat + ot: a black BIRD — asosiy urg‘u otda." },
      },
      {
        id: "a2-compound-stress-q3", kind: "fill",
        instr: { en: "Write the missing word to make a compound.", ru: "Впишите недостающее слово, чтобы получилось сложное существительное.", uz: "Qo‘shma ot hosil qilish uchun tushib qolgan so‘zni yozing." },
        prompt: "We waited for the bus at the bus ___.",
        answer: ["stop"],
        hint: { en: "The place where a bus stops.", ru: "Место, где останавливается автобус.", uz: "Avtobus to‘xtaydigan joy." },
        why: { en: "BUS stop — the stress is on BUS.", ru: "BUS stop — ударение на BUS.", uz: "BUS stop — urg‘u BUS da." },
      },
      {
        id: "a2-compound-stress-q4", kind: "multi",
        instr: { en: "Choose all the compound nouns (stressed on the first part).", ru: "Выберите все сложные существительные (с ударением на первой части).", uz: "Barcha qo‘shma otlarni tanlang (urg‘u birinchi qismda)." },
        prompt: "Which are compound nouns?",
        options: ["swimming pool", "a cold pool", "phone number", "a big number", "birthday cake"], answer: [0, 2, 4],
        hint: { en: "a + adjective + noun is a description, not a compound.", ru: "a + прилагательное + существительное — это описание, а не сложное слово.", uz: "a + sifat + ot — tavsif, qo‘shma ot emas." },
        why: { en: "SWIMming pool, PHONE number, BIRTHday cake are compounds. a cold POOL and a big NUMber are adjective + noun.", ru: "SWIMming pool, PHONE number, BIRTHday cake — сложные слова. a cold POOL и a big NUMber — прилагательное + существительное.", uz: "SWIMming pool, PHONE number, BIRTHday cake — qo‘shma otlar. a cold POOL va a big NUMber — sifat + ot." },
      },
      {
        id: "a2-compound-stress-q5", kind: "dict", instr: DICT,
        say: "Our new flat has three bedrooms.",
        answer: ["Our new flat has three bedrooms.", "Our new flat has three bedrooms", "Our new flat has 3 bedrooms."],
        hint: { en: "bedrooms is one word.", ru: "bedrooms пишется слитно.", uz: "bedrooms qo‘shib yoziladi." },
        why: { en: "Our new flat has three BEDrooms — bedroom is written as one word.", ru: "Our new flat has three BEDrooms — bedroom пишется слитно.", uz: "Our new flat has three BEDrooms — bedroom qo‘shib yoziladi." },
      },
    ],
  },
];
