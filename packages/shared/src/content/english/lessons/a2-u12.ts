/* English Academy · unit a2-u12 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a2-personality", level: "a2", unit: "a2-u12", title: "Personality",
    mins: 15, skills: ["vocabulary", "speaking", "writing"],
    goal: {
      en: "You will be able to describe people's character with adjectives like friendly, shy, generous and hard-working, make opposites with un-, im- and dis-, and ask and answer What is she like?",
      ru: "Вы сможете описывать характер людей прилагательными friendly, shy, generous, hard-working и др., образовывать антонимы с приставками un-, im-, dis- и задавать вопрос What is she like? («Какая она?») и отвечать на него.",
      uz: "Siz odamlarning xarakterini friendly, shy, generous, hard-working kabi sifatlar bilan tasvirlay olasiz, un-, im-, dis- old qo‘shimchalari yordamida qarama-qarshi ma’noli so‘zlar yasay olasiz hamda What is she like? («U qanday odam?») deb so‘rab, javob bera olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Describing character: What is she like?", ru: "Описываем характер: What is she like?", uz: "Xarakterni tasvirlash: What is she like?" },
        body: {
          en: "To ask about someone's character, say What is he / she like? (What's your new teacher like?). The answer is adjectives: She's friendly and a bit shy. Be careful: this question has NO do and it is not about hobbies. What does she like? asks about things she likes (She likes music). What does she look like? asks about appearance (She's tall with dark hair). Use very, really, quite and a bit before the adjective. With negative qualities, a bit sounds softer and more polite: He's a bit lazy.",
          ru: "Чтобы спросить о характере человека, говорят What is he / she like? (What's your new teacher like? — Какой у тебя новый учитель?). Ответ — прилагательные: She's friendly and a bit shy (Она дружелюбная и немного застенчивая). Внимание: в этом вопросе НЕТ вспомогательного глагола do, и он не про увлечения. What does she like? — «Что ей нравится?» (She likes music). What does she look like? — «Как она выглядит?» (She's tall with dark hair). Перед прилагательным ставьте very, really, quite (довольно), a bit (немного). С отрицательными качествами a bit звучит мягче и вежливее: He's a bit lazy.",
          uz: "Odamning xarakteri haqida so‘rash uchun What is he / she like? deyiladi (What's your new teacher like? — Yangi o‘qituvchingiz qanday odam?). Javobda sifatlar ishlatiladi: She's friendly and a bit shy (U samimiy va biroz uyatchang). Diqqat: bu savolda do yordamchi fe’li YO‘Q va u qiziqishlar haqida emas. What does she like? — «U nimani yoqtiradi?» (She likes music). What does she look like? — «U qanday ko‘rinishda?» (She's tall with dark hair). Sifatdan oldin very, really, quite (ancha), a bit (biroz) ishlatiladi. Salbiy xususiyatlar bilan a bit yumshoqroq va xushmuomalaroq eshitiladi: He's a bit lazy.",
        },
        rules: [
          { en: "Character: What is he like? — He's kind and very funny.", ru: "Характер: What is he like? — He's kind and very funny. (Какой он? — Добрый и очень весёлый.)", uz: "Xarakter: What is he like? — He's kind and very funny. (U qanday odam? — Mehribon va juda hazilkash.)" },
          { en: "Likes: What does he like? — He likes football and chess.", ru: "Предпочтения: What does he like? — He likes football and chess. (Что ему нравится?)", uz: "Yoqtirgan narsalari: What does he like? — He likes football and chess. (U nimani yoqtiradi?)" },
          { en: "Appearance: What does he look like? — He's tall and slim.", ru: "Внешность: What does he look like? — He's tall and slim. (Как он выглядит?)", uz: "Tashqi ko‘rinish: What does he look like? — He's tall and slim. (U qanday ko‘rinishda?)" },
          { en: "a / an before adjective + noun: He's a very honest man. She's an honest person.", ru: "Перед прилагательным + существительным нужен артикль: He's a very honest man. She's an honest person.", uz: "Sifat + ot oldidan artikl kerak: He's a very honest man. She's an honest person." },
          { en: "funny = makes you laugh (a funny joke, a funny person). fun = enjoyable (The party was fun. He's fun to be with).", ru: "funny = смешной, весёлый, смешит (a funny joke). fun = приятный, с ним интересно (The party was fun. He's fun to be with).", uz: "funny = kulgili, kuldiradigan (a funny joke). fun = maroqli, qiziqarli (The party was fun. He's fun to be with)." },
        ],
        pattern: "What is + he / she / your friend + like? → He's / She's + (very / quite / a bit) + adjective",
      },
      {
        t: "explain",
        head: { en: "Opposites with un-, im- and dis-", ru: "Антонимы с un-, im- и dis-", uz: "un-, im-, dis- bilan qarama-qarshi ma’no" },
        body: {
          en: "Many personality adjectives make their opposite with a prefix (a small part at the start of the word). The most common prefix is un-: unfriendly, unkind, unhappy, untidy. Some adjectives that start with p take im-: impatient, impolite. Some take dis-: dishonest. There is no rule that tells you which prefix to use, so learn each opposite as a pair. Some adjectives have an opposite that is a different word: shy ↔ confident, lazy ↔ hard-working, generous ↔ mean, polite ↔ rude. Strategy: write new adjectives in your notebook in pairs with their opposite.",
          ru: "Многие прилагательные характера образуют противоположное значение с помощью приставки. Самая частая приставка — un-: unfriendly (недружелюбный), unkind (недобрый), unhappy, untidy (неаккуратный). Некоторые прилагательные на p берут im-: impatient (нетерпеливый), impolite (невежливый). Некоторые берут dis-: dishonest (нечестный). Правила, какую приставку выбрать, нет, поэтому учите каждую пару целиком. У некоторых прилагательных противоположность — совсем другое слово: shy ↔ confident (застенчивый ↔ уверенный), lazy ↔ hard-working (ленивый ↔ трудолюбивый), generous ↔ mean (щедрый ↔ жадный), polite ↔ rude (вежливый ↔ грубый). Стратегия: записывайте новые прилагательные в тетрадь парами с антонимом.",
          uz: "Xarakterni bildiruvchi ko‘p sifatlar qarama-qarshi ma’nosini old qo‘shimcha yordamida yasaydi. Eng ko‘p uchraydigani — un-: unfriendly (samimiy emas, sovuq), unkind (mehrsiz), unhappy, untidy (betartib). p bilan boshlanadigan ba’zi sifatlar im- oladi: impatient (sabrsiz), impolite (odobsiz). Ba’zilari dis- oladi: dishonest (nohalol, yolg‘onchi). Qaysi qo‘shimcha kerakligini aytadigan qoida yo‘q, shuning uchun har bir juftlikni yodlab oling. Ba’zi sifatlarning qarama-qarshisi butunlay boshqa so‘z: shy ↔ confident (uyatchang ↔ o‘ziga ishongan), lazy ↔ hard-working (dangasa ↔ mehnatkash), generous ↔ mean (saxiy ↔ xasis), polite ↔ rude (xushmuomala ↔ qo‘pol). Strategiya: yangi sifatlarni daftaringizga qarama-qarshisi bilan juft qilib yozing.",
        },
        rules: [
          { en: "un-: friendly → unfriendly · kind → unkind · tidy → untidy", ru: "un-: friendly → unfriendly · kind → unkind · tidy → untidy", uz: "un-: friendly → unfriendly · kind → unkind · tidy → untidy" },
          { en: "im-: patient → impatient · polite → impolite (NOT unpolite)", ru: "im-: patient → impatient · polite → impolite (НЕ unpolite)", uz: "im-: patient → impatient · polite → impolite (unpolite — XATO)" },
          { en: "dis-: honest → dishonest (the h is silent: /dɪsˈɒn.ɪst/)", ru: "dis-: honest → dishonest (h не читается: /dɪsˈɒn.ɪst/)", uz: "dis-: honest → dishonest (h o‘qilmaydi: /dɪsˈɒn.ɪst/)" },
          { en: "Different words: shy ↔ confident · lazy ↔ hard-working · generous ↔ mean · polite ↔ rude · kind ↔ selfish", ru: "Разные слова: shy ↔ confident · lazy ↔ hard-working · generous ↔ mean · polite ↔ rude · kind ↔ selfish", uz: "Boshqa so‘zlar: shy ↔ confident · lazy ↔ hard-working · generous ↔ mean · polite ↔ rude · kind ↔ selfish" },
          { en: "False friend: sympathetic means “understanding someone's problems”, not «симпатичный» / “yoqimtoy”. For appearance say nice-looking or good-looking.", ru: "Ложный друг: sympathetic значит «сочувствующий», а не «симпатичный». О внешности говорят nice-looking или good-looking.", uz: "Soxta do‘st: sympathetic — «hamdard», «yoqimtoy» emas. Tashqi ko‘rinish haqida nice-looking yoki good-looking deyiladi." },
        ],
        pattern: "un- / im- / dis- + adjective = the opposite",
      },
      {
        t: "examples",
        items: [
          { en: "What's your new classmate like? — She's really friendly.", tr: { ru: "Какая твоя новая одноклассница? — Она очень дружелюбная.", uz: "Yangi sinfdoshing qanday qiz? — U juda samimiy." }, hl: "What's your new classmate like?" },
          {
            en: "My little brother is quite shy. He doesn't talk to strangers.", tr: { ru: "Мой младший брат довольно застенчивый. Он не разговаривает с незнакомыми.", uz: "Ukam ancha uyatchang. U begonalar bilan gaplashmaydi." }, hl: "shy",
            note: { en: "quite = more than a little, but not very.", ru: "quite = довольно, больше чем «немного», но меньше чем «очень».", uz: "quite = ancha, «biroz» dan ko‘p, lekin «juda» dan kam." },
          },
          { en: "Our grandmother is very generous. She always gives us presents.", tr: { ru: "Наша бабушка очень щедрая. Она всегда дарит нам подарки.", uz: "Buvimiz juda saxiy. U bizga doim sovg‘a beradi." }, hl: "generous" },
          { en: "Timur is a hard-working student. He studies every evening.", tr: { ru: "Тимур — трудолюбивый студент. Он занимается каждый вечер.", uz: "Timur mehnatkash talaba. U har kuni kechqurun o‘qiydi." }, hl: "hard-working" },
          {
            en: "Don't be so impatient! The bus will come soon.", tr: { ru: "Не будь таким нетерпеливым! Автобус скоро придёт.", uz: "Bunchalik sabrsiz bo‘lma! Avtobus tez orada keladi." }, hl: "impatient",
            note: { en: "patient → impatient: im- before p.", ru: "patient → impatient: перед p приставка im-.", uz: "patient → impatient: p oldidan im- keladi." },
          },
          { en: "He's honest. He always tells the truth.", tr: { ru: "Он честный. Он всегда говорит правду.", uz: "U halol. U doim rost gapiradi." }, hl: "honest" },
          { en: "It was rude of him to leave without saying goodbye.", tr: { ru: "С его стороны было грубо уйти, не попрощавшись.", uz: "Xayrlashmasdan ketib qolishi qo‘pollik edi." }, hl: "rude" },
          { en: "Aziz is very funny. His jokes make everyone laugh.", tr: { ru: "Азиз очень весёлый. Его шутки всех смешат.", uz: "Aziz juda hazilkash. Uning hazillari hammani kuldiradi." }, hl: "funny" },
          { en: "Olga is confident. She isn't afraid to speak in front of the class.", tr: { ru: "Ольга уверенная в себе. Она не боится выступать перед классом.", uz: "Olga o‘ziga ishonadi. U sinf oldida gapirishdan qo‘rqmaydi." }, hl: "confident" },
          { en: "My cousin is a bit lazy. He never helps with the housework.", tr: { ru: "Мой двоюродный брат немного ленивый. Он никогда не помогает по дому.", uz: "Amakivachcham biroz dangasa. U uy ishlariga hech qachon yordam bermaydi." }, hl: "a bit lazy" },
          {
            en: "What does Madina like? — She likes reading and cooking.", tr: { ru: "Что нравится Мадине? — Ей нравится читать и готовить.", uz: "Madina nimani yoqtiradi? — U kitob o‘qish va ovqat pishirishni yoqtiradi." }, hl: "What does Madina like?",
            note: { en: "This is about hobbies, not character.", ru: "Это вопрос про увлечения, а не про характер.", uz: "Bu savol xarakter haqida emas, qiziqishlar haqida." },
          },
          { en: "It's selfish to eat all the sweets and not share them.", tr: { ru: "Съесть все конфеты и не поделиться — это эгоистично.", uz: "Hamma shirinliklarni yeb, hech kimga bermaslik — xudbinlik." }, hl: "selfish" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "friendly", ipa: "/ˈfrend.li/", pos: "adjective", def: { en: "kind and nice to other people; easy to talk to", ru: "добрый и приятный в общении, с ним легко говорить", uz: "boshqalarga mehribon va yoqimli, u bilan gaplashish oson" }, tr: { ru: "дружелюбный", uz: "samimiy, do‘stona" }, ex: "The people in our new street are very friendly.", exTr: { ru: "Люди на нашей новой улице очень дружелюбные.", uz: "Yangi ko‘chamizdagi odamlar juda samimiy." } },
          { w: "shy", ipa: "/ʃaɪ/", pos: "adjective", def: { en: "nervous and quiet with people you don't know", ru: "стесняется и молчит с незнакомыми людьми", uz: "notanish odamlar oldida uyaladigan va jim turadigan" }, tr: { ru: "застенчивый", uz: "uyatchang, tortinchoq" }, ex: "She was shy on her first day at school.", exTr: { ru: "В первый день в школе она стеснялась.", uz: "Maktabdagi birinchi kunida u uyalib turdi." } },
          { w: "confident", ipa: "/ˈkɒn.fɪ.dənt/", pos: "adjective", def: { en: "sure that you can do things well", ru: "уверенный, что у тебя всё получится", uz: "ishni yaxshi bajara olishiga ishongan" }, tr: { ru: "уверенный в себе", uz: "o‘ziga ishongan" }, ex: "After a month in London, I felt more confident.", exTr: { ru: "Через месяц в Лондоне я стал увереннее.", uz: "Londonda bir oy yashagach, o‘zimga ko‘proq ishonadigan bo‘ldim." } },
          { w: "generous", ipa: "/ˈdʒen.ər.əs/", pos: "adjective", def: { en: "happy to give money, time or things to other people", ru: "с радостью отдаёт другим деньги, время, вещи", uz: "boshqalarga pul, vaqt yoki narsalarini bajonidil beradigan" }, tr: { ru: "щедрый", uz: "saxiy" }, ex: "My uncle is very generous with his time.", exTr: { ru: "Мой дядя не жалеет для других своего времени.", uz: "Tog‘am boshqalar uchun vaqtini ayamaydi." } },
          { w: "mean", ipa: "/miːn/", pos: "adjective", def: { en: "(British) not happy to give or spend money; also unkind", ru: "(брит.) жадный, не любит тратить или давать деньги; также злой, недобрый", uz: "(Britaniya) xasis, pul berish yoki sarflashni yoqtirmaydigan; shuningdek, mehrsiz" }, tr: { ru: "жадный; злой", uz: "xasis; mehrsiz" }, ex: "Don't be mean, share your chocolate!", exTr: { ru: "Не жадничай, поделись шоколадкой!", uz: "Xasislik qilma, shokoladingdan ber!" } },
          { w: "selfish", ipa: "/ˈsel.fɪʃ/", pos: "adjective", def: { en: "thinking only about yourself, not about other people", ru: "думает только о себе, а не о других", uz: "faqat o‘zini o‘ylaydigan, boshqalarni o‘ylamaydigan" }, tr: { ru: "эгоистичный", uz: "xudbin" }, ex: "It's selfish to play loud music at night.", exTr: { ru: "Включать громкую музыку ночью — эгоистично.", uz: "Kechasi baland musiqa qo‘yish — xudbinlik." } },
          { w: "lazy", ipa: "/ˈleɪ.zi/", pos: "adjective", def: { en: "not wanting to work or do anything", ru: "не хочет работать или что-то делать", uz: "ishlashni yoki biror narsa qilishni istamaydigan" }, tr: { ru: "ленивый", uz: "dangasa" }, ex: "I feel lazy on Sunday mornings.", exTr: { ru: "По воскресеньям утром мне лень что-либо делать.", uz: "Yakshanba kuni ertalab dangasalik qilgim keladi." } },
          { w: "hard-working", ipa: "/ˌhɑːdˈwɜː.kɪŋ/", pos: "adjective", def: { en: "working a lot and doing your best", ru: "много работает и старается", uz: "ko‘p ishlaydigan va jon kuydiradigan" }, tr: { ru: "трудолюбивый", uz: "mehnatkash" }, ex: "Farmers in our village are very hard-working.", exTr: { ru: "Фермеры в нашем селе очень трудолюбивые.", uz: "Qishlog‘imizdagi fermerlar juda mehnatkash." } },
          { w: "patient", ipa: "/ˈpeɪ.ʃənt/", pos: "adjective", def: { en: "able to wait or listen calmly without getting angry", ru: "может спокойно ждать или слушать и не сердиться", uz: "jahli chiqmasdan xotirjam kuta oladigan yoki tinglay oladigan" }, tr: { ru: "терпеливый", uz: "sabrli" }, ex: "A good teacher is patient with slow learners.", exTr: { ru: "Хороший учитель терпелив с теми, кто учится медленно.", uz: "Yaxshi o‘qituvchi sekin o‘rganadiganlarga sabr qiladi." } },
          { w: "honest", ipa: "/ˈɒn.ɪst/", pos: "adjective", def: { en: "telling the truth and not stealing (the h is silent)", ru: "говорит правду и не ворует (h не произносится)", uz: "rost gapiradigan va o‘g‘irlik qilmaydigan (h o‘qilmaydi)" }, tr: { ru: "честный", uz: "halol, rostgo‘y" }, ex: "Please be honest. Did you break the window?", exTr: { ru: "Скажи честно: это ты разбил окно?", uz: "Rostini ayt: derazani sen sindirdingmi?" } },
          { w: "polite", ipa: "/pəˈlaɪt/", pos: "adjective", def: { en: "behaving well: saying please, thank you and sorry", ru: "хорошо себя ведёт: говорит «пожалуйста», «спасибо», «извините»", uz: "odobli: «iltimos», «rahmat», «kechirasiz» deydigan" }, tr: { ru: "вежливый", uz: "xushmuomala, odobli" }, ex: "The children were very polite to our guests.", exTr: { ru: "Дети были очень вежливы с нашими гостями.", uz: "Bolalar mehmonlarimizga juda odob bilan muomala qilishdi." } },
          { w: "rude", ipa: "/ruːd/", pos: "adjective", def: { en: "not polite; saying or doing things that upset people", ru: "невежливый, говорит или делает обидные вещи", uz: "odobsiz, boshqalarni xafa qiladigan gap yoki ish qiladigan" }, tr: { ru: "грубый", uz: "qo‘pol" }, ex: "It's rude to look at your phone when someone is talking to you.", exTr: { ru: "Смотреть в телефон, когда с тобой разговаривают, — грубо.", uz: "Kimdir siz bilan gaplashayotganda telefonga qarash — qo‘pollik." } },
          { w: "funny", ipa: "/ˈfʌn.i/", pos: "adjective", def: { en: "making you laugh", ru: "смешной, вызывает смех", uz: "kulgili, kuldiradigan" }, tr: { ru: "смешной, весёлый", uz: "kulgili, hazilkash" }, ex: "My dad tells funny stories about his school days.", exTr: { ru: "Папа рассказывает смешные истории о своих школьных годах.", uz: "Dadam maktab yillari haqida kulgili hikoyalar aytib beradi." } },
          { w: "kind", ipa: "/kaɪnd/", pos: "adjective", def: { en: "caring about other people and helping them", ru: "заботится о других и помогает им", uz: "boshqalarga g‘amxo‘rlik qiladigan va yordam beradigan" }, tr: { ru: "добрый", uz: "mehribon" }, ex: "It was very kind of you to help me.", exTr: { ru: "Очень мило с вашей стороны, что вы мне помогли.", uz: "Menga yordam berganingiz juda mehribonlik bo‘ldi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "So, how's your new job? What are the people like?", tr: { ru: "Ну, как новая работа? Какие там люди?", uz: "Xo‘sh, yangi ishing qalay? U yerdagi odamlar qanday?" } },
          { who: "Madina", voice: "f2", text: "Most of them are really friendly. My boss is very patient, and she always explains things twice.", tr: { ru: "Большинство очень дружелюбные. Моя начальница очень терпеливая и всегда объясняет всё дважды.", uz: "Ko‘pchiligi juda samimiy. Boshlig‘im juda sabrli, hamma narsani doim ikki marta tushuntiradi." } },
          { who: "Olga", voice: "f", text: "That's lucky! And what's the man at the next desk like?", tr: { ru: "Повезло! А какой мужчина за соседним столом?", uz: "Omading bor ekan! Yonidagi stolda o‘tiradigan erkak-chi, u qanday?" } },
          { who: "Madina", voice: "f2", text: "Sanjar? He's a bit shy, but he's very hard-working. And he's funny when you know him.", tr: { ru: "Санжар? Он немного застенчивый, но очень трудолюбивый. И весёлый, когда узнаешь его поближе.", uz: "Sanjarmi? U biroz uyatchang, lekin juda mehnatkash. Yaqindan tanisang, hazilkash ham." } },
          { who: "Olga", voice: "f", text: "Is there anyone you don't like?", tr: { ru: "А есть кто-нибудь, кто тебе не нравится?", uz: "Senga yoqmaydigan odam bormi?" } },
          { who: "Madina", voice: "f2", text: "Well, one woman is quite rude. She never says hello or thank you.", tr: { ru: "Ну, одна женщина довольно грубая. Она никогда не здоровается и не говорит спасибо.", uz: "Xo‘sh, bitta ayol ancha qo‘pol. U hech qachon salom bermaydi, rahmat ham demaydi." } },
          { who: "Olga", voice: "f", text: "That's so impolite! What does your boss think?", tr: { ru: "Как невежливо! А что думает твоя начальница?", uz: "Bu juda odobsizlik! Boshlig‘ing nima deydi?" } },
          { who: "Madina", voice: "f2", text: "She's too kind to say anything. But I think she's a bit unhappy about it.", tr: { ru: "Она слишком добрая, чтобы что-то сказать. Но, по-моему, она немного недовольна.", uz: "U biror narsa deyish uchun juda mehribon. Lekin menimcha, bundan biroz norozi." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "What does your brother like? — He's kind and funny.", right: "What is your brother like? — He's kind and funny.",
            why: { en: "For character, ask What is he like? (no does). What does he like? asks about his hobbies.", ru: "О характере спрашивают What is he like? (без does). What does he like? — вопрос об увлечениях.", uz: "Xarakter haqida What is he like? deb so‘raladi (does siz). What does he like? — qiziqishlar haqidagi savol." },
          },
          {
            wrong: "She is very kind person.", right: "She is a very kind person.",
            why: { en: "Before adjective + singular noun you need a / an. Russian and Uzbek have no articles, so this is easy to forget.", ru: "Перед прилагательным + существительным в единственном числе нужен a / an. В русском артиклей нет, поэтому их легко забыть.", uz: "Sifat + birlikdagi ot oldidan a / an kerak. O‘zbek tilida artikl yo‘q, shuning uchun uni unutish oson." },
          },
          {
            wrong: "Don't be so unpolite!", right: "Don't be so impolite! (or rude)",
            why: { en: "The opposite of polite is impolite, with im-. You can also say rude.", ru: "Антоним polite — impolite, с приставкой im-. Можно сказать и rude.", uz: "polite ning qarama-qarshisi — impolite (im- bilan). rude deyish ham mumkin." },
          },
          {
            wrong: "My new classmate is very sympathetic.", right: "My new classmate is very nice. (or good-looking)",
            why: { en: "sympathetic = understanding other people's problems. It is not «симпатичный». For a pleasant person say nice; for appearance say good-looking.", ru: "sympathetic = сочувствующий, а не «симпатичный». О приятном человеке говорят nice, о внешности — good-looking.", uz: "sympathetic = hamdard, «simpatik, yoqimtoy» emas. Yoqimli odam haqida nice, tashqi ko‘rinish haqida good-looking deyiladi." },
          },
          {
            wrong: "Our neighbour is a very cultural man.", right: "Our neighbour is a very polite man. (or well-mannered)",
            why: { en: "«культурный человек» / “madaniyatli odam” is a polite or well-mannered person in English. Cultural is about art, music and traditions (a cultural centre).", ru: "«Культурный человек» по-английски — a polite / well-mannered person. Cultural относится к культуре: искусству, традициям (a cultural centre).", uz: "«Madaniyatli odam» inglizchada a polite / well-mannered person bo‘ladi. Cultural — san’at, musiqa, an’analarga oid (a cultural centre)." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-personality-e1", kind: "match",
          instr: { en: "Match the adjectives with their meanings.", ru: "Соедините прилагательные с их значениями.", uz: "Sifatlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "generous", m: { en: "happy to give things to others", ru: "с радостью отдаёт другим", uz: "boshqalarga bajonidil beradi" } },
            { en: "shy", m: { en: "quiet and nervous with new people", ru: "стесняется новых людей", uz: "yangi odamlar oldida uyaladi" } },
            { en: "lazy", m: { en: "doesn't want to work", ru: "не хочет работать", uz: "ishlashni xohlamaydi" } },
            { en: "honest", m: { en: "always tells the truth", ru: "всегда говорит правду", uz: "doim rost gapiradi" } },
            { en: "selfish", m: { en: "thinks only about himself or herself", ru: "думает только о себе", uz: "faqat o‘zini o‘ylaydi" } },
          ],
          hint: { en: "Start with the words you are sure about.", ru: "Начните со слов, в которых вы уверены.", uz: "Aniq biladigan so‘zlaringizdan boshlang." },
          why: { en: "generous — gives; shy — quiet with new people; lazy — no work; honest — the truth; selfish — only me.", ru: "generous — щедрый; shy — застенчивый; lazy — ленивый; honest — честный; selfish — эгоистичный.", uz: "generous — saxiy; shy — uyatchang; lazy — dangasa; honest — halol; selfish — xudbin." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-personality-e2", kind: "mc", instr: CHOOSE,
          prompt: "“What's your sister like?” — “…”",
          options: ["She likes music and dancing.", "She's friendly and a bit shy.", "She's tall with long hair.", "She's fine, thanks."], answer: 1,
          wrong: {
            0: { en: "This answers What does she like? (hobbies).", ru: "Это ответ на What does she like? (увлечения).", uz: "Bu What does she like? (qiziqishlar) savoliga javob." },
            2: { en: "This answers What does she look like? (appearance).", ru: "Это ответ на What does she look like? (внешность).", uz: "Bu What does she look like? (tashqi ko‘rinish) savoliga javob." },
            3: { en: "This answers How is she? (health, mood).", ru: "Это ответ на How is she? (как у неё дела).", uz: "Bu How is she? (ahvoli qanday) savoliga javob." },
          },
          hint: { en: "What is she like? = her character.", ru: "What is she like? = её характер.", uz: "What is she like? = uning xarakteri." },
          why: { en: "What's she like? asks about character, so we answer with personality adjectives: friendly, shy.", ru: "What's she like? — вопрос о характере, поэтому отвечаем прилагательными характера: friendly, shy.", uz: "What's she like? — xarakter haqidagi savol, shuning uchun xarakter sifatlari bilan javob beramiz: friendly, shy." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-personality-e3", kind: "mc", instr: CHOOSE,
          prompt: "Which question asks about appearance?",
          options: ["What is he like?", "What does he like?", "What does he look like?", "How is he?"], answer: 2,
          hint: { en: "Appearance = how someone looks.", ru: "Внешность = как человек выглядит.", uz: "Tashqi ko‘rinish = odam qanday ko‘rinishi." },
          why: { en: "What does he look like? — He's tall and has a beard. The verb is look like.", ru: "What does he look like? — He's tall and has a beard. Здесь глагол look like (выглядеть).", uz: "What does he look like? — He's tall and has a beard. Bu yerda fe’l look like (ko‘rinmoq)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-personality-e4", kind: "mc", instr: CHOOSE,
          prompt: "What is the opposite of polite?",
          options: ["unpolite", "impolite", "dispolite", "nonpolite"], answer: 1,
          wrong: { 0: { en: "A very common mistake! Polite takes im-.", ru: "Очень частая ошибка! У polite приставка im-.", uz: "Juda ko‘p uchraydigan xato! polite im- oladi." } },
          hint: { en: "The word starts with p. Which prefix often goes before p?", ru: "Слово начинается на p. Какая приставка часто стоит перед p?", uz: "So‘z p bilan boshlanadi. p oldidan ko‘pincha qaysi qo‘shimcha keladi?" },
          why: { en: "polite → impolite, patient → impatient: im- before p.", ru: "polite → impolite, patient → impatient: перед p — im-.", uz: "polite → impolite, patient → impatient: p oldidan im-." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-personality-e5", kind: "fill",
          instr: { en: "Write the opposite of the adjective in brackets.", ru: "Напишите антоним прилагательного в скобках.", uz: "Qavs ichidagi sifatning qarama-qarshisini yozing." },
          prompt: "Our new neighbour never smiles or says hello. He's very ___ (friendly).",
          answer: ["unfriendly"],
          tr: { ru: "Наш новый сосед никогда не улыбается и не здоровается. Он очень недружелюбный.", uz: "Yangi qo‘shnimiz hech qachon jilmaymaydi va salom bermaydi. U juda sovuq odam." },
          hint: { en: "The most common prefix.", ru: "Самая частая приставка.", uz: "Eng ko‘p uchraydigan old qo‘shimcha." },
          why: { en: "friendly → unfriendly.", ru: "friendly → unfriendly (недружелюбный).", uz: "friendly → unfriendly (samimiy emas, sovuq)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-personality-e6", kind: "fill",
          instr: { en: "Write the opposite of the adjective in brackets.", ru: "Напишите антоним прилагательного в скобках.", uz: "Qavs ichidagi sifatning qarama-qarshisini yozing." },
          prompt: "He took money from his brother's bag and then lied about it. That was ___ (honest).",
          answer: ["dishonest"],
          tr: { ru: "Он взял деньги из сумки брата, а потом соврал. Это было нечестно.", uz: "U akasining sumkasidan pul olib, keyin yolg‘on gapirdi. Bu nohalollik edi." },
          hint: { en: "This adjective takes dis-.", ru: "Это прилагательное берёт dis-.", uz: "Bu sifat dis- oladi." },
          why: { en: "honest → dishonest. Remember: the h is silent in both words.", ru: "honest → dishonest. Помните: h не читается в обоих словах.", uz: "honest → dishonest. Esda tuting: ikkala so‘zda ham h o‘qilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-personality-e7", kind: "fill",
          instr: { en: "Write the opposite of the adjective in brackets.", ru: "Напишите антоним прилагательного в скобках.", uz: "Qavs ichidagi sifatning qarama-qarshisini yozing." },
          prompt: "Please wait for your turn. Don't be so ___ (patient)!",
          answer: ["impatient"],
          tr: { ru: "Пожалуйста, дождись своей очереди. Не будь таким нетерпеливым!", uz: "Iltimos, navbatingni kut. Bunchalik sabrsiz bo‘lma!" },
          hint: { en: "patient starts with p.", ru: "patient начинается на p.", uz: "patient p bilan boshlanadi." },
          why: { en: "patient → impatient (im- before p).", ru: "patient → impatient (перед p — im-).", uz: "patient → impatient (p oldidan im-)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-personality-e8", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which opposites are correct?",
          options: ["kind → unkind", "patient → impatient", "honest → dishonest", "polite → unpolite", "lazy → unlazy"], answer: [0, 1, 2],
          hint: { en: "Two of them don't exist in English.", ru: "Двух из этих слов в английском нет.", uz: "Ulardan ikkitasi ingliz tilida mavjud emas." },
          why: { en: "unkind, impatient and dishonest are correct. The opposite of polite is impolite, and the opposite of lazy is a different word: hard-working.", ru: "unkind, impatient и dishonest — правильно. Антоним polite — impolite, а у lazy антоним — другое слово: hard-working.", uz: "unkind, impatient va dishonest — to‘g‘ri. polite ning qarama-qarshisi — impolite, lazy niki esa boshqa so‘z: hard-working." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-personality-e9", kind: "mc", instr: CHOOSE,
          prompt: "Dilnoza tells great jokes. She's really ___.",
          options: ["fun", "funny", "rude", "patient"], answer: 1,
          wrong: { 0: { en: "fun = enjoyable. For a person who makes you laugh with jokes, use funny.", ru: "fun = с ним приятно и интересно. О человеке, который смешит шутками, говорят funny.", uz: "fun = maroqli, qiziqarli. Hazillari bilan kuldiradigan odam haqida funny deyiladi." } },
          hint: { en: "Jokes make you laugh.", ru: "Шутки смешат.", uz: "Hazillar kuldiradi." },
          why: { en: "funny = makes you laugh: a funny person, a funny joke.", ru: "funny = смешной, смешит: a funny person, a funny joke.", uz: "funny = kulgili, kuldiradigan: a funny person, a funny joke." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-personality-e10", kind: "order", instr: ORDER_Q,
          words: ["What", "is", "your", "new", "teacher", "like?"],
          tr: { ru: "Какой у тебя новый учитель?", uz: "Yangi o‘qituvchingiz qanday odam?" },
          hint: { en: "What + is + person + like?", ru: "What + is + человек + like?", uz: "What + is + odam + like?" },
          why: { en: "What is your new teacher like? — like goes at the end.", ru: "What is your new teacher like? — like стоит в конце.", uz: "What is your new teacher like? — like oxirida turadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-personality-e11", kind: "order", instr: ORDER,
          words: ["Honest", "people", "always", "tell", "the", "truth."],
          tr: { ru: "Честные люди всегда говорят правду.", uz: "Halol odamlar doim rost gapiradi." },
          hint: { en: "always goes before the main verb.", ru: "always стоит перед основным глаголом.", uz: "always asosiy fe’ldan oldin keladi." },
          why: { en: "Honest people always tell the truth. — subject + always + verb.", ru: "Honest people always tell the truth. — подлежащее + always + глагол.", uz: "Honest people always tell the truth. — ega + always + fe’l." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-personality-e12", kind: "fix", instr: FIX,
          sentence: "What does your best friend like? He's kind and very funny.", at: 1, answer: ["is"],
          hint: { en: "The answer describes character.", ru: "Ответ описывает характер.", uz: "Javob xarakterni tasvirlaydi." },
          why: { en: "What is your best friend like? asks about character. With does, it asks about hobbies.", ru: "What is your best friend like? — вопрос о характере. С does это вопрос об увлечениях.", uz: "What is your best friend like? — xarakter haqidagi savol. does bilan esa qiziqishlar haqida so‘raladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-personality-e13", kind: "fix", instr: FIX,
          sentence: "Our teacher says it's unpolite to talk with your mouth full.", at: 4, answer: ["impolite", "rude"],
          hint: { en: "Look at the prefix.", ru: "Посмотрите на приставку.", uz: "Old qo‘shimchaga qarang." },
          why: { en: "impolite (or rude), not unpolite.", ru: "impolite (или rude), а не unpolite.", uz: "unpolite emas, impolite (yoki rude)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-personality-e14", kind: "listen", instr: LISTEN,
          say: "My cousin Farrukh is very generous. He always buys presents for everyone, and he shares his food with his friends.",
          prompt: "What is Farrukh like?",
          options: ["generous", "selfish", "lazy", "shy"], answer: 0,
          wrong: { 1: { en: "Selfish is the opposite: a selfish person doesn't share.", ru: "Selfish — наоборот: эгоист не делится.", uz: "Selfish — teskarisi: xudbin odam bo‘lishmaydi." } },
          hint: { en: "He buys presents and shares.", ru: "Он покупает подарки и делится.", uz: "U sovg‘a oladi va bo‘lishadi." },
          why: { en: "He is very generous: he buys presents and shares his food.", ru: "He is very generous — он щедрый: дарит подарки и делится едой.", uz: "He is very generous — u saxiy: sovg‘a oladi va ovqatini bo‘lishadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-personality-e15", kind: "listen", instr: LISTEN,
          say: "Anna is quite shy. She doesn't talk much in class, but she's very hard-working and she always does her homework.",
          prompt: "Which sentence is NOT true about Anna?",
          options: ["She is quite shy.", "She talks a lot in class.", "She works hard.", "She always does her homework."], answer: 1,
          hint: { en: "Listen for doesn't.", ru: "Слушайте doesn't.", uz: "doesn't so‘ziga quloq soling." },
          why: { en: "She doesn't talk much in class, so “She talks a lot” is not true.", ru: "She doesn't talk much in class — она мало говорит, значит «She talks a lot» неверно.", uz: "She doesn't talk much in class — u kam gapiradi, demak «She talks a lot» noto‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-personality-e16", kind: "dict", instr: DICT,
          say: "What is your sister like?",
          answer: ["What is your sister like?", "What's your sister like?"],
          hint: { en: "Five words. A question about character.", ru: "Пять слов. Вопрос о характере.", uz: "Besh so‘z. Xarakter haqidagi savol." },
          why: { en: "What is your sister like? — no does, like at the end.", ru: "What is your sister like? — без does, like в конце.", uz: "What is your sister like? — does siz, like oxirida." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then describe a friend or a family member in the same way.",
          ru: "Послушайте и повторите. Затем так же опишите друга или члена семьи.",
          uz: "Tinglang va takrorlang. Keyin xuddi shunday qilib do‘stingiz yoki oila a’zongizni tasvirlang.",
        },
        lines: [
          { voice: "f", text: "What's your best friend like?", tr: { ru: "Какой твой лучший друг?", uz: "Eng yaqin do‘sting qanday odam?" } },
          { voice: "m", text: "He's very friendly and really funny.", tr: { ru: "Он очень дружелюбный и очень весёлый.", uz: "U juda samimiy va juda hazilkash." } },
          { voice: "m", text: "He's a bit lazy, but he's very honest.", tr: { ru: "Он немного ленивый, но очень честный.", uz: "U biroz dangasa, lekin juda halol." } },
          { voice: "f", text: "My sister is patient and generous.", tr: { ru: "Моя сестра терпеливая и щедрая.", uz: "Opam sabrli va saxiy." } },
          { voice: "f", text: "She's never rude or impolite to anyone.", tr: { ru: "Она никогда ни с кем не бывает грубой или невежливой.", uz: "U hech kimga qo‘pollik yoki odobsizlik qilmaydi." } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Describe the personality of a friend or a family member. Use at least five adjectives from the lesson, one opposite with un-, im- or dis-, and give an example for each quality (what the person does).",
          ru: "Опишите характер друга или члена семьи. Используйте минимум пять прилагательных из урока и один антоним с un-, im- или dis-, а к каждому качеству приведите пример (что этот человек делает).",
          uz: "Do‘stingiz yoki oila a’zongizning xarakterini tasvirlang. Darsdagi kamida beshta sifatni va un-, im- yoki dis- bilan yasalgan bitta so‘zni ishlating, har bir xususiyatga misol keltiring (u odam nima qiladi).",
        },
        tips: [
          { en: "Give examples: She's generous. She always shares her lunch.", ru: "Приводите примеры: She's generous. She always shares her lunch.", uz: "Misol keltiring: She's generous. She always shares her lunch." },
          { en: "Use very, quite and a bit. Use a bit for negative qualities.", ru: "Используйте very, quite и a bit. С отрицательными качествами — a bit.", uz: "very, quite va a bit ni ishlating. Salbiy xususiyatlar bilan — a bit." },
          { en: "Don't forget a / an: He's a very kind man.", ru: "Не забывайте a / an: He's a very kind man.", uz: "a / an ni unutmang: He's a very kind man." },
        ],
        model: "My best friend is Kamila. We met at school in Samarkand ten years ago. She is very friendly and confident, so she talks to everyone at parties. She is also really generous: she always brings sweets for the whole class. Kamila is honest, and she tells me the truth even when it is difficult. She is a bit impatient, and she hates waiting for buses. But she is never rude, and I think she is a wonderful person.",
        modelTr: {
          ru: "Моя лучшая подруга — Камила. Мы познакомились в школе в Самарканде десять лет назад. Она очень дружелюбная и уверенная в себе, поэтому на вечеринках общается со всеми. Ещё она очень щедрая: всегда приносит сладости на весь класс. Камила честная и говорит мне правду, даже когда это трудно. Она немного нетерпеливая и терпеть не может ждать автобус. Но она никогда не грубит, и я думаю, что она замечательный человек.",
          uz: "Eng yaqin dugonam — Kamila. Biz o‘n yil oldin Samarqanddagi maktabda tanishganmiz. U juda samimiy va o‘ziga ishongan, shuning uchun bazmlarda hamma bilan gaplashadi. U yana juda saxiy: butun sinfga doim shirinlik olib keladi. Kamila halol, qiyin bo‘lsa ham menga rostini aytadi. U biroz sabrsiz, avtobus kutishni yomon ko‘radi. Lekin u hech qachon qo‘pollik qilmaydi va menimcha, u ajoyib inson.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-personality-q1", kind: "mc", instr: CHOOSE,
        prompt: "“What's your new boss like?” — “…”",
        options: ["He likes golf.", "He's strict but very fair.", "He's fifty.", "He looks tired."], answer: 1,
        hint: { en: "The question is about character.", ru: "Вопрос о характере.", uz: "Savol xarakter haqida." },
        why: { en: "What's he like? → personality adjectives: strict, fair.", ru: "What's he like? → прилагательные характера: strict (строгий), fair (справедливый).", uz: "What's he like? → xarakter sifatlari: strict (qattiqqo‘l), fair (adolatli)." },
      },
      {
        id: "a2-personality-q2", kind: "fill",
        instr: { en: "Write the opposite of the adjective in brackets.", ru: "Напишите антоним прилагательного в скобках.", uz: "Qavs ichidagi sifatning qarama-qarshisini yozing." },
        prompt: "It's ___ (kind) to laugh at people's mistakes.",
        answer: ["unkind"],
        tr: { ru: "Смеяться над чужими ошибками — недобро.", uz: "Boshqalarning xatolari ustidan kulish — mehrsizlik." },
        hint: { en: "un-, im- or dis-?", ru: "un-, im- или dis-?", uz: "un-, im- yoki dis-?" },
        why: { en: "kind → unkind.", ru: "kind → unkind (недобрый).", uz: "kind → unkind (mehrsiz)." },
      },
      {
        id: "a2-personality-q3", kind: "mc", instr: CHOOSE,
        prompt: "He works ten hours a day and never complains. He's very ___.",
        options: ["lazy", "hard-working", "selfish", "rude"], answer: 1,
        hint: { en: "He works a lot.", ru: "Он много работает.", uz: "U ko‘p ishlaydi." },
        why: { en: "hard-working = works a lot; the opposite is lazy.", ru: "hard-working = трудолюбивый; антоним — lazy.", uz: "hard-working = mehnatkash; qarama-qarshisi — lazy." },
      },
      {
        id: "a2-personality-q4", kind: "fix", instr: FIX,
        sentence: "My grandfather is very patience with us.", at: 4, answer: ["patient"],
        hint: { en: "After very we need an adjective, not a noun.", ru: "После very нужно прилагательное, а не существительное.", uz: "very dan keyin ot emas, sifat kerak." },
        why: { en: "patience is a noun (терпение / sabr). The adjective is patient: He's very patient with us.", ru: "patience — существительное (терпение). Прилагательное — patient: He's very patient with us.", uz: "patience — ot (sabr). Sifat — patient: He's very patient with us." },
      },
      {
        id: "a2-personality-q5", kind: "mc", instr: CHOOSE,
        prompt: "Which adjective is the opposite of shy?",
        options: ["confident", "polite", "patient", "mean"], answer: 0,
        hint: { en: "A shy person is not sure of himself or herself.", ru: "Застенчивый человек не уверен в себе.", uz: "Uyatchang odam o‘ziga ishonmaydi." },
        why: { en: "shy ↔ confident: a confident person is sure he or she can do things well.", ru: "shy ↔ confident: уверенный человек знает, что у него всё получится.", uz: "shy ↔ confident: o‘ziga ishongan odam ishni uddalashiga ishonadi." },
      },
    ],
  },
  {
    id: "a2-feelings", level: "a2", unit: "a2-u12", title: "Feelings and moods",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to say how you and other people feel (nervous, worried, proud, jealous, lonely…), use feel + adjective and make someone + adjective, and use the right preposition: afraid of, proud of, worried about, angry with.",
      ru: "Вы сможете сказать, что чувствуете вы и другие (nervous, worried, proud, jealous, lonely…), использовать конструкции feel + прилагательное и make someone + прилагательное, а также правильные предлоги: afraid of, proud of, worried about, angry with.",
      uz: "Siz o‘zingiz va boshqalar nimani his qilayotganini ayta olasiz (nervous, worried, proud, jealous, lonely…), feel + sifat va make someone + sifat qurilmalarini hamda to‘g‘ri predloglarni ishlata olasiz: afraid of, proud of, worried about, angry with.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How do you feel? feel / be / make + adjective", ru: "Как вы себя чувствуете? feel / be / make + прилагательное", uz: "O‘zingizni qanday his qilyapsiz? feel / be / make + sifat" },
        body: {
          en: "Feelings in English are usually adjectives, so we use them after be or feel: I'm nervous. I feel lonely. Don't add myself: say I feel tired, NOT I feel myself tired (Russian «чувствую себя» has себя, English doesn't). To say what causes a feeling, use make + person + adjective: The news made me happy. Exams make me nervous. After make, use the adjective (or feel + adjective) with no to: It made me feel better. Look at -ed and -ing: I'm embarrassed (my feeling), but The situation was embarrassing (it causes the feeling). The same is true for bored / boring, excited / exciting, interested / interesting.",
          ru: "Чувства в английском обычно выражаются прилагательными, поэтому их ставят после be или feel: I'm nervous (Я волнуюсь). I feel lonely (Мне одиноко). Не добавляйте myself: I feel tired, а НЕ I feel myself tired — в русском «чувствую себя» есть «себя», а в английском нет. Чтобы сказать, что вызывает чувство, используйте make + человек + прилагательное: The news made me happy (Новость меня обрадовала). Exams make me nervous (Экзамены заставляют меня нервничать). После make ставьте прилагательное (или feel + прилагательное) без to: It made me feel better. Обратите внимание на -ed и -ing: I'm embarrassed (мне неловко — моё чувство), но The situation was embarrassing (ситуация была неловкой — она вызывает чувство). Так же bored / boring, excited / exciting, interested / interesting.",
          uz: "Ingliz tilida his-tuyg‘ular odatda sifat bilan ifodalanadi, shuning uchun be yoki feel dan keyin keladi: I'm nervous (Hayajondaman). I feel lonely (O‘zimni yolg‘iz his qilyapman). myself qo‘shmang: I feel tired, I feel myself tired — XATO (o‘zbekchadagi «o‘zimni» inglizchada aytilmaydi). His-tuyg‘uga nima sabab bo‘lganini aytish uchun make + odam + sifat ishlatiladi: The news made me happy (Yangilik meni xursand qildi). Exams make me nervous (Imtihonlar meni hayajonlantiradi). make dan keyin sifat (yoki feel + sifat) to siz keladi: It made me feel better. -ed va -ing ga e’tibor bering: I'm embarrassed (men xijolatdaman — mening his-tuyg‘um), lekin The situation was embarrassing (vaziyat noqulay edi — u his-tuyg‘uni keltirib chiqaradi). bored / boring, excited / exciting, interested / interesting ham shunday.",
        },
        rules: [
          { en: "be / feel + adjective: I'm worried. She feels relaxed. (NOT feel myself)", ru: "be / feel + прилагательное: I'm worried. She feels relaxed. (НЕ feel myself)", uz: "be / feel + sifat: I'm worried. She feels relaxed. (feel myself — XATO)" },
          { en: "make + person + adjective: Loud music makes me angry.", ru: "make + человек + прилагательное: Loud music makes me angry. (Громкая музыка меня злит.)", uz: "make + odam + sifat: Loud music makes me angry. (Baland musiqa jahlimni chiqaradi.)" },
          { en: "make + person + verb (no to): That film made me cry. It made me feel sad.", ru: "make + человек + глагол без to: That film made me cry. It made me feel sad.", uz: "make + odam + fe’l (to siz): That film made me cry. It made me feel sad." },
          { en: "-ed = how I feel (embarrassed, bored) · -ing = what causes it (embarrassing, boring)", ru: "-ed = что я чувствую (embarrassed, bored) · -ing = что вызывает чувство (embarrassing, boring)", uz: "-ed = men nimani his qilaman (embarrassed, bored) · -ing = nima sabab bo‘ladi (embarrassing, boring)" },
        ],
        pattern: "I'm / I feel + adjective · X makes me + adjective",
      },
      {
        t: "explain",
        head: { en: "Feelings + prepositions", ru: "Чувства + предлоги", uz: "His-tuyg‘ular + predloglar" },
        body: {
          en: "Many feeling adjectives have a fixed preposition after them. These prepositions are different from Russian and Uzbek, so learn them as one chunk: afraid of, proud of, jealous of, worried about, nervous about, upset about, angry with someone, angry about something, grateful to someone for something. Strategy: every time you learn a new feeling, learn it in a short sentence with its preposition: I'm afraid of dogs. I'm proud of you.",
          ru: "У многих прилагательных-чувств есть постоянный предлог. Эти предлоги не совпадают с русскими, поэтому учите их вместе: afraid of (бояться чего-то), proud of (гордиться кем-то), jealous of (завидовать / ревновать к кому-то), worried about (беспокоиться о), nervous about (волноваться из-за), upset about (расстроен из-за), angry with someone (сердиться на кого-то), angry about something (злиться из-за чего-то), grateful to someone for something (благодарен кому-то за что-то). Стратегия: каждое новое чувство учите в коротком предложении с предлогом: I'm afraid of dogs. I'm proud of you.",
          uz: "Ko‘p his-tuyg‘u sifatlaridan keyin doimiy predlog keladi. Bu predloglar o‘zbek tilidagi qo‘shimchalarga mos kelmaydi, shuning uchun ularni birga yodlang: afraid of (…dan qo‘rqmoq), proud of (…dan faxrlanmoq), jealous of (…ga hasad / rashk qilmoq), worried about (… haqida xavotirlanmoq), nervous about (… sababli hayajonlanmoq), upset about (…dan xafa bo‘lmoq), angry with someone (kimdandir jahli chiqmoq), angry about something (biror narsadan jahli chiqmoq), grateful to someone for something (kimgadir biror narsa uchun minnatdor bo‘lmoq). Strategiya: har bir yangi his-tuyg‘uni predlogi bilan qisqa gapda yodlang: I'm afraid of dogs. I'm proud of you.",
        },
        rules: [
          { en: "of: afraid of the dark · proud of my daughter · jealous of his brother", ru: "of: afraid of the dark (боится темноты) · proud of my daughter (гордится дочерью) · jealous of his brother (завидует брату)", uz: "of: afraid of the dark (qorong‘idan qo‘rqadi) · proud of my daughter (qizidan faxrlanadi) · jealous of his brother (akasiga hasad qiladi)" },
          { en: "about: worried about the exam · nervous about the interview · upset about the news", ru: "about: worried about the exam · nervous about the interview · upset about the news", uz: "about: worried about the exam · nervous about the interview · upset about the news" },
          { en: "angry with a person · angry about a thing: She's angry with me about the broken cup.", ru: "angry with + человек · angry about + вещь: She's angry with me about the broken cup. (Она сердится на меня из-за разбитой чашки.)", uz: "angry with + odam · angry about + narsa: She's angry with me about the broken cup. (Singan piyola uchun mendan jahli chiqqan.)" },
          { en: "Not afraid from (Uzbek -dan) and not angry on (Russian «на»).", ru: "Не angry on (как русское «сердиться на») и не afraid from.", uz: "afraid from emas (o‘zbekcha -dan ta’sirida) va angry on emas." },
        ],
        pattern: "afraid / proud / jealous + of · worried / nervous / upset + about · angry + with (person)",
      },
      {
        t: "examples",
        items: [
          { en: "I always feel nervous before an exam.", tr: { ru: "Я всегда нервничаю перед экзаменом.", uz: "Imtihon oldidan doim hayajonlanaman." }, hl: "feel nervous" },
          { en: "Mum is worried about Grandma. She's in hospital.", tr: { ru: "Мама беспокоится о бабушке. Она в больнице.", uz: "Oyim buvimdan xavotirda. U kasalxonada." }, hl: "worried about" },
          {
            en: "We're so proud of you!", tr: { ru: "Мы так тобой гордимся!", uz: "Biz sen bilan juda faxrlanamiz!" }, hl: "proud of",
            note: { en: "Parents often say this after a success at school or work.", ru: "Так часто говорят родители после успеха в школе или на работе.", uz: "Ota-onalar maktab yoki ishdagi muvaffaqiyatdan keyin ko‘pincha shunday deyishadi." },
          },
          { en: "My little brother is afraid of the dark.", tr: { ru: "Мой младший брат боится темноты.", uz: "Ukam qorong‘idan qo‘rqadi." }, hl: "afraid of" },
          { en: "Are you angry with me?", tr: { ru: "Ты на меня сердишься?", uz: "Mendan jahling chiqdimi?" }, hl: "angry with" },
          { en: "She was upset about her exam results.", tr: { ru: "Она была расстроена из-за результатов экзамена.", uz: "U imtihon natijalaridan xafa edi." }, hl: "upset about" },
          {
            en: "I was so embarrassed when I called my teacher “Mum”!", tr: { ru: "Мне было так неловко, когда я назвал учительницу «мамой»!", uz: "O‘qituvchimni «oyi» deb chaqirib yuborganimda juda xijolat bo‘ldim!" }, hl: "embarrassed",
            note: { en: "embarrassed = you feel silly because people saw your mistake. It doesn't mean «беременная»!", ru: "embarrassed = вам неловко, стыдно перед людьми. Не путайте с pregnant («беременная»)!", uz: "embarrassed = xijolat, odamlar oldida uyalish. pregnant («homilador») bilan adashtirmang!" },
          },
          { en: "Living alone in a big city can make you lonely.", tr: { ru: "Жизнь в одиночку в большом городе может сделать тебя одиноким.", uz: "Katta shaharda yolg‘iz yashaganda odam o‘zini yolg‘iz his qilishi mumkin." }, hl: "make you lonely" },
          { en: "I'm very grateful to you for your help.", tr: { ru: "Я очень благодарен вам за помощь.", uz: "Yordamingiz uchun sizdan juda minnatdorman." }, hl: "grateful to you for" },
          { en: "Is he jealous of his sister's new phone?", tr: { ru: "Он завидует новому телефону сестры?", uz: "U opasining yangi telefoniga hasad qilyaptimi?" }, hl: "jealous of" },
          { en: "A cup of tea in the garden always makes me feel relaxed.", tr: { ru: "Чашка чая в саду всегда помогает мне расслабиться.", uz: "Bog‘da bir piyola choy ichish meni doim xotirjam qiladi." }, hl: "makes me feel relaxed" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "nervous", ipa: "/ˈnɜː.vəs/", pos: "adjective", def: { en: "a little afraid before something important", ru: "немного боится перед чем-то важным", uz: "muhim narsa oldidan biroz qo‘rqib turgan" }, tr: { ru: "взволнованный, нервничает", uz: "hayajonlangan" }, ex: "I was nervous before my job interview.", exTr: { ru: "Я нервничал перед собеседованием.", uz: "Ish suhbatidan oldin hayajonlandim." } },
          { w: "worried", ipa: "/ˈwʌr.id/", pos: "adjective", def: { en: "thinking a lot about a problem or something bad that can happen", ru: "много думает о проблеме или о том, что может случиться плохое", uz: "muammo yoki yomon narsa bo‘lishi haqida ko‘p o‘ylayotgan" }, tr: { ru: "обеспокоенный", uz: "xavotirda" }, ex: "Dad is worried about money.", exTr: { ru: "Папа беспокоится из-за денег.", uz: "Dadam pul masalasida xavotirda." } },
          { w: "proud", ipa: "/praʊd/", pos: "adjective", def: { en: "happy because you or someone close did something good", ru: "рад, потому что вы или близкий человек сделали что-то хорошее", uz: "o‘zingiz yoki yaqiningiz yaxshi ish qilgani uchun xursand" }, tr: { ru: "гордый, гордится", uz: "faxrlangan" }, ex: "I'm proud of my football team.", exTr: { ru: "Я горжусь своей футбольной командой.", uz: "Futbol jamoam bilan faxrlanaman." } },
          { w: "jealous", ipa: "/ˈdʒel.əs/", pos: "adjective", def: { en: "unhappy because someone has something you want", ru: "недоволен, потому что у кого-то есть то, что хочешь ты", uz: "boshqada siz xohlagan narsa borligidan norozi" }, tr: { ru: "завидующий; ревнивый", uz: "hasadgo‘y; rashkchi" }, ex: "She's jealous of her friend's new dress.", exTr: { ru: "Она завидует новому платью подруги.", uz: "U dugonasining yangi ko‘ylagiga hasad qilyapti." } },
          { w: "upset", ipa: "/ʌpˈset/", pos: "adjective", def: { en: "sad or worried because something bad happened", ru: "грустный или расстроенный, потому что случилось что-то плохое", uz: "yomon narsa bo‘lgani uchun xafa yoki xafa bo‘lib qolgan" }, tr: { ru: "расстроенный", uz: "xafa" }, ex: "He was upset when he lost his phone.", exTr: { ru: "Он расстроился, когда потерял телефон.", uz: "Telefonini yo‘qotganida u xafa bo‘ldi." } },
          { w: "relaxed", ipa: "/rɪˈlækst/", pos: "adjective", def: { en: "calm and not worried", ru: "спокойный, без забот", uz: "xotirjam, tashvishsiz" }, tr: { ru: "расслабленный, спокойный", uz: "xotirjam" }, ex: "I feel relaxed after a long walk.", exTr: { ru: "После долгой прогулки я чувствую себя спокойно.", uz: "Uzoq sayrdan keyin o‘zimni xotirjam his qilaman." } },
          { w: "embarrassed", ipa: "/ɪmˈbær.əst/", pos: "adjective", def: { en: "feeling silly or uncomfortable because of what people think of you", ru: "неловко, стыдно из-за того, что о тебе подумают", uz: "boshqalar nima deb o‘ylashidan xijolat, noqulay" }, tr: { ru: "смущённый", uz: "xijolat bo‘lgan" }, ex: "I was embarrassed when I forgot her name.", exTr: { ru: "Мне было неловко, когда я забыл её имя.", uz: "Uning ismini unutib qo‘yganimda xijolat bo‘ldim." } },
          { w: "lonely", ipa: "/ˈləʊn.li/", pos: "adjective", def: { en: "sad because you have no friends or nobody to talk to", ru: "грустно, потому что нет друзей или не с кем поговорить", uz: "do‘stlari yo‘q yoki gaplashadigan odami yo‘qligidan qayg‘uli" }, tr: { ru: "одинокий", uz: "yolg‘iz (o‘zini yolg‘iz his qiladigan)" }, ex: "Grandpa feels lonely since Grandma died.", exTr: { ru: "Дедушке одиноко с тех пор, как умерла бабушка.", uz: "Buvim vafot etganidan beri bobom o‘zini yolg‘iz his qiladi." } },
          { w: "grateful", ipa: "/ˈɡreɪt.fəl/", pos: "adjective", def: { en: "wanting to thank someone", ru: "хочет поблагодарить кого-то", uz: "kimgadir rahmat aytishni istagan" }, tr: { ru: "благодарный", uz: "minnatdor" }, ex: "We're grateful for your support.", exTr: { ru: "Мы благодарны за вашу поддержку.", uz: "Qo‘llab-quvvatlaganingiz uchun minnatdormiz." } },
          { w: "afraid", ipa: "/əˈfreɪd/", pos: "adjective", def: { en: "feeling fear; scared", ru: "испытывает страх, боится", uz: "qo‘rquv his qilayotgan" }, tr: { ru: "испуганный, боится", uz: "qo‘rqqan" }, ex: "Many people are afraid of snakes.", exTr: { ru: "Многие боятся змей.", uz: "Ko‘p odamlar ilondan qo‘rqadi." } },
          { w: "angry", ipa: "/ˈæŋ.ɡri/", pos: "adjective", def: { en: "having a strong feeling against someone who did something bad", ru: "сильно злится на того, кто сделал что-то плохое", uz: "yomon ish qilgan odamga nisbatan kuchli norozilik his qilayotgan" }, tr: { ru: "сердитый, злой", uz: "jahli chiqqan" }, ex: "The teacher was angry with us for being late.", exTr: { ru: "Учитель рассердился на нас за опоздание.", uz: "Kechikkanimiz uchun o‘qituvchining bizdan jahli chiqdi." } },
          { w: "excited", ipa: "/ɪkˈsaɪ.tɪd/", pos: "adjective", def: { en: "very happy about something good that will happen", ru: "очень рад и ждёт чего-то хорошего", uz: "bo‘ladigan yaxshi narsadan juda xursand va intiqib kutayotgan" }, tr: { ru: "взволнованный (радостно)", uz: "hayajonlangan (xursand)" }, ex: "The children are excited about the holidays.", exTr: { ru: "Дети с нетерпением ждут каникул.", uz: "Bolalar ta’tilni intiqib kutishyapti." } },
          { w: "disappointed", ipa: "/ˌdɪs.əˈpɔɪn.tɪd/", pos: "adjective", def: { en: "sad because something was not as good as you hoped", ru: "огорчён, потому что что-то оказалось хуже, чем вы надеялись", uz: "biror narsa kutganingizdek bo‘lmagani uchun hafsalasi pir bo‘lgan" }, tr: { ru: "разочарованный", uz: "hafsalasi pir bo‘lgan" }, ex: "I was disappointed with the film.", exTr: { ru: "Фильм меня разочаровал.", uz: "Film hafsalamni pir qildi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "Aziz, you're very quiet tonight. Are you OK?", tr: { ru: "Азиз, ты сегодня очень тихий. У тебя всё в порядке?", uz: "Aziz, bugun juda jimsan. Yaxshimisan?" } },
          { who: "Aziz", voice: "m", text: "Not really. I'm a bit nervous about the speaking competition tomorrow.", tr: { ru: "Не очень. Я немного волнуюсь из-за завтрашнего конкурса по говорению.", uz: "Unchalik emas. Ertangi og‘zaki nutq tanlovidan biroz hayajondaman." } },
          { who: "Madina", voice: "f", text: "But you practised every day! What are you worried about?", tr: { ru: "Но ты же тренировался каждый день! О чём ты беспокоишься?", uz: "Axir har kuni mashq qilding-ku! Nimadan xavotirdasan?" } },
          { who: "Aziz", voice: "m", text: "I'm afraid of forgetting my words. Last year I stopped in the middle and everyone laughed. I was so embarrassed.", tr: { ru: "Боюсь забыть слова. В прошлом году я остановился посередине, и все смеялись. Мне было так стыдно.", uz: "So‘zlarimni unutib qo‘yishdan qo‘rqaman. O‘tgan yili o‘rtasida to‘xtab qoldim, hamma kuldi. Juda xijolat bo‘lgandim." } },
          { who: "Madina", voice: "f", text: "That was a long time ago. Your English is much better now. Mum and Dad are so proud of you.", tr: { ru: "Это было давно. Твой английский теперь намного лучше. Мама с папой очень тобой гордятся.", uz: "U ancha oldin bo‘lgan. Hozir ingliz tiling ancha yaxshi. Oyim bilan dadam sen bilan juda faxrlanishadi." } },
          { who: "Aziz", voice: "m", text: "Really? That makes me feel better.", tr: { ru: "Правда? От этого мне легче.", uz: "Rostdanmi? Bu menga taskin berdi." } },
          { who: "Madina", voice: "f", text: "Just breathe slowly and smile. And if you forget a word, don't be upset. Just continue.", tr: { ru: "Просто дыши медленно и улыбайся. А если забудешь слово, не расстраивайся. Просто продолжай.", uz: "Shunchaki sekin nafas ol va jilmay. So‘zni unutsang, xafa bo‘lma. Davom etaver." } },
          { who: "Aziz", voice: "m", text: "Thanks, Madina. I'm really grateful. I feel more relaxed now.", tr: { ru: "Спасибо, Мадина. Я правда благодарен. Теперь я спокойнее.", uz: "Rahmat, Madina. Chindan minnatdorman. Endi o‘zimni xotirjamroq his qilyapman." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I feel myself tired today.", right: "I feel tired today.",
            why: { en: "In English feel + adjective has no myself. Russian «чувствую себя» and Uzbek “o‘zimni his qilaman” have a reflexive word, English doesn't.", ru: "В английском feel + прилагательное без myself. В русском «чувствую себя» есть «себя», а в английском — нет.", uz: "Ingliz tilida feel + sifat qurilmasida myself bo‘lmaydi. O‘zbekchadagi «o‘zimni his qilaman» dagi «o‘zimni» tarjima qilinmaydi." },
          },
          {
            wrong: "My sister is afraid from spiders.", right: "My sister is afraid of spiders.",
            why: { en: "afraid of, not from. Uzbek “o‘rgimchakdan qo‘rqadi” (-dan) makes learners say from.", ru: "afraid of, а не from: «бояться пауков» = be afraid of spiders.", uz: "afraid from emas, afraid of. O‘zbekcha «o‘rgimchakdan qo‘rqadi» dagi -dan sababli from deb xato qilinadi." },
          },
          {
            wrong: "Why are you angry on me?", right: "Why are you angry with me?",
            why: { en: "angry with + person. Russian «сердиться на меня» makes learners say on.", ru: "angry with + человек. Русское «сердиться на меня» подталкивает к on — это ошибка.", uz: "angry with + odam. on ishlatilmaydi: Why are you angry with me? (Nega mendan jahling chiqdi?)" },
          },
          {
            wrong: "I was very embarrassing when I fell.", right: "I was very embarrassed when I fell.",
            why: { en: "The person feels embarrassed (-ed). The situation is embarrassing (-ing).", ru: "Человек чувствует embarrassed (-ed). Ситуация — embarrassing (-ing).", uz: "Odam embarrassed (-ed) bo‘ladi. Vaziyat esa embarrassing (-ing)." },
          },
          {
            wrong: "This song makes me to feel sad.", right: "This song makes me feel sad. (or makes me sad)",
            why: { en: "After make + person, the verb has no to: make me feel, make me cry.", ru: "После make + человек глагол идёт без to: make me feel, make me cry.", uz: "make + odam dan keyin fe’l to siz keladi: make me feel, make me cry." },
          },
          {
            wrong: "I'm worried for my exam.", right: "I'm worried about my exam.",
            why: { en: "worried about something. (worried for someone is possible, but about is the normal choice.)", ru: "worried about + что-то. (worried for + человек бывает, но обычно about.)", uz: "worried about + biror narsa. (worried for + odam ham uchraydi, lekin odatda about.)" },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-feelings-e1", kind: "match",
          instr: { en: "Match each situation with the feeling.", ru: "Соедините ситуацию с чувством.", uz: "Har bir vaziyatni his-tuyg‘u bilan moslang." },
          pairs: [
            { en: "Your son won a prize.", m: { en: "proud", ru: "proud (гордость)", uz: "proud (faxr)" } },
            { en: "You have no friends in a new city.", m: { en: "lonely", ru: "lonely (одиночество)", uz: "lonely (yolg‘izlik)" } },
            { en: "You fell down in front of the whole class.", m: { en: "embarrassed", ru: "embarrassed (неловкость)", uz: "embarrassed (xijolat)" } },
            { en: "Your friend helped you move house.", m: { en: "grateful", ru: "grateful (благодарность)", uz: "grateful (minnatdorlik)" } },
            { en: "You are lying on the beach with a book.", m: { en: "relaxed", ru: "relaxed (спокойствие)", uz: "relaxed (xotirjamlik)" } },
          ],
          hint: { en: "Imagine you are in each situation.", ru: "Представьте себя в каждой ситуации.", uz: "O‘zingizni har bir vaziyatda tasavvur qiling." },
          why: { en: "prize → proud; no friends → lonely; fell down → embarrassed; help → grateful; beach → relaxed.", ru: "приз → гордость; нет друзей → одиночество; упал при всех → неловкость; помощь → благодарность; пляж → спокойствие.", uz: "sovrin → faxr; do‘st yo‘q → yolg‘izlik; hamma oldida yiqilish → xijolat; yordam → minnatdorlik; sohil → xotirjamlik." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-feelings-e2", kind: "mc", instr: CHOOSE,
          prompt: "I don't know anyone in this city, and nobody calls me. I feel ___.",
          options: ["lonely", "relaxed", "proud", "grateful"], answer: 0,
          hint: { en: "No friends, nobody to talk to.", ru: "Нет друзей, не с кем поговорить.", uz: "Do‘st yo‘q, gaplashadigan odam yo‘q." },
          why: { en: "lonely = sad because you are alone.", ru: "lonely = одиноко, грустно от одиночества.", uz: "lonely = yolg‘izlikdan qayg‘uli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-feelings-e3", kind: "fill",
          instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushirib qoldirilgan predlogni yozing." },
          prompt: "Are you afraid ___ spiders?",
          answer: ["of"],
          tr: { ru: "Ты боишься пауков?", uz: "O‘rgimchakdan qo‘rqasanmi?" },
          hint: { en: "Not from!", ru: "Не from!", uz: "from emas!" },
          why: { en: "afraid of something.", ru: "afraid of + то, чего боятся.", uz: "afraid of + qo‘rqiladigan narsa." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-feelings-e4", kind: "fill",
          instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushirib qoldirilgan predlogni yozing." },
          prompt: "My mum is always worried ___ my exams.",
          answer: ["about"],
          tr: { ru: "Мама всегда переживает из-за моих экзаменов.", uz: "Oyim doim imtihonlarim haqida xavotirlanadi." },
          hint: { en: "The same preposition as in nervous ___.", ru: "Тот же предлог, что и в nervous ___.", uz: "nervous ___ dagi predlog bilan bir xil." },
          why: { en: "worried about something.", ru: "worried about + то, о чём беспокоятся.", uz: "worried about + xavotirga sabab bo‘lgan narsa." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-feelings-e5", kind: "fill",
          instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushirib qoldirilgan predlogni yozing." },
          prompt: "Please don't be angry ___ me. It wasn't my fault!",
          answer: ["with"],
          tr: { ru: "Пожалуйста, не сердись на меня. Это не моя вина!", uz: "Iltimos, mendan jahling chiqmasin. Men aybdor emasman!" },
          hint: { en: "angry + preposition + a person.", ru: "angry + предлог + человек.", uz: "angry + predlog + odam." },
          why: { en: "angry with a person (angry about a thing).", ru: "angry with + человек (angry about + вещь).", uz: "angry with + odam (angry about + narsa)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-feelings-e6", kind: "mc", instr: CHOOSE,
          prompt: "That sad film made me ___.",
          options: ["cry", "to cry", "crying", "cried"], answer: 0,
          wrong: { 1: { en: "After make + person there is no to.", ru: "После make + человек to не нужен.", uz: "make + odam dan keyin to kerak emas." } },
          hint: { en: "make + person + verb without to.", ru: "make + человек + глагол без to.", uz: "make + odam + to siz fe’l." },
          why: { en: "made me cry — the base form of the verb, no to.", ru: "made me cry — начальная форма глагола без to.", uz: "made me cry — fe’lning to siz asosiy shakli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-feelings-e7", kind: "mc", instr: CHOOSE,
          prompt: "I called my new boss by the wrong name. It was so ___!",
          options: ["embarrassed", "embarrassing", "proud", "relaxed"], answer: 1,
          wrong: { 0: { en: "embarrassed describes the person. Here the subject is It (the situation).", ru: "embarrassed описывает человека, а здесь подлежащее It — ситуация.", uz: "embarrassed odamni tasvirlaydi, bu yerda esa ega It — vaziyat." } },
          hint: { en: "It = the situation. -ed or -ing?", ru: "It = ситуация. -ed или -ing?", uz: "It = vaziyat. -ed mi yoki -ing mi?" },
          why: { en: "The situation is embarrassing; I am embarrassed.", ru: "Ситуация — embarrassing; я — embarrassed.", uz: "Vaziyat — embarrassing; men — embarrassed." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-feelings-e8", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I feel tired.", "I feel myself tired.", "The music made me relaxed.", "The film made me to cry.", "She's jealous of her sister."], answer: [0, 2, 4],
          hint: { en: "Check feel, make and the preposition.", ru: "Проверьте feel, make и предлог.", uz: "feel, make va predlogni tekshiring." },
          why: { en: "No myself after feel, and no to after make + person. jealous of is correct.", ru: "После feel не нужно myself, после make + человек не нужно to. jealous of — правильно.", uz: "feel dan keyin myself, make + odam dan keyin to kerak emas. jealous of — to‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-feelings-e9", kind: "mc", instr: CHOOSE,
          prompt: "Thank you so much for looking after my cat. I'm really ___.",
          options: ["jealous", "grateful", "upset", "lonely"], answer: 1,
          hint: { en: "You want to say thank you.", ru: "Вы хотите сказать спасибо.", uz: "Siz rahmat aytmoqchisiz." },
          why: { en: "grateful = wanting to thank someone.", ru: "grateful = благодарный.", uz: "grateful = minnatdor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-feelings-e10", kind: "order", instr: ORDER,
          words: ["Exams", "always", "make", "me", "nervous."],
          tr: { ru: "Экзамены всегда заставляют меня нервничать.", uz: "Imtihonlar meni doim hayajonlantiradi." },
          hint: { en: "subject + always + make + person + adjective.", ru: "подлежащее + always + make + человек + прилагательное.", uz: "ega + always + make + odam + sifat." },
          why: { en: "Exams always make me nervous. — always before the main verb.", ru: "Exams always make me nervous. — always перед основным глаголом.", uz: "Exams always make me nervous. — always asosiy fe’ldan oldin." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-feelings-e11", kind: "order", instr: ORDER_Q,
          words: ["What", "are", "you", "worried", "about?"],
          tr: { ru: "О чём ты беспокоишься?", uz: "Nimadan xavotirdasan?" },
          hint: { en: "The preposition goes at the end of the question.", ru: "Предлог стоит в конце вопроса.", uz: "Predlog savolning oxirida turadi." },
          why: { en: "What are you worried about? — in English questions, the preposition often goes at the end.", ru: "What are you worried about? — в английских вопросах предлог часто стоит в конце.", uz: "What are you worried about? — ingliz tilidagi savollarda predlog ko‘pincha oxirida keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-feelings-e12", kind: "fix", instr: FIX,
          sentence: "She is afraid from the dark.", at: 3, answer: ["of"],
          hint: { en: "Check the preposition.", ru: "Проверьте предлог.", uz: "Predlogni tekshiring." },
          why: { en: "afraid of the dark.", ru: "afraid of the dark — боится темноты.", uz: "afraid of the dark — qorong‘idan qo‘rqadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-feelings-e13", kind: "fix", instr: FIX,
          sentence: "I was so embarrassing when I fell on the stairs.", at: 3, answer: ["embarrassed"],
          hint: { en: "How did I feel? -ed or -ing?", ru: "Что я чувствовал? -ed или -ing?", uz: "Men nimani his qildim? -ed mi yoki -ing mi?" },
          why: { en: "A person feels embarrassed. A situation is embarrassing.", ru: "Человек чувствует себя embarrassed. Ситуация — embarrassing.", uz: "Odam embarrassed bo‘ladi. Vaziyat — embarrassing." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-feelings-e14", kind: "listen", instr: LISTEN,
          say: "I was really nervous before my driving test this morning, but now I feel very relaxed. I passed!",
          prompt: "How does the speaker feel now?",
          options: ["nervous", "relaxed", "upset", "lonely"], answer: 1,
          wrong: { 0: { en: "That was before the test, this morning.", ru: "Так было до экзамена, утром.", uz: "Bu imtihondan oldin, ertalab edi." } },
          hint: { en: "Listen for now.", ru: "Слушайте слово now.", uz: "now so‘ziga quloq soling." },
          why: { en: "…but now I feel very relaxed. — the test is over and the speaker passed.", ru: "…but now I feel very relaxed — экзамен позади, и он сдал.", uz: "…but now I feel very relaxed — imtihon tugadi va u topshirdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-feelings-e15", kind: "listen", instr: LISTEN,
          say: "My best friend got a new laptop for her birthday. I know it's silly, but I'm a bit jealous.",
          prompt: "How does the speaker feel about her friend's laptop?",
          options: ["proud", "grateful", "jealous", "worried"], answer: 2,
          hint: { en: "She wants a laptop like that too.", ru: "Она тоже хочет такой ноутбук.", uz: "U ham shunday noutbuk xohlaydi." },
          why: { en: "I'm a bit jealous — she wants what her friend has.", ru: "I'm a bit jealous — она немного завидует.", uz: "I'm a bit jealous — u biroz hasad qilyapti." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-feelings-e16", kind: "dict", instr: DICT,
          say: "We're very proud of you.",
          answer: ["We're very proud of you.", "We are very proud of you."],
          hint: { en: "Five words. Parents often say it.", ru: "Пять слов. Так часто говорят родители.", uz: "Besh so‘z. Ota-onalar ko‘p aytadi." },
          why: { en: "We're very proud of you. — proud of + person.", ru: "We're very proud of you. — proud of + человек.", uz: "We're very proud of you. — proud of + odam." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then say how you feel today and why.",
          ru: "Послушайте и повторите. Затем скажите, что вы чувствуете сегодня и почему.",
          uz: "Tinglang va takrorlang. Keyin bugun o‘zingizni qanday his qilayotganingizni va nima uchunligini ayting.",
        },
        lines: [
          { voice: "m", text: "I'm a bit nervous about my exam.", tr: { ru: "Я немного волнуюсь из-за экзамена.", uz: "Imtihonim sababli biroz hayajondaman." } },
          { voice: "f", text: "Don't worry. We're all proud of you.", tr: { ru: "Не волнуйся. Мы все тобой гордимся.", uz: "Xavotir olma. Hammamiz sen bilan faxrlanamiz." } },
          { voice: "m", text: "Thanks. That makes me feel better.", tr: { ru: "Спасибо. Мне от этого легче.", uz: "Rahmat. Bu menga taskin beradi." } },
          { voice: "f", text: "Are you angry with me?", tr: { ru: "Ты на меня сердишься?", uz: "Mendan jahling chiqdimi?" } },
          { voice: "m", text: "No, I'm just tired. I feel relaxed now.", tr: { ru: "Нет, я просто устал. Сейчас я спокоен.", uz: "Yo‘q, shunchaki charchadim. Hozir xotirjamman." } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Write about a day when you had strong feelings: for example, a first day at a new school or job, an exam, or a competition. How did you feel before, during and after? Use at least five feeling words and two prepositions (afraid of, proud of, worried about…).",
          ru: "Напишите о дне, когда вы испытывали сильные чувства: например, первый день в новой школе или на работе, экзамен, соревнование. Что вы чувствовали до, во время и после? Используйте минимум пять слов-чувств и два предлога (afraid of, proud of, worried about…).",
          uz: "Kuchli his-tuyg‘ularni boshdan kechirgan kuningiz haqida yozing: masalan, yangi maktab yoki ishdagi birinchi kun, imtihon yoki musobaqa. Oldin, davomida va keyin nimani his qildingiz? Kamida beshta his-tuyg‘u so‘zi va ikkita predlogli birikma ishlating (afraid of, proud of, worried about…).",
        },
        tips: [
          { en: "Use time words: before, at first, then, after that, in the end.", ru: "Используйте слова времени: before, at first, then, after that, in the end.", uz: "Vaqt so‘zlarini ishlating: before, at first, then, after that, in the end." },
          { en: "Use the past: I was nervous, I felt proud.", ru: "Используйте прошедшее время: I was nervous, I felt proud.", uz: "O‘tgan zamonni ishlating: I was nervous, I felt proud." },
          { en: "Say why: It made me feel… because…", ru: "Объясняйте причину: It made me feel… because…", uz: "Sababini ayting: It made me feel… because…" },
        ],
        model: "Last spring I ran in a city race in Tashkent. The night before, I was very nervous and worried about the weather. In the morning I felt better, but at the start I was afraid of falling. After two kilometres I was tired, but the people in the street shouted my name, and that made me happy. In the end I finished tenth! I was so proud of myself, and I was grateful to my coach for his help.",
        modelTr: {
          ru: "Прошлой весной я участвовал в городском забеге в Ташкенте. Накануне вечером я очень нервничал и беспокоился о погоде. Утром мне стало лучше, но на старте я боялся упасть. Через два километра я устал, но люди на улице выкрикивали моё имя, и это меня обрадовало. В итоге я финишировал десятым! Я очень гордился собой и был благодарен тренеру за помощь.",
          uz: "O‘tgan bahorda Toshkentdagi shahar yugurish musobaqasida qatnashdim. Oldingi kechasi juda hayajonlandim va ob-havo haqida xavotirlandim. Ertalab o‘zimni yaxshiroq his qildim, lekin start oldida yiqilib tushishdan qo‘rqdim. Ikki kilometrdan keyin charchadim, lekin ko‘chadagi odamlar ismimni baqirib aytishdi va bu meni xursand qildi. Oxirida o‘ninchi bo‘lib marraga yetdim! O‘zimdan juda faxrlandim va yordami uchun murabbiyimdan minnatdor bo‘ldim.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-feelings-q1", kind: "mc", instr: CHOOSE,
        prompt: "Your daughter finished university with top marks. You are very ___ her.",
        options: ["proud of", "proud about", "jealous with", "afraid of"], answer: 0,
        hint: { en: "A happy feeling about someone close + its preposition.", ru: "Радостное чувство за близкого человека + его предлог.", uz: "Yaqin odam uchun quvonch + uning predlogi." },
        why: { en: "proud of + person: I'm proud of you.", ru: "proud of + человек: I'm proud of you.", uz: "proud of + odam: I'm proud of you." },
      },
      {
        id: "a2-feelings-q2", kind: "fill",
        instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushirib qoldirilgan predlogni yozing." },
        prompt: "Why are you so nervous ___ the interview?",
        answer: ["about"],
        tr: { ru: "Почему ты так волнуешься из-за собеседования?", uz: "Nega suhbatdan bunchalik hayajonlanyapsan?" },
        hint: { en: "Like worried ___.", ru: "Как в worried ___.", uz: "worried ___ dagidek." },
        why: { en: "nervous about something.", ru: "nervous about + что-то.", uz: "nervous about + biror narsa." },
      },
      {
        id: "a2-feelings-q3", kind: "fix", instr: FIX,
        sentence: "Are you still angry on me?", at: 4, answer: ["with"],
        hint: { en: "angry + preposition + a person.", ru: "angry + предлог + человек.", uz: "angry + predlog + odam." },
        why: { en: "angry with a person: Are you still angry with me?", ru: "angry with + человек: Are you still angry with me? (Ты всё ещё на меня сердишься?)", uz: "angry with + odam: Are you still angry with me? (Hali ham mendan jahling chiqib turibdimi?)" },
      },
      {
        id: "a2-feelings-q4", kind: "mc", instr: CHOOSE,
        prompt: "The holiday was not as good as we hoped. We were ___.",
        options: ["excited", "disappointed", "grateful", "relaxed"], answer: 1,
        hint: { en: "Not as good as you hoped.", ru: "Хуже, чем вы надеялись.", uz: "Kutilganidek yaxshi emas." },
        why: { en: "disappointed = sad because something wasn't as good as you hoped.", ru: "disappointed = разочарованный.", uz: "disappointed = hafsalasi pir bo‘lgan." },
      },
      {
        id: "a2-feelings-q5", kind: "listen", instr: LISTEN,
        say: "Long queues at the bank always make me angry.",
        prompt: "What makes the speaker angry?",
        options: ["The bank's prices", "Waiting in long queues", "Rude bank workers"], answer: 1,
        hint: { en: "Listen for the word queues.", ru: "Слушайте слово queues (очереди).", uz: "queues (navbatlar) so‘ziga quloq soling." },
        why: { en: "Long queues … make me angry — waiting in a queue.", ru: "Long queues … make me angry — злят длинные очереди.", uz: "Long queues … make me angry — uzun navbatlar jahlini chiqaradi." },
      },
    ],
  },
  {
    id: "a2-someone", level: "a2", unit: "a2-u12", title: "someone, anything, nowhere",
    mins: 20, skills: ["grammar", "listening", "writing"],
    goal: {
      en: "You will be able to use someone, anything, nowhere, everyone and the other some-/any-/no-/every- words correctly in positive sentences, negatives and questions, avoid double negatives, and use a singular verb after everyone and nobody.",
      ru: "Вы сможете правильно употреблять someone, anything, nowhere, everyone и другие слова с some-/any-/no-/every- в утвердительных, отрицательных и вопросительных предложениях, избегать двойного отрицания и ставить глагол в единственном числе после everyone и nobody.",
      uz: "Siz someone, anything, nowhere, everyone va some-/any-/no-/every- bilan yasalgan boshqa so‘zlarni bo‘lishli, inkor va so‘roq gaplarda to‘g‘ri ishlata olasiz, ikki marta inkordan qochasiz hamda everyone va nobody dan keyin fe’lni birlikda qo‘llaysiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "some-, any-, no-, every- + one / thing / where", ru: "some-, any-, no-, every- + one / thing / where", uz: "some-, any-, no-, every- + one / thing / where" },
        body: {
          en: "These words are made of two parts. The first part works like some, any, no and every. The second part tells you what we mean: -one or -body = a person, -thing = a thing, -where = a place. Someone and somebody mean the same (somebody is a little more informal). Use some- words in positive sentences: Someone called you. Use any- words in negatives and questions: I didn't see anything. Is anyone there? But use some- in offers and requests, when you expect yes: Would you like something to drink? Can someone help me? Use no- words with a positive verb: Nobody came. There's nothing in the box. Use every- for all people, things or places: Everyone loves plov. In a positive sentence, any- means “it doesn't matter which”: Sit anywhere you like.",
          ru: "Эти слова состоят из двух частей. Первая часть работает как some, any, no и every. Вторая показывает, о чём речь: -one или -body = человек, -thing = вещь, -where = место. Someone и somebody значат одно и то же (somebody чуть разговорнее). Слова с some- — в утвердительных предложениях: Someone called you (Тебе кто-то звонил). Слова с any- — в отрицаниях и вопросах: I didn't see anything (Я ничего не видел). Is anyone there? (Там кто-нибудь есть?) Но в предложениях и просьбах, когда ждём ответа «да», — some-: Would you like something to drink? Can someone help me? Слова с no- употребляются с утвердительным глаголом: Nobody came (Никто не пришёл). There's nothing in the box. Слова с every- значат «все / всё / везде»: Everyone loves plov. В утвердительном предложении any- значит «любой, неважно какой»: Sit anywhere you like (Садитесь куда хотите).",
          uz: "Bu so‘zlar ikki qismdan iborat. Birinchi qismi some, any, no va every kabi ishlaydi. Ikkinchi qismi nima haqida gap ketayotganini ko‘rsatadi: -one yoki -body = odam, -thing = narsa, -where = joy. Someone va somebody bir xil ma’noni bildiradi (somebody biroz so‘zlashuvga xos). some- so‘zlari bo‘lishli gaplarda ishlatiladi: Someone called you (Senga kimdir qo‘ng‘iroq qildi). any- so‘zlari inkor va so‘roq gaplarda: I didn't see anything (Hech narsa ko‘rmadim). Is anyone there? (U yerda birov bormi?) Lekin taklif va iltimoslarda, «ha» javobini kutganda some- ishlatiladi: Would you like something to drink? Can someone help me? no- so‘zlari bo‘lishli fe’l bilan keladi: Nobody came (Hech kim kelmadi). There's nothing in the box. every- so‘zlari «hamma / hamma narsa / hamma joyda» degani: Everyone loves plov. Bo‘lishli gapda any- «qaysi biri bo‘lsa ham» ma’nosini beradi: Sit anywhere you like (Xohlagan joyingizga o‘tiring).",
        },
        rules: [
          { en: "+ someone / something / somewhere: I want to go somewhere warm.", ru: "+ someone / something / somewhere: I want to go somewhere warm. (Хочу поехать куда-нибудь, где тепло.)", uz: "+ someone / something / somewhere: I want to go somewhere warm. (Qayergadir issiq joyga borgim keladi.)" },
          { en: "− not … anyone / anything / anywhere: I don't know anyone here.", ru: "− not … anyone / anything / anywhere: I don't know anyone here. (Я никого здесь не знаю.)", uz: "− not … anyone / anything / anywhere: I don't know anyone here. (Bu yerda hech kimni tanimayman.)" },
          { en: "? anyone / anything / anywhere: Did you buy anything? (offers: Would you like something?)", ru: "? anyone / anything / anywhere: Did you buy anything? (в предложениях: Would you like something?)", uz: "? anyone / anything / anywhere: Did you buy anything? (takliflarda: Would you like something?)" },
          { en: "no one (nobody) / nothing / nowhere + positive verb: Nobody knows. I have nothing to wear.", ru: "no one (nobody) / nothing / nowhere + утвердительный глагол: Nobody knows. I have nothing to wear.", uz: "no one (nobody) / nothing / nowhere + bo‘lishli fe’l: Nobody knows. I have nothing to wear." },
          { en: "everyone / everything / everywhere = all people / all things / all places", ru: "everyone / everything / everywhere = все люди / всё / везде", uz: "everyone / everything / everywhere = hamma odamlar / hamma narsa / hamma joyda" },
        ],
        pattern: "some- (+) · any- (− / ?) · no- (+ verb) · every- (all) + one / body / thing / where",
      },
      {
        t: "explain",
        head: { en: "Only one negative! And a singular verb", ru: "Только одно отрицание! И глагол в единственном числе", uz: "Faqat bitta inkor! Va birlikdagi fe’l" },
        body: {
          en: "In Russian and Uzbek, two negatives in one sentence are normal: «Я никого не видел», “Hech kimni ko‘rmadim”. In English, use only ONE negative. Choose: a negative verb + any- (I didn't see anyone) or a positive verb + no- (I saw no one). I didn't see nobody is wrong. The everyday choice is not … any-; no- words sound stronger and are common at the start of a sentence: Nobody called. Second rule: everyone, everybody, someone, no one, nobody, everything and nothing take a SINGULAR verb, like he or she: Everyone is here. Nobody knows. Everything was perfect. Also note: no one is two words; adjectives and else come after these words: something interesting, somewhere quiet, someone else.",
          ru: "В русском и узбекском два отрицания в одном предложении — норма: «Я никого не видел». В английском — только ОДНО отрицание. Выбирайте: отрицательный глагол + any- (I didn't see anyone) или утвердительный глагол + no- (I saw no one). I didn't see nobody — ошибка. В разговоре обычно говорят not … any-; слова с no- звучат сильнее и часто стоят в начале предложения: Nobody called. Второе правило: после everyone, everybody, someone, no one, nobody, everything и nothing глагол стоит в ЕДИНСТВЕННОМ числе, как после he / she: Everyone is here. Nobody knows. Everything was perfect. И ещё: no one пишется раздельно; прилагательное и else ставятся после этих слов: something interesting (что-то интересное), somewhere quiet, someone else (кто-то другой).",
          uz: "Rus va o‘zbek tillarida bir gapda ikki inkor bo‘lishi odatiy: «Hech kimni ko‘rmadim». Ingliz tilida esa faqat BITTA inkor ishlatiladi. Tanlang: inkor fe’l + any- (I didn't see anyone) yoki bo‘lishli fe’l + no- (I saw no one). I didn't see nobody — XATO. Kundalik nutqda ko‘pincha not … any- ishlatiladi; no- so‘zlari kuchliroq eshitiladi va ko‘pincha gap boshida keladi: Nobody called. Ikkinchi qoida: everyone, everybody, someone, no one, nobody, everything va nothing dan keyin fe’l BIRLIKDA keladi, xuddi he / she dan keyingidek: Everyone is here. Nobody knows. Everything was perfect. Yana: no one ajratib yoziladi; sifat va else bu so‘zlardan keyin keladi: something interesting (qiziq bir narsa), somewhere quiet, someone else (boshqa birov).",
        },
        rules: [
          { en: "✓ I didn't see anyone. ✓ I saw no one. ✗ I didn't see no one.", ru: "✓ I didn't see anyone. ✓ I saw no one. ✗ I didn't see no one.", uz: "✓ I didn't see anyone. ✓ I saw no one. ✗ I didn't see no one." },
          { en: "Everyone / Nobody / Something + is / was / has / knows (singular)", ru: "Everyone / Nobody / Something + is / was / has / knows (единственное число)", uz: "Everyone / Nobody / Something + is / was / has / knows (birlik)" },
          { en: "Word order: something nice, nowhere to sit, someone else (NOT nice something)", ru: "Порядок слов: something nice, nowhere to sit, someone else (НЕ nice something)", uz: "So‘z tartibi: something nice, nowhere to sit, someone else (nice something — XATO)" },
          { en: "Short answers: Who called? — Nobody. What did you buy? — Nothing.", ru: "Краткие ответы: Who called? — Nobody. What did you buy? — Nothing.", uz: "Qisqa javoblar: Who called? — Nobody. What did you buy? — Nothing." },
        ],
        pattern: "not + any-  =  no-  (one negative only)",
      },
      {
        t: "examples",
        items: [
          { en: "Someone is knocking at the door.", tr: { ru: "Кто-то стучит в дверь.", uz: "Kimdir eshikni taqillatyapti." }, hl: "Someone" },
          { en: "Is there anything in the fridge? I'm hungry.", tr: { ru: "В холодильнике что-нибудь есть? Я голоден.", uz: "Muzlatgichda biror narsa bormi? Qornim och." }, hl: "anything" },
          {
            en: "I didn't tell anyone your secret.", tr: { ru: "Я никому не рассказал твой секрет.", uz: "Sirringni hech kimga aytmadim." }, hl: "didn't tell anyone",
            note: { en: "One negative only: didn't + anyone.", ru: "Только одно отрицание: didn't + anyone.", uz: "Faqat bitta inkor: didn't + anyone." },
          },
          { en: "Nobody in my family can swim.", tr: { ru: "Никто в моей семье не умеет плавать.", uz: "Oilamizda hech kim suzishni bilmaydi." }, hl: "Nobody" },
          {
            en: "Everyone is waiting for you in the car.", tr: { ru: "Все ждут тебя в машине.", uz: "Hamma seni mashinada kutyapti." }, hl: "Everyone is",
            note: { en: "everyone + is (singular), even though it means many people.", ru: "everyone + is (единственное число), хотя речь о многих людях.", uz: "everyone + is (birlik), garchi ko‘p odam nazarda tutilsa ham." },
          },
          { en: "Would you like something to eat?", tr: { ru: "Хочешь чего-нибудь поесть?", uz: "Biror narsa yeysanmi?" }, hl: "something" },
          { en: "We looked everywhere, but we couldn't find the cat anywhere.", tr: { ru: "Мы искали везде, но нигде не могли найти кошку.", uz: "Hamma joyni qidirdik, lekin mushukni hech qayerdan topa olmadik." }, hl: "anywhere" },
          { en: "There's nowhere to park in the city centre.", tr: { ru: "В центре города негде припарковаться.", uz: "Shahar markazida mashina qo‘yadigan joy yo‘q." }, hl: "nowhere" },
          { en: "Let's go somewhere quiet for lunch.", tr: { ru: "Пойдём пообедаем куда-нибудь, где тихо.", uz: "Tushlik uchun qayergadir tinch joyga boraylik." }, hl: "somewhere quiet" },
          { en: "What did you do at the weekend? — Nothing. I just slept.", tr: { ru: "Что ты делал на выходных? — Ничего. Просто спал.", uz: "Dam olish kunlari nima qilding? — Hech narsa. Shunchaki uxladim." }, hl: "Nothing" },
          { en: "This seat is taken. Can you sit somewhere else?", tr: { ru: "Это место занято. Можете сесть куда-нибудь ещё?", uz: "Bu joy band. Boshqa joyga o‘tira olasizmi?" }, hl: "somewhere else" },
          { en: "You can call me anytime and ask me anything.", tr: { ru: "Можешь звонить мне в любое время и спрашивать что угодно.", uz: "Menga istalgan vaqtda qo‘ng‘iroq qilib, xohlagan narsangni so‘rashing mumkin." }, hl: "anything" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "someone / somebody", ipa: "/ˈsʌm.wʌn/", pos: "pronoun", def: { en: "a person, but we don't know or don't say who", ru: "какой-то человек, мы не знаем или не говорим, кто", uz: "qandaydir odam, kimligini bilmaymiz yoki aytmaymiz" }, tr: { ru: "кто-то", uz: "kimdir" }, ex: "Someone left a bag on the bus.", exTr: { ru: "Кто-то оставил сумку в автобусе.", uz: "Kimdir avtobusda sumka qoldirib ketibdi." } },
          { w: "anyone / anybody", ipa: "/ˈen.i.wʌn/", pos: "pronoun", def: { en: "any person (in questions and negatives)", ru: "кто-нибудь / никто (в вопросах и отрицаниях)", uz: "birov / hech kim (so‘roq va inkor gaplarda)" }, tr: { ru: "кто-нибудь", uz: "birov, hech kim" }, ex: "Does anyone speak Spanish?", exTr: { ru: "Кто-нибудь говорит по-испански?", uz: "Kimdir ispancha gapiradimi?" } },
          { w: "no one / nobody", ipa: "/ˈnəʊ.wʌn/", pos: "pronoun", def: { en: "not one person", ru: "ни один человек", uz: "birorta ham odam emas" }, tr: { ru: "никто", uz: "hech kim" }, ex: "No one answered the phone.", exTr: { ru: "Никто не ответил на звонок.", uz: "Hech kim telefonni ko‘tarmadi." } },
          { w: "everyone / everybody", ipa: "/ˈev.ri.wʌn/", pos: "pronoun", def: { en: "all the people (with a singular verb)", ru: "все люди (с глаголом в единственном числе)", uz: "hamma odamlar (fe’l birlikda)" }, tr: { ru: "все", uz: "hamma" }, ex: "Everyone in the class has a dictionary.", exTr: { ru: "У всех в классе есть словарь.", uz: "Sinfdagi hammada lug‘at bor." } },
          { w: "something", ipa: "/ˈsʌm.θɪŋ/", pos: "pronoun", def: { en: "a thing, but we don't know or don't say which", ru: "какая-то вещь, мы не знаем или не говорим, какая", uz: "qandaydir narsa, qaysi ekanini bilmaymiz yoki aytmaymiz" }, tr: { ru: "что-то", uz: "nimadir" }, ex: "I have something for you.", exTr: { ru: "У меня для тебя кое-что есть.", uz: "Senga bir narsa olib keldim." } },
          { w: "anything", ipa: "/ˈen.i.θɪŋ/", pos: "pronoun", def: { en: "any thing (in questions and negatives); in positives = it doesn't matter what", ru: "что-нибудь / ничего (в вопросах и отрицаниях); в утверждении = что угодно", uz: "biror narsa / hech narsa (so‘roq va inkorda); bo‘lishlida = istalgan narsa" }, tr: { ru: "что-нибудь, что угодно", uz: "biror narsa, istalgan narsa" }, ex: "I didn't eat anything for breakfast.", exTr: { ru: "Я ничего не ел на завтрак.", uz: "Nonushtaga hech narsa yemadim." } },
          { w: "nothing", ipa: "/ˈnʌθ.ɪŋ/", pos: "pronoun", def: { en: "not one thing", ru: "ни одной вещи, ничего", uz: "hech bir narsa" }, tr: { ru: "ничего", uz: "hech narsa" }, ex: "There's nothing on TV tonight.", exTr: { ru: "Сегодня вечером по телевизору ничего нет.", uz: "Bugun kechqurun televizorda hech narsa yo‘q." } },
          { w: "everything", ipa: "/ˈev.ri.θɪŋ/", pos: "pronoun", def: { en: "all things", ru: "все вещи, всё", uz: "hamma narsa" }, tr: { ru: "всё", uz: "hamma narsa" }, ex: "Thank you for everything.", exTr: { ru: "Спасибо за всё.", uz: "Hamma narsa uchun rahmat." } },
          { w: "somewhere", ipa: "/ˈsʌm.weə/", pos: "adverb", def: { en: "in or to a place, but we don't know or don't say where", ru: "где-то / куда-то, мы не знаем или не говорим, где", uz: "qayerdadir / qayergadir, qayerligini bilmaymiz yoki aytmaymiz" }, tr: { ru: "где-то, куда-то", uz: "qayerdadir" }, ex: "My keys are somewhere in this room.", exTr: { ru: "Мои ключи где-то в этой комнате.", uz: "Kalitlarim shu xonaning qayeridadir." } },
          { w: "anywhere", ipa: "/ˈen.i.weə/", pos: "adverb", def: { en: "in or to any place (in questions and negatives); in positives = it doesn't matter where", ru: "где-нибудь / нигде (в вопросах и отрицаниях); в утверждении = где угодно", uz: "biror joyda / hech qayerda (so‘roq va inkorda); bo‘lishlida = istalgan joyda" }, tr: { ru: "где-нибудь, где угодно", uz: "biror joyda, istalgan joyda" }, ex: "Are you going anywhere this summer?", exTr: { ru: "Ты едешь куда-нибудь этим летом?", uz: "Bu yoz biror joyga borasanmi?" } },
          { w: "nowhere", ipa: "/ˈnəʊ.weə/", pos: "adverb", def: { en: "not in or to any place", ru: "ни в одном месте; некуда, негде", uz: "hech bir joyda; hech qayerga" }, tr: { ru: "нигде, никуда", uz: "hech qayerda, hech qayerga" }, ex: "There was nowhere to sit, so we stood.", exTr: { ru: "Сесть было негде, поэтому мы стояли.", uz: "O‘tiradigan joy yo‘q edi, shuning uchun tik turdik." } },
          { w: "everywhere", ipa: "/ˈev.ri.weə/", pos: "adverb", def: { en: "in or to all places", ru: "во всех местах", uz: "hamma joyda" }, tr: { ru: "везде", uz: "hamma joyda" }, ex: "In spring there are flowers everywhere.", exTr: { ru: "Весной повсюду цветы.", uz: "Bahorda hamma joyda gul." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "Tom, have you seen my keys? I can't find them anywhere.", tr: { ru: "Том, ты не видел мои ключи? Я нигде не могу их найти.", uz: "Tom, kalitlarimni ko‘rmadingmi? Hech qayerdan topa olmayapman." } },
          { who: "Tom", voice: "m", text: "No, I haven't. Did you look in your bag?", tr: { ru: "Нет, не видел. Ты смотрела в сумке?", uz: "Yo‘q, ko‘rmadim. Sumkangga qaradingmi?" } },
          { who: "Olga", voice: "f", text: "Yes, there's nothing in it, just my phone. I looked everywhere!", tr: { ru: "Да, там ничего нет, только телефон. Я везде искала!", uz: "Ha, unda hech narsa yo‘q, faqat telefonim. Hamma joyni qidirdim!" } },
          { who: "Tom", voice: "m", text: "Maybe someone took them by mistake. Did anyone visit today?", tr: { ru: "Может, кто-то взял их по ошибке. К тебе сегодня кто-нибудь приходил?", uz: "Balki kimdir adashib olib ketgandir. Bugun uyga birov keldimi?" } },
          { who: "Olga", voice: "f", text: "No, nobody came. Everyone was at work.", tr: { ru: "Нет, никто не приходил. Все были на работе.", uz: "Yo‘q, hech kim kelmadi. Hamma ishda edi." } },
          { who: "Tom", voice: "m", text: "Hmm. Is there anything on the kitchen table?", tr: { ru: "Хм. А на кухонном столе что-нибудь есть?", uz: "Hmm. Oshxona stolida biror narsa bormi?" } },
          { who: "Olga", voice: "f", text: "Only the shopping… Oh! Here they are, in the bag with the bread!", tr: { ru: "Только покупки… Ой! Вот они, в пакете с хлебом!", uz: "Faqat xaridlar… Voy! Mana ular, non solingan paketda ekan!" } },
          { who: "Tom", voice: "m", text: "Well, everything is OK now. Let's go somewhere nice for dinner.", tr: { ru: "Ну вот, теперь всё в порядке. Пойдём поужинаем куда-нибудь в хорошее место.", uz: "Mana, endi hammasi joyida. Kechki ovqatga biror yaxshi joyga boraylik." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I didn't see nobody at the party.", right: "I didn't see anybody at the party. / I saw nobody at the party.",
            why: { en: "Only one negative in English. didn't + anybody, or saw + nobody. Russian «никого не видел» and Uzbek “hech kimni ko‘rmadim” have two.", ru: "В английском только одно отрицание: didn't + anybody или saw + nobody. В «никого не видел» их два — в английском так нельзя.", uz: "Ingliz tilida faqat bitta inkor: didn't + anybody yoki saw + nobody. «Hech kimni ko‘rmadim» da ikkita inkor bor — inglizchada bunday bo‘lmaydi." },
          },
          {
            wrong: "I don't know nothing about it.", right: "I don't know anything about it.",
            why: { en: "don't + nothing is a double negative. Use don't + anything.", ru: "don't + nothing — двойное отрицание. Нужно don't + anything.", uz: "don't + nothing — ikki marta inkor. don't + anything kerak." },
          },
          {
            wrong: "Everyone are happy today.", right: "Everyone is happy today.",
            why: { en: "everyone takes a singular verb, like he or she: everyone is, everyone has, everyone knows.", ru: "После everyone глагол в единственном числе, как после he / she: everyone is, everyone has, everyone knows.", uz: "everyone dan keyin fe’l birlikda, xuddi he / she dan keyingidek: everyone is, everyone has, everyone knows." },
          },
          {
            wrong: "Nobody don't want to go.", right: "Nobody wants to go.",
            why: { en: "nobody is already negative, so the verb is positive, and it's singular: nobody wants.", ru: "nobody уже отрицание, поэтому глагол утвердительный и в единственном числе: nobody wants.", uz: "nobody o‘zi inkor, shuning uchun fe’l bo‘lishli va birlikda: nobody wants." },
          },
          {
            wrong: "Let's watch interesting something.", right: "Let's watch something interesting.",
            why: { en: "The adjective goes AFTER something, someone, somewhere: something interesting, somewhere warm.", ru: "Прилагательное ставится ПОСЛЕ something, someone, somewhere: something interesting, somewhere warm.", uz: "Sifat something, someone, somewhere dan KEYIN keladi: something interesting, somewhere warm." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-someone-e1", kind: "mc", instr: CHOOSE,
          prompt: "Listen! ___ is knocking at the door.",
          options: ["Someone", "Anyone", "No one", "Something"], answer: 0,
          wrong: {
            1: { en: "anyone is for questions and negatives. This is a positive sentence.", ru: "anyone — для вопросов и отрицаний, а здесь утверждение.", uz: "anyone — so‘roq va inkor gaplar uchun, bu esa bo‘lishli gap." },
            3: { en: "Knocking at a door is done by a person.", ru: "В дверь стучит человек.", uz: "Eshikni odam taqillatadi." },
          },
          hint: { en: "A person we don't know. Positive sentence.", ru: "Неизвестный человек. Утвердительное предложение.", uz: "Noma’lum odam. Bo‘lishli gap." },
          why: { en: "Someone = a person we don't know, in a positive sentence.", ru: "Someone = кто-то, в утвердительном предложении.", uz: "Someone = kimdir, bo‘lishli gapda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-someone-e2", kind: "mc", instr: CHOOSE,
          prompt: "I'm hungry. Is there ___ in the fridge?",
          options: ["something", "anything", "nothing", "everything"], answer: 1,
          hint: { en: "This is a normal question.", ru: "Это обычный вопрос.", uz: "Bu oddiy so‘roq gap." },
          why: { en: "In questions we usually use any-: Is there anything…?", ru: "В вопросах обычно any-: Is there anything…?", uz: "So‘roq gaplarda odatda any-: Is there anything…?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-someone-e3", kind: "mc", instr: CHOOSE,
          prompt: "I looked for my phone ___ — in the kitchen, in the car, in my bag.",
          options: ["somewhere", "anywhere", "nowhere", "everywhere"], answer: 3,
          hint: { en: "She looked in all the places.", ru: "Она искала во всех местах.", uz: "U hamma joyni qidirdi." },
          why: { en: "everywhere = in all places.", ru: "everywhere = везде.", uz: "everywhere = hamma joyda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-someone-e4", kind: "match",
          instr: { en: "Match the words with their meanings.", ru: "Соедините слова с их значениями.", uz: "So‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "everyone", m: { en: "all the people", ru: "все люди", uz: "hamma odamlar" } },
            { en: "nowhere", m: { en: "not in any place", ru: "нигде", uz: "hech qayerda" } },
            { en: "something", m: { en: "a thing — we don't say which", ru: "что-то", uz: "nimadir" } },
            { en: "nothing", m: { en: "not one thing", ru: "ничего", uz: "hech narsa" } },
            { en: "someone", m: { en: "a person — we don't say who", ru: "кто-то", uz: "kimdir" } },
          ],
          hint: { en: "-one = person, -thing = thing, -where = place.", ru: "-one = человек, -thing = вещь, -where = место.", uz: "-one = odam, -thing = narsa, -where = joy." },
          why: { en: "Look at both parts: every + one = all people, no + where = no place, and so on.", ru: "Смотрите на обе части: every + one = все люди, no + where = нигде и т. д.", uz: "Ikkala qismga qarang: every + one = hamma odamlar, no + where = hech qayerda va hokazo." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-someone-e5", kind: "fill",
          instr: { en: "Write one word: anything, something or nothing.", ru: "Впишите одно слово: anything, something или nothing.", uz: "Bitta so‘z yozing: anything, something yoki nothing." },
          prompt: "I went to the market, but I didn't buy ___.",
          answer: ["anything"],
          tr: { ru: "Я ходил на рынок, но ничего не купил.", uz: "Bozorga bordim, lekin hech narsa olmadim." },
          hint: { en: "The verb is already negative (didn't).", ru: "Глагол уже отрицательный (didn't).", uz: "Fe’l allaqachon inkorda (didn't)." },
          why: { en: "didn't + anything. didn't + nothing would be a double negative.", ru: "didn't + anything. didn't + nothing — двойное отрицание.", uz: "didn't + anything. didn't + nothing — ikki marta inkor bo‘lib qoladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-someone-e6", kind: "fill",
          instr: { en: "Write one word that means “not one person”.", ru: "Впишите слово со значением «ни один человек».", uz: "«Birorta ham odam emas» ma’nosidagi so‘zni yozing." },
          prompt: "There's ___ in the classroom. All the students have gone home.",
          answer: ["nobody", "no one", "no-one"],
          tr: { ru: "В классе никого нет. Все ученики ушли домой.", uz: "Sinfda hech kim yo‘q. Hamma o‘quvchilar uyga ketgan." },
          hint: { en: "The verb is positive (There's), so use a no- word.", ru: "Глагол утвердительный (There's), поэтому нужно слово с no-.", uz: "Fe’l bo‘lishli (There's), shuning uchun no- so‘zi kerak." },
          why: { en: "There's nobody / no one in the classroom. = There isn't anybody.", ru: "There's nobody / no one in the classroom. = There isn't anybody.", uz: "There's nobody / no one in the classroom. = There isn't anybody." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-someone-e7", kind: "fill",
          instr: { en: "Write one word: everyone, someone or anyone.", ru: "Впишите одно слово: everyone, someone или anyone.", uz: "Bitta so‘z yozing: everyone, someone yoki anyone." },
          prompt: "___ in my family loves plov. We eat it every Friday.",
          answer: ["everyone", "everybody"],
          tr: { ru: "Все в моей семье любят плов. Мы едим его каждую пятницу.", uz: "Oilamizda hamma palovni yaxshi ko‘radi. Uni har juma yeymiz." },
          hint: { en: "All the people in the family.", ru: "Все люди в семье.", uz: "Oiladagi hamma odamlar." },
          why: { en: "Everyone (Everybody) = all the people. Note the singular verb: loves.", ru: "Everyone (Everybody) = все. Обратите внимание на глагол в единственном числе: loves.", uz: "Everyone (Everybody) = hamma. Birlikdagi fe’lga e’tibor bering: loves." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-someone-e8", kind: "fill", instr: FILL_VERB,
          prompt: "Everybody ___ (know) the answer to this question.",
          answer: ["knows"],
          tr: { ru: "Все знают ответ на этот вопрос.", uz: "Bu savolning javobini hamma biladi." },
          hint: { en: "everybody = he / she for the verb.", ru: "Для глагола everybody = he / she.", uz: "Fe’l uchun everybody = he / she." },
          why: { en: "Everybody knows — singular verb with -s.", ru: "Everybody knows — глагол в единственном числе с -s.", uz: "Everybody knows — fe’l birlikda, -s bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-someone-e9", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I didn't see anybody.", "I didn't see nobody.", "I saw nobody.", "Everybody are here.", "Nobody is perfect."], answer: [0, 2, 4],
          hint: { en: "One negative only, and a singular verb after everybody / nobody.", ru: "Только одно отрицание и глагол в единственном числе после everybody / nobody.", uz: "Faqat bitta inkor va everybody / nobody dan keyin birlikdagi fe’l." },
          why: { en: "didn't + nobody is a double negative; everybody takes is, not are.", ru: "didn't + nobody — двойное отрицание; после everybody — is, а не are.", uz: "didn't + nobody — ikki marta inkor; everybody dan keyin are emas, is." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-someone-e10", kind: "mc", instr: CHOOSE,
          prompt: "All the seats are free. Sit ___ you like.",
          options: ["anywhere", "nowhere", "everywhere", "anything"], answer: 0,
          hint: { en: "It doesn't matter which place.", ru: "Неважно, какое место.", uz: "Qaysi joy bo‘lishining farqi yo‘q." },
          why: { en: "In a positive sentence, anywhere = it doesn't matter where.", ru: "В утвердительном предложении anywhere = где угодно.", uz: "Bo‘lishli gapda anywhere = istalgan joyda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-someone-e11", kind: "order", instr: ORDER_Q,
          words: ["Would", "you", "like", "something", "to", "drink?"],
          tr: { ru: "Хотите что-нибудь выпить?", uz: "Biror narsa ichasizmi?" },
          hint: { en: "An offer: Would you like…?", ru: "Предложение: Would you like…?", uz: "Taklif: Would you like…?" },
          why: { en: "Would you like something to drink? — offers use some-, because we expect yes.", ru: "Would you like something to drink? — в предложениях some-, потому что ждём «да».", uz: "Would you like something to drink? — takliflarda some-, chunki «ha» javobini kutamiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-someone-e12", kind: "order", instr: ORDER,
          words: ["I", "didn't", "tell", "anyone", "your", "secret."],
          extra: ["nobody"],
          tr: { ru: "Я никому не рассказал твой секрет.", uz: "Sirringni hech kimga aytmadim." },
          hint: { en: "One negative only. One word is extra.", ru: "Только одно отрицание. Одно слово лишнее.", uz: "Faqat bitta inkor. Bitta so‘z ortiqcha." },
          why: { en: "I didn't tell anyone your secret. — didn't + anyone, not didn't + nobody.", ru: "I didn't tell anyone your secret. — didn't + anyone, а не didn't + nobody.", uz: "I didn't tell anyone your secret. — didn't + nobody emas, didn't + anyone." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-someone-e13", kind: "fix", instr: FIX,
          sentence: "I didn't see nobody at the bus stop.", at: 3, answer: ["anybody", "anyone"],
          hint: { en: "Two negatives! Change one of them.", ru: "Два отрицания! Измените одно.", uz: "Ikkita inkor! Bittasini o‘zgartiring." },
          why: { en: "I didn't see anybody (anyone) at the bus stop.", ru: "I didn't see anybody (anyone) at the bus stop. — одно отрицание.", uz: "I didn't see anybody (anyone) at the bus stop. — bitta inkor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-someone-e14", kind: "fix", instr: FIX,
          sentence: "Everybody in our class have a smartphone.", at: 4, answer: ["has"],
          hint: { en: "Look at the verb.", ru: "Посмотрите на глагол.", uz: "Fe’lga qarang." },
          why: { en: "Everybody has — singular verb.", ru: "Everybody has — глагол в единственном числе.", uz: "Everybody has — fe’l birlikda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-someone-e15", kind: "fix", instr: FIX,
          sentence: "I'm bored. There's anything to do in this town.", at: 3, answer: ["nothing"],
          hint: { en: "There's is positive. What word means “not one thing”?", ru: "There's — утверждение. Какое слово значит «ничего»?", uz: "There's — bo‘lishli. «Hech narsa» qaysi so‘z?" },
          why: { en: "There's nothing to do. (= There isn't anything to do.)", ru: "There's nothing to do. (= There isn't anything to do.) — Здесь нечего делать.", uz: "There's nothing to do. (= There isn't anything to do.) — Bu yerda qiladigan hech narsa yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-someone-e16", kind: "listen", instr: LISTEN,
          say: "I looked everywhere for my glasses, but I couldn't find them anywhere. Then my son laughed. They were on my head!",
          prompt: "Where were the glasses?",
          options: ["On the table", "On her head", "In her bag", "Nowhere"], answer: 1,
          hint: { en: "Listen to the end.", ru: "Слушайте конец.", uz: "Oxirini tinglang." },
          why: { en: "They were on my head! — she looked everywhere, but they were on her head.", ru: "They were on my head! — она искала везде, а очки были у неё на голове.", uz: "They were on my head! — u hamma joyni qidirdi, ko‘zoynak esa boshida ekan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-someone-e17", kind: "listen", instr: LISTEN,
          say: "Is anyone coming to the meeting this afternoon? — No, sorry. Nobody can come today. Everyone is busy.",
          prompt: "How many people are coming to the meeting?",
          options: ["Everyone", "Some people", "One person", "No one"], answer: 3,
          hint: { en: "Listen for nobody.", ru: "Слушайте nobody.", uz: "nobody so‘ziga quloq soling." },
          why: { en: "Nobody can come today = no one is coming.", ru: "Nobody can come today = никто не придёт.", uz: "Nobody can come today = hech kim kelmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-someone-e18", kind: "dict", instr: DICT,
          say: "Nobody knows the answer.",
          answer: ["Nobody knows the answer."],
          hint: { en: "Four words. Remember the -s on the verb.", ru: "Четыре слова. Не забудьте -s у глагола.", uz: "To‘rt so‘z. Fe’ldagi -s ni unutmang." },
          why: { en: "Nobody knows — singular verb, and only one negative.", ru: "Nobody knows — глагол в единственном числе и только одно отрицание.", uz: "Nobody knows — fe’l birlikda va faqat bitta inkor." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Pay attention to one negative only. Then answer: What did you do last night? Did you go anywhere?",
          ru: "Послушайте и повторите. Следите, чтобы было только одно отрицание. Затем ответьте: What did you do last night? Did you go anywhere?",
          uz: "Tinglang va takrorlang. Faqat bitta inkor bo‘lishiga e’tibor bering. Keyin javob bering: What did you do last night? Did you go anywhere?",
        },
        lines: [
          { voice: "f", text: "Did you go anywhere last night?", tr: { ru: "Ты куда-нибудь ходил вчера вечером?", uz: "Kecha kechqurun biror joyga bordingmi?" } },
          { voice: "m", text: "No, I didn't go anywhere. I stayed at home.", tr: { ru: "Нет, я никуда не ходил. Я остался дома.", uz: "Yo‘q, hech qayerga bormadim. Uyda qoldim." } },
          { voice: "f", text: "Did anyone call you?", tr: { ru: "Тебе кто-нибудь звонил?", uz: "Senga birov qo‘ng‘iroq qildimi?" } },
          { voice: "m", text: "No, nobody called. Everyone was busy.", tr: { ru: "Нет, никто не звонил. Все были заняты.", uz: "Yo‘q, hech kim qo‘ng‘iroq qilmadi. Hamma band edi." } },
          { voice: "f", text: "Let's do something interesting this weekend.", tr: { ru: "Давай займёмся чем-нибудь интересным на выходных.", uz: "Bu dam olish kunlari qiziqroq biror narsa qilaylik." } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Write about a strange or funny day: you lost something, nobody was at home, or you couldn't find anything to eat. Use at least six words from the lesson (someone, anything, nowhere, everyone…). Check that every sentence has only one negative.",
          ru: "Напишите о странном или смешном дне: вы что-то потеряли, никого не было дома или вы не могли найти ничего поесть. Используйте минимум шесть слов из урока (someone, anything, nowhere, everyone…). Проверьте, что в каждом предложении только одно отрицание.",
          uz: "G‘alati yoki kulgili bir kun haqida yozing: biror narsani yo‘qotdingiz, uyda hech kim yo‘q edi yoki yeyishga hech narsa topa olmadingiz. Darsdagi kamida oltita so‘zni ishlating (someone, anything, nowhere, everyone…). Har bir gapda faqat bitta inkor borligini tekshiring.",
        },
        tips: [
          { en: "didn't + anything / anyone / anywhere — or — nothing / nobody / nowhere with a positive verb.", ru: "didn't + anything / anyone / anywhere — или — nothing / nobody / nowhere с утвердительным глаголом.", uz: "didn't + anything / anyone / anywhere — yoki — bo‘lishli fe’l bilan nothing / nobody / nowhere." },
          { en: "Singular verb: everyone was, nobody knows.", ru: "Единственное число: everyone was, nobody knows.", uz: "Birlik: everyone was, nobody knows." },
          { en: "Adjective after the word: something strange, somewhere quiet.", ru: "Прилагательное после слова: something strange, somewhere quiet.", uz: "Sifat so‘zdan keyin: something strange, somewhere quiet." },
        ],
        model: "Last Sunday something strange happened. I woke up at ten, and nobody was at home. Everyone was out, but nobody left me a message. I was hungry, but there was nothing in the fridge. I wanted to go somewhere for breakfast, but I couldn't find my keys anywhere. I looked everywhere! Then someone knocked at the door. It was my brother with a big cake. Everyone came in and shouted, “Happy birthday!” I forgot my own birthday!",
        modelTr: {
          ru: "В прошлое воскресенье случилось что-то странное. Я проснулся в десять, а дома никого не было. Все куда-то ушли, но никто не оставил мне записки. Я был голоден, но в холодильнике ничего не было. Я хотел пойти куда-нибудь позавтракать, но нигде не мог найти ключи. Я искал везде! Потом кто-то постучал в дверь. Это был мой брат с большим тортом. Все вошли и закричали: «С днём рождения!» Я забыл про собственный день рождения!",
          uz: "O‘tgan yakshanba g‘alati bir voqea bo‘ldi. Soat o‘nda uyg‘ondim, uyda hech kim yo‘q edi. Hamma qayergadir ketgan, lekin hech kim menga xat qoldirmagan edi. Qornim och edi, lekin muzlatgichda hech narsa yo‘q edi. Nonushta uchun biror joyga bormoqchi edim, lekin kalitlarimni hech qayerdan topa olmadim. Hamma joyni qidirdim! Keyin kimdir eshikni taqillatdi. Bu katta tort ko‘targan akam edi. Hamma ichkariga kirib: «Tug‘ilgan kuning bilan!» deb baqirdi. O‘zimning tug‘ilgan kunimni unutib qo‘yibman!",
        },
      },
    ],
    quiz: [
      {
        id: "a2-someone-q1", kind: "mc", instr: CHOOSE,
        prompt: "Is there ___ who can help me with this box?",
        options: ["anyone", "no one", "everyone", "anything"], answer: 0,
        hint: { en: "A question about a person.", ru: "Вопрос о человеке.", uz: "Odam haqidagi savol." },
        why: { en: "Is there anyone…? — any- in questions, -one for a person.", ru: "Is there anyone…? — any- в вопросах, -one — человек.", uz: "Is there anyone…? — so‘roqda any-, -one — odam." },
      },
      {
        id: "a2-someone-q2", kind: "fill",
        instr: { en: "Write one word: nowhere, anywhere or somewhere.", ru: "Впишите одно слово: nowhere, anywhere или somewhere.", uz: "Bitta so‘z yozing: nowhere, anywhere yoki somewhere." },
        prompt: "The bus was full. There was ___ to sit.",
        answer: ["nowhere"],
        tr: { ru: "Автобус был полный. Сесть было негде.", uz: "Avtobus to‘la edi. O‘tiradigan joy yo‘q edi." },
        hint: { en: "was is positive, so you need a no- word.", ru: "was — утверждение, значит нужно слово с no-.", uz: "was — bo‘lishli, demak no- so‘zi kerak." },
        why: { en: "There was nowhere to sit. (= There wasn't anywhere to sit.)", ru: "There was nowhere to sit. (= There wasn't anywhere to sit.)", uz: "There was nowhere to sit. (= There wasn't anywhere to sit.)" },
      },
      {
        id: "a2-someone-q3", kind: "fix", instr: FIX,
        sentence: "We don't know nothing about the new teacher.", at: 3, answer: ["anything"],
        hint: { en: "Count the negatives.", ru: "Посчитайте отрицания.", uz: "Inkorlarni sanang." },
        why: { en: "We don't know anything — one negative only.", ru: "We don't know anything — только одно отрицание.", uz: "We don't know anything — faqat bitta inkor." },
      },
      {
        id: "a2-someone-q4", kind: "mc", instr: CHOOSE,
        prompt: "Everyone ___ ready. Let's go!",
        options: ["are", "is", "were", "be"], answer: 1,
        hint: { en: "everyone + singular verb.", ru: "everyone + глагол в единственном числе.", uz: "everyone + birlikdagi fe’l." },
        why: { en: "Everyone is ready. — like he / she is.", ru: "Everyone is ready. — как he / she is.", uz: "Everyone is ready. — xuddi he / she is kabi." },
      },
      {
        id: "a2-someone-q5", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["Let's go somewhere warm.", "Let's go warm somewhere.", "Let's go to warm somewhere.", "Let's go to a warm somewhere."], answer: 0,
        hint: { en: "Where does the adjective go?", ru: "Где стоит прилагательное?", uz: "Sifat qayerda turadi?" },
        why: { en: "somewhere + adjective: somewhere warm, something nice.", ru: "somewhere + прилагательное: somewhere warm, something nice.", uz: "somewhere + sifat: somewhere warm, something nice." },
      },
    ],
  },
  {
    id: "a2-tags", level: "a2", unit: "a2-u12", title: "Question tags (basic)",
    mins: 20, skills: ["grammar", "speaking", "listening", "pronunciation"],
    goal: {
      en: "You will be able to add question tags (isn't it? don't you? can't she? didn't they?) to check information or to start a friendly conversation, answer them correctly, and hear the difference between a rising and a falling tag.",
      ru: "Вы сможете добавлять к предложениям разделительные вопросы — «хвостики» (isn't it? don't you? can't she? didn't they?), чтобы уточнить информацию или начать дружескую беседу, правильно на них отвечать и слышать разницу между повышающейся и понижающейся интонацией.",
      uz: "Siz ma’lumotni aniqlash yoki do‘stona suhbat boshlash uchun gaplarga ajratuvchi so‘roq — «dumcha» qo‘sha olasiz (isn't it? don't you? can't she? didn't they?), ularga to‘g‘ri javob bera olasiz hamda ko‘tariluvchi va pasayuvchi ohang farqini eshita olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How to make a question tag", ru: "Как образовать разделительный вопрос", uz: "Ajratuvchi so‘roq qanday yasaladi" },
        body: {
          en: "A question tag is a short question at the end of a sentence: It's hot today, isn't it? We use it to check something we think is true, or just to be friendly and start a conversation. Russian uses «да?», «не так ли?», «правда?» and Uzbek uses “-a?”, “shundaymi?”, “to‘g‘rimi?” for every sentence, but English changes the tag. Three steps: 1) Find the auxiliary verb (be, do / does / did, can, will, have…). If there isn't one, use do / does / did. 2) Positive sentence → negative tag; negative sentence → positive tag. 3) Use a pronoun, not a name: Aziz → he, Madina → she, this / that → it, there is → there.",
          ru: "Разделительный вопрос — короткий вопрос в конце предложения: It's hot today, isn't it? (Сегодня жарко, правда?) Его используют, чтобы проверить то, что мы считаем правдой, или просто чтобы быть дружелюбным и начать разговор. В русском для любого предложения подходит «да?», «не так ли?», «правда?», а в английском «хвостик» меняется. Три шага: 1) Найдите вспомогательный глагол (be, do / does / did, can, will, have…). Если его нет, используйте do / does / did. 2) Утвердительное предложение → отрицательный хвостик; отрицательное → утвердительный. 3) В хвостике — местоимение, а не имя: Aziz → he, Madina → she, this / that → it, there is → there.",
          uz: "Ajratuvchi so‘roq — gap oxiridagi qisqa savol: It's hot today, isn't it? (Bugun issiq, a?) U biz to‘g‘ri deb o‘ylagan narsani tekshirish yoki shunchaki samimiy bo‘lib, suhbat boshlash uchun ishlatiladi. O‘zbek tilida har qanday gapga “-a?”, “shundaymi?”, “to‘g‘rimi?” qo‘shilaveradi, ingliz tilida esa «dumcha» o‘zgaradi. Uch qadam: 1) Yordamchi fe’lni toping (be, do / does / did, can, will, have…). Agar u bo‘lmasa, do / does / did ishlating. 2) Bo‘lishli gap → inkor dumcha; inkor gap → bo‘lishli dumcha. 3) Dumchada ism emas, olmosh ishlatiladi: Aziz → he, Madina → she, this / that → it, there is → there.",
        },
        rules: [
          { en: "be: She's a doctor, isn't she? · You aren't tired, are you? · It was cold, wasn't it?", ru: "be: She's a doctor, isn't she? · You aren't tired, are you? · It was cold, wasn't it?", uz: "be: She's a doctor, isn't she? · You aren't tired, are you? · It was cold, wasn't it?" },
          { en: "Present Simple: You live here, don't you? · He works here, doesn't he? · She doesn't smoke, does she?", ru: "Present Simple: You live here, don't you? · He works here, doesn't he? · She doesn't smoke, does she?", uz: "Present Simple: You live here, don't you? · He works here, doesn't he? · She doesn't smoke, does she?" },
          { en: "Past Simple: They went home, didn't they? · You didn't call, did you?", ru: "Past Simple: They went home, didn't they? · You didn't call, did you?", uz: "Past Simple: They went home, didn't they? · You didn't call, did you?" },
          { en: "Modals: She can swim, can't she? · He'll come, won't he? (will not = won't)", ru: "Модальные: She can swim, can't she? · He'll come, won't he? (will not = won't)", uz: "Modal fe’llar: She can swim, can't she? · He'll come, won't he? (will not = won't)" },
          { en: "Special: I'm right, aren't I? (NOT amn't I) · There's a bank here, isn't there?", ru: "Особые случаи: I'm right, aren't I? (НЕ amn't I) · There's a bank here, isn't there?", uz: "Alohida holatlar: I'm right, aren't I? (amn't I — XATO) · There's a bank here, isn't there?" },
        ],
        pattern: "positive sentence + negative tag (isn't it?) · negative sentence + positive tag (is it?)",
      },
      {
        t: "explain",
        head: { en: "Answering tags and intonation", ru: "Как отвечать и интонация", uz: "Qanday javob beriladi va ohang" },
        body: {
          en: "Answer a question tag about the facts, not about the tag. If the fact is true and positive, say Yes; if it is negative, say No. You don't eat meat, do you? — No, I don't (= I don't eat meat). Yes, I do (= I eat meat). Russian and Uzbek speakers often say Yes, I don't, because «Да, не ем» / “Ha, yemayman” sounds natural — in English it is wrong. Intonation: with a falling voice ↘ the tag means “I'm sure, please agree”: It's a lovely day, isn't it? ↘. With a rising voice ↗ it is a real question, you are not sure: You're from Bukhara, aren't you? ↗. Don't overuse tags: one or two in a conversation is natural, but not after every sentence.",
          ru: "Отвечайте по фактам, а не на сам «хвостик». Если факт утвердительный — Yes, если отрицательный — No. You don't eat meat, do you? — No, I don't (= я не ем мясо). Yes, I do (= я ем мясо). Русскоязычные часто говорят Yes, I don't, потому что «Да, не ем» звучит естественно — в английском это ошибка. Интонация: если голос понижается ↘, хвостик значит «я уверен, согласитесь»: It's a lovely day, isn't it? ↘. Если голос повышается ↗, это настоящий вопрос, вы не уверены: You're from Bukhara, aren't you? ↗. Не злоупотребляйте хвостиками: один-два за разговор — естественно, но не после каждого предложения.",
          uz: "Dumchaga emas, faktga qarab javob bering. Fakt bo‘lishli bo‘lsa — Yes, inkor bo‘lsa — No. You don't eat meat, do you? — No, I don't (= go‘sht yemayman). Yes, I do (= go‘sht yeyman). O‘zbek tilida so‘zlashuvchilar ko‘pincha Yes, I don't deyishadi, chunki «Ha, yemayman» tabiiy eshitiladi — ingliz tilida bu xato. Ohang: ovoz pasaysa ↘, dumcha «ishonchim komil, rozi bo‘ling» degani: It's a lovely day, isn't it? ↘. Ovoz ko‘tarilsa ↗, bu haqiqiy savol, siz ishonchingiz komil emas: You're from Bukhara, aren't you? ↗. Dumchalarni ko‘p ishlatmang: suhbatda bir-ikkita tabiiy, lekin har bir gapdan keyin emas.",
        },
        rules: [
          { en: "You like tea, don't you? — Yes, I do. / No, I don't.", ru: "You like tea, don't you? — Yes, I do (люблю). / No, I don't (не люблю).", uz: "You like tea, don't you? — Yes, I do (yoqtiraman). / No, I don't (yoqtirmayman)." },
          { en: "He isn't married, is he? — No, he isn't (not married). / Yes, he is (married).", ru: "He isn't married, is he? — No, he isn't (не женат). / Yes, he is (женат).", uz: "He isn't married, is he? — No, he isn't (uylanmagan). / Yes, he is (uylangan)." },
          { en: "Falling ↘ = I'm sure, let's agree. Rising ↗ = I'm not sure, please tell me.", ru: "Понижение ↘ = я уверен, согласитесь. Повышение ↗ = не уверен, скажите мне.", uz: "Pasayish ↘ = ishonchim komil, rozi bo‘ling. Ko‘tarilish ↗ = ishonchim yo‘q, aytib bering." },
        ],
        pattern: "Answer the fact: Yes + positive · No + negative",
      },
      {
        t: "examples",
        items: [
          { en: "It's really hot today, isn't it?", tr: { ru: "Сегодня очень жарко, правда?", uz: "Bugun juda issiq, a?" }, hl: "isn't it?" },
          { en: "You live near the metro, don't you?", tr: { ru: "Ты ведь живёшь рядом с метро?", uz: "Sen metro yaqinida yashaysan, shundaymi?" }, hl: "don't you?" },
          {
            en: "Madina can speak Korean, can't she?", tr: { ru: "Мадина ведь говорит по-корейски?", uz: "Madina koreyscha gapira oladi, to‘g‘rimi?" }, hl: "can't she?",
            note: { en: "Madina → she in the tag.", ru: "В хвостике Madina → she.", uz: "Dumchada Madina → she." },
          },
          { en: "They didn't win the match, did they?", tr: { ru: "Они ведь не выиграли матч?", uz: "Ular o‘yinda yutmadi, shundaymi?" }, hl: "did they?" },
          { en: "Your brother works in a bank, doesn't he?", tr: { ru: "Твой брат ведь работает в банке?", uz: "Akang bankda ishlaydi, to‘g‘rimi?" }, hl: "doesn't he?" },
          { en: "You weren't at school yesterday, were you?", tr: { ru: "Тебя ведь вчера не было в школе?", uz: "Kecha maktabda yo‘q eding, shundaymi?" }, hl: "were you?" },
          {
            en: "I'm in the right room, aren't I?", tr: { ru: "Я ведь в нужном кабинете?", uz: "To‘g‘ri xonaga kirdim, shundaymi?" }, hl: "aren't I?",
            note: { en: "I am → aren't I? This is the only special form.", ru: "I am → aren't I? Это особая форма, её нужно запомнить.", uz: "I am → aren't I? Bu alohida shakl, uni yodlab olish kerak." },
          },
          { en: "Timur will help us, won't he?", tr: { ru: "Тимур ведь нам поможет?", uz: "Timur bizga yordam beradi, a?" }, hl: "won't he?" },
          { en: "There's a pharmacy near here, isn't there?", tr: { ru: "Здесь ведь рядом есть аптека?", uz: "Bu yerga yaqin dorixona bor, shundaymi?" }, hl: "isn't there?" },
          {
            en: "You don't eat meat, do you? — No, I don't.", tr: { ru: "Ты ведь не ешь мясо? — Нет, не ем.", uz: "Sen go‘sht yemaysan, shundaymi? — Yo‘q, yemayman." }, hl: "No, I don't.",
            note: { en: "In Russian «Да, не ем», but in English No, I don't.", ru: "По-русски «Да, не ем», а по-английски No, I don't.", uz: "O‘zbekcha «Ha, yemayman», inglizcha esa No, I don't." },
          },
          { en: "That was a great film, wasn't it?", tr: { ru: "Отличный был фильм, правда?", uz: "Zo‘r film bo‘ldi, a?" }, hl: "wasn't it?" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "question tag", ipa: "/ˈkwes.tʃən tæɡ/", pos: "noun", def: { en: "a short question at the end of a sentence, like isn't it?", ru: "короткий вопрос в конце предложения, например isn't it?", uz: "gap oxiridagi qisqa savol, masalan isn't it?" }, tr: { ru: "разделительный вопрос", uz: "ajratuvchi so‘roq" }, ex: "“Don't you?” is a question tag.", exTr: { ru: "«Don't you?» — это разделительный вопрос.", uz: "«Don't you?» — bu ajratuvchi so‘roq." } },
          { w: "auxiliary verb", ipa: "/ɔːɡˌzɪl.i.ər.i ˈvɜːb/", pos: "noun", def: { en: "a helping verb: be, do, have, can, will…", ru: "вспомогательный глагол: be, do, have, can, will…", uz: "yordamchi fe’l: be, do, have, can, will…" }, tr: { ru: "вспомогательный глагол", uz: "yordamchi fe’l" }, ex: "In “She doesn't know”, does is the auxiliary verb.", exTr: { ru: "В «She doesn't know» does — вспомогательный глагол.", uz: "«She doesn't know» gapida does — yordamchi fe’l." } },
          { w: "check", ipa: "/tʃek/", pos: "verb", def: { en: "to find out if something is true or correct", ru: "выяснить, верно ли что-то", uz: "biror narsa to‘g‘ri ekanini aniqlamoq" }, tr: { ru: "проверять", uz: "tekshirmoq" }, ex: "Can I check your name, please?", exTr: { ru: "Можно уточнить ваше имя?", uz: "Ismingizni tekshirib olsam maylimi?" } },
          { w: "agree", ipa: "/əˈɡriː/", pos: "verb", def: { en: "to have the same opinion", ru: "быть того же мнения", uz: "bir xil fikrda bo‘lmoq" }, tr: { ru: "соглашаться", uz: "rozi bo‘lmoq" }, ex: "I agree with you.", exTr: { ru: "Я с тобой согласен.", uz: "Sen bilan roziman." } },
          { w: "sure", ipa: "/ʃɔː/", pos: "adjective", def: { en: "knowing that something is true", ru: "знающий, что это правда", uz: "biror narsa to‘g‘ri ekanini biladigan" }, tr: { ru: "уверенный", uz: "ishonchi komil" }, ex: "Are you sure the shop is open?", exTr: { ru: "Ты уверен, что магазин открыт?", uz: "Do‘kon ochiq ekaniga ishonchingiz komilmi?" } },
          { w: "expect", ipa: "/ɪkˈspekt/", pos: "verb", def: { en: "to think that something will happen or is true", ru: "ожидать, думать, что что-то произойдёт или верно", uz: "biror narsa bo‘ladi yoki to‘g‘ri deb kutmoq" }, tr: { ru: "ожидать", uz: "kutmoq" }, ex: "I expect she's at home now.", exTr: { ru: "Думаю, она сейчас дома.", uz: "Menimcha, u hozir uyda." } },
          { w: "rising", ipa: "/ˈraɪ.zɪŋ/", pos: "adjective", def: { en: "going up (about the voice: higher at the end)", ru: "повышающийся (о голосе: выше в конце)", uz: "ko‘tariluvchi (ovoz haqida: oxirida balandroq)" }, tr: { ru: "повышающийся", uz: "ko‘tariluvchi" }, ex: "Use a rising voice for a real question.", exTr: { ru: "Для настоящего вопроса повышайте голос.", uz: "Haqiqiy savol uchun ovozni ko‘taring." } },
          { w: "falling", ipa: "/ˈfɔː.lɪŋ/", pos: "adjective", def: { en: "going down (about the voice: lower at the end)", ru: "понижающийся (о голосе: ниже в конце)", uz: "pasayuvchi (ovoz haqida: oxirida pastroq)" }, tr: { ru: "понижающийся", uz: "pasayuvchi" }, ex: "A falling tag means you are sure.", exTr: { ru: "Понижающийся хвостик значит, что вы уверены.", uz: "Pasayuvchi dumcha ishonchingiz komil ekanini bildiradi." } },
          { w: "lovely", ipa: "/ˈlʌv.li/", pos: "adjective", def: { en: "very nice, beautiful", ru: "чудесный, прекрасный", uz: "juda yoqimli, chiroyli" }, tr: { ru: "чудесный", uz: "ajoyib, yoqimli" }, ex: "What a lovely garden!", exTr: { ru: "Какой чудесный сад!", uz: "Qanday ajoyib bog‘!" } },
          { w: "remember", ipa: "/rɪˈmem.bə/", pos: "verb", def: { en: "to keep something in your mind; not to forget", ru: "помнить, не забывать", uz: "esda saqlamoq, unutmaslik" }, tr: { ru: "помнить", uz: "eslamoq" }, ex: "You remember me, don't you?", exTr: { ru: "Ты ведь меня помнишь?", uz: "Meni eslaysan, shundaymi?" } },
          { w: "actually", ipa: "/ˈæk.tʃu.ə.li/", pos: "adverb", def: { en: "in fact (often used to correct someone politely)", ru: "на самом деле (часто чтобы вежливо поправить)", uz: "aslida (ko‘pincha xushmuomala tuzatish uchun)" }, tr: { ru: "на самом деле", uz: "aslida" }, ex: "Actually, I'm from Khiva, not Bukhara.", exTr: { ru: "Вообще-то я из Хивы, а не из Бухары.", uz: "Aslida men Buxorodan emas, Xivadanman." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Sara", voice: "f", text: "It's a lovely party, isn't it?", tr: { ru: "Чудесная вечеринка, правда?", uz: "Ajoyib bazm, a?" } },
          { who: "Aziz", voice: "m", text: "Yes, it is. The food is great. Sorry, you're Madina's cousin, aren't you?", tr: { ru: "Да. Еда отличная. Простите, вы ведь двоюродная сестра Мадины?", uz: "Ha. Taomlar zo‘r. Kechirasiz, siz Madinaning xolavachchasisiz, shundaymi?" } },
          { who: "Sara", voice: "f", text: "No, actually. I'm her friend from university. You don't remember me, do you?", tr: { ru: "Вообще-то нет. Я её подруга по университету. Вы ведь меня не помните?", uz: "Aslida yo‘q. Men uning universitetdagi dugonasiman. Meni eslamaysiz, shundaymi?" } },
          { who: "Aziz", voice: "m", text: "Hmm… We met in Samarkand last summer, didn't we?", tr: { ru: "Хм… Мы ведь познакомились в Самарканде прошлым летом?", uz: "Hmm… O‘tgan yozda Samarqandda tanishgandik, shundaymi?" } },
          { who: "Sara", voice: "f", text: "Yes, we did! At Madina's birthday. You can play the dutar, can't you?", tr: { ru: "Да! На дне рождения Мадины. Вы ведь играете на дутаре?", uz: "Ha! Madinaning tug‘ilgan kunida. Siz dutor chalasiz, to‘g‘rimi?" } },
          { who: "Aziz", voice: "m", text: "Not very well! You aren't a music student, are you?", tr: { ru: "Не очень хорошо! Вы ведь не студентка музыкального?", uz: "Unchalik yaxshi emas! Siz musiqa talabasi emassiz, shundaymi?" } },
          { who: "Sara", voice: "f", text: "No, I'm not. I study medicine. But I love music.", tr: { ru: "Нет. Я изучаю медицину. Но я люблю музыку.", uz: "Yo‘q. Men tibbiyotda o‘qiyman. Lekin musiqani yaxshi ko‘raman." } },
          { who: "Aziz", voice: "m", text: "Then you'll stay for the concert later, won't you?", tr: { ru: "Тогда вы ведь останетесь на концерт попозже?", uz: "Unda keyingi konsertga qolasiz, a?" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "You like green tea, isn't it?", right: "You like green tea, don't you?",
            why: { en: "isn't it? is not a tag for every sentence (like «да?» / “-a?”). The verb is like (Present Simple), so the tag is don't you?", ru: "isn't it? — не универсальный хвостик вроде «да?». Глагол like (Present Simple), поэтому хвостик don't you?", uz: "isn't it? — har qanday gapga qo‘shiladigan «-a?» emas. Fe’l like (Present Simple), shuning uchun dumcha don't you?" },
          },
          {
            wrong: "Your sister is a nurse, isn't it?", right: "Your sister is a nurse, isn't she?",
            why: { en: "The tag uses the pronoun for the subject: your sister → she.", ru: "В хвостике — местоимение, заменяющее подлежащее: your sister → she.", uz: "Dumchada egani almashtiradigan olmosh ishlatiladi: your sister → she." },
          },
          {
            wrong: "I'm late, amn't I?", right: "I'm late, aren't I?",
            why: { en: "I am has a special tag: aren't I?", ru: "У I am особый хвостик: aren't I?", uz: "I am uchun alohida dumcha bor: aren't I?" },
          },
          {
            wrong: "They went to Bukhara, don't they?", right: "They went to Bukhara, didn't they?",
            why: { en: "went is Past Simple, so the tag uses did: didn't they?", ru: "went — Past Simple, поэтому в хвостике did: didn't they?", uz: "went — Past Simple, shuning uchun dumchada did: didn't they?" },
          },
          {
            wrong: "You don't eat meat, do you? — Yes, I don't.", right: "You don't eat meat, do you? — No, I don't.",
            why: { en: "Answer the fact: I don't eat meat = No, I don't. Yes is always followed by a positive verb.", ru: "Отвечайте по факту: я не ем мясо = No, I don't. После Yes глагол всегда утвердительный.", uz: "Faktga qarab javob bering: go‘sht yemayman = No, I don't. Yes dan keyin fe’l doim bo‘lishli bo‘ladi." },
          },
          {
            wrong: "He can drive, doesn't he?", right: "He can drive, can't he?",
            why: { en: "Repeat the same auxiliary: can → can't.", ru: "Повторяйте тот же вспомогательный глагол: can → can't.", uz: "O‘sha yordamchi fe’lni takrorlang: can → can't." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-tags-e1", kind: "mc", instr: CHOOSE,
          prompt: "It's cold today, ___?",
          options: ["isn't it", "is it", "doesn't it", "aren't you"], answer: 0,
          wrong: { 1: { en: "The sentence is positive, so the tag must be negative.", ru: "Предложение утвердительное, значит хвостик отрицательный.", uz: "Gap bo‘lishli, demak dumcha inkor bo‘lishi kerak." } },
          hint: { en: "It's = It is. Positive → negative.", ru: "It's = It is. Утверждение → отрицание.", uz: "It's = It is. Bo‘lishli → inkor." },
          why: { en: "It is → isn't it?", ru: "It is → isn't it?", uz: "It is → isn't it?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-tags-e2", kind: "mc", instr: CHOOSE,
          prompt: "You live in Tashkent, ___?",
          options: ["isn't it", "aren't you", "don't you", "do you"], answer: 2,
          wrong: {
            0: { en: "isn't it? is not a tag for every sentence.", ru: "isn't it? — не хвостик для любого предложения.", uz: "isn't it? — har qanday gap uchun dumcha emas." },
            1: { en: "There is no be in the sentence. live is Present Simple.", ru: "В предложении нет be. live — Present Simple.", uz: "Gapda be yo‘q. live — Present Simple." },
          },
          hint: { en: "No auxiliary verb → use do.", ru: "Нет вспомогательного глагола → do.", uz: "Yordamchi fe’l yo‘q → do." },
          why: { en: "You live… (Present Simple, positive) → don't you?", ru: "You live… (Present Simple, утверждение) → don't you?", uz: "You live… (Present Simple, bo‘lishli) → don't you?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-tags-e3", kind: "mc", instr: CHOOSE,
          prompt: "Olga can't swim, ___?",
          options: ["can't she", "can she", "does she", "can Olga"], answer: 1,
          wrong: {
            0: { en: "The sentence is already negative (can't), so the tag is positive.", ru: "Предложение уже отрицательное (can't), значит хвостик утвердительный.", uz: "Gap allaqachon inkor (can't), demak dumcha bo‘lishli." },
            3: { en: "Use a pronoun in the tag, not the name.", ru: "В хвостике — местоимение, а не имя.", uz: "Dumchada ism emas, olmosh ishlatiladi." },
          },
          hint: { en: "Negative → positive; Olga → she.", ru: "Отрицание → утверждение; Olga → she.", uz: "Inkor → bo‘lishli; Olga → she." },
          why: { en: "can't → can she?", ru: "can't → can she?", uz: "can't → can she?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-tags-e4", kind: "fill",
          instr: { en: "Complete the question tag with one word.", ru: "Дополните разделительный вопрос одним словом.", uz: "Ajratuvchi so‘roqni bitta so‘z bilan to‘ldiring." },
          prompt: "They visited Samarkand last year, ___ they?",
          answer: ["didn't"],
          tr: { ru: "Они ведь ездили в Самарканд в прошлом году?", uz: "Ular o‘tgan yili Samarqandga borishgan, shundaymi?" },
          hint: { en: "visited = Past Simple.", ru: "visited = Past Simple.", uz: "visited = Past Simple." },
          why: { en: "Past Simple positive → didn't they?", ru: "Past Simple, утверждение → didn't they?", uz: "Past Simple, bo‘lishli → didn't they?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-tags-e5", kind: "fill",
          instr: { en: "Complete the question tag with one word.", ru: "Дополните разделительный вопрос одним словом.", uz: "Ajratuvchi so‘roqni bitta so‘z bilan to‘ldiring." },
          prompt: "Your brother doesn't like football, ___ he?",
          answer: ["does"],
          tr: { ru: "Твой брат ведь не любит футбол?", uz: "Akang futbolni yoqtirmaydi, shundaymi?" },
          hint: { en: "Negative sentence → positive tag.", ru: "Отрицательное предложение → утвердительный хвостик.", uz: "Inkor gap → bo‘lishli dumcha." },
          why: { en: "doesn't → does he?", ru: "doesn't → does he?", uz: "doesn't → does he?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-tags-e6", kind: "fill",
          instr: { en: "Complete the question tag with one word.", ru: "Дополните разделительный вопрос одним словом.", uz: "Ajratuvchi so‘roqni bitta so‘z bilan to‘ldiring." },
          prompt: "I'm in your group, ___ I?",
          answer: ["aren't"],
          tr: { ru: "Я ведь в твоей группе?", uz: "Men sening guruhingdaman, shundaymi?" },
          hint: { en: "The special form for I am.", ru: "Особая форма для I am.", uz: "I am uchun alohida shakl." },
          why: { en: "I am → aren't I? (not amn't I).", ru: "I am → aren't I? (не amn't I).", uz: "I am → aren't I? (amn't I emas)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-tags-e7", kind: "fill",
          instr: { en: "Complete the question tag with one word.", ru: "Дополните разделительный вопрос одним словом.", uz: "Ajratuvchi so‘roqni bitta so‘z bilan to‘ldiring." },
          prompt: "Timur will help us with the move, ___ he?",
          answer: ["won't"],
          tr: { ru: "Тимур ведь поможет нам с переездом?", uz: "Timur ko‘chishimizga yordam beradi, a?" },
          hint: { en: "will not = ?", ru: "will not = ?", uz: "will not = ?" },
          why: { en: "will → won't he?", ru: "will → won't he?", uz: "will → won't he?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-tags-e8", kind: "match",
          instr: { en: "Match the sentences with the correct tags.", ru: "Соедините предложения с правильными хвостиками.", uz: "Gaplarni to‘g‘ri dumchalar bilan moslang." },
          pairs: [
            { en: "It isn't far,", m: { en: "is it?", ru: "is it?", uz: "is it?" } },
            { en: "You're tired,", m: { en: "aren't you?", ru: "aren't you?", uz: "aren't you?" } },
            { en: "He works here,", m: { en: "doesn't he?", ru: "doesn't he?", uz: "doesn't he?" } },
            { en: "We can go now,", m: { en: "can't we?", ru: "can't we?", uz: "can't we?" } },
            { en: "She was angry,", m: { en: "wasn't she?", ru: "wasn't she?", uz: "wasn't she?" } },
          ],
          hint: { en: "Find the auxiliary verb and change positive ↔ negative.", ru: "Найдите вспомогательный глагол и поменяйте утверждение ↔ отрицание.", uz: "Yordamchi fe’lni toping va bo‘lishli ↔ inkorni almashtiring." },
          why: { en: "isn't → is it? · 're → aren't you? · works → doesn't he? · can → can't we? · was → wasn't she?", ru: "isn't → is it? · 're → aren't you? · works → doesn't he? · can → can't we? · was → wasn't she?", uz: "isn't → is it? · 're → aren't you? · works → doesn't he? · can → can't we? · was → wasn't she?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-tags-e9", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["You're Olga, aren't you?", "He plays chess, isn't he?", "We didn't win, did we?", "I'm late, aren't I?", "She can cook, can she?"], answer: [0, 2, 3],
          hint: { en: "Check the verb in the tag and positive ↔ negative.", ru: "Проверьте глагол в хвостике и утверждение ↔ отрицание.", uz: "Dumchadagi fe’lni va bo‘lishli ↔ inkorni tekshiring." },
          why: { en: "He plays → doesn't he? · She can → can't she?", ru: "He plays → doesn't he? · She can → can't she?", uz: "He plays → doesn't he? · She can → can't she?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-tags-e10", kind: "order", instr: ORDER_Q,
          words: ["You", "don't", "like", "coffee,", "do", "you?"],
          tr: { ru: "Ты ведь не любишь кофе?", uz: "Sen qahvani yoqtirmaysan, shundaymi?" },
          hint: { en: "Sentence first, tag at the end.", ru: "Сначала предложение, хвостик в конце.", uz: "Avval gap, dumcha oxirida." },
          why: { en: "You don't like coffee, do you? — negative sentence + positive tag.", ru: "You don't like coffee, do you? — отрицательное предложение + утвердительный хвостик.", uz: "You don't like coffee, do you? — inkor gap + bo‘lishli dumcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-tags-e11", kind: "order", instr: ORDER_Q,
          words: ["Your", "parents", "speak", "Russian,", "don't", "they?"],
          tr: { ru: "Твои родители ведь говорят по-русски?", uz: "Ota-onang ruscha gapiradi, shundaymi?" },
          hint: { en: "Present Simple sentence + don't they?", ru: "Предложение в Present Simple + don't they?", uz: "Present Simple gap + don't they?" },
          why: { en: "Your parents speak Russian, don't they? — parents → they.", ru: "Your parents speak Russian, don't they? — parents → they.", uz: "Your parents speak Russian, don't they? — parents → they." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-tags-e12", kind: "fix", instr: FIX,
          sentence: "Your sister is a nurse, isn't it?", at: 6, answer: ["she"],
          hint: { en: "Who is the nurse? Use the right pronoun.", ru: "Кто медсестра? Нужно правильное местоимение.", uz: "Hamshira kim? To‘g‘ri olmoshni ishlating." },
          why: { en: "your sister → she: isn't she?", ru: "your sister → she: isn't she?", uz: "your sister → she: isn't she?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-tags-e13", kind: "fix", instr: FIX,
          sentence: "They went home early, don't they?", at: 4, answer: ["didn't"],
          hint: { en: "What tense is went?", ru: "Какое время у went?", uz: "went qaysi zamonda?" },
          why: { en: "went = Past Simple → didn't they?", ru: "went = Past Simple → didn't they?", uz: "went = Past Simple → didn't they?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-tags-e14", kind: "fix", instr: FIX,
          sentence: "You can ride a horse, don't you?", at: 5, answer: ["can't"],
          hint: { en: "Repeat the auxiliary from the sentence.", ru: "Повторите вспомогательный глагол из предложения.", uz: "Gapdagi yordamchi fe’lni takrorlang." },
          why: { en: "can → can't you?", ru: "can → can't you?", uz: "can → can't you?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-tags-e15", kind: "mc", instr: CHOOSE,
          prompt: "“You don't eat meat, do you?” You are a vegetarian. What do you say?",
          options: ["Yes, I don't.", "No, I don't.", "Yes, I do.", "No, I do."], answer: 1,
          wrong: {
            0: { en: "Like «Да, не ем» — but in English Yes goes with a positive verb.", ru: "Как «Да, не ем», но в английском после Yes глагол утвердительный.", uz: "«Ha, yemayman» kabi, lekin inglizchada Yes dan keyin fe’l bo‘lishli bo‘ladi." },
            2: { en: "Yes, I do means you eat meat.", ru: "Yes, I do значит «я ем мясо».", uz: "Yes, I do «go‘sht yeyman» degani." },
          },
          hint: { en: "Answer the fact: you don't eat meat.", ru: "Отвечайте по факту: вы не едите мясо.", uz: "Faktga qarab javob bering: siz go‘sht yemaysiz." },
          why: { en: "No, I don't = I don't eat meat.", ru: "No, I don't = я не ем мясо.", uz: "No, I don't = go‘sht yemayman." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-tags-e16", kind: "mc", instr: CHOOSE,
          prompt: "You say “It's a beautiful day, isn't it?” with a falling voice ↘. What do you mean?",
          options: ["I'm sure it's beautiful, and I want you to agree.", "I really don't know what the weather is like.", "I think it will rain."], answer: 0,
          hint: { en: "Falling = sure.", ru: "Понижение = уверенность.", uz: "Pasayish = ishonch." },
          why: { en: "A falling tag is not a real question; it invites the other person to agree and talk.", ru: "Понижающийся хвостик — не настоящий вопрос; он приглашает собеседника согласиться и поддержать разговор.", uz: "Pasayuvchi dumcha haqiqiy savol emas; u suhbatdoshni rozi bo‘lishga va suhbatni davom ettirishga chorlaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-tags-e17", kind: "listen", instr: LISTEN,
          say: "Excuse me, you're Aziz's sister, aren't you? I think we met at his wedding last year.",
          prompt: "What does the speaker think?",
          options: ["The woman is Aziz's sister.", "The woman isn't Aziz's sister.", "The woman is Aziz's wife."], answer: 0,
          hint: { en: "you're … aren't you? = I think you are.", ru: "you're … aren't you? = думаю, что вы…", uz: "you're … aren't you? = menimcha, siz…" },
          why: { en: "The speaker thinks she is Aziz's sister and checks it with a tag.", ru: "Говорящий думает, что она сестра Азиза, и проверяет это хвостиком.", uz: "Gapiruvchi u Azizning singlisi deb o‘ylaydi va buni dumcha bilan tekshiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-tags-e18", kind: "listen", instr: LISTEN,
          say: "There isn't any milk in the fridge, is there? Don't worry, I'll buy some on my way home.",
          prompt: "What will the speaker do?",
          options: ["Drink some milk", "Buy some milk", "Clean the fridge"], answer: 1,
          hint: { en: "Listen to the second sentence.", ru: "Слушайте второе предложение.", uz: "Ikkinchi gapni tinglang." },
          why: { en: "I'll buy some on my way home — he will buy milk.", ru: "I'll buy some on my way home — он купит молоко по дороге домой.", uz: "I'll buy some on my way home — u uyga ketayotib sut sotib oladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-tags-e19", kind: "dict", instr: DICT,
          say: "It's a lovely day, isn't it?",
          answer: ["It's a lovely day, isn't it?", "It is a lovely day, isn't it?"],
          hint: { en: "Six words. Friendly small talk about the weather.", ru: "Шесть слов. Дружеская беседа о погоде.", uz: "Olti so‘z. Ob-havo haqida samimiy gap." },
          why: { en: "It's a lovely day, isn't it? — positive sentence, negative tag.", ru: "It's a lovely day, isn't it? — утверждение + отрицательный хвостик.", uz: "It's a lovely day, isn't it? — bo‘lishli gap + inkor dumcha." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you meet someone at a friend's party. Read Aziz's lines aloud. Use a falling voice ↘ on the tags when you are sure and a rising voice ↗ when you are not. Then do it again with your own details.",
          ru: "Ролевая игра: вы знакомитесь с человеком на вечеринке у друга. Прочитайте вслух реплики Азиза. Понижайте голос ↘ на хвостиках, когда уверены, и повышайте ↗, когда не уверены. Затем повторите со своими данными.",
          uz: "Rolli o‘yin: do‘stingizning bazmida biror kishi bilan tanishasiz. Azizning gaplarini ovoz chiqarib o‘qing. Ishonchingiz komil bo‘lsa, dumchalarda ovozni pasaytiring ↘, ishonchingiz komil bo‘lmasa, ko‘taring ↗. Keyin o‘z ma’lumotlaringiz bilan qaytadan bajaring.",
        },
        lines: [
          { who: "Aziz", voice: "m", text: "Great music, isn't it?", tr: { ru: "Отличная музыка, правда?", uz: "Zo‘r musiqa, a?" } },
          { who: "Sara", voice: "f", text: "Yes, it is. I love this song.", tr: { ru: "Да. Я обожаю эту песню.", uz: "Ha. Bu qo‘shiqni juda yaxshi ko‘raman." } },
          { who: "Aziz", voice: "m", text: "You're Kamila's classmate, aren't you?", tr: { ru: "Вы ведь одноклассница Камилы?", uz: "Siz Kamilaning sinfdoshisiz, shundaymi?" } },
          { who: "Sara", voice: "f", text: "No, I'm her neighbour. You work with her brother, don't you?", tr: { ru: "Нет, я её соседка. А вы ведь работаете с её братом?", uz: "Yo‘q, men uning qo‘shnisiman. Siz uning akasi bilan ishlaysiz, shundaymi?" } },
          { who: "Aziz", voice: "m", text: "Yes, I do. We were at university together too.", tr: { ru: "Да. Мы ещё и в университете вместе учились.", uz: "Ha. Universitetda ham birga o‘qiganmiz." } },
          { who: "Sara", voice: "f", text: "You don't dance, do you?", tr: { ru: "Вы ведь не танцуете?", uz: "Siz raqsga tushmaysiz, shundaymi?" } },
          { who: "Aziz", voice: "m", text: "No, I don't. But I can try, can't I?", tr: { ru: "Нет, не танцую. Но попробовать-то я могу, правда?", uz: "Yo‘q, tushmayman. Lekin urinib ko‘rsam bo‘ladi-ku, to‘g‘rimi?" } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Write a short conversation (8–10 lines) between two people who meet at a wedding or a party. They are not sure about some facts, so they check them with question tags. Use at least five different tags (isn't it? don't you? didn't you? can't you? aren't I?…).",
          ru: "Напишите короткий диалог (8–10 реплик) между двумя людьми, которые встретились на свадьбе или вечеринке. Они не уверены в некоторых фактах и уточняют их с помощью разделительных вопросов. Используйте минимум пять разных хвостиков (isn't it? don't you? didn't you? can't you? aren't I?…).",
          uz: "To‘y yoki bazmda uchrashgan ikki kishi o‘rtasida qisqa suhbat yozing (8–10 qator). Ular ba’zi faktlarga ishonchlari komil emas, shuning uchun ularni ajratuvchi so‘roqlar bilan tekshirishadi. Kamida beshta turli dumcha ishlating (isn't it? don't you? didn't you? can't you? aren't I?…).",
        },
        tips: [
          { en: "Find the auxiliary verb first; if there isn't one, use do / does / did.", ru: "Сначала найдите вспомогательный глагол; если его нет — do / does / did.", uz: "Avval yordamchi fe’lni toping; u bo‘lmasa — do / does / did." },
          { en: "Answer about the facts: No, I don't. / Yes, I did.", ru: "Отвечайте по фактам: No, I don't. / Yes, I did.", uz: "Faktlarga qarab javob bering: No, I don't. / Yes, I did." },
          { en: "Use pronouns in the tags: Madina → she.", ru: "В хвостиках — местоимения: Madina → she.", uz: "Dumchalarda olmosh ishlating: Madina → she." },
        ],
        model: "Anna: This is a beautiful wedding, isn't it?\nTimur: Yes, it is. You're the bride's sister, aren't you?\nAnna: No, I'm her best friend. We studied together in Moscow.\nTimur: Oh! You came from Russia yesterday, didn't you?\nAnna: Yes, I did. And you're the groom's brother, aren't you?\nTimur: That's right. You don't speak Uzbek, do you?\nAnna: No, I don't, but I'm learning. I'm not too bad, am I?\nTimur: Not at all! You can dance the lazgi, can't you?\nAnna: Let's try!",
        modelTr: {
          ru: "Анна: Красивая свадьба, правда?\nТимур: Да. Вы ведь сестра невесты?\nАнна: Нет, я её лучшая подруга. Мы вместе учились в Москве.\nТимур: О! Вы ведь вчера прилетели из России?\nАнна: Да. А вы ведь брат жениха?\nТимур: Верно. Вы ведь не говорите по-узбекски?\nАнна: Нет, но я учу. У меня ведь не так уж плохо получается?\nТимур: Вовсе нет! А лазги вы ведь умеете танцевать?\nАнна: Давайте попробуем!",
          uz: "Anna: Chiroyli to‘y, a?\nTimur: Ha. Siz kelinning singlisisiz, shundaymi?\nAnna: Yo‘q, men uning eng yaqin dugonasiman. Biz Moskvada birga o‘qiganmiz.\nTimur: O! Kecha Rossiyadan keldingiz, shundaymi?\nAnna: Ha. Siz esa kuyovning ukasisiz, to‘g‘rimi?\nTimur: To‘g‘ri. Siz o‘zbekcha gapirmaysiz, shundaymi?\nAnna: Yo‘q, lekin o‘rganyapman. Unchalik yomon emas, to‘g‘rimi?\nTimur: Aslo! Lazgi raqsini bilasiz, a?\nAnna: Keling, urinib ko‘ramiz!",
        },
      },
    ],
    quiz: [
      {
        id: "a2-tags-q1", kind: "mc", instr: CHOOSE,
        prompt: "Dilnoza works at the hospital, ___?",
        options: ["isn't she", "doesn't she", "don't she", "does she"], answer: 1,
        hint: { en: "works = Present Simple, he / she.", ru: "works = Present Simple, he / she.", uz: "works = Present Simple, he / she." },
        why: { en: "She works → doesn't she?", ru: "She works → doesn't she?", uz: "She works → doesn't she?" },
      },
      {
        id: "a2-tags-q2", kind: "fill",
        instr: { en: "Complete the question tag with one word.", ru: "Дополните разделительный вопрос одним словом.", uz: "Ajratuvchi so‘roqni bitta so‘z bilan to‘ldiring." },
        prompt: "You weren't at home last night, ___ you?",
        answer: ["were"],
        tr: { ru: "Тебя ведь вчера вечером не было дома?", uz: "Kecha kechqurun uyda yo‘q eding, shundaymi?" },
        hint: { en: "Negative sentence → positive tag.", ru: "Отрицательное предложение → утвердительный хвостик.", uz: "Inkor gap → bo‘lishli dumcha." },
        why: { en: "weren't → were you?", ru: "weren't → were you?", uz: "weren't → were you?" },
      },
      {
        id: "a2-tags-q3", kind: "fix", instr: FIX,
        sentence: "I'm the first one here, amn't I?", at: 5, answer: ["aren't"],
        hint: { en: "I am has a special tag.", ru: "У I am особый хвостик.", uz: "I am uchun alohida dumcha bor." },
        why: { en: "I'm … aren't I?", ru: "I'm … aren't I?", uz: "I'm … aren't I?" },
      },
      {
        id: "a2-tags-q4", kind: "mc", instr: CHOOSE,
        prompt: "“You didn't see the match, did you?” You saw it. What do you say?",
        options: ["No, I didn't.", "Yes, I did.", "Yes, I didn't.", "No, I did."], answer: 1,
        hint: { en: "Answer the fact: you saw it.", ru: "Отвечайте по факту: вы его видели.", uz: "Faktga qarab javob bering: siz uni ko‘rdingiz." },
        why: { en: "Yes, I did = I saw it.", ru: "Yes, I did = я его видел.", uz: "Yes, I did = men uni ko‘rdim." },
      },
      {
        id: "a2-tags-q5", kind: "order", instr: ORDER_Q,
        words: ["Your", "father", "can", "speak", "English,", "can't", "he?"],
        tr: { ru: "Твой папа ведь говорит по-английски?", uz: "Otang inglizcha gapira oladi, shundaymi?" },
        hint: { en: "can → can't he?", ru: "can → can't he?", uz: "can → can't he?" },
        why: { en: "Your father can speak English, can't he? — your father → he.", ru: "Your father can speak English, can't he? — your father → he.", uz: "Your father can speak English, can't he? — your father → he." },
      },
    ],
  },
  {
    id: "a2-friends-read", level: "a2", unit: "a2-u12", title: "Reading: friends",
    mins: 20, skills: ["reading", "vocabulary", "writing"],
    goal: {
      en: "You will be able to read two short blog posts about friendship (making friends at a new school and having an online friend), find the main ideas and details, guess new words from context, and use phrases like make friends, get on with, have a lot in common and keep in touch.",
      ru: "Вы сможете прочитать два коротких блог-поста о дружбе (как найти друзей в новой школе и как дружить онлайн), понять главные мысли и детали, догадаться о значении новых слов по контексту и использовать выражения make friends, get on with, have a lot in common и keep in touch.",
      uz: "Siz do‘stlik haqidagi ikkita qisqa blog postni (yangi maktabda do‘st orttirish va onlayn do‘st haqida) o‘qiy olasiz, asosiy fikr va tafsilotlarni topasiz, yangi so‘zlarning ma’nosini kontekstdan taxmin qilasiz hamda make friends, get on with, have a lot in common, keep in touch kabi iboralarni ishlata olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How to read a blog post", ru: "Как читать блог-пост", uz: "Blog postni qanday o‘qish kerak" },
        body: {
          en: "Read in two steps. Step 1: read quickly for the main idea. Look at the title, the first sentence and the last sentence. Ask: Who is writing? What is the post about? How does the writer feel? Step 2: read again slowly to answer the questions. Find the key word from the question in the text (for example, lunch, Sunday, advice) and read the sentences around it. When you see a new word, don't stop at once. Read to the end of the sentence and guess: Is it a person, a thing, an action or a feeling? Is it positive or negative? True / False / Not given questions: True = the text says it; False = the text says the opposite; Not given = the text says nothing about it.",
          ru: "Читайте в два этапа. Этап 1: быстро прочитайте, чтобы понять главную мысль. Посмотрите на заголовок, первое и последнее предложения. Спросите себя: кто пишет? О чём пост? Что чувствует автор? Этап 2: прочитайте ещё раз медленно, чтобы ответить на вопросы. Найдите в тексте ключевое слово из вопроса (например, lunch, Sunday, advice) и прочитайте предложения вокруг него. Встретив новое слово, не останавливайтесь сразу. Дочитайте предложение и догадайтесь: это человек, вещь, действие или чувство? Это что-то хорошее или плохое? Вопросы True / False / Not given: True — в тексте так сказано; False — в тексте сказано обратное; Not given — в тексте об этом ничего нет.",
          uz: "Ikki bosqichda o‘qing. 1-bosqich: asosiy fikrni tushunish uchun tez o‘qing. Sarlavha, birinchi va oxirgi gapga qarang. O‘zingizdan so‘rang: kim yozyapti? Post nima haqida? Muallif nimani his qilyapti? 2-bosqich: savollarga javob berish uchun qayta sekin o‘qing. Savoldagi kalit so‘zni (masalan, lunch, Sunday, advice) matndan toping va uning atrofidagi gaplarni o‘qing. Yangi so‘z uchrasa, darhol to‘xtamang. Gapni oxirigacha o‘qing va taxmin qiling: bu odammi, narsami, harakatmi yoki his-tuyg‘umi? Ijobiymi yoki salbiymi? True / False / Not given savollari: True — matnda shunday deyilgan; False — matnda teskarisi aytilgan; Not given — matnda bu haqda hech narsa yo‘q.",
        },
        rules: [
          { en: "Step 1: title + first and last sentence → main idea.", ru: "Этап 1: заголовок + первое и последнее предложения → главная мысль.", uz: "1-bosqich: sarlavha + birinchi va oxirgi gap → asosiy fikr." },
          { en: "Step 2: key word from the question → find it in the text → read around it.", ru: "Этап 2: ключевое слово из вопроса → найдите его в тексте → читайте вокруг него.", uz: "2-bosqich: savoldagi kalit so‘z → matndan toping → atrofini o‘qing." },
          { en: "Not given ≠ False. False = the text says the opposite. Not given = no information.", ru: "Not given ≠ False. False — в тексте сказано обратное. Not given — информации нет.", uz: "Not given ≠ False. False — matnda teskarisi aytilgan. Not given — ma’lumot yo‘q." },
        ],
        pattern: "skim (main idea) → scan (details) → guess new words from context",
      },
      {
        t: "explain",
        head: { en: "Friendship phrases", ru: "Выражения о дружбе", uz: "Do‘stlik haqidagi iboralar" },
        body: {
          en: "These phrases are very common when people talk about friends. Learn them as complete chunks. make friends (with someone) — to start a friendship. get on (well) with someone — to have a good, friendly relationship. have a lot in common — to like the same things. keep in touch — to keep talking or writing when you live far away. fall out (with someone) — to stop being friends after an argument. a close friend — a very good friend. Be careful: we say make friends, not do friends, and online or on the internet, not in the internet.",
          ru: "Эти выражения очень часто встречаются, когда говорят о друзьях. Учите их целиком. make friends (with someone) — подружиться, завести друзей. get on (well) with someone — ладить с кем-то. have a lot in common — иметь много общего. keep in touch — поддерживать связь, когда живёте далеко. fall out (with someone) — поссориться и перестать дружить. a close friend — близкий друг. Внимание: говорят make friends, а не do friends, и online или on the internet, а не in the internet.",
          uz: "Bu iboralar do‘stlar haqida gapirganda juda ko‘p uchraydi. Ularni butunligicha yodlang. make friends (with someone) — do‘st orttirmoq, do‘stlashmoq. get on (well) with someone — kim bilandir yaxshi chiqishmoq. have a lot in common — umumiy jihatlari ko‘p bo‘lmoq. keep in touch — uzoqda yashasangiz ham aloqani uzmaslik. fall out (with someone) — urishib, do‘stlikni buzmoq. a close friend — yaqin do‘st. Diqqat: do friends emas, make friends deyiladi; in the internet emas, online yoki on the internet deyiladi.",
        },
        rules: [
          { en: "make friends with: It's easy to make friends with Aziz.", ru: "make friends with: It's easy to make friends with Aziz. (С Азизом легко подружиться.)", uz: "make friends with: It's easy to make friends with Aziz. (Aziz bilan do‘stlashish oson.)" },
          { en: "get on with / keep in touch with / fall out with + person", ru: "get on with / keep in touch with / fall out with + человек", uz: "get on with / keep in touch with / fall out with + odam" },
          { en: "have a lot / nothing / something in common", ru: "have a lot / nothing / something in common (много / ничего / кое-что общего)", uz: "have a lot / nothing / something in common (ko‘p / hech qanday / ba’zi umumiy jihat)" },
        ],
        pattern: "make friends · get on with · have a lot in common · keep in touch · fall out",
      },
      {
        t: "examples",
        items: [
          { en: "It's hard to make friends when you move to a new city.", tr: { ru: "Трудно завести друзей, когда переезжаешь в новый город.", uz: "Yangi shaharga ko‘chganda do‘st orttirish qiyin." }, hl: "make friends" },
          { en: "I get on really well with my cousin Sabina.", tr: { ru: "Я очень хорошо лажу со своей двоюродной сестрой Сабиной.", uz: "Xolavachcham Sabina bilan juda yaxshi chiqishaman." }, hl: "get on really well with" },
          {
            en: "Olga and I have a lot in common. We both love old films.", tr: { ru: "У нас с Ольгой много общего. Мы обе любим старые фильмы.", uz: "Olga ikkimizning umumiy jihatlarimiz ko‘p. Ikkalamiz ham eski filmlarni yaxshi ko‘ramiz." }, hl: "have a lot in common",
            note: { en: "Olga and I (not I and Olga): put yourself second.", ru: "Olga and I (а не I and Olga): себя называют вторым.", uz: "Olga and I (I and Olga emas): o‘zingizni ikkinchi qo‘ying." },
          },
          { en: "After school we kept in touch by phone.", tr: { ru: "После школы мы поддерживали связь по телефону.", uz: "Maktabdan keyin telefon orqali aloqani uzmadik." }, hl: "kept in touch" },
          { en: "Timur fell out with his best friend over a girl.", tr: { ru: "Тимур поссорился с лучшим другом из-за девушки.", uz: "Timur bir qiz sababli eng yaqin do‘sti bilan urishib qoldi." }, hl: "fell out with" },
          { en: "Dilnoza is my closest friend. I can tell her anything.", tr: { ru: "Дильноза — моя самая близкая подруга. Ей я могу рассказать что угодно.", uz: "Dilnoza — eng yaqin dugonam. Unga hamma narsani aytishim mumkin." }, hl: "closest friend" },
          { en: "Do you have any online friends?", tr: { ru: "У тебя есть друзья в интернете?", uz: "Senda onlayn do‘stlar bormi?" }, hl: "online friends" },
          { en: "A good friend is someone you can trust.", tr: { ru: "Хороший друг — это тот, кому можно доверять.", uz: "Yaxshi do‘st — ishonsa bo‘ladigan odam." }, hl: "trust" },
          { en: "Never give your address to a stranger on the internet.", tr: { ru: "Никогда не сообщайте свой адрес незнакомцу в интернете.", uz: "Internetda hech qachon begona odamga manzilingizni bermang." }, hl: "stranger" },
          { en: "My advice is: join a club and do something you enjoy.", tr: { ru: "Мой совет: запишитесь в кружок и занимайтесь тем, что вам нравится.", uz: "Maslahatim: biror to‘garakka yoziling va yoqtirgan ishingiz bilan shug‘ullaning." }, hl: "advice" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "make friends", ipa: "/ˌmeɪk ˈfrendz/", pos: "phrase", def: { en: "to start new friendships", ru: "заводить новых друзей", uz: "yangi do‘stlar orttirmoq" }, tr: { ru: "заводить друзей", uz: "do‘st orttirmoq" }, ex: "Children make friends very quickly.", exTr: { ru: "Дети очень быстро заводят друзей.", uz: "Bolalar juda tez do‘st orttiradi." } },
          { w: "get on (well) with", ipa: "/ˌɡet ˈɒn wɪð/", pos: "phrasal verb", def: { en: "to have a friendly relationship with someone", ru: "быть в хороших отношениях с кем-то", uz: "kim bilandir yaxshi munosabatda bo‘lmoq" }, tr: { ru: "ладить с", uz: "chiqishmoq" }, ex: "Do you get on well with your neighbours?", exTr: { ru: "Ты хорошо ладишь с соседями?", uz: "Qo‘shnilaring bilan yaxshi chiqishasanmi?" } },
          { w: "have a lot in common", ipa: "/hæv ə ˌlɒt ɪn ˈkɒm.ən/", pos: "phrase", def: { en: "to like the same things or have similar lives", ru: "любить одно и то же, быть похожими", uz: "bir xil narsalarni yoqtirmoq, o‘xshash bo‘lmoq" }, tr: { ru: "иметь много общего", uz: "umumiy jihatlari ko‘p bo‘lmoq" }, ex: "My husband and I have a lot in common.", exTr: { ru: "У нас с мужем много общего.", uz: "Erim ikkimizning umumiy jihatlarimiz ko‘p." } },
          { w: "close friend", ipa: "/ˌkləʊs ˈfrend/", pos: "noun", def: { en: "a very good friend you can tell everything to", ru: "очень хороший друг, которому можно всё рассказать", uz: "hamma narsani aytsa bo‘ladigan juda yaxshi do‘st" }, tr: { ru: "близкий друг", uz: "yaqin do‘st" }, ex: "Only my close friends know my secret.", exTr: { ru: "Мой секрет знают только близкие друзья.", uz: "Sirimni faqat yaqin do‘stlarim biladi." } },
          { w: "keep in touch", ipa: "/ˌkiːp ɪn ˈtʌtʃ/", pos: "phrase", def: { en: "to keep talking or writing to someone who is far away", ru: "продолжать общаться с тем, кто далеко", uz: "uzoqdagi odam bilan aloqani davom ettirmoq" }, tr: { ru: "поддерживать связь", uz: "aloqani uzmaslik" }, ex: "Let's keep in touch after the course.", exTr: { ru: "Давай не терять связь после курса.", uz: "Kursdan keyin ham aloqani uzmaylik." } },
          { w: "fall out (with)", ipa: "/ˌfɔːl ˈaʊt/", pos: "phrasal verb", def: { en: "to argue and stop being friends", ru: "поссориться и перестать дружить", uz: "urishib, do‘stlikni buzmoq" }, tr: { ru: "поссориться", uz: "urishib qolmoq" }, ex: "They fell out about money.", exTr: { ru: "Они поссорились из-за денег.", uz: "Ular pul sababli urishib qolishdi." } },
          { w: "trust", ipa: "/trʌst/", pos: "verb", def: { en: "to believe that someone is honest and will not hurt you", ru: "верить, что человек честный и не подведёт", uz: "odam halol ekaniga va sizga zarar yetkazmasligiga ishonmoq" }, tr: { ru: "доверять", uz: "ishonmoq" }, ex: "I trust my sister completely.", exTr: { ru: "Я полностью доверяю сестре.", uz: "Opamga to‘liq ishonaman." } },
          { w: "stranger", ipa: "/ˈstreɪn.dʒə/", pos: "noun", def: { en: "a person you don't know", ru: "человек, которого вы не знаете", uz: "siz tanimaydigan odam" }, tr: { ru: "незнакомец", uz: "begona, notanish odam" }, ex: "Don't open the door to strangers.", exTr: { ru: "Не открывай дверь незнакомым.", uz: "Begonalarga eshikni ochma." } },
          { w: "pretend", ipa: "/prɪˈtend/", pos: "verb", def: { en: "to act as if something is true when it isn't", ru: "делать вид, притворяться", uz: "o‘zini go‘yo … qilib ko‘rsatmoq" }, tr: { ru: "притворяться", uz: "o‘zini … qilib ko‘rsatmoq" }, ex: "He pretended to be asleep.", exTr: { ru: "Он притворился, что спит.", uz: "U o‘zini uxlayotganga soldi." } },
          { w: "advice", ipa: "/ədˈvaɪs/", pos: "noun", def: { en: "ideas about what someone should do (uncountable: no -s, no an)", ru: "совет, мнение о том, что делать (неисчисляемое: без -s и без an)", uz: "nima qilish kerakligi haqidagi fikr (sanalmaydigan: -s va an siz)" }, tr: { ru: "совет", uz: "maslahat" }, ex: "Can I give you some advice?", exTr: { ru: "Можно дать тебе совет?", uz: "Senga bir maslahat bersam maylimi?" } },
          { w: "careful", ipa: "/ˈkeə.fəl/", pos: "adjective", def: { en: "thinking about danger and trying to avoid problems", ru: "осторожный, думающий об опасности", uz: "xavfni o‘ylaydigan, ehtiyotkor" }, tr: { ru: "осторожный", uz: "ehtiyotkor" }, ex: "Be careful with your passwords.", exTr: { ru: "Будь осторожен со своими паролями.", uz: "Parollaringga ehtiyot bo‘l." } },
          { w: "join", ipa: "/dʒɔɪn/", pos: "verb", def: { en: "to become a member of a club, team or group", ru: "вступить в клуб, команду или группу", uz: "klub, jamoa yoki guruhga a’zo bo‘lmoq" }, tr: { ru: "вступать, записываться", uz: "qo‘shilmoq, a’zo bo‘lmoq" }, ex: "I joined the school chess club.", exTr: { ru: "Я записался в школьный шахматный клуб.", uz: "Maktabdagi shaxmat to‘garagiga yozildim." } },
          { w: "classmate", ipa: "/ˈklɑːs.meɪt/", pos: "noun", def: { en: "a person in the same class as you", ru: "человек из вашего класса", uz: "siz bilan bir sinfda o‘qiydigan odam" }, tr: { ru: "одноклассник", uz: "sinfdosh" }, ex: "My classmates helped me with my homework.", exTr: { ru: "Одноклассники помогли мне с домашним заданием.", uz: "Sinfdoshlarim uy vazifamga yordam berishdi." } },
        ],
      },
      {
        t: "reading",
        title: "New school, new friends — Dilnoza, 15, Tashkent",
        text: "Last September my family moved from Namangan to Tashkent, and I started at a new school. On my first day I felt really nervous. Everyone already had friends, and nobody talked to me at lunch. I sat alone and pretended to read a book, but I wasn't really reading. I felt so lonely! Then, in my second week, our teacher put us in groups for a science project. A girl called Kamola was in my group. She's quite shy, like me, but she's very funny when you know her. We soon found out that we have a lot in common: we both love drawing, and we both hate maths! Now we sit together every day, and we get on really well. My advice? Join a club or a team. It's much easier to make friends when you do something together.",
        tr: {
          ru: "В сентябре прошлого года моя семья переехала из Намангана в Ташкент, и я пошла в новую школу. В первый день я очень нервничала. У всех уже были друзья, и в обед со мной никто не разговаривал. Я сидела одна и делала вид, что читаю книгу, но на самом деле не читала. Мне было так одиноко! Потом, на второй неделе, учитель разделил нас на группы для проекта по естествознанию. В моей группе оказалась девочка по имени Камола. Она довольно застенчивая, как и я, но очень весёлая, когда узнаешь её поближе. Мы быстро выяснили, что у нас много общего: мы обе обожаем рисовать и обе терпеть не можем математику! Теперь мы каждый день сидим вместе и отлично ладим. Мой совет? Запишитесь в кружок или команду. Гораздо легче подружиться, когда вы делаете что-то вместе.",
          uz: "O‘tgan yilning sentabrida oilam Namangandan Toshkentga ko‘chdi va men yangi maktabga bordim. Birinchi kuni juda hayajonlandim. Hammaning allaqachon do‘stlari bor edi, tushlikda hech kim men bilan gaplashmadi. Yolg‘iz o‘tirib, o‘zimni kitob o‘qiyotganga soldim, lekin aslida o‘qimayotgan edim. O‘zimni juda yolg‘iz his qildim! Keyin, ikkinchi haftada o‘qituvchimiz bizni tabiiy fanlar loyihasi uchun guruhlarga bo‘ldi. Guruhimda Kamola ismli qiz bor edi. U ham xuddi menga o‘xshab ancha uyatchang, lekin yaqindan tanisangiz, juda hazilkash. Tez orada umumiy jihatlarimiz ko‘pligini bilib oldik: ikkalamiz ham rasm chizishni yaxshi ko‘ramiz va ikkalamiz ham matematikani yomon ko‘ramiz! Endi har kuni birga o‘tiramiz va juda yaxshi chiqishamiz. Maslahatim? Biror to‘garak yoki jamoaga qo‘shiling. Birga biror ish qilganda do‘st orttirish ancha oson.",
        },
        note: {
          en: "Find the feelings in this post: nervous, lonely. How does Dilnoza feel at the end?",
          ru: "Найдите в посте слова-чувства: nervous, lonely. Что Дильноза чувствует в конце?",
          uz: "Postdan his-tuyg‘u so‘zlarini toping: nervous, lonely. Oxirida Dilnoza nimani his qiladi?",
        },
      },
      {
        t: "reading",
        title: "My best friend lives 5,000 kilometres away — Tom, 16, Manchester",
        text: "Two years ago I joined a language exchange website because I wanted to learn Russian. That's how I met Timur from Samarkand. He helps me with my Russian, and I help him with his English. At first we only wrote messages, but now we have a video call every Sunday. We talk about everything: school, football, our families and our plans. Some people say that online friends aren't real friends. I don't agree. When my grandfather died last year, Timur was the first person I told. He listened for an hour and was really kind. Of course, you have to be careful online. Never give your address to a stranger, and always tell your parents about your online friends. Next summer my family is going to visit Uzbekistan, and I'm going to meet Timur for the first time. I can't wait!",
        tr: {
          ru: "Два года назад я зарегистрировался на сайте языкового обмена, потому что хотел выучить русский. Так я познакомился с Тимуром из Самарканда. Он помогает мне с русским, а я ему — с английским. Сначала мы только переписывались, а теперь каждое воскресенье созваниваемся по видео. Мы говорим обо всём: о школе, футболе, наших семьях и планах. Некоторые говорят, что онлайн-друзья — не настоящие друзья. Я не согласен. Когда в прошлом году умер мой дедушка, Тимур был первым, кому я рассказал. Он слушал меня целый час и был очень добр. Конечно, в интернете нужно быть осторожным. Никогда не сообщайте свой адрес незнакомцу и всегда рассказывайте родителям о своих онлайн-друзьях. Следующим летом моя семья поедет в Узбекистан, и я впервые встречусь с Тимуром. Не могу дождаться!",
          uz: "Ikki yil oldin rus tilini o‘rganmoqchi bo‘lganim uchun til almashish saytiga a’zo bo‘ldim. Samarqandlik Timur bilan shunday tanishdim. U menga rus tilida, men esa unga ingliz tilida yordam beraman. Avvaliga faqat xabar yozishardik, hozir esa har yakshanba video qo‘ng‘iroq qilamiz. Hamma narsa haqida gaplashamiz: maktab, futbol, oilalarimiz va rejalarimiz. Ba’zilar onlayn do‘stlar haqiqiy do‘st emas, deyishadi. Men bunga qo‘shilmayman. O‘tgan yili bobom vafot etganida, birinchi bo‘lib Timurga aytdim. U meni bir soat tingladi va juda mehribon bo‘ldi. Albatta, internetda ehtiyot bo‘lish kerak. Hech qachon begonaga manzilingizni bermang va onlayn do‘stlaringiz haqida doim ota-onangizga aytib qo‘ying. Kelgusi yozda oilam O‘zbekistonga boradi va men Timur bilan ilk bor uchrashaman. Sabrim chidamayapti!",
        },
        note: {
          en: "Look at the last part: is going to + verb for plans. And I can't wait! = I'm very excited.",
          ru: "Обратите внимание на конец: is going to + глагол — для планов. I can't wait! = Я очень жду этого.",
          uz: "Oxirgi qismga e’tibor bering: rejalar uchun is going to + fe’l. I can't wait! = Buni intiqlik bilan kutyapman.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "It's not easy to do friends at a new school.", right: "It's not easy to make friends at a new school.",
            why: { en: "The verb is make: make friends. Russian «заводить» and Uzbek “orttirmoq” are not do.", ru: "Нужен глагол make: make friends («заводить друзей»). do здесь не подходит.", uz: "make fe’li kerak: make friends («do‘st orttirmoq»). do bu yerda to‘g‘ri kelmaydi." },
          },
          {
            wrong: "I have many friends in the internet.", right: "I have many friends online. (or on the internet)",
            why: { en: "We say on the internet or online, not in the internet («в интернете» / “internetda”).", ru: "Говорят on the internet или online, а не in the internet, как в русском «в интернете».", uz: "in the internet emas, on the internet yoki online deyiladi (o‘zbekcha «internetda» dagi -da ta’sirida xato qilinadi)." },
          },
          {
            wrong: "I and Kamola sit together.", right: "Kamola and I sit together.",
            why: { en: "In English it is polite to put yourself last: Kamola and I, my friend and I.", ru: "В английском себя называют последним: Kamola and I, my friend and I.", uz: "Ingliz tilida o‘zingizni oxirida aytish odobdan: Kamola and I, my friend and I." },
          },
          {
            wrong: "We communicate every evening on the phone.", right: "We chat every evening on the phone. (or talk)",
            why: { en: "Russian «общаться» is usually talk or chat with friends. Communicate sounds formal, like a business email.", ru: "«Общаться» с друзьями — обычно talk или chat. Communicate звучит официально, как в деловом письме.", uz: "Do‘stlar bilan «gaplashmoq, suhbatlashmoq» — odatda talk yoki chat. Communicate rasmiy eshitiladi." },
          },
          {
            wrong: "Can you give me an advice?", right: "Can you give me some advice? (or a piece of advice)",
            why: { en: "advice is uncountable: no an, no -s. Say some advice or a piece of advice.", ru: "advice — неисчисляемое: без an и без -s. Говорят some advice или a piece of advice.", uz: "advice — sanalmaydigan: an va -s qo‘shilmaydi. some advice yoki a piece of advice deyiladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-friends-read-e1", kind: "mc", instr: CHOOSE,
          prompt: "Post 1. Why did Dilnoza feel lonely in her first week?",
          options: ["Nobody talked to her.", "She didn't like her teacher.", "She was ill.", "She didn't have any books."], answer: 0,
          hint: { en: "Read the sentences before I felt so lonely!", ru: "Прочитайте предложения перед I felt so lonely!", uz: "I felt so lonely! dan oldingi gaplarni o‘qing." },
          why: { en: "Everyone already had friends, and nobody talked to me at lunch.", ru: "Everyone already had friends, and nobody talked to me at lunch. — со мной никто не разговаривал.", uz: "Everyone already had friends, and nobody talked to me at lunch. — hech kim u bilan gaplashmadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-friends-read-e2", kind: "mc", instr: CHOOSE,
          prompt: "Post 1. What did Dilnoza do at lunch on her first day?",
          options: ["She talked to Kamola.", "She sat alone with a book.", "She went home.", "She did her maths homework."], answer: 1,
          wrong: { 0: { en: "She met Kamola later, in her second week.", ru: "С Камолой она познакомилась позже, на второй неделе.", uz: "U Kamola bilan keyinroq, ikkinchi haftada tanishdi." } },
          hint: { en: "Find the word alone.", ru: "Найдите слово alone.", uz: "alone so‘zini toping." },
          why: { en: "I sat alone and pretended to read a book.", ru: "I sat alone and pretended to read a book. — сидела одна и делала вид, что читает.", uz: "I sat alone and pretended to read a book. — yolg‘iz o‘tirib, o‘zini kitob o‘qiyotganga soldi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-friends-read-e3", kind: "mc", instr: CHOOSE,
          prompt: "Post 1. How did Dilnoza meet Kamola?",
          options: ["At lunch", "In a group for a science project", "At a drawing club", "On the bus to school"], answer: 1,
          wrong: { 2: { en: "They both love drawing, but the text doesn't say they met at a club.", ru: "Обе любят рисовать, но в тексте не сказано, что они познакомились в кружке.", uz: "Ikkalasi ham rasm chizishni yaxshi ko‘radi, lekin matnda to‘garakda tanishgani aytilmagan." } },
          hint: { en: "Look at the second week.", ru: "Посмотрите, что было на второй неделе.", uz: "Ikkinchi haftada nima bo‘lganiga qarang." },
          why: { en: "Our teacher put us in groups for a science project. A girl called Kamola was in my group.", ru: "Учитель разделил их на группы для проекта, и Камола оказалась в её группе.", uz: "O‘qituvchi ularni loyiha uchun guruhlarga bo‘ldi va Kamola uning guruhida edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-friends-read-e4", kind: "multi", instr: { en: "Choose all the correct answers.", ru: "Выберите все правильные ответы.", uz: "Barcha to‘g‘ri javoblarni tanlang." },
          prompt: "Post 1. What do Dilnoza and Kamola have in common?",
          options: ["They both love drawing.", "They both hate maths.", "They are both quite shy.", "They both play in a team.", "They both come from Namangan."], answer: [0, 1, 2],
          hint: { en: "Look for both and like me.", ru: "Ищите both и like me.", uz: "both va like me so‘zlarini qidiring." },
          why: { en: "we both love drawing, we both hate maths, she's quite shy, like me. Teams and Namangan are not about Kamola.", ru: "we both love drawing, we both hate maths, she's quite shy, like me. Про команду и Наманган в отношении Камолы ничего не сказано.", uz: "we both love drawing, we both hate maths, she's quite shy, like me. Jamoa va Namangan Kamolaga tegishli emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-friends-read-e5", kind: "mc",
          instr: { en: "True, False or Not given?", ru: "Верно, неверно или в тексте не сказано?", uz: "To‘g‘ri, noto‘g‘ri yoki matnda aytilmagan?" },
          prompt: "Post 1. Kamola also moved to Tashkent from another city.",
          options: ["True", "False", "Not given"], answer: 2,
          wrong: { 1: { en: "The text doesn't say she didn't move. It says nothing about it.", ru: "В тексте не сказано, что она не переезжала. Об этом вообще ничего нет.", uz: "Matnda u ko‘chmagani aytilmagan. Bu haqda umuman hech narsa yo‘q." } },
          hint: { en: "Does the post say where Kamola is from?", ru: "Сказано ли в посте, откуда Камола?", uz: "Postda Kamola qayerdan ekani aytilganmi?" },
          why: { en: "There is no information about where Kamola comes from, so the answer is Not given.", ru: "Нет информации о том, откуда Камола, поэтому ответ — Not given.", uz: "Kamola qayerdan ekani haqida ma’lumot yo‘q, shuning uchun javob — Not given." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-friends-read-e6", kind: "mc",
          instr: { en: "True, False or Not given?", ru: "Верно, неверно или в тексте не сказано?", uz: "To‘g‘ri, noto‘g‘ri yoki matnda aytilmagan?" },
          prompt: "Post 1. Dilnoza thinks it is easier to make friends when you do something together.",
          options: ["True", "False", "Not given"], answer: 0,
          hint: { en: "Read the last sentence.", ru: "Прочитайте последнее предложение.", uz: "Oxirgi gapni o‘qing." },
          why: { en: "It's much easier to make friends when you do something together.", ru: "It's much easier to make friends when you do something together. — так и сказано.", uz: "It's much easier to make friends when you do something together. — aynan shunday deyilgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-friends-read-e7", kind: "mc", instr: CHOOSE,
          prompt: "Post 2. Why did Tom join the website?",
          options: ["To learn Russian", "To play games online", "To find a job", "To practise his English"], answer: 0,
          wrong: { 3: { en: "Tom helps Timur with English. Tom is English.", ru: "Это Том помогает Тимуру с английским — Том сам англичанин.", uz: "Tom Timurga ingliz tilida yordam beradi — Tomning o‘zi ingliz." } },
          hint: { en: "Find the word because.", ru: "Найдите слово because.", uz: "because so‘zini toping." },
          why: { en: "…because I wanted to learn Russian.", ru: "…because I wanted to learn Russian. — хотел выучить русский.", uz: "…because I wanted to learn Russian. — rus tilini o‘rganmoqchi edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-friends-read-e8", kind: "mc", instr: CHOOSE,
          prompt: "Post 2. How often do Tom and Timur have a video call now?",
          options: ["Every day", "Once a week", "Once a month", "Only in summer"], answer: 1,
          hint: { en: "Find the word Sunday.", ru: "Найдите слово Sunday.", uz: "Sunday so‘zini toping." },
          why: { en: "every Sunday = once a week.", ru: "every Sunday = раз в неделю.", uz: "every Sunday = haftada bir marta." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-friends-read-e9", kind: "mc",
          instr: { en: "True, False or Not given?", ru: "Верно, неверно или в тексте не сказано?", uz: "To‘g‘ri, noto‘g‘ri yoki matnda aytilmagan?" },
          prompt: "Post 2. Tom and Timur have already met in person.",
          options: ["True", "False", "Not given"], answer: 1,
          hint: { en: "Read the last two sentences.", ru: "Прочитайте два последних предложения.", uz: "Oxirgi ikki gapni o‘qing." },
          why: { en: "I'm going to meet Timur for the first time — so they haven't met yet. The text says the opposite: False.", ru: "I'm going to meet Timur for the first time — значит, они ещё не встречались. В тексте сказано обратное: False.", uz: "I'm going to meet Timur for the first time — demak, ular hali uchrashmagan. Matnda teskarisi aytilgan: False." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-friends-read-e10", kind: "mc", instr: CHOOSE,
          prompt: "Post 2. What did Timur do when Tom's grandfather died?",
          options: ["He sent flowers.", "He listened to Tom and was kind.", "He came to Manchester.", "He didn't call Tom for a month."], answer: 1,
          hint: { en: "Find the word grandfather.", ru: "Найдите слово grandfather.", uz: "grandfather so‘zini toping." },
          why: { en: "He listened for an hour and was really kind.", ru: "He listened for an hour and was really kind. — слушал целый час и был очень добр.", uz: "He listened for an hour and was really kind. — bir soat tingladi va juda mehribon bo‘ldi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-friends-read-e11", kind: "multi", instr: { en: "Choose all the correct answers.", ru: "Выберите все правильные ответы.", uz: "Barcha to‘g‘ri javoblarni tanlang." },
          prompt: "Post 2. What advice does Tom give about online friends?",
          options: ["Never give your address to a stranger.", "Tell your parents about your online friends.", "Only talk to people from your country.", "Don't use video calls."], answer: [0, 1],
          hint: { en: "Find the word careful and read after it.", ru: "Найдите слово careful и читайте дальше.", uz: "careful so‘zini toping va undan keyingi qismni o‘qing." },
          why: { en: "Never give your address to a stranger, and always tell your parents about your online friends.", ru: "Never give your address to a stranger, and always tell your parents about your online friends.", uz: "Never give your address to a stranger, and always tell your parents about your online friends." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-friends-read-e12", kind: "match",
          instr: { en: "Match the words from the posts with their meanings.", ru: "Соедините слова из постов с их значениями.", uz: "Postlardagi so‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "pretended", m: { en: "acted as if something was true", ru: "делал(а) вид", uz: "o‘zini … qilib ko‘rsatdi" } },
            { en: "have a lot in common", m: { en: "like many of the same things", ru: "иметь много общего", uz: "umumiy jihatlari ko‘p" } },
            { en: "advice", m: { en: "ideas about what you should do", ru: "совет", uz: "maslahat" } },
            { en: "stranger", m: { en: "a person you don't know", ru: "незнакомец", uz: "begona odam" } },
            { en: "I can't wait!", m: { en: "I'm very excited about it.", ru: "Не могу дождаться!", uz: "Sabrim chidamayapti!" } },
          ],
          hint: { en: "Read the sentence with each word in the text.", ru: "Прочитайте в тексте предложение с каждым словом.", uz: "Matndan har bir so‘z qatnashgan gapni o‘qing." },
          why: { en: "Context helps: pretended to read (but wasn't reading); have a lot in common (both love drawing); my advice (join a club).", ru: "Помогает контекст: pretended to read (но не читала); have a lot in common (обе любят рисовать); my advice (запишитесь в кружок).", uz: "Kontekst yordam beradi: pretended to read (lekin o‘qimayotgan edi); have a lot in common (ikkalasi ham rasm chizishni yaxshi ko‘radi); my advice (to‘garakka yoziling)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-friends-read-e13", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "It's much easier to ___ friends when you do something together.",
          answer: ["make"],
          tr: { ru: "Гораздо легче подружиться, когда вы делаете что-то вместе.", uz: "Birga biror ish qilganda do‘st orttirish ancha oson." },
          hint: { en: "Not do!", ru: "Не do!", uz: "do emas!" },
          why: { en: "make friends = start new friendships.", ru: "make friends = заводить друзей.", uz: "make friends = do‘st orttirmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-friends-read-e14", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Kamola and I get ___ really well. We never argue.",
          answer: ["on", "along"],
          tr: { ru: "Мы с Камолой отлично ладим. Мы никогда не спорим.", uz: "Kamola ikkimiz juda yaxshi chiqishamiz. Hech qachon tortishmaymiz." },
          hint: { en: "get ___ (well) with someone.", ru: "get ___ (well) with someone.", uz: "get ___ (well) with someone." },
          why: { en: "get on (well) = have a friendly relationship. (get along is also used.)", ru: "get on (well) = ладить. (Также говорят get along.)", uz: "get on (well) = yaxshi chiqishmoq. (get along ham ishlatiladi.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-friends-read-e15", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "After Olga moved to London, we kept in ___ by video call.",
          answer: ["touch"],
          tr: { ru: "После того как Ольга переехала в Лондон, мы поддерживали связь по видеосвязи.", uz: "Olga Londonga ko‘chib ketganidan keyin video qo‘ng‘iroq orqali aloqani uzmadik." },
          hint: { en: "keep in ___ = keep talking to someone far away.", ru: "keep in ___ = продолжать общаться на расстоянии.", uz: "keep in ___ = uzoqdagi odam bilan aloqani davom ettirmoq." },
          why: { en: "keep in touch (past: kept in touch).", ru: "keep in touch (в прошедшем: kept in touch).", uz: "keep in touch (o‘tgan zamonda: kept in touch)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-friends-read-e16", kind: "order", instr: ORDER,
          words: ["We", "have", "a", "lot", "in", "common."],
          tr: { ru: "У нас много общего.", uz: "Umumiy jihatlarimiz ko‘p." },
          hint: { en: "have + a lot + in common.", ru: "have + a lot + in common.", uz: "have + a lot + in common." },
          why: { en: "We have a lot in common. — a fixed phrase.", ru: "We have a lot in common. — устойчивое выражение.", uz: "We have a lot in common. — turg‘un ibora." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-friends-read-e17", kind: "fix", instr: FIX,
          sentence: "It's not easy to do friends at a new school.", at: 4, answer: ["make"],
          hint: { en: "Which verb goes with friends?", ru: "Какой глагол сочетается с friends?", uz: "friends bilan qaysi fe’l keladi?" },
          why: { en: "make friends, not do friends.", ru: "make friends, а не do friends.", uz: "do friends emas, make friends." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-friends-read-e18", kind: "listen", instr: LISTEN,
          say: "Kamola and I fell out last week because she told my secret to everyone in the class. But yesterday she said sorry, and now we're friends again.",
          prompt: "Why did the two girls fall out?",
          options: ["Kamola told her secret to the class.", "Kamola didn't say sorry.", "Kamola was late for school.", "Kamola made a new friend."], answer: 0,
          wrong: { 1: { en: "She did say sorry — yesterday.", ru: "Она извинилась — вчера.", uz: "U kechirim so‘radi — kecha." } },
          hint: { en: "Listen for because.", ru: "Слушайте because.", uz: "because so‘ziga quloq soling." },
          why: { en: "…because she told my secret to everyone in the class.", ru: "…because she told my secret to everyone in the class. — рассказала секрет всему классу.", uz: "…because she told my secret to everyone in the class. — sirni butun sinfga aytib qo‘ydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-friends-read-e19", kind: "dict", instr: DICT,
          say: "Online friends can be real friends.",
          answer: ["Online friends can be real friends."],
          hint: { en: "Six words. Tom's opinion.", ru: "Шесть слов. Мнение Тома.", uz: "Olti so‘z. Tomning fikri." },
          why: { en: "Online friends can be real friends. — can + base verb (be).", ru: "Online friends can be real friends. — can + глагол в начальной форме (be).", uz: "Online friends can be real friends. — can + fe’lning asosiy shakli (be)." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then answer the questions about your best friend: How did you meet? What do you have in common?",
          ru: "Послушайте и повторите. Затем ответьте на вопросы о своём лучшем друге: Как вы познакомились? Что у вас общего?",
          uz: "Tinglang va takrorlang. Keyin eng yaqin do‘stingiz haqidagi savollarga javob bering: Qanday tanishgansiz? Umumiy jihatlaringiz nima?",
        },
        lines: [
          { voice: "f", text: "How did you meet your best friend?", tr: { ru: "Как ты познакомилась со своей лучшей подругой?", uz: "Eng yaqin dugonang bilan qanday tanishgansan?" } },
          { voice: "f2", text: "We met at school. We were in the same group.", tr: { ru: "Мы познакомились в школе. Мы были в одной группе.", uz: "Maktabda tanishganmiz. Bir guruhda edik." } },
          { voice: "f", text: "Do you have a lot in common?", tr: { ru: "У вас много общего?", uz: "Umumiy jihatlaringiz ko‘pmi?" } },
          { voice: "f2", text: "Yes, we do. We both love drawing, and we get on really well.", tr: { ru: "Да. Мы обе любим рисовать, и мы отлично ладим.", uz: "Ha. Ikkalamiz ham rasm chizishni yaxshi ko‘ramiz va juda yaxshi chiqishamiz." } },
          { voice: "f2", text: "She lives in Moscow now, but we keep in touch.", tr: { ru: "Сейчас она живёт в Москве, но мы поддерживаем связь.", uz: "Hozir u Moskvada yashaydi, lekin aloqani uzmaymiz." } },
        ],
      },
      {
        t: "write", min: 70,
        prompt: {
          en: "Write a short blog post (like Dilnoza's or Tom's) about a friend. How and where did you meet? What is he or she like? What do you have in common? How do you keep in touch? Give one piece of advice about making friends at the end.",
          ru: "Напишите короткий блог-пост (как у Дильнозы или Тома) о друге или подруге. Как и где вы познакомились? Какой у него/неё характер? Что у вас общего? Как вы поддерживаете связь? В конце дайте один совет о том, как заводить друзей.",
          uz: "Do‘stingiz haqida qisqa blog post yozing (Dilnoza yoki Tomnikiga o‘xshab). Qanday va qayerda tanishgansiz? U qanday odam? Umumiy jihatlaringiz nima? Aloqani qanday saqlaysiz? Oxirida do‘st orttirish haqida bitta maslahat bering.",
        },
        tips: [
          { en: "Use the phrases from the lesson: make friends, get on well with, have a lot in common, keep in touch.", ru: "Используйте выражения из урока: make friends, get on well with, have a lot in common, keep in touch.", uz: "Darsdagi iboralarni ishlating: make friends, get on well with, have a lot in common, keep in touch." },
          { en: "Use the Past Simple for the story of how you met, and the Present Simple for what you do now.", ru: "Прошедшее время (Past Simple) — для истории знакомства, Present Simple — для того, что вы делаете сейчас.", uz: "Tanishuv hikoyasi uchun Past Simple, hozir nima qilishingiz uchun Present Simple ishlating." },
          { en: "Put yourself last: My friend and I…", ru: "Себя называйте последним: My friend and I…", uz: "O‘zingizni oxirida ayting: My friend and I…" },
        ],
        model: "My closest friend is Anna. We met five years ago at an English course in Tashkent. On the first day we sat together because we were both late! Anna is very friendly and funny, and she is always honest with me. We have a lot in common: we both love music and travelling. Last year Anna moved to Moscow for work, but we keep in touch. We chat every day and have a video call at the weekend. My advice? Say hello first. Most people are shy too!",
        modelTr: {
          ru: "Моя самая близкая подруга — Анна. Мы познакомились пять лет назад на курсах английского в Ташкенте. В первый день мы сели вместе, потому что обе опоздали! Анна очень дружелюбная и весёлая, и она всегда честна со мной. У нас много общего: мы обе любим музыку и путешествия. В прошлом году Анна переехала в Москву по работе, но мы поддерживаем связь. Мы переписываемся каждый день, а на выходных созваниваемся по видео. Мой совет? Здоровайтесь первыми. Большинство людей тоже стесняются!",
          uz: "Eng yaqin dugonam — Anna. Biz besh yil oldin Toshkentdagi ingliz tili kursida tanishganmiz. Birinchi kuni birga o‘tirdik, chunki ikkalamiz ham kechikkandik! Anna juda samimiy va hazilkash, u men bilan doim rostgo‘y. Umumiy jihatlarimiz ko‘p: ikkalamiz ham musiqa va sayohatni yaxshi ko‘ramiz. O‘tgan yili Anna ish uchun Moskvaga ko‘chdi, lekin aloqani uzmaymiz. Har kuni yozishamiz, dam olish kunlari video qo‘ng‘iroq qilamiz. Maslahatim? Birinchi bo‘lib salom bering. Ko‘pchilik ham uyatchang bo‘ladi!",
        },
      },
    ],
    quiz: [
      {
        id: "a2-friends-read-q1", kind: "mc", instr: CHOOSE,
        prompt: "What is Dilnoza's advice for new students?",
        options: ["Sit alone and read a book.", "Join a club or a team.", "Make friends online.", "Ask the teacher for help."], answer: 1,
        hint: { en: "Find My advice? in post 1.", ru: "Найдите My advice? в первом посте.", uz: "Birinchi postdan My advice? ni toping." },
        why: { en: "My advice? Join a club or a team.", ru: "My advice? Join a club or a team. — запишитесь в кружок или команду.", uz: "My advice? Join a club or a team. — to‘garak yoki jamoaga qo‘shiling." },
      },
      {
        id: "a2-friends-read-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "We have a lot in ___: we both love football and plov.",
        answer: ["common"],
        tr: { ru: "У нас много общего: мы оба любим футбол и плов.", uz: "Umumiy jihatlarimiz ko‘p: ikkalamiz ham futbol va palovni yaxshi ko‘ramiz." },
        hint: { en: "have a lot in ___ = like the same things.", ru: "have a lot in ___ = любить одно и то же.", uz: "have a lot in ___ = bir xil narsalarni yoqtirmoq." },
        why: { en: "have a lot in common.", ru: "have a lot in common — иметь много общего.", uz: "have a lot in common — umumiy jihatlari ko‘p bo‘lmoq." },
      },
      {
        id: "a2-friends-read-q3", kind: "mc", instr: CHOOSE,
        prompt: "“Aziz and Timur fell out last month.” This means they…",
        options: ["met for the first time.", "argued and stopped being friends.", "went out together.", "moved to another city."], answer: 1,
        hint: { en: "It's a negative event.", ru: "Это неприятное событие.", uz: "Bu yoqimsiz voqea." },
        why: { en: "fall out (with) = argue and stop being friends.", ru: "fall out (with) = поссориться и перестать дружить.", uz: "fall out (with) = urishib, do‘stlikni buzmoq." },
      },
      {
        id: "a2-friends-read-q4", kind: "mc",
        instr: { en: "True, False or Not given?", ru: "Верно, неверно или в тексте не сказано?", uz: "To‘g‘ri, noto‘g‘ri yoki matnda aytilmagan?" },
        prompt: "Post 2. Tom thinks online friends are not real friends.",
        options: ["True", "False", "Not given"], answer: 1,
        hint: { en: "Find Some people say… and read the next sentence.", ru: "Найдите Some people say… и прочитайте следующее предложение.", uz: "Some people say… ni toping va keyingi gapni o‘qing." },
        why: { en: "Some people say that… I don't agree. — Tom thinks they CAN be real friends, so False.", ru: "Some people say that… I don't agree. — Том считает, что они МОГУТ быть настоящими друзьями, значит False.", uz: "Some people say that… I don't agree. — Tom ular haqiqiy do‘st BO‘LA OLADI deb hisoblaydi, demak False." },
      },
      {
        id: "a2-friends-read-q5", kind: "fix", instr: FIX,
        sentence: "My sister and me get on very well.", at: 3, answer: ["I"],
        hint: { en: "This is the subject of the sentence.", ru: "Это подлежащее предложения.", uz: "Bu gapning egasi." },
        why: { en: "My sister and I get on very well. — subject = I, not me.", ru: "My sister and I get on very well. — в роли подлежащего I, а не me.", uz: "My sister and I get on very well. — ega vazifasida me emas, I." },
      },
    ],
  },
];
