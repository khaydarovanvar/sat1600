/* English Academy · unit prea1-u3 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "prea1-pronouns", level: "prea1", unit: "prea1-u3", title: "I, you, he, she: pronouns",
    mins: 20, skills: ["grammar", "vocabulary", "listening"],
    goal: {
      en: "You will be able to use I, you, he, she, it, we and they, and choose he, she or it correctly.",
      ru: "Вы научитесь использовать I, you, he, she, it, we и they и правильно выбирать между he, she и it.",
      uz: "Siz I, you, he, she, it, we va they olmoshlarini ishlatishni va he, she yoki it ni to‘g‘ri tanlashni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Seven small words: I, you, he, she, it, we, they", ru: "Семь маленьких слов: I, you, he, she, it, we, they", uz: "Yettita kichik so‘z: I, you, he, she, it, we, they" },
        body: {
          en: "Pronouns are short words we use instead of a name. Madina → she. Aziz → he. My phone → it. Aziz and I → we. Tom and Sara → they. A sentence in English almost always starts with a name or a pronoun.",
          ru: "Местоимения — это короткие слова, которые мы используем вместо имени. Madina → she (она). Aziz → he (он). My phone → it (он, телефон). Aziz and I → we (мы). Tom and Sara → they (они). Английское предложение почти всегда начинается с имени или местоимения: просто «Учитель» или «Дома» без подлежащего не бывает.",
          uz: "Olmoshlar — ism o‘rniga ishlatiladigan qisqa so‘zlar. Madina → she (u, ayol). Aziz → he (u, erkak). My phone → it (u, narsa). Aziz and I → we (biz). Tom and Sara → they (ular). Ingliz tilida gap deyarli har doim ism yoki olmosh bilan boshlanadi: o‘zbek tilidagi kabi egasiz «O‘qituvchiman» deb bo‘lmaydi.",
        },
        rules: [
          { en: "I = the person who speaks. Always a capital letter: I, never i.", ru: "I — «я». Всегда пишется с большой буквы: I, а не i — даже в середине предложения.", uz: "I — «men». Har doim katta harf bilan yoziladi: I, i emas — hatto gap o‘rtasida ham." },
          { en: "you = one person or many people.", ru: "you — «ты», «вы» (одному человеку, вежливо) и «вы» (многим людям). Одно слово на все случаи!", uz: "you — «sen», «siz» (hurmat bilan) va «sizlar» (ko‘p kishiga). Hammasi uchun bitta so‘z!" },
          { en: "he = a man or a boy. she = a woman or a girl.", ru: "he — «он» (мужчина, мальчик). she — «она» (женщина, девочка).", uz: "he — «u» (erkak, o‘g‘il bola). she — «u» (ayol, qiz bola)." },
          { en: "it = a thing or an animal.", ru: "it — предмет или животное: «он», «она», «оно».", uz: "it — narsa yoki hayvon uchun «u»." },
          { en: "we = I + other people. they = other people or things (more than one).", ru: "we — «мы» (я + другие). they — «они»: и люди, и предметы.", uz: "we — «biz» (men + boshqalar). they — «ular»: odamlar uchun ham, narsalar uchun ham." },
        ],
        pattern: "I · you · he · she · it · we · they",
      },
      {
        t: "explain",
        head: { en: "He, she or it? Russian and Uzbek are different", ru: "He, she или it? Чем отличается от русского", uz: "He, she yoki it? O‘zbek tilidan farqi" },
        body: {
          en: "In Uzbek, “u” is for everyone: a man, a woman and a thing. In English you must choose: he for a man, she for a woman, it for a thing or an animal. In Russian, things are он or она (стол — он, книга — она), but in English every thing is it.",
          ru: "В русском языке у предметов есть род: стол — он, книга — она, окно — оно. В английском всё проще: любой предмет — это it. Слова he и she — только для людей (и иногда для любимых домашних животных). Поэтому «The book is new. She is red» — ошибка: правильно It is red.",
          uz: "O‘zbek tilida «u» hamma uchun bitta: erkak ham, ayol ham, narsa ham — «u». Ingliz tilida esa tanlash shart: erkak yoki o‘g‘il bola — he, ayol yoki qiz bola — she, narsa yoki hayvon — it. Shuning uchun gapirishdan oldin o‘ylang: «u» kim yoki nima?",
        },
        rules: [
          { en: "Madina → she. Aziz → he. The bag → it. The cat → it.", ru: "Madina → she. Aziz → he. The bag (сумка — «она» по-русски) → it. The cat → it.", uz: "Madina → she. Aziz → he. The bag (sumka) → it. The cat (mushuk) → it." },
          { en: "More than one thing → they: The books are new. They are red.", ru: "Несколько предметов → they: The books are new. They are red. (не it!)", uz: "Bir nechta narsa → they: The books are new. They are red. (it emas!)" },
          { en: "Do not use a name and a pronoun together: Anna is my friend (NOT Anna she is my friend).", ru: "Не ставьте имя и местоимение вместе: Anna is my friend, а НЕ Anna she is my friend.", uz: "Ism va olmoshni birga ishlatmang: Anna is my friend, Anna she is my friend — XATO." },
        ],
        pattern: "man → he · woman → she · thing / animal → it · many → they",
      },
      {
        t: "examples",
        items: [
          {
            en: "I am Aziz.", tr: { ru: "Я Азиз.", uz: "Men Azizman." }, hl: "I",
            note: { en: "I is always a capital letter.", ru: "I всегда пишется с большой буквы.", uz: "I har doim katta harf bilan yoziladi." },
          },
          { en: "Anna, you are my friend.", tr: { ru: "Анна, ты мой друг.", uz: "Anna, sen mening do‘stimsan." }, hl: "you" },
          {
            en: "Boys and girls, you are great!", tr: { ru: "Мальчики и девочки, вы молодцы!", uz: "O‘g‘il bolalar va qizlar, sizlar zo‘rsiz!" }, hl: "you",
            note: { en: "you for many people, too.", ru: "you — и для многих людей тоже («вы»).", uz: "you ko‘p kishi uchun ham ishlatiladi («sizlar»)." },
          },
          { en: "Timur is my brother. He is ten.", tr: { ru: "Тимур — мой брат. Ему десять.", uz: "Temur — mening akam. U o‘n yoshda." }, hl: "He" },
          { en: "Dilnoza is a teacher. She is nice.", tr: { ru: "Дильноза — учитель. Она хорошая.", uz: "Dilnoza — o‘qituvchi. U yoqimli." }, hl: "She" },
          { en: "This is my cat. It is small.", tr: { ru: "Это моя кошка. Она маленькая.", uz: "Bu mening mushugim. U kichkina." }, hl: "It" },
          {
            en: "The book is new. It is red.", tr: { ru: "Книга новая. Она красная.", uz: "Kitob yangi. U qizil." }, hl: "It",
            note: { en: "A thing is always it.", ru: "По-русски книга — «она», но по-английски любой предмет — it.", uz: "Ingliz tilida har qanday narsa — it, hech qachon he yoki she emas." },
          },
          { en: "Olga and I are friends. We are in Moscow.", tr: { ru: "Ольга и я — друзья. Мы в Москве.", uz: "Olga va men do‘stmiz. Biz Moskvadamiz." }, hl: "We" },
          { en: "Tom and Sara are in London. They are students.", tr: { ru: "Том и Сара в Лондоне. Они студенты.", uz: "Tom va Sara Londonda. Ular talabalar." }, hl: "They" },
          { en: "The phones are new. They are black.", tr: { ru: "Телефоны новые. Они чёрные.", uz: "Telefonlar yangi. Ular qora." }, hl: "They" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "I", ipa: "/aɪ/", pos: "pronoun", def: { en: "the person who is speaking", ru: "тот, кто говорит; пишется с большой буквы", uz: "gapirayotgan kishi; katta harf bilan yoziladi" }, tr: { ru: "я", uz: "men" }, ex: "I am Madina.", exTr: { ru: "Я Мадина.", uz: "Men Madinaman." } },
          { w: "you", ipa: "/juː/", pos: "pronoun", def: { en: "the person or people you are talking to", ru: "тот (или те), к кому вы обращаетесь: ты, вы", uz: "siz gaplashayotgan kishi yoki kishilar: sen, siz, sizlar" }, tr: { ru: "ты, вы", uz: "sen, siz" }, ex: "You are my friend.", exTr: { ru: "Ты мой друг.", uz: "Sen mening do‘stimsan." } },
          { w: "he", ipa: "/hiː/", pos: "pronoun", def: { en: "a man or a boy", ru: "мужчина или мальчик: он", uz: "erkak yoki o‘g‘il bola haqida: u" }, tr: { ru: "он", uz: "u (erkak)" }, ex: "He is my father.", exTr: { ru: "Он мой отец.", uz: "U mening otam." } },
          { w: "she", ipa: "/ʃiː/", pos: "pronoun", def: { en: "a woman or a girl", ru: "женщина или девочка: она", uz: "ayol yoki qiz bola haqida: u" }, tr: { ru: "она", uz: "u (ayol)" }, ex: "She is my sister.", exTr: { ru: "Она моя сестра.", uz: "U mening opam." } },
          { w: "it", ipa: "/ɪt/", pos: "pronoun", def: { en: "a thing or an animal", ru: "предмет или животное: он, она, оно", uz: "narsa yoki hayvon haqida: u" }, tr: { ru: "он, она, оно (о предмете)", uz: "u (narsa)" }, ex: "It is a big house.", exTr: { ru: "Это большой дом.", uz: "Bu katta uy." } },
          { w: "we", ipa: "/wiː/", pos: "pronoun", def: { en: "I and other people", ru: "я и другие люди: мы", uz: "men va boshqa odamlar: biz" }, tr: { ru: "мы", uz: "biz" }, ex: "We are from Tashkent.", exTr: { ru: "Мы из Ташкента.", uz: "Biz Toshkentdanmiz." } },
          { w: "they", ipa: "/ðeɪ/", pos: "pronoun", def: { en: "other people or things, more than one", ru: "другие люди или предметы (больше одного): они", uz: "boshqa odamlar yoki narsalar (bittadan ko‘p): ular" }, tr: { ru: "они", uz: "ular" }, ex: "They are at school.", exTr: { ru: "Они в школе.", uz: "Ular maktabda." } },
          { w: "man", ipa: "/mæn/", pos: "noun", def: { en: "a grown-up male person; plural: men", ru: "взрослый человек мужского пола; мн. ч. men", uz: "katta yoshdagi erkak kishi; ko‘plikda men" }, tr: { ru: "мужчина", uz: "erkak" }, ex: "The man is a doctor.", exTr: { ru: "Этот мужчина — врач.", uz: "Bu erkak — shifokor." } },
          { w: "woman", ipa: "/ˈwʊm.ən/", pos: "noun", def: { en: "a grown-up female person; plural: women", ru: "взрослый человек женского пола; мн. ч. women /ˈwɪm.ɪn/", uz: "katta yoshdagi ayol kishi; ko‘plikda women /ˈwɪm.ɪn/" }, tr: { ru: "женщина", uz: "ayol" }, ex: "The woman is my aunt.", exTr: { ru: "Эта женщина — моя тётя.", uz: "Bu ayol — mening xolam." } },
          { w: "boy", ipa: "/bɔɪ/", pos: "noun", def: { en: "a young male person", ru: "ребёнок мужского пола", uz: "yosh o‘g‘il bola" }, tr: { ru: "мальчик", uz: "o‘g‘il bola" }, ex: "The boy is nine.", exTr: { ru: "Мальчику девять.", uz: "Bola to‘qqiz yoshda." } },
          { w: "girl", ipa: "/ɡɜːl/", pos: "noun", def: { en: "a young female person", ru: "ребёнок женского пола", uz: "yosh qiz bola" }, tr: { ru: "девочка", uz: "qiz bola" }, ex: "The girl is from Samarkand.", exTr: { ru: "Девочка из Самарканда.", uz: "Qiz Samarqanddan." } },
          { w: "friend", ipa: "/frend/", pos: "noun", def: { en: "a person you like and know well", ru: "человек, которого вы хорошо знаете и любите", uz: "yaxshi biladigan va yoqtiradigan odamingiz" }, tr: { ru: "друг, подруга", uz: "do‘st" }, ex: "Sara is my friend.", exTr: { ru: "Сара — моя подруга.", uz: "Sara — mening dugonam." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "Look, Tom! This is my class.", tr: { ru: "Смотри, Том! Это мой класс.", uz: "Qara, Tom! Bu mening sinfim." } },
          { who: "Tom", voice: "m", text: "Nice! And the boy?", tr: { ru: "Здорово! А мальчик?", uz: "Zo‘r! Anavi bola-chi?" } },
          { who: "Madina", voice: "f", text: "This is Aziz. He is my friend.", tr: { ru: "Это Азиз. Он мой друг.", uz: "Bu Aziz. U mening do‘stim." } },
          { who: "Tom", voice: "m", text: "And the girl?", tr: { ru: "А девочка?", uz: "Qiz-chi?" } },
          { who: "Madina", voice: "f", text: "She is Dilnoza. She is from Samarkand.", tr: { ru: "Это Дильноза. Она из Самарканда.", uz: "U Dilnoza. U Samarqanddan." } },
          { who: "Tom", voice: "m", text: "And the dog?", tr: { ru: "А собака?", uz: "It-chi?" } },
          { who: "Madina", voice: "f", text: "It is Rex. It is our class dog!", tr: { ru: "Это Рекс. Это собака нашего класса!", uz: "Bu Reks. U sinfimizning iti!" } },
          { who: "Tom", voice: "m", text: "Wow! You are a lucky class!", tr: { ru: "Ого! Вам повезло с классом!", uz: "Voy! Sinfingiz omadli ekan!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Madina is a teacher. He is nice.", right: "Madina is a teacher. She is nice.",
            why: { en: "Madina is a woman, so she. In Uzbek “u” is for everyone, but English needs he or she.", ru: "Мадина — женщина, значит she. Мужчина — he, женщина — she.", uz: "Madina — ayol, demak she. O‘zbekchada «u» hamma uchun bitta, ingliz tilida esa he yoki she ni tanlash kerak." },
          },
          {
            wrong: "My phone is new. He is black.", right: "My phone is new. It is black.",
            why: { en: "A thing is it, not he or she.", ru: "По-русски телефон — «он», но в английском предмет — всегда it.", uz: "Narsa uchun har doim it ishlatiladi, he yoki she emas." },
          },
          {
            wrong: "i am Timur.", right: "I am Timur.",
            why: { en: "I is always a capital letter.", ru: "I («я») всегда пишется с большой буквы, даже в середине предложения.", uz: "I («men») har doim katta harf bilan yoziladi, hatto gap o‘rtasida ham." },
          },
          {
            wrong: "Anna she is my friend.", right: "Anna is my friend.",
            why: { en: "Use the name OR the pronoun, not both.", ru: "Используйте имя ИЛИ местоимение, а не оба сразу.", uz: "Yo ismni, yo olmoshni ishlating — ikkalasini birga emas." },
          },
          {
            wrong: "The books are new. It is red.", right: "The books are new. They are red.",
            why: { en: "More than one thing → they.", ru: "Несколько предметов → they («они»), а не it.", uz: "Bir nechta narsa → they («ular»), it emas." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-pronouns-e1", kind: "match",
          instr: { en: "Match the English pronoun with its meaning.", ru: "Соедините английское местоимение с его значением.", uz: "Inglizcha olmoshni uning ma’nosi bilan moslang." },
          pairs: [
            { en: "I", m: { en: "the speaker", ru: "я", uz: "men" } },
            { en: "he", m: { en: "a man or a boy", ru: "он (мужчина, мальчик)", uz: "u (erkak, o‘g‘il bola)" } },
            { en: "she", m: { en: "a woman or a girl", ru: "она (женщина, девочка)", uz: "u (ayol, qiz bola)" } },
            { en: "it", m: { en: "a thing or an animal", ru: "он/она/оно (предмет, животное)", uz: "u (narsa, hayvon)" } },
            { en: "we", m: { en: "the speaker and other people", ru: "мы", uz: "biz" } },
            { en: "they", m: { en: "other people or things", ru: "они", uz: "ular" } },
          ],
          hint: { en: "Two of them are “u” in Uzbek — he and she. Think: man or woman?", ru: "he — о мужчине, she — о женщине.", uz: "he va she — ikkalasi ham «u». O‘ylang: erkakmi yoki ayolmi?" },
          why: { en: "I — speaker · he — man · she — woman · it — thing · we — me + others · they — others.", ru: "I — я · he — он · she — она · it — предмет · we — мы · they — они.", uz: "I — men · he — u (erkak) · she — u (ayol) · it — u (narsa) · we — biz · they — ular." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-pronouns-e2", kind: "mc", instr: CHOOSE,
          prompt: "Aziz is my brother. ___ is ten.",
          options: ["He", "She", "It"], answer: 0,
          wrong: {
            1: { en: "she is for a woman or a girl. Aziz is a boy.", ru: "she — для женщины или девочки. Азиз — мальчик.", uz: "she — ayol yoki qiz bola uchun. Aziz — o‘g‘il bola." },
            2: { en: "it is for things and animals, not people.", ru: "it — для предметов и животных, а не для людей.", uz: "it — narsa va hayvonlar uchun, odamlar uchun emas." },
          },
          hint: { en: "Aziz is a boy.", ru: "Азиз — мальчик.", uz: "Aziz — o‘g‘il bola." },
          why: { en: "A boy → he: He is ten.", ru: "Мальчик → he: He is ten.", uz: "O‘g‘il bola → he: He is ten." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-pronouns-e3", kind: "mc", instr: CHOOSE,
          prompt: "Lola is my sister. ___ is nine.",
          options: ["He", "She", "They"], answer: 1,
          wrong: {
            0: { en: "Lola is a girl, so not he.", ru: "Лола — девочка, поэтому не he.", uz: "Lola — qiz bola, shuning uchun he emas." },
            2: { en: "they is for more than one person.", ru: "they — для нескольких людей.", uz: "they — bir nechta kishi uchun." },
          },
          hint: { en: "Lola is a girl.", ru: "Лола — девочка.", uz: "Lola — qiz bola." },
          why: { en: "A girl → she: She is nine.", ru: "Девочка → she: She is nine.", uz: "Qiz bola → she: She is nine." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-pronouns-e4", kind: "mc", instr: CHOOSE,
          prompt: "This is my cat. ___ is white.",
          options: ["She", "He", "It"], answer: 2,
          wrong: {
            0: { en: "In Russian кошка is она, but in English an animal is it.", ru: "По-русски кошка — «она», но по-английски животное — it.", uz: "Rus tilida mushuk «ayol jinsi»da, lekin ingliz tilida hayvon — it." },
            1: { en: "he is for a man or a boy.", ru: "he — для мужчины или мальчика.", uz: "he — erkak yoki o‘g‘il bola uchun." },
          },
          hint: { en: "A cat is an animal.", ru: "Кошка — это животное.", uz: "Mushuk — hayvon." },
          why: { en: "An animal → it: It is white.", ru: "Животное → it: It is white.", uz: "Hayvon → it: It is white." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-pronouns-e5", kind: "fill",
          instr: { en: "Write the pronoun.", ru: "Напишите местоимение.", uz: "Olmoshni yozing." },
          prompt: "Tom and I are friends. ___ are in Tashkent.",
          answer: ["We"],
          tr: { ru: "Том и я — друзья. Мы в Ташкенте.", uz: "Tom va men do‘stmiz. Biz Toshkentdamiz." },
          hint: { en: "Tom + I = ?", ru: "Том + я = ?", uz: "Tom + men = ?" },
          why: { en: "Another person + I = we.", ru: "Другой человек + я = we (мы).", uz: "Boshqa kishi + men = we (biz)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-pronouns-e6", kind: "fill",
          instr: { en: "Write the pronoun.", ru: "Напишите местоимение.", uz: "Olmoshni yozing." },
          prompt: "Olga and Anna are students. ___ are from Moscow.",
          answer: ["They"],
          tr: { ru: "Ольга и Анна — студентки. Они из Москвы.", uz: "Olga va Anna — talabalar. Ular Moskvadan." },
          hint: { en: "Two other people, not you.", ru: "Два других человека (не вы).", uz: "Ikki boshqa kishi (siz emas)." },
          why: { en: "Two or more other people → they.", ru: "Два или больше других людей → they (они).", uz: "Ikki yoki undan ko‘p boshqa kishi → they (ular)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-pronouns-e7", kind: "fill",
          instr: { en: "Write the pronoun for the things.", ru: "Напишите местоимение для предметов.", uz: "Narsalar uchun olmoshni yozing." },
          prompt: "The bags are on the table. ___ are new.",
          answer: ["They"],
          tr: { ru: "Сумки на столе. Они новые.", uz: "Sumkalar stol ustida. Ular yangi." },
          hint: { en: "bags = more than one thing.", ru: "bags — несколько предметов.", uz: "bags — bir nechta narsa." },
          why: { en: "Many things → they, not it: They are new.", ru: "Несколько предметов → they, а не it: They are new.", uz: "Bir nechta narsa → they, it emas: They are new." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-pronouns-e8", kind: "mc", instr: CHOOSE,
          prompt: "A teacher says to the class: “___ are good students!”",
          options: ["You", "I", "It"], answer: 0,
          wrong: {
            1: { en: "I is one person — the teacher. And we say I am, not I are.", ru: "I — это сам учитель. И говорят I am, а не I are.", uz: "I — bu o‘qituvchining o‘zi. Bundan tashqari I am deyiladi, I are emas." },
            2: { en: "it is for a thing, not for people.", ru: "it — для предмета, а не для людей.", uz: "it — narsa uchun, odamlar uchun emas." },
          },
          hint: { en: "The teacher talks TO many students.", ru: "Учитель обращается К ученикам.", uz: "O‘qituvchi o‘quvchilarGA murojaat qilyapti." },
          why: { en: "you is for one person and for many people: You are good students!", ru: "you — и «ты», и «вы» (многим людям): You are good students!", uz: "you — «sen» ham, «sizlar» ham: You are good students!" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-pronouns-e9", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which pronouns are for ONE person?",
          options: ["I", "he", "we", "she", "they"], answer: [0, 1, 3],
          hint: { en: "we and they are for more than one.", ru: "we и they — для нескольких человек.", uz: "we va they — bir nechta kishi uchun." },
          why: { en: "I, he and she are one person. we and they are two or more people.", ru: "I, he и she — один человек. we и they — двое и больше.", uz: "I, he va she — bitta kishi. we va they — ikki va undan ko‘p kishi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-pronouns-e10", kind: "fix", instr: FIX,
          sentence: "My phone is new. She is black.", at: 4, answer: ["It"],
          hint: { en: "A phone is a thing.", ru: "Телефон — это предмет.", uz: "Telefon — narsa." },
          why: { en: "A thing → it: My phone is new. It is black.", ru: "Предмет → it: My phone is new. It is black.", uz: "Narsa → it: My phone is new. It is black." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-pronouns-e11", kind: "fix", instr: FIX,
          sentence: "Madina is my teacher. He is nice.", at: 4, answer: ["She"],
          hint: { en: "Is Madina a man or a woman?", ru: "Мадина — мужчина или женщина?", uz: "Madina — erkakmi yoki ayolmi?" },
          why: { en: "Madina is a woman → she. Uzbek “u” is he OR she in English.", ru: "Мадина — женщина → she.", uz: "Madina — ayol → she. O‘zbekcha «u» ingliz tilida he YOKI she bo‘ladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-pronouns-e12", kind: "order", instr: ORDER,
          words: ["He", "is", "my", "friend"], extra: ["am"],
          tr: { ru: "Он мой друг.", uz: "U mening do‘stim." },
          hint: { en: "Start with the pronoun. One word is extra.", ru: "Начните с местоимения. Одно слово лишнее.", uz: "Olmoshdan boshlang. Bitta so‘z ortiqcha." },
          why: { en: "He is my friend. We say he is, not he am.", ru: "He is my friend. Говорят he is, а не he am.", uz: "He is my friend. He is deyiladi, he am emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-pronouns-e13", kind: "order", instr: ORDER,
          words: ["We", "are", "from", "Tashkent"], extra: ["is"],
          tr: { ru: "Мы из Ташкента.", uz: "Biz Toshkentdanmiz." },
          hint: { en: "Pronoun + are + from + city. One word is extra.", ru: "Местоимение + are + from + город. Одно слово лишнее.", uz: "Olmosh + are + from + shahar. Bitta so‘z ortiqcha." },
          why: { en: "We are from Tashkent. With we, use are.", ru: "We are from Tashkent. С we — are.", uz: "We are from Tashkent. We bilan are ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-pronouns-e14", kind: "listen", instr: LISTEN,
          say: "This is Timur. He is my brother.",
          prompt: "Timur is…",
          options: ["a boy or a man", "a girl or a woman", "a thing"], answer: 0,
          hint: { en: "Listen for he or she.", ru: "Слушайте: he или she?", uz: "Tinglang: he mi yoki she mi?" },
          why: { en: "You hear “He is my brother”, so Timur is a boy or a man.", ru: "Звучит «He is my brother» — значит, Тимур мальчик или мужчина.", uz: "«He is my brother» eshitiladi — demak, Temur o‘g‘il bola yoki erkak." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-pronouns-e15", kind: "listen", instr: LISTEN,
          say: "Look at my bag. It is new.",
          prompt: "What is new?",
          options: ["the bag", "the boy", "the girl"], answer: 0,
          hint: { en: "it = a thing.", ru: "it — это предмет.", uz: "it — bu narsa." },
          why: { en: "“It is new” — it is the bag, a thing.", ru: "«It is new» — it здесь сумка, предмет.", uz: "«It is new» — bu yerda it sumka, ya’ni narsa." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-pronouns-e16", kind: "dict", instr: DICT,
          say: "She is my sister.",
          answer: ["She is my sister.", "She's my sister."],
          hint: { en: "Four words. Start with a capital letter.", ru: "Четыре слова. Начните с большой буквы.", uz: "To‘rtta so‘z. Katta harf bilan boshlang." },
          why: { en: "She is my sister. — she for a girl or a woman.", ru: "She is my sister. — she для девочки или женщины.", uz: "She is my sister. — she qiz bola yoki ayol uchun." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat each sentence. Say he /hiː/ and she /ʃiː/ clearly — they sound different!",
          ru: "Послушайте и повторите каждое предложение. Чётко произносите he /hiː/ и she /ʃiː/ — они звучат по-разному!",
          uz: "Har bir gapni tinglang va takrorlang. he /hiː/ va she /ʃiː/ ni aniq ayting — ular har xil eshitiladi!",
        },
        lines: [
          { voice: "m", text: "I am Aziz.", tr: { ru: "Я Азиз.", uz: "Men Azizman." } },
          { voice: "f", text: "She is my sister.", tr: { ru: "Она моя сестра.", uz: "U mening opam." } },
          { voice: "m2", text: "He is my friend.", tr: { ru: "Он мой друг.", uz: "U mening do‘stim." } },
          { voice: "f2", text: "It is my cat.", tr: { ru: "Это моя кошка.", uz: "Bu mening mushugim." } },
          { voice: "m", text: "We are a family.", tr: { ru: "Мы семья.", uz: "Biz oilamiz." } },
          { voice: "f", text: "They are my friends.", tr: { ru: "Они мои друзья.", uz: "Ular mening do‘stlarim." } },
        ],
      },
      {
        t: "write", min: 12,
        prompt: {
          en: "Write about two people you know: a man or boy and a woman or girl. Use he, she and they.",
          ru: "Напишите о двух знакомых вам людях: о мужчине (мальчике) и о женщине (девочке). Используйте he, she и they.",
          uz: "O‘zingiz biladigan ikki kishi haqida yozing: bir erkak (o‘g‘il bola) va bir ayol (qiz bola). he, she va they ni ishlating.",
        },
        tips: [
          { en: "This is + name. Then he or she.", ru: "Сначала This is + имя, потом he или she.", uz: "Avval This is + ism, keyin he yoki she." },
          { en: "Two people together → they.", ru: "Двое вместе → they.", uz: "Ikki kishi birga → they." },
        ],
        model: "This is Madina. She is my friend. This is Timur. He is my brother. They are in Tashkent.",
        modelTr: {
          ru: "Это Мадина. Она моя подруга. Это Тимур. Он мой брат. Они в Ташкенте.",
          uz: "Bu Madina. U mening dugonam. Bu Temur. U mening akam. Ular Toshkentda.",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-pronouns-q1", kind: "mc", instr: CHOOSE,
        prompt: "Sara is a girl. ___ is eight.",
        options: ["He", "She", "It"], answer: 1,
        hint: { en: "A girl.", ru: "Девочка.", uz: "Qiz bola." },
        why: { en: "A girl → she.", ru: "Девочка → she.", uz: "Qiz bola → she." },
      },
      {
        id: "prea1-pronouns-q2", kind: "mc", instr: CHOOSE,
        prompt: "My car is old. ___ is white.",
        options: ["He", "She", "It"], answer: 2,
        hint: { en: "A car is a thing.", ru: "Машина — предмет.", uz: "Mashina — narsa." },
        why: { en: "A thing → it (in Russian машина is она, but in English it).", ru: "Предмет → it (по-русски машина — «она», но по-английски it).", uz: "Narsa → it." },
      },
      {
        id: "prea1-pronouns-q3", kind: "fill",
        instr: { en: "Write the pronoun.", ru: "Напишите местоимение.", uz: "Olmoshni yozing." },
        prompt: "Aziz and Timur are brothers. ___ are tall.",
        answer: ["They"],
        tr: { ru: "Азиз и Тимур — братья. Они высокие.", uz: "Aziz va Temur — aka-uka. Ular baland bo‘yli." },
        hint: { en: "Two people, not you.", ru: "Два человека (не вы).", uz: "Ikki kishi (siz emas)." },
        why: { en: "Two other people → they.", ru: "Два других человека → they.", uz: "Ikki boshqa kishi → they." },
      },
      {
        id: "prea1-pronouns-q4", kind: "fix", instr: FIX,
        sentence: "Tom is my friend. She is from London.", at: 4, answer: ["He"],
        hint: { en: "Tom is a man.", ru: "Том — мужчина.", uz: "Tom — erkak." },
        why: { en: "Tom is a man → he: He is from London.", ru: "Том — мужчина → he: He is from London.", uz: "Tom — erkak → he: He is from London." },
      },
      {
        id: "prea1-pronouns-q5", kind: "order", instr: ORDER,
        words: ["It", "is", "my", "dog"],
        tr: { ru: "Это моя собака.", uz: "Bu mening itim." },
        hint: { en: "Start with It.", ru: "Начните с It.", uz: "It bilan boshlang." },
        why: { en: "It is my dog. — an animal is it.", ru: "It is my dog. — животное — it.", uz: "It is my dog. — hayvon — it." },
      },
    ],
  },
  {
    id: "prea1-be-am", level: "prea1", unit: "prea1-u3", title: "am, is, are",
    mins: 20, skills: ["grammar", "speaking", "listening"],
    goal: {
      en: "You will be able to say who and where people are with am, is and are, use I'm, he's, they're, and give short answers like Yes, I am.",
      ru: "Вы научитесь говорить, кто вы и где вы, с помощью am, is и are, использовать I'm, he's, they're и давать краткие ответы вроде Yes, I am.",
      uz: "Siz am, is va are yordamida kim va qayerda ekanini aytishni, I'm, he's, they're shakllarini ishlatishni va Yes, I am kabi qisqa javob berishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "The verb be: am, is, are", ru: "Глагол be: am, is, are", uz: "be fe’li: am, is, are" },
        body: {
          en: "Be has three forms in the present: am, is and are. Every English sentence needs a verb. In Russian we say “Она учитель” and in Uzbek “U o‘qituvchi” — no verb. In English you must say: She is a teacher.",
          ru: "Глагол be («быть, являться») в настоящем времени имеет три формы: am, is, are. В русском мы говорим «Она учитель», «Я дома» — без глагола. В английском так нельзя: в каждом предложении нужен глагол. Поэтому: She is a teacher. I am at home. Это ошибка №1 у русскоговорящих — следите за ней!",
          uz: "be («bo‘lmoq») fe’lining hozirgi zamonda uchta shakli bor: am, is, are. O‘zbek tilida «U o‘qituvchi», «Men uydaman» deymiz. E’tibor bering: «Men talabaMAN» dagi -man qo‘shimchasi inglizcha am ga o‘xshaydi! Ingliz tilida har bir gapda fe’l bo‘lishi shart: She is a teacher. I am at home.",
        },
        rules: [
          { en: "I + am: I am a student.", ru: "I + am: I am a student. — Я студент.", uz: "I + am: I am a student. — Men talabaman." },
          { en: "he / she / it + is: She is a teacher. It is cold.", ru: "he / she / it + is: She is a teacher. — Она учитель. It is cold. — Холодно.", uz: "he / she / it + is: She is a teacher. It is cold." },
          { en: "you / we / they + are: We are at home.", ru: "you / we / they + are: We are at home. — Мы дома.", uz: "you / we / they + are: We are at home." },
          { en: "One name → is (Aziz is…). Two names → are (Aziz and Lola are…).", ru: "Одно имя → is (Aziz is…). Два имени → are (Aziz and Lola are…).", uz: "Bitta ism → is (Aziz is…). Ikki ism → are (Aziz and Lola are…)." },
        ],
        pattern: "I + am · he / she / it + is · you / we / they + are",
      },
      {
        t: "explain",
        head: { en: "Short forms: I'm, he's, they're", ru: "Краткие формы: I'm, he's, they're", uz: "Qisqa shakllar: I'm, he's, they're" },
        body: {
          en: "In speaking we usually use short forms. The apostrophe (’) takes the place of a letter: I am → I'm, he is → he's, they are → they're. Do NOT use am, is or are with another verb: I live in Tashkent (NOT I am live).",
          ru: "В разговорной речи обычно используют краткие формы. Апостроф (’) стоит вместо пропущенной буквы: I am → I'm, he is → he's, they are → they're. Важно: am / is / are НЕ ставятся перед другим глаголом: I live in Tashkent, а не I am live in Tashkent.",
          uz: "Og‘zaki nutqda odatda qisqa shakllar ishlatiladi. Apostrof (’) tushib qolgan harf o‘rnida turadi: I am → I'm, he is → he's, they are → they're. Muhim: am / is / are boshqa fe’l oldidan qo‘yilMAYDI: I live in Tashkent, I am live in Tashkent — XATO.",
        },
        rules: [
          { en: "I'm · you're · he's · she's · it's · we're · they're", ru: "Краткие формы: I'm · you're · he's · she's · it's · we're · they're", uz: "I'm · you're · he's · she's · it's · we're · they're" },
          { en: "Say: they're /ðeə/, we're /wɪə/, you're /jɔː/.", ru: "Произношение: they're /ðeə/, we're /wɪə/, you're /jɔː/.", uz: "Talaffuz: they're /ðeə/, we're /wɪə/, you're /jɔː/." },
          { en: "Use be with a noun, an adjective, an age or a place: I'm a student. I'm happy. I'm ten. I'm at home.", ru: "be нужен с существительным, прилагательным, возрастом или местом: I'm a student. I'm happy. I'm ten. I'm at home.", uz: "be ot, sifat, yosh yoki joy bilan keladi: I'm a student. I'm happy. I'm ten. I'm at home." },
        ],
        pattern: "I am → I'm · he is → he's · they are → they're",
      },
      {
        t: "explain",
        head: { en: "A first look: Yes, I am. / No, he isn't.", ru: "Предварительно: Yes, I am. / No, he isn't.", uz: "Kirish: Yes, I am. / No, he isn't." },
        body: {
          en: "To ask, put am, is or are first: Are you a student? Is he a doctor? Short answers repeat the pronoun and the verb: Yes, I am. No, I'm not. Yes, he is. No, he isn't.",
          ru: "Чтобы задать вопрос, поставьте am / is / are в начало: Are you a student? — Ты студент? Is he a doctor? — Он врач? В кратком ответе повторяем местоимение и глагол: Yes, I am. / No, I'm not. Yes, he is. / No, he isn't (= is not). Подробнее — в следующих уроках.",
          uz: "Savol berish uchun am / is / are ni gap boshiga qo‘ying: Are you a student? — Siz talabamisiz? Is he a doctor? — U shifokormi? Qisqa javobda olmosh va fe’l takrorlanadi: Yes, I am. / No, I'm not. Yes, he is. / No, he isn't (= is not). Batafsil — keyingi darslarda.",
        },
        rules: [
          { en: "In a short Yes answer, do not use the short form: Yes, I am (NOT Yes, I'm).", ru: "В кратком ответе «да» краткую форму не используют: Yes, I am, а НЕ Yes, I'm.", uz: "«Ha» qisqa javobida qisqa shakl ishlatilmaydi: Yes, I am, Yes, I'm — XATO." },
        ],
        pattern: "Are you…? — Yes, I am. / No, I'm not.",
      },
      {
        t: "examples",
        items: [
          { en: "I am a student.", tr: { ru: "Я студент.", uz: "Men talabaman." }, hl: "am" },
          {
            en: "I'm from Tashkent.", tr: { ru: "Я из Ташкента.", uz: "Men Toshkentdanman." }, hl: "I'm",
            note: { en: "I'm = I am.", ru: "I'm = I am.", uz: "I'm = I am." },
          },
          { en: "You are my best friend.", tr: { ru: "Ты мой лучший друг.", uz: "Sen mening eng yaqin do‘stimsan." }, hl: "are" },
          {
            en: "She is a teacher.", tr: { ru: "Она учитель.", uz: "U o‘qituvchi." }, hl: "is",
            note: { en: "No “is” in Russian or Uzbek, but English needs it.", ru: "По-русски глагола нет, а в английском is обязателен.", uz: "O‘zbekchada fe’l ko‘rinmaydi, ingliz tilida esa is shart." },
          },
          { en: "He's ten.", tr: { ru: "Ему десять.", uz: "U o‘n yoshda." }, hl: "He's" },
          { en: "It is cold today.", tr: { ru: "Сегодня холодно.", uz: "Bugun sovuq." }, hl: "is" },
          { en: "We're at school.", tr: { ru: "Мы в школе.", uz: "Biz maktabdamiz." }, hl: "We're" },
          { en: "They're from London.", tr: { ru: "Они из Лондона.", uz: "Ular Londondan." }, hl: "They're" },
          {
            en: "Aziz and Madina are at home.", tr: { ru: "Азиз и Мадина дома.", uz: "Aziz va Madina uyda." }, hl: "are",
            note: { en: "Two people → are.", ru: "Два человека → are.", uz: "Ikki kishi → are." },
          },
          { en: "My mother is a doctor.", tr: { ru: "Моя мама — врач.", uz: "Onam shifokor." }, hl: "is" },
          { en: "Are you a student? — Yes, I am.", tr: { ru: "Ты студент? — Да.", uz: "Sen talabamisan? — Ha." }, hl: "Yes, I am" },
          { en: "Is he a driver? — No, he isn't.", tr: { ru: "Он водитель? — Нет.", uz: "U haydovchimi? — Yo‘q." }, hl: "No, he isn't" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "student", ipa: "/ˈstjuː.dənt/", pos: "noun", def: { en: "a person who studies at a school or university", ru: "тот, кто учится в школе, колледже или университете", uz: "maktab, kollej yoki universitetda o‘qiydigan kishi" }, tr: { ru: "студент, ученик", uz: "talaba, o‘quvchi" }, ex: "I am a student.", exTr: { ru: "Я студент.", uz: "Men talabaman." } },
          { w: "teacher", ipa: "/ˈtiː.tʃə/", pos: "noun", def: { en: "a person who teaches", ru: "человек, который учит других", uz: "boshqalarga dars beradigan kishi" }, tr: { ru: "учитель", uz: "o‘qituvchi" }, ex: "She is a teacher.", exTr: { ru: "Она учитель.", uz: "U o‘qituvchi." } },
          { w: "doctor", ipa: "/ˈdɒk.tə/", pos: "noun", def: { en: "a person who helps sick people", ru: "человек, который лечит больных", uz: "kasallarni davolaydigan kishi" }, tr: { ru: "врач", uz: "shifokor" }, ex: "My father is a doctor.", exTr: { ru: "Мой папа — врач.", uz: "Otam shifokor." } },
          { w: "driver", ipa: "/ˈdraɪ.və/", pos: "noun", def: { en: "a person who drives a car, bus or taxi", ru: "человек, который водит машину, автобус или такси", uz: "mashina, avtobus yoki taksi haydaydigan kishi" }, tr: { ru: "водитель", uz: "haydovchi" }, ex: "He's a taxi driver.", exTr: { ru: "Он таксист.", uz: "U taksi haydovchisi." } },
          { w: "happy", ipa: "/ˈhæp.i/", pos: "adjective", def: { en: "feeling good", ru: "в хорошем настроении", uz: "kayfiyati yaxshi" }, tr: { ru: "счастливый, довольный", uz: "baxtli, xursand" }, ex: "We are happy.", exTr: { ru: "Мы счастливы.", uz: "Biz xursandmiz." } },
          { w: "tired", ipa: "/taɪəd/", pos: "adjective", def: { en: "needing rest or sleep", ru: "тот, кому нужен отдых или сон", uz: "dam olish yoki uxlash kerak bo‘lgan holat" }, tr: { ru: "уставший", uz: "charchagan" }, ex: "I'm tired.", exTr: { ru: "Я устал.", uz: "Men charchadim." } },
          { w: "hungry", ipa: "/ˈhʌŋ.ɡri/", pos: "adjective", def: { en: "wanting food", ru: "тот, кто хочет есть", uz: "ovqat yegisi kelgan" }, tr: { ru: "голодный", uz: "och" }, ex: "Are you hungry?", exTr: { ru: "Ты голоден?", uz: "Qorning ochmi?" } },
          { w: "cold", ipa: "/kəʊld/", pos: "adjective", def: { en: "not warm", ru: "не тёплый, низкая температура", uz: "issiq emas, harorat past" }, tr: { ru: "холодный", uz: "sovuq" }, ex: "It's cold today.", exTr: { ru: "Сегодня холодно.", uz: "Bugun sovuq." } },
          { w: "hot", ipa: "/hɒt/", pos: "adjective", def: { en: "very warm", ru: "очень тёплый", uz: "juda issiq" }, tr: { ru: "жаркий, горячий", uz: "issiq" }, ex: "It's hot in Bukhara.", exTr: { ru: "В Бухаре жарко.", uz: "Buxoroda issiq." } },
          { w: "at home", ipa: "/ət ˈhəʊm/", pos: "phrase", def: { en: "in your house", ru: "в своём доме", uz: "o‘z uyingizda" }, tr: { ru: "дома", uz: "uyda" }, ex: "My parents are at home.", exTr: { ru: "Мои родители дома.", uz: "Ota-onam uyda." } },
          { w: "at school", ipa: "/ət ˈskuːl/", pos: "phrase", def: { en: "in the school building, at lessons", ru: "в школе, на уроках", uz: "maktabda, darsda" }, tr: { ru: "в школе", uz: "maktabda" }, ex: "The children are at school.", exTr: { ru: "Дети в школе.", uz: "Bolalar maktabda." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "Hi! I'm Olga. I'm from Moscow.", tr: { ru: "Привет! Я Ольга. Я из Москвы.", uz: "Salom! Men Olgaman. Men Moskvadanman." } },
          { who: "Aziz", voice: "m", text: "Hi, Olga! I'm Aziz. I'm from Bukhara.", tr: { ru: "Привет, Ольга! Я Азиз. Я из Бухары.", uz: "Salom, Olga! Men Azizman. Men Buxorodanman." } },
          { who: "Olga", voice: "f", text: "Are you a student?", tr: { ru: "Ты студент?", uz: "Sen talabamisan?" } },
          { who: "Aziz", voice: "m", text: "Yes, I am. And you?", tr: { ru: "Да. А ты?", uz: "Ha. Sen-chi?" } },
          { who: "Olga", voice: "f", text: "I'm a teacher. This is my friend Sara. She's a doctor.", tr: { ru: "Я учитель. Это моя подруга Сара. Она врач.", uz: "Men o‘qituvchiman. Bu mening dugonam Sara. U shifokor." } },
          { who: "Sara", voice: "f2", text: "Hello, Aziz! We're very happy here.", tr: { ru: "Привет, Азиз! Нам здесь очень нравится.", uz: "Salom, Aziz! Biz bu yerda juda xursandmiz." } },
          { who: "Aziz", voice: "m", text: "Nice to meet you, Sara!", tr: { ru: "Приятно познакомиться, Сара!", uz: "Tanishganimdan xursandman, Sara!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "She teacher.", right: "She is a teacher.",
            why: { en: "English always needs a verb. Add is. (And a before one job: a teacher.)", ru: "Ошибка №1! По-русски «Она учитель», но в английском нужен глагол is. (И перед профессией — a: a teacher.)", uz: "1-raqamli xato! O‘zbekcha «U o‘qituvchi», lekin ingliz tilida is fe’li shart. (Kasb oldidan a: a teacher.)" },
          },
          {
            wrong: "I is happy.", right: "I am happy.",
            why: { en: "I goes only with am.", ru: "С I всегда только am.", uz: "I bilan faqat am ishlatiladi." },
          },
          {
            wrong: "They is at home.", right: "They are at home.",
            why: { en: "they, we and you go with are.", ru: "С they, we и you — are.", uz: "they, we va you bilan are ishlatiladi." },
          },
          {
            wrong: "My parents is at work.", right: "My parents are at work.",
            why: { en: "parents = two people → are.", ru: "parents — это два человека → are.", uz: "parents — ikki kishi → are." },
          },
          {
            wrong: "I am live in Tashkent.", right: "I live in Tashkent.",
            why: { en: "Do not put am before another verb. live is already the verb.", ru: "Не ставьте am перед другим глаголом: live — уже глагол.", uz: "am ni boshqa fe’l oldidan qo‘ymang: live — o‘zi fe’l." },
          },
          {
            wrong: "Are you a student? — Yes, I'm.", right: "Are you a student? — Yes, I am.",
            why: { en: "Short forms are not used at the end of a short Yes answer.", ru: "В конце краткого ответа «да» краткая форма не используется: Yes, I am.", uz: "«Ha» qisqa javobi oxirida qisqa shakl ishlatilmaydi: Yes, I am." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-be-am-e1", kind: "match",
          instr: { en: "Match the short form with the full form.", ru: "Соедините краткую форму с полной.", uz: "Qisqa shaklni to‘liq shakl bilan moslang." },
          pairs: [
            { en: "I'm", m: { en: "I am", ru: "I am (я …)", uz: "I am (men …man)" } },
            { en: "he's", m: { en: "he is", ru: "he is (он …)", uz: "he is (u …)" } },
            { en: "she's", m: { en: "she is", ru: "she is (она …)", uz: "she is (u …)" } },
            { en: "we're", m: { en: "we are", ru: "we are (мы …)", uz: "we are (biz …miz)" } },
            { en: "they're", m: { en: "they are", ru: "they are (они …)", uz: "they are (ular …)" } },
            { en: "you're", m: { en: "you are", ru: "you are (ты/вы …)", uz: "you are (sen/siz …)" } },
          ],
          hint: { en: "The apostrophe replaces one or two letters.", ru: "Апостроф заменяет одну-две буквы.", uz: "Apostrof bir-ikki harf o‘rnida turadi." },
          why: { en: "I'm = I am · he's = he is · she's = she is · we're = we are · they're = they are · you're = you are.", ru: "I'm = I am · he's = he is · she's = she is · we're = we are · they're = they are · you're = you are.", uz: "I'm = I am · he's = he is · she's = she is · we're = we are · they're = they are · you're = you are." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-be-am-e2", kind: "mc", instr: CHOOSE,
          prompt: "I ___ a student.",
          options: ["am", "is", "are"], answer: 0,
          hint: { en: "I + ?", ru: "I + ?", uz: "I + ?" },
          why: { en: "I always goes with am: I am a student.", ru: "С I всегда am: I am a student.", uz: "I bilan doim am: I am a student." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-be-am-e3", kind: "mc", instr: CHOOSE,
          prompt: "Madina ___ my sister.",
          options: ["am", "is", "are"], answer: 1,
          wrong: { 2: { en: "Madina is one person (she) → is.", ru: "Мадина — один человек (she) → is.", uz: "Madina — bitta kishi (she) → is." } },
          hint: { en: "Madina = she.", ru: "Madina = she.", uz: "Madina = she." },
          why: { en: "One person = he or she → is: Madina is my sister.", ru: "Один человек = he/she → is: Madina is my sister.", uz: "Bitta kishi = he/she → is: Madina is my sister." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-be-am-e4", kind: "mc", instr: CHOOSE,
          prompt: "Tom and Anna ___ friends.",
          options: ["am", "is", "are"], answer: 2,
          wrong: { 1: { en: "Two people = they → are, not is.", ru: "Два человека = they → are, а не is.", uz: "Ikki kishi = they → are, is emas." } },
          hint: { en: "Tom and Anna = they.", ru: "Tom and Anna = they.", uz: "Tom and Anna = they." },
          why: { en: "Two people = they → are: Tom and Anna are friends.", ru: "Два человека = they → are: Tom and Anna are friends.", uz: "Ikki kishi = they → are: Tom and Anna are friends." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-be-am-e5", kind: "fill",
          instr: { en: "Write am, is or are.", ru: "Напишите am, is или are.", uz: "am, is yoki are ni yozing." },
          prompt: "We ___ in Samarkand.",
          answer: ["are"],
          tr: { ru: "Мы в Самарканде.", uz: "Biz Samarqanddamiz." },
          hint: { en: "we + ?", ru: "we + ?", uz: "we + ?" },
          why: { en: "we → are: We are in Samarkand.", ru: "we → are: We are in Samarkand.", uz: "we → are: We are in Samarkand." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-be-am-e6", kind: "fill",
          instr: { en: "Write am, is or are.", ru: "Напишите am, is или are.", uz: "am, is yoki are ni yozing." },
          prompt: "It ___ hot today.",
          answer: ["is"],
          tr: { ru: "Сегодня жарко.", uz: "Bugun issiq." },
          hint: { en: "it + ?", ru: "it + ?", uz: "it + ?" },
          why: { en: "it → is: It is hot today. In Russian just «Жарко» — but English needs It is.", ru: "it → is: It is hot today. По-русски просто «Жарко», а в английском нужно It is.", uz: "it → is: It is hot today. O‘zbekcha shunchaki «Issiq», ingliz tilida esa It is kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-be-am-e7", kind: "mc", instr: { en: "Choose the correct sentence.", ru: "Выберите правильное предложение.", uz: "To‘g‘ri gapni tanlang." },
          prompt: "Which sentence is correct?",
          options: ["She a doctor.", "She is a doctor.", "She are a doctor."], answer: 1,
          wrong: {
            0: { en: "There is no verb. Add is.", ru: "Нет глагола. Нужно is.", uz: "Fe’l yo‘q. is kerak." },
            2: { en: "she goes with is, not are.", ru: "С she — is, а не are.", uz: "she bilan is ishlatiladi, are emas." },
          },
          hint: { en: "she + is.", ru: "she + is.", uz: "she + is." },
          why: { en: "She is a doctor. English needs the verb is.", ru: "She is a doctor. В английском обязателен глагол is.", uz: "She is a doctor. Ingliz tilida is fe’li shart." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-be-am-e8", kind: "fix", instr: FIX,
          sentence: "My brother are a doctor.", at: 2, answer: ["is"],
          hint: { en: "My brother = he.", ru: "My brother = he.", uz: "My brother = he." },
          why: { en: "One person → is: My brother is a doctor.", ru: "Один человек → is: My brother is a doctor.", uz: "Bitta kishi → is: My brother is a doctor." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-be-am-e9", kind: "fix", instr: FIX,
          sentence: "I is at home.", at: 1, answer: ["am"],
          hint: { en: "I + ?", ru: "I + ?", uz: "I + ?" },
          why: { en: "I → am: I am at home.", ru: "I → am: I am at home.", uz: "I → am: I am at home." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-be-am-e10", kind: "fill",
          instr: { en: "Write the short form.", ru: "Напишите краткую форму.", uz: "Qisqa shaklni yozing." },
          prompt: "I am tired. → ___ tired.",
          answer: ["I'm"],
          tr: { ru: "Я устал.", uz: "Men charchadim." },
          hint: { en: "I + ' + m", ru: "I + ' + m", uz: "I + ' + m" },
          why: { en: "I am → I'm. The apostrophe replaces the letter a.", ru: "I am → I'm. Апостроф заменяет букву a.", uz: "I am → I'm. Apostrof a harfi o‘rnida turadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-be-am-e11", kind: "fill",
          instr: { en: "Write the short form.", ru: "Напишите краткую форму.", uz: "Qisqa shaklni yozing." },
          prompt: "They are at school. → ___ at school.",
          answer: ["They're"],
          tr: { ru: "Они в школе.", uz: "Ular maktabda." },
          hint: { en: "they + ' + re", ru: "they + ' + re", uz: "they + ' + re" },
          why: { en: "they are → they're /ðeə/.", ru: "they are → they're /ðeə/.", uz: "they are → they're /ðeə/." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-be-am-e12", kind: "order", instr: ORDER,
          words: ["She", "is", "a", "teacher"], extra: ["are"],
          tr: { ru: "Она учитель.", uz: "U o‘qituvchi." },
          hint: { en: "She + is + a + job. One word is extra.", ru: "She + is + a + профессия. Одно слово лишнее.", uz: "She + is + a + kasb. Bitta so‘z ortiqcha." },
          why: { en: "She is a teacher. — she goes with is.", ru: "She is a teacher. — с she используется is.", uz: "She is a teacher. — she bilan is ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-be-am-e13", kind: "order", instr: ORDER,
          words: ["They", "are", "from", "London"], extra: ["is"],
          tr: { ru: "Они из Лондона.", uz: "Ular Londondan." },
          hint: { en: "They + are + from + city. One word is extra.", ru: "They + are + from + город. Одно слово лишнее.", uz: "They + are + from + shahar. Bitta so‘z ortiqcha." },
          why: { en: "They are from London. — they goes with are.", ru: "They are from London. — с they используется are.", uz: "They are from London. — they bilan are ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-be-am-e14", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["He's ten.", "We is friends.", "I'm happy.", "You is late."], answer: [0, 2],
          hint: { en: "we and you go with are.", ru: "С we и you — are.", uz: "we va you bilan are ishlatiladi." },
          why: { en: "He's ten and I'm happy are correct. We are friends. You are late.", ru: "Правильно He's ten и I'm happy. Нужно: We are friends. You are late.", uz: "He's ten va I'm happy — to‘g‘ri. To‘g‘risi: We are friends. You are late." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-be-am-e15", kind: "mc", instr: CHOOSE,
          prompt: "Are you a student? — Yes, ___.",
          options: ["I am", "I'm", "I is"], answer: 0,
          wrong: {
            1: { en: "No short form at the end of a Yes answer.", ru: "В конце ответа «да» краткая форма не используется.", uz: "«Ha» javobi oxirida qisqa shakl ishlatilmaydi." },
            2: { en: "I goes with am.", ru: "С I — am.", uz: "I bilan am ishlatiladi." },
          },
          hint: { en: "Short answer: Yes + pronoun + verb.", ru: "Краткий ответ: Yes + местоимение + глагол.", uz: "Qisqa javob: Yes + olmosh + fe’l." },
          why: { en: "Yes, I am. — the full form at the end.", ru: "Yes, I am. — в конце полная форма.", uz: "Yes, I am. — oxirida to‘liq shakl." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-be-am-e16", kind: "listen", instr: LISTEN,
          say: "Hi, I'm Dilnoza. I'm a doctor. I'm from Samarkand.",
          prompt: "Dilnoza is a…",
          options: ["teacher", "doctor", "student"], answer: 1,
          hint: { en: "Listen for her job.", ru: "Слушайте, кем она работает.", uz: "Uning kasbini tinglang." },
          why: { en: "“I'm a doctor.” — Dilnoza is a doctor.", ru: "«I'm a doctor» — Дильноза врач.", uz: "«I'm a doctor» — Dilnoza shifokor." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-be-am-e17", kind: "listen", instr: LISTEN,
          say: "Is Timur at home? — No, he isn't. He's at school.",
          prompt: "Timur is…",
          options: ["at home", "at school", "in London"], answer: 1,
          hint: { en: "Listen after “No, he isn't”.", ru: "Слушайте, что идёт после «No, he isn't».", uz: "«No, he isn't» dan keyingi gapni tinglang." },
          why: { en: "He isn't at home. He's at school.", ru: "Он не дома. Он в школе.", uz: "U uyda emas. U maktabda." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-be-am-e18", kind: "dict", instr: DICT,
          say: "We're in the park.",
          answer: ["We're in the park.", "We are in the park."],
          hint: { en: "Four words with the short form.", ru: "Четыре слова, с краткой формой.", uz: "Qisqa shakl bilan to‘rtta so‘z." },
          why: { en: "We're in the park. (We're = We are.)", ru: "We're in the park. (We're = We are.)", uz: "We're in the park. (We're = We are.)" },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Use the short forms — they sound natural.",
          ru: "Послушайте и повторите. Используйте краткие формы — так звучит естественно.",
          uz: "Tinglang va takrorlang. Qisqa shakllarni ishlating — shunda tabiiy eshitiladi.",
        },
        lines: [
          { voice: "m", text: "I'm a student.", tr: { ru: "Я студент.", uz: "Men talabaman." } },
          { voice: "f", text: "You're my friend.", tr: { ru: "Ты мой друг.", uz: "Sen mening do‘stimsan." } },
          { voice: "m2", text: "He's from Bukhara.", tr: { ru: "Он из Бухары.", uz: "U Buxorodan." } },
          { voice: "f2", text: "She's a teacher.", tr: { ru: "Она учитель.", uz: "U o‘qituvchi." } },
          { voice: "m", text: "We're happy.", tr: { ru: "Мы счастливы.", uz: "Biz xursandmiz." } },
          { voice: "f", text: "They're at home.", tr: { ru: "Они дома.", uz: "Ular uyda." } },
        ],
      },
      {
        t: "write", min: 15,
        prompt: {
          en: "Write about you and two people you know. Use am, is and are: name, job, city, how you feel.",
          ru: "Напишите о себе и о двух знакомых. Используйте am, is и are: имя, профессия, город, настроение.",
          uz: "O‘zingiz va ikki tanishingiz haqida yozing. am, is va are ni ishlating: ism, kasb, shahar, kayfiyat.",
        },
        tips: [
          { en: "Every sentence needs am, is or are.", ru: "В каждом предложении нужен am, is или are.", uz: "Har bir gapda am, is yoki are bo‘lishi kerak." },
          { en: "Two people together → are.", ru: "Два человека вместе → are.", uz: "Ikki kishi birga → are." },
        ],
        model: "I'm Aziz. I am a student. I am from Bukhara. My sister is a doctor. She is very nice. My friends are in Tashkent. They are students too.",
        modelTr: {
          ru: "Я Азиз. Я студент. Я из Бухары. Моя сестра — врач. Она очень хорошая. Мои друзья в Ташкенте. Они тоже студенты.",
          uz: "Men Azizman. Men talabaman. Men Buxorodanman. Opam shifokor. U juda yoqimli. Do‘stlarim Toshkentda. Ular ham talaba.",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-be-am-q1", kind: "mc", instr: CHOOSE,
        prompt: "My parents ___ at home.",
        options: ["am", "is", "are"], answer: 2,
        hint: { en: "parents = they.", ru: "parents = they.", uz: "parents = they." },
        why: { en: "parents = two people → are.", ru: "parents — два человека → are.", uz: "parents — ikki kishi → are." },
      },
      {
        id: "prea1-be-am-q2", kind: "fill",
        instr: { en: "Write am, is or are.", ru: "Напишите am, is или are.", uz: "am, is yoki are ni yozing." },
        prompt: "I ___ twelve.",
        answer: ["am"],
        tr: { ru: "Мне двенадцать.", uz: "Men o‘n ikki yoshdaman." },
        hint: { en: "I + ?", ru: "I + ?", uz: "I + ?" },
        why: { en: "I am twelve. (Not “I have twelve years”.)", ru: "I am twelve. (Не «I have twelve years».)", uz: "I am twelve. («I have twelve years» emas.)" },
      },
      {
        id: "prea1-be-am-q3", kind: "fix", instr: FIX,
        sentence: "Anna are my friend.", at: 1, answer: ["is"],
        hint: { en: "Anna = she.", ru: "Anna = she.", uz: "Anna = she." },
        why: { en: "One person → is: Anna is my friend.", ru: "Один человек → is: Anna is my friend.", uz: "Bitta kishi → is: Anna is my friend." },
      },
      {
        id: "prea1-be-am-q4", kind: "mc", instr: { en: "Choose the correct sentence.", ru: "Выберите правильное предложение.", uz: "To‘g‘ri gapni tanlang." },
        prompt: "Which sentence is correct?",
        options: ["He doctor.", "He is a doctor.", "He am a doctor."], answer: 1,
        hint: { en: "he + is.", ru: "he + is.", uz: "he + is." },
        why: { en: "He is a doctor. English needs the verb.", ru: "He is a doctor. В английском нужен глагол.", uz: "He is a doctor. Ingliz tilida fe’l kerak." },
      },
      {
        id: "prea1-be-am-q5", kind: "fill",
        instr: { en: "Write the short form.", ru: "Напишите краткую форму.", uz: "Qisqa shaklni yozing." },
        prompt: "She is from Moscow. → ___ from Moscow.",
        answer: ["She's"],
        tr: { ru: "Она из Москвы.", uz: "U Moskvadan." },
        hint: { en: "she + ' + s", ru: "she + ' + s", uz: "she + ' + s" },
        why: { en: "she is → she's.", ru: "she is → she's.", uz: "she is → she's." },
      },
    ],
  },
  {
    id: "prea1-family", level: "prea1", unit: "prea1-u3", title: "My family",
    mins: 15, skills: ["vocabulary", "reading", "speaking"],
    goal: {
      en: "You will be able to name the people in your family and say who they are: This is my mother. She is a teacher.",
      ru: "Вы научитесь называть членов своей семьи и рассказывать о них: This is my mother. She is a teacher.",
      uz: "Siz oila a’zolaringizni nomlashni va ular haqida aytib berishni o‘rganasiz: This is my mother. She is a teacher.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Family words come in pairs", ru: "Слова о семье идут парами", uz: "Oila so‘zlari juft-juft bo‘ladi" },
        body: {
          en: "Most family words are pairs: a word for a man or boy and a word for a woman or girl. Learn them together: mother — father, sister — brother, daughter — son, grandmother — grandfather, aunt — uncle. Some words are for both: parents (mother + father), cousin, baby.",
          ru: "Большинство слов о семье — это пары: одно слово для мужчины или мальчика, другое — для женщины или девочки. Учите их вместе: mother — father (мать — отец), sister — brother (сестра — брат), daughter — son (дочь — сын), grandmother — grandfather (бабушка — дедушка), aunt — uncle (тётя — дядя). Некоторые слова подходят для обоих: parents (родители), cousin (двоюродный брат или сестра), baby (младенец).",
          uz: "Oila so‘zlarining ko‘pchiligi juftlik hosil qiladi: biri erkak yoki o‘g‘il bola uchun, ikkinchisi ayol yoki qiz bola uchun. Ularni birga yodlang: mother — father (ona — ota), sister — brother (opa/singil — aka/uka), daughter — son (qiz — o‘g‘il), grandmother — grandfather (buvi — bobo), aunt — uncle (xola/amma — amaki/tog‘a). Ba’zi so‘zlar ikkalasi uchun ham: parents (ota-ona), cousin (amakivachcha, xolavachcha va h.k.), baby (chaqaloq).",
        },
        rules: [
          { en: "mother — father · sister — brother · daughter — son", ru: "mother (мать) — father (отец) · sister (сестра) — brother (брат) · daughter (дочь) — son (сын)", uz: "mother (ona) — father (ota) · sister (opa, singil) — brother (aka, uka) · daughter (qiz) — son (o‘g‘il)" },
          { en: "grandmother — grandfather · aunt — uncle", ru: "grandmother (бабушка) — grandfather (дедушка) · aunt (тётя) — uncle (дядя)", uz: "grandmother (buvi) — grandfather (bobo) · aunt (xola, amma) — uncle (amaki, tog‘a)" },
          { en: "parents = mother + father. One word for both: cousin, baby.", ru: "parents = мама + папа (родители). Одно слово для обоих полов: cousin, baby.", uz: "parents = ona + ota. Ikkala jins uchun bitta so‘z: cousin, baby." },
          { en: "Friendly words: mum, dad, grandma, grandpa.", ru: "Домашние, ласковые слова: mum (мама), dad (папа), grandma (бабуля), grandpa (дедуля).", uz: "Samimiy so‘zlar: mum (oyi), dad (dadajon), grandma (buvijon), grandpa (bobojon)." },
        ],
        pattern: "This is my + family word. · He / She is + …",
      },
      {
        t: "explain",
        head: { en: "One English word, many Uzbek and Russian words", ru: "Одно английское слово — несколько русских", uz: "Bitta inglizcha so‘z — bir nechta o‘zbekcha so‘z" },
        body: {
          en: "English family words are simpler. Brother is older and younger: aka and uka. Sister is opa and singil. Uncle is amaki and tog‘a, aunt is amma and xola. Cousin is a boy or a girl. To show age, say older brother or younger sister.",
          ru: "Английские слова о семье проще. Cousin — это и двоюродный брат, и двоюродная сестра: не говорите cousin-brother. Uncle — любой дядя, aunt — любая тётя. Чтобы сказать «старший» или «младший», добавьте older или younger: my older brother — мой старший брат, my younger sister — моя младшая сестра. Осторожно: parents — это родители (мама и папа), а не все родственники.",
          uz: "Ingliz tilida oila so‘zlari soddaroq. brother — ham aka, ham uka. sister — ham opa, ham singil. uncle — ham amaki, ham tog‘a. aunt — ham amma, ham xola. cousin — amakivachcha, tog‘avachcha, xolavachcha, ammavachcha — hammasi bitta so‘z! Yoshini ko‘rsatish uchun older (katta) yoki younger (kichik) qo‘shing: my older brother — akam, my younger sister — singlim. «small brother» demang.",
        },
        rules: [
          { en: "aka = older brother · uka = younger brother", ru: "старший брат = older brother · младший брат = younger brother", uz: "aka = older brother · uka = younger brother" },
          { en: "opa = older sister · singil = younger sister", ru: "старшая сестра = older sister · младшая сестра = younger sister", uz: "opa = older sister · singil = younger sister" },
          { en: "More than one: add -s. I have two brothers. My parents are…", ru: "Больше одного — добавьте -s: I have two brothers (у меня два брата). My parents are…", uz: "Bittadan ko‘p bo‘lsa -s qo‘shing: I have two brothers (ikkita akam/ukam bor). My parents are…" },
          { en: "I have a sister. = У меня есть сестра. = Mening opam (singlim) bor.", ru: "I have a sister. = У меня есть сестра.", uz: "I have a sister. = Mening opam (singlim) bor." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "This is my mother. She is a teacher.", tr: { ru: "Это моя мама. Она учитель.", uz: "Bu mening onam. U o‘qituvchi." }, hl: "mother" },
          { en: "My father is a driver.", tr: { ru: "Мой папа — водитель.", uz: "Otam haydovchi." }, hl: "father" },
          {
            en: "I have a brother and a sister.", tr: { ru: "У меня есть брат и сестра.", uz: "Mening akam (ukam) va opam (singlim) bor." }, hl: "a brother and a sister",
            note: { en: "I have… = I have got a family member.", ru: "I have… = «У меня есть…».", uz: "I have… = «Mening … bor»." },
          },
          { en: "My older brother is fifteen.", tr: { ru: "Моему старшему брату пятнадцать.", uz: "Akam o‘n besh yoshda." }, hl: "older brother" },
          { en: "My grandmother is very kind.", tr: { ru: "Моя бабушка очень добрая.", uz: "Buvim juda mehribon." }, hl: "grandmother" },
          { en: "My grandfather is from Bukhara.", tr: { ru: "Мой дедушка из Бухары.", uz: "Bobom Buxorodan." }, hl: "grandfather" },
          {
            en: "My parents are at work.", tr: { ru: "Мои родители на работе.", uz: "Ota-onam ishda." }, hl: "parents",
            note: { en: "parents = mother and father.", ru: "parents — это только мама и папа.", uz: "parents — faqat ona va ota." },
          },
          { en: "This is my son, Timur. And this is my daughter, Lola.", tr: { ru: "Это мой сын, Тимур. А это моя дочь, Лола.", uz: "Bu mening o‘g‘lim, Temur. Bu esa qizim, Lola." }, hl: "daughter" },
          { en: "The baby is one.", tr: { ru: "Малышу один год.", uz: "Chaqaloq bir yoshda." }, hl: "baby" },
          { en: "My uncle is a doctor.", tr: { ru: "Мой дядя — врач.", uz: "Amakim (tog‘am) shifokor." }, hl: "uncle" },
          { en: "My aunt is from Samarkand.", tr: { ru: "Моя тётя из Самарканда.", uz: "Xolam (ammam) Samarqanddan." }, hl: "aunt" },
          {
            en: "Anna is my cousin.", tr: { ru: "Анна — моя двоюродная сестра.", uz: "Anna — mening xolavachcham." }, hl: "cousin",
            note: { en: "cousin is a boy or a girl.", ru: "cousin — и двоюродный брат, и двоюродная сестра.", uz: "cousin — o‘g‘il ham, qiz ham bo‘lishi mumkin." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "family", ipa: "/ˈfæm.əl.i/", pos: "noun", def: { en: "parents, children and other relatives", ru: "родители, дети и другие родственники", uz: "ota-ona, bolalar va boshqa qarindoshlar" }, tr: { ru: "семья", uz: "oila" }, ex: "This is my family.", exTr: { ru: "Это моя семья.", uz: "Bu mening oilam." } },
          { w: "mother", ipa: "/ˈmʌð.ə/", pos: "noun", def: { en: "a woman with a child; friendly word: mum", ru: "женщина, у которой есть ребёнок; ласково — mum", uz: "farzandi bor ayol; samimiy so‘z — mum" }, tr: { ru: "мать, мама", uz: "ona" }, ex: "My mother is a nurse.", exTr: { ru: "Моя мама — медсестра.", uz: "Onam hamshira." } },
          { w: "father", ipa: "/ˈfɑː.ðə/", pos: "noun", def: { en: "a man with a child; friendly word: dad", ru: "мужчина, у которого есть ребёнок; ласково — dad", uz: "farzandi bor erkak; samimiy so‘z — dad" }, tr: { ru: "отец, папа", uz: "ota" }, ex: "My father is tall.", exTr: { ru: "Мой папа высокий.", uz: "Otam baland bo‘yli." } },
          { w: "brother", ipa: "/ˈbrʌð.ə/", pos: "noun", def: { en: "a boy or man with the same parents as you", ru: "мальчик или мужчина с теми же родителями, что и у вас", uz: "siz bilan ota-onasi bir o‘g‘il yoki erkak: aka yoki uka" }, tr: { ru: "брат", uz: "aka, uka" }, ex: "My brother is at school.", exTr: { ru: "Мой брат в школе.", uz: "Ukam maktabda." } },
          { w: "sister", ipa: "/ˈsɪs.tə/", pos: "noun", def: { en: "a girl or woman with the same parents as you", ru: "девочка или женщина с теми же родителями, что и у вас", uz: "siz bilan ota-onasi bir qiz yoki ayol: opa yoki singil" }, tr: { ru: "сестра", uz: "opa, singil" }, ex: "I have two sisters.", exTr: { ru: "У меня две сестры.", uz: "Mening ikkita opam bor." } },
          { w: "grandmother", ipa: "/ˈɡræn.mʌð.ə/", pos: "noun", def: { en: "the mother of your mother or father; friendly word: grandma", ru: "мама вашей мамы или папы; ласково — grandma", uz: "onangiz yoki otangizning onasi; samimiy so‘z — grandma" }, tr: { ru: "бабушка", uz: "buvi" }, ex: "My grandmother is at home.", exTr: { ru: "Моя бабушка дома.", uz: "Buvim uyda." } },
          { w: "grandfather", ipa: "/ˈɡræn.fɑː.ðə/", pos: "noun", def: { en: "the father of your mother or father; friendly word: grandpa", ru: "папа вашей мамы или папы; ласково — grandpa", uz: "onangiz yoki otangizning otasi; samimiy so‘z — grandpa" }, tr: { ru: "дедушка", uz: "bobo" }, ex: "My grandfather is a driver.", exTr: { ru: "Мой дедушка — водитель.", uz: "Bobom haydovchi." } },
          { w: "son", ipa: "/sʌn/", pos: "noun", def: { en: "a boy child of a mother and father", ru: "ребёнок мужского пола по отношению к родителям", uz: "ota-onaning o‘g‘il farzandi" }, tr: { ru: "сын", uz: "o‘g‘il" }, ex: "Timur is my son.", exTr: { ru: "Тимур — мой сын.", uz: "Temur — mening o‘g‘lim." } },
          { w: "daughter", ipa: "/ˈdɔː.tə/", pos: "noun", def: { en: "a girl child of a mother and father", ru: "ребёнок женского пола по отношению к родителям; gh не читается", uz: "ota-onaning qiz farzandi; gh o‘qilmaydi" }, tr: { ru: "дочь", uz: "qiz (farzand)" }, ex: "Lola is my daughter.", exTr: { ru: "Лола — моя дочь.", uz: "Lola — mening qizim." } },
          { w: "parents", ipa: "/ˈpeə.rənts/", pos: "noun", def: { en: "your mother and father", ru: "мама и папа вместе", uz: "ona va ota birgalikda" }, tr: { ru: "родители", uz: "ota-ona" }, ex: "My parents are from Tashkent.", exTr: { ru: "Мои родители из Ташкента.", uz: "Ota-onam Toshkentdan." } },
          { w: "baby", ipa: "/ˈbeɪ.bi/", pos: "noun", def: { en: "a very young child", ru: "совсем маленький ребёнок", uz: "juda kichkina bola" }, tr: { ru: "младенец, малыш", uz: "chaqaloq" }, ex: "The baby is happy.", exTr: { ru: "Малыш доволен.", uz: "Chaqaloq xursand." } },
          { w: "uncle", ipa: "/ˈʌŋ.kəl/", pos: "noun", def: { en: "the brother of your mother or father", ru: "брат вашей мамы или папы", uz: "otangiz yoki onangizning akasi/ukasi: amaki, tog‘a" }, tr: { ru: "дядя", uz: "amaki, tog‘a" }, ex: "My uncle is in Moscow.", exTr: { ru: "Мой дядя в Москве.", uz: "Tog‘am Moskvada." } },
          { w: "aunt", ipa: "/ɑːnt/", pos: "noun", def: { en: "the sister of your mother or father", ru: "сестра вашей мамы или папы", uz: "otangiz yoki onangizning opasi/singlisi: amma, xola" }, tr: { ru: "тётя", uz: "amma, xola" }, ex: "My aunt is a teacher.", exTr: { ru: "Моя тётя — учитель.", uz: "Xolam o‘qituvchi." } },
          { w: "cousin", ipa: "/ˈkʌz.ən/", pos: "noun", def: { en: "the child of your aunt or uncle", ru: "ребёнок вашего дяди или тёти: двоюродный брат или сестра", uz: "amakingiz, tog‘angiz, xolangiz yoki ammangizning farzandi" }, tr: { ru: "двоюродный брат, двоюродная сестра", uz: "amakivachcha, xolavachcha" }, ex: "My cousin is ten.", exTr: { ru: "Моему двоюродному брату десять.", uz: "Amakivachcham o‘n yoshda." } },
        ],
      },
      {
        t: "reading",
        title: "Madina's family",
        text: "Hello! My name is Madina. I am twelve and I am from Tashkent. This is my family. My father is Rustam. He is a doctor. My mother is Nodira. She is a teacher. I have a brother and a sister. My older brother is Aziz. He is fifteen. My younger sister is Lola. She is five. My grandmother and grandfather are at home with us. They are very kind. My aunt is in Moscow. My cousin Timur is in Moscow, too. He is ten. We are a big, happy family!",
        tr: {
          ru: "Привет! Меня зовут Мадина. Мне двенадцать лет, я из Ташкента. Это моя семья. Мой папа — Рустам. Он врач. Моя мама — Нодира. Она учитель. У меня есть брат и сестра. Мой старший брат — Азиз. Ему пятнадцать. Моя младшая сестра — Лола. Ей пять. Бабушка и дедушка живут с нами. Они очень добрые. Моя тётя в Москве. Мой двоюродный брат Тимур тоже в Москве. Ему десять. Мы большая счастливая семья!",
          uz: "Salom! Mening ismim Madina. Men o‘n ikki yoshdaman, Toshkentdanman. Bu mening oilam. Otam — Rustam. U shifokor. Onam — Nodira. U o‘qituvchi. Mening akam va singlim bor. Akam — Aziz. U o‘n besh yoshda. Singlim — Lola. U besh yoshda. Buvim va bobom biz bilan uyda. Ular juda mehribon. Xolam Moskvada. Xolavachcham Temur ham Moskvada. U o‘n yoshda. Biz katta va baxtli oilamiz!",
        },
        note: {
          en: "Look: each new person starts with My… and then He is / She is / They are.",
          ru: "Обратите внимание: о каждом человеке сначала My…, а потом He is / She is / They are.",
          uz: "E’tibor bering: har bir kishi haqida avval My…, keyin He is / She is / They are keladi.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "He is my small brother.", right: "He is my younger brother.",
            why: { en: "For age in a family, say older and younger, not big and small.", ru: "О возрасте в семье говорят older (старший) и younger (младший), а не big и small.", uz: "Oiladagi yosh haqida older (katta) va younger (kichik) deyiladi, big va small emas. «Ukam» = my younger brother." },
          },
          {
            wrong: "Timur is my cousin-brother.", right: "Timur is my cousin.",
            why: { en: "cousin is one word for a boy or a girl.", ru: "«Двоюродный брат» — это просто cousin, без brother.", uz: "cousin — o‘g‘il uchun ham, qiz uchun ham bitta so‘z, brother qo‘shilmaydi." },
          },
          {
            wrong: "I have two sister.", right: "I have two sisters.",
            why: { en: "More than one → add -s.", ru: "Больше одного → добавьте -s: two sisters.", uz: "Bittadan ko‘p → -s qo‘shiladi: two sisters. O‘zbekchada «ikkita opa» deymiz, ingliz tilida esa -s shart." },
          },
          {
            wrong: "My parents is at home.", right: "My parents are at home.",
            why: { en: "parents = two people → are.", ru: "parents — два человека → are.", uz: "parents — ikki kishi → are." },
          },
          {
            wrong: "My mother is a teacher. He is kind.", right: "My mother is a teacher. She is kind.",
            why: { en: "Mother is a woman → she.", ru: "Мама — женщина → she.", uz: "Ona — ayol → she. O‘zbekcha «u» bilan adashtirmang." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-family-e1", kind: "match",
          instr: { en: "Match the word with its meaning.", ru: "Соедините слово с его значением.", uz: "So‘zni ma’nosi bilan moslang." },
          pairs: [
            { en: "father", m: { en: "a man with a child", ru: "отец", uz: "ota" } },
            { en: "sister", m: { en: "a girl with the same parents", ru: "сестра", uz: "opa, singil" } },
            { en: "grandmother", m: { en: "your mother's mother", ru: "бабушка", uz: "buvi" } },
            { en: "son", m: { en: "a boy child", ru: "сын", uz: "o‘g‘il" } },
            { en: "aunt", m: { en: "your father's sister", ru: "тётя", uz: "amma, xola" } },
            { en: "cousin", m: { en: "your aunt's child", ru: "двоюродный брат / сестра", uz: "xolavachcha, amakivachcha" } },
          ],
          hint: { en: "Look at the vocabulary list.", ru: "Посмотрите список слов.", uz: "So‘zlar ro‘yxatiga qarang." },
          why: { en: "father — отец/ota · sister — сестра/opa · grandmother — бабушка/buvi · son — сын/o‘g‘il · aunt — тётя/xola · cousin — двоюродный брат/xolavachcha.", ru: "father — отец · sister — сестра · grandmother — бабушка · son — сын · aunt — тётя · cousin — двоюродный брат или сестра.", uz: "father — ota · sister — opa, singil · grandmother — buvi · son — o‘g‘il · aunt — amma, xola · cousin — xolavachcha, amakivachcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-family-e2", kind: "mc", instr: CHOOSE,
          prompt: "My mother and my father are my…",
          options: ["parents", "cousins", "uncles"], answer: 0,
          wrong: { 1: { en: "cousins are the children of your aunt or uncle.", ru: "cousins — дети тёти или дяди.", uz: "cousins — xola yoki amakining bolalari." } },
          hint: { en: "mother + father = ?", ru: "мама + папа = ?", uz: "ona + ota = ?" },
          why: { en: "mother + father = parents.", ru: "мама + папа = parents (родители).", uz: "ona + ota = parents (ota-ona)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-family-e3", kind: "fill",
          instr: { en: "Complete the pair.", ru: "Допишите пару.", uz: "Juftlikni to‘ldiring." },
          prompt: "father — mother, brother — sister, son — ___",
          answer: ["daughter"],
          tr: { ru: "отец — мать, брат — сестра, сын — …", uz: "ota — ona, aka — opa, o‘g‘il — …" },
          hint: { en: "A girl child. It has a silent gh.", ru: "Девочка-ребёнок. В слове есть непроизносимое gh.", uz: "Qiz farzand. So‘zda o‘qilmaydigan gh bor." },
          why: { en: "son — daughter /ˈdɔː.tə/.", ru: "son (сын) — daughter /ˈdɔː.tə/ (дочь).", uz: "son (o‘g‘il) — daughter /ˈdɔː.tə/ (qiz)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-family-e4", kind: "fill",
          instr: { en: "Complete the pair.", ru: "Допишите пару.", uz: "Juftlikni to‘ldiring." },
          prompt: "grandfather — grandmother, uncle — ___",
          answer: ["aunt"],
          tr: { ru: "дедушка — бабушка, дядя — …", uz: "bobo — buvi, amaki — …" },
          hint: { en: "Four letters.", ru: "Четыре буквы.", uz: "To‘rtta harf." },
          why: { en: "uncle — aunt /ɑːnt/.", ru: "uncle (дядя) — aunt /ɑːnt/ (тётя).", uz: "uncle (amaki, tog‘a) — aunt /ɑːnt/ (amma, xola)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-family-e5", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which words are for a woman or a girl?",
          options: ["mother", "uncle", "sister", "son", "aunt", "daughter"], answer: [0, 2, 4, 5],
          hint: { en: "Four words.", ru: "Четыре слова.", uz: "To‘rtta so‘z." },
          why: { en: "mother, sister, aunt, daughter — women and girls. uncle and son — men and boys.", ru: "mother, sister, aunt, daughter — женщины и девочки. uncle и son — мужчины и мальчики.", uz: "mother, sister, aunt, daughter — ayollar va qizlar. uncle va son — erkaklar va o‘g‘il bolalar." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-family-e6", kind: "mc", instr: CHOOSE,
          prompt: "Madina: “I am 12. My brother is 15. He is my ___ brother.”",
          options: ["older", "younger", "small"], answer: 0,
          wrong: {
            1: { en: "15 is more than 12, so he is not younger.", ru: "15 больше, чем 12, значит он не младший.", uz: "15 — 12 dan katta, demak u kichik emas." },
            2: { en: "For age in a family, use older or younger.", ru: "О возрасте в семье — older или younger.", uz: "Oilada yosh haqida older yoki younger deyiladi." },
          },
          hint: { en: "Who is older, Madina or her brother?", ru: "Кто старше: Мадина или её брат?", uz: "Kim katta: Madinami yoki akasi?" },
          why: { en: "He is 15, she is 12 → my older brother (aka).", ru: "Ему 15, ей 12 → my older brother (старший брат).", uz: "U 15 da, Madina 12 da → my older brother (akam)." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-family-e7", kind: "fix", instr: FIX,
          sentence: "I have two sister.", at: 3, answer: ["sisters"],
          hint: { en: "two → more than one.", ru: "two — больше одного.", uz: "two — bittadan ko‘p." },
          why: { en: "two sisters — add -s for more than one.", ru: "two sisters — во множественном числе добавляем -s.", uz: "two sisters — ko‘plikda -s qo‘shiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-family-e8", kind: "fix", instr: FIX,
          sentence: "My parents is at work.", at: 2, answer: ["are"],
          hint: { en: "parents = they.", ru: "parents = they.", uz: "parents = they." },
          why: { en: "parents = two people → are: My parents are at work.", ru: "parents — два человека → are: My parents are at work.", uz: "parents — ikki kishi → are: My parents are at work." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-family-e9", kind: "order", instr: ORDER,
          words: ["This", "is", "my", "grandmother"],
          tr: { ru: "Это моя бабушка.", uz: "Bu mening buvim." },
          hint: { en: "This is + my + family word.", ru: "This is + my + член семьи.", uz: "This is + my + oila a’zosi." },
          why: { en: "This is my grandmother.", ru: "This is my grandmother. — Это моя бабушка.", uz: "This is my grandmother. — Bu mening buvim." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-family-e10", kind: "order", instr: ORDER,
          words: ["My", "uncle", "is", "a", "doctor"], extra: ["are"],
          tr: { ru: "Мой дядя — врач.", uz: "Amakim shifokor." },
          hint: { en: "My uncle = he → is. One word is extra.", ru: "My uncle = he → is. Одно слово лишнее.", uz: "My uncle = he → is. Bitta so‘z ortiqcha." },
          why: { en: "My uncle is a doctor.", ru: "My uncle is a doctor. — Мой дядя врач.", uz: "My uncle is a doctor. — Amakim shifokor." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-family-e11", kind: "mc",
          instr: { en: "Read “Madina's family” and answer.", ru: "Прочитайте текст «Madina's family» и ответьте.", uz: "«Madina's family» matnini o‘qing va javob bering." },
          prompt: "Who is a doctor?",
          options: ["Rustam", "Nodira", "Aziz"], answer: 0,
          wrong: { 1: { en: "Nodira is a teacher.", ru: "Нодира — учитель.", uz: "Nodira — o‘qituvchi." } },
          hint: { en: "Find the word doctor in the text.", ru: "Найдите в тексте слово doctor.", uz: "Matndan doctor so‘zini toping." },
          why: { en: "“My father is Rustam. He is a doctor.”", ru: "«My father is Rustam. He is a doctor.» — папа Рустам врач.", uz: "«My father is Rustam. He is a doctor.» — otasi Rustam shifokor." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-family-e12", kind: "mc",
          instr: { en: "Read “Madina's family” and answer.", ru: "Прочитайте текст «Madina's family» и ответьте.", uz: "«Madina's family» matnini o‘qing va javob bering." },
          prompt: "Lola is…",
          options: ["five", "ten", "fifteen"], answer: 0,
          wrong: {
            1: { en: "Ten is Timur, the cousin.", ru: "Десять лет — Тимуру, двоюродному брату.", uz: "O‘n yoshda — xolavachcha Temur." },
            2: { en: "Fifteen is Aziz, the brother.", ru: "Пятнадцать — Азизу, брату.", uz: "O‘n besh yoshda — akasi Aziz." },
          },
          hint: { en: "Find “My younger sister is Lola”.", ru: "Найдите «My younger sister is Lola».", uz: "«My younger sister is Lola» gapini toping." },
          why: { en: "“My younger sister is Lola. She is five.”", ru: "«My younger sister is Lola. She is five.» — Лоле пять.", uz: "«My younger sister is Lola. She is five.» — Lola besh yoshda." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-family-e13", kind: "fill",
          instr: { en: "Read “Madina's family” and write one word.", ru: "Прочитайте текст «Madina's family» и впишите одно слово.", uz: "«Madina's family» matnini o‘qing va bitta so‘z yozing." },
          prompt: "Madina: “Timur is my ___.”",
          answer: ["cousin"],
          tr: { ru: "Мадина: «Тимур — мой двоюродный брат».", uz: "Madina: «Temur — mening xolavachcham»." },
          hint: { en: "He is in Moscow, with the aunt.", ru: "Он в Москве, вместе с тётей.", uz: "U Moskvada, xolasi bilan." },
          why: { en: "“My cousin Timur is in Moscow, too.”", ru: "«My cousin Timur is in Moscow, too.» — Тимур двоюродный брат.", uz: "«My cousin Timur is in Moscow, too.» — Temur xolavachchasi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-family-e14", kind: "listen", instr: LISTEN,
          say: "This is my baby sister. She is one.",
          prompt: "How old is the baby?",
          options: ["one", "two", "ten"], answer: 0,
          hint: { en: "Listen to the last word.", ru: "Слушайте последнее слово.", uz: "Oxirgi so‘zni tinglang." },
          why: { en: "“She is one.” The baby is one.", ru: "«She is one.» — малышке один год.", uz: "«She is one.» — chaqaloq bir yoshda." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-family-e15", kind: "dict", instr: DICT,
          say: "My grandfather is from Bukhara.",
          answer: ["My grandfather is from Bukhara."],
          hint: { en: "Five words. Bukhara has a capital letter.", ru: "Пять слов. Bukhara — с большой буквы.", uz: "Beshta so‘z. Bukhara — katta harf bilan." },
          why: { en: "My grandfather is from Bukhara. — grand + father in one word.", ru: "My grandfather is from Bukhara. — grandfather пишется слитно.", uz: "My grandfather is from Bukhara. — grandfather qo‘shib yoziladi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then say the same about YOUR family.",
          ru: "Послушайте и повторите. Затем скажите то же самое о СВОЕЙ семье.",
          uz: "Tinglang va takrorlang. Keyin xuddi shunday O‘Z oilangiz haqida ayting.",
        },
        lines: [
          { voice: "f", text: "This is my family.", tr: { ru: "Это моя семья.", uz: "Bu mening oilam." } },
          { voice: "m", text: "This is my mother. She is a teacher.", tr: { ru: "Это моя мама. Она учитель.", uz: "Bu mening onam. U o‘qituvchi." } },
          { voice: "f2", text: "My father is a doctor.", tr: { ru: "Мой папа — врач.", uz: "Otam shifokor." } },
          { voice: "m2", text: "I have a brother and a sister.", tr: { ru: "У меня есть брат и сестра.", uz: "Mening akam va singlim bor." } },
          { voice: "f", text: "My cousin is ten.", tr: { ru: "Моему двоюродному брату десять.", uz: "Amakivachcham o‘n yoshda." } },
        ],
      },
      {
        t: "write", min: 15,
        prompt: {
          en: "Write about your family. Name 3–4 people and say one thing about each.",
          ru: "Напишите о своей семье. Назовите 3–4 человека и скажите что-нибудь о каждом.",
          uz: "Oilangiz haqida yozing. 3–4 kishini nomlang va har biri haqida bitta gap ayting.",
        },
        tips: [
          { en: "My father is… He is… / My mother is… She is…", ru: "My father is… He is… / My mother is… She is…", uz: "My father is… He is… / My mother is… She is…" },
          { en: "Use older or younger for brothers and sisters.", ru: "Для братьев и сестёр используйте older или younger.", uz: "Aka-uka va opa-singillar uchun older yoki younger ishlating." },
        ],
        model: "This is my family. My father is Bekzod. He is a driver. My mother is Dilnoza. She is a nurse. I have one younger sister. She is seven. My grandmother is at home with us.",
        modelTr: {
          ru: "Это моя семья. Мой папа — Бекзод. Он водитель. Моя мама — Дильноза. Она медсестра. У меня одна младшая сестра. Ей семь. Бабушка дома с нами.",
          uz: "Bu mening oilam. Otam — Bekzod. U haydovchi. Onam — Dilnoza. U hamshira. Mening bitta singlim bor. U yetti yoshda. Buvim biz bilan uyda.",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-family-q1", kind: "mc", instr: CHOOSE,
        prompt: "father — son, mother — ___",
        options: ["daughter", "sister", "aunt"], answer: 0,
        hint: { en: "A girl child.", ru: "Девочка-ребёнок.", uz: "Qiz farzand." },
        why: { en: "son — daughter. A mother's girl child is her daughter.", ru: "son — daughter: сын — дочь.", uz: "son — daughter: o‘g‘il — qiz." },
      },
      {
        id: "prea1-family-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "My mother and father are my ___.",
        answer: ["parents"],
        tr: { ru: "Мои мама и папа — мои родители.", uz: "Onam va otam — mening ota-onam." },
        hint: { en: "Two people, one word.", ru: "Два человека — одно слово.", uz: "Ikki kishi — bitta so‘z." },
        why: { en: "mother + father = parents.", ru: "мама + папа = parents.", uz: "ona + ota = parents." },
      },
      {
        id: "prea1-family-q3", kind: "mc", instr: CHOOSE,
        prompt: "Which word is for a man?",
        options: ["aunt", "uncle", "daughter"], answer: 1,
        hint: { en: "A brother of your mother or father.", ru: "Брат мамы или папы.", uz: "Ona yoki otaning akasi/ukasi." },
        why: { en: "uncle is a man. aunt and daughter are women or girls.", ru: "uncle — мужчина (дядя). aunt и daughter — женщины.", uz: "uncle — erkak (amaki, tog‘a). aunt va daughter — ayollar." },
      },
      {
        id: "prea1-family-q4", kind: "fix", instr: FIX,
        sentence: "I have two brother.", at: 3, answer: ["brothers"],
        hint: { en: "two → -s.", ru: "two → -s.", uz: "two → -s." },
        why: { en: "two brothers.", ru: "two brothers — множественное число с -s.", uz: "two brothers — ko‘plik -s bilan." },
      },
      {
        id: "prea1-family-q5", kind: "listen", instr: LISTEN,
        say: "My cousin Anna is from Moscow. She is nine.",
        prompt: "Anna is…",
        options: ["my cousin", "my aunt", "my sister"], answer: 0,
        hint: { en: "Listen to the first words.", ru: "Слушайте первые слова.", uz: "Birinchi so‘zlarni tinglang." },
        why: { en: "“My cousin Anna…”", ru: "«My cousin Anna…» — Анна двоюродная сестра.", uz: "«My cousin Anna…» — Anna xolavachcha." },
      },
    ],
  },
  {
    id: "prea1-my-your", level: "prea1", unit: "prea1-u3", title: "my, your, his, her",
    mins: 20, skills: ["grammar", "vocabulary", "speaking"],
    goal: {
      en: "You will be able to say whose something is with my, your, his, her, our and their, and choose his or her correctly.",
      ru: "Вы научитесь говорить, чьё что-то, с помощью my, your, his, her, our и their и правильно выбирать между his и her.",
      uz: "Siz my, your, his, her, our va their yordamida narsa kimniki ekanini aytishni va his yoki her ni to‘g‘ri tanlashni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Whose is it? my, your, his, her…", ru: "Чьё это? my, your, his, her…", uz: "Bu kimniki? my, your, his, her…" },
        body: {
          en: "These words show who something belongs to. Each pronoun has its own word: I → my, you → your, he → his, she → her, it → its, we → our, they → their. They go before a noun and never change: my book, my books.",
          ru: "Эти слова показывают, кому что принадлежит (притяжательные местоимения). У каждого личного местоимения своя пара: I → my (мой), you → your (твой, ваш), he → his (его), she → her (её), it → its (его/её — о предмете, животном), we → our (наш), they → their (их). Они стоят перед существительным и никогда не меняются: my book, my books, my mother — без окончаний рода и числа.",
          uz: "Bu so‘zlar narsa kimga tegishli ekanini bildiradi. O‘zbek tilida biz qo‘shimcha qo‘shamiz: kitobIM, kitobING, kitobI. Ingliz tilida esa otdan OLDIN alohida so‘z qo‘yiladi: I → my (mening), you → your (sening, sizning), he → his (uning — erkak), she → her (uning — ayol), it → its (uning — narsa, hayvon), we → our (bizning), they → their (ularning). Ular hech qachon o‘zgarmaydi: my book, my books.",
        },
        rules: [
          { en: "I → my · you → your · he → his · she → her", ru: "I → my (мой) · you → your (твой, ваш) · he → his (его) · she → her (её)", uz: "I → my (mening) · you → your (sening, sizning) · he → his (uning) · she → her (uning)" },
          { en: "it → its · we → our · they → their", ru: "it → its (его/её о предмете) · we → our (наш) · they → their (их)", uz: "it → its (uning — narsa) · we → our (bizning) · they → their (ularning)" },
          { en: "No the with my: my book (NOT the my book).", ru: "С my, your и т. д. не нужен артикль: my book, а НЕ the my book.", uz: "my, your va boshqalar bilan the ishlatilmaydi: my book, the my book — XATO." },
          { en: "its (no apostrophe) = belongs to it. it's = it is.", ru: "its (без апострофа) — «его/её» о предмете. it's = it is. Не путайте!", uz: "its (apostrofsiz) — «uning» (narsa haqida). it's = it is. Adashtirmang!" },
        ],
        pattern: "I → my · you → your · he → his · she → her · it → its · we → our · they → their",
      },
      {
        t: "explain",
        head: { en: "his or her? Look at the owner!", ru: "his или her? Смотрите на владельца!", uz: "his yoki her? Egasiga qarang!" },
        body: {
          en: "Choose his or her by the OWNER, not by the thing. Aziz and his sister — Aziz is a boy, so his (the sister is a girl, but that does not matter). Madina and her father — Madina is a girl, so her.",
          ru: "His или her выбираем по ВЛАДЕЛЬЦУ, а не по предмету — точно как в русском «его» и «её». Aziz and his sister — «Азиз и его сестра»: Азиз мальчик → his. Madina and her father — «Мадина и её папа»: Мадина девочка → her. Внимание: в английском нет слова «свой»! «Он любит свою маму» = He loves his mother. «Я взял свою сумку» = I took my bag.",
          uz: "his yoki her EGAGA qarab tanlanadi, narsaga qarab emas. O‘zbek tilida «singlisi», «otasi» — -i qo‘shimchasi kimniki ekanini ko‘rsatmaydi: erkaknikimi yoki ayolnikimi. Ingliz tilida esa tanlash kerak: Aziz and his sister — «Aziz va uning singlisi»: Aziz o‘g‘il bola → his (singlisi qiz bo‘lsa ham!). Madina and her father — «Madina va uning otasi»: Madina qiz → her (otasi erkak bo‘lsa ham!).",
        },
        rules: [
          { en: "Owner is a man or a boy → his: Timur and his mother.", ru: "Владелец — мужчина или мальчик → his: Timur and his mother.", uz: "Egasi erkak yoki o‘g‘il bola → his: Timur and his mother." },
          { en: "Owner is a woman or a girl → her: Lola and her brother.", ru: "Владелец — женщина или девочка → her: Lola and her brother.", uz: "Egasi ayol yoki qiz bola → her: Lola and her brother." },
          { en: "Do not use a name and his/her together: Aziz's book or his book (NOT Aziz his book).", ru: "Не ставьте имя и his/her рядом: his book, а НЕ Aziz his book.", uz: "Ism va his/her ni yonma-yon qo‘ymang: his book, Aziz his book — XATO." },
        ],
        pattern: "owner = he → his · owner = she → her",
      },
      {
        t: "examples",
        items: [
          { en: "My name is Dilnoza.", tr: { ru: "Меня зовут Дильноза.", uz: "Mening ismim Dilnoza." }, hl: "My" },
          { en: "What's your name?", tr: { ru: "Как тебя зовут?", uz: "Ismingiz nima?" }, hl: "your" },
          {
            en: "This is Aziz. His sister is Lola.", tr: { ru: "Это Азиз. Его сестра — Лола.", uz: "Bu Aziz. Uning singlisi — Lola." }, hl: "His",
            note: { en: "Owner = Aziz (a boy) → his.", ru: "Владелец — Азиз (мальчик) → his, хотя сестра — девочка.", uz: "Egasi — Aziz (o‘g‘il bola) → his, singlisi qiz bo‘lsa ham." },
          },
          {
            en: "This is Madina. Her brother is Timur.", tr: { ru: "Это Мадина. Её брат — Тимур.", uz: "Bu Madina. Uning akasi — Temur." }, hl: "Her",
            note: { en: "Owner = Madina (a girl) → her.", ru: "Владелец — Мадина (девочка) → her.", uz: "Egasi — Madina (qiz) → her." },
          },
          { en: "Tom is with his mother.", tr: { ru: "Том со своей мамой.", uz: "Tom onasi bilan." }, hl: "his mother" },
          { en: "Anna is with her father.", tr: { ru: "Анна со своим папой.", uz: "Anna otasi bilan." }, hl: "her father" },
          { en: "Your bag is on the table.", tr: { ru: "Твоя сумка на столе.", uz: "Sumkang stol ustida." }, hl: "Your" },
          { en: "Look at the cat! Its eyes are green.", tr: { ru: "Посмотри на кошку! У неё зелёные глаза.", uz: "Mushukka qara! Uning ko‘zlari yashil." }, hl: "Its" },
          { en: "We are in our classroom.", tr: { ru: "Мы в нашем классе.", uz: "Biz sinfimizdamiz." }, hl: "our" },
          { en: "The children are with their teacher.", tr: { ru: "Дети со своим учителем.", uz: "Bolalar o‘qituvchisi bilan." }, hl: "their" },
          { en: "Is this your phone? — Yes, it's my phone.", tr: { ru: "Это твой телефон? — Да, это мой телефон.", uz: "Bu sening telefoningmi? — Ha, bu mening telefonim." }, hl: "my phone" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "my", ipa: "/maɪ/", pos: "determiner", def: { en: "belonging to me", ru: "принадлежащий мне: мой, моя, моё, мои", uz: "menga tegishli: mening" }, tr: { ru: "мой", uz: "mening" }, ex: "My bag is black.", exTr: { ru: "Моя сумка чёрная.", uz: "Mening sumkam qora." } },
          { w: "your", ipa: "/jɔː/", pos: "determiner", def: { en: "belonging to you", ru: "принадлежащий тебе или вам: твой, ваш", uz: "senga yoki sizga tegishli: sening, sizning" }, tr: { ru: "твой, ваш", uz: "sening, sizning" }, ex: "Is this your pen?", exTr: { ru: "Это твоя ручка?", uz: "Bu sening ruchkangmi?" } },
          { w: "his", ipa: "/hɪz/", pos: "determiner", def: { en: "belonging to a man or a boy", ru: "принадлежащий ему (мужчине, мальчику): его", uz: "erkak yoki o‘g‘il bolaga tegishli: uning" }, tr: { ru: "его", uz: "uning (erkak)" }, ex: "His car is white.", exTr: { ru: "Его машина белая.", uz: "Uning mashinasi oq." } },
          { w: "her", ipa: "/hɜː/", pos: "determiner", def: { en: "belonging to a woman or a girl", ru: "принадлежащий ей (женщине, девочке): её", uz: "ayol yoki qiz bolaga tegishli: uning" }, tr: { ru: "её", uz: "uning (ayol)" }, ex: "Her name is Olga.", exTr: { ru: "Её зовут Ольга.", uz: "Uning ismi Olga." } },
          { w: "our", ipa: "/ˈaʊə/", pos: "determiner", def: { en: "belonging to us", ru: "принадлежащий нам: наш", uz: "bizga tegishli: bizning" }, tr: { ru: "наш", uz: "bizning" }, ex: "Our house is big.", exTr: { ru: "Наш дом большой.", uz: "Bizning uyimiz katta." } },
          { w: "their", ipa: "/ðeə/", pos: "determiner", def: { en: "belonging to them", ru: "принадлежащий им: их", uz: "ularga tegishli: ularning" }, tr: { ru: "их", uz: "ularning" }, ex: "Their dog is small.", exTr: { ru: "Их собака маленькая.", uz: "Ularning iti kichkina." } },
          { w: "name", ipa: "/neɪm/", pos: "noun", def: { en: "the word people call you", ru: "слово, которым вас называют", uz: "sizni chaqiradigan so‘z" }, tr: { ru: "имя", uz: "ism" }, ex: "His name is Timur.", exTr: { ru: "Его зовут Тимур.", uz: "Uning ismi Temur." } },
          { w: "bag", ipa: "/bæɡ/", pos: "noun", def: { en: "you carry things in it", ru: "в ней носят вещи", uz: "unda narsalar olib yuriladi" }, tr: { ru: "сумка", uz: "sumka" }, ex: "Your bag is here.", exTr: { ru: "Твоя сумка здесь.", uz: "Sumkang shu yerda." } },
          { w: "phone", ipa: "/fəʊn/", pos: "noun", def: { en: "you call people with it", ru: "по нему звонят людям", uz: "u orqali odamlarga qo‘ng‘iroq qilinadi" }, tr: { ru: "телефон", uz: "telefon" }, ex: "My phone is new.", exTr: { ru: "Мой телефон новый.", uz: "Telefonim yangi." } },
          { w: "book", ipa: "/bʊk/", pos: "noun", def: { en: "you read it", ru: "её читают", uz: "uni o‘qiydilar" }, tr: { ru: "книга", uz: "kitob" }, ex: "Her book is red.", exTr: { ru: "Её книга красная.", uz: "Uning kitobi qizil." } },
          { w: "house", ipa: "/haʊs/", pos: "noun", def: { en: "a building where a family lives", ru: "здание, где живёт семья", uz: "oila yashaydigan bino" }, tr: { ru: "дом", uz: "uy" }, ex: "Their house is in Samarkand.", exTr: { ru: "Их дом в Самарканде.", uz: "Ularning uyi Samarqandda." } },
          { w: "car", ipa: "/kɑː/", pos: "noun", def: { en: "you drive it on the road", ru: "на ней ездят по дороге", uz: "uni yo‘lda haydaydilar" }, tr: { ru: "машина", uz: "mashina" }, ex: "Our car is old.", exTr: { ru: "Наша машина старая.", uz: "Mashinamiz eski." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "Aziz, is this your bag?", tr: { ru: "Азиз, это твоя сумка?", uz: "Aziz, bu sening sumkangmi?" } },
          { who: "Aziz", voice: "m", text: "No, it isn't. My bag is black.", tr: { ru: "Нет. Моя сумка чёрная.", uz: "Yo‘q. Mening sumkam qora." } },
          { who: "Madina", voice: "f", text: "Lola, is it your bag?", tr: { ru: "Лола, это твоя сумка?", uz: "Lola, bu sening sumkangmi?" } },
          { who: "Lola", voice: "f2", text: "Yes, it is! Thank you, Madina.", tr: { ru: "Да, моя! Спасибо, Мадина.", uz: "Ha, meniki! Rahmat, Madina." } },
          { who: "Madina", voice: "f", text: "And this red book?", tr: { ru: "А эта красная книга?", uz: "Bu qizil kitob-chi?" } },
          { who: "Aziz", voice: "m", text: "Tom has a red book. I think it's his book.", tr: { ru: "У Тома есть красная книга. Думаю, это его книга.", uz: "Tomda qizil kitob bor. Menimcha, bu uning kitobi." } },
          { who: "Madina", voice: "f", text: "Tom, here is your book!", tr: { ru: "Том, вот твоя книга!", uz: "Tom, mana kitobing!" } },
          { who: "Tom", voice: "m2", text: "Oh, thank you! Our teacher is not happy when I lose it.", tr: { ru: "О, спасибо! Наш учитель недоволен, когда я её теряю.", uz: "Voy, rahmat! Uni yo‘qotsam, o‘qituvchimiz xafa bo‘ladi." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Madina is with his brother.", right: "Madina is with her brother.",
            why: { en: "The owner is Madina, a girl → her.", ru: "Владелец — Мадина, девочка → her («её брат»).", uz: "Egasi — Madina, qiz bola → her. O‘zbekcha «akasi» dagi -i jinsni ko‘rsatmaydi, ingliz tilida esa tanlash kerak." },
          },
          {
            wrong: "Aziz is with her mother.", right: "Aziz is with his mother.",
            why: { en: "Look at the owner, not the thing: Aziz is a boy → his.", ru: "Смотрите на владельца, а не на «предмет»: Азиз — мальчик → his. Мама — женщина, но это не важно.", uz: "Narsaga emas, egasiga qarang: Aziz — o‘g‘il bola → his. Onasi ayol, lekin bu muhim emas." },
          },
          {
            wrong: "What is you name?", right: "What is your name?",
            why: { en: "you is a person; your = belongs to you.", ru: "you — «ты», your — «твой». Перед существительным нужен your.", uz: "you — «sen», your — «sening». Ot oldidan your kerak." },
          },
          {
            wrong: "This is the my book.", right: "This is my book.",
            why: { en: "Do not use the with my, your, his, her.", ru: "Артикль the не ставится вместе с my, your, his, her.", uz: "the artikli my, your, his, her bilan birga ishlatilmaydi." },
          },
          {
            wrong: "They are with they parents.", right: "They are with their parents.",
            why: { en: "they → their: their parents.", ru: "they («они») → their («их»): their parents.", uz: "they («ular») → their («ularning»): their parents." },
          },
          {
            wrong: "The dog is in it's house.", right: "The dog is in its house.",
            why: { en: "its = belongs to it. it's = it is.", ru: "its — «его» (о животном, предмете). it's = it is.", uz: "its — «uning» (hayvon, narsa). it's = it is." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-my-your-e1", kind: "match",
          instr: { en: "Match the pronoun with its “whose” word.", ru: "Соедините местоимение с его притяжательной формой.", uz: "Olmoshni uning egalik shakli bilan moslang." },
          pairs: [
            { en: "I", m: { en: "my", ru: "my (мой)", uz: "my (mening)" } },
            { en: "you", m: { en: "your", ru: "your (твой, ваш)", uz: "your (sening, sizning)" } },
            { en: "he", m: { en: "his", ru: "his (его)", uz: "his (uning — erkak)" } },
            { en: "she", m: { en: "her", ru: "her (её)", uz: "her (uning — ayol)" } },
            { en: "we", m: { en: "our", ru: "our (наш)", uz: "our (bizning)" } },
            { en: "they", m: { en: "their", ru: "their (их)", uz: "their (ularning)" } },
          ],
          hint: { en: "Look at the first explanation.", ru: "Посмотрите первое объяснение.", uz: "Birinchi tushuntirishga qarang." },
          why: { en: "I → my · you → your · he → his · she → her · we → our · they → their.", ru: "I → my · you → your · he → his · she → her · we → our · they → their.", uz: "I → my · you → your · he → his · she → her · we → our · they → their." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-my-your-e2", kind: "mc", instr: CHOOSE,
          prompt: "I am Olga. ___ name is Olga.",
          options: ["My", "Your", "Her"], answer: 0,
          wrong: {
            1: { en: "your = belongs to you, the other person.", ru: "your — «твой», это про собеседника.", uz: "your — «sening», bu suhbatdosh haqida." },
            2: { en: "Olga talks about herself: I → my.", ru: "Ольга говорит о себе: I → my.", uz: "Olga o‘zi haqida gapiryapti: I → my." },
          },
          hint: { en: "I → ?", ru: "I → ?", uz: "I → ?" },
          why: { en: "I → my: My name is Olga.", ru: "I → my: My name is Olga.", uz: "I → my: My name is Olga." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-my-your-e3", kind: "mc", instr: CHOOSE,
          prompt: "This is Timur. ___ sister is Lola.",
          options: ["His", "Her", "Its"], answer: 0,
          wrong: {
            1: { en: "Lola is a girl, but the owner is Timur, a boy.", ru: "Лола — девочка, но владелец — Тимур, мальчик.", uz: "Lola — qiz, lekin egasi — Temur, o‘g‘il bola." },
            2: { en: "its is for a thing or an animal.", ru: "its — для предмета или животного.", uz: "its — narsa yoki hayvon uchun." },
          },
          hint: { en: "Whose sister? Timur's.", ru: "Чья сестра? Тимура.", uz: "Kimning singlisi? Temurning." },
          why: { en: "The owner is Timur (a boy) → his: His sister is Lola.", ru: "Владелец — Тимур (мальчик) → his: His sister is Lola.", uz: "Egasi — Temur (o‘g‘il bola) → his: His sister is Lola." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-my-your-e4", kind: "mc", instr: CHOOSE,
          prompt: "This is Sara. ___ father is a doctor.",
          options: ["Her", "His", "Their"], answer: 0,
          wrong: {
            1: { en: "The father is a man, but the owner is Sara, a girl.", ru: "Папа — мужчина, но владелец — Сара, девочка.", uz: "Ota — erkak, lekin egasi — Sara, qiz." },
            2: { en: "their is for two or more owners.", ru: "their — для нескольких владельцев.", uz: "their — bir nechta ega uchun." },
          },
          hint: { en: "Whose father? Sara's.", ru: "Чей папа? Сары.", uz: "Kimning otasi? Saraning." },
          why: { en: "The owner is Sara (a girl) → her: Her father is a doctor.", ru: "Владелец — Сара (девочка) → her: Her father is a doctor.", uz: "Egasi — Sara (qiz) → her: Her father is a doctor." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-my-your-e5", kind: "fill",
          instr: { en: "Write the “whose” word for the pronoun in brackets.", ru: "Напишите притяжательное слово для местоимения в скобках.", uz: "Qavs ichidagi olmosh uchun egalik so‘zini yozing." },
          prompt: "(we) This is ___ classroom.",
          answer: ["our"],
          tr: { ru: "Это наш класс.", uz: "Bu bizning sinfimiz." },
          hint: { en: "we → ?", ru: "we → ?", uz: "we → ?" },
          why: { en: "we → our: This is our classroom.", ru: "we → our (наш): This is our classroom.", uz: "we → our (bizning): This is our classroom." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-my-your-e6", kind: "fill",
          instr: { en: "Write the “whose” word for the pronoun in brackets.", ru: "Напишите притяжательное слово для местоимения в скобках.", uz: "Qavs ichidagi olmosh uchun egalik so‘zini yozing." },
          prompt: "(they) Tom and Anna are at home with ___ parents.",
          answer: ["their"],
          tr: { ru: "Том и Анна дома со своими родителями.", uz: "Tom va Anna ota-onalari bilan uyda." },
          hint: { en: "they → ?", ru: "they → ?", uz: "they → ?" },
          why: { en: "they → their: with their parents.", ru: "they → their (их): with their parents. Слова «свой» в английском нет.", uz: "they → their (ularning): with their parents." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-my-your-e7", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "What's ___ name? — I'm Aziz.",
          answer: ["your"],
          tr: { ru: "Как тебя зовут? — Я Азиз.", uz: "Ismingiz nima? — Men Azizman." },
          hint: { en: "You ask the other person.", ru: "Вы спрашиваете собеседника.", uz: "Siz suhbatdoshdan so‘rayapsiz." },
          why: { en: "you → your: What's your name?", ru: "you → your: What's your name?", uz: "you → your: What's your name?" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-my-your-e8", kind: "fix", instr: FIX,
          sentence: "Madina is with his grandmother.", at: 3, answer: ["her"],
          hint: { en: "Who is the owner — a boy or a girl?", ru: "Кто владелец — мальчик или девочка?", uz: "Egasi kim — o‘g‘il bolami yoki qizmi?" },
          why: { en: "Madina is a girl → her grandmother.", ru: "Мадина — девочка → her grandmother.", uz: "Madina — qiz → her grandmother." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-my-your-e9", kind: "fix", instr: FIX,
          sentence: "What is you name?", at: 2, answer: ["your"],
          hint: { en: "you or your before a noun?", ru: "you или your перед существительным?", uz: "Ot oldidan you mi yoki your mi?" },
          why: { en: "Before a noun → your: What is your name?", ru: "Перед существительным → your: What is your name?", uz: "Ot oldidan → your: What is your name?" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-my-your-e10", kind: "fix", instr: FIX,
          sentence: "The dog is in it's house.", at: 4, answer: ["its"],
          hint: { en: "it's = it is. Is that right here?", ru: "it's = it is. Подходит ли это здесь?", uz: "it's = it is. Bu yerda to‘g‘ri keladimi?" },
          why: { en: "its (no apostrophe) = belongs to it: in its house.", ru: "its (без апострофа) — «его»: in its house.", uz: "its (apostrofsiz) — «uning»: in its house." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-my-your-e11", kind: "order", instr: ORDER,
          words: ["My", "brother", "is", "a", "student"], extra: ["I"],
          tr: { ru: "Мой брат — студент.", uz: "Akam talaba." },
          hint: { en: "my + noun. One word is extra.", ru: "my + существительное. Одно слово лишнее.", uz: "my + ot. Bitta so‘z ortiqcha." },
          why: { en: "My brother is a student. — my goes before the noun.", ru: "My brother is a student. — my стоит перед существительным.", uz: "My brother is a student. — my otdan oldin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-my-your-e12", kind: "order", instr: ORDER,
          words: ["Her", "name", "is", "Dilnoza"], extra: ["She"],
          tr: { ru: "Её зовут Дильноза.", uz: "Uning ismi Dilnoza." },
          hint: { en: "Whose name? One word is extra.", ru: "Чьё имя? Одно слово лишнее.", uz: "Kimning ismi? Bitta so‘z ortiqcha." },
          why: { en: "Her name is Dilnoza. — she is a person, her is “whose”.", ru: "Her name is Dilnoza. — she «она», her «её».", uz: "Her name is Dilnoza. — she «u», her «uning»." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-my-your-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["Aziz is with his sister.", "Lola is with his mother.", "Anna is with her brother.", "We are in our house."], answer: [0, 2, 3],
          hint: { en: "Look at the owner in each sentence.", ru: "Смотрите на владельца в каждом предложении.", uz: "Har bir gapda egasiga qarang." },
          why: { en: "Lola is a girl → her mother. The other three are correct.", ru: "Лола — девочка → her mother. Остальные три правильные.", uz: "Lola — qiz → her mother. Qolgan uchtasi to‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-my-your-e14", kind: "listen", instr: LISTEN,
          say: "This is my friend Dilnoza. Her brother is a doctor.",
          prompt: "The doctor is…",
          options: ["Dilnoza", "her brother", "my brother"], answer: 1,
          hint: { en: "Listen: her brother.", ru: "Слушайте: her brother.", uz: "Tinglang: her brother." },
          why: { en: "“Her brother is a doctor.” — Dilnoza's brother.", ru: "«Her brother is a doctor» — брат Дильнозы врач.", uz: "«Her brother is a doctor» — Dilnozaning akasi shifokor." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-my-your-e15", kind: "listen", instr: LISTEN,
          say: "Timur is twelve. His sister is eight.",
          prompt: "The sister is…",
          options: ["eight", "twelve", "ten"], answer: 0,
          hint: { en: "Listen after “His sister is”.", ru: "Слушайте после «His sister is».", uz: "«His sister is» dan keyin tinglang." },
          why: { en: "Timur is twelve; his sister is eight.", ru: "Тимуру двенадцать, его сестре восемь.", uz: "Temur o‘n ikki yoshda, singlisi sakkiz yoshda." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-my-your-e16", kind: "dict", instr: DICT,
          say: "Their house is in Samarkand.",
          answer: ["Their house is in Samarkand."],
          hint: { en: "Their — not They're or There.", ru: "Their — не They're и не There.", uz: "Their — They're ham, There ham emas." },
          why: { en: "Their house is in Samarkand. — their = belongs to them.", ru: "Their house is in Samarkand. — their = «их».", uz: "Their house is in Samarkand. — their = «ularning»." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then point to things around you and say: my bag, your book…",
          ru: "Послушайте и повторите. Затем покажите на вещи вокруг и скажите: my bag, your book…",
          uz: "Tinglang va takrorlang. Keyin atrofingizdagi narsalarni ko‘rsatib ayting: my bag, your book…",
        },
        lines: [
          { voice: "f", text: "This is my mother. Her name is Nodira.", tr: { ru: "Это моя мама. Её зовут Нодира.", uz: "Bu mening onam. Uning ismi Nodira." } },
          { voice: "m", text: "This is my father. His name is Rustam.", tr: { ru: "Это мой папа. Его зовут Рустам.", uz: "Bu mening otam. Uning ismi Rustam." } },
          { voice: "f2", text: "Is this your phone?", tr: { ru: "Это твой телефон?", uz: "Bu sening telefoningmi?" } },
          { voice: "m2", text: "Our teacher is very nice.", tr: { ru: "Наш учитель очень хороший.", uz: "O‘qituvchimiz juda yaxshi." } },
          { voice: "f", text: "Their house is big.", tr: { ru: "Их дом большой.", uz: "Ularning uyi katta." } },
        ],
      },
      {
        t: "write", min: 15,
        prompt: {
          en: "Write about a man and a woman in your family. Give their names and say something they have. Use his and her.",
          ru: "Напишите о мужчине и женщине из вашей семьи. Назовите их имена и скажите, что у них есть. Используйте his и her.",
          uz: "Oilangizdagi bir erkak va bir ayol haqida yozing. Ismlarini va ularning biror narsasi haqida ayting. his va her ni ishlating.",
        },
        tips: [
          { en: "A man → his name. A woman → her name.", ru: "Мужчина → his name. Женщина → her name.", uz: "Erkak → his name. Ayol → her name." },
          { en: "Two people → their.", ru: "Двое → their.", uz: "Ikki kishi → their." },
        ],
        model: "This is my uncle. His name is Jamshid. His car is white. This is my aunt. Her name is Gulnora. Her house is in Bukhara. Their son is my cousin.",
        modelTr: {
          ru: "Это мой дядя. Его зовут Джамшид. Его машина белая. Это моя тётя. Её зовут Гульнора. Её дом в Бухаре. Их сын — мой двоюродный брат.",
          uz: "Bu mening amakim. Uning ismi Jamshid. Uning mashinasi oq. Bu mening ammam. Uning ismi Gulnora. Uning uyi Buxoroda. Ularning o‘g‘li — mening amakivachcham.",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-my-your-q1", kind: "mc", instr: CHOOSE,
        prompt: "Timur is with ___ mother.",
        options: ["his", "her", "he"], answer: 0,
        hint: { en: "Owner = Timur.", ru: "Владелец — Тимур.", uz: "Egasi — Temur." },
        why: { en: "Timur is a boy → his mother.", ru: "Тимур — мальчик → his mother.", uz: "Temur — o‘g‘il bola → his mother." },
      },
      {
        id: "prea1-my-your-q2", kind: "mc", instr: CHOOSE,
        prompt: "I am Lola. This is ___ book.",
        options: ["my", "I", "me"], answer: 0,
        hint: { en: "I → ?", ru: "I → ?", uz: "I → ?" },
        why: { en: "Before a noun: I → my: my book.", ru: "Перед существительным: I → my: my book.", uz: "Ot oldidan: I → my: my book." },
      },
      {
        id: "prea1-my-your-q3", kind: "mc", instr: CHOOSE,
        prompt: "We are students. ___ teacher is from London.",
        options: ["Our", "We", "Us"], answer: 0,
        hint: { en: "we → ?", ru: "we → ?", uz: "we → ?" },
        why: { en: "we → our: Our teacher is from London.", ru: "we → our: Our teacher is from London.", uz: "we → our: Our teacher is from London." },
      },
      {
        id: "prea1-my-your-q4", kind: "fix", instr: FIX,
        sentence: "Madina is with his father.", at: 3, answer: ["her"],
        hint: { en: "Owner = Madina.", ru: "Владелец — Мадина.", uz: "Egasi — Madina." },
        why: { en: "Madina is a girl → her father.", ru: "Мадина — девочка → her father.", uz: "Madina — qiz → her father." },
      },
      {
        id: "prea1-my-your-q5", kind: "fill",
        instr: { en: "Write the “whose” word for the pronoun in brackets.", ru: "Напишите притяжательное слово для местоимения в скобках.", uz: "Qavs ichidagi olmosh uchun egalik so‘zini yozing." },
        prompt: "(they) Tom and Sara are with ___ dog.",
        answer: ["their"],
        tr: { ru: "Том и Сара со своей собакой.", uz: "Tom va Sara itlari bilan." },
        hint: { en: "they → ?", ru: "they → ?", uz: "they → ?" },
        why: { en: "they → their: with their dog.", ru: "they → their: with their dog.", uz: "they → their: with their dog." },
      },
    ],
  },
  {
    id: "prea1-who-what", level: "prea1", unit: "prea1-u3", title: "what, who, where, how old",
    mins: 20, skills: ["grammar", "speaking", "listening"],
    goal: {
      en: "You will be able to ask and answer simple questions: What's your name? Who is she? Where are you from? How old is he?",
      ru: "Вы научитесь задавать простые вопросы и отвечать на них: What's your name? Who is she? Where are you from? How old is he?",
      uz: "Siz oddiy savollar berish va ularga javob berishni o‘rganasiz: What's your name? Who is she? Where are you from? How old is he?",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Question words + am / is / are", ru: "Вопросительное слово + am / is / are", uz: "So‘roq so‘zi + am / is / are" },
        body: {
          en: "To ask a question with be, start with the question word, then am, is or are, then the person or thing. The verb comes BEFORE the person: Where are you from? (NOT Where you are from?)",
          ru: "Чтобы задать вопрос с глаголом be, начните с вопросительного слова, потом поставьте am / is / are, а потом — человека или предмет. Глагол стоит ПЕРЕД подлежащим: Where are you from?, а НЕ Where you are from? По-русски мы говорим «Ты откуда?» без глагола — в английском глагол обязателен.",
          uz: "be fe’li bilan savol berish uchun avval so‘roq so‘zini, keyin am / is / are ni, keyin kishi yoki narsani qo‘ying. Fe’l egadan OLDIN keladi: Where are you from? Where you are from? — XATO. O‘zbekchada «Qayerdansiz?» — bitta so‘z, ingliz tilida esa to‘rtta so‘z kerak.",
        },
        rules: [
          { en: "Question word + am / is / are + person/thing?", ru: "Вопросительное слово + am / is / are + кто/что?", uz: "So‘roq so‘zi + am / is / are + kim/nima?" },
          { en: "Short forms: What's = What is · Who's = Who is · Where's = Where is.", ru: "Краткие формы: What's = What is · Who's = Who is · Where's = Where is.", uz: "Qisqa shakllar: What's = What is · Who's = Who is · Where's = Where is." },
          { en: "from goes at the END: Where are you from? (NOT From where are you?)", ru: "from стоит в КОНЦЕ: Where are you from? (а не From where are you? — как «Откуда ты?»).", uz: "from OXIRIDA turadi: Where are you from? (From where are you? — XATO)." },
        ],
        pattern: "What / Who / Where / How old + am / is / are + you / he / she…?",
      },
      {
        t: "explain",
        head: { en: "What, who, where or how old?", ru: "What, who, where или how old?", uz: "What, who, where yoki how old?" },
        body: {
          en: "What is for things and names. Who is for people. Where is for places. How old is for age. To answer How old are you?, say I'm ten or I'm ten years old.",
          ru: "What — «что», «какой» (о предметах и именах). Who — «кто» (о людях). Where — «где», «откуда» (о месте). How old — «сколько лет» (о возрасте). На вопрос How old are you? отвечаем I'm ten или I'm ten years old. Не говорите «I have ten years» — в английском возраст выражается глаголом be: «я есть десять».",
          uz: "What — «nima» (narsalar va ism haqida). Who — «kim» (odamlar haqida). Where — «qayerda», «qayerdan» (joy haqida). How old — «necha yosh» (yosh haqida). How old are you? savoliga I'm ten yoki I'm ten years old deb javob beriladi. O‘zbekcha «Men o‘n yoshdaman» — ingliz tilida ham be fe’li bilan: I'm ten.",
        },
        rules: [
          { en: "What's your name? — My name is Anna. / What is it? — It's a bag.", ru: "What's your name? — Как тебя зовут? / What is it? — Что это?", uz: "What's your name? — Ismingiz nima? / What is it? — Bu nima?" },
          { en: "Who is she? — She's my aunt. (people → who)", ru: "Who is she? — Кто она? (о людях → who, а не what)", uz: "Who is she? — U kim? (odamlar → who, what emas)" },
          { en: "Where are you from? — I'm from Tashkent. / Where is he? — He's at home.", ru: "Where are you from? — Откуда ты? / Where is he? — Где он?", uz: "Where are you from? — Qayerdansiz? / Where is he? — U qayerda?" },
          { en: "How old are you? — I'm twelve. (NOT I have twelve years.)", ru: "How old are you? — Сколько тебе лет? — I'm twelve. (НЕ I have twelve years.)", uz: "How old are you? — Necha yoshdasiz? — I'm twelve. (I have twelve years — XATO.)" },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "What's your name? — My name is Olga.", tr: { ru: "Как тебя зовут? — Меня зовут Ольга.", uz: "Ismingiz nima? — Mening ismim Olga." }, hl: "What's" },
          { en: "What is this? — It's a phone.", tr: { ru: "Что это? — Это телефон.", uz: "Bu nima? — Bu telefon." }, hl: "What is" },
          {
            en: "Who is she? — She's my aunt.", tr: { ru: "Кто она? — Это моя тётя.", uz: "U kim? — U mening xolam." }, hl: "Who is",
            note: { en: "People → who.", ru: "О людях — who.", uz: "Odamlar haqida — who." },
          },
          { en: "Who's that boy? — He's my cousin.", tr: { ru: "Кто этот мальчик? — Это мой двоюродный брат.", uz: "Anavi bola kim? — U mening amakivachcham." }, hl: "Who's" },
          {
            en: "Where are you from? — I'm from Tashkent.", tr: { ru: "Откуда ты? — Я из Ташкента.", uz: "Qayerdansiz? — Men Toshkentdanman." }, hl: "Where are you from?",
            note: { en: "from is at the end of the question.", ru: "from стоит в конце вопроса.", uz: "from savolning oxirida turadi." },
          },
          { en: "Where is your mother? — She's at work.", tr: { ru: "Где твоя мама? — Она на работе.", uz: "Onang qayerda? — U ishda." }, hl: "Where is" },
          { en: "Where are Tom and Sara? — They're in London.", tr: { ru: "Где Том и Сара? — Они в Лондоне.", uz: "Tom va Sara qayerda? — Ular Londonda." }, hl: "Where are" },
          {
            en: "How old are you? — I'm twelve.", tr: { ru: "Сколько тебе лет? — Мне двенадцать.", uz: "Necha yoshdasan? — O‘n ikki yoshdaman." }, hl: "How old are you?",
            note: { en: "Answer with be: I'm twelve. Not “I have twelve years”.", ru: "Отвечаем с be: I'm twelve. Не «I have twelve years».", uz: "be bilan javob beriladi: I'm twelve. «I have twelve years» emas." },
          },
          { en: "How old is your brother? — He's sixteen.", tr: { ru: "Сколько лет твоему брату? — Шестнадцать.", uz: "Akang necha yoshda? — O‘n olti yoshda." }, hl: "How old is" },
          { en: "What is his name? — His name is Timur.", tr: { ru: "Как его зовут? — Его зовут Тимур.", uz: "Uning ismi nima? — Uning ismi Temur." }, hl: "What is his name?" },
          { en: "Who are they? — They're my friends.", tr: { ru: "Кто они? — Это мои друзья.", uz: "Ular kim? — Ular mening do‘stlarim." }, hl: "Who are they?" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "what", ipa: "/wɒt/", pos: "question word", def: { en: "asks about a thing or a name", ru: "спрашивает о предмете или имени: что, какой", uz: "narsa yoki ism haqida so‘raydi: nima" }, tr: { ru: "что", uz: "nima" }, ex: "What is your name?", exTr: { ru: "Как тебя зовут?", uz: "Ismingiz nima?" } },
          { w: "who", ipa: "/huː/", pos: "question word", def: { en: "asks about a person", ru: "спрашивает о человеке: кто", uz: "odam haqida so‘raydi: kim" }, tr: { ru: "кто", uz: "kim" }, ex: "Who is your teacher?", exTr: { ru: "Кто твой учитель?", uz: "O‘qituvching kim?" } },
          { w: "where", ipa: "/weə/", pos: "question word", def: { en: "asks about a place", ru: "спрашивает о месте: где, куда, откуда (с from)", uz: "joy haqida so‘raydi: qayerda, qayerdan (from bilan)" }, tr: { ru: "где", uz: "qayerda" }, ex: "Where is my bag?", exTr: { ru: "Где моя сумка?", uz: "Sumkam qayerda?" } },
          { w: "how old", ipa: "/haʊ ˈəʊld/", pos: "phrase", def: { en: "asks about age", ru: "спрашивает о возрасте: сколько лет", uz: "yosh haqida so‘raydi: necha yosh" }, tr: { ru: "сколько лет", uz: "necha yosh" }, ex: "How old is your sister?", exTr: { ru: "Сколько лет твоей сестре?", uz: "Singling necha yoshda?" } },
          { w: "years old", ipa: "/jɪəz ˈəʊld/", pos: "phrase", def: { en: "after a number, to say age", ru: "после числа, чтобы сказать возраст: … лет", uz: "yoshni aytish uchun sondan keyin: … yosh" }, tr: { ru: "лет (о возрасте)", uz: "yoshda" }, ex: "I'm ten years old.", exTr: { ru: "Мне десять лет.", uz: "Men o‘n yoshdaman." } },
          { w: "from", ipa: "/frɒm/", pos: "preposition", def: { en: "shows the place where you were born or live", ru: "показывает, откуда человек: из", uz: "odam qayerdan ekanini bildiradi: -dan" }, tr: { ru: "из", uz: "-dan" }, ex: "We're from Samarkand.", exTr: { ru: "Мы из Самарканда.", uz: "Biz Samarqanddanmiz." } },
          { w: "this", ipa: "/ðɪs/", pos: "pronoun", def: { en: "the thing or person near you", ru: "то, что рядом с вами: это, этот", uz: "yoningizdagi narsa yoki odam: bu" }, tr: { ru: "это, этот", uz: "bu" }, ex: "What is this?", exTr: { ru: "Что это?", uz: "Bu nima?" } },
          { w: "that", ipa: "/ðæt/", pos: "pronoun", def: { en: "the thing or person far from you", ru: "то, что далеко от вас: то, тот", uz: "sizdan uzoqdagi narsa yoki odam: anavi, u" }, tr: { ru: "то, тот", uz: "anavi" }, ex: "Who is that girl?", exTr: { ru: "Кто та девочка?", uz: "Anavi qiz kim?" } },
          { w: "city", ipa: "/ˈsɪt.i/", pos: "noun", def: { en: "a big town", ru: "большой населённый пункт", uz: "katta aholi punkti" }, tr: { ru: "город", uz: "shahar" }, ex: "Tashkent is a big city.", exTr: { ru: "Ташкент — большой город.", uz: "Toshkent — katta shahar." } },
          { w: "country", ipa: "/ˈkʌn.tri/", pos: "noun", def: { en: "a land with its own government, like Uzbekistan", ru: "государство, например Узбекистан", uz: "davlat, masalan O‘zbekiston" }, tr: { ru: "страна", uz: "mamlakat" }, ex: "What country are you from?", exTr: { ru: "Из какой ты страны?", uz: "Qaysi mamlakatdansiz?" } },
          { w: "job", ipa: "/dʒɒb/", pos: "noun", def: { en: "the work you do for money", ru: "работа, профессия", uz: "pul uchun qiladigan ishingiz, kasb" }, tr: { ru: "работа", uz: "ish, kasb" }, ex: "What's your job? — I'm a driver.", exTr: { ru: "Кем ты работаешь? — Я водитель.", uz: "Kasbingiz nima? — Men haydovchiman." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Teacher", voice: "f", text: "Hello! What's your name?", tr: { ru: "Здравствуй! Как тебя зовут?", uz: "Salom! Ismingiz nima?" } },
          { who: "Timur", voice: "m", text: "My name is Timur.", tr: { ru: "Меня зовут Тимур.", uz: "Mening ismim Temur." } },
          { who: "Teacher", voice: "f", text: "How old are you, Timur?", tr: { ru: "Сколько тебе лет, Тимур?", uz: "Temur, necha yoshdasan?" } },
          { who: "Timur", voice: "m", text: "I'm eleven.", tr: { ru: "Мне одиннадцать.", uz: "O‘n bir yoshdaman." } },
          { who: "Teacher", voice: "f", text: "Where are you from?", tr: { ru: "Откуда ты?", uz: "Qayerdansan?" } },
          { who: "Timur", voice: "m", text: "I'm from Samarkand.", tr: { ru: "Я из Самарканда.", uz: "Men Samarqanddanman." } },
          { who: "Teacher", voice: "f", text: "And who is this?", tr: { ru: "А кто это?", uz: "Bu kim?" } },
          { who: "Lola", voice: "f2", text: "Hello! I'm Lola. I'm his sister. I'm eight.", tr: { ru: "Здравствуйте! Я Лола. Я его сестра. Мне восемь.", uz: "Assalomu alaykum! Men Lolaman. Men uning singlisiman. Sakkiz yoshdaman." } },
          { who: "Teacher", voice: "f", text: "Welcome to our school!", tr: { ru: "Добро пожаловать в нашу школу!", uz: "Maktabimizga xush kelibsizlar!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Where you are from?", right: "Where are you from?",
            why: { en: "In a question, are comes before you.", ru: "В вопросе are стоит перед you.", uz: "Savolda are you dan oldin keladi." },
          },
          {
            wrong: "From where are you?", right: "Where are you from?",
            why: { en: "from goes at the end.", ru: "Не переводите «Откуда ты?» слово в слово: from ставится в конец.", uz: "from gap oxiriga qo‘yiladi." },
          },
          {
            wrong: "What your name?", right: "What is your name? / What's your name?",
            why: { en: "The question needs is.", ru: "В вопросе нужен глагол is (или краткая форма What's).", uz: "Savolda is fe’li kerak (yoki qisqa shakl What's)." },
          },
          {
            wrong: "I have twelve years.", right: "I'm twelve. / I'm twelve years old.",
            why: { en: "For age, use be: I'm twelve.", ru: "Возраст — с глаголом be: I'm twelve. Это калька с русского «мне двенадцать лет».", uz: "Yosh be fe’li bilan aytiladi: I'm twelve." },
          },
          {
            wrong: "What is she? — She's my sister.", right: "Who is she? — She's my sister.",
            why: { en: "For people, ask with who.", ru: "О людях спрашивают who («кто»), а не what.", uz: "Odamlar haqida who («kim») bilan so‘raladi, what bilan emas." },
          },
          {
            wrong: "How old is you?", right: "How old are you?",
            why: { en: "you goes with are.", ru: "С you — are.", uz: "you bilan are ishlatiladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "prea1-who-what-e1", kind: "match",
          instr: { en: "Match the question word with what it asks about.", ru: "Соедините вопросительное слово с тем, о чём оно спрашивает.", uz: "So‘roq so‘zini u nima haqida so‘rashi bilan moslang." },
          pairs: [
            { en: "What", m: { en: "a thing or a name", ru: "что? (предмет, имя)", uz: "nima? (narsa, ism)" } },
            { en: "Who", m: { en: "a person", ru: "кто? (человек)", uz: "kim? (odam)" } },
            { en: "Where", m: { en: "a place", ru: "где? откуда? (место)", uz: "qayerda? qayerdan? (joy)" } },
            { en: "How old", m: { en: "age", ru: "сколько лет? (возраст)", uz: "necha yosh? (yosh)" } },
          ],
          hint: { en: "Look at the second explanation.", ru: "Посмотрите второе объяснение.", uz: "Ikkinchi tushuntirishga qarang." },
          why: { en: "What — thing/name · Who — person · Where — place · How old — age.", ru: "What — что · Who — кто · Where — где/откуда · How old — сколько лет.", uz: "What — nima · Who — kim · Where — qayerda/qayerdan · How old — necha yosh." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-who-what-e2", kind: "mc", instr: CHOOSE,
          prompt: "___ is your name? — Aziz.",
          options: ["What", "Who", "Where"], answer: 0,
          wrong: { 1: { en: "We ask about a name with What, not Who.", ru: "Об имени спрашивают What, а не Who.", uz: "Ism haqida What bilan so‘raladi, Who bilan emas." } },
          hint: { en: "A name is “what”.", ru: "Имя — это «what».", uz: "Ism — «what»." },
          why: { en: "What's your name? — Как тебя зовут? / Ismingiz nima?", ru: "What's your name? — Как тебя зовут? (дословно «Что твоё имя?»)", uz: "What's your name? — Ismingiz nima?" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-who-what-e3", kind: "mc", instr: CHOOSE,
          prompt: "___ is that woman? — She's my aunt.",
          options: ["What", "Who", "How old"], answer: 1,
          wrong: { 0: { en: "For people, use Who.", ru: "О людях — Who.", uz: "Odamlar haqida — Who." } },
          hint: { en: "The answer is a person.", ru: "Ответ — человек.", uz: "Javob — odam." },
          why: { en: "Who is that woman? — a person → who.", ru: "Who is that woman? — Кто та женщина?", uz: "Who is that woman? — Anavi ayol kim?" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-who-what-e4", kind: "mc", instr: CHOOSE,
          prompt: "___ are you from? — I'm from Bukhara.",
          options: ["Who", "What", "Where"], answer: 2,
          hint: { en: "Bukhara is a place.", ru: "Бухара — место.", uz: "Buxoro — joy." },
          why: { en: "A place → Where: Where are you from?", ru: "Место → Where: Where are you from? — Откуда ты?", uz: "Joy → Where: Where are you from? — Qayerdansiz?" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-who-what-e5", kind: "mc", instr: CHOOSE,
          prompt: "How ___ is your sister? — She's nine.",
          options: ["old", "years", "many"], answer: 0,
          hint: { en: "Age → How old.", ru: "Возраст → How old.", uz: "Yosh → How old." },
          why: { en: "How old is your sister? — Сколько лет твоей сестре? / Singling necha yoshda?", ru: "How old is your sister? — Сколько лет твоей сестре?", uz: "How old is your sister? — Singling necha yoshda?" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-who-what-e6", kind: "fill",
          instr: { en: "Write the question word.", ru: "Напишите вопросительное слово.", uz: "So‘roq so‘zini yozing." },
          prompt: "___ is he? — He's my uncle.",
          answer: ["Who"],
          tr: { ru: "Кто он? — Это мой дядя.", uz: "U kim? — U mening amakim." },
          hint: { en: "The answer is a person.", ru: "Ответ — человек.", uz: "Javob — odam." },
          why: { en: "Person → Who: Who is he?", ru: "Человек → Who: Who is he?", uz: "Odam → Who: Who is he?" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-who-what-e7", kind: "fill",
          instr: { en: "Write am, is or are.", ru: "Напишите am, is или are.", uz: "am, is yoki are ni yozing." },
          prompt: "Where ___ you from?",
          answer: ["are"],
          tr: { ru: "Откуда ты?", uz: "Qayerdansan?" },
          hint: { en: "you + ?", ru: "you + ?", uz: "you + ?" },
          why: { en: "you → are: Where are you from?", ru: "you → are: Where are you from?", uz: "you → are: Where are you from?" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-who-what-e8", kind: "fill",
          instr: { en: "Write am, is or are.", ru: "Напишите am, is или are.", uz: "am, is yoki are ni yozing." },
          prompt: "How old ___ your grandmother?",
          answer: ["is"],
          tr: { ru: "Сколько лет твоей бабушке?", uz: "Buving necha yoshda?" },
          hint: { en: "your grandmother = she.", ru: "your grandmother = she.", uz: "your grandmother = she." },
          why: { en: "she → is: How old is your grandmother?", ru: "she → is: How old is your grandmother?", uz: "she → is: How old is your grandmother?" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-who-what-e9", kind: "order", instr: ORDER_Q,
          words: ["Where", "are", "you", "from"],
          tr: { ru: "Откуда ты?", uz: "Qayerdansiz?" },
          hint: { en: "Question word + are + you + from.", ru: "Вопросительное слово + are + you + from.", uz: "So‘roq so‘zi + are + you + from." },
          why: { en: "Where are you from? — are before you, from at the end.", ru: "Where are you from? — are перед you, from в конце.", uz: "Where are you from? — are you dan oldin, from oxirida." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-who-what-e10", kind: "order", instr: ORDER_Q,
          words: ["How", "old", "is", "your", "brother"],
          tr: { ru: "Сколько лет твоему брату?", uz: "Akang necha yoshda?" },
          hint: { en: "How old + is + person.", ru: "How old + is + человек.", uz: "How old + is + odam." },
          why: { en: "How old is your brother?", ru: "How old is your brother? — Сколько лет твоему брату?", uz: "How old is your brother? — Akang necha yoshda?" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-who-what-e11", kind: "order", instr: ORDER_Q,
          words: ["Who", "is", "that", "girl"], extra: ["are"],
          tr: { ru: "Кто та девочка?", uz: "Anavi qiz kim?" },
          hint: { en: "One girl → is. One word is extra.", ru: "Одна девочка → is. Одно слово лишнее.", uz: "Bitta qiz → is. Bitta so‘z ortiqcha." },
          why: { en: "Who is that girl? — one person → is.", ru: "Who is that girl? — один человек → is.", uz: "Who is that girl? — bitta odam → is." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-who-what-e12", kind: "fix", instr: FIX,
          sentence: "Where is you from?", at: 1, answer: ["are"],
          hint: { en: "you + ?", ru: "you + ?", uz: "you + ?" },
          why: { en: "you → are: Where are you from?", ru: "you → are: Where are you from?", uz: "you → are: Where are you from?" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-who-what-e13", kind: "fix", instr: FIX,
          sentence: "What is she? — She's my sister.", at: 0, answer: ["Who"],
          hint: { en: "The answer is a person.", ru: "Ответ — человек.", uz: "Javob — odam." },
          why: { en: "For people → Who: Who is she?", ru: "О людях → Who: Who is she? — Кто она?", uz: "Odamlar haqida → Who: Who is she? — U kim?" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-who-what-e14", kind: "mc", instr: { en: "Choose the correct answer to the question.", ru: "Выберите правильный ответ на вопрос.", uz: "Savolga to‘g‘ri javobni tanlang." },
          prompt: "How old are you?",
          options: ["I have ten years.", "I'm ten.", "I'm ten years."], answer: 1,
          wrong: {
            0: { en: "For age, use be, not have.", ru: "Возраст — с be, а не с have.", uz: "Yosh have bilan emas, be bilan aytiladi." },
            2: { en: "Say I'm ten or I'm ten years old — not I'm ten years.", ru: "Говорят I'm ten или I'm ten years old, но не I'm ten years.", uz: "I'm ten yoki I'm ten years old deyiladi, I'm ten years emas." },
          },
          hint: { en: "I + am + number.", ru: "I + am + число.", uz: "I + am + son." },
          why: { en: "I'm ten. (or I'm ten years old.)", ru: "I'm ten. (или I'm ten years old.)", uz: "I'm ten. (yoki I'm ten years old.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-who-what-e15", kind: "multi", instr: { en: "Choose all the correct questions.", ru: "Выберите все правильные вопросы.", uz: "Barcha to‘g‘ri savollarni tanlang." },
          prompt: "Which questions are correct?",
          options: ["Where are you from?", "What your name?", "Who is he?", "How old you are?"], answer: [0, 2],
          hint: { en: "Every question needs am/is/are before the person.", ru: "В каждом вопросе нужен am/is/are перед подлежащим.", uz: "Har bir savolda egadan oldin am/is/are kerak." },
          why: { en: "What is your name? How old are you? — the verb is missing or in the wrong place in the other two.", ru: "Правильно: What is your name? How old are you? — в двух других глагола нет или он не на месте.", uz: "To‘g‘risi: What is your name? How old are you? — qolgan ikkitasida fe’l yo‘q yoki noto‘g‘ri joyda." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-who-what-e16", kind: "listen", instr: LISTEN,
          say: "Hi! I'm Sara. I'm from London. I'm nine years old.",
          prompt: "Where is Sara from?",
          options: ["London", "Moscow", "Tashkent"], answer: 0,
          hint: { en: "Listen for “from”.", ru: "Слушайте слово from.", uz: "from so‘zini tinglang." },
          why: { en: "“I'm from London.”", ru: "«I'm from London» — Сара из Лондона.", uz: "«I'm from London» — Sara Londondan." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-who-what-e17", kind: "listen", instr: LISTEN,
          say: "Who is that boy? — That's Aziz. He's my cousin.",
          prompt: "Aziz is…",
          options: ["a cousin", "a brother", "a teacher"], answer: 0,
          hint: { en: "Listen to the last word.", ru: "Слушайте последнее слово.", uz: "Oxirgi so‘zni tinglang." },
          why: { en: "“He's my cousin.”", ru: "«He's my cousin» — Азиз двоюродный брат.", uz: "«He's my cousin» — Aziz amakivachcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "prea1-who-what-e18", kind: "dict", instr: DICT,
          say: "What's your name?",
          answer: ["What's your name?", "What is your name?"],
          hint: { en: "Three words with a short form.", ru: "Три слова, с краткой формой.", uz: "Qisqa shakl bilan uchta so‘z." },
          why: { en: "What's your name? (What's = What is.)", ru: "What's your name? (What's = What is.)", uz: "What's your name? (What's = What is.)" },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you are B. Listen to A and answer about YOU. Then swap and ask the questions.",
          ru: "Ролевая игра: вы — B. Послушайте A и отвечайте о СЕБЕ. Затем поменяйтесь ролями и задайте вопросы сами.",
          uz: "Rolli o‘yin: siz — B. A ni tinglang va O‘ZINGIZ haqida javob bering. Keyin rollarni almashtiring va savollarni o‘zingiz bering.",
        },
        lines: [
          { who: "A", voice: "f", text: "Hi! What's your name?", tr: { ru: "Привет! Как тебя зовут?", uz: "Salom! Ismingiz nima?" } },
          { who: "B", voice: "m", text: "My name is Aziz.", tr: { ru: "Меня зовут Азиз.", uz: "Mening ismim Aziz." } },
          { who: "A", voice: "f", text: "Where are you from?", tr: { ru: "Откуда ты?", uz: "Qayerdansiz?" } },
          { who: "B", voice: "m", text: "I'm from Tashkent.", tr: { ru: "Я из Ташкента.", uz: "Men Toshkentdanman." } },
          { who: "A", voice: "f", text: "How old are you?", tr: { ru: "Сколько тебе лет?", uz: "Necha yoshdasiz?" } },
          { who: "B", voice: "m", text: "I'm fifteen.", tr: { ru: "Мне пятнадцать.", uz: "O‘n besh yoshdaman." } },
          { who: "A", voice: "f", text: "Who is that girl?", tr: { ru: "Кто та девочка?", uz: "Anavi qiz kim?" } },
          { who: "B", voice: "m", text: "She's my sister, Madina.", tr: { ru: "Это моя сестра, Мадина.", uz: "U mening singlim, Madina." } },
        ],
      },
      {
        t: "write", min: 15,
        prompt: {
          en: "Write four questions with what, who, where and how old, and answer them about you.",
          ru: "Напишите четыре вопроса с what, who, where и how old и ответьте на них о себе.",
          uz: "what, who, where va how old bilan to‘rtta savol yozing va ularga o‘zingiz haqida javob bering.",
        },
        tips: [
          { en: "Question word + am/is/are + person?", ru: "Вопросительное слово + am/is/are + кто?", uz: "So‘roq so‘zi + am/is/are + kim?" },
          { en: "Put a question mark (?) at the end of a question.", ru: "В конце вопроса ставьте знак вопроса (?).", uz: "Savol oxiriga so‘roq belgisini (?) qo‘ying." },
        ],
        model: "What's your name? My name is Dilnoza. Where are you from? I'm from Samarkand. How old are you? I'm fourteen. Who is your best friend? My best friend is Anna.",
        modelTr: {
          ru: "Как тебя зовут? Меня зовут Дильноза. Откуда ты? Я из Самарканда. Сколько тебе лет? Мне четырнадцать. Кто твой лучший друг? Моя лучшая подруга — Анна.",
          uz: "Ismingiz nima? Mening ismim Dilnoza. Qayerdansiz? Men Samarqanddanman. Necha yoshdasiz? O‘n to‘rt yoshdaman. Eng yaqin do‘stingiz kim? Eng yaqin dugonam — Anna.",
        },
      },
    ],
    quiz: [
      {
        id: "prea1-who-what-q1", kind: "mc", instr: CHOOSE,
        prompt: "___ is your father? — He's at work.",
        options: ["Where", "Who", "What"], answer: 0,
        hint: { en: "“at work” is a place.", ru: "«at work» — это место.", uz: "«at work» — joy." },
        why: { en: "A place → Where: Where is your father?", ru: "Место → Where: Where is your father? — Где твой папа?", uz: "Joy → Where: Where is your father? — Otang qayerda?" },
      },
      {
        id: "prea1-who-what-q2", kind: "mc", instr: { en: "Choose the correct answer to the question.", ru: "Выберите правильный ответ на вопрос.", uz: "Savolga to‘g‘ri javobni tanlang." },
        prompt: "How old is your sister?",
        options: ["She has seven years.", "She's seven.", "She seven."], answer: 1,
        hint: { en: "she + is + number.", ru: "she + is + число.", uz: "she + is + son." },
        why: { en: "She's seven. — age with be.", ru: "She's seven. — возраст с глаголом be.", uz: "She's seven. — yosh be fe’li bilan." },
      },
      {
        id: "prea1-who-what-q3", kind: "order", instr: ORDER_Q,
        words: ["What", "is", "his", "name"],
        tr: { ru: "Как его зовут?", uz: "Uning ismi nima?" },
        hint: { en: "What + is + his + name.", ru: "What + is + his + name.", uz: "What + is + his + name." },
        why: { en: "What is his name?", ru: "What is his name? — Как его зовут?", uz: "What is his name? — Uning ismi nima?" },
      },
      {
        id: "prea1-who-what-q4", kind: "fill",
        instr: { en: "Write the question word.", ru: "Напишите вопросительное слово.", uz: "So‘roq so‘zini yozing." },
        prompt: "___ are you from? — I'm from Moscow.",
        answer: ["Where"],
        tr: { ru: "Откуда ты? — Я из Москвы.", uz: "Qayerdansan? — Men Moskvadanman." },
        hint: { en: "Moscow is a place.", ru: "Москва — место.", uz: "Moskva — joy." },
        why: { en: "A place → Where are you from?", ru: "Место → Where are you from?", uz: "Joy → Where are you from?" },
      },
      {
        id: "prea1-who-what-q5", kind: "fix", instr: FIX,
        sentence: "Who is your name?", at: 0, answer: ["What"],
        hint: { en: "A name is not a person.", ru: "Имя — это не человек.", uz: "Ism — odam emas." },
        why: { en: "Ask about a name with What: What is your name?", ru: "Об имени спрашивают What: What is your name?", uz: "Ism haqida What bilan so‘raladi: What is your name?" },
      },
    ],
  },
];
