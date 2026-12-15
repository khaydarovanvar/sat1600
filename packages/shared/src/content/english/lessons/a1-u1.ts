/* English Academy · unit a1-u1 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";

export const LESSONS: ELesson[] = [
  {
    id: "a1-be", level: "a1", unit: "a1-u1", title: "The verb to be: am, is, are", mins: 15,
    skills: ["grammar", "reading", "writing"],
    goal: {
      en: "You will be able to use am, is and are to talk about people, make negatives and questions, and give short answers.",
      ru: "Вы сможете использовать am, is и are, чтобы рассказывать о людях, строить отрицания и вопросы и давать краткие ответы.",
      uz: "Siz odamlar haqida gapirishda am, is va are fe’llarini ishlata olasiz, inkor va so‘roq gaplar tuza olasiz hamda qisqa javob bera olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "am, is, are", ru: "Глагол to be: am, is, are", uz: "To be fe’li: am, is, are" },
        body: {
          en: "The verb “to be” has three forms in the present: am, is and are. We use it to say who people are, how old they are, how they feel and where they are. An English sentence needs this verb: She is a student (not “She a student”).",
          ru: "Глагол to be («быть», «являться», «находиться») в настоящем времени имеет три формы: am, is и are. С ним говорят, кто человек, сколько ему лет, как он себя чувствует и где находится. По-русски мы говорим «Она студентка» без глагола, а в английском глагол обязателен: She is a student.",
          uz: "To be fe’li («bo‘lmoq») hozirgi zamonda uch shaklga ega: am, is va are. U orqali odamning kimligi, yoshi, holati va qayerdaligi aytiladi. O‘zbek tilida «Men talabaman», «U talaba» deymiz, ingliz tilida esa bu fe’l shart: I am a student, She is a student.",
        },
        rules: [
          { en: "I + am: I am ready.", ru: "I (я) + am: I am ready.", uz: "I (men) + am: I am ready." },
          { en: "he / she / it + is: She is from Tashkent.", ru: "he / she / it (он / она / оно) + is: She is from Tashkent. Это третье лицо единственного числа.", uz: "he / she / it (u) + is: She is from Tashkent. Bu uchinchi shaxs birlik." },
          { en: "you / we / they + are: We are friends.", ru: "you / we / they (ты, вы / мы / они) + are: We are friends.", uz: "you / we / they (sen, siz / biz / ular) + are: We are friends." },
          { en: "Short forms: I'm, you're, he's, she's, it's, we're, they're.", ru: "Сокращённые формы: I'm, you're, he's, she's, it's, we're, they're. Их часто используют в разговоре.", uz: "Qisqartma shakllar: I'm, you're, he's, she's, it's, we're, they're. Ular og‘zaki nutqda ko‘p ishlatiladi." },
        ],
        pattern: "I + am · he / she / it + is · you / we / they + are",
      },
      {
        t: "explain",
        head: { en: "Negatives, questions and short answers", ru: "Отрицание, вопрос и краткий ответ", uz: "Inkor gap, so‘roq gap va qisqa javob" },
        body: {
          en: "For a negative, put “not” after am, is or are: I'm not tired. He isn't at home. For a question, put am, is or are before the subject: Are you ready? Is she your sister? Answer with a short answer: Yes, I am. / No, she isn't.",
          ru: "Отрицание: после am, is или are ставим not: I'm not tired. He isn't at home. Вопрос: ставим am, is или are перед подлежащим: Are you ready? Is she your sister? Отвечаем кратким ответом: Yes, I am. / No, she isn't.",
          uz: "Inkor gap: am, is yoki are dan keyin not qo‘yiladi: I'm not tired. He isn't at home. So‘roq gap: am, is yoki are egadan oldinga chiqadi: Are you ready? Is she your sister? Bunday savolga qisqa javob beriladi: Yes, I am. / No, she isn't.",
        },
        rules: [
          { en: "is not = isn't, are not = aren't, but am not = I'm not (no “amn't”).", ru: "is not = isn't, are not = aren't, а am not сокращается только так: I'm not (формы «amn't» нет).", uz: "is not = isn't, are not = aren't, am not esa faqat I'm not shaklida qisqaradi («amn't» shakli yo‘q)." },
          { en: "Short answers: Yes, I am. / No, I'm not. Yes, he is. / No, he isn't. Yes, they are. / No, they aren't.", ru: "Краткие ответы: Yes, I am. / No, I'm not. Yes, he is. / No, he isn't. Yes, they are. / No, they aren't.", uz: "Qisqa javoblar: Yes, I am. / No, I'm not. Yes, he is. / No, he isn't. Yes, they are. / No, they aren't." },
          { en: "Do not end a Yes answer with a short form: Yes, I am (not “Yes, I'm”).", ru: "В утвердительном кратком ответе сокращение в конце не используется: Yes, I am (а не «Yes, I'm»).", uz: "Ijobiy qisqa javob oxirida qisqartma ishlatilmaydi: Yes, I am («Yes, I'm» emas)." },
        ],
        pattern: "Am / Is / Are + subject + …?",
      },
      {
        t: "examples",
        items: [
          {
            en: "I'm a student.", hl: "I'm",
            tr: { ru: "Я студент.", uz: "Men talabaman." },
            note: { en: "I'm = I am", ru: "I'm — сокращённая форма от I am.", uz: "I'm — I am ning qisqartma shakli." },
          },
          { en: "She is from Samarkand.", hl: "is", tr: { ru: "Она из Самарканда.", uz: "U Samarqanddan." } },
          { en: "We are friends.", hl: "are", tr: { ru: "Мы друзья.", uz: "Biz do‘stmiz." } },
          { en: "My brother isn't a doctor. He's a teacher.", hl: "isn't", tr: { ru: "Мой брат не врач. Он учитель.", uz: "Akam shifokor emas. U o‘qituvchi." } },
          { en: "Are you tired? — No, I'm not.", hl: "Are you", tr: { ru: "Ты устал? — Нет, не устал.", uz: "Charchadingmi? — Yo‘q, charchamadim." } },
          {
            en: "Is it cold today? — Yes, it is.", hl: "Yes, it is",
            tr: { ru: "Сегодня холодно? — Да, холодно.", uz: "Bugun sovuqmi? — Ha, sovuq." },
            note: { en: "For the weather we use “it”: It is cold.", ru: "О погоде говорят с местоимением it: It is cold — «Холодно». Его нельзя пропускать.", uz: "Ob-havo haqida it olmoshi bilan gapiriladi: It is cold — «Sovuq». Uni tushirib qoldirib bo‘lmaydi." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "student", ipa: "/ˈstjuːdnt/", pos: "noun",
            def: { en: "a person who studies at a school, college or university", ru: "Человек, который учится в школе, колледже или университете.", uz: "Maktab, kollej yoki universitetda o‘qiydigan odam." },
            tr: { ru: "студент; ученик", uz: "talaba; o‘quvchi" },
            ex: "Are you a student?", exTr: { ru: "Вы студент?", uz: "Siz talabamisiz?" },
          },
          {
            w: "teacher", ipa: "/ˈtiːtʃə/", pos: "noun",
            def: { en: "a person whose job is to help people learn", ru: "Человек, чья работа — учить других, например в школе.", uz: "Kasbi boshqalarga ta’lim berish bo‘lgan odam, masalan, maktabda." },
            tr: { ru: "учитель; преподаватель", uz: "o‘qituvchi; ustoz" },
            ex: "Our teacher is very kind.", exTr: { ru: "Наш учитель очень добрый.", uz: "Ustozimiz juda mehribon." },
          },
          {
            w: "friend", ipa: "/frend/", pos: "noun",
            def: { en: "a person you know well and like", ru: "Человек, которого вы хорошо знаете и с которым вам приятно проводить время.", uz: "Siz yaxshi taniydigan va u bilan vaqt o‘tkazish sizga yoqadigan odam." },
            tr: { ru: "друг; подруга", uz: "do‘st; o‘rtoq" },
            ex: "Tom and I are friends.", exTr: { ru: "Мы с Томом друзья.", uz: "Tom bilan do‘stmiz." },
          },
          {
            w: "tired", ipa: "/ˈtaɪəd/", pos: "adjective",
            def: { en: "needing rest or sleep", ru: "Так говорят, когда нужен отдых или сон. Используется с to be: I'm tired.", uz: "Dam olish yoki uxlash kerak bo‘lgan holat. To be bilan ishlatiladi: I'm tired." },
            tr: { ru: "уставший", uz: "charchagan" },
            ex: "She isn't tired.", exTr: { ru: "Она не устала.", uz: "U charchamagan." },
          },
          {
            w: "ready", ipa: "/ˈredi/", pos: "adjective",
            def: { en: "able to start something now", ru: "Готовый что-то делать прямо сейчас. Тоже используется с to be: Are you ready?", uz: "Biror ishni hozir boshlashga tayyor. Bu ham to be bilan ishlatiladi: Are you ready?" },
            tr: { ru: "готовый", uz: "tayyor" },
            ex: "Are you ready? — Yes, we are.", exTr: { ru: "Вы готовы? — Да, готовы.", uz: "Tayyormisizlar? — Ha, tayyormiz." },
          },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "He student.", right: "He is a student.",
            why: {
              en: "Every English sentence needs a verb. After he, she or it, use is: He is a student (or He's a student).",
              ru: "По-русски говорят «Он студент» без глагола, но в английском глагол обязателен: He is a student (или He's a student). Не забывайте и артикль a.",
              uz: "O‘zbek tilida «U talaba» deymiz, ingliz tilida esa fe’l shart: He is a student (yoki He's a student). a artiklini ham unutmang.",
            },
          },
          {
            wrong: "I is happy.", right: "I am happy.",
            why: {
              en: "After I, always use am: I am happy / I'm happy.",
              ru: "После I всегда используется am: I am happy / I'm happy. Форма is — только для he, she, it.",
              uz: "I dan keyin doim am ishlatiladi: I am happy / I'm happy. is shakli faqat he, she, it uchun.",
            },
          },
          {
            wrong: "Are you ready? — Yes, I'm.", right: "Are you ready? — Yes, I am.",
            why: {
              en: "Do not end a short Yes answer with a short form. Say: Yes, I am. But “No, I'm not” is correct.",
              ru: "Утвердительный краткий ответ не заканчивается сокращением: Yes, I am. А в отрицательном сокращение возможно: No, I'm not.",
              uz: "Ijobiy qisqa javob qisqartma bilan tugamaydi: Yes, I am. Inkor javobda esa qisqartma mumkin: No, I'm not.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-be-e1", kind: "fill",
          instr: { en: "Write am, is or are.", ru: "Впишите am, is или are.", uz: "am, is yoki are ni yozing." },
          prompt: "I ___ from Bukhara.", answer: ["am", "'m"],
          tr: { ru: "Я из Бухары.", uz: "Men Buxorodanman." },
          hint: { en: "Look at the first word of the sentence.", ru: "Посмотрите на первое слово в предложении.", uz: "Gapdagi birinchi so‘zga qarang." },
          why: { en: "After I we use am: I am from Bukhara (I'm from Bukhara).", ru: "После I используется am: I am from Bukhara (сокращённо I'm from Bukhara).", uz: "I dan keyin am ishlatiladi: I am from Bukhara (qisqacha I'm from Bukhara)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-e2", kind: "mc",
          instr: { en: "Choose the correct word.", ru: "Выберите правильное слово.", uz: "To‘g‘ri so‘zni tanlang." },
          prompt: "My parents ___ teachers.",
          options: ["is", "are", "am", "be"], answer: 1,
          wrong: {
            0: { en: "“Is” is for one person (he, she, it). Parents are two people.", ru: "is — для одного лица (he, she, it), а родителей двое.", uz: "is — bitta shaxs uchun (he, she, it), ota-ona esa ikki kishi." },
          },
          hint: { en: "“My parents” = they.", ru: "My parents («мои родители») = they.", uz: "My parents («ota-onam») = they." },
          why: { en: "My parents = they, and with they we use are: My parents are teachers.", ru: "My parents можно заменить на they, а с they используется are: My parents are teachers.", uz: "My parents o‘rniga they qo‘yish mumkin, they bilan esa are ishlatiladi: My parents are teachers." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-e3", kind: "fix",
          instr: { en: "Find the wrong word and correct it.", ru: "Найдите неправильное слово и исправьте его.", uz: "Noto‘g‘ri so‘zni toping va uni to‘g‘rilang." },
          sentence: "My sister are a doctor.", at: 2, answer: ["is"],
          hint: { en: "My sister = she.", ru: "My sister («моя сестра») = she.", uz: "My sister («opam / singlim») = she." },
          why: { en: "My sister = she, and with she we use is: My sister is a doctor.", ru: "My sister — это she (третье лицо единственного числа), поэтому нужно is: My sister is a doctor.", uz: "My sister — bu she (uchinchi shaxs birlik), shuning uchun is kerak: My sister is a doctor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-e4", kind: "fill",
          instr: { en: "Complete the sentence with a negative form of “to be”.", ru: "Вставьте отрицательную форму глагола to be.", uz: "To be fe’lining inkor shaklini qo‘ying." },
          prompt: "Tom ___ at home today. He's at school.", answer: ["isn't", "is not"],
          tr: { ru: "Тома сегодня нет дома. Он в школе.", uz: "Tom bugun uyda emas. U maktabda." },
          hint: { en: "Tom = he. The second sentence says where he really is.", ru: "Tom = he. Второе предложение говорит, где он на самом деле.", uz: "Tom = he. Ikkinchi gap u aslida qayerdaligini aytadi." },
          why: { en: "He is at school, so he is not at home: Tom isn't (is not) at home.", ru: "Том в школе, значит, его нет дома: Tom isn't (is not) at home.", uz: "Tom maktabda, demak, u uyda emas: Tom isn't (is not) at home." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-e5", kind: "order",
          instr: { en: "Put the words in order to make a question.", ru: "Составьте вопрос из слов.", uz: "So‘zlardan so‘roq gap tuzing." },
          words: ["Are", "they", "your", "friends"], extra: ["is"],
          tr: { ru: "Они твои друзья?", uz: "Ular sening do‘stlaringmi?" },
          hint: { en: "In a question, the verb comes first. One word is extra.", ru: "В вопросе глагол стоит на первом месте. Одно слово лишнее.", uz: "So‘roq gapda fe’l birinchi o‘rinda turadi. Bitta so‘z ortiqcha." },
          why: { en: "Questions with to be start with the verb: Are they your friends? With they we use are, so “is” is extra.", ru: "Вопрос с to be начинается с глагола: Are they your friends? С they нужно are, поэтому is лишнее.", uz: "To be bilan so‘roq gap fe’ldan boshlanadi: Are they your friends? they bilan are ishlatiladi, shuning uchun is ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-e6", kind: "multi",
          instr: { en: "Choose all the correct answers.", ru: "Выберите все правильные ответы.", uz: "Barcha to‘g‘ri javoblarni tanlang." },
          prompt: "Which short answers are correct?",
          options: ["Yes, I am.", "Yes, I'm.", "No, I'm not.", "Yes, she's.", "No, they aren't."], answer: [0, 2, 4],
          hint: { en: "Look at the end of the Yes answers.", ru: "Обратите внимание на конец ответов с Yes.", uz: "Yes bilan boshlangan javoblarning oxiriga e’tibor bering." },
          why: {
            en: "Yes, I am. / No, I'm not. / No, they aren't. are correct. A Yes answer cannot end with a short form, so “Yes, I'm.” and “Yes, she's.” are wrong.",
            ru: "Правильно: Yes, I am. / No, I'm not. / No, they aren't. Утвердительный краткий ответ не может заканчиваться сокращением, поэтому «Yes, I'm.» и «Yes, she's.» неверны.",
            uz: "To‘g‘ri javoblar: Yes, I am. / No, I'm not. / No, they aren't. Ijobiy qisqa javob qisqartma bilan tugamaydi, shuning uchun «Yes, I'm.» va «Yes, she's.» noto‘g‘ri.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-e7", kind: "listen",
          instr: { en: "Listen and choose the right answer.", ru: "Послушайте и выберите правильный ответ.", uz: "Tinglang va to‘g‘ri javobni tanlang." },
          say: "Kamola isn't a student. She's a teacher.",
          prompt: "Kamola is …",
          options: ["a teacher", "a student", "a doctor"], answer: 0,
          hint: { en: "Listen for “isn't”: it means “is not”.", ru: "Обратите внимание на isn't — это отрицание (is not).", uz: "isn't so‘ziga quloq soling — bu inkor (is not)." },
          why: { en: "Kamola isn't a student. She's (= She is) a teacher.", ru: "Kamola isn't a student — она не студентка. She's a teacher — она учитель.", uz: "Kamola isn't a student — u talaba emas. She's a teacher — u o‘qituvchi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-be-e8", kind: "dict",
          instr: { en: "Listen and write what you hear.", ru: "Послушайте и запишите то, что слышите.", uz: "Tinglang va eshitganingizni yozing." },
          say: "We aren't ready.", answer: ["We aren't ready.", "We are not ready."],
          hint: { en: "There are three words. The second word is a negative form of “are”.", ru: "Здесь три слова. Второе — отрицательная форма от are.", uz: "Bu yerda uchta so‘z bor. Ikkinchisi — are ning inkor shakli." },
          why: { en: "We aren't ready = We are not ready. aren't = are not.", ru: "«We aren't ready.» — «Мы не готовы». aren't = are not.", uz: "«We aren't ready.» — «Biz tayyor emasmiz». aren't = are not." },
        },
      },
    ],
  },
];
