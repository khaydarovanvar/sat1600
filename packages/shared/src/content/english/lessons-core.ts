/* English Academy core grammar lessons: Present Simple (A1, two lessons), Past Simple (A2) and Present Perfect (B1).
   Target content (sentences, words, prompts) is always English; explanations, hints and feedback
   are given in English, Russian and Uzbek (Latin script). All content is original. */
import type { ELesson } from "../../english";
import type { L3 } from "../../types";

/* ---------- shared exercise instructions ---------- */
const CHOOSE: L3 = { en: "Choose the correct answer.", ru: "Выберите правильный ответ.", uz: "To‘g‘ri javobni tanlang." };
const CHOOSE_ALL: L3 = { en: "Choose all the correct sentences.", ru: "Выберите все правильные предложения.", uz: "Barcha to‘g‘ri gaplarni tanlang." };
const FILL_VERB: L3 = { en: "Write the correct form of the verb.", ru: "Напишите правильную форму глагола.", uz: "Fe’lning to‘g‘ri shaklini yozing." };
const ORDER: L3 = { en: "Put the words in the correct order.", ru: "Расставьте слова в правильном порядке.", uz: "So‘zlarni to‘g‘ri tartibda joylashtiring." };
const ORDER_Q: L3 = {
  en: "Put the words in order to make a question.",
  ru: "Расставьте слова так, чтобы получился вопрос.",
  uz: "So‘zlarni so‘roq gap hosil bo‘ladigan tartibda joylashtiring.",
};
const FIX: L3 = { en: "Find the wrong word and correct it.", ru: "Найдите неправильное слово и исправьте его.", uz: "Noto‘g‘ri so‘zni toping va uni tuzating." };
const LISTEN: L3 = { en: "Listen and choose the correct answer.", ru: "Послушайте и выберите правильный ответ.", uz: "Tinglang va to‘g‘ri javobni tanlang." };
const DICT: L3 = { en: "Listen and write the sentence.", ru: "Послушайте и запишите предложение.", uz: "Tinglang va gapni yozing." };

export const LESSONS_CORE: ELesson[] = [
  /* ====================================================================================
     A1 · Present Simple: daily routines
     ==================================================================================== */
  {
    id: "a1-ps-routines", level: "a1", unit: "a1-u3", title: "Present Simple: daily routines",
    mins: 15, skills: ["grammar", "vocabulary", "reading"],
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
        t: "examples",
        items: [
          { en: "I go to school every day.", tr: { ru: "Я хожу в школу каждый день.", uz: "Men har kuni maktabga boraman." }, hl: "go" },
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
    ],
  },

  /* ====================================================================================
     A1 · Present Simple: do and does
     ==================================================================================== */
  {
    id: "a1-ps-do", level: "a1", unit: "a1-u3", title: "Present Simple: do and does",
    mins: 15, skills: ["grammar", "reading", "listening"],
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
        t: "examples",
        items: [
          { en: "I don't drink coffee.", tr: { ru: "Я не пью кофе.", uz: "Men qahva ichmayman." }, hl: "don't drink" },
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
    ],
  },

  /* ====================================================================================
     A2 · Past Simple: regular and irregular verbs
     ==================================================================================== */
  {
    id: "a2-past", level: "a2", unit: "a2-u1", title: "Past Simple: regular and irregular verbs",
    mins: 16, skills: ["grammar", "vocabulary", "listening"],
    goal: {
      en: "You will be able to talk about finished events in the past with regular and irregular verbs, and make negatives and questions with did.",
      ru: "Вы сможете рассказывать о завершённых событиях в прошлом, используя правильные и неправильные глаголы, и строить отрицания и вопросы с did.",
      uz: "Siz to‘g‘ri va noto‘g‘ri fe’llar yordamida o‘tmishda yakunlangan voqealar haqida gapira olasiz hamda did bilan inkor va so‘roq gaplar tuza olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Regular verbs: add -ed", ru: "Правильные глаголы: окончание -ed", uz: "To‘g‘ri fe’llar: -ed qo‘shimchasi" },
        body: {
          en: "We use the Past Simple for finished actions at a definite time in the past: yesterday, last week, two days ago, in 2020. Regular verbs add -ed, and the form is the same for all persons: I worked, she worked, they worked.",
          ru: "Past Simple используется для законченных действий, которые произошли в определённое время в прошлом: yesterday (вчера), last week (на прошлой неделе), two days ago (два дня назад), in 2020. Правильные глаголы получают окончание -ed, и форма одинакова для всех лиц: I worked, she worked, they worked.",
          uz: "Past Simple o‘tmishning aniq bir vaqtida bo‘lib o‘tgan va tugagan harakatlar uchun ishlatiladi: yesterday (kecha), last week (o‘tgan hafta), two days ago (ikki kun oldin), in 2020. To‘g‘ri fe’llarga -ed qo‘shiladi va shakl barcha shaxslar uchun bir xil: I worked, she worked, they worked.",
        },
        rules: [
          {
            en: "Most verbs: + -ed: work → worked, play → played.",
            ru: "Большинство глаголов: + -ed: work → worked, play → played.",
            uz: "Ko‘pchilik fe’llar: + -ed: work → worked, play → played.",
          },
          {
            en: "Verbs ending in -e: + -d: live → lived, dance → danced.",
            ru: "Глаголы на -e: + -d: live → lived, dance → danced.",
            uz: "-e bilan tugaydigan fe’llar: + -d: live → lived, dance → danced.",
          },
          {
            en: "Consonant + y → -ied: study → studied, try → tried (but play → played).",
            ru: "Согласная + y → -ied: study → studied, try → tried (но play → played).",
            uz: "Undosh + y → -ied: study → studied, try → tried (lekin play → played).",
          },
          {
            en: "Short verbs ending in one vowel + one consonant double the consonant: stop → stopped, plan → planned.",
            ru: "В коротких глаголах, которые оканчиваются на одну гласную + одну согласную, согласная удваивается: stop → stopped, plan → planned.",
            uz: "Bitta unli + bitta undosh bilan tugaydigan qisqa fe’llarda undosh ikkilanadi: stop → stopped, plan → planned.",
          },
        ],
        pattern: "subject + verb-ed / past form",
      },
      {
        t: "explain",
        head: { en: "Irregular verbs and did", ru: "Неправильные глаголы и did", uz: "Noto‘g‘ri fe’llar va did" },
        body: {
          en: "Many common verbs are irregular: they have a special past form that you need to learn, for example go → went, see → saw, have → had, eat → ate, buy → bought. In negatives and questions we use did for all persons, and the main verb goes back to its base form: I didn't go. Did you see it?",
          ru: "Многие частотные глаголы неправильные: у них особая форма прошедшего времени, которую нужно запомнить, например go → went, see → saw, have → had, eat → ate, buy → bought. В отрицаниях и вопросах для всех лиц используется вспомогательный глагол did, а основной глагол возвращается в начальную форму: I didn't go. Did you see it?",
          uz: "Ko‘p ishlatiladigan fe’llarning bir qismi noto‘g‘ri fe’llardir: ularning o‘tgan zamon shakli alohida bo‘lib, uni yodlash kerak, masalan go → went, see → saw, have → had, eat → ate, buy → bought. Inkor va so‘roq gaplarda barcha shaxslar uchun did yordamchi fe’li ishlatiladi, asosiy fe’l esa boshlang‘ich shaklga qaytadi: I didn't go. Did you see it?",
        },
        rules: [
          {
            en: "Negative: subject + didn't + base verb: She didn't buy bread.",
            ru: "Отрицание: подлежащее + didn't + начальная форма: She didn't buy bread.",
            uz: "Inkor: ega + didn't + boshlang‘ich shakl: She didn't buy bread.",
          },
          {
            en: "Question: Did + subject + base verb …? Did they eat lunch?",
            ru: "Вопрос: Did + подлежащее + начальная форма …? Did they eat lunch?",
            uz: "So‘roq: Did + ega + boshlang‘ich shakl …? Did they eat lunch?",
          },
          {
            en: "Short answers: Yes, I did. / No, I didn't.",
            ru: "Краткие ответы: Yes, I did. / No, I didn't.",
            uz: "Qisqa javoblar: Yes, I did. / No, I didn't.",
          },
          {
            en: "Time words: yesterday, last week / month / year, two days ago, in 2020.",
            ru: "Слова-маркеры времени: yesterday, last week / month / year, two days ago, in 2020.",
            uz: "Vaqt ko‘rsatkichlari: yesterday, last week / month / year, two days ago, in 2020.",
          },
        ],
        pattern: "subject + didn't + base verb · Did + subject + base verb … ?",
      },
      {
        t: "examples",
        items: [
          { en: "I worked late yesterday.", tr: { ru: "Вчера я работал допоздна.", uz: "Kecha kech soatgacha ishladim." }, hl: "worked" },
          {
            en: "She studied for her exam last night.", tr: { ru: "Вчера вечером она готовилась к экзамену.", uz: "Kecha kechqurun u imtihonga tayyorlandi." }, hl: "studied",
            note: {
              en: "study → studied: consonant + y changes to -ied.",
              ru: "study → studied: согласная + y меняется на -ied.",
              uz: "study → studied: undosh + y o‘rniga -ied yoziladi.",
            },
          },
          {
            en: "The bus stopped near our house.", tr: { ru: "Автобус остановился возле нашего дома.", uz: "Avtobus uyimiz yonida to‘xtadi." }, hl: "stopped",
            note: { en: "stop → stopped: the p is doubled.", ru: "stop → stopped: согласная p удваивается.", uz: "stop → stopped: p harfi ikkilanadi." },
          },
          {
            en: "We went to Samarkand two years ago.", tr: { ru: "Два года назад мы ездили в Самарканд.", uz: "Ikki yil oldin Samarqandga bordik." }, hl: "went",
            note: {
              en: "go → went is irregular. Ago comes after the period of time: two years ago.",
              ru: "go → went — неправильный глагол. Ago ставится после периода времени: two years ago.",
              uz: "go → went — noto‘g‘ri fe’l. Ago vaqt oralig‘idan keyin keladi: two years ago.",
            },
          },
          {
            en: "They didn't have time for lunch yesterday.", tr: { ru: "Вчера у них не было времени пообедать.", uz: "Kecha ularning tushlik qilishga vaqti bo‘lmadi." }, hl: "didn't have",
            note: {
              en: "didn't + base verb: have, not had.",
              ru: "didn't + начальная форма: have, а не had.",
              uz: "didn't + boshlang‘ich shakl: had emas, have.",
            },
          },
          {
            en: "Did you see the film last week? — No, I didn't.",
            tr: { ru: "Ты смотрел этот фильм на прошлой неделе? — Нет, не смотрел.", uz: "O‘tgan hafta filmni ko‘rdingizmi? — Yo‘q, ko‘rmadim." },
            hl: "Did you see",
          },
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
            def: { en: "to reach a place at the end of a journey", ru: "добраться до места в конце пути", uz: "yo‘l oxirida manzilga yetib kelmoq" },
            tr: { ru: "прибывать, приезжать", uz: "yetib kelmoq" },
            ex: "The train arrived ten minutes late.",
            exTr: { ru: "Поезд прибыл с опозданием на десять минут.", uz: "Poyezd o‘n daqiqa kechikib yetib keldi." },
          },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I didn't went to school yesterday.", right: "I didn't go to school yesterday.",
            why: {
              en: "After didn't, use the base verb. Did already shows the past.",
              ru: "После didn't глагол стоит в начальной форме — прошедшее время уже показано словом did.",
              uz: "Didn't dan keyin fe’l boshlang‘ich shaklda bo‘ladi — o‘tgan zamonni did allaqachon ko‘rsatgan.",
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
            wrong: "I saw him before two days.", right: "I saw him two days ago.",
            why: {
              en: "To say how long before now, use a period of time + ago, not before + a period of time.",
              ru: "«Два дня назад» по-английски — two days ago: ago ставится после периода времени, а before здесь не подходит.",
              uz: "“Ikki kun oldin” inglizchada two days ago bo‘ladi: ago vaqt oralig‘idan keyin keladi, before bu yerda ishlatilmaydi.",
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
          id: "a2-past-e4", kind: "order", instr: ORDER_Q,
          words: ["Did", "you", "buy", "bread", "yesterday"], extra: ["bought"],
          tr: { ru: "Ты вчера купил хлеб?", uz: "Kecha non sotib oldingizmi?" },
          hint: {
            en: "Questions in the past start with a helper verb. Which form of buy comes after it?",
            ru: "Вопросы в прошедшем времени начинаются со вспомогательного глагола. Какая форма buy идёт после него?",
            uz: "O‘tgan zamondagi savollar yordamchi fe’l bilan boshlanadi. Undan keyin buy ning qaysi shakli keladi?",
          },
          why: {
            en: "Did + subject + base verb: Did you buy bread yesterday? Bought is wrong after did.",
            ru: "Did + подлежащее + начальная форма: Did you buy bread yesterday? После did форма bought неверна.",
            uz: "Did + ega + boshlang‘ich shakl: Did you buy bread yesterday? Did dan keyin bought noto‘g‘ri.",
          },
        },
      },
      {
        t: "ex",
        ex: {
          id: "a2-past-e5", kind: "fix", instr: FIX,
          sentence: "Did she bought a new dress yesterday?", at: 2, answer: ["buy"],
          hint: {
            en: "The question already has did. Check the main verb.",
            ru: "В вопросе уже есть did. Проверьте основной глагол.",
            uz: "Savolda did allaqachon bor. Asosiy fe’lni tekshiring.",
          },
          why: {
            en: "Did shows the past, so the main verb stays in the base form: Did she buy a new dress yesterday?",
            ru: "Did уже показывает прошедшее время, поэтому основной глагол остаётся в начальной форме: Did she buy a new dress yesterday?",
            uz: "Did o‘tgan zamonni ko‘rsatadi, shuning uchun asosiy fe’l boshlang‘ich shaklda qoladi: Did she buy a new dress yesterday?",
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
            "Did you went to the party?",
            "They didn't see the match.",
            "I ate plov two days ago.",
          ],
          answer: [1, 3, 4],
          hint: {
            en: "Check the spelling of -ed and the verb after did / didn't.",
            ru: "Проверьте написание -ed и форму глагола после did / didn't.",
            uz: "-ed ning yozilishini va did / didn't dan keyingi fe’l shaklini tekshiring.",
          },
          why: {
            en: "Study → studied (consonant + y → -ied), and after did we use the base form: Did you go…? The other sentences are correct.",
            ru: "Study → studied (согласная + y → -ied), а после did нужна начальная форма: Did you go…? Остальные предложения правильные.",
            uz: "Study → studied (undosh + y → -ied), did dan keyin esa boshlang‘ich shakl kerak: Did you go…? Qolgan gaplar to‘g‘ri.",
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
    ],
  },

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
