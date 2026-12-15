/* English Academy · unit a1-u3 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a1-ps-routines", level: "a1", unit: "a1-u3", title: "Present Simple: daily routines",
    mins: 20, skills: ["grammar", "vocabulary", "pronunciation"],
    goal: {
      en: "You will be able to describe your daily routine and other people's habits in the Present Simple.",
      ru: "Вы сможете рассказывать о своём распорядке дня и о привычках других людей в Present Simple.",
      uz: "Siz Present Simple yordamida kun tartibingiz va boshqa odamlarning odatlari haqida gapira olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Habits, routines and facts", ru: "Привычки, распорядок дня и факты", uz: "Odatlar, kun tartibi va faktlar" },
        body: {
          en: "The Present Simple describes regular habits and routines. We also use it for general facts. Time words like every day, always, usually and on Mondays often go with it.",
          ru: "Present Simple используется для описания регулярных действий, привычек и общих фактов. С ним часто употребляются слова every day (каждый день), always (всегда), usually (обычно) и on Mondays (по понедельникам).",
          uz: "Present Simple odatiy harakatlar, muntazam bajariladigan ishlar va umumiy faktlarni ifodalash uchun ishlatiladi. U bilan ko‘pincha every day (har kuni), always (doim), usually (odatda) va on Mondays (dushanba kunlari) kabi so‘zlar keladi.",
        },
        rules: [
          {
            en: "I / you / we / they + base verb: I work, they live.",
            ru: "I / you / we / they + глагол в начальной форме: I work, they live.",
            uz: "I / you / we / they + fe’lning boshlang‘ich shakli: I work, they live.",
          },
          {
            en: "He / she / it + verb + -s: she works, it rains.",
            ru: "He / she / it (третье лицо единственного числа) + глагол с окончанием -s: she works, it rains.",
            uz: "He / she / it (uchinchi shaxs birlik) + fe’l + -s: she works, it rains.",
          },
          {
            en: "Always and usually go before the main verb: I usually walk to school.",
            ru: "Always и usually ставятся перед основным глаголом: I usually walk to school.",
            uz: "Always va usually asosiy fe’ldan oldin keladi: I usually walk to school.",
          },
          {
            en: "Two or more people (my parents, Aziz and Timur) = they, so no -s: My parents work in Tashkent.",
            ru: "Два и больше человек (my parents, Aziz and Timur) = they, поэтому без -s: My parents work in Tashkent.",
            uz: "Ikki va undan ortiq kishi (my parents, Aziz and Timur) = they, shuning uchun -s qo‘shilmaydi: My parents work in Tashkent.",
          },
          {
            en: "Do NOT use it for an action happening right now: Look! It's raining. (That is the Present Continuous, a later lesson.)",
            ru: "НЕ используйте его для действия, которое происходит прямо сейчас: Look! It's raining. (Это Present Continuous — будет в следующих уроках.)",
            uz: "Hozir, aynan shu paytda bo‘layotgan ish uchun ishlatilMAYDI: Look! It's raining. (Bu Present Continuous — keyingi darslarda o‘tiladi.)",
          },
        ],
        pattern: "I / you / we / they + verb · he / she / it + verb-s",
      },
      {
        t: "explain",
        head: { en: "Spelling: -s, -es, -ies", ru: "Правописание: -s, -es, -ies", uz: "Imlo: -s, -es, -ies" },
        body: {
          en: "Most verbs just add -s: work → works, play → plays. Some verbs need -es or -ies, and the verb have changes to has.",
          ru: "Большинство глаголов просто получают -s: work → works, play → plays. Некоторым глаголам нужно -es или -ies, а глагол have превращается в has.",
          uz: "Ko‘pchilik fe’llarga shunchaki -s qo‘shiladi: work → works, play → plays. Ba’zi fe’llarga -es yoki -ies qo‘shiladi, have fe’li esa has shakliga o‘tadi.",
        },
        rules: [
          {
            en: "After -s, -sh, -ch, -x and -o, add -es: misses, washes, watches, fixes, goes, does.",
            ru: "После -s, -sh, -ch, -x и -o добавляется -es: misses, washes, watches, fixes, goes, does.",
            uz: "-s, -sh, -ch, -x va -o bilan tugaydigan fe’llarga -es qo‘shiladi: misses, washes, watches, fixes, goes, does.",
          },
          {
            en: "Consonant + y → -ies: study → studies, cry → cries. Vowel + y → just -s: play → plays.",
            ru: "Согласная + y → -ies: study → studies, cry → cries. Гласная + y → просто -s: play → plays.",
            uz: "Undosh + y → -ies: study → studies, cry → cries. Unli + y → faqat -s: play → plays.",
          },
          {
            en: "Special form: have → has. She has breakfast at seven.",
            ru: "Особая форма: have → has. She has breakfast at seven.",
            uz: "Alohida shakl: have → has. She has breakfast at seven.",
          },
        ],
        pattern: "he / she / it + verb-s / -es / -ies",
      },
      {
        t: "explain",
        head: { en: "Saying the ending: /s/, /z/ or /ɪz/", ru: "Как произносить окончание: /s/, /z/ или /ɪz/", uz: "Qo‘shimchani talaffuz qilish: /s/, /z/ yoki /ɪz/" },
        body: {
          en: "The -s ending has three sounds. Listen to the last sound of the base verb. After a hard, quiet sound (p, t, k, f) say /s/. After a vowel or a soft, voiced sound (b, d, g, l, m, n, v) say /z/. After s, z, sh, ch, x and ge, add a new syllable /ɪz/.",
          ru: "Окончание -s звучит по-разному. Слушайте последний звук глагола. После глухих звуков (p, t, k, f) произносится /s/. После гласных и звонких звуков (b, d, g, l, m, n, v) — /z/. После s, z, sh, ch, x и ge появляется целый слог /ɪz/.",
          uz: "-s qo‘shimchasi uch xil talaffuz qilinadi. Fe’lning oxirgi tovushiga quloq soling. Jarangsiz tovushlardan (p, t, k, f) keyin /s/ deyiladi. Unli va jarangli tovushlardan (b, d, g, l, m, n, v) keyin — /z/. s, z, sh, ch, x va ge dan keyin esa yangi bo‘g‘in /ɪz/ qo‘shiladi.",
        },
        rules: [
          { en: "/s/: works, eats, gets up, sleeps, cooks.", ru: "/s/ (как русское «с»): works, eats, gets up, sleeps, cooks.", uz: "/s/: works, eats, gets up, sleeps, cooks." },
          { en: "/z/: plays, goes, lives, reads, comes, studies.", ru: "/z/ (как русское «з»): plays, goes, lives, reads, comes, studies.", uz: "/z/: plays, goes, lives, reads, comes, studies." },
          {
            en: "/ɪz/ (one extra syllable): washes, watches, fixes, brushes, uses. watch = 1 syllable, watch-es = 2.",
            ru: "/ɪz/ (лишний слог): washes, watches, fixes, brushes, uses. watch — один слог, watch-es — два.",
            uz: "/ɪz/ (qo‘shimcha bo‘g‘in): washes, watches, fixes, brushes, uses. watch — bitta bo‘g‘in, watch-es — ikkita.",
          },
        ],
        pattern: "/s/ works · /z/ plays · /ɪz/ watches",
      },
      {
        t: "examples",
        items: [
          { en: "I go to school every day.", tr: { ru: "Я хожу в школу каждый день.", uz: "Men har kuni maktabga boraman." }, hl: "go" },
          {
            en: "My parents get up at six.", tr: { ru: "Мои родители встают в шесть.", uz: "Ota-onam oltida turishadi." }, hl: "get up",
            note: {
              en: "My parents = they, so the verb has no -s.",
              ru: "My parents = they, поэтому глагол без -s.",
              uz: "My parents = they, shuning uchun fe’lga -s qo‘shilmaydi.",
            },
          },
          { en: "Timur washes his face with cold water.", tr: { ru: "Тимур умывается холодной водой.", uz: "Timur yuzini sovuq suv bilan yuvadi." }, hl: "washes" },
          { en: "The shop opens at nine o'clock.", tr: { ru: "Магазин открывается в девять часов.", uz: "Do‘kon soat to‘qqizda ochiladi." }, hl: "opens" },
          { en: "Olga finishes work at five and walks home.", tr: { ru: "Ольга заканчивает работу в пять и идёт домой пешком.", uz: "Olga ishni beshda tugatadi va uyga piyoda qaytadi." }, hl: "finishes" },
          {
            en: "She goes to school every day.", tr: { ru: "Она ходит в школу каждый день.", uz: "U har kuni maktabga boradi." }, hl: "goes",
            note: {
              en: "With he, she and it the verb gets -s or -es: go → goes.",
              ru: "С he, she, it глагол получает -s или -es: go → goes.",
              uz: "He, she, it bilan fe’lga -s yoki -es qo‘shiladi: go → goes.",
            },
          },
          { en: "My brother watches TV every evening.", tr: { ru: "Мой брат смотрит телевизор каждый вечер.", uz: "Akam har kuni kechqurun televizor ko‘radi." }, hl: "watches" },
          {
            en: "Aziza studies English after dinner.", tr: { ru: "Азиза занимается английским после ужина.", uz: "Aziza kechki ovqatdan keyin ingliz tilini o‘rganadi." }, hl: "studies",
            note: {
              en: "study → studies: consonant + y changes to -ies.",
              ru: "study → studies: согласная + y меняется на -ies.",
              uz: "study → studies: undosh + y o‘rniga -ies yoziladi.",
            },
          },
          {
            en: "My dad usually has tea in the morning.", tr: { ru: "Мой папа обычно пьёт чай по утрам.", uz: "Dadam odatda ertalab choy ichadi." }, hl: "has",
            note: {
              en: "have → has with he, she and it. Usually comes before the verb.",
              ru: "С he, she, it глагол have превращается в has. Usually стоит перед глаголом.",
              uz: "He, she, it bilan have o‘rniga has ishlatiladi. Usually fe’ldan oldin turadi.",
            },
          },
          {
            en: "Water boils at 100 degrees Celsius.", tr: { ru: "Вода кипит при температуре 100 градусов по Цельсию.", uz: "Suv Selsiy bo‘yicha 100 darajada qaynaydi." }, hl: "boils",
            note: {
              en: "A general fact also uses the Present Simple.",
              ru: "Общие факты тоже выражаются в Present Simple.",
              uz: "Umumiy faktlar uchun ham Present Simple ishlatiladi.",
            },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "house", ipa: "/haʊs/", pos: "noun",
            def: {
              en: "a building where people live, usually one family",
              ru: "здание, в котором живут люди, обычно одна семья",
              uz: "odamlar yashaydigan bino, odatda bir oila uchun",
            },
            tr: { ru: "дом", uz: "uy" },
            ex: "We live in a big house near the park.",
            exTr: { ru: "Мы живём в большом доме рядом с парком.", uz: "Biz park yonidagi katta uyda yashaymiz." },
          },
          {
            w: "school", ipa: "/skuːl/", pos: "noun",
            def: { en: "a place where children go to learn", ru: "место, куда дети ходят учиться", uz: "bolalar o‘qish uchun boradigan joy" },
            tr: { ru: "школа", uz: "maktab" },
            ex: "My little sister walks to school.",
            exTr: { ru: "Моя младшая сестра ходит в школу пешком.", uz: "Singlim maktabga piyoda boradi." },
          },
          {
            w: "usually", ipa: "/ˈjuːʒuəli/", pos: "adverb",
            def: { en: "in most cases; most of the time", ru: "в большинстве случаев, почти всегда", uz: "ko‘p hollarda, aksariyat vaqtda" },
            tr: { ru: "обычно", uz: "odatda" },
            ex: "We usually have dinner at home.",
            exTr: { ru: "Мы обычно ужинаем дома.", uz: "Biz odatda uyda kechki ovqat qilamiz." },
          },
          {
            w: "get up", ipa: "/ɡet ˈʌp/", pos: "phrasal verb",
            def: { en: "to get out of bed after sleeping", ru: "встать с постели после сна", uz: "uyqudan keyin o‘rindan turmoq" },
            tr: { ru: "вставать", uz: "o‘rnidan turmoq" },
            ex: "She gets up early on weekdays.",
            exTr: { ru: "По будням она встаёт рано.", uz: "U ish kunlari erta turadi." },
          },
          {
            w: "breakfast", ipa: "/ˈbrekfəst/", pos: "noun",
            def: { en: "the first meal of the day, eaten in the morning", ru: "первый приём пищи за день, утром", uz: "kunning birinchi ovqati, ertalab yeyiladi" },
            tr: { ru: "завтрак", uz: "nonushta" },
            ex: "He has breakfast at half past seven.",
            exTr: { ru: "Он завтракает в половине восьмого.", uz: "U soat yetti yarimda nonushta qiladi." },
          },
          {
            w: "wake up", ipa: "/weɪk ˈʌp/", pos: "phrasal verb",
            def: { en: "to stop sleeping", ru: "проснуться, перестать спать", uz: "uyg‘onmoq, uyqudan turmoq" },
            tr: { ru: "просыпаться", uz: "uyg‘onmoq" },
            ex: "I wake up at six, but I get up at half past six.",
            exTr: { ru: "Я просыпаюсь в шесть, но встаю в половине седьмого.", uz: "Men oltida uyg‘onaman, lekin olti yarimda o‘rnimdan turaman." },
          },
          {
            w: "brush", ipa: "/brʌʃ/", pos: "verb",
            def: { en: "to clean something (teeth, hair) with a brush", ru: "чистить щёткой (зубы), расчёсывать (волосы)", uz: "cho‘tka bilan tozalamoq (tish), taramoq (soch)" },
            tr: { ru: "чистить (щёткой)", uz: "cho‘tkalamoq" },
            ex: "She brushes her teeth twice a day.",
            exTr: { ru: "Она чистит зубы два раза в день.", uz: "U kuniga ikki marta tishini yuvadi." },
          },
          {
            w: "wash", ipa: "/wɒʃ/", pos: "verb",
            def: { en: "to clean something with water", ru: "мыть что-то водой", uz: "biror narsani suv bilan tozalamoq" },
            tr: { ru: "мыть", uz: "yuvmoq" },
            ex: "My brother washes the dishes after dinner.",
            exTr: { ru: "Мой брат моет посуду после ужина.", uz: "Ukam kechki ovqatdan keyin idish yuvadi." },
          },
          {
            w: "start", ipa: "/stɑːt/", pos: "verb",
            def: { en: "to begin", ru: "начинать(ся)", uz: "boshlamoq, boshlanmoq" },
            tr: { ru: "начинать", uz: "boshlamoq" },
            ex: "The lesson starts at nine o'clock.",
            exTr: { ru: "Урок начинается в девять часов.", uz: "Dars soat to‘qqizda boshlanadi." },
          },
          {
            w: "finish", ipa: "/ˈfɪnɪʃ/", pos: "verb",
            def: { en: "to stop doing something because it is done", ru: "заканчивать, завершать", uz: "tugatmoq, yakunlamoq" },
            tr: { ru: "заканчивать", uz: "tugatmoq" },
            ex: "Dad finishes work at six.",
            exTr: { ru: "Папа заканчивает работу в шесть.", uz: "Dadam ishni oltida tugatadi." },
          },
          {
            w: "go to bed", ipa: "/ɡəʊ tə ˈbed/", pos: "phrase",
            def: { en: "to lie down in your bed to sleep", ru: "ложиться спать", uz: "uxlash uchun yotmoq" },
            tr: { ru: "ложиться спать", uz: "uxlashga yotmoq" },
            ex: "My little sister goes to bed at nine.",
            exTr: { ru: "Моя младшая сестра ложится спать в девять.", uz: "Singlim soat to‘qqizda uxlashga yotadi." },
          },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "She go to school every day.", right: "She goes to school every day.",
            why: {
              en: "With he, she and it, the verb needs -s or -es: go → goes.",
              ru: "С he, she, it (третье лицо единственного числа) глагол получает -s или -es: go → goes. В русском глагол тоже меняется: я хожу — она ходит.",
              uz: "He, she, it (uchinchi shaxs birlik) bilan fe’lga -s yoki -es qo‘shiladi: go → goes. O‘zbek tilida ham fe’l shaxsga qarab o‘zgaradi: boraman — boradi.",
            },
          },
          {
            wrong: "He studys English every evening.", right: "He studies English every evening.",
            why: {
              en: "When a verb ends in a consonant + y, change y to i and add -es.",
              ru: "Если глагол оканчивается на согласную + y, y меняется на i и добавляется -es.",
              uz: "Agar fe’l undosh + y bilan tugasa, y harfi i ga almashadi va -es qo‘shiladi.",
            },
          },
          {
            wrong: "She is work in a bank.", right: "She works in a bank.",
            why: {
              en: "Do not put am / is / are before another verb in the Present Simple. Just add -s to the verb.",
              ru: "В Present Simple не нужно ставить am / is / are перед смысловым глаголом — достаточно добавить -s: works.",
              uz: "Present Simple gaplarida asosiy fe’ldan oldin am / is / are qo‘yilmaydi — fe’lga -s qo‘shish kifoya: works.",
            },
          },
          {
            wrong: "My parents lives in Bukhara.", right: "My parents live in Bukhara.",
            why: {
              en: "My parents = they. The -s is only for ONE person or thing (he, she, it).",
              ru: "My parents = they. Окончание -s нужно только для ОДНОГО лица или предмета (he, she, it). Не путайте с -s множественного числа у существительных.",
              uz: "My parents = they. -s faqat BITTA shaxs yoki narsa (he, she, it) uchun. Uni otlardagi ko‘plik -s i bilan adashtirmang.",
            },
          },
          {
            wrong: "She washs her face every morning.", right: "She washes her face every morning.",
            why: {
              en: "After -sh (and -s, -ch, -x, -o) write -es. You also hear it: wash-es has two syllables /ɪz/.",
              ru: "После -sh (а также -s, -ch, -x, -o) пишется -es. Это слышно: wash-es — два слога, /ɪz/.",
              uz: "-sh (shuningdek -s, -ch, -x, -o) dan keyin -es yoziladi. Bu eshitiladi ham: wash-es — ikki bo‘g‘in, /ɪz/.",
            },
          },
        ],
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-routines-e1", kind: "mc", instr: CHOOSE,
          prompt: "He ___ to work by bus every day.",
          options: ["go", "goes", "going", "is go"], answer: 1,
          wrong: {
            0: {
              en: "Go is for I, you, we and they. With he, the verb needs -es.",
              ru: "Go используется с I, you, we, they. С he глаголу нужно -es.",
              uz: "Go I, you, we, they bilan ishlatiladi. He bilan fe’lga -es kerak.",
            },
            3: {
              en: "Do not put is before another verb in the Present Simple.",
              ru: "В Present Simple is не ставится перед другим глаголом.",
              uz: "Present Simple gaplarida boshqa fe’ldan oldin is qo‘yilmaydi.",
            },
          },
          hint: {
            en: "Look at the subject. Is it I / you / we / they or he / she / it?",
            ru: "Посмотрите на подлежащее: это I / you / we / they или he / she / it?",
            uz: "Egaga qarang: u I / you / we / they mi yoki he / she / it mi?",
          },
          why: {
            en: "He is third person singular, so the verb takes -es: go → goes.",
            ru: "He — третье лицо единственного числа, поэтому глагол получает -es: go → goes.",
            uz: "He — uchinchi shaxs birlik, shuning uchun fe’lga -es qo‘shiladi: go → goes.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-routines-e2", kind: "fill", instr: FILL_VERB,
          prompt: "She ___ (watch) TV every evening.",
          answer: ["watches"],
          tr: { ru: "Она смотрит телевизор каждый вечер.", uz: "U har kuni kechqurun televizor ko‘radi." },
          hint: {
            en: "The subject is she, and the verb ends in -ch.",
            ru: "Подлежащее — she, а глагол оканчивается на -ch.",
            uz: "Ega — she, fe’l esa -ch bilan tugaydi.",
          },
          why: {
            en: "With she the verb takes an ending, and after -ch the ending is -es: watch → watches.",
            ru: "С she глагол получает окончание, а после -ch это -es: watch → watches.",
            uz: "She bilan fe’lga qo‘shimcha qo‘shiladi, -ch dan keyin esa bu -es bo‘ladi: watch → watches.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-routines-e3", kind: "match",
          instr: { en: "Match each phrase with its meaning.", ru: "Соедините каждое выражение с его значением.", uz: "Har bir iborani uning ma’nosi bilan moslashtiring." },
          pairs: [
            { en: "get up", m: { en: "to leave your bed in the morning", ru: "вставать (с постели)", uz: "o‘rnidan turmoq" } },
            { en: "have breakfast", m: { en: "to eat your morning meal", ru: "завтракать", uz: "nonushta qilmoq" } },
            { en: "go to school", m: { en: "to travel to the place where you study", ru: "ходить в школу", uz: "maktabga bormoq" } },
            { en: "do homework", m: { en: "to do school tasks at home", ru: "делать домашнее задание", uz: "uy vazifasini bajarmoq" } },
            { en: "go to bed", m: { en: "to lie down to sleep at night", ru: "ложиться спать", uz: "uxlashga yotmoq" } },
          ],
          hint: {
            en: "Think about what you do in the morning and in the evening.",
            ru: "Вспомните, что вы делаете утром и вечером.",
            uz: "Ertalab va kechqurun nima qilishingizni eslang.",
          },
          why: {
            en: "These phrases describe a typical day: get up, have breakfast, go to school, do homework, go to bed.",
            ru: "Эти выражения описывают обычный день: get up, have breakfast, go to school, do homework, go to bed.",
            uz: "Bu iboralar odatiy kunni tasvirlaydi: get up, have breakfast, go to school, do homework, go to bed.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-routines-e4", kind: "order", instr: ORDER,
          words: ["My", "sister", "always", "gets", "up", "at", "seven"], extra: ["get"],
          tr: { ru: "Моя сестра всегда встаёт в семь.", uz: "Singlim har doim soat yettida turadi." },
          hint: {
            en: "Words like always go before the main verb. My sister = she.",
            ru: "Слова вроде always ставятся перед основным глаголом. My sister = she.",
            uz: "Always kabi so‘zlar asosiy fe’ldan oldin keladi. My sister = she.",
          },
          why: {
            en: "Subject + always + verb-s + the rest: My sister always gets up at seven. My sister = she, so we use gets, not get.",
            ru: "Подлежащее + always + глагол с -s + остальное: My sister always gets up at seven. My sister = she, поэтому gets, а не get.",
            uz: "Ega + always + -s qo‘shilgan fe’l + qolgan qism: My sister always gets up at seven. My sister = she, shuning uchun get emas, gets.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-routines-e5", kind: "fix", instr: FIX,
          sentence: "Madina have a big house near the park.", at: 1, answer: ["has"],
          hint: {
            en: "One verb has a special form with he, she and it.",
            ru: "У одного глагола особая форма с he, she, it.",
            uz: "Bitta fe’lning he, she, it bilan alohida shakli bor.",
          },
          why: {
            en: "Madina = she, and have becomes has with he, she and it: Madina has a big house.",
            ru: "Madina = she, а с he, she, it глагол have превращается в has: Madina has a big house.",
            uz: "Madina = she, he, she, it bilan esa have fe’li has shakliga o‘tadi: Madina has a big house.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-routines-e6", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "He watchs TV every evening.",
            "She plays tennis on Sundays.",
            "The baby crys at night.",
            "My parents live in Tashkent.",
            "Tom has two sisters.",
          ],
          answer: [1, 3, 4],
          hint: {
            en: "Check how the -s ending is spelled in each sentence.",
            ru: "Проверьте, как написано окончание -s в каждом предложении.",
            uz: "Har bir gapda -s qo‘shimchasi qanday yozilganini tekshiring.",
          },
          why: {
            en: "Watch → watches (-es after -ch) and cry → cries (consonant + y → -ies). Plays, live (with they) and has are correct.",
            ru: "Watch → watches (после -ch пишем -es), cry → cries (согласная + y → -ies). Plays, live (с they) и has — правильно.",
            uz: "Watch → watches (-ch dan keyin -es), cry → cries (undosh + y → -ies). Plays, live (they bilan) va has to‘g‘ri.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-routines-e7", kind: "listen", instr: LISTEN,
          say: "My sister Lola works in a hospital. She starts at eight and finishes at four.",
          prompt: "Lola finishes work at …",
          options: ["eight o'clock", "six o'clock", "four o'clock"], answer: 2,
          hint: {
            en: "Listen for the verb finishes.",
            ru: "Обратите внимание на глагол finishes.",
            uz: "Finishes fe’liga e’tibor bering.",
          },
          why: {
            en: "The speaker says: “She starts at eight and finishes at four.”",
            ru: "Говорящий сообщает: «She starts at eight and finishes at four» — она заканчивает работу в четыре.",
            uz: "So‘zlovchi shunday deydi: “She starts at eight and finishes at four” — u ishni soat to‘rtda tugatadi.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-routines-e8", kind: "dict", instr: DICT,
          say: "He usually gets up at six.",
          answer: ["He usually gets up at six.", "He usually gets up at 6."],
          hint: {
            en: "Remember the -s on the verb after he.",
            ru: "Не забудьте про -s у глагола после he.",
            uz: "He dan keyingi fe’ldagi -s ni unutmang.",
          },
          why: {
            en: "He + usually + gets: usually goes before the verb, and the verb takes -s with he.",
            ru: "He + usually + gets: usually стоит перед глаголом, а глагол с he получает -s.",
            uz: "He + usually + gets: usually fe’ldan oldin turadi, he bilan esa fe’lga -s qo‘shiladi.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-routines-e9", kind: "fill", instr: FILL_VERB,
          prompt: "Timur ___ (fix) cars in a small garage.",
          answer: ["fixes"],
          tr: { ru: "Тимур чинит машины в маленьком гараже.", uz: "Timur kichik garajda mashinalarni tuzatadi." },
          hint: {
            en: "Timur = he, and the verb ends in -x.",
            ru: "Timur = he, а глагол оканчивается на -x.",
            uz: "Timur = he, fe’l esa -x bilan tugaydi.",
          },
          why: {
            en: "After -x we add -es: fix → fixes. Say it with an extra syllable: fix-es /ɪz/.",
            ru: "После -x добавляем -es: fix → fixes. Произносится с лишним слогом: fix-es /ɪz/.",
            uz: "-x dan keyin -es qo‘shiladi: fix → fixes. Qo‘shimcha bo‘g‘in bilan aytiladi: fix-es /ɪz/.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-routines-e10", kind: "fill", instr: FILL_VERB,
          prompt: "The baby ___ (cry) when she is hungry.",
          answer: ["cries"],
          tr: { ru: "Малышка плачет, когда хочет есть.", uz: "Chaqaloq qorni ochganda yig‘laydi." },
          hint: {
            en: "Look at the last two letters: r + y. Is r a vowel or a consonant?",
            ru: "Посмотрите на последние две буквы: r + y. r — гласная или согласная?",
            uz: "Oxirgi ikki harfga qarang: r + y. r unlimi yoki undoshmi?",
          },
          why: {
            en: "Consonant + y → -ies: cry → cries. (But vowel + y: play → plays.)",
            ru: "Согласная + y → -ies: cry → cries. (Но гласная + y: play → plays.)",
            uz: "Undosh + y → -ies: cry → cries. (Lekin unli + y: play → plays.)",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-routines-e11", kind: "mc",
          instr: { en: "Say the verbs aloud. Choose the answer.", ru: "Произнесите глаголы вслух. Выберите ответ.", uz: "Fe’llarni ovoz chiqarib ayting. Javobni tanlang." },
          prompt: "Which verb ends with the sound /ɪz/ (an extra syllable)?",
          options: ["works", "plays", "brushes", "lives"], answer: 2,
          wrong: {
            0: {
              en: "works ends in /s/: k is a hard, quiet sound.",
              ru: "works оканчивается на /s/: k — глухой звук.",
              uz: "works /s/ bilan tugaydi: k — jarangsiz tovush.",
            },
            1: {
              en: "plays ends in /z/: after a vowel sound we say /z/.",
              ru: "plays оканчивается на /z/: после гласного звука произносится /z/.",
              uz: "plays /z/ bilan tugaydi: unli tovushdan keyin /z/ aytiladi.",
            },
          },
          hint: {
            en: "Which base verb ends in s, sh, ch or x?",
            ru: "Какой глагол в начальной форме оканчивается на s, sh, ch или x?",
            uz: "Qaysi fe’lning boshlang‘ich shakli s, sh, ch yoki x bilan tugaydi?",
          },
          why: {
            en: "brush ends in -sh, so brushes has an extra syllable: brush-es /ɪz/.",
            ru: "brush оканчивается на -sh, поэтому в brushes появляется лишний слог: brush-es /ɪz/.",
            uz: "brush -sh bilan tugaydi, shuning uchun brushes da qo‘shimcha bo‘g‘in bor: brush-es /ɪz/.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-routines-e12", kind: "fix", instr: FIX,
          sentence: "My parents works in a hospital in Samarkand.", at: 2, answer: ["work"],
          hint: {
            en: "My parents = he, she or they?",
            ru: "My parents = he, she или they?",
            uz: "My parents = he, she yoki they?",
          },
          why: {
            en: "My parents = they, so the verb has no -s: My parents work in a hospital.",
            ru: "My parents = they, поэтому глагол без -s: My parents work in a hospital.",
            uz: "My parents = they, shuning uchun fe’lga -s qo‘shilmaydi: My parents work in a hospital.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-routines-e13", kind: "order", instr: ORDER,
          words: ["Timur", "gets", "up", "very", "early."], extra: ["get"],
          tr: { ru: "Тимур встаёт очень рано.", uz: "Timur juda erta turadi." },
          hint: {
            en: "Timur = he. Get up stays together; very goes before early.",
            ru: "Timur = he. Get up не разделяем; very стоит перед early.",
            uz: "Timur = he. Get up birga turadi; very early dan oldin keladi.",
          },
          why: {
            en: "Timur gets up very early. Timur = he, so gets (not get).",
            ru: "Timur gets up very early. Timur = he, поэтому gets, а не get.",
            uz: "Timur gets up very early. Timur = he, shuning uchun get emas, gets.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-routines-e14", kind: "listen", instr: LISTEN,
          say: "Anna lives in London. She works in a shop, and she starts work at nine. In the evening she reads books.",
          prompt: "Where does Anna work?",
          options: ["In a school", "In a shop", "In a hospital"], answer: 1,
          wrong: {
            0: {
              en: "Listen again: Anna doesn't work in a school.",
              ru: "Послушайте ещё раз: Анна работает не в школе.",
              uz: "Yana tinglang: Anna maktabda ishlamaydi.",
            },
          },
          hint: {
            en: "Listen for the verb works.",
            ru: "Обратите внимание на глагол works.",
            uz: "Works fe’liga quloq soling.",
          },
          why: {
            en: "The speaker says: “She works in a shop.”",
            ru: "Говорящий сообщает: «She works in a shop» — она работает в магазине.",
            uz: "So‘zlovchi shunday deydi: “She works in a shop” — u do‘konda ishlaydi.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-routines-e15", kind: "dict", instr: DICT,
          say: "My sister brushes her teeth and goes to bed.",
          answer: ["My sister brushes her teeth and goes to bed."],
          hint: {
            en: "Two verbs, both with he/she endings: -es and -es.",
            ru: "Два глагола, оба с окончанием для she: -es и -es.",
            uz: "Ikkita fe’l, ikkalasi ham she uchun qo‘shimcha bilan: -es va -es.",
          },
          why: {
            en: "My sister = she: brush → brushes (/ɪz/), go → goes (/z/).",
            ru: "My sister = she, поэтому: brush → brushes (/ɪz/), go → goes (/z/).",
            uz: "My sister = she, shuning uchun: brush → brushes (/ɪz/), go → goes (/z/).",
          },
        },
      },
      {
        t: "dialog",
        lines: [
          { who: "Karim", voice: "m", text: "What time do you get up, Aziza?", tr: { ru: "Во сколько ты встаёшь, Азиза?", uz: "Aziza, sen soat nechada turasan?" } },
          { who: "Aziza", voice: "f", text: "At six. I do my exercises, and then I have breakfast.", tr: { ru: "В шесть. Я делаю зарядку, а потом завтракаю.", uz: "Oltida. Badantarbiya qilaman, keyin nonushta qilaman." } },
          { who: "Karim", voice: "m", text: "Wow! My brother gets up at six too. He runs in the park.", tr: { ru: "Ого! Мой брат тоже встаёт в шесть. Он бегает в парке.", uz: "Voy! Akam ham oltida turadi. U parkda yuguradi." } },
          { who: "Aziza", voice: "f", text: "And you? When do you get up?", tr: { ru: "А ты? Когда ты встаёшь?", uz: "Sen-chi? Qachon turasan?" } },
          { who: "Karim", voice: "m", text: "At eight… School starts at half past eight!", tr: { ru: "В восемь… Школа начинается в половине девятого!", uz: "Sakkizda… Maktab sakkiz yarimda boshlanadi-ku!" } },
        ],
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen to each sentence and repeat it aloud. Copy the speaker's rhythm.",
          ru: "Послушайте каждое предложение и повторите его вслух. Копируйте ритм диктора.",
          uz: "Har bir gapni tinglang va ovoz chiqarib takrorlang. Suxandonning ohangiga taqlid qiling.",
        },
        lines: [
          { voice: "f", text: "I get up at seven o'clock.", tr: { ru: "Я встаю в семь часов.", uz: "Men soat yettida turaman." } },
          { voice: "m", text: "She goes to school every day.", tr: { ru: "Она ходит в школу каждый день.", uz: "U har kuni maktabga boradi." } },
          { voice: "f", text: "My brother watches TV in the evening.", tr: { ru: "Мой брат смотрит телевизор вечером.", uz: "Akam kechqurun televizor ko‘radi." } },
          { voice: "m", text: "We have dinner at eight.", tr: { ru: "Мы ужинаем в восемь.", uz: "Biz soat sakkizda kechki ovqat qilamiz." } },
          { voice: "f2", text: "He works, she plays, and Timur washes the dishes.", tr: { ru: "Он работает, она играет, а Тимур моет посуду.", uz: "U ishlaydi, u o‘ynaydi, Timur esa idish yuvadi." } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Write 4–5 sentences about your daily routine. Use the Present Simple and at least one sentence about another person (he or she).",
          ru: "Напишите 4–5 предложений о своём распорядке дня. Используйте Present Simple и хотя бы одно предложение о другом человеке (he или she).",
          uz: "Kun tartibingiz haqida 4–5 ta gap yozing. Present Simple dan foydalaning va kamida bitta gap boshqa odam (he yoki she) haqida bo‘lsin.",
        },
        tips: [
          { en: "Start with the time: I get up at seven.", ru: "Начните со времени: I get up at seven.", uz: "Vaqtdan boshlang: I get up at seven." },
          { en: "Remember -s with he and she: My mother works…", ru: "Не забудьте -s с he и she: My mother works…", uz: "He va she bilan -s ni unutmang: My mother works…" },
          { en: "Check the spelling: watches, studies, has.", ru: "Проверьте правописание: watches, studies, has.", uz: "Imloni tekshiring: watches, studies, has." },
        ],
        model: "I get up at seven o'clock and have breakfast with my family. I go to school at eight. After school I do my homework and play football with my friends. My mother works in a hospital. In the evening we have dinner together and I go to bed at ten.",
        modelTr: {
          ru: "Я встаю в семь часов и завтракаю с семьёй. В восемь я иду в школу. После школы я делаю уроки и играю в футбол с друзьями. Моя мама работает в больнице. Вечером мы вместе ужинаем, и я ложусь спать в десять.",
          uz: "Men soat yettida turaman va oilam bilan nonushta qilaman. Sakkizda maktabga boraman. Maktabdan keyin uy vazifamni qilaman va do‘stlarim bilan futbol o‘ynayman. Onam kasalxonada ishlaydi. Kechqurun birga kechki ovqat qilamiz va men soat o‘nda uxlashga yotaman.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-ps-routines-q1", kind: "mc",
        instr: { en: "Choose the correct answer.", ru: "Выберите правильный ответ.", uz: "To‘g‘ri javobni tanlang." },
        prompt: "My sister ___ English every morning.",
        options: ["study", "studies", "studys"], answer: 1,
        hint: { en: "she → consonant + y changes.", ru: "she → согласная + y меняется.", uz: "she → undosh + y o‘zgaradi." },
        why: { en: "With she, study → studies: consonant + y becomes -ies.", ru: "С she глагол study превращается в studies: согласная + y даёт -ies.", uz: "She bilan study → studies bo‘ladi: undosh + y o‘rniga -ies yoziladi." },
      },
      {
        id: "a1-ps-routines-q2", kind: "fill",
        instr: { en: "Write the correct form of the verb in brackets.", ru: "Напишите правильную форму глагола в скобках.", uz: "Qavs ichidagi fe’lning to‘g‘ri shaklini yozing." },
        prompt: "My father ___ (watch) the news every evening.",
        answer: ["watches"],
        tr: { ru: "Мой отец каждый вечер смотрит новости.", uz: "Otam har kuni kechqurun yangiliklarni ko‘radi." },
        hint: { en: "After -ch, add -es.", ru: "После -ch добавляется -es.", uz: "-ch dan keyin -es qo‘shiladi." },
        why: { en: "watch ends in -ch, so with he it is watches.", ru: "watch оканчивается на -ch, поэтому с he будет watches.", uz: "watch -ch bilan tugaydi, shuning uchun he bilan watches bo‘ladi." },
      },
      {
        id: "a1-ps-routines-q3", kind: "mc",
        instr: { en: "Choose the correct answer.", ru: "Выберите правильный ответ.", uz: "To‘g‘ri javobni tanlang." },
        prompt: "They ___ in Tashkent.",
        options: ["lives", "live", "living"], answer: 1,
        hint: { en: "they is not he/she/it.", ru: "they — это не he/she/it.", uz: "they — he/she/it emas." },
        why: { en: "With I, you, we and they the verb has no -s: They live in Tashkent.", ru: "С I, you, we, they глагол без -s: They live in Tashkent.", uz: "I, you, we, they bilan fe’lga -s qo‘shilmaydi: They live in Tashkent." },
      },
      {
        id: "a1-ps-routines-q4", kind: "fix",
        instr: { en: "Find the wrong word and correct it.", ru: "Найдите неправильное слово и исправьте его.", uz: "Noto‘g‘ri so‘zni toping va tuzating." },
        sentence: "She have breakfast at seven o'clock.", at: 1, answer: ["has"],
        hint: { en: "have is special with he and she.", ru: "have — особый глагол с he и she.", uz: "have fe’li he va she bilan alohida shakl oladi." },
        why: { en: "With she, have changes to has: She has breakfast at seven o'clock.", ru: "С she глагол have превращается в has: She has breakfast at seven o'clock.", uz: "She bilan have o‘rniga has ishlatiladi: She has breakfast at seven o'clock." },
      },
      {
        id: "a1-ps-routines-q5", kind: "order",
        instr: { en: "Put the words in the correct order.", ru: "Расставьте слова в правильном порядке.", uz: "So‘zlarni to‘g‘ri tartibda joylashtiring." },
        words: ["I", "usually", "walk", "to", "school"],
        tr: { ru: "Я обычно хожу в школу пешком.", uz: "Men odatda maktabga piyoda boraman." },
        hint: { en: "usually goes before the main verb.", ru: "usually ставится перед основным глаголом.", uz: "usually asosiy fe’ldan oldin keladi." },
        why: { en: "Adverbs like usually go before the main verb: I usually walk to school.", ru: "Наречия вроде usually стоят перед основным глаголом: I usually walk to school.", uz: "usually kabi ravishlar asosiy fe’ldan oldin keladi: I usually walk to school." },
      },
    ],
  },
  {
    id: "a1-ps-do", level: "a1", unit: "a1-u3", title: "Present Simple: do and does",
    mins: 20, skills: ["grammar", "listening", "speaking"],
    goal: {
      en: "You will be able to make negative sentences, ask questions and give short answers in the Present Simple with do and does.",
      ru: "Вы сможете строить отрицательные предложения, задавать вопросы и давать краткие ответы в Present Simple с помощью do и does.",
      uz: "Siz do va does yordamida Present Simple zamonida inkor gaplar tuza olasiz, savol bera olasiz va qisqa javob qaytara olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Negatives: don't and doesn't", ru: "Отрицание: don't и doesn't", uz: "Inkor gaplar: don't va doesn't" },
        body: {
          en: "To make a negative sentence, put don't (do not) or doesn't (does not) before the main verb. Use doesn't with he, she and it, and don't with I, you, we and they. After don't and doesn't, the verb is always in the base form.",
          ru: "Чтобы построить отрицательное предложение, поставьте don't (do not) или doesn't (does not) перед основным глаголом. Doesn't используется с he, she, it, а don't — с I, you, we, they. После don't и doesn't глагол всегда стоит в начальной форме.",
          uz: "Inkor gap tuzish uchun asosiy fe’ldan oldin don't (do not) yoki doesn't (does not) qo‘yiladi. Doesn't he, she, it bilan, don't esa I, you, we, they bilan ishlatiladi. Don't va doesn't dan keyin fe’l doim boshlang‘ich shaklda bo‘ladi.",
        },
        rules: [
          {
            en: "I / you / we / they + don't + verb: They don't eat meat.",
            ru: "I / you / we / they + don't + глагол: They don't eat meat.",
            uz: "I / you / we / they + don't + fe’l: They don't eat meat.",
          },
          {
            en: "He / she / it + doesn't + verb: She doesn't drink coffee.",
            ru: "He / she / it + doesn't + глагол: She doesn't drink coffee.",
            uz: "He / she / it + doesn't + fe’l: She doesn't drink coffee.",
          },
          {
            en: "The -s is already in doesn't, so the main verb has no -s: She doesn't like (not likes).",
            ru: "Окончание -s уже есть в doesn't, поэтому у основного глагола его нет: She doesn't like (а не likes).",
            uz: "-s qo‘shimchasi doesn't ichida bor, shuning uchun asosiy fe’lga -s qo‘shilmaydi: She doesn't like (likes emas).",
          },
        ],
        pattern: "subject + don't / doesn't + base verb",
      },
      {
        t: "explain",
        head: { en: "Questions and short answers", ru: "Вопросы и краткие ответы", uz: "So‘roq gaplar va qisqa javoblar" },
        body: {
          en: "To ask a question, put Do or Does before the subject: Do you like tea? Does she play football? Why is it “she goes” but “Does she go?” Because the -s moves to the helper verb (do → does), so the main verb goes back to its base form.",
          ru: "Чтобы задать вопрос, поставьте Do или Does перед подлежащим: Do you like tea? Does she play football? Почему говорят «she goes», но «Does she go?» Потому что окончание -s переходит к вспомогательному глаголу (do → does), и основной глагол возвращается в начальную форму.",
          uz: "Savol berish uchun Do yoki Does egadan oldin qo‘yiladi: Do you like tea? Does she play football? Nega “she goes”, lekin “Does she go?” deyiladi? Chunki -s yordamchi fe’lga o‘tadi (do → does), asosiy fe’l esa boshlang‘ich shakliga qaytadi.",
        },
        rules: [
          {
            en: "Do + I / you / we / they + verb …? Do they live here?",
            ru: "Do + I / you / we / they + глагол …? Do they live here?",
            uz: "Do + I / you / we / they + fe’l …? Do they live here?",
          },
          {
            en: "Does + he / she / it + verb …? Does he work on Saturdays?",
            ru: "Does + he / she / it + глагол …? Does he work on Saturdays?",
            uz: "Does + he / she / it + fe’l …? Does he work on Saturdays?",
          },
          {
            en: "Short answers: Yes, I do. / No, I don't. Yes, she does. / No, she doesn't. The main verb is not repeated.",
            ru: "Краткие ответы: Yes, I do. / No, I don't. Yes, she does. / No, she doesn't. Основной глагол в них не повторяется.",
            uz: "Qisqa javoblar: Yes, I do. / No, I don't. Yes, she does. / No, she doesn't. Ularda asosiy fe’l takrorlanmaydi.",
          },
        ],
        pattern: "Do / Does + subject + base verb … ?",
      },
      {
        t: "explain",
        head: { en: "Wh-questions, and when NOT to use do", ru: "Специальные вопросы и когда do НЕ нужен", uz: "Wh-savollar va do kerak bo‘lmagan holatlar" },
        body: {
          en: "For more information, put a question word before do / does: Where do you live? What time does the shop open? The order is the same as in a yes/no question. But do NOT use do / does with the verb be: Are you a student? She isn't at home. And have becomes have again after does / doesn't: She has a cat → Does she have a cat? She doesn't have a cat.",
          ru: "Чтобы узнать подробности, поставьте вопросительное слово перед do / does: Where do you live? What time does the shop open? Порядок слов тот же, что в общем вопросе. Но с глаголом be do / does НЕ используется: Are you a student? She isn't at home. А has после does / doesn't снова становится have: She has a cat → Does she have a cat? She doesn't have a cat.",
          uz: "Batafsil ma’lumot so‘rash uchun so‘roq so‘zi do / does dan oldin qo‘yiladi: Where do you live? What time does the shop open? So‘z tartibi ha/yo‘q savolidagi kabi. Lekin be fe’li bilan do / does ishlatilMAYDI: Are you a student? She isn't at home. Has esa does / doesn't dan keyin yana have bo‘ladi: She has a cat → Does she have a cat? She doesn't have a cat.",
        },
        rules: [
          {
            en: "Where / What / What time / When + do / does + subject + base verb? Where does Aziz work?",
            ru: "Where / What / What time / When + do / does + подлежащее + глагол? Where does Aziz work?",
            uz: "Where / What / What time / When + do / does + ega + fe’l? Where does Aziz work?",
          },
          {
            en: "With be, no do: Is he tired? (NOT Does he be tired?) · I'm not hungry. (NOT I don't am hungry.)",
            ru: "С be — без do: Is he tired? (НЕ Does he be tired?) · I'm not hungry. (НЕ I don't am hungry.)",
            uz: "Be bilan do ishlatilmaydi: Is he tired? (Does he be tired? — XATO) · I'm not hungry. (I don't am hungry — XATO.)",
          },
          {
            en: "has → doesn't have / Does … have? (have again after does): He doesn't have a car.",
            ru: "has → doesn't have / Does … have? (после does снова have): He doesn't have a car.",
            uz: "has → doesn't have / Does … have? (does dan keyin yana have): He doesn't have a car.",
          },
        ],
        pattern: "Wh-word + do / does + subject + base verb … ?",
      },
      {
        t: "examples",
        items: [
          { en: "I don't drink coffee.", tr: { ru: "Я не пью кофе.", uz: "Men qahva ichmayman." }, hl: "don't drink" },
          { en: "Where do you live? — In Samarkand.", tr: { ru: "Где ты живёшь? — В Самарканде.", uz: "Qayerda yashaysan? — Samarqandda." }, hl: "Where do you live" },
          {
            en: "What time does the film start?", tr: { ru: "Во сколько начинается фильм?", uz: "Film soat nechada boshlanadi?" }, hl: "does the film start",
            note: {
              en: "Question word + does + subject + base verb.",
              ru: "Вопросительное слово + does + подлежащее + начальная форма глагола.",
              uz: "So‘roq so‘zi + does + ega + fe’lning boshlang‘ich shakli.",
            },
          },
          {
            en: "He doesn't have a car.", tr: { ru: "У него нет машины.", uz: "Uning mashinasi yo‘q." }, hl: "doesn't have",
            note: {
              en: "He has a car → He doesn't have a car. After doesn't, has becomes have again.",
              ru: "He has a car → He doesn't have a car. После doesn't снова have.",
              uz: "He has a car → He doesn't have a car. Doesn't dan keyin yana have.",
            },
          },
          { en: "Does Madina speak English? — No, she doesn't.", tr: { ru: "Мадина говорит по-английски? — Нет.", uz: "Madina inglizcha gapiradimi? — Yo‘q, gapirmaydi." }, hl: "No, she doesn't" },
          {
            en: "My sister doesn't eat meat.", tr: { ru: "Моя сестра не ест мясо.", uz: "Opam go‘sht yemaydi." }, hl: "doesn't eat",
            note: { en: "doesn't + eat (not eats).", ru: "doesn't + eat (а не eats).", uz: "doesn't + eat (eats emas)." },
          },
          { en: "Do you live near here?", tr: { ru: "Ты живёшь недалеко отсюда?", uz: "Siz shu yaqin atrofda yashaysizmi?" }, hl: "Do you live" },
          {
            en: "Does she go to school by bus?", tr: { ru: "Она ездит в школу на автобусе?", uz: "U maktabga avtobusda boradimi?" }, hl: "Does she go",
            note: {
              en: "She goes → Does she go? The -s moves to does.",
              ru: "She goes → Does she go? Окончание -s переходит в does.",
              uz: "She goes → Does she go? -s qo‘shimchasi does ga o‘tadi.",
            },
          },
          {
            en: "Does your brother play football? — Yes, he does.", tr: { ru: "Твой брат играет в футбол? — Да, играет.", uz: "Ukangiz futbol o‘ynaydimi? — Ha, o‘ynaydi." }, hl: "Yes, he does",
            note: {
              en: "In a short answer, repeat only do / does, not the main verb.",
              ru: "В кратком ответе повторяем только do / does, без основного глагола.",
              uz: "Qisqa javobda faqat do / does takrorlanadi, asosiy fe’l takrorlanmaydi.",
            },
          },
          {
            en: "Do your parents work on Saturdays? — No, they don't.",
            tr: { ru: "Твои родители работают по субботам? — Нет, не работают.", uz: "Ota-onangiz shanba kunlari ishlaydimi? — Yo‘q, ishlashmaydi." },
            hl: "No, they don't",
          },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "often", ipa: "/ˈɒfn/", pos: "adverb",
            def: { en: "many times; again and again", ru: "много раз, регулярно", uz: "ko‘p marta, qayta-qayta" },
            tr: { ru: "часто", uz: "tez-tez" },
            ex: "Do you often play football?",
            exTr: { ru: "Ты часто играешь в футбол?", uz: "Siz tez-tez futbol o‘ynaysizmi?" },
          },
          {
            w: "weekend", ipa: "/ˌwiːkˈend/", pos: "noun",
            def: {
              en: "Saturday and Sunday, when most people do not work",
              ru: "суббота и воскресенье, когда большинство людей не работает",
              uz: "shanba va yakshanba — ko‘pchilik ishlamaydigan kunlar",
            },
            tr: { ru: "выходные", uz: "dam olish kunlari" },
            ex: "We don't get up early at the weekend.",
            exTr: { ru: "В выходные мы не встаём рано.", uz: "Dam olish kunlari biz erta turmaymiz." },
          },
          {
            w: "meat", ipa: "/miːt/", pos: "noun",
            def: {
              en: "food from animals, for example beef or chicken",
              ru: "еда из животных, например говядина или курица",
              uz: "hayvonlardan olinadigan oziq, masalan, mol yoki tovuq go‘shti",
            },
            tr: { ru: "мясо", uz: "go‘sht" },
            ex: "Does your family eat a lot of meat?",
            exTr: { ru: "Ваша семья ест много мяса?", uz: "Oilangiz ko‘p go‘sht yeydimi?" },
          },
          {
            w: "homework", ipa: "/ˈhəʊmwɜːk/", pos: "noun",
            def: { en: "school work that you do at home", ru: "задания, которые ученик выполняет дома", uz: "o‘quvchi uyda bajaradigan topshiriqlar" },
            tr: { ru: "домашнее задание", uz: "uy vazifasi" },
            ex: "He doesn't do his homework in the morning.",
            exTr: { ru: "Он не делает домашнее задание по утрам.", uz: "U uy vazifasini ertalab qilmaydi." },
          },
          {
            w: "understand", ipa: "/ˌʌndəˈstænd/", pos: "verb",
            def: { en: "to know what something means", ru: "знать, что что-то значит", uz: "biror narsaning ma’nosini bilmoq" },
            tr: { ru: "понимать", uz: "tushunmoq" },
            ex: "I don't understand this word.",
            exTr: { ru: "Я не понимаю это слово.", uz: "Men bu so‘zni tushunmayman." },
          },
          {
            w: "speak", ipa: "/spiːk/", pos: "verb",
            def: { en: "to say words; to use a language", ru: "говорить; владеть языком", uz: "gapirmoq; biror tilda so‘zlashmoq" },
            tr: { ru: "говорить", uz: "gapirmoq" },
            ex: "Does your grandmother speak Russian?",
            exTr: { ru: "Твоя бабушка говорит по-русски?", uz: "Buving ruscha gapiradimi?" },
          },
          {
            w: "drink", ipa: "/drɪŋk/", pos: "verb",
            def: { en: "to take water, tea, milk and so on into your mouth", ru: "пить (воду, чай, молоко и т. д.)", uz: "ichmoq (suv, choy, sut va hokazo)" },
            tr: { ru: "пить", uz: "ichmoq" },
            ex: "I don't drink cola.",
            exTr: { ru: "Я не пью колу.", uz: "Men kola ichmayman." },
          },
          {
            w: "live", ipa: "/lɪv/", pos: "verb",
            def: { en: "to have your home in a place", ru: "жить, иметь дом где-то", uz: "biror joyda yashamoq" },
            tr: { ru: "жить", uz: "yashamoq" },
            ex: "Where do your cousins live?",
            exTr: { ru: "Где живут твои двоюродные братья?", uz: "Amakivachchalaring qayerda yashashadi?" },
          },
          {
            w: "know", ipa: "/nəʊ/", pos: "verb",
            def: { en: "to have information in your head", ru: "знать, иметь информацию", uz: "bilmoq, ma’lumotga ega bo‘lmoq" },
            tr: { ru: "знать", uz: "bilmoq" },
            ex: "Do you know her phone number?",
            exTr: { ru: "Ты знаешь её номер телефона?", uz: "Uning telefon raqamini bilasanmi?" },
          },
          {
            w: "fish", ipa: "/fɪʃ/", pos: "noun",
            def: { en: "an animal that lives in water; also its meat as food", ru: "рыба (животное и еда)", uz: "baliq (suvda yashovchi jonivor va ovqat)" },
            tr: { ru: "рыба", uz: "baliq" },
            ex: "My father doesn't eat fish.",
            exTr: { ru: "Мой папа не ест рыбу.", uz: "Dadam baliq yemaydi." },
          },
          {
            w: "short answer", ipa: "/ʃɔːt ˈɑːnsə/", pos: "phrase",
            def: { en: "a quick answer with yes / no + subject + do / does", ru: "краткий ответ: yes / no + подлежащее + do / does", uz: "qisqa javob: yes / no + ega + do / does" },
            tr: { ru: "краткий ответ", uz: "qisqa javob" },
            ex: "Give a short answer: Yes, I do.",
            exTr: { ru: "Дайте краткий ответ: Yes, I do.", uz: "Qisqa javob bering: Yes, I do." },
          },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "She doesn't likes coffee.", right: "She doesn't like coffee.",
            why: {
              en: "After doesn't, use the base verb without -s. The -s is already in doesn't.",
              ru: "После doesn't глагол стоит в начальной форме, без -s: окончание уже есть в doesn't.",
              uz: "Doesn't dan keyin fe’l -s siz, boshlang‘ich shaklda keladi: -s allaqachon doesn't ichida bor.",
            },
          },
          {
            wrong: "Does she goes to work by car?", right: "Does she go to work by car?",
            why: {
              en: "In a question with does, the main verb loses its -s.",
              ru: "В вопросе с does основной глагол теряет -s.",
              uz: "Does bilan tuzilgan so‘roq gapda asosiy fe’l -s ni yo‘qotadi.",
            },
          },
          {
            wrong: "He not work on Sundays.", right: "He doesn't work on Sundays.",
            why: {
              en: "English needs a helper verb for negatives: don't or doesn't before the main verb.",
              ru: "В русском достаточно частицы «не», а в английском нужен вспомогательный глагол: doesn't + глагол.",
              uz: "O‘zbek tilida inkor fe’lga -ma qo‘shimchasi bilan yasaladi, ingliz tilida esa yordamchi fe’l kerak: doesn't + fe’l.",
            },
          },
          {
            wrong: "Where you live?", right: "Where do you live?",
            why: {
              en: "A question with an ordinary verb needs do / does after the question word.",
              ru: "В русском вопрос можно задать одной интонацией («Где ты живёшь?»), а в английском после вопросительного слова нужен do / does.",
              uz: "O‘zbek tilida savol -mi yoki so‘roq so‘zi bilan yasaladi, ingliz tilida esa so‘roq so‘zidan keyin do / does kerak.",
            },
          },
          {
            wrong: "She don't like tea.", right: "She doesn't like tea.",
            why: {
              en: "With he, she and it, use doesn't, not don't.",
              ru: "С he, she, it нужно doesn't, а не don't.",
              uz: "He, she, it bilan don't emas, doesn't ishlatiladi.",
            },
          },
          {
            wrong: "Do you are a student?", right: "Are you a student?",
            why: {
              en: "Do not use do / does with the verb be. Just move am / is / are to the front.",
              ru: "С глаголом be do / does не используется. Просто поставьте am / is / are в начало.",
              uz: "Be fe’li bilan do / does ishlatilmaydi. am / is / are ni gap boshiga qo‘yish kifoya.",
            },
          },
        ],
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-do-e1", kind: "mc", instr: CHOOSE,
          prompt: "My brother ___ eat fish.",
          options: ["don't", "isn't", "doesn't", "not"], answer: 2,
          wrong: {
            0: {
              en: "Don't goes with I, you, we and they. My brother = he.",
              ru: "Don't используется с I, you, we, they. My brother = he.",
              uz: "Don't I, you, we, they bilan ishlatiladi. My brother = he.",
            },
            1: {
              en: "Isn't is a form of be. With an ordinary verb like eat, use doesn't.",
              ru: "Isn't — форма глагола be. С обычным глаголом, таким как eat, нужно doesn't.",
              uz: "Isn't — be fe’lining shakli. Eat kabi oddiy fe’l bilan doesn't ishlatiladi.",
            },
          },
          hint: {
            en: "My brother = he. Which helper verb goes with he?",
            ru: "My brother = he. Какой вспомогательный глагол нужен с he?",
            uz: "My brother = he. He bilan qaysi yordamchi fe’l ishlatiladi?",
          },
          why: {
            en: "With he, she and it the negative is doesn't + base verb: My brother doesn't eat fish.",
            ru: "С he, she, it отрицание строится так: doesn't + начальная форма глагола: My brother doesn't eat fish.",
            uz: "He, she, it bilan inkor shakli doesn't + fe’lning boshlang‘ich shakli: My brother doesn't eat fish.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-do-e2", kind: "fill",
          instr: { en: "Write the negative form of the verb.", ru: "Напишите отрицательную форму глагола.", uz: "Fe’lning inkor shaklini yozing." },
          prompt: "Aziz ___ (not / watch) TV on weekdays.",
          answer: ["doesn't watch", "does not watch"],
          tr: { ru: "Азиз не смотрит телевизор по будням.", uz: "Aziz ish kunlari televizor ko‘rmaydi." },
          hint: {
            en: "Aziz = he. You need a helper verb + the main verb.",
            ru: "Aziz = he. Нужен вспомогательный глагол + основной глагол.",
            uz: "Aziz = he. Yordamchi fe’l + asosiy fe’l kerak.",
          },
          why: {
            en: "He → doesn't + base verb: Aziz doesn't watch TV. Not doesn't watches.",
            ru: "He → doesn't + начальная форма: Aziz doesn't watch TV, а не doesn't watches.",
            uz: "He → doesn't + boshlang‘ich shakl: Aziz doesn't watch TV. Doesn't watches emas.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-do-e3", kind: "match",
          instr: {
            en: "Match each question with the correct short answer.",
            ru: "Соедините каждый вопрос с правильным кратким ответом.",
            uz: "Har bir savolni to‘g‘ri qisqa javob bilan moslashtiring.",
          },
          pairs: [
            { en: "Does your sister play tennis?", m: { en: "Yes, she does.", ru: "Yes, she does. (Да, играет.)", uz: "Yes, she does. (Ha, o‘ynaydi.)" } },
            { en: "Do you speak Russian?", m: { en: "Yes, I do.", ru: "Yes, I do. (Да, говорю.)", uz: "Yes, I do. (Ha, gapiraman.)" } },
            { en: "Do your friends live near here?", m: { en: "No, they don't.", ru: "No, they don't. (Нет, не живут.)", uz: "No, they don't. (Yo‘q, yashashmaydi.)" } },
            { en: "Does this bus go to the airport?", m: { en: "No, it doesn't.", ru: "No, it doesn't. (Нет, не идёт.)", uz: "No, it doesn't. (Yo‘q, bormaydi.)" } },
          ],
          hint: {
            en: "Look at the subject of each question: who or what is the answer about?",
            ru: "Посмотрите на подлежащее в каждом вопросе: о ком или о чём будет ответ?",
            uz: "Har bir savoldagi egaga qarang: javob kim yoki nima haqida bo‘ladi?",
          },
          why: {
            en: "A short answer repeats the subject as a pronoun and do / does: Does your sister…? → Yes, she does.",
            ru: "Краткий ответ повторяет подлежащее в виде местоимения и do / does: Does your sister…? → Yes, she does.",
            uz: "Qisqa javobda ega olmosh shaklida va do / does takrorlanadi: Does your sister…? → Yes, she does.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-do-e4", kind: "order", instr: ORDER_Q,
          words: ["Does", "your", "father", "work", "on", "Saturdays"], extra: ["works"],
          tr: { ru: "Твой папа работает по субботам?", uz: "Otangiz shanba kunlari ishlaydimi?" },
          hint: {
            en: "A question starts with the helper verb. Which form of the main verb comes after does?",
            ru: "Вопрос начинается со вспомогательного глагола. Какая форма основного глагола нужна после does?",
            uz: "So‘roq gap yordamchi fe’l bilan boshlanadi. Does dan keyin asosiy fe’lning qaysi shakli keladi?",
          },
          why: {
            en: "Does + subject + base verb: Does your father work on Saturdays? Works is wrong because does already has the -s.",
            ru: "Does + подлежащее + начальная форма: Does your father work on Saturdays? Works здесь неверно, потому что -s уже есть в does.",
            uz: "Does + ega + boshlang‘ich shakl: Does your father work on Saturdays? Bu yerda works noto‘g‘ri, chunki -s allaqachon does da bor.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-do-e5", kind: "fix", instr: FIX,
          sentence: "Tom doesn't plays football at school.", at: 2, answer: ["play"],
          hint: {
            en: "Look at the verb after doesn't.",
            ru: "Посмотрите на глагол после doesn't.",
            uz: "Doesn't dan keyingi fe’lga qarang.",
          },
          why: {
            en: "After doesn't the verb has no -s: Tom doesn't play football at school.",
            ru: "После doesn't глагол без -s: Tom doesn't play football at school.",
            uz: "Doesn't dan keyin fe’lga -s qo‘shilmaydi: Tom doesn't play football at school.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-do-e6", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "They doesn't live in Tashkent.",
            "Does he speak French?",
            "I don't watch TV in the morning.",
            "Do she know the answer?",
            "My cat doesn't like water.",
          ],
          answer: [1, 2, 4],
          hint: {
            en: "Check two things: don't or doesn't (do or does), and the form of the main verb.",
            ru: "Проверьте две вещи: don't или doesn't (do или does) и форму основного глагола.",
            uz: "Ikki narsani tekshiring: don't yoki doesn't (do yoki does) hamda asosiy fe’lning shakli.",
          },
          why: {
            en: "They needs don't (They don't live…), and she needs does (Does she know…?). The other three sentences are correct.",
            ru: "С they нужно don't (They don't live…), а с she — does (Does she know…?). Остальные три предложения правильные.",
            uz: "They bilan don't kerak (They don't live…), she bilan esa does (Does she know…?). Qolgan uchta gap to‘g‘ri.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-do-e7", kind: "listen", instr: LISTEN,
          say: "My brother Sardor doesn't like football. He plays basketball every weekend.",
          prompt: "Which sport does Sardor play?",
          options: ["Basketball", "Football", "Tennis"], answer: 0,
          hint: {
            en: "Be careful: one sport is in a negative sentence.",
            ru: "Будьте внимательны: один вид спорта упоминается в отрицательном предложении.",
            uz: "Diqqat qiling: bitta sport turi inkor gapda tilga olinadi.",
          },
          why: {
            en: "He doesn't like football, but he plays basketball every weekend.",
            ru: "Футбол он не любит (doesn't like), а в баскетбол играет каждые выходные.",
            uz: "U futbolni yoqtirmaydi (doesn't like), lekin har dam olish kunlari basketbol o‘ynaydi.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-do-e8", kind: "dict", instr: DICT,
          say: "Does your sister like music?",
          answer: ["Does your sister like music?"],
          hint: {
            en: "It is a question about she. Which helper verb starts it?",
            ru: "Это вопрос о she. С какого вспомогательного глагола он начинается?",
            uz: "Bu she haqidagi savol. U qaysi yordamchi fe’l bilan boshlanadi?",
          },
          why: {
            en: "Does + your sister + like (base verb, no -s) + music?",
            ru: "Does + your sister + like (начальная форма, без -s) + music?",
            uz: "Does + your sister + like (boshlang‘ich shakl, -s siz) + music?",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-do-e9", kind: "fill",
          instr: { en: "Write Do or Does.", ru: "Напишите Do или Does.", uz: "Do yoki Does ni yozing." },
          prompt: "___ your cousins play chess? — Yes, they do.",
          answer: ["Do"],
          tr: { ru: "Твои двоюродные братья играют в шахматы? — Да, играют.", uz: "Amakivachchalaring shaxmat o‘ynashadimi? — Ha, o‘ynashadi." },
          hint: {
            en: "your cousins = they.",
            ru: "your cousins = they (они).",
            uz: "your cousins = they (ular).",
          },
          why: {
            en: "your cousins = they, so the question starts with Do: Do your cousins play chess?",
            ru: "your cousins = they, поэтому вопрос начинается с Do: Do your cousins play chess?",
            uz: "your cousins = they, shuning uchun savol Do bilan boshlanadi: Do your cousins play chess?",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-do-e10", kind: "fill",
          instr: { en: "Write do or does.", ru: "Напишите do или does.", uz: "do yoki does ni yozing." },
          prompt: "Where ___ your grandmother live? — In Bukhara.",
          answer: ["does"],
          tr: { ru: "Где живёт твоя бабушка? — В Бухаре.", uz: "Buving qayerda yashaydi? — Buxoroda." },
          hint: {
            en: "your grandmother = she.",
            ru: "your grandmother = she (она).",
            uz: "your grandmother = she (u).",
          },
          why: {
            en: "Question word + does + she + base verb: Where does your grandmother live?",
            ru: "Вопросительное слово + does + she + начальная форма: Where does your grandmother live?",
            uz: "So‘roq so‘zi + does + she + boshlang‘ich shakl: Where does your grandmother live?",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-do-e11", kind: "mc",
          instr: { en: "Choose the correct short answer.", ru: "Выберите правильный краткий ответ.", uz: "To‘g‘ri qisqa javobni tanlang." },
          prompt: "Does your brother like football? — Yes, ___",
          options: ["he likes.", "he does.", "he do.", "he is."], answer: 1,
          wrong: {
            0: {
              en: "In a short answer we don't repeat the main verb.",
              ru: "В кратком ответе основной глагол не повторяется.",
              uz: "Qisqa javobda asosiy fe’l takrorlanmaydi.",
            },
            3: {
              en: "The question has does, so the answer has does, not is.",
              ru: "В вопросе does, значит и в ответе does, а не is.",
              uz: "Savolda does bor, demak javobda ham is emas, does bo‘ladi.",
            },
          },
          hint: {
            en: "Answer with the same helper verb as the question.",
            ru: "Отвечайте тем же вспомогательным глаголом, что в вопросе.",
            uz: "Savoldagi yordamchi fe’l bilan javob bering.",
          },
          why: {
            en: "Does …? → Yes, he does. / No, he doesn't.",
            ru: "Does …? → Yes, he does. / No, he doesn't. Вспомогательный глагол повторяется.",
            uz: "Does …? → Yes, he does. / No, he doesn't. Yordamchi fe’l takrorlanadi.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-do-e12", kind: "order", instr: ORDER_Q,
          words: ["Where", "does", "your", "sister", "work?"], extra: ["works"],
          tr: { ru: "Где работает твоя сестра?", uz: "Opang qayerda ishlaydi?" },
          hint: {
            en: "Question word + does + subject + base verb. One word is extra.",
            ru: "Вопросительное слово + does + подлежащее + глагол. Одно слово лишнее.",
            uz: "So‘roq so‘zi + does + ega + fe’l. Bitta so‘z ortiqcha.",
          },
          why: {
            en: "Where does your sister work? After does the verb has no -s, so works is extra.",
            ru: "Where does your sister work? После does глагол без -s, поэтому works лишнее.",
            uz: "Where does your sister work? Does dan keyin fe’l -s siz, shuning uchun works ortiqcha.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-do-e13", kind: "fix", instr: FIX,
          sentence: "Dilnoza doesn't has a bike.", at: 2, answer: ["have"],
          hint: {
            en: "What happens to has after doesn't?",
            ru: "Что происходит с has после doesn't?",
            uz: "Doesn't dan keyin has ga nima bo‘ladi?",
          },
          why: {
            en: "After doesn't, use the base verb have: Dilnoza doesn't have a bike.",
            ru: "После doesn't — начальная форма have: Dilnoza doesn't have a bike.",
            uz: "Doesn't dan keyin boshlang‘ich shakl have keladi: Dilnoza doesn't have a bike.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-do-e14", kind: "fix", instr: FIX,
          sentence: "Do Timur play chess on Fridays?", at: 0, answer: ["Does"],
          hint: {
            en: "Timur = he. Which helper verb goes with he?",
            ru: "Timur = he. Какой вспомогательный глагол нужен с he?",
            uz: "Timur = he. He bilan qaysi yordamchi fe’l ishlatiladi?",
          },
          why: {
            en: "Timur = he, so the question starts with Does: Does Timur play chess on Fridays?",
            ru: "Timur = he, поэтому вопрос начинается с Does: Does Timur play chess on Fridays?",
            uz: "Timur = he, shuning uchun savol Does bilan boshlanadi: Does Timur play chess on Fridays?",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-do-e15", kind: "listen", instr: LISTEN,
          say: "Does your dad work at the weekend? No, he doesn't. He works from Monday to Friday.",
          prompt: "Does the dad work on Saturday?",
          options: ["Yes, he does.", "No, he doesn't.", "Yes, he works."], answer: 1,
          wrong: {
            2: {
              en: "A short answer uses does / doesn't, not the main verb. And listen again: he doesn't work at the weekend.",
              ru: "В кратком ответе — does / doesn't, а не основной глагол. И послушайте ещё раз: в выходные он не работает.",
              uz: "Qisqa javobda asosiy fe’l emas, does / doesn't ishlatiladi. Yana tinglang: dam olish kunlari u ishlamaydi.",
            },
          },
          hint: {
            en: "Saturday is part of the weekend.",
            ru: "Суббота — это часть выходных.",
            uz: "Shanba — dam olish kunlaridan biri.",
          },
          why: {
            en: "He works from Monday to Friday, so he doesn't work on Saturday: No, he doesn't.",
            ru: "Он работает с понедельника по пятницу, значит, в субботу не работает: No, he doesn't.",
            uz: "U dushanbadan jumagacha ishlaydi, demak shanba kuni ishlamaydi: No, he doesn't.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a1-ps-do-e16", kind: "order", instr: ORDER,
          words: ["My", "grandfather", "doesn't", "drink", "coffee."], extra: ["drinks"],
          tr: { ru: "Мой дедушка не пьёт кофе.", uz: "Bobom qahva ichmaydi." },
          hint: {
            en: "Subject + doesn't + base verb. One word is extra.",
            ru: "Подлежащее + doesn't + начальная форма глагола. Одно слово лишнее.",
            uz: "Ega + doesn't + boshlang‘ich shakl. Bitta so‘z ortiqcha.",
          },
          why: {
            en: "My grandfather doesn't drink coffee. Never doesn't drinks: the -s is already in doesn't.",
            ru: "My grandfather doesn't drink coffee. Никогда не doesn't drinks: -s уже есть в doesn't.",
            uz: "My grandfather doesn't drink coffee. Hech qachon doesn't drinks emas: -s allaqachon doesn't ichida.",
          },
        },
      },
      {
        t: "dialog",
        lines: [
          { who: "Dina", voice: "f", text: "Do you like tea, Olim?", tr: { ru: "Тебе нравится чай, Олим?", uz: "Olim, senga choy yoqadimi?" } },
          { who: "Olim", voice: "m", text: "Yes, I do. But I don't drink it in the evening.", tr: { ru: "Да. Но я не пью его вечером.", uz: "Ha. Lekin kechqurun ichmayman." } },
          { who: "Dina", voice: "f", text: "Does your sister drink tea too?", tr: { ru: "Твоя сестра тоже пьёт чай?", uz: "Singling ham choy ichadimi?" } },
          { who: "Olim", voice: "m", text: "No, she doesn't. She likes coffee with milk.", tr: { ru: "Нет. Она любит кофе с молоком.", uz: "Yo‘q. U sutli kofeni yoqtiradi." } },
        ],
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Read B's part aloud: answer the questions about yourself. Play A's lines, then speak.",
          ru: "Прочитайте вслух реплики B: отвечайте на вопросы о себе. Включите реплики A, затем говорите.",
          uz: "B ning gaplarini ovoz chiqarib o‘qing: savollarga o‘zingiz haqingizda javob bering. A ning gaplarini ijro eting, so‘ng gapiring.",
        },
        lines: [
          { who: "A", voice: "m", text: "Do you get up early?", tr: { ru: "Ты рано встаёшь?", uz: "Sen erta turasanmi?" } },
          { who: "B", voice: "f", text: "Yes, I do. I get up at six.", tr: { ru: "Да. Я встаю в шесть.", uz: "Ha. Men oltida turaman." } },
          { who: "A", voice: "m", text: "Does your friend play football?", tr: { ru: "Твой друг играет в футбол?", uz: "Do‘sting futbol o‘ynaydimi?" } },
          { who: "B", voice: "f", text: "No, he doesn't. He plays tennis.", tr: { ru: "Нет. Он играет в теннис.", uz: "Yo‘q. U tennis o‘ynaydi." } },
          { who: "A", voice: "m", text: "Where do you live?", tr: { ru: "Где ты живёшь?", uz: "Qayerda yashaysan?" } },
          { who: "B", voice: "f", text: "I live in Tashkent, near the park.", tr: { ru: "Я живу в Ташкенте, рядом с парком.", uz: "Men Toshkentda, park yonida yashayman." } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Write two things you don't do, two questions for a friend with Do/Does, and one answer. Five sentences in total.",
          ru: "Напишите два предложения о том, чего вы не делаете, два вопроса другу с Do/Does и один ответ. Всего пять предложений.",
          uz: "O‘zingiz qilmaydigan ikkita ish haqida gap, do‘stingizga Do/Does bilan ikkita savol va bitta javob yozing. Jami beshta gap.",
        },
        tips: [
          { en: "don't with I/you/we/they, doesn't with he/she/it.", ru: "don't с I/you/we/they, doesn't с he/she/it.", uz: "I/you/we/they bilan don't, he/she/it bilan doesn't." },
          { en: "After don't, doesn't, do and does the verb has no -s.", ru: "После don't, doesn't, do и does глагол без -s.", uz: "don't, doesn't, do va does dan keyin fe’l -s siz keladi." },
          { en: "You can also ask a wh-question: Where do you…? What time does she…?", ru: "Можно задать и специальный вопрос: Where do you…? What time does she…?", uz: "Wh-savol ham berishingiz mumkin: Where do you…? What time does she…?" },
        ],
        model: "I don't drink coffee in the evening. My brother doesn't like fish. Do you watch films at the weekend? Does your sister study English? Yes, she does — she studies every day.",
        modelTr: {
          ru: "Я не пью кофе вечером. Мой брат не любит рыбу. Ты смотришь фильмы по выходным? Твоя сестра учит английский? Да — она занимается каждый день.",
          uz: "Men kechqurun kofe ichmayman. Akam baliqni yoqtirmaydi. Sen dam olish kunlari film ko‘rasanmi? Singling ingliz tilini o‘rganadimi? Ha — u har kuni shug‘ullanadi.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-ps-do-q1", kind: "mc",
        instr: { en: "Choose the correct answer.", ru: "Выберите правильный ответ.", uz: "To‘g‘ri javobni tanlang." },
        prompt: "___ your father work on Saturdays?",
        options: ["Do", "Does", "Is"], answer: 1,
        hint: { en: "your father = he.", ru: "your father = he.", uz: "your father = he." },
        why: { en: "your father is he, so the question starts with Does: Does your father work…?", ru: "your father — это he, поэтому вопрос начинается с Does: Does your father work…?", uz: "your father — bu he, shuning uchun savol Does bilan boshlanadi: Does your father work…?" },
      },
      {
        id: "a1-ps-do-q2", kind: "mc",
        instr: { en: "Choose the correct answer.", ru: "Выберите правильный ответ.", uz: "To‘g‘ri javobni tanlang." },
        prompt: "She doesn't ___ meat.",
        options: ["eats", "eat", "eating"], answer: 1,
        hint: { en: "After doesn't, use the base verb.", ru: "После doesn't — начальная форма глагола.", uz: "doesn't dan keyin fe’lning boshlang‘ich shakli keladi." },
        why: { en: "The -s is already in doesn't, so the main verb stays simple: She doesn't eat meat.", ru: "Окончание -s уже «внутри» doesn't, поэтому основной глагол без -s: She doesn't eat meat.", uz: "-s qo‘shimchasi doesn't ichida bor, shuning uchun asosiy fe’l oddiy shaklda qoladi: She doesn't eat meat." },
      },
      {
        id: "a1-ps-do-q3", kind: "fill",
        instr: { en: "Write the negative form: use don't or doesn't.", ru: "Напишите отрицание: don't или doesn't.", uz: "Inkor shaklini yozing: don't yoki doesn't." },
        prompt: "We ___ live in Samarkand.",
        answer: ["don't", "do not"],
        tr: { ru: "Мы не живём в Самарканде.", uz: "Biz Samarqandda yashamaymiz." },
        hint: { en: "we is not he/she/it.", ru: "we — это не he/she/it.", uz: "we — he/she/it emas." },
        why: { en: "With we, the negative is don't: We don't live in Samarkand.", ru: "С we отрицание — don't: We don't live in Samarkand.", uz: "we bilan inkor don't bo‘ladi: We don't live in Samarkand." },
      },
      {
        id: "a1-ps-do-q4", kind: "order",
        instr: { en: "Put the words in order to make a question.", ru: "Составьте вопрос из слов.", uz: "So‘zlardan so‘roq gap tuzing." },
        words: ["Does", "Aziza", "like", "ice", "cream"], extra: ["likes"],
        tr: { ru: "Азиза любит мороженое?", uz: "Aziza muzqaymoqni yoqtiradimi?" },
        hint: { en: "After Does, the verb has no -s. One word is extra.", ru: "После Does глагол без -s. Одно слово лишнее.", uz: "Does dan keyin fe’l -s siz keladi. Bitta so‘z ortiqcha." },
        why: { en: "Questions with he/she start with Does + base verb: Does Aziza like ice cream? “likes” is extra.", ru: "Вопрос с he/she начинается с Does + глагол без -s: Does Aziza like ice cream? Слово likes лишнее.", uz: "He/she bilan savol Does + oddiy fe’l bilan tuziladi: Does Aziza like ice cream? “likes” ortiqcha." },
      },
      {
        id: "a1-ps-do-q5", kind: "mc",
        instr: { en: "Choose the correct short answer.", ru: "Выберите правильный краткий ответ.", uz: "To‘g‘ri qisqa javobni tanlang." },
        prompt: "Do you speak English? — …",
        options: ["Yes, I speak.", "Yes, I do.", "Yes, I does."], answer: 1,
        hint: { en: "Short answers repeat do/does, not the main verb.", ru: "В кратком ответе повторяется do/does, а не основной глагол.", uz: "Qisqa javobda asosiy fe’l emas, do/does takrorlanadi." },
        why: { en: "The short answer uses do: Yes, I do. We don't repeat the main verb.", ru: "В кратком ответе используется do: Yes, I do. Основной глагол не повторяется.", uz: "Qisqa javobda do ishlatiladi: Yes, I do. Asosiy fe’l takrorlanmaydi." },
      },
    ],
  },
  {
    id: "a1-freq", level: "a1", unit: "a1-u3", title: "How often? Adverbs of frequency",
    mins: 20, skills: ["grammar", "vocabulary", "listening"],
    goal: {
      en: "You will be able to say how often you do things with always, usually, often, sometimes and never, and ask questions with How often…?",
      ru: "Вы сможете говорить, как часто вы что-то делаете, с помощью always, usually, often, sometimes и never и задавать вопросы с How often…?",
      uz: "Siz always, usually, often, sometimes va never yordamida biror ishni qanchalik tez-tez qilishingizni ayta olasiz va How often…? bilan savol bera olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "From always to never", ru: "От always до never", uz: "Always dan never gacha" },
        body: {
          en: "Adverbs of frequency say how often something happens. Think of a scale from 100% to 0%: always (100%), usually (90%), often (70%), sometimes (50%), rarely (10%), never (0%). Never already makes the sentence negative, so we do not add not.",
          ru: "Наречия частотности показывают, как часто что-то происходит. Представьте шкалу от 100% до 0%: always — всегда (100%), usually — обычно (90%), often — часто (70%), sometimes — иногда (50%), rarely — редко (10%), never — никогда (0%). Never уже делает предложение отрицательным, поэтому not не добавляется.",
          uz: "Takrorlanish ravishlari biror ish qanchalik tez-tez bo‘lishini bildiradi. 100% dan 0% gacha shkala deb tasavvur qiling: always — doim (100%), usually — odatda (90%), often — tez-tez (70%), sometimes — ba’zan (50%), rarely — kamdan-kam (10%), never — hech qachon (0%). Never gapni o‘zi inkor qiladi, shuning uchun not qo‘shilmaydi.",
        },
        rules: [
          { en: "always · usually · often · sometimes · rarely · never — from 100% down to 0%.", ru: "always · usually · often · sometimes · rarely · never — от 100% до 0%.", uz: "always · usually · often · sometimes · rarely · never — 100% dan 0% gacha." },
          { en: "Never is already negative: I never drink coffee. (NOT I don't never drink.)", ru: "Never уже отрицательное: I never drink coffee. (НЕ I don't never drink.)", uz: "Never allaqachon inkor: I never drink coffee. (I don't never drink — XATO.)" },
        ],
        pattern: "always 100% → usually → often → sometimes → rarely → never 0%",
      },
      {
        t: "explain",
        head: { en: "Where does the adverb go?", ru: "Куда ставить наречие?", uz: "Ravish qayerga qo‘yiladi?" },
        body: {
          en: "The adverb goes before a normal verb, but after the verb to be. Sometimes can also start a sentence. To ask about frequency, use How often…? You can answer with phrases like every day, once a week or twice a month.",
          ru: "Наречие ставится перед обычным глаголом, но после глагола to be. Sometimes также может стоять в начале предложения. Чтобы спросить о частоте, используйте How often…? Ответить можно выражениями every day (каждый день), once a week (раз в неделю), twice a month (два раза в месяц).",
          uz: "Ravish oddiy fe’ldan oldin, lekin to be fe’lidan keyin qo‘yiladi. Sometimes gap boshida ham kela oladi. Takrorlanish haqida so‘rash uchun How often…? ishlatiladi. Javobda every day (har kuni), once a week (haftada bir marta), twice a month (oyda ikki marta) kabi iboralar keladi.",
        },
        rules: [
          { en: "Before a main verb: She usually walks to work.", ru: "Перед основным глаголом: She usually walks to work.", uz: "Asosiy fe’ldan oldin: She usually walks to work." },
          { en: "After to be: He is always late.", ru: "После to be: He is always late.", uz: "To be dan keyin: He is always late." },
          { en: "How often do you…? — Every day. / Once a week. / Twice a month.", ru: "How often do you…? — Every day. / Once a week. / Twice a month.", uz: "How often do you…? — Every day. / Once a week. / Twice a month." },
        ],
        pattern: "subject + adverb + verb · subject + be + adverb",
      },
      {
        t: "examples",
        items: [
          { en: "I always have breakfast at home.", tr: { ru: "Я всегда завтракаю дома.", uz: "Men doim uyda nonushta qilaman." }, hl: "always" },
          { en: "She usually walks to work.", tr: { ru: "Она обычно ходит на работу пешком.", uz: "U odatda ishga piyoda boradi." }, hl: "usually" },
          {
            en: "He is always late for class.", tr: { ru: "Он всегда опаздывает на занятия.", uz: "U darsga doim kechikadi." }, hl: "is always",
            note: { en: "With to be, the adverb comes AFTER the verb.", ru: "С глаголом to be наречие стоит ПОСЛЕ него.", uz: "To be bilan ravish fe’ldan KEYIN keladi." },
          },
          { en: "We often play football after school.", tr: { ru: "Мы часто играем в футбол после школы.", uz: "Biz maktabdan keyin tez-tez futbol o‘ynaymiz." }, hl: "often" },
          {
            en: "Sometimes I read before bed.", tr: { ru: "Иногда я читаю перед сном.", uz: "Ba’zan men uxlashdan oldin kitob o‘qiyman." }, hl: "Sometimes",
            note: { en: "Sometimes can start the sentence.", ru: "Sometimes может стоять в начале предложения.", uz: "Sometimes gap boshida kela oladi." },
          },
          { en: "My grandmother rarely uses her phone.", tr: { ru: "Моя бабушка редко пользуется телефоном.", uz: "Buvim telefonini kamdan-kam ishlatadi." }, hl: "rarely" },
          {
            en: "I never eat fast food.", tr: { ru: "Я никогда не ем фастфуд.", uz: "Men hech qachon fastfud yemayman." }, hl: "never",
            note: { en: "Never + positive verb. No don't.", ru: "Never + глагол без отрицания. Без don't.", uz: "Never + oddiy fe’l. don't ishlatilmaydi." },
          },
          { en: "How often do you go to the gym?", tr: { ru: "Как часто ты ходишь в спортзал?", uz: "Sen sport zaliga qanchalik tez-tez borasan?" }, hl: "How often" },
          { en: "I go swimming twice a week.", tr: { ru: "Я плаваю два раза в неделю.", uz: "Men haftada ikki marta suzaman." }, hl: "twice a week" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "always", ipa: "/ˈɔːlweɪz/", pos: "adverb", def: { en: "every time, 100%", ru: "каждый раз, 100%", uz: "har safar, 100%" }, tr: { ru: "всегда", uz: "doim" }, ex: "I always brush my teeth in the morning.", exTr: { ru: "Я всегда чищу зубы по утрам.", uz: "Men ertalab doim tishimni yuvaman." } },
          { w: "usually", ipa: "/ˈjuːʒuəli/", pos: "adverb", def: { en: "most of the time", ru: "в большинстве случаев", uz: "ko‘pincha" }, tr: { ru: "обычно", uz: "odatda" }, ex: "We usually have lunch at one.", exTr: { ru: "Мы обычно обедаем в час.", uz: "Biz odatda soat birda tushlik qilamiz." } },
          { w: "often", ipa: "/ˈɒfn/", pos: "adverb", def: { en: "many times", ru: "много раз, часто", uz: "ko‘p marta" }, tr: { ru: "часто", uz: "tez-tez" }, ex: "They often visit their grandparents.", exTr: { ru: "Они часто навещают бабушку и дедушку.", uz: "Ular buvi-buvalarini tez-tez ko‘rgani borishadi." } },
          { w: "sometimes", ipa: "/ˈsʌmtaɪmz/", pos: "adverb", def: { en: "not often, about 50%", ru: "не часто, примерно 50%", uz: "tez-tez emas, taxminan 50%" }, tr: { ru: "иногда", uz: "ba’zan" }, ex: "Sometimes we cook together.", exTr: { ru: "Иногда мы готовим вместе.", uz: "Ba’zan biz birga ovqat pishiramiz." } },
          { w: "rarely", ipa: "/ˈreəli/", pos: "adverb", def: { en: "almost never", ru: "почти никогда", uz: "deyarli hech qachon" }, tr: { ru: "редко", uz: "kamdan-kam" }, ex: "He rarely watches TV.", exTr: { ru: "Он редко смотрит телевизор.", uz: "U televizorni kamdan-kam ko‘radi." } },
          { w: "never", ipa: "/ˈnevə/", pos: "adverb", def: { en: "at no time, 0%", ru: "ни разу, 0%", uz: "hech qachon, 0%" }, tr: { ru: "никогда", uz: "hech qachon" }, ex: "She never drinks cola.", exTr: { ru: "Она никогда не пьёт колу.", uz: "U hech qachon kola ichmaydi." } },
          { w: "once", ipa: "/wʌns/", pos: "adverb", def: { en: "one time", ru: "один раз", uz: "bir marta" }, tr: { ru: "один раз", uz: "bir marta" }, ex: "I clean my room once a week.", exTr: { ru: "Я убираю комнату раз в неделю.", uz: "Men xonamni haftada bir marta yig‘ishtiraman." } },
          { w: "twice", ipa: "/twaɪs/", pos: "adverb", def: { en: "two times", ru: "два раза", uz: "ikki marta" }, tr: { ru: "дважды", uz: "ikki marta" }, ex: "We have English twice a week.", exTr: { ru: "У нас английский два раза в неделю.", uz: "Bizda ingliz tili haftada ikki marta bo‘ladi." } },
          { w: "weekend", ipa: "/ˌwiːkˈend/", pos: "noun", def: { en: "Saturday and Sunday", ru: "суббота и воскресенье", uz: "shanba va yakshanba" }, tr: { ru: "выходные", uz: "dam olish kunlari" }, ex: "At the weekend I sleep late.", exTr: { ru: "По выходным я сплю допоздна.", uz: "Dam olish kunlari men uzoq uxlayman." } },
          { w: "late", ipa: "/leɪt/", pos: "adjective", def: { en: "after the right time", ru: "позже нужного времени", uz: "kerakli vaqtdan keyin" }, tr: { ru: "поздно, опаздывающий", uz: "kech" }, ex: "Don't be late for school!", exTr: { ru: "Не опаздывай в школу!", uz: "Maktabga kechikma!" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Lola", voice: "f", text: "How often do you do sport, Tim?", tr: { ru: "Как часто ты занимаешься спортом, Тим?", uz: "Tim, sen sport bilan qanchalik tez-tez shug‘ullanasan?" } },
          { who: "Tim", voice: "m", text: "I go running three times a week. And you?", tr: { ru: "Я бегаю три раза в неделю. А ты?", uz: "Men haftada uch marta yuguraman. Sen-chi?" } },
          { who: "Lola", voice: "f", text: "I usually swim on Saturdays, but I never run.", tr: { ru: "Я обычно плаваю по субботам, но никогда не бегаю.", uz: "Men odatda shanba kunlari suzaman, lekin hech qachon yugurmayman." } },
          { who: "Tim", voice: "m", text: "Why not? Running is great!", tr: { ru: "Почему? Бегать здорово!", uz: "Nega? Yugurish zo‘r-ku!" } },
          { who: "Lola", voice: "f", text: "Because I'm always tired in the morning!", tr: { ru: "Потому что по утрам я всегда уставшая!", uz: "Chunki ertalab men doim charchagan bo‘laman!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I go always to school by bus.", right: "I always go to school by bus.",
            why: { en: "The adverb goes BEFORE a normal verb, not after it.", ru: "Наречие ставится ПЕРЕД обычным глаголом, а не после него.", uz: "Ravish oddiy fe’ldan OLDIN keladi, keyin emas." },
          },
          {
            wrong: "She always is happy.", right: "She is always happy.",
            why: { en: "With to be, the adverb goes AFTER the verb.", ru: "С глаголом to be наречие стоит ПОСЛЕ него.", uz: "To be bilan ravish fe’ldan KEYIN turadi." },
          },
          {
            wrong: "I don't never eat sweets.", right: "I never eat sweets.",
            why: { en: "Never is already negative, so don't is wrong. One negative is enough in English.", ru: "Never уже отрицание, поэтому don't лишнее. В английском достаточно одного отрицания — в отличие от русского.", uz: "Never allaqachon inkor, shuning uchun don't ortiqcha. Ingliz tilida bitta inkor yetarli — o‘zbek tilidan farqli ravishda." },
          },
          {
            wrong: "I play football two times in a week.", right: "I play football twice a week.",
            why: { en: "Say once / twice a week, not “two times in a week”.", ru: "Говорят once / twice a week, а не «two times in a week».", uz: "once / twice a week deyiladi, “two times in a week” emas." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-freq-e1", kind: "mc",
          instr: { en: "Choose the correct answer.", ru: "Выберите правильный ответ.", uz: "To‘g‘ri javobni tanlang." },
          prompt: "Which adverb means 100% of the time?",
          options: ["often", "always", "usually"], answer: 1,
          hint: { en: "Think of the top of the scale.", ru: "Вспомните верх шкалы.", uz: "Shkalaning eng yuqorisini eslang." },
          why: { en: "always = every time, 100%. usually is about 90%, often about 70%.", ru: "always — каждый раз, 100%. usually — около 90%, often — около 70%.", uz: "always — har safar, 100%. usually — taxminan 90%, often — taxminan 70%." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-freq-e2", kind: "order",
          instr: { en: "Put the words in the correct order.", ru: "Расставьте слова в правильном порядке.", uz: "So‘zlarni to‘g‘ri tartibda joylashtiring." },
          words: ["She", "usually", "drinks", "tea", "in", "the", "morning"],
          tr: { ru: "Она обычно пьёт чай по утрам.", uz: "U odatda ertalab choy ichadi." },
          hint: { en: "usually goes before the verb drinks.", ru: "usually ставится перед глаголом drinks.", uz: "usually drinks fe’lidan oldin keladi." },
          why: { en: "Frequency adverbs go before a normal verb: She usually drinks tea in the morning.", ru: "Наречия частотности стоят перед обычным глаголом: She usually drinks tea in the morning.", uz: "Takrorlanish ravishlari oddiy fe’ldan oldin keladi: She usually drinks tea in the morning." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-freq-e3", kind: "order",
          instr: { en: "Put the words in the correct order.", ru: "Расставьте слова в правильном порядке.", uz: "So‘zlarni to‘g‘ri tartibda joylashtiring." },
          words: ["He", "is", "never", "late", "for", "work"], extra: ["does"],
          tr: { ru: "Он никогда не опаздывает на работу.", uz: "U ishga hech qachon kechikmaydi." },
          hint: { en: "With to be, the adverb comes after is. One word is extra.", ru: "С to be наречие стоит после is. Одно слово лишнее.", uz: "To be bilan ravish is dan keyin keladi. Bitta so‘z ortiqcha." },
          why: { en: "After to be: He is never late for work. “does” is extra — there is no do/does with to be.", ru: "После to be: He is never late for work. does лишнее — с to be вспомогательное do/does не нужно.", uz: "To be dan keyin: He is never late for work. “does” ortiqcha — to be bilan do/does ishlatilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-freq-e4", kind: "mc",
          instr: { en: "Choose the correct sentence.", ru: "Выберите правильное предложение.", uz: "To‘g‘ri gapni tanlang." },
          prompt: "Which sentence is correct?",
          options: ["I never don't eat fish.", "I don't never eat fish.", "I never eat fish."], answer: 2,
          wrong: {
            0: { en: "never already makes it negative — don't is extra.", ru: "never уже делает предложение отрицательным — don't лишнее.", uz: "never gapni o‘zi inkor qiladi — don't ortiqcha." },
            1: { en: "English uses only one negative word in a sentence.", ru: "В английском в предложении только одно отрицание.", uz: "Ingliz tilida gapda faqat bitta inkor so‘z bo‘ladi." },
          },
          hint: { en: "never + positive verb.", ru: "never + глагол без отрицания.", uz: "never + oddiy fe’l." },
          why: { en: "Never is negative by itself: I never eat fish. Double negatives are wrong in English.", ru: "Never само по себе отрицание: I never eat fish. Двойное отрицание в английском — ошибка.", uz: "Never o‘zi inkor: I never eat fish. Ingliz tilida ikki marta inkor xato." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-freq-e5", kind: "fill",
          instr: { en: "Complete the answer with one word.", ru: "Дополните ответ одним словом.", uz: "Javobni bitta so‘z bilan to‘ldiring." },
          prompt: "How often do you have English lessons? — ___ a week, on Monday and Thursday.",
          answer: ["Twice", "twice"],
          tr: { ru: "Как часто у тебя уроки английского? — Два раза в неделю, в понедельник и четверг.", uz: "Ingliz tili darslaring qanchalik tez-tez bo‘ladi? — Haftada ikki marta, dushanba va payshanba kunlari." },
          hint: { en: "Two days are named — so two times.", ru: "Названы два дня — значит, два раза.", uz: "Ikki kun aytilgan — demak, ikki marta." },
          why: { en: "Two times a week = twice a week.", ru: "Два раза в неделю = twice a week.", uz: "Haftada ikki marta = twice a week." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-freq-e6", kind: "match",
          instr: { en: "Match the adverb with how often it means.", ru: "Соедините наречие с его частотой.", uz: "Ravishni uning takrorlanish darajasi bilan moslang." },
          pairs: [
            { en: "always", m: { en: "100% — every time", ru: "100% — каждый раз", uz: "100% — har safar" } },
            { en: "sometimes", m: { en: "about 50%", ru: "около 50%", uz: "taxminan 50%" } },
            { en: "rarely", m: { en: "about 10% — almost never", ru: "около 10% — почти никогда", uz: "taxminan 10% — deyarli hech qachon" } },
            { en: "never", m: { en: "0% — at no time", ru: "0% — ни разу", uz: "0% — hech qachon" } },
          ],
          hint: { en: "Think of the scale from the lesson.", ru: "Вспомните шкалу из урока.", uz: "Darsdagi shkalani eslang." },
          why: { en: "always 100% · usually 90% · often 70% · sometimes 50% · rarely 10% · never 0%.", ru: "always 100% · usually 90% · often 70% · sometimes 50% · rarely 10% · never 0%.", uz: "always 100% · usually 90% · often 70% · sometimes 50% · rarely 10% · never 0%." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-freq-e7", kind: "fix",
          instr: { en: "Find the wrong word and correct it.", ru: "Найдите неправильное слово и исправьте его.", uz: "Noto‘g‘ri so‘zni toping va tuzating." },
          sentence: "He usually play football on Sundays.", at: 2, answer: ["plays"],
          hint: { en: "Who is the subject? he → ?", ru: "Кто подлежащее? he → ?", uz: "Ega kim? he → ?" },
          why: { en: "The adverb is in the right place, but with he the verb needs -s: He usually plays football on Sundays.", ru: "Наречие стоит правильно, но с he глаголу нужно -s: He usually plays football on Sundays.", uz: "Ravish to‘g‘ri joyda, lekin he bilan fe’lga -s kerak: He usually plays football on Sundays." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-freq-e8", kind: "mc",
          instr: { en: "Choose the correct question.", ru: "Выберите правильный вопрос.", uz: "To‘g‘ri savolni tanlang." },
          prompt: "You want to ask about frequency. Which question is correct?",
          options: ["How often you go to the cinema?", "How often do you go to the cinema?", "How often does you go to the cinema?"], answer: 1,
          wrong: {
            0: { en: "The question needs do after How often.", ru: "В вопросе нужно do после How often.", uz: "Savolda How often dan keyin do kerak." },
            2: { en: "does is for he/she/it — with you, use do.", ru: "does — для he/she/it, с you нужно do.", uz: "does — he/she/it uchun; you bilan do ishlatiladi." },
          },
          hint: { en: "How often + do/does + subject + verb?", ru: "How often + do/does + подлежащее + глагол?", uz: "How often + do/does + ega + fe’l?" },
          why: { en: "Frequency questions use do/does: How often do you go to the cinema?", ru: "Вопрос о частоте строится с do/does: How often do you go to the cinema?", uz: "Takrorlanish haqidagi savol do/does bilan tuziladi: How often do you go to the cinema?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-freq-e9", kind: "listen",
          instr: { en: "Listen and choose the correct answer.", ru: "Послушайте и выберите правильный ответ.", uz: "Tinglang va to‘g‘ri javobni tanlang." },
          say: "Madina usually gets up at six, but on Sundays she sleeps until ten.",
          prompt: "What time does Madina usually get up?",
          options: ["At six", "At ten", "At seven"], answer: 0,
          hint: { en: "Listen for “usually”.", ru: "Обратите внимание на слово usually.", uz: "usually so‘ziga quloq soling." },
          why: { en: "She usually gets up at six; ten is only on Sundays.", ru: "Обычно она встаёт в шесть; в десять — только по воскресеньям.", uz: "U odatda oltida turadi; o‘ngacha uxlashi faqat yakshanba kunlari." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-freq-e10", kind: "dict",
          instr: { en: "Listen and write the sentence.", ru: "Послушайте и запишите предложение.", uz: "Tinglang va gapni yozing." },
          say: "I sometimes play chess with my father.",
          answer: ["I sometimes play chess with my father.", "Sometimes I play chess with my father."],
          hint: { en: "Six words. The adverb is before the verb.", ru: "Шесть слов. Наречие перед глаголом.", uz: "Olti so‘z. Ravish fe’ldan oldin." },
          why: { en: "I sometimes play chess with my father. — sometimes goes before the verb play.", ru: "I sometimes play chess with my father. — sometimes стоит перед глаголом play.", uz: "I sometimes play chess with my father. — sometimes play fe’lidan oldin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-freq-e11", kind: "multi",
          instr: { en: "Choose all the correct sentences.", ru: "Выберите все правильные предложения.", uz: "Barcha to‘g‘ri gaplarni tanlang." },
          prompt: "Which sentences are correct?",
          options: ["She is often tired after work.", "She often is tired after work.", "Sometimes we eat out.", "We eat sometimes out."], answer: [0, 2],
          hint: { en: "After be, or at the start of a sentence (only sometimes).", ru: "После be — или в начале предложения (только sometimes).", uz: "Be dan keyin — yoki gap boshida (faqat sometimes)." },
          why: {
            en: "She is often tired — the adverb follows be. Sometimes we eat out — sometimes can start a sentence. The other two put the adverb in the wrong place.",
            ru: "She is often tired — наречие после be. Sometimes we eat out — sometimes может начинать предложение. В двух других наречие стоит не на месте.",
            uz: "She is often tired — ravish be dan keyin. Sometimes we eat out — sometimes gap boshida kela oladi. Qolgan ikkitasida ravish noto‘g‘ri joyda.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-freq-e12", kind: "fill",
          instr: { en: "Write the missing adverb: the opposite of never.", ru: "Впишите наречие — противоположность never.", uz: "Tushirib qoldirilgan ravishni yozing: never ning teskarisi." },
          prompt: "My mother ___ says good night to us — every single evening.",
          answer: ["always"],
          tr: { ru: "Мама всегда желает нам спокойной ночи — каждый вечер.", uz: "Onam har kuni kechqurun bizga xayrli tun tilaydi — doim." },
          hint: { en: "Every single evening = 100%.", ru: "Каждый вечер без исключения = 100%.", uz: "Har kuni kechqurun = 100%." },
          why: { en: "Every single evening means 100% of the time: always.", ru: "«Каждый вечер без исключения» — это 100%: always.", uz: "Har kuni kechqurun — bu 100%: always." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat each sentence aloud. Then change it so it is true for you.",
          ru: "Послушайте и повторите каждое предложение вслух. Затем измените его так, чтобы оно было правдой о вас.",
          uz: "Har bir gapni tinglang va ovoz chiqarib takrorlang. Keyin uni o‘zingizga mos qilib o‘zgartiring.",
        },
        lines: [
          { voice: "f", text: "I always do my homework in the evening.", tr: { ru: "Я всегда делаю уроки вечером.", uz: "Men uy vazifamni doim kechqurun qilaman." } },
          { voice: "m", text: "I usually get up at seven o'clock.", tr: { ru: "Я обычно встаю в семь часов.", uz: "Men odatda soat yettida turaman." } },
          { voice: "f2", text: "I sometimes watch films with my family.", tr: { ru: "Иногда я смотрю фильмы с семьёй.", uz: "Ba’zan oilam bilan film ko‘raman." } },
          { voice: "m2", text: "I never drink coffee at night.", tr: { ru: "Я никогда не пью кофе на ночь.", uz: "Men kechasi hech qachon kofe ichmayman." } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Write 5 sentences about your week: one with always, one with usually, one with sometimes, one with never, and one with once or twice a week.",
          ru: "Напишите 5 предложений о своей неделе: одно с always, одно с usually, одно с sometimes, одно с never и одно с once или twice a week.",
          uz: "Haftangiz haqida 5 ta gap yozing: bittasi always bilan, bittasi usually bilan, bittasi sometimes bilan, bittasi never bilan va bittasi once yoki twice a week bilan.",
        },
        tips: [
          { en: "Adverb before the verb: I usually walk…", ru: "Наречие перед глаголом: I usually walk…", uz: "Ravish fe’ldan oldin: I usually walk…" },
          { en: "But after be: I am never late.", ru: "Но после be: I am never late.", uz: "Lekin be dan keyin: I am never late." },
        ],
        model: "I always have breakfast before school. I usually do my homework at five o'clock. Sometimes I play computer games with my brother. I never go to bed after midnight. I visit my grandparents twice a week, on Wednesday and Sunday.",
        modelTr: {
          ru: "Я всегда завтракаю перед школой. Обычно я делаю уроки в пять часов. Иногда я играю в компьютерные игры с братом. Я никогда не ложусь спать после полуночи. Я навещаю бабушку и дедушку два раза в неделю — в среду и воскресенье.",
          uz: "Men maktabdan oldin doim nonushta qilaman. Odatda uy vazifamni soat beshda qilaman. Ba’zan ukam bilan kompyuter o‘yinlarini o‘ynayman. Hech qachon yarim tundan keyin uxlashga yotmayman. Buvi-buvamnikiga haftada ikki marta — chorshanba va yakshanba kunlari boraman.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-freq-q1", kind: "mc",
        instr: { en: "Choose the correct answer.", ru: "Выберите правильный ответ.", uz: "To‘g‘ri javobni tanlang." },
        prompt: "He ___ his room on Saturdays.",
        options: ["cleans usually", "usually cleans", "usually clean"], answer: 1,
        hint: { en: "Adverb before the verb; he needs -s.", ru: "Наречие перед глаголом; с he нужно -s.", uz: "Ravish fe’ldan oldin; he bilan -s kerak." },
        why: { en: "usually goes before the verb, and with he the verb takes -s: He usually cleans his room.", ru: "usually стоит перед глаголом, а с he глагол получает -s: He usually cleans his room.", uz: "usually fe’ldan oldin keladi, he bilan fe’l -s oladi: He usually cleans his room." },
      },
      {
        id: "a1-freq-q2", kind: "mc",
        instr: { en: "Choose the correct answer.", ru: "Выберите правильный ответ.", uz: "To‘g‘ri javobni tanlang." },
        prompt: "She ___ late for lessons.",
        options: ["never is", "is never", "not never is"], answer: 1,
        hint: { en: "With to be the adverb comes after.", ru: "С to be наречие идёт после.", uz: "To be bilan ravish keyin keladi." },
        why: { en: "After the verb to be: She is never late for lessons.", ru: "После глагола to be: She is never late for lessons.", uz: "To be fe’lidan keyin: She is never late for lessons." },
      },
      {
        id: "a1-freq-q3", kind: "fill",
        instr: { en: "Write one word: three… no, one more than twice.", ru: "Впишите одно слово: больше, чем twice, на один раз.", uz: "Bitta so‘z yozing: twice dan bitta ko‘p." },
        prompt: "I brush my teeth ___ times a day: in the morning, after lunch and at night.",
        answer: ["three", "3"],
        tr: { ru: "Я чищу зубы три раза в день: утром, после обеда и вечером.", uz: "Men tishimni kuniga uch marta yuvaman: ertalab, tushlikdan keyin va kechqurun." },
        hint: { en: "Count: morning, after lunch, night.", ru: "Посчитайте: утром, после обеда, вечером.", uz: "Sanang: ertalab, tushlikdan keyin, kechqurun." },
        why: { en: "After twice we count with times: three times a day.", ru: "После twice считаем через times: three times a day — три раза в день.", uz: "twice dan keyin times bilan sanaladi: three times a day — kuniga uch marta." },
      },
      {
        id: "a1-freq-q4", kind: "order",
        instr: { en: "Put the words in order to make a question.", ru: "Составьте вопрос из слов.", uz: "So‘zlardan so‘roq gap tuzing." },
        words: ["How", "often", "does", "she", "visit", "you"],
        tr: { ru: "Как часто она тебя навещает?", uz: "U seni qanchalik tez-tez ko‘rgani keladi?" },
        hint: { en: "How often + does + subject + verb.", ru: "How often + does + подлежащее + глагол.", uz: "How often + does + ega + fe’l." },
        why: { en: "Frequency questions: How often does she visit you?", ru: "Вопрос о частоте: How often does she visit you?", uz: "Takrorlanish haqidagi savol: How often does she visit you?" },
      },
      {
        id: "a1-freq-q5", kind: "mc",
        instr: { en: "Choose the correct sentence.", ru: "Выберите правильное предложение.", uz: "To‘g‘ri gapni tanlang." },
        prompt: "Which sentence is correct?",
        options: ["I don't never eat at night.", "I never eat at night.", "I eat never at night."], answer: 1,
        hint: { en: "One negative, before the verb.", ru: "Одно отрицание, перед глаголом.", uz: "Bitta inkor, fe’ldan oldin." },
        why: { en: "never already makes the sentence negative and goes before the verb: I never eat at night.", ru: "never уже отрицание и стоит перед глаголом: I never eat at night.", uz: "never o‘zi inkor va fe’ldan oldin keladi: I never eat at night." },
      },
    ],
  },
  {
    id: "a1-time", level: "a1", unit: "a1-u3", title: "What time is it? Telling the time",
    mins: 20, skills: ["speaking", "vocabulary", "listening"],
    goal: {
      en: "You will be able to ask and tell the time, and say when things happen with at, in and on.",
      ru: "Вы научитесь спрашивать и называть время, а также говорить, когда что-то происходит, с помощью at, in и on.",
      uz: "Siz soat so‘rash va aytishni hamda at, in va on yordamida biror ish qachon bo‘lishini aytishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "O'clock, past and to", ru: "O'clock, past и to", uz: "O'clock, past va to" },
        body: {
          en: "To ask the time, say: What time is it? For full hours use o'clock: It's seven o'clock. For the first half of the hour use past: ten past seven (7:10), half past seven (7:30). After the half, use to with the NEXT hour: twenty to eight (7:40), quarter to eight (7:45). Quarter = 15 minutes, half = 30 minutes.",
          ru: "Чтобы спросить время, скажите: What time is it? Для целого часа используется o'clock: It's seven o'clock — семь часов. В первой половине часа используется past («после»): ten past seven (7:10), half past seven (7:30). После половины используется to («до») со СЛЕДУЮЩИМ часом: twenty to eight (7:40), quarter to eight (7:45). Quarter — 15 минут, half — 30 минут.",
          uz: "Soatni so‘rash uchun: What time is it? To‘liq soat uchun o'clock ishlatiladi: It's seven o'clock — soat yetti. Soatning birinchi yarmida past («o‘tdi») ishlatiladi: ten past seven (7:10), half past seven (7:30). Yarimdan keyin KEYINGI soat bilan to («qoldi») ishlatiladi: twenty to eight (7:40), quarter to eight (7:45). Quarter — 15 daqiqa, half — 30 daqiqa.",
        },
        rules: [
          { en: "7:00 — seven o'clock · 7:10 — ten past seven · 7:15 — quarter past seven", ru: "7:00 — seven o'clock · 7:10 — ten past seven · 7:15 — quarter past seven", uz: "7:00 — seven o'clock · 7:10 — ten past seven · 7:15 — quarter past seven" },
          { en: "7:30 — half past seven · 7:45 — quarter to eight · 7:50 — ten to eight", ru: "7:30 — half past seven · 7:45 — quarter to eight · 7:50 — ten to eight", uz: "7:30 — half past seven · 7:45 — quarter to eight · 7:50 — ten to eight" },
          { en: "You can always say the numbers: seven forty-five = 7:45.", ru: "Можно просто назвать числа: seven forty-five = 7:45.", uz: "Raqamlarni aytish ham mumkin: seven forty-five = 7:45." },
        ],
        pattern: "minutes + past + hour (…:01–:30) · minutes + to + NEXT hour (…:31–:59)",
      },
      {
        t: "explain",
        head: { en: "At seven, in the morning, on Monday", ru: "At seven, in the morning, on Monday", uz: "At seven, in the morning, on Monday" },
        body: {
          en: "To say WHEN something happens, use at with clock times: at seven o'clock, at half past six, at noon, at night. Use in with parts of the day: in the morning, in the afternoon, in the evening. Use on with days: on Monday, on Sundays.",
          ru: "Чтобы сказать, КОГДА что-то происходит: at — с точным временем (at seven o'clock, at half past six, at noon — в полдень, at night — ночью); in — с частями дня (in the morning, in the afternoon, in the evening); on — с днями недели (on Monday, on Sundays).",
          uz: "Biror ish QACHON bo‘lishini aytish uchun: aniq vaqt bilan at (at seven o'clock, at half past six, at noon — tushda, at night — kechasi); kun qismlari bilan in (in the morning, in the afternoon, in the evening); hafta kunlari bilan on (on Monday, on Sundays).",
        },
        rules: [
          { en: "at + clock time: at six, at quarter past nine, at midnight.", ru: "at + время: at six, at quarter past nine, at midnight.", uz: "at + vaqt: at six, at quarter past nine, at midnight." },
          { en: "in the morning / afternoon / evening — but at night.", ru: "in the morning / afternoon / evening — но at night.", uz: "in the morning / afternoon / evening — lekin at night." },
          { en: "on + day: on Friday, on Saturdays (= every Saturday).", ru: "on + день: on Friday, on Saturdays (= каждую субботу).", uz: "on + kun: on Friday, on Saturdays (= har shanba)." },
        ],
        pattern: "at + time · in + part of day · on + day",
      },
      {
        t: "examples",
        items: [
          { en: "What time is it? — It's three o'clock.", tr: { ru: "Который час? — Три часа.", uz: "Soat necha bo‘ldi? — Soat uch." }, hl: "o'clock" },
          { en: "It's ten past nine.", tr: { ru: "Десять минут десятого (9:10).", uz: "To‘qqizdan o‘n daqiqa o‘tdi (9:10)." }, hl: "past" },
          {
            en: "It's half past two.", tr: { ru: "Половина третьего (2:30).", uz: "Ikki yarim (2:30)." }, hl: "half past",
            note: { en: "half past two = 2:30, not 1:30. In English the half goes AFTER the hour.", ru: "half past two = 2:30, а не 1:30! По-английски «половина» отсчитывается ПОСЛЕ часа, не до него, как в русском.", uz: "half past two = 2:30, 1:30 emas! Inglizchada yarim soat soatdan KEYIN hisoblanadi, o‘zbekchadagidek “uch yarimga yarim bor” emas." },
          },
          { en: "It's quarter past six.", tr: { ru: "Четверть седьмого (6:15).", uz: "Oltidan chorak o‘tdi (6:15)." }, hl: "quarter past" },
          { en: "It's quarter to five.", tr: { ru: "Без четверти пять (4:45).", uz: "Beshga chorak qoldi (4:45)." }, hl: "quarter to" },
          { en: "The film starts at twenty to eight.", tr: { ru: "Фильм начинается без двадцати восемь (19:40).", uz: "Film sakkizga yigirma daqiqa qolganda boshlanadi (19:40)." }, hl: "at twenty to eight" },
          { en: "I get up at six in the morning.", tr: { ru: "Я встаю в шесть утра.", uz: "Men ertalab oltida turaman." }, hl: "in the morning" },
          { en: "We play football on Sundays.", tr: { ru: "Мы играем в футбол по воскресеньям.", uz: "Biz yakshanba kunlari futbol o‘ynaymiz." }, hl: "on Sundays" },
          {
            en: "She studies at night.", tr: { ru: "Она занимается ночью.", uz: "U kechasi o‘qiydi." }, hl: "at night",
            note: { en: "Exception: at night, not “in the night”.", ru: "Исключение: at night, а не «in the night».", uz: "Istisno: at night deyiladi, “in the night” emas." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "o'clock", ipa: "/əˈklɒk/", pos: "adverb", def: { en: "used for full hours only", ru: "используется только с целыми часами", uz: "faqat to‘liq soatlar bilan ishlatiladi" }, tr: { ru: "ровно (о часе)", uz: "(soat) nol-nolda" }, ex: "School starts at eight o'clock.", exTr: { ru: "Школа начинается в восемь часов.", uz: "Maktab soat sakkizda boshlanadi." } },
          { w: "half", ipa: "/hɑːf/", pos: "noun", def: { en: "30 minutes; one of two equal parts", ru: "30 минут; половина", uz: "30 daqiqa; yarim" }, tr: { ru: "половина", uz: "yarim" }, ex: "It's half past ten.", exTr: { ru: "Половина одиннадцатого.", uz: "O‘n yarim bo‘ldi." } },
          { w: "quarter", ipa: "/ˈkwɔːtə/", pos: "noun", def: { en: "15 minutes; one of four equal parts", ru: "15 минут; четверть", uz: "15 daqiqa; chorak" }, tr: { ru: "четверть", uz: "chorak" }, ex: "It's quarter past one.", exTr: { ru: "Четверть второго.", uz: "Birdan chorak o‘tdi." } },
          { w: "past", ipa: "/pɑːst/", pos: "preposition", def: { en: "after the hour (minutes 1–30)", ru: "после часа (минуты 1–30)", uz: "soatdan keyin (1–30 daqiqa)" }, tr: { ru: "после", uz: "o‘tdi" }, ex: "It's five past three.", exTr: { ru: "Пять минут четвёртого.", uz: "Uchdan besh daqiqa o‘tdi." } },
          { w: "to", ipa: "/tə/", pos: "preposition", def: { en: "before the next hour (minutes 31–59)", ru: "до следующего часа (минуты 31–59)", uz: "keyingi soatga qolgan vaqt (31–59 daqiqa)" }, tr: { ru: "без (до)", uz: "qoldi" }, ex: "It's ten to four.", exTr: { ru: "Без десяти четыре.", uz: "To‘rtga o‘n daqiqa qoldi." } },
          { w: "midday", ipa: "/ˌmɪdˈdeɪ/", pos: "noun", def: { en: "12:00 in the day; also called noon", ru: "12:00 дня; также noon", uz: "kunduzi 12:00; noon ham deyiladi" }, tr: { ru: "полдень", uz: "tush payti" }, ex: "We have lunch at midday.", exTr: { ru: "Мы обедаем в полдень.", uz: "Biz tushda tushlik qilamiz." } },
          { w: "midnight", ipa: "/ˈmɪdnaɪt/", pos: "noun", def: { en: "12:00 at night", ru: "12:00 ночи", uz: "kechasi 12:00" }, tr: { ru: "полночь", uz: "yarim tun" }, ex: "The party ends at midnight.", exTr: { ru: "Вечеринка заканчивается в полночь.", uz: "Bazm yarim tunda tugaydi." } },
          { w: "early", ipa: "/ˈɜːli/", pos: "adjective", def: { en: "before the usual time", ru: "раньше обычного времени", uz: "odatdagidan oldin" }, tr: { ru: "рано", uz: "erta" }, ex: "I get up early on Mondays.", exTr: { ru: "По понедельникам я встаю рано.", uz: "Dushanba kunlari men erta turaman." } },
          { w: "watch", ipa: "/wɒtʃ/", pos: "noun", def: { en: "a small clock you wear on your arm", ru: "маленькие часы, которые носят на руке", uz: "qo‘lga taqiladigan kichik soat" }, tr: { ru: "наручные часы", uz: "qo‘l soati" }, ex: "My watch says it's two o'clock.", exTr: { ru: "Мои часы показывают два.", uz: "Soatim ikki bo‘lganini ko‘rsatyapti." } },
          { w: "minute", ipa: "/ˈmɪnɪt/", pos: "noun", def: { en: "60 seconds; there are 60 in an hour", ru: "60 секунд; в часе их 60", uz: "60 soniya; bir soatda 60 ta bo‘ladi" }, tr: { ru: "минута", uz: "daqiqa" }, ex: "The lesson starts in five minutes.", exTr: { ru: "Урок начнётся через пять минут.", uz: "Dars besh daqiqadan keyin boshlanadi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Omar", voice: "m", text: "Excuse me, what time is it?", tr: { ru: "Извините, который час?", uz: "Kechirasiz, soat necha bo‘ldi?" } },
          { who: "Nilufar", voice: "f", text: "It's quarter past four.", tr: { ru: "Четверть пятого.", uz: "To‘rtdan chorak o‘tdi." } },
          { who: "Omar", voice: "m", text: "Oh no! My English lesson starts at half past four!", tr: { ru: "О нет! Мой урок английского начинается в половине пятого!", uz: "Voy! Ingliz tili darsim to‘rt yarimda boshlanadi!" } },
          { who: "Nilufar", voice: "f", text: "Don't worry, you have fifteen minutes. The school is near.", tr: { ru: "Не волнуйся, у тебя пятнадцать минут. Школа рядом.", uz: "Xavotir olma, o‘n besh daqiqang bor. Maktab yaqin." } },
          { who: "Omar", voice: "m", text: "You're right. Thanks a lot!", tr: { ru: "Ты права. Большое спасибо!", uz: "Haqsan. Katta rahmat!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "It's half past two. (meaning 1:30)", right: "half past two = 2:30",
            why: { en: "In English, half past counts AFTER the hour: half past two is 2:30. Russian «полтретьего» and Uzbek “ikki yarim” learners often mix this up by one hour.", ru: "В английском half past отсчитывается ПОСЛЕ часа: half past two — это 2:30. Русское «полтретьего» сбивает на час — будьте внимательны.", uz: "Inglizchada half past soatdan KEYIN hisoblanadi: half past two — bu 2:30. “Yarim” deganda bir soatga adashib ketmaslikka e’tibor bering." },
          },
          {
            wrong: "It's seven o'clock and ten minutes.", right: "It's ten past seven.",
            why: { en: "o'clock is only for full hours. With minutes, use past or to.", ru: "o'clock — только для целого часа. С минутами используются past или to.", uz: "o'clock faqat to‘liq soat uchun. Daqiqalar bilan past yoki to ishlatiladi." },
          },
          {
            wrong: "I get up in six o'clock.", right: "I get up at six o'clock.",
            why: { en: "With clock times, use at, not in: at six o'clock.", ru: "С точным временем используется at, а не in: at six o'clock.", uz: "Aniq vaqt bilan in emas, at ishlatiladi: at six o'clock." },
          },
          {
            wrong: "We rest in Sunday.", right: "We rest on Sunday.",
            why: { en: "Days of the week take on: on Sunday, on Fridays.", ru: "С днями недели — on: on Sunday, on Fridays.", uz: "Hafta kunlari bilan on keladi: on Sunday, on Fridays." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-time-e1", kind: "mc",
          instr: { en: "Choose the correct answer.", ru: "Выберите правильный ответ.", uz: "To‘g‘ri javobni tanlang." },
          prompt: "7:15 is …",
          options: ["quarter to seven", "quarter past seven", "half past seven"], answer: 1,
          hint: { en: "15 minutes AFTER seven.", ru: "15 минут ПОСЛЕ семи.", uz: "Yettidan 15 daqiqa KEYIN." },
          why: { en: "7:15 = fifteen minutes past seven = quarter past seven.", ru: "7:15 — пятнадцать минут после семи: quarter past seven.", uz: "7:15 — yettidan o‘n besh daqiqa o‘tgan: quarter past seven." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-time-e2", kind: "mc",
          instr: { en: "Choose the correct answer.", ru: "Выберите правильный ответ.", uz: "To‘g‘ri javobni tanlang." },
          prompt: "8:45 is …",
          options: ["quarter past eight", "quarter to eight", "quarter to nine"], answer: 2,
          hint: { en: "After the half, count to the NEXT hour.", ru: "После половины считаем до СЛЕДУЮЩЕГО часа.", uz: "Yarimdan keyin KEYINGI soatga qarab sanaymiz." },
          why: { en: "8:45 is 15 minutes before nine: quarter to nine.", ru: "8:45 — за 15 минут до девяти: quarter to nine.", uz: "8:45 — to‘qqizga 15 daqiqa qolgan: quarter to nine." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-time-e3", kind: "match",
          instr: { en: "Match the time with the words.", ru: "Соедините время со словами.", uz: "Vaqtni so‘zlar bilan moslang." },
          pairs: [
            { en: "3:00", m: { en: "three o'clock", ru: "three o'clock", uz: "three o'clock" } },
            { en: "3:10", m: { en: "ten past three", ru: "ten past three", uz: "ten past three" } },
            { en: "3:30", m: { en: "half past three", ru: "half past three", uz: "half past three" } },
            { en: "3:50", m: { en: "ten to four", ru: "ten to four", uz: "ten to four" } },
          ],
          hint: { en: "Up to :30 use past; after :30 use to + next hour.", ru: "До :30 — past; после :30 — to + следующий час.", uz: ":30 gacha — past; :30 dan keyin — to + keyingi soat." },
          why: { en: "3:50 is ten minutes before four, so it is ten to four.", ru: "3:50 — за десять минут до четырёх: ten to four.", uz: "3:50 — to‘rtga o‘n daqiqa qolgan: ten to four." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-time-e4", kind: "fill",
          instr: { en: "Write one word: at, in or on.", ru: "Впишите одно слово: at, in или on.", uz: "Bitta so‘z yozing: at, in yoki on." },
          prompt: "My lessons start ___ nine o'clock.",
          answer: ["at"],
          tr: { ru: "Мои уроки начинаются в девять часов.", uz: "Darslarim soat to‘qqizda boshlanadi." },
          hint: { en: "Clock time → ?", ru: "Точное время → ?", uz: "Aniq vaqt → ?" },
          why: { en: "Clock times take at: at nine o'clock.", ru: "С точным временем — at: at nine o'clock.", uz: "Aniq vaqt bilan at keladi: at nine o'clock." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-time-e5", kind: "fill",
          instr: { en: "Write one word: at, in or on.", ru: "Впишите одно слово: at, in или on.", uz: "Bitta so‘z yozing: at, in yoki on." },
          prompt: "I do my homework ___ the evening.",
          answer: ["in"],
          tr: { ru: "Я делаю уроки вечером.", uz: "Men uy vazifamni kechqurun qilaman." },
          hint: { en: "Part of the day → ?", ru: "Часть дня → ?", uz: "Kun qismi → ?" },
          why: { en: "Parts of the day take in: in the evening. (But: at night.)", ru: "С частями дня — in: in the evening. (Но: at night.)", uz: "Kun qismlari bilan in keladi: in the evening. (Lekin: at night.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-time-e6", kind: "mc",
          instr: { en: "Choose the correct answer.", ru: "Выберите правильный ответ.", uz: "To‘g‘ri javobni tanlang." },
          prompt: "We visit our grandmother ___ Saturdays.",
          options: ["in", "at", "on"], answer: 2,
          hint: { en: "Days of the week.", ru: "Дни недели.", uz: "Hafta kunlari." },
          why: { en: "Days take on: on Saturdays = every Saturday.", ru: "С днями недели — on: on Saturdays — по субботам.", uz: "Kunlar bilan on keladi: on Saturdays — har shanba." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-time-e7", kind: "order",
          instr: { en: "Put the words in order to make a question.", ru: "Составьте вопрос из слов.", uz: "So‘zlardan so‘roq gap tuzing." },
          words: ["What", "time", "does", "the", "shop", "open"],
          tr: { ru: "Во сколько открывается магазин?", uz: "Do‘kon soat nechada ochiladi?" },
          hint: { en: "What time + does + subject + verb?", ru: "What time + does + подлежащее + глагол?", uz: "What time + does + ega + fe’l?" },
          why: { en: "Questions about time: What time does the shop open?", ru: "Вопрос о времени: What time does the shop open?", uz: "Vaqt haqidagi savol: What time does the shop open?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-time-e8", kind: "listen",
          instr: { en: "Listen and choose the correct time.", ru: "Послушайте и выберите правильное время.", uz: "Tinglang va to‘g‘ri vaqtni tanlang." },
          say: "The train to Samarkand leaves at twenty five past ten in the morning.",
          prompt: "When does the train leave?",
          options: ["10:25", "10:35", "9:25"], answer: 0,
          hint: { en: "past = after the hour.", ru: "past — после часа.", uz: "past — soatdan keyin." },
          why: { en: "twenty five past ten = 10:25 in the morning.", ru: "twenty five past ten — 10:25 утра.", uz: "twenty five past ten — ertalab 10:25." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-time-e9", kind: "listen",
          instr: { en: "Listen and choose the correct time.", ru: "Послушайте и выберите правильное время.", uz: "Tinglang va to‘g‘ri vaqtni tanlang." },
          say: "Dinner is at quarter to seven, so please come home early.",
          prompt: "What time is dinner?",
          options: ["7:15", "6:45", "7:45"], answer: 1,
          hint: { en: "to = before the hour.", ru: "to — до часа.", uz: "to — soatga qolgan vaqt." },
          why: { en: "quarter to seven = 15 minutes before seven = 6:45.", ru: "quarter to seven — за 15 минут до семи: 6:45.", uz: "quarter to seven — yettiga 15 daqiqa qolgan: 6:45." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-time-e10", kind: "dict",
          instr: { en: "Listen and write the sentence.", ru: "Послушайте и запишите предложение.", uz: "Tinglang va gapni yozing." },
          say: "I have lunch at half past twelve.",
          answer: ["I have lunch at half past twelve.", "I have lunch at half past 12."],
          hint: { en: "half past … = thirty minutes after.", ru: "half past … — тридцать минут после.", uz: "half past … — o‘ttiz daqiqa o‘tgan." },
          why: { en: "I have lunch at half past twelve. = 12:30.", ru: "I have lunch at half past twelve. — Я обедаю в 12:30.", uz: "I have lunch at half past twelve. — Men 12:30 da tushlik qilaman." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-time-e11", kind: "fix",
          instr: { en: "Find the wrong word and correct it.", ru: "Найдите неправильное слово и исправьте его.", uz: "Noto‘g‘ri so‘zni toping va tuzating." },
          sentence: "She goes to bed in eleven o'clock.", at: 4, answer: ["at"],
          hint: { en: "Which preposition goes with clock times?", ru: "Какой предлог нужен с точным временем?", uz: "Aniq vaqt bilan qaysi predlog keladi?" },
          why: { en: "Clock times take at: She goes to bed at eleven o'clock.", ru: "С точным временем — at: She goes to bed at eleven o'clock.", uz: "Aniq vaqt bilan at keladi: She goes to bed at eleven o'clock." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-time-e12", kind: "multi",
          instr: { en: "Choose all the correct sentences.", ru: "Выберите все правильные предложения.", uz: "Barcha to‘g‘ri gaplarni tanlang." },
          prompt: "Which sentences are correct?",
          options: ["The bus comes at ten to nine.", "The bus comes at ten to nine o'clock.", "I sleep at night.", "I sleep in night."], answer: [0, 2],
          hint: { en: "o'clock only for full hours; night is special.", ru: "o'clock — только с целым часом; с night особый предлог.", uz: "o'clock faqat to‘liq soat bilan; night bilan alohida predlog." },
          why: {
            en: "at ten to nine is correct without o'clock (not a full hour), and English says at night, not in night.",
            ru: "at ten to nine — верно, o'clock не нужен (не целый час). И говорят at night, а не in night.",
            uz: "at ten to nine to‘g‘ri, o'clock kerak emas (to‘liq soat emas). Va at night deyiladi, in night emas.",
          },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Read B's part aloud: tell the time. Play A's line, then answer before you listen to B.",
          ru: "Прочитайте вслух реплики B: назовите время. Включите реплику A, ответьте сами, затем послушайте B.",
          uz: "B ning gaplarini ovoz chiqarib o‘qing: vaqtni ayting. A ning gapini ijro eting, avval o‘zingiz javob bering, so‘ng B ni tinglang.",
        },
        lines: [
          { who: "A", voice: "m", text: "Excuse me, what time is it?", tr: { ru: "Извините, который час?", uz: "Kechirasiz, soat necha bo‘ldi?" } },
          { who: "B", voice: "f", text: "It's half past three.", tr: { ru: "Половина четвёртого.", uz: "Soat uch yarim." } },
          { who: "A", voice: "m", text: "What time does the film start?", tr: { ru: "Во сколько начинается фильм?", uz: "Film soat nechada boshlanadi?" } },
          { who: "B", voice: "f", text: "At quarter past four, so we have time.", tr: { ru: "В четверть пятого, так что у нас есть время.", uz: "To‘rtdan chorak o‘tganda, demak vaqtimiz bor." } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Write your timetable for one school day: 5 sentences with times. Use at + time, in the morning/evening and on + day at least once each.",
          ru: "Напишите расписание одного учебного дня: 5 предложений со временем. Используйте at + время, in the morning/evening и on + день хотя бы по одному разу.",
          uz: "Bir o‘quv kuningiz jadvalini yozing: vaqt ko‘rsatilgan 5 ta gap. At + vaqt, in the morning/evening va on + kun dan kamida bittadan foydalaning.",
        },
        tips: [
          { en: "Full hour → o'clock; 15 min → quarter; 30 min → half past.", ru: "Целый час → o'clock; 15 минут → quarter; 30 минут → half past.", uz: "To‘liq soat → o'clock; 15 daqiqa → quarter; 30 daqiqa → half past." },
        ],
        model: "On Mondays I get up at quarter past six. I have breakfast at seven o'clock in the morning. School starts at half past eight and finishes at two. I do my homework at five and watch TV in the evening. I go to bed at ten to eleven.",
        modelTr: {
          ru: "По понедельникам я встаю в четверть седьмого. Завтракаю в семь утра. Школа начинается в половине девятого и заканчивается в два. В пять я делаю уроки, а вечером смотрю телевизор. Ложусь спать без десяти одиннадцать.",
          uz: "Dushanba kunlari men oltidan chorak o‘tganda turaman. Ertalab soat yettida nonushta qilaman. Maktab sakkiz yarimda boshlanib, ikkida tugaydi. Soat beshda uy vazifamni qilaman, kechqurun televizor ko‘raman. O‘n birga o‘n daqiqa qolganda uxlashga yotaman.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-time-q1", kind: "mc",
        instr: { en: "Choose the correct answer.", ru: "Выберите правильный ответ.", uz: "To‘g‘ri javobni tanlang." },
        prompt: "6:30 is …",
        options: ["half past six", "half to seven", "half past seven"], answer: 0,
        hint: { en: "half past + the hour that already started.", ru: "half past + час, который уже начался.", uz: "half past + boshlangan soat." },
        why: { en: "6:30 = half past six. English counts the half AFTER the hour.", ru: "6:30 — half past six. В английском половина отсчитывается ПОСЛЕ часа.", uz: "6:30 — half past six. Inglizchada yarim soatdan KEYIN hisoblanadi." },
      },
      {
        id: "a1-time-q2", kind: "mc",
        instr: { en: "Choose the correct answer.", ru: "Выберите правильный ответ.", uz: "To‘g‘ri javobni tanlang." },
        prompt: "It's 4:50. In words: …",
        options: ["ten past five", "ten to five", "ten to four"], answer: 1,
        hint: { en: "10 minutes before the NEXT hour.", ru: "10 минут до СЛЕДУЮЩЕГО часа.", uz: "KEYINGI soatga 10 daqiqa qoldi." },
        why: { en: "4:50 is ten minutes before five: ten to five.", ru: "4:50 — за десять минут до пяти: ten to five.", uz: "4:50 — beshga o‘n daqiqa qolgan: ten to five." },
      },
      {
        id: "a1-time-q3", kind: "fill",
        instr: { en: "Write one word: at, in or on.", ru: "Впишите одно слово: at, in или on.", uz: "Bitta so‘z yozing: at, in yoki on." },
        prompt: "We don't go to school ___ Sundays.",
        answer: ["on"],
        tr: { ru: "По воскресеньям мы не ходим в школу.", uz: "Yakshanba kunlari biz maktabga bormaymiz." },
        hint: { en: "A day of the week.", ru: "День недели.", uz: "Hafta kuni." },
        why: { en: "Days take on: on Sundays.", ru: "С днями недели — on: on Sundays.", uz: "Kunlar bilan on: on Sundays." },
      },
      {
        id: "a1-time-q4", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "I read books ___ night before I sleep.",
        answer: ["at"],
        tr: { ru: "Ночью перед сном я читаю книги.", uz: "Kechasi uxlashdan oldin kitob o‘qiyman." },
        hint: { en: "night is an exception.", ru: "night — исключение.", uz: "night — istisno." },
        why: { en: "English says at night — an exception to in the morning / evening.", ru: "Говорят at night — исключение из правила in the morning / evening.", uz: "Inglizchada at night deyiladi — in the morning / evening qoidasidan istisno." },
      },
      {
        id: "a1-time-q5", kind: "order",
        instr: { en: "Put the words in order to make a question.", ru: "Составьте вопрос из слов.", uz: "So‘zlardan so‘roq gap tuzing." },
        words: ["What", "time", "do", "you", "get", "up"],
        tr: { ru: "Во сколько ты встаёшь?", uz: "Sen soat nechada turasan?" },
        hint: { en: "What time + do + you + verb?", ru: "What time + do + you + глагол?", uz: "What time + do + you + fe’l?" },
        why: { en: "What time do you get up? — the question word group comes first, then do + subject + verb.", ru: "What time do you get up? — сначала вопросная группа, затем do + подлежащее + глагол.", uz: "What time do you get up? — avval so‘roq birikmasi, keyin do + ega + fe’l." },
      },
    ],
  },
  {
    id: "a1-day-rev", level: "a1", unit: "a1-u3", title: "My day: review",
    mins: 15, skills: ["grammar", "reading", "writing"],
    goal: {
      en: "You will review everything from this unit: Present Simple, do/does, adverbs of frequency and telling the time.",
      ru: "Вы повторите всё из этого юнита: Present Simple, do/does, наречия частотности и время.",
      uz: "Siz bu bo‘limdagi hamma narsani takrorlaysiz: Present Simple, do/does, takrorlanish ravishlari va vaqtni aytish.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "The unit in four lines", ru: "Юнит в четырёх строках", uz: "Bo‘lim to‘rt qatorda" },
        body: {
          en: "One page to remember it all. Present Simple describes habits and facts. With he, she and it the verb takes -s, and questions and negatives use do/does. Adverbs like always and never go before the main verb. Times take at, parts of the day take in, and days take on.",
          ru: "Одна страница, чтобы вспомнить всё. Present Simple описывает привычки и факты. С he, she, it глагол получает -s, а вопросы и отрицания строятся с do/does. Наречия вроде always и never стоят перед основным глаголом. С временем — at, с частями дня — in, с днями — on.",
          uz: "Hammasini eslash uchun bitta sahifa. Present Simple odatlar va faktlarni bildiradi. He, she, it bilan fe’l -s oladi, savol va inkor esa do/does bilan tuziladi. Always, never kabi ravishlar asosiy fe’ldan oldin keladi. Vaqt bilan at, kun qismlari bilan in, kunlar bilan on ishlatiladi.",
        },
        rules: [
          { en: "I work · she works · she doesn't work · Does she work?", ru: "I work · she works · she doesn't work · Does she work?", uz: "I work · she works · she doesn't work · Does she work?" },
          { en: "I usually get up early. · He is never late.", ru: "I usually get up early. · He is never late.", uz: "I usually get up early. · He is never late." },
          { en: "at seven o'clock · in the morning · on Mondays · at night", ru: "at seven o'clock · in the morning · on Mondays · at night", uz: "at seven o'clock · in the morning · on Mondays · at night" },
        ],
        pattern: "habit → Present Simple · he/she/it → -s · ? and − → do/does",
      },
      {
        t: "reading",
        title: "Aziza's day",
        text: "Aziza is a student at a school in Bukhara. She always gets up at quarter past six and does her exercises. She has breakfast with her family at seven o'clock, and at half past seven she walks to school with her best friend Madina.\nLessons start at eight and finish at two. After school Aziza usually plays volleyball, but on Wednesdays she goes to an English club. In the evening she does her homework and sometimes watches TV with her little brother. He never does his homework before dinner!\nAziza goes to bed at ten to eleven. At the weekend she doesn't get up early — she sleeps until ten o'clock.",
        tr: {
          ru: "Азиза — ученица школы в Бухаре. Она всегда встаёт в четверть седьмого и делает зарядку. В семь часов она завтракает с семьёй, а в половине восьмого идёт в школу пешком со своей лучшей подругой Мадиной.\nУроки начинаются в восемь и заканчиваются в два. После школы Азиза обычно играет в волейбол, но по средам ходит в английский клуб. Вечером она делает уроки и иногда смотрит телевизор с младшим братом. Он никогда не делает уроки до ужина!\nАзиза ложится спать без десяти одиннадцать. По выходным она не встаёт рано — спит до десяти часов.",
          uz: "Aziza — Buxorodagi maktab o‘quvchisi. U doim oltidan chorak o‘tganda turadi va badantarbiya qiladi. Soat yettida oilasi bilan nonushta qiladi, yetti yarimda esa eng yaqin dugonasi Madina bilan maktabga piyoda boradi.\nDarslar sakkizda boshlanib, ikkida tugaydi. Maktabdan keyin Aziza odatda voleybol o‘ynaydi, lekin chorshanba kunlari ingliz tili to‘garagiga boradi. Kechqurun u uy vazifasini qiladi va ba’zan ukasi bilan televizor ko‘radi. Ukasi uy vazifasini kechki ovqatdan oldin hech qachon qilmaydi!\nAziza o‘n birga o‘n daqiqa qolganda uxlashga yotadi. Dam olish kunlari u erta turmaydi — soat o‘ngacha uxlaydi.",
        },
        note: {
          en: "Find the unit grammar in the text: verb + -s, frequency adverbs, at / in / on, and one negative with doesn't.",
          ru: "Найдите в тексте грамматику юнита: глагол с -s, наречия частотности, at / in / on и одно отрицание с doesn't.",
          uz: "Matndan bo‘lim grammatikasini toping: -s qo‘shilgan fe’l, takrorlanish ravishlari, at / in / on va doesn't bilan bitta inkor.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Aziza get up at six.", right: "Aziza gets up at six.",
            why: { en: "Aziza = she, so the verb needs -s: gets.", ru: "Aziza — это she, поэтому глаголу нужно -s: gets.", uz: "Aziza — bu she, shuning uchun fe’lga -s kerak: gets." },
          },
          {
            wrong: "Does she plays volleyball?", right: "Does she play volleyball?",
            why: { en: "After does, the verb loses its -s: Does she play…?", ru: "После does глагол теряет -s: Does she play…?", uz: "does dan keyin fe’l -s siz keladi: Does she play…?" },
          },
          {
            wrong: "She goes never to bed late.", right: "She never goes to bed late.",
            why: { en: "Frequency adverbs go before the main verb.", ru: "Наречия частотности стоят перед основным глаголом.", uz: "Takrorlanish ravishlari asosiy fe’ldan oldin keladi." },
          },
          {
            wrong: "Lessons start at the morning.", right: "Lessons start in the morning.",
            why: { en: "Parts of the day take in: in the morning. at is for clock times.", ru: "С частями дня — in: in the morning. at — для точного времени.", uz: "Kun qismlari bilan in keladi: in the morning. at — aniq vaqt uchun." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-day-rev-e1", kind: "mc",
          instr: { en: "Answer about the text.", ru: "Ответьте по тексту.", uz: "Matn bo‘yicha javob bering." },
          prompt: "What time does Aziza get up on school days?",
          options: ["At 6:15", "At 6:45", "At 7:30"], answer: 0,
          hint: { en: "quarter past six.", ru: "quarter past six.", uz: "quarter past six." },
          why: { en: "She always gets up at quarter past six = 6:15.", ru: "Она встаёт в quarter past six — 6:15.", uz: "U quarter past six da turadi — 6:15." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-day-rev-e2", kind: "mc",
          instr: { en: "Answer about the text.", ru: "Ответьте по тексту.", uz: "Matn bo‘yicha javob bering." },
          prompt: "What does Aziza do on Wednesdays after school?",
          options: ["She plays volleyball.", "She goes to an English club.", "She watches TV."], answer: 1,
          hint: { en: "Find “on Wednesdays” in the text.", ru: "Найдите в тексте on Wednesdays.", uz: "Matndan on Wednesdays ni toping." },
          why: { en: "She usually plays volleyball, BUT on Wednesdays she goes to an English club.", ru: "Обычно она играет в волейбол, НО по средам ходит в английский клуб.", uz: "U odatda voleybol o‘ynaydi, LEKIN chorshanba kunlari ingliz tili to‘garagiga boradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-day-rev-e3", kind: "mc",
          instr: { en: "Answer about the text.", ru: "Ответьте по тексту.", uz: "Matn bo‘yicha javob bering." },
          prompt: "Does Aziza get up early at the weekend?",
          options: ["Yes, she does.", "No, she doesn't.", "Yes, she is."], answer: 1,
          hint: { en: "The last paragraph.", ru: "Последний абзац.", uz: "Oxirgi xatboshi." },
          why: { en: "At the weekend she doesn't get up early — she sleeps until ten. So: No, she doesn't.", ru: "По выходным она не встаёт рано — спит до десяти. Ответ: No, she doesn't.", uz: "Dam olish kunlari u erta turmaydi — o‘ngacha uxlaydi. Javob: No, she doesn't." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-day-rev-e4", kind: "fill",
          instr: { en: "Write the correct form of the verb in brackets.", ru: "Напишите правильную форму глагола в скобках.", uz: "Qavs ichidagi fe’lning to‘g‘ri shaklini yozing." },
          prompt: "Her brother never ___ (do) his homework before dinner.",
          answer: ["does"],
          tr: { ru: "Её брат никогда не делает уроки до ужина.", uz: "Ukasi uy vazifasini kechki ovqatdan oldin hech qachon qilmaydi." },
          hint: { en: "her brother = he; do is a normal verb here.", ru: "her brother = he; do здесь обычный глагол.", uz: "her brother = he; bu yerda do oddiy fe’l." },
          why: { en: "With he, do → does. Here do is the main verb, and never makes it negative without doesn't.", ru: "С he глагол do превращается в does. Здесь do — основной глагол, а never делает предложение отрицательным без doesn't.", uz: "He bilan do → does bo‘ladi. Bu yerda do — asosiy fe’l, never esa gapni doesn'tsiz inkor qiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-day-rev-e5", kind: "fill",
          instr: { en: "Write don't or doesn't.", ru: "Впишите don't или doesn't.", uz: "don't yoki doesn't yozing." },
          prompt: "I ___ watch TV in the morning.",
          answer: ["don't", "do not"],
          tr: { ru: "Я не смотрю телевизор по утрам.", uz: "Men ertalab televizor ko‘rmayman." },
          hint: { en: "I is not he/she/it.", ru: "I — не he/she/it.", uz: "I — he/she/it emas." },
          why: { en: "With I, the negative is don't: I don't watch TV in the morning.", ru: "С I отрицание — don't: I don't watch TV in the morning.", uz: "I bilan inkor don't: I don't watch TV in the morning." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-day-rev-e6", kind: "order",
          instr: { en: "Put the words in the correct order.", ru: "Расставьте слова в правильном порядке.", uz: "So‘zlarni to‘g‘ri tartibda joylashtiring." },
          words: ["She", "sometimes", "reads", "in", "the", "evening"],
          tr: { ru: "Иногда она читает по вечерам.", uz: "U ba’zan kechqurun kitob o‘qiydi." },
          hint: { en: "Adverb before the verb.", ru: "Наречие перед глаголом.", uz: "Ravish fe’ldan oldin." },
          why: { en: "She sometimes reads in the evening. — sometimes goes before reads.", ru: "She sometimes reads in the evening. — sometimes стоит перед reads.", uz: "She sometimes reads in the evening. — sometimes reads dan oldin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-day-rev-e7", kind: "order",
          instr: { en: "Put the words in order to make a question.", ru: "Составьте вопрос из слов.", uz: "So‘zlardan so‘roq gap tuzing." },
          words: ["What", "time", "does", "Aziza", "go", "to", "bed"], extra: ["goes"],
          tr: { ru: "Во сколько Азиза ложится спать?", uz: "Aziza soat nechada uxlashga yotadi?" },
          hint: { en: "After does — the base verb. One word is extra.", ru: "После does — начальная форма. Одно слово лишнее.", uz: "does dan keyin — oddiy fe’l. Bitta so‘z ortiqcha." },
          why: { en: "What time does Aziza go to bed? After does, the verb has no -s, so “goes” is extra.", ru: "What time does Aziza go to bed? После does глагол без -s, поэтому goes лишнее.", uz: "What time does Aziza go to bed? does dan keyin fe’l -s olmaydi, shuning uchun “goes” ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-day-rev-e8", kind: "fix",
          instr: { en: "Find the wrong word and correct it.", ru: "Найдите неправильное слово и исправьте его.", uz: "Noto‘g‘ri so‘zni toping va tuzating." },
          sentence: "My friend don't like tea.", at: 2, answer: ["doesn't"],
          hint: { en: "my friend = he or she.", ru: "my friend = he или she.", uz: "my friend = he yoki she." },
          why: { en: "My friend is he/she, so the negative is doesn't: My friend doesn't like tea.", ru: "My friend — это he/she, поэтому отрицание doesn't: My friend doesn't like tea.", uz: "My friend — he/she, shuning uchun inkor doesn't: My friend doesn't like tea." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-day-rev-e9", kind: "match",
          instr: { en: "Match the preposition with the time expression.", ru: "Соедините предлог с выражением времени.", uz: "Predlogni vaqt iborasi bilan moslang." },
          pairs: [
            { en: "at", m: { en: "half past six / night / midday", ru: "half past six / night / midday", uz: "half past six / night / midday" } },
            { en: "in", m: { en: "the morning / the evening", ru: "the morning / the evening", uz: "the morning / the evening" } },
            { en: "on", m: { en: "Monday / Sundays", ru: "Monday / Sundays", uz: "Monday / Sundays" } },
          ],
          hint: { en: "at + time · in + part of day · on + day.", ru: "at + время · in + часть дня · on + день.", uz: "at + vaqt · in + kun qismi · on + kun." },
          why: { en: "at six, at night, at midday · in the morning, in the evening · on Monday, on Sundays.", ru: "at six, at night, at midday · in the morning, in the evening · on Monday, on Sundays.", uz: "at six, at night, at midday · in the morning, in the evening · on Monday, on Sundays." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-day-rev-e10", kind: "mc",
          instr: { en: "Choose the correct answer.", ru: "Выберите правильный ответ.", uz: "To‘g‘ri javobni tanlang." },
          prompt: "Aziza walks to school at …",
          options: ["7:30", "7:15", "8:00"], answer: 0,
          hint: { en: "half past seven.", ru: "half past seven.", uz: "half past seven." },
          why: { en: "At half past seven she walks to school: 7:30.", ru: "half past seven — 7:30.", uz: "half past seven — 7:30." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-day-rev-e11", kind: "listen",
          instr: { en: "Listen and choose the correct answer.", ru: "Послушайте и выберите правильный ответ.", uz: "Tinglang va to‘g‘ri javobni tanlang." },
          say: "Rustam doesn't play football. He swims twice a week, on Tuesdays and Fridays.",
          prompt: "How often does Rustam swim?",
          options: ["Twice a week", "Every day", "Once a week"], answer: 0,
          hint: { en: "Two days are named.", ru: "Названы два дня.", uz: "Ikki kun aytilgan." },
          why: { en: "He swims twice a week — on Tuesdays and Fridays.", ru: "Он плавает два раза в неделю — по вторникам и пятницам.", uz: "U haftada ikki marta suzadi — seshanba va juma kunlari." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-day-rev-e12", kind: "dict",
          instr: { en: "Listen and write the sentence.", ru: "Послушайте и запишите предложение.", uz: "Tinglang va gapni yozing." },
          say: "She usually has dinner at half past seven.",
          answer: ["She usually has dinner at half past seven.", "She usually has dinner at half past 7."],
          hint: { en: "Seven words + the time. have → ? with she.", ru: "Семь слов + время. have → ? с she.", uz: "Yettita so‘z + vaqt. she bilan have → ?" },
          why: { en: "She usually has dinner at half past seven. — usually before the verb, have → has, at + time.", ru: "She usually has dinner at half past seven. — usually перед глаголом, have → has, at + время.", uz: "She usually has dinner at half past seven. — usually fe’ldan oldin, have → has, at + vaqt." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-day-rev-e13", kind: "multi",
          instr: { en: "Choose all the correct sentences.", ru: "Выберите все правильные предложения.", uz: "Barcha to‘g‘ri gaplarni tanlang." },
          prompt: "Which sentences are correct?",
          options: ["Does your mother work on Saturdays?", "Your mother works on Saturdays?", "He never is tired.", "He is never tired."], answer: [0, 3],
          hint: { en: "Questions need does; with be the adverb follows.", ru: "Вопросу нужно does; с be наречие идёт после.", uz: "Savolga does kerak; be bilan ravish keyin keladi." },
          why: {
            en: "Does your mother work…? is the correct question form, and He is never tired puts never after be.",
            ru: "Does your mother work…? — правильный вопрос, а в He is never tired наречие стоит после be.",
            uz: "Does your mother work…? — to‘g‘ri savol shakli, He is never tired da esa never be dan keyin turadi.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-day-rev-e14", kind: "fill",
          instr: { en: "Complete the short answer.", ru: "Дополните краткий ответ.", uz: "Qisqa javobni to‘ldiring." },
          prompt: "Do you and your friends play games at the weekend? — Yes, we ___.",
          answer: ["do"],
          tr: { ru: "Вы с друзьями играете в игры по выходным? — Да.", uz: "Do‘stlaring bilan dam olish kunlari o‘yin o‘ynaysizlarmi? — Ha." },
          hint: { en: "Short answers repeat do/does.", ru: "Краткий ответ повторяет do/does.", uz: "Qisqa javob do/does ni takrorlaydi." },
          why: { en: "you and your friends = we, so: Yes, we do.", ru: "you and your friends = we, поэтому: Yes, we do.", uz: "you and your friends = we, shuning uchun: Yes, we do." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Say your whole day in four sentences. First listen and repeat the example, then replace the times with yours.",
          ru: "Расскажите свой день в четырёх предложениях. Сначала послушайте и повторите пример, затем замените время на своё.",
          uz: "Kuningizni to‘rtta gapda ayting. Avval namunani tinglab takrorlang, so‘ng vaqtlarni o‘zingiznikiga almashtiring.",
        },
        lines: [
          { voice: "m", text: "I usually get up at half past six.", tr: { ru: "Я обычно встаю в половине седьмого.", uz: "Men odatda olti yarimda turaman." } },
          { voice: "f", text: "I go to school at eight o'clock in the morning.", tr: { ru: "Я иду в школу в восемь утра.", uz: "Men ertalab soat sakkizda maktabga boraman." } },
          { voice: "m2", text: "After school I sometimes play with my friends.", tr: { ru: "После школы я иногда играю с друзьями.", uz: "Maktabdan keyin ba’zan do‘stlarim bilan o‘ynayman." } },
          { voice: "f2", text: "I never go to bed after eleven.", tr: { ru: "Я никогда не ложусь после одиннадцати.", uz: "Men hech qachon o‘n birdan keyin uxlashga yotmayman." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about your perfect Saturday: 6 sentences. Use the Present Simple, two frequency adverbs, one time with at, and one negative with don't or doesn't.",
          ru: "Напишите о своей идеальной субботе: 6 предложений. Используйте Present Simple, два наречия частотности, одно время с at и одно отрицание с don't или doesn't.",
          uz: "Mukammal shanbangiz haqida 6 ta gap yozing. Present Simple, ikkita takrorlanish ravishi, at bilan bitta vaqt va don't yoki doesn't bilan bitta inkor ishlating.",
        },
        tips: [
          { en: "Check every he/she verb for -s.", ru: "Проверьте -s у каждого глагола с he/she.", uz: "Har bir he/she fe’lida -s borligini tekshiring." },
          { en: "Adverb before the verb, time at the end.", ru: "Наречие перед глаголом, время в конце.", uz: "Ravish fe’ldan oldin, vaqt gap oxirida." },
        ],
        model: "On my perfect Saturday I get up at ten o'clock. I don't do any homework! I usually have a big breakfast with my family, and then we go to the park. My father sometimes cooks plov for lunch. In the evening I watch a film with my brother. I always go to bed late on Saturdays — at midnight!",
        modelTr: {
          ru: "В мою идеальную субботу я встаю в десять часов. Никаких уроков! Обычно я плотно завтракаю с семьёй, а потом мы идём в парк. Папа иногда готовит плов на обед. Вечером я смотрю фильм с братом. По субботам я всегда ложусь поздно — в полночь!",
          uz: "Mukammal shanbamda men soat o‘nda turaman. Hech qanday uy vazifasi qilmayman! Odatda oilam bilan to‘yib nonushta qilamiz, keyin parkka boramiz. Dadam ba’zan tushlikka palov pishiradi. Kechqurun ukam bilan film ko‘raman. Shanba kunlari doim kech yotaman — yarim tunda!",
        },
      },
    ],
    quiz: [
      {
        id: "a1-day-rev-q1", kind: "mc",
        instr: { en: "Choose the correct answer.", ru: "Выберите правильный ответ.", uz: "To‘g‘ri javobni tanlang." },
        prompt: "My sister ___ her room every Saturday.",
        options: ["clean", "cleans", "cleaning"], answer: 1,
        hint: { en: "my sister = she.", ru: "my sister = she.", uz: "my sister = she." },
        why: { en: "With she the verb takes -s: My sister cleans her room.", ru: "С she глагол получает -s: My sister cleans her room.", uz: "She bilan fe’l -s oladi: My sister cleans her room." },
      },
      {
        id: "a1-day-rev-q2", kind: "mc",
        instr: { en: "Choose the correct answer.", ru: "Выберите правильный ответ.", uz: "To‘g‘ri javobni tanlang." },
        prompt: "___ they live near the school?",
        options: ["Does", "Do", "Are"], answer: 1,
        hint: { en: "they → ?", ru: "they → ?", uz: "they → ?" },
        why: { en: "With they, questions use Do: Do they live near the school?", ru: "С they вопрос строится с Do: Do they live near the school?", uz: "They bilan savol Do bilan tuziladi: Do they live near the school?" },
      },
      {
        id: "a1-day-rev-q3", kind: "mc",
        instr: { en: "Choose the correct answer.", ru: "Выберите правильный ответ.", uz: "To‘g‘ri javobni tanlang." },
        prompt: "9:45 is …",
        options: ["quarter past nine", "quarter to ten", "quarter to nine"], answer: 1,
        hint: { en: "15 minutes before the next hour.", ru: "За 15 минут до следующего часа.", uz: "Keyingi soatga 15 daqiqa qolgan." },
        why: { en: "9:45 is fifteen minutes before ten: quarter to ten.", ru: "9:45 — за пятнадцать минут до десяти: quarter to ten.", uz: "9:45 — o‘nga o‘n besh daqiqa qolgan: quarter to ten." },
      },
      {
        id: "a1-day-rev-q4", kind: "fill",
        instr: { en: "Write one word: at, in or on.", ru: "Впишите одно слово: at, in или on.", uz: "Bitta so‘z yozing: at, in yoki on." },
        prompt: "He plays tennis ___ Fridays with his cousin.",
        answer: ["on"],
        tr: { ru: "По пятницам он играет в теннис с двоюродным братом.", uz: "Juma kunlari u amakivachchasi bilan tennis o‘ynaydi." },
        hint: { en: "A day of the week.", ru: "День недели.", uz: "Hafta kuni." },
        why: { en: "Days take on: on Fridays.", ru: "С днями — on: on Fridays.", uz: "Kunlar bilan on: on Fridays." },
      },
      {
        id: "a1-day-rev-q5", kind: "order",
        instr: { en: "Put the words in the correct order.", ru: "Расставьте слова в правильном порядке.", uz: "So‘zlarni to‘g‘ri tartibda joylashtiring." },
        words: ["She", "never", "drinks", "coffee", "at", "night"], extra: ["doesn't"],
        tr: { ru: "Она никогда не пьёт кофе на ночь.", uz: "U kechasi hech qachon kofe ichmaydi." },
        hint: { en: "never already makes it negative. One word is extra.", ru: "never уже отрицание. Одно слово лишнее.", uz: "never o‘zi inkor. Bitta so‘z ortiqcha." },
        why: { en: "She never drinks coffee at night. never is enough — doesn't would make a double negative.", ru: "She never drinks coffee at night. never достаточно — doesn't дало бы двойное отрицание.", uz: "She never drinks coffee at night. never yetarli — doesn't qo‘shilsa, ikki marta inkor bo‘lib qolardi." },
      },
    ],
  },
];
