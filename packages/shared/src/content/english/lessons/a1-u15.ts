/* English Academy · unit a1-u15 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a1-s-endings", level: "a1", unit: "a1-u15", title: "-s endings: /s/ /z/ /ɪz/",
    mins: 15, skills: ["pronunciation", "listening", "grammar"],
    goal: {
      en: "You will be able to hear and say the three sounds of the -s ending (cats /s/, dogs /z/, buses /ɪz/) in plurals, he/she/it verbs and possessive 's.",
      ru: "Вы научитесь слышать и произносить три звука окончания -s (cats /s/, dogs /z/, buses /ɪz/) во множественном числе, в глаголах с he/she/it и в притяжательном 's.",
      uz: "Siz -s qo‘shimchasining uch xil tovushini (cats /s/, dogs /z/, buses /ɪz/) ko‘plikda, he/she/it bilan fe’llarda va egalik 's da eshitish va aytishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "One letter, three sounds", ru: "Одна буква — три звука", uz: "Bitta harf — uchta tovush" },
        body: {
          en: "English adds -s in three places: plurals (two cats), he/she/it verbs (she works) and possessive 's (Tom's bag). The letter is always s, but the sound changes. It depends on the LAST SOUND of the word. After a quiet (voiceless) sound like p, t, k, f, th the ending is /s/. After a voiced sound (b, d, g, v, m, n, l, r) or a vowel it is /z/. After a hissing sound (s, z, sh, ch, j) we add a new syllable: /ɪz/.",
          ru: "В английском -s добавляется в трёх случаях: множественное число (two cats), глагол с he/she/it (she works) и притяжательный 's (Tom's bag). Буква всегда s, но звук меняется. Всё зависит от ПОСЛЕДНЕГО ЗВУКА слова. После глухого звука (p, t, k, f, th) окончание звучит как /s/. После звонкого согласного (b, d, g, v, m, n, l, r) или гласного — как /z/. После шипящих и свистящих (s, z, sh, ch, j) появляется новый слог: /ɪz/.",
          uz: "Ingliz tilida -s uch joyda qo‘shiladi: ko‘plik (two cats), he/she/it bilan fe’l (she works) va egalik 's (Tom's bag). Harf doim s, lekin tovush o‘zgaradi. Hammasi so‘zning OXIRGI TOVUSHIGA bog‘liq. Jarangsiz tovushdan (p, t, k, f, th) keyin qo‘shimcha /s/ bo‘lib eshitiladi. Jarangli undoshdan (b, d, g, v, m, n, l, r) yoki unlidan keyin — /z/. Shipilovchi va hushtakli tovushlardan (s, z, sh, ch, j) keyin yangi bo‘g‘in paydo bo‘ladi: /ɪz/.",
        },
        rules: [
          { en: "/s/ after p, t, k, f, th: cups, cats, books, laughs, months; works, likes, Mark's.", ru: "/s/ после p, t, k, f, th: cups, cats, books, laughs, months; works, likes, Mark's.", uz: "/s/ — p, t, k, f, th dan keyin: cups, cats, books, laughs, months; works, likes, Mark's." },
          { en: "/z/ after voiced sounds and vowels: dogs, pens, bags, days, trees; plays, lives, Tom's.", ru: "/z/ после звонких и гласных: dogs, pens, bags, days, trees; plays, lives, Tom's.", uz: "/z/ — jarangli tovush va unlilardan keyin: dogs, pens, bags, days, trees; plays, lives, Tom's." },
          { en: "/ɪz/ (extra syllable) after s, z, sh, ch, j: buses, boxes, dishes, watches, oranges; Alex's.", ru: "/ɪz/ (лишний слог) после s, z, sh, ch, j: buses, boxes, dishes, watches, oranges; Alex's.", uz: "/ɪz/ (qo‘shimcha bo‘g‘in) — s, z, sh, ch, j dan keyin: buses, boxes, dishes, watches, oranges; Alex's." },
        ],
        pattern: "p t k f th + s → /s/ · vowel, b d g v m n l r + s → /z/ · s z sh ch j + (e)s → /ɪz/",
      },
      {
        t: "explain",
        head: { en: "The throat test, spelling and the missing ending", ru: "Тест с горлом, правописание и потерянное окончание", uz: "Tomoq testi, imlo va tushib qolgan qo‘shimcha" },
        body: {
          en: "Put your fingers on your throat and say “zzz”: you feel a buzz — that is a voiced sound. Say “sss”: no buzz — voiceless. The ending copies the sound before it. Spelling: write -es after s, x, sh, ch (bus → buses, watch → watches). Words that end in -ce or -ge (face, page, orange) add only -s, but you still hear /ɪz/. Do NOT add /ɪz/ to other words: books is ONE syllable /bʊks/, not “book-is”.",
          ru: "Положите пальцы на горло и скажите «ззз» — чувствуете вибрацию? Это звонкий звук. Скажите «ссс» — вибрации нет, звук глухой. Окончание «копирует» звук перед ним. Правописание: после s, x, sh, ch пишем -es (bus → buses, watch → watches). Слова на -ce и -ge (face, page, orange) получают только -s, но всё равно звучат с /ɪz/. НЕ добавляйте /ɪz/ к другим словам: books — это ОДИН слог /bʊks/, а не «бук-из». Внимание: в русском звонкие согласные на конце оглушаются (дуб → [дуп]), поэтому dogs часто звучит как «докс». Держите /z/ звонким!",
          uz: "Barmoqlaringizni tomog‘ingizga qo‘yib “zzz” deng — titrashni sezasizmi? Bu jarangli tovush. “sss” deng — titrash yo‘q, bu jarangsiz. Qo‘shimcha o‘zidan oldingi tovushga “ergashadi”. Imlo: s, x, sh, ch dan keyin -es yoziladi (bus → buses, watch → watches). -ce va -ge bilan tugaydigan so‘zlar (face, page, orange) faqat -s oladi, lekin baribir /ɪz/ eshitiladi. Boshqa so‘zlarga /ɪz/ qo‘shmang: books — BITTA bo‘g‘in /bʊks/, “buk-iz” emas. Diqqat: o‘zbek tilida sondan keyin ot birlikda keladi (ikki kitob), shuning uchun “two book” deyish oson. Inglizchada -s albatta kerak: two books.",
        },
        rules: [
          { en: "The -s ending carries meaning: book = one, books = more than one. Never drop it.", ru: "Окончание -s несёт смысл: book — одна, books — несколько. Не теряйте его.", uz: "-s qo‘shimchasi ma’no tashiydi: book — bitta, books — bir nechta. Uni tashlab ketmang." },
          { en: "After numbers, the noun is plural: two brothers, ten minutes, three days.", ru: "После числительных существительное во множественном числе: two brothers, ten minutes, three days.", uz: "Sonlardan keyin ot ko‘plikda keladi: two brothers, ten minutes, three days." },
          { en: "he/she/it verbs follow the same sound rule: she works /s/, he plays /z/, she watches /ɪz/.", ru: "Глаголы с he/she/it подчиняются тому же правилу: she works /s/, he plays /z/, she watches /ɪz/.", uz: "he/she/it bilan fe’llar ham shu qoidaga bo‘ysunadi: she works /s/, he plays /z/, she watches /ɪz/." },
        ],
      },
      {
        t: "examples",
        items: [
          {
            en: "I have two cats.", tr: { ru: "У меня две кошки.", uz: "Mening ikkita mushugim bor." }, hl: "cats",
            note: { en: "t is voiceless → /s/: /kæts/.", ru: "t — глухой → /s/: /kæts/.", uz: "t — jarangsiz → /s/: /kæts/." },
          },
          {
            en: "My sister has three dogs.", tr: { ru: "У моей сестры три собаки.", uz: "Opamning uchta iti bor." }, hl: "dogs",
            note: { en: "g is voiced → /z/: /dɒɡz/, not “doks”.", ru: "g — звонкий → /z/: /dɒɡz/, а не «докс».", uz: "g — jarangli → /z/: /dɒɡz/, “doks” emas." },
          },
          {
            en: "The buses in Tashkent are blue.", tr: { ru: "Автобусы в Ташкенте синие.", uz: "Toshkentdagi avtobuslar ko‘k rangda." }, hl: "buses",
            note: { en: "s + es → an extra syllable: BUS-iz.", ru: "s + es → лишний слог: BUS-iz.", uz: "s + es → qo‘shimcha bo‘g‘in: BUS-iz." },
          },
          { en: "He works in a bank.", tr: { ru: "Он работает в банке.", uz: "U bankda ishlaydi." }, hl: "works" },
          { en: "She plays the piano every evening.", tr: { ru: "Она играет на пианино каждый вечер.", uz: "U har kuni kechqurun pianino chaladi." }, hl: "plays" },
          { en: "Aziz watches football on TV.", tr: { ru: "Азиз смотрит футбол по телевизору.", uz: "Aziz televizorda futbol ko‘radi." }, hl: "watches" },
          { en: "Madina washes the dishes after dinner.", tr: { ru: "Мадина моет посуду после ужина.", uz: "Madina kechki ovqatdan keyin idishlarni yuvadi." }, hl: "washes the dishes" },
          { en: "This is Tom's bag.", tr: { ru: "Это сумка Тома.", uz: "Bu Tomning sumkasi." }, hl: "Tom's" },
          { en: "That's Mark's car.", tr: { ru: "Это машина Марка.", uz: "Bu Markning mashinasi." }, hl: "Mark's" },
          { en: "Alex's phone is new.", tr: { ru: "Телефон Алекса новый.", uz: "Aleksning telefoni yangi." }, hl: "Alex's" },
          {
            en: "These oranges are very sweet.", tr: { ru: "Эти апельсины очень сладкие.", uz: "Bu apelsinlar juda shirin." }, hl: "oranges",
            note: { en: "Spelling -ges, but sound /ɪz/: /ˈɒrɪndʒɪz/.", ru: "Пишется -ges, но звучит /ɪz/: /ˈɒrɪndʒɪz/.", uz: "-ges deb yoziladi, lekin /ɪz/ eshitiladi: /ˈɒrɪndʒɪz/." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "cats", ipa: "/kæts/", pos: "noun (plural)", def: { en: "more than one cat; ending /s/", ru: "несколько кошек; окончание /s/", uz: "bir nechta mushuk; qo‘shimcha /s/" }, tr: { ru: "кошки", uz: "mushuklar" }, ex: "Our cats sleep on the sofa.", exTr: { ru: "Наши кошки спят на диване.", uz: "Mushuklarimiz divanda uxlaydi." } },
          { w: "books", ipa: "/bʊks/", pos: "noun (plural)", def: { en: "more than one book; ONE syllable, ending /s/", ru: "несколько книг; ОДИН слог, окончание /s/", uz: "bir nechta kitob; BITTA bo‘g‘in, qo‘shimcha /s/" }, tr: { ru: "книги", uz: "kitoblar" }, ex: "I have ten English books.", exTr: { ru: "У меня десять английских книг.", uz: "Menda o‘nta inglizcha kitob bor." } },
          { w: "dogs", ipa: "/dɒɡz/", pos: "noun (plural)", def: { en: "more than one dog; ending /z/ with a buzz", ru: "несколько собак; звонкое окончание /z/", uz: "bir nechta it; jarangli qo‘shimcha /z/" }, tr: { ru: "собаки", uz: "itlar" }, ex: "The dogs play in the park.", exTr: { ru: "Собаки играют в парке.", uz: "Itlar bog‘da o‘ynaydi." } },
          { w: "pens", ipa: "/penz/", pos: "noun (plural)", def: { en: "more than one pen; n is voiced → /z/", ru: "несколько ручек; n звонкий → /z/", uz: "bir nechta ruchka; n jarangli → /z/" }, tr: { ru: "ручки", uz: "ruchkalar" }, ex: "Can I have two pens, please?", exTr: { ru: "Можно мне две ручки?", uz: "Menga ikkita ruchka bera olasizmi?" } },
          { w: "days", ipa: "/deɪz/", pos: "noun (plural)", def: { en: "more than one day; after a vowel → /z/", ru: "несколько дней; после гласного → /z/", uz: "bir necha kun; unlidan keyin → /z/" }, tr: { ru: "дни", uz: "kunlar" }, ex: "There are seven days in a week.", exTr: { ru: "В неделе семь дней.", uz: "Haftada yetti kun bor." } },
          { w: "buses", ipa: "/ˈbʌsɪz/", pos: "noun (plural)", def: { en: "more than one bus; two syllables, ending /ɪz/", ru: "несколько автобусов; два слога, окончание /ɪz/", uz: "bir nechta avtobus; ikki bo‘g‘in, qo‘shimcha /ɪz/" }, tr: { ru: "автобусы", uz: "avtobuslar" }, ex: "The buses are full in the morning.", exTr: { ru: "Утром автобусы полные.", uz: "Ertalab avtobuslar to‘la bo‘ladi." } },
          { w: "boxes", ipa: "/ˈbɒksɪz/", pos: "noun (plural)", def: { en: "more than one box; x + es → /ɪz/", ru: "несколько коробок; x + es → /ɪz/", uz: "bir nechta quti; x + es → /ɪz/" }, tr: { ru: "коробки", uz: "qutilar" }, ex: "Put the boxes in the car.", exTr: { ru: "Положи коробки в машину.", uz: "Qutilarni mashinaga qo‘y." } },
          { w: "oranges", ipa: "/ˈɒrɪndʒɪz/", pos: "noun (plural)", def: { en: "more than one orange; -ge + s → /ɪz/", ru: "несколько апельсинов; -ge + s → /ɪz/", uz: "bir nechta apelsin; -ge + s → /ɪz/" }, tr: { ru: "апельсины", uz: "apelsinlar" }, ex: "We buy oranges at the market.", exTr: { ru: "Мы покупаем апельсины на рынке.", uz: "Biz bozordan apelsin olamiz." } },
          { w: "works", ipa: "/wɜːks/", pos: "verb (he/she/it)", def: { en: "he/she/it form of work; ending /s/", ru: "форма work для he/she/it; окончание /s/", uz: "work fe’lining he/she/it shakli; qo‘shimcha /s/" }, tr: { ru: "работает", uz: "ishlaydi" }, ex: "My mother works at a school.", exTr: { ru: "Моя мама работает в школе.", uz: "Onam maktabda ishlaydi." } },
          { w: "plays", ipa: "/pleɪz/", pos: "verb (he/she/it)", def: { en: "he/she/it form of play; ending /z/", ru: "форма play для he/she/it; окончание /z/", uz: "play fe’lining he/she/it shakli; qo‘shimcha /z/" }, tr: { ru: "играет", uz: "o‘ynaydi" }, ex: "Timur plays chess with his grandfather.", exTr: { ru: "Тимур играет в шахматы с дедушкой.", uz: "Timur bobosi bilan shaxmat o‘ynaydi." } },
          { w: "watches", ipa: "/ˈwɒtʃɪz/", pos: "verb (he/she/it)", def: { en: "he/she/it form of watch; ch + es → /ɪz/", ru: "форма watch для he/she/it; ch + es → /ɪz/", uz: "watch fe’lining he/she/it shakli; ch + es → /ɪz/" }, tr: { ru: "смотрит", uz: "tomosha qiladi" }, ex: "Olga watches films in English.", exTr: { ru: "Ольга смотрит фильмы на английском.", uz: "Olga inglizcha film ko‘radi." } },
          { w: "washes", ipa: "/ˈwɒʃɪz/", pos: "verb (he/she/it)", def: { en: "he/she/it form of wash; sh + es → /ɪz/", ru: "форма wash для he/she/it; sh + es → /ɪz/", uz: "wash fe’lining he/she/it shakli; sh + es → /ɪz/" }, tr: { ru: "моет", uz: "yuvadi" }, ex: "He washes his car on Sundays.", exTr: { ru: "Он моет машину по воскресеньям.", uz: "U yakshanba kunlari mashinasini yuvadi." } },
        ],
      },
      {
        t: "listen",
        title: "Aziz's family",
        intro: {
          en: "Listen to Aziz. He talks about his family. Listen for the -s endings: /s/, /z/ or /ɪz/?",
          ru: "Послушайте Азиза. Он рассказывает о своей семье. Обратите внимание на окончания -s: /s/, /z/ или /ɪz/?",
          uz: "Azizni tinglang. U oilasi haqida gapiradi. -s qo‘shimchalariga e’tibor bering: /s/, /z/ yoki /ɪz/?",
        },
        lines: [
          { who: "Aziz", voice: "m", text: "My name is Aziz. I live in Samarkand with my parents and my two sisters.", tr: { ru: "Меня зовут Азиз. Я живу в Самарканде с родителями и двумя сёстрами.", uz: "Mening ismim Aziz. Men Samarqandda ota-onam va ikki singlim bilan yashayman." } },
          { who: "Aziz", voice: "m", text: "My father works at a hospital. He starts at seven.", tr: { ru: "Мой папа работает в больнице. Он начинает в семь.", uz: "Otam kasalxonada ishlaydi. U soat yettida ishni boshlaydi." } },
          { who: "Aziz", voice: "m", text: "My mother teaches maths at a school near our house.", tr: { ru: "Моя мама преподаёт математику в школе рядом с нашим домом.", uz: "Onam uyimiz yaqinidagi maktabda matematikadan dars beradi." } },
          { who: "Aziz", voice: "m", text: "Dilnoza is fourteen. She loves dogs and plays the guitar.", tr: { ru: "Дилнозе четырнадцать. Она любит собак и играет на гитаре.", uz: "Dilnoza o‘n to‘rt yoshda. U itlarni yaxshi ko‘radi va gitara chaladi." } },
          { who: "Aziz", voice: "m", text: "Lola is six. She watches cartoons and eats a lot of oranges.", tr: { ru: "Лоле шесть. Она смотрит мультики и ест много апельсинов.", uz: "Lola olti yoshda. U multfilm ko‘radi va juda ko‘p apelsin yeydi." } },
          { who: "Aziz", voice: "m", text: "And me? I like football. I have three balls and two old bikes.", tr: { ru: "А я? Я люблю футбол. У меня три мяча и два старых велосипеда.", uz: "Men-chi? Men futbolni yaxshi ko‘raman. Menda uchta to‘p va ikkita eski velosiped bor." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I have two brother.", right: "I have two brothers.",
            why: { en: "After a number, the noun needs -s. In Uzbek we say “ikki aka” (no plural), but English needs brothers /ˈbrʌðəz/.", ru: "После числа существительное получает -s: two brothers /ˈbrʌðəz/. Не теряйте окончание.", uz: "O‘zbekchada “ikki aka” deymiz (ko‘plik qo‘shimchasisiz), lekin inglizchada sondan keyin -s kerak: two brothers /ˈbrʌðəz/." },
          },
          {
            wrong: "She work in a shop.", right: "She works in a shop.",
            why: { en: "With he/she/it the verb takes -s. Here k is voiceless, so you hear /s/: /wɜːks/.", ru: "С he/she/it глагол получает -s. k — глухой, поэтому слышно /s/: /wɜːks/.", uz: "he/she/it bilan fe’l -s oladi. k jarangsiz, shuning uchun /s/ eshitiladi: /wɜːks/." },
          },
          {
            wrong: "dogs said as /dɒks/", right: "dogs said as /dɒɡz/",
            why: { en: "Keep the buzz! g and s are both voiced here: /ɡz/.", ru: "В русском конечные звонкие оглушаются, но в английском нельзя: dogs звучит /dɒɡz/ с вибрацией.", uz: "Jaranglilikni saqlang! Bu yerda g ham, s ham jarangli: /ɡz/." },
          },
          {
            wrong: "books said as /ˈbʊkɪz/", right: "books said as /bʊks/",
            why: { en: "/ɪz/ comes only after s, z, sh, ch, j. After k just add /s/ — one syllable.", ru: "/ɪz/ бывает только после s, z, sh, ch, j. После k просто /s/ — один слог.", uz: "/ɪz/ faqat s, z, sh, ch, j dan keyin keladi. k dan keyin shunchaki /s/ — bitta bo‘g‘in." },
          },
          {
            wrong: "He washs his hands.", right: "He washes his hands.",
            why: { en: "After sh, write -es and say /ɪz/: washes /ˈwɒʃɪz/.", ru: "После sh пишем -es и произносим /ɪz/: washes /ˈwɒʃɪz/.", uz: "sh dan keyin -es yoziladi va /ɪz/ aytiladi: washes /ˈwɒʃɪz/." },
          },
          {
            wrong: "This is the bag of Timur.", right: "This is Timur's bag.",
            why: { en: "For people, use 's: Timur's /ˈtɪmʊəz/ — r is voiced, so /z/.", ru: "Для людей используется 's: Timur's — после r звучит /z/. Конструкция «the bag of Timur» — калька с русского.", uz: "Odamlar uchun 's ishlatiladi: Timur's — r dan keyin /z/ eshitiladi. “the bag of Timur” — o‘zbekchadan so‘zma-so‘z tarjima." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-s-endings-e1", kind: "mc", instr: CHOOSE,
          prompt: "Which ending do you hear in “cats”?",
          options: ["/s/", "/z/", "/ɪz/"], answer: 0,
          hint: { en: "The last sound before -s is t. Is it voiced?", ru: "Последний звук перед -s — t. Он звонкий?", uz: "-s dan oldingi tovush — t. U jaranglimi?" },
          why: { en: "t is voiceless, so the ending is voiceless too: /kæts/.", ru: "t — глухой, поэтому окончание тоже глухое: /kæts/.", uz: "t jarangsiz, shuning uchun qo‘shimcha ham jarangsiz: /kæts/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-s-endings-e2", kind: "listen", instr: LISTEN,
          say: "dogs", prompt: "Which word do you hear?",
          options: ["dog", "dogs"], answer: 1,
          wrong: { 0: { en: "Listen again for the buzzing /z/ at the end.", ru: "Послушайте ещё раз: в конце есть звонкое /z/.", uz: "Yana tinglang: oxirida jarangli /z/ bor." } },
          hint: { en: "Is there a buzz at the end?", ru: "Есть ли в конце жужжащий звук?", uz: "Oxirida g‘ung‘illagan tovush bormi?" },
          why: { en: "You hear /dɒɡz/: the plural with a voiced /z/.", ru: "Звучит /dɒɡz/ — множественное число со звонким /z/.", uz: "/dɒɡz/ eshitiladi — jarangli /z/ bilan ko‘plik shakli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-s-endings-e3", kind: "listen", instr: LISTEN,
          say: "He works in Tashkent.", prompt: "What do you hear?",
          options: ["He work in Tashkent.", "He works in Tashkent."], answer: 1,
          wrong: { 0: { en: "There is a short /s/ after work: /wɜːks/.", ru: "После work есть короткое /s/: /wɜːks/.", uz: "work dan keyin qisqa /s/ bor: /wɜːks/." } },
          hint: { en: "Listen to the end of the verb.", ru: "Слушайте конец глагола.", uz: "Fe’lning oxiriga quloq soling." },
          why: { en: "He works — he/she/it + verb-s, with a quiet /s/ after k.", ru: "He works — he/she/it + глагол с -s, после k звучит глухое /s/.", uz: "He works — he/she/it + -s li fe’l, k dan keyin jarangsiz /s/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-s-endings-e4", kind: "listen", instr: LISTEN,
          say: "buses", prompt: "How many syllables do you hear?",
          options: ["one: bus", "two: bus-es", "three: bus-es-es"], answer: 1,
          hint: { en: "After s we add a new syllable.", ru: "После s добавляется новый слог.", uz: "s dan keyin yangi bo‘g‘in qo‘shiladi." },
          why: { en: "buses = BUS + /ɪz/ — two syllables: /ˈbʌsɪz/.", ru: "buses = BUS + /ɪz/ — два слога: /ˈbʌsɪz/.", uz: "buses = BUS + /ɪz/ — ikki bo‘g‘in: /ˈbʌsɪz/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-s-endings-e5", kind: "match",
          instr: { en: "Match the word with its -s sound.", ru: "Соедините слово со звуком его окончания -s.", uz: "So‘zni -s qo‘shimchasi tovushi bilan moslang." },
          pairs: [
            { en: "books", m: { en: "/s/ — after k (no buzz)", ru: "/s/ — после k (глухой)", uz: "/s/ — k dan keyin (jarangsiz)" } },
            { en: "pens", m: { en: "/z/ — after n (buzz)", ru: "/z/ — после n (звонкий)", uz: "/z/ — n dan keyin (jarangli)" } },
            { en: "days", m: { en: "/z/ — after a vowel", ru: "/z/ — после гласного", uz: "/z/ — unlidan keyin" } },
            { en: "boxes", m: { en: "/ɪz/ — after x, extra syllable", ru: "/ɪz/ — после x, лишний слог", uz: "/ɪz/ — x dan keyin, qo‘shimcha bo‘g‘in" } },
          ],
          hint: { en: "Look at the last sound before -s.", ru: "Смотрите на последний звук перед -s.", uz: "-s dan oldingi oxirgi tovushga qarang." },
          why: { en: "k → /s/; n and vowels → /z/; x (= /ks/) → /ɪz/.", ru: "k → /s/; n и гласные → /z/; x (= /ks/) → /ɪz/.", uz: "k → /s/; n va unlilar → /z/; x (= /ks/) → /ɪz/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-s-endings-e6", kind: "multi",
          instr: { en: "Choose all the words that end in /ɪz/.", ru: "Выберите все слова, которые заканчиваются на /ɪz/.", uz: "/ɪz/ bilan tugaydigan barcha so‘zlarni tanlang." },
          prompt: "Which words have an extra syllable /ɪz/?",
          options: ["watches", "oranges", "cups", "pages", "plays"], answer: [0, 1, 3],
          hint: { en: "Look for ch, sh, s, x, or -ce/-ge before the s.", ru: "Ищите ch, sh, s, x или -ce/-ge перед s.", uz: "s dan oldin ch, sh, s, x yoki -ce/-ge bormi, qarang." },
          why: { en: "watches (ch), oranges (ge), pages (ge) → /ɪz/. cups → /s/, plays → /z/.", ru: "watches (ch), oranges (ge), pages (ge) → /ɪz/. cups → /s/, plays → /z/.", uz: "watches (ch), oranges (ge), pages (ge) → /ɪz/. cups → /s/, plays → /z/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-s-endings-e7", kind: "multi",
          instr: { en: "Choose all the words that end in /s/.", ru: "Выберите все слова, которые заканчиваются на /s/.", uz: "/s/ bilan tugaydigan barcha so‘zlarni tanlang." },
          prompt: "Which words end in a quiet /s/ (no buzz)?",
          options: ["shops", "bags", "laughs", "streets", "trees"], answer: [0, 2, 3],
          hint: { en: "Voiceless before -s: p, t, k, f (gh = /f/ in laugh).", ru: "Глухие перед -s: p, t, k, f (gh = /f/ в laugh).", uz: "-s dan oldin jarangsizlar: p, t, k, f (laugh da gh = /f/)." },
          why: { en: "shops (p), laughs (/f/), streets (t) → /s/. bags (g) and trees (vowel) → /z/.", ru: "shops (p), laughs (/f/), streets (t) → /s/. bags (g) и trees (гласный) → /z/.", uz: "shops (p), laughs (/f/), streets (t) → /s/. bags (g) va trees (unli) → /z/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-s-endings-e8", kind: "fill", instr: FILL_VERB,
          prompt: "My brother ___ (wash) his car every Sunday.",
          answer: ["washes"],
          tr: { ru: "Мой брат моет машину каждое воскресенье.", uz: "Akam har yakshanba mashinasini yuvadi." },
          hint: { en: "he + verb ending in sh → -es.", ru: "he + глагол на sh → -es.", uz: "he + sh bilan tugaydigan fe’l → -es." },
          why: { en: "washes — write -es after sh and say /ɪz/: /ˈwɒʃɪz/.", ru: "washes — после sh пишем -es и говорим /ɪz/: /ˈwɒʃɪz/.", uz: "washes — sh dan keyin -es yoziladi, /ɪz/ aytiladi: /ˈwɒʃɪz/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-s-endings-e9", kind: "fill", instr: FILL_VERB,
          prompt: "Anna ___ (watch) films in English at the weekend.",
          answer: ["watches"],
          tr: { ru: "Анна смотрит фильмы на английском по выходным.", uz: "Anna dam olish kunlari inglizcha film ko‘radi." },
          hint: { en: "she + verb ending in ch → -es.", ru: "she + глагол на ch → -es.", uz: "she + ch bilan tugaydigan fe’l → -es." },
          why: { en: "watches /ˈwɒtʃɪz/ — two syllables.", ru: "watches /ˈwɒtʃɪz/ — два слога.", uz: "watches /ˈwɒtʃɪz/ — ikki bo‘g‘in." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-s-endings-e10", kind: "fill",
          instr: { en: "Write the plural of the word in brackets.", ru: "Напишите множественное число слова в скобках.", uz: "Qavs ichidagi so‘zning ko‘plik shaklini yozing." },
          prompt: "We have three ___ (class) on Monday.",
          answer: ["classes"],
          tr: { ru: "В понедельник у нас три урока.", uz: "Dushanba kuni bizda uchta dars bor." },
          hint: { en: "The word ends in ss.", ru: "Слово заканчивается на ss.", uz: "So‘z ss bilan tugaydi." },
          why: { en: "class → classes /ˈklɑːsɪz/: -es after s, extra syllable /ɪz/.", ru: "class → classes /ˈklɑːsɪz/: после s пишем -es, лишний слог /ɪz/.", uz: "class → classes /ˈklɑːsɪz/: s dan keyin -es, qo‘shimcha bo‘g‘in /ɪz/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-s-endings-e11", kind: "fix", instr: FIX,
          sentence: "Timur has two sister and one brother.", at: 3, answer: ["sisters"],
          hint: { en: "Look at the word after the number two.", ru: "Посмотрите на слово после числа two.", uz: "two sonidan keyingi so‘zga qarang." },
          why: { en: "two + plural noun: two sisters /ˈsɪstəz/. one brother stays singular.", ru: "two + существительное во мн. числе: two sisters /ˈsɪstəz/. one brother — единственное число.", uz: "two + ko‘plikdagi ot: two sisters /ˈsɪstəz/. one brother birlikda qoladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-s-endings-e12", kind: "fix", instr: FIX,
          sentence: "My father work at a hospital.", at: 2, answer: ["works"],
          hint: { en: "my father = he.", ru: "my father = he.", uz: "my father = he." },
          why: { en: "he/she/it + verb-s: My father works /wɜːks/ at a hospital.", ru: "he/she/it + глагол с -s: My father works /wɜːks/ at a hospital.", uz: "he/she/it + -s li fe’l: My father works /wɜːks/ at a hospital." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-s-endings-e13", kind: "listen", instr: LISTEN,
          say: "Dilnoza is fourteen. She loves dogs and plays the guitar.",
          prompt: "What does Dilnoza play?",
          options: ["the piano", "the guitar", "football"], answer: 1,
          hint: { en: "Listen for “plays the…”.", ru: "Слушайте «plays the…».", uz: "“plays the…” ni tinglang." },
          why: { en: "She plays the guitar. Football is Aziz's hobby.", ru: "Она играет на гитаре. Футбол — хобби Азиза.", uz: "U gitara chaladi. Futbol — Azizning sevimli mashg‘uloti." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-s-endings-e14", kind: "listen", instr: LISTEN,
          say: "And me? I like football. I have three balls and two old bikes.",
          prompt: "How many bikes does Aziz have?",
          options: ["one", "two", "three"], answer: 1,
          wrong: { 2: { en: "Three is the number of balls.", ru: "Три — это количество мячей.", uz: "Uchta — bu to‘plar soni." } },
          hint: { en: "Listen for “bikes /baɪks/”.", ru: "Слушайте слово bikes /baɪks/.", uz: "bikes /baɪks/ so‘zini tinglang." },
          why: { en: "three balls /bɔːlz/ and two old bikes /baɪks/.", ru: "three balls /bɔːlz/ и two old bikes /baɪks/.", uz: "three balls /bɔːlz/ va two old bikes /baɪks/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-s-endings-e15", kind: "dict", instr: DICT,
          say: "She watches cartoons and eats oranges.",
          answer: ["She watches cartoons and eats oranges."],
          hint: { en: "Six words. Three different -s sounds!", ru: "Шесть слов. Три разных звука -s!", uz: "Olti so‘z. Uch xil -s tovushi!" },
          why: { en: "watches /ɪz/, cartoons /z/, eats /s/, oranges /ɪz/.", ru: "watches /ɪz/, cartoons /z/, eats /s/, oranges /ɪz/.", uz: "watches /ɪz/, cartoons /z/, eats /s/, oranges /ɪz/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-s-endings-e16", kind: "dict", instr: DICT,
          say: "Tom's dogs play in the garden.",
          answer: ["Tom's dogs play in the garden.", "Toms dogs play in the garden."],
          hint: { en: "Whose dogs? Don't forget the apostrophe.", ru: "Чьи собаки? Не забудьте апостроф.", uz: "Kimning itlari? Apostrofni unutmang." },
          why: { en: "Tom's /tɒmz/ and dogs /dɒɡz/ — both /z/ after voiced sounds.", ru: "Tom's /tɒmz/ и dogs /dɒɡz/ — оба /z/ после звонких.", uz: "Tom's /tɒmz/ va dogs /dɒɡz/ — ikkalasi ham jaranglidan keyin /z/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-s-endings-e17", kind: "order", instr: ORDER,
          words: ["He", "washes", "his", "hands."], extra: ["wash"],
          tr: { ru: "Он моет руки.", uz: "U qo‘lini yuvadi." },
          hint: { en: "he needs the -es form. One word is extra.", ru: "С he нужна форма на -es. Одно слово лишнее.", uz: "he bilan -es li shakl kerak. Bitta so‘z ortiqcha." },
          why: { en: "He washes /ˈwɒʃɪz/ his hands /hændz/. “wash” is the form for I/you/we/they.", ru: "He washes /ˈwɒʃɪz/ his hands /hændz/. wash — форма для I/you/we/they.", uz: "He washes /ˈwɒʃɪz/ his hands /hændz/. wash — I/you/we/they uchun shakl." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Touch your throat: feel the buzz on /z/ and no buzz on /s/. Make /ɪz/ a clear extra syllable.",
          ru: "Послушайте и повторите. Положите руку на горло: на /z/ есть вибрация, на /s/ — нет. /ɪz/ произносите как отдельный слог.",
          uz: "Tinglang va takrorlang. Qo‘lingizni tomog‘ingizga qo‘ying: /z/ da titrash bor, /s/ da yo‘q. /ɪz/ ni alohida bo‘g‘in qilib ayting.",
        },
        lines: [
          { voice: "f", text: "Cats, cups, books, shops.", tr: { ru: "/s/ — без вибрации.", uz: "/s/ — titrashsiz." } },
          { voice: "m", text: "Dogs, pens, days, trees.", tr: { ru: "/z/ — с вибрацией.", uz: "/z/ — titrash bilan." } },
          { voice: "f2", text: "Buses, boxes, watches, oranges.", tr: { ru: "/ɪz/ — лишний слог.", uz: "/ɪz/ — qo‘shimcha bo‘g‘in." } },
          { voice: "m2", text: "He works, she plays, and Lola watches TV.", tr: { ru: "Он работает, она играет, а Лола смотрит телевизор.", uz: "U ishlaydi, u o‘ynaydi, Lola esa televizor ko‘radi." } },
          { voice: "f", text: "This is Mark's car, Tom's bag and Alex's phone.", tr: { ru: "Это машина Марка, сумка Тома и телефон Алекса.", uz: "Bu Markning mashinasi, Tomning sumkasi va Aleksning telefoni." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write 5–6 sentences about your family: what each person does every day and what they have. Use at least 8 words with -s endings. After each -s word, write its sound in brackets: (s), (z) or (iz).",
          ru: "Напишите 5–6 предложений о своей семье: что каждый делает каждый день и что у кого есть. Используйте не менее 8 слов с окончанием -s. После каждого такого слова напишите в скобках его звук: (s), (z) или (iz).",
          uz: "Oilangiz haqida 5–6 ta gap yozing: har kim har kuni nima qiladi va kimda nima bor. Kamida 8 ta -s qo‘shimchali so‘z ishlating. Har bir shunday so‘zdan keyin qavs ichida uning tovushini yozing: (s), (z) yoki (iz).",
        },
        tips: [
          { en: "Check the last sound: p t k f th → (s); voiced or vowel → (z); s z sh ch j → (iz).", ru: "Проверьте последний звук: p t k f th → (s); звонкий или гласный → (z); s z sh ch j → (iz).", uz: "Oxirgi tovushni tekshiring: p t k f th → (s); jarangli yoki unli → (z); s z sh ch j → (iz)." },
          { en: "Read your text aloud slowly and say every ending.", ru: "Прочитайте текст вслух медленно и произнесите каждое окончание.", uz: "Matnni sekin ovoz chiqarib o‘qing va har bir qo‘shimchani ayting." },
        ],
        model: "My father works (s) in a bank and drives (z) a white car. My mother teaches (iz) children at a school. My brother plays (z) football and watches (iz) matches (iz) on TV. My sister likes (s) cats (s) and has two pets (s). I have a lot of books (s) and pens (z).",
        modelTr: {
          ru: "Мой папа работает в банке и водит белую машину. Мама учит детей в школе. Брат играет в футбол и смотрит матчи по телевизору. Сестра любит кошек, у неё два питомца. У меня много книг и ручек.",
          uz: "Otam bankda ishlaydi va oq mashina haydaydi. Onam maktabda bolalarga dars beradi. Akam futbol o‘ynaydi va televizorda o‘yinlarni ko‘radi. Singlim mushuklarni yaxshi ko‘radi, uning ikkita uy hayvoni bor. Menda ko‘p kitob va ruchka bor.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-s-endings-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which word ends in /ɪz/?",
        options: ["cups", "boxes", "pens"], answer: 1,
        hint: { en: "Which word gets an extra syllable?", ru: "В каком слове появляется лишний слог?", uz: "Qaysi so‘zda qo‘shimcha bo‘g‘in paydo bo‘ladi?" },
        why: { en: "boxes /ˈbɒksɪz/ — x + es. cups → /s/, pens → /z/.", ru: "boxes /ˈbɒksɪz/ — x + es. cups → /s/, pens → /z/.", uz: "boxes /ˈbɒksɪz/ — x + es. cups → /s/, pens → /z/." },
      },
      {
        id: "a1-s-endings-q2", kind: "listen", instr: LISTEN,
        say: "bikes", prompt: "Which word do you hear?",
        options: ["bike", "bikes"], answer: 1,
        hint: { en: "Is there a short /s/ at the end?", ru: "Есть ли в конце короткое /s/?", uz: "Oxirida qisqa /s/ bormi?" },
        why: { en: "bikes /baɪks/ — plural with /s/ after k.", ru: "bikes /baɪks/ — множественное число, /s/ после k.", uz: "bikes /baɪks/ — ko‘plik, k dan keyin /s/." },
      },
      {
        id: "a1-s-endings-q3", kind: "fill", instr: FILL_VERB,
        prompt: "She ___ (like) tea with lemon.",
        answer: ["likes"],
        tr: { ru: "Она любит чай с лимоном.", uz: "U limonli choyni yoqtiradi." },
        hint: { en: "she + verb-s.", ru: "she + глагол с -s.", uz: "she + -s li fe’l." },
        why: { en: "likes /laɪks/ — k is voiceless, so /s/.", ru: "likes /laɪks/ — k глухой, поэтому /s/.", uz: "likes /laɪks/ — k jarangsiz, shuning uchun /s/." },
      },
      {
        id: "a1-s-endings-q4", kind: "mc", instr: CHOOSE,
        prompt: "How do we say “dogs”?",
        options: ["/dɒɡs/ — with a quiet s", "/dɒɡz/ — with a buzzing z", "/ˈdɒɡɪz/ — with an extra syllable"], answer: 1,
        hint: { en: "g is voiced.", ru: "g — звонкий.", uz: "g — jarangli." },
        why: { en: "After a voiced g the ending is voiced: /dɒɡz/.", ru: "После звонкого g окончание тоже звонкое: /dɒɡz/.", uz: "Jarangli g dan keyin qo‘shimcha ham jarangli: /dɒɡz/." },
      },
      {
        id: "a1-s-endings-q5", kind: "fix", instr: FIX,
        sentence: "Dilnoza watch cartoons every day.", at: 1, answer: ["watches"],
        hint: { en: "Dilnoza = she.", ru: "Dilnoza = she.", uz: "Dilnoza = she." },
        why: { en: "she + watch → watches /ˈwɒtʃɪz/.", ru: "she + watch → watches /ˈwɒtʃɪz/.", uz: "she + watch → watches /ˈwɒtʃɪz/." },
      },
    ],
  },
  {
    id: "a1-vowels", level: "a1", unit: "a1-u15", title: "Sounds: /ɪ/–/iː/ and /æ/–/e/",
    mins: 15, skills: ["pronunciation", "listening", "vocabulary"],
    goal: {
      en: "You will be able to hear and say the difference between short /ɪ/ and long /iː/ (ship – sheep) and between /æ/ and /e/ (bad – bed).",
      ru: "Вы научитесь слышать и произносить разницу между коротким /ɪ/ и долгим /iː/ (ship – sheep), а также между /æ/ и /e/ (bad – bed).",
      uz: "Siz qisqa /ɪ/ va cho‘ziq /iː/ (ship – sheep) hamda /æ/ va /e/ (bad – bed) orasidagi farqni eshitish va aytishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Short /ɪ/ and long /iː/", ru: "Короткий /ɪ/ и долгий /iː/", uz: "Qisqa /ɪ/ va cho‘ziq /iː/" },
        body: {
          en: "English has two “i” sounds. Short /ɪ/ is quick and relaxed: ship, sit, live. Long /iː/ is longer and you smile: sheep, seat, leave. If you change the sound, you change the word! Russian and Uzbek have only one “i”, so it sounds in the middle — and English speakers hear the wrong word.",
          ru: "В английском два звука «и». Короткий /ɪ/ — быстрый и расслабленный, немного похож на «ы»: ship, sit, live. Долгий /iː/ — длинный, губы улыбаются: sheep, seat, leave. Поменяли звук — поменяли слово! В русском и узбекском только одно «и», оно звучит посередине, и англичанин слышит не то слово.",
          uz: "Ingliz tilida ikkita “i” tovushi bor. Qisqa /ɪ/ — tez va bo‘shashgan, biroz “i” bilan “ы” orasida: ship, sit, live. Cho‘ziq /iː/ — uzun, lablar jilmayadi: sheep, seat, leave. Tovushni o‘zgartirsangiz — so‘z o‘zgaradi! Rus va o‘zbek tillarida faqat bitta “i” bor, u o‘rtada eshitiladi va inglizlar boshqa so‘zni eshitadi.",
        },
        rules: [
          { en: "/ɪ/ short: ship, sit, live, fish, milk, big — usually the letter i between consonants.", ru: "/ɪ/ короткий: ship, sit, live, fish, milk, big — обычно буква i между согласными.", uz: "/ɪ/ qisqa: ship, sit, live, fish, milk, big — odatda undoshlar orasidagi i harfi." },
          { en: "/iː/ long: sheep, seat, leave, tea, green, these — usually ee, ea, e…e.", ru: "/iː/ долгий: sheep, seat, leave, tea, green, these — обычно ee, ea, e…e.", uz: "/iː/ cho‘ziq: sheep, seat, leave, tea, green, these — odatda ee, ea, e…e." },
          { en: "Careful: ea is sometimes /e/: bread, head, breakfast.", ru: "Осторожно: ea иногда читается /e/: bread, head, breakfast.", uz: "Ehtiyot bo‘ling: ea ba’zan /e/ o‘qiladi: bread, head, breakfast." },
        ],
        pattern: "ship /ɪ/ – sheep /iː/ · live – leave · sit – seat",
      },
      {
        t: "explain",
        head: { en: "/æ/ and /e/: open your mouth", ru: "/æ/ и /e/: откройте рот", uz: "/æ/ va /e/: og‘zingizni oching" },
        body: {
          en: "/e/ is like the vowel in the Russian word «это»: bed, men, set. /æ/ is more open: drop your jaw, open your mouth wide and say something between “a” and “e”: bad, man, sat. Spelling helps: in short words the letter a is usually /æ/ (cat, bag, hat), and e is /e/ (pen, red, ten). But a is NOT /æ/ in car /ɑː/ or name /eɪ/ (magic e).",
          ru: "/e/ похож на «э» в слове «это»: bed, men, set. /æ/ — более открытый: опустите челюсть, широко откройте рот и скажите что-то между «а» и «э»: bad, man, sat. Помогает написание: в коротких словах a обычно /æ/ (cat, bag, hat), а e — /e/ (pen, red, ten). Но a НЕ читается /æ/ в car /ɑː/ и name /eɪ/ (немая e на конце).",
          uz: "/e/ o‘zbekcha “e” ga o‘xshaydi: bed, men, set. /æ/ — ochiqroq: jag‘ingizni tushiring, og‘zingizni keng oching va “a” bilan “e” orasidagi tovushni ayting: bad, man, sat. O‘zbek tilidagi “a” ko‘p so‘zlarda /æ/ ga yaqin — bu sizga yordam beradi, faqat /e/ bilan adashtirmang. Imlo yordam beradi: qisqa so‘zlarda a odatda /æ/ (cat, bag, hat), e esa /e/ (pen, red, ten). Lekin car /ɑː/ va name /eɪ/ (oxiridagi o‘qilmaydigan e) da a /æ/ emas.",
        },
        rules: [
          { en: "/æ/ wide open: bad, man, sat, cat, black, apple.", ru: "/æ/ широко открытый: bad, man, sat, cat, black, apple.", uz: "/æ/ keng ochiq: bad, man, sat, cat, black, apple." },
          { en: "/e/ less open: bed, men, set, pen, ten, red.", ru: "/e/ менее открытый: bed, men, set, pen, ten, red.", uz: "/e/ kamroq ochiq: bed, men, set, pen, ten, red." },
          { en: "man = one person, men = more than one. Only the vowel changes!", ru: "man — один человек, men — несколько. Меняется только гласный!", uz: "man — bitta odam, men — bir nechta. Faqat unli o‘zgaradi!" },
        ],
        pattern: "bad /æ/ – bed /e/ · man – men · sat – set",
      },
      {
        t: "examples",
        items: [
          {
            en: "Look at that big ship!", tr: { ru: "Посмотри на тот большой корабль!", uz: "Anavi katta kemaga qara!" }, hl: "ship",
            note: { en: "Short /ɪ/ — quick and relaxed.", ru: "Короткий /ɪ/ — быстрый и расслабленный.", uz: "Qisqa /ɪ/ — tez va bo‘shashgan." },
          },
          {
            en: "The sheep are in the field.", tr: { ru: "Овцы в поле.", uz: "Qo‘ylar dalada." }, hl: "sheep",
            note: { en: "Long /iː/ — smile and make it longer.", ru: "Долгий /iː/ — улыбнитесь и тяните звук.", uz: "Cho‘ziq /iː/ — jilmaying va tovushni cho‘zing." },
          },
          { en: "I live in Tashkent.", tr: { ru: "Я живу в Ташкенте.", uz: "Men Toshkentda yashayman." }, hl: "live" },
          { en: "We leave at six o'clock.", tr: { ru: "Мы уезжаем в шесть часов.", uz: "Biz soat oltida jo‘naymiz." }, hl: "leave" },
          { en: "Please sit here.", tr: { ru: "Пожалуйста, садитесь сюда.", uz: "Iltimos, shu yerga o‘tiring." }, hl: "sit" },
          { en: "Is this seat free?", tr: { ru: "Это место свободно?", uz: "Bu joy bo‘shmi?" }, hl: "seat" },
          { en: "This apple is bad.", tr: { ru: "Это яблоко испорченное.", uz: "Bu olma aynigan." }, hl: "bad" },
          { en: "My bed is very comfortable.", tr: { ru: "Моя кровать очень удобная.", uz: "Karavotim juda qulay." }, hl: "bed" },
          { en: "That man is my uncle.", tr: { ru: "Тот мужчина — мой дядя.", uz: "Anavi kishi — amakim." }, hl: "man" },
          { en: "Those men are doctors.", tr: { ru: "Те мужчины — врачи.", uz: "Anavi kishilar — shifokorlar." }, hl: "men" },
          {
            en: "Yesterday I sat next to Anna.", tr: { ru: "Вчера я сидел рядом с Анной.", uz: "Kecha men Annaning yonida o‘tirdim." }, hl: "sat",
            note: { en: "sat /sæt/ is the past of sit. set /set/ is a different verb: Can you set the table?", ru: "sat /sæt/ — прошедшее время от sit. set /set/ — другой глагол: Can you set the table? (накрыть на стол)", uz: "sat /sæt/ — sit ning o‘tgan zamoni. set /set/ — boshqa fe’l: Can you set the table? (dasturxon tuzamoq)" },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "ship", ipa: "/ʃɪp/", pos: "noun", def: { en: "a big boat; short /ɪ/", ru: "большое судно; короткий /ɪ/", uz: "katta kema; qisqa /ɪ/" }, tr: { ru: "корабль", uz: "kema" }, ex: "The ship goes to Turkey.", exTr: { ru: "Корабль идёт в Турцию.", uz: "Kema Turkiyaga boradi." } },
          { w: "sheep", ipa: "/ʃiːp/", pos: "noun", def: { en: "a farm animal with wool; long /iː/; plural is also sheep", ru: "животное с шерстью; долгий /iː/; мн. число тоже sheep", uz: "junli uy hayvoni; cho‘ziq /iː/; ko‘pligi ham sheep" }, tr: { ru: "овца", uz: "qo‘y" }, ex: "My grandfather has twenty sheep.", exTr: { ru: "У моего дедушки двадцать овец.", uz: "Bobomning yigirmata qo‘yi bor." } },
          { w: "live", ipa: "/lɪv/", pos: "verb", def: { en: "to have your home in a place; short /ɪ/", ru: "жить где-то; короткий /ɪ/", uz: "biror joyda yashamoq; qisqa /ɪ/" }, tr: { ru: "жить", uz: "yashamoq" }, ex: "Where do you live?", exTr: { ru: "Где ты живёшь?", uz: "Qayerda yashaysan?" } },
          { w: "leave", ipa: "/liːv/", pos: "verb", def: { en: "to go away from a place; long /iː/", ru: "уходить, уезжать; долгий /iː/", uz: "ketmoq, tark etmoq; cho‘ziq /iː/" }, tr: { ru: "уходить, уезжать", uz: "ketmoq" }, ex: "I leave home at eight.", exTr: { ru: "Я выхожу из дома в восемь.", uz: "Men uydan soat sakkizda chiqaman." } },
          { w: "sit", ipa: "/sɪt/", pos: "verb", def: { en: "to be on a chair; short /ɪ/", ru: "сидеть, садиться; короткий /ɪ/", uz: "o‘tirmoq; qisqa /ɪ/" }, tr: { ru: "сидеть", uz: "o‘tirmoq" }, ex: "Sit down, please.", exTr: { ru: "Садитесь, пожалуйста.", uz: "O‘tiring, iltimos." } },
          { w: "seat", ipa: "/siːt/", pos: "noun", def: { en: "a place to sit, e.g. on a bus; long /iː/", ru: "место для сидения, например в автобусе; долгий /iː/", uz: "o‘tiradigan joy, masalan avtobusda; cho‘ziq /iː/" }, tr: { ru: "место, сиденье", uz: "o‘rindiq" }, ex: "This is my seat.", exTr: { ru: "Это моё место.", uz: "Bu mening o‘rnim." } },
          { w: "bad", ipa: "/bæd/", pos: "adjective", def: { en: "not good; open /æ/", ru: "не хороший; открытый /æ/", uz: "yaxshi emas; ochiq /æ/" }, tr: { ru: "плохой", uz: "yomon" }, ex: "The weather is bad today.", exTr: { ru: "Сегодня плохая погода.", uz: "Bugun havo yomon." } },
          { w: "bed", ipa: "/bed/", pos: "noun", def: { en: "you sleep in it; /e/", ru: "в ней спят; /e/", uz: "unda uxlanadi; /e/" }, tr: { ru: "кровать", uz: "karavot" }, ex: "I go to bed at ten.", exTr: { ru: "Я ложусь спать в десять.", uz: "Men soat o‘nda uxlashga yotaman." } },
          { w: "man", ipa: "/mæn/", pos: "noun", def: { en: "one adult male person; open /æ/", ru: "один взрослый мужчина; открытый /æ/", uz: "bitta katta yoshli erkak; ochiq /æ/" }, tr: { ru: "мужчина", uz: "erkak, kishi" }, ex: "A man is at the door.", exTr: { ru: "У двери мужчина.", uz: "Eshik oldida bir kishi turibdi." } },
          { w: "men", ipa: "/men/", pos: "noun (plural)", def: { en: "more than one man; /e/", ru: "несколько мужчин; /e/", uz: "bir nechta erkak; /e/" }, tr: { ru: "мужчины", uz: "erkaklar" }, ex: "Three men work in the shop.", exTr: { ru: "В магазине работают трое мужчин.", uz: "Do‘konda uchta erkak ishlaydi." } },
          { w: "sat", ipa: "/sæt/", pos: "verb (past)", def: { en: "past of sit; open /æ/", ru: "прошедшее время от sit; открытый /æ/", uz: "sit ning o‘tgan zamoni; ochiq /æ/" }, tr: { ru: "сидел", uz: "o‘tirdi" }, ex: "She sat by the window.", exTr: { ru: "Она сидела у окна.", uz: "U deraza yonida o‘tirdi." } },
          { w: "set", ipa: "/set/", pos: "verb", def: { en: "to put things ready, e.g. set the table; /e/", ru: "приготовить, расставить: set the table — накрыть на стол; /e/", uz: "tayyorlab qo‘ymoq: set the table — dasturxon tuzamoq; /e/" }, tr: { ru: "накрывать, ставить", uz: "tuzamoq, qo‘ymoq" }, ex: "Can you set the table, please?", exTr: { ru: "Накроешь на стол, пожалуйста?", uz: "Dasturxon tuzab qo‘ya olasanmi?" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Tom", voice: "m", text: "Excuse me, is this seat free?", tr: { ru: "Извините, это место свободно?", uz: "Kechirasiz, bu joy bo‘shmi?" } },
          { who: "Madina", voice: "f", text: "Yes, please sit down.", tr: { ru: "Да, садитесь, пожалуйста.", uz: "Ha, o‘tiring, iltimos." } },
          { who: "Tom", voice: "m", text: "Thanks. Do you live in Samarkand?", tr: { ru: "Спасибо. Вы живёте в Самарканде?", uz: "Rahmat. Siz Samarqandda yashaysizmi?" } },
          { who: "Madina", voice: "f", text: "No, I live in Tashkent. I leave Samarkand every Friday.", tr: { ru: "Нет, я живу в Ташкенте. Я уезжаю из Самарканда каждую пятницу.", uz: "Yo‘q, men Toshkentda yashayman. Har juma Samarqanddan jo‘nab ketaman." } },
          { who: "Tom", voice: "m", text: "Look! There are sheep in that field!", tr: { ru: "Смотрите! В том поле овцы!", uz: "Qarang! Anavi dalada qo‘ylar bor!" } },
          { who: "Madina", voice: "f", text: "Yes, and a man with a big black hat.", tr: { ru: "Да, и мужчина в большой чёрной шляпе.", uz: "Ha, katta qora shlyapali bir kishi ham bor." } },
          { who: "Tom", voice: "m", text: "Is he a farmer?", tr: { ru: "Он фермер?", uz: "U fermermi?" } },
          { who: "Madina", voice: "f", text: "I think so. It's not a bad life!", tr: { ru: "Думаю, да. Неплохая жизнь!", uz: "Shunday bo‘lsa kerak. Yomon hayot emas!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Is this sit free?", right: "Is this seat free?",
            why: { en: "sit /sɪt/ is a verb; the place is a seat /siːt/ — make the vowel long.", ru: "sit /sɪt/ — глагол «сидеть»; место — seat /siːt/ с долгим гласным.", uz: "sit /sɪt/ — “o‘tirmoq” fe’li; joy esa seat /siːt/ — cho‘ziq unli bilan." },
          },
          {
            wrong: "I want to live now. (= go away)", right: "I want to leave now.",
            why: { en: "live /lɪv/ = have a home; leave /liːv/ = go away. A short vowel changes the meaning.", ru: "live /lɪv/ — жить; leave /liːv/ — уходить. Короткий гласный меняет смысл.", uz: "live /lɪv/ — yashamoq; leave /liːv/ — ketmoq. Qisqa unli ma’noni o‘zgartiradi." },
          },
          {
            wrong: "Two man are here.", right: "Two men are here.",
            why: { en: "The plural of man is men /men/. Only the vowel changes: /æ/ → /e/.", ru: "Множественное число от man — men /men/. Меняется только гласный: /æ/ → /e/.", uz: "man ning ko‘pligi — men /men/. Faqat unli o‘zgaradi: /æ/ → /e/." },
          },
          {
            wrong: "I sleep in a bad.", right: "I sleep in a bed.",
            why: { en: "bed /bed/ is for sleeping; bad /bæd/ means “not good”. Don't open the mouth too wide for bed.", ru: "bed /bed/ — кровать; bad /bæd/ — «плохой». Для bed не открывайте рот слишком широко.", uz: "bed /bed/ — karavot; bad /bæd/ — “yomon”. bed uchun og‘izni juda keng ochmang." },
          },
          {
            wrong: "bread said as /briːd/", right: "bread said as /bred/",
            why: { en: "ea is usually /iː/ (tea, eat), but in bread, head and breakfast it is short /e/.", ru: "ea обычно /iː/ (tea, eat), но в bread, head и breakfast — короткий /e/.", uz: "ea odatda /iː/ (tea, eat), lekin bread, head va breakfast da qisqa /e/." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-vowels-e1", kind: "listen", instr: LISTEN,
          say: "ship", prompt: "Which word do you hear?",
          options: ["ship", "sheep"], answer: 0,
          wrong: { 1: { en: "sheep has a long, smiling /iː/. This sound was short.", ru: "В sheep долгий /iː/ с улыбкой. Этот звук был коротким.", uz: "sheep da cho‘ziq, jilmaygan /iː/ bor. Bu tovush qisqa edi." } },
          hint: { en: "Short or long?", ru: "Короткий или долгий?", uz: "Qisqami yoki cho‘ziq?" },
          why: { en: "ship /ʃɪp/ — short /ɪ/.", ru: "ship /ʃɪp/ — короткий /ɪ/.", uz: "ship /ʃɪp/ — qisqa /ɪ/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-vowels-e2", kind: "listen", instr: LISTEN,
          say: "leave", prompt: "Which word do you hear?",
          options: ["live", "leave"], answer: 1,
          wrong: { 0: { en: "live is short /ɪ/. You heard a long /iː/.", ru: "live — короткий /ɪ/. Вы услышали долгий /iː/.", uz: "live — qisqa /ɪ/. Siz cho‘ziq /iː/ ni eshitdingiz." } },
          hint: { en: "Listen to the length of the vowel.", ru: "Слушайте долготу гласного.", uz: "Unlining uzunligiga quloq soling." },
          why: { en: "leave /liːv/ — long /iː/, it means “go away”.", ru: "leave /liːv/ — долгий /iː/, значит «уходить».", uz: "leave /liːv/ — cho‘ziq /iː/, “ketmoq” degani." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-vowels-e3", kind: "listen", instr: LISTEN,
          say: "seat", prompt: "Which word do you hear?",
          options: ["sit", "seat"], answer: 1,
          hint: { en: "Short /ɪ/ or long /iː/?", ru: "Короткий /ɪ/ или долгий /iː/?", uz: "Qisqa /ɪ/ mi yoki cho‘ziq /iː/ mi?" },
          why: { en: "seat /siːt/ — long /iː/ (spelling ea).", ru: "seat /siːt/ — долгий /iː/ (буквы ea).", uz: "seat /siːt/ — cho‘ziq /iː/ (ea harflari)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-vowels-e4", kind: "listen", instr: LISTEN,
          say: "bed", prompt: "Which word do you hear?",
          options: ["bad", "bed"], answer: 1,
          wrong: { 0: { en: "bad has a very open /æ/. This was /e/, like «э».", ru: "В bad очень открытый /æ/. Здесь был /e/, как «э».", uz: "bad da juda ochiq /æ/ bor. Bu yerda /e/ edi." } },
          hint: { en: "Is the mouth wide open or not?", ru: "Рот широко открыт или нет?", uz: "Og‘iz keng ochiqmi yoki yo‘qmi?" },
          why: { en: "bed /bed/ — the sound /e/.", ru: "bed /bed/ — звук /e/.", uz: "bed /bed/ — /e/ tovushi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-vowels-e5", kind: "listen", instr: LISTEN,
          say: "man", prompt: "Which word do you hear?",
          options: ["man", "men"], answer: 0,
          hint: { en: "/æ/ is very open, /e/ is less open.", ru: "/æ/ очень открытый, /e/ — менее открытый.", uz: "/æ/ juda ochiq, /e/ kamroq ochiq." },
          why: { en: "man /mæn/ — one person, open /æ/.", ru: "man /mæn/ — один человек, открытый /æ/.", uz: "man /mæn/ — bitta odam, ochiq /æ/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-vowels-e6", kind: "listen", instr: LISTEN,
          say: "set", prompt: "Which word do you hear?",
          options: ["sat", "set"], answer: 1,
          hint: { en: "/æ/ or /e/?", ru: "/æ/ или /e/?", uz: "/æ/ mi yoki /e/ mi?" },
          why: { en: "set /set/ — /e/.", ru: "set /set/ — /e/.", uz: "set /set/ — /e/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-vowels-e7", kind: "listen", instr: LISTEN,
          say: "There are three men in the car.", prompt: "Which word do you hear?",
          options: ["man", "men"], answer: 1,
          hint: { en: "Three people — and listen to the vowel.", ru: "Три человека — и слушайте гласный.", uz: "Uch kishi — va unliga quloq soling." },
          why: { en: "three men /men/ — plural, the sound /e/.", ru: "three men /men/ — мн. число, звук /e/.", uz: "three men /men/ — ko‘plik, /e/ tovushi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-vowels-e8", kind: "listen", instr: LISTEN,
          say: "I want to leave this city.", prompt: "What does the speaker want?",
          options: ["to go away from the city", "to have a home in the city"], answer: 0,
          wrong: { 1: { en: "That is live /lɪv/. You heard leave /liːv/ — long.", ru: "Это live /lɪv/. Вы услышали leave /liːv/ — долгий.", uz: "Bu live /lɪv/. Siz leave /liːv/ ni eshitdingiz — cho‘ziq." } },
          hint: { en: "live or leave?", ru: "live или leave?", uz: "live mi yoki leave mi?" },
          why: { en: "leave /liːv/ = go away. The long vowel tells you the meaning.", ru: "leave /liːv/ — уехать. Долгий гласный подсказывает смысл.", uz: "leave /liːv/ — ketmoq. Cho‘ziq unli ma’noni ko‘rsatadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-vowels-e9", kind: "mc", instr: CHOOSE,
          prompt: "Which word has the long sound /iː/?",
          options: ["fish", "green", "milk"], answer: 1,
          hint: { en: "Look for ee or ea.", ru: "Ищите ee или ea.", uz: "ee yoki ea ni qidiring." },
          why: { en: "green /ɡriːn/ — ee = /iː/. fish and milk have short /ɪ/.", ru: "green /ɡriːn/ — ee = /iː/. В fish и milk короткий /ɪ/.", uz: "green /ɡriːn/ — ee = /iː/. fish va milk da qisqa /ɪ/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-vowels-e10", kind: "multi",
          instr: { en: "Choose all the words with the sound /æ/.", ru: "Выберите все слова со звуком /æ/.", uz: "/æ/ tovushi bor barcha so‘zlarni tanlang." },
          prompt: "Which words have /æ/, as in “bad”?",
          options: ["cat", "pen", "black", "bag", "ten"], answer: [0, 2, 3],
          hint: { en: "Short words with the letter a.", ru: "Короткие слова с буквой a.", uz: "a harfi bor qisqa so‘zlar." },
          why: { en: "cat, black, bag → /æ/. pen and ten → /e/.", ru: "cat, black, bag → /æ/. pen и ten → /e/.", uz: "cat, black, bag → /æ/. pen va ten → /e/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-vowels-e11", kind: "match",
          instr: { en: "Match the spelling with the usual sound.", ru: "Соедините написание с обычным звуком.", uz: "Yozilishni odatiy tovush bilan moslang." },
          pairs: [
            { en: "ee (tree)", m: { en: "/iː/ — long, smile", ru: "/iː/ — долгий, с улыбкой", uz: "/iː/ — cho‘ziq, jilmayib" } },
            { en: "i (sit)", m: { en: "/ɪ/ — short, relaxed", ru: "/ɪ/ — короткий, расслабленный", uz: "/ɪ/ — qisqa, bo‘shashgan" } },
            { en: "a (hat)", m: { en: "/æ/ — mouth wide open", ru: "/æ/ — рот широко открыт", uz: "/æ/ — og‘iz keng ochiq" } },
            { en: "e (red)", m: { en: "/e/ — like «э»", ru: "/e/ — как «э»", uz: "/e/ — o‘zbekcha “e” kabi" } },
          ],
          hint: { en: "Remember the four example words of the lesson.", ru: "Вспомните четыре звука урока.", uz: "Darsdagi to‘rtta tovushni eslang." },
          why: { en: "ee → /iː/, i → /ɪ/, a → /æ/, e → /e/ (in short words).", ru: "ee → /iː/, i → /ɪ/, a → /æ/, e → /e/ (в коротких словах).", uz: "ee → /iː/, i → /ɪ/, a → /æ/, e → /e/ (qisqa so‘zlarda)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-vowels-e12", kind: "fill",
          instr: { en: "Write the missing word: sit or seat?", ru: "Впишите пропущенное слово: sit или seat?", uz: "Tushib qolgan so‘zni yozing: sit yoki seat?" },
          prompt: "Is this ___ free? — Yes, please sit down.",
          answer: ["seat"],
          tr: { ru: "Это место свободно? — Да, садитесь, пожалуйста.", uz: "Bu joy bo‘shmi? — Ha, o‘tiring, iltimos." },
          hint: { en: "We need a noun: a place.", ru: "Нужно существительное — место.", uz: "Ot kerak — joy." },
          why: { en: "seat /siːt/ is the place (noun); sit /sɪt/ is the verb.", ru: "seat /siːt/ — место (существительное); sit /sɪt/ — глагол.", uz: "seat /siːt/ — joy (ot); sit /sɪt/ — fe’l." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-vowels-e13", kind: "fill",
          instr: { en: "Write the missing word: live or leave?", ru: "Впишите пропущенное слово: live или leave?", uz: "Tushib qolgan so‘zni yozing: live yoki leave?" },
          prompt: "I ___ in Bukhara with my family. (live / leave)",
          answer: ["live"],
          tr: { ru: "Я живу в Бухаре со своей семьёй.", uz: "Men oilam bilan Buxoroda yashayman." },
          hint: { en: "Where is your home?", ru: "Где ваш дом?", uz: "Uyingiz qayerda?" },
          why: { en: "live /lɪv/ = have your home. leave would mean “go away”.", ru: "live /lɪv/ — жить. leave означало бы «уезжать».", uz: "live /lɪv/ — yashamoq. leave “ketmoq” degan ma’noni beradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-vowels-e14", kind: "fix", instr: FIX,
          sentence: "We live school at three o'clock.", at: 1, answer: ["leave"],
          hint: { en: "We go away from school at three.", ru: "Мы уходим из школы в три.", uz: "Biz soat uchda maktabdan ketamiz." },
          why: { en: "leave /liːv/ = go away: We leave school at three o'clock.", ru: "leave /liːv/ — уходить: We leave school at three o'clock.", uz: "leave /liːv/ — ketmoq: We leave school at three o'clock." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-vowels-e15", kind: "fix", instr: FIX,
          sentence: "Two man are at the door.", at: 1, answer: ["men"],
          hint: { en: "Two people → plural.", ru: "Два человека → мн. число.", uz: "Ikki kishi → ko‘plik." },
          why: { en: "man → men /men/: Two men are at the door.", ru: "man → men /men/: Two men are at the door.", uz: "man → men /men/: Two men are at the door." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-vowels-e16", kind: "dict", instr: DICT,
          say: "The sheep sit under a big tree.",
          answer: ["The sheep sit under a big tree."],
          hint: { en: "Seven words. Long /iː/ in sheep and tree, short /ɪ/ in sit and big.", ru: "Семь слов. Долгий /iː/ в sheep и tree, короткий /ɪ/ в sit и big.", uz: "Yetti so‘z. sheep va tree da cho‘ziq /iː/, sit va big da qisqa /ɪ/." },
          why: { en: "The sheep /iː/ sit /ɪ/ under a big /ɪ/ tree /iː/.", ru: "The sheep /iː/ sit /ɪ/ under a big /ɪ/ tree /iː/.", uz: "The sheep /iː/ sit /ɪ/ under a big /ɪ/ tree /iː/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-vowels-e17", kind: "dict", instr: DICT,
          say: "Ten men have black hats.",
          answer: ["Ten men have black hats.", "10 men have black hats."],
          hint: { en: "Five words. /e/ in ten and men, /æ/ in have, black and hats.", ru: "Пять слов. /e/ в ten и men, /æ/ в have, black и hats.", uz: "Besh so‘z. ten va men da /e/, have, black va hats da /æ/." },
          why: { en: "Ten /e/ men /e/ have /æ/ black /æ/ hats /æ/.", ru: "Ten /e/ men /e/ have /æ/ black /æ/ hats /æ/.", uz: "Ten /e/ men /e/ have /æ/ black /æ/ hats /æ/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-vowels-e18", kind: "order", instr: ORDER_Q,
          words: ["Where", "does", "Anna", "live?"], extra: ["leave"],
          tr: { ru: "Где живёт Анна?", uz: "Anna qayerda yashaydi?" },
          hint: { en: "Where + does + person + verb? One word is extra.", ru: "Where + does + человек + глагол? Одно слово лишнее.", uz: "Where + does + shaxs + fe’l? Bitta so‘z ortiqcha." },
          why: { en: "Where does Anna live /lɪv/? — a question about her home, so live, not leave.", ru: "Where does Anna live /lɪv/? — вопрос о доме, поэтому live, а не leave.", uz: "Where does Anna live /lɪv/? — uyi haqida savol, shuning uchun leave emas, live." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Make /iː/ long with a smile and /ɪ/ short. Open your mouth wide for /æ/.",
          ru: "Послушайте и повторите. /iː/ — долго и с улыбкой, /ɪ/ — коротко. Для /æ/ широко откройте рот.",
          uz: "Tinglang va takrorlang. /iː/ ni cho‘zib, jilmayib ayting, /ɪ/ ni qisqa. /æ/ uchun og‘zingizni keng oching.",
        },
        lines: [
          { voice: "f", text: "ship, sheep; sit, seat; live, leave.", tr: { ru: "Короткий — долгий.", uz: "Qisqa — cho‘ziq." } },
          { voice: "m", text: "bad, bed; man, men; sat, set.", tr: { ru: "/æ/ — /e/.", uz: "/æ/ — /e/." } },
          { voice: "f2", text: "Is this seat free? Please sit down.", tr: { ru: "Это место свободно? Садитесь, пожалуйста.", uz: "Bu joy bo‘shmi? O‘tiring, iltimos." } },
          { voice: "m2", text: "Ten men eat green beans.", tr: { ru: "Десять мужчин едят зелёную фасоль.", uz: "O‘nta erkak yashil loviya yeydi." } },
          { voice: "f", text: "The black cat sits on my bed.", tr: { ru: "Чёрная кошка сидит на моей кровати.", uz: "Qora mushuk karavotimda o‘tiribdi." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write 5–6 sentences about your home and your street. Use at least six words from the lesson or with the four sounds. After each sentence, write the sounds you used, for example (ɪ, iː, æ).",
          ru: "Напишите 5–6 предложений о своём доме и улице. Используйте не менее шести слов из урока или с четырьмя звуками урока. После каждого предложения напишите, какие звуки в нём есть, например (ɪ, iː, æ).",
          uz: "Uyingiz va ko‘changiz haqida 5–6 ta gap yozing. Darsdagi yoki darsdagi to‘rt tovushli kamida oltita so‘z ishlating. Har bir gapdan keyin qaysi tovushlar borligini yozing, masalan (ɪ, iː, æ).",
        },
        tips: [
          { en: "ee and ea usually = /iː/; i between consonants = /ɪ/.", ru: "ee и ea обычно = /iː/; i между согласными = /ɪ/.", uz: "ee va ea odatda = /iː/; undoshlar orasidagi i = /ɪ/." },
          { en: "a in short words = /æ/; e in short words = /e/.", ru: "a в коротких словах = /æ/; e в коротких словах = /e/.", uz: "qisqa so‘zlarda a = /æ/; qisqa so‘zlarda e = /e/." },
        ],
        model: "I live in a big flat in Tashkent. (ɪ) My bed is next to the window. (e) I sit at my desk and read. (ɪ, e, iː) My black cat sleeps on my bed. (æ, iː, e) Ten men work in the shop on my street. (e, iː)",
        modelTr: {
          ru: "Я живу в большой квартире в Ташкенте. Моя кровать у окна. Я сижу за столом и читаю. Моя чёрная кошка спит на моей кровати. В магазине на моей улице работают десять мужчин.",
          uz: "Men Toshkentdagi katta kvartirada yashayman. Karavotim deraza yonida. Men stolimda o‘tirib kitob o‘qiyman. Qora mushugim karavotimda uxlaydi. Ko‘chamdagi do‘konda o‘nta erkak ishlaydi.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-vowels-q1", kind: "listen", instr: LISTEN,
        say: "sheep", prompt: "Which word do you hear?",
        options: ["ship", "sheep"], answer: 1,
        hint: { en: "Short or long?", ru: "Короткий или долгий?", uz: "Qisqami yoki cho‘ziq?" },
        why: { en: "sheep /ʃiːp/ — long /iː/.", ru: "sheep /ʃiːp/ — долгий /iː/.", uz: "sheep /ʃiːp/ — cho‘ziq /iː/." },
      },
      {
        id: "a1-vowels-q2", kind: "listen", instr: LISTEN,
        say: "bad", prompt: "Which word do you hear?",
        options: ["bad", "bed"], answer: 0,
        hint: { en: "Very open mouth or not?", ru: "Рот очень открыт или нет?", uz: "Og‘iz juda ochiqmi yoki yo‘q?" },
        why: { en: "bad /bæd/ — open /æ/.", ru: "bad /bæd/ — открытый /æ/.", uz: "bad /bæd/ — ochiq /æ/." },
      },
      {
        id: "a1-vowels-q3", kind: "mc", instr: CHOOSE,
        prompt: "Which word has the sound /e/?",
        options: ["man", "men", "mean"], answer: 1,
        hint: { en: "/e/ is like «э».", ru: "/e/ похож на «э».", uz: "/e/ o‘zbekcha “e” ga o‘xshaydi." },
        why: { en: "men /men/ — /e/. man has /æ/, mean has /iː/.", ru: "men /men/ — /e/. В man звук /æ/, в mean — /iː/.", uz: "men /men/ — /e/. man da /æ/, mean da /iː/." },
      },
      {
        id: "a1-vowels-q4", kind: "fill",
        instr: { en: "Write the missing word: man or men?", ru: "Впишите пропущенное слово: man или men?", uz: "Tushib qolgan so‘zni yozing: man yoki men?" },
        prompt: "There are three ___ in the room. (man / men)",
        answer: ["men"],
        tr: { ru: "В комнате трое мужчин.", uz: "Xonada uchta erkak bor." },
        hint: { en: "three → plural.", ru: "three → мн. число.", uz: "three → ko‘plik." },
        why: { en: "three men /men/ — the plural of man.", ru: "three men /men/ — мн. число от man.", uz: "three men /men/ — man ning ko‘pligi." },
      },
      {
        id: "a1-vowels-q5", kind: "mc", instr: CHOOSE,
        prompt: "Which spelling usually gives the long sound /iː/?",
        options: ["ee, as in meet", "i, as in sit", "a, as in hat"], answer: 0,
        hint: { en: "Think of sheep, green, tree.", ru: "Вспомните sheep, green, tree.", uz: "sheep, green, tree ni eslang." },
        why: { en: "ee is usually /iː/: meet, sheep, green.", ru: "ee обычно читается /iː/: meet, sheep, green.", uz: "ee odatda /iː/ o‘qiladi: meet, sheep, green." },
      },
    ],
  },
  {
    id: "a1-th", level: "a1", unit: "a1-u15", title: "Sounds: th",
    mins: 15, skills: ["pronunciation", "listening", "speaking"],
    goal: {
      en: "You will be able to say both th sounds — /θ/ in think, Thursday, months and /ð/ in this, mother, with — without changing them to s, z, t, d or f.",
      ru: "Вы научитесь произносить оба звука th — /θ/ в think, Thursday, months и /ð/ в this, mother, with — не заменяя их на s, z, t, d или f.",
      uz: "Siz ikkala th tovushini — think, Thursday, months dagi /θ/ ni va this, mother, with dagi /ð/ ni — s, z, t, d yoki f ga almashtirmasdan aytishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Two th sounds: /θ/ and /ð/", ru: "Два звука th: /θ/ и /ð/", uz: "Ikki xil th tovushi: /θ/ va /ð/" },
        body: {
          en: "Put the tip of your tongue between your teeth (or just behind the top teeth). Blow air out softly. That is /θ/ — no voice, like a quiet hiss: think, three, Thursday, month. Now do the same and add your voice, so it buzzes: that is /ð/ — this, the, mother, with. The tongue must touch the teeth. If it stays inside the mouth, you get s, z, t or d.",
          ru: "Положите кончик языка между зубами (или прямо за верхние зубы). Мягко выдохните. Это /θ/ — без голоса, тихое шипение: think, three, Thursday, month. Теперь сделайте то же самое и добавьте голос, чтобы звук «жужжал»: это /ð/ — this, the, mother, with. Язык обязательно касается зубов. Если он остаётся во рту, получается s, z, t или d.",
          uz: "Til uchini tishlar orasiga (yoki yuqori tishlarning orqasiga) qo‘ying. Havoni sekin chiqaring. Bu /θ/ — ovozsiz, sokin shivirlash: think, three, Thursday, month. Endi xuddi shunday qiling va ovoz qo‘shing, tovush g‘ung‘illasin: bu /ð/ — this, the, mother, with. Til albatta tishlarga tegishi kerak. Agar til og‘iz ichida qolsa, s, z, t yoki d chiqadi.",
        },
        rules: [
          { en: "/θ/ (no voice): think, thank, three, third, Thursday, month, birthday, north.", ru: "/θ/ (без голоса): think, thank, three, third, Thursday, month, birthday, north.", uz: "/θ/ (ovozsiz): think, thank, three, third, Thursday, month, birthday, north." },
          { en: "/ð/ (with voice): the, this, that, they, there, mother, father, brother, with, clothes.", ru: "/ð/ (с голосом): the, this, that, they, there, mother, father, brother, with, clothes.", uz: "/ð/ (ovozli): the, this, that, they, there, mother, father, brother, with, clothes." },
          { en: "Small grammar words (the, this, they, with) and th between vowels (mother, weather) usually have /ð/.", ru: "Служебные слова (the, this, they, with) и th между гласными (mother, weather) обычно звучат с /ð/.", uz: "Kichik grammatik so‘zlar (the, this, they, with) va unlilar orasidagi th (mother, weather) odatda /ð/ bilan aytiladi." },
        ],
        pattern: "tongue between teeth + air → /θ/ think · + voice → /ð/ this",
      },
      {
        t: "explain",
        head: { en: "Don't change th — it changes the word", ru: "Не заменяйте th — изменится слово", uz: "th ni almashtirmang — so‘z o‘zgaradi" },
        body: {
          en: "Russian and Uzbek have no th, so learners often say s, z, t or d instead. This can change the word: think → sink, three → tree, thank → tank, they → day. Some learners use f (free for three) — this is also wrong. Hard words: months /mʌnθs/ — say mon-th-s slowly; clothes /kləʊðz/ — in fast speech people often say /kləʊz/, and that is fine. When NOT to use th sounds: in some names th is just /t/: Thomas, Thailand, the Thames.",
          ru: "В русском и узбекском нет th, поэтому ученики часто говорят s, z, t или d. Это может изменить слово: think (думать) → sink (раковина), three (три) → tree (дерево), thank → tank (танк), they → day. Некоторые говорят f (free вместо three) — это тоже ошибка. Трудные слова: months /mʌnθs/ — скажите медленно mon-th-s; clothes /kləʊðz/ — в быстрой речи часто говорят /kləʊz/, и это нормально. Когда th НЕ читается как /θ/ или /ð/: в некоторых именах это просто /t/: Thomas, Thailand, the Thames.",
          uz: "Rus va o‘zbek tillarida th yo‘q, shuning uchun o‘quvchilar ko‘pincha s, z, t yoki d deydi. Bu so‘zni o‘zgartirishi mumkin: think (o‘ylamoq) → sink (rakovina), three (uch) → tree (daraxt), thank → tank (tank), they → day. Ba’zilar f deydi (three o‘rniga free) — bu ham xato. Qiyin so‘zlar: months /mʌnθs/ — sekin mon-th-s deng; clothes /kləʊðz/ — tez nutqda ko‘pincha /kləʊz/ deyiladi, bu normal. th qachon /θ/ yoki /ð/ EMAS: ba’zi nomlarda u shunchaki /t/: Thomas, Thailand, the Thames.",
        },
        rules: [
          { en: "think ≠ sink · three ≠ tree ≠ free · thank ≠ tank · they ≠ day.", ru: "think ≠ sink · three ≠ tree ≠ free · thank ≠ tank · they ≠ day.", uz: "think ≠ sink · three ≠ tree ≠ free · thank ≠ tank · they ≠ day." },
          { en: "Dates use ordinal numbers with th: the third, the fifth, the twelfth of May.", ru: "В датах — порядковые числительные с th: the third, the fifth, the twelfth of May.", uz: "Sanalarda th li tartib sonlar ishlatiladi: the third, the fifth, the twelfth of May." },
          { en: "with /wɪð/ and without /wɪˈðaʊt/: tea with milk, tea without sugar.", ru: "with /wɪð/ и without /wɪˈðaʊt/: tea with milk, tea without sugar.", uz: "with /wɪð/ va without /wɪˈðaʊt/: tea with milk, tea without sugar." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "Thank you! See you on Thursday.", tr: { ru: "Спасибо! Увидимся в четверг.", uz: "Rahmat! Payshanba kuni ko‘rishamiz." }, hl: "Thursday" },
          { en: "Today is the third of May.", tr: { ru: "Сегодня третье мая.", uz: "Bugun uchinchi may." }, hl: "the third" },
          { en: "I think it's three o'clock.", tr: { ru: "Думаю, сейчас три часа.", uz: "Menimcha, soat uch bo‘ldi." }, hl: "think" },
          {
            en: "There are twelve months in a year.", tr: { ru: "В году двенадцать месяцев.", uz: "Bir yilda o‘n ikki oy bor." }, hl: "months",
            note: { en: "Say it slowly: mon-th-s /mʌnθs/. Don't drop the th.", ru: "Скажите медленно: mon-th-s /mʌnθs/. Не теряйте th.", uz: "Sekin ayting: mon-th-s /mʌnθs/. th ni tushirib qoldirmang." },
          },
          { en: "This is my mother.", tr: { ru: "Это моя мама.", uz: "Bu mening onam." }, hl: "This" },
          { en: "Is that your brother?", tr: { ru: "Это твой брат?", uz: "Anavi sening akangmi?" }, hl: "brother" },
          { en: "I go to work with my father.", tr: { ru: "Я езжу на работу с папой.", uz: "Men ishga otam bilan boraman." }, hl: "with" },
          { en: "I never leave home without my phone.", tr: { ru: "Я никогда не выхожу из дома без телефона.", uz: "Men uydan hech qachon telefonsiz chiqmayman." }, hl: "without" },
          {
            en: "These clothes are new.", tr: { ru: "Эта одежда новая.", uz: "Bu kiyimlar yangi." }, hl: "clothes",
            note: { en: "/kləʊðz/ — or /kləʊz/ in fast speech. Both are OK.", ru: "/kləʊðz/ — или /kləʊz/ в быстрой речи. Оба варианта нормальны.", uz: "/kləʊðz/ — yoki tez nutqda /kləʊz/. Ikkalasi ham to‘g‘ri." },
          },
          { en: "They live in the north.", tr: { ru: "Они живут на севере.", uz: "Ular shimolda yashaydi." }, hl: "north" },
          {
            en: "Thomas is from Thailand.", tr: { ru: "Томас из Таиланда.", uz: "Tomas Tailanddan." }, hl: "Thomas",
            note: { en: "Exception: here th = /t/: /ˈtɒməs/, /ˈtaɪlænd/.", ru: "Исключение: здесь th = /t/: /ˈtɒməs/, /ˈtaɪlænd/.", uz: "Istisno: bu yerda th = /t/: /ˈtɒməs/, /ˈtaɪlænd/." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "Thursday", ipa: "/ˈθɜːzdeɪ/", pos: "noun", def: { en: "the day after Wednesday; /θ/", ru: "день после среды; /θ/", uz: "chorshanbadan keyingi kun; /θ/" }, tr: { ru: "четверг", uz: "payshanba" }, ex: "We have English on Thursday.", exTr: { ru: "В четверг у нас английский.", uz: "Payshanba kuni bizda ingliz tili bor." } },
          { w: "third", ipa: "/θɜːd/", pos: "number", def: { en: "number 3 in order (3rd); /θ/", ru: "по порядку номер 3 (3-й); /θ/", uz: "tartib bo‘yicha 3-chi; /θ/" }, tr: { ru: "третий", uz: "uchinchi" }, ex: "My birthday is on the third of June.", exTr: { ru: "Мой день рождения третьего июня.", uz: "Tug‘ilgan kunim uchinchi iyunda." } },
          { w: "three", ipa: "/θriː/", pos: "number", def: { en: "3; not tree, not free; /θ/", ru: "3; не tree и не free; /θ/", uz: "3; tree ham, free ham emas; /θ/" }, tr: { ru: "три", uz: "uch" }, ex: "I have three cousins.", exTr: { ru: "У меня три двоюродных брата.", uz: "Mening uchta amakivachcham bor." } },
          { w: "think", ipa: "/θɪŋk/", pos: "verb", def: { en: "to use your mind; to have an opinion; /θ/", ru: "думать, считать; /θ/", uz: "o‘ylamoq, fikrlamoq; /θ/" }, tr: { ru: "думать", uz: "o‘ylamoq" }, ex: "I think English is easy.", exTr: { ru: "Я думаю, английский лёгкий.", uz: "Menimcha, ingliz tili oson." } },
          { w: "month", ipa: "/mʌnθ/", pos: "noun", def: { en: "one of the 12 parts of a year; /θ/ at the end", ru: "одна из 12 частей года; /θ/ на конце", uz: "yilning 12 qismidan biri; oxirida /θ/" }, tr: { ru: "месяц", uz: "oy" }, ex: "My favourite month is May.", exTr: { ru: "Мой любимый месяц — май.", uz: "Mening sevimli oyim — may." } },
          { w: "thanks", ipa: "/θæŋks/", pos: "exclamation", def: { en: "a short way to say thank you; /θ/", ru: "короткое «спасибо»; /θ/", uz: "“rahmat” ning qisqa shakli; /θ/" }, tr: { ru: "спасибо", uz: "rahmat" }, ex: "Thanks for your help!", exTr: { ru: "Спасибо за помощь!", uz: "Yordamingiz uchun rahmat!" } },
          { w: "birthday", ipa: "/ˈbɜːθdeɪ/", pos: "noun", def: { en: "the day you were born, every year; /θ/", ru: "день, когда ты родился, каждый год; /θ/", uz: "har yili tug‘ilgan kuning; /θ/" }, tr: { ru: "день рождения", uz: "tug‘ilgan kun" }, ex: "Happy birthday, Dilnoza!", exTr: { ru: "С днём рождения, Дилноза!", uz: "Tug‘ilgan kuning bilan, Dilnoza!" } },
          { w: "north", ipa: "/nɔːθ/", pos: "noun", def: { en: "the direction at the top of a map; /θ/", ru: "направление вверху карты; /θ/", uz: "xaritaning yuqori tomoni; /θ/" }, tr: { ru: "север", uz: "shimol" }, ex: "Moscow is in the north.", exTr: { ru: "Москва на севере.", uz: "Moskva shimolda." } },
          { w: "this", ipa: "/ðɪs/", pos: "determiner", def: { en: "the thing near you; /ð/ with voice", ru: "этот (рядом с вами); звонкий /ð/", uz: "bu (yoningizdagi narsa); ovozli /ð/" }, tr: { ru: "этот, это", uz: "bu" }, ex: "This is my room.", exTr: { ru: "Это моя комната.", uz: "Bu mening xonam." } },
          { w: "mother", ipa: "/ˈmʌðə/", pos: "noun", def: { en: "your mum; th between vowels = /ð/", ru: "мама; th между гласными = /ð/", uz: "ona; unlilar orasidagi th = /ð/" }, tr: { ru: "мать", uz: "ona" }, ex: "My mother is a nurse.", exTr: { ru: "Моя мама — медсестра.", uz: "Onam hamshira." } },
          { w: "brother", ipa: "/ˈbrʌðə/", pos: "noun", def: { en: "a boy with the same parents as you; /ð/", ru: "мальчик с теми же родителями, что у вас; /ð/", uz: "ota-onangiz bir bo‘lgan o‘g‘il; /ð/" }, tr: { ru: "брат", uz: "aka, uka" }, ex: "My brother is eleven.", exTr: { ru: "Моему брату одиннадцать.", uz: "Ukam o‘n bir yoshda." } },
          { w: "clothes", ipa: "/kləʊðz/", pos: "noun (plural)", def: { en: "shirts, trousers, dresses…; often said /kləʊz/", ru: "рубашки, брюки, платья…; часто говорят /kləʊz/", uz: "ko‘ylak, shim, libos…; ko‘pincha /kləʊz/ deyiladi" }, tr: { ru: "одежда", uz: "kiyim" }, ex: "I buy clothes at the market.", exTr: { ru: "Я покупаю одежду на рынке.", uz: "Men kiyimni bozordan olaman." } },
          { w: "with", ipa: "/wɪð/", pos: "preposition", def: { en: "together; having something; /ð/", ru: "с, вместе с; /ð/", uz: "bilan; /ð/" }, tr: { ru: "с", uz: "bilan" }, ex: "I drink tea with milk.", exTr: { ru: "Я пью чай с молоком.", uz: "Men sutli choy ichaman." } },
          { w: "without", ipa: "/wɪˈðaʊt/", pos: "preposition", def: { en: "not having something; the opposite of with; /ð/", ru: "без; противоположность with; /ð/", uz: "-siz; with ning teskarisi; /ð/" }, tr: { ru: "без", uz: "-siz" }, ex: "Coffee without sugar, please.", exTr: { ru: "Кофе без сахара, пожалуйста.", uz: "Shakarsiz kofe, iltimos." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Anna", voice: "f", text: "When is your birthday, Timur?", tr: { ru: "Когда у тебя день рождения, Тимур?", uz: "Tug‘ilgan kuning qachon, Timur?" } },
          { who: "Timur", voice: "m", text: "It's on the third of March. Three days after my brother's!", tr: { ru: "Третьего марта. Через три дня после дня рождения брата!", uz: "Uchinchi martda. Akamnikidan uch kun keyin!" } },
          { who: "Anna", voice: "f", text: "Do you want a party?", tr: { ru: "Ты хочешь праздник?", uz: "Bazm qilishni xohlaysanmi?" } },
          { who: "Timur", voice: "m", text: "Yes, I think so. Let's have it on Thursday.", tr: { ru: "Да, думаю, да. Давай устроим его в четверг.", uz: "Ha, shunday deb o‘ylayman. Payshanba kuni qilaylik." } },
          { who: "Anna", voice: "f", text: "Great! What do you want for your birthday?", tr: { ru: "Отлично! Что ты хочешь на день рождения?", uz: "Zo‘r! Tug‘ilgan kuningga nima xohlaysan?" } },
          { who: "Timur", voice: "m", text: "New clothes. My mother and father think my clothes are too old!", tr: { ru: "Новую одежду. Мама и папа думают, что моя одежда слишком старая!", uz: "Yangi kiyim. Onam va otam kiyimlarim juda eski deb o‘ylashadi!" } },
          { who: "Anna", voice: "f", text: "Ha! Can I come with my brother?", tr: { ru: "Ха! Можно я приду с братом?", uz: "Ha! Akam bilan kelsam bo‘ladimi?" } },
          { who: "Timur", voice: "m", text: "Of course. Not without him! Thanks, Anna.", tr: { ru: "Конечно. Без него никак! Спасибо, Анна.", uz: "Albatta. Usiz bo‘lmaydi! Rahmat, Anna." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I sink so.", right: "I think so.",
            why: { en: "sink is a different word (a kitchen sink). Put your tongue between your teeth: /θɪŋk/.", ru: "sink — другое слово (раковина, тонуть). Язык между зубами: /θɪŋk/.", uz: "sink — boshqa so‘z (rakovina, cho‘kmoq). Tilni tishlar orasiga qo‘ying: /θɪŋk/." },
          },
          {
            wrong: "Zis is my bruzer.", right: "This is my brother.",
            why: { en: "/ð/ is not z. The tongue touches the teeth and you add voice: /ðɪs/, /ˈbrʌðə/.", ru: "/ð/ — это не з. Язык касается зубов, и добавляется голос: /ðɪs/, /ˈbrʌðə/.", uz: "/ð/ — bu z emas. Til tishlarga tegadi va ovoz qo‘shiladi: /ðɪs/, /ˈbrʌðə/." },
          },
          {
            wrong: "Tank you!", right: "Thank you!",
            why: { en: "A tank is a big army machine. thank starts with /θ/ — air between tongue and teeth.", ru: "tank — это танк. thank начинается с /θ/ — воздух между языком и зубами.", uz: "tank — bu tank (harbiy mashina). thank /θ/ bilan boshlanadi — havo til va tishlar orasidan chiqadi." },
          },
          {
            wrong: "I have tree brothers.", right: "I have three brothers.",
            why: { en: "tree = a plant. three = 3: /θriː/.", ru: "tree — дерево. three — 3: /θriː/.", uz: "tree — daraxt. three — 3: /θriː/." },
          },
          {
            wrong: "There are twelve mons in a year.", right: "There are twelve months in a year.",
            why: { en: "Don't drop the th in months /mʌnθs/. Go slowly: mon-th-s.", ru: "Не выбрасывайте th в months /mʌnθs/. Медленно: mon-th-s.", uz: "months /mʌnθs/ da th ni tashlab ketmang. Sekin: mon-th-s." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-th-e1", kind: "listen", instr: LISTEN,
          say: "think", prompt: "Which word do you hear?",
          options: ["think", "sink"], answer: 0,
          wrong: { 1: { en: "sink starts with /s/ — the tongue stays behind the teeth. Here it was /θ/.", ru: "sink начинается с /s/ — язык за зубами. Здесь был /θ/.", uz: "sink /s/ bilan boshlanadi — til tishlar orqasida. Bu yerda /θ/ edi." } },
          hint: { en: "A soft, airy sound or a sharp hiss?", ru: "Мягкий воздушный звук или резкое «с»?", uz: "Yumshoq havoli tovushmi yoki o‘tkir “s” mi?" },
          why: { en: "think /θɪŋk/ — soft air between tongue and teeth.", ru: "think /θɪŋk/ — мягкий воздух между языком и зубами.", uz: "think /θɪŋk/ — til va tishlar orasidan yumshoq havo." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-th-e2", kind: "listen", instr: LISTEN,
          say: "tree", prompt: "Which word do you hear?",
          options: ["three", "tree", "free"], answer: 1,
          wrong: {
            0: { en: "three starts with /θ/. You heard a hard /t/.", ru: "three начинается с /θ/. Вы услышали твёрдое /t/.", uz: "three /θ/ bilan boshlanadi. Siz qattiq /t/ ni eshitdingiz." },
            2: { en: "free starts with /f/ (lip and teeth). You heard /t/.", ru: "free начинается с /f/ (губа и зубы). Вы услышали /t/.", uz: "free /f/ bilan boshlanadi (lab va tish). Siz /t/ ni eshitdingiz." },
          },
          hint: { en: "Listen to the first sound.", ru: "Слушайте первый звук.", uz: "Birinchi tovushga quloq soling." },
          why: { en: "tree /triː/ — a hard /t/. three is /θriː/.", ru: "tree /triː/ — твёрдое /t/. three — /θriː/.", uz: "tree /triː/ — qattiq /t/. three — /θriː/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-th-e3", kind: "listen", instr: LISTEN,
          say: "they", prompt: "Which word do you hear?",
          options: ["day", "they"], answer: 1,
          hint: { en: "Hard /d/ or soft /ð/?", ru: "Твёрдое /d/ или мягкое /ð/?", uz: "Qattiq /d/ mi yoki yumshoq /ð/ mi?" },
          why: { en: "they /ðeɪ/ — voiced th, the tongue touches the teeth.", ru: "they /ðeɪ/ — звонкий th, язык касается зубов.", uz: "they /ðeɪ/ — ovozli th, til tishlarga tegadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-th-e4", kind: "mc", instr: CHOOSE,
          prompt: "Which th sound is in “mother”?",
          options: ["/θ/ — no voice, a quiet hiss", "/ð/ — with voice, a buzz"], answer: 1,
          hint: { en: "th between two vowels.", ru: "th между двумя гласными.", uz: "Ikki unli orasidagi th." },
          why: { en: "mother /ˈmʌðə/ — th between vowels is voiced /ð/.", ru: "mother /ˈmʌðə/ — th между гласными звонкий: /ð/.", uz: "mother /ˈmʌðə/ — unlilar orasidagi th ovozli: /ð/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-th-e5", kind: "multi",
          instr: { en: "Choose all the words with the voiced /ð/.", ru: "Выберите все слова со звонким /ð/.", uz: "Ovozli /ð/ bor barcha so‘zlarni tanlang." },
          prompt: "Which words have /ð/ (with a buzz)?",
          options: ["this", "three", "they", "month", "with", "Thursday"], answer: [0, 2, 4],
          hint: { en: "Small grammar words usually have /ð/.", ru: "Маленькие служебные слова обычно с /ð/.", uz: "Kichik grammatik so‘zlar odatda /ð/ bilan." },
          why: { en: "this, they, with → /ð/. three, month, Thursday → /θ/.", ru: "this, they, with → /ð/. three, month, Thursday → /θ/.", uz: "this, they, with → /ð/. three, month, Thursday → /θ/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-th-e6", kind: "match",
          instr: { en: "Match the word with its meaning. Be careful with the first sound!", ru: "Соедините слово с его значением. Внимание на первый звук!", uz: "So‘zni ma’nosi bilan moslang. Birinchi tovushga e’tibor bering!" },
          pairs: [
            { en: "think", m: { en: "to use your mind", ru: "думать", uz: "o‘ylamoq" } },
            { en: "sink", m: { en: "a place to wash dishes", ru: "раковина", uz: "rakovina" } },
            { en: "three", m: { en: "the number 3", ru: "число 3", uz: "3 soni" } },
            { en: "tree", m: { en: "a big plant", ru: "дерево", uz: "daraxt" } },
            { en: "free", m: { en: "costs nothing", ru: "бесплатный, свободный", uz: "bepul, bo‘sh" } },
          ],
          hint: { en: "Only th words start with the tongue between the teeth.", ru: "Только слова с th начинаются с языка между зубами.", uz: "Faqat th li so‘zlar til tishlar orasida bo‘lib boshlanadi." },
          why: { en: "One sound changes the word: think/sink, three/tree/free.", ru: "Один звук меняет слово: think/sink, three/tree/free.", uz: "Bitta tovush so‘zni o‘zgartiradi: think/sink, three/tree/free." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-th-e7", kind: "fill",
          instr: { en: "Write the date word for 3rd.", ru: "Напишите словом «3-е».", uz: "“3-chi” ni so‘z bilan yozing." },
          prompt: "Today is the ___ of June. (3rd)",
          answer: ["third"],
          tr: { ru: "Сегодня третье июня.", uz: "Bugun uchinchi iyun." },
          hint: { en: "three → ?", ru: "three → ?", uz: "three → ?" },
          why: { en: "3rd = third /θɜːd/. It starts with /θ/.", ru: "3rd = third /θɜːd/. Начинается с /θ/.", uz: "3rd = third /θɜːd/. /θ/ bilan boshlanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-th-e8", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
          prompt: "There are twelve ___ in a year.",
          answer: ["months"],
          tr: { ru: "В году двенадцать месяцев.", uz: "Bir yilda o‘n ikki oy bor." },
          hint: { en: "January, February, March…", ru: "Январь, февраль, март…", uz: "Yanvar, fevral, mart…" },
          why: { en: "months /mʌnθs/ — plural of month. Say th + s.", ru: "months /mʌnθs/ — мн. число от month. Произнесите th + s.", uz: "months /mʌnθs/ — month ning ko‘pligi. th + s ni ayting." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-th-e9", kind: "fill",
          instr: { en: "Write with or without.", ru: "Напишите with или without.", uz: "with yoki without ni yozing." },
          prompt: "I drink coffee ___ sugar, because I don't like sweet drinks.",
          answer: ["without"],
          tr: { ru: "Я пью кофе без сахара, потому что не люблю сладкие напитки.", uz: "Men kofeni shakarsiz ichaman, chunki shirin ichimliklarni yoqtirmayman." },
          hint: { en: "No sweet drinks → no sugar.", ru: "Не любит сладкое → без сахара.", uz: "Shirinni yoqtirmaydi → shakarsiz." },
          why: { en: "without /wɪˈðaʊt/ = not having. Note the voiced /ð/.", ru: "without /wɪˈðaʊt/ — без. Обратите внимание на звонкий /ð/.", uz: "without /wɪˈðaʊt/ — -siz. Ovozli /ð/ ga e’tibor bering." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-th-e10", kind: "fix", instr: FIX,
          sentence: "Zis is my brother Timur.", at: 0, answer: ["This"],
          hint: { en: "The first word is spelled like it sounds with z.", ru: "Первое слово написано так, как его произносят через «з».", uz: "Birinchi so‘z “z” bilan aytilgandek yozilgan." },
          why: { en: "This /ðɪs/ — th, not z.", ru: "This /ðɪs/ — th, а не z.", uz: "This /ðɪs/ — z emas, th." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-th-e11", kind: "fix", instr: FIX,
          sentence: "I sink it's cold today.", at: 1, answer: ["think"],
          hint: { en: "Which word means “have an opinion”?", ru: "Какое слово значит «думать, считать»?", uz: "Qaysi so‘z “o‘ylamoq, fikrlamoq” degani?" },
          why: { en: "I think /θɪŋk/ it's cold today. sink is a different word.", ru: "I think /θɪŋk/ it's cold today. sink — другое слово.", uz: "I think /θɪŋk/ it's cold today. sink — boshqa so‘z." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-th-e12", kind: "listen", instr: LISTEN,
          say: "My birthday is on the third of March.", prompt: "When is the birthday?",
          options: ["3 March", "13 March", "30 March"], answer: 0,
          hint: { en: "third = 3rd.", ru: "third = 3-е.", uz: "third = 3-chi." },
          why: { en: "the third of March = 3 March.", ru: "the third of March — 3 марта.", uz: "the third of March — 3 mart." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-th-e13", kind: "listen", instr: LISTEN,
          say: "Let's have the party on Thursday.", prompt: "When is the party?",
          options: ["on Tuesday", "on Thursday", "on Saturday"], answer: 1,
          wrong: { 0: { en: "Tuesday starts with /tj/. You heard /θ/: Thursday.", ru: "Tuesday начинается с /tj/. Вы услышали /θ/: Thursday.", uz: "Tuesday /tj/ bilan boshlanadi. Siz /θ/ ni eshitdingiz: Thursday." } },
          hint: { en: "Listen to the first sound of the day.", ru: "Слушайте первый звук дня недели.", uz: "Hafta kunining birinchi tovushiga quloq soling." },
          why: { en: "Thursday /ˈθɜːzdeɪ/ — /θ/, not /t/ as in Tuesday.", ru: "Thursday /ˈθɜːzdeɪ/ — /θ/, а не /t/, как в Tuesday.", uz: "Thursday /ˈθɜːzdeɪ/ — Tuesday dagidek /t/ emas, /θ/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-th-e14", kind: "dict", instr: DICT,
          say: "Thank you for these clothes.",
          answer: ["Thank you for these clothes."],
          hint: { en: "Five words: three of them have th.", ru: "Пять слов, в трёх есть th.", uz: "Besh so‘z, uchtasida th bor." },
          why: { en: "Thank /θ/ you for these /ð/ clothes /ð/.", ru: "Thank /θ/ you for these /ð/ clothes /ð/.", uz: "Thank /θ/ you for these /ð/ clothes /ð/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-th-e15", kind: "dict", instr: DICT,
          say: "I think they live in the north.",
          answer: ["I think they live in the north."],
          hint: { en: "Seven words, four th sounds.", ru: "Семь слов, четыре звука th.", uz: "Yetti so‘z, to‘rtta th tovushi." },
          why: { en: "think /θ/, they /ð/, the /ð/, north /θ/.", ru: "think /θ/, they /ð/, the /ð/, north /θ/.", uz: "think /θ/, they /ð/, the /ð/, north /θ/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-th-e16", kind: "order", instr: ORDER,
          words: ["Thank", "you", "for", "the", "birthday", "card."],
          tr: { ru: "Спасибо за открытку на день рождения.", uz: "Tug‘ilgan kun otkritkasi uchun rahmat." },
          hint: { en: "Thank you for + the thing.", ru: "Thank you for + предмет.", uz: "Thank you for + narsa." },
          why: { en: "Thank you for the birthday card. — Thank /θ/, the /ð/, birthday /θ/.", ru: "Thank you for the birthday card. — Thank /θ/, the /ð/, birthday /θ/.", uz: "Thank you for the birthday card. — Thank /θ/, the /ð/, birthday /θ/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-th-e17", kind: "order", instr: ORDER_Q,
          words: ["When", "is", "your", "brother's", "birthday?"],
          tr: { ru: "Когда день рождения у твоего брата?", uz: "Akangning tug‘ilgan kuni qachon?" },
          hint: { en: "When + is + whose birthday?", ru: "When + is + чей день рождения?", uz: "When + is + kimning tug‘ilgan kuni?" },
          why: { en: "When is your brother's birthday? — brother /ð/, birthday /θ/.", ru: "When is your brother's birthday? — brother /ð/, birthday /θ/.", uz: "When is your brother's birthday? — brother /ð/, birthday /θ/." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Use a mirror. Check that you can see the tip of your tongue on every th. Listen and repeat.",
          ru: "Возьмите зеркало. Проверьте, что на каждом th виден кончик языка. Послушайте и повторите.",
          uz: "Ko‘zgu oling. Har bir th da til uchi ko‘rinishini tekshiring. Tinglang va takrorlang.",
        },
        lines: [
          { voice: "f", text: "Thank you. Thanks a lot.", tr: { ru: "Спасибо. Большое спасибо.", uz: "Rahmat. Katta rahmat." } },
          { voice: "m", text: "three, third, Thursday, thirty.", tr: { ru: "/θ/ — без голоса.", uz: "/θ/ — ovozsiz." } },
          { voice: "f2", text: "This is my mother, and that is my father.", tr: { ru: "Это моя мама, а это мой папа.", uz: "Bu mening onam, anavi esa otam." } },
          { voice: "m2", text: "There are twelve months in a year.", tr: { ru: "В году двенадцать месяцев.", uz: "Bir yilda o‘n ikki oy bor." } },
          { voice: "f", text: "I think they're with their brother.", tr: { ru: "Думаю, они со своим братом.", uz: "Menimcha, ular akalari bilan." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write 5–6 sentences about birthdays in your family. Use at least 8 words with th. After each th word, write (θ) or (ð).",
          ru: "Напишите 5–6 предложений о днях рождения в вашей семье. Используйте не менее 8 слов с th. После каждого слова с th напишите (θ) или (ð).",
          uz: "Oilangizdagi tug‘ilgan kunlar haqida 5–6 ta gap yozing. Kamida 8 ta th li so‘z ishlating. Har bir th li so‘zdan keyin (θ) yoki (ð) deb yozing.",
        },
        tips: [
          { en: "Dates: the third, the fifth, the thirteenth — all /θ/.", ru: "Даты: the third, the fifth, the thirteenth — везде /θ/.", uz: "Sanalar: the third, the fifth, the thirteenth — hammasida /θ/." },
          { en: "the, this, mother, father, brother, with — all /ð/.", ru: "the, this, mother, father, brother, with — везде /ð/.", uz: "the, this, mother, father, brother, with — hammasida /ð/." },
        ],
        model: "My birthday (θ) is on the (ð) third (θ) of March. My mother (ð) and father (ð) always give me clothes (ð). My brother (ð) is thirteen (θ) and his birthday (θ) is in the (ð) same month (θ). This (ð) year we have a party on Thursday (θ) with (ð) all our friends.",
        modelTr: {
          ru: "Мой день рождения третьего марта. Мама и папа всегда дарят мне одежду. Моему брату тринадцать, и его день рождения в том же месяце. В этом году у нас праздник в четверг со всеми друзьями.",
          uz: "Tug‘ilgan kunim uchinchi martda. Onam va otam doim menga kiyim sovg‘a qilishadi. Akam o‘n uch yoshda, uning tug‘ilgan kuni ham shu oyda. Bu yil payshanba kuni barcha do‘stlarimiz bilan bazm qilamiz.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-th-q1", kind: "listen", instr: LISTEN,
        say: "thin", prompt: "Which word do you hear?",
        options: ["thin", "tin", "sin"], answer: 0,
        hint: { en: "Tongue between the teeth?", ru: "Язык между зубами?", uz: "Til tishlar orasidami?" },
        why: { en: "thin /θɪn/ — starts with /θ/.", ru: "thin /θɪn/ — начинается с /θ/.", uz: "thin /θɪn/ — /θ/ bilan boshlanadi." },
      },
      {
        id: "a1-th-q2", kind: "mc", instr: CHOOSE,
        prompt: "Which word has /θ/ (no voice)?",
        options: ["mother", "thanks", "this"], answer: 1,
        hint: { en: "Grammar words and th between vowels are voiced.", ru: "Служебные слова и th между гласными — звонкие.", uz: "Grammatik so‘zlar va unlilar orasidagi th — ovozli." },
        why: { en: "thanks /θæŋks/ — voiceless. mother and this have /ð/.", ru: "thanks /θæŋks/ — глухой. В mother и this звук /ð/.", uz: "thanks /θæŋks/ — ovozsiz. mother va this da /ð/." },
      },
      {
        id: "a1-th-q3", kind: "fill",
        instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
        prompt: "March is the ___ month of the year.",
        answer: ["third", "3rd"],
        tr: { ru: "Март — третий месяц года.", uz: "Mart — yilning uchinchi oyi." },
        hint: { en: "January (1), February (2), March (?)", ru: "Январь (1), февраль (2), март (?)", uz: "Yanvar (1), fevral (2), mart (?)" },
        why: { en: "March is the third /θɜːd/ month.", ru: "Март — третий месяц: third /θɜːd/.", uz: "Mart — uchinchi oy: third /θɜːd/." },
      },
      {
        id: "a1-th-q4", kind: "fix", instr: FIX,
        sentence: "Tank you for the present!", at: 0, answer: ["Thank"],
        hint: { en: "A tank is a machine.", ru: "tank — это танк.", uz: "tank — bu mashina (tank)." },
        why: { en: "Thank you /θæŋk/ — with /θ/.", ru: "Thank you /θæŋk/ — с /θ/.", uz: "Thank you /θæŋk/ — /θ/ bilan." },
      },
      {
        id: "a1-th-q5", kind: "listen", instr: LISTEN,
        say: "They have three cars.", prompt: "How many cars do they have?",
        options: ["2", "3", "10"], answer: 1,
        hint: { en: "three, not tree.", ru: "three, а не tree.", uz: "tree emas, three." },
        why: { en: "They /ð/ have three /θ/ cars — 3.", ru: "They /ð/ have three /θ/ cars — 3.", uz: "They /ð/ have three /θ/ cars — 3." },
      },
    ],
  },
  {
    id: "a1-stress", level: "a1", unit: "a1-u15", title: "Word and sentence stress",
    mins: 15, skills: ["pronunciation", "listening", "speaking"],
    goal: {
      en: "You will be able to put the stress on the right syllable in common 2- and 3-syllable words, stress the important words in a sentence and use the weak sound schwa /ə/.",
      ru: "Вы научитесь ставить ударение на правильный слог в частых двух- и трёхсложных словах, выделять важные слова в предложении и использовать слабый звук шва /ə/.",
      uz: "Siz ko‘p ishlatiladigan ikki va uch bo‘g‘inli so‘zlarda urg‘uni to‘g‘ri bo‘g‘inga qo‘yishni, gapda muhim so‘zlarni ajratishni va kuchsiz shva /ə/ tovushini ishlatishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Word stress: one strong syllable", ru: "Ударение в слове: один сильный слог", uz: "So‘z urg‘usi: bitta kuchli bo‘g‘in" },
        body: {
          en: "In every English word with two or more syllables, ONE syllable is strong: it is longer, louder and higher. Dictionaries show it with the mark ˈ before the syllable: /ˈtiːtʃə/ = TEA-cher. Many words look like Russian words but have a different stress: PHO-to-graph (Russian «фотограф»), CHOC-late («шоколад»), IN-ter-net («интернет»). Uzbek usually stresses the last syllable, so Uzbek speakers often say tea-CHER — in English it is TEA-cher.",
          ru: "В каждом английском слове из двух и более слогов ОДИН слог сильный: он длиннее, громче и выше. В словаре его отмечают знаком ˈ перед слогом: /ˈtiːtʃə/ = TEA-cher. Многие слова похожи на русские, но ударение другое: PHO-to-graph (а не «фотогрАф»), CHOC-late (а не «шоколАд»), IN-ter-net (а не «интернЕт»).",
          uz: "Ikki va undan ortiq bo‘g‘inli har bir inglizcha so‘zda BITTA bo‘g‘in kuchli: u uzunroq, balandroq va yuqoriroq aytiladi. Lug‘atda u bo‘g‘in oldidagi ˈ belgisi bilan ko‘rsatiladi: /ˈtiːtʃə/ = TEA-cher. O‘zbek tilida urg‘u odatda oxirgi bo‘g‘inga tushadi, shuning uchun o‘zbeklar ko‘pincha tea-CHER deydi — inglizchada esa TEA-cher. Rus tilidan kirgan so‘zlarda ham ehtiyot bo‘ling: PHO-to-graph, CHOC-late, IN-ter-net.",
        },
        rules: [
          { en: "Most 2-syllable nouns and adjectives: stress on the 1st: TEA-cher, MO-ther, WA-ter, HAP-py.", ru: "Большинство двусложных существительных и прилагательных — ударение на 1-й слог: TEA-cher, MO-ther, WA-ter, HAP-py.", uz: "Ko‘pchilik ikki bo‘g‘inli otlar va sifatlar — urg‘u 1-bo‘g‘inda: TEA-cher, MO-ther, WA-ter, HAP-py." },
          { en: "Many 2-syllable verbs: stress on the 2nd: re-LAX, be-GIN, for-GET.", ru: "Многие двусложные глаголы — ударение на 2-й слог: re-LAX, be-GIN, for-GET.", uz: "Ko‘p ikki bo‘g‘inli fe’llar — urg‘u 2-bo‘g‘inda: re-LAX, be-GIN, for-GET." },
          { en: "3 syllables: learn each word: PHO-to-graph, BEAU-ti-ful, YES-ter-day; to-MA-to, com-PU-ter, ba-NA-na.", ru: "Три слога — учите каждое слово: PHO-to-graph, BEAU-ti-ful, YES-ter-day; to-MA-to, com-PU-ter, ba-NA-na.", uz: "Uch bo‘g‘in — har bir so‘zni yodlang: PHO-to-graph, BEAU-ti-ful, YES-ter-day; to-MA-to, com-PU-ter, ba-NA-na." },
        ],
        pattern: "Oo TEA-cher · oO re-LAX · Ooo PHO-to-graph · oOo to-MA-to",
      },
      {
        t: "explain",
        head: { en: "Sentence stress and schwa /ə/", ru: "Фразовое ударение и шва /ə/", uz: "Gap urg‘usi va shva /ə/" },
        body: {
          en: "In a sentence, the important words are strong: nouns, main verbs, adjectives, question words and not. Small grammar words (a, the, to, of, and, at, for, can, are) are weak and quick. Their vowel often becomes schwa /ə/ — a short, relaxed “uh”. Schwa is the most common sound in English. It is also in unstressed syllables: ba-NA-na /bəˈnɑːnə/, TEA-cher /ˈtiːtʃə/. Do NOT stress every word the same — it sounds like a robot. And do not make the small words strong: “I want TO go” sounds strange.",
          ru: "В предложении сильные — важные слова: существительные, смысловые глаголы, прилагательные, вопросительные слова и not. Служебные слова (a, the, to, of, and, at, for, can, are) — слабые и быстрые. Их гласный часто превращается в шва /ə/ — короткий расслабленный звук, похожий на безударное «а» в слове «мама». Шва — самый частый звук английского. Он есть и в безударных слогах: ba-NA-na /bəˈnɑːnə/, TEA-cher /ˈtiːtʃə/. НЕ выделяйте все слова одинаково — это звучит как робот. И не делайте служебные слова сильными: «I want TO go» звучит странно.",
          uz: "Gapda muhim so‘zlar kuchli: otlar, asosiy fe’llar, sifatlar, so‘roq so‘zlari va not. Kichik grammatik so‘zlar (a, the, to, of, and, at, for, can, are) kuchsiz va tez aytiladi. Ularning unlisi ko‘pincha shva /ə/ ga aylanadi — qisqa, bo‘shashgan “ə” tovushi. Shva — ingliz tilidagi eng ko‘p uchraydigan tovush. U urg‘usiz bo‘g‘inlarda ham bor: ba-NA-na /bəˈnɑːnə/, TEA-cher /ˈtiːtʃə/. Hamma so‘zni bir xil kuchli aytmang — robotga o‘xshaydi. Kichik so‘zlarni ham kuchli aytmang: “I want TO go” g‘alati eshitiladi.",
        },
        rules: [
          { en: "Strong: nouns, verbs, adjectives, question words, not. Weak: a, the, to, of, and, at, for, can, are.", ru: "Сильные: существительные, глаголы, прилагательные, вопросительные слова, not. Слабые: a, the, to, of, and, at, for, can, are.", uz: "Kuchli: otlar, fe’llar, sifatlar, so‘roq so‘zlari, not. Kuchsiz: a, the, to, of, and, at, for, can, are." },
          { en: "Weak forms: a /ə/, the /ðə/, to /tə/, of /əv/, and /ən/, can /kən/.", ru: "Слабые формы: a /ə/, the /ðə/, to /tə/, of /əv/, and /ən/, can /kən/.", uz: "Kuchsiz shakllar: a /ə/, the /ðə/, to /tə/, of /əv/, and /ən/, can /kən/." },
        ],
        pattern: "I WANT to GO to the PARK. · a CUP of TEA /ə ˈkʌp əv ˈtiː/",
      },
      {
        t: "examples",
        items: [
          {
            en: "Can you take a photograph of us?", tr: { ru: "Можете нас сфотографировать?", uz: "Bizni suratga olib bera olasizmi?" }, hl: "photograph",
            note: { en: "PHO-to-graph /ˈfəʊtəɡrɑːf/ — stress on the 1st syllable.", ru: "PHO-to-graph /ˈfəʊtəɡrɑːf/ — ударение на 1-й слог, не как в русском «фотогрАф».", uz: "PHO-to-graph /ˈfəʊtəɡrɑːf/ — urg‘u 1-bo‘g‘inda." },
          },
          { en: "I love tomato salad.", tr: { ru: "Я люблю салат из помидоров.", uz: "Men pomidor salatini yaxshi ko‘raman." }, hl: "tomato" },
          { en: "My computer is very old.", tr: { ru: "Мой компьютер очень старый.", uz: "Kompyuterim juda eski." }, hl: "computer" },
          { en: "Samarkand is a beautiful city.", tr: { ru: "Самарканд — красивый город.", uz: "Samarqand — go‘zal shahar." }, hl: "beautiful" },
          {
            en: "She's a teacher.", tr: { ru: "Она учитель.", uz: "U o‘qituvchi." }, hl: "teacher",
            note: { en: "TEA-cher /ˈtiːtʃə/: the 2nd syllable is a weak schwa.", ru: "TEA-cher /ˈtiːtʃə/: второй слог — слабая шва.", uz: "TEA-cher /ˈtiːtʃə/: 2-bo‘g‘in — kuchsiz shva." },
          },
          { en: "Do you want a banana?", tr: { ru: "Хочешь банан?", uz: "Banan xohlaysanmi?" }, hl: "banana" },
          { en: "Do you like chocolate?", tr: { ru: "Ты любишь шоколад?", uz: "Shokoladni yaxshi ko‘rasanmi?" }, hl: "chocolate" },
          { en: "Let's relax this evening.", tr: { ru: "Давай отдохнём сегодня вечером.", uz: "Bugun kechqurun dam olaylik." }, hl: "relax" },
          {
            en: "I want to go to the park.", tr: { ru: "Я хочу пойти в парк.", uz: "Men bog‘ga borishni xohlayman." }, hl: "want to go",
            note: { en: "Strong: WANT, GO, PARK. Weak: to /tə/, the /ðə/.", ru: "Сильные: WANT, GO, PARK. Слабые: to /tə/, the /ðə/.", uz: "Kuchli: WANT, GO, PARK. Kuchsiz: to /tə/, the /ðə/." },
          },
          {
            en: "There's a cup of tea on the table.", tr: { ru: "На столе чашка чая.", uz: "Stolda bir piyola choy bor." }, hl: "a cup of tea",
            note: { en: "a cup of tea = /ə ˈkʌp əv ˈtiː/ — three weak sounds.", ru: "a cup of tea = /ə ˈkʌp əv ˈtiː/ — три слабых звука.", uz: "a cup of tea = /ə ˈkʌp əv ˈtiː/ — uchta kuchsiz tovush." },
          },
          { en: "Where is the hotel?", tr: { ru: "Где гостиница?", uz: "Mehmonxona qayerda?" }, hl: "hotel" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "photograph", ipa: "/ˈfəʊtəɡrɑːf/", pos: "noun", def: { en: "a picture from a camera; PHO-to-graph", ru: "снимок с камеры; PHO-to-graph", uz: "kamera bilan olingan rasm; PHO-to-graph" }, tr: { ru: "фотография", uz: "surat, fotosurat" }, ex: "This is a photograph of my family.", exTr: { ru: "Это фотография моей семьи.", uz: "Bu oilamning surati." } },
          { w: "tomato", ipa: "/təˈmɑːtəʊ/", pos: "noun", def: { en: "a red vegetable for salads; to-MA-to", ru: "красный овощ для салата; to-MA-to", uz: "salat uchun qizil sabzavot; to-MA-to" }, tr: { ru: "помидор", uz: "pomidor" }, ex: "Uzbek tomatoes are very sweet.", exTr: { ru: "Узбекские помидоры очень сладкие.", uz: "O‘zbek pomidorlari juda shirin." } },
          { w: "potato", ipa: "/pəˈteɪtəʊ/", pos: "noun", def: { en: "a vegetable from the ground; po-TA-to", ru: "овощ, растущий в земле; po-TA-to", uz: "yerda o‘sadigan sabzavot; po-TA-to" }, tr: { ru: "картофель", uz: "kartoshka" }, ex: "We need potatoes for the soup.", exTr: { ru: "Для супа нужна картошка.", uz: "Sho‘rva uchun kartoshka kerak." } },
          { w: "computer", ipa: "/kəmˈpjuːtə/", pos: "noun", def: { en: "a machine for work, games and the Internet; com-PU-ter", ru: "машина для работы, игр и интернета; com-PU-ter", uz: "ish, o‘yin va internet uchun mashina; com-PU-ter" }, tr: { ru: "компьютер", uz: "kompyuter" }, ex: "I do my homework on the computer.", exTr: { ru: "Я делаю уроки на компьютере.", uz: "Men uy vazifamni kompyuterda qilaman." } },
          { w: "banana", ipa: "/bəˈnɑːnə/", pos: "noun", def: { en: "a long yellow fruit; ba-NA-na, two schwas", ru: "длинный жёлтый фрукт; ba-NA-na, две шва", uz: "uzun sariq meva; ba-NA-na, ikkita shva" }, tr: { ru: "банан", uz: "banan" }, ex: "I eat a banana every morning.", exTr: { ru: "Я ем банан каждое утро.", uz: "Men har kuni ertalab banan yeyman." } },
          { w: "teacher", ipa: "/ˈtiːtʃə/", pos: "noun", def: { en: "a person who teaches; TEA-cher", ru: "человек, который учит; TEA-cher", uz: "dars beradigan odam; TEA-cher" }, tr: { ru: "учитель", uz: "o‘qituvchi" }, ex: "Our teacher is from London.", exTr: { ru: "Наш учитель из Лондона.", uz: "O‘qituvchimiz Londondan." } },
          { w: "beautiful", ipa: "/ˈbjuːtɪfl/", pos: "adjective", def: { en: "very nice to look at; BEAU-ti-ful", ru: "очень красивый; BEAU-ti-ful", uz: "juda chiroyli; BEAU-ti-ful" }, tr: { ru: "красивый", uz: "go‘zal" }, ex: "What a beautiful day!", exTr: { ru: "Какой прекрасный день!", uz: "Qanday go‘zal kun!" } },
          { w: "hotel", ipa: "/həʊˈtel/", pos: "noun", def: { en: "a place where you pay to sleep on holiday; ho-TEL", ru: "место, где платят за ночлег в поездке; ho-TEL", uz: "safarda pul to‘lab tunaydigan joy; ho-TEL" }, tr: { ru: "гостиница", uz: "mehmonxona" }, ex: "Our hotel is near the station.", exTr: { ru: "Наша гостиница рядом с вокзалом.", uz: "Mehmonxonamiz vokzal yaqinida." } },
          { w: "chocolate", ipa: "/ˈtʃɒklət/", pos: "noun", def: { en: "a sweet brown food; only TWO syllables: CHOC-late", ru: "сладкое коричневое лакомство; всего ДВА слога: CHOC-late", uz: "shirin jigarrang taom; faqat IKKI bo‘g‘in: CHOC-late" }, tr: { ru: "шоколад", uz: "shokolad" }, ex: "Do you want some chocolate?", exTr: { ru: "Хочешь шоколада?", uz: "Shokolad xohlaysanmi?" } },
          { w: "relax", ipa: "/rɪˈlæks/", pos: "verb", def: { en: "to rest and feel calm; re-LAX", ru: "отдыхать, расслабляться; re-LAX", uz: "dam olmoq, bo‘shashmoq; re-LAX" }, tr: { ru: "отдыхать", uz: "dam olmoq" }, ex: "I relax with music after school.", exTr: { ru: "После школы я отдыхаю под музыку.", uz: "Maktabdan keyin musiqa tinglab dam olaman." } },
          { w: "Internet", ipa: "/ˈɪntənet/", pos: "noun", def: { en: "the world computer network; IN-ter-net", ru: "всемирная сеть; IN-ter-net (не «интернЕт»)", uz: "butun dunyo tarmog‘i; IN-ter-net" }, tr: { ru: "интернет", uz: "internet" }, ex: "I read the news on the Internet.", exTr: { ru: "Я читаю новости в интернете.", uz: "Men yangiliklarni internetda o‘qiyman." } },
          { w: "yesterday", ipa: "/ˈjestədeɪ/", pos: "adverb", def: { en: "the day before today; YES-ter-day", ru: "день перед сегодняшним; YES-ter-day", uz: "bugundan oldingi kun; YES-ter-day" }, tr: { ru: "вчера", uz: "kecha" }, ex: "Yesterday was Sunday.", exTr: { ru: "Вчера было воскресенье.", uz: "Kecha yakshanba edi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Sara", voice: "f", text: "What do we need for the salad?", tr: { ru: "Что нам нужно для салата?", uz: "Salat uchun nima kerak?" } },
          { who: "Olga", voice: "f2", text: "Tomatoes, potatoes and a big cucumber.", tr: { ru: "Помидоры, картошка и большой огурец.", uz: "Pomidor, kartoshka va katta bodring." } },
          { who: "Sara", voice: "f", text: "And for dessert?", tr: { ru: "А на десерт?", uz: "Desertga-chi?" } },
          { who: "Olga", voice: "f2", text: "Bananas and some chocolate.", tr: { ru: "Бананы и немного шоколада.", uz: "Banan va ozgina shokolad." } },
          { who: "Sara", voice: "f", text: "Can I take a photograph of the market? It's beautiful!", tr: { ru: "Можно я сфотографирую рынок? Он красивый!", uz: "Bozorni suratga olsam bo‘ladimi? Juda chiroyli!" } },
          { who: "Olga", voice: "f2", text: "Of course. Then let's go back to the hotel and relax.", tr: { ru: "Конечно. Потом вернёмся в гостиницу и отдохнём.", uz: "Albatta. Keyin mehmonxonaga qaytib dam olamiz." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "pho-to-GRAPH", right: "PHO-to-graph /ˈfəʊtəɡrɑːf/",
            why: { en: "Stress the 1st syllable. Don't copy the Russian «фотограф».", ru: "Ударение на 1-й слог. Не переносите ударение из русского «фотогрАф».", uz: "Urg‘u 1-bo‘g‘inda. Ruscha “fotograf” dagi urg‘uni ko‘chirmang." },
          },
          {
            wrong: "cho-co-LATE (3 syllables)", right: "CHOC-late /ˈtʃɒklət/ (2 syllables)",
            why: { en: "The middle o is silent: CHOC-late. Stress the 1st syllable.", ru: "Средняя o не произносится: CHOC-late. Ударение на 1-й слог.", uz: "O‘rtadagi o o‘qilmaydi: CHOC-late. Urg‘u 1-bo‘g‘inda." },
          },
          {
            wrong: "tea-CHER, mo-THER (stress at the end)", right: "TEA-cher, MO-ther",
            why: { en: "Most 2-syllable nouns stress the 1st syllable; the end is a weak schwa /ə/.", ru: "Большинство двусложных существительных — с ударением на 1-й слог; конец — слабая шва /ə/.", uz: "O‘zbek tilida urg‘u odatda oxirida bo‘ladi, lekin ko‘pchilik ikki bo‘g‘inli inglizcha otlarda u 1-bo‘g‘inda; oxiri — kuchsiz shva /ə/." },
          },
          {
            wrong: "in-ter-NET", right: "IN-ter-net /ˈɪntənet/",
            why: { en: "English stresses the 1st syllable: IN-ter-net.", ru: "В английском ударение на 1-й слог: IN-ter-net, а не «интернЕт».", uz: "Inglizchada urg‘u 1-bo‘g‘inda: IN-ter-net." },
          },
          {
            wrong: "I WANT TO GO TO THE PARK. (every word strong)", right: "I WANT to GO to the PARK.",
            why: { en: "Only the important words are strong. to and the are weak: /tə/, /ðə/.", ru: "Сильные только важные слова. to и the — слабые: /tə/, /ðə/.", uz: "Faqat muhim so‘zlar kuchli. to va the — kuchsiz: /tə/, /ðə/." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-stress-e1", kind: "mc", instr: CHOOSE,
          prompt: "Where is the stress in “teacher”?",
          options: ["TEA-cher (1st syllable)", "tea-CHER (2nd syllable)"], answer: 0,
          wrong: { 1: { en: "The end of teacher is a weak schwa /ə/.", ru: "Конец слова teacher — слабая шва /ə/.", uz: "teacher ning oxiri — kuchsiz shva /ə/." } },
          hint: { en: "Most 2-syllable nouns stress the 1st syllable.", ru: "У большинства двусложных существительных ударение на 1-й слог.", uz: "Ko‘pchilik ikki bo‘g‘inli otlarda urg‘u 1-bo‘g‘inda." },
          why: { en: "/ˈtiːtʃə/ — TEA-cher.", ru: "/ˈtiːtʃə/ — TEA-cher.", uz: "/ˈtiːtʃə/ — TEA-cher." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-stress-e2", kind: "listen", instr: LISTEN,
          say: "photograph", prompt: "Which syllable is stressed?",
          options: ["PHO-to-graph (1st)", "pho-TO-graph (2nd)", "pho-to-GRAPH (3rd)"], answer: 0,
          wrong: { 2: { en: "That is the Russian stress («фотограф»). In English it is the 1st syllable.", ru: "Это русское ударение («фотогрАф»). В английском — 1-й слог.", uz: "Bu ruscha urg‘u. Inglizchada — 1-bo‘g‘in." } },
          hint: { en: "Which part is longer and louder?", ru: "Какая часть длиннее и громче?", uz: "Qaysi qism uzunroq va balandroq?" },
          why: { en: "/ˈfəʊtəɡrɑːf/ — PHO-to-graph.", ru: "/ˈfəʊtəɡrɑːf/ — PHO-to-graph.", uz: "/ˈfəʊtəɡrɑːf/ — PHO-to-graph." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-stress-e3", kind: "listen", instr: LISTEN,
          say: "tomato", prompt: "Which syllable is stressed?",
          options: ["TO-ma-to (1st)", "to-MA-to (2nd)", "to-ma-TO (3rd)"], answer: 1,
          hint: { en: "The first syllable is a weak schwa.", ru: "Первый слог — слабая шва.", uz: "Birinchi bo‘g‘in — kuchsiz shva." },
          why: { en: "/təˈmɑːtəʊ/ — to-MA-to.", ru: "/təˈmɑːtəʊ/ — to-MA-to.", uz: "/təˈmɑːtəʊ/ — to-MA-to." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-stress-e4", kind: "listen", instr: LISTEN,
          say: "computer", prompt: "Which syllable is stressed?",
          options: ["COM-pu-ter (1st)", "com-PU-ter (2nd)", "com-pu-TER (3rd)"], answer: 1,
          hint: { en: "Listen for the long /juː/.", ru: "Слушайте долгий /juː/.", uz: "Cho‘ziq /juː/ ga quloq soling." },
          why: { en: "/kəmˈpjuːtə/ — com-PU-ter.", ru: "/kəmˈpjuːtə/ — com-PU-ter.", uz: "/kəmˈpjuːtə/ — com-PU-ter." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-stress-e5", kind: "listen", instr: LISTEN,
          say: "hotel", prompt: "Which syllable is stressed?",
          options: ["HO-tel (1st)", "ho-TEL (2nd)"], answer: 1,
          hint: { en: "This noun is different from most 2-syllable nouns.", ru: "Это существительное — исключение.", uz: "Bu ot — istisno." },
          why: { en: "/həʊˈtel/ — ho-TEL, stress on the 2nd syllable.", ru: "/həʊˈtel/ — ho-TEL, ударение на 2-й слог.", uz: "/həʊˈtel/ — ho-TEL, urg‘u 2-bo‘g‘inda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-stress-e6", kind: "mc", instr: CHOOSE,
          prompt: "How many syllables does “chocolate” have in normal speech?",
          options: ["two: CHOC-late", "three: cho-co-late", "four: cho-co-la-te"], answer: 0,
          hint: { en: "The middle o is silent.", ru: "Средняя o не читается.", uz: "O‘rtadagi o o‘qilmaydi." },
          why: { en: "/ˈtʃɒklət/ — two syllables: CHOC-late.", ru: "/ˈtʃɒklət/ — два слога: CHOC-late.", uz: "/ˈtʃɒklət/ — ikki bo‘g‘in: CHOC-late." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-stress-e7", kind: "match",
          instr: { en: "Match the word with its stress pattern (O = strong, o = weak).", ru: "Соедините слово с его ударной схемой (O — сильный слог, o — слабый).", uz: "So‘zni urg‘u sxemasi bilan moslang (O — kuchli bo‘g‘in, o — kuchsiz)." },
          pairs: [
            { en: "water", m: { en: "Oo — WA-ter", ru: "Oo — WA-ter", uz: "Oo — WA-ter" } },
            { en: "relax", m: { en: "oO — re-LAX", ru: "oO — re-LAX", uz: "oO — re-LAX" } },
            { en: "beautiful", m: { en: "Ooo — BEAU-ti-ful", ru: "Ooo — BEAU-ti-ful", uz: "Ooo — BEAU-ti-ful" } },
            { en: "banana", m: { en: "oOo — ba-NA-na", ru: "oOo — ba-NA-na", uz: "oOo — ba-NA-na" } },
          ],
          hint: { en: "Say each word aloud and tap the table on the strong syllable.", ru: "Скажите каждое слово вслух и стукните по столу на сильном слоге.", uz: "Har bir so‘zni ovoz chiqarib ayting va kuchli bo‘g‘inda stolga uring." },
          why: { en: "WA-ter Oo, re-LAX oO, BEAU-ti-ful Ooo, ba-NA-na oOo.", ru: "WA-ter Oo, re-LAX oO, BEAU-ti-ful Ooo, ba-NA-na oOo.", uz: "WA-ter Oo, re-LAX oO, BEAU-ti-ful Ooo, ba-NA-na oOo." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-stress-e8", kind: "multi",
          instr: { en: "Choose all the words with stress on the FIRST syllable.", ru: "Выберите все слова с ударением на ПЕРВЫЙ слог.", uz: "Urg‘usi BIRINCHI bo‘g‘inda bo‘lgan barcha so‘zlarni tanlang." },
          prompt: "Which words are stressed on the 1st syllable?",
          options: ["yesterday", "potato", "Internet", "begin", "happy"], answer: [0, 2, 4],
          hint: { en: "Two of them are like to-MA-to and re-LAX.", ru: "Два слова похожи на to-MA-to и re-LAX.", uz: "Ikkitasi to-MA-to va re-LAX ga o‘xshaydi." },
          why: { en: "YES-ter-day, IN-ter-net, HAP-py. But po-TA-to and be-GIN have stress on the 2nd syllable.", ru: "YES-ter-day, IN-ter-net, HAP-py. А po-TA-to и be-GIN — с ударением на 2-й слог.", uz: "YES-ter-day, IN-ter-net, HAP-py. po-TA-to va be-GIN da esa urg‘u 2-bo‘g‘inda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-stress-e9", kind: "mc", instr: CHOOSE,
          prompt: "In “a cup of tea”, how do we usually say “of”?",
          options: ["/ɒv/ — strong", "/əv/ — weak, with schwa"], answer: 1,
          hint: { en: "of is a small grammar word.", ru: "of — служебное слово.", uz: "of — kichik grammatik so‘z." },
          why: { en: "Grammar words are weak: /ə ˈkʌp əv ˈtiː/.", ru: "Служебные слова слабые: /ə ˈkʌp əv ˈtiː/.", uz: "Grammatik so‘zlar kuchsiz: /ə ˈkʌp əv ˈtiː/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-stress-e10", kind: "multi",
          instr: { en: "Choose all the stressed (strong) words.", ru: "Выберите все ударные (сильные) слова.", uz: "Barcha urg‘uli (kuchli) so‘zlarni tanlang." },
          prompt: "I want to buy a new computer. — Which words are strong?",
          options: ["want", "to", "buy", "a", "new", "computer"], answer: [0, 2, 4, 5],
          hint: { en: "Verbs, adjectives and nouns are strong.", ru: "Глаголы, прилагательные и существительные — сильные.", uz: "Fe’llar, sifatlar va otlar kuchli." },
          why: { en: "I WANT to BUY a NEW comPUter. to and a are weak: /tə/, /ə/.", ru: "I WANT to BUY a NEW comPUter. to и a — слабые: /tə/, /ə/.", uz: "I WANT to BUY a NEW comPUter. to va a kuchsiz: /tə/, /ə/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-stress-e11", kind: "listen", instr: LISTEN,
          say: "I want to go to the park.", prompt: "Which words are strong?",
          options: ["want, go, park", "I, to, the", "to, go, the"], answer: 0,
          hint: { en: "The words with the meaning.", ru: "Слова, которые несут смысл.", uz: "Ma’no tashiydigan so‘zlar." },
          why: { en: "I WANT to GO to the PARK — the words with meaning are strong.", ru: "I WANT to GO to the PARK — сильные слова несут смысл.", uz: "I WANT to GO to the PARK — ma’noli so‘zlar kuchli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-stress-e12", kind: "fill",
          instr: { en: "Write the name of the sound /ə/.", ru: "Напишите название звука /ə/.", uz: "/ə/ tovushining nomini yozing." },
          prompt: "The short, weak sound /ə/ in a, the, to and at the end of teacher is called ___.",
          answer: ["schwa", "a schwa", "the schwa"],
          tr: { ru: "Короткий слабый звук /ə/ в a, the, to и на конце teacher называется шва.", uz: "a, the, to va teacher oxiridagi qisqa kuchsiz /ə/ tovushi shva deb ataladi." },
          hint: { en: "It begins with sch-.", ru: "Начинается с sch-.", uz: "sch- bilan boshlanadi." },
          why: { en: "schwa /ʃwɑː/ — the most common sound in English.", ru: "schwa /ʃwɑː/ — самый частый звук английского.", uz: "schwa /ʃwɑː/ — ingliz tilidagi eng ko‘p uchraydigan tovush." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-stress-e13", kind: "listen", instr: LISTEN,
          say: "Bananas and some chocolate.", prompt: "What do Sara and Olga buy for dessert?",
          options: ["bananas and chocolate", "tomatoes and potatoes", "cake and tea"], answer: 0,
          hint: { en: "Remember the dialogue at the market.", ru: "Вспомните диалог на рынке.", uz: "Bozordagi suhbatni eslang." },
          why: { en: "ba-NA-nas and some CHOC-late.", ru: "ba-NA-nas and some CHOC-late.", uz: "ba-NA-nas and some CHOC-late." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-stress-e14", kind: "dict", instr: DICT,
          say: "Do you want a banana or a tomato?",
          answer: ["Do you want a banana or a tomato?"],
          hint: { en: "Eight words. Listen for the weak a /ə/.", ru: "Восемь слов. Слушайте слабое a /ə/.", uz: "Sakkiz so‘z. Kuchsiz a /ə/ ga quloq soling." },
          why: { en: "Do you WANT a ba-NA-na or a to-MA-to? — a is weak /ə/.", ru: "Do you WANT a ba-NA-na or a to-MA-to? — a слабое /ə/.", uz: "Do you WANT a ba-NA-na or a to-MA-to? — a kuchsiz /ə/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-stress-e15", kind: "dict", instr: DICT,
          say: "My teacher has a new computer.",
          answer: ["My teacher has a new computer."],
          hint: { en: "Six words.", ru: "Шесть слов.", uz: "Olti so‘z." },
          why: { en: "My TEA-cher has a NEW com-PU-ter.", ru: "My TEA-cher has a NEW com-PU-ter.", uz: "My TEA-cher has a NEW com-PU-ter." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-stress-e16", kind: "order", instr: ORDER_Q,
          words: ["What", "is", "your", "teacher's", "name?"],
          tr: { ru: "Как зовут твоего учителя?", uz: "O‘qituvchingning ismi nima?" },
          hint: { en: "What + is + whose name?", ru: "What + is + чьё имя?", uz: "What + is + kimning ismi?" },
          why: { en: "What is your TEA-cher's NAME? — the question word and nouns are strong.", ru: "What is your TEA-cher's NAME? — вопросительное слово и существительные сильные.", uz: "What is your TEA-cher's NAME? — so‘roq so‘zi va otlar kuchli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-stress-e17", kind: "order", instr: ORDER_Q,
          words: ["Where", "is", "the", "computer", "room?"],
          tr: { ru: "Где компьютерный класс?", uz: "Kompyuter xonasi qayerda?" },
          hint: { en: "Where + is + the + place?", ru: "Where + is + the + место?", uz: "Where + is + the + joy?" },
          why: { en: "WHERE is the com-PU-ter ROOM? — the is weak /ðə/.", ru: "WHERE is the com-PU-ter ROOM? — the слабое /ðə/.", uz: "WHERE is the com-PU-ter ROOM? — the kuchsiz /ðə/." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Tap the table on each strong syllable. Make the small words short and quick.",
          ru: "Послушайте и повторите. Стучите по столу на каждом сильном слоге. Маленькие слова произносите коротко и быстро.",
          uz: "Tinglang va takrorlang. Har bir kuchli bo‘g‘inda stolga uring. Kichik so‘zlarni qisqa va tez ayting.",
        },
        lines: [
          { voice: "f", text: "teacher, mother, water, happy.", tr: { ru: "Ударение на 1-й слог: TEA-cher, MO-ther, WA-ter, HAP-py.", uz: "Urg‘u 1-bo‘g‘inda: TEA-cher, MO-ther, WA-ter, HAP-py." } },
          { voice: "m", text: "banana, tomato, computer, potato.", tr: { ru: "Ударение на 2-й слог: ba-NA-na, to-MA-to, com-PU-ter, po-TA-to.", uz: "Urg‘u 2-bo‘g‘inda: ba-NA-na, to-MA-to, com-PU-ter, po-TA-to." } },
          { voice: "f2", text: "photograph, beautiful, yesterday, Internet.", tr: { ru: "Ударение на 1-й из трёх: PHO-to-graph, BEAU-ti-ful, YES-ter-day, IN-ter-net.", uz: "Urg‘u uchtadan 1-bo‘g‘inda: PHO-to-graph, BEAU-ti-ful, YES-ter-day, IN-ter-net." } },
          { voice: "m2", text: "I want to go to the park.", tr: { ru: "Я хочу пойти в парк. (Сильные: WANT, GO, PARK.)", uz: "Men bog‘ga borishni xohlayman. (Kuchli: WANT, GO, PARK.)" } },
          { voice: "f", text: "There's a cup of tea on the table.", tr: { ru: "На столе чашка чая. (Сильные: CUP, TEA, TA-ble.)", uz: "Stolda bir piyola choy bor. (Kuchli: CUP, TEA, TA-ble.)" } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write 5 sentences about food you like and things at home. Use at least six words with 2 or 3 syllables from the lesson. Write the stressed syllable in CAPITAL letters, for example: My TEA-cher has a com-PU-ter.",
          ru: "Напишите 5 предложений о еде, которую вы любите, и о вещах дома. Используйте не менее шести двух- и трёхсложных слов из урока. Ударный слог пишите ЗАГЛАВНЫМИ буквами, например: My TEA-cher has a com-PU-ter.",
          uz: "Yoqtirgan taomlaringiz va uydagi narsalar haqida 5 ta gap yozing. Darsdagi kamida oltita ikki va uch bo‘g‘inli so‘z ishlating. Urg‘uli bo‘g‘inni KATTA harflar bilan yozing, masalan: My TEA-cher has a com-PU-ter.",
        },
        tips: [
          { en: "Check the ˈ mark in a dictionary if you are not sure.", ru: "Если не уверены, проверьте знак ˈ в словаре.", uz: "Ishonchingiz komil bo‘lmasa, lug‘atdagi ˈ belgisini tekshiring." },
          { en: "Read your sentences aloud: strong words slow, small words fast.", ru: "Прочитайте предложения вслух: сильные слова медленно, маленькие — быстро.", uz: "Gaplarni ovoz chiqarib o‘qing: kuchli so‘zlar sekin, kichik so‘zlar tez." },
        ],
        model: "I love ba-NA-nas and CHOC-late. My MO-ther makes to-MA-to salad on Sundays. We have a new com-PU-ter at home. I take PHO-to-graphs of my FA-mi-ly in the garden. My SIS-ter is a TEA-cher, and she reads a lot on the IN-ter-net.",
        modelTr: {
          ru: "Я люблю бананы и шоколад. Мама делает салат из помидоров по воскресеньям. У нас дома новый компьютер. Я фотографирую свою семью в саду. Моя сестра — учитель, и она много читает в интернете.",
          uz: "Men banan va shokoladni yaxshi ko‘raman. Onam yakshanba kunlari pomidor salati qiladi. Uyimizda yangi kompyuter bor. Men bog‘da oilamni suratga olaman. Opam o‘qituvchi, u internetda ko‘p o‘qiydi.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-stress-q1", kind: "mc", instr: CHOOSE,
        prompt: "Where is the stress in “banana”?",
        options: ["BA-na-na (1st)", "ba-NA-na (2nd)", "ba-na-NA (3rd)"], answer: 1,
        hint: { en: "The first and last syllables are schwa.", ru: "Первый и последний слоги — шва.", uz: "Birinchi va oxirgi bo‘g‘inlar — shva." },
        why: { en: "/bəˈnɑːnə/ — ba-NA-na.", ru: "/bəˈnɑːnə/ — ba-NA-na.", uz: "/bəˈnɑːnə/ — ba-NA-na." },
      },
      {
        id: "a1-stress-q2", kind: "listen", instr: LISTEN,
        say: "beautiful", prompt: "Which syllable is stressed?",
        options: ["BEAU-ti-ful (1st)", "beau-TI-ful (2nd)", "beau-ti-FUL (3rd)"], answer: 0,
        hint: { en: "The strong syllable has the long /juː/.", ru: "В сильном слоге — долгий /juː/.", uz: "Kuchli bo‘g‘inda cho‘ziq /juː/ bor." },
        why: { en: "/ˈbjuːtɪfl/ — BEAU-ti-ful.", ru: "/ˈbjuːtɪfl/ — BEAU-ti-ful.", uz: "/ˈbjuːtɪfl/ — BEAU-ti-ful." },
      },
      {
        id: "a1-stress-q3", kind: "mc", instr: CHOOSE,
        prompt: "Which word is usually WEAK in a sentence?",
        options: ["the", "park", "want"], answer: 0,
        hint: { en: "Small grammar words are weak.", ru: "Служебные слова — слабые.", uz: "Kichik grammatik so‘zlar kuchsiz." },
        why: { en: "the /ðə/ is a grammar word — weak. park and want carry meaning.", ru: "the /ðə/ — служебное слово, слабое. park и want несут смысл.", uz: "the /ðə/ — grammatik so‘z, kuchsiz. park va want ma’no tashiydi." },
      },
      {
        id: "a1-stress-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which word has stress on the 2nd syllable?",
        options: ["happy", "relax", "water"], answer: 1,
        hint: { en: "Many 2-syllable verbs stress the 2nd syllable.", ru: "У многих двусложных глаголов ударение на 2-й слог.", uz: "Ko‘p ikki bo‘g‘inli fe’llarda urg‘u 2-bo‘g‘inda." },
        why: { en: "re-LAX /rɪˈlæks/. HAP-py and WA-ter stress the 1st.", ru: "re-LAX /rɪˈlæks/. HAP-py и WA-ter — ударение на 1-й.", uz: "re-LAX /rɪˈlæks/. HAP-py va WA-ter — urg‘u 1-bo‘g‘inda." },
      },
      {
        id: "a1-stress-q5", kind: "dict", instr: DICT,
        say: "My teacher likes chocolate.",
        answer: ["My teacher likes chocolate."],
        hint: { en: "Four words.", ru: "Четыре слова.", uz: "To‘rt so‘z." },
        why: { en: "My TEA-cher LIKES CHOC-late.", ru: "My TEA-cher LIKES CHOC-late.", uz: "My TEA-cher LIKES CHOC-late." },
      },
    ],
  },
  {
    id: "a1-inton", level: "a1", unit: "a1-u15", title: "Intonation: 13 or 30?",
    mins: 15, skills: ["pronunciation", "listening", "speaking"],
    goal: {
      en: "You will be able to hear and say the difference between -teen and -ty numbers (13/30, 14/40…), understand prices and ages, and use rising and falling intonation in questions and lists.",
      ru: "Вы научитесь различать на слух и произносить числа на -teen и -ty (13/30, 14/40…), понимать цены и возраст и использовать восходящую и нисходящую интонацию в вопросах и перечислениях.",
      uz: "Siz -teen va -ty bilan tugaydigan sonlarni (13/30, 14/40…) eshitib farqlash va aytishni, narx va yoshni tushunishni hamda savol va sanashlarda ko‘tariluvchi va tushuvchi ohangni ishlatishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "13 or 30? Listen to the stress", ru: "13 или 30? Слушайте ударение", uz: "13 mi yoki 30 mi? Urg‘uga quloq soling" },
        body: {
          en: "-teen numbers (13–19) have the stress at the END and a long /iː/: thir-TEEN /ˌθɜːˈtiːn/. -ty numbers (20, 30…90) have the stress at the BEGINNING and a short, weak end: THIR-ty /ˈθɜːti/. Also listen for the n: thirteen has /n/ at the end, thirty does not. When you count (13, 14, 15…) people sometimes move the stress, but when the number is important (a price, an age, a room), stress -TEEN clearly. If you are not sure, ask: “One-three or three-zero?”",
          ru: "У чисел на -teen (13–19) ударение в КОНЦЕ и долгий /iː/: thir-TEEN /ˌθɜːˈtiːn/. У чисел на -ty (20, 30…90) ударение в НАЧАЛЕ, а конец короткий и слабый: THIR-ty /ˈθɜːti/. Слушайте и звук n: в thirteen на конце /n/, в thirty — нет. При счёте (13, 14, 15…) ударение иногда смещается, но когда число важно (цена, возраст, номер комнаты), чётко выделяйте -TEEN. Если не уверены, переспросите: «One-three or three-zero?»",
          uz: "-teen bilan tugaydigan sonlarda (13–19) urg‘u OXIRIDA va cho‘ziq /iː/ bor: thir-TEEN /ˌθɜːˈtiːn/. -ty bilan tugaydigan sonlarda (20, 30…90) urg‘u BOSHIDA, oxiri esa qisqa va kuchsiz: THIR-ty /ˈθɜːti/. Diqqat: o‘zbek tilida urg‘u odatda oxirgi bo‘g‘inda, shuning uchun thir-TY deb aytsangiz, ingliz uni thirteen deb eshitadi! n tovushiga ham quloq soling: thirteen oxirida /n/ bor, thirty da yo‘q. Ishonchingiz komil bo‘lmasa, so‘rang: “One-three or three-zero?”",
        },
        rules: [
          { en: "13 thir-TEEN · 14 four-TEEN · 15 fif-TEEN · 16 six-TEEN · 17 seven-TEEN · 18 eigh-TEEN · 19 nine-TEEN", ru: "13 thir-TEEN · 14 four-TEEN · 15 fif-TEEN · 16 six-TEEN · 17 seven-TEEN · 18 eigh-TEEN · 19 nine-TEEN", uz: "13 thir-TEEN · 14 four-TEEN · 15 fif-TEEN · 16 six-TEEN · 17 seven-TEEN · 18 eigh-TEEN · 19 nine-TEEN" },
          { en: "30 THIR-ty · 40 FOR-ty · 50 FIF-ty · 60 SIX-ty · 70 SEV-en-ty · 80 EIGH-ty · 90 NINE-ty", ru: "30 THIR-ty · 40 FOR-ty · 50 FIF-ty · 60 SIX-ty · 70 SEV-en-ty · 80 EIGH-ty · 90 NINE-ty", uz: "30 THIR-ty · 40 FOR-ty · 50 FIF-ty · 60 SIX-ty · 70 SEV-en-ty · 80 EIGH-ty · 90 NINE-ty" },
          { en: "Spelling: fourteen but forty (no u!); fifteen, fifty (not fiveteen).", ru: "Правописание: fourteen, но forty (без u!); fifteen, fifty (не fiveteen).", uz: "Imlo: fourteen, lekin forty (u siz!); fifteen, fifty (fiveteen emas)." },
        ],
        pattern: "-TEEN: thir-TEEN /iːn/ · -ty: THIR-ty /i/",
      },
      {
        t: "explain",
        head: { en: "Up ↗ or down ↘? The music of questions and lists", ru: "Вверх ↗ или вниз ↘? Мелодия вопросов и перечислений", uz: "Yuqoriga ↗ mi yoki pastga ↘ mi? Savol va sanash ohangi" },
        body: {
          en: "Intonation is the music of a sentence: the voice goes up ↗ or down ↘ at the end. Statements and Wh-questions (what, where, how old…) usually go DOWN: Where do you live? ↘ Yes/No questions usually go UP: Do you like tea? ↗ In a list, the voice goes up on each item and down on the last one: apples ↗, bread ↗ and milk ↘. A rise also checks a number: Thirteen? ↗ Don't use a fall on a Yes/No question — it can sound rude, like an order.",
          ru: "Интонация — это мелодия предложения: в конце голос идёт вверх ↗ или вниз ↘. Утверждения и вопросы с вопросительным словом (what, where, how old…) обычно идут ВНИЗ: Where do you live? ↘ Общие вопросы (да/нет) обычно идут ВВЕРХ: Do you like tea? ↗ В русском голос резко поднимается на главном слове и потом падает, а в английском подъём продолжается до конца. В перечислении голос поднимается на каждом пункте и падает на последнем: apples ↗, bread ↗ and milk ↘. Подъём помогает и переспросить число: Thirteen? ↗ Не используйте падение в вопросе да/нет — это может звучать грубо, как приказ.",
          uz: "Intonatsiya — gapning ohangi: oxirida ovoz yuqoriga ↗ yoki pastga ↘ ketadi. Darak gaplar va so‘roq so‘zli savollar (what, where, how old…) odatda PASTGA tushadi: Where do you live? ↘ Ha/yo‘q savollari odatda YUQORIGA ko‘tariladi: Do you like tea? ↗ Sanashda ovoz har bir narsada ko‘tariladi va oxirgisida tushadi: apples ↗, bread ↗ and milk ↘. Ko‘tariluvchi ohang sonni qayta so‘rashga ham yordam beradi: Thirteen? ↗ Ha/yo‘q savolida tushuvchi ohangni ishlatmang — qo‘pol, buyruqdek eshitilishi mumkin.",
        },
        rules: [
          { en: "Yes/No question ↗: Are you a student? ↗ Is it thirty? ↗", ru: "Вопрос да/нет ↗: Are you a student? ↗ Is it thirty? ↗", uz: "Ha/yo‘q savoli ↗: Are you a student? ↗ Is it thirty? ↗" },
          { en: "Wh-question and statement ↘: How old are you? ↘ I'm nineteen. ↘", ru: "Вопрос с вопросительным словом и утверждение ↘: How old are you? ↘ I'm nineteen. ↘", uz: "So‘roq so‘zli savol va darak gap ↘: How old are you? ↘ I'm nineteen. ↘" },
          { en: "List: ↗, ↗ and ↘. Choice: fourteen ↗ or forty ↘?", ru: "Перечисление: ↗, ↗ и ↘. Выбор: fourteen ↗ or forty ↘?", uz: "Sanash: ↗, ↗ va ↘. Tanlov: fourteen ↗ or forty ↘?" },
        ],
        pattern: "Yes/No ↗ · Wh- ↘ · list ↗ ↗ ↘",
      },
      {
        t: "examples",
        items: [
          { en: "I'm thirteen years old.", tr: { ru: "Мне тринадцать лет.", uz: "Men o‘n uch yoshdaman." }, hl: "thirteen" },
          { en: "My father is thirty-five.", tr: { ru: "Моему папе тридцать пять.", uz: "Otam o‘ttiz besh yoshda." }, hl: "thirty" },
          { en: "This T-shirt is fifteen pounds.", tr: { ru: "Эта футболка стоит пятнадцать фунтов.", uz: "Bu futbolka o‘n besh funt turadi." }, hl: "fifteen pounds" },
          { en: "That bag is forty pounds.", tr: { ru: "Та сумка стоит сорок фунтов.", uz: "Anavi sumka qirq funt turadi." }, hl: "forty" },
          { en: "Room eighteen, please.", tr: { ru: "Комната восемнадцать, пожалуйста.", uz: "O‘n sakkizinchi xona, iltimos." }, hl: "eighteen" },
          {
            en: "Do you like tea?", tr: { ru: "Ты любишь чай?", uz: "Choyni yoqtirasanmi?" }, hl: "Do you like tea?",
            note: { en: "Yes/No question: the voice goes up ↗ at the end.", ru: "Вопрос да/нет: голос в конце идёт вверх ↗.", uz: "Ha/yo‘q savoli: oxirida ovoz yuqoriga ko‘tariladi ↗." },
          },
          {
            en: "Where do you live?", tr: { ru: "Где ты живёшь?", uz: "Qayerda yashaysan?" }, hl: "Where do you live?",
            note: { en: "Wh-question: the voice goes down ↘.", ru: "Вопрос с where: голос идёт вниз ↘.", uz: "where li savol: ovoz pastga tushadi ↘." },
          },
          {
            en: "I need apples, bread and milk.", tr: { ru: "Мне нужны яблоки, хлеб и молоко.", uz: "Menga olma, non va sut kerak." }, hl: "apples, bread and milk",
            note: { en: "List: apples ↗, bread ↗ and milk ↘.", ru: "Перечисление: apples ↗, bread ↗ and milk ↘.", uz: "Sanash: apples ↗, bread ↗ and milk ↘." },
          },
          { en: "Is it fourteen or forty?", tr: { ru: "Четырнадцать или сорок?", uz: "O‘n to‘rtmi yoki qirqmi?" }, hl: "fourteen or forty" },
          { en: "Are you nineteen?", tr: { ru: "Тебе девятнадцать?", uz: "Sen o‘n to‘qqiz yoshdamisan?" }, hl: "nineteen" },
          {
            en: "Seventy? No, seventeen!", tr: { ru: "Семьдесят? Нет, семнадцать!", uz: "Yetmish? Yo‘q, o‘n yetti!" }, hl: "seventeen",
            note: { en: "To correct, make -TEEN extra strong.", ru: "Исправляя, сильно выделите -TEEN.", uz: "Tuzatayotganda -TEEN ni kuchli ayting." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "thirteen", ipa: "/ˌθɜːˈtiːn/", pos: "number", def: { en: "13; stress on -TEEN", ru: "13; ударение на -TEEN", uz: "13; urg‘u -TEEN da" }, tr: { ru: "тринадцать", uz: "o‘n uch" }, ex: "My sister is thirteen.", exTr: { ru: "Моей сестре тринадцать.", uz: "Singlim o‘n uch yoshda." } },
          { w: "thirty", ipa: "/ˈθɜːti/", pos: "number", def: { en: "30; stress on THIR-", ru: "30; ударение на THIR-", uz: "30; urg‘u THIR- da" }, tr: { ru: "тридцать", uz: "o‘ttiz" }, ex: "There are thirty students in my class.", exTr: { ru: "В моём классе тридцать учеников.", uz: "Sinfimda o‘ttizta o‘quvchi bor." } },
          { w: "fourteen", ipa: "/ˌfɔːˈtiːn/", pos: "number", def: { en: "14; stress on -TEEN", ru: "14; ударение на -TEEN", uz: "14; urg‘u -TEEN da" }, tr: { ru: "четырнадцать", uz: "o‘n to‘rt" }, ex: "The bus number is fourteen.", exTr: { ru: "Номер автобуса — четырнадцать.", uz: "Avtobus raqami — o‘n to‘rt." } },
          { w: "forty", ipa: "/ˈfɔːti/", pos: "number", def: { en: "40; stress on FOR-; no u in the spelling", ru: "40; ударение на FOR-; пишется без u", uz: "40; urg‘u FOR- da; u siz yoziladi" }, tr: { ru: "сорок", uz: "qirq" }, ex: "My mother is forty.", exTr: { ru: "Моей маме сорок.", uz: "Onam qirq yoshda." } },
          { w: "fifteen", ipa: "/ˌfɪfˈtiːn/", pos: "number", def: { en: "15; stress on -TEEN", ru: "15; ударение на -TEEN", uz: "15; urg‘u -TEEN da" }, tr: { ru: "пятнадцать", uz: "o‘n besh" }, ex: "The lesson is fifteen minutes.", exTr: { ru: "Урок длится пятнадцать минут.", uz: "Dars o‘n besh daqiqa." } },
          { w: "fifty", ipa: "/ˈfɪfti/", pos: "number", def: { en: "50; stress on FIF-", ru: "50; ударение на FIF-", uz: "50; urg‘u FIF- da" }, tr: { ru: "пятьдесят", uz: "ellik" }, ex: "The ticket is fifty pounds.", exTr: { ru: "Билет стоит пятьдесят фунтов.", uz: "Chipta ellik funt turadi." } },
          { w: "sixteen", ipa: "/ˌsɪksˈtiːn/", pos: "number", def: { en: "16; stress on -TEEN", ru: "16; ударение на -TEEN", uz: "16; urg‘u -TEEN da" }, tr: { ru: "шестнадцать", uz: "o‘n olti" }, ex: "I'm sixteen today!", exTr: { ru: "Мне сегодня шестнадцать!", uz: "Bugun men o‘n olti yoshga to‘ldim!" } },
          { w: "sixty", ipa: "/ˈsɪksti/", pos: "number", def: { en: "60; stress on SIX-", ru: "60; ударение на SIX-", uz: "60; urg‘u SIX- da" }, tr: { ru: "шестьдесят", uz: "oltmish" }, ex: "There are sixty minutes in an hour.", exTr: { ru: "В часе шестьдесят минут.", uz: "Bir soatda oltmish daqiqa bor." } },
          { w: "eighteen", ipa: "/ˌeɪˈtiːn/", pos: "number", def: { en: "18; stress on -TEEN; only one t", ru: "18; ударение на -TEEN; одна буква t", uz: "18; urg‘u -TEEN da; bitta t" }, tr: { ru: "восемнадцать", uz: "o‘n sakkiz" }, ex: "Our flat is on floor eighteen.", exTr: { ru: "Наша квартира на восемнадцатом этаже.", uz: "Kvartiramiz o‘n sakkizinchi qavatda." } },
          { w: "eighty", ipa: "/ˈeɪti/", pos: "number", def: { en: "80; stress on EIGH-", ru: "80; ударение на EIGH-", uz: "80; urg‘u EIGH- da" }, tr: { ru: "восемьдесят", uz: "sakson" }, ex: "My great-grandmother is eighty.", exTr: { ru: "Моей прабабушке восемьдесят.", uz: "Katta buvim sakson yoshda." } },
          { w: "price", ipa: "/praɪs/", pos: "noun", def: { en: "how much money something costs", ru: "сколько денег что-то стоит", uz: "biror narsa qancha pul turishi" }, tr: { ru: "цена", uz: "narx" }, ex: "What's the price of this bag?", exTr: { ru: "Какая цена у этой сумки?", uz: "Bu sumkaning narxi qancha?" } },
          { w: "cost", ipa: "/kɒst/", pos: "verb", def: { en: "to have a price", ru: "стоить", uz: "turmoq (narx haqida)" }, tr: { ru: "стоить", uz: "turmoq, narxi bo‘lmoq" }, ex: "How much does it cost?", exTr: { ru: "Сколько это стоит?", uz: "Bu qancha turadi?" } },
          { w: "pound", ipa: "/paʊnd/", pos: "noun", def: { en: "money in the UK: £1 = one pound", ru: "деньги Великобритании: £1 — один фунт", uz: "Buyuk Britaniya puli: £1 — bir funt" }, tr: { ru: "фунт", uz: "funt" }, ex: "The book costs twelve pounds.", exTr: { ru: "Книга стоит двенадцать фунтов.", uz: "Kitob o‘n ikki funt turadi." } },
        ],
      },
      {
        t: "listen",
        title: "In a shop in London",
        intro: {
          en: "Dilnoza is a student in London. She is in a clothes shop. Listen for the numbers: are they -teen or -ty?",
          ru: "Дилноза учится в Лондоне. Она в магазине одежды. Слушайте числа: -teen или -ty?",
          uz: "Dilnoza Londonda o‘qiydi. U kiyim do‘konida. Sonlarga quloq soling: -teen mi yoki -ty mi?",
        },
        lines: [
          { who: "Dilnoza", voice: "f", text: "Excuse me, how much is this bag?", tr: { ru: "Извините, сколько стоит эта сумка?", uz: "Kechirasiz, bu sumka qancha turadi?" } },
          { who: "Seller", voice: "m", text: "It's thirty pounds.", tr: { ru: "Тридцать фунтов.", uz: "O‘ttiz funt." } },
          { who: "Dilnoza", voice: "f", text: "Sorry, thirteen?", tr: { ru: "Простите, тринадцать?", uz: "Kechirasiz, o‘n uchmi?" } },
          { who: "Seller", voice: "m", text: "No, thirty. Three, zero.", tr: { ru: "Нет, тридцать. Три, ноль.", uz: "Yo‘q, o‘ttiz. Uch, nol." } },
          { who: "Dilnoza", voice: "f", text: "Oh, that's a lot. And this T-shirt?", tr: { ru: "Ой, это дорого. А эта футболка?", uz: "Voy, bu qimmat. Bu futbolka-chi?" } },
          { who: "Seller", voice: "m", text: "Fifteen pounds. Are you a student?", tr: { ru: "Пятнадцать фунтов. Вы студентка?", uz: "O‘n besh funt. Siz talabamisiz?" } },
          { who: "Dilnoza", voice: "f", text: "Yes, I am. I'm nineteen.", tr: { ru: "Да. Мне девятнадцать.", uz: "Ha. Men o‘n to‘qqiz yoshdaman." } },
          { who: "Seller", voice: "m", text: "Then it's fourteen pounds for you.", tr: { ru: "Тогда для вас — четырнадцать фунтов.", uz: "Unda siz uchun o‘n to‘rt funt." } },
          { who: "Dilnoza", voice: "f", text: "Great! Thank you very much.", tr: { ru: "Отлично! Большое спасибо.", uz: "Zo‘r! Katta rahmat." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "for-TY (stress at the end)", right: "FOR-ty /ˈfɔːti/",
            why: { en: "-ty numbers stress the FIRST syllable. With the stress at the end, it sounds like fourteen.", ru: "У чисел на -ty ударение на ПЕРВЫЙ слог. С ударением в конце слово звучит как fourteen.", uz: "-ty li sonlarda urg‘u BIRINCHI bo‘g‘inda. O‘zbekchadagidek oxiriga urg‘u bersangiz, fourteen bo‘lib eshitiladi." },
          },
          {
            wrong: "fourty", right: "forty",
            why: { en: "four and fourteen have u, but forty has no u.", ru: "four и fourteen пишутся с u, а forty — без u.", uz: "four va fourteen u bilan, forty esa u siz yoziladi." },
          },
          {
            wrong: "Where do you live? ↗ (rising)", right: "Where do you live? ↘ (falling)",
            why: { en: "Wh-questions usually go down at the end.", ru: "Вопросы с вопросительным словом обычно идут вниз в конце.", uz: "So‘roq so‘zli savollar odatda oxirida pastga tushadi." },
          },
          {
            wrong: "Do you like tea? ↘ (falling)", right: "Do you like tea? ↗ (rising)",
            why: { en: "Yes/No questions go up. A fall can sound unfriendly.", ru: "Вопросы да/нет идут вверх. Падение может звучать недружелюбно.", uz: "Ha/yo‘q savollari ko‘tariladi. Tushuvchi ohang do‘stona emas eshitilishi mumkin." },
          },
          {
            wrong: "apples ↘, bread ↘ and milk ↘", right: "apples ↗, bread ↗ and milk ↘",
            why: { en: "In a list the voice goes up until the last item; the fall says “the list is finished”.", ru: "В перечислении голос поднимается до последнего пункта; падение говорит «список закончен».", uz: "Sanashda ovoz oxirgi narsagacha ko‘tariladi; tushish “ro‘yxat tugadi” degani." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-inton-e1", kind: "listen", instr: LISTEN,
          say: "thirteen", prompt: "Which number do you hear?",
          options: ["13", "30"], answer: 0,
          hint: { en: "Stress at the end and /n/? → -teen.", ru: "Ударение в конце и /n/? → -teen.", uz: "Urg‘u oxirida va /n/ bormi? → -teen." },
          why: { en: "thir-TEEN — long /iːn/ at the end = 13.", ru: "thir-TEEN — долгий /iːn/ в конце = 13.", uz: "thir-TEEN — oxirida cho‘ziq /iːn/ = 13." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-inton-e2", kind: "listen", instr: LISTEN,
          say: "forty", prompt: "Which number do you hear?",
          options: ["14", "40"], answer: 1,
          wrong: { 0: { en: "fourteen has a strong -TEEN and /n/. You heard FOR-ty.", ru: "В fourteen сильное -TEEN и /n/. Вы услышали FOR-ty.", uz: "fourteen da kuchli -TEEN va /n/ bor. Siz FOR-ty ni eshitdingiz." } },
          hint: { en: "Where is the stress?", ru: "Где ударение?", uz: "Urg‘u qayerda?" },
          why: { en: "FOR-ty — stress at the start, short end = 40.", ru: "FOR-ty — ударение в начале, короткий конец = 40.", uz: "FOR-ty — urg‘u boshida, oxiri qisqa = 40." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-inton-e3", kind: "listen", instr: LISTEN,
          say: "fifteen", prompt: "Which number do you hear?",
          options: ["15", "50"], answer: 0,
          hint: { en: "Listen for the end: /iːn/ or /i/?", ru: "Слушайте конец: /iːn/ или /i/?", uz: "Oxiriga quloq soling: /iːn/ mi yoki /i/ mi?" },
          why: { en: "fif-TEEN = 15.", ru: "fif-TEEN = 15.", uz: "fif-TEEN = 15." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-inton-e4", kind: "listen", instr: LISTEN,
          say: "sixty", prompt: "Which number do you hear?",
          options: ["16", "60"], answer: 1,
          hint: { en: "Strong start or strong end?", ru: "Сильное начало или сильный конец?", uz: "Boshi kuchlimi yoki oxiri?" },
          why: { en: "SIX-ty = 60.", ru: "SIX-ty = 60.", uz: "SIX-ty = 60." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-inton-e5", kind: "listen", instr: LISTEN,
          say: "eighteen", prompt: "Which number do you hear?",
          options: ["18", "80"], answer: 0,
          hint: { en: "Is there an /n/ at the end?", ru: "Есть ли /n/ в конце?", uz: "Oxirida /n/ bormi?" },
          why: { en: "eigh-TEEN = 18.", ru: "eigh-TEEN = 18.", uz: "eigh-TEEN = 18." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-inton-e6", kind: "listen", instr: LISTEN,
          say: "It costs seventy pounds.", prompt: "How much is it?",
          options: ["£17", "£70"], answer: 1,
          hint: { en: "SEV-en-ty or seven-TEEN?", ru: "SEV-en-ty или seven-TEEN?", uz: "SEV-en-ty mi yoki seven-TEEN mi?" },
          why: { en: "SEV-en-ty — stress on the first syllable = £70.", ru: "SEV-en-ty — ударение на первом слоге = £70.", uz: "SEV-en-ty — urg‘u birinchi bo‘g‘inda = £70." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-inton-e7", kind: "listen", instr: LISTEN,
          say: "My grandmother is ninety.", prompt: "How old is she?",
          options: ["19", "90"], answer: 1,
          hint: { en: "A grandmother — and listen to the stress.", ru: "Бабушка — и слушайте ударение.", uz: "Buvi — va urg‘uga quloq soling." },
          why: { en: "NINE-ty = 90.", ru: "NINE-ty = 90.", uz: "NINE-ty = 90." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-inton-e8", kind: "mc", instr: CHOOSE,
          prompt: "Where is the stress in “nineteen” when you say your age?",
          options: ["NINE-teen (1st)", "nine-TEEN (2nd)"], answer: 1,
          hint: { en: "-teen numbers…", ru: "Числа на -teen…", uz: "-teen li sonlar…" },
          why: { en: "nine-TEEN — stress the -teen so people don't hear ninety.", ru: "nine-TEEN — выделите -teen, чтобы не услышали ninety.", uz: "nine-TEEN — ninety deb eshitmasliklari uchun -teen ni ajrating." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-inton-e9", kind: "match",
          instr: { en: "Match the number with the word.", ru: "Соедините число со словом.", uz: "Sonni so‘z bilan moslang." },
          pairs: [
            { en: "14", m: { en: "fourteen", ru: "fourteen", uz: "fourteen" } },
            { en: "40", m: { en: "forty", ru: "forty", uz: "forty" } },
            { en: "15", m: { en: "fifteen", ru: "fifteen", uz: "fifteen" } },
            { en: "50", m: { en: "fifty", ru: "fifty", uz: "fifty" } },
          ],
          hint: { en: "-teen = 13–19, -ty = tens.", ru: "-teen = 13–19, -ty = десятки.", uz: "-teen = 13–19, -ty = o‘nliklar." },
          why: { en: "14 fourteen, 40 forty (no u), 15 fifteen, 50 fifty.", ru: "14 fourteen, 40 forty (без u), 15 fifteen, 50 fifty.", uz: "14 fourteen, 40 forty (u siz), 15 fifteen, 50 fifty." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-inton-e10", kind: "fill",
          instr: { en: "Write the number in words.", ru: "Напишите число словом.", uz: "Sonni so‘z bilan yozing." },
          prompt: "40 = ___",
          answer: ["forty"],
          hint: { en: "Careful with the spelling!", ru: "Осторожно с правописанием!", uz: "Imloga ehtiyot bo‘ling!" },
          why: { en: "forty — no u, although four has one.", ru: "forty — без u, хотя four пишется с u.", uz: "forty — u siz, garchi four u bilan yozilsa ham." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-inton-e11", kind: "mc", instr: CHOOSE,
          prompt: "“Where do you live?” — does the voice usually go up or down at the end?",
          options: ["up ↗", "down ↘"], answer: 1,
          hint: { en: "It is a Wh-question.", ru: "Это вопрос с вопросительным словом.", uz: "Bu so‘roq so‘zli savol." },
          why: { en: "Wh-questions usually fall: Where do you live? ↘", ru: "Вопросы с вопросительным словом обычно падают: Where do you live? ↘", uz: "So‘roq so‘zli savollar odatda tushadi: Where do you live? ↘" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-inton-e12", kind: "mc", instr: CHOOSE,
          prompt: "“Do you speak English?” — does the voice usually go up or down at the end?",
          options: ["up ↗", "down ↘"], answer: 0,
          wrong: { 1: { en: "A fall here can sound like an order. Yes/No questions rise.", ru: "Падение здесь может звучать как приказ. Вопросы да/нет поднимаются.", uz: "Bu yerda tushish buyruqdek eshitilishi mumkin. Ha/yo‘q savollari ko‘tariladi." } },
          hint: { en: "The answer is Yes or No.", ru: "Ответ — да или нет.", uz: "Javob — ha yoki yo‘q." },
          why: { en: "Yes/No questions usually rise: Do you speak English? ↗", ru: "Вопросы да/нет обычно поднимаются: Do you speak English? ↗", uz: "Ha/yo‘q savollari odatda ko‘tariladi: Do you speak English? ↗" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-inton-e13", kind: "multi",
          instr: { en: "Choose all the questions that usually end with a rise ↗.", ru: "Выберите все вопросы, которые обычно заканчиваются подъёмом ↗.", uz: "Odatda ko‘tariluvchi ohang ↗ bilan tugaydigan barcha savollarni tanlang." },
          prompt: "Which questions go UP at the end?",
          options: ["Are you a student?", "What's your name?", "Is it thirty?", "How old are you?", "Do you like tea?"], answer: [0, 2, 4],
          hint: { en: "Find the Yes/No questions.", ru: "Найдите вопросы да/нет.", uz: "Ha/yo‘q savollarini toping." },
          why: { en: "Are you…? Is it…? Do you…? are Yes/No questions ↗. What…? and How old…? fall ↘.", ru: "Are you…? Is it…? Do you…? — вопросы да/нет ↗. What…? и How old…? — падают ↘.", uz: "Are you…? Is it…? Do you…? — ha/yo‘q savollari ↗. What…? va How old…? — tushadi ↘." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-inton-e14", kind: "listen", instr: LISTEN,
          say: "No, thirty. Three, zero.", prompt: "How much is the bag?",
          options: ["£13", "£30", "£40"], answer: 1,
          wrong: { 0: { en: "Dilnoza asked “thirteen?”, but the seller says no.", ru: "Дилноза переспросила «thirteen?», но продавец говорит «нет».", uz: "Dilnoza “thirteen?” deb so‘radi, lekin sotuvchi “yo‘q” deydi." } },
          hint: { en: "Three, zero = ?", ru: "Три, ноль = ?", uz: "Uch, nol = ?" },
          why: { en: "thirty — three, zero — £30.", ru: "thirty — три, ноль — £30.", uz: "thirty — uch, nol — £30." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-inton-e15", kind: "listen", instr: LISTEN,
          say: "Yes, I am. I'm nineteen.", prompt: "How old is Dilnoza?",
          options: ["9", "19", "90"], answer: 1,
          hint: { en: "nine-TEEN or NINE-ty?", ru: "nine-TEEN или NINE-ty?", uz: "nine-TEEN mi yoki NINE-ty mi?" },
          why: { en: "nine-TEEN = 19.", ru: "nine-TEEN = 19.", uz: "nine-TEEN = 19." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-inton-e16", kind: "listen", instr: LISTEN,
          say: "Then it's fourteen pounds for you.", prompt: "How much does Dilnoza pay for the T-shirt?",
          options: ["£14", "£15", "£40"], answer: 0,
          wrong: { 1: { en: "£15 is the normal price. Students pay less.", ru: "£15 — обычная цена. Студенты платят меньше.", uz: "£15 — oddiy narx. Talabalar kamroq to‘laydi." } },
          hint: { en: "She is a student.", ru: "Она студентка.", uz: "U talaba." },
          why: { en: "four-TEEN pounds = £14 — the student price.", ru: "four-TEEN pounds = £14 — цена для студентов.", uz: "four-TEEN pounds = £14 — talabalar uchun narx." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-inton-e17", kind: "dict", instr: DICT,
          say: "My brother is sixteen and my father is forty.",
          answer: ["My brother is sixteen and my father is forty.", "My brother is 16 and my father is 40."],
          hint: { en: "Nine words. One -teen, one -ty.", ru: "Девять слов. Одно -teen, одно -ty.", uz: "To‘qqiz so‘z. Bitta -teen, bitta -ty." },
          why: { en: "six-TEEN and FOR-ty (no u).", ru: "six-TEEN и FOR-ty (без u).", uz: "six-TEEN va FOR-ty (u siz)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-inton-e18", kind: "dict", instr: DICT,
          say: "The book costs fifteen pounds.",
          answer: ["The book costs fifteen pounds.", "The book costs 15 pounds.", "The book costs £15."],
          hint: { en: "Five words. Is it -teen or -ty?", ru: "Пять слов. -teen или -ty?", uz: "Besh so‘z. -teen mi yoki -ty mi?" },
          why: { en: "fif-TEEN pounds = £15.", ru: "fif-TEEN pounds = £15.", uz: "fif-TEEN pounds = £15." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-inton-e19", kind: "order", instr: ORDER_Q,
          words: ["How", "old", "is", "your", "grandfather?"],
          tr: { ru: "Сколько лет твоему дедушке?", uz: "Bobong necha yoshda?" },
          hint: { en: "How old + is + person?", ru: "How old + is + человек?", uz: "How old + is + shaxs?" },
          why: { en: "How old is your grandfather? ↘ — a Wh-question, so the voice falls.", ru: "How old is your grandfather? ↘ — вопрос с вопросительным словом, голос падает.", uz: "How old is your grandfather? ↘ — so‘roq so‘zli savol, ovoz tushadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-inton-e20", kind: "fix", instr: FIX,
          sentence: "My uncle is fourty years old.", at: 3, answer: ["forty"],
          hint: { en: "Check the spelling of the number.", ru: "Проверьте написание числа.", uz: "Sonning imlosini tekshiring." },
          why: { en: "forty — no u: My uncle is forty years old.", ru: "forty — без u: My uncle is forty years old.", uz: "forty — u siz: My uncle is forty years old." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Make -TEEN long and strong. Follow the arrows: ↗ voice up, ↘ voice down.",
          ru: "Послушайте и повторите. -TEEN — долго и сильно. Следуйте стрелкам: ↗ голос вверх, ↘ голос вниз.",
          uz: "Tinglang va takrorlang. -TEEN ni cho‘zib, kuchli ayting. Strelkalarga amal qiling: ↗ ovoz yuqoriga, ↘ ovoz pastga.",
        },
        lines: [
          { voice: "f", text: "thirteen, thirty; fourteen, forty; fifteen, fifty.", tr: { ru: "13, 30; 14, 40; 15, 50.", uz: "13, 30; 14, 40; 15, 50." } },
          { voice: "m", text: "Is it thirteen or thirty?", tr: { ru: "Тринадцать ↗ или тридцать ↘?", uz: "O‘n uch ↗ mi yoki o‘ttiz ↘ mi?" } },
          { voice: "f2", text: "Do you like tea?", tr: { ru: "Ты любишь чай? ↗", uz: "Choyni yoqtirasanmi? ↗" } },
          { voice: "m2", text: "Where do you live?", tr: { ru: "Где ты живёшь? ↘", uz: "Qayerda yashaysan? ↘" } },
          { voice: "f", text: "I need apples, bread and milk.", tr: { ru: "Мне нужны яблоки ↗, хлеб ↗ и молоко ↘.", uz: "Menga olma ↗, non ↗ va sut ↘ kerak." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about the ages of people in your family and the prices of three things you buy. Write all numbers in words. Then write one Yes/No question and one Wh-question and mark them ↗ or ↘.",
          ru: "Напишите о возрасте членов вашей семьи и о ценах трёх вещей, которые вы покупаете. Все числа пишите словами. Затем напишите один вопрос да/нет и один вопрос с вопросительным словом и отметьте их ↗ или ↘.",
          uz: "Oilangiz a’zolarining yoshi va o‘zingiz sotib oladigan uchta narsaning narxi haqida yozing. Barcha sonlarni so‘z bilan yozing. Keyin bitta ha/yo‘q savoli va bitta so‘roq so‘zli savol yozing va ularni ↗ yoki ↘ bilan belgilang.",
        },
        tips: [
          { en: "Check -teen and -ty: thirteen (13) ≠ thirty (30). And forty has no u.", ru: "Проверьте -teen и -ty: thirteen (13) ≠ thirty (30). И forty — без u.", uz: "-teen va -ty ni tekshiring: thirteen (13) ≠ thirty (30). forty esa u siz." },
          { en: "Read your text aloud: stress -TEEN at the end, -ty numbers at the start.", ru: "Прочитайте текст вслух: в -teen ударение в конце, в -ty — в начале.", uz: "Matnni ovoz chiqarib o‘qing: -teen da urg‘u oxirida, -ty da boshida." },
        ],
        model: "My grandfather is seventy-three. My mother is forty-one and my father is forty-four. My sister is thirteen and I am sixteen. A notebook costs fifteen thousand som. A cinema ticket costs forty thousand som. Bread costs four thousand som. How old are you? ↘ Do you have a sister? ↗",
        modelTr: {
          ru: "Моему дедушке семьдесят три. Маме сорок один, а папе сорок четыре. Сестре тринадцать, а мне шестнадцать. Тетрадь стоит пятнадцать тысяч сумов. Билет в кино стоит сорок тысяч сумов. Хлеб стоит четыре тысячи сумов. Сколько тебе лет? ↘ У тебя есть сестра? ↗",
          uz: "Bobom yetmish uch yoshda. Onam qirq bir, otam qirq to‘rt yoshda. Singlim o‘n uch, men o‘n olti yoshdaman. Daftar o‘n besh ming so‘m turadi. Kino chiptasi qirq ming so‘m turadi. Non to‘rt ming so‘m turadi. Sen necha yoshdasan? ↘ Singling bormi? ↗",
        },
      },
    ],
    quiz: [
      {
        id: "a1-inton-q1", kind: "listen", instr: LISTEN,
        say: "fifty", prompt: "Which number do you hear?",
        options: ["15", "50"], answer: 1,
        hint: { en: "Strong start or strong end?", ru: "Сильное начало или сильный конец?", uz: "Boshi kuchlimi yoki oxiri?" },
        why: { en: "FIF-ty = 50.", ru: "FIF-ty = 50.", uz: "FIF-ty = 50." },
      },
      {
        id: "a1-inton-q2", kind: "listen", instr: LISTEN,
        say: "I'm thirteen.", prompt: "How old is the speaker?",
        options: ["13", "30"], answer: 0,
        hint: { en: "Listen for /iːn/ at the end.", ru: "Слушайте /iːn/ в конце.", uz: "Oxiridagi /iːn/ ga quloq soling." },
        why: { en: "thir-TEEN = 13.", ru: "thir-TEEN = 13.", uz: "thir-TEEN = 13." },
      },
      {
        id: "a1-inton-q3", kind: "mc", instr: CHOOSE,
        prompt: "Where is the stress in “seventy”?",
        options: ["SEV-en-ty (1st)", "sev-en-TY (3rd)"], answer: 0,
        hint: { en: "-ty numbers…", ru: "Числа на -ty…", uz: "-ty li sonlar…" },
        why: { en: "-ty numbers stress the start: SEV-en-ty.", ru: "У чисел на -ty ударение в начале: SEV-en-ty.", uz: "-ty li sonlarda urg‘u boshida: SEV-en-ty." },
      },
      {
        id: "a1-inton-q4", kind: "mc", instr: CHOOSE,
        prompt: "Yes/No questions (Are you…? Do you…?) usually end…",
        options: ["with a rise ↗", "with a fall ↘"], answer: 0,
        hint: { en: "Do you like tea? …", ru: "Do you like tea? …", uz: "Do you like tea? …" },
        why: { en: "Yes/No questions usually rise ↗; Wh-questions fall ↘.", ru: "Вопросы да/нет обычно поднимаются ↗; вопросы с вопросительным словом падают ↘.", uz: "Ha/yo‘q savollari odatda ko‘tariladi ↗; so‘roq so‘zli savollar tushadi ↘." },
      },
      {
        id: "a1-inton-q5", kind: "fill",
        instr: { en: "Write the number in words.", ru: "Напишите число словом.", uz: "Sonni so‘z bilan yozing." },
        prompt: "90 = ___",
        answer: ["ninety"],
        hint: { en: "nine + ty — keep the e.", ru: "nine + ty — e сохраняется.", uz: "nine + ty — e saqlanadi." },
        why: { en: "ninety /ˈnaɪnti/ — stress on NINE-.", ru: "ninety /ˈnaɪnti/ — ударение на NINE-.", uz: "ninety /ˈnaɪnti/ — urg‘u NINE- da." },
      },
    ],
  },
];
